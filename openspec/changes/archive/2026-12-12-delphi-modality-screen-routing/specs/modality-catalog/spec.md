# Spec Delta

## ADDED Requirements

### Requirement: Identificador de tela por modalidade
O sistema SHALL associar a cada modalidade do catálogo um identificador estável de tela de destino usado pelo roteamento (espelho do formulário Delphi correspondente).

#### Scenario: Catálogo expõe destino de tela
- **WHEN** o catálogo de modalidades é consultado
- **THEN** cada modalidade inclui, além do nome e grupo, o identificador de tela de destino

#### Scenario: Destinos distintos para modalidades distintas
- **GIVEN** as modalidades Tempo de contribuição e RMI Lei 9.876
- **WHEN** o catálogo é consultado
- **THEN** os identificadores de tela de destino dessas modalidades são diferentes
