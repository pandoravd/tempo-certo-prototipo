# Tasks

## 1. Ocultar metadados de motor/tabelas na UI

- [x] 1.1 Em `documentPreview` (`index.html`), remover a nota `Motor … · tabelas …` do ramo de tempo e a linha equivalente no bloco de resultado de salários/RMI; verificar visualmente (ou via grep) que o demonstrativo pós-cálculo não contém `tables-sample` nem `Motor ${…}`
- [x] 1.2 Em `tableDock`, remover o `dock-note` “Resumo gerado pelo motor integrado (<versão>)”; verificar que o painel de resumo mostra só os totais, sem eco de versão
- [x] 1.3 Espelhar 1.1–1.2 em `Tempo_Certo_Prototipo_Interativo_v8.html` e confirmar que o AVISO jurídico genérico permanece

## 2. Atalho de edição no cabeçalho do demonstrativo

- [x] 2.1 Marcar a área `.doc-details` (dados do segurado) com ação `edit-wizard` (e cursor/indicador de clicável se necessário) em `index.html`; verificar que um clique abre o Histórico
- [x] 2.2 Garantir que duplo clique na mesma área também abre o Histórico sem efeito colateral ruim (modal já aberto idempotente); verificar com clique e com duplo clique
- [x] 2.3 Espelhar 2.1–2.2 em `Tempo_Certo_Prototipo_Interativo_v8.html`

## 3. Build e checagem integrada

- [x] 3.1 Rodar `npm run build -w @tempo-certo/web` e confirmar que `apps/web/dist` reflete as mudanças
- [x] 3.2 Abrir um caso calculado no workspace e confirmar: sem texto `Motor … · tabelas …` / “Resumo gerado pelo motor integrado”; clique/duplo clique no cabeçalho abre o Histórico; totais do demonstrativo intactos

## Workflow follow-up

- Arquivar o change após revisão e apply concluídos.
- Sincronizar o delta de `case-workspace` para a spec principal no archive.
