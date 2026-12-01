from lib import *
from fractions import Fraction as F
from math import sqrt
from collections import Counter, OrderedDict

def media(v): return sum(v) / len(v)
def var_am(v):
    m = media(v); return sum((x - m) ** 2 for x in v) / (len(v) - 1)
def amp(v): return max(v) - min(v)
def counts(rows): return Counter(r[-1] for r in rows)
def gini(rows):
    n = len(rows); return 1 - sum(F(v, n) ** 2 for v in counts(rows).values())
def split(rows, i):
    d = OrderedDict()
    for r in rows: d.setdefault(r[i], []).append(r)
    return d
def wg(groups):
    n = sum(len(g) for g in groups); return sum(F(len(g), n) * gini(g) for g in groups)
def cls_str(rows): c = counts(rows); return f"{c.get('Sim',0)} Sim, {c.get('Não',0)} Não"
def gini_expl(rows, nome):
    n = len(rows); c = counts(rows)
    t = " + ".join(f"({c[k]}/{n})²" for k in ("Sim", "Não") if c.get(k, 0))
    s = " + ".join(fr(F(c[k], n) ** 2) for k in ("Sim", "Não") if c.get(k, 0))
    return f"<p><b>{nome}</b>: n = {n} ({cls_str(rows)}). Gini = 1 − [{t}] = 1 − [{s}] = <b>{fr(gini(rows))}</b>" + ("" if gini(rows).denominator == 1 else f" ≈ {dec(gini(rows),3)}") + "</p>"
def branch_table(rows, i, nome):
    g = split(rows, i); n = len(rows)
    lin = [[f"{nome} = {v}", len(gr), cls_str(gr), fr(gini(gr)), f"{len(gr)}/{n} × {fr(gini(gr))} = {fr(F(len(gr),n)*gini(gr))}"] for v, gr in g.items()]
    return table(["Ramo", "n", "Classes", "Gini do ramo", "n/total × Gini"], lin) + f"<p>Gini ponderado = <b>{both(wg(list(g.values())))}</b></p>"
def ovr(M, i):
    k = len(M); n = sum(map(sum, M)); vp = M[i][i]; fp = sum(M[r][i] for r in range(k)) - vp; fn = sum(M[i]) - vp
    return vp, fp, fn, n - vp - fp - fn

body = []
body.append('<table class="data w-full mb-4"><tr><th colspan="2">AV1 — Parte 1 (SIMULADO, Aulas 02–07)</th><th>PERÍODO: 2026.2</th></tr>'
            '<tr><td colspan="2"><b>DISCIPLINA:</b> Aprendizado de Máquina</td><td><b>NOTA MÁXIMA:</b> 4,0 pontos</td></tr>'
            '<tr><td colspan="2"><b>PROFESSOR:</b> Diego Bezerra (formato)</td><td><b>DURAÇÃO:</b> 1h30</td></tr></table>')
body.append(box("comp", "Simulado <b>por analogia estrutural</b>, não é a prova real: 3 questões (1,0 + 1,5 + 1,5), V/F com alternativas A–E, itens com pontuação, cenário numérico pequeno. Cenários e números são <b>fictícios</b> e diferentes da prova já feita. "
                "<b>A prova penaliza resposta sem demonstração</b>: escreva a conta de cada item antes de abrir o gabarito. Papel, caneta e calculadora."))
body.append('<div class="my-4 flex gap-3 items-center"><button type="button" id="timer-start" class="btn btn-dark">Iniciar cronômetro (1h30)</button><span id="timer" class="mono text-lg">90:00</span></div>')

# ================= Q1 (1,0) — validação =================
HU = F(11, 12) * 100
HR_A = [12, 8, 11, 9, 10]; HR = [F(a, 12) * 100 for a in HR_A]
KF_A = [8, 7, 7, 8]; KF = [F(a, 9) * 100 for a in KF_A]
LOO = F(29, 36) * 100
mHR, mKF = media(HR), media(KF)
assert mHR == mKF == F(250, 3)
def tab_dev(v, m):
    rows = [[dec(x, 2), dec(x - m, 2), dec((x - m) ** 2, 2)] for x in v]
    s = sum((x - m) ** 2 for x in v); rows.append(["", "<b>soma</b>", f"<b>{dec(s,2)}</b>"]); return table(["x (%)", "x − média", "(x − média)²"], rows), s
