# Design

## Context

See `proposal.md` — Why. O `rmiWizard` em `index.html` já deriva as etapas de `rmiOptions.especie` por `rmiStepIds`. Auxílio Acidente usa 6 etapas. Aposentadoria por Invalidez usa Dados, Espécie, Opções, Sobrevida, Tempos, Arredondamentos e Salários. A espécie **Aposentadoria por Invalidez (regra Decreto 6939/09)** cai no retorno padrão de 8 etapas, porque a comparação atual exige o nome exato Aposentadoria por Invalidez. O título externo já lê a espécie salva. A barra de etapas já aplica `steps-7` quando a sequência tem 7 itens. A etapa de tempos sempre inclui Lei 9.876/99, desconsiderar idade mínima e EC nº 20 abaixo do pedágio. O tema atual do protótipo é branco e laranja, com variante escura.

## Goals / Non-Goals

**Goals:**
- Incluir a sequência de 7 etapas da Aposentadoria por Invalidez (regra Decreto 6939/09) na mesma derivação por espécie.
- Reaproveitar os corpos de etapa já existentes e omitir art. 29 § 10 nesse fluxo.
- Na etapa de tempos dessa espécie, mostrar contribuição atual, desconsiderar carência e pedágio.
- Reposicionar a etapa ao trocar a espécie, preservando Auxílio Acidente, Aposentadoria por Invalidez e o fluxo padrão.

**Non-Goals:**
- Motor de cálculo específico da regra Decreto 6939/09.
- Alterar a etapa de tempos da espécie Aposentadoria por Invalidez, que continua mostrando os blocos adicionais abaixo do pedágio.
- Trocar o tema atual pelo visual escuro das capturas de referência.
- Reproduzir o empilhamento em rolagem única das capturas; o assistente continua por etapas.

## Decisions

1. **Mesma sequência de 7 etapas da Aposentadoria por Invalidez**
   - *Rationale:* as capturas mostram Dados, Espécie/sexo, Opções, Sobrevida, Tempos, Arredondamentos e Salários. A prévia depois da espécie é Opções de cálculo, então art. 29 § 10 fica de fora.
   - *Alternativa:* reutilizar a sequência de 8 etapas — rejeitada, porque incluiria a etapa que as capturas não mostram entre espécie e opções.

2. **Comparação pelo nome exato da regra**
   - *Rationale:* o título e o seletor usam Aposentadoria por Invalidez (regra Decreto 6939/09). Uma comparação por prefixo misturaria essa espécie com Aposentadoria por Invalidez.
   - *Alternativa:* tratar as duas espécies como um único fluxo — rejeitada, porque a variante sem a regra já está publicada com os campos adicionais de tempos.

3. **Índice relativo à sequência ativa**
   - *Rationale:* Próximo, Voltar, Finalizar e a validação do tempo de contribuição já usam o identificador da etapa ativa. A nova entrada reutiliza `steps-7`, com Finalizar só em Salários.
   - *Alternativa:* índices fixos da sequência de 8 etapas — rejeitada, porque Próximo ainda abriria art. 29 § 10.

4. **Reposicionamento ao trocar a espécie**
   - *Rationale:* a etapa Espécie continua disponível nesse fluxo, então a troca permanece ali. Ao mudar a espécie, o passo atual é mapeado para a mesma etapa na nova sequência, ou para Dados quando a etapa não existir. A etapa anterior continua sendo gravada no evento de entrada, antes da troca.
   - *Alternativa:* voltar sempre para Dados — rejeitada, porque a troca na etapa Espécie deve permanecer numa etapa válida quando a etapa equivalente existe.

5. **Tempos da regra Decreto 6939/09**
   - *Rationale:* a captura mostra contribuição atual, desconsiderar carência e pedágio, e a prévia seguinte é Configurações de arredondamentos. Os blocos Lei 9.876/99 e EC nº 20 ficam ocultos só nessa espécie.
   - *Alternativa:* manter esses campos abaixo, como na Aposentadoria por Invalidez — rejeitada aqui, porque a captura desta variante termina no pedágio.

6. **Espelho e default**
   - Espelhar `index.html` em `Tempo_Certo_Prototipo_Interativo_v8.html`. Não alterar o default de espécie. Preservar a sequência de 6 etapas do Auxílio Acidente e a de 7 etapas da Aposentadoria por Invalidez.

## Risks / Trade-offs

- [Índice salvo de uma sequência apontar para outra etapa após troca de espécie] → ao mudar a espécie, posicionar o assistente na etapa equivalente ou na etapa de dados.
- [Casos já salvos com Aposentadoria por Invalidez (regra Decreto 6939/09)] → a sequência passa a seguir a espécie persistida na próxima abertura.
- [Comparação por prefixo atingir a outra espécie de invalidez] → comparar o nome completo.
- [Valores já salvos de Lei 9.876/99 ou EC nº 20] → ocultar os campos sem apagar o que o caso já tiver.
- [Etapas no celular] → os nomes das etapas continuam visíveis ao lado dos números, como no layout móvel atual.

## Migration Plan

1. Incluir a sequência de 7 etapas para a espécie Aposentadoria por Invalidez (regra Decreto 6939/09) e ocultar os blocos adicionais de tempos só nessa espécie.
2. Espelhar o HTML e rodar `npm run build -w @tempo-certo/web`.
3. Conferir essa espécie até Finalizar, conferir que um caso novo ainda abre em Auxílio Doença (regra Decreto 6939/09) com 8 etapas, que Auxílio Acidente continua com 6 etapas e que Aposentadoria por Invalidez continua com 7 etapas e os campos adicionais de tempos.
4. Rollback: reverter os dois HTML; a espécie salva continua válida.

## Open Questions

- Nenhum que altere a sequência, os campos de tempos desta variante ou o recorte desta mudança.
