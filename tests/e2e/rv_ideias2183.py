# ResolvIA 2.183.0 (o dono: "Agora pode fazer todos do resolvia"), com o navegador, no celular (390 e 320 px) e no computador:
# o pé da janela sempre à vista (o Adicionar, o Salvar e a lixeira), o Novo item com Mais detalhes, o Adiar nos Atrasados, o
# Repete Todo ano e De meses em meses, o Quando avisar, o Criar backup sozinho e os Apagados.
import os, shutil, subprocess, time
from datetime import datetime, timedelta
from zoneinfo import ZoneInfo
from playwright.sync_api import sync_playwright
REPO = os.environ.get("E2E_RESOLVIA", "")
SP = os.environ["E2E_TMP"]
HA_PORT = os.environ.get("E2E_HA_PORT", "8123")
APP_PORT = os.environ.get("E2E_APP_PORT", "8099")
TZ = "America/Sao_Paulo"
DATA, SHARE = f"{SP}/rvid-data", f"{SP}/rvid-share"
for d in (DATA, SHARE): shutil.rmtree(d, ignore_errors=True)
os.makedirs(SHARE); os.makedirs(f"{SP}/shots", exist_ok=True)
fake = subprocess.Popen(["node", f"{REPO}/dev/fake-ha.mjs"], env=dict(os.environ, FAKE_HA_TOKEN="test", FAKE_HA_PORT=HA_PORT, TZ=TZ), stdout=open(f"{SP}/rvid_fake.log", "w"), stderr=subprocess.STDOUT)
time.sleep(0.6)
app = subprocess.Popen(["node", f"{REPO}/resolvia/rootfs/app/server.js"], env=dict(os.environ, TZ=TZ, RESOLVIA_DEV="1", HA_WS_URL=f"ws://127.0.0.1:{HA_PORT}/api/websocket", HA_TOKEN="test", DATA_DIR=DATA, SHARE_DIR=SHARE, PORT=APP_PORT, RESOLVIA_BACKUP_MS="3600000", RESOLVIA_LIVRE="1e12"), stdout=open(f"{SP}/rvid_app.log", "w"), stderr=subprocess.STDOUT)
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
WS = """(m) => new Promise((res) => { const ws = new WebSocket(location.origin.replace('http', 'ws') + '/ws'); ws.onopen = () => ws.send(JSON.stringify({ id: 1, ...m })); ws.onmessage = (e) => { const r = JSON.parse(e.data); if (r.type === 'result') { res(r); ws.close(); } }; })"""
day = lambda n: (datetime.now(ZoneInfo(TZ)) + timedelta(days=n)).strftime("%Y-%m-%d")
br = lambda d: f"{d[8:]}/{d[5:7]}/{d[:4]}"
# o pé: encostado no fim da janela, na largura toda, com o fundo dela, e o botão dentro da tela e por cima do que rola
PE = """(el) => { const s = el.shadowRoot.querySelector('.sheet'), p = s.querySelector(':scope > .sheet-actions'), r = s.getBoundingClientRect(), q = p.getBoundingClientRect();
  const b = p.querySelector('.btn.primary').getBoundingClientRect(), no = el.shadowRoot.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2);
  return {rola: s.scrollHeight - s.clientHeight, fim: Math.round(r.bottom - q.bottom), dentro: b.top >= r.top && b.bottom <= innerHeight, toca: !!no && !!no.closest('.btn.primary'),
    lados: [Math.round(q.left - r.left), Math.round(r.right - q.right)], fundo: getComputedStyle(p).backgroundColor === getComputedStyle(s).backgroundColor, folga: Math.round(r.bottom - b.bottom),
    ultimo: s.lastElementChild === p}; }"""
LINHA = """(el) => getComputedStyle(el.shadowRoot.querySelector('.sheet > .sheet-actions')).boxShadow"""
# o vão entre o último campo e os botões, com a janela no fim
VAO = """(el) => { const s = el.shadowRoot.querySelector('.sheet'); s.scrollTop = s.scrollHeight; const p = s.querySelector(':scope > .sheet-actions'); let a = p.previousElementSibling;
  while (a && !a.offsetHeight) a = a.previousElementSibling; if (a.classList.contains('det-campos')) { a = [...a.children].filter((x) => x.offsetHeight).pop(); }
  return Math.round(p.querySelector('.btn').getBoundingClientRect().top - a.getBoundingClientRect().bottom); }"""
