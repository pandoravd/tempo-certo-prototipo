# Proposal

## Why

Ao finalizar o Histórico com a modalidade **Cálculo ou Simulação da RMI: Lei 9.876 de 29/11/99**, o protótipo segue direto ao workspace/cálculo sem o assistente Delphi de RMI. Faltam as telas de dados do segurado, espécie, sexo/regra RGPS, opções de cálculo, expectativa de sobrevida e tempos (contribuição, pedágio, Lei 9.876/99, EC 20) necessárias para alinhar a UX e coletar parâmetros que o Histórico genérico não cobre.

## What Changes

- Ao **Finalizar** o Histórico com a modalidade RMI Lei 9.876 selecionada, o sistema abre o assistente **Cálculo ou Simulação de Renda Mensal Inicial Lei 9.876 de 29/11/99** (em vez de calcular imediatamente).
- Se tempo e RMI estiverem ambos selecionados, o assistente de tempo continua abrindo primeiro; ao concluí-lo, o fluxo encadeia o assistente de RMI antes do cálculo da modalidade RMI.
- O assistente segue as telas de referência:
  1. Dados do segurado com checkbox por campo (Nome, Endereço, Complemento, NIT, Número do Benefício, APS, RG, CTPS, CPF, Observação), **Ajuda** e **Carregar do histórico**
  2. Espécie (lista completa do produto), sexo e flag “Filiado ao RGPS a partir de 29/11/1999…”
  3. Opções de cálculo: data final, nascimento, alíquota, fator 85/95, salários anteriores a 07/94 e ações laterais (ajuda, conversão, índices/tetos); aba “Opções e Simulações futuras” como casca
  4. Tabela de expectativa de sobrevida e preenchimentos opcionais (não aplicar fator, mínimo divisor, 80% maiores, índices negativos)
  5. Tempos: contribuição atual (obrigatório), pedágio, Lei 9.876/99 (com desconsiderar idade mínima) e EC nº 20
- Navegação Voltar/Próximo; conclusão persiste `rmiOptions` no caso, abre o workspace e executa o cálculo `rmi-lei-9876`.
- Fora de escopo: paridade completa do motor por espécie; modalidade concomitantes; conteúdo completo da aba “Opções e Simulações futuras”; conversão de moedas e configuração real de índices/tetos (stubs com feedback).

## Capabilities

### New Capabilities
- `rmi-lei-9876-wizard`: assistente multi-etapas da modalidade RMI Lei 9.876/99, disparado após o Histórico (ou após o assistente de tempo quando ambos estiverem selecionados).

### Modified Capabilities
- `case-workspace`: persistir opções do assistente RMI (`rmiOptions`) e flags de inclusão dos campos de identificação no formulário RMI.
- `tempo-contribuicao-wizard`: ao finalizar o assistente de tempo, se RMI Lei 9.876 estiver no caso, encadear a abertura do assistente RMI em vez de encerrar o fluxo de assistentes.

## Impact

- UI do protótipo (`index.html` / `Tempo_Certo_Prototipo_Interativo_v8.html`): `finish()`, `finishTempoWizard()` e novo modal RMI.
- Modelo do caso no protótipo e, se necessário, `packages/calculation-core/src/case.ts` + `engine-bridge.js`.
- Specs: nova `rmi-lei-9876-wizard`; deltas em `case-workspace` e `tempo-contribuicao-wizard`.
- Catálogo permanece com `rmi-lei-9876`; evolução profunda do motor por espécie fica para change futura.
