# ResolvIA 2.41.0: Opções › Prazos › Avisar o que vence hoje. Off by default; on: 08:00, the time, Quem recebe and
# Testar no meu celular (2.53.0); 2.54.0: Quem recebe chooses (a button for each person), as in every app; Testar sends what is due today to my phone (the simulated Home Assistant keeps
# it); the time is saved; with Controlar prazos off, the alert goes away. 320 px to the computer, light and dark.
# 2.42.0: Personalizar › De quem é (Todos or a person): the alert of that list goes only to that person's phone.
# 2.43.0: no phones to pick: Quem recebe shows each person and their phone (only shown).
# 2.44.1: the app looks at the person, never at a device: Quem recebe shows only the people (no device names),
# "sem celular" for one with no phone tied to them in Home Assistant, and never the Avisos of the CronologIA.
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
DATA, SHARE = f"{SP}/rvda-data", f"{SP}/rvda-share"
for d in (DATA, SHARE): shutil.rmtree(d, ignore_errors=True); os.makedirs(d)
n_ok, failed = 0, []
def check(c, label):
    global n_ok
    print(("PASS " if c else "FAIL ") + label, flush=True)
    if c: n_ok += 1
    else: failed.append(label)
fake = subprocess.Popen(["node", f"{REPO}/dev/fake-ha.mjs"], env=dict(os.environ, FAKE_HA_TOKEN="test", FAKE_HA_PORT=HA_PORT, TZ="America/Sao_Paulo"), stdout=subprocess.DEVNULL, stderr=subprocess.STDOUT)
time.sleep(0.6)
app = subprocess.Popen(["node", f"{REPO}/resolvia/rootfs/app/server.js"], env=dict(os.environ, TZ="America/Sao_Paulo", RESOLVIA_DEV="1", RESOLVIA_DEV_USER_ID="u-ana", HA_WS_URL=f"ws://127.0.0.1:{HA_PORT}/api/websocket", HA_TOKEN="test", DATA_DIR=DATA, SHARE_DIR=SHARE, PORT=APP_PORT), stdout=open(f"{SP}/rvda_app.log", "w"), stderr=subprocess.STDOUT)
time.sleep(1.2)

import json, urllib.request
def notes():
    return json.loads(urllib.request.urlopen(f"http://127.0.0.1:{HA_PORT}/dev/notifications").read())
