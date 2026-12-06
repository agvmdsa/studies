#!/usr/bin/env python3
"""Gera aulas-html/av1/parte1/simulado-matriz-estilo-prova.html: 3 questoes no molde da Q3 da AV1 Parte 1 (matriz 3x3, itens a-d)."""
import os, json, html, random
from fractions import Fraction as F
RAIZ = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
OUT = os.path.join(RAIZ, 'aulas-html', 'av1', 'parte1', 'simulado-matriz-estilo-prova.html')
esc = lambda t: html.escape(t, quote=False)
def fr(x): return '—' if x is None else ('%d' % x.numerator if x.denominator == 1 else '%d/%d' % (x.numerator, x.denominator))
def dec(x): return 'indefinido' if x is None else ('%.3f' % float(x)).replace('.', ',')
def both(x): return '%s ≈ %s' % (fr(x), dec(x)) if x is not None else 'indefinido (0/0)'
# cada questao: cenario, classes, matriz, foco (a,b), b: (de, para) metade dos casos reais 'de' preditos como 'para' passam a 'de', c: par, d: coluna removida
QS = [
 dict(cen='Um sistema de monitoramento da qualidade do ar classifica medições em Boa, Moderada e Ruim.', cls=['Boa','Moderada','Ruim'],
      M=[[30,8,2],[6,24,10],[1,5,14]], foco=1, b=(1,2), c=(0,1), d=2),
 dict(cen='Uma operadora classifica clientes em Fiel, Em risco e Perdido, com base no uso do serviço.', cls=['Fiel','Em risco','Perdido'],
      M=[[50,6,4],[8,20,12],[2,6,12]], foco=1, b=(1,2), c=(1,2), d=0),
 dict(cen='Um hospital classifica a triagem de pacientes em Verde, Amarelo e Vermelho (gravidade crescente).', cls=['Verde','Amarelo','Vermelho'],
      M=[[40,10,0],[6,26,8],[0,4,16]], foco=1, b=(1,2), c=(1,2), d=2),
]
def met(M, i):
    k = len(M); n = sum(map(sum, M)); tp = M[i][i]; fn = sum(M[i]) - tp; fp = sum(M[r][i] for r in range(k)) - tp
    p = F(tp, tp + fp) if tp + fp else None; r = F(tp, tp + fn) if tp + fn else None
    f1 = (2 * p * r / (p + r)) if p is not None and r is not None and p + r else None
    return dict(tp=tp, fp=fp, fn=fn, p=p, r=r, f1=f1, sup=sum(M[i]), prev=tp + fp)
def acc(M): return F(sum(M[i][i] for i in range(len(M))), sum(map(sum, M)))
def macro_p(M):
    ps = [met(M, i)['p'] for i in range(len(M))]
    return None if any(p is None for p in ps) else sum(ps) / len(ps)
def corr_pair(M, i, j):
    N = [row[:] for row in M]; N[i][i] += N[i][j]; N[i][j] = 0; N[j][j] += N[j][i]; N[j][i] = 0; return N
def contraexemplo(i, j, ordem):
    rnd = random.Random(7)
    while True:
        M = [[rnd.randint(0, 12) for _ in range(3)] for _ in range(3)]
        if sum(map(sum, M)) > 60 or M[i][j] + M[j][i] == 0: continue
        N = corr_pair(M, i, j)
        if macro_p(M) is None or macro_p(N) is None: continue
        da, dp = acc(N) - acc(M), macro_p(N) - macro_p(M)
        if da != dp and (da > dp) != ordem: return M, N, da, dp
def tabela(cls, M, tit=''):
    h = '<table class="mt"><tr><th class="corner">Real \\ Predito</th>' + ''.join('<th>%s</th>' % esc(c) for c in cls) + '</tr>'
    for a, row in enumerate(M): h += '<tr><th>%s</th>' % esc(cls[a]) + ''.join('<td>%d</td>' % v for v in row) + '</tr>'
    return h + '</table>'
