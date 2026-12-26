// CorrerIA (the WhatsApp, the Claude and the Gemini): the switch writes share/resolvia/correria.json with its own key,
// and /api/integracao/ferramentas lists and runs the tools against the simulated Home Assistant (the to-do lists),
// with the points of the scoreboard of the CronologIA going to the person who is talking.
import { describe, it, before, after } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { Stack, waitFor, items, rawPost, APP_VERSION } from "./_harness.mjs";
import { TIPOS } from "../../frontend/src/janela.js";

const ROUTE = "/api/integracao/ferramentas";
const CASA = "todo.casa";
const SHOP = "todo.notas_e_rotinas_do_alexa_shopping_list";
const ANA = { id: "person.ana", nome: "Ana" };
const pad = (n) => String(n).padStart(2, "0");
const ymd = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const inDays = (n) => {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return ymd(d);
};

let stack;
let c;
const file = () => path.join(stack.dirs.share, "resolvia", "correria.json");
const conn = () => JSON.parse(fs.readFileSync(file(), "utf8"));
const auth = (key = conn().chave) => ({ authorization: `Bearer ${key}`, "x-app": "CorrerIA" });
const list = (key) => fetch(`${stack.appUrl}${ROUTE}`, { headers: auth(key) });
async function call(nome, argumentos = {}, { pessoa = ANA, cliente = "Claude", key, raw } = {}) {
  const res = await fetch(`${stack.appUrl}${ROUTE}`, { method: "POST", headers: { ...auth(key), "content-type": "application/json" }, body: raw ?? JSON.stringify({ nome, argumentos, pessoa, cliente }) });
  return { status: res.status, body: await res.json() };
}
const ok = async (nome, args, opts) => {
  const r = await call(nome, args, opts);
  assert.equal(r.status, 200, JSON.stringify(r.body));
  return r.body.texto;
};
// 2.185.5: each one takes the id of its recado (recados.test.mjs)
const events = async () => (await stack.firedEvents("cronologia_pontos")).map(({ data: { recado, ...data } }) => ({ data }));

before(async () => {
  stack = new Stack({ appEnv: { RESOLVIA_URL_INTERNA: "http://resolvia.local:8099/" } });
  stack.writeShare("cronologia/integracao.json", {
    app: "CronologIA",
    versao: "1.60.0",
    gravado_em: new Date().toISOString(),
    placar: { ativo: true, periodo: "semana", participantes: ["Ana", "Beto"], usuarios: { "u-ana": "Ana" } },
  });
  await stack.start();
  c = await stack.client();
});
after(() => stack && stack.stop());

describe("CorrerIA off (the default)", () => {
  it("no file, and the route refuses any key", async () => {
    assert.deepEqual(await c.call("resolvia/correria/get"), { on: false, ultimo: null });
    assert.equal(fs.existsSync(file()), false);
    const res = await fetch(`${stack.appUrl}${ROUTE}`, { headers: { authorization: "Bearer qualquer" } });
    assert.equal(res.status, 401);
    assert.deepEqual(await res.json(), { erro: "Chave inválida ou CorrerIA desligado no ResolvIA." });
    assert.equal((await call("resumo", {}, { key: "qualquer" })).status, 401);
  });
});

