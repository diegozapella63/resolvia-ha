// Builds a `hass`-like object on top of the app's own websocket (/ws),
// so the same panel component runs inside the Home Assistant app (ingress).
import { definir as definirFeriados } from "../../resolvia/rootfs/app/lib/feriados.js";
import { NAO_DEU, SEM_CONEXAO, SEM_RESPOSTA, semConexao, semFrase } from "./util.js";

/** Home Assistant away from the app for this long, the screen says so (a short drop is not noticed). */
const HA_FORA_MS = 3000;
/** 2.175.0: sem a conexão, um pedido espera a volta por este tempo; depois a tela ouve que não foi (esperava sem fim). */
const FILA_MS = 5000;
/** Com alguém esperando, a conexão é tentada de novo em até 1 s (e não nos 15 s de quem ficou fora). */
const VOLTA_MS = 1000;
/** O que grava, ou lê os dados da tela, mandado e sem resposta (a rede do celular que morreu sem avisar). */
const RESPOSTA_MS = 15000;
const COM_LIMITE = /^(call_service|todo\/item\/list|resolvia\/(lists\/create|place\/move|points\/done|[a-z]+\/(get|set(_app|_list)?)))$/;
const falha = (texto, code) => Object.assign(new Error(texto), { code });

/** Um pedido por HTTP (o que leva um arquivo): sem a rede, a frase da família; senão, o erro que o servidor disse. 2.176.0
 *  (RE-T36): sem ele (uma página, ou nada), a sessão que acabou ou o app parado; dizia «Erro 502». */
async function pedir(caminho, opts) {
  let res;
  try {
    res = await fetch(new URL(caminho, location.href), { method: "POST", ...opts });
  } catch (e) {
    throw falha(SEM_CONEXAO, "disconnected");
  }
  const body = await res.json().catch(() => null);
  if (res.ok && body) return body;
  throw body && body.error ? falha(body.error, body.code) : semFrase(res);
}

class AppConnection {
  constructor(url, onStatus, onHa, onDados) {
    this.url = url;
    this.onStatus = onStatus;
    this.onHa = onHa;
    this.onDados = onDados; // the data that did not open or is not being saved (dados-aviso.js)
    this.haUp = true; // the app has Home Assistant (the server says when it goes away and comes back)
    this.nextId = 1;
    this.pending = new Map();
    this.subs = new Set();
    this.byId = new Map();
    this.queue = [];
    this.open = false;
    this.everOpened = false;
    this.backoff = 1000;
    this.reconnectHandlers = [];
    this._connect();
  }

  _connect() {
    this._volta = null;
    const ws = new WebSocket(this.url);
    this.ws = ws;
    ws.onopen = () => {
      this.open = true;
      this.backoff = 1000;
      const again = this.everOpened;
      this.everOpened = true;
      for (const sub of this.subs) this._startSub(sub);
      for (const q of this.queue.splice(0)) {
        ws.send(q.text);
        this._limite(q.id);
      }
      // the server says right away when Home Assistant is still away: a second without that, it is back
      if (!this.haUp) this._haT = setTimeout(() => this._ha(true), 1000);
      if (this.onDados) this.onDados(null); // the server says it again, if there still is something to say
      if (this.onStatus) this.onStatus(true);
      if (again) for (const f of this.reconnectHandlers) f();
    };
    ws.onmessage = (ev) => {
      let msg;
      try {
        msg = JSON.parse(ev.data);
      } catch (e) {
        return;
      }
      if (msg.type === "result") {
        const p = this.pending.get(msg.id);
        if (!p) return;
        this.pending.delete(msg.id);
        clearTimeout(p.t);
        if (msg.success) p.resolve(msg.result);
        else p.reject(falha((msg.error && msg.error.message) || NAO_DEU, msg.error && msg.error.code));
      } else if (msg.type === "event") {
        const sub = this.byId.get(msg.id);
        if (sub) sub.cb(msg.event);
      } else if (msg.type === "ha") this._ha(msg.up !== false);
      else if (msg.type === "dados" && this.onDados) this.onDados({ voltou: msg.voltou, nao_abriu: msg.nao_abriu, falha: msg.falha });
    };
    ws.onclose = () => {
      const was = this.open;
      this.open = false;
      clearTimeout(this._haT);
      this.byId.clear();
      // o que esperava na fila e a tela já ouviu como falha («Sem conexão») nunca vai depois, quando a conexão volta
      // (concluir sem rede: a tela desfazia a marca e os pontos, e o update_item ia depois; o add_item ia em dobro)
      this.queue = this.queue.filter((q) => !this.pending.has(q.id));
      for (const [, p] of this.pending) {
        clearTimeout(p.t);
        p.reject(falha(SEM_CONEXAO, "disconnected"));
      }
      this.pending.clear();
      if (was && this.onStatus) this.onStatus(false);
      this._espera(this.backoff);
      this.backoff = Math.min(this.backoff * 2, 15000);
    };
  }

