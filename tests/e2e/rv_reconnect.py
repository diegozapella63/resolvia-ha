# ResolvIA without connection: the app restarts (the screen says it is reconnecting, keeps what was done meanwhile and comes back live); Home Assistant restarts (the lists stay, then follow Home Assistant again); opening while Home Assistant is down.
import os as _os
CRONOLOGIA = _os.environ.get("E2E_CRONOLOGIA", "")
RESOLVIA = _os.environ.get("E2E_RESOLVIA", "")
GERENCIA = _os.environ.get("E2E_GERENCIA", "")
INVENTARIA = _os.environ.get("E2E_INVENTARIA", "")
import asyncio, subprocess, os, json, time, shutil
from playwright.async_api import async_playwright
SP = _os.environ["E2E_TMP"]
REPO = RESOLVIA
HA_PORT = _os.environ.get("E2E_HA_PORT", "8123")
APP_PORT = _os.environ.get("E2E_APP_PORT", "8099")
TZ = "America/Sao_Paulo"
DATA, SHARE = f"{SP}/rvc-data", f"{SP}/rvc-share"
for d in (DATA, SHARE): shutil.rmtree(d, ignore_errors=True)
def start_fake():
    return subprocess.Popen(["node", f"{REPO}/dev/fake-ha.mjs"], env=dict(os.environ, FAKE_HA_TOKEN="test", FAKE_HA_PORT=HA_PORT, TZ=TZ), stdout=open(f"{SP}/rvc_fake.log", "a"), stderr=subprocess.STDOUT)
def start_app():
    return subprocess.Popen(["node", f"{REPO}/resolvia/rootfs/app/server.js"], env=dict(os.environ, TZ=TZ, RESOLVIA_DEV="1", HA_WS_URL=f"ws://127.0.0.1:{HA_PORT}/api/websocket", HA_TOKEN="test", DATA_DIR=DATA, SHARE_DIR=SHARE, PORT=APP_PORT), stdout=open(f"{SP}/rvc_app.log", "a"), stderr=subprocess.STDOUT)
procs = {"fake": start_fake()}
time.sleep(0.6)
procs["app"] = start_app()
time.sleep(1.0)
URL = f"http://127.0.0.1:{APP_PORT}/"
LISTAS = URL + "?aba=listas"  # 2.48.0: the app opens on Sugestões; these checks start on Listas
CASA = "todo.casa"
passed, failed = 0, []
def check(c, label):
    global passed
    label = label.replace("\n", " ")
    print(("PASS " if c else "FAIL ") + label, flush=True)
    if c: passed += 1
    else: failed.append(label)
def stop(name):
    procs[name].terminate(); procs[name].wait(5)
