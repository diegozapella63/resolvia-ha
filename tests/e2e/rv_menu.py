# ResolvIA 2.37.0: Mais is a menu, like the InventarIA: Listas, Gráficos (2.39) and, last, Configurações (with the tabs
# Integrações, Dados, Aparência, Opções; since 2.38 Repetição is in Opções, with Prazos and Exibição). Each row opens its screen with "‹ Mais"; ‹ Mais, the phone's Back, Mais in
# the bar and the swipe to the right go back to the menu; the bar keeps Mais lit; the addresses of the old tabs
# (/mais/dados...) land on the new place; Mais has the three dots; nothing wider than the screen, 320 px to the
# computer, light and dark.
import os as _os
CRONOLOGIA = _os.environ.get("E2E_CRONOLOGIA", "")
RESOLVIA = _os.environ.get("E2E_RESOLVIA", "")
GERENCIA = _os.environ.get("E2E_GERENCIA", "")
INVENTARIA = _os.environ.get("E2E_INVENTARIA", "")
import asyncio, os, subprocess, time, shutil
from playwright.async_api import async_playwright
SP = _os.environ["E2E_TMP"]; REPO = RESOLVIA
HA_PORT = _os.environ.get("E2E_HA_PORT", "8123")
APP_PORT = _os.environ.get("E2E_APP_PORT", "8099")
URL = f"http://127.0.0.1:{APP_PORT}/"
LISTAS = URL + "?aba=listas"  # 2.48.0: the app opens on Sugestões; these checks start on Listas
DATA, SHARE = f"{SP}/rvmn-data", f"{SP}/rvmn-share"
for d in (DATA, SHARE): shutil.rmtree(d, ignore_errors=True); os.makedirs(d)
n_ok, failed = 0, []
def check(c, label):
    global n_ok
    print(("PASS " if c else "FAIL ") + label, flush=True)
    if c: n_ok += 1
    else: failed.append(label)
fake = subprocess.Popen(["node", f"{REPO}/dev/fake-ha.mjs"], env=dict(os.environ, FAKE_HA_TOKEN="test", FAKE_HA_PORT=HA_PORT, TZ="America/Sao_Paulo"), stdout=subprocess.DEVNULL, stderr=subprocess.STDOUT)
time.sleep(0.6)
app = subprocess.Popen(["node", f"{REPO}/resolvia/rootfs/app/server.js"], env=dict(os.environ, TZ="America/Sao_Paulo", RESOLVIA_DEV="1", HA_WS_URL=f"ws://127.0.0.1:{HA_PORT}/api/websocket", HA_TOKEN="test", DATA_DIR=DATA, SHARE_DIR=SHARE, PORT=APP_PORT), stdout=open(f"{SP}/rvmn_app.log", "w"), stderr=subprocess.STDOUT)
time.sleep(1.2)

# what goes past the right edge of the screen (a row of tabs that scrolls sideways is fine)
OVER = """(el) => {
  const W = window.innerWidth, bad = [];
  for (const e of el.renderRoot.querySelectorAll("main *")) {
    if (e.closest(".more-tabs")) continue;
    const r = e.getBoundingClientRect();
    if (r.width && r.right > W + 1) bad.push(e.tagName.toLowerCase() + "." + [...e.classList].join(".") + " " + Math.round(r.right));
  }
  if (document.documentElement.scrollWidth > W) bad.push("page " + document.documentElement.scrollWidth);
  return bad.slice(0, 4);
}"""

