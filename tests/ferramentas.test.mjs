// lib/ferramentas.js: the tools of the CorrerIA (the WhatsApp, the Claude and the Gemini) over lists in memory,
// with the real Store, Recurring, Placar and Inventario. The routes and the real Home Assistant (simulated) are in
// tests/integration/correria.test.mjs.
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { Ferramentas, toolList, parseDate, parseTime, INSTRUCOES, ErroFerramenta, FerramentaDesconhecida, fotosDe } from "../resolvia/rootfs/app/lib/ferramentas.js";
import { Store } from "../resolvia/rootfs/app/lib/store.js";
import { Recurring } from "../resolvia/rootfs/app/lib/recurring.js";
import { Placar } from "../resolvia/rootfs/app/lib/placar.js";
import { Inventario } from "../resolvia/rootfs/app/lib/inventario.js";
import { tmpDir, fakeLog, local } from "./_helpers.mjs";

const F = { CREATE: 1, DELETE: 2, UPDATE: 4, DUE_DATE: 16, DUE_DATETIME: 32, DESCRIPTION: 64 };
const ALL = 127;
const NOW = local(2026, 11, 8, 10, 0); // a Sunday
const ON = { due: true, repeat: true, points: true, rooms: true, equips: true, ext: true };
const OFF = { due: false, repeat: false, points: false, rooms: false, equips: false, ext: false };

const it_ = (summary, extra = {}) => ({ summary, status: "needs_action", ...extra });

function baseLists() {
  return [
    {
      id: "todo.casa",
      name: "Casa",
      features: ALL,
      owner: "Ana",
      items: [
        it_("Pagar conta de luz", { uid: "u1", due: "2026-11-07" }),
        it_("Trocar filtro do ar", { uid: "u2", due: "2026-11-08", description: "Modelo X [cr:0a1b2c3d]" }),
        it_("Regar as plantas", { uid: "u3", due: "2026-11-10" }),
        it_("Limpar a calha", { uid: "u4", due: "2026-11-30" }),
        it_("Passar pano", { uid: "u5" }),
        it_("Lavar o carro", { uid: "u6", status: "completed" }),
        it_("Consulta", { uid: "u7", due: "2026-11-08T15:00:00.000Z" }),
        it_("Rotina da manhã", { uid: "cr1" }),
        it_("   ", { uid: "u8" }),
      ],
    },
    { id: "todo.mercado", name: "Lista de compras", features: F.CREATE | F.DELETE | F.UPDATE, items: [it_("Leite", { uid: "m1" }), it_("Café", { uid: "m2" })] },
    { id: "todo.google", name: "Google Tasks", features: F.CREATE | F.DELETE | F.UPDATE | F.DUE_DATE | F.DESCRIPTION, items: [it_("Renovar passaporte", { uid: "g1", due: "2026-11-12" })] },
    { id: "todo.avisos", name: "Avisos do condomínio", features: 0, items: [it_("Assembleia", { uid: "a1" })] },
    { id: "todo.chamados", name: "Chamados", features: F.DELETE, items: [it_("Ligar para o síndico", { uid: "c1" })] },
    { id: "todo.velha", name: "Lista velha", features: ALL, hidden: true, items: [it_("Leite", { uid: "v1", due: "2026-11-01" })] },
    { id: "todo.problemas", name: "Problemas", features: ALL, datesInfo: true, items: [it_("Luz do banheiro", { uid: "p1", due: "2026-11-01" })] },
    { id: "todo.caldav", name: "CalDAV", features: ALL, unavailable: true, items: [] },
  ];
}

/** The tools over lists in memory. opts: {on, lists, placar (the file of the CronologIA), mangle (add_item keeps another name), broken (a list id whose items fail)}. */
function setup({ on = ON, lists = baseLists(), placar = null, mangle = false, broken = null, users = { "person.ana": "u-ana" }, comodos = null, suggest = null, idades = {}, extras = {} } = {}) {
  const dir = tmpDir();
  const log = fakeLog();
  const store = new Store(path.join(dir, "data"), log);
  const share = path.join(dir, "share");
  if (placar) {
    fs.mkdirSync(path.join(share, "cronologia"), { recursive: true });
    fs.writeFileSync(path.join(share, "cronologia", "integracao.json"), JSON.stringify({ app: "CronologIA", versao: "1.60.0", gravado_em: new Date().toISOString(), ...placar }));
  }
  const pl = new Placar({ shareDir: share });
  const inv = new Inventario({ shareDir: share, log });
  inv.state = {
    encontrado: true,
    comodos: [
      { id: "cozinha", nome: "Cozinha" },
      { id: "sala", nome: "Sala de estar" },
      { id: "quarto", nome: "Quarto" },
    ],
    itens: [
      { id: "geladeira_1", nome: "Geladeira", comodo: "cozinha" },
      { id: "ar_1", nome: "Ar-condicionado", comodo: "sala" },
      { id: "ar_2", nome: "Ar-condicionado", comodo: "quarto" },
      { id: "tv_1", nome: "TV", comodo: "" },
    ],
  };
  if (comodos) inv.state.comodos = comodos;
  inv.refresh = async () => inv.state; // sem InventarIA de verdade, a leitura não muda nada
  const calls = [];
  const done = [];
  let seq = 100;
  const byId = new Map(lists.map((l) => [l.id, l]));
  const ha = { ready: true, send: async () => ({}) };
  const recurring = new Recurring({ ha, store, log, states: new Map(), now: () => NOW.getTime() });
  const plan = (msg) => {
    const p = pl.read();
    const esp = pl.mirrored(msg.entity_id, msg.uid);
    const n = esp ? esp.pontos : on.points ? store.pointsFor(msg.entity_id, msg.summary) : 0;
    if (!n) return { points: 0 };
    if (!msg.done) return { undo: "k" };
    if (!p || !p.ativo) return { points: 0 };
    const who = msg.quem ? pl.participant(msg.quem) : p.usuarios[msg.userId] || null;
    if (msg.quem && !who) throw Object.assign(new Error("Essa pessoa não está no placar"), { code: "invalid_format" });
    if (!who) return { ask: true, points: n, participantes: p.participantes };
    return { key: "k", who, points: n, participantes: p.participantes };
  };
  let changed = 0;
  const fotos = [];
  const criadas = [];
  const tools = new Ferramentas({
    lists: async () => lists.map(({ items, datesInfo, ...l }) => ({ hidden: false, owner: "", unavailable: false, ...l, due: on.due && !datesInfo && !!(l.features & (F.DUE_DATE | F.DUE_DATETIME)) })),
    items: async (id) => {
      if (id === broken) throw new Error("caiu");
      return structuredClone(byId.get(id).items);
    },
    call: async (service, data, entityId) => {
      calls.push({ service, data, entityId });
      const l = byId.get(entityId);
      const find = (k) => l.items.find((i) => i.uid === k || i.summary === k);
      const fields = (item) => {
        if ("due_date" in data) item.due = data.due_date || undefined;
        if ("due_datetime" in data) item.due = data.due_datetime ? new Date(data.due_datetime.replace(" ", "T")).toISOString() : undefined;
        if ("description" in data) item.description = data.description || undefined;
      };
      if (service === "add_item") {
        const item = { uid: `n${seq++}`, summary: mangle ? data.item.toUpperCase() : data.item, status: "needs_action" };
        fields(item);
        l.items.push(item);
      } else if (service === "update_item") {
        const item = find(data.item);
        if (data.rename) item.summary = data.rename;
        if (data.status) item.status = data.status;
        fields(item);
      } else if (service === "remove_item") l.items = l.items.filter((i) => !data.item.includes(i.uid));
      return {};
    },
    store,
    recurring,
    placar: pl,
    inventario: inv,
    on: () => on,
    userOf: async (p) => users[p.id] || null,
    pointsPlan: plan,
    pointsDone: async (msg) => {
      done.push(msg);
      const r = plan(msg);
      return r.who ? r : { points: 0 };
    },
    roomsFromEquips: (list, summary) => {
      const rooms = [...new Set(store.equipsFor(list, summary).map((id) => inv.state.itens.find((i) => i.id === id).comodo).filter(Boolean))];
      if (rooms.length) store.setRoom(list, summary, rooms);
    },
    changed: () => changed++,
    suggest: () => suggest,
    ages: () => idades,
    createList: async (nome) => {
      if (nome === "Falha") throw new Error("HTTP 401");
      criadas.push(nome);
      return `todo.${nome.toLowerCase().replace(/[^a-z]+/g, "_")}`;
    },
    addPhoto: (jpg) => (fotos.push(jpg), `${String(fotos.length).padStart(16, "0")}.jpg`),
    now: () => NOW.getTime(),
    ...extras,
  });
  const run = async (nome, args, opts) => tools.chamar(nome, args, opts);
  const read = async (nome, args, opts) => JSON.parse(await run(nome, args, opts));
  const fails = async (nome, args, re, opts) => {
    await assert.rejects(run(nome, args, opts), (e) => {
      assert.ok(e instanceof ErroFerramenta, `${e.constructor.name}: ${e.message}`);
      assert.equal(e.status, 400);
      assert.match(e.message, re);
      return true;
    });
  };
  const item = (listId, summary) => byId.get(listId).items.find((i) => i.summary === summary);
  return { tools, inv, run, read, fails, calls, done, store, recurring, lists, byId, item, fotos, criadas, changed: () => changed, volta: () => (broken = null) };
}

const PLACAR = { placar: { ativo: true, periodo: "quinzena", participantes: ["Ana", "Beto"], usuarios: { "u-ana": "Ana" } }, espelho: { "todo.casa": { cr1: { pontos: 7, tipo: "rotina" } } } };

describe("2.185.6: o cômodo e o item cadastrados agora no InventarIA", () => {
  const novo = () => {
    const s = setup({});
    const st = { encontrado: true, comodos: [{ id: "cozinha", nome: "Cozinha" }], itens: [{ id: "geladeira_1", nome: "Geladeira", comodo: "cozinha" }] };
    s.inv.state = st;
    s.inv.lidas = 0;
    s.inv.refresh = async () => {
      s.inv.lidas++;
      s.inv.state = { ...st, comodos: [...st.comodos, { id: "varanda", nome: "Varanda" }], itens: [...st.itens, { id: "rede_1", nome: "Rede", comodo: "varanda" }] };
    };
    return s;
  };
  it("a ferramenta lê o InventarIA de novo antes de dizer que não existe", async () => {
    for (const [args, guarda] of [[{ comodos: ["Varanda"] }, (s) => s.store.rooms], [{ equipamentos: ["Rede"] }, (s) => s.store.equips]]) {
      const s = novo();
      await s.run("criar_tarefa", { lista: "Casa", texto: "Lavar a rede", ...args });
      assert.equal(s.inv.lidas, 1);
      assert.match(JSON.stringify(guarda(s)["todo.casa"]["lavar a rede"]), /varanda|rede_1/);
    }
  });
  it("com o que ele já conhece não pergunta nada; o que não existe mesmo é recusado", async () => {
    const s = novo();
    await s.run("criar_tarefa", { lista: "Casa", texto: "Limpar por trás", comodos: ["Cozinha"], equipamentos: ["Geladeira"] });
    assert.equal(s.inv.lidas, 0);
    await s.fails("criar_tarefa", { lista: "Casa", texto: "Varrer", comodos: ["Garagem"] }, /Cômodo não encontrado: Garagem/);
    await s.run("tarefas", { comodo: "Varanda" });
    assert.equal(s.inv.lidas, 1, "a segunda já conhece a Varanda");
  });
});

describe("ferramentas: the list", () => {
  it("everything on: 8 tools, the reads first, apagar marked", () => {
    const t = toolList(ON);
    assert.deepEqual(t.map((x) => x.nome), ["resumo", "tarefas", "repeticoes", "pontos", "criar_tarefa", "editar_tarefa", "concluir_tarefa", "lembrar_alguem", "apagar_tarefa", "anexar_foto", "ler_arquivo", "comece_por_aqui", "nova_lista", "editar_lista", "alterar_tarefas", "apagar_tarefas", "relatorio", "opcoes", "mudar_opcoes", "tirar_fotos", "anexos", "apagar_repeticoes", "fazer_backup", "agora", "indicadores", "por_pessoa"]);
    for (const x of t) {
      assert.match(x.nome, /^[a-z0-9_]{1,40}$/);
      assert.ok(x.titulo && x.descricao);
      assert.equal(x.entrada.type, "object");
      assert.equal(x.entrada.additionalProperties, false);
      assert.equal(typeof x.grava, "boolean");
      assert.equal(x.apaga, ["apagar_tarefa", "apagar_tarefas", "tirar_fotos", "apagar_repeticoes"].includes(x.nome));
      assert.equal(x.grava, !["resumo", "tarefas", "repeticoes", "pontos", "ler_arquivo", "comece_por_aqui", "relatorio", "opcoes", "agora", "indicadores", "por_pessoa", "anexos"].includes(x.nome));
    }
    assert.deepEqual(Object.keys(t[4].entrada.properties), ["lista", "texto", "prazo", "horario", "notas", "passos", "repetir_dias", "repetir_semana", "repetir_dia_mes", "repetir_ano", "repetir_meses", "repetir_dias_uteis", "pontos", "comodos", "equipamentos", "externo"]);
    assert.deepEqual(t[4].entrada.required, ["lista", "texto"]);
    assert.ok("quem" in t[6].entrada.properties);
    assert.ok("quando" in t[1].entrada.properties && "comodo" in t[1].entrada.properties);
    assert.match(INSTRUCOES, /resolvia_resumo/);
  });
  it("only what is on: no points, no repetition, no rooms", () => {
    const t = toolList(OFF);
    assert.deepEqual(t.map((x) => x.nome), ["resumo", "tarefas", "criar_tarefa", "editar_tarefa", "concluir_tarefa", "lembrar_alguem", "apagar_tarefa", "anexar_foto", "ler_arquivo", "comece_por_aqui", "nova_lista", "editar_lista", "alterar_tarefas", "apagar_tarefas", "relatorio", "opcoes", "mudar_opcoes", "tirar_fotos", "anexos", "fazer_backup", "agora", "indicadores", "por_pessoa"]);
    assert.deepEqual(Object.keys(t[2].entrada.properties), ["lista", "texto", "notas", "passos"]);
    assert.deepEqual(Object.keys(t[3].entrada.properties), ["id", "lista", "texto", "notas", "passos", "mover_para"]);
    assert.deepEqual(Object.keys(t[4].entrada.properties), ["id", "lista", "passo", "concluida"]);
    assert.deepEqual(Object.keys(t[1].entrada.properties), ["lista", "busca", "situacao", "na_lista_ha_dias", "limite"]);
    assert.equal(setup({ on: OFF }).tools.lista().length, 23);
    assert.deepEqual(Object.keys(t[11].entrada.properties), ["lista", "nome", "cor", "ativa"], "sem De quem é: sem de_quem");
    assert.ok("de_quem" in toolList({ ...OFF, owners: true })[11].entrada.properties);
  });
  it("an unknown tool is a 404; arguments that are not an object count as none", async () => {
    const s = setup();
    await assert.rejects(s.run("voar", {}), (e) => e instanceof FerramentaDesconhecida && e.status === 404 && e.message === "Ferramenta desconhecida: voar.");
    await assert.rejects(s.run(undefined, {}), FerramentaDesconhecida);
    assert.equal(JSON.parse(await s.run("resumo", ["x"])).hoje, "2026-11-08");
    assert.equal(JSON.parse(await s.run("tarefas", null)).encontradas, 13);
  });
});

