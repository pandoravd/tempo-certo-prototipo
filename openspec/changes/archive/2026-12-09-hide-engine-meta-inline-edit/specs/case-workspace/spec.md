# Spec Delta

## ADDED Requirements

### Requirement: Demonstrativo sem metadados internos de motor
O sistema SHALL omitir no demonstrativo e no resumo do workspace, após o cálculo concluído, textos que exponham versão do motor ou identificador de tabelas de amostra (ex.: `Motor … · tabelas …`).

#### Scenario: Resultado de tempo sem linha de motor/tabelas
- **GIVEN** um caso com modalidade de tempo de contribuição já calculada
- **WHEN** o usuário visualiza o demonstrativo no workspace
- **THEN** o demonstrativo não exibe a combinação de versão do motor com o id de tabelas
- **AND** os totais e linhas do resultado continuam visíveis

#### Scenario: Painel de resumo sem eco de versão
- **GIVEN** um caso com resultado de cálculo disponível
- **WHEN** o usuário consulta o painel de resumo inferior do workspace
- **THEN** o painel não exibe texto do tipo “Resumo gerado pelo motor integrado (<versão>)”

### Requirement: Edição do cálculo pelo cabeçalho do demonstrativo
O sistema SHALL permitir reabrir a edição do cálculo (fluxo de Histórico / assistente já existente) quando o usuário der clique simples ou duplo clique na área de cabeçalho do demonstrativo com os dados do segurado.

#### Scenario: Clique no cabeçalho abre edição
- **GIVEN** um caso aberto no workspace com demonstrativo visível
- **WHEN** o usuário clica uma vez na área de cabeçalho que mostra Nome e demais dados do segurado
- **THEN** o sistema abre o fluxo de edição do cálculo já disponível na casca (Histórico)

#### Scenario: Duplo clique no cabeçalho também abre edição
- **GIVEN** um caso aberto no workspace com demonstrativo visível
- **WHEN** o usuário dá duplo clique na mesma área de cabeçalho do demonstrativo
- **THEN** o sistema abre o mesmo fluxo de edição do cálculo
