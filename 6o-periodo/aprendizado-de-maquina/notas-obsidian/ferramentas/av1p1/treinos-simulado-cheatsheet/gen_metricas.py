from lib import *
from fractions import Fraction as F

def ovr(M, i):
    k = len(M); n = sum(map(sum, M))
    vp = M[i][i]; fp = sum(M[r][i] for r in range(k)) - vp; fn = sum(M[i]) - vp; vn = n - vp - fp - fn
    return vp, fp, fn, vn
def P(vp, fp): return F(vp, vp + fp) if vp + fp else None
def R(vp, fn): return F(vp, vp + fn) if vp + fn else None
def F1(p, r): return 2 * p * r / (p + r) if p is not None and r is not None and p + r else None
def mat_table(M, names, corner="Real \\ Previsto"):
    rows = [[f"<b>Real {names[i]}</b>", *M[i], sum(M[i])] for i in range(len(M))]
    rows.append(["<b>soma da coluna</b>", *[sum(M[r][c] for r in range(len(M))) for c in range(len(M))], sum(map(sum, M))])
    return table([corner, *[f"Prev. {x}" for x in names], "soma da linha"], rows)

body = []
body.append(box("def", "Este treino cobre <b>só métricas de classificação</b> (Aula 05): matriz de confusão, acurácia, precisão, recall, especificidade, F1, macro × weighted × micro e o efeito do desbalanceamento. Cenários novos."))
body.append(box("form",
    "Acurácia = (VP + VN) ÷ total · Precisão = VP ÷ (VP + FP) · Recall = VP ÷ (VP + FN) · Especificidade = VN ÷ (VN + FP) · F1 = 2·P·R ÷ (P + R) " + src("slide", "slides 13–20 e 25") +
    "<br>Multiclasse (one-vs-rest da classe i): VP = célula (i,i); FP = resto da <b>coluna</b> i; FN = resto da <b>linha</b> i; VN = tudo que não está na linha nem na coluna i " + src("slide", "slide 23")))
body.append(box("warn", "Convenção de leitura: o slide põe <b>Real nas linhas</b> e <b>Previsto nas colunas</b>. Se a prova trouxer a matriz transposta, <b>FP e FN trocam de lugar</b>. Confira sempre qual eixo é qual antes de somar."))

# ============ Exercício 1 — listas -> matriz binária ============
real = ["D", "OK", "OK", "D", "D", "OK", "OK", "D", "OK", "OK", "D", "OK"]
pred = ["D", "OK", "D", "D", "OK", "OK", "OK", "D", "OK", "D", "D", "OK"]
vp = sum(1 for a, b in zip(real, pred) if a == "D" and b == "D")
fn = sum(1 for a, b in zip(real, pred) if a == "D" and b == "OK")
fp = sum(1 for a, b in zip(real, pred) if a == "OK" and b == "D")
vn = sum(1 for a, b in zip(real, pred) if a == "OK" and b == "OK")
assert (vp, fn, fp, vn) == (4, 1, 2, 5)
n1 = len(real); acc1 = F(vp + vn, n1); p1 = P(vp, fp); r1 = R(vp, fn); f1 = F1(p1, r1); esp = F(vn, vn + fp)
assert F1(p1, r1) == F(2 * vp, 2 * vp + fp + fn)
lst = table(["Peça", *[str(i + 1) for i in range(n1)]], [["Real", *real], ["Previsto", *pred]])
ma = [("O que o item pede", "<p>Montar a matriz 2×2 contando <b>pares (real, previsto)</b> e identificar VP, VN, FP, FN. Classe positiva = <b>D</b> (defeito).</p>"),
      ("Regra de contagem", f"<p>Percorra as 12 colunas da lista {src('enun')}: VP = real D e previsto D; FN = real D e previsto OK; FP = real OK e previsto D; VN = real OK e previsto OK.</p>"),
      ("Pares um a um", table(["Peça", "Real", "Previsto", "Tipo"], [[i + 1, a, b, ("VP" if a == "D" and b == "D" else "FN" if a == "D" else "FP" if b == "D" else "VN")] for i, (a, b) in enumerate(zip(real, pred))])),
      ("Resultado", f"<p>VP = <b>{vp}</b>, FN = <b>{fn}</b>, FP = <b>{fp}</b>, VN = <b>{vn}</b> (soma = {vp+fn+fp+vn} = {n1} peças ✓).</p>"
        + table(["Real \\ Previsto", "Prev. D", "Prev. OK"], [["Real D", vp, fn], ["Real OK", fp, vn]]))]
