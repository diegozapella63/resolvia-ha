// 2.184.0 (RE-R03; o dono: "Agora pode fazer todos do resolvia"): sem conexão, o que foi anotado ou marcado fica guardado no
// aparelho (fila.js) e vai uma vez só quando ela volta. Com as funções de verdade da tela e um servidor de mentira. Tarefas
// inventadas.
import { describe, it, beforeEach, afterEach, after } from "node:test";
import assert from "node:assert/strict";
import { Host, text, click, fire } from "./_lit.mjs"; // antes da tela: o Lit pede um HTMLElement
import { UmaVez } from "../resolvia/rootfs/app/lib/uma-vez.js";
import { SEM_CONEXAO, SEM_RESPOSTA, keyOf, numero } from "../frontend/src/util.js";
import { FilaMixin } from "../frontend/src/fila.js";
import { painel } from "./_painel.mjs";

const CASA = "todo.casa";
const ALEXA = "todo.alexa";
const FILA = "resolvia-fila";
const semRede = () => Object.assign(new Error(SEM_CONEXAO), { code: "disconnected" });
const semResposta = () => Object.assign(new Error(SEM_RESPOSTA), { code: "timeout" });

/** O localStorage do aparelho; null: um que não guarda (a aba anônima). */
let disco;
const guarda = Object.getOwnPropertyDescriptor(globalThis, "localStorage");
const poeDisco = (d) => {
  disco = d;
  Object.defineProperty(globalThis, "localStorage", { configurable: true, value: d && { getItem: (k) => (d.has(k) ? d.get(k) : null), setItem: (k, v) => d.set(k, String(v)) } });
};
const naFila = () => JSON.parse(disco.get(FILA) || "[]");
after(() => (guarda ? Object.defineProperty(globalThis, "localStorage", guarda) : delete globalThis.localStorage));

const abertos = [];
const erro = console.error;
beforeEach(() => {
  poeDisco(new Map());
  console.error = () => {}; // cada pedido que o teste derruba
});
afterEach(() => {
  console.error = erro;
  for (const p of abertos.splice(0)) {
    clearTimeout(p._filaT);
    clearTimeout(p._perguntaT);
    for (const t of p._recent.values()) clearTimeout(t);
  }
});

/** A casa de mentira: as listas, os pontos e o que cada pedido faz. */
class Casa {
  constructor() {
    this.itens = { [CASA]: [{ uid: "u1", summary: "Regar as plantas", status: "needs_action" }, { uid: "u2", summary: "Levar o lixo", status: "needs_action", due: "2026-12-21" }], [ALEXA]: [] };
    this.pontos = {};
    this.quem = "Ana"; // de quem são os pontos; "": a tela pergunta
    this.pedidos = new UmaVez();
    this.n = 0;
  }
  ws(m) {
    if (m.type === "todo/item/list") return { items: structuredClone(this.itens[m.entity_id] || []) };
    if (m.type === "resolvia/points/get") return { on: true, points: { [CASA]: { "regar as plantas": 5 } }, placar: { ativo: true, participantes: ["Ana", "Beto"] }, espelho: {} };
    if (m.type === "resolvia/points/done") {
      const quem = m.quem || this.quem;
      if (!m.done) return (delete this.pontos[m.uid], { points: 0 });
      if (!quem) return { ask: true, points: 5, participantes: ["Ana", "Beto"] };
      this.pontos[m.uid] = quem;
      return { points: 5, who: quem, key: "k", participantes: ["Ana", "Beto", "Carla"] };
    }
    return {};
  }
  servico(s, d, alvo, mais = {}) {
    const itens = this.itens[alvo.entity_id];
    if (s === "add_item") return this.pedidos.faz(mais.pedido, () => itens.push({ uid: `n${++this.n}`, summary: d.item, status: "needs_action", ...(d.due_date ? { due: d.due_date } : {}) }));
    if (s === "update_item") Object.assign(itens.find((i) => keyOf(i) === d.item), { status: d.status });
    return null;
  }
}

