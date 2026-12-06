"""Gera data.json com todos os números do gabarito da Lista 3 (Q1-Q15), em frações exatas."""
from fractions import Fraction as F
from math import log2
import json, itertools

def br(x, d=4):
    """decimal pt-BR, arredondado a d casas, sem zeros à direita."""
    x = float(x)
    s = f"{x:.{d}f}".rstrip('0').rstrip('.')
    if s in ('-0', ''): s = '0'
    return s.replace('-', '−').replace('.', ',')
def frs(fr):
    fr = F(fr); return str(fr.numerator) if fr.denominator == 1 else f"{fr.numerator}/{fr.denominator}"

def gini(counts):
    n = sum(counts); return 1 - sum(F(c, n) ** 2 for c in counts)
def ent(counts):
    n = sum(counts); return -sum((c / n) * log2(c / n) for c in counts if c)
def gini_expr(counts):
    n = sum(counts)
    if max(counts) == n: return f"1 − (({n}/{n})²) = 1 − 1 = 0  (nó puro)"
    parts = " + ".join(f"({c}/{n})²" for c in counts)
    sq = " + ".join(f"{c*c}/{n*n}" for c in counts)
    g = gini(counts)
    return f"1 − [{parts}] = 1 − ({sq}) = {frs(g)} = {br(g)}"
def ent_expr(counts):
    n = sum(counts)
    if max(counts) == n: return f"−({n}/{n})·log₂({n}/{n}) = −1·0 = 0  (nó puro)"
    terms = [f"({c}/{n})·log₂({c}/{n})" for c in counts if c]
    vals = [-(c / n) * log2(c / n) for c in counts if c]
    z = "" if all(counts) else "  (classe com 0 exemplos entra como 0, porque 0·log₂0 = 0)"
    return "−" + " − ".join(terms) + " = " + " + ".join(br(v) for v in vals) + f" = {br(ent(counts))}" + z

def analyse(rows, attrs, classes):
    """rows: lista de tuplas (atributos..., alvo). Para cada atributo: contagem atributo × classe."""
    tc = [sum(1 for r in rows if r[-1] == c) for c in classes]
    out = {"n": len(rows), "counts": tc, "G": br(gini(tc)), "Gf": frs(gini(tc)), "H": br(ent(tc)),
           "Gexpr": gini_expr(tc), "Hexpr": ent_expr(tc), "attrs": {}}
    for i, a in enumerate(attrs):
        vals = list(dict.fromkeys(r[i] for r in rows))
        groups = []
        wg = F(0); wh = 0.0
        for v in vals:
            cs = [sum(1 for r in rows if r[i] == v and r[-1] == c) for c in classes]
            nv = sum(cs)
            groups.append({"v": v, "n": nv, "counts": cs, "G": br(gini(cs)), "Gf": frs(gini(cs)), "H": br(ent(cs)),
                           "Gexpr": gini_expr(cs), "Hexpr": ent_expr(cs), "rows": [k + 1 for k, r in enumerate(rows) if r[i] == v]})
            wg += F(nv, len(rows)) * gini(cs); wh += nv / len(rows) * ent(cs)
        wgexpr = " + ".join(f"({g['n']}/{len(rows)})·{g['G']}" for g in groups) + f" = {br(wg)}"
        whexpr = " + ".join(f"({g['n']}/{len(rows)})·{g['H']}" for g in groups) + f" = {br(wh)}"
        out["attrs"][a] = {"groups": groups, "wG": br(wg), "wGf": frs(wg), "wH": br(wh), "wGexpr": wgexpr, "wHexpr": whexpr,
                           "red": br(gini(tc) - wg), "redf": frs(gini(tc) - wg), "gain": br(ent(tc) - wh),
                           "_wg": float(wg), "_wh": wh}
    return out

D = {}
# ---------- Q1 spam ----------
Q1 = [("Contém","Sim","Novo","1"),("Não contém","Não","Novo","1"),("Não contém","Sim","Antigo","0"),("Contém","Não","Novo","0"),
      ("Contém","Sim","Novo","1"),("Contém","Sim","Antigo","1"),("Não contém","Não","Novo","0"),("Não contém","Não","Antigo","0")]
D["q1"] = analyse(Q1, ["Palavra-chave","Links externos","Domínio"], ["1","0"]); D["q1"]["rows"] = Q1
# ---------- Q2 ----------
D["q2"] = {k: {"counts": c, "G": br(gini(c)), "Gexpr": gini_expr(c), "H": br(ent(c)), "Hexpr": ent_expr(c)} for k, c in [("a", [7,3]), ("b", [5,5])]}
# ---------- Q3 ----------
def q3tree(renda, hist):
    if renda > 5000: return ("Aprovar", f"Renda {renda} > 5000? Sim → Aprovar")
    if hist == "Bom": return ("Aprovar", f"Renda {renda} > 5000? Não → Histórico bom? Sim → Aprovar")
    return ("Negar", f"Renda {renda} > 5000? Não → Histórico bom? Não → Negar")
