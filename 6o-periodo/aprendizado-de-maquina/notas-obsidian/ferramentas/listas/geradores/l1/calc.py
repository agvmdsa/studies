"""Lista 1 (KNN): todos os numeros do gabarito, em fracoes exatas. Gera data.json para a pagina."""
from fractions import Fraction as F
from decimal import Decimal, getcontext
import json, math
getcontext().prec = 40

def sqrtD(fr):  # raiz de uma fracao, em Decimal
    fr = F(fr); return (Decimal(fr.numerator) / Decimal(fr.denominator)).sqrt()
def br(x, d=4):  # pt-BR com d casas (Decimal ou Fraction)
    if isinstance(x, F): x = Decimal(x.numerator) / Decimal(x.denominator)
    q = Decimal(1).scaleb(-d); s = str(Decimal(x).quantize(q))
    if d > 0: s = s.rstrip('0').rstrip('.') if False else s
    return s.replace('-', '−').replace('.', ',')
def brf(fr, d=4):
    return br(F(fr), d)

out = {}
# ---------------- Q1 ----------------
TR = [("P1", 25, 2000, "A"), ("P2", 30, 2500, "A"), ("P3", 45, 4000, "B"), ("P4", 50, 4500, "B"), ("P5", 35, 3000, "A")]
P6 = (40, 3500)
rows = []
for n, a, r, c in TR:
    da, dr = a - P6[0], r - P6[1]
    s = da * da + dr * dr
    d = sqrtD(s)
    rows.append(dict(p=n, idade=a, renda=r, cls=c, da=da, dr=dr, da2=da * da, dr2=dr * dr, soma=s,
                     d=float(d), d_br=br(d, 4), share_renda=brf(F(dr * dr, s) * 100, 2)))
order = sorted(range(5), key=lambda i: (rows[i]['soma'], i))
out['q1'] = dict(train=[list(t) for t in TR], p6=list(P6), rows=rows, order=[rows[i]['p'] for i in order])
# votacoes
def votes(idx): 
    a = sum(1 for i in idx if rows[i]['cls'] == 'A'); return a, len(idx) - a
out['q1']['k5'] = votes(range(5))
# ---------------- Q2 ----------------
# min-max com as faixas do enunciado (idade 20-60, renda 1000-10000)
mm = []
for n, a, r, c in TR:
    na, nr = F(a - 20, 40), F(r - 1000, 9000)
    da, dr = na - F(P6[0] - 20, 40), nr - F(P6[1] - 1000, 9000)
    s = da * da + dr * dr
    mm.append(dict(p=n, na=brf(na, 4), nr=brf(nr, 4), da=str(da), dr=str(dr), da_br=brf(da, 4), dr_br=brf(dr, 4),
                   soma=str(s), soma_br=brf(s, 6), d=float(sqrtD(s)), d_br=br(sqrtD(s), 4), share_idade=brf(F(da * da, s) * 100, 1)))
out['q2'] = dict(mm=mm, p6_mm=[brf(F(P6[0] - 20, 40), 4), brf(F(P6[1] - 1000, 9000), 4)], p6_mm_frac=[str(F(P6[0] - 20, 40)), str(F(P6[1] - 1000, 9000))])
# z-score com media e desvio POPULACIONAL do treino (StandardScaler)
ages = [t[1] for t in TR]; rends = [t[2] for t in TR]
mu_a, mu_r = F(sum(ages), 5), F(sum(rends), 5)
var_a = sum((F(x) - mu_a) ** 2 for x in ages) / 5; var_r = sum((F(x) - mu_r) ** 2 for x in rends) / 5
sa, sr = sqrtD(var_a), sqrtD(var_r)
zs = []
for n, a, r, c in TR:
    za = (Decimal(a) - Decimal(mu_a.numerator) / mu_a.denominator) / sa
    zr = (Decimal(r) - Decimal(mu_r.numerator) / mu_r.denominator) / sr
    z6a = (Decimal(P6[0]) - Decimal(mu_a.numerator) / mu_a.denominator) / sa
    z6r = (Decimal(P6[1]) - Decimal(mu_r.numerator) / mu_r.denominator) / sr
    d = ((za - z6a) ** 2 + (zr - z6r) ** 2).sqrt()
    zs.append(dict(p=n, za=br(za, 4), zr=br(zr, 4), d=float(d), d_br=br(d, 4)))
out['q2']['z'] = dict(mu_a=str(mu_a), mu_r=str(mu_r), var_a=str(var_a), var_r=str(var_r), sa=br(sa, 4), sr=br(sr, 4),
                      p6=[br((Decimal(40) - 37) / sa, 4), br((Decimal(3500) - 3200) / sr, 4)], rows=zs)
