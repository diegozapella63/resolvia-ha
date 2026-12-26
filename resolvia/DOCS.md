# ResolvIA

Um painel para as **listas de tarefas nativas** do Home Assistant (`todo.*`): Lista de tarefas local, Shopping list, Alexa, Google Tasks, CalDAV… Tudo em tempo real e com um visual bem mais caprichado que a tela padrão.

Nada é copiado: o ResolvIA mostra e edita as mesmas listas que o HA já tem.

## Primeiros passos

1. Depois de instalar, toque em **Iniciar**.
2. Ative **Mostrar na barra lateral** (e, se quiser, **Watchdog**).
3. Abra o **ResolvIA** pela barra lateral.

Na casa nova, o **Agora** mostra **Vamos começar**: a primeira lista e, com ela, a primeira tarefa.

O **Mais** (os três pontos na barra) é um menu, como no InventarIA. Cada linha abre a sua tela, com **‹ Mais** no alto para voltar (o Voltar do celular e arrastar para a direita também voltam):

- **Listas**: nome, cor, ícone, mostrar/ocultar e criar lista, em dois cartões: **Ativas** e, embaixo, **Inativas** (as desligadas), que começa fechado. O **Abrir tudo** e o **Fechar tudo** ficam ao lado da busca. Em **Personalizar**, **Mostrar a lista** e **Prazos** ficam em **Opções**.
- **Gráficos**: no alto, o **Resumo** (pendentes, os concluídos nos últimos 7 dias com os criados ao lado e, com prazos, os atrasados e os de hoje). Depois, os de tendência, do histórico que o app guarda (veja **Histórico dos gráficos**): **Atrasados ao longo do tempo** (com **Controlar prazos**), **Criados × concluídos por semana** e **Idade dos itens pendentes**; cada um com uma frase no alto, verde quando melhora e vermelha quando piora. Depois, onde estão os itens pendentes das listas que aparecem (as ocultas e os concluídos ficam fora), em barras: **Por lista** (as 6 com mais; "+N listas" diz quantas faltam; ao lado do nome, os atrasados e quanto a lista mudou em 7 dias), **Por cômodo** e **Por equipamento** (só com **Usar cômodos** e **Usar equipamentos** ligados; um item com dois equipamentos conta nos dois e nos cômodos deles), **Por prazo** (atrasados, hoje, próximos 7 dias, mais adiante e sem prazo, com **Controlar prazos** ligado; os itens das listas sem prazo contam em Sem prazo), **Concluídos por pessoa** (nas últimas 4 semanas, cada pessoa na cor dela), **Repetidos: em dia × atrasados** (com **Repetir tarefas**, nos últimos 90 dias) e **Quem faz** (nós mesmos × serviço externo, quando algum item é de fora e com **Serviços externos** ligado). Por cômodo e Por equipamento também mostram os atrasados de cada um e quanto cada um mudou em 7 dias. Por lista, Por cômodo e Por equipamento têm uma frase no alto, vermelha quando os itens pendentes cresceram em 7 dias (e onde) e verde quando diminuíram; Por prazo diz os atrasados e quanto são dos que têm prazo (ou «Nada atrasado», com os que vencem em 7 dias); Quem faz, com alguma lista com prazo, diz quantos serviços externos estão atrasados. Os gráficos só mostram: nada dentro deles abre outra tela. No fim dos Gráficos, **Ordem dos cartões** abre a lista dos cartões: arraste um cartão pela alça para mudar a ordem e desligue o **Mostrar** dele para escondê-lo; vale para a casa toda, no celular e no computador.
- **Relatório** (em **Mais** e, no computador, na barra lateral): as tarefas abertas das listas marcadas, numa tela do app, como as outras: a barra lateral continua à vista no computador, o **‹ Mais** fica no alto e o Voltar volta para a tela de onde você veio. Em cima, o **Filtros**, com a lista (todas as marcadas ou uma só) e o **Mostrar itens**: fecha pelo título, com o escolhido ao lado, e o aparelho lembra. Embaixo dele, sempre à vista, o **Baixar PDF** (o celular abre o arquivo, de onde dá para imprimir ou compartilhar; o app do Home Assistant não imprime uma página). Depois, um cabeçalho com o app, o que é o relatório, quando foi gerado e quais listas; depois os números (pendentes, atrasados, para hoje, sem prazo), os gráficos da aba **Gráficos** (os de tendência; por lista, cada uma na sua cor; por prazo; e, quando há, por cômodo, por equipamento, por pessoa, os repetidos e quem faz) e, com o **Mostrar itens** ligado, uma parte por lista, com o dono, os atrasados primeiro (em vermelho) e o que estiver ligado (repetição, pontos, cômodos, equipamentos, serviço externo). No fim, a marca da **CorrerIA Code**, como no **Sobre**. As listas ocultas não entram. O relatório vem no tema e na cor do app; o PDF sai sempre claro, com o mesmo cabeçalho, os ícones, os gráficos e, no pé de cada página, a marca e o número da página. No fim da tela, **Ordem dos cartões** abre a lista dos cartões do Relatório: o **Resumo**, cada gráfico e, com o **Mostrar itens** ligado, cada lista. Arraste um cartão pela alça para mudar a ordem e desligue o **Mostrar** dele para escondê-lo; vale para a casa toda, e o PDF sai igual. A ordem dos Gráficos é outra: mudar uma não muda a outra.
- **Configurações**, em abas: **Integrações** (recompensas do CronologIA, InventarIA, CorrerIA, **IA**, Falar, uso da IA e sensores), **Dados** (exportar, backup na pasta share, importar, versões anteriores, onde ficam os dados e começar do zero), **Aparência** (o tema vale só neste aparelho e começa em **Automático**; o fundo e os cartões são os do tema do Home Assistant, no claro e no escuro, os mesmos dos outros apps; a cor do app vale para a casa toda, numa paleta de 12 cores, a mesma dos outros apps; com **Cor do dia**, ligada no começo, a cor muda todo dia sozinha, igual em todos os apps, e escolher uma cor deixa fixa nela) e **Opções** (**Prazos**: controlar prazos; **Exibição**: de onde vem, de quem é, concluídos abertos, notas; **Quem faz**: serviços externos; **Repetição**: ligar ou desligar e as tarefas que voltam sozinhas). Um toque no cabeçalho de uma seção (aqui, em Gráficos e nos cards do Agora) fecha ou abre; o aparelho lembra as que ficaram fechadas. Nas janelas (Novo item, Editar item, Alterar em lote, Personalizar), o mesmo vale para cada campo de escolhas, como Prazo, Cômodo, Cor e Ícone. Em **Tarefas**, o **Filtros** fecha e o aparelho lembra; cada lista dos resultados também fecha, mas volta aberta toda vez.
- **Sobre**, por último: quem faz o app (**CorrerIA Code**), as **Novidades da versão** (o que mudou nesta e, em **Versões anteriores**, nas cinco de antes), os outros apps da família, cada um com uma linha e o link para o GitHub, e **Meu GitHub**.

**Busca rápida**: dentro de cada lista, em **Mais › Listas**, nas **Tarefas que se repetem**, na **Memória da IA** e nas **Configurações**, um campo no alto da lista filtra enquanto você escreve, sem diferenciar acento e maiúscula. Numa lista, procura no nome e nas observações dos itens; nas Configurações, nos cartões de todas as abas. O X limpa o campo e a lista volta inteira.

**Abrir tudo e Fechar tudo**: na linha do campo de busca das Configurações, à direita, um toque fecha todos os cartões abertos, de todas as abas (**Fechar tudo**), ou abre todos (**Abrir tudo**); o aparelho lembra, como no toque em cada um. Nas janelas com dois campos que fecham ou mais, o mesmo fica logo abaixo do título, à direita. Nos Gráficos e no Agora, o mesmo fica no fim de uma linha fina (no Agora, já com um cartão); numa lista e em Tarefas, ao lado da busca, para os grupos e os Concluídos.

**Mudanças sem salvar**: numa janela com **Salvar** (o item, o Personalizar de uma lista, o Alterar vários), se você mudou algo e toca no X, fora da janela ou no Voltar, o app pergunta **Salvar as mudanças?**. **Descartar** fecha sem salvar e **Salvar** salva. Tocar fora da pergunta continua editando; o Voltar de novo fecha sem salvar. Ao salvar, o botão mostra que está salvando e a janela só fecha depois que o Home Assistant guardou tudo; se algo não foi, ela continua aberta com o que você escreveu e diz o que faltou, e tocar em **Salvar** de novo manda só o que faltou. O item novo não espera: sem conexão, ele fica guardado no aparelho (veja **Sem conexão**).

A barra de baixo tem **Agora** (a primeira, onde o app abre; até a 2.59, Sugestões), **Tarefas**, **Adicionar**, **Catálogo** e **Mais**. No celular, arrastar para o lado troca de aba, na mesma ordem.

**Menu do lado**: no computador, o botão ao lado do nome do app recolhe o menu, e a tela ganha a largura. Ficam os ícones, com o número vermelho no canto; passe o mouse para ver o nome da tela. O mesmo botão abre de novo, e o aparelho lembra.

Em **Tarefas**, logo abaixo dos **Filtros**, o **Agrupar por** (que fecha e abre pelo título, como os Filtros; fechado, mostra o escolhido; na primeira vez, os dois vêm fechados no celular e abertos no computador, e o aparelho lembra como você deixou) mostra os itens por **Lista** (de início), por **Prazo** (Atrasados, Hoje, Amanhã, Próximos 7 dias, Mais adiante e Sem prazo, como no Agora) ou, com os cômodos ligados, por **Cômodo** (os sem cômodo ficam no fim) e, com o **De quem é** ligado, por **De quem é** (cada pessoa, depois as listas de todos). Cada grupo começa com o ícone, o nome e quantos itens tem, e fecha num toque no título; o **Fechar tudo** (ou **Abrir tudo**), à direita do Procurar, fecha ou abre todos. A escolha fica guardada no aparelho.

As caixas de seleção (como **Fala para texto**, o horário do aviso ou a lista de um item ao importar) abrem uma janela de baixo para cima com as opções; a atual vem marcada. O Voltar do celular, o **X** ou tocar fora fecham sem mudar nada. No computador, a janela abre no meio da tela, e dá para escolher com as setas e Enter. Nada abre a janela do próprio celular: a data (**Outra data**) abre um mês no visual do app, e os horários vêm de meia em meia hora, sem AM/PM.

