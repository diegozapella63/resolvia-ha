// ResolvIA app server.
// - Serves the UI through Home Assistant ingress.
// - Relays ONLY to-do commands from the UI to Home Assistant (Supervisor token).
// - Keeps list customization and recurring rules in /data.
// - Reopens recurring tasks N days after they are completed.
// - Dados: exports (JSON, CSV, ZIP), backups in share/resolvia, imports, versions.
import http from "node:http";
import fs from "node:fs";
import crypto from "node:crypto";
import path from "node:path";
import zlib from "node:zlib";
import { fileURLToPath } from "node:url";
import { acceptUpgrade } from "./lib/ws.js";
import { ESPERA_DA_TELA } from "./lib/ha.js";
import { HomeAssistant, paraTela, NAO_DEU } from "./lib/frase.js";
import { Store, datesInfo, taskKey, PHOTO_RE, photoList } from "./lib/store.js";
import { TaskSensors } from "./lib/sensors.js";
import { pendencias, reportHtml, reportPdf, pdfName, listLooks, dueText, graficos } from "./lib/report.js";
import { Recurring } from "./lib/recurring.js";
import { FeriadosApi } from "./lib/feriados-api.js";
import { intervalo, rotulo } from "./lib/repete.js";
import { AI, comLembrancas } from "./lib/ai.js";
import * as memoriaIa from "./lib/memoria-ia.js";
import { csp } from "./lib/seguranca.js";
import { AiUsage } from "./lib/usage.js";
import { Ages } from "./lib/ages.js";
import { Historico, ymd } from "./lib/historico.js";
import { tendencias, mensal, sinais, indicadores, paradasDe } from "./lib/tendencias.js";
import { Guardados } from "./lib/guardados.js";
import { UmaVez } from "./lib/uma-vez.js";
import { Restore } from "./lib/restore.js";
import { Placar, ChavesDadas } from "./lib/placar.js";
import { Recados } from "./lib/recados.js";
import { Inventario } from "./lib/inventario.js";
import { Voice, readRaw, MAX_VOICE_BYTES } from "./lib/voice.js";
import { snapshot, toCSV, backupFiles, parseImport, receberArquivo, erroDoDisco, Backups, listVersions, readVersion, fileStamp, tipoDoArquivo, MAX_ANEXO } from "./lib/data.js";
import { zipStream } from "./lib/zip.js";
import { recusa } from "./lib/administra.js";
import { Notebook } from "./lib/notebook.js";
import { DueAlert, dueParts, ingressUrl, ymd as diaDe } from "./lib/duealert.js";
import { Lembrar } from "./lib/lembrar.js";
import { Correria, ROTA as ROTA_CORRERIA, lembrarTela, telaGuardada } from "./lib/correria.js";
import { Ferramentas, INSTRUCOES } from "./lib/ferramentas.js";
import { VERSION } from "./lib/version.js"; // from resolvia/config.yaml, by the build
import { ler as lerNovidades } from "./lib/novidades.js";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const WWW = path.join(HERE, "www");
const DEV = process.env.RESOLVIA_DEV === "1";
const PORT = Number(process.env.PORT || 8099);
const HA_URL = process.env.HA_WS_URL || "ws://supervisor/core/websocket";
const TOKEN = process.env.SUPERVISOR_TOKEN || process.env.HA_TOKEN || "";
const DATA_DIR = process.env.DATA_DIR || "/data";
const DAY_MS = DEV ? Number(process.env.RESOLVIA_DAY_MS || 0) : 0;
const INGRESS_IPS = new Set(["172.30.32.2"]);
const MEDIA_DIR = process.env.MEDIA_DIR || "/media";
const SHARE_DIR = process.env.SHARE_DIR || "/share";
const MAX_UPLOAD = 30 * 1024 * 1024; // what goes to the AI (extract, chat)
// 2.175.0: Importar: a .zip with the attachments of a house (it was 30 MB: three manuals in PDF went out and did not come in)
const MAX_IMPORT = (DEV && Number(process.env.RESOLVIA_MAX_IMPORT)) || 500 * 1024 * 1024;
const SERVICES = new Set(["add_item", "update_item", "remove_item", "remove_completed_items"]);

// 2.185.0: Mais › Sobre › Novidades da versão (o CHANGELOG.md não muda com o app aberto)
const NOVIDADES = lerNovidades();

const stamp = () => new Date().toISOString().replace("T", " ").slice(0, 19);
const log = {
  info: (m) => console.log(`${stamp()} INFO ${m}`),
  warn: (m) => console.warn(`${stamp()} WARNING ${m}`),
  error: (m) => console.error(`${stamp()} ERROR ${m}`),
};

if (!TOKEN) {
  log.error("No SUPERVISOR_TOKEN. Is homeassistant_api enabled for this app?");
}

const store = new Store(DATA_DIR, log);
// 2.81.0: the photos of the tasks (taken or chosen in the item sheet), one JPEG each
// 2.161.0 (Anexos; o dono: «Pode fazer conforme todas suas sugestões»): also a PNG or a PDF, up to 15 MB each, in the
// same folder and on the same map (data.photos); the name the file had and when it came, in data.anexos
const PHOTO_DIR = path.join(DATA_DIR, "fotos");
const MAX_PHOTO = MAX_ANEXO; // 15 MB
const ANEXO_TIPO = { jpg: "image/jpeg", png: "image/png", pdf: "application/pdf" };
// 2.161.0: Mandar ao Gemini Notebook (lib/notebook.js): a cópia do anexo na pasta de entrada do share, para o CorrerIA
const notebook = new Notebook({ shareRoot: SHARE_DIR, appDir: path.join(SHARE_DIR, "resolvia"), dataDir: DATA_DIR, log });
const guardados = new Guardados(DATA_DIR, log); // 2.183.0: Dados › Apagados
const pedidos = new UmaVez(); // 2.184.0: um item mandado de novo pela fila de quem estava sem conexão
/** The files that no task has any more: out. Ao iniciar, só os parados há 30 dias (uma versão anterior restaurada pode
 * querer a foto de volta); os que a pessoa tirou da tarefa, na hora. */
function sweepPhotos(files = null) {
  // os dados não abriram: a casa vazia não usa foto nenhuma, e a de verdade usa
  if (!files && store.arquivo.naoAbriu) return;
  try {
    const used = store.photosInUse();
    for (const f of files || (fs.existsSync(PHOTO_DIR) ? fs.readdirSync(PHOTO_DIR) : [])) {
      if (!PHOTO_RE.test(f) || used.has(f)) continue;
      const full = path.join(PHOTO_DIR, f);
      if (!files && Date.now() - fs.statSync(full).mtimeMs < 30 * 86400000) continue;
      fs.rmSync(full, { force: true });
      notebook.esquecer([f]);
    }
  } catch (err) {
    log.warn(`Fotos: ${err.message}`);
  }
}
sweepPhotos();
/** 2.175.0: what an import cut in the middle (the power went) left on the disk goes, at the start. */
function limparImportar() {
  for (const [dir, sobra] of [[DATA_DIR, /^importar-[a-f0-9]{12}\.tmp$/], [PHOTO_DIR, /^[a-f0-9]{16}\.(?:jpg|png|pdf)\.tmp$/]]) {
    for (const f of fs.existsSync(dir) ? fs.readdirSync(dir) : []) if (sobra.test(f)) fs.rmSync(path.join(dir, f), { force: true });
  }
}
limparImportar();
/** 2.82.0: the photos in use, for the .zip: [{name, path, size}], read one at a time when their turn comes (2.175.0). */
function photoFiles() {
  const out = [];
  for (const name of store.photosInUse()) {
    try {
      const full = path.join(PHOTO_DIR, name);
      out.push({ name, path: full, size: fs.statSync(full).size });
    } catch (err) {
      /* a file that is gone: the task shows no photo */
    }
  }
  return out;
}
/** The .zip of Exportar and of the backups (lib/zip.js): {size, write}. */
const zipDoBackup = (snap) => zipStream(backupFiles(snap, VERSION, photoFiles()));
/**
 * The photos that came in a .zip (Importar, Restaurar): back to /data/fotos, without touching the ones there, one at a time.
 * With the disk full (or a broken one), the ones put now go, and nothing else changes in the house.
 */
async function putPhotos(raw) {
  const postas = [];
  try {
    for (const p of (raw && raw.fotos_do_zip) || []) {
      const full = path.join(PHOTO_DIR, p.name);
      if (fs.existsSync(full)) continue;
      fs.mkdirSync(PHOTO_DIR, { recursive: true });
      postas.push(`${full}.tmp`);
      await fs.promises.writeFile(`${full}.tmp`, p.data, { mode: 0o600 });
      fs.renameSync(`${full}.tmp`, full);
      postas.push(full);
    }
  } catch (err) {
    for (const f of postas) fs.rmSync(f, { force: true });
    throw erroDoDisco(err);
  }
}
store.trimVersions(); // Versões anteriores: the 3 newest of each kind (older installs kept up to 60)
const ha = new HomeAssistant(HA_URL, TOKEN, log);
const todoStates = new Map();

// ---- Prazo no ResolvIA (2.58.0): the lists whose integration takes no date (the Alexa, the Shopping list) get a
// deadline kept by the app, by the name of the task, like the points. Their state goes to the screen and to the parts of
// the app with the date features on (resolvia_prazo marks them); the date the screen, the repetition, the tools or a
// restore send with add_item/update_item stays here (appSend), and the items come with it (itemsWithDue). A task done
// or deleted loses it. Nothing changes in Home Assistant.
// Notas no ResolvIA (2.166.0; o dono: "compras e tarefas gerais desativa o Notas ali, não deve, devo conseguir também
// preencher"): do mesmo jeito, a lista cuja integração não aceita notas ganha as notas guardadas pelo app (resolvia_notas),
// com as concluídas; a tarefa apagada perde a dela.
const F_DUE = 16 | 32; // SET_DUE_DATE | SET_DUE_DATETIME
const F_DESC = 64; // SET_DESCRIPTION_ON_ITEM
const appDueIds = new Set();
const appDescIds = new Set();
const notasSaem = new Map(); // entity_id -> the task keys the app deleted: their notes go when the list shows them gone
const apagadas = new Map(); // entity_id -> Map(uid -> task key): the tasks the app deleted, until limparApagadas sees them gone
const rawStates = new Map(); // entity_id -> the state of Home Assistant
const rawItems = new Map(); // entity_id -> the items of Home Assistant (without the deadlines of the app)
const itemWatchers = new Set(); // {session, id, entity}: the screens following the items of a list
// the lists whose integration writes dates of its own without taking one (Análise dos Dispositivos: "unavailable
// since…"): those dates are information, so no deadlines of the app there
const infoDates = new Set();
function withAppDue(id, st) {
  const f = Number(st && st.attributes && st.attributes.supported_features) || 0;
  const edita = !!st && !!(f & (1 | 4));
  const due = edita && !(f & F_DUE) && !infoDates.has(id);
  const desc = edita && !(f & F_DESC);
  if (due) appDueIds.add(id);
  else appDueIds.delete(id);
  if (desc) appDescIds.add(id);
  else appDescIds.delete(id);
  if (!due && !desc) return st;
  const attributes = { ...st.attributes, supported_features: f | (due ? F_DUE : 0) | (desc ? F_DESC : 0) };
  if (due) attributes.resolvia_prazo = true;
  if (desc) attributes.resolvia_notas = true;
  return { ...st, attributes };
}
/** The items of a list with the deadlines the app keeps (only the open ones without a date of their own) and its notes. */
function itemsWithDue(id, items) {
  const map = appDueIds.has(id) && store.dues[id];
  const notas = appDescIds.has(id) && store.notas[id];
  if ((!map && !notas) || !Array.isArray(items)) return items;
  return items.map((i) => {
    if (!i) return i;
    const k = taskKey(i.summary);
    const due = map && i.status === "needs_action" && !i.due && map[k];
    const nota = notas && !i.description && notas[k];
    return due || nota ? { ...i, ...(due ? { due } : {}), ...(nota ? { description: nota } : {}) } : i;
  });
}
/** A deadline of the app changed: the screens following the list and the alert see it now. */
function pushDues(id) {
  const raw = rawItems.get(id);
  if (!raw) return;
  const items = itemsWithDue(id, raw);
  recurring.items.set(id, items);
  for (const w of itemWatchers) if (w.entity === id) w.session.event(w.id, { items });
  publishPresence();
  taskSensors.schedule();
}
/** 2.175.0: the open screens read again what the app keeps (the settings, points, rooms, who does it, photos). */
function avisarDados(ev) {
  for (const w of dataWatchers) w.session.event(w.id, ev);
}
/**
 * 2.175.0: what the app keeps by the name of a task (points, room, equipment, who does it, photos) goes with the task the
 * app deletes: a new one with the same name was born with them. Marked before Home Assistant is asked (it sends the list
 * before it answers); the function returned takes the marks back when it refuses. Clearing the done ones marks nothing: a
 * task written again every week keeps what it is worth.
 */
function marcarApagadas(id, itens) {
  const raw = rawItems.get(id) || [];
  const m = apagadas.get(id) || new Map();
  const novas = [];
  for (const x of itens) {
    const it = raw.find((i) => i.uid === x) || raw.find((i) => i.summary === x);
    if (!it || !it.uid || m.has(it.uid)) continue;
    m.set(it.uid, taskKey(it.summary));
    novas.push(it.uid);
  }
  if (m.size) apagadas.set(id, m);
  return () => {
    for (const uid of novas) m.delete(uid);
    if (!m.size) apagadas.delete(id);
  };
}
/** 2.183.0 (Apagados): the tasks about to be deleted, with all the app keeps of each: what the Trazer de volta needs. */
function oQueTinham(id, itens) {
  const lista = itemsWithDue(id, rawItems.get(id) || []);
  return itens.map((x) => lista.find((i) => i.uid === x) || lista.find((i) => i.summary === x)).filter(Boolean).map((i) => {
    const r = regraDe(id, i);
    const regra = r && Object.fromEntries(["days", "tipo", "dias", "dia", "mes", "cada", "desde", "uteis"].filter((k) => r[k] != null).map((k) => [k, r[k]]));
    return {
      item: { summary: i.summary, description: i.description || "", due: i.due || null, status: i.status },
      tinha: { points: store.pointsFor(id, i.summary) || 0, rooms: store.roomsFor(id, i.summary), equips: store.equipsFor(id, i.summary), ext: store.externalFor(id, i.summary) || null, passos: store.passosFor(id, i.summary), photos: store.photosFor(id, i.summary), regra: regra || null },
    };
  });
}
/** The name of a list as the screens show it. */
const nomeDaLista = (id) => ((dueLists().get(id) || {}).name || id);
const nomesNaLista = (id) => new Set((rawItems.get(id) || []).map((i) => taskKey(i.summary)));
/** A file that a task may be leaving stays 30 days more (the Desfazer, a previous version), counted from now: see sweepPhotos. */
function segurarFoto(f) {
  try {
    const full = path.join(PHOTO_DIR, f);
    const meta = store.anexoMeta(f);
    if (!meta.em) store.setAnexoMeta(f, { nome: meta.nome, em: Math.round(fs.statSync(full).mtimeMs) }); // the day the screen shows
    fs.utimesSync(full, new Date(), new Date());
  } catch (e) {
    /* the file is gone */
  }
}
/** What the app keeps of a task goes, but its files (segurarFoto). */
function esquecerTarefa(id, key) {
  const fotos = store.photosFor(id, key);
  const n = store.forgetTask(id, key);
  const usadas = store.photosInUse();
  for (const f of fotos) if (!usadas.has(f)) segurarFoto(f);
  return n;
}
/** The marked ones that are out of the list: what was theirs goes, unless another with the name is there or a repetition brings it back. */
function limparApagadas(id) {
  const m = apagadas.get(id);
  if (!m) return;
  const raw = rawItems.get(id) || [];
  const uids = new Set(raw.map((i) => i.uid));
  const nomes = new Set(raw.map((i) => taskKey(i.summary)));
  const voltam = new Set(recurring.rulesFor(id).map((r) => taskKey(r.match || r.summary)));
  let n = 0;
  for (const [uid, key] of [...m]) {
    if (uids.has(uid) || (voltam.has(key) && !nomes.has(key))) continue;
    m.delete(uid);
    if (!nomes.has(key)) n += esquecerTarefa(id, key);
  }
  if (!m.size) apagadas.delete(id);
  if (!n) return;
  avisarDados({ apagadas: true });
  publishPresence();
}
/**
 * A rename takes the deadline and the notes the app keeps along before Home Assistant tells the old name is gone (it sends the
 * list before it answers). 2.177.0: refused, or with Home Assistant away, the function returned puts them back (the task, with
 * the name it had, lost them); without an answer the new name keeps them too, and the next list says which one is right.
 */
