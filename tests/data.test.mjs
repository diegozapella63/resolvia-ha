import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { snapshot, toCSV, backupFiles, parseImport, receberArquivo, erroDoDisco, Backups, MAX_BACKUPS, MAX_ANEXO, listVersions, readVersion, fileStamp, VERSION_RE, tipoDoArquivo } from "../resolvia/rootfs/app/lib/data.js";
import { makeZip, readZip, zipStream } from "../resolvia/rootfs/app/lib/zip.js";
import { Store, normalize } from "../resolvia/rootfs/app/lib/store.js";
import { tmpDir, fakeLog, local } from "./_helpers.mjs";

const backupZip = (...a) => makeZip(backupFiles(...a)); // the .zip whole, in the memory

const NOW = Date.UTC(2026, 10, 2, 12, 30, 0); // 09:30 in São Paulo

function sampleStore() {
  return {
    data: {
      prefs: { lists: { "todo.casa": { name: "Casa", color: "rosa" } }, app: { rooms_on: true, equips_on: true } },
      rules: {
        r1: { id: "r1", entity_id: "todo.casa", uid: "u1", match: null, summary: "Regar", days: 1 },
        r2: { id: "r2", entity_id: "todo.casa", uid: null, match: "Varrer a sala", summary: "Varrer a sala", days: 7 },
        r3: { id: "r3", entity_id: "todo.outra", uid: "u2", match: null, summary: "Pão", days: 2 },
      },
      points: { "todo.casa": { regar: 10, "lavar a louca": 5 } },
      rooms: { "todo.casa": { "lavar a louca": "cozinha" } },
      equips: { "todo.casa": { "lavar a louca": "pia_1" } },
    },
  };
}

const LISTS = [
  {
    entity_id: "todo.casa",
    name: "Casa",
    ha_name: "Casa",
    items: [
      { uid: "u1", summary: "Regar", status: "needs_action", due: "2026-11-03", extra: "x" },
      { uid: "u2", summary: "Lavar a Louça", status: "completed", description: "Com detergente; e esponja" },
      { uid: "u3", summary: "Varrer a sala", status: "needs_action", due: "2026-11-02T21:00:00Z" },
      { uid: "u4", summary: 'Comprar "pão"', status: "needs_action" },
    ],
  },
  { entity_id: "todo.outra", name: "Mercado", ha_name: "Shopping list", items: [{ uid: "u2", summary: "Pão", status: "needs_action" }] },
];

describe("snapshot", () => {
  it("has the app data, rooms and equipment, and each list with its items", (t) => {
    t.mock.timers.enable({ apis: ["Date"], now: NOW });
    const snap = snapshot(sampleStore(), LISTS, "2.30.0");
    assert.equal(snap.app_name, "ResolvIA");
    assert.equal(snap.app_version, "2.30.0");
    assert.equal(snap.exported_at, "2026-11-02T12:30:00.000Z");
    assert.deepEqual(snap.rooms, { "todo.casa": { "lavar a louca": "cozinha" } });
    assert.deepEqual(snap.equips, { "todo.casa": { "lavar a louca": "pia_1" } });
    assert.deepEqual(snap.points, sampleStore().data.points);
    assert.deepEqual(snap.lists[0].items[0], { uid: "u1", summary: "Regar", status: "needs_action", due: "2026-11-03" }, "only the known fields");
    assert.deepEqual(snap.lists[0].items[1], { uid: "u2", summary: "Lavar a Louça", status: "completed", description: "Com detergente; e esponja" });
    assert.equal("ha_name" in snap.lists[0], false, "same name as in Home Assistant: not repeated");
    assert.equal(snap.lists[1].ha_name, "Shopping list");
  });

  it("2.176.0: since when each pending item is on its list, and the history of the charts", () => {
    const em = Date.UTC(2026, 9, 1, 12);
    const historico = { em: NOW, inicio: "2026-10-01", dias: {}, feitas: [] };
    const snap = snapshot(sampleStore(), LISTS, "2.176.0", { idades: { "todo.casa": { u1: em, u2: em } }, historico });
    assert.deepEqual(snap.lists[0].items.map((i) => i.desde), ["2026-10-01T12:00:00.000Z", undefined, undefined, undefined], "a done one has no age");
    assert.deepEqual(snap.historico, historico);
    assert.equal("historico" in snapshot(sampleStore(), LISTS, "x"), false);
  });

  it("works with a store from before rooms and equipment", () => {
    const store = sampleStore();
    delete store.data.rooms;
    delete store.data.equips;
    const snap = snapshot(store, [], "x");
    assert.deepEqual([snap.rooms, snap.equips, snap.lists], [{}, {}, []]);
  });
});

