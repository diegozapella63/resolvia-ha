// 2.160.0 (o dono, na revisão das configurações de todos os apps: «Revisar se as configurações de cada app ativam e
// desativam tudo relacionado a ela em todos os apps»; depois, «Sim, todos»): what is off calls nothing outside and
// says so to the CorrerIA. The holidays of the BrasilAPI only with Controlar prazos and a repetition in Somente dias
// úteis; Falar with Usar IA off is refused before anything goes out; the correria.json carries the recursos.
import { describe, it, before, after } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { Stack, waitFor, items } from "./_harness.mjs";
import { httpServer } from "../_helpers.mjs";

let stack;
let c;
let brasilapi;
const ano = new Date().getFullYear();

before(async () => {
  brasilapi = await httpServer((req, res) => res.writeHead(200, { "content-type": "application/json" }).end(JSON.stringify([{ date: `${ano}-12-25`, name: "Natal", type: "national" }])));
  stack = new Stack({ appEnv: { BRASILAPI_URL: `${brasilapi.url}/api`, RESOLVIA_FERIADOS_MS: "150" } });
  await stack.start();
  c = await stack.client();
});
after(async () => {
  if (stack) await stack.stop();
  if (brasilapi) await brasilapi.close();
});

const set = (prefs) => c.call("resolvia/prefs/set_app", { prefs });
const pause = (ms) => new Promise((r) => setTimeout(r, ms));

describe("the holidays of the BrasilAPI (2.160.0)", () => {
  it("no repetition in Somente dias úteis: no request (the app counts them itself)", async () => {
    await pause(700);
    assert.equal(brasilapi.requests.length, 0);
  });

  it("Controlar prazos off: a repetition in dias úteis asks nothing either", async () => {
    await set({ due_off: true });
    const pano = (await items(c, "todo.casa")).find((i) => i.summary === "Passar pano na casa");
    await c.call("resolvia/recurring/set", { entity_id: "todo.casa", uid: pano.uid, summary: pano.summary, days: 7, uteis: true });
    await pause(500);
    assert.equal(brasilapi.requests.length, 0);
  });

  it("Controlar prazos back on, with that repetition: the holidays come", async () => {
    await set({ due_off: null });
    await waitFor(() => brasilapi.requests.length > 0, { what: "the BrasilAPI request" });
    assert.match(brasilapi.requests[0].url, new RegExp(`^/api/feriados/v1/${ano}$`));
  });
});

describe("Falar with Usar IA off (2.160.0)", () => {
  it("409 ai_off, and nothing goes to the speech-to-text", async () => {
    await set({ ai_off: true });
    const res = await fetch(`${stack.appUrl}/api/voice`, { method: "POST", body: Buffer.alloc(32000) });
    assert.equal(res.status, 409);
    assert.deepEqual(await res.json(), { error: "A IA está desligada. Ligue em Mais › Configurações › Integrações › Usar IA.", code: "ai_off" });
    assert.equal(stack.fake.count(/stt|speech/i), 0);
    await set({ ai_off: null });
  });
});

describe("the recursos in correria.json (2.160.0)", () => {
  const file = () => path.join(stack.dirs.share, "resolvia", "correria.json");
  const recursos = () => JSON.parse(fs.readFileSync(file(), "utf8")).recursos;
  it("what is on, written again when a switch changes", async () => {
    await set({ correria_on: true });
    assert.deepEqual(recursos(), { prazos: true, pontos: false, responsaveis: false, ia: true, anexos: true });
    await set({ points_on: true, owners_on: true });
    assert.deepEqual(recursos(), { prazos: true, pontos: true, responsaveis: true, ia: true, anexos: true });
    await set({ due_off: true, ai_off: true });
    assert.deepEqual(recursos(), { prazos: false, pontos: true, responsaveis: true, ia: false, anexos: true });
    await set({ correria_on: null });
    assert.equal(fs.existsSync(file()), false, "off: no file");
  });
});
