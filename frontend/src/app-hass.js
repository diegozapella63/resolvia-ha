// Builds a `hass`-like object on top of the app's own websocket (/ws),
// so the same panel component runs inside the Home Assistant app (ingress).
import { definir as definirFeriados } from "../../resolvia/rootfs/app/lib/feriados.js";

/** Home Assistant away from the app for this long, the screen says so (a short drop is not noticed). */
const HA_FORA_MS = 3000;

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
    const ws = new WebSocket(this.url);
    this.ws = ws;
    ws.onopen = () => {
      this.open = true;
      this.backoff = 1000;
      const again = this.everOpened;
      this.everOpened = true;
      for (const sub of this.subs) this._startSub(sub);
      for (const q of this.queue.splice(0)) ws.send(q.text);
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
        if (msg.success) p.resolve(msg.result);
        else {
          const err = new Error((msg.error && msg.error.message) || "Falhou");
          err.code = msg.error && msg.error.code;
          p.reject(err);
        }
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
        const err = new Error("Sem conexão com o ResolvIA");
        err.code = "disconnected";
        p.reject(err);
      }
      this.pending.clear();
      if (was && this.onStatus) this.onStatus(false);
      setTimeout(() => this._connect(), this.backoff);
      this.backoff = Math.min(this.backoff * 2, 15000);
    };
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
    else this.queue.push({ id: obj.id, text });
  }

  sendMessagePromise(msg) {
    const id = this.nextId++;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this._send({ ...msg, id });
    });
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

/** The Home Assistant frontend around us (same origin under ingress), if reachable. */
function parentHass() {
  try {
    if (window.parent === window) return null;
    const el = window.parent.document.querySelector("home-assistant");
    return (el && el.hass) || null;
  } catch (e) {
    return null;
  }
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

/** onEspera(up): before the screen is there, the app without Home Assistant (false) and with it again (true). */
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
  const boot = await conn.sendMessagePromise({ type: "resolvia/bootstrap" });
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
      async voiceText(pcm) {
        const res = await fetch(new URL("api/voice", location.href), {
          method: "POST",
          headers: { "content-type": "application/octet-stream" },
          body: pcm.buffer.slice(pcm.byteOffset, pcm.byteOffset + pcm.byteLength),
        });
        const body = await res.json().catch(() => ({}));
        if (!res.ok) {
          const err = new Error(body.error || `Erro ${res.status}`);
          err.code = body.code;
          throw err;
        }
        return body;
      },
      // Conversa with the clip (2.71.0): the files go by POST
      async chat(payload) {
        const res = await fetch(new URL("api/chat", location.href), {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(payload),
        });
        const body = await res.json().catch(() => ({}));
        if (!res.ok) {
          const err = new Error(body.error || `Erro ${res.status}`);
          err.code = body.code;
          throw err;
        }
        return body;
      },
      async extract(payload) {
        const res = await fetch(new URL("api/extract", location.href), {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(payload),
        });
        const body = await res.json().catch(() => ({}));
        if (!res.ok) {
          const err = new Error(body.error || `Erro ${res.status}`);
          err.code = body.code;
          throw err;
        }
        return body;
      },
      // 2.81.0: the photos of a task: the file goes by POST (a JPEG already made small); the address to show one
      // 2.161.0 (Anexos): or a PDF, as it is; the name it had goes in X-Nome (only for the screen and for Baixar)
      async uploadPhoto(blob, nome = "") {
        const headers = { "content-type": (blob && blob.type) || "image/jpeg" };
        if (nome) headers["x-nome"] = encodeURIComponent(String(nome).slice(0, 120));
        const res = await fetch(new URL("api/photo", location.href), { method: "POST", headers, body: blob });
        const body = await res.json().catch(() => ({}));
        if (!res.ok || !body.file) throw new Error(body.error || `Erro ${res.status}`);
        return body.file;
      },
      photoUrl: (file) => new URL(`api/photo/${encodeURIComponent(file)}`, location.href).href,
      // Mais › Relatório: a page of the server, to print or save as PDF
      report: (query) => new URL(`relatorio?${query}`, location.href).href,
      // Mais › Configurações › Dados
      data: {
        url: (fmt) => new URL(`api/export/${fmt}`, location.href).href,
        entendi: () => conn.sendMessagePromise({ type: "resolvia/dados/entendi" }), // the card «Os dados não abriram», read
        async import(file) {
          const res = await fetch(new URL("api/import", location.href), {
            method: "POST",
            headers: { "content-type": "application/octet-stream", "x-file-name": encodeURIComponent(file.name || "") },
            body: file,
          });
          const body = await res.json().catch(() => ({}));
          if (!res.ok) throw new Error(body.error || `Erro ${res.status}`);
          return body;
        },
        versions: () => conn.sendMessagePromise({ type: "resolvia/versions/list" }),
        restoreVersion: (name) => conn.sendMessagePromise({ type: "resolvia/versions/restore", name }),
        backups: () => conn.sendMessagePromise({ type: "resolvia/backups/list" }),
        createBackup: () => conn.sendMessagePromise({ type: "resolvia/backups/create" }),
        restoreBackup: (name) => conn.sendMessagePromise({ type: "resolvia/backups/restore", name }),
        erase: () => conn.sendMessagePromise({ type: "resolvia/data/erase" }),
      },
    },
    connection: conn,
    callWS: (msg) => conn.sendMessagePromise(msg),
    callService: (domain, service, data, target) =>
      conn.sendMessagePromise({ type: "call_service", domain, service, service_data: data || {}, target }),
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
