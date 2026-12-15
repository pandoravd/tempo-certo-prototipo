# rmi-lei-9876-wizard Specification

## Purpose

Define o assistente multi-etapas da modalidade RMI Lei 9.876/99, incluindo o fluxo Auxílio Doença, da abertura após o Histórico até a etapa de salários e Finalizar.

## Requirements

### Requirement: Abertura após Finalizar do Histórico
O sistema SHALL abrir o assistente RMI Lei 9.876 quando o usuário finalizar o Histórico com essa modalidade selecionada e sem o assistente de tempo pendente no mesmo fluxo.

#### Scenario: Somente RMI selecionada
- **GIVEN** um caso no Histórico com a modalidade RMI Lei 9.876 selecionada e sem a modalidade de tempo comum/especial
- **WHEN** o usuário clica em Finalizar
- **THEN** o sistema fecha o Histórico e exibe o assistente RMI Lei 9.876

#### Scenario: Modalidade RMI ausente
- **GIVEN** um caso no Histórico sem a modalidade RMI Lei 9.876
- **WHEN** o usuário clica em Finalizar
- **THEN** o sistema NÃO abre o assistente RMI Lei 9.876

### Requirement: Abertura após modalidade RMI Lei 9.876
O sistema SHALL abrir o assistente RMI Lei 9.876 quando o usuário finalizar o Histórico com essa modalidade selecionada (e sem assistente de tempo pendente no mesmo fluxo).

#### Scenario: Fluxo Auxílio Doença via RMI
- **GIVEN** um caso no Histórico com a modalidade RMI Lei 9.876 selecionada
- **WHEN** o usuário clica em Finalizar
- **THEN** o sistema fecha o Histórico e exibe o assistente RMI Lei 9.876

### Requirement: Etapa de dados do segurado com inclusão por campo
O sistema SHALL exibir Nome, Endereço, Complemento, NIT, Número do Benefício, APS, RG, CTPS, CPF e Observação, cada um com checkbox de inclusão, além de Ajuda e Carregar do histórico.

#### Scenario: Carregar do histórico
- **GIVEN** o assistente RMI na etapa de dados e um caso com dados do cliente
- **WHEN** o usuário aciona Carregar do histórico
- **THEN** os campos são preenchidos a partir dos dados do segurado já salvos no caso

### Requirement: Etapa de dados do segurado
O sistema SHALL exibir Nome, Endereço, Complemento, NIT, Número do Benefício, APS, RG, CTPS, CPF e Observação, cada um com checkbox de inclusão, além de Ajuda e Carregar do histórico.

#### Scenario: Campos até Observação
- **GIVEN** o assistente RMI na primeira etapa
- **WHEN** o usuário visualiza a tela de dados
- **THEN** os campos de Nome até Observação estão disponíveis com checkbox de inclusão

### Requirement: Etapa de espécie, sexo e regra RGPS
O sistema SHALL permitir escolher a espécie do benefício na lista do produto, o sexo e a flag de filiado ao RGPS a partir de 29/11/1999 (regra geral art. 29, I e II).

#### Scenario: Seleção de espécie
- **GIVEN** a etapa de espécie
- **WHEN** o usuário escolhe uma espécie na lista
- **THEN** o valor selecionado permanece ao avançar de etapa

### Requirement: Etapa de espécie e sexo
O sistema SHALL permitir escolher a espécie do benefício na lista do produto (incluindo Auxílio Doença) e o sexo (Masculino/Feminino) na mesma etapa.

#### Scenario: Escolher Auxílio Doença
- **GIVEN** a etapa de espécie e sexo
- **WHEN** o usuário seleciona Auxílio Doença e um sexo
- **THEN** os valores permanecem ao avançar de etapa

### Requirement: Etapa art. 29 § 10
O sistema SHALL exibir, em etapa própria após espécie/sexo, o checkbox “Não exceder à média simples aritmética dos últimos 12 salários-de-contribuição” (art. 29 § 10 da Lei 8.213/91), quando a espécie não for Auxílio Acidente, Aposentadoria por Invalidez, Aposentadoria por Invalidez (regra Decreto 6939/09), Aposentadoria por Idade, Aposentadoria por Tempo de Serviço de Professor (até nível médio) nem Aposentadoria Especial.

#### Scenario: Marcar limite da média dos 12
- **GIVEN** a etapa art. 29 § 10
- **WHEN** o usuário marca o checkbox e avança
- **THEN** a opção permanece persistida no caso ao retornar à etapa

### Requirement: Etapa de opções de cálculo
O sistema SHALL coletar data final do cálculo, data de nascimento, alíquota, aplicação do fator 85/95 e opções sobre salários anteriores a 07/94, com abas Opções de cálculo e Opções e Simulações futuras.

#### Scenario: Valores iniciais
- **WHEN** o usuário chega à etapa de opções de cálculo sem valores prévios de alíquota e data inicial 07/94
- **THEN** a alíquota exibe 0,31 e a data inicial para o cálculo exibe 01/07/1994

### Requirement: Etapa de opções de cálculo com abas
O sistema SHALL coletar opções de cálculo (data final, nascimento, alíquota, fator 85/95, salários anteriores a 07/94) na aba Opções de cálculo e exibir a aba Opções e Simulações futuras.

