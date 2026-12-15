# Design

## Context

See `proposal.md` — Why. O `rmiWizard` em `index.html` já deriva as etapas de `rmiOptions.especie` por `rmiStepIds`. Auxílio Acidente usa 6 etapas. As duas espécies de invalidez usam 7 etapas. **Aposentadoria por Idade** cai no retorno padrão de 8 etapas e, depois da espécie, abre art. 29 § 10. O título externo já lê a espécie salva. A barra de etapas usa a grade padrão quando a sequência tem 8 itens. A etapa de tempos oculta Lei 9.876/99 e EC nº 20 só na Aposentadoria por Invalidez (regra Decreto 6939/09). Não existem campos de idade em anos nem de grupos de 12 contribuições. O tema atual do protótipo é branco e laranja, com variante escura.

## Goals / Non-Goals

**Goals:**
- Incluir a sequência de 8 etapas da Aposentadoria por Idade, com a etapa de idade no lugar de art. 29 § 10.
- Persistir Homem, Mulher e Grupos de 12 contribuições no caso.
- Na etapa de tempos dessa espécie, mostrar contribuição atual, grupos de 12 contribuições, desconsiderar carência e pedágio.
- Reposicionar a etapa ao trocar a espécie, preservando os fluxos já publicados.

**Non-Goals:**
- Motor de cálculo específico da Aposentadoria por Idade.
- Alterar a etapa de tempos das demais espécies.
- Trocar o tema atual pelo visual escuro das capturas de referência.
- Reproduzir o empilhamento em rolagem única das capturas; o assistente continua por etapas.

## Decisions

1. **Sequência de 8 etapas com idade no lugar do § 10**
   - *Rationale:* as capturas mostram Dados, Espécie/sexo, Tempo em anos para a aposentadoria por idade, Opções, Sobrevida, Tempos, Arredondamentos e Salários. A prévia depois da espécie é a idade, e a prévia depois da idade é Opções de cálculo.
   - *Alternativa:* manter art. 29 § 10 e colocar a idade em outra etapa — rejeitada, porque as capturas não mostram o § 10 nesse fluxo.

2. **Comparação pelo nome exato**
   - *Rationale:* o seletor já lista Aposentadoria por Idade. O nome completo evita atingir outra espécie.
   - *Alternativa:* aplicar a etapa de idade a toda espécie cujo nome contenha Idade — rejeitada, porque só esta espécie aparece nas capturas.

3. **Campos novos com defaults das capturas**
   - *Rationale:* Homem começa em 65 e Mulher em 60. Grupos de 12 contribuições aparece vazio e fica persistido quando o usuário preencher. Os valores entram em `rmiOptions` e `ensureRmiDefaults` completa casos antigos.
   - *Alternativa:* deixar os campos só na tela, sem persistir — rejeitada, porque o restante do assistente guarda as opções no caso.

4. **Rótulo curto da etapa de idade**
   - *Rationale:* a barra de etapas usa rótulos curtos. A etapa de idade usa **Idade**, e o corpo da etapa mostra o título completo das capturas.
   - *Alternativa:* repetir o título longo na barra — rejeitada, porque a barra de 8 etapas já fica estreita.

5. **Índice relativo à sequência ativa**
   - *Rationale:* Próximo, Voltar, Finalizar e a validação do tempo de contribuição já usam o identificador da etapa ativa. A sequência de idade tem 8 itens e usa a grade padrão. Finalizar aparece só em Salários.
   - *Alternativa:* índices fixos da sequência padrão — rejeitada, porque Próximo na espécie ainda abriria art. 29 § 10.

6. **Reposicionamento ao trocar a espécie**
   - *Rationale:* a etapa Espécie continua disponível nesse fluxo. Ao mudar a espécie, o passo atual é mapeado para a mesma etapa na nova sequência. A etapa de idade e art. 29 § 10 não existem nas outras sequências; nesse caso, o assistente permanece na etapa de espécie quando a troca ocorre ali, ou vai para Dados quando a etapa atual não existir no destino. A etapa anterior continua sendo gravada no evento de entrada, antes da troca.
   - *Alternativa:* voltar sempre para Dados — rejeitada, porque a troca na etapa Espécie deve permanecer numa etapa válida.

7. **Tempos da Aposentadoria por Idade**
   - *Rationale:* a captura mostra contribuição atual, Grupos de 12 contribuições, desconsiderar carência e pedágio, e a prévia seguinte é Configurações de arredondamentos. Os blocos Lei 9.876/99 e EC nº 20 ficam ocultos só nessa espécie, além da regra de invalidez que já os oculta.
   - *Alternativa:* manter esses campos abaixo, como no fluxo padrão — rejeitada, porque a captura desta espécie termina no pedágio.

8. **Espelho e default**
   - Espelhar `index.html` em `Tempo_Certo_Prototipo_Interativo_v8.html`. Não alterar o default de espécie. Preservar Auxílio Acidente com 6 etapas e as duas espécies de invalidez com 7 etapas.

## Risks / Trade-offs

- [Índice salvo de uma sequência apontar para outra etapa após troca de espécie] → ao mudar a espécie, posicionar o assistente na etapa equivalente ou na etapa de dados.
- [Casos já salvos com Aposentadoria por Idade] → a sequência passa a seguir a espécie persistida na próxima abertura, e os defaults preenchem idade e grupos ausentes.
- [Grupos de 12 contribuições sem unidade visível na captura] → tratar como campo numérico persistido, sem inventar regra de cálculo.
- [Etapas no celular] → os nomes das etapas continuam visíveis ao lado dos números, como no layout móvel atual.

## Migration Plan

1. Incluir a sequência da Aposentadoria por Idade, a etapa de idade e os campos de tempos dessa espécie.
2. Espelhar o HTML e rodar `npm run build -w @tempo-certo/web`.
3. Conferir essa espécie até Finalizar, conferir que um caso novo ainda abre em Auxílio Doença (regra Decreto 6939/09) com 8 etapas, que Auxílio Acidente continua com 6 etapas e que as duas espécies de invalidez continuam com 7 etapas.
4. Rollback: reverter os dois HTML; a espécie salva continua válida.

## Open Questions

- Nenhum que altere a sequência, os campos de idade, os tempos desta espécie ou o recorte desta mudança.
