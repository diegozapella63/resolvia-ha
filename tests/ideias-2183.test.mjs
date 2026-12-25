// 2.183.0 (o dono: "Agora pode fazer todos do resolvia"): as ideias da página que não têm um arquivo de testes só delas:
// repetir todo ano e a cada tantos meses, avisar alguns dias antes, os Apagados, o backup sozinho, Mais detalhes e o Adiar.
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fixa, proxima, primeira, seguinte, rotulo, intervalo, mesDaPrimeira } from "../resolvia/rootfs/app/lib/repete.js";
import { Recurring } from "../resolvia/rootfs/app/lib/recurring.js";
import { Store, normalize } from "../resolvia/rootfs/app/lib/store.js";
import { dueToday, dueText, alertSettings, DueAlert } from "../resolvia/rootfs/app/lib/duealert.js";
import { Guardados, GUARDA, MAX_ITENS } from "../resolvia/rootfs/app/lib/guardados.js";
import { Backups } from "../resolvia/rootfs/app/lib/data.js";
import { hostOf, render, text, click, labels } from "./_lit.mjs";
import { DataMixin } from "../frontend/src/datapanel.js";
import { telaDe } from "./_painel.mjs";
import { tmpDir, fakeLog, local, flushPromises } from "./_helpers.mjs";

const F = { CREATE: 1, DELETE: 2, UPDATE: 4, DUE_DATE: 16 };
const ANO = { tipo: "ano", dia: 10, mes: 1 };
const SEIS = { tipo: "meses", cada: 6, dia: 10, desde: "2027-01" };

describe("Repetir todo ano e a cada tantos meses", () => {
  it("fixa: o que vale, e o que não vale diz o que vale", () => {
    assert.deepEqual(fixa("ano", null, "10", { mes: "1" }), ANO);
    assert.deepEqual(fixa("ano", null, 29, { mes: 2 }), { tipo: "ano", dia: 29, mes: 2 });
    assert.throws(() => fixa("ano", null, 10), /mes: de 1 a 12/);
    assert.throws(() => fixa("ano", null, 31, { mes: 4 }), /dia: de 1 a 30/);
    assert.throws(() => fixa("ano", null, 0, { mes: 4 }), /dia: de 1 a 30/);
    assert.deepEqual(fixa("meses", null, "10", { cada: "6", desde: "2027-01" }), SEIS);
    for (const cada of [1, 121, 2.5]) assert.throws(() => fixa("meses", null, 10, { cada, desde: "2027-01" }), /cada: de 2 a 120 meses/);
    assert.throws(() => fixa("meses", null, 32, { cada: 6, desde: "2027-01" }), /dia: de 1 a 31/);
    for (const desde of [undefined, "2027-13", "2027-01-10"]) assert.throws(() => fixa("meses", null, 10, { cada: 6, desde }), /desde: o mês da primeira vez/);
  });

  it("todo ano: o mesmo dia; o 29 de fevereiro cai no 28 nos anos sem ele", () => {
    assert.deepEqual(["2026-12-25", "2027-01-09", "2027-01-10"].map((d) => proxima(ANO, d)), ["2027-01-10", "2027-01-10", "2028-01-10"]);
    assert.equal(primeira(ANO, "2027-01-10"), "2027-01-10");
    const bissexto = { tipo: "ano", dia: 29, mes: 2 };
    assert.deepEqual(["2027-01-01", "2027-02-28", "2028-02-29"].map((d) => proxima(bissexto, d)), ["2027-02-28", "2028-02-29", "2029-02-28"]);
  });

  it("a cada seis meses: conta do mês da primeira vez; num mês curto, no último dia", () => {
    assert.deepEqual(["2026-12-25", "2027-01-10", "2027-07-09", "2027-07-10", "2031-03-01"].map((d) => proxima(SEIS, d)), ["2027-01-10", "2027-07-10", "2027-07-10", "2028-01-10", "2031-07-10"]);
    const fim = { tipo: "meses", cada: 3, dia: 31, desde: "2026-11" };
    assert.deepEqual(["2026-11-01", "2026-11-30", "2027-02-28"].map((d) => proxima(fim, d)), ["2026-11-30", "2027-02-28", "2027-05-31"]);
    assert.equal(seguinte(SEIS, "2027-01-10", "2027-08-02"), "2028-01-10", "feita com meses de atraso: a próxima da conta");
    assert.deepEqual([mesDaPrimeira(10, "2026-12-05"), mesDaPrimeira(10, "2026-12-11"), mesDaPrimeira(31, "2027-02-01")], ["2026-12", "2027-01", "2027-02"]);
  });

  it("como se lê, e de quanto em quanto tempo para a CronologIA", () => {
    assert.deepEqual([ANO, SEIS].map(rotulo), ["todo dia 10 de janeiro", "a cada 6 meses, no dia 10"]);
    assert.deepEqual([ANO, SEIS].map(intervalo), [365, 180]);
  });

  it("feita, volta com o próximo dia; trocar o jeito tira o que era do outro; o arquivo guarda tudo", async () => {
    const calls = [];
    const store = { rules: {}, prefs: { app: {}, lists: {} }, save() {}, dueFor: () => null };
    const clock = { t: local(2027, 1, 12, 9).getTime() };
    const states = new Map([["todo.casa", { attributes: { supported_features: F.CREATE | F.UPDATE | F.DELETE | F.DUE_DATE } }]]);
    const rec = new Recurring({ ha: { ready: true, send: async (m) => (calls.push(m), {}) }, store, log: fakeLog(), states, now: () => clock.t });
    rec.items.set("todo.casa", [{ uid: "u1", summary: "Trocar o filtro", status: "needs_action", due: "2027-01-10" }]);
    rec.setRule({ entity_id: "todo.casa", uid: "u1", summary: "Trocar o filtro", ...SEIS });
    const r = Object.values(store.rules)[0];
    assert.deepEqual([r.tipo, r.cada, r.dia, r.desde, r.days], ["meses", 6, 10, "2027-01", null]);
    rec.process("todo.casa", [{ uid: "u1", summary: "Trocar o filtro", status: "completed", due: "2027-01-10" }]);
    assert.equal(r.next_due, "2027-07-10");
    assert.deepEqual(Object.values(normalize({ rules: { [r.id]: r } }, true).rules).map(({ tipo, cada, dia, desde, next_due }) => ({ tipo, cada, dia, desde, next_due })), [{ ...SEIS, next_due: "2027-07-10" }]);
    rec.setRule({ entity_id: "todo.casa", uid: "u1", summary: "Trocar o filtro", ...ANO });
    assert.deepEqual([r.tipo, r.mes, "cada" in r, "desde" in r], ["ano", 1, false, false]);
    rec.setRule({ entity_id: "todo.casa", uid: "u1", summary: "Trocar o filtro", days: 3 });
    assert.deepEqual([r.days, "tipo" in r, "mes" in r, "dia" in r], [3, false, false, false]);
    assert.deepEqual(normalize({ rules: { x: { ...r, tipo: "ano", dia: 40, mes: 1 } } }, true).rules, {}, "um arquivo com um dia que não existe");
    await flushPromises();
  });
});

