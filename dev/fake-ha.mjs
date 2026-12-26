// A tiny fake of Home Assistant's websocket API, enough to develop and test
// ResolvIA without a real Home Assistant.
//   node dev/fake-ha.mjs            (listens on ws://127.0.0.1:8123/api/websocket, token "dev")
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { acceptUpgrade } from "../resolvia/rootfs/app/lib/ws.js";
import { tarefa } from "../resolvia/rootfs/app/lib/ai.js";

const PORT = Number(process.env.FAKE_HA_PORT || 8123);
const TOKEN = process.env.FAKE_HA_TOKEN || "dev";
// The app writes photos here (same folder Home Assistant sees as /media).
const MEDIA_DIR = process.env.FAKE_MEDIA_DIR || process.env.MEDIA_DIR || "./.data/media";
const WITH_AI = process.env.FAKE_HA_NO_AI !== "1";
// enquanto este arquivo existe, a IA não responde (o teste segura a IA; o Windows não tem o SIGSTOP)
const HOLD = process.env.FAKE_HOLD_FILE || "";
const aiCalls = [];
const firedEvents = [];
// Avisar o que vence hoje: two people with the app Home Assistant on their phones (FAKE_NO_PHONES=1: none)
const NOTIFY = process.env.FAKE_NO_PHONES ? ["persistent_notification"] : ["mobile_app_pixel_8", "mobile_app_galaxy_s23", "persistent_notification"];
const notifications = [];
const F = { CREATE: 1, DELETE: 2, UPDATE: 4, MOVE: 8, DUE_DATE: 16, DUE_DATETIME: 32, DESCRIPTION: 64 };

let seq = 1;
const it = (summary, extra = {}) => ({ uid: `u${seq++}`, summary, status: "needs_action", ...extra });
const done = (summary) => it(summary, { status: "completed" });
const pad = (n) => String(n).padStart(2, "0");
const day = (n) => {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};

const since = (daysAgo, h, m) => {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  d.setHours(h, m, 0, 0);
  return d.toISOString();
};

const lists = {
  "todo.notas_e_rotinas_do_alexa_shopping_list": {
    name: "Notas e Rotinas do Alexa Shopping list",
    device: "dev_alexa",
    en: "Shopping list",
    features: F.CREATE | F.DELETE | F.UPDATE,
    items: [it("Café"), it("Leite"), done("Arroz")],
  },
  "todo.notas_e_rotinas_do_alexa_to_do_list": {
    name: "Notas e Rotinas do Alexa To-do list",
    device: "dev_alexa",
    en: "To-do list",
    features: F.CREATE | F.DELETE | F.UPDATE,
    items: [it("Configurar modo claro e escuro em tudo"), it("Ver sobre: https://www.home-assistant.io/integrations/todo/")],
  },
  // Like the "Análise dos Dispositivos" integration: it fills the due field
  // with the time the problem started and doesn't let you set a due date.
  "todo.analise_dos_dispositivos_problem_list": {
    name: "Análise dos Dispositivos Problem List",
    device: "dev_analise",
    en: "Problem List",
    features: F.CREATE | F.DELETE | F.UPDATE,
    items: [
      it("Luz do Banheiro: unavailable", { due: since(1, 19, 59), description: "Unavailable since yesterday at 7:59 PM." }),
      it("TV da Sala: never reported", { due: since(60, 21, 48) }),
    ],
  },
  "todo.casa": {
    name: "Casa",
    device: null,
    en: "Casa",
    features: 127,
    items: [it("Passar pano na casa"), it("Pagar conta de luz", { due: day(-1) }), it("Trocar filtro do ar", { due: day(0) })],
  },
};
// FAKE_HA_EXTRA=1: lists that each allow less, for the tests of "O ResolvIA mostra só o que cada lista suporta"
if (process.env.FAKE_HA_EXTRA === "1") {
  Object.assign(lists, {
    // like the Shopping list integration: reorder, no dates, no notes
    "todo.shopping_list": { name: "Lista de compras", device: null, en: "Lista de compras", features: F.CREATE | F.DELETE | F.UPDATE | F.MOVE, items: [it("Pão"), it("Manteiga"), it("Queijo"), done("Açúcar")] },
    // like Google Tasks: a due date without time, notes, reorder
    "todo.google_tasks": { name: "Google Tasks", device: null, en: "Google Tasks", features: F.CREATE | F.DELETE | F.UPDATE | F.MOVE | F.DUE_DATE | F.DESCRIPTION, items: [it("Renovar passaporte", { due: day(3) })] },
    // read only (an integration that only shows its items)
    "todo.avisos": { name: "Avisos do condomínio", device: null, en: "Avisos do condomínio", features: 0, items: [it("Assembleia na quinta"), done("Dedetização")] },
    // takes no new items, but its items can be completed, edited and deleted
    "todo.sem_novos": { name: "Chamados", device: null, en: "Chamados", features: F.UPDATE | F.DELETE, items: [it("Ligar para o síndico")] },
    // a list whose integration is not answering
    "todo.caldav": { name: "CalDAV", device: null, en: "CalDAV", features: 127, unavailable: true, items: [] },
  });
}
// FAKE_HA_FAIL=get_config,config/device_registry/list: these commands fail (a Home Assistant that refuses them)
const FAILING = new Set((process.env.FAKE_HA_FAIL || "").split(",").filter(Boolean));
const devices = [
  { id: "dev_alexa", name: "Notas e Rotinas do Alexa", name_by_user: null },
  { id: "dev_other", name: "Lâmpada da sala", name_by_user: null },
  { id: "dev_analise", name: "Análise dos Dispositivos", name_by_user: null },
  // Ana's phone, as in a real house: the tracker has its own id (celular_ana), the service of the app is named
  // after the device (Pixel 8)
  { id: "dev_phone_ana", name: "Pixel 8", name_by_user: "Celular Ana", identifiers: [["mobile_app", "a1b2c3"]] },
];

