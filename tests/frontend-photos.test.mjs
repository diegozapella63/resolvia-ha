// frontend/src/photos.js (2.81.0): the photos of a task: read, shown, added, taken out, saved.
import "./_lit.mjs";
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { text, click, labels, fakeHass, hostOf, controls } from "./_lit.mjs";
import { PhotosMixin, MAX_PHOTOS } from "../frontend/src/photos.js";

const A = "0123456789abcdef.jpg";
const B = "fedcba9876543210.jpg";
const Panel = hostOf(PhotosMixin);
const panel = (photos = { "todo.casa": { "trocar o chuveiro": [A, B] } }, answers = {}) => {
  const p = new Panel(fakeHass(answers));
  p._photos = photos;
  p.hass.resolvia = { photoUrl: (f) => `api/photo/${f}` };
  p._form = {};
  return p;
};

describe("photos: reading them", () => {
  it("by the folded name of the task; only files of the app", () => {
    const p = panel({ "todo.casa": { "trocar o chuveiro": [A, "../x", B, 3] } });
    assert.deepEqual(p._photosOf("todo.casa", "Trocar o  Chuveiro"), [A, B]);
    assert.deepEqual(p._photosOf("todo.casa", "Lavar"), []);
    assert.deepEqual(panel(null)._photosOf("todo.casa", "x"), []);
    assert.equal(p._photoUrl(A), `api/photo/${A}`);
    assert.equal(p._photoUrl("blob:abc"), "blob:abc", "the preview: a photo only of this screen");
  });
  it("the tag on the task: how many", () => {
    const p = panel();
    assert.equal(text(p._renderPhotoTag("todo.casa", { summary: "Trocar o chuveiro" })), "2");
    assert.equal(text(p._renderPhotoTag("todo.casa", { summary: "Lavar" })), "");
  });
  it("loads from the server; outside the app, nothing", async () => {
    const p = panel({}, { "resolvia/photos/get": { photos: { "todo.casa": { lavar: [A] } } } });
    await p._loadPhotos();
    assert.deepEqual(p._photosOf("todo.casa", "Lavar"), [A]);
    const q = panel({ "todo.casa": { lavar: [B] } }, { "resolvia/photos/get": new Error("fora") });
    await q._loadPhotos();
    assert.deepEqual(q._photosOf("todo.casa", "Lavar"), [B], "an error keeps what was there");
    const r = panel();
    r.hass.resolvia = null;
    await r._loadPhotos();
    assert.equal(r.hass.calls.length, 0);
  });
});

