// Pure helpers: features, palette, dates, links, names.
import { feriado } from "../../resolvia/rootfs/app/lib/feriados.js";

export const F = {
  CREATE: 1,
  DELETE: 2,
  UPDATE: 4,
  MOVE: 8,
  DUE_DATE: 16,
  DUE_DATETIME: 32,
  DESCRIPTION: 64,
};

export const has = (features, flag) => ((features || 0) & flag) === flag;

// Red-leaning palette. `fill` is used for solid surfaces (dark text on top),
// `ink` is a darker shade for text/icons on light backgrounds.
// The palette of the family (the same 12 colors, in this order, in every app: the one of the CronologIA). The colors
// of the lists and the color of the app; the Cor do dia takes the 11 without the Grafite (look.js, colorOfDay).
export const PALETTE = [
  { id: "vermelho", label: "Vermelho", fill: "#FF5A4F", ink: "#C42A1F", claro: "#FF7268" }, // claro: a letra no tema escuro, que se lê também sobre o fundo clarinho da cor
  { id: "coral", label: "Coral", fill: "#FF8A65", ink: "#B23909" },
  { id: "laranja", label: "Laranja", fill: "#FFA23E", ink: "#A34A07" },
  { id: "ouro", label: "Ouro", fill: "#F2C14E", ink: "#8A6100" },
  { id: "verde", label: "Verde", fill: "#8BD45F", ink: "#3F7A17" },
  { id: "menta", label: "Menta", fill: "#4ED3A6", ink: "#0E7A57" },
  { id: "turquesa", label: "Turquesa", fill: "#3CCBDA", ink: "#0B7285" },
  { id: "azul", label: "Azul", fill: "#62B5FF", ink: "#0B67A8" },
  { id: "indigo", label: "Índigo", fill: "#8F9BFF", ink: "#3D4BC2" },
  { id: "lilas", label: "Lilás", fill: "#B99BFF", ink: "#6D3FD6" },
  { id: "rosa", label: "Rosa", fill: "#FF77A9", ink: "#BE185D" },
  { id: "grafite", label: "Grafite", fill: "#B5B9C2", ink: "#4E5560" },
];
// Lists without a chosen color cycle through these (the warm ones first).
const AUTO_COLORS = ["vermelho", "coral", "rosa", "laranja", "lilas", "ouro"];
// Colors saved before that left the palette (2.53.0): by their fill, to find the nearest one
const OLD_COLORS = { framboesa: "#E8508A" };

