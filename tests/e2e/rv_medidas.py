# 2.175.0: the measures and the names, on a real house (the rooms and the equipment of the InventarIA, the points of the
# CronologIA, invented): no row of choices ends with a gap (RE-T21), the Resumo and the Uso da IA whole at 320 px (RE-T19),
# Fotos e mensagens and Anexos with the same buttons (RE-T28), the icons and the letters of the table (RE-T27), what is done,
# locked or paused still readable (RE-T25), and one name for each thing (RE-T29)
import os as _os
RESOLVIA = _os.environ.get("E2E_RESOLVIA", "")
import asyncio, datetime, http.server, json, os, re, shutil, subprocess, threading, time, urllib.request
from playwright.async_api import async_playwright
from historico_lib import semear
SP = _os.environ["E2E_TMP"]
REPO = RESOLVIA
HA_PORT = _os.environ.get("E2E_HA_PORT", "8123")
APP_PORT = _os.environ.get("E2E_APP_PORT", "8099")
INV_PORT = _os.environ.get("E2E_INV_PORT", "8097")
TZ = "America/Sao_Paulo"
DATA, SHARE = f"{SP}/rvm-data", f"{SP}/rvm-share"
for d in (DATA, SHARE): shutil.rmtree(d, ignore_errors=True)
for d in (DATA, f"{SHARE}/cronologia", f"{SHARE}/inventario", f"{SP}/shots"): os.makedirs(d, exist_ok=True)
hoje = datetime.date.today()
dia = lambda n: (hoje + datetime.timedelta(days=n)).isoformat()

# the InventarIA (its two answers): five rooms, with short and long names, and four items
COMODOS = [("coz", "Cozinha"), ("sal", "Sala de estar"), ("ban", "Banheiro da suíte"), ("qua", "Quarto das crianças"), ("are", "Área de serviço")]
ITENS = [("coz-1", "Geladeira", "coz"), ("coz-2", "Fogão", "coz"), ("sal-1", "Ar-condicionado", "sal"), ("are-1", "Máquina de lavar", "are")]
class Inventaria(http.server.BaseHTTPRequestHandler):
    def do_GET(self):
        corpo = {"versao": "1.200.0", "comodos": [{"id": i, "nome": n, "itens": 1} for i, n in COMODOS], "itens": [{"id": i, "nome": n, "comodo": c} for i, n, c in ITENS]}
        b = json.dumps(corpo).encode()
        self.send_response(200); self.send_header("Content-Type", "application/json"); self.send_header("Content-Length", str(len(b))); self.end_headers(); self.wfile.write(b)
    def log_message(self, *a): pass
inv = http.server.ThreadingHTTPServer(("127.0.0.1", int(INV_PORT)), Inventaria)
threading.Thread(target=inv.serve_forever, daemon=True).start()
json.dump({"app": "InventarIA", "versao": "1.200.0", "url": f"http://127.0.0.1:{INV_PORT}", "chave": "k"}, open(f"{SHARE}/inventario/integracao.json", "w", encoding="utf-8"))

fake = subprocess.Popen(["node", f"{REPO}/dev/fake-ha.mjs"], env=dict(os.environ, FAKE_HA_TOKEN="test", FAKE_HA_PORT=HA_PORT, FAKE_HA_EXTRA="1", TZ=TZ), stdout=open(f"{SP}/rvm_fake.log", "a"), stderr=subprocess.STDOUT)
time.sleep(0.6)
js = """const ws = new WebSocket('ws://127.0.0.1:%s/api/websocket'); ws.onmessage = (e) => { const m = JSON.parse(e.data);
 if (m.type === 'auth_required') ws.send(JSON.stringify({type:'auth', access_token:'test'}));
 else if (m.type === 'auth_ok') ws.send(JSON.stringify({id:1, type:'todo/item/list', entity_id:'todo.casa'}));
 else if (m.id === 1) { console.log(JSON.stringify(m.result.items)); ws.close(); } };""" % HA_PORT
CASA = json.loads(subprocess.check_output(["node", "-e", js]).decode())
uid = lambda nome: next(i["uid"] for i in CASA if i["summary"] == nome)
json.dump({"app": "CronologIA", "versao": "1.221.0", "gravado_em": datetime.datetime.now(datetime.timezone.utc).isoformat().replace("+00:00", "Z"), "placar": {"ativo": True, "periodo": "semana", "participantes": ["Ana", "Beto"]},
           "espelho": {"todo.casa": {uid("Passar pano na casa"): {"pontos": 10, "tipo": "rotina"}}}, "pessoas": [{"nome": "Ana", "pet": False, "cor": "menta"}, {"nome": "Beto", "pet": False, "cor": "lilas"}]}, open(f"{SHARE}/cronologia/integracao.json", "w", encoding="utf-8"))