#### Scenario: Alternar abas
- **GIVEN** a etapa de opções de cálculo
- **WHEN** o usuário seleciona a aba Opções e Simulações futuras e depois Opções de cálculo
- **THEN** ambas as abas são alcançáveis e a aba de cálculo mantém os campos preenchidos

### Requirement: Etapa de expectativa de sobrevida e preenchimentos opcionais
O sistema SHALL permitir escolher a tabela de expectativa de sobrevida (ambos os sexos ou somente homens) e flags opcionais de não aplicar fator previdenciário, mínimo divisor, regra dos 80% maiores e índices negativos.

#### Scenario: Padrão de sobrevida
- **WHEN** o usuário chega à etapa de expectativa de sobrevida sem escolha prévia
- **THEN** a opção de tabela para ambos os sexos está selecionada

### Requirement: Etapa de expectativa de sobrevida
O sistema SHALL permitir escolher a tabela de expectativa de sobrevida, com padrão recomendado de tabela para ambos os sexos.

#### Scenario: Padrão ambos os sexos
- **WHEN** o usuário chega à etapa de expectativa de sobrevida sem escolha prévia
- **THEN** a opção de tabela para ambos os sexos está selecionada

### Requirement: Etapa de tempos de contribuição e pedágio
O sistema SHALL coletar tempo de contribuição atual (obrigatório), tempo de pedágio, tempo Lei 9.876/99 (com desconsiderar idade mínima) e tempo EC nº 20, cada um em anos/meses/dias. Quando a espécie for Aposentadoria por Invalidez (regra Decreto 6939/09), Aposentadoria por Tempo de Serviço de Professor (até nível médio) ou Aposentadoria Especial, SHALL coletar o tempo de contribuição atual obrigatório, a opção de desconsiderar carência e o tempo de pedágio, sem exibir os blocos Lei 9.876/99 e EC nº 20. Quando a espécie for Aposentadoria por Idade, SHALL coletar o tempo de contribuição atual obrigatório, Grupos de 12 contribuições, a opção de desconsiderar carência e o tempo de pedágio, sem exibir os blocos Lei 9.876/99 e EC nº 20.

#### Scenario: Contribuição atual obrigatória
- **GIVEN** a etapa de tempos com anos/meses/dias de contribuição atual vazios
- **WHEN** o usuário tenta avançar ou finalizar sem preencher o tempo de contribuição atual
- **THEN** o sistema impede o avanço e informa que o preenchimento é obrigatório

### Requirement: Etapa de tempo de contribuição atual
O sistema SHALL coletar o tempo de contribuição atual em anos/meses/dias como preenchimento obrigatório antes de concluir o assistente.

#### Scenario: Bloqueio sem contribuição atual
- **GIVEN** a etapa de tempos com contribuição atual vazia
- **WHEN** o usuário tenta avançar ou finalizar
- **THEN** o sistema impede o avanço e informa que o preenchimento é obrigatório

### Requirement: Etapa de configurações de arredondamentos
O sistema SHALL exibir configurações de arredondamentos (regra dos 80% maiores a partir de N contribuições e opções de melhor PBC) em etapa própria após os tempos.

#### Scenario: Ajustar arredondamento
- **GIVEN** a etapa de arredondamentos
- **WHEN** o usuário altera o número de contribuições da regra dos 80% e avança
- **THEN** o valor permanece ao voltar à etapa

### Requirement: Etapa de salários com Repetir e Transferir
O sistema SHALL exibir a grade de salários de contribuição com ações Repetir salário, Repetir teto, Repetir SM e Transferir do histórico, e permitir Finalizar nesta etapa.

#### Scenario: Transferir do histórico
- **GIVEN** a etapa de salários e um caso com salários no Histórico
- **WHEN** o usuário aciona Transferir do histórico
- **THEN** a grade passa a refletir os salários do Histórico do caso

#### Scenario: Finalizar na etapa de salários
- **GIVEN** a etapa de salários com tempo de contribuição atual já preenchido
- **WHEN** o usuário clica em Finalizar
- **THEN** as opções e salários ficam no caso, o workspace é exibido e o cálculo RMI Lei 9.876 é executado

### Requirement: Ordem das etapas do assistente RMI
O sistema SHALL navegar as etapas na ordem: Dados → Espécie/sexo → art. 29 § 10 → Opções de cálculo → Sobrevida → Tempos → Arredondamentos → Salários, quando a espécie não for Auxílio Acidente, Aposentadoria por Invalidez, Aposentadoria por Invalidez (regra Decreto 6939/09), Aposentadoria por Idade, Aposentadoria por Tempo de Serviço de Professor (até nível médio) nem Aposentadoria Especial. Quando a espécie for Auxílio Acidente, SHALL usar a ordem desse fluxo. Quando a espécie for Aposentadoria por Invalidez, Aposentadoria por Invalidez (regra Decreto 6939/09) ou Aposentadoria por Tempo de Serviço de Professor (até nível médio), SHALL usar a ordem Dados → Espécie/sexo → Opções de cálculo → Sobrevida → Tempos → Arredondamentos → Salários. Quando a espécie for Aposentadoria por Idade, SHALL usar a ordem Dados → Espécie/sexo → Tempo em anos para a aposentadoria por idade → Opções de cálculo → Sobrevida → Tempos → Arredondamentos → Salários. Quando a espécie for Aposentadoria Especial, SHALL usar a ordem Dados → Espécie/sexo → Opções de cálculo → Sobrevida → Tempos → Salários.