sdHR, sdKF = sqrt(var_am(HR)), sqrt(var_am(KF))
t1 = table(["Estratégia", "Resultado (acurácia)"], [
    ["Hold-out único (teste com 12 registros)", pct(HU, 1)],
    ["Hold-out repetido (5 execuções, sementes diferentes, teste de 12)", " — ".join(pct(x, 1) for x in HR)],
    ["K-Fold (k = 4, 9 registros por fold)", " — ".join(pct(x, 1) for x in KF)],
    ["Leave-One-Out (36 execuções)", f"média {pct(LOO,1)}; exigiu treinar 36 modelos"]])
q1a = [("O que o item pede", "<p>Achar o método mais variável e <b>demonstrar com cálculo</b>.</p>"),
       ("Médias", f"<p>Hold-out repetido: {sum(HR_A)} acertos em 60 testes = {dec(mHR,2)}%. K-fold: {sum(KF_A)} acertos em 36 testes = {dec(mKF,2)}%. As médias são <b>iguais</b>; a diferença está na dispersão.</p>"),
       ("Amplitude", f"<p>Hold-out repetido: {dec(max(HR),1)} − {dec(min(HR),1)} = <b>{dec(amp(HR),1)} p.p.</b> K-fold: {dec(max(KF),1)} − {dec(min(KF),1)} = <b>{dec(amp(KF),1)} p.p.</b></p>"),
       ("Desvio amostral — hold-out repetido", tab_dev(HR, mHR)[0] + f"<p>Variância = {dec(tab_dev(HR, mHR)[1],2)}/(5−1) = {dec(var_am(HR),2)}; desvio ≈ <b>{dec(sdHR,2)}</b>.</p>"),
       ("Desvio amostral — k-fold", tab_dev(KF, mKF)[0] + f"<p>Variância = {dec(tab_dev(KF, mKF)[1],2)}/(4−1) = {dec(var_am(KF),2)}; desvio ≈ <b>{dec(sdKF,2)}</b>.</p><p>Declare que usou ÷ (N−1). Com ÷ N (np.std) os valores seriam {dec(sqrt(var_am(HR)*4/5),2)} e {dec(sqrt(var_am(KF)*3/4),2)}; a conclusão é a mesma. {src('comp')}</p>"),
       ("Resposta", "<p>Maior variabilidade: <b>hold-out repetido</b>. Cada execução testa em só 12 registros sorteados; um acerto a mais ou a menos mexe 8,3 p.p. No k-fold todo registro é testado uma vez e a nota é média de folds, então o resultado é mais estável (slides 7, 10 e 14).</p>")]
q1b = [("O que o item pede", "<p>Avaliar tecnicamente o 91,7% do hold-out único.</p>"),
       ("Comparar", f"<p>Média das outras estratégias: {dec(mHR,1)}% (hold-out repetido e k-fold) e {dec(LOO,1)}% (LOO). O 91,7% fica {dec(HU-mHR,1)} p.p. acima da média e dentro da faixa do hold-out repetido ({dec(min(HR),1)}% a {dec(max(HR),1)}%).</p>"),
       ("Resposta", "<p>É <b>uma</b> divisão de 12 registros: um sorteio favorável. Como o hold-out tem variância alta e o dataset é pequeno (36) com evento raro (6 inadimplentes), o valor <b>não é confiável</b>: não se deve reportá-lo como o desempenho do modelo. Reportar média ± desvio de k-fold e olhar recall da classe rara.</p>")]
q1c = [("O que o item pede", "<p>Recomendar estratégia padrão para 36 registros e discutir trade-offs de viés, variância e custo.</p>"),
       ("Tabela do professor", table(["Método", "Viés", "Variância", "Custo"], [["Hold-out", "Médio", "Alto", "Baixo"], ["K-Fold", "Baixo", "Médio", "Médio"], ["LOO", "Baixo", "Alto", "Alto"]]) + f"<p>{src('slide','slide 18')}</p>"),
       ("Aplicar", f"<p>36 registros com 6 inadimplentes: estratificar (slide 28). Com 6 positivos, k ≤ 6; k = 6 dá 1 inadimplente por fold, k = 4 deixa 1 ou 2 (desigual) {src('comp')}. LOO treina 36 modelos e tem variância alta; para 36 registros o custo ainda é pequeno, então é defensável, mas não é o mais estável.</p>"),
       ("Resposta", "<p>K-Fold <b>estratificado</b> com k = 5 ou 6: viés baixo, variância média, custo de 5–6 treinos. Hold-out único descartado (variância alta, usa pouco treino).</p>")]
