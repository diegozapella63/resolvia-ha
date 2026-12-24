// frontend/src/photos.js, as fotos na tarefa: os botões Tirar foto e Escolher fotos do campo (e da linha do Novo item),
// as que estão sendo enviadas, o servidor que responde sem as fotos ou recusa sem motivo, o seletor sem nada escolhido e
// a câmera sem fotos (fora o frontend-photos.test.mjs).
import "./_lit.mjs";
import { describe, it, beforeEach, afterEach } from "node:test";
import assert from "node:assert/strict";
import { text, click, render, fakeHass, hostOf } from "./_lit.mjs";
import { PhotosMixin, MAX_PHOTOS } from "../frontend/src/photos.js";

const A = "0123456789abcdef.jpg";
const Panel = hostOf(PhotosMixin);
const painel = (answers = {}) => {
  const p = new Panel(fakeHass(answers));
  p._photos = {};
  p.hass.resolvia = { photoUrl: (f) => `api/photo/${f}` };
  p._form = {};
  return p;
};

describe("fotos: os botões do campo", () => {
  it("Tirar foto abre a câmera do app; sem ela, o seletor com a câmera; Escolher arquivo, o seletor (no campo e na linha do Novo item)", () => {
    for (const inline of [false, true]) {
      const p = painel();
      const feito = [];
      p._camOk = () => true;
      p._openCamera = (o) => feito.push(["camera", o]);
      p._taskPhotoInput = (cam) => feito.push(["seletor", !!cam]);
      const v = p._renderPhotosField({ photos: [] }, { inline });
      click(v, "Tirar foto");
      click(v, "Escolher arquivo");
      p._camOk = () => false;
      click(v, "Tirar foto");
      assert.deepEqual(feito, [["camera", { fotos: true }], ["seletor", false], ["seletor", true]], inline ? "na linha" : "no campo");
    }
  });

  it("as que estão sendo enviadas aparecem girando e contam no limite de 6", () => {
    const p = painel();
    const v = p._renderPhotosField({ photos: [A], photosBusy: 5 });
    assert.equal((render(v).html.match(/aria-label="Enviando"/g) || []).length, 5);
    assert.match(render(v).html, /class="pick" disabled/, "cheio: os botões param");
    assert.match(text(p._renderPhotosField({ photos: [A] }, { inline: true })), /^Anexar na tarefa \(1\) Tirar foto Escolher arquivo/);
    assert.match(text(p._renderPhotosField({ photos: [] }, { inline: true })), /^Anexar na tarefa Tirar foto/);
  });

  it("a tarefa com um anexo diz 1 anexo", () => {
    const p = painel();
    p._photos = { "todo.casa": { "regar as plantas": [A] } };
    assert.match(render(p._renderPhotoTag("todo.casa", { summary: "Regar as plantas" })).html, /title="1 anexo"/);
  });
});

describe("fotos: o servidor", () => {
  it("responde sem as fotos: nenhuma; fora do app, nada é pedido", async () => {
    const p = painel({ "resolvia/photos/get": {}, "resolvia/photos/set": {} });
    p._photos = undefined;
    await p._loadPhotos();
    assert.deepEqual(p._photos, {});
    await p._setTaskPhotos("todo.casa", "Regar", [A]);
    assert.deepEqual(p._photos, {});
    const fora = painel();
    fora.hass.resolvia = undefined;
    await fora._setTaskPhotos("todo.casa", "Regar", [A]);
    assert.deepEqual(fora.hass.calls, []);
  });

  it("a leitura que falha sem nada lido antes: nenhuma; a gravação recusada sem motivo: o aviso de sempre", async () => {
    const p = painel({ "resolvia/photos/get": new Error("caiu"), "resolvia/photos/set": new Error("") });
    p._photos = undefined;
    await p._loadPhotos();
    assert.deepEqual(p._photos, {});
    await p._setTaskPhotos("todo.casa", "Regar", [A]);
    assert.deepEqual(p.toasts, ["Não consegui guardar os anexos"]);
  });
});

