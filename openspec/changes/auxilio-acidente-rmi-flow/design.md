# Design

## Context

See `proposal.md` — Why. O `rmiWizard` em `index.html` usa a lista fixa `['Dados','Espécie','§ 10','Opções','Sobrevida','Tempos','Arred.','Salários']` e índices de etapa. A espécie já fica em `rmiOptions.especie`, o título externo já lê esse valor e `Auxílio Acidente` já existe em `RMI_ESPECIES`. O stepper, o chrome e o cartão da Lei 9.876 já estão no assistente. O tema atual do protótipo é branco e laranja, com variante escura; as capturas de referência usam cabeçalho teal da Lei 9.876.

## Goals / Non-Goals

**Goals:**
- Derivar a sequência de etapas a partir da espécie salva, sem segundo assistente.
- Manter os mesmos campos e handlers; mudar quais etapas entram na navegação do Auxílio Acidente.
- Deixar a escolha de espécie alcançável para entrar e sair desse fluxo.

**Non-Goals:**
- Motor de cálculo específico do Auxílio Acidente.
- Trocar o tema atual pelo visual escuro das capturas de referência.
- Reproduzir o empilhamento em rolagem única das capturas; o assistente continua por etapas, com a prévia da próxima quando já existir.

## Decisions

1. **Sequência por espécie, mesmos corpos de etapa**  
   - *Rationale:* os campos das capturas já existem nas etapas atuais. O Auxílio Acidente omite Espécie/sexo e art. 29 § 10 na navegação principal.  
   - *Alternativa:* duplicar o assistente — rejeitada, porque a espécie permanece na mesma tela RMI.

2. **Índice de etapa relativo à sequência ativa**  
   - *Rationale:* Próximo, Voltar, Finalizar e a validação do tempo de contribuição atual hoje dependem de índices fixos (`step===7`, `step===5`). A sequência ativa define o corpo exibido e qual etapa é a última.  
   - *Alternativa:* manter índices fixos e só esconder o stepper — rejeitada, porque Próximo ainda passaria pelas etapas omitidas.

3. **Escolha de espécie**  
   - *Rationale:* o fluxo padrão continua com a etapa Espécie, de onde se escolhe Auxílio Acidente. No fluxo Auxílio Acidente, a mesma lista fica disponível sem reintroduzir art. 29 § 10, para permitir a volta a outra espécie. Ao mudar a espécie, o passo atual é reposicionado numa etapa válida da nova sequência.  
   - *Alternativa:* esconder a escolha depois de entrar no Auxílio Acidente — rejeitada, porque o usuário ficaria preso nessa espécie.

4. **Tempos do Auxílio Acidente**  
   - *Rationale:* a captura mostra contribuição atual, desconsiderar carência e pedágio. Os campos Lei 9.876/99 e EC nº 20 já existem na mesma etapa e podem continuar abaixo, pois a captura não os contradiz e outras espécies ainda os usam.  
   - *Alternativa:* remover esses campos só no Auxílio Acidente — adiada; não é necessária para seguir a sequência das capturas.

5. **Espelho e default**  
   - Espelhar `index.html` em `Tempo_Certo_Prototipo_Interativo_v8.html`. Não alterar o default de espécie.

## Risks / Trade-offs

- [Índice salvo de uma sequência apontar para outra etapa após troca de espécie] → ao mudar a espécie, posicionar o assistente numa etapa equivalente ou na etapa de dados.  
- [Casos já salvos com Auxílio Acidente] → a sequência passa a seguir a espécie persistida na próxima abertura.  
- [Etapa de tempos mais longa que a captura] → manter os campos adicionais abaixo do pedágio e preservar a obrigatoriedade da contribuição atual.

## Migration Plan

1. Ajustar a navegação do `rmiWizard` conforme a espécie.  
2. Espelhar o HTML e rodar `npm run build -w @tempo-certo/web`.  
3. Conferir Auxílio Acidente até Finalizar e conferir que um caso novo ainda abre em Auxílio Doença (regra Decreto 6939/09) com as 8 etapas.  
4. Rollback: reverter os dois HTML; a espécie salva continua válida.

## Open Questions

- Nenhum que altere a sequência ou o recorte desta mudança.