body.append('<section class="ex"><h2>QUESTÃO 1 — (1,0 ponto)</h2>'
            "<p>Uma financeira prevê <b>inadimplência</b> (evento raro) em um dataset de <b>36 registros</b>, só <b>6 inadimplentes</b>. Resultados:</p>" + t1
            + item("a)", 0.25, "Qual método apresenta maior variabilidade? Explique por que e demonstre com cálculos.", q1a)
            + item("b)", 0.25, "O hold-out único reportou 91,7%. Como você avalia esse desempenho? Justifique tecnicamente.", q1b)
            + item("c)", 0.5, "Considerando 36 registros e o custo computacional, qual estratégia você recomendaria como padrão? Discuta os trade-offs.", q1c) + "</section>")

# ================= Q2 (1,5) — árvore Gini =================
D = [("Médio", "Antigo", "Sim"), ("Médio", "Antigo", "Sim"), ("Médio", "Antigo", "Sim"), ("Baixo", "Novo", "Não"),
     ("Baixo", "Antigo", "Sim"), ("Alto", "Antigo", "Não"), ("Alto", "Novo", "Sim"), ("Baixo", "Antigo", "Sim")]
wV = wg(list(split(D, 0).values())); wC = wg(list(split(D, 1).values()))
assert wV == F(7, 24) and wC == F(1, 3) and gini(D) == F(3, 8)
baixo = [r for r in D if r[0] == "Baixo"]; alto = [r for r in D if r[0] == "Alto"]
assert gini(baixo) == F(4, 9) and gini(alto) == F(1, 2)
assert wg(list(split(baixo, 1).values())) == 0 and wg(list(split(alto, 1).values())) == 0
# nós: raiz, Baixo, Médio, Alto, + 2 + 2 = 8 ; folhas: Médio + 2 + 2 = 5
assert (8, 5) == (1 + 3 + 4, 1 + 2 + 2)
# Cliente=Novo: Baixo/Novo=Não, Alto/Novo=Sim, Médio -> Sim (folha)
q2s1 = [("O que a afirmativa pede", "<p>Conferir a raiz: menor Gini ponderado.</p>"),
        ("Gini do conjunto", gini_expl(D, "Raiz")),
        ("Valor", branch_table(D, 0, "Valor")), ("Cliente", branch_table(D, 1, "Cliente")),
        ("Conclusão", f"<p>{fr(wV)} ≈ {dec(wV,3)} &lt; {fr(wC)} ≈ {dec(wC,3)}: <b>Valor</b> é a raiz. Verdadeira.</p>")]
q2s2 = [("O que a afirmativa pede", "<p>Dizer se Valor = Baixo e Valor = Alto têm impureza ≠ 0 <b>antes</b> de serem divididos.</p>"),
        ("Gini de cada nó", gini_expl(baixo, "Valor = Baixo") + gini_expl(alto, "Valor = Alto")),
        ("Conclusão", "<p>Ambos ≠ 0 (4/9 e 1/2), então precisam ser divididos por Cliente. Verdadeira.</p>")]
q2s3 = [("O que a afirmativa pede", "<p>&ldquo;Todo exemplo com Cliente = Novo é Não, independentemente do Valor.&rdquo; Basta <b>um contraexemplo</b> para falsear (<i>todo</i>, <i>independentemente</i>).</p>"),
        ("Construir a árvore", "<pre class='tree'>Valor?\n├─ Baixo → Cliente?  (Novo → Não ; Antigo → Sim)\n├─ Médio → Sim\n└─ Alto  → Cliente?  (Novo → Sim ; Antigo → Não)</pre>"),
        ("Contraexemplo", "<p>Valor = Alto e Cliente = Novo → <b>Sim</b> (é o registro 7 da tabela). Valor = Médio, qualquer cliente → Sim (folha pura).</p>"),
        ("Conclusão", "<p>Falsa: só Baixo/Novo é Não.</p>")]
q2s4 = [("O que a afirmativa pede", "<p>Contar nós e folhas da árvore completa (divisão múltipla). A afirmativa diz 7 nós e 4 folhas.</p>"),
        ("Contar", "<p>Nível 0: Valor (1). Nível 1: Baixo, Médio, Alto (3). Nível 2: Baixo → 2 folhas; Alto → 2 folhas (4). Total = 1 + 3 + 4 = <b>8</b> nós; folhas = Médio + 4 = <b>5</b>; internos = 3.</p>"),
        ("Regra", "<p>folhas = 1 + Σ(b−1) = 1 + 2 + 1 + 1 = 5 " + src("comp") + ".</p>"),
        ("Conclusão", "<p>8 nós e 5 folhas ≠ 7 e 4: falsa.</p>")]
