# Conferencia independente: recalcula as metricas de cada matriz por outra rotina e procura os valores no HTML.
import json, re
from fractions import Fraction as F
html = open('/tmp/listas-out/gabarito-lista2-b.html', encoding='utf8').read()
def fmt(x): return f'{float(x):.3f}'.replace('.', ',')
def check(nome, M, pos=0):
    k = len(M); n = sum(sum(r) for r in M)
    tp = M[pos][pos]
    fp = sum(M[r][pos] for r in range(k) if r != pos)
    fn = sum(M[pos][c] for c in range(k) if c != pos)
    tn = n - tp - fp - fn
    prec = F(tp, tp + fp) if tp + fp else None
    rec = F(tp, tp + fn) if tp + fn else None
    vals = {'prec': prec, 'rec': rec, 'acc': F(sum(M[i][i] for i in range(k)), n)}
    if prec and rec: vals['f1'] = F(2) * prec * rec / (prec + rec)
    miss = [f'{key}={fmt(v)}' for key, v in vals.items() if v is not None and fmt(v) not in html]
    print(f'{nome} classe {pos}: VP={tp} FP={fp} FN={fn} VN={tn}', {k2: fmt(v) if v is not None else '0/0' for k2, v in vals.items()}, 'AUSENTES NO HTML:' if miss else 'ok', miss or '')
for nome, M in [('Q6', [[50,0],[50,0]]), ('Q7', [[5,45],[0,950]]), ('Q8', [[20,80],[10,90]]), ('Q9A', [[90,10],[80,20]]), ('Q9B', [[60,40],[10,90]])]:
    check(nome, M, 0)
check('Q6', [[50,0],[50,0]], 1)
for nome, M in [('Q11', [[50,0,0],[20,5,5],[20,5,5]]), ('Q12', [[45,5,0],[30,10,10],[25,5,20]]), ('slide23', [[8,2,0],[2,9,1],[0,1,7]])]:
    for c in range(3): check(nome, M, c)
for nome, v in [('macro13', (F(95,100)+F(40,100)+F(35,100))/3), ('macro14', (F(95,100)+F(50,100)+F(40,100))/3),
                ('micro13', (F(95,100)*800+F(40,100)*100+F(35,100)*100)/1000), ('micro14', (F(95,100)*900+F(50,100)*50+F(40,100)*50)/1000)]:
    print(nome, fmt(v), 'ok' if fmt(v) in html else 'AUSENTE')
s = [(0.95,1),(0.85,1),(0.80,0),(0.70,1),(0.60,0),(0.55,0),(0.45,1),(0.40,0),(0.30,0),(0.20,0)]
for t in (0.40, 0.75):
    tp = sum(1 for a, y in s if a >= t and y); fp = sum(1 for a, y in s if a >= t and not y); fn = sum(1 for a, y in s if a < t and y)
    print('limiar', t, 'P', fmt(F(tp, tp+fp)), 'R', fmt(F(tp, tp+fn)), 'ok' if fmt(F(tp,tp+fp)) in html and fmt(F(tp,tp+fn)) in html else 'AUSENTE')