cards = []; chave = []
for n, q in enumerate(QS):
    cls, M = q['cls'], q['M']; k = 3; N0 = sum(map(sum, M)); f = q['foco']; fn_ = cls[f]
    # ---- (a)
    ms = [met(M, i) for i in range(k)]
    linhas = ''.join('<tr class="%s"><th>%s</th><td>%d</td><td>%d</td><td>%d</td><td>%s</td><td>%s</td><td>%s</td></tr>' % ('hl' if i == f else '', esc(cls[i]), m['tp'], m['fp'], m['fn'], both(m['p']), both(m['r']), both(m['f1'])) for i, m in enumerate(ms))
    m = ms[f]
    ordF = sorted(range(k), key=lambda i: ms[i]['f1']); pior, melhor = ordF[0], ordF[-1]
    ga = ('<p class="gt">Passo 1 — Achar VP, FP e FN de cada classe</p><p>VP = diagonal · FP = resto da <u>coluna</u> · FN = resto da <u>linha</u>.</p>'
          '<p class="calc">Classe %s: VP = %d · FP = %s = %d · FN = %s = %d</p>' % (esc(fn_), m['tp'], ' + '.join(str(M[r][f]) for r in range(k) if r != f), m['fp'], ' + '.join(str(v) for j, v in enumerate(M[f]) if j != f), m['fn']) +
          '<p class="gt">Passo 2 — Precisão, recall e F1 da classe %s</p><p class="calc">Precisão = %d / (%d + %d) = %d / %d = <b>%s</b><br>Recall = %d / (%d + %d) = %d / %d = <b>%s</b><br>F1 = 2·P·R / (P + R) = <b>%s</b></p>' % (esc(fn_), m['tp'], m['tp'], m['fp'], m['tp'], m['prev'], both(m['p']), m['tp'], m['tp'], m['fn'], m['tp'], m['sup'], both(m['r']), both(m['f1'])) +
          '<p class="gt">Passo 3 — Comparar com as demais classes (mesma conta para cada uma)</p><table class="mt s"><tr><th>Classe</th><th>VP</th><th>FP</th><th>FN</th><th>Precisão</th><th>Recall</th><th>F1</th></tr>%s</table>' % linhas +
          '<p>Leitura: o melhor F1 é o de <b>%s</b> (%s) e o pior é o de <b>%s</b> (%s). A classe pedida, %s, tem precisão %s e recall %s: %s.</p>' % (esc(cls[melhor]), dec(ms[melhor]['f1']), esc(cls[pior]), dec(ms[pior]['f1']), esc(fn_), dec(m['p']), dec(m['r']), 'o modelo <b>deixa escapar mais</b> do que erra ao apontá-la (recall menor que precisão)' if m['r'] < m['p'] else ('o modelo <b>aponta a classe com mais erros</b> do que deixa escapar (precisão menor que recall)' if m['p'] < m['r'] else 'precisão e recall são iguais')))
    # ---- (b)
    de, para = q['b']; h = M[de][para] // 2; Mb = [r[:] for r in M]; Mb[de][para] -= h; Mb[de][de] += h; mb = met(Mb, de); m0 = ms[de]
    dp_, dr_ = mb['p'] - m0['p'], mb['r'] - m0['r']; mais = 'recall' if dr_ > dp_ else 'precisão'
    gb = ('<p class="gt">Passo 1 — Montar a matriz nova</p><p>Dos %d casos reais de <b>%s</b> preditos como <b>%s</b>, metade (%d) passa a ser predita como %s: a linha %s fica [%s] (antes [%s]).</p>' % (M[de][para], esc(cls[de]), esc(cls[para]), h, esc(cls[de]), esc(cls[de]), ', '.join(map(str, Mb[de])), ', '.join(map(str, M[de]))) + tabela(cls, Mb) +
          '<p class="gt">Passo 2 — Recalcular precisão e recall de %s</p><p class="calc">VP = %d + %d = %d · FP = %d (a coluna %s ganhou %d) · FN = %d − %d = %d<br>Precisão = %d / %d = <b>%s</b> (antes %s)<br>Recall = %d / %d = <b>%s</b> (antes %s)</p>' % (esc(cls[de]), m0['tp'], h, mb['tp'], mb['fp'], esc(cls[de]), 0, mb['fn'], 0, mb['fn'], mb['tp'], mb['prev'], both(mb['p']), both(m0['p']), mb['tp'], mb['sup'], both(mb['r']), both(m0['r'])) +
          '<p class="gt">Passo 3 — Qual aumentou mais?</p><p class="calc">Aumento da precisão = %s − %s = <b>%s</b> · Aumento do recall = %s − %s = <b>%s</b></p><p>Aumentou mais o <b>%s</b>. Por quê: em ambas o numerador (VP) sobe %d, mas no <b>recall</b> o denominador (quantos casos reais existem, %d) <u>não muda</u>, e na <b>precisão</b> o denominador (quantas vezes o modelo previu a classe) <u>também sobe %d</u>, o que freia o aumento.</p>' % (dec(mb['p']), dec(m0['p']), dec(dp_), dec(mb['r']), dec(m0['r']), dec(dr_), mais, h, mb['sup'], h))
    gb = gb.replace('(a coluna %s ganhou %d)' % (esc(cls[de]), 0), '(a coluna %s ganhou %d casos)' % (esc(cls[de]), h)).replace('= %d − %d = %d<br>' % (mb['fn'], 0, mb['fn']), '= %d − %d = %d<br>' % (m0['fn'], h, mb['fn']))
    # ---- (c)
    i, j = q['c']; Mc = corr_pair(M, i, j); a0, a1 = acc(M), acc(Mc); p0, p1 = macro_p(M), macro_p(Mc); da, dpm = a1 - a0, p1 - p0
    pc0 = [met(M, t)['p'] for t in range(k)]; pc1 = [met(Mc, t)['p'] for t in range(k)]
    ce, ctr, cda, cdp = contraexemplo(i, j, da > dpm)
    gc = ('<p class="gt">Passo 1 — Corrigir os erros entre %s e %s (nos dois sentidos)</p><p>%d casos reais de %s preditos como %s e %d casos reais de %s preditos como %s passam a acerto.</p>' % (esc(cls[i]), esc(cls[j]), M[i][j], esc(cls[i]), esc(cls[j]), M[j][i], esc(cls[j]), esc(cls[i])) + tabela(cls, Mc) +
          '<p class="gt">Passo 2 — Acurácia global antes e depois</p><p class="calc">Antes: (%s) / %d = %d / %d = <b>%s</b><br>Depois: (%s) / %d = %d / %d = <b>%s</b> · aumento = <b>%s</b></p>' % (' + '.join(str(M[t][t]) for t in range(k)), N0, sum(M[t][t] for t in range(k)), N0, both(a0), ' + '.join(str(Mc[t][t]) for t in range(k)), N0, sum(Mc[t][t] for t in range(k)), N0, both(a1), dec(da)) +
          '<p class="gt">Passo 3 — Precisão macro antes e depois (média simples das precisões de cada classe)</p><p class="calc">Antes: %s → (%s) / 3 = <b>%s</b><br>Depois: %s → (%s) / 3 = <b>%s</b> · aumento = <b>%s</b></p>' % (' · '.join('%s %s' % (esc(cls[t]), fr(pc0[t])) for t in range(k)), ' + '.join(dec(x) for x in pc0), both(p0), ' · '.join('%s %s' % (esc(cls[t]), fr(pc1[t])) for t in range(k)), ' + '.join(dec(x) for x in pc1), both(p1), dec(dpm)) +
          '<p class="gt">Passo 4 — Qual aumentou mais nesta matriz?</p><p>Aumentou mais a <b>%s</b> (%s contra %s).</p>' % ('acurácia' if da > dpm else 'precisão macro', dec(max(da, dpm)), dec(min(da, dpm))) +
          '<p class="gt">Passo 5 — Essa relação vale para qualquer matriz? <b>Não: depende dos valores.</b></p><p>A mesma correção, aplicada à matriz abaixo, dá o resultado <u>oposto</u>:</p>' + tabela(cls, ce) + '<p class="calc">Acurácia: %s → %s (aumento %s) · Precisão macro: %s → %s (aumento %s)</p><p>Aqui aumentou mais a <b>%s</b>. A acurácia sobe exatamente (erros corrigidos) ÷ total; a precisão macro depende de como esses erros estavam distribuídos pelas colunas, porque cada classe tem o seu próprio denominador (a coluna). Por isso a comparação muda de matriz para matriz. <i>(contraexemplo gerado por código)</i></p>' % (dec(acc(ce)), dec(acc(ctr)), dec(cda), dec(macro_p(ce)), dec(macro_p(ctr)), dec(cdp), 'acurácia' if cda > cdp else 'precisão macro'))
    # ---- (d)
    dc = q['d']; md = ms[dc]; resto = sum(M[dc]) - M[dc][dc]; Md = [[M[r][cc] for cc in range(k) if cc != dc] for r in range(k)]
    gd = ('<p class="gt">Passo 1 — O que acontece ao remover a coluna "Predito = %s"</p><p>Somem todos os casos em que o modelo disse %s: os acertos (VP = %d) e os falsos positivos (FP = %d). Sobra só o que o modelo disse que <b>não</b> era %s.</p>' % (esc(cls[dc]), esc(cls[dc]), md['tp'], md['fp'], esc(cls[dc])) + '<table class="mt"><tr><th class="corner">Real \\ Predito</th>' + ''.join('<th>%s</th>' % esc(cls[cc]) for cc in range(k) if cc != dc) + '</tr>' + ''.join('<tr><th>%s</th>' % esc(cls[r]) + ''.join('<td>%d</td>' % v for v in Md[r]) + '</tr>' for r in range(k)) + '</table>' +
          '<p class="gt">Passo 2 — Recalcular precisão e recall de %s</p><p class="calc">VP = 0 · FP = 0 · FN = %s = %d<br>Precisão = VP / (VP + FP) = 0 / (0 + 0) = <b>0/0 → não pode ser calculada</b><br>Recall = VP / (VP + FN) = 0 / (0 + %d) = <b>0</b></p>' % (esc(cls[dc]), ' + '.join(str(M[dc][cc]) for cc in range(k) if cc != dc), resto, resto) +
          '<p class="gt">Passo 3 — Por que isso acontece (explicação matemática)</p><p>A <b>precisão</b> divide por <i>quantas vezes o modelo previu %s</i> (a coluna). Sem a coluna, esse denominador é 0 e a divisão 0/0 é <b>indefinida</b>. O <b>recall</b> divide por <i>quantos casos reais de %s existem</i> (a linha), que continua com %d casos: o numerador zerou, mas o denominador existe, então o recall vale 0/%d = 0. Em palavras: o modelo agora nunca acerta %s (recall 0) e nunca afirma %s (precisão sem sentido).</p>' % (esc(cls[dc]), esc(cls[dc]), resto, resto, esc(cls[dc]), esc(cls[dc])))
    chave.append(dict(a=[float(ms[f]['p']), float(ms[f]['r']), float(ms[f]['f1'])], b=[float(mb['p']), float(mb['r'])], c=[float(a0), float(a1), float(p0), float(p1)], d=[resto]))
    def item(letra, pts, enun, g):
        return '<div class="item"><p><b>%s) <span class="pts">(%s)</span></b> %s</p><button class="btn dark" type="button" onclick="gab(this)">Mostrar o gabarito com as contas</button><div class="g hid">%s</div></div>' % (letra, pts, enun, g)
    ea = 'Calcule a precisão, o recall e o F1-score da classe <b>%s</b>. Compare esses valores com os das demais classes.' % esc(fn_)
    eb = 'Suponha que metade dos casos reais de <b>%s</b> que hoje são erroneamente preditos como <b>%s</b> passem a ser corretamente preditos como %s. Recalcule a precisão e o recall de %s nesse novo cenário. Qual das duas métricas apresenta o maior aumento? Justifique.' % (esc(cls[de]), esc(cls[para]), esc(cls[de]), esc(cls[de]))
    ec = 'Suponha agora que todos os erros de classificação entre <b>%s</b> e <b>%s</b> (nos dois sentidos) sejam corrigidos. Recalcule a Acurácia Global e a Precisão Macro antes e depois dessa correção.<ul class="list-disc ml-6"><li>Nesta matriz específica, qual das duas métricas teve o maior aumento?</li><li>Essa mesma relação se manteria para qualquer matriz de confusão, ou depende dos valores particulares desta matriz? Justifique.</li></ul>' % (esc(cls[i]), esc(cls[j]))
    ed = 'Suponha que todos os casos classificados pelo modelo como <b>%s</b> (toda a coluna "Predito = %s") sejam removidos do conjunto de teste. Recalcule a precisão e o recall da classe %s nesse novo conjunto. Uma das duas métricas deixa de poder ser calculada: identifique qual, calcule a outra, e explique matematicamente por que isso acontece.' % (esc(cls[dc]), esc(cls[dc]), esc(cls[dc]))
    cards.append('<section class="card"><h2>Questão %d <span class="pts">(1,5 pontos)</span></h2><p>%s A matriz de confusão obtida foi:</p>%s%s%s%s%s</section>' % (n + 1, esc(q['cen']), tabela(cls, M), item('a', '0,4', ea, ga), item('b', '0,4', eb, gb), item('c', '0,4', ec, gc), item('d', '0,3', ed, gd)))
