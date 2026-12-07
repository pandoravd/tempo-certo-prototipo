# Proposal

## Why

Hoje, ao finalizar o Histórico com a modalidade **Cálculo de tempo de contribuição comum e especial**, o protótipo salva o caso, abre o workspace e dispara o cálculo sem o assistente dedicado do Tempo Certo original. Falta o fluxo multi-etapas **Tempo de Contribuição** (dados do segurado, tipo de contagem, parâmetros de aposentadoria, opções de concomitância e lançamento de períodos), necessário para alinhar a experiência ao Delphi e coletar parâmetros que o Histórico genérico não cobre.

## What Changes

- Ao **Finalizar** o wizard do Histórico com a modalidade `tempo-contribuicao` selecionada, o sistema abre o assistente **Tempo de Contribuição** (em vez de ir direto ao workspace/cálculo automático).
- O assistente segue as telas de referência do produto original:
  1. Dados do segurado (Nome, Endereço, Complemento, NIT, Número do Benefício, APS, RG, CTPS, CPF, Observação) com ação **Carregar do histórico**
  2. Tipo de contagem (comum com conversão/regras de transição; Especial 25/20/15 anos; LC 142/2013 nas três faixas)
  3. Data de nascimento, data do requerimento, sexo e mínimos de anos (proporcional/integral homem e mulher)
  4. Preferências de serviços concomitantes, ordem de exibição e opções do fator 85/95 (incluindo Professor)
  5. Lançamento de períodos (empresa, cargo, datas, fator, exposição a agentes nocivos) com inclusão na planilha
- Navegação do assistente: Fechar, Anterior, Próximo; **Finalizar** do assistente conclui o fluxo, persiste as opções no caso e executa o cálculo da modalidade.
- Persistência das opções e períodos no modelo do caso (export/import JSON).
- Fora de escopo nesta change: paridade completa do motor Delphi (pedágio, duplicidade avançada, conversão especial automática, demonstrativo gráfico completo); o motor continua usando o que já existe (`tempo-contribuicao`) e passa a receber os parâmetros persistidos quando aplicável.

## Capabilities

### New Capabilities
- `tempo-contribuicao-wizard`: assistente multi-etapas específico da modalidade tempo de contribuição comum e especial, disparado após o Histórico e responsável pela coleta de parâmetros e lançamento de períodos antes do cálculo.

### Modified Capabilities
- `case-workspace`: estender o modelo do caso para sexo, opções do assistente de tempo (tipo de contagem, mínimos, concomitância, exibição, fator 85/95) e campos de vínculo usados nesse fluxo (cargo, exposição a agentes nocivos), com sincronização via **Carregar do histórico**.

## Impact

- UI principal do protótipo (`index.html` / build web): mudança em `finish()` do Histórico e novo modal/wizard `Tempo de Contribuição`.
- Modelo de caso no protótipo e, se necessário, em `packages/calculation-core/src/case.ts` + ponte `apps/web/src/engine-bridge.js`.
- Specs: nova capability `tempo-contribuicao-wizard`; delta em `case-workspace`.
- Sem mudança obrigatória de catálogo (`modality-catalog` permanece com `tempo-contribuicao`); evolução profunda do motor fica para change futura de paridade.
