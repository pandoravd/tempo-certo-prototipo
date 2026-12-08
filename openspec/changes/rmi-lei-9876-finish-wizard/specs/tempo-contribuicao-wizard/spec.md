# Spec Delta

## MODIFIED Requirements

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