CABE = """(el, sel) => [...el.shadowRoot.querySelectorAll(sel)].every((x) => { const r = x.getBoundingClientRect(), s = x.closest('.sheet, .panel').getBoundingClientRect(); return r.left >= s.left && r.right <= s.right + 0.5 && x.scrollWidth <= x.clientWidth + 1; })"""


def pe_certo(x):
    return x["fim"] == 0 and x["dentro"] and x["toca"] and x["lados"] == [0, 0] and x["fundo"] and x["folga"] == 22 and x["ultimo"]


def tela(b, w, h, tema):
    fone = w < 700
    tag = f"{w} px"
    ctx = b.new_context(viewport={"width": w, "height": h}, color_scheme=tema, has_touch=fone, is_mobile=fone, device_scale_factor=2 if fone else 1, timezone_id=TZ)
    ctx.set_default_timeout(8000)
    pg = ctx.new_page()
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    a = pg.locator("resolvia-panel")
    ws = lambda m: pg.evaluate(WS, m)
    foto = lambda nome: pg.screenshot(path=f"{SP}/shots/rvid-{nome}-{w}.png")
    svc = lambda service, data, lista=CASA: ws({"type": "call_service", "domain": "todo", "service": service, "service_data": data, "target": {"entity_id": lista}})
    itens = lambda lista=CASA: (ws({"type": "todo/item/list", "entity_id": lista}).get("result") or {}).get("items", [])
    acha = lambda nome, lista=CASA: next((i for i in itens(lista) if i["summary"] == nome and i["status"] == "needs_action"), None)
    vai = lambda path: (a.evaluate("(el, p) => el._go(p)", path), pg.wait_for_timeout(500))
    abre = lambda: (a.evaluate("(el) => el._openAdd('todo.casa')"), pg.wait_for_timeout(450))
    edita = lambda nome: (a.evaluate("(el, n) => { const l = el._list('todo.casa'); el._openEdit(l, l.items.find((i) => i.summary === n)); }", nome), pg.wait_for_timeout(450))
    fecha = lambda: (a.evaluate("(el) => el._closeSheet()"), pg.wait_for_timeout(350))
    sheet = a.locator(".sheet")
    pg.goto(URL)
    a.locator(".page-title").first.wait_for()
    ws({"type": "resolvia/prefs/set_app", "prefs": {"repeat_on": True, "points_on": True, "rooms_on": True}})
    pg.reload(); a.locator(".page-title").first.wait_for(); pg.wait_for_timeout(900)

    # ---- Novo item: o Item, a Lista e o Prazo, sem rolar; o resto em Mais detalhes
    abre()
    campos = lambda: [t.split("\n")[0].strip() for t in sheet.locator(".flabel:visible").all_inner_texts()]
    check(campos() == ["Item", "Lista", "Prazo"], f"{tag}: o Novo item abre com o Item, a Lista e o Prazo ({campos()})")
    linha = sheet.locator(".det-linha")
    check(linha.count() == 1 and linha.get_attribute("aria-expanded") == "false" and linha.inner_text().strip() == "Mais detalhes", f"{tag}: Mais detalhes, fechado")
    lados = sheet.evaluate("(s) => ['.flabel[aria-expanded]', '.det-linha'].map((q) => { const r = s.querySelector(q).getBoundingClientRect(), i = s.querySelector(q + ' .lbl-ic').getBoundingClientRect(); return [Math.round(i.left), Math.round(r.right)]; })")
    check(lados[0] == lados[1], f"{tag}: Mais detalhes alinhado com os outros campos ({lados})")
    x = a.evaluate(PE)
    check(pe_certo(x), f"{tag}: o pé do Novo item no fim da janela ({x})")
    if h >= 700: check(x["rola"] <= 0, f"{tag}: o Novo item cabe na tela, sem rolar ({x['rola']})")
    v = a.evaluate(VAO)
    check(v == 8, f"{tag}: fechado, 8 px da linha de 40 px até os botões, 19 do texto dela ({v})")
    foto("novo")
    linha.click(); pg.wait_for_timeout(300)
    dentro = campos()
    check(dentro[:3] == ["Item", "Lista", "Prazo"] and "Repete" in dentro and "Observações" in dentro and "Anexos" in dentro, f"{tag}: aberto, os outros campos ({dentro})")
    pg.wait_for_timeout(200)
    x = a.evaluate(PE)
    check(pe_certo(x) and x["rola"] > 100, f"{tag}: com tudo aberto a janela rola e os botões continuam à vista ({x})")
    antes = a.evaluate(LINHA)
    foto("novo-aberto")
    v = a.evaluate(VAO)
    pg.wait_for_timeout(250)
    check(17 <= v <= 19, f"{tag}: 18 px do último campo aos botões ({v})")
    check(antes != a.evaluate(LINHA) and pe_certo(a.evaluate(PE)), f"{tag}: a linha em cima do pé só enquanto há mais para baixo")
    fecha()
    pg.reload(); a.locator(".page-title").first.wait_for(); pg.wait_for_timeout(900)
    abre()
    check(sheet.locator(".det-linha").get_attribute("aria-expanded") == "true", f"{tag}: o aparelho lembra que Mais detalhes estava aberto")

    # ---- Fechar tudo e Abrir tudo: o Mais detalhes vai junto, e os campos de dentro dele também
    tudo = sheet.locator(".sheet-head .dobrar-tudo")
    abertos = lambda: sheet.locator(".flabel[aria-expanded=true]:visible, .det-linha[aria-expanded=true]").count()
    tudo.click(); pg.wait_for_timeout(350)
    check(abertos() == 0 and sheet.locator(".det-linha").get_attribute("aria-expanded") == "false", f"{tag}: Fechar tudo fecha também o Mais detalhes ({abertos()})")
    tudo.click(); pg.wait_for_timeout(350)
    fechados = sheet.locator(".flabel[aria-expanded=false]").count()
    check(sheet.locator(".det-linha").get_attribute("aria-expanded") == "true" and fechados == 0, f"{tag}: Abrir tudo abre o Mais detalhes e o que há dentro ({fechados} fechados)")

    # ---- Repete: Todo ano e De meses em meses
    modo = lambda nome: (sheet.locator(".rep-modos .pick", has_text=nome).click(), pg.wait_for_timeout(250))
    nome = f"Pagar o seguro {w}"
    sheet.locator("textarea").first.fill(nome)
    modo("Todo ano")
    nums = sheet.locator(".time-row input.num")
    nums.first.fill("10")
    sheet.locator("select.rep-mes").select_option("1"); pg.wait_for_timeout(250)
    prox = a.evaluate("(el) => el._form.date")
    check(prox and prox[5:] == "01-10", f"{tag}: Todo ano: o prazo já no próximo dia 10 de janeiro ({prox})")
    check(a.evaluate(CABE, ".rep-modos .pick, .time-row > *"), f"{tag}: Todo ano: nada passa da janela")
    sheet.locator(".rep-modos").scroll_into_view_if_needed()
    foto("repete-ano")
    sheet.locator(".det-linha").click(); pg.wait_for_timeout(300)
    diz = " ".join(sheet.locator(".det-linha").inner_text().split())
    check(diz == "Mais detalhes · Repete todo dia 10 de janeiro", f"{tag}: fechado, a linha diz o que há ({diz})")
    foto("novo-diz")
    sheet.locator(".sheet-actions .btn.primary").click(); pg.wait_for_timeout(700)
    check(sheet.count() == 0 and (acha(nome) or {}).get("due") == prox, f"{tag}: adicionado com o prazo da repetição ({acha(nome)})")
    regra = lambda n: a.evaluate("(el, n) => el._rules.find((r) => r.summary === n) || {}", n)
    r = regra(nome)
    check((r.get("tipo"), r.get("dia"), r.get("mes")) == ("ano", 10, 1), f"{tag}: a regra de todo ano ({r})")
    edita(nome)
    ordem = campos()
    check(sheet.locator(".det-linha").count() == 0 and ordem.index("Repete") < ordem.index("Prazo"), f"{tag}: no Editar, os campos como sempre ({ordem})")
    check(pe_certo(a.evaluate(PE)), f"{tag}: o pé do Editar, com a lixeira ({a.evaluate(PE)})")
    foto("editar")
    modo("De meses em meses")
    check(nums.count() == 2 and nums.first.input_value() == "6" and nums.nth(1).input_value() == "10", f"{tag}: De meses em meses começa em 6, no dia do prazo")
    check(a.evaluate(CABE, ".rep-modos .pick, .time-row > *"), f"{tag}: De meses em meses: nada passa da janela")
    sheet.locator(".rep-modos").scroll_into_view_if_needed()
    foto("repete-meses")
    sheet.locator(".sheet-actions .btn.primary").click(); pg.wait_for_timeout(700)
    r = regra(nome)
    check((r.get("tipo"), r.get("cada"), r.get("dia")) == ("meses", 6, 10), f"{tag}: a regra de seis em seis meses ({r})")

    # ---- Adiar, no cartão Atrasados
    tarde = f"Levar o carro {w}"
    svc("add_item", {"item": tarde, "due_date": day(-2)}); pg.wait_for_timeout(500)
    svc("add_item", {"item": f"Regar as plantas {w}", "due_date": day(1)})
    vai(""); pg.wait_for_timeout(500)
    row = a.locator(".due-group[data-card=late] .item", has_text=tarde)
    check(row.locator(".adiar").count() == 1 and a.locator(".due-group[data-card=tomorrow] .adiar").count() == 0, f"{tag}: Adiar só nos Atrasados")
    m = row.locator(".adiar").evaluate("(e) => { const r = e.getBoundingClientRect(), i = e.closest('.item').getBoundingClientRect(), cs = getComputedStyle(e); return [Math.round(r.height), r.left >= i.left && r.right <= i.right, cs.fontSize, cs.borderTopWidth]; }")
    check(m[0] == 36 and m[1] and m[2] == "14px", f"{tag}: o Adiar pequeno, dentro da linha ({m})")
    cortados = row.locator(".chip, .tag, .meta > *").evaluate_all("(l) => l.filter((e) => e.scrollWidth > e.clientWidth + 1 || [...e.querySelectorAll('span')].some((s) => s.scrollWidth > s.clientWidth + 1)).map((e) => e.textContent.trim())")
    check(not cortados, f"{tag}: a lista e o prazo inteiros ao lado do Adiar ({cortados})")
    row.scroll_into_view_if_needed(); foto("atrasados")
    row.locator(".adiar").click(); pg.wait_for_timeout(400)
    ops = [t.strip() for t in sheet.locator(".pick").all_inner_texts()]
    check(ops[0] == "Amanhã" and ops[-1] == "Outra data" and "Hoje" not in ops, f"{tag}: as datas do Adiar ({ops})")
    foto("adiar")
    sheet.locator(".pick", has_text="Amanhã").click(); pg.wait_for_timeout(600)
    check(acha(tarde)["due"] == day(1) and "Adiado para amanhã" in a.locator(".toast").inner_text(), f"{tag}: adiado para amanhã, com o aviso ({a.locator('.toast').inner_text()})")
    a.locator(".toast button").click(); pg.wait_for_timeout(600)
    check(acha(tarde)["due"] == day(-2), f"{tag}: o Desfazer devolve o prazo")
    row.locator(".adiar").click(); pg.wait_for_timeout(300)
    sheet.locator(".pick", has_text="Outra data").click(); pg.wait_for_timeout(300)
    check(sheet.locator(".cal").count() == 1, f"{tag}: Outra data abre o calendário")
    foto("adiar-cal"); fecha()

    # ---- Quando avisar
    a.evaluate("(el) => el._saveAppPrefs({ due_alert: true, due_alert_days: null })")
    vai("/config/opcoes"); pg.wait_for_timeout(500)
    bloco = a.locator(".field:has(> #alerta-antes)")
    esc = lambda: [t.strip() for t in bloco.locator(".pick.on").all_inner_texts()]
    dias = lambda: a.evaluate("(el) => el._app('due_alert_days', 0) || 0")
    check([t.strip() for t in bloco.locator(".pick").all_inner_texts()] == ["No dia", "Na véspera", "3 dias antes", "Outro"] and esc() == ["No dia"], f"{tag}: Quando avisar, no dia ({esc()})")
    bloco.locator(".pick", has_text="Na véspera").click(); pg.wait_for_timeout(500)
    check(esc() == ["Na véspera"] and dias() == 1 and "o que vence amanhã" in bloco.inner_text(), f"{tag}: Na véspera ({dias()})")
    bloco.locator(".pick", has_text="Outro").click(); pg.wait_for_timeout(300)
    n = bloco.locator("input.num"); n.fill("5"); n.blur(); pg.wait_for_timeout(500)
    check(esc() == ["Outro"] and dias() == 5 and "em 5 dias" in bloco.inner_text(), f"{tag}: Outro, 5 dias antes ({dias()})")
    bloco.scroll_into_view_if_needed(); foto("avisar")
    bloco.locator(".pick", has_text="No dia").click(); pg.wait_for_timeout(500)
    check(esc() == ["No dia"] and dias() == 0 and n.count() == 0, f"{tag}: de volta para o dia")

    # ---- Dados: Criar backup sozinho e os Apagados, com tudo o que o item tinha
    vai("/config/dados"); pg.wait_for_timeout(500)
    chave = a.locator("input[aria-label='Criar backup sozinho']")
    pasta = f"{SHARE}/resolvia"
    zips = lambda: [f for f in (os.listdir(pasta) if os.path.isdir(pasta) else []) if f.endswith(".zip")]
    check(chave.is_checked(), f"{tag}: Criar backup sozinho, ligado de início")
    if not zips():
        guarda = lambda: a.evaluate("(el) => [el._prefs.app.backup_auto, 'backup_auto' in el._prefs.app]")
        chave.evaluate("(e) => e.click()"); pg.wait_for_timeout(700)
        check(guarda() == [False, True] and not zips(), f"{tag}: desligada, fica guardado e nenhum backup sai ({guarda()}, {zips()})")
        chave.evaluate("(e) => e.click()")
        for _ in range(40):
            if zips(): break
            pg.wait_for_timeout(150)
        check(len(zips()) == 1 and guarda()[1] is False, f"{tag}: ligada de novo, o app já cria o que falta ({zips()}, {guarda()})")
    ws({"type": "resolvia/points/set", "entity_id": CASA, "summary": tarde, "points": 5})
    svc("remove_item", {"item": [acha(tarde)["uid"]]}); pg.wait_for_timeout(500)
    check(acha(tarde) is None, f"{tag}: o item saiu da lista")
    a.locator("#apagados").scroll_into_view_if_needed(); foto("dados")
    a.locator("#apagados .btn").click(); pg.wait_for_timeout(700)
    x = sheet.locator(".data-item", has_text=tarde)
    check(x.count() == 1 and "Casa · " in x.inner_text(), f"{tag}: Ver apagados mostra o item e a lista ({x.inner_text() if x.count() else '-'})")
    foto("apagados")
    x.locator(".btn").click(); pg.wait_for_timeout(900)
    voltou = acha(tarde)
    pts = ws({"type": "resolvia/points/get"})["result"]["points"].get(CASA, {})
    check(voltou and voltou["due"] == day(-2) and pts.get(tarde.lower()) == 5, f"{tag}: Trazer de volta, com o prazo e os pontos ({voltou}, {pts})")
    check(sheet.locator(".data-item", has_text=tarde).count() == 0, f"{tag}: e ele sai dos Apagados")
    fecha()
    check(not errs, f"{tag}: sem erro na página ({errs[:2]})")
    ctx.close()


try:
    with sync_playwright() as p:
        b = p.chromium.launch()
        for w, h, tema in ((390, 844, "light"), (320, 568, "dark"), (1280, 720, "light")):
            tela(b, w, h, tema)
        # numa tela baixa (o teclado aberto), o pé deixa o lugar para o que se escreve
        pg = b.new_page(viewport={"width": 390, "height": 400})
        pg.goto(URL); pg.wait_for_timeout(1000)
        pg.locator("resolvia-panel").evaluate("(el) => el._openAdd('todo.casa')"); pg.wait_for_timeout(400)
        check(pg.locator("resolvia-panel .sheet > .sheet-actions").evaluate("(e) => getComputedStyle(e).position") == "static", "400 px de altura: o pé não fica preso")
        b.close()
finally:
    app.terminate(); fake.terminate()
print(f"{passed} checks passed" if not failed else f"{len(failed)} FAILED, {passed} passed")