**Atalhos no computador**: o **F2** abre o Adicionar; o **F4** toca no botão verde (o **Salvar**, o **Adicionar**) da janela aberta ou, sem janela, no do cartão onde você está. Passando o mouse no botão, ele mostra a tecla. O **F1** põe o cursor no **Procurar** da janela aberta ou da tela; a tecla **/** faz o mesmo na tela e, sem o campo ali, abre o **Buscar**; o **F3** abre a Conversa; o **Ctrl+>** é o **Abrir tudo**, o **Ctrl+<** é o **Fechar tudo** e o **F6** faz o que o botão diz. No computador, o clique numa aba já põe o cursor no **Procurar** dela. O Tab passa pelos campos e botões, mas não pelo **Abrir tudo**, pelo **Fechar tudo**, pelo X das janelas (o **Esc** fecha), pela alça de arrastar nem pela lixeira de uma linha. Com o **Procurar** na tela, a seta para baixo vai dele ao primeiro item da lista e passa por todos; para cima, no primeiro, volta ao campo. As setas para o lado andam entre os botões do item (o círculo de resolver, a chave), e o **Enter** abre. O Tab pula a lista.

**Adicionar e abrir outro**: na janela da tarefa nova, na Nova lista e no que a IA leu (volta para o começo da leitura), este botão (com contorno, ao lado do **Adicionar**) adiciona e deixa a janela aberta, limpa, na mesma lista e no mesmo cômodo, para a próxima. Vale também na janela que o CorrerIA abre.

**Campo obrigatório**: o **Item** tem a borda na cor do app. Tocar em **Salvar** com ele vazio deixa a borda vermelha até você escrever; no computador, o cursor vai para ele; no celular, o teclado não abre sozinho.

**No celular**: o teclado só abre quando você toca num campo. Gravando, o Voltar do celular só para de gravar; com o menu do clipe aberto na Conversa, ele fecha só o menu. A janela do **Falar** tem só o **Pronto**: o X fecha sem mandar nada.

### No computador

Com a tela larga (1000 pixels ou mais, como no InventarIA), as abas de baixo viram uma **barra lateral**, com as telas (Agora, Tarefas, Catálogo, Gráficos, Relatório, Mais) e as **listas**, cada uma com o que falta, com o **Procurar** acima delas. No alto, à direita, ficam a **Conversa**, o **Falar** e **Adicionar item** (o Ler com IA está dentro dele); no **Agora**, o **Procurar** e o **Abrir tudo** (ou **Fechar tudo**) ficam numa linha no alto e, ao lado da folha do caderno, **Atrasados**, **Para hoje**, **Próximo prazo** e **Mais cheia** (Atrasados e Para hoje levam ao cartão deles, logo abaixo; Próximo prazo e Mais cheia abrem a lista). Os itens de uma lista, o **Comece por aqui** (sozinho na linha) e as listas de cada grupo ficam em duas colunas. As janelas (Novo item, editar) abrem no meio da tela. A aba **Tarefas** já abre com o cursor no campo de busca, e a tecla **/** a abre de qualquer tela (como no InventarIA). No celular e no tablet nada muda; lá o teclado não abre sozinho.

## Listas e itens

- Na aba **Catálogo**, as listas com mais itens pendentes vêm primeiro. O **Agrupar por**, embaixo da busca, junta as listas por **De quem é** (com a opção ligada: cada pessoa, depois **De todos**), por **De onde vem** (com o **De onde vem** ligado nas Opções, que junta as listas que vêm do mesmo lugar: "Notas e Rotinas do Alexa To-do list" vira **To-do list** no grupo *Notas e Rotinas do Alexa*, e as outras ficam em **Listas locais**) ou **Nenhum** (um cartão só); a escolha fica no aparelho. Cada grupo fecha e abre pelo título, e o **Abrir tudo** e o **Fechar tudo** ficam ao lado da busca. As desligadas ficam só em **Mais › Listas**, no cartão **Inativas**.
- Numa lista, o **+** da barra de baixo adiciona um item nela; o campo do alto, embaixo do «0 de 18 concluídos», procura nos itens. Tocar no quadrado conclui, com **Desfazer** no aviso de baixo; a alça à direita arrasta para reordenar; os concluídos ficam no último grupo, **Concluídos**, que começa fechado e tem o **Limpar** no fim.
- Tocar num item abre **Editar item**: texto, **Repete**, **Prazo** (Hoje, Amanhã, Sábado, Próx. semana ou **Outra data**, que abre o mês logo abaixo: **‹** e **›** trocam o mês, tocar no nome do mês mostra os meses do ano e um toque no dia escolhe) e, quando a lista aceita, **Horário** (**Dia todo**, **08:00** ou **Outro horário**, de meia em meia hora), **Cômodo** e **Equipamento** (com o InventarIA), **Quem faz** (com **Serviços externos** ligado), **Pontos para quem concluir** (com as Recompensas) e **Lista**, para mover. Só aparece o que a lista e as opções ligadas permitem.
- O **Novo item** abre com o **Item**, a **Lista** e o **Prazo** (e o **Horário**, com um prazo). Os outros campos ficam em **Mais detalhes**: fechado, ele diz o que já foi escolhido, e o aparelho lembra se ele fica aberto. (2.183.0)
- Os botões de baixo de cada janela (**Salvar**, **Adicionar**, a lixeira) ficam sempre à vista, presos no fim dela. (2.183.0)
- Os campos de texto (o item, as **Observações**, o **Colar mensagem**) aumentam puxando o canto de baixo, e o tamanho fica guardado no aparelho: abertos de novo, voltam como você deixou (como nos outros apps da família). A caixa da Conversa cresce sozinha e fica de fora.
- **A data escrita no nome** (2.186.0): no Novo item, «ligar para o dentista sexta às 10h» já vem com o prazo. O trecho fica pintado no campo, e embaixo aparece o prazo que o app entendeu; ao adicionar, o trecho sai do nome. Um toque nesse prazo desfaz: a data fica no nome, e o item, sem prazo. Valem hoje, amanhã, depois de amanhã, os dias da semana, «dia 15», «15/01», «15 de janeiro», «daqui a 3 dias», «semana que vem», «fim de semana», «mês que vem», «fim do mês» e a hora («às 10h», «às 3 da tarde», «ao meio-dia»). O que parece parte do nome fica nele, como «pão de segunda», «segunda via» e «toda sexta». Funciona sem IA e sem internet. Com um prazo já escolhido nos botões, o app não mexe em nada.
- **Lembrar alguém** (2.187.0): em **Editar item**, o botão abre as pessoas da casa que têm o celular ligado no Home Assistant. A escolhida recebe «Ana lembrou», com o nome da tarefa e **Concluir** e **Mais tarde (1 h)** no próprio aviso. É um lembrete por tarefa a cada hora, e o aviso sai do celular quando a tarefa é feita em qualquer lugar.
- **Passos** (2.188.0): no **Novo item** (em **Mais detalhes**) e no **Editar item**, escreva um passo por linha ou cole a lista inteira. Na lista, a tarefa mostra quantos já foram («3 de 7»), e um toque nela abre a janela **Passos**, com cada um para riscar, o **Editar item** e o **Concluir**. Quando uma tarefa que se repete volta, os passos voltam sem riscos. Eles ficam no ResolvIA: a Alexa e a lista do Home Assistant mostram só o nome da tarefa. No **Trazer** do CronologIA, vão para as observações da rotina.
- As **Observações** ficam logo acima de **Lista**, no fim da janela, e fecham e abrem num toque no título, como os campos de escolha. Fechado, um campo mostra ao lado do título o que está escolhido ou escrito (**Lista · Casa**, **Prazo · Amanhã**, **Onde · Casa**, **Observações ·** o começo do texto).
- Nas linhas dos itens, as etiquetas ficam duas por linha, do mesmo tamanho; um nome comprido termina em reticências.
- **Observações** pode ser desligado em **Mais › Configurações › Opções › Exibição**: o campo some do **Novo item** e do **Editar item**, a não ser num item que já tem observações (para ver ou apagar). As observações que já existem continuam aparecendo nas listas.
- Um link vira uma etiqueta curta: `Ver sobre: https://github.com/fulano/projeto` mostra `fulano/projeto`.
- Para mudar o nome, a cor, o ícone, de quem é e os prazos de uma lista, use **Mais › Listas** e toque na lista (**Personalizar**). Ali também fica a chave que esconde a lista do início. O **Limpar** dos concluídos fica no fim da lista.
- **Cor** e **Ícone** (em Personalizar): cada cor é um botão com o nome dela. A primeira escolha de cada um é **Sem cor** (a lista nas cores do tema) e **Sem ícone** (sem o quadrinho); **Padrão** volta à cor e ao ícone automáticos.
- **De quem é** (em Personalizar, com **Mais › Configurações › Opções › Exibição › De quem é** ligado; quem já tinha uma lista de uma pessoa começa com ele ligado): **Todos** (o padrão) ou uma pessoa da casa. Desligado, o De quem é some do Personalizar e das Tarefas e todas as listas valem para todos; o que estava escolhido fica guardado. O aviso de prazos de uma lista com dono vai só para o celular dessa pessoa, e no CronologIA (1.53.0 ou mais novo) ela só aparece para essa pessoa. Se o CronologIA já tinha o dono de alguma lista, ele vem sozinho, uma vez. Com o CronologIA (1.213.0 ou mais novo), cada pessoa aparece na cor escolhida lá, em **Mais › Família** (2.169.0): o pontinho no botão e, marcado, o fundo e a borda nessa cor; vale também nos Filtros de Tarefas, no **Quem recebe** do aviso de prazos, no **Quem fez?** e no **Agrupar por › De quem é**.

### Mover vários itens de lista

Segure um item (ou toque em **Selecionar**, ao lado da contagem) para selecionar: toque nos outros que vão junto, ou em **Todos**, e depois em **Mover**. Cada item vai com o prazo, a repetição, os pontos, os cômodos, os equipamentos, quem faz e os anexos. O **Alterar** abre a mesma janela de Tarefas. Na lista que apaga, o **Apagar** (em vermelho, ao lado do Mover e do Alterar) apaga os marcados de uma vez, depois de perguntar; o **Desfazer** põe de volta cada um com tudo o que tinha: a repetição, os pontos, os cômodos, os equipamentos, quem faz e os anexos. O **×** sai da seleção.

