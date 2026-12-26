// 2.161.0 (Anexos; o dono: «Pode fazer conforme todas suas sugestões»): a foto ou o PDF de uma tarefa, pelo servidor de
// verdade: mandar (conferido pelos primeiros bytes, até 15 MB, até 6 por tarefa), baixar com o nome, apagar, a limpeza dos
// que nenhuma tarefa tem, o backup que vai e volta, o Ler com a IA (só sugestões; o IMEI e o CPF saem) e o Mandar ao Gemini
// Notebook (só com o estado.json do CorrerIA dizendo conectado). Só documentos inventados: o PDF é feito aqui.
import { describe, it, before, after } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { Stack, rawPost } from "./_harness.mjs";
import { readZip } from "../../resolvia/rootfs/app/lib/zip.js";

let stack;
let c;
const CASA = "todo.casa";
/** A tiny PDF, made here (an invented bill of the Banco Sol). */
const pdf = (n = 1) =>
  Buffer.from(
    `%PDF-1.4\n1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj\n2 0 obj << /Type /Pages /Kids [] /Count 0 >> endobj\n% Conta de luz inventada do Banco Sol, vence 10/01/2027, numero ${n}\ntrailer << /Root 1 0 R >>\n%%EOF\n`,
  );
const PNG = Buffer.concat([Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]), Buffer.alloc(200, 4)]);
const up = async (body, nome = "") => {
  const headers = { "content-type": "application/octet-stream", ...(nome ? { "x-nome": encodeURIComponent(nome) } : {}) };
  const res = await fetch(`${stack.appUrl}/api/photo`, { method: "POST", body, headers });
  return [res.status, await res.json()];
};
const existe = async (f) => (await fetch(`${stack.appUrl}/api/photo/${f}`)).status === 200;

before(async () => {
  stack = await new Stack().start();
  c = await stack.client();
});
after(async () => {
  if (stack) await stack.stop();
});