describe("CorrerIA on", () => {
  before(() => c.call("resolvia/prefs/set_app", { prefs: { correria_on: true, points_on: true } }));

  it("writes the file of the contract (600) with its own key, kept in /data/correria.key (600)", async () => {
    const j = await waitFor(() => fs.existsSync(file()) && conn(), { what: "correria.json" });
    // 2.126.0: os novos (o Adicionar do CorrerIA) depois do endereço; a tela só depois de o app ser aberto pelo ingress
    assert.deepEqual(Object.keys(j), ["app", "nome", "assunto", "url", "ip_url", "novos", "recursos", "chave", "versao", "ferramentas", "gravado_em"]);
    assert.deepEqual([j.app, j.nome, j.url, j.ip_url, j.versao, j.ferramentas], ["resolvia", "ResolvIA", "http://resolvia.local:8099", null, APP_VERSION, ROUTE]);
    if (process.platform !== "win32") assert.equal(fs.statSync(file()).mode & 0o777, 0o600);
    const keyFile = path.join(stack.dirs.data, "correria.key");
    assert.equal(fs.readFileSync(keyFile, "utf8"), j.chave);
    if (process.platform !== "win32") assert.equal(fs.statSync(keyFile).mode & 0o777, 0o600);
    assert.ok(j.chave.length >= 43);
  });

  it("lists the tools with the instructions; a wrong or missing key is 401; other methods 405", async () => {
    const res = await list();
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.versao, APP_VERSION);
    assert.match(body.instrucoes, /^ResolvIA: .*resolvia_resumo/);
    assert.deepEqual(body.ferramentas.map((t) => t.nome), ["resumo", "tarefas", "pontos", "criar_tarefa", "editar_tarefa", "concluir_tarefa", "lembrar_alguem", "apagar_tarefa", "anexar_foto", "ler_arquivo", "comece_por_aqui", "nova_lista", "editar_lista", "alterar_tarefas", "apagar_tarefas", "relatorio", "opcoes", "mudar_opcoes", "tirar_fotos", "anexos", "fazer_backup", "agora", "indicadores", "por_pessoa"]);
    assert.ok(body.ferramentas.every((t) => t.titulo && t.descricao && t.entrada.type === "object" && typeof t.grava === "boolean" && typeof t.apaga === "boolean"));
    assert.equal((await list("errada")).status, 401);
    assert.equal((await fetch(`${stack.appUrl}${ROUTE}`)).status, 401);
    const put = await fetch(`${stack.appUrl}${ROUTE}`, { method: "PUT", headers: auth() });
    assert.deepEqual([put.status, await put.json()], [405, { erro: "Use GET ou POST." }]);
  });

  it("resumo: today, the lists and what is late", async () => {
    const r = JSON.parse(await ok("resumo"));
    assert.equal(r.hoje, inDays(0));
    assert.deepEqual(r.listas.map((l) => l.nome), ["Casa", "Problem List", "Shopping list", "To-do list"]);
    assert.deepEqual(r.atrasadas.map((t) => t.texto), ["Pagar conta de luz"]);
    assert.match(r.atrasadas[0].id, /^todo\.casa:u\d+$/);
    assert.deepEqual(r.placar, { participantes: ["Ana", "Beto"], voce: "Ana" });
  });

  it("criar_tarefa adds it to the list of Home Assistant, with the deadline and the points (the repetition only once it is on)", async () => {
    const off = await call("criar_tarefa", { lista: "Casa", texto: "Comprar pilhas", repetir_dias: 7 });
    assert.deepEqual(off, { status: 400, body: { erro: "Repetir tarefas está desligado no ResolvIA." } });
    await c.call("resolvia/prefs/set_app", { prefs: { repeat_on: true } });
    const txt = await ok("criar_tarefa", { lista: "casa", texto: "Comprar pilhas", prazo: "amanhã", pontos: 10, repetir_dias: 7 });
    const m = /^Criada em Casa: Comprar pilhas · prazo (\S+) · repete toda semana · 10 pontos\. id: (todo\.casa:u\d+)$/.exec(txt);
    assert.ok(m, txt);
    assert.equal(m[1], inDays(1));
    const item = (await items(c, CASA)).find((i) => i.summary === "Comprar pilhas");
    assert.equal(`todo.casa:${item.uid}`, m[2]);
    assert.equal(item.due, inDays(1));
    assert.equal((await c.call("resolvia/points/get")).points[CASA]["comprar pilhas"], 10);
    const sub = await c.subscribe("resolvia/recurring/subscribe");
    const { rules } = await waitFor(() => sub.events[0], { what: "the rules" });
    assert.ok(rules.some((r) => r.entity_id === CASA && r.uid === item.uid && r.days === 7));
    // the CronologIA learns the points of the new task
    await waitFor(() => stack.presence().pontos[CASA] && stack.presence().pontos[CASA]["comprar pilhas"] === 10, { what: "points in integracao.json" });
    assert.ok(stack.app.lines.some((l) => /CorrerIA: Claude \(Ana\) criar_tarefa → Criada em Casa: Comprar pilhas/.test(l)));
  });

  it("concluir_tarefa: done in Home Assistant, the points go to the person talking; concluida false undoes it", async () => {
    const before = (await events()).length;
    assert.equal(await ok("concluir_tarefa", { id: "Comprar pilhas" }), `Concluída: Comprar pilhas (Casa). +10 pontos para Ana. Repete toda semana: volta sozinha em ${inDays(7)}.`);
    assert.equal((await items(c, CASA)).find((i) => i.summary === "Comprar pilhas").status, "completed");
    const got = await waitFor(async () => ((await events()).length > before ? (await events()).at(-1).data : null), { what: "points event" });
    assert.deepEqual({ ...got, chave: "k" }, { acao: "somar", chave: "k", quem: "Ana", pontos: 10, titulo: "Comprar pilhas", origem: "ResolvIA" });
    assert.match(got.chave, /^resolvia\|todo\.casa\|u\d+\|\d{4}-\d{2}-\d{2}$/);
    assert.equal(await ok("concluir_tarefa", { id: "Comprar pilhas", concluida: false }), "Voltou para pendente: Comprar pilhas (Casa). Os pontos de hoje saíram.");
    assert.deepEqual((await events()).at(-1).data, { acao: "desfazer", chave: got.chave, origem: "ResolvIA" });
    assert.equal((await items(c, CASA)).find((i) => i.summary === "Comprar pilhas").status, "needs_action");
    // someone the scoreboard does not know (by the user or the name) is asked who did it
    const who = await call("concluir_tarefa", { id: "Comprar pilhas" }, { pessoa: { id: "person.beto", nome: "Bia" } });
    assert.equal(who.status, 400);
    assert.match(who.body.erro, /vale 10 pontos no placar: diga quem fez em quem \(Ana, Beto\)/);
  });

  it("editar_tarefa renames it in Home Assistant (the points go along); tarefas, repeticoes and pontos see it", async () => {
    const txt = await ok("editar_tarefa", { id: "Comprar pilhas", texto: "Comprar pilhas AA", prazo: "" });
    assert.match(txt, /^Alterada em Casa: Comprar pilhas AA · repete toda semana · 10 pontos\. Antes: Comprar pilhas · prazo \S+ · repete toda semana · 10 pontos\. id: todo\.casa:u\d+$/);
    const item = (await items(c, CASA)).find((i) => i.summary === "Comprar pilhas AA");
    assert.equal(item.due, undefined);
    assert.deepEqual((await c.call("resolvia/points/get")).points[CASA], { "comprar pilhas aa": 10 });
    const t = JSON.parse(await ok("tarefas", { lista: "todo.casa", busca: "pilhas" }));
    assert.deepEqual(t, { encontradas: 1, mostrando: 1, tarefas: [{ id: `todo.casa:${item.uid}`, lista: "Casa", texto: "Comprar pilhas AA", situacao: "pendente", repete: "toda semana", pontos: 10 }] });
    const r = JSON.parse(await ok("repeticoes"));
    assert.deepEqual(r.repeticoes, [{ lista: "Casa", texto: "Comprar pilhas AA", repete: "toda semana", dias: 7, id: `todo.casa:${item.uid}`, situacao: "pendente" }]);
    const p = JSON.parse(await ok("pontos", {}, { pessoa: { id: "person.beto", nome: "Beto" } }));
    assert.deepEqual(p.placar, { participantes: ["Ana", "Beto"], fecha: "toda semana", voce: "Beto" });
    assert.deepEqual(p.tarefas, [{ id: `todo.casa:${item.uid}`, lista: "Casa", texto: "Comprar pilhas AA", pontos: 10, situacao: "pendente" }]);
  });

  it("2.82.0: anexar_foto: the photo the CorrerIA sends along goes to the task, as a file of the photos", async () => {
    const jpg = Buffer.concat([Buffer.from([0xff, 0xd8, 0xff, 0xe0]), Buffer.alloc(400, 4), Buffer.from([0xff, 0xd9])]);
    const anexo = { tipo: "image/jpeg", nome: "foto.jpg", b64: `data:image/jpeg;base64,${jpg.toString("base64")}` };
    const first = (await ok("tarefas", {}));
    const alvo = JSON.parse(first).tarefas[0];
    const post = async (body) => {
      const res = await fetch(`${stack.appUrl}${ROUTE}`, { method: "POST", headers: { ...auth(), "content-type": "application/json" }, body: JSON.stringify(body) });
      return [res.status, await res.json()];
    };
    let [st, out] = await post({ nome: "anexar_foto", argumentos: { id: alvo.id }, pessoa: ANA, cliente: "WhatsApp" });
    assert.deepEqual([st, /Falta a foto/.test(out.erro)], [400, true], "without the photo: it says what is missing");
    [st, out] = await post({ nome: "anexar_foto", argumentos: { id: alvo.id }, pessoa: ANA, cliente: "WhatsApp", anexo });
    assert.equal(st, 200, JSON.stringify(out));
    assert.match(out.texto, /^Foto guardada em .+: agora tem 1 foto\.$/);
    const c2 = await stack.client();
    const photos = (await c2.call("resolvia/photos/get")).photos;
    const file = Object.values(Object.values(photos)[0])[0][0];
    const got = await fetch(`${stack.appUrl}/api/photo/${file}`);
    assert.deepEqual([got.status, Buffer.from(await got.arrayBuffer()).equals(jpg)], [200, true]);
    assert.equal(JSON.parse(await ok("tarefas", {})).tarefas.find((t) => t.id === alvo.id).fotos, 1);
    await c2.call("resolvia/photos/set", { entity_id: Object.keys(photos)[0], summary: alvo.texto || alvo.tarefa || alvo.nome, photos: [] });
  });

  it("moves a task to another list, and apagar_tarefa deletes it (with its repetition)", async () => {
    assert.match(await ok("editar_tarefa", { id: "Café", mover_para: "Casa" }), /^Movida de Shopping list para Casa: Café\. id: todo\.casa:u\d+$/);
    assert.ok(!(await items(c, SHOP)).some((i) => i.summary === "Café"));
    assert.ok((await items(c, CASA)).some((i) => i.summary === "Café"));
    assert.equal(await ok("apagar_tarefa", { id: "Comprar pilhas AA", lista: "Casa" }), "Apagada: Comprar pilhas AA (Casa). Não se repete mais.");
    assert.ok(!(await items(c, CASA)).some((i) => i.summary === "Comprar pilhas AA"));
    assert.deepEqual(JSON.parse(await ok("repeticoes")).repeticoes, []);
  });

  it("several at once, one per line; without a person or a client", async () => {
    const txt = await ok("criar_tarefa", { lista: "Shopping", texto: "Pão\nManteiga" }, { pessoa: null, cliente: "" });
    assert.match(txt, /^Criadas 2 tarefas em Shopping list: Pão \(id todo\.notas_e_rotinas_do_alexa_shopping_list:u\d+\), Manteiga \(id .+\)\.$/);
    assert.ok(stack.app.lines.some((l) => /CorrerIA: CorrerIA criar_tarefa → Criadas 2 tarefas/.test(l)));
  });

  it("400 says what is accepted; 404 for a tool it does not have; a body that is not JSON or too big", async () => {
    assert.deepEqual(await call("tarefas", { lista: "Garagem" }), { status: 400, body: { erro: "Lista não encontrada: Garagem. As listas: Casa (todo.casa), Problem List (todo.analise_dos_dispositivos_problem_list), Shopping list (todo.notas_e_rotinas_do_alexa_shopping_list), To-do list (todo.notas_e_rotinas_do_alexa_to_do_list)." } });
    assert.deepEqual(await call("criar_tarefa", { lista: "Casa", texto: "x", prazo: "31/02/2026" }), { status: 400, body: { erro: "Data inválida: 31/02/2026. Use AAAA-MM-DD (ou hoje, amanhã)." } });
    assert.deepEqual(await call("voar"), { status: 404, body: { erro: "Ferramenta desconhecida: voar." } });
    assert.deepEqual(await call("", {}, { raw: "{não é json" }), { status: 400, body: { erro: "JSON inválido." } });
    assert.deepEqual(await call("", {}, { raw: "null" }), { status: 400, body: { erro: "JSON inválido." } });
    assert.match(await rawPost(stack, ROUTE, 23 * 1024 * 1024, auth()), /^HTTP 413 \{"erro":"Pedido grande demais."\}$/);
  });

  it("2.101.0: opcoes, mudar_opcoes, tirar_fotos, apagar_repeticoes, fazer_backup and comece_por_aqui de_novo by the route", async () => {
    const op = JSON.parse(await ok("opcoes"));
    assert.equal(op.concluidos_abertos, false);
    assert.equal(await ok("mudar_opcoes", { concluidos_abertos: true }), "Opções mudadas: concluídos abertos ligado.");
    assert.equal((await c.call("resolvia/prefs/get")).app.show_done, true, "saved as the screen does");
    await ok("mudar_opcoes", { concluidos_abertos: false });
    const jpg = Buffer.concat([Buffer.from([0xff, 0xd8, 0xff, 0xe0]), Buffer.alloc(400, 5), Buffer.from([0xff, 0xd9])]);
    const alvo = JSON.parse(await ok("tarefas", {})).tarefas[0];
    const res = await fetch(`${stack.appUrl}${ROUTE}`, { method: "POST", headers: { ...auth(), "content-type": "application/json" }, body: JSON.stringify({ nome: "anexar_foto", argumentos: { id: alvo.id }, anexo: { tipo: "image/jpeg", nome: "f.jpg", b64: jpg.toString("base64") } }) });
    assert.equal(res.status, 200);
    assert.match(await ok("tirar_fotos", { id: alvo.id, todas: true }), /^1 foto tirada de /);
    assert.equal(JSON.parse(await ok("tarefas", {})).tarefas.find((t) => t.id === alvo.id).fotos, undefined);
    assert.match(await ok("apagar_repeticoes"), /^(Não havia repetições\.|\d+ repetiç)/);
    assert.match(await ok("fazer_backup"), /^Backup salvo em share\/resolvia\/resolvia-.+\.zip\.$/);
    const r = await call("comece_por_aqui", { de_novo: true });
    assert.ok(r.status === 200 || (r.status === 400 && /A IA do ResolvIA não escolheu agora/.test(r.body.erro)), JSON.stringify(r));
  });

  it("the card knows who used it last", async () => {
    await ok("resumo", {}, { cliente: "Gemini" });
    const st = await c.call("resolvia/correria/get");
    assert.equal(st.on, true);
    assert.deepEqual({ ...st.ultimo, em: "x" }, { cliente: "Gemini", em: "x", nome: "resumo" });
    assert.match(st.ultimo.em, /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}$/);
  });

  it("off: the file goes away and the key stops working; on again, the same key", async () => {
    const key = conn().chave;
    await c.call("resolvia/prefs/set_app", { prefs: { correria_on: null } });
    assert.equal(fs.existsSync(file()), false);
    assert.equal((await list(key)).status, 401);
    await c.call("resolvia/prefs/set_app", { prefs: { correria_on: true } });
    assert.equal(conn().chave, key);
    assert.equal((await list(key)).status, 200);
  });

  it("2.148.14: a tool that writes tells the open screens (resolvia/data/subscribe); a reading one does not", async () => {
    const sub = await c.subscribe("resolvia/data/subscribe");
    await ok("resumo");
    await ok("editar_lista", { lista: "casa", cor: "verde" });
    await waitFor(() => sub.events.length > 0, { what: "the event of the tool" });
    assert.deepEqual(sub.events, [{ ferramenta: "editar_lista" }], "only the one that writes");
    await c.call("unsubscribe_events", { subscription: sub.id });
    await ok("editar_lista", { lista: "casa", cor: "azul" });
    assert.equal(sub.events.length, 1, "unsubscribed: nothing more");
  });

  it("a backup restored with the CorrerIA off turns it off (the file goes away)", async () => {
    const snap = await (await fetch(`${stack.appUrl}/api/export/json`)).json();
    snap.prefs.app.correria_on = false;
    const res = await fetch(`${stack.appUrl}/api/import`, { method: "POST", body: JSON.stringify(snap), headers: { "x-file-name": "resolvia.json" } });
    assert.equal(res.status, 200);
    assert.equal(fs.existsSync(file()), false);
    assert.equal((await c.call("resolvia/correria/get")).on, false);
  });
});