function levarAoNome(id, de, para) {
  if (taskKey(de) === taskKey(para)) return () => {};
  const era = [de, para].map((n) => [n, store.dueFor(id, n), store.notaFor(id, n)]);
  const noAr = ha.ready;
  if (appDueIds.has(id)) store.renameDue(id, de, para);
  if (appDescIds.has(id)) store.renameNota(id, de, para);
  return (err) => {
    for (const [n, due, nota] of noAr && !err.doHA ? era.slice(0, 1) : era) {
      if (appDueIds.has(id)) store.setDue(id, n, due);
      if (appDescIds.has(id)) store.setNota(id, n, nota);
    }
  };
}
/** ha.send for the parts that change tasks: the date of a list without dates and the notes of a list without notes stay in the app. */
async function appSend(msg, timeout) {
  if (msg && msg.type === "todo/item/list") {
    const r = await ha.send(msg, timeout);
    return r && (appDueIds.has(msg.entity_id) || appDescIds.has(msg.entity_id)) ? { ...r, items: itemsWithDue(msg.entity_id, r.items) } : r;
  }
  const todo = msg && msg.type === "call_service" && msg.domain === "todo";
  const ids = todo ? [].concat((msg.target && msg.target.entity_id) || []) : [];
  // 2.166.0: the tasks the app deletes from a list without notes: their notes go when the list shows them gone (not before:
  // the repetition adds the next one, with the same name, before deleting the done one)
  if (todo && (msg.service === "remove_item" || msg.service === "remove_completed_items") && ids.length === 1 && appDescIds.has(ids[0])) {
    const raw = rawItems.get(ids[0]) || [];
    const sai = msg.service === "remove_item" ? [].concat((msg.service_data && msg.service_data.item) || []).map(String) : null;
    const keys = raw.filter((i) => (sai ? sai.includes(i.uid) || sai.includes(i.summary) : i.status === "completed")).map((i) => taskKey(i.summary));
    if (sai) for (const k of sai) if (!raw.some((i) => i.uid === k)) keys.push(taskKey(k));
    if (keys.length) notasSaem.set(ids[0], new Set([...(notasSaem.get(ids[0]) || []), ...keys]));
  }
  if (todo && msg.service === "remove_item" && ids.length === 1) {
    const { fica, ...pedido } = msg; // 2.183.0: fica: it goes to another list, or comes back by its repetition
    const itens = [].concat((msg.service_data && msg.service_data.item) || []).map(String);
    const eram = fica ? [] : oQueTinham(ids[0], itens);
    const desmarcar = marcarApagadas(ids[0], itens);
    try {
      const out = await ha.send(pedido, timeout);
      guardados.apagou(ids[0], nomeDaLista(ids[0]), eram);
      return out;
    } catch (err) {
      desmarcar();
      throw err;
    }
  }
  const muda = todo && (msg.service === "add_item" || msg.service === "update_item");
  const id = muda && ids.length === 1 && (appDueIds.has(ids[0]) || appDescIds.has(ids[0])) ? ids[0] : null;
  const nova = todo && msg.service === "add_item" && ids.length === 1 ? String((msg.service_data || {}).item || "") : "";
  if (!id) {
    const out = await ha.send(msg, timeout);
    if (nova) guardados.voltou(ids[0], nova);
    return out;
  }
  const data = { ...(msg.service_data || {}) };
  const appDue = appDueIds.has(id);
  const appDesc = appDescIds.has(id);
  const hasDue = appDue && ("due_date" in data || "due_datetime" in data);
  const due = data.due_datetime || data.due_date || null;
  const hasDesc = appDesc && "description" in data;
  const nota = data.description;
  if (appDue) {
    delete data.due_date;
    delete data.due_datetime;
  }
  if (appDesc) delete data.description;
  let summary = msg.service === "add_item" ? String(data.item || "") : null;
  let volta = () => {};
  if (msg.service === "update_item") {
    const it = (rawItems.get(id) || []).find((i) => i.uid === data.item || i.summary === data.item);
    const before = it ? it.summary : String(data.item || "");
    summary = data.rename ? String(data.rename) : before;
    if (data.rename && before) volta = levarAoNome(id, before, data.rename);
  }
  // only the date or the notes changed: nothing for Home Assistant
  const soAqui = msg.service === "update_item" && Object.keys(data).length <= 1;
  const out = soAqui
    ? {}
    : await ha.send({ ...msg, service_data: data }, timeout).catch((err) => {
        volta(err);
        throw err;
      });
  if (hasDue && summary) store.setDue(id, summary, due);
  let novaSem = false;
  if (summary && hasDesc) store.setNota(id, summary, nota);
  // a new task without notes doesn't take the notes of a gone one with the same name
  else if (summary && appDesc && msg.service === "add_item" && store.notaFor(id, summary) && !(rawItems.get(id) || []).some((i) => taskKey(i.summary) === taskKey(summary))) {
    store.setNota(id, summary, null);
    novaSem = true;
  }
  if (summary && (hasDue || hasDesc || novaSem)) pushDues(id);
  if (nova) guardados.voltou(id, nova);
  return out;
}
const haApp = new Proxy(ha, {
  get(t, k) {
    if (k === "send") return appSend;
    const v = t[k];
    return typeof v === "function" ? v.bind(t) : v;
  },
});
/** Mais > Configurações > Opções > Repetição: the automatic repetition is on (unset: on when there are rules, so nothing stops after an update). */
const repeatOn = () => {
  const v = store.prefs.app.repeat_on;
  return v === undefined ? Object.keys(store.rules || {}).length > 0 : v === true;
};
// 2.119.0: a list with deadlines on (a fixed repetition comes back the next day, already with its next day as the deadline)
const prazosDe = (id) => {
  const st = todoStates.get(id);
  const f = Number(st && st.attributes && st.attributes.supported_features) || 0;
  return store.prefs.app.due_off !== true && !!(f & F_DUE) && !datesInfo(store.prefs.lists[id], f);
};
// 2.158.0 (o dono: «os prazos podem contar só os dias úteis»): os feriados nacionais da BrasilAPI, um pedido por ano,
// em /data/feriados.json; sem ela, a conta do lib/feriados.js
const feriadosApi = new FeriadosApi({ dir: DATA_DIR, log, app: "ResolvIA" });
feriadosApi.carregar();
// 2.160.0 (o dono, na revisão das configurações: «Sim, todos»): a BrasilAPI só com o Controlar prazos, a repetição ligada e
// alguma repetição em Somente dias úteis; sem isso, nenhum pedido (a tela e o prazo usam a conta do lib/feriados.js)
const precisaFeriados = () => store.prefs.app.due_off !== true && repeatOn() && Object.values(store.rules || {}).some((r) => r && r.uteis === true);
const buscarFeriados = () => (precisaFeriados() ? feriadosApi.atualizar().catch((err) => log.warn(`Feriados: ${err.message}`)) : Promise.resolve());
const recurring = new Recurring({ ha: haApp, store, log, states: todoStates, dayMs: DAY_MS, enabled: repeatOn, prazos: prazosDe });
// 2.188.0 (os passos): a tarefa que se repete volta com eles por fazer
recurring.on("voltou", (id, summary) => {
  if (store.limpaPassos(id, summary)) avisarDados({ passos: true });
});
// 2.159.0 (o dono: «gráficos que realmente importam, que tragam coisas boas ou ruins»): o retrato de cada dia e cada
// conclusão (quando, quem, no prazo), em historico_dias.json e historico_itens.json, para os gráficos de tendência
const historico = new Historico({ dir: DATA_DIR, log });
const restore = new Restore({ ha: haApp, store, recurring, states: todoStates, log, historico });
const LIVRE = DEV && process.env.RESOLVIA_LIVRE; // nos testes: os bytes livres na pasta share
const backups = new Backups({ dir: path.join(SHARE_DIR, "resolvia"), ...(LIVRE ? { livre: () => Number(LIVRE) } : {}) });
backups.limpar();
const placar = new Placar({ shareDir: SHARE_DIR });
// Cômodos do InventarIA (Mais › Configurações › Integrações; off by default): a room for each task
const roomsOn = () => store.prefs.app.rooms_on === true;
// … and the equipment (Mais › Configurações › Integrações › InventarIA › Usar equipamentos; off by default): an item for each task
const equipsOn = () => store.prefs.app.equips_on === true;
// 2.79.0, InventarIA › Usar bens (on unless turned off): the area Bens of the InventarIA, when it has one
// 2.80.0: desligado de início (o dono pediu); quem liga é a chave Usar bens
const bensOn = () => store.prefs.app.bens_on === true;
// 2.102.0: o Usar bens vale sozinho, sem o Usar equipamentos: um bem é um item da área Bens, ligado à tarefa como um equipamento
// (itemsOn: os itens de uma tarefa valem; só com o Usar bens, os itens são só os bens)
const itemsOn = () => equipsOn() || bensOn();
const inventario = new Inventario({ shareDir: SHARE_DIR, log, enabled: roomsOn, items: itemsOn, bens: bensOn, soBens: () => bensOn() && !equipsOn(), onChange: () => {
    // 2.185.5: an item that changed rooms there takes its tasks along: they stayed in the room of before
    for (const [lista, tarefas] of Object.entries(itemsOn() ? store.equips : {})) for (const chave of Object.keys(tarefas)) roomsFromEquips(lista, chave);
    publishPresence();
    // 2.172.1: the open screens read the rooms again (the InventarIA answered after them)
    avisarDados({ comodos: true });
  } });
// 2.79.0, Opções › Exibição › De quem é (off unless turned on): off, every list is everyone's (what was chosen is kept)
const ownersOn = () => store.prefs.app.owners_on === true;
const ownerOf = (prefs) => (ownersOn() && prefs && prefs.owner) || "";
if (store.prefs.app.owners_on === undefined && Object.keys(store.owners).length) store.setAppPrefs({ owners_on: true }); // a house that already used it
/** What the screens need: what is on, the rooms and items of the InventarIA, and the room and item of each task. */
function roomsState() {
  return { on: roomsOn(), equips_on: equipsOn(), bens_on: bensOn(), ...inventario.state, map: roomsOn() ? store.rooms : {}, emap: itemsOn() ? store.equips : {} };
}

/**
 * With equipment, the room of a task is the room of its items (one or several; the screens lock it);
 * without equipment, it stays as chosen.
 */
function roomsFromEquips(entityId, summary) {
  if (!roomsOn() || !itemsOn()) return;
  const ids = store.equipsFor(entityId, summary);
  if (!ids.length) return;
  const rooms = [...new Set(ids.map((id) => (inventario.state.itens.find((i) => i.id === id) || {}).comodo).filter((c) => inventario.nameOf(c)))]; // só um cômodo de lá: outro não se grava
  if (rooms.length && String(rooms) !== String(store.roomsFor(entityId, summary))) store.setRoom(entityId, summary, rooms);
}

const pad2 = (n) => String(n).padStart(2, "0");
const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
};

// the keys the completions gave, for an hour: undoing after midnight takes back the points of yesterday's key
const chavesDadas = new ChavesDadas();

/** Points to the CronologIA scoreboard (it listens to this event; 2.185.5: closed, it takes them when it opens: lib/recados.js). */
async function sendPoints(data) {
  await ha.send({ type: "fire_event", event_type: "cronologia_pontos", event_data: recados.guardar("cronologia_pontos", { ...data, origem: "ResolvIA" }) });
}

/**
 * What completing (done) or reopening a task means for the scoreboard, without doing it: {points: 0[, reason]} (nothing
 * to give), {ask: true, points, participantes} (who did it?), {key, who, points, participantes, mirrored?} (to give) or
 * {undo: key}. msg: {entity_id, uid, summary, done, quem?, userId?} (quem: a name of the scoreboard; userId: the user of
 * Home Assistant, as in its usuarios). A wrong quem throws invalid_format.
 */
function pointsPlan(msg) {
  const uid = String(msg.uid).slice(0, 300).replace(/\|/g, "");
  const wrong = () => Object.assign(new Error("Essa pessoa não está no placar."), { code: "invalid_format" });
  // a maintenance or routine of the CronologIA: it marks it done itself; we only say who (or undo)
  const esp = placar.doCronologia(msg.entity_id, msg.uid);
  if (esp) {
    const key = `espelho|${msg.entity_id}|${uid}`;
    if (!msg.done) return { undo: key };
    const pe = placar.read();
    // Recompensas off here: the CronologIA still marks it done, with no one's points
    if (!store.prefs.app.points_on || !esp.pontos || !pe || !pe.ativo) return { points: 0 };
    const who = msg.quem ? placar.participant(String(msg.quem)) : pe.usuarios[msg.userId] || null;
    if (msg.quem && !who) throw wrong();
    if (!who) return { ask: true, points: esp.pontos, participantes: pe.participantes };
    return { key, who, points: esp.pontos, participantes: pe.participantes, mirrored: true };
  }
  const n = store.prefs.app.points_on ? store.pointsFor(msg.entity_id, String(msg.summary || "")) : 0;
  if (!n) return { points: 0 };
  const key = `resolvia|${msg.entity_id}|${uid}|${today()}`;
  if (!msg.done) return { undo: key };
  const p = placar.read();
  if (!p || !p.ativo) return { points: 0, reason: "placar" };
  const who = msg.quem ? placar.participant(String(msg.quem)) : p.usuarios[msg.userId] || null;
  if (msg.quem && !who) throw wrong();
  if (!who) return { ask: true, points: n, participantes: p.participantes };
  return { key, who, points: n, participantes: p.participantes };
}

/** Completing or reopening a task, for the scoreboard of the CronologIA (the screen and the CorrerIA): see pointsPlan. */
async function pointsDone(msg) {
  const plan = pointsPlan(msg);
  const tarefa = `${msg.entity_id}|${msg.uid}`;
  if (plan.undo) {
    // a chave que a conclusão deu (concluída às 23h50, desfeita às 00h10: a de hoje é outra)
    const chave = chavesDadas.desfazer(tarefa, plan.undo);
    await sendPoints({ acao: "desfazer", chave });
    historico.desfez(msg.entity_id, String(msg.uid));
    return { points: 0, key: chave };
  }
  if (!plan.who) return plan;
  const { mirrored, ...out } = plan;
  await sendPoints({ acao: "somar", chave: plan.key, quem: plan.who, pontos: plan.points, titulo: String(msg.summary || "Tarefa").slice(0, 120) });
  chavesDadas.dar(tarefa, plan.key);
  historico.quem(msg.entity_id, String(msg.uid), plan.who); // 2.159.0: o mesmo quem do Extrato, no Concluídas por pessoa
  log.info(`+${plan.points} para ${plan.who}: ${msg.summary}${mirrored ? " (CronologIA)" : ""}`);
  return out;
}

/** Mais > Configurações > Integrações > Recompensas, and the points of each task. */
function pointsState(userId) {
  const p = placar.read();
  return { on: !!store.prefs.app.points_on, points: store.points, placar: placar.view(userId), espelho: (p && p.espelho) || {} };
}
/** Import or restore, then tell the other apps about the lists again. */
async function restoreAll(raw, reason, opts) {
  for (const f of store.photosInUse()) segurarFoto(f); // 2.176.0: the copy of before (Versões anteriores) still has them
  await putPhotos(raw); // 2.82.0: the photos of the .zip, before the tasks that have them
  const out = await restore.run(raw, reason, opts);
  publishPresence();
  correria.publish(); // the switch of the CorrerIA may have come with the backup
  return out;
}
const HA_REST = process.env.HA_REST_URL || "http://supervisor/core/api";
// Falar: the speech-to-text of Home Assistant (Assist)
const voice = new Voice({ ha, rest: HA_REST, token: TOKEN, log, pick: () => store.prefs.app.voice_engine || "" });
const usage = new AiUsage({ dir: DATA_DIR, sensor: "sensor.resolvia_ia_hoje", label: "ResolvIA", rest: HA_REST, token: TOKEN, log, enabled: () => store.prefs.app.sensors_on === true && !store.prefs.app.ai_off });
const ai = new AI({ ha, log, mediaDir: MEDIA_DIR, selected: () => store.prefs.app.ai_entity || "", selectedPhotos: () => store.prefs.app.ai_photos || "", usage, external: () => store.prefs.app.ext_off !== true });
const itemSubs = new Map(); // entity_id -> subscription (for the recurring engine and the ages)
// Mais › Configurações › Opções › Prazos › Avisar o que vence hoje: the lists as the screens show them (name, deadlines on or not)
const dueLists = () => {
  const out = new Map();
  for (const [id, st] of todoStates) {
    if (!st || st.state === "unavailable" || st.state === "unknown") continue;
    const all = (store.prefs.lists || {})[id] || {};
    const prefs = ownersOn() || !all.owner ? all : { ...all, owner: "" }; // De quem é off: the alert goes to everyone
    out.set(id, { name: prefs.name || (st.attributes && st.attributes.friendly_name) || id, features: Number((st.attributes && st.attributes.supported_features) || 0), prefs });
  }
  return out;
};
// it goes to each person of Home Assistant, on the phones tied to them there
const dueAlert = new DueAlert({ ha, store, lists: dueLists, items: recurring.items, log });
// Sensores no Home Assistant (2.64.0): atrasados, vence hoje e compras, with the same switch of sensor.resolvia_ia_hoje
const taskSensors = new TaskSensors({ rest: HA_REST, token: TOKEN, log, enabled: () => store.prefs.app.sensors_on === true, lists: dueLists, items: recurring.items, dueOn: () => store.prefs.app.due_off !== true, ownersOn: () => store.prefs.app.owners_on === true, idades: () => ages.all() });

