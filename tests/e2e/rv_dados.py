# 2.176.0: Mais › Configurações › Dados for who administers Home Assistant and for who does not (RE-F11), the lists that Começar do zero leaves as they are (RE-F14), and the screens of a house whose data did not open: no number of another house (the Agora and its number, the Gráficos, the Relatório and its PDF).
import os as _os
RESOLVIA = _os.environ.get("E2E_RESOLVIA", "")
import asyncio, json, os, shutil, subprocess, sys, time, urllib.error, urllib.request
from playwright.async_api import async_playwright
SP = _os.environ["E2E_TMP"]
REPO = RESOLVIA
HA_PORT = _os.environ.get("E2E_HA_PORT", "8123")
APP_PORT = _os.environ.get("E2E_APP_PORT", "8099")
TZ = "America/Sao_Paulo"
DATA, SHARE = f"{SP}/rvda-data", f"{SP}/rvda-share"
for d in (DATA, SHARE): shutil.rmtree(d, ignore_errors=True); os.makedirs(d)
os.makedirs(f"{SP}/shots", exist_ok=True)
fake = subprocess.Popen(["node", f"{REPO}/dev/fake-ha.mjs"], env=dict(os.environ, FAKE_HA_TOKEN="test", FAKE_HA_PORT=HA_PORT, FAKE_HA_EXTRA="1", TZ=TZ), stdout=open(f"{SP}/rvda_fake.log", "a"), stderr=subprocess.STDOUT)
time.sleep(0.6)
def abre_app():
    global app
    app = subprocess.Popen(["node", f"{REPO}/resolvia/rootfs/app/server.js"], env=dict(os.environ, TZ=TZ, RESOLVIA_DEV="1", RESOLVIA_DEV_USER_ID="u-ana", HA_WS_URL=f"ws://127.0.0.1:{HA_PORT}/api/websocket", HA_REST_URL=f"http://127.0.0.1:{HA_PORT}/api", HA_TOKEN="test", BRASILAPI_URL="http://127.0.0.1:9", DATA_DIR=DATA, SHARE_DIR=SHARE, PORT=APP_PORT), stdout=open(f"{SP}/rvda_app.log", "a"), stderr=subprocess.STDOUT)
    time.sleep(1.2)
abre_app()
URL = f"http://127.0.0.1:{APP_PORT}/"
def pede(caminho, corpo=None, nome=""):
    req = urllib.request.Request(URL + caminho, data=corpo, method="POST" if corpo is not None else "GET", headers={"x-file-name": nome} if nome else {})
    try:
        with urllib.request.urlopen(req) as r: return r.status, r.read()
    except urllib.error.HTTPError as e: return e.code, e.read()
passed, failed = 0, []
def check(c, label):
    global passed
    label = label.replace("\n", " ")
    print(("PASS " if c else "FAIL ") + label, flush=True)
    if c: passed += 1
    else: failed.append(label)
TODOS = ["Exportar", "Backup na pasta share", "Apagados", "Importar", "Versões anteriores", "Onde ficam os dados", "Começar do zero"]
FORA = "() => document.documentElement.scrollWidth > innerWidth"
# the only button of the Backup card: [the width inside the card, the width of the button, how far from the right edge]
SOZINHO = """(el) => { const b = [...el.renderRoot.querySelectorAll('#dados .btn')].find((x) => /Criar backup/.test(x.textContent)), p = b.closest('.panel'), s = getComputedStyle(p), r = p.getBoundingClientRect(), x = b.getBoundingClientRect();
  const dentro = r.width - 2 * (parseFloat(s.paddingLeft) + parseFloat(s.borderLeftWidth)); return [dentro, x.width, r.right - parseFloat(s.paddingRight) - parseFloat(s.borderRightWidth) - x.right].map(Math.round); }"""
