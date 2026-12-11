# Design

## Context

See `proposal.md` — Why. O protótipo já tem `rmiWizard()` em `index.html` / v8 com 5 etapas (`Dados`, `Espécie`, `Opções`, `Sobrevida`, `Tempos`) e `rmiOptions` em `defaultRmiOptions()`. Faltam etapas e campos Delphi: art. 29 § 10, arredondamentos/melhor PBC e grade de salários com Repetir/Transferir. A change `rmi-lei-9876-finish-wizard` permanece unarchived com a casca base.

## Goals / Non-Goals

**Goals:**
- Expandir `rmiStep` para 8 etapas na ordem especificada.
- Persistir novas flags/campos em `rmiOptions` (+ espelho em `case.ts` se o tipo do core já espelhar opções RMI).
- Implementar ações de salários no assistente reutilizando a lista `it.salaries` do caso.
- Espelhar em v8 e rebuild do dist.

**Non-Goals:**
- Paridade do motor `computeRmi` para Auxílio Doença / art. 29 § 10.
- Conteúdo real da aba “Opções e Simulações futuras”.
- Arquivar automaticamente a change anterior (pode ser follow-up).

## Decisions

1. **Reordenar e inserir etapas no mesmo modal**  
   Manter `ui.modal='rmi-wizard'` e ampliar `rmiStep` 0…7 (Dados, Espécie, §10, Opções, Sobrevida, Tempos, Arredondamentos, Salários).  
   *Alternativa:* modais separados — rejeitada; Delphi é um fluxo contínuo.

2. **Espécie Auxílio Doença**  
   Já está em `RMI_ESPECIES`; não criar modalidade nova. Opcionalmente sugerir default `Auxílio Doença` só quando o usuário entrar pelo fluxo anunciado — sem forçar se já houver `especie` salva.

3. **Art. 29 § 10**  
   Flag booleana em `rmiOptions` (ex.: `naoExcederMedia12`). Etapa dedicada entre Espécie e Opções.

4. **Arredondamentos / melhor PBC**  
   Campos em `rmiOptions` alinhados à tela: limiar de contribuições da regra 80%, flag índice 4 dígitos, flag calcular melhor PBC, meses de demonstração. Sem efeito no motor nesta change.

5. **Salários no assistente**  
   Editar `it.salaries` in-place.  
   - **Repetir salário:** propaga o valor da competência selecionada para as seguintes.  
   - **Repetir teto / SM:** preenche com placeholder/teto ou salário mínimo de referência do protótipo (tabela sample ou valor fixo documentado se teto oficial indisponível).  
   - **Transferir do histórico:** copia/sincroniza a partir dos salários já no caso (no-op se a grade já for a mesma fonte) ou reabre snapshot do Histórico.  
   *Alternativa:* só linkar para o Histórico — rejeitada; a tela Delphi exige as ações no assistente.

6. **Finalizar**  
   Continua em `finishRmiWizard()` na última etapa; validação de contribuição atual permanece obrigatória.

## Risks / Trade-offs

- [Duas changes OpenSpec na mesma capability] → Mitigation: ao arquivar, sync inteligente; preferir arquivar `rmi-lei-9876-finish-wizard` antes ou mesclar requisitos.
- [Repetir teto/SM sem tabela oficial] → Mitigation: usar referência sample e toast avisando protótipo.
- [Grade grande de competências] → Mitigation: scroll vertical; gerar competências a partir de data inicial 07/1994 até data final quando a lista estiver vazia.

## Migration Plan

- Defaults novos em `ensureRmiDefaults` / `defaultRmiOptions` para casos antigos.
- Rollback: reverter etapas extras e campos; dados extras em JSON são ignoráveis.

## Open Questions

- Nenhuma que altere o breakdown: pedágio e tempos extras (Lei 9.876/EC 20) permanecem na etapa de Tempos, como já no protótipo.