const rgb = (hex) => {
  const n = parseInt(hex.replace("#", ""), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};

/** The color of the palette nearest to a hex color (by the distance of red, green and blue). */
export function nearestColor(hex) {
  const [r, g, b] = rgb(hex);
  let best = PALETTE[0];
  let dist = Infinity;
  for (const c of PALETTE) {
    const [r2, g2, b2] = rgb(c.fill);
    const d = (r - r2) ** 2 + (g - g2) ** 2 + (b - b2) ** 2;
    if (d < dist) [best, dist] = [c, d];
  }
  return best;
}

/** A color of the palette by its id; a saved color that is no longer in it (or a hex) becomes the nearest one. */
export const colorById = (id) => {
  const c = PALETTE.find((x) => x.id === id);
  if (c || typeof id !== "string") return c;
  const hex = OLD_COLORS[id] || (/^#[0-9a-f]{6}$/i.test(id) ? id : null);
  return hex ? nearestColor(hex) : undefined;
};
export const autoColor = (index) => colorById(AUTO_COLORS[index % AUTO_COLORS.length]);

export function hexToRgba(hex, alpha) {
  const h = hex.replace("#", "");
  const n = parseInt(h.length === 3 ? h.replace(/./g, (c) => c + c) : h, 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
}

/** 2.70.0: Sem cor (Personalizar): the list in the colors of the theme, no palette color. */
export const NO_COLOR = { id: "sem", label: "Sem cor", fill: "", ink: "", none: true };

export function colorVars(color, dark, prefix = "c") {
  if (color && color.none) return `--${prefix}:var(--rv-text-2);--${prefix}i:var(--rv-text-2);--${prefix}s:var(--rv-surface-2);`;
  // 2.177.0: no escuro também 0,15 (era 0,17): o vermelho na etiqueta de uma lista tinha 4,4:1, e a letra precisa de 4,5
  return `--${prefix}:${color.fill};--${prefix}i:${dark ? color.claro || color.fill : color.ink};--${prefix}s:${hexToRgba(color.fill, 0.15)};`;
}

// ---------- text ----------

export const fold = (s) =>
  (s || "")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();

// Same length as the input, so indexes map back to the original string.
export const foldKeepLength = (s) =>
  Array.from(s || "", (ch) => {
    // an emoji (two code units) stays whole, so the length is kept
    if (ch.length !== 1) return ch;
    const f = ch.normalize("NFD")[0] || ch;
    return f.toLowerCase().length === 1 ? f.toLowerCase() : ch;
  }).join("");

/**
 * O que marcar no texto, [[de, até], …] em ordem: a frase procurada, onde ela está inteira; sem ela, cada palavra (uma de até
 * duas letras, só sozinha: «de» não marca «cidade»).
 */
export function marcas(text, q) {
  const hay = foldKeepLength(text);
  const frase = foldKeepLength(q).replace(/\s+/g, " ").trim();
  const acha = (t) => {
    const out = [];
    for (let at = t ? hay.indexOf(t) : -1; at !== -1; at = hay.indexOf(t, at + t.length)) out.push([at, at + t.length]);
    return out;
  };
  const inteira = acha(frase);
  if (inteira.length) return inteira;
  const letra = (c) => /[\p{L}\p{N}]/u.test(c || "");
  const out = [];
  for (const [de, ate] of frase.split(" ").flatMap(acha).sort((a, b) => a[0] - b[0])) {
    if (ate - de < 3 && (letra(hay[de - 1]) || letra(hay[ate]))) continue;
    const antes = out[out.length - 1];
    if (antes && de < antes[1]) antes[1] = Math.max(antes[1], ate);
    else out.push([de, ate]);
  }
  return out;
}

export const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;

// ---------- 2.115.0: Agrupar por De quem é (o dono: "no resolvia TER OPÇÃO DE AGRUPAR por de quem é, igual os outros apps")

/** The groups of Minhas listas: [{key, name, icon, lists, off}], in order. how: "quem" (each person A–Z, then De todos),
 *  "dispositivo" (the device with more pending first, the local lists last) or "nenhum" (one card, Listas). The lists
 *  turned off (off) go in the card of their group; without that card, in the last one. */
export function listasGrupos(lists, off, how) {
  const groups = [];
  const keyOf = (l) => (how === "quem" ? (l.owner ? fold(l.owner.trim()) : "") : l.group || "");
  if (how === "quem" || how === "dispositivo") {
    const people = new Map();
    if (how === "quem") for (const l of [...lists, ...off]) if (l.owner && !people.has(keyOf(l))) people.set(keyOf(l), l.owner.trim());
    for (const l of lists) {
      const k = keyOf(l);
      let g = groups.find((x) => x.key === k);
      if (!g) groups.push((g = { key: k, lists: [] }));
      g.lists.push(l);
    }
    for (const g of groups) {
      g.name = how === "quem" ? people.get(g.key) || "De todos" : g.key || (groups.length > 1 ? "Listas locais" : "Listas");
      g.icon = how === "quem" ? (g.key ? "user-round" : "users") : g.key ? "layout-list" : "list-checks";
    }
    const pend = (g) => g.lists.reduce((n, l) => n + (l.pending || 0), 0);
    if (how === "quem") groups.sort((a, b) => (a.key ? 0 : 1) - (b.key ? 0 : 1) || a.name.localeCompare(b.name, "pt-BR"));
    else groups.sort((a, b) => pend(b) - pend(a) || (a.key ? 1 : 0) - (b.key ? 1 : 0));
  } else if (lists.length) groups.push({ key: "", name: "Listas", icon: "list-checks", lists });
  for (const g of groups) g.off = [];
  if (off.length && !groups.length) groups.push({ key: "", name: "Listas", icon: "list-checks", lists: [], off: [] });
  for (const l of off) (groups.find((x) => how !== "nenhum" && x.key === keyOf(l)) || groups[groups.length - 1]).off.push(l);
  return groups;
}

/** The hits of Buscar by whose list they are in: [{id, name, icon, rows: [{l, i}]}], each person (A–Z), then De todos.
 *  results: [{l, hits}] (the lists, each with the items found in it). */
export function gruposDeQuem(results) {
  const by = new Map();
  const names = new Map();
  for (const { l, hits } of results) {
    const k = l.owner ? fold(l.owner.trim()) : "";
    if (k && !names.has(k)) names.set(k, l.owner.trim());
    for (const i of hits) (by.has(k) ? by.get(k) : by.set(k, []).get(k)).push({ l, i });
  }
  const people = [...names.entries()].sort((a, b) => a[1].localeCompare(b[1], "pt-BR"));
  return [
    ...people.map(([k, n]) => ({ id: `quem:${k}`, name: n, icon: "user-round", rows: by.get(k) })),
    ...(by.has("") ? [{ id: "quem:", name: "De todos", icon: "users", rows: by.get("") }] : []),
  ];
}

/** How a task is known for its points (same as the server and the CronologIA). */
export const taskKey = (s) =>
  String(s || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 255);

/** O campo de número (o PADROES.md: nada de type="number", que traz as setas do navegador): um campo de texto com
 * inputmode="numeric"; o que não é número sai ao digitar. e: o evento input; devolve só os dígitos. */
export const soNumero = (e) => {
  const v = e.target.value.replace(/\D/g, "");
  if (v !== e.target.value) e.target.value = v;
  return v;
};

export const clip = (s, n = 38) => (s.length > n ? s.slice(0, n - 1).trimEnd() + "…" : s);

/** A chave de um item na lista: o uid ou, sem ele, o nome. */
export const keyOf = (item) => item.uid || item.summary;
export const isDone = (item) => item.status === "completed";
/** 2.177.0 (RE-T33): a alça de arrastar só aparece com mais de um item pendente para trocar de lugar. */
export const haOrdem = (items) => items.filter((i) => !isDone(i)).length > 1;

// ---------- 2.175.0: o pedido que não deu certo ----------

/** Sem a rede ou com o Home Assistant fora, a mesma frase em toda a família. */
export const SEM_CONEXAO = "Sem conexão com o Home Assistant. Tente de novo.";
/** Mandado e sem resposta: a mesma frase do servidor (lib/ha.js). */
export const SEM_RESPOSTA = "O Home Assistant não respondeu. Espere um pouco e tente de novo.";
/** 2.176.0 (RE-T36): as outras da família (o PADROES.md, «Vazio, espera e erro com as mesmas frases»). */
export const NAO_DEU = "Não deu certo. Tente de novo.";
const SESSAO = "A sessão do Home Assistant expirou. Recarregue a página.";
const APP_FORA = "O ResolvIA não respondeu. Espere um pouco e tente de novo.";
/** Uma resposta por HTTP sem a frase do servidor: quem respondeu está no caminho. A sessão que acabou (401, 403 ou a página
 *  de entrar no lugar dos dados), o arquivo que não passa (413) ou o app parado. */
export function semFrase(res) {
  const [texto, code] = res.ok || [401, 403].includes(res.status) ? [SESSAO, "sessao"] : res.status === 413 ? ["O arquivo é grande demais. Escolha um menor.", "too_big"] : [APP_FORA, "app_fora"];
  return Object.assign(new Error(texto), { code });
}
/** O pedido não chegou (o TypeError é o do navegador: «Failed to fetch» nunca vai para a tela). */
export const semConexao = (err) => err instanceof TypeError || ["disconnected", "ha_fora"].includes(err && err.code);
/** 2.184.0: o pedido não chegou, ou a resposta não veio (a fila do fila.js guarda para depois). */
export const deRede = (err) => semConexao(err) || (err && err.code) === "timeout";
/** 2.184.0: o número de um pedido: mandado de novo, o servidor sabe que é o mesmo (lib/uma-vez.js). */
export const numero = () => [...globalThis.crypto.getRandomValues(new Uint8Array(10))].map((b) => b.toString(16).padStart(2, "0")).join("");
/** O que dizer a quem pediu: sem conexão, a frase da família; senão, o que o servidor respondeu. O erro do navegador (tem um
 *  nome só dele: «NotReadableError») e o sem mensagem viram a frase, e a mensagem vai para o registro do navegador. */
export function porque(err, frase = NAO_DEU) {
  if (semConexao(err)) return SEM_CONEXAO;
  if (err && err.message && (!err.name || err.name === "Error")) return err.message;
  console.warn(err);
  return frase;
}
/** 2.176.0: as respostas que já dizem tudo (o que houve e o que fazer): vão para a tela como vieram. */
const INTEIRAS = ["timeout", "unauthorized", "unavailable", "no_copy", "nao_abriu", "sessao", "app_fora"];
/** O que não foi e o porquê: «Os pontos não foram. Sem conexão…»; sem um porquê, «Os pontos não foram. Tente de novo.» */
export function comPorque(antes, err) {
  const frase = porque(err);
  return `${antes} ${frase === NAO_DEU ? "Tente de novo." : frase}`;
}
/** O aviso do que não foi: «Não consegui importar.» e o porquê; ou só a frase, quando ela já diz tudo (sem conexão, quem
 *  administra). */
export const naoDeu = (antes, err) => (semConexao(err) || INTEIRAS.includes(err && err.code) ? porque(err) : comPorque(antes, err));
/** No meio de um salvar (salvar.js), o que não foi (oque: «os pontos») entra na conta dele, que diz tudo junto; fora de um,
 *  o aviso de baixo diz na hora (texto). */
export function naoSalvou(host, err, oque = "", texto = "") {
  if (host._salvando) host._salvando.faltou.push({ oque, porque: porque(err), rede: deRede(err) });
  else host._showToast(texto || porque(err));
}

// ---------- lists ----------

export function listMeta(hass, entityId) {
  const st = hass.states[entityId];
  const friendly = (st && st.attributes && st.attributes.friendly_name) || entityId.split(".")[1].replace(/_/g, " ");
  const ent = hass.entities && hass.entities[entityId];
  const dev = ent && ent.device_id && hass.devices ? hass.devices[ent.device_id] : undefined;
  const devName = dev ? dev.name_by_user || dev.name : undefined;
  let name = friendly;
  let group = devName || null;
  if (devName && friendly.toLowerCase().startsWith(devName.toLowerCase() + " ")) {
    name = friendly.slice(devName.length + 1);
  }
  name = name.charAt(0).toUpperCase() + name.slice(1);
  return { name, group };
}

const ICON_RULES = [
  [/shopping|compra|mercado|supermerc|feira/, "shopping-cart"],
  [/problem|erro|alerta|falha/, "triangle-alert"],
  [/update|atualiza/, "download"],
  [/hacs|addon|add-on|integra/, "package"],
  [/casa|home|lar\b/, "house"],
  [/conserto|manuten|reparo|obra/, "wrench"],
  [/trabalho|work|job|cliente/, "briefcase"],
  [/estudo|curso|faculdade|escola/, "graduation-cap"],
  [/leitura|livro|book/, "book-open"],
  [/viagem|trip|travel|ferias|férias/, "plane"],
  [/remedio|remédio|saude|saúde|farmacia/, "pill"],
  [/treino|academia|gym|exerc/, "dumbbell"],
  [/presente|gift|aniversar/, "gift"],
  [/ideia|idea/, "lightbulb"],
  [/receita|comida|jantar|almoço|almoco/, "utensils"],
  [/jardim|planta|horta/, "flower-2"],
  [/carro|auto/, "car"],
  [/\bpets?\b|cachorro|dog\b/, "dog"],
  [/gato|cat\b/, "cat"],
  [/filme|serie|série|tv/, "tv"],
  [/jogo|game/, "gamepad-2"],
  [/conta|financ|dinheiro|pagar/, "wallet"],
];

export function guessIcon(text) {
  const t = fold(text);
  for (const [re, icon] of ICON_RULES) if (re.test(t)) return icon;
  return "list-checks";
}

export const LIST_ICONS = [
  "list-checks", "shopping-cart", "house", "wrench", "package", "download",
  "triangle-alert", "briefcase", "graduation-cap", "book-open", "lightbulb", "star",
  "heart", "gift", "plane", "pill", "dumbbell", "utensils", "flower-2", "car",
  "dog", "cat", "tv", "gamepad-2", "headphones", "wallet", "baby", "cpu",
  "monitor", "sparkles", "flame", "zap",
];
// o nome de cada ícone, para quem lê a tela e para o campo fechado («Ícone · Lista»), em português
export const ICON_NOMES = {
  "list-checks": "Lista", "shopping-cart": "Carrinho", house: "Casa", wrench: "Ferramenta", package: "Pacote", download: "Baixar",
  "triangle-alert": "Alerta", briefcase: "Trabalho", "graduation-cap": "Estudos", "book-open": "Livro", lightbulb: "Ideia", star: "Estrela",
  heart: "Coração", gift: "Presente", plane: "Viagem", pill: "Remédio", dumbbell: "Academia", utensils: "Cozinha", "flower-2": "Flor", car: "Carro",
  dog: "Cachorro", cat: "Gato", tv: "Televisão", "gamepad-2": "Jogos", headphones: "Música", wallet: "Carteira", baby: "Bebê", cpu: "Tecnologia",
  monitor: "Computador", sparkles: "Brilho", flame: "Fogo", zap: "Energia",
};

// ---------- dates ----------

const WEEKDAYS = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];
const MONTHS = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];

const pad = (n) => String(n).padStart(2, "0");
export const ymd = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const hm = (d) => `${pad(d.getHours())}:${pad(d.getMinutes())}`;

export function fromYmd(s) {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
}

export function addDays(date, n) {
  const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  d.setDate(d.getDate() + n);
  return d;
}

/** Normalize an item's `due` (date or ISO datetime) into local parts. */
export function parseDue(due) {
  if (!due) return null;
  if (/^\d{4}-\d{2}-\d{2}$/.test(due)) {
    const d = fromYmd(due);
    return { date: due, time: null, at: new Date(d.getFullYear(), d.getMonth(), d.getDate(), 23, 59, 59) };
  }
  const at = new Date(due);
  if (isNaN(at)) return null;
  return { date: ymd(at), time: hm(at), at };
}

export function dayDiff(dateStr, now = new Date()) {
  const a = fromYmd(dateStr);
  const b = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((a - b) / 86400000);
}

export function shortDate(dateStr, now = new Date()) {
  const d = fromYmd(dateStr);
  const base = `${d.getDate()} ${MONTHS[d.getMonth()]}`;
  return d.getFullYear() === now.getFullYear() ? base : `${base} ${d.getFullYear()}`;
}

/** Human label + tone for a due value. */
export function dueInfo(due, now = new Date()) {
  const p = parseDue(due);
  if (!p) return null;
  const diff = dayDiff(p.date, now);
  const overdue = p.at < now;
  let text;
  if (diff === 0) text = "Hoje";
  else if (diff === 1) text = "Amanhã";
  else if (diff === -1) text = "Ontem";
  else if (diff > 1 && diff < 7) text = WEEKDAYS[fromYmd(p.date).getDay()];
  else text = shortDate(p.date, now);
  if (p.time) text += `, ${p.time}`;
  // 2.158.0: o prazo num feriado nacional diz qual
  const holiday = feriado(p.date);
  if (holiday) text += ` · ${holiday}`;
  const tone = overdue ? "late" : diff === 0 ? "today" : diff <= 2 ? "soon" : "later";
  return { ...p, diff, overdue, text, tone, holiday };
}

export function quickDates(now = new Date()) {
  const dow = now.getDay();
  const toSat = (6 - dow + 7) % 7 || 7;
  const toMon = (1 - dow + 7) % 7 || 7;
  const picks = [
    { label: "Hoje", date: ymd(now) },
    { label: "Amanhã", date: ymd(addDays(now, 1)) },
  ];
  if (toSat > 1) picks.push({ label: "Sábado", date: ymd(addDays(now, toSat)) });
  if (toMon > 1) picks.push({ label: "Próx. semana", date: ymd(addDays(now, toMon)) });
  return picks;
}

/**
 * The times of a box of choice, from half to half an hour ("00:00" … "23:30"), 24 hours, without AM/PM (the window
 * of the phone shows it). `cur`, a time out of that step (07:15, from before), goes in its place.
 */
export function timeSlots(cur = null) {
  const out = Array.from({ length: 48 }, (_, k) => `${String(k >> 1).padStart(2, "0")}:${k % 2 ? "30" : "00"}`);
  if (/^([01]\d|2[0-3]):[0-5]\d$/.test(cur || "") && !out.includes(cur)) {
    out.push(cur);
    out.sort();
  }
  return out;
}

export function greeting(name, now = new Date()) {
  const h = now.getHours();
  const hello = h >= 5 && h < 12 ? "Bom dia" : h >= 12 && h < 18 ? "Boa tarde" : "Boa noite";
  const first = (name || "").trim().split(/\s+/)[0];
  return first ? `${hello}, ${first}` : hello;
}

// ---------- links ----------

const URL_RE = /\bhttps?:\/\/[^\s<>"'`]+/gi;

export function prettyUrl(url) {
  let u;
  try {
    u = new URL(url);
  } catch (e) {
    return { label: url, icon: "link" };
  }
  const host = u.hostname.replace(/^www\./, "");
  const parts = u.pathname.split("/").filter(Boolean);
  if (host === "github.com" && parts.length >= 2) {
    return { label: `${parts[0]}/${parts[1]}`, icon: "git-fork" };
  }
  let last = parts.length ? parts[parts.length - 1] : "";
  try {
    last = decodeURIComponent(last);
  } catch (e) {
    /* keep raw */
  }
  last = last.replace(/\.(html?|php|aspx?)$/i, "").replace(/[-_+]+/g, " ").trim();
  if (last && last.length > 2 && !/^\d+$/.test(last)) {
    return { label: `${host} › ${last}`, icon: "link" };
  }
  return { label: host, icon: "link" };
}

/** Split text into plain and link segments. */
export function splitLinks(text) {
  const out = [];
  let last = 0;
  const s = text || "";
  for (const m of s.matchAll(URL_RE)) {
    let url = m[0];
    const trail = url.match(/[.,;:!?)\]}]+$/);
    if (trail) url = url.slice(0, -trail[0].length);
    if (m.index > last) out.push({ text: s.slice(last, m.index) });
    out.push({ url, ...prettyUrl(url) });
    last = m.index + url.length;
  }
  if (last < s.length) out.push({ text: s.slice(last) });
  return out;
}

