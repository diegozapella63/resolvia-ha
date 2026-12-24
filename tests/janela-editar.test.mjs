// tests: ResolvIA 2.140.0, a janela de uma tarefa pelo endereço (o dono, no InventarIA: "eu poder clicar ali na tarefa e
// abrir as alterações dela"): <tela>/?novo=item&janela=1&editar=<uid ou nome>&lista=<todo.x> abre a janela Editar da
// tarefa num quadro, e o InventarIA recebe o salvo depois de gravar (ou de apagar) e o fechou sem mudança.
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { painel } from "./_painel.mjs";
import { novoPedido, JanelaMixin } from "../frontend/src/janela.js";

const TELA = "https://casa.local:8123/api/hassio_ingress/Tk3n-Ab_12345";
const src = readFileSync(new URL("../frontend/src/resolvia-panel.js", import.meta.url), "utf8").replace(/\r\n/g, "\n");

describe("2.140.0: o endereço da janela de uma tarefa", () => {
  it("editar e lista juntos; o uid ou o nome, até 255 letras", () => {
    assert.deepEqual(novoPedido(`${TELA}/?novo=item&janela=1&editar=abc-123&lista=todo.casa`), {
      tipo: "item",
      janela: true,
      editar: "abc-123",
      lista: "todo.casa",
    });
    const nome = encodeURIComponent("Trocar o filtro da geladeira");
    assert.equal(novoPedido(`${TELA}/?novo=item&janela=1&editar=${nome}&lista=todo.casa`).editar, "Trocar o filtro da geladeira");
    assert.equal(novoPedido(`${TELA}/?novo=item&janela=1&editar=${"x".repeat(300)}&lista=todo.casa`).editar.length, 255);
  });
  it("sem a lista, com uma lista que não é todo.*, ou sem o editar: a janela de sempre", () => {
    for (const q of ["editar=abc", "editar=abc&lista=calendar.casa", "editar=abc&lista=todo.Casa%20X", "editar=%20&lista=todo.casa"]) {
      const p = novoPedido(`${TELA}/?novo=item&janela=1&${q}`);
      assert.equal(p.editar, undefined, q);
      assert.equal(p.lista, undefined, q);
    }
  });
  it("o _janelaLer guarda a tarefa e a lista", () => {
    const App = JanelaMixin(class {});
    const app = new App();
    const win = { location: new URL(`${TELA}/?novo=item&janela=1&editar=abc&lista=todo.casa`), history: {}, addEventListener() {} };
    app._janelaLer(win);
    assert.deepEqual([app._janela.editar, app._janela.lista], ["abc", "todo.casa"]);
    app._janelaLer({ ...win, location: new URL(`${TELA}/?novo=item&janela=1`) });
    assert.deepEqual([app._janela.editar, app._janela.lista], ["", ""]);
  });
});

describe("2.140.0: a tarefa da janela", () => {
  const m = /_tarefaDaJanela\(l, chave\) \{([\s\S]*?)\n  \}/.exec(src);
  assert.ok(m, "o _tarefaDaJanela");
  const achar = new Function("l", "chave", m[1]);
  const l = {
    items: [
      { uid: "u1", summary: "Lavar", status: "completed" },
      { uid: "u2", summary: "Lavar", status: "needs_action" },
      { uid: "u3", summary: "Secar", status: "needs_action" },
    ],
  };
  it("pelo uid, pelo nome (só as abertas) ou nada", () => {
    assert.equal(achar(l, "u3").uid, "u3");
    assert.equal(achar(l, "Lavar").uid, "u2");
    assert.equal(achar(l, "u1"), null, "a resolvida não abre");
    assert.equal(achar(l, "Passar"), null);
    assert.equal(achar(null, "u3"), null);
    assert.equal(achar({}, "u3"), null);
  });
  it("o _novoAbre abre a janela Editar dela; o _novoPronto espera os itens da lista", () => {
    assert.match(src, /if \(this\._janela && this\._janela\.editar\) \{\s*const l = this\._list\(this\._janela\.lista\);\s*const it = this\._tarefaDaJanela\(l, this\._janela\.editar\);\s*if \(it && has\(l\.features, F\.UPDATE\)\) this\._openEdit\(l, it\);\s*return;/);
    assert.match(src, /this\._janela\.editar && this\.hass && !\(this\._list\(this\._janela\.lista\) \|\| \{\}\)\.items; i\+\+\)/);
  });
  it("sem a tarefa, a janela vazia diz o porquê", () => {
    assert.match(src, /const editar = !!this\._janela\.editar;/);
    assert.match(src, /editar \? "Essa tarefa não está mais aberta nessa lista\."/);
  });
  // 2.175.0: a janela não fecha antes de gravar; o que não foi fica nela, com o motivo (salvar.js)
  it("salvar e apagar: o salvo depois de gravar; sem dar certo, a janela com o que foi escrito", async () => {
    const abre = (ok) => {
      const t = painel();
      t.hass = {
        states: { "todo.casa": { state: "1", attributes: { friendly_name: "Casa", supported_features: 127 } } },
        entities: {},
        devices: {},
        resolvia: {},
        callWS: async () => ({ lists: {}, app: {} }),
        callService: async (_, s) => {
          t.janela.push(`${s}${t._sheet ? " com a janela aberta" : ""}`);
          if (!ok) throw new Error("Não foi desta vez");
        },
      };
      t._setItems("todo.casa", [{ uid: "u1", summary: "Trocar a lâmpada", status: "needs_action" }]);
      t.edita("todo.casa", "Trocar a lâmpada");
      return t;
    };
    let t = abre(true);
    t._setForm({ summary: "Trocar a lâmpada da sala" });
    await t._saveItem();
    assert.deepEqual([t.janela, t._sheet], [["salvando", "update_item com a janela aberta", "salvo: Trocar a lâmpada da sala"], null]);
    t = abre(false);
    t._setForm({ summary: "Trocar a lâmpada da sala" });
    await t._saveItem();
    assert.deepEqual([t.janela.at(-1), t._sheet, t._form.summary, t.aviso], ["não foi", "item", "Trocar a lâmpada da sala", "Não foi desta vez"]);
    t = abre(true);
    await t._deleteItem();
    assert.deepEqual(t.janela, ["salvando", "remove_item", "salvo: Trocar a lâmpada"], "o salvando antes de fechar");
    t = abre(false);
    let volta = null;
    t._janelaSalvou = (ok, nome, deNovo) => ((volta = deNovo), false);
    await t._deleteItem();
    assert.equal(t._sheet, null);
    volta(); // a janela aberta por outro app abre de novo o Editar
    assert.deepEqual([t._sheet, t._form.summary], ["item", "Trocar a lâmpada"]);
  });
});
