# Design

## Context

See `proposal.md` — Why. O `rmiWizard` em `index.html` já deriva as etapas de `rmiOptions.especie` por `rmiStepIds`. Auxílio Acidente usa 6 etapas com arredondamentos e sem espécie. As espécies de invalidez e o Professor (até nível médio) usam 7 etapas com arredondamentos. Aposentadoria por Idade usa 8 etapas com idade. **Aposentadoria Especial** cai no retorno padrão de 8 etapas e, depois da espécie, abre art. 29 § 10. O título externo já lê a espécie salva. O nome **Aposentadoria Especial** já existe em `RMI_ESPECIES`. A etapa de tempos oculta Lei 9.876/99 e EC nº 20 em algumas espécies; Aposentadoria Especial ainda não entra nessa variante. A grade `steps-6` já existe para Auxílio Acidente. O tema atual do protótipo é branco e laranja, com variante escura.

## Goals / Non-Goals

**Goals:**
- Incluir a sequência de 6 etapas da Aposentadoria Especial, sem art. 29 § 10 e sem arredondamentos.
- Na etapa de tempos dessa espécie, mostrar contribuição atual, desconsiderar carência e pedágio.
- Reposicionar a etapa ao trocar a espécie, preservando os fluxos já publicados.

**Non-Goals:**
- Motor de cálculo específico da Aposentadoria Especial.
- Remover arredondamentos das demais espécies.
- Trocar o tema atual pelo visual escuro das capturas de referência.
- Reproduzir o empilhamento em rolagem única das capturas; o assistente continua por etapas.

## Decisions

1. **Sequência de 6 etapas sem § 10 e sem arredondamentos**
   - *Rationale:* as capturas mostram Dados, Espécie/sexo, Opções, Sobrevida, Tempos e Salários. A prévia depois da espécie é Opções; a prévia depois dos tempos já é a grade com Repetir/Transferir.
   - *Alternativa:* manter a sequência de 7 etapas com arredondamentos — rejeitada, porque as capturas não mostram Configurações de arredondamentos nesse fluxo.

2. **Comparação pelo nome exato**
   - *Rationale:* o seletor já lista Aposentadoria Especial. O nome completo evita atingir outra espécie.
   - *Alternativa:* aplicar a qualquer espécie cujo nome contenha Especial — rejeitada, porque só esta espécie aparece nas capturas.

3. **Ramo próprio em `rmiStepIds`**
   - *Rationale:* a sequência Dados → Espécie → Opções → Sobrevida → Tempos → Salários não coincide com Auxílio Acidente (sem espécie e com arred) nem com as espécies de 7 etapas (com arred). Um ramo próprio evita misturar essas regras.
   - *Alternativa:* reutilizar o ramo de 7 etapas e ocultar arredondamentos só na UI — rejeitada, porque o índice e o Próximo ainda passariam por uma etapa ausente nas capturas.

4. **Tempos enxutos sem Lei 9.876/99 e EC nº 20**
   - *Rationale:* a captura mostra contribuição atual, desconsiderar carência e pedágio, e a prévia seguinte é a grade de salários. Os blocos Lei 9.876/99 e EC nº 20 ficam ocultos nessa espécie, junto das variantes enxutas já existentes.
   - *Alternativa:* manter esses campos abaixo, como no fluxo padrão — rejeitada, porque a captura desta espécie termina no pedágio.

5. **Índice relativo à sequência ativa**
   - *Rationale:* Próximo, Voltar, Finalizar e a validação do tempo de contribuição já usam o identificador da etapa ativa. A sequência de 6 etapas usa a grade `steps-6`. Finalizar aparece só em Salários.
   - *Alternativa:* índices fixos da sequência padrão — rejeitada, porque Próximo na espécie ainda abriria art. 29 § 10 e Próximo nos tempos ainda abriria arredondamentos.

6. **Reposicionamento ao trocar a espécie**
   - *Rationale:* a etapa Espécie continua disponível nesse fluxo. Ao mudar a espécie, o passo atual é mapeado para a mesma etapa na nova sequência. Se a etapa atual não existir no destino, o assistente permanece na etapa de espécie quando a troca ocorre ali, ou vai para Dados. A etapa anterior continua sendo gravada no evento de entrada, antes da troca.
   - *Alternativa:* voltar sempre para Dados — rejeitada, porque a troca na etapa Espécie deve permanecer numa etapa válida.

7. **Espelho e default**
   - Espelhar `index.html` em `Tempo_Certo_Prototipo_Interativo_v8.html`. Não alterar o default de espécie. Preservar Auxílio Acidente com 6 etapas incluindo arredondamentos, as espécies de 7 etapas com arredondamentos e Aposentadoria por Idade com 8 etapas incluindo idade.

## Risks / Trade-offs

- [Confundir a sequência de 6 etapas com a do Auxílio Acidente] → manter ramo separado: Especial tem espécie e não tem arredondamentos; Auxílio Acidente não tem espécie e tem arredondamentos.
- [Índice salvo de uma sequência apontar para outra etapa após troca de espécie] → ao mudar a espécie, posicionar o assistente na etapa equivalente ou na etapa de dados.
- [Casos já salvos com Aposentadoria Especial] → a sequência passa a seguir a espécie persistida na próxima abertura.
- [Etapas no celular] → os nomes das etapas continuam visíveis ao lado dos números, como no layout móvel atual.

## Migration Plan

1. Incluir a sequência da Aposentadoria Especial e a variante enxuta de tempos.
2. Espelhar o HTML e rodar `npm run build -w @tempo-certo/web`.
3. Conferir essa espécie até Finalizar, conferir que um caso novo ainda abre em Auxílio Doença (regra Decreto 6939/09) com 8 etapas, que Auxílio Acidente continua com 6 etapas incluindo arredondamentos, que as espécies de 7 etapas continuam com arredondamentos e que Aposentadoria por Idade continua com 8 etapas incluindo idade.
4. Rollback: reverter os dois HTML; a espécie salva continua válida.

## Open Questions

- Nenhum que altere a sequência, a ausência de arredondamentos, os tempos desta espécie ou o recorte desta mudança.
