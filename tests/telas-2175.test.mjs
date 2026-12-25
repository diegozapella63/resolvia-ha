// ResolvIA 2.175.0 (o dono: "Tudo que é big e padrão pode ajustar"): as telas de uma lista, de Tarefas e do Catálogo, com
// listas inventadas: os atrasados contados do mesmo jeito em todo lugar (RE-T05, RE-T06), a cor da lista só no que é dela
// (RE-T08), um Selecionar só (RE-T13), de que lista é cada linha (RE-T14), o cartão do Catálogo (RE-T16), os Concluídos como
// o último grupo (RE-T22) e a casa sem nenhuma lista (RE-T04).
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { telaDe, doPainel } from "./_painel.mjs";
import { render, text, click, controls, labels } from "./_lit.mjs";
import { summarize } from "../frontend/src/charts.js";
import { F, ymd, marcas } from "../frontend/src/util.js";
import { pendencias, graficos } from "../resolvia/rootfs/app/lib/report.js";

const HOJE = new Date();
const dia = (n) => ymd(new Date(HOJE.getFullYear(), HOJE.getMonth(), HOJE.getDate() + n));
const feito = (summary, x = {}) => ({ summary, status: "completed", ...x });
const SEM_DATA = 127 & ~(F.DUE_DATE | F.DUE_DATETIME); // a lista que não aceita prazo: a data vem da integração
const CASA = () => ({
  "todo.casa": { nome: "Casa", itens: [{ summary: "Pagar a luz", due: dia(-2) }, { summary: "Trocar o filtro", due: dia(0) }, { summary: "Varrer" }, { summary: "Podar", due: dia(20) }, feito("Lavar o carro"), feito("Regar")] },
  "todo.estudo": { nome: "Estudo", itens: [{ summary: "Ler o livro", due: dia(-3) }, { summary: "Rever as notas" }] },
  "todo.avisos": { nome: "Avisos", faz: SEM_DATA, itens: [{ summary: "Sensor fora do ar", due: dia(-60) }] },
});
/** As datas de Estudo são só informação (Personalizar › Controlar prazos desligado). */
const PREFS = { "todo.estudo": { dates_info: true, color: "menta" }, "todo.casa": { color: "azul" } };
const casa = (o = {}) => telaDe(CASA(), { prefs: PREFS, ...o });
const html = (v) => render(v).html;
const grupo = (h, id) => {
  const i = h.indexOf(`data-group="${id}"`);
  return i < 0 ? "" : h.slice(h.lastIndexOf("<div", i), (h.indexOf("data-group=", i + 12) + 1 || h.length + 1) - 1);
};

describe("RE-T05 e RE-T06: os atrasados são os mesmos em toda tela", () => {
  const total = 7; // as pendentes das três listas
  const doServidor = (p) => pendencias({ lists: p._L.map((l) => ({ id: l.id, name: l.name, owner: "", hidden: false, due: !l.noDue })), items: new Map(p._L.map((l) => [l.id, l.items])), now: Date.now() });

  it("no Agora, em Tarefas, dentro das listas, no Catálogo, nos Gráficos e no Relatório", () => {
    const p = casa();
    const agora = p._dueRows().filter((r) => r.d.overdue).length;
    assert.equal(agora, 1, "só o Pagar a luz: a data de Estudo é só informação, e a de Avisos é da integração");
    const tarefas = p._byDue(p._L.map((l) => ({ l, hits: l.items })));
    assert.equal(tarefas.find((g) => g.id === "prazo:late").rows.length, agora, "Tarefas, por prazo");
    assert.equal(p._L.flatMap((l) => p._listGroups(l, l.items.filter((i) => i.status !== "completed"), "prazo").filter((g) => g.id === "prazo:late").flatMap((g) => g.rows)).length, agora, "dentro de cada lista");
    assert.equal(p._L.reduce((n, l) => n + l.late, 0), agora, "as etiquetas do Catálogo");
    assert.equal(summarize({ lists: p._L }).due.find((x) => x.key === "late").n, agora, "os Gráficos");
    assert.equal(doServidor(p).late, agora, "o Relatório");
    assert.deepEqual(tarefas.find((g) => g.id === "prazo:none").rows.map((r) => r.i.summary).sort(), ["Ler o livro", "Rever as notas", "Sensor fora do ar", "Varrer"], "a data que não é prazo: Sem prazo");
  });

  it("Por prazo: a soma dos Gráficos é a das pendentes, e os números são os do Relatório", () => {
    const p = casa();
    const tela = summarize({ lists: p._L }).due;
    assert.equal(tela.reduce((n, x) => n + x.n, 0), total);
    assert.deepEqual(tela.map((x) => x.n), graficos(doServidor(p)).due.rows.map((x) => x.n));
  });
});