// 2.128.0: the users of Home Assistant (config/auth/list): Ana administers it, Beto does not
const users = [
  { id: "u-ana", name: "Ana", is_owner: true, is_active: true, system_generated: false, group_ids: ["system-admin"] },
  { id: "u-beto", name: "Beto", is_owner: false, is_active: true, system_generated: false, group_ids: ["system-users"] },
];
// 2.128.0: the lists created by the config flow of local_todo (Adicionar integração › Lista de tarefas local), by entry
const entries = new Map(); // entry_id -> entity_id
const flows = new Set();

// 2.175.0: the id each list has in the entity registry of Home Assistant: it stays when the entity_id changes
let regSeq = 1;
const regOf = (l) => (l.reg ||= `reg${regSeq++}`);

const conns = new Set();
const stateOf = (id) => {
  const l = lists[id];
  return {
    entity_id: id,
    state: l.unavailable ? "unavailable" : String(l.items.filter((i) => i.status !== "completed").length),
    attributes: { friendly_name: l.name, supported_features: l.features },
    last_changed: new Date().toISOString(),
  };
};

/** Delivers an event to the apps subscribed to it (subscribe_events with event_type). */
function fireBus(eventType, data) {
  for (const c of conns) for (const [sid, sub] of c.subs) if (sub.type === "bus" && sub.event_type === eventType) c.event(sid, { event_type: eventType, data, origin: "LOCAL", time_fired: new Date().toISOString() });
}

/** A list changed: its items to who subscribes them, its state to who listens (ctx: who changed it, {user_id}). */
function changed(id, ctx = null) {
  for (const c of conns) {
    for (const [sid, sub] of c.subs) {
      if (sub.type === "todo" && sub.entity_id === id) c.event(sid, { items: lists[id].items.map((i) => ({ ...i })) });
      if (sub.type === "state") c.event(sid, { event_type: "state_changed", data: { entity_id: id, new_state: { ...stateOf(id), ...(ctx ? { context: { id: "ctx", parent_id: null, ...ctx } } : {}) } } });
    }
  }
}

// FAKE_FAIL=get_config,todo/item/subscribe: those commands answer with an error (to test how the app copes)
const FAILS = new Set((process.env.FAKE_FAIL || "").split(",").map((x) => x.trim()).filter(Boolean));

function fail(code, message) {
  const e = new Error(message);
  e.code = code;
  throw e;
}

