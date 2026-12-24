// A central do CorrerIA (CorrerIA 1.131.0; o contrato: «Central do CorrerIA (v1)» no CONTRATO.md do CorrerIA): o Claude e
// o Gemini do CorrerIA nas caixas de seleção das IAs e o caminho único até a IA (lib/correria.js: centrais, gerar,
// gerarDados), contra um CorrerIA de mentira (um servidor HTTP local, sem rede). As partes do lib/correria.js, do
// lib/usage.js e do usage-panel.js são iguais no ResolvIA, na CronologIA e no MemorIA; a do fim é a IA deste app.
import "./_lit.mjs";
import { describe, it, after } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import http from "node:http";
import { text } from "./_lit.mjs";
import { Correria, lerCentral, anexosCentral, esperaTexto, gerarDados, ehCentral, centralSaiu, CENTRAL_IAS } from "../resolvia/rootfs/app/lib/correria.js";
import { AiUsage, resultOf } from "../resolvia/rootfs/app/lib/usage.js";
import { usagePanel, aiLabel, usd } from "../frontend/src/usage-panel.js";
import { AI } from "../resolvia/rootfs/app/lib/ai.js";
import { CHAT_STRUCTURE } from "../resolvia/rootfs/app/lib/chat.js";

const APP = "resolvia";
const ROTA = "/api/central/gerar";

// tudo o que o teste grava fica nesta pasta, apagada no fim (mesmo se um teste falhar)
const RAIZ = fs.mkdtempSync(path.join(os.tmpdir(), `${APP}-central-`));
const servidores = [];
after(async () => {
  for (const s of servidores) await s.close();
  fs.rmSync(RAIZ, { recursive: true, force: true });
});

/**
 * O CorrerIA de mentira: `responder(req, corpo)` -> {status, json?, texto?, headers?, nunca?} (nada: 200 com um texto).
 * Guarda cada pedido ({url, method, headers, corpo}).
 */
async function fakeCorreria(responder = () => null) {
  const pedidos = [];
  const server = http.createServer((req, res) => {
    const partes = [];
    req.on("data", (p) => partes.push(p));
    req.on("end", () => {
      let corpo = null;
      try {
        corpo = JSON.parse(Buffer.concat(partes).toString("utf8"));
      } catch {
        /* sem corpo */
      }
      pedidos.push({ url: req.url, method: req.method, headers: req.headers, corpo });
      const r = responder(req, corpo) || { status: 200, json: { data: "Pronto.", ia: corpo && corpo.ia, modelo: "modelo-de-mentira", uso: { entrada: 1200, saida: 300, custo_usd: 0.0042 } } };
      if (r.nunca) return; // não responde: o tempo acaba
      res.writeHead(r.status, { "content-type": "application/json", ...(r.headers || {}) });
      res.end(r.texto !== undefined ? r.texto : JSON.stringify(r.json || {}));
    });
  });
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  const s = {
    url: `http://127.0.0.1:${server.address().port}`,
    pedidos,
    close: () => new Promise((r) => (server.closeAllConnections(), server.close(() => r()))),
  };
  servidores.push(s);
  return s;
}

/** Um endereço em que ninguém atende (a porta aberta e fechada). */
async function semNinguem() {
  const s = http.createServer();
  await new Promise((r) => s.listen(0, "127.0.0.1", r));
  const { port } = s.address();
  await new Promise((r) => s.close(r));
  return `http://127.0.0.1:${port}`;
}

const IAS = [
  { id: "correria.claude", nome: "Claude (pelo CorrerIA)", modelo: "claude-de-mentira" },
  { id: "correria.gemini", nome: "Gemini (pelo CorrerIA)", modelo: "gemini-de-mentira" },
];
const central = (url, ipUrl = null, mais = {}) => ({ versao: 1, url, ip_url: ipUrl, gerar: { rota: ROTA }, ia: IAS, gravado_em: "2026-12-14T08:00:00-03:00", ...mais });

let casas = 0;
/** Uma casa: share/<app>, share/correria/central.json (quando dado) e /data, com a opção CorrerIA ligada ou não. */
function casa({ ligado = true, arquivo } = {}) {
  const dir = path.join(RAIZ, `casa-${++casas}`);
  const estado = { ligado };
  const log = { avisos: [], info() {}, warn(m) { log.avisos.push(m); }, error() {} };
  const c = new Correria({ about: { app: APP, nome: "App", assunto: "teste" }, dir: path.join(dir, "share", APP), dataDir: path.join(dir, "data"), port: 8099, version: "1.0.0", log, enabled: () => estado.ligado, url: "http://app.local:8099" });
  const centralJson = path.join(dir, "share", "correria", "central.json");
  if (arquivo !== undefined) {
    fs.mkdirSync(path.dirname(centralJson), { recursive: true });
    fs.writeFileSync(centralJson, typeof arquivo === "string" ? arquivo : JSON.stringify(arquivo));
  }
  return { c, estado, log, centralJson };
}