Q3 = [("A",6000,"Ruim"),("B",4000,"Bom"),("C",2000,"Ruim"),("D",8000,"Bom")]
D["q3"] = [{"c": c, "renda": r, "hist": h, "res": q3tree(r, h)[0], "path": q3tree(r, h)[1]} for c, r, h in Q3]
# ---------- Q4 ----------
D["q4"] = [{"m": m, "d": d, "tr": tr, "te": te, "gap": tr - te} for m, d, tr, te in [("A",2,72,70),("B",5,91,84),("C",15,100,68)]]
# ---------- Q5 ----------
xs = [1,2,3,6,7,8]; ys = [30,35,40,70,75,80]
L = [y for x, y in zip(xs, ys) if x <= 3]; R = [y for x, y in zip(xs, ys) if x > 3]
mL, mR, mT = F(sum(L), len(L)), F(sum(R), len(R)), F(sum(ys), len(ys))
sse = lambda g, m: sum((F(y) - m) ** 2 for y in g)
D["q5"] = {"L": L, "R": R, "mL": br(mL), "mR": br(mR), "mT": br(mT),
           "sseL": br(sse(L, mL)), "sseR": br(sse(R, mR)), "sse": br(sse(L, mL) + sse(R, mR)), "sseT": br(sse(ys, mT)),
           "mse": br((sse(L, mL) + sse(R, mR)) / 6), "mseT": br(sse(ys, mT) / 6),
           "devL": [br(F(y) - mL) for y in L], "devR": [br(F(y) - mR) for y in R], "devT": [br(F(y) - mT) for y in ys]}
# ---------- Q7 ----------
D["q7"] = {"log": br(log2(10**6), 2), "pot": 2**20}
# ---------- Q9 / Q15 ----------
def q9(x1, x2):
    if x1 <= 30: return ("A" if x2 <= 2000 else "B", f"x1 = {x1} ≤ 30? Sim → x2 = {x2} ≤ 2000? " + ("Sim → Classe A" if x2 <= 2000 else "Não → Classe B"))
    return ("B" if x2 <= 5000 else "C", f"x1 = {x1} ≤ 30? Não → x2 = {x2} ≤ 5000? " + ("Sim → Classe B" if x2 <= 5000 else "Não → Classe C"))
D["q9"] = [{"p": p, "x1": a, "x2": b, "res": q9(a, b)[0], "path": q9(a, b)[1]} for p, a, b in [("P1",25,1500),("P2",28,4000),("P3",35,3000),("P4",40,7000)]]
def q15(x1, x2):
    if x1 <= 40: return ("A" if x2 <= 3 else "B", f"x1 = {x1} ≤ 40? Sim → x2 = {x2} ≤ 3? " + ("Sim → Classe A" if x2 <= 3 else "Não → Classe B"))
    return ("C", f"x1 = {x1} ≤ 40? Não → Classe C")
D["q15"] = [{"x1": a, "x2": b, "res": q15(a, b)[0], "path": q15(a, b)[1]} for a, b in [(50,2),(30,10)]]
# ---------- Q10 parque ----------
Q10 = [("Ensolarado","Alta","Fraco","Não"),("Ensolarado","Alta","Forte","Não"),("Nublado","Alta","Fraco","Sim"),("Chuvoso","Média","Fraco","Sim"),
       ("Chuvoso","Baixa","Fraco","Sim"),("Chuvoso","Baixa","Forte","Não"),("Nublado","Baixa","Forte","Sim"),("Ensolarado","Média","Fraco","Não"),
       ("Ensolarado","Baixa","Fraco","Sim"),("Chuvoso","Média","Forte","Não")]
A10 = ["Clima","Temperatura","Vento"]
D["q10"] = analyse(Q10, A10, ["Sim","Não"]); D["q10"]["rows"] = Q10
ens = [r for r in Q10 if r[0] == "Ensolarado"]
D["q10"]["ens"] = analyse(ens, A10, ["Sim","Não"])
chu = [r for r in Q10 if r[0] == "Chuvoso"]
D["q10"]["chu"] = analyse(chu, A10, ["Sim","Não"])
# ---------- Q11 esporte ----------
Q11 = [("Ensolarado","Alta","Fraco","Não"),("Ensolarado","Alta","Forte","Não"),("Nublado","Alta","Fraco","Sim"),("Chuvoso","Baixa","Fraco","Sim"),("Chuvoso","Alta","Forte","Não")]
A11 = ["Tempo","Umidade","Vento"]
D["q11"] = analyse(Q11, A11, ["Sim","Não"]); D["q11"]["rows"] = Q11
D["q11"]["chu"] = analyse([r for r in Q11 if r[0] == "Chuvoso"], A11, ["Sim","Não"])
# divisão binária de Tempo: todas as 3 partições {um valor} x {resto}; e a do sklearn com códigos alfabéticos (Chuvoso=0, Ensolarado=1, Nublado=2)
def bin_split(rows, i, left):
    l = [r for r in rows if r[i] in left]; rr = [r for r in rows if r[i] not in left]
    cl = [sum(1 for r in l if r[-1] == c) for c in ["Sim","Não"]]; cr = [sum(1 for r in rr if r[-1] == c) for c in ["Sim","Não"]]
    w = F(len(l), len(rows)) * gini(cl) + F(len(rr), len(rows)) * gini(cr)
    return {"left": sorted(left), "cl": cl, "cr": cr, "Gl": br(gini(cl)), "Gr": br(gini(cr)), "w": br(w), "wf": frs(w),
            "expr": f"({len(l)}/5)·{br(gini(cl))} + ({len(rr)}/5)·{br(gini(cr))} = {br(w)}", "_w": float(w)}