describe("toCSV", () => {
  const rows = (buf) => buf.toString("utf8").replace(/^﻿/, "").split("\r\n");

  it("starts with a BOM, uses ';' and CRLF, one row per item", () => {
    const buf = toCSV(snapshot(sampleStore(), LISTS, "x"));
    assert.equal(buf.subarray(0, 3).toString("hex"), "efbbbf");
    const r = rows(buf);
    assert.equal(r[0], "Lista;Item;Situação;Prazo;Notas;Repete;Pontos");
    assert.equal(r.length, 1 + 5 + 1, "header, 5 items, and the final empty line");
    assert.equal(r.at(-1), "");
  });

  it("writes status, deadline, notes, repetition and points of each item", () => {
    const r = rows(toCSV(snapshot(sampleStore(), LISTS, "x")));
    assert.equal(r[1], "Casa;Regar;pendente;03/11/2026;;1 dia depois de concluir;10");
    assert.equal(r[2], 'Casa;Lavar a Louça;concluído;;"Com detergente; e esponja";;5', "points by the folded name; ';' quoted");
    assert.equal(r[3], "Casa;Varrer a sala;pendente;02/11/2026 18:00;;7 dias depois de concluir;", "local time; a rule by name");
    assert.equal(r[4], 'Casa;"Comprar ""pão""";pendente;;;;', "quotes doubled");
    assert.equal(r[5], "Mercado;Pão;pendente;;;2 dias depois de concluir;", "the rule of that list only");
  });

  it("quotes line breaks and keeps an unreadable deadline as it is", () => {
    const snap = { lists: [{ name: "L", entity_id: "todo.l", items: [{ summary: "a\nb", status: "needs_action", due: "amanhã" }] }] };
    assert.equal(rows(toCSV(snap))[1], 'L;"a\nb";pendente;amanhã;;;'.replace("\n", "\n"));
  });
});

describe("2.82.0: the photos of the tasks in the .zip", () => {
  const A = "0123456789abcdef.jpg";
  const JPG = Buffer.concat([Buffer.from([0xff, 0xd8, 0xff, 0xe0]), Buffer.alloc(50, 3)]);
  it("go in the folder fotos, before the read-me, and come back with the import (never as part of the data)", () => {
    const snap = snapshot(sampleStore(), LISTS, "2.82.0");
    const zip = backupZip(snap, "2.82.0", [{ name: A, data: JPG }, { name: "../x.jpg", data: JPG }, { name: "ffffffffffffffff.jpg", data: "texto" }, null]);
    const files = readZip(zip);
    assert.deepEqual(files.map((f) => f.name).slice(-2), [`fotos/${A}`, "LEIA-ME.txt"], "only the files of the app");
    assert.ok(files.find((f) => f.name === `fotos/${A}`).data.equals(JPG));
    assert.match(files.at(-1).data.toString(), /a pasta fotos tem os anexos dos itens \(as fotos e os PDFs\)/);
    const raw = parseImport(zip, "resolvia.zip");
    assert.deepEqual(raw, snap, "the data as before");
    assert.deepEqual(raw.fotos_do_zip.map((f) => [f.name, f.data.equals(JPG)]), [[A, true]]);
    assert.equal(JSON.stringify(raw).includes("fotos_do_zip"), false, "never written with the data");
    // a file in the folder that is not a JPEG, or with another name, is left out
    const torto = makeZip([{ name: "resolvia.json", data: JSON.stringify(snap) }, { name: `fotos/${A}`, data: Buffer.from("isto não é foto") }, { name: "fotos/outra.jpg", data: JPG }]);
    assert.equal(parseImport(torto, "x.zip").fotos_do_zip, undefined);
    assert.equal(parseImport(Buffer.from(JSON.stringify(snap)), "x.json").fotos_do_zip, undefined, "a .json has no photos");
  });
});

