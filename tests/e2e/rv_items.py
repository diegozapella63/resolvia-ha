# ResolvIA: the items of a list: reorder, add with the + below, edit (text, notes, date, time), complete and Desfazer, uncheck, delete and Desfazer, Limpar concluídos, + choosing the list, move to another list.
import os as _os
CRONOLOGIA = _os.environ.get("E2E_CRONOLOGIA", "")
RESOLVIA = _os.environ.get("E2E_RESOLVIA", "")
GERENCIA = _os.environ.get("E2E_GERENCIA", "")
INVENTARIA = _os.environ.get("E2E_INVENTARIA", "")
import asyncio, subprocess, os, json, time, shutil, re
from datetime import datetime, timedelta
from zoneinfo import ZoneInfo
from playwright.async_api import async_playwright
from playwright.async_api import Locator as _Locator, Page as _Page

# 2.126.1: no celular, o tecladoCalmo só deixa o app pôr o foco num campo depois do toque nele; o fill punha o foco sem tocar,
# e o texto se perdia. Antes do fill, o toque no campo, como a pessoa faz.
_loc_fill, _pg_fill = _Locator.fill, _Page.fill


async def _loc_fill_toque(self, valor, **kw):
    try:
        await self.dispatch_event("pointerdown", {"pointerType": "touch"}, timeout=kw.get("timeout"))
    except Exception:
        pass
    return await _loc_fill(self, valor, **kw)


async def _pg_fill_toque(self, seletor, valor, **kw):
    try:
        await self.dispatch_event(seletor, "pointerdown", {"pointerType": "touch"}, timeout=kw.get("timeout"))
    except Exception:
        pass
    return await _pg_fill(self, seletor, valor, **kw)


_Locator.fill, _Page.fill = _loc_fill_toque, _pg_fill_toque
SP = _os.environ["E2E_TMP"]
REPO = RESOLVIA
HA_PORT = _os.environ.get("E2E_HA_PORT", "8123")
APP_PORT = _os.environ.get("E2E_APP_PORT", "8099")
TZ = "America/Sao_Paulo"
DATA, SHARE = f"{SP}/rvit-data", f"{SP}/rvit-share"
for d in (DATA, SHARE): shutil.rmtree(d, ignore_errors=True)
fake = subprocess.Popen(["node", f"{REPO}/dev/fake-ha.mjs"], env=dict(os.environ, FAKE_HA_TOKEN="test", FAKE_HA_PORT=HA_PORT, TZ=TZ), stdout=open(f"{SP}/rvit_fake.log", "w"), stderr=subprocess.STDOUT)
time.sleep(0.6)
app = subprocess.Popen(["node", f"{REPO}/resolvia/rootfs/app/server.js"], env=dict(os.environ, TZ=TZ, RESOLVIA_DEV="1", HA_WS_URL=f"ws://127.0.0.1:{HA_PORT}/api/websocket", HA_TOKEN="test", DATA_DIR=DATA, SHARE_DIR=SHARE, PORT=APP_PORT), stdout=open(f"{SP}/rvit_app.log", "w"), stderr=subprocess.STDOUT)
time.sleep(1.0)
URL = f"http://127.0.0.1:{APP_PORT}/"
LISTAS = URL + "?aba=listas"  # 2.48.0: the app opens on Sugestões; these checks start on Listas
CASA, SHOP, TODO = "todo.casa", "todo.notas_e_rotinas_do_alexa_shopping_list", "todo.notas_e_rotinas_do_alexa_to_do_list"
passed, failed = 0, []
def check(c, label):
    global passed
    label = label.replace("\n", " ")
    print(("PASS " if c else "FAIL ") + label, flush=True)
    if c: passed += 1
    else: failed.append(label)
