# Instruções para quem for mexer neste repositório (pessoas ou IAs)

> Leia também o `PADROES.md`: os padrões da família, iguais em todos os apps. Este arquivo diz o que é só deste app e como cada padrão é feito aqui. O que mudou em cada versão (o pedido do dono e os nomes das funções) está no `HISTORICO.md`: procure nele (grep) antes de mexer numa parte; a versão nova entra no fim dele.

ResolvIA é um app (add-on) do Home Assistant: as listas de tarefas (to-do) do HA com prazos, pontos, repetição, cômodos e equipamentos, sugestões e leitura por IA. Faz parte de uma família de apps do mesmo dono, que conversam entre si pelo Home Assistant:

| App | Repositório | O que é |
|---|---|---|
| ResolvIA | `diegozapella63/resolvia-ha` (este) | listas de tarefas, pontos, repetição |
| CronologIA | `diegozapella63/cronologia-ha` | calendário, rotinas, remédios, placar |
| InventarIA | `diegozapella63/inventario-ha` | inventário da casa: cômodos e itens (equipamentos) |
| GerencIA | `diegozapella63/gerencia-ha` | finanças: contas a pagar |
| CorrerIA | `diegozapella63/correria-ha` | o contato no WhatsApp e o servidor MCP do Claude e do Gemini: usa as ferramentas daqui |

O Home Assistant instala direto do GitHub (`repository.yaml` + `resolvia/config.yaml`), a partir da branch `main`. Por isso o JavaScript gerado da interface fica no repositório: o que está em `main` é o que os usuários recebem.

No `config.yaml`, `url` aponta para o repositório e `panel_admin: false` deixa o ResolvIA **aparecer para todos** na barra lateral, não só para administradores: as listas são da casa toda (cada pessoa vê as suas e as de todos, conclui e ganha pontos), então quem não é administrador também precisa abrir o app. O que só um administrador pode fazer (criar lista no Home Assistant, importar, restaurar e apagar tudo) o servidor recusa para os outros (`SO_QUEM_ADMINISTRA`, com o `lib/administra.js`), e a tela esconde (`_administra()`).

## Estrutura

```
resolvia/config.yaml            versão (o único lugar onde ela é escrita) e opções do app
resolvia/CHANGELOG.md           o que mudou em cada versão (o HA mostra ao atualizar)
resolvia/DOCS.md                manual do usuário (aba Documentação no HA)
resolvia/rootfs/app/server.js   servidor (Node 22, sem dependências: só módulos do Node)
resolvia/rootfs/app/lib/        regras: store.js (dados por tarefa), ai.js, recurring.js, inventario.js, data.js/restore.js,
                                correria.js (chave e arquivo do CorrerIA) e ferramentas.js (as ferramentas do CorrerIA)...;
                                version.js é gerado pelo build a partir do config.yaml (não editar)
resolvia/rootfs/app/www/        interface já gerada (não editar à mão)
frontend/src/                   código da interface (Lit): resolvia-panel.js e os mixins salvar.js (tudo o que grava),
                                fila.js (o que espera a conexão), rooms.js,
                                suggest.js, points.js...
preview/resolvia-preview.html   prévia gerada pelo build, abre sem servidor
dev/fake-ha.mjs                 Home Assistant simulado para desenvolver e testar
tests/                          testes (ver tests/README.md): tests/run.sh (unitários e integração), tests/e2e/run.sh (visuais)
tools/prints_readme.py          refaz as telas do README (docs/*.png), com uma casa inventada
```

Os dados de cada tarefa (pontos, cômodo, equipamento) ficam no app, pela chave `taskKey` (nome sem acentos, minúsculo, espaços únicos), não no HA.

## Checklist de toda mudança