#### Scenario: Próximo percorre a ordem
- **GIVEN** o assistente RMI na etapa de Dados com espécie diferente de Auxílio Acidente, de Aposentadoria por Invalidez, de Aposentadoria por Invalidez (regra Decreto 6939/09), de Aposentadoria por Idade, de Aposentadoria por Tempo de Serviço de Professor (até nível médio) e de Aposentadoria Especial
- **WHEN** o usuário avança com Próximo até a última etapa
- **THEN** as etapas intermediárias aparecem na ordem Dados, Espécie, art. 29 § 10, Opções, Sobrevida, Tempos, Arredondamentos e Salários

### Requirement: Navegação e conclusão do assistente RMI
O sistema SHALL oferecer Voltar e Próximo entre etapas; ao concluir, SHALL persistir as opções no caso, abrir o workspace e executar o cálculo da modalidade RMI Lei 9.876.

#### Scenario: Concluir assistente
- **GIVEN** o assistente RMI com tempo de contribuição atual preenchido e salários do caso disponíveis quando exigidos pelo motor
- **WHEN** o usuário conclui a última etapa
- **THEN** as opções ficam no caso, o workspace é exibido e o cálculo RMI Lei 9.876 é executado

### Requirement: Chrome externo com nome da espécie
O sistema SHALL exibir, no assistente RMI, uma barra externa cujo título é o nome da espécie selecionada (ex.: Auxílio Doença (regra Decreto 6939/09), Auxílio Acidente, Aposentadoria por Invalidez, Aposentadoria por Invalidez (regra Decreto 6939/09), Aposentadoria por Idade, Aposentadoria por Tempo de Serviço de Professor (até nível médio) ou Aposentadoria Especial) e uma ação + Add disponível como stub no protótipo.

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

#### Scenario: Título reflete Professor até nível médio
- **GIVEN** o assistente RMI aberto com espécie Aposentadoria por Tempo de Serviço de Professor (até nível médio)
- **WHEN** o usuário visualiza o cabeçalho externo
- **THEN** o título exibido é Aposentadoria por Tempo de Serviço de Professor (até nível médio) e a ação + Add está visível

#### Scenario: Título reflete Aposentadoria Especial
- **GIVEN** o assistente RMI aberto com espécie Aposentadoria Especial
- **WHEN** o usuário visualiza o cabeçalho externo
- **THEN** o título exibido é Aposentadoria Especial e a ação + Add está visível

### Requirement: Cartão interno Lei 9.876 com cabeçalho teal
O sistema SHALL apresentar o conteúdo de cada etapa do assistente RMI em um cartão interno com cabeçalho escuro, destaque laranja e título Cálculo ou Simulação de Renda Mensal Inicial Lei 9.876 de 29/11/99, com controle de informação.

#### Scenario: Cartão visível em qualquer etapa
- **GIVEN** o assistente RMI em qualquer etapa
- **WHEN** o usuário visualiza o corpo do assistente
- **THEN** o cartão com o título da Lei 9.876 e cabeçalho escuro com destaque laranja está presente

### Requirement: Espécie padrão Auxílio Doença Decreto 6939/09
O sistema SHALL iniciar o assistente RMI com a espécie Auxílio Doença (regra Decreto 6939/09) quando o caso ainda não tiver espécie definida pelo usuário.

#### Scenario: Abertura com espécie padrão
- **GIVEN** um caso sem espécie RMI escolhida previamente
- **WHEN** o assistente RMI é aberto
- **THEN** a espécie Auxílio Doença (regra Decreto 6939/09) está selecionada

### Requirement: Sequência de etapas do fluxo Auxílio Doença
O sistema SHALL manter a ordem Dados → Espécie/sexo → art. 29 § 10 → Opções → Sobrevida → Tempos → Arredondamentos → Salários, com Voltar/Próximo e Finalizar na última etapa, quando a espécie não for Auxílio Acidente, Aposentadoria por Invalidez, Aposentadoria por Invalidez (regra Decreto 6939/09), Aposentadoria por Idade, Aposentadoria por Tempo de Serviço de Professor (até nível médio) nem Aposentadoria Especial.

#### Scenario: Percorrer até Finalizar
- **GIVEN** o assistente RMI na primeira etapa com espécie Auxílio Doença (regra Decreto 6939/09) e tempo de contribuição atual preenchido antes da conclusão
- **WHEN** o usuário avança pelas etapas até Salários e clica em Finalizar
- **THEN** o assistente fecha e o fluxo de cálculo do caso é acionado

### Requirement: Layout clássico dos campos nas etapas
O sistema SHALL organizar os campos de cada etapa com agrupamentos (fieldsets/legendas) e checkboxes de inclusão nos dados do segurado, alinhados às telas de referência do Auxílio Doença.

