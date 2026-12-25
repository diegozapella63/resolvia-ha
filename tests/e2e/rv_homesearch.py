# ResolvIA 2.17.0: Buscar on the home (like the InventarIA), the cursor in Buscar on the computer, "/" opens it;
# Sugestões fills its top in the order of the list when the items are new (one list, no ages yet).
import os as _os
CRONOLOGIA = _os.environ.get("E2E_CRONOLOGIA", "")
RESOLVIA = _os.environ.get("E2E_RESOLVIA", "")
GERENCIA = _os.environ.get("E2E_GERENCIA", "")
INVENTARIA = _os.environ.get("E2E_INVENTARIA", "")
FIX = _os.path.join(_os.path.dirname(_os.path.abspath(__file__)), "fixtures")
import asyncio, subprocess, os, json, time, shutil
from playwright.async_api import async_playwright
SP = _os.environ["E2E_TMP"]; REPO = RESOLVIA
DATA, SHARE = f"{SP}/rvhs-data", f"{SP}/rvhs-share"
for d in (DATA, SHARE): shutil.rmtree(d, ignore_errors=True)
os.makedirs(SHARE); os.makedirs(DATA)
# only Casa on the start screen, deadlines off (the Sugestões tab); 2.106.0: the shopping lists are lists like the
# others (their items go to the Comece por aqui too), so they are hidden here, for one list of new items
json.dump({"version": 1, "prefs": {"lists": {"todo.analise_dos_dispositivos_problem_list": {"hidden": True}, "todo.notas_e_rotinas_do_alexa_to_do_list": {"hidden": True},
                                             "todo.shopping_list": {"hidden": True}, "todo.notas_e_rotinas_do_alexa_shopping_list": {"hidden": True}}, "app": {"due_off": True}}, "rules": {}, "points": {}}, open(f"{DATA}/resolvia.json", "w"))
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
FOCUSED = "() => { const r = document.querySelector('resolvia-panel').shadowRoot; const a = r.activeElement; return a ? (a.dataset.q || a.name || a.tagName) : null; }"
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={"width": 1200, "height": 800})
        pg.set_default_timeout(8000)
        errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto("http://127.0.0.1:8099/?aba=listas"); await pg.wait_for_timeout(1800)
        a = pg.locator("resolvia-panel")
        # 2.135.0 (o dono: "o procurar daqui deve procurar só dentro do minhas listas"): em Minhas listas, o Procurar filtra
        # as listas pelo nome, ali mesmo, sem ir às Tarefas
        check(await a.locator("form.home-search").count() == 0 and await a.locator("#busca-minhas").count() == 1, "Minhas listas: its own Procurar")
        nomes = await pg.evaluate("() => document.querySelector('resolvia-panel')._visible().map(l => l.name)")
        alvo = nomes[0]
        await a.locator("#busca-minhas").fill(alvo[:5]); await pg.wait_for_timeout(400)
        cards = [t.strip() for t in await a.locator(".list-card .lc-title").all_inner_texts()]
        check(await a.locator("input[data-q='buscar']").count() == 0, "it stays in Minhas listas")
        check(cards and all(alvo[:5].lower() in c.lower() for c in cards), f"only the lists with the name ({alvo[:5]}: {cards})")
        await a.locator("#busca-minhas").fill("zzzz nada"); await pg.wait_for_timeout(300)
        check("Nada com esse nome. Tente outra palavra." in await a.locator(".page").inner_text(), "nothing: says so")
        await a.locator("#busca-minhas").fill(""); await pg.wait_for_timeout(300)
        # the box of the Agora still opens the Tarefas
        await a.locator(".side-link", has_text="Agora").click(); await pg.wait_for_timeout(1200)
        box = a.locator("form.home-search input")
        check(await box.count() == 1, "the home has the Buscar box")
        ph = await box.get_attribute("aria-label")
        check(ph.startswith("Procurar entre ") and "itens" in ph and await box.get_attribute("placeholder") == "Procurar", f"2.123.0: Procurar inside, the number of items in the name ({ph})")
        # 2.123.0 (o PADROES.md, «Toda busca igual»): o fundo cinza, os cantos e a altura do Procurar das Configurações
        fundo = await a.locator("form.home-search").evaluate("f => [getComputedStyle(f).backgroundColor, getComputedStyle(f).borderRadius, f.offsetHeight]")
        check(fundo[0] not in ("rgb(255, 255, 255)", "rgba(0, 0, 0, 0)") and fundo[1] == "12px" and fundo[2] == 50, f"the gray, the corners and the height of the fields ({fundo})")
        # 2.179.0: a dica some com o cursor no campo (a barra lateral já o põe lá) e volta sem ele
        com = await a.locator("form.home-search kbd").is_visible()
        await box.evaluate("i => i.blur()"); await pg.wait_for_timeout(150)
        check(not com and await a.locator("form.home-search kbd").is_visible(), "with the / key on the computer, while the cursor is not in it")
        # typing: Buscar opens with the text, and the cursor goes on there
        await box.click(); await pg.keyboard.type("Pa")
        await pg.wait_for_timeout(500)
        check(await a.locator("input[data-q='buscar']").count() == 1, "the first letter opens Buscar")
        await pg.keyboard.type("no")
        await pg.wait_for_timeout(300)
        val = await a.locator("input[data-q='buscar']").input_value()
        check(val == "Pano", f"the typing goes on in Buscar ({val!r})")
        check(await pg.evaluate(FOCUSED) == "buscar", "the cursor is in the box")
        check("Passar pano" in await a.locator(".page").inner_text(), "and it finds the item")
        # the sidebar: Buscar puts the cursor in the box (computer)
        await a.locator(".side-link", has_text="Catálogo").click(); await pg.wait_for_timeout(500)
        await a.locator(".side-link", has_text="Tarefas").click(); await pg.wait_for_timeout(500)
        check(await pg.evaluate(FOCUSED) == "buscar", "Buscar from the sidebar: the cursor already in the box")
        check(await a.locator(".side-link", has_text="Tarefas").locator("kbd").inner_text() == "/", "the sidebar shows the / key")
        # "/" from anywhere
        await a.locator(".side-link", has_text="Mais").click(); await pg.wait_for_timeout(500)
        await a.locator(".page-title").first.click(); await pg.keyboard.press("/"); await pg.wait_for_timeout(600)
        check(await pg.evaluate(FOCUSED) == "buscar" and await a.locator("input[data-q='buscar']").input_value() in ("", "Pano"), "the / key opens Buscar with the cursor in it")
        await a.locator("input[data-q='buscar']").fill("")
        await pg.keyboard.type("/")
        await pg.wait_for_timeout(200)
        check(await a.locator("input[data-q='buscar']").input_value() == "/", "typing / in the box is just a character")
        # 2.179.0 (a tecla / nos 8 apps): com um Procurar na tela, o cursor vai para ele; a dica «/» some com o cursor nele
        await a.locator("input[data-q='buscar']").fill("")
        await a.locator(".side-link", has_text="Catálogo").click(); await pg.wait_for_timeout(500)
        ONDE = """() => { const r = document.querySelector('resolvia-panel').renderRoot, i = r.activeElement, k = [...r.querySelectorAll('.page .search-box kbd, .page .busca-rapida kbd')].find((x) => x.getClientRects().length);
            return [i && i.type, (i && i.dataset.q) || '', !!(i && i.closest('.page')), !!k]; }"""
        await a.locator(".page-title").first.click(); await pg.evaluate("() => document.querySelector('resolvia-panel').renderRoot.activeElement?.blur()"); await pg.wait_for_timeout(150)
        antes = await pg.evaluate(ONDE); await pg.keyboard.press("/"); await pg.wait_for_timeout(300)
        check(antes[3] and (await pg.evaluate(ONDE)) == ["search", "", True, False], f"no Catálogo, a tecla / põe o cursor no Procurar de lá ({antes} {await pg.evaluate(ONDE)})")
        await a.locator(".side-link", has_text="Tarefas").click(); await pg.wait_for_timeout(500); await a.locator("input[data-q='buscar']").fill("/")
        # Sugestões with one list of new items: still a top of more than one
        await a.locator(".side-link", has_text="Agora").click(); await pg.wait_for_timeout(1200)
        top = a.locator(".panel.items", has_text="Comece por aqui").locator(".item")
        texts = [t.replace("\n", " / ") for t in await top.all_inner_texts()]
        print("TOP:", texts)
        check(len(texts) == 3, f"one list of 3: all 3 come (was 2) ({len(texts)})")
        check(any("Passar pano" in t for t in texts), "including the first of the list")
        await pg.screenshot(path=f"{SP}/shots/rvhs-sugestoes.png")
        # the phone: no automatic focus (the keyboard would cover the screen), no key hint
        ph2 = await b.new_page(viewport={"width": 390, "height": 844}, has_touch=True, is_mobile=True)
        ph2.set_default_timeout(8000)
        await ph2.goto("http://127.0.0.1:8099/"); await ph2.wait_for_timeout(1800)
        b2 = ph2.locator("resolvia-panel")
        check(not await b2.locator("form.home-search kbd").is_visible(), "phone: no / hint")
        await b2.locator("nav .tab", has_text="Tarefas").tap(); await ph2.wait_for_timeout(600)
        foc = await ph2.evaluate(FOCUSED)
        check(foc != "buscar", f"phone: Buscar does not pop the keyboard by itself ({foc})")
        check(not errs, f"no page errors {errs}")
        await b.close()
try: asyncio.run(main())
finally:
    fake.kill(); app.kill()
print(f"{n_ok} checks passed" + (f", FAILED: {failed}" if failed else ""))
