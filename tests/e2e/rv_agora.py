# ResolvIA 2.60.0: Sugestões is now Agora (the tab, the side bar and the title); each card of what is due has its icon
# (Atrasados in red); Ordem dos cartões at the end of Agora, like the CronologIA: each person their order (2.117.0: dragging
# the grip), kept after a reload, Voltar à ordem de sempre; the Back of the phone closes the sheet. Also: Verificar de
# novo at the width of the card on the phone (280 px on the computer, 2.109.0) and the text fields that keep the size the
# person left them (textareas.js, the same file in every app), but not the box of the Conversa.
import os as _os
RESOLVIA = _os.environ.get("E2E_RESOLVIA", "")
import asyncio, subprocess, os, time, shutil
from datetime import datetime, timedelta
from zoneinfo import ZoneInfo
from playwright.async_api import async_playwright
SP = _os.environ["E2E_TMP"]
REPO = RESOLVIA
HA_PORT = _os.environ.get("E2E_HA_PORT", "8123")
APP_PORT = _os.environ.get("E2E_APP_PORT", "8099")
TZ = "America/Sao_Paulo"
DATA, SHARE = f"{SP}/rvag-data", f"{SP}/rvag-share"
for d in (DATA, SHARE): shutil.rmtree(d, ignore_errors=True)
os.makedirs(f"{SP}/shots", exist_ok=True)
fake = subprocess.Popen(["node", f"{REPO}/dev/fake-ha.mjs"], env=dict(os.environ, FAKE_HA_TOKEN="test", FAKE_HA_PORT=HA_PORT, TZ=TZ), stdout=open(f"{SP}/rvag_fake.log", "w"), stderr=subprocess.STDOUT)
time.sleep(0.6)
app = subprocess.Popen(["node", f"{REPO}/resolvia/rootfs/app/server.js"], env=dict(os.environ, TZ=TZ, RESOLVIA_DEV="1", HA_WS_URL=f"ws://127.0.0.1:{HA_PORT}/api/websocket", HA_TOKEN="test", DATA_DIR=DATA, SHARE_DIR=SHARE, PORT=APP_PORT), stdout=open(f"{SP}/rvag_app.log", "w"), stderr=subprocess.STDOUT)
time.sleep(1.0)
URL = f"http://127.0.0.1:{APP_PORT}/"
CASA = "todo.casa"
passed, failed = 0, []
def check(c, label):
    global passed
    label = label.replace("\n", " ")
    print(("PASS " if c else "FAIL ") + label, flush=True)
    if c: passed += 1
    else: failed.append(label)
WS = """(m) => new Promise((res) => { const ws = new WebSocket(location.origin.replace('http', 'ws') + '/ws'); ws.onopen = () => ws.send(JSON.stringify({ id: 1, ...m })); ws.onmessage = (e) => { const r = JSON.parse(e.data); if (r.id !== 1 || r.type !== 'result') return; ws.close(); res(r.success ? r.result : { __error: r.error }); }; })"""
day = lambda n: (datetime.now(ZoneInfo(TZ)) + timedelta(days=n)).strftime("%Y-%m-%d")
# the cards of Agora, from the top: the id of each one
CARDS = """() => [...document.querySelector('resolvia-panel').shadowRoot.querySelectorAll('.page > .panel, .now-cards > .panel')].map((p) => p.dataset.card || (p.classList.contains('start') ? 'start' : '?'))"""
WIDTHS = """(s) => [...document.querySelector('resolvia-panel').shadowRoot.querySelectorAll(s)].map((b) => { const p = b.closest('.sub-box, .panel'), cs = getComputedStyle(p); return [Math.round(b.getBoundingClientRect().width), Math.round(p.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight))]; })"""