const PEDIDO = { task_name: "Teste: conversa", instructions: "Responda oi.", structure: { resposta: { required: true, selector: { text: {} } } } };

describe("Central do CorrerIA: o arquivo e as caixas de seleção", () => {
  it("lerCentral: só o que o contrato diz, conferido", () => {
    const { centralJson } = casa();
    assert.equal(lerCentral(centralJson), null, "sem o arquivo (o CorrerIA sem chave nenhuma)");
    const escrever = (v) => {
      fs.mkdirSync(path.dirname(centralJson), { recursive: true });
      fs.writeFileSync(centralJson, typeof v === "string" ? v : JSON.stringify(v));
      return lerCentral(centralJson);
    };
    assert.equal(escrever("{cortado"), null);
    assert.equal(escrever([1]), null);
    assert.equal(escrever("null"), null);
    assert.deepEqual(escrever(central("http://correria.local:8099/", "http://10.0.0.9:8099")), { url: "http://correria.local:8099", ip_url: "http://10.0.0.9:8099", rota: ROTA, ia: [
      { id: "correria.claude", nome: "Claude (pelo CorrerIA)", modelo: "claude-de-mentira" },
      { id: "correria.gemini", nome: "Gemini (pelo CorrerIA)", modelo: "gemini-de-mentira" },
    ] });
    // a chave «Os apps podem usar estas chaves» desligada lá: só versao, url e ip_url
    assert.deepEqual(escrever({ versao: 1, url: "http://correria.local:8099", ip_url: null }).ia, []);
    assert.deepEqual(escrever(central("ftp://x", "nada")).ia, [], "sem endereço que sirva");
    assert.deepEqual(escrever(central("http://c:8099", null, { gerar: { rota: "sem barra" } })).ia, []);
    const outras = escrever(central("http://c:8099", null, { ia: [null, { id: "correria.openai", nome: "Outra" }, { id: "correria.gemini", nome: "  " }, { id: "correria.gemini", nome: "De novo" }, "x"] }));
    assert.deepEqual(outras.ia, [{ id: "correria.gemini", nome: "Gemini pelo CorrerIA", modelo: "" }], "só os dois ids, uma vez, com o nome de reserva");
    assert.deepEqual(escrever({ ...central("http://c:8099"), ia: "x" }).ia, []);
  });

  it("centrais(): só com a opção CorrerIA ligada aqui e o que o central.json lista", () => {
    const desligado = casa({ ligado: false, arquivo: central("http://c:8099") });
    assert.deepEqual(desligado.c.centrais(), [], "a opção CorrerIA desligada aqui");
    assert.deepEqual(casa().c.centrais(), [], "sem o central.json");
    const { c } = casa({ arquivo: central("http://c:8099") });
    assert.deepEqual(c.centrais(), [
      { id: "correria.claude", name: "Claude (pelo CorrerIA)", images: true, available: true, central: true, modelo: "claude-de-mentira" },
      { id: "correria.gemini", name: "Gemini (pelo CorrerIA)", images: true, available: true, central: true, modelo: "gemini-de-mentira" },
    ]);
    assert.deepEqual(casa({ arquivo: { ...central("http://c:8099"), ia: [IAS[1]] } }).c.centrais().map((x) => x.id), ["correria.gemini"], "só o que tem chave lá");
  });

  it("os ids, os nomes e o aviso de quando some", () => {
    assert.deepEqual(Object.keys(CENTRAL_IAS), ["correria.claude", "correria.gemini"]);
    assert.ok(ehCentral("correria.claude") && ehCentral("correria.gemini"));
    for (const x of ["ai_task.claude", "correria.", "correria.toString", "", null, undefined]) assert.equal(ehCentral(x), false, String(x));
    assert.equal(centralSaiu("correria.claude"), "O Claude pelo CorrerIA não está mais disponível. Ligue em Mais › Configurações › Integrações › CorrerIA e confira as Chaves para os apps no CorrerIA.");
    assert.match(centralSaiu("x"), /^O CorrerIA não está mais disponível/);
  });

  it("esperaTexto: quanto falta para o CorrerIA aceitar de novo", () => {
    assert.deepEqual([45, 59.2, 60, 700, 3600, 12000, 86399].map(esperaTexto), ["45 s", "1 min", "1 min", "12 min", "1 h", "3 h 20 min", "23 h 59 min"]);
    for (const x of [0, -5, "x", null, undefined]) assert.equal(esperaTexto(x), "", String(x));
    assert.equal(esperaTexto("90"), "2 min", "o Retry-After vem como texto");
  });

  it("anexosCentral: até 5 arquivos, 20 MB ao todo, fotos e PDFs, em base64", () => {
    assert.deepEqual(anexosCentral(undefined), []);
    assert.deepEqual(anexosCentral([{ data: "data:image/png;base64,AAA A", mime: "image/png", nome: " nota.png " }, { data: "AQ==", mime: "application/pdf" }, { data: "AQ==" }, { data: "AQ==", mime: "image/webp" }]), [
      { nome: "nota.png", tipo: "image/png", base64: "AAAA" },
      { nome: "arquivo-2.pdf", tipo: "application/pdf", base64: "AQ==" },
      { nome: "arquivo-3.jpg", tipo: "image/jpeg", base64: "AQ==" },
      { nome: "arquivo-4.webp", tipo: "image/webp", base64: "AQ==" },
    ]);
    const limite = { code: "invalid_format", message: "Pelo CorrerIA vão até 5 arquivos de cada vez (fotos e PDFs), 20 MB ao todo." };
    assert.throws(() => anexosCentral(Array.from({ length: 6 }, () => ({ data: "AQ==", mime: "image/jpeg" }))), limite);
    assert.throws(() => anexosCentral([{ data: "AQ==", mime: "image/heic" }]), limite);
    const grande = "A".repeat(14 * 1024 * 1024); // 10,5 MB cada
    assert.throws(() => anexosCentral([{ data: grande, mime: "image/jpeg" }, { data: grande, mime: "image/jpeg" }]), limite);
    assert.equal(anexosCentral([{ data: grande, mime: "image/jpeg" }]).length, 1);
  });
});

