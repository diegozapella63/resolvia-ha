# 2.107.8 (o dono: "tirar os 3 pontinhos... já tem lá na aba listas como configurar"): the list page has no ⋯; Personalizar
# (name, color, icon, Padrão) opens from Mais › Listas, the switch there hides and shows the list, and Limpar concluídos
# is at the end of the done ones, with its confirmation; and the Desfazer of completing and of deleting an item.
import os as _os
CRONOLOGIA = _os.environ.get("E2E_CRONOLOGIA", "")
RESOLVIA = _os.environ.get("E2E_RESOLVIA", "")
GERENCIA = _os.environ.get("E2E_GERENCIA", "")
INVENTARIA = _os.environ.get("E2E_INVENTARIA", "")
import asyncio, os, subprocess, time, shutil
from playwright.async_api import async_playwright
SP = _os.environ["E2E_TMP"]; REPO = RESOLVIA
DATA, SHARE, MEDIA = f"{SP}/rvm-data", f"{SP}/rvm-share", f"{SP}/rvm-media"
for d in (DATA, SHARE, MEDIA): shutil.rmtree(d, ignore_errors=True); os.makedirs(d)
n_ok, failed = 0, []
def check(c, label):
    global n_ok
    print(("PASS " if c else "FAIL ") + label, flush=True)
    if c: n_ok += 1
    else: failed.append(label)