opts = {"A": "V-F-F-V", "B": "F-V-F-V", "C": "V-V-V-F", "D": "F-F-V-V", "E": "V-V-F-F"}
vf = vf_block("sim_q2", [
    ("A raiz da árvore é Valor, pois seu Gini ponderado (7/24) é menor que o de Cliente (1/3).", True, q2s1),
    ("Os nós Valor = Baixo e Valor = Alto têm impureza diferente de zero antes de serem divididos.", True, q2s2),
    ("Todo exemplo com Cliente = Novo é classificado como Não, independentemente do Valor.", False, q2s3),
    ("A árvore completa construída tem 7 nós, dos quais 4 são folhas.", False, q2s4),
], opts, "E", "Assinale a sequência correta (V/F) e justifique, com os cálculos, cada afirmação. Divisão múltipla (um ramo por valor).")
body.append('<section class="ex"><h2>QUESTÃO 2 — (1,5 ponto)</h2>'
            "<p>Uma empresa decide <b>aprovar reembolso</b> conforme <b>Valor</b> do pedido (Baixo, Médio, Alto) e tipo de <b>Cliente</b> (Novo, Antigo):</p>"
            + table(["#", "Valor", "Cliente", "Aprovar reembolso?"], [[i + 1, *r] for i, r in enumerate(D)])
            + "<p class='mt-2'>Usando o coeficiente de Gini, construa a árvore de decisão completa, dividindo até não ser possível reduzir a impureza. Em seguida, analise as afirmações:</p>" + vf + "</section>")

# ================= Q3 (1,5) — métricas =================
M = [[12, 3, 0], [4, 10, 2], [1, 3, 10]]; names = ["Leve", "Moderado", "Grave"]
n = sum(map(sum, M)); diag = sum(M[i][i] for i in range(3)); acc = F(diag, n)
st = [ovr(M, i) for i in range(3)]
Pc = [F(s[0], s[0] + s[1]) for s in st]; Rc = [F(s[0], s[0] + s[2]) for s in st]
sup = [sum(r) for r in M]; macroR = sum(Rc) / 3; wR = sum(Rc[i] * sup[i] for i in range(3)) / n
vp, fp, fn, vn = st[2]; pG, rG = Pc[2], Rc[2]; fG = 2 * pG * rG / (pG + rG)
assert (n, diag, vp, fp, fn, vn) == (45, 32, 10, 2, 4, 29) and wR == acc and fG == F(10, 13)
M2 = [[12, 3, 0], [4, 12, 0], [1, 3, 10]]
M2 = [[12, 3, 0], [4, 12, 0], [1, 3, 10]]
vp2, fp2, fn2, vn2 = ovr(M2, 2); pG2 = F(vp2, vp2 + fp2); rG2 = F(vp2, vp2 + fn2); acc2 = F(sum(M2[i][i] for i in range(3)), n)
assert (vp2, fp2, fn2) == (10, 0, 4) and pG2 == 1 and rG2 == rG
def mt(M_):
    rows = [[f"<b>Real {names[i]}</b>", *M_[i], sum(M_[i])] for i in range(3)]
    rows.append(["<b>soma da coluna</b>", *[sum(M_[r][c] for r in range(3)) for c in range(3)], sum(map(sum, M_))])
    return table(["Real \\ Previsto", *[f"Prev. {x}" for x in names], "soma da linha"], rows)
q3a = [("O que o item pede", "<p>VP, FP, FN, VN, precisão, recall e F1 da classe <b>Grave</b> (one-vs-rest).</p>"),
       ("De onde pegar cada termo (slide 23)", table(["Termo", "Onde está na matriz", "Valor"], [
           ["VP", "célula (Grave, Grave)", vp], ["FP", "coluna Grave sem o VP: 0 + 2", fp], ["FN", "linha Grave sem o VP: 1 + 3", fn], ["VN", "todo o resto: 12 + 3 + 4 + 10", vn]])),
       ("Conferir", f"<p>VP + FP + FN + VN = {vp}+{fp}+{fn}+{vn} = {vp+fp+fn+vn} = total {n} ✓.</p>"),
       ("Precisão, recall, F1", f"<p>Precisão = {vp}/({vp}+{fp}) = {fr(pG)} ≈ <b>{dec(pG,3)}</b>.<br>Recall = {vp}/({vp}+{fn}) = {fr(rG)} ≈ <b>{dec(rG,3)}</b>.<br>F1 = 2·P·R/(P+R) = {fr(fG)} ≈ <b>{dec(fG,3)}</b> (conferência: 2·VP/(2·VP+FP+FN) = 20/26 {src('comp')}).</p>")]