**Agrupar por** (embaixo do Procurar item): **Prazo** (de início), **Cômodo** (com Usar cômodos) ou **Quem faz** (com Serviços externos). Arrastar para mudar a ordem vale dentro do grupo quando ele segue a ordem da lista (por Cômodo, por Quem faz e no Sem prazo). Cada grupo mostra quantos itens e fecha num toque no título, e o **Fechar tudo** (ou **Abrir tudo**) fica à direita do Procurar item; a escolha vale para todas as listas e fica no aparelho.

### Sem conexão

Com o app já aberto, o celular pode ficar sem sinal (no mercado, na garagem). O item que você adicionar ou marcar fica guardado no aparelho, no cartão **Vai quando a conexão voltar**, que aparece no **Agora**, em **Tarefas** e na lista dele. Quando a conexão volta, vai tudo sozinho, uma vez só, com o prazo, a repetição, os pontos, os cômodos, os equipamentos e quem faz. Se você fechar o app antes, ele manda na próxima vez que abrir.

- Um toque no item novo abre a janela dele, para mudar antes de ir. O **X** desiste: o item novo não vai, e o que estava marcado volta a ficar como era.
- O que outra pessoa já concluiu ou apagou não é mandado. O item que repete e já voltou com outro prazo não é concluído de novo.
- O que não for aceito (a lista não existe mais, por exemplo) fica no cartão com o motivo e o **Tentar de novo**, e conta no número vermelho do **Agora**.
- Num aparelho usado por mais de uma pessoa, cada uma vê e manda só o que é dela.
- **Editar**, **Apagar**, **Mover**, **Adiar** e os anexos precisam da conexão: a janela fica aberta com o que você escreveu e diz o motivo.

### Tarefas

A aba **Tarefas** abre com todos os pendentes das listas que aparecem (as ocultas ficam fora), separados por lista, como no InventarIA. Digitar procura no texto e nas observações, sem ligar para acentos nem para a ordem das palavras. Em **Filtros** ficam **Concluídos**, **Serviços externos** (acha por quem faz; só com **Serviços externos** ligado em Opções) e, com o InventarIA, **Cômodos** e **Equipamentos** (acha pelo nome ou pela zona; só aparecem com **Usar cômodos** e **Usar equipamentos** ligados). Quando alguma lista é de uma pessoa (**Personalizar › De quem é**), o **Filtros** ganha **De quem é**: **Todos** mostra todas as listas; uma pessoa mostra as listas dela junto com as de todos (as sem dono), sem as das outras pessoas. Abre sempre em quem está usando o app (as listas dela e as de todos); outra escolha vale até fechar o app.

**Selecionar** (ao lado da contagem, ou segurando um item) escolhe vários pendentes, de listas diferentes (o Voltar do celular ou sair da tela desfaz a seleção); **Todos** pega os que estão à vista (com o que foi digitado). **Alterar N itens** abre uma janela com **Prazo** (e o **Horário**), **Cômodo**, **Equipamento**, **Quem faz** e **Lista** (mover), cada um começando em **Manter**: só muda o que você escolher, e cada campo só aparece com a opção dele ligada (**Controlar prazos**, **Usar cômodos**, **Usar equipamentos**, **Serviços externos**). O que uma lista não aceita fica como estava: prazo numa lista sem datas, mover de uma lista que não apaga e, numa tarefa com equipamento, o cômodo (que vem dele). O aviso no fim diz quantos mudaram. Ao lado do Alterar, o **Apagar** apaga os marcados de uma vez, de todas as listas que apagam, depois de perguntar; o **Desfazer** põe de volta. Manutenções e rotinas do CronologIA não entram (mude por lá).

No **Catálogo**, o **Procurar nas listas** filtra as listas pelo nome, ali mesmo.

## Falar

O **microfone** no alto da tela, à direita (no Agora, no Catálogo, nas outras telas e dentro de cada lista): toque, fale os itens ("Comprar pilhas, trocar a lâmpada da sala e ligar para o encanador") e toque de novo. O Home Assistant transcreve com a **fala para texto do Assist** (Configurações › Assistentes de voz; com o Home Assistant Cloud já vem pronta, em português), e a IA separa os itens (sem IA, o app separa por vírgulas e "e"). Para usar outro motor de fala (Whisper, Google…) sem mexer no assistente de voz do Home Assistant, escolha em Mais › Configurações › Integrações › **Falar**. Com o **CorrerIA** ligado e a chave do Gemini lá, a **Fala para texto** tem também o **Gemini (pelo CorrerIA)**. O áudio vai para o Google; no nível grátis, o Google usa o áudio para melhorar os produtos dele. Você confere e adiciona: a IA sugere a lista de cada item (dentro de uma lista, na dúvida, fica nela) e dá para trocar item por item. Até 2 minutos por vez. O microfone só aparece quando o Home Assistant tem fala para texto; o navegador ou o app do celular pede permissão na primeira vez.

## Conversa com a IA

O botão de balão, ao lado do microfone, abre uma conversa com a IA. Pergunte sobre a tela em que está ("o que é mais urgente aqui?"), sobre as listas ("o que está atrasado?") ou sobre qualquer outro assunto; dá para escrever ou tocar no microfone e falar. Ela conhece as listas visíveis e os itens pendentes, com prazo, pontos, cômodo e equipamento.

Pedindo para mexer nas listas ("adiciona pilhas e lâmpada na lista Casa", "conclui passar pano"), ela mostra cada ação num cartão e só faz quando você toca em **Fazer** (ou **Fazer todas**). A conversa continua ao fechar e abrir a janela (o Voltar do celular fecha); **Nova conversa** começa outra. Com **Usar IA** desligado, o botão não aparece. Cada mensagem conta em **Uso da IA** como Conversa.

O **clipe**, à esquerda da caixa, manda junto fotos e PDFs, até 6 por mensagem: **Tirar foto** (a câmera do Digitalizar com IA, várias fotos seguidas), **Escolher fotos** (a galeria, várias de uma vez) ou **Escolher arquivo** (fotos e PDFs, vários de uma vez). Embaixo dos arquivos, o **Adicionar mais** abre o mesmo de novo. Com um arquivo e a caixa vazia, o **Falar** fica ao lado do **Enviar**: o que você fala vai junto com os arquivos. No app do Home Assistant no Android, a galeria e os arquivos vêm um de cada vez; use o Adicionar mais para o seguinte. No computador, o **Ctrl+V** com uma foto ou um PDF copiado também anexa, como o clipe; um texto colado vai para a caixa. A IA olha o arquivo para responder e pode propor adicionar os itens que vê. Na conversa fica só o nome do arquivo. O botão redondo da direita é o microfone com a caixa vazia e vira o Enviar quando você escreve ou escolhe um arquivo. Ouvindo, ele vira o **Pronto** (manda o que foi dito) e o clipe dá lugar ao **Cancelar** (para o microfone sem mandar nada).

**Perguntas prontas**: na conversa vazia aparecem 6 perguntas para tocar (só as do que está ligado); o botão ✨ ao lado da caixa abre as mesmas a qualquer momento. Em **Editar perguntas**, toque numa pergunta para mudar o texto, o ✕ tira uma pergunta e **Adicionar** põe outra; **Padrão** volta às de exemplo. Embaixo, **Mais perguntas (20)**: um toque põe a pergunta na lista. **Perguntas prontas** e **Mais perguntas** fecham e abrem num toque no título. Fica tudo guardado no aparelho.

A IA sabe quem está usando o app e de quem é cada lista, e vê as tarefas pendentes (com o prazo, os pontos, o cômodo, o equipamento, as observações e a repetição) e as concluídas.

## Importar de mensagem ou foto

No botão **Adicionar** (ou no ícone ao lado do campo de adicionar de uma lista) há três botões, em **Fotos e mensagens**, logo abaixo do **Item**:

- **Colar mensagem**: cole uma mensagem do WhatsApp, e-mail ou anotação ("amor compra leite, ovos e café"). A IA separa os itens.
- **Escolher fotos ou PDF**: prints ou fotos de listas da galeria, ou um PDF (uma lista, um orçamento). No app Android do Home Assistant é uma foto por vez (limitação da versão atual do app); use **Mais fotos** na revisão para juntar outras.
- **Digitalizar com IA**: abre a câmera dentro do ResolvIA para fotografar uma lista em papel, mesmo escrita à mão. Dá para tirar várias páginas e usar a lanterna. Na primeira vez, o celular pede permissão de câmera para o app do Home Assistant.

Você revisa os itens (dá para corrigir, desmarcar ou incluir linhas). Embaixo de cada um fica a lista para onde ele vai, sugerida pela IA (comprar leite → a lista de compras, consertar a pia → Casa), e, com o InventarIA, o cômodo e o equipamento; toque para trocar. **Todos em** manda todos para uma lista só.

### IA

**Usar IA** (em **Mais › Configurações › Integrações › IA**) liga ou desliga tudo o que usa IA. Ligada, dá para escolher uma IA do Home Assistant **Para conversar** (a Conversa, o Falar, as mensagens coladas e as sugestões) e outra **Para ler fotos e PDFs** (Escolher fotos ou PDF, Digitalizar com IA e a Conversa com uma foto ou um PDF; começa **Igual à de conversar**). Assim uma IA mais barata, como o Claude Haiku, responde as perguntas, e uma mais caprichada, como o Claude Sonnet, lê as fotos. No Home Assistant, cada uma é uma tarefa de IA da integração (por exemplo, Anthropic › Adicionar tarefa de IA), com o seu modelo. Desligada, somem o **Colar mensagem**, o **Escolher fotos ou PDF** e o **Digitalizar com IA** (no Adicionar), o **Falar**, a **Conversa**, o **Sugerir com IA** e o **Uso da IA**, e o app não chama a IA. Começa ligada.