// Mais › Configurações › Integrações › CorrerIA (off by default; it does not need Usar IA): the WhatsApp, the Claude and
// the Gemini read and change the lists through the tools (lib/ferramentas.js), with the key of share/resolvia/correria.json
const correriaOn = () => store.prefs.app.correria_on === true;
/** O recursos do correria.json: cada recurso do app e se está ligado. */
// 2.161.0: anexos (sem opção para desligar: sempre)
const recursosLigados = () => ({ prazos: store.prefs.app.due_off !== true, pontos: store.prefs.app.points_on === true, responsaveis: store.prefs.app.owners_on === true, ia: store.prefs.app.ai_off !== true, anexos: true });
// 2.161.0: o Mandar ao Gemini Notebook aparece só com o CorrerIA ligado aqui e conectado ao Gemini Notebook lá
const nbOn = () => correriaOn() && notebook.conectado();
const notebookTela = () => notebook.paraTela(store.photosInUse(), nbOn());
// as lembranças da casa (do CorrerIA) vão para a IA daqui, só com a opção CorrerIA ligada
// 1 memória só, da casa, de todos os apps da família: na pasta share do Home Assistant, fora da pasta de cada app
const MEMORIA_ARQ = process.env.MEMORIA_IA_ARQ || path.join(SHARE_DIR, "familia", "memoria_ia.json");
comLembrancas(() => memoriaIa.memoriaTexto(MEMORIA_ARQ));
// 2.126.0, o Adicionar do CorrerIA (o dono: "não queria escrever as telas do zero no correria para inserir, ele deveria
// abrir a tela do próprio app"): o correria.json diz a tela do app no navegador (tela: o X-Ingress-Path, guardado em
// /data/tela.txt; sem ela ainda, o app nunca foi aberto, fica de fora) e o que o + daqui cria pela janela de cadastro
// (novos, na ordem do +): o Item, que não depende de opção nenhuma. O CorrerIA abre <tela>/?novo=item&janela=1 (janela.js).
const TELA_ARQ = path.join(DATA_DIR, "tela.txt");
// 2.128.0 (o dono, no CorrerIA: "a parte do resolvia coloca para adicionar categorias também, alem do item"; aqui a
// categoria de uma tarefa é a lista dela): a Lista (a janela Nova lista), só com o acesso ao Home Assistant que a cria.
const NOVOS = [{ tipo: "item", nome: "Item", ic: "list-checks" }, ...(TOKEN ? [{ tipo: "lista", nome: "Lista", ic: "list-plus" }] : [])];
const correria = new Correria({
  about: { app: "resolvia", nome: "ResolvIA", assunto: "listas de tarefas da casa: o que fazer, prazos, compras, repetição e pontos" },
  dir: path.join(SHARE_DIR, "resolvia"), dataDir: DATA_DIR, port: PORT, version: VERSION, log, enabled: correriaOn,
  url: process.env.RESOLVIA_URL_INTERNA || "",
  // 2.160.0: o que está ligado (config/recursos.md, o contrato da família): prazos = Controlar prazos, pontos = Usar
  // recompensas, responsaveis = De quem é, ia = Usar IA
  extra: () => ({ tela: telaGuardada(TELA_ARQ) || undefined, novos: NOVOS, recursos: recursosLigados() }),
});
// 2.163.0 (o dono: «tem que ter como configurar os dois [Claude e Gemini] e em todos os apps… lá nas caixas de seleção das
// IAs»): the Claude and the Gemini of the CorrerIA in the AI selects, with this option on (lib/correria.js)
ai.correria = correria;
// 2.181.0: the Gemini of the CorrerIA in the Falar too, for who chooses it (lib/voice.js)
voice.gemini = correria.paraFalar(usage);
/** The lists for the tools, in the order of the app, with the names and what each one takes. */
/** 2.101.0: a list of shopping, as the screen sees it (the icon chosen, or the one the name gives: guessIcon of util.js). */
function isShoppingList(id, look, prefs) {
  if (prefs.icon) return prefs.icon === "shopping-cart";
  return /shopping|compra|mercado|supermerc|feira/.test(`${(look && look.name) || ""} ${(look && look.group) || ""} ${id}`.toLowerCase());
}

async function toolLists() {
  const looks = await lookOfLists();
  const dueOn = store.prefs.app.due_off !== true;
  const rows = [...todoStates].map(([id, st]) => {
    const prefs = store.prefs.lists[id] || {};
    const features = Number(st.attributes.supported_features) || 0;
    return { id, name: looks.get(id).name, features, hidden: !!prefs.hidden, owner: ownerOf(prefs), unavailable: st.state === "unavailable" || st.state === "unknown", compras: isShoppingList(id, looks.get(id), prefs), due: dueOn && !datesInfo(prefs, features) };
  });
  const order = [...looks.keys()];
  return rows.sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
}
/**
 * 2.91.0: a new list in Home Assistant, as the person does on the screen (Adicionar integração › Lista de tarefas local):
 * the config flow of local_todo, by the REST API. Returns the id of the new to-do entity (or "" when it is not there yet).
 */
