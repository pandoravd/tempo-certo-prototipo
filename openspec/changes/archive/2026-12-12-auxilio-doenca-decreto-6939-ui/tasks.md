# Tasks

## 1. Default de espécie e modelo

- [x] 1.1 Alterar `defaultRmiOptions` para usar `Auxílio Doença (regra Decreto 6939/09)` e garantir que `ensureRmiDefaults` não sobrescreva espécie já salva — verificar abrindo caso novo vs caso com outra espécie no localStorage
- [x] 1.2 Espelhar o mesmo default em `packages/calculation-core/src/case.ts` se houver default tipado de espécie — verificar com busca/`tsc` ou teste do pacote se existir

## 2. Chrome e cartão teal no assistente

- [x] 2.1 Adicionar CSS `.rmi-chrome` / `.rmi-card` (cabeçalho teal ~`#469EB4`) e reestruturar o markup de `rmiWizard` (barra com espécie + **+ Add** stub; cartão interno Lei 9.876) — verificar visualmente no localhost que o título externo reflete a espécie
- [x] 2.2 Ligar **+ Add** a toast/stub e atualizar o título externo ao mudar `especie` na etapa 2 — verificar que a barra muda ao selecionar outra espécie e que **+ Add** não quebra o fluxo
- [x] 2.3 Ajustar fieldsets/labels das etapas (Dados com Ajuda/Carregar; Espécie; § 10; Opções; Sobrevida; Tempos; Arred.; Salários) sem alterar handlers — verificar percorrendo as 8 etapas que Voltar/Próximo/Finalizar continuam funcionando

## 3. Espelho, build e smoke

- [x] 3.1 Copiar `index.html` → `Tempo_Certo_Prototipo_Interativo_v8.html` e rodar `npm run build -w @tempo-certo/web` — verificar build sem erro e presença de `rmi-chrome` / espécie padrão no dist
- [x] 3.2 Smoke: Histórico → modalidade RMI Lei 9.876 → Finalizar → assistente com espécie Auxílio Doença Decreto 6939/09, chrome + cartão teal, Finalizar na etapa de salários — verificar fechamento do assistente e acionamento do cálculo

## Workflow follow-up

- Archive a change após revisão e sync das specs principais, se o fluxo do projeto exigir.
- Publicar em `dev`/`master` apenas quando o usuário pedir.
