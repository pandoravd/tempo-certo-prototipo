# Design

## Context

See `proposal.md` — Why. Hoje `documentPreview` em `index.html` / `Tempo_Certo_Prototipo_Interativo_v8.html` monta, após o TOTAL do tempo, um `.document-note` com `Motor ${calc.engineVersion} · tabelas ${calc.tablesVersionId}`; o ramo de salários/RMI e `tableDock` repetem eco semelhante. Os dados do segurado no cabeçalho (`.doc-details`) são só leitura; a edição do caso já existe via ação `edit-wizard` (Histórico) e assistentes.

## Goals / Non-Goals

**Goals:**
- Parar de renderizar metadados de motor/tabelas na superfície de resultado do workspace.
- Expor atalho de edição no cabeçalho do demonstrativo (clique ou duplo clique → mesmo fluxo do Histórico).
- Espelhar a mudança nos dois HTML canônicos e no dist web via build.

**Non-Goals:**
- Remover `engineVersion` / `tablesVersionId` do resultado do motor ou das persistências.
- Trocar tabelas de amostra (`tables-sample-v1`) por produção.
- Novo editor inline de campos do segurado no papel; modo `contenteditable` (`toggle-text-editor`) permanece separado.
- Remover o aviso jurídico genérico de evolução do motor.

## Decisions

1. **Ocultar na UI, não no motor**  
   Continuar gravando versão/tabelas no objeto de resultado; apenas omitir a interpolação no HTML do demonstrativo e do dock.  
   *Alternativa considerada:* filtrar no `calculation-core` — rejeitada; o motor precisa continuar auditável em testes/debug.

2. **Atalho = `edit-wizard`**  
   Clique e duplo clique em `.doc-details` (área circundada / dados do segurado) disparam a mesma ação de Histórico já usada no menu/Ações.  
   *Alternativa considerada:* ativar `editMode` contenteditable — rejeitada; o pedido é editar o cálculo (dados), não formatar o relatório.

3. **Clique e duplo clique**  
   Ambos abrem o Histórico. Em prática, um único handler de `click` (ou `dblclick` + `click` com debounce curto) evita comportamento morto se o usuário só der um clique. Preferência: tratar `click` e `dblclick` no alvo marcado (`data-action="edit-wizard"` no wrapper de `.doc-details`), aceitando que o duplo clique possa disparar o fluxo duas vezes só se o modal já estiver aberto — o handler existente deve ser idempotente ou fechar/reabrir de forma segura.  
   *Alternativa:* só duplo clique — rejeitada; o usuário pediu clique ou dois cliques.

4. **Escopo de ocultação**  
   Remover a nota de motor/tabelas no tempo, a linha equivalente no bloco de resultado de salários/RMI e o `dock-note` de versão no resumo. Manter o AVISO jurídico final.

## Risks / Trade-offs

- [Duplo clique dispara dois opens] → Mitigation: se `ui.modal` já for o Histórico, ignorar; ou usar só `dblclick` além de `click` com flag/`setTimeout` padrão (~250 ms) se necessário na implementação.
- [Usuário ainda vê versão em toast/status] → Mitigation: fora do escopo deste change; statusbar pode continuar genérica (“Motor integrado • resultado disponível”).
- [Dessincronia index vs v8 vs dist] → Mitigation: espelhar os dois HTML e rodar o build do workspace web.

## Migration Plan

- Alteração só de apresentação/UI; sem migração de dados.
- Rollback: restaurar as strings de metadados e remover o `data-action` do cabeçalho.

## Open Questions

- Nenhuma que altere specs ou o breakdown de tarefas.
