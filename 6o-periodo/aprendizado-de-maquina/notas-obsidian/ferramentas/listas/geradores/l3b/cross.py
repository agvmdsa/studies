import json, math
E = json.load(open("expected.json")); J = json.load(open("js.json"))
from fractions import Fraction as F
chk = []
def c(nome, js, py, tol=1e-6):
    ok = abs(float(js) - float(F(py) if isinstance(py, str) else py)) <= tol
    chk.append((ok, nome, js, py))
c("N", J["N"], E["spam_N"]); c("pos", J["pos"], E["spam_pos"]); c("teste Q16", J["h16"]["test"], E["q16_test"]); c("treino Q16", J["h16"]["train"], E["q16_train"])
for a, b in zip(J["accPoss"], E["q16_acc_possiveis"]): c("acc possível", a, b)
c("C(8,2)", J["nDiv"], E["q16_num_divisoes"])
chk.append((J["conflitos"][0][1] == E["spam_conflitos"][0][1], "conflito 2 e 7", J["conflitos"], E["spam_conflitos"]))
chk.append(([v for _, v in J["iguais"]] == [v for _, v in E["spam_duplicatas_iguais"]], "iguais 1 e 5", J["iguais"], E["spam_duplicatas_iguais"]))
q, e = J["q17"], E["q17"]
for k_js, k_py in [("test","test"),("train","train"),("estratTeste","estrat_teste"),("estratTreino","estrat_treino"),("accSempreNao","acc_sempre_nao"),("recallPasso","recall_passo")]: c("Q17 "+k_js, q[k_js], e[k_py])
c("Q17 esperado", q["esperado"], e["esperado_teste"]); c("Q17 dp", q["dp"], e["dp_teste"], 1e-4)
c("Q17 p0", q["p0"], e["p0"], 1e-9); c("Q17 p<=5", q["pLe5"], e["p_le5"], 6e-5); c("Q17 p>=15", q["pGe15"], e["p_ge15"], 6e-5); c("Q17 fora", q["pFora"], e["p_fora_8_12"], 6e-5)
# pequeno: 100 clientes, 5 Sim, teste 20 -> exato
from math import comb
c("Q17 p0 pequeno", q["p0pequeno"], F(comb(95, 20), comb(100, 20)), 1e-9)
c("Q18 val", J["q18"]["val"], E["q18"]["val"]); c("Q18 treino", J["q18"]["train"], E["q18"]["train"]); c("Q18 val k10", J["q18"]["val10"], E["q18"]["k10_val"])
for m in "ABC":
    c("Q19 "+m+" lo", J["q19"][m]["lo"], E["q19"][m]["lo"]); c("Q19 "+m+" hi", J["q19"][m]["hi"], E["q19"][m]["hi"])
for g, m in zip(J["gaps"], "ABC"): c("gap "+m, g, E["q19"][m]["gap"])
c("Q20 iter", J["q20"]["iter"], E["q20"]["iter"]); c("Q20 passo", J["q20"]["passo"], E["q20"]["passo_acc"]); c("Q20 vsK5", J["q20"]["vsK5"], E["q20"]["big_vs_k5"])
c("Q20 max LOO (6/8)", J["q20"]["maxLOO"], F(600, 8)); c("Q21 comum 6/7", J["q20"]["comum"], F(6, 7))
for b in ("2", "5"):
    for a, x in zip(J["q22"]["b"+b]["edges"], E["q22_bins"+b]["edges"]): c("bins"+b+" borda", a, x)
    chk.append((J["q22"]["b"+b]["cont"] == E["q22_bins"+b]["cont"], "bins"+b+" contagem", J["q22"]["b"+b]["cont"], E["q22_bins"+b]["cont"]))
t = E["q22_tree"]
c("Q22 m1", J["q22"]["m1"], t["m1"]); c("Q22 m2", J["q22"]["m2"], t["m2"]); c("Q22 SSE", J["q22"]["sse"], t["sse"]); c("Q22 MSE", J["q22"]["mse"], t["mse"]); c("Q22 RMSE", J["q22"]["rmse"], t["rmse"], 1e-4); c("Q22 MAE", J["q22"]["mae"], t["mae"])
c("Q23 D", J["q23"]["D"], E["q23"]["D"]); c("Q23 hoTrain", J["q23"]["hoTrain"], E["q23"]["ho_train"]); c("Q23 hoTest", J["q23"]["hoTest"], E["q23"]["ho_test"]); c("Q23 meses", J["q23"]["meses1"], E["q23"]["first_meses"], 0.05)
for f, tr in zip(J["q23"]["tss"], E["q23"]["trains"]): c("TSS treino", f["train"], tr); c("TSS teste", f["test"], E["q23"]["test"])
c("Q24 bPos", J["q24"]["bPos"], E["q24"]["b_pos"]); c("Q24 bPosFold", J["q24"]["bPosFold"], E["q24"]["b_pos_fold5"]); c("Q24 dFold", J["q24"]["dFold"], E["q24"]["d_fold"]); c("Q24 dPorClasse", J["q24"]["dPorClasse"], E["q24"]["d_por_classe"]); c("Q24 bTestPos", J["q24"]["bTestPos"], 200)
bad = [x for x in chk if not x[0]]
print(len(chk), "conferências;", len(bad), "divergências"); [print("  DIVERGE:", x[1:]) for x in bad]
