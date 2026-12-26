# As ideias novas de 26/12/2026 no ResolvIA (o dono: "começa por todas do resolvia"), com o navegador, no celular (390 e 320 px)
# e no computador: a data escrita no nome (2.186.0) e Lembrar alguém (2.187.0).
import json, os, shutil, subprocess, time, urllib.request
from datetime import datetime, timedelta
from zoneinfo import ZoneInfo
from playwright.sync_api import sync_playwright
REPO = os.environ.get("E2E_RESOLVIA", "")
SP = os.environ["E2E_TMP"]
HA_PORT = os.environ.get("E2E_HA_PORT", "8123")
APP_PORT = os.environ.get("E2E_APP_PORT", "8099")
TZ = "America/Sao_Paulo"
DATA, SHARE = f"{SP}/rvid86-data", f"{SP}/rvid86-share"
for d in (DATA, SHARE): shutil.rmtree(d, ignore_errors=True)
os.makedirs(SHARE); os.makedirs(f"{SP}/shots", exist_ok=True)
fake = subprocess.Popen(["node", f"{REPO}/dev/fake-ha.mjs"], env=dict(os.environ, FAKE_HA_TOKEN="test", FAKE_HA_PORT=HA_PORT, FAKE_PERSON_NO_PHONE="1", TZ=TZ), stdout=open(f"{SP}/rvid86_fake.log", "w"), stderr=subprocess.STDOUT)
time.sleep(0.6)
app = subprocess.Popen(["node", f"{REPO}/resolvia/rootfs/app/server.js"], env=dict(os.environ, TZ=TZ, RESOLVIA_DEV="1", RESOLVIA_DEV_USER_ID="u-ana", RESOLVIA_DEV_USER_NAME="Ana", HA_WS_URL=f"ws://127.0.0.1:{HA_PORT}/api/websocket", HA_TOKEN="test", DATA_DIR=DATA, SHARE_DIR=SHARE, PORT=APP_PORT, RESOLVIA_BACKUP_MS="3600000", RESOLVIA_LIVRE="1e12"), stdout=open(f"{SP}/rvid86_app.log", "w"), stderr=subprocess.STDOUT)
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
# o fundo do campo e o campo: a mesma letra, a mesma largura e as mesmas linhas, senão a marca sai do lugar
MARCA = """(el) => { const t = el.shadowRoot.querySelector('.com-marca textarea'), f = el.shadowRoot.querySelector('.marca-fundo'), a = getComputedStyle(t), b = getComputedStyle(f), r = t.getBoundingClientRect(), q = f.getBoundingClientRect();
  const dif = [...a].filter((k) => /^(font|letter|word|line|text-(rendering|transform|indent|align)|padding|border-.*-width|tab|overflow-wrap|hyphens|white-space)/.test(k) && a.getPropertyValue(k) !== b.getPropertyValue(k)).map((k) => `${k}: ${a.getPropertyValue(k)} | ${b.getPropertyValue(k)}`);
  return {dif, caixa: [r.left - q.left, r.top - q.top, r.width - q.width, r.height - q.height].map(Math.round), dentro: t.clientWidth - f.clientWidth, linhas: t.scrollHeight - f.scrollHeight, rolou: t.scrollTop - f.scrollTop}; }"""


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
    foto = lambda nome: pg.screenshot(path=f"{SP}/shots/rvid86-{nome}-{w}.png")
    itens = lambda lista=CASA: (ws({"type": "todo/item/list", "entity_id": lista}).get("result") or {}).get("items", [])
    acha = lambda nome, lista=CASA: next((i for i in itens(lista) if i["summary"] == nome and i["status"] == "needs_action"), None)
    abre = lambda: (a.evaluate("(el) => el._openAdd('todo.casa')"), pg.wait_for_timeout(450))
    fecha = lambda: (a.evaluate("(el) => el._closeSheet()"), pg.wait_for_timeout(350))
    sheet = a.locator(".sheet")
    pg.goto(URL)
    a.locator(".page-title").first.wait_for()
    pg.wait_for_timeout(700)

    # ---- A data escrita no nome
    abre()
    campo = sheet.locator("textarea").first
    acao = sheet.locator(".marca-acao")
    campo.click()
    pg.keyboard.type(f"Ligar {w} para o dentista")
    check(acao.count() == 0 and sheet.locator(".marca-fundo mark").count() == 0, f"{tag}: sem data no nome, nada muda")
    pg.keyboard.type(" amanhã às 10h")
    pg.wait_for_timeout(200)
    diz = " ".join(acao.inner_text().split())
    check(diz.startswith("Prazo: amanhã, 10:00"), f"{tag}: embaixo do nome, o prazo que o app entendeu ({diz})")
    check(sheet.locator(".marca-fundo mark").inner_text() == "amanhã às 10h", f"{tag}: o trecho pintado no próprio campo")
    x = a.evaluate(MARCA)
    check(x == {"dif": [], "caixa": [0, 0, 0, 0], "dentro": 0, "linhas": 0, "rolou": 0}, f"{tag}: a marca no lugar do texto ({x})")
    check(sheet.locator(".pick.on", has_text="Amanhã").count() == 1, f"{tag}: o campo Prazo já com o Amanhã")
    r = acao.evaluate("(b) => { const r = b.getBoundingClientRect(), t = b.previousElementSibling.getBoundingClientRect(); return [Math.round(r.height), Math.round(r.left - t.left), Math.round(r.right - t.right), Math.round(r.top - t.bottom)]; }")
    check(r == [50, 0, 0, 8], f"{tag}: o botão na largura do campo, 8 px abaixo ({r})")
    foto("data")
    check(campo.evaluate("(t) => t.getRootNode().activeElement === t"), f"{tag}: o cursor continua no nome")
    # um nome comprido: o campo cresce e rola, e a marca vai junto
    campo.fill(f"Ligar {w} para o dentista da Ana e do Beto e perguntar do aparelho, da limpeza, do raio x e do horário de janeiro " * 4 + "amanhã às 10h")
    pg.wait_for_timeout(250)
    campo.evaluate("(t) => { t.scrollTop = t.scrollHeight; }"); pg.wait_for_timeout(200)
    x = a.evaluate(MARCA)
    check(x["dif"] == [] and x["caixa"] == [0, 0, 0, 0] and x["dentro"] == 0 and abs(x["linhas"]) <= 1 and abs(x["rolou"]) <= 1, f"{tag}: comprido, a marca acompanha ({x})")
    foto("data-comprida")
    # desfaz: a data fica no nome e o prazo sai
    campo.fill(f"Alugar o filme {w} Amanhã")
    pg.wait_for_timeout(200)
    acao.click(); pg.wait_for_timeout(200)
    check(acao.count() == 0 and a.evaluate("(el) => el._form.date") is None and campo.input_value().endswith("Amanhã"), f"{tag}: um toque desfaz")
    campo.press("End"); pg.keyboard.type(" de novo"); pg.wait_for_timeout(150)
    check(acao.count() == 0, f"{tag}: desfeito, não volta enquanto a pessoa escreve")
    sheet.locator(".sheet-actions .btn.primary").click(); pg.wait_for_timeout(700)
    i = acha(f"Alugar o filme {w} Amanhã de novo")
    check(i and not i.get("due"), f"{tag}: salvo com o nome inteiro e sem prazo ({i})")
    abre()
    campo.fill(f"Ligar {w} para o dentista amanhã às 10h"); pg.wait_for_timeout(150)
    sheet.locator(".sheet-actions .btn.primary").click(); pg.wait_for_timeout(700)
    i = acha(f"Ligar {w} para o dentista")
    check(sheet.count() == 0 and i and datetime.fromisoformat(str(i.get("due")).replace("Z", "+00:00")).astimezone(ZoneInfo(TZ)).strftime("%Y-%m-%d %H:%M") == f"{day(1)} 10:00", f"{tag}: salvo sem a data no nome, com o prazo ({i})")

    # ---- Lembrar alguém
    nome = f"Tirar o lixo {w}"
    ws({"type": "call_service", "domain": "todo", "service": "add_item", "target": {"entity_id": CASA}, "service_data": {"item": nome, "due_date": day(0)}})
    pg.wait_for_timeout(500)
    edita = lambda: (a.evaluate("(el, n) => { const l = el._list('todo.casa'); el._openEdit(l, l.items.find((i) => i.summary === n && i.status !== 'completed')); }", nome), pg.wait_for_timeout(450))
    edita()
    bt = sheet.locator(".btn.lembrar")
    bt.scroll_into_view_if_needed()
    r = bt.evaluate("(b) => { const r = b.getBoundingClientRect(), s = b.closest('.sheet'), c = getComputedStyle(s), q = s.getBoundingClientRect(), a = s.querySelector('.sheet-actions').getBoundingClientRect(), p = b.previousElementSibling.getBoundingClientRect(); return {alt: Math.round(r.height), esq: Math.round(r.left - q.left), dir: Math.round(q.right - r.right), cima: Math.round(r.top - p.bottom), baixo: Math.round(a.top - r.bottom)}; }")
    check(r["alt"] == 50 and r["esq"] == r["dir"] and r["esq"] <= 28 and r["cima"] >= 14 and r["baixo"] >= 14, f"{tag}: Lembrar alguém na largura toda, com respiro ({r})")
    foto("editar")
    bt.click(); pg.wait_for_timeout(500)
    check(sheet.locator("h3").inner_text() == "Lembrar alguém" and sheet.locator(".confirm-text").inner_text() == nome, f"{tag}: a janela diz qual item")
    check([x.strip() for x in sheet.locator(".who-btn b").all_inner_texts()] == ["Ana", "Beto"], f"{tag}: quem tem celular, à vista ({sheet.locator('.who-btn').all_inner_texts()})")
    check("Sem celular para Carla" in sheet.inner_text(), f"{tag}: e quem não tem, com o que fazer")
    foto("lembrar")
    antes = len(avisos())
    sheet.locator(".who-btn", has_text="Beto").click(); pg.wait_for_timeout(700)
    novos = avisos()[antes:]
    sd = novos[0] if novos else {}
    check(len(novos) == 1 and "galaxy_s23" in json.dumps(novos[0]) and sd.get("title") == "ResolvIA · 🔔 Ana lembrou" and sd.get("message") == f"{nome}\nVence hoje", f"{tag}: só o celular do Beto recebe ({json.dumps(novos, ensure_ascii=False)[:400]})")
    check(sheet.locator("h3").inner_text() == "Editar item", f"{tag}: depois, volta para o item")
    check("celular de Beto" in a.locator(".toast").inner_text(), f"{tag}: e o app confirma")
    bt.click(); pg.wait_for_timeout(500)
    sheet.locator(".who-btn", has_text="Ana").click(); pg.wait_for_timeout(500)
    check("Beto recebeu este lembrete às" in sheet.locator("[role=alert]").inner_text() and len(avisos()) == antes + 1, f"{tag}: outro na mesma hora não vai, e a janela diz quando ({sheet.locator('[role=alert]').inner_text()})")
    foto("lembrar-espera")
    pg.go_back(); pg.wait_for_timeout(400)
    check(sheet.locator("h3").inner_text() == "Editar item", f"{tag}: o Voltar do celular volta para o item")
    fecha()
    toca(sd["data"]["actions"][0]["action"]); pg.wait_for_timeout(900)
    check(not acha(nome) and avisos()[-1].get("message") == "clear_notification", f"{tag}: o Concluir do celular conclui e tira o aviso")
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
