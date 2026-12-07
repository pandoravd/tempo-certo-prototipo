# Design

## Context

O protótipo web (`index.html`) concentra o wizard **Histórico — Novo cálculo** (4 etapas) e, em `finish()`, salva o caso, vai ao workspace e chama `runCalculation()` imediatamente. A modalidade `tempo-contribuicao` já existe no catálogo e no motor (`sumContributionTime`), mas o fluxo não replica o assistente Delphi **Tempo de Contribuição** das telas de referência. O modelo de caso no core já tem `client.sexo`, `JobLink.cargo` e `JobLink.especial`; a UI do Histórico ainda não expõe todos esses campos nem um bloco de opções da modalidade. Ver `proposal.md` para motivação.

## Goals / Non-Goals

**Goals:**
- Interceptar o Finalizar do Histórico quando `tempo-contribuicao` estiver entre as modalidades do caso e abrir um segundo modal multi-etapas alinhado às telas de referência.
- Persistir no item do caso (protótipo +, se necessário, `CaseRecord`) as opções e períodos coletados.
- Ao Finalizar do assistente, sincronizar dados com o caso, abrir workspace e executar o cálculo existente.
- Manter o fluxo atual do Histórico intacto quando a modalidade de tempo não estiver selecionada.

**Non-Goals:**
- Reimplementar a lógica completa Delphi (pedágio, duplicidade avançada, conversão especial automática, LC 142 no motor, fator 85/95 no demonstrativo).
- Wizard dedicado para outras modalidades.
- GUI desktop nativa separada (o front web continua a superfície única).

## Decisions

### 1. Segundo modal em etapas, não fundir no Histórico
- **Escolha:** Após `wizard-finish` do Histórico, se o caso incluir a modalidade de tempo, abrir `ui.modal = 'tempo-wizard'` com `ui.tempoStep` (0–4), em vez de enriquecer a etapa 4 do Histórico.
- **Por quê:** As telas de referência são um fluxo próprio com Finalizar próprio; o Histórico permanece genérico para todas as modalidades.
- **Alternativa:** Campos extras na etapa Cálculos — rejeitada por misturar escopos e poluir o Histórico.

### 2. Gatilho por presença da modalidade no caso
- **Escolha:** Abrir o assistente se `modalities` contiver o nome/id de tempo comum e especial (não só se for a `selected`).
- **Por quê:** O usuário marca a modalidade na etapa 4; o assistente é específico dela. Se várias modalidades estiverem marcadas, o assistente de tempo roda primeiro; as demais seguem o fluxo atual no workspace (seleção + Calcular).
- **Alternativa:** Só quando for a modalidade selecionada — possível, mas menos alinhado a “finalizei com essa modalidade marcada”.

### 3. Modelo de dados no item do protótipo
- **Escolha:** Adicionar `tempoOptions` (ou equivalente) no item:
  - `tipoContagem`: enum (`comum-transicao` | `especial-25` | `especial-20` | `especial-15` | `lc142-33-28` | `lc142-29-24` | `lc142-25-20`)
  - mínimos proporcional/integral homem/mulher
  - `concomitanciaPreferencia`, flags de exibição, `fator8595`, `professor`
  - Estender `client` na UI com campos já usados no Histórico + `sexo`
  - Em `jobs`: garantir `cargo` e flag de exposição (mapear para `especial` no bridge)
- **Por quê:** O core já prevê sexo/cargo/especial; o gap está na UI e no bloco de opções. Evita inventar IDs de modalidade novos.
- **Alternativa:** Tabela paralela de períodos só do assistente — rejeitada; deve sincronizar com `jobs` do caso para o motor atual.

### 4. Carregar do histórico e sincronização de períodos
- **Escolha:** Botão copia `client` do caso para os campos da etapa 0. Etapa de períodos edita a mesma lista `jobs` (pré-preenchida pelos vínculos do Histórico quando existirem).
- **Por quê:** Evita duas fontes de verdade e aproveita vínculos já lançados no Histórico.
- **Alternativa:** Períodos isolados até o Finalizar — aumenta risco de divergência.

### 5. Finalizar do assistente vs. do Histórico
- **Escolha:** Histórico Finalizar → abre assistente (sem `runCalculation`). Assistente Finalizar → `autosave`, fecha modal, workspace, `runCalculation` com a modalidade de tempo selecionada. Fechar no assistente → volta ao workspace sem forçar cálculo.
- **Por quê:** Espelha o Delphi (Finalizar do assistente só habilita ao concluir o fluxo) e evita calcular antes dos parâmetros.

### 6. Motor nesta change
- **Escolha:** Continuar chamando `tempo-contribuicao` via bridge; mapear exposição → `especial`/`factor` já suportados; persistir demais opções no caso para consumo futuro.
- **Por quê:** Entrega o UX pedido sem bloquear em paridade legal completa.
- **Alternativa:** Expandir o motor agora — fora do escopo acordado na proposal.

### 7. Implementação na UI monolítica
- **Escolha:** Funções `tempoWizard()`, estado em `ui`, handlers em `document` click/change, no mesmo `index.html` (e rebuild web se aplicável).
- **Por quê:** Padrão atual do protótipo; sem novo framework.

## Risks / Trade-offs

- **[Risco]** Opções avançadas (LC 142, 85/95, ordem de concomitância) ficam salvas mas não alteram o resultado do motor ainda → **Mitigação:** deixar claro no toast/UI que o cálculo usa a regra P0 atual; follow-up de motor.
- **[Risco]** Duas listas de vínculos (Histórico vs. assistente) confundem → **Mitigação:** mesma `jobs`; Carregar/pré-preencher a partir do Histórico.
- **[Risco]** Caso com várias modalidades: só o tempo abre assistente → **Mitigação:** documentar; usuário calcula as outras no workspace.
- **[Trade-off]** Visual “Delphi” vs. visual do protótipo web → preferir tokens já usados (laranja/cinza) mantendo a estrutura das telas de referência.

## Migration Plan

1. Itens antigos no `localStorage` sem `tempoOptions`/`sexo`: defaults na abertura do assistente (tipo comum-transição, mínimos 30/25 e 35/30, preferência especial, etc.).
2. Export JSON: incluir novos campos; import ignora desconhecidos com defaults.
3. Rollback: remover gatilho em `finish()` e o modal restaura o comportamento anterior.

## Open Questions

- Ordem quando o usuário marca tempo **e** outras modalidades no Histórico: assistente de tempo primeiro (assumido) vs. fila de assistentes por modalidade.
- Botão **Visualização Gráfica dos Períodos**: stub com toast nesta change ou omitir até haver componente gráfico.
