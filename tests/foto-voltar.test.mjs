// 2.175.0 (RE-T03): a foto aberta em tamanho grande não contava para o Voltar do celular nem para o Esc: o Voltar fechava a
// janela de trás e a foto ficava na frente. Agora ela tem a entrada dela no histórico: o Voltar, o Esc e o Fechar fecham só a
// foto, e o foco vai para o Fechar e volta para a miniatura. E o «Anexo apagado» só quando foi apagado.
import "./_lit.mjs";
import { describe, it, beforeEach, afterEach } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fire, click, controls, render, text, fakeHass, hostOf } from "./_lit.mjs";
import { PhotosMixin } from "../frontend/src/photos.js";

const A = "0123456789abcdef.jpg";
const B = "fedcba9876543210.jpg";
const Panel = hostOf(PhotosMixin);

/** A tela com a janela Editar aberta e um histórico como o do navegador (o back tira a entrada e a tela ouve o popstate). */
function tela(answers = {}) {
  const p = new Panel(fakeHass(answers));
  p.hass.resolvia = { photoUrl: (f) => `api/photo/${f}` };
  p._sheet = "item";
  p._form = { photos: [A, B], photosOrig: [A, B], photosAt: { list: "todo.casa", summary: "Trocar o chuveiro" } };
  p.foco = [];
  const alvo = (nome) => ({ isConnected: true, focus: () => p.foco.push(nome) });
  p.updateComplete = Promise.resolve();
  p.renderRoot = { querySelector: (s) => (s === ".photo-view .photo-close" ? alvo("Fechar") : null) };
  p.passou = 0; // o que o resto do _onPopState ouviu
  const pilha = [{}, { rvSheet: true }];
  globalThis.history = {
    get state() {
      return pilha.at(-1);
    },
    pushState: (s) => pilha.push(s),
    back() {
      pilha.pop();
      if (!p._fotoPop()) p.passou++;
    },
  };
  p.pilha = pilha;
  p.abre = async () => {
    click(p._renderPhotosField(p._form), "Abrir a foto 1", { currentTarget: alvo("miniatura") });
    await 0;
    await 0;
  };
  return p;
}
const passo = () => new Promise((r) => setImmediate(r));

