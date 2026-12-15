# Spec Delta

## ADDED Requirements

### Requirement: Fluxo da espécie Aposentadoria por Idade
O sistema SHALL, quando a espécie do caso for Aposentadoria por Idade, conduzir o assistente RMI na ordem Dados → Espécie/sexo → Tempo em anos para a aposentadoria por idade → Opções de cálculo → Sobrevida → Tempos → Arredondamentos → Salários.

#### Scenario: Próximo a partir da espécie
- **GIVEN** o assistente RMI com espécie Aposentadoria por Idade na etapa de espécie e sexo
- **WHEN** o usuário clica em Próximo
- **THEN** a etapa seguinte é Tempo em anos para a aposentadoria por idade, sem passar por art. 29 § 10

#### Scenario: Próximo a partir da idade
- **GIVEN** o assistente RMI com espécie Aposentadoria por Idade na etapa de tempo em anos
- **WHEN** o usuário clica em Próximo
- **THEN** a etapa seguinte é Opções de cálculo

#### Scenario: Percorrer Aposentadoria por Idade até Finalizar
- **GIVEN** o assistente RMI com espécie Aposentadoria por Idade e tempo de contribuição atual preenchido antes da conclusão
- **WHEN** o usuário avança de Dados até Salários e clica em Finalizar
- **THEN** o assistente fecha e o fluxo de cálculo do caso é acionado

### Requirement: Chrome da Aposentadoria por Idade
O sistema SHALL exibir, no fluxo Aposentadoria por Idade, a barra externa com o título Aposentadoria por Idade e a ação + Add, e o cartão interno com o título Cálculo ou Simulação de Renda Mensal Inicial Lei 9.876 de 29/11/99.

#### Scenario: Título externo Aposentadoria por Idade
- **GIVEN** o assistente RMI aberto com espécie Aposentadoria por Idade
- **WHEN** o usuário visualiza o cabeçalho
- **THEN** o título externo é Aposentadoria por Idade, a ação + Add está visível e o cartão interno mostra o título da Lei 9.876

### Requirement: Tempo em anos para a aposentadoria por idade
O sistema SHALL exibir, no fluxo Aposentadoria por Idade e em etapa própria após espécie e sexo, o tempo em anos para a aposentadoria por idade, com Homem iniciado em 65 e Mulher iniciado em 60, e SHALL persistir os valores alterados no caso.

#### Scenario: Valores iniciais de idade
- **GIVEN** o fluxo Aposentadoria por Idade na etapa de tempo em anos, sem alteração prévia desses valores
- **WHEN** o usuário visualiza a etapa
- **THEN** Homem exibe 65 e Mulher exibe 60

#### Scenario: Idade alterada permanece no caso
- **GIVEN** o fluxo Aposentadoria por Idade na etapa de tempo em anos
- **WHEN** o usuário altera Homem ou Mulher, avança e volta à etapa
- **THEN** os valores informados continuam exibidos

### Requirement: Campos do fluxo Aposentadoria por Idade
O sistema SHALL apresentar, no fluxo Aposentadoria por Idade, os dados do segurado com inclusão por campo, a espécie com sexo e filiação ao RGPS, as opções de cálculo com as abas existentes, a tabela de sobrevida, os tempos, os arredondamentos e a grade de salários com Repetir e Transferir.

#### Scenario: Dados com inclusão
- **GIVEN** o fluxo Aposentadoria por Idade na etapa de dados
- **WHEN** o usuário visualiza Nome até Observação
- **THEN** cada campo possui checkbox de inclusão e os botões Ajuda e Carregar do histórico estão disponíveis

#### Scenario: Espécie e sexo da Aposentadoria por Idade
- **GIVEN** o fluxo Aposentadoria por Idade na etapa de espécie
- **WHEN** o usuário visualiza a etapa
- **THEN** a espécie exibida é Aposentadoria por Idade, as opções Masculino e Feminino estão disponíveis e a opção de filiado ao RGPS a partir de 29/11/1999 está presente

#### Scenario: Opções iniciais da Aposentadoria por Idade
- **GIVEN** o fluxo Aposentadoria por Idade na etapa de opções, sem alíquota e data inicial alteradas pelo usuário
- **WHEN** o usuário visualiza a aba Opções de cálculo
- **THEN** a alíquota exibe 0,31, a data inicial exibe 01/07/1994 e a aba Opções e Simulações futuras está disponível

#### Scenario: Sobrevida padrão na Aposentadoria por Idade
- **GIVEN** o fluxo Aposentadoria por Idade na etapa de sobrevida, sem escolha prévia
- **WHEN** o usuário visualiza a tabela de expectativa de sobrevida
- **THEN** a opção de tabela para ambos os sexos está selecionada

#### Scenario: Tempos da Aposentadoria por Idade
- **GIVEN** o fluxo Aposentadoria por Idade na etapa de tempos
- **WHEN** o usuário visualiza a etapa
- **THEN** estão disponíveis o tempo de contribuição atual obrigatório, Grupos de 12 contribuições, Desconsiderar carência (Aux.Doença - Invalidez) e o tempo de pedágio, sem os blocos de tempo da Lei 9.876/99 e da EC nº 20

