# Tasks

## 1. Sequência por espécie

- [x] 1.1 Derivar as etapas do assistente RMI a partir do nome exato `Aposentadoria por Idade`, usando Dados → Espécie → Idade → Opções → Sobrevida → Tempos → Arredondamentos → Salários, e verificar que Próximo na espécie abre a etapa de tempo em anos, sem passar por art. 29 § 10, e que Próximo nessa etapa abre Opções de cálculo
- [x] 1.2 Fazer Próximo, Voltar, Finalizar e a validação do tempo de contribuição atual usarem essa sequência, e verificar que Finalizar aparece só na grade de salários e que avançar sem contribuição atual continua bloqueado
- [x] 1.3 Reposicionar a etapa ao trocar a espécie, e verificar que selecionar Aposentadoria por Idade atualiza o título externo, que voltar para Auxílio Doença (regra Decreto 6939/09) restaura a sequência com art. 29 § 10, que Auxílio Acidente continua com 6 etapas e que as duas espécies de invalidez continuam com 7 etapas
- [x] 1.4 Persistir Homem e Mulher da etapa de idade, com 65 e 60 como valores iniciais, e verificar que um valor alterado continua ao voltar à etapa
- [x] 1.5 Na etapa de tempos dessa espécie, mostrar contribuição atual, Grupos de 12 contribuições, desconsiderar carência e pedágio, sem Lei 9.876/99 e EC nº 20, e verificar que o fluxo padrão e a Aposentadoria por Invalidez ainda mostram os blocos adicionais

## 2. Telas da Aposentadoria por Idade

- [x] 2.1 Conferir chrome Aposentadoria por Idade, + Add e cartão da Lei 9.876, e verificar título externo, ação + Add e título interno em qualquer etapa desse fluxo
- [x] 2.2 Conferir os campos das etapas (dados com inclusão, espécie com sexo e filiação ao RGPS, idade com 65 e 60, opções com alíquota 0,31 e data 01/07/1994, sobrevida ambos os sexos, tempos com grupos de 12 contribuições, carência e pedágio, arredondamentos com 2 contribuições e 12 meses, salários com Repetir/Transferir), e verificar cada tela ao percorrer o fluxo

## 3. Espelho, build e regressão

- [x] 3.1 Copiar `index.html` para `Tempo_Certo_Prototipo_Interativo_v8.html` e rodar `npm run build -w @tempo-certo/web`, e verificar build sem erro e a sequência da Aposentadoria por Idade presente no HTML espelhado
- [x] 3.2 Smoke no localhost: caso novo abre Auxílio Doença (regra Decreto 6939/09) com 8 etapas; selecionar Aposentadoria por Idade, percorrer até Finalizar e confirmar que o cálculo do caso é acionado; confirmar que Auxílio Acidente continua com 6 etapas e que as duas espécies de invalidez continuam com 7 etapas

## Workflow follow-up

- Arquivar a change depois da revisão e sincronizar as specs principais, se o fluxo do projeto exigir.
- Publicar em `dev`/`master` apenas quando o usuário pedir.