def app_prefs():
    try: return json.load(open(f"{DATA}/resolvia.json"))["prefs"]["app"]
    except Exception: return {}

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        for k, (scheme, w) in enumerate((("dark", 390), ("light", 320), ("dark", 1280))):
            ctx = await b.new_context(viewport={"width": w, "height": 844 if w < 1000 else 900}, device_scale_factor=2, color_scheme=scheme, has_touch=w < 1000)
            ctx.set_default_timeout(8000)
            pg = await ctx.new_page(); errs = []
            pg.on("pageerror", lambda e: errs.append(str(e)))
            await pg.goto(LISTAS); await pg.wait_for_timeout(1500)
            a = pg.locator("resolvia-panel")
            tag = f"{scheme} {w}px"
            await a.evaluate("(el) => el._go('/config/opcoes')"); await pg.wait_for_timeout(600)
            prazos = a.locator(".panel").filter(has_text="Controlar prazos")
            row = prazos.locator(".row", has_text="Avisar o que vence hoje")
            sw = row.locator("input[role=switch]")
            if k == 0:
                check(await row.count() == 1 and not await sw.is_checked(), f"{tag}: Avisar o que vence hoje, off by default")
                check("Cada pessoa recebe no celular os itens das listas dela e das listas de todos." in await row.inner_text(), f"{tag}: what it does")
                await sw.evaluate("(x) => x.click()"); await pg.wait_for_timeout(900)
                check(app_prefs().get("due_alert") is True, f"{tag}: saved")
                check("Cada pessoa recebe no celular os itens das listas dela e das listas de todos." in await row.inner_text(), f"{tag}: the same line when on")
            check(await sw.is_checked(), f"{tag}: on")
            check(await prazos.locator(".pick.phone").count() == 0, f"{tag}: no phones to pick")
            who = [" ".join(t.split()) for t in await prazos.locator(".due-who .dw").all_inner_texts()]
            check(who == ["Ana", "Beto"], f"{tag}: Quem recebe, each person, no device names ({who})")
            # 2.52.0: the time is a box of the app (selectsheet.js), from half to half an hour, never the clock of
            # the phone (with AM/PM); closed, like the other boxes (corners, arrow)
            t = prazos.locator("select.remind-time"); tb = prazos.locator(".remind-test")
            check(await prazos.locator("input[type=time]").count() == 0, f"{tag}: no clock of the phone")
            check(await t.input_value() == ("08:00" if k == 0 else "07:30"), f"{tag}: the time ({await t.input_value()})")
            bt, bb = await t.bounding_box(), await tb.bounding_box()
            # 2.54.0: the piece of every app (the model is the GerencIA): the time in the first of two halves, a button
            # for each person (the same size, side by side, all chosen at first) and Testar no meu celular under them,
            # with the whole width
            fb = await prazos.locator(".alert-when").bounding_box()
            who_b = await prazos.locator(".due-who:has(.dw)").bounding_box()
            check((await tb.inner_text()).strip() == "Testar no meu celular" and bb["y"] > who_b["y"] + who_b["height"] - 1 and abs(bb["width"] - fb["width"]) <= 1, f"{tag}: Testar no meu celular, the whole width, under Quem recebe ({bb['width']:.0f} / {fb['width']:.0f})")
            # 2.107.6 (o dono: "deixa a hora ali na largura padrão dos outros botões"): the time alone, the whole width
            check(abs(bt["x"] - fb["x"]) <= 1 and abs(bt["width"] - fb["width"]) <= 1.5 and bt["height"] >= 44, f"{tag}: the time, the whole width, as tall as the other boxes ({bt['width']:.0f}x{bt['height']:.0f})")
            pb = [await prazos.locator(".due-who .dw").nth(i).bounding_box() for i in range(2)]
            check(abs(pb[0]["width"] - pb[1]["width"]) <= 1 and abs(pb[0]["y"] - pb[1]["y"]) <= 1 and pb[1]["x"] > pb[0]["x"], f"{tag}: the people side by side, the same size ({[(round(x['x']), round(x['width'])) for x in pb]})")
            check(await prazos.locator(".due-who .dw.on").count() == 2 and await prazos.locator(".due-who .dw[aria-pressed=true]").count() == 2, f"{tag}: everyone gets it at first")
            look = await t.evaluate("(s) => { const c = getComputedStyle(s); return [c.appearance, c.borderTopLeftRadius, c.backgroundImage.includes('gradient'), c.pointerEvents]; }")
            check(look == ["none", "12px", True, "none"], f"{tag}: closed like the other boxes, its own arrow, and the tap is for the sheet ({look})")
            if k == 0:
                await t.scroll_into_view_if_needed(); bt = await t.bounding_box()
                await pg.touchscreen.tap(bt["x"] + bt["width"] / 2, bt["y"] + bt["height"] / 2); await pg.wait_for_timeout(600)
                ss = pg.locator(".ss-wrap.in .ss-sheet")
                opts = [x.strip() for x in await ss.locator(".ss-opt").all_inner_texts()]
                check((await ss.locator(".ss-head b").inner_text()).strip() == "Horário do aviso" and len(opts) == 48 and opts[15] == "07:30" and not any("M" in o for o in opts), f"{tag}: the sheet of the app, every half an hour, no AM/PM ({opts[:2]}…)")
                check(await ss.locator(".ss-opt.on").inner_text() == "08:00", f"{tag}: 08:00 marked")
                # 2.145.0 (o dono: "criar opção de pesquisar no componente… esse componente deve ter esse padrão de pesquisar
                # em todos os apps"): a long list has the Procurar; on the phone, the keyboard opens only with the tap on it
                busca = ss.locator(".ss-busca input")
                check(await busca.count() == 1 and await busca.get_attribute("placeholder") == "Procurar" and await busca.get_attribute("aria-label") == "Procurar em Horário do aviso" and not await busca.evaluate("(b) => document.activeElement === b"), f"{tag}: the Procurar, the keyboard closed")
                await busca.tap(); await busca.fill("07:3")
                vis = [x.strip() for x in await ss.locator(".ss-opt:not([hidden])").all_inner_texts()]
                check(vis == ["07:30"], f"{tag}: the Procurar filters ({vis})")
                await ss.locator(".ss-limpa").tap(); await pg.wait_for_timeout(150)
                check(await ss.locator(".ss-opt:not([hidden])").count() == 48 and await busca.input_value() == "" and await busca.evaluate("(b) => document.activeElement === b"), f"{tag}: the X clears it, the field still in use")
                await pg.screenshot(path=f"{SP}/shots/rvda-horarios.png")
                await ss.locator(".ss-opt", has_text="07:30").click(); await pg.wait_for_timeout(800)
                check(app_prefs().get("due_alert_time") == "07:30" and await t.input_value() == "07:30", f"{tag}: the time saved")
                # a time from before (07:15, out of the step) stays, in its place among the others
                await a.evaluate("(el) => el._saveAppPrefs({ due_alert_time: '07:15' })"); await pg.wait_for_timeout(600)
                ts = await t.locator("option").all_inner_texts()
                check(await t.input_value() == "07:15" and ts[14:17] == ["07:00", "07:15", "07:30"], f"{tag}: a time from before stays ({ts[14:17]})")
                await a.evaluate("(el) => el._saveAppPrefs({ due_alert_time: '07:30' })"); await pg.wait_for_timeout(600)
                check(await t.input_value() == "07:30", f"{tag}: back to 07:30")
                n0 = len(notes())
                await tb.click(); await pg.wait_for_timeout(900)
                got = notes()[n0:]
                check([n["service"] for n in got] == ["mobile_app_pixel_8"] and "Trocar filtro do ar" in got[0]["message"], f"{tag}: Testar: what is due today, on my phone ({[(n['service'], n['message']) for n in got]})")
                toast = await a.locator(".toast").inner_text() if await a.locator(".toast").count() else ""
                check(toast.startswith("Aviso enviado para o seu celular.") and "Toque no aviso para abrir o Agora" in toast and "Pixel" not in toast, f"{tag}: the toast, no device name ({toast})")
                # 2.54.0: Quem recebe chooses: a tap takes Beto out (saved), another brings him back (everyone again)
                await prazos.locator(".due-who .dw", has_text="Beto").click(); await pg.wait_for_timeout(700)
                check(app_prefs().get("due_alert_people") == ["person.ana"] and await prazos.locator(".due-who .dw.on").all_inner_texts() == ["Ana"], f"{tag}: Beto out of Quem recebe ({app_prefs().get('due_alert_people')})")
                await pg.screenshot(path=f"{SP}/shots/rvda-quem.png")
                await prazos.locator(".due-who .dw", has_text="Ana").click(); await pg.wait_for_timeout(700)
                check(app_prefs().get("due_alert_people") == [] and await prazos.locator(".due-alert .field-hint").count() == 0, f"{tag}: nobody: no obvious line (2.x: sem o Escolha quem recebe)")
                await prazos.locator(".due-who .dw", has_text="Ana").click(); await pg.wait_for_timeout(500)
                await prazos.locator(".due-who .dw", has_text="Beto").click(); await pg.wait_for_timeout(700)
                check("due_alert_people" not in app_prefs() and await prazos.locator(".due-who .dw.on").count() == 2, f"{tag}: everyone again: back to every person of the house ({app_prefs().get('due_alert_people')})")
                # someone without a phone: "sem celular", and where to tie one (Home Assistant), even with the CronologIA
                await a.evaluate("(el) => { el._alertPeople = [...el._alertPeople, { id: 'person.cida', name: 'Cida', phone: false, me: false }]; el._pts = { ...(el._pts || {}), placar: { versao: '1.53.5', ativo: true, participantes: ['Ana'] } }; el.requestUpdate(); }"); await pg.wait_for_timeout(300)
                who = [" ".join(t.split()) for t in await prazos.locator(".due-who .dw").all_inner_texts()]
                check(who == ["Ana", "Beto", "Cida sem celular"] and await prazos.locator(".due-who .dw.off").count() == 1, f"{tag}: no phone: sem celular ({who})")
                hint = (await prazos.locator(".due-alert .field-hint").inner_text()).strip()
                check(hint == "Sem celular para Cida: ligue o celular à pessoa no Home Assistant.", f"{tag}: only Home Assistant, never the Avisos of the CronologIA ({hint})")
                await a.evaluate("(el) => { el._alertPeople = el._alertPeople.filter((p) => p.name !== 'Cida'); el._pts = { ...el._pts, placar: null }; el.requestUpdate(); }"); await pg.wait_for_timeout(300)
            over = await a.evaluate("""(el) => { const W = window.innerWidth; const bad = []; for (const e of el.renderRoot.querySelectorAll('.due-alert, .due-alert *')) { const r = e.getBoundingClientRect(); if (r.width && r.right > W + 1) bad.push(e.className + ' ' + Math.round(r.right)); } if (document.documentElement.scrollWidth > W) bad.push('page'); return bad.slice(0, 3); }""")
            check(not over, f"{tag}: nothing past the edge {over}")
            await prazos.scroll_into_view_if_needed()
            await pg.screenshot(path=f"{SP}/shots/rvda-{scheme}-{w}.png")
            if k == 2:
                # Controlar prazos off: no alert (and nothing goes)
                await prazos.locator(".row", has_text="Controlar prazos").locator("input[role=switch]").evaluate("(x) => x.click()"); await pg.wait_for_timeout(700)
                check(await prazos.locator(".row", has_text="Avisar o que vence hoje").count() == 0, f"{tag}: Controlar prazos off: the alert goes away")
                await prazos.locator(".row", has_text="Controlar prazos").locator("input[role=switch]").evaluate("(x) => x.click()"); await pg.wait_for_timeout(700)
                check(await prazos.locator(".row", has_text="Avisar o que vence hoje").locator("input[role=switch]").is_checked(), f"{tag}: back on: the alert as it was")
            check(not errs, f"{tag}: no page errors {errs}")
            await ctx.close()
        # De quem é: the list Casa is Beto's; my Testar (Ana) no longer has it
        ctx = await b.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=2, color_scheme="dark", has_touch=True)
        ctx.set_default_timeout(8000)
        pg = await ctx.new_page(); errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto(LISTAS); await pg.wait_for_timeout(1500)
        a = pg.locator("resolvia-panel")
        # 2.79.0: De quem é is an option (Mais › Configurações › Opções › Exibição), off until turned on
        await a.evaluate("(el) => el._openCustomize(el._list('todo.casa'))"); await pg.wait_for_timeout(900)
        sheet = a.locator(".sheet")
        check(await sheet.locator(".owner-pick").count() == 0 and "De quem é" not in await sheet.inner_text(), "2.79.0: off in Opções: Personalizar without De quem é")
        await sheet.locator(".icon-btn[aria-label='Fechar']").click(); await pg.wait_for_timeout(300)
        await a.evaluate("(el) => el._go('/config/opcoes')"); await pg.wait_for_timeout(700)
        linha = a.locator(".row", has_text="De quem é")
        check(" ".join((await linha.locator(".grow").inner_text()).split()) == "De quem é Cada lista pode ser de uma pessoa." and not await linha.locator("input[role=switch]").is_checked()
              and await linha.locator(".label svg").count() == 1, "Opções › Exibição › De quem é: off from the start, with its icon")
        await linha.locator(".switch").click(); await pg.wait_for_timeout(700)
        check(" ".join((await linha.locator(".grow").inner_text()).split()) == "De quem é Cada lista pode ser de uma pessoa." and json.load(open(f"{DATA}/resolvia.json"))["prefs"]["app"].get("owners_on") is True,
              "on: Cada lista pode ser de uma pessoa., kept with the app")
        await linha.scroll_into_view_if_needed()
        await pg.screenshot(path=f"{SP}/shots/rvda-opcao-de-quem-e.png")
        await a.evaluate("(el) => el._go('/listas')"); await pg.wait_for_timeout(500)
        await a.evaluate("(el) => el._openCustomize(el._list('todo.casa'))"); await pg.wait_for_timeout(900)
        picks = [t.strip() for t in await sheet.locator(".owner-pick .pick").all_inner_texts()]
        check(picks == ["Todos", "Ana", "Beto"], f"Personalizar: De quem é, Todos and the people ({picks})")
        check(await sheet.locator(".owner-pick .pick.on").inner_text() == "Todos", "a list is everyone's by default")
        await sheet.locator(".owner-pick .pick", has_text="Beto").click(); await pg.wait_for_timeout(200)
        # 2.135.0 (o dono: "tirar fora essa o aviso de prazos vai só para xxxx, isso já está definido na config"): sem a frase
        check(await sheet.locator(".field:has(.owner-pick) .field-hint").count() == 0, "no hint about the alert")
        bb = [await x.bounding_box() for x in await sheet.locator(".owner-pick .pick").all()]
        # 2.175.0 (RE-T21): Todos and Ana side by side; Beto, alone in the last line, takes it whole (it ended with a gap)
        check(len({round(x["height"]) for x in bb}) == 1 and round(bb[0]["width"]) == round(bb[1]["width"]) and round(bb[2]["x"]) == round(bb[0]["x"]) and round(bb[2]["x"] + bb[2]["width"]) == round(bb[1]["x"] + bb[1]["width"]), f"the choices the same height, both lines up to the edge ({[(round(x['x']), round(x['width']), round(x['height'])) for x in bb]})")
        await pg.screenshot(path=f"{SP}/shots/rvda-owner.png")
        await sheet.locator(".btn.primary", has_text="Salvar").click(); await pg.wait_for_timeout(900)
        lp = json.load(open(f"{DATA}/resolvia.json"))["prefs"]["lists"].get("todo.casa", {})
        check(lp.get("owner") == "Beto", f"saved: the list is Beto's ({lp})")
        # off again: the list is everyone's on the screen, Personalizar saves without touching what was chosen
        await a.evaluate("(el) => el._saveAppPrefs({ owners_on: false })"); await pg.wait_for_timeout(700)
        check(await a.evaluate("(el) => el._list('todo.casa').owner") is None, "off: the list is everyone's on the screen")
        await a.evaluate("(el) => el._openCustomize(el._list('todo.casa'))"); await pg.wait_for_timeout(700)
        check(await a.locator(".sheet .owner-pick").count() == 0, "off: no De quem é in Personalizar")
        await a.locator(".sheet .btn.primary").click(); await pg.wait_for_timeout(700)
        check(json.load(open(f"{DATA}/resolvia.json"))["prefs"]["lists"].get("todo.casa", {}).get("owner") == "Beto", "saving Personalizar while off keeps Beto")
        await a.evaluate("(el) => el._saveAppPrefs({ owners_on: true })"); await pg.wait_for_timeout(700)
        check(await a.evaluate("(el) => el._list('todo.casa').owner") == "Beto", "on again: Beto's, as it was")
        pres = json.load(open(f"{SHARE}/resolvia/integracao.json"))
        check(pres.get("donos") == {"todo.casa": "Beto"}, f"the CronologIA gets it ({pres.get('donos')})")
        await a.evaluate("(el) => el._go('/config/opcoes')"); await pg.wait_for_timeout(700)
        prazos = a.locator(".panel").filter(has_text="Controlar prazos")
        n0 = len(notes())
        await prazos.locator(".remind-test").click(); await pg.wait_for_timeout(900)
        got = notes()[n0:]
        check(len(got) == 1 and got[0]["service"] == "mobile_app_pixel_8" and "Nada vence hoje" in got[0]["message"], f"Testar (Ana): the list of Beto isn't hers ({[(n['service'], n['message']) for n in got]})")
        # the alert off: nothing said about it (it won't come)
        await a.evaluate("(el) => el._saveAppPrefs({ due_alert: null })"); await pg.wait_for_timeout(600)
        await a.evaluate("(el) => el._openCustomize(el._list('todo.casa'))"); await pg.wait_for_timeout(600)
        check(await a.locator(".sheet .owner-pick .pick.on").inner_text() == "Beto" and await a.locator(".sheet .field:has(.owner-pick) .field-hint").count() == 0, "the alert off: De quem é says nothing about an alert")
        await a.locator(".sheet .owner-pick .pick", has_text="Todos").click()
        await a.locator(".sheet .btn.primary", has_text="Salvar").click(); await pg.wait_for_timeout(900)
        check("owner" not in json.load(open(f"{DATA}/resolvia.json"))["prefs"]["lists"].get("todo.casa", {}), "Todos: everyone's again")
        check(not errs, f"De quem é: no page errors {errs}")
        await ctx.close()
        # ?aba=prazos (the tap on the alert): the app opens on Sugestões (2.48.0; Prazos before), with what is due
        ctx = await b.new_context(viewport={"width": 390, "height": 844})
        ctx.set_default_timeout(8000)
        pg = await ctx.new_page()
        await pg.goto(URL + "?aba=prazos"); await pg.wait_for_timeout(1500)
        a = pg.locator("resolvia-panel")
        view = await a.evaluate("(el) => el._view().name")
        path = await pg.evaluate("() => (history.state && history.state.rvPath) || ''")
        check(view == "home" and path == "" and "aba=" not in pg.url and await a.locator(".due-head", has_text="Atrasados").count() == 1, f"the tap on the alert opens Sugestões ({view}, {path!r}, {pg.url})")
        await ctx.close()
        await b.close()

try: asyncio.run(main())
finally:
    app.kill(); fake.kill()
print(f"{n_ok} checks passed" if not failed else f"{len(failed)} FAILED, {n_ok} passed")
