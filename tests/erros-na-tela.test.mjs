// ResolvIA 2.176.0 (RE-T36): nenhuma mensagem crua na tela. O erro do navegador e o do programa viram uma frase com o que
// fazer; a sessão que acabou, o app parado e o arquivo grande demais têm a sua; e o que um cartão busca sozinho e não chega
// tem o Tentar de novo no lugar (o PADROES.md, «Vazio, espera e erro com as mesmas frases»).
import { describe, it, before, after } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { novaPagina, textoDe, botoesDe } from "./_pagina.mjs";

novaPagina(); // o lit procura o navegador quando carrega
const { porque, comPorque, naoDeu, semFrase, naoSalvou, SEM_CONEXAO, NAO_DEU } = await import("../frontend/src/util.js");
const { naoVeio } = await import("../frontend/src/busca.js");
const USO = await import("../frontend/src/usage-panel.js");
const { usagePanel } = USO;
const { html, nothing } = await import("../frontend/vendor/lit-all.min.js");

const src = readFileSync(new URL("../frontend/src/resolvia-panel.js", import.meta.url), "utf8").replace(/\r\n/g, "\n");
/** Um método da classe do app, para rodar com um this de mentira. */
const metodo = (nome, usa = {}) => {
  const i = src.search(new RegExp(`\\n  (async )?${nome}\\(`));
  assert.ok(i > 0, nome);
  const codigo = src.slice(i + 3, src.indexOf("\n  }\n", i) + 4);
  return new Function(...Object.keys(usa), codigo.startsWith("async ") ? `return async function ${codigo.slice(6)}` : `return function ${codigo}`)(...Object.values(usa));
};
const warn = console.warn;
let registro = [];
before(() => (console.warn = (e) => registro.push(e)));
after(() => (console.warn = warn));

describe("a frase de um erro", () => {
  const nave = Object.assign(new Error("The requested file could not be read"), { name: "NotReadableError" });
  it("a do servidor vai como veio; a do navegador e a vazia viram a frase, e vão para o registro", () => {
    registro = [];
    assert.equal(porque(new Error("O disco está cheio.")), "O disco está cheio.");
    assert.equal(porque({ message: "Lista cheia.", code: "x" }), "Lista cheia.");
    assert.deepEqual(registro, []);
    assert.equal(porque(nave, "Essa foto não abriu."), "Essa foto não abriu.");
    assert.equal(porque(undefined), NAO_DEU);
    assert.deepEqual(registro, [nave, undefined]);
    assert.equal(porque(new TypeError("Failed to fetch")), SEM_CONEXAO);
  });
  it("com o que não foi na frente; as que já dizem tudo vão sozinhas; sem um porquê, só o Tente de novo", () => {
    assert.equal(comPorque("Os pontos não foram.", new Error("Os pontos vão de 0 a 1000.")), "Os pontos não foram. Os pontos vão de 0 a 1000.");
    assert.equal(comPorque("Os pontos não foram.", nave), "Os pontos não foram. Tente de novo.");
    assert.equal(comPorque("Os pontos não foram.", new TypeError("x")), `Os pontos não foram. ${SEM_CONEXAO}`);
    assert.equal(naoDeu("Não consegui importar.", nave), "Não consegui importar. Tente de novo.");
    assert.equal(naoDeu("Não consegui importar.", Object.assign(new Error(NAO_DEU), { code: "failed" })), "Não consegui importar. Tente de novo.");
    assert.equal(naoDeu("Não consegui importar.", new TypeError("x")), SEM_CONEXAO);
    assert.equal(naoDeu("Não consegui importar.", semFrase({ status: 401 })), "A sessão do Home Assistant expirou. Recarregue a página.");
    assert.equal(naoDeu("Não consegui importar.", semFrase({ status: 502 })), "O ResolvIA não respondeu. Espere um pouco e tente de novo.");
  });
  it("a resposta sem a frase do servidor: a sessão, o arquivo que não passa, o app parado", () => {
    const de = (res) => [semFrase(res).code, semFrase(res).message];
    assert.deepEqual(de({ ok: true, status: 200 }), ["sessao", "A sessão do Home Assistant expirou. Recarregue a página."]);
    assert.deepEqual([401, 403, 413, 500, 502].map((status) => de({ ok: false, status })[0]), ["sessao", "sessao", "too_big", "app_fora", "app_fora"]);
  });
  it("no meio de um salvar, a do navegador também não vai", () => {
    const host = { _salvando: { faltou: [] } };
    naoSalvou(host, nave, "um anexo", "não usa");
    assert.deepEqual(host._salvando.faltou, [{ oque: "um anexo", porque: NAO_DEU, rede: false }]);
  });
});

describe("Avisar o que vence hoje: as pessoas da casa que não chegam", () => {
  it("a frase e o Tentar de novo, que procura outra vez", async () => {
    let pedidos = 0;
    const respostas = [new Error("Request failed"), [{ id: "person.ana", name: "Ana", phone: true, me: true }]];
    const t = {
      _app: (k, d) => (k === "due_alert" ? true : d),
      _alertChosen: () => null,
      _pessoaCor: () => "",
      _prefsRemote: true,
      requestUpdate() {},
      hass: { callWS: async () => { const r = respostas[pedidos++]; if (r instanceof Error) throw r; return r; } },
      _loadAlertPeople: metodo("_loadAlertPeople"),
      _renderDueAlert: metodo("_renderDueAlert", { html, nothing, icon: () => nothing, live: (v) => v, timeSlots: (x) => [x] }),
    };
    const sw = () => nothing;
    assert.match(textoDe(t._renderDueAlert(sw)), /Procurando as pessoas da casa…/);
    await new Promise((r) => setImmediate(r));
    assert.match(textoDe(t._renderDueAlert(sw)), /Quem recebe Não consegui ver as pessoas da casa\. Tentar de novo/);
    assert.equal(pedidos, 1, "não pede de novo a cada desenho da tela");
    botoesDe(t._renderDueAlert(sw)).find((b) => b.texto === "Tentar de novo").fn();
    t._renderDueAlert(sw);
    await new Promise((r) => setImmediate(r));
    assert.match(textoDe(t._renderDueAlert(sw)), /Quem recebe .*Ana/);
    assert.equal(pedidos, 2);
  });
});

