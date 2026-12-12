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

### Requirement: Opções estendidas do assistente RMI no caso
O sistema SHALL persistir no caso as opções do assistente RMI referentes ao art. 29 § 10, configurações de arredondamentos e melhor PBC, além das demais opções RMI já previstas no modelo do caso.

#### Scenario: Round-trip das opções estendidas
- **GIVEN** um caso com art. 29 § 10 marcado e arredondamentos/melhor PBC preenchidos
- **WHEN** o usuário exporta e reimporta o caso
- **THEN** essas opções RMI são restauradas junto aos demais dados essenciais

### Requirement: Espécie RMI padrão Auxílio Doença Decreto 6939/09
O sistema SHALL gravar em `rmiOptions.especie` o valor Auxílio Doença (regra Decreto 6939/09) ao criar um caso novo ou ao garantir defaults quando a espécie ainda estiver vazia.

#### Scenario: Caso novo com espécie padrão
- **WHEN** o usuário cria um caso novo
- **THEN** o caso persiste `rmiOptions.especie` como Auxílio Doença (regra Decreto 6939/09)

#### Scenario: Default sem sobrescrever escolha do usuário
- **GIVEN** um caso cuja espécie RMI já foi alterada pelo usuário
- **WHEN** o sistema garante defaults do caso
- **THEN** a espécie escolhida pelo usuário permanece inalterada

### Requirement: Finalizar Histórico abre tela da modalidade
O sistema SHALL, ao concluir o fluxo de Histórico com uma modalidade selecionada, abrir a tela roteada para essa modalidade conforme o mapa modalidade→tela.

#### Scenario: Destino RMI após Finalizar
- **GIVEN** um caso no Histórico com modalidade RMI Lei 9.876 selecionada
- **WHEN** o usuário finaliza o Histórico
- **THEN** o caso permanece aberto no workspace e a tela RMI roteada é apresentada

#### Scenario: Destino stub sem cálculo silencioso
- **GIVEN** um caso no Histórico com modalidade cujo destino ainda é stub
- **WHEN** o usuário finaliza o Histórico
- **THEN** o sistema apresenta o stub da tela de destino e não trata a modalidade como “sem fluxo”