describe("Anexos: mandar, baixar, apagar", () => {
  it("a PDF goes as it is and a PNG too, known by the first bytes; the name stays only for the screen", async () => {
    const [st, a] = await up(pdf(), "Conta de luz — dezembro.pdf");
    assert.equal(st, 200);
    assert.match(a.file, /^[a-f0-9]{16}\.pdf$/);
    assert.deepEqual([a.nome, a.tipo, a.tam], ["Conta de luz — dezembro.pdf", "PDF", pdf().length]);
    const [, b] = await up(PNG);
    assert.match(b.file, /^[a-f0-9]{16}\.png$/);
    // the extension says nothing: a text named .pdf is refused
    const [bad, err] = await up(Buffer.from("isto é um texto com nome de PDF, comprido o bastante para passar do mínimo de cem bytes do servidor......"), "falso.pdf");
    assert.deepEqual([bad, err.code], [422, "invalid_format"]);
    const res = await fetch(`${stack.appUrl}/api/photo/${a.file}`);
    assert.deepEqual([res.status, res.headers.get("content-type"), res.headers.get("content-disposition"), Buffer.from(await res.arrayBuffer()).equals(pdf())], [200, "application/pdf", null, true]);
    const baixa = await fetch(`${stack.appUrl}/api/photo/${a.file}?baixar=1`);
    assert.equal(baixa.headers.get("content-disposition"), `attachment; filename="Conta de luz  dezembro.pdf"; filename*=UTF-8''${encodeURIComponent("Conta de luz — dezembro.pdf")}`);
    assert.equal((await fetch(`${stack.appUrl}/api/photo/${b.file}`)).headers.get("content-type"), "image/png");
    assert.match((await fetch(`${stack.appUrl}/api/photo/${b.file}?baixar=1`)).headers.get("content-disposition"), /^attachment; filename="anexo-[a-f0-9]{6}\.png"/);
    // of a task: the info of each one comes with the map
    const r = await c.call("resolvia/photos/set", { entity_id: CASA, summary: "Pagar a luz", photos: [a.file, b.file] });
    assert.deepEqual(r.photos, { [CASA]: { "pagar a luz": [a.file, b.file] } });
    assert.deepEqual(stack.presence().anexos, { [CASA]: { "pagar a luz": 2 } }, "2.185.6: quantos, para o Trazer do CronologIA");
    assert.deepEqual(Object.keys(r.info).sort(), [a.file, b.file].sort());
    assert.deepEqual([r.info[a.file].nome, r.info[b.file].nome, r.info[b.file].tipo], ["Conta de luz — dezembro.pdf", "", "PNG"]);
    assert.deepEqual(r.notebook, { conectado: false, anexos: {} });
    await c.call("resolvia/photos/set", { entity_id: CASA, summary: "Pagar a luz", photos: [] });
    assert.equal(await existe(a.file), false, "taken out of the task: the file goes, with its name");
  });

  it("15 MB each: one over it is refused; the limit of 6 per task stays", async () => {
    const big = await rawPost(stack, "/api/photo", 15 * 1024 * 1024 + 10, { "content-type": "application/pdf" });
    assert.match(big, /^HTTP 413 .*até 15 MB/);
    const files = [];
    for (let i = 0; i < 7; i++) files.push((await up(pdf(i)))[1].file);
    const r = await c.call("resolvia/photos/set", { entity_id: CASA, summary: "Muitos papéis", photos: files });
    assert.equal(r.photos[CASA]["muitos papeis"].length, 6);
    await c.call("resolvia/photos/set", { entity_id: CASA, summary: "Muitos papéis", photos: [] });
    await c.call("resolvia/anexos/apagar", { file: files[6] });
  });

  it("Apagar of one not saved yet: the file goes now; one in a task stays; a name that is not of an attachment is refused", async () => {
    const [, a] = await up(pdf(9), "orcamento.pdf");
    const [, b] = await up(pdf(10));
    await c.call("resolvia/photos/set", { entity_id: CASA, summary: "Orçamento da pintura", photos: [b.file] });
    await c.call("resolvia/anexos/apagar", { file: a.file });
    await c.call("resolvia/anexos/apagar", { file: b.file });
    assert.deepEqual([await existe(a.file), await existe(b.file)], [false, true]);
    await assert.rejects(c.call("resolvia/anexos/apagar", { file: "../resolvia.json" }), { message: /não existe/ });
    await c.call("resolvia/photos/set", { entity_id: CASA, summary: "Orçamento da pintura", photos: [] });
  });

  it("the sweep at start: a file in no task for 30 days goes; a newer one waits", async () => {
    const [, velho] = await up(pdf(20));
    const [, novo] = await up(pdf(21));
    const t = new Date(Date.now() - 31 * 86400000);
    fs.utimesSync(path.join(stack.dirs.data, "fotos", velho.file), t, t);
    await stack.restartApp();
    c = await stack.client();
    assert.deepEqual([await existe(velho.file), await existe(novo.file)], [false, true]);
    await c.call("resolvia/anexos/apagar", { file: novo.file });
  });

  it("the backup: the PDF rides in the folder fotos, with its name, and comes back with Importar", async () => {
    const [, a] = await up(pdf(30), "nota-fiscal.pdf");
    await c.call("resolvia/photos/set", { entity_id: CASA, summary: "Garantia da geladeira", photos: [a.file] });
    const zip = Buffer.from(await (await fetch(`${stack.appUrl}/api/export/zip`)).arrayBuffer());
    const files = readZip(zip);
    assert.ok(files.find((f) => f.name === `fotos/${a.file}`).data.equals(pdf(30)));
    assert.deepEqual(JSON.parse(files[0].data.toString()).anexos[a.file].nome, "nota-fiscal.pdf");
    await c.call("resolvia/photos/set", { entity_id: CASA, summary: "Garantia da geladeira", photos: [] });
    assert.equal(await existe(a.file), false);
    const res = await fetch(`${stack.appUrl}/api/import`, { method: "POST", body: zip, headers: { "x-file-name": "resolvia.zip" } });
    assert.equal(res.status, 200);
    const r = await c.call("resolvia/photos/get");
    assert.deepEqual(r.photos[CASA], { "garantia da geladeira": [a.file] });
    assert.equal(r.info[a.file].nome, "nota-fiscal.pdf");
    const back = await fetch(`${stack.appUrl}/api/photo/${a.file}`);
    assert.deepEqual([back.status, Buffer.from(await back.arrayBuffer()).equals(pdf(30))], [200, true]);
    await c.call("resolvia/photos/set", { entity_id: CASA, summary: "Garantia da geladeira", photos: [] });
  });
});

describe("Anexos: Ler com a IA", () => {
  it("suggestions only (nothing changes in the task); the IMEI, the CPF and the série never come", async () => {
    const [, a] = await up(pdf(40), "conta.pdf");
    const r = await c.call("resolvia/anexos/ler", { file: a.file });
    assert.deepEqual(r.sugestoes, { titulo: "Pagar a conta de luz do Banco Sol", prazo: "2027-01-10" });
    assert.doesNotMatch(JSON.stringify(r), /356938035643809|123\.456|AB12345678|imei|serie/i);
    assert.deepEqual((await c.call("resolvia/photos/get")).photos, {}, "nothing was saved");
    await assert.rejects(c.call("resolvia/anexos/ler", { file: "0000000000000000.pdf" }), { message: /não existe mais/ });
    await c.call("resolvia/prefs/set_app", { prefs: { due_off: true } });
    assert.deepEqual((await c.call("resolvia/anexos/ler", { file: a.file })).sugestoes, { titulo: "Pagar a conta de luz do Banco Sol" }, "Controlar prazos off: no prazo");
    await c.call("resolvia/prefs/set_app", { prefs: { due_off: null, ai_off: true } });
    await assert.rejects(c.call("resolvia/anexos/ler", { file: a.file }), { message: /A IA está desligada/ });
    await c.call("resolvia/prefs/set_app", { prefs: { ai_off: null } });
    await c.call("resolvia/anexos/apagar", { file: a.file });
  });
});

