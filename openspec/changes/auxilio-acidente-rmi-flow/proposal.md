# Proposal

## Why

O assistente RMI Lei 9.876 já percorre o fluxo de Auxílio Doença, mas a espécie **Auxílio Acidente** ainda usa a mesma sequência de 8 etapas, com Espécie/sexo e art. 29 § 10. As telas de referência do Auxílio Acidente seguem outro caminho: depois dos dados do segurado, o usuário vai direto às opções de cálculo e conclui na grade de salários, com o título externo **Auxílio Acidente**.

## What Changes

- Quando a espécie do caso for **Auxílio Acidente**, apresentar o assistente RMI com chrome externo **Auxílio Acidente**, ação **+ Add** (stub) e cartão interno **Cálculo ou Simulação de Renda Mensal Inicial Lei 9.876 de 29/11/99**.
- Nesse fluxo, navegar na ordem das capturas: Dados → Opções de cálculo → Sobrevida → Tempos → Arredondamentos → Salários, com Voltar/Próximo e Finalizar na grade de salários.
- Manter nos dados os checkboxes de inclusão, Ajuda e Carregar do histórico; nas opções, as abas e os campos das capturas (data final, nascimento, alíquota 0,31, fator 85/95, salários anteriores a 07/94 com data inicial 01/07/1994, Ajuda, Conversão de moedas, índices e tetos); na sobrevida, tabela ambos os sexos ou somente homens e as opções facultativas; nos tempos, contribuição atual obrigatória, desconsiderar carência e tempo de pedágio; nos arredondamentos, regra dos 80% a partir de 2 contribuições e melhor PBC; nos salários, Repetir Salário, Repetir teto, Repetir SM, Transferir do histórico e as duas opções de transferência/exibição.
- Permitir chegar a essa espécie pela escolha já existente na etapa de espécie do fluxo Auxílio Doença, e oferecer a mesma escolha enquanto o fluxo Auxílio Acidente estiver ativo, para o usuário poder voltar a outra espécie. A espécie continua dentro da tela RMI.
- Manter a espécie padrão **Auxílio Doença (regra Decreto 6939/09)** e a sequência de 8 etapas desse fluxo quando a espécie não for Auxílio Acidente.
- Fora de escopo: motor específico do Auxílio Acidente; conteúdo real de “Opções e Simulações futuras”; conversão de moedas, índices e tetos reais; múltiplas espécies simultâneas via **+ Add**; fluxos das demais espécies.

## Capabilities

### New Capabilities

- Nenhuma. O comportamento cabe no assistente RMI já especificado.

### Modified Capabilities

- `rmi-lei-9876-wizard`: incluir o fluxo da espécie Auxílio Acidente, com título externo próprio e a sequência Dados → Opções → Sobrevida → Tempos → Arredondamentos → Salários, sem alterar o fluxo padrão de Auxílio Doença.

## Impact

- UI: `index.html` e o espelho `Tempo_Certo_Prototipo_Interativo_v8.html` (`rmiWizard`, navegação por espécie, chrome).
- Modelo: `rmiOptions.especie` já persiste a espécie escolhida; defaults continuam preenchendo Auxílio Doença (regra Decreto 6939/09) só quando a espécie estiver vazia.
- Specs: delta em `rmi-lei-9876-wizard`.
- Build: `npm run build -w @tempo-certo/web`.