describe("Central do CorrerIA: o pedido", () => {
  it("POST <url><rota> com a chave do correria.json deste app e o id dele; a resposta como a do ai_task", async () => {
    const correria = await fakeCorreria();
    const { c } = casa({ arquivo: central(correria.url) });
    assert.equal(c.publish(), true);
    const chave = JSON.parse(fs.readFileSync(c.file, "utf8")).chave;
    const out = await c.gerar("correria.claude", PEDIDO, [{ data: "AQ==", mime: "image/jpeg", nome: "foto.jpg" }]);
    assert.deepEqual(out, { data: "Pronto.", ia: "correria.claude", modelo: "modelo-de-mentira", uso: { entrada: 1200, saida: 300, custo_usd: 0.0042 } });
    const [p] = correria.pedidos;
    assert.equal(p.method, "POST");
    assert.equal(p.url, ROTA);
    assert.equal(p.headers.authorization, `Bearer ${chave}`);
    assert.equal(p.headers["x-app"], APP);
    assert.match(p.headers["content-type"], /^application\/json/);
    assert.deepEqual(p.corpo, { ia: "correria.claude", task_name: "Teste: conversa", instructions: "Responda oi.", structure: PEDIDO.structure, anexos: [{ nome: "foto.jpg", tipo: "image/jpeg", base64: "AQ==" }] });
    // sem structure e sem arquivos: nem a chave vai
    await c.gerar("correria.gemini", { task_name: "T", instructions: "I" });
    assert.deepEqual(correria.pedidos[1].corpo, { ia: "correria.gemini", task_name: "T", instructions: "I" });
  });

  it("a resposta: data em objeto, o uso que faltou vira zero, o ia e o modelo que não vieram", async () => {
    const correria = await fakeCorreria(() => ({ status: 200, json: { data: { resposta: "Oi", acoes: [] }, uso: { entrada: "x", saida: -3 } } }));
    const { c } = casa({ arquivo: central(correria.url) });
    assert.deepEqual(await c.gerar("correria.gemini", PEDIDO), { data: { resposta: "Oi", acoes: [] }, ia: "correria.gemini", modelo: "", uso: { entrada: 0, saida: 0, custo_usd: 0 } });
  });

  it("o url sem resposta: tenta o ip_url", async () => {
    const correria = await fakeCorreria();
    const { c } = casa({ arquivo: central(await semNinguem(), correria.url) });
    assert.equal((await c.gerar("correria.claude", PEDIDO)).data, "Pronto.");
    assert.equal(correria.pedidos.length, 1);
  });

  it("nenhum dos dois responde: «A IA pelo CorrerIA não respondeu. Tente de novo.», sem outra IA no lugar", async () => {
    const { c, log } = casa({ arquivo: central(await semNinguem(), await semNinguem()) });
    await assert.rejects(c.gerar("correria.claude", PEDIDO), { code: "central_fora", message: "A IA pelo CorrerIA não respondeu. Tente de novo." });
    assert.match(log.avisos.at(-1), /^CorrerIA: a central não respondeu/);
    assert.doesNotMatch(log.avisos.join(" "), new RegExp(c.chave()), "a chave nunca vai para o registro");
  });

  it("o tempo acabou: não pede de novo pelo outro endereço (o CorrerIA já pode estar gerando)", async () => {
    const lento = await fakeCorreria(() => ({ nunca: true }));
    const reserva = await fakeCorreria();
    const { c } = casa({ arquivo: central(lento.url, reserva.url) });
    c.centralTimeout = 150;
    await assert.rejects(c.gerar("correria.claude", PEDIDO), { code: "central_fora" });
    assert.equal(lento.pedidos.length, 1);
    assert.equal(reserva.pedidos.length, 0);
  });

  it("os erros do contrato, curtos, em português", async () => {
    let resposta;
    const correria = await fakeCorreria(() => resposta);
    const { c } = casa({ arquivo: central(correria.url) });
    const erro = async (r) => {
      resposta = r;
      try {
        await c.gerar("correria.claude", PEDIDO);
      } catch (err) {
        return [err.code, err.message, resultOf(err)];
      }
      return null;
    };
    assert.deepEqual(await erro({ status: 429, json: { erro: "O limite do app acabou.", espera: 12000 }, headers: { "retry-after": "12000" } }), ["cota", "O limite do dia no CorrerIA acabou. Tente de novo em 3 h 20 min.", "cota"]);
    assert.deepEqual((await erro({ status: 429, texto: "", headers: { "retry-after": "45" } })).slice(0, 2), ["cota", "O limite do dia no CorrerIA acabou. Tente de novo em 45 s."]);
    assert.deepEqual((await erro({ status: 429, json: { erro: "espere" } })).slice(0, 2), ["cota", "O limite do dia no CorrerIA acabou. Tente de novo mais tarde."]);
    for (const status of [401, 403]) assert.deepEqual(await erro({ status, json: { erro: "não" } }), ["central_negou", "O CorrerIA não deixou: confira Chaves para os apps no CorrerIA.", "erro"], String(status));
    assert.deepEqual((await erro({ status: 400, json: { erro: "  Anexo   grande demais. " } })).slice(0, 2), ["central_recusou", "O CorrerIA recusou o pedido: Anexo grande demais."]);
    assert.deepEqual((await erro({ status: 400, texto: "" })).slice(0, 2), ["central_recusou", "O CorrerIA recusou o pedido."]);
    for (const status of [502, 503, 404, 500]) assert.deepEqual((await erro({ status, json: { erro: "fora do ar" } })).slice(0, 2), ["central_fora", "A IA pelo CorrerIA não respondeu. Tente de novo."], String(status));
    assert.deepEqual(await erro({ status: 200, texto: "não é JSON" }), ["formato", "A IA pelo CorrerIA não respondeu no formato esperado. Tente de novo.", "formato"]);
    assert.deepEqual((await erro({ status: 200, json: { ia: "correria.claude" } })).slice(0, 2), ["formato", "A IA pelo CorrerIA não respondeu no formato esperado. Tente de novo."]);
    assert.equal(correria.pedidos.length, 13, "um pedido por vez: nunca de novo, nunca por outra IA");
  });

  it("a escolhida saiu do central.json ou a opção CorrerIA foi desligada: não pede, diz o porquê", async () => {
    const correria = await fakeCorreria();
    const { c, estado } = casa({ arquivo: { ...central(correria.url), ia: [IAS[1]] } });
    await assert.rejects(c.gerar("correria.claude", PEDIDO), { code: "gone", message: centralSaiu("correria.claude") });
    estado.ligado = false;
    await assert.rejects(c.gerar("correria.gemini", PEDIDO), { code: "gone", message: centralSaiu("correria.gemini") });
    await assert.rejects(c.gerar("correria.gemini", PEDIDO, Array.from({ length: 6 }, () => ({ data: "AQ==" }))), { code: "gone" }, "o porquê de antes dos arquivos");
    estado.ligado = true;
    await assert.rejects(c.gerar("correria.gemini", PEDIDO, Array.from({ length: 6 }, () => ({ data: "AQ==" }))), { code: "invalid_format" });
    assert.equal(correria.pedidos.length, 0);
  });
});