#### Scenario: Dados do segurado com checkboxes
- **GIVEN** a etapa de dados do segurado
- **WHEN** o usuário visualiza Nome até Observação
- **THEN** cada campo relevante possui checkbox de inclusão e os botões Ajuda e Carregar do histórico estão disponíveis

### Requirement: Fluxo da espécie Aposentadoria por Invalidez regra Decreto 6939/09
O sistema SHALL, quando a espécie do caso for Aposentadoria por Invalidez (regra Decreto 6939/09), conduzir o assistente RMI na ordem Dados → Espécie/sexo → Opções de cálculo → Sobrevida → Tempos → Arredondamentos → Salários.

#### Scenario: Próximo a partir da espécie
- **GIVEN** o assistente RMI com espécie Aposentadoria por Invalidez (regra Decreto 6939/09) na etapa de espécie e sexo
- **WHEN** o usuário clica em Próximo
- **THEN** a etapa seguinte é Opções de cálculo, sem passar por art. 29 § 10

#### Scenario: Percorrer a regra Decreto 6939/09 até Finalizar
- **GIVEN** o assistente RMI com espécie Aposentadoria por Invalidez (regra Decreto 6939/09) e tempo de contribuição atual preenchido antes da conclusão
- **WHEN** o usuário avança de Dados até Salários e clica em Finalizar
- **THEN** o assistente fecha e o fluxo de cálculo do caso é acionado

### Requirement: Chrome da Aposentadoria por Invalidez regra Decreto 6939/09
O sistema SHALL exibir, no fluxo Aposentadoria por Invalidez (regra Decreto 6939/09), a barra externa com o título Aposentadoria por Invalidez (regra Decreto 6939/09) e a ação + Add, e o cartão interno com o título Cálculo ou Simulação de Renda Mensal Inicial Lei 9.876 de 29/11/99.

#### Scenario: Título externo da regra Decreto 6939/09
- **GIVEN** o assistente RMI aberto com espécie Aposentadoria por Invalidez (regra Decreto 6939/09)
- **WHEN** o usuário visualiza o cabeçalho
- **THEN** o título externo é Aposentadoria por Invalidez (regra Decreto 6939/09), a ação + Add está visível e o cartão interno mostra o título da Lei 9.876

### Requirement: Campos do fluxo Aposentadoria por Invalidez regra Decreto 6939/09
O sistema SHALL apresentar, no fluxo Aposentadoria por Invalidez (regra Decreto 6939/09), os dados do segurado com inclusão por campo, a espécie com sexo e filiação ao RGPS, as opções de cálculo com as abas existentes, a tabela de sobrevida, os tempos, os arredondamentos e a grade de salários com Repetir e Transferir.

#### Scenario: Dados com inclusão
- **GIVEN** o fluxo Aposentadoria por Invalidez (regra Decreto 6939/09) na etapa de dados
- **WHEN** o usuário visualiza Nome até Observação
- **THEN** cada campo possui checkbox de inclusão e os botões Ajuda e Carregar do histórico estão disponíveis

#### Scenario: Espécie e sexo da regra Decreto 6939/09
- **GIVEN** o fluxo Aposentadoria por Invalidez (regra Decreto 6939/09) na etapa de espécie
- **WHEN** o usuário visualiza a etapa
- **THEN** a espécie exibida é Aposentadoria por Invalidez (regra Decreto 6939/09), as opções Masculino e Feminino estão disponíveis e a opção de filiado ao RGPS a partir de 29/11/1999 está presente

#### Scenario: Opções iniciais da regra Decreto 6939/09
- **GIVEN** o fluxo Aposentadoria por Invalidez (regra Decreto 6939/09) na etapa de opções, sem alíquota e data inicial alteradas pelo usuário
- **WHEN** o usuário visualiza a aba Opções de cálculo
- **THEN** a alíquota exibe 0,31, a data inicial exibe 01/07/1994 e a aba Opções e Simulações futuras está disponível

#### Scenario: Sobrevida padrão na regra Decreto 6939/09
- **GIVEN** o fluxo Aposentadoria por Invalidez (regra Decreto 6939/09) na etapa de sobrevida, sem escolha prévia
- **WHEN** o usuário visualiza a tabela de expectativa de sobrevida
- **THEN** a opção de tabela para ambos os sexos está selecionada

#### Scenario: Tempos da regra Decreto 6939/09
- **GIVEN** o fluxo Aposentadoria por Invalidez (regra Decreto 6939/09) na etapa de tempos
- **WHEN** o usuário visualiza a etapa
- **THEN** estão disponíveis o tempo de contribuição atual obrigatório, a opção Desconsiderar carência (Aux.Doença - Invalidez) e o tempo de pedágio, sem os blocos de tempo da Lei 9.876/99 e da EC nº 20

#### Scenario: Arredondamentos da regra Decreto 6939/09
- **GIVEN** o fluxo Aposentadoria por Invalidez (regra Decreto 6939/09) na etapa de arredondamentos, sem valores alterados pelo usuário
- **WHEN** o usuário visualiza a etapa
- **THEN** a regra dos 80% maiores salários começa a partir de 2 contribuições e o total de meses do melhor PBC exibe 12