function callService(msg) {
  const ids = [].concat((msg.target && msg.target.entity_id) || []);
  if (msg.domain !== "todo") fail("not_found", "Service not found");
  const data = msg.service_data || {};
  for (const id of ids) {
    const l = lists[id];
    if (!l) fail("not_found", "Entity not found");
    const find = (k) => l.items.find((i) => i.uid === k || i.summary === k);
    // like Home Assistant (required_features of each todo action)
    const needs = { add_item: F.CREATE, update_item: F.UPDATE, remove_item: F.DELETE, remove_completed_items: F.DELETE }[msg.service];
    if (needs && !(l.features & needs)) fail("service_validation_error", `Entity ${id} does not support action todo.${msg.service}`);
    const fields = (item) => {
      if ("due_date" in data) {
        if (!(l.features & F.DUE_DATE)) fail("service_validation_error", "due_date not supported");
        item.due = data.due_date || undefined;
      }
      if ("due_datetime" in data) {
        if (!(l.features & F.DUE_DATETIME)) fail("service_validation_error", "due_datetime not supported");
        item.due = data.due_datetime ? new Date(data.due_datetime.replace(" ", "T")).toISOString() : undefined;
      }
      if ("description" in data) {
        // 2.166.0: like Home Assistant, a list without notes refuses them (the ResolvIA keeps them, appSend)
        if (!(l.features & F.DESCRIPTION)) fail("service_validation_error", "description not supported");
        item.description = data.description || undefined;
      }
    };
    if (msg.service === "add_item") {
      const item = { uid: `u${seq++}`, summary: data.item, status: "needs_action" };
      fields(item);
      l.items.push(item);
    } else if (msg.service === "update_item") {
      const item = find(data.item);
      if (!item) fail("service_validation_error", "Item not found");
      if (data.rename) item.summary = data.rename;
      if (data.status) item.status = data.status;
      fields(item);
    } else if (msg.service === "remove_item") {
      const keys = [].concat(data.item);
      l.items = l.items.filter((i) => !keys.includes(i.uid));
    } else if (msg.service === "remove_completed_items") {
      l.items = l.items.filter((i) => i.status !== "completed");
    } else fail("not_found", "Service not found");
    changed(id);
  }
  return { context: { id: "ctx" } };
}

