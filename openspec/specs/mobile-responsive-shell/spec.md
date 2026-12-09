# mobile-responsive-shell Specification

## Purpose

Define a adaptação responsiva da UI web do protótipo para viewports de celular e tablet estreito, preservando a casca desktop em telas largas e mantendo os fluxos essenciais utilizáveis por toque.

## Requirements

### Requirement: Layout desktop preservado em telas largas
O sistema SHALL manter a estrutura visual e a hierarquia do layout desktop (menu clássico, ribbon, painéis do workspace) quando a viewport for larga o suficiente para o modo desktop definido pelo produto.

#### Scenario: Viewport desktop inalterada
- **GIVEN** uma viewport larga (modo desktop)
- **WHEN** o usuário abre o dashboard ou o workspace
- **THEN** a casca clássica permanece utilizável sem reorganização forçada para o layout mobile

### Requirement: Casca utilizável em viewport estreita
O sistema SHALL apresentar dashboard e workspace em viewport estreita de forma que menus, ações principais e conteúdo caibam na tela com scroll vertical e sem sobreposição que impeça toque.

#### Scenario: Abrir workspace no celular
- **GIVEN** uma viewport estreita típica de telefone
- **WHEN** o usuário abre um cálculo
- **THEN** consegue acessar Histórico, Calcular e as ações principais sem que elementos fixos bloqueiem o conteúdo

### Requirement: Formulários e assistentes em coluna única no mobile
O sistema SHALL empilhar campos do Histórico e dos assistentes (Tempo e RMI) em coluna única (ou equivalente legível) em viewport estreita, com controles tocáveis.

#### Scenario: Preencher Histórico no celular
- **GIVEN** o assistente Histórico aberto em viewport estreita
- **WHEN** o usuário navega pelas etapas Dados, Salários, Vínculos e Cálculos
- **THEN** consegue ler rótulos, preencher campos e avançar/finalizar usando toque

### Requirement: Tabelas e demonstrativo com scroll controlado
O sistema SHALL permitir consultar tabelas largas e o demonstrativo em viewport estreita mediante scroll horizontal do conteúdo tabular, sem forçar zoom da página inteira como único meio de leitura.

#### Scenario: Ler demonstrativo no celular
- **GIVEN** um caso com resultado de cálculo
- **WHEN** o usuário visualiza o demonstrativo em viewport estreita
- **THEN** o texto e as tabelas permanecem legíveis com scroll (vertical e, se necessário, horizontal na área do documento)

### Requirement: Modais adaptados ao mobile
O sistema SHALL exibir modais e assistentes em viewport estreita ocupando a maior parte útil da tela (incluindo altura), com rodapé de ações alcançável e corpo rolável.

#### Scenario: Assistente em tela cheia relativa
- **GIVEN** o assistente de Tempo ou RMI aberto no celular
- **WHEN** o usuário percorre as etapas
- **THEN** o diálogo não fica cortado de forma a esconder Finalizar/Próximo sem scroll do próprio modal
