# Design

## Context

See `proposal.md` — Why. O protótipo já tem `rmiWizard` com 8 etapas e `rmiOptions` em `index.html` (espelhado em `Tempo_Certo_Prototipo_Interativo_v8.html`). A espécie padrão atual é `RMI_ESPECIES[6]` (Aposentadoria por Tempo de Contribuição). O título do modal é só o da Lei 9.876; não há chrome externo com o nome da espécie nem cartão teal no estilo Delphi das capturas de Auxílio Doença (Decreto 6939/09).

## Goals / Non-Goals

**Goals:**
- Reestruturar o markup/CSS do `rmiWizard` para chrome da espécie + cartão teal Lei 9.876.
- Trocar o default de `especie` para `Auxílio Doença (regra Decreto 6939/09)` sem apagar escolha já salva.
- Manter handlers e modelo `rmiOptions` existentes; só ajustar apresentação e default.

**Non-Goals:**
- Novo motor ou regras de cálculo do Decreto 6939/09.
- Implementar **+ Add** com múltiplas espécies reais.
- Substituir o stepper por scroll vertical obrigatório estilo Delphi (opcional: “peek” da próxima etapa no CSS).

## Decisions

1. **Manter wizard por etapas (stepper), não scroll único Delphi**  
   - *Rationale:* o protótipo já valida avanço (ex.: contribuição atual) por `rmiStep`; reescrever em scroll único aumenta risco sem ganho de dados.  
   - *Alternativa:* uma página com vários cartões empilhados — rejeitada por agora; o peek CSS pode sugerir a próxima etapa.

2. **Chrome = `rmiOptions.especie`; cartão interno = título fixo Lei 9.876**  
   - *Rationale:* as capturas mostram exatamente essa hierarquia.  
   - *Alternativa:* título único misturando espécie + lei — rejeitada por divergir das telas.

3. **Default `especie` = `RMI_ESPECIES` entry “Auxílio Doença (regra Decreto 6939/09)”**  
   - *Rationale:* fluxo pedido pelo usuário; já está na lista.  
   - *Alternativa:* default vazio forçando escolha — rejeitada; as telas já abrem com essa espécie.

4. **`+ Add` = toast/stub**  
   - *Rationale:* fora de escopo criar multi-espécie; botão existe só para fidelidade visual.

5. **CSS dedicado (`.rmi-chrome`, `.rmi-card`, cabeçalho teal ~`#469EB4`)** no mesmo `index.html`, sem novo framework.

## Risks / Trade-offs

- [Casos antigos no localStorage com outra espécie] → `ensureRmiDefaults` só preenche se `especie` estiver vazia/ausente; não sobrescreve.  
- [Chrome + stepper deixam o modal alto em mobile] → reutilizar media queries do `.rmi-modal`; stepper compacto já existente.  
- [Fidelidade visual parcial vs Delphi] → priorizar hierarquia título/cartão/campos; tipografia Windows clássica não é obrigatória.

## Migration Plan

1. Alterar UI/default em `index.html` e espelhar no v8.  
2. Ajustar `case.ts` se houver default tipado de espécie.  
3. `npm run build -w @tempo-certo/web` e smoke do fluxo Histórico → RMI.  
4. Rollback: reverter os dois HTML (+ case.ts se tocado); dados do caso permanecem válidos.

## Open Questions

- Nenhum que altere specs ou a abordagem acima; detalhes de ícones Ajuda/`?` podem seguir o padrão já usado no protótipo.