# 2.125.1: where each row of the menu Mais starts and ends (the thin line above it, or the top of the card past its
# padding, and the line below it, or the bottom of the card before its padding), where its content (the icon and the
# text) is, and the padding of the card above the first row and below the last
MENU_GEO = """(el) => {
  const card = el.renderRoot.querySelector(".more-menu");
  const c = card.getBoundingClientRect(), cs = getComputedStyle(card);
  const px = (v) => parseFloat(v) || 0;
  const top = c.top + px(cs.borderTopWidth) + px(cs.paddingTop), bottom = c.bottom - px(cs.borderBottomWidth) - px(cs.paddingBottom);
  const rows = [...card.querySelectorAll(".more-row")].filter((r) => r.offsetParent);
  return { pad: [px(cs.paddingTop), px(cs.paddingBottom)], rows: rows.map((r, k) => {
    const b = r.getBoundingClientRect();
    const ic = r.querySelector(".mais-ic").getBoundingClientRect(), mb = r.querySelector(".mb").getBoundingClientRect();
    const sep1 = k ? b.top + px(getComputedStyle(r).borderTopWidth) : top;
    const sep2 = k < rows.length - 1 ? rows[k + 1].getBoundingClientRect().top : bottom;
    return { sep1, sep2, top: Math.min(ic.top, mb.top), bottom: Math.max(ic.bottom, mb.bottom) };
  }) };
}"""

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        ctx = await b.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=2, color_scheme="dark", has_touch=True)
        ctx.set_default_timeout(8000)
        pg = await ctx.new_page()
        errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.on("console", lambda m: m.type == "error" and errs.append(m.text))
        await pg.goto(URL); await pg.wait_for_timeout(1500)
        a = pg.locator("resolvia-panel")
        view = lambda: a.evaluate("(el) => el._view().name")
        path = lambda: pg.evaluate("() => (history.state && history.state.rvPath) || ''")
        depth = lambda: pg.evaluate("() => (history.state && history.state.rvDepth) || 0")
        lit = lambda: a.locator("nav .tab.on").inner_text()
        title = lambda: a.locator(".page-title").first.inner_text()
        rows = a.locator(".more-row")
        async def tab(name):
            await a.locator("nav .tab", has_text=name).click(); await pg.wait_for_timeout(450)
        async def go(p):
            await a.evaluate("(el, p) => el._go(p)", p); await pg.wait_for_timeout(500)

        # ---- the bar: Mais with the three dots
        check(await a.locator("nav .tab", has_text="Mais").locator("svg circle").count() == 3, "Mais in the bar: the three dots")

        # ---- the menu
        await tab("Mais")
        check(await view() == "more" and await path() == "/mais", f"Mais opens the menu ({await path()})")
        check((await title()).strip() == "Mais" and (await lit()).strip() == "Mais", "title Mais, Mais lit in the bar")
        titles = [t.strip() for t in await rows.locator("b").all_inner_texts()]
        check(titles == ["Listas", "Gráficos", "Relatório", "Configurações", "Sobre"], f"the rows: Listas, Gráficos, Relatório (2.45), Configurações and, last, Sobre ({titles})")
        lines = [t.strip() for t in await rows.locator(".mb > span").all_inner_texts()]
        check(lines == ["Nome, cor, ícone e quais aparecem.", "Itens pendentes por lista e prazo.", "O que falta fazer, para imprimir ou salvar em PDF.", "Integrações, dados e backup, aparência e opções.", "CorrerIA Code, os apps e o GitHub."], f"one short line each ({lines})")
        check(await rows.locator(".mais-ic svg").count() == 5 and await rows.locator("svg.chev").count() == 5, "each row: the icon in the soft square and the arrow")
        check(await a.locator(".more-tabs").count() == 0 and await a.locator(".uplink").count() == 0 and await a.locator(".mais-head").count() == 0, "the menu: no tabs, no settings, no ‹ Mais")
        xs = {round((await rows.nth(i).locator(".mb").bounding_box())["x"]) for i in range(5)}
        ws = {round((await rows.nth(i).bounding_box())["width"]) for i in range(5)}
        check(len(xs) == 1 and len(ws) == 1, f"the rows lined up, the same width ({xs}, {ws})")
        check("v2." in await a.locator(".foot").inner_text(), "the version at the bottom")
        # 2.165.2 (o dono: «O nome resolvia lá embaixo deve ficar com ia colorido igual o correria»): só o «IA», na cor da marca
        cor = await a.evaluate("""(el) => { const r = el.shadowRoot || el.renderRoot; const b = r.querySelector('.foot b'), ia = b && b.querySelector('.ia'), m = r.querySelector('.marca span');
  return ia ? { ia: getComputedStyle(ia).color, nome: getComputedStyle(b).color, marca: m ? getComputedStyle(m).color : '', texto: ia.textContent, todo: b.textContent } : null; }""")
        check(cor and cor["todo"] == "ResolvIA" and cor["texto"] == "IA" and cor["ia"] == cor["marca"] and cor["nome"] != cor["ia"], f"the «IA» of the name at the bottom in the color of the brand, the rest not ({cor})")
        await pg.screenshot(path=f"{SP}/shots/rvmn-menu-dark.png")

        # ---- each row opens its screen: ‹ Mais and Back return to the menu
        for i, (name, ttl, want) in [(0, ("listas", "Listas", "/listas")), (1, ("graficos", "Gráficos", "/graficos")), (3, ("config", "Configurações", "/config"))]:
            await rows.nth(i).click(); await pg.wait_for_timeout(500)
            check(await view() == name and await path() == want and (await title()).strip() == ttl, f"{ttl}: its own screen and title ({await path()})")
            up = a.locator(".brand-head .uplink")
            check(await up.count() == 1 and (await up.inner_text()).strip() == "Mais" and (await lit()).strip() == "Mais", f"{ttl}: ‹ Mais at the top, Mais still lit in the bar")
            await up.click(); await pg.wait_for_timeout(450)
            check(await view() == "more" and await depth() == 1, f"{ttl}: ‹ Mais goes back to the menu (one step back, nothing new in the history)")
            await rows.nth(i).click(); await pg.wait_for_timeout(450)
            await pg.go_back(); await pg.wait_for_timeout(450)
            check(await view() == "more", f"{ttl}: the phone's Back, the menu too")
        await pg.go_back(); await pg.wait_for_timeout(450)
        check(await view() == "home", "Back from the menu: the lists")

        # ---- Listas: what was in its tab
        await tab("Mais"); await rows.nth(0).click(); await pg.wait_for_timeout(450)
        txt = await a.locator("main .page").inner_text()
        check("Toque numa lista" not in txt and await a.locator(".lists-panel .row input[role=switch]").count() == 4, "Listas: every list with its switch; 2.104.0: without the hint (the line in the row says it)")
        check(await a.locator(".brand-head .status").count() == 0, "2.110.0: Listas without the line under the title")
        await pg.screenshot(path=f"{SP}/shots/rvmn-listas-dark.png")
        await a.locator(".uplink").click(); await pg.wait_for_timeout(400)

        # ---- Configurações › Opções: Prazos, Exibição, Quem faz (2.44.0) and Repetição together
        await rows.nth(3).click(); await pg.wait_for_timeout(450)
        await a.get_by_role("tab", name="Opções", exact=True).click(); await pg.wait_for_timeout(400)
        heads = [h.strip() for h in await a.locator("[role=tabpanel] .mais-head h2").all_inner_texts()]
        check(heads == ["Prazos", "Exibição", "Quem faz", "Repetição"], f"Opções: Prazos, Exibição, Quem faz and Repetição; the order of the Gráficos is in the Gráficos (2.165.2) ({heads})")
        check(await a.locator("input[aria-label='Observações']").count() == 1 and await a.locator("#quem-faz input[aria-label='Serviços externos']").count() == 1, "Opções: the switches Observações and Serviços externos")
        check(await a.locator("#repeticao input[aria-label='Repetir tarefas']").count() == 1, "Repetição: the switch")
        await pg.screenshot(path=f"{SP}/shots/rvmn-opcoes-dark.png")
        await pg.go_back(); await pg.wait_for_timeout(400)

        # ---- Configurações: the tabs that are settings
        await rows.nth(3).click(); await pg.wait_for_timeout(500)
        tabs = [t.strip() for t in await a.locator(".more-tabs button").all_inner_texts()]
        check(tabs == ["Integrações", "Dados", "Aparência", "Opções"], f"Configurações in tabs ({tabs})")
        check((await a.locator(".more-tabs button.on").inner_text()).strip() == "Integrações" and await a.locator("#leitura-ia").count() == 1, "it opens on Integrações")
        for t, want in [("Dados", "/config/dados"), ("Aparência", "/config/aparencia"), ("Opções", "/config/opcoes"), ("Integrações", "/config")]:
            await a.get_by_role("tab", name=t, exact=True).click(); await pg.wait_for_timeout(400)
            check(await path() == want and (await a.locator(".more-tabs button.on").inner_text()).strip() == t and (await lit()).strip() == "Mais", f"{t}: {want}, Mais lit")
        check(await depth() == 2, "the tabs replace each other in the history")
        await a.get_by_role("tab", name="Dados", exact=True).click(); await pg.wait_for_timeout(600)
        vers = await a.locator(".panel", has_text="Versões anteriores").first.locator(".panel-lead").inner_text()  # o Começar do zero também fala delas, depois
        check(vers == "O app guarda uma cópia sozinho enquanto você usa e antes de importar, restaurar ou começar do zero.", f"Versões anteriores: like the InventarIA ({vers})")
        await pg.go_back(); await pg.wait_for_timeout(450)
        check(await view() == "more", "Back from a tab of Configurações: the menu, not the tab before")

        # ---- the bar on a screen of Mais
        await rows.nth(0).click(); await pg.wait_for_timeout(450)
        await tab("Mais")
        check(await view() == "more" and await depth() == 1, "Mais in the bar on a screen of Mais: back to the menu")
        await rows.nth(3).click(); await pg.wait_for_timeout(450)
        await tab("Agora")
        check(await view() == "home" and await depth() == 0, "Sugestões in the bar on a screen of Mais: the start, the menu goes too")
        await tab("Mais"); await rows.nth(3).click(); await pg.wait_for_timeout(450)
        await tab("Catálogo")  # 2.163.4: a aba Listas virou Catálogo
        check(await view() == "lists" and await depth() == 1, "Catálogo in the bar on a screen of Mais: in the place of Mais")
        await tab("Mais"); await rows.nth(3).click(); await pg.wait_for_timeout(450)
        await tab("Tarefas")
        check(await view() == "search" and await depth() == 1, "Buscar in the bar on a screen of Mais: in the place of Mais")
        await pg.go_back(); await pg.wait_for_timeout(450)
        check(await view() == "home", "and Back from there: the start, not the menu")

        # ---- the addresses of the old tabs land on the new place
        for old, new, name in [("/mais/integracoes", "/config", "config"), ("/mais/ia", "/config", "config"), ("/mais/dados", "/config/dados", "config"),
                               ("/mais/aparencia", "/config/aparencia", "config"), ("/mais/opcoes", "/config/opcoes", "config"),
                               ("/mais/repeticoes", "/config/opcoes", "config"), ("/repeticoes", "/config/opcoes", "config")]:
            before = await depth()
            await go(old)
            on = (await a.locator(".more-tabs button.on").inner_text()).strip() if name == "config" else ""
            check(await path() == new and await view() == name and await depth() == before + 1, f"{old} → {new} {on}")
        await go("")

        # ---- light and dark, from 320 px to the computer: nothing wider than the screen
        await ctx.close()
        for scheme in ("light", "dark"):
            ctx = await b.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=2, color_scheme=scheme, has_touch=True)
            ctx.set_default_timeout(8000)
            pg = await ctx.new_page()
            pg.on("pageerror", lambda e: errs.append(str(e)))
            await pg.goto(URL); await pg.wait_for_timeout(1500)
            a = pg.locator("resolvia-panel")
            for w in (320, 390, 1200):
                await pg.set_viewport_size({"width": w, "height": 844 if w < 1000 else 820}); await pg.wait_for_timeout(300)
                for p in ("/mais", "/listas", "/graficos", "/config", "/config/dados", "/config/aparencia", "/config/opcoes", "/sobre"):
                    await a.evaluate("(el, p) => el._go(p)", p); await pg.wait_for_timeout(350)
                    over = await a.evaluate(OVER)
                    check(not over, f"{scheme} {w} px {p}: nothing past the edge {over}")
                    if p == "/mais":
                        # 2.117.0: com a barra lateral (1000 px ou mais), os Gráficos e o Relatório ficam só nela
                        want = 3 if w >= 1000 else 5
                        rows_on = await a.locator(".more-row:visible").count()
                        check(rows_on == want, f"{scheme} {w} px: the {want} rows of the menu on screen ({rows_on})")
                        # 2.125.1 (o dono: "a tela de mais do resolvia está com os caras desalinhados, veja… do correria,
                        # tudo alinhado certinho"): every row the same height, the icon and the text in its middle (the same
                        # space above and below, to the thin line or to the edge of the card), the card ending after the last
                        g = await a.evaluate(MENU_GEO)
                        alto = [round(r["sep2"] - r["sep1"], 1) for r in g["rows"]]
                        folga = [(round(r["top"] - r["sep1"], 1), round(r["sep2"] - r["bottom"], 1)) for r in g["rows"]]
                        # the same height for the same content (on the phone a long line can take two lines of text)
                        por_texto = {}
                        for r, h in zip(g["rows"], alto): por_texto.setdefault(round(r["bottom"] - r["top"]), []).append(h)
                        iguais = all(max(hs) - min(hs) <= 1 for hs in por_texto.values()) and (w < 1000 or len(por_texto) == 1)
                        check(iguais and all(abs(c - b_) <= 2 for c, b_ in folga), f"{scheme} {w} px: the rows of Mais the same height, the content in the middle ({alto}, {folga})")
                        check(g["pad"][0] == g["pad"][1] <= 8, f"{scheme} {w} px: the card of Mais ends right after the last row ({g['pad']})")
                    if p.startswith("/config"):
                        check(await a.locator(".more-tabs button:visible").count() == 4 and await a.locator(".uplink:visible").count() == 1, f"{scheme} {w} px {p}: ‹ Mais and the four tabs on screen")
                    if w >= 1000:
                        # 2.109.0: os Gráficos têm a linha deles na barra lateral
                        cur = await a.locator(".side-link[aria-current='page']").inner_text()
                        lit_want = "Gráficos" if p == "/graficos" else "Mais"
                        check(cur.strip() == lit_want, f"{scheme} computer {p}: {lit_want} lit in the sidebar ({cur.strip()})")
                    shot = {(390, "/mais"): "menu", (390, "/config"): "config", (390, "/listas"): "listas", (320, "/config/dados"): "dados-320", (320, "/mais"): "menu-320", (1200, "/mais"): "menu-pc", (1200, "/config"): "config-pc", (390, "/graficos"): "graficos"}.get((w, p))
                    if shot: await pg.screenshot(path=f"{SP}/shots/rvmn-{shot}-{scheme}.png")
                await a.evaluate("(el) => el._go('')")
            await ctx.close()
        check(not errs, f"no page errors {errs[:3]}")
        await b.close()
try: asyncio.run(main())
finally:
    app.kill(); fake.kill()
print(f"{n_ok} checks passed" if not failed else f"{len(failed)} FAILED, {n_ok} passed")
