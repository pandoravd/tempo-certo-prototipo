# Design

## Context

O protótipo já tem assistente **Tempo de Contribuição** (`ui.modal='tempo-wizard'`) disparado em `finish()` quando `TYPES[0]` está no caso. A modalidade RMI Lei 9.876 é `TYPES[1]` / id `rmi-lei-9876`; o motor `computeRmi` exige salários e ainda não consome espécie/alíquota/tempos do assistente Delphi. Ver `proposal.md` para motivação e specs para o contrato observável.

## Goals / Non-Goals

**Goals:**
- Reutilizar o padrão do assistente de tempo (modal multi-etapas, defaults, snapshot “Carregar do histórico”, persistência no item).
- Encadear RMI após tempo quando ambos estiverem selecionados.
- Persistir `rmiOptions` no caso/export JSON; mapear o que for trivial ao client (sexo, nascimento) e deixar o restante pronto para o motor.

**Non-Goals:**
- Reimplementar o motor Delphi por espécie nesta change.
- Wizard da modalidade concomitantes.
- Implementar conversão de moedas / índices personalizados de verdade (apenas stubs).

## Decisions

### 1. Segundo modal `rmi-wizard`, espelhando `tempo-wizard`
- **Escolha:** `ui.modal='rmi-wizard'` + `ui.rmiStep` (0–4) + `rmiWizard()`.
- **Por quê:** Mesmo padrão já validado; Histórico permanece genérico.
- **Alternativa:** Fundir no Histórico — rejeitada.

### 2. Ordem de abertura
- **Escolha:** `finish()`: se tempo → abre tempo; senão se RMI → abre RMI; senão fluxo atual. `finishTempoWizard()`: se RMI no caso → `openRmiWizard()`; senão calcula tempo.
- **Por quê:** Evita dois modais ao mesmo tempo e preserva o comportamento atual de tempo.
- **Alternativa:** Fila genérica de assistentes — possível depois; agora só tempo→RMI.

### 3. Modelo `rmiOptions`
- **Escolha:** Objeto no item com defaults, por exemplo:
  - `especie`, `filiadoRgps1999`, `dataFinalCalculo`, `aliquota` (`0,31`), `aplicarFator8595`
  - salários pré-07/94: flags + `dataInicialCalculo` (`1994-07-01`)
  - `tabelaSobrevida` (`ambos`|`homens`), flags `naoAplicar*`
  - tempos YMD: `contribuicaoAtual`, `pedagio`, `lei9876`, `ec20` + `desconsiderarCarencia`, `desconsiderarIdadeMinima`
  - `fieldInclude`: mapa campo→boolean (checkboxes da etapa 0)
- **Por quê:** Isola parâmetros RMI de `tempoOptions`; export já serializa o item inteiro.

### 4. Lista de espécies
- **Escolha:** Constante `RMI_ESPECIES` no protótipo com as opções dos prints (auxílios, invalidez, idade, tempo, professor, especial, pensão, LC 142 faixas, auxílio-reclusão).
- **Por quê:** UI precisa da lista completa agora; o motor pode ignorar `especie` até a paridade.

### 5. Validação da etapa de tempos
- **Escolha:** Bloquear avanço/conclusão se contribuição atual (anos+meses+dias) estiver toda vazia/zero.
- **Por quê:** Spec exige preenchimento obrigatório; demais tempos opcionais.

### 6. Motor nesta change
- **Escolha:** Continuar `runModality('rmi-lei-9876')` com salários; sincronizar `client.sexo`/`nascimento` a partir do assistente; persistir o resto sem alterar `computeRmi` além do necessário.
- **Por quê:** Entrega UX sem bloquear em regras legais por espécie.

### 7. Superfície de código
- **Escolha:** Editar `index.html` e espelhar em `Tempo_Certo_Prototipo_Interativo_v8.html`; estender `case.ts` com `rmiOptions` opcional + testes; rebuild web.
- **Por quê:** Build Pages usa o HTML raiz/protótipo.

## Risks / Trade-offs

- **[Risco]** Espécie/opções não mudam o resultado do motor ainda → **Mitigação:** toast/hint de regra P0; follow-up de motor.
- **[Risco]** Encadeamento tempo→RMI calcula só RMI no final → **Mitigação:** ao abrir RMI após tempo, opcionalmente já ter rodado tempo no `finishTempoWizard` antes de abrir RMI, ou calcular ambos ao concluir RMI; **decisão:** ao encadear, executar `runCalculation` do tempo antes de abrir RMI (selecionando a modalidade tempo), depois ao concluir RMI calcular RMI — assim ambos ficam com resultado.
- **[Trade-off]** Aba “Opções e Simulações futuras” vazia/stub vs. inventar campos → stub com mensagem.

## Migration Plan

1. Itens antigos sem `rmiOptions`: `ensureRmiDefaults` na abertura.
2. Export/import JSON inclui o bloco novo.
3. Rollback: remover gatilhos RMI e modal restaura o fluxo anterior.

## Open Questions

- Conteúdo exato da aba “Opções e Simulações futuras” (stub nesta change).
- Se a última faixa LC 142 25/20 e “Auxílio Reclusão” devem aparecer sempre — assumido sim, conforme prints.