describe("Central do CorrerIA: gerarDados, o caminho único", () => {
  const fakeHa = (data) => {
    const calls = [];
    return { calls, send: async (msg, timeout) => (calls.push({ msg, timeout }), { response: { data } }) };
  };

  it("a tarefa de IA do Home Assistant: os arquivos na pasta media enquanto ela lê, apagados depois", async () => {
    const ha = fakeHa({ resposta: "Oi" });
    const dir = path.join(RAIZ, "media", "app", "ia-temp");
    let vistos = [];
    ha.send = async (msg) => {
      ha.calls.push({ msg });
      vistos = msg.service_data.attachments.map((a) => fs.existsSync(path.join(dir, a.media_content_id.split("/").pop())));
      return { response: { data: { resposta: "Oi" } } };
    };
    const out = await gerarDados({ ha, correria: null, entity: "ai_task.casa", pedido: PEDIDO, arquivos: [{ data: "AQ==", mime: "image/png" }], dir, rel: "app/ia-temp" });
    assert.deepEqual(out, { data: { resposta: "Oi" }, uso: null });
    const { msg } = ha.calls[0];
    assert.deepEqual([msg.type, msg.domain, msg.service, msg.return_response], ["call_service", "ai_task", "generate_data", true]);
    assert.deepEqual({ ...msg.service_data, attachments: undefined }, { task_name: "Teste: conversa", instructions: "Responda oi.", entity_id: "ai_task.casa", structure: PEDIDO.structure, attachments: undefined });
    assert.match(msg.service_data.attachments[0].media_content_id, /^media-source:\/\/media_source\/local\/app\/ia-temp\/arq-[0-9a-f]{12}\.png$/);
    assert.deepEqual(vistos, [true]);
    assert.deepEqual(fs.readdirSync(dir), [], "apagados depois");
  });

  it("sem structure nem arquivos, e sem resposta: data null; o tempo de espera de 120 s", async () => {
    const ha = { calls: [], send: async (msg, timeout) => (ha.calls.push({ msg, timeout }), null) };
    assert.deepEqual(await gerarDados({ ha, entity: "ai_task.casa", pedido: { task_name: "T", instructions: "I" } }), { data: null, uso: null });
    assert.deepEqual(ha.calls[0].msg.service_data, { task_name: "T", instructions: "I", entity_id: "ai_task.casa" });
    assert.equal(ha.calls[0].timeout, 120000);
  });

  it("o Claude ou o Gemini do CorrerIA: pela central, com os arquivos em base64; sem o CorrerIA, diz que saiu", async () => {
    const correria = await fakeCorreria();
    const { c } = casa({ arquivo: central(correria.url) });
    const ha = fakeHa("nunca");
    const out = await gerarDados({ ha, correria: c, entity: "correria.gemini", pedido: PEDIDO, arquivos: [{ data: "AQ==", mime: "application/pdf", nome: "conta.pdf" }] });
    assert.deepEqual(out, { data: "Pronto.", uso: { entrada: 1200, saida: 300, custo_usd: 0.0042 } });
    assert.deepEqual(correria.pedidos[0].corpo.anexos, [{ nome: "conta.pdf", tipo: "application/pdf", base64: "AQ==" }]);
    assert.equal(ha.calls.length, 0, "o Home Assistant fica de fora");
    await assert.rejects(gerarDados({ ha, correria: null, entity: "correria.claude", pedido: PEDIDO }), { code: "gone" });
  });

  it("o arquivo da CronologIA 1.206.0 (o mesmo nos 3): Para pesquisar na internet pela central, sem anexos; um Assistente de conversa (conversation.*)", async () => {
    const correria = await fakeCorreria();
    const { c } = casa({ arquivo: central(correria.url, null, { gerar: { rota: ROTA, pesquisar: true } }) });
    assert.equal(c.centrais().find((x) => x.id === "correria.claude").pesquisar, true, "a central que pesquisa diz nas caixas");
    const ha = fakeHa("nunca");
    const out = await gerarDados({ ha, correria: c, entity: "correria.claude", pedido: PEDIDO, arquivos: [{ data: "AQ==", mime: "image/png" }], pesquisar: true });
    assert.equal(out.data, "Pronto.");
    assert.deepEqual([correria.pedidos[0].corpo.pesquisar, correria.pedidos[0].corpo.anexos], [true, undefined], "pesquisa sem os anexos");
    const { c: sem } = casa({ arquivo: central(correria.url) });
    assert.equal(sem.centrais()[0].pesquisar, undefined);
    await assert.rejects(gerarDados({ ha, correria: sem, entity: "correria.claude", pedido: PEDIDO, pesquisar: true }), { code: "gone" });
    // o Assistente de conversa do Home Assistant: o conversation.process, e a fala dele é a resposta
    const fala = (tipo, texto) => ({ response: { response: { response_type: tipo, speech: { plain: { speech: texto } } } } });
    const conv = { calls: [], send: async (msg) => (conv.calls.push(msg), fala("action_done", "Tome com água.")) };
    assert.deepEqual(await gerarDados({ ha: conv, entity: "conversation.perplexity", pedido: PEDIDO }), { data: "Tome com água.", uso: null });
    assert.deepEqual([conv.calls[0].domain, conv.calls[0].service, conv.calls[0].service_data], ["conversation", "process", { text: PEDIDO.instructions, agent_id: "conversation.perplexity" }]);
    // 4ª revisão: o erro dela (em inglês, com links) vai para o registro; a tela diz o que fazer
    const avisos = [];
    const log = { warn: (m) => avisos.push(m) };
    await assert.rejects(gerarDados({ ha: { log, send: async () => fala("error", "Sem   rede") }, entity: "conversation.perplexity", pedido: PEDIDO }), { code: "ha_error", message: "A IA não respondeu. Tente de novo." });
    const cota = { log, send: async () => { throw new Error("429 RESOURCE_EXHAUSTED. You exceeded your current quota"); } };
    await assert.rejects(gerarDados({ ha: cota, entity: "ai_task.gemini", pedido: PEDIDO }), { code: "cota", message: "A IA chegou ao limite de uso por agora. Tente de novo mais tarde." });
    assert.deepEqual(avisos.map((a) => a.replace(/^.*?: /, "")), ["Sem rede", "429 RESOURCE_EXHAUSTED. You exceeded your current quota"]);
    // sem o Home Assistant, a frase é a dele: a IA nem foi chamada
    const fora = Object.assign(new Error("O Home Assistant não respondeu. Espere um pouco e tente de novo."), { code: "ha_fora" });
    await assert.rejects(gerarDados({ ha: { log, send: async () => { throw fora; } }, entity: "ai_task.gemini", pedido: PEDIDO }), { code: "ha_fora", message: fora.message });
    assert.equal(avisos.length, 2);
    // 2.177.0: 500, 503 e 529: quem está fora do ar é a IA (o número no meio de outro, não)
    for (const m of ["Error generating content due to: 503 UNAVAILABLE. The model is overloaded.", "Error 529 overloaded_error", "HTTP 500: Internal server error", "model overloaded"])
      await assert.rejects(gerarDados({ ha: { log, send: async () => { throw new Error(m); } }, entity: "ai_task.gemini", pedido: PEDIDO }), { code: "ha_error", message: "A IA está fora do ar ou sobrecarregada agora. Tente de novo daqui a pouco." }, m);
    await assert.rejects(gerarDados({ ha: { log, send: async () => { throw new Error("A lista tem 5000 itens"); } }, entity: "ai_task.gemini", pedido: PEDIDO }), { code: "ha_error", message: "A IA não respondeu. Tente de novo." });
    assert.deepEqual(await gerarDados({ ha: { send: async () => null }, entity: "conversation.perplexity", pedido: PEDIDO }), { data: "", uso: null });
  });
});

