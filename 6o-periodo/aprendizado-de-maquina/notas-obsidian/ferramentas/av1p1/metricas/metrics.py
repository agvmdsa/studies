from fractions import Fraction as F
import random

def fdec(x, nd=3):
    if x is None: return "indefinida"
    return f"{float(x):.{nd}f}".replace(".", ",")
def fstr(x):
    if x is None: return "0/0"
    return f"{x.numerator}/{x.denominator}" if x.denominator != 1 else f"{x.numerator}"

def tot(M): return sum(map(sum, M))
def diag(M): return sum(M[i][i] for i in range(len(M)))
def acc(M): return F(diag(M), tot(M))
def cls(M, i):
    k = len(M); n = tot(M)
    vp = M[i][i]
    fp = sum(M[r][i] for r in range(k)) - vp
    fn = sum(M[i]) - vp
    vn = n - vp - fp - fn
    P = F(vp, vp+fp) if vp+fp else None
    R = F(vp, vp+fn) if vp+fn else None
    S = F(vn, vn+fp) if vn+fp else None
    f1 = (2*P*R/(P+R)) if (P is not None and R is not None and P+R != 0) else None
    return dict(vp=vp, fp=fp, fn=fn, vn=vn, P=P, R=R, S=S, F1=f1, sup=sum(M[i]))
def allcls(M): return [cls(M, i) for i in range(len(M))]
def mean(vals):
    vals = list(vals)
    if any(v is None for v in vals): return None
    return sum(vals, F(0)) / len(vals)
def macro(M, key): return mean(c[key] for c in allcls(M))
def weighted(M, key):
    cs = allcls(M); n = tot(M)
    if any(c[key] is None for c in cs): return None
    return sum((c[key]*c["sup"] for c in cs), F(0)) / n
def micro_p(M):
    cs = allcls(M); vp = sum(c["vp"] for c in cs); fp = sum(c["fp"] for c in cs)
    return F(vp, vp+fp)
def micro_r(M):
    cs = allcls(M); vp = sum(c["vp"] for c in cs); fn = sum(c["fn"] for c in cs)
    return F(vp, vp+fn)

def build_matrix(real, pred, labels):
    idx = {l: i for i, l in enumerate(labels)}
    M = [[0]*len(labels) for _ in labels]
    for r, p in zip(real, pred): M[idx[r]][idx[p]] += 1
    return M

# Q3 versions: (name, labels, M, target t, other u)
Q3 = {
 "pdf": dict(nome="Prova do PDF (Av1.1): Normal, Atenção, Alagamento", labels=["Normal","Atenção","Alagamento"], M=[[11,5,0],[2,9,8],[0,5,11]], t=1, u=2),
 "A": dict(nome="Versão A (foto): Fiel, Risco leve, Risco alto", labels=["Fiel","Risco leve","Risco alto"], M=[[16,2,0],[4,8,2],[0,4,9]], t=1, u=2),
 "B": dict(nome="Versão B (foto): No prazo, Atraso leve, Atraso grave", labels=["No prazo","Atraso leve","Atraso grave"], M=[[13,3,0],[2,10,4],[0,3,13]], t=1, u=2),
}
def q3_b(M, t, u):
    x = M[t][u] // 2
    assert M[t][u] % 2 == 0
    N = [r[:] for r in M]; N[t][u] -= x; N[t][t] += x
    return N, x
def q3_c(M, t, u):
    N = [r[:] for r in M]
    N[t][t] += N[t][u]; N[t][u] = 0
    N[u][u] += N[u][t]; N[u][t] = 0
    return N
def q3_d(M, u):
    return [[v for j, v in enumerate(r) if j != u] for r in M]  # drops column u (rows keep)

if __name__ == "__main__":
    for k, v in Q3.items():
        M, t, u = v["M"], v["t"], v["u"]
        print(k, "acc", fdec(acc(M)), "P macro", fdec(macro(M, "P")))
        c = cls(M, t); print("  a)", {x: fdec(c[x]) for x in ("P","R","F1")})
        N, x = q3_b(M, t, u); c2 = cls(N, t); print("  b) x", x, fdec(c2["P"]), fdec(c2["R"]), "dP", float(c2["P"]-c["P"]), "dR", float(c2["R"]-c["R"]))
        C = q3_c(M, t, u); print("  c)", C, "acc", fdec(acc(M)), "->", fdec(acc(C)), "Pmacro", fdec(macro(M,"P")), "->", fdec(macro(C,"P")), "dAcc", float(acc(C)-acc(M)), "dPm", float(macro(C,"P")-macro(M,"P")))
        D = q3_d(M, u); cu = cls_d = None
        # class u after removing column u: VP=0 (cell removed), FP=0, FN=sum of remaining row
        row = D[u]; print("  d) linha", row, "recall 0/", sum(row), " precisao 0/0")
    # counterexample search: same structure, macro precision gain > accuracy gain
    random.seed(1); found = None
    for _ in range(200000):
        M = [[random.randint(0, 12) for _ in range(3)] for _ in range(3)]
        M[0][2] = M[2][0] = 0
        if min(sum(r) for r in M) == 0 or min(sum(M[r][c] for r in range(3)) for c in range(3)) == 0: continue
        if M[1][2] + M[2][1] == 0: continue
        C = q3_c(M, 1, 2)
        if macro(C, "P") - macro(M, "P") > acc(C) - acc(M):
            found = (M, C); 
            if tot(M) < 40 and sum(M[1][2:]) + M[2][1] > 0: break
    M, C = found
    print("counterexample", M, "->", C, "acc", fstr(acc(M)), fstr(acc(C)), fdec(acc(C)-acc(M)), "Pm", fdec(macro(M,"P")), fdec(macro(C,"P")), fdec(macro(C,"P")-macro(M,"P")))
