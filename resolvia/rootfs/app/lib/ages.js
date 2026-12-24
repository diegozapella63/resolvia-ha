// Sugestões: how long each pending item has been on its list. Home Assistant
// doesn't keep when an item was created, so the app notes the first time it
// sees each pending item (/data/idades.json). Items already on the lists when
// this started count from that day. A completed item leaves the file; if it
// comes back (reopened, repeated), it counts again from then. 2.159.0: inicio, since when it notes (the Idade das
// pendências says «desde» for the items it found already there); a file of before gets its oldest one.
import fs from "node:fs";
import path from "node:path";

const pad = (n) => String(n).padStart(2, "0");
const stamp = (d = new Date()) => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}-${pad(d.getHours())}${pad(d.getMinutes())}${pad(d.getSeconds())}`;

export class Ages {
  constructor({ dir, log }) {
    this.file = path.join(dir, "idades.json");
    this.log = log;
    this.map = {}; // entity_id -> {uid: first seen (ms)}
    this.inicio = 0; // since when (ms)
    this.timer = null;
    this.bad = false; // o idades.json que não abre ainda está no lugar, sem cópia ao lado
    let why = "";
    try {
      const raw = JSON.parse(fs.readFileSync(this.file, "utf8"));
      if (raw && typeof raw === "object" && raw.itens && typeof raw.itens === "object") {
        for (const [id, uids] of Object.entries(raw.itens)) {
          if (!/^todo\.[a-z0-9_]+$/.test(id) || !uids || typeof uids !== "object") continue;
          const clean = {};
          for (const [uid, at] of Object.entries(uids)) if (Number.isFinite(at)) clean[uid] = at;
          this.map[id] = clean;
        }
        this.inicio = Number.isFinite(raw.inicio) ? raw.inicio : 0;
      } else why = "não é o arquivo das idades";
    } catch (err) {
      if (err.code !== "ENOENT") why = err.message; // sem o arquivo: a primeira vez
    }
    // um arquivo que não abre (cortado, sem permissão) vai para o lado antes de a primeira gravação pôr outro no lugar
    if (!this.inicio) {
      const vistos = Object.values(this.map).flatMap((m) => Object.values(m));
      this.inicio = vistos.length ? Math.min(...vistos) : 0; // gravado na próxima mudança; sem nada, o da primeira vez
    }
    if (why) {
      this.bad = true;
      const kept = this._keepBad();
      this.log.warn(`Não consegui ler ${this.file}: ${why}. ${kept ? `Ele ficou guardado em ${path.basename(kept)}.` : "Não deu para guardar uma cópia dele: nada é salvo por cima."}`);
    }
  }

  /** Move o idades.json que não abre para o lado (idades.json.ilegivel-<data>); devolve o caminho, ou null. */
  _keepBad() {
    let name = `${this.file}.ilegivel-${stamp()}`;
    for (let n = 2; fs.existsSync(name); n++) name = `${this.file}.ilegivel-${stamp()}-${n}`;
    try {
      fs.renameSync(this.file, name);
    } catch (e) {
      return null;
    }
    this.bad = false;
    return name;
  }

  /**
   * The current items of a list (from todo/item/subscribe). voltaram (2.176.0): the ones Restaurar put back, Map uid → since
   * when each was on its list (0: the copy doesn't say).
   */
  track(id, items, now = Date.now(), voltaram = null) {
    if (!this.inicio) this.inicio = now;
    const before = this.map[id] || {};
    const next = {};
    let changed = false;
    for (const i of items || []) {
      if (!i || !i.uid || i.status === "completed") continue;
      if (before[i.uid]) next[i.uid] = before[i.uid];
      else {
        next[i.uid] = (voltaram && voltaram.get(i.uid)) || now;
        this.inicio = Math.min(this.inicio, next[i.uid]);
        changed = true;
      }
    }
    if (!changed && Object.keys(before).length !== Object.keys(next).length) changed = true;
    if (!changed) return;
    if (Object.keys(next).length) this.map[id] = next;
    else delete this.map[id];
    this._save();
  }

  all() {
    return this.map;
  }

  /** 2.175.0: lists whose entity_id changed in Home Assistant ({old: new}): each item keeps the day it was first seen. */
  renameLists(troca) {
    if (!Object.keys(this.map).some((id) => Object.hasOwn(troca, id))) return;
    const out = {};
    for (const [id, uids] of Object.entries(this.map)) {
      const m = (out[Object.hasOwn(troca, id) ? troca[id] : id] ||= {});
      for (const [uid, at] of Object.entries(uids)) m[uid] = Math.min(at, m[uid] || at);
    }
    this.map = out;
    this._save();
  }

  _save() {
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.flush(), 2000);
  }

  flush() {
    clearTimeout(this.timer);
    this.timer = null;
    if (this.bad && !this._keepBad()) {
      this.log.warn(`Não gravei ${this.file}: o arquivo que não abre ainda não foi guardado.`);
      return;
    }
    try {
      const tmp = `${this.file}.tmp`;
      fs.writeFileSync(tmp, JSON.stringify({ versao: 1, inicio: this.inicio, itens: this.map }));
      fs.renameSync(tmp, this.file);
    } catch (err) {
      this.log.warn(`Não consegui gravar ${this.file}: ${err.message}`);
    }
  }
}