**Claude e Gemini pelo CorrerIA** (2.163.0): com o **CorrerIA** ligado aqui (**Mais › Configurações › Integrações › CorrerIA**) e, no app CorrerIA, a chave do Claude ou do Gemini com **Os apps podem usar estas chaves** ligado, as caixas **Para conversar** e **Para ler fotos e PDFs** mostram também **Claude (pelo CorrerIA)** e **Gemini (pelo CorrerIA)**, ao lado das IAs do Home Assistant. A chave fica só no CorrerIA: o ResolvIA pede por ele, com a chave da ligação dele com o CorrerIA, e as fotos e os PDFs vão junto (até 5 de cada vez, 20 MB ao todo). O limite de pedidos de cada app (o padrão é 200 por dia) fica no CorrerIA, em **Configurações › Integrações › Chaves para os apps**. Se o CorrerIA for desligado aqui ou a chave sair de lá, o cartão diz que a IA escolhida não está mais disponível e o app fica sem IA até você escolher outra: nunca troca de IA sozinho. Na caixa, ela continua escolhida, só pelo nome, que cabe inteiro no celular (2.163.1); o porquê fica no alto do cartão. Os avisos: «Limite do dia no CorrerIA, tente em …», «O CorrerIA não deixou: confira Chaves para os apps no CorrerIA» e «A IA pelo CorrerIA não respondeu». No **Uso da IA**, essas chamadas aparecem como **Claude pelo CorrerIA** e **Gemini pelo CorrerIA**, com os tokens e o custo estimado (em dólar) que o CorrerIA informa; o consumo de todos os apps fica no **Uso da IA** do CorrerIA.

**Uso da IA** (logo abaixo, em Mais › Configurações › Integrações): cada mensagem, foto, sugestão ou conversa é um pedido à IA do Home Assistant. Como o Home Assistant não informa tokens nem custo, o ResolvIA conta os pedidos e estima os tokens pelo tamanho do texto (uns 4 caracteres por token). Mostra hoje, os últimos 7 dias e o mês, um gráfico por dia (toque numa barra para ver o dia), a dobra **Onde ver o consumo e o saldo** (fechada de início) com o link para o consumo exato de cada IA em uso (a de conversar e a de ler fotos): o Gemini no Google AI Studio, o Claude no Claude Console (o saldo dos créditos, em Billing) e a OpenAI no painel dela; e, no fim, os **Últimos pedidos**, cada um com o nome do tipo (Ler mensagem colada, Ler fotos e PDF, Ler anexo da tarefa, Ler arquivo pelo CorrerIA, Sugestões de tarefas para começar e Conversa por chat; os mesmos nomes vão para o Uso da IA do CorrerIA, como «ResolvIA: Ler fotos e PDF»). Os números ficam em `/data/uso_ia.json` (120 dias). No computador, o cartão ocupa a largura toda: o histórico à esquerda e os **Últimos pedidos** à direita, já abertos (2.171.0).

**Sensores no Home Assistant** (no fim de Integrações, desligado por padrão): ligado, o app cria estes sensores, para painéis e automações. Desligado, o app apaga todos.

- `sensor.resolvia_atrasados`: quantas tarefas estão atrasadas, com cada uma (a tarefa, a lista e o prazo) nos atributos. Com **De quem é** ligado, cada tarefa diz de quem é a lista (`quem`; vazio numa lista de todos), e `por_pessoa` diz quantas atrasadas cada pessoa tem, como `{"Ana": 2, "Beto": 1}` (2.164.0);
- `sensor.resolvia_vence_hoje`: quantas vencem hoje, com o horário de cada uma (e o `quem`, com De quem é ligado);
- `sensor.resolvia_paradas`: quantas tarefas estão na lista há mais de 30 dias, as mesmas paradas dos Gráficos, com a tarefa, a lista e desde quando (`desde`), da mais velha para a mais nova (2.164.0);
- `binary_sensor.resolvia_compras`: ligado quando uma lista de compras (a de ícone de carrinho, ou com compra, mercado ou feira no nome) tem algo para comprar, com os itens nos atributos;
- `sensor.resolvia_ia_hoje`: os pedidos à IA de hoje, com os erros, o limite e os tokens estimados. Com a IA desligada (Usar IA), esse sensor não é criado.

Os três que contam tarefas têm `state_class: measurement`: o Home Assistant guarda o histórico longo e desenha o gráfico de estatística (2.164.0). Quando o Home Assistant reinicia, ele esquece os sensores; o app confere a cada 5 minutos e, se um sumiu, manda todos de novo (2.164.0).

Valem as listas que aparecem (as ocultas e as de datas só como informação ficam de fora); com **Controlar prazos** desligado, os dois sensores de prazo saem do Home Assistant (2.160.0); ficam o de paradas e o de compras. Exemplos de automação: ao chegar em casa, se `sensor.resolvia_atrasados` for maior que 0, a Alexa avisa quantos são; ao entrar na zona do mercado, com `binary_sensor.resolvia_compras` ligado, o celular recebe os itens (`{{ state_attr('binary_sensor.resolvia_compras', 'itens') | map(attribute='item') | join(', ') }}`).

Um exemplo com o `por_pessoa`: quando Beto chega em casa com tarefas atrasadas nas listas dele, só o celular dele recebe o aviso.

```yaml
automation:
  - alias: "Beto chegou com tarefas atrasadas"
    triggers:
      - trigger: state
        entity_id: person.beto
        to: home
    conditions:
      - condition: template
        value_template: "{{ (state_attr('sensor.resolvia_atrasados', 'por_pessoa') or {}).get('Beto', 0) > 0 }}"
    actions:
      - action: notify.mobile_app_celular_do_beto
        data:
          message: "{{ state_attr('sensor.resolvia_atrasados', 'por_pessoa')['Beto'] }} tarefas atrasadas nas suas listas do ResolvIA."
```

O ResolvIA não tem IA própria e não guarda chave de API. Ele usa a ação `ai_task.generate_data` do Home Assistant, então funciona com a integração de IA que você configurar lá, e dá para trocar quando quiser:

| Integração | Observação |
|---|---|
| Anthropic (Claude) | Precisa de chave da API da Anthropic. Lê fotos. |
| OpenAI | Precisa de chave da API da OpenAI. Lê fotos. |
| Google Gemini | Costuma ter uma cota gratuita. Lê fotos. |
| Ollama | Roda um modelo local na sua rede, sem custo e sem mandar nada para fora. Para fotos, use um modelo que entenda imagens (por exemplo `qwen2.5vl` ou `gemma3`). |

Para configurar:

1. Em **Configurações > Dispositivos e serviços > Adicionar integração**, escolha a integração e siga os passos.
2. Na página da integração, adicione uma **tarefa de IA** (AI Task). Para ler fotos, escolha um modelo que entenda imagens.
3. No ResolvIA, abra **Mais › Configurações › Integrações › IA** e escolha essa IA em **Para conversar** (e, se quiser outra para fotos, em **Para ler fotos e PDFs**). "Padrão do Home Assistant" usa a IA preferida definida em **Configurações > Sistema > Geral**. Toque em **Verificar de novo** para conferir se ela está pronta.

Na hora da leitura, o app copia a foto por alguns segundos para `media/resolvia/ia-temp`, chama a IA pelo Home Assistant e apaga a cópia em seguida.

Sem IA configurada, a mensagem colada é separada por linhas, vírgulas e "e"; só a leitura de fotos fica desligada.

## Tarefas que voltam sozinhas

Ligue em **Mais › Configurações › Opções › Repetição › Repetir tarefas** (numa instalação nova começa desligado; quem já tinha repetições continua com ela ligada). Depois, abra um item e escolha em **Repete** um destes jeitos:

- **Depois de concluir**: volta N dias depois de feita (todo dia, 2 ou 3 dias, 1 ou 2 semanas, 1 mês ou outro número de dias).
- **Dias da semana**: volta no próximo dia marcado (D S T Q Q S S), como o lixo reciclável toda segunda.
- **Todo mês**: volta todo mês naquele dia, como uma conta no dia 5. O dia 31 vira o último dia num mês mais curto.
- **Todo ano**: volta no mesmo dia e mês, como o IPTU em 10 de janeiro. O 29 de fevereiro cai no dia 28 nos anos sem ele. (2.183.0)
- **De meses em meses**: volta a cada 6 meses (ou outro número, até 120), num dia do mês, como o filtro e a vacina. A conta parte do prazo escolhido. (2.183.0)

Com qualquer um deles, a chave **Somente dias úteis** (2.158.0) leva a volta que cairia num sábado, num domingo ou num feriado nacional para o dia útil seguinte: **Todo dia** vira todo dia útil, e a conta do dia 2 que cai em Finados volta no dia 3. Os feriados vêm da BrasilAPI uma vez por ano, guardados em `/data/feriados.json`, só com **Controlar prazos** ligado e alguma tarefa em **Somente dias úteis** (2.160.0); sem isso ou sem internet, o app calcula as datas fixas e, pela Páscoa, o Carnaval, a Sexta-feira Santa e o Corpus Christi. O prazo que cai num feriado mostra o nome dele ao lado da data.

Menos no **Depois de concluir**, a tarefa volta no dia certo do calendário, não importa quando foi feita. Numa lista com prazos, ela volta no dia seguinte ao que foi feita, já com o próximo dia como prazo; sem prazos, volta no próprio dia. O próximo dia conta a partir do prazo: a conta de 10 de novembro, paga no dia 2, volta para 10 de dezembro. Feita com semanas de atraso, ela vai para o próximo dia que ainda não passou, sem voltar já atrasada. Num item sem prazo, o prazo já vem preenchido com o primeiro dia.

As tarefas que se repetem aparecem no quadro logo abaixo da chave, com a lista e quando cada uma volta; o **X** para de repetir.

Para desligar com repetições já criadas, o app avisa quantas são e que **serão apagadas**; confirmando, ele apaga todas e desliga (os itens continuam nas listas, só não voltam mais sozinhos). Repetições que ficaram "pausadas" de versões anteriores aparecem em Mais › Configurações › Opções › Repetição com o botão **Apagar**. Para uma rotina com horário na agenda da casa, use a **Rotina da casa** do CronologIA.

Exemplo: "Passar pano" com **3 dias**. Você conclui no domingo e ele volta como pendente na quarta, logo no começo do dia. Se a lista aceita datas, ele volta com prazo **Hoje**.