describe("Avisar alguns dias antes", () => {
  const L = (name) => ({ name, features: F.DUE_DATE | 1, prefs: {} });
  const lists = new Map([["todo.casa", L("Casa")]]);
  const it_ = (summary, due) => ({ uid: summary, summary, due, status: "needs_action" });
  const items = new Map([["todo.casa", [it_("Pagar a luz", "2026-11-06"), it_("Comprar presente", "2026-11-07"), it_("Renovar o seguro", "2026-11-09"), it_("Trocar o filtro", "2026-11-04")]]]);
  const AGORA = new Date(2026, 10, 6, 8, 0);

  it("um aviso só: o de hoje, o de daqui a tantos dias (e só esse dia) e os atrasados", () => {
    const d = dueToday(lists, items, AGORA, undefined, 1);
    assert.deepEqual([d.today, d.soon].map((x) => x.map((t) => t.summary)), [["Pagar a luz"], ["Comprar presente"]]);
    assert.deepEqual(dueText(d), { title: "📅 Vence hoje", message: "• Pagar a luz\n\nAmanhã:\n• Comprar presente\nE 1 atrasado." });
    assert.equal(dueText(dueToday(lists, items, AGORA, undefined, 3)).message, "• Pagar a luz\n\nEm 3 dias:\n• Renovar o seguro\nE 1 atrasado.");
    assert.equal(dueToday(lists, items, AGORA).soon.length, 0, "no dia: como sempre");
  });

  it("sem nada para hoje, o título diz quando", () => {
    const soon = [{ summary: "Comprar presente", time: null }];
    assert.deepEqual(dueText({ today: [], late: 0, soon, days: 1 }), { title: "📅 Vence amanhã", message: "• Comprar presente" });
    assert.equal(dueText({ today: [], late: 0, soon: [...soon, ...soon], days: 5 }).title, "📅 Vencem em 5 dias: 2");
  });

  it("a escolha: de 1 a 30 dias; fora disso, no dia; o aviso das 8:00 sai com a véspera mesmo sem nada para hoje", async () => {
    assert.deepEqual([1, 30, 0, 31, undefined].map((n) => alertSettings({ due_alert_days: n }).days), [1, 30, 0, 0, 0]);
    const store = new Store(tmpDir(), fakeLog());
    assert.equal(store.setAppPrefs({ due_alert: true, due_alert_days: 1 }).app.due_alert_days, 1);
    assert.equal(store.setAppPrefs({ due_alert_days: 45 }).app.due_alert_days, undefined);
    assert.throws(() => store.setAppPrefs({ due_alert_days: "1" }), /must be an integer/);
    const notas = [];
    const ha = {
      ready: true,
      send: async (m) => {
        if (m.type === "get_states") return [{ entity_id: "person.ana", attributes: { friendly_name: "Ana", user_id: "u-ana", device_trackers: ["device_tracker.pixel_8"] } }];
        if (m.type === "get_services") return { notify: { mobile_app_pixel_8: {} } };
        if (m.domain === "notify") notas.push(m.service_data);
        return {};
      },
    };
    const sent = {};
    const casa = (due_alert_days) => ({ prefs: { app: { due_alert: true, due_alert_days } }, alertSent: (k) => sent[k] || null, markAlert: (k, d) => (sent[k] = d) });
    const so = new Map([["todo.casa", [it_("Comprar presente", "2026-11-07")]]]);
    const da = (dias) => new DueAlert({ ha, store: casa(dias), lists: () => lists, items: so, log: fakeLog() });
    await da().tick(AGORA);
    assert.equal(notas.length, 0, "só no dia: nada vence hoje");
    delete sent.prazos;
    await da(1).tick(AGORA);
    assert.match(notas[0].title, /Vence amanhã/);
    assert.deepEqual(await da(1).test("u-ana", AGORA), { sent: 1, today: 0, soon: 1 });
  });
});

