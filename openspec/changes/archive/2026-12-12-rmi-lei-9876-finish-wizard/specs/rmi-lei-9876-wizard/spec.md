# Spec Delta

## Purpose

Define o assistente multi-etapas da modalidade RMI Lei 9.876/99, disparado após o Histórico (ou após o assistente de tempo), para coletar espécie, regras e tempos antes do cálculo.

## ADDED Requirements

### Requirement: Abertura após Finalizar do Histórico
O sistema SHALL abrir o assistente RMI Lei 9.876 quando o usuário finalizar o Histórico com essa modalidade selecionada e sem o assistente de tempo pendente no mesmo fluxo.

#### Scenario: Somente RMI selecionada
- **GIVEN** um caso no Histórico com a modalidade RMI Lei 9.876 selecionada e sem a modalidade de tempo comum/especial
- **WHEN** o usuário clica em Finalizar
- **THEN** o sistema fecha o Histórico e exibe o assistente RMI Lei 9.876

#### Scenario: Modalidade RMI ausente
- **GIVEN** um caso no Histórico sem a modalidade RMI Lei 9.876
- **WHEN** o usuário clica em Finalizar
- **THEN** o sistema NÃO abre o assistente RMI Lei 9.876

### Requirement: Etapa de dados do segurado com inclusão por campo
O sistema SHALL exibir Nome, Endereço, Complemento, NIT, Número do Benefício, APS, RG, CTPS, CPF e Observação, cada um com checkbox de inclusão, além de Ajuda e Carregar do histórico.

#### Scenario: Carregar do histórico
- **GIVEN** o assistente RMI na etapa de dados e um caso com dados do cliente
- **WHEN** o usuário aciona Carregar do histórico
- **THEN** os campos são preenchidos a partir dos dados do segurado já salvos no caso

### Requirement: Etapa de espécie, sexo e regra RGPS
O sistema SHALL permitir escolher a espécie do benefício na lista do produto, o sexo e a flag de filiado ao RGPS a partir de 29/11/1999 (regra geral art. 29, I e II).

#### Scenario: Seleção de espécie
- **GIVEN** a etapa de espécie
- **WHEN** o usuário escolhe uma espécie na lista
- **THEN** o valor selecionado permanece ao avançar de etapa

### Requirement: Etapa de opções de cálculo
O sistema SHALL coletar data final do cálculo, data de nascimento, alíquota, aplicação do fator 85/95 e opções sobre salários anteriores a 07/94, com abas Opções de cálculo e Opções e Simulações futuras.

#### Scenario: Valores iniciais
- **WHEN** o usuário chega à etapa de opções de cálculo sem valores prévios de alíquota e data inicial 07/94
- **THEN** a alíquota exibe 0,31 e a data inicial para o cálculo exibe 01/07/1994

### Requirement: Etapa de expectativa de sobrevida e preenchimentos opcionais
O sistema SHALL permitir escolher a tabela de expectativa de sobrevida (ambos os sexos ou somente homens) e flags opcionais de não aplicar fator previdenciário, mínimo divisor, regra dos 80% maiores e índices negativos.

#### Scenario: Padrão de sobrevida
- **WHEN** o usuário chega à etapa de expectativa de sobrevida sem escolha prévia
- **THEN** a opção de tabela para ambos os sexos está selecionada

### Requirement: Etapa de tempos de contribuição e pedágio
O sistema SHALL coletar tempo de contribuição atual (obrigatório), tempo de pedágio, tempo Lei 9.876/99 (com desconsiderar idade mínima) e tempo EC nº 20, cada um em anos/meses/dias.

#### Scenario: Contribuição atual obrigatória
- **GIVEN** a etapa de tempos com anos/meses/dias de contribuição atual vazios
- **WHEN** o usuário tenta avançar ou finalizar sem preencher o tempo de contribuição atual
- **THEN** o sistema impede o avanço e informa que o preenchimento é obrigatório

### Requirement: Navegação e conclusão do assistente RMI
O sistema SHALL oferecer Voltar e Próximo entre etapas; ao concluir, SHALL persistir as opções no caso, abrir o workspace e executar o cálculo da modalidade RMI Lei 9.876.

#### Scenario: Concluir assistente
- **GIVEN** o assistente RMI com tempo de contribuição atual preenchido e salários do caso disponíveis quando exigidos pelo motor
- **WHEN** o usuário conclui a última etapa
- **THEN** as opções ficam no caso, o workspace é exibido e o cálculo RMI Lei 9.876 é executado
