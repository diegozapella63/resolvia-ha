// Um celular para os testes (não é um teste: o corredor só pega *.test.mjs). O <resolvia-panel> não abre no Node sem levar a
// tela inteira para a conta da cobertura: os métodos dele saem do código, pelo nome, e ficam por cima dos mixins de verdade
// (o salvar, os pontos, os cômodos, quem faz e os anexos), como na tela.
import { Host } from "./_lit.mjs";
import { html, nothing, repeat, live } from "../frontend/vendor/lit-all.min.js";
import { readFileSync } from "node:fs";
import * as util from "../frontend/src/util.js";
import * as repete from "../resolvia/rootfs/app/lib/repete.js";
import { PointsMixin, stripMark, markOf } from "../frontend/src/points.js";
import { RoomsMixin } from "../frontend/src/rooms.js";
import { ExternalMixin } from "../frontend/src/external.js";
import { PhotosMixin } from "../frontend/src/photos.js";
import { SalvarMixin } from "../frontend/src/salvar.js";
import { FilaMixin } from "../frontend/src/fila.js";
import { LembrarMixin } from "../frontend/src/lembrar.js";
import { PassosMixin, passosOk } from "../frontend/src/passos.js";
import { SuggestMixin, DUE_GROUPS } from "../frontend/src/suggest.js";
import { BuscaMixin, altoFechado, temTudo } from "../frontend/src/busca.js";
import { achaData, fundoMarcado, rolaFundo } from "../frontend/src/data-no-nome.js";

const src = readFileSync(new URL("../frontend/src/resolvia-panel.js", import.meta.url), "utf8").replace(/\r\n/g, "\n");

/** O código de um método do painel. */
export function doPainel(nome) {
  const m = new RegExp(String.raw`\n(  (?:async )?${nome}\((?:[^\n]*\{\n[\s\S]*?\n  \}|[^\n]*\}))\n`).exec(src);
  if (!m) throw new Error(`o painel não tem mais o ${nome}`);
  return m[1];
}

const METODOS = `_list _setForm _openAdd _openEdit _listaPraNovo _ultimaLista _setRule _ruleFor _ruleSpec _repForm _repKey _repSpec _setItems _patchItem
  _corMenosUsada _computeLists _loadPrefs _saveListPrefs _saveAppPrefs _bulkRows _bulkLocked _bkey _endBulk _endSelect _toggle _voltaTexto _todoIds _visible
  _repeatOn _dueOn _ownersOn _app _importListOf _importTargets _apagaveis _fetchItems _guardaPrazo _dataDoNome _fraseDe`.split(/\s+/);
/** O que o painel guarda fora dos métodos e eles usam, tirado do código como eles. */
const SOLTAS = "REPEAT_PICKS REPEAT_MODOS SEMANA_LETRA CAMPO_ERA DEFAULT_TIME quickIc"
  .split(" ")
  .map((nome) => (new RegExp(String.raw`\nconst ${nome} = (?:[^\n]*;|[[{]\n[\s\S]*?\n[\]}];)`).exec(src) || [""])[0])
  .join("");
// 2.175.0: as telas (o Catálogo, Tarefas e uma lista), para o teste que as desenha
const TELAS = `_renderList _renderListCard _listCardLabel _renderItem _renderText _highlight _voltaDe _listGroupNow _listGroupOps _renderListAgrupar _listGroups
  _renderListGroups _selOn _startSelect _toggleSel _selEntry _renderMoveSheet _renderSearch _searchLists _searchWhoNow _searchPeople _searchGroupNow _renderSearchWho
  _renderSearchGroup _searchToggle _filtrosVal _byDue _byRoom _dueRows _bselOn _startBulk _toggleBulk _dobrarTudo _renderNewList _canNewList _newList _addHere _addLista
  _addNome _addRotulo _renderSelHead _renderSelApagar _renderSelAlterar _renderLists _byPending _listasAgruparOps _listasAgruparNow _renderListasAgrupar`.split(/\s+/);