describe("Apagados dos últimos 30 dias", () => {
  const X = (summary) => ({ item: { summary, description: "", due: null, status: "needs_action" }, tinha: { points: 0 } });
  const ninguem = () => new Set();

  it("guarda o mais novo primeiro, num arquivo só do app; volta do arquivo; faz 30 dias e sai", () => {
    const dir = tmpDir();
    const relogio = { t: local(2026, 11, 2).getTime() };
    const g = new Guardados(dir, fakeLog(), { agora: () => relogio.t });
    g.apagou("todo.casa", "Casa", []);
    assert.equal(fs.existsSync(path.join(dir, "apagados.json")), false, "nada apagado: nenhum arquivo");
    g.apagou("todo.casa", "Casa", [X("Pagar a luz")]);
    relogio.t += 86400000;
    g.apagou("todo.mercado", "Mercado", [X("Pão"), X("Leite")]);
    const outro = new Guardados(dir, fakeLog(), { agora: () => relogio.t });
    assert.deepEqual(outro.fora(ninguem).map((x) => [x.item.summary, x.nome]), [["Pão", "Mercado"], ["Leite", "Mercado"], ["Pagar a luz", "Casa"]]);
    assert.deepEqual(outro.fora((l) => new Set(l === "todo.mercado" ? ["pao"] : [])).map((x) => x.item.summary), ["Leite", "Pagar a luz"], "o que está de novo na lista não aparece");
    relogio.t += GUARDA - 86400000;
    assert.deepEqual(outro.fora(ninguem).map((x) => x.item.summary), ["Pão", "Leite"]);
    outro.limpa();
    assert.equal(JSON.parse(fs.readFileSync(path.join(dir, "apagados.json"), "utf8")).itens.length, 2);
    outro.limpa();
  });

  it("o que voltou sai; a lista que troca de nome no Home Assistant leva os dela; Começar do zero esvazia; há um limite", () => {
    const g = new Guardados(tmpDir(), fakeLog());
    g.apagou("todo.casa", "Casa", [X("Pão"), X("Água")]);
    g.voltou("todo.mercado", "Pão");
    g.voltou("todo.casa", "pao");
    assert.deepEqual(g.itens.map((x) => x.item.summary), ["Água"]);
    g.trocarIds({ "todo.outra": "todo.nova" });
    g.trocarIds({ "todo.casa": "todo.lar" });
    assert.equal(g.itens[0].lista, "todo.lar");
    g.apagou("todo.casa", "Casa", Array.from({ length: MAX_ITENS + 5 }, (_, i) => X(`Item ${i}`)));
    assert.equal(g.itens.length, MAX_ITENS);
    g.zerar();
    g.zerar();
    assert.deepEqual(g.itens, []);
  });

  it("um arquivo estragado ou uma pasta que não grava só vai para o registro", () => {
    const dir = tmpDir();
    fs.writeFileSync(path.join(dir, "apagados.json"), "{estragado");
    const log = fakeLog();
    const avisos = [];
    log.warn = (t) => avisos.push(t);
    const g = new Guardados(dir, log);
    assert.deepEqual(g.itens, []);
    g.arq = path.join(dir, "nao", "existe", "apagados.json");
    g.apagou("todo.casa", "Casa", [X("Pão")]);
    assert.equal(g.itens.length, 1);
    assert.match(avisos[0], /Não consegui ler .*A lista recomeça/);
    assert.match(avisos[1], /Não consegui gravar/);
    fs.writeFileSync(path.join(dir, "apagados.json"), JSON.stringify({ itens: [{ id: 1 }, null, { id: "a", em: 1, lista: "todo.casa", item: { summary: "x" }, tinha: {} }] }));
    assert.equal(new Guardados(dir, log).itens.length, 1, "só os inteiros");
  });

  it("na tela: a lista, o Trazer de volta com tudo o que ele tinha, e o que a lista não aceita", async () => {
    const Tela = hostOf(DataMixin);
    const x = { id: "a1", em: local(2026, 11, 2, 10).getTime(), lista: "todo.casa", nome: "Casa", ...X("Pagar a luz"), tinha: { points: 5, rooms: ["sala"], regra: { days: 7 } } };
    const sem = { ...x, id: "a2", lista: "todo.foi", nome: "Feira" };
    let lista = [x, sem];
    const voltou = [];
    const avisos = [];
    const p = Object.assign(new Tela({ resolvia: { data: { apagados: async () => lista } } }), {
      _openSheet(nome, form) { this._sheet = nome; this._form = form; },
      _setForm(m) { this._form = { ...this._form, ...m }; },
      _list: (id) => (id === "todo.casa" ? { id, name: "Casa", features: F.CREATE } : null),
      _dateTime: () => "02/11/2026 10:00",
      _salvaComeca(qual) { this._setForm({ busy: qual }); return { faltou: [] }; },
      _salvaFim: () => p.falta || null,
      _salvaAqui: () => true,
      _icSalva: () => "",
      _haptic() {},
      _devolve: async (y) => (voltou.push(y), p.falta !== "nao"),
      _showToast: (t) => avisos.push(t),
    });
    await p._openApagados();
    assert.match(text(p._renderApagados()), /Apagados.*Pagar a luz Casa · 02\/11\/2026 10:00 Trazer de volta.*Pagar a luz A lista Feira não está mais aqui · 02\/11\/2026 10:00/);
    assert.equal(labels(p._renderApagados()).filter((l) => l === "Trazer de volta").length, 1);
    lista = [];
    await p._trazDeVolta(p._form.list[0]);
    assert.deepEqual([voltou[0].l.id, voltou[0].tinha.room, voltou[0].tinha.regra], ["todo.casa", "sala", { days: 7 }]);
    assert.deepEqual(avisos, ["De volta em Casa"]);
    assert.match(text(p._renderApagados()), /Nada apagado nos últimos 30 dias\./);
    p.falta = { oque: "os pontos", porque: "Sem conexão." };
    await p._trazDeVolta(p._form.list[0] || { ...x });
    assert.match(avisos[1], /“Pagar a luz” voltou, mas faltou salvar os pontos\./);
    p._devolve = async () => false;
    await p._trazDeVolta({ ...x });
    assert.equal(avisos[2], "Sem conexão.");
    p._setForm({ busy: "a1" });
    await p._trazDeVolta({ ...x });
    assert.equal(avisos.length, 3, "um de cada vez");
    p.hass.resolvia.data.apagados = async () => { throw new Error("caiu"); };
    await p._openApagados();
    assert.match(text(p._renderApagados()), /O ResolvIA não respondeu\. Tentar de novo$/); // 2.185.1: dizia «O undefined não respondeu.»
  });
});

