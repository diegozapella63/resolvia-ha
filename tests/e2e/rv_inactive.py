# ResolvIA 2.25.0: Mais › Listas: the lists turned off go last (2.153.0: the Ativas and Inativas cards); Dados: buttons of the same size.
import os as _os
CRONOLOGIA = _os.environ.get("E2E_CRONOLOGIA", "")
RESOLVIA = _os.environ.get("E2E_RESOLVIA", "")
GERENCIA = _os.environ.get("E2E_GERENCIA", "")
INVENTARIA = _os.environ.get("E2E_INVENTARIA", "")
FIX = _os.path.join(_os.path.dirname(_os.path.abspath(__file__)), "fixtures")
import asyncio, json, os, subprocess, time, shutil
from playwright.async_api import async_playwright
SP = _os.environ["E2E_TMP"]; REPO = RESOLVIA
DATA, SHARE = f"{SP}/rvi-data", f"{SP}/rvi-share"
for d in (DATA, SHARE): shutil.rmtree(d, ignore_errors=True)
os.makedirs(SHARE); os.makedirs(DATA)
n_ok, failed = 0, []
def check(c, label):
    global n_ok
    print(("PASS " if c else "FAIL ") + label, flush=True)
    if c: n_ok += 1
    else: failed.append(label)
fake = subprocess.Popen(["node", f"{REPO}/dev/fake-ha.mjs"], env=dict(os.environ, FAKE_HA_TOKEN="test", FAKE_HA_PORT="8123", TZ="America/Sao_Paulo"), stdout=subprocess.DEVNULL, stderr=subprocess.STDOUT)
time.sleep(0.6)
app = subprocess.Popen(["node", f"{REPO}/resolvia/rootfs/app/server.js"], env=dict(os.environ, TZ="America/Sao_Paulo", RESOLVIA_DEV="1", HA_WS_URL="ws://127.0.0.1:8123/api/websocket", HA_REST_URL="http://127.0.0.1:8123/api", HA_TOKEN="test", DATA_DIR=DATA, SHARE_DIR=SHARE, PORT="8099"), stdout=open(f"{SP}/rvi_app.log", "w"), stderr=subprocess.STDOUT)
time.sleep(1.2)
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={"width": 390, "height": 844}, device_scale_factor=2, color_scheme="dark")
        pg.set_default_timeout(8000)
        errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto("http://127.0.0.1:8099/?aba=listas"); await pg.wait_for_timeout(2000)
        a = pg.locator("resolvia-panel")
        await a.locator(".tab", has_text="Mais").click(); await pg.wait_for_timeout(300)
        await a.locator(".more-row", has_text="Listas").click(); await pg.wait_for_timeout(500)
        # 2.153.0 (o dono: "a parte Inativas deve ser um card separado embaixo… cards de nome 'Ativos' e outro 'Inativos'"):
        # o cartão Ativas e, embaixo, o Inativas, fechado de início; o Abrir tudo ao lado do Procurar vale para os dois
        ativas, inativas = a.locator("#listas-ativas"), a.locator("#listas-inativas")
        async def labels(card):
            return [t.strip() for t in await card.locator(".row .label").all_inner_texts()]
        async def state(card):
            return await card.locator(".row").evaluate_all("(els) => els.filter((e) => e.querySelector('input')).map((e) => [e.querySelector('.label').textContent.trim(), e.querySelector('input').checked])")
        st = await state(ativas); print("START:", st)
        check(await inativas.count() == 0, "with every list on, no Inativas card")
        # turn Casa off: it leaves Ativas, the Inativas card appears below, closed
        await ativas.locator("input[aria-label='Mostrar Casa']").click(); await pg.wait_for_timeout(800)
        st = await state(ativas); print("AFTER:", st)
        check(all(on for _, on in st) and "Casa" not in [n for n, _ in st], f"only the active ones in Ativas ({st})")
        check(await inativas.count() == 1, "the Inativas card appears")
        heads = [t.strip() for t in await a.locator(".lists-panel > .mais-head h2").all_inner_texts()]
        check(heads == ["Ativas", "Inativas"], f"two cards, Ativas then Inativas ({heads})")
        check(await inativas.locator(".mh-count").inner_text() == "1", "with how many")
        below = await a.evaluate("(el) => { const r = el.shadowRoot; const x = r.querySelector('#listas-ativas').getBoundingClientRect(), y = r.querySelector('#listas-inativas').getBoundingClientRect(); return y.top >= x.bottom; }")
        check(below, "Inativas below Ativas")
        head = inativas.locator(":scope > .mais-head")
        check(await head.get_attribute("aria-expanded") == "false" and not await inativas.locator(".row").first.is_visible(), "Inativas closed at first")
        await pg.screenshot(path=f"{SP}/shots/rvi-closed.png")
        # the Fechar tudo next to the search (Ativas open) closes both; then Abrir tudo opens both
        dobrar = a.locator(".busca-linha > .dobrar-tudo")
        check(await dobrar.is_visible() and "Fechar tudo" in await dobrar.inner_text(), f"Fechar tudo next to Procurar, with Ativas open ({await dobrar.inner_text()})")
        await dobrar.click(); await pg.wait_for_timeout(300)
        check(await a.locator(".lists-panel > .mais-head[aria-expanded='true']").count() == 0, "Fechar tudo closes both")
        check("Abrir tudo" in await dobrar.inner_text(), "now Abrir tudo")
        await dobrar.click(); await pg.wait_for_timeout(300)
        check(await head.get_attribute("aria-expanded") == "true" and await inativas.locator("input[aria-label='Mostrar Casa']").is_visible(), "Abrir tudo: Inativas open, with Casa")
        await pg.screenshot(path=f"{SP}/shots/rvi-open.png")
        # closed, searching opens the Inativas with the match
        await head.click(); await pg.wait_for_timeout(200)
        await a.locator("#busca-listas").fill("casa"); await pg.wait_for_timeout(300)
        check(await inativas.locator("input[aria-label='Mostrar Casa']").is_visible(), "searching: the Inativas card open with the match")
        await a.locator(".busca-x").click(); await pg.wait_for_timeout(300)
        # turn it back on: it goes back to Ativas and the Inativas card leaves
        await head.click(); await pg.wait_for_timeout(200)
        await a.locator("input[aria-label='Mostrar Casa']").click(); await pg.wait_for_timeout(800)
        check("Casa" in await labels(ativas) and await inativas.count() == 0, "on again: back in Ativas")
        # Dados: the buttons of the same size, lined up (‹ Mais › Configurações › Dados)
        await a.locator(".uplink", has_text="Mais").click(); await pg.wait_for_timeout(400)
        await a.locator(".more-row", has_text="Configurações").click(); await pg.wait_for_timeout(400)
        await pg.get_by_role("tab", name="Dados", exact=True).click(); await pg.wait_for_timeout(600)
        boxes = []
        # 2.107.1: Criar backup and Ver backups side by side, of the same size (a grid of two columns)
        dois = [await a.locator("#dados .sec-actions.two .btn").nth(i).bounding_box() for i in range(2)]
        check(abs(dois[0]["width"] - dois[1]["width"]) <= 1 and abs(dois[0]["y"] - dois[1]["y"]) <= 1 and dois[1]["x"] > dois[0]["x"] + dois[0]["width"],
              f"Criar backup and Ver backups side by side, the same width ({[(round(x['x']), round(x['width'])) for x in dois]})")
        for sel in ["#dados .opts .btn", "#dados .sec-actions:not(.two) .btn"]:
            loc = a.locator(sel)
            for i in range(await loc.count()):
                boxes.append(await loc.nth(i).bounding_box())
        ws = [round(x["width"]) for x in boxes]; xs = [round(x["x"]) for x in boxes]
        print("WIDTHS:", ws, "XS:", xs)
        check(len(boxes) >= 6 and max(ws) - min(ws) <= 1, f"all the same width ({ws})")
        check(max(xs) - min(xs) <= 1, f"all lined up ({xs})")
        hs = [round(x["height"]) for x in boxes]
        check(min(hs) >= 48 and max(hs) - min(hs) <= 1 and min(ws) >= 300, f"2.55: like the GerencIA, the width of the card on the phone and the same height ({ws[0]}x{hs})")
        await a.locator("#dados .opts").scroll_into_view_if_needed()
        await pg.screenshot(path=f"{SP}/shots/rvi-dados.png")
        await pg.set_viewport_size({"width": 1280, "height": 900}); await pg.wait_for_timeout(600)
        bx = [await a.locator("#dados .opts .btn").nth(i).bounding_box() for i in range(3)]
        check(max(x["x"] for x in bx) - min(x["x"] for x in bx) <= 1 and max(x["width"] for x in bx) - min(x["width"] for x in bx) <= 1, f"computer: same width, on the right ({[(round(x['x']), round(x['width'])) for x in bx]})")
        await pg.screenshot(path=f"{SP}/shots/rvi-dados-desk.png")
        # 2.148.0: em Minhas listas, as inativas não aparecem mais (ficam apenas em Mais › Listas)
        await pg.set_viewport_size({"width": 390, "height": 844}); await pg.wait_for_timeout(400)
        await a.evaluate("(el) => { const l = el._L.find((x) => x.name === 'Casa'); return el._saveListPrefs(l.id, { hidden: true }); }"); await pg.wait_for_timeout(600)
        await a.locator(".tab", has_text="Catálogo").click(); await pg.wait_for_timeout(600)
        cards = await a.locator(".groups .list-card .lc-title").all_inner_texts()
        check(cards and "Casa" not in cards, f"Listas: Casa not among the active ones ({cards})")
        check(await a.locator(".inact-grp").count() == 0, "Listas: sem seção Inativas em Minhas listas")
        await pg.screenshot(path=f"{SP}/shots/rvi-listas.png")
        check(not errs, f"no page errors {errs[:2]}")
        await b.close()
try: asyncio.run(main())
finally:
    app.kill(); fake.kill()
print(f"{n_ok} checks passed" + (f", FAILED: {failed}" if failed else ""))