describe("Uso da IA que não chega", () => {
  const tela = (respostas) => {
    const t = {
      pedidos: 0,
      requestUpdate() {},
      _aiInfo: () => ({ entities: [] }),
      _secHead: (ic, titulo) => html`<h2>${titulo}</h2>`,
      _loadUsage: metodo("_loadUsage", { naoVeio }),
      _renderUsage: metodo("_renderUsage", { html, icon: () => nothing, usagePanel, USO_NOMES: {} }),
      hass: { resolvia: {}, callWS: async () => { const r = respostas[t.pedidos++]; if (r instanceof Error) throw r; return r; } },
    };
    return t;
  };
  const HOJE = { chamadas: 0, erros: 0 };
  it("a frase e o Tentar de novo, que pede outra vez; antes, um Carregando sem fim", async () => {
    const t = tela([new Error("Request failed"), {}]);
    await t._loadUsage();
    assert.equal(textoDe(t._renderUsage()), "Uso da IA O ResolvIA não respondeu. Tentar de novo");
    botoesDe(t._renderUsage()).at(-1).fn();
    assert.equal(t.pedidos, 2);
    assert.match(textoDe(t._renderUsage()), /^Uso da IA .*Carregando…/, "enquanto pede");
    await new Promise((r) => setImmediate(r));
    assert.equal(t._usageErro, "");
  });
  it("sem conexão: a frase dela; e o que já tinha chegado continua", async () => {
    const t = tela([new TypeError("Failed to fetch"), { hoje: HOJE }, new Error("x")]);
    await t._loadUsage();
    assert.equal(t._usageErro, "Sem conexão com o Home Assistant.");
    await t._loadUsage();
    await t._loadUsage();
    assert.deepEqual(t._usage, { hoje: HOJE });
  });
});

describe("cada coisa com o seu nome, uma vez só", () => {
  it("2.176.0 (RE-T35): a IA que saiu do Home Assistant tem nome, no cartão da IA e no Uso da IA (era «google ai task»)", () => {
    const pedido = (ia) => ({ tipo: "conversa", ia, resultado: "ok", segundos: 1, tokens: 10, quando: new Date().toISOString() });
    const t = {
      _aiInfo: () => ({ entities: [{ id: "ai_task.ollama_ai_task", name: "A de casa" }] }),
      _secHead: () => nothing,
      _usage: { hoje: { chamadas: 4 }, semana: {}, mes: {}, dias: [], ultimas: ["ai_task.google_ai_task", "ai_task.ollama_ai_task", "", undefined].map(pedido) },
      _renderUsage: metodo("_renderUsage", { html, icon: () => nothing, usagePanel, USO_NOMES: {} }),
    };
    const nomes = [...textoDe(t._renderUsage()).matchAll(/Conversa por chat (.+?) 1 s/g)].map((m) => m[1]);
    assert.deepEqual(nomes, ["Google AI Task", "A de casa", "padrão do Home Assistant", "padrão do Home Assistant"], "o nome que a pessoa deu vale mais");
    // no cartão da IA, a escolhida que não está mais na lista continua nela, com o nome
    assert.equal(src.split("selected>${aiLabel(").length, 3);
  });
  it("RE-T35: o «Olá, Ana» no alto das telas, menos no Agora, onde a folha já diz «Bom dia, Ana»", () => {
    const t = { hass: { user: { name: "Ana de Exemplo" } }, _renderBrandRow: (nome) => html`<p>${nome ? `Olá, ${nome}` : "sem o olá"}</p>`, _dadosCard: () => nothing };
    t._renderPageHead = metodo("_renderPageHead", { html, nothing, icon: () => nothing, PAGE_IC: {} });
    assert.equal(textoDe(t._renderPageHead("Tarefas", null)), "Olá, Ana Tarefas");
    assert.equal(textoDe(t._renderPageHead("Agora", null, false, false)), "sem o olá Agora");
    assert.match(readFileSync(new URL("../frontend/src/suggest.js", import.meta.url), "utf8"), /_renderPageHead\("Agora", null, false, false\)/);
  });
  it("2.176.0 (RE-T24): embaixo do campo recusado, o que falta, e só nele", () => {
    const t = { _falta: "summary", _oQueFalta: metodo("_oQueFalta", { html, nothing }) };
    assert.equal(textoDe(t._oQueFalta("summary", "Escreva o nome do item.")), "Escreva o nome do item.");
    assert.equal(t._oQueFalta("name", "Escreva o nome da lista."), nothing);
    t._falta = "";
    assert.equal(t._oQueFalta("summary", "Escreva o nome do item."), nothing);
    for (const [campo, frase] of [["summary", "Escreva o nome do item."], ["name", "Escreva o nome da lista."]]) {
      assert.ok(src.includes(`aria-describedby="falta-${campo}"`) && src.includes(`\${this._oQueFalta("${campo}", "${frase}")}`), campo);
    }
  });
});