describe("ferramentas: dates and times", () => {
  it("dates: words, ISO and the Brazilian way; a day that does not exist is refused", () => {
    assert.equal(parseDate("hoje", NOW), "2026-11-08");
    assert.equal(parseDate("Amanhã", NOW), "2026-11-09");
    assert.equal(parseDate("ontem", NOW), "2026-11-07");
    assert.equal(parseDate("depois de amanhã", NOW), "2026-11-10");
    assert.equal(parseDate("2026-12-1", NOW), "2026-12-01");
    assert.equal(parseDate("9/11/2027", NOW), "2027-11-09");
    assert.equal(parseDate("25/12", NOW), "2026-12-25");
    assert.equal(parseDate("hoje"), parseDate("hoje", new Date()));
    for (const bad of ["31/02/2026", "2026-13-01", "semana que vem", "", null]) assert.throws(() => parseDate(bad, NOW), /Data inválida: .*Use AAAA-MM-DD/);
  });
  it("times: 14:30, 9h, 14h30, 9", () => {
    assert.equal(parseTime("14:30"), "14:30");
    assert.equal(parseTime("9h"), "09:00");
    assert.equal(parseTime("14h30"), "14:30");
    assert.equal(parseTime(" 7 "), "07:00");
    for (const bad of ["25:00", "12:61", "meio-dia"]) assert.throws(() => parseTime(bad), /Horário inválido: .*HH:MM/);
  });
});

describe("ferramentas: resumo", () => {
  it("the lists, what is late, today and in 7 days (marked, available lists), and what is on", async () => {
    const s = setup({ placar: PLACAR });
    const r = await s.read("resumo", {}, { pessoa: { id: "person.ana", nome: "Ana" } });
    assert.equal(r.hoje, "2026-11-08");
    assert.equal(r.dia_da_semana, "domingo");
    const casa = r.listas.find((l) => l.id === "todo.casa");
    assert.deepEqual(casa, { id: "todo.casa", nome: "Casa", pendentes: 7, de: "Ana", aceita: "adicionar, concluir e editar, apagar, prazo, horário, notas", atrasadas: 1, vencem_hoje: 2 });
    assert.equal(r.listas.find((l) => l.id === "todo.avisos").aceita, "só leitura");
    assert.equal(r.listas.find((l) => l.id === "todo.velha").oculta, true);
    assert.equal(r.listas.find((l) => l.id === "todo.velha").atrasadas, undefined, "a hidden list is not counted");
    assert.equal(r.listas.find((l) => l.id === "todo.caldav").indisponivel, true);
    assert.equal(r.listas.find((l) => l.id === "todo.problemas").datas, "informação, não prazo");
    assert.deepEqual(r.atrasadas.map((t) => t.id), ["todo.casa:u1"]);
    assert.deepEqual(r.vencem_hoje.map((t) => t.texto), ["Trocar filtro do ar", "Consulta"]);
    assert.equal(r.vencem_hoje[1].prazo, "2026-11-08 12:00");
    assert.deepEqual(r.proximos_7_dias.map((t) => t.id), ["todo.casa:u3", "todo.google:g1"]);
    assert.equal(r.sem_prazo, 7);
    assert.equal(r.ligado, "prazos, repetição, pontos, cômodos, equipamentos, serviços externos");
    assert.deepEqual(r.placar, { participantes: ["Ana", "Beto"], voce: "Ana" });
    assert.deepEqual(r.comodos, ["Cozinha", "Sala de estar", "Quarto"]);
  });
  it("2.185.4: a list that does not answer is named (in the resumo and in the tasks), and only until it answers again", async () => {
    const s = setup({ broken: "todo.google" });
    let r = await s.read("resumo", {});
    assert.deepEqual(r.listas.filter((l) => l.indisponivel).map((l) => l.nome), ["Google Tasks", "CalDAV"]);
    r = await s.read("tarefas", {});
    assert.deepEqual(r.listas_sem_resposta, ["Google Tasks", "CalDAV"]);
    assert.ok(!r.tarefas.some((x) => x.lista === "Google Tasks"));
    assert.deepEqual((await s.read("tarefas", { lista: "Google Tasks" })).listas_sem_resposta, ["Google Tasks"]);
    assert.equal((await s.read("tarefas", { lista: "Casa" })).listas_sem_resposta, undefined, "the others are not of this answer");
    s.volta();
    r = await s.read("tarefas", { lista: "Google Tasks" });
    assert.deepEqual([r.encontradas, r.listas_sem_resposta], [1, undefined]);
    assert.deepEqual((await s.read("tarefas", {})).listas_sem_resposta, ["CalDAV"]);
  });
  it("a hidden list out of reach is only named when asked for", async () => {
    const s = setup({ broken: "todo.velha" });
    assert.deepEqual((await s.read("tarefas", {})).listas_sem_resposta, ["CalDAV"]);
    assert.deepEqual((await s.read("tarefas", { lista: "Lista velha" })).listas_sem_resposta, ["Lista velha"]);
  });
  it("more than 50 late: the first 50 and the total; without the CronologIA, no scoreboard", async () => {
    const lists = baseLists();
    for (let k = 0; k < 55; k++) lists[0].items.push(it_(`Atrasada ${k}`, { uid: `x${k}`, due: "2026-11-01" }));
    const r = await setup({ lists }).read("resumo", {});
    assert.equal(r.atrasadas.length, 50);
    assert.equal(r.atrasadas_total, 56);
    assert.equal(r.vencem_hoje_total, undefined);
    assert.match(r.placar, /desligado ou sem CronologIA/);
  });
  it("everything off: no deadlines (the pending ones counted), nothing else", async () => {
    const r = await setup({ on: OFF }).read("resumo", {});
    assert.equal(r.atrasadas, undefined);
    assert.equal(r.pendentes_sem_prazo, 13);
    assert.equal(r.ligado, "nada além das listas");
    assert.equal(r.placar, undefined);
    assert.equal(r.comodos, undefined);
    assert.equal(r.listas.find((l) => l.id === "todo.casa").aceita, "adicionar, concluir e editar, apagar, notas");
  });
  it("a list whose items do not come is shown empty", async () => {
    const r = await setup({ broken: "todo.mercado" }).read("resumo", {});
    assert.equal(r.listas.find((l) => l.id === "todo.mercado").pendentes, 0);
  });
});

describe("ferramentas: tarefas", () => {
  it("the pending ones of the marked lists, late first; each with its id and what the app keeps", async () => {
    const s = setup({ placar: PLACAR });
    s.store.setPoints("todo.casa", "Regar as plantas", 10);
    s.store.setRoom("todo.casa", "Regar as plantas", ["sala", "sumiu"]);
    s.store.setEquip("todo.casa", "Regar as plantas", ["geladeira_1"]);
    s.store.setExternal("todo.casa", "Limpar a calha", "Calheiro");
    s.store.setExternal("todo.casa", "Passar pano", true);
    s.recurring.setRule({ entity_id: "todo.casa", uid: "u3", summary: "Regar as plantas", days: 7 });
    const r = await s.read("tarefas", {});
    assert.equal(r.encontradas, 13);
    const info = r.tarefas.find((t) => t.id === "todo.problemas:p1");
    assert.deepEqual([info.data, info.prazo, info.atrasada], ["2026-11-01", undefined, undefined], "dates as information: data, not prazo");
    assert.deepEqual(r.tarefas[0], { id: "todo.casa:u1", lista: "Casa", texto: "Pagar conta de luz", situacao: "pendente", prazo: "2026-11-07", atrasada: true });
    const regar = r.tarefas.find((t) => t.id === "todo.casa:u3");
    assert.deepEqual(regar, { id: "todo.casa:u3", lista: "Casa", texto: "Regar as plantas", situacao: "pendente", prazo: "2026-11-10", repete: "toda semana", pontos: 10, comodos: ["Sala de estar"], equipamentos: ["Geladeira"] });
    assert.equal(r.tarefas.find((t) => t.id === "todo.casa:u2").notas, "Modelo X");
    assert.equal(r.tarefas.find((t) => t.id === "todo.casa:u4").externo, "Calheiro");
    assert.equal(r.tarefas.find((t) => t.id === "todo.casa:u5").externo, "sim");
    assert.deepEqual(r.tarefas.find((t) => t.id === "todo.casa:cr1"), { id: "todo.casa:cr1", lista: "Casa", texto: "Rotina da manhã", situacao: "pendente", cronologia: "rotina (vem do CronologIA)", pontos: 7 });
    assert.ok(!r.tarefas.some((t) => t.lista === "Lista velha"), "a hidden list only by its name");
  });
  it("by list, text (in the notes too), deadline, situation and room; with a limit", async () => {
    const s = setup();
    s.store.setRoom("todo.casa", "Passar pano", "cozinha");
    const ids = async (args) => (await s.read("tarefas", args)).tarefas.map((t) => t.id);
    assert.deepEqual(await ids({ lista: "lista velha" }), ["todo.velha:v1"]);
    assert.deepEqual(await ids({ busca: "modelo x" }), ["todo.casa:u2"]);
    assert.deepEqual(await ids({ lista: "Casa", quando: "atrasadas" }), ["todo.casa:u1"]);
    assert.deepEqual(await ids({ lista: "Casa", quando: "hoje" }), ["todo.casa:u2", "todo.casa:u7"]);
    assert.deepEqual(await ids({ quando: "proximos_7_dias" }), ["todo.casa:u2", "todo.casa:u7", "todo.casa:u3", "todo.google:g1"]);
    assert.deepEqual(await ids({ lista: "todo.casa", quando: "sem_prazo" }), ["todo.casa:u5", "todo.casa:cr1"]);
    assert.equal((await ids({ lista: "todo.casa", quando: "com_prazo" })).length, 5);
    assert.deepEqual(await ids({ situacao: "concluidas" }), ["todo.casa:u6"]);
    assert.equal((await ids({ lista: "casa", situacao: "todas" })).length, 8);
    assert.deepEqual(await ids({ comodo: "cozinha" }), ["todo.casa:u5"]);
    const r = await s.read("tarefas", { limite: 2 });
    assert.deepEqual([r.encontradas, r.mostrando, r.tarefas.length], [13, 2, 2]);
  });
  it("what is off or wrong is refused, saying what is accepted", async () => {
    const s = setup({ on: OFF });
    await s.fails("tarefas", { quando: "hoje" }, /Controlar prazos está desligado/);
    await s.fails("tarefas", { comodo: "Cozinha" }, /Usar cômodos está desligado/);
    await setup().fails("tarefas", { quando: "amanha" }, /quando: atrasadas, hoje/);
    await setup().fails("tarefas", { comodo: "Garagem" }, /Cômodo não encontrado: Garagem. Os cômodos: Cozinha, Sala de estar, Quarto/);
    await setup().fails("tarefas", { lista: "Compras e mais" }, /Lista não encontrada: Compras e mais. As listas: Casa \(todo.casa\), Lista de compras \(todo.mercado\)/);
  });
});

