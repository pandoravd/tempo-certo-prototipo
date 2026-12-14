# Proposal

## Why

O assistente RMI Lei 9.876 já diferencia Auxílio Acidente, mas a espécie **Aposentadoria por Invalidez** ainda percorre a sequência de 8 etapas, incluindo art. 29 § 10. As telas de referência dessa espécie seguem outro caminho: depois da espécie e do sexo, o usuário vai às opções de cálculo, sem a etapa do § 10, e conclui na grade de salários, com o título externo **Aposentadoria por Invalidez**.

## What Changes

- Quando a espécie do caso for **Aposentadoria por Invalidez**, apresentar o assistente RMI com chrome externo **Aposentadoria por Invalidez**, ação **+ Add** (stub) e cartão interno **Cálculo ou Simulação de Renda Mensal Inicial Lei 9.876 de 29/11/99**.
- Nesse fluxo, navegar na ordem das capturas: Dados → Espécie/sexo → Opções de cálculo → Sobrevida → Tempos → Arredondamentos → Salários, com Voltar/Próximo e Finalizar na grade de salários. A etapa art. 29 § 10 não entra nessa sequência.
- Manter nos dados os checkboxes de inclusão, Ajuda e Carregar do histórico; na espécie, a lista, Masculino/Feminino e a opção de filiado ao RGPS a partir de 29/11/1999; nas opções, as abas e os campos das capturas (data final, nascimento, alíquota 0,31, fator 85/95, salários anteriores a 07/94 com data inicial 01/07/1994, Ajuda, Conversão de moedas, índices e tetos); na sobrevida, tabela ambos os sexos ou somente homens e as opções facultativas; nos tempos, contribuição atual obrigatória, desconsiderar carência e tempo de pedágio; nos arredondamentos, regra dos 80% a partir de 2 contribuições e melhor PBC; nos salários, Repetir Salário, Repetir teto, Repetir SM, Transferir do histórico e as duas opções de transferência/exibição.
- Permitir chegar a essa espécie pela escolha já existente na etapa de espécie, e reposicionar a etapa ao trocar a espécie, inclusive ao voltar para Auxílio Doença (regra Decreto 6939/09) ou Auxílio Acidente.
- Manter a espécie padrão **Auxílio Doença (regra Decreto 6939/09)**, a sequência de 8 etapas desse fluxo e a sequência de 6 etapas do Auxílio Acidente.
- A espécie **Aposentadoria por Invalidez (regra Decreto 6939/09)** permanece com o comportamento atual, porque as capturas mostram somente **Aposentadoria por Invalidez**.
- Fora de escopo: motor específico da Aposentadoria por Invalidez; conteúdo real de “Opções e Simulações futuras”; conversão de moedas, índices e tetos reais; múltiplas espécies simultâneas via **+ Add**; fluxos das demais espécies.

## Capabilities

### New Capabilities

- Nenhuma. O comportamento cabe no assistente RMI já especificado.

### Modified Capabilities

- `rmi-lei-9876-wizard`: incluir o fluxo da espécie Aposentadoria por Invalidez, com título externo próprio e a sequência Dados → Espécie/sexo → Opções → Sobrevida → Tempos → Arredondamentos → Salários, sem a etapa art. 29 § 10, preservando os fluxos de Auxílio Doença e Auxílio Acidente.

## Impact

- UI: `index.html` e o espelho `Tempo_Certo_Prototipo_Interativo_v8.html` (`rmiStepIds`, `rmiWizard`, navegação por espécie, chrome).
- Modelo: `rmiOptions.especie` já persiste a espécie escolhida; defaults continuam preenchendo Auxílio Doença (regra Decreto 6939/09) só quando a espécie estiver vazia.
- Specs: delta em `rmi-lei-9876-wizard`. A change `auxilio-acidente-rmi-flow` ainda não foi arquivada; o fluxo de Auxílio Acidente já implementado deve ser preservado.
- Build: `npm run build -w @tempo-certo/web`.
