# Spec Delta

## ADDED Requirements

### Requirement: Operação do workspace em viewport estreita
O sistema SHALL permitir, em viewport estreita, criar ou abrir um caso, editar o Histórico, selecionar modalidade, concluir o fluxo de finalização e acionar o cálculo, sem alterar o modelo de dados do caso.

#### Scenario: Fluxo essencial no celular
- **GIVEN** um usuário em viewport estreita
- **WHEN** ele cria um cálculo, preenche o Histórico, seleciona uma modalidade e finaliza
- **THEN** o caso persiste normalmente e o fluxo de cálculo/assistente correspondente permanece disponível

### Requirement: Demonstrativo legível sem mudar o conteúdo do caso
O sistema SHALL exibir o demonstrativo do caso em viewport estreita sem alterar o conteúdo calculado ou os dados persistidos; apenas a apresentação (scroll/empilhamento) pode adaptar-se.

#### Scenario: Mesmo resultado, outra apresentação
- **GIVEN** um caso já calculado
- **WHEN** o usuário visualiza o demonstrativo em viewport estreita
- **THEN** os totais e linhas do resultado permanecem os mesmos do modo desktop