// ---------- import (no AI) ----------

// a list number ("1.", "2)", "3-") goes; a quantity or a range ("1.5 kg", "2-3 tomates") stays
const BULLET = /^(\s*([-*•·▪◦‣–—>]|\d{1,3}[.)-](?!\d)|\[[ xX✓✔]?\]|[☐☑✅✔️🔲🔳⬜]))+\s*/u;
// WhatsApp exports: "[18/10/26, 20:15] Fulano: texto" or "18/10/2026 20:15 - Fulano: texto"
const CHAT_PREFIX = /^\[?\d{1,2}[/.]\d{1,2}(?:[/.]\d{2,4})?,?\s+\d{1,2}:\d{2}(?::\d{2})?\]?\s*(?:-\s*)?[^:]{1,40}:\s*/;

/** Split a pasted message into items without AI. */
export function parseListText(text) {
  let lines = (text || "")
    .split(/\r?\n/)
    .map((l) => l.replace(CHAT_PREFIX, "").trim())
    .filter(Boolean);
  if (lines.length === 1 && /[,;]|\se\s/i.test(lines[0])) {
    const one = lines[0].replace(/^[^:,;]{0,40}:\s*/, ""); // "compra: leite, ovos e pão"
    lines = one.split(/\s*[,;]\s*|\s+e\s+/i);
  }
  const seen = new Set();
  const out = [];
  for (let l of lines) {
    if (/^\s*(?:[-*•]\s*)?(?:\[[xX✓✔]\]|[☑✅✔])/u.test(l)) continue; // already done
    l = l.replace(BULLET, "").replace(/[.;,]+$/, "").trim();
    if (!l || l.length < 2 || /^~.*~$/.test(l)) continue; // skip empty and ~struck~ lines
    l = l.charAt(0).toUpperCase() + l.slice(1);
    const k = l.toLowerCase();
    if (seen.has(k)) continue;
    seen.add(k);
    out.push(l.slice(0, 255));
  }
  return out;
}

