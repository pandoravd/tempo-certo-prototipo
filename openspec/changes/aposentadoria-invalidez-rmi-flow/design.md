# Design

## Context

See `proposal.md` — Why. O `rmiWizard` em `index.html` já deriva as etapas de `rmiOptions.especie` por `rmiStepIds`. Auxílio Acidente usa Dados, Opções, Sobrevida, Tempos, Arredondamentos e Salários. As demais espécies, inclusive Aposentadoria por Invalidez, usam a sequência de 8 etapas com Espécie e art. 29 § 10. A escolha de espécie fica na própria etapa Espécie quando essa etapa existe. O título externo já lê a espécie salva. O tema atual do protótipo é branco e laranja, com variante escura.

## Goals / Non-Goals

**Goals:**
- Incluir a sequência de 7 etapas da Aposentadoria por Invalidez na mesma derivação por espécie.
- Reaproveitar os corpos de etapa já existentes e omitir somente art. 29 § 10 nesse fluxo.
- Reposicionar a etapa ao trocar a espécie, preservando Auxílio Acidente e o fluxo padrão.

**Non-Goals:**
- Motor de cálculo específico da Aposentadoria por Invalidez.
- Aplicar a mesma sequência a Aposentadoria por Invalidez (regra Decreto 6939/09).
- Trocar o tema atual pelo visual escuro das capturas de referência.
- Reproduzir o empilhamento em rolagem única das capturas; o assistente continua por etapas.

## Decisions

1. **Sequência própria, mesmos corpos de etapa**
   - *Rationale:* as capturas mostram Dados, Espécie/sexo, Opções, Sobrevida, Tempos, Arredondamentos e Salários. A prévia depois da espécie é Opções de cálculo, então art. 29 § 10 fica de fora.
   - *Alternativa:* reutilizar a sequência de 8 etapas — rejeitada, porque incluiria a etapa que as capturas não mostram entre espécie e opções.

2. **Somente o nome exato Aposentadoria por Invalidez**
   - *Rationale:* a lista também tem Aposentadoria por Invalidez (regra Decreto 6939/09), e as capturas identificam a espécie sem essa regra.
   - *Alternativa:* aplicar a sequência às duas espécies — adiada até haver telas da variante do decreto.

3. **Índice relativo à sequência ativa**
   - *Rationale:* Próximo, Voltar, Finalizar e a validação do tempo de contribuição já usam o identificador da etapa ativa. A nova sequência entra nessa mesma regra, com Finalizar só em Salários.
   - *Alternativa:* índices fixos da sequência de 8 etapas — rejeitada, porque Próximo ainda abriria art. 29 § 10.

4. **Reposicionamento ao trocar a espécie**
   - *Rationale:* a etapa Espécie continua disponível nesse fluxo, então a troca permanece ali. Ao mudar a espécie, o passo atual é mapeado para a mesma etapa na nova sequência, ou para Dados quando a etapa não existir.
   - *Alternativa:* voltar sempre para Dados — rejeitada, porque a troca na etapa Espécie deve permanecer numa etapa válida sem perder o contexto quando a etapa equivalente existe.

5. **Tempos da Aposentadoria por Invalidez**
   - *Rationale:* a captura mostra contribuição atual, desconsiderar carência e pedágio. Os campos Lei 9.876/99 e EC nº 20 já existem na mesma etapa e podem continuar abaixo, como no Auxílio Acidente.
   - *Alternativa:* remover esses campos só nessa espécie — adiada; não é necessária para seguir a sequência das capturas.

6. **Espelho e default**
   - Espelhar `index.html` em `Tempo_Certo_Prototipo_Interativo_v8.html`. Não alterar o default de espécie. Preservar a sequência de 6 etapas do Auxílio Acidente.

## Risks / Trade-offs

- [Índice salvo de uma sequência apontar para outra etapa após troca de espécie] → ao mudar a espécie, posicionar o assistente na etapa equivalente ou na etapa de dados.
- [Casos já salvos com Aposentadoria por Invalidez] → a sequência passa a seguir a espécie persistida na próxima abertura.
- [A change do Auxílio Acidente ainda não arquivada] → a implementação altera a derivação atual sem remover a sequência de 6 etapas.
- [Etapa de tempos mais longa que a captura] → manter os campos adicionais abaixo do pedágio e preservar a obrigatoriedade da contribuição atual.

## Migration Plan

1. Incluir a sequência de 7 etapas para a espécie Aposentadoria por Invalidez.
2. Espelhar o HTML e rodar `npm run build -w @tempo-certo/web`.
3. Conferir Aposentadoria por Invalidez até Finalizar, conferir que um caso novo ainda abre em Auxílio Doença (regra Decreto 6939/09) com 8 etapas e que Auxílio Acidente continua com 6 etapas.
4. Rollback: reverter os dois HTML; a espécie salva continua válida.

## Open Questions

- Nenhum que altere a sequência ou o recorte desta mudança.
