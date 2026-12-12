# Spec Delta

## ADDED Requirements

### Requirement: Espécie RMI padrão Auxílio Doença Decreto 6939/09
O sistema SHALL gravar em `rmiOptions.especie` o valor Auxílio Doença (regra Decreto 6939/09) ao criar um caso novo ou ao garantir defaults quando a espécie ainda estiver vazia.

#### Scenario: Caso novo com espécie padrão
- **WHEN** o usuário cria um caso novo
- **THEN** o caso persiste `rmiOptions.especie` como Auxílio Doença (regra Decreto 6939/09)

#### Scenario: Default sem sobrescrever escolha do usuário
- **GIVEN** um caso cuja espécie RMI já foi alterada pelo usuário
- **WHEN** o sistema garante defaults do caso
- **THEN** a espécie escolhida pelo usuário permanece inalterada