WS = """(m) => new Promise((res) => { const ws = new WebSocket(location.origin.replace('http', 'ws') + '/ws'); ws.onopen = () => ws.send(JSON.stringify({ id: 1, ...m })); ws.onmessage = (e) => { const r = JSON.parse(e.data); if (r.id !== 1 || r.type !== 'result') return; ws.close(); res(r.success ? r.result : { __error: r.error }); }; })"""

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        ctx = await b.new_context(viewport={"width": 412, "height": 892}, device_scale_factor=2, color_scheme="dark", has_touch=True, timezone_id=TZ)
        await ctx.add_init_script("try{localStorage.setItem('resolvia-mais-detalhes','true')}catch(e){}")  # 2.183.0: o Novo item com o Mais detalhes aberto
        ctx.set_default_timeout(8000)
        pg = await ctx.new_page()
        errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        ws = lambda m: pg.evaluate(WS, m)
        async def item(summary):
            return next((i for i in (await ws({"type": "todo/item/list", "entity_id": CASA}))["items"] if i["summary"] == summary), None)
        async def wait_until(fn, secs=20):
            for _ in range(int(secs * 4)):
                try:
                    if await fn(): return True
                except Exception: pass
                await asyncio.sleep(0.25)
            return False
        offline = pg.locator(".offline")
        texts = lambda: pg.locator(".items .item .it-text").all_inner_texts()

        await pg.goto(LISTAS); await pg.wait_for_timeout(1300)
        check(await offline.count() == 0, "connected: no warning")
        await pg.locator(".list-card", has_text="Casa").click(); await pg.wait_for_timeout(500)

        # ---- the app restarts (an update, the watchdog): the screen loses its connection
        stop("app")
        check(await wait_until(lambda: offline.count(), 5), "the app is gone: a warning at the top")
        check(await offline.inner_text() == "Sem conexão com o Home Assistant. Reconectando…", f"it says it is reconnecting ({await offline.inner_text()})")
        await pg.screenshot(path=f"{SP}/shots/rvc-offline-list.png")
        # what is done meanwhile waits for the connection
        await pg.locator(".items .item", has_text="Passar pano").locator(".check").click(); await pg.wait_for_timeout(300)
        check(await pg.locator(".items .item", has_text="Passar pano").locator(".check.on").count() == 1, "completing still works on the screen")
        await pg.locator(".tab", has_text="Catálogo").click(); await pg.wait_for_timeout(300)
        check(await pg.locator(".page-title").inner_text() == "Catálogo" and await pg.evaluate("document.querySelector('resolvia-panel').renderRoot.textContent.split('Reconectando').length") == 2, "in the other screens too, said once")
        await pg.screenshot(path=f"{SP}/shots/rvc-offline-home.png")
        # 2.174.0: the Relatório and the Gráficos opened without the app: the reason and Tentar de novo; back, they open by themselves
        painel, falta = pg.locator("resolvia-panel"), pg.locator(".nao-veio")
        await painel.evaluate("(el) => el._go('/graficos')"); await falta.wait_for()
        check((await falta.locator("p").inner_text()) == "Alguns gráficos não abriram. Sem conexão com o Home Assistant.", f"Gráficos without the app: the reason ({await falta.locator('p').inner_text()})")
        await pg.screenshot(path=f"{SP}/shots/rvc-offline-graficos.png")
        await painel.evaluate("(el) => el._go('/relatorio')"); await pg.wait_for_timeout(300); await falta.wait_for()
        check((await falta.inner_text()).split("\n")[0] == "Sem conexão com o Home Assistant." and await falta.locator(".btn", has_text="Tentar de novo").count() == 1, f"Relatório without the app: the reason and the button ({await falta.inner_text()!r})")
        pedidos = []
        pg.on("request", lambda r: pedidos.append(r.url) if "/relatorio?" in r.url else None)
        await pg.wait_for_timeout(1500)
        check(len(pedidos) <= 1, f"it does not ask again and again ({len(pedidos)})")
        await pg.screenshot(path=f"{SP}/shots/rvc-offline-relatorio.png")
        procs["app"] = start_app()
        check(await wait_until(lambda: offline_gone(offline)), "the app is back: the warning goes away by itself")
        check(await wait_until(lambda: count_is(falta, 0), 8) and await wait_until(lambda: count_is(pg.locator("rel-corpo .cab"), 1), 8), "and the Relatório opens by itself")
        await pg.screenshot(path=f"{SP}/shots/rvc-back-relatorio.png")
        await pg.locator(".tab", has_text="Catálogo").click(); await pg.wait_for_timeout(300)
        # it goes when the connection comes back; a try that failed before that refuses it, and the screen undoes the mark
        # (Windows takes 2 s to refuse a connection): never one thing on the screen and another in Home Assistant
        await pg.locator(".list-card", has_text="Casa").click(); await pg.wait_for_timeout(400)
        row = pg.locator(".items .item", has_text="Passar pano")
        async def agree():
            pending = await row.count() == 1 and await row.locator(".check.on").count() == 0
            return await status_is(item, "Passar pano na casa", "needs_action" if pending else "completed")
        check(await wait_until(agree, 8), "what was completed meanwhile: the screen and Home Assistant say the same")
        # live again: a change made elsewhere shows up
        await ws({"type": "call_service", "domain": "todo", "service": "add_item", "service_data": {"item": "Comprado pela Alexa"}, "target": {"entity_id": CASA}})
        check(await wait_until(lambda: has_text(texts, "Comprado pela Alexa"), 5), "changes made elsewhere show up again")

        # ---- Home Assistant restarts; the app stays
        stop("fake")
        await pg.wait_for_timeout(1500)
        check(await offline.count() == 0 and len(await texts()) >= 3, "Home Assistant gone: the list stays on the screen")
        # 2.108.1: the item goes by the + of the bar (the field at the top left): added meanwhile, it waits for Home Assistant
        # 2.184.0: o item novo fica guardado no aparelho, no cartão «Vai quando a conexão voltar», e vai sozinho, uma vez (rv_fila.py)
        fila = pg.locator("resolvia-panel .fila")
        na_lista = lambda: pg.locator(".items:not(.fila) .item .it-text").all_inner_texts()
        sheet = pg.locator("resolvia-panel .sheet")
        await pg.locator("resolvia-panel").evaluate("(el) => el._openAdd(el._view().id)"); await sheet.locator("textarea").first.fill("Feito sem o Home Assistant")
        salvar = sheet.locator(".sheet-actions .btn.primary")
        await salvar.click()
        check(await wait_until(lambda: has_text(pg.locator("resolvia-panel .toast").all_inner_texts, "Vai quando a conexão voltar"), 5), "Home Assistant gone: said at once")
        check(await count_is(sheet, 0) and await has_text(fila.locator(".it-text").all_inner_texts, "Feito sem o Home Assistant"), "the window closes, and the item waits in the card")
        await pg.screenshot(path=f"{SP}/shots/rvc-ha-down.png")
        procs["fake"] = start_fake()
        # the fake comes back with its first items: the screen follows Home Assistant again
        check(await wait_until(lambda: no_text(na_lista, "Comprado pela Alexa"), 20), "Home Assistant back: the list is the one it has")
        check(await wait_until(lambda: has_text(na_lista, "Feito sem o Home Assistant"), 25) and await wait_until(lambda: count_is(fila, 0), 8), "the item that waited goes in by itself")
        await pg.wait_for_timeout(800)
        check(sum("Feito sem o Home Assistant" in t for t in await texts()) == 1, f"once only ({await texts()})")
        check(await wait_until(lambda: no_text(texts, "Comprado pela Alexa"), 5), "the list shows what Home Assistant has after its restart")
        check(await offline.count() == 0, "a short restart: no warning")
        check(not (await pg.locator(".items .item", has_text="Passar pano").locator(".check").get_attribute("class")).endswith(" on"), "(the fake started over: Passar pano is pending)")
        await pg.screenshot(path=f"{SP}/shots/rvc-ha-back.png")

        # ---- Home Assistant away for longer: the warning, and what the person does is refused with the reason (it was lost in silence)
        stop("fake")
        check(await wait_until(lambda: offline.count(), 8), "gone for more than 3 s: the warning")
        check(await offline.inner_text() == "Sem conexão com o Home Assistant. Reconectando…", f"who is away ({await offline.inner_text()})")
        await pg.locator("resolvia-panel").evaluate("(el) => { el._call('add_item', { item: 'Perdido' }, el._view().id); }")
        check(await wait_until(lambda: has_text(pg.locator(".toast").all_inner_texts, "Sem conexão com o Home Assistant. Tente de novo."), 14), "after 8 s the toast says it did not go")
        await pg.screenshot(path=f"{SP}/shots/rvc-ha-fora.png")
        procs["fake"] = start_fake()
        check(await wait_until(lambda: offline_gone(offline), 40), "back: the warning goes away")
        await pg.wait_for_timeout(1500)
        check(not await has_text(texts, "Perdido"), "what was refused does not go later")

        # ---- opening the app while Home Assistant is down: it waits, then opens
        stop("fake")
        await pg.wait_for_timeout(500)
        await pg.goto(LISTAS); await pg.wait_for_timeout(1500)
        check(await pg.locator("#boot").inner_text() == "Carregando ResolvIA…" and await pg.locator(".list-card").count() == 0, "it shows 'Carregando ResolvIA…' while Home Assistant is down")
        check(await wait_until(lambda: has_text(pg.locator("#boot").all_inner_texts, "Sem conexão com o Home Assistant. Reconectando…"), 6), "and after 3 s it says what it waits for")
        await pg.screenshot(path=f"{SP}/shots/rvc-loading.png")
        procs["fake"] = start_fake()
        check(await wait_until(lambda: count_is(pg.locator(".list-card"), 4), 25), "and opens with the lists when it is back")
        check(not errs, f"no page errors {errs[:3]}")
        await b.close()

async def offline_gone(loc):
    return await loc.count() == 0
async def status_is(item, summary, st):
    it = await item(summary)
    return bool(it) and it["status"] == st
async def has_text(texts, t):
    return any(t in x for x in await texts())
async def no_text(texts, t):
    return not any(t in x for x in await texts())
async def count_is(loc, n):
    return await loc.count() == n

try:
    asyncio.run(main())
finally:
    for pr in procs.values(): pr.terminate()
print(f"{passed} checks passed" if not failed else f"{len(failed)} FAILED, {passed} passed")
