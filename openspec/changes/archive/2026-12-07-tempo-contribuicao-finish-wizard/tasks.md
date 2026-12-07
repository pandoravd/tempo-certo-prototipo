# Tasks

## 1. Modelo de dados e defaults

- [x] 1.1 Estender o item do protótipo (`blank` / casos existentes) com `client.sexo`, defaults de `tempoOptions` (tipo comum-transição, mínimos 30/25 e 35/30, preferência de concomitância, flags 85/95) e suporte a `cargo` + exposição nos `jobs`; verificar que um caso novo serializa esses campos no `localStorage`/export JSON
- [x] 1.2 Alinhar `ClientData`/`JobLink`/`CaseRecord` no `calculation-core` (e testes de `case`) se faltar algum campo do assistente; verificar que os testes de caso existentes passam e cobrem sexo/cargo/especial quando aplicável
- [x] 1.3 Atualizar `engine-bridge` para mapear exposição/`especial` e `cargo` dos jobs do protótipo para o motor; verificar com um item de exemplo que `toEngineCase` preserva os campos

## 2. Gatilho e casca do assistente

- [x] 2.1 Alterar `finish()` do Histórico para, se a modalidade tempo comum/especial estiver no caso, abrir o modal Tempo de Contribuição sem `runCalculation`; caso contrário manter o fluxo atual; verificar ambos os caminhos manualmente no protótipo
- [x] 2.2 Implementar `tempoWizard()` com título, navegação Fechar/Anterior/Próximo/Finalizar e estado `ui.tempoStep`; verificar que as etapas avançam/voltam e Fechar retorna ao workspace sem calcular

## 3. Etapas do assistente

- [x] 3.1 Etapa dados do segurado + **Carregar do histórico**; verificar que o botão copia os campos do `client` do caso para o formulário
- [x] 3.2 Etapa tipo de contagem (radios comum / especial 25-20-15 / LC 142); verificar seleção exclusiva e persistência ao mudar de etapa
- [x] 3.3 Etapa nascimento, requerimento, sexo e mínimos proporcional/integral com defaults; verificar exibição dos padrões e gravação em `client`/`tempoOptions`
- [x] 3.4 Etapa concomitância, ordem de exibição e fator 85/95 + Professor; verificar persistência das escolhas em `tempoOptions`
- [x] 3.5 Etapa lançamento de períodos (empresa, cargo, datas, fator, exposição, Incluir/Remover) sincronizada com `jobs`; verificar inclusão na planilha e pré-preenchimento a partir dos vínculos do Histórico

## 4. Conclusão e integração

- [x] 4.1 Em Finalizar do assistente: autosave, selecionar modalidade tempo, fechar modal, workspace e `runCalculation()`; verificar demonstrativo de tempo no workspace
- [x] 4.2 Garantir que Visualização Gráfica (se presente) seja stub com feedback (toast) sem quebrar o fluxo; verificar clique seguro
- [x] 4.3 Smoke manual: Novo cálculo → marcar só tempo → Finalizar Histórico → percorrer assistente → Finalizar → cálculo; e caminho sem modalidade tempo sem abrir o assistente

## Workflow follow-up

- Archive a change após a implementação e revisão do projeto.
- Considerar change futura de paridade do motor (LC 142, concomitância, 85/95, conversão especial).