/** Shrink a photo before upload (keeps text readable, saves bandwidth). */
export async function prepareImage(file, max = 1800) {
  const toBase64 = (blob) =>
    new Promise((resolve, reject) => {
      const r = new FileReader();
      r.onload = () => resolve(String(r.result).split(",")[1] || "");
      r.onerror = () => reject(r.error);
      r.readAsDataURL(blob);
    });
  try {
    const bmp = await createImageBitmap(file, { imageOrientation: "from-image" });
    const scale = Math.min(1, max / Math.max(bmp.width, bmp.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bmp.width * scale);
    canvas.height = Math.round(bmp.height * scale);
    canvas.getContext("2d").drawImage(bmp, 0, 0, canvas.width, canvas.height);
    if (bmp.close) bmp.close();
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.86));
    return { mime: "image/jpeg", data: await toBase64(blob), url: URL.createObjectURL(blob) };
  } catch (e) {
    return { mime: file.type || "image/jpeg", data: await toBase64(file), url: URL.createObjectURL(file) };
  }
}

/**
 * 2.153.0 (o mesmo da CronologIA 1.183.0): a altura de dentro da janela de outro app num quadro da mesma origem: a última
 * .sheet (ou .janela-vazia) à vista, no Shadow DOM do app; se ela rola, o scrollHeight; senão, o fim do último filho mais o
 * padding e a borda de baixo. 0 sem como medir (outra origem, nada desenhado).
 */
