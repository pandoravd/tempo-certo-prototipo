# Proposal

## Why

No Delphi Tempo Certo (`novo8190x - Copia`, `Unit1.doiscliques` / `tipoapo` 0–16), **cada modalidade abre um formulário próprio**. No protótipo web, só Tempo e RMI Lei 9.876 têm assistente; o restante cai no workspace genérico. Sem um roteamento espelhando o Delphi, o usuário não consegue “seguir uma coisa cada” como no original.

## What Changes

- Introduzir um **mapa modalidade → tela** alinhado ao Delphi (`Fcontagem`, `Form6`/`simulacao`, `Formconc`, `FIRM`, `Ftabela`, …).
- Ao **Finalizar** o Histórico (e ao reabrir a modalidade no workspace), abrir a tela/assistente correspondente à modalidade selecionada — não um fluxo único genérico.
- **Prioridade desta change:** (1) registrar o mapa completo; (2) manter/ajustar Tempo → assistente tempo e RMI Lei 9.876 → assistente RMI (com espécie, ex. Auxílio Doença Decreto 6939/09, **dentro** desse assistente, como no Delphi); (3) demais modalidades abrem **stub/placeholder** nomeado (toast ou modal “tela Delphi X em construção”) em vez de calcular genérico sem aviso.
- Documentar que **espécie** (ComboBox do RMI) não troca de form no Delphi — só ajusta labels/defaults/cálculo dentro do mesmo form (`especiex` / `ComboBox2` em `simulacao`/`simnova`).
- Fora de escopo nesta change: reimplementar o motor e todas as telas Delphi completas (concomitantes, ORTN, diferenças, EC 103, etc.); apenas o **roteamento** e placeholders.

## Capabilities

### New Capabilities
- `modality-screen-routing`: roteamento canônico de cada modalidade do catálogo para a tela/assistente do produto (espelho do `doiscliques` Delphi), incluindo abertura após Finalizar o Histórico e stubs para telas ainda não portadas.

### Modified Capabilities
- `modality-catalog`: cada modalidade do catálogo passa a declarar o identificador de tela de destino (ou equivalente) usado pelo roteamento.
- `case-workspace`: ao finalizar o Histórico com uma modalidade selecionada, o sistema SHALL abrir a tela roteada para essa modalidade (assistente real ou stub), em vez de apenas cair no cálculo genérico sem destino.

## Impact

- Protótipo: `index.html` / `Tempo_Certo_Prototipo_Interativo_v8.html` (`finish()`, mapa de rotas, stubs).
- Specs: nova `modality-screen-routing`; deltas em `modality-catalog` e `case-workspace`.
- Referência Delphi: `novo8190x - Copia/Unit1.pas`, `Uhistorico.pas` (`tipoapo`), forms listados no mapa.
- Build: `npm run build -w @tempo-certo/web`.