mb = [("O que o item pede", "<p>Acurácia, precisão, recall e F1 da classe D.</p>"),
      ("De onde pegar cada termo", f"<p>Todos vêm da matriz do item anterior {src('prev')}. Fórmulas {src('form')}: acurácia = (VP+VN)/total; precisão = VP/(VP+FP) (olha a <b>coluna</b> Prev. D); recall = VP/(VP+FN) (olha a <b>linha</b> Real D).</p>"),
      ("Acurácia", f"<p>({vp} + {vn})/{n1} = {vp+vn}/{n1} = <b>{dec(acc1,3)}</b> ({pct(acc1,1)}).</p>"),
      ("Precisão", f"<p>{vp}/({vp}+{fp}) = {vp}/{vp+fp} = {fr(p1)} ≈ <b>{dec(p1,3)}</b>.</p>"),
      ("Recall", f"<p>{vp}/({vp}+{fn}) = {vp}/{vp+fn} = {fr(r1)} = <b>{dec(r1,3)}</b>.</p>"),
      ("F1", f"<p>2·({fr(p1)})·({fr(r1)}) ÷ (({fr(p1)}) + ({fr(r1)})) = {fr(f1)} ≈ <b>{dec(f1,3)}</b>.</p><p>Conferência: 2·VP ÷ (2·VP + FP + FN) = {2*vp}/{2*vp+fp+fn} {src('comp')}.</p>")]
mc = [("O que o item pede", "<p>Calcular a especificidade e dizer qual métrica priorizar quando <b>deixar passar um defeito</b> é muito caro.</p>"),
      ("Especificidade", f"<p>VN/(VN+FP) = {vn}/({vn}+{fp}) = {fr(esp)} ≈ <b>{dec(esp,3)}</b> {src('slide','slide 18')}. Mede quantas peças boas o modelo reconhece como boas.</p>"),
      ("Qual priorizar", f"<p>Defeito que passa = <b>falso negativo</b>. Falsos negativos baixam o <b>recall</b>; logo priorize recall (slide 17: &ldquo;prefere investigar um alarme falso a deixar passar&rdquo;). Aqui recall = {dec(r1,3)}; um FN a mais derrubaria para {fr(R(vp,fn+1))} = {dec(R(vp,fn+1),3)}.</p>"),
      ("Custo do alarme falso", f"<p>FP = {fp} peças boas inspecionadas à toa: custo menor. Se os dois erros importassem igual, F1 ({dec(f1,3)}) seria a escolha (slide 20).</p>")]
body.append('<section class="ex"><h2>Exercício 1 — Inspeção de peças (matriz 2×2 a partir de listas)</h2>'
            "<p>Um sistema marca peças como <b>D</b> (defeito, classe positiva) ou <b>OK</b>. Resultados em 12 peças:</p>" + lst
            + item("a)", 0.25, "Construa a matriz de confusão e identifique VP, VN, FP e FN.", ma)
            + item("b)", 0.5, "Calcule acurácia, precisão, recall e F1-score da classe D.", mb)
            + item("c)", 0.25, "Calcule a especificidade. Qual métrica priorizar se um defeito não detectado é caríssimo?", mc) + "</section>")

# ============ Exercício 2 — 3x3, V/F ============
names = ["Spam", "Promoção", "Normal"]
M = [[14, 3, 1], [2, 9, 4], [0, 2, 15]]
n = sum(map(sum, M)); diag = sum(M[i][i] for i in range(3))
acc = F(diag, n); assert (n, diag) == (50, 38)
st = [ovr(M, i) for i in range(3)]
Pc = [P(s[0], s[1]) for s in st]; Rc = [R(s[0], s[2]) for s in st]; Fc = [F1(a, b) for a, b in zip(Pc, Rc)]
sup = [sum(M[i]) for i in range(3)]
macroP = sum(Pc) / 3; macroR = sum(Rc) / 3; macroF = sum(Fc) / 3
wR = sum(Rc[i] * sup[i] for i in range(3)) / n
assert wR == acc and macroR != acc and min(Rc) == Rc[1] and Rc[1] == F(3, 5)

def ovr_table():
    rows = []
    for i, nm in enumerate(names):
        vp_, fp_, fn_, vn_ = st[i]
        rows.append([nm, vp_, fp_, fn_, vn_, f"{vp_}/{vp_+fp_} = {dec(Pc[i],3)}", f"{vp_}/{vp_+fn_} = {dec(Rc[i],3)}", dec(Fc[i], 3), sup[i]])
    return table(["Classe", "VP", "FP", "FN", "VN", "Precisão", "Recall", "F1", "support"], rows)

s1 = [("O que a afirmativa pede", "<p>Conferir a acurácia global.</p>"),
      ("De onde pegar", f"<p>Acertos = soma da <b>diagonal principal</b> (slide 22): 14 + 9 + 15. Total = soma de <b>todas</b> as células. {src('enun')}</p>"),
      ("Conta", f"<p>Acertos = 14 + 9 + 15 = {diag}. Total = 18 + 15 + 17 = {n}. Acurácia = {diag}/{n} = <b>{dec(acc,2)}</b>.</p>")]
