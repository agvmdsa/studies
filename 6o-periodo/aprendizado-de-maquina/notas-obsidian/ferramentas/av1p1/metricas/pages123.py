import math
from lib import *

# ======================================================================
# dados do slide 23 (multiclasse)
M23 = [[8, 2, 0], [2, 9, 1], [0, 1, 7]]; L23 = ["A", "B", "C"]
def pairs_table(real, pred, labels_pos=None, pos=None):
    rows = []
    for i, (r, p) in enumerate(zip(real, pred), 1):
        tipo = ""
        if pos is not None:
            tipo = "VP" if (r == pos and p == pos) else "FN" if r == pos else "FP" if p == pos else "VN"
        else:
            tipo = "acerto" if r == p else f"erro: {r}→{p}"
        rows.append([str(i), r, p, tipo])
    return TAB(["#", "Real", "Predito", "Resultado"], rows)

# ======================================================================
# PÁGINA 1 — matriz de confusão
def page1():
    steps = []
    steps.append(step("Por que olhar além da acurácia (slides 3–4)",
        P("O slide 3 faz a pergunta: o KNN acertou 95%, **e daí? Quais amostras ele errou?** A matriz de confusão responde isso: para cada classe **real**, mostra para onde o modelo mandou as previsões."),
        P("Ela também mostra se o modelo **favorece uma classe** e quais classes ele tem mais dificuldade de separar (slide 4)."),
        BOX("blue", "linhas = classe **Real**, colunas = classe **Predito**. A prova escreve 'Real \\ Predito' no canto da tabela. (complemento) A `confusion_matrix` do scikit-learn usa a mesma orientação. Se alguém desenhar transposto, precisão e recall trocam de lugar.", "Convenção desta página e da prova:")))
    steps.append(step("Binária: os quatro nomes (slides 5–6, 14)",
        MAT(["Positivo", "Negativo"], [["VP", "FN"], ["FP", "VN"]], {"0,0": "vp", "0,1": "fn", "1,0": "fp", "1,1": "vn"}, "Linhas: Real Positivo / Real Negativo. Colunas: Predito Positivo / Predito Negativo."),
        LIST([
            "**VP (verdadeiro positivo):** era Positivo e o modelo previu Positivo.",
            "**VN (verdadeiro negativo):** era Negativo e o modelo previu Negativo.",
            "**FP (falso positivo):** era Negativo e o modelo previu Positivo. Slide 6: 'o alarme toca, mas não há fogo' (custo: irritação e perda de tempo).",
            "**FN (falso negativo):** era Positivo e o modelo previu Negativo. Slide 6: 'há fogo, mas o alarme não toca' (custo: desastre).",
        ]),
        BOX("red", "a segunda palavra (Positivo/Negativo) é o que o **modelo previu**; a primeira (Verdadeiro/Falso) diz se ele **acertou**. FP = previu Positivo e errou. FN = previu Negativo e errou.", "Erro típico:")))
    # exemplo slide 11 ex 1
    real = "N N F N F F N N F F".split(); pred = "N F F N N F N N F N".split()
    M = build_matrix(real, pred, ["F", "N"]); c = cls(M, 0)
    steps.append(step("Montando a matriz a partir de listas (exercício 1 do slide 11)",
        P("**Enunciado:** KNN classifica transações em Normal (N) ou Fraude (F). Real: `N N F N F F N N F F`. Predito: `N F F N N F N N F N`. Construa a matriz e identifique VP, VN, FP e FN."),
        BOX("amber", "o slide não diz qual classe é a positiva. Aqui tratamos **Fraude (F) como Positivo**, porque é o evento que queremos detectar. Se a prova disser outra coisa, VP e VN trocam de papel.", "Escolha da classe positiva (complemento):"),
        P("**Passo 1.** Emparelhe cada posição (Real, Predito) e classifique:"),
        pairs_table(real, pred, pos="F"),
        P("**Passo 2.** Conte cada tipo e coloque na matriz (linhas = Real):"),
        MAT(["F (positivo)", "N (negativo)"], tolist(M), {"0,0": "vp", "0,1": "fn", "1,0": "fp", "1,1": "vn"}),
        CALC([("quantidade de VP na tabela acima", "linhas 3, 6, 9", f"VP = {c['vp']}"),
              ("quantidade de FN", "linhas 5, 10", f"FN = {c['fn']}"),
              ("quantidade de FP", "linha 2", f"FP = {c['fp']}"),
              ("quantidade de VN", "linhas 1, 4, 7, 8", f"VN = {c['vn']}")]),
        BOX("emerald", f"VP = {c['vp']}, FN = {c['fn']}, FP = {c['fp']}, VN = {c['vn']}. Conferência: {c['vp']}+{c['fn']}+{c['fp']}+{c['vn']} = {tot(M)} = número de amostras.", "Resposta:")))
    steps.append(step("Multiclasse: One-vs-Rest (slides 23–24)",
        P("Com 3 ou mais classes não existe 'o' positivo. Isolamos **uma classe de cada vez** como positiva e tratamos todas as outras como negativas (one-vs-rest). Escolha a classe abaixo e veja quais células viram VP, FP, FN e VN."),
        LIST([
            "**VP:** a célula (linha i, coluna i), na diagonal.",
            "**FP:** soma da **coluna** i, exceto o VP.",
            "**FN:** soma da **linha** i, exceto o VP.",
            "**VN:** soma de todas as células que não estão nem na linha i nem na coluna i.",
        ]),
        W("picker", labels=L23, M=M23, intro="Matriz do slide 23. Para a classe B o slide dá VP = 9, FP = 2+1 = 3, FN = 2+1 = 3, VN = 8+0+0+7 = 15."),
        CALC(ovr_calc(M23, L23, 1), "Classe B, de onde vem cada valor"),
        P("O slide termina perguntando: 'e para as classes A e C?'. Clique nelas acima: A dá VP=8, FP=2, FN=2, VN=18. C dá VP=7, FP=1, FN=1, VN=21."),
        BOX("blue", "VP + FP + FN + VN = total de amostras (30) para **toda** classe. Se não bater, uma célula foi contada duas vezes ou esquecida.", "Conferência:")))
    real2 = "A A B B C C C A B C".split(); pred2 = "A B B C C B A A B C".split()
    M2 = build_matrix(real2, pred2, ["A", "B", "C"])
    cs = allcls(M2)
    steps.append(step("Exercício 2 do slide 11: três classes, a partir de listas",
        P("**Enunciado:** Real `A A B B C C C A B C`, Predito `A B B C C B A A B C`. Construa a matriz e identifique: quantos acertos; qual classe teve mais erros; qual foi a principal confusão."),
        pairs_table(real2, pred2),
        MAT(["A", "B", "C"], tolist(M2), hl_cells([(i, i) for i in range(3)], "vp"), "Diagonal em verde = acertos."),
        CALC([("soma da diagonal", " + ".join(str(M2[i][i]) for i in range(3)), f"acertos = {diag(M2)} de {tot(M2)}"),
              ("linha de cada classe real, sem a diagonal (FN)", f"A: {cs[0]['fn']} · B: {cs[1]['fn']} · C: {cs[2]['fn']}", "erros por classe real"),
              ("coluna de cada classe prevista, sem a diagonal (FP)", f"A: {cs[0]['fp']} · B: {cs[1]['fp']} · C: {cs[2]['fp']}", "erros por classe prevista")]),
        BOX("emerald", f"**Acertos:** {diag(M2)} de {tot(M2)} (acurácia {fdec(acc(M2))}). **Mais erros:** a classe **C** (2 erros como classe real: C→B e C→A). **Principal confusão:** as quatro células fora da diagonal que não são zero valem 1 cada (A→B, B→C, C→A, C→B), então **não há uma confusão dominante: é um empate**. Diga isso na resposta em vez de escolher uma.", "Resposta:"),
        BOX("amber", "'mais erros' pode ser lido pela linha (classe real errada, FN) ou pela coluna (classe prevista errada, FP). Aqui: por linha C tem 2; por coluna A, B e C têm 1, 2 e 1 (B lidera). Declare qual leitura usou.", "Ambiguidade do enunciado (complemento):")))
    steps.append(step("Erros típicos",
        LIST([
            "**Transpor a matriz** sem perceber: confira o rótulo do canto. Precisão sai da coluna, recall da linha.",
            "**VN como 'célula de baixo à direita':** só vale na binária. Em 3×3, VN é a soma de tudo fora da linha e da coluna da classe.",
            "**FP e FN trocados:** FP vem da **coluna**, FN vem da **linha**.",
            "**Não conferir o total:** VP+FP+FN+VN tem de dar o número de amostras.",
            "**Não declarar a classe positiva** no caso binário.",
        ])))
    steps.append(step("Autoteste",
        QA([("Na matriz do slide 23, qual é o FP da classe C?", "Coluna C sem a diagonal: 0 + 1 = **1** (uma amostra de B foi prevista como C)."),
            ("Na mesma matriz, qual é o FN da classe A?", "Linha A sem a diagonal: 2 + 0 = **2** (duas amostras de A foram previstas como B)."),
            ("Se a matriz tem 51 amostras e a classe i tem VP=9, FP=10, FN=10, quanto vale o VN?", "51 − 9 − 10 − 10 = **22**."),
            ("Por que a soma da diagonal dividida pelo total é a acurácia?", "A diagonal são os acertos de todas as classes; o total são todas as previsões (slide 22).")])))
    return dict(titulo="Matriz de confusão: VP, VN, FP, FN", sub="Aula 05 — Avaliando modelos preditivos (slides 3–11, 22–24)", steps=steps)