const CHAVES = Object.fromEntries([...src.matchAll(/^const ([A-Z_]+_KEY) = "([^"]+)";/gm)].map((m) => [m[1], m[2]]));

/** O que o painel dá aos métodos dele, com o registro do que a pessoa viu. */
class Base extends Host {
  constructor() {
    super(null);
    Object.assign(this, { _form: null, _items: new Map(), _prefs: { lists: {}, app: {} }, _rules: [], _rulesOk: true, _recent: new Map() });
    Object.assign(this, { pedidos: [], recusa: null, tela: "", janela: [], updateComplete: Promise.resolve(), renderRoot: { querySelector: () => null } });
  }
  /** recusa(tipo, dados): um Error (o pedido não vai) ou "perdeu" (vai, e a resposta se perde no caminho). */
  set hass(h) {
    const passa = async (tipo, dados, vai) => {
      this.pedidos.push([tipo, dados]);
      const r = this.recusa && this.recusa(tipo, dados);
      if (r instanceof Error) throw r;
      const v = await vai();
      if (r === "perdeu") throw Object.assign(new Error(util.SEM_RESPOSTA), { code: "timeout" });
      return v;
    };
    this._hass = h && {
      ...h,
      callWS: (m) => passa(m.type, m, () => h.callWS(m)),
      callService: (dominio, s, dados, alvo, ...mais) => passa(s, dados, () => h.callService(dominio, s, dados, alvo, ...mais)),
    };
  }
  get hass() {
    return this._hass;
  }
  get _L() {
    return this._computeLists();
  }
  _view() {
    return { name: "list", id: this.tela };
  }
  _inHA() {
    return false;
  }
  _closeSheet() {
    this._sheet = null;
    this._form = null;
  }
  _recusar(campo) {
    this.recusado = campo;
  }
  _prefsFim() {}
  _selExit() {}
  _releaseImages() {}
  // a janela aberta por outro app (janela.js): o que ela ouviria
  _janelaSalva() {
    this.janela.push("salvando");
  }
  _janelaSalvou(ok, nome) {
    this.janela.push(ok ? `salvo: ${nome}` : "não foi");
    return false;
  }
  _janelaAdicionou(nome) {
    this.janela.push(`adicionado: ${nome}`);
  }
  /** O aviso de dentro da janela, como a pessoa lê. */
  get aviso() {
    return this._form ? this._form.erro || this._form.aviso || "" : null;
  }
  /** O item de uma lista, pelo nome (o que ainda não foi feito). */
  item(lista, nome) {
    return (this._items.get(lista) || []).find((i) => i.summary === nome && i.status !== "completed") || null;
  }
  edita(lista, nome) {
    this._openEdit(this._list(lista), this.item(lista, nome));
  }
}

export function painel(store = new Map(), { telas = [] } = {}) {
  const fora = {
    ...CHAVES,
    html,
    nothing,
    repeat,
    live,
    DUE_GROUPS,
    altoFechado,
    temTudo,
    achaData,
    fundoMarcado,
    rolaFundo,
    icon: (nome) => html`<svg data-i=${nome}></svg>`,
    ...util,
    ...repete,
    stripMark,
    markOf,
    passosOk,
    LAST_LIST_KEY: "ultima",
    LOCAL_PREFS_KEY: "prefs",
    store: { get: (k, d) => (store.has(k) ? store.get(k) : d), set: (k, v) => store.set(k, v) },
  };
  const Mixins = FilaMixin(SalvarMixin(LembrarMixin(PassosMixin(PhotosMixin(ExternalMixin(RoomsMixin(PointsMixin(SuggestMixin(BuscaMixin(Base))))))))));
  const Classe = new Function("Mixins", ...Object.keys(fora), `${SOLTAS}\nreturn class extends Mixins {\n${[...METODOS, ...telas].map(doPainel).join("\n\n")}\n};`)(Mixins, ...Object.values(fora));
  return new Classe();
}

/**
 * O painel com as telas e as listas dadas ({id: {nome, itens, faz, ...attributes}}), sem servidor: o que ele desenha se lê com o
 * render e o text do _lit.mjs. prefs e app: o que a casa escolheu.
 */
export function telaDe(listas, { prefs = {}, app = {}, user = { name: "Ana", is_admin: true }, mais = [] } = {}) {
  const p = painel(new Map(), { telas: [...TELAS, ...mais] });
  const states = Object.fromEntries(Object.entries(listas).map(([id, l]) => [id, { entity_id: id, state: l.fora ? "unavailable" : String((l.itens || []).filter((i) => i.status !== "completed").length), attributes: { friendly_name: l.nome, supported_features: l.faz ?? 127 } }]));
  p.hass = { states, user, connected: true, resolvia: {}, callWS: async () => ({}), callService: async () => ({}) };
  p._prefs = { lists: prefs, app };
  for (const [id, l] of Object.entries(listas)) if (l.itens) p._items.set(id, l.itens.map((i, k) => ({ uid: `${id}-${k}`, status: "needs_action", ...i })));
  Object.assign(p, { _doneOpen: {}, _query: "", _searchShut: new Set(), _path: "", _sel: null, _bsel: null, idas: [], _go: (x) => p.idas.push(x) });
  Object.assign(p, { _renderPageHead: (nome) => html`<h1>${nome}</h1>`, _renderBrandRow: () => nothing, _buscaCampo: (k, ph, nada, lado) => html`<div class="busca">${ph}${lado}</div>` });
  return p;
}

const abertos = [];

/** Um celular ligado ao servidor de verdade (pelo app-hass.js), com as listas pedidas à vista. */
export async function celular(url, listas) {
  globalThis.location = new URL(`${url}/`);
  const { createAppHass } = await import("../frontend/src/app-hass.js");
  const c = painel();
  const cada = globalThis.setInterval;
  globalThis.setInterval = (...a) => cada(...a).unref(); // o relógio do tema não segura o fim do teste
  try {
    const h = await createAppHass((x) => (c.hass = x));
    c.hass = h;
    abertos.push(h.connection);
    for (const id of listas) await h.connection.subscribeMessage((m) => c._setItems(id, (m && m.items) || []), { type: "todo/item/subscribe", entity_id: id });
    await h.connection.subscribeMessage((ev) => (c._rules = (ev && ev.rules) || []), { type: "resolvia/recurring/subscribe" });
  } finally {
    globalThis.setInterval = cada;
  }
  c.leTudo = async () => {
    await c._loadPrefs();
    await c._relerDados();
  };
  await c.leTudo();
  return c;
}

/** Os celulares dos testes desligam (senão tentariam a conexão para sempre). */
export function desliga() {
  for (const con of abertos.splice(0)) {
    con._connect = () => {};
    clearTimeout(con._volta);
    clearTimeout(con._haT);
    con.ws.onclose = null;
    con.ws.close();
  }
}
