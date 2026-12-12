# Spec Delta

## ADDED Requirements

### Requirement: Opções do assistente RMI Lei 9.876 no caso
O sistema SHALL persistir no caso as opções do assistente RMI Lei 9.876, incluindo espécie, regra RGPS, datas, alíquota, fator 85/95, salários anteriores a 07/94, expectativa de sobrevida, flags opcionais e tempos (atual, pedágio, Lei 9.876/99, EC 20).

#### Scenario: Round-trip das opções RMI
- **GIVEN** um caso com opções do assistente RMI preenchidas
- **WHEN** o usuário exporta e reimporta o caso
- **THEN** as opções do assistente RMI são restauradas junto aos demais dados essenciais

### Requirement: Flags de inclusão dos campos de identificação RMI
O sistema SHALL persistir, por campo de identificação usado no assistente RMI, se o campo está marcado para inclusão no formulário/demonstrativo.

#### Scenario: Persistência das flags de inclusão
- **GIVEN** um caso no assistente RMI com alguns checkboxes de campo desmarcados
- **WHEN** o usuário avança de etapa e depois reabre o assistente
- **THEN** as flags de inclusão desmarcadas permanecem desmarcadas
