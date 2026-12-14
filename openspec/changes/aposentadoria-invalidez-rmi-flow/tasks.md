# Tasks

## 1. Sequência por espécie

- [x] 1.1 Derivar as etapas do assistente RMI a partir de `rmiOptions.especie`, usando Dados → Espécie → Opções → Sobrevida → Tempos → Arredondamentos → Salários quando a espécie for Aposentadoria por Invalidez, e verificar que Próximo na espécie abre Opções de cálculo sem passar por art. 29 § 10
- [x] 1.2 Fazer Próximo, Voltar, Finalizar e a validação do tempo de contribuição atual usarem a sequência ativa, e verificar que Finalizar aparece só na grade de salários e que avançar sem contribuição atual continua bloqueado
- [x] 1.3 Reposicionar a etapa ao trocar a espécie, e verificar que selecionar Aposentadoria por Invalidez atualiza o título externo, que voltar para Auxílio Doença (regra Decreto 6939/09) restaura a sequência de 8 etapas e que Auxílio Acidente continua com 6 etapas
- [x] 1.4 Manter Aposentadoria por Invalidez (regra Decreto 6939/09) na sequência atual de 8 etapas, e verificar que essa espécie ainda mostra a etapa art. 29 § 10

## 2. Telas da Aposentadoria por Invalidez

- [x] 2.1 Conferir chrome Aposentadoria por Invalidez, + Add e cartão da Lei 9.876, e verificar título externo, ação + Add e título interno em qualquer etapa desse fluxo
- [x] 2.2 Conferir os campos das etapas da Aposentadoria por Invalidez (dados com inclusão, espécie com sexo e filiação ao RGPS, opções com alíquota 0,31 e data 01/07/1994, sobrevida ambos os sexos, tempos com carência e pedágio, arredondamentos e salários com Repetir/Transferir), e verificar cada tela ao percorrer o fluxo

## 3. Espelho, build e regressão

- [x] 3.1 Copiar `index.html` para `Tempo_Certo_Prototipo_Interativo_v8.html` e rodar `npm run build -w @tempo-certo/web`, e verificar build sem erro e a sequência da Aposentadoria por Invalidez presente no HTML espelhado
- [x] 3.2 Smoke no localhost: caso novo abre Auxílio Doença (regra Decreto 6939/09) com 8 etapas; selecionar Aposentadoria por Invalidez, percorrer até Finalizar e confirmar que o cálculo do caso é acionado; confirmar que Auxílio Acidente continua com 6 etapas

## Workflow follow-up

- Arquivar a change depois da revisão e sincronizar as specs principais, se o fluxo do projeto exigir.
- Publicar em `dev`/`master` apenas quando o usuário pedir.