1. Implementar. Servidor: só módulos nativos do Node (o WebSocket é o `lib/ws.js` próprio). Interface: Lit, em `frontend/src`.
2. Gerar a interface: `cd frontend && npm install && npm run build`. Faça commit também de `resolvia/rootfs/app/www/resolvia.js` e `preview/resolvia-preview.html`.
3. Testar: `tests/run.sh` (ou `npm test`: unitários e integração, uns 30 s) e os visuais ligados à mudança: `tests/e2e/run.sh rv_xxx ...` (ver tests/README.md). Toda mudança ou bug corrigido vem com o teste dele.
4. Subir a versão só em `resolvia/config.yaml` (`version:`) e rodar o build: ele leva a versão para o servidor (`resolvia/rootfs/app/lib/version.js`) e para a tela (`__APP_VERSION__`); `tests/version.test.mjs` confere os três e a seção do CHANGELOG. Correção = patch (2.30.1 → 2.30.2); novidade = minor (2.30.x → 2.31.0).
5. `resolvia/CHANGELOG.md` (começa com "# Mudanças"): nova seção no topo, em português, do ponto de vista de quem usa (o que mudou na tela, não no código).
6. `resolvia/DOCS.md` quando muda o comportamento ou aparece algo novo.
7. Commit em `main` com mensagem em português ("ResolvIA 2.31.0: ..."), `git pull --rebase` e push no ramo `pronto` (`git push origin HEAD:pronto`): o `main` anda sozinho quando a imagem do app está guardada (`PADROES.md`, **Toda mudança**). O GitHub roda todos os testes a cada push (aba Actions).

## Testes

- `tests/run.sh` (ou `npm test`): unitários (`tests/*.test.mjs`) e de integração (`tests/integration/`), com `node:test`, sem instalar nada. Cada arquivo de integração sobe o HA simulado e o servidor em portas livres (o InventarIA é simulado por um servidor HTTP no próprio teste).
- `tests/e2e/run.sh`: testes visuais em Python + Playwright (`pip install playwright && playwright install chromium`). Precisam dos outros apps ao lado deste repositório (`../cronologia-ha`, `../inventario-ha`, `../gerencia-ha`) ou nas variáveis `E2E_*`. Usam as portas 8099/8123/8097 (os scripts mais novos leem `E2E_APP_PORT` e `E2E_HA_PORT`), e o `run.sh` encerra, entre um script e outro, os servidores dos apps da família: não rode duas baterias ao mesmo tempo, nem junto com a de outro app na mesma máquina.
- Cobertura: veja "Cobertura" no `tests/README.md`.
- Nos unitários, nunca dependa do relógio real (passe a data ou use `mock.timers`). A versão esperada nos testes vem do `config.yaml`.

## Arquivos iguais em todos os apps

A lista fica em `tools/iguais.py` e as regras, em **Arquivos iguais** e **Os apps conversam** do `PADROES.md`.

## Arquivos idênticos na CronologIA

Estes arquivos têm cópia igual no `cronologia-ha`. Ao mudar um, mude o outro (e rode os testes dos dois):

- `frontend/src/equip-picker.js`, `frontend/src/chat.js` (a janela da Conversa), `frontend/src/voice.js`, `frontend/src/look.js`, `frontend/src/swipe.js`, `frontend/src/about.js` (Mais › Sobre), `frontend/src/selectsheet.js` (as caixas de seleção; igual também na MemorIA, GerencIA, InventarIA e EconomIA), `frontend/src/hatema.js` (o fundo e os cartões do tema do Home Assistant; igual em todos os apps)
- `resolvia/rootfs/app/lib/voice.js`, `ws.js`, `zip.js`, `ha.js`, `usage.js`, `phones.js` (os celulares de cada pessoa), `correria.js` (a ligação com o CorrerIA, igual também no MemorIA), `cor-pessoas.js` (2.169.0: o `pessoas` do integracao.json da CronologIA e a pessoa pelo nome; igual também no MemorIA), `recados.js` (2.185.5: o que um app manda ao outro com ele fechado) (na CronologIA, em `cronologia/rootfs/app/lib/`); `pdf.js` é igual ao do MemorIA

## Como os apps conversam

Pela pasta `/share` do Home Assistant e por eventos do HA. Mudar um formato aqui exige mudar o outro app junto.