MOLDURA = "<!doctype html><meta name='viewport' content='width=device-width'><body style='margin:0'><script>const h = document.createElement('home-assistant'); h.hass = { user: { name: 'Beto', is_admin: false } }; document.body.appendChild(h);</script><iframe id='q' src='/' style='border:0;width:100vw;height:100vh;display:block'></iframe>"

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        errs = []
        ctx = await b.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=2, color_scheme="light", has_touch=True, timezone_id=TZ)
        ctx.set_default_timeout(9000)
        pg = await ctx.new_page()
        pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.route("**/moldura", lambda rota: rota.fulfill(status=200, content_type="text/html; charset=utf-8", body=MOLDURA))
        async def ana():
            await pg.goto(URL); await pg.locator("resolvia-panel .page-title").wait_for(); await pg.wait_for_timeout(500)
            return pg.locator("resolvia-panel")
        async def beto():
            await pg.goto(URL + "moldura"); q = pg.frame_locator("#q").locator("resolvia-panel")
            await q.locator(".page-title").wait_for(); await pg.wait_for_timeout(500)
            return q
        async def go(a, path): await a.evaluate("(el, p) => el._go(p)", path); await pg.wait_for_timeout(600)
        lido = lambda t: " ".join(t.split())
        async def cartoes(a): return [h.split("\n")[0].strip() for h in await a.locator("#dados .panel .mais-head").all_inner_texts()]
        async def fotos(nome, a, medir=None):
            for w, h in ((390, 844), (320, 700), (1000, 800), (1280, 860)):
                await pg.set_viewport_size({"width": w, "height": h}); await pg.wait_for_timeout(300)
                for cor in ("light", "dark"):
                    await pg.emulate_media(color_scheme=cor); await pg.wait_for_timeout(200)
                    await pg.screenshot(path=f"{SP}/shots/rvda-{nome}-{w}-{'claro' if cor == 'light' else 'escuro'}.png")
                larga = await a.evaluate("(el) => el.ownerDocument.documentElement.scrollWidth > el.ownerDocument.defaultView.innerWidth")
                check(not larga, f"{nome} {w} px: nothing wider than the screen")
                if medir: await medir(w)
            await pg.emulate_media(color_scheme="light"); await pg.set_viewport_size({"width": 390, "height": 844}); await pg.wait_for_timeout(300)

        # ---- RE-F11: who administers (or the app cannot tell) sees everything; who does not, only what it can do
        a = await ana(); await go(a, "/config/dados")
        check(await cartoes(a) == TODOS and await a.locator("#dados .btn", has_text="Ver backups").count() == 1, f"without knowing who it is, everything ({await cartoes(a)})")
        await a.locator("#zerar .btn").click(); await pg.wait_for_timeout(400)
        t = lido(await a.locator(".sheet").inner_text())
        check("Os itens de Avisos do condomínio e Chamados ficam: essas listas não deixam o app apagar e devolver." in t, f"RE-F14: Começar do zero says which lists stay ({t})")
        await a.locator(".sheet .btn", has_text="Cancelar").click(); await pg.wait_for_timeout(300)
        q = await beto(); await go(q, "/config/dados")
        check(await cartoes(q) == ["Exportar", "Backup na pasta share", "Apagados", "Onde ficam os dados"], f"Beto: only what he can do ({await cartoes(q)})")
        nomes = [lido(x) for x in await q.locator("#dados .btn").all_inner_texts()]
        check(nomes == ["Baixar CSV", "Baixar JSON", "Baixar ZIP", "Criar backup", "Ver apagados"], f"and the buttons ({nomes})")
        async def sozinho(w):
            dentro, larg, dir_ = await q.evaluate(SOZINHO)
            check(dir_ == 0 and larg == (dentro if w < 1200 else 280), f"Criar backup alone at {w} px: {larg} of {dentro}, {dir_} px from the edge")
        await fotos("beto", q, sozinho)
        await q.locator(".busca-rapida input").first.fill("zero"); await pg.wait_for_timeout(500)
        check("Nada com esse nome." in await q.locator(".page").inner_text(), "the search of Configurações does not find what he does not see")

        # ---- the data did not open: the app stops, the file is cut in half, and there is no copy to go back to
        app.terminate(); app.wait()
        shutil.rmtree(f"{DATA}/versoes", ignore_errors=True)
        open(f"{DATA}/resolvia.json", "w").write('{"cortado": [1, 2')
        abre_app()
        a = await ana()
        t = lido(await a.locator(".page").inner_text())
        check(t.endswith("Os dados não abriram Não consegui abrir os dados guardados. Nada foi apagado. Restaure um backup ou importe um arquivo. Ver backups"), f"the Agora only says what happened ({t})")
        check(await a.locator("nav .badge").count() == 0, "and there is no number for what it does not show")
        await go(a, "/graficos")
        check(await a.locator(".dados-aviso").count() == 1 and await a.locator(".g-grid").count() == 0, "the Gráficos too: the card, no chart")
        await go(a, "/relatorio")
        check(await a.locator(".rep-tools button.btn.primary[disabled]", has_text="Baixar PDF").count() == 1 and await a.locator("a[download]").count() == 0, "the Relatório: Baixar PDF is off")
        check(await a.locator(".dados-aviso .btn", has_text="Ver backups").count() == 1 and await a.locator("rel-corpo").count() == 0, "with the card in the place of the numbers")
        async def vao(w):
            v = await a.evaluate("(el) => { const r = (s) => el.renderRoot.querySelector(s).getBoundingClientRect(); return Math.round(r('.dados-aviso').top - r('.rep-tools').bottom); }")
            check(v == 18, f"18 px between the choices and the card at {w} px ({v})")
        await fotos("relatorio-ruim", a, vao)
        check(await a.locator("aside .side-badge").count() == 0, "no number in the sidebar either")
        for c in ("relatorio?parte=1", "relatorio.pdf"):
            st, corpo = pede(c)
            check(st == 502 and corpo.decode() == "Os dados não abriram. Restaure um backup ou importe um arquivo.", f"the server says it too, in {c} ({st} {corpo[:80]})")
        q = await beto(); await go(q, "/relatorio")
        t = lido(await q.locator(".dados-aviso").inner_text())
        check(t == "Os dados não abriram Não consegui abrir os dados guardados. Nada foi apagado. Quem administra o Home Assistant pode restaurar uma versão.", f"Beto reads who can restore, without the button ({t})")
        await fotos("relatorio-beto", q)
        # ---- someone imports a good file: the open screen gets the report by itself
        a = await ana(); await go(a, "/relatorio")
        st, corpo = pede("api/import", json.dumps({"app_name": "ResolvIA", "prefs": {"app": {}, "lists": {"todo.casa": {"name": "Minha Casa"}}}, "rules": {}, "lists": []}).encode(), "casa.json")
        check(st == 200, f"the import ({st} {corpo[:120]})")
        await a.locator("rel-corpo").wait_for(); await pg.wait_for_timeout(900)
        t = await a.locator("rel-corpo").evaluate("(e) => (e.shadowRoot || e).textContent")
        check("Minha Casa" in t and await a.locator(".rep-tools a.btn.primary[download]").count() == 1 and await a.locator(".dados-aviso").count() == 0, f"the report opens by itself, with Baixar PDF ({len(t)})")
        check(not errs, f"no page errors {errs[:3]}")
        await b.close()
try:
    asyncio.run(main())
finally:
    for x in (app, fake): x.terminate()
print(f"{passed} checks passed" if not failed else f"{len(failed)} FAILED, {passed} passed")
sys.exit(1 if failed else 0)
