# ResolvIA 2.185.0 (o dono: "Levar aos 7", o Salvar sempre à vista): o pé de cada janela da prévia (tests/pe.py), em 390, 320 e 1280 px. Depois,
# o aviso de baixo com uma janela aberta (o curto, o de duas linhas e o com botão), que nunca cobre os botões do pé, também no tablet, numa
# tela baixa do computador e no modo janela do CorrerIA; e a folga da borda de baixo do aparelho, dentro do pé.
import os, sys
from playwright.sync_api import sync_playwright
REPO = os.environ["E2E_RESOLVIA"].replace("\\", "/")
sys.path.insert(0, f"{REPO}/tests")
from pe import Pe
abre = lambda js: f"""async () => {{ const el = document.querySelector('resolvia-panel'); if (el._sheet) await el._closeSheet(true); if (el._sel) {{ el._endSelect(); await new Promise((r) => setTimeout(r, 300)); }} delete el._aiInfo;
  const l = el._list('todo.casa'), its = l.items.filter((i) => i.status !== 'completed'); {js}; await el.updateComplete; }}"""
ITENS = "Array.from({ length: 8 }, (_, i) => ({ text: 'Item ' + (i + 1), on: true, target: null }))"
SALVOU = "el._setForm({ aviso: 'O item foi salvo, mas faltou salvar os pontos. Salve de novo.' })"
SEM_IA = "el._aiInfo = () => ({ ready: false })"
revisao = lambda mais="{}": f"el._openImport(l.id, 'text'); el._setForm({{ step: 'review', items: {ITENS}, ...{mais} }})"
JANELAS = [("Novo item", abre("el._openAdd(l.id)")), ("Novo item, Mais detalhes", abre("el._openAdd(l.id); await el.updateComplete; el.renderRoot.querySelector('.det-linha').click()")),
           ("Novo item, Mais detalhes fechado de novo", abre("el._openAdd(l.id); await el.updateComplete; el.renderRoot.querySelector('.det-linha').click()")), ("Novo item, com o aviso", abre(f"el._openAdd(l.id); {SALVOU}")),
           ("Editar item", abre("el._openEdit(l, its[0])")), ("Item do CronologIA", abre("el._openEdit(l, its[0]); el._setForm({ mirrored: { tipo: 'rotina' } })")),
           ("Nova lista", abre("el._openNovaLista()")), ("Personalizar lista", abre("el._openCustomize(l)")), ("Personalizar lista, com o aviso", abre(f"el._openCustomize(l); {SALVOU}")),
           ("Alterar itens", abre("el._go('/lista/' + l.id); await el.updateComplete; el._startSelect(l); its.slice(0, 3).forEach((i) => el._toggleSel(i)); el._openBulk()")),
           ("Colar mensagem", abre("el._openImport(l.id, 'text')")), ("Colar mensagem, sem a IA", abre(f"{SEM_IA}; el._openImport(l.id, 'text')")),
           ("Lendo", abre("el._openImport(l.id, 'text'); el._setForm({ step: 'loading', loadingText: 'Separando os itens…' })")), ("Revisar itens", abre(revisao())),
           ("Revisar itens, sem a IA", abre(f"{SEM_IA}; {revisao()}")), ("Falar", abre("el._openImport(l.id, 'voice')")), ("Limpar concluídos", abre("el._confirmClearDone(l)")),
           ("Ordem dos cartões do Agora", abre("el._openSheet('cards')")), ("Ordem dos cartões dos Gráficos", abre("el._openSheet('graficos')")),
           ("Ordem dos cartões do Relatório, com as listas", abre("el._setRepItens(true); el._openSheet('relatorio')"))]
URL = f"file:///{REPO.lstrip('/')}/preview/resolvia-preview.html"
LONGO = "O arquivo passa de 500 MB, o máximo para importar. Copie o .zip para a pasta share/resolvia do Home Assistant e use Ver backups."
AVISO = "async ([texto, acao]) => { const el = document.querySelector('resolvia-panel'); el._showToast(texto, acao ? { label: 'Desfazer', run() {} } : null); await el.updateComplete; }"
MEDE = """() => { const raiz = document.querySelector('resolvia-panel').renderRoot, q = (e) => e.getBoundingClientRect(), s = raiz.querySelector('.sheet'), p = s.querySelector(':scope > .sheet-actions'), a = q(raiz.querySelector('.toast'));
  const botoes = [...p.querySelectorAll('button')].map(q);
  return { cobre: botoes.some((b) => a.top < b.bottom && a.bottom > b.top && a.left < b.right && a.right > b.left), fora: a.top < 0 || a.bottom > innerHeight || a.left < 0 || a.right > innerWidth,
    folga: parseFloat(getComputedStyle(p).paddingBottom), solto: Math.round(Math.abs(q(s).bottom - q(p).bottom)), baixo: innerHeight - Math.max(...botoes.map((b) => b.bottom)) }; }"""


def avisos():
    erros, vezes = [], 0
    with sync_playwright() as p:
        b = p.chromium.launch()
        # w, h, o endereço, a folga que o pé tem de ter com a borda do aparelho de 34 px
        for w, h, onde, folga in ((390, 844, "", 56), (320, 568, "", 56), (820, 1180, "", 56), (1000, 600, "", 22), (1280, 720, "", 22), (390, 844, "?novo=item&janela=1", 56), (1280, 720, "?novo=item&janela=1", 56)):
            ctx = b.new_context(viewport={"width": w, "height": h}, has_touch=w < 1000, locale="pt-BR", timezone_id="America/Sao_Paulo")
            pg = ctx.new_page(); pg.goto(URL + onde); pg.wait_for_selector("resolvia-panel .page-title, resolvia-panel .sheet"); pg.wait_for_timeout(700)
            if not onde: pg.evaluate(JANELAS[1][1]); pg.wait_for_timeout(450)
            nome = f"{w}x{h}{' janela' if onde else ''}"
            for texto, acao in (("Item salvo", False), (LONGO, False), (LONGO, True)):
                pg.evaluate(AVISO, [texto, acao]); pg.wait_for_timeout(400); m = pg.evaluate(MEDE); vezes += 1
                if m["cobre"] or m["fora"]: erros.append(f"{nome}: o aviso {'cobre os botões' if m['cobre'] else 'sai da tela'} ({texto[:12]}…{', com botão' if acao else ''})")
            ctx.new_cdp_session(pg).send("Emulation.setSafeAreaInsetsOverride", {"insets": {"bottom": 34}}); pg.wait_for_timeout(150); m = pg.evaluate(MEDE); vezes += 1
            if m["folga"] != folga or (not onde and (m["solto"] > 1 or m["baixo"] < folga - 1)): erros.append(f"{nome}: a folga de baixo do pé, {folga} px ({m})")
            ctx.close()
        b.close()
    return erros, vezes


if __name__ == "__main__":
    regua = Pe(URL, JANELAS, pe=":scope > .sheet-actions", pronto="resolvia-panel .page-title")
    erros = regua.medir()
    rolam = sorted({n for (n, w), r in regua.vistos.items() if r.get("alto", 0) > 60})
    for e in erros: print("FAIL " + e)
    if len(rolam) < 5: erros.append("poucas"); print(f"FAIL poucas janelas compridas para medir ({rolam})")
    mais, vezes = avisos()
    for e in mais: print("FAIL " + e)
    erros += mais
    print(f"{len(erros)} FAILED" if erros else f"{len(JANELAS) * 3 + vezes} checks passed ({len(rolam)} janelas rolam)")
    sys.exit(1 if erros else 0)