describe("ferramentas: repeticoes and pontos", () => {
  it("the repeating tasks: every how many days, pending or when they come back", async () => {
    const s = setup();
    s.recurring.setRule({ entity_id: "todo.casa", uid: "u3", summary: "Regar as plantas", days: 3 });
    s.recurring.setRule({ entity_id: "todo.casa", summary: "Passar pano", days: 1 });
    s.recurring.setRule({ entity_id: "todo.mercado", uid: "sumiu", summary: "Pão", days: 30 });
    const lavar = s.recurring.setRule({ entity_id: "todo.casa", uid: "u6", summary: "Lavar o carro", days: 14 });
    lavar.completed_at = NOW.getTime();
    lavar.reopen_at = local(2026, 11, 22).getTime();
    const r = await s.read("repeticoes", {});
    assert.equal(r.total, 4);
    assert.deepEqual(r.repeticoes, [
      { lista: "Casa", texto: "Regar as plantas", repete: "a cada 3 dias", dias: 3, id: "todo.casa:u3", situacao: "pendente" },
      { lista: "Casa", texto: "Passar pano", repete: "todo dia", dias: 1, id: "todo.casa:u5", situacao: "pendente" },
      { lista: "Casa", texto: "Lavar o carro", repete: "a cada 2 semanas", dias: 14, id: "todo.casa:u6", situacao: "concluída, volta em 2026-11-22" },
      { lista: "Lista de compras", texto: "Pão", repete: "todo mês", dias: 30, situacao: "pendente" },
    ]);
    // 2.108.0 (o dono: "busca rápida de uma tarefa que se repete"): a busca, sem acento nem maiúscula, no nome ou na lista
    assert.deepEqual((await s.read("repeticoes", { busca: "PAO" })).repeticoes.map((x) => x.texto), ["Pão"]);
    assert.deepEqual((await s.read("repeticoes", { busca: "casa" })).repeticoes.map((x) => x.texto), ["Regar as plantas", "Passar pano", "Lavar o carro"]);
    assert.equal((await s.read("repeticoes", { busca: "nada disso" })).total, 0);
    await setup({ on: OFF }).fails("repeticoes", {}, /Repetir tarefas está desligado/);
  });
  it("the scoreboard and what each task is worth (the tasks of the CronologIA too)", async () => {
    const s = setup({ placar: PLACAR });
    s.store.setPoints("todo.casa", "Pagar conta de luz", 20);
    s.store.setPoints("todo.casa", "Tarefa que saiu", 5);
    const r = await s.read("pontos", {}, { pessoa: { id: "person.beto", nome: "beto" } });
    assert.deepEqual(r.placar, { participantes: ["Ana", "Beto"], fecha: "a cada 15 dias", voce: "Beto" });
    assert.deepEqual(r.tarefas, [
      { id: "todo.casa:u1", lista: "Casa", texto: "Pagar conta de luz", pontos: 20, situacao: "pendente" },
      { id: "todo.casa:cr1", lista: "Casa", texto: "Rotina da manhã", pontos: 7, situacao: "pendente", cronologia: true },
      { lista: "Casa", texto: "tarefa que saiu", pontos: 5, situacao: "fora da lista agora" },
    ]);
  });
  it("the scoreboard off, taken over or missing; a closing period it does not know; no person", async () => {
    const off = await setup({ placar: { placar: { ativo: false, participantes: ["Ana"] } } }).read("pontos", {});
    assert.match(off.placar, /^Placar desligado no CronologIA: /);
    const gone = await setup({ placar: { resolvia: false, placar: { ativo: true, participantes: ["Ana"] } } }).read("pontos", {});
    assert.match(gone.placar, /a integração com o ResolvIA está desligada lá/);
    assert.match((await setup().read("pontos", {})).placar, /^CronologIA não encontrado/);
    const odd = await setup({ placar: { placar: { ativo: true, periodo: "ano", participantes: ["Ana"], usuarios: {} } } }).read("pontos", {}, { pessoa: { id: "person.zeca", nome: "Zeca" } });
    assert.deepEqual(odd.placar, { participantes: ["Ana"], fecha: "toda semana", voce: null });
    // 2.173.0: o Outro do O placar fecha (o CronologIA 1.219.0)
    const outro = await setup({ placar: { placar: { ativo: true, periodo: "outro", cada: "10 dias", participantes: ["Ana"], usuarios: {} } } }).read("pontos", {}, { pessoa: { id: "person.zeca", nome: "Zeca" } });
    assert.equal(outro.placar.fecha, "a cada 10 dias");
    assert.equal((await setup({ placar: PLACAR }).read("pontos", {})).placar.voce, null);
    await setup({ on: OFF }).fails("pontos", {}, /Usar recompensas está desligado/);
  });
});

describe("ferramentas: criar_tarefa", () => {
  it("creates with deadline, time, notes, repetition, points, rooms, equipment and who does it; returns the id", async () => {
    const s = setup();
    const txt = await s.run("criar_tarefa", { lista: "casa", texto: "Trocar a lâmpada", prazo: "amanhã", horario: "18h", notas: "LED", repetir_dias: 30, pontos: 15, comodos: "Cozinha, quarto", equipamentos: ["TV"], externo: "Eletricista" });
    assert.equal(txt, "Criada em Casa: Trocar a lâmpada · prazo 2026-11-09 18:00 · repete todo mês · 15 pontos · Cozinha · Quarto · TV · serviço externo: Eletricista. id: todo.casa:n100");
    assert.deepEqual(s.calls.at(-1), { service: "add_item", data: { item: "Trocar a lâmpada", due_datetime: "2026-11-09 18:00:00", description: "LED" }, entityId: "todo.casa" });
    const rule = Object.values(s.store.rules).find((r) => r.summary === "Trocar a lâmpada");
    assert.deepEqual([rule.uid, rule.days], ["n100", 30]);
    assert.equal(s.store.pointsFor("todo.casa", "trocar a LAMPADA"), 15);
    assert.equal(s.changed(), 1);
  });
  it("several at once, one per line (a date only list takes the day); a pending twin is pointed out", async () => {
    const s = setup();
    const txt = await s.run("criar_tarefa", { lista: "todo.google", texto: "Pagar IPVA\nRenovar passaporte\n\nPagar IPVA", prazo: "30/11/2026", externo: "sim" });
    assert.equal(txt, "Criadas 2 tarefas em Google Tasks (prazo 2026-11-30 · serviço externo): Pagar IPVA (id todo.google:n100), Renovar passaporte (id todo.google:n101).\nAtenção: já havia uma tarefa pendente igual (Renovar passaporte, id todo.google:g1). Se foi engano, apague uma delas.");
    assert.deepEqual(s.calls[0].data, { item: "Pagar IPVA", due_date: "2026-11-30" });
    await s.run("criar_tarefa", { lista: "Google", texto: "Pagar IPVA\nRenovar passaporte" });
    const twice = await s.run("criar_tarefa", { lista: "Google", texto: "Pagar IPVA\nRenovar passaporte" });
    assert.match(twice, /já havia tarefas pendentes iguais \(Pagar IPVA, id todo.google:n100; Renovar passaporte, id todo.google:g1\)/);
  });
  it("comodos 'todos' are every room; an item by its name with the room; without an id when Home Assistant changed the name", async () => {
    const s = setup({ mangle: true });
    assert.equal(await s.run("criar_tarefa", { lista: "casa", texto: "Tirar o pó", comodos: ["todos"] }), "Criada em Casa: Tirar o pó · Cozinha · Sala de estar · Quarto.");
    assert.equal(await s.run("criar_tarefa", { lista: "casa", texto: "Limpar filtro\nVer gás", equipamentos: ["Ar-condicionado (Quarto)"] }), "Criadas 2 tarefas em Casa (Quarto · Ar-condicionado): Limpar filtro, Ver gás.");
    assert.deepEqual(s.store.equipsFor("todo.casa", "Ver gás"), ["ar_2"]);
    assert.deepEqual(s.store.roomsFor("todo.casa", "Ver gás"), ["quarto"], "the room comes from the item");
  });
  it("refuses what the list or the app does not take, before adding anything", async () => {
    const s = setup();
    await s.fails("criar_tarefa", { texto: "x" }, /Falta a lista. As listas: Casa \(todo.casa\)/);
    await s.fails("criar_tarefa", { lista: "Casa", texto: " \n " }, /Falta o texto da tarefa/);
    await s.fails("criar_tarefa", { lista: "CalDAV", texto: "x" }, /A lista CalDAV está indisponível/);
    await s.fails("criar_tarefa", { lista: "Chamados", texto: "x" }, /A lista Chamados não deixa criar tarefas/);
    await s.fails("criar_tarefa", { lista: "Lista de compras", texto: "x", prazo: "hoje" }, /A lista Lista de compras não aceita prazo/);
    await s.fails("criar_tarefa", { lista: "Google Tasks", texto: "x", prazo: "hoje", horario: "10:00" }, /não aceita horário, só a data/);
    await s.fails("criar_tarefa", { lista: "Casa", texto: "x", horario: "10:00" }, /Diga também o prazo/);
    await s.fails("criar_tarefa", { lista: "Casa", texto: "x", prazo: "32/11" }, /Data inválida/);
    await s.fails("criar_tarefa", { lista: "Lista de compras", texto: "x", notas: "y" }, /não aceita notas/);
    await s.fails("criar_tarefa", { lista: "Casa", texto: "x", repetir_dias: 0 }, /repetir_dias: de 1 a 365/);
    await s.fails("criar_tarefa", { lista: "Casa", texto: "x", pontos: 1001 }, /pontos: de 0 a 1000/);
    await s.fails("criar_tarefa", { lista: "Casa", texto: "x", comodos: ["Garagem"] }, /Cômodo não encontrado: Garagem/);
    await s.fails("criar_tarefa", { lista: "Casa", texto: "x", comodos: ["a"] }, /Cômodo não encontrado: a/);
    await s.fails("criar_tarefa", { lista: "Casa", texto: "x", equipamentos: ["Ar-condicionado"] }, /Mais de um equipamento com esse nome: Ar-condicionado \(Sala de estar\); Ar-condicionado \(Quarto\)/);
    await s.fails("criar_tarefa", { lista: "Casa", texto: "x", equipamentos: ["Fogão"] }, /Equipamento não encontrado: Fogão/);
    // 2.185.5: com o InventarIA fechado, a IA ouve que ele não respondeu, e não que o cômodo ou o item não existe
    s.tools.c.inventario.state.erro = "O InventarIA não respondeu. Espere um pouco e tente de novo.";
    await s.fails("criar_tarefa", { lista: "Casa", texto: "x", equipamentos: ["Fogão"] }, /^O InventarIA não respondeu\. Espere um pouco e tente de novo\.$/);
    await s.fails("criar_tarefa", { lista: "Casa", texto: "x", comodos: ["Garagem"] }, /^O InventarIA não respondeu\. Espere um pouco e tente de novo\.$/);
    await s.fails("criar_tarefa", { lista: "Casa", texto: "x", equipamentos: ["Ar-condicionado"] }, /Mais de um equipamento com esse nome/);
    s.tools.c.inventario.state.erro = null;
    assert.equal(s.calls.length, 0);
    const off = setup({ on: OFF });
    await off.fails("criar_tarefa", { lista: "Casa", texto: "x", prazo: "hoje" }, /Controlar prazos está desligado no ResolvIA/);
    await off.fails("criar_tarefa", { lista: "Casa", texto: "x", repetir_dias: 7 }, /Repetir tarefas está desligado/);
    await off.fails("criar_tarefa", { lista: "Casa", texto: "x", pontos: 5 }, /Usar recompensas está desligado/);
    await off.fails("criar_tarefa", { lista: "Casa", texto: "x", comodos: ["Sala"] }, /Usar cômodos está desligado/);
    await off.fails("criar_tarefa", { lista: "Casa", texto: "x", equipamentos: ["TV"] }, /Usar equipamentos está desligado/);
    await off.fails("criar_tarefa", { lista: "Casa", texto: "x", externo: "Pintor" }, /Serviços externos está desligado/);
    // empty values of what is off are as if nothing came
    assert.match(await off.run("criar_tarefa", { lista: "Casa", texto: "Varrer", pontos: 0, comodos: [], prazo: "", externo: null }), /^Criada em Casa: Varrer\. id: todo.casa:n100$/);
  });
});