describe("Central do CorrerIA: o Uso da IA", () => {
  it("guarda os tokens e o custo que vieram do CorrerIA; os outros continuam estimados", () => {
    const dir = path.join(RAIZ, "uso");
    const usage = new AiUsage({ dir, sensor: "sensor.x_ia_hoje", label: "App", log: { warn() {} } });
    usage.record({ kind: "conversa", entity: "correria.claude", input: 4000, output: 400, uso: { entrada: 1200, saida: 300, custo_usd: 0.0042 } });
    usage.record({ kind: "fotos", entity: "correria.gemini", input: 10, output: 10, images: 1, uso: { entrada: 100, saida: 20, custo_usd: 0.0001 } });
    usage.record({ kind: "mensagem", entity: "ai_task.casa", input: 400, output: 400 });
    usage.record({ kind: "conversa", entity: "correria.claude", input: 40, result: "cota", uso: null });
    const r = usage.summary();
    assert.equal(r.hoje.tokens, 1500 + 120 + 200 + 10);
    assert.equal(r.hoje.custo_usd, 0.0043);
    assert.deepEqual(r.hoje.ias, { "correria.claude": 2, "correria.gemini": 1, "ai_task.casa": 1 });
    assert.deepEqual(r.ultimas.map((u) => [u.ia, u.tokens, u.custo_usd]), [["correria.claude", 10, undefined], ["ai_task.casa", 200, undefined], ["correria.gemini", 120, 0.0001], ["correria.claude", 1500, 0.0042]]);
    assert.equal(r.semana.custo_usd, 0.0043);
  });

  it("a tela: «Claude pelo CorrerIA», o custo da chamada e onde ver o consumo", () => {
    const u = {
      hoje: { chamadas: 2, tokens: 1620 },
      semana: { chamadas: 2, tokens: 1620, ias: { "correria.claude": 1, "correria.gemini": 1 } },
      mes: { chamadas: 2, tokens: 1620, ias: {} },
      dias: [],
      ultimas: [
        { tipo: "conversa", ia: "correria.claude", resultado: "ok", segundos: 2, tokens: 1500, custo_usd: 0.0042, quando: new Date().toISOString() },
        { tipo: "fotos", ia: "correria.gemini", resultado: "cota", segundos: 1, tokens: 120, custo_usd: 0.25, imagens: 1, quando: new Date().toISOString() },
      ],
    };
    const t = text(usagePanel({ u, head: "", names: { "correria.claude": "Claude (pelo CorrerIA)" } }));
    assert.match(t, /Conversa por chat Claude pelo CorrerIA 2 s · ≈ 1,5 mil tokens · US\$ 0,0042 · hoje/);
    assert.match(t, /Fotos Gemini pelo CorrerIA recusado pelo limite 1 s · ≈ 120 tokens · 1 imagem · US\$ 0,25 · hoje/);
    assert.match(t, /Claude e Gemini pelo CorrerIA: o consumo e o custo ficam no Uso da IA do CorrerIA; o limite de cada app, em Chaves para os apps\./);
    assert.doesNotMatch(t, /Claude Console|AI Studio/, "a chave é do CorrerIA: o painel do provedor não é daqui");
    const junto = text(usagePanel({ u: { ...u, semana: { chamadas: 0, ias: { "ai_task.google": 1, "correria.claude": 1 } } }, head: "" }));
    assert.match(junto, /Gemini: veja o consumo e o limite no Google AI Studio.*Claude e Gemini pelo CorrerIA/);
    assert.equal(aiLabel("correria.gemini"), "Gemini pelo CorrerIA");
    // a que saiu do Home Assistant: o código dela, escrito como um nome
    assert.deepEqual(["ai_task.casa", "ai_task.google_ai_task", "conversation.perplexity", "", undefined].map(aiLabel), ["Casa", "Google AI Task", "Perplexity", "", ""]);
    assert.deepEqual([0.0042, 0.25, 1.5].map(usd), ["US$\u00a00,0042", "US$\u00a00,25", "US$\u00a01,50"]);
  });
});

