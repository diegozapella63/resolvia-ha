// 2.176.0: o servidor aberto com o arquivo dos dados que não abre (nenhuma versão boa). As listas vêm do Home Assistant e os
// nomes, os prazos e o que fica de fora são do app: o Relatório e o PDF mostravam os números de outra casa como se fossem
// verdade. Agora dizem o que houve, o retrato do dia dos Gráficos não é gravado com esses números, e importar traz tudo.
import { describe, it, before, after } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { Stack, waitFor } from "./_harness.mjs";
import { NAO_ABRIU } from "../../resolvia/rootfs/app/lib/dados-aviso.js";

const CASA = "todo.casa";
const RUIM = '{"cortado": [1, 2';

describe("os dados não abriram", () => {
  let stack;
  let c;
  const pega = (url) => fetch(`${stack.appUrl}${url}`);
  const deHoje = async () => {
    const t = await c.call("resolvia/historico/get", { ids: [CASA] });
    return t.hojeTem;
  };

  before(async () => {
    stack = new Stack();
    fs.writeFileSync(path.join(stack.dirs.data, "resolvia.json"), RUIM);
    await stack.start();
    c = await stack.client({ "x-remote-user-id": "u-ana" });
  });
  after(() => stack && stack.stop());

  it("o Relatório e o PDF dizem o que houve, sem número nenhum", async () => {
    for (const url of ["/relatorio", "/relatorio?parte=1", "/relatorio.pdf", `/relatorio.pdf?lista=${CASA}`]) {
      const r = await pega(url);
      assert.deepEqual([r.status, r.headers.get("content-type"), await r.text()], [502, "text/plain; charset=utf-8", NAO_ABRIU], url);
    }
    assert.equal(NAO_ABRIU, "Os dados não abriram. Restaure um backup ou importe um arquivo.");
  });

  it("o dia de hoje não entra nos Gráficos com os números de uma casa sem os prazos dela", async () => {
    assert.equal(await deHoje(), null);
    assert.equal(fs.readFileSync(path.join(stack.dirs.data, "resolvia.json"), "utf8"), RUIM, "e nada é gravado por cima");
  });

  it("importar traz os dados: o Relatório, o PDF e o dia de hoje voltam", async () => {
    const boa = { app_name: "ResolvIA", prefs: { app: {}, lists: { [CASA]: { name: "Minha Casa" } } }, rules: {}, lists: [] };
    const r = await fetch(`${stack.appUrl}/api/import`, { method: "POST", body: JSON.stringify(boa), headers: { "x-file-name": "casa.json", "x-remote-user-id": "u-ana" } });
    assert.equal(r.status, 200, await r.text());
    assert.match(await (await pega("/relatorio")).text(), /Minha Casa/);
    const pdf = await pega("/relatorio.pdf");
    assert.deepEqual([pdf.status, pdf.headers.get("content-type")], [200, "application/pdf"]);
    const hoje = await waitFor(deHoje, { what: "o retrato de hoje" });
    assert.ok(hoje.p > 0, JSON.stringify(hoje));
  });
});
