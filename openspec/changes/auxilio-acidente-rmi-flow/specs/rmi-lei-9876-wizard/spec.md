# Spec Delta

## ADDED Requirements

### Requirement: Fluxo da espécie Auxílio Acidente
O sistema SHALL, quando a espécie do caso for Auxílio Acidente, conduzir o assistente RMI na ordem Dados → Opções de cálculo → Sobrevida → Tempos → Arredondamentos → Salários.

#### Scenario: Próximo a partir dos dados
- **GIVEN** o assistente RMI com espécie Auxílio Acidente na etapa de dados
- **WHEN** o usuário clica em Próximo
- **THEN** a etapa seguinte é Opções de cálculo, sem passar por Espécie/sexo nem art. 29 § 10

#### Scenario: Percorrer Auxílio Acidente até Finalizar
- **GIVEN** o assistente RMI com espécie Auxílio Acidente e tempo de contribuição atual preenchido antes da conclusão
- **WHEN** o usuário avança de Dados até Salários e clica em Finalizar
- **THEN** o assistente fecha e o fluxo de cálculo do caso é acionado

### Requirement: Chrome do Auxílio Acidente
O sistema SHALL exibir, no fluxo Auxílio Acidente, a barra externa com o título Auxílio Acidente e a ação + Add, e o cartão interno com o título Cálculo ou Simulação de Renda Mensal Inicial Lei 9.876 de 29/11/99.

#### Scenario: Título externo Auxílio Acidente
- **GIVEN** o assistente RMI aberto com espécie Auxílio Acidente
- **WHEN** o usuário visualiza o cabeçalho
- **THEN** o título externo é Auxílio Acidente, a ação + Add está visível e o cartão interno mostra o título da Lei 9.876

### Requirement: Campos do fluxo Auxílio Acidente
O sistema SHALL apresentar, no fluxo Auxílio Acidente, os dados do segurado com inclusão por campo, as opções de cálculo com as abas existentes, a tabela de sobrevida, os tempos, os arredondamentos e a grade de salários com Repetir e Transferir.

#### Scenario: Dados com inclusão
- **GIVEN** o fluxo Auxílio Acidente na etapa de dados
- **WHEN** o usuário visualiza Nome até Observação
- **THEN** cada campo possui checkbox de inclusão e os botões Ajuda e Carregar do histórico estão disponíveis

#### Scenario: Opções iniciais do Auxílio Acidente
- **GIVEN** o fluxo Auxílio Acidente na etapa de opções, sem alíquota e data inicial alteradas pelo usuário
- **WHEN** o usuário visualiza a aba Opções de cálculo
- **THEN** a alíquota exibe 0,31, a data inicial exibe 01/07/1994 e a aba Opções e Simulações futuras está disponível

#### Scenario: Sobrevida padrão no Auxílio Acidente
- **GIVEN** o fluxo Auxílio Acidente na etapa de sobrevida, sem escolha prévia
- **WHEN** o usuário visualiza a tabela de expectativa de sobrevida
- **THEN** a opção de tabela para ambos os sexos está selecionada

#### Scenario: Tempos do Auxílio Acidente
- **GIVEN** o fluxo Auxílio Acidente na etapa de tempos
- **WHEN** o usuário visualiza a etapa
- **THEN** estão disponíveis o tempo de contribuição atual obrigatório, a opção Desconsiderar carência (Aux.Doença - Invalidez) e o tempo de pedágio

#### Scenario: Salários do Auxílio Acidente
- **GIVEN** o fluxo Auxílio Acidente na etapa de salários
- **WHEN** o usuário visualiza a grade
- **THEN** estão disponíveis Repetir Salário, Repetir teto, Repetir SM, Transferir do histórico e Finalizar

### Requirement: Escolha de espécie no fluxo Auxílio Acidente
O sistema SHALL permitir alterar a espécie enquanto o fluxo Auxílio Acidente estiver ativo, permanecendo no assistente RMI, e SHALL aplicar a sequência correspondente à espécie escolhida.

#### Scenario: Selecionar Auxílio Acidente
- **GIVEN** o assistente RMI na etapa de espécie do fluxo que a exibe
- **WHEN** o usuário seleciona Auxílio Acidente
- **THEN** a espécie fica salva no caso e o título externo passa a ser Auxílio Acidente

#### Scenario: Trocar espécie a partir do Auxílio Acidente
- **GIVEN** o assistente RMI no fluxo Auxílio Acidente
- **WHEN** o usuário altera a espécie para Auxílio Doença (regra Decreto 6939/09)
- **THEN** o assistente permanece na tela RMI e volta a seguir a sequência desse fluxo

## MODIFIED Requirements

### Requirement: Ordem das etapas do assistente RMI
O sistema SHALL navegar as etapas na ordem: Dados → Espécie/sexo → art. 29 § 10 → Opções de cálculo → Sobrevida → Tempos → Arredondamentos → Salários, quando a espécie não for Auxílio Acidente. Quando a espécie for Auxílio Acidente, SHALL usar a ordem desse fluxo.

#### Scenario: Próximo percorre a ordem
- **GIVEN** o assistente RMI na etapa de Dados com espécie diferente de Auxílio Acidente
- **WHEN** o usuário avança com Próximo até a última etapa
- **THEN** as etapas intermediárias aparecem na ordem Dados, Espécie, art. 29 § 10, Opções, Sobrevida, Tempos, Arredondamentos e Salários

### Requirement: Etapa art. 29 § 10
O sistema SHALL exibir, em etapa própria após espécie/sexo, o checkbox “Não exceder à média simples aritmética dos últimos 12 salários-de-contribuição” (art. 29 § 10 da Lei 8.213/91), quando a espécie não for Auxílio Acidente.

#### Scenario: Marcar limite da média dos 12
- **GIVEN** a etapa art. 29 § 10
- **WHEN** o usuário marca o checkbox e avança
- **THEN** a opção permanece persistida no caso ao retornar à etapa

### Requirement: Chrome externo com nome da espécie
O sistema SHALL exibir, no assistente RMI, uma barra externa cujo título é o nome da espécie selecionada (ex.: Auxílio Doença (regra Decreto 6939/09) ou Auxílio Acidente) e uma ação + Add disponível como stub no protótipo.

#### Scenario: Título reflete Auxílio Doença Decreto 6939/09
- **GIVEN** o assistente RMI aberto com espécie Auxílio Doença (regra Decreto 6939/09)
- **WHEN** o usuário visualiza o cabeçalho externo
- **THEN** o título exibido é Auxílio Doença (regra Decreto 6939/09) e a ação + Add está visível

#### Scenario: Título atualiza ao mudar a espécie
- **GIVEN** o assistente RMI na etapa de espécie
- **WHEN** o usuário seleciona outra espécie da lista
- **THEN** a barra externa passa a mostrar o nome da nova espécie

#### Scenario: Título reflete Auxílio Acidente
- **GIVEN** o assistente RMI aberto com espécie Auxílio Acidente
- **WHEN** o usuário visualiza o cabeçalho externo
- **THEN** o título exibido é Auxílio Acidente e a ação + Add está visível
