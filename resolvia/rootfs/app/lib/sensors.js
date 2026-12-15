// Sensores no Home Assistant (2.64.0), for dashboards and automations, with Mais › Configurações › Integrações ›
// Sensores on (the same switch of sensor.resolvia_ia_hoje):
// - sensor.resolvia_atrasados: how many tasks are late, the tasks in the attributes (the Alexa says it when you get home);
// - sensor.resolvia_vence_hoje: how many are due today, with the time of each;
// - binary_sensor.resolvia_compras: on while a shopping list has something to buy, the items in the attributes (at the
//   zone of the market, the list on the phone).
// - sensor.resolvia_paradas (2.164.0): how many pending tasks have been on their list for more than 30 days (the Paradas
//   of the Gráficos), the oldest first.
// The same lists as the screens: the hidden ones and the ones whose dates are only information stay out; with
// Controlar prazos off, nothing is late or due. Published when the items change (once a second at most) and every 15
// minutes (the day turns); nothing is sent when nothing changed. 2.164.0 (sensores.md, o dono: «pode seguir em todas
// sim»): the counts with state_class measurement (the long history of Home Assistant); with De quem é on, quem in each
// task and por_pessoa in the late ones (SE-RE1); every 5 minutes, one of them gone (Home Assistant restarted) sends them
// all again (SE-VA2, check()).
import { dueParts, ymd, fold } from "./duealert.js";
import { datesInfo } from "./store.js";
import { FAIXAS } from "./tendencias.js";

const MAX = 30;
const DIA = 86400000;
export const SENSOR_IDS = ["sensor.resolvia_atrasados", "sensor.resolvia_vence_hoje", "sensor.resolvia_paradas", "binary_sensor.resolvia_compras"];
const GONE = "apagado";
const SHOP_RE = /shopping|compra|mercado|supermerc|feira/;

/** A shopping list: the icon chosen in Personalizar, or the name (the same rule of the screen). */
export function isShopping(id, l) {
  const icon = l && l.prefs && l.prefs.icon;
  // Sem ícone ("sem", 2.70.0) goes by the name
  return icon && icon !== "sem" ? icon === "shopping-cart" : SHOP_RE.test(fold(`${(l && l.name) || ""} ${id}`));
}

/**
 * What the sensors say. lists: Map entity_id -> {name, features, prefs}; items: Map entity_id -> items (with the
 * deadlines of the app); dueOn: Controlar prazos; ownersOn: De quem é (prefs.owner of each list); idades: when each
 * pending item was first seen ({todo.x: {uid: ms}}, lib/ages.js), for the paradas (without it, no sensor of paradas).
 */
export function sensorStates(lists, items, { now = new Date(), dueOn = true, ownersOn = false, idades = null } = {}) {
  const today = ymd(now);
  const late = [];
  const due = [];
  const stale = [];
  const shop = [];
  const shopLists = new Set();
  for (const [id, l] of lists) {
    if (!l || (l.prefs && l.prefs.hidden)) continue;
    const pending = (items.get(id) || []).filter((i) => i && i.status !== "completed" && i.summary);
    // SE-RE1: whose the list is (a list of everyone: null)
    const quem = ownersOn ? (l.prefs && typeof l.prefs.owner === "string" && l.prefs.owner.trim()) || null : undefined;
    const de = (t) => (ownersOn ? { ...t, quem } : t);
    if (idades) {
      for (const i of pending) {
        const visto = i.uid && (idades[id] || {})[i.uid];
        if (Number.isFinite(visto) && Math.floor((now.getTime() - visto) / DIA) > FAIXAS[1].ate) stale.push([visto, de({ tarefa: String(i.summary).trim(), lista: l.name, desde: ymd(new Date(visto)) })]);
      }
    }
    if (isShopping(id, l)) {
      for (const i of pending) {
        shop.push({ item: String(i.summary).trim(), lista: l.name });
        shopLists.add(l.name);
      }
    }
    if (!dueOn || datesInfo(l.prefs, l.features)) continue;
    for (const i of pending) {
      const p = dueParts(i.due);
      if (!p) continue;
      const t = { tarefa: String(i.summary).trim(), lista: l.name };
      if (p.day < today) late.push(de({ ...t, prazo: p.day }));
      else if (p.day === today) due.push(de({ ...t, horario: p.time || null }));
    }
  }
  late.sort((a, b) => a.prazo.localeCompare(b.prazo) || a.tarefa.localeCompare(b.tarefa, "pt-BR"));
  due.sort((a, b) => (a.horario || "99").localeCompare(b.horario || "99") || a.tarefa.localeCompare(b.tarefa, "pt-BR"));
  stale.sort((a, b) => a[0] - b[0] || a[1].tarefa.localeCompare(b[1].tarefa, "pt-BR"));
  const shopping = {
    "binary_sensor.resolvia_compras": {
      state: shop.length ? "on" : "off",
      attributes: { friendly_name: "ResolvIA: compras", icon: shop.length ? "mdi:cart" : "mdi:cart-outline", quantidade: shop.length, listas: [...shopLists], itens: shop.slice(0, MAX) },
    },
  };
  // 2.164.0 (SE-RE2): as paradas há mais de 30 dias, as dos Gráficos, da mais velha para a mais nova
  const paradas = idades
    ? {
        "sensor.resolvia_paradas": {
          state: stale.length,
          attributes: { friendly_name: "ResolvIA: paradas", icon: "mdi:timer-sand", unit_of_measurement: "tarefas", state_class: "measurement", itens: stale.slice(0, MAX).map(([, t]) => t) },
        },
      }
    : {};
  // 2.160.0: sem o Controlar prazos, os sensores de prazo saem do Home Assistant (não ficam em 0)
  if (!dueOn) return { ...paradas, ...shopping };
  // SE-RE1: com o De quem é, quantas atrasadas de cada um (as das listas de todos ficam de fora)
  const porPessoa = {};
  for (const t of late) if (t.quem) porPessoa[t.quem] = (porPessoa[t.quem] || 0) + 1;
  return {
    "sensor.resolvia_atrasados": {
      state: late.length,
      attributes: { friendly_name: "ResolvIA: atrasados", icon: "mdi:alert-circle-outline", unit_of_measurement: "tarefas", state_class: "measurement", tarefas: late.slice(0, MAX), ...(ownersOn ? { por_pessoa: porPessoa } : {}) },
    },
    "sensor.resolvia_vence_hoje": {
      state: due.length,
      attributes: { friendly_name: "ResolvIA: vence hoje", icon: "mdi:calendar-today", unit_of_measurement: "tarefas", state_class: "measurement", tarefas: due.slice(0, MAX) },
    },
    ...paradas,
    ...shopping,
  };
}

