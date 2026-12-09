# Tasks

## 1. Casca e navegação mobile

- [x] 1.1 Reforçar `@media` (~650px) para dashboard/sidebar/topbar sem alterar layout ≥920px e verificar no DevTools 375px vs 1280px
- [x] 1.2 Ajustar menu clássico e ribbon (scroll horizontal, alvos de toque ≥44px) e verificar que as ações principais permanecem alcançáveis no telefone
- [x] 1.3 Adaptar workspace (`doc-shell` / painéis) para coluna única no mobile e verificar abertura de um cálculo sem sobreposição bloqueante

## 2. Histórico, assistentes e tabelas

- [x] 2.1 Empilhar formulários do Histórico e listas de modalidade em coluna única no mobile e verificar preenchimento + Finalizar por toque
- [x] 2.2 Tornar modais Tempo/RMI quase fullscreen (`100dvh`, `min-height: 0`, corpo rolável, footer visível) e verificar Próximo/Finalizar acessíveis
- [x] 2.3 Isolar demonstrativo/tabelas largas em container com `overflow-x: auto` (remover/afrouxar `min-width` rígido no mobile) e verificar leitura do resultado sem zoom forçado da página

## 3. Build e smoke

- [x] 3.1 Espelhar CSS/markup em `Tempo_Certo_Prototipo_Interativo_v8.html` e `index.html`, rodar `npm run build -w @tempo-certo/web` e verificar `apps/web/dist/index.html` atualizado
- [x] 3.2 Smoke manual mobile (DevTools ou aparelho): dashboard → Novo → Histórico → modalidade → Finalizar → assistente (se houver) → Calcular → demonstrativo; e smoke desktop largo sem regressão visual

## Workflow follow-up

- Archive the change after the project's review requirements are satisfied.
- Verify the archived result.