async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        ctx = await b.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=2, color_scheme="dark", has_touch=True, timezone_id=TZ)
        await ctx.add_init_script("try{localStorage.setItem('resolvia-mais-detalhes','true')}catch(e){}")  # 2.183.0: o Novo item com o Mais detalhes aberto
        ctx.set_default_timeout(8000)
        pg = await ctx.new_page()
        errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        ws = lambda m: pg.evaluate(WS, m)
        a = pg.locator("resolvia-panel")
        await pg.goto(URL); await pg.wait_for_timeout(1200)
        for summary, due in (("Pagar a conta de água", day(-1)), ("Levar o carro na revisão", day(1)), ("Renovar o seguro", day(3))):
            await ws({"type": "call_service", "domain": "todo", "service": "add_item", "service_data": {"item": summary, "due_date": due}, "target": {"entity_id": CASA}})
        await pg.reload(); await pg.wait_for_timeout(1300)

        # Agora: the tab, the title and the icon
        tabs = [t.strip().split("\n")[0] for t in await a.locator("nav .tab").all_inner_texts()]
        check(tabs == ["Agora", "Tarefas", "", "Catálogo", "Mais"], f"the first tab is Agora ({tabs})")
        # 2.61.0: Adicionar only with the + (the name in the aria-label), in every app of the family
        fab = a.locator("nav .tab.fab")
        check(await fab.get_attribute("aria-label") == "Adicionar: novo item" and await fab.get_attribute("title") == "Novo item" and await fab.locator("svg").count() == 1, "Adicionar: only the + (2.163.4: named Adicionar: novo item)")
        fb, tb = await fab.locator(".pill").bounding_box(), await a.locator("nav .tab").first.bounding_box()
        check(abs((fb["y"] + fb["height"] / 2) - (tb["y"] + tb["height"] / 2)) <= 3, "the + in the middle of the bar")
        check(await a.locator(".page-title").inner_text() == "Agora", "the app opens on Agora")
        check(await a.locator("nav .tab").first.locator("svg path").count() > 0, "Agora with its icon")
        # each card of what is due with its icon; Atrasados in red
        heads = await pg.evaluate("""() => [...document.querySelector('resolvia-panel').shadowRoot.querySelectorAll('.page .due-group > .due-head')].map((h) => [h.querySelector('h2').textContent, !!h.querySelector('.mais-ic svg'), h.querySelector('.mais-ic').classList.contains('late')])""")
        names = [h[0] for h in heads]
        check(names[:1] == ["Atrasados"] and "Amanhã" in names and "Próximos 7 dias" in names, f"the cards of what is due ({names})")
        check(all(h[1] for h in heads), "each card with its icon")
        check([h[0] for h in heads if h[2]] == ["Atrasados"], "Atrasados with the icon in red")
        late = await a.locator(".due-group[data-card=late] .mais-ic").evaluate("(e) => getComputedStyle(e).color")
        check(late != await a.locator(".due-group[data-card=tomorrow] .mais-ic").evaluate("(e) => getComputedStyle(e).color"), "the red is not the color of the others")
        before = await pg.evaluate(CARDS)
        check(before.index("late") < before.index("start") < before.index("tomorrow") < before.index("week"), f"the order of always: late, Comece por aqui, then the later ones ({before})")
        await pg.screenshot(path=f"{SP}/shots/rvag-agora-390.png", full_page=True)

        # Ordem dos cartões
        btn = a.locator(".now-order")
        check(await btn.inner_text() == "Ordem dos cartões", "Ordem dos cartões at the end of Agora")
        await btn.click(); await pg.wait_for_timeout(400)
        sheet = a.locator(".sheet")
        rows = [" ".join(t.split()) for t in await sheet.locator(".nc-row").all_inner_texts()]
        check(rows[0] == "Atrasados" and rows[2] == "Comece por aqui" and len(rows) in (6, 7) and not any(r.startswith("Compras") for r in rows), f"every card in the sheet, no Compras (2.106.0) ({rows})")
        check("Sem nada agora" in " ".join(rows), "the ones with nothing now say so")
        # 2.165.3 (o dono: «também deve ter o botão voltar ao original, o mesmo do resolvia»): always there; disabled in the order of always
        check(await sheet.locator(".now-reset:disabled").count() == 1, "Voltar à ordem de sempre there, disabled in the order of always")
        # 2.165.3 (o dono: «No resolvia também opção de inativar um card»): the switch Mostrar on each card
        check(await sheet.locator(".nc-row input[aria-label^='Mostrar ']").count() == len(rows) and await sheet.locator(".nc-row input[aria-label^='Mostrar ']:checked").count() == len(rows),
              "each card with the switch Mostrar, on")
        # 2.117.0: arrastar e soltar pela alça, no lugar do Subir e do Descer
        check(await sheet.locator(".nc-row .grip").count() == len(rows) and await sheet.get_by_role("button", name="Subir Atrasados").count() == 0, "each card with the grip to drag, no Subir and Descer (2.117.0)")
        await pg.screenshot(path=f"{SP}/shots/rvag-ordem-390.png")
        grip = await sheet.locator(".nc-row[data-card=start] .grip").bounding_box()
        top = await sheet.locator(".nc-row").first.bounding_box()
        await pg.mouse.move(grip["x"] + grip["width"] / 2, grip["y"] + grip["height"] / 2); await pg.mouse.down()
        await pg.mouse.move(grip["x"] + grip["width"] / 2, top["y"] + 4, steps=14); await pg.mouse.up()
        await sheet.locator(".nc-row").first.and_(sheet.locator("[data-card=start]")).wait_for()
        rows = [" ".join(t.split()).split(" Sem")[0] for t in await sheet.locator(".nc-row").all_inner_texts()]
        check(rows[:3] == ["Comece por aqui", "Atrasados", "Hoje"], f"Comece por aqui went to the top ({rows[:3]})")
        check(await sheet.locator(".now-reset:enabled").count() == 1, "Voltar à ordem de sempre can be pressed")
        prefs = (await ws({"type": "resolvia/prefs/get"}))["app"].get("now_order") or {}
        check(len(prefs) == 1 and list(prefs.values())[0][:2] == ["start", "late"], f"kept in the app, for this person ({prefs})")
        # the Back of the phone closes the sheet
        await pg.go_back(); await pg.wait_for_timeout(400)
        check(await sheet.count() == 0 and await a.locator(".page-title").inner_text() == "Agora", "Back closes the sheet and stays on Agora")
        after = await pg.evaluate(CARDS)
        check(after[0] == "start" and after.index("start") < after.index("late"), f"Agora in the new order ({after})")
        await pg.reload(); await pg.wait_for_timeout(1300)
        check((await pg.evaluate(CARDS))[0] == "start", "the order stays after a reload")
        await a.locator(".now-order").click(); await pg.wait_for_timeout(300)
        await a.locator(".sheet .now-reset").click(); await pg.wait_for_timeout(400)
        check(await a.locator(".sheet .now-reset:disabled").count() == 1 and "now_order" not in (await ws({"type": "resolvia/prefs/get"}))["app"], "Voltar à ordem de sempre: the order of always, the button disabled")
        # 2.165.3: Mostrar off: the card leaves Agora, muted in the sheet, kept for this person; Voltar à ordem de sempre keeps it hidden
        await a.locator(".sheet input[aria-label='Mostrar Atrasados']").uncheck(); await pg.wait_for_timeout(500)
        check(await a.locator(".sheet .nc-row.off[data-card=late]").count() == 1, "the hidden card muted in the sheet")
        hid = (await ws({"type": "resolvia/prefs/get"}))["app"].get("now_hidden") or {}
        check(len(hid) == 1 and list(hid.values())[0] == ["late"], f"kept in the app, for this person ({hid})")
        await pg.screenshot(path=f"{SP}/shots/rvag-ordem-mostrar-390.png")
        await a.locator(".sheet .icon-btn[aria-label=Fechar]").click(); await pg.wait_for_timeout(400)
        check("late" not in await pg.evaluate(CARDS), f"Atrasados off: not in Agora ({await pg.evaluate(CARDS)})")
        await pg.reload(); await pg.wait_for_timeout(1300)
        check("late" not in await pg.evaluate(CARDS), "still off after a reload")
        await a.locator(".now-order").click(); await pg.wait_for_timeout(300)
        await a.locator(".sheet input[aria-label='Mostrar Atrasados']").check(); await pg.wait_for_timeout(500)
        check("now_hidden" not in (await ws({"type": "resolvia/prefs/get"}))["app"], "on again: nothing hidden")
        await a.locator(".sheet .icon-btn[aria-label=Fechar]").click(); await pg.wait_for_timeout(400)
        check((await pg.evaluate(CARDS))[0] == "late", "Agora back in the order of always, with Atrasados")

        # Verificar de novo at the width of the card on the phone (2.65: of the box under Usar IA, where it is)
        await a.evaluate("(el) => el._go('/config')"); await pg.wait_for_timeout(900)
        w = await pg.evaluate(WIDTHS, ".ai-actions .btn")
        check(w and all(abs(x - y) <= 4 for x, y in w), f"390 px: Verificar de novo at the width of the card ({w})")
        await a.locator(".ai-actions .btn").first.scroll_into_view_if_needed()
        await pg.screenshot(path=f"{SP}/shots/rvag-verificar-390.png")

        # the text fields keep the size the person left them; the box of the Conversa grows by itself
        await a.evaluate("(el) => el._go('')"); await pg.wait_for_timeout(500)
        await a.locator("nav .tab.fab").click(); await pg.wait_for_timeout(500)
        await a.evaluate("(el) => { el._isHaAndroid = () => true; el.requestUpdate(); }"); await pg.wait_for_timeout(300)  # as in the Home Assistant app
        sheet_txt = await a.locator(".sheet").inner_text()
        check("uma foto por vez" not in sheet_txt, "no note about the gallery of the Home Assistant app (2.61.0)")
        notes = a.locator(".sheet textarea[placeholder='O que precisa ser resolvido?']")
        check(await notes.evaluate("(e) => getComputedStyle(e).resize") == "vertical", "Item: can be enlarged")
        await notes.evaluate("(e) => { e.style.height = '220px'; }"); await pg.wait_for_timeout(700)
        await pg.go_back(); await pg.wait_for_timeout(400)
        await a.locator("nav .tab.fab").click(); await pg.wait_for_timeout(500)
        h = await a.locator(".sheet textarea[placeholder='O que precisa ser resolvido?']").evaluate("(e) => Math.round(parseFloat(e.style.height))")
        check(h == 220, f"opened again, the size it was left ({h})")
        stored = await pg.evaluate("Object.keys(localStorage).filter((k) => k.startsWith('textareas:'))")
        check(stored == ["textareas:ResolvIA:O que precisa ser resolvido?"], f"kept in the device, with the name of the app ({stored})")
        await pg.go_back(); await pg.wait_for_timeout(400)
        # the box of the Conversa grows by itself: not resized by hand
        await a.evaluate("(el) => el._openChat()"); await pg.wait_for_timeout(400)
        box = a.locator(".chat-input textarea")
        if await box.count():
            check(await box.evaluate("(e) => getComputedStyle(e).resize") == "none", "the Conversa box stays out")
        await ctx.close()

        # the computer: Verificar de novo with 280 px (2.109.0), Agora in the side bar
        ctx = await b.new_context(viewport={"width": 1280, "height": 900}, color_scheme="light", timezone_id=TZ)
        await ctx.add_init_script("try{localStorage.setItem('resolvia-mais-detalhes','true')}catch(e){}")  # 2.183.0: o Novo item com o Mais detalhes aberto
        ctx.set_default_timeout(8000)
        pg = await ctx.new_page()
        pg.on("pageerror", lambda e: errs.append(str(e)))
        a = pg.locator("resolvia-panel")
        await pg.goto(URL); await pg.wait_for_timeout(1300)
        links = [t.strip().split("\n")[0] for t in await a.locator(".side-link").all_inner_texts()]
        check(links == ["Agora", "Tarefas", "Catálogo", "Gráficos", "Relatório", "Mais"], f"the side bar: Agora first; 2.109.0: Gráficos and Relatório; 2.112.0: Minhas listas ({links})")
        await pg.screenshot(path=f"{SP}/shots/rvag-agora-pc.png")
        await a.evaluate("(el) => el._go('/config')"); await pg.wait_for_timeout(900)
        w = await pg.evaluate(WIDTHS, ".ai-actions .btn")
        check(w and all(x == 280 for x, _ in w), f"computer: Verificar de novo with 280 px, like the other buttons (2.109.0) ({w})")
        check(not errs, f"no page errors {errs[:3]}")
        await b.close()
try:
    asyncio.run(main())
finally:
    app.terminate(); fake.terminate()
print(f"{passed} checks passed" if not failed else f"{len(failed)} FAILED, {passed} passed")
