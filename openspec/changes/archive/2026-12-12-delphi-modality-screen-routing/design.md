# Design

## Context

See `proposal.md` — Why. Fonte Delphi em `novo8190x - Copia/Unit1.pas` (`doiscliques`) e `Uhistorico.tipoapo`. No protótipo, `finish()` hoje só trata Tempo e RMI; demais modalidades vão direto ao workspace/`runCalculation()`.

## Goals / Non-Goals

**Goals:**
- Tabela única `MODALITY_SCREENS` (tipoapo / nome / screenId / delphiForm / status: `ready`|`stub`).
- `finish()` e reabertura pela modalidade no workspace usam essa tabela.
- Ready: `tempo-wizard`, `rmi-wizard`. Stub: toast/modal com nome Delphi.
- Espécie continua só no `rmi-wizard` (sem novo form).

**Non-Goals:**
- Portar UI/motor de Formconc, FIRM, Ftabela, Formnova, etc. nesta change.
- Alterar regras de cálculo por espécie além do já existente no assistente RMI.

## Decisions

1. **Mapa explícito no protótipo (`index.html`), não só no calculation-core**  
   - *Rationale:* o SPA já é a fonte do fluxo; o core pode receber o mapa depois.  
   - *Alternativa:* só TypeScript no pacote — adiado até haver consumidores fora do HTML.

2. **Espelho do `doiscliques` (mapa canônico desta change)**  

| tipoapo | screenId | Delphi | status |
|--------:|----------|--------|--------|
| 0 | `tempo-wizard` | Fcontagem | ready |
| 1 | `rmi-wizard` | Form6/simulacao | ready |
| 2 | `rmi-concomitantes` | Formconc | stub |
| 3 | `rmi-ortn` | FIRM | stub |
| 4 | `diff-rmi` | Ftabela | stub |
| 5 | `diff-sb` | Ftabela2 | stub |
| 6 | `sim-salario-beneficio` | Fdeflacao | stub |
| 7 | `melhor-beneficio-tempo` | FmRMI | stub |
| 8 | `melhor-beneficio-idade` | FmRMIind | stub |
| 9 | `melhor-beneficio-especial` | FmRMIesp | stub |
| 10 | `diff-sm` | Ftabelasm | stub |
| 11 | `legacy` | Form_rev / etc. | stub |
| 12 | `diff-art45` | Ftabela25 | stub |
| 13 | `contrib-atraso` | FCatrasados | stub |
| 14 | `beneficio-ec103` | Formnova | stub |
| 15 | `tempo-ec103` | Fcontagemnova | stub |
| 16 | `pensao-acumulacao` | Facumulacao | stub |

3. **`openModalityScreen(screenId)` centraliza abertura**  
   - ready → `openTempoWizard` / `openRmiWizard`; stub → toast + opcional `ui.modal='modality-stub'`.  
   - *Alternativa:* `if` gigante em `finish()` — rejeitada; o mapa deve crescer sem espalhar branches.

4. **Alinhar `TYPES[]` do protótipo aos índices tipoapo** onde já houver paridade; se o texto divergir ligeiramente, casar por índice estável + comentário Delphi.

5. **Espécie (Auxílio Doença Decreto 6939/09)**  
   - Permanece em `rmiOptions.especie` no `rmi-wizard` (Form6). EC 103 (`Formnova`) fica stub até change futura.

## Risks / Trade-offs

- [Nomes `TYPES` ≠ captions Delphi] → mapear por índice tipoapo + teste de smoke nas duas ready.  
- [Usuário espera tela completa no stub] → mensagem clara “em construção” + nome Delphi.  
- [Pastas Delphi grandes no repo] → não commitá-las nesta change; só referência local.

## Migration Plan

1. Adicionar mapa + `openModalityScreen` em `index.html`.  
2. Trocar `finish()` (e clique de modalidade no workspace, se houver) para usar o mapa.  
3. Espelhar v8 + build + smoke Tempo/RMI + uma modalidade stub.  
4. Rollback: restaurar `finish()` anterior; mapa removido não afeta dados do caso.

## Open Questions

- Nenhuma que bloqueie tasks; detalhe visual do modal stub pode seguir o padrão `simpleModal` existente.
