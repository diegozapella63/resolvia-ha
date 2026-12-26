// "Repeat N days after completion" and, since 2.119.0, the fixed ones on the calendar (lib/repete.js: every Monday,
// every 5th). Watches every to-do list; when an item with a rule gets completed, it is scheduled to come back (status
// needs_action): N days later, or on the next day of the calendar (with the deadlines on, the day after it was done,
// already with that next day as the deadline). If the completed item was deleted meanwhile, it is created again.
import crypto from "node:crypto";
import { EventEmitter } from "node:events";
import { fixa, seguinte, diasEntre, voltaDepois } from "./repete.js";
import { taskKey } from "./store.js";

const F = { CREATE: 1, DELETE: 2, UPDATE: 4, DUE_DATE: 16, DUE_DATETIME: 32, DESCRIPTION: 64 };
const has = (features, flag) => ((features || 0) & flag) === flag;
const pad = (n) => String(n).padStart(2, "0");
const ymd = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const RETRY_MS = 5 * 60 * 1000;

/** The kind of a rule: N days after done (days, no tipo) or a fixed one (tipo with dias or dia, days null). */
function comoRepete(rule, fx, n) {
  for (const k of ["tipo", "dias", "dia", "mes", "cada", "desde"]) delete rule[k];
  if (!fx) {
    rule.days = n;
    delete rule.next_due;
    return;
  }
  rule.days = null;
  Object.assign(rule, fx);
}

export class Recurring extends EventEmitter {
  constructor({ ha, store, log, states, dayMs = 0, now = () => Date.now(), enabled = () => true, prazos = null }) {
    super();
    this.enabled = enabled; // Mais > Configurações > Opções > Repetição: off = rules kept but paused (nothing comes back)
    // 2.119.0: the list shows deadlines (a fixed rule then comes back the next day, with the next day of it as the deadline)
    this.prazos = prazos || ((id) => {
      const st = this.states.get(id);
      const f = (st && st.attributes && st.attributes.supported_features) || 0;
      return has(f, F.DUE_DATE) || has(f, F.DUE_DATETIME);
    });
    this.ha = ha;
    this.store = store;
    this.log = log;
    this.states = states; // Map entity_id -> state object
    this.dayMs = dayMs; // test hook: a "day" of this many ms, no rounding
    this.now = now;
    this.items = new Map(); // entity_id -> items
    this.busy = new Set();
  }

  get rules() {
    return this.store.rules;
  }

  rulesFor(entityId) {
    return Object.values(this.rules).filter((r) => r.entity_id === entityId);
  }

  publicRules() {
    return Object.values(this.rules).map(({ retry_at, ...r }) => r);
  }

  reopenTime(fromMs, days) {
    if (this.dayMs) return fromMs + days * this.dayMs;
    const d = new Date(fromMs);
    return new Date(d.getFullYear(), d.getMonth(), d.getDate() + days, 0, 0, 0, 0).getTime();
  }

  /**
   * When a rule done at `at` comes back (reopen_at) and, for a fixed one, its next day (next_due): the first day of the
   * rule after `prazo`, the deadline it had (or after the day it was done, without one), that is still to come. With the
   * deadlines on, it comes back the next day already with that deadline; without, on that day.
   */
  _agendar(rule, at, prazo) {
    if (!rule.tipo) {
      // Somente dias úteis (2.158.0): N days later, or the business day after it
      const hoje = ymd(new Date(at));
      rule.reopen_at = this.reopenTime(at, rule.uteis ? diasEntre(hoje, voltaDepois(rule, hoje)) : rule.days);
      delete rule.next_due;
      return;
    }
    const today = ymd(new Date(at));
    const due = typeof prazo === "string" && /^\d{4}-\d{2}-\d{2}/.test(prazo) ? prazo.slice(0, 10) : null;
    rule.next_due = seguinte(rule, due, today);
    const days = this.prazos(rule.entity_id) ? 1 : Math.max(1, diasEntre(today, rule.next_due));
    rule.reopen_at = this.reopenTime(at, days);
  }

  _unavailable(entityId) {
    const st = this.states.get(entityId);
    return !st || st.state === "unavailable" || st.state === "unknown";
  }

  _changed() {
    this.store.save();
    this.emit("change");
  }