describe("2.175.0: a foto grande e o Voltar (RE-T03)", () => {
  let antes;
  beforeEach(() => (antes = globalThis.history));
  afterEach(() => (antes === undefined ? delete globalThis.history : (globalThis.history = antes)));

  it("o Voltar do celular fecha só a foto: a janela de baixo fica, com o histórico dela", async () => {
    const p = tela();
    await p.abre();
    assert.deepEqual([p._photoView, p.pilha.at(-1)], [A, { rvSheet: true, rvFoto: true }]);
    assert.deepEqual(p.foco, ["Fechar"]);
    history.back();
    await passo();
    assert.deepEqual([p._photoView, p._sheet, p.passou, p.pilha.at(-1)], [null, "item", 0, { rvSheet: true }]);
    assert.deepEqual(p.foco, ["Fechar", "miniatura"]);
    // o Voltar seguinte é o da janela
    history.back();
    assert.equal(p.passou, 1);
  });

  it("o Fechar e o Esc também tiram a entrada, e a janela não ouve nada; outra tecla não fecha", async () => {
    for (const fecha of [(p) => click(p._renderPhotoView(), "Fechar"), (p) => fire(p._renderPhotoView(), "Foto", "keydown", { key: "Escape" })]) {
      const p = tela();
      await p.abre();
      fire(p._renderPhotoView(), "Foto", "keydown", { key: "Tab" });
      assert.equal(p._photoView, A);
      fecha(p);
      await passo();
      assert.deepEqual([p._photoView, p._sheet, p.passou, p.pilha.length], [null, "item", 0, 2]);
      assert.equal(p.foco.at(-1), "miniatura");
    }
  });

  it("a miniatura que saiu da tela não recebe o foco; sem o histórico, o Fechar basta", async () => {
    const p = tela();
    globalThis.history = {
      get state() {
        throw new Error("sem histórico");
      },
      pushState() {
        throw new Error("sem histórico");
      },
    };
    p._abrirFoto(A);
    assert.equal(p._photoView, A);
    p._fecharFoto();
    p._fecharFoto(); // já fechada: nada
    await passo();
    assert.deepEqual([p._photoView, p.foco], [null, ["Fechar"]], "sem miniatura, o foco não vai a lugar nenhum");
    const q = tela();
    q._fotoDe = null;
    delete q.updateComplete;
    q._abrirFoto(A);
    q._fecharFoto();
    assert.equal(q._photoView, null);
  });

  it("o painel pergunta à foto primeiro, e o teclado do computador fica dentro dela", () => {
    const src = readFileSync(new URL("../frontend/src/resolvia-panel.js", import.meta.url), "utf8");
    assert.match(src, /_onPopState\(\) \{\r?\n\s+if \(this\._fotoPop\(\)\) return;/);
    assert.match(src, /tecladoComputador\([^;]*\.photo-view/);
    const v = tela();
    v._photoView = A;
    assert.match(controls(v._renderPhotoView())[0].attrs, /role="dialog" aria-modal="true" aria-label="Foto" tabindex="-1"/);
  });
});

describe("2.177.0 (RE-T38): a foto grande que não vem", () => {
  const antes = globalThis.fetch;
  afterEach(() => (globalThis.fetch = antes));
  /** A foto aberta, e o que aparece no lugar dela depois do erro da imagem (r: a resposta do servidor ou o erro da rede). */
  const aberta = async (r) => {
    const pedidos = [];
    globalThis.fetch = async (url, o) => {
      pedidos.push([url, o.method]);
      if (r instanceof Error) throw r;
      return r;
    };
    const p = tela();
    await p.abre();
    assert.match(render(p._renderPhotoView()).html, /<img src="api\/photo\/0123456789abcdef\.jpg"/);
    controls(p._renderPhotoView()).find((c) => c.tag === "img").on.error();
    await passo();
    assert.deepEqual(pedidos, [[`api/photo/${A}`, "HEAD"]]);
    return p;
  };

  it("apagada do servidor: diz que não está mais guardada, no lugar do ícone quebrado", async () => {
    const p = await aberta({ status: 404 });
    const v = p._renderPhotoView();
    assert.equal(text(v), "Esta foto não está mais guardada.");
    assert.doesNotMatch(render(v).html, /<img/);
    // a outra foto abre do começo
    click(v, "Fechar");
    await passo();
    p._abrirFoto(B);
    assert.match(render(p._renderPhotoView()).html, /<img src="api\/photo\/fedcba9876543210\.jpg"/);
  });

  it("sem a rede ou com o servidor fora: a frase de cada caso, e não a de apagada", async () => {
    assert.equal(text((await aberta(new TypeError("Failed to fetch")))._renderPhotoView()), "Sem conexão com o Home Assistant. Tente de novo.");
    assert.equal(text((await aberta({ status: 502 }))._renderPhotoView()), "Não consegui abrir a foto. Tente de novo.");
  });

  it("a resposta de uma foto que a pessoa já fechou não aparece na outra", async () => {
    let solta;
    globalThis.fetch = () => new Promise((ok) => (solta = ok));
    const p = tela();
    await p.abre();
    const espera = p._fotoNaoAbriu(A);
    p._photoView = B;
    solta({ status: 404 });
    await espera;
    assert.equal(p._fotoNao, "");
  });
});

describe("2.175.0: o Anexo apagado só quando foi", () => {
  it("sem dar certo, o anexo volta para a janela, com o motivo; com outra janela aberta, ela não muda", async () => {
    const p = tela({ "resolvia/photos/set": new Error("O disco está cheio.") });
    await p._apagarAnexo(A);
    assert.deepEqual([p._form.photos, p._form.photosOrig, p.toasts], [[A, B], [A, B], ["Não consegui guardar os anexos. O disco está cheio."]]);
    const q = tela({ "resolvia/photos/set": () => ((q._form = { photos: ["outra"] }), Promise.reject(new Error("O disco está cheio."))) });
    await q._apagarAnexo(A);
    assert.deepEqual([q._form.photos, q.toasts], [["outra"], ["Não consegui guardar os anexos. O disco está cheio."]]);
    const r = tela({ "resolvia/photos/set": { photos: {} } });
    await r._apagarAnexo(A);
    assert.deepEqual([r._form.photos, r._form.photosOrig, r.toasts], [[B], [B], ["Anexo apagado"]]);
  });
});