#### Scenario: Arredondamentos da Aposentadoria por Idade
- **GIVEN** o fluxo Aposentadoria por Idade na etapa de arredondamentos, sem valores alterados pelo usuário
- **WHEN** o usuário visualiza a etapa
- **THEN** a regra dos 80% maiores salários começa a partir de 2 contribuições e o total de meses do melhor PBC exibe 12

#### Scenario: Salários da Aposentadoria por Idade
- **GIVEN** o fluxo Aposentadoria por Idade na etapa de salários
- **WHEN** o usuário visualiza a grade
- **THEN** estão disponíveis Repetir Salário, Repetir teto, Repetir SM, Transferir do histórico e Finalizar

### Requirement: Troca de espécie a partir da Aposentadoria por Idade
O sistema SHALL permitir alterar a espécie enquanto o fluxo Aposentadoria por Idade estiver ativo, permanecendo no assistente RMI, e SHALL aplicar a sequência correspondente à espécie escolhida.

#### Scenario: Selecionar Aposentadoria por Idade
- **GIVEN** o assistente RMI na etapa de espécie
- **WHEN** o usuário seleciona Aposentadoria por Idade
- **THEN** a espécie fica salva no caso e o título externo passa a ser Aposentadoria por Idade

#### Scenario: Trocar espécie para Auxílio Doença regra Decreto 6939/09
- **GIVEN** o assistente RMI no fluxo Aposentadoria por Idade
- **WHEN** o usuário altera a espécie para Auxílio Doença (regra Decreto 6939/09)
- **THEN** o assistente permanece na tela RMI e volta a seguir a sequência de 8 etapas desse fluxo

#### Scenario: Trocar espécie para Auxílio Acidente
- **GIVEN** o assistente RMI no fluxo Aposentadoria por Idade
- **WHEN** o usuário altera a espécie para Auxílio Acidente
- **THEN** o assistente permanece na tela RMI e passa a seguir a sequência de 6 etapas do Auxílio Acidente

#### Scenario: Trocar espécie para Aposentadoria por Invalidez
- **GIVEN** o assistente RMI no fluxo Aposentadoria por Idade
- **WHEN** o usuário altera a espécie para Aposentadoria por Invalidez
- **THEN** o assistente permanece na tela RMI e passa a seguir a sequência de 7 etapas dessa espécie

#### Scenario: Trocar espécie para Aposentadoria por Invalidez regra Decreto 6939/09
- **GIVEN** o assistente RMI no fluxo Aposentadoria por Idade
- **WHEN** o usuário altera a espécie para Aposentadoria por Invalidez (regra Decreto 6939/09)
- **THEN** o assistente permanece na tela RMI e passa a seguir a sequência de 7 etapas dessa espécie

### Requirement: Fluxos anteriores preservados na Aposentadoria por Idade
O sistema SHALL manter as sequências já definidas de Auxílio Acidente, Aposentadoria por Invalidez e Aposentadoria por Invalidez (regra Decreto 6939/09) quando essas espécies estiverem selecionadas.

#### Scenario: Auxílio Acidente continua com 6 etapas
- **GIVEN** o assistente RMI com espécie Auxílio Acidente na etapa de dados
- **WHEN** o usuário clica em Próximo
- **THEN** a etapa seguinte é Opções de cálculo, sem passar por Espécie/sexo, idade nem art. 29 § 10

#### Scenario: Aposentadoria por Invalidez continua sem a etapa de idade
- **GIVEN** o assistente RMI com espécie Aposentadoria por Invalidez na etapa de espécie e sexo
- **WHEN** o usuário clica em Próximo
- **THEN** a etapa seguinte é Opções de cálculo, sem passar por art. 29 § 10 nem pela etapa de tempo em anos

## MODIFIED Requirements

### Requirement: Ordem das etapas do assistente RMI
O sistema SHALL navegar as etapas na ordem: Dados → Espécie/sexo → art. 29 § 10 → Opções de cálculo → Sobrevida → Tempos → Arredondamentos → Salários, quando a espécie não for Auxílio Acidente, Aposentadoria por Invalidez, Aposentadoria por Invalidez (regra Decreto 6939/09) nem Aposentadoria por Idade. Quando a espécie for Auxílio Acidente, SHALL usar a ordem desse fluxo. Quando a espécie for Aposentadoria por Invalidez ou Aposentadoria por Invalidez (regra Decreto 6939/09), SHALL usar a ordem Dados → Espécie/sexo → Opções de cálculo → Sobrevida → Tempos → Arredondamentos → Salários. Quando a espécie for Aposentadoria por Idade, SHALL usar a ordem Dados → Espécie/sexo → Tempo em anos para a aposentadoria por idade → Opções de cálculo → Sobrevida → Tempos → Arredondamentos → Salários.