#### Scenario: Salários da regra Decreto 6939/09
- **GIVEN** o fluxo Aposentadoria por Invalidez (regra Decreto 6939/09) na etapa de salários
- **WHEN** o usuário visualiza a grade
- **THEN** estão disponíveis Repetir Salário, Repetir teto, Repetir SM, Transferir do histórico e Finalizar

### Requirement: Troca de espécie a partir da Aposentadoria por Invalidez regra Decreto 6939/09
O sistema SHALL permitir alterar a espécie enquanto o fluxo Aposentadoria por Invalidez (regra Decreto 6939/09) estiver ativo, permanecendo no assistente RMI, e SHALL aplicar a sequência correspondente à espécie escolhida.

#### Scenario: Selecionar Aposentadoria por Invalidez regra Decreto 6939/09
- **GIVEN** o assistente RMI na etapa de espécie
- **WHEN** o usuário seleciona Aposentadoria por Invalidez (regra Decreto 6939/09)
- **THEN** a espécie fica salva no caso e o título externo passa a ser Aposentadoria por Invalidez (regra Decreto 6939/09)

#### Scenario: Trocar espécie para Auxílio Doença regra Decreto 6939/09
- **GIVEN** o assistente RMI no fluxo Aposentadoria por Invalidez (regra Decreto 6939/09)
- **WHEN** o usuário altera a espécie para Auxílio Doença (regra Decreto 6939/09)
- **THEN** o assistente permanece na tela RMI e volta a seguir a sequência de 8 etapas desse fluxo

#### Scenario: Trocar espécie para Auxílio Acidente
- **GIVEN** o assistente RMI no fluxo Aposentadoria por Invalidez (regra Decreto 6939/09)
- **WHEN** o usuário altera a espécie para Auxílio Acidente
- **THEN** o assistente permanece na tela RMI e passa a seguir a sequência de 6 etapas do Auxílio Acidente

#### Scenario: Trocar espécie para Aposentadoria por Invalidez
- **GIVEN** o assistente RMI no fluxo Aposentadoria por Invalidez (regra Decreto 6939/09)
- **WHEN** o usuário altera a espécie para Aposentadoria por Invalidez
- **THEN** o assistente permanece na tela RMI e passa a seguir a sequência de 7 etapas dessa espécie

### Requirement: Fluxo Aposentadoria por Invalidez preservado
O sistema SHALL, quando a espécie do caso for Aposentadoria por Invalidez, continuar conduzindo o assistente RMI na ordem Dados → Espécie/sexo → Opções de cálculo → Sobrevida → Tempos → Arredondamentos → Salários.

#### Scenario: Aposentadoria por Invalidez continua sem art. 29 § 10
- **GIVEN** o assistente RMI com espécie Aposentadoria por Invalidez na etapa de espécie e sexo
- **WHEN** o usuário clica em Próximo
- **THEN** a etapa seguinte é Opções de cálculo, sem passar por art. 29 § 10

### Requirement: Fluxo Auxílio Acidente preservado na regra de invalidez
O sistema SHALL, quando a espécie do caso for Auxílio Acidente, continuar conduzindo o assistente RMI na ordem Dados → Opções de cálculo → Sobrevida → Tempos → Arredondamentos → Salários.

#### Scenario: Auxílio Acidente continua sem etapa de espécie
- **GIVEN** o assistente RMI com espécie Auxílio Acidente na etapa de dados
- **WHEN** o usuário clica em Próximo
- **THEN** a etapa seguinte é Opções de cálculo, sem passar por Espécie/sexo nem art. 29 § 10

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

### Requirement: Fluxo da espécie Aposentadoria por Tempo de Serviço de Professor até nível médio
O sistema SHALL, quando a espécie do caso for Aposentadoria por Tempo de Serviço de Professor (até nível médio), conduzir o assistente RMI na ordem Dados → Espécie/sexo → Opções de cálculo → Sobrevida → Tempos → Arredondamentos → Salários.

#### Scenario: Próximo a partir da espécie
- **GIVEN** o assistente RMI com espécie Aposentadoria por Tempo de Serviço de Professor (até nível médio) na etapa de espécie e sexo
- **WHEN** o usuário clica em Próximo
- **THEN** a etapa seguinte é Opções de cálculo, sem passar por art. 29 § 10

#### Scenario: Percorrer Professor até nível médio até Finalizar
- **GIVEN** o assistente RMI com espécie Aposentadoria por Tempo de Serviço de Professor (até nível médio) e tempo de contribuição atual preenchido antes da conclusão
- **WHEN** o usuário avança de Dados até Salários e clica em Finalizar
- **THEN** o assistente fecha e o fluxo de cálculo do caso é acionado

### Requirement: Chrome da Aposentadoria por Tempo de Serviço de Professor até nível médio
O sistema SHALL exibir, no fluxo Aposentadoria por Tempo de Serviço de Professor (até nível médio), a barra externa com o título Aposentadoria por Tempo de Serviço de Professor (até nível médio) e a ação + Add, e o cartão interno com o título Cálculo ou Simulação de Renda Mensal Inicial Lei 9.876 de 29/11/99.