// 2.126.0 (o dono, no CorrerIA: "não queria escrever as telas do zero no correria para inserir, ele deveria abrir a tela do
// próprio app"): o correria.json diz a tela do app no navegador (o X-Ingress-Path) e o que o + daqui cria pela janela.
describe("2.126.0: o Adicionar do CorrerIA (a tela e os novos no correria.json)", () => {
  const TELA = "/api/hassio_ingress/Tk3n-Ab_12345678";
  const OUTRA = "/api/hassio_ingress/Zz9-novoToken_0001";
  // 2.128.0: e a Lista (a janela Nova lista), com o acesso ao Home Assistant
  const ITEM = [{ tipo: "item", nome: "Item", ic: "list-checks" }, { tipo: "lista", nome: "Lista", ic: "list-plus" }];
  const telaTxt = () => path.join(stack.dirs.data, "tela.txt");
  before(() => c.call("resolvia/prefs/set_app", { prefs: { correria_on: true } }));

  it("novos: o Item e a Lista (os mesmos tipos que a janela da tela abre); a tela fica de fora enquanto o app não foi aberto pelo ingress", async () => {
    const j = await waitFor(() => fs.existsSync(file()) && conn(), { what: "correria.json" });
    assert.deepEqual(j.novos, ITEM);
    assert.deepEqual(j.novos.map((n) => n.tipo), TIPOS);
    assert.equal("tela" in j, false);
    assert.equal(fs.existsSync(telaTxt()), false);
  });

  it("a tela: o X-Ingress-Path dos pedidos da tela, guardado em /data/tela.txt (600); mudou, o arquivo é gravado de novo", async () => {
    assert.equal((await fetch(`${stack.appUrl}/`, { headers: { "x-ingress-path": `${TELA}/` } })).status, 200);
    const j = await waitFor(() => conn().tela === TELA && conn(), { what: "a tela no correria.json" });
    assert.deepEqual(Object.keys(j), ["app", "nome", "assunto", "url", "ip_url", "tela", "novos", "recursos", "chave", "versao", "ferramentas", "gravado_em"]);
    assert.deepEqual(j.novos, ITEM);
    assert.equal(fs.readFileSync(telaTxt(), "utf8"), TELA);
    if (process.platform !== "win32") assert.equal(fs.statSync(telaTxt()).mode & 0o777, 0o600);
    // o ingress trocou o endereço (um token novo): o novo, por qualquer pedido da tela
    await fetch(`${stack.appUrl}/resolvia.js`, { headers: { "x-ingress-path": OUTRA } });
    await waitFor(() => conn().tela === OUTRA, { what: "o endereço novo" });
    assert.equal(fs.readFileSync(telaTxt(), "utf8"), OUTRA);
    // o que não é um endereço do ingress, e um pedido sem o cabeçalho, não mudam nada
    await fetch(`${stack.appUrl}/`, { headers: { "x-ingress-path": "/outra/coisa" } });
    await fetch(`${stack.appUrl}/`, { headers: { "x-ingress-path": "/api/hassio_ingress/../../etc" } });
    await fetch(`${stack.appUrl}/`);
    assert.equal(conn().tela, OUTRA);
    assert.equal(fs.readFileSync(telaTxt(), "utf8"), OUTRA);
  });

  it("com as opções desligadas ou ligadas, o Item e a Lista continuam (não dependem de opção); desligado, o arquivo sai; ligado de novo, a tela e os novos voltam", async () => {
    await c.call("resolvia/prefs/set_app", { prefs: { due_off: true, points_on: false, repeat_on: false, rooms_on: false, equips_on: false, bens_on: false, owners_on: false, ai_off: true } });
    await c.call("resolvia/prefs/set_app", { prefs: { correria_on: null } });
    assert.equal(fs.existsSync(file()), false);
    await c.call("resolvia/prefs/set_app", { prefs: { correria_on: true } });
    assert.deepEqual([conn().tela, conn().novos], [OUTRA, ITEM]);
    await c.call("resolvia/prefs/set_app", { prefs: { due_off: null, points_on: true, repeat_on: true, rooms_on: true, equips_on: true, ai_off: null } });
    await c.call("resolvia/prefs/set_app", { prefs: { correria_on: null } });
    await c.call("resolvia/prefs/set_app", { prefs: { correria_on: true } });
    assert.deepEqual([conn().tela, conn().novos], [OUTRA, ITEM]);
  });

  it("depois de reiniciar, a tela guardada vai no arquivo antes de a tela ser aberta de novo", async () => {
    await new Promise((r) => setTimeout(r, 600)); // as preferências no disco (o Store grava 400 ms depois; no Windows, o stop não espera)
    fs.rmSync(file());
    await stack.restartApp();
    c = await stack.client();
    const j = await waitFor(() => fs.existsSync(file()) && conn(), { what: "correria.json depois de reiniciar" });
    assert.deepEqual([j.tela, j.novos], [OUTRA, ITEM]);
  });
});