// 2.161.0 (Anexos): the PDFs and the PNGs ride along in the folder fotos; each one checked by its first bytes
describe("2.161.0: the attachments (PDF, PNG) in the .zip", () => {
  const PDF = Buffer.from("%PDF-1.4\n% documento inventado: Conta de luz do Banco Sol\n%%EOF\n");
  const PNG = Buffer.concat([Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]), Buffer.alloc(40)]);
  const P = "0123456789abcdef.pdf";
  const N = "fedcba9876543210.png";
  it("the kind by the first bytes", () => {
    assert.deepEqual([PDF, PNG, Buffer.from([0xff, 0xd8, 0xff, 0xe0]), Buffer.from("isto não é nada"), Buffer.from("ab"), "texto"].map(tipoDoArquivo), ["pdf", "png", "jpg", null, null, null]);
  });
  it("go and come back; a PDF named .png, or a text named .pdf, is left out; the names of the attachments go in the data", () => {
    const store = new Store(tmpDir(), fakeLog());
    store.setPhotos("todo.casa", "Pagar a luz", [P, N]);
    store.setAnexoMeta(P, { nome: "conta-de-luz.pdf", em: 1_800_000_000_000 });
    const snap = snapshot(store, [], "2.161.0");
    assert.deepEqual(snap.anexos, { [P]: { nome: "conta-de-luz.pdf", em: 1_800_000_000_000 } });
    const zip = backupZip(snap, "2.161.0", [{ name: P, data: PDF }, { name: N, data: PNG }]);
    assert.deepEqual(readZip(zip).map((f) => f.name).filter((n) => n.startsWith("fotos/")), [`fotos/${P}`, `fotos/${N}`]);
    assert.deepEqual(parseImport(zip, "r.zip").fotos_do_zip.map((f) => f.name), [P, N]);
    const torto = makeZip([{ name: "resolvia.json", data: JSON.stringify(snap) }, { name: `fotos/${N}`, data: PDF }, { name: `fotos/${P}`, data: Buffer.from("não é PDF") }]);
    assert.equal(parseImport(torto, "x.zip").fotos_do_zip, undefined);
  });
});

describe("backupZip", () => {
  it("has the JSON, the CSV, one checklist per list and a read-me", (t) => {
    t.mock.timers.enable({ apis: ["Date"], now: NOW });
    const snap = snapshot(sampleStore(), LISTS, "2.30.0");
    const files = readZip(backupZip(snap, "2.30.0"));
    assert.deepEqual(files.map((f) => f.name), ["resolvia.json", "resolvia.csv", "listas/Casa.md", "listas/Mercado.md", "LEIA-ME.txt"]);
    const get = (n) => files.find((f) => f.name === n).data.toString("utf8");
    assert.deepEqual(JSON.parse(get("resolvia.json")), JSON.parse(JSON.stringify(snap)));
    assert.ok(get("resolvia.csv").startsWith("﻿Lista;Item"));
    assert.equal(get("listas/Casa.md"), "# Casa\n\n- [ ] Regar (prazo 03/11/2026)\n- [x] Lavar a Louça\n      Com detergente; e esponja\n- [ ] Varrer a sala (prazo 02/11/2026 18:00)\n- [ ] Comprar \"pão\"\n");
    assert.match(get("LEIA-ME.txt"), /^Backup do ResolvIA 2\.30\.0 criado em 02\/11\/2026 09:30\.\n/);
  });

  it("indents every line of multi-line notes", () => {
    const snap = { lists: [{ name: "L", items: [{ summary: "a", status: "needs_action", description: "um\ndois" }] }] };
    const md = readZip(backupZip(snap, "x")).find((f) => f.name === "listas/L.md").data.toString();
    assert.equal(md, "# L\n\n- [ ] a\n      um\n      dois\n");
  });

  it("makes safe and distinct file names", () => {
    const names = ["Casa/Praia: 2?", "casa/praia: 2?", "CASA/PRAIA: 2?", "", "   ", "a".repeat(80), "Tab\there"];
    const snap = { lists: names.map((name) => ({ name, items: [] })) };
    const files = readZip(backupZip(snap, "x")).map((f) => f.name).filter((n) => n.startsWith("listas/"));
    assert.deepEqual(files, [
      "listas/Casa-Praia- 2-.md",
      "listas/casa-praia- 2- 2.md",
      "listas/CASA-PRAIA- 2- 3.md",
      "listas/Lista.md",
      "listas/Lista 2.md",
      `listas/${"a".repeat(60)}.md`,
      "listas/Tab-here.md",
    ]);
  });
});