#### Scenario: Título externo Professor até nível médio
- **GIVEN** o assistente RMI aberto com espécie Aposentadoria por Tempo de Serviço de Professor (até nível médio)
- **WHEN** o usuário visualiza o cabeçalho
- **THEN** o título externo é Aposentadoria por Tempo de Serviço de Professor (até nível médio), a ação + Add está visível e o cartão interno mostra o título da Lei 9.876

### Requirement: Campos do fluxo Aposentadoria por Tempo de Serviço de Professor até nível médio
O sistema SHALL apresentar, no fluxo Aposentadoria por Tempo de Serviço de Professor (até nível médio), os dados do segurado com inclusão por campo, a espécie com sexo e filiação ao RGPS, as opções de cálculo com as abas existentes, a tabela de sobrevida, os tempos, os arredondamentos e a grade de salários com Repetir e Transferir.

#### Scenario: Dados com inclusão
- **GIVEN** o fluxo Aposentadoria por Tempo de Serviço de Professor (até nível médio) na etapa de dados
- **WHEN** o usuário visualiza Nome até Observação
- **THEN** cada campo possui checkbox de inclusão e os botões Ajuda e Carregar do histórico estão disponíveis

#### Scenario: Espécie e sexo do Professor até nível médio
- **GIVEN** o fluxo Aposentadoria por Tempo de Serviço de Professor (até nível médio) na etapa de espécie
- **WHEN** o usuário visualiza a etapa
- **THEN** a espécie exibida é Aposentadoria por Tempo de Serviço de Professor (até nível médio), as opções Masculino e Feminino estão disponíveis e a opção de filiado ao RGPS a partir de 29/11/1999 está presente

#### Scenario: Opções iniciais do Professor até nível médio
- **GIVEN** o fluxo Aposentadoria por Tempo de Serviço de Professor (até nível médio) na etapa de opções, sem alíquota e data inicial alteradas pelo usuário
- **WHEN** o usuário visualiza a aba Opções de cálculo
- **THEN** a alíquota exibe 0,31, a data inicial exibe 01/07/1994 e a aba Opções e Simulações futuras está disponível

#### Scenario: Sobrevida padrão no Professor até nível médio
- **GIVEN** o fluxo Aposentadoria por Tempo de Serviço de Professor (até nível médio) na etapa de sobrevida, sem escolha prévia
- **WHEN** o usuário visualiza a tabela de expectativa de sobrevida
- **THEN** a opção de tabela para ambos os sexos está selecionada

#### Scenario: Tempos do Professor até nível médio
- **GIVEN** o fluxo Aposentadoria por Tempo de Serviço de Professor (até nível médio) na etapa de tempos
- **WHEN** o usuário visualiza a etapa
- **THEN** estão disponíveis o tempo de contribuição atual obrigatório, a opção Desconsiderar carência (Aux.Doença - Invalidez) e o tempo de pedágio, sem os blocos de tempo da Lei 9.876/99 e da EC nº 20

#### Scenario: Arredondamentos do Professor até nível médio
- **GIVEN** o fluxo Aposentadoria por Tempo de Serviço de Professor (até nível médio) na etapa de arredondamentos, sem valores alterados pelo usuário
- **WHEN** o usuário visualiza a etapa
- **THEN** a regra dos 80% maiores salários começa a partir de 2 contribuições e o total de meses do melhor PBC exibe 12

#### Scenario: Salários do Professor até nível médio
- **GIVEN** o fluxo Aposentadoria por Tempo de Serviço de Professor (até nível médio) na etapa de salários
- **WHEN** o usuário visualiza a grade
- **THEN** estão disponíveis Repetir Salário, Repetir teto, Repetir SM, Transferir do histórico e Finalizar

### Requirement: Troca de espécie a partir da Aposentadoria por Tempo de Serviço de Professor até nível médio
O sistema SHALL permitir alterar a espécie enquanto o fluxo Aposentadoria por Tempo de Serviço de Professor (até nível médio) estiver ativo, permanecendo no assistente RMI, e SHALL aplicar a sequência correspondente à espécie escolhida.

#### Scenario: Selecionar Professor até nível médio
- **GIVEN** o assistente RMI na etapa de espécie
- **WHEN** o usuário seleciona Aposentadoria por Tempo de Serviço de Professor (até nível médio)
- **THEN** a espécie fica salva no caso e o título externo passa a ser Aposentadoria por Tempo de Serviço de Professor (até nível médio)

#### Scenario: Trocar espécie para Auxílio Doença regra Decreto 6939/09
- **GIVEN** o assistente RMI no fluxo Aposentadoria por Tempo de Serviço de Professor (até nível médio)
- **WHEN** o usuário altera a espécie para Auxílio Doença (regra Decreto 6939/09)
- **THEN** o assistente permanece na tela RMI e volta a seguir a sequência de 8 etapas desse fluxo

#### Scenario: Trocar espécie para Auxílio Acidente
- **GIVEN** o assistente RMI no fluxo Aposentadoria por Tempo de Serviço de Professor (até nível médio)
- **WHEN** o usuário altera a espécie para Auxílio Acidente
- **THEN** o assistente permanece na tela RMI e passa a seguir a sequência de 6 etapas do Auxílio Acidente