WS = """(m) => new Promise((res) => { const ws = new WebSocket(location.origin.replace('http', 'ws') + '/ws'); ws.onopen = () => ws.send(JSON.stringify({ id: 1, ...m })); ws.onmessage = (e) => { const r = JSON.parse(e.data); if (r.id !== 1 || r.type !== 'result') return; ws.close(); res(r.success ? r.result : { __error: r.error }); }; })"""
PASTE = """(el, text) => { const dt = new DataTransfer(); dt.setData('text/plain', text); const ev = new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true }); el.dispatchEvent(ev); return ev.defaultPrevented; }"""
# what is under the middle of an element (through the shadow root): to know a tap reaches it
HIT = """(el) => { const r = el.getBoundingClientRect(); const x = r.x + r.width / 2, y = r.y + r.height / 2; let h = document.elementFromPoint(x, y); while (h && h.shadowRoot) { const i = h.shadowRoot.elementFromPoint(x, y); if (!i || i === h) break; h = i; } return h === el || el.contains(h); }"""
local_now = lambda: datetime.now(ZoneInfo(TZ))
ymd = lambda d: d.strftime("%Y-%m-%d")

def sem_feriado(t):
    """O dia sem o nome do feriado: na véspera do Natal, «Amanhã · Natal»."""
    return t.split(" · ")[0]
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        ctx = await b.new_context(viewport={"width": 412, "height": 892}, device_scale_factor=2, color_scheme="dark", has_touch=True, timezone_id=TZ)
        await ctx.add_init_script("try{localStorage.setItem('resolvia-mais-detalhes','true')}catch(e){}")  # 2.183.0: o Novo item com o Mais detalhes aberto
        ctx.set_default_timeout(8000)
        pg = await ctx.new_page()
        errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.on("console", lambda m: m.type == "error" and errs.append(m.text))
        ws = lambda m: pg.evaluate(WS, m)
        async def items(eid=CASA):
            return (await ws({"type": "todo/item/list", "entity_id": eid}))["items"]
        async def item(summary, eid=CASA):
            return next((i for i in await items(eid) if i["summary"] == summary), None)
        async def wait_until(fn, secs=6):
            for _ in range(int(secs * 5)):
                try:
                    if await fn(): return True
                except Exception: pass
                await asyncio.sleep(0.2)
            return False
        async def last3():
            return [i["summary"] for i in await items()][-3:] == ["Leite", "Ovos", "Pão de forma"]
        async def status_is(summary, status):
            it = await item(summary)
            return bool(it) and it["status"] == status
        row = lambda text: pg.locator(".items .item", has_text=text)
        pending_texts = lambda: pg.locator(".panel.items").first.locator(".item:not(.done) .it-text").all_inner_texts()
        sheet_title = lambda: pg.locator(".sheet h3").inner_text()
        async def open_edit(text):
            await row(text).first.locator(".it-body").click(); await pg.wait_for_timeout(300)

        await pg.goto(LISTAS); await pg.wait_for_timeout(1300)
        # 2.96.1: a lista abre agrupada por Prazo (arrastar só no Sem prazo); por Quem faz, tudo em Nós mesmos, na ordem da lista
        await pg.evaluate("() => localStorage.setItem('resolvia-lista-agrupar', '\"quem\"')")
        await pg.locator(".list-card", has_text="Casa").click(); await pg.wait_for_timeout(600)
        check(await pg.locator(".detail-head h1").inner_text() == "Casa", "Casa opens")

        # ---- reorder: drag the grip of the last item above the first
        keys0 = await pg.locator(".panel.items .item[data-drag]").evaluate_all("(els) => els.map((e) => e.dataset.key)")
        check(len(keys0) == 3 and await pg.locator(".panel.items .item .grip").count() == 3, f"every pending item has a grip ({keys0})")
        grip = await pg.locator(f".item[data-key='{keys0[-1]}'] .grip").bounding_box()
        top = await pg.locator(f".item[data-key='{keys0[0]}']").bounding_box()
        await pg.mouse.move(grip["x"] + grip["width"] / 2, grip["y"] + grip["height"] / 2)
        await pg.mouse.down()
        await pg.mouse.move(grip["x"] + grip["width"] / 2, top["y"] + 4, steps=14)
        await pg.wait_for_timeout(150)
        await pg.screenshot(path=f"{SP}/shots/rvit-dragging.png")
        await pg.mouse.up(); await pg.wait_for_timeout(700)
        keys1 = await pg.locator(".panel.items .item[data-drag]").evaluate_all("(els) => els.map((e) => e.dataset.key)")
        check(keys1 == [keys0[-1]] + keys0[:-1], f"the screen shows the new order ({keys1})")
        ha_order = [i["uid"] for i in await items() if i["status"] == "needs_action"]
        check(ha_order == keys1, f"Home Assistant has the new order ({ha_order})")

        # ---- 2.108.1 (o dono: "tirar o adicionar item lá de cima, já tem o botão padrão embaixo"): no field at the top; the +
        # of the bar adds to this list
        check(await pg.locator("resolvia-panel").evaluate("el => !el.renderRoot.querySelector('.quick')"), "no Adicionar item field at the top")
        async def add(t):
            await pg.locator(".tab.fab").click(); await pg.wait_for_timeout(400)
            await pg.locator(".sheet textarea").nth(0).fill(t)
            await pg.locator(".sheet .btn.primary", has_text="Adicionar").click(); await pg.wait_for_timeout(700)
        await add("Comprar pilhas")
        check(await wait_until(lambda: item("Comprar pilhas")), "the + adds the item to Home Assistant")
        await pg.wait_for_timeout(300)
        check(await row("Comprar pilhas").count() == 1, "it shows up")
        await add("Ligar para o encanador")
        check(await wait_until(lambda: item("Ligar para o encanador")), "and another one")
        for t in ("Leite", "Ovos", "Pão de forma"):
            await pg.locator("resolvia-panel").evaluate("(el, t) => el._call('add_item', { item: t }, el._view().id)", t)
        check(await wait_until(last3), "three more, in order")

        # ---- edit: text, notes, date and time
        await open_edit("Comprar pilhas")
        check(await sheet_title() == "Editar item", "tapping an item opens Editar item")
        labels = [t.strip() for t in await pg.locator(".sheet .flabel").all_inner_texts()]
        # 2.78.0: Observações logo acima de Lista
        check(labels[:3] == ["Item", "Anexos", "Prazo"] and "Observações" in labels and labels.index("Observações") == labels.index("Lista") - 1, f"Casa: item, deadline, notes just above Lista ({labels})")
        tas = pg.locator(".sheet textarea")
        check(await tas.nth(0).input_value() == "Comprar pilhas", "the text is there")
        await tas.nth(0).fill("Comprar pilhas AA")
        await tas.nth(1).fill("Duracell, 4 unidades")
        hora = pg.locator(".sheet .field", has=pg.locator(".flabel", has_text="Horário"))
        check(await hora.count() == 0, "no time before a date")
        await pg.locator(".sheet .pick", has_text="Amanhã").click(); await pg.wait_for_timeout(150)
        check(await pg.locator(".sheet .pick.on", has_text="Amanhã").count() == 1 and await hora.count() == 1, "Amanhã chosen, the time appears (the list takes times)")
        # 2.48.0: Horário is Dia todo (chosen), 08:00 or Outro horário, side by side and the same size
        picks = hora.locator(".pick")
        check([t.strip() for t in await picks.all_inner_texts()] == ["Dia todo", "08:00", "Outro horário"] and await hora.locator(".pick.on").inner_text() == "Dia todo", f"Horário: Dia todo, 08:00, Outro horário ({await picks.all_inner_texts()})")
        boxes = [await picks.nth(k).bounding_box() for k in range(3)]
        check(abs(boxes[0]["width"] - boxes[1]["width"]) < 1 and abs(boxes[0]["y"] - boxes[1]["y"]) < 1 and abs(boxes[0]["height"] - boxes[2]["height"]) < 1, f"the same size, aligned ({boxes})")
        await picks.nth(1).click(); await pg.wait_for_timeout(150)
        check((await hora.locator(".pick.on").inner_text()).strip() == "08:00", "08:00 with a tap")
        # 2.52.0: Outro horário opens the times in the sheet of the app (selectsheet.js), from half to half an hour,
        # 24 hours: never the clock of the phone (with AM/PM)
        check(await pg.locator(".sheet input[type=time], .sheet input[type=date]").count() == 0, "no field of the phone for the date or the time")
        await picks.nth(2).click(); await pg.wait_for_timeout(600)
        ss = pg.locator(".ss-wrap.in .ss-sheet")
        opts = [t.strip() for t in await ss.locator(".ss-opt").all_inner_texts()]
        check(await ss.count() == 1 and (await ss.locator(".ss-head b").inner_text()).strip() == "Horário", "Outro horário: the sheet of the app, Horário")
        check(len(opts) == 48 and opts[0] == "00:00" and opts[-1] == "23:30" and not any("M" in o for o in opts), f"from half to half an hour, no AM/PM ({opts[:3]}…{opts[-2:]})")
        check(await ss.locator(".ss-opt.on").inner_text() == "08:00", "08:00 marked (the time it has)")
        await ss.locator(".ss-opt", has_text="14:30").click(); await pg.wait_for_timeout(600)
        check(await pg.locator(".ss-wrap").count() == 0 and await pg.locator(".sheet").count() == 1, "choosing closes only the sheet of the times")
        check((await hora.locator(".pick.on").inner_text()).strip() == "14:30", "another time: on Outro horário, with the time")
        check(await pg.locator("resolvia-panel").evaluate("(el) => !!el.renderRoot.activeElement && el.renderRoot.activeElement.classList.contains('time-other')"), "the focus back on Outro horário")
        await hora.screenshot(path=f"{SP}/shots/rvit-horario.png")
        await pg.screenshot(path=f"{SP}/shots/rvit-edit.png")
        await pg.locator(".sheet .btn.primary", has_text="Salvar").click(); await pg.wait_for_timeout(700)
        it = await item("Comprar pilhas AA")
        tomorrow = local_now().date() + timedelta(days=1)
        due = datetime.fromisoformat(it["due"].replace("Z", "+00:00")).astimezone(ZoneInfo(TZ)) if it and it.get("due") else None
        check(it and it.get("description") == "Duracell, 4 unidades", "renamed, with its notes, in Home Assistant")
        check(due and due.date() == tomorrow and due.strftime("%H:%M") == "14:30", f"due tomorrow at 14:30 ({it and it.get('due')})")
        r = row("Comprar pilhas AA")
        check(await r.locator(".it-desc").inner_text() == "Duracell, 4 unidades" and sem_feriado(await r.locator(".tag").inner_text()) == "Amanhã, 14:30", f"the row shows the notes and 'Amanhã, 14:30' ({await r.locator('.tag').all_inner_texts()})")
        # ---- 2.44.0: Mais › Configurações › Opções › Exibição › Observações off: no Observações field, unless the item already has notes
        flabels = lambda: pg.locator(".sheet .flabel").all_inner_texts()
        async def notes_switch():
            await pg.locator("resolvia-panel").evaluate("(el) => el._go('/config/opcoes')"); await pg.wait_for_timeout(600)
            sw = pg.locator("input[role=switch][aria-label='Observações']")
            hint = await pg.locator(".panel .row").filter(has=sw).locator(".hint").inner_text()
            on = await sw.is_checked()
            await sw.evaluate("(x) => x.click()"); await pg.wait_for_timeout(800)
            after = await pg.locator(".panel .row").filter(has=sw).locator(".hint").inner_text()
            await pg.screenshot(path=f"{SP}/shots/rvit-notes-{'off' if on else 'on'}.png")
            await pg.go_back(); await pg.wait_for_timeout(600)
            return on, hint, after
        on, hint, after = await notes_switch()
        check(on and hint == after == "Cada item ganha um campo para os detalhes.", f"Opções › Exibição › Observações: on by default, then off, the same sentence ({hint} / {after})")
        check(json.load(open(f"{DATA}/resolvia.json"))["prefs"]["app"].get("notes_off") is True, "Observações off: saved")
        check(await pg.locator(".detail-head h1").inner_text() == "Casa", "back in Casa")
        await pg.locator(".tab.fab").click(); await pg.wait_for_timeout(400)
        check("Observações" not in [t.strip() for t in await flabels()], f"Observações off: Novo item without Observações ({await flabels()})")
        await pg.locator(".sheet .icon-btn[aria-label='Fechar']").click(); await pg.wait_for_timeout(300)
        await open_edit("Leite")
        check("Observações" not in [t.strip() for t in await flabels()], f"Observações off: Editar item without notes, no Observações ({await flabels()})")
        await pg.locator(".sheet .icon-btn[aria-label='Fechar']").click(); await pg.wait_for_timeout(300)
        await open_edit("Comprar pilhas AA")
        fl = [t.strip() for t in await flabels()]
        check(fl[0] == "Item" and "Observações" in fl and await tas.nth(1).input_value() == "Duracell, 4 unidades", f"Observações off: an item with notes keeps its field (to see or clear them) ({fl})")
        await pg.locator(".sheet .icon-btn[aria-label='Fechar']").click(); await pg.wait_for_timeout(300)
        check(await row("Comprar pilhas AA").locator(".it-desc").inner_text() == "Duracell, 4 unidades", "Observações off: the notes still show in the list")
        on, hint, after = await notes_switch()
        check(not on and after == "Cada item ganha um campo para os detalhes." and "notes_off" not in json.load(open(f"{DATA}/resolvia.json"))["prefs"]["app"], "Observações on again: saved")
        await pg.locator(".tab.fab").click(); await pg.wait_for_timeout(400)
        check("Observações" in [t.strip() for t in await flabels()], f"Observações on: Novo item has Observações again ({await flabels()})")
        await pg.locator(".sheet .icon-btn[aria-label='Fechar']").click(); await pg.wait_for_timeout(300)
        # Dia todo: only the date
        await open_edit("Comprar pilhas AA")
        await pg.locator(".sheet .pick", has_text="Dia todo").click(); await pg.wait_for_timeout(150)
        await pg.locator(".sheet .btn.primary").click(); await pg.wait_for_timeout(700)
        check((await item("Comprar pilhas AA")).get("due") == ymd(tomorrow), "Dia todo: a date without time")
        check(sem_feriado(await row("Comprar pilhas AA").locator(".tag").inner_text()) == "Amanhã", "chip 'Amanhã'")
        # Outra data
        later = local_now().date() + timedelta(days=12)
        await open_edit("Comprar pilhas AA")
        # 2.52.0: Outra data opens a month in the look of the app under the choices, never the calendar of the phone
        cal = pg.locator(".sheet .cal")
        check(await cal.count() == 0, "the month folded at first")
        await pg.locator(".sheet .pick", has_text="Outra data").click(); await pg.wait_for_timeout(500)
        months_pt = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"]
        title = (await cal.locator(".cal-title").inner_text()).strip()
        check(await cal.count() == 1 and title == f"{months_pt[tomorrow.month - 1].capitalize()} de {tomorrow.year}", f"Outra data: the month of the date it has ({title})")
        check(await cal.locator(".cal-day.on").inner_text() == str(tomorrow.day), "its day marked")
        check(await cal.locator(".cal-day.today").count() == (1 if tomorrow.month == local_now().month else 0), "today with its ring")
        check(await cal.evaluate("(c) => { const r = c.getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight + 1; }"), "the month in view")
        await cal.screenshot(path=f"{SP}/shots/rvit-mes.png")
        if later.month != tomorrow.month:
            await cal.get_by_role("button", name="Próximo mês").click(); await pg.wait_for_timeout(200)
        await cal.locator(".cal-day").filter(has_text=re.compile(f"^{later.day}$")).click(); await pg.wait_for_timeout(300)
        check(await cal.count() == 0, "a tap on a day picks it and folds the month")
        other = await pg.locator(".sheet .pick.on").first.inner_text()
        check(other.strip().startswith(str(later.day)), f"the other date shows on its button ({other.strip()})")
        await pg.locator(".sheet .btn.primary").click(); await pg.wait_for_timeout(700)
        check((await item("Comprar pilhas AA")).get("due") == ymd(later), "Outra data saved")
        # Sem prazo, and the notes cleared
        await open_edit("Comprar pilhas AA")
        await pg.locator(".sheet .pick", has_text="Sem prazo").click()
        # 2.107.4 («nada abre o teclado sozinho»): no celular, o foco num campo só vem do toque nele; o fill("") apaga com o
        # Delete, que precisa do foco
        await tas.nth(1).click(); await tas.nth(1).fill("")
        await pg.locator(".sheet .btn.primary").click(); await pg.wait_for_timeout(700)
        it = await item("Comprar pilhas AA")
        check("due" not in it and "description" not in it, f"no deadline, no notes ({it})")
        check(await row("Comprar pilhas AA").locator(".chips").count() == 0 and await row("Comprar pilhas AA").locator(".it-desc").count() == 0, "the row is plain again")
        # Enter saves; Escape and the backdrop close without saving
        await open_edit("Comprar pilhas AA")
        await tas.nth(0).fill("Comprar pilhas AAA"); await tas.nth(0).press("Enter"); await pg.wait_for_timeout(700)
        check(await pg.locator(".sheet").count() == 0 and await item("Comprar pilhas AAA"), "Enter in the text saves")
        await open_edit("Comprar pilhas AAA")
        # 2.108.0: com uma mudança, o Esc e o toque fora perguntam «Salvar as mudanças?»; o Descartar fecha sem salvar
        await tas.nth(0).fill("Não salvar isto"); await tas.nth(0).press("Escape")
        await pg.locator(".sair-descartar").click(); await pg.wait_for_timeout(400)
        check(await pg.locator(".sheet").count() == 0 and await item("Comprar pilhas AAA"), "Escape asks, and Descartar closes without saving")
        await open_edit("Comprar pilhas AAA")
        await tas.nth(0).fill("Nem isto"); await pg.locator(".scrim").click(position={"x": 200, "y": 60})
        await pg.locator(".sair-descartar").click(); await pg.wait_for_timeout(400)
        check(await pg.locator(".sheet").count() == 0 and await item("Comprar pilhas AAA"), "tapping outside asks, and Descartar closes without saving")

        # ---- complete, Desfazer, uncheck
        await row("Comprar pilhas AAA").locator(".check").click(); await pg.wait_for_timeout(250)
        check(await pg.locator(".toast span").inner_text() == "Concluído: Comprar pilhas AAA" and await pg.locator(".toast button").inner_text() == "Desfazer", "toast with Desfazer")
        check(await wait_until(lambda: status_is("Comprar pilhas AAA", "completed")), "completed in Home Assistant")
        await pg.screenshot(path=f"{SP}/shots/rvit-toast.png")
        await pg.locator(".toast button", has_text="Desfazer").click()
        check(await wait_until(lambda: status_is("Comprar pilhas AAA", "needs_action")), "Desfazer: pending again")
        await pg.wait_for_timeout(1200)
        check(await pg.locator(".items .item.done").count() == 0 and await pg.locator(".feitos").count() == 0, "nothing in Concluídos")
        await row("Comprar pilhas AAA").locator(".check").click(); await pg.wait_for_timeout(1400)
        toggle = pg.locator(".feitos > .grp-h")
        check(await toggle.count() == 1 and (await toggle.inner_text()).split() == ["Concluídos", "1", "item"] and await toggle.get_attribute("aria-expanded") == "false", "after a moment it goes to Concluídos (closed)")
        check("Comprar pilhas AAA" not in await pending_texts(), "and leaves the pending ones")
        await toggle.click(); await pg.wait_for_timeout(300)
        done_row = pg.locator(".item.done", has_text="Comprar pilhas AAA")
        check(await done_row.count() == 1 and await done_row.locator(".check").get_attribute("aria-label") == "Marcar como pendente", "open: the done item, with its check on")
        await pg.screenshot(path=f"{SP}/shots/rvit-done.png")
        await done_row.locator(".check").click()
        check(await wait_until(lambda: status_is("Comprar pilhas AAA", "needs_action")), "unchecking makes it pending in Home Assistant")
        await pg.wait_for_timeout(400)
        check("Comprar pilhas AAA" in await pending_texts(), "back among the pending ones")

        # ---- + inside the list: the sheet is for this list, with notes and a deadline
        await pg.locator(".tab.fab").click(); await pg.wait_for_timeout(400)
        check(await sheet_title() == "Novo item" and await pg.locator(".sheet .pick.list.on").inner_text() == "Casa", "Adicionar inside Casa: for Casa")
        await pg.locator(".sheet textarea").nth(0).fill("Consertar a torneira")
        await pg.locator(".sheet textarea").nth(1).fill("Vazando na cozinha")
        await pg.locator(".sheet .pick", has_text="Amanhã").click()
        await pg.locator(".sheet .btn.primary", has_text="Adicionar").click(); await pg.wait_for_timeout(800)
        it = await item("Consertar a torneira")
        check(it and it.get("description") == "Vazando na cozinha" and it.get("due") == ymd(tomorrow), f"added with notes and deadline ({it})")
        toast = await pg.locator(".toast span").all_inner_texts()
        check(not any(t.startswith("Adicionado em") for t in toast) and sem_feriado(await row("Consertar a torneira").locator(".tag").inner_text()) == "Amanhã", f"no 'Adicionado em' toast inside the list itself; the row shows it ({toast})")

        # ---- delete, and Desfazer brings it back with its notes and deadline
        await open_edit("Consertar a torneira")
        await pg.locator(".sheet .btn.danger[aria-label='Apagar']").click(); await pg.wait_for_timeout(500)
        check(await item("Consertar a torneira") is None and await row("Consertar a torneira").count() == 0, "deleted")
        check(await pg.locator(".toast span").inner_text() == "Item apagado", "toast 'Item apagado'")
        await pg.locator(".toast button", has_text="Desfazer").click(); await pg.wait_for_timeout(800)
        it = await item("Consertar a torneira")
        check(it and it.get("description") == "Vazando na cozinha" and it.get("due") == ymd(tomorrow), f"Desfazer: back with notes and deadline ({it})")

        # ---- Limpar concluídos (2.107.8: at the end of the done ones), right after completing (the toast must not cover the sheet's buttons)
        for t in ("Leite", "Passar pano"):
            await row(t).first.locator(".check").click(); await pg.wait_for_timeout(300)
        await pg.wait_for_timeout(900)
        menu = pg.locator(".feitos .limpar")
        check(await menu.count() == 1, "the done ones have Limpar")
        await menu.click(); await pg.wait_for_timeout(300)
        check(await pg.locator(".sheet .confirm-text").inner_text() == "2 itens concluídos vão ser apagados de “Casa”.", "it asks first, saying how many")
        await pg.locator(".sheet .btn", has_text="Cancelar").click(); await pg.wait_for_timeout(400)
        check(len([i for i in await items() if i["status"] == "completed"]) == 2, "Cancelar keeps them")
        await row("Ovos").locator(".check").click(); await pg.wait_for_timeout(1200)
        await pg.locator(".feitos .limpar").click(); await pg.wait_for_timeout(350)
        check(await pg.locator(".toast").count() == 1, "(a toast is showing)")
        btn = pg.locator(".sheet .btn.primary", has_text="Limpar")
        check(await btn.evaluate(HIT), "the toast does not cover the sheet's buttons")
        await pg.screenshot(path=f"{SP}/shots/rvit-clear.png")
        await btn.click(timeout=3000); await pg.wait_for_timeout(600)
        check(not [i for i in await items() if i["status"] == "completed"], "Limpar: no completed items left in Home Assistant")
        check(await pg.locator(".toast span").inner_text() == "Concluídos apagados" and await pg.locator(".feitos").count() == 0, "toast, and no Concluídos")

        # ---- move to another list
        await open_edit("Pão de forma")
        await pg.locator(".sheet .pick.list", has_text="To-do list").click(); await pg.wait_for_timeout(150)
        check(await pg.locator(".sheet .btn.primary").inner_text() == "Mover", "choosing another list turns Salvar into Mover")
        check(await pg.locator(".sheet .flabel", has_text="Observações").count() == 1 and await pg.locator(".sheet .flabel", has_text="Prazo").count() == 1,
              "the fields follow the list it goes to (2.58.0 and 2.166.0: the deadline and the notes kept by the app)")
        await pg.locator(".sheet .btn.primary").click(); await pg.wait_for_timeout(900)
        check(await item("Pão de forma") is None and await item("Pão de forma", TODO), "moved: out of Casa, into To-do list")
        check(await pg.locator(".toast span").inner_text() == "Movido para To-do list", "toast 'Movido para To-do list'")

        # ---- + from the home: choose the list; the last one is remembered
        await pg.locator(".detail-head .icon-btn[aria-label='Voltar']").click(); await pg.wait_for_timeout(500)
        await pg.locator(".tab.fab").click(); await pg.wait_for_timeout(400)
        lists = [t.strip() for t in await pg.locator(".sheet .pick.list").all_inner_texts()]
        check(sorted(lists) == sorted(["Shopping list", "To-do list", "Casa", "Problem List"]), f"the lists that take new items ({lists})")
        check(await pg.locator(".sheet .pick.list.on").inner_text() == "Casa", "the last list used comes chosen")
        await pg.locator(".sheet .pick.list", has_text="Shopping list").click(); await pg.wait_for_timeout(200)
        labels = [t.strip() for t in await pg.locator(".sheet .flabel").all_inner_texts()]
        check("Observações" in labels and "Prazo" in labels, f"Shopping list: notes and a deadline of the app ({labels})")
        await pg.locator(".sheet textarea").first.fill("Detergente")
        await pg.screenshot(path=f"{SP}/shots/rvit-add-home.png")
        await pg.locator(".sheet .btn.primary").click(); await pg.wait_for_timeout(800)
        check(await item("Detergente", SHOP), "added to the Shopping list")
        check(await pg.locator(".toast span").inner_text() == "Adicionado em Shopping list", "toast 'Adicionado em Shopping list'")
        await pg.locator(".tab.fab").click(); await pg.wait_for_timeout(400)
        check(await pg.locator(".sheet .pick.list.on").inner_text() == "Shopping list", "next time, the Shopping list comes chosen")
        await pg.locator(".sheet .btn.primary").click(); await pg.wait_for_timeout(300)
        check(await pg.locator(".sheet").count() == 1, "Adicionar without text keeps the sheet open")
        await pg.locator(".sheet .icon-btn[aria-label='Fechar']").click(); await pg.wait_for_timeout(300)

        # ---- the home adds up what Home Assistant has
        total = 0
        for eid in (CASA, SHOP, TODO, "todo.analise_dos_dispositivos_problem_list"):
            total += len([i for i in await items(eid) if i["status"] == "needs_action"])
        await pg.locator("nav .tab", has_text="Agora").click(); await pg.wait_for_timeout(500)
        big = (await pg.locator(".now-hero .hero-big").inner_text()).split("\n")[0].strip()
        check(big == str(total), f"Agora: the notebook page counts every pending item ({big} == {total})")
        await pg.locator("nav .tab", has_text="Catálogo").click(); await pg.wait_for_timeout(500)
        check(await pg.locator(".hero").count() == 0, "2.97.0: Listas without the notebook page")
        casa_n = len([i for i in await items() if i["status"] == "needs_action"])
        card = pg.locator(".list-card", has_text="Casa")  # 2.175.0 (RE-T16): the pending ones only in the number
        check((await card.locator(".lc-num").inner_text()).strip() == str(casa_n) and "pendente" not in await card.inner_text(), f"the Casa card ({await card.inner_text()!r})")
        # a link in an item: a short chip that opens the page
        await pg.locator(".list-card", has_text="To-do list").click(); await pg.wait_for_timeout(500)
        lnk = row("Ver sobre").locator("a.lnk")
        check(await lnk.get_attribute("href") == "https://www.home-assistant.io/integrations/todo/" and await lnk.get_attribute("target") == "_blank" and "home-assistant.io" in await lnk.inner_text(), f"the link becomes a chip ({await lnk.inner_text()})")
        await pg.screenshot(path=f"{SP}/shots/rvit-link.png")
        check(not errs, f"no page errors {errs[:3]}")
        await b.close()

try:
    asyncio.run(main())
finally:
    app.terminate(); fake.terminate()
print(f"{passed} checks passed" if not failed else f"{len(failed)} FAILED, {passed} passed")
