# Proposal

## Why

O assistente RMI Lei 9.876 já cobre as 8 etapas do fluxo, mas a apresentação ainda não corresponde às telas Delphi de **Auxílio Doença (regra Decreto 6939/09)** que o usuário usa como referência (chrome da espécie, cartão teal da Lei 9.876, espécie padrão e layout clássico). Sem esse alinhamento, o protótipo parece outro produto mesmo com os mesmos campos.

## What Changes

- Apresentar o assistente RMI no estilo das telas de referência do Auxílio Doença Decreto 6939/09:
  - barra externa com o nome da espécie selecionada (ex.: **Auxílio Doença (regra Decreto 6939/09)**) e ação **+ Add** (stub/toast no protótipo)
  - cartão interno com cabeçalho teal **Cálculo ou Simulação de Renda Mensal Inicial Lei 9.876 de 29/11/99** e ícone de informação
  - navegação **Voltar** / **Próximo** (e **Finalizar** na última etapa), com “prévia” visual da próxima etapa quando couber
- Definir a espécie padrão do assistente como **Auxílio Doença (regra Decreto 6939/09)** e refletir a espécie escolhida no título externo.
- Manter a sequência funcional já existente (Dados → Espécie/sexo → art. 29 § 10 → Opções → Sobrevida → Tempos → Arredondamentos → Salários), alinhando labels, fieldsets e checkboxes ao layout das capturas.
- Fora de escopo: motor específico do Auxílio Doença Decreto 6939/09; conteúdo real da aba “Opções e Simulações futuras”; conversão de moedas / índices e tetos reais; múltiplas espécies simultâneas via **+ Add**.

## Capabilities

### New Capabilities
- `rmi-lei-9876-wizard`: apresentação e comportamento do assistente RMI Lei 9.876 no fluxo Auxílio Doença (Decreto 6939/09), incluindo chrome da espécie, cartão teal e espécie padrão. *(Capability ainda não sincronizada em `openspec/specs/`; a change anterior cobriu a sequência de etapas e permanece unarchived.)*

### Modified Capabilities
- `case-workspace`: persistir/restaurar a espécie padrão **Auxílio Doença (regra Decreto 6939/09)** em `rmiOptions.especie` para casos novos ou sem espécie definida.

## Impact

- UI: `index.html` / `Tempo_Certo_Prototipo_Interativo_v8.html` (`rmiWizard`, CSS do chrome/cartão teal, default de `especie`).
- Modelo: `defaultRmiOptions` / `ensureRmiDefaults`; espelho em `packages/calculation-core/src/case.ts` se o default de espécie for tipado lá.
- Specs: delta em `rmi-lei-9876-wizard` e `case-workspace`.
- Build: `npm run build -w @tempo-certo/web`.
