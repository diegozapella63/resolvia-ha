# Os passos dentro da tarefa (2.188.0, a ideia RE-N02; o dono: "começa por todas do resolvia"), com o navegador, no celular (390 e
# 320 px) e no computador: o campo no Novo item e no Editar item, a etiqueta da lista e a janela Passos.
import json, os, shutil, subprocess, time, urllib.request
from datetime import datetime, timedelta
from zoneinfo import ZoneInfo
from playwright.sync_api import sync_playwright
REPO = os.environ.get("E2E_RESOLVIA", "")
SP = os.environ["E2E_TMP"]
HA_PORT = os.environ.get("E2E_HA_PORT", "8123")
APP_PORT = os.environ.get("E2E_APP_PORT", "8099")
TZ = "America/Sao_Paulo"
DATA, SHARE = f"{SP}/rvpas-data", f"{SP}/rvpas-share"
for d in (DATA, SHARE): shutil.rmtree(d, ignore_errors=True)
os.makedirs(SHARE); os.makedirs(f"{SP}/shots", exist_ok=True)
fake = subprocess.Popen(["node", f"{REPO}/dev/fake-ha.mjs"], env=dict(os.environ, FAKE_HA_TOKEN="test", FAKE_HA_PORT=HA_PORT, FAKE_PERSON_NO_PHONE="1", TZ=TZ), stdout=open(f"{SP}/rvpas_fake.log", "w"), stderr=subprocess.STDOUT)
time.sleep(0.6)
app = subprocess.Popen(["node", f"{REPO}/resolvia/rootfs/app/server.js"], env=dict(os.environ, TZ=TZ, RESOLVIA_DEV="1", RESOLVIA_DEV_USER_ID="u-ana", RESOLVIA_DEV_USER_NAME="Ana", HA_WS_URL=f"ws://127.0.0.1:{HA_PORT}/api/websocket", HA_TOKEN="test", DATA_DIR=DATA, SHARE_DIR=SHARE, PORT=APP_PORT, RESOLVIA_BACKUP_MS="3600000", RESOLVIA_LIVRE="1e12"), stdout=open(f"{SP}/rvpas_app.log", "w"), stderr=subprocess.STDOUT)
time.sleep(1.0)
URL = f"http://127.0.0.1:{APP_PORT}/"
CASA = "todo.casa"
FAKE = f"http://127.0.0.1:{HA_PORT}"
avisos = lambda: json.loads(urllib.request.urlopen(f"{FAKE}/dev/notifications").read())
def toca(acao):
    urllib.request.urlopen(urllib.request.Request(f"{FAKE}/dev/fire", data=json.dumps({"event_type": "mobile_app_notification_action", "data": {"action": acao}}).encode(), method="POST"))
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
    foto = lambda nome: pg.screenshot(path=f"{SP}/shots/rvpas-{nome}-{w}.png")
    itens = lambda lista=CASA: (ws({"type": "todo/item/list", "entity_id": lista}).get("result") or {}).get("items", [])
    acha = lambda nome, lista=CASA: next((i for i in itens(lista) if i["summary"] == nome and i["status"] == "needs_action"), None)
    abre = lambda: (a.evaluate("(el) => el._openAdd('todo.casa')"), pg.wait_for_timeout(450))
    fecha = lambda: (a.evaluate("(el) => el._closeSheet()"), pg.wait_for_timeout(350))
    sheet = a.locator(".sheet")
    pg.goto(URL)
    a.locator(".page-title").first.wait_for()
    pg.wait_for_timeout(700)
    nome = f"Pintar o quarto {w}"
    linhas = a.locator(".passos-campo .imp-row")
    foco = lambda: a.evaluate("(el) => !!(el.shadowRoot.activeElement && el.shadowRoot.activeElement.matches('.passos-campo textarea'))")
    abre()
    sheet.locator("textarea[data-obrigatorio]").fill(nome)
    if sheet.locator(".det-linha").get_attribute("aria-expanded") != "true":
        sheet.locator(".det-linha").click(); pg.wait_for_timeout(250)
    campo = sheet.locator(".passos-campo")
    campo.scroll_into_view_if_needed()
    check(campo.locator(".flabel").inner_text().strip() == "Passos" and linhas.count() == 0, f"{tag}: sem passos, só o título e o botão")
    campo.locator(".add-row").click(); pg.wait_for_timeout(250)
    check(linhas.count() == 1 and foco() == (not fone), f"{tag}: Adicionar passo põe uma linha; o teclado do celular não abre sozinho ({linhas.count()}, {foco()}, {a.evaluate('(el) => (el.shadowRoot.activeElement || {}).className')!r})")
    campo.locator(".imp-text").first.evaluate("""(t) => { const d = new DataTransfer(); d.setData('text/plain', '- Comprar a tinta\\n- Lixar a parede toda, com a lixa fina, até o rodapé e em volta das duas janelas\\n- Pintar');
      t.dispatchEvent(new ClipboardEvent('paste', {clipboardData: d, bubbles: true, cancelable: true, composed: true})); }""")
    pg.wait_for_timeout(300)
    check([t.input_value() for t in campo.locator(".imp-text").all()][0] == "Comprar a tinta" and linhas.count() == 3, f"{tag}: a lista colada vira uma linha para cada passo")
    campo.locator(".imp-text").last.click(); pg.keyboard.press("End"); pg.keyboard.press("Enter"); pg.wait_for_timeout(300)
    pg.keyboard.type("Guardar o que sobrou"); pg.wait_for_timeout(250)
    check(linhas.count() == 4 and campo.locator(".imp-text").last.input_value() == "Guardar o que sobrou", f"{tag}: o Enter passa para a linha de baixo ({[t.input_value() for t in campo.locator('.imp-text').all()]}, {a.evaluate('(el) => (el.shadowRoot.activeElement || {}).ariaLabel')!r})")
    r = campo.evaluate("""(f) => { const q = f.getBoundingClientRect(), l = f.querySelector('.imp-list').getBoundingClientRect(), t = [...f.querySelectorAll('.imp-text')], b = f.querySelector('.add-row').getBoundingClientRect();
      return {largura: Math.round(q.width - l.width), cortado: t.filter((x) => x.scrollHeight > x.clientHeight + 1 || x.scrollWidth > x.clientWidth).length, alvo: Math.round(b.height), sai: Math.round(Math.max(0, l.right - q.right))}; }""")
    check(r == {"largura": 0, "cortado": 0, "alvo": 50, "sai": 0}, f"{tag}: o quadro na largura do campo, nenhum passo cortado, o botão com 50 px ({r})")
    foto("novo")
    campo.locator(".flabel").click(); pg.wait_for_timeout(250)
    check("· 4" in campo.locator(".flabel").inner_text() and campo.locator(".imp-row").first.is_hidden(), f"{tag}: fechado, o título diz quantos ({campo.locator('.flabel').inner_text()!r})")
    foto("novo-fechado")
    campo.locator(".flabel").click(); pg.wait_for_timeout(200)
    sheet.locator(".btn.primary").click(); pg.wait_for_timeout(700)
    check(sheet.count() == 0 and bool(acha(nome)), f"{tag}: salvo")

    a.evaluate("(el) => el._go('/lista/todo.casa')"); pg.wait_for_timeout(600)
    linha = a.locator(".item", has_text=nome).first
    linha.scroll_into_view_if_needed()
    check(linha.locator(".tag.passos").inner_text().strip() == "0 de 4", f"{tag}: a tarefa diz quantos passos ({linha.locator('.tag.passos').inner_text()!r})")
    linha.locator(".it-text").click(); pg.wait_for_timeout(500)
    check(sheet.locator("h3").inner_text() == "Passos" and sheet.locator(".confirm-text").inner_text() == nome and sheet.locator(".passo-l").count() == 4, f"{tag}: o toque na tarefa abre os passos")
    sheet.locator(".passo-l").nth(0).click(); sheet.locator(".passo-l").nth(1).click(); pg.wait_for_timeout(400)
    check(sheet.locator(".passos-n").inner_text() == "2 de 4" and sheet.locator(".passo-l[aria-checked=true]").count() == 2, f"{tag}: cada toque risca um")
    r = sheet.evaluate("""(s) => { const q = s.getBoundingClientRect(), p = [...s.querySelectorAll('.passo-l')].map((x) => x.getBoundingClientRect()), b = [...s.querySelectorAll('.sheet-actions .btn')].map((x) => x.getBoundingClientRect());
      const l = s.querySelector('.passos-lista').getBoundingClientRect();
      return {baixo: Math.min(...p.map((x) => x.height)) >= 50, sai: p.some((x) => x.right > q.right), botoes: b.map((x) => Math.round(x.height)), junto: Math.round(b[0].top - b[1].top), vao: b[0].top - l.bottom >= 14, corta: [...s.querySelectorAll('.btn')].some((x) => x.scrollWidth > x.clientWidth)}; }""")
    check(r == {"baixo": True, "sai": False, "botoes": [50, 50], "junto": 0, "vao": True, "corta": False}, f"{tag}: linhas de 50 px ou mais, os dois botões lado a lado ({r})")
    foto("passos")
    sheet.locator(".btn", has_text="Editar item").click(); pg.wait_for_timeout(500)
    check(sheet.locator("h3").inner_text() == "Editar item" and linhas.count() == 4 and campo.locator(".check.on").count() == 2, f"{tag}: o Editar item mostra os mesmos passos, com as marcas")
    tortas = campo.evaluate("""(c) => [...c.querySelectorAll('.imp-row')].map((l) => { const m = (e) => { const r = e.getBoundingClientRect(); return r.top + r.height / 2; };
      const v = [...l.children].map(m); return Math.max(...v) - Math.min(...v); }).filter((d) => d > 1)""")
    check(tortas == [], f"{tag}: o círculo, o texto e o X na mesma altura ({tortas})")
    largo = campo.evaluate("(c) => { const b = c.querySelector('.add-row').getBoundingClientRect(), l = c.querySelector('.imp-row').getBoundingClientRect(); return [Math.round(b.left - l.left), Math.round(b.right - l.right)]; }")
    check(largo == [0, 0], f"{tag}: o Adicionar passo na largura das linhas ({largo})")
    campo.scroll_into_view_if_needed()
    foto("editar")
    linhas.nth(0).locator(".icon-btn").click(); pg.wait_for_timeout(200)
    sheet.locator(".btn.primary").click(); pg.wait_for_timeout(700)
    check(linha.locator(".tag.passos").inner_text().strip() == "1 de 3", f"{tag}: tirado um, a tarefa diz 1 de 3 ({linha.locator('.tag.passos').inner_text()!r})")
    foto("lista")
    linha.locator(".it-text").click(); pg.wait_for_timeout(450)
    pg.go_back(); pg.wait_for_timeout(450)
    check(sheet.count() == 0 and a.locator(".item", has_text=nome).count() >= 1, f"{tag}: o Voltar fecha a janela e fica na lista")
    linha.locator(".it-text").click(); pg.wait_for_timeout(450)
    sheet.locator(".btn.primary", has_text="Concluir").click(); pg.wait_for_timeout(900)
    check(not acha(nome) and any(i["summary"] == nome for i in itens()), f"{tag}: o Concluir da janela conclui a tarefa")
    check(pg.evaluate("document.documentElement.scrollWidth <= innerWidth"), f"{tag}: nada passa da largura")
    check(not errs, f"{tag}: nenhum erro na página ({errs})")
    ctx.close()


try:
    with sync_playwright() as p:
        b = p.chromium.launch()
        for t in ((390, 844, "light"), (320, 640, "dark"), (1280, 860, "light")):
            tela(b, *t)
        b.close()
finally:
    for x in (app, fake):
        x.terminate()
print(f"{passed} ok, {len(failed)} com falha")
raise SystemExit(1 if failed else 0)