describe("ferramentas: editar_tarefa", () => {
  it("renames (points, rooms, equipment and who does it go along) and changes the deadline", async () => {
    const s = setup();
    s.store.setPoints("todo.casa", "Regar as plantas", 10);
    s.store.setRoom("todo.casa", "Regar as plantas", "sala");
    s.store.setEquip("todo.casa", "Regar as plantas", "tv_1");
    s.store.setExternal("todo.casa", "Regar as plantas", "Jardineiro");
    const txt = await s.run("editar_tarefa", { id: "todo.casa:u3", texto: "Regar o jardim", prazo: "2026-11-11", horario: "7:30" });
    assert.equal(txt, "Alterada em Casa: Regar o jardim · prazo 2026-11-11 07:30 · 10 pontos · Sala de estar · TV · serviço externo: Jardineiro. Antes: Regar as plantas · prazo 2026-11-10 · 10 pontos · Sala de estar · TV · serviço externo: Jardineiro. id: todo.casa:u3");
    assert.deepEqual(s.calls[0].data, { item: "u3", rename: "Regar o jardim", due_datetime: "2026-11-11 07:30:00" });
    assert.equal(s.store.pointsFor("todo.casa", "Regar as plantas"), 0);
    assert.equal(s.store.pointsFor("todo.casa", "Regar o jardim"), 10);
    assert.deepEqual(s.store.roomsFor("todo.casa", "Regar o jardim"), ["sala"]);
    assert.equal(s.store.externalFor("todo.casa", "Regar o jardim"), "Jardineiro");
  });
  it("with rooms and equipment off, a rename takes them along too (as the screen does)", async () => {
    const s = setup({ on: { ...ON, rooms: false, equips: false } });
    s.store.setRoom("todo.casa", "Passar pano", "sala");
    await s.run("editar_tarefa", { id: "Passar pano", texto: "Passar pano na casa" });
    assert.deepEqual(s.store.roomsFor("todo.casa", "Passar pano"), []);
    assert.deepEqual(s.store.roomsFor("todo.casa", "Passar pano na casa"), ["sala"]);
  });
  it("a field the tool does not have is refused, with the ones it takes now; one of an option off says which option", async () => {
    const s = setup({ on: { ...ON, rooms: false } });
    await assert.rejects(s.run("criar_tarefa", { lista: "Casa", texto: "Pagar a luz", valor: 50 }), (e) => {
      assert.equal(e.status, 400);
      assert.match(e.message, /^Argumento desconhecido: valor\. Valem: lista, texto, prazo, /);
      assert.doesNotMatch(e.message, /comodos/, "the rooms are off");
      return true;
    });
    assert.equal(s.item("todo.casa", "Pagar a luz"), undefined, "nothing is created");
    await assert.rejects(s.run("criar_tarefa", { lista: "Casa", texto: "Pagar a luz", comodos: ["Sala"] }), /desligado no ResolvIA/);
    await assert.rejects(s.run("resumo", { x: 1 }), { message: "Argumento desconhecido: x. Valem: nenhum." });
  });
  it("notes keep the mark of the CronologIA; the deadline and the time can be cleared", async () => {
    const s = setup();
    await s.run("editar_tarefa", { id: "todo.casa:u2", notas: "Modelo Y" });
    assert.equal(s.item("todo.casa", "Trocar filtro do ar").description, "Modelo Y [cr:0a1b2c3d]");
    await s.run("editar_tarefa", { id: "todo.casa:u2", notas: "" });
    assert.equal(s.item("todo.casa", "Trocar filtro do ar").description, "[cr:0a1b2c3d]");
    await s.run("editar_tarefa", { id: "Passar pano", notas: "Com cera" });
    await s.run("editar_tarefa", { id: "Passar pano", notas: "" });
    assert.equal(s.item("todo.casa", "Passar pano").description, undefined);
    assert.match(await s.run("editar_tarefa", { id: "Consulta", horario: "dia todo" }), /^Alterada em Casa: Consulta · prazo 2026-11-08\. Antes: Consulta · prazo 2026-11-08 12:00\./);
    assert.match(await s.run("editar_tarefa", { id: "Consulta", horario: "16:00" }), /prazo 2026-11-08 16:00\./);
    assert.match(await s.run("editar_tarefa", { id: "Pagar conta de luz", prazo: "sem prazo" }), /^Alterada em Casa: Pagar conta de luz\. Antes: Pagar conta de luz · prazo 2026-11-07\./);
    assert.equal(s.item("todo.casa", "Pagar conta de luz").due, undefined);
    assert.deepEqual(s.calls.at(-1).data, { item: "u1", due_date: null });
  });
  it("2.185.5: the room of a task with an item is the one of the item, as on the screen (another one went back by itself)", async () => {
    const s = setup();
    s.store.setEquip("todo.casa", "Passar pano", ["geladeira_1", "tv_1"]);
    s.store.setRoom("todo.casa", "Passar pano", ["cozinha"]);
    const diz = /O cômodo desta tarefa é o do item dela: Geladeira \(Cozinha\)\. Para mudar, mande também equipamentos/;
    await s.fails("editar_tarefa", { id: "Passar pano", comodos: ["Quarto"], pontos: 5 }, diz);
    await s.fails("editar_tarefa", { id: "Passar pano", comodos: [] }, diz);
    assert.deepEqual([s.store.roomsFor("todo.casa", "Passar pano"), s.store.pointsFor("todo.casa", "Passar pano")], [["cozinha"], 0], "nothing half done");
    assert.match(await s.run("alterar_tarefas", { ids: ["todo.casa:u1", "Passar pano"], comodos: ["Quarto"] }), /^1 tarefa alterada\. Não deu em 1: Passar pano: O cômodo desta tarefa/);
    // o cômodo do item, dito de novo, e o item trocado ou tirado junto, valem
    assert.match(await s.run("editar_tarefa", { id: "Passar pano", comodos: ["Cozinha"], pontos: 5 }), /5 pontos · Cozinha/);
    assert.match(await s.run("editar_tarefa", { id: "Passar pano", comodos: ["Quarto"], equipamentos: [] }), /5 pontos · Quarto\./);
    assert.deepEqual([s.store.roomsFor("todo.casa", "Passar pano"), s.store.equipsFor("todo.casa", "Passar pano")], [["quarto"], []]);
    // um item sem cômodo não manda no da tarefa; com os equipamentos desligados, também não
    s.store.setEquip("todo.casa", "Passar pano", ["tv_1"]);
    assert.match(await s.run("editar_tarefa", { id: "Passar pano", comodos: ["Sala"] }), /Sala de estar/);
  });
  it("repetition, points, rooms and who does it on their own (no change in Home Assistant)", async () => {
    const s = setup();
    await s.run("editar_tarefa", { id: "Passar pano", repetir_dias: 7, pontos: 5, comodos: ["Sala"], externo: "sim" });
    assert.equal(s.calls.length, 0);
    assert.equal(Object.values(s.store.rules)[0].days, 7);
    assert.equal(s.store.externalFor("todo.casa", "Passar pano"), true);
    await s.run("editar_tarefa", { id: "Passar pano", repetir_dias: 7 });
    await s.run("editar_tarefa", { id: "Passar pano", repetir_dias: 0, pontos: 0, comodos: [], externo: "" });
    assert.deepEqual([Object.keys(s.store.rules).length, s.store.pointsFor("todo.casa", "Passar pano"), s.store.externalFor("todo.casa", "Passar pano")], [0, 0, null]);
    // a list that only lets delete: what the app keeps can change, not the task in Home Assistant
    assert.match(await s.run("editar_tarefa", { id: "Ligar para o síndico", pontos: 3 }), /3 pontos/);
    await s.fails("editar_tarefa", { id: "Ligar para o síndico", texto: "Ligar já" }, /A lista Chamados não deixa editar tarefas/);
    await s.fails("editar_tarefa", { id: "Ligar para o síndico", repetir_dias: 3 }, /A lista Chamados não deixa repetir/);
  });
  it("moves to another list with what it has; what does not fit there is said", async () => {
    const s = setup();
    s.store.setPoints("todo.casa", "Regar as plantas", 10);
    s.store.setRoom("todo.casa", "Regar as plantas", "sala");
    s.store.setEquip("todo.casa", "Regar as plantas", "tv_1");
    s.store.setExternal("todo.casa", "Regar as plantas", true);
    s.recurring.setRule({ entity_id: "todo.casa", uid: "u3", summary: "Regar as plantas", days: 3 });
    s.byId.get("todo.casa").items[2].description = "Com adubo";
    const txt = await s.run("editar_tarefa", { id: "todo.casa:u3", mover_para: "compras" });
    assert.equal(txt, "Movida de Casa para Lista de compras: Regar as plantas · repete a cada 3 dias · 10 pontos · Sala de estar · TV · serviço externo. id: todo.mercado:n100\nA lista Lista de compras não aceita o prazo nem as notas: ficou de fora.");
    assert.deepEqual(s.calls.map((c) => [c.service, c.entityId]), [["add_item", "todo.mercado"], ["remove_item", "todo.casa"]]);
    assert.deepEqual(s.calls[0].data, { item: "Regar as plantas" });
    assert.equal(s.store.pointsFor("todo.casa", "Regar as plantas"), 0);
    assert.deepEqual(s.store.roomsFor("todo.casa", "Regar as plantas"), []);
    assert.equal(s.store.externalFor("todo.casa", "Regar as plantas"), null);
    assert.deepEqual(Object.values(s.store.rules).map((r) => [r.entity_id, r.uid, r.days]), [["todo.mercado", "n100", 3]]);
  });
  it("moves with a new name and deadline to a list that takes them; refuses lists that do not let", async () => {
    const s = setup({ mangle: true });
    assert.equal(await s.run("editar_tarefa", { id: "Leite", lista: "compras", mover_para: "todo.casa", texto: "Leite em pó", prazo: "hoje", notas: "2 latas" }), "Movida de Lista de compras para Casa: Leite em pó.");
    assert.deepEqual(s.calls[0].data, { item: "Leite em pó", due_date: "2026-11-08", description: "2 latas" });
    await s.fails("editar_tarefa", { id: "Assembleia", mover_para: "Casa" }, /A lista Avisos do condomínio não deixa tirar tarefas/);
    await s.fails("editar_tarefa", { id: "Ligar para o síndico", mover_para: "Avisos" }, /A lista Avisos do condomínio não deixa receber tarefas/);
    await s.fails("editar_tarefa", { id: "Café", mover_para: "Lugar nenhum" }, /Lista de destino não encontrada: Lugar nenhum/);
  });
  it("a task of the CronologIA is edited there; nothing to change is refused, saying what can", async () => {
    const s = setup({ placar: PLACAR });
    await s.fails("editar_tarefa", { id: "todo.casa:cr1", texto: "x" }, /Rotina da manhã vem do CronologIA: para editar, use o CronologIA/);
    await s.fails("editar_tarefa", { id: "Passar pano" }, /Diga o que muda: texto, prazo, horario, notas, passos, repetir_dias, repetir_semana, repetir_dia_mes, repetir_ano, repetir_meses, repetir_dias_uteis, pontos, comodos, equipamentos, externo, mover_para\./);
    await setup({ on: OFF }).fails("editar_tarefa", { id: "Passar pano", lista: "Casa" }, /Diga o que muda: texto, notas, passos, mover_para\./);
  });
});

describe("ferramentas: finding a task", () => {
  it("by its id, by its name (whole or a part), the pending one first; the list narrows it", async () => {
    const s = setup();
    assert.match(await s.run("apagar_tarefa", { id: "todo.mercado:m2" }), /^Apagada: Café \(Lista de compras\)\.$/);
    assert.match(await s.run("concluir_tarefa", { id: "conta de luz" }), /^Concluída: Pagar conta de luz \(Casa\)\./);
    s.byId.get("todo.casa").items.push(it_("Lavar o carro", { uid: "u9" }));
    assert.match(await s.run("concluir_tarefa", { id: "lavar o carro" }), /^Concluída: Lavar o carro/);
    assert.equal(s.calls.at(-1).data.item, "u9", "the pending one");
    await s.fails("concluir_tarefa", { id: "Leite" }, /Mais de uma tarefa com esse nome: Leite \(Lista de compras, id todo.mercado:m1\); Leite \(Lista velha, id todo.velha:v1\)\. Use o id\./);
    assert.match(await s.run("concluir_tarefa", { id: "Leite", lista: "Lista velha" }), /^Concluída: Leite \(Lista velha\)/);
    await s.fails("concluir_tarefa", { id: "a" }, /Mais de uma tarefa/);
    await s.fails("concluir_tarefa", { id: "Voar" }, /Tarefa não encontrada: Voar\. Busque com resolvia_tarefas\./);
    await s.fails("concluir_tarefa", { id: "todo.casa:zz" }, /Tarefa não encontrada: todo.casa:zz/);
    await s.fails("concluir_tarefa", { id: "todo.sumiu:u1" }, /Tarefa não encontrada: todo.sumiu:u1/);
    await s.fails("concluir_tarefa", { id: " " }, /Falta o id da tarefa/);
    await s.fails("concluir_tarefa", { id: "x", lista: "" }, /Tarefa não encontrada: x/);
  });
  it("a list is found by its id, its name or the only one with that part; no lists at all is said", async () => {
    const s = setup();
    await s.fails("tarefas", { lista: "  " }, /Tarefa|Lista não encontrada: \(vazio\)/);
    const none = setup({ lists: [] });
    await none.fails("criar_tarefa", { lista: "Casa", texto: "x" }, /Lista não encontrada: Casa\. As listas: nenhuma\./);
    await none.fails("criar_tarefa", { texto: "x" }, /Falta a lista\. As listas: nenhuma\./);
  });
});

describe("ferramentas: concluir_tarefa", () => {
  it("done by the person who is talking (their user in the scoreboard): the points go to them", async () => {
    const s = setup({ placar: PLACAR });
    s.store.setPoints("todo.casa", "Passar pano", 10);
    s.recurring.setRule({ entity_id: "todo.casa", uid: "u5", summary: "Passar pano", days: 7 });
    const txt = await s.run("concluir_tarefa", { id: "Passar pano" }, { pessoa: { id: "person.ana", nome: "Ana" } });
    assert.equal(txt, "Concluída: Passar pano (Casa). +10 pontos para Ana. Repete toda semana: volta sozinha em 2026-11-15.");
    assert.deepEqual(s.calls[0].data, { item: "u5", status: "completed" });
    assert.deepEqual(s.done[0], { entity_id: "todo.casa", uid: "u5", summary: "Passar pano", done: true, quem: "Ana" });
    assert.equal(await s.run("concluir_tarefa", { id: "Passar pano" }), "Já estava concluída: Passar pano (Casa).");
  });
  it("by the name of the person, or by someone else (quem); nobody: no points; someone not in it is refused", async () => {
    const s = setup({ placar: PLACAR });
    for (const t of ["Regar as plantas", "Limpar a calha", "Pagar conta de luz", "Consulta"]) s.store.setPoints("todo.casa", t, 5);
    assert.match(await s.run("concluir_tarefa", { id: "Regar as plantas" }, { pessoa: { id: "person.zeca", nome: "beto" } }), /\+5 pontos para Beto\./);
    assert.match(await s.run("concluir_tarefa", { id: "Limpar a calha", quem: "BETO" }, { pessoa: { id: "person.ana", nome: "Ana" } }), /\+5 pontos para Beto\./);
    assert.equal(await s.run("concluir_tarefa", { id: "Pagar conta de luz", quem: "ninguém" }), "Concluída: Pagar conta de luz (Casa).");
    await s.fails("concluir_tarefa", { id: "Consulta", quem: "Carla" }, /Essa pessoa não está no placar: Carla\. No placar: Ana, Beto\./);
    await s.fails("concluir_tarefa", { id: "Consulta" }, /Consulta vale 5 pontos no placar: diga quem fez em quem \(Ana, Beto\), ou quem "ninguém"/);
    await s.fails("concluir_tarefa", { id: "Consulta" }, /diga quem fez/, { pessoa: { id: "person.zeca", nome: "Zeca" } });
    assert.equal(s.item("todo.casa", "Consulta").status, "needs_action", "nothing done before knowing who");
  });
  it("a task of the CronologIA; with the points off, none (and no question)", async () => {
    const s = setup({ placar: PLACAR });
    assert.equal(await s.run("concluir_tarefa", { id: "todo.casa:cr1" }, { pessoa: { id: "person.ana" } }), "Concluída: Rotina da manhã (Casa). +7 pontos para Ana. Vem do CronologIA: fica feita lá também.");
    const off = setup({ placar: PLACAR, on: { ...ON, points: false } });
    off.store.setPoints("todo.casa", "Consulta", 5);
    assert.equal(await off.run("concluir_tarefa", { id: "Consulta" }), "Concluída: Consulta (Casa).");
    assert.equal(off.done.length, 0);
  });
  it("concluida false undoes it: back to pending, and the points of today come off", async () => {
    const s = setup({ placar: PLACAR });
    s.store.setPoints("todo.casa", "Lavar o carro", 10);
    assert.equal(await s.run("concluir_tarefa", { id: "Lavar o carro", concluida: false }), "Voltou para pendente: Lavar o carro (Casa). Os pontos de hoje saíram.");
    assert.deepEqual(s.done.at(-1), { entity_id: "todo.casa", uid: "u6", summary: "Lavar o carro", done: false });
    assert.equal(await s.run("concluir_tarefa", { id: "Lavar o carro", concluida: "false" }), "Já estava pendente: Lavar o carro (Casa).");
    await s.run("concluir_tarefa", { id: "Passar pano" });
    assert.equal(await s.run("concluir_tarefa", { id: "Passar pano", concluida: false }), "Voltou para pendente: Passar pano (Casa).");
    // a task of the CronologIA undone with the points off: it is told (it undoes its own), with no word on points
    const off = setup({ placar: PLACAR, on: { ...ON, points: false } });
    off.byId.get("todo.casa").items[7].status = "completed";
    assert.equal(await off.run("concluir_tarefa", { id: "todo.casa:cr1", concluida: false }), "Voltou para pendente: Rotina da manhã (Casa).");
    assert.equal(off.done.length, 1);
  });
  it("2.185.5: a task of the CronologIA just done is back in the list already, with the next date: undoing it is told there, as the Desfazer of the screen", async () => {
    const s = setup({ placar: PLACAR });
    assert.equal(await s.run("concluir_tarefa", { id: "todo.casa:cr1", concluida: false }), "Já estava pendente: Rotina da manhã (Casa). Vem do CronologIA: se foi concluída há menos de 30 minutos, foi desfeita, com os pontos.");
    assert.deepEqual([s.done, s.calls], [[{ entity_id: "todo.casa", uid: "cr1", summary: "Rotina da manhã", done: false }], []], "nothing is written in the list");
    s.byId.get("todo.casa").items[7].status = "completed";
    assert.equal(await s.run("concluir_tarefa", { id: "todo.casa:cr1" }, { pessoa: { id: "person.ana" } }), "Já estava concluída: Rotina da manhã (Casa).");
    assert.equal(s.done.length, 1);
    const off = setup({ placar: PLACAR, on: { ...ON, points: false } });
    assert.match(await off.run("concluir_tarefa", { id: "todo.casa:cr1", concluida: false }), /há menos de 30 minutos, foi desfeita\.$/);
  });
  it("a list that does not let complete is said", async () => {
    await setup().fails("concluir_tarefa", { id: "Assembleia" }, /A lista Avisos do condomínio não deixa concluir tarefas/);
  });
});