#### Scenario: Trocar espécie para Aposentadoria por Invalidez
- **GIVEN** o assistente RMI no fluxo Aposentadoria por Tempo de Serviço de Professor (até nível médio)
- **WHEN** o usuário altera a espécie para Aposentadoria por Invalidez
- **THEN** o assistente permanece na tela RMI e passa a seguir a sequência de 7 etapas dessa espécie

#### Scenario: Trocar espécie para Aposentadoria por Invalidez regra Decreto 6939/09
- **GIVEN** o assistente RMI no fluxo Aposentadoria por Tempo de Serviço de Professor (até nível médio)
- **WHEN** o usuário altera a espécie para Aposentadoria por Invalidez (regra Decreto 6939/09)
- **THEN** o assistente permanece na tela RMI e passa a seguir a sequência de 7 etapas dessa espécie

#### Scenario: Trocar espécie para Aposentadoria por Idade
- **GIVEN** o assistente RMI no fluxo Aposentadoria por Tempo de Serviço de Professor (até nível médio)
- **WHEN** o usuário altera a espécie para Aposentadoria por Idade
- **THEN** o assistente permanece na tela RMI e passa a seguir a sequência de 8 etapas dessa espécie

### Requirement: Fluxos anteriores preservados no Professor até nível médio
O sistema SHALL manter as sequências já definidas de Auxílio Acidente, Aposentadoria por Invalidez, Aposentadoria por Invalidez (regra Decreto 6939/09) e Aposentadoria por Idade quando essas espécies estiverem selecionadas.

#### Scenario: Auxílio Acidente continua com 6 etapas
- **GIVEN** o assistente RMI com espécie Auxílio Acidente na etapa de dados
- **WHEN** o usuário clica em Próximo
- **THEN** a etapa seguinte é Opções de cálculo, sem passar por Espécie/sexo nem art. 29 § 10

#### Scenario: Aposentadoria por Invalidez continua sem art. 29 § 10
- **GIVEN** o assistente RMI com espécie Aposentadoria por Invalidez na etapa de espécie e sexo
- **WHEN** o usuário clica em Próximo
- **THEN** a etapa seguinte é Opções de cálculo, sem passar por art. 29 § 10

#### Scenario: Aposentadoria por Idade continua com a etapa de idade
- **GIVEN** o assistente RMI com espécie Aposentadoria por Idade na etapa de espécie e sexo
- **WHEN** o usuário clica em Próximo
- **THEN** a etapa seguinte é Tempo em anos para a aposentadoria por idade, sem passar por art. 29 § 10

### Requirement: Fluxo da espécie Aposentadoria Especial
O sistema SHALL, quando a espécie do caso for Aposentadoria Especial, conduzir o assistente RMI na ordem Dados → Espécie/sexo → Opções de cálculo → Sobrevida → Tempos → Salários.

#### Scenario: Próximo a partir da espécie
- **GIVEN** o assistente RMI com espécie Aposentadoria Especial na etapa de espécie e sexo
- **WHEN** o usuário clica em Próximo
- **THEN** a etapa seguinte é Opções de cálculo, sem passar por art. 29 § 10

#### Scenario: Próximo a partir dos tempos
- **GIVEN** o assistente RMI com espécie Aposentadoria Especial na etapa de tempos
- **WHEN** o usuário clica em Próximo
- **THEN** a etapa seguinte é Salários, sem passar por Configurações de arredondamentos

#### Scenario: Percorrer Aposentadoria Especial até Finalizar
- **GIVEN** o assistente RMI com espécie Aposentadoria Especial e tempo de contribuição atual preenchido antes da conclusão
- **WHEN** o usuário avança de Dados até Salários e clica em Finalizar
- **THEN** o assistente fecha e o fluxo de cálculo do caso é acionado

### Requirement: Chrome da Aposentadoria Especial
O sistema SHALL exibir, no fluxo Aposentadoria Especial, a barra externa com o título Aposentadoria Especial e a ação + Add, e o cartão interno com o título Cálculo ou Simulação de Renda Mensal Inicial Lei 9.876 de 29/11/99.

#### Scenario: Título externo Aposentadoria Especial
- **GIVEN** o assistente RMI aberto com espécie Aposentadoria Especial
- **WHEN** o usuário visualiza o cabeçalho
- **THEN** o título externo é Aposentadoria Especial, a ação + Add está visível e o cartão interno mostra o título da Lei 9.876

### Requirement: Campos do fluxo Aposentadoria Especial
O sistema SHALL apresentar, no fluxo Aposentadoria Especial, os dados do segurado com inclusão por campo, a espécie com sexo e filiação ao RGPS, as opções de cálculo com as abas existentes, a tabela de sobrevida, os tempos e a grade de salários com Repetir e Transferir.

#### Scenario: Dados com inclusão
- **GIVEN** o fluxo Aposentadoria Especial na etapa de dados
- **WHEN** o usuário visualiza Nome até Observação
- **THEN** cada campo possui checkbox de inclusão e os botões Ajuda e Carregar do histórico estão disponíveis

#### Scenario: Espécie e sexo da Aposentadoria Especial
- **GIVEN** o fluxo Aposentadoria Especial na etapa de espécie
- **WHEN** o usuário visualiza a etapa
- **THEN** a espécie exibida é Aposentadoria Especial, as opções Masculino e Feminino estão disponíveis e a opção de filiado ao RGPS a partir de 29/11/1999 está presente

