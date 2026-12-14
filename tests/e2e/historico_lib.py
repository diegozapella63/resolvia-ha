# 2.159.0: an invented history for the visual tests of the trend charts (Mais › Gráficos and the Relatório): 35 days
# of snapshots (the late ones going down, the queue shrinking) and of completions (Ana, Beto, Carla; two repeated
# tasks), as the server writes them in DATA_DIR (historico_dias.json, historico_itens.json). Invented data only.
import json
from datetime import datetime, timedelta
from zoneinfo import ZoneInfo

TZ = ZoneInfo("America/Sao_Paulo")
DIA_MS = 86400000


def semear(data, casa="todo.casa", outra="todo.shopping_list", dias=35, lugares7=None):
    """Writes the two files of the history in `data` (before the app starts). Today stays for the app.
    lugares7 (2.162.0): {"rc": {room id: n}, "ec": {item id: n}} of the first list 7 days ago (Por cômodo and Por bens
    with the change in 7 days)."""
    meio_dia = datetime.now(TZ).replace(hour=12, minute=0, second=0, microsecond=0)
    hoje_ms = int(meio_dia.timestamp() * 1000)
    ymd = lambda k: (meio_dia - timedelta(days=k)).strftime("%Y-%m-%d")
    d = {}
    for k in range(dias, 0, -1):
        late = 1 if k <= 3 else 2 if k <= 10 else 3 if k <= 20 else 4  # going down: 2 a week ago, 1 today
        d[ymd(k)] = {"l": {casa: {"p": 12 if k >= 7 else 11, "a": late, "h": 1 if k % 4 == 0 else 0, "c": 2 if k % 3 == 0 else 1, "f": 2},
                           outra: {"p": 3, "a": 0, "h": 0, "c": 1 if k % 2 else 0, "f": 1}}, "q": {}}
        if k == 7 and lugares7:
            d[ymd(k)]["l"][casa].update(lugares7)
    quem = ["Ana", "Beto", "Ana", "Carla", None, "Ana", "Beto"]
    feitas = []
    for k in range(28, 0, -1):
        em = hoje_ms - k * DIA_MS - 2 * 3600000
        q = quem[k % len(quem)]
        feitas.append({"em": em, "l": casa, "u": f"h{k}", **({"q": q} if q else {})})
        if k % 3 == 0:  # Regar as plantas: in time, but once
            feitas.append({"em": em + 60000, "l": casa, "u": "rega", "r": "rega", "n": "Regar as plantas", "ok": k != 9})
        if k % 7 == 0:  # Tirar o lixo: late twice
            feitas.append({"em": em + 120000, "l": casa, "u": "lixo", "r": "lixo", "n": "Tirar o lixo", "ok": k > 14})
    json.dump({"versao": 1, "inicio": ymd(dias), "dias": d}, open(f"{data}/historico_dias.json", "w", encoding="utf-8"))
    json.dump({"versao": 1, "vistos": {}, "feitas": feitas}, open(f"{data}/historico_itens.json", "w", encoding="utf-8"))