// Pretend AI: checks the attachments exist where Home Assistant would look for them.
function fakeAI(msg) {
  if (!WITH_AI) fail("not_found", "Service not found");
  if (!msg.return_response) fail("service_validation_error", "return_response required");
  const d = msg.service_data || {};
  // Conversa: answers the last thing the person said; "adiciona X na lista Y" and "conclui X em Y" become actions
  if (/: [Cc]onversa por chat$/.test(d.task_name || "") && d.structure && d.structure.resposta) {
    // the clip of the Conversa: the files must be where Home Assistant looks for them
    const sent = (d.attachments || []).map((a) => {
      const p = path.join(MEDIA_DIR, String(a.media_content_id || "").replace("media-source://media_source/local/", ""));
      if (!fs.existsSync(p)) fail("service_validation_error", `attachment not found: ${p}`);
      return { path: p, bytes: fs.statSync(p).size, type: a.media_content_type };
    });
    if (sent.length && d.entity_id === "ai_task.ollama_ai_task") fail("home_assistant_error", "This entity does not support attachments");
    aiCalls.push({ entity_id: d.entity_id, files: sent, chat: d.instructions });
    if (sent.length) {
      console.log("fake AI chat", JSON.stringify({ entity_id: d.entity_id, files: sent }));
      return { context: { id: "ctx" }, response: { conversation_id: "c1", data: { resposta: `Li ${sent.length === 1 ? "o arquivo" : `os ${sent.length} arquivos`} (${sent.map((f) => f.type).join(", ")}).`, acoes: [] } } };
    }
    console.log("fake AI chat", JSON.stringify({ entity_id: d.entity_id, last: ((d.instructions || "").match(/Pessoa: (.*)$/) || [])[1] }));
    if (process.env.FAKE_AI_CHAT_FAIL) fail("home_assistant_error", "IA fora do ar");
    const last = ((d.instructions || "").match(/Pessoa: (.*)$/) || [])[1] || "";
    let m;
    const acoes = [];
    let resposta;
    if ((m = /adiciona (.+?) na lista (.+?)$/i.exec(last))) {
      for (const it of m[1].split(/,| e /).map((x) => x.trim()).filter(Boolean)) acoes.push(`adicionar | ${m[2]} | ${it} |`);
      resposta = `Posso adicionar ${m[1]} em ${m[2]}.`;
    } else if ((m = /conclu[ia] (.+?) em (.+?)$/i.exec(last))) {
      acoes.push(`concluir | ${m[2]} | ${m[1]}`);
      resposta = `Posso concluir ${m[1]}.`;
    } else if (/atrasad/i.test(last)) {
      const late = (d.instructions || "").split("\n").filter((r) => /\(.*atrasado/.test(r)).map((r) => r.replace(/^\s*-\s*/, "").replace(/\s*\(.*$/, ""));
      resposta = late.length ? `Atrasados: ${late.join(", ")}.` : "Nada atrasado.";
    } else {
      const tela = ((d.instructions || "").match(/A pessoa está na tela: (.*)\./) || [])[1] || "?";
      resposta = `Resposta de teste para "${last}" (tela: ${tela}).`;
    }
    return { context: { id: "ctx" }, response: { conversation_id: "c1", data: { resposta, acoes } } };
  }
  // 2.161.0: Ler com a IA um anexo: a conta de luz inventada, com um IMEI, um CPF e um número de série que o app tira
  if (d.task_name === tarefa("anexo")) { // 2.165.10: o nome do Uso da IA (TAREFAS, no lib/ai.js)
    const sent = (d.attachments || []).map((a) => {
      const p = path.join(MEDIA_DIR, String(a.media_content_id || "").replace("media-source://media_source/local/", ""));
      if (!fs.existsSync(p)) fail("service_validation_error", `attachment not found: ${p}`);
      return { path: p, bytes: fs.statSync(p).size, type: a.media_content_type };
    });
    if (!d.structure || !d.structure.titulo || !d.structure.vencimento) fail("service_validation_error", "structure missing");
    aiCalls.push({ entity_id: d.entity_id, files: sent, anexo: d.instructions });
    console.log("fake AI anexo", JSON.stringify({ entity_id: d.entity_id, files: sent }));
    return { context: { id: "ctx" }, response: { conversation_id: "c1", data: { titulo: "Pagar a conta de luz do Banco Sol IMEI 356938035643809 CPF 123.456.789-09", vencimento: "2027-01-10", serie: "AB12345678", imei: "356938035643809" } } };
  }
  if (!d.structure || !d.structure.items) fail("service_validation_error", "structure missing");
  const files = (d.attachments || []).map((a) => {
    const prefix = "media-source://media_source/local/";
    if (!a.media_content_id.startsWith(prefix)) fail("service_validation_error", "bad media id");
    const p = path.join(MEDIA_DIR, a.media_content_id.slice(prefix.length));
    if (!fs.existsSync(p)) fail("service_validation_error", `attachment not found: ${p}`);
    return { path: p, bytes: fs.statSync(p).size, type: a.media_content_type };
  });
  if (files.length && d.entity_id === "ai_task.ollama_ai_task") fail("home_assistant_error", "This entity does not support attachments");
  aiCalls.push({ entity_id: d.entity_id, files });
  console.log("fake AI call", JSON.stringify({ entity_id: d.entity_id, files }));
  let items;
  if (d.task_name === tarefa("sugestao")) {
    // Sugestões › Pedir à IA: the first 3 items, with a reason (2.106.0: a shopping list is a list like the others)
    const rows = ((d.instructions || "").split('"""')[1] || "").split("\n").filter((r) => /^\d+ \|/.test(r));
    items = rows.slice(0, 3).map((r, k) => `${r.split(" | ")[0]} | Motivo de teste ${k + 1}`);
    if (process.env.FAKE_AI_SUGGEST_BAD) items = ["não sei"];
  } else if (files.length) {
    // Alternate answers so "add more photos" can be tested.
    const photoCalls = aiCalls.filter((c) => c.files.length).length;
    items = photoCalls % 2 ? ["Leite integral (2 caixas)", "Ovos (1 dúzia)", "Pão francês"] : ["Café 500 g", "Ovos (1 dúzia)", "Detergente"];
  }
  else {
    const m = (d.instructions || "").split('"""')[1] || "";
    items = m.split(/[\n,]|\se\s/).map((x) => x.replace(/^.*?:\s*/, "").trim()).filter(Boolean);
  }
  // with several lists ("listas" in the structure): food and errands to the shopping list, the rest to the default one
  const data = { items };
  if (d.structure.listas) {
    const desc = d.structure.listas.description || "";
    const names = ((desc.split("um destes: ")[1] || "").split(".")[0] || "").split("; ").filter(Boolean);
    const dflt = (/Na dúvida, "([^"]+)"/.exec(desc) || [])[1] || names[0] || "";
    const shop = names.find((n) => /shopping|compra|mercado/i.test(n));
    data.listas = items.map((t) => (shop && /comprar|leite|ovos|café|pão|arroz|feij|detergente/i.test(t) ? shop : dflt));
  }
  // with the rooms of the InventarIA ("comodos"): the room whose name is in the item; the sink goes to the kitchen
  if (d.structure.comodos) {
    const desc = d.structure.comodos.description || "";
    const names = ((desc.split("um destes: ")[1] || "").split(". Use")[0] || "").split("; ").filter(Boolean);
    const f = (x) => x.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    data.comodos = items.map((t) => names.find((n) => f(t).includes(f(n))) || (/\bpia\b/i.test(t) && names.find((n) => /cozinha/i.test(n))) || "");
  }
  // with the items of the InventarIA ("equipamentos"): the one whose name (without the room) is in the item
  if (d.structure.equipamentos) {
    const desc = d.structure.equipamentos.description || "";
    const labels = ((desc.split("um destes: ")[1] || "").split(". Use")[0] || "").split("; ").filter(Boolean);
    const f = (x) => x.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    data.equipamentos = items.map((t) => labels.find((l) => f(t).includes(f(l.replace(/\s*\([^)]*\)$/, "")))) || "");
  }
  return { context: { id: "ctx" }, response: { conversation_id: "c1", data } };
}