fake = subprocess.Popen(["node", f"{REPO}/dev/fake-ha.mjs"], env=dict(os.environ, FAKE_HA_TOKEN="test", FAKE_HA_PORT="8123", FAKE_MEDIA_DIR=MEDIA, TZ="America/Sao_Paulo"), stdout=subprocess.DEVNULL, stderr=subprocess.STDOUT)
time.sleep(0.6)
app = subprocess.Popen(["node", f"{REPO}/resolvia/rootfs/app/server.js"], env=dict(os.environ, TZ="America/Sao_Paulo", RESOLVIA_DEV="1", HA_WS_URL="ws://127.0.0.1:8123/api/websocket", HA_REST_URL="http://127.0.0.1:8123/api", HA_TOKEN="test", DATA_DIR=DATA, SHARE_DIR=SHARE, MEDIA_DIR=MEDIA, PORT="8099"), stdout=subprocess.DEVNULL, stderr=subprocess.STDOUT)
time.sleep(1.2)

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        ctx = await b.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=2, color_scheme="light")
        ctx.set_default_timeout(8000)
        pg = await ctx.new_page(); errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.on("console", lambda m: m.type == "error" and errs.append(m.text))
        await pg.goto("http://127.0.0.1:8099/?aba=listas"); await pg.wait_for_timeout(1500)
        a = pg.locator("resolvia-panel")
        cards = lambda: a.locator(".list-card .lc-title").all_inner_texts()
        sheet = a.locator(".sheet")
        async def go(path):  # the panel's own navigation (outside the Home Assistant it lives in history.state)
            await a.evaluate("(el, p) => el._go(p)", path); await pg.wait_for_timeout(600)
        check("Casa" in await cards(), f"Casa is on the start screen ({await cards()})")
        async def personalizar(lid="todo.casa"):  # Mais › Listas › the list (the same sheet)
            await a.evaluate("(el, id) => el._openCustomize(el._list(id))", lid); await pg.wait_for_timeout(350)
        labels = lambda: a.locator(".lists-panel .row .label").all_inner_texts()
        # 2.173.0: as cores em botões com o nome (o colorPicker do look.js), e o Sem cor em cima delas
        async def cor():
            return [t.strip() for t in await sheet.locator(".field:has(> .tag-swatches) :is(.tsw.on, .pick.on)").all_inner_texts()]

        # ---- the list page has no ⋯ any more
        await a.locator(".list-card", has_text="Casa").first.click(); await pg.wait_for_timeout(500)
        check(await a.get_by_label("Opções da lista").count() == 0, "no ⋯ on the list page")
        check(await a.locator(".detail-head .icon-btn").count() == 1, "only the Voltar in the head of the list")

        # ---- Personalizar from Mais › Listas: name, color and icon
        await go("/listas")
        await a.locator(".lists-panel .row .grow", has_text="Casa").first.click(); await pg.wait_for_timeout(350)
        # 2.76.0: Cor and Ícone fold by the title, like the other fields of choices (kept on the device)
        for nome, grade in (("Cor", ".tag-swatches"), ("Ícone", ".icon-grid")):
            f = sheet.locator(f".field:has(> .flabel:text-is('{nome}'))")
            lab = f.locator(":scope > .flabel")
            check(await lab.get_attribute("role") == "button" and await lab.get_attribute("aria-expanded") == "true", f"{nome} folds, open at first")
            await lab.click(); await pg.wait_for_timeout(200)
            check(await lab.get_attribute("aria-expanded") == "false" and not await f.locator(grade).is_visible(), f"{nome} closed: only the title")
        kept = await pg.evaluate("() => JSON.parse(localStorage.getItem('resolvia-campos') || '[]')")
        check({"Cor", "Ícone"} <= set(kept), f"kept on the device ({kept})")
        await sheet.screenshot(path=f"{SP}/shots/rvm-personalizar-fechado.png")
        for nome in ("Cor", "Ícone"):
            await sheet.locator(f".field > .flabel:text-is('{nome}')").click(); await pg.wait_for_timeout(150)
        check(await sheet.locator(".tag-swatches").is_visible() and await sheet.locator(".icon-grid").is_visible(), "open again")
        await sheet.locator(".field textarea").fill("Casa da praia")
        await sheet.get_by_role("radio", name="Azul", exact=True).click()
        await sheet.locator(".icon-grid .ig").nth(3).click(); await pg.wait_for_timeout(200)
        check(await sheet.locator(".preview-tile").count() == 0, "no card repeating the name")
        check(await cor() == ["Azul"] and await sheet.locator(".tsw.on").get_attribute("aria-checked") == "true", f"the chosen color is checked ({await cor()})")
        await sheet.screenshot(path=f"{SP}/shots/rvm-customize.png")
        await sheet.locator(".btn.primary", has_text="Salvar").click(); await pg.wait_for_timeout(600)
        check("Casa da praia" in await labels(), f"Mais › Listas shows the new name ({await labels()})")
        await pg.goto("http://127.0.0.1:8099/?aba=listas"); await pg.wait_for_timeout(1500)
        check("Casa da praia" in await cards() and "Casa" not in await cards(), f"kept after reloading ({await cards()})")
        style = await a.locator(".list-card", has_text="Casa da praia").first.get_attribute("style")
        check("#2" in (style or "") or "--c:" in (style or ""), f"the card has its color ({(style or '')[:40]})")

        # ---- 2.70.0: Sem cor and Sem ícone (the first choice of each), and the icons of Mostrar a lista and Controlar prazos
        await personalizar()
        for lab in ("Mostrar a lista", "Controlar prazos"):
            n = await sheet.locator(".row .label", has_text=lab).locator("svg.lbl-ic").count()
            check(n == 1, f"{lab} has its icon, like the other options")
        # 2.103.0 (o PADROES.md, Itens dentro de um campo): the options in the recessed box, a line between them
        box = await sheet.locator(".opt-rows").evaluate("(e) => { const s = getComputedStyle(e); const rows = [...e.querySelectorAll(':scope > .row')]; return [parseFloat(s.borderTopWidth), parseFloat(s.marginLeft), rows.length, rows.slice(1).every((r) => parseFloat(getComputedStyle(r).borderTopWidth) === 1)]; }")
        check(box[0] == 1 and box[1] == 26 and box[2] >= 2 and box[3], f"Opções: the items in the recessed box ({box})")
        await sheet.get_by_role("button", name="Sem cor", exact=True).click()
        await sheet.get_by_label("Sem ícone", exact=True).click(); await pg.wait_for_timeout(200)
        check(await cor() == ["Sem cor"], f"Sem cor is checked ({await cor()})")
        check(await sheet.locator(".ig.on").get_attribute("aria-label") == "Sem ícone", "Sem ícone is checked")
        await sheet.screenshot(path=f"{SP}/shots/rvm-sem.png")
        await sheet.locator(".btn.primary", has_text="Salvar").click(); await pg.wait_for_timeout(600)
        await pg.goto("http://127.0.0.1:8099/?aba=listas"); await pg.wait_for_timeout(1500)
        card = a.locator(".list-card", has_text="Casa da praia").first
        style = await card.get_attribute("style") or ""
        check(await card.locator(".tile").count() == 0, "the card has no icon, kept after reloading")
        check("var(--rv-text-2)" in style and "#" not in style, f"nor a color of the palette ({style[:60]})")
        await card.click(); await pg.wait_for_timeout(500)
        await personalizar()
        check(await cor() == ["Sem cor"] and await sheet.locator(".ig.on").get_attribute("aria-label") == "Sem ícone", "reopened: Sem cor and Sem ícone")

        # ---- Padrão: back to the name of the Home Assistant (and the color and icon of before)
        await sheet.locator(".btn", has_text="Padrão").click(); await pg.wait_for_timeout(150)
        check(len(await cor()) == 1 and await cor() != ["Sem cor"] and await sheet.locator(".ig.on").get_attribute("aria-label") != "Sem ícone", "Padrão gives back a color and the icon")
        await sheet.locator(".btn.primary", has_text="Salvar").click(); await pg.wait_for_timeout(600)
        await personalizar()
        await sheet.locator(".btn", has_text="Padrão").click(); await pg.wait_for_timeout(150)
        check(await sheet.locator(".field textarea").input_value() == "", "Padrão clears the name")
        await sheet.locator(".btn.primary", has_text="Salvar").click(); await pg.wait_for_timeout(600)
        check((await a.locator(".page h1").first.inner_text()).strip() == "Casa", "back to Casa")

        # ---- hiding from Mais › Listas (the switch of the list), and showing again
        await go("/listas")
        await a.get_by_label("Mostrar Casa", exact=True).click(); await pg.wait_for_timeout(500)
        await go("/minhas-listas")
        got = await cards()
        check("Casa" not in got and "Shopping list" in got, f"hidden from the start screen, the others still there ({got})")
        await go("/listas")
        # 2.110.0: sem a linha «N listas · 1 oculta» embaixo do título; 2.153.0: a oculta fica no cartão Inativas, com 1
        inativas = " ".join((await a.locator("#listas-inativas > .mais-head").inner_text()).split())
        check(inativas == "Inativas 1", f"Mais › Listas counts it as hidden ({inativas})")
        await personalizar()
        mostrar = sheet.locator(".row:has(.label:text-is('Mostrar a lista')) input")
        check(not await mostrar.is_checked(), "Personalizar: Mostrar a lista off")
        await mostrar.click(); await sheet.locator(".btn.primary", has_text="Salvar").click(); await pg.wait_for_timeout(600)
        await go("/minhas-listas")
        check("Casa" in await cards(), "back on the start screen")

        # ---- completing, with Desfazer
        await a.locator(".list-card", has_text="Casa").first.click(); await pg.wait_for_timeout(500)
        row = a.locator(".items .item:not(.done)", has_text="Passar pano")
        await row.locator(".check").click(); await pg.wait_for_timeout(500)
        toast = await a.locator(".toast").inner_text()
        check("Concluído: Passar pano" in toast and "Desfazer" in toast, f"the toast says it, with Desfazer ({toast!r})")
        await a.locator(".toast button", has_text="Desfazer").click(); await pg.wait_for_timeout(900)
        check(await a.locator(".items .item:not(.done)", has_text="Passar pano").count() == 1, "Desfazer brings it back")

        # ---- Limpar concluídos asks first
        await a.locator(".items .item:not(.done)", has_text="Passar pano").locator(".check").click(); await pg.wait_for_timeout(1400)
        await a.locator(".feitos > .grp-h").click(); await pg.wait_for_timeout(300)
        lim = a.locator(".feitos .limpar")
        check(await lim.count() == 1, "with one done: Limpar at the end of the list")
        await lim.click(); await pg.wait_for_timeout(300)
        conf = await sheet.inner_text()
        check("Limpar concluídos?" in conf and "1 item concluído vai ser apagado de “Casa”." in conf, f"asks first ({conf[:90]!r})")
        await sheet.screenshot(path=f"{SP}/shots/rvm-confirm.png")
        await sheet.locator(".btn", has_text="Cancelar").click(); await pg.wait_for_timeout(300)
        check(await a.locator(".item.done").count() + await a.locator(".feitos > .grp-h").count() >= 1, "Cancelar keeps it")
        await a.locator(".feitos .limpar").click(); await pg.wait_for_timeout(300)
        await sheet.locator(".btn.primary", has_text="Limpar").click(); await pg.wait_for_timeout(900)
        check("Concluídos apagados" in await a.locator(".toast").inner_text(), "Concluídos apagados")
        check(await a.locator(".feitos > .grp-h").count() == 0, "no done section any more")

        # ---- deleting an item, with Desfazer
        await a.locator(".items .item", has_text="Trocar filtro").locator(".it-body").click(); await pg.wait_for_timeout(400)
        await sheet.get_by_label("Apagar").click(); await pg.wait_for_timeout(700)
        check(await a.locator(".items .item", has_text="Trocar filtro").count() == 0, "deleted")
        check("Item apagado" in await a.locator(".toast").inner_text(), "Item apagado, with Desfazer")
        await a.locator(".toast button", has_text="Desfazer").click(); await pg.wait_for_timeout(1200)
        back = a.locator(".items .item", has_text="Trocar filtro")
        check(await back.count() == 1, "Desfazer adds it again")
        check("Hoje" in await back.inner_text(), f"with its date ({(await back.inner_text())[:60]!r})")
        await pg.screenshot(path=f"{SP}/shots/rvm-after.png")
        check(not errs, f"no page errors {errs[:2]}")
        await b.close()
try: asyncio.run(main())
finally:
    app.kill(); fake.kill()
print(f"{n_ok} checks passed" + (f", FAILED: {failed}" if failed else ""))
