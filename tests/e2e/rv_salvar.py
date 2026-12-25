# 2.175.0 (RE-T01, RE-F01, RE-F07): the window only closes after the server says yes. With the server stopped, what was typed stays in the window with the reason; two phones with the same item; the item deleted on another phone.
import os as _os
RESOLVIA = _os.environ.get("E2E_RESOLVIA", "")
import asyncio, subprocess, os, time, shutil
from playwright.async_api import async_playwright
SP = _os.environ["E2E_TMP"]
REPO = RESOLVIA
HA_PORT = _os.environ.get("E2E_HA_PORT", "8123")
APP_PORT = _os.environ.get("E2E_APP_PORT", "8099")
TZ = "America/Sao_Paulo"
DATA, SHARE = f"{SP}/rvs-data", f"{SP}/rvs-share"
for d in (DATA, SHARE): shutil.rmtree(d, ignore_errors=True)
os.makedirs(f"{SP}/shots", exist_ok=True)
def start_app():
    return subprocess.Popen(["node", f"{REPO}/resolvia/rootfs/app/server.js"], env=dict(os.environ, TZ=TZ, RESOLVIA_DEV="1", HA_WS_URL=f"ws://127.0.0.1:{HA_PORT}/api/websocket", HA_REST_URL=f"http://127.0.0.1:{HA_PORT}/api", HA_TOKEN="test", BRASILAPI_URL="http://127.0.0.1:9/api", DATA_DIR=DATA, SHARE_DIR=SHARE, PORT=APP_PORT), stdout=open(f"{SP}/rvs_app.log", "a"), stderr=subprocess.STDOUT)
procs = {"fake": subprocess.Popen(["node", f"{REPO}/dev/fake-ha.mjs"], env=dict(os.environ, FAKE_HA_TOKEN="test", FAKE_HA_PORT=HA_PORT, TZ=TZ), stdout=open(f"{SP}/rvs_fake.log", "a"), stderr=subprocess.STDOUT)}
time.sleep(0.6)
procs["app"] = start_app()
time.sleep(1.0)
URL = f"http://127.0.0.1:{APP_PORT}/"
passed, failed = 0, []
def check(c, label):
    global passed
    label = label.replace("\n", " ")
    print(("PASS " if c else "FAIL ") + label, flush=True)
    if c: passed += 1
    else: failed.append(label)
