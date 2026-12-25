# A régua da família (tests/regua.py) no ResolvIA: cada tela com nomes de 60 letras, em 320, 390 e 1280 px, nos dois temas.
import datetime, json, os, shutil, subprocess, sys, time, urllib.request
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from regua import Regua
SP, REPO, TZ = os.environ["E2E_TMP"], os.environ["E2E_RESOLVIA"], "America/Sao_Paulo"
HA_PORT, APP_PORT = os.environ.get("E2E_HA_PORT", "8123"), os.environ.get("E2E_APP_PORT", "8099")
DATA, SHARE = f"{SP}/rvg-data", f"{SP}/rvg-share"
for d in (DATA, SHARE): shutil.rmtree(d, ignore_errors=True); os.makedirs(d)
fake = subprocess.Popen(["node", f"{REPO}/dev/fake-ha.mjs"], env=dict(os.environ, FAKE_HA_TOKEN="test", FAKE_HA_PORT=HA_PORT, FAKE_HA_EXTRA="1", TZ=TZ), stdout=open(f"{SP}/rvg_fake.log", "w"), stderr=subprocess.STDOUT)
time.sleep(0.6)
app = subprocess.Popen(["node", f"{REPO}/resolvia/rootfs/app/server.js"], env=dict(os.environ, TZ=TZ, RESOLVIA_DEV="1", RESOLVIA_DEV_USER_ID="u-ana", HA_WS_URL=f"ws://127.0.0.1:{HA_PORT}/api/websocket", HA_REST_URL=f"http://127.0.0.1:{HA_PORT}/api", HA_TOKEN="test", DATA_DIR=DATA, SHARE_DIR=SHARE, MEDIA_DIR=f"{SP}/rvg-media", PORT=APP_PORT), stdout=open(f"{SP}/rvg_app.log", "w"), stderr=subprocess.STDOUT)
time.sleep(1.0)
dia = lambda n: (datetime.date.today() + datetime.timedelta(days=n)).isoformat()
por = lambda item, **k: {"type": "call_service", "domain": "todo", "service": "add_item", "service_data": {"item": item, **k}, "target": {"entity_id": "todo.casa"}}
CASA = [{"type": "resolvia/prefs/set_app", "prefs": {"points_on": True, "show_priority": True}}, {"type": "resolvia/prefs/set_list", "entity_id": "todo.casa", "prefs": {"color": "vermelho"}},
        por("Podar a jabuticabeira", due_date=dia(-3), description="A tesoura está no depósito"), por("Lavar as janelas", due_date=dia(0)), por("Revisar o carro", due_date=dia(9))]


def antes(pg):
    pg.evaluate("""(msgs) => new Promise((res) => { const ws = new WebSocket(location.origin.replace('http', 'ws') + '/ws'); let n = 0; ws.onopen = () => msgs.forEach((m, k) => ws.send(JSON.stringify({ id: k + 1, ...m })));
      ws.onmessage = (e) => { if (/"type":"result"/.test(e.data) && ++n >= msgs.length) { ws.close(); res(); } }; setTimeout(res, 3000); })""", CASA if not feito else [])
    feito.append(1)


feito = []
vai = lambda p: f"() => document.querySelector('resolvia-panel')._go('{p}')"
abre = lambda js: f"() => {{ const el = document.querySelector('resolvia-panel'); if (el._sheet) el._closeSheet(true); {js} }}"
TELAS = [("Agora", vai("/agora")), ("Catálogo", vai("/minhas-listas")), ("uma lista", vai("/lista/todo.casa")), ("Tarefas", vai("/buscar")), ("Mais", vai("/mais")), ("Gráficos", vai("/graficos")), ("Relatório", vai("/relatorio")),
         ("Listas", vai("/listas")), ("Repetições", vai("/repeticoes")), ("Integrações", vai("/config")), ("Opções", vai("/config/opcoes")), ("Aparência", vai("/config/aparencia")), ("Dados", vai("/config/dados")), ("Sobre", vai("/sobre")),
         ("Adicionar", abre("el._openAdd('todo.casa');")), ("Nova lista", abre("el._newList();")), ("a tarefa", lambda pg: (pg.evaluate(vai("/lista/todo.casa")), pg.locator("resolvia-panel .item .it-text").first.click())), ("Conversa", abre("el._openChat();"))]
try:
    erros = Regua(f"http://127.0.0.1:{APP_PORT}/", TELAS, pronto="resolvia-panel .page-title", fora=["Ana", "Beto", "Casa"], antes=antes, aceitos=[(r"^toque: .*uso-bar", "as 7 barras do Uso da IA dividem a largura do celular de 320 px")]).medir()
finally:
    for x in (app, fake): x.terminate()
for e in erros: print("FAIL " + e)
print(f"{len(erros)} FAILED" if erros else "1 checks passed")
sys.exit(1 if erros else 0)
