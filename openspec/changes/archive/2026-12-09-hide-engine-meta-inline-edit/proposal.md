# Proposal

## Why

Após importar e concluir o cálculo, o demonstrativo ainda exibe metadados internos do motor (`Motor 0.2.0 · tabelas tables-sample-v1`), o que parece “imagem/texto de amostra” e não deveria aparecer no resultado final. Além disso, na tela do workspace o usuário precisa de um atalho óbvio (clique ou duplo clique na área de cabeçalho do demonstrativo) para voltar a editar o cálculo, sem depender só dos menus.

## What Changes

- Remover (ou deixar de renderizar) a linha de metadados de motor/tabelas no demonstrativo quando o cálculo já foi concluído — em especial o texto no formato `Motor <versão> · tabelas <id>`.
- Ocultar o eco equivalente no painel de resumo inferior (ex.: “Resumo gerado pelo motor integrado (0.2.0)”), para o resultado final não parecer build de amostra.
- Manter o aviso jurídico genérico de evolução do motor (se já existir), pois não é o texto de versão/tabela reclamado.
- Permitir editar o cálculo a partir da área de cabeçalho do demonstrativo (dados do segurado: Nome, Complemento, Nº do Benefício etc.): clique simples **ou** duplo clique abre o fluxo de edição já existente (Histórico / assistente), sem inventar um editor paralelo.
- Sem alterar regras do motor, IDs de tabelas de referência ou o modelo persistido do caso — apenas apresentação e atalho de UI.

## Capabilities

### New Capabilities
- (nenhuma)

### Modified Capabilities
- `case-workspace`: exigir que o demonstrativo pós-cálculo não mostre metadados internos de motor/tabelas; e que a área de cabeçalho do demonstrativo permita reabrir a edição do cálculo via clique ou duplo clique.

## Impact

- UI: `index.html` e espelho `Tempo_Certo_Prototipo_Interativo_v8.html` (`documentPreview`, `tableDock`, handlers de clique no workspace); rebuild de `apps/web/dist` via `npm run build -w @tempo-certo/web`.
- Specs: delta em `case-workspace`.
- Sem mudanças em `calculation-core`, `reference-tables` ou assistentes além do atalho de abertura do fluxo já existente.
