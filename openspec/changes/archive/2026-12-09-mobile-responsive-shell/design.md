# Design

## Context

See proposal.md — Why. A UI já é um SPA vanilla em HTML único (`Tempo_Certo_Prototipo_Interativo_v8.html` / `index.html`) com `viewport` e alguns `@media` (1180 / 920 / 650 e trechos de wizards). O workspace clássico (menu + ribbon + `doc-shell` + `doc-paper` com `min-width` alto) e modais com `min-height` ainda prejudicam o uso no telefone. O build web copia o protótipo para `apps/web/dist`.

## Goals / Non-Goals

**Goals:**
- Empilhar e compactar a casca só abaixo de um breakpoint mobile claro, sem redesenhar o desktop.
- Tornar Histórico, assistentes Tempo/RMI, ribbon/menu e demonstrativo operáveis por toque.
- Manter uma única base HTML/CSS (sem fork mobile).

**Non-Goals:**
- App nativo / React Native / Capacitor.
- PWA offline, service worker ou instalação na home screen (pode ser change futura).
- Alterar motor, modelo de caso ou regras de negócio.
- Paridade pixel-perfect com Delphi no celular.

## Decisions

1. **Abordagem: CSS-first + classes utilitárias pontuais**  
   Preferir reforçar `@media` existentes e, se preciso, classes (`is-mobile-stack`, wrappers de scroll) em vez de duplicar templates JS.  
   *Alternativa:* shell JS que troca markup no mobile — rejeitada por risco de divergir do desktop e duplicar lógica de `render()`.

2. **Breakpoint principal ~650–720px**  
   Consolidar o “modo telefone” no patamar já usado (`max-width: 650px`), com ajustes intermediários em 720–920 onde wizards já têm regras. Desktop ≥920 permanece visualmente clássico.

3. **Demonstrativo: scroll na área do documento, não na página inteira**  
   Em mobile, reduzir/remover `min-width` rígido do papel ou isolá-lo em container com `overflow-x: auto`, para o resto da casca continuar em coluna.

4. **Modais: quase fullscreen no mobile**  
   `width: 100%`, `max-height: 100dvh`, `min-height: 0`, footer sticky/visível; corpo com `overflow-y: auto`. Evita o `min-height: 470px` que corta ações em telas curtas.

5. **Ribbon/menu: scroll horizontal + alvos maiores**  
   Manter a metáfora desktop (não virar bottom-nav nativa nesta fase) para não “mexer na estrutura”; apenas `overflow-x`, `min-height` de toque (~44px) e labels legíveis.

6. **Fontes de verdade**  
   Editar o HTML do protótipo espelhado (`v8` + `index.html`) e regenerar `apps/web/dist` no build — igual aos changes de wizard anteriores.

## Risks / Trade-offs

- **[Risk] Tabelas do Histórico/CNIS ainda apertadas no toque** → Mitigation: scroll horizontal por tabela + botões “Nova linha”/ações com área tocável; aceitar scroll em vez de redesign de grid.
- **[Risk] Regressão visual no desktop** → Mitigation: regras mobile só dentro de `@media`; smoke visual em ≥1180px após mudanças.
- **[Risk] `100vh` com barra do Safari** → Mitigation: preferir `100dvh` / `max-height` com safe-area onde possível.
- **[Trade-off] Sem bottom navigation** → Mantém fidelidade desktop; UX mobile fica “app clássico adaptado”, não “app mobile nativo”.

## Migration Plan

1. Ajustar CSS/markup no protótipo; build web.
2. Smoke manual: telefone real ou DevTools (375×812) nos fluxos dashboard → Histórico → Finalizar → assistente → Calcular → demonstrativo; e desktop largo sem regressão.
3. Rollback: reverter o commit HTML/CSS (sem migração de dados).

## Open Questions

- Vale incluir PWA “Add to Home Screen” em change futura após validar a casca responsiva?
- Tablet (768–1024): manter híbrido atual ou forçar layout desktop a partir de 768?
