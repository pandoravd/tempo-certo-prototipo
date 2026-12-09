# Proposal

## Why

No celular, o protótipo web ainda se comporta como a casca desktop: ribbon, menus e tabelas largas (ex.: `doc-paper` com `min-width: 630px`) dificultam toque, leitura e preenchimento. Já existem breakpoints parciais, mas o workspace e os assistentes não ficam confortáveis o bastante para uso real no telefone — sem abrir mão do layout clássico no desktop.

## What Changes

- Adaptar a **superfície web** (dashboard, workspace, Histórico e assistentes Tempo/RMI) para viewports estreitos via CSS/`viewport`, preservando a estrutura e a aparência desktop em telas largas.
- Melhorar usabilidade touch: alvos clicáveis, scroll seguro de menus/ribbons/tabelas, modais em tela cheia ou quase cheia no mobile, formulários e listas em coluna única.
- Garantir fluxos essenciais no celular: abrir/criar cálculo, Histórico (dados, salários, vínculos, modalidade), Finalizar → assistentes, Calcular e ler o demonstrativo com scroll horizontal só onde a tabela exigir.
- **Sem** app nativo separado, **sem** reestruturar o desktop e **sem** mudar regras do motor/`calculation-core`.
- Fora de escopo: PWA offline completo, gesto nativo tipo app store, redesign visual do desktop, teclado físico/atalhos Windows.

## Capabilities

### New Capabilities
- `mobile-responsive-shell`: adaptação responsiva da UI web para celular/tablet estreito, com paridade de fluxos essenciais e preservação do layout desktop em breakpoints largos.

### Modified Capabilities
- `case-workspace`: exigir que a casca do workspace (Histórico, listas e demonstrativo) permaneça operável em viewport estreito sem alterar o modelo de dados do caso.
- `multi-platform-delivery`: esclarecer que a superfície web responsiva cobre uso mobile no navegador; o contrato para cliente nativo continua futuro e fora deste change.

## Impact

- UI: `Tempo_Certo_Prototipo_Interativo_v8.html` / `index.html` (CSS `@media`, ajustes pontuais de markup/classes se necessário) e espelho em `apps/web/dist` via build.
- Specs: nova `mobile-responsive-shell`; deltas em `case-workspace` e `multi-platform-delivery`.
- Sem mudanças no núcleo de cálculo, tabelas de referência ou APIs de caso.
