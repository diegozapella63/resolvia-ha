// O Adicionar do CorrerIA (frontend/src/janela.js; o contrato «Adicionar pelo CorrerIA», o mesmo nos 8 apps). O dono, no
// CorrerIA: "não queria escrever as telas do zero no correria para inserir, ele deveria abrir a tela do próprio app"; à
// janela do próprio app por cima do CorrerIA: "pode criar". Aqui, sem navegador: o endereço, os avisos para a página em
// volta, as ordens dela, o histórico na memória (nenhuma entrada no do navegador) e o caminho da janela no app.
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { TIPOS, novoPedido, avisar, ouvirOrdens, historicoNaMemoria, JanelaMixin } from "../frontend/src/janela.js";

const TELA = "https://casa.local:8123/api/hassio_ingress/Tk3n-Ab_12345";
const depois = () => new Promise((r) => setTimeout(r, 5));

/** O history do navegador, de mentira: guarda cada chamada (nenhuma pode acontecer na janela). */
class HistoricoDoNavegador {
  constructor() {
    this.chamadas = [];
  }
  get state() {
    return null;
  }
  pushState(s) {
    this.chamadas.push(["pushState", s]);
  }
  replaceState(s) {
    this.chamadas.push(["replaceState", s]);
  }
  back() {
    this.chamadas.push(["back"]);
  }
  forward() {
    this.chamadas.push(["forward"]);
  }
  go(n) {
    this.chamadas.push(["go", n]);
  }
}

/** Uma página (window) de mentira: o endereço, o history, os eventos e a página em volta (o CorrerIA). */
function pagina(href = `${TELA}/?novo=item&janela=1`, { quadro = true, recusa = false } = {}) {
  const ouvintes = {};
  const correria = {
    recebidas: [],
    postMessage(dados, origem) {
      if (recusa) throw new Error("outra origem");
      this.recebidas.push({ dados, origem });
    },
  };
  const win = {
    location: new URL(href),
    history: new HistoricoDoNavegador(),
    Event,
    addEventListener(t, f) {
      (ouvintes[t] ||= []).push(f);
    },
    removeEventListener(t, f) {
      ouvintes[t] = (ouvintes[t] || []).filter((x) => x !== f);
    },
    dispatchEvent(ev) {
      for (const f of [...(ouvintes[ev.type] || [])]) f(ev);
      return true;
    },
    ouvintes,
    correria,
  };
  win.parent = quadro ? correria : win;
  /** Uma mensagem que chega a esta página (de quem, de que origem). */
  win.chega = (data, { source = correria, origin = win.location.origin } = {}) => win.dispatchEvent({ type: "message", data, source, origin });
  win.avisos = () => correria.recebidas.map((r) => r.dados);
  return win;
}

describe("o endereço da janela", () => {
  it("?novo=<tipo>&janela=1: só a janela; sem o janela=1, o app normal; sem o novo, nada", () => {
    assert.deepEqual(novoPedido(`${TELA}/?novo=item&janela=1`), { tipo: "item", janela: true });
    assert.deepEqual(novoPedido(`${TELA}/?janela=1&novo=%20item%20`), { tipo: "item", janela: true });
    assert.deepEqual(novoPedido(`${TELA}/?novo=item`), { tipo: "item", janela: false });
    assert.deepEqual(novoPedido(`${TELA}/?novo=item&janela=0`), { tipo: "item", janela: false });
    assert.equal(novoPedido(`${TELA}/`), null);
    assert.equal(novoPedido(`${TELA}/?novo=&janela=1`), null);
    assert.equal(novoPedido("não é um endereço"), null);
    assert.equal(novoPedido(`${TELA}/?novo=${"x".repeat(90)}&janela=1`).tipo.length, 40);
    // 2.139.0: a Nova tarefa da ficha de um item do InventarIA já vem com o item; um id estranho fica de fora
    assert.deepEqual(novoPedido(`${TELA}/?novo=item&janela=1&equipamento=i-geladeira_01`), { tipo: "item", janela: true, equip: "i-geladeira_01" });
    assert.deepEqual(novoPedido(`${TELA}/?novo=item&janela=1&equipamento=${encodeURIComponent("<x>")}`), { tipo: "item", janela: true });
  });

  it("2.177.0 (RE-T32): só a janela marca a página (sem a barra lateral, as caixas de escolha ficam no meio dela)", () => {
    const marca = (href) => {
      const win = pagina(href);
      const posto = [];
      win.document = { documentElement: { setAttribute: (...a) => posto.push(a) } };
      new (JanelaMixin(class {}))()._janelaLer(win);
      return posto;
    };
    assert.deepEqual(marca(`${TELA}/?novo=item&janela=1`), [["data-janela", ""]]);
    assert.deepEqual([marca(`${TELA}/?novo=item`), marca(`${TELA}/`)], [[], []], "o app inteiro, com a barra");
  });

  it("o que o + daqui cria pela janela: o Item", () => {
    assert.deepEqual(TIPOS, ["item", "lista"]); // 2.128.0: a Lista (a Nova lista)
  });
});