describe("Criar backup sozinho", () => {
  it("falta quando não há nenhum dos últimos 7 dias, e nunca numa pasta que não grava", (t) => {
    t.mock.timers.enable({ apis: ["Date"], now: local(2026, 11, 2, 9) });
    const share = tmpDir("resolvia-share-");
    const b = new Backups({ dir: share });
    assert.equal(b.falta(), true);
    const f = path.join(share, "resolvia-2026-11-02-0900.zip");
    fs.writeFileSync(f, "x");
    const quando = local(2026, 11, 2, 9).getTime();
    fs.utimesSync(f, quando / 1000, quando / 1000);
    assert.equal(b.falta(quando + 6 * 86400000), false);
    assert.equal(b.falta(quando + 8 * 86400000), true);
    assert.equal(new Backups({ dir: path.join(f, "nada") }).falta(), false);
  });
});

describe("A janela do item e o Agora", () => {
  const LISTAS = () => ({
    "todo.casa": { nome: "Casa", itens: [{ summary: "Pagar a luz", due: "2026-11-01" }, { summary: "Levar o carro", due: "2026-11-02T08:00:00" }] },
    "todo.mercado": { nome: "Mercado", itens: [] },
  });
  const comTela = (mais = [], app = {}) => {
    const p = telaDe(LISTAS(), { app: { repeat_on: true, ...app }, mais: ["_notesOn", "_renderItemSheet", "_renderDetalhes", "_detalhesDiz", "_alternaDetalhes", "_setRepModo", "_setRepData", "_repDate", "_renderAdiarSheet", "_toggleCal", "_renderCal", ...mais] });
    return Object.assign(p, { _canImport: () => false, _oQueFalta: () => null, _timeBox: () => null, _haptic() {}, _openSheet: (n, f) => { p._sheet = n; p._form = f; } });
  };
  const titulos = (h) => [...h.matchAll(/class="flabel"[^>]*>(?:<svg[^>]*><\/svg>)?([^<]+)</g)].map((m) => m[1].trim());

  it("o Novo item: Item, Lista e Prazo; o resto em Mais detalhes, que o aparelho lembra e que fechado diz o que há", () => {
    const p = comTela();
    p._openAdd("todo.casa");
    let h = render(p._renderItemSheet()).html;
    const [fora, dentro] = h.split("det-campos");
    assert.deepEqual(titulos(fora), ["Item", "Lista", "Prazo"]);
    assert.ok(titulos(dentro).includes("Repete") && titulos(dentro).includes("Observações"), titulos(dentro).join(", "));
    assert.match(h, /det-linha"[^>]*aria-expanded="?false/);
    p._setForm({ rmodo: "ano", rdia: 10, rmes: 1, description: "ver o boleto", points: 1 });
    assert.match(text(p._renderItemSheet()), /Mais detalhes · Repete todo dia 10 de janeiro/);
    const linha = { getAttribute: () => "false", setAttribute(k, v) { this[k] = v; }, nextElementSibling: { hidden: true } };
    p._alternaDetalhes(linha);
    assert.deepEqual([linha["aria-expanded"], linha.nextElementSibling.hidden], ["true", false]);
    h = render(p._renderItemSheet()).html;
    assert.match(h, /det-linha"[^>]*aria-expanded="?true/);
    p._alternaDetalhes({ ...linha, getAttribute: () => "true" });
    p.edita("todo.casa", "Pagar a luz");
    assert.doesNotMatch(render(p._renderItemSheet()).html, /det-linha/, "no Editar, os campos como sempre");
    assert.equal(p._renderDetalhes({}, []), p._renderDetalhes({}, []), "sem campos, sem a linha");
  });

  it("Repete: Todo ano e De meses em meses partem do prazo escolhido; mudou de quantos em quantos, conta de novo", () => {
    const p = comTela();
    p._openAdd("todo.casa");
    p._setForm({ date: "2027-01-10" });
    p._setRepModo("ano", 127);
    assert.deepEqual(p._repSpec(p._form), ANO);
    p._setRepData({ rmes: 2 }, 127);
    p._setRepData({ rdia: 31 }, 127);
    assert.deepEqual(p._repSpec(p._form), { tipo: "ano", dia: 29, mes: 2 });
    assert.match(text(p._renderItemSheet()), /Nos anos sem 29 de fevereiro, no dia 28\./);
    p._setRepData({ rdia: 10 }, 127);
    p._setRepModo("meses", 127);
    assert.deepEqual(p._repSpec(p._form), SEIS);
    p._setRepData({ rcada: 1 }, 127);
    assert.deepEqual(p._repSpec(p._form), { tipo: "mes", dia: 10 }, "de um em um é todo mês");
    p._setRepData({ rcada: 0 }, 127);
    assert.equal(p._repSpec(p._form), null, "o campo vazio não repete");
    // uma regra que já existe: outro prazo à mão não muda a conta; outro número de meses conta do prazo de agora
    p._form = { ...p._form, date: "2027-02-20", dateAuto: false, ...p._repForm(SEIS) };
    assert.deepEqual(p._repSpec(p._form), SEIS);
    p._setRepData({ rcada: 4 }, 127);
    assert.deepEqual(p._repSpec(p._form), { ...SEIS, cada: 4, desde: "2027-02" });
    assert.deepEqual([ANO, SEIS, { ...SEIS, uteis: true }].map((r) => p._ruleSpec({ id: "r1", summary: "x", days: null, ...r })), [ANO, SEIS, { ...SEIS, uteis: true }]);
  });

  it("sem prazo, a primeira vez é a próxima que o dia chega, já no Prazo", (t) => {
    t.mock.timers.enable({ apis: ["Date"], now: local(2026, 11, 12, 9) });
    const p = comTela();
    p._openAdd("todo.casa");
    p._setRepModo("meses", 127);
    assert.deepEqual([p._form.date, p._form.dateAuto, p._repSpec(p._form).desde], ["2026-11-12", true, "2026-11"]);
    p._setRepData({ rdia: 5 }, 127);
    assert.deepEqual([p._form.date, p._repSpec(p._form).desde], ["2026-12-05", "2026-12"]);
  });

  it("Adiar: só nos Atrasados, o prazo muda na hora com o horário de antes, e o Desfazer devolve", async () => {
    const p = comTela();
    const l = p._list("todo.casa");
    const it0 = p.item("todo.casa", "Levar o carro");
    assert.doesNotMatch(text(p._renderItem(l, it0, {})), /Adiar/);
    const linha = p._renderItem(l, it0, { adiar: true });
    click(linha, "Adiar");
    assert.equal(p._sheet, "adiar");
    const nomes = labels(p._renderAdiarSheet());
    assert.ok(nomes.includes("Amanhã") && nomes.includes("Outra data") && !nomes.includes("Hoje"), nomes.join(", "));
    await p._adia("2026-11-09");
    assert.deepEqual(p.pedidos.at(-1), ["update_item", { item: "todo.casa-1", due_datetime: "2026-11-09 08:00:00" }]);
    assert.equal(p.item("todo.casa", "Levar o carro").due, "2026-11-09T08:00:00");
    assert.match(p.toasts.at(-1), /^Adiado para /);
    await p.undos.at(-1).run();
    assert.deepEqual(p.pedidos.at(-1), ["update_item", { item: "todo.casa-1", due_datetime: "2026-11-02 08:00:00" }]);
    assert.equal(p.item("todo.casa", "Levar o carro").due, "2026-11-02T08:00:00");
  });

  it("Adiar: a tarefa da CronologIA, a lista que não muda e o prazo desligado ficam sem o botão; a que saiu diz", async () => {
    const p = comTela();
    const l = p._list("todo.casa");
    const it0 = p.item("todo.casa", "Pagar a luz");
    assert.equal(p._podeAdiar(l, it0), true);
    assert.equal(p._podeAdiar({ ...l, features: 127 & ~F.UPDATE }, it0), false);
    const m = p._mirrored;
    p._mirrored = () => true;
    assert.equal(p._podeAdiar(l, it0), false);
    p._mirrored = m;
    p._openAdiar(l, it0);
    p.recusa = (tipo) => (tipo === "update_item" ? new Error("não quis") : null);
    await p._adia("2026-11-09");
    assert.equal(p.item("todo.casa", "Pagar a luz").due, "2026-11-01", "não foi: o de antes");
    p._openAdiar(l, { uid: "sumiu", summary: "Sumiu" });
    const antes = p.pedidos.length;
    await p._adia("2026-11-09");
    assert.equal(p.pedidos.length, antes);
    assert.equal(p.toasts.at(-1), "Esse item não está mais na lista.");
  });
});