- **ResolvIA → CronologIA**: este app grava `share/resolvia/integracao.json` (`prazos`, `sem_prazo`, `pontos`, `repete`, `volta {lista: {uid: "AAAA-MM-DD"}}` (2.185.5: o dia em que cada concluída volta, `voltaMap`; a CronologIA põe nele a rotina do Trazer), `notas_app {lista: {tarefa: texto}}` e `anexos {lista: {tarefa: quantos}}` (2.185.6: as observações das listas que não as aceitam e os anexos, pelo nome da tarefa, para o Trazer), `comodos {lista [{id, nome, tipo?, cor?}], tarefas}` (2.169.0: `cor`, o id da paleta que veio do InventarIA), `equipamentos {lista [{id, nome, comodo}], tarefas}`, `donos {lista: nome da pessoa}`, `listas [{id, nome, cor, prazo}]`, com o nome e a cor que a tela mostra; a CronologIA pinta com a cor os botões e os ícones das listas). Em `tarefas`, o valor é um id ou, com vários equipamentos (e por isso vários cômodos), uma lista de ids; a CronologIA lê (função `publishPresence` no `server.js`).
- **CronologIA → ResolvIA**: `share/cronologia/integracao.json` (o placar; `recados: true`, da CronologIA 1.232.4: com ele, o arquivo vale por 48 h com a CronologIA fechada, em vez de 2 h; `donos_listas`, o De quem é antigo de lá, adotado uma vez, e, desde a CronologIA 1.213.0, `pessoas [{nome, pet, cor}]`, cada pessoa e pet de lá com a sua cor, limpas pelo `lib/cor-pessoas.js`: a tela acha a pessoa pelo nome inteiro sem acento, senão pelo primeiro nome de uma pessoa só, e pinta os botões de pessoa; sem achar, o botão neutro), lido em `lib/placar.js` (vai para a tela no `placar.pessoas` do `resolvia/points/get`). O aviso de prazos vai para os celulares ligados a cada pessoa no Home Assistant: os apps olham para a pessoa, nunca para um aparelho escolhido neles.
- **Eventos**: `resolvia_comodo` (a CronologIA define o cômodo/equipamento de uma tarefa: `{entity_id, tarefa, comodo?, equipamento?, origem}`, onde comodo e equipamento são um id ou uma lista de ids), `resolvia_esquecer` (a CronologIA assume tarefas daqui: saem repetição, pontos, cômodo e equipamento), `cronologia_pontos` (este app soma, desfaz ou troca pontos no placar da CronologIA).
- **Recados** (2.185.5 e CronologIA 1.232.4; `lib/recados.js`, igual nos dois): um evento do HA não chega a um app fechado. Quem manda guarda antes o recado em `share/<app>/recados.json` (`{app, recados: [{id, em, evento, dados}]}`; 7 dias, 300), e o evento leva `recado: <id>`. Quem recebe anota o id em `/data/recados.json`, faz e grava na hora (`store.flush`: o recado já conta como feito), uma vez só: pelo evento ou, com a lista já lida, ao abrir e a cada minuto, pelo arquivo, na ordem. Sem `recado` (o app de antes, o InventarIA), o evento vale na hora. Os pontos vão pelo `sendPoints`, nunca pelo `fire_event` direto; o cômodo e o prazo que esperaram só valem para a tarefa que está na lista.
- **CorrerIA → ResolvIA** (o contrato é o mesmo para todos os apps da família; ver o CONTRATO.md do CorrerIA): com **Mais › Configurações › Integrações › CorrerIA** ligado (`correria_on`, desligado por padrão, sem depender do Usar IA), este app grava `share/resolvia/correria.json` (`app: "resolvia"`, `nome`, `assunto`, `url`, `ip_url`, `chave`, `versao`, `ferramentas`, `gravado_em`; 600, atômico; chave própria em `/data/correria.key`, 600; `RESOLVIA_URL_INTERNA` troca o endereço no desenvolvimento) e responde, fora do ingress e só com `Authorization: Bearer <chave>` (comparada em tempo constante; desligado ou chave errada: 401), em `GET /api/integracao/ferramentas` → `{versao, instrucoes, ferramentas: [{nome, titulo, descricao, entrada (JSON Schema), grava, apaga}]}` e `POST` `{nome, argumentos, pessoa: {id, nome}, cliente}` → `{texto}` (400 `{erro}` dizendo o que vale; 404 ferramenta desconhecida; 502 o Home Assistant falhou). As ferramentas (`lib/ferramentas.js`: resumo, tarefas, repeticoes, pontos, criar_tarefa, editar_tarefa, concluir_tarefa, apagar_tarefa) seguem o que está ligado no app e fazem o que a tela faz, com as mesmas funções: as ações `todo.*`, o `Recurring` e o `Store` pela `taskKey`; os ids das tarefas são `todo.lista:<uid>`. A `pessoa` (o `user_id` do `person.*` no `usuarios` do placar, ou o nome) recebe os pontos ao concluir, pelo mesmo `pointsPlan`/`pointsDone` do `resolvia/points/done`. O último uso (`cliente`) aparece no cartão (`resolvia/correria/get`).
- **Central do CorrerIA** (2.163.0; o contrato «Central do CorrerIA (v1)» do CONTRATO.md do CorrerIA): com o CorrerIA ligado aqui, o `share/correria/central.json` põe o Claude e o Gemini de lá nas caixas da IA (`correria.claude`, `correria.gemini`) e o app pede por `POST <url><gerar.rota>` com a chave do `correria.json` daqui; tudo no `lib/correria.js` (`centrais`, `gerar`, `gerarDados`, o caminho único de toda chamada à IA).
- **InventarIA**: `share/inventario/integracao.json` (`url`, `ip_url`, `chave`) e as rotas `/api/integracao/comodos` (2.169.0: cada cômodo com `cor`, um id da paleta de 12; fora dela, o cômodo fica sem cor) e `/api/integracao/itens` com `Authorization: Bearer <chave>` (`lib/inventario.js`). Cômodos e equipamentos são opcionais (**Mais › Integrações › InventarIA**), desligados por padrão. **Usar bens** (2.79.0; `bens_on`, desligado de início desde a 2.80.0: só `true` liga): desligado, o `lib/inventario.js` tira a área Bens (o cômodo com `tipo: "bens"`) e os itens dela de tudo (a tela, a IA, as ferramentas e o arquivo da CronologIA); `state.bens` diz que o InventarIA tem a área (sem ela, a chave fica presa: "O InventarIA não usa bens."). No item, **Nenhum | Casa | Bens** (`_whereOf` em `rooms.js`): Nenhum é onde um item novo começa, sem Cômodo nem Equipamento.