/** Um celular da casa. p.rede = false: a conexão caiu, e a tela sabe. */
function celular(casa = new Casa(), quem = "Ana") {
  const p = painel();
  abertos.push(p);
  const states = {};
  for (const id of [CASA, ALEXA]) states[id] = { entity_id: id, state: "1", attributes: { friendly_name: id === CASA ? "Casa" : "Mercado", supported_features: 127 } };
  p.poeHass = (mais = {}) =>
    (p.hass = { states, user: { name: quem, is_admin: true }, connected: true, ha: true, resolvia: {}, callWS: async (m) => casa.ws(m), callService: async (dom, s, d, alvo, mais) => casa.servico(s, d, alvo, mais), ...mais });
  p.poeHass();
  Object.assign(p, { _prefs: { lists: {}, app: { points_on: true } }, _pts: casa.ws({ type: "resolvia/points/get" }), casa });
  Object.defineProperty(p, "rede", { set: (v) => p.poeHass({ connected: v }) });
  p.chega = () => Object.keys(casa.itens).forEach((id) => p._setItems(id, structuredClone(casa.itens[id])));
  p.chega();
  p.cartao = (lista) => text(p._renderFila(lista));
  p.anota = async (summary, campos = {}, outro = false) => {
    p._openAdd(campos.lista || CASA);
    p._setForm({ summary, ...campos });
    await p._saveItem(outro);
  };
  p.marca = (nome) => p._toggle(p._list(CASA), p._items.get(CASA).find((i) => i.summary === nome));
  p.manda = async () => {
    clearTimeout(p._filaT);
    await p._mandaFila();
    p.chega();
  };
  return p;
}
const nomes = (casa, id = CASA) => casa.itens[id].map((i) => i.summary);
const mandou = (p, tipo) => p.pedidos.filter(([t]) => t === tipo).length;

describe("o mesmo pedido mandado de novo vale uma vez (lib/uma-vez.js)", () => {
  it("pelo número: uma vez, com a mesma resposta; sem número, ou com um que não serve, sempre", async () => {
    const u = new UmaVez(2);
    let n = 0;
    const fn = () => ++n;
    const a = numero();
    assert.match(a, /^[a-f0-9]{20}$/);
    assert.deepEqual([await u.faz(a, fn), await u.faz(a, fn), n], [1, 1, 1]);
    for (const x of [undefined, "", "curto", { a }, "X".repeat(20)]) await u.faz(x, fn);
    assert.equal(n, 6);
    await u.faz(numero(), fn);
    await u.faz(numero(), fn);
    assert.equal(u.feitos.size, 2, "guarda só os últimos");
  });

  it("o que não deu certo sai da conta: o de novo tenta de verdade", async () => {
    const u = new UmaVez();
    const a = numero();
    await assert.rejects(u.faz(a, () => Promise.reject(semResposta())), /não respondeu/);
    assert.equal(await u.faz(a, () => "foi"), "foi");
  });
});