describe("parseImport", () => {
  const snap = { app_name: "ResolvIA", prefs: { lists: {} }, rules: {}, lists: [], rooms: { "todo.casa": { a: "sala" } } };

  it("round trip: a backup .zip gives back the snapshot", () => {
    assert.deepEqual(parseImport(backupZip(snap, "x"), "resolvia-2026.zip"), snap);
    assert.deepEqual(parseImport(backupZip(snap, "x")), snap, "found by its first bytes, without a name");
  });

  it("reads a .json, with or without BOM", () => {
    assert.deepEqual(parseImport(Buffer.from(JSON.stringify(snap)), "a.json"), snap);
    assert.deepEqual(parseImport(Buffer.from("﻿" + JSON.stringify(snap))), snap);
  });

  it("finds resolvia.json inside a folder, skipping macOS leftovers", () => {
    const zip = makeZip([
      { name: "__MACOSX/backup/resolvia.json", data: "{bad" },
      { name: "backup/._resolvia.json", data: "{bad" },
      { name: "backup/outro.json", data: JSON.stringify({ prefs: { app: { x: 1 } } }) },
      { name: "backup/resolvia.json", data: JSON.stringify(snap) },
    ]);
    assert.deepEqual(parseImport(zip, "Backup.ZIP"), snap);
  });

  it("falls back to any .json in the zip", () => {
    const zip = makeZip([{ name: "export.json", data: JSON.stringify({ app_name: "ResolvIA", rules: [] }) }]);
    assert.deepEqual(parseImport(zip), { app_name: "ResolvIA", rules: [] });
  });

  it("explains what is wrong with the file", () => {
    assert.throws(() => parseImport(makeZip([{ name: "a.txt", data: "x" }])), { code: "invalid_format", message: /não é um backup do ResolvIA\. Escolha o arquivo de um Exportar/ });
    assert.throws(() => parseImport(Buffer.from("{nope")), { code: "invalid_format", message: /^Este arquivo não é um backup do ResolvIA\. Escolha o arquivo de um Exportar ou de um backup\.$/ });
    for (const raw of ["[]", "3", "null", '{"foo":1}', '"x"']) {
      assert.throws(() => parseImport(Buffer.from(raw)), { code: "invalid_format", message: /não é um backup do ResolvIA/ }, raw);
    }
    assert.throws(() => parseImport(Buffer.from("not a zip"), "x.zip"), /incompleto ou não é um backup/);
  });

  it("accepts a file of the ResolvIA with prefs, lists or rules", () => {
    for (const o of [{ prefs: {} }, { lists: [] }, { rules: {} }]) {
      const raw = { app_name: "ResolvIA", ...o };
      assert.deepEqual(parseImport(Buffer.from(JSON.stringify(raw))), raw);
    }
  });

  // 2.175.0 (RE-F10): o arquivo de outro programa era aceito, e os nomes, as cores e os pontos da casa sumiam
  it("2.175.0: refuses a file without the name of the app, or with another one, even with prefs, lists or rules in it", () => {
    const recusa = { code: "invalid_format", message: "Este arquivo não é um backup do ResolvIA. Escolha o arquivo de um Exportar ou de um backup." };
    for (const raw of [{ prefs: {} }, { app_name: "EconomIA", lists: [], prefs: {} }, { app_name: "", rules: {} }, { app_name: ["ResolvIA"], rules: {} }]) {
      assert.throws(() => parseImport(Buffer.from(JSON.stringify(raw)), "x.json"), recusa, JSON.stringify(raw));
      assert.throws(() => parseImport(makeZip([{ name: "resolvia.json", data: JSON.stringify(raw) }]), "x.zip"), recusa, "no .zip também");
    }
  });
});

