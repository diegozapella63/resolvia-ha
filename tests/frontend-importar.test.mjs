// 2.175.0 (RE-F02): Mais › Configurações › Dados › Importar: o arquivo que passa do máximo é recusado na hora, sem
// mandar centenas de MB pela rede para ouvir o não do servidor; e a tela e o servidor dizem o mesmo máximo.
import "./_lit.mjs";
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { DataMixin, MAX_IMPORT } from "../frontend/src/datapanel.js";

const Base = DataMixin(
  class {
    constructor(api) {
      this.hass = { resolvia: { data: api } };
      this.toasts = [];
      this.abertas = [];
    }
    _showToast(t) {
      this.toasts.push(t);
    }
    _openSheet(nome, form) {
      this.abertas.push([nome, form.title]);
    }
  },
);
const GRANDE = "O arquivo passa de 500 MB, o máximo para importar. Copie o .zip para a pasta share/resolvia do Home Assistant e use Ver backups.";

describe("Importar: o tamanho do arquivo", () => {
  it("maior que o máximo: diz qual é e por onde ele entra, sem abrir a confirmação", () => {
    const p = new Base({});
    p._onDataImport({ target: { files: [{ name: "casa.zip", size: MAX_IMPORT + 1 }] } });
    assert.deepEqual([p.toasts, p.abertas], [[GRANDE], []]);
    p._onDataImport({ target: { files: [{ name: "casa.zip", size: MAX_IMPORT }] } });
    assert.deepEqual([p.toasts.length, p.abertas], [1, [["confirm", "Importar arquivo?"]]]);
  });
  it("o servidor tem o mesmo máximo e a mesma frase; e o Home Assistant passa o arquivo adiante sem parar em 16 MB", () => {
    const raiz = new URL("../resolvia/", import.meta.url);
    const server = readFileSync(new URL("rootfs/app/server.js", raiz), "utf8");
    assert.match(server, /\|\| 500 \* 1024 \* 1024;/);
    assert.equal(MAX_IMPORT, 500 * 1024 * 1024);
    assert.ok(server.includes(GRANDE.replace("500 MB", "${Math.round(MAX_IMPORT / (1024 * 1024))} MB")));
    assert.match(readFileSync(new URL("config.yaml", raiz), "utf8"), /^ingress_stream: true\r?$/m);
  });
});