// 2.128.0 (o dono, no CorrerIA: "a parte do resolvia coloca para adicionar categorias também, alem do item"; aqui a
// categoria de uma tarefa é a lista dela): a janela Nova lista cria a Lista de tarefas local pelo resolvia/lists/create,
// a mesma nova_lista das ferramentas, só para quem administra o Home Assistant.
describe("2.128.0: Nova lista (resolvia/lists/create)", () => {
  const prefsDe = async (id) => ((await c.call("resolvia/prefs/get")).lists || {})[id] || {};

  it("cria a lista no Home Assistant (o config flow do local_todo), com a cor", async () => {
    const r = await c.call("resolvia/lists/create", { name: "Viagem de Exemplo", color: "turquesa" });
    assert.deepEqual(r, { texto: "Lista criada: Viagem de Exemplo, turquesa. id: todo.viagem_de_exemplo" });
    assert.equal((await prefsDe("todo.viagem_de_exemplo")).color, "turquesa");
  });

  it("sem cor, a lista fica com a cor de sempre; o nome repetido (sem o id da lista), vazio ou a cor fora da paleta dizem o que fazer", async () => {
    assert.deepEqual(await c.call("resolvia/lists/create", { name: "Jardim de Exemplo" }), { texto: "Lista criada: Jardim de Exemplo. id: todo.jardim_de_exemplo" });
    assert.equal((await prefsDe("todo.jardim_de_exemplo")).color, undefined);
    await assert.rejects(c.call("resolvia/lists/create", { name: "viagem de exemplo" }), { message: "Já existe a lista Viagem de Exemplo." });
    await assert.rejects(c.call("resolvia/lists/create", { name: "   " }), { message: "Falta o nome da lista." });
    await assert.rejects(c.call("resolvia/lists/create", { name: "Mais uma", color: "roxo" }), { message: /^cor: vermelho, / });
  });

  it("só quem administra o Home Assistant: o Beto não cria; a Ana cria", async () => {
    const beto = await stack.client({ "x-remote-user-id": "u-beto" });
    await assert.rejects(beto.call("resolvia/lists/create", { name: "Do Beto" }), { code: "unauthorized", message: "Só quem administra o Home Assistant cria listas." });
    const quem = await stack.client({ "x-remote-user-id": "u-quem" });
    await assert.rejects(quem.call("resolvia/lists/create", { name: "De ninguém" }), { code: "unauthorized" });
    const ana = await stack.client({ "x-remote-user-id": "u-ana" });
    assert.deepEqual(await ana.call("resolvia/lists/create", { name: "Da Ana" }), { texto: "Lista criada: Da Ana. id: todo.da_ana" });
  });
});

