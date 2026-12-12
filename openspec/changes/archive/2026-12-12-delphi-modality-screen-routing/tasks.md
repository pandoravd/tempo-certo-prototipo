# Tasks

## 1. Mapa e abertura central

- [x] 1.1 Criar `MODALITY_SCREENS` (tipoapo 0–16 → screenId, delphiForm, status ready/stub) alinhado a `Unit1.doiscliques` e verificar que Tempo e RMI Lei 9.876 estão `ready` e os demais `stub`
- [x] 1.2 Implementar `openModalityScreen(screenId)` (ready → wizards existentes; stub → toast/modal nomeando o form Delphi) e verificar chamadas manuais no console/handlers para um ready e um stub

## 2. Histórico e workspace

- [x] 2.1 Alterar `finish()` para rotear pela modalidade selecionada via mapa (remover fallback genérico silencioso) e verificar Finalizar com Tempo e com RMI abre os assistentes corretos
- [x] 2.2 Ligar reabertura pela modalidade no workspace (clique na modalidade / fluxo equivalente) ao mesmo `openModalityScreen` e verificar que uma modalidade stub mostra o placeholder Delphi
- [x] 2.3 Garantir que troca de espécie no RMI não troca de screenId (permanece `rmi-wizard`) — verificar alterando para Auxílio Doença Decreto 6939/09 e confirmando o chrome/assistente

## 3. Espelho, build e smoke

- [x] 3.1 Espelhar `index.html` → `Tempo_Certo_Prototipo_Interativo_v8.html`, rodar `npm run build -w @tempo-certo/web` e verificar presença de `MODALITY_SCREENS` / `openModalityScreen` no dist
- [x] 3.2 Smoke: Histórico → Tempo → assistente tempo; Histórico → RMI → assistente RMI; Histórico → uma modalidade stub → mensagem de construção — verificar os três caminhos

## Workflow follow-up

- Archive após revisão; sync das specs principais.
- Próximas changes: portar telas stub uma a uma (começar por prioridades do usuário), sempre consultando `novo8190x - Copia`.
- Push só quando o usuário pedir.