describe("fotos: escolher e mandar", () => {
  const velho = {};
  beforeEach(() => Object.assign(velho, { Image: globalThis.Image, document: globalThis.document, create: URL.createObjectURL, revoke: URL.revokeObjectURL, fetch: globalThis.fetch }));
  afterEach(() => {
    globalThis.Image = velho.Image;
    globalThis.document = velho.document;
    URL.createObjectURL = velho.create;
    URL.revokeObjectURL = velho.revoke;
    globalThis.fetch = velho.fetch;
  });
  const fotoQueAbre = () => {
    globalThis.Image = class {
      set src(v) {
        this.naturalWidth = 800;
        this.naturalHeight = 600;
        queueMicrotask(() => this.onload());
      }
    };
    globalThis.document = { createElement: () => ({ getContext: () => ({ fillRect() {}, drawImage() {} }), toBlob: (cb) => cb({ type: "image/jpeg" }) }) };
    URL.createObjectURL = () => "blob:x";
    URL.revokeObjectURL = () => {};
  };

  it("o seletor sem nada escolhido: o campo volta vazio e nada é mandado", async () => {
    const p = painel();
    const input = { files: undefined, value: "C:\\fakepath\\foto.jpg" };
    await p._addPhotos({ target: input });
    assert.equal(input.value, "");
    assert.equal(p._form.photosBusy, undefined);
  });

  it("uma foto sem o tipo conta como foto; a que falha sem motivo diz que não guardou", async () => {
    fotoQueAbre();
    const p = painel();
    p.hass.resolvia.uploadPhoto = async () => {
      throw new Error("");
    };
    await p._addPhotoFiles([{ name: "foto" }]);
    assert.deepEqual(p.toasts, ["Não consegui guardar o arquivo"]);
    assert.equal(p._form.photosBusy, 0, "terminou de enviar");
  });

  // 2.175.0: a foto ia para o outro item aberto no meio do envio
  it("a janela trocada no meio do envio: a foto não vai para o outro item, e a conta dele não muda", async () => {
    fotoQueAbre();
    const p = painel();
    p.hass.resolvia.uploadPhoto = async () => {
      p._form = { photos: [] }; // outra janela aberta enquanto mandava
      return A;
    };
    await p._addPhotoFiles([{ type: "image/jpeg" }]);
    assert.deepEqual([p._form.photos, p._form.photosBusy], [[], undefined]);
  });

  it("2.175.0: com outra janela por cima (Ler mensagem ou foto), a foto vai para o item que ficou embaixo", async () => {
    fotoQueAbre();
    const p = painel();
    p.hass.resolvia.uploadPhoto = async () => {
      p._parentSheet = { sheet: "item", form: p._form };
      p._form = { step: "pick", photos: ["outra"] };
      return A;
    };
    await p._addPhotoFiles([{ type: "image/jpeg" }]);
    assert.deepEqual([p._form.photos, p._parentSheet.form.photos, p._parentSheet.form.photosBusy], [["outra"], [A], 0]);
  });

  it("a câmera sem fotos não manda nada; a foto da câmera sem endereço é ignorada", async () => {
    const p = painel();
    await p._addTaskShots(undefined);
    globalThis.fetch = async () => {
      throw new Error("sumiu");
    };
    const revogadas = [];
    URL.revokeObjectURL = (u) => revogadas.push(u);
    await p._addTaskShots([{}]);
    assert.deepEqual([revogadas, p._form.photosBusy], [[], undefined]);
  });

  it("o seletor feito na hora: sem nada escolhido, sai da página e nada é mandado", () => {
    const feitos = [];
    globalThis.document = {
      createElement: () => {
        const el = { style: {}, on: {}, attrs: {}, files: null, removed: 0, addEventListener(t, fn) { this.on[t] = fn; }, setAttribute(k, v) { this.attrs[k] = v; }, click() {}, remove() { this.removed++; } };
        feitos.push(el);
        return el;
      },
      body: { appendChild() {} },
    };
    const p = painel();
    let mandadas = null;
    p._addPhotoFiles = (l) => (mandadas = l);
    p._taskPhotoInput();
    assert.equal(feitos[0].multiple, true, "fora do app do Android, várias de uma vez");
    feitos[0].on.change();
    assert.deepEqual([feitos[0].removed, mandadas], [1, []]);
    assert.equal(MAX_PHOTOS, 6);
  });
});
