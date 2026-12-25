// Mais › Configurações › Opções › Prazos › Avisar o que vence hoje: once a day, at the chosen time, each
// person of the house gets on their phone what is due today on their lists (Personalizar › De quem é) and
// on the lists of everyone (the lists shown, with deadlines on). Nothing due today: no alert.
// It goes to the user, never to a device picked here: each person of Home Assistant gets it on the phones tied
// to them there (Configurações › Pessoas, the devices of the person). Tapping the alert opens the app on Prazos.
import os from "node:os";
import { datesInfo } from "./store.js";
import { appTitle, trackerDevices, trackerPhones } from "./phones.js";

const pad = (n) => String(n).padStart(2, "0");
export const ymd = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const TIME_RE = /^([01]\d|2[0-3]):[0-5]\d$/;
export const PHONE_RE = /^mobile_app_[a-z0-9_]+$/;
export const DEFAULT_TIME = "08:00";
const WINDOW_MS = 2 * 3600 * 1000; // sent up to 2 h after the time (the app was off at the time)
const MAX_LINES = 5;
const coded = (code, message) => Object.assign(new Error(message), { code });
export const fold = (s) =>
  String(s || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();

/**
 * The list goes to whom? whom: a name or several (people sharing a phone); no owner: everyone's;
 * whom undefined: anyone's, without looking.
 */
export function listFor(prefs, whom) {
  if (whom === undefined || !(prefs && prefs.owner)) return true;
  const names = (Array.isArray(whom) ? whom : [whom]).filter(Boolean);
  return names.some((n) => fold(n) === fold(prefs.owner));
}


/** Address of this app in Home Assistant, for the alert's "open" and Opções › Atalho no celular: /app/<slug> since HA
 * 2026.2 (the old /hassio/ingress/<slug> now opens the default dashboard). Hostname a1b2c3d4-resolvia ->
 * /app/a1b2c3d4_resolvia (RESOLVIA_HOST takes the place of the hostname in the tests); outside Home Assistant, null. */
export function ingressUrl(host = process.env.RESOLVIA_HOST || os.hostname()) {
  return /^[a-z0-9]+-resolvia$/.test(host) ? `/app/${host.replace("-", "_")}` : null;
}

/** The local day and time of a due date of Home Assistant ("2026-11-06" or "2026-11-06T15:00:00-03:00"). */
export function dueParts(due) {
  if (typeof due !== "string" || !due) return null;
  if (/^\d{4}-\d{2}-\d{2}$/.test(due)) return { day: due, time: null };
  const d = new Date(due);
  if (!Number.isFinite(d.getTime())) return null;
  return { day: ymd(d), time: `${pad(d.getHours())}:${pad(d.getMinutes())}` };
}

/**
 * What is due today and how many are late, from the items of each list.
 * lists: Map entity_id -> {name, features, prefs}; items: Map entity_id -> items of Home Assistant.
 * Hidden lists and lists whose dates are only information are left out; with whom (the person of a phone,
 * or null for a phone of nobody), the lists of other people too.
 */
export function dueToday(lists, items, now = new Date(), whom = undefined, days = 0) {
  const today = ymd(now);
  const antes = days ? ymd(new Date(now.getFullYear(), now.getMonth(), now.getDate() + days)) : "";
  const out = [];
  const soon = []; // 2.183.0 (Quando avisar): what is due exactly that many days from now
  let late = 0;
  for (const [id, l] of lists) {
    if (!l || (l.prefs && l.prefs.hidden) || datesInfo(l.prefs, l.features) || !listFor(l.prefs, whom)) continue;
    for (const i of items.get(id) || []) {
      if (!i || i.status === "completed" || !i.summary) continue;
      const p = dueParts(i.due);
      if (!p) continue;
      if (p.day === today || p.day === antes) (p.day === today ? out : soon).push({ list: id, listName: l.name, summary: String(i.summary).trim(), time: p.time });
      else if (p.day < today) late++;
    }
  }
  // the timed ones first, by the time; then the rest, by the name
  for (const xs of [out, soon]) xs.sort((a, b) => (a.time || "99").localeCompare(b.time || "99") || a.summary.localeCompare(b.summary, "pt-BR"));
  return { today: out, late, soon, days };
}

/** Up to 5 tasks, one per line, then "e mais N". */
const linhas = (xs) => [...xs.slice(0, MAX_LINES).map((t) => `• ${t.summary}${t.time ? ` às ${t.time}` : ""}`), ...(xs.length > MAX_LINES ? [`e mais ${xs.length - MAX_LINES}`] : [])];

/** The text: "Vence hoje" and its tasks; 2.183.0: then the ones of some days from now, in the same alert; the late ones at the end. */
export function dueText({ today, late, soon = [], days = 0 }) {
  const lines = linhas(today);
  if (today.length && soon.length) lines.push("", `${days === 1 ? "Amanhã" : `Em ${days} dias`}:`);
  lines.push(...linhas(soon));
  if (late) lines.push(late === 1 ? "E 1 atrasado." : `E ${late} atrasados.`);
  const n = today.length || soon.length;
  const quando = today.length ? "hoje" : days === 1 ? "amanhã" : `em ${days} dias`;
  return { title: n === 1 ? `📅 Vence ${quando}` : `📅 Vencem ${quando}: ${n}`, message: lines.join("\n") };
}

/**
 * The settings as kept in the preferences, checked: on, the time and who gets it (Quem recebe: the person.* chosen,
 * or null for every person of the house, as before 2.54.0).
 */
export function alertSettings(app = {}) {
  return {
    on: app.due_alert === true && app.due_off !== true,
    time: TIME_RE.test(app.due_alert_time || "") ? app.due_alert_time : DEFAULT_TIME,
    people: Array.isArray(app.due_alert_people) ? app.due_alert_people.filter((p) => /^person\.[a-z0-9_]+$/.test(p)) : null,
    days: app.due_alert_days >= 1 && app.due_alert_days <= 30 ? app.due_alert_days : 0,
  };
}

export class DueAlert {
  /** lists(): Map entity_id -> {name, features, prefs}; items: Map entity_id -> items. */
  constructor({ ha, store, lists, items, log }) {
    this.ha = ha;
    this.store = store;
    this.lists = lists;
    this.items = items;
    this.log = log;
  }

  /**
   * Who gets the alert: the persons of Home Assistant, each with the phones tied to them there (the mobile
   * apps among their device trackers, named after the device, lib/phones.js): [{id, name, user_id, phones}], by name.
   */
  async recipients() {
    const [states, services, devices] = await Promise.all([this.ha.send({ type: "get_states" }), this.ha.send({ type: "get_services" }), trackerDevices(this.ha)]);
    const notify = new Set(Object.keys((services && services.notify) || {}).filter((x) => PHONE_RE.test(x)));
    const out = [];
    for (const st of states || []) {
      if (!/^person\.[a-z0-9_]+$/.test(st.entity_id || "")) continue;
      const a = st.attributes || {};
      const phones = trackerPhones(a.device_trackers, notify, devices);
      out.push({ id: st.entity_id, name: a.friendly_name || st.entity_id.slice(7), user_id: a.user_id || null, phones });
    }
    return out.sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
  }

  noteData(tag) {
    const base = ingressUrl();
    const url = base ? `${base}?aba=prazos` : null;
    // the icon of the app (the small one, on Android): every alert arrives as Home Assistant
    return { tag, group: "resolvia-prazos", channel: "Prazos", notification_icon: "mdi:checkbox-marked-circle-outline", ...(url ? { url, clickAction: url } : {}) };
  }

  async send(targets, { title, message }, tag) {
    let sent = 0;
    for (const target of targets) {
      await this.ha
        .send({ type: "call_service", domain: "notify", service: target, service_data: { title: appTitle("ResolvIA", title), message, data: this.noteData(tag) } })
        .then(() => {
          sent++;
          this.log.info(`Aviso de prazos para ${target}`);
        })
        .catch((err) => this.log.warn(`Aviso de prazos para ${target}: ${err.message}`));
    }
    return sent;
  }

  /** Each phone of the people who get it (Quem recebe) with whom it belongs to and what is due today for them: [{target, names, due}]. */
  async perPhone(now) {
    const { people, days } = alertSettings(this.store.prefs.app);
    const byPhone = new Map();
    for (const r of await this.recipients()) {
      if (people && !people.includes(r.id)) continue;
      for (const ph of r.phones) byPhone.set(ph, [...(byPhone.get(ph) || []), r.name]);
    }
    const lists = this.lists();
    return [...byPhone].map(([target, names]) => ({ target, names, due: dueToday(lists, this.items, now, names, days) }));
  }

  /** Every minute: at the time (up to 2 h after), once a day, to each person what is due today for them. */
  async tick(now = new Date()) {
    const s = alertSettings(this.store.prefs.app);
    if (!s.on || !this.ha.ready) return false;
    const [h, m] = s.time.split(":").map(Number);
    const at = new Date(now);
    at.setHours(h, m, 0, 0);
    if (now < at || now - at > WINDOW_MS) return false;
    const day = ymd(now);
    if (this.store.alertSent("prazos") === day) return false;
    // just started: the items of the lists aren't here yet (tried again in a minute)
    if (!this.items.size) return false;
    this.store.markAlert("prazos", day);
    let sent = false;
    for (const { target, due } of await this.perPhone(now)) {
      if (!due.today.length && !due.soon.length) continue;
      await this.send([target], dueText(due), "resolvia-prazos");
      sent = true;
    }
    return sent;
  }

  /** Testar: the alert of today now, on the phones of the person using the app (or "nothing due today"). */
  async test(userId, now = new Date()) {
    const all = await this.recipients();
    const me = userId ? all.find((r) => r.user_id === userId) : null;
    if (!me) throw coded("not_a_person", "Sua conta não está ligada a uma pessoa no Home Assistant.");
    if (!me.phones.length) throw coded("no_phone", "Nenhum celular ligado a você no Home Assistant.");
    const due = dueToday(this.lists(), this.items, now, me.name, alertSettings(this.store.prefs.app).days);
    const text = due.today.length || due.soon.length ? dueText(due) : { title: "📅 Prazos", message: "Nada vence hoje. Quando vencer, o aviso vem assim." };
    const sent = await this.send(me.phones, text, "resolvia-prazos-teste");
    if (!sent) throw coded("send_failed", "O Home Assistant não entregou o aviso. Tente de novo.");
    return { sent, today: due.today.length, soon: due.soon.length };
  }
}