export function alturaDentro(quadro) {
  let doc = null;
  try {
    doc = quadro && quadro.contentDocument;
  } catch (e) {
    /* outra origem */
  }
  if (!doc || !doc.body) return 0;
  const host = [...doc.body.children].find((x) => x.shadowRoot);
  const folhas = [...(host ? host.shadowRoot : doc).querySelectorAll(".sheet, .janela-vazia")].filter((x) => x.getClientRects().length);
  const s = folhas[folhas.length - 1];
  if (!s) return 0;
  if (s.scrollHeight > s.clientHeight + 1) return s.scrollHeight;
  const r = s.getBoundingClientRect();
  const cs = getComputedStyle(s);
  let fundo = r.top;
  for (const k of s.children) {
    const b = k.getBoundingClientRect();
    if (b.height) fundo = Math.max(fundo, b.bottom);
  }
  return Math.ceil(fundo - r.top + (parseFloat(cs.paddingBottom) || 0) + (parseFloat(cs.borderBottomWidth) || 0));
}

// ---------- as escolhas em colunas (o CSS)
/**
 * 2.175.0 (RE-T21; o dono: "botões devem ocupar a largura inteira da tela"): as escolhas de `sel` em n colunas, sem vão no fim.
 * As que sobram na última linha dividem a linha toda, e a que sobra sozinha fica com ela, como o .sc-duas do semcorte.js. As
 * trilhas são o número que se divide certo por todas as sobras: 2 para duas colunas, 6 para três, 12 para quatro e 60 para
 * cinco e para seis.
 */