  /** A próxima tentativa de conexão, daqui a ms. */
  _espera(ms) {
    clearTimeout(this._volta);
    this._voltaMs = ms;
    this._volta = setTimeout(() => this._connect(), ms);
  }

  onReconnect(fn) {
    this.reconnectHandlers.push(fn);
  }

  /** {type: "ha", up}: back is told at once; away, only when it lasts. */
  _ha(up) {
    clearTimeout(this._haT);
    if (up === this.haUp) return;
    const dizer = () => {
      this.haUp = up;
      if (this.onHa) this.onHa(up);
    };
    if (up) dizer();
    else this._haT = setTimeout(dizer, HA_FORA_MS);
  }

  _send(obj) {
    const text = JSON.stringify(obj);
    if (this.open) this.ws.send(text);
    else {
      this.queue.push({ id: obj.id, text });
      if (this._volta && this._voltaMs > VOLTA_MS) this._espera(VOLTA_MS);
    }
  }

  sendMessagePromise(msg) {
    const id = this.nextId++;
    return new Promise((resolve, reject) => {
      const p = { resolve, reject, type: msg.type, t: null };
      this.pending.set(id, p);
      this._send({ ...msg, id });
      if (this.open) this._limite(id);
      // (antes da primeira conexão, o bootstrap espera: a tela diz que está abrindo)
      else if (this.everOpened) p.t = setTimeout(() => this._desiste(id, falha(SEM_CONEXAO, "disconnected")), FILA_MS);
    });
  }

  /** Mandado: a resposta também tem um limite. */
  _limite(id) {
    const p = this.pending.get(id);
    if (!p) return;
    clearTimeout(p.t);
    p.t = COM_LIMITE.test(p.type) ? setTimeout(() => this._desiste(id, falha(SEM_RESPOSTA, "timeout")), RESPOSTA_MS) : null;
  }

  /** A tela ouve que não foi: o pedido sai também da fila (nunca vai depois). */
  _desiste(id, err) {
    const p = this.pending.get(id);
    if (!p) return;
    this.pending.delete(id);
    this.queue = this.queue.filter((q) => q.id !== id);
    p.reject(err);
  }

  subscribeMessage(cb, msg) {
    const sub = { cb, msg, id: null, first: null };
    this.subs.add(sub);
    const ready = new Promise((resolve, reject) => {
      sub.first = { resolve, reject };
    });
    if (this.open) this._startSub(sub);
    return ready.then(() => async () => {
      this.subs.delete(sub);
      if (sub.id != null) {
        this.byId.delete(sub.id);
        if (this.open) this.sendMessagePromise({ type: "unsubscribe_events", subscription: sub.id }).catch(() => {});
      }
    });
  }

  _startSub(sub) {
    const id = this.nextId++;
    sub.id = id;
    this.byId.set(id, sub);
    this.pending.set(id, {
      resolve: () => {
        if (sub.first) sub.first.resolve();
        sub.first = null;
      },
      reject: (err) => {
        if (err.code === "disconnected") return; // retried after reconnect
        this.byId.delete(id);
        this.subs.delete(sub);
        if (sub.first) sub.first.reject(err);
        sub.first = null;
      },
    });
    this.ws.send(JSON.stringify({ ...sub.msg, id }));
  }
}

