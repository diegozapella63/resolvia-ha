import { openTab, openRoom, watchHaPath, haLink } from "./deeplink.js";
import { paintFieldVals } from "./campovalor.js";
import { aboutPage, aboutStyles } from "./about.js";
import {
  LitElement,
  html,
  nothing,
  repeat,
  live,
  unsafeSVG,
} from "../vendor/lit-all.min.js";
import { ICONS } from "./icons.js";
import { MemoriaIaMixin, memoriaIaStyles } from "./memoria-ia.js";
import { BUSCA_NADA, BuscaMixin, altoFechado, buscaStyles, deNovo, naoVeio, temTudo } from "./busca.js";
import { GuardaMixin, guardaStyles } from "./guarda.js";
import { DadosAvisoMixin, dadosAvisoStyles } from "./dados-aviso.js"; // os dados que não abriram ou não estão sendo guardados
import { comecoStyles } from "./comeco.js"; // o «Vamos começar» da casa nova
import { JanelaMixin } from "./janela.js"; // 2.126.0: a janela de cadastro sozinha, no Adicionar do CorrerIA
import { CronoMixin, cronoStyles } from "./crono.js"; // 2.153.0: o Editar da CronologIA, num quadro
import { FilaMixin } from "./fila.js"; // 2.184.0: o que foi anotado ou marcado sem conexão vai quando ela voltar
import { SalvarMixin } from "./salvar.js"; // 2.175.0: o adicionar, o salvar, o mover e o apagar, e as janelas que esperam o sim do servidor
import { ensureFonts } from "./fonts.js";
import { appIcon } from "./appicon.js";
import { campoRecusado } from "./teclado.js"; // 2.123.0: o campo obrigatório recusado (o foco só no computador)
// 2.119.0: a repetição fixa (toda segunda, todo dia 5): as mesmas regras do servidor
import { seguinte, primeira, rotulo, DIAS_SEMANA, MESES, voltaDepois, diasEntre, diasDoMes, mesDaPrimeira } from "../../resolvia/rootfs/app/lib/repete.js";
import "./teclas.js"; // 2.110.0: o Tab e as setas no computador (o mesmo arquivo em todos os apps)
import "./abanova.js"; // a tela numa aba nova pelo botão do meio (o mesmo arquivo em todos os apps)
import "./dobrartudo.js"; // 2.112.0: Abrir tudo e Fechar tudo (o mesmo arquivo em todos os apps)
import "./sempular.js"; // 2.168.0: o título do cartão que fecha fica no lugar (o mesmo arquivo no MemorIA e no EconomIA)
import "./semcorte.js"; // 2.147.0: o texto dos botões nunca é cortado (o mesmo arquivo em todos os apps)
import { baixarNoTopo, nomeDoDia } from "./relatorio.js"; // 2.124.0: o relatório numa tela do app (o <rel-corpo>)
import { swipeStart, swipeEnd, slideIn } from "./swipe.js";
import { styles } from "./styles.js";
import { usagePanel, usageStyles, aiLabel } from "./usage-panel.js";
import { USO_NOMES } from "./uso-nomes.js"; // o nome de cada tipo no Uso da IA
import { renderEquipPicker, equipPickerStyles } from "./equip-picker.js";
import { themePicker, colorPicker, lookStyles, colorOfDay } from "./look.js";
import { unsafeCSS } from "../vendor/lit-all.min.js";
import { DataMixin } from "./datapanel.js";
import { PointsMixin, stripMark, POINT_PICKS } from "./points.js";
import { SuggestMixin, DUE_GROUPS } from "./suggest.js";
import { RoomsMixin } from "./rooms.js";
import { ChatMixin } from "./chat-panel.js";
import { ExternalMixin } from "./external.js";
import { LembrarMixin } from "./lembrar.js";
import { PassosMixin, passosOk } from "./passos.js";
import { PhotosMixin } from "./photos.js";
import { ChartsMixin, chartStyles } from "./charts.js";
import { CorreriaMixin } from "./correria.js";
import { chatStyles, chatFiles, chatAberto, chatFresh } from "./chat.js";
import { renderCalendar, calendarStyles, monthOf } from "./calendar.js";
import { achaData, fundoMarcado, rolaFundo, estilosMarca } from "./data-no-nome.js";
import { Recorder, micError, VOICE_RATE, VOICE_MAX_S } from "./voice.js";
import {
  F,
  has,
  PALETTE,
  colorById,
  autoColor,
  colorVars,
  hexToRgba,
  fold,
  plural,
  listasGrupos,
  gruposDeQuem,
  clip,
  listMeta,
  guessIcon,
  LIST_ICONS, ICON_NOMES,
  NO_COLOR,
  parseDue,
  dueInfo,
  quickDates,
  shortDate,
  timeSlots,
  greeting,
  splitLinks,
  ymd,
  parseListText,
  prepareImage,
  soNumero,
  keyOf,
  isDone,
  haOrdem,
  naoSalvou,
  naoDeu,
  porque,
  semFrase,
  marcas,
  semConexao,
  deRede,
  SEM_CONEXAO,
} from "./util.js";

// from resolvia/config.yaml, put here by the build (frontend/build.mjs); the only place the version is written
// eslint-disable-next-line no-undef
// 2.113.0: as telas que o painel do Home Assistant pode abrir pelo resto do endereço (/app/<slug>/<caminho>)
const HA_TELAS = /^\/(minhas-listas|buscar|mais|listas|graficos|relatorio|sobre|config(\/(integracoes|dados|aparencia|opcoes))?|lista\/todo\.[^/]+)$/;
const VERSION = typeof __APP_VERSION__ === "string" ? __APP_VERSION__ : "dev";
const THEME_KEY = "resolvia.theme";
const LOCAL_PREFS_KEY = "resolvia.prefs";
const LAST_LIST_KEY = "resolvia.lastList";
// 2.149.0 (o dono: "no relatório do resolvia criar opção para mostrar itens, desmarcado por padrão, igual outros padrões
// dos apps"): o Mostrar itens do Relatório, no aparelho (como o do InventarIA), desligado de início
const REP_ITENS_KEY = "resolvia.relatorioItens";

const icon = (name, cls = "") =>
  html`<svg class="i ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${unsafeSVG(ICONS[name] || ICONS["list-checks"])}</svg>`;

// 2.65.0 (padrão da família): o título de cada tela com o ícone (o da aba de baixo ou o da linha do Mais), como as seções
const PAGE_IC = { Agora: "clock", Tarefas: "square-check-big", Catálogo: "list-todo", Mais: "ellipsis", Listas: "list-checks", "Gráficos": "chart-column", "Configurações": "settings-2", Sobre: "info", "Relatório": "clipboard-list" };
const store = {
  get(key, fallback) {
    try {
      const v = localStorage.getItem(key);
      return v == null ? fallback : JSON.parse(v);
    } catch (e) {
      return fallback;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      /* private mode etc. */
    }
  },
};

/* 2.151.0 (o dono: "em telas maiores essas telas de adicionar de todos os apps poderiam ter largura pelo menos o dobro
   maior, até para ter mais espaço para os botões, isso vale para TODOS os APPS"): as janelas de adicionar e de editar
   (.sheet.larga, até 1280 px a partir de 1000 px); as confirmações, as listas curtas e a Conversa ficam como estão */
export const JANELAS_LARGAS = new Set(["item", "customize", "bulk", "lista", "import", "crono"]);
const REPEAT_PICKS = [
  { days: 1, label: "Todo dia" },
  { days: 2, label: "2 dias" },
  { days: 3, label: "3 dias" },
  { days: 7, label: "1 semana" },
  { days: 14, label: "2 semanas" },
  { days: 30, label: "1 mês" },
];
// 2.119.0 (o dono: "repetição fixa no calendário, como «toda segunda» ou «todo dia 5»… para conta a pagar ou lixo
// reciclável"): os jeitos de repetir um item
const REPEAT_MODOS = [
  { id: "nao", label: "Não", ic: "x" },
  { id: "depois", label: "Depois de concluir", ic: "repeat" },
  { id: "semana", label: "Dias da semana", ic: "calendar-days" },
  { id: "mes", label: "Todo mês", ic: "calendar" }, // 2.177.0: o nome do CronologIA
  { id: "ano", label: "Todo ano", ic: "calendar-clock" }, // 2.183.0: o IPTU, o seguro
  { id: "meses", label: "De meses em meses", ic: "clock-fading" }, // 2.183.0: o filtro, a vacina
];
const SEMANA_LETRA = ["D", "S", "T", "Q", "Q", "S", "S"];
/** O que o número em vermelho do Agora diz a quem ouve a tela. */
const precisam = (n) => `${plural(n, "item precisa", "itens precisam")} de atenção`;
// 2.65.0 (padrão da família): toda escolha com texto tem o ícone: Hoje, Amanhã, os dias da semana, Próx. semana, Ontem
/** Where the closed sections of this device are kept, and the name of each one: its id, its card or its title. */
const FOLD_KEY = "resolvia-fechadas";
const LADO_CURTO = "resolvia-lado-curto"; // 2.178.0: a barra lateral recolhida, em cada aparelho
export const foldKeyOf = (card) => {
  if (!card) return "";
  const h2 = card.querySelector(":scope > .mais-head h2");
  return card.id || (card.dataset && card.dataset.card) || (h2 ? h2.textContent.trim() : "");
};

/**
 * 2.67.0: in a window, each field of choices (Trazer de mensagem ou foto, Prazo, Horário, Cômodo, Equipamento, Quem faz,
 * Pontos, Repete, Lista…) folds with a tap on its title: closed, only what is chosen shows. The device keeps the
 * closed ones (resolvia-campos), by the title (Cômodos is Cômodo).
 */
const FIELD_KEY = "resolvia-campos";
// 2.177.0 (um nome para cada coisa, como no CronologIA): o que o aparelho guardou fechado com o nome de antes continua fechado
const CAMPO_ERA = { Nota: "Observaçõe", Repetir: "Repete" };
const DETALHES_KEY = "resolvia-mais-detalhes"; // 2.183.0: Novo item › Mais detalhes aberto, no aparelho
// Buscar › Incluir: closed or open, and De quem é (the person whose lists are shown), kept on the device (2.68.0)
const INCLUIR_KEY = "resolvia-incluir-fechado";
const REP_FILTROS_KEY = "resolvia-relatorio-filtros-fechado"; // 2.177.1: o Filtros do Relatório
const AGRUPAR_KEY = "resolvia-buscar-agrupar"; // 2.85.0: Buscar › Agrupar por (lista ou comodo), kept on the device
const AGRUPAR_FECHADO_KEY = "resolvia-agrupar-fechado"; // 2.94.0: o bloco Agrupar por fechado
// 2.96.0: Agrupar por dentro de uma lista (a escolha vale para todas as listas; o bloco e os grupos fechados também ficam)
const LISTA_AGRUPAR_KEY = "resolvia-lista-agrupar";
const LISTA_AGRUPAR_FECHADO_KEY = "resolvia-lista-agrupar-fechado";
const LISTA_GRUPOS_KEY = "resolvia-lista-grupos";
// 2.115.0: Minhas listas › Agrupar por (quem, dispositivo ou nenhum), o bloco fechado e os grupos fechados, no aparelho
const LISTAS_AGRUPAR_KEY = "resolvia-listas-agrupar";
const LISTAS_AGRUPAR_FECHADO_KEY = "resolvia-listas-agrupar-fechado";
const LISTAS_GRUPOS_KEY = "resolvia-listas-grupos";
const WHO_KEY = "resolvia-busca-quem";
// 2.117.0 (o dono: "se as opções aparecem na barra lateral na tela, não faz sentido aparecer no mais, ajustar isto em todos
// os apps"): as linhas do Mais que são também uma linha da barra lateral; com ela à vista (o styles.js, 1000 px), ficam só lá
const NA_LATERAL = ["/graficos", "/relatorio"];
export const fieldKeyOf = (field) => {
  const l = field && field.querySelector(":scope > .flabel");
  return l ? l.textContent.trim().replace(/\s*\(.*\)$/, "").replace(/s$/, "") : "";
};

/** The icon of a confirmation (its title and its button), by what the button does. */
export const confirmIc = (label = "") =>
  /^Apagar/.test(label) ? "trash" : /^Restaurar/.test(label) ? "archive-restore" : /^Importar/.test(label) ? "upload" : /^Limpar/.test(label) ? "brush-cleaning" : /^Desligar/.test(label) ? "toggle-right" : "circle-alert";
const quickIc = (label) => ({ Hoje: "sun", "Amanhã": "sunrise", Ontem: "undo-2" })[label] || "calendar-days";
// the screens opened from the menu Mais: the bar keeps Mais lit, and "‹ Mais" goes back to the menu
const IN_MORE = ["listas", "graficos", "relatorio", "config", "sobre"];
// Novo/Editar item › Horário: Dia todo, this one or another (2.48.0)
const DEFAULT_TIME = "08:00";

/** 2.167.0 (a skill padroes-tela, «Proibido» 4): o aviso no lugar do relatório (abrindo, sem prévia, deu erro). O
 * <rel-corpo> tem o Shadow DOM só dele, sem o CSS do app: o estilo vai junto, como no relatório que vem do servidor. */
const repAviso = (t) => `<style>p{margin:16px 0;color:var(--rv-text-2,#888)}</style><p>${t}</p>`;

class ResolviaPanel extends FilaMixin(SalvarMixin(CronoMixin(JanelaMixin(DadosAvisoMixin(LembrarMixin(PassosMixin(GuardaMixin(BuscaMixin(MemoriaIaMixin(CorreriaMixin(ChartsMixin(PhotosMixin(ExternalMixin(ChatMixin(RoomsMixin(SuggestMixin(PointsMixin(DataMixin(LitElement))))))))))))))))))) {
  static properties = {
    _ladoCurto: { state: true }, // 2.178.0: a barra lateral recolhida
    _photoView: { state: true }, // 2.81.0: a photo of a task opened big
    _fotoNao: { state: true }, // 2.177.0: why it did not open
    _busca: { state: true }, // 2.108.0: a busca rápida aberta ({chave: texto})
    _sair: { state: true }, // 2.108.0: a pergunta «Salvar as mudanças?»
    hass: { attribute: false },
    narrow: { type: Boolean },
    route: { attribute: false },
    panel: { attribute: false },
    _items: { state: true },
    _prefs: { state: true },
    _path: { state: true },
    _alertPeople: { state: true },
    _people: { state: true },
    _sheet: { state: true },
    _form: { state: true },
    _toast: { state: true },
    _query: { state: true },
    _sideQ: { state: true }, // 2.117.0: o Procurar das listas da barra lateral
    _falta: { state: true }, // 2.123.0: o campo obrigatório que o Salvar recusou vazio (a borda vermelha)
    _searchDone: { state: true },
    _searchRooms: { state: true },
    _searchEquips: { state: true },
    _searchExt: { state: true },
    _theme: { state: true },
    _doneOpen: { state: true },
    // the sections of what is off (Inativas), folded at the end of a list: which ones are open now
    // Selecionar: several items of one list at once {listId, keys: Set}, or null
    _sel: { state: true },
    // Buscar › Selecionar: pending items of any list at once {path, keys: Set of "list|item"}, or null
    _bsel: { state: true },
    _rules: { state: true },
    _cam: { state: true },
    _rooms: { state: true },
    _rulesOk: { state: true },
    _pts: { state: true },
    _aiState: { state: true },
    env: { attribute: false },
  };

  static styles = [styles, aboutStyles, unsafeCSS(usageStyles), unsafeCSS(lookStyles), unsafeCSS(equipPickerStyles), unsafeCSS(chatStyles), unsafeCSS(chartStyles), unsafeCSS(calendarStyles), unsafeCSS(estilosMarca({ cor: "var(--rv-accent-soft)", fundo: "var(--rv-bg)", canto: "var(--rv-r-ctl)" })), unsafeCSS(memoriaIaStyles), unsafeCSS(buscaStyles), unsafeCSS(guardaStyles), unsafeCSS(dadosAvisoStyles), unsafeCSS(comecoStyles), unsafeCSS(cronoStyles)];

  constructor() {
    super();
    this._busca = {};
    /** Buscar: the lists folded on this visit (open again each time Buscar is entered) */
    this._searchShut = new Set();
    // Buscar › Incluir: closed or open (kept), and De quem é ("" = everyone's lists)
    this._incluirShut = altoFechado(store.get(INCLUIR_KEY));
    this._agruparShut = altoFechado(store.get(AGRUPAR_FECHADO_KEY));
    // 2.72.0: o app abre sempre em quem está usando (null); outra escolha vale até fechar o app
    this._searchWho = null;
    store.set(WHO_KEY, null); // (a escolha guardada antes da 2.72.0 sai do aparelho)
    this._items = new Map();
    this._subs = new Map();
    this._polling = new Set();
    this._recent = new Map();
    this._prefs = { lists: {}, app: {} };
    this._prefsLoaded = false;
    this._prefsRemote = false;
    // 2.126.0: ?novo=item&janela=1 (o Adicionar do CorrerIA): só a janela de cadastro, e o histórico na memória da página
    // (antes de qualquer entrada)
    this._janelaLer();
    // a janela de cadastro espera as preferências (as listas ocultas): o fim do _loadPrefs
    this._prefsPronto = new Promise((r) => { this._prefsFim = r; });
    // 2.89.4: coming back from a page of the server (the Relatório), the app loads again: it opens where it was (the
    // place is in the history entry), not at the start
    this._path = (history.state && history.state.rvPath) || "";
    this._sheet = null;
    this._form = null;
    this._toast = null;
    this._query = "";
    this._searchDone = false;
    // Buscar also by the room and by the item of the InventarIA (when they are on)
    this._searchRooms = true;
    this._searchEquips = true;
    // ... and by who does it (Serviço externo: "eletricista")
    this._searchExt = true;
    this._theme = store.get(THEME_KEY, "auto");
    this._doneOpen = {};
    this._lastTodoStates = null;
    this._L = [];
    this._rules = [];
    this._cam = null;
    this._rulesOk = false;
    this._rulesUnsub = null;
    this._dataUnsub = null;
    this._aiState = null;
    this._aiAt = 0;
    this.env = null;
    this._onPopState = this._onPopState.bind(this);
    this._onResize = this._checkHeight.bind(this);
    this._mql = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
    this._onScheme = () => this.requestUpdate();
  }

  // ------------------------------------------------------------ lifecycle

  connectedCallback() {
    super.connectedCallback();
    this._ladoCurto = store.get(LADO_CURTO, false) === true;
    this.toggleAttribute("lado-curto", this._ladoCurto);
    ensureFonts();
    // Cor do dia: past midnight, the color of the new day (and the dates) without a reload
    this._today = new Date().toDateString();
    this._dayTimer = setInterval(() => {
      const d = new Date().toDateString();
      if (d !== this._today) {
        this._today = d;
        this.requestUpdate();
      }
    }, 60000);
    window.addEventListener("popstate", this._onPopState);
    window.addEventListener("resize", this._onResize);
    window.addEventListener("keydown", this._onKey);
    if (this._mql && this._mql.addEventListener) this._mql.addEventListener("change", this._onScheme);
    if (this.hass) this._syncSubscriptions();
  }

  /** "/" opens Buscar with the cursor in the box (like the InventarIA), unless something is being typed. */
  _onKey = (e) => {
    if (e.key !== "/" || e.ctrlKey || e.metaKey || e.altKey || this._sheet) return;
    const t = (e.composedPath && e.composedPath()[0]) || e.target;
    if (t && t.closest && t.closest("input, textarea, select, [contenteditable]")) return;
    e.preventDefault();
    // 2.179.0 (a tecla / nos 8 apps): o Procurar da tela em que a pessoa está; sem ele (e no Agora, que leva até lá), a busca de sempre
    const raiz = this.renderRoot;
    const aqui = raiz && raiz.querySelectorAll ? [...raiz.querySelectorAll(".page .search-box input, .page .busca-rapida input")].find((i) => i.offsetWidth) : null;
    if (aqui) aqui.focus();
    else this._toSearch();
  };

  /** Buscar with the cursor in the box: from the "/" key and from the box of the home. */
  _toSearch() {
    this._focusSearch = true;
    if (this._view().name === "search") this._focusSearchBox();
    else this._go("/buscar");
  }

  _focusSearchBox() {
    const inp = this.renderRoot && this.renderRoot.querySelector("input[data-q='buscar']");
    if (!inp) return;
    this._focusSearch = false;
    inp.focus({ preventScroll: true });
    try {
      inp.setSelectionRange(inp.value.length, inp.value.length);
    } catch (err) {
      /* type=search may refuse */
    }
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    if (this._stopHaPath) this._stopHaPath();
    if (this._stopTeclas) this._stopTeclas();
    this._bsel = null; // leaving the app also ends Selecionar
    this._sel = null;
    clearInterval(this._dayTimer);
    window.removeEventListener("popstate", this._onPopState);
    window.removeEventListener("resize", this._onResize);
    window.removeEventListener("keydown", this._onKey);
    if (this._mql && this._mql.removeEventListener) this._mql.removeEventListener("change", this._onScheme);
    for (const [, unsub] of this._subs) this._unsub(unsub);
    this._subs.clear();
    for (const [, t] of this._recent) clearTimeout(t);
    this._recent.clear();
    clearTimeout(this._toastTimer);
    this._stopStream();
    if (this._rulesUnsub) this._rulesUnsub.then((f) => f && f()).catch(() => {});
    this._rulesUnsub = null;
    if (this._dataUnsub) this._dataUnsub.then((f) => f && f()).catch(() => {});
    this._dataUnsub = null;
    clearTimeout(this._dadosTimer);
  }

  shouldUpdate(changed) {
    if (changed.size !== 1 || !changed.has("hass")) return true;
    const old = changed.get("hass");
    if (!old || !this.hass) return true;
    // hass changes on every state change in the house; only re-render for ours.
    if (old.themes !== this.hass.themes || old.entities !== this.hass.entities || old.devices !== this.hass.devices || old.user !== this.hass.user || old.connected !== this.hass.connected || old.ha !== this.hass.ha || old.dados !== this.hass.dados) return true;
    const ids = Object.keys(this.hass.states).filter((id) => id.startsWith("todo."));
    const oldIds = Object.keys(old.states).filter((id) => id.startsWith("todo."));
    if (ids.length !== oldIds.length) return true;
    return ids.some((id) => old.states[id] !== this.hass.states[id]);
  }

  willUpdate(changed) {
    if (changed.has("route") && this.route) {
      this._path = this.route.path || "";
    }
    // 2.79.0: leaving the screen (another tab, another list) ends Selecionar: the selection and the mode, in Buscar and in a list
    if (this._bsel && this._bsel.path !== this._path) this._bsel = null;
    if (this._sel && this._sel.path !== this._path) this._sel = null;
    if (changed.has("hass") && this.hass) {
      this._dados = this.hass.dados;
      if (!this._prefsLoaded) {
        this._prefsLoaded = true;
        this._loadPrefs();
        this._loadPoints();
        this._loadRooms();
        this._loadExternal();
        this._loadPassos(); // 2.188.0
        this._loadPhotos();
      }
      if (!this._filaAberta) {
        this._filaAberta = true;
        this._filaDepois(1500); // 2.184.0: o que ficou esperando da outra vez
      }
      if (!this._rulesUnsub && this.isConnected) this._subscribeRules();
      if (!this._dataUnsub && this.isConnected) this._subscribeData();
      if (!this._voiceAsked && this.hass.resolvia && this.hass.resolvia.voiceStatus) {
        this._voiceAsked = true;
        this._loadVoice();
      }
      this._syncSubscriptions();
      const antes = changed.get("hass");
      this._refreshPolled(antes);
      // Home Assistant is back: the AI and the Falar, read while it was away, said «Sem conexão»
      if (antes && antes.ha === false && this.hass.ha) {
        this._refreshAi();
        this._loadVoice(true);
      }
      if (antes && ((antes.ha === false && this.hass.ha) || (antes.connected === false && this.hass.connected))) this._voltou();
    }
    this._dark = this._isDark();
    this._L = this.hass ? this._computeLists() : [];
  }

  _dadosEntendido() {
    return this._data().entendi();
  }

  /** 2.65.0 (padrão da família): quando as abas não cabem, a ponta de onde há mais some aos poucos, com uma seta. */
  _markTabs() {
    const t = this.renderRoot && this.renderRoot.querySelector(".tabs-wrap > .more-tabs");
    if (!t) return;
    t.parentElement.classList.toggle("tem-esq", t.scrollLeft > 2);
    t.parentElement.classList.toggle("tem-dir", t.scrollLeft + t.clientWidth < t.scrollWidth - 2);
    // a largura das abas muda quando a fonte do app termina de carregar: o tamanho de cada uma é acompanhado
    if (window.ResizeObserver && (!this._tabsRo || this._tabsRo.t !== t)) {
      if (this._tabsRo) this._tabsRo.ro.disconnect();
      const ro = new ResizeObserver(() => this._markTabs());
      ro.observe(t);
      t.querySelectorAll("button").forEach((b) => ro.observe(b));
      this._tabsRo = { t, ro };
    }
  }

  updated(changed) {
    this.toggleAttribute("dark", this._dark);
    this._overSync();
    this._buscaConfig();
    this._cfgPares(); // 2.155.0: as Configurações em linhas de dois no computador (busca.js)
    this._realcarDepois(this._query); // o termo marcado depois de a tela parar de mudar (busca.js)
    this._markTabs();
    this._applyFolds();
    this._applyFieldFolds();
    // what a closed field shows is read again after the elements inside it draw
    requestAnimationFrame(() => paintFieldVals(this.renderRoot));
    this._chatAfterRender();
    this._repLoad(); // 2.124.0: a parte do relatório, na tela do relatório
    this._janelaVer(); // 2.126.0: os avisos da janela de cadastro sozinha (pronto, fechou)
    const view = this._view();
    if (view.name === "graficos" && this.hass) this._histLoad(); // 2.159.0: os gráficos de tendência (charts.js)
    // an address of Mais before 2.37 (/mais/dados): the new one in its place (/config/dados)
    if (view.old != null && changed.has("_path")) {
      this._go(view.old, true, history.state && history.state.rvUp ? { rvUp: true } : null);
      return;
    }
    if (changed.has("_path") && view.name === "config") {
      // the tab bar scrolls sideways on narrow screens: keep the chosen tab in sight
      const bar = this.renderRoot.querySelector(".more-tabs");
      const on = bar && bar.querySelector("button.on");
      if (on) {
        const l = on.offsetLeft;
        const r = l + on.offsetWidth;
        if (l < bar.scrollLeft) bar.scrollLeft = l - 8;
        else if (r > bar.scrollLeft + bar.clientWidth) bar.scrollLeft = r - bar.clientWidth + 8;
      }
      const tab = this._configTab();
      if (tab === "integracoes") {
        this._refreshAi(false);
        this._loadPoints();
        this._loadRooms();
        this._loadExternal();
        this._loadPassos(); // 2.188.0
        this._loadPhotos();
        this._loadUsage();
        this._loadCorreria();
      }
      if (tab === "dados") this._loadBackups();
    }
    if (changed.has("_path") && view.name === "sobre") this._loadNovidades();
    // Buscar: the lists of the results open again each time Buscar is entered (Incluir is kept, 2.68.0)
    // 2.89.0: the link of a round (_openRoom) keeps only that room open while the Buscar is on the screen
    if (changed.has("_path") && this._view().name !== "search") this._openRoom = "";
    if (changed.has("_path") && this._view().name === "search" && this._searchShut.size) {
      this._searchShut.clear();
      this.requestUpdate();
    }
    // Buscar: the cursor goes to the box on the computer (mouse), and when coming from the box
    // of the home or the "/" key. Not on the phone by itself: that would pop the keyboard over the screen.
    if (this._view().name === "search" && (this._focusSearch || (changed.has("_path") && window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches))) {
      this._focusSearchBox();
    }
    // Sugestões: the ages of the items, again after a minute
    if (this._view().name === "home" && Date.now() - (this._suggestAt || 0) > 60000) this._loadSuggest();
  }

  /** The sections closed on this device (a tap on the heading closes or opens; kept for the next time). */
  _closedCards() {
    if (!this._fechadas) {
      try {
        this._fechadas = new Set(JSON.parse(localStorage.getItem(FOLD_KEY) || "[]"));
      } catch (e) {
        this._fechadas = new Set();
      }
    }
    return this._fechadas;
  }

  /** Each card with a heading folds: closed ones show only the heading (the arrow turns). */
  _applyFolds() {
    const root = this.renderRoot;
    if (!root || !root.querySelectorAll) return;
    const shut = this._closedCards();
    for (const head of root.querySelectorAll(".panel > .mais-head")) {
      const card = head.parentElement;
      const key = foldKeyOf(card);
      if (!key) continue;
      // 2.153.0: um cartão com o data-inicio-fechado (as Inativas de Mais › Listas) começa fechado, e a chave guardada diz
      // que a pessoa abriu; procurando (.buscando), fica aberto
      const off = shut.has(key) !== card.hasAttribute("data-inicio-fechado") && !card.classList.contains("buscando");
      card.classList.add("dobra");
      card.classList.toggle("fechada", off);
      head.setAttribute("role", "button");
      // 2.110.0 (o dono: "o tab foca em expandir/retrair, quando nunca deveria"): fora do Tab; o toque e o clique continuam
      head.setAttribute("tabindex", "-1");
      head.setAttribute("aria-expanded", off ? "false" : "true");
    }
  }

  _closedFields() {
    if (!this._camposFechados) {
      try {
        this._camposFechados = new Set(JSON.parse(localStorage.getItem(FIELD_KEY) || "[]").map((k) => CAMPO_ERA[k] || k));
      } catch (e) {
        this._camposFechados = new Set();
      }
    }
    return this._camposFechados;
  }

  /** The fields of choices of the windows fold (see fieldKeyOf). */
  _applyFieldFolds() {
    const root = this.renderRoot;
    if (!root || !root.querySelectorAll) return;
    const shut = this._closedFields();
    for (const field of root.querySelectorAll(".sheet .field")) {
      const lab = field.querySelector(":scope > .flabel");
      // 2.76.0: a Cor e o Ícone do Personalizar também
      // 2.78.0: as Observações também (o textarea marcado com data-fold); 2.93.0: e o Onde (Nenhum, Casa ou Bens: o .seg)
      if (!lab || !field.querySelector(":scope > .chip-row, :scope > .eq-pick, :scope > .tag-swatches, :scope > .icon-grid, :scope > .opt-rows, :scope > .seg, :scope > textarea[data-fold], :scope > .passos-linhas")) continue;
      const key = fieldKeyOf(field);
      if (!key) continue;
      const off = shut.has(key);
      field.classList.add("dobravel");
      field.classList.toggle("shut", off);
      lab.setAttribute("role", "button");
      lab.setAttribute("tabindex", "-1");
      lab.setAttribute("aria-expanded", off ? "false" : "true");
    }
    // 2.92.0: closed, what is chosen or written comes after the title ("Lista · Casa"), as in the CronologIA
    paintFieldVals(root);
  }

  _toggleField(lab) {
    const key = fieldKeyOf(lab.parentElement);
    if (!key) return;
    const shut = this._closedFields();
    if (shut.has(key)) shut.delete(key);
    else shut.add(key);
    try {
      localStorage.setItem(FIELD_KEY, JSON.stringify([...shut]));
    } catch (e) {
      /* private window: only for now */
    }
    this._haptic("light");
    this._applyFieldFolds();
  }

  _toggleFold(head) {
    const key = foldKeyOf(head.parentElement);
    if (!key) return;
    const shut = this._closedCards();
    if (shut.has(key)) shut.delete(key);
    else shut.add(key);
    try {
      localStorage.setItem(FOLD_KEY, JSON.stringify([...shut]));
    } catch (e) {
      /* private window: only for now */
    }
    this._haptic("light");
    // 2.168.0 (o dono: "se eu clico em expandir, o scroll sobe e some o uso da ia, tendo que ir no scroll de novo, pq? parece um bug
    // geral nos apps"): o título tocado fica no mesmo lugar da tela, também no fim da página (o sempular.js)
    window.semPular.segurar(head);
    this._applyFolds();
    window.semPular.acertar();
  }

