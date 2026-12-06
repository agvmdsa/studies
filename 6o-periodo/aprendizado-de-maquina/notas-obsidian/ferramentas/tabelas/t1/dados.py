# Numeros das duas paginas (fracoes exatas). Gera dados.json usado pelos HTMLs.
from fractions import Fraction as F
import json, math

def fr(x):
    if x is None: return None
    x = F(x); return {"n": x.numerator, "d": x.denominator, "dec": float(x)}

def metricas(M, classes):
    k = len(M); tot = sum(map(sum, M)); diag = sum(M[i][i] for i in range(k)); out = []
    for i in range(k):
        vp = M[i][i]; linha = sum(M[i]); col = sum(M[r][i] for r in range(k))
        fp = col - vp; fn = linha - vp; vn = tot - vp - fp - fn
        p = F(vp, col) if col else None; r = F(vp, linha) if linha else None
        f1 = (2*p*r/(p+r)) if (p is not None and r is not None and p+r) else None
        # leitura trocada (linhas lidas como Predito): precisao_errada = vp/linha, recall_errado = vp/col
        out.append(dict(classe=classes[i], vp=vp, fp=fp, fn=fn, vn=vn, linha=linha, coluna=col,
                        prec=fr(p), rec=fr(r), f1=fr(f1),
                        prec_trocada=fr(F(vp, linha) if linha else None), rec_trocada=fr(F(vp, col) if col else None)))
    return dict(total=tot, diag=diag, acc=fr(F(diag, tot)), classes=out)

VERS = [
 dict(id="pdf", nome="Versão do PDF (Av1.1)", cenario="monitoramento de uma bacia", classes=["Normal", "Atenção", "Alagamento"], M=[[11,5,0],[2,9,8],[0,5,11]]),
 dict(id="A", nome="Versão A", cenario="churn de clientes", classes=["Fiel", "Risco leve", "Risco alto"], M=[[16,2,0],[4,8,2],[0,4,9]]),
 dict(id="B", nome="Versão B", cenario="entregas de uma transportadora", classes=["No prazo", "Atraso leve", "Atraso grave"], M=[[13,3,0],[2,10,4],[0,3,13]]),
]
for v in VERS: v["met"] = metricas(v["M"], v["classes"])
L2Q7 = dict(classes=["P", "N"], M=[[5,45],[0,950]]); L2Q7["met"] = metricas(L2Q7["M"], L2Q7["classes"])

# Pagina 2: Q1 AV1 Parte 2
real = [100, 200, 50, 150]; X = [110, 180, 60, 150]; Y = [105, 195, 45, 175]
def tabela(prev):
    linhas = []
    for r, p in zip(real, prev):
        e = r - p
        linhas.append(dict(real=r, prev=p, erro=e, abs=abs(e), quad=e*e, pct=fr(F(abs(e), r)*100), pct_errado=fr(F(abs(e), p)*100)))
    n = len(real); sa = sum(l["abs"] for l in linhas); sq = sum(l["quad"] for l in linhas)
    mape = sum(F(l["abs"], l["real"]) for l in linhas) / n * 100
    mape_err = sum(F(l["abs"], l["prev"]) for l in linhas) / n * 100
    em = F(sum(l["erro"] for l in linhas), n)
    return dict(linhas=linhas, soma_abs=sa, soma_quad=sq, mae=fr(F(sa, n)), mse=fr(F(sq, n)), rmse=math.sqrt(F(sq, n)),
                mape=fr(mape), mape_dividindo_previsto=fr(mape_err), erro_medio_sem_modulo=fr(em),
                media_das_raizes=float(sum(math.sqrt(l["quad"]) for l in linhas)/n))
Q1P2 = dict(produtos=[1,2,3,4], real=real, X=tabela(X), Y=tabela(Y), prevX=X, prevY=Y)
Q2P2 = dict(modelos=[dict(nome="KNN (k = 5)", treino=650, teste=780), dict(nome="Árvore de decisão (sem limite de profundidade)", treino=0, teste=900), dict(nome="Random Forest (100 árvores)", treino=280, teste=600)])
for m in Q2P2["modelos"]:
    m["gap"] = m["teste"] - m["treino"]; m["razao"] = fr(F(m["teste"], m["treino"])) if m["treino"] else None
Q2P2["melhor_teste"] = min(Q2P2["modelos"], key=lambda m: m["teste"])["nome"]
Q2P2["menor_gap"] = min(Q2P2["modelos"], key=lambda m: m["gap"])["nome"]
json.dump(dict(VERS=VERS, L2Q7=L2Q7, Q1P2=Q1P2, Q2P2=Q2P2), open("/tmp/tabelas-work/t1/dados.json", "w"), ensure_ascii=False, indent=1)

for v in VERS:
    print(v["nome"], "acc", v["met"]["acc"]["n"], "/", v["met"]["acc"]["d"])
    for c in v["met"]["classes"]:
        print("  ", c["classe"], "VP", c["vp"], "FP", c["fp"], "FN", c["fn"], "VN", c["vn"], "linha", c["linha"], "col", c["coluna"],
              "P", f'{c["prec"]["n"]}/{c["prec"]["d"]}', "R", f'{c["rec"]["n"]}/{c["rec"]["d"]}')
print("L2Q7", [(c["classe"], c["vp"], c["fp"], c["fn"], c["vn"]) for c in L2Q7["met"]["classes"]], "acc", L2Q7["met"]["acc"]["dec"])
for k in ("X", "Y"):
    t = Q1P2[k]; print(k, "MAE", t["mae"]["dec"], "MSE", t["mse"]["dec"], "RMSE", round(t["rmse"], 4), "MAPE", round(t["mape"]["dec"], 4), "MAPE/previsto", round(t["mape_dividindo_previsto"]["dec"], 4), "erro medio sem modulo", t["erro_medio_sem_modulo"]["dec"], "media das raizes", t["media_das_raizes"])
print("Q2", [(m["nome"][:6], m["gap"], m["razao"] and m["razao"]["dec"]) for m in Q2P2["modelos"]], Q2P2["melhor_teste"], "| menor gap:", Q2P2["menor_gap"])