async function createList(name) {
  try {
    return await criarLista(name);
  } catch (err) {
    log.warn(`Nova lista: ${err.message}`); // the screen and the CorrerIA say how to make it in Home Assistant
    throw err;
  }
}
async function criarLista(name) {
  const post = async (url, body) => {
    const res = await fetch(`${HA_REST}${url}`, { method: "POST", headers: { Authorization: `Bearer ${TOKEN}`, "Content-Type": "application/json" }, body: JSON.stringify(body), signal: AbortSignal.timeout(15000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
  };
  const flow = await post("/config/config_entries/flow", { handler: "local_todo", show_advanced_options: false });
  const done = await post(`/config/config_entries/flow/${encodeURIComponent(flow.flow_id)}`, { todo_list_name: name });
  if (!done || done.type !== "create_entry") throw new Error((done && (done.reason || JSON.stringify(done.errors || {}))) || "sem resposta");
  const entry = done.result && done.result.entry_id;
  for (let i = 0; i < 10 && entry; i++) {
    const reg = await ha.send({ type: "config/entity_registry/list" }).catch(() => []);
    const e = (reg || []).find((x) => x.config_entry_id === entry && String(x.entity_id).startsWith("todo."));
    if (e) return e.entity_id;
    await new Promise((r) => setTimeout(r, 300));
  }
  return "";
}
/** The user of Home Assistant of a request: the header the ingress puts (RESOLVIA_DEV_USER_ID: test hook, dev mode only). */
const usuarioDe = (headers) => headers["x-remote-user-id"] || (DEV && process.env.RESOLVIA_DEV_USER_ID) || null;
/**
 * What only who administers Home Assistant does (lib/administra.js): a new list (2.128.0) and (2.176.0, o dono: "sim para
 * todos") Importar, Restaurar and Começar do zero. A child or a guest with a user there opened the app and erased the house.
 */
const SO_QUEM_ADMINISTRA = {
  "resolvia/lists/create": "listas",
  "resolvia/versions/restore": "restaurar",
  "resolvia/backups/restore": "restaurar",
  "resolvia/data/erase": "zerar",
};
/** null when they may; else what to answer: {code, status, message}. */
const soQuemAdministra = (userId, acao) => recusa(ha, userId, acao, DEV);
/** The user of Home Assistant of a person ({id: "person.ana"}), for who is who in the scoreboard. */
async function userOf(pessoa) {
  const id = String((pessoa && pessoa.id) || "");
  if (!/^person\.[a-z0-9_]+$/.test(id)) return null;
  const st = (await ha.send({ type: "get_states" })).find((s) => s.entity_id === id);
  return (st && st.attributes.user_id) || null;
}
/** Mais › Configurações (and the tools of the CorrerIA, 2.101.0): the settings saved, with what each one sets going. */
function applyApp(raw) {
  const prefs = store.setAppPrefs(raw);
  const p = raw || {};
  if ("points_on" in p || "due_off" in p) publishPresence();
  if ("rooms_on" in p || "equips_on" in p || "bens_on" in p) inventario.refresh().then(() => publishPresence()).catch(() => {});
  if ("owners_on" in p) publishPresence();
  if ("backup_auto" in p && p.backup_auto !== false) backupSozinho(); // ligou: já olha se falta um
  // Sensores no Home Assistant: on creates the sensor now, off removes it
  // 2.102.0 (o dono: "se o usar IA tá desativado não faz sentido esse sensor de IA"): o sensor de IA só com o Usar IA ligado
  if ("sensors_on" in p || "ai_off" in p) (usage.enabled() ? usage.publish() : usage.remove()).catch(() => {});
  if ("sensors_on" in p) {
    (store.prefs.app.sensors_on === true ? taskSensors.publish() : taskSensors.remove()).catch(() => {});
  }
  // Controlar prazos or a list hidden/shown: the sensors follow
  if ("due_off" in p || "owners_on" in p) taskSensors.schedule();
  if ("repeat_on" in p) {
    // back on: completed items with a rule start counting now; off: nothing comes back
    for (const [eid, items] of recurring.items) recurring.process(eid, items);
    publishPresence();
  }
  // CorrerIA: on writes share/resolvia/correria.json, off removes it (and the key stops working)
  if (["correria_on", "due_off", "points_on", "owners_on", "ai_off"].some((k) => k in p)) correria.publish();
  // os feriados: ligou o Controlar prazos ou a repetição (com alguma em dia útil), eles vêm
  if ("due_off" in p || "repeat_on" in p) buscarFeriados();
  return prefs;
}

/**
 * Começar do zero (2.107.0): the lists that are on here (not left out, not unavailable), with their items. 2.176.0: only the
 * ones that take new items too: restoring the copy could not put the others back (the screen says which ones stay).
 */
async function eraseLists() {
  return (await restore.lists()).filter((l) => {
    const st = todoStates.get(l.entity_id);
    const f = Number((st && st.attributes && st.attributes.supported_features) || 0);
    const apagaEDevolve = !!(f & 1) && !!(f & 2); // CREATE_TODO_ITEM, DELETE_TODO_ITEM
    return !(store.prefs.lists[l.entity_id] || {}).hidden && st && st.state !== "unavailable" && st.state !== "unknown" && apagaEDevolve;
  });
}

/** Everything in the house, for Exportar, the backups and the copy of before Começar do zero (lib/data.js). */
const retratoDaCasa = (lists) => snapshot(store, lists, VERSION, { idades: ages.all(), historico: historico.copia() });

/** Takes the items out of those lists (the ones the CronologIA put there stay: they are its routines). Returns how many. */
async function eraseItems(lists) {
  let n = 0;
  for (const l of lists) {
    const uids = l.items.filter((i) => i.uid && !placar.mirrored(l.entity_id, i.uid)).map((i) => i.uid);
    if (!uids.length) continue;
    try {
      await ha.send({ type: "call_service", domain: "todo", service: "remove_item", service_data: { item: uids }, target: { entity_id: l.entity_id } });
      n += uids.length;
    } catch (err) {
      log.warn(`Começar do zero: não consegui apagar os itens de ${l.entity_id}: ${err.message}`);
    }
  }
  return n;
}

async function makeBackup(lists = null) {
  store.arquivo.conferir(); // never an empty house in the place of the one that did not open
  await ha.whenReady();
  const snap = retratoDaCasa(lists || (await restore.lists()));
  const out = await backups.save(zipDoBackup(snap));
  log.info(`Backup criado em ${out.folder}/${out.name} (${snap.lists.length} listas)`);
  return out;
}

/**
 * 2.183.0, Dados › Criar backup sozinho: the same ZIP, when there is none of the last 7 days. 2.185.0: on unless turned off;
 * a house without any item (a new one) has nothing to keep, and a copy of it would take the place of a good one.
 */
let fazendoBackup = false;
async function backupSozinho() {
  if (fazendoBackup || store.prefs.app.backup_auto === false || store.arquivo.naoAbriu || !ha.ready || !todoStates.size) return;
  fazendoBackup = true;
  try {
    if (backups.falta()) {
      // ele nunca enche o disco: espera, e Dados diz que está parado (o sem_espaco da lista); o Criar backup do botão vale
      if (backups.semEspaco()) return log.warn("Backup sozinho: há menos de 2 GB livres na pasta share");
      const lists = await restore.lists();
      if (lists.some((l) => l.items.length)) await makeBackup(lists);
    }
  } catch (err) {
    log.warn(`Backup sozinho: ${err.message}`);
  } finally {
    fazendoBackup = false;
  }
}

/** Comece por aqui: the AI picks where to start (the screen and, 2.101.0, the CorrerIA); one at a time. */
function runSuggest(items) {
  if (!suggestRun) {
    suggestRun = ai
      .suggest(items)
      .then((out) => {
        lastSuggest = { at: Date.now(), picks: out.picks, provider: out.provider };
        saveSuggest();
        return lastSuggest;
      })
      .finally(() => {
        suggestRun = null;
      });
  }
  return suggestRun;
}

const ferramentas = new Ferramentas({
  // 2.87.0: the reading of a photo or a PDF by the AI of this app (the same of Fotos e mensagens), for resolvia_ler_arquivo
  ler: async ({ text, images, lists }) => {
    if (store.prefs.app.ai_off) throw new Error("a IA está desligada no ResolvIA (Mais › Configurações › Integrações › Usar IA).");
    const rooms = roomsOn() ? inventario.state.comodos.map((c) => ({ id: c.id, name: c.nome })) : [];
    return ai.extract({ text, images, lists, rooms, equips: [], kind: "arquivo" }); // Uso da IA: Ler arquivo pelo CorrerIA
  },
  // 2.82.0: a photo that came by the CorrerIA: kept as a file of the photos, like one sent by the screen
  addPhoto: (jpg) => {
    fs.mkdirSync(PHOTO_DIR, { recursive: true });
    const file = `${crypto.randomBytes(8).toString("hex")}.jpg`;
    fs.writeFileSync(path.join(PHOTO_DIR, file), jpg, { mode: 0o600 });
    return file;
  },
  lists: toolLists,
  anexoInfo: (f) => anexoInfo(f), // 2.161.0: the name, type, size and date of an attachment, for resolvia_anexos
  items: async (id) => (await appSend({ type: "todo/item/list", entity_id: id })).items,
  call: (service, data, entityId, mais = {}) => appSend({ type: "call_service", domain: "todo", service, service_data: data, target: { entity_id: [entityId] }, ...mais }),
  store,
  recurring,
  placar,
  inventario,
  on: () => ({ due: store.prefs.app.due_off !== true, repeat: repeatOn(), points: !!store.prefs.app.points_on, rooms: roomsOn(), equips: itemsOn(), ext: store.prefs.app.ext_off !== true, owners: ownersOn() }),
  // 2.91.0: o Comece por aqui (a última escolha da IA) e uma lista nova no Home Assistant, para as ferramentas do CorrerIA
  suggest: () => lastSuggest,
  // 2.101.0: o que só a tela fazia: o Comece por aqui de novo, as opções, tirar fotos, as repetições e o backup
  runSuggest: (items) => {
    if (store.prefs.app.ai_off) throw new Error("a IA está desligada no ResolvIA (Mais › Configurações › Integrações › Usar IA).");
    return runSuggest(items);
  },
  setApp: (p) => applyApp(p),
  prefs: () => store.prefs.app,
  recipients: () => dueAlert.recipients(),
  lembrar: (chave, person, de) => lembrarDe(chave, person, de),
  setPhotos: (listId, summary, files) => {
    sweepPhotos(store.setPhotos(listId, summary, files, null));
    publishPresence();
  },
  clearRules: () => {
    const n = recurring.clearAll();
    log.info(`Repetições apagadas: ${n}`);
    publishPresence();
    return n;
  },
  backup: () => makeBackup(),
  ages: () => ages.all(), // 2.99.0: há quanto tempo cada pendente está na lista (na_lista_ha_dias)
  // 2.159.0: os gráficos de tendência (indicadores), os sinais ruins (o agora e as rondas) e quem concluiu
  indicadores: (a) => indicadoresAgora(a),
  sinais: () => sinaisAgora(),
  // quem pediu pelo CorrerIA: o nome dele no placar ou no Home Assistant (o mesmo da tela), senão o que o CorrerIA diz
  quemFez: async (lista, uid, nome, pessoa = null) => {
    const u = pessoa ? await userOf(pessoa).catch(() => null) : null;
    historico.quem(lista, uid, (u && pessoaDoUsuario(u)) || nome);
  },
  createList,
  userOf,
  pointsPlan,
  pointsDone,
  roomsFromEquips,
  changed: () => publishPresence(),
  now: () => Date.now(),
});

// 2.187.0 (a ideia RE-N04): Lembrar alguém: o aviso no celular da pessoa, com Concluir e Mais tarde (lib/lembrar.js). A chave de um
// item é a das ferramentas, <lista>:<uid>
const itemDaChave = (chave) => {
  const lista = chave.slice(0, chave.indexOf(":"));
  const itens = recurring.items.get(lista);
  if (!itens || !itens.length) return undefined; // a lista não chegou (ou um soluço do Home Assistant)
  return itens.find((i) => i && String(i.uid || i.summary) === chave.slice(lista.length + 1) && i.status !== "completed") || null;
};
/** «Vence hoje às 10:00», «Venceu ontem», «Vence 02/01»: a linha de baixo do aviso. */
const venceEm = (due) => {
  const p = store.prefs.app.due_off === true ? null : dueParts(due);
  if (!p) return "";
  const dia = (n) => ((d) => (d.setDate(d.getDate() + n), diaDe(d)))(new Date());
  const quando = { [dia(-1)]: "ontem", [dia(0)]: "hoje", [dia(1)]: "amanhã" }[p.day] || `${p.day.slice(8)}/${p.day.slice(5, 7)}`;
  return `${p.day < dia(0) ? "Venceu" : "Vence"} ${quando}${p.time ? ` às ${p.time}` : ""}`;
};
const lembrar = new Lembrar({
  app: "ResolvIA",
  ha,
  dir: DATA_DIR,
  icone: "mdi:checkbox-marked-circle-outline",
  log,
  acabou: "Esse item já foi concluído ou saiu da lista.",
  acha: (chave) => {
    const i = itemDaChave(chave);
    return i && { nome: String(i.summary).trim(), mais: venceEm(i.due) };
  },
  conclui: async (chave, pessoa) => {
    await ferramentas.concluirPeloCelular(chave, { id: pessoa.id, nome: pessoa.name });
    avisarDados({ ferramenta: "concluir_tarefa" });
  },
  url: (chave) => ((base) => (base ? `${base}/lista/${chave.slice(0, chave.indexOf(":"))}` : null))(ingressUrl()),
});
ha.subscribe({ type: "subscribe_events", event_type: "mobile_app_notification_action" }, (ev) => lembrar.chegou(ev && ev.data).catch((err) => log.warn(`Lembrete: ${err.message}`)));
/** Lembra a pessoa (o person.* dela) de um item; de: o nome de quem pediu. */
async function lembrarDe(chave, person, de) {
  const pessoa = (await dueAlert.recipients()).find((r) => r.id === person);
  if (!pessoa) throw Object.assign(new Error("Essa pessoa não está no Home Assistant."), { code: "not_a_person" });
  return lembrar.manda(chave, pessoa, { de });
}

/** The people who can own a list: the persons of Home Assistant and the participants of the scoreboard. */
async function peopleNames() {
  const states = await ha.send({ type: "get_states" });
  const names = (states || []).filter((st) => /^person\.[a-z0-9_]+$/.test(st.entity_id || "")).map((st) => (st.attributes && st.attributes.friendly_name) || st.entity_id.slice(7));
  const p = placar.read();
  const fold = (x) => x.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
  const out = [];
  for (const n of [...names, ...((p && p.participantes) || [])]) if (n && !out.some((x) => fold(x) === fold(n))) out.push(n);
  return out.sort((a, b) => a.localeCompare(b, "pt-BR"));
}

/** The owners the CronologIA had before 1.53.0 (its De quem é), taken once. */
function adoptOwners() {
  if (store.data.owners_adopted) return;
  const p = placar.read();
  if (!p || !p.donos) return;
  const n = store.adoptOwners(p.donos);
  if (n) {
    if (store.prefs.app.owners_on === undefined) store.setAppPrefs({ owners_on: true });
    log.info(`De quem é: ${n} lista(s) com dono vieram da CronologIA`);
    publishPresence();
  }
}
// Sugestões: since when each pending item is on its list, and the last suggestion of the AI
const ages = new Ages({ dir: DATA_DIR, log });
/** As datas da lista são prazo (o Controlar prazos ligado e a lista não marcada como informação). */
const prazoNa = (id) => {
  const l = dueLists().get(id);
  return !!l && store.prefs.app.due_off !== true && !datesInfo(l.prefs, l.features);
};
/** A repetição de um item ({id, summary}) ou null. */
const regraDe = (id, i) => Object.values(store.rules || {}).find((r) => r.entity_id === id && (r.uid ? r.uid === i.uid : r.match === i.summary)) || null;
/** 2.185.5: quem reabre esta tarefa agora é o app: a repetição na hora dela, ou o CronologIA com a vez seguinte da rotina que ele leva. */
function voltaSozinha(id, i) {
  const r = regraDe(id, i);
  if (r) return !r.completed_at || (r.reopen_at || 0) <= Date.now();
  return /\[cr:[0-9a-f]{8}\]/.test(i.description || "") || !!placar.mirrored(id, i.uid);
}
// as pessoas do Home Assistant pelo usuário delas (person.* com user_id), para quem concluiu pela tela do Home Assistant
const pessoasPorUsuario = new Map();
function lembrarPessoa(st) {
  const u = st && st.attributes && st.attributes.user_id;
  if (u) pessoasPorUsuario.set(u, String(st.attributes.friendly_name || st.entity_id.slice(7)).slice(0, 40));
}
/** O nome de quem é um usuário do Home Assistant: o do placar (o do Extrato) ou o da pessoa. */
function pessoaDoUsuario(u) {
  const p = placar.read();
  return (p && p.usuarios && p.usuarios[u]) || pessoasPorUsuario.get(u) || "";
}
let retratoPessoas = {};
/**
 * O retrato de agora no histórico: cada lista {p, a, h} e, com os cômodos ou os equipamentos (ou bens) ligados e o
 * InventarIA já lido, rc e ec (2.162.0: as pendentes de cada cômodo e de cada equipamento ou bem, pelos ids, como o
 * Relatório as conta); cada pessoa (o De quem é das listas que aparecem) {p, a}.
 */
function retratoAgora() {
  if (store.arquivo.naoAbriu) return; // 2.176.0: sem os prazos e as listas que o app guarda, o dia ficaria com números que não são verdade
  const now = Date.now();
  const listas = {};
  const pessoas = {};
  const salas = roomsOn() && inventario.state.comodos.length ? new Set(inventario.state.comodos.map((c) => c.id)) : null;
  const coisas = itemsOn() && inventario.state.itens.length ? new Set(inventario.state.itens.map((c) => c.id)) : null;
  const conta = (m, xs, valem) => {
    for (const k of new Set(xs)) if (valem.has(k)) m[k] = (m[k] || 0) + 1;
  };
  for (const [id, l] of dueLists()) {
    const items = recurring.items.get(id);
    if (!items) continue;
    const due = store.prefs.app.due_off !== true && !datesInfo(l.prefs, l.features);
    const x = { p: 0, a: 0, h: 0, ...(salas ? { rc: {} } : {}), ...(coisas ? { ec: {} } : {}) };
    for (const i of items) {
      if (!i || i.status === "completed" || !String(i.summary || "").trim()) continue;
      x.p++;
      if (salas) conta(x.rc, store.roomsFor(id, i.summary), salas);
      if (coisas) conta(x.ec, store.equipsFor(id, i.summary), coisas);
      const d = due && i.due ? dueText(i.due, now) : null;
      if (d && d.late) x.a++;
      else if (d && d.days === 0) x.h++;
    }
    listas[id] = x;
    const dono = !l.prefs.hidden && ownerOf(l.prefs);
    if (!dono) continue;
    const g = (pessoas[dono] = pessoas[dono] || { p: 0, a: 0 });
    g.p += x.p;
    g.a += x.a;
  }
  retratoPessoas = pessoas;
  historico.retrato(listas, pessoas);
}
let retratoTimer = null;
/** Uma lista mudou: o retrato 20 s depois (várias mudanças juntas, um retrato só). */
function retratoDepois() {
  clearTimeout(retratoTimer);
  retratoTimer = setTimeout(() => {
    try {
      retratoAgora();
    } catch (err) {
      log.warn(`Histórico: ${err.message}`);
    }
  }, 20000);
  if (retratoTimer.unref) retratoTimer.unref();
}
/** As listas que aparecem (as marcadas), na ordem do app. */
const listasQueAparecem = () => [...dueLists()].filter(([, l]) => !l.prefs.hidden).map(([id]) => id);
/** Os gráficos de tendência de umas listas (as que aparecem, sem dizer). */
function tendenciasDe(ids = listasQueAparecem()) {
  const app = store.prefs.app;
  const regras = Object.values(store.rules || {});
  return tendencias({ hist: historico.ler(), idades: ages.all(), idadesInicio: ages.inicio, ids, now: Date.now(), repete: app.repeat_on === undefined ? regras.length > 0 : app.repeat_on === true, pessoas: (placar.read() || {}).pessoas });
}
/** Os sinais ruins de agora (Atrasadas crescendo, Paradas há mais de 30 dias): o agora do CorrerIA e as rondas. */
function sinaisAgora() {
  retratoAgora();
  const ids = listasQueAparecem();
  // 2.163.2 (o dono: "detalhar aqui as paradas a mais de 30 dias"): os nomes das pendentes, para o detalhe das Paradas
  const nomes = {};
  for (const id of ids) {
    nomes[id] = {};
    for (const i of recurring.items.get(id) || []) if (i && i.uid && i.status !== "completed" && String(i.summary || "").trim()) nomes[id][i.uid] = String(i.summary).trim();
  }
  return sinais(tendenciasDe(ids), { due: store.prefs.app.due_off !== true, paradas: paradasDe({ idades: ages.all(), ids, nomes, now: Date.now() }) });
}
/** A ferramenta indicadores do CorrerIA: os números de agora, os meses e, com graficos, as séries de cada gráfico. */
async function indicadoresAgora(a = {}) {
  retratoAgora();
  const ids = listasQueAparecem();
  const t = tendenciasDe(ids);
  const comGraficos = a.graficos === true || a.graficos === "true";
  const fotos = comGraficos ? graficos(await montarRelatorio("")) : null;
  return indicadores({ t, agora: t.hojeTem || { p: 0, a: 0, h: 0 }, due: store.prefs.app.due_off !== true, meses: mensal(historico.ler(), ids), retratoPessoas, fotos, comGraficos });
}
// the last pick of the AI (Sugestões › Comece por aqui), kept on disk so it survives a restart or an update
const SUGGEST_FILE = path.join(DATA_DIR, "sugestao_ia.json");
let lastSuggest = null;
try {
  const raw = JSON.parse(fs.readFileSync(SUGGEST_FILE, "utf8"));
  if (raw && Number.isFinite(raw.at) && Array.isArray(raw.picks)) lastSuggest = { at: raw.at, picks: raw.picks.filter((p) => p && typeof p.key === "string").slice(0, 10), provider: raw.provider || null };
} catch (e) {
  /* none yet */
}
function saveSuggest() {
  try {
    if (lastSuggest) fs.writeFileSync(SUGGEST_FILE, JSON.stringify(lastSuggest));
    else fs.rmSync(SUGGEST_FILE, { force: true });
  } catch (err) {
    log.warn(`Sugestão da IA: ${err.message}`);
  }
}
// a pick running: whoever opens Sugestões meanwhile sees "Pensando…" and gets the same answer
let suggestRun = null;
const listWatchers = new Set(); // {session, id}
const ruleWatchers = new Set(); // {session, id}
// 2.148.14 (a revisão completa de 9/12): the screens told when a tool of the CorrerIA writes (prefs, points, rooms, photos)
const dataWatchers = new Set(); // {session, id}
let registryCache = null;

const isTodo = (id) => typeof id === "string" && /^todo\.[a-z0-9_]+$/.test(id);

// ------------------------------------------------------------------ Home Assistant side

function setTodoState(entityId, raw) {
  const state = withAppDue(entityId, raw);
  if (raw) rawStates.set(entityId, raw);
  else rawStates.delete(entityId);
  if (state) todoStates.set(entityId, state);
  else todoStates.delete(entityId);
  if (lastLists && JSON.stringify(publishedLists()) !== lastLists) publishPresence();
  for (const w of listWatchers) w.session.event(w.id, { entity_id: entityId, new_state: state || null });
}

function syncItemSubs() {
  for (const id of todoStates.keys()) {
    if (itemSubs.has(id)) continue;
    const sub = ha.subscribe(
      { type: "todo/item/subscribe", entity_id: id },
      (ev) => {
        const raw = (ev && ev.items) || [];
        const antes = rawItems.get(id) || null;
        rawItems.set(id, raw);
        const own = raw.some((i) => i && i.due);
        const st0 = rawStates.get(id);
        const f0 = Number(st0 && st0.attributes && st0.attributes.supported_features) || 0;
        if (!(f0 & F_DUE) && own !== infoDates.has(id)) {
          if (own) infoDates.add(id);
          else infoDates.delete(id);
          setTodoState(id, st0);
        }
        const st = todoStates.get(id);
        const up = st && st.state !== "unavailable" && st.state !== "unknown";
        if (up) lidas.add(id);
        recados.conferir(); // 2.185.5: antes de olhar os prazos e as repetições, o que o CronologIA mandou com este app fechado
        // 2.175.0: the deadlines until now: the task just done loses its own here, and its fixed repetition counts from it
        const prazos = (appDueIds.has(id) && store.dues[id]) || null;
        // the deadlines of the app whose task is done or deleted go, and the one of a task opened again (the Desfazer) comes
        // back (not when the list comes back empty: a glitch)
        const dues = up && appDueIds.has(id) && raw.length ? store.seguirDues(id, raw, antes) : { sairam: 0, voltaram: 0 };
        if (dues.sairam) publishPresence();
        // 2.166.0: the notes of the app whose task is gone (the done ones keep theirs); the empty list only drops the ones
        // the app deleted itself (an empty list may be a glitch)
        if (up && appDescIds.has(id)) {
          const tem = new Set(raw.map((i) => taskKey(i.summary)));
          if (raw.length) store.dropNotas(id, tem);
          const sai = notasSaem.get(id);
          if (sai) {
            store.dropNotas(id, tem, sai);
            for (const k of sai) if (!tem.has(k)) sai.delete(k);
            if (!sai.size) notasSaem.delete(id);
          }
        }
        const items = itemsWithDue(id, raw);
        const voltaram = restore.chegaram(id, antes, raw);
        if (up) ages.track(id, items, Date.now(), voltaram);
        if (up) historico.observar(id, items, { prazos: prazoNa(id), regra: (i) => regraDe(id, i), voltaram, sozinha: (i) => voltaSozinha(id, i) });
        retratoDepois();
        recurring.process(id, items, prazos);
        if (dues.voltaram) pushDues(id); // a screen may have had the list before the deadline came back
        if (up) limparApagadas(id);
        taskSensors.schedule();
      },
      (err) => {
        log.warn(`Não consegui acompanhar ${id}: ${err.message}`);
        itemSubs.delete(id);
      },
    );
    itemSubs.set(id, sub);
  }
  for (const [id, sub] of itemSubs) {
    if (!todoStates.has(id)) {
      sub.unsubscribe();
      itemSubs.delete(id);
      recurring.items.delete(id);
    }
  }
}

async function loadStates() {
  const states = await ha.send({ type: "get_states" });
  const seen = new Set();
  for (const st of states) {
    if (/^person\./.test(st.entity_id || "")) lembrarPessoa(st);
    if (!isTodo(st.entity_id)) continue;
    seen.add(st.entity_id);
    if (rawStates.get(st.entity_id) !== st) setTodoState(st.entity_id, st);
  }
  for (const id of [...todoStates.keys()]) if (!seen.has(id)) setTodoState(id, null);
  await conferirIds();
  syncItemSubs();
}

/**
 * 2.175.0: the entity_id of a list may change in Home Assistant (Configurações › Entidades): the name, the color, whose it
 * is, the points, the repetitions and the rest go to the new one. Before, the list opened with nothing of it and its
 * repetitions never came back.
 */
function trocarIds(troca) {
  const ids = Object.keys(troca);
  if (!ids.length) return;
  const mudou = store.renameLists(troca);
  guardados.trocarIds(troca);
  ages.renameLists(troca);
  historico.renameLists(troca);
  if (lastSuggest && lastSuggest.picks.some((p) => troca[p.key.split("|")[0]])) {
    lastSuggest = { ...lastSuggest, picks: lastSuggest.picks.map((p) => ({ ...p, key: p.key.replace(/^[^|]+/, (id) => troca[id] || id) })) };
    saveSuggest();
  }
  registryCache = null;
  for (const id of ids) log.info(`A lista ${id} agora é ${troca[id]} no Home Assistant: o que o app guarda dela foi junto`);
  if (!mudou) return;
  recurring.emit("change");
  avisarDados({ listas: true });
  publishPresence();
}
/** Which entity_id each list of Home Assistant has now, by its id in the registry: the ones that changed while the app was closed. */
async function conferirIds() {
  try {
    const regs = (await ha.send({ type: "config/entity_registry/get_entries", entity_ids: [...todoStates.keys()] }, 10000)) || {};
    const agora = Object.fromEntries(Object.entries(regs).filter(([id, e]) => isTodo(id) && e && e.id).map(([id, e]) => [e.id, id]));
    trocarIds(Object.fromEntries(Object.entries(store.data.ids || {}).filter(([k, id]) => agora[k] && agora[k] !== id).map(([k, id]) => [id, agora[k]])));
    store.setIds(agora);
  } catch (err) {
    log.warn(`Registro das listas indisponível: ${err.message}`);
  }
}
let idsTimer = null;
ha.subscribe({ type: "subscribe_events", event_type: "entity_registry_updated" }, (ev) => {
  const d = (ev && ev.data) || {};
  if (!isTodo(d.entity_id)) return;
  // Home Assistant says it before the state of the new one comes
  if (d.action === "update" && isTodo(d.old_entity_id) && d.old_entity_id !== d.entity_id) trocarIds({ [d.old_entity_id]: d.entity_id });
  clearTimeout(idsTimer);
  idsTimer = setTimeout(conferirIds, 1000);
  if (idsTimer.unref) idsTimer.unref();
});

ha.subscribe({ type: "subscribe_events", event_type: "state_changed" }, (ev) => {
  const id = ev && ev.data && ev.data.entity_id;
  if (/^person\./.test(id || "")) return lembrarPessoa(ev.data.new_state);
  if (!isTodo(id)) return;
  setTodoState(id, ev.data.new_state);
  syncItemSubs();
  // 2.159.0: quem mexeu na lista (o usuário do Home Assistant da mudança): a conclusão de agora é dessa pessoa
  const ctx = ev.data.new_state && ev.data.new_state.context;
  const quem = ctx && ctx.user_id ? pessoaDoUsuario(ctx.user_id) : "";
  if (quem) historico.mexeuNa(id, quem);
});

// 2.185.5: o que este app e o CronologIA mandam um ao outro espera o que estava fechado (lib/recados.js). O que chega é feito com a
// lista já lida nesta conexão (lidas). O cômodo e o prazo esperam a tarefa aparecer nela, por 10 minutos: com várias criadas em
// seguida, o recado da próxima está no arquivo antes de ela chegar aqui, e o prazo de quem não está na lista sai (o seguirDues). No
// primeiro minuto, a pendente: a já feita com o mesmo nome é outra. Depois dos 10, basta algum item (vazia, pode ser um soluço)
const lidas = new Set();
const recados = new Recados({
  app: "resolvia",
  outro: "cronologia",
  shareDir: SHARE_DIR,
  dataDir: DATA_DIR,
  log,
  eventos: ["resolvia_comodo", "resolvia_esquecer"],
  pode: (evento, d, em) => {
    if (!isTodo(d.entity_id)) return true;
    if (!lidas.has(d.entity_id) || evento === "resolvia_esquecer") return lidas.has(d.entity_id);
    const itens = rawItems.get(d.entity_id) || [];
    const idade = Date.now() - em;
    if (idade > 10 * 60000) return itens.length > 0;
    return itens.some((i) => taskKey(i.summary) === taskKey(String(d.tarefa)) && (idade > 60000 || i.status === "needs_action"));
  },
  fazer: (evento, d, em) => {
    if (evento === "resolvia_esquecer") esquecerLevadas(d || {});
    else comodoDeFora(d || {}, em);
    store.flush(); // o recado já está anotado como feito: o que ele trouxe não espera a próxima gravação (a luz pode cair)
  },
});
setInterval(() => recados.conferir(), 60 * 1000);
for (const evento of ["resolvia_comodo", "resolvia_esquecer"]) ha.subscribe({ type: "subscribe_events", event_type: evento }, (ev) => recados.chegou(evento, ev && ev.data));

// The CronologIA created a task with a room and/or an equipment (Novo › Tarefa): {entity_id, tarefa, comodo?, equipamento?}
// em: when it was sent
function comodoDeFora(d, em) {
  if (!isTodo(d.entity_id) || !d.tarefa) return;
  // 2.185.5: o que esperou vale para a tarefa que está na lista (a que saiu deixaria o cômodo para outra com o nome dela), e o prazo, para a pendente
  const tarefas = Date.now() - em < 60000 ? null : (rawItems.get(d.entity_id) || []).filter((i) => taskKey(i.summary) === taskKey(String(d.tarefa)));
  if (tarefas && !tarefas.length) return;
  try {
    // comodo: an id or, with several rooms, a list (CronologIA 1.49)
    if (roomsOn() && "comodo" in d) store.setRoom(d.entity_id, String(d.tarefa), Array.isArray(d.comodo) ? d.comodo.map(String) : d.comodo ? String(d.comodo) : null);
    // one item ("pia_1") or several (["pia_1", "fogao_1"]); "" or [] removes
    if (itemsOn() && "equipamento" in d) {
      store.setEquip(d.entity_id, String(d.tarefa), Array.isArray(d.equipamento) ? d.equipamento.map(String) : d.equipamento ? String(d.equipamento) : null);
      roomsFromEquips(d.entity_id, String(d.tarefa));
    }
    // prazo (2.59.0): the deadline of a new task in a list without dates (the CronologIA, the InventarIA), kept here
    if ("prazo" in d && appDueIds.has(d.entity_id) && store.prefs.app.due_off !== true && (!tarefas || tarefas.some((i) => i.status === "needs_action"))) {
      store.setDue(d.entity_id, String(d.tarefa), d.prazo || null);
      pushDues(d.entity_id);
    }
    publishPresence();
  } catch (err) {
    log.warn(`Cômodo vindo do ${d.origem || "CronologIA"}: ${err.message}`);
  }
}

/** The repetitions of the tasks the CronologIA brought over: by the uid and, before the item has one, by the name. How many went. */
function tirarRepeticoes(d, names = []) {
  const uids = new Set((Array.isArray(d.uids) ? d.uids : []).map(String));
  let rules = 0;
  for (const r of Object.values(store.rules || {})) {
    if (r.entity_id !== d.entity_id) continue;
    if (!((r.uid && uids.has(r.uid)) || (!r.uid && names.includes(r.match || r.summary)))) continue;
    try {
      recurring.setRule({ entity_id: r.entity_id, uid: r.uid || undefined, summary: r.match || r.summary, days: 0 });
      rules++;
    } catch (err) {
      log.warn(`Não consegui tirar a repetição de "${r.summary}": ${err.message}`);
    }
  }
  return rules;
}

// The CronologIA brought these tasks over as routines (Trazer do ResolvIA) and deleted them from
// the list: forget their repetition (or a done one would be created again) and their points.
function esquecerLevadas(d) {
  if (!isTodo(d.entity_id)) return;
  // 2.185.5: outra tarefa com o nome de uma delas na lista (as duas de antes, ou uma criada depois) fica com o que o app guarda do nome
  const uids = new Set((Array.isArray(d.uids) ? d.uids : []).map(String));
  const outras = new Set((rawItems.get(d.entity_id) || []).filter((i) => uids.size && i.uid && !uids.has(i.uid)).map((i) => taskKey(i.summary)));
  const names = (Array.isArray(d.tarefas) ? d.tarefas : []).map((x) => String(x || "")).filter((x) => x && !outras.has(taskKey(x))).slice(0, 500);
  const rules = tirarRepeticoes(d, names);
  // what this app kept about them goes too: points, room, equipment, who does it and (2.175.0) photos
  let n = 0;
  for (const name of names) n += esquecerTarefa(d.entity_id, taskKey(name));
  if (n) avisarDados({ apagadas: true });
  publishPresence();
  log.info(`Levadas para o ${d.origem || "CronologIA"}: ${names.length} tarefas de ${d.entity_id}${rules ? ` (${rules} repetições tiradas)` : ""}`);
}

let sensorsCleaned = false;
ha.on("ready", async () => {
  registryCache = null;
  lidas.clear();
  // 2.185.5: a repetição de uma tarefa que o CronologIA levou com este app fechado sai já: a lista chega sem a tarefa, e ela era criada de novo
  for (const { evento, dados } of recados.esperando()) if (evento === "resolvia_esquecer") tirarRepeticoes(dados);
  // Sensores no Home Assistant off (the default): the one left by an older version goes away, once
  if (!sensorsCleaned && !usage.enabled()) {
    sensorsCleaned = true;
    usage.remove().catch(() => {});
  }
  try {
    const config = await ha.send({ type: "get_config" });
    if (config && config.time_zone && process.env.TZ !== config.time_zone) {
      process.env.TZ = config.time_zone;
      log.info(`Fuso horário: ${config.time_zone}`);
    }
  } catch (err) {
    log.warn(`get_config falhou: ${err.message}`);
  }
  try {
    await loadStates();
    log.info(`${todoStates.size} listas de tarefas encontradas`);
    publishPresence();
    inventario.start();
  } catch (err) {
    log.error(`Não consegui ler as listas: ${err.message}`);
  }
});

async function registry() {
  if (registryCache && Date.now() - registryCache.at < 15000) return registryCache;
  const entities = {};
  const devices = {};
  try {
    const [ents, devs] = await Promise.all([
      ha.send({ type: "config/entity_registry/list_for_display" }),
      ha.send({ type: "config/device_registry/list" }),
    ]);
    const need = new Set();
    for (const e of (ents && ents.entities) || []) {
      if (!isTodo(e.ei)) continue;
      entities[e.ei] = { entity_id: e.ei, device_id: e.di || null, name: e.en || null };
      if (e.di) need.add(e.di);
    }
    for (const d of devs || []) {
      if (need.has(d.id)) devices[d.id] = { id: d.id, name: d.name, name_by_user: d.name_by_user || null };
    }
  } catch (err) {
    log.warn(`Registro de entidades indisponível: ${err.message}`);
  }
  registryCache = { at: Date.now(), entities, devices };
  return registryCache;
}

recurring.on("change", () => {
  const rules = recurring.publicRules();
  for (const w of ruleWatchers) w.session.event(w.id, { rules });
  for (const id of [...apagadas.keys()]) limparApagadas(id); // the repetition of a deleted one went: nothing brings it back
  if (JSON.stringify([repeatMap(), voltaMap()]) !== lastRepeat) publishPresence();
});

/** repete: how often each task comes back ({list: {uid: days}}), so the CronologIA can put the daily ones first. */
function repeatMap() {
  const out = {};
  if (!repeatOn()) return out; // paused: nothing repeats
  for (const r of Object.values(store.rules || {})) {
    // a fixed one (2.119.0) goes with about how many days between two returns (toda segunda: 7; todo dia 5: 30)
    const n = intervalo(r);
    if (!r || !r.uid || !(n > 0) || !isTodo(r.entity_id)) continue;
    (out[r.entity_id] ||= {})[r.uid] = n;
  }
  return out;
}
/** volta (2.185.5): the day each done one comes back ({list: {uid: "AAAA-MM-DD"}}), where the CronologIA starts the routine that takes its place. */
function voltaMap() {
  const out = {};
  if (repeatOn()) for (const r of Object.values(store.rules || {})) if (r.uid && r.reopen_at) (out[r.entity_id] ||= {})[r.uid] = r.next_due || ymd(r.reopen_at);
  return out;
}
let lastRepeat = "";

// ------------------------------------------------------------------ browser side

class Session {
  constructor(ws, headers) {
    this.ws = ws;
    this.subs = new Map(); // client subscription id -> {unsubscribe}
    this.user = {
      id: usuarioDe(headers),
      // RESOLVIA_DEV_USER_NAME: the same, for the name (2.69.0: Buscar › De quem é starts on who uses the app)
      name: headers["x-remote-user-display-name"] || headers["x-remote-user-name"] || (DEV && process.env.RESOLVIA_DEV_USER_NAME) || "",
    };
    ws.on("message", (text) => this.onMessage(text));
    ws.on("close", () => this.dispose());
    ha.avisar(ws); // without Home Assistant, the screen says so
    store.arquivo.avisar(ws); // the data that did not open or is not being saved (a full disk), too
  }

  send(obj) {
    // (a screen that closed while the AI was thinking: the socket ignores it)
    this.ws.send(JSON.stringify(obj));
  }
  result(id, result = null) {
    this.send({ id, type: "result", success: true, result });
  }
  error(id, code, message) {
    this.send({ id, type: "result", success: false, error: { code, message } });
  }
  /** 2.176.0: a request no screen makes (or the one of a page from before an update): why goes to the log. */
  recusar(id, code, porque, frase = NAO_DEU) {
    log.warn(`Pedido recusado: ${porque}`);
    this.error(id, code, frase);
  }
  event(id, event) {
    this.send({ id, type: "event", event });
  }

  dispose() {
    for (const [, sub] of this.subs) sub.unsubscribe();
    this.subs.clear();
    for (const set of [listWatchers, ruleWatchers, itemWatchers, dataWatchers]) for (const w of set) if (w.session === this) set.delete(w);
  }

  watch(set, id) {
    const w = { session: this, id };
    set.add(w);
    this.subs.set(id, { unsubscribe: () => set.delete(w) });
  }

  async onMessage(text) {
    let msg;
    try {
      msg = JSON.parse(text);
    } catch (e) {
      return;
    }
    const { id, type } = msg || {};
    if (!Number.isInteger(id)) return;
    try {
      await ha.pedido(() => this.handle(id, type, msg));
    } catch (err) {
      const f = paraTela(err);
      if (f.crua) log.warn(`${err && err.doHA ? "O Home Assistant recusou" : "Não deu certo:"} ${String(type).slice(0, 60)}: ${f.crua}`);
      this.error(id, f.code, f.message);
    }
  }

  async handle(id, type, msg) {
    // before anything else, also before the copy that restoring and erasing keep
    const nao = Object.hasOwn(SO_QUEM_ADMINISTRA, type) && (await soQuemAdministra(this.user.id, SO_QUEM_ADMINISTRA[type]));
    if (nao) return this.error(id, nao.code, nao.message);
    switch (type) {
      case "ping":
        return this.send({ id, type: "pong" });

      case "resolvia/bootstrap": {
        await ha.whenReady(0); // for as long as it takes: the screen says what it waits for
        if (!todoStates.size) await loadStates().catch(() => {});
        const [reg, aiStatus] = await Promise.all([registry(), ai.status().catch((err) => ({ ready: false, images: false, entities: [], reason: paraTela(err).message }))]);
        return this.result(id, {
          version: VERSION,
          ai: aiStatus,
          user: this.user,
          time_zone: process.env.TZ || null,
          // Opções › Atalho no celular: the path of the panel (null outside Home Assistant)
          atalho: ingressUrl(),
          states: Object.fromEntries(todoStates),
          entities: reg.entities,
          devices: reg.devices,
          // 2.158.0: os feriados da BrasilAPI (o ano que falta, a tela calcula)
          feriados: feriadosApi.paraTela(),
        });
      }

      case "resolvia/voice/status":
        return this.result(id, await voice.status({ fresh: !!msg.fresh }));

      case "resolvia/ai/status":
        return this.result(id, await ai.status());

      // Mais › Configurações › Integrações › Uso da IA
      case "resolvia/ai/usage":
        return this.result(id, usage.summary());

      // 2.185.0: Mais › Sobre › Novidades da versão
      case "resolvia/novidades":
        return this.result(id, { versoes: NOVIDADES });

      // 2.159.0: Mais › Gráficos, os de tendência (do histórico): {ids?: as listas da tela} -> tendencias()
      case "resolvia/historico/get": {
        retratoAgora();
        const ids = Array.isArray(msg.ids) ? msg.ids.filter(isTodo).slice(0, 200) : listasQueAparecem();
        return this.result(id, tendenciasDe(ids));
      }

      // Sugestões (when Mais › Configurações › Opções › Controlar prazos is off)
      case "resolvia/suggest/get":
        return this.result(id, { ages: ages.all(), ai: lastSuggest, busy: !!suggestRun });

      case "resolvia/ai/suggest": {
        if (store.prefs.app.ai_off) return this.error(id, "ai_off", "A IA está desligada. Ligue em Mais › Configurações › Integrações › Usar IA.");
        return this.result(id, await runSuggest(msg.items));
      }

      // Conversa (the chat beside the microphone): one turn -> {reply, actions, provider}
      case "resolvia/ai/chat": {
        if (store.prefs.app.ai_off) return this.error(id, "ai_off", "A IA está desligada. Ligue em Mais › Configurações › Integrações › Usar IA.");
        return this.result(id, await ai.chat({ messages: msg.messages, context: msg.context }));
      }

      // Comece por aqui › Voltar ao automático
      case "resolvia/ai/suggest/clear":
        lastSuggest = null;
        saveSuggest();
        return this.result(id, null);

      case "resolvia/subscribe_lists":
        this.watch(listWatchers, id);
        return this.result(id);

      // 2.148.14: {ferramenta} each time a tool of the CorrerIA writes; the screen reads what it keeps again
      case "resolvia/data/subscribe":
        this.watch(dataWatchers, id);
        return this.result(id);

      case "resolvia/recurring/subscribe":
        this.watch(ruleWatchers, id);
        this.result(id);
        return this.event(id, { rules: recurring.publicRules() });

      case "resolvia/recurring/clear": {
        const n = recurring.clearAll();
        log.info(`Repetições apagadas: ${n}`);
        publishPresence();
        return this.result(id, { removed: n });
      }

      case "resolvia/recurring/set": {
        const rule = recurring.setRule({ entity_id: msg.entity_id, uid: msg.uid, summary: msg.summary, days: msg.days, tipo: msg.tipo, dias: msg.dias, dia: msg.dia, mes: msg.mes, cada: msg.cada, desde: msg.desde, uteis: msg.uteis });
        if (msg.uteis === true) buscarFeriados(); // 2.160.0: a primeira em dia útil traz os feriados da BrasilAPI
        return this.result(id, rule);
      }

      case "resolvia/prefs/get":
        return this.result(id, store.prefs);
      // 2.128.0: Nova lista (a janela da tela e o Adicionar do CorrerIA): a mesma nova_lista das ferramentas, só para quem
      // administra o Home Assistant
      case "resolvia/lists/create": {
        const cor = typeof msg.color === "string" && msg.color ? { cor: msg.color } : {};
        return this.result(id, { texto: await ferramentas.novaLista({ nome: msg.name, ...cor }) });
      }
      // Avisar o que vence hoje: who gets it (each person; phone: has one tied in Home Assistant; me: the one using the app), and Testar on mine
      case "resolvia/due_alert/people":
        return this.result(id, (await dueAlert.recipients()).map((r) => ({ id: r.id, name: r.name, phone: r.phones.length > 0, me: !!(this.user.id && r.user_id === this.user.id) })));
      // De quem é (Personalizar): the people of the house and those of the scoreboard of the CronologIA
      case "resolvia/people":
        return this.result(id, await peopleNames());
      // 2.187.0: Lembrar alguém, no Editar item: {entity_id, uid, para: "person.x"}
      case "resolvia/lembrar":
        await ha.whenReady();
        return this.result(id, await lembrarDe(`${msg.entity_id}:${msg.uid}`, String(msg.para || ""), pessoaDoUsuario(this.user.id) || String(this.user.name || "").slice(0, 40)));
      case "resolvia/due_alert/test":
        return this.result(id, await dueAlert.test(this.user.id));
      case "resolvia/prefs/set_list": {
        const prefs = store.setListPrefs(msg.entity_id, msg.prefs);
        // dates_info, owner, name, color, hidden: what goes to the other apps (sem_prazo, donos, listas) and the sensors
        publishPresence();
        taskSensors.schedule();
        return this.result(id, prefs);
      }
      case "resolvia/prefs/set_app":
        return this.result(id, applyApp(msg.prefs));

      // Mais › Configurações › Integrações › Memória da IA: uma memória só, da casa, de todos os apps (lib/memoria-ia.js)
      case "resolvia/memoria_ia/get":
      case "resolvia/memoria_ia/add":
      case "resolvia/memoria_ia/del":
        return this.result(id, memoriaIa.comando(type.split("/")[2], msg, "ResolvIA", (this.user && this.user.name) || "", MEMORIA_ARQ));

      // Mais › Configurações › Integrações › CorrerIA: on, and who used it last ({cliente, em, nome})
      case "resolvia/correria/get":
        return this.result(id, { on: correriaOn(), ultimo: correria.last });

      // ---- Recompensas: points per task, given to the CronologIA scoreboard
      // ---- Cômodos do InventarIA
      case "resolvia/rooms/get":
        // 2.172.1: the last reading failed: ask the InventarIA again now (what comes back goes to the open screens)
        if (inventario.state.erro) inventario.refresh().catch(() => {});
        return this.result(id, roomsState());

      // 2.172.1: a new name or another list: the rooms and the items kept go along, with the options on or off
      case "resolvia/place/move":
        if (store.movePlace(msg.entity_id, String(msg.summary || ""), msg.to_entity_id, String(msg.to_summary || ""))) publishPresence();
        return this.result(id, roomsState());

      case "resolvia/rooms/refresh":
        await inventario.refresh();
        return this.result(id, roomsState());

      case "resolvia/equips/set": {
        if (!itemsOn()) return this.error(id, "equips_off", "Os equipamentos estão desligados em Mais › Configurações › Integrações.");
        // equips: the list of items of the task ([] removes); equip: one item (older screens)
        const value = Array.isArray(msg.equips) ? msg.equips.map(String) : msg.equip ? String(msg.equip) : null;
        store.setEquip(msg.entity_id, String(msg.summary || ""), value, msg.previous_summary == null ? null : String(msg.previous_summary));
        roomsFromEquips(msg.entity_id, String(msg.summary || ""));
        publishPresence();
        return this.result(id, roomsState());
      }

      case "resolvia/rooms/set": {
        if (!roomsOn()) return this.error(id, "rooms_off", "Os cômodos estão desligados em Mais › Configurações › Integrações.");
        // rooms: the list (several when the items of the task are in several rooms); room: one (older screens)
        const rooms = Array.isArray(msg.rooms) ? msg.rooms.map(String) : msg.room ? String(msg.room) : null;
        store.setRoom(msg.entity_id, String(msg.summary || ""), rooms, msg.previous_summary == null ? null : String(msg.previous_summary));
        publishPresence();
        return this.result(id, roomsState());
      }

      // ---- Serviço externo: tasks done by someone from outside ({ext: {todo.x: {task key: true | "who"}}})
      case "resolvia/external/get":
        return this.result(id, { ext: store.external });

      case "resolvia/external/set": {
        store.setExternal(msg.entity_id, String(msg.summary || ""), msg.value == null ? null : msg.value, msg.previous_summary == null ? null : String(msg.previous_summary));
        return this.result(id, { ext: store.external });
      }

      // ---- 2.188.0: os passos de uma tarefa ({passos: {todo.x: {task key: [{t, f}]}}})
      case "resolvia/passos/get":
        return this.result(id, { passos: store.passos });

      case "resolvia/passos/set":
        store.setPassos(msg.entity_id, String(msg.summary || ""), msg.passos, msg.previous_summary == null ? null : String(msg.previous_summary));
        avisarDados({ passos: true });
        publishPresence();
        return this.result(id, { passos: store.passos });

      case "resolvia/passos/marcar":
        if (!store.marcaPasso(msg.entity_id, String(msg.summary || ""), String(msg.passo || ""), msg.feito === true)) return this.error(id, "gone", "Este passo não está mais na tarefa.");
        avisarDados({ passos: true });
        return this.result(id, { passos: store.passos });

      // ---- 2.81.0: the photos of a task ({photos: {todo.x: {task key: ["file.jpg"]}}})
      // 2.161.0: info, what the screen shows of each attachment; notebook, the Mandar ao Gemini Notebook
      case "resolvia/photos/get":
        return this.result(id, { photos: store.photos, info: anexosInfo(), notebook: notebookTela() });

      // 2.161.0: Apagar of an attachment that is in no task yet (Novo item): the file goes now
      case "resolvia/anexos/apagar": {
        const file = String(msg.file || "");
        if (!PHOTO_RE.test(file)) return this.error(id, "not_found", "Esse anexo não existe.");
        if (!store.photosInUse().has(file)) sweepPhotos([file]);
        return this.result(id, null);
      }

      // 2.161.0: Ler com a IA um anexo guardado: sugestões do nome e do prazo, que a pessoa confirma uma por uma
      case "resolvia/anexos/ler": {
        if (store.prefs.app.ai_off) return this.error(id, "ai_off", "A IA está desligada. Ligue em Mais › Configurações › Integrações › Usar IA.");
        const file = String(msg.file || "");
        let data;
        try {
          data = PHOTO_RE.test(file) ? fs.readFileSync(path.join(PHOTO_DIR, file)) : null;
        } catch (e) {
          data = null;
        }
        if (!data) return this.error(id, "not_found", "Esse anexo não existe mais.");
        const out = await ai.lerAnexo({ mime: ANEXO_TIPO[path.extname(file).slice(1)], data });
        if (store.prefs.app.due_off === true) delete out.sugestoes.prazo;
        return this.result(id, out);
      }

      // 2.161.0: Mandar ao Gemini Notebook (só com o CorrerIA ligado e conectado ao Gemini Notebook lá)
      case "resolvia/notebook/mandar": {
        if (!nbOn()) return this.error(id, "notebook_off", "O Gemini Notebook não está conectado no CorrerIA.");
        const file = String(msg.file || "");
        if (!PHOTO_RE.test(file) || !store.photosInUse().has(file)) return this.error(id, "not_found", "Salve o item com o anexo antes de mandar.");
        let data;
        try {
          data = fs.readFileSync(path.join(PHOTO_DIR, file));
        } catch (e) {
          return this.error(id, "not_found", "Esse anexo não existe mais.");
        }
        const tarefa = String(msg.titulo || "").replace(/\s+/g, " ").trim().slice(0, 120);
        const nome = store.anexoMeta(file).nome || `Anexo ${path.extname(file).slice(1).toUpperCase()}`;
        notebook.mandar(file, data, tarefa ? `${tarefa} — ${nome}` : nome);
        return this.result(id, { notebook: notebookTela() });
      }

      case "resolvia/photos/set": {
        const summary = String(msg.summary || "");
        const previous = msg.previous_summary == null ? null : String(msg.previous_summary);
        let files = photoList(msg.photos).filter((f) => fs.existsSync(path.join(PHOTO_DIR, f)));
        // antes: as fotos que a tela via ao abrir a tarefa. A que chegou depois (a anexar_foto do CorrerIA) a tela não
        // tirou: fica, no fim (antes, a tela velha a mandava embora e o sweepPhotos apagava o arquivo)
        if (Array.isArray(msg.antes)) {
          const viu = new Set(photoList(msg.antes));
          const tem = [...store.photosFor(msg.entity_id, summary), ...(previous != null ? store.photosFor(msg.entity_id, previous) : [])];
          files = photoList([...files, ...tem.filter((f) => !viu.has(f))]);
        }
        sweepPhotos(store.setPhotos(msg.entity_id, summary, files, previous));
        publishPresence(); // 2.185.6: quantos anexos a tarefa tem, para o CronologIA
        return this.result(id, { photos: store.photos, info: anexosInfo(), notebook: notebookTela() });
      }

      case "resolvia/points/get":
        return this.result(id, pointsState(this.user.id));

      case "resolvia/points/set": {
        store.setPoints(msg.entity_id, String(msg.summary || ""), msg.points, msg.previous_summary == null ? null : String(msg.previous_summary));
        publishPresence();
        return this.result(id, pointsState(this.user.id));
      }

      /**
       * A task was completed (or reopened) here. {entity_id, uid, summary, done, quem?}
       * -> {points: 0} | {ask: true, points, participantes} | {key, who, points, participantes}
       */
      case "resolvia/points/done":
        if (!isTodo(msg.entity_id) || typeof msg.uid !== "string" || !msg.uid) return this.recusar(id, "invalid_format", "item inválido");
        return this.result(id, await pointsDone({ ...msg, userId: this.user.id }));

      case "resolvia/points/reassign": {
        const who = placar.participant(String(msg.quem || ""));
        if (!who || !/^(resolvia|espelho)\|todo\.[a-z0-9_]+\|/.test(String(msg.key || ""))) return this.error(id, "invalid_format", "Essa pessoa não está no placar.");
        await sendPoints({ acao: "trocar", chave: String(msg.key), quem: who });
        const k = /^(?:resolvia|espelho)\|(todo\.[a-z0-9_]+)\|([^|]+)/.exec(String(msg.key));
        historico.quem(k[1], k[2], who); // 2.159.0: o Foi Beto também no Concluídas por pessoa
        return this.result(id, { who });
      }

      // ---- Dados: versions, backups in share/resolvia
      // the card «Os dados não abriram» of Agora, read: it goes away for the whole house
      case "resolvia/dados/entendi":
        store.arquivo.entendi();
        return this.result(id);

      case "resolvia/versions/list":
        return this.result(id, listVersions(store.versionsDir));

      case "resolvia/versions/restore": {
        const raw = readVersion(store.versionsDir, String(msg.name || ""));
        // 2.107.0: the copy of before Começar do zero has the items too (the pending ones come back to the lists)
        if (Array.isArray(raw.lists)) await ha.whenReady();
        return this.result(id, await restoreAll(raw, "antes-de-restaurar", { items: Array.isArray(raw.lists) }));
      }

      // Começar do zero (2.107.0, PADROES.md: "começar do zero é começar do zero mesmo, fora as configurações"): the data
      // of the tasks and the items of the lists that are on here go; the settings stay. The copy in Versões anteriores
      // keeps the items, and restoring it brings the pending ones back. 2.176.0: the history of the charts goes too, and
      // the copy has it.
      case "resolvia/data/erase": {
        await ha.whenReady();
        const lists = await eraseLists();
        for (const f of store.photosInUse()) segurarFoto(f);
        const copia = retratoDaCasa(lists);
        const out = store.erase({ lists: copia.lists, historico: copia.historico });
        recados.zerar(); // 2.185.5
        out.items = await eraseItems(lists);
        historico.zerar();
        guardados.zerar();
        lembrar.zerar();
        lastSuggest = null;
        saveSuggest();
        log.info(`Começar do zero: ${out.items} itens, ${out.rules} repetições, ${out.points} pontos, ${out.rooms} cômodos, ${out.equips} equipamentos e ${out.ext} serviços externos apagados`);
        recurring.emit("change");
        publishPresence();
        return this.result(id, out);
      }

      case "resolvia/apagados/list": // 2.183.0: Dados › Apagados; the screen puts one back like the Desfazer does
        return this.result(id, guardados.fora(nomesNaLista));

      case "resolvia/backups/list":
        return this.result(id, backups.list());

      case "resolvia/backups/create":
        return this.result(id, await makeBackup());

      case "resolvia/backups/restore": {
        await ha.whenReady();
        const raw = backups.read(String(msg.name || ""));
        return this.result(id, await restoreAll(raw, "antes-de-restaurar"));
      }

      case "todo/item/subscribe": {
        if (!isTodo(msg.entity_id)) return this.recusar(id, "invalid_format", "not a to-do entity");
        const entity = msg.entity_id;
        const w = { session: this, id, entity };
        const sub = ha.subscribe(
          { type: "todo/item/subscribe", entity_id: entity },
          (ev) => this.event(id, ev && (appDueIds.has(entity) || appDescIds.has(entity)) ? { ...ev, items: itemsWithDue(entity, ev.items) } : ev),
          () => {
            this.subs.delete(id);
            itemWatchers.delete(w);
          },
        );
        itemWatchers.add(w);
        this.subs.set(id, {
          ready: sub.ready,
          unsubscribe: () => {
            itemWatchers.delete(w);
            sub.unsubscribe();
          },
        });
        await sub.ready;
        return this.result(id);
      }

      case "unsubscribe_events": {
        const sub = this.subs.get(msg.subscription);
        if (!sub) return this.recusar(id, "not_found", "subscription not found");
        sub.unsubscribe();
        this.subs.delete(msg.subscription);
        return this.result(id);
      }

      case "todo/item/list":
        if (!isTodo(msg.entity_id)) return this.recusar(id, "invalid_format", "not a to-do entity");
        return this.result(id, await appSend({ type, entity_id: msg.entity_id }));

      case "todo/item/move": {
        if (!isTodo(msg.entity_id)) return this.recusar(id, "invalid_format", "not a to-do entity");
        const out = { type, entity_id: msg.entity_id, uid: String(msg.uid) };
        if (msg.previous_uid) out.previous_uid = String(msg.previous_uid);
        return this.result(id, await ha.send(out));
      }

      case "call_service": {
        const target = msg.target || {};
        const ids = [].concat(target.entity_id || []);
        if (msg.domain !== "todo" || !SERVICES.has(msg.service) || !ids.length || !ids.every(isTodo)) {
          return this.recusar(id, "unauthorized", "only to-do lists");
        }
        // 2.159.0: quem concluiu pela tela do app (o usuário do Home Assistant que abriu o painel), para o Concluídas por pessoa
        const sd = msg.service_data || {};
        if (msg.service === "update_item" && sd.status === "completed" && sd.item && this.user.id) {
          const quem = pessoaDoUsuario(this.user.id) || String(this.user.name || "").slice(0, 40);
          for (const e of ids) historico.quem(e, String(sd.item), quem);
        }
        const vai = () =>
          appSend({
            type,
            domain: "todo",
            service: msg.service,
            service_data: msg.service_data || {},
            target: { entity_id: ids },
            ...(msg.fica === true ? { fica: true } : {}), // 2.183.0: it only changes lists: not in Apagados
          });
        // 2.184.0: the same new item sent again (the first answer was lost on the way) goes in once
        return this.result(id, await (msg.service === "add_item" ? pedidos.faz(msg.pedido, vai) : vai()));
      }

      default:
        return this.recusar(id, "unknown_command", `unknown command ${String(type).slice(0, 60)}`, "Não deu certo. Recarregue a página.");
    }
  }
}

// ------------------------------------------------------------------ HTTP

const FILES = {
  "/": ["index.html", "text/html; charset=utf-8"],
  "/index.html": ["index.html", "text/html; charset=utf-8"],
  "/resolvia.js": ["resolvia.js", "text/javascript; charset=utf-8"],
  "/selectsheet.js": ["selectsheet.js", "text/javascript; charset=utf-8"],
  "/hatema.js": ["hatema.js", "text/javascript; charset=utf-8"],
};

function allowed(req) {
  if (DEV) return true;
  const ip = (req.socket.remoteAddress || "").replace(/^::ffff:/, "");
  return INGRESS_IPS.has(ip);
}

const SEC_HEADERS = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "same-origin",
  "Permissions-Policy": "geolocation=(), payment=(), usb=(), camera=(self), microphone=(self)",
  "Cross-Origin-Resource-Policy": "same-origin",
};
const HTML_CSP = csp("", { connect: "ws: wss:" });  // o WebSocket do app: o Safari não aceita o 'self' para ws/wss
const acceptsGzip = (req) => /\bgzip\b/i.test(String((req && req.headers && req.headers["accept-encoding"]) || ""));
const parseUrl = (u) => { try { return new URL(u || "/", "http://x"); } catch { return null; } };
const etagMatch = (req, etag) => String((req && req.headers && req.headers["if-none-match"]) || "").split(",").some((t) => t.trim().replace(/^W\//, "") === etag.replace(/^W\//, ""));
const gzipCache = new Map();
// o gzip fora do laço do Node: comprimir um arquivo grande da tela no Raspberry Pi parava todos os pedidos
const gzipAsync = (buf, opts = {}) => new Promise((ok, falhou) => zlib.gzip(buf, opts, (err, gz) => (err ? falhou(err) : ok(gz))));
// com a pilha: só a mensagem não diz de onde veio
process.on("unhandledRejection", (err) => log.warn(`Rejeição não tratada: ${err && err.stack ? err.stack : err}`));

function sendJson(res, status, obj) {
  // uma resposta só: com o gzip assíncrono, um 500 de um erro depois não passa na frente da resposta que já saiu
  if (res.headersSent || res.respondendo) return;
  res.respondendo = true;
  let body = Buffer.from(JSON.stringify(obj));
  const headers = { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", Vary: "Accept-Encoding", ...SEC_HEADERS };
  const enviar = (corpo, extra) => {
    if (res.writableEnded || res.destroyed) return;
    res.writeHead(status, { ...headers, ...extra, "Content-Length": corpo.length });
    res.end(corpo);
  };
  if (body.length < 1024 || !acceptsGzip(res.req)) return enviar(body);
  gzipAsync(body, { level: 1 }).then((gz) => enviar(gz, { "Content-Encoding": "gzip" }), () => enviar(body));
}

function download(res, body, type, name) {
  res.writeHead(200, { "Content-Type": type, "Content-Length": body.length, "Content-Disposition": `attachment; filename="${name}"`, "Cache-Control": "no-store", ...SEC_HEADERS });
  res.end(body);
}

/** GET /api/export/json | csv | zip */
async function handleData(fmt, res) {
  const name = `resolvia-${fileStamp()}`;
  try {
    store.arquivo.conferir();
    await ha.whenReady();
    const snap = retratoDaCasa(await restore.lists());
    if (fmt === "json") return download(res, Buffer.from(JSON.stringify(snap, null, 1)), "application/json; charset=utf-8", `${name}.json`);
    if (fmt === "csv") return download(res, toCSV(snap), "text/csv; charset=utf-8", `${name}.csv`);
    // 2.175.0: the .zip goes out as it is made, one attachment at a time (the memory of a Raspberry Pi)
    const zip = zipDoBackup(snap);
    res.writeHead(200, { "Content-Type": "application/zip", "Content-Length": zip.size, "Content-Disposition": `attachment; filename="${name}.zip"`, "Cache-Control": "no-store", ...SEC_HEADERS });
    await zip.write((b) => mandar(res, b));
    res.end();
  } catch (err) {
    log.warn(`Exportar: ${err.message}`);
    if (!res.headersSent) return sendJson(res, 502, { error: paraTela(err).message });
    res.destroy(); // half a file: the browser says the download failed
  }
}

/** Writes to an answer and waits for who is reading it (a slow phone): nothing piles up in the memory. Fails when they left. */
function mandar(res, b) {
  return new Promise((ok, nao) => {
    const saiu = () => nao(new Error("a tela fechou no meio do arquivo"));
    if (res.destroyed) return saiu();
    res.once("close", saiu);
    res.write(b, () => {
      res.off("close", saiu);
      ok();
    });
  });
}

/**
 * POST /api/import (body = the .zip or .json file, header x-file-name). 2.175.0: it goes straight to a file in /data and is
 * read from there, one attachment at a time; a bigger one still comes in by the share folder (Ver backups › Restaurar).
 */
async function handleImport(req, res) {
  // 2.176.0: only who administers Home Assistant; asked before reading the file, which is then thrown away as it comes
  const nao = await ha.pedido(() => soQuemAdministra(usuarioDe(req.headers), "importar"));
  if (nao) {
    req.resume();
    return sendJson(res, nao.status, { error: nao.message, code: nao.code });
  }
  const tmp = path.join(DATA_DIR, `importar-${crypto.randomBytes(6).toString("hex")}.tmp`);
  let name = "";
  try {
    name = decodeURIComponent(req.headers["x-file-name"] || "");
  } catch (e) {
    /* keep empty */
  }
  let status = 200;
  let out;
  try {
    if ((await receberArquivo(req, tmp, MAX_IMPORT)) > MAX_IMPORT) {
      status = 413;
      out = { error: `O arquivo passa de ${Math.round(MAX_IMPORT / (1024 * 1024))} MB, o máximo para importar. Copie o .zip para a pasta share/resolvia do Home Assistant e use Ver backups.`, code: "too_big" };
    } else {
      const raw = parseImport(tmp, name);
      await ha.whenReady(ESPERA_DA_TELA);
      out = await restoreAll(raw, "antes-de-importar");
    }
  } catch (err) {
    log.warn(`Importação falhou: ${err.message}`);
    status = 400;
    const { code, message } = paraTela(err);
    out = { error: message, code };
  }
  await fs.promises.rm(tmp, { force: true }).catch(() => {}); // before the answer: "done" means nothing of it is left
  sendJson(res, status, out);
}

const MUITO_GRANDE = "Os arquivos são grandes demais. Mande menos de cada vez.";
/** POST /api/extract {text?, images?: [{data(base64), mime}], list_name?} -> {items, provider} */
function handleExtract(req, res) {
  const chunks = [];
  let size = 0;
  let aborted = false;
  req.on("data", (c) => {
    size += c.length;
    // too big: stop keeping it, but read to the end so the answer (413) reaches the browser
    // (closing mid-upload made it see a broken connection); far too big: close
    if (aborted) {
      if (size > MAX_UPLOAD * 4) req.destroy();
      return;
    }
    if (size > MAX_UPLOAD) {
      aborted = true;
      chunks.length = 0;
      return;
    }
    chunks.push(c);
  });
  req.on("end", async () => {
    if (aborted) return sendJson(res, 413, { error: MUITO_GRANDE, code: "too_big" });
    let body;
    try {
      body = JSON.parse(Buffer.concat(chunks).toString("utf8"));
    } catch (e) {
      return sendJson(res, 400, { error: NAO_DEU, code: "invalid_format" });
    }
    if (store.prefs.app.ai_off) return sendJson(res, 409, { error: "A IA está desligada. Ligue em Mais › Configurações › Integrações › Usar IA.", code: "ai_off" });
    const started = Date.now();
    try {
      const rooms = roomsOn() ? inventario.state.comodos.map((c) => ({ id: c.id, name: c.nome })) : [];
      const equips = itemsOn() ? inventario.state.itens.map((i) => ({ id: i.id, name: inventario.itemLabel(i) })) : [];
      const out = await ai.extract({ text: body.text, images: body.images, listName: body.list_name, lists: body.lists, rooms, equips });
      log.info(`Importação: ${out.items.length} itens via ${out.provider} em ${((Date.now() - started) / 1000).toFixed(1)}s`);
      sendJson(res, 200, out);
    } catch (err) {
      log.warn(`Importação falhou: ${err.message}`);
      const { code, message } = paraTela(err);
      const setup = ["no_ai", "no_vision", "gone", "unavailable", "no_media"].includes(code);
      sendJson(res, setup ? 409 : 502, { error: message, code });
    }
  });
}

/**
 * POST /api/chat {messages, context, files: [{data (base64), mime, nome}]} -> {reply, actions, provider}: the Conversa with
 * the clip (2.71.0: Tirar foto, Escolher fotos, Escolher arquivo). Without files, the screen uses resolvia/ai/chat.
 */
function handleChat(req, res) {
  const chunks = [];
  let size = 0;
  let aborted = false;
  req.on("data", (c) => {
    size += c.length;
    if (aborted) {
      if (size > MAX_UPLOAD * 4) req.destroy();
      return;
    }
    if (size > MAX_UPLOAD) {
      aborted = true;
      chunks.length = 0;
      return;
    }
    chunks.push(c);
  });
  req.on("end", async () => {
    if (aborted) return sendJson(res, 413, { error: MUITO_GRANDE, code: "too_big" });
    let body;
    try {
      body = JSON.parse(Buffer.concat(chunks).toString("utf8"));
    } catch (e) {
      return sendJson(res, 400, { error: NAO_DEU, code: "invalid_format" });
    }
    if (store.prefs.app.ai_off) return sendJson(res, 409, { error: "A IA está desligada. Ligue em Mais › Configurações › Integrações › Usar IA.", code: "ai_off" });
    try {
      sendJson(res, 200, await ai.chat({ messages: body.messages, context: body.context }, new Date(), body.files));
    } catch (err) {
      log.warn(`Conversa com arquivo falhou: ${err.message}`);
      const { code, message } = paraTela(err);
      sendJson(res, code === "invalid_format" ? 400 : ["no_ai", "no_vision", "gone", "unavailable", "no_media"].includes(code) ? 409 : 502, { error: message, code });
    }
  });
}

/** POST /api/voice (raw PCM, 16 kHz, 16-bit, mono) -> {text, engine}: Falar, through the speech-to-text of Home Assistant */
/**
 * 2.81.0: a photo of a task: POST api/photo (a JPEG, already made small by the screen) -> {file}; GET api/photo/<file>.
 * 2.161.0 (Anexos): a PNG or a PDF too (the PDF as it is), up to 15 MB, known by its first bytes (not by the name); the
 * name it had comes in X-Nome (encodeURIComponent) and stays only in data.anexos, never in the path.
 */
async function handlePhotoUp(req, res) {
  try {
    const data = await readRaw(req, MAX_PHOTO);
    const tipo = data.length >= 100 ? tipoDoArquivo(data) : null;
    if (!tipo) return sendJson(res, 422, { error: "O arquivo não é uma foto (JPG ou PNG) nem um PDF.", code: "invalid_format" });
    fs.mkdirSync(PHOTO_DIR, { recursive: true });
    const file = `${crypto.randomBytes(8).toString("hex")}.${tipo}`;
    fs.writeFileSync(path.join(PHOTO_DIR, file), data, { mode: 0o600 });
    let nome = "";
    try {
      nome = decodeURIComponent(String(req.headers["x-nome"] || ""));
    } catch (e) {
      /* a name that does not decode: none */
    }
    store.setAnexoMeta(file, { nome, em: Date.now() });
    sendJson(res, 200, { file, ...anexoInfo(file) });
  } catch (err) {
    sendJson(res, err.code === "too_big" ? 413 : 400, { error: err.code === "too_big" ? "O arquivo é grande demais (até 15 MB)." : "Não consegui guardar o arquivo.", code: err.code || "failed" });
  }
}

/** 2.161.0: what the screen shows of an attachment: {nome, tipo: "PDF"|"JPG"|"PNG", tam (bytes), em (ms)}. */
function anexoInfo(file) {
  const meta = store.anexoMeta(file);
  let st = null;
  try {
    st = fs.statSync(path.join(PHOTO_DIR, file));
  } catch (e) {
    /* gone */
  }
  const ext = path.extname(file).slice(1);
  return { nome: meta.nome || "", tipo: ext.toUpperCase(), tam: st ? st.size : 0, em: meta.em || (st ? Math.round(st.mtimeMs) : 0) };
}

/** The attachments in use, for the screen: {file: {nome, tipo, tam, em}}. */
function anexosInfo() {
  return Object.fromEntries([...store.photosInUse()].map((f) => [f, anexoInfo(f)]));
}

/** "boleto.pdf" in a Content-Disposition (the ASCII one for old browsers, the UTF-8 one for the others). */
function disposicao(nome, file) {
  const ext = path.extname(file);
  const base = (nome || `anexo-${file.slice(0, 6)}`).replace(/\.[a-z0-9]{2,5}$/i, "");
  const full = `${base}${ext}`;
  const ascii = full.normalize("NFD").replace(/[^\x20-\x7e]/g, "").replace(/["\\]/g, "") || `anexo${ext}`;
  return `attachment; filename="${ascii}"; filename*=UTF-8''${encodeURIComponent(full)}`;
}

function handlePhotoGet(file, req, res, baixar = false) {
  let data;
  try {
    data = fs.readFileSync(path.join(PHOTO_DIR, file));
  } catch (err) {
    return res.writeHead(404).end("Not found");
  }
  const head = { "Content-Type": ANEXO_TIPO[path.extname(file).slice(1)] || "application/octet-stream", "Content-Length": data.length, "Cache-Control": "private, max-age=31536000, immutable", "X-Content-Type-Options": "nosniff" };
  // 2.161.0: Baixar: com o nome que o arquivo tinha
  if (baixar) head["Content-Disposition"] = disposicao(store.anexoMeta(file).nome, file);
  res.writeHead(200, head);
  res.end(req.method === "HEAD" ? undefined : data);
}

async function handleVoice(req, res) {
  // 2.160.0: com o Usar IA desligado, o áudio não vai a lugar nenhum (o mesmo 409 do MemorIA)
  if (store.prefs.app.ai_off) {
    req.resume();
    return sendJson(res, 409, { error: "A IA está desligada. Ligue em Mais › Configurações › Integrações › Usar IA.", code: "ai_off" });
  }
  const started = Date.now();
  try {
    const pcm = await readRaw(req, MAX_VOICE_BYTES + 1024);
    const out = await voice.text(pcm);
    log.info(`Falar: ${(pcm.length / 32000).toFixed(1)}s de áudio, texto em ${((Date.now() - started) / 1000).toFixed(1)}s (${out.engine})`);
    sendJson(res, 200, out);
  } catch (err) {
    log.warn(`Falar: ${err.message}`);
    const { code, message } = paraTela(err);
    sendJson(res, code === "too_big" ? 413 : code === "no_stt" ? 409 : code === "invalid_format" || code === "not_understood" ? 422 : 502, { error: message, code });
  }
}

// the devices of the lists (for their names and colors as in the app), read again every 5 minutes
let registries = { at: 0, entities: [], devices: [] };
async function lookOfLists() {
  if (Date.now() - registries.at > 5 * 60000) {
    try {
      const [ents, devs] = await Promise.all([ha.send({ type: "config/entity_registry/list_for_display" }), ha.send({ type: "config/device_registry/list" })]);
      registries = { at: Date.now(), entities: (ents && ents.entities) || [], devices: Array.isArray(devs) ? devs : [] };
    } catch {
      registries = { at: Date.now(), entities: [], devices: [] };
    }
  }
  return listLooks({ states: todoStates, entities: registries.entities, devices: registries.devices, prefs: store.prefs.lists || {} });
}

/**
 * Mais › Relatório: the open tasks of the marked lists (or of ?lista=), to see, print or save as
 * PDF; tema and cor: the ones of the app. Only what is on: deadlines, repeat, points, rooms, equipment, externo.
 * The lists with the names and the colors of the app (the charts).
 */
async function montarRelatorio(pick) {
  const app = store.prefs.app;
  const looks = await lookOfLists();
  const lists = [...dueLists()]
    .map(([id, l]) => ({ id, name: (looks.get(id) || {}).name || l.name, color: (looks.get(id) || {}).color || "", owner: ownerOf(l.prefs), hidden: !!l.prefs.hidden, due: app.due_off !== true && !datesInfo(l.prefs, l.features) }))
    .sort((a, b) => Number(a.hidden) - Number(b.hidden) || a.name.localeCompare(b.name, "pt-BR"));
  const rules = Object.values(store.rules || {});
  const repeatOn = app.repeat_on === undefined ? rules.length > 0 : app.repeat_on === true;
  const itemName = (id) => (inventario.state.itens.find((i) => i.id === id) || {}).nome || "";
  const extra = (listId, i) => {
    const rule = repeatOn ? rules.find((r) => r.entity_id === listId && ((r.uid && r.uid === i.uid) || (!r.uid && r.match === i.summary))) : null;
    // 2.162.0: os nomes e, ao lado, os ids (a mudança em 7 dias de Por cômodo e Por bens vem do histórico, pelos ids)
    const salas = roomsOn() ? store.roomsFor(listId, i.summary).map((id) => [id, inventario.nameOf(id)]).filter(([, n]) => n) : [];
    const coisas = itemsOn() ? store.equipsFor(listId, i.summary).map((id) => [id, itemName(id)]).filter(([, n]) => n) : [];
    return {
      // as palavras (rotulo): as fixas (toda segunda, todo dia 5) não têm days, e o relatório não dizia que repetem
      repeat: rule ? rotulo(rule) : "",
      points: app.points_on ? store.pointsFor(listId, i.summary) : 0,
      rooms: salas.map(([, n]) => n),
      roomIds: salas.map(([id]) => id),
      equips: coisas.map(([, n]) => n),
      equipIds: coisas.map(([id]) => id),
      external: app.ext_off !== true ? store.externalFor(listId, i.summary) : null,
      photos: store.photosFor(listId, i.summary).length,
    };
  };
  const rep = pendencias({ lists, items: recurring.items, pick, now: Date.now(), extra });
  rep.soBens = bensOn() && !equipsOn(); // 2.104.0: Por bens no lugar de Por equipamento
  rep.coresComodos = Object.fromEntries(inventario.state.comodos.map((c) => [c.id, c.cor])); // as barras de Por cômodo na cor de cada um
  // 2.159.0: os gráficos de tendência, os mesmos dos Gráficos, das listas do relatório
  retratoAgora();
  rep.tend = tendenciasDe(rep.pick ? [rep.pick] : lists.filter((l) => !l.hidden).map((l) => l.id));
  return rep;
}

async function handleReport(url, res, pdf = false) {
  store.arquivo.conferir(); // 2.176.0: com os dados que não abriram, os números não são verdade: nem a página nem o PDF
  const rep = await montarRelatorio(url.searchParams.get("lista") || "");
  // 2.149.0 (o dono: "no relatório do resolvia criar opção para mostrar itens, desmarcado por padrão"): itens=0 deixa de
  // fora a parte de cada lista; a tela manda sempre (o Mostrar itens começa desligado nela), e um link sem ele mostra tudo
  const itens = url.searchParams.get("itens") !== "0";
  // 2.185.0: a Ordem dos cartões do Relatório, da casa, na página e no PDF
  const { relatorio_ordem: ordem, relatorio_ocultos: ocultos } = store.prefs.app;
  if (pdf) {
    // Baixar PDF: the app Home Assistant on the phone downloads it and opens it (to print or share)
    const file = reportPdf(rep, { cor: url.searchParams.get("cor"), itens, ordem, ocultos });
    res.writeHead(200, { "Content-Type": "application/pdf", "Content-Disposition": `attachment; filename="${pdfName(rep)}"`, "Cache-Control": "no-store", "Content-Length": file.length, "X-Content-Type-Options": "nosniff" });
    return res.end(file);
  }
  const tema = url.searchParams.get("tema");
  const body = Buffer.from(reportHtml(rep, { tema: tema === "claro" || tema === "escuro" ? tema : null, cor: url.searchParams.get("cor"), parte: url.searchParams.get("parte") === "1", itens, ordem, ocultos }), "utf8");
  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "Content-Length": body.length, ...SEC_HEADERS, "Content-Security-Policy": csp(body) });
  res.end(body);
}

/**
 * The CorrerIA (the WhatsApp, the Claude and the Gemini), from the internal network of the apps, with the key of
 * share/resolvia/correria.json: GET lists the tools, POST {nome, argumentos, pessoa, cliente} runs one -> {texto}
 * (400 {erro}: a wrong argument, saying what is accepted; 404: no such tool). Off or a wrong key: 401.
 */
async function handleTools(req, res) {
  if (!correria.authorized(req.headers)) return sendJson(res, 401, { erro: "Chave inválida ou CorrerIA desligado no ResolvIA." });
  if (req.method === "GET") return sendJson(res, 200, { versao: VERSION, instrucoes: INSTRUCOES, ferramentas: ferramentas.lista() });
  if (req.method !== "POST") return sendJson(res, 405, { erro: "Use GET ou POST." });
  let body;
  try {
    const raw = await readRaw(req, 22 * 1024 * 1024); // 2.82.0: com a foto de anexar_foto; 2.87.0: com o arquivo de ler_arquivo (até 15 MB, em base64)
    body = JSON.parse(raw.toString("utf8"));
    if (!body || typeof body !== "object") throw new Error("not an object");
  } catch (err) {
    return sendJson(res, err.code === "too_big" ? 413 : 400, { erro: err.code === "too_big" ? "Pedido grande demais." : "JSON inválido." });
  }
  const nome = String(body.nome || "");
  const pessoa = body.pessoa && typeof body.pessoa === "object" ? body.pessoa : null;
  const cliente = String(body.cliente || "CorrerIA").slice(0, 40);
  try {
    await ha.whenReady();
    // 2.141.0: anexos, todas as fotos da mensagem (até 6), para criar ou mudar uma tarefa com elas
    const texto = await ferramentas.chamar(nome, body.argumentos, {
      pessoa,
      anexo: body.anexo && typeof body.anexo === "object" ? body.anexo : null,
      anexos: Array.isArray(body.anexos) ? body.anexos.filter((x) => x && typeof x === "object").slice(0, 6) : null,
    });
    // 2.105.0: the Agora of the CorrerIA asks every minute: not a use; 2.159.0: nor the indicadores of its charts
    if (nome !== "agora" && nome !== "indicadores") correria.used(cliente, nome);
    if (ferramentas.lista().some((t) => t.nome === nome && t.grava)) {
      log.info(`CorrerIA: ${cliente}${pessoa && pessoa.nome ? ` (${String(pessoa.nome).slice(0, 40)})` : ""} ${nome} → ${texto.split("\n")[0].slice(0, 160)}`);
      avisarDados({ ferramenta: nome }); // 2.148.14: the open screens read again
    }
    return sendJson(res, 200, { texto });
  } catch (err) {
    if (err.status === 400 || err.status === 404) return sendJson(res, err.status, { erro: err.message });
    log.warn(`CorrerIA: ${nome}: ${err.message}`);
    return sendJson(res, 502, { erro: paraTela(err).message });
  }
}

const server = http.createServer((req, res) => {
  const safeAsync = (fn) => ha.pedido(fn).catch((err) => { log.warn(`HTTP: ${err.message}`); if (!res.headersSent) sendJson(res, 500, { error: NAO_DEU, erro: NAO_DEU }); });
  const url = parseUrl(req.url);
  if (!url) { res.writeHead(400, { "Content-Type": "text/plain; charset=utf-8" }).end("Endereço inválido."); return; }
  // the CorrerIA comes from another app (not the ingress): its key says who it is
  if (url.pathname === ROTA_CORRERIA) return safeAsync(() => handleTools(req, res));
  if (!allowed(req)) {
    res.writeHead(403).end("Forbidden");
    return;
  }
  // 2.126.0: a tela no navegador (o ingress diz a cada pedido); mudou, o correria.json é gravado de novo
  if (lembrarTela(req.headers, TELA_ARQ).mudou) {
    correria.publish();
    publishPresence(); // 2.139.0: a tela também no integracao.json (o InventarIA abre a janela Novo item daqui)
  }
  if (url.pathname === "/api/extract" && req.method === "POST") return handleExtract(req, res);
  if (url.pathname === "/api/chat" && req.method === "POST") return handleChat(req, res);
  if (url.pathname === "/api/voice" && req.method === "POST") return safeAsync(() => handleVoice(req, res));
  if (url.pathname === "/api/photo" && req.method === "POST") return handlePhotoUp(req, res);
  const foto = url.pathname.match(/^\/api\/photo\/([a-f0-9]{16}\.(?:jpg|png|pdf))$/);
  if (foto && (req.method === "GET" || req.method === "HEAD")) return handlePhotoGet(foto[1], req, res, url.searchParams.get("baixar") === "1");
  const exp = url.pathname.match(/^\/api\/export\/(json|csv|zip)$/);
  if (exp && req.method === "GET") return safeAsync(() => handleData(exp[1], res));
  if (url.pathname === "/api/import" && req.method === "POST") return handleImport(req, res);
  if ((url.pathname === "/relatorio" || url.pathname === "/relatorio.pdf") && req.method === "GET") {
    return ha.pedido(() => handleReport(url, res, url.pathname.endsWith(".pdf"))).catch((err) => {
      const naoAbriu = err.code === "nao_abriu";
      log.warn(`Relatório: ${err.message}`);
      if (!res.headersSent) res.writeHead(naoAbriu ? 502 : 500, { "Content-Type": "text/plain; charset=utf-8" }).end(naoAbriu ? err.message : "Não deu para montar o relatório.");
    });
  }
  const font = url.pathname.match(/^\/fonts\/([a-z0-9-]+\.woff2)$/);
  const file = font ? [`fonts/${font[1]}`, "font/woff2", true] : FILES[url.pathname];
  if (!file || (req.method !== "GET" && req.method !== "HEAD")) {
    res.writeHead(404).end("Not found");
    return;
  }
  const full = path.join(WWW, file[0]);
  fs.stat(full, (err, st) => {
    if (err) {
      res.writeHead(404).end("Not found");
      return;
    }
    const etag = `W/"${st.size.toString(16)}-${Math.trunc(st.mtimeMs).toString(16)}"`;
    const headers = {
      "Content-Type": file[1],
      "Cache-Control": file[2] ? "public, max-age=604800" : "no-cache",
      ETag: etag,
      Vary: "Accept-Encoding",
      ...SEC_HEADERS,
      ...(file[1].startsWith("text/html") ? { "Content-Security-Policy": HTML_CSP } : {}),
    };
    if (etagMatch(req, etag)) {
      res.writeHead(304, headers).end();
      return;
    }
    const zip = st.size >= 1024 && acceptsGzip(req) && /^(text\/|application\/javascript|image\/svg\+xml)/.test(file[1]);
    if (zip) {
      const key = `${st.size}-${st.mtimeMs}`;
      let hit = gzipCache.get(full);
      if (!hit || hit.key !== key) {
        // um pedido comprime; os que chegam junto esperam o mesmo resultado
        hit = { key, gz: fs.promises.readFile(full).then((buf) => gzipAsync(buf)) };
        hit.gz.catch(() => { if (gzipCache.get(full) === hit) gzipCache.delete(full); });
        gzipCache.set(full, hit);
      }
      hit.gz.then((gz) => {
        if (res.writableEnded || res.destroyed) return;
        res.writeHead(200, { ...headers, "Content-Encoding": "gzip", "Content-Length": gz.length });
        res.end(req.method === "HEAD" ? undefined : gz);
      }, () => { if (!res.headersSent) res.writeHead(404); res.end("Not found"); });
      return;
    }
    res.writeHead(200, { ...headers, "Content-Length": st.size });
    if (req.method === "HEAD") return res.end();
    fs.createReadStream(full).on("error", () => { if (!res.headersSent) res.writeHead(404); res.end(); }).pipe(res);
  });
});

server.on("upgrade", (req, socket, head) => {
  const url = parseUrl(req.url);
  if (!url || !allowed(req) || url.pathname !== "/ws") {
    socket.end("HTTP/1.1 403 Forbidden\r\nConnection: close\r\n\r\n");
    return;
  }
  const ws = acceptUpgrade(req, socket, head);
  if (ws) new Session(ws, req.headers);
});

/**
 * Lets the other apps of the family (CronologIA) know the ResolvIA runs here:
 * share/resolvia/integracao.json, rewritten every 15 minutes and when a list
 * changes. No key: they read the lists from Home Assistant itself.
 * sem_prazo: lists whose dates are information, not deadlines (so the
 * CronologIA doesn't show them as overdue tasks either).
 */
let publishWarned = false;
const TODO_CREATE = 1; // TodoListEntityFeature.CREATE_TODO_ITEM
let lastLists = "";
/** The lists for share/resolvia/integracao.json: [{id, nome, cor, prazo}] (cor: the fill of the color of the list). */
function publishedLists() {
  const looks = listLooks({ states: todoStates, entities: registries.entities, devices: registries.devices, prefs: store.prefs.lists || {} });
  const dueOn = store.prefs.app.due_off !== true;
  const out = [];
  for (const [id, look] of looks) {
    const st = todoStates.get(id);
    const prefs = store.prefs.lists[id] || {};
    const features = Number(st && st.attributes && st.attributes.supported_features) || 0;
    if (!(features & TODO_CREATE) || prefs.hidden || !st || st.state === "unavailable" || st.state === "unknown") continue;
    // prazo_app (2.59.0): the deadline of the app (a list without dates): the InventarIA sends it in resolvia_comodo
    // (prazo stays false there, for an InventarIA of before, which writes the date in Home Assistant)
    const app = appDueIds.has(id);
    out.push({ id, nome: look.name, cor: look.color, prazo: dueOn && !datesInfo(prefs, features) && !app, ...(app && dueOn && !prefs.dates_info ? { prazo_app: true } : {}) });
  }
  return out;
}
function publishPresence() {
  // the names of the lists without the device in front need the registries (read again every 5 minutes)
  if (Date.now() - registries.at > 5 * 60000) lookOfLists().then(() => JSON.stringify(publishedLists()) !== lastLists && publishPresence()).catch(() => {});
  try {
    const dir = path.join(SHARE_DIR, "resolvia");
    fs.mkdirSync(dir, { recursive: true });
    const tmp = path.join(dir, ".integracao.json.tmp");
    // sem_prazo: by what Home Assistant takes (a list with the deadlines of the app is here too: the CronologIA and the
    // InventarIA write the date in Home Assistant, which refuses it there; prazos_app has those deadlines)
    const semPrazo = [...rawStates].filter(([id, st]) => datesInfo(store.prefs.lists[id], st && st.attributes && st.attributes.supported_features)).map(([id]) => id);
    // pontos: what each task is worth, so the CronologIA gives the same points when a task is concluded there
    const pontos = store.prefs.app.points_on ? store.points : {};
    const repete = repeatMap();
    const volta = voltaMap();
    lastRepeat = JSON.stringify([repete, volta]);
    // prazos: Mais › Configurações › Opções › Controlar prazos (false: the CronologIA doesn't offer a deadline for new tasks either)
    const prazos = !store.prefs.app.due_off;
    // comodos: the rooms of the InventarIA and the room of each task, so the CronologIA shows and asks for them too
    // 2.169.0: with the color of each room (the one of the InventarIA), so the CronologIA paints its buttons with it too
    const comodos = roomsOn() && inventario.state.comodos.length ? { lista: inventario.state.comodos.map((c) => ({ id: c.id, nome: c.nome, ...(c.tipo ? { tipo: c.tipo } : {}), ...(c.cor ? { cor: c.cor } : {}) })), tarefas: store.rooms } : null;
    // equipamentos: the items of the InventarIA (with their room) and the item of each task
    // 2.185.6: sem a resposta do InventarIA, as ligações vão mesmo sem os nomes: sem elas, ele achava Usar equipamentos desligado
    const equipamentos = itemsOn() && (inventario.state.itens.length || inventario.state.erro) ? { lista: inventario.state.itens.map((i) => ({ id: i.id, nome: i.nome, comodo: inventario.nameOf(i.comodo) || "" })), tarefas: store.equips } : null;
    // donos: whose each list is (De quem é, 2.42.0+): the CronologIA shows it only to that person
    const donos = ownersOn() ? store.owners : {};
    // listas: the lists that take a new task, as Nova tarefa here shows them (the name and the color of the app, in its
    // order; not the ones unmarked in Mais › Listas) and whether they take a deadline: the InventarIA creates tasks with it
    const listas = publishedLists();
    lastLists = JSON.stringify(listas);
    // inativas (2.151.0): the lists unmarked in Mais › Listas (Personalizar › Ativa off), so the CronologIA leaves them out
    // too (o dono: "as listas inativas no resolvia continuam aparecendo no cronologia para adicionar, não faz sentido")
    const inativas = [...todoStates.keys()].filter((id) => (store.prefs.lists[id] || {}).hidden === true);
    // prazos_app: the deadlines the app keeps for the lists without dates ({todo.x: {task key: deadline}}), so the
    // CronologIA shows those tasks in the calendar too (only with Controlar prazos on)
    const prazosApp = prazos ? Object.fromEntries(Object.entries(store.dues).filter(([id]) => appDueIds.has(id) && !(store.prefs.lists[id] || {}).dates_info)) : {};
    // notas_app e anexos (2.185.6): as observações que o app guarda das listas que não as aceitam, e quantos anexos cada tarefa
    // tem ({lista: {taskKey: texto ou quantos}}): o Trazer do CronologIA leva as observações e avisa dos anexos
    const notasApp = Object.fromEntries(Object.entries(store.notas).filter(([id]) => appDescIds.has(id)));
    const anexos = Object.fromEntries(Object.entries(store.photos).map(([id, map]) => [id, Object.fromEntries(Object.entries(map).map(([k, v]) => [k, v.length]))]));
    // passos (2.188.0): os de cada tarefa, só o texto: o Trazer do CronologIA os leva nas observações
    const passos = Object.fromEntries(Object.entries(store.passos).map(([id, map]) => [id, Object.fromEntries(Object.entries(map).map(([k, v]) => [k, v.map((p) => p.t)]))]));
    // com_prazo_app (2.59.0): the lists whose deadline the app keeps, so the CronologIA offers one in Adicionar › Tarefa
    // (and sends it in resolvia_comodo)
    const comPrazoApp = prazos ? [...appDueIds].filter((id) => !(store.prefs.lists[id] || {}).dates_info) : [];
    // the start is the same in every app of the family (app, nome, versao, gravado_em); app is still the name here, for the
    // CronologIA of before 1.66 (it checks it): the id ("resolvia") comes in a next version, the readers already take both
    // tela (2.139.0): o endereço desta tela no navegador (o X-Ingress-Path, o mesmo do correria.json), para o InventarIA
    // abrir a janela Novo item daqui (?novo=item&janela=1&equipamento=<id>) na ficha de um item de lá
    const tela = telaGuardada(TELA_ARQ);
    fs.writeFileSync(tmp, JSON.stringify({ app: "ResolvIA", nome: "ResolvIA", versao: VERSION, gravado_em: new Date().toISOString(), ...(tela ? { tela } : {}), prazos, sem_prazo: semPrazo, prazos_app: prazosApp, com_prazo_app: comPrazoApp, notas_app: notasApp, anexos, passos, pontos, repete, volta, donos, listas, inativas, ...(comodos ? { comodos } : {}), ...(equipamentos ? { equipamentos } : {}) }, null, 1));
    fs.renameSync(tmp, path.join(dir, "integracao.json"));
    publishWarned = false;
  } catch (err) {
    if (!publishWarned) log.warn(`Não consegui gravar share/resolvia/integracao.json: ${err.message}`);
    publishWarned = true;
  }
}
publishPresence();
setInterval(publishPresence, 15 * 60 * 1000);
setTimeout(buscarFeriados, (DEV && Number(process.env.RESOLVIA_FERIADOS_MS)) || 20 * 1000);
setInterval(buscarFeriados, 6 * 3600 * 1000);
setInterval(() => taskSensors.publish().catch(() => {}), 15 * 60 * 1000); // the day turns: today's tasks become late
// 2.164.0 (SE-VA2): o Home Assistant que reiniciou esquece os sensores; a cada 5 minutos, um sumido manda todos de novo,
// também o do Uso da IA
setInterval(() => taskSensors.check().then((voltou) => voltou && usage.enabled() && usage.publish()).catch(() => {}), (DEV && Number(process.env.RESOLVIA_SENSORES_MS)) || 5 * 60 * 1000);
// CorrerIA: the file is written again at the start and every 15 minutes while on (the address may change); off, a file
// left from before goes away
correria.publish();
setInterval(() => correria.publish(), 15 * 60 * 1000);
// the owners of the lists of the CronologIA (before 1.53.0), taken once it publishes them
// (every minute until then; afterwards it returns at once)
setTimeout(adoptOwners, 3000);
setInterval(adoptOwners, 60 * 1000);
// Avisar o que vence hoje: checked every minute (it goes once a day, at the chosen time)
// (RESOLVIA_ALERT_MS, in development only: the tests check sooner)
const ALERT_EVERY = (DEV && Number(process.env.RESOLVIA_ALERT_MS)) || 60 * 1000;
setInterval(() => dueAlert.tick().catch((err) => log.warn(`Aviso de prazos: ${err.message}`)), ALERT_EVERY);
setInterval(() => lembrar.tick().catch((err) => log.warn(`Lembretes: ${err.message}`)), ALERT_EVERY);
// 2.159.0: o retrato do dia também sem mudança nas listas (à meia-noite as de ontem passam a atrasadas), de 15 em 15 min
setInterval(() => {
  try {
    retratoAgora();
  } catch (err) {
    log.warn(`Histórico: ${err.message}`);
  }
}, 15 * 60 * 1000).unref();

// 2.183.0: um minuto depois de abrir e a cada hora, o backup da semana e os apagados que fizeram 30 dias
const deHoraEmHora = () => {
  backupSozinho();
  guardados.limpa();
};
const BACKUP_MS = DEV ? Number(process.env.RESOLVIA_BACKUP_MS || 0) : 0; // nos testes: a primeira vez e cada uma das outras
setTimeout(deHoraEmHora, BACKUP_MS || 60 * 1000).unref();
setInterval(deHoraEmHora, BACKUP_MS || 60 * 60 * 1000).unref();

// 2.175.0: a .zip of hundreds of MB over a slow connection takes more than the 5 minutes of Node
server.requestTimeout = 60 * 60 * 1000;
server.listen(PORT, () => log.info(`ResolvIA ${VERSION} ouvindo na porta ${PORT}${DEV ? " (modo dev)" : ""}`));
ha.start();
recurring.start();

const shutdown = () => {
  log.info("Encerrando…");
  store.flush();
  ages.flush();
  historico.flush();
  recurring.stop();
  ha.stop();
  server.close();
  setTimeout(() => process.exit(0), 300);
};
process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);