- Funciona mesmo se você concluir pela Alexa, pela tela padrão do HA ou por automação.
- Se os concluídos forem apagados antes da hora, o item é criado de novo.
- Desmarcar o item antes da hora cancela a volta daquela vez.
- Apagar um item pendente remove a repetição dele.
- Todas as repetições aparecem em **Mais › Configurações › Opções**, e as próximas voltas em **Agora → Voltam sozinhas** (com Controlar prazos ligado).
- No card **Tarefas** do CronologIA (1.10.1 ou mais novo), as tarefas aparecem nessa ordem de frequência: primeiro as de todo dia, depois as de 2 dias, e assim por diante; as que não se repetem ficam por último.

## O que dá para fazer em cada lista

Depende da integração da lista. A Lista de tarefas local aceita tudo (prazo, horário, observações, reordenar). A Shopping list aceita reordenar mas não prazos. As listas da Alexa aceitam adicionar, editar e apagar. O ResolvIA mostra só o que cada lista suporta, com duas exceções: o prazo (veja **Prazo nas listas sem data**, em Prazos) e as observações.

**Observações nas listas sem observações**: nas listas cuja integração não aceita observações (a Shopping list, as da Alexa), as **Observações** ficam guardadas no próprio ResolvIA, pelo nome da tarefa, como o prazo. Elas aparecem na tarefa, no **Editar**, em **Tarefas** e no CorrerIA, e a IA lê e escreve nelas. Ficam fora do app da Alexa e da tela de listas do Home Assistant. A tarefa concluída fica com as observações; apagada, em qualquer lugar, perde as observações. Renomeada aqui, leva as observações junto. Movida para uma lista que aceita observações, as observações vão para o Home Assistant. Entram no exportar e no backup, e saem no **Começar do zero**.

## Recompensas (pontos)

Com o **CronologIA** no mesmo Home Assistant, a integração com o ResolvIA ligada lá (CronologIA › Mais › Integrações › Tarefas do ResolvIA › Usar a integração, desligada por padrão desde a 1.16.0) e o placar ligado (CronologIA › Recompensas), as tarefas daqui podem valer pontos:

1. Em **Mais › Configurações › Integrações › Recompensas**, ligue **Usar recompensas** (começa desligado; desligado, o card mostra só a chave e nada vai para o placar). Ligado, aparece se o placar do CronologIA foi encontrado, quem participa e para quem vão os pontos neste usuário.
2. Abra uma tarefa e escolha **Pontos para quem concluir** (+5, +10, +20, +30, +50 ou outro valor). A tarefa passa a mostrar os pontos (**+10**, em dourado) do lado do nome, como no CronologIA: na lista, em Tarefas e no Agora.
3. Ao concluir, os pontos vão para o placar: para a pessoa ligada ao seu usuário do Home Assistant, ou para quem você escolher em **Quem fez?**. Com duas pessoas no placar, o aviso de baixo tem **Foi** e o nome da outra, para trocar; desmarcar a tarefa tira os pontos do dia.

Os pontos ficam pelo nome da tarefa em cada lista, então valem também quando uma tarefa que se repete volta. A mesma tarefa no mesmo dia conta uma vez só, mesmo concluída no CronologIA. Concluir pela Alexa ou pela tela padrão do Home Assistant não dá pontos (o app não sabe quem foi).

Com o CronologIA fechado (uma atualização, por exemplo), os pontos esperam ele abrir, se faz menos de 2 dias que ele fechou. Precisa do CronologIA 1.232.4 ou mais novo. O que espera não vai no backup, e o **Começar do zero** tira.

## Serviço externo

No item, **Quem faz** diz se é com vocês (**Nós mesmos**) ou um **Serviço externo**: uma pessoa ou empresa de fora vai fazer (eletricista, assistência técnica, diarista). Dá para escrever quem, ou deixar em branco. Aparece em todas as listas. A tarefa ganha uma etiqueta anil com o capacete e o nome; a busca de **Tarefas** acha por quem faz (ou por "serviço externo"), com **Filtros › Serviços externos** ligado (vem ligado); mover a tarefa leva junto; e o **Sugerir com IA** e a **Conversa** sabem que o que vocês fazem é chamar, marcar ou cobrar.

Para não usar, desligue **Mais › Configurações › Opções › Quem faz › Serviços externos**: somem o **Quem faz** do item, as etiquetas, o filtro de **Tarefas** e o gráfico **Quem faz**, e a IA não fica sabendo quem faz. O que já estava marcado fica guardado (e acompanha a tarefa se ela mudar de nome ou de lista); religando, volta tudo.

## Cômodos e equipamentos (InventarIA)

Com o **InventarIA** (1.14.0 ou mais novo) no mesmo Home Assistant, ligue **Mais › Configurações › Integrações › InventarIA › Usar cômodos** (desligado por padrão). A partir daí:

- cada tarefa pode ter um **cômodo** (Cozinha, Sala…), escolhido no item, ou vários (passar pano na sala e na cozinha): cada cômodo liga e desliga, **Todos** marca a casa inteira (tocado de novo, desmarca) e **Nenhum** limpa. Eles aparecem como etiquetas embaixo da tarefa; com todos marcados, uma só: **Todos os cômodos**;
- ao ler com IA (mensagem, foto ou Falar), a IA sugere o cômodo de cada item na revisão, e dá para trocar (também por **Todos os cômodos**);
- o **Sugerir com IA** considera os cômodos e junta o que dá para fazer no mesmo lugar;
- o **CronologIA** mostra o cômodo das tarefas e pede o cômodo em **Novo › Tarefa**;
- cada cômodo aparece na cor escolhida no InventarIA (2.169.0): a etiqueta na tarefa, como a da lista, o pontinho nos botões (marcado, o fundo e a borda nessa cor), o grupo do **Agrupar por › Cômodo** e a barra do gráfico **Por cômodo**. Sem cor (um InventarIA mais antigo), o cômodo aparece com a porta, como antes.

Com **Usar equipamentos** ligado (InventarIA 1.15.0 ou mais novo), cada tarefa pode apontar também para itens do InventarIA (equipamentos, móveis), um ou vários (**Outro equipamento**), buscados entre os do cômodo e os dos outros. A lista mostra os 10 primeiros, e o **Ver mais** traz o resto (2.142.0). Com equipamento, o cômodo fica bloqueado: é o dos equipamentos, um ou vários, e acompanha o item que muda de cômodo no InventarIA. Na lista, com um equipamento aparecem o cômodo e o equipamento; com vários, uma etiqueta só, **Vários equipamentos** (e, com vários cômodos, **Vários cômodos**); quais são, abrindo a tarefa. A IA sugere o equipamento na leitura e o considera no Sugerir com IA, e o CronologIA mostra e pede o equipamento no Novo › Tarefa.

**Fotos**: no Novo item, em **Mais detalhes**, ficam dois campos: **Fotos e mensagens** (a IA lê a mensagem ou a foto e separa os itens) e **Anexos**, com **Tirar foto** (a câmera do app, a mesma do Digitalizar com IA) e **Escolher arquivo** (no app do Home Assistant no Android, um de cada vez), só para guardar a foto com o item, até 6. No Editar item, os mesmos **Anexos** ficam logo abaixo do Item. A tela diminui cada foto antes de guardar. Na lista, a tarefa mostra quantas fotos tem; na janela, um toque na foto abre ela grande e o ✕ tira. As fotos ficam no Home Assistant (em `/data/fotos`, dentro do backup dele) e acompanham a tarefa ao renomear ou mover. Elas vão no .zip do Exportar e do Backup (a pasta fotos) e voltam no Importar e no Restaurar; não vão para a IA. Pelo CorrerIA (1.17.0), uma foto mandada no WhatsApp ou na Conversa dele com um pedido como "põe na tarefa do piso" também fica guardada na tarefa. Desde a 2.141.0, criar ou mudar uma tarefa pelo CorrerIA com fotos na mensagem («cadastra a tarefa trocar a lâmpada», com a foto) guarda as fotos na tarefa, até 6. O Colar mensagem abre por cima do Novo item; o Escolher fotos ou PDF e o Digitalizar com IA abrem a galeria e a câmera direto, e o que a IA leu aparece por cima do Novo item. O Voltar, o X e a seta voltam para ele. No Ler com IA, o Voltar do Colar mensagem e das fotos volta para as opções.

**Anexos** (2.161.0): o campo Fotos virou **Anexos**: as fotos e os PDFs de uma tarefa (um boleto, uma guia, uma conta, um orçamento, um manual, uma nota fiscal, o último comprovante de uma tarefa que se repete), até 6 por item e 15 MB cada. **Tirar foto** abre a câmera; **Escolher arquivo**, uma foto ou um PDF. A foto fica menor antes de ir; o PDF vai como está. O app confere o que o arquivo é pelo começo dele (PDF, JPG ou PNG), não pelo nome. Cada anexo mostra o nome que o arquivo tinha, o tipo, o tamanho e a data, com:

- **Baixar**: o arquivo com o nome que tinha;
- **Apagar**: pergunta antes; um anexo já salvo sai do item na hora;
- **Ler com a IA** (só com **Usar IA** ligado): a IA lê o anexo e sugere o **Item** e o **Prazo** (o vencimento de um boleto ou de uma guia, com **Controlar prazos** ligado); cada sugestão tem o seu **Usar**, e nada muda sem ele (e sem o Salvar). Com o prazo, os avisos de sempre lembram. A IA não devolve número de série, IMEI, telefone, CPF, cartão, conta de banco nem a linha digitável, e o app tira de novo o que vier assim;
- **Mandar ao Gemini Notebook** (só com o CorrerIA ligado aqui e conectado ao Gemini Notebook lá, e com o anexo já salvo): uma cópia vai para `share/resolvia/notebook/entrada` e o CorrerIA manda; embaixo do nome aparece como foi (**Na fila do CorrerIA**, **Enviado ao Gemini Notebook em 13/12** ou o erro).

Os anexos ficam no mesmo lugar das fotos (`/data/fotos`, com o nome que o arquivo tinha guardado à parte, nunca no caminho), vão no .zip do Exportar e do Backup (a pasta fotos) e voltam no Importar e no Restaurar. Um anexo sai na hora em que você o tira; os de um item apagado e o que sobrou de uma janela fechada sem salvar saem depois de 30 dias (assim, o **Desfazer** do aviso devolve o item com os anexos). As listas, os responsáveis, os pontos, os cartões do Agora e o histórico não têm anexos. O CorrerIA vê só os nomes (a ferramenta **anexos**), nunca o conteúdo; para ler um arquivo, a pessoa manda na conversa.