export function emColunas(sel, n) {
  const trilhas = { 1: 1, 2: 2, 3: 6, 4: 12, 5: 60, 6: 60 }[n];
  const regras = [`${sel} { grid-template-columns: repeat(${trilhas}, minmax(0, 1fr)); }`, `${sel} > .pick { grid-column: span ${trilhas / n}; }`];
  for (let k = n - 1; k > 0; k--) {
    const sobram = Array.from({ length: k }, (_, j) => `${sel} > .pick:nth-child(${n}n + ${j + 1}):nth-last-child(${k - j})`);
    regras.push(`${sobram.join(", ")} { grid-column: span ${trilhas / k}; }`);
  }
  return regras.join(" ");
}
/** A partir de que largura do campo (em px) cabe cada número de colunas: [largura, colunas]. */
const faixas = (sel, de) =>
  de.map(([px, n], i) => `@container escolhas (min-width: ${px}px)${de[i + 1] ? ` and (max-width: ${de[i + 1][0] - 0.02}px)` : ""} { ${emColunas(sel, n)} }`).join("\n");
/** 152 px por escolha (106 nos pontos), com 8 px entre elas. Com menos de 312 px, uma embaixo da outra. */
export const ESCOLHAS_CSS = [
  faixas(".chip-row.grid:not(.rep-modos, .pts-row)", [[312, 2], [472, 3], [632, 4], [792, 5], [952, 6]]),
  faixas(".chip-row.grid.pts-row", [[0, 2], [333, 3], [446, 4]]),
].join("\n");