## Como o dono gosta (interface)

- Tudo em português do Brasil, sem palavras em inglês na tela.
- **Menos é mais**: textos curtos, sem explicar o porquê quando ele já está logo abaixo, sem avisos repetidos ("Escolhidos pela IA." basta).
- Botões lado a lado com o mesmo tamanho e alinhados; nada torto.
- O que depende da IA respeita o interruptor **Usar IA**. O que depende de uma integração (cômodos, equipamentos, CronologIA) só aparece com ela ligada: filtros e opções de cômodos e equipamentos somem quando **Usar cômodos**/**Usar equipamentos** está desligado (o dono pediu: não faz sentido aparecer); um botão de ação que precisa de algo desligado fica inativo, com o porquê.
- Em http (sem https) não há câmera, microfone nem área de transferência: explicar em vez de abrir a galeria ou mostrar um botão que não funciona.
- **Agora** (Sugestões até a 2.59) é a primeira aba e a tela onde o app abre, para já saber o que fazer: atrasados e hoje no alto, depois o Comece por aqui e o resto do que vence (a aba Prazos saiu na 2.48.0); cada card com o seu ícone, na ordem de cada pessoa (**Ordem dos cartões**, `now_order`, como no CronologIA), sem os que ela escondeu (`now_hidden`, 2.165.3). O **número em vermelho** ao lado do Agora, nas duas barras (`_agoraAtencao`, no `suggest.js`): os atrasados e os de hoje e, sem nenhum deles, os pendentes do Comece por aqui; o cartão escondido não conta (2.173.0).
- **De quem é** é uma opção (2.79.0; **Opções › Exibição**, `owners_on`, desligada de início; uma casa que já tinha uma lista de uma pessoa é ligada uma vez, no `server.js`): desligada, some de Tarefas e do Personalizar, o servidor trata toda lista como de todos (`ownerOf`: o aviso de prazos, as ferramentas, o relatório e o `donos` da CronologIA) e o que estava escolhido fica guardado.
- **Fotos na tarefa** (2.81.0; `frontend/src/photos.js`, `PhotosMixin`; o campo **Anexos**, `_renderPhotosField(f)`, é o mesmo no Novo item e no Editar item, logo abaixo do Item, que é o primeiro campo desde a 2.173.0; no Novo item, entre os dois fica o **Fotos e mensagens**, `_renderImportTiles(run)`: Colar mensagem, Escolher fotos ou PDF e Digitalizar com IA; os botões dos dois são os das escolhas, `.pick`, desde a 2.175.0): no item, **Tirar foto** (desde a 2.94.0, a câmera do próprio app: `_taskPhotoCamera`) e **Escolher fotos**, até 6 (`MAX_PHOTOS`); a tela diminui para 1600 px em JPEG (`shrinkPhoto`) e manda por `POST api/photo` → `{file}`; `GET api/photo/<16 hex>.jpg` mostra. O servidor guarda os arquivos em `/data/fotos` e de qual tarefa são em `data.photos` (`{todo.x: {taskKey: [arquivo]}}`, `store.setPhotos`, comandos `resolvia/photos/get|set`); um arquivo que nenhuma tarefa tem mais é apagado (`sweepPhotos`; os enviados e não salvos, depois de uma hora, ao iniciar). As ferramentas do CorrerIA dizem quantas fotos a tarefa tem (`fotos`) e levam as fotos junto ao renomear ou mover; 2.82.0: a `anexar_foto` (`anexo: ["image/jpeg"]`; o CorrerIA 1.17.0 manda a foto da conversa em `anexo`, fora dos argumentos; o pedido da rota aceita até 8 MB) guarda a foto numa tarefa (`c.addPhoto`); tirar uma foto, só pela tela. 2.82.0: as fotos em uso vão no .zip do Exportar e do Backup (`fotos/<arquivo>`, `backupFiles(snap, version, photos)`; 2.175.0: um de cada vez, pelo `zipStream` e pelo `openZip` do `lib/zip.js`, até 500 MB) e voltam no Importar e no Restaurar (`parseImport` devolve `fotos_do_zip`, fora dos dados; `putPhotos`); não vão para a IA. Ao iniciar, só sai um arquivo sem tarefa parado há 30 dias (uma versão anterior pode querer a foto).
- 2.80.0: **Personalizar › Opções** (`.field[data-f="opcoes"] > .opt-rows`, que fecha como os outros campos); os pontos em `.chip-row.grid.pts-row`; na alteração em lote, **Onde** (`f.where`: Manter, Nenhum, Casa, Bens; `.seg.where.four`) antes do Cômodo e do Equipamento, só com a área Bens.
- **Selecionar** acaba ao sair da tela (2.79.0; `willUpdate` zera `_bsel` e `_sel` quando o caminho muda).
- Listas desmarcadas (inativas) ficam por último, recolhidas: em **Mais › Listas**, desde a 2.153.0, o cartão **Inativas** (`#listas-inativas`, com o `data-inicio-fechado`: fechado de início) embaixo do **Ativas** (`#listas-ativas`); a aba Listas (Minhas listas) não mostra as desligadas (2.148.0).
- **Inativos no fim, recolhidos**: o que está inativo, cancelado, encerrado, arquivado ou ignorado de propósito (por uma opção, como Nunca considerar) fica numa seção no fim da lista, recolhida por padrão, com o nome e a contagem (ex.: **Arquivados (3)**); abre num toque. Vale para todos os apps da família.
- **Caixas de seleção no visual do app**: nenhuma janela nativa do celular. Toda caixa de seleção abre pelo selectsheet.js; sugestões de texto (no lugar do `<datalist>`) e horários (sem AM/PM) também no visual do app; a caixa fechada igual aos outros campos (altura, cantos, seta), no claro e no escuro.
- Celular primeiro (390 px); com 1000 px ou mais, barra lateral. Tema claro e escuro.
- Relatórios (a página e o PDF, iguais em todos os apps): o cabeçalho dos apps (cartão com a faixa na cor do app, o ícone, Resolv**IA** · o que é o app, o título, a contagem e quando; a hora só ali, sem o nome da casa), **Voltar** e **Baixar PDF** lado a lado, os números, os gráficos da aba Gráficos e, no fim, a marca da CorrerIA Code como no **Sobre** (o raio no quadrado inclinado na cor do app, Correr**IA** Code e DESENVOLVIMENTO DE SOFTWARES); no PDF, a marca e o número da página no pé de cada página. A **Ordem dos cartões** do Relatório (`relatorio_ordem`, `relatorio_ocultos`, da casa) é posta num lugar só, o `cartoes()` do `lib/report.js`: a página e o PDF desenham os mesmos blocos. O app do Home Assistant no Android não imprime: o PDF é feito pelo servidor e baixado.

**Padrão da família**: as regras de todos os apps estão no `PADROES.md` (igual nos 8 repositórios; leia antes de mexer). Como cada uma é feita aqui:
- Ícones: o `lbl-ic` no `.label`/`.flabel`, `PAGE_IC` (o título das telas), o `sh-ic` no título das janelas, `quickIc` (as datas), o quadro `.sub-op > .sub-box` e as abas com `_markTabs`.
- Contrair e expandir: `_applyFolds` (a cada render, em todo `.panel > .mais-head`) e `_toggleFold`; a chave é o id do cartão, o `data-card` ou o título, guardada em `resolvia-fechadas` no localStorage. Nas janelas, cada campo de escolhas (`.field` com `.chip-row` ou `.eq-pick`; 2.78.0: e as **Observações**, o `textarea[data-fold]`, logo acima de Lista, que fechadas mostram o começo do texto, `.shut-val`) fecha pelo título (`_applyFieldFolds`/`_toggleField`, `resolvia-campos`, a chave é o título); fechado, some tudo menos o título. O **Filtros** e as listas do Buscar fecham mas não ficam guardados (`_incluirShut`, `_searchShut`).

## Regras deste app

O que o dono pediu e ainda vale só aqui (entre parênteses, a versão de origem; o detalhe no `HISTORICO.md`):

- **Quem faz** aparece no item de toda lista; só some com **Serviços externos** desligado. (2.84.0)
- O **Comece por aqui** nunca sugere serviço externo sem prazo como urgente: dá preferência ao atrasado e ao de hoje e põe no máximo um serviço externo sem prazo, por último, com o primeiro passo no motivo (`tameExternal`). (2.90.0)
- A aba **Buscar** se chama **Tarefas** (o caminho `/buscar` fica); o **Procurar** de **Minhas listas** procura só nas listas, e o do **Agora** leva a Tarefas. (2.135.0)
- Para o ResolvIA a lista de compras é uma lista como as outras: não há cartão **Compras** no **Agora** nem `compras` na IA do Comece por aqui (o `compras` das ferramentas e o sensor ficam). (2.106.0)
- **Repete** tem cinco modos: depois de concluir (dias), dias da semana (toda segunda), todo mês (todo dia 5, no último dia num mês curto), todo ano (`dia` e `mes`) e de meses em meses (`cada`, `dia` e `desde`, o mês de onde se conta); as fixas vêm de `lib/repete.js`, e a CronologIA recebe o `intervalo` (semana 7, mês 30, ano 365). (2.119.0, 2.183.0)
- **Novo item curto**: o Item, a Lista e o Prazo; um campo novo da janela entra no `_renderDetalhes` (**Mais detalhes**), e o `_detalhesDiz` diz o que ele tem quando fechado. No Editar item, todos à vista. (2.183.0)
- **Apagados** (`lib/guardados.js`): todo `remove_item` da tela e das ferramentas guarda o item por 30 dias; quem só muda o item de lista manda o `fica` (`_tiraDaLista(list, itens, true)`). (2.183.0)
- O **+N** de pontos fica ao lado do nome da tarefa, só quando ela dá pontos (Recompensas e placar da CronologIA ativos); **Usar recompensas** fica travada sem o placar ativo, com a frase do que ligar antes. (2.125.1, 2.127.0)
- O `integracao.json` também grava `tela` (o endereço do app, para o InventarIA e o CorrerIA abrirem a janela) e `inativas` (os ids das listas desmarcadas, que a CronologIA deixa de fora com as tarefas delas). (2.139.0, 2.151.0)
- O app abre só uma janela por `?novo=item|lista&janela=1`, `&equipamento=<id>` (Novo item já com o equipamento, do InventarIA) e `&editar=<uid>&lista=<todo.x>` (Editar a tarefa; sem ela, «Essa tarefa não está mais aberta nessa lista.»); `lista` só para quem administra o HA; avisa `salvo` ao salvar ou apagar. (2.126.0, 2.128.0, 2.139.0, 2.140.0)
- `?aba=buscar&comodo=<nome>` (e `/buscar/comodo/<nome>`) abre **Tarefas** agrupada por **Cômodo** só naquela visita, com os outros grupos fechados (link da ronda do CorrerIA). (2.86.0, 2.89.1)
- Tarefa que vem da CronologIA (espelhada) abre o **Editar** da CronologIA num quadro; sem a tela dela, a janela só de ver; fica fora do Apagar e do Alterar em lote e do **Agora** das ferramentas. (2.153.0, 2.154.0, 2.105.0)
- O que a tela faz as ferramentas do CorrerIA fazem, com as mesmas funções; ficam só na tela, de propósito: **Usar IA** e a IA de cada uso, a opção CorrerIA, **Testar no meu celular**, a ordem das listas e dos cards, restaurar, importar e **Começar do zero**. (2.101.0)
- A ferramenta `agora` é lida a cada minuto pelo CorrerIA e não conta como uso. (2.105.0)
- Os gráficos de tendência (Gráficos, Relatório e a ferramenta `indicadores`) saem todos do `lib/tendencias.js`, sobre o histórico do `lib/historico.js` (`/data/historico_dias.json` e `historico_itens.json`, 600, 400 dias; só ids, nomes de pessoas e o nome das repetidas): nunca um gráfico inventado ou vazio, sem histórico bastante a frase «Ainda juntando dados». Quem concluiu: a tela do app, o `context.user_id` do `state_changed`, os pontos, o **Foi Beto** e o CorrerIA. A ferramenta `indicadores` também não conta como uso. (2.159.0)
- Todo gráfico de barras diz algo bom ou ruim (`lib/sinal-graficos.js`, o mesmo na tela e no Relatório): Por lista, Por cômodo e Por bens pela mudança em 7 dias (dos lugares, o `rc`/`ec` do retrato, pelos ids do InventarIA), Por prazo pelas atrasadas, Quem faz pelos serviços externos atrasados; as atrasadas de cada linha já estão em vermelho, a frase não as repete. Em `indicadores.pessoas`, `feitas_30_dias`, `abertas` e `atrasadas`, as chaves da Carga por pessoa do CorrerIA. (2.162.0)
- **Usar bens** vale sozinho, sem **Usar equipamentos**: **Onde** vira **Nenhum | Bens**, e os Gráficos e o Relatório dizem **Por bens** (com os dois ligados, **Por equipamento**). (2.102.0, 2.104.0)
- A tela de uma lista mostra só o nome da lista (nunca o nome que veio do HA, `l.group`) e não tem campo **Adicionar item** nem os três pontinhos: o item novo vem do **Adicionar**/+ (já com a lista), **Selecionar** fica na linha da contagem, e **Personalizar** e **Ocultar** ficam só em **Mais › Listas**. (2.107.8, 2.108.1, 2.110.3)
- **Nova lista** só para quem administra o HA; em **Mais › Listas** o **Adicionar** do alto cria a lista, e o botão **Nova lista** no fim só aparece sem nenhuma lista. (2.103.0, 2.110.1, 2.149.0)
- **Selecionar** numa lista tem **Apagar** (vermelho, com confirmação e **Desfazer**; só onde a lista apaga), **Mover** e **Alterar**; em **Tarefas**, **Apagar** e **Alterar**; o **Alterar** tem **Pontos para quem concluir** só com Recompensas ligadas. (2.127.0, 2.154.0)
- O `resolvia.json` que não abre é guardado ao lado (`.ilegivel-<data>`) e o app abre pela versão anterior mais nova que abre; nunca grava por cima sem a cópia, e o **Começar do zero** recusa (`no_copy`) sem a cópia; o `idades.json` faz o mesmo. (2.148.13)
- No **Agora**, **Atrasados** e **Para hoje** (no resumo) levam ao cartão do próprio Agora; **Próximo prazo** e **Mais cheia** levam à lista; os cards de uma opção desligada somem da **Ordem dos cards**. (2.125.0, 2.106.0)
- O **Catálogo** agrupa por **De quem é** (com a opção ligada) ou **De onde vem** (`dispositivo` no código); as **Inativas** não aparecem ali, só em **Mais › Listas**. (2.116.0, 2.148.0, 2.175.0)
- **Salvar espera o sim do servidor** (`frontend/src/salvar.js`): toda gravação de uma janela fica entre o `_salvaComeca` e o `_salvaFim`, com o botão girando; sem dar certo, o `_salvaParou` deixa a janela aberta com o que foi escrito, o que faltou e o motivo. Nunca feche a janela antes da resposta, nem grave um campo que a pessoa não mudou. (2.175.0)
- **Sem conexão, a fila** (`frontend/src/fila.js`): o item novo e a marca ficam no aparelho (`resolvia-fila`) e vão uma vez só quando a conexão volta. Um pedido que põe um item na lista passa sempre pelo `_poe` (o número dele vai ao servidor, `lib/uma-vez.js`), e nada novo entra na fila sem um jeito de saber se já foi feito. A tela nunca diz que foi antes de ir. (2.184.0)
- O que o app guarda acompanha o item: apagado o item, sai tudo (`esquecerTarefa`; os arquivos, 30 dias depois, por causa do **Desfazer**), e a lista que troca de id no HA leva tudo (`trocarIds`). (2.175.0)
- **A data escrita no nome** (`frontend/src/data-no-nome.js`, igual no CronologIA): só no Novo item e só sem prazo escolhido nos botões; o que muda o nome da janela passa pelo `_dataDoNome`, e quem o salva, pelo `_fraseDe`. Na dúvida, o `achaData` não marca: um caso novo entra nas duas tabelas do `tests/data-no-nome.test.mjs`, a do que é prazo e a do que é do nome. (2.186.0)
- **Lembrar alguém** (`lib/lembrar.js`, igual no CronologIA): o app só diz o que é a tarefa (`acha`: `null`, feita ou apagada; `undefined`, a lista não abriu, e o aviso fica) e como se conclui. Um lembrete por tarefa a cada hora. (2.187.0)
- **Escolhas sem vão**: uma grade nova é um `.field` com `.chip-row.grid`; as colunas e a última linha saem do `ESCOLHAS_CSS` (`emColunas`, no `util.js`), pela largura do campo. (2.175.0)
- **Um nome para cada coisa**: item (a aba continua **Tarefas**), **Concluído**, **Atrasado**, **Equipamento** e **De onde vem**; «aparelho» é só o celular ou o computador da pessoa. O que vai ao CorrerIA e aos sensores do HA (os títulos do `lib/tendencias.js`, os campos, a unidade `tarefas`) fica com os nomes de antes. (2.175.0)
- **Nenhuma mensagem crua na tela**: no servidor, o `paraTela` (`lib/frase.js`) troca o erro do Home Assistant e o do programa por uma frase com o que fazer e manda o texto técnico para o registro; na tela, o `porque`, o `comPorque`, o `naoDeu` e o `semFrase` (`util.js`). O que um cartão busca sozinho e não chega tem o **Tentar de novo** no lugar (`.nao-veio`). (2.176.0)
- **O que a cópia guarda é o que o Restaurar devolve**: o Exportar, o backup e a cópia de antes levam o histórico dos Gráficos e o `desde` de cada item; quem guardar uma coisa nova por item ou por casa põe nos dois lados (`lib/data.js` e `lib/restore.js`) e no Começar do zero. (2.176.0)

## Conversa com o dono

Respostas curtas, em português. Ao terminar uma mudança: o que mudou, a versão e se está publicado.
