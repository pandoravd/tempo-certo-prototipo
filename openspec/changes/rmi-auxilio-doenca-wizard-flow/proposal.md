# Proposal

## Why

Para o fluxo de **Auxílio Doença** via modalidade **Cálculo ou Simulação da RMI: Lei 9.876 de 29/11/99**, o assistente atual ainda não segue a ordem Delphi completa: faltam a tela do art. 29 § 10, as configurações de arredondamentos e a etapa final de salários com Repetir/Transferir. Sem isso, o usuário não consegue percorrer o mesmo caminho de telas do Tempo Certo original.

## What Changes

- Alinhar o assistente RMI Lei 9.876 à sequência de telas usada no fluxo Auxílio Doença:
  1. Dados do segurado (Nome … Observação, com checkboxes)
  2. Espécie (lista incluindo **Auxílio Doença**) + sexo (Masculino/Feminino)
  3. Checkbox art. 29 § 10: *Não exceder à média simples aritmética dos últimos 12 salários-de-contribuição*
  4. Opções de cálculo (aba **Opções de cálculo** + aba **Opções e Simulações futuras**)
  5. Tabela de expectativa de sobrevida (padrão: ambos os sexos)
  6. Tempo de contribuição atual (preenchimento obrigatório; pedágio e demais tempos relacionados permanecem nesta etapa)
  7. Configurações de arredondamentos (incl. melhor PBC conforme tela de referência)
  8. Salários: **Repetir salário**, **Repetir teto**, **Repetir SM**, **Transferir do histórico** → **Finalizar**
- Persistir no caso as novas opções (flag art. 29 § 10, arredondamentos/melhor PBC) junto a `rmiOptions`.
- Manter abertura do assistente após Finalizar o Histórico com a modalidade RMI Lei 9.876 (já existente no protótipo).
- Fora de escopo: motor completo por espécie Auxílio Doença; conteúdo real da aba “Opções e Simulações futuras”; conversão de moedas e índices/tetos reais (stubs).

## Capabilities

### New Capabilities
- `rmi-lei-9876-wizard`: assistente multi-etapas da modalidade RMI Lei 9.876/99 (fluxo Auxílio Doença e demais espécies), incluindo as etapas art. 29 § 10, arredondamentos e salários com ações Repetir/Transferir. *(A change `rmi-lei-9876-finish-wizard` já implementou a casca base e permanece unarchived; este change completa o fluxo de telas.)*

### Modified Capabilities
- `case-workspace`: persistir no caso as opções novas do assistente RMI (art. 29 § 10, arredondamentos e melhor PBC).

## Impact

- UI: `index.html` / `Tempo_Certo_Prototipo_Interativo_v8.html` (`rmiWizard`, `rmiStep`, handlers Repetir/Transferir).
- Modelo: `rmiOptions` no protótipo e, se necessário, `packages/calculation-core/src/case.ts`.
- Specs: capability `rmi-lei-9876-wizard` (+ sync na archive); delta em `case-workspace`.
- Build web: `npm run build -w @tempo-certo/web` (dist ignorado no git).
