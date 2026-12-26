# ResolvIA para Home Assistant

![ResolvIA](resolvia/logo.png)

Um App do Home Assistant que mostra suas **listas de tarefas nativas** (`todo.*`) num visual mais caprichado. As tarefas **voltam sozinhas** depois de feitas, avisam no **celular** o que vence hoje, valem **pontos** para quem concluir e ficam ligadas aos **cômodos e equipamentos** da casa. A IA **lê itens de mensagens, fotos e fala**.

<p align="center">
  <img src="docs/agora.png" width="19%" alt="Agora: o que está atrasado, o que vence hoje e por onde começar">
  <img src="docs/inicio.png" width="19%" alt="Catálogo: a busca e as listas">
  <img src="docs/lista.png" width="19%" alt="Lista aberta com cômodos, equipamentos, prazos, repetição e pontos">
  <img src="docs/item.png" width="19%" alt="Editar item: cômodo, equipamento e quem faz">
  <img src="docs/importar.png" width="19%" alt="Itens lidos pela IA, cada um com a sua lista, cômodo e equipamento">
</p>

[![Adicionar o repositório ao Home Assistant](https://my.home-assistant.io/badges/supervisor_add_addon_repository.svg)](https://my.home-assistant.io/redirect/supervisor_add_addon_repository/?repository_url=https%3A%2F%2Fgithub.com%2Fdiegozapella63%2Fresolvia-ha)

## Instalação

Precisa do Home Assistant 2025.8 ou mais novo.

1. Toque no botão acima. Se preferir, no Home Assistant abra **Configurações → Aplicativos → Loja de aplicativos**, toque no menu **⋮ → Repositórios** e cole:
   ```
   https://github.com/diegozapella63/resolvia-ha
   ```
2. Procure **ResolvIA** na loja, toque em **Instalar** e depois em **Iniciar**.
3. Ative **Mostrar na barra lateral**.

O Home Assistant baixa o app já montado.

## O que tem

- **Catálogo**: as listas, as com mais itens pendentes primeiro, **agrupadas por pessoa** (De quem é) ou **por onde vêm** (De onde vem): "Notas e Rotinas do Alexa To-do list" vira **To-do list** no grupo *Notas e Rotinas do Alexa*. As desligadas ficam em **Mais › Listas**, no cartão **Inativas**.
- **Lista aberta**: concluir com **Desfazer**, arrastar para reordenar, **Procurar item**, **Agrupar por** prazo, cômodo ou quem faz, concluídos recolhidos e **Selecionar** para mover ou alterar vários de uma vez. O **Adicionar** já vem com a lista aberta escolhida.
- **Links bonitos**: `Ver sobre: https://github.com/fulano/projeto` vira a etiqueta `fulano/projeto`.
- **Novo item** numa linha só: o nome, a lista e o prazo; o resto fica em **Mais detalhes**.
- **Editar item**: observações, prazo (**Outra data** abre um mês no visual do app) e horário (de meia em meia hora, sem AM/PM), repetição, onde (**Nenhum**, **Casa** ou **Bens**), cômodos, equipamentos, quem faz, pontos, **anexos** (fotos e PDFs, até 6, com Baixar, Apagar, Ler com a IA e Mandar ao Gemini Notebook) e mover para outra lista. Cada campo fecha num toque no título e, fechado, mostra o que foi escolhido.
- **Tarefas que voltam sozinhas**, de três jeitos:
  - **Depois de concluir**: "Passar pano" a cada 3 dias volta 3 dias depois de feito.
  - **Dias da semana**: o lixo reciclável volta toda segunda.
  - **Todo mês**: a conta de luz volta todo dia 10, com o prazo já marcado.
  - **Todo ano** e **De meses em meses**: o seguro em janeiro, o filtro a cada 6 meses.

  Vale também se você concluir pela Alexa. Ligue em **Mais › Configurações › Opções › Repetição**.
- **Aviso no celular**: uma vez por dia, no horário que você escolher, cada pessoa recebe o que vence hoje (e, se quiser, o que vence amanhã ou daqui a alguns dias) e quantas tarefas estão atrasadas. Não precisa montar automação: ligue em **Mais › Configurações › Opções › Prazos › Avisar o que vence hoje**. Tocar no aviso abre o app.
- **Lembrar alguém**: um toque manda a tarefa para o celular de uma pessoa da casa, que conclui no próprio aviso.
- **Passos dentro da tarefa**: um por linha, riscados um a um; a lista mostra quantos já foram.
- **De quem é**: cada lista pode ser de uma pessoa da casa ou de todos. O aviso de cada pessoa leva as listas dela e as de todos, e a IA sabe o que é de quem. Ligue em **Mais › Configurações › Opções › Exibição** e escolha a pessoa em **Mais › Listas**.
- **Pontos**: cada tarefa pode valer pontos para quem concluir. Os pontos vão para o placar do CronologIA, que soma os de cada pessoa na semana, na quinzena, no mês ou no prazo que a casa escolher (precisa do app CronologIA, com as recompensas ligadas). As **manutenções e rotinas** de lá viram tarefas aqui: concluir aqui vale como feito lá, e a tarefa volta com a próxima data.
- **Ler com IA**: cole uma mensagem do WhatsApp, escolha fotos ou digitalize uma lista em papel; a IA do Home Assistant (Claude, OpenAI, Gemini ou Ollama), ou o Claude e o Gemini pelo CorrerIA, separa os itens e sugere a lista, o cômodo e o equipamento de cada um, e você revisa antes de adicionar.
- **Falar** e **Conversa com a IA**: fale os itens (o Home Assistant transcreve e a IA separa) ou pergunte sobre as listas ("o que está atrasado?") e peça para adicionar ou concluir; nada é feito sem o seu toque. A **Memória da IA** é uma só, da casa, compartilhada por todos os apps da família.
- **Agora**, a tela inicial: o que está atrasado (com o **Adiar** em um toque) e vence hoje, por onde começar (com o motivo, ou escolhido pela IA) e o resto dos **prazos** de todas as listas, incluindo o que vai voltar sozinho, cada card com o seu ícone e na **ordem** que cada pessoa escolher.
- **Sem conexão**: com o app aberto e o celular sem sinal, o item adicionado ou marcado fica guardado no aparelho e vai sozinho quando o sinal volta, uma vez só.
- **Tarefas**: os itens de todas as listas numa busca só, sem ligar para acentos, também por cômodo, equipamento e quem faz, **agrupado por lista, prazo ou cômodo**, com o **Selecionar** para mudar vários de uma vez.
- **Cômodos e equipamentos** do InventarIA nas tarefas, sugeridos pela IA (ligue em **Mais › Configurações › Integrações**).
- **Quem faz**: nós mesmos ou um **serviço externo**, quando alguém de fora vai fazer a tarefa (eletricista, assistência técnica). Quem não usa desliga em **Mais › Configurações › Opções**, como as **Observações**.
- **CorrerIA**: pelo WhatsApp e por qualquer IA com MCP, ver o que vence e criar, editar, concluir ou apagar tarefas e listas, e as tarefas do cômodo em cada **Ronda da casa** (ligue em **Mais › Configurações › Integrações › CorrerIA**; precisa do app CorrerIA).
- **Mais** é um menu, como nos outros apps da família: **Listas** (nome, cor, ícone e quais aparecem), **Gráficos** (se os atrasados crescem, criados × concluídos por semana, a idade dos itens pendentes, quem concluiu, os repetidos em dia × atrasados e onde estão os itens pendentes: por lista, cômodo, equipamento, prazo e quem faz, cada um dizendo se melhorou ou piorou em 7 dias), **Relatório** (página e PDF, na ordem que a casa escolher), **Configurações** (Integrações, Dados, Aparência e Opções) e **Sobre**, com as **Novidades da versão**.
- **Dados**: exportar em ZIP, CSV ou JSON, backup em `share/resolvia` (também sozinho, toda semana), importar (repõe os itens que faltarem, sem duplicar), os itens **Apagados** nos últimos 30 dias, versões anteriores automáticas e **Começar do zero**.
- **Tema claro e escuro** seguindo o Home Assistant e a **Cor do dia** (a cor do app muda todo dia, a mesma dos outros apps da família, ou fica na que você escolher, numa paleta de 12 cores).
- **Sensores** no Home Assistant, se quiser: tarefas atrasadas, as que vencem hoje e se há compras na lista do mercado, para avisos e painéis.
- **No computador**, a barra lateral com as telas, o Procurar das listas, os Gráficos e o Relatório, e os itens em duas colunas; no celular, arrastar para o lado troca de aba.

Mais detalhes em [resolvia/DOCS.md](resolvia/DOCS.md).

## Estrutura

```
repository.yaml          repositório de apps
resolvia/                o app (config, Dockerfile, servidor Node.js)
frontend/                código-fonte da interface (Lit)
preview/                 prévia da interface com dados de exemplo
docs/                    telas de exemplo do README (tools/prints_readme.py refaz)
dev/fake-ha.mjs          Home Assistant falso para desenvolver sem o HA
tests/                   testes: tests/run.sh (unitários e integração) e tests/e2e/run.sh (visuais)
tools/                   prints_readme.py: as telas do README, com uma casa inventada
```

## Desenvolvimento

Como trabalhar no projeto (checklist de cada mudança, a versão, escrita só em `resolvia/config.yaml`, testes, arquivos em comum com os outros apps e como eles conversam): [AGENTS.md](AGENTS.md). Os testes: [tests/README.md](tests/README.md).

```bash
cd frontend && npm install && npm run build      # gera resolvia/rootfs/app/www/resolvia.js
node dev/fake-ha.mjs                             # HA falso em :8123 (token "dev")
RESOLVIA_DEV=1 HA_WS_URL=ws://127.0.0.1:8123/api/websocket HA_TOKEN=dev DATA_DIR=./.data \
  node resolvia/rootfs/app/server.js             # abre em http://127.0.0.1:8099
```

Com `RESOLVIA_DAY_MS=4000` (só em modo dev) um "dia" de repetição dura 4 segundos, para testar. O HA falso também simula duas IAs (`ai_task.google_ai_task`, que lê fotos, e `ai_task.ollama_ai_task`, só texto); use `MEDIA_DIR` igual a `FAKE_MEDIA_DIR` para testar a leitura de fotos, ou `FAKE_HA_NO_AI=1` para testar sem IA.

As telas do README (`docs/*.png`) saem de `python3 tools/prints_readme.py` (Python com Playwright), que sobe o HA falso, um InventarIA de mentira e o app em portas livres, com uma casa inventada.

## Créditos

[Lit](https://lit.dev) (BSD-3-Clause), ícones [Lucide](https://lucide.dev) (ISC), fontes [Barlow](https://fonts.google.com/specimen/Barlow) e [Barlow Condensed](https://fonts.google.com/specimen/Barlow+Condensed) (SIL Open Font License).