// 2.175.0 (RE-F05): o backup levava o Somente dias úteis, e a leitura do arquivo o perdia sem avisar
describe("2.175.0: each repetition comes back whole from the backup", () => {
  it("export, import and compare: the business days, the fixed ones, the time and the ones done", () => {
    const base = { entity_id: "todo.casa", match: null, description: null, completed_at: null, reopen_at: null, due_time: null, created_at: 1000 };
    const rules = {
      a: { ...base, id: "a", uid: "u1", summary: "Pagar condomínio", days: null, tipo: "mes", dia: 5, uteis: true },
      b: { ...base, id: "b", uid: "u2", summary: "Lixo reciclável", days: null, tipo: "semana", dias: [1, 4], uteis: true, completed_at: 2000, reopen_at: 3000, next_due: "2026-12-31", due_time: "2026-12-28T08:00:00", feita_prazo: "2026-12-28T08:00:00" },
      c: { ...base, id: "c", uid: "u3", summary: "Regar as plantas", days: 3, uteis: true, description: "Com adubo" },
      d: { ...base, id: "d", uid: null, match: "Varrer a sala", summary: "Varrer a sala", days: 7 },
    };
    const store = new Store(tmpDir(), fakeLog());
    store.data.rules = structuredClone(rules);
    const volta = normalize(parseImport(backupZip(snapshot(store, [], "x"), "x"), "resolvia.zip"), true);
    assert.deepEqual(volta.rules, rules);
  });
});