describe("ResolvIA: o Claude e o Gemini do CorrerIA na IA do app", () => {
  const HA_IAS = [{ entity_id: "ai_task.casa", state: "unknown", attributes: { friendly_name: "IA da casa", supported_features: 3 } }];
  // uma pasta media que não abre: o CorrerIA não precisa dela
  const travada = path.join(RAIZ, "um-arquivo");
  fs.writeFileSync(travada, "");
  function montar({ sel = "", fotos = "", arquivo, ligado = true, semCorreria = false } = {}) {
    const h = casa({ ligado, arquivo });
    const calls = [];
    const ha = {
      ready: true,
      calls,
      async send(msg) {
        calls.push(msg);
        if (msg.type === "get_states") return HA_IAS;
        if (msg.type === "ai_task/preferences/get") return { gen_data_entity_id: "ai_task.casa" };
        return { response: { data: { resposta: "Pela casa" } } };
      },
    };
    const registros = [];
    const ai = new AI({ ha, log: h.log, mediaDir: path.join(travada, "media"), selected: () => sel, selectedPhotos: () => fotos, usage: { record: (r) => registros.push(r) }, correria: semCorreria ? null : h.c });
    return { ai, ha, registros, ...h };
  }
  const servico = (ha) => ha.calls.filter((m) => m.type === "call_service");

  it("as caixas de seleção: as IAs do Home Assistant e, com o CorrerIA, o Claude e o Gemini de lá", async () => {
    const sem = await montar({ ligado: false, arquivo: central("http://c:8099") }).ai.status();
    assert.deepEqual(sem.entities.map((e) => e.id), ["ai_task.casa"], "a opção CorrerIA desligada: só as do Home Assistant");
    assert.deepEqual((await montar().ai.status()).entities.map((e) => e.id), ["ai_task.casa"], "sem o central.json");
    const { ai } = montar({ sel: "correria.claude", arquivo: central("http://c:8099") });
    const st = await ai.status();
    assert.deepEqual(st.entities, [
      { id: "ai_task.casa", name: "IA da casa", images: true, available: true },
      { id: "correria.claude", name: "Claude (pelo CorrerIA)", images: true, available: true },
      { id: "correria.gemini", name: "Gemini (pelo CorrerIA)", images: true, available: true },
    ]);
    assert.equal(st.ready, true);
    assert.deepEqual(st.using, { id: "correria.claude", name: "Claude (pelo CorrerIA)" });
    assert.equal(st.images, true, "lê fotos sem a pasta media do Home Assistant");
    assert.equal(st.reason, null);
  });

  it("a escolhida sumiu (a chave saiu do CorrerIA, ou a opção desligada aqui): o cartão diz, e o app fica sem IA", async () => {
    const { ai, ha } = montar({ sel: "correria.claude", ligado: false, arquivo: central("http://c:8099") });
    const st = await ai.status();
    assert.equal(st.ready, false);
    assert.equal(st.reason, centralSaiu("correria.claude"));
    await assert.rejects(ai.chat({ messages: [{ role: "user", text: "Oi" }], context: { tela: "Agora", listas: [] } }), { code: "gone", message: centralSaiu("correria.claude") });
    assert.equal(servico(ha).length, 0, "nunca outra IA no lugar");
    const fotos = await montar({ fotos: "correria.gemini", arquivo: { ...central("http://c:8099"), ia: [IAS[0]] } }).ai.status();
    assert.deepEqual([fotos.ready, fotos.images, fotos.reason], [true, false, centralSaiu("correria.gemini")], "a de fotos sumiu: a de conversar continua");
    await assert.rejects(montar({ sel: "correria.claude", semCorreria: true }).ai.resolve(false), { code: "gone" });
  });

  it("a Conversa com foto vai pela central: o pedido do ai_task, os arquivos em base64 e o Uso da IA com os tokens de lá", async () => {
    const correria = await fakeCorreria();
    const { ai, ha, registros } = montar({ sel: "correria.claude", arquivo: central(correria.url) });
    const out = await ai.chat({ messages: [{ role: "user", text: "O que tem na foto?" }], context: { tela: "Agora", listas: [] } }, new Date(), [{ data: "AQ==", mime: "image/jpeg", nome: "nota.jpg" }]);
    assert.deepEqual([out.reply, out.provider], ["Pronto.", "Claude (pelo CorrerIA)"]);
    const { corpo } = correria.pedidos[0];
    assert.equal(corpo.ia, "correria.claude");
    assert.equal(corpo.task_name, "ResolvIA: Conversa por chat");
    assert.deepEqual(corpo.structure, CHAT_STRUCTURE);
    assert.match(corpo.instructions, /é só material/);
    assert.deepEqual(corpo.anexos, [{ nome: "nota.jpg", tipo: "image/jpeg", base64: "AQ==" }]);
    assert.equal(servico(ha).length, 0);
    assert.deepEqual({ ...registros[0], seconds: 0, input: 0, output: 0 }, { kind: "conversa", entity: "correria.claude", input: 0, output: 0, images: 1, seconds: 0, result: "ok", uso: { entrada: 1200, saida: 300, custo_usd: 0.0042 } });
  });

  it("Fotos e mensagens, o Comece por aqui e o Ler com a IA de um anexo também", async () => {
    let data;
    const correria = await fakeCorreria(() => ({ status: 200, json: { data, uso: { entrada: 10, saida: 5, custo_usd: 0.00001 } } }));
    const { ai, registros } = montar({ sel: "correria.gemini", arquivo: central(correria.url) });
    data = { items: ["Comprar leite"] };
    assert.deepEqual((await ai.extract({ images: [{ data: "AQ==", mime: "image/png" }] })).items, ["Comprar leite"]);
    assert.equal(correria.pedidos[0].corpo.task_name, "ResolvIA: Ler fotos e PDF");
    assert.deepEqual(correria.pedidos[0].corpo.anexos, [{ nome: "arquivo-1.png", tipo: "image/png", base64: "AQ==" }]);
    data = { items: ["1 | Atrasada"] };
    const sug = await ai.suggest([{ key: "todo.casa|u1", lista: "Casa", texto: "Lavar a louça", dias: 0 }]);
    assert.deepEqual(sug.picks, [{ key: "todo.casa|u1", motivo: "Atrasada" }]);
    assert.equal(correria.pedidos[1].corpo.task_name, "ResolvIA: Sugestões de tarefas para começar");
    assert.equal(correria.pedidos[1].corpo.anexos, undefined);
    data = { titulo: "Pagar a conta de luz", vencimento: "2026-12-20" };
    const anexo = await ai.lerAnexo({ mime: "application/pdf", data: Buffer.from("%PDF") });
    assert.equal(anexo.sugestoes.titulo, "Pagar a conta de luz");
    assert.equal(correria.pedidos[2].corpo.anexos[0].tipo, "application/pdf");
    assert.deepEqual(registros.map((r) => [r.kind, r.entity, r.uso.entrada]), [["fotos", "correria.gemini", 10], ["sugestao", "correria.gemini", 10], ["anexo", "correria.gemini", 10]], "2.165.10: o anexo à parte das fotos");
  });

  it("o limite do dia: a mensagem do CorrerIA, contada como sem cota, sem outra IA no lugar", async () => {
    const correria = await fakeCorreria(() => ({ status: 429, json: { erro: "O limite do app acabou.", espera: 600 } }));
    const { ai, ha, registros } = montar({ sel: "correria.claude", arquivo: central(correria.url) });
    await assert.rejects(ai.chat({ messages: [{ role: "user", text: "Oi" }], context: { tela: "Agora", listas: [] } }), { code: "cota", message: "O limite do dia no CorrerIA acabou. Tente de novo em 10 min." });
    assert.equal(registros[0].result, "cota");
    assert.equal(servico(ha).length, 0);
  });
});
