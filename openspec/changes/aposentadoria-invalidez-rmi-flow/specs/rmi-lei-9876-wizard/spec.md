# Spec Delta

## ADDED Requirements

### Requirement: Fluxo da espécie Aposentadoria por Invalidez
O sistema SHALL, quando a espécie do caso for Aposentadoria por Invalidez, conduzir o assistente RMI na ordem Dados → Espécie/sexo → Opções de cálculo → Sobrevida → Tempos → Arredondamentos → Salários.

#### Scenario: Próximo a partir da espécie
- **GIVEN** o assistente RMI com espécie Aposentadoria por Invalidez na etapa de espécie e sexo
- **WHEN** o usuário clica em Próximo
- **THEN** a etapa seguinte é Opções de cálculo, sem passar por art. 29 § 10

#### Scenario: Percorrer Aposentadoria por Invalidez até Finalizar
- **GIVEN** o assistente RMI com espécie Aposentadoria por Invalidez e tempo de contribuição atual preenchido antes da conclusão
- **WHEN** o usuário avança de Dados até Salários e clica em Finalizar
- **THEN** o assistente fecha e o fluxo de cálculo do caso é acionado

### Requirement: Chrome da Aposentadoria por Invalidez
O sistema SHALL exibir, no fluxo Aposentadoria por Invalidez, a barra externa com o título Aposentadoria por Invalidez e a ação + Add, e o cartão interno com o título Cálculo ou Simulação de Renda Mensal Inicial Lei 9.876 de 29/11/99.

#### Scenario: Título externo Aposentadoria por Invalidez
- **GIVEN** o assistente RMI aberto com espécie Aposentadoria por Invalidez
- **WHEN** o usuário visualiza o cabeçalho
- **THEN** o título externo é Aposentadoria por Invalidez, a ação + Add está visível e o cartão interno mostra o título da Lei 9.876

### Requirement: Campos do fluxo Aposentadoria por Invalidez
O sistema SHALL apresentar, no fluxo Aposentadoria por Invalidez, os dados do segurado com inclusão por campo, a espécie com sexo e filiação ao RGPS, as opções de cálculo com as abas existentes, a tabela de sobrevida, os tempos, os arredondamentos e a grade de salários com Repetir e Transferir.

#### Scenario: Dados com inclusão
- **GIVEN** o fluxo Aposentadoria por Invalidez na etapa de dados
- **WHEN** o usuário visualiza Nome até Observação
- **THEN** cada campo possui checkbox de inclusão e os botões Ajuda e Carregar do histórico estão disponíveis

#### Scenario: Espécie e sexo da Aposentadoria por Invalidez
- **GIVEN** o fluxo Aposentadoria por Invalidez na etapa de espécie
- **WHEN** o usuário visualiza a etapa
- **THEN** a espécie exibida é Aposentadoria por Invalidez, as opções Masculino e Feminino estão disponíveis e a opção de filiado ao RGPS a partir de 29/11/1999 está presente

#### Scenario: Opções iniciais da Aposentadoria por Invalidez
- **GIVEN** o fluxo Aposentadoria por Invalidez na etapa de opções, sem alíquota e data inicial alteradas pelo usuário
- **WHEN** o usuário visualiza a aba Opções de cálculo
- **THEN** a alíquota exibe 0,31, a data inicial exibe 01/07/1994 e a aba Opções e Simulações futuras está disponível

#### Scenario: Sobrevida padrão na Aposentadoria por Invalidez
- **GIVEN** o fluxo Aposentadoria por Invalidez na etapa de sobrevida, sem escolha prévia
- **WHEN** o usuário visualiza a tabela de expectativa de sobrevida
- **THEN** a opção de tabela para ambos os sexos está selecionada

#### Scenario: Tempos da Aposentadoria por Invalidez
- **GIVEN** o fluxo Aposentadoria por Invalidez na etapa de tempos
- **WHEN** o usuário visualiza a etapa
- **THEN** estão disponíveis o tempo de contribuição atual obrigatório, a opção Desconsiderar carência (Aux.Doença - Invalidez) e o tempo de pedágio

#### Scenario: Salários da Aposentadoria por Invalidez
- **GIVEN** o fluxo Aposentadoria por Invalidez na etapa de salários
- **WHEN** o usuário visualiza a grade
- **THEN** estão disponíveis Repetir Salário, Repetir teto, Repetir SM, Transferir do histórico e Finalizar

### Requirement: Troca de espécie a partir da Aposentadoria por Invalidez
O sistema SHALL permitir alterar a espécie enquanto o fluxo Aposentadoria por Invalidez estiver ativo, permanecendo no assistente RMI, e SHALL aplicar a sequência correspondente à espécie escolhida.

#### Scenario: Selecionar Aposentadoria por Invalidez
- **GIVEN** o assistente RMI na etapa de espécie
- **WHEN** o usuário seleciona Aposentadoria por Invalidez
- **THEN** a espécie fica salva no caso e o título externo passa a ser Aposentadoria por Invalidez