PAGE = '''<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Simulado estilo prova — matriz de confusão 3×3 (AV1 Parte 1, Q3) — Aprendizado de Máquina</title>
<script src="https://cdn.tailwindcss.com"></script>
<style>
body{font-family:-apple-system,BlinkMacSystemFont,"Helvetica Neue",Arial,sans-serif}
.card{border:1px solid #d4d4d4;border-radius:8px;background:#fff;padding:1.1rem 1.25rem;margin:1.4rem 0}
.card h2{font-size:1.25rem;font-weight:700;margin-bottom:.4rem}.pts{color:#92400e;font-weight:600}
table.mt{border-collapse:collapse;margin:.6rem 0;font-size:1rem}
table.mt th,table.mt td{border:2px solid #404040;padding:.4rem .9rem;text-align:center}
table.mt th{background:#e5e5e5}table.mt th.corner{background:#fde68a;font-size:.8rem}
table.mt.s{font-size:.9rem}table.mt tr.hl td,table.mt tr.hl th{background:#fef3c7}
.item{margin:1rem 0;padding-top:.8rem;border-top:1px dashed #d4d4d4}
.btn{border:1px solid #a3a3a3;background:#f5f5f5;border-radius:6px;padding:.35rem .9rem;font-size:.9rem;cursor:pointer;margin-top:.5rem}
.btn.dark{background:#262626;color:#fff;border-color:#262626}.btn.dark:hover{background:#404040}
.hid{display:none}.g{margin-top:.8rem;background:#fafafa;border:1px solid #e5e5e5;border-radius:8px;padding:.8rem 1rem}
.gt{font-weight:700;margin:.7rem 0 .2rem}.calc{background:#eff6ff;border-left:4px solid #3b82f6;padding:.4rem .7rem;border-radius:4px;margin:.3rem 0}
.box{border-left:4px solid #10b981;background:#ecfdf5;border-radius:4px;padding:.6rem .9rem;margin:.8rem 0;line-height:1.55}
.box.w{border-color:#f59e0b;background:#fffbeb}
</style>
</head>
<body class="bg-neutral-50 text-neutral-900">
<nav></nav>
<div class="ml-52"><div class="max-w-4xl mx-auto px-6 py-10">
<h1 class="text-2xl font-bold">Simulado estilo prova — matriz de confusão 3×3</h1>
<p class="text-neutral-600 mb-3">3 questões no molde da Q3 da AV1 Parte 1 (1,5 ponto cada; itens de 0,4 + 0,4 + 0,4 + 0,3) · resolva no papel, com as contas, e só então abra o gabarito de cada item</p>
<div class="box"><b>Como ler a tabela:</b> no canto <b>Real \\ Predito</b>, o que vem antes da barra nomeia as <b>linhas</b> (o que era de verdade) e o que vem depois nomeia as <b>colunas</b> (o que o modelo disse). Para uma classe: <b>VP</b> = diagonal · <b>FP</b> = resto da coluna · <b>FN</b> = resto da linha. Precisão = VP ÷ (VP + FP) · Recall = VP ÷ (VP + FN) · F1 = 2·P·R ÷ (P + R) · Acurácia = diagonal ÷ total · Precisão macro = média simples das precisões das classes.</div>
<div class="box w"><b>O padrão dos itens (como na prova):</b> (a) métricas de uma classe e comparação com as outras; (b) corrigir parte dos erros e ver qual métrica sobe mais; (c) corrigir os erros entre duas classes e comparar acurácia x precisão macro, <u>e dizer se vale para qualquer matriz</u>; (d) remover uma coluna: uma métrica vira 0/0. Escreva a conta de cada item: o professor penaliza resposta sem demonstração.</div>
__CARDS__
<hr class="my-8"><p class="text-sm text-neutral-500">As matrizes são exemplos novos (não são as das provas). Contas geradas por código com frações exatas; o contraexemplo do item (c) é achado por busca em código. Veja também <code>simulado-matriz-confusao</code> (métrica por métrica), <code>gabarito-av1-q3</code> e <code>ler-tabela-matriz-confusao</code>.</p>
</div></div>
<script>function gab(b){var g=b.nextElementSibling,a=g.classList.toggle('hid');b.textContent=a?'Mostrar o gabarito com as contas':'Esconder o gabarito'}</script>
<script type="application/json" id="chave">__CHAVE__</script>
</body>
</html>
'''
open(OUT, 'w', encoding='utf8').write(PAGE.replace('__CARDS__', ''.join(cards)).replace('__CHAVE__', json.dumps(chave)))
print('ok', len(cards), 'questoes'); print(json.dumps(chave))
