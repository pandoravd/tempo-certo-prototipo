# Tasks

## 1. Modelo de dados

- [x] 1.1 Adicionar `defaultRmiOptions` / `ensureRmiDefaults` no protótipo (`blank`, itens existentes, import JSON) com espécie padrão, alíquota 0,31, data inicial 01/07/1994, sobrevida ambos, `fieldInclude` e tempos YMD; verificar que um caso novo serializa `rmiOptions` no export
- [x] 1.2 Estender `CaseRecord` no `calculation-core` com `rmiOptions` opcional + defaults no import; verificar testes de caso (round-trip incluindo `rmiOptions`)

## 2. Gatilho e casca do assistente

- [x] 2.1 Atualizar `finish()` para abrir o assistente RMI quando a modalidade Lei 9.876 estiver no caso e o assistente de tempo não for aberto; verificar caminho só-RMI e caminho sem RMI
- [x] 2.2 Atualizar `finishTempoWizard()` para, se RMI estiver no caso, calcular tempo e em seguida abrir o assistente RMI; verificar encadeamento tempo→RMI
- [x] 2.3 Implementar `rmiWizard()` com título, Voltar/Próximo/conclusão e `ui.rmiStep`; verificar navegação entre etapas e fechamento sem forçar cálculo RMI

## 3. Etapas do assistente

- [x] 3.1 Etapa dados com checkboxes por campo, Ajuda e Carregar do histórico; verificar preenchimento a partir do snapshot do caso
- [x] 3.2 Etapa espécie (lista completa dos prints), sexo e filiado RGPS 29/11/1999; verificar persistência em `rmiOptions`
- [x] 3.3 Etapa opções de cálculo (datas, alíquota, 85/95, salários pré-07/94, stubs laterais) + aba futuras stub; verificar defaults 0,31 e 01/07/1994
- [x] 3.4 Etapa sobrevida e preenchimentos opcionais; verificar padrão “ambos os sexos”
- [x] 3.5 Etapa tempos (atual obrigatório, pedágio, Lei 9.876/99, EC 20); verificar bloqueio sem contribuição atual e gravação dos YMD

## 4. Conclusão e integração

- [x] 4.1 Ao concluir o assistente: autosave, selecionar modalidade RMI, workspace e `runCalculation()`; verificar demonstrativo/toast de RMI com salários
- [x] 4.2 Espelhar alterações em `Tempo_Certo_Prototipo_Interativo_v8.html` e rebuild web; verificar build ok
- [x] 4.3 Smoke: só RMI abre assistente RMI; só tempo não abre RMI; tempo+RMI encadeia; Finalizar Histórico sem essas modalidades mantém fluxo atual

## Workflow follow-up

- Archive a change após implementação e revisão.
- Change futura: motor RMI consumindo espécie, alíquota, tempos e regras opcionais.