s2 = [("O que a afirmativa pede", "<p>Achar qual classe tem o menor recall. Recall da classe i = VP<sub>i</sub> ÷ (soma da <b>linha</b> i).</p>"),
      ("Recall de cada classe", table(["Classe", "VP (diagonal)", "soma da linha", "Recall"], [[names[i], st[i][0], sup[i], f"{st[i][0]}/{sup[i]} = {dec(Rc[i],3)}"] for i in range(3)])),
      ("Comparação", f"<p>Spam {dec(Rc[0],3)}, Promoção <b>{dec(Rc[1],2)}</b>, Normal {dec(Rc[2],3)}. O menor é Promoção: 4 promoções viraram Normal e 2 viraram Spam (linha Promoção: 2, 9, 4). Verdadeira.</p>")]
s3 = [("O que a afirmativa pede", "<p>Dizer se o <b>recall macro</b> vale 0,76 por coincidir com a acurácia. Armadilha: quem coincide com a acurácia é o recall <b>ponderado</b> (weighted) ou micro, não o macro.</p>"),
      ("Recall por classe", f"<p>{', '.join(f'{names[i]} = {dec(Rc[i],4)}' for i in range(3))} {src('prev')}.</p>"),
      ("Macro", f"<p>Média simples (slide 22): ({dec(Rc[0],4)} + {dec(Rc[1],4)} + {dec(Rc[2],4)}) ÷ 3 = <b>{dec(macroR,4)}</b>.</p>"),
      ("Weighted (para comparar)", f"<p>Ponderado pelo support (slide 26): ({sup[0]}·{dec(Rc[0],4)} + {sup[1]}·{dec(Rc[1],4)} + {sup[2]}·{dec(Rc[2],4)}) ÷ {n} = {sum(sup[i]*Rc[i] for i in range(3))}/{n} = <b>{dec(wR,2)}</b> = acurácia (identidade, pois Σ VP<sub>i</sub> = diagonal) {src('comp')}.</p>"),
      ("Conclusão", f"<p>Macro = {dec(macroR,4)} ≠ 0,76. A afirmativa troca macro por weighted: <b>falsa</b>.</p>")]
s4 = [("O que a afirmativa pede", "<p>Se o modelo nunca previsse Promoção (coluna Promoção toda zero), a precisão de Promoção seria 0 &ldquo;pois 0/0 = 0 sempre&rdquo;. Palavra-armadilha: <i>sempre</i>.</p>"),
      ("Montar a precisão", "<p>Precisão = VP ÷ (VP + FP) = soma da coluna Promoção. Com a coluna toda zero: VP = 0 e FP = 0.</p>"),
      ("Conta", "<p>Precisão = 0 ÷ (0 + 0) = 0/0: <b>indefinida</b>, não zero. (Já o recall = 0/15 = 0.) O modelo não fez nenhuma previsão de Promoção, então não há de que medir a confiança. Em bibliotecas, o valor aparece como 0 com um aviso, mas é convenção, não matemática. " + src("comp") + "</p>"),
      ("Conclusão", "<p>&ldquo;0/0 = 0 sempre&rdquo; é falso. <b>Falsa</b>.</p>")]
opts = {"A": "F-V-V-F", "B": "V-V-F-F", "C": "V-F-V-F", "D": "F-F-V-V", "E": "V-V-V-F"}
vf2 = vf_block("met_q2", [
    (f"A acurácia do modelo é {dec(acc,2)} ({diag} acertos em {n}).", True, s1),
    ("A classe com menor recall é Promoção.", True, s2),
    (f"O recall macro é igual a {dec(acc,2)}, pois recall ponderado e acurácia coincidem.", False, s3),
    ("Se o modelo nunca previsse Promoção, a precisão dessa classe seria 0, pois 0/0 é sempre igual a 0.", False, s4),
], opts, "B", "Assinale a sequência correta (V/F) e justifique cada afirmativa com cálculo.")
tab_resumo = [("Tabela-resumo one-vs-rest (consulte depois das afirmativas)", ovr_table())]
body.append('<section class="ex"><h2>Exercício 2 — Triagem de e-mails (matriz 3×3, V/F A–E)</h2>'
            "<p>Um classificador separa e-mails em <b>Spam</b>, <b>Promoção</b> e <b>Normal</b>. Matriz de confusão (<b>linhas = real</b>, colunas = previsto), 50 e-mails:</p>"
            + mat_table(M, names) + vf2
            + '<div class="mt-4">' + gab(tab_resumo + [("Macro e weighted", f"<p>Macro: P = {dec(macroP,3)}, R = {dec(macroR,3)}, F1 = {dec(macroF,3)}.<br>Weighted: R = {dec(wR,3)}; P = {dec(sum(Pc[i]*sup[i] for i in range(3))/n,3)}; F1 = {dec(sum(Fc[i]*sup[i] for i in range(3))/n,3)}.<br>Micro (agrega todos os acertos globais, slide 22): P = R = F1 = acurácia = {dec(acc,3)}.</p>")], "Ver resumo completo das métricas desta matriz") + "</div></section>")