#### Scenario: Opções iniciais da Aposentadoria Especial
- **GIVEN** o fluxo Aposentadoria Especial na etapa de opções, sem alíquota e data inicial alteradas pelo usuário
- **WHEN** o usuário visualiza a aba Opções de cálculo
- **THEN** a alíquota exibe 0,31, a data inicial exibe 01/07/1994 e a aba Opções e Simulações futuras está disponível

#### Scenario: Sobrevida padrão na Aposentadoria Especial
- **GIVEN** o fluxo Aposentadoria Especial na etapa de sobrevida, sem escolha prévia
- **WHEN** o usuário visualiza a tabela de expectativa de sobrevida
- **THEN** a opção de tabela para ambos os sexos está selecionada

#### Scenario: Tempos da Aposentadoria Especial
- **GIVEN** o fluxo Aposentadoria Especial na etapa de tempos
- **WHEN** o usuário visualiza a etapa
- **THEN** estão disponíveis o tempo de contribuição atual obrigatório, a opção Desconsiderar carência (Aux.Doença - Invalidez) e o tempo de pedágio, sem os blocos de tempo da Lei 9.876/99 e da EC nº 20

#### Scenario: Salários da Aposentadoria Especial
- **GIVEN** o fluxo Aposentadoria Especial na etapa de salários
- **WHEN** o usuário visualiza a grade
- **THEN** estão disponíveis Repetir Salário, Repetir teto, Repetir SM, Transferir do histórico e Finalizar

### Requirement: Troca de espécie a partir da Aposentadoria Especial
O sistema SHALL permitir alterar a espécie enquanto o fluxo Aposentadoria Especial estiver ativo, permanecendo no assistente RMI, e SHALL aplicar a sequência correspondente à espécie escolhida.

#### Scenario: Selecionar Aposentadoria Especial
- **GIVEN** o assistente RMI na etapa de espécie
- **WHEN** o usuário seleciona Aposentadoria Especial
- **THEN** a espécie fica salva no caso e o título externo passa a ser Aposentadoria Especial

#### Scenario: Trocar espécie para Auxílio Doença regra Decreto 6939/09
- **GIVEN** o assistente RMI no fluxo Aposentadoria Especial
- **WHEN** o usuário altera a espécie para Auxílio Doença (regra Decreto 6939/09)
- **THEN** o assistente permanece na tela RMI e volta a seguir a sequência de 8 etapas desse fluxo

#### Scenario: Trocar espécie para Auxílio Acidente
- **GIVEN** o assistente RMI no fluxo Aposentadoria Especial
- **WHEN** o usuário altera a espécie para Auxílio Acidente
- **THEN** o assistente permanece na tela RMI e passa a seguir a sequência de 6 etapas do Auxílio Acidente

#### Scenario: Trocar espécie para Aposentadoria por Invalidez
- **GIVEN** o assistente RMI no fluxo Aposentadoria Especial
- **WHEN** o usuário altera a espécie para Aposentadoria por Invalidez
- **THEN** o assistente permanece na tela RMI e passa a seguir a sequência de 7 etapas dessa espécie

#### Scenario: Trocar espécie para Aposentadoria por Idade
- **GIVEN** o assistente RMI no fluxo Aposentadoria Especial
- **WHEN** o usuário altera a espécie para Aposentadoria por Idade
- **THEN** o assistente permanece na tela RMI e passa a seguir a sequência de 8 etapas dessa espécie

#### Scenario: Trocar espécie para Professor até nível médio
- **GIVEN** o assistente RMI no fluxo Aposentadoria Especial
- **WHEN** o usuário altera a espécie para Aposentadoria por Tempo de Serviço de Professor (até nível médio)
- **THEN** o assistente permanece na tela RMI e passa a seguir a sequência de 7 etapas dessa espécie

### Requirement: Fluxos anteriores preservados na Aposentadoria Especial
O sistema SHALL manter as sequências já definidas de Auxílio Acidente, Aposentadoria por Invalidez, Aposentadoria por Invalidez (regra Decreto 6939/09), Aposentadoria por Idade e Aposentadoria por Tempo de Serviço de Professor (até nível médio) quando essas espécies estiverem selecionadas.

#### Scenario: Auxílio Acidente continua com 6 etapas e arredondamentos
- **GIVEN** o assistente RMI com espécie Auxílio Acidente na etapa de tempos
- **WHEN** o usuário clica em Próximo
- **THEN** a etapa seguinte é Configurações de arredondamentos

#### Scenario: Professor até nível médio continua com arredondamentos
- **GIVEN** o assistente RMI com espécie Aposentadoria por Tempo de Serviço de Professor (até nível médio) na etapa de tempos
- **WHEN** o usuário clica em Próximo
- **THEN** a etapa seguinte é Configurações de arredondamentos

#### Scenario: Aposentadoria por Idade continua com a etapa de idade
- **GIVEN** o assistente RMI com espécie Aposentadoria por Idade na etapa de espécie e sexo
- **WHEN** o usuário clica em Próximo
- **THEN** a etapa seguinte é Tempo em anos para a aposentadoria por idade, sem passar por art. 29 § 10