describe("ferramentas: ler_arquivo (2.87.0): the AI of the app reads the photo or the PDF of the conversation", () => {
  const arq = (tipo = "image/jpeg", b64 = "data:image/jpeg;base64,/9j/AAAA") => ({ tipo, nome: "lista.jpg", b64 });
  it("declares the files it reads and is a reading tool", () => {
    const def = setup().tools.lista().find((t) => t.nome === "ler_arquivo");
    assert.deepEqual([def.grava, def.apaga, def.anexo], [false, false, ["image/jpeg", "image/png", "image/webp", "application/pdf"]]);
  });
  it("gives back the items the AI found, with the suggested list; nothing is created", async () => {
    const s = setup();
    let got = null;
    s.tools.c.ler = async (x) => {
      got = x;
      return { items: ["Trocar a lâmpada", "Comprar pilhas"], lists: ["todo.casa", null], provider: "IA de teste" };
    };
    const txt = await s.run("ler_arquivo", { dica: "a lista da geladeira" }, { anexo: arq() });
    assert.equal(txt, "No arquivo (lido pela IA do ResolvIA, IA de teste) há 2 itens:\n- Trocar a lâmpada (lista sugerida: Casa)\n- Comprar pilhas\nNada foi criado. Mostre à pessoa e crie com resolvia_criar_tarefa os que ela quiser.");
    assert.deepEqual([got.text, got.images], ["a lista da geladeira", [{ data: "/9j/AAAA", mime: "image/jpeg" }]]);
    assert.ok(got.lists.some((l) => l.id === "todo.casa" && l.name === "Casa"));
    assert.equal(s.calls.length, 0, "nothing written");
    s.tools.c.ler = async () => ({ items: [], lists: [] });
    assert.match(await s.run("ler_arquivo", {}, { anexo: arq("application/pdf", "JVBERi0=") }), /não achou nenhuma tarefa nem item/);
  });
  it("2.144.0: all the photos of the message go to the AI together; a type it does not read is left out", async () => {
    const s = setup();
    let got = null;
    s.tools.c.ler = async (x) => {
      got = x;
      return { items: ["Trocar o filtro"], lists: [null] };
    };
    const txt = await s.run("ler_arquivo", {}, { anexo: arq(), anexos: [arq(), arq("image/heic"), arq("application/pdf", "JVBERi0="), arq("image/png", "")] });
    assert.deepEqual(got.images, [{ data: "/9j/AAAA", mime: "image/jpeg" }, { data: "JVBERi0=", mime: "application/pdf" }]);
    assert.match(txt, /^Nos 2 arquivos \(lido pela IA do ResolvIA\) há 1 item:/);
    await s.fails("ler_arquivo", {}, /lê foto/, { anexos: [arq("image/heic"), arq("image/gif")] });
    const sete = Array.from({ length: 8 }, () => arq());
    await s.run("ler_arquivo", {}, { anexos: sete });
    assert.equal(got.images.length, 6, "até 6");
  });
  it("errors that say what to tell the person", async () => {
    const s = setup();
    s.tools.c.ler = async () => {
      throw new Error("a IA está desligada no ResolvIA (Mais › Configurações › Integrações › Usar IA).");
    };
    await s.fails("ler_arquivo", {}, /Falta o arquivo/);
    await s.fails("ler_arquivo", {}, /lê foto \(JPG, PNG ou WebP\) ou PDF/, { anexo: arq("image/heic") });
    await s.fails("ler_arquivo", {}, /não conseguiu ler o arquivo: a IA está desligada no ResolvIA.*sem inventar/, { anexo: arq() });
    s.tools.c.ler = null;
    await s.fails("ler_arquivo", {}, /não está disponível/, { anexo: arq() });
  });
});

describe("ferramentas: anexar_foto (2.82.0)", () => {
  const JPG = Buffer.concat([Buffer.from([0xff, 0xd8, 0xff, 0xe0]), Buffer.alloc(200, 5)]);
  const foto = (buf = JPG, url = true) => ({ tipo: "image/jpeg", nome: "foto.jpg", b64: (url ? "data:image/jpeg;base64," : "") + buf.toString("base64") });
  it("the photo of the conversation goes to the task, up to six; the tool says it receives the file", async () => {
    const s = setup();
    const def = s.tools.lista().find((t) => t.nome === "anexar_foto");
    assert.deepEqual([def.grava, def.apaga, def.anexo], [true, false, ["image/jpeg"]]);
    assert.equal(await s.run("anexar_foto", { id: "todo.casa:u6" }, { anexo: foto() }), "Foto guardada em Lavar o carro (Casa): agora tem 1 foto.");
    assert.deepEqual(s.store.photosFor("todo.casa", "Lavar o carro"), ["0000000000000001.jpg"]);
    assert.ok(s.fotos[0].equals(JPG));
    assert.equal(await s.run("anexar_foto", { id: "Lavar o carro" }, { anexo: foto(JPG, false) }), "Foto guardada em Lavar o carro (Casa): agora tem 2 fotos.");
    const todas = (await s.read("tarefas", {})).tarefas;
    const todasMais = (await s.read("tarefas", { situacao: "todas" })).tarefas;
    const com = [...todas, ...todasMais].filter((t) => t.fotos);
    assert.ok(com.length >= 1 && com.every((t) => t.fotos === 2 && /Lavar o carro/.test(JSON.stringify(t))), `the task says how many it has (${JSON.stringify(com)})`);
    await s.fails("anexar_foto", { id: "todo.casa:u6" }, /Falta a foto: peça para a pessoa mandar a foto/);
    await s.fails("anexar_foto", { id: "todo.casa:u6" }, /Falta a foto/, { anexo: { b64: 5 } });
    await s.fails("anexar_foto", { id: "todo.casa:u6" }, /A foto precisa ser JPEG/, { anexo: foto(Buffer.alloc(300, 1)) });
    await s.fails("anexar_foto", { id: "todo.casa:u6" }, /grande demais \(até 4 MB\)/, { anexo: foto(Buffer.concat([JPG, Buffer.alloc(4 * 1024 * 1024)])) });
    await s.fails("anexar_foto", { id: "Não existe" }, /./, { anexo: foto() });
    for (let i = 0; i < 4; i++) await s.run("anexar_foto", { id: "todo.casa:u6" }, { anexo: foto() });
    await s.fails("anexar_foto", { id: "todo.casa:u6" }, /já tem 6 fotos, o máximo/, { anexo: foto() });
    assert.equal(s.fotos.length, 6, "nothing kept when it is refused");
  });
});

describe("ferramentas: as fotos ao criar e ao mudar (2.141.0)", () => {
  // o dono: "cadastrar tarefa xxxx, daí eu mando com a imagem, mas a imagem não é gravada"
  const JPG = Buffer.concat([Buffer.from([0xff, 0xd8, 0xff, 0xe0]), Buffer.alloc(200, 7)]);
  const foto = (buf = JPG) => ({ tipo: "image/jpeg", nome: "f.jpg", b64: "data:image/jpeg;base64," + buf.toString("base64") });
  it("fotosDe: the list (or the one), up to six; nothing that is not a photo; the bad ones say why", () => {
    assert.deepEqual(fotosDe(null, null), []);
    assert.deepEqual(fotosDe({ b64: 5 }, []), []);
    assert.deepEqual(fotosDe(null, ["x", null, { b64: "" }]), []);
    assert.equal(fotosDe(foto(), null).length, 1);
    assert.equal(fotosDe(foto(), Array(9).fill(foto())).length, 6, "the list wins over the one, up to six");
    const [ruim] = fotosDe(foto(Buffer.alloc(300, 1)));
    assert.match(ruim.erro, /precisa ser JPEG/);
    assert.ok(fotosDe(foto())[0].jpg.equals(JPG));
  });
  it("criar_tarefa and editar_tarefa receive the photos when there are some (anexo_opcional); without them, as before", async () => {
    const s = setup();
    for (const n of ["criar_tarefa", "editar_tarefa"]) {
      const def = s.tools.lista().find((t) => t.nome === n);
      assert.deepEqual([def.anexo, def.anexo_opcional], [["image/jpeg"], true], n);
    }
    const txt = await s.run("criar_tarefa", { lista: "casa", texto: "Trocar a lâmpada" }, { anexo: foto(), anexos: [foto(), foto()] });
    assert.match(txt, /^Criada em Casa: Trocar a lâmpada/);
    assert.match(txt, /\n2 fotos guardadas em Trocar a lâmpada \(Casa\): agora tem 2 fotos\./);
    assert.equal(s.store.photosFor("todo.casa", "Trocar a lâmpada").length, 2);
    assert.doesNotMatch(await s.run("criar_tarefa", { lista: "casa", texto: "Varrer a garagem" }), /guardada/);
    // only the photos: the task does not change
    assert.equal(await s.run("editar_tarefa", { id: "Trocar a lâmpada" }, { anexo: foto() }), "Foto guardada em Trocar a lâmpada (Casa): agora tem 3 fotos.");
    // a change and the photos
    const mud = await s.run("editar_tarefa", { id: "Trocar a lâmpada", texto: "Trocar a lâmpada da sala" }, { anexos: [foto(), foto(), foto(), foto()] });
    assert.match(mud, /^Alterada em Casa: Trocar a lâmpada da sala/);
    assert.match(mud, /3 fotos guardadas em Trocar a lâmpada da sala \(Casa\): agora tem 6 fotos\. 1 não coube \(até 6 por tarefa\)\./);
    assert.match(await s.run("editar_tarefa", { id: "Trocar a lâmpada da sala" }, { anexo: foto() }), /Nenhuma foto coube em Trocar a lâmpada da sala: a tarefa já tem 6, o máximo\./);
    await s.fails("editar_tarefa", { id: "Trocar a lâmpada da sala" }, /Diga o que muda/);
  });
  it("anexar_foto with several: the good ones go, the bad ones are told", async () => {
    const s = setup();
    const txt = await s.run("anexar_foto", { id: "todo.casa:u6" }, { anexos: [foto(), foto(Buffer.alloc(300, 1)), foto()] });
    assert.equal(txt, "2 fotos guardadas em Lavar o carro (Casa): agora tem 2 fotos. Uma foto ficou de fora: A foto precisa ser JPEG. Peça para a pessoa mandar como foto, não como arquivo.");
    await s.fails("anexar_foto", { id: "todo.casa:u6" }, /precisa ser JPEG/, { anexos: [foto(Buffer.alloc(300, 1)), foto(Buffer.alloc(300, 2))] });
  });
});

describe("ferramentas: apagar_tarefa", () => {
  it("deletes it, and its repetition (so a done one does not come back)", async () => {
    const s = setup();
    const rule = s.recurring.setRule({ entity_id: "todo.casa", uid: "u6", summary: "Lavar o carro", days: 7 });
    rule.completed_at = NOW.getTime();
    assert.equal(await s.run("apagar_tarefa", { id: "todo.casa:u6" }), "Apagada: Lavar o carro (Casa). Não se repete mais.");
    assert.deepEqual(s.calls[0], { service: "remove_item", data: { item: ["u6"] }, entityId: "todo.casa" });
    assert.equal(Object.keys(s.store.rules).length, 0);
    await s.fails("apagar_tarefa", { id: "Assembleia" }, /A lista Avisos do condomínio não deixa apagar tarefas/);
  });
});

