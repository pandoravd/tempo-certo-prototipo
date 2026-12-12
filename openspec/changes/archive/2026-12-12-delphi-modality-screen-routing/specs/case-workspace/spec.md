# Spec Delta

## ADDED Requirements

### Requirement: Finalizar Histórico abre tela da modalidade
O sistema SHALL, ao concluir o fluxo de Histórico com uma modalidade selecionada, abrir a tela roteada para essa modalidade conforme o mapa modalidade→tela.

#### Scenario: Destino RMI após Finalizar
- **GIVEN** um caso no Histórico com modalidade RMI Lei 9.876 selecionada
- **WHEN** o usuário finaliza o Histórico
- **THEN** o caso permanece aberto no workspace e a tela RMI roteada é apresentada

#### Scenario: Destino stub sem cálculo silencioso
- **GIVEN** um caso no Histórico com modalidade cujo destino ainda é stub
- **WHEN** o usuário finaliza o Histórico
- **THEN** o sistema apresenta o stub da tela de destino e não trata a modalidade como “sem fluxo”