describe("os avisos para a página em volta", () => {
  it("só para a de cima, com a origem desta página", () => {
    const win = pagina();
    assert.equal(avisar({ novo: "pronto", tipo: "item" }, win), true);
    assert.deepEqual(win.correria.recebidas, [{ dados: { novo: "pronto", tipo: "item" }, origem: "https://casa.local:8123" }]);
  });

  it("fora de um quadro, nenhum aviso; a página em volta de outra origem também não", () => {
    const fora = pagina(undefined, { quadro: false });
    assert.equal(avisar({ novo: "pronto", tipo: "item" }, fora), false);
    assert.equal(avisar({ novo: "pronto" }, null), false);
    const outra = pagina(undefined, { recusa: true });
    assert.equal(avisar({ novo: "pronto", tipo: "item" }, outra), false);
    assert.deepEqual(outra.correria.recebidas, []);
  });
});

describe("as ordens da página em volta", () => {
  it("{novo: \"fechar\"} só da de cima e da mesma origem; o resto não conta; e para quando pedem", () => {
    const win = pagina();
    const ordens = [];
    const para = ouvirOrdens((o) => ordens.push(o), win);
    win.chega({ novo: "fechar" });
    win.chega({ novo: "fechar" }, { source: {} }); // outra página (um outro quadro)
    win.chega({ novo: "fechar" }, { origin: "https://outra.casa" });
    win.chega({ novo: "abrir" });
    win.chega(null);
    win.chega("fechar");
    assert.deepEqual(ordens, [{ novo: "fechar" }]);
    para();
    win.chega({ novo: "fechar" });
    assert.equal(ordens.length, 1);
    assert.deepEqual(win.ouvintes.message, []);
  });
});

describe("o histórico na memória", () => {
  it("as entradas andam na memória, com o popstate de sempre (depois); o do navegador fica como estava", async () => {
    const win = pagina();
    const pops = [];
    win.addEventListener("popstate", (e) => pops.push(e.state));
    const h = historicoNaMemoria(win);
    assert.equal(historicoNaMemoria(win), h, "uma vez só");
    assert.deepEqual([h.pos, h.tamanho, win.history.state], [0, 1, null]);
    win.history.pushState({ rvSheet: true }, "");
    win.history.pushState({ rvSheet: true, rvSub: true }, "");
    assert.deepEqual([h.pos, h.tamanho], [2, 3]);
    assert.deepEqual(win.history.state, { rvSheet: true, rvSub: true });
    win.history.replaceState({ rvSheet: true, rvSub: false }, "");
    assert.deepEqual(win.history.state, { rvSheet: true, rvSub: false });
    win.history.back();
    assert.deepEqual(pops, [], "o popstate vem depois, como o do navegador");
    await depois();
    assert.deepEqual(pops, [{ rvSheet: true }]);
    win.history.forward();
    await depois();
    assert.deepEqual(pops.at(-1), { rvSheet: true, rvSub: false });
    win.history.go(-2);
    await depois();
    assert.deepEqual([h.pos, pops.at(-1)], [0, null]);
    // fora da pilha (e o go(0)): nada, como no navegador
    win.history.back();
    win.history.go(5);
    win.history.go(0);
    win.history.go();
    await depois();
    assert.equal(pops.length, 3);
    // uma entrada nova tira as da frente
    win.history.pushState({ rvSheet: true }, "");
    assert.deepEqual([h.pos, h.tamanho], [1, 2]);
    win.history.forward();
    await depois();
    assert.equal(pops.length, 3);
    assert.deepEqual(win.history.chamadas, [], "nenhuma entrada no histórico do navegador");
  });

  it("o state é uma cópia (mudar o que veio não muda a entrada), também do que o structuredClone recusa", () => {
    const win = pagina();
    historicoNaMemoria(win);
    win.history.pushState({ rvSheet: true, lista: ["todo.casa"] }, "");
    win.history.state.lista.push("todo.compras");
    assert.deepEqual(win.history.state, { rvSheet: true, lista: ["todo.casa"] });
    win.history.replaceState({ rvSheet: true, fn: () => 1 }, ""); // uma função: o structuredClone recusa, o JSON tira
    assert.deepEqual(win.history.state, { rvSheet: true });
  });

  it("com o PopStateEvent da página, o evento é dele", async () => {
    const win = pagina();
    win.PopStateEvent = class extends Event {
      constructor(type, init) {
        super(type);
        this.state = init.state;
        this.dela = true;
      }
    };
    let ev = null;
    win.addEventListener("popstate", (e) => (ev = e));
    historicoNaMemoria(win);
    win.history.pushState({ rvCam: true }, "");
    win.history.back();
    await depois();
    assert.equal(ev.dela, true);
    assert.equal(ev.state, null);
  });
});