describe("ferramentas: the corners", () => {
  it("a list with date and time only (no day alone), a deadline Home Assistant cannot read, a list without deadlines", async () => {
    const lists = [
      { id: "todo.agenda", name: "Agenda", features: F.CREATE | F.UPDATE | F.DELETE | F.DUE_DATETIME, items: [it_("Dentista", { uid: "d1", due: "2026-11-09T12:00:00.000Z" }), it_("Estranha", { uid: "d2", due: "nunca" })] },
      { id: "todo.info", name: "Avisos", features: F.CREATE | F.UPDATE | F.DELETE, items: [it_("Sem sinal", { uid: "i1", due: "2026-11-01" })] },
    ];
    const s = setup({ lists });
    const r = await s.read("tarefas", { lista: "Agenda" });
    assert.deepEqual(r.tarefas.map((t) => [t.texto, t.prazo]), [["Dentista", "2026-11-09 09:00"], ["Estranha", undefined]]);
    await s.run("editar_tarefa", { id: "Dentista", prazo: "" });
    assert.deepEqual(s.calls.at(-1).data, { item: "d1", due_datetime: null });
    await s.run("criar_tarefa", { lista: "Agenda", texto: "Reunião", prazo: "amanhã" });
    assert.deepEqual(s.calls.at(-1).data, { item: "Reunião", due_datetime: "2026-11-09 09:00:00" });
    const before = s.calls.length;
    await s.run("editar_tarefa", { id: "Sem sinal", prazo: "" });
    assert.equal(s.calls.length, before, "nothing to clear where there are no deadlines");
  });
  it("a maintenance of the CronologIA; a completed repeating task says when it comes back; an item gone from the InventarIA", async () => {
    const s = setup({ placar: { ...PLACAR, espelho: { "todo.casa": { u4: { pontos: 0, tipo: "manutencao" } } } } });
    const rule = s.recurring.setRule({ entity_id: "todo.casa", uid: "u6", summary: "Lavar o carro", days: 7 });
    rule.reopen_at = local(2026, 11, 15).getTime();
    s.store.setEquip("todo.casa", "Lavar o carro", ["tv_1", "sumiu"]);
    s.store.setPoints("todo.casa", "Lavar o carro", 4);
    const done = (await s.read("tarefas", { situacao: "concluidas" })).tarefas[0];
    assert.deepEqual([done.repete, done.volta_em, done.equipamentos], ["toda semana", "2026-11-15", ["TV"]]);
    assert.equal((await s.read("tarefas", { busca: "calha" })).tarefas[0].cronologia, "manutenção (vem do CronologIA)");
    assert.deepEqual((await s.read("pontos", {})).tarefas, [{ id: "todo.casa:u6", lista: "Casa", texto: "Lavar o carro", pontos: 4, situacao: "concluída" }]);
  });
  it("no rooms in the InventarIA; a repetition out of range on edit; a list whose dates are information", async () => {
    await setup({ comodos: [] }).fails("criar_tarefa", { lista: "Casa", texto: "x", comodos: ["Sala"] }, /Cômodo não encontrado: Sala\. Os cômodos: nenhum \(veja o InventarIA\)\./);
    const s = setup();
    await s.fails("editar_tarefa", { id: "Passar pano", repetir_dias: 400 }, /repetir_dias: de 0 a 365\./);
    assert.match(await s.run("editar_tarefa", { id: "Luz do banheiro", texto: "Luz do banheiro queimada" }), /Antes: Luz do banheiro · prazo 2026-11-01\./);
    await s.fails("criar_tarefa", { lista: "Casa" }, /Falta o texto da tarefa/);
    assert.equal(await s.run("criar_tarefa", { lista: "Casa", texto: "Varrer\nLavar" }), "Criadas 2 tarefas em Casa: Varrer (id todo.casa:n100), Lavar (id todo.casa:n101).");
  });
  it("moving with a new repetition and who does it; a repetition not yet tied to a task goes with it", async () => {
    const s = setup();
    s.recurring.setRule({ entity_id: "todo.casa", summary: "Passar pano", days: 2 });
    await s.run("editar_tarefa", { id: "Passar pano", mover_para: "Google", repetir_dias: 5, externo: "Diarista" });
    assert.deepEqual(Object.values(s.store.rules).map((r) => [r.entity_id, r.days]), [["todo.google", 5]]);
    assert.equal(s.store.externalFor("todo.google", "Passar pano"), "Diarista");
    s.recurring.setRule({ entity_id: "todo.casa", summary: "Limpar a calha", days: 9 });
    assert.equal(await s.run("apagar_tarefa", { id: "Limpar a calha" }), "Apagada: Limpar a calha (Casa). Não se repete mais.");
    assert.equal(Object.values(s.store.rules).length, 1);
  });
  it("with the repetition off, completing says nothing about coming back", async () => {
    const s = setup({ on: OFF });
    s.recurring.setRule({ entity_id: "todo.casa", uid: "u5", summary: "Passar pano", days: 7 });
    assert.equal(await s.run("concluir_tarefa", { id: "Passar pano" }), "Concluída: Passar pano (Casa).");
  });
});

describe("ferramentas: 2.91.0, Comece por aqui and the lists", () => {
  it("comece_por_aqui: the last pick of the AI, only what is still pending", async () => {
    assert.match(await setup().run("comece_por_aqui", {}), /ainda não escolheu.*abra o Agora/);
    const at = new Date(2026, 10, 8, 9, 5).getTime();
    const s = setup({ suggest: { at, picks: [{ key: "todo.casa|u1", motivo: "Está atrasada." }, { key: "todo.casa|u6", motivo: "x" }, { key: "todo.nada|z" }, { key: "todo.mercado|m2" }] } });
    const txt = await s.run("comece_por_aqui", {});
    assert.equal(txt, "Comece por aqui (escolhidas pela IA hoje às 09:05):\n- Pagar conta de luz (Casa; id todo.casa:u1): Está atrasada.\n- Café (Lista de compras; id todo.mercado:m2)");
    const feitas = setup({ suggest: { at: new Date(2026, 10, 1).getTime(), picks: [{ key: "todo.casa|u6" }] } });
    assert.match(await feitas.run("comece_por_aqui", {}), /^As tarefas que a IA escolheu \(em 01\/11\) já foram feitas/);
  });
  it("nova_lista: by Home Assistant, with the color; a name already used or a failure says what to do", async () => {
    const s = setup();
    assert.equal(await s.run("nova_lista", { nome: "Viagem", cor: "turquesa" }), "Lista criada: Viagem, turquesa. id: todo.viagem", "2.185.5: the id apart, not in the sentence");
    assert.deepEqual(s.criadas, ["Viagem"]);
    assert.equal(s.store.prefs.lists["todo.viagem"].color, "turquesa");
    assert.equal(s.changed(), 1);
    await s.fails("nova_lista", { nome: "lista de compras" }, /^Já existe a lista Lista de compras\.$/);
    await s.fails("nova_lista", { nome: "Falha" }, /não criou a lista\. Crie em Configurações .*Lista de tarefas local/);
    await s.fails("nova_lista", { nome: "X", cor: "roxo" }, /^cor: /);
    await s.fails("nova_lista", { nome: " " }, /Falta o nome/);
  });
  it("editar_lista: the name in the app, the color, whose it is and active, as Personalizar", async () => {
    const s = setup({ on: { ...ON, owners: true } });
    assert.equal(await s.run("editar_lista", { lista: "compras", nome: "Mercado", cor: "verde", de_quem: "Ana", ativa: false }), "Lista Lista de compras: nome Mercado, cor verde, de Ana, desmarcada (no fim, recolhida).");
    assert.deepEqual(s.store.prefs.lists["todo.mercado"], { name: "Mercado", color: "verde", owner: "Ana", hidden: true });
    await s.run("editar_lista", { lista: "todo.mercado", de_quem: "todos", ativa: true });
    assert.equal(s.store.prefs.lists["todo.mercado"].hidden, false);
    assert.equal(s.store.prefs.lists["todo.mercado"].owner || "", "");
    await s.fails("editar_lista", { lista: "todo.mercado" }, /Diga o que muda: nome, cor, de_quem ou ativa/);
    await s.fails("editar_lista", { lista: "todo.mercado", nome: "google tasks" }, /Já existe a lista/);
    await s.fails("editar_lista", { lista: "todo.mercado", ativa: "sim" }, /ativa: true ou false/);
    await setup().fails("editar_lista", { lista: "todo.mercado", de_quem: "Ana" }, /De quem é está desligado/);
  });
});

describe("ferramentas: 2.98.0, alterar_tarefas (o Alterar do Selecionar)", () => {
  it("a mesma mudança em várias, com as regras do editar; o que não dá vem dito", async () => {
    const s = setup();
    const def = s.tools.lista().find((t) => t.nome === "alterar_tarefas");
    assert.equal(def.grava, true);
    assert.ok(!("texto" in def.entrada.properties) && "prazo" in def.entrada.properties);
    const txt = await s.run("alterar_tarefas", { ids: ["todo.casa:u1", "todo.casa:u2", "todo.casa:nao-existe"], prazo: "2026-11-20" });
    assert.match(txt, /^2 tarefas alteradas\. Não deu em 1: todo\.casa:nao-existe: /);
    await s.fails("alterar_tarefas", { ids: ["todo.casa:u1"] }, /Diga o que muda: prazo/);
    await s.fails("alterar_tarefas", { ids: [], prazo: "hoje" }, /ids: a lista/);
    await s.fails("alterar_tarefas", { ids: ["todo.casa:nao-existe"], prazo: "hoje" }, /Nenhuma mudou/);
  });
});

describe("ferramentas: 2.154.0, apagar_tarefas (o Apagar do Selecionar)", () => {
  it("apaga várias de uma vez, com a repetição de cada uma; o que não dá vem dito", async () => {
    const s = setup();
    const def = s.tools.lista().find((t) => t.nome === "apagar_tarefas");
    assert.equal(def.grava, true);
    assert.equal(def.apaga, true);
    assert.deepEqual(def.entrada.required, ["ids"]);
    const txt = await s.run("apagar_tarefas", { ids: ["todo.casa:u1", "todo.casa:u2", "todo.casa:u1", "todo.casa:nao-existe"] });
    assert.match(txt, /^2 tarefas apagadas\. Não deu em 1: todo\.casa:nao-existe: /);
    assert.equal(await s.run("apagar_tarefas", { ids: ["todo.casa:u3"] }), "1 tarefa apagada.");
    await s.fails("apagar_tarefas", { ids: [] }, /ids: a lista/);
    await s.fails("apagar_tarefas", { ids: "todo.casa:u4" }, /ids: a lista/);
    await s.fails("apagar_tarefas", { ids: ["todo.casa:nao-existe"] }, /Nenhuma foi apagada/);
  });
});

describe("ferramentas: 2.99.0, as tarefas paradas (na_lista_ha_dias)", () => {
  it("só as pendentes que estão na lista há tantos dias, a mais antiga primeiro", async () => {
    const dia = 86400000;
    const s = setup({ idades: { "todo.casa": { u5: NOW.getTime() - 45 * dia, u4: NOW.getTime() - 90 * dia, u3: NOW.getTime() - 10 * dia, u6: NOW.getTime() - 200 * dia } } });
    const def = s.tools.lista().find((t) => t.nome === "tarefas");
    assert.ok("na_lista_ha_dias" in def.entrada.properties);
    const r = await s.read("tarefas", { na_lista_ha_dias: 30 });
    assert.deepEqual(r.tarefas.map((t) => [t.texto, t.na_lista_ha_dias]), [["Limpar a calha", 90], ["Passar pano", 45]]);
    const sem = await s.read("tarefas", { na_lista_ha_dias: 30, quando: "sem_prazo" });
    assert.deepEqual(sem.tarefas.map((t) => t.texto), ["Passar pano"]);
    assert.equal((await s.read("tarefas", { na_lista_ha_dias: 365 })).encontradas, 0);
    await s.fails("tarefas", { na_lista_ha_dias: 0 }, /de 1 a 3650/);
    await s.fails("tarefas", { na_lista_ha_dias: 30, situacao: "todas" }, /só para as pendentes/);
    // sem a idade guardada (o app ainda não viu), a tarefa não conta como parada
    assert.equal((await setup().read("tarefas", { na_lista_ha_dias: 1 })).encontradas, 0);
  });
});

describe("ferramentas: 2.100.0, relatorio (os números do Relatório)", () => {
  it("os totais, por lista, por prazo e por cômodo", async () => {
    const s = setup();
    s.store.setRoom("todo.casa", "Passar pano", ["cozinha"]);
    const r = await s.read("relatorio", {});
    assert.equal(r.pendentes, r.por_lista.reduce((n, l) => n + l.pendentes, 0));
    const casa = r.por_lista.find((l) => l.lista === "Casa");
    assert.ok(casa.pendentes >= 5 && casa.atrasadas >= 1);
    assert.ok(r.atrasadas >= 1 && r.para_hoje >= 1 && r.sem_prazo >= 1);
    assert.ok(r.por_prazo.some((p) => p.nome === "Atrasados"));
    assert.deepEqual(r.por_comodo[0], { nome: "Cozinha", pendentes: 1 });
    const uma = await s.read("relatorio", { lista: "Casa" });
    assert.deepEqual(uma.por_lista.map((l) => l.lista), ["Casa"]);
    assert.equal(uma.pendentes, casa.pendentes);
    const off = await setup({ on: OFF }).read("relatorio", {});
    assert.ok(!("atrasadas" in off) && !("por_prazo" in off) && !("por_comodo" in off) && off.pendentes > 0);
    await s.fails("relatorio", { lista: "Não existe" }, /./);
  });
});