export class TaskSensors {
  /** {rest, token, log, enabled: () => bool, lists: () => Map, items: Map, dueOn: () => bool, ownersOn: () => bool, idades: () => object} */
  constructor({ rest, token, log, enabled, lists, items, dueOn, ownersOn = () => false, idades = () => null }) {
    Object.assign(this, { rest, token, log, enabled, lists, items, dueOn, ownersOn, idades });
    this.last = {};
    this.timer = null;
    this.warned = false;
  }

  /** After a change of the items: once a second at most. */
  schedule() {
    if (this.timer || !this.enabled()) return;
    this.timer = setTimeout(() => {
      this.timer = null;
      this.publish().catch(() => {});
    }, 1000);
  }

  async publish(now = new Date()) {
    if (!this.rest || !this.token || !this.enabled()) return;
    const states = sensorStates(this.lists(), this.items, { now, dueOn: this.dueOn(), ownersOn: this.ownersOn(), idades: this.idades() });
    // 2.160.0: o que saiu (o Controlar prazos desligado) é apagado do Home Assistant, uma vez
    for (const id of SENSOR_IDS) {
      if (id in states || this.last[id] === GONE) continue;
      try {
        const res = await fetch(`${this.rest}/states/${id}`, { method: "DELETE", headers: { authorization: `Bearer ${this.token}` }, signal: AbortSignal.timeout(10000) });
        if (res.ok || res.status === 404) this.last[id] = GONE;
      } catch (err) {
        /* offline: tries again next time */
      }
    }
    for (const [id, body] of Object.entries(states)) {
      const sig = JSON.stringify(body);
      if (this.last[id] === sig) continue;
      try {
        const res = await fetch(`${this.rest}/states/${id}`, {
          method: "POST",
          headers: { authorization: `Bearer ${this.token}`, "content-type": "application/json" },
          body: sig,
          signal: AbortSignal.timeout(10000),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        this.last[id] = sig;
        this.warned = false;
      } catch (err) {
        if (!this.warned) this.log.warn(`Sensor ${id}: ${err.message}`);
        this.warned = true;
      }
    }
  }

  /**
   * 2.164.0 (sensores.md, SE-VA2, como o CorrerIA 1.138.0): a cada 5 minutos, o primeiro sensor mandado é conferido; o
   * Home Assistant que reiniciou não o tem mais (404), e todos vão de novo na hora, sem esperar os 15 minutos. true: mandou.
   */
  async check() {
    if (!this.rest || !this.token || !this.enabled()) return false;
    const id = Object.keys(this.last).filter((k) => this.last[k] !== GONE).sort()[0];
    if (!id) return false;
    try {
      const res = await fetch(`${this.rest}/states/${id}`, { headers: { authorization: `Bearer ${this.token}` }, signal: AbortSignal.timeout(10000) });
      if (res.status !== 404) return false;
    } catch (err) {
      return false; // fora do ar: a volta seguinte vê
    }
    for (const k of Object.keys(this.last)) if (this.last[k] !== GONE) delete this.last[k];
    await this.publish();
    return true;
  }

  /** Sensores off: they go away from Home Assistant. */
  async remove() {
    this.last = {};
    if (!this.rest || !this.token) return;
    for (const id of SENSOR_IDS) {
      try {
        await fetch(`${this.rest}/states/${id}`, { method: "DELETE", headers: { authorization: `Bearer ${this.token}` }, signal: AbortSignal.timeout(10000) });
      } catch (err) {
        /* offline: it goes with the next restart of Home Assistant */
      }
    }
  }
}