# ======================================================================
# PÁGINA 2 — acurácia, precisão, recall, F1
def page2():
    steps = []
    Mb = [[40, 10], [20, 30]]; Lb = ["Positivo", "Negativo"]; c = cls(Mb, 0)
    steps.append(step("Acurácia (slides 13–14)",
        EQ("acurácia = acertos / total = (VP + VN) / (VP + VN + FP + FN)\nno caso geral: soma da diagonal / soma de todas as células"),
        P("**Slide 14:** Real Positivo → previsto Positivo 40, previsto Negativo 10. Real Negativo → previsto Positivo 20, previsto Negativo 30."),
        MAT(Lb, Mb, {"0,0": "vp", "0,1": "fn", "1,0": "fp", "1,1": "vn"}),
        CALC([("linha Real Positivo, coluna Predito Positivo", "40", "VP = 40"), ("linha Real Positivo, coluna Predito Negativo", "10", "FN = 10"),
              ("linha Real Negativo, coluna Predito Positivo", "20", "FP = 20"), ("linha Real Negativo, coluna Predito Negativo", "30", "VN = 30")]),
        EQ(f"acurácia = (40 + 30) / (40 + 10 + 20 + 30) = 70/100 = {fdec(acc(Mb), 2)}"),
        P("**Pergunta do slide: o impacto de muitos falsos positivos.** Aqui FP = 20: vinte casos negativos foram marcados como positivos. Em um alarme, é irritação e perda de tempo (slide 6). Isso derruba a **precisão**: 40/(40+20) = 0,667, mesmo com recall 0,8. (complemento: a acurácia sozinha mostra 0,70 e esconde essa diferença.)")))
    Mi = [[679, 0], [21, 0]]
    steps.append(step("A armadilha do desbalanceamento (slide 15)",
        P("**Slide 15:** 700 exemplos de teste, 679 da classe A e 21 da classe B. O modelo acerta 97% mesmo errando **todas** da classe B."),
        MAT(["A", "B"], Mi, {"0,0": "vp", "1,0": "fn", "1,1": "vn"}, "(complemento) matriz montada a partir da frase do slide: todo B foi previsto como A."),
        CALC([("diagonal", "679 + 0", "acertos = 679"), ("total", "679 + 21", "n = 700")]),
        EQ(f"acurácia = 679/700 = {fdec(F(679,700))}\nrecall de B = 0/(0+21) = 0\nprecisão de B = 0/(0+0) = 0/0 → indefinida (o modelo nunca previu B)\nrecall macro = (1 + 0)/2 = 0,5"),
        BOX("red", "a acurácia de 97% só diz que o modelo acertou a classe grande. O recall da classe pequena é **0**. Em evento raro, olhe recall e precisão da classe de interesse. (É a mesma ideia da Q1 da prova: acurácia de 96% em evento raro não é confiável.)", "Conclusão:")))
    steps.append(step("Precisão (slide 16)",
        EQ("precisão = VP / (VP + FP)"),
        P("**Pergunta que responde (slide 16):** quando o modelo diz 'Sim', qual a confiança de que é realmente 'Sim'? Priorize quando o **falso positivo é perigoso**. Exemplo do slide: filtro de spam, é pior mandar para o lixo um e-mail importante do chefe (FP) do que deixar passar um spam (FN)."),
        CALC([("célula (classe, classe)", "VP", "numerador"), ("soma da **coluna** Predito = classe", "VP + FP", "denominador: tudo que o modelo chamou de classe")]),
        EQ("slide 14: 40 / (40 + 20) = 40/60 = 0,667"),
        BOX("blue", "precisão olha a **coluna** (o que o modelo previu). Para achar o denominador, some a coluna inteira.", "Memorize:")))
    steps.append(step("Recall ou sensibilidade (slide 17)",
        EQ("recall = VP / (VP + FN)"),
        P("**Pergunta que responde:** dos casos que realmente são da classe, quantos o modelo encontrou? Priorize quando o **falso negativo é caro**: diagnóstico de câncer, fraude bancária (slide 17). O slide diz que falsos negativos diminuem o recall."),
        CALC([("célula (classe, classe)", "VP", "numerador"), ("soma da **linha** Real = classe", "VP + FN", "denominador: todos os casos reais da classe")]),
        EQ("slide 14: 40 / (40 + 10) = 40/50 = 0,800"),
        BOX("blue", "recall olha a **linha** (o que existe de verdade). O denominador é o support da classe.", "Memorize:")))
    steps.append(step("Especificidade (slides 18–19)",
        EQ("especificidade = VN / (VN + FP)"),
        P("É o recall da classe **negativa**: dos casos realmente negativos, quantos o modelo reconheceu como negativos. Slide 18: 'melhor soltar um culpado (FN) do que condenar um inocente (FP)', um modelo cético. Slide 19: o recall é o **caçador** que não quer deixar passar nenhum positivo; a especificidade é o **júri** que não quer condenar nenhum inocente."),
        EQ("slide 14: 30 / (30 + 20) = 30/50 = 0,600"),
        BOX("amber", "a fórmula não está escrita em texto no slide 18; ela confirma-se no slide 25 (especificidade da classe B = 15/(15+3) = 0,83, com VN = 15 e FP = 3).", "De onde vem a fórmula:")))
    P_ = F(2, 3); R_ = F(4, 5); f1 = 2*P_*R_/(P_+R_)
    steps.append(step("F1-score (slides 20 e 25)",
        EQ("F1 = 2 × precisão × recall / (precisão + recall)     (média harmônica)"),
        P("Equilibra precisão e recall. O slide 20 recomenda quando falsos positivos e falsos negativos são **igualmente importantes**."),
        EQ(f"slide 14: P = 2/3 ≈ 0,667 e R = 4/5 = 0,8\nF1 = 2 × 0,667 × 0,8 / (0,667 + 0,8) = {fdec(f1)}"),
        BOX("red", "no slide 25 o F1 da classe B aparece escrito como '2 x ((0.75²)/(0.75²)) = 0,75'. Lido literalmente isso dá 2 × 1 = 2, não 0,75. A notação do slide é **imprecisa** (provável erro de digitação). A conta correta é 2 × (0,75 × 0,75) / (0,75 + 0,75) = 2 × 0,5625 / 1,5 = 0,75, isto é, 2PR/(P+R). Use essa na prova.", "Atenção a um erro do slide:"),
        BOX("blue", "por que média harmônica e não aritmética? Com P = 1,0 e R = 0,1, a média aritmética daria 0,55, mas F1 = 2 × 1 × 0,1 / 1,1 = 0,182. O F1 é puxado para o valor **menor**, então não deixa um modelo 'compensar' recall péssimo com precisão perfeita.", "(complemento)")))
    Mc = [[40, 15], [10, 35]]; cc = cls(Mc, 0)
    steps.append(step("Exemplo completo: previsão do tempo (slide 21)",
        P("**Enunciado:** matriz do slide 21. Calcule acurácia, precisão, recall e F1."),
        MAT(["Choveu", "Não-choveu"], Mc, {"0,0": "vp", "0,1": "fn", "1,0": "fp", "1,1": "vn"}, "Linhas = Real, colunas = Predito (conforme o rótulo girado no slide). Positivo = Choveu."),
        CALC([("célula (Choveu, Choveu)", "40", "VP = 40"), ("linha Choveu, coluna Não-choveu", "15", "FN = 15"),
              ("linha Não-choveu, coluna Choveu", "10", "FP = 10"), ("célula (Não-choveu, Não-choveu)", "35", "VN = 35")]),
        EQ(f"acurácia = (40+35)/100 = {fdec(acc(Mc), 2)}\nprecisão = {ratio_line(40, [40, 10], cc['P'])}\nrecall   = {ratio_line(40, [40, 15], cc['R'])}\nF1       = {f1_line(cc['P'], cc['R'], cc['F1'])}"),
        BOX("blue", "se você ler a matriz transposta, acurácia e F1 não mudam; só precisão e recall trocam de valor (0,727 e 0,800). Por isso declare a orientação.", "Se a orientação estiver ao contrário:")))
    steps.append(step("Casos 0/0 (e a Q3-d da prova)",
        LIST([
            "**Precisão indefinida (0/0):** quando VP + FP = 0. O modelo **nunca previu** aquela classe, então não existe 'confiança' para medir. (Slide 15, classe B.)",
            "**Recall indefinido (0/0):** quando VP + FN = 0. A classe **não aparece** entre os casos reais.",
            "**Especificidade indefinida:** quando VN + FP = 0.",
            "**F1 indefinido:** se precisão ou recall for indefinida, ou se P + R = 0.",
        ]),
        BOX("amber", "o scikit-learn devolve 0 e emite um aviso, com o parâmetro `zero_division`. Em prova escrita, o correto é dizer **indefinida (0/0)** e explicar por quê, como pede a Q3-d.", "(complemento)"),
        EQ("Q3-d: removendo a coluna 'Predito = Alagamento', VP = 0 e FP = 0\nprecisão = 0/(0+0) = 0/0 → indefinida\nrecall = 0/(0+5) = 0")))
    steps.append(step("Quando priorizar cada métrica",
        TAB(["Métrica", "Pergunta", "Priorize quando", "Exemplo do slide"],
            [["Acurácia", "Quantos acertei no total?", "classes balanceadas e custos de erro parecidos", "slides 13–15"],
             ["Precisão", "Quando digo 'Sim', acerto?", "falso positivo é perigoso", "filtro de spam"],
             ["Recall", "Dos 'Sim' reais, achei quantos?", "falso negativo é caro", "câncer, fraude"],
             ["Especificidade", "Dos 'Não' reais, reconheci quantos?", "condenar inocente é grave", "júri, modelo cético"],
             ["F1", "Há equilíbrio entre P e R?", "FP e FN igualmente importantes", "slide 20"]])))
    return dict(titulo="Acurácia, precisão, recall e F1", sub="Aula 05 — Avaliando modelos preditivos (slides 12–21, 25)", steps=steps)