/** The Home Assistant frontend around us (same origin under ingress), if reachable. 2.176.0: up through the windows until it
 *  is found (this app inside the window of another one: the Home Assistant is one step further up). */
function parentHass() {
  try {
    for (let w = window; w.parent !== w; ) {
      w = w.parent;
      const el = w.document.querySelector("home-assistant");
      if (el && el.hass) return el.hass;
    }
  } catch (e) {
    /* another origin: nothing to see from there up */
  }
  return null;
}

const mql = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;

function detectDark() {
  const p = parentHass();
  if (p && p.themes && typeof p.themes.darkMode === "boolean") return p.themes.darkMode;
  return !!(mql && mql.matches);
}

export function appEnv() {
  const embedded = window.parent !== window;
  return {
    topbar: !embedded,
    haptic(type) {
      try {
        const p = window.parent;
        if (p !== window) p.dispatchEvent(new p.CustomEvent("haptic", { detail: type }));
      } catch (e) {
        /* not same origin */
      }
    },
    openInHA(path) {
      try {
        const p = window.parent;
        if (p !== window && p.document) {
          p.history.pushState(null, "", path);
          p.dispatchEvent(new p.CustomEvent("location-changed", { detail: { replace: false } }));
          return;
        }
      } catch (e) {
        /* fall through */
      }
      window.open(path, "_top");
    },
  };
}

/** O que a tela diz antes de abrir: carregando, sem o Home Assistant ou (2.176.0, RE-T36) o que não foi, que tenta de novo
 *  sozinho; antes, a mensagem crua do erro e uma página parada. */
export const textoDaEspera = (up, err = null) =>
  up ? "Carregando ResolvIA…" : err && !semConexao(err) ? "Não consegui abrir o ResolvIA. Tentando de novo…" : "Sem conexão com o Home Assistant. Reconectando…";
const ABRE_MS = 3000;

/** onEspera(up, err): before the screen is there, the app without Home Assistant (false) and with it again (true); err: why
 *  it did not open. */