D["q11"]["bin"] = [bin_split(Q11, 0, {v}) for v in ["Ensolarado","Nublado","Chuvoso"]]
D["q11"]["sk"] = [bin_split(Q11, 0, {"Chuvoso"}), bin_split(Q11, 0, {"Chuvoso","Ensolarado"})]  # Tempo ≤ 0,5 e Tempo ≤ 1,5
# importância (complemento): redução ponderada de cada nó, árvore múltipla Tempo -> (Chuvoso) Umidade
g0 = gini([2,3]); imp_t = F(5,5) * (g0 - F(D["q11"]["attrs"]["Tempo"]["wGf"]))
imp_u = F(2,5) * (gini([1,1]) - 0)
D["q11"]["imp"] = {"t": br(imp_t), "u": br(imp_u), "tot": br(imp_t + imp_u), "tn": br(imp_t / (imp_t + imp_u), 3), "un": br(imp_u / (imp_t + imp_u), 3),
                   "tf": frs(imp_t), "uf": frs(imp_u)}
# ---------- Q13 Iris ----------
tab = [(0.0, 50), (0.168, 54), (0.043, 46)]
w_tab = sum(F(str(g)) * n for g, n in tab) / 150
w_ex = (F(50,150) * gini([50,0,0]) + F(54,150) * gini([0,49,5]) + F(46,150) * gini([0,1,45]))
D["q13"] = {"w": br(w_tab), "wf": frs(w_tab), "expr": "(50/150)·0 + (54/150)·0,168 + (46/150)·0,043 = 0 + " + br(F(54,150)*F('0.168')) + " + " + br(F(46,150)*F('0.043')) + f" = {br(w_tab)}",
            "num": br(54*F('0.168') + 46*F('0.043')), "red": br(F('0.667') - w_tab), "rel": br((F('0.667') - w_tab) / F('0.667') * 100, 1),
            "wex": br(w_ex), "g168": br(gini([0,49,5])), "g043": br(gini([0,1,45])), "g667": br(gini([50,50,50])), "g05": br(gini([0,50,50]))}
# ---------- Q14 ----------
D["q14"] = [{"p": br(p, 1), "q": br(1 - p, 1), "expr": f"1 − ({br(p,1)}² + {br(1-p,1)}²) = 1 − ({br(p*p)} + {br((1-p)**2)})", "G": br(gini([p * 10, (1 - p) * 10]))}
            for p in [F(1,10), F(3,10), F(5,10), F(7,10), F(9,10)]]
D["q14_032"] = {"p": "0,8", "expr": "1 − (0,8² + 0,2²) = 1 − (0,64 + 0,04) = 0,32"}
assert gini([8, 2]) == F(32, 100)
json.dump(D, open('/tmp/listas-work/l3a/data.json', 'w'), ensure_ascii=False, indent=1)
# resumo para conferir
for a, v in D["q1"]["attrs"].items(): print("Q1", a, "wG", v["wG"], "wH", v["wH"], "red", v["red"], "gain", v["gain"])
print("Q1 total", D["q1"]["G"], D["q1"]["H"])
print("Q2", D["q2"])
for a, v in D["q10"]["attrs"].items(): print("Q10", a, "wG", v["wG"], "wH", v["wH"], "red", v["red"], "gain", v["gain"])
for a, v in D["q10"]["ens"]["attrs"].items(): print("Q10 ens", a, v["wG"], v["wH"])
for a, v in D["q11"]["attrs"].items(): print("Q11", a, "wG", v["wG"], "wH", v["wH"], "red", v["red"])
print("Q11 bin", [(b["left"], b["w"]) for b in D["q11"]["bin"]], "sk", [(b["left"], b["w"]) for b in D["q11"]["sk"]])
for a, v in D["q11"]["chu"]["attrs"].items(): print("Q11 chu", a, v["wG"])
print("Q11 imp", D["q11"]["imp"]); print("Q13", D["q13"]); print("Q5", {k: D["q5"][k] for k in ["mL","mR","mT","sse","sseT","mse"]}); print("Q14", [x["G"] for x in D["q14"]]); print("Q7", D["q7"])
