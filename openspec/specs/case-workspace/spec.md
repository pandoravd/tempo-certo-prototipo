# case-workspace Specification

## Purpose

Define a gestão do caso previdenciário (segurado, vínculos, salários, modalidades e persistência) compartilhada entre desktop, web e futuros clientes mobile.

## Requirements

### Requirement: Modelo mínimo do caso
O sistema SHALL representar um caso com dados do segurado, vínculos laborais, salários de contribuição, modalidades selecionadas, status e timestamps de atualização.

#### Scenario: Criação de caso novo
- **WHEN** o usuário cria um novo caso informando ao menos o nome do segurado
- **THEN** o sistema persiste o caso com identificador único e status inicial

### Requirement: Edição do histórico de vínculos e salários
O sistema SHALL permitir incluir, editar e remover vínculos e salários do caso antes do cálculo.

#### Scenario: Inclusão de vínculo
- **GIVEN** um caso aberto
- **WHEN** o usuário adiciona um vínculo com início e fim válidos
- **THEN** o caso passa a listar esse vínculo no histórico

### Requirement: Importação e exportação portátil
O sistema SHALL permitir exportar o caso em formato portátil (JSON do produto) e reimportá-lo em outro ambiente suportado.

#### Scenario: Round-trip de exportação
- **GIVEN** um caso com vínculos e modalidades
- **WHEN** o usuário exporta e depois importa o arquivo em outra instalação
- **THEN** os dados essenciais do caso (cliente, vínculos, salários, modalidades) são restaurados

### Requirement: Importação de CNIS com conferência
O sistema SHALL aceitar importação de CNIS (quando disponível) e SHALL exigir conferência do usuário antes de aplicar os dados ao caso.

#### Scenario: Prévia antes de aplicar
- **WHEN** o usuário importa um CNIS válido
- **THEN** o sistema exibe prévia dos dados detectados e só aplica ao caso após confirmação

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