  /**
   * Called with the full item list every time a to-do list changes. prazos: {task key: deadline}, the ones the app kept
   * until now for a list that takes no date (2.175.0): the item just done comes without it, and the next day of a fixed
   * rule counts from it.
   */
  process(entityId, items, prazos = null) {
    this.items.set(entityId, items);
    let changed = false;
    const rules = this.rulesFor(entityId);
    const used = new Set(rules.filter((r) => r.uid).map((r) => r.uid));
    for (const rule of rules) {
      let item = rule.uid ? items.find((i) => i.uid === rule.uid) : null;
      if (!item && rule.match) {
        item = items.find((i) => i.status === "needs_action" && i.summary === rule.match && !used.has(i.uid));
        if (item) {
          rule.uid = item.uid;
          rule.match = null;
          used.add(item.uid);
          changed = true;
        }
      }
      if (!item) {
        if (rule.match || rule.completed_at || this._unavailable(entityId)) continue;
        // Deleted while still pending: the user doesn't want it anymore.
        delete this.rules[rule.id];
        this.log.info(`Repetição removida (item apagado): "${rule.summary}"`);
        changed = true;
        continue;
      }
      if (item.summary !== rule.summary || (item.description || null) !== (rule.description || null)) {
        rule.summary = item.summary;
        rule.description = item.description || null;
        changed = true;
      }
      if (item.status === "completed" && !rule.completed_at && this.enabled()) {
        const now = this.now();
        const due = item.due || (prazos && prazos[taskKey(item.summary)]) || null;
        rule.completed_at = now;
        if (due) rule.feita_prazo = due; // the deadline it had: changing the repetition of a done one counts from it too
        else delete rule.feita_prazo;
        this._agendar(rule, now, due);
        rule.due_time = due && due.length > 10 ? due : rule.due_time || null;
        this.log.info(`"${rule.summary}" concluído, volta em ${new Date(rule.reopen_at).toLocaleString("pt-BR")}${rule.next_due ? ` (prazo ${rule.next_due})` : ""}`);
        changed = true;
      } else if (item.status === "needs_action" && rule.completed_at) {
        rule.completed_at = null;
        rule.reopen_at = null;
        delete rule.next_due;
        delete rule.feita_prazo;
        delete rule.retry_at;
        changed = true;
      }
    }
    if (changed) this._changed();
    this.tick();
  }

  /** Mais › Configurações › Opções › Repetição: turning the repetition off deletes every rule (the items stay in their lists). */
  clearAll() {
    const n = Object.keys(this.rules).length;
    for (const id of Object.keys(this.rules)) delete this.rules[id];
    if (n) this._changed();
    return n;
  }

  /**
   * Create, change or remove a rule. Without uid the rule binds to the next pending item with that summary.
   * days (1–365): comes back N days after done; or tipo "semana" with dias (0–6) or tipo "mes" with dia (1–31), the
   * fixed ones (2.119.0), "ano" with dia and mes or "meses" with cada, dia and desde (2.183.0). Nothing (days 0 and no
   * tipo) removes it.
   */
  setRule({ entity_id, uid, summary, days, tipo, dias, dia, mes, cada, desde, uteis }) {
    if (typeof entity_id !== "string" || !entity_id.startsWith("todo.")) throw new Error("Not a to-do entity");
    const fx = fixa(tipo, dias, dia, { mes, cada, desde });
    const n = fx || days == null ? 0 : Number(days);
    if (!Number.isInteger(n) || n < 0 || n > 365) throw new Error("days must be between 1 and 365");
    if (!uid && (typeof summary !== "string" || !summary.trim())) throw new Error("uid or summary required");
    const existing = Object.values(this.rules).find(
      (r) => r.entity_id === entity_id && (uid ? r.uid === uid : r.match === summary),
    );
    if (!n && !fx) {
      if (existing) {
        delete this.rules[existing.id];
        this._changed();
      }
      return null;
    }
    // Somente dias úteis (2.158.0): true or false changes it; not sent (an older screen, a tool), it stays
    const soUteis = (r) => {
      if (uteis === true) r.uteis = true;
      else if (uteis !== undefined && uteis !== null) delete r.uteis;
    };
    if (existing) {
      comoRepete(existing, fx, n);
      soUteis(existing);
      if (existing.completed_at) {
        const item = existing.uid ? (this.items.get(entity_id) || []).find((i) => i.uid === existing.uid) : null;
        this._agendar(existing, existing.completed_at, (item && item.due) || existing.feita_prazo || null);
      }
      this._changed();
      this.tick();
      return existing;
    }
    const rule = {
      id: crypto.randomBytes(6).toString("hex"),
      entity_id,
      uid: uid || null,
      match: uid ? null : summary,
      summary: summary || "",
      description: null,
      days: n,
      completed_at: null,
      reopen_at: null,
      created_at: this.now(),
    };
    comoRepete(rule, fx, n);
    soUteis(rule);
    this.rules[rule.id] = rule;
    this._changed();
    const items = this.items.get(entity_id);
    if (items) this.process(entity_id, items);
    return rule;
  }