describe("Anexos: Mandar ao Gemini Notebook and the CorrerIA", () => {
  const estado = (e) => {
    const dir = path.join(stack.dirs.share, "correria", "notebook");
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "estado.json"), JSON.stringify(e));
    const t = new Date(Date.now() + Math.round(Math.random() * 100000));
    fs.utimesSync(path.join(dir, "estado.json"), t, t);
  };
  it("shown only with the CorrerIA on and connected; the copy and its title in the drop folder; the state from the CorrerIA", async () => {
    const [, a] = await up(pdf(50), "orcamento-pintura.pdf");
    await c.call("resolvia/photos/set", { entity_id: CASA, summary: "Passar pano na casa", photos: [a.file] });
    estado({ conectado: true });
    assert.equal((await c.call("resolvia/photos/get")).notebook.conectado, false, "the CorrerIA off here: no");
    await assert.rejects(c.call("resolvia/notebook/mandar", { file: a.file, titulo: "Passar pano na casa" }), { message: /não está conectado/ });
    await c.call("resolvia/prefs/set_app", { prefs: { correria_on: true } });
    estado({ conectado: false });
    assert.equal((await c.call("resolvia/photos/get")).notebook.conectado, false, "not connected there: no");
    estado({ conectado: true });
    assert.equal((await c.call("resolvia/photos/get")).notebook.conectado, true);
    const [, solto] = await up(pdf(51));
    await assert.rejects(c.call("resolvia/notebook/mandar", { file: solto.file }), { message: /Salve o item/ });
    const r = await c.call("resolvia/notebook/mandar", { file: a.file, titulo: "Passar pano na casa" });
    const entrada = path.join(stack.dirs.share, "resolvia", "notebook", "entrada");
    const slug = fs.readdirSync(entrada).find((f) => f.endsWith(".json")).replace(/\.json$/, "");
    assert.match(slug, new RegExp(`^${a.file.slice(0, 16)}-\\d{8}$`));
    assert.ok(fs.readFileSync(path.join(entrada, `${slug}.pdf`)).equals(pdf(50)));
    const j = JSON.parse(fs.readFileSync(path.join(entrada, `${slug}.json`), "utf8"));
    assert.deepEqual([j.titulo, j.app], ["Passar pano na casa — orcamento-pintura.pdf", "resolvia"]);
    assert.deepEqual(r.notebook.anexos[a.file], { estado: "fila", texto: "Na fila do CorrerIA" });
    estado({ conectado: true, ultimo: { [`resolvia/${slug}`]: { estado: "enviado", em: "2026-12-13T21:40:00-03:00", fonte_id: "f1" } } });
    assert.deepEqual((await c.call("resolvia/photos/get")).notebook.anexos[a.file], { estado: "enviado", texto: "Enviado ao Gemini Notebook em 13/12" });
    // the CorrerIA: the tool lists the names, never the content; anexos in the recursos
    const corr = JSON.parse(fs.readFileSync(path.join(stack.dirs.share, "resolvia", "correria.json"), "utf8"));
    assert.equal(corr.recursos.anexos, true);
    const lista = await (await fetch(`${stack.appUrl}/api/integracao/ferramentas`, { headers: { authorization: `Bearer ${corr.chave}` } })).json();
    assert.ok(lista.ferramentas.some((t) => t.nome === "anexos" && t.grava === false));
    const tool = await fetch(`${stack.appUrl}/api/integracao/ferramentas`, { method: "POST", headers: { authorization: `Bearer ${corr.chave}`, "content-type": "application/json" }, body: JSON.stringify({ nome: "anexos", argumentos: { id: "Passar pano na casa", lista: CASA }, pessoa: { id: "person.ana", nome: "Ana" }, cliente: "Claude" }) });
    const body = await tool.json();
    assert.equal(tool.status, 200, JSON.stringify(body));
    assert.match(JSON.stringify(body), /orcamento-pintura\.pdf/);
    assert.doesNotMatch(JSON.stringify(body), /PDF-1\.4|Banco Sol/);
    // taken out of the task: the file goes and the state is forgotten
    await c.call("resolvia/photos/set", { entity_id: CASA, summary: "Passar pano na casa", photos: [] });
    assert.deepEqual((await c.call("resolvia/photos/get")).notebook.anexos, {});
    await c.call("resolvia/anexos/apagar", { file: solto.file });
    await c.call("resolvia/prefs/set_app", { prefs: { correria_on: null } });
  });
});