class Conn {
  constructor(ws) {
    this.ws = ws;
    this.auth = false;
    this.subs = new Map();
    ws.on("message", (t) => this.onMessage(JSON.parse(t)));
    ws.on("close", () => conns.delete(this));
    this.send({ type: "auth_required", ha_version: "2026.10.2" });
  }
  send(o) {
    this.ws.send(JSON.stringify(o));
  }
  event(id, event) {
    this.send({ id, type: "event", event });
  }
  onMessage(msg) {
    if (!this.auth) {
      if (msg.type === "auth" && msg.access_token === TOKEN) {
        this.auth = true;
        conns.add(this);
        return this.send({ type: "auth_ok", ha_version: "2026.10.2" });
      }
      this.send({ type: "auth_invalid", message: "Invalid access token" });
      return this.ws.close();
    }
    if (HOLD && msg.type === "call_service" && msg.domain === "ai_task" && fs.existsSync(HOLD)) return void setTimeout(() => this.onMessage(msg), 20);
    const ok = (result = null) => this.send({ id: msg.id, type: "result", success: true, result });
    try {
      if (FAILS.has(msg.type)) fail("home_assistant_error", `Falha simulada em ${msg.type}`);
      if (FAILING.has(msg.type)) fail("unknown_error", `${msg.type} failed`);
      switch (msg.type) {
        case "get_states":
          return ok([
            ...Object.keys(lists).map(stateOf),
            { entity_id: "person.ana", state: "home", attributes: { friendly_name: "Ana", user_id: "u-ana", device_trackers: ["device_tracker.celular_ana"] } },
            { entity_id: "person.beto", state: "home", attributes: { friendly_name: "Beto", user_id: "u-beto", device_trackers: ["device_tracker.galaxy_s23"] } },
            // FAKE_PERSON_NO_PHONE: someone of the house without the app of Home Assistant on a phone
            ...(process.env.FAKE_PERSON_NO_PHONE ? [{ entity_id: "person.carla", state: "home", attributes: { friendly_name: "Carla", user_id: "u-carla", device_trackers: [] } }] : []),
            { entity_id: "light.sala", state: "on", attributes: {} },
            // Falar: the speech-to-text engines (Home Assistant Cloud, and a local Whisper that names Portuguese "pt")
            ...(process.env.FAKE_NO_STT
              ? []
              : [
                  { entity_id: "stt.home_assistant_cloud", state: "unknown", attributes: { friendly_name: "Home Assistant Cloud" } },
                  { entity_id: "stt.faster_whisper", state: "unknown", attributes: { friendly_name: "faster-whisper" } },
                ]),
            ...(WITH_AI
              ? [
                  { entity_id: "ai_task.google_ai_task", state: "unknown", attributes: { friendly_name: "Google AI Task", supported_features: 3 } },
                  // A text-only AI (no attachments), like many local models.
                  { entity_id: "ai_task.ollama_ai_task", state: "unknown", attributes: { friendly_name: "Ollama AI Task", supported_features: 1 } },
                ]
              : []),
          ]);
        // Falar: the Assist pipelines (FAKE_NO_STT=1: none, like a Home Assistant without voice)
        case "assist_pipeline/pipeline/list":
          return ok(process.env.FAKE_NO_STT ? { pipelines: [], preferred_pipeline: null } : { pipelines: [{ id: "p1", name: "Home Assistant", language: "pt", stt_engine: "stt.home_assistant_cloud", stt_language: "pt-BR" }], preferred_pipeline: "p1" });
        case "ai_task/preferences/get":
          return ok({ gen_data_entity_id: WITH_AI ? "ai_task.google_ai_task" : null });
        case "get_config":
          return ok({ time_zone: "America/Sao_Paulo", version: "2026.10.2" });
        case "config/entity_registry/list_for_display":
          return ok({
            entity_categories: {},
            entities: [
              ...Object.entries(lists).map(([ei, l]) => ({ ei, pl: "x", ...(l.device ? { di: l.device, hn: true } : {}), en: l.en })),
              { ei: "light.sala", pl: "hue", di: "dev_other" },
              { ei: "device_tracker.celular_ana", pl: "mobile_app", di: "dev_phone_ana" },
            ],
          });
        case "config/device_registry/list":
          return ok(devices);
        case "config/auth/list":
          return ok(users);
        case "config/entity_registry/get_entries":
          return ok(Object.fromEntries(msg.entity_ids.map((id) => [id, lists[id] && !lists[id].no_registry ? { id: regOf(lists[id]), entity_id: id, platform: "x" } : null])));
        case "config/entity_registry/list":
          return ok([...entries].map(([entry, ei]) => ({ entity_id: ei, config_entry_id: entry, platform: "local_todo" })));
        case "subscribe_events":
          this.subs.set(msg.id, !msg.event_type || msg.event_type === "state_changed" ? { type: "state" } : { type: "bus", event_type: msg.event_type });
          return ok();
        case "todo/item/subscribe":
          if (!lists[msg.entity_id]) fail("invalid_entity_id", "not found");
          // an older integration without item subscriptions (the screens read the items instead)
          if (lists[msg.entity_id].no_subscribe) fail("not_supported", "This entity does not support item subscriptions");
          this.subs.set(msg.id, { type: "todo", entity_id: msg.entity_id });
          ok();
          return this.event(msg.id, { items: lists[msg.entity_id].items.map((i) => ({ ...i })) });
        case "unsubscribe_events":
          if (!this.subs.delete(msg.subscription)) fail("not_found", "Subscription not found.");
          return ok();
        case "todo/item/list":
          return ok({ items: lists[msg.entity_id].items });
        case "todo/item/move": {
          const l = lists[msg.entity_id];
          const idx = l.items.findIndex((i) => i.uid === msg.uid);
          const [item] = l.items.splice(idx, 1);
          const prev = msg.previous_uid ? l.items.findIndex((i) => i.uid === msg.previous_uid) : -1;
          l.items.splice(prev + 1, 0, item);
          changed(msg.entity_id);
          return ok();
        }
        case "get_services":
          return ok({ notify: Object.fromEntries(NOTIFY.map((n) => [n, { fields: {} }])), todo: { add_item: {} } });
        case "call_service":
          if (msg.domain === "ai_task") return ok(fakeAI(msg));
          if (msg.domain === "notify") {
            if (!NOTIFY.includes(msg.service)) fail("not_found", `Service notify.${msg.service} not found`);
            notifications.push({ service: msg.service, ...(msg.service_data || {}), at: new Date().toISOString() });
            console.log("notify", msg.service, JSON.stringify(msg.service_data));
            return ok({ context: { id: "ctx" } });
          }
          return ok(callService(msg));
        case "fire_event":
          if (typeof msg.event_type !== "string" || !msg.event_type) fail("invalid_format", "event_type required");
          firedEvents.push({ event_type: msg.event_type, data: msg.event_data || {}, at: new Date().toISOString() });
          console.log("fired", msg.event_type, JSON.stringify(msg.event_data || {}));
          fireBus(msg.event_type, msg.event_data || {});
          return ok({ context: { id: "ctx" } });
        default:
          fail("unknown_command", `Unknown command ${msg.type}`);
      }
    } catch (err) {
      this.send({ id: msg.id, type: "result", success: false, error: { code: err.code || "error", message: err.message } });
    }
  }
}