q3b = [("O que o item pede", "<p>Acurácia, recall macro e recall ponderado; dizer qual coincide com a acurácia.</p>"),
       ("Acurácia", f"<p>Diagonal = 12 + 10 + 10 = {diag}; total = {n}. Acurácia = {diag}/{n} ≈ <b>{dec(acc,3)}</b>.</p>"),
       ("Recall por classe", table(["Classe", "VP", "soma da linha", "Recall"], [[names[i], st[i][0], sup[i], f"{st[i][0]}/{sup[i]} = {dec(Rc[i],3)}"] for i in range(3)])),
       ("Macro e weighted", f"<p>Macro = ({dec(Rc[0],3)} + {dec(Rc[1],3)} + {dec(Rc[2],3)})/3 ≈ <b>{dec(macroR,3)}</b>.<br>Weighted = (15·{dec(Rc[0],3)} + 16·{dec(Rc[1],3)} + 14·{dec(Rc[2],3)})/45 = 32/45 ≈ <b>{dec(wR,3)}</b>.</p><p>O <b>ponderado</b> (e o micro) coincide com a acurácia; o macro não.</p>")]
q3c = [("O que o item pede", "<p>Se 2 pacientes Moderado previstos como Grave fossem corrigidos para Moderado, o que muda em precisão e recall de Grave?</p>"),
       ("Nova matriz", "<p>Célula (Moderado, Grave) vai de 2 para 0 e (Moderado, Moderado) de 10 para 12.</p>" + mt(M2)),
       ("Grave de novo", f"<p>VP = 10 (igual). FP = coluna Grave sem VP = 0 + 0 = <b>0</b> (era 2). FN = linha Grave sem VP = 1 + 3 = <b>4</b> (igual).</p><p>Precisão = 10/10 = <b>1,000</b> (era {dec(pG,3)}). Recall = 10/14 = <b>{dec(rG2,3)}</b> (igual).</p>"),
       ("Por que só a precisão mudou", "<p>Precisão olha a <b>coluna</b> Grave (o que foi previsto como Grave); a correção mexeu na coluna. Recall olha a <b>linha</b> Grave (o que realmente é Grave); a linha não mudou.</p>"),
       ("Acurácia", f"<p>Acertos 12 + 12 + 10 = {sum(M2[i][i] for i in range(3))}; acurácia = 34/45 ≈ {dec(acc2,3)} (era {dec(acc,3)}).</p>")]
q3d = [("O que o item pede", "<p>Dizer o que acontece se o modelo <b>nunca</b> previsse Grave e qual métrica priorizar quando deixar passar um Grave é pior.</p>"),
       ("Nunca prever Grave", "<p>Coluna Grave toda zero: VP = 0 e FP = 0. Recall = 0/14 = <b>0</b>. Precisão = 0/(0+0) = <b>indefinida</b> (0/0), não zero; bibliotecas mostram 0 com aviso por convenção. " + src("comp") + "</p>"),
       ("Qual priorizar", f"<p>Grave não detectado = falso negativo → priorizar <b>recall</b> (slide 17). Aqui recall de Grave = {dec(rG,3)}: 4 em cada 14 casos graves escapam (3 viram Moderado, 1 vira Leve).</p>"),
       ("Alerta", "<p>A acurácia global (0,711) esconde isso: olhe por classe.</p>")]
body.append('<section class="ex"><h2>QUESTÃO 3 — (1,5 ponto)</h2>'
            "<p>Um classificador triagem de pacientes em <b>Leve</b>, <b>Moderado</b> e <b>Grave</b>. Matriz de confusão (<b>linhas = real</b>, colunas = previsto), 45 pacientes:</p>" + mt(M)
            + item("a)", 0.5, "Para a classe Grave, determine VP, FP, FN, VN e calcule precisão, recall e F1.", q3a)
            + item("b)", 0.4, "Calcule a acurácia, o recall macro e o recall ponderado. Qual deles coincide com a acurácia?", q3b)
            + item("c)", 0.3, "Se 2 pacientes Moderado previstos como Grave fossem corrigidos para Moderado, o que mudaria na precisão e no recall de Grave?", q3c)
            + item("d)", 0.3, "O que ocorreria com precisão e recall de Grave se o modelo nunca previsse Grave? Qual métrica priorizar neste problema?", q3d) + "</section>")

write("simulado-av1p1.html", page("Simulado AV1 Parte 1 — Validação, Árvore (Gini) e Métricas", "Formato da prova do professor Diego Bezerra · 3 questões · 4,0 pontos", "".join(body)))
