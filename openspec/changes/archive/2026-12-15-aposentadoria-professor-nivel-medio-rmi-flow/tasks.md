# Tasks

## 1. Sequência por espécie

- [x] 1.1 Derivar as etapas do assistente RMI a partir do nome exato `Aposentadoria por Tempo de Serviço de Professor (até nível médio)`, usando Dados → Espécie → Opções → Sobrevida → Tempos → Arredondamentos → Salários, e verificar que Próximo na espécie abre Opções de cálculo, sem passar por art. 29 § 10
- [x] 1.2 Fazer Próximo, Voltar, Finalizar e a validação do tempo de contribuição atual usarem essa sequência, e verificar que Finalizar aparece só na grade de salários e que avançar sem contribuição atual continua bloqueado
- [x] 1.3 Reposicionar a etapa ao trocar a espécie, e verificar que selecionar Aposentadoria por Tempo de Serviço de Professor (até nível médio) atualiza o título externo, que voltar para Auxílio Doença (regra Decreto 6939/09) restaura a sequência com art. 29 § 10, que Auxílio Acidente continua com 6 etapas, que as duas espécies de invalidez continuam com 7 etapas e que Aposentadoria por Idade continua com 8 etapas incluindo idade
- [x] 1.4 Na etapa de tempos dessa espécie, mostrar contribuição atual, desconsiderar carência e pedágio, sem Lei 9.876/99 e EC nº 20, e verificar que o fluxo padrão e a Aposentadoria por Invalidez ainda mostram os blocos adicionais

## 2. Telas do Professor até nível médio

- [x] 2.1 Conferir chrome Aposentadoria por Tempo de Serviço de Professor (até nível médio), + Add e cartão da Lei 9.876, e verificar título externo, ação + Add e título interno em qualquer etapa desse fluxo
- [x] 2.2 Conferir os campos das etapas (dados com inclusão, espécie com sexo e filiação ao RGPS, opções com alíquota 0,31 e data 01/07/1994, sobrevida ambos os sexos, tempos com carência e pedágio, arredondamentos com 2 contribuições e 12 meses, salários com Repetir/Transferir), e verificar cada tela ao percorrer o fluxo

## 3. Espelho, build e regressão

- [x] 3.1 Copiar `index.html` para `Tempo_Certo_Prototipo_Interativo_v8.html` e rodar `npm run build -w @tempo-certo/web`, e verificar build sem erro e a sequência do Professor (até nível médio) presente no HTML espelhado
- [x] 3.2 Smoke no localhost: caso novo abre Auxílio Doença (regra Decreto 6939/09) com 8 etapas; selecionar Aposentadoria por Tempo de Serviço de Professor (até nível médio), percorrer até Finalizar e confirmar que o cálculo do caso é acionado; confirmar que Auxílio Acidente continua com 6 etapas, que as duas espécies de invalidez continuam com 7 etapas e que Aposentadoria por Idade continua com 8 etapas incluindo idade

## Workflow follow-up

- Arquivar a change depois da revisão e sincronizar as specs principais, se o fluxo do projeto exigir.
- Publicar em `dev`/`master` apenas quando o usuário pedir.
