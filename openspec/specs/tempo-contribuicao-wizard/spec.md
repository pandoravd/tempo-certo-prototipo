# tempo-contribuicao-wizard Specification

## Purpose

Define o assistente multi-etapas **Tempo de Contribuição** da modalidade tempo comum e especial, disparado após o Histórico, para coletar parâmetros e períodos antes de calcular.

## Requirements

### Requirement: Abertura após Finalizar do Histórico
O sistema SHALL abrir o assistente **Tempo de Contribuição** quando o usuário finalizar o Histórico com a modalidade de tempo de contribuição comum e especial selecionada no caso.

#### Scenario: Modalidade tempo presente
- **GIVEN** um caso no wizard do Histórico com a modalidade tempo de contribuição comum e especial selecionada
- **WHEN** o usuário clica em Finalizar na etapa de Cálculos
- **THEN** o sistema fecha o Histórico e exibe o assistente Tempo de Contribuição

#### Scenario: Modalidade tempo ausente
- **GIVEN** um caso no wizard do Histórico sem a modalidade tempo de contribuição comum e especial
- **WHEN** o usuário clica em Finalizar
- **THEN** o sistema NÃO abre o assistente Tempo de Contribuição e segue o fluxo padrão do Histórico

### Requirement: Etapa de dados do segurado
O sistema SHALL exibir, na primeira etapa do assistente, campos Nome, Endereço, Complemento, NIT, Número do Benefício, APS, RG, CTPS, CPF e Observação, com ação **Carregar do histórico**.

#### Scenario: Carregar do histórico
- **GIVEN** o assistente aberto na etapa de dados e um Histórico do caso com dados do cliente preenchidos
- **WHEN** o usuário aciona Carregar do histórico
- **THEN** os campos do assistente são preenchidos a partir dos dados do segurado já salvos no caso

### Requirement: Etapa de tipo de contagem
O sistema SHALL permitir escolher exatamente uma opção entre: tempo comum (conversão de especial para comum e regras de transição); Especial 25, 20 ou 15 anos; LC 142/2013 nas faixas 33/28, 29/24 e 25/20 (homem/mulher).

#### Scenario: Seleção exclusiva
- **GIVEN** a etapa de tipo de contagem
- **WHEN** o usuário seleciona uma das opções de rádio
- **THEN** apenas essa opção permanece selecionada e o valor é mantido ao avançar de etapa

### Requirement: Etapa de parâmetros demográficos e mínimos
O sistema SHALL coletar data de nascimento, data do requerimento, sexo (masculino/feminino) e mínimos de anos para aposentadoria proporcional e integral (homem e mulher), com padrões iniciais 30/25 (proporcional) e 35/30 (integral).

#### Scenario: Valores padrão
- **WHEN** o usuário chega à etapa de parâmetros demográficos sem valores prévios
- **THEN** os mínimos proporcional e integral exibem 30/25 e 35/30 respectivamente

### Requirement: Etapa de concomitância, exibição e fator 85/95
O sistema SHALL permitir configurar preferência de ordem de cálculo para serviços concomitantes, ordem de exibição dos serviços e opções de demonstrar fator 85/95 e Professor.

#### Scenario: Preferência de concomitância
- **GIVEN** a etapa de opções de concomitância
- **WHEN** o usuário escolhe preferência ao serviço especial, ao serviço normal ou à ordem de lançamento
- **THEN** a preferência escolhida é persistida com as demais opções da etapa ao avançar

### Requirement: Etapa de lançamento de períodos
O sistema SHALL permitir incluir períodos com nome da empresa, cargo, data inicial, data final, fator e indicação de efetiva exposição a agentes nocivos, listando-os em planilha editável.

#### Scenario: Incluir período
- **GIVEN** a etapa de lançamento com campos válidos preenchidos
- **WHEN** o usuário aciona Incluir
- **THEN** o período aparece na planilha do assistente e permanece disponível para o cálculo

### Requirement: Navegação e conclusão do assistente
O sistema SHALL oferecer Fechar, Anterior e Próximo entre etapas; ao Finalizar o assistente, SHALL persistir as opções no caso e, se a modalidade RMI Lei 9.876 estiver selecionada no caso, SHALL abrir o assistente RMI; caso contrário SHALL fechar o assistente, abrir o workspace e executar o cálculo da modalidade de tempo.

#### Scenario: Finalizar assistente
- **GIVEN** o assistente Tempo de Contribuição com ao menos os dados necessários para o cálculo de tempo e sem a modalidade RMI Lei 9.876 no caso
- **WHEN** o usuário clica em Finalizar no assistente
- **THEN** as opções e períodos coletados ficam no caso, o workspace é exibido e o cálculo de tempo é executado

#### Scenario: Fechar sem concluir
- **GIVEN** o assistente aberto
- **WHEN** o usuário clica em Fechar
- **THEN** o assistente é fechado sem obrigar a execução do cálculo

#### Scenario: Encadear assistente RMI
- **GIVEN** o assistente Tempo de Contribuição com a modalidade RMI Lei 9.876 também selecionada no caso
- **WHEN** o usuário clica em Finalizar no assistente de tempo
- **THEN** as opções de tempo ficam no caso e o assistente RMI Lei 9.876 é aberto sem executar imediatamente o cálculo de tempo como passo final exclusivo do fluxo
