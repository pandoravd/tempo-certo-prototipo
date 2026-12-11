# Spec Delta

## ADDED Requirements

### Requirement: Opções estendidas do assistente RMI no caso
O sistema SHALL persistir no caso as opções do assistente RMI referentes ao art. 29 § 10, configurações de arredondamentos e melhor PBC, além das demais opções RMI já previstas no modelo do caso.

#### Scenario: Round-trip das opções estendidas
- **GIVEN** um caso com art. 29 § 10 marcado e arredondamentos/melhor PBC preenchidos
- **WHEN** o usuário exporta e reimporta o caso
- **THEN** essas opções RMI são restauradas junto aos demais dados essenciais