# ============ Exercício 3 — desbalanceamento ============
# Modelo A: sempre "Normal". Modelo B: detecta 15 de 20 fraudes, 30 falsos alarmes.
NT, NF = 1000, 20
A = dict(vp=0, fn=20, fp=0, vn=980); B = dict(vp=15, fn=5, fp=30, vn=950)
for d in (A, B): assert sum(d.values()) == NT
accA = F(A["vn"] + A["vp"], NT); accB = F(B["vn"] + B["vp"], NT)
pB = P(B["vp"], B["fp"]); rB = R(B["vp"], B["fn"]); fB = F1(pB, rB)
assert (accA, accB, pB, rB, fB) == (F(98, 100), F(965, 1000), F(1, 3), F(3, 4), F(6, 13))
e3a = [("O que o item pede", "<p>Acurácia dos dois modelos. Fraude = classe positiva.</p>"),
       ("Termos", f"<p>Total = {NT}, fraudes reais = {NF}. Modelo A (&ldquo;sempre Normal&rdquo;): acerta os {A['vn']} normais e erra as {NF} fraudes → VP = 0, FN = 20, FP = 0, VN = 980. Modelo B: VP = 15, FN = 5, FP = 30, VN = 950 {src('enun')}.</p>"),
       ("Contas", f"<p>A: (0 + 980)/1000 = <b>{dec(accA,3)}</b>.<br>B: (15 + 950)/1000 = <b>{dec(accB,3)}</b>.</p><p>O modelo A tem a <b>maior acurácia</b> e não detecta nenhuma fraude (como no slide 15: 97% errando toda a classe B).</p>")]
e3b = [("O que o item pede", "<p>Precisão e recall da classe fraude: A (os dois) e B (os dois, mais F1).</p>"),
       ("Modelo A", "<p>Recall = 0/(0+20) = <b>0</b>. Precisão = 0/(0+0) = 0/0 = <b>indefinida</b> (nunca previu fraude). F1 também indefinido (ou 0 por convenção de biblioteca). " + src("comp") + "</p>"),
       ("Modelo B", f"<p>Precisão = 15/(15+30) = 15/45 = <b>{dec(pB,3)}</b>. Recall = 15/(15+5) = 15/20 = <b>{dec(rB,2)}</b>. F1 = 2·(1/3)(3/4) ÷ (1/3 + 3/4) = (1/2) ÷ (13/12) = 6/13 ≈ <b>{dec(fB,3)}</b>.</p>")]
e3c = [("O que o item pede", "<p>Escolher o modelo para um banco em que deixar passar fraude é pior que investigar alarme falso, e explicar por que a acurácia engana.</p>"),
       ("Aplicar a regra", "<p>Fraude que passa = falso negativo → priorizar <b>recall</b> (slide 17). B tem recall 0,75; A tem 0.</p>"),
       ("Por que a acurácia engana", f"<p>Com {NF} fraudes em {NT} (2%), um modelo inútil já tem 98%. A acurácia soma acertos de qualquer classe, e a classe majoritária domina a soma.</p>"),
       ("Resposta", "<p>Escolho o <b>modelo B</b>, apesar da acurácia menor (96,5% contra 98%): detecta 15 de 20 fraudes. O preço é a precisão baixa (1/3: dois alarmes falsos para cada fraude real); se esse custo importasse tanto quanto o recall, F1 (0,46) seria o guia. Avaliar sempre por classe, não só por acurácia.</p>")]
body.append('<section class="ex"><h2>Exercício 3 — Acurácia que engana (desbalanceamento)</h2>'
            f"<p>Em <b>{NT}</b> transações há <b>{NF} fraudes</b>. O modelo A prevê <b>sempre &ldquo;Normal&rdquo;</b>. O modelo B detecta 15 das 20 fraudes e marca 30 transações normais como fraude.</p>"
            + item("a)", 0.25, "Calcule a acurácia dos dois modelos.", e3a)
            + item("b)", 0.25, "Calcule precisão e recall da classe fraude para cada um (e o F1 de B). O que acontece com a precisão de A?", e3b)
            + item("c)", 0.5, "Para um banco, qual modelo escolher? Por que a acurácia engana aqui?", e3c) + "</section>")

write("treino-av1p1-metricas.html", page("Treino AV1 P1 — Métricas de classificação", "Aula 05 · estilo da prova do professor Diego Bezerra · cenários novos", "".join(body)))
