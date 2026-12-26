// Dados: exports (JSON, CSV, ZIP), backups in the share folder, imports and
// the list of automatic versions, the same set the other apps offer.
// The items live in the Home Assistant to-do lists; the files carry a copy of
// them next to the app's own data (list names, colors, repeating tasks).
import fs from "node:fs";
import crypto from "node:crypto";
import path from "node:path";
import { fonte, openZip } from "./zip.js";
import { taskKey as taskKeyOf, versionKey } from "./store.js";
import { rotulo } from "./repete.js";

const pad = (n) => String(n).padStart(2, "0");
const BACKUP_RE = /^resolvia-[\w-]+\.zip$/;
export const MAX_BACKUPS = 10; // Backup na pasta share: os últimos 10 (o PADROES.md)
export const VERSION_RE = /^resolvia-(\d{8})-(\d{6})(\d{3})?-?([\w-]*)\.json$/;

export const fileStamp = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}-${pad(d.getHours())}${pad(d.getMinutes())}`;
const dateTime = (ms) => {
  const d = new Date(ms);
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
};
const dueText = (due) => {
  if (!due) return "";
  if (/^\d{4}-\d{2}-\d{2}$/.test(due)) return `${due.slice(8, 10)}/${due.slice(5, 7)}/${due.slice(0, 4)}`;
  const t = Date.parse(due);
  return Number.isFinite(t) ? dateTime(t) : due;
};
const csvCell = (v) => {
  const s = String(v == null ? "" : v);
  return /[";\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

/**
 * Everything: the app data plus every list with its items. 2.176.0: idades ({todo.x: {uid: ms}}, lib/ages.js), since when
 * each pending item is there, and historico (lib/historico.js), what the charts tell: Restaurar gives both back.
 */
export function snapshot(store, lists, version, { idades = {}, historico = null } = {}) {
  return {
    app_name: "ResolvIA",
    app_version: version,
    exported_at: new Date().toISOString(),
    prefs: store.data.prefs,
    rules: store.data.rules,
    points: store.data.points,
    rooms: store.data.rooms || {},
    equips: store.data.equips || {},
    ext: store.data.ext || {},
    photos: store.data.photos || {}, // 2.81.0: which photos are of which task (the files stay in /data/fotos)
    anexos: store.data.anexos || {}, // 2.161.0: the name each attachment had and when it came
    dues: store.data.dues || {},
    notas: store.data.notas || {}, // 2.166.0: the notes the app keeps for the lists without notes
    passos: store.data.passos || {}, // 2.188.0
    lists: lists.map((l) => ({
      entity_id: l.entity_id,
      name: l.name,
      ...(l.ha_name && l.ha_name !== l.name ? { ha_name: l.ha_name } : {}),
      items: l.items.map((i) => {
        const o = { uid: i.uid, summary: i.summary, status: i.status };
        if (i.due) o.due = i.due;
        if (i.description) o.description = i.description;
        const em = i.status !== "completed" && (idades[l.entity_id] || {})[i.uid];
        if (em) o.desde = new Date(em).toISOString();
        return o;
      }),
    })),
    ...(historico ? { historico } : {}),
  };
}

const ruleOf = (snap, entityId, item) => Object.values(snap.rules || {}).find((r) => r.entity_id === entityId && (r.uid === item.uid || (!r.uid && r.match === item.summary)));

/** For Excel: ";" separated, with BOM, one row per item. */
export function toCSV(snap) {
  const rows = [["Lista", "Item", "Situação", "Prazo", "Notas", "Repete", "Pontos"]];
  const pts = (id, summary) => {
    const map = (snap.points || {})[id] || {};
    return map[taskKeyOf(summary)] || "";
  };
  for (const l of snap.lists) {
    for (const i of l.items) {
      const r = ruleOf(snap, l.entity_id, i);
      rows.push([l.name, i.summary, i.status === "completed" ? "concluído" : "pendente", dueText(i.due), i.description || "", r ? (r.tipo ? rotulo(r) : `${r.days} ${r.days === 1 ? "dia" : "dias"} depois de concluir`) : "", pts(l.entity_id, i.summary)]);
    }
  }
  return Buffer.from("﻿" + rows.map((r) => r.map(csvCell).join(";")).join("\r\n") + "\r\n", "utf8");
}

/** One text file per list, as a checklist. */
function listText(l) {
  const line = (i) => `- [${i.status === "completed" ? "x" : " "}] ${i.summary}${i.due ? ` (prazo ${dueText(i.due)})` : ""}${i.description ? `\n      ${i.description.replace(/\n/g, "\n      ")}` : ""}`;
  return `# ${l.name}\n\n${l.items.map(line).join("\n")}\n`;
}

