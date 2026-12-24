// 2.176.0 (o dono, da revisão da primeira versão: "sim para todos"): só quem administra o Home Assistant importa, restaura
// e apaga tudo (lib/administra.js; a tela esconde os botões dos outros, e quem decide é o servidor). Antes, uma criança ou
// uma visita com usuário no Home Assistant tocava em Apagar tudo, e os itens das listas da casa sumiam. No dev/fake-ha.mjs,
// a Ana administra e o Beto não.
import { describe, it, before, after } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { Stack, items, rawPost } from "./_harness.mjs";
import { NAO_SEI } from "../../resolvia/rootfs/app/lib/administra.js";

const CASA = "todo.casa";
const RESTAURA = "Só quem administra o Home Assistant restaura uma cópia.";
const APAGA = "Só quem administra o Home Assistant apaga tudo.";
const IMPORTA = "Só quem administra o Home Assistant importa dados.";

/** Uma casa com uma cor, um backup e uma versão; quem pede é a pessoa de cada cliente. */
async function abrir(fakeEnv = {}) {
  const stack = await new Stack({ fakeEnv }).start();
  const semNome = await stack.client(); // o modo de desenvolvimento, sem ninguém identificado
  await semNome.call("resolvia/prefs/set_list", { entity_id: CASA, prefs: { name: "Minha Casa", color: "menta" } });
  const backup = await semNome.call("resolvia/backups/create");
  await semNome.call("resolvia/backups/restore", { name: backup.name }); // e fica uma versão de antes
  await semNome.call("resolvia/prefs/set_list", { entity_id: CASA, prefs: { color: "azul" } });
  const versao = (await semNome.call("resolvia/versions/list"))[0];
  const snap = await (await fetch(`${stack.appUrl}/api/export/json`)).text();
  const importar = async (usuario, corpo = snap) => {
    const res = await fetch(`${stack.appUrl}/api/import`, { method: "POST", body: corpo, headers: { "x-file-name": "resolvia.json", ...(usuario ? { "x-remote-user-id": usuario } : {}) } });
    return { status: res.status, ...(await res.json()) };
  };
  /** O que não pode mudar: as escolhas, os itens, as versões, os backups e nada pela metade em /data. */
  const retrato = async () => ({
    prefs: await semNome.call("resolvia/prefs/get"),
    itens: (await items(semNome, CASA)).map((i) => [i.uid, i.summary, i.status]),
    versoes: (await semNome.call("resolvia/versions/list")).map((v) => v.name),
    backups: (await semNome.call("resolvia/backups/list")).backups.map((b) => b.name),
    sobras: fs.readdirSync(stack.dirs.data).filter((f) => f.startsWith("importar-")),
  });
  return { stack, semNome, backup, versao, importar, retrato };
}

describe("só quem administra o Home Assistant importa, restaura e apaga tudo", () => {
  let s;
  before(async () => {
    s = await abrir();
  });
  after(() => s && s.stack.stop());

  it("o Beto não importa, não restaura e não apaga: a frase diz por quê, e nada muda na casa", async () => {
    const beto = await s.stack.client({ "x-remote-user-id": "u-beto" });
    const antes = await s.retrato();
    assert.ok(antes.itens.length && antes.versoes.length && antes.backups.length, JSON.stringify(antes));
    await assert.rejects(beto.call("resolvia/versions/restore", { name: s.versao.name }), { code: "unauthorized", message: RESTAURA });
    await assert.rejects(beto.call("resolvia/backups/restore", { name: s.backup.name }), { code: "unauthorized", message: RESTAURA });
    await assert.rejects(beto.call("resolvia/data/erase"), { code: "unauthorized", message: APAGA });
    assert.deepEqual(await s.importar("u-beto"), { status: 403, error: IMPORTA, code: "unauthorized" });
    // também com um arquivo grande: a resposta chega (a conexão não cai no meio), e nada dele fica no disco
    assert.equal(await rawPost(s.stack, "/api/import", 6 * 1024 * 1024, { "x-file-name": "grande.zip", "x-remote-user-id": "u-beto" }), `HTTP 403 ${JSON.stringify({ error: IMPORTA, code: "unauthorized" })}`);
    assert.deepEqual(await s.retrato(), antes);
  });

  it("quem o Home Assistant não conhece também não", async () => {
    const quem = await s.stack.client({ "x-remote-user-id": "u-que-saiu" });
    await assert.rejects(quem.call("resolvia/data/erase"), { code: "unauthorized", message: APAGA });
    assert.equal((await s.importar("u-que-saiu")).status, 403);
  });

  it("o Beto exporta e cria um backup, como todos", async () => {
    const beto = await s.stack.client({ "x-remote-user-id": "u-beto" });
    const novo = await beto.call("resolvia/backups/create");
    assert.ok(fs.existsSync(path.join(s.stack.dirs.share, "resolvia", novo.name)));
    for (const f of ["json", "csv", "zip"]) assert.equal((await fetch(`${s.stack.appUrl}/api/export/${f}`, { headers: { "x-remote-user-id": "u-beto" } })).status, 200, f);
    assert.ok((await beto.call("resolvia/versions/list")).length, "e vê o que há");
  });

  it("a Ana restaura a versão e o backup, importa e apaga tudo", async () => {
    const ana = await s.stack.client({ "x-remote-user-id": "u-ana" });
    const cor = async () => (await ana.call("resolvia/prefs/get")).lists[CASA].color;
    await ana.call("resolvia/versions/restore", { name: s.versao.name });
    assert.equal(await cor(), "menta");
    assert.equal((await s.importar("u-ana")).status, 200);
    assert.equal(await cor(), "azul");
    await ana.call("resolvia/backups/restore", { name: s.backup.name });
    assert.equal(await cor(), "menta");
    assert.ok((await ana.call("resolvia/data/erase")).items > 0);
  });
});

describe("só quem administra, sem a resposta do Home Assistant", () => {
  let s;
  before(async () => {
    s = await abrir({ FAKE_HA_FAIL: "config/auth/list" });
  });
  after(() => s && s.stack.stop());

  it("na dúvida, ninguém importa, restaura, apaga nem cria lista: a frase pede para tentar de novo, e nada muda", async () => {
    const ana = await s.stack.client({ "x-remote-user-id": "u-ana" });
    const antes = await s.retrato();
    for (const [tipo, dados] of [["resolvia/versions/restore", { name: s.versao.name }], ["resolvia/backups/restore", { name: s.backup.name }], ["resolvia/data/erase", {}], ["resolvia/lists/create", { name: "Viagem" }]]) {
      await assert.rejects(ana.call(tipo, dados), { code: "unavailable", message: NAO_SEI }, tipo);
    }
    assert.deepEqual(await s.importar("u-ana"), { status: 503, error: NAO_SEI, code: "unavailable" });
    assert.deepEqual(await s.retrato(), antes);
  });
});
