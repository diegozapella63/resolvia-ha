// lib/inventario.js: os cômodos e os equipamentos do InventarIA nos casos de borda (fora o inventario.test.mjs): o app
// sem as opções passadas, o Usar bens sem os equipamentos (só os itens da área Bens), o Usar bens desligado (a área e os
// itens dela somem), a resposta sem a lista dos itens e a leitura de 10 em 10 minutos.
import { describe, it, mock, beforeEach, afterEach } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { Inventario } from "../resolvia/rootfs/app/lib/inventario.js";
import { tmpDir, fakeLog } from "./_helpers.mjs";

const COMODOS = [{ id: "sala", nome: "Sala" }, { id: "bens", nome: "Bens", tipo: "bens" }];
const ITENS = [{ id: "sofa", nome: "Sofá", comodo: "sala" }, { id: "carro", nome: "Carro", comodo: "bens" }];

function pasta(comArquivo = true) {
  const dir = tmpDir("resolvia-inv-");
  if (comArquivo) {
    fs.mkdirSync(path.join(dir, "inventario"), { recursive: true });
    fs.writeFileSync(path.join(dir, "inventario", "integracao.json"), JSON.stringify({ url: "http://inventario.teste", chave: "k" }));
  }
  return dir;
}

let rotas;
let pedidos;
const fetchDe = globalThis.fetch;
beforeEach(() => {
  pedidos = [];
  rotas = { "/api/integracao/comodos": { comodos: COMODOS }, "/api/integracao/itens": { itens: ITENS } };
  globalThis.fetch = async (url) => {
    const rota = new URL(url).pathname;
    pedidos.push(rota);
    return { ok: true, status: 200, json: async () => rotas[rota] };
  };
});
afterEach(() => {
  globalThis.fetch = fetchDe;
});

describe("InventarIA: os casos de borda", () => {
  it("sem as opções do app: cômodos e equipamentos desligados, só diz que achou o InventarIA", async () => {
    const i = new Inventario({ shareDir: pasta(), log: fakeLog() });
    const s = await i.refresh();
    assert.deepEqual([s.encontrado, s.comodos, s.itens], [true, [], []]);
    assert.deepEqual(pedidos, [], "desligado, nada é pedido ao InventarIA");
  });

  it("Usar bens sem os equipamentos: só os itens da área Bens; sem a área, nenhum", async () => {
    const i = new Inventario({ shareDir: pasta(), log: fakeLog(), enabled: () => true, items: () => true, soBens: () => true });
    let s = await i.refresh();
    assert.deepEqual(s.itens.map((x) => x.nome), ["Carro"]);
    assert.equal(s.bens, true);
    rotas["/api/integracao/comodos"] = { comodos: [COMODOS[0]] };
    s = await i.refresh();
    assert.deepEqual([s.itens, s.bens], [[], undefined], "o InventarIA sem a área Bens");
  });

  it("Usar bens desligado: a área Bens e os itens dela ficam fora de tudo", async () => {
    const i = new Inventario({ shareDir: pasta(), log: fakeLog(), enabled: () => true, items: () => true, bens: () => false });
    const s = await i.refresh();
    assert.deepEqual(s.comodos.map((c) => c.nome), ["Sala"]);
    assert.deepEqual(s.itens.map((x) => x.nome), ["Sofá"]);
    assert.equal(s.bens, true, "o InventarIA tem a área: a chave do Usar bens fica livre");
  });

  it("a resposta sem a lista dos itens: nenhum; o erro dos itens antes de ler algum: nenhum", async () => {
    rotas["/api/integracao/itens"] = { versao: "1.15.0" };
    const i = new Inventario({ shareDir: pasta(), log: fakeLog(), enabled: () => true, items: () => true });
    assert.deepEqual((await i.refresh()).itens, []);
    globalThis.fetch = async (url) => {
      const rota = new URL(url).pathname;
      if (rota === "/api/integracao/itens") return { ok: false, status: 500, json: async () => ({ error: "Falhou lá" }) };
      return { ok: true, status: 200, json: async () => rotas[rota] };
    };
    i.state.itens = undefined;
    const s = await i.refresh();
    assert.deepEqual([s.itens, s.erro], [[], "Falhou lá"]);
  });

  it("start: lê na hora e de novo a cada 10 minutos", async () => {
    mock.timers.enable({ apis: ["setInterval"] });
    const i = new Inventario({ shareDir: pasta(), log: fakeLog(), enabled: () => true });
    try {
      i.start();
      await i.busy;
      assert.deepEqual(pedidos, ["/api/integracao/comodos"]);
      mock.timers.tick(10 * 60 * 1000);
      await i.busy;
      assert.deepEqual(pedidos, ["/api/integracao/comodos", "/api/integracao/comodos"]);
    } finally {
      clearInterval(i.timer);
      mock.timers.reset();
    }
  });

  it("start: uma leitura que falha não derruba o app, nem a de 10 minutos depois", async () => {
    mock.timers.enable({ apis: ["setInterval"] });
    let vezes = 0;
    const i = new Inventario({ shareDir: pasta(), log: fakeLog(), enabled: () => {
      vezes++;
      throw new Error("as opções não leram");
    } });
    try {
      assert.doesNotThrow(() => i.start());
      await new Promise((r) => setImmediate(r));
      mock.timers.tick(10 * 60 * 1000);
      await new Promise((r) => setImmediate(r));
      assert.equal(vezes, 2);
      assert.equal(i.busy, null);
    } finally {
      clearInterval(i.timer);
      mock.timers.reset();
    }
  });
});