describe("Backups in the share folder", () => {
  const zip = () => zipStream(backupFiles({ app_name: "ResolvIA", prefs: { app: {} }, lists: [], rules: {} }, "x"));

  it("saves with the date and time in the name, never overwriting", async (t) => {
    t.mock.timers.enable({ apis: ["Date"], now: NOW });
    const dir = path.join(tmpDir("resolvia-share-"), "resolvia");
    const b = new Backups({ dir });
    assert.deepEqual(await b.save(zip()), { name: "resolvia-2026-11-02-0930.zip", folder: "share/resolvia" });
    assert.equal((await b.save(zip())).name, "resolvia-2026-11-02-0930-2.zip");
    assert.equal((await b.save(zip())).name, "resolvia-2026-11-02-0930-3.zip");
    assert.equal(fs.readdirSync(dir).length, 3);
    assert.deepEqual(b.read("resolvia-2026-11-02-0930.zip"), { app_name: "ResolvIA", prefs: { app: {} }, lists: [], rules: {} });
  });

  // 2.175.0 (RE-F02): o disco que enche no meio deixava um .zip cortado na lista dos backups
  it("2.175.0: a backup that stops in the middle (the disk full, an attachment that left) leaves nothing, and the old ones stay", async () => {
    const dir = tmpDir("resolvia-share-");
    const b = new Backups({ dir });
    await b.save(zip());
    const antes = fs.readdirSync(dir);
    const para = (err) => ({ size: 10, write: async (out) => { await out(Buffer.from("PK")); throw err; } });
    await assert.rejects(b.save(para(Object.assign(new Error("ENOSPC: no space left on device, write"), { code: "ENOSPC" }))), { code: "no_space", message: "O disco do Home Assistant está cheio. Apague backups antigos em Configurações › Sistema › Backups e tente de novo." });
    await assert.rejects(b.save(para(new Error("Um anexo mudou"))), /Um anexo mudou/);
    assert.deepEqual(fs.readdirSync(dir), antes);
    // the power that went in the middle of one: what it left goes at the next start; the backups and the other files stay
    fs.writeFileSync(path.join(dir, ".backup-0a1b2c3d.parte"), "PK");
    fs.writeFileSync(path.join(dir, ".backup-meu.parte"), "x");
    b.limpar();
    assert.deepEqual(fs.readdirSync(dir).sort(), [".backup-meu.parte", ...antes].sort());
    new Backups({ dir: path.join(dir, antes[0], "nada") }).limpar(); // no folder to look at: nothing happens
  });

  it("revisão: keeps the last 10 (the PADROES.md); the older ones go, the other files stay", async () => {
    const dir = tmpDir("resolvia-share-");
    const b = new Backups({ dir });
    assert.equal(MAX_BACKUPS, 10);
    const velho = (i) => `resolvia-2026-01-${String(i + 1).padStart(2, "0")}-0900.zip`;
    for (let i = 0; i < 11; i++) {
      fs.writeFileSync(path.join(dir, velho(i)), "x");
      fs.utimesSync(path.join(dir, velho(i)), 2000 + i, 2000 + i);
    }
    fs.writeFileSync(path.join(dir, "outro.zip"), "x");
    fs.mkdirSync(path.join(dir, "resolvia-pasta.zip")); // the oldest, and it can't go (a folder): it stays, without an error
    fs.utimesSync(path.join(dir, "resolvia-pasta.zip"), 1000, 1000);
    const novo = (await b.save(zip())).name;
    const ficou = b.list().backups.map((x) => x.name);
    assert.deepEqual(ficou, [novo, ...[10, 9, 8, 7, 6, 5, 4, 3, 2].map(velho), "resolvia-pasta.zip"]);
    assert.ok(fs.existsSync(path.join(dir, "outro.zip")), "not a backup of the app: stays");
  });

  it("lists only backups, newest first, with size", () => {
    const dir = tmpDir("resolvia-share-");
    const b = new Backups({ dir, folderLabel: "share/x" });
    for (const [name, at] of [["resolvia-a.zip", 1000], ["resolvia-b.zip", 3000], ["resolvia-c.zip", 2000], ["outro.zip", 9000], ["resolvia-x.json", 9000], ["resolvia-.zip", 9000]]) {
      fs.writeFileSync(path.join(dir, name), "12345");
      fs.utimesSync(path.join(dir, name), at, at);
    }
    const out = b.list();
    assert.equal(out.available, true);
    assert.equal(out.folder, "share/x");
    assert.deepEqual(out.backups.map((x) => x.name), ["resolvia-b.zip", "resolvia-c.zip", "resolvia-a.zip"]);
    assert.equal(out.backups[0].size, 5);
    assert.equal(out.backups[0].date, 3000 * 1000);
  });

  it("2.185.0: less than 2 GB free in the folder: sem_espaco, for the Criar backup sozinho to wait; the button still works", async () => {
    const dir = tmpDir("resolvia-share-");
    let livre = 1.9e9;
    const b = new Backups({ dir, livre: (d) => (assert.equal(d, dir), livre) });
    assert.deepEqual([b.list().sem_espaco, b.list().available, b.falta()], [true, true, true]);
    await b.save(zip());
    assert.equal(b.list().backups.length, 1);
    livre = 2e9;
    assert.equal("sem_espaco" in b.list(), false);
    const calado = new Backups({ dir, livre: () => { throw new Error("ENOSYS: function not implemented, statfs"); } });
    assert.equal(calado.semEspaco(), false, "without an answer, there is space");
    const { bavail, bsize } = fs.statfsSync(dir); // the real question to the system, about the disk of the test
    assert.equal(new Backups({ dir }).semEspaco(), bavail * bsize < 2e9);
    assert.equal(new Backups({ dir: path.join(dir, "nada") }).semEspaco(), false);
  });

  it("reads a backup back, refusing names outside the folder", () => {
    const dir = tmpDir("resolvia-share-");
    const b = new Backups({ dir });
    const snap = { app_name: "ResolvIA", prefs: { app: { accent: "rosa" } }, lists: [], rules: {} };
    fs.writeFileSync(path.join(dir, "resolvia-teste.zip"), backupZip(snap, "x"));
    assert.deepEqual(b.read("resolvia-teste.zip"), snap);
    for (const name of ["../resolvia-teste.zip", "resolvia-../../etc.zip", "outro.zip", "", null, undefined]) {
      assert.throws(() => b.read(name), { code: "invalid_format" }, String(name));
    }
    assert.throws(() => b.read("resolvia-sumiu.zip"), { code: "not_found" });
  });

  it("says when the share folder is not available", async () => {
    const blocker = path.join(tmpDir(), "share-is-a-file");
    fs.writeFileSync(blocker, "x");
    const b = new Backups({ dir: path.join(blocker, "resolvia") });
    assert.equal(b.available(), false);
    assert.deepEqual(b.list(), { available: false, folder: "share/resolvia", backups: [] });
    await assert.rejects(b.save(zip()), { code: "no_share" });
  });

  it("fileStamp is local date and time to the minute", () => {
    assert.equal(fileStamp(local(2026, 1, 5, 7, 8, 59)), "2026-01-05-0708");
  });
});

