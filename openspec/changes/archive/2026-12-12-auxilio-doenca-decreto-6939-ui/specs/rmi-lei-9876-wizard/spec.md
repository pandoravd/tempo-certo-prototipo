# Spec Delta

## Purpose

Define a apresentação do assistente RMI Lei 9.876 alinhada às telas Delphi do fluxo Auxílio Doença (regra Decreto 6939/09), incluindo chrome da espécie, cartão teal e espécie padrão.

## ADDED Requirements

### Requirement: Chrome externo com nome da espécie
O sistema SHALL exibir, no assistente RMI, uma barra externa cujo título é o nome da espécie selecionada (ex.: Auxílio Doença (regra Decreto 6939/09)) e uma ação + Add disponível como stub no protótipo.

#### Scenario: Título reflete Auxílio Doença Decreto 6939/09
- **GIVEN** o assistente RMI aberto com espécie Auxílio Doença (regra Decreto 6939/09)
- **WHEN** o usuário visualiza o cabeçalho externo
- **THEN** o título exibido é Auxílio Doença (regra Decreto 6939/09) e a ação + Add está visível

#### Scenario: Título atualiza ao mudar a espécie
- **GIVEN** o assistente RMI na etapa de espécie
- **WHEN** o usuário seleciona outra espécie da lista
- **THEN** a barra externa passa a mostrar o nome da nova espécie

### Requirement: Cartão interno Lei 9.876 com cabeçalho teal
O sistema SHALL apresentar o conteúdo de cada etapa do assistente RMI em um cartão interno com cabeçalho teal intitulado Cálculo ou Simulação de Renda Mensal Inicial Lei 9.876 de 29/11/99 e controle de informação.

#### Scenario: Cartão visível em qualquer etapa
- **GIVEN** o assistente RMI em qualquer etapa
- **WHEN** o usuário visualiza o corpo do assistente
- **THEN** o cartão com o título da Lei 9.876 e cabeçalho teal está presente

### Requirement: Espécie padrão Auxílio Doença Decreto 6939/09
O sistema SHALL iniciar o assistente RMI com a espécie Auxílio Doença (regra Decreto 6939/09) quando o caso ainda não tiver espécie definida pelo usuário.

#### Scenario: Abertura com espécie padrão
- **GIVEN** um caso sem espécie RMI escolhida previamente
- **WHEN** o assistente RMI é aberto
- **THEN** a espécie Auxílio Doença (regra Decreto 6939/09) está selecionada

### Requirement: Sequência de etapas do fluxo Auxílio Doença
O sistema SHALL manter a ordem Dados → Espécie/sexo → art. 29 § 10 → Opções → Sobrevida → Tempos → Arredondamentos → Salários, com Voltar/Próximo e Finalizar na última etapa.

#### Scenario: Percorrer até Finalizar
- **GIVEN** o assistente RMI na primeira etapa com tempo de contribuição atual preenchido antes da conclusão
- **WHEN** o usuário avança pelas etapas até Salários e clica em Finalizar
- **THEN** o assistente fecha e o fluxo de cálculo do caso é acionado

### Requirement: Layout clássico dos campos nas etapas
O sistema SHALL organizar os campos de cada etapa com agrupamentos (fieldsets/legendas) e checkboxes de inclusão nos dados do segurado, alinhados às telas de referência do Auxílio Doença.

#### Scenario: Dados do segurado com checkboxes
- **GIVEN** a etapa de dados do segurado
- **WHEN** o usuário visualiza Nome até Observação
- **THEN** cada campo relevante possui checkbox de inclusão e os botões Ajuda e Carregar do histórico estão disponíveis
