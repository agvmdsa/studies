# Referência independente (frações exatas) para o gabarito da Lista 3, Q16–Q24.
from fractions import Fraction as F
from math import comb, ceil, floor, sqrt
import json
out = {}
# --- Q16 / Q20: dataset de spam da Q1 (8 exemplos)
spam = [("Contém","Sim","Novo",1),("Não contém","Não","Novo",1),("Não contém","Sim","Antigo",0),("Contém","Não","Novo",0),
        ("Contém","Sim","Novo",1),("Contém","Sim","Antigo",1),("Não contém","Não","Novo",0),("Não contém","Não","Antigo",0)]
N = len(spam); out["spam_N"] = N; out["spam_pos"] = sum(r[3] for r in spam)
t16 = ceil(F(N) * F(1, 5)); out["q16_test"] = t16; out["q16_train"] = N - t16      # sklearn arredonda o teste para cima
out["q16_acc_possiveis"] = [float(F(100 * a, t16)) for a in range(t16 + 1)]
out["q16_num_divisoes"] = comb(N, t16)
# combinações de atributos repetidas com rótulos diferentes (nem o treino chega a 100%)
from collections import defaultdict
g = defaultdict(list)
for i, r in enumerate(spam): g[r[:3]].append((i + 1, r[3]))
out["spam_conflitos"] = [[" / ".join(k), v] for k, v in g.items() if len({x[1] for x in v}) > 1]
out["spam_duplicatas_iguais"] = [[" / ".join(k), v] for k, v in g.items() if len(v) > 1 and len({x[1] for x in v}) == 1]
out["spam_max_acc_treino_todos"] = float(F(N - 1, N) * 100)                     # 1 dos 2 em conflito sempre erra
# --- Q17: 1000 clientes, 5% Sim, teste 20%
N17, K17 = 1000, 50; n17 = int(F(N17) * F(1, 5))
out["q17"] = dict(N=N17, K=K17, test=n17, train=N17 - n17)
E = F(n17 * K17, N17); out["q17"]["esperado_teste"] = str(E); out["q17"]["estrat_teste"] = int(F(K17) * F(n17, N17)); out["q17"]["estrat_treino"] = K17 - int(F(K17) * F(n17, N17))
den = comb(N17, n17)
pmf = [F(comb(K17, k) * comb(N17 - K17, n17 - k), den) for k in range(K17 + 1)]
assert sum(pmf) == 1
var = F(n17 * K17 * (N17 - K17) * (N17 - n17), N17 * N17 * (N17 - 1))
out["q17"]["dp_teste"] = round(sqrt(var), 4)
out["q17"]["p0"] = float(pmf[0])
out["q17"]["p_le5"] = round(float(sum(pmf[:6])), 4)
out["q17"]["p_ge15"] = round(float(sum(pmf[15:])), 4)
out["q17"]["p_fora_8_12"] = round(float(1 - sum(pmf[8:13])), 4)
out["q17"]["acc_sempre_nao"] = float(F(N17 - K17, N17) * 100)
out["q17"]["recall_passo"] = float(F(100, out["q17"]["estrat_teste"]))
# --- Q18: k-fold k=5, 200 exemplos
out["q18"] = dict(N=200, k=5, val=200 // 5, train=200 - 200 // 5, k10_val=200 // 10, modelos=5)
# --- Q19: médias e desvios
mods = {"A": (70, 1, 2, 72, 70), "B": (84, 3, 5, 91, 84), "C": (68, 9, 15, 100, 68)}
out["q19"] = {m: dict(media=v[0], dp=v[1], lo=v[0] - v[1], hi=v[0] + v[1], depth=v[2], ho_treino=v[3], ho_teste=v[4], gap=v[3] - v[4]) for m, v in mods.items()}
out["q19_slide"] = dict(a=(90 - 10, 90 + 10), b=(85 - 2, 85 + 2))
# --- Q20: LOO com 8
out["q20"] = dict(iter=N, train=N - 1, test=1, passo_acc=float(F(100, N)), big=100000, big_vs_k5=F(100000, 5).numerator)
# --- Q22: salários da Q5
sal = [30, 35, 40, 70, 75, 80]; exp_ = [1, 2, 3, 6, 7, 8]
def pdcut(vals, b):
    lo, hi = min(vals), max(vals); w = F(hi - lo, b)
    edges = [F(lo) + i * w for i in range(b + 1)]; edges[0] = F(lo) - F(hi - lo, 1000)   # pandas estende 0,1% à esquerda
    idx = []
    for v in vals:
        for i in range(b):
            if edges[i] < v <= edges[i + 1]: idx.append(i); break
    return [float(e) for e in edges], idx
for b in (2, 5):
    e, idx = pdcut(sal, b); cnt = [idx.count(i) for i in range(b)]
    out[f"q22_bins{b}"] = dict(edges=e, idx=idx, cont=cnt)
g1 = [s for x, s in zip(exp_, sal) if x <= 3]; g2 = [s for x, s in zip(exp_, sal) if x > 3]
m1, m2 = F(sum(g1), len(g1)), F(sum(g2), len(g2)); pred = [m1 if x <= 3 else m2 for x in exp_]
err = [F(s) - p for s, p in zip(sal, pred)]
sse = sum(e * e for e in err); mse = sse / len(sal); mae = sum(abs(e) for e in err) / len(sal)
out["q22_tree"] = dict(m1=str(m1), m2=str(m2), erros=[str(e) for e in err], sse=str(sse), mse=str(mse), rmse=round(sqrt(mse), 4), mae=str(mae), mae_f=round(float(mae), 4))
# --- Q23: 3 anos diários (sem bissexto) e TimeSeriesSplit(5)
D = 3 * 365; s = 5; t = D // (s + 1); first = D - s * t
out["q23"] = dict(D=D, test=t, trains=[first + i * t for i in range(s)], ho_train=D - ceil(F(D) * F(1, 5)), ho_test=ceil(F(D) * F(1, 5)), first_meses=round(first / (365 / 12), 1))
# --- Q24
out["q24"] = dict(b_pos=int(F(50000) * F(2, 100)), b_pos_fold5=int(F(50000) * F(2, 100)) // 5, d_fold=150 // 5, d_por_classe=150 // 5 // 3, c_dias=10000)
json.dump(out, open("/tmp/listas-work/l3b/expected.json", "w"), ensure_ascii=False, indent=1, default=str)
print(json.dumps(out, ensure_ascii=False, default=str)[:3000])