// 2.101.0: a auditoria da tela contra as ferramentas
describe("2.101.0: what only the screen did", () => {
  const PESSOAS = [
    { id: "person.ana", name: "Ana Souza" },
    { id: "person.beto", name: "Beto" },
  ];
  it("2.187.0: lembrar_alguem, pelo nome; o que o celular recusou volta como está", async () => {
    const foi = [];
    const lembrar = async (chave, person, de) => {
      if (foi.length) throw Object.assign(new Error("Beto recebeu este lembrete às 10:05."), { code: "wait" });
      foi.push([chave, person, de]);
      return { nome: "Trocar lâmpada", para: "Beto" };
    };
    const s = setup({ extras: { recipients: async () => PESSOAS, lembrar } });
    const id = (await s.read("tarefas", {})).tarefas[0].id;
    assert.equal(await s.run("lembrar_alguem", { id, pessoa: "beto" }), "Lembrete enviado para o celular de Beto: Trocar lâmpada.");
    assert.deepEqual(foi[0].slice(0, 2), [id, "person.beto"]);
    await s.fails("lembrar_alguem", { id, pessoa: "ana" }, /recebeu este lembrete/);
    await s.fails("lembrar_alguem", { id, pessoa: "Caio" }, /Não achei essa pessoa no Home Assistant: Caio\. Há: Ana Souza, Beto\./);
  });
  it("2.188.0: os passos: criar com eles, ler, trocar sem perder o que está feito, marcar um e levar para outra lista", async () => {
    const s = setup();
    const criada = await s.run("criar_tarefa", { lista: "Casa", texto: "Pintar o quarto", passos: ["Comprar a tinta", "Lixar a parede", "comprar a  TINTA", ""] });
    assert.match(criada, /passos: 0 de 2 feitos/);
    const id = / id: (\S+)/.exec(criada)[1];
    const ler = async () => (await s.read("tarefas", { busca: "Pintar o quarto" })).tarefas[0];
    assert.deepEqual((await ler()).passos, [{ passo: "Comprar a tinta", feito: false }, { passo: "Lixar a parede", feito: false }]);
    assert.equal(await s.run("concluir_tarefa", { id, passo: "tinta" }), "Passo feito em Pintar o quarto: Comprar a tinta. 1 de 2 feitos.");
    assert.equal((await ler()).situacao, "pendente", "a tarefa continua pendente");
    await s.fails("concluir_tarefa", { id, passo: "a" }, /Não achei esse passo em Pintar o quarto: a\. Os passos: Comprar a tinta; Lixar a parede\./);
    await s.run("editar_tarefa", { id, texto: "Pintar o quarto todo", passos: ["Lixar a parede", "Comprar a tinta", "Pintar"] });
    assert.deepEqual((await ler()).passos, [{ passo: "Lixar a parede", feito: false }, { passo: "Comprar a tinta", feito: true }, { passo: "Pintar", feito: false }]);
    assert.deepEqual(s.store.passosFor("todo.casa", "Pintar o quarto"), [], "o nome de antes não fica com nada");
    await s.run("editar_tarefa", { id, mover_para: "Lista de compras" });
    const la = await ler();
    assert.deepEqual([la.lista, la.passos.length], ["Lista de compras", 3]);
    assert.equal(await s.run("concluir_tarefa", { id: la.id, passo: "Comprar a tinta", concluida: false }), "Passo por fazer em Pintar o quarto todo: Comprar a tinta. 0 de 3 feitos.");
    await s.run("editar_tarefa", { id: la.id, passos: [] });
    assert.equal((await ler()).passos, undefined);
    await s.fails("concluir_tarefa", { id: la.id, passo: "Pintar" }, /não tem passos/);
  });
  it("opcoes e mudar_opcoes, pelo caminho da tela", async () => {
    const app = { points_on: true, rooms_on: true, due_alert: true, due_alert_time: "07:30", due_alert_people: ["person.beto"] };
    const vistos = [];
    const s = setup({ extras: { prefs: () => app, recipients: async () => PESSOAS, setApp: (p) => (vistos.push(p), Object.assign(app, p)) } });
    let r = await s.read("opcoes");
    assert.deepEqual(r, { controlar_prazos: true, pontos: true, repeticao: true, comodos: true, equipamentos: false, bens: false, de_quem_e: false, servicos_externos: true, notas: true, concluidos_abertos: false, agrupar_por_dispositivo: true, sensores: false, usar_ia: true, aviso_do_que_vence_hoje: { ligado: true, horario: "07:30", dias_antes: 0, para: ["Beto"] }, backup_sozinho: true, pessoas: ["Ana Souza", "Beto"] });
    const t = await s.run("mudar_opcoes", { controlar_prazos: false, servicos_externos: false, notas: false, concluidos_abertos: true, horario_aviso: "21:00", aviso_para: ["ana", "Beto", "ana souza"] });
    assert.equal(t, "Opções mudadas: controlar prazos desligado; serviços externos desligado; notas desligado; concluídos abertos ligado; aviso às 21:00; o aviso vai para Ana Souza, Beto.");
    assert.deepEqual(vistos[0], { due_off: true, ext_off: true, notes_off: true, show_done: true, due_alert_time: "21:00", due_alert_people: ["person.ana", "person.beto"] });
    assert.equal(await s.run("mudar_opcoes", { controlar_prazos: true, aviso_para: [] }), "Opções mudadas: controlar prazos ligado; o aviso vai para todas as pessoas.");
    assert.deepEqual(vistos[1], { due_off: null, due_alert_people: null });
    r = await s.read("opcoes");
    assert.equal(r.aviso_do_que_vence_hoje.para, "todas");
    await s.fails("mudar_opcoes", {}, /Nada a mudar/);
    await s.fails("mudar_opcoes", { pontos: "sim" }, /pontos: true ou false/);
    await s.fails("mudar_opcoes", { horario_aviso: "21:15" }, /de meia em meia hora/);
    await s.fails("mudar_opcoes", { aviso_para: ["Caio"] }, /Caio não é uma pessoa da casa\. As pessoas: Ana Souza, Beto/);
    await s.fails("mudar_opcoes", { aviso_para: "Ana" }, /a lista das pessoas/);
    await s.fails("mudar_opcoes", { comodos: false, bens: true }, /bens vale com/);
  });
  it("comece_por_aqui de_novo: as pendentes vão para a IA como a tela manda", async () => {
    let foi = null;
    const ref = { s: null };
    const s = setup({
      idades: { "todo.casa": { u5: NOW.getTime() - 10 * 86400000 } },
      extras: {
        runSuggest: async (itens) => {
          foi = itens;
          ref.s = { at: NOW.getTime(), picks: [{ key: "todo.casa|u5", motivo: "Está parada há dias." }] };
          return ref.s;
        },
        suggest: () => ref.s,
      },
    });
    s.store.setPoints("todo.casa", "Passar pano", 3);
    s.store.setExternal("todo.casa", "Limpar a calha", "Calheiro");
    const t = await s.run("comece_por_aqui", { de_novo: true });
    assert.match(t, /^Comece por aqui \(escolhidas pela IA hoje às 10:00\):\n- Passar pano \(Casa; id todo\.casa:u5\): Está parada há dias\.$/);
    const por = Object.fromEntries(foi.map((i) => [i.key, i]));
    assert.deepEqual(por["todo.casa|u5"], { key: "todo.casa|u5", lista: "Casa", texto: "Passar pano", dias: 10, pontos: 3, repete: 0, comodo: "", equipamento: "", externo: "", prazo: null });
    assert.equal(por["todo.casa|u1"].prazo, -1, "atrasada desde ontem");
    assert.equal(por["todo.casa|u4"].externo, "Calheiro");
    // 2.175.0 (RE-T23): a lista aceita prazo e está com o Controlar prazos desligado: a data não diz nada, como na tela (a
    // que não aceita, em que a data é desde quando: cobertura-ferramentas.test.mjs)
    assert.equal(por["todo.problemas|p1"].dias, null);
    assert.equal(por["todo.problemas|p1"].prazo, null);
    assert.ok(!por["todo.casa|u6"] && !por["todo.velha|v1"] && !por["todo.avisos|a1"], "sem as concluídas, as ocultas e as que não mudam");
    const semIa = setup({ extras: { runSuggest: async () => { throw new Error("a IA está desligada no ResolvIA."); } } });
    await semIa.fails("comece_por_aqui", { de_novo: true }, /A IA do ResolvIA não escolheu agora: a IA está desligada/);
    await setup().fails("comece_por_aqui", { de_novo: true }, /não está disponível/);
    const vazia = setup({ lists: [{ id: "todo.x", name: "X", features: ALL, items: [] }], extras: { runSuggest: async () => ({}) } });
    assert.match(await vazia.run("comece_por_aqui", { de_novo: true }), /Nenhuma tarefa pendente/);
  });
  // 2.161.0 (Anexos; o dono: «Pode fazer conforme todas suas sugestões»): só os nomes, nunca o conteúdo
  it("2.161.0: anexos: the name, the type, the size and the date of each one; without the app's info, the type of the file", async () => {
    const info = { "aaaaaaaaaaaaaaaa.pdf": { nome: "conta-de-luz.pdf", tipo: "PDF", tam: 2.5 * 1024 * 1024, em: new Date(2026, 11, 13, 9).getTime() }, "bbbbbbbbbbbbbbbb.jpg": { nome: "", tipo: "JPG", tam: 300, em: 0 } };
    const s = setup({ extras: { anexoInfo: (f) => info[f] || {} } });
    s.store.setPhotos("todo.casa", "Passar pano", ["aaaaaaaaaaaaaaaa.pdf", "bbbbbbbbbbbbbbbb.jpg", "cccccccccccccccc.png"]);
    assert.deepEqual(await s.run("anexos", { id: "todo.casa:u5" }), {
      tarefa: "Passar pano",
      lista: "Casa",
      anexos: [
        { numero: 1, nome: "conta-de-luz.pdf", tipo: "PDF", tamanho: "2,5 MB", em: "2026-12-13" },
        { numero: 2, nome: "Foto 2", tipo: "JPG", tamanho: "1 KB", em: "" },
        { numero: 3, nome: "Foto 3", tipo: "PNG", tamanho: "", em: "" },
      ],
    });
    const sem = setup();
    sem.store.setPhotos("todo.casa", "Passar pano", ["aaaaaaaaaaaaaaaa.pdf"]);
    assert.deepEqual((await sem.run("anexos", { id: "Passar pano" })).anexos, [{ numero: 1, nome: "PDF 1", tipo: "PDF", tamanho: "", em: "" }]);
    assert.deepEqual((await sem.run("anexos", { id: "todo.casa:u1" })).anexos, []);
  });
  it("tirar_fotos, apagar_repeticoes e fazer_backup", async () => {
    const setPhotos = [];
    let backup = null;
    const s = setup({ extras: { setPhotos: (l, summary, files) => (setPhotos.push([l, summary, files]), s2.store.setPhotos(l, summary, files)), clearRules: () => 2, backup: async () => backup || { folder: "share/resolvia", name: "resolvia-1.zip" } } });
    const s2 = s;
    s.store.setPhotos("todo.casa", "Passar pano", ["aaaaaaaaaaaaaaaa.jpg", "bbbbbbbbbbbbbbbb.jpg", "cccccccccccccccc.jpg"]);
    assert.equal(await s.run("tirar_fotos", { id: "todo.casa:u5", quais: [1, 3] }), "2 fotos tiradas de Passar pano (Casa); fica 1.");
    assert.deepEqual(setPhotos[0], ["todo.casa", "Passar pano", ["bbbbbbbbbbbbbbbb.jpg"]]);
    await s.fails("tirar_fotos", { id: "todo.casa:u5", quais: [2] }, /tem 1 foto: a 2 não existe/);
    await s.fails("tirar_fotos", { id: "todo.casa:u5" }, /Diga quais \(os números, de 1 a 1\)/);
    assert.equal(await s.run("tirar_fotos", { id: "Passar pano", todas: true }), "1 foto tirada de Passar pano (Casa).");
    await s.fails("tirar_fotos", { id: "todo.casa:u5", todas: true }, /não tem fotos/);
    assert.equal(await s.run("apagar_repeticoes", {}), "2 repetições apagadas: as tarefas ficam, só não voltam mais sozinhas.");
    await setup({ on: { ...ON, repeat: false }, extras: { clearRules: () => 0 } }).fails("apagar_repeticoes", {}, /desligado/);
    assert.equal(await setup({ extras: { clearRules: () => 0 } }).run("apagar_repeticoes", {}), "Não havia repetições.");
    assert.equal(await s.run("fazer_backup", {}), "Backup salvo em share/resolvia/resolvia-1.zip.");
    await setup().fails("fazer_backup", {}, /não está disponível/);
  });
});

describe("2.105.0: agora, for the Agora of the CorrerIA", () => {
  it("with the deadlines: the late first, then today in time order; what comes from the CronologIA stays out", async () => {
    const { read } = setup({ placar: PLACAR });
    const r = await read("agora");
    assert.deepEqual(r.linhas.map((l) => [l.texto, l.tom]), [["Pagar conta de luz", "atrasado"], ["Trocar filtro do ar", "hoje"], ["Consulta", "hoje"]]);
    assert.ok(r.linhas.every((l) => l.tipo === "tarefa"), "2.106.0: what each line is, for the icon in the CorrerIA");
    assert.equal(r.linhas[0].detalhe, "atrasada desde ontem · Casa");
    assert.match(r.linhas[2].detalhe, /^hoje às \d\d:\d\d · Casa$/);
    assert.equal(r.total, 3);
    // 2.185.5: a fila inteira, até 40 linhas (com 8, o Agora e o número vermelho do CorrerIA perdiam as de hoje)
    const cheia = setup({ lists: [{ id: "todo.a", name: "A", features: 127, items: Array.from({ length: 45 }, (_, i) => it_(`Tarefa ${i}`, { uid: `t${i}`, due: "2026-11-01" })) }] });
    const f = await cheia.read("agora");
    assert.deepEqual([f.linhas.length, f.total], [40, 45]);
  });
  it("without the deadlines: how many each list has pending", async () => {
    const { read, tools } = setup({ on: OFF });
    const r = await read("agora");
    assert.deepEqual(r.linhas.slice(0, 2), [{ texto: "Casa", detalhe: "7 pendentes", tipo: "lista" }, { texto: "Lista de compras", detalhe: "2 pendentes", tipo: "lista" }]);
    assert.ok(!r.linhas.some((l) => l.texto === "Lista velha" || l.texto === "CalDAV"), "the hidden and the unavailable stay out");
    assert.match(tools.lista().find((t) => t.nome === "agora").descricao, /quantas tarefas cada lista/);
    const um = setup({ on: OFF, lists: [{ id: "todo.a", name: "A", features: 7, items: [it_("X", { uid: "x" })] }] });
    assert.deepEqual((await um.read("agora")).linhas, [{ texto: "A", detalhe: "1 pendente", tipo: "lista" }]);
  });
});

describe("2.122.0: por_pessoa, for the quadro of the CorrerIA", () => {
  const casa = () => {
    const ls = baseLists();
    const g = ls.find((l) => l.id === "todo.google");
    g.owner = "Beto";
    g.items.push(it_("Renovar seguro", { uid: "g2", due: "2026-11-01" }));
    ls.find((l) => l.id === "todo.problemas").owner = " beto ";
    ls.find((l) => l.id === "todo.velha").owner = "Caio";
    return ls;
  };
  it("the open tasks by whose list they are in, counted like the Agora; the lists of everyone in da_casa", async () => {
    const { read, tools } = setup({ lists: casa(), placar: PLACAR });
    // Casa (Ana): 7 open (the done one and the empty name out; the one of the CronologIA in), 1 late, 2 today; the
    // dates of Problemas are information (no late); the hidden list (Caio) and the unavailable one stay out
    assert.deepEqual(await read("por_pessoa"), {
      pessoas: [{ nome: "Ana", pendentes: 7, atrasadas: 1, hoje: 2 }, { nome: "Beto", pendentes: 3, atrasadas: 1, hoje: 0 }],
      da_casa: { pendentes: 4, atrasadas: 0, hoje: 0 },
    });
    assert.equal(tools.lista().find((t) => t.nome === "por_pessoa").grava, false);
  });
  it("without Controlar prazos, no late and no today; without De quem é, everything is of the house", async () => {
    const { read, tools } = setup({ on: OFF, lists: casa() });
    assert.deepEqual((await read("por_pessoa")).pessoas, [{ nome: "Ana", pendentes: 7, atrasadas: 0, hoje: 0 }, { nome: "Beto", pendentes: 3, atrasadas: 0, hoje: 0 }]);
    assert.doesNotMatch(tools.lista().find((t) => t.nome === "por_pessoa").descricao, /atrasadas/);
    const semDono = setup({ lists: baseLists().map((l) => ({ ...l, owner: "" })) });
    assert.deepEqual(await semDono.read("por_pessoa"), { pessoas: [], da_casa: { pendentes: 13, atrasadas: 1, hoje: 2 } });
  });
});