// 2.175.0 (RE-F02): três manuais em PDF saíam no Exportar (36 MB) e não voltavam: o arquivo do Importar vai direto para o disco
describe("2.175.0: receberArquivo (the file of Importar goes to the disk piece by piece)", () => {
  /** A request: its pieces, how many were read and whether it was closed. */
  const pedido = (n, bytes = 1000) => {
    const req = { lidos: 0, fechado: false, destroy() { this.fechado = true; } };
    req[Symbol.asyncIterator] = async function* () {
      for (let i = 0; i < n && !req.fechado; i++) {
        req.lidos++;
        yield Buffer.alloc(bytes, i);
      }
    };
    return req;
  };

  it("keeps the whole file, in order", async () => {
    const f = path.join(tmpDir(), "a.tmp");
    assert.equal(await receberArquivo(pedido(5), f, 5000), 5000);
    assert.ok(fs.readFileSync(f).equals(Buffer.concat([0, 1, 2, 3, 4].map((i) => Buffer.alloc(1000, i)))));
  });

  it("past the limit nothing else is written, but it is read to the end (the answer reaches the browser); far past it, closed", async () => {
    const f = path.join(tmpDir(), "a.tmp");
    const req = pedido(7);
    assert.equal(await receberArquivo(req, f, 2000), 7000);
    assert.deepEqual([fs.statSync(f).size, req.lidos, req.fechado], [2000, 7, false]);
    const enorme = pedido(100);
    await receberArquivo(enorme, f, 2000);
    assert.deepEqual([enorme.lidos, enorme.fechado], [9, true]);
  });

  it("the disk that does not take it: read to the end too, and then what went wrong; the full one says what to do", async () => {
    const req = pedido(4);
    await assert.rejects(receberArquivo(req, path.join(tmpDir(), "não", "existe.tmp"), 9000), { code: "ENOENT" });
    assert.equal(req.lidos, 4);
    assert.match(erroDoDisco({ code: "EDQUOT" }).message, /^O disco do Home Assistant está cheio\. Apague backups antigos em Configurações › Sistema › Backups e tente de novo\.$/);
  });

  it("parseImport reads from the disk: the attachments one at a time, only when each one is put back; bigger than 15 MB stay out", () => {
    const dir = tmpDir();
    const snap = { app_name: "ResolvIA", prefs: {}, lists: [], rules: {} };
    const jpg = (n) => Buffer.concat([Buffer.from([0xff, 0xd8, 0xff, 0xe0]), Buffer.alloc(n, 7)]);
    const f = path.join(dir, "resolvia.zip");
    fs.writeFileSync(f, makeZip([{ name: "resolvia.json", data: JSON.stringify(snap) }, { name: "fotos/0123456789abcdef.jpg", data: jpg(500) }, { name: "fotos/1123456789abcdef.jpg", data: jpg(MAX_ANEXO) }]));
    const raw = parseImport(f, "x.zip");
    assert.deepEqual(raw, snap);
    assert.deepEqual(raw.fotos_do_zip.map((p) => p.name), ["0123456789abcdef.jpg"]);
    assert.ok(raw.fotos_do_zip[0].data.equals(jpg(500)));
    fs.rmSync(f);
    assert.throws(() => raw.fotos_do_zip[0].data, { code: "ENOENT" }, "nothing of it was in the memory");
    fs.writeFileSync(f, JSON.stringify(snap));
    assert.deepEqual(parseImport(f, "resolvia.json"), snap);
  });
});