**Nenhum, Casa ou Bens**: quando o InventarIA tem a área **Bens** (casa, terreno, carro: o que fica fora de casa) e **Usar bens** está ligado aqui (em **Integrações › InventarIA**; desligado de início, e preso, dizendo por quê, se o InventarIA não usa bens), o item pergunta primeiro onde (o Usar bens também liga sozinho, sem os cômodos e os equipamentos: aí o item tem só **Nenhum** ou **Bens**). **Nenhum** (onde um item novo começa) não mostra cômodo nem equipamento; **Casa** mostra os cômodos da casa e os equipamentos dela; **Bens** mostra os bens (**Bem**) e o item fica na área Bens (sem cômodo para escolher). O Bens não aparece como um cômodo da lista, nem no **Todos**. O item de um bem abre em Bens. O CronologIA (1.76.0 ou mais novo) faz o mesmo no **Adicionar › Tarefa**.

No **InventarIA** (1.48.0 ou mais novo), a ficha de cada item mostra as tarefas abertas ligadas a ele e cria uma nova (**Nova tarefa**), já ligada ao item: as listas aparecem como aqui (os mesmos nomes e cores, sem as desmarcadas em Mais › Listas) e o prazo só é pedido com **Controlar prazos** ligado e numa lista que aceita data.

Em **Tarefas**, digitar o cômodo ou o equipamento (o nome ou a zona) traz as tarefas ligadas a eles; em **Filtros**, os botões **Cômodos** e **Equipamentos** ligam e desligam isso (só aparecem com a opção ligada).

Na ficha de um item do InventarIA (1.152.0 ou mais novo), **Nova tarefa** abre esta mesma janela **Novo item**, já com o item escolhido (e o Onde e o cômodo dele). Para isso o ResolvIA precisa ter sido aberto uma vez depois de atualizar: é quando ele aprende o próprio endereço. Tocar numa tarefa da ficha (InventarIA 1.156.0 ou mais novo) abre a janela **Editar item** dela; o ✓ ao lado conclui a tarefa sem sair do InventarIA.

Os cômodos e os itens vêm do InventarIA (só leitura, pela rede interna dos apps, com a chave que ele grava em `share/inventario`). O ResolvIA guarda os cômodos e os equipamentos de cada tarefa pelo nome dela, junto com os pontos, e eles entram no exportar e no backup.

## Levar uma lista para o CronologIA

No CronologIA 1.13.0 ou mais novo, **Mais › Integrações › Tarefas do ResolvIA › Trazer uma lista para o CronologIA** transforma as tarefas de uma lista daqui em **Rotinas da casa** de lá. As que se repetem viram "Depois de feita" com os mesmos dias, e os pontos vão junto. As tarefas levadas saem da lista daqui, e o ResolvIA tira a repetição, os pontos, o cômodo e o equipamento delas, para não voltarem sozinhas. Com o ResolvIA fechado nessa hora, ele faz isso ao abrir, e também guarda o prazo e o cômodo de uma tarefa criada lá (CronologIA 1.232.4 ou mais novo).

## Manutenções e rotinas do CronologIA

No CronologIA 1.10.0 ou mais novo, **Mais › Integrações › Tarefas do ResolvIA › Levar para o ResolvIA** coloca as manutenções e as rotinas da casa como tarefas numa lista daqui (a que você escolher lá). Cada uma aparece uma vez, com a próxima data e o troféu com os pontos dela (com **Usar recompensas** ligado; desligado, concluir aqui conta como feito lá, sem pontos).

- **Concluir** aqui vale como Feito no CronologIA: os pontos vão para quem concluiu (ou para quem você escolher em **Quem fez?**), com o **Foi…** do aviso para trocar. Logo depois a tarefa volta pendente com a data seguinte.
- **Desmarcar** (ou **Desfazer**) desfaz no CronologIA também.
- Tocar na tarefa abre o **Editar** do próprio CronologIA, numa janela por cima daqui (com o CronologIA 1.183.0 ou mais novo); o X, o toque fora e o Voltar fecham, e com uma mudança a janela pergunta se salva. Sem o CronologIA aberto no Home Assistant, a janela só mostra o nome, a data, os pontos e as observações. **Apagar** tira da lista até a próxima data.
- Nas observações vai uma marcação técnica, `[cr:…]`, que liga a tarefa à do CronologIA. O app a esconde.

## CorrerIA (WhatsApp e qualquer IA com MCP)

O **CorrerIA** é o app da CorrerIA Code que junta os apps da casa no WhatsApp e em qualquer IA com MCP (Claude, ChatGPT, Gemini e outras). Com ele, dá para perguntar "o que está atrasado?", pedir "põe leite e café na lista de compras" ou "marca lavar o carro como feito, fui eu" sem abrir o ResolvIA.

1. Aqui, em **Mais › Configurações › Integrações › CorrerIA**, ligue **Usar com o CorrerIA** (começa desligado; não precisa do **Usar IA**, porque quem pensa é a IA do CorrerIA ou a IA conectada a ele).
2. No app **CorrerIA**, no mesmo Home Assistant, conecte o **WhatsApp** (o número da casa) e, se quiser, uma IA com MCP, como o Claude, o ChatGPT ou o Gemini (cada pessoa aprova no painel do Home Assistant). O manual do CorrerIA explica cada um.

Pelo CorrerIA dá para:

- ver o resumo do dia (o que está atrasado, vence hoje e nos próximos 7 dias) e buscar tarefas por lista, texto, prazo ou cômodo;
- ver as tarefas que se repetem e quanto vale cada tarefa no placar (com **Repetir tarefas** e **Usar recompensas** ligados);
- criar tarefas (várias de uma vez, uma por linha) com prazo, horário, observações, repetição (também **Somente dias úteis**), pontos, cômodos, equipamentos e quem faz, conforme o que a lista aceita e o que está ligado no app;
- editar, mover para outra lista, concluir e desfazer, e apagar (apagar tira também a repetição, os pontos, o cômodo e o resto que o app guarda da tarefa);
- mudar várias tarefas de uma vez (o prazo, os cômodos, os equipamentos, quem faz ou a lista), como o Alterar do Selecionar;
- apagar várias tarefas de uma vez, como o Apagar do Selecionar;
- ver quantas tarefas abertas **cada pessoa** tem (pelo De quem é das listas; as de todos contam como da casa), com as atrasadas e as de hoje;
- ver o **Comece por aqui** do Agora (as tarefas que a IA escolheu, com o porquê) ou pedir para a IA escolher de novo;
- ver e mudar as **opções** (controlar prazos, pontos, repetição, cômodos, equipamentos, bens, de quem é, serviços externos, observações, a exibição, os sensores, o aviso do que vence hoje, com o horário, quantos dias antes e quem recebe, e o backup sozinho);
- tirar fotos de uma tarefa, ver os nomes dos **anexos** de uma tarefa (2.161.0; só os nomes, nunca o que está dentro), apagar todas as repetições e **fazer um backup** na pasta share;
- criar uma **lista** nova (uma Lista de tarefas local no Home Assistant, com a cor) e **personalizar** uma lista (o nome no app, a cor, de quem é e se fica ativa).

Ao concluir uma tarefa que vale pontos, eles vão para quem está falando (a pessoa do Home Assistant ligada ao placar do CronologIA) ou para quem a pessoa disser; sem saber quem foi, o CorrerIA pergunta. As manutenções e rotinas do CronologIA se concluem por aqui, mas se editam lá.

O cartão mostra quem usou por último (**Claude usou hoje às 09:41**). Desligando, o arquivo de conexão some e a chave deixa de valer na hora. Nada de fotos, backups ou ajustes passa pelo CorrerIA.

**Adicionar pelo CorrerIA** (2.126.0): no CorrerIA, o **Adicionar** ao lado do **Tela cheia** mostra os apps da casa; no ResolvIA, **Item**. O clique abre a janela do **Novo item** daqui por cima do CorrerIA, a mesma do + do app: a última lista usada, as fotos e mensagens, o prazo, a repetição e o que mais estiver ligado. **Adicionar** salva no Home Assistant e fecha a janela. O X, o Cancelar, o Esc, o Voltar e o toque fora fecham sem salvar; se você mudou algo, antes vem a pergunta **Salvar as mudanças?** O CorrerIA abre a janela pelo endereço do ResolvIA no navegador, que o ResolvIA aprende quando você abre o app. Antes de abrir o ResolvIA uma vez, o clique leva ao app, com o Novo item já aberto. Desde a 2.128.0, o Adicionar também tem **Lista**: a janela **Nova lista**, com o Nome e a Cor (a nova vem com a cor que menos listas usam). **Adicionar** cria a lista de tarefas no Home Assistant, como o Adicionar integração › Lista de tarefas local, e ela já aparece aqui. Só quem administra o Home Assistant cria listas; para as outras pessoas, a janela diz isso.

**O que está ligado** (2.160.0): o arquivo de conexão diz ao CorrerIA, em `recursos`, o que está ligado aqui, e é gravado de novo na hora em que uma dessas opções muda:

| recurso | Opção do ResolvIA |
|---|---|
| `prazos` | **Controlar prazos** (Opções › Prazos) |
| `pontos` | **Usar recompensas** (Integrações › recompensas do CronologIA) |
| `responsaveis` | **De quem é** (Opções › Exibição) |
| `ia` | **Usar IA** (Integrações › IA) |
| `anexos` | Os **Anexos** das tarefas (2.161.0; sem opção: sempre ligado) |

As ferramentas seguem as mesmas opções: o que está desligado não aparece na lista nem nas descrições.

**Ler foto ou PDF** (2.87.0, com o CorrerIA 1.24.0): mande no CorrerIA a foto de uma lista, de um bilhete ou um PDF e peça as tarefas. A IA do ResolvIA lê (como no Ler com a IA daqui; precisa do Usar IA ligado) e o CorrerIA mostra o que achou para você escolher o que criar.

## Prazos