describe("photos: the field of the item sheet", () => {
  // 2.161.0 (Anexos): the field is Anexos; each one in a row with Baixar and Apagar (confirmed)
  it("Tirar foto and Escolher arquivo, the attachments with Abrir, Baixar and Apagar, and the count in the title", () => {
    const p = panel();
    p._form = { photos: [A, B] };
    const f = p._renderPhotosField(p._form);
    assert.match(text(f), /^Anexos \(2\) Tirar foto Escolher arquivo Foto 1 JPG Baixar Ler com a IA Apagar Foto 2/);
    assert.deepEqual(labels(f).slice(0, 2), ["Tirar foto", "Escolher arquivo"]);
    const arias = controls(f).map((c) => c.aria).filter(Boolean);
    assert.deepEqual(arias, ["Abrir a foto 1", "Apagar o anexo 1", "Abrir a foto 2", "Apagar o anexo 2"]);
    click(f, "Apagar o anexo 1");
    assert.deepEqual([p._form.photos, p._form.anexoApagar], [[A, B], A], "first the confirmation");
    click(p._renderPhotosField({ photos: [A] }), "Abrir a foto 1");
    assert.equal(p._photoView, A);
    assert.match(text(p._renderPhotoView()), /^$/);
    click(p._renderPhotoView(), "Fechar");
    assert.equal(p._photoView, null);
    assert.equal(text(p._renderPhotoView()), "");
    assert.equal(text(p._renderPhotosField({ mirrored: true })), "", "not on a task of the CronologIA");
    assert.match(text(p._renderPhotosField({})), /^Anexos Tirar foto Escolher arquivo$/);
    const full = controls(p._renderPhotosField({ photos: Array.from({ length: MAX_PHOTOS }, (_, i) => `${String(i).repeat(16)}.jpg`) })).filter((c) => /disabled/.test(c.attrs));
    assert.equal(full.length, 2, "with six, no more");
    // 2.175.0 (RE-T28): um campo só, o mesmo no Novo item e no Editar item, com os botões de sempre (da 2.83.0 até aqui, o Novo
    // item com a IA punha os dois botões como quadros tracejados, com outro nome, dentro do Fotos e mensagens)
    const add = p._renderPhotosField({ mode: "add", photos: [A] });
    assert.match(text(add), /^Anexos \(1\) Tirar foto Escolher arquivo Foto 1/);
    assert.deepEqual(controls(add).slice(0, 2).map((c) => /class="pick"/.test(c.attrs)), [true, true]);
    assert.deepEqual(controls(add).map((c) => c.aria).filter(Boolean), ["Abrir a foto 1", "Apagar o anexo 1"]);
  });
  it("saves when they changed or the task was renamed", async () => {
    const p = panel({}, { "resolvia/photos/set": (m) => ({ photos: { [m.entity_id]: { x: m.photos } } }) });
    await p._saveTaskPhotos("todo.casa", "x", { photos: [A], photosOrig: [A] });
    assert.equal(p.hass.calls.length, 0, "the same: nothing sent");
    await p._saveTaskPhotos("todo.casa", "x", { photos: [A, B], photosOrig: [A] });
    // revisão: with what the screen saw (antes): a photo that came after it (the CorrerIA) the server keeps
    assert.deepEqual(p.hass.calls.pop(), { type: "resolvia/photos/set", entity_id: "todo.casa", summary: "x", photos: [A, B], antes: [A] });
    assert.deepEqual(p._photosOf("todo.casa", "x"), [A, B]);
    await p._saveTaskPhotos("todo.casa", "novo", { photos: [A], photosOrig: [A] }, "x");
    assert.deepEqual(p.hass.calls.pop(), { type: "resolvia/photos/set", entity_id: "todo.casa", summary: "novo", photos: [A], previous_summary: "x", antes: [A] });
    // revisão: renamed without photos on the screen, it still goes: the ones that came with the old name go along
    await p._saveTaskPhotos("todo.casa", "novo", { photos: [], photosOrig: [] }, "x");
    assert.deepEqual(p.hass.calls.pop(), { type: "resolvia/photos/set", entity_id: "todo.casa", summary: "novo", photos: [], previous_summary: "x", antes: [] });
    await p._setTaskPhotos("todo.casa", "x", [A]);
    assert.deepEqual(p.hass.calls.pop(), { type: "resolvia/photos/set", entity_id: "todo.casa", summary: "x", photos: [A] }, "without antes: as before");
    const q = panel({}, { "resolvia/photos/set": new Error("O disco está cheio.") });
    await q._setTaskPhotos("todo.casa", "x", [A]);
    assert.deepEqual(q.toasts, ["Não consegui guardar os anexos. O disco está cheio."]);
  });
  it("adding: no file, the limit, and a photo that doesn't open", async () => {
    const p = panel();
    p._form = { photos: [] };
    await p._addPhotos({ target: { files: [], value: "x" } });
    assert.deepEqual(p._form.photos, []);
    p._form = { photos: Array.from({ length: MAX_PHOTOS }, (_, i) => `${String(i).repeat(16)}.jpg`) };
    await p._addPhotos({ target: { files: [{ type: "image/jpeg" }], value: "" } });
    assert.deepEqual(p.toasts, [`No máximo ${MAX_PHOTOS} anexos por item`]);
    // outside a browser there is no URL.createObjectURL of a file: the error is said, and the form is left as it was
    p._form = { photos: [] };
    p.toasts.length = 0;
    await p._addPhotos({ target: { files: [{ type: "image/jpeg" }], value: "" } });
    assert.equal(p.toasts.length, 1);
    assert.deepEqual([p._form.photos, p._form.photosBusy], [[], 0]);
  });
});