# renda = 100*idade - 500 no treino e em P6?
out['q2']['linear'] = all(r == 100 * a - 500 for _, a, r, _ in TR) and P6[1] == 100 * P6[0] - 500
out['q2']['share_renda_bruto'] = [x['share_renda'] for x in rows]
# ---------------- Q3 ----------------
Q3 = [(1, 100, 65), (3, 92, 85), (10, 80, 78)]
out['q3'] = [dict(k=k, tr=tr, te=te, gap=tr - te) for k, tr, te in Q3]
# ---------------- Q4 ----------------
Q4 = [(50, 200), (60, 220), (70, 250), (80, 300), (90, 320)]; X = 75
q4 = [dict(area=a, preco=p, d=abs(X - a)) for a, p in Q4]
def mean(ps): return F(sum(ps), len(ps))
def wmean(sel): 
    num = sum(F(p, d) for d, p in sel); den = sum(F(1, d) for d, _ in sel); return num / den, num, den
cases = {}
for nome, idx in [("com60", [2, 3, 1]), ("com90", [2, 3, 4]), ("k2", [2, 3]), ("k4", [2, 3, 1, 4])]:
    sel = [(q4[i]['d'], q4[i]['preco']) for i in idx]
    m = mean([p for _, p in sel]); w, num, den = wmean(sel)
    cases[nome] = dict(idx=idx, precos=[p for _, p in sel], dists=[d for d, _ in sel], soma=sum(p for _, p in sel),
                       media=str(m), media_br=brf(m, 2), wmedia=str(w), wmedia_br=brf(w, 2), wnum=str(num), wden=str(den))
out['q4'] = dict(x=X, rows=q4, cases=cases)
# arvore de regressao com 1 divisao (complemento): melhor limiar por SSE
best = []
for t in [55, 65, 75, 85]:
    L = [p for a, p in Q4 if a <= t]; R = [p for a, p in Q4 if a > t]
    sse = sum((F(p) - mean(L)) ** 2 for p in L) + sum((F(p) - mean(R)) ** 2 for p in R)
    best.append(dict(t=t, esq=L, dir=R, mesq=brf(mean(L), 2), mdir=brf(mean(R), 2), sse=str(sse), sse_br=brf(sse, 2)))
bt = min(best, key=lambda b: F(b['sse']))
out['q4']['tree'] = dict(cands=best, best=bt['t'], pred75=bt['mesq'] if 75 <= bt['t'] else bt['mdir'])
# ---------------- Q5 ----------------
A, B = (2, 3), (5, 7)
out['q5'] = dict(dx=B[0] - A[0], dy=B[1] - A[1], eu2=(B[0] - A[0]) ** 2 + (B[1] - A[1]) ** 2,
                 eu=float(math.isqrt((B[0] - A[0]) ** 2 + (B[1] - A[1]) ** 2)), man=abs(B[0] - A[0]) + abs(B[1] - A[1]),
                 cheb=max(abs(B[0] - A[0]), abs(B[1] - A[1])))
assert math.isqrt(out['q5']['eu2']) ** 2 == out['q5']['eu2']
# Q5 e) exemplo em que as duas metricas escolhem vizinhos diferentes (complemento)
X0, C1, C2 = (0, 0), (3, 3), (5, 0)
def eu2(a, b): return (a[0]-b[0])**2 + (a[1]-b[1])**2
def man(a, b): return abs(a[0]-b[0]) + abs(a[1]-b[1])
out['q5']['ex'] = dict(c1=list(C1), c2=list(C2), eu2_c1=eu2(X0, C1), eu2_c2=eu2(X0, C2), eu_c1=br(sqrtD(eu2(X0, C1)), 3), eu_c2=br(sqrtD(eu2(X0, C2)), 3), man_c1=man(X0, C1), man_c2=man(X0, C2))
assert eu2(X0, C1) < eu2(X0, C2) and man(X0, C1) > man(X0, C2)
# ---------------- Q10 (complemento): lado do hipercubo que captura 10% do volume ----------------
out['q10'] = [dict(dim=d, lado=br(Decimal('0.1') ** (Decimal(1) / Decimal(d)), 3), diag=br(Decimal(d).sqrt(), 2)) for d in [1, 2, 3, 10, 100]]
json.dump(out, open('/tmp/listas-work/l1/data.json', 'w'), ensure_ascii=False, indent=1)
# resumo
print('Q1 ordem', out['q1']['order'], [(r['p'], r['soma'], r['d_br'], r['share_renda']) for r in rows])
print('Q2 mm', [(m['p'], m['soma'], m['d_br'], m['share_idade']) for m in mm])
print('Q2 z', out['q2']['z']['mu_a'], out['q2']['z']['mu_r'], out['q2']['z']['var_a'], out['q2']['z']['var_r'], out['q2']['z']['sa'], out['q2']['z']['sr'], out['q2']['z']['p6'], [(z['p'], z['za'], z['zr'], z['d_br']) for z in zs], 'linear', out['q2']['linear'])
print('Q3', out['q3'])
print('Q4', [(r['area'], r['d']) for r in q4], {k: (v['media_br'], v['wmedia_br'], v['wnum'], v['wden']) for k, v in cases.items()})
print('Q4 tree', [(b['t'], b['mesq'], b['mdir'], b['sse_br']) for b in best], 'best', bt['t'], out['q4']['tree']['pred75'])
print('Q5', out['q5']); print('Q10', out['q10'])
