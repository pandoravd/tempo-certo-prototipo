# Design

## Context

See `proposal.md` — Why. O `rmiWizard` em `index.html` já deriva as etapas de `rmiOptions.especie` por `rmiStepIds`. Auxílio Acidente usa 6 etapas. As duas espécies de invalidez usam 7 etapas. Aposentadoria por Idade usa 8 etapas com idade no lugar do § 10. **Aposentadoria por Tempo de Serviço de Professor (até nível médio)** cai no retorno padrão de 8 etapas e, depois da espécie, abre art. 29 § 10. O título externo já lê a espécie salva. A etapa de tempos oculta Lei 9.876/99 e EC nº 20 só na Aposentadoria por Invalidez (regra Decreto 6939/09) e na Aposentadoria por Idade. O nome completo da espécie já existe em `RMI_ESPECIES`. O tema atual do protótipo é branco e laranja, com variante escura.

## Goals / Non-Goals

**Goals:**
- Incluir a sequência de 7 etapas do Professor (até nível médio), sem art. 29 § 10.
- Na etapa de tempos dessa espécie, mostrar contribuição atual, desconsiderar carência e pedágio.
- Reposicionar a etapa ao trocar a espécie, preservando os fluxos já publicados.

**Non-Goals:**
- Motor de cálculo específico dessa aposentadoria de professor.
- Alterar a etapa de tempos das demais espécies além de incluir esta espécie na variante enxuta já usada pela regra Decreto 6939/09 de invalidez.
- Trocar o tema atual pelo visual escuro das capturas de referência.
- Reproduzir o empilhamento em rolagem única das capturas; o assistente continua por etapas.

## Decisions

1. **Sequência de 7 etapas sem § 10**
   - *Rationale:* as capturas mostram Dados, Espécie/sexo, Opções, Sobrevida, Tempos, Arredondamentos e Salários. A prévia depois da espécie é Opções de cálculo, sem art. 29 § 10.
   - *Alternativa:* manter a sequência padrão de 8 etapas — rejeitada, porque as capturas não mostram o § 10 nesse fluxo.

2. **Comparação pelo nome exato**
   - *Rationale:* o seletor já lista Aposentadoria por Tempo de Serviço de Professor (até nível médio). O nome completo evita atingir outra espécie de professor ou de tempo de serviço.
   - *Alternativa:* aplicar a sequência a qualquer espécie cujo nome contenha Professor — rejeitada, porque só esta espécie aparece nas capturas.

3. **Reutilizar a sequência das espécies de invalidez**
   - *Rationale:* a ordem Dados → Espécie → Opções → Sobrevida → Tempos → Arredondamentos → Salários já existe para Aposentadoria por Invalidez e para a regra Decreto 6939/09. Incluir o nome exato do Professor nessa mesma ramificação evita uma terceira lista idêntica.
   - *Alternativa:* criar um ramo separado só para Professor — rejeitada, porque a sequência é a mesma.

4. **Tempos enxutos sem Lei 9.876/99 e EC nº 20**
   - *Rationale:* a captura mostra contribuição atual, desconsiderar carência e pedágio, e a prévia seguinte é Configurações de arredondamentos. Os blocos Lei 9.876/99 e EC nº 20 ficam ocultos nessa espécie, junto da regra de invalidez Decreto 6939/09 que já os oculta. Não há Grupos de 12 contribuições nessa captura.
   - *Alternativa:* manter esses campos abaixo, como no fluxo padrão — rejeitada, porque a captura desta espécie termina no pedágio.

5. **Índice relativo à sequência ativa**
   - *Rationale:* Próximo, Voltar, Finalizar e a validação do tempo de contribuição já usam o identificador da etapa ativa. A sequência de 7 etapas usa a grade `steps-7`. Finalizar aparece só em Salários.
   - *Alternativa:* índices fixos da sequência padrão — rejeitada, porque Próximo na espécie ainda abriria art. 29 § 10.

6. **Reposicionamento ao trocar a espécie**
   - *Rationale:* a etapa Espécie continua disponível nesse fluxo. Ao mudar a espécie, o passo atual é mapeado para a mesma etapa na nova sequência. Se a etapa atual não existir no destino, o assistente permanece na etapa de espécie quando a troca ocorre ali, ou vai para Dados. A etapa anterior continua sendo gravada no evento de entrada, antes da troca.
   - *Alternativa:* voltar sempre para Dados — rejeitada, porque a troca na etapa Espécie deve permanecer numa etapa válida.

7. **Espelho e default**
   - Espelhar `index.html` em `Tempo_Certo_Prototipo_Interativo_v8.html`. Não alterar o default de espécie. Preservar Auxílio Acidente com 6 etapas, as duas espécies de invalidez com 7 etapas e Aposentadoria por Idade com 8 etapas incluindo idade.

## Risks / Trade-offs

- [Índice salvo de uma sequência apontar para outra etapa após troca de espécie] → ao mudar a espécie, posicionar o assistente na etapa equivalente ou na etapa de dados.
- [Casos já salvos com essa espécie de professor] → a sequência passa a seguir a espécie persistida na próxima abertura.
- [Nome longo na barra de etapas e no título externo] → o título externo já aceita o nome completo da espécie; a barra de etapas usa os rótulos curtos existentes.
- [Etapas no celular] → os nomes das etapas continuam visíveis ao lado dos números, como no layout móvel atual.

## Migration Plan

1. Incluir a espécie Professor (até nível médio) na sequência de 7 etapas e na variante enxuta de tempos.
2. Espelhar o HTML e rodar `npm run build -w @tempo-certo/web`.
3. Conferir essa espécie até Finalizar, conferir que um caso novo ainda abre em Auxílio Doença (regra Decreto 6939/09) com 8 etapas, que Auxílio Acidente continua com 6 etapas, que as duas espécies de invalidez continuam com 7 etapas e que Aposentadoria por Idade continua com 8 etapas incluindo idade.
4. Rollback: reverter os dois HTML; a espécie salva continua válida.

## Open Questions

- Nenhum que altere a sequência, os tempos desta espécie ou o recorte desta mudança.
