# 2.108.0 (o dono: "botões de busca rápida no ResolvIA"; "busca rápida de uma lista"; "busca rápida de uma config, vale para
# todos os apps"; "busca rápida de uma tarefa que se repete"; "busca rápida de memórias cadastradas"; "deixar o buscar igual
# os outros apps, direto num campo em cima"; "se eu altero algo e clico em fechar ou voltar, deve perguntar se quero mesmo
# descartar sem salvar ou salvar as alterações"): o campo no alto de uma lista, de Mais › Listas e das Configurações (todas
# as abas), que filtra sem acento nem maiúscula e o X limpa; e a pergunta «Salvar as mudanças?» no X, fora da janela e no
# Voltar de uma janela com mudança.
import os as _os
RESOLVIA = _os.environ.get("E2E_RESOLVIA", "")
import asyncio, os, subprocess, time, shutil
from playwright.async_api import async_playwright
SP = _os.environ["E2E_TMP"]; REPO = RESOLVIA
DATA, SHARE, MEDIA = f"{SP}/rvb-data", f"{SP}/rvb-share", f"{SP}/rvb-media"
for d in (DATA, SHARE, MEDIA): shutil.rmtree(d, ignore_errors=True); os.makedirs(d)
n_ok, failed = 0, []
def check(c, label):
    global n_ok
    print(("PASS " if c else "FAIL ") + label, flush=True)
    if c: n_ok += 1
    else: failed.append(label)
