# Tasks

## 1. Modelo e ordem das etapas

- [x] 1.1 Estender `defaultRmiOptions` / `ensureRmiDefaults` com art. 29 § 10, arredondamentos e melhor PBC; verificar que casos antigos ganham defaults sem quebrar
- [x] 1.2 Reordenar `rmiWizard` para 8 etapas (Dados → Espécie → §10 → Opções → Sobrevida → Tempos → Arredondamentos → Salários) e ajustar `rmi-next`/`rmi-prev`/`rmi-step`/Finalizar; verificar navegação Próximo/Voltar na ordem

## 2. Telas novas e salários

- [x] 2.1 Implementar etapa art. 29 § 10 com o checkbox da média dos 12; verificar persistência ao voltar
- [x] 2.2 Implementar etapa de arredondamentos (80% a partir de N contribuições, índice 4 dígitos, melhor PBC + meses); verificar persistência
- [x] 2.3 Implementar etapa de salários com grade + Repetir salário / teto / SM / Transferir do histórico e Finalizar; verificar cada ação e conclusão do assistente

## 3. Espelho, core e checagem

- [x] 3.1 Espelhar mudanças em `Tempo_Certo_Prototipo_Interativo_v8.html` e, se o tipo existir, alinhar `packages/calculation-core/src/case.ts`; verificar grep/paridade
- [x] 3.2 Rodar `npm run build -w @tempo-certo/web` e percorrer o fluxo Histórico (modalidade RMI) → assistente até Finalizar com espécie Auxílio Doença; verificar as 8 telas e totais no workspace

## Workflow follow-up

- Arquivar `rmi-lei-9876-finish-wizard` (se ainda ativa) e depois este change, sincronizando specs.
- Change futura: motor consumindo art. 29 § 10 / espécie Auxílio Doença.
