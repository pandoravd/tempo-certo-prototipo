# Tasks

## 1. Sequência por espécie

- [x] 1.1 Derivar as etapas do assistente RMI a partir de `rmiOptions.especie`, usando Dados → Opções → Sobrevida → Tempos → Arredondamentos → Salários quando a espécie for Auxílio Acidente, e verificar que Próximo nos dados abre Opções de cálculo
- [x] 1.2 Fazer Próximo, Voltar, Finalizar e a validação do tempo de contribuição atual usarem a sequência ativa, e verificar que Finalizar aparece só na grade de salários e que avançar sem contribuição atual continua bloqueado
- [x] 1.3 Manter a escolha de espécie no fluxo Auxílio Acidente e reposicionar a etapa ao trocar a espécie, e verificar que selecionar Auxílio Acidente atualiza o título externo e que voltar para Auxílio Doença (regra Decreto 6939/09) restaura a sequência de 8 etapas

## 2. Telas do Auxílio Acidente

- [x] 2.1 Conferir chrome Auxílio Acidente, + Add e cartão da Lei 9.876, e verificar título externo, ação + Add e título interno em qualquer etapa desse fluxo
- [x] 2.2 Conferir os campos das etapas do Auxílio Acidente (dados com inclusão, opções com alíquota 0,31 e data 01/07/1994, sobrevida ambos os sexos, tempos com carência e pedágio, arredondamentos e salários com Repetir/Transferir), e verificar cada tela ao percorrer o fluxo

## 3. Espelho, build e regressão

- [x] 3.1 Copiar `index.html` para `Tempo_Certo_Prototipo_Interativo_v8.html` e rodar `npm run build -w @tempo-certo/web`, e verificar build sem erro e a sequência do Auxílio Acidente presente no HTML espelhado
- [x] 3.2 Smoke no localhost: caso novo abre Auxílio Doença (regra Decreto 6939/09) com 8 etapas; selecionar Auxílio Acidente, percorrer até Finalizar e confirmar que o cálculo do caso é acionado

## Workflow follow-up

- Arquivar a change depois da revisão e sincronizar as specs principais, se o fluxo do projeto exigir.
- Publicar em `dev`/`master` apenas quando o usuário pedir.