#### Scenario: Próximo percorre a ordem
- **GIVEN** o assistente RMI na etapa de Dados com espécie diferente de Auxílio Acidente, de Aposentadoria por Invalidez, de Aposentadoria por Invalidez (regra Decreto 6939/09) e de Aposentadoria por Idade
- **WHEN** o usuário avança com Próximo até a última etapa
- **THEN** as etapas intermediárias aparecem na ordem Dados, Espécie, art. 29 § 10, Opções, Sobrevida, Tempos, Arredondamentos e Salários

### Requirement: Etapa art. 29 § 10
O sistema SHALL exibir, em etapa própria após espécie/sexo, o checkbox “Não exceder à média simples aritmética dos últimos 12 salários-de-contribuição” (art. 29 § 10 da Lei 8.213/91), quando a espécie não for Auxílio Acidente, Aposentadoria por Invalidez, Aposentadoria por Invalidez (regra Decreto 6939/09) nem Aposentadoria por Idade.

#### Scenario: Marcar limite da média dos 12
- **GIVEN** a etapa art. 29 § 10
- **WHEN** o usuário marca o checkbox e avança
- **THEN** a opção permanece persistida no caso ao retornar à etapa

### Requirement: Etapa de tempos de contribuição e pedágio
O sistema SHALL coletar tempo de contribuição atual (obrigatório), tempo de pedágio, tempo Lei 9.876/99 (com desconsiderar idade mínima) e tempo EC nº 20, cada um em anos/meses/dias. Quando a espécie for Aposentadoria por Invalidez (regra Decreto 6939/09), SHALL coletar o tempo de contribuição atual obrigatório, a opção de desconsiderar carência e o tempo de pedágio, sem exibir os blocos Lei 9.876/99 e EC nº 20. Quando a espécie for Aposentadoria por Idade, SHALL coletar o tempo de contribuição atual obrigatório, Grupos de 12 contribuições, a opção de desconsiderar carência e o tempo de pedágio, sem exibir os blocos Lei 9.876/99 e EC nº 20.

#### Scenario: Contribuição atual obrigatória
- **GIVEN** a etapa de tempos com anos/meses/dias de contribuição atual vazios
- **WHEN** o usuário tenta avançar ou finalizar sem preencher o tempo de contribuição atual
- **THEN** o sistema impede o avanço e informa que o preenchimento é obrigatório

### Requirement: Chrome externo com nome da espécie
O sistema SHALL exibir, no assistente RMI, uma barra externa cujo título é o nome da espécie selecionada (ex.: Auxílio Doença (regra Decreto 6939/09), Auxílio Acidente, Aposentadoria por Invalidez, Aposentadoria por Invalidez (regra Decreto 6939/09) ou Aposentadoria por Idade) e uma ação + Add disponível como stub no protótipo.

#### Scenario: Título reflete Auxílio Doença Decreto 6939/09
- **GIVEN** o assistente RMI aberto com espécie Auxílio Doença (regra Decreto 6939/09)
- **WHEN** o usuário visualiza o cabeçalho externo
- **THEN** o título exibido é Auxílio Doença (regra Decreto 6939/09) e a ação + Add está visível

#### Scenario: Título atualiza ao mudar a espécie
- **GIVEN** o assistente RMI na etapa de espécie
- **WHEN** o usuário seleciona outra espécie da lista
- **THEN** a barra externa passa a mostrar o nome da nova espécie

#### Scenario: Título reflete Aposentadoria por Invalidez regra Decreto 6939/09
- **GIVEN** o assistente RMI aberto com espécie Aposentadoria por Invalidez (regra Decreto 6939/09)
- **WHEN** o usuário visualiza o cabeçalho externo
- **THEN** o título exibido é Aposentadoria por Invalidez (regra Decreto 6939/09) e a ação + Add está visível

#### Scenario: Título reflete Aposentadoria por Idade
- **GIVEN** o assistente RMI aberto com espécie Aposentadoria por Idade
- **WHEN** o usuário visualiza o cabeçalho externo
- **THEN** o título exibido é Aposentadoria por Idade e a ação + Add está visível

### Requirement: Sequência de etapas do fluxo Auxílio Doença
O sistema SHALL manter a ordem Dados → Espécie/sexo → art. 29 § 10 → Opções → Sobrevida → Tempos → Arredondamentos → Salários, com Voltar/Próximo e Finalizar na última etapa, quando a espécie não for Auxílio Acidente, Aposentadoria por Invalidez, Aposentadoria por Invalidez (regra Decreto 6939/09) nem Aposentadoria por Idade.

#### Scenario: Percorrer até Finalizar
- **GIVEN** o assistente RMI na primeira etapa com espécie Auxílio Doença (regra Decreto 6939/09) e tempo de contribuição atual preenchido antes da conclusão
- **WHEN** o usuário avança pelas etapas até Salários e clica em Finalizar
- **THEN** o assistente fecha e o fluxo de cálculo do caso é acionado