describe("o item novo, sem conexão", () => {
  it("fica guardado com tudo, a janela fecha e o cartão mostra; de volta, entra uma vez só, com tudo", async () => {
    const p = celular();
    p.rede = false;
    await p.anota("Comprar gás", { date: "2026-12-30", points: 10, description: "O de 13 kg", ext: "Entrega", rmodo: "depois", repeat: 30 });
    assert.equal(p._sheet, null);
    assert.deepEqual(p.toasts, ["Vai quando a conexão voltar"]);
    assert.deepEqual(p.pedidos, [], "nada é tentado: a tela sabe que não há conexão");
    assert.match(p.cartao(), /^Vai quando a conexão voltar 1 Comprar gás Casa Novo /);
    assert.match(p.cartao(CASA), /^Vai quando a conexão voltar 1 Comprar gás Novo /, "na lista dela, sem o nome da lista");
    assert.equal(p.cartao(ALEXA), "");
    assert.equal(p._agoraAtencao() > 0 && p._filaParados(), 0, "esperar a conexão não pede nada da pessoa");
    p.rede = true;
    await p.manda();
    assert.deepEqual(nomes(p.casa), ["Regar as plantas", "Levar o lixo", "Comprar gás"]);
    assert.equal(p.casa.itens[CASA][2].due, "2026-12-30");
    assert.deepEqual(p.pedidos.map(([t]) => t).filter((t) => /set$|add_item/.test(t)), ["add_item", "resolvia/recurring/set", "resolvia/points/set", "resolvia/external/set"]);
    assert.equal(p.toasts.at(-1), "Adicionado em Casa");
    assert.deepEqual([naFila(), p.cartao()], [[], ""]);
    await p.manda();
    assert.equal(mandou(p, "add_item"), 1);
  });

  it("os cômodos, os equipamentos e os anexos vão junto", async () => {
    const p = celular();
    Object.assign(p, { _rooms: { on: true, encontrado: true, comodos: [{ id: "sala", nome: "Sala" }], itens: [{ id: "tv", nome: "TV", comodo: "sala" }], map: {}, equips: {} } });
    Object.assign(p, { _roomsOn: () => true, _equipsOn: () => true, _formRooms: () => ["sala"] });
    p.rede = false;
    await p.anota("Limpar a tela", { equips: ["tv"], photos: ["a".repeat(32) + ".jpg"], passos: [{ t: " Tirar  o pó " }, { t: "" }] });
    assert.deepEqual(naFila()[0].dados, { points: 0, room: "sala", rooms: ["sala"], equips: ["tv"], ext: null, photos: ["a".repeat(32) + ".jpg"], passos: [{ t: "Tirar o pó", f: false }] });
    p.rede = true;
    await p.manda();
    for (const t of ["resolvia/rooms/set", "resolvia/equips/set", "resolvia/photos/set", "resolvia/passos/set"]) assert.equal(mandou(p, t), 1, t);
  });

  it("Adicionar e abrir outro: a janela limpa, na mesma lista", async () => {
    const p = celular();
    p.rede = false;
    await p.anota("Pão", { lista: ALEXA }, true);
    assert.deepEqual([p._sheet, p._form.summary, p._form.target], ["item", "", ALEXA]);
    assert.deepEqual(p.toasts, ["Vai quando a conexão voltar. Pode adicionar o próximo."]);
    p._setForm({ summary: "Leite" });
    await p._saveItem();
    assert.deepEqual(naFila().map((e) => e.nome), ["Pão", "Leite"]);
    p.rede = true;
    await p.manda();
    assert.deepEqual(nomes(p.casa, ALEXA), ["Pão", "Leite"]);
    assert.equal(p.toasts.at(-1), "2 itens enviados");
  });

  it("a conexão caiu no meio: a resposta que se perdeu não põe em dobro", async () => {
    const p = celular();
    p.recusa = (t) => (t === "add_item" ? "perdeu" : null);
    await p.anota("Trocar a lâmpada");
    assert.deepEqual([p._sheet, p.toasts], [null, ["Vai quando a conexão voltar"]]);
    assert.deepEqual(nomes(p.casa).filter((x) => x === "Trocar a lâmpada").length, 1, "tinha entrado");
    p.recusa = null;
    await p.manda();
    assert.equal(nomes(p.casa).filter((x) => x === "Trocar a lâmpada").length, 1);
    assert.equal(p.toasts.at(-1), "Adicionado em Casa");
  });

  it("outra pessoa apagou o que tinha entrado: o número do pedido também não deixa voltar", async () => {
    const p = celular();
    p.recusa = (t) => (t === "add_item" ? "perdeu" : null);
    await p.anota("Trocar a lâmpada");
    p.casa.itens[CASA].pop();
    p.recusa = null;
    await p.manda();
    assert.ok(!nomes(p.casa).includes("Trocar a lâmpada"));
  });

  it("entrou, e caiu antes do resto: a próxima vez manda só o que faltou", async () => {
    const p = celular();
    p.rede = false;
    await p.anota("Comprar gás", { points: 10, ext: "Entrega" });
    p.rede = true;
    p.recusa = (t) => (t === "resolvia/points/set" ? semRede() : null);
    await p.manda();
    assert.equal(naFila()[0].posto, true);
    assert.equal(p.cartao(), "", "o item já está na lista");
    p.recusa = null;
    p.pedidos.length = 0;
    await p.manda();
    assert.deepEqual([mandou(p, "add_item"), mandou(p, "resolvia/points/set"), naFila()], [0, 1, []]);
  });

  it("o resto foi recusado: o aviso diz o que faltou, e o item não vai de novo", async () => {
    const p = celular();
    p.rede = false;
    await p.anota("Comprar gás", { points: 10 });
    p.rede = true;
    p.recusa = (t) => (t === "resolvia/points/set" ? new Error("Hoje não.") : null);
    await p.manda();
    assert.equal(p.toasts.at(-1), "“Comprar gás” foi adicionado. Faltou salvar os pontos. Hoje não.");
    assert.deepEqual(naFila(), []);
  });

  it("recusado: fica no cartão com o motivo, conta no número do Agora, e o Tentar de novo manda", async () => {
    const p = celular();
    p.rede = false;
    await p.anota("Comprar gás");
    const antes = p._agoraAtencao();
    p.rede = true;
    p.recusa = (t) => (t === "add_item" ? new Error("A lista está cheia.") : null);
    await p.manda();
    assert.equal(p.toasts.at(-1), "Não deu para mandar “Comprar gás”. A lista está cheia.");
    assert.match(p.cartao(), /^Não deu para mandar 1 Comprar gás A lista está cheia\. Casa Novo .*Tentar de novo/);
    assert.equal(p._filaParados(), 1);
    assert.ok(p._agoraAtencao() >= 1 && antes >= 0);
    await p.manda();
    assert.equal(mandou(p, "add_item"), 1, "não insiste sozinho");
    p.recusa = null;
    click(p._renderFila(), "Tentar de novo");
    await p.manda();
    assert.ok(nomes(p.casa).includes("Comprar gás"));
    // dois recusados: um aviso só
    p.rede = false;
    await p.anota("Pão");
    await p.anota("Leite");
    p.rede = true;
    p.recusa = (t) => (t === "add_item" ? new Error("A lista está cheia.") : null);
    await p.manda();
    assert.equal(p.toasts.at(-1), "Não deu para mandar 2 itens. O motivo está no Agora.");
  });

  it("o X tira, com o Desfazer; o toque abre a janela com tudo, e o que foi mudado vai no lugar", async () => {
    const p = celular();
    p.rede = false;
    await p.anota("Comprar gás", { date: "2026-12-30", time: null, points: 10, rmodo: "ano", rdia: 30, rmes: 12 });
    click(p._renderFila(), "Apagar Comprar gás");
    assert.deepEqual([naFila(), p.toasts.at(-1)], [[], "Item apagado"]);
    p.undos.at(-1).run();
    assert.equal(naFila().length, 1);
    fire(p._renderFila(), "Comprar gás");
    assert.deepEqual([p._sheet, p._form.summary, p._form.date, p._form.points, p._form.rmodo, p._form.rmes], ["item", "Comprar gás", "2026-12-30", 10, "ano", 12]);
    p.rede = true;
    await p.manda();
    assert.equal(mandou(p, "add_item"), 0, "o que está aberto na janela não vai");
    p._setForm({ summary: "Comprar gás e água" });
    await p._saveItem();
    assert.deepEqual([nomes(p.casa).slice(2), naFila()], [["Comprar gás e água"], []]);
    // mudado sem conexão: um só, o novo
    p.rede = false;
    await p.anota("Pão");
    fire(p._renderFila(), "Pão");
    p._setForm({ summary: "Pão francês" });
    await p._saveItem();
    assert.deepEqual(naFila().map((e) => e.nome), ["Pão francês"]);
  });

  it("o aparelho que não guarda, a foto que ainda ia e a janela de outro app: como antes, a janela fica com o motivo", async () => {
    const p = celular();
    p.rede = false;
    poeDisco(null);
    await p.anota("Comprar gás");
    assert.deepEqual([p._sheet, p.aviso, p.toasts], ["item", SEM_CONEXAO, []]);
    poeDisco(new Map());
    p._setForm({ photosBusy: 1 });
    await p._saveItem();
    assert.deepEqual([p._sheet, p.aviso, naFila()], ["item", SEM_CONEXAO, []]);
    p._setForm({ photosBusy: 0 });
    p._janela = { app: "correria" };
    p.recusa = () => semRede();
    await p._saveItem();
    assert.deepEqual([p._sheet, p.aviso, naFila(), p.cartao(), p._filaParados()], ["item", SEM_CONEXAO, [], "", 0]);
  });
});

