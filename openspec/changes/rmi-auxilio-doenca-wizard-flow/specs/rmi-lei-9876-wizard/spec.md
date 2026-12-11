# Spec Delta

## Purpose

Define o assistente multi-etapas da modalidade RMI Lei 9.876/99 (incluindo fluxo Auxílio Doença), da abertura após o Histórico até a etapa de salários e Finalizar.

## ADDED Requirements

### Requirement: Abertura após modalidade RMI Lei 9.876
O sistema SHALL abrir o assistente RMI Lei 9.876 quando o usuário finalizar o Histórico com essa modalidade selecionada (e sem assistente de tempo pendente no mesmo fluxo).

#### Scenario: Fluxo Auxílio Doença via RMI
- **GIVEN** um caso no Histórico com a modalidade RMI Lei 9.876 selecionada
- **WHEN** o usuário clica em Finalizar
- **THEN** o sistema fecha o Histórico e exibe o assistente RMI Lei 9.876

### Requirement: Etapa de dados do segurado
O sistema SHALL exibir Nome, Endereço, Complemento, NIT, Número do Benefício, APS, RG, CTPS, CPF e Observação, cada um com checkbox de inclusão, além de Ajuda e Carregar do histórico.

#### Scenario: Campos até Observação
- **GIVEN** o assistente RMI na primeira etapa
- **WHEN** o usuário visualiza a tela de dados
- **THEN** os campos de Nome até Observação estão disponíveis com checkbox de inclusão

### Requirement: Etapa de espécie e sexo
O sistema SHALL permitir escolher a espécie do benefício na lista do produto (incluindo Auxílio Doença) e o sexo (Masculino/Feminino) na mesma etapa.

#### Scenario: Escolher Auxílio Doença
- **GIVEN** a etapa de espécie e sexo
- **WHEN** o usuário seleciona Auxílio Doença e um sexo
- **THEN** os valores permanecem ao avançar de etapa

### Requirement: Etapa art. 29 § 10
O sistema SHALL exibir, em etapa própria após espécie/sexo, o checkbox “Não exceder à média simples aritmética dos últimos 12 salários-de-contribuição” (art. 29 § 10 da Lei 8.213/91).

#### Scenario: Marcar limite da média dos 12
- **GIVEN** a etapa art. 29 § 10
- **WHEN** o usuário marca o checkbox e avança
- **THEN** a opção permanece persistida no caso ao retornar à etapa

### Requirement: Etapa de opções de cálculo com abas
O sistema SHALL coletar opções de cálculo (data final, nascimento, alíquota, fator 85/95, salários anteriores a 07/94) na aba Opções de cálculo e exibir a aba Opções e Simulações futuras.

#### Scenario: Alternar abas
- **GIVEN** a etapa de opções de cálculo
- **WHEN** o usuário seleciona a aba Opções e Simulações futuras e depois Opções de cálculo
- **THEN** ambas as abas são alcançáveis e a aba de cálculo mantém os campos preenchidos

### Requirement: Etapa de expectativa de sobrevida
O sistema SHALL permitir escolher a tabela de expectativa de sobrevida, com padrão recomendado de tabela para ambos os sexos.

#### Scenario: Padrão ambos os sexos
- **WHEN** o usuário chega à etapa de expectativa de sobrevida sem escolha prévia
- **THEN** a opção de tabela para ambos os sexos está selecionada

### Requirement: Etapa de tempo de contribuição atual
O sistema SHALL coletar o tempo de contribuição atual em anos/meses/dias como preenchimento obrigatório antes de concluir o assistente.

#### Scenario: Bloqueio sem contribuição atual
- **GIVEN** a etapa de tempos com contribuição atual vazia
- **WHEN** o usuário tenta avançar ou finalizar
- **THEN** o sistema impede o avanço e informa que o preenchimento é obrigatório

### Requirement: Etapa de configurações de arredondamentos
O sistema SHALL exibir configurações de arredondamentos (regra dos 80% maiores a partir de N contribuições e opções de melhor PBC) em etapa própria após os tempos.

#### Scenario: Ajustar arredondamento
- **GIVEN** a etapa de arredondamentos
- **WHEN** o usuário altera o número de contribuições da regra dos 80% e avança
- **THEN** o valor permanece ao voltar à etapa

### Requirement: Etapa de salários com Repetir e Transferir
O sistema SHALL exibir a grade de salários de contribuição com ações Repetir salário, Repetir teto, Repetir SM e Transferir do histórico, e permitir Finalizar nesta etapa.

#### Scenario: Transferir do histórico
- **GIVEN** a etapa de salários e um caso com salários no Histórico
- **WHEN** o usuário aciona Transferir do histórico
- **THEN** a grade passa a refletir os salários do Histórico do caso

#### Scenario: Finalizar na etapa de salários
- **GIVEN** a etapa de salários com tempo de contribuição atual já preenchido
- **WHEN** o usuário clica em Finalizar
- **THEN** as opções e salários ficam no caso, o workspace é exibido e o cálculo RMI Lei 9.876 é executado

### Requirement: Ordem das etapas do assistente RMI
O sistema SHALL navegar as etapas na ordem: Dados → Espécie/sexo → art. 29 § 10 → Opções de cálculo → Sobrevida → Tempos → Arredondamentos → Salários.

#### Scenario: Próximo percorre a ordem
- **GIVEN** o assistente RMI na etapa de Dados
- **WHEN** o usuário avança com Próximo até a última etapa
- **THEN** as etapas intermediárias aparecem na ordem Dados, Espécie, art. 29 § 10, Opções, Sobrevida, Tempos, Arredondamentos e Salários
