// 2.163.0 A central do CorrerIA no servidor: com a opção CorrerIA ligada e o share/correria/central.json, o Claude e o
// Gemini do CorrerIA entram na caixa de seleção da IA, a Conversa vai por lá (com a chave do correria.json daqui) e o
// Uso da IA conta «Claude pelo CorrerIA», contra um CorrerIA de mentira (um servidor HTTP local, sem rede).
import { describe, it, before, after } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import http from "node:http";
import { Stack } from "./_harness.mjs";

let stack;
let c;
let correria;
const pedidos = [];
const context = { tela: "Agora", listas: [] };

before(async () => {
  correria = http.createServer((req, res) => {
    const partes = [];
    req.on("data", (p) => partes.push(p));
    req.on("end", () => {
      pedidos.push({ url: req.url, headers: req.headers, corpo: JSON.parse(Buffer.concat(partes).toString("utf8")) });
      res.writeHead(200, { "content-type": "application/json" });
      if (req.url === "/api/central/transcrever") return res.end(JSON.stringify({ texto: "Regar as plantas", uso: { entrada: 40, saida: 4, custo_usd: 0.0001 } }));
      res.end(JSON.stringify({ data: { resposta: "Oi, pelo CorrerIA.", acoes: [] }, ia: "correria.claude", modelo: "claude-de-mentira", uso: { entrada: 900, saida: 100, custo_usd: 0.003 } }));
    });
  });
  await new Promise((r) => correria.listen(0, "127.0.0.1", r));
  stack = new Stack();
  const url = `http://127.0.0.1:${correria.address().port}`;
  stack.writeShare("correria/central.json", { versao: 1, url, ip_url: null, gerar: { rota: "/api/central/gerar" }, transcrever: { id: "correria.gemini", nome: "Gemini (pelo CorrerIA)", rota: "/api/central/transcrever" }, ia: [{ id: "correria.claude", nome: "Claude (pelo CorrerIA)", modelo: "claude-de-mentira" }], gravado_em: "2026-12-14T08:00:00-03:00" });
  await stack.start();
  c = await stack.client();
});
after(async () => {
  if (stack) await stack.stop();
  if (correria) await new Promise((r) => (correria.closeAllConnections(), correria.close(() => r())));
});

describe("Central do CorrerIA no servidor", () => {
  it("a opção CorrerIA desligada: só as IAs do Home Assistant na caixa", async () => {
    const st = await c.call("resolvia/ai/status");
    assert.ok(st.entities.length > 0);
    assert.ok(st.entities.every((e) => e.id.startsWith("ai_task.")));
  });

  it("ligada: o Claude do CorrerIA na caixa; escolhido, a Conversa vai por lá e o Uso da IA conta", async () => {
    await c.call("resolvia/prefs/set_app", { prefs: { correria_on: true, ai_entity: "correria.claude" } });
    assert.equal((await c.call("resolvia/prefs/get")).app.ai_entity, "correria.claude", "guardada");
    const st = await c.call("resolvia/ai/status");
    assert.deepEqual(st.entities.at(-1), { id: "correria.claude", name: "Claude (pelo CorrerIA)", images: true, available: true });
    assert.deepEqual(st.using, { id: "correria.claude", name: "Claude (pelo CorrerIA)" });
    const out = await c.call("resolvia/ai/chat", { messages: [{ role: "user", text: "Oi" }], context });
    assert.equal(out.reply, "Oi, pelo CorrerIA.");
    const chave = JSON.parse(fs.readFileSync(path.join(stack.dirs.share, "resolvia", "correria.json"), "utf8")).chave;
    assert.equal(pedidos.length, 1);
    assert.equal(pedidos[0].url, "/api/central/gerar");
    assert.equal(pedidos[0].headers.authorization, `Bearer ${chave}`);
    assert.equal(pedidos[0].headers["x-app"], "resolvia");
    assert.equal(pedidos[0].corpo.task_name, "ResolvIA: Conversa por chat");
    const uso = await c.call("resolvia/ai/usage");
    assert.deepEqual([uso.ultimas[0].ia, uso.ultimas[0].tokens, uso.ultimas[0].custo_usd], ["correria.claude", 1000, 0.003]);
  });

  it("o Falar com o Gemini do CorrerIA: a escolha fica guardada, o áudio vai por lá e entra no Uso da IA", async () => {
    await c.call("resolvia/prefs/set_app", { prefs: { voice_engine: "correria.gemini" } });
    const st = await c.call("resolvia/voice/status", { fresh: true });
    assert.deepEqual([st.ready, st.selected, st.name, st.missing], [true, "correria.gemini", "Gemini (pelo CorrerIA)", false]);
    const pcm = Buffer.alloc(32000, 3);
    const r = await fetch(`${stack.appUrl}/api/voice`, { method: "POST", body: pcm });
    assert.deepEqual([r.status, (await r.json()).text], [200, "Regar as plantas"]);
    const p = pedidos.pop();
    assert.deepEqual([p.url, p.headers["x-app"], p.corpo.audio], ["/api/central/transcrever", "resolvia", pcm.toString("base64")]);
    const uso = await c.call("resolvia/ai/usage");
    assert.deepEqual([uso.ultimas[0].tipo, uso.ultimas[0].ia, uso.ultimas[0].tokens, uso.ultimas[0].custo_usd], ["voz", "correria.gemini", 44, 0.0001]);
    await c.call("resolvia/prefs/set_app", { prefs: { voice_engine: null } });
  });

  it("desligada de novo: a escolhida sai e o cartão diz, sem outra IA no lugar", async () => {
    await c.call("resolvia/prefs/set_app", { prefs: { correria_on: null } });
    const st = await c.call("resolvia/ai/status");
    assert.equal(st.ready, false);
    assert.match(st.reason, /^O Claude pelo CorrerIA não está mais disponível/);
    await assert.rejects(c.call("resolvia/ai/chat", { messages: [{ role: "user", text: "Oi" }], context }), /Claude pelo CorrerIA não está mais disponível/);
    assert.equal(pedidos.length, 1);
  });
});