describe("marcar, sem conexão", () => {
  it("fica marcado por cima do que o servidor manda; de volta, vai uma vez, com os pontos", async () => {
    const p = celular();
    p.rede = false;
    await p.marca("Regar as plantas");
    assert.deepEqual([p.toasts.at(-1), p.undos.at(-1).label], ["Vai quando a conexão voltar", "Desfazer"]);
    assert.match(p.cartao(), /^Vai quando a conexão voltar 1 Regar as plantas Casa Concluído$/);
    p.chega();
    assert.equal(p._items.get(CASA)[0].status, "completed");
    p.rede = true;
    await p.manda();
    assert.equal(p.casa.itens[CASA][0].status, "completed");
    assert.deepEqual([p.casa.pontos, p.toasts.at(-1), naFila()], [{ u1: "Ana" }, "Concluído por Ana · +5", []]);
    assert.equal(mandou(p, "update_item"), 1);
    // sem pontos
    p.rede = false;
    await p.marca("Levar o lixo");
    p.rede = true;
    await p.manda();
    assert.equal(p.toasts.at(-1), "Concluído: Levar o lixo");
  });

  it("a conexão cai no toque: guarda em vez de voltar atrás; a resposta perdida ainda dá os pontos", async () => {
    const p = celular();
    p.recusa = (t) => (t === "update_item" ? semRede() : null);
    await p.marca("Regar as plantas");
    assert.equal(naFila().length, 1);
    assert.equal(p._items.get(CASA)[0].status, "completed");
    p.recusa = (t) => (t === "update_item" ? "perdeu" : null);
    await p.marca("Levar o lixo");
    assert.deepEqual(naFila().map((e) => e.tentou), [false, true]);
    p.recusa = null;
    await p.manda();
    assert.deepEqual(p.casa.itens[CASA].map((i) => i.status), ["completed", "completed"]);
    assert.equal(p.toasts.at(-1), "2 itens enviados");
    // caiu depois de mandar o da fila: a próxima vez dá os pontos, sem mandar a marca de novo
    p.rede = false;
    p.casa.itens[CASA][0].status = "needs_action";
    p.casa.pontos = {};
    p.chega();
    await p.marca("Regar as plantas");
    p.rede = true;
    p.recusa = (t) => (t === "update_item" ? "perdeu" : null);
    await p.manda();
    assert.deepEqual([p.casa.itens[CASA][0].status, p.casa.pontos, naFila()[0].tentou], ["completed", {}, true]);
    p.recusa = null;
    p.pedidos.length = 0;
    await p.manda();
    assert.deepEqual([mandou(p, "update_item"), p.casa.pontos, naFila()], [0, { u1: "Ana" }, []]);
  });

  it("o Desfazer e o desmarcar tiram da fila; o que já foi é desmarcado como sempre", async () => {
    const p = celular();
    p.rede = false;
    await p.marca("Regar as plantas");
    p.undos.at(-1).run();
    assert.deepEqual([naFila(), p._items.get(CASA)[0].status], [[], "needs_action"]);
    await p.marca("Regar as plantas");
    await p.marca("Regar as plantas");
    assert.deepEqual([naFila(), p._items.get(CASA)[0].status], [[], "needs_action"]);
    await p.marca("Regar as plantas");
    const desfazer = p.undos.at(-1);
    p.rede = true;
    await p.manda();
    await desfazer.run();
    assert.deepEqual([p.casa.itens[CASA][0].status, p.casa.pontos], ["needs_action", {}]);
    // o X da linha
    p.rede = false;
    await p.marca("Levar o lixo");
    click(p._renderFila(), "Não mandar Levar o lixo");
    assert.deepEqual([naFila(), p._items.get(CASA)[1].status], [[], "needs_action"]);
  });

  it("reabrir sem conexão também espera, e tira os pontos", async () => {
    const p = celular();
    p.casa.itens[CASA][0].status = "completed";
    p.casa.pontos = { u1: "Ana" };
    p.chega();
    p.rede = false;
    await p.marca("Regar as plantas");
    assert.match(p.cartao(), /Regar as plantas Casa Pendente$/);
    assert.equal(p.toasts.at(-1), "Vai quando a conexão voltar");
    p.rede = true;
    await p.manda();
    assert.deepEqual([p.casa.itens[CASA][0].status, p.casa.pontos, p.toasts.at(-1)], ["needs_action", {}, "Pendente: Regar as plantas"]);
  });

  it("outra pessoa fez antes, apagou, ou o que repete já voltou com outro prazo: nada é mandado", async () => {
    for (const mexe of [(c) => (c.itens[CASA][1].status = "completed"), (c) => c.itens[CASA].pop(), (c) => (c.itens[CASA][1].due = "2026-12-28")]) {
      poeDisco(new Map());
      const p = celular();
      p._rules = [{ entity_id: CASA, uid: "u2", summary: "Levar o lixo", tipo: "semana", dias: [1] }];
      p.rede = false;
      await p.marca("Levar o lixo");
      assert.equal(naFila()[0].volta, true);
      mexe(p.casa);
      p.chega();
      p.rede = true;
      await p.manda();
      assert.deepEqual([mandou(p, "update_item"), naFila(), p.casa.pontos], [0, [], {}]);
    }
  });

  it("recusado: a marca volta atrás, com o motivo; um toque novo toma o lugar", async () => {
    const p = celular();
    p.rede = false;
    await p.marca("Regar as plantas");
    p.rede = true;
    p.recusa = (t) => (t === "update_item" ? new Error("A Alexa recusou.") : null);
    await p.manda();
    await new Promise((r) => setImmediate(r));
    assert.equal(p._items.get(CASA)[0].status, "needs_action");
    assert.match(p.cartao(), /^Não deu para mandar 1 Regar as plantas A Alexa recusou\./);
    p._filaDeNovo();
    assert.equal(p._items.get(CASA)[0].status, "completed", "o Tentar de novo marca outra vez");
    await p.manda();
    p.recusa = null;
    await new Promise((r) => setImmediate(r));
    await p.marca("Regar as plantas");
    assert.deepEqual([naFila(), p.casa.itens[CASA][0].status], [[], "completed"]);
    // a lista que não responde
    p.rede = false;
    await p.marca("Levar o lixo");
    p.rede = true;
    p.recusa = (t) => (t === "todo/item/list" ? new Error("A integração caiu.") : null);
    await p.manda();
    assert.equal(naFila()[0].erro, "A integração caiu.");
    p.recusa = (t) => (t === "todo/item/list" ? semResposta() : null);
    p._filaDeNovo();
    await p.manda();
    assert.equal(naFila()[0].erro, "", "sem resposta, tenta depois");
  });

  it("quem não está no placar: a pergunta «Quem fez?» vem depois, nunca por cima de uma janela", async () => {
    const p = celular();
    p.casa.quem = "";
    p.rede = false;
    await p.marca("Regar as plantas");
    p.rede = true;
    p._sheet = "more";
    await p.manda();
    assert.equal(p._sheet, "more");
    p._sheet = null;
    p._perguntaFila();
    await new Promise((r) => setTimeout(r, 5));
    assert.equal(p._sheet, "who");
    p._form.run("Beto");
    await new Promise((r) => setTimeout(r, 5));
    assert.deepEqual([p.casa.pontos, p.toasts.at(-1)], [{ u1: "Beto" }, "Concluído por Beto · +5"]);
  });

  it("os pontos que não foram: sem rede, ficam para depois; recusados, o aviso diz", async () => {
    const p = celular();
    p.rede = false;
    await p.marca("Regar as plantas");
    p.rede = true;
    p.recusa = (t) => (t === "resolvia/points/done" ? semRede() : null);
    await p.manda();
    assert.equal(naFila()[0].posto, true);
    p.recusa = (t) => (t === "resolvia/points/done" ? new Error("O placar fechou.") : null);
    await p.manda();
    assert.equal(p.toasts.at(-1), "Concluído: Regar as plantas. Os pontos não foram. O placar fechou.");
    assert.deepEqual(naFila(), []);
  });
});