const safeName = (name) =>
  (name || "Lista")
    .replace(/[\\/:*?"<>|\u0000-\u001f]/g, "-")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 60) || "Lista";

// 2.82.0: the photos of the tasks go in the .zip (the folder fotos) and come back on Importar and Restaurar
// 2.161.0 (Anexos): the PNGs and the PDFs too, in the same folder; each one checked by what it is (not by the name)
const PHOTO_FILE = /^fotos\/([a-f0-9]{16}\.(jpg|png|pdf))$/;
/** The kind of a file by its first bytes: "jpg", "png", "pdf" or null. */
export function tipoDoArquivo(d) {
  if (!Buffer.isBuffer(d) || d.length < 4) return null;
  if (d[0] === 0xff && d[1] === 0xd8) return "jpg";
  if (d[0] === 0x89 && d[1] === 0x50 && d[2] === 0x4e && d[3] === 0x47 && d[4] === 0x0d && d[5] === 0x0a && d[6] === 0x1a && d[7] === 0x0a) return "png";
  if (d.subarray(0, 5).toString("latin1") === "%PDF-") return "pdf";
  return null;
}

/** The files of the .zip, for zipStream (lib/zip.js). photos: [{name, path, size}], each one read only when its turn comes. */
export function backupFiles(snap, version, photos = []) {
  const files = [
    { name: "resolvia.json", data: JSON.stringify(snap, null, 1) },
    { name: "resolvia.csv", data: toCSV(snap) },
  ];
  const used = new Set();
  for (const l of snap.lists) {
    let base = safeName(l.name);
    for (let n = 2; used.has(base.toLowerCase()); n++) base = `${safeName(l.name)} ${n}`;
    used.add(base.toLowerCase());
    files.push({ name: `listas/${base}.md`, data: listText(l) });
  }
  for (const p of photos) if (p && PHOTO_FILE.test(`fotos/${p.name}`) && (p.path || Buffer.isBuffer(p.data))) files.push({ ...p, name: `fotos/${p.name}` });
  files.push({
    name: "LEIA-ME.txt",
    data:
      `Backup do ResolvIA ${version} criado em ${dateTime(Date.now())}.\n` +
      "resolvia.json tem tudo: as listas com os itens (prazo, notas, concluídos), os nomes, cores e ícones\n" +
      "das listas, as repetições e o histórico dos Gráficos; resolvia.csv abre no Excel; a pasta listas tem um arquivo de texto por lista;\n" +
      "a pasta fotos tem os anexos dos itens (as fotos e os PDFs).\n" +
      "Para restaurar: Mais › Configurações › Dados › Importar, e escolha este .zip. Os itens que faltarem voltam para as listas.\n",
  });
  return files;
}

export const MAX_ANEXO = 15 * 1024 * 1024; // each attachment (the server and the screen say the same)
const MAX_DADOS = 100 * 1024 * 1024; // the .json, read whole (a house has a few MB)
const MAX_ABERTO = 4 * 1024 ** 3; // the .zip open: what a .zip holds
const naoEBackup = () => Object.assign(new Error("Este arquivo não é um backup do ResolvIA. Escolha o arquivo de um Exportar ou de um backup."), { code: "invalid_format" });

/**
 * 2.175.0: a file that comes in a request, to the disk piece by piece (never whole in the memory). Past max, or with the
 * disk full, nothing else is kept, but it is read to the end, so the answer reaches the browser (closing mid-upload made it
 * see a broken connection); far too big: close. -> its size. Throws what went wrong on the disk.
 */
export async function receberArquivo(req, file, max) {
  let size = 0;
  let falha = null;
  const fh = await fs.promises.open(file, "w", 0o600).catch((err) => void (falha = err));
  try {
    for await (const c of req) {
      size += c.length;
      if (size > max * 4) req.destroy();
      if (size <= max && !falha) await fh.appendFile(c).catch((err) => void (falha = err));
    }
  } finally {
    if (fh) await fh.close();
  }
  if (falha) throw erroDoDisco(falha);
  return size;
}

/** What to say when the disk is full; the others, as they came. */
export const erroDoDisco = (err) => (["ENOSPC", "EDQUOT"].includes(err.code) ? Object.assign(new Error("O disco do Home Assistant está cheio. Apague backups antigos em Configurações › Sistema › Backups e tente de novo."), { code: "no_space" }) : err);

/**
 * A .zip backup or a .json file, in the memory or on the disk (its path) -> the raw snapshot. 2.175.0: the attachments of
 * the .zip (fotos_do_zip) are only read one at a time, when the server puts each one back (data).
 */
export function parseImport(x, fileName = "") {
  try {
    return abrirCopia(x, fileName);
  } catch (err) {
    // 2.176.0: o que o lib/zip.js diz do arquivo (com senha, incompleto) é para a pessoa: ganha um code (lib/frase.js)
    throw err.code || err.name !== "Error" ? err : Object.assign(err, { code: "invalid_format" });
  }
}
function abrirCopia(x, fileName) {
  let text;
  let fotos = [];
  const f = fonte(x);
  const isZip = f.size > 3 && f.ler(0, 2).toString("latin1") === "PK";
  if (isZip || /\.zip$/i.test(fileName)) {
    const entries = openZip(x, { maxTotal: MAX_ABERTO }).filter((e) => !e.name.startsWith("__MACOSX/") && !path.basename(e.name).startsWith("._"));
    const entry = entries.find((e) => path.basename(e.name) === "resolvia.json") || entries.find((e) => /\.json$/i.test(e.name));
    if (!entry || entry.size > MAX_DADOS) throw naoEBackup();
    text = entry.data().toString("utf8");
    fotos = entries
      .map((e) => [PHOTO_FILE.exec(e.name), e])
      .filter(([m, e]) => m && e.size <= MAX_ANEXO && tipoDoArquivo(e.comeco(16)) === m[2])
      .map(([m, e]) => ({ name: m[1], get data() { return e.data(); } }));
  } else {
    if (f.size > MAX_DADOS) throw naoEBackup();
    text = f.ler(0, f.size).toString("utf8");
  }
  let raw;
  try {
    raw = JSON.parse(text.replace(/^﻿/, ""));
  } catch (e) {
    throw naoEBackup();
  }
  // 2.175.0: só o arquivo do ResolvIA (o app_name, em todo Exportar e backup desde a primeira versão deles): o de outro
  // programa com prefs, lists ou rules trocava os nomes, as cores e os pontos da casa por nada
  if (!raw || typeof raw !== "object" || raw.app_name !== "ResolvIA" || !("prefs" in raw || "lists" in raw || "rules" in raw)) throw naoEBackup();
  // the photos of the .zip, out of the way of the data (not written with it): the server puts the files back
  if (fotos.length) Object.defineProperty(raw, "fotos_do_zip", { value: fotos, enumerable: false });
  return raw;
}

// ------------------------------------------------------------------ share folder

/** 2.185.0 (o PADROES.md): with less than this free in the folder, the Criar backup sozinho waits: it never fills the disk. */
const LIVRE_MIN = 2e9;
const livreEm = (dir) => {
  const { bavail, bsize } = fs.statfsSync(dir);
  return bavail * bsize;
};

export class Backups {
  /** livre(dir): the bytes free in the folder (the tests give another). */
  constructor({ dir, folderLabel = "share/resolvia", livre = livreEm }) {
    this.dir = dir;
    this.folderLabel = folderLabel;
    this.livre = livre;
  }

  /** 2.175.0: what a backup cut in the middle (the power went) left in the folder goes. */
  limpar() {
    if (!this.available()) return;
    for (const f of fs.readdirSync(this.dir)) if (/^\.backup-[a-f0-9]{8}\.parte$/.test(f)) fs.rmSync(path.join(this.dir, f), { force: true });
  }

  available() {
    try {
      fs.mkdirSync(this.dir, { recursive: true });
      fs.accessSync(this.dir, fs.constants.W_OK);
      return true;
    } catch (e) {
      return false;
    }
  }

  list() {
    if (!this.available()) return { available: false, folder: this.folderLabel, backups: [] };
    const backups = fs
      .readdirSync(this.dir)
      .filter((f) => BACKUP_RE.test(f))
      .map((name) => {
        const st = fs.statSync(path.join(this.dir, name));
        return { name, size: st.size, date: st.mtimeMs };
      })
      .sort((a, b) => b.date - a.date);
    return { available: true, folder: this.folderLabel, backups, ...(this.semEspaco() ? { sem_espaco: true } : {}) };
  }

  /** 2.185.0: less than 2 GB free in the folder (without an answer from the system, there is space). */
  semEspaco() {
    try {
      return this.livre(this.dir) < LIVRE_MIN;
    } catch (e) {
      return false;
    }
  }

  /** 2.183.0, Criar backup sozinho: a pasta deixa gravar e não há nenhum dos últimos 7 dias. */
  falta(agora = Date.now()) {
    const { available, backups } = this.list();
    return available && !backups.some((b) => agora - b.date < 7 * 86400000);
  }

  /** zip: what zipStream gives (lib/zip.js). The file only gets its name when it is whole: a full disk leaves no broken backup in the list. */
  async save(zip) {
    if (!this.available()) throw Object.assign(new Error("O app não consegue gravar na pasta do Home Assistant onde ficam os backups. Confira se há espaço livre e reinicie o ResolvIA em Configurações › Aplicativos do Home Assistant."), { code: "no_share" });
    const parte = path.join(this.dir, `.backup-${crypto.randomBytes(4).toString("hex")}.parte`);
    let name;
    try {
      const fh = await fs.promises.open(parte, "w");
      try {
        await zip.write((b) => fh.appendFile(b));
      } finally {
        await fh.close();
      }
      name = `resolvia-${fileStamp()}.zip`;
      for (let n = 2; fs.existsSync(path.join(this.dir, name)); n++) name = `resolvia-${fileStamp()}-${n}.zip`;
      fs.renameSync(parte, path.join(this.dir, name));
    } catch (err) {
      fs.rmSync(parte, { force: true });
      throw erroDoDisco(err);
    }
    // ficam os últimos 10 (o PADROES.md); os mais velhos saem (cada um leva as fotos: a pasta share enchia)
    for (const old of this.list().backups.filter((b) => b.name !== name).slice(MAX_BACKUPS - 1)) {
      try {
        fs.rmSync(path.join(this.dir, old.name), { force: true });
      } catch (e) {
        /* fica para o próximo */
      }
    }
    return { name, folder: this.folderLabel };
  }

  read(name) {
    if (!BACKUP_RE.test(name || "")) throw Object.assign(new Error("Backup inválido."), { code: "invalid_format" });
    const full = path.join(this.dir, name);
    if (!fs.existsSync(full)) throw Object.assign(new Error("Esse backup não existe mais."), { code: "not_found" });
    return parseImport(full, name);
  }
}

// ------------------------------------------------------------------ versions

export function listVersions(dir) {
  if (!fs.existsSync(dir)) return [];
  const out = [];
  // newest first, by when they were made (two in the same second: the later one first)
  const names = fs.readdirSync(dir).sort((a, b) => versionKey(b).localeCompare(versionKey(a)) || b.localeCompare(a));
  for (const name of names) {
    const m = VERSION_RE.exec(name);
    if (!m) continue;
    try {
      const d = JSON.parse(fs.readFileSync(path.join(dir, name), "utf8"));
      const [, ymd, hms, ms, reason] = m;
      const at = new Date(+ymd.slice(0, 4), +ymd.slice(4, 6) - 1, +ymd.slice(6, 8), +hms.slice(0, 2), +hms.slice(2, 4), +hms.slice(4, 6), +(ms || 0)).getTime();
      const v = { name, when: at, reason: reason || "auto", lists: Object.keys((d.prefs && d.prefs.lists) || {}).length, rules: Object.keys(d.rules || {}).length };
      // 2.107.0: the copy of before Começar do zero has the items of the lists (restoring brings the pending ones back)
      if (Array.isArray(d.lists)) v.items = d.lists.reduce((n, l) => n + (Array.isArray(l && l.items) ? l.items.filter((i) => i && i.status !== "completed").length : 0), 0);
      out.push(v);
    } catch (e) {
      /* skip broken file */
    }
  }
  return out;
}

export function readVersion(dir, name) {
  if (!VERSION_RE.test(name || "")) throw Object.assign(new Error("Versão inválida."), { code: "invalid_format" });
  const full = path.join(dir, name);
  if (!fs.existsSync(full)) throw Object.assign(new Error("Essa versão não existe mais."), { code: "not_found" });
  return JSON.parse(fs.readFileSync(full, "utf8"));
}