#### Scenario: Trocar espécie a partir da Aposentadoria por Invalidez
- **GIVEN** o assistente RMI no fluxo Aposentadoria por Invalidez
- **WHEN** o usuário altera a espécie para Auxílio Doença (regra Decreto 6939/09)
- **THEN** o assistente permanece na tela RMI e volta a seguir a sequência de 8 etapas desse fluxo

#### Scenario: Voltar para Auxílio Acidente
- **GIVEN** o assistente RMI no fluxo Aposentadoria por Invalidez
- **WHEN** o usuário altera a espécie para Auxílio Acidente
- **THEN** o assistente permanece na tela RMI e passa a seguir a sequência de 6 etapas do Auxílio Acidente

### Requirement: Fluxo Auxílio Acidente preservado
O sistema SHALL, quando a espécie do caso for Auxílio Acidente, continuar conduzindo o assistente RMI na ordem Dados → Opções de cálculo → Sobrevida → Tempos → Arredondamentos → Salários.

#### Scenario: Auxílio Acidente continua sem etapa de espécie
- **GIVEN** o assistente RMI com espécie Auxílio Acidente na etapa de dados
- **WHEN** o usuário clica em Próximo
- **THEN** a etapa seguinte é Opções de cálculo, sem passar por Espécie/sexo nem art. 29 § 10

## MODIFIED Requirements

### Requirement: Ordem das etapas do assistente RMI
O sistema SHALL navegar as etapas na ordem: Dados → Espécie/sexo → art. 29 § 10 → Opções de cálculo → Sobrevida → Tempos → Arredondamentos → Salários, quando a espécie não for Auxílio Acidente nem Aposentadoria por Invalidez. Quando a espécie for Auxílio Acidente, SHALL usar a ordem desse fluxo. Quando a espécie for Aposentadoria por Invalidez, SHALL usar a ordem Dados → Espécie/sexo → Opções de cálculo → Sobrevida → Tempos → Arredondamentos → Salários.

#### Scenario: Próximo percorre a ordem
- **GIVEN** o assistente RMI na etapa de Dados com espécie diferente de Auxílio Acidente e de Aposentadoria por Invalidez
- **WHEN** o usuário avança com Próximo até a última etapa
- **THEN** as etapas intermediárias aparecem na ordem Dados, Espécie, art. 29 § 10, Opções, Sobrevida, Tempos, Arredondamentos e Salários

### Requirement: Etapa art. 29 § 10
O sistema SHALL exibir, em etapa própria após espécie/sexo, o checkbox “Não exceder à média simples aritmética dos últimos 12 salários-de-contribuição” (art. 29 § 10 da Lei 8.213/91), quando a espécie não for Auxílio Acidente nem Aposentadoria por Invalidez.

#### Scenario: Marcar limite da média dos 12
- **GIVEN** a etapa art. 29 § 10
- **WHEN** o usuário marca o checkbox e avança
- **THEN** a opção permanece persistida no caso ao retornar à etapa

### Requirement: Chrome externo com nome da espécie
O sistema SHALL exibir, no assistente RMI, uma barra externa cujo título é o nome da espécie selecionada (ex.: Auxílio Doença (regra Decreto 6939/09), Auxílio Acidente ou Aposentadoria por Invalidez) e uma ação + Add disponível como stub no protótipo.

#### Scenario: Título reflete Auxílio Doença Decreto 6939/09
- **GIVEN** o assistente RMI aberto com espécie Auxílio Doença (regra Decreto 6939/09)
- **WHEN** o usuário visualiza o cabeçalho externo
- **THEN** o título exibido é Auxílio Doença (regra Decreto 6939/09) e a ação + Add está visível

#### Scenario: Título atualiza ao mudar a espécie
- **GIVEN** o assistente RMI na etapa de espécie
- **WHEN** o usuário seleciona outra espécie da lista
- **THEN** a barra externa passa a mostrar o nome da nova espécie

#### Scenario: Título reflete Aposentadoria por Invalidez
- **GIVEN** o assistente RMI aberto com espécie Aposentadoria por Invalidez
- **WHEN** o usuário visualiza o cabeçalho externo
- **THEN** o título exibido é Aposentadoria por Invalidez e a ação + Add está visível

### Requirement: Sequência de etapas do fluxo Auxílio Doença
O sistema SHALL manter a ordem Dados → Espécie/sexo → art. 29 § 10 → Opções → Sobrevida → Tempos → Arredondamentos → Salários, com Voltar/Próximo e Finalizar na última etapa, quando a espécie não for Auxílio Acidente nem Aposentadoria por Invalidez.

#### Scenario: Percorrer até Finalizar
- **GIVEN** o assistente RMI na primeira etapa com espécie Auxílio Doença (regra Decreto 6939/09) e tempo de contribuição atual preenchido antes da conclusão
- **WHEN** o usuário avança pelas etapas até Salários e clica em Finalizar
- **THEN** o assistente fecha e o fluxo de cálculo do caso é acionado
