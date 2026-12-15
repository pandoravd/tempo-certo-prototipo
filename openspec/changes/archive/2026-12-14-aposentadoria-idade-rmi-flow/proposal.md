# Proposal

## Why

A espécie **Aposentadoria por Idade** ainda percorre a sequência padrão de 8 etapas e mostra art. 29 § 10 depois da espécie. As telas de referência dessa espécie seguem outro caminho: depois da espécie e do sexo aparece **Tempo em anos para a aposentadoria por idade**, com 65 para homem e 60 para mulher, e só então as opções de cálculo.

## What Changes

- Quando a espécie do caso for **Aposentadoria por Idade**, apresentar o assistente RMI com chrome externo **Aposentadoria por Idade**, ação **+ Add** (stub) e cartão interno **Cálculo ou Simulação de Renda Mensal Inicial Lei 9.876 de 29/11/99**.
- Nesse fluxo, navegar na ordem das capturas: Dados → Espécie/sexo → Tempo em anos para a aposentadoria por idade → Opções de cálculo → Sobrevida → Tempos → Arredondamentos → Salários, com Voltar/Próximo e Finalizar na grade de salários. A etapa art. 29 § 10 não entra nessa sequência.
- Na etapa de idade, mostrar Homem com valor inicial 65 e Mulher com valor inicial 60, e persistir os valores alterados no caso.
- Manter nos dados os checkboxes de inclusão, Ajuda e Carregar do histórico; na espécie, a lista com Aposentadoria por Idade, Masculino/Feminino e a opção de filiado ao RGPS a partir de 29/11/1999; nas opções, as abas e os campos das capturas (data final, nascimento, alíquota 0,31, fator 85/95, salários anteriores a 07/94 com data inicial 01/07/1994, Ajuda, Conversão de moedas, índices e tetos); na sobrevida, tabela ambos os sexos ou somente homens e as opções facultativas; nos arredondamentos, regra dos 80% a partir de 2 contribuições e melhor PBC com 12 meses; nos salários, Repetir Salário, Repetir teto, Repetir SM, Transferir do histórico e as duas opções de transferência/exibição.
- Nos tempos dessa espécie, apresentar contribuição atual obrigatória, o campo **Grupos de 12 contribuições**, desconsiderar carência (Aux.Doença - Invalidez) e tempo de pedágio, sem os blocos Lei 9.876/99 e EC nº 20, porque a captura dessa etapa termina no pedágio e a prévia seguinte é Configurações de arredondamentos.
- Permitir chegar a essa espécie pela escolha já existente na etapa de espécie, e reposicionar a etapa ao trocar a espécie, inclusive ao voltar para Auxílio Doença (regra Decreto 6939/09), Auxílio Acidente, Aposentadoria por Invalidez ou Aposentadoria por Invalidez (regra Decreto 6939/09).
- Manter a espécie padrão **Auxílio Doença (regra Decreto 6939/09)**, a sequência de 8 etapas desse fluxo, a sequência de 6 etapas do Auxílio Acidente e as sequências de 7 etapas das duas espécies de invalidez.
- Fora de escopo: motor específico da Aposentadoria por Idade; conteúdo real de “Opções e Simulações futuras”; conversão de moedas, índices e tetos reais; múltiplas espécies simultâneas via **+ Add**; fluxos das demais espécies; reproduzir o empilhamento em rolagem única das capturas, inclusive o Histórico visível acima dos dados; trocar o tema atual pelo visual escuro das capturas.

## Capabilities

### New Capabilities

- Nenhuma. O comportamento cabe no assistente RMI já especificado.

### Modified Capabilities

- `rmi-lei-9876-wizard`: incluir o fluxo da espécie Aposentadoria por Idade, com título externo próprio, a etapa de tempo em anos para a aposentadoria por idade e a sequência Dados → Espécie/sexo → Idade → Opções → Sobrevida → Tempos → Arredondamentos → Salários, sem a etapa art. 29 § 10, preservando os fluxos já especificados.

## Impact

- UI: `index.html` e o espelho `Tempo_Certo_Prototipo_Interativo_v8.html` (`rmiStepIds`, `rmiWizard`, etapa de idade, etapa de tempos, navegação por espécie, chrome).
- Modelo: `rmiOptions.especie` já persiste a espécie escolhida; defaults continuam preenchendo Auxílio Doença (regra Decreto 6939/09) só quando a espécie estiver vazia. Novos campos de idade e de grupos de 12 contribuições passam a ser persistidos em `rmiOptions`.
- Specs: delta em `rmi-lei-9876-wizard`. As changes `auxilio-acidente-rmi-flow` e `aposentadoria-invalidez-rmi-flow` ainda não foram arquivadas; os fluxos já implementados devem ser preservados.
- Build: `npm run build -w @tempo-certo/web`.