# ======================================================================
# PÁGINA 3 — multiclasse e averaging
def page3():
    steps = []
    m = M23; cs = allcls(m)
    steps.append(step("Acurácia e a matriz do slide 23",
        MAT(L23, m, hl_cells([(i, i) for i in range(3)], "vp"), "Diagonal = acertos."),
        EQ(f"acurácia = soma da diagonal / total = (8 + 9 + 7) / 30 = 24/30 = {fdec(acc(m), 2)}"),
        P("Slide 22: a acurácia é a soma da diagonal principal dividida pelo total de amostras. Ela é global, mas o slide 25 lembra que também pode ser vista **por classe**.")))
    steps.append(step("Insumos one-vs-rest por classe (slide 24)",
        P("Para precisão, recall e F1 de cada classe, tratamos a classe como positiva e o resto como negativo, como na página sobre matriz de confusão."),
        per_class_table(m, L23),
        BOX("blue", "o 'support' é a soma da linha: quantos casos reais a classe tem (10, 12 e 8). Ele será o peso da média ponderada.", "Support:")))
    steps.append(step("Métricas por classe (slide 25)",
        CALC(ovr_calc(m, L23, 1), "Classe B (a que o slide resolve)"),
        EQ(f"precisão B = {ratio_line(9, [9, 3], cs[1]['P'])}\nrecall B   = {ratio_line(9, [9, 3], cs[1]['R'])}\nespec. B   = {ratio_line(15, [15, 3], cs[1]['S'])}\nF1 B       = {f1_line(cs[1]['P'], cs[1]['R'], cs[1]['F1'])}"),
        P("O slide mostra 0,75 / 0,75 / 0,83 / 0,75 para B, e **bate**. Para as outras classes:"),
        TAB(["Classe", "Precisão", "Recall", "Especificidade", "F1"], [[L23[i], fdec(c['P']), fdec(c['R']), fdec(c['S']), fdec(c['F1'])] for i, c in enumerate(cs)]),
        BOX("red", "no slide o F1 aparece como '2 x ((0.75²)/(0.75²))'. A conta correta é 2PR/(P+R). Veja a página de acurácia, precisão, recall e F1.", "Notação imprecisa:")))
    mp, mr, mf = macro(m, "P"), macro(m, "R"), macro(m, "F1")
    steps.append(step("Macro-average (slide 26)",
        P("**Macro:** média aritmética simples dos valores de cada classe. Trata a classe minoritária com o **mesmo peso** da majoritária."),
        EQ(f"macro-precisão = (P_A + P_B + P_C)/3 = ({fdec(cs[0]['P'])} + {fdec(cs[1]['P'])} + {fdec(cs[2]['P'])})/3 = {fdec(mp)}\nmacro-recall   = ({fdec(cs[0]['R'])} + {fdec(cs[1]['R'])} + {fdec(cs[2]['R'])})/3 = {fdec(mr)}\nmacro-F1       = ({fdec(cs[0]['F1'])} + {fdec(cs[1]['F1'])} + {fdec(cs[2]['F1'])})/3 = {fdec(mf)}"),
        BOX("amber", "a macro-F1 do scikit-learn é a média dos F1 de cada classe. Não é o F1 calculado a partir da macro-precisão e do macro-recall. Aqui os dois são parecidos, mas em geral diferem.", "(complemento)")))
    wp, wr, wf = weighted(m, "P"), weighted(m, "R"), weighted(m, "F1")
    steps.append(step("Weighted-average (slide 26)",
        P("**Ponderada:** média ponderada pelo número de exemplos de cada classe (support)."),
        CALC([("soma da linha A", "8 + 2 + 0", "10"), ("soma da linha B", "2 + 9 + 1", "12"), ("soma da linha C", "0 + 1 + 7", "8"), ("total", "10 + 12 + 8", "30")], "De onde vêm os pesos"),
        EQ(f"weighted-precisão = (P_A × 10 + P_B × 12 + P_C × 8)/30 = ({fdec(cs[0]['P'])}×10 + {fdec(cs[1]['P'])}×12 + {fdec(cs[2]['P'])}×8)/30 = {fdec(wp)}\nweighted-recall   = {fdec(wr)}\nweighted-F1       = {fdec(wf)}"),
        BOX("blue", "o slide usa exatamente esta fórmula: (P_A × 10 + P_B × 12 + P_C × 8)/30. (complemento) O recall ponderado é **sempre igual à acurácia**, porque recall_i × support_i = VP_i e a soma dos VP é a diagonal. Aqui: 0,800 = 24/30.", "Confere com o slide:")))
    steps.append(step("Micro-average e a acurácia (slide 22)",
        P("**Micro** (slide 22: 'agrega todos os acertos globais'): soma os VP, FP e FN de **todas** as classes e só então calcula."),
        EQ(f"micro-precisão = ΣVP/(ΣVP + ΣFP) = 24/(24 + 6) = {fdec(micro_p(m), 2)}\nmicro-recall   = ΣVP/(ΣVP + ΣFN) = 24/(24 + 6) = {fdec(micro_r(m), 2)}"),
        BOX("emerald", "em classificação em que cada amostra tem **uma** classe, ΣFP = ΣFN = número de erros (6), porque cada erro é um FP de uma classe e um FN de outra. Então micro-precisão = micro-recall = micro-F1 = **acurácia**. Por isso, no scikit-learn, micro e acurácia coincidem.", "Resultado importante (complemento):")))
    Mi = [[679, 0], [21, 0]]
    steps.append(step("Quando macro, micro e ponderada divergem (slide 15)",
        P("Use a matriz do slide 15 (700 amostras, 679 de A e 21 de B, todo B previsto como A):"),
        EQ(f"recall A = 679/679 = 1,000        recall B = 0/21 = 0,000\nmacro-recall    = (1 + 0)/2 = 0,500\nweighted-recall = (1 × 679 + 0 × 21)/700 = {fdec(F(679,700))}\nmicro-recall    = 679/700 = {fdec(F(679,700))}\nprecisão B = 0/0 → macro-precisão fica indefinida"),
        BOX("blue", "**macro** grita que a classe minoritária foi ignorada (0,5). **weighted e micro** escondem isso (0,97). Em dados desbalanceados, relate a macro junto com o recall por classe.", "Leitura:")))
    Mir = [[10, 0, 0], [0, 9, 1], [0, 0, 10]]
    steps.append(step("Verificando o exemplo do slide 31 (Iris, scikit-learn)",
        P("O slide 31 mostra `average='macro'` e a matriz abaixo (classes 0, 1, 2; os nomes não aparecem no slide)."),
        MAT(["0", "1", "2"], Mir, hl_cells([(i, i) for i in range(3)], "vp")),
        EQ(f"acurácia = 29/30 = {fdec(acc(Mir))}\nmacro-precisão = (10/10 + 9/9 + 10/11)/3 = {fdec(macro(Mir,'P'))}\nmacro-recall   = (10/10 + 9/10 + 10/10)/3 = {fdec(macro(Mir,'R'))}\nmacro-F1       = {fdec(macro(Mir,'F1'))}"),
        P("O slide não mostra o resultado numérico; os valores acima são o que o código do slide imprimiria (calculados aqui, (complemento).)")))
    steps.append(step("Erros típicos",
        LIST([
            "Usar média **simples** quando a questão pede ponderada, ou o contrário. Confira o nome: macro = simples, weighted = pesos pelo support.",
            "Usar como peso o número de **previsões** (soma da coluna) em vez do support (soma da **linha**).",
            "Esquecer que a macro-precisão fica **indefinida** se alguma classe nunca foi prevista.",
            "Achar que micro e acurácia diferem: no caso de uma classe por amostra, são iguais.",
            "Escrever a F1 como 2 × (P²/P²): a fórmula certa é 2PR/(P+R).",
        ])))
    return dict(titulo="Métricas multiclasse: macro, micro e ponderada", sub="Aula 05 — Avaliando modelos preditivos (slides 22–26, 31)", steps=steps)