describe("2.119.0: a repetição fixa pelas ferramentas", () => {
  const regra = (s, nome) => Object.values(s.store.rules).find((x) => x.summary === nome);

  it("criar_tarefa com repetir_semana: a regra fixa e o prazo no primeiro dia dela", async () => {
    const s = setup();
    const out = await s.run("criar_tarefa", { lista: "Casa", texto: "Lixo reciclável", repetir_semana: ["segunda"] });
    assert.equal(s.item("todo.casa", "Lixo reciclável").due, "2026-11-09", "domingo 08/11: a primeira segunda");
    const r = regra(s, "Lixo reciclável");
    assert.deepEqual([r.tipo, r.dias, r.days], ["semana", [1], null]);
    assert.match(out, /repete toda segunda/);
  });

  it("repetir_dia_mes: o prazo dado fica", async () => {
    const s = setup();
    await s.run("criar_tarefa", { lista: "Casa", texto: "Pagar a internet", prazo: "2026-11-20", repetir_dia_mes: 20 });
    assert.equal(s.item("todo.casa", "Pagar a internet").due, "2026-11-20");
    assert.deepEqual([regra(s, "Pagar a internet").tipo, regra(s, "Pagar a internet").dia], ["mes", 20]);
  });

  it("um tipo só, e o que não vale diz o que vale", async () => {
    const s = setup();
    await s.fails("criar_tarefa", { lista: "Casa", texto: "x", repetir_dias: 7, repetir_semana: ["segunda"] }, /Use um só: repetir_dias, repetir_semana, repetir_dia_mes, repetir_ano ou repetir_meses/);
    await s.fails("criar_tarefa", { lista: "Casa", texto: "x", repetir_semana: ["feriado"] }, /repetir_semana: os dias da semana \(domingo, segunda/);
    await s.fails("criar_tarefa", { lista: "Casa", texto: "x", repetir_semana: [] }, /repetir_semana: os dias da semana, como/);
    await s.fails("criar_tarefa", { lista: "Casa", texto: "x", repetir_dia_mes: 32 }, /repetir_dia_mes: de 1 a 31/);
    await s.fails("criar_tarefa", { lista: "Avisos do condomínio", texto: "x", repetir_dia_mes: 5 }, /não deixa/);
    await setup({ on: OFF }).fails("criar_tarefa", { lista: "Casa", texto: "x", repetir_semana: ["segunda"] }, /Repetir tarefas está desligado/);
  });

  it("2.183.0: repetir_ano e repetir_meses, com o prazo no primeiro dia; vazio ou 0 para de repetir", async () => {
    const s = setup();
    const spec = (nome) => Object.fromEntries(["tipo", "dia", "mes", "cada", "desde"].filter((k) => regra(s, nome)[k] != null).map((k) => [k, regra(s, nome)[k]]));
    assert.match(await s.run("criar_tarefa", { lista: "Casa", texto: "Pagar o IPTU", repetir_ano: "10/01" }), /repete todo dia 10 de janeiro/);
    assert.equal(s.item("todo.casa", "Pagar o IPTU").due, "2027-01-10");
    assert.deepEqual(spec("Pagar o IPTU"), { tipo: "ano", dia: 10, mes: 1 });
    await s.run("criar_tarefa", { lista: "Casa", texto: "Trocar o filtro", prazo: "2027-01-31", repetir_meses: 6 });
    assert.deepEqual(spec("Trocar o filtro"), { tipo: "meses", dia: 31, cada: 6, desde: "2027-01" });
    await s.run("criar_tarefa", { lista: "Casa", texto: "Limpar a caixa", repetir_meses: 3 });
    assert.deepEqual([spec("Limpar a caixa"), s.item("todo.casa", "Limpar a caixa").due], [{ tipo: "meses", dia: 8, cada: 3, desde: "2026-11" }, "2026-11-08"], "sem prazo: a partir de hoje");
    await s.run("editar_tarefa", { id: "Regar as plantas", repetir_meses: 2 });
    assert.deepEqual(spec("Regar as plantas"), { tipo: "meses", dia: 10, cada: 2, desde: "2026-11" }, "do prazo que ela tem");
    await s.run("editar_tarefa", { id: "Regar as plantas", repetir_meses: 0 });
    assert.equal(regra(s, "Regar as plantas"), undefined);
    await s.run("editar_tarefa", { id: "Pagar o IPTU", repetir_ano: "" });
    assert.equal(regra(s, "Pagar o IPTU"), undefined);
    for (const repetir_ano of ["", "31/04", "janeiro", "10/13"]) await s.fails("criar_tarefa", { lista: "Casa", texto: "x", repetir_ano }, /repetir_ano: o dia e o mês, DD\/MM/);
    for (const repetir_meses of [0, 1, 121, 2.5]) await s.fails("criar_tarefa", { lista: "Casa", texto: "x", repetir_meses }, /repetir_meses: de 2 a 120/);
    await s.fails("editar_tarefa", { id: "Regar as plantas", repetir_meses: 1 }, /repetir_meses: 0 ou de 2 a 120/);
  });

  it("2.183.0: mudar_opcoes com o aviso alguns dias antes e o backup sozinho", async () => {
    const s = setup();
    Object.assign(s.tools.c, { prefs: () => s.store.prefs.app, setApp: (p) => s.store.setAppPrefs(p) });
    assert.match(await s.run("mudar_opcoes", { avisar_vencimentos: true, aviso_dias_antes: 1, backup_sozinho: true }), /aviso também na véspera/);
    const o = JSON.parse(await s.run("opcoes", {}));
    assert.deepEqual([o.aviso_do_que_vence_hoje.dias_antes, o.backup_sozinho], [1, true]);
    assert.match(await s.run("mudar_opcoes", { aviso_dias_antes: 10, backup_sozinho: false }), /10 dias antes; |backup sozinho desligado/);
    assert.match(await s.run("mudar_opcoes", { aviso_dias_antes: 0 }), /aviso só no dia/);
    // 2.185.0: ligado de início, só o desligado fica guardado
    assert.deepEqual([s.store.prefs.app.due_alert_days, s.store.prefs.app.backup_auto, JSON.parse(await s.run("opcoes", {})).backup_sozinho], [undefined, false, false]);
    assert.match(await s.run("mudar_opcoes", { backup_sozinho: true }), /backup sozinho ligado/);
    assert.deepEqual(["backup_auto" in s.store.prefs.app, JSON.parse(await s.run("opcoes", {})).backup_sozinho], [false, true]);
    for (const aviso_dias_antes of [31, -1, "1"]) await s.fails("mudar_opcoes", { aviso_dias_antes }, /aviso_dias_antes: de 0 a 30/);
  });

  it("editar_tarefa troca o tipo e, com [] ou 0, para de repetir", async () => {
    const s = setup();
    await s.run("editar_tarefa", { id: "Regar as plantas", repetir_dias: 3 });
    assert.equal(regra(s, "Regar as plantas").days, 3);
    await s.run("editar_tarefa", { id: "Regar as plantas", repetir_semana: "segunda, quinta" });
    assert.deepEqual([regra(s, "Regar as plantas").tipo, regra(s, "Regar as plantas").dias], ["semana", [1, 4]]);
    assert.equal(s.item("todo.casa", "Regar as plantas").due, "2026-11-10", "com prazo, o prazo fica");
    await s.run("editar_tarefa", { id: "Regar as plantas", repetir_dia_mes: 5 });
    assert.deepEqual([regra(s, "Regar as plantas").tipo, regra(s, "Regar as plantas").dia], ["mes", 5]);
    await s.run("editar_tarefa", { id: "Regar as plantas", repetir_semana: [] });
    assert.equal(regra(s, "Regar as plantas"), undefined);
  });

  it("repeticoes diz o dia, e concluir diz para quando volta", async () => {
    const s = setup();
    await s.run("criar_tarefa", { lista: "Casa", texto: "Lixo reciclável", repetir_semana: ["segunda"] });
    const row = (await s.read("repeticoes", {})).repeticoes.find((r) => r.texto === "Lixo reciclável");
    assert.equal(row.repete, "toda segunda");
    assert.equal("dias" in row, false);
    const out = await s.run("concluir_tarefa", { id: "Lixo reciclável" });
    assert.match(out, /Repete toda segunda: volta sozinha para 2026-11-16\./);
  });
});

describe("2.158.0: repetir_dias_uteis e o prazo no feriado (o dono: «os prazos podem contar só os dias úteis»)", () => {
  it("criar com a repetição em dia útil; editar sozinho na repetição que já tem; sem repetição, recusa", async () => {
    const s = setup();
    const txt = await s.run("criar_tarefa", { lista: "casa", texto: "Comprar pão", repetir_dias: 1, repetir_dias_uteis: true });
    assert.match(txt, /repete todo dia útil/);
    const rule = Object.values(s.store.rules).find((r) => r.summary === "Comprar pão");
    assert.equal(rule.uteis, true);
    await s.run("editar_tarefa", { id: "Comprar pão", repetir_dias_uteis: false });
    assert.equal(rule.uteis, undefined);
    await s.run("editar_tarefa", { id: "Comprar pão", repetir_dias_uteis: true });
    assert.equal(rule.uteis, true);
    await s.run("editar_tarefa", { id: "Comprar pão", repetir_dias: 2 });
    assert.deepEqual([rule.days, rule.uteis], [2, true], "a outra repetição mantém o dia útil");
    await s.fails("criar_tarefa", { lista: "casa", texto: "Sem repetir", repetir_dias_uteis: true }, /repetir_dias_uteis vale com uma repetição/);
    await s.fails("editar_tarefa", { id: "Consulta", repetir_dias_uteis: true }, /repetir_dias_uteis vale com uma repetição/);
  });
  it("o prazo num feriado diz qual", async () => {
    const s = setup();
    await s.run("criar_tarefa", { lista: "casa", texto: "Levar o lixo", prazo: "2026-11-20" });
    const t = (await s.read("tarefas", {})).tarefas.find((x) => x.texto === "Levar o lixo");
    assert.equal(t.prazo_feriado, "Dia da consciência negra");
    assert.equal((await s.read("tarefas", {})).tarefas.find((x) => x.texto === "Consulta").prazo_feriado, undefined);
  });
});

// 2.159.0 (o dono: «no CorrerIA a conversa precisa ter o contexto dos gráficos para me gerar análises quando eu pedir»)
describe("2.159.0: indicadores, the signals and who did it", () => {
  const SINAIS = [
    { id: "atrasadas_crescendo", texto: "Atrasadas crescendo", detalhe: "5 agora, 2 há 7 dias" },
    { id: "paradas_30d", texto: "Paradas há mais de 30 dias", detalhe: "3 tarefas" },
  ];
  it("indicadores: what the server builds, with the charts only when asked; a reading tool for análise", async () => {
    const pedidos = [];
    const s = setup({ extras: { indicadores: async (a) => (pedidos.push(a), { app: "resolvia", itens: [] }) } });
    assert.deepEqual(await s.read("indicadores", {}), { app: "resolvia", itens: [] });
    await s.read("indicadores", { graficos: true });
    await s.read("indicadores", { graficos: "true" });
    await s.read("indicadores", { graficos: "sim" });
    assert.deepEqual(pedidos, [{ graficos: false }, { graficos: true }, { graficos: true }, { graficos: false }]);
    const def = s.tools.lista().find((t) => t.nome === "indicadores");
    assert.equal(def.grava, false);
    assert.deepEqual(Object.keys(def.entrada.properties), ["graficos"]);
    assert.match(def.descricao, /análise/);
    assert.match(def.descricao, /como estamos/);
    assert.match(def.descricao, /o que piorou/);
    await setup().fails("indicadores", {}, /não estão disponíveis/);
  });
  it("the bad signals: on top of agora in red, in resumo and in tarefas (the rounds read them)", async () => {
    const s = setup({ placar: PLACAR, extras: { sinais: () => SINAIS } });
    const r = await s.read("agora");
    assert.deepEqual(r.linhas.slice(0, 3), [
      { texto: "Atrasadas crescendo", detalhe: "5 agora, 2 há 7 dias", tom: "atrasado", tipo: "aviso" },
      { texto: "Paradas há mais de 30 dias", detalhe: "3 tarefas", tom: "atrasado", tipo: "aviso" },
      { texto: "Pagar conta de luz", detalhe: "atrasada desde ontem · Casa", tom: "atrasado", tipo: "tarefa" },
    ]);
    assert.deepEqual((await s.read("resumo", {})).sinais, ["Atrasadas crescendo: 5 agora, 2 há 7 dias.", "Paradas há mais de 30 dias: 3 tarefas."]);
    assert.deepEqual((await s.read("tarefas", {})).sinais, ["Atrasadas crescendo: 5 agora, 2 há 7 dias.", "Paradas há mais de 30 dias: 3 tarefas."]);
    assert.equal((await s.read("tarefas", { lista: "Casa" })).sinais, undefined, "one list: not the house's signals");
    const calmo = setup({ extras: { sinais: () => [] } });
    assert.equal((await calmo.read("resumo", {})).sinais, undefined);
    assert.equal((await calmo.read("tarefas", {})).sinais, undefined);
  });
  it("concluir_tarefa tells who did it: the one of the scoreboard, the quem said, or who asked", async () => {
    const quem = [];
    const quemFez = async (...a) => quem.push(a);
    const s = setup({ placar: PLACAR, extras: { quemFez } });
    s.store.setPoints("todo.casa", "Passar pano", 10);
    await s.run("concluir_tarefa", { id: "Passar pano" }, { pessoa: { id: "person.ana", nome: "Ana" } });
    await s.run("concluir_tarefa", { id: "Regar as plantas", quem: "Beto" });
    await s.run("concluir_tarefa", { id: "Limpar a calha" }, { pessoa: { id: "person.carla", nome: "Carla" } });
    await s.run("concluir_tarefa", { id: "Consulta", quem: "ninguém" });
    await s.run("concluir_tarefa", { id: "todo.mercado:m1" });
    await s.run("concluir_tarefa", { id: "Passar pano", concluida: false });
    assert.deepEqual(quem, [
      ["todo.casa", "u5", "Ana"],
      ["todo.casa", "u3", "Beto"],
      ["todo.casa", "u4", "Carla", { id: "person.carla", nome: "Carla" }],
    ]);
  });
  it("relatorio: the late ones of each room and equipment", async () => {
    const s = setup();
    s.store.setRoom("todo.casa", "Pagar conta de luz", ["cozinha"]);
    s.store.setRoom("todo.casa", "Passar pano", ["cozinha"]);
    const r = await s.read("relatorio", {});
    assert.deepEqual(r.por_comodo, [{ nome: "Cozinha", pendentes: 2, atrasadas: 1 }]);
  });
});
