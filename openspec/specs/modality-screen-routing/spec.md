# modality-screen-routing Specification

## Purpose

Define o roteamento de cada modalidade do catálogo Tempo Certo para a tela ou assistente correspondente, espelhando o comportamento Delphi de abrir um formulário por modalidade.

## Requirements

### Requirement: Mapa modalidade para tela
O sistema SHALL manter um mapa versionado que associa cada modalidade do catálogo (tipoapo 0–16 e equivalentes do protótipo) a um identificador de tela de destino alinhado ao Delphi.

#### Scenario: RMI Lei 9.876 aponta para tela RMI
- **WHEN** o mapa é consultado para a modalidade Cálculo ou Simulação da RMI Lei 9.876
- **THEN** o destino é a tela/assistente RMI Lei 9.876 (equivalente a Form6/simulacao)

#### Scenario: Tempo aponta para tela de contagem
- **WHEN** o mapa é consultado para a modalidade Cálculo de tempo de contribuição comum e especial
- **THEN** o destino é a tela/assistente de tempo de contribuição (equivalente a Fcontagem)

### Requirement: Abertura da tela ao finalizar o Histórico
O sistema SHALL, ao finalizar o Histórico com uma modalidade selecionada, abrir a tela de destino do mapa para essa modalidade.

#### Scenario: Finalizar com RMI abre assistente RMI
- **GIVEN** o Histórico com a modalidade RMI Lei 9.876 selecionada
- **WHEN** o usuário finaliza o Histórico
- **THEN** o sistema fecha o Histórico e abre o assistente RMI Lei 9.876

#### Scenario: Finalizar com Tempo abre assistente de tempo
- **GIVEN** o Histórico com a modalidade de tempo de contribuição selecionada
- **WHEN** o usuário finaliza o Histórico
- **THEN** o sistema abre o assistente de tempo de contribuição

### Requirement: Stub para telas ainda não portadas
O sistema SHALL, para modalidades cujo destino ainda não tenha UI completa no protótipo, abrir um stub identificável (mensagem ou modal) que nomeia a tela Delphi correspondente, em vez de silenciar o roteamento.

#### Scenario: Modalidade sem UI completa
- **GIVEN** uma modalidade mapeada para uma tela ainda não implementada no protótipo
- **WHEN** o usuário finaliza o Histórico com essa modalidade
- **THEN** o sistema informa que a tela correspondente está em construção e identifica o destino Delphi

### Requirement: Espécie permanece dentro da tela RMI
O sistema SHALL tratar a escolha de espécie (incluindo Auxílio Doença regra Decreto 6939/09) como opção dentro da tela RMI Lei 9.876, sem abrir outro assistente de modalidade.

#### Scenario: Trocar espécie não troca de modalidade
- **GIVEN** o assistente RMI Lei 9.876 aberto
- **WHEN** o usuário altera a espécie para Auxílio Doença (regra Decreto 6939/09) ou outra da lista
- **THEN** o sistema permanece no assistente RMI e apenas atualiza a espécie (e efeitos de UI/defaults previstos nessa tela)