describe("quem manda, e quando", () => {
  it("a lista que não aparece: espera, e só depois de muitas vezes diz", async () => {
    const p = celular();
    p.rede = false;
    await p.anota("Comprar gás");
    p.rede = true;
    delete p.hass.states[CASA];
    await p.manda();
    assert.deepEqual([naFila()[0].vezes, naFila()[0].erro], [1, undefined]);
    for (let i = 0; i < 19; i++) await p.manda();
    assert.equal(naFila()[0].erro, "A lista não existe mais.");
    assert.match(p.cartao(), /Casa Novo/, "com o nome que ela tinha");
    // indisponível, e a que não aceita mais itens
    const q = celular(new Casa(), "Beto");
    q.rede = false;
    await q.anota("Pão", { lista: ALEXA });
    q.rede = true;
    q.hass.states[ALEXA].state = "unavailable";
    q._mudaNaFila(q._aFila()[0].id, { vezes: 19 });
    await q.manda();
    assert.equal(q._aFila()[0].erro, "A lista não está disponível agora.");
    q.hass.states[ALEXA].state = "1";
    q.hass.states[ALEXA].attributes.supported_features = 4;
    q._filaDeNovo();
    await q.manda();
    assert.equal(q._aFila()[0].erro, "Esta lista não aceita itens novos.");
    // os itens da lista ainda chegando: espera, sem contar
    q.hass.states[ALEXA].attributes.supported_features = 127;
    q._filaDeNovo();
    q._items = new Map();
    clearTimeout(q._filaT);
    await q._mandaFila();
    assert.deepEqual([q._aFila()[0].vezes, q._aFila()[0].erro], [0, ""]);
  });

  it("cai de novo no meio: o resto espera; sem conexão, nem tenta", async () => {
    const p = celular();
    p.rede = false;
    await p.anota("Pão");
    await p.anota("Leite");
    await p.manda();
    assert.equal(mandou(p, "add_item"), 0);
    p.rede = true;
    p.recusa = (t) => (t === "add_item" ? semRede() : null);
    await p.manda();
    assert.deepEqual([mandou(p, "add_item"), naFila().length], [1, 2]);
    assert.ok(p._filaT, "e tenta de novo daqui a pouco");
  });

  it("duas telas do aparelho: uma só manda; a que parou no meio perde a vez", async () => {
    const casa = new Casa();
    const [p, q] = [celular(casa), celular(casa)];
    p.rede = false;
    await p.anota("Comprar gás");
    p.rede = true;
    await Promise.all([p.manda(), q.manda()]);
    assert.equal(nomes(casa).filter((x) => x === "Comprar gás").length, 1);
    assert.equal(mandou(p, "add_item") + mandou(q, "add_item"), 1);
    p.rede = false;
    await p.anota("Pão");
    p.rede = true;
    disco.set("resolvia-fila-vez", JSON.stringify({ p: "outra", ate: Date.now() + 5000 }));
    await p.manda();
    assert.equal(naFila().length, 1);
    disco.set("resolvia-fila-vez", JSON.stringify({ p: "outra", ate: Date.now() - 1 }));
    await p.manda();
    assert.equal(naFila().length, 0);
  });

  it("num tablet da casa, o da Ana não aparece nem vai com o nome do Beto", async () => {
    const casa = new Casa();
    const ana = celular(casa);
    ana.rede = false;
    await ana.marca("Regar as plantas");
    const beto = celular(casa, "Beto");
    assert.equal(beto.cartao(), "");
    await beto.manda();
    assert.equal(mandou(beto, "update_item"), 0);
    assert.equal(naFila().length, 1);
  });

  it("a janela que a pessoa salva ao mesmo tempo não ouve o que a fila não mandou", async () => {
    const p = celular();
    p.rede = false;
    await p.anota("Comprar gás");
    p.rede = true;
    const conta = { faltou: [] };
    p.recusa = (t) => {
      if (t !== "add_item") return null;
      p._salvando = conta; // a pessoa tocou em Salvar no meio
      return new Error("A lista está cheia.");
    };
    await p.manda();
    assert.deepEqual([conta.faltou, p._salvando], [[], conta]);
    assert.equal(naFila()[0].erro, "A lista está cheia.");
  });

  it("o que está guardado e não é uma fila, e um erro do próprio app, não param a tela", async () => {
    disco.set(FILA, '{"a":1}');
    const p = celular();
    assert.equal(p.cartao(), "");
    disco.set(FILA, "[null, {}, 3]");
    p._fila = null;
    assert.equal(p.cartao(), "");
    p.rede = false;
    await p.anota("Comprar gás");
    p.rede = true;
    p._mandaUm = () => {
      throw new Error("um erro daqui");
    };
    await p.manda();
    assert.deepEqual([p._mandando, naFila().length], [false, 1]);
  });

  it("manda ao abrir, quando a rede do aparelho volta e quando a outra tela mexe; ao sair, nada fica marcado", () => {
    const ouvem = new Map();
    const antes = globalThis.window;
    globalThis.window = { addEventListener: (t, f) => ouvem.set(t, f), removeEventListener: (t, f) => ouvem.get(t) === f && ouvem.delete(t) };
    try {
      const p = new (FilaMixin(class extends Host { connectedCallback() {} disconnectedCallback() {} }))({ user: { name: "Ana" }, connected: true });
      const vezes = [];
      p._filaDepois = (ms) => vezes.push(ms);
      p.connectedCallback();
      ouvem.get("online")({ type: "online" });
      p._fila = [];
      ouvem.get("storage")({ type: "storage", key: "outra" });
      assert.deepEqual([p._fila, p.updates], [[], 0]);
      ouvem.get("storage")({ type: "storage", key: FILA });
      assert.deepEqual([p._fila, p.updates, vezes], [null, 1, [1500, 1000]]);
      p.disconnectedCallback();
      assert.equal(ouvem.size, 0);
      p.hass = null;
      p.connectedCallback();
      assert.equal(vezes.length, 2);
      assert.deepEqual([p._semRede(), p._semSinal(), p._filaDe()], [false, false, ""]);
    } finally {
      globalThis.window = antes;
    }
  });
});