SEM = "Sem conexão com o Home Assistant. Tente de novo."

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        errs = []
        async def celular(w=390, h=844, cor="dark"):
            ctx = await b.new_context(viewport={"width": w, "height": h}, device_scale_factor=2, color_scheme=cor, has_touch=w < 1000, timezone_id=TZ)
            await ctx.add_init_script("try{localStorage.setItem('resolvia-mais-detalhes','true')}catch(e){}")  # 2.183.0: o Novo item com o Mais detalhes aberto
            ctx.set_default_timeout(9000)
            pg = await ctx.new_page()
            pg.on("pageerror", lambda e: errs.append(str(e)))
            await pg.goto(URL); await pg.locator("resolvia-panel .page-title").wait_for()
            await pg.locator("resolvia-panel").evaluate("(el) => el._go('/lista/todo.casa')")
            await pg.locator(".items .item").first.wait_for()
            return pg
        async def until(fn, secs=12):
            for _ in range(int(secs * 10)):
                if await fn(): return True
                await asyncio.sleep(0.1)
            return False
        ana = await celular()
        sheet, aviso = ana.locator(".sheet"), ana.locator(".sheet .salva-aviso")
        nomes = lambda pg: pg.locator(".items .item .it-text").all_inner_texts()

        # ---- Editar with the server stopped: the window stays, with everything and the reason (2.184.0: a new item waits on the device, see rv_fila.py)
        await ana.locator(".tab.add, .fab, .tab-add").first.click(); await sheet.locator("textarea").first.wait_for()
        await sheet.locator("textarea").first.fill("Teste sem rede")
        await sheet.locator(".sheet-actions .btn.primary").click()
        check(await until(lambda: gone(sheet), 8) and await until(lambda: has(nomes, ana, "Teste sem rede"), 5), "a new item, with the connection")
        await ana.locator(".items .item", has_text="Teste sem rede").locator(".it-text").click(); await sheet.locator("textarea").first.wait_for()
        await sheet.locator(".pick", has_text="Amanhã").first.click()
        await sheet.locator("textarea[aria-label=Observações]").fill("O telefone é 99999-0000, depois das 14h")
        procs["app"].terminate(); procs["app"].wait(5)
        principal = sheet.locator(".sheet-actions .btn.primary")
        await principal.click()
        check(await principal.locator(".ai-spin").count() == 1 and await principal.is_disabled() and await sheet.locator(".sheet-actions .btn.danger").is_disabled(), "the button spins and the others wait")
        check(await aviso.count() == 0, "while it waits, no warning")
        await ana.screenshot(path=f"{SP}/shots/rvs-girando-390-escuro.png")
        check(await until(lambda: aviso.count()), "in some seconds, the reason")
        check((await aviso.inner_text()).strip() == SEM, f"the reason is the one of the family ({await aviso.inner_text()})")
        tudo = lambda: sheet.evaluate("(s) => [s.querySelector('textarea').value, s.querySelector('textarea[aria-label=Observações]').value, [...s.querySelectorAll('.pick.on')].some((b) => /Amanhã/.test(b.textContent))]")
        check(await tudo() == ["Teste sem rede", "O telefone é 99999-0000, depois das 14h", True], f"all that was typed is there ({await tudo()})")
        check(await principal.is_enabled() and await principal.locator(".ai-spin").count() == 0, "the button is back")
        for w, h, cor in [(390, 844, "dark"), (320, 700, "light"), (1000, 800, "light"), (1280, 860, "dark"), (1280, 860, "light"), (390, 844, "light")]:
            await ana.emulate_media(color_scheme=cor); await ana.set_viewport_size({"width": w, "height": h}); await ana.wait_for_timeout(350)
            await sheet.evaluate("(s) => (s.scrollTop = s.scrollHeight)"); await ana.wait_for_timeout(100)
            m = await aviso.evaluate("(el) => { const r = el.getBoundingClientRect(), a = el.nextElementSibling.getBoundingClientRect(), s = el.closest('.sheet').getBoundingClientRect(); return { vao: Math.round(a.top - r.bottom), fora: r.right > s.right || r.left < s.left, corta: el.scrollWidth > el.clientWidth }; }")
            check(not m["fora"] and not m["corta"] and 8 <= m["vao"] <= 24, f"{w} px {cor}: the warning over the buttons ({m})")
            await ana.screenshot(path=f"{SP}/shots/rvs-aviso-{w}-{'claro' if cor == 'light' else 'escuro'}.png")
        await ana.emulate_media(color_scheme="dark")
        # the server is back: the same button, and the item goes in once
        procs["app"] = start_app()
        check(await until(lambda: gone(ana.locator(".offline")), 25), "the connection is back")
        await principal.click()
        check(await until(lambda: gone(sheet), 10), "now it closes")
        check(await until(lambda: has(nomes, ana, "Teste sem rede"), 5), "and the item is in the list")
        await ana.wait_for_timeout(1500)
        check((await nomes(ana)).count("Teste sem rede") == 1, f"once ({await nomes(ana)})")

        # ---- the same item open on two phones
        beto = await celular(cor="light")
        for pg in (ana, beto):
            await pg.locator(".items .item", has_text="Teste sem rede").locator(".it-text").click(); await pg.locator(".sheet textarea").first.wait_for()
        await ana.locator(".sheet textarea[aria-label=Observações]").fill("Mudou para 98888-1111")
        await ana.locator(".sheet .sheet-actions .btn.primary").click(); check(await until(lambda: gone(sheet)), "Ana saves the notes")
        await beto.locator(".sheet textarea[aria-label=Observações]").fill("Falar com o porteiro")
        await beto.wait_for_timeout(500)
        await beto.locator(".sheet .sheet-actions .btn.primary").click()
        la = beto.locator(".sheet .salva-aviso")
        await la.wait_for()
        check((await la.inner_text()).strip() == "Também mudou em outro aparelho. Observações: “Mudou para 98888-1111”. Para ficar com o seu, salve de novo.", f"Beto hears what is there ({await la.inner_text()})")
        check(await beto.locator(".sheet .sheet-actions").evaluate("(e) => { const s = e.closest('.sheet').getBoundingClientRect(), r = e.getBoundingClientRect(); return r.bottom <= Math.min(s.bottom, innerHeight) + 1; }"), "the warning and the buttons are both in view")
        await beto.screenshot(path=f"{SP}/shots/rvs-dois-390-claro.png")
        # ---- Ana deletes it: Beto keeps the window, and Adicionar de novo puts it back with what he wrote
        await ana.locator(".items .item", has_text="Teste sem rede").locator(".it-text").click(); await sheet.locator("textarea").first.wait_for()
        await sheet.locator(".sheet-actions .btn.danger").click(); await ana.wait_for_timeout(800)
        check(not await has(nomes, ana, "Teste sem rede"), "Ana deletes it")
        await beto.locator(".sheet .sheet-actions .btn.primary").click(); await beto.wait_for_timeout(700)
        check((await la.inner_text()).strip() == "Esse item foi apagado em outro aparelho. O que você escreveu está aqui.", f"Beto hears it was deleted ({await la.inner_text()})")
        botoes = await beto.locator(".sheet .sheet-actions .btn").all_inner_texts()
        check([x.strip() for x in botoes] == ["Adicionar de novo"], f"the button is Adicionar de novo ({botoes})")
        await beto.screenshot(path=f"{SP}/shots/rvs-apagado-390-claro.png")
        await beto.locator(".sheet .sheet-actions .btn.primary").click()
        check(await until(lambda: gone(beto.locator(".sheet"))), "added again")
        check(await until(lambda: has(nomes, ana, "Teste sem rede"), 5), "and Ana sees it")
        # ---- the undo of Apagar on the screen
        await ana.locator(".items .item", has_text="Teste sem rede").locator(".it-text").click(); await sheet.locator("textarea").first.wait_for()
        await sheet.locator(".sheet-actions .btn.danger").click()
        await ana.locator(".toast button", has_text="Desfazer").click()
        check(await until(lambda: has(nomes, ana, "Teste sem rede"), 5), "Desfazer puts it back")
        check(not errs, f"no page errors {errs[:3]}")
        await b.close()

async def gone(loc):
    return await loc.count() == 0
async def has(nomes, pg, t):
    return t in await nomes(pg)

try:
    asyncio.run(main())
finally:
    for pr in procs.values(): pr.terminate()
print(f"{passed} checks passed" if not failed else f"{len(failed)} FAILED, {passed} passed")
