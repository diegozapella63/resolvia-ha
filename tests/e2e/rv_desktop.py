# ResolvIA 2.16.0: on the computer (1000 px or more), the sidebar takes the place of the bottom tabs.
import os as _os
CRONOLOGIA = _os.environ.get("E2E_CRONOLOGIA", "")
RESOLVIA = _os.environ.get("E2E_RESOLVIA", "")
GERENCIA = _os.environ.get("E2E_GERENCIA", "")
INVENTARIA = _os.environ.get("E2E_INVENTARIA", "")
FIX = _os.path.join(_os.path.dirname(_os.path.abspath(__file__)), "fixtures")
import asyncio, subprocess, os, json, time, shutil
from playwright.async_api import async_playwright
SP = _os.environ["E2E_TMP"]; REPO = RESOLVIA
DATA, SHARE = f"{SP}/rvdk-data", f"{SP}/rvdk-share"
for d in (DATA, SHARE): shutil.rmtree(d, ignore_errors=True)
os.makedirs(SHARE); os.makedirs(DATA)
fake = subprocess.Popen(["node", f"{REPO}/dev/fake-ha.mjs"], env=dict(os.environ, FAKE_HA_TOKEN="test", FAKE_HA_PORT="8123", TZ="America/Sao_Paulo"), stdout=subprocess.DEVNULL, stderr=subprocess.STDOUT)
time.sleep(0.6)
app = subprocess.Popen(["node", f"{REPO}/resolvia/rootfs/app/server.js"], env=dict(os.environ, TZ="America/Sao_Paulo", RESOLVIA_DEV="1", HA_WS_URL="ws://127.0.0.1:8123/api/websocket", HA_REST_URL="http://127.0.0.1:8123/api", HA_TOKEN="test", DATA_DIR=DATA, SHARE_DIR=SHARE, PORT="8099"), stdout=subprocess.DEVNULL, stderr=subprocess.STDOUT)
time.sleep(1.2)
n_ok, failed = 0, []
def check(c, label):
    global n_ok
    print(("PASS " if c else "FAIL ") + label, flush=True)
    if c: n_ok += 1
    else: failed.append(label)
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={"width": 1200, "height": 800})
        pg.set_default_timeout(8000)
        errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto("http://127.0.0.1:8099/?aba=listas"); await pg.wait_for_timeout(1800)
        a = pg.locator("resolvia-panel"); side = a.locator("aside.side")
        check(await side.is_visible() and not await a.locator("nav .tabs").is_visible(), "1200 px: sidebar, no bottom tabs")
        links = [t.strip() for t in await side.locator(".side-link > span:not(.side-badge)").all_inner_texts()]
        check(links == ["Agora", "Buscar", "Minhas listas", "Gráficos", "Relatório", "Mais"], f"the sections, Sugestões first and Buscar by it (2.50.0); Gráficos and Relatório (2.109.0); Minhas listas (2.112.0) ({links})")
        badge = side.locator(".side-link", has_text="Agora").locator(".side-badge")
        check(await badge.count() == 1 and int(await badge.inner_text()) > 0, "Sugestões with the badge of late and today")
        names = [t.strip() for t in await side.locator(".side-list .sl-name").all_inner_texts()]
        home_names = [t.strip() for t in await a.locator(".list-card .lc-title").all_inner_texts()]
        check(names and sorted(names) == sorted(home_names), f"the lists, as on the home ({names})")
        nums = [t.strip() for t in await side.locator(".side-list .sl-num").all_inner_texts()]
        check(all(n.isdigit() or n == "" for n in nums), f"each with what is left ({nums})")
        # 2.120.0 (o dono: "se ter só uma lista o procurar vai ficar visivel? se não, pode alterar e deixar visivel"): o
        # Procurar à vista, também quando só uma lista aparece
        check(await side.locator(".side-busca input").is_visible(), "the Procurar of the lists")
        await a.evaluate("el => { const v = el._visible.bind(el); el._visible = () => v().slice(0, 1); el.requestUpdate(); }"); await pg.wait_for_timeout(300)
        check(await side.locator(".side-list").count() == 1 and await side.locator(".side-busca input").is_visible(), "one list: the Procurar still there")
        await a.evaluate("el => { delete el._visible; el.requestUpdate(); }"); await pg.wait_for_timeout(300)
        check(not await a.locator(".eyebrow .brand").first.is_visible(), "the page header leaves the name to the sidebar")
        # a list
        first = side.locator(".side-list").first
        await first.click(); await pg.wait_for_timeout(700)
        check(await first.get_attribute("aria-current") == "page" and await side.locator(".side-link[aria-current='page']").count() == 0, "the list is the current one")
        check(names[0] in await a.locator(".page h1").first.inner_text(), "and it opens")
        # 2.111.0 (o dono: "aqui também considerar 2 colunas"): os itens da lista em duas colunas
        cols = await a.locator(".page > .panel.items").first.evaluate("e => getComputedStyle(e).gridTemplateColumns")
        check(len(cols.split()) == 2, f"the items of the list in two columns ({cols})")
        # in a list, the box at the top adds to it
        await a.evaluate("(el, t) => el._call('add_item', { item: t }, el._view().id)", "Comprar lâmpada"); await pg.wait_for_timeout(1000)
        check("Comprar lâmpada" in await a.locator(".page").first.inner_text(), "the item goes to the list")
        # Adicionar item at the top right (like the InventarIA): a window in the middle
        check(await side.locator(".side-add").count() == 0, "no Adicionar on the sidebar: it is at the top right")
        await side.locator(".side-link", has_text="Listas").click(); await pg.wait_for_timeout(600)
        # 2.112.0: o Adicionar item é o laranja (.btn.nova)
        await a.locator(".top-acts .btn.nova", has_text="Adicionar item").click(); await pg.wait_for_timeout(600)
        sh = await a.locator(".sheet").bounding_box()
        check(sh and sh["y"] > 10 and abs((sh["x"] + sh["width"] / 2) - (272 + (1200 - 272) / 2)) < 4, f"Adicionar opens in the middle ({sh})")
        await a.locator(".sheet .icon-btn[aria-label='Fechar']").first.click(); await pg.wait_for_timeout(400)
        # home like the InventarIA: numbers beside the notebook, sections instead of cards, groups side by side
        check(await a.locator(".home-top .facts").is_visible() and await a.locator(".facts .fact-row").count() >= 3, "the numbers beside the notebook")
        late = await a.locator(".fact-row", has_text="Atrasados").inner_text()
        check("Pagar conta de luz" in late, f"Atrasados names the first late item ({late.splitlines()})")
        # 2.97.0: the notebook page went to Agora; in Listas, only the numbers
        check(await a.locator(".home-top .hero").count() == 0, "Listas: no notebook page")
        bg = await a.locator(".panel.grp").first.evaluate("e => getComputedStyle(e).backgroundColor")
        bd = await a.locator(".panel.grp").first.evaluate("e => getComputedStyle(e).borderTopWidth")
        check(bg not in ("rgba(0, 0, 0, 0)", "transparent") and bd == "1px", f"2.109.0 (o PADROES.md): each section a card on the computer too ({bg}, {bd})")
        check(await a.locator(".grp-head h2").first.evaluate("e => parseFloat(getComputedStyle(e).fontSize)") >= 24, "big section titles")
        # 2.111.0 (o dono: "aqui nas listas também"): os grupos um embaixo do outro, as listas e os números em duas colunas
        g = await a.locator(".panel.grp").first.evaluate("e => getComputedStyle(e).gridTemplateColumns")
        check(len(g.split()) == 2, f"each group with its lists in two columns ({g})")
        f = await a.locator(".facts").evaluate("e => getComputedStyle(e).gridTemplateColumns")
        check(len(f.split()) == 2, f"the numbers in two columns ({f})")
        acts = [t.strip() for t in await a.locator(".top-acts .btn").all_inner_texts()]
        check(acts[-1] == "Adicionar item" and await a.locator(".top-acts .mic-top:not(.chat-top)").count() == 1, f"top right: Falar and the actions ({acts})")
        # 2.121.0 (o dono: "pode tirar o botão ler com IA, o adicionar item já tem o mesmo recurso")
        check(not any("Ler com IA" in t for t in acts), f"no Ler com IA at the top ({acts})")
        await pg.screenshot(path=f"{SP}/shots/rvdk-home.png")
        # sections
        await side.locator(".side-link", has_text="Buscar").click(); await pg.wait_for_timeout(500)
        check("Buscar" in await side.locator(".side-link[aria-current='page']").inner_text(), "Buscar")
        await side.locator(".side-link", has_text="Mais").click(); await pg.wait_for_timeout(500)
        check("Mais" in await side.locator(".side-link[aria-current='page']").inner_text(), "Mais")
        check((await side.locator(".side-foot").inner_text()).startswith("ResolvIA 2."), "the version at the bottom")
        # the phone stays the same
        await pg.set_viewport_size({"width": 390, "height": 844}); await pg.wait_for_timeout(500)
        check(not await side.is_visible() and await a.locator("nav .tabs").is_visible(), "390 px: no sidebar, the bottom tabs")
        check((await a.locator("main").bounding_box())["x"] == 0, "390 px: the page uses the whole width")
        await a.locator(".tab", has_text="Listas").click(); await pg.wait_for_timeout(600)
        check(not await a.locator(".facts").is_visible() and not await a.locator(".top-acts").is_visible(), "390 px: no numbers beside, no top actions")
        check(await a.locator(".head-row > .mic-top:not(.chat-top)").is_visible(), "390 px: Falar by the title, as before")
        bg = await a.locator(".panel").first.evaluate("e => getComputedStyle(e).backgroundColor")
        check(bg not in ("rgba(0, 0, 0, 0)", "transparent"), f"390 px: the cards, as before ({bg})")
        check(not errs, f"no page errors {errs}")
        await b.close()
try: asyncio.run(main())
finally:
    fake.kill(); app.kill()
print(f"{n_ok} checks passed" + (f", FAILED: {failed}" if failed else ""))