describe("photos: sending (the browser parts imitated)", () => {
  it("each photo is made small (1600 px, JPEG), sent, and joins the form; the preview keeps it on the screen", async () => {
    const { shrinkPhoto } = await import("../frontend/src/photos.js");
    const drawn = [];
    const old = { Image: globalThis.Image, document: globalThis.document, create: URL.createObjectURL, revoke: URL.revokeObjectURL };
    let fail = false;
    globalThis.Image = class {
      set src(v) {
        this.naturalWidth = 3200;
        this.naturalHeight = 1600;
        queueMicrotask(() => (fail === true ? this.onerror() : this.onload()));
      }
    };
    globalThis.document = {
      createElement: () => ({
        getContext: () => ({ fillRect() {}, drawImage: (...a) => drawn.push(a.slice(1)) }),
        toBlob(cb, type, q) {
          cb(fail === "blob" ? null : { type, q, w: this.width, h: this.height });
        },
      }),
    };
    URL.createObjectURL = (b) => `blob:${b.w || "file"}`;
    URL.revokeObjectURL = () => {};
    try {
      const blob = await shrinkPhoto({ type: "image/png" });
      assert.deepEqual([blob.type, blob.q, blob.w, blob.h], ["image/jpeg", 0.82, 1600, 800], "half the size: 1600 on the longer side");
      assert.deepEqual(drawn[0], [0, 0, 1600, 800]);
      const sent = [];
      const p = panel();
      p.hass.resolvia.uploadPhoto = async (b) => (sent.push(b), A);
      p._form = { photos: [] };
      // 2.161.0: the PDF goes too, as it is (not made small), with its name; a text file is left out
      const pdf = { type: "application/pdf", name: "conta-de-luz.pdf", size: 2048 };
      await p._addPhotos({ target: { files: [{ type: "image/jpeg" }, pdf, { type: "text/plain", name: "x.txt" }], value: "x" } });
      assert.equal(sent.length, 2, "the picture and the PDF");
      assert.equal(sent[1], pdf);
      assert.deepEqual([p._form.photos, p._form.photosBusy], [[A, A], 0]);
      assert.deepEqual([p._anexo(A).nome, p._anexo(A).tipo, p._anexo(A).tam], ["conta-de-luz.pdf", "PDF", 2048]);
      // more than fit: the first ones, and it says so
      p._form = { photos: Array.from({ length: MAX_PHOTOS - 1 }, (_, i) => `${String(i).repeat(16)}.jpg`) };
      p.hass.resolvia.uploadPhoto = async () => B;
      await p._addPhotos({ target: { files: [{ type: "image/jpeg" }, { type: "image/jpeg" }], value: "" } });
      assert.equal(p._form.photos.length, MAX_PHOTOS);
      assert.deepEqual(p.toasts, [`No máximo ${MAX_PHOTOS} anexos por item`]);
      // the preview (no server): the photo stays on the screen
      const q = panel();
      q.hass.resolvia = {};
      q._form = { photos: [] };
      await q._addPhotos({ target: { files: [{ type: "image/jpeg" }], value: "" } });
      assert.deepEqual(q._form.photos, ["blob:1600"]);
      assert.equal(q._photoUrl("x"), "");
      // a photo that doesn't open, and one the browser can't turn into JPEG
      fail = true;
      await assert.rejects(shrinkPhoto({}), /^Error: Essa foto não abriu\. Use uma foto JPG ou PNG, ou um PDF\.$/);
      fail = "blob";
      await assert.rejects(shrinkPhoto({}), /^Error: Essa foto não abriu\. Tente outra\.$/);
      // 2.94.0: Escolher fotos: a chooser made on the spot in the document (one at a time in the Home Assistant app on
      // Android, which loses what is chosen with multiple); Tirar foto: the camera of the app, or (http) the chooser with it
      const made = [];
      globalThis.document = {
        createElement: () => {
          const el = { style: {}, attrs: {}, listeners: {}, files: [], setAttribute(k, v) { this.attrs[k] = v; }, addEventListener(k, f) { this.listeners[k] = f; }, click() { this.clicked = true; }, remove() { this.removed = true; } };
          made.push(el);
          return el;
        },
        body: { appendChild: (el) => (el.inBody = true) },
      };
      const r = panel();
      r._form = { photos: [] };
      const got = [];
      r._addPhotoFiles = async (l) => got.push(l);
      r._isHaAndroid = () => false;
      r._taskPhotoInput();
      assert.deepEqual([made[0].type, made[0].accept, made[0].multiple, made[0].inBody, made[0].clicked, made[0].attrs.capture], ["file", "image/*,application/pdf,.pdf", true, true, true, undefined]);
      made[0].files = [{ type: "image/jpeg" }];
      made[0].listeners.change();
      assert.deepEqual([made[0].removed, got.length], [true, 1]);
      r._isHaAndroid = () => true;
      r._taskPhotoInput();
      assert.equal(made[1].multiple, false, "the Android app: one at a time");
      let cam = null;
      r._camOk = () => true;
      r._openCamera = (o) => (cam = o);
      r._taskPhotoCamera();
      assert.deepEqual(cam, { fotos: true }, "the camera of the app");
      r._camOk = () => false;
      r._taskPhotoCamera();
      assert.equal(made[2].attrs.capture, "environment", "without it (http): the chooser with the camera");
      // the shots of the camera (Pronto) join the task like the chosen ones
      const oldFetch = globalThis.fetch;
      globalThis.fetch = async (u) => (u === "blob:x" ? { blob: async () => ({ type: "image/jpeg", u }) } : Promise.reject(new Error("foi")));
      try {
        got.length = 0;
        await r._addTaskShots([{ url: "blob:x" }, { url: "blob:y" }]);
        assert.deepEqual(got, [[{ type: "image/jpeg", u: "blob:x" }]], "the shot that is gone is left out");
      } finally {
        globalThis.fetch = oldFetch;
      }
    } finally {
      globalThis.Image = old.Image;
      globalThis.document = old.document;
      URL.createObjectURL = old.create;
      URL.revokeObjectURL = old.revoke;
    }
  });
});