O **Agora** (a tela inicial) abre com o caderno: o olá, quantos itens estão pendentes, em quantas listas, quantos são para hoje e quantos estão atrasados (sem nada pendente, **Tudo resolvido**). Embaixo, junta o que tem prazo nas listas que aparecem: **Atrasados** e **Hoje** no alto, depois o **Comece por aqui**, **Amanhã**, **Próximos 7 dias**, **Mais adiante** e o que vai voltar sozinho em **Voltam sozinhas**. O número em vermelho ao lado do **Agora** é o que está atrasado ou vence hoje; sem nada disso, é quantos itens esperam no **Comece por aqui**. Um cartão escondido na **Ordem dos cartões** não conta.

No **Comece por aqui**, a IA dá preferência ao que está atrasado ou vence hoje e ao que dá para resolver em casa. Um **serviço externo sem prazo** ainda não foi combinado com ninguém: entra no máximo um, por último, com o primeiro passo (pedir um orçamento ou marcar o dia). Com prazo, ele entra pelo prazo.

Prazo é só o que você define. Algumas integrações preenchem sozinhas a data dos itens: a Problem List da Análise dos Dispositivos, por exemplo, põe ali desde quando o aparelho está fora do ar. Como essas listas não deixam você definir prazo, a data delas aparece só como informação (em cinza, com um relógio apagado): não fica vermelha, não entra no **Agora** como prazo nem no número da aba, e o CronologIA também não a trata como tarefa com prazo.

Nas listas em que você define prazo, dá para desligar os prazos em **Mais › Listas › (a lista) › Controlar prazos**.

**Prazo nas listas sem data**: nas listas cuja integração não aceita data (as da Alexa, a Shopping list), o prazo fica guardado no próprio ResolvIA, pelo nome da tarefa, como os pontos. Ele vale como qualquer prazo: fica vermelho quando atrasa e entra no **Agora**, no **Avisar o que vence hoje**, no **Relatório**, na repetição (a tarefa volta com o prazo de hoje) e no CorrerIA. Ele não aparece fora do ResolvIA (no app da Alexa ou na tela de listas do Home Assistant). Concluída, a tarefa fica sem o prazo, e o **Desfazer** (ou desmarcar) devolve; apagada, em qualquer lugar, perde; renomeada aqui, leva o prazo junto (renomeada lá fora, perde). Entra no exportar e no backup. O **Adicionar › Tarefa** do CronologIA (1.73.0 ou mais novo) e a **Nova tarefa** do InventarIA (1.49.0 ou mais novo) também põem prazo nessas listas: ele vem para cá. As listas em que a integração põe datas sozinha (a Problem List) continuam com a data só como informação.

**Avisar o que vence hoje** (em **Mais › Configurações › Opções › Prazos**, desligado por padrão): uma vez por dia, no horário escolhido (de meia em meia hora; 08:00 de início), cada pessoa da casa recebe no celular o que vence hoje nas listas dela (**Mais › Listas › (a lista) › De quem é**) e nas de todos: um por linha, com o horário quando tem, e quantos estão atrasados. Em **Quando avisar** (2.183.0), **Na véspera**, **3 dias antes** ou **Outro** (até 30 dias) põem no mesmo aviso o que vence naquele dia, também quando nada vence hoje. Tocar no aviso abre o app no **Agora**. O aviso vai para a pessoa, nos celulares ligados a ela no Home Assistant (o app do Home Assistant no celular, em **Configurações › Pessoas**): **Quem recebe** tem um botão para cada pessoa da casa; toque para tirar ou pôr alguém (de início, todos recebem). Quem não tem celular ligado aparece como "sem celular". **Testar no meu celular** (embaixo de Quem recebe) manda o aviso de hoje para o seu celular, mesmo que você não esteja entre os escolhidos. Se nada vence no dia para alguém, não chega aviso para essa pessoa. Valem as listas que aparecem e que têm prazo; com **Controlar prazos** desligado, não há aviso.

As tarefas com prazo também aparecem no CronologIA, no **Agora** e no calendário, quando a integração com o ResolvIA está ligada lá (as listas com prazos desligados ficam de fora). O aviso de prazos vem só daqui.

Para não usar prazo em nada (deixando as datas para o CronologIA), desligue **Mais › Configurações › Opções › Prazos › Controlar prazos**. Somem o que vence do Agora, o campo Prazo do item e a opção de prazos em Personalizar. As datas que os itens já têm (inclusive as que o CronologIA põe) continuam guardadas e aparecem só como informação, em cinza. No CronologIA (1.16.0 ou mais novo), o **Novo › Tarefa** também deixa de oferecer prazo; o resto continua igual por lá.

## Agora

A primeira aba e a tela onde o app abre, para já saber o que fazer (até a 2.59 se chamava Sugestões): com **Controlar prazos** ligado, o que está atrasado e o que vence hoje no alto (e, depois do Comece por aqui, o resto do que vence; veja **Prazos**); e o que vale resolver agora, olhando as listas que aparecem. Cada card tem o seu ícone (o de **Atrasados** em vermelho).

**Ordem dos cartões** (no fim do Agora, como no CronologIA): arraste um cartão pela alça para pô-lo na ordem que você quiser (Atrasados, Hoje, Comece por aqui, Amanhã, Próximos 7 dias, Mais adiante e Voltam sozinhas) e desligue o **Mostrar** dele para tirá-lo do Agora. Perto da borda, a janela rola sozinha enquanto você arrasta. Cada pessoa tem a sua ordem e os seus cartões escondidos, pelo usuário do Home Assistant. Os cartões sem nada agora aparecem na lista com «Sem nada agora»; com **Controlar prazos** (ou a repetição) desligado, os cartões deles saem da lista e guardam o lugar para quando voltarem. **Voltar à ordem de sempre**, preso no fim da janela, desfaz a ordem; um cartão escondido continua escondido até você ligar o **Mostrar** dele.

- **Adiar** (no cartão **Atrasados**, 2.183.0): o novo prazo vale no toque: **Amanhã**, **Sábado**, **Próx. semana** ou **Outra data**. O horário do item continua, e o **Desfazer** volta ao prazo de antes. As tarefas que o CronologIA põe nas listas mudam de data lá.
- **Comece por aqui**: 5 itens (ou todos, se houver menos; os que já estão num grupo de prazo ficam fora), cada um com o motivo; os com motivo mais forte vêm primeiro, no máximo 2 da mesma lista enquanto outras listas têm o que sugerir. Quando falta motivo (itens novos, ou uma lista só), o resto vem na ordem da lista: "Primeiro da lista", "2º da lista"… Os motivos são: há quanto tempo está na lista, se é o último (ou faltam 2) para zerar a lista, se vale pontos, se é uma repetição que voltou, se o CronologIA pôs data para hoje ou a data já passou. Itens de integrações que guardam "desde quando" (como a Problem List) usam essa data. Uma lista de compras é uma lista como as outras: os itens dela entram aqui do mesmo jeito.
- **Sugerir com IA** (no fim do Comece por aqui, só com **Usar IA** ligado): a IA do Home Assistant olha os itens pendentes (com cômodos, equipamentos e quem faz) e troca o Comece por aqui pelos que ela escolheu, com o porquê embaixo de cada um. Só roda quando você toca e entra no **Uso da IA**. A escolha fica guardada; **Sugerir de novo** pede outra e **Voltar ao automático** volta para a escolha do app.

O Home Assistant não guarda quando um item foi criado, então o ResolvIA anota a primeira vez que vê cada item pendente (`/data/idades.json`). Os itens que já estavam nas listas contam a partir do dia em que você atualizou para a versão 2.14.0.

## Atalho no celular

Para abrir o ResolvIA direto da tela inicial do celular (Android), sem passar pelo menu do Home Assistant: em **Mais › Configurações › Opções › Atalho no celular**, toque em **Copiar** embaixo do **Caminho** (algo como `/app/a1b2c3d4_resolvia`). No app do Home Assistant, abra **Configurações › Aplicativo complementar › Gerenciar atalhos** e, em **Atalho fixado**, escolha o tipo **Painel**, cole o caminho e dê um nome. O ícone vai para a tela inicial e abre o app direto. Fora do Home Assistant (no computador, em desenvolvimento) o cartão não aparece.

## Histórico dos gráficos

Desde a 2.159.0, o app guarda um histórico das listas que alimenta os gráficos de tendência, o Relatório e o CorrerIA. Ele começa a contar quando o app é atualizado: nada é inventado para trás.

- **Retrato do dia**: para cada lista, as pendentes, as atrasadas, as que vencem hoje, as criadas e as concluídas do dia e, com **Usar cômodos** e **Usar equipamentos**, quantas pendentes há em cada cômodo e em cada equipamento (pelo id do InventarIA; desde a 2.162.0); para cada pessoa (pelo **De quem é** das listas), as pendentes e as atrasadas. O retrato é tirado quando uma lista muda e a cada 15 minutos.
- **Conclusões**: quando cada tarefa foi concluída, por quem e, nas listas com prazo, se foi no prazo; nas que se repetem, qual repetição. Quem concluiu vem de quem estava na tela do app, de quem mexeu na lista pela tela do Home Assistant (a pessoa ligada ao usuário), dos pontos do placar, do **Foi Beto** ou do CorrerIA; sem saber, fica sem pessoa. Desfazer em até 30 minutos tira a conclusão.
- **Criado em**: os itens pendentes que já estavam nas listas quando o app começou a contar aparecem na **Idade dos itens pendentes** como «Desde <data>».
- Com poucos dados, cada gráfico diz quando aparece (por exemplo, «O gráfico aparece com 2 semanas de histórico.»), em vez de um gráfico vazio ou reto.
- Os arquivos ficam em `/data/historico_dias.json` e `/data/historico_itens.json` (só os ids das tarefas e os nomes das pessoas, nunca o texto das tarefas, exceto o nome das que se repetem), com 400 dias.

**No CorrerIA**: a ferramenta **indicadores** responde «como estamos», «o que piorou» e pedidos de análise. Ela devolve `{app, em, itens, pessoas, mensal}`; com `graficos: true`, também `graficos`, as séries de cada gráfico (curtas, só números e nomes de pessoas, listas e lugares). Os `id` dos itens:

| id | O que é |
|---|---|
| `pendentes` | Pendentes agora |
| `atrasados` | Atrasadas agora, com as de 7 dias atrás no detalhe (só com **Controlar prazos**) |
| `vencem_hoje` | Vencem hoje (só com **Controlar prazos**) |
| `paradas_30d` | Pendentes há mais de 30 dias |
| `criadas_semana` | Criadas nos últimos 7 dias (as repetidas que voltaram contam) |
| `concluidas_semana` | Concluídas nos últimos 7 dias |

