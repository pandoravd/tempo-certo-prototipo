# Spec Delta

## ADDED Requirements

### Requirement: Dados do segurado para o assistente de tempo
O sistema SHALL representar no caso os campos de identificação usados pelo assistente de tempo (incluindo complemento, NIT, número do benefício, APS, RG, CTPS, observação e sexo), além dos já previstos no modelo mínimo.

#### Scenario: Persistência de campos estendidos
- **GIVEN** um caso em edição
- **WHEN** o usuário preenche sexo e demais campos de identificação do assistente de tempo
- **THEN** o caso persiste esses valores e os restaura ao reabrir o caso

### Requirement: Opções do assistente de tempo no caso
O sistema SHALL persistir no caso as opções do assistente de tempo: tipo de contagem, mínimos proporcional/integral, preferência de concomitância, ordem de exibição e flags do fator 85/95 e Professor.

#### Scenario: Round-trip das opções
- **GIVEN** um caso com opções do assistente de tempo preenchidas
- **WHEN** o usuário exporta e reimporta o caso
- **THEN** as opções do assistente de tempo são restauradas junto aos demais dados essenciais

### Requirement: Vínculos com cargo e exposição especial
O sistema SHALL permitir que vínculos do caso registrem cargo e indicação de efetiva exposição a agentes nocivos, além de empregador, datas e fator.

#### Scenario: Inclusão de vínculo com exposição
- **GIVEN** um caso aberto
- **WHEN** o usuário inclui um vínculo com cargo e exposição a agentes nocivos marcada
- **THEN** o caso lista o vínculo com esses atributos preservados