// Test helpers: GET /dev/events lists the events the app fired (fire_event), /dev/notifications the alerts.
const restStates = new Map();
const server = http.createServer((req, res) => {
  if (req.url === "/dev/events") {
    res.writeHead(200, { "content-type": "application/json" });
    return res.end(JSON.stringify(firedEvents));
  }
  // GET /dev/notifications: what went to the phones (notify.mobile_app_*)
  if (req.url === "/dev/notifications") {
    res.writeHead(200, { "content-type": "application/json" });
    return res.end(JSON.stringify(notifications));
  }
  // Falar: speech-to-text like Home Assistant's REST API (the transcript is FAKE_STT_TEXT)
  const stt = req.url.match(/^\/api\/stt\/(stt\.[a-z0-9_]+)$/);
  // GET /api/stt/<engine>: what it accepts (the languages, as each engine names them)
  if (stt && req.method === "GET") {
    res.writeHead(200, { "content-type": "application/json" });
    return res.end(JSON.stringify({ languages: stt[1] === "stt.faster_whisper" ? ["en", "es", "pt"] : ["en-US", "pt-BR", "pt-PT"], formats: ["wav"], codecs: ["pcm"], sample_rates: [16000], bit_rates: [16], channels: [1] }));
  }
  if (stt && req.method === "POST") {
    let bytes = 0;
    req.on("data", (c) => (bytes += c.length));
    req.on("end", () => {
      // like the Supervisor's proxy (supervisor/api/proxy.py, FORWARD_HEADERS): only "X-Speech-Content",
      // spelled exactly like that, reaches Home Assistant; otherwise HA answers 400
      const raw = req.rawHeaders;
      const at = raw.findIndex((h, i) => i % 2 === 0 && h === "X-Speech-Content");
      const head = at >= 0 ? String(raw[at + 1]) : "";
      console.log("stt", stt[1], bytes, head);
      if (!head) return res.writeHead(400).end("Missing X-Speech-Content header");
      const lang = stt[1] === "stt.faster_whisper" ? /language=pt(;|$)/ : /language=pt-BR/;
      if (!/format=wav/.test(head) || !/sample_rate=16000/.test(head) || !lang.test(head)) return res.writeHead(415).end("Unsupported");
      res.writeHead(200, { "content-type": "application/json" });
      res.end(JSON.stringify({ text: process.env.FAKE_STT_TEXT || "Comprar pilhas, trocar a lâmpada da sala e ligar para o encanador", result: "success" }));
    });
    return;
  }
  // REST: POST/GET /api/states/<entity> (the sensors the app publishes)
  const st = req.url.match(/^\/api\/states\/([a-z_]+\.[a-z0-9_]+)$/);
  if (st) {
    if (req.method === "POST") {
      let body = "";
      req.on("data", (c) => (body += c));
      req.on("end", () => {
        const b = JSON.parse(body || "{}");
        restStates.set(st[1], { entity_id: st[1], state: String(b.state), attributes: b.attributes || {}, last_changed: new Date().toISOString() });
        res.writeHead(200, { "content-type": "application/json" });
        res.end(JSON.stringify(restStates.get(st[1])));
      });
      return;
    }
    // DELETE: the app removes its sensor (Sensores no Home Assistant off)
    if (req.method === "DELETE") {
      const had = restStates.delete(st[1]);
      res.writeHead(had ? 200 : 404, { "content-type": "application/json" });
      return res.end(JSON.stringify({ message: had ? "Entity removed." : "Entity not found." }));
    }
    const v = restStates.get(st[1]);
    res.writeHead(v ? 200 : 404, { "content-type": "application/json" });
    return res.end(JSON.stringify(v || { message: "Entity not found." }));
  }
  // POST /dev/list {entity_id, name, features, items?, no_subscribe?}: a list created in Home Assistant;
  // DELETE /dev/list/<entity_id>: the list removed (the apps see its state go)
  const dl = req.url.match(/^\/dev\/list(?:\/(todo\.[a-z0-9_]+))?$/);
  if (dl && req.method === "POST") {
    let body = "";
    req.on("data", (c) => (body += c));
    req.on("end", () => {
      const b = JSON.parse(body || "{}");
      lists[b.entity_id] = { name: b.name, device: null, en: b.name, features: b.features ?? 127, no_subscribe: !!b.no_subscribe, items: (b.items || []).map((s) => it(s)) };
      changed(b.entity_id);
      res.writeHead(200, { "content-type": "application/json" });
      res.end(JSON.stringify(stateOf(b.entity_id)));
    });
    return;
  }
  if (dl && dl[1] && req.method === "DELETE") {
    const had = !!lists[dl[1]];
    delete lists[dl[1]];
    for (const c of conns) for (const [sid, sub] of c.subs) if (sub.type === "state") c.event(sid, { event_type: "state_changed", data: { entity_id: dl[1], new_state: null } });
    res.writeHead(had ? 200 : 404, { "content-type": "application/json" });
    return res.end("{}");
  }
  // 2.175.0: POST /dev/rename {from, to}: the entity_id of a list changed in Configurações › Entidades: the event of the
  // registry first, then the state of the old one goes and the new one comes, as Home Assistant does
  if (req.url === "/dev/rename" && req.method === "POST") {
    let body = "";
    req.on("data", (c) => (body += c));
    req.on("end", () => {
      const { from, to } = JSON.parse(body || "{}");
      const l = lists[from];
      regOf(l);
      delete lists[from];
      lists[to] = l;
      fireBus("entity_registry_updated", { action: "update", entity_id: to, old_entity_id: from, changes: { entity_id: from } });
      for (const c of conns) for (const [sid, sub] of c.subs) if (sub.type === "state") c.event(sid, { event_type: "state_changed", data: { entity_id: from, new_state: null } });
      changed(to);
      res.writeHead(200, { "content-type": "application/json" });
      res.end("{}");
    });
    return;
  }
  // 2.128.0: REST, the config flow of local_todo: POST /api/config/config_entries/flow {handler} → {flow_id}; POST
  // /api/config/config_entries/flow/<id> {todo_list_name} → the list todo.<name> (FAKE_FLOW_ABORT=1: the flow aborts)
  const cf = req.url.match(/^\/api\/config\/config_entries\/flow(?:\/([a-z0-9]+))?$/);
  if (cf && req.method === "POST") {
    let body = "";
    req.on("data", (c) => (body += c));
    req.on("end", () => {
      const b = JSON.parse(body || "{}");
      const send = (code, obj) => res.writeHead(code, { "content-type": "application/json" }).end(JSON.stringify(obj));
      if (!cf[1]) {
        if (b.handler !== "local_todo") return send(400, { message: "Invalid handler specified" });
        const flow_id = `f${seq++}`;
        flows.add(flow_id);
        return send(200, { type: "form", flow_id, handler: "local_todo", step_id: "user" });
      }
      if (!flows.delete(cf[1])) return send(404, { message: "Invalid flow specified" });
      if (process.env.FAKE_FLOW_ABORT === "1") return send(200, { type: "abort", flow_id: cf[1], reason: "already_configured" });
      const slug = String(b.todo_list_name || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
      const ei = `todo.${slug}`;
      const entry_id = `e${seq++}`;
      lists[ei] = { name: b.todo_list_name, device: null, en: b.todo_list_name, features: 127, items: [] };
      entries.set(entry_id, ei);
      changed(ei);
      return send(200, { type: "create_entry", flow_id: cf[1], title: b.todo_list_name, result: { entry_id } });
    });
    return;
  }
  // POST /dev/item {entity_id, uid, status, user_id}: someone changed an item on Home Assistant's own screen (2.159.0:
  // the state_changed carries who, new_state.context.user_id)
  if (req.url === "/dev/item" && req.method === "POST") {
    let body = "";
    req.on("data", (c) => (body += c));
    req.on("end", () => {
      const b = JSON.parse(body || "{}");
      const i = lists[b.entity_id].items.find((x) => x.uid === b.uid);
      i.status = b.status;
      changed(b.entity_id, b.user_id ? { user_id: b.user_id } : null);
      res.writeHead(200, { "content-type": "application/json" });
      res.end("{}");
    });
    return;
  }
  // POST /dev/fire {event_type, data}: an event from another app (the CronologIA, an automation)
  if (req.url === "/dev/fire" && req.method === "POST") {
    let body = "";
    req.on("data", (c) => (body += c));
    req.on("end", () => {
      const b = JSON.parse(body || "{}");
      fireBus(b.event_type, b.data || {});
      res.writeHead(200, { "content-type": "application/json" });
      res.end("{}");
    });
    return;
  }
  res.writeHead(404).end();
});
server.on("upgrade", (req, socket, head) => {
  const ws = acceptUpgrade(req, socket, head);
  if (ws) new Conn(ws);
});
server.listen(PORT, () => console.log(`fake Home Assistant on ws://127.0.0.1:${PORT}/api/websocket (token "${TOKEN}")`));