describe("Versões anteriores", () => {
  const write = (dir, name, obj) => fs.writeFileSync(path.join(dir, name), typeof obj === "string" ? obj : JSON.stringify(obj));

  it("lists the copies newest first, with when, why and how much", () => {
    const dir = tmpDir("resolvia-versoes-");
    write(dir, "resolvia-20261102-093000-auto.json", { prefs: { lists: { "todo.a": {}, "todo.b": {} } }, rules: { r: {} } });
    write(dir, "resolvia-20261102-101500-antes-de-importar.json", { prefs: {}, rules: {} });
    write(dir, "resolvia-20261101-235959.json", {});
    write(dir, "resolvia-20261103-000000-quebrado.json", "{broken");
    write(dir, "outro.json", {});
    write(dir, "resolvia-2026-auto.json", {});
    assert.deepEqual(listVersions(dir), [
      { name: "resolvia-20261102-101500-antes-de-importar.json", when: local(2026, 11, 2, 10, 15, 0).getTime(), reason: "antes-de-importar", lists: 0, rules: 0 },
      { name: "resolvia-20261102-093000-auto.json", when: local(2026, 11, 2, 9, 30, 0).getTime(), reason: "auto", lists: 2, rules: 1 },
      { name: "resolvia-20261101-235959.json", when: local(2026, 11, 1, 23, 59, 59).getTime(), reason: "auto", lists: 0, rules: 0 },
    ]);
  });

  it(
    "copies made in the same second are listed newest first",
    (t) => {
      t.mock.timers.enable({ apis: ["setTimeout", "Date"], now: local(2026, 11, 2, 9, 30, 0).getTime() });
      const store = new Store(tmpDir("resolvia-data-"), fakeLog());
      store.flush();
      store.version("antes-de-restaurar", true);
      t.mock.timers.tick(300);
      store.version("antes-de-importar", true);
      assert.deepEqual(listVersions(store.versionsDir).map((v) => v.reason), ["antes-de-importar", "antes-de-restaurar"]);
    },
  );

  it("no folder: no versions", () => {
    assert.deepEqual(listVersions(path.join(tmpDir(), "nada")), []);
  });

  it("reads a version, refusing other names", () => {
    const dir = tmpDir("resolvia-versoes-");
    write(dir, "resolvia-20261102-093000-auto.json", { prefs: { app: { accent: "azul" } } });
    assert.deepEqual(readVersion(dir, "resolvia-20261102-093000-auto.json"), { prefs: { app: { accent: "azul" } } });
    for (const name of ["../resolvia.json", "resolvia-20261102-093000-../../x.json", "x.json", null]) assert.throws(() => readVersion(dir, name), { code: "invalid_format" });
    assert.throws(() => readVersion(dir, "resolvia-20261102-093001-auto.json"), { code: "not_found" });
  });

  it("the copies the Store makes are the ones listed (same name format)", (t) => {
    t.mock.timers.enable({ apis: ["setTimeout", "Date"], now: local(2026, 11, 2, 9, 30, 0).getTime() });
    const dir = tmpDir("resolvia-data-");
    const store = new Store(dir, fakeLog());
    store.setListPrefs("todo.casa", { name: "Casa" });
    store.flush();
    const name = store.version("antes-de-restaurar", true);
    assert.match(name, VERSION_RE);
    const [v] = listVersions(store.versionsDir);
    assert.deepEqual(v, { name, when: local(2026, 11, 2, 9, 30, 0).getTime(), reason: "antes-de-restaurar", lists: 1, rules: 0 });
    assert.deepEqual(readVersion(store.versionsDir, name).prefs.lists, { "todo.casa": { name: "Casa" } });
  });
});