json.dump({"version": 1, "prefs": {"lists": {}, "app": {"rooms_on": True, "equips_on": True, "repeat_on": True, "points_on": True, "show_done": True}}}, open(f"{DATA}/resolvia.json", "w"))
semear(DATA)
json.dump({"dias": {dia(0): {"chamadas": 12, "tokens": 21000, "custo_usd": 0.43, "tipos": {"mensagem": 12}}, (hoje.replace(day=1)).isoformat(): {"chamadas": 240, "tokens": 900000, "custo_usd": 12.0, "tipos": {"mensagem": 240}}}, "ultimas": []}, open(f"{DATA}/uso_ia.json", "w"))
app = subprocess.Popen(["node", f"{REPO}/resolvia/rootfs/app/server.js"], env=dict(os.environ, TZ=TZ, RESOLVIA_DEV="1", RESOLVIA_DEV_USER_ID="u-ana", HA_WS_URL=f"ws://127.0.0.1:{HA_PORT}/api/websocket", HA_REST_URL=f"http://127.0.0.1:{HA_PORT}/api", HA_TOKEN="test", DATA_DIR=DATA, SHARE_DIR=SHARE, PORT=APP_PORT), stdout=open(f"{SP}/rvm_app.log", "w"), stderr=subprocess.STDOUT)
time.sleep(1.2)
URL = f"http://127.0.0.1:{APP_PORT}/"
passed, failed = 0, []
def check(c, label):
    global passed
    label = label.replace("\n", " ")
    print(("PASS " if c else "FAIL ") + label, flush=True)
    if c: passed += 1
    else: failed.append(label)

# every row of choices: how far its last button is from the edge, and what goes past it
FILEIRAS = """(el) => { const r = el.renderRoot, base = r.querySelector('.sheet') || r.querySelector('main'); const ruins = []; let n = 0;
  for (const g of base.querySelectorAll('.chip-row, .seg, .bulk-ext, .photo-acts')) { if (!g.getClientRects().length) continue; const c = getComputedStyle(g), b = g.getBoundingClientRect();
    const dir = b.right - parseFloat(c.paddingRight) - parseFloat(c.borderRightWidth), ls = {};
    for (const e of g.children) { if (!e.getClientRects().length || getComputedStyle(e).position === 'absolute') continue; const x = e.getBoundingClientRect(), k = Math.round(x.top); (ls[k] = ls[k] || []).push(x); }
    for (const l of Object.values(ls)) { n++; const fim = Math.max(...l.map((x) => x.right)); const larg = l.map((x) => x.width);
      if (Math.abs(dir - fim) > 1.5 || Math.max(...larg) - Math.min(...larg) > 1.5) ruins.push([(g.closest('.field') || g).textContent.replace(/\\s+/g, ' ').trim().slice(0, 30), Math.round(dir - fim), l.map((x) => Math.round(x.width))]); } }
  return [n, ruins]; }"""
# the icon of each button with a word: beside it, never above, in the size of its role
ICONES = """(el) => { const r = el.renderRoot, base = r.querySelector('.sheet') || r.querySelector('main'); const ruins = []; let n = 0;
  for (const b of base.querySelectorAll('.btn, .pick, .text-btn')) { const i = b.querySelector(':scope > svg'); const t = (b.innerText || '').trim(); if (!i || !t || !b.getClientRects().length) continue; n++;
    const a = i.getBoundingClientRect(), p = b.classList.contains('pick') ? 17 : 18; if (Math.abs(a.width - p) > 0.6) ruins.push([t.slice(0, 24), a.width]); }
  return [n, ruins]; }"""
# the contrast of the text of each element with what is behind it (the opacity of the parents counts)
CONTRASTE = """(el, sel) => { const cor = (s) => { const m = (s.match(/[\\d.]+/g) || []).map(Number); return s.startsWith('color(srgb') ? [m[0] * 255, m[1] * 255, m[2] * 255, m[3] === undefined ? 1 : m[3]] : [m[0], m[1], m[2], m[3] === undefined ? 1 : m[3]]; };
  const sobre = (f, b) => [0, 1, 2].map((k) => f[k] * f[3] + b[k] * (1 - f[3])).concat(1); const luz = (c) => { const v = c.slice(0, 3).map((x) => { x /= 255; return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; }); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; };
  const pai = (e) => e.assignedSlot || e.parentElement || (e.getRootNode().host || null);
  return [...el.renderRoot.querySelectorAll(sel)].filter((e) => e.getClientRects().length).map((e) => { const camadas = []; let op = 1; for (let x = e; x; x = pai(x)) { const c = getComputedStyle(x); camadas.push(cor(c.backgroundColor)); op *= +c.opacity; }
    let fundo = [255, 255, 255, 1]; for (const c of camadas.reverse()) if (c[3]) fundo = sobre(c, fundo); const f = cor(getComputedStyle(e).color); f[3] *= op; const a = luz(sobre(f, fundo)), b = luz(fundo); return [Math.round(((Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)) * 100) / 100, e.textContent.trim().slice(0, 24)]; }).sort((a, b) => a[0] - b[0]); }"""