  firstUpdated() {
    this._checkHeight();
    if (this._stopTeclas) this._stopTeclas();
    this._stopTeclas = window.tecladoComputador({ raiz: () => this.renderRoot, realce: false, janelas: ".sheet, .sair-caixa, .photo-view", adicionar: ".tab.fab" });
    // 2.112.0: o Abrir tudo e o Fechar tudo; 2.115.0, nas janelas também, numa linha logo depois do título (o dono: "faltou o
    // abrir tudo e fechar tudo dentro das telas de cadastro")
    window.dobrarTudo.observar(this.renderRoot, { janelas: [{ janela: ".sheet", cabeca: ".sheet-head", cabecas: ".field > .flabel[aria-expanded], .det-linha" }] });
    // 2.115.0 (o dono: "nas telas de configurações o abrir tudo e fechar vale para todas as abas"): por um instante, as
    // Configurações desenham os cartões de todas as abas, e o Abrir tudo e o Fechar tudo tocam em todos
    this.renderRoot.addEventListener("dobrartudo-todas", (e) => {
      this._cfgTodas = !!e.detail.liga;
      this.requestUpdate();
      e.detail.espera = this.updateComplete;
    });
    // 2.147.0 (o dono: "os textos nunca devem cortar nos botões, em todos os apps"): sem o ícone, a linha de baixo, a letra menor
    if (window.semCorte) window.semCorte.observar(this.renderRoot, { botoes: ".seg > button, .btn, .pick, .chip" });
    window.abaNova.ligar(this.renderRoot); // 2.113.0: a tela numa aba nova pelo botão do meio do mouse
    const foldOf = (e) => {
      const head = e.target.closest && e.target.closest(".panel.dobra > .mais-head");
      return head && !e.target.closest("button, a, input, select, textarea, label") ? head : null;
    };
    const fieldOf = (e) => (e.target.closest && e.target.closest(".sheet .field.dobravel > .flabel")) || null;
    this.renderRoot.addEventListener("click", (e) => {
      const head = foldOf(e);
      if (head) this._toggleFold(head);
      const lab = fieldOf(e);
      if (lab) this._toggleField(lab);
    });
    this.renderRoot.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      const head = foldOf(e);
      const lab = !head && fieldOf(e);
      if (!head && !lab) return;
      e.preventDefault();
      if (head) this._toggleFold(head);
      else this._toggleField(lab);
    });
    // 2.126.0: a janela de cadastro sozinha (o Adicionar do CorrerIA): nada de abas nem de links do Home Assistant
    if (this._janela) {
      this._janelaComeca();
      return;
    }
    // the alert of Prazos (Avisar o que vence hoje) opens the app on Sugestões
    const tab = openTab();
    // Listas over the start (Voltar goes to it); the alert of Prazos opens the start itself
    if (tab && !this._inHA()) this._go(tab, tab === "/prazos");
    // 2.86.0: ?aba=buscar&comodo=Cozinha (a round of the CorrerIA): the Buscar by room, with only that room open
    this._openRoom = openRoom();
    if (this._openRoom) this._searchGroup = "comodo";
    // 2.86.1 (the owner: "não trouxe filtrado"): the same by the rest of the address (/app/<slug>/buscar/comodo/<name>), which
    // the panel of the Home Assistant passes by message, also to a screen that was already open
    if (!this._inHA()) {
      this._stopHaPath = watchHaPath((p) => {
        // 2.113.0: também as telas da barra lateral (a aba nova do botão do meio do mouse); 2.124.0: o /relatorio é uma delas
        const to = haLink(p) || (p === "/agora" ? { path: "", room: "" } : HA_TELAS.test(p) ? { path: p, room: "" } : null);
        if (!to) return;
        // 2.126.0: /novo/item (o CorrerIA sem a tela do app): o app normal, com a janela de cadastro aberta
        if (to.novo) return void this._novoPeloCaminho(to.novo);
        if (to.room) {
          this._openRoom = to.room;
          this._searchGroup = "comodo";
        }
        if (to.room ? this._view().name !== "search" || this._path !== to.path : this._path !== to.path) this._go(to.path);
        else this.requestUpdate();
      });
    }
  }

  _checkHeight() {
    // If the panel's container doesn't give us a height, size to the viewport.
    if (this.hasAttribute("vh")) return;
    const h = this.getBoundingClientRect().height;
    if (h > window.innerHeight + 4 || h < 100) this.setAttribute("vh", "");
  }

  _isDark() {
    if (this._theme === "dark") return true;
    if (this._theme === "light") return false;
    if (this.hass && this.hass.themes && typeof this.hass.themes.darkMode === "boolean") return this.hass.themes.darkMode;
    return !!(this._mql && this._mql.matches);
  }

  // ------------------------------------------------------------ data

  _todoIds() {
    return Object.keys(this.hass.states).filter((id) => id.startsWith("todo."));
  }

  _syncSubscriptions() {
    if (!this.hass || !this.hass.connection || !this.isConnected) return;
    const ids = this._todoIds();
    for (const id of ids) {
      if (!this._subs.has(id)) this._subscribe(id);
    }
    for (const [id, unsub] of [...this._subs]) {
      if (!ids.includes(id)) {
        this._unsub(unsub);
        this._subs.delete(id);
        this._polling.delete(id);
        const next = new Map(this._items);
        next.delete(id);
        this._items = next;
      }
    }
  }

  _subscribe(id) {
    const p = this.hass.connection
      .subscribeMessage((msg) => this._setItems(id, (msg && msg.items) || []), {
        type: "todo/item/subscribe",
        entity_id: id,
      })
      .catch(() => {
        // Older/odd integrations: fall back to fetching on state change.
        this._polling.add(id);
        this._fetchItems(id);
        return null;
      });
    this._subs.set(id, p);
  }

  _unsub(promise) {
    Promise.resolve(promise)
      .then((fn) => typeof fn === "function" && fn())
      .catch(() => {});
  }

  async _fetchItems(id) {
    try {
      const res = await this.hass.callWS({ type: "todo/item/list", entity_id: id });
      this._setItems(id, (res && res.items) || []);
    } catch (e) {
      this._setItems(id, this._items.get(id) || []);
    }
  }

  _refreshPolled(oldHass) {
    if (!oldHass || !this._polling.size) return;
    for (const id of this._polling) {
      if (oldHass.states[id] !== this.hass.states[id]) this._fetchItems(id);
    }
  }

  _setItems(id, items) {
    const next = new Map(this._items);
    next.set(id, this._pintaFila(id, items)); // 2.184.0: com o que foi marcado sem conexão e ainda vai
    this._items = next;
  }

  _patchItem(listId, key, changes) {
    const items = this._items.get(listId);
    if (!items) return;
    this._setItems(
      listId,
      items.map((i) => (keyOf(i) === key ? { ...i, ...changes } : i)),
    );
  }

  _computeLists() {
    const prefs = (this._prefs && this._prefs.lists) || {};
    const dueOff = !this._dueOn();
    const ids = this._todoIds();
    const rows = ids.map((id) => {
      const st = this.hass.states[id];
      const meta = listMeta(this.hass, id);
      return { id, st, meta };
    });
    rows.sort(
      (a, b) =>
        (a.meta.group || "").localeCompare(b.meta.group || "", "pt-BR") ||
        a.meta.name.localeCompare(b.meta.name, "pt-BR"),
    );
    return rows.map(({ id, st, meta }, index) => {
      const p = prefs[id] || {};
      const items = this._items.get(id);
      const pendingItems = items ? items.filter((i) => !isDone(i)) : null;
      const pending = pendingItems ? pendingItems.length : Number(st.state) || 0;
      const done = items ? items.length - pendingItems.length : 0;
      // 2.70.0: Sem cor and Sem ícone ("sem"): the list without a palette color and without the icon
      const color = p.color === "sem" ? NO_COLOR : colorById(p.color) || autoColor(index);
      const features = st.attributes.supported_features || 0;
      const canDue = has(features, F.DUE_DATE) || has(features, F.DUE_DATETIME);
      // A deadline is only what you set: a list that doesn't let you set one gets
      // its dates from the integration ("unavailable since…"), shown as information.
      // Lists that do accept deadlines can turn them off (Personalizar).
      const datesInfo = !canDue || p.dates_info === true;
      // Mais › Configurações › Opções › Controlar prazos off: every date is only information
      const noDue = datesInfo || dueOff;
      const dues = pendingItems && !noDue ? pendingItems.map((i) => dueInfo(i.due)).filter(Boolean) : [];
      return {
        id,
        name: p.name || meta.name,
        origName: meta.name,
        group: meta.group,
        color,
        colorId: p.color || null,
        autoColor: autoColor(index),
        icon: p.icon === "sem" ? null : p.icon || guessIcon(`${meta.name} ${meta.group || ""} ${id}`),
        iconPref: p.icon || null,
        hidden: !!p.hidden,
        owner: (this._ownersOn() && p.owner) || null, // 2.79.0: De quem é off, every list is everyone's
        features,
        canDue,
        // 2.58.0: the integration takes no date (the Alexa): the deadline is kept by the app
        appDue: !!st.attributes.resolvia_prazo,
        appNotas: !!st.attributes.resolvia_notas, // 2.166.0: and the notes, for one without notes
        datesInfo,
        noDue,
        hasDates: !!(items && items.some((i) => i.due)),
        unavailable: st.state === "unavailable" || st.state === "unknown",
        items,
        pending,
        done,
        late: dues.filter((d) => d.overdue).length,
        today: dues.filter((d) => !d.overdue && d.diff === 0).length,
      };
    });
  }

  _list(id) {
    return this._L.find((l) => l.id === id);
  }

  _visible() {
    return this._L.filter((l) => !l.hidden);
  }

  _app(key, fallback) {
    const v = this._prefs && this._prefs.app ? this._prefs.app[key] : undefined;
    return v === undefined ? fallback : v;
  }

  /** Mais › Configurações › Aparência › Cor do dia: on unless turned off. */
  _accentDaily() {
    return this._app("accent_daily", true) !== false;
  }

  _accent() {
    if (this._accentDaily()) return colorOfDay(PALETTE, new Date());
    return colorById(this._app("accent", "vermelho")) || PALETTE[0];
  }

  // ------------------------------------------------------------ prefs

  async _loadPrefs() {
    try {
      const res = await this.hass.callWS({ type: "resolvia/prefs/get" });
      this._prefs = { lists: res.lists || {}, app: res.app || {} };
      this._prefsRemote = true;
    } catch (e) {
      // Integration's websocket not available (e.g. preview): keep it local.
      this._prefs = store.get(LOCAL_PREFS_KEY, { lists: {}, app: {} });
      this._prefsRemote = false;
    }
    this._prefsFim();
  }

  /** 2.126.0: a janela de cadastro (o Adicionar do CorrerIA e o /novo/item) abre com as listas e as preferências já lidas. */
  async _novoPronto() {
    await this._prefsPronto;
    // 2.139.0: com o item do InventarIA no endereço, espera os itens chegarem (até 4 s), para ele já vir escolhido
    for (let i = 0; i < 40 && this._janela && this._janela.equip && this._rooms === undefined && this.hass && this.hass.resolvia; i++) await new Promise((r) => setTimeout(r, 100));
    // 2.185.6: um item cadastrado agora lá não está na última leitura: lê de novo, para ele vir escolhido
    const inv = this._rooms;
    if (this._janela && this._janela.equip && inv && (inv.equips_on || inv.bens_on) && !this._equipOf(this._janela.equip)) await Promise.race([this._loadRooms("resolvia/rooms/refresh"), new Promise((r) => setTimeout(r, 4000))]);
    // 2.140.0: a tarefa a editar, com os itens da lista dela já lidos (até 4 s)
    for (let i = 0; i < 40 && this._janela && this._janela.editar && this.hass && !(this._list(this._janela.lista) || {}).items; i++) await new Promise((r) => setTimeout(r, 100));
    await this.updateComplete;
  }

  /** O + desta tela: o Item, na lista da tela (numa lista, ela; fora, a última usada). 2.128.0: a Lista (a Nova lista). */
  _novoAbre(tipo) {
    if (tipo === "lista") return this._openNovaLista();
    // 2.140.0 (o dono, no InventarIA: "eu poder clicar ali na tarefa e abrir as alterações dela"): a janela da tarefa, pelo
    // uid ou pelo nome; sem ela (já resolvida, apagada), a janela vazia diz o porquê
    if (this._janela && this._janela.editar) {
      const l = this._list(this._janela.lista);
      const it = this._tarefaDaJanela(l, this._janela.editar);
      if (it && has(l.features, F.UPDATE)) this._openEdit(l, it);
      return;
    }
    const v = this._view();
    // 2.139.0 (o dono: "No inventaria o adicionar do Resolvia deve abrir o próprio novo item do resolvia"): a Nova tarefa da
    // ficha de um item do InventarIA vem com o item já escolhido (o Onde, Casa ou Bens, e o cômodo saem dele)
    const eq = this._janela && this._janela.equip;
    const extra = eq && this._equipsOn() && this._equipOf(eq) ? { equips: [eq] } : {};
    this._openAdd(v.name === "list" ? v.id : null, extra);
  }

  /** 2.140.0: a tarefa aberta da lista pelo uid ou, sem ele, pelo nome (a primeira: as de mesmo nome são uma só aqui). */
  _tarefaDaJanela(l, chave) {
    const abertas = ((l && l.items) || []).filter((i) => i.status !== "completed");
    return abertas.find((i) => i.uid === chave) || abertas.find((i) => i.summary === chave) || null;
  }

  /** 2.128.0 (o dono, no CorrerIA: "a parte do resolvia coloca para adicionar categorias também, alem do item"; aqui a
   *  categoria de uma tarefa é a lista dela): a janela Nova lista (o Nome e a Cor; a nova vem com a cor menos usada), que
   *  cria a Lista de tarefas local pelo servidor. Só para quem administra o Home Assistant e com o servidor do app (sem
   *  ele, a janela não abre e a janela sozinha diz o porquê). */
  _openNovaLista() {
    if (!this._canNewList() || !this._prefsRemote) return;
    this._openSheet("lista", { name: "", color: this._corMenosUsada() });
  }

  /** A cor da paleta que menos listas usam (no empate, a primeira da paleta). */
  _corMenosUsada() {
    const n = new Map(PALETTE.map((c) => [c.id, 0]));
    for (const l of this._L) if (l.color && n.has(l.color.id)) n.set(l.color.id, n.get(l.color.id) + 1);
    return PALETTE.reduce((a, c) => (n.get(c.id) < n.get(a.id) ? c : a)).id;
  }

  /** false: não foi (a tela volta ao que o servidor tem). */
  async _saveListPrefs(id, changes) {
    const antes = this._prefs;
    const lists = { ...this._prefs.lists };
    const merged = { ...(lists[id] || {}) };
    for (const [k, v] of Object.entries(changes)) {
      if (v === null || v === "") delete merged[k];
      else merged[k] = v;
    }
    if (Object.keys(merged).length) lists[id] = merged;
    else delete lists[id];
    this._prefs = { ...this._prefs, lists };
    if (this._prefsRemote) {
      try {
        const res = await this.hass.callWS({ type: "resolvia/prefs/set_list", entity_id: id, prefs: changes });
        this._prefs = { lists: res.lists || {}, app: res.app || {} };
      } catch (e) {
        this._prefs = antes;
        naoSalvou(this, e, "", semConexao(e) ? "" : "Não consegui salvar a personalização");
        return false;
      }
    } else store.set(LOCAL_PREFS_KEY, this._prefs);
    return true;
  }

  async _saveAppPrefs(changes) {
    const antes = this._prefs;
    const app = { ...this._prefs.app };
    for (const [k, v] of Object.entries(changes)) {
      if (v === null || v === "") delete app[k];
      else app[k] = v;
    }
    this._prefs = { ...this._prefs, app };
    if (this._prefsRemote) {
      try {
        const res = await this.hass.callWS({ type: "resolvia/prefs/set_app", prefs: changes });
        this._prefs = { lists: res.lists || {}, app: res.app || {} };
      } catch (e) {
        this._prefs = antes;
        this._showToast(semConexao(e) ? SEM_CONEXAO : "Não consegui salvar a preferência");
      }
    } else store.set(LOCAL_PREFS_KEY, this._prefs);
  }

  _setTheme(theme) {
    this._theme = theme;
    store.set(THEME_KEY, theme);
  }

  // ------------------------------------------------------------ navigation

  _inHA() {
    return !!this.route;
  }

  _view() {
    const p = (this._path || "").replace(/\/+$/, "");
    let m;
    if ((m = p.match(/^\/lista\/(todo\.[^/]+)$/))) return { name: "list", id: decodeURIComponent(m[1]) };
    // the start is Sugestões (2.48.0), with what is due; the lists have their tab. The addresses of Prazos and
    // Sugestões up to 2.47 (an alert of Prazos opens /prazos) open the start, and updated() puts it in their place
    if (p === "/minhas-listas") return { name: "lists" };
    if (p === "/prazos" || p === "/sugestoes") return { name: "home", old: "" };
    if (p === "/buscar") return { name: "search" };
    // Mais is a menu (/mais): Listas (/listas), Gráficos (/graficos), Configurações (/config/<aba>) and Sobre (/sobre); Repetições is in Opções
    if (p === "/mais") return { name: "more" };
    if (p === "/listas") return { name: "listas" };
    if (p === "/graficos") return { name: "graficos" };
    if (p === "/relatorio") return { name: "relatorio" };
    if (p === "/sobre") return { name: "sobre" };
    if ((m = p.match(/^\/config(?:\/(integracoes|dados|aparencia|opcoes))?$/))) return { name: "config", tab: m[1] || "integracoes" };
    // the addresses of the tabs of Mais up to 2.36 and of Repetições in 2.37: the same screen, and updated()
    // puts the new address in their place
    if (p === "/repeticoes") return { name: "config", tab: "opcoes", old: "/config/opcoes" };
    if ((m = p.match(/^\/mais\/(repeticoes|integracoes|ia|dados|aparencia|opcoes)$/))) {
      const tab = m[1] === "ia" ? "integracoes" : m[1] === "repeticoes" ? "opcoes" : m[1];
      return { name: "config", tab, old: this._configPath(tab) };
    }
    return { name: "home" };
  }

  /** The address of a tab of Configurações (Integrações, the first one, is /config). */
  _configPath(tab) {
    return tab === "integracoes" ? "/config" : `/config/${tab}`;
  }

  _go(path, replace = false, extra = null) {
    if (this._sheet) this._closeSheet(true);
    this._buscaSaiu(); // 2.108.0: a busca é da tela de onde se saiu
    // leaving a screen while selecting: the new screen takes the place of the entry of the selection
    if (history.state && history.state.rvSel && !this._sheet) {
      this._sel = null;
      this._bsel = null;
      replace = true;
    }
    const depth = ((history.state && history.state.rvDepth) || 0) + (replace ? 0 : 1);
    const state = { ...(extra || {}), rvDepth: depth };
    if (this._inHA()) {
      const url = `/${(this.panel && this.panel.url_path) || "resolvia"}${path}`;
      if (replace) history.replaceState(state, "", url);
      else history.pushState(state, "", url);
      window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace } }));
    } else {
      state.rvPath = path;
      if (replace) history.replaceState(state, "");
      else history.pushState(state, "");
      this._path = path;
    }
    const main = this.renderRoot && this.renderRoot.querySelector("main");
    if (main) main.scrollTo({ top: 0, behavior: "instant" });
  }

  _back() {
    if (history.state && history.state.rvDepth > 0) history.back();
    else this._go("", true);
  }

  /** A screen of Mais opened from its menu (Back returns to the menu). */
  _fromMenu() {
    return IN_MORE.includes(this._view().name) && !!(history.state && history.state.rvUp);
  }

  /** ‹ Mais, Mais in the bar and the swipe to the right on a screen of Mais: back to the menu. */
  _toMenu() {
    if (this._fromMenu()) history.back();
    else this._go("/mais", true);
  }

  /** A row of the menu Mais: its screen goes over the menu, so Back returns to it. */
  _openFromMenu(path) {
    this._haptic("light");
    this._go(path, false, { rvUp: true });
  }

  /**
   * Mais › Relatório (2.124.0; o dono: "pq o relatório do inventaria trás e deixa o menu lateral e quando eu
   * faço isso no do memoria e no do resolvia ele faz totalmente diferente?"; "Igual ao InventarIA"): uma tela do app
   * (/relatorio), com a barra lateral e o ‹ Mais; o relatório é a parte que o servidor faz (relatorio?parte=1), no
   * <rel-corpo> (relatorio.js), e o Baixar PDF continua o do servidor.
   */
  _openReport() {
    if (this._view().name !== "relatorio") this._go("/relatorio");
  }

  /** As consultas do relatório: a parte da tela (com o tema) e o PDF (a lista escolhida, a cor do app e o Mostrar itens). */
  _repQuery(parte) {
    const q = new URLSearchParams();
    if (parte) q.set("parte", "1");
    if (this._repLista) q.set("lista", this._repLista);
    if (parte) q.set("tema", this._dark ? "escuro" : "claro");
    q.set("cor", this._accent().fill);
    q.set("itens", this._repItens() ? "1" : "0");
    return q.toString();
  }

  /** 2.149.0: o Mostrar itens do Relatório (guardado no aparelho; desligado de início). */
  _repItens() {
    return store.get(REP_ITENS_KEY, false) === true;
  }

  _setRepItens(on) {
    store.set(REP_ITENS_KEY, !!on);
    this.requestUpdate();
  }

  /**
   * Busca a parte do relatório quando a tela abre ou a lista, o tema ou a cor mudam (sair da tela esquece: volta nova).
   * 2.124.1: a chave é o `_repChave`; com o nome `_repKey` ela tomava o lugar do `_repKey(f)` da repetição e nenhum item abria.
   */
  _repLoad() {
    if (this._view().name !== "relatorio") {
      this._repChave = null;
      this._repErro = "";
      return;
    }
    const r = this.hass && this.hass.resolvia;
    if (!r || !r.report) {
      if (this._repChave !== "previa") {
        this._repChave = "previa";
        this._repHtml = repAviso("Na prévia, o relatório não abre.");
        this.requestUpdate();
      }
      return;
    }
    if (this._dadosNaoAbriu()) {
      // 2.176.0: sem os dados, os números não são verdade: nada a pedir; quando eles voltam, o relatório abre sozinho
      this._repChave = null;
      this._repErro = this._repHtml = "";
      this._repVeio = false;
      return;
    }
    if (this._repGravando) return; // 2.185.0: a Ordem dos cartões ainda indo para o servidor, que é quem põe na ordem
    const busca = this._repQuery(true);
    // 2.185.0: e a ordem da casa, também a mudada em outro aparelho
    const key = JSON.stringify([busca, this._app("relatorio_ordem", null), this._app("relatorio_ocultos", null)]);
    if (this._repChave === key) return;
    this._repChave = key;
    if (!this._repHtml) this._repHtml = repAviso("Abrindo o relatório…");
    fetch(r.report(busca))
      .then((res) => (res.ok ? res.text() : Promise.reject(semFrase(res))))
      .then((t) => {
        if (this._repChave !== key) return;
        this._repErro = "";
        this._repHtml = t;
        this._repVeio = true;
        this.requestUpdate();
      })
      .catch((e) => {
        if (this._repChave !== key) return;
        // 2.174.0: a chave fica (sem ela, cada desenho da tela pedia o relatório outra vez, sem parar)
        this._repErro = e.code === "sessao" ? e.message : naoVeio(e, "ResolvIA");
        this.requestUpdate();
      });
  }

  /** 2.185.0: Relatório › Ordem dos cartões: grava e, com o servidor já sabendo, pede o relatório outra vez (o _repLoad). */
  async _saveRep(changes) {
    this._repGravando = (this._repGravando || 0) + 1;
    await this._saveAppPrefs(changes);
    this._repGravando--;
    this.requestUpdate();
  }

  /** 2.174.0: o Tentar de novo do relatório; a volta da conexão faz o mesmo. */
  _repDeNovo() {
    this._repErro = "";
    this._repChave = null;
    this.requestUpdate();
  }

  /** 2.174.0: a conexão voltou: o relatório e os gráficos que não tinham carregado, sozinhos. 2.184.0: e a fila (fila.js). */
  _voltou() {
    this._filaDepois(400);
    if (this._repErro) this._repDeNovo();
    if (this._histErro) this._histDeNovo();
  }

  /** O Baixar PDF: pela página do Home Assistant (o app do Android); na prévia, o aviso. */
  _baixarPdf(e) {
    const r = this.hass && this.hass.resolvia;
    if (!r || !r.report) {
      e.preventDefault();
      return this._showToast("Na prévia o PDF não é baixado.");
    }
    if (baixarNoTopo(e)) this._showToast("Baixando o PDF…");
  }

  /** A tela do relatório (como a do InventarIA): o alto de toda tela com o ‹ Mais, a lista e o Baixar PDF, e o relatório. */
  _renderReport() {
    const sem = this._semLista("clipboard-list");
    if (sem) return html`<section class="page relatorio-tela">${this._renderPageHead("Relatório", null, "lateral")}${sem}</section>`;
    const r = this.hass && this.hass.resolvia;
    const marked = this._L.filter((l) => !l.hidden);
    const pdf = r && r.report ? r.report(this._repQuery(false)).replace(/\/relatorio\?/, "/relatorio.pdf?") : "#";
    const shut = altoFechado(store.get(REP_FILTROS_KEY));
    const val = [(marked.find((l) => l.id === this._repLista) || {}).name || "Todas as listas marcadas", this._repItens() && "com os itens"].filter(Boolean).join(", ");
    // 2.182.1 (o dono, com o print da caixa fechada: "nao deveria ser assim a lsita, deveria aparecer todas na tela, conforme padrão"): um botão por lista, com a cor dela (era uma caixa fechada)
    const escolha = (id, nome, cor = "") => {
      const on = (this._repLista || "") === id;
      return html`<button type="button" class="pick ${cor ? "list" : ""} ${on ? "on" : ""}" style=${cor} role="radio" aria-checked=${on ? "true" : "false"} @click=${() => {
        this._haptic("light");
        this._repLista = id;
        this.requestUpdate();
      }}>${cor ? html`<span class="dot"></span>` : icon("layers")}<span>${nome}</span></button>`;
    };
    const naoAbriu = this._dadosNaoAbriu(); // 2.176.0: o PDF desligado e, no lugar do relatório, o cartão que diz por quê
    const nada = naoAbriu || this._repCards().rows.every((c) => c.off); // 2.185.0: com todos os cartões escondidos, também
    // 2.139.1 (o dono: "os relatórios também não mostram o titulo, devem mostrar igual as outras abas"): o alto de toda
    // tela, com o título; o ‹ Mais só sem a barra lateral
    return html`<section class="page relatorio-tela">
      ${this._renderPageHead("Relatório", null, "lateral")}
      ${/* 2.177.1 (o dono, com o print do Relatório: "cade opção de retrair? só dos filtros no caso dos relatórios"; "e o baixar pdf deve estar fora do retrair"; "igual o gerencia"): o que se escolhe no Filtros, e só o Baixar PDF fora */ ""}
      <div class="rep-tools">
        <div class="panel alto-lista">
        <button type="button" class="filters-label" id="rep-filtros" tabindex="-1" aria-expanded=${shut ? "false" : "true"} @click=${() => {
          this._haptic("light");
          store.set(REP_FILTROS_KEY, !shut);
          this.requestUpdate();
        }}>${icon("sliders-horizontal", "lbl-ic")}Filtros${shut ? html`<span class="filters-val">· ${val}</span>` : nothing}</button>
        <div class="incluir ${shut ? "shut" : ""}"><div class="rep-fil">
        <div class="field"><span class="flabel" id="rep-lista">${icon("list-todo", "lbl-ic")}Lista</span>
          <div class="chip-row grid" role="radiogroup" aria-labelledby="rep-lista">${escolha("", "Todas")}${marked.map((l) => escolha(l.id, l.name, colorVars(l.color, this._dark)))}</div>
        </div>
        <label class="btn outline rep-sw"><span class="rep-sw-l">${icon("list")}<span>Mostrar itens</span></span><span class="switch"><input type="checkbox" switch role="switch" .checked=${this._repItens()} @change=${(e) => this._setRepItens(e.target.checked)} aria-label="Mostrar itens" /><span class="track"></span></span></label>
        </div></div>
        </div>
        ${nada
          ? html`<button class="btn primary" disabled>${icon("download")}Baixar PDF</button>`
          : html`<a class="btn primary" href=${pdf} download=${nomeDoDia("pendencias")} @click=${(e) => this._baixarPdf(e)}>${icon("download")}Baixar PDF</a>`}
      </div>
      ${naoAbriu
        ? this._dadosCard()
        : this._repErro
          ? deNovo(this._repErro, () => this._repDeNovo())
          : html`<rel-corpo class="rep-corpo" .html=${this._repHtml || ""}></rel-corpo>
            ${/* 2.185.0: no fim, como no Agora e nos Gráficos */ ""}
            ${this._repVeio && marked.length ? html`<button class="add-line now-order" @click=${() => this._openSheet("relatorio")}>${icon("sliders-horizontal")}Ordem dos cartões</button>` : nothing}`}
    </section>`;
  }

  // Arrastar para o lado: Sugestões ⇄ Buscar ⇄ Listas ⇄ Mais (a ordem da barra de baixo); dentro de uma lista, para a direita volta,
  // e numa tela do Mais (Listas, Gráficos, Configurações), para a direita volta ao menu
  _onSwipeStart(e) {
    this._sw = this._sheet || this._cam ? null : swipeStart(e);
  }

  _onSwipeEnd(e) {
    const d = swipeEnd(e, this._sw);
    this._sw = null;
    if (!d || this._sheet) return;
    const order = [
      ["home", ""],
      ["search", "/buscar"],
      ["lists", "/minhas-listas"],
      ["more", "/mais"],
    ];
    const name = this._view().name;
    if (name === "list") {
      if (d > 0) return;
      this._haptic("light");
      this._back();
      slideIn(this, "lists", d);
      return;
    }
    if (IN_MORE.includes(name)) {
      if (d > 0) return;
      this._haptic("light");
      this._toMenu();
      slideIn(this, "more", d);
      return;
    }
    const i = order.findIndex(([n]) => n === name);
    const j = i + d;
    if (i < 0 || j < 0 || j >= order.length) return;
    this._haptic("light");
    this._goTab(order[j][1]);
    slideIn(this, order[j][0], d);
  }

  _goTab(path) {
    const view = this._view().name;
    if (IN_MORE.includes(view)) {
      if (path === "/mais") return this._toMenu();
      if (this._fromMenu()) {
        // the menu under this screen goes too: as if the tab were tapped on the menu
        if (path === "") return history.go(-2);
        this._afterPop = path;
        return history.back();
      }
    }
    if (path === "") {
      if (view === "home") {
        const main = this.renderRoot.querySelector("main");
        if (main) main.scrollTo({ top: 0 });
        return;
      }
      // Sugestões, the start: all the way back (Listas › a list › Buscar: three steps), not just one; the first
      // entry becomes the start if it was another screen (an address opened straight)
      const depth = (history.state && history.state.rvDepth) || 0;
      if (depth > 0) {
        this._afterPop = "";
        history.go(-depth);
      } else this._go("", true);
      return;
    }
    // Switching between tabs replaces the entry so Back always returns home.
    this._go(path, view !== "home" && view !== "list");
  }

  /**
   * The owner: "na primeira vez que eu clico em voltar até funciona, na segunda ele sai". What opens over a window (the
   * microphone, the menu of the clip, the ready questions of the Conversa) takes an entry of the history when it opens, in
   * the tap: an entry put after a Back (with no tap) is skipped by Chrome, and the next Back would leave the app.
   */
  _overWant() {
    return !!(this._sheet && (this._rec || this._chatRec || (this._sheet === "chat" && chatAberto())));
  }

  _overSync() {
    if (!this._sheet || this._cam) return;
    const has = !!(history.state && history.state.rvOver);
    const want = this._overWant();
    if (want && !has) {
      try {
        history.pushState({ ...(history.state || {}), rvOver: true }, "");
      } catch (e) {
        /* ignore */
      }
    } else if (!want && has && !this._overPop) {
      this._overPop = true;
      history.back();
    }
  }

  /** 2.108.0: a busca nas Configurações esconde os cartões que não casam (e diz quando nenhum casou). */
  _buscaConfig() {
    const raiz = this.renderRoot && this.renderRoot.querySelector(".config-page .config-tudo");
    const nada = this.renderRoot && this.renderRoot.querySelector("#config-nada");
    // sem nada escrito não há a caixa dos resultados: a frase do que não achou sai junto
    const algum = !raiz || this._buscaCartoes(raiz, "config");
    if (nada) nada.hidden = algum || !this._buscando("config");
  }

  _onPopState() {
    if (this._fotoPop()) return; // 2.175.0: a foto grande tem a entrada dela: o Voltar fecha só ela
    this._sobra = false; // 2.114.3: a entrada que sobrou da câmera saiu (o Voltar na escolha da foto)
    // o PADROES.md (o dono: "se eu clico em voltar enquanto está gravando não deve sair do app, só deve parar de gravar"):
    // a gravação e o menu do clipe (ou as perguntas prontas) da Conversa têm a entrada deles (_overSync); o Voltar que a tira
    // só para a gravação ou fecha o menu, e a janela continua aberta
    if (this._overPop) {
      this._overPop = false;
      return;
    }
    // 2.114.1: saiu a entrada do passo do Ler com IA (o Colar mensagem, as fotos): volta para as opções
    if (this._passo && !(history.state && history.state.rvStep)) {
      this._passo = false;
      if (this._sheet === "import" && history.state && history.state.rvSheet && !this._cam) {
        this._stopVoice();
        this._importToken = 0;
        this._setForm({ step: "pick", error: null, note: null });
        return;
      }
    }
    if (this._sheet && history.state && history.state.rvSheet && !history.state.rvOver && !this._cam && this._overWant()) {
      const voz = !!this._rec;
      if (voz) this._stopVoice();
      if (this._chatRec) this._chatMicCancel();
      chatFresh();
      if (voz && this._form && this._form.step === "voice") this._setForm({ rec: "off" });
      this.requestUpdate();
      return;
    }
    // 2.114.0 (o dono: "Se daqui eu clico em colar mensagem, PDF, etc e lá clico em voltar, ele não volta para a tela de
    // adicionar"): a janela aberta de dentro de outra (_openSubSheet) volta para ela
    if (this._parentSheet && !(history.state && history.state.rvSub) && !this._cam) {
      const pai = this._parentSheet;
      this._parentSheet = null;
      if (this._sheet && history.state && history.state.rvSheet) {
        this._stopVoice();
        this._sheet = pai.sheet;
        this._form = pai.form;
        this._guarda = pai.guarda;
        this._sair = false;
        return;
      }
    }
    // 2.108.0 (o dono: "se eu altero algo e clico em fechar ou voltar, deve perguntar"): o Voltar numa janela com mudança
    if (this._sheet && (this._guardaPula || !(history.state && history.state.rvSheet)) && !this._cam && this._guardaPop()) return;
    if (this._selPopAfter && !(history.state && history.state.rvSheet)) {
      this._selPopAfter = false;
      if (this._sheet) {
        this._sheet = null;
        this._form = null;
      }
      if (history.state && history.state.rvSel) {
        this._selPop = true;
        history.back();
        return;
      }
    }
    // the entry of the selection went out (Back, or the X): the selection ends, on the same screen
    if (!(history.state && history.state.rvSel) && (this._sel || this._bsel || this._selPop) && !this._sheet) {
      this._sel = null;
      this._bsel = null;
      this._selPop = false;
      return;
    }
    if (this._cam && !(history.state && history.state.rvCam)) this._closeCamera(true);
    if (this._sheet && !(history.state && history.state.rvSheet)) {
      this._stopVoice();
      this._chatStop();
      this._sheet = null;
      this._form = null;
    }
    if (!this._inHA()) this._path = (history.state && history.state.rvPath) || "";
    // a tab of the bar tapped on a screen of Mais: once back on the menu, the tab in its place
    const to = this._afterPop;
    this._afterPop = null;
    if (to != null) this._go(to, true);
  }

  _openSheet(sheet, form = null) {
    const wasOpen = !!this._sheet;
    this._sheet = sheet;
    this._form = form;
    this._falta = "";
    this._guardaAbriu(); // 2.108.0: o que era, para perguntar antes de fechar sem salvar
    // 2.110.0: no computador, o foco vai para a janela (não para um campo: o Tab seguinte é o primeiro dela), e não fica
    // na tela de trás
    if (!wasOpen && matchMedia("(hover: hover) and (pointer: fine)").matches)
      this.updateComplete.then(() => {
        const sh = this.renderRoot && this.renderRoot.querySelector(".sheet");
        if (sh) sh.focus({ preventScroll: true });
      });
    if (!wasOpen) {
      try {
        history.pushState({ ...(history.state || {}), rvSheet: true }, "");
      } catch (e) {
        /* ignore */
      }
    }
  }

  _closeSheet(silent = false) {
    if (!this._sheet) return;
    this._stopVoice();
    this._chatStop();
    const sub = !!this._parentSheet && !!(history.state && history.state.rvSub);
    const passo = !!(history.state && history.state.rvStep);
    const sobra = this._sobra && !passo && !sub;
    this._sobra = false;
    this._parentSheet = null;
    this._passo = false;
    this._sheet = null;
    this._form = null;
    if (history.state && history.state.rvSheet) {
      if (silent) history.replaceState({ ...history.state, rvSheet: false, rvSub: false, rvStep: false, rvOver: false }, "");
      else history.go(-((sub ? 2 : 1) + (passo || sobra ? 1 : 0) + (history.state.rvOver ? 1 : 0))); // the entry of the microphone or of the clip goes too
    }
  }

  /** 2.114.1 (o dono, no MemorIA: "quando clico em voltar deve voltar mas ele fecha a tela de novo"): no Ler com IA, o Colar
   *  mensagem e as fotos ganham uma entrada no histórico (rvStep); o Voltar e a seta voltam para as opções. Aberto do Novo
   *  item, não: ali o Voltar volta para ele. */
  _passoEntra(troca = false) {
    if (this._sheet !== "import" || this._parentSheet || (history.state && history.state.rvStep)) return;
    // 2.114.3: depois da câmera, a entrada dela vira a do passo (troca), sem voltar e pôr outra: uma entrada posta logo depois
    // de um Voltar, sem um toque novo, o Chrome pula, e o Voltar fechava a janela
    const st = { ...(history.state || {}), rvStep: true, rvOver: false, rvCam: false };
    try {
      if (troca || this._sobra) history.replaceState(st, "");
      else history.pushState(st, "");
      this._passo = true;
    } catch (e) {
      /* ignore */
    }
    this._sobra = false;
  }

  /** 2.114.3: desistiu da escolha da foto depois da câmera (o Escolher foto dela): a entrada que sobrou da câmera sai. */
  _sobraSai() {
    if (!this._sobra) return;
    this._sobra = false;
    if (history.state && history.state.rvSheet && !history.state.rvStep && !history.state.rvSub) history.back();
  }

  /** 2.114.0: uma janela aberta de dentro de outra (o Colar mensagem, as fotos e o Digitalizar do Novo item): o Voltar, o X
   *  e o Cancelar voltam para a de baixo (o PADROES.md: "Uma janela aberta de dentro de outra volta para ela"). */
  _openSubSheet(sheet, form, troca = false) {
    if (!this._sheet) return this._openSheet(sheet, form);
    this._parentSheet = { sheet: this._sheet, form: this._form, guarda: this._guarda };
    this._sheet = sheet;
    this._form = form;
    this._falta = "";
    this._guardaAbriu();
    // troca: a entrada da câmera (que já saiu da tela) vira a desta janela, sem entrada nova
    const st = { ...(history.state || {}), rvSheet: true, rvSub: true, rvOver: false, rvCam: false };
    try {
      if (troca || this._sobra) history.replaceState(st, "");
      else history.pushState(st, "");
    } catch (e) {
      /* ignore */
    }
    this._sobra = false;
  }

  /** As fotos e a câmera do Novo item: o Ler com IA abre por cima dele (o Voltar volta); fora dele, o de sempre. */
  _importDaqui(troca = false) {
    const f = this._form;
    if (this._sheet === "item" && f && f.mode === "add") return this._openImport(f.target, "pick", true, troca);
    return this._openImport(null, "pick");
  }

  /** O X, o Cancelar, o toque fora e o Esc: numa janela aberta de dentro de outra, volta para ela; senão, o de sempre. */
  _fechar() {
    if (this._sheet === "crono") return this._cronoFechar(); // 2.153.0: a janela da CronologIA fecha por ela
    if (this._parentSheet && history.state && history.state.rvSub && !this._mudou()) {
      const pai = this._parentSheet;
      const over = !!history.state.rvOver;
      this._stopVoice();
      this._chatStop();
      this._parentSheet = null;
      this._sheet = pai.sheet;
      this._form = pai.form;
      this._guarda = pai.guarda;
      if (over) this._overPop = true; // o popstate do go(-2) não fecha mais nada
      history.go(over ? -2 : -1);
      return;
    }
    return super._fechar();
  }

  _goAiSettings() {
    this._closeSheet(true);
    this._go("/config");
    this.updateComplete.then(() => {
      const el = this.renderRoot.querySelector("#leitura-ia");
      if (el) el.scrollIntoView({ block: "start", behavior: "smooth" });
    });
  }

  _toggleMenu() {
    this.dispatchEvent(new CustomEvent("hass-toggle-menu", { bubbles: true, composed: true }));
  }

  _openInHA(path) {
    this._closeSheet(true);
    if (this.env && this.env.openInHA) return this.env.openInHA(path);
    history.pushState(null, "", path);
    window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: false } }));
  }

  // ------------------------------------------------------------ feedback

  _haptic(type) {
    if (this.env && this.env.haptic) return this.env.haptic(type);
    window.dispatchEvent(new CustomEvent("haptic", { detail: type }));
  }

  // ------------------------------------------------------------ recurring

  _subscribeRules() {
    if (!this.hass || !this.hass.connection) return;
    this._rulesUnsub = this.hass.connection
      .subscribeMessage((ev) => (this._rules = (ev && ev.rules) || []), { type: "resolvia/recurring/subscribe" })
      .then((unsub) => {
        this._rulesOk = true;
        return unsub;
      })
      .catch(() => {
        this._rulesOk = false;
        return null;
      });
  }

  /**
   * 2.148.14 (a revisão completa de 9/12): uma ferramenta do CorrerIA gravou (as opções, os pontos, o cômodo, as fotos):
   * a tela aberta lê de novo o que guarda, uma vez depois da última (as tarefas e as repetições já chegam sozinhas).
   */
  _subscribeData() {
    if (!this.hass || !this.hass.connection) return;
    this._dataUnsub = this.hass.connection.subscribeMessage(() => this._dadosMudaram(), { type: "resolvia/data/subscribe" }).catch(() => null);
  }

  _dadosMudaram() {
    clearTimeout(this._dadosTimer);
    this._dadosTimer = setTimeout(() => {
      this._loadPrefs();
      this._loadPoints();
      this._loadRooms();
      this._loadExternal();
      this._loadPassos(); // 2.188.0
      this._loadPhotos();
    }, 300);
  }

  /** Mais › Configurações › Opções › Repetição: automatic repetition on (unset: on when there are rules, like the server). */
  _repeatOn() {
    const v = this._app("repeat_on", undefined);
    return v === undefined ? this._rules.length > 0 : v === true;
  }

  _ruleFor(listId, item) {
    if (!item || !this._repeatOn()) return null;
    return (
      this._rules.find((r) => r.entity_id === listId && r.uid && r.uid === item.uid) ||
      (item.status !== "completed" && this._rules.find((r) => r.entity_id === listId && !r.uid && r.match === item.summary)) ||
      null
    );
  }

  _everyLabel(days) {
    if (days === 1) return "todo dia";
    if (days === 7) return "toda semana";
    if (days === 14) return "a cada 2 semanas";
    if (days === 30) return "todo mês";
    return `a cada ${days} dias`;
  }

  _returnLabel(ms) {
    const d = new Date(ms);
    const info = dueInfo(ymd(d));
    if (!info) return "";
    if (info.diff <= 0) return "hoje";
    if (info.diff === 1) return "amanhã";
    if (info.diff < 7) return info.text.toLowerCase();
    return info.text;
  }

  _reopenAt(days, from = Date.now()) {
    const d = new Date(from);
    return new Date(d.getFullYear(), d.getMonth(), d.getDate() + days).getTime();
  }

  _setRule(entityId, { uid, summary, days, tipo, dias, dia, mes, cada, desde, uteis }) {
    if (!this._rulesOk) return Promise.resolve();
    return this.hass
      .callWS({ type: "resolvia/recurring/set", entity_id: entityId, uid: uid || undefined, summary, days: days || null, tipo, dias, dia, mes, cada, desde, uteis: !!uteis })
      .catch((e) => naoSalvou(this, e, "a repetição", semConexao(e) ? "" : "Não consegui salvar a repetição"));
  }

  _showToast(text, action = null) {
    clearTimeout(this._toastTimer);
    this._toast = { text, action, id: Date.now() };
    this._toastTimer = setTimeout(() => (this._toast = null), action ? 4500 : Math.min(8000, Math.max(2600, text.length * 55)));
  }

  // ------------------------------------------------------------ actions

  async _toggle(list, item) {
    if (!has(list.features, F.UPDATE)) return;
    const key = keyOf(item);
    const completing = !isDone(item);
    const status = completing ? "completed" : "needs_action";
    this._haptic(completing ? "success" : "light");
    if (completing) {
      clearTimeout(this._recent.get(key));
      this._recent.set(
        key,
        setTimeout(() => {
          this._recent.delete(key);
          this.requestUpdate();
        }, 950),
      );
    } else {
      clearTimeout(this._recent.get(key));
      this._recent.delete(key);
    }
    // 2.184.0 (RE-R03): sem conexão, a marca fica guardada no aparelho e vai quando ela voltar (fila.js)
    const antes = this._tiraMarca(list.id, key);
    this._patchItem(list.id, key, { status });
    if (this._semSinal() && this._marcaNaFila(list, item, status, antes)) return;
    let guardou = false;
    const ok = await this._call("update_item", { item: key, status }, list.id, (err) => (guardou = deRede(err) && this._marcaNaFila(list, item, status, antes, err.code === "timeout")));
    if (guardou) return;
    if (!ok) {
      this._patchItem(list.id, key, { status: item.status });
      return;
    }
    // os pontos de agora (a IA do CorrerIA pode ter posto ou tirado depois de a tela abrir): com os de antes, a tarefa
    // que ganhou pontos pela IA era concluída sem eles; sem resposta, os de antes
    const ptsAntes = this._pts;
    await this._loadPoints();
    if (!this._pts) this._pts = ptsAntes;
    const points = this._pointsOf(list.id, item.summary, item.uid);
    const mirrored = this._mirrored(list.id, item.uid);
    if (completing) {
      const rule = this._ruleFor(list.id, item);
      const back = rule ? ` · ${this._voltaTexto(rule, item)}` : "";
      const undo = {
        label: "Desfazer",
        run: async () => {
          this._patchItem(list.id, key, { status: "needs_action" });
          if (!(await this._call("update_item", { item: key, status: "needs_action" }, list.id, true))) return this._patchItem(list.id, key, { status });
          if (points || mirrored) this._takePoints(list, item);
        },
      };
      if (points) this._givePoints(list, item, `Concluído: ${clip(item.summary, 18)}`, undo);
      else this._showToast(`Concluído: ${clip(item.summary, rule ? 22 : 30)}${back}${mirrored ? " · volta com a próxima data" : ""}`, undo);
    } else if (points || mirrored) this._takePoints(list, item);
  }

  /** A lista de um item novo: a pedida, a última usada ou a primeira que aceita itens novos ("": nenhuma). */
  _listaPraNovo(listId) {
    const pedida = listId && this._list(listId);
    if (pedida && has(pedida.features, F.CREATE)) return listId;
    const candidates = this._visible().filter((l) => has(l.features, F.CREATE) && !l.unavailable);
    const last = store.get(LAST_LIST_KEY, null);
    const l = candidates.find((x) => x.id === last) || candidates[0];
    return l ? l.id : "";
  }

  _ultimaLista(id) {
    store.set(LAST_LIST_KEY, id);
  }

  _openAdd(listId, extra = {}) {
    const target = this._listaPraNovo(listId);
    if (!target) {
      // 2.175.0 (RE-T04): sem nenhuma lista, o primeiro passo é criar uma (a janela aberta por outro app só avisa)
      if (!this._janela && this._addLista(this._view())) return this._newList();
      this._showToast("Nenhuma lista aceita itens novos");
      return;
    }
    this._openSheet("item", {
      mode: "add",
      listId: target,
      target,
      summary: "",
      description: "",
      date: null,
      time: null,
      ...this._repForm(null),
      room: null,
      // 2.175.0: também os cômodos, os pontos e os anexos contam na pergunta antes de fechar sem salvar (guarda.js)
      rooms: extra.room ? [extra.room] : [],
      equips: [],
      ext: null,
      points: 0,
      photos: [],
      passos: [],
      ...extra,
    });
    this.updateComplete.then(() => {
      const ta = this.renderRoot.querySelector(".sheet textarea");
      if (ta) ta.focus({ preventScroll: true }); // 2.84.1: sem pedir rolagem (a janela ainda está subindo)
    });
  }

  // ------------------------------------------------------------ import (message / photos / scan)

  _aiInfo() {
    return this._aiState || (this.hass && this.hass.resolvia && this.hass.resolvia.ai) || { ready: false, images: false, entities: [] };
  }

  /** Mais › Configurações › Integrações › IA: which AI Home Assistant gives the app, and if it is ready. */
  async _refreshAi(force = true) {
    const r = this.hass && this.hass.resolvia;
    if (!r || !r.aiStatus) return;
    if (!force && Date.now() - this._aiAt < 60000) return;
    this._aiChecking = true;
    this.requestUpdate();
    try {
      this._aiState = await r.aiStatus();
    } catch (err) {
      this._aiState = { ...this._aiInfo(), ready: false, images: false, reason: porque(err) };
    }
    this._aiAt = Date.now();
    this._aiChecking = false;
    this.requestUpdate();
  }

  /** 2.73.0: key ai_entity (for conversing and reading text) or ai_photos (for photos and PDFs; none: the same). */
  async _chooseAi(id, key = "ai_entity") {
    await this._saveAppPrefs({ [key]: id || null });
    await this._refreshAi();
    this._showToast("IA do app atualizada");
  }

  /** Mais › Configurações › Integrações › Uso da IA: the calls counted by the server (uso_ia.json). */
  async _loadUsage() {
    if (!this.hass || !this.hass.resolvia) return;
    try {
      this._usage = await this.hass.callWS({ type: "resolvia/ai/usage" });
      this._usageErro = "";
    } catch (err) {
      this._usageErro = naoVeio(err, "ResolvIA"); // o que já tinha chegado continua na tela
    }
    this.requestUpdate();
  }

  /** 2.185.0, Mais › Sobre › Novidades da versão: o CHANGELOG.md da imagem, pelo servidor; sem a resposta, o cartão não aparece. */
  async _loadNovidades() {
    if (this._novidades || !this.hass) return;
    try {
      this._novidades = (await this.hass.callWS({ type: "resolvia/novidades" })).versoes;
    } catch (e) {
      return; // na próxima vez que o Sobre abrir
    }
    this.requestUpdate();
  }

  _renderUsage() {
    const ai = this._aiInfo();
    const head = this._secHead("chart-column", "Uso da IA", "Quantas vezes o app usou a IA, dia a dia.");
    // 2.176.0 (RE-T36): sem a resposta do app, o «Carregando…» não acabava
    if (this._usageErro && !this._usage) {
      return html`<div class="panel uso-panel nao-veio" id="uso-ia">${head}<p>${this._usageErro}</p><button type="button" class="btn outline" @click=${() => { this._usageErro = ""; this.requestUpdate(); this._loadUsage(); }}>${icon("rotate-ccw")}Tentar de novo</button></div>`;
    }
    return usagePanel({
      u: this._usage,
      day: this._usageDay,
      onDay: (d) => ((this._usageDay = d), this.requestUpdate()),
      head,
      app: "ResolvIA",
      using: [ai.using && ai.using.id, ai.photos && ai.photos.id], // a de conversar e a de ler fotos: o consumo de cada uma
      names: Object.fromEntries((ai.entities || []).map((e) => [e.id, e.name])),
      kinds: USO_NOMES,
    });
  }

  /** Mais › Configurações › Opções › Controlar prazos: off, no deadline field and Sugestões without what is due. */
  _dueOn() {
    return !this._app("due_off", false);
  }

  /** Mais › Configurações › Opções › Exibição › Observações: off hides that field (unless the item already has notes). */
  _notesOn() {
    return !this._app("notes_off", false);
  }

  /** Mais › Configurações › Integrações › Usar IA: off hides the import from messages and photos. */
  _aiOn() {
    return !this._app("ai_off", false);
  }

  _canImport() {
    return this._aiOn() && !!(this.hass && this.hass.resolvia && this.hass.resolvia.extract);
  }

  _importTarget(listId) {
    const ok = (id) => {
      const l = id && this._list(id);
      return l && has(l.features, F.CREATE) && !l.unavailable ? id : null;
    };
    const candidates = this._visible().filter((l) => has(l.features, F.CREATE) && !l.unavailable);
    return ok(listId) || ok(store.get(LAST_LIST_KEY, null)) || (candidates[0] && candidates[0].id) || null;
  }

  /** start: "pick" | "text" | "photos" | "scan". Photos/scan open the file chooser right away. sub: aberta de dentro do
   *  Novo item (o Voltar volta para ele). */
  _openImport(listId, start = "pick", sub = false, troca = false) {
    const target = this._importTarget(listId);
    if (!target) {
      this._showToast("Nenhuma lista aceita itens novos");
      return;
    }
    this._releaseImages();
    this._importToken = 0;
    this[sub ? "_openSubSheet" : "_openSheet"]("import", {
      target,
      step: start === "text" ? "text" : start === "voice" ? "voice" : "pick",
      rec: start === "voice" ? "starting" : "off",
      text: "",
      images: [],
      items: [],
      provider: null,
      error: null,
      note: null,
    }, troca);
    if (start === "photos") this._pickFiles("photos");
    if (start === "scan") this._openCamera();
    if (start === "text") this._focusImportText();
    if (start === "voice") this.updateComplete.then(() => this._startVoice());
  }

  // ------------------------------------------------------------ Falar

  /** Whether Falar works here (the speech-to-text of Home Assistant). */
  async _loadVoice(fresh = false) {
    try {
      this._voice = await this.hass.resolvia.voiceStatus(fresh);
    } catch (err) {
      this._voice = { ready: false, fora: true, reason: porque(err) };
    }
    this.requestUpdate();
  }

  /** Mais › Configurações › Integrações › Falar: the speech-to-text the app uses ("" = the voice assistant's). */
  async _chooseVoice(id) {
    await this._saveAppPrefs({ voice_engine: id || null });
    await this._loadVoice(true);
    this._showToast("Fala para texto atualizada");
  }

  _renderVoicePanel() {
    const v = this._voice;
    const sel = this._app("voice_engine", "") || "";
    const opts = (v && v.options) || [];
    const checking = !v || this._voiceChecking;
    const tone = checking ? "off" : v.ready && !v.missing ? "ok" : v.ready ? "warn" : "bad";
    // 2.177.0: o Home Assistant só não respondeu: o cartão diz isso, com o Tentar de novo (dizia «Sem fala para texto»)
    const fora = !checking && !v.ready && v.fora;
    const [, oque, fazer] = (fora && v.reason.match(/^(.+?)\. (.+)$/)) || [];
    const title = checking ? "Verificando…" : v.ready ? "Pronto para ouvir" : oque || "Sem fala para texto";
    const detail = checking
      ? ""
      : v.ready
        ? `Transcreve com ${v.name}.${v.missing ? " O escolhido não foi encontrado: usando o automático." : ""}`
        : fazer || v.reason || "";
    const again = async () => {
      this._voiceChecking = true;
      this.requestUpdate();
      await this._loadVoice(true);
      this._voiceChecking = false;
      this.requestUpdate();
    };
    return html`<div class="panel" id="falar">
      ${this._secHead("mic", "Falar", "Quem transforma a sua fala em texto, na Conversa.")}
      <div class="ai-state ${tone}"><span class="dot"></span><div><b>${title}</b>${detail ? html`<span>${detail}</span>` : nothing}</div></div>
      ${opts.length || sel
        ? html`<label class="field">
            <span class="flabel">${icon("mic", "lbl-ic")}Fala para texto</span>
            <select class="select" aria-label="Fala para texto" @change=${(e) => this._chooseVoice(e.target.value)}>
              <option value="" ?selected=${!sel}>Automático${v && v.auto ? `: ${v.auto.name}` : ""}</option>
              ${opts.map((o) => html`<option value=${o.id} ?selected=${o.id === sel}>${o.name}</option>`)}
              ${sel && !opts.some((o) => o.id === sel) ? html`<option value=${sel} selected>${sel === "correria.gemini" ? "Gemini (pelo CorrerIA)" : sel} (não encontrado)</option>` : nothing}
            </select>
            ${sel === "correria.gemini" && v && !v.missing
              ? html`<span class="field-hint">${icon("info")}<span>O áudio vai para o Google. No nível grátis, o Google usa o áudio para melhorar os produtos dele.</span></span>`
              : nothing}
          </label>`
        : nothing}
      <div class="ai-actions"><button class="btn outline" ?disabled=${checking} @click=${again}>${icon("rotate-ccw")}${fora ? "Tentar de novo" : "Verificar de novo"}</button></div>
      ${v && !v.ready && !v.fora
        ? html`<div class="steps-box">
            <b>Como configurar</b>
            <ol class="steps">
              <li>Com o <a class="site" href="https://www.nabucasa.com/" target="_blank" rel="noopener noreferrer">Home Assistant Cloud</a>, a fala para texto já vem pronta.</li>
              <li>Sem ele, instale o app Whisper e aceite a integração que o Home Assistant oferecer. Ele é de graça e roda em casa.</li>
              <li>Volte aqui, toque em Verificar de novo e escolha o motor na lista.</li>
            </ol>
          </div>`
        : nothing}
    </div>`;
  }

  /** Falar, at the top right of the screens: speak the items, they are separated, you check and add.
   *  Mais › Configurações › Integrações › Usar IA off: no Falar. */
  _renderMicBtn(listId = null) {
    if (!this._aiOn() || !this._voice || !this._voice.ready) return nothing;
    return html`<button class="mic-top" aria-label="Falar: adicionar itens falando" title="Falar" @click=${() => this._openImport(listId, "voice")}>${icon("mic")}<span class="top-lbl">Falar</span></button>`;
  }

  async _startVoice() {
    if (this._rec || !this._form) return;
    this._setForm({ step: "voice", rec: "starting", secs: 0, level: 0, error: null, heard: "" });
    const rec = new Recorder((lvl) => (this._voiceLevel = lvl));
    this._rec = rec;
    try {
      await rec.start();
    } catch (err) {
      rec.cancel();
      if (this._rec === rec) this._rec = null;
      if (this._form && this._form.step === "voice") this._setForm({ rec: "off", error: micError(err) });
      return;
    }
    if (this._rec !== rec || !this._form || this._form.step !== "voice") return rec.cancel();
    this._setForm({ rec: "on" });
    clearInterval(this._recTimer);
    this._recTimer = setInterval(() => {
      if (this._rec !== rec) return clearInterval(this._recTimer);
      const secs = rec.seconds();
      this._setForm({ secs, level: this._voiceLevel || 0 });
      if (secs >= VOICE_MAX_S) this._finishVoice();
    }, 120);
  }

  _stopVoice() {
    clearInterval(this._recTimer);
    if (this._rec) this._rec.cancel();
    this._rec = null;
  }

  async _finishVoice() {
    const rec = this._rec;
    if (!rec) return;
    clearInterval(this._recTimer);
    this._rec = null;
    const pcm = rec.stop();
    if (pcm.length < VOICE_RATE * 0.4) {
      this._setForm({ rec: "off", error: "Não ouvi nada. Toque no microfone e fale." });
      return;
    }
    const token = (this._importToken = (this._importToken || 0) + 1);
    this._setForm({ step: "loading", error: null, prevStep: "voice", loadingText: "Transcrevendo o que você disse…" });
    try {
      const r = await this.hass.resolvia.voiceText(pcm);
      if (this._importToken !== token || !this._form) return;
      this._setForm({ text: r.text, heard: r.text });
      this._readText();
    } catch (err) {
      if (this._importToken !== token || !this._form) return;
      this._setForm({ step: "voice", rec: "off", error: porque(err, "Não consegui transcrever. Tente de novo.") });
    }
  }

  _renderVoiceStep(head) {
    const f = this._form;
    const v = this._voice || {};
    const on = f.rec === "on";
    const mm = Math.floor((f.secs || 0) / 60);
    const ss = String(Math.floor((f.secs || 0) % 60)).padStart(2, "0");
    const target = this._list(f.target);
    return html`
      ${head("Falar")}
      <div class="voice ${on ? "on" : ""}">
        <button class="voice-mic" style="--lvl:${on ? (f.level || 0).toFixed(2) : 0}" aria-label=${on ? "Pronto: enviar o que falei" : "Começar a falar"} @click=${() => (on ? this._finishVoice() : this._startVoice())}>
          <span class="voice-ring"></span>${icon(on ? "check" : "mic")}
        </button>
        <div class="voice-state">${on ? html`<b>Ouvindo…</b> <span class="voice-time">${mm}:${ss}</span>` : f.rec === "starting" ? "Abrindo o microfone…" : "Toque no microfone e fale"}</div>
        <p class="voice-hint">${on ? "Toque de novo quando terminar." : html`Por exemplo: <i>“Comprar pilhas, trocar a lâmpada da sala e ligar para o encanador”</i>.`}</p>
        ${target ? html`<p class="voice-hint">Vai para <b>${target.name}</b>. Você troca a lista na revisão.</p>` : nothing}
      </div>
      ${f.error ? html`<div class="imp-error">${icon("circle-alert")}<span>${f.error}</span></div>` : nothing}
      ${v.ready ? nothing : html`<p class="sheet-note">${v.reason || ""}</p>`}
      <div class="sheet-actions">
        <button class="btn primary" ?disabled=${!on} @click=${() => this._finishVoice()}>${icon("sparkles")}Pronto</button>
      </div>
    `;
  }

  _focusImportText() {
    this.updateComplete.then(() => {
      const ta = this.renderRoot.querySelector(".sheet textarea");
      if (ta) ta.focus({ preventScroll: true }); // 2.84.1: sem pedir rolagem (a janela ainda está subindo)
    });
  }

  _pickFiles(kind) {
    const input = this.renderRoot.querySelector(kind === "scan" ? "#rv-scan" : "#rv-photos");
    if (!input) return;
    input.value = "";
    input.click();
  }

  _releaseImages() {
    const f = this._form;
    if (f && f.images) for (const img of f.images) if (img.url) URL.revokeObjectURL(img.url);
  }

  /**
   * The Home Assistant Android app (2026.10.x and older) drops selections made
   * with `multiple` and ignores `capture`, so it gets one photo at a time and
   * our own camera screen instead.
   */
  /** Whether this page may use the camera (not over http://: the browser and the HA app refuse it). */
  _camOk() {
    return !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia);
  }

  _isHaAndroid() {
    return /Home Assistant\//.test(navigator.userAgent) && /Android/.test(navigator.userAgent);
  }

  async _onFiles(ev) {
    // 2.71.0: a PDF too (Escolher fotos ou PDF), as it is; one PDF goes alone
    const isPdf = (f) => f.type === "application/pdf" || /\.pdf$/i.test(f.name || "");
    let files = [...(ev.target.files || [])].filter((f) => !f.type || f.type.startsWith("image/") || isPdf(f)).slice(0, 6);
    ev.target.value = "";
    if (files.some(isPdf)) files = [files.find(isPdf)];
    if (!files.length) return this._sobraSai();
    if (this._sheet !== "import") this._importDaqui();
    const appending = this._form.step === "review";
    this._setForm({ step: "loading", error: null, loadingText: "Preparando as fotos…", prevStep: appending ? "review" : "pick" });
    const images = [];
    for (const file of files) {
      if (isPdf(file)) {
        const { files: got } = await chatFiles([file]);
        if (got[0]) images.push({ mime: "application/pdf", data: got[0].data, url: "", pdf: true, nome: got[0].nome });
      } else images.push(await prepareImage(file));
    }
    this._readImages(images, appending);
  }

  /** Send photos to the AI. With `appending`, items found are added to the ones under review. */
  _readImages(images, appending) {
    if (this._sheet !== "import" || !images.length) return;
    if (!appending) this._passoEntra(); // 2.114.1: o Voltar volta para as opções
    const all = appending ? [...(this._form.images || []), ...images] : (this._releaseImages(), images);
    this._setForm({
      step: "loading",
      images: all,
      prevStep: appending ? "review" : "pick",
      loadingText: images.some((i) => i.pdf) ? "Lendo o PDF com IA…" : images.length > 1 ? `Lendo ${images.length} fotos com IA…` : "Lendo a foto com IA…",
    });
    this._runExtract({ images, appending });
  }

  async _runExtract({ text, images, appending = false }) {
    const token = (this._importToken = Date.now());
    const target = this._list(this._form.target);
    const live = () => token === this._importToken && this._sheet === "import";
    const keep = appending ? this._form.items || [] : [];
    const merge = (found, lists = [], rooms = [], equips = []) => {
      const seen = new Set(keep.map((i) => i.text.trim().toLowerCase()));
      // the room of the equipment, when the AI gave the equipment but no room
      const roomOf = (eq, room) => room || (eq && this._roomsOn() && (this._equipOf(eq) || {}).comodo) || null;
      const fresh = found.map((t, k) => ({ text: t, on: true, list: lists[k] || null, room: roomOf(equips[k], rooms[k]), equip: equips[k] || null })).filter((it) => !seen.has(it.text.trim().toLowerCase()));
      return [...keep, ...fresh];
    };
    try {
      const res = await this.hass.resolvia.extract({
        text,
        images: images ? images.map(({ data, mime }) => ({ data, mime })) : undefined,
        list_name: target ? target.name : undefined,
        // the AI picks the list of each item among these
        lists: this._importTargets().map((l) => ({ id: l.id, name: l.name })),
      });
      if (!live()) return;
      const found = res.items || [];
      if (!found.length) {
        const msg = text ? "Não encontrei itens nessa mensagem." : "Não consegui achar itens nessa foto. Tente mais de perto e com boa luz.";
        if (appending) this._setForm({ step: "review", note: msg });
        else this._setForm({ step: text ? "text" : "pick", error: msg });
        return;
      }
      this._haptic("success");
      this._setForm({ step: "review", items: merge(found, res.lists || [], res.rooms || [], res.equips || []), provider: res.provider || null, note: null, error: null });
    } catch (err) {
      if (!live()) return;
      if (text) {
        const local = parseListText(text);
        if (local.length) {
          this._setForm({
            step: "review",
            items: merge(local),
            provider: "local",
            note: "A IA não respondeu, então separei por linhas e vírgulas.",
          });
          return;
        }
      }
      const nao = porque(err, "A IA não respondeu. Tente de novo.");
      if (appending) this._setForm({ step: "review", note: nao });
      else this._setForm({ step: text ? "text" : "pick", error: nao });
    }
  }

  // ------------------------------------------------------------ camera ("Digitalizar com IA")

  async _openCamera(opts = {}) {
    const md = navigator.mediaDevices;
    // 2.71.0: from the clip of the Conversa (Tirar foto), the photos go to the chat
    const chat = !!opts.chat;
    const fotos = !!opts.fotos; // 2.94.0: o Tirar foto das fotos da tarefa
    const appending = !chat && !fotos && !!(this._form && this._form.step === "review");
    if (!md || !md.getUserMedia) {
      // http:// (not the https address): the browser does not let a page use the camera. Say so
      // instead of opening the gallery as if it were the camera.
      this._cam = {
        status: "error",
        shots: [],
        chat,
        fotos,
        appending,
        flash: 0,
        error: window.isSecureContext === false
          ? "A câmera não abre aqui. Escolha uma foto."
          : "Este navegador não deixa o app usar a câmera. Escolha uma foto: dá para tirar na hora pela câmera do celular e depois escolher.",
      };
      try {
        history.pushState({ ...(history.state || {}), rvCam: true }, "");
      } catch (e) {
        /* ignore */
      }
      return;
    }
    this._cam = { status: "starting", shots: [], torch: false, torchOk: false, appending, chat, fotos, flash: 0 };
    try {
      history.pushState({ ...(history.state || {}), rvCam: true }, "");
    } catch (e) {
      /* ignore */
    }
    try {
      const stream = await md.getUserMedia({
        audio: false,
        video: { facingMode: { ideal: "environment" }, width: { ideal: 1920 }, height: { ideal: 1440 } },
      });
      if (!this._cam) {
        stream.getTracks().forEach((t) => t.stop());
        return;
      }
      this._stream = stream;
      const track = stream.getVideoTracks()[0];
      const caps = track && track.getCapabilities ? track.getCapabilities() : {};
      this._cam = { ...this._cam, status: "live", torchOk: !!caps.torch };
      await this.updateComplete;
      const video = this.renderRoot.querySelector(".cam video");
      if (video) {
        video.srcObject = stream;
        video.play().catch(() => {});
      }
    } catch (err) {
      if (!this._cam) return;
      const denied = err && (err.name === "NotAllowedError" || err.name === "SecurityError");
      this._cam = {
        ...this._cam,
        status: "error",
        error: denied
          ? "Sem permissão para usar a câmera. Libere a câmera para o app do Home Assistant nas configurações do celular, ou escolha uma foto."
          : "Não consegui abrir a câmera. Você pode escolher uma foto da galeria.",
      };
    }
  }

  _stopStream() {
    if (this._stream) this._stream.getTracks().forEach((t) => t.stop());
    this._stream = null;
  }

  _closeCamera(fromHistory = false) {
    if (!this._cam) return;
    this._stopStream();
    const shots = this._cam.shots || [];
    if (!this._cam.used) for (const s of shots) URL.revokeObjectURL(s.url);
    this._cam = null;
    if (!fromHistory && history.state && history.state.rvCam) history.back();
  }

  async _toggleTorch() {
    const track = this._stream && this._stream.getVideoTracks()[0];
    if (!track) return;
    const on = !this._cam.torch;
    try {
      await track.applyConstraints({ advanced: [{ torch: on }] });
      this._cam = { ...this._cam, torch: on };
    } catch (e) {
      this._cam = { ...this._cam, torchOk: false };
    }
  }

  async _shoot() {
    const video = this.renderRoot.querySelector(".cam video");
    if (!video || !video.videoWidth || !this._cam || this._cam.shots.length >= 6) return;
    const max = 1800;
    const scale = Math.min(1, max / Math.max(video.videoWidth, video.videoHeight));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(video.videoWidth * scale);
    canvas.height = Math.round(video.videoHeight * scale);
    canvas.getContext("2d").drawImage(video, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.86));
    if (!blob || !this._cam) return;
    const shot = await prepareImage(blob, max);
    this._haptic("light");
    this._cam = { ...this._cam, shots: [...this._cam.shots, shot], flash: Date.now() };
  }

  _useShots() {
    if (!this._cam || !this._cam.shots.length) return;
    const shots = this._cam.shots;
    const appending = this._cam.appending;
    const chat = this._cam.chat;
    const fotos = this._cam.fotos;
    this._cam = { ...this._cam, used: true };
    // 2.114.2: do Novo item, a entrada da câmera vira a do Ler com IA (sem voltar e pôr outra)
    if (!chat && !fotos && this._sheet === "item" && this._form && this._form.mode === "add" && history.state && history.state.rvCam) {
      this._closeCamera(true);
      this._importDaqui(true);
      return this._readImages(shots, false);
    }
    // 2.114.3: no Ler com IA, a entrada da câmera vira a do passo, e o Voltar volta para as opções
    if (!chat && !fotos && !appending && this._sheet === "import" && !this._parentSheet && history.state && history.state.rvCam && !history.state.rvStep) {
      this._closeCamera(true);
      this._passoEntra(true);
      return this._readImages(shots, false);
    }
    this._closeCamera();
    if (chat) return this._chatAddShots(shots);
    if (fotos) return this._addTaskShots(shots); // 2.94.0: o Tirar foto da tarefa
    if (this._sheet !== "import") this._openImport(null, "pick");
    this._readImages(shots, appending && this._form.step === "review");
  }

  _cameraFallback() {
    const appending = this._cam && this._cam.appending;
    if (this._cam && this._cam.chat) {
      this._closeCamera();
      return this._chatAttach("fotos");
    }
    if (this._cam && this._cam.fotos) {
      this._closeCamera();
      return this._taskPhotoInput();
    }
    // 2.114.3: no Novo item e no Ler com IA, a entrada da câmera fica para a escolha da foto (a janela ou o passo a troca);
    // desistindo, sai (_sobraSai)
    const daqui = (this._sheet === "item" && this._form && this._form.mode === "add") || (this._sheet === "import" && !this._parentSheet);
    if (!appending && daqui && history.state && history.state.rvCam && !history.state.rvStep) {
      this._closeCamera(true);
      try {
        history.replaceState({ ...history.state, rvCam: false }, "");
        this._sobra = true;
      } catch (e) {
        /* ignore */
      }
      return this._pickFiles("scan");
    }
    this._closeCamera();
    if (appending && this._form) this._setForm({ step: "review" });
    this._pickFiles("scan");
  }

  _renderCamera() {
    const c = this._cam;
    if (!c) return nothing;
    const n = c.shots.length;
    return html`
      <div class="cam" role="dialog" aria-label=${c.chat || c.fotos ? "Tirar foto" : "Digitalizar com IA"}>
        <video playsinline muted autoplay></video>
        ${c.flash ? html`<div class="cam-flash" .key=${c.flash}></div>` : nothing}
        <div class="cam-top">
          <button class="cam-btn" aria-label="Fechar" @click=${() => this._closeCamera()}>${icon("x")}</button>
          <span class="cam-title">${c.chat || c.fotos ? "Tirar foto" : "Digitalizar com IA"}</span>
          ${c.torchOk
            ? html`<button class="cam-btn ${c.torch ? "on" : ""}" aria-label="Lanterna" @click=${() => this._toggleTorch()}>${icon("zap")}</button>`
            : html`<span class="cam-btn ghost"></span>`}
        </div>
        ${c.status === "error"
          ? html`<div class="cam-msg">
              ${icon("camera")}
              <p>${c.error}</p>
              <button class="btn primary" @click=${() => this._cameraFallback()}>${icon("images")}Escolher foto</button>
            </div>`
          : html`<div class="cam-frame"><i></i><i></i><i></i><i></i></div>
              <p class="cam-hint">${c.status === "starting" ? "Abrindo a câmera…" : n ? `${c.fotos ? plural(n, "foto", "fotos") : plural(n, "página", "páginas")}. Fotografe outra ou toque em Pronto.` : c.fotos ? "Enquadre e toque no botão" : "Enquadre a lista e toque no botão"}</p>`}
        <div class="cam-bottom">
          <div class="cam-shots">${c.shots.slice(-3).map((s) => html`<img src=${s.url} alt="" width="44" height="44" decoding="async" />`)}${n > 3 ? html`<span>+${n - 3}</span>` : nothing}</div>
          <button class="cam-shutter" aria-label="Fotografar" ?disabled=${c.status !== "live" || n >= 6} @click=${() => this._shoot()}><span></span></button>
          <button class="cam-done" ?disabled=${!n} @click=${() => this._useShots()}>${icon("check")}Pronto${n ? ` (${n})` : ""}</button>
        </div>
      </div>
    `;
  }

  _readText() {
    const text = (this._form.text || "").trim();
    if (!text) {
      this._focusImportText();
      return;
    }
    if (this._aiInfo().ready) {
      this._setForm({ step: "loading", error: null, note: null, loadingText: "Separando os itens com IA…" });
      this._runExtract({ text });
      return;
    }
    const items = parseListText(text);
    if (items.length) this._setForm({ step: "review", items: items.map((t) => ({ text: t, on: true })), provider: "local", error: null });
    else this._setForm({ error: "Não encontrei itens nesse texto." });
  }

  /**
   * Whether the Colar button can read what was copied: not over http:// (the browser has no clipboard
   * there), and not after this device refused it once. Without it, there is no Colar button (the field
   * takes a paste as always).
   */
  _clipOk() {
    return !!(navigator.clipboard && navigator.clipboard.readText) && !this._clipFailed;
  }

  async _pasteClipboard() {
    let t = "";
    try {
      t = await navigator.clipboard.readText();
    } catch (e) {
      // refused (permission, or the app of Home Assistant): no Colar button from now on
      this._clipFailed = true;
      this._focusImportText();
      this._showToast("Este aparelho não deixa o app ler o que foi copiado. Toque e segure no campo e escolha Colar.");
      this.requestUpdate();
      return;
    }
    if (!t) {
      this._focusImportText();
      this._showToast("Não há nada copiado.");
      return;
    }
    this._setForm({ text: t, error: null });
  }

  _setImportItem(i, changes) {
    const items = this._form.items.slice();
    items[i] = { ...items[i], ...changes };
    this._setForm({ items });
  }

  /** The lists an import can go to: the ones that take new items (and the one already picked). */
  _importTargets() {
    const f = this._form || {};
    return this._L.filter((l) => has(l.features, F.CREATE) && !l.unavailable && (!l.hidden || l.id === f.target));
  }

  /** The list of an item under review: its own (picked by the AI or by hand), else the one of all. */
  _importListOf(it) {
    const ok = this._importTargets();
    return (it.list && ok.some((l) => l.id === it.list) && it.list) || this._form.target;
  }

  _openEdit(list, item, semCrono = false) {
    // 2.153.0: a tarefa que a CronologIA guarda aqui abre o Editar dela, na CronologIA (crono.js); sem como, a de só ver
    if (!semCrono && this._mirrored(list.id, item.uid) && this._abrirCrono(list, item)) return;
    const due = parseDue(item.due);
    const rule = this._ruleFor(list.id, item);
    this._openSheet("item", {
      mode: "edit",
      listId: list.id,
      key: keyOf(item),
      target: list.id,
      summary: item.summary || "",
      description: stripMark(item.description),
      // Observações off: the field stays for an item that already has notes (to see or clear them)
      hadNotes: !!stripMark(item.description).trim(),
      mirrored: this._mirrored(list.id, item.uid),
      due: item.due || null,
      date: due ? due.date : null,
      time: due ? due.time : null,
      // 2.175.0: como o item estava ao abrir (o Salvar manda só o que a pessoa mudou) e os outros com o mesmo nome (salvar.js)
      de: {
        summary: item.summary || "",
        description: stripMark(item.description).trim(),
        date: due ? due.date : null,
        time: due ? due.time : null,
        iguais: (list.items || []).filter((i) => i !== item && !isDone(i) && i.summary === item.summary).map(keyOf),
      },
      ...this._repForm(rule),
      points: this._rawPoints(list.id, item.summary),
      pointsOrig: this._rawPoints(list.id, item.summary),
      room: this._roomIdOf(list.id, item.summary),
      rooms: this._roomIdsOf(list.id, item.summary),
      roomsOrig: this._roomIdsOf(list.id, item.summary),
      equips: this._equipIdsOf(list.id, item.summary),
      equipsOrig: this._equipIdsOf(list.id, item.summary),
      // what is kept, even with Serviços externos off (no field then): a rename or a move takes it along
      ext: this._externalRaw(list.id, item.summary),
      extOrig: this._externalRaw(list.id, item.summary),
      passos: this._passosOf(list.id, item.summary),
      passosOrig: this._passosOf(list.id, item.summary),
      photos: this._photosOf(list.id, item.summary),
      photosOrig: this._photosOf(list.id, item.summary),
      // 2.161.0: where the saved attachments are (Apagar takes one out of the task right away)
      photosAt: { list: list.id, summary: item.summary },
    });
    this._loadPoints();
  }

  /** 2.123.0 (o PADROES.md, «Campo obrigatório»; o dono: "o foco deve ir para o campo obrigatório quando rodado em desktop,
   *  no celular nunca ir para o campo automático, pois isso iria disparar o teclado do celular"): o Salvar recusou o campo
   *  vazio (o data-obrigatorio dele); ele fica com a borda vermelha (aria-invalid, até a pessoa escrever) e, no computador,
   *  com o foco; no celular, nunca o foco: só a rolagem até ele, quando está fora da tela. */
  async _recusar(campo) {
    this._falta = campo;
    await this.updateComplete;
    campoRecusado(this.renderRoot && this.renderRoot.querySelector(`.sheet [data-obrigatorio="${campo}"]`));
  }

  /** 2.176.0 (RE-T24): embaixo do campo recusado, o que falta; some quando a pessoa escreve. */
  _oQueFalta(campo, texto) {
    return this._falta === campo ? html`<span class="field-hint" id="falta-${campo}" role="alert">${texto}</span>` : nothing;
  }

  _setForm(changes) {
    // a date the person chose is not the one the repetition filled in (2.119.0)
    if ("date" in changes && !("dateAuto" in changes)) changes = { ...changes, dateAuto: false };
    // 2.175.0: mexeu num campo depois de um Salvar que não foi: o aviso de antes sai (salvar.js)
    const f = this._form;
    if (f && (f.erro || f.aviso) && !["busy", "erro", "aviso"].some((k) => k in changes) && Object.keys(changes).some((k) => !this._guarda || this._guarda.chaves.includes(k)))
      changes = { ...changes, erro: "", aviso: "" };
    this._form = { ...f, ...changes };
  }

  /** O que a lista do formulário guarda de um prazo: o dia e a hora. */
  _guardaPrazo(f) {
    const feat = (this._list(f.target) || {}).features;
    return { dia: this._dueOn() && (has(feat, F.DUE_DATE) || has(feat, F.DUE_DATETIME)), hora: has(feat, F.DUE_DATETIME) };
  }

  /**
   * 2.186.0 (a ideia RE-N03, data-no-nome.js): o que muda no Novo item com o nome que a pessoa escreve. A data escrita no
   * nome vira o prazo; o prazo que ela já tinha escolhido fica como está, e apagada a data do nome, o prazo sai junto.
   */
  _dataDoNome(summary) {
    const f = this._form;
    const { dia, hora } = this._guardaPrazo(f);
    if (f.mode !== "add" || !dia || (f.date && !f.frase)) return { summary };
    const a = achaData(summary, { hora, nao: f.fraseNao || "" });
    if (!a) return f.frase ? { summary, frase: null, date: null, time: null, cal: null } : { summary };
    // o mesmo trecho: fica o dia ou a hora que a pessoa trocou nos botões
    if (f.frase === a.trecho) return { summary };
    return { summary, frase: a.trecho, date: a.date, time: a.time, cal: null };
  }

  /** O trecho do nome que é o prazo ({ini, fim, trecho, nome, diz}), ou null: sem o prazo, o nome fica como foi escrito. */
  _fraseDe(f) {
    const { dia, hora } = f.frase && f.date ? this._guardaPrazo(f) : {};
    const a = dia ? achaData(f.summary, { hora }) : null;
    const diz = a && dueInfo(f.time && hora ? `${f.date}T${f.time}:00` : f.date).text;
    return a && { ...a, diz: diz.charAt(0).toLowerCase() + diz.slice(1) };
  }

  /** 2.119.0: the repetition of a rule as the item form keeps it (rmodo: nao, depois, semana, mes, ano or meses). */
  _repForm(rule) {
    const days = rule && !rule.tipo ? rule.days || 0 : 0;
    const f = {
      rmodo: !rule ? "nao" : rule.tipo || "depois",
      repeat: days,
      repeatCustom: !!days && !REPEAT_PICKS.some((p) => p.days === days),
      rdias: rule && rule.tipo === "semana" ? [...rule.dias] : [],
      rdia: (rule && rule.dia) || null,
      rmes: (rule && rule.mes) || null, // 2.183.0: Todo ano
      rcada: (rule && rule.cada) || null, // 2.183.0: De meses em meses, e o mês de onde se conta
      rdesde: (rule && rule.desde) || null,
      ruteis: !!(rule && rule.uteis),
    };
    return { ...f, repeatOrig: this._repKey(f) };
  }

  /** What the form says about repeating: null, {days} or a fixed one (lib/repete.js). */
  _repSpec(f) {
    const u = f.ruteis ? { uteis: true } : {}; // 2.158.0: Somente dias úteis
    if (f.rmodo === "depois" && f.repeat > 0) return { days: f.repeat, ...u };
    if (f.rmodo === "semana" && (f.rdias || []).length) return { tipo: "semana", dias: f.rdias.toSorted((a, b) => a - b), ...u };
    if (f.rmodo === "mes" && f.rdia >= 1 && f.rdia <= 31) return { tipo: "mes", dia: f.rdia, ...u };
    if (f.rmodo === "ano" && f.rdia && f.rmes) return { tipo: "ano", dia: f.rdia, mes: f.rmes, ...u };
    if (f.rmodo === "meses" && f.rdia && f.rcada === 1) return { tipo: "mes", dia: f.rdia, ...u };
    // conta do prazo escolhido à mão ou, sem ele, da próxima vez que o dia chega
    if (f.rmodo === "meses" && f.rdia && f.rcada)
      return { tipo: "meses", cada: f.rcada, dia: f.rdia, desde: f.rdesde || (f.date && !f.dateAuto ? f.date.slice(0, 7) : mesDaPrimeira(f.rdia, ymd(new Date()))), ...u };
    return null;
  }

  _repKey(f) {
    return JSON.stringify(this._repSpec(f));
  }

  /** The repetition of a saved rule, to send again (a move to another list). */
  _ruleSpec(rule) {
    const s = rule.tipo ? Object.fromEntries(["tipo", "dias", "dia", "mes", "cada", "desde"].filter((k) => rule[k] != null).map((k) => [k, rule[k]])) : { days: rule.days };
    return rule.uteis ? { ...s, uteis: true } : s;
  }

  /**
   * A fixed repetition on an item without a deadline starts on its first day (with the deadlines on in that list);
   * the date filled in this way follows the days chosen, and goes when the repetition goes.
   */
  _repDate(f, feat) {
    const spec = this._repSpec(f);
    const canDue = this._dueOn() && (has(feat, F.DUE_DATE) || has(feat, F.DUE_DATETIME));
    if (spec && spec.tipo && canDue && (!f.date || f.dateAuto)) return { date: primeira(spec, ymd(new Date())), dateAuto: true };
    if ((!spec || !spec.tipo) && f.dateAuto) return { date: null, time: null, dateAuto: false };
    return {};
  }

  _setRepModo(id, feat) {
    const f = this._form;
    const base = f.date ? new Date(`${f.date}T12:00:00`) : new Date();
    const next = { ...f, rmodo: id };
    if (id === "depois" && !f.repeat) next.repeat = 7;
    if (id === "semana" && !(f.rdias || []).length) next.rdias = [base.getDay()];
    if ((id === "mes" || id === "meses") && !f.rdia) next.rdia = base.getDate();
    if (id === "meses" && !f.rcada) next.rcada = 6;
    if (id === "ano" && !f.rmes) [next.rdia, next.rmes] = [base.getDate(), base.getMonth() + 1];
    this._setForm({ rmodo: id, repeat: next.repeat, rdias: next.rdias, rdia: next.rdia, rmes: next.rmes, rcada: next.rcada, ...this._repDate(next, feat) });
  }

  /** 2.183.0: o dia, o mês (Todo ano) e de quantos em quantos meses. Mudou quantos: a conta recomeça do prazo de agora. */
  _setRepData(muda, feat) {
    const f = { ...this._form, ...muda };
    const max = f.rmodo === "ano" ? diasDoMes(2024, f.rmes - 1) : 31; // 2024 tem o 29 de fevereiro
    const rep = { rmes: f.rmes, rdia: Math.max(0, Math.min(max, f.rdia || 0)) || null, rcada: Math.max(0, Math.min(120, f.rcada || 0)) || null };
    if ("rcada" in muda) rep.rdesde = null;
    this._setForm({ ...rep, ...this._repDate({ ...f, ...rep }, feat) });
  }

  /** 2.158.0: Somente dias úteis; a data que a repetição pôs (a primeira) segue. */
  _setRepUteis(on, feat) {
    this._setForm({ ruteis: on, ...this._repDate({ ...this._form, ruteis: on }, feat) });
  }

  _toggleRepDia(i, feat) {
    const f = this._form;
    const rdias = (f.rdias || []).includes(i) ? f.rdias.filter((d) => d !== i) : [...(f.rdias || []), i].sort((a, b) => a - b);
    this._setForm({ rdias, ...this._repDate({ ...f, rdias }, feat) });
  }

  _setRepDia(n, feat) {
    const rdia = Math.max(0, Math.min(31, n || 0)) || null;
    this._setForm({ rdia, ...this._repDate({ ...this._form, rdia }, feat) });
  }

  /** After done: when it comes back (N days later) or its next day (a fixed one: the day the server puts, seguinte). */
  _voltaTexto(rule, item) {
    if (!rule.tipo) {
      const hoje = ymd(new Date());
      return `volta ${this._returnLabel(this._reopenAt(rule.uteis ? diasEntre(hoje, voltaDepois(rule, hoje)) : rule.days))}`;
    }
    const due = parseDue(item && item.due);
    return `próxima ${this._returnLabel(this._diaMs(seguinte(rule, due && due.date, ymd(new Date()))))}`;
  }

  /** A completed task that repeats: when it comes back, or its next day (a fixed one). */
  _voltaDe(rule) {
    return rule.next_due ? `próxima ${this._returnLabel(this._diaMs(rule.next_due))}` : `volta ${this._returnLabel(rule.reopen_at)}`;
  }

  _diaMs(s) {
    const [y, m, d] = String(s).split("-").map(Number);
    return new Date(y, m - 1, d).getTime();
  }

  _confirmClearDone(list) {
    this._openSheet("confirm", {
      title: "Limpar concluídos?",
      text: `${plural(list.done, "item concluído vai", "itens concluídos vão")} ser apagado${list.done === 1 ? "" : "s"} de “${list.name}”.`,
      label: "Limpar",
      run: async () => {
        this._closeSheet();
        this._haptic("warning");
        if (await this._call("remove_completed_items", {}, list.id)) this._showToast("Concluídos apagados");
      },
    });
  }

  /** The color of the Personalizar form: Sem cor, the one chosen, or (Padrão) the list's automatic one. */
  _formColor(f, l) {
    return f.color === "sem" ? NO_COLOR : colorById(f.color) || l.autoColor || l.color;
  }

  /** Opções › Exibição › De quem é (2.79.0; off unless turned on): each list can be of a person. */
  _ownersOn() {
    return this._app("owners_on", false) === true;
  }

  _openCustomize(list) {
    this._openSheet("customize", {
      listId: list.id,
      name: list.name === list.origName ? "" : list.name,
      color: list.colorId,
      icon: list.iconPref,
      hidden: list.hidden,
      deadlines: !list.datesInfo,
      owner: list.owner || "",
    });
    if (this._people === undefined) this._loadPeople();
  }

  /** De quem é: the people of the house (Home Assistant) and of the scoreboard; undefined while looking. */
  async _loadPeople() {
    if (this._peopleLoading) return;
    this._peopleLoading = true;
    try {
      this._people = this._prefsRemote ? await this.hass.callWS({ type: "resolvia/people" }) : [];
    } catch (e) {
      this._people = [];
    }
    this._peopleLoading = false;
    this.requestUpdate();
  }

  // ------------------------------------------------------------ drag to reorder

  _dragStart(ev, list, item) {
    if (ev.pointerType === "mouse" && ev.button !== 0) return;
    ev.preventDefault();
    const handle = ev.currentTarget;
    const row = handle.closest(".item");
    const container = row.parentElement;
    const rows = [...container.querySelectorAll(":scope > .item[data-drag]")];
    const index = rows.indexOf(row);
    if (index < 0) return;
    const scroller = this.renderRoot.querySelector("main");
    const rects = rows.map((r) => r.getBoundingClientRect());
    const startScroll = scroller.scrollTop;
    const mids = rects.map((r) => r.top + r.height / 2 + startScroll);
    const height = rects[index].height;
    // 2.111.0: no computador, os itens em duas colunas: o item anda nas duas direções, e cada um que abre espaço vai para o
    // lugar do vizinho
    const grade = new Set(rects.map((r) => Math.round(r.left))).size > 1;
    const st = { y: ev.clientY, x: ev.clientX, target: index, raf: 0, lastY: ev.clientY, lastX: ev.clientX };
    try {
      handle.setPointerCapture(ev.pointerId);
    } catch (e) {
      /* ignore */
    }
    row.classList.add("dragging");
    rows.forEach((r, i) => i !== index && r.classList.add("shifting"));
    this._haptic("selection");

    const layout = () => {
      const delta = st.lastY - st.y + (scroller.scrollTop - startScroll);
      const dx = grade ? st.lastX - st.x : 0;
      row.style.transform = grade ? `translate(${dx}px, ${delta}px)` : `translateY(${delta}px)`;
      let t = 0;
      if (grade) {
        // o lugar mais perto do meio do item
        const cx = rects[index].left + rects[index].width / 2 + dx;
        const cy = mids[index] + delta;
        let best = Infinity;
        rects.forEach((r, i) => {
          const d = Math.hypot(r.left + r.width / 2 - cx, mids[i] - cy);
          if (d < best) [best, t] = [d, i];
        });
      } else {
        const center = mids[index] + delta;
        for (let i = 0; i < rows.length; i++) if (i !== index && mids[i] < center) t++;
      }
      if (t !== st.target) {
        st.target = t;
        this._haptic("selection");
      }
      rows.forEach((r, i) => {
        if (i === index) return;
        const vai = index < t && i > index && i <= t ? -1 : t < index && i >= t && i < index ? 1 : 0;
        if (!vai) r.style.transform = "";
        else if (grade) r.style.transform = `translate(${rects[i + vai].left - rects[i].left}px, ${rects[i + vai].top - rects[i].top}px)`;
        else r.style.transform = `translateY(${vai * height}px)`;
      });
    };
    const autoScroll = () => {
      const box = scroller.getBoundingClientRect();
      const edge = 70;
      let dy = 0;
      if (st.lastY < box.top + edge) dy = -Math.ceil((box.top + edge - st.lastY) / 6);
      else if (st.lastY > box.bottom - edge) dy = Math.ceil((st.lastY - (box.bottom - edge)) / 6);
      if (dy) {
        scroller.scrollTop += dy;
        layout();
      }
      st.raf = requestAnimationFrame(autoScroll);
    };
    st.raf = requestAnimationFrame(autoScroll);

    const move = (e) => {
      st.lastY = e.clientY;
      st.lastX = e.clientX;
      layout();
    };
    const end = () => {
      cancelAnimationFrame(st.raf);
      handle.removeEventListener("pointermove", move);
      handle.removeEventListener("pointerup", end);
      handle.removeEventListener("pointercancel", end);
      rows.forEach((r) => {
        r.classList.remove("shifting", "dragging");
        r.style.transform = "";
      });
      if (st.target !== index) this._commitMove(list, item, rows.map((r) => r.dataset.key), index, st.target, container.classList.contains("list-grp"));
    };
    handle.addEventListener("pointermove", move);
    handle.addEventListener("pointerup", end);
    handle.addEventListener("pointercancel", end);
  }

  async _commitMove(list, item, keys, from, to, inGroup = false) {
    const order = keys.slice();
    const [moved] = order.splice(from, 1);
    order.splice(to, 0, moved);
    // Optimistic reorder of the full list (completed items keep their spots).
    const items = list.items.slice();
    const curIdx = items.findIndex((i) => keyOf(i) === moved);
    const [obj] = items.splice(curIdx, 1);
    // 2.96.1: inside a group, the first place is right before the one that was first (the list goes on above it)
    let previous = to === 0 ? undefined : order[to - 1];
    if (inGroup && to === 0 && order.length > 1) {
      const at = items.findIndex((i) => keyOf(i) === order[1]);
      previous = at > 0 ? keyOf(items[at - 1]) : undefined;
    }
    const prevIdx = previous ? items.findIndex((i) => keyOf(i) === previous) : -1;
    items.splice(prevIdx + 1, 0, obj);
    this._setItems(list.id, items);
    const msg = { type: "todo/item/move", entity_id: list.id, uid: moved };
    if (previous) msg.previous_uid = previous;
    try {
      await this.hass.callWS(msg);
    } catch (e) {
      this._setItems(list.id, list.items);
      this._showToast("Não deu para reordenar esta lista");
    }
  }

  // ------------------------------------------------------------ render

  render() {
    if (!this.hass) return nothing;
    const dark = this._dark;
    const accent = this._accent();
    const view = this._view();
    // 2.175.0 (RE-T08; o PADROES.md, «O tema prevalece»): sempre a cor do app, também dentro de uma lista; a da lista fica no
    // ícone do título, na linha do progresso e nas etiquetas (o _renderList)
    const style =
      `--rv-accent:${accent.fill};--rv-accent-ink:${dark ? accent.claro || accent.fill : accent.ink};` +
      `--rv-accent-soft:${hexToRgba(accent.fill, dark ? 0.18 : 0.14)};--rv-accent-ink-light:${accent.ink};`;
    // 2.173.0: uma conta só para as duas barras; 2.176.0: com os dados que não abriram, o Agora não mostra nada para contar
    const atencao = this._janela || this._dadosNaoAbriu() ? 0 : this._agoraAtencao();
    const extras = html`${this._renderSheet()} ${this._renderToast()} ${this._renderCamera()} ${this._renderPhotoView()}
        ${this._canImport()
          ? html`<input id="rv-photos" class="sr" type="file" accept="image/*,application/pdf" ?multiple=${!this._isHaAndroid()} tabindex="-1" aria-hidden="true" @change=${(e) => this._onFiles(e)} @cancel=${() => this._sobraSai()} />
              <input id="rv-scan" class="sr" type="file" accept="image/*" capture="environment" tabindex="-1" aria-hidden="true" @change=${(e) => this._onFiles(e)} @cancel=${() => this._sobraSai()} />`
          : nothing}`;
    // 2.126.0 (o Adicionar do CorrerIA): a página é só a janela, sem a barra de baixo, a lateral, o alto e a tela atrás
    if (this._janela) return html`<div class="root janela" style=${style}>${this._renderJanelaVazia()} ${extras}</div>`;
    let page;
    if (view.name === "list") page = this._renderList(view.id);
    else if (view.name === "lists") page = this._renderLists();
    else if (view.name === "search") page = this._renderSearch();
    else if (view.name === "more") page = this._renderMore();
    else if (view.name === "listas") page = this._renderMoreScreen("Listas", this._listsStatus(), this._renderListsTab());
    // 2.176.0: os Gráficos têm os mesmos números do Relatório: sem os dados, o cartão que diz o que houve
    else if (view.name === "graficos") page = this._dadosNaoAbriu() ? html`<section class="page">${this._renderPageHead("Gráficos", null, "lateral")}${this._dadosCard()}</section>` : this._renderCharts();
    else if (view.name === "relatorio") page = this._renderReport();
    else if (view.name === "sobre") page = this._renderMoreScreen("Sobre", null, aboutPage({ app: "ResolvIA", version: VERSION, novidades: this._novidades }));
    else if (view.name === "config") page = this._renderConfig();
    else page = this._dadosNaoAbriu() ? html`<section class="page">${this._renderPageHead("Agora", null)}</section>` : this._renderSuggest();

    return html`
      <div class="root" style=${style}>
        <div class="app">
          ${!this.env || this.env.topbar
            ? html`<header class="topbar">
                <button class="icon-btn" @click=${this._toggleMenu} aria-label="Menu">${icon("menu")}</button>
                <div class="title">${(this.panel && this.panel.title) || "ResolvIA"}</div>
              </header>`
            : nothing}
          ${this.hass.connected === false || this.hass.ha === false
            ? html`<div class="offline" role="status">${icon("wifi-off")}<span>Sem conexão com o Home Assistant. Reconectando…</span></div>`
            : this._dadosFaixa()}
          ${this._renderSide(view, atencao)}
          <main @touchstart=${(e) => this._onSwipeStart(e)} @touchend=${(e) => this._onSwipeEnd(e)}>${page}</main>
          ${this._renderNav(view, atencao)}
        </div>
        ${extras}
      </div>
    `;
  }

  /** 2.103.0 (o dono: "faz no mesmo padrão da ronda que lá embaixo tem um botão de adicionar"): no fim da lista das listas,
   *  o Nova lista (só para administradores: a lista é uma integração do Home Assistant, que pede o nome). */
  _canNewList() {
    return !!(this.hass.user && this.hass.user.is_admin);
  }

  /** 2.176.0 (o dono, 24/12: «sim para todos»): só quem administra o Home Assistant importa, restaura e apaga tudo; dos
   *  outros, a tela esconde. Sem saber quem é (a prévia, dentro do CorrerIA), aparece tudo: quem decide é o servidor. */
  _administra() {
    const u = this.hass && this.hass.user;
    return !u || u.is_admin !== false;
  }

  /** 2.149.0 (o dono, em Mais › Listas no computador: "quando estou focado aqui, o adicionar lá de cima deve adicionar
   *  categoria"): a janela Nova lista do app (o Nome e a Cor, a do Adicionar do CorrerIA); sem o servidor do app, o
   *  Adicionar integração › Lista de tarefas local do Home Assistant. */
  _newList() {
    if (this._prefsRemote) return this._openNovaLista();
    this._openInHA("/config/integrations/dashboard/add?domain=local_todo");
  }

  _renderNewList() {
    if (!this._canNewList()) return nothing;
    return html`<div class="btn-row sec-actions nova-fim"><button class="btn nova" @click=${() => this._newList()}>${icon("list-plus")}Nova lista</button></div>`;
  }

  /** 2.112.0 (o dono: "Em todas as telas de configurações, algum atalho para expandir e retrair TUDO, no resolvia isso vale
   *  para dentro das listas, vale para o agora, o buscar"): o botão do dobrartudo.js (o mesmo em todos os apps), à direita;
   *  linha: numa linha só dele (sem: dentro da linha da contagem). */
  _dobrarTudo(cabecas, linha = true, min = 1, todas = false) {
    const b = html`<button type="button" class="dobrar-tudo" data-cabecas=${cabecas} data-escopo=".page" data-min=${min} ?data-todas=${todas} hidden></button>`;
    return linha ? html`<div class="dobrar-linha">${b}</div>` : b;
  }

  /** O Adicionar do meio (e o da barra lateral): o app sabe onde está; em Mais › Listas, uma lista nova (o dono: "se estou na
   *  tela de lista e clico no adicionar principal ele deve funcionar também"); no resto, um item. */
  _addHere(view) {
    if (this._addLista(view)) return this._newList();
    return this._openAdd(view.name === "list" ? view.id : null);
  }

  /** O + cria uma lista: em Mais › Listas e (2.175.0, RE-T04) em toda tela, enquanto a casa não tem nenhuma. */
  _addLista(view) {
    return (view.name === "listas" || !this._L.length) && this._canNewList();
  }

  /** O que o _addHere cria na tela (o title do Adicionar do alto e do + da barra). */
  _addNome(view) {
    return this._addLista(view) ? "Nova lista" : "Novo item";
  }

  /** 2.163.4 (o dono: «na verdade em todos os apps o botão de adicionar lá do topo não pode ficar sendo renomeado, deve
   *  sempre se chamar Adicionar»): na tela, sempre Adicionar; o nome do botão (o aria-label) começa por ele, como o
   *  botaoAdicionar do CorrerIA: «Adicionar: novo item», «Adicionar: nova lista». */
  _addRotulo(view) {
    return `Adicionar: ${this._addNome(view).toLowerCase()}`;
  }

  _renderNav(view, atencao = this._agoraAtencao()) {
    const cur = view.name === "list" ? "lists" : IN_MORE.includes(view.name) ? "more" : view.name;
    const tab = (name, path, label, ic, badge = 0) => html`
      <button class="tab ${cur === name ? "on" : ""}" @click=${() => this._goTab(path)} aria-label=${badge ? `${label}: ${precisam(badge)}` : label}>
        ${icon(ic)}<span>${label}</span>
        ${badge ? html`<span class="badge">${badge > 99 ? "99+" : badge}</span>` : nothing}
      </button>
    `;
    return html`
      <nav>
        <div class="tabs">
          ${tab("home", "", "Agora", "clock", atencao)} ${tab("search", "/buscar", "Tarefas", "square-check-big")}
          <button class="tab fab" @click=${() => this._addHere(view)} aria-label=${this._addRotulo(view)} title=${this._addNome(view)}>
            <span class="pill">${icon("plus")}</span>
          </button>
          ${/* 2.163.4 (o dono: «renomear minhas listas para Catálogo no resolvia»): o nome na tela; o caminho fica */ ""}${tab("lists", "/minhas-listas", "Catálogo", "list-checks")} ${tab("more", "/mais", "Mais", "ellipsis")}
        </div>
      </nav>
    `;
  }

  /**
   * Computador (1000 px ou mais): a barra lateral no lugar das abas de baixo, como no
   * InventarIA. Adicionar, as seções e as listas com o que falta em cada uma.
   */
  _renderSide(view, atencao = this._agoraAtencao()) {
    const lists = this._byPending(this._visible());
    const sideQ = fold((this._sideQ || "").trim());
    const sideShown = lists.filter((l) => temTudo(l.name, sideQ));
    const cur = view.name === "graficos" || view.name === "relatorio" ? view.name : IN_MORE.includes(view.name) ? "more" : view.name;
    // 2.113.0 (o dono: "Só pressionar Scroll do meio no menu lateral deveria abrir uma nova página"): o data-caminho do abanova.js
    const item = (name, path, label, ic, badge = 0, key = "") => html`<button class="side-link" data-caminho=${path || "/"} aria-current=${cur === name ? "page" : "false"} @click=${() => this._goTab(path)} title=${this._ladoCurto ? label : nothing}>
      ${icon(ic)}<span>${label}</span>${badge ? html`<span class="side-badge" aria-label=${precisam(badge)}>${badge > 99 ? "99+" : badge}</span>` : nothing}${key ? html`<kbd>${key}</kbd>` : nothing}
    </button>`;
    return html`<aside class="side" aria-label="Navegação">
      <div class="side-alto">${this._marca("side-brand", this._ladoCurto)}${this._dobraLado()}</div>
      <div class="side-nav">
        ${item("home", "", "Agora", "clock", atencao)} ${item("search", "/buscar", "Tarefas", "square-check-big", 0, "/")}
        ${item("lists", "/minhas-listas", "Catálogo", "list-checks")}
        ${'' /* 2.109.0 (o dono: "no caso do resolvia, mostrar os gráficos e o relatório"): na barra lateral também */}
        ${item("graficos", "/graficos", "Gráficos", "chart-column")}
        ${item("relatorio", "/relatorio", "Relatório", "clipboard-list")}
        ${item("more", "/mais", "Mais", "ellipsis")}
      </div>
      ${lists.length
        ? html`<div class="side-h"><span>Listas</span><small>${lists.length}</small></div>
            ${'' /* 2.117.0 (o dono, com o print da barra lateral: "um botão procurar aqui igual no correria para pesquisar
               conteudos"; "mesma coisa aqui no resolvia"): o Procurar das listas; 2.120.0 (o dono: "se ter só uma lista o
               procurar vai ficar visivel? se não, pode alterar e deixar visivel"): à vista também com uma lista só */}
            <label class="side-busca">${icon("search")}<input type="search" placeholder="Procurar" aria-label="Procurar lista" .value=${this._sideQ || ""} @input=${(e) => (this._sideQ = e.target.value)} /></label>
            <div class="side-lists" data-resultados>
              ${sideShown.length ? nothing : html`<p class="side-vazio">${BUSCA_NADA}</p>`}
              ${sideShown.map(
                (l) => html`<button class="side-list" data-resultado data-caminho=${`/lista/${l.id}`} aria-current=${view.name === "list" && view.id === l.id ? "page" : "false"} style=${colorVars(l.color, this._dark)} @click=${() => this._go(`/lista/${l.id}`)}>
                  ${l.icon ? html`<span class="side-tile">${icon(l.icon)}</span>` : html`<span class="side-tile sem"></span>`}<span class="sl-name">${l.name}</span><span class="sl-num">${l.pending || ""}</span>
                </button>`,
              )}
            </div>`
        : nothing}
      <div class="side-foot">ResolvIA ${VERSION}</div>
    </aside>`;
  }

  // ---------- page header (same pattern as EconomIA / InventarIA)

  /** Computador: the actions at the top right (Conversar, Falar, Adicionar). 2.121.0 (o dono: "pode tirar o botão ler com
   *  IA, o adicionar item já tem o mesmo recurso"): o Ler com IA está dentro do Novo item. */
  _renderTopActs() {
    return html`<div class="top-acts">
      ${this._renderChatBtn()}${this._renderMicBtn()}
      ${'' /* 2.117.0 (o dono, com o print da lista Compras: "se eu clico em adicionar dentro da lista de compras ele deve já
         sugerir por padrão a lista de compras… vale para todos os apps"): dentro de uma lista, nela, como o + da barra.
         2.149.0 (o dono: "lá em cima chamar só de adicionar"; "quando estou focado aqui, o adicionar lá de cima deve
         adicionar categoria"): o mesmo _addHere do + (em Mais › Listas, uma lista nova) */}
      <button class="btn nova sm" aria-label=${this._addRotulo(this._view())} title=${this._addNome(this._view())} @click=${() => this._addHere(this._view())}>${icon("plus")}Adicionar</button>
    </div>`;
  }

  /** up: a screen of Mais, with "‹ Mais" above the title, like the InventarIA; "lateral": one that is also a line of the
   *  sidebar (the Gráficos, the Relatório), whose ‹ Mais hides with the sidebar on screen (2.139.1; o dono: "pq o gráfico
   *  mostra o mais, se ele não veio da sessão mais?"). ola: sem o «Olá, Ana» no Agora, onde a folha do caderno já diz
   *  «Bom dia, Ana» (2.176.0, RE-T35) */
  _renderPageHead(title, status, up = false, ola = true) {
    const name = ola ? ((this.hass.user && this.hass.user.name) || "").trim().split(/\s+/)[0] : "";
    // 2.110.0 (o dono: "pode eliminar para sempre essa linha de 47 pendentes… ocupa espaço desnecessário, em todos os
    // apps"): nada embaixo do título; sem conexão, quem diz é a faixa do alto (a .offline)
    return html`<header class="brand-head">
      ${this._renderBrandRow(name)}
      ${up ? html`<button class="uplink ${up === "lateral" ? "na-lateral" : ""}" @click=${() => this._toMenu()}>${icon("chevron-left")}Mais</button>` : nothing}
      <h1 class="page-title">${PAGE_IC[title] ? html`<span class="mais-ic page-ic" aria-hidden="true">${icon(PAGE_IC[title])}</span>` : nothing}${title}</h1>
    </header>${title === "Agora" ? this._dadosCard() : nothing}`;
  }

  /**
   * 2.130.0 (o dono: "quando eu clicar no ícone (vale para todos apps) ir para a janela inicial"): o ícone e o nome do
   * app, no alto e na barra lateral, levam ao Agora.
   */
  _marca(cls, so = false) {
    return html`<button type="button" class="${cls} marca" tabindex="-1" aria-label="Ir para o Agora" title="Agora" @click=${() => this._goTab("")}>${appIcon()}${so ? nothing : html`Resolv<span>IA</span>`}</button>`;
  }

  /**
   * 2.178.0 (o dono: "os menus dos 8 apps com opção de retrair o menu da direita quando aberto em tela grande"): o
   * botão ao lado do nome recolhe a barra para só os ícones das telas, e a tela ganha a largura; o aparelho lembra. O
   * lado-curto do elemento só vale com a barra à vista (styles.js).
   */
  _dobraLado() {
    const nome = this._ladoCurto ? "Abrir o menu" : "Recolher o menu";
    return html`<button type="button" class="side-dobra" tabindex="-1" aria-label=${nome} title=${nome} @click=${() => this._dobrarLado()}>${icon(this._ladoCurto ? "panel-left-open" : "panel-left-close")}</button>`;
  }

  _dobrarLado() {
    this._ladoCurto = !this._ladoCurto;
    store.set(LADO_CURTO, this._ladoCurto);
    this.toggleAttribute("lado-curto", this._ladoCurto); // antes do desenho: as colunas já contam a largura nova
    this.updateComplete.then(() => window.dispatchEvent(new Event("resize")));
  }

  /** The top line of every screen (PADROES.md, «O alto das telas»): the app, the hello, Conversar and Falar. */
  _renderBrandRow(name, micList = undefined) {
    return html`<div class="head-row"><p class="eyebrow">${this._marca("brand")}${name ? html`<span class="sep"> · </span>Olá, ${name}` : ""}</p>${this._renderChatBtn()}${this._renderMicBtn(micList)}${this._renderTopActs()}</div>`;
  }

  // ---------- home

  /** 2.97.0 (o dono: "esse card de boa noite deve ir para o Agora"): a folha do caderno com o olá, quantos pendentes, em
   *  quantas listas, os de hoje e os atrasados; no alto do Agora (antes, em Listas). */
  _renderHero() {
    const lists = this._visible();
    const pending = lists.reduce((n, l) => n + l.pending, 0);
    const late = lists.reduce((n, l) => n + l.late, 0);
    const today = lists.reduce((n, l) => n + l.today, 0);
    const withPending = lists.filter((l) => l.pending > 0).length;
    const subBits = [];
    if (pending) subBits.push(`em ${plural(withPending, "lista", "listas")}`);
    if (today) subBits.push(`${today} para hoje`);
    if (late) subBits.push(`${plural(late, "atrasado", "atrasados")}`);
    return html`<div class="hero now-hero">
      <div class="rings">${Array.from({ length: 9 }, () => html`<span class="ring"></span>`)}</div>
      <div class="hero-card">
        <div class="hero-kicker">${greeting(this.hass.user && this.hass.user.name)}</div>
        ${pending
          ? html`<div class="hero-big">${pending}<small>${pending === 1 ? "pendente" : "pendentes"}</small></div>
              <div class="hero-sub">${subBits.join(" · ")}</div>`
          : html`<div class="hero-big">Tudo<small>resolvido</small></div>
              <div class="stamp">RESOLVIDO</div>`}
        <div class="hero-fold"></div>
      </div>
    </div>`;
  }

  /** The lists with more pending first (ties keep the order of Mais › Listas). */
  _byPending(lists) {
    return lists.toSorted((a, b) => b.pending - a.pending);
  }

  /** Listas (the tab): every list, with what is pending in each. */
  /** 2.115.0 (o dono: "no resolvia TER OPÇÃO DE AGRUPAR por de quem é, igual os outros apps"; o modelo é o dos Blocos do
   *  MemorIA): Minhas listas › Agrupar por De quem é (com o De quem é ligado), De onde vem (com o De onde vem
   *  das Opções) e, por último, Nenhum. */
  _listasAgruparOps() {
    return [
      ...(this._ownersOn() ? [["quem", "De quem é", "user-round"]] : []),
      ...(this._app("group_by_device", true) ? [["dispositivo", "De onde vem", "layers"]] : []),
      ["nenhum", "Nenhum", "layout-grid"],
    ];
  }

  /** The grouping of Minhas listas now: the one chosen on this device, or the first. */
  _listasAgruparNow(ops = this._listasAgruparOps()) {
    const v = store.get(LISTAS_AGRUPAR_KEY, "") || "";
    return ops.some(([k]) => k === v) ? v : ops[0][0];
  }

  /** The Agrupar por block of Minhas listas (the one of Buscar and of a list), only with two choices or more. */
  _renderListasAgrupar(ops, cur) {
    if (ops.length < 2) return nothing;
    const shut = altoFechado(store.get(LISTAS_AGRUPAR_FECHADO_KEY));
    const nome = (ops.find(([k]) => k === cur) || ops[0])[1];
    const pick = (k) => {
      this._haptic("light");
      store.set(LISTAS_AGRUPAR_KEY, k);
      this.requestUpdate();
    };
    return html`<button type="button" class="filters-label agrupar-l" id="listas-agrupar" tabindex="-1" aria-expanded=${shut ? "false" : "true"} @click=${() => {
        this._haptic("light");
        store.set(LISTAS_AGRUPAR_FECHADO_KEY, !shut);
        this.requestUpdate();
      }}>${icon("layers", "lbl-ic")}Agrupar por${shut ? html`<span class="filters-val">· ${nome}</span>` : nothing}</button>
      <div class="incluir ${shut ? "shut" : ""}">
        <div class="seg agrupar-seg" role="radiogroup" aria-labelledby="listas-agrupar" style="--n:${ops.length}">
          ${ops.map(([k, n, ic]) => html`<button type="button" class=${cur === k ? "on" : ""} role="radio" aria-checked=${cur === k ? "true" : "false"} @click=${() => pick(k)}>${icon(ic)}<span>${n}</span></button>`)}
        </div>
      </div>`;
  }

  _renderLists() {
    const sem = this._semLista();
    if (sem) return html`<section class="page">${this._renderPageHead("Catálogo", null)}${sem}</section>`;
    // 2.135.0 (o dono: "o procurar daqui deve procurar só dentro do minhas listas"): o Procurar filtra as listas aqui
    // mesmo, pelo nome, e não leva mais às Tarefas
    const casa = (l) => this._casa("minhas", l.name);
    const lists = this._byPending(this._visible()).filter(casa);
    const ops = this._listasAgruparOps();
    const how = this._listasAgruparNow(ops);
    // 2.148.0: as listas inativas ficam só em Mais › Listas (fora de Minhas listas)
    const groups = listasGrupos(lists, [], how); // util.js
    // 2.115.0: cada grupo fecha pelo título (o aparelho lembra), e o Abrir tudo e o Fechar tudo ficam ao lado da busca
    const shutGrps = new Set(store.get(LISTAS_GRUPOS_KEY, []) || []);

    return html`
      <section class="page">
        ${this._renderPageHead("Catálogo", null)}

        ${/* 2.125.0: o resumo (Atrasados, Para hoje, Próximo prazo, Mais cheia) foi para o Agora, ao lado do caderno */ ""}
        ${this._buscaCampo("minhas", "Procurar nas listas", !lists.length, this._dobrarTudo(".panel.grp > .grp-head", false))}
        ${ops.length > 1 ? html`<div class="panel alto-lista">${this._renderListasAgrupar(ops, how)}</div>` : nothing}
        <div class="groups ${groups.length > 1 ? "two" : ""}" data-resultados>
        ${groups.map((g) => {
          // the heading: on the phone only when there are groups; on the computer always, with its icon
          const shown = groups.length > 1 || (how === "dispositivo" && g.key);
          const id = `${how}:${g.key}`;
          const fechado = shutGrps.has(id);
          return html`
            <div class="panel grp ${fechado ? "fechada" : ""}" data-grupo=${id}>
              <button type="button" class="grp-head ${shown ? "" : "desk-only"}" tabindex="-1" aria-expanded=${fechado ? "false" : "true"} @click=${() => {
                this._haptic("light");
                fechado ? shutGrps.delete(id) : shutGrps.add(id);
                store.set(LISTAS_GRUPOS_KEY, [...shutGrps]);
                this.requestUpdate();
              }}><span class="sec-ic" aria-hidden="true">${icon(g.icon)}</span><span class="grp-t"><h2>${g.name}</h2><small>${plural(g.lists.length, "lista", "listas")}</small></span></button>
              ${fechado
                ? nothing
                : html`${g.lists.map((l) => this._renderListCard(l, how !== "dispositivo"))}`}
            </div>
          `;
        })}
        </div>
      </section>
    `;
  }

  /** The box of the home, like the InventarIA: the first letter already opens Buscar with it. */
  _renderHomeSearch() {
    const n = this._visible().reduce((sum, l) => sum + ((l.items && l.items.length) || 0), 0);
    return html`<form class="search-box home-search" role="search" @submit=${(e) => {
      e.preventDefault();
      this._query = e.target.q.value.trim();
      this._toSearch();
    }}>
      ${icon("search")}
      <input type="search" name="q" placeholder="Procurar" aria-label=${n ? `Procurar entre ${plural(n, "item", "itens")}` : "Procurar nas listas"} autocomplete="off" enterkeyhint="search" @input=${(e) => {
        if (!e.target.value.trim()) return;
        this._query = e.target.value;
        e.target.value = "";
        this._toSearch();
      }} />
      <kbd>/</kbd>
    </form>`;
  }

  /** What the list card says, in words (the red and the yellow tags are only a number): «Casa: 33 pendentes, 2 atrasados, 3 vencem hoje». */
  _listCardLabel(l, showGroup) {
    if (l.unavailable || !l.items) return `${l.name}: ${l.unavailable ? "indisponível" : "carregando"}`;
    const parts = [showGroup && l.group ? l.group : "", l.pending ? plural(l.pending, "pendente", "pendentes") : "nada pendente", l.done ? plural(l.done, "concluído", "concluídos") : ""];
    if (l.late) parts.push(`${l.late} ${l.late === 1 ? "atrasado" : "atrasados"}`);
    if (l.today) parts.push(`${l.today} ${l.today === 1 ? "vence" : "vencem"} hoje`);
    return `${l.name}: ${parts.filter(Boolean).join(", ")}`;
  }

  _renderListCard(l, showGroup) {
    const total = l.pending + l.done;
    const pct = total ? Math.round((l.done / total) * 100) : 0;
    const meta = [];
    // 2.175.0 (RE-T16): os pendentes só no número da direita; o ponto entre as palavras, nunca sozinho numa linha
    const textos = [showGroup && l.group];
    if (l.unavailable) textos.push("Indisponível");
    else if (!l.items) textos.push("Carregando…");
    else {
      textos.push(l.pending ? "" : "Nada pendente", l.done ? plural(l.done, "concluído", "concluídos") : "");
      if (l.late) meta.push(html`<span class="tag late">${icon("circle-alert")}${plural(l.late, "atrasado", "atrasados")}</span>`);
      // 2.163.4 (o dono: «ele mostra o 2 ali de vencido, coloca também em amarelo o que vence hoje a quantidade»): o de hoje
      // também quando há atrasados, ao lado do vermelho
      if (l.today) meta.push(html`<span class="tag today">${icon("clock")}${l.today} hoje</span>`);
    }
    const texto = textos.filter(Boolean).join("\u00a0·\u00a0");
    if (texto) meta.unshift(html`<span>${texto}</span>`);
    const n = l.unavailable ? "–" : l.pending || (l.items ? "" : "–"); // o ✓ só quando se sabe que não falta nada
    return html`
      <button class="list-card ${l.unavailable ? "off" : ""}" data-resultado style=${colorVars(l.color, this._dark)} aria-label=${this._listCardLabel(l, showGroup)} @click=${() => this._go(`/lista/${l.id}`)}>
        ${l.icon ? html`<span class="tile">${icon(l.icon)}</span>` : nothing}
        <span class="lc-main">
          <span class="lc-title">${l.name}</span>
          ${meta.length ? html`<span class="lc-meta">${meta}</span>` : nothing}
          ${total ? html`<span class="bar"><i style="width:${pct}%"></i></span>` : nothing}
        </span>
        <span class="lc-num ${n ? "" : "zero"}">${n || icon("circle-check")}</span>
      </button>
    `;
  }

  // ---------- list detail

  _renderList(id) {
    const l = this._list(id);
    if (!l) {
      return html`<section class="page">
        <div class="panel">
          <div class="empty">
            <div class="em-icon">${icon("circle-alert")}</div>
            <h3>Lista não encontrada</h3>
            <p>A lista pode ter sido apagada ou renomeada no Home Assistant.</p>
          </div>
        </div>
        <button class="btn outline" style="width:100%" @click=${() => this._go("", true)}>${icon("house")}Voltar ao Agora</button>
      </section>`;
    }
    const canCreate = has(l.features, F.CREATE) && !l.unavailable;
    const canUpdate = has(l.features, F.UPDATE);
    const canMove = has(l.features, F.MOVE);
    const canDelete = has(l.features, F.DELETE);
    // 2.108.0 (o dono: "botões de busca rápida no ResolvIA"; "deixar o buscar igual os outros apps, direto num campo em
    // cima"): o campo no alto filtra os itens pelo nome e pelas notas
    const items = l.items ? l.items.filter((i) => this._casa("itens", i.summary, stripMark(i.description || ""))) : l.items;
    // 2.175.0 (RE-T13; o PADROES.md, «Selecionar»): selecionando, a mesma tela, com os grupos e as etiquetas, como em Tarefas
    const sel = this._selOn(id) && !!l.items && l.items.some((i) => !isDone(i));
    const pending = items ? items.filter((i) => !isDone(i) || (!sel && this._recent.has(keyOf(i)))) : [];
    const done = items && !sel ? items.filter((i) => isDone(i) && !this._recent.has(keyOf(i))) : [];
    const total = l.items ? l.items.length : 0;
    const doneOpen = this._doneOpen[id] !== undefined ? this._doneOpen[id] : this._app("show_done", false);
    const cor = colorVars(l.color, this._dark);
    const arrasta = canMove && canUpdate && !this._buscando("itens");
    const linha = (i, naOrdem = true) =>
      sel
        ? this._renderItem(l, i, { selecting: true, selected: this._sel.keys.has(keyOf(i)), locked: this._bulkLocked(l, i) })
        : this._renderItem(l, i, { draggable: arrasta && naOrdem && !isDone(i), selectable: canDelete && !isDone(i) && !this._bulkLocked(l, i) });
    const fila = sel ? nothing : this._renderFila(id); // 2.184.0: o que espera a conexão
    const dobrar = () => (sel ? nothing : this._dobrarTudo(".grp-h, .fila > .mais-head", false, 1));

    return html`
      <section class="page ${sel ? "selecting-page" : ""}">
        <header class="brand-head list-brand">${this._renderBrandRow(((this.hass.user && this.hass.user.name) || "").trim().split(/\s+/)[0], l.id)}</header>
        <div class="detail-head">
          <button class="icon-btn" @click=${() => this._back()} aria-label="Voltar">${icon("chevron-left")}</button>
          ${l.icon ? html`<span class="mais-ic page-ic" style=${cor} aria-hidden="true">${icon(l.icon)}</span>` : nothing}
          <div class="dh-text">
            ${/* 2.110.3 (o dono: "deixar somente o nome principal e não como ele veio do home assistant"): sem o nome do HA em cima */ ""}
            <h1 class="display">${l.name}</h1>
          </div>
        </div>
        ${/* 2.138.0 (o dono: "Gostei dessa linha abaixo do título principal lá em cima, só pode tirar aquele texto onde 4
             resolvidos, coloca esse divisor do título em todos os apps"): só a linha, que aqui é a barra do que já foi resolvido */ ""}
        <div class="progress" role="img" style=${cor} aria-label=${total ? `${l.done} de ${total} concluídos` : "Nenhum item"}>
          <span class="bar"><i style="width:${total ? Math.round((l.done / total) * 100) : 0}%"></i></span>
        </div>
        ${/* 2.108.1 (o dono: "procurar item deixar abaixo do 0 de 18 resolvidos"; "tirar o adicionar item lá de cima, já tem o
             botão padrão embaixo"): a busca embaixo do progresso; o item novo pelo Adicionar do meio, que nesta tela é
             desta lista */ ""}
        ${/* 2.120.0 (o dono: "o fechar tudo e abrir tudo deve ficar do lado do selecionar"): o Abrir tudo e o Fechar tudo dos
             grupos e dos concluídos saem da linha da busca e vão para a linha da contagem, como no Buscar; já com um grupo */ ""}
        ${/* 2.136.0 (o dono: "Em todos os buscar e selecionar que tem padroniza o fechar e abrir ao lado do campo procurar"):
             com a busca, o Abrir tudo e o Fechar tudo ficam à direita dela; sem a busca (um item só), na linha da contagem */ ""}
        ${l.items && l.items.length > 1 ? this._buscaCampo("itens", "Procurar item", !!items && !items.length, dobrar()) : nothing}
        ${fila}
        ${l.unavailable
          ? html`<div class="panel"><div class="empty"><div class="em-icon">${icon("circle-alert")}</div><h3>Lista indisponível</h3><p>O Home Assistant não está conseguindo falar com a integração desta lista agora. Confira a integração em Configurações › Dispositivos e serviços do Home Assistant.</p></div></div>`
          : !items
            ? html`<div class="panel">${[70, 52, 84].map((w) => html`<div class="skeleton" style="width:${w}%"></div>`)}</div>`
            : pending.length
              ? html`${this._renderListAgrupar(l, pending)}
                  ${sel
                    ? this._renderSelHead(this._sel.keys, pending.filter((i) => !this._bulkLocked(l, i)).map(keyOf), (keys) => (this._sel = { ...this._sel, keys }), () => this._endSelect())
                    : html`<div class="res-head">
                    <p class="page-sub">${plural(pending.filter((i) => !isDone(i)).length, "pendente", "pendentes")}</p>
                    ${l.items && l.items.length > 1 ? nothing : dobrar()}
                    ${canDelete ? html`<button class="text-btn" @click=${() => this._startSelect(l)}>${icon("list-checks")}Selecionar</button>` : nothing}
                  </div>`}${this._listGroupNow(pending)
                  ? this._renderListGroups(l, pending, linha)
                  : html`<div class="panel items" data-resultados>${repeat(pending, keyOf, (i) => linha(i, haOrdem(pending)))}</div>`}
                  ${sel
                    ? html`<div class="sel-bar ${canDelete ? "tres" : "dois"}">
                        ${canDelete ? this._renderSelApagar() : nothing}
                        <button class="btn outline" ?disabled=${!this._bulkRows().length} @click=${() => this._openSheet("move", { listId: l.id })}>${icon("arrow-right-left")}Mover</button>
                        ${this._renderSelAlterar()}
                      </div>`
                    : nothing}`
              : this._buscando("itens") || (!total && fila !== nothing)
                ? nothing
                : html`<div class="panel">
                  <div class="empty">
                    ${total
                      ? html`<div class="big-stamp">RESOLVIDO</div>
                          <h3>Nada pendente</h3>`
                      : html`<div class="em-icon">${icon(l.icon)}</div>
                          <h3>Lista vazia</h3>
                          <p>${canCreate ? "Toque em Adicionar para pôr o primeiro item." :"Esta lista não aceita itens novos por aqui."}</p>`}
                  </div>
                </div>`}
        ${/* 2.175.0 (RE-T22; o PADROES.md, «O alto das listas»: cada grupo é um cartão): os Concluídos são o último grupo, com o
             Limpar no fim dele, aberto */ ""}
        ${done.length
          ? html`<div class="panel items search-list list-grp feitos" data-resultados data-group="feitos">
              <button type="button" class="grp-h" tabindex="-1" aria-expanded=${doneOpen ? "true" : "false"} @click=${() => {
                this._haptic("light");
                this._doneOpen = { ...this._doneOpen, [id]: !doneOpen };
              }}><span class="tile">${icon("circle-check")}</span><span class="grp-t"><b>Concluídos</b><span class="grp-n">${plural(done.length, "item", "itens")}</span></span></button>
              ${doneOpen
                ? html`${repeat(done, keyOf, (i) => this._renderItem(l, i))}
                    ${canDelete ? html`<button class="btn outline danger limpar" @click=${() => this._confirmClearDone(l)}>${icon("trash")}Limpar</button>` : nothing}`
                : nothing}
            </div>`
          : nothing}
        ${!canUpdate && items && items.length
          ? html`<p class="foot">Esta lista é só leitura: o Home Assistant não deixa editar os itens dela.</p>`
          : nothing}
      </section>
    `;
  }

  // ---------- 2.96.0: Agrupar por dentro de uma lista (o dono: "aqui também ter o agrupamento"): Prazo, Cômodo (com Usar
  // cômodos) e Quem faz (com Serviços externos); o mesmo bloco do Buscar. 2.96.1 (o dono: "tira o nenhum e deixa o prazo por
  // padrão"): sem o Nenhum; arrastar vale dentro de um grupo que segue a ordem da lista (Cômodo, Quem faz e o Sem prazo)

  _listGroupOps() {
    return [
      ...(this._dueOn() ? [["prazo", "Prazo", "calendar-days"]] : []),
      ...(this._rooms && this._rooms.encontrado && this._roomsOn() ? [["comodo", "Cômodo", "door-open"]] : []),
      ...(this._extOn() ? [["quem", "Quem faz", "hard-hat"]] : []),
    ];
  }

  /** The grouping chosen for the lists (Prazo to begin with); "" with a single item (no groups). */
  _listGroupNow(rows = null) {
    if (rows && !rows.length) return ""; // 2.112.0 (o dono: "O agrupar por deve sempre aparecer, mesmo quando só tem 1 item")
    const ops = this._listGroupOps();
    if (!ops.length) return ""; // 2.103.0: sem o Controlar prazos e sem os outros: a lista sem grupos, na ordem dela
    const v = store.get(LISTA_AGRUPAR_KEY, "prazo") || "prazo";
    return ops.some(([k]) => k === v) ? v : ops[0][0];
  }

  _renderListAgrupar(l, rows) {
    const ops = this._listGroupOps();
    // 2.103.0 (o dono: "não faz sentido mostrar o agrupar por se só tem 1"): com uma escolha só, sem o bloco (os grupos ficam)
    // 2.112.0 (o dono: "O agrupar por deve sempre aparecer, mesmo quando só tem 1 item")
    if (!rows.length || ops.length < 2) return nothing;
    const cur = this._listGroupNow(rows);
    const shut = altoFechado(store.get(LISTA_AGRUPAR_FECHADO_KEY));
    const nome = (ops.find(([k]) => k === cur) || ops[0])[1];
    const pick = (k) => {
      this._haptic("light");
      store.set(LISTA_AGRUPAR_KEY, k);
      this.requestUpdate();
    };
    // 2.117.0: num cartão (.panel.alto-lista), como o Filtros e o Agrupar por do Buscar
    return html`<div class="panel alto-lista"><button type="button" class="filters-label agrupar-l" id="lista-agrupar" tabindex="-1" aria-expanded=${shut ? "false" : "true"} @click=${() => {
        this._haptic("light");
        store.set(LISTA_AGRUPAR_FECHADO_KEY, !shut);
        this.requestUpdate();
      }}>${icon("layers", "lbl-ic")}Agrupar por${shut ? html`<span class="filters-val">· ${nome}</span>` : nothing}</button>
      <div class="incluir ${shut ? "shut" : ""}">
        <div class="seg agrupar-seg" role="radiogroup" aria-labelledby="lista-agrupar" style="--n:${ops.length}">
          ${ops.map(([k, n, ic]) => html`<button type="button" class=${cur === k ? "on" : ""} role="radio" aria-checked=${cur === k ? "true" : "false"} @click=${() => pick(k)}>${icon(ic)}<span>${n}</span></button>`)}
        </div>
      </div></div>`;
  }

  /** The items of a list in groups: [{id, name, icon, rows}], in order (the sooner first inside Prazo). */
  _listGroups(l, rows, how) {
    const by = new Map();
    const put = (id, row) => (by.has(id) ? by.get(id) : by.set(id, []).get(id)).push(row);
    if (how === "prazo") {
      const now = new Date();
      for (const i of rows) {
        const d = l.noDue ? null : dueInfo(i.due, now); // 2.175.0 (RE-T05): como no _byDue
        put(d ? DUE_GROUPS.find((g) => g.test(d)).id : "none", { i, at: d ? d.at.getTime() : 0 });
      }
      const all = [...DUE_GROUPS.map((g) => [g.id, g.title, g.icon]), ["none", "Sem prazo", "calendar-off"]];
      return all.filter(([id]) => by.has(id)).map(([id, name, ic]) => ({ id: `prazo:${id}`, name, icon: ic, rows: by.get(id).sort((a, b) => a.at - b.at).map((x) => x.i) }));
    }
    if (how === "comodo") {
      for (const i of rows) put(this._roomIdOf(l.id, i.summary) || "", i);
      const order = this._roomList().map((c) => c.id).filter((id) => by.has(id));
      return [...order.map((id) => ({ id: `comodo:${id}`, name: this._roomName(id), icon: this._comodoIc(id), tile: this._comodoCor(id), rows: by.get(id) })), ...(by.has("") ? [{ id: "comodo:", name: "Sem cômodo", icon: "ban", rows: by.get("") }] : [])];
    }
    const names = new Map();
    for (const i of rows) {
      const e = this._externalOf(l.id, i.summary);
      const k = !e ? "casa" : e === true ? "ext" : `ext:${fold(e)}`;
      if (typeof e === "string" && !names.has(k)) names.set(k, e);
      put(k, i);
    }
    const named = [...names.entries()].sort((a, b) => a[1].localeCompare(b[1], "pt-BR"));
    return [
      ...(by.has("casa") ? [{ id: "quem:casa", name: "Nós mesmos", icon: "house", rows: by.get("casa") }] : []),
      ...named.map(([k, n]) => ({ id: `quem:${k}`, name: n, icon: "hard-hat", rows: by.get(k) })),
      ...(by.has("ext") ? [{ id: "quem:ext", name: "Serviço externo", icon: "hard-hat", rows: by.get("ext") }] : []),
    ];
  }

  /** The groups of a list: each a card with the icon, the name and how many, folding by its title (kept on the device). */
  _renderListGroups(l, rows, linha) {
    const shut = new Set(store.get(LISTA_GRUPOS_KEY, []) || []);
    const how = this._listGroupNow(rows);
    return this._listGroups(l, rows, how).map((g) => {
      // the order inside a group is the list's (and so it can be dragged), but by Prazo the sooner comes first
      const inOrder = (how !== "prazo" || g.id === "prazo:none") && haOrdem(g.rows);
      const id = `${l.id}|${g.id}`;
      const off = shut.has(id);
      return html`<div class="panel items search-list list-grp" data-resultados data-group=${g.id}>
        <button type="button" class="grp-h" tabindex="-1" aria-expanded=${off ? "false" : "true"} @click=${() => {
          this._haptic("light");
          off ? shut.delete(id) : shut.add(id);
          store.set(LISTA_GRUPOS_KEY, [...shut]);
          this.requestUpdate();
        }}><span class="tile" style=${g.tile || ""}>${icon(g.icon)}</span><span class="grp-t"><b>${g.name}</b><span class="grp-n">${plural(g.rows.length, "item", "itens")}</span></span></button>
        ${off ? nothing : repeat(g.rows, keyOf, (i) => linha(i, inOrder))}
      </div>`;
    });
  }

  // ---------- Selecionar: several items of a list, moved to another list at once

  /** Selecting in this list (leaving it ends it: another page has another path). */
  _selOn(listId) {
    return !!(this._sel && this._sel.listId === listId && this._sel.path === this._path);
  }

  /** Starts selecting in a list (from its menu, or holding an item: that one comes selected). */
  _startSelect(l, item = null) {
    this._sel = { listId: l.id, path: this._path, keys: new Set(item ? [keyOf(item)] : []) };
    this._haptic("light");
    this._selEntry();
  }

  /** 2.107.5 (PADROES.md, «Selecionar»: a seleção ocupa uma entrada no histórico): o Voltar do celular sai dela. */
  _selEntry() {
    try {
      if (!(history.state && history.state.rvSel)) history.pushState({ ...(history.state || {}), rvSel: true }, "");
    } catch (e) {
      /* ignore */
    }
  }

  /** The X, the Mover or the Alterar ended the selection: its entry goes out (without leaving the screen). */
  _selExit() {
    if (!(history.state && history.state.rvSel)) return;
    // the window of the action (Mover, Alterar) is still going out: the entry of the selection goes right after it
    if (history.state.rvSheet) {
      this._selPopAfter = true;
      return;
    }
    this._selPop = true;
    history.back();
  }

  _toggleSel(item) {
    const keys = new Set(this._sel.keys);
    const k = keyOf(item);
    if (keys.has(k)) keys.delete(k);
    else keys.add(k);
    this._sel = { ...this._sel, keys };
  }

  _endSelect() {
    this._sel = null;
    this._selExit();
  }

  /** The list while selecting: a head with how many and Todos, the pending items, and Mover para… */
  /**
   * 2.175.0 (RE-T13; o PADROES.md, «Selecionar»: um modelo só): em Tarefas e na tela de uma lista, em cima, o X, quantos e
   * o Todos. tem: as chaves marcadas; daqui: as das linhas à vista que dá para marcar (sem as que vêm do CronologIA).
   */
  _renderSelHead(tem, daqui, marca, sai) {
    const n = this._bulkRows().length;
    const all = daqui.length > 0 && daqui.every((k) => tem.has(k));
    return html`<div class="res-head sel-head">
      <button class="icon-btn" @click=${sai} aria-label="Cancelar seleção">${icon("x")}</button>
      <b class="res-n">${n ? `${n} ${n === 1 ? "selecionado" : "selecionados"}` : "Selecionar"}</b>
      <button class="text-btn" ?disabled=${!daqui.length} @click=${() => marca(all ? new Set() : new Set([...tem, ...daqui]))}>${icon(all ? "x" : "list-checks")}${all ? "Nenhum" : "Todos"}</button>
    </div>`;
  }

  /** Os botões de baixo do Selecionar (quantos já está em cima). */
  _renderSelApagar() {
    return html`<button class="btn outline danger sel-apagar" ?disabled=${!this._apagaveis().length} @click=${() => this._confirmApagarSel()}>${icon("trash")}Apagar</button>`;
  }
  _renderSelAlterar() {
    return html`<button class="btn primary" ?disabled=${!this._bulkRows().length} @click=${() => this._openBulk()}>${icon("pencil")}Alterar</button>`;
  }

  /** Mover N itens para: the other lists that take new items. */
  /** 2.183.0 (a ideia «Adiar em um toque»): Agora › Atrasados › Adiar: o novo prazo vale no toque, com o Desfazer. */
  _renderAdiarSheet() {
    const f = this._form;
    return html`
      <div class="sheet-head">
        <h3 class="display">${icon("calendar-clock", "sh-ic")}Adiar para</h3>
        <button class="icon-btn" tabindex="-1" @click=${() => this._fechar()} aria-label="Fechar">${icon("x")}</button>
      </div>
      <p class="confirm-text">${f.nome}</p>
      <div class="field">
        <div class="chip-row grid">
          ${quickDates().filter((q) => q.label !== "Hoje").map((q) => html`<button class="pick" @click=${() => this._adia(q.date)}>${icon(quickIc(q.label))}<span>${q.label}</span></button>`)}
          <button class="pick" aria-expanded=${f.cal ? "true" : "false"} @click=${() => this._toggleCal()}>${icon("calendar")}<span>Outra data</span></button>
        </div>
        ${f.cal ? this._renderCal(null, (d) => this._adia(d)) : nothing}
      </div>
    `;
  }

  _renderMoveSheet() {
    const l = this._list(this._form.listId);
    if (!l || !this._sel) return nothing;
    const n = this._bulkRows().length;
    const targets = this._L.filter((t) => t.id !== l.id && has(t.features, F.CREATE) && !t.unavailable && !t.hidden);
    return html`
      <div class="sheet-head">
        <h3 class="display">${icon("arrow-right-left", "sh-ic")}Mover ${n} ${n === 1 ? "item" : "itens"} para</h3>
        <button class="icon-btn" tabindex="-1" @click=${() => this._fechar()} aria-label="Fechar">${icon("x")}</button>
      </div>
      ${targets.length
        ? html`<div class="field"><div class="chip-row grid">${targets.map((t) => html`<button class="pick list" style=${colorVars(t.color, this._dark)} @click=${() => this._moveSelected(t.id)}><span class="dot"></span><span>${t.name}</span></button>`)}</div></div>`
        : html`<p class="page-sub">Nenhuma outra lista aceita itens novos.</p>`}
    `;
  }

  _renderText(text, query) {
    return splitLinks(text).map((seg) =>
      seg.url
        ? html`<a class="lnk" href=${seg.url} target="_blank" rel="noopener noreferrer" @click=${(e) => e.stopPropagation()} title=${seg.url}>${icon(seg.icon)}<span>${seg.label}</span></a>`
        : this._highlight(seg.text, query),
    );
  }

  _highlight(text, query) {
    const onde = query ? marcas(text, query) : [];
    if (!onde.length) return text;
    const out = [];
    let from = 0;
    for (const [de, ate] of onde) {
      if (de > from) out.push(text.slice(from, de));
      out.push(html`<mark>${text.slice(de, ate)}</mark>`);
      from = ate;
    }
    if (from < text.length) out.push(text.slice(from));
    return out;
  }

  /** Enter e Espaço no que é botão sem ser <button> (o nome da tarefa, que pode ter um link dentro; a linha do Selecionar). */
  _tecla(e, fn) {
    if (e.target !== e.currentTarget || (e.key !== "Enter" && e.key !== " ")) return;
    e.preventDefault();
    e.stopPropagation();
    fn();
  }

  _renderItem(l, item, opts = {}) {
    const done = isDone(item);
    // 2.104.0 (o dono: "não faz sentido mostrar o prazo ali se está desmarcado o controle de prazos"): sem o Controlar prazos,
    // a data não aparece em lugar nenhum (antes, uma etiqueta cinza «só informação»)
    const due = !done && this._dueOn() && dueInfo(item.due);
    const canUpdate = has(l.features, F.UPDATE);
    const rule = this._ruleFor(l.id, item);
    const rep = rule
      ? done && rule.reopen_at
        ? html`<span class="tag rep">${icon("repeat")}${this._voltaDe(rule)}</span>`
        : html`<span class="tag rep">${icon("repeat")}${rotulo(rule)}</span>`
      : nothing;
    const etiquetas =
      due || opts.showList || rule || this._roomIdOf(l.id, item.summary) || this._equipIdOf(l.id, item.summary) || this._externalOf(l.id, item.summary) || this._photosOf(l.id, item.summary).length || this._passosOf(l.id, item.summary).length
        ? html`<div class="chips">
            ${opts.showList ? html`<span class="tag list">${l.icon ? icon(l.icon) : nothing}${l.name}</span>` : nothing}
            ${this._renderExternalTag(l.id, item)} ${this._renderRoomTag(l.id, item)} ${this._renderEquipTag(l.id, item)} ${this._renderPhotoTag(l.id, item)} ${this._renderPassosTag(l.id, item)}
            ${due
              ? l.noDue
                ? html`<span class="tag info" title=${l.canDue ? "Prazos desligados: a data é só informação" : "Data da integração, não é prazo"}>${icon("clock-fading")}${due.text}</span>`
                : html`<span class="tag ${due.tone === "late" ? "late" : due.tone === "today" ? "today" : ""}">${icon(due.time ? "clock" : "calendar")}${due.text}</span>`
              : nothing}
            ${rep}
          </div>`
        : nothing;
    if (opts.selecting) {
      const on = !!opts.selected;
      const marca = () => (opts.locked ? this._showToast(opts.locked) : opts.onToggle ? opts.onToggle() : this._toggleSel(item));
      return html`
        <div class="item selecting ${on ? "picked" : ""} ${opts.locked ? "locked" : ""}" data-resultado data-key=${keyOf(item)} style=${opts.showList ? colorVars(l.color, this._dark) : ""} title=${opts.locked || ""}
          role="checkbox" tabindex="0" aria-checked=${on ? "true" : "false"} aria-disabled=${opts.locked ? "true" : "false"} aria-label="Selecionar ${item.summary || ""}"
          @click=${marca} @keydown=${(e) => this._tecla(e, marca)}>
          <span class="sel-mark ${on ? "on" : ""}" aria-hidden="true">${icon(opts.locked ? "lock" : "check")}</span>
          <div class="it-body">
            ${/* 2.175.0 (RE-T13): a mesma linha de antes (as notas, sem o link, e todas as etiquetas), só com a marca no lugar do círculo */ ""}
            <div class="it-text">${item.summary || ""}</div>
            ${stripMark(item.description) ? html`<div class="it-desc">${stripMark(item.description)}</div>` : nothing}
            ${etiquetas}
          </div>
          ${this._renderPointsTag(l.id, item)}
        </div>
      `;
    }
    // 2.174.0: o nome é o botão que abre a tarefa (antes, pelo teclado só se chegava ao círculo de resolver); com um link no
    // nome, que é clicável, ele é um grupo com o mesmo Enter. O toque no resto da linha continua igual
    const abre = canUpdate ? () => this._abreTarefa(l, item) : null; // 2.188.0: com passos, a janela deles
    const link = !!abre && splitLinks(item.summary || "").some((s) => s.url);
    return html`
      <div class="item ${done ? "done" : ""}" data-resultado data-key=${keyOf(item)} ?data-drag=${opts.draggable} style=${opts.showList ? colorVars(l.color, this._dark) : ""} @contextmenu=${opts.onHold ? (e) => (e.preventDefault(), opts.onHold()) : opts.selectable ? (e) => (e.preventDefault(), this._startSelect(l, item)) : null}>
        <button class="check ${done ? "on" : ""}" role="checkbox" aria-checked=${done ? "true" : "false"} aria-label=${done ? "Marcar como pendente" : "Marcar como concluído"} ?disabled=${!canUpdate} @click=${() => this._toggle(l, item)}>
          ${icon("check")}
        </button>
        <div class="it-body" @click=${() => abre && abre()}>
          <div class="it-text" ?data-abre=${!!abre} role=${abre ? (link ? "group" : "button") : nothing} tabindex=${abre ? "0" : nothing} aria-label=${link ? `Abrir ${item.summary}` : nothing} @keydown=${(e) => abre && this._tecla(e, abre)}>${this._renderText(item.summary || "", opts.query)}</div>
          ${stripMark(item.description) ? html`<div class="it-desc">${this._renderText(stripMark(item.description), opts.query)}</div>` : nothing}
          ${opts.why ? html`<div class="it-why">${icon(opts.whyIcon || "lightbulb")}<span>${opts.why}</span></div>` : nothing}
          ${etiquetas}
        </div>
        ${/* 2.125.1: os pontos do lado do nome, antes da alça, como na CronologIA */ ""}${this._renderPointsTag(l.id, item)}
        ${opts.adiar && !done && this._podeAdiar(l, item)
          ? html`<button type="button" class="adiar" aria-label="Adiar ${item.summary || ""}" @click=${() => this._openAdiar(l, item)}>${icon("calendar-clock")}<span>Adiar</span></button>`
          : nothing}
        ${opts.draggable
          ? html`<button class="grip" tabindex="-1" aria-label="Arrastar para reordenar" @pointerdown=${(e) => this._dragStart(e, l, item)} @click=${(e) => e.preventDefault()}>${icon("grip-vertical")}</button>`
          : nothing}
      </div>
    `;
  }

  // ---------- due

  /** Open items with a date, soonest first: [{l, i, d}]. */
  _dueRows(lists = this._visible()) {
    const rows = [];
    for (const l of lists) {
      if (l.noDue) continue; // dates from the integration, or deadlines turned off
      for (const i of l.items || []) {
        if (isDone(i) && !this._recent.has(keyOf(i))) continue;
        const d = dueInfo(i.due);
        if (d) rows.push({ l, i, d });
      }
    }
    return rows.sort((a, b) => a.d.at - b.d.at);
  }

  /** The heading of a card of Agora: the icon, the title and the count (like Comece por aqui and Compras). */
  _cardHead(ic, title, n, tone = "") {
    return html`<div class="mais-head due-head"><span class="mais-ic ${tone}" aria-hidden="true">${icon(ic)}</span><h2>${title}</h2><small class="mh-count">${n}</small></div>`;
  }

  /**
   * Agora (Sugestões up to 2.59), with Controlar prazos on: what is due, by when (Atrasados, Hoje, Amanhã, Próximos 7
   * dias, Mais adiante), and the tasks that come back by themselves. {cards: {late, today, tomorrow, week, later}, coming,
   * rows, late, today}: each card with its icon, in the order of the person (Ordem dos cartões, 2.60.0).
   */
  _dueSections() {
    const lists = this._visible();
    const rows = this._dueOn() ? this._dueRows(lists) : [];
    const used = new Set();
    const groups = DUE_GROUPS.map((b) => {
      const list = rows.filter((r) => !used.has(r) && b.test(r.d));
      list.forEach((r) => used.add(r));
      return { ...b, rows: list };
    });
    const panel = (g) =>
      g.rows.length
        ? html`<div class="panel items due-group" data-card=${g.id}>
            ${this._cardHead(g.icon, g.title, g.rows.length, g.id === "late" ? "late" : "")}
            ${repeat(g.rows, (r) => r.l.id + keyOf(r.i), (r) => this._renderItem(r.l, r.i, { showList: true, adiar: g.id === "late" }))}
          </div>`
        : nothing;

    // Recurring tasks waiting to come back (aguarda a primeira lista responder para evitar salto de layout / CLS sem travar em listas presas).
    const anyLoaded = !lists.length || lists.some((l) => l.items !== undefined) || lists.every((l) => l.unavailable);
    const coming = (anyLoaded && this._dueOn() && this._repeatOn() ? this._rules : [])
      .filter((r) => r.reopen_at)
      .map((r) => {
        const l = this._list(r.entity_id);
        const item = l && l.items && r.uid ? l.items.find((i) => i.uid === r.uid) : null;
        return { r, l, item };
      })
      .filter((x) => x.l && !x.l.hidden)
      .sort((a, b) => a.r.reopen_at - b.r.reopen_at);
    const comingPanel = coming.length
      ? html`<div class="panel items due-group" data-card="coming">
          ${this._cardHead("repeat", "Voltam sozinhas", coming.length)}
          ${repeat(
            coming,
            (x) => x.r.id,
            (x) =>
              x.item
                ? this._renderItem(x.l, x.item, { showList: true })
                : html`<div class="item done" style=${colorVars(x.l.color, this._dark)}>
                    <span class="check on">${icon("repeat")}</span>
                    <div class="it-body" @click=${() => this._go(`/lista/${x.l.id}`)}>
                      <div class="it-text">${x.r.summary}</div>
                      <div class="chips">
                        <span class="tag list">${x.l.icon ? icon(x.l.icon) : nothing}${x.l.name}</span>
                        <span class="tag rep">${icon("repeat")}${this._voltaDe(x.r)}</span>
                      </div>
                    </div>
                  </div>`,
          )}
        </div>`
      : nothing;
    return {
      cards: Object.fromEntries(groups.map((g) => [g.id, panel(g)])),
      coming: comingPanel,
      comingN: coming.length,
      rows,
      late: rows.filter((r) => r.d.overdue).length,
      today: rows.filter((r) => !r.d.overdue && r.d.diff === 0).length,
    };
  }

  // ---------- search

  /**
   * Buscar › Incluir › De quem é (2.68.0): Todos, or a person, whose lists show with the ones of everyone. Only when a
   * list has a person (Personalizar › De quem é). 2.72.0: it opens on who uses the app; a choice lasts while it is open.
   */
  _renderSearchWho() {
    const people = this._searchPeople();
    if (!people.length) return nothing;
    const cur = this._searchWhoNow();
    const pick = (n) => {
      this._haptic("light");
      this._searchWho = n;
      this.requestUpdate();
    };
    return html`<span class="filters-sub" id="incluir-quem">${icon("user-round", "lbl-ic")}De quem é</span>
      <div class="filters who-filter" role="radiogroup" aria-labelledby="incluir-quem" style="--n:${people.length + 1}">${["", ...people].map((n) => {
        const on = n ? fold(cur) === fold(n) : !cur;
        const cor = n ? this._pessoaCor(n) : ""; // 2.169.0: a pessoa na cor dela (a da CronologIA), com o pontinho
        return html`<button class="pick ${cor ? "list" : ""} ${on ? "on" : ""}" style=${cor} role="radio" aria-checked=${on ? "true" : "false"} @click=${() => pick(n)}>${cor ? html`<span class="dot"></span>` : icon(n ? "user-round" : "users")}<span>${n || "Todos"}</span></button>`;
      })}</div>`;
  }

  /** A Buscar › Incluir button, on or off. */
  /**
   * 2.85.0: Buscar › Agrupar por: Lista (as always), Prazo (the groups of Agora: Atrasados, Hoje, Amanhã, Próximos 7 dias,
   * Mais adiante, then Sem prazo) or Cômodo (only with Usar cômodos on); the device keeps it.
   */
  _searchGroupNow() {
    const k = this._searchGroup ?? store.get(AGRUPAR_KEY, "lista");
    // 2.103.0 (o dono: "se eu nem controlo prazos não pode aparecer as opções de prazo no buscar, agrupar"): sem o Controlar prazos, sem o Prazo
    if (k === "prazo" && this._dueOn()) return "prazo";
    if (k === "quem" && this._ownersOn()) return "quem"; // 2.115.0
    return k === "comodo" && this._roomsOn() && this._rooms && this._rooms.encontrado ? "comodo" : "lista";
  }

  _renderSearchGroup() {
    const rooms = this._rooms && this._rooms.encontrado && this._roomsOn();
    const cur = this._searchGroupNow();
    const pick = (k) => {
      this._haptic("light");
      this._searchGroup = k;
      this._openRoom = "";
      store.set(AGRUPAR_KEY, k);
      this._searchShut.clear();
      this.requestUpdate();
    };
    // 2.95.0 (o dono: "deixa tudo bem bonito nesse padrão", o dos Consumíveis do InventarIA): as escolhas numa barra só, do mesmo tamanho
    const op = (k, ic, nome) => html`<button type="button" class=${cur === k ? "on" : ""} role="radio" aria-checked=${cur === k ? "true" : "false"} @click=${() => pick(k)}>${icon(ic)}<span>${nome}</span></button>`;
    // 2.94.0 (o dono: "Agrupar ficou bom, mas tirar dos Filtros, deixar separado e com opção de retrair"): um bloco dele,
    // embaixo dos Filtros, que fecha e abre pelo título como eles (o aparelho lembra); fechado, o escolhido ao lado
    const nome = { lista: "Lista", prazo: "Prazo", comodo: "Cômodo", quem: "De quem é" }[cur];
    const due = this._dueOn();
    // 2.115.0 (o dono: "no resolvia TER OPÇÃO DE AGRUPAR por de quem é, igual os outros apps"): com o De quem é ligado
    const quem = this._ownersOn();
    if (!due && !rooms && !quem) return nothing; // a Lista sozinha: sem o Agrupar por (o PADROES.md: só com duas escolhas ou mais)
    return html`<button type="button" class="filters-label agrupar-l" id="agrupar-por" tabindex="-1" aria-expanded=${this._agruparShut ? "false" : "true"} @click=${() => {
        this._haptic("light");
        this._agruparShut = !this._agruparShut;
        store.set(AGRUPAR_FECHADO_KEY, this._agruparShut);
        this.requestUpdate();
      }}>${icon("layers", "lbl-ic")}Agrupar por${this._agruparShut ? html`<span class="filters-val">· ${nome}</span>` : nothing}</button>
      <div class="incluir ${this._agruparShut ? "shut" : ""}">
        <div class="seg agrupar-seg" role="radiogroup" aria-labelledby="agrupar-por" style="--n:${1 + (due ? 1 : 0) + (rooms ? 1 : 0) + (quem ? 1 : 0)}">${op("lista", "list-checks", "Lista")}${due ? op("prazo", "calendar-days", "Prazo") : nothing}${rooms ? op("comodo", "door-open", "Cômodo") : nothing}${quem ? op("quem", "user-round", "De quem é") : nothing}</div>
      </div>`;
  }

  /** The hits of Buscar by when they are due, like the cards of Agora; the sooner first inside each group. */
  _byDue(results) {
    const now = new Date();
    const by = new Map();
    const put = (id, row) => (by.has(id) ? by.get(id) : by.set(id, []).get(id)).push(row);
    for (const { l, hits } of results) {
      for (const i of hits) {
        // 2.175.0 (RE-T05): na lista em que a data não é prazo, ela é só informação: Sem prazo, como no Agora e nos Gráficos
        const d = isDone(i) || l.noDue ? null : dueInfo(i.due, now);
        put(isDone(i) ? "done" : d ? DUE_GROUPS.find((g) => g.test(d)).id : "none", { l, i, at: d ? d.at.getTime() : 0 });
      }
    }
    const all = [...DUE_GROUPS.map((g) => [g.id, g.title]), ["none", "Sem prazo"], ["done", "Concluídos"]];
    const ics = { ...Object.fromEntries(DUE_GROUPS.map((g) => [g.id, g.icon])), none: "calendar-off", done: "circle-check" };
    return all.filter(([id]) => by.has(id)).map(([id, name]) => ({ id: `prazo:${id}`, name, icon: ics[id], rows: by.get(id).sort((a, b) => a.at - b.at) }));
  }

  /** The hits of Buscar by room: in the order of the rooms of the InventarIA, then Sem cômodo. */
  _byRoom(results) {
    const by = new Map();
    for (const { l, hits } of results) {
      for (const i of hits) {
        const id = this._roomIdOf(l.id, i.summary) || "";
        if (!by.has(id)) by.set(id, []);
        by.get(id).push({ l, i });
      }
    }
    const order = this._roomList().map((c) => c.id).filter((id) => by.has(id));
    return [...order.map((id) => ({ id: `comodo:${id}`, name: this._roomName(id), icon: this._comodoIc(id), tile: this._comodoCor(id), rows: by.get(id) })), ...(by.has("") ? [{ id: "comodo:", name: "Sem cômodo", icon: "ban", rows: by.get("") }] : [])];
  }

  /** 2.97.0 (PADROES.md): o Filtros fechado diz os que estão ligados ao lado do nome. */
  _filtrosVal(selecting) {
    const r = this._rooms && this._rooms.encontrado;
    const on = [
      this._searchWhoNow(), // 2.174.0: de quem são as tarefas: sem isso, a lista parecia incompleta
      !selecting && this._searchDone && "Concluídos",
      this._extOn() && this._searchExt && "Serviços externos",
      r && this._roomsOn() && this._searchRooms && "Cômodos",
      r && this._equipsOn() && this._searchEquips && "Equipamentos",
    ].filter(Boolean);
    return on.join(", ");
  }

  _searchToggle(ic, label, on, toggle) {
    return html`<button class="pick ${on ? "on" : ""}" aria-pressed=${on ? "true" : "false"} @click=${toggle}>${icon(ic)}<span>${label}</span></button>`;
  }

  /** Buscar › Incluir › De quem é: the people with a list of their own (Personalizar › De quem é), in order. */
  _searchPeople() {
    const seen = new Map();
    for (const l of this._visible()) if (l.owner && !seen.has(fold(l.owner))) seen.set(fold(l.owner), l.owner);
    return [...seen.values()].sort((a, b) => a.localeCompare(b, "pt-BR"));
  }

  /** The person chosen in De quem é ("" = everyone), while someone still has a list; never chosen, who uses the app. */
  _searchWhoNow() {
    const people = this._searchPeople();
    if (this._searchWho == null) {
      const u = fold(((this.hass && this.hass.user && this.hass.user.name) || "").trim());
      return people.find((n) => fold(n) === u || u.split(/\s+/)[0] === fold(n).split(/\s+/)[0]) || "";
    }
    const w = this._searchWho;
    return w && people.some((n) => fold(n) === fold(w)) ? w : "";
  }

  /** The lists of Buscar: a person's, with the ones of everyone (De quem é: Todos), like the alert of Prazos. */
  _searchLists() {
    const w = this._searchWhoNow();
    return this._visible().filter((l) => !w || !l.owner || fold(l.owner) === fold(w));
  }

  _renderSearch() {
    const sem = this._semLista();
    if (sem) return html`<section class="page">${this._renderPageHead("Tarefas", null)}${sem}</section>`;
    const q = this._query.trim();
    const needle = fold(q);
    const selecting = this._bselOn();
    const results = [];
    let count = 0;
    const byRoom = this._roomsOn() && this._searchRooms;
    const byEquip = this._equipsOn() && this._searchEquips;
    const byExt = this._extOn() && this._searchExt;
    // 2.175.0: as palavras em qualquer ordem, como nas outras buscas, cada uma no nome, na observação, no cômodo, no equipamento
    // ou em quem faz («cozinha torneira»)
    const hit = (l, i) =>
      !needle ||
      temTudo(
        [i.summary, stripMark(i.description), byRoom || byEquip ? this._placeText(l.id, i.summary, { rooms: byRoom, equips: byEquip }) : "", byExt ? this._externalText(l.id, i.summary) : ""].join(" "),
        q,
      );
    // like the InventarIA: everything pending from the start (only the lists that are on, Mais › Listas), and a word
    // narrows it, also by the room or the item of the InventarIA ("cozinha", "fogão"); selecting, only what is pending
    for (const l of this._searchLists()) {
      const hits = (l.items || []).filter((i) => ((this._searchDone && !selecting) || !isDone(i)) && hit(l, i));
      if (hits.length) {
        hits.sort((a, b) => Number(isDone(a)) - Number(isDone(b)));
        results.push({ l, hits });
        count += hits.length;
      }
    }
    // 2.85.0: Agrupar por: the lists (as always), when they are due (_byDue) or the rooms of the InventarIA (a task in several rooms goes in the first;
    // the ones without a room, last). Each group: {id, name, color, rows: [{l, i}]}
    const how = this._searchGroupNow();
    const groups = how === "comodo" ? this._byRoom(results) : how === "prazo" ? this._byDue(results) : how === "quem" ? gruposDeQuem(results).map((g) => (g.id === "quem:" ? g : { ...g, tile: this._pessoaCor(g.name) })) : results.map(({ l, hits }) => ({ id: l.id, name: `${l.name}${l.group ? ` · ${l.group}` : ""}`, color: l.color, icon: l.icon || "list-checks", rows: hits.map((i) => ({ l, i })) }));
    // 2.89.0: the link of a round: while nobody opens or closes a group, only the room of the link is open (the lists and
    // the rooms of the InventarIA arrive little by little: a set of closed ids made in one render would miss the later ones)
    const only = this._openRoom && how === "comodo" && groups.some((x) => fold(x.name) === fold(this._openRoom)) ? fold(this._openRoom) : "";
    const shown = results.flatMap(({ l, hits }) => hits.filter((i) => !this._bulkLocked(l, i)).map((i) => this._bkey(l, i)));
    // 2.175.0 (RE-T14): fora do agrupar por Lista, cada linha diz de que lista é, como no Agora
    const showList = how !== "lista";
    const head = selecting
      ? this._renderSelHead(this._bsel.keys, shown, (keys) => (this._bsel = { ...this._bsel, keys }), () => this._endBulk())
      : html`<div class="res-head">
          <p class="page-sub">${needle ? plural(count, "resultado", "resultados") : this._searchDone ? plural(count, "item", "itens") : plural(count, "pendente", "pendentes")}</p>
          ${count ? html`<button class="text-btn" @click=${() => this._startBulk()}>${icon("list-checks")}Selecionar</button>` : nothing}
        </div>`;
    return html`
      <section class="page ${selecting ? "selecting-page" : ""}">
        ${'' /* 2.135.0 (o dono: "renomear buscar para Tarefas") */}${this._renderPageHead("Tarefas", null)}
        ${/* 2.136.0: o Abrir tudo e o Fechar tudo dos grupos à direita do Procurar (saíram da linha da contagem) */ ""}
        <div class="busca-linha">
        <label class="search-box">
          ${icon("search")}
          <input type="search" data-q="buscar" placeholder="Procurar" .value=${this._query} @input=${(e) => (this._query = e.target.value)} enterkeyhint="search" aria-label="Procurar em todas as listas" /><kbd aria-hidden="true">/</kbd>
          ${this._query ? html`<button class="icon-btn" @click=${() => (this._query = "")} aria-label="Limpar">${icon("x")}</button>` : nothing}
        </label>
        ${selecting ? nothing : this._dobrarTudo(".grp-h, .fila > .mais-head", false)}
        </div>
        ${selecting ? nothing : this._renderFila()}
        ${'' /* 2.117.0 (o dono: "colocar os filtros e o agrupar por dentro de algum card para ficar com as bordas padrões dos
           apps"): o Filtros e o Agrupar por num cartão só (.panel.alto-lista) */}
        <div class="panel alto-lista">
        <button type="button" class="filters-label" id="incluir" tabindex="-1" aria-expanded=${this._incluirShut ? "false" : "true"} @click=${() => {
          this._haptic("light");
          this._incluirShut = !this._incluirShut;
          store.set(INCLUIR_KEY, this._incluirShut);
          this.requestUpdate();
        }}>${icon("sliders-horizontal", "lbl-ic")}Filtros${this._incluirShut ? html`<span class="filters-val">· ${this._filtrosVal(selecting) || "Só pendentes"}</span>` : nothing}</button>
        <div class="incluir ${this._incluirShut ? "shut" : ""}">
        ${'' /* 2.165.10: o --n é o número de escolhas, para caberem todas numa linha quando há lugar (o .filters do styles.js) */}
        <div class="filters" role="group" aria-labelledby="incluir" style="--n:${[!selecting, this._extOn(), this._rooms && this._rooms.encontrado && this._roomsOn(), this._rooms && this._rooms.encontrado && this._equipsOn()].filter(Boolean).length}">
          ${selecting ? nothing : this._searchToggle("circle-check", "Concluídos", this._searchDone, () => (this._searchDone = !this._searchDone))}
          ${/* Serviços externos, Cômodos and Equipamentos only with their option on (off: they aren't there) */ ""}
          ${this._extOn() ? this._searchToggle("hard-hat", "Serviços externos", this._searchExt, () => (this._searchExt = !this._searchExt)) : nothing}
          ${this._rooms && this._rooms.encontrado && this._roomsOn() ? this._searchToggle("door-open", "Cômodos", this._searchRooms, () => (this._searchRooms = !this._searchRooms)) : nothing}
          ${this._rooms && this._rooms.encontrado && this._equipsOn() ? this._searchToggle("package", "Equipamentos", this._searchEquips, () => (this._searchEquips = !this._searchEquips)) : nothing}
        </div>
        ${this._renderSearchWho()}
        </div>
        ${this._renderSearchGroup()}
        </div>
        ${results.length
          ? html`${head}
              <div class="grp-cols" data-resultados>${groups.map((g) => {
                  // 2.67.1: each group folds with a tap on its name (open again each time Buscar is entered)
                  const shut = only ? fold(g.name) !== only : this._searchShut.has(g.id);
                  return html`
                  <div class="panel items search-list" data-group=${g.id} style=${g.color ? colorVars(g.color, this._dark) : ""}>
                    <button type="button" class="grp-h" tabindex="-1" aria-expanded=${shut ? "false" : "true"} @click=${() => {
                      this._haptic("light");
                      if (only) {
                        this._searchShut = new Set(groups.filter((x) => fold(x.name) !== only).map((x) => x.id));
                        this._openRoom = "";
                      }
                      if (shut) this._searchShut.delete(g.id);
                      else this._searchShut.add(g.id);
                      this.requestUpdate();
                    }}><span class="tile" style=${g.tile || ""}>${icon(g.icon)}</span><span class="grp-t"><b>${g.name}</b><span class="grp-n">${plural(g.rows.length, "item", "itens")}</span></span></button>
                    ${shut ? nothing : repeat(g.rows, ({ l, i }) => this._bkey(l, i), ({ l, i }) =>
                      selecting
                        ? this._renderItem(l, i, { showList, selecting: true, selected: this._bsel.keys.has(this._bkey(l, i)), locked: this._bulkLocked(l, i), onToggle: () => this._toggleBulk(l, i) })
                        : this._renderItem(l, i, { showList, query: q, onHold: isDone(i) || this._bulkLocked(l, i) ? null : () => this._startBulk(l, i) }),
                    )}
                  </div>
                `;
                },
              )}</div>
              ${selecting
                ? html`<div class="sel-bar dois">${this._renderSelApagar()}${this._renderSelAlterar()}</div>`
                : nothing}`
          : needle
            ? this._buscaNada("", "", () => (this._query = ""))
            : html`<div class="panel"><div class="empty"><div class="em-icon">${icon("circle-check")}</div><h3>Nada pendente</h3><p>Tudo concluído nas listas.</p></div></div>`}
      </section>
    `;
  }

  // ---------- Buscar › Selecionar: pending items of any list, changed at once (Alterar)

  _bkey(l, i) {
    return `${l.id}|${keyOf(i)}`;
  }

  /** Selecting in Buscar (leaving it ends it: another page has another path). */
  _bselOn() {
    return !!(this._bsel && this._bsel.path === this._path);
  }

  /** Why an item can't be picked (a maintenance or routine of the CronologIA is changed there), or "". */
  _bulkLocked(l, i) {
    return this._mirrored(l.id, i.uid) ? "Vem do CronologIA: mude por lá." : "";
  }

  /** From Selecionar, or holding an item (that one comes selected). */
  _startBulk(l = null, i = null) {
    this._bsel = { path: this._path, keys: new Set(l && i ? [this._bkey(l, i)] : []) };
    this._haptic("light");
    this._selEntry();
  }

  _toggleBulk(l, i) {
    const keys = new Set(this._bsel.keys);
    const k = this._bkey(l, i);
    if (keys.has(k)) keys.delete(k);
    else keys.add(k);
    this._bsel = { ...this._bsel, keys };
  }

  _endBulk() {
    this._bsel = null;
    this._selExit();
  }

  /** The selected items that are still there and pending: [{l, i}]. */
  _bulkRows() {
    // 2.127.0 (o dono, na seleção de uma lista: "opção para alteração em massa, além de transferir de lista… alterar
    // prazo, quem faz, lista e pontos"): o mesmo Alterar do Buscar, com os itens selecionados da lista
    if (!this._bsel && this._sel) {
      const l = this._list(this._sel.listId);
      return l ? (l.items || []).filter((i) => !isDone(i) && this._sel.keys.has(keyOf(i)) && !this._bulkLocked(l, i)).map((i) => ({ l, i })) : [];
    }
    if (!this._bsel) return [];
    const out = [];
    for (const l of this._visible()) for (const i of l.items || []) if (!isDone(i) && this._bsel.keys.has(this._bkey(l, i)) && !this._bulkLocked(l, i)) out.push({ l, i });
    return out;
  }

  /** 2.154.0: the selected items that can be deleted (their list deletes; not the ones of the CronologIA): [{l, i}]. */
  _apagaveis() {
    return this._bulkRows().filter(({ l }) => has(l.features, F.DELETE));
  }

  /**
   * 2.154.0 (o dono: "no caso do resolvia quando seleciono varios a opção de excluir em lote"): Apagar, with the question
   * first (the only red one) and the Desfazer after, as the Apagar of one item.
   */
  _confirmApagarSel() {
    const rows = this._apagaveis();
    const n = rows.length;
    if (!n) return;
    const listas = new Set(rows.map(({ l }) => l.id)).size;
    this._openSheet("confirm", {
      title: n === 1 ? `Apagar “${clip(rows[0].i.summary, 28)}”?` : `Apagar ${n} itens?`,
      text: `${n === 1 ? "Sai" : "Saem"} da${listas > 1 ? "s listas" : " lista"}, com a repetição. Depois, o Desfazer põe de volta.`,
      label: "Apagar",
      run: () => this._apagarSel(rows),
    });
  }

  /** Alterar N itens: each field starts on Manter (nothing changes until another choice). */
  _openBulk() {
    this._openSheet("bulk", { where: null, setDue: false, date: null, time: null, setRooms: false, rooms: [], setEquips: false, equips: [], equipQ: "", equipMore: false, equipAdding: false, setExt: false, ext: null, target: null, setPts: false, pts: 0, ptsCustom: false });
  }

  /**
   * The sheet of Alterar: Prazo, Cômodo, Equipamento, Quem faz and Lista, each only when its option is on
   * (Controlar prazos, Usar cômodos, Usar equipamentos, Serviços externos), as in the item sheet.
   */
  _renderBulkSheet() {
    const f = this._form;
    const rows = this._bulkRows();
    const n = rows.length;
    if (!f || !n) return nothing;
    const canDate = this._dueOn() && rows.some(({ l }) => has(l.features, F.DUE_DATE) || has(l.features, F.DUE_DATETIME));
    const canTime = rows.some(({ l }) => has(l.features, F.DUE_DATETIME));
    const quick = quickDates();
    const isQuick = quick.some((q) => q.date === f.date);
    const keep = (on, change) => html`<button class="pick keep ${on ? "on" : ""}" aria-pressed=${on ? "true" : "false"} @click=${change}>${icon("lock")}<span>Manter</span></button>`;
    const eqOn = this._equipsOn();
    const eqIds = f.setEquips ? f.equips || [] : [];
    const locked = eqOn && eqIds.length > 0;
    const rooms = locked ? this._roomsOfEquips(eqIds) : f.rooms || [];
    const allIds = this._houseRooms().map((c) => c.id);
    const allRooms = !locked && f.setRooms && this._allRooms(rooms);
    const toggleRoom = (id) => {
      const next = rooms.includes(id) ? rooms.filter((x) => x !== id) : [...rooms, id];
      this._setForm({ setRooms: true, rooms: next });
    };
    const e = f.setExt ? f.ext : null;
    const targets = this._L.filter((t) => has(t.features, F.CREATE) && !t.unavailable && !t.hidden);
    const changed = f.setDue || f.setRooms || f.setEquips || f.setExt || !!f.target || !!f.setPts;
    // 2.80.0: with the area Bens, Manter | Nenhum | Casa | Bens first, as in the item (the rooms and the items only after Casa or Bens)
    const bensId = (this._roomsOn() || eqOn) ? this._bensId() : null;
    const where = bensId ? f.where || null : "casa";
    const goWhere = (to) => {
      if (to === (f.where || null)) return;
      const base = { where: to, equipQ: "", equipMore: false, equipAdding: false };
      if (!to) this._setForm({ ...base, setRooms: false, rooms: [], setEquips: false, equips: [] });
      else if (to === "nenhum") this._setForm({ ...base, setRooms: true, rooms: [], setEquips: true, equips: [] });
      else if (to === "bens") this._setForm({ ...base, setRooms: true, rooms: [bensId], setEquips: true, equips: [] });
      else this._setForm({ ...base, setRooms: false, rooms: [], setEquips: false, equips: [] });
    };
    const wOpt = (id, ic, label) => html`<button class="pick ${(f.where || null) === id ? "on" : ""}" aria-pressed=${(f.where || null) === id ? "true" : "false"} @click=${() => goWhere(id)}>${icon(ic)}<span>${label}</span></button>`;
    const eqItems = bensId ? this._equipItems().filter((i) => (i.roomId === bensId) === (where === "bens")) : this._equipItems();
    return html`
      <div class="sheet-head">
        <h3 class="display">${icon("pencil", "sh-ic")}Alterar ${n} ${n === 1 ? "item" : "itens"}</h3>
        <button class="icon-btn" tabindex="-1" @click=${() => this._fechar()} aria-label="Fechar">${icon("x")}</button>
      </div>
      ${canDate
        ? html`<div class="field" data-f="prazo">
            <span class="flabel">${icon("calendar", "lbl-ic")}Prazo</span>
            <div class="chip-row grid">
              ${keep(!f.setDue, () => this._setForm({ setDue: false, date: null, time: null, cal: null }))}
              ${quick.map((q) => html`<button class="pick ${f.setDue && f.date === q.date ? "on" : ""}" @click=${() => this._setForm({ setDue: true, date: q.date, cal: null })}>${icon(quickIc(q.label))}<span>${q.label}</span></button>`)}
              <button class="pick ${f.setDue && f.date && !isQuick ? "on" : ""}" aria-expanded=${f.cal ? "true" : "false"} @click=${() => this._toggleCal()}>
                ${icon("calendar")}<span>${f.setDue && f.date && !isQuick ? shortDate(f.date) : "Outra data"}</span>
              </button>
              <button class="pick ${f.setDue && !f.date ? "on" : ""}" @click=${() => this._setForm({ setDue: true, date: null, time: null, cal: null })}>${icon("x")}<span>Sem prazo</span></button>
            </div>
            ${f.cal ? this._renderCal(f.setDue ? f.date : null, (d) => this._setForm({ setDue: true, date: d, cal: null })) : nothing}
          </div>`
        : nothing}
      ${canDate && canTime && f.setDue && f.date
        ? html`<div class="field" data-f="horario">
            <span class="flabel">${icon("clock", "lbl-ic")}Horário</span>
            <div class="chip-row grid">
              <button class="pick ${!f.time ? "on" : ""}" @click=${() => this._setForm({ time: null })}>${icon("sun")}<span>Dia todo</span></button>
              <button class="pick ${f.time === DEFAULT_TIME ? "on" : ""}" @click=${() => this._setForm({ time: DEFAULT_TIME })}>${icon("clock")}<span>${DEFAULT_TIME}</span></button>
              <button class="pick time-other ${f.time && f.time !== DEFAULT_TIME ? "on" : ""}" @click=${() => this._pickTime("#rv-bulk-time")}>
                ${icon("clock-fading")}<span>${f.time && f.time !== DEFAULT_TIME ? f.time : "Outro horário"}</span>
              </button>
            </div>
            ${this._timeBox("rv-bulk-time", f.time)}
          </div>`
        : nothing}
      ${bensId
        ? html`<div class="field where-field" data-f="onde">
            <span class="flabel">${icon("pin", "lbl-ic")}Onde</span>
            <div class="chip-row where four" role="group" aria-label="Manter, Nenhum, Casa ou Bens">${wOpt(null, "lock", "Manter")}${wOpt("nenhum", "x", "Nenhum")}${wOpt("casa", "house", "Casa")}${wOpt("bens", "car", "Bens")}</div>
          </div>`
        : nothing}
      ${this._roomsOn() && where === "casa"
        ? html`<div class="field" data-f="comodo">
            <span class="flabel">${icon("door-open", "lbl-ic")}Cômodo</span>
            <div class="chip-row grid ${locked ? "locked" : ""}">
              ${keep(!f.setRooms && !locked, () => this._setForm({ setRooms: false, rooms: [] }))}
              <button class="pick ${f.setRooms && !rooms.length && !locked ? "on" : ""}" ?disabled=${locked} @click=${() => this._setForm({ setRooms: true, rooms: [] })}>${icon("x")}<span>Nenhum</span></button>
              ${allIds.length > 1
                ? html`<button class="pick room all-rooms ${allRooms ? "on" : ""}" ?disabled=${locked} @click=${() => this._setForm(allRooms ? { setRooms: true, rooms: [] } : { setRooms: true, rooms: allIds })}>${icon("house")}<span>Todos</span></button>`
                : nothing}
              ${this._houseRooms().map((c) => this._roomPick(c, (f.setRooms || locked) && rooms.includes(c.id), locked, () => toggleRoom(c.id)))}
            </div>
            ${locked ? html`<span class="field-hint">${icon("lock")}<span>Vem ${eqIds.length > 1 ? "dos equipamentos" : "do equipamento"}.</span></span>` : nothing}
          </div>`
        : nothing}
      ${eqOn && (where === "casa" || where === "bens")
        ? html`<div class="field" data-f="equipamento">
            <span class="flabel">${icon("package", "lbl-ic")}${eqIds.length > 1 ? "Equipamentos" : "Equipamento"}</span>
            <div class="chip-row grid">
              ${where === "bens" ? nothing : keep(!f.setEquips, () => this._setForm({ setEquips: false, equips: [], equipAdding: false }))}
              <button class="pick ${f.setEquips && !eqIds.length ? "on" : ""}" @click=${() => this._setForm({ setEquips: true, equips: [], equipAdding: false })}>${icon("x")}<span>Nenhum</span></button>
            </div>
            ${renderEquipPicker({
              lit: { html, nothing },
              icon,
              items: eqItems,
              room: eqIds.length ? this._roomsOfEquips(eqIds)[0] || null : this._roomsOn() && f.setRooms && rooms.length === 1 ? rooms[0] : null,
              roomName: eqIds.length ? this._roomName(this._roomsOfEquips(eqIds)[0]) || "" : this._roomsOn() && f.setRooms && rooms.length === 1 ? this._roomName(rooms[0]) || "" : "",
              value: eqIds,
              query: f.equipQ || "",
              more: !!f.equipMore,
              adding: !!f.equipAdding,
              autofocus: !!f.equipAdding,
              onQuery: (q) => this._setForm({ equipQ: q, equipMore: false }),
              onMore: () => this._setForm({ equipMore: true }),
              onAdd: () => this._setForm({ equipAdding: true, equipQ: "", equipMore: false }),
              onPick: (id) => this._setForm({ setEquips: true, equips: [...eqIds, id], equipQ: "", equipMore: false, equipAdding: false }),
              onRemove: (id) => this._setForm({ equips: eqIds.filter((x) => x !== id) }),
            })}
          </div>`
        : nothing}
      ${this._extOn()
        ? html`<div class="field" data-f="quem-faz">
            <span class="flabel">${icon("hard-hat", "lbl-ic")}Quem faz</span>
            <div class="chip-row ext-row bulk-ext">
              ${keep(!f.setExt, () => this._setForm({ setExt: false, ext: null }))}
              <button class="pick ${f.setExt && !e ? "on" : ""}" @click=${() => this._setForm({ setExt: true, ext: null })}>${icon("house")}<span>Nós mesmos</span></button>
              <button class="pick ${f.setExt && e ? "on" : ""}" @click=${() => this._setForm({ setExt: true, ext: e || true })}>${icon("hard-hat")}<span>Serviço externo</span></button>
            </div>
            ${f.setExt && e
              ? html`<input type="text" class="ext-who" maxlength="60" .value=${e === true ? "" : e} placeholder="Quem? Eletricista, assistência técnica…" aria-label="Quem vai fazer"
                  @input=${(ev) => this._setForm({ ext: ev.target.value.replace(/\s+/g, " ").trim().slice(0, 60) || true })} />`
              : nothing}
          </div>`
        : nothing}
      ${targets.length > 1
        ? html`<div class="field" data-f="lista">
            <span class="flabel">${icon("list-todo", "lbl-ic")}Lista</span>
            <div class="chip-row grid">
              ${keep(!f.target, () => this._setForm({ target: null }))}
              ${targets.map((t) => html`<button class="pick list ${f.target === t.id ? "on" : ""}" style=${colorVars(t.color, this._dark)} @click=${() => this._setForm({ target: t.id })}><span class="dot"></span><span>${t.name}</span></button>`)}
            </div>
          </div>`
        : nothing}
      ${this._ptsActive()
        ? html`<div class="field" data-f="pontos">
            <span class="flabel">${icon("trophy", "lbl-ic")}Pontos para quem concluir</span>
            <div class="chip-row grid pts-row">
              ${keep(!f.setPts, () => this._setForm({ setPts: false, pts: 0, ptsCustom: false }))}
              <button class="pick ${f.setPts && !f.pts && !f.ptsCustom ? "on" : ""}" @click=${() => this._setForm({ setPts: true, pts: 0, ptsCustom: false })}>${icon("x")}<span>Sem pontos</span></button>
              ${POINT_PICKS.map((v) => html`<button class="pick ${f.setPts && f.pts === v && !f.ptsCustom ? "on" : ""}" @click=${() => this._setForm({ setPts: true, pts: v, ptsCustom: false })}>${icon("trophy")}<span>+${v}</span></button>`)}
              <button class="pick ${f.setPts && f.ptsCustom ? "on" : ""}" @click=${() => this._setForm({ setPts: true, ptsCustom: true, pts: f.pts || 15 })}>${icon("trophy")}<span>Outro</span></button>
            </div>
            ${f.setPts && f.ptsCustom
              ? html`<div class="time-row">
                  <input type="text" inputmode="numeric" maxlength="4" class="num" aria-label="Pontos" .value=${String(f.pts || "")} @input=${(e) => this._setForm({ pts: Math.max(0, Math.min(1000, parseInt(soNumero(e), 10) || 0)) })} />
                  <span class="tl">pontos</span>
                </div>`
              : nothing}
          </div>`
        : nothing}
      ${this._avisoSalvar(f)}
      <div class="sheet-actions">
        <button class="btn primary" ?disabled=${!changed || !!f.busy} @click=${() => this._applyBulk()}>${this._icSalva(f, "salvar", "check")}Aplicar</button>
      </div>
    `;
  }

  // ---------- Mais: a menu; Listas, Gráficos and Configurações are screens of their own (Repetição is in Opções)

  /** The tabs of Mais › Configurações, like the CronologIA: [key, label, icon, how the menu says it]. */
  _configTabs() {
    return [
      ...(this.hass.resolvia ? [["integracoes", "Integrações", "blocks", "integrações"]] : []),
      ...(this._data() ? [["dados", "Dados", "archive", "dados e backup"]] : []),
      ["aparencia", "Aparência", "palette", "aparência"],
      ["opcoes", "Opções", "toggle-right", "opções"],
    ];
  }

  /** The tab of Configurações on screen (the first one when the address asks for one that is not there). */
  _configTab() {
    const tabs = this._configTabs();
    const want = this._view().tab;
    return tabs.some((t) => t[0] === want) ? want : tabs[0][0];
  }

  /** The rows of the menu Mais, in order: Listas, Gráficos, Configurações and, last, Sobre. */
  _moreRows() {
    const words = this._configTabs().map((t) => t[3]);
    const cfg = `${words.slice(0, -1).join(", ")} e ${words[words.length - 1]}.`;
    return [
      ["/listas", "list-checks", "Listas", "Nome, cor, ícone e quais aparecem."],
      ["/graficos", "chart-column", "Gráficos", this._chartsLine()],
      ["/relatorio", "clipboard-list", "Relatório", "O que falta fazer, para imprimir ou salvar em PDF."],
      ["/config", "settings-2", "Configurações", cfg[0].toUpperCase() + cfg.slice(1)],
      ["/sobre", "info", "Sobre", "CorrerIA Code, os apps e o GitHub."],
    ];
  }

  /** Section heading of Mais, like the InventarIA: the icon in a soft square, a big title and, optionally, a line about it. */
  /** Memória da IA: the command of the server (get, add, del) -> {lista, max}. */
  _memoriaIaCall(acao, payload = {}) {
    return this.hass.callWS({ type: `resolvia/memoria_ia/${acao}`, ...payload });
  }

  _secHead(ic, title, lead = null) {
    return html`<div class="mais-head"><span class="mais-ic" aria-hidden="true">${icon(ic)}</span><h2>${title}</h2></div>${lead ? html`<p class="panel-lead">${lead}</p>` : nothing}`;
  }

  _renderFoot() {
    // 2.110.2 (o dono: "Coloca a versão e objetivo e não coisas técnicas"): o nome, a versão e o que o app é (a linha do Sobre), só embaixo do Mais
    return html`<p class="foot"><b>Resolv<span class="ia">IA</span></b><br />v${VERSION} · Listas de tarefas com prazos, pontos e repetição.</p>`;
  }

  /** Mais: the menu, like the InventarIA (each row opens its screen; Configurações last). */
  _renderMore() {
    return html`
      <section class="page">
        ${this._renderPageHead("Mais", null)}
        <div class="panel more-menu" role="navigation" aria-label="Mais">
          <ul>
            ${this._moreRows().map(
              ([path, ic, title, text]) => html`<li class=${NA_LATERAL.includes(path) ? "na-lateral" : ""}>
                <button class="more-row" @click=${() => this._openFromMenu(path)}>
                  <span class="mais-ic" aria-hidden="true">${icon(ic)}</span>
                  <span class="mb"><b>${title}</b><span>${text}</span></span>
                  ${icon("chevron-right", "chev")}
                </button>
              </li>`,
            )}
          </ul>
        </div>
        ${this._renderFoot()}
      </section>
    `;
  }

  /** A screen of Mais (Listas): "‹ Mais", its title and what it has. */
  _renderMoreScreen(title, status, body) {
    return html`
      <section class="page">
        ${this._renderPageHead(title, status, true)}
        ${body}
      </section>
    `;
  }

  _listsStatus() {
    const hidden = this._L.filter((l) => l.hidden).length;
    return { text: this._L.length ? `${plural(this._L.length, "lista", "listas")}${hidden ? ` · ${plural(hidden, "oculta", "ocultas")}` : ""}` : "Nenhuma lista" };
  }

  /**
   * Mais › Configurações, in tabs at the top like the CronologIA: /config (Integrações),
   * /config/dados, /config/aparencia, /config/opcoes. Switching tabs replaces the history entry,
   * so Back goes back to the menu.
   */
  _renderConfig() {
    const tabs = this._configTabs();
    const tab = this._configTab();
    const go = (k) => {
      if (k === tab) return;
      this._haptic("light");
      this._go(this._configPath(k), true, history.state && history.state.rvUp ? { rvUp: true } : null);
    };
    const integracoes = () => html`${this._renderRewardsPanel()} ${this._renderRoomsPanel()} ${this._renderCorreriaPanel()} ${this._renderAiPanel()} ${this.hass.resolvia && this._aiOn() ? this._renderMemoriaIa() : nothing} ${this.hass.resolvia && this.hass.resolvia.voiceStatus && this._aiOn() ? this._renderVoicePanel() : nothing} ${this.hass.resolvia && this._aiOn() ? this._renderUsage() : nothing} ${this._renderSensorsPanel()}`;
    // 2.108.0 (o dono: "botões de busca rápida de uma config, vale para todos os apps"): com algo escrito no campo, os
    // cartões de todas as abas, um embaixo do outro, sem as abas; o filtro é pelo texto de cada cartão (_buscaConfig)
    const busca = this._buscando("config");
    const de = { integracoes, dados: () => this._renderDataPanel(), aparencia: () => this._renderAppearanceTab(), opcoes: () => this._renderOptionsTab() };
    // 2.115.0: o Abrir tudo e o Fechar tudo desenham todas as abas por um instante (_cfgTodas), para valer em todas
    const body = busca || this._cfgTodas ? tabs.map(([k]) => (de[k] || de.opcoes)()) : (de[tab] || de.opcoes)();
    return html`
      <section class="page config-page">
        ${this._renderPageHead("Configurações", null, true)}
        ${this._buscaCampo("config", "Procurar", false, this._dobrarTudo(".panel > .mais-head", false, 1, true))}${this._buscaNada("config", "config-nada")}
        ${busca
          ? html`<div class="config-tudo cfg-pares">${body}</div>`
          : html`<div class="tabs-wrap"><div class="seg compact more-tabs" role="tablist" aria-label="Seções de Configurações" @scroll=${() => this._markTabs()}>
          ${tabs.map(([k, label, ic]) => html`<button class=${tab === k ? "on" : ""} role="tab" aria-selected=${tab === k ? "true" : "false"} @click=${() => go(k)}>${icon(ic)}<span>${label}</span></button>`)}
        </div><span class="tabs-fim esq" aria-hidden="true">${icon("chevron-left")}</span><span class="tabs-fim dir" aria-hidden="true">${icon("chevron-right")}</span></div>
        <div class="cfg-pares" role="tabpanel" aria-label=${tabs.find((t) => t[0] === tab)[1]}>${body}</div>`}
      </section>
    `;
  }

  /**
   * Inativos no fim, recolhidos (a rule of every app of the family): what is off goes in a section at the end of the
   * list, folded at first, with its name and how many, Nome (n); a tap opens it. `key` tells the sections apart (each stays as
   * it was while the app is open); `row` draws each one.
   */
  /** Mais › Listas: name, color, icon and show/hide of each list; new lists. */
  _renderListsTab() {
    const sw = (on, label, ev) => html`<label class="switch"><input type="checkbox" switch role="switch" .checked=${on} @change=${ev} aria-label=${label} /><span class="track"></span></label>`;
    // the ones turned off go last, folded under Inativas; 2.108.0: a busca rápida filtra pelo nome
    const acha = (l) => this._casa("listas", l.name, l.group || "");
    const off = this._L.filter((l) => l.hidden && acha(l));
    const on = this._L.filter((l) => !l.hidden && acha(l));
    const row = (l) => html`
      <div class="row ${l.hidden ? "inact" : ""}" data-resultado style=${colorVars(l.color, this._dark)}>
        <button class="tile ${l.icon ? "" : "sem"}" @click=${() => this._openCustomize(l)} aria-label="Personalizar ${l.name}">${l.icon ? icon(l.icon) : nothing}</button>
        <button class="grow" data-abre style="text-align:left" @click=${() => this._openCustomize(l)}>
          <div class="label">${l.name}</div>
          ${l.group ? html`<div class="hint">${l.group}</div>` : nothing}
        </button>
        <span class="abre-sep" aria-hidden="true"></span>${sw(!l.hidden, `Mostrar ${l.name}`, (e) => this._saveListPrefs(l.id, { hidden: e.target.checked ? null : true }))}
      </div>
    `;
    // 2.153.0 (o dono: "opção de abrir/fechar tudo aqui… a parte Inativas deve ser um card separado embaixo. E dai o abrir
    // fechar deve vale para todos… Acredito que serão cards de nome 'Ativos' e outro 'Inativos'"): o cartão Ativas e, com
    // alguma desligada, o Inativas embaixo, fechado de início (o PADROES.md, «Inativos no fim, recolhidos»); o Abrir tudo e
    // o Fechar tudo dos dois ao lado do Procurar (sem a busca, na linha fina)
    const buscando = this._buscando("listas");
    const cab = (ic, titulo, n) => html`<div class="mais-head"><span class="mais-ic" aria-hidden="true">${icon(ic)}</span><h2>${titulo}</h2><small class="mh-count">${n}</small></div>`;
    const dobrar = this._dobrarTudo(".lists-panel > .mais-head", this._L.length < 2);
    return html`
        ${this._L.length > 1 ? this._buscaCampo("listas", "Procurar lista", !on.length && !off.length, dobrar) : dobrar}
        ${on.length || !buscando
          ? html`<section class="panel lists-panel" id="listas-ativas" data-resultados>
              ${cab("list-checks", "Ativas", on.length)}
              ${on.length ? repeat(on, (l) => l.id, row) : html`<div class="row"><div class="hint">${this._L.length ? "Nenhuma lista ativa." : "Nenhuma lista encontrada."}</div></div>`}
              ${/* 2.112.0 (o dono: "O botão nova lista deve sair da parte de Minhas listas e ir para listas"); 2.149.0 (o dono:
                 "dai aqui tirar o nova lista"): o Adicionar do alto e o + da barra criam a lista aqui; o Nova lista no fim, só
                 sem nenhuma lista (o PADROES.md, «Nova coisa no fim da lista») */ ""}
              ${this._L.length ? nothing : this._renderNewList()}
            </section>`
          : nothing}
        ${off.length
          ? html`<section class="panel lists-panel inativas ${buscando ? "buscando" : ""}" id="listas-inativas" data-inicio-fechado data-resultados>${cab("eye-off", "Inativas", off.length)}${repeat(off, (l) => l.id, row)}</section>`
          : nothing}

        ${this.hass.user && this.hass.user.is_admin
          ? html`<div class="panel">
              <button class="row" @click=${() => this._openInHA("/todo")}>
                <span class="tile" style=${colorVars(colorById("grafite"), this._dark)}>${icon("external-link")}</span>
                <span class="grow"><div class="label">Abrir as Tarefas do Home Assistant</div></span>
                ${icon("chevron-right")}
              </button>
            </div>`
          : nothing}

    `;
  }

  /** Mais › Configurações › Opções › Repetição: the switch and, in the box under it, the tasks that come back by
   *  themselves (2.94.1: a sub-section of the switch, not a card of its own). */
  _renderRulesPanels() {
    if (!this._rulesOk) return nothing;
    const on = this._repeatOn();
    const n = this._rules.length;
    return html`<div class="panel" id="repeticao">
              ${this._secHead("repeat", "Repetição")}
              <div class="row switch-row">
                <div class="grow">
                  <div class="label">${icon("repeat", "lbl-ic")}Repetir tarefas</div>
                  <div class="hint" style="white-space:normal">Depois de concluído, o item volta sozinho: alguns dias depois, em dias da semana, num dia do mês ou do ano.</div>
                </div>
                <label class="switch"><input type="checkbox" switch role="switch" .checked=${on} @change=${(e) => this._toggleRepeat(e)} aria-label="Repetir tarefas" /><span class="track"></span></label>
              </div>
              ${!on && !n
                ? nothing
                : html`<div class="sub-op"><div class="sub-box rep-list ${on ? "" : "paused"}" id="repetem">
                    <div class="sub-tit">${icon("rotate-ccw", "lbl-ic")}<span>Tarefas que se repetem</span>${n ? html`<small>${n}</small>` : nothing}</div>
                    ${n < 2 ? nothing : this._buscaCampo("repete", "Procurar tarefa", n > 0 && !this._rules.some((r) => this._casa("repete", r.summary || r.match, (this._list(r.entity_id) || {}).name || "")))}
                    ${!on && n
                      ? html`<p class="panel-lead">Não voltam mais sozinhas. Apague para limpar.</p>
                          <div class="btn-row sec-actions"><button class="btn danger sm" @click=${() => this._confirmClearRules(false)}>${icon("trash")}Apagar ${plural(n, "repetição", "repetições")}</button></div>`
                      : nothing}
                    ${n
                      ? html`<div data-resultados>${this._rules.map((r) => {
                          const l = this._list(r.entity_id);
                          if (!l || !this._casa("repete", r.summary || r.match, l.name)) return nothing;
                          return html`<div class="row" data-resultado style=${colorVars(l.color, this._dark)}>
                            <span class="tile">${icon("repeat")}</span>
                            <button class="grow" data-abre style="text-align:left" @click=${() => this._go(`/lista/${l.id}`)}>
                              <div class="label">${r.summary || r.match}</div>
                              <div class="hint">${l.name} · ${rotulo(r)}${!on ? " · desligada" : r.reopen_at ? ` · ${this._voltaDe(r)}` : ""}</div>
                            </button>
                            <button class="icon-btn" style="color:var(--rv-muted)" aria-label="Parar de repetir" @click=${() => this._setRule(r.entity_id, { uid: r.uid, summary: r.match || r.summary, days: null })}>${icon("x")}</button>
                          </div>`;
                        })}</div>`
                      : html`<div class="row"><div class="hint" style="white-space:normal">Nenhum item se repete. Abra um item e escolha em Repete.</div></div>`}
                  </div></div>`}
            </div>`;
  }

  /** Repetir tarefas: turning it off with repetitions asks first, and deletes them. */
  _toggleRepeat(e) {
    const on = e.target.checked;
    if (on || !this._rules.length) return this._saveAppPrefs({ repeat_on: on });
    e.target.checked = true; // until confirmed
    this._confirmClearRules(true);
  }

  _confirmClearRules(turnOff) {
    const n = this._rules.length;
    this._openSheet("confirm", {
      title: turnOff ? "Desligar a repetição?" : "Apagar as repetições?",
      text: `${plural(n, "item se repete", "itens se repetem")}. ${turnOff ? "Ao desligar, o app apaga as repetições" : "O app apaga as repetições"}. Os itens continuam nas listas, mas não voltam mais sozinhos depois de concluídos.`,
      label: turnOff ? `Apagar e desligar` : `Apagar ${plural(n, "repetição", "repetições")}`,
      run: async () => {
        this._closeSheet();
        try {
          await this.hass.callWS({ type: "resolvia/recurring/clear" });
          if (turnOff) await this._saveAppPrefs({ repeat_on: false });
          this._haptic("warning");
          this._showToast(`${plural(n, "repetição apagada", "repetições apagadas")}${turnOff ? " · repetição desligada" : ""}`);
        } catch (err) {
          this._showToast(naoDeu("Não consegui apagar as repetições.", err));
        }
      },
    });
  }

  /** Mais › Configurações › Opções: the deadlines, how the lists show (and the Observações field), Quem faz and the repetition. */
  _renderOptionsTab() {
    const sw = (on, label, ev) => html`<label class="switch"><input type="checkbox" switch role="switch" .checked=${on} @change=${ev} aria-label=${label} /><span class="track"></span></label>`;
    const dueOn = this._dueOn();
    return html`
        <div class="panel">
          ${this._secHead("calendar-clock", "Prazos")}
          <div class="row">
            <div class="grow"><div class="label">${icon("calendar-clock", "lbl-ic")}Controlar prazos</div><div class="hint" style="white-space:normal">O que vence fica vermelho e aparece no Agora.</div></div>
            ${sw(dueOn, "Controlar prazos", (e) => this._saveAppPrefs({ due_off: e.target.checked ? null : true }))}
          </div>
          ${dueOn ? this._renderDueAlert(sw) : nothing}
        </div>
        <div class="panel">
          ${this._secHead("layout-list", "Exibição")}
          <div class="row">
            <div class="grow"><div class="label">${icon("layers", "lbl-ic")}De onde vem</div><div class="hint" style="white-space:normal">Junta as listas que vêm do mesmo lugar, como as da Alexa.</div></div>
            ${sw(this._app("group_by_device", true), "De onde vem", (e) => this._saveAppPrefs({ group_by_device: e.target.checked }))}
          </div>
          <div class="row">
            <div class="grow"><div class="label">${icon("list-checks", "lbl-ic")}Mostrar os concluídos</div><div class="hint">Ficam à vista no fim da lista.</div></div>
            ${sw(this._app("show_done", false), "Mostrar os concluídos", (e) => this._saveAppPrefs({ show_done: e.target.checked }))}
          </div>
          <div class="row">
            <div class="grow"><div class="label">${icon("notebook-pen", "lbl-ic")}Observações</div><div class="hint" style="white-space:normal">Cada item ganha um campo para os detalhes.</div></div>
            ${sw(this._notesOn(), "Observações", (e) => this._saveAppPrefs({ notes_off: e.target.checked ? null : true }))}
          </div>
          <div class="row">
            <div class="grow"><div class="label">${icon("user-round", "lbl-ic")}De quem é</div><div class="hint" style="white-space:normal">Cada lista pode ser de uma pessoa.</div></div>
            ${sw(this._ownersOn(), "De quem é", (e) => this._saveAppPrefs({ owners_on: e.target.checked ? true : false }))}
          </div>
        </div>
        ${this._renderExternalOption(sw)}
        ${this._renderRulesPanels()}
        ${this._renderShortcut()}
    `;
  }

  /**
   * Opções › Atalho no celular: the path of the panel, for a pinned shortcut of the Home Assistant app (Android) that
   * opens the ResolvIA straight from the home screen. Only inside Home Assistant (the path comes from the server).
   */
  _renderShortcut() {
    const path = this.hass && this.hass.resolvia && this.hass.resolvia.atalho;
    if (!path) return nothing;
    return html`<div class="panel shortcut">
      ${this._secHead("smartphone", "Atalho no celular", "Um ícone na tela inicial do celular que abre o ResolvIA direto.")}
      <ol class="steps">
        <li>No app do Home Assistant: <b>Configurações › Aplicativo complementar › Gerenciar atalhos</b>.</li>
        <li>Em <b>Atalho fixado</b>, escolha o tipo <b>Painel</b> e cole o <b>Caminho</b> abaixo.</li>
      </ol>
      <label class="field">
        <span class="flabel">${icon("smartphone", "lbl-ic")}Caminho</span>
        <span class="copy-row"
          ><input type="text" id="rv-atalho" readonly .value=${path} @focus=${(e) => e.target.select()} /><button
            type="button"
            class="btn outline"
            @click=${() => this._copyShortcut()}
          >
            ${icon("copy")}Copiar
          </button></span
        >
      </label>
    </div>`;
  }

  /** Copiar of Atalho no celular: over http there is no clipboard, so the text stays selected for a long press. */
  async _copyShortcut() {
    const input = this.renderRoot.querySelector("#rv-atalho");
    try {
      await navigator.clipboard.writeText(input.value);
      this._showToast("Caminho copiado");
    } catch {
      input.focus();
      input.select();
      this._showToast("Toque e segure no texto para copiar");
    }
  }

  /**
   * Prazos › Avisar o que vence hoje: once a day, at the time chosen, each person chosen in Quem recebe gets on their
   * phone what is due today on their lists (Personalizar › De quem é) and on everyone's. The app looks at the person,
   * never at a device: the phones are the ones tied to each person in Home Assistant. The same piece as in every app
   * of the family (the model is the GerencIA): the time in a box of the app (no AM/PM), a button for each person of
   * the house (the same size, side by side) and, under them, Testar no meu celular (the whole width).
   */
  _renderDueAlert(sw) {
    const on = this._app("due_alert", false) === true;
    const time = /^\d{2}:\d{2}$/.test(this._app("due_alert_time", "")) ? this._app("due_alert_time") : "08:00";
    const people = this._alertPeople;
    if (on && people === undefined) this._loadAlertPeople();
    const me = (people || []).find((p) => p.me);
    const list = (ns) => (ns.length > 1 ? `${ns.slice(0, -1).join(", ")} e ${ns.at(-1)}` : ns[0]);
    const chosen = this._alertChosen();
    const isOn = (p) => !chosen || chosen.includes(p.id);
    const without = (people || []).filter((p) => isOn(p) && !p.phone).map((p) => p.name);
    const antes = this._app("due_alert_days", 0) || 0;
    const outro = this._antesOutro || (antes && antes !== 1 && antes !== 3);
    const why = !people ? "" : !me ? "Sua conta não está ligada a uma pessoa no Home Assistant." : !me.phone ? "Nenhum celular ligado a você no Home Assistant." : "";
    return html`<div class="row">
        <div class="grow"><div class="label">${icon("bell", "lbl-ic")}Avisar o que vence hoje</div><div class="hint" style="white-space:normal">Cada pessoa recebe no celular os itens das listas dela e das listas de todos.</div></div>
        ${sw(on, "Avisar o que vence hoje", (e) => this._saveAppPrefs({ due_alert: e.target.checked ? true : null }))}
      </div>
      ${on
        ? html`<div class="sub-op"><div class="sub-box due-alert">
            <div class="alert-when">
              <label class="field">
                <span class="flabel">${icon("clock", "lbl-ic")}Horário</span>
                <select class="select remind-time" aria-label="Horário do aviso" .value=${live(time)} @change=${(e) => /^\d{2}:\d{2}$/.test(e.target.value) && this._saveAppPrefs({ due_alert_time: e.target.value })}>
                  ${timeSlots(time).map((t) => html`<option value=${t} ?selected=${t === time}>${t}</option>`)}
                </select>
              </label>
            </div>
            ${/* 2.183.0 (a ideia «Avisar alguns dias antes») */ ""}
            <div class="field">
              <span class="flabel" id="alerta-antes">${icon("calendar-clock", "lbl-ic")}Quando avisar</span>
              <div class="due-who" role="radiogroup" aria-labelledby="alerta-antes">
                ${[[0, "No dia", "sun"], [1, "Na véspera", "sunrise"], [3, "3 dias antes", "calendar-days"]].map(
                  ([n, nome, ic]) => html`<button type="button" class="pick ${!outro && antes === n ? "on" : ""}" role="radio" aria-checked=${!outro && antes === n ? "true" : "false"} @click=${() => this._mudaAntes(n)}>${icon(ic)}<span>${nome}</span></button>`,
                )}
                <button type="button" class="pick ${outro ? "on" : ""}" role="radio" aria-checked=${outro ? "true" : "false"} @click=${() => this._mudaAntes(antes || 7, true)}>${icon("pencil")}<span>Outro</span></button>
              </div>
              ${outro
                ? html`<div class="time-row">
                    <input type="text" inputmode="numeric" maxlength="2" class="num" aria-label="Quantos dias antes" .value=${live(String(antes))} @input=${soNumero} @change=${(e) => this._mudaAntes(Math.max(1, Math.min(30, parseInt(e.target.value, 10) || antes)), true)} />
                    <span class="tl">${antes === 1 ? "dia" : "dias"} antes</span>
                  </div>`
                : nothing}
              ${antes ? html`<div class="field-hint">${icon("info")}<span>Um aviso só, com o que vence hoje e o que vence ${antes === 1 ? "amanhã" : `em ${antes} dias`}.</span></div>` : nothing}
            </div>
            <div class="field">
              <span class="flabel">${icon("users", "lbl-ic")}Quem recebe</span>
              ${people === null
                ? html`<p class="field-hint">Não consegui ver as pessoas da casa.</p><button type="button" class="btn outline" @click=${() => { this._alertPeople = undefined; }}>${icon("rotate-ccw")}Tentar de novo</button>`
                : people === undefined
                ? html`<p class="field-hint">Procurando as pessoas da casa…</p>`
                : people.length
                  ? html`<div class="due-who" role="group" aria-label="Quem recebe">${people.map(
                      (p) => html`<button type="button" class="dw ${isOn(p) ? "on" : ""} ${p.phone ? "" : "off"} ${this._pessoaCor(p.name) ? "cor" : ""}" style=${this._pessoaCor(p.name)} aria-pressed=${isOn(p) ? "true" : "false"} @click=${() => this._toggleAlertPerson(p)}>${icon("user-round")}<b>${p.name}</b>${p.phone ? nothing : html`<span>sem celular</span>`}</button>`,
                    )}</div>
                    ${without.length
                      ? html`<p class="field-hint">${icon("info")}<span>Sem celular para ${list(without)}: ligue o celular à pessoa no Home Assistant.</span></p>`
                      : nothing}`
                  : html`<p class="field-hint">${icon("info")}<span>Nenhuma pessoa da casa no Home Assistant.</span></p>`}
            </div>
            <button class="btn outline remind-test" ?disabled=${!me || !me.phone} @click=${() => this._testDueAlert()}>${icon("send")}Testar no meu celular</button>
            ${/* o porquê na tela, embaixo do botão: no celular o title não aparece (a skill textos, regra 6) */ ""}${why ? html`<p class="field-hint test-why">${icon("info")}<span>${why}</span></p>` : nothing}
          </div></div>`
        : nothing}`;
  }

  /** Quando avisar (2.183.0): quantos dias antes; outro: o campo livre fica à vista, também com um número dos botões. */
  _mudaAntes(n, outro = false) {
    this._haptic("light");
    this._antesOutro = outro;
    this.requestUpdate();
    if (n !== (this._app("due_alert_days", 0) || 0)) this._saveAppPrefs({ due_alert_days: n || null });
  }

  /** Quem recebe: the persons chosen (person.*), or null when nobody was chosen by hand (every person of the house). */
  _alertChosen() {
    const v = this._app("due_alert_people", null);
    return Array.isArray(v) ? v : null;
  }

  /** A tap on a person: in or out of Quem recebe. The first tap writes the list (until then, everyone). */
  _toggleAlertPerson(p) {
    const all = (this._alertPeople || []).map((x) => x.id).filter(Boolean);
    const chosen = this._alertChosen() || all;
    const next = chosen.includes(p.id) ? chosen.filter((id) => id !== p.id) : [...chosen, p.id];
    this._haptic("light");
    // everyone again: back to "every person of the house" (a new person gets it too)
    this._saveAppPrefs({ due_alert_people: all.every((id) => next.includes(id)) ? null : next });
  }

  /** Who gets the alert of Prazos: [{id, name, phone: has a phone, me}]; undefined while looking, null when it failed. */
  async _loadAlertPeople() {
    if (this._alertPeopleLoading) return this._alertPeople;
    this._alertPeopleLoading = true;
    try {
      this._alertPeople = this._prefsRemote ? await this.hass.callWS({ type: "resolvia/due_alert/people" }) : [];
    } catch (e) {
      this._alertPeople = null;
    }
    this._alertPeopleLoading = false;
    this.requestUpdate();
    return this._alertPeople;
  }

  async _testDueAlert() {
    try {
      const res = await this.hass.callWS({ type: "resolvia/due_alert/test" });
      this._showToast(res && (res.today || res.soon) ? "Aviso enviado para o seu celular. Toque no aviso para abrir o Agora." : "Aviso enviado para o seu celular (nada vence hoje).");
    } catch (err) {
      this._showToast(naoDeu("Não consegui enviar o aviso.", err));
    }
  }

  /** Mais › Configurações › Aparência: theme and color. */
  _renderAppearanceTab() {
    const daily = this._accentDaily();
    // a color saved before that left the palette shows as the nearest one (the saved choice stays)
    const accent = daily ? this._accent().id : (colorById(this._app("accent", "vermelho")) || PALETTE[0]).id;
    return html`
        <div class="panel">
          ${this._secHead("contrast", "Tema", "Cada aparelho guarda a sua escolha.")}
          ${themePicker({ theme: this._theme, onTheme: (k) => this._setTheme(k), icon })}
        </div>
        <div class="panel">
          ${this._secHead("palette", "Cor do app", "Vale para todos os aparelhos.")}
          <div class="row switch-row daily-row">
            <div class="grow"><div class="label">${icon("calendar", "lbl-ic")}Cor do dia</div><div class="hint">Muda a cor do app todo dia.</div></div>
            <label class="switch"><input type="checkbox" switch role="switch" .checked=${daily} @change=${(e) => this._saveAppPrefs({ accent_daily: e.target.checked ? null : false })} aria-label="Cor do dia" /><span class="track"></span></label>
          </div>
          ${colorPicker({ palette: PALETTE, value: accent, onPick: (id) => this._saveAppPrefs({ accent: id === "vermelho" ? null : id, accent_daily: false }) })}
        </div>
    `;
  }

  /** Mais › Configurações › Integrações › Sensores no Home Assistant: off unless turned on; off removes it. */
  _renderSensorsPanel() {
    if (!this.hass.resolvia) return nothing;
    const on = this._app("sensors_on", false) === true;
    return html`<div class="panel" id="sensores">
      ${this._secHead("activity", "Sensores no Home Assistant")}
      <div class="row switch-row">
        <div class="grow"><div class="label">${icon("activity", "lbl-ic")}Criar sensores</div><div class="hint" style="white-space:normal">O que o ResolvIA acompanha aparece no Home Assistant, para usar em painéis e automações.</div></div>
        <label class="switch"><input type="checkbox" switch role="switch" .checked=${on} @change=${(e) => this._saveAppPrefs({ sensors_on: e.target.checked ? true : null })} aria-label="Criar sensores" /><span class="track"></span></label>
      </div>
      ${on
        ? html`<div class="sub-op"><div class="sub-box sensor-list">
            ${[
              ["sensor.resolvia_atrasados", "itens atrasados"],
              ["sensor.resolvia_vence_hoje", "o que vence hoje"],
              ["sensor.resolvia_paradas", "itens parados há mais de 30 dias"],
              ["binary_sensor.resolvia_compras", "ligado com algo para comprar"],
              ...(this._aiOn() ? [["sensor.resolvia_ia_hoje", "pedidos à IA hoje"]] : []),
            ].map(([id, what]) => html`<div class="sensor-row"><code>${id}</code><span>${what}</span></div>`)}
          </div></div>`
        : nothing}
    </div>`;
  }

  _renderAiPanel() {
    if (!this.hass.resolvia) return nothing;
    const on = this._aiOn();
    const sw = html`<div class="row switch-row">
        <div class="grow"><div class="label">${icon("sparkles", "lbl-ic")}Usar IA</div><div class="hint" style="white-space:normal">A IA lê fotos e mensagens, escolhe o Comece por aqui e conversa com você.</div></div>
        <label class="switch"><input type="checkbox" switch role="switch" .checked=${on} @change=${(e) => this._saveAppPrefs({ ai_off: e.target.checked ? null : true })} aria-label="Usar IA" /><span class="track"></span></label>
      </div>`;
    if (!on) {
      return html`<div class="panel" id="leitura-ia">
        ${this._secHead("sparkles", "IA", "Usa a IA do Home Assistant ou o Claude e o Gemini pelo CorrerIA.")}
        ${sw}
      </div>`;
    }
    const ai = this._aiInfo();
    const ents = ai.entities || [];
    const sel = this._app("ai_entity", "");
    const selPhotos = this._app("ai_photos", "");
    const tone = this._aiChecking ? "off" : ai.ready && ai.images ? "ok" : ai.ready ? "warn" : "bad";
    const title = this._aiChecking ? "Verificando…" : ai.ready && ai.images ? "Pronta para ler fotos" : ai.ready ? "Só lê mensagens" : ai.sem_ia ? "Não configurada" : "A IA não está pronta";
    let detail = "";
    if (ai.ready && ai.using) {
      detail = `Usando ${ai.using.name}${sel ? "" : ", a IA padrão do Home Assistant"}.`;
      if (ai.photos) detail += ` Para fotos, ${ai.photos.name}.`;
    }
    if (ai.sem_ia) detail = `Nenhuma IA no Home Assistant. ${ents.length ? "Escolha uma na lista abaixo." : "Siga os passos abaixo."}`;
    else if (ai.reason) detail = `${detail} ${ai.reason}`.trim();
    return html`<div class="panel" id="leitura-ia">
      ${this._secHead("sparkles", "IA", "Usa a IA do Home Assistant ou o Claude e o Gemini pelo CorrerIA.")}
      ${sw}
      <div class="sub-op"><div class="sub-box">
      <div class="ai-state ${tone}"><span class="dot"></span><div><b>${title}</b>${detail ? html`<span>${detail}</span>` : nothing}</div></div>
      ${ents.length || sel || selPhotos
        ? html`<label class="field">
              <span class="flabel">${icon("message-circle", "lbl-ic")}Para conversar</span>
              <select class="select" aria-label="IA para conversar" @change=${(e) => this._chooseAi(e.target.value)}>
                <option value="" ?selected=${!sel}>Padrão do Home Assistant</option>
                ${ents.map((e) => html`<option value=${e.id} ?selected=${e.id === sel}>${e.name}${e.available ? "" : " (indisponível)"}</option>`)}
                ${/* a escolhida que saiu (do Home Assistant ou do CorrerIA): só o nome, que cabe na caixa no celular; o porquê vai no alto do cartão */ ""}
                ${sel && !ents.some((e) => e.id === sel) ? html`<option value=${sel} selected>${aiLabel(sel)}</option>` : nothing}
              </select>
            </label>
            <label class="field">
              <span class="flabel">${icon("scan-text", "lbl-ic")}Para ler fotos e PDFs</span>
              <select class="select" aria-label="IA para ler fotos e PDFs" @change=${(e) => this._chooseAi(e.target.value, "ai_photos")}>
                <option value="" ?selected=${!selPhotos}>Igual à de conversar</option>
                ${ents.filter((e) => e.images || e.id === selPhotos).map((e) => html`<option value=${e.id} ?selected=${e.id === selPhotos}>${e.name}${e.available ? "" : " (indisponível)"}</option>`)}
                ${selPhotos && !ents.some((e) => e.id === selPhotos) ? html`<option value=${selPhotos} selected>${aiLabel(selPhotos)}</option>` : nothing}
              </select>
            </label>`
        : nothing}
      ${/* 2.175.0: sem resposta do Home Assistant, ou com a escolhida que saiu, os passos não ajudam: o porquê está em cima */ ""}
      ${!ai.sem_ia && !(ai.ready && !ai.images)
        ? nothing
        : html`<div class="steps-box">
            <b>Como configurar</b>
            <ol class="steps">
              <li>No Home Assistant, abra Configurações › Dispositivos e serviços › Adicionar integração.</li>
              <li>Escolha a IA: Anthropic para o Claude, OpenAI, Google Gemini ou Ollama, que roda em casa e é de graça. Cole a chave quando o Home Assistant pedir.</li>
              <li>Na integração, adicione uma tarefa de IA. Para ler fotos, escolha um modelo que entenda imagens.</li>
              <li>Volte aqui e escolha essa IA na lista.</li>
            </ol>
          </div>`}
      </div></div>
      ${/* o dono: "Botões devem ter a mesma largura": o Verificar de novo fora do quadro recuado, no fim do cartão, com a mesma largura e o mesmo lado dos outros botões */ ""}
      <div class="ai-actions"><button class="btn outline" ?disabled=${this._aiChecking} @click=${() => this._refreshAi()}>${icon("rotate-ccw")}Verificar de novo</button></div>
    </div>`;
  }

  // ---------- sheets

  /** 2.126.0: a janela de cadastro sozinha sem onde criar: o porquê e o Fechar (o fechou para o CorrerIA). */
  _renderJanelaVazia() {
    if (this._janela.fase !== "vazia") return nothing;
    // 2.128.0: a Nova lista sem quem administra o Home Assistant
    const lista = this._janela.tipo === "lista";
    const editar = !!this._janela.editar; // 2.140.0: a tarefa que não está mais aberta
    const titulo = editar ? "Editar item" : lista ? "Nova lista" : "Novo item";
    const porque = editar ? "Esse item não está mais aberto nessa lista." : lista ? "Só quem administra o Home Assistant cria listas." : "Nenhuma lista aceita itens novos.";
    return html`<div class="janela-vazia">
      <div class="sheet-head"><h3 class="display">${icon(editar ? "pencil" : lista ? "list-plus" : "plus", "sh-ic")}${titulo}</h3></div>
      <p class="sheet-note with-icon">${icon("circle-alert")}<span>${porque}</span></p>
      <div class="sheet-actions"><button class="btn outline" @click=${() => this._janelaOrdem()}>${icon("x")}Fechar</button></div>
    </div>`;
  }

  /** O Falar (e o Transcrevendo… depois dele): a janela pequena, até 440 px no computador, também quando é um passo da
   * janela larga de adicionar (o dono: "a tela do falar pode ficar bem menor, para todos os apps"); nos outros passos, a
   * largura de sempre. */
  _passoFalar() {
    const f = this._form || {};
    return this._sheet === "import" && (f.step === "voice" || (f.step === "loading" && f.prevStep === "voice"));
  }

  _renderSheet() {
    if (!this._sheet) return nothing;
    let body = nothing;
    if (this._sheet === "item") body = this._renderItemSheet();
    else if (this._sheet === "customize") body = this._renderCustomize();
    else if (this._sheet === "confirm") body = this._renderConfirm();
    else if (this._sheet === "backups") body = this._renderBackups();
    else if (this._sheet === "import") body = this._renderImportSheet();
    else if (this._sheet === "versions") body = this._renderVersions();
    else if (this._sheet === "who") body = this._renderWhoSheet();
    else if (this._sheet === "move") body = this._renderMoveSheet();
    else if (this._sheet === "adiar") body = this._renderAdiarSheet(); // 2.183.0
    else if (this._sheet === "lembrar") body = this._renderLembrar(); // 2.187.0
    else if (this._sheet === "passos") body = this._renderPassos(); // 2.188.0
    else if (this._sheet === "apagados") body = this._renderApagados(); // 2.183.0
    else if (this._sheet === "bulk") body = this._renderBulkSheet();
    else if (this._sheet === "chat") body = this._renderChatSheet();
    else if (this._sheet === "cards") body = this._renderCardsSheet();
    else if (this._sheet === "graficos") body = this._renderChartsSheet(); // 2.165.2: Gráficos › Ordem dos cartões
    else if (this._sheet === "relatorio") body = this._renderRepSheet(); // 2.185.0: Relatório › Ordem dos cartões
    else if (this._sheet === "lista") body = this._renderNovaLista();
    else if (this._sheet === "crono") body = this._renderCrono(); // 2.153.0: o Editar da CronologIA
    const cr = this._sheet === "crono" ? `sheet-cr ${this._cq && this._cq.pronto ? "pronto" : ""}` : "";
    const falar = this._passoFalar();
    return html`
      <div class="scrim ${this._sheet === "chat" ? "chat-scrim" : ""}" @click=${() => this._fechar()}></div>
      <div class="sheet ${JANELAS_LARGAS.has(this._sheet) && !falar ? "larga" : ""} ${falar ? "falar" : ""} ${this._sheet === "chat" ? "sheet-chat" : ""} ${cr}" tabindex="-1" role="dialog" aria-modal="true" style=${this._cronoAltura()} @keydown=${(e) => e.key === "Escape" && this._fechar()}>
        ${body}
      </div>
      ${this._renderSair()}
    `;
  }

  /** 2.108.0: as janelas com Salvar (a pergunta antes de fechar sem salvar) e o que salva cada uma. */
  _guardaSalvar(sheet) {
    return { item: "_saveItem", customize: "_saveCustomize", bulk: "_applyBulk", lista: "_saveNovaLista" }[sheet] || "";
  }

  /** 2.128.0: a janela Nova lista (o Adicionar do CorrerIA e o /novo/lista): o Nome e a Cor, como a de uma categoria. */
  _renderNovaLista() {
    const f = this._form;
    return html`
      <div class="sheet-head">
        <h3 class="display">${icon("list-plus", "sh-ic")}Nova lista</h3>
        <button class="icon-btn" tabindex="-1" @click=${() => this._fechar()} aria-label="Fechar">${icon("x")}</button>
      </div>
      <label class="field">
        <span class="flabel">${icon("pencil", "lbl-ic")}Nome</span>
        <textarea rows="1" data-obrigatorio="name" aria-required="true" aria-invalid=${this._falta === "name" ? "true" : "false"} aria-describedby="falta-name" .value=${f.name} @input=${(e) => ((this._falta = ""), this._setForm({ name: e.target.value }))} @keydown=${(e) => e.key === "Enter" && !e.shiftKey && !e.isComposing && e.keyCode !== 229 && (e.preventDefault(), this._saveNovaLista())} placeholder="Nome da lista"></textarea>
        ${this._oQueFalta("name", "Escreva o nome da lista.")}
      </label>
      <div class="field">
        <span class="flabel">${icon("palette", "lbl-ic")}Cor</span>
        ${colorPicker({ palette: PALETTE, value: f.color, rotulo: "Cor", onPick: (id) => this._setForm({ color: id }) })}
      </div>
      ${this._avisoSalvar(f)}
      <div class="sheet-actions">
        <button class="btn outline outro" ?disabled=${!!f.busy} @click=${() => this._saveNovaLista(true)}>${this._icSalva(f, "outro", "plus")}Adicionar e abrir outro</button>
        <button class="btn primary" ?disabled=${!!f.busy} @click=${() => this._saveNovaLista()}>${this._icSalva(f, "salvar", "plus")}Adicionar</button>
      </div>
    `;
  }

  // 2.165.10 (o dono: "as cores devem mudar somente do botão... ao clicar na lista ele muda a cor do botão e de todo o tema,
  // isso não, o tema é o que prevalece, as cores das categorias, listas, etc.. serve somente para o botão e em lugares onde
  // essa lista é visualizada como informação"): a janela não leva mais a cor da lista escolhida (o _sheetStyle saiu); a cor
  // fica só no que mostra a lista, cada um com o seu style: os botões .pick.list, o .imp-dest, as amostras e o .icon-grid
  // do Personalizar.

  /**
   * A maintenance or routine kept by the CronologIA: read only (the CronologIA writes the name, date and notes back).
   * Its points only when they are given (Recompensas on and the scoreboard of the CronologIA on).
   */
  _renderMirroredSheet(src) {
    const f = this._form;
    const m = f.mirrored;
    const pts = this._pointsOf(src.id, f.summary, f.key);
    const due = dueInfo(f.due);
    const canDelete = has(src.features, F.DELETE);
    return html`
      <div class="sheet-head">
        <h3 class="display">${icon(m.tipo === "rotina" ? "house" : "wrench", "sh-ic")}${m.tipo === "rotina" ? "Rotina da casa" : "Manutenção"}</h3>
        <button class="icon-btn" tabindex="-1" @click=${() => this._fechar()} aria-label="Fechar">${icon("x")}</button>
      </div>
      <div class="ro-item">
        <b>${f.summary}</b>
        <div class="ro-tags">
          ${due ? html`<span class="tag ${src.noDue ? "info" : due.tone}">${icon("calendar")}${due.text}</span>` : nothing}
          ${pts ? html`<span class="tag pts">${icon("trophy")}+${pts}</span>` : nothing}
          <span class="tag">${src.name}</span>
        </div>
        ${f.description ? html`<p>${f.description}</p>` : nothing}
      </div>
      ${this._botaoLembrar(f)}
      <p class="sheet-note with-icon">${icon("calendar-clock")}<span>Vem do CronologIA: concluir aqui marca como feito lá${pts ? ` (${pts} pontos)` : ""}. Para editar, use o CronologIA.</span></p>
      <div class="sheet-actions">
        ${canDelete ? html`<button class="btn danger" @click=${() => this._deleteItem()} aria-label="Apagar">${icon("trash")}</button>` : nothing}
        <button class="btn primary" @click=${() => this._closeSheet()}>${icon("check")}Fechar</button>
      </div>
    `;
  }

  /** Outra data: the month of the app opens (or closes) under the choices of Prazo, on the month of the date. */
  _toggleCal() {
    const f = this._form;
    if (!f) return;
    this._setForm({ cal: f.cal ? null : monthOf(f.date), calMonths: false });
    // the month comes into view, inside the sheet
    if (this._form.cal)
      this.updateComplete.then(() => {
        const cal = this.renderRoot.querySelector(".sheet .cal");
        if (cal) cal.scrollIntoView({ block: "nearest", behavior: "smooth" });
      });
  }

  _renderCal(value, onPick) {
    const f = this._form;
    return renderCalendar({ icon, month: f.cal, value, today: ymd(new Date()), onPick, onMonth: (m) => this._setForm({ cal: m }), months: !!f.calMonths, onMonths: (on) => this._setForm({ calMonths: on }) });
  }

  /**
   * The box of Outro horário (out of sight): its times open in the sheet of the app, never the clock of the phone.
   * When the sheet closes it gives the focus back to the box, and the box to the button.
   */
  _timeBox(id, time) {
    return html`<select id=${id} class="time-box" tabindex="-1" aria-label="Horário" @focus=${(e) => {
      const b = e.target.parentNode.querySelector(".time-other");
      if (b) b.focus({ preventScroll: true });
    }} @change=${(e) => this._setForm({ time: e.target.value || null })}>
      <option value="" hidden></option>
      ${timeSlots(time).map((t) => html`<option value=${t}>${t}</option>`)}
    </select>`;
  }

  /** Outro horário: the sheet of selectsheet.js with the box of the times, the one it has marked; Dia todo: it starts at 08:00. */
  _pickTime(sel) {
    const box = this.renderRoot.querySelector(sel);
    const ss = window.__selectSheet;
    if (!box || !ss || !ss.open) return;
    box.value = (this._form && this._form.time) || "";
    ss.open(box);
    if (box.value) return;
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        const opt = [...document.querySelectorAll(".ss-wrap .ss-opt")].find((b) => b.textContent.trim() === DEFAULT_TIME);
        if (opt) opt.scrollIntoView({ block: "center" });
      }),
    );
  }

  _renderItemSheet() {
    const f = this._form;
    // 2.175.0: a lista que some com a janela aberta (o Home Assistant recarregando, uma lista apagada): a janela fica com a
    // última vista, e o que foi escrito também
    const src = this._list(f.listId) || (this._srcVista && this._srcVista.id === f.listId ? this._srcVista : null);
    const target = this._list(f.target) || src;
    if (!src || !target) return nothing;
    this._srcVista = src;
    if (f.mirrored && f.mode === "edit") return this._renderMirroredSheet(src);
    const novo = f.mode === "add" || !!f.sumiu; // o que foi apagado em outro aparelho entra de novo como um item novo
    const feat = target.features;
    const canDesc = has(feat, F.DESCRIPTION);
    // Mais › Configurações › Opções › Controlar prazos off: no deadline field (an item keeps the date it has)
    const canDate = this._dueOn() && (has(feat, F.DUE_DATE) || has(feat, F.DUE_DATETIME));
    const canTime = has(feat, F.DUE_DATETIME);
    const canDelete = !novo && has(src.features, F.DELETE);
    const quick = quickDates();
    const isQuick = quick.some((q) => q.date === f.date);
    const frase = this._fraseDe(f);
    const targets =
      novo
        ? this._L.filter((l) => has(l.features, F.CREATE) && !l.unavailable && (!l.hidden || l.id === f.target))
        : has(src.features, F.DELETE)
          ? // 2.69.0: a lista onde o item está vem sempre, marcada (mesmo uma que não aceita item novo, como a do Alexa)
            this._L.filter((l) => l.id === src.id || (has(l.features, F.CREATE) && !l.unavailable && !l.hidden))
          : [];
    // 2.183.0: cada campo com o seu nome: o Novo item e o Editar item põem os mesmos campos, cada um na sua ordem
    const fixo = ((s) => s && ["ano", "meses"].includes(s.tipo) && { tipo: s.tipo, diz: rotulo(s).replace(/^./, (c) => c.toUpperCase()) })(this._repSpec(f));
    /* 2.173.0 (o dono, com o Novo item do InventarIA: "deixar o nome por primeiro ,fazer isso no resolvia também"): o Item é
        o primeiro campo da janela, e as fotos vêm logo abaixo dele, no Novo item e no Editar item */
    const tiles = f.mode === "add" && this._canImport()
      ? this._renderImportTiles({
          // 2.114.2 (o dono: "o PDF e o tirar foto não"): as fotos e a câmera abrem daqui; o Ler com IA só abre por cima
          // com a foto escolhida (desistiu: fica o Novo item, sem a tela do meio)
          text: () => this._openImport(f.target, "text", true),
          photos: () => this._pickFiles("photos"),
          scan: () => this._openCamera(),
        })
      : nothing;
    /* 2.175.0 (RE-T28): os Anexos são o mesmo campo no Novo item, com e sem a IA, e no Editar item */
    const anexos = this._renderPhotosField(f);
    const onde = this._renderWhere(f);
    const repete = this._rulesOk && this._repeatOn() && !f.mirrored && (has(feat, F.UPDATE) || has(feat, F.CREATE))
      ? html`<div class="field">
          <span class="flabel">${icon("repeat", "lbl-ic")}Repete</span>
          <div class="chip-row grid rep-modos">
            ${REPEAT_MODOS.map(
              (m) => html`<button class="pick ${(f.rmodo || "nao") === m.id ? "on" : ""}" data-valor=${fixo && fixo.tipo === m.id ? fixo.diz : nothing} @click=${() => this._setRepModo(m.id, feat)}>${icon(m.ic)}<span>${m.label}</span></button>`,
            )}
          </div>
          ${f.rmodo === "depois"
            ? html`<div class="chip-row grid rep-sub">
                  ${REPEAT_PICKS.map(
                    (p) => html`<button class="pick ${f.repeat === p.days && !f.repeatCustom ? "on" : ""}" @click=${() => this._setForm({ repeat: p.days, repeatCustom: false })}>${icon("repeat")}<span>${p.label}</span></button>`,
                  )}
                  <button class="pick ${f.repeatCustom ? "on" : ""}" @click=${() => this._setForm({ repeatCustom: true, repeat: f.repeat || 4 })}>${icon("pencil")}<span>Outro</span></button>
                </div>
                ${f.repeatCustom
                  ? html`<div class="time-row">
                      <span class="tl">A cada</span>
                      <input type="text" inputmode="numeric" maxlength="3" class="num" .value=${String(f.repeat || "")} @input=${(e) => this._setForm({ repeat: Math.max(0, Math.min(365, parseInt(soNumero(e), 10) || 0)) })} />
                      <span class="tl">dias</span>
                    </div>`
                  : nothing}`
            : nothing}
          ${f.rmodo === "semana"
            ? html`<div class="wdp-row" role="group" aria-label="Dias da semana">
                  ${[0, 1, 2, 3, 4, 5, 6].map((i) => {
                    const on = (f.rdias || []).includes(i);
                    return html`<button type="button" class="wdp ${on ? "on" : ""}" aria-pressed=${on ? "true" : "false"} aria-label=${DIAS_SEMANA[i]} @click=${() => this._toggleRepDia(i, feat)}>${SEMANA_LETRA[i]}</button>`;
                  })}
                </div>`
            : nothing}
          ${f.rmodo === "mes"
            ? html`<div class="time-row">
                  <span class="tl">Todo dia</span>
                  <input type="text" inputmode="numeric" maxlength="2" class="num" aria-label="Dia do mês" .value=${String(f.rdia || "")} @input=${(e) => this._setRepDia(parseInt(soNumero(e), 10), feat)} />
                </div>
                ${f.rdia > 28 ? html`<div class="field-hint">${icon("info")}<span>Num mês mais curto, no último dia.</span></div>` : nothing}`
            : nothing}
          ${/* 2.183.0 (a ideia «Repetir todo ano e a cada tantos meses») */ ""}
          ${f.rmodo === "ano"
            ? html`<div class="time-row">
                  <span class="tl">Todo dia</span>
                  <input type="text" inputmode="numeric" maxlength="2" class="num" aria-label="Dia" .value=${String(f.rdia || "")} @input=${(e) => this._setRepData({ rdia: parseInt(soNumero(e), 10) }, feat)} />
                  <span class="tl">de</span>
                  <select class="select rep-mes" aria-label="Mês" .value=${live(String(f.rmes))} @change=${(e) => this._setRepData({ rmes: Number(e.target.value) }, feat)}>
                    ${MESES.map((m, i) => html`<option value=${i + 1} ?selected=${f.rmes === i + 1}>${m}</option>`)}
                  </select>
                </div>
                ${f.rdia === 29 && f.rmes === 2 ? html`<div class="field-hint">${icon("info")}<span>Nos anos sem 29 de fevereiro, no dia 28.</span></div>` : nothing}`
            : nothing}
          ${f.rmodo === "meses"
            ? html`<div class="time-row">
                  <span class="tl">A cada</span>
                  <input type="text" inputmode="numeric" maxlength="3" class="num" aria-label="De quantos em quantos meses" .value=${String(f.rcada || "")} @input=${(e) => this._setRepData({ rcada: parseInt(soNumero(e), 10) }, feat)} />
                  <span class="tl">${f.rcada === 1 ? "mês" : "meses"}, no dia</span>
                  <input type="text" inputmode="numeric" maxlength="2" class="num" aria-label="Dia do mês" .value=${String(f.rdia || "")} @input=${(e) => this._setRepData({ rdia: parseInt(soNumero(e), 10) }, feat)} />
                </div>
                ${f.rdia > 28 ? html`<div class="field-hint">${icon("info")}<span>Num mês mais curto, no último dia.</span></div>` : nothing}`
            : nothing}
          ${f.rmodo && f.rmodo !== "nao"
            ? // 2.158.0 (o dono: «os prazos podem contar só os dias úteis»)
              html`<div class="row switch-row rep-uteis">
                <div class="grow"><div class="label">Somente dias úteis</div><div class="hint" style="white-space:normal">No fim de semana ou feriado, volta no dia útil seguinte.</div></div>
                <label class="switch"><input type="checkbox" switch role="switch" .checked=${!!f.ruteis} @change=${(e) => this._setRepUteis(e.target.checked, feat)} aria-label="Somente dias úteis" /><span class="track"></span></label>
              </div>`
            : nothing}
        </div>`
      : nothing;
    const prazo = canDate
      ? html`<div class="field" data-vazio="Sem prazo">
          <span class="flabel">${icon("calendar", "lbl-ic")}Prazo</span>
          <div class="chip-row grid">
            ${quick.map((q) => html`<button class="pick ${f.date === q.date ? "on" : ""}" @click=${() => this._setForm({ date: f.date === q.date ? null : q.date, cal: null })}>${icon(quickIc(q.label))}<span>${q.label}</span></button>`)}
            <button class="pick ${f.date && !isQuick ? "on" : ""}" aria-expanded=${f.cal ? "true" : "false"} @click=${() => this._toggleCal()}>
              ${icon("calendar")}<span>${f.date && !isQuick ? shortDate(f.date) : "Outra data"}</span>
            </button>
            ${f.date ? html`<button class="pick ghost" @click=${() => this._setForm({ date: null, time: null, cal: null })}>${icon("x")}<span>Sem prazo</span></button>` : nothing}
          </div>
          ${f.cal ? this._renderCal(f.date, (d) => this._setForm({ date: d, cal: null })) : nothing}
        </div>`
      : nothing;
    const horario = canDate && canTime && f.date
      ? html`<div class="field">
          <span class="flabel">${icon("clock", "lbl-ic")}Horário</span>
          <div class="chip-row grid">
            <button class="pick ${!f.time ? "on" : ""}" @click=${() => this._setForm({ time: null })}>${icon("sun")}<span>Dia todo</span></button>
            <button class="pick ${f.time === DEFAULT_TIME ? "on" : ""}" @click=${() => this._setForm({ time: DEFAULT_TIME })}>${icon("clock")}<span>${DEFAULT_TIME}</span></button>
            <button class="pick time-other ${f.time && f.time !== DEFAULT_TIME ? "on" : ""}" @click=${() => this._pickTime("#rv-time")}>
              ${icon("clock-fading")}<span>${f.time && f.time !== DEFAULT_TIME ? f.time : "Outro horário"}</span>
            </button>
          </div>
          ${this._timeBox("rv-time", f.time)}
        </div>`
      : nothing;
    const lugar = [this._renderRoomField(f, false), this._renderEquipField(f), this._renderExternalField(f, target.appDue ? feat & ~(F.DUE_DATE | F.DUE_DATETIME) : feat), this._renderPointsField(f)];
    const notas = canDesc && (this._notesOn() || f.hadNotes)
      ? // 2.78.0: logo acima de Lista, e fecha e abre pelo título como os outros campos; fechado, mostra o começo do que há
        // ao lado do título (2.92.0, o campovalor.js)
        html`<div class="field notes-field">
          <span class="flabel">${icon("notebook-pen", "lbl-ic")}Observações</span>
          <textarea rows="3" data-fold aria-label="Observações" .value=${f.description} @input=${(e) => this._setForm({ description: e.target.value })} placeholder="Detalhes, links…"></textarea>
        </div>`
      : nothing;
    const passos = this._renderPassosField(f); // 2.188.0
    const lista = targets.length > 1
      ? html`<div class="field">
          <span class="flabel">${icon("list-todo", "lbl-ic")}Lista</span>
          <div class="chip-row grid">
            ${targets.map((t) => html`<button class="pick list ${f.target === t.id ? "on" : ""}" style=${colorVars(t.color, this._dark)} @click=${() => this._setForm({ target: t.id })}><span class="dot"></span><span>${t.name}</span></button>`)}
          </div>
        </div>`
      : nothing;
    return html`
      <div class="sheet-head">
        <h3 class="display">${icon(f.mode === "add" ? "plus" : "pencil", "sh-ic")}${f.mode === "add" ? "Novo item" : "Editar item"}</h3>
        <button class="icon-btn" tabindex="-1" @click=${() => this._fechar()} aria-label="Fechar">${icon("x")}</button>
      </div>
      <label class="field">
        <span class="flabel">${icon("pencil", "lbl-ic")}Item</span>
        <span class="com-marca">${fundoMarcado(html, f.summary, frase)}<textarea rows="2" data-obrigatorio="summary" aria-required="true" aria-invalid=${this._falta === "summary" ? "true" : "false"} aria-describedby="falta-summary" .value=${f.summary} @scroll=${rolaFundo} @input=${(e) => ((this._falta = ""), this._setForm(this._dataDoNome(e.target.value)))} @keydown=${(e) => e.key === "Enter" && !e.shiftKey && !e.isComposing && e.keyCode !== 229 && (e.preventDefault(), this._saveItem())} placeholder="O que precisa ser resolvido?"></textarea></span>
        ${frase
          ? html`<button type="button" class="pick marca-acao" aria-label="Prazo: ${frase.diz}. Tirar o prazo e deixar “${frase.trecho}” no nome" @click=${(e) => (e.preventDefault(), this._setForm({ frase: null, fraseNao: frase.trecho, date: null, time: null, cal: null }))}>${icon("calendar")}<span>Prazo: ${frase.diz}</span>${icon("x")}</button>`
          : nothing}
        ${this._oQueFalta("summary", "Escreva o nome do item.")}
      </label>
      ${f.mode === "add"
        ? html`${lista}${prazo}${horario}${this._renderDetalhes(f, [tiles, anexos, passos, onde, repete, ...lugar, notas])}`
        : html`${anexos}${passos}${onde}${repete}${prazo}${horario}${lugar}${notas}${lista}${this._botaoLembrar(f)}`}
      ${this._avisoSalvar(f)}
      <div class="sheet-actions">
        ${canDelete ? html`<button class="btn danger" ?disabled=${!!f.busy} @click=${() => this._deleteItem()} aria-label="Apagar">${icon("trash")}</button>` : nothing}
        ${f.mode === "add"
          ? html`<button class="btn outline outro" ?disabled=${!!f.busy} @click=${() => this._saveItem(true)}>${this._icSalva(f, "outro", "plus")}Adicionar e abrir outro</button>`
          : nothing}
        <button class="btn primary" ?disabled=${!!f.busy} @click=${() => this._saveItem()}>${this._icSalva(f, "salvar", novo ? "plus" : f.target !== f.listId ? "arrow-right-left" : "check")}${f.sumiu ? "Adicionar de novo" : novo ? "Adicionar" : f.target !== f.listId ? "Mover" : "Salvar"}</button>
      </div>
    `;
  }

  /**
   * 2.183.0 (a ideia «Adicionar uma tarefa numa linha só»): o Novo item abre com o Item, a Lista e o Prazo; os outros campos
   * ficam em Mais detalhes, e o aparelho lembra se ele fica aberto. Fechado, a linha diz o que já está escolhido.
   */
  _renderDetalhes(f, campos) {
    if (campos.every((c) => c === nothing)) return nothing;
    const aberto = store.get(DETALHES_KEY, false) === true;
    const diz = aberto ? "" : this._detalhesDiz(f);
    return html`<button type="button" class="filters-label agrupar-l det-linha" tabindex="-1" aria-expanded=${aberto ? "true" : "false"} @click=${(e) => this._alternaDetalhes(e.currentTarget)}>${icon("sliders-horizontal", "lbl-ic")}Mais detalhes${diz ? html`<span class="filters-val">· ${diz}</span>` : nothing}</button>
      <div class="det-campos" ?hidden=${!aberto}>${campos}</div>`;
  }

  /** Já na tela, antes do desenho: o Abrir tudo procura em seguida os títulos de dentro. */
  _alternaDetalhes(linha) {
    const abre = linha.getAttribute("aria-expanded") !== "true";
    this._haptic("light");
    store.set(DETALHES_KEY, abre);
    linha.setAttribute("aria-expanded", abre ? "true" : "false");
    linha.nextElementSibling.hidden = !abre;
    this.requestUpdate();
  }

  _detalhesDiz(f) {
    const repete = this._rulesOk && this._repeatOn() && this._repSpec(f);
    const t = [
      (f.photos || []).length && plural(f.photos.length, "anexo", "anexos"),
      passosOk(f.passos).length && plural(passosOk(f.passos).length, "passo", "passos"),
      repete && `repete ${rotulo(repete)}`,
      ...(this._roomsOn() ? this._formRooms(f).map((id) => this._roomName(id)) : []),
      ...(this._equipsOn() ? (f.equips || []).map((id) => (this._equipOf(id) || {}).nome) : []),
      this._extOn() && f.ext && (f.ext === true ? "Serviço externo" : f.ext),
      f.points && plural(f.points, "ponto", "pontos"),
      (f.description || "").trim() && "observações",
    ].filter(Boolean).join(", ");
    return t.charAt(0).toUpperCase() + t.slice(1);
  }

  /**
   * Fotos e mensagens: Colar mensagem, Escolher fotos ou PDF and Digitalizar com IA (what the app reads to make the items),
   * without notes that only take room (2.61.0). 2.175.0 (RE-T28; o PADROES.md, «O ícone ao lado do texto»): one title, and the
   * same buttons as the other choices (they were dashed tiles with the icon on top and a second title).
   */
  _renderImportTiles(run, { label = true } = {}) {
    const ai = this._aiInfo();
    const bt = (key, ic, text, off = false, note = "") => html`<button type="button" class="pick ${note ? "no-cam" : ""}" ?disabled=${off} @click=${run[key]}>${icon(ic)}<span>${text}${note ? html`<small>${note}</small>` : nothing}</span></button>`;
    return html`<div class="field imp-field">
        ${label ? html`<span class="flabel">${icon("sparkles", "lbl-ic")}Fotos e mensagens</span>` : nothing}
        <div class="chip-row grid imp-acts">
          ${bt("text", "clipboard-paste", "Colar mensagem")}
          ${bt("photos", "images", "Escolher fotos ou PDF", !ai.images)}
          ${bt("scan", "scan-text", "Digitalizar com\u00a0IA", !ai.images, this._camOk() ? "" : "Precisa de endereço seguro")}
        </div>
      </div>
      ${ai.ready ? nothing : html`<div class="ai-box">${icon("scan-text")}<span>Cada linha ou vírgula vira um item.${label ? " Para ler fotos, configure a IA em Mais › Configurações › Integrações." : ""}</span></div>`}`;
  }

  _renderImportSheet() {
    const f = this._form;
    const ai = this._aiInfo();
    const head = (title, back) => html`<div class="sheet-head">
      ${back ? html`<button class="icon-btn back" @click=${back} aria-label="Voltar">${icon("chevron-left")}</button>` : nothing}
      <h3 class="display">${icon({ Falar: "mic", "Lendo…": "scan-text", "Revisar itens": "list-checks" }[title] || "list-plus", "sh-ic")}${title}</h3>
      <button class="icon-btn" tabindex="-1" @click=${() => this._fechar()} aria-label="Fechar">${icon("x")}</button>
    </div>`;
    const toPick = () => {
      this._importToken = 0;
      // 2.114.0: aberta do Novo item, a seta volta para ele (os mesmos botões já estão lá); 2.114.1: com o passo, pelo Voltar
      if (this._parentSheet) return this._fechar();
      if (this._passo && history.state && history.state.rvStep) return history.go(history.state.rvOver ? -2 : -1);
      this._setForm({ step: "pick", error: null, note: null });
    };
    const error = f.error ? html`<div class="imp-error">${icon("circle-alert")}<span>${f.error}</span></div>` : nothing;
    const thumbs = f.images && f.images.length ? html`<div class="thumbs">${f.images.map((img) => (img.pdf ? html`<span class="thumb-pdf" title=${img.nome || "PDF"}>${icon("file-text")}</span>` : html`<img src=${img.url} alt="" width="72" height="72" decoding="async" />`))}</div>` : nothing;

    if (f.step === "voice") return this._renderVoiceStep(head);
    if (f.step === "text") {
      return html`
        ${head(f.heard ? "O que você disse" : "Colar mensagem", toPick)}
        <label class="field">
          <span class="flabel">${icon("message-square-text", "lbl-ic")}Mensagem</span>
          <textarea rows="7" .value=${f.text} placeholder="Cole aqui a mensagem do WhatsApp, e-mail ou anotação…" @input=${(e) => this._setForm({ text: e.target.value, error: null })}></textarea>
        </label>
        ${ai.ready ? nothing : html`<p class="sheet-note">Sem IA configurada: separo por linhas, vírgulas e “e”.</p>`}
        ${error}
        <div class="sheet-actions">
          ${this._clipOk() ? html`<button class="btn outline" @click=${() => this._pasteClipboard()}>${icon("clipboard-paste")}Colar</button>` : nothing}
          <button class="btn primary" ?disabled=${!(f.text || "").trim()} @click=${() => this._readText()}>${icon(ai.ready ? "sparkles" : "list-checks")}Separar itens</button>
        </div>
      `;
    }

    if (f.step === "loading") {
      return html`
        ${head("Lendo…")}
        ${thumbs}
        <div class="imp-loading">
          <span class="spin">${icon("loader-circle")}</span>
          <span>${f.loadingText || "Lendo…"}</span>
        </div>
        <div class="sheet-actions"><button class="btn outline" @click=${() => (f.prevStep === "review" ? ((this._importToken = 0), this._setForm({ step: "review" })) : toPick())}>${icon("x")}Cancelar</button></div>
      `;
    }

    if (f.step === "review") {
      const target = this._list(f.target);
      const chosen = f.items.filter((i) => i.on && i.text.trim()).length;
      const targets = this._importTargets();
      const many = targets.length > 1;
      const dests = new Set(f.items.filter((i) => i.on && i.text.trim()).map((i) => this._importListOf(i)));
      return html`
        ${head("Revisar itens", toPick)}
        ${thumbs}
        ${f.heard ? html`<p class="heard">${icon("mic")}<span>“${f.heard}”</span></p>` : nothing}
        <p class="sheet-note top">${plural(f.items.length, "item encontrado", "itens encontrados")}.</p>
        ${f.note ? html`<div class="imp-error soft">${icon("sparkles")}<span>${f.note}</span></div>` : nothing}
        <div class="imp-list">
          ${f.items.map(
            (it, i) => {
              const dest = this._list(this._importListOf(it));
              return html`<div class="imp-row ${it.on ? "" : "off"} ${many || this._roomsOn() || this._equipsOn() ? "has-dest" : ""}">
              <button class="check ${it.on ? "on" : ""}" role="checkbox" aria-checked=${it.on ? "true" : "false"} aria-label="Incluir" @click=${() => this._setImportItem(i, { on: !it.on })}>${icon("check")}</button>
              <textarea class="imp-text" rows="1" data-size="off" .value=${it.text} placeholder="Novo item" aria-label="Item" @keydown=${(e) => e.key === "Enter" && !e.shiftKey && !e.isComposing && e.keyCode !== 229 && e.preventDefault()} @input=${(e) => this._setImportItem(i, { text: e.target.value })}></textarea>
              <button class="icon-btn mini" aria-label="Tirar item" @click=${() => this._setForm({ items: f.items.filter((_, j) => j !== i) })}>${icon("x")}</button>
              ${many || this._roomsOn() || this._equipsOn()
                ? html`<div class="imp-chips">
              ${many && dest
                ? html`<label class="imp-dest" style=${colorVars(dest.color, this._dark)}>
                    <span class="dot"></span><span class="dname">${dest.name}</span>${icon("chevron-down")}
                    <select aria-label="Lista de ${it.text}" @change=${(e) => this._setImportItem(i, { list: e.target.value })}>
                      ${targets.map((t) => html`<option value=${t.id} ?selected=${t.id === dest.id}>${t.name}</option>`)}
                    </select>
                  </label>`
                : nothing}
              ${this._roomsOn()
                ? html`<label class="imp-dest imp-room ${it.room ? "" : "none"}" style=${this._comodoCor(it.room)}>
                    ${icon(this._comodoIc(it.room))}<span class="dname">${it.room === "*" ? "Todos os cômodos" : it.room ? this._roomName(it.room) || "" : "Cômodo"}</span>${icon("chevron-down")}
                    <select aria-label="Cômodo de ${it.text}" @change=${(e) => this._setImportItem(i, { room: e.target.value || null })}>
                      <option value="" ?selected=${!it.room}>Nenhum</option>
                      ${this._houseRooms().length > 1 ? html`<option value="*" ?selected=${it.room === "*"}>Todos os cômodos</option>` : nothing}
                      ${this._houseRooms().map((c) => html`<option value=${c.id} ?selected=${c.id === it.room}>${c.nome}</option>`)}
                    </select>
                  </label>`
                : nothing}
              ${this._equipsOn()
                ? html`<button type="button" class="imp-dest imp-room imp-equip ${it.equip ? "" : "none"} ${f.eqFor === i ? "open" : ""}" aria-expanded=${f.eqFor === i ? "true" : "false"} aria-label="Equipamento de ${it.text}" @click=${() => this._setForm({ eqFor: f.eqFor === i ? null : i, eqQ: "", eqMore: false })}>
                    ${icon("package")}<span class="dname">${it.equip ? (this._equipOf(it.equip) || {}).nome || "" : "Equipamento"}</span>${icon("chevron-down")}
                  </button>`
                : nothing}
                  </div>`
                : nothing}
              ${f.eqFor === i && this._equipsOn()
                ? html`<div class="imp-eq">${renderEquipPicker({
                    lit: { html, nothing },
                    icon,
                    items: this._equipItems(),
                    room: this._roomsOn() && it.room !== "*" ? it.room : null,
                    roomName: this._roomsOn() && it.room && it.room !== "*" ? this._roomName(it.room) || "" : "",
                    value: null,
                    query: f.eqQ || "",
                    more: !!f.eqMore,
                    autofocus: true,
                    onQuery: (q) => this._setForm({ eqQ: q, eqMore: false }),
                    onMore: () => this._setForm({ eqMore: true }),
                    onPick: (id) => {
                      const e = this._equipOf(id);
                      const room = e && e.comodo && this._roomsOn() && this._roomList().some((c) => c.id === e.comodo) ? e.comodo : it.room;
                      this._setImportItem(i, { equip: id, room });
                      this._setForm({ eqFor: null, eqQ: "" });
                    },
                  })}
                  ${it.equip ? html`<button type="button" class="eq-more" @click=${() => (this._setImportItem(i, { equip: null }), this._setForm({ eqFor: null }))}>${icon("x")}Sem equipamento</button>` : nothing}
                </div>`
                : nothing}
            </div>`;
            },
          )}
          <button class="pick ghost add-row" @click=${() => {
            this._setForm({ items: [...f.items, { text: "", on: true }] });
            // 2.176.0 (RE-T31): no computador, o foco vai para ela; no celular, nunca (abriria o teclado)
            this.updateComplete.then(() => campoRecusado([...this.renderRoot.querySelectorAll(".imp-row .imp-text")].at(-1)));
          }}>${icon("plus")}<span>Adicionar linha</span></button>
        </div>
        ${ai.images
          ? html`<div class="mais-fotos">
              <button class="pick" @click=${() => this._pickFiles("photos")}>${icon("images")}<span>Mais fotos</span></button>
              <button class="pick" @click=${() => this._openCamera()}>${icon("scan-text")}<span>Digitalizar mais</span></button>
            </div>`
          : nothing}
        ${many
          ? html`<div class="field">
              <span class="flabel">${icon("list-todo", "lbl-ic")}Todos em</span>
              <div class="chip-row grid">
                ${targets.map((t) => html`<button class="pick list ${dests.size === 1 && dests.has(t.id) ? "on" : ""}" style=${colorVars(t.color, this._dark)} @click=${() => this._setForm({ target: t.id, items: f.items.map((it) => ({ ...it, list: t.id })) })}><span class="dot"></span><span>${t.name}</span></button>`)}
              </div>
            </div>`
          : nothing}
        ${this._avisoSalvar(f)}
        <div class="sheet-actions">
          ${this._parentSheet ? nothing : html`<button class="btn outline outro" ?disabled=${!chosen || !!f.busy} @click=${() => this._importAdd(true)}>${this._icSalva(f, "outro", "plus")}Adicionar e abrir outro</button>`}
          <button class="btn primary" ?disabled=${!chosen || !!f.busy} @click=${() => this._importAdd()}>
            ${this._icSalva(f, "salvar", "plus")}${chosen ? `Adicionar ${plural(chosen, "item", "itens")}` : "Nenhum item marcado"}${chosen && dests.size > 1 ? ` em ${dests.size} listas` : ""}
          </button>
        </div>
      `;
    }

    // pick
    return html`
      ${head("Importar itens")}
      ${this._renderImportTiles(
        {
          text: () => (this._passoEntra(), this._setForm({ step: "text", error: null }), this._focusImportText()),
          photos: () => this._pickFiles("photos"),
          scan: () => this._openCamera(),
        },
        { label: false },
      )}
      ${!ai.images
        ? html`<div class="imp-error soft">${icon("sparkles")}<span>${ai.reason || "Para ler fotos, o Home Assistant precisa de uma integração de IA com tarefa de IA que entenda imagens."}
            <button class="text-btn inline" @click=${() => this._goAiSettings()}>${icon("sparkles")}Ver IA</button></span></div>`
        : nothing}
      ${error}
    `;
  }

  _renderCustomize() {
    const f = this._form;
    const l = this._list(f.listId);
    if (!l) return nothing;
    const color = this._formColor(f, l);
    const ic = f.icon === "sem" ? null : f.icon || guessIcon(`${l.origName} ${l.group || ""} ${l.id}`);
    // 2.89.6 (o dono: "se eu já tenho campo nome, não preciso logo acima ter o nome"): sem o cartão de cima; a cor escolhida aparecia no ícone do título (2.165.10: a janela fica com a cor do app; a cor escolhida, nas amostras e nos ícones)
    return html`
      <div class="sheet-head">
        <h3 class="display">${icon("sliders-horizontal", "sh-ic")}Personalizar</h3>
        <button class="icon-btn" tabindex="-1" @click=${() => this._fechar()} aria-label="Fechar">${icon("x")}</button>
      </div>
      <label class="field">
        <span class="flabel">${icon("pencil", "lbl-ic")}Nome</span>
        <textarea rows="1" .value=${f.name} placeholder=${l.origName} @input=${(e) => this._setForm({ name: e.target.value })} @keydown=${(e) => e.key === "Enter" && !e.shiftKey && !e.isComposing && e.keyCode !== 229 && e.preventDefault()}></textarea>
      </label>
      <div class="field">
        <span class="flabel">${icon("palette", "lbl-ic")}Cor</span>
        <div class="chip-row grid"><button type="button" class="pick ${color.none ? "on" : ""}" aria-pressed=${color.none ? "true" : "false"} @click=${() => this._setForm({ color: "sem" })}>${icon("ban")}<span>Sem cor</span></button></div>
        ${colorPicker({ palette: PALETTE, value: color.none ? "" : color.id, rotulo: "Cor", onPick: (id) => this._setForm({ color: id }) })}
      </div>
      <div class="field">
        <span class="flabel">${icon("blocks", "lbl-ic")}Ícone</span>
        <div class="icon-grid" style=${colorVars(color, this._dark)}>
          <button class="ig none ${ic ? "" : "on"}" aria-label="Sem ícone" title="Sem ícone" @click=${() => this._setForm({ icon: "sem" })}>${icon("ban")}</button>
          ${LIST_ICONS.map((n) => html`<button class="ig ${ic === n ? "on" : ""}" aria-label=${ICON_NOMES[n] || n} title=${ICON_NOMES[n] || n} @click=${() => this._setForm({ icon: n })}>${icon(n)}</button>`)}
        </div>
      </div>
      ${this._renderOwnerPick(f)}
      <div class="field" data-f="opcoes">
        <span class="flabel">${icon("sliders-horizontal", "lbl-ic")}Opções</span>
        <div class="opt-rows">
      <div class="row">
        <div class="grow">
          <div class="label">${icon("eye", "lbl-ic")}Mostrar a lista</div>
          ${'' /* 2.135.0 (o dono: "mostrar no inicio logo abaixo colocar o que ele faz, igual o controlar prazos") */}
          <div class="hint" style="white-space:normal">Aparece no Agora, nas Tarefas e na barra lateral.</div>
        </div>
        <label class="switch"><input type="checkbox" switch role="switch" .checked=${!f.hidden} @change=${(e) => this._setForm({ hidden: !e.target.checked })} aria-label="Mostrar a lista" /><span class="track"></span></label>
      </div>
      ${!this._dueOn()
        ? nothing
        : l.canDue
        ? html`<div class="row">
            <div class="grow">
              <div class="label">${icon("calendar-clock", "lbl-ic")}Controlar prazos</div>
              <div class="hint" style="white-space:normal">O que vence fica vermelho e aparece no Agora.</div>
            </div>
            <label class="switch"><input type="checkbox" switch role="switch" .checked=${f.deadlines} @change=${(e) => this._setForm({ deadlines: e.target.checked })} aria-label="Controlar prazos" /><span class="track"></span></label>
          </div>`
        : l.hasDates
          ? html`<p class="sheet-note with-icon">${icon("info")}<span>Esta lista não aceita prazo. A data que aparece veio de fora e é só para você ver.</span></p>`
          : nothing}
        </div>
      </div>
      ${this._avisoSalvar(f)}
      <div class="sheet-actions">
        <button class="btn outline" @click=${() => this._setForm({ name: "", color: null, icon: null, hidden: false, deadlines: l.canDue, owner: "" })}>${icon("rotate-ccw")}Padrão</button>
        <button class="btn primary" ?disabled=${!!f.busy} @click=${() => this._saveCustomize()}>${this._icSalva(f, "salvar", "check")}Salvar</button>
      </div>
    `;
  }

  /**
   * Personalizar › De quem é: Todos (the house) or one person. A list of a person: the alert of Prazos
   * goes only to their phone (said only when that alert is on), and the CronologIA shows it only to them. A name that is no longer a person
   * of the house stays as a choice, so it isn't lost.
   */
  _renderOwnerPick(f) {
    if (!this._ownersOn()) return nothing;
    const people = this._people || [];
    const names = f.owner && !people.some((n) => fold(n) === fold(f.owner)) ? [...people, f.owner] : people;
    if (!names.length) return nothing;
    return html`<div class="field">
      <span class="flabel">${icon("user-round", "lbl-ic")}De quem é</span>
      <div class="chip-row grid owner-pick" role="radiogroup" aria-label="De quem é">
        ${["", ...names].map((n) => {
          const on = n ? fold(f.owner || "") === fold(n) : !f.owner;
          const cor = n ? this._pessoaCor(n) : ""; // 2.169.0: a pessoa na cor dela (a da CronologIA), com o pontinho
          return html`<button class="pick ${cor ? "list" : ""} ${on ? "on" : ""}" style=${cor} role="radio" aria-checked=${on ? "true" : "false"} @click=${() => this._setForm({ owner: n })}>${cor ? html`<span class="dot"></span>` : icon(n ? "user-round" : "users")}<span>${n || "Todos"}</span></button>`;
        })}
      </div>
      ${'' /* 2.135.0 (o dono: "tirar fora essa o aviso de prazos vai só para xxxx, isso já está definido na config"): sem o aviso */}
    </div>`;
  }

  _renderConfirm() {
    const f = this._form;
    const ic = f.icon || confirmIc(f.label);
    return html`
      <div class="sheet-head"><h3 class="display">${icon(ic, "sh-ic")}${f.title}</h3></div>
      <p class="confirm-text">${f.text}</p>
      <div class="sheet-actions">
        <button class="btn outline" @click=${() => this._fechar()}>${icon("x")}Cancelar</button>
        <button class="btn ${/^Apagar/.test(f.label) ? "danger" : "primary"}" @click=${() => f.run()}>${icon(ic)}${f.label}</button>
      </div>
    `;
  }

  _renderToast() {
    if (!this._toast) return nothing;
    const t = this._toast;
    return html`<div class="toast ${this._sheet ? "has-sheet" : ""}" role="status">
      <span>${t.text}</span>
      ${t.action
        ? html`<button @click=${() => {
            this._toast = null;
            t.action.run();
          }}>${icon(t.action.icon || (t.action.label === "Desfazer" ? "undo-2" : "arrow-right"))}${t.action.label}</button>`
        : nothing}
    </div>`;
  }
}

if (!customElements.get("resolvia-panel")) customElements.define("resolvia-panel", ResolviaPanel);

export { ResolviaPanel };