describe("RE-T08: dentro de uma lista o app continua na cor dele", () => {
  it("a cor da lista no ícone do título e na linha do progresso; a tela, os grupos e as linhas sem ela", () => {
    const h = html(casa()._renderList("todo.casa"));
    const azul = /--c:#[0-9A-Fa-f]{6}/;
    assert.match(h, /<section class="page ">/, "a tela inteira sem a cor da lista");
    assert.match(/<span class="mais-ic page-ic"[^>]*>/.exec(h)[0], azul);
    assert.match(/<div class="progress"[^>]*>/.exec(h)[0], azul);
    for (const m of h.matchAll(/<div class="(?:panel|item)[^>]*>/g)) assert.doesNotMatch(m[0], azul, m[0]);
  });
  it("a moldura não olha mais a lista aberta: a cor e a letra de cima são sempre as do app", () => {
    const moldura = doPainel("render");
    assert.doesNotMatch(moldura, /_list\(view\.id\)|local\.fill/);
    assert.match(moldura, /`--rv-accent:\$\{accent\.fill\};/);
  });
});

describe("RE-T13: um Selecionar só", () => {
  const abre = (o) => {
    const p = casa(o);
    p._startSelect(p._list("todo.casa"));
    return p;
  };
  it("a mesma tela: o título, o Agrupar por, os grupos e as etiquetas; em cima o X, quantos e o Todos; embaixo Apagar, Mover e Alterar", () => {
    const p = abre();
    const h = html(p._renderList("todo.casa"));
    assert.match(h, /<h1 class="display">Casa<\/h1>/);
    assert.match(h, /id="lista-agrupar"/);
    assert.deepEqual([...h.matchAll(/data-group="([^"]+)"/g)].map((m) => m[1]), ["prazo:late", "prazo:today", "prazo:later", "prazo:none"], "os grupos por prazo, sem os Concluídos");
    assert.match(grupo(h, "prazo:late"), /item selecting[\s\S]*Pagar a luz[\s\S]*tag late/, "a linha com a etiqueta do prazo");
    assert.doesNotMatch(h, /dobrar-tudo/, "selecionando, sem o Abrir tudo, como em Tarefas");
    const v = p._renderList("todo.casa");
    click(v, "Todos");
    assert.match(text(p._renderList("todo.casa")), /4 selecionados/);
    const barra = h.slice(h.indexOf('class="sel-bar'));
    assert.match(barra, /^class="sel-bar tres"/);
    assert.deepEqual(labels(p._renderList("todo.casa")).slice(-3), ["Apagar", "Mover", "Alterar"], "quantos já está em cima");
    click(p._renderList("todo.casa"), "Nenhum");
    assert.equal(p._sel.keys.size, 0);
    click(p._renderList("todo.casa"), "Cancelar seleção");
    assert.equal(p._sel, null);
    assert.match(html(p._renderList("todo.casa")), /data-group="feitos"/, "de volta: os Concluídos no fim");
  });
  it("a que vem do CronologIA fica com o cadeado e não entra no Todos, como em Tarefas", () => {
    const p = casa();
    p._pts = { on: false, espelho: { "todo.casa": { "todo.casa-2": { pontos: 10, tipo: "rotina" } } } };
    const l = p._list("todo.casa");
    const segura = (k) => typeof controls(p._renderList(l.id)).find((c) => c.attrs.includes(`data-key="todo.casa-${k}"`)).on.contextmenu;
    assert.deepEqual([segura(1), segura(2)], ["function", "object"], "segurar o dedo nela não começa a seleção");
    p._startSelect(l);
    const h = html(p._renderList(l.id));
    assert.match(/<div class="item[^>]*data-key="todo\.casa-2"[^>]*>/.exec(h)[0], /locked/);
    click(p._renderList(l.id), "Todos");
    assert.deepEqual([...p._sel.keys].sort(), ["todo.casa-0", "todo.casa-1", "todo.casa-3"]);
    p._toggleSel(l.items[2]); // marcada antes de virar uma tarefa de lá: fica fora da conta, do Mover e do Alterar
    assert.match(text(p._renderList(l.id)), /3 selecionados/);
    p._form = { listId: l.id };
    assert.match(text(p._renderMoveSheet()), /Mover 3 itens para/);
  });
  it("Tarefas e a lista com o mesmo alto; a lista que não apaga, só Mover e Alterar", () => {
    const p = abre();
    const alto = (v) => /<div class="res-head sel-head">[\s\S]*?<\/div>/.exec(html(v))[0].replace(/data-on-click="\d+"/g, "");
    const lista = alto(p._renderList("todo.casa"));
    p._sel = null;
    p._startBulk();
    assert.equal(alto(p._renderSearch()), lista);
    const so = telaDe({ "todo.casa": { nome: "Casa", faz: 127 & ~F.DELETE, itens: [{ summary: "Varrer" }] } });
    so._startSelect(so._list("todo.casa"));
    assert.match(html(so._renderList("todo.casa")), /class="sel-bar dois"/);
  });
});

describe("RE-T14: em Tarefas, cada linha diz de que lista é", () => {
  it("por Prazo e por Cômodo, a etiqueta da lista com a cor dela; por Lista, não (o grupo já diz)", () => {
    const p = casa();
    p._searchGroup = "prazo";
    const h = html(p._renderSearch());
    assert.match(grupo(h, "prazo:late"), /--c:#[0-9A-Fa-f]{6}[\s\S]*Pagar a luz[\s\S]*<span class="tag list">[\s\S]*?Casa<\/span>/);
    p._startBulk();
    assert.equal([...html(p._renderSearch()).matchAll(/class="tag list"/g)].length, 7, "selecionando também");
    p._bsel = null;
    p._searchGroup = "lista";
    assert.doesNotMatch(html(p._renderSearch()), /class="tag list"/);
  });
});

describe("RE-T16: o cartão da lista no Catálogo", () => {
  const cartao = (l, o) => {
    const p = telaDe({ "todo.x": { nome: "Casa", itens: [], ...l } }, o);
    const v = p._renderListCard(p._L[0], false);
    return { h: html(v), t: text(v), num: text(/<span class="lc-num[\s\S]*?<\/span>\s*<\/button>/.exec(html(v))[0]) };
  };
  it("os pendentes só no número; quantos atrasados em palavras; sem nada a dizer, sem a linha", () => {
    const c = cartao({ itens: [{ summary: "a", due: dia(-1) }, { summary: "b", due: dia(-2) }, { summary: "c", due: dia(0) }, feito("d")] });
    assert.equal(c.num, "3");
    assert.doesNotMatch(c.t, /pendente/);
    assert.match(c.t, /2 atrasados 1 hoje/);
    assert.match(cartao({ itens: [{ summary: "a", due: dia(-1) }] }).t, /1 atrasado /);
    assert.doesNotMatch(cartao({ itens: [{ summary: "a" }] }).h, /lc-meta/);
  });
  it("o que não responde e o que ainda carrega: um traço, nunca o ✓ de tudo resolvido", () => {
    const fora = cartao({ fora: true });
    assert.deepEqual([fora.num, /Indisponível/.test(fora.t), /list-card off/.test(fora.h)], ["–", true, true]);
    assert.deepEqual([cartao({ itens: null }).num, /Carregando/.test(cartao({ itens: null }).t)], ["–", true]);
    const pronta = cartao({ itens: [feito("a")] });
    assert.match(pronta.h, /lc-num zero[\s\S]*data-i="circle-check"/);
    assert.match(pronta.t, /Nada pendente/);
  });
  it("o ponto entre as palavras não fica sozinho no fim da linha", () => {
    const p = casa();
    const l = { ...p._L.find((x) => x.id === "todo.casa"), group: "Notas da Alexa", pending: 0, late: 0, today: 0 };
    assert.match(html(p._renderListCard(l, true)), /Notas da Alexa\u00a0·\u00a0Nada pendente\u00a0·\u00a02 /);
  });
});

describe("RE-T22: os Concluídos são o último grupo", () => {
  it("o cabeçalho dos outros grupos, fechado de início; aberto, os itens e o Limpar no fim", () => {
    const p = casa();
    const fechado = grupo(html(p._renderList("todo.casa")), "feitos");
    assert.match(fechado, /^<div class="panel items search-list list-grp feitos"[^>]*>\s*<button type="button" class="grp-h"[^>]*aria-expanded="false"/);
    assert.match(text(fechado), /Concluídos 2 itens/);
    assert.doesNotMatch(fechado, /Limpar|class="item/);
    click(p._renderList("todo.casa"), /^Concluídos/);
    const aberto = grupo(html(p._renderList("todo.casa")), "feitos");
    assert.ok(aberto.indexOf("Regar") > 0 && aberto.indexOf("Limpar") > aberto.indexOf("Regar"), "o Limpar embaixo dos itens");
    p._confirmClearDone = (l) => (p.limpa = l.id);
    click(p._renderList("todo.casa"), "Limpar");
    assert.equal(p.limpa, "todo.casa");
    const so = telaDe({ "todo.casa": { nome: "Casa", faz: 127 & ~F.DELETE, itens: [feito("a")] } }, { app: { show_done: true } });
    assert.match(html(so._renderList("todo.casa")), /aria-expanded="true"/, "Mostrar os concluídos: já aberto");
    assert.doesNotMatch(text(so._renderList("todo.casa")), /Limpar/, "a lista que não apaga");
  });
});

describe("RE-T04: a casa sem nenhuma lista", () => {
  const novas = (p) => (Object.assign(p, { _openNovaLista: () => (p.nova = (p.nova || 0) + 1) }), p);
  it("o Catálogo e Tarefas: Crie a primeira lista, com o Nova lista; o + cria a lista em qualquer tela", () => {
    const p = novas(telaDe({}));
    p._prefsRemote = true;
    for (const v of [p._renderLists(), p._renderSearch()]) {
      assert.match(text(v), /^(Catálogo|Tarefas) Crie a primeira lista Nova lista$/);
      click(v, "Nova lista");
    }
    for (const name of ["agora", "buscar", "minhas-listas"]) {
      assert.equal(p._addRotulo({ name }), "Adicionar: nova lista");
      p._addHere({ name });
    }
    p._openAdd(); // o atalho do teclado
    assert.equal(p.nova, 6);
    assert.deepEqual(p.toasts, []);
  });
  it("quem não administra o Home Assistant sabe quem cria; o + avisa", () => {
    const p = novas(telaDe({}, { user: { name: "Beto", is_admin: false } }));
    assert.match(text(p._renderLists()), /^Catálogo Crie a primeira lista Quem administra o Home Assistant pode criar\.$/);
    p._addHere({ name: "agora" });
    assert.deepEqual([p.nova, p.toasts], [undefined, ["Nenhuma lista aceita itens novos"]]);
  });
  it("2.179.0 (o começo igual nos 8 apps): no Agora, o «Vamos começar»; com listas e nenhuma tarefa até hoje, a primeira tarefa", () => {
    const dados = { _dadosNaoAbriu: () => false, _administra: () => true };
    const p = Object.assign(novas(telaDe({})), dados);
    p._prefsRemote = true;
    assert.match(text(p._renderSuggest()), /^Agora Vamos começar Crie a primeira lista da casa\. Nova lista/);
    click(p._renderSuggest(), "Nova lista");
    assert.equal(p.nova, 1);
    const q = Object.assign(telaDe(CASA()), dados);
    const hist = (dias = {}, feitas = []) => Object.assign(q, { _histLoad: () => {}, _hist: { dias, feitas } });
    Object.assign(q, { _visible: () => [{ id: "todo.casa", items: [] }], _openAdd: () => (q.abriu = true) });
    hist();
    assert.match(text(q._comecar()), /^Vamos começar Escreva a primeira tarefa da casa\. Nova tarefa/);
    click(q._comecar(), "Nova tarefa");
    assert.equal(q.abriu, true);
    hist({ "2026-12-20": { l: { "todo.casa": { p: 2 } } } });
    assert.equal(q._comecar(), null, "já teve tarefa: com tudo feito e limpo, a casa não é nova");
    hist({}, [{ em: 1 }]);
    assert.equal(q._comecar(), null, "já concluiu uma");
    hist();
    q._visible = () => [{ id: "todo.casa", items: [{ summary: "Pilha" }] }];
    assert.equal(q._comecar(), null, "com o primeiro item, some");
    q._visible = () => [{ id: "todo.casa" }];
    assert.equal(q._comecar(), null, "a lista que ainda não veio");
  });
  it("todas desligadas: onde se ligam; sem a conexão, nada (as listas ainda não vieram)", () => {
    const p = telaDe(CASA(), { prefs: Object.fromEntries(Object.keys(CASA()).map((id) => [id, { hidden: true }])) });
    const v = p._renderLists();
    assert.match(text(v), /Nenhuma lista ativa Ligue as que você usa em Mais › Listas\. Listas$/);
    click(v, "Listas");
    assert.deepEqual(p.idas, ["/listas"]);
    const fora = telaDe({});
    fora._hass.connected = false;
    assert.equal(text(fora._renderLists()), "Catálogo");
  });
  it("com uma lista que não aceita itens, o + continua avisando", () => {
    const p = novas(telaDe({ "todo.a": { nome: "Avisos", faz: 0, itens: [] } }));
    p._addHere({ name: "agora" });
    assert.deepEqual([p.nova, p.toasts], [undefined, ["Nenhuma lista aceita itens novos"]]);
  });
});

describe("Procurar em Tarefas: as palavras em qualquer ordem, como nas outras buscas", () => {
  const marcado = (texto, q) => marcas(texto, q).map(([de, ate]) => texto.slice(de, ate));
  const achados = (p, q) => {
    p._query = q;
    return [...text(p._renderSearch()).matchAll(/Pagar a luz|Trocar o filtro|Varrer|Podar|Ler o livro|Rever as notas|Sensor fora do ar/g)].map((m) => m[0]);
  };

  it("no nome, na observação, no cômodo, no equipamento e em quem faz, todos juntos", () => {
    const p = casa();
    p._items.get("todo.casa")[1].description = "O da geladeira nova";
    Object.assign(p, { _searchRooms: true, _searchEquips: true, _rooms: { on: true, equips_on: true, encontrado: true, comodos: [{ id: "cozinha", nome: "Cozinha" }], itens: [{ id: "gel", nome: "Geladeira", comodo: "cozinha" }], map: { "todo.casa": { "trocar o filtro": "cozinha" } }, emap: { "todo.casa": { "trocar o filtro": "gel" } } } });
    assert.deepEqual(achados(p, "filtro trocar"), ["Trocar o filtro"], "noutra ordem");
    assert.deepEqual(achados(p, "FILTRO nova"), ["Trocar o filtro"], "uma no nome, outra na observação");
    assert.deepEqual(achados(p, "cozinha trocar"), ["Trocar o filtro"], "uma no cômodo, outra no nome");
    assert.deepEqual(achados(p, "o filtro"), ["Trocar o filtro"], "a frase, como sempre");
    assert.deepEqual(achados(p, "filtro luz"), [], "falta uma");
    assert.match(text(p._renderSearch()), /Nada com esse nome\. Tente outra palavra\./);
    assert.equal(achados(p, "").length, 7, "sem nada escrito, todas");
  });

  it("cada palavra achada fica marcada; a frase inteira, onde ela está", () => {
    const p = casa();
    p._query = "filtro trocar";
    assert.match(html(p._renderSearch()), /<mark>Trocar<\/mark> o <mark>filtro<\/mark>/);
    p._query = "o filtro";
    assert.match(html(p._renderSearch()), /Trocar <mark>o filtro<\/mark>/);
    assert.deepEqual(marcado("A cidade da vó, com bolo de lá", "bolo vó de"), ["vó", "bolo", "de"], "a palavra de até duas letras, só sozinha");
    assert.deepEqual(marcado("Bolinhos", "bolinho linhos"), ["Bolinhos"], "duas no mesmo lugar: uma marca só");
    assert.deepEqual(marcado("🛒🐶 Ração do Rex", "rex ração"), ["Ração", "Rex"], "um emoji antes não empurra a marca");
    assert.deepEqual([marcado("Bolo", "pão"), marcado("Bolo", "")], [[], []]);
  });
});

describe("Integrações: sem resposta do Home Assistant, os cartões dizem isso, sem os passos de instalar", () => {
  const PASSOS = /Como configurar/;
  const tela = (o = {}) =>
    Object.assign(telaDe({}, { mais: ["_renderVoicePanel", "_renderAiPanel", "_aiInfo", "_loadVoice", "_refreshAi"] }), { _secHead: (ic, nome) => nome, _aiOn: () => true }, o);

  it("o Falar com o Gemini do CorrerIA escolhido: para onde o áudio vai; sem ele lá, só que não foi encontrado", () => {
    const lista = [{ id: "stt.w", name: "Whisper" }, { id: "correria.gemini", name: "Gemini (pelo CorrerIA)" }];
    const v = tela({ _app: () => "correria.gemini", _voice: { ready: true, name: lista[1].name, missing: false, options: lista, auto: { name: "Whisper" } } });
    assert.match(text(v._renderVoicePanel()), /Transcreve com Gemini \(pelo CorrerIA\)\. .*O áudio vai para o Google\. No nível grátis, o Google usa o áudio para melhorar os produtos dele\./);
    v._voice = { ready: true, name: "Whisper", missing: true, options: lista.slice(0, 1), auto: { name: "Whisper" } };
    const r = text(v._renderVoicePanel());
    assert.match(r, /Gemini \(pelo CorrerIA\) \(não encontrado\)/);
    assert.doesNotMatch(r, /vai para o Google/);
  });
  it("o Falar: sem a resposta, o porquê e o Tentar de novo; sem nenhum motor, os passos", async () => {
    const p = tela({ _voice: { ready: false, fora: true, reason: "O Home Assistant não respondeu. Espere um pouco e tente de novo.", options: [] } });
    // 2.177.0: o cartão diz quem não respondeu, e não «Sem fala para texto»
    assert.match(text(p._renderVoicePanel()), /^Falar O Home Assistant não respondeu Espere um pouco e tente de novo\. Tentar de novo$/);
    p._voice = { ready: false, reason: "Crie um assistente de voz.", options: [] };
    assert.match(text(p._renderVoicePanel()), /^Falar Sem fala para texto Crie um assistente de voz\. Verificar de novo Como configurar/);
    p._hass.resolvia = { voiceStatus: async () => Promise.reject(new TypeError("Failed to fetch")) };
    await p._loadVoice(true);
    assert.deepEqual(p._voice, { ready: false, fora: true, reason: "Sem conexão com o Home Assistant. Tente de novo." });
    assert.match(text(p._renderVoicePanel()), /^Falar Sem conexão com o Home Assistant Tente de novo\. Tentar de novo$/);
  });

  it("a IA: «Não configurada» e os passos só sem nenhuma IA na casa", () => {
    const cartao = (ai) => text(tela({ _aiState: { entities: [], ...ai } })._renderAiPanel());
    const nenhuma = cartao({ ready: false, sem_ia: true, reason: "Sem IA configurada." });
    assert.match(nenhuma, /Não configurada Nenhuma IA no Home Assistant\. Siga os passos abaixo\./);
    assert.match(nenhuma, PASSOS);
    const fora = cartao({ ready: false, reason: "O Home Assistant não respondeu. Espere um pouco e tente de novo." });
    assert.match(fora, /A IA não está pronta O Home Assistant não respondeu\. Espere um pouco e tente de novo\./);
    assert.doesNotMatch(fora, PASSOS);
    const saiu = cartao({ ready: false, reason: "O Claude pelo CorrerIA não está disponível." });
    assert.doesNotMatch(saiu, PASSOS, "a escolhida saiu: o porquê basta");
    const texto = cartao({ ready: true, images: false, using: { id: "ai_task.a", name: "Casa" }, reason: "Nenhuma IA do Home Assistant lê fotos." });
    assert.match(texto, /Só lê mensagens/);
    assert.match(texto, PASSOS, "sem quem leia fotos, os passos dizem qual modelo escolher");
    assert.doesNotMatch(cartao({ ready: true, images: true, using: { id: "ai_task.a", name: "Casa" } }), PASSOS);
  });
});