FORA = "() => document.documentElement.scrollWidth > innerWidth"
# the buttons that go out of the inner edge of their card or box: [how many buttons, [the name, the box, left, right]]
FORA_CAIXA = """(el) => { const bs = [...el.renderRoot.querySelectorAll('main .btn')].filter((b) => b.offsetWidth), ruins = [];
  for (const b of bs) { let p = b.parentElement; while (p && !/(^|\\s)(sub-box|panel|card)(\\s|$)/.test(p.className || '')) p = p.parentElement; if (!p) continue;
    const x = b.getBoundingClientRect(), y = p.getBoundingClientRect(), s = getComputedStyle(p), e = Math.round(x.left - y.left - parseFloat(s.paddingLeft) - parseFloat(s.borderLeftWidth)), d = Math.round(y.right - parseFloat(s.paddingRight) - parseFloat(s.borderRightWidth) - x.right);
    if (e < 0 || d < 0) ruins.push([b.textContent.replace(/\\s+/g, ' ').trim(), p.className, e, d]); }
  return [bs.length, ruins]; }"""
# the names of a bar of choices: what is left between the end of the text and the end of its box (below 0 a letter is cut)
NOMES_SEG = "(el) => [...el.renderRoot.querySelectorAll('.agrupar-seg button > span')].map((s) => { const r = document.createRange(); r.selectNodeContents(s); return [s.textContent.trim(), +(s.getBoundingClientRect().right - Math.max(...[...r.getClientRects()].map((x) => x.right))).toFixed(2) + 0]; })"
# the numbers of the Relatório, row by row: [how many, the space at the end]
NUMEROS = "(g) => { const f = {}; for (const d of g.children) { const r = d.getBoundingClientRect(); (f[Math.round(r.top)] ||= []).push(r.right); } const fim = g.getBoundingClientRect().right; return Object.values(f).map((x) => [x.length, Math.round(fim - Math.max(...x))]); }"
# the names that went out (RE-T29): the thing is the item; what is done, Concluído; what is late, Atrasado; where a list comes from, De onde vem
VELHOS = re.compile(r"\b(Pendências?|pendências?|Atrasadas?|Concluídas?|Criadas?|Repetidas?|Resolvidos?|resolvidos?|[Ff]eitos|Dispositivo|Agrupar por aparelho|Anexar na tarefa)\b")

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        errs = []
        ctx = await b.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=2, color_scheme="light", has_touch=True, timezone_id=TZ)
        await ctx.add_init_script("try{localStorage.setItem('resolvia-mais-detalhes','true')}catch(e){}")  # 2.183.0: o Novo item com o Mais detalhes aberto
        ctx.set_default_timeout(9000)
        await ctx.add_init_script("try{for(const k of ['incluir','agrupar','lista-agrupar','listas-agrupar'])if(localStorage.getItem(`resolvia-${k}-fechado`)===null)localStorage.setItem(`resolvia-${k}-fechado`,'false')}catch(e){}")
        pg = await ctx.new_page()
        pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto(URL); await pg.locator("resolvia-panel .page-title").wait_for()
        a = pg.locator("resolvia-panel"); sheet = a.locator(".sheet")
        async def tam(w, h=None): await pg.set_viewport_size({"width": w, "height": h or (844 if w < 700 else 900)}); await pg.wait_for_timeout(350)
        async def go(path): await a.evaluate("(el, p) => el._go(p)", path); await pg.wait_for_timeout(600)
        async def fecha(): await a.evaluate("(el) => el._closeSheet()"); await pg.wait_for_timeout(300)
        async def fotos(nome, alto=False, larguras=(390, 320, 1000, 1280)):
            for w in larguras:
                for cor in ("light", "dark"):
                    await pg.emulate_media(color_scheme=cor); await tam(w)
                    if alto:
                        h = await a.evaluate("(el) => { const m = el.renderRoot.querySelector('.sheet') || el.renderRoot.querySelector('main'); return Math.min(3200, m.scrollHeight + 140); }")
                        await tam(w, max(844, h))
                    check(not await pg.evaluate(FORA), f"{nome} {w} px {cor}: nothing wider than the screen")
                    await pg.screenshot(path=f"{SP}/shots/rvm-{nome}-{w}-{'claro' if cor == 'light' else 'escuro'}.png")
            await pg.emulate_media(color_scheme="light"); await tam(390)
        for _ in range(60):
            if await a.evaluate("(el) => el._aiInfo().images && el._roomsOn() && (el._rooms.comodos || []).length === 5"): break
            await pg.wait_for_timeout(250)
        ws = lambda *msgs: pg.evaluate("""(msgs) => new Promise((res) => { const ws = new WebSocket(location.origin.replace('http','ws') + '/ws'); let n = 0; const ruins = []; ws.onopen = () => msgs.forEach((m, k) => ws.send(JSON.stringify({id: k + 1, ...m}))); ws.onmessage = (e) => { const r = JSON.parse(e.data); if (r.type !== 'result') return; if (!r.success) ruins.push(r.error); if (++n === msgs.length) { ws.close(); res(ruins); } }; })""", list(msgs))
        por = lambda item, **k: {"type": "call_service", "domain": "todo", "service": "add_item", "service_data": {"item": item, **k}, "target": {"entity_id": "todo.casa"}}
        FILTRO, JANELAS_ = {"entity_id": "todo.casa", "summary": "Trocar filtro do ar"}, {"entity_id": "todo.casa", "summary": "Lavar as janelas"}
        r = await ws(por("Podar a jabuticabeira", due_date=dia(-3), description="A tesoura está no depósito"), por("Lavar as janelas", due_date=dia(0)), por("Comprar o presente da Ana"), por("Regar as plantas"),
                     {"type": "resolvia/equips/set", **FILTRO, "equips": ["sal-1"]}, {"type": "resolvia/points/set", **FILTRO, "points": 10}, {"type": "resolvia/rooms/set", **JANELAS_, "rooms": ["sal", "qua"]}, {"type": "resolvia/points/set", **JANELAS_, "points": 5}, {"type": "resolvia/external/set", **JANELAS_, "value": "Beto da limpeza"})
        check(r == [], f"the invented house ({r})")
        await pg.wait_for_timeout(1200)
        for feito in ("Comprar o presente da Ana", "Regar as plantas"):
            await a.evaluate("(el, n) => { const l = el._list('todo.casa'); return el._toggle(l, l.items.find((i) => i.summary === n)); }", feito); await pg.wait_for_timeout(700)
            quem = a.locator(".sheet button", has_text="Ana")
            if await quem.count(): await quem.first.click(); await pg.wait_for_timeout(300)
        await pg.reload(); await a.locator(".page-title").wait_for(); await pg.wait_for_timeout(1000)
        await a.evaluate("(el) => { const l = el._list('todo.casa'); return el._openEdit(l, l.items.find((i) => i.summary === 'Trocar filtro do ar')); }"); await pg.wait_for_timeout(500)
        check(await sheet.count() == 1, "the window of the item opens"); await fecha()

        # ---- RE-T21, RE-T27: each window, in every width: the rows end at the edge and the icons have the size of their role
        async def novo(): await a.evaluate("(el) => el._openAdd('todo.casa')")
        async def editar(): await a.evaluate("(el) => { const l = el._list('todo.casa'); return el._openEdit(l, l.items.find((i) => i.summary === 'Trocar filtro do ar')); }")
        async def ler(): await a.evaluate("(el) => el._openImport(null, 'pick')")
        async def lista(): await a.evaluate("(el) => el._openCustomize(el._list('todo.casa'))")
        async def marca(qual):
            await go("/lista/todo.casa"); await a.evaluate("(el) => el._startSelect(el._list('todo.casa'))"); await pg.wait_for_timeout(300)
            for k in range(2): await a.locator(".item.selecting:not(.locked)").nth(k).click(); await pg.wait_for_timeout(120)
            await a.locator(".sel-bar .btn", has_text=qual).click()
        JANELAS = [("Novo item", novo), ("Editar item", editar), ("Ler com IA", ler), ("Personalizar", lista), ("Alterar", lambda: marca("Alterar")), ("Mover", lambda: marca("Mover"))]
        ABRE = "(el) => { for (const h of el.renderRoot.querySelectorAll('.sheet .field.dobravel > .flabel[aria-expanded=false]')) h.click(); }"
        for nome, abre in JANELAS:
            await tam(390); await abre(); await pg.wait_for_timeout(500); await a.evaluate(ABRE); await pg.wait_for_timeout(250)
            check(await sheet.count() == 1, f"{nome}: open")
            for w in (320, 360, 390, 430, 600, 768, 1000, 1280):
                await tam(w); n, ruins = await a.evaluate(FILEIRAS)
                check(n > 0 and not ruins, f"{nome} {w} px: the {n} rows of choices end at the edge, the buttons of a row alike {ruins[:3]}")
            n, ruins = await a.evaluate(ICONES)
            check(not ruins, f"{nome}: the icon of the {n} buttons with the size of its role {ruins[:4]}")
            await fecha()
            if nome in ("Alterar", "Mover"): await a.evaluate("(el) => el._sel && el._endSelect()"); await go("/")
        await tam(390)

        # ---- RE-T28: one title per field, the five buttons alike, the icon beside the text
        await novo(); await pg.wait_for_timeout(500)
        tits = [" ".join(t.split()) for t in await sheet.locator(".field > .flabel").all_inner_texts()]
        check(tits[:5] == ["Item", "Lista", "Prazo", "Fotos e mensagens", "Anexos"], f"Novo item: the Item, the Lista and the Prazo, then the fields of Mais detalhes ({tits[:4]})")
        BOTOES = "(s) => [...s.querySelectorAll('.imp-acts .pick, .photo-acts .pick')].map((b) => { const i = b.querySelector('svg').getBoundingClientRect(), t = b.querySelector('span').getBoundingClientRect(), c = getComputedStyle(b); return [b.innerText.replace(/\\s+/g, ' ').trim(), Math.round(b.getBoundingClientRect().height), c.borderTopStyle, i.right <= t.left && Math.abs(i.top + i.height / 2 - t.top - t.height / 2) < 2]; })"
        for w in (320, 390, 1000):
            await tam(w); bs = await sheet.evaluate(BOTOES)
            check([x[0] for x in bs] == ["Colar mensagem", "Escolher fotos ou PDF", "Digitalizar com IA", "Tirar foto", "Escolher arquivo"] and all(x[1:] == [50, "solid", True] for x in bs), f"{w} px: the five buttons, 50 px, the icon beside ({bs})")
        await fecha()
        await editar(); await pg.wait_for_timeout(500)
        tits = [" ".join(t.split()) for t in await sheet.locator(".field > .flabel").all_inner_texts()]
        check(tits[:2] == ["Item", "Anexos"], f"Editar item: the same Anexos ({tits[:3]})"); await fecha()

        # ---- RE-T19: the Resumo of the Gráficos and the Uso da IA, whole on a small phone
        await go("/graficos")
        for w in (320, 360, 390):
            await tam(w)
            k = await a.evaluate("(el) => [...el.renderRoot.querySelectorAll('#g-resumo .g-kpi')].map((c) => { const t = c.querySelector('.g-kpi-t'), i = c.querySelector('.g-kpi-ic').getBoundingClientRect(), x = t.getBoundingClientRect(), r = c.getBoundingClientRect(); return [t.textContent, t.scrollWidth <= t.clientWidth && getComputedStyle(t).textOverflow !== 'ellipsis' && x.right <= r.right, getComputedStyle(t).fontSize, x.top >= i.bottom ? 'embaixo' : 'ao lado']; })")
            check([x[0] for x in k] == ["Pendentes", "Concluídos", "Atrasados", "Para hoje"] and all(x[1] and x[2] == "14px" for x in k), f"{w} px: the four titles of the Resumo, whole ({k})")
        await go("/config")
        await a.locator("#uso-ia .uso-tile.din").first.wait_for()
        for w in (320, 360, 390):
            await tam(w)
            v = await a.evaluate("(el) => [...el.renderRoot.querySelectorAll('#uso-ia .uso-tile .v')].map((v) => { const r = document.createRange(); r.selectNodeContents(v); const c = v.closest('.uso-tile').getBoundingClientRect(); return [v.textContent.replace(/\\u00a0/g, ' '), Math.round(c.right - r.getBoundingClientRect().right)]; })")
            check(len(v) == 6 and all(x[1] >= 4 for x in v), f"{w} px: the six numbers of the Uso da IA, each inside its box ({v})")
        await tam(390)
        vao = await a.evaluate("(el) => Math.round(el.renderRoot.querySelector('#leitura-ia .ai-actions .btn').getBoundingClientRect().top - el.renderRoot.querySelector('#leitura-ia .sub-box').getBoundingClientRect().bottom)")
        check(vao == 28, f"IA: the space above Verificar de novo, the one of the other apps ({vao} px)")
        # at 1000 px the cards are two per row: the 280 px of the Verificar de novo went out of the box of the InventarIA
        for w in (320, 1000, 1100, 1280):
            await tam(w)
            for path in ("/config", "/config/dados"):
                await go(path); fora = await a.evaluate(FORA_CAIXA)
                check(fora[0] > 2 and not fora[1], f"{path} {w} px: the {fora[0]} buttons inside their boxes {fora[1][:3]}")
        # the Agrupar por of a list with three choices: «Cômodo» lost the last letter at 320 px
        await go("/lista/todo.casa")
        for w in (320, 340, 360, 390):
            await tam(w); x = await a.evaluate(NOMES_SEG)
            check(len(x) == 3 and all(y[1] >= 0 for y in x), f"{w} px: the three names of the Agrupar por, whole ({x})")
        # the four numbers of the Relatório: four in a row, or two and two
        await go("/relatorio"); await a.locator("rel-corpo .resumo").wait_for()
        for w in (320, 390, 600, 768, 1000, 1280):
            await tam(w); x = await a.locator("rel-corpo .resumo").evaluate(NUMEROS)
            check(sum(y[0] for y in x) == 4 and all(y[1] <= 1 for y in x), f"{w} px: the rows of numbers of the Relatório end at the edge ([how many, space at the end]: {x})")
        await tam(390)

        # ---- RE-T25: what is done, locked, paused or in a colored box, readable in the two themes
        for cor in ("light", "dark"):
            await pg.emulate_media(color_scheme=cor)
            await go("/lista/todo.casa"); fraco = []
            for sel in (".item.done .it-text", ".item.done .pts", ".tag.pts", ".tag.today", ".tag.info"): fraco += [[sel] + x for x in (await a.evaluate(CONTRASTE, sel))[:1]]
            await a.evaluate("(el) => el._startSelect(el._list('todo.casa'))"); await pg.wait_for_timeout(300)
            fraco += [[".locked .it-text"] + x for x in (await a.evaluate(CONTRASTE, ".item.selecting.locked .it-text"))[:1]]
            check(any(x[0] == ".locked .it-text" for x in fraco) and any(x[0] == ".item.done .it-text" for x in fraco) and all(x[1] >= 4.5 for x in fraco), f"{cor}: a list, what is done and what is locked, 4,5:1 or more ({fraco})")
            await a.evaluate("(el) => el._sel && el._endSelect()")
            await go("/graficos"); x = await a.evaluate(CONTRASTE, ".g-sinal")
            check(len(x) >= 3 and x[0][0] >= 4.5, f"{cor}: the phrases of the charts ({x[:3]})")
            await go("/config/opcoes"); await a.evaluate("(el) => el._saveAppPrefs({ due_off: true })"); await pg.wait_for_timeout(400)
            x = await a.evaluate(CONTRASTE, "main .panel .row .label, main .panel .row .hint")
            check(x[0][0] >= 4.5, f"{cor}: the Opções ({x[:2]})"); await a.evaluate("(el) => el._saveAppPrefs({ due_off: null })"); await pg.wait_for_timeout(300)
        # ---- FA-V05 (o dono: "Igualar nos 8"): the card 20 px, the button, the choice and the field 12 px, the switch 50x30
        CANTO = "(el, s) => [...new Set([...el.renderRoot.querySelectorAll(s)].filter((e) => e.getClientRects().length).map((e) => getComputedStyle(e).borderTopLeftRadius))]"
        CHAVE = "(el) => { const t = el.renderRoot.querySelector('main .switch .track'), b = t.getBoundingClientRect(), k = getComputedStyle(t, '::after'); return [b.width, b.height, k.width, k.height, k.backgroundColor, k.top, k.left]; }"
        for cor in ("light", "dark"):
            await pg.emulate_media(color_scheme=cor); await go("/config/opcoes")
            x = [await a.evaluate(CANTO, "main .panel"), await a.evaluate(CHAVE)]
            check(x == [["20px"], [50, 30, "24px", "24px", "rgb(255, 255, 255)", "3px", "3px"]], f"{cor}: the card and the switch ({x})")
            await novo(); await pg.wait_for_timeout(400)
            x = [await a.evaluate(CANTO, s) for s in (".sheet .btn", ".sheet .pick", ".sheet .field textarea, .sheet .field input[type=text]")]
            check(x == [["12px"]] * 3, f"{cor}: the button, the choice and the field ({x})"); await fecha()
        await pg.emulate_media(color_scheme="light")

        # ---- RE-T29: one name for each thing, in every screen
        for path in ("/", "/minhas-listas", "/buscar", "/graficos", "/mais", "/listas", "/config", "/config/dados", "/config/aparencia", "/config/opcoes", "/lista/todo.casa"):
            await go(path); t = await a.evaluate("(el) => el.renderRoot.querySelector('main').innerText + ' ' + [...el.renderRoot.querySelectorAll('main [aria-label]')].map((e) => e.getAttribute('aria-label')).join(' ')")
            check(not VELHOS.search(t), f"{path}: only the names of today ({VELHOS.findall(t)[:4]})")
        await go("/config/opcoes")
        check(await a.locator("input[aria-label='De onde vem']").count() == 1, "Opções: De onde vem, the same name of the Agrupar por")
        await go("/minhas-listas"); ops = [t.strip() for t in await a.locator(".agrupar-seg button").all_inner_texts()]
        check(ops == ["De onde vem", "Nenhum"], f"Catálogo: Agrupar por De onde vem ({ops})")

        # ---- 2.177.0, RE-T26: what a finger touches: 44 px. The circle and the handle of an item, and Revisar itens: 6 px above
        # or below a tag still opens its list, and the keyboard does not come (the text of the item is right above)
        ALVO = """async (el, s) => { const e = el.renderRoot.querySelector(s); e.scrollIntoView({ block: 'center', behavior: 'instant' }); await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))); const b = e.getBoundingClientRect(), x = b.left + b.width / 2, y = b.top + b.height / 2;
          const anda = (dx, dy) => { let k = 0; for (; k < 60; k++) { const h = el.renderRoot.elementFromPoint(x + dx * (k + 1), y + dy * (k + 1)); if (h !== e && !e.contains(h)) break; } return k; };
          return [anda(-1, 0) + anda(1, 0) + 1, anda(0, -1) + anda(0, 1) + 1]; }"""
        await tam(390); await go("/lista/todo.shopping_list")
        for sel in (".item .check", ".item .grip"):
            x = await a.evaluate(ALVO, sel); check(min(x) >= 43, f"{sel}: 44 px for the finger ({x})")
        async def revisar():
            await a.evaluate("(el) => el._openImport(null, 'pick')"); await pg.wait_for_timeout(300)
            await a.evaluate("(el) => el._setForm({ step: 'review', provider: 'local', error: null, items: [{ text: 'Comprar o presente da Ana', on: true, list: 'todo.casa', room: 'sal' }, { text: 'Leite', on: true, list: 'todo.shopping_list', room: '*', equip: 'sal-1' }] })"); await pg.wait_for_timeout(400)
        ABRIU = "(el) => { const w = document.querySelector('.ss-wrap'), at = el.renderRoot.activeElement; return [w && w.getClientRects().length ? w.innerText.trim().split('\\n')[0] : '', !!at && at.classList.contains('imp-text')]; }"
        for w in (320, 390, 1280):
            await tam(w); await revisar()
            for sel in (".imp-row .check", ".imp-row .icon-btn.mini"):
                x = await a.evaluate(ALVO, sel); check(min(x) >= 43, f"Revisar itens {w} px, {sel}: 44 px for the finger ({x})")
            for sel, nome in ((".imp-dest", "Lista de Comprar o presente da Ana"), (".imp-dest.imp-room", "Cômodo de Comprar o presente da Ana")):
                bx = await sheet.locator(sel).first.bounding_box()
                for onde, y in (("above", bx["y"] - 6), ("below", bx["y"] + bx["height"] + 1)):
                    await pg.mouse.click(bx["x"] + bx["width"] / 2, y); await pg.wait_for_timeout(350); r = await a.evaluate(ABRIU)
                    check(r == [nome, False], f"Revisar itens {w} px: a touch just {onde} the tag opens its list, without the keyboard ({r})")
                    await pg.keyboard.press("Escape"); await pg.wait_for_timeout(300)
            await fecha()

        # ---- RE-T32: on the computer, the window, the question and the list of a box in the same middle, beside the sidebar
        MEIO = "(el, s) => { const b = (el.renderRoot.querySelector(s) || document.querySelector(s)).getBoundingClientRect(); return Math.round(b.left + b.width / 2); }"
        for w, meio in ((1280, 776), (1000, 636), (390, 195)):
            await tam(w); await revisar(); r = [await a.evaluate(MEIO, ".sheet")]
            await sheet.locator(".imp-dest").first.click(); await pg.wait_for_timeout(400); r.append(await a.evaluate(MEIO, ".ss-sheet")); await pg.keyboard.press("Escape"); await pg.wait_for_timeout(300)
            await fecha(); await novo(); await pg.wait_for_timeout(300); await sheet.locator("textarea").first.fill("Trocar a lâmpada"); await pg.wait_for_timeout(200)
            await a.evaluate("(el) => el._fechar()"); await a.locator(".sair-caixa").wait_for(); await pg.wait_for_timeout(300); r.append(await a.evaluate(MEIO, ".sair-caixa"))
            check(all(abs(x - meio) <= 1 for x in r), f"{w} px: the window, the list of a box and the question in the same middle ({r}, {meio})")
            await a.locator(".sair-descartar").click(); await pg.wait_for_timeout(400)

        # ---- RE-T33: 18 px between the cards of the Gráficos and up to the last button; the circle beside a name with a link
        VAOS = """(el) => { const g = el.renderRoot.querySelector('.g-grid'), r = [...g.children].map((x) => x.getBoundingClientRect()), o = el.renderRoot.querySelector('.now-order').getBoundingClientRect(), v = [];
          for (const x of r) { const ao = r.filter((y) => y.left > x.right && Math.abs(y.top - x.top) < 2), em = r.filter((y) => y.top > x.bottom - 1 && Math.abs(y.left - x.left) < 2); if (ao.length) v.push(Math.min(...ao.map((y) => y.left)) - x.right); if (em.length) v.push(Math.min(...em.map((y) => y.top)) - x.bottom); }
          return [r.length, Math.round(o.top - g.getBoundingClientRect().bottom + 0), [...new Set(v.map((x) => Math.round(x)))]]; }"""
        await go("/graficos")
        for w in (390, 1280):
            await tam(w); await pg.wait_for_timeout(400); x = await a.evaluate(VAOS)
            check(x[0] >= 8 and x[2] == [18], f"Gráficos {w} px: 18 px between the {x[0]} cards ({x})")

        # ---- RE-T38: the photo opened big, whole on the screen, also a tall one; the one that is gone says so
        ALTA = "<svg xmlns='http://www.w3.org/2000/svg' width='900' height='2600'><rect width='900' height='2600' fill='#d8b070'/></svg>"
        async def rota(r): await (r.fulfill(status=404, body="") if "sumiu" in r.request.url else r.fulfill(status=200, content_type="image/svg+xml", body=ALTA))
        await pg.route("**/*foto-de-teste*", rota)
        for w in (390, 1280):
            await tam(w); await a.evaluate("(el) => el._abrirFoto('foto-de-teste-alta.jpg')"); await pg.wait_for_timeout(700)
            x = await a.evaluate("(el) => { const r = el.renderRoot.querySelector('.photo-view img').getBoundingClientRect(); return [Math.round(r.top), Math.round(innerHeight - r.bottom), Math.round(r.left), Math.round(innerWidth - r.right), Math.round(r.height)]; }")
            check(min(x[:4]) >= 12 and x[4] > 500, f"{w} px: a tall photo, whole on the screen ({x})")
            await a.evaluate("(el) => el._fecharFoto()"); await pg.wait_for_timeout(300)
        await tam(390); await a.evaluate("(el) => el._abrirFoto('foto-de-teste-sumiu.jpg')"); await a.locator(".photo-falta").wait_for()
        check((await a.locator(".photo-view").inner_text()).strip() == "Esta foto não está mais guardada." and await a.locator(".photo-view img").count() == 0, "the photo that is gone: the sentence, not a broken picture")
        await a.evaluate("(el) => el._fecharFoto()"); await pg.wait_for_timeout(300)

        # ---- the pictures, to look at
        await novo(); await pg.wait_for_timeout(500); await fotos("novo", alto=True); await fecha()
        await editar(); await pg.wait_for_timeout(500); await fotos("editar", alto=True); await fecha()
        await marca("Alterar"); await pg.wait_for_timeout(500); await a.evaluate(ABRE); await fotos("alterar", alto=True); await fecha(); await a.evaluate("(el) => el._sel && el._endSelect()")
        await go("/graficos"); await fotos("graficos", alto=True)
        await go("/config"); await fotos("integracoes", alto=True)
        await go("/config/opcoes"); await fotos("opcoes", alto=True)
        await go("/lista/todo.casa"); await fotos("lista", alto=True)
        await go("/relatorio"); await pg.wait_for_timeout(700); await fotos("relatorio", alto=True)

        # ---- 2.177.0: the main name of a row is whole (no …, no word broken by the value beside it), also with the wider letters of Linux; an address has no words, it only stays inside
        LONGO = ("Impermeabilizar a churrasqueira da cobertura", "Otorrinolaringologista: remarcar a consulta", "https://exemplo.com/ideias/um-painel-para-a-churrasqueira")
        await ws({"type": "resolvia/prefs/set_list", "entity_id": "todo.casa", "prefs": {"name": "Churrasqueira e impermeabilização da cobertura"}}, *[por(n) for n in LONGO]); await pg.wait_for_timeout(700)
        await ws(*[{"type": "resolvia/points/set", "entity_id": "todo.casa", "summary": n, "points": 150} for n in LONGO])
        await go("/"); await pg.reload(); await a.locator(".page-title").wait_for(); await pg.wait_for_timeout(1000)
        NOMES = r"""([v, sel]) => { const p = document.querySelector('resolvia-panel'), r = p ? p.renderRoot : document.body, ruim = [];
          let s = r.querySelector('style[data-esp]'); if (!s) { s = document.createElement('style'); s.dataset.esp = 1; r.appendChild(s); } s.textContent = v ? `* { letter-spacing: ${v}px !important }` : '';
          const nomes = [...r.querySelectorAll(sel)].filter((e) => e.getClientRects().length);
          for (const e of nomes) { const c = e.getBoundingClientRect(), t = e.textContent.trim().slice(0, 40); if (e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).display !== 'inline') ruim.push('cut: ' + t); if (c.right > innerWidth + 1) ruim.push('outside: ' + t);
            const w = document.createTreeWalker(e, NodeFilter.SHOW_TEXT); for (let n; (n = w.nextNode()); ) for (const m of n.data.replace(/https?:\S+/g, (x) => ' '.repeat(x.length)).matchAll(/[^\s\-\/.:?&=_]+/g)) { const g = document.createRange(); g.setStart(n, m.index); g.setEnd(n, m.index + m[0].length); const y = [...g.getClientRects()].filter((x) => x.width > 0.5).map((x) => x.top); if (y.length && Math.max(...y) - Math.min(...y) > 4) ruim.push('broken: ' + m[0]); } }
          if (document.documentElement.scrollWidth > innerWidth) ruim.push('the page is wider than the screen'); return [nomes.length, [...new Set(ruim)]]; }"""
        rel = await ctx.new_page(); await rel.goto(URL + "relatorio?tema=claro")
        for w, v in ((360, 0), (360, 0.3), (320, 0), (320, 0.3)):
            await tam(w); await rel.set_viewport_size({"width": w, "height": 844})
            for path, sel in (("/", ".it-text, .lc-title, .due-who .dw b"), ("/lista/todo.casa", ".detail-head h1, .it-text"), ("/buscar", ".grp-t > b, .it-text"), ("/minhas-listas", ".grp-t > h2, .lc-title"), ("/graficos", ".g-name b")):
                await go(path); n, ruim = await pg.evaluate(NOMES, [v, sel]); check(n > 0 and not ruim, f"{path} {w} px{' with wider letters' if v else ''}: the {n} names whole ({ruim[:4]})")
            n, ruim = await rel.evaluate(NOMES, [v, "h2 span:last-of-type, .nm b, td:nth-child(2)"]); check(n > 0 and not ruim, f"Relatório {w} px{' with wider letters' if v else ''}: the {n} names whole, nothing past the edge ({ruim[:4]})")
        await rel.close()
        check(not errs, f"no page errors {errs[:3]}")
        await b.close()
try:
    asyncio.run(main())
finally:
    app.terminate(); fake.terminate(); inv.shutdown()
print(f"{passed} checks passed" if not failed else f"{len(failed)} FAILED, {passed} passed")
raise SystemExit(1 if failed else 0)