Em `pessoas`, cada nome tem `feitas_30_dias` (concluídas nos últimos 30 dias), `concluidas_semana` e, para quem é dono de uma lista (o **De quem é**), `abertas` (pendentes agora) e `atrasadas` (só com **Controlar prazos**); são as chaves da **Carga por pessoa** do CorrerIA (até a 2.161.0, `pendentes` e `atrasados`). Em `mensal`, cada mês tem `atrasados` e `pendentes` (do último retrato do mês) e `criadas_semana` e `concluidas_semana` (a média por semana). Os `id` dos `graficos`: `atrasadas_tempo`, `criadas_concluidas`, `idade_pendencias`, `concluidas_pessoa`, `repetidas`, `por_lista`, `por_prazo`, `por_comodo`, `por_equipamento` e `quem_faz`; cada um com `sinal` (`bom`, `ruim` ou `neutro`) e, quando há o que dizer, `nota` (a frase do alto); em `por_lista`, `por_comodo` e `por_equipamento`, cada linha traz `atrasadas` e `d7` (quanto mudou em 7 dias) quando há.

Dois avisos aparecem no **Hoje** do CorrerIA e nas rondas (no `resumo` e nas `tarefas`): **Atrasadas crescendo** (mais atrasadas hoje do que 7 dias atrás) e **Paradas há mais de 30 dias**.

## Onde ficam os dados

- As tarefas continuam nas próprias listas do Home Assistant.
- Nome, cor e ícone de cada lista, listas ocultas, os ajustes do app, as regras de repetição e, de cada tarefa, os pontos, os cômodos, os equipamentos e quem faz ficam em `/data/resolvia.json` dentro do app (entram no backup do Home Assistant).
- Desde quando cada item pendente está na lista (para o Agora) fica em `/data/idades.json`, os Apagados em `/data/apagados.json`, o histórico dos gráficos em `/data/historico_dias.json` e `/data/historico_itens.json`, o Uso da IA em `/data/uso_ia.json` e, com o CorrerIA, a chave da conexão em `/data/correria.key` (fora do exportar e dos backups da pasta share), o último uso em `/data/correria_uso.json` e o endereço da tela no navegador em `/data/tela.txt`.
- O tema (Sistema, Claro ou Escuro) é escolhido por aparelho; a conversa com a IA fica no aparelho, enquanto o app está aberto.

## Dados: exportar, backup e importar

Em **Mais › Configurações › Dados**. O **Importar**, as **Versões anteriores**, o **Ver backups** e o **Começar do zero** aparecem só para quem administra o Home Assistant; exportar e criar backup são de todos.

- **Exportar**, cada um com o seu **Baixar**:
  - **Planilha (CSV)**: uma linha por item, com lista, situação, prazo, notas, repetição e pontos. Separada por ponto e vírgula, abre direto no Excel.
  - **Dados completos (JSON)**: o mesmo conteúdo do `resolvia.json` do ZIP.
  - **Tudo (ZIP)**: `resolvia.json` com todas as listas e itens (prazo, notas, concluídos) e os ajustes do app (com repetições, pontos, cômodos, equipamentos e quem faz), desde quando cada item está na lista, o histórico dos **Gráficos**, `resolvia.csv` para o Excel, uma pasta `listas` com um arquivo de texto por lista (marcado `[x]` quando concluído) e um `LEIA-ME.txt`.
- **Backup na pasta share**: grava o ZIP em `share/resolvia`, que você acessa pela rede (Samba) ou pelo File editor. **Ver backups** abre a janela com os últimos 10, cada um com **Restaurar**. Com **Criar backup sozinho** (2.183.0; ligado de início), o app cria um por semana; um backup criado pelo botão também conta. Ficam os 10 últimos. Com menos de 2 GB livres na pasta share, ele espera, e um aviso aparece embaixo dos botões; o **Criar backup** continua valendo.
- **Apagados** (2.183.0): os itens apagados pelo app ficam guardados por 30 dias (os 300 mais novos). **Ver apagados** mostra cada um, com a lista e quando foi apagado, e **Trazer de volta** põe o item na lista dele com tudo o que tinha: o prazo, as observações, os anexos, a repetição, os pontos, os cômodos, os equipamentos e quem faz. O que foi apagado fora do app e os concluídos que o **Limpar** tira não entram.
- **Importar backup ou JSON**: escolha um .zip ou .json exportado pelo ResolvIA, até 500 MB. O arquivo de outro programa é recusado, sem mudar nada.
  - Os ajustes do app (nomes, cores, ícones, listas ocultas, tarefas que se repetem, pontos, cômodos, equipamentos e quem faz) passam a ser os do arquivo. O histórico dos **Gráficos** também, até o dia do arquivo; dali em diante, vale o que já estava aqui.
  - Os itens **pendentes** que não estiverem nas listas voltam, com prazo, observações e o tempo que já estavam na lista, sem duplicar o que já existe: compara o nome e o prazo e conta quantos há de cada (duas «Ligar para a mãe» continuam duas). Os concluídos ficam só no arquivo.
  - Num Home Assistant novo, as listas são encontradas pelo nome. Lista que não existir aparece no aviso ("Lista não encontrada"); crie a lista e importe de novo.
  - Lista que não aceita itens novos (ou só aceita prazo sem horário) recebe o que for possível.
- **Versões anteriores**: uma cópia dos ajustes e das repetições a cada 10 minutos de uso e antes de importar, restaurar ou começar do zero. Ficam as 3 automáticas e as 3 de antes mais recentes (uma automática nunca tira a de antes). **Restaurar** volta os ajustes e as repetições; os itens das listas não mudam.
- **Se o arquivo dos dados estragar** (a luz que caiu no meio de uma gravação, o cartão com defeito): o app guarda uma cópia dele ao lado (`resolvia.json.ilegivel-20261222-221000`, que ele nunca apaga), volta sozinho à versão anterior mais nova que abre e avisa no alto do **Agora**: **Os dados não abriram**, com o **Ver versões** e o **Entendi**, que tira o aviso para a casa toda. Sem nenhuma versão que abra, nada é gravado por cima até você restaurar um backup, importar um arquivo ou começar do zero; até lá, o Exportar, o Criar backup e o Baixar PDF ficam desligados, e o Relatório e os Gráficos mostram o aviso no lugar dos números.
- **Com o disco cheio**, uma faixa no alto de toda tela avisa que o que você mudar não fica guardado. O app tenta guardar de novo sozinho, a cada 30 segundos.
- **Onde ficam os dados**: veja acima.
- **Começar do zero**: **Apagar tudo** apaga tudo, menos as configurações (nomes, cores, ícones e opções): os itens das listas ligadas aqui, no Home Assistant, e o que o app guarda deles (repetições, pontos, cômodos, equipamentos e quem faz), com os **Apagados** e o histórico dos **Gráficos**. Ficam as listas deixadas de fora, as rotinas que o CronologIA põe nas listas e os itens das listas que não deixam o app apagar e devolver (a janela diz quais são). Antes, o app guarda uma cópia em **Versões anteriores** com os itens; restaurar essa cópia põe de volta os pendentes.

## Memória da IA

Em **Mais › Configurações › Integrações › Memória da IA** (com o Usar IA ligado) você escreve o que a IA deve lembrar em toda conversa: "o café é sempre o da marca azul", "a feira é no sábado". É **uma memória só, da casa, compartilhada por todos os apps** da família: o que você escreve aqui vale na Conversa e na leitura por IA dos outros apps, e o que foi escrito neles aparece aqui, com o nome do app. Cada frase tem o **Apagar**. São até 60 frases de 240 letras.

A memória fica na pasta share do Home Assistant (`share/familia/memoria_ia.json`), fora dos apps: funciona com um app só instalado, e não precisa do CorrerIA. Ela não entra no Exportar nem no Começar do zero de um app (é de todos); apague as frases pelo cartão.

## Segurança

O app só aceita comandos de listas de tarefas (`todo.*`), além de chamar a IA (`ai_task.generate_data`) e a fala para texto do Home Assistant. Ele não lê nem controla nenhuma outra entidade da casa; a única que ele cria é o `sensor.resolvia_ia_hoje`, e só com **Sensores no Home Assistant** ligado. Na pasta `share` ele só grava e lê os próprios backups, em `share/resolvia`, e o arquivo `share/resolvia/integracao.json` (nome e versão do app, se controla prazos, as listas sem prazo, os pontos das tarefas, de quanto em quanto tempo cada uma volta e, com o InventarIA ligado, os cômodos e os equipamentos das tarefas, sem chave), que o CronologIA usa. Ele escuta dois eventos do CronologIA: `resolvia_comodo` (o cômodo ou o equipamento escolhido lá para uma tarefa daqui) e `resolvia_esquecer` (as tarefas levadas para lá, em Trazer uma lista para o CronologIA, perdem aqui a repetição, os pontos, o cômodo e o equipamento). Do CronologIA ele só lê `share/cronologia/integracao.json` (o placar e quais tarefas vêm das manutenções e rotinas). Os pontos vão para o CronologIA pelo evento `cronologia_pontos` do Home Assistant. Do InventarIA ele lê `share/inventario/integracao.json` e, só com **Usar cômodos** ou **Usar equipamentos** ligado, a lista de cômodos e de itens, sem mudar nada lá. Com **Usar com o CorrerIA** ligado, ele grava `share/resolvia/correria.json` (o endereço do app, o da tela no navegador, o que dá para criar daqui pelo Adicionar do CorrerIA e uma chave própria, só para o dono do arquivo) e responde ao CorrerIA, pela rede interna dos apps e só com essa chave, em `/api/integracao/ferramentas`: as mesmas ações da tela, nas listas de tarefas. Desligado, o arquivo some e a chave não vale mais.

O Home Assistant só deixa o ResolvIA abrir as pastas dele (`/data`, `share/resolvia` e `media/resolvia`), a Memória da IA (`share/familia`) e os avisos que os outros apps deixam em `share`. Nenhum outro programa roda dentro do app.

**Aba nova pela barra lateral**: no computador, o botão do meio do mouse (ou Ctrl + clique) numa linha da barra lateral abre aquela tela numa aba nova do navegador, dentro do Home Assistant.
