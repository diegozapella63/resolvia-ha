// lib/correria.js, a ligação com o CorrerIA: o app sem as opções passadas (desligado, o nome desta máquina e o
// endereço dela na rede dos apps) e a chave num disco que não guarda as permissões (fora o correria.test.mjs).
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { Correria, keyIn, ipOf, addressOf } from "../resolvia/rootfs/app/lib/correria.js";
import { tmpDir, fakeLog } from "./_helpers.mjs";

const SOBRE = { app: "resolvia", nome: "ResolvIA", assunto: "listas de tarefas" };

describe("CorrerIA: os casos de borda", () => {
  it("sem as opções: desligado, sem arquivo, e o endereço é o desta máquina", () => {
    const dir = tmpDir();
    const c = new Correria({ about: SOBRE, dir: path.join(dir, "share", "resolvia"), dataDir: path.join(dir, "data"), port: 8099, version: "1.0.0", log: fakeLog() });
    assert.deepEqual(c.state(), { on: false, ultimo: null });
    assert.equal(c.publish(), false);
    assert.equal(fs.existsSync(c.file), false);
    assert.equal(c.authorized({ authorization: `Bearer ${c.chave()}` }), false, "desligado, nenhuma chave vale");
    const ip = ipOf();
    assert.deepEqual(c.address(), { url: `http://${os.hostname()}:8099`, ip_url: ip ? `http://${ip}:8099` : null });
    assert.deepEqual(addressOf(8099), c.address(), "o mesmo jeito para o integracao.json");
    const uso = c.used("  Claude  ", "resolvia_resumo");
    assert.deepEqual([uso.cliente, uso.nome], ["Claude", "resolvia_resumo"]);
    assert.deepEqual(c.state().ultimo, uso, "o último uso aparece no cartão");
  });

  it("a chave num disco que não guarda as permissões: a mesma chave, sem erro", () => {
    const file = path.join(tmpDir(), "correria.key");
    const chmod = fs.chmodSync;
    fs.chmodSync = (f, m) => {
      if (f === file) throw Object.assign(new Error("operação não permitida"), { code: "EPERM" });
      return chmod(f, m);
    };
    try {
      const k = keyIn(file);
      assert.ok(k.length >= 32);
      assert.equal(keyIn(file), k, "lida de novo, a mesma");
    } finally {
      fs.chmodSync = chmod;
    }
  });
});