describe("2.128.0: Nova lista com o Home Assistant recusando", () => {
  let st;
  before(async () => {
    st = new Stack({ fakeEnv: { FAKE_FLOW_ABORT: "1" } });
    await st.start();
  });
  after(() => st && st.stop());

  it("o config flow que não cria diz o que fazer", async () => {
    const cl = await st.client();
    await assert.rejects(cl.call("resolvia/lists/create", { name: "Exemplo" }), { message: /^O Home Assistant não criou a lista\. Crie em Configurações/ });
    await st.app.waitLine(/WARNING Nova lista: already_configured/); // 2.176.0 (RE-T36): o motivo dele, só no registro
  });
});

describe("CorrerIA in production (no dev mode)", () => {
  let prod;
  before(async () => {
    prod = new Stack({ dev: false, fakeEnv: { FAKE_FAIL: "call_service" } });
    // turned on before (the WebSocket only answers the ingress here)
    fs.writeFileSync(path.join(prod.dirs.data, "resolvia.json"), JSON.stringify({ prefs: { lists: {}, app: { correria_on: true } } }));
    await prod.start();
  });
  after(() => prod && prod.stop());

  it("answers the other apps (not the ingress) only on its route, with the key; Home Assistant failing is a 502", async () => {
    const j = JSON.parse(fs.readFileSync(path.join(prod.dirs.share, "resolvia", "correria.json"), "utf8"));
    assert.match(j.url, /^http:\/\/[^/]+:\d+$/);
    assert.equal((await fetch(`${prod.appUrl}/`)).status, 403);
    const h = { authorization: `Bearer ${j.chave}` };
    assert.equal((await fetch(`${prod.appUrl}${ROUTE}`, { headers: h })).status, 200);
    assert.equal((await fetch(`${prod.appUrl}${ROUTE}`, { headers: { authorization: "Bearer outra" } })).status, 401);
    const res = await fetch(`${prod.appUrl}${ROUTE}`, { method: "POST", headers: h, body: JSON.stringify({ nome: "criar_tarefa", argumentos: { lista: "Casa", texto: "Teste" } }) });
    assert.equal(res.status, 502);
    assert.match((await res.json()).erro, /^O Home Assistant recusou o pedido\. Tente de novo\.$/); // 2.176.0: a mensagem dele vai para o registro
  });
});