/** O app de mentira: a janela do item abre com uma entrada (no histórico de agora) e fecha no Voltar; o _fechar é o X. */
class Base {
  constructor() {
    this._sheet = null;
    this.updates = 0;
    this.abertos = [];
    this.xs = 0;
    this.listas = true;
    this.prontos = 0;
  }
  requestUpdate() {
    this.updates++;
  }
  async _novoPronto() {
    this.prontos++;
    await depois();
  }
  _novoAbre(tipo) {
    this.abertos.push(tipo);
    if (!this.listas) return;
    this._sheet = "item";
    this._janelaWin.history.pushState({ rvSheet: true }, "");
  }
  _fechar() {
    this.xs++;
    this._sheet = null;
  }
}
const App = JanelaMixin(Base);
function abrir(href) {
  const win = pagina(href);
  const app = new App();
  app._janelaLer(win);
  // o Voltar do app: saiu a entrada da janela, a janela fecha
  win.addEventListener("popstate", () => {
    if (!(win.history.state && win.history.state.rvSheet)) app._sheet = null;
    app._janelaVer();
  });
  return { win, app };
}

describe("a janela de cadastro sozinha (?novo=item&janela=1)", () => {
  it("abre a janela do tipo quando a tela tem o que precisa, e avisa pronto uma vez", async () => {
    const { win, app } = abrir();
    assert.deepEqual([app._janela.tipo, app._janela.fase], ["item", "abrindo"]);
    await app._janelaComeca();
    assert.deepEqual([app.prontos, app.abertos, app._sheet], [1, ["item"], "item"]);
    app._janelaVer();
    app._janelaVer();
    assert.deepEqual(win.avisos(), [{ novo: "pronto", tipo: "item" }]);
    assert.equal(app._janela.fase, "aberta");
    assert.deepEqual(win.history.chamadas, [], "nenhuma entrada no histórico do navegador");
  });

  it("um tipo que o app não tem: fechou com o erro, sem abrir nada", async () => {
    const { win, app } = abrir(`${TELA}/?novo=bem&janela=1`);
    await app._janelaComeca();
    assert.deepEqual(win.avisos(), [{ novo: "fechou", tipo: "bem", erro: "tipo" }]);
    assert.deepEqual([app.abertos, app._sheet, app._janela.fase], [[], null, "fim"]);
    win.chega({ novo: "fechar" });
    assert.deepEqual(win.avisos().at(-1), { novo: "fechou", tipo: "bem", erro: "tipo" }, "a ordem de fechar depois do fim: o último aviso de novo");
  });

  it("a ordem fechar sem mudança: o Voltar do app fecha a janela, e vai o fechou", async () => {
    const { win, app } = abrir();
    await app._janelaComeca();
    app._janelaVer();
    win.chega({ novo: "fechar" });
    await depois();
    assert.equal(app._sheet, null);
    assert.deepEqual(win.avisos(), [{ novo: "pronto", tipo: "item" }, { novo: "fechou", tipo: "item" }]);
    assert.equal(app.xs, 0);
    app._janelaVer();
    assert.equal(win.avisos().length, 2, "uma vez só");
    assert.deepEqual(win.history.chamadas, []);
  });

  it("a ordem fechar com a janela sem entrada na memória: o X", async () => {
    const { win, app } = abrir();
    app._novoAbre = function () {
      this._sheet = "item";
    };
    await app._janelaComeca();
    app._janelaVer();
    win.chega({ novo: "fechar" });
    assert.equal(app.xs, 1);
    app._janelaVer();
    assert.deepEqual(win.avisos(), [{ novo: "pronto", tipo: "item" }, { novo: "fechou", tipo: "item" }]);
  });

  it("a ordem fechar antes de a janela abrir: fechou, e ela não abre mais", async () => {
    const { win, app } = abrir();
    const comeco = app._janelaComeca();
    win.chega({ novo: "fechar" });
    await comeco;
    assert.deepEqual([app.abertos, app._sheet], [[], null]);
    assert.deepEqual(win.avisos(), [{ novo: "fechou", tipo: "item" }]);
  });

  it("sem onde criar (nenhuma lista aceita itens novos): pronto com o aviso na página, e a ordem fechar dá o fechou", async () => {
    const { win, app } = abrir();
    app.listas = false;
    await app._janelaComeca();
    assert.equal(app._janela.fase, "vazia");
    app._janelaVer();
    app._janelaVer();
    assert.deepEqual(win.avisos(), [{ novo: "pronto", tipo: "item" }]);
    app._janelaOrdem();
    assert.deepEqual(win.avisos().at(-1), { novo: "fechou", tipo: "item" });
    assert.equal(app._janela.fase, "fim");
  });

  it("salvar: a janela fecha sem o fechou; a ordem de fechar espera; depois, o salvo com o nome", async () => {
    const { win, app } = abrir();
    await app._janelaComeca();
    app._janelaVer();
    app._janelaSalva();
    app._sheet = null; // o _saveItem fecha a janela antes de mandar ao Home Assistant
    app._janelaVer();
    win.chega({ novo: "fechar" });
    assert.deepEqual(win.avisos(), [{ novo: "pronto", tipo: "item" }]);
    assert.equal(app._janelaSalvou(true, "Comprar pilhas", () => assert.fail("salvou")), true);
    assert.deepEqual(win.avisos().at(-1), { novo: "salvo", tipo: "item", nome: "Comprar pilhas" });
    app._janelaVer();
    win.chega({ novo: "fechar" });
    assert.deepEqual(win.avisos().slice(1), [{ novo: "salvo", tipo: "item", nome: "Comprar pilhas" }, { novo: "salvo", tipo: "item", nome: "Comprar pilhas" }]);
  });

  it("salvo sem nome; e quando o Home Assistant recusa, a janela abre de novo, com o que estava", async () => {
    const { win, app } = abrir();
    await app._janelaComeca();
    app._janelaVer();
    app._janelaSalva();
    app._sheet = null;
    let deNovo = 0;
    assert.equal(app._janelaSalvou(false, "Comprar pilhas", () => ((deNovo++), (app._sheet = "item"))), true);
    assert.equal(deNovo, 1);
    app._janelaVer();
    assert.deepEqual([app._janela.fase, win.avisos().length], ["aberta", 1], "nem fechou nem salvo");
    app._janelaSalva();
    app._sheet = null;
    app._janelaSalvou(true, "");
    assert.deepEqual(win.avisos().at(-1), { novo: "salvo", tipo: "item" });
  });
});

describe("fora da janela", () => {
  it("o app de sempre: nada de histórico na memória nem de avisos", async () => {
    const { win, app } = abrir(`${TELA}/`);
    assert.equal(app._janela, null);
    await app._janelaComeca();
    app._janelaVer();
    app._janelaSalva();
    assert.equal(app._janelaSalvou(true, "Comprar pilhas", () => {}), false);
    assert.deepEqual([win.avisos(), app.abertos, win.ouvintes.message], [[], [], undefined]);
    assert.equal(win.history.__naMemoria, undefined);
  });

  it("/novo/<tipo> (o painel do Home Assistant): o app normal com a janela aberta; outro tipo, nada", async () => {
    const { win, app } = abrir(`${TELA}/`);
    assert.equal(await app._novoPeloCaminho("bem"), false);
    assert.equal(await app._novoPeloCaminho("item"), true);
    assert.deepEqual([app.prontos, app.abertos, app._sheet], [1, ["item"], "item"]);
    assert.deepEqual(win.history.chamadas, [["pushState", { rvSheet: true }]], "com a entrada no histórico de sempre");
  });
});