fake = subprocess.Popen(["node", f"{REPO}/dev/fake-ha.mjs"], env=dict(os.environ, FAKE_HA_EXTRA="1", FAKE_HA_TOKEN="test", FAKE_HA_PORT="8123", FAKE_MEDIA_DIR=MEDIA, TZ="America/Sao_Paulo"), stdout=subprocess.DEVNULL, stderr=subprocess.STDOUT)
time.sleep(0.6)
app = subprocess.Popen(["node", f"{REPO}/resolvia/rootfs/app/server.js"], env=dict(os.environ, TZ="America/Sao_Paulo", RESOLVIA_DEV="1", HA_WS_URL="ws://127.0.0.1:8123/api/websocket", HA_REST_URL="http://127.0.0.1:8123/api", HA_TOKEN="test", DATA_DIR=DATA, SHARE_DIR=SHARE, MEDIA_DIR=MEDIA, PORT="8099"), stdout=subprocess.DEVNULL, stderr=subprocess.STDOUT)
time.sleep(1.2)

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        ctx = await b.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=2, color_scheme="dark")
        ctx.set_default_timeout(8000)
        pg = await ctx.new_page(); errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.on("console", lambda m: m.type == "error" and errs.append(m.text))
        await pg.goto("http://127.0.0.1:8099/?aba=listas"); await pg.wait_for_timeout(1500)
        a = pg.locator("resolvia-panel")
        async def go(path):
            await a.evaluate("(el, p) => el._go(p)", path); await pg.wait_for_timeout(600)
        vis = lambda sel: a.evaluate(f"el => [...el.renderRoot.querySelectorAll('{sel}')].filter(x => x.offsetParent).map(x => x.textContent.trim())")

        # Mais › Listas: o campo no alto, o filtro pelo nome
        await go("/listas")
        campo = a.locator("#busca-listas")
        check(await campo.count() == 1 and await campo.get_attribute("placeholder") == "Procurar" and await campo.get_attribute("aria-label") == "Procurar lista", "Mais › Listas: the field on top (2.123.0: Procurar inside, the name says what)")
        check(await campo.evaluate("i => i.offsetHeight") == 50, "the field is 50 px")
        check(await a.locator(".busca-x").count() == 0, "nothing written: no X")
        n_todas = len(await vis(".lists-panel .row .label"))
        await campo.click()
        await pg.keyboard.type("COMPRAS"); await pg.wait_for_timeout(300)
        nomes = await vis(".lists-panel .row .label")
        check(nomes == ["Lista de compras"], f"COMPRAS finds the list without caring about case ({nomes})")
        check(await a.evaluate("el => el.renderRoot.activeElement && el.renderRoot.activeElement.id") == "busca-listas", "the cursor stays in the field")
        await pg.keyboard.press("Control+A"); await pg.keyboard.type("zzz"); await pg.wait_for_timeout(300)
        check("Nada com esse nome. Tente outra palavra." in " ".join(await vis(".busca-nada")), "nothing found says so")
        await a.locator(".busca-x").click(); await pg.wait_for_timeout(400)
        check(await campo.input_value() == "" and len(await vis(".lists-panel .row .label")) == n_todas, "the X clears and the list is whole again")
        await pg.screenshot(path=f"{SP}/rvb-listas.png")

        # dentro de uma lista: o campo filtra os itens
        await go("/lista/todo.shopping_list")
        check(await a.locator("#busca-itens").count() == 1, "a list: the field on top")
        # 2.136.0 (o dono: "Em todos os buscar e selecionar que tem padroniza o fechar e abrir ao lado do campo procurar"):
        # com a busca, na linha dela, à direita do campo; não na da contagem
        check(await a.locator(".busca-linha .dobrar-tudo").count() == 1 and await a.locator(".res-head > .dobrar-tudo").count() == 0,
              "a list: Abrir tudo and Fechar tudo by the field, not by Selecionar")
        await a.locator("#busca-itens").click()
        await pg.keyboard.type("pao"); await pg.wait_for_timeout(300)
        itens = await a.evaluate("el => [...el.renderRoot.querySelectorAll('.panel.items .item')].filter(x => x.offsetParent).map(x => x.textContent.trim().split('\\n')[0])")
        check(len(itens) == 1 and "Pão" in itens[0], f"pao finds Pão (no accent) ({itens})")
        await pg.screenshot(path=f"{SP}/rvb-lista.png")
        await go("/listas"); await go("/lista/todo.shopping_list")
        check(await a.locator("#busca-itens").input_value() == "", "leaving the screen clears the search")

        # Configurações: a busca procura em todas as abas
        await go("/config")
        await a.locator("#busca-config").click()
        await pg.keyboard.type("t"); await pg.wait_for_timeout(300)
        check(await a.locator(".more-tabs").count() == 0, "with something written, the cards of every tab (no tabs)")
        check(await a.evaluate("el => el.renderRoot.activeElement && el.renderRoot.activeElement.id") == "busca-config", "the cursor stays when the tabs go away")
        await pg.keyboard.type("ema"); await pg.wait_for_timeout(400)
        cards = await a.evaluate("el => [...el.renderRoot.querySelectorAll('.config-tudo .panel')].filter(c => !c.hasAttribute('data-busca-fora') && c.offsetParent && !c.parentElement.closest('.panel')).map(c => (c.querySelector('.mais-head h2') || {}).textContent)")
        check("Tema" in cards and len(cards) < 6, f"tema finds the Tema card ({cards})")
        await pg.keyboard.press("Control+A"); await pg.keyboard.type("xyzw"); await pg.wait_for_timeout(400)
        check(await a.evaluate("el => !el.renderRoot.querySelector('#config-nada').hidden"), "nothing found in the settings says so")
        await pg.screenshot(path=f"{SP}/rvb-config.png")
        await a.locator(".busca-x").click(); await pg.wait_for_timeout(500)
        check(await a.locator(".more-tabs").count() == 1, "the X clears: the tabs again")
        check(await a.evaluate("el => el.renderRoot.querySelector('#config-nada').hidden"), "and the phrase of what was not found goes away")

        # a pergunta ao fechar com mudança: o Personalizar de uma lista
        await go("/listas")
        await a.evaluate("el => el._openCustomize(el._list('todo.casa'))"); await pg.wait_for_timeout(400)
        await a.locator(".sheet .icon-btn[aria-label='Fechar']").first.click(); await pg.wait_for_timeout(400)
        check(await a.locator(".sheet").count() == 0 and await a.locator(".sair-caixa").count() == 0, "no change: the X closes at once")
        await a.evaluate("el => el._openCustomize(el._list('todo.casa'))"); await pg.wait_for_timeout(400)
        await a.evaluate("el => el._setForm({ name: 'Casa nova' })"); await pg.wait_for_timeout(200)
        await a.locator(".sheet .icon-btn[aria-label='Fechar']").first.click(); await pg.wait_for_timeout(300)
        check(await a.locator(".sair-caixa").count() == 1, "with a change, the X asks")
        check([t.strip() for t in await a.locator(".sair-bts button").all_inner_texts()] == ["Descartar", "Salvar"], "Descartar and Salvar")
        await pg.screenshot(path=f"{SP}/rvb-sair.png")
        await a.locator(".sair-fundo").click(position={"x": 8, "y": 8}); await pg.wait_for_timeout(300)
        check(await a.locator(".sair-caixa").count() == 0 and await a.locator(".sheet").count() == 1, "a tap outside the question keeps editing")
        await pg.go_back(); await pg.wait_for_timeout(700)
        check(await a.locator(".sair-caixa").count() == 1 and await a.locator(".sheet").count() == 1, "Back with a change asks (the window stays)")
        await pg.go_back(); await pg.wait_for_timeout(700)
        # 2.114.0 (o dono: "O voltar deve fechar a tela"): o Voltar de novo, com a pergunta aberta, fecha a janela sem salvar
        check(await a.locator(".sair-caixa").count() == 0 and await a.locator(".sheet").count() == 0, "Back again, with the question open, closes the window")
        check(await a.evaluate("el => el._list('todo.casa').name") != "Casa nova", "Back did not save")
        check(await a.evaluate("el => el._view().name") == "listas", "still on Listas after Back")
        # Descartar pela pergunta
        await a.evaluate("el => el._openCustomize(el._list('todo.casa'))"); await pg.wait_for_timeout(400)
        await a.evaluate("el => el._setForm({ name: 'Casa nova' })"); await pg.wait_for_timeout(200)
        await a.locator(".sheet .icon-btn[aria-label='Fechar']").first.click()
        await a.locator(".sair-descartar").click(); await pg.wait_for_timeout(600)
        check(await a.locator(".sheet").count() == 0, "Descartar closes")
        check(await a.evaluate("el => el._list('todo.casa').name") != "Casa nova", "Descartar did not save")
        check(await a.evaluate("el => el._view().name") == "listas", "still on Listas after discarding")
        # Salvar pela pergunta
        await a.evaluate("el => el._openCustomize(el._list('todo.casa'))"); await pg.wait_for_timeout(400)
        await a.evaluate("el => el._setForm({ name: 'Casa nova' })"); await pg.wait_for_timeout(200)
        await a.locator(".scrim").click(position={"x": 10, "y": 10}); await pg.wait_for_timeout(300)
        check(await a.locator(".sair-caixa").count() == 1, "a tap outside the window asks too")
        await a.locator(".sair-salvar").click(); await pg.wait_for_timeout(900)
        check(await a.locator(".sheet").count() == 0 and await a.evaluate("el => el._list('todo.casa').name") == "Casa nova", "Salvar saves and closes")
        check(await a.evaluate("el => el._view().name") == "listas", "still on Listas after saving")

        check(errs == [], f"no errors ({errs[:3]})")
        await b.close()

try:
    asyncio.run(main())
finally:
    app.terminate(); fake.terminate()
print(f"{n_ok} checks passed" + (f", FAILED: {failed}" if failed else ""))
if failed: raise SystemExit(1)