export async function createAppHass(onChange, onEspera) {
  const url = new URL("ws", location.href);
  url.protocol = location.protocol === "https:" ? "wss:" : "ws:";
  let hass = null;
  let dados = null;
  const update = (patch) => {
    hass = { ...hass, ...patch };
    onChange(hass);
  };
  const conn = new AppConnection(
    url.href,
    (up) => hass && update({ connected: up }),
    (up) => (hass ? update({ ha: up }) : onEspera && onEspera(up)),
    (d) => {
      const mudou = d !== dados;
      dados = d;
      if (hass && mudou) update({ dados });
    },
  );
  let boot = null;
  while (!boot) {
    boot = await conn.sendMessagePromise({ type: "resolvia/bootstrap" }).catch((err) => {
      console.warn(err);
      if (onEspera) onEspera(false, err);
      return new Promise((r) => setTimeout(() => r(null), ABRE_MS));
    });
  }
  definirFeriados(boot.feriados); // 2.158.0: os da BrasilAPI (o ano que falta, a conta)
  const p = parentHass();
  hass = {
    states: boot.states || {},
    entities: boot.entities || {},
    devices: boot.devices || {},
    user: {
      name: (p && p.user && p.user.name) || (boot.user && boot.user.name) || "",
      is_admin: p && p.user ? !!p.user.is_admin : true,
    },
    themes: { darkMode: detectDark() },
    language: "pt-BR",
    connected: true,
    ha: true,
    dados,
    version: boot.version,
    resolvia: {
      ai: boot.ai || { ready: false, images: false, entities: [] },
      atalho: boot.atalho || null,
      aiStatus: () => conn.sendMessagePromise({ type: "resolvia/ai/status" }),
      // Falar: the speech-to-text of Home Assistant
      voiceStatus: (fresh = false) => conn.sendMessagePromise({ type: "resolvia/voice/status", ...(fresh ? { fresh: true } : {}) }),
      voiceText: (pcm) => pedir("api/voice", { headers: { "content-type": "application/octet-stream" }, body: pcm.buffer.slice(pcm.byteOffset, pcm.byteOffset + pcm.byteLength) }),
      // Conversa with the clip (2.71.0): the files go by POST
      chat: (payload) => pedir("api/chat", { headers: { "content-type": "application/json" }, body: JSON.stringify(payload) }),
      extract: (payload) => pedir("api/extract", { headers: { "content-type": "application/json" }, body: JSON.stringify(payload) }),
      // 2.81.0: the photos of a task: the file goes by POST (a JPEG already made small); the address to show one
      // 2.161.0 (Anexos): or a PDF, as it is; the name it had goes in X-Nome (only for the screen and for Baixar)
      async uploadPhoto(blob, nome = "") {
        const headers = { "content-type": (blob && blob.type) || "image/jpeg" };
        if (nome) headers["x-nome"] = encodeURIComponent(String(nome).slice(0, 120));
        const { file } = await pedir("api/photo", { headers, body: blob });
        if (!file) throw new Error("Não consegui guardar o arquivo. Tente de novo.");
        return file;
      },
      photoUrl: (file) => new URL(`api/photo/${encodeURIComponent(file)}`, location.href).href,
      // Mais › Relatório: a page of the server, to print or save as PDF
      report: (query) => new URL(`relatorio?${query}`, location.href).href,
      // Mais › Configurações › Dados
      data: {
        url: (fmt) => new URL(`api/export/${fmt}`, location.href).href,
        entendi: () => conn.sendMessagePromise({ type: "resolvia/dados/entendi" }), // the card «Os dados não abriram», read
        import: (file) => pedir("api/import", { headers: { "content-type": "application/octet-stream", "x-file-name": encodeURIComponent(file.name || "") }, body: file }),
        versions: () => conn.sendMessagePromise({ type: "resolvia/versions/list" }),
        restoreVersion: (name) => conn.sendMessagePromise({ type: "resolvia/versions/restore", name }),
        backups: () => conn.sendMessagePromise({ type: "resolvia/backups/list" }),
        createBackup: () => conn.sendMessagePromise({ type: "resolvia/backups/create" }),
        restoreBackup: (name) => conn.sendMessagePromise({ type: "resolvia/backups/restore", name }),
        erase: () => conn.sendMessagePromise({ type: "resolvia/data/erase" }),
        apagados: () => conn.sendMessagePromise({ type: "resolvia/apagados/list" }), // 2.183.0
      },
    },
    connection: conn,
    callWS: (msg) => conn.sendMessagePromise(msg),
    // mais ({fica: true}, 2.183.0): o item só muda de lista, e não vai para os Apagados
    callService: (domain, service, data, target, mais = {}) =>
      conn.sendMessagePromise({ type: "call_service", domain, service, service_data: data || {}, target, ...mais }),
  };

  conn.subscribeMessage(
    (ev) => {
      const states = { ...hass.states };
      if (ev.new_state) states[ev.entity_id] = ev.new_state;
      else delete states[ev.entity_id];
      update({ states });
    },
    { type: "resolvia/subscribe_lists" },
  );
  conn.onReconnect(async () => {
    try {
      const b = await conn.sendMessagePromise({ type: "resolvia/bootstrap" });
      definirFeriados(b.feriados);
      update({ states: b.states || {}, entities: b.entities || {}, devices: b.devices || {} });
    } catch (e) {
      /* next reconnect */
    }
  });

  const syncTheme = () => {
    const d = detectDark();
    if (hass && d !== hass.themes.darkMode) update({ themes: { ...hass.themes, darkMode: d } });
  };
  setInterval(syncTheme, 1500);
  if (mql && mql.addEventListener) mql.addEventListener("change", syncTheme);
  return hass;
}