  start() {
    clearInterval(this.timer);
    this.timer = setInterval(() => this.tick(), this.dayMs ? 500 : 30000);
  }

  stop() {
    clearInterval(this.timer);
  }

  tick() {
    if (!this.enabled()) return;
    const now = this.now();
    for (const rule of Object.values(this.rules)) {
      if (!rule.reopen_at || rule.reopen_at > now) continue;
      if (rule.retry_at && rule.retry_at > now) continue;
      if (this.busy.has(rule.id)) continue;
      this.busy.add(rule.id);
      this._reopen(rule).finally(() => this.busy.delete(rule.id));
    }
  }

  _dueFields(features, item, rule) {
    // a fixed rule comes back with its next day as the deadline (2.119.0)
    const today = (rule.tipo && rule.next_due) || ymd(new Date(this.now()));
    const timed = (item && item.due && item.due.length > 10 && item.due) || rule.due_time;
    if (timed && has(features, F.DUE_DATETIME)) {
      const t = new Date(timed);
      return { due_datetime: `${today} ${pad(t.getHours())}:${pad(t.getMinutes())}:00` };
    }
    if (has(features, F.DUE_DATE)) return { due_date: today };
    return {};
  }

  async _reopen(rule) {
    const st = this.states.get(rule.entity_id);
    if (!this.ha.ready || !st || this._unavailable(rule.entity_id)) {
      rule.retry_at = this.now() + RETRY_MS;
      return;
    }
    const features = st.attributes.supported_features || 0;
    const items = this.items.get(rule.entity_id) || [];
    const item = rule.uid ? items.find((i) => i.uid === rule.uid) : null;
    const call = (service, data, mais = {}) =>
      this.ha.send({ type: "call_service", domain: "todo", service, service_data: data, target: { entity_id: rule.entity_id }, ...mais });
    let created = false;
    let voltou = true;
    try {
      if (item && item.status === "needs_action") {
        // Already back (someone unchecked it).
        voltou = false;
      } else if (item && has(features, F.UPDATE)) {
        await call("update_item", { item: rule.uid, status: "needs_action", ...this._dueFields(features, item, rule) });
      } else if (has(features, F.CREATE)) {
        const data = { item: rule.summary, ...this._dueFields(features, item, rule) };
        if (rule.description && has(features, F.DESCRIPTION)) data.description = rule.description;
        if (item && has(features, F.DELETE)) await call("remove_item", { item: [rule.uid] }, { fica: true }); // 2.183.0: it comes back, so it is not in Apagados
        // pelo nome desde já: o add_item que passa dos 30 s pode ter criado o item; ele chega pelo process e a regra fica
        // com ele (antes, a nova tentativa, 5 minutos depois, criava outro)
        rule.uid = null;
        rule.match = rule.summary;
        await call("add_item", data);
        created = true;
      } else {
        this.log.warn(`A lista ${rule.entity_id} não permite reabrir "${rule.summary}"`);
        voltou = false;
      }
      if (voltou) this.emit("voltou", rule.entity_id, item ? item.summary : rule.summary); // 2.188.0: os passos dela, por fazer
      rule.completed_at = null;
      rule.reopen_at = null;
      delete rule.next_due;
      delete rule.feita_prazo;
      delete rule.retry_at;
      this.log.info(`De volta: "${rule.summary}" (${rule.entity_id})`);
      this._changed();
      // Home Assistant sends the new item before it answers add_item: bind to it now, or its
      // completion (the next change) would not be seen and it would not come back again
      if (created) this.process(rule.entity_id, this.items.get(rule.entity_id) || []);
    } catch (err) {
      rule.retry_at = this.now() + RETRY_MS;
      this.log.warn(`Não consegui reabrir "${rule.summary}": ${err.message}. Tento de novo em 5 min.`);
      this.store.save();
    }
  }
}
