"""Verificacao independente (ponto flutuante, sem reaproveitar calc.py) dos numeros de data.json."""
import json, math
D = json.load(open('/tmp/listas-work/l1/data.json'))
def num(s): return float(s.replace('−', '-').replace(',', '.'))
errs = []
def chk(nome, a, b, tol=1e-3):
    if abs(a - b) > tol: errs.append(f'{nome}: {a} != {b}')
tr = [(25, 2000, 'A'), (30, 2500, 'A'), (45, 4000, 'B'), (50, 4500, 'B'), (35, 3000, 'A')]
for r, (a, b, c) in zip(D['q1']['rows'], tr):
    chk('q1 d ' + r['p'], math.hypot(a - 40, b - 3500), num(r['d_br']), 1e-4)
    chk('q1 share ' + r['p'], 100 * (b - 3500) ** 2 / ((a - 40) ** 2 + (b - 3500) ** 2), num(r['share_renda']), 0.01)
for r, (a, b, c) in zip(D['q2']['mm'], tr):
    chk('mm ' + r['p'], math.hypot((a - 40) / 40, (b - 3500) / 9000), num(r['d_br']), 1e-4)
mu_a = sum(t[0] for t in tr) / 5; mu_r = sum(t[1] for t in tr) / 5
sa = math.sqrt(sum((t[0] - mu_a) ** 2 for t in tr) / 5); sr = math.sqrt(sum((t[1] - mu_r) ** 2 for t in tr) / 5)
chk('sa', sa, num(D['q2']['z']['sa']), 1e-4); chk('sr', sr, num(D['q2']['z']['sr']), 1e-3)
for r, (a, b, c) in zip(D['q2']['z']['rows'], tr):
    chk('z ' + r['p'], math.hypot((a - 40) / sa, (b - 3500) / sr), num(r['d_br']), 1e-4)
chk('gap', [100 - 65, 92 - 85, 80 - 78] == [x['gap'] for x in D['q3']], True, 0)
pr = {50: 200, 60: 220, 70: 250, 80: 300, 90: 320}
for nome, areas in [('com60', [70, 80, 60]), ('com90', [70, 80, 90]), ('k2', [70, 80]), ('k4', [70, 80, 60, 90])]:
    c = D['q4']['cases'][nome]
    chk('mean ' + nome, sum(pr[a] for a in areas) / len(areas), num(c['media_br']), 0.006)
    w = [1 / abs(75 - a) for a in areas]
    chk('wmean ' + nome, sum(wi * pr[a] for wi, a in zip(w, areas)) / sum(w), num(c['wmedia_br']), 0.006)
for b in D['q4']['tree']['cands']:
    L = [p for a, p in pr.items() if a <= b['t']]; R = [p for a, p in pr.items() if a > b['t']]
    sse = sum((p - sum(L) / len(L)) ** 2 for p in L) + sum((p - sum(R) / len(R)) ** 2 for p in R)
    chk('tree ' + str(b['t']), sse, num(b['sse_br']), 0.006)
chk('eu', math.dist((2, 3), (5, 7)), D['q5']['eu'], 1e-9); chk('man', 3 + 4, D['q5']['man'], 0)
for r in D['q10']: chk('lado ' + str(r['dim']), 0.1 ** (1 / r['dim']), num(r['lado']), 6e-4); chk('diag', math.sqrt(r['dim']), num(r['diag']), 6e-3)
print('verify:', 'OK' if not errs else errs)
