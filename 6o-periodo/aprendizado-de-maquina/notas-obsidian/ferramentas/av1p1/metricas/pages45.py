import math
from collections import Counter
from lib import *
from pages123 import pairs_table, M23

def macro0(M, key):
    cs = allcls(M); vals = [c[key] if c[key] is not None else F(0) for c in cs]
    return sum(vals, F(0)) / len(vals)

def dsigned(x):
    s = f"{float(x):+.3f}".replace(".", ",")
    return s

# ---------------- blocos de métricas reutilizáveis ----------------
def binary_metric_blocks(M, labels, pos=0):
    c = cls(M, pos); L = labels[pos]
    k = len(M)
    calc = CALC(ovr_calc(M, labels, pos) if k > 2 else [
        (f"célula (linha {L}, coluna {L})", f"M[{pos+1},{pos+1}]", f"VP = {c['vp']}"),
        (f"resto da coluna Predito = {L}", str(c['fp']), f"FP = {c['fp']}"),
        (f"resto da linha Real = {L}", str(c['fn']), f"FN = {c['fn']}"),
        ("a outra célula (a que não está na linha nem na coluna)", str(c['vn']), f"VN = {c['vn']}")])
    eq = EQ(f"acurácia = (VP+VN)/n = ({c['vp']}+{c['vn']})/{tot(M)} = {fstr(F(c['vp']+c['vn'], tot(M)))} = {fdec(acc(M))}\n"
            f"precisão = {ratio_line(c['vp'], [c['vp'], c['fp']], c['P'])}\n"
            f"recall   = {ratio_line(c['vp'], [c['vp'], c['fn']], c['R'])}\n"
            f"F1       = {f1_line(c['P'], c['R'], c['F1'])}")
    return [calc, eq]

def multi_metric_blocks(M, labels):
    cs = allcls(M); n = tot(M)
    sup = [c["sup"] for c in cs]
    eq = EQ(f"acurácia = diagonal/n = ({' + '.join(str(M[i][i]) for i in range(len(M)))}) / {n} = {fstr(acc(M))} = {fdec(acc(M))}\n"
            f"recall macro    = ({' + '.join(fdec(c['R']) for c in cs)})/{len(cs)} = {fdec(macro(M,'R'))}\n"
            f"recall micro    = ΣVP/(ΣVP+ΣFN) = {sum(c['vp'] for c in cs)}/{sum(c['vp']+c['fn'] for c in cs)} = {fdec(micro_r(M))}  (igual à acurácia)\n"
            f"recall weighted = ({' + '.join(fdec(c['R'])+'×'+str(c['sup']) for c in cs)})/{n} = {fdec(weighted(M,'R'))}")
    return [per_class_table(M, labels), eq]

# ---------------- exercício a partir de listas ----------------
def ex_lists(title, enun, real, pred, labels, pos=None, nota_pos=None, extra=None):
    M = build_matrix(real, pred, labels)
    steps = [step("Enunciado e dados", P(enun), pairs_table(real, pred, pos=labels[pos] if pos is not None else None)
                  if True else None)]
    if nota_pos: steps[0]["blocks"].insert(1, BOX("amber", nota_pos, "Classe positiva (complemento):"))
    hlm = {f"{r},{c}": k for r, row in enumerate(M) for c, k in enumerate(["vn"]*len(M))} if False else {}
    if pos is not None and len(labels) == 2:
        other = 1 - pos
        hl = {f"{pos},{pos}": "vp", f"{pos},{other}": "fn", f"{other},{pos}": "fp", f"{other},{other}": "vn"}
    else:
        hl = hl_cells([(i, i) for i in range(len(labels))], "vp")
    steps.append(step("Monte a matriz (linhas = Real, colunas = Predito)", MAT(labels, tolist(M), hl, "Cada linha da tabela de pares soma 1 na célula (Real, Predito)."), P(f"Conferência: soma de todas as células = {tot(M)} = número de amostras.")))
    if len(labels) == 2:
        steps.append(step("VP, FP, FN, VN e as métricas", *binary_metric_blocks(M, labels, pos if pos is not None else 0)))
    else:
        steps.append(step("Métricas por classe e médias", *multi_metric_blocks(M, labels)))
    if extra: steps.append(step("Interpretação", *extra))
    return dict(id=title[:1], title=title, steps=steps)

# ---------------- exercício a partir de matriz pronta ----------------
def ex_matrix(title, enun, M, labels, pos=0, extra=None, nota=None):
    steps = [step("Enunciado e dados", P(enun), MAT(labels, M, {f"{pos},{pos}": "vp", f"{pos},{1-pos}": "fn", f"{1-pos},{pos}": "fp", f"{1-pos},{1-pos}": "vn"}, nota))]
    steps.append(step("VP, FP, FN, VN e as métricas", *binary_metric_blocks(M, labels, pos)))
    if extra: steps.append(step("Interpretação", *extra))
    return dict(title=title, steps=steps)

# ---------------- KNN (slide 29) ----------------
def knn_exercise():
    train = [((F("1.0"), 2), "Solitário"), ((F("1.5"), 8), "Social"), ((F("0.8"), 1), "Solitário"), ((F("1.7"), 9), "Social"), ((F("2.0"), 10), "Alerta"), ((F("1.6"), 9), "Social")]
    test = [((F("1.9"), 10), "Alerta"), ((F("1.4"), 8), "Social"), ((F("1.0"), 2), "Solitário")]
    classes = ["Solitário", "Social", "Alerta"]
    def dist(a, b): return math.sqrt(float((a[0]-b[0])**2 + (a[1]-b[1])**2))
    def predict(x, k):
        ds = sorted((dist(x, t), i, l) for i, (t, l) in enumerate(train))
        assert ds[k-1][0] < (ds[k][0] if k < len(ds) else 1e9) or k >= len(ds), "empate na fronteira"
        votes = Counter(l for _, _, l in ds[:k]); top = votes.most_common()
        assert len(top) == 1 or top[0][1] > top[1][1], "empate de votos"
        return top[0][0], ds
    steps = []
    steps.append(step("Enunciado e dados (slide 29)",
        P("Três classes de animais pela velocidade (m/s) e pela frequência de vocalização (vezes/h). Usar KNN com k = 3: distâncias, classificação dos 3 de teste, matriz de confusão, métricas e discussão (k = 1 e k = 5)."),
        TAB(["#", "Velocidade", "Vocalizações", "Classe"], [[f"t{i+1}", str(x[0]).replace(".", ","), str(x[1]), l] for i, (x, l) in enumerate(train)], "Treino"),
        TAB(["#", "Velocidade", "Vocalizações", "Classe verdadeira"], [[f"x{i+1}", str(x[0]).replace(".", ","), str(x[1]), l] for i, (x, l) in enumerate(test)], "Teste")))
    # distances
    for i, (x, real) in enumerate(test):
        pred3, ds = predict(x, 3)
        rows = []
        for rank, (d_, j, l) in enumerate(ds, 1):
            tj, _ = train[j]
            rows.append([f"t{j+1} ({l})", f"√(({x[0]}−{tj[0]})² + ({x[1]}−{tj[1]})²)".replace(".", ","), f"{d_:.4f}".replace(".", ","), str(rank)])
        steps.append(step(f"Distâncias do teste x{i+1} = ({str(x[0]).replace('.', ',')}; {x[1]}), real: {real}",
            TAB(["Treino", "Conta", "Distância", "Posição"], rows),
            P(f"**k = 3:** vizinhos {', '.join(l for _, _, l in ds[:3])} → voto **{pred3}**" + (" (acerto)" if pred3 == real else f" (**erro**: o real era {real})"))))
    preds = [predict(x, 3)[0] for x, _ in test]; reals = [r for _, r in test]
    M = build_matrix(reals, preds, classes); cs = allcls(M)
    steps.append(step("Matriz de confusão e métricas (k = 3)",
        MAT(classes, tolist(M), hl_cells([(i, i) for i in range(3)], "vp")),
        per_class_table(M, classes),
        EQ(f"acurácia = {diag(M)}/{tot(M)} = {fdec(acc(M))}\n"
           f"precisão por classe: Solitário {fdec(cs[0]['P'])}, Social {fdec(cs[1]['P'])}, Alerta {fdec(cs[2]['P'])} (0/0: nunca foi prevista)\n"
           f"recall (sensibilidade): {fdec(cs[0]['R'])}, {fdec(cs[1]['R'])}, {fdec(cs[2]['R'])} → macro = {fdec(macro(M,'R'))}\n"
           f"macro-precisão e macro-F1: indefinidas se Alerta ficar 0/0; com a convenção zero_division=0 do scikit-learn: {fdec(macro0(M,'P'))} e {fdec(macro0(M,'F1'))}"),
        BOX("amber", "o slide pede 'acurácia, precisão, sensibilidade e F1' sem dizer a média. Aqui reportamos por classe e a média macro, com a convenção de zero indicada como complemento.", "(complemento)")))
    res = {k: [predict(x, k)[0] for x, _ in test] for k in (1, 3, 5)}
    rows = [[f"k = {k}", ", ".join(res[k]), f"{sum(p == r for p, r in zip(res[k], reals))}/3", fdec(F(sum(p == r for p, r in zip(res[k], reals)), 3))] for k in (1, 3, 5)]
    steps.append(step("Discussão: onde errou, por quê, e k = 1 e k = 5",
        TAB(["k", "Previsões para x1, x2, x3", "Acertos", "Acurácia"], rows),
        LIST([
            "**Qual errou (k = 3):** x1 (real Alerta) foi classificado como Social. Seus três vizinhos são t5 (Alerta, distância 0,1) e dois Sociais (distâncias 1,02 e 1,04). Dois votos a um.",
            "**Causa principal (complemento):** a classe Alerta tem **um único** exemplo de treino. Com k ≥ 3, para vencer a votação seria preciso ao menos 2 vizinhos Alerta, o que é impossível. Com esse treino, o KNN com k ≥ 3 nunca prevê Alerta.",
            "**Escala:** a vocalização (1 a 10) domina a distância sobre a velocidade (0,8 a 2,0). Padronizar as variáveis é boa prática (Aula 03, slide 21), mas aqui, calculado, **não muda** as previsões para k = 3, porque a causa é a falta de exemplos da classe.",
            "**k = 1** acerta os três neste teste; **k = 5** acerta só 1 de 3 (o k grande suaviza demais e deixa a classe majoritária vencer). Isso confirma a Aula 03: k muito pequeno ou muito grande é ruim; o valor se escolhe por busca em grade com validação cruzada.",
            "**Estratégias:** coletar mais exemplos de Alerta, padronizar os atributos, usar validação cruzada para escolher k, e pesar os votos pela distância (complemento).",
        ])))
    return dict(title="Slide 29: KNN com k = 3 e métricas", steps=steps)

# ---------------- PÁGINA 4 ----------------
def page4():
    formulas = TAB(["Termo", "Fórmula", "De onde pegar (matriz Real × Predito)", "Slide"], [
        ["VP", "M[i][i]", "célula da diagonal da classe i", "23"],
        ["FP", "Σ coluna i − VP", "somar a **coluna** Predito = i, tirar a diagonal", "23"],
        ["FN", "Σ linha i − VP", "somar a **linha** Real = i, tirar a diagonal", "23"],
        ["VN", "n − VP − FP − FN", "todas as células fora da linha e da coluna de i", "23–24"],
        ["Acurácia", "Σ diagonal / n", "diagonal e total da matriz inteira", "13, 22"],
        ["Precisão", "VP / (VP + FP)", "numerador: diagonal; denominador: soma da coluna", "16, 25"],
        ["Recall (sensibilidade)", "VP / (VP + FN)", "numerador: diagonal; denominador: soma da linha (support)", "17, 25"],
        ["Especificidade", "VN / (VN + FP)", "VN e FP da mesma classe i", "18, 25"],
        ["F1", "2·P·R / (P + R)", "P e R da **mesma** classe", "20, 25"],
        ["Macro", "(v₁ + v₂ + … + v_k) / k", "valor de cada classe, média simples", "22, 26"],
        ["Weighted", "Σ (v_i × support_i) / n", "support_i = soma da linha i", "26"],
        ["Micro", "ΣVP / (ΣVP + ΣFP)", "somar VP, FP e FN de todas as classes antes; = acurácia", "22"],
    ], "Para toda classe: VP + FP + FN + VN = n.")
    presets = [
        dict(nome="Slide 23 (A,B,C)", labels=["A", "B", "C"], M=M23),
        dict(nome="Q3 PDF", labels=Q3["pdf"]["labels"], M=Q3["pdf"]["M"]),
        dict(nome="Q3 versão A", labels=Q3["A"]["labels"], M=Q3["A"]["M"]),
        dict(nome="Q3 versão B", labels=Q3["B"]["labels"], M=Q3["B"]["M"]),
        dict(nome="Slide 14", labels=["Positivo", "Negativo"], M=[[40, 10], [20, 30]]),
        dict(nome="Slide 21", labels=["Choveu", "Não-choveu"], M=[[40, 15], [10, 35]]),
    ]
    exs = []
    exs.append(ex_lists("1 · Slide 11: fraude (binária)", "Real `N N F N F F N N F F`, Predito `N F F N N F N N F N`. Construa a matriz e identifique VP, VN, FP e FN (e calcule as métricas).",
        "N N F N F F N N F F".split(), "N F F N N F N N F N".split(), ["F", "N"], pos=0,
        nota_pos="o slide não diz qual é a positiva; usamos Fraude (F).",
        extra=[P("Em fraude, o FN (fraude não detectada) costuma custar mais que o FP (investigar um alarme falso), então o **recall** é a métrica a vigiar (slide 17).")]))
    real2 = "A A B B C C C A B C".split(); pred2 = "A B B C C B A A B C".split()
    exs.append(ex_lists("2 · Slide 11: três classes", "Real `A A B B C C C A B C`, Predito `A B B C C B A A B C`. Construa a matriz; diga quantos acertos, qual classe teve mais erros e a principal confusão.",
        real2, pred2, ["A", "B", "C"],
        extra=[P("Acertos: 6 de 10. A classe C tem 2 erros como classe real (C→B e C→A). Não há confusão dominante: as quatro células fora da diagonal diferentes de zero valem 1 (empate). Declare o empate em vez de escolher.")]))
    exs.append(ex_matrix("3 · Slide 14: acurácia e FP", "Matriz: Real Positivo → 40 e 10; Real Negativo → 20 e 30. Identifique TP, FP, TN, FN e explique o impacto de muitos FP.",
        [[40, 10], [20, 30]], ["Positivo", "Negativo"], 0,
        extra=[P("FP = 20: vinte negativos marcados como positivos. A precisão cai para 40/60 = 0,667 enquanto a acurácia (0,70) não mostra isso. Se o alarme toca sem fogo, o custo é irritação e perda de tempo (slide 6).")]))
    exs.append(ex_matrix("4 · Slide 21: previsão do tempo", "Matriz do slide 21 (linhas = Real, colunas = Predito; Positivo = Choveu). Calcule acurácia, precisão, recall e F1.",
        [[40, 15], [10, 35]], ["Choveu", "Não-choveu"], 0,
        nota="Orientação lida do rótulo girado no slide; se estiver invertida, precisão e recall trocam (0,727 e 0,800), acurácia e F1 não mudam.",
        extra=[P("Um modelo de chuva que perde 15 dias de chuva (FN) pode ser pior do que um que avisa chuva em 10 dias secos (FP). Aqui recall 0,727 < precisão 0,800.")]))
    real5 = "Sim Sim Não Sim Não Não Não Sim Sim Não".split()
    # slide 27: tabela cliente real/previsto
    reais = ["Sim", "Sim", "Não", "Sim", "Não", "Não", "Não", "Sim", "Sim", "Não"]
    prevs = ["Sim", "Não", "Não", "Sim", "Sim", "Não", "Não", "Não", "Sim", "Não"]
    exs.append(ex_lists("5 · Slide 27: cancelamento", "10 clientes (Real/Previsto na tabela do slide). Monte a matriz 2×2 e calcule acurácia, precisão, recall e F1.",
        reais, prevs, ["Sim", "Não"], pos=0, nota_pos="o evento de interesse é cancelar, então Sim = positivo.",
        extra=[P("Recall 3/5 = 0,6: o modelo deixa passar 2 de cada 5 cancelamentos (FN). Precisão 3/4 = 0,75: de 4 alertas de cancelamento, 3 estavam certos.")]))
    fr_real = ["Maçã", "Banana", "Laranja", "Maçã", "Laranja", "Banana", "Maçã", "Laranja", "Banana", "Maçã", "Laranja", "Banana"]
    fr_pred = ["Maçã", "Banana", "Banana", "Laranja", "Laranja", "Maçã", "Maçã", "Banana", "Banana", "Maçã", "Laranja", "Laranja"]
    exs.append(ex_lists("6 · Slide 28: frutas (3×3)", "12 amostras de Maçã, Banana e Laranja. Matriz 3×3, acurácia geral e comparação dos recalls macro, micro e ponderado.",
        fr_real, fr_pred, ["Maçã", "Banana", "Laranja"],
        extra=[P("As três classes têm o mesmo support (4 cada), então recall macro = ponderado = micro = acurácia = 7/12 = 0,583. Os três só se separam quando as classes têm tamanhos diferentes (slide 15).")]))
    exs.append(knn_exercise())
    return dict(titulo="Cálculo completo de métricas de classificação", sub="Aula 05 — fórmulas, de onde pegar cada termo, calculadora e exercícios dos slides 11, 14, 21, 27, 28 e 29",
                formulas=formulas, presets=presets, exs=exs)

PAGE4_APP = r"""
function Calculator({ presets }) {
  const [pi, setPi] = useState(1);
  const [M, setM] = useState(presets[1].M.map(r => r.slice()));
  const labels = presets[pi].labels;
  const load = (i) => { setPi(i); setM(presets[i].M.map(r => r.slice())); };
  const setCell = (r, c, v) => {
    const n = Math.max(0, Math.floor(Number(v) || 0));
    setM(M.map((row, i) => row.map((x, j) => (i === r && j === c) ? n : x)));
  };
  const m = computeMetrics(M);
  return (
    <div className="border border-neutral-300 rounded-xl p-5 bg-white mb-6">
      <h2 className="text-lg font-bold mb-2">Calculadora (edite as células)</h2>
      <div className="flex flex-wrap gap-2 mb-3">
        {presets.map((p, i) => (
          <button key={i} onClick={() => load(i)} className={"px-3 py-1 rounded text-sm font-semibold " + (i === pi ? "bg-indigo-700 text-white" : "bg-neutral-200 hover:bg-neutral-300")}>{p.nome}</button>
        ))}
      </div>
      <table className="text-sm border border-neutral-300 border-collapse mb-3">
        <thead><tr>
          <th className="p-2 border border-neutral-300 bg-neutral-100 text-xs text-left">Real ↓ / Predito →</th>
          {labels.map((l, j) => <th key={j} className="p-2 border border-neutral-300 bg-neutral-100">{l}</th>)}
        </tr></thead>
        <tbody>
          {M.map((row, i) => (
            <tr key={i}>
              <th className="p-2 border border-neutral-300 bg-neutral-100 text-left">{labels[i]}</th>
              {row.map((v, j) => (
                <td key={j} className={"border border-neutral-300 " + (i === j ? "bg-emerald-100" : "")}>
                  <input type="number" min="0" value={v} onChange={e => setCell(i, j, e.target.value)} className="w-16 p-1 text-center font-mono bg-transparent" />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="text-sm font-mono mb-2">n = {m.n} · acurácia = {m.classes.reduce((a, c) => a + c.vp, 0)}/{m.n} = {f3(m.acc)}</p>
      <Table head={["Classe", "VP", "FP", "FN", "VN", "Precisão", "Recall", "Espec.", "F1", "Support"]}
        rows={m.classes.map((c, i) => [labels[i], c.vp, c.fp, c.fn, c.vn,
          c.P === null ? "0/0" : c.vp + "/" + (c.vp + c.fp) + " = " + f3(c.P),
          c.R === null ? "0/0" : c.vp + "/" + (c.vp + c.fn) + " = " + f3(c.R),
          f3(c.S), f3(c.F1), c.sup])} />
      <p className="text-sm font-mono">macro: P = {f3(m.macro.P)} · R = {f3(m.macro.R)} · F1 = {f3(m.macro.F1)}</p>
      <p className="text-sm font-mono">weighted: P = {f3(m.weighted.P)} · R = {f3(m.weighted.R)} · F1 = {f3(m.weighted.F1)}</p>
      <p className="text-sm font-mono">micro (= acurácia): {f3(m.acc)}</p>
      <p className="text-xs text-neutral-500 mt-2">"indefinida" significa divisão 0/0 (classe nunca prevista ou ausente nos casos reais).</p>
    </div>
  );
}
const WIDGETS = {};
function App() {
  const [ex, setEx] = useState(0);
  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold text-indigo-950 mb-1">{DATA.titulo}</h1>
      <p className="text-sm text-neutral-600 mb-6">{DATA.sub}</p>
      <div className="border border-neutral-300 rounded-xl p-5 bg-white mb-6">
        <h2 className="text-lg font-bold mb-2">Fórmula → de onde pegar cada termo</h2>
        <Table head={DATA.formulas.head} rows={DATA.formulas.rows} caption={DATA.formulas.caption} />
      </div>
      <Calculator presets={DATA.presets} />
      <h2 className="text-lg font-bold mb-2">Exercícios resolvidos passo a passo</h2>
      <div className="flex flex-wrap gap-2 mb-3">
        {DATA.exs.map((e, i) => (
          <button key={i} onClick={() => setEx(i)} className={"px-3 py-1 rounded text-sm font-semibold " + (i === ex ? "bg-indigo-700 text-white" : "bg-neutral-200 hover:bg-neutral-300")}>{e.title}</button>
        ))}
      </div>
      <StepsView key={ex} steps={DATA.exs[ex].steps} widgets={WIDGETS} />
    </div>
  );
}
"""

# ---------------- PÁGINA 5: gabarito Q3 ----------------
def q3_steps(key, evid, counter):
    v = Q3[key]; M, labels, t, u = v["M"], v["labels"], v["t"], v["u"]
    T, U = labels[t], labels[u]; k = len(M); n = tot(M)
    c = cls(M, t); cs = allcls(M)
    steps = []
    # 0
    steps.append(step("Enunciado e o que o professor cobra",
        P(f"**Questão 3 (1,5 ponto).** Matriz de confusão (linhas = Real, colunas = Predito) com as classes {', '.join(labels)}. Itens: (a) 0,4 · (b) 0,4 · (c) 0,4 · (d) 0,3."),
        MAT(labels, M, hl_cells([(i, i) for i in range(k)], "vp"), f"Diagonal = acertos ({diag(M)} de {n})."),
        BOX("red", "na AV1 Parte 1 o professor escreveu 'Não demonstrado como chegou a esta resposta!'. Em **todo** item: (1) fórmula, (2) substituição com os números da matriz, (3) resultado, (4) uma frase de interpretação.", "Regra de ouro:"),
        P(f"Classe de interesse nos itens a, b e d: **{T}** (a) e **{U}** (d). O item c envolve os erros entre **{T}** e **{U}**.")))
    # a
    FPs = [(labels[r], M[r][t]) for r in range(k) if r != t]; FNs = [(labels[cc], M[t][cc]) for cc in range(k) if cc != t]
    worst = min(range(k), key=lambda i: cs[i]["F1"])
    assert worst == t
    pior = 'nas três métricas ' if all(c[m_] == min(x[m_] for x in cs) for m_ in ('P', 'R', 'F1')) else 'no F1 '
    steps.append(step(f"Item (a): precisão, recall e F1 de {T}",
        P(f"**O que este item pede:** as três métricas da classe {T} (tratada como positiva, one-vs-rest) e uma comparação com as outras classes."),
        CALC(ovr_calc(M, labels, t)),
        EQ(f"precisão = VP/(VP+FP) = {ratio_line(c['vp'], [c['vp'], c['fp']], c['P'])}\n"
           f"recall   = VP/(VP+FN) = {ratio_line(c['vp'], [c['vp'], c['fn']], c['R'])}\n"
           f"F1       = 2PR/(P+R)  = {f1_line(c['P'], c['R'], c['F1'])}"),
        P(f"**Comparação com as demais classes:**"),
        TAB(["Classe", "Precisão", "Recall", "F1"], [[labels[i], f"{x['vp']}/{x['vp']+x['fp']} = {fdec(x['P'])}", f"{x['vp']}/{x['vp']+x['fn']} = {fdec(x['R'])}", fdec(x['F1'])] for i, x in enumerate(cs)]),
        BOX("emerald", f"{T} é a **pior** classe {pior}(F1 {fdec(c['F1'])}). Precisão = recall = F1 porque FP = FN = {c['fp']} (quando VP+FP = VP+FN as duas frações são iguais, e a média harmônica de dois números iguais é o próprio número). "
            f"Os {c['fp']} FP vêm de {' e '.join(f'{n_} casos reais de {l}' for l, n_ in FPs if n_)}, todos previstos como {T}; os {c['fn']} FN são casos reais de {T} previstos como {' e '.join(f'{l} ({n_})' for l, n_ in FNs if n_)}.", "Resposta:")))
    # b
    N, x = q3_b(M, t, u); c2 = cls(N, t)
    dP = c2["P"] - c["P"]; dR = c2["R"] - c["R"]
    steps.append(step(f"Item (b): metade dos {T} previstos como {U} passam a ser acertos",
        P(f"**O que este item pede:** mover metade dos casos reais de {T} que hoje caem em {U} para a coluna {T} e recalcular precisão e recall de {T}. Metade de {M[t][u]} é **{x}**."),
        MAT(labels, N, {f"{t},{t}": "used", f"{t},{u}": "used"}, f"Matriz nova: a célula ({T}, {U}) passou de {M[t][u]} para {N[t][u]} e a célula ({T}, {T}) de {M[t][t]} para {N[t][t]}."),
        CALC([(f"célula ({T}, {T}) nova", f"{M[t][t]} + {x}", f"VP = {c2['vp']}"),
              (f"coluna Predito = {T}, sem a diagonal (não mudou)", " + ".join(str(N[r][t]) for r in range(k) if r != t), f"FP = {c2['fp']}"),
              (f"linha Real = {T}, sem a diagonal", " + ".join(str(N[t][cc]) for cc in range(k) if cc != t), f"FN = {c2['fn']}")]),
        EQ(f"precisão = {ratio_line(c2['vp'], [c2['vp'], c2['fp']], c2['P'])}     (antes: {fdec(c['P'])}, variação {dsigned(dP)})\n"
           f"recall   = {ratio_line(c2['vp'], [c2['vp'], c2['fn']], c2['R'])}     (antes: {fdec(c['R'])}, variação {dsigned(dR)})"),
        BOX("emerald", f"O **{'recall' if dR > dP else 'precisão'}** teve o maior aumento ({dsigned(max(dR, dP))} contra {dsigned(min(dR, dP))}). "
            f"Justificativa: o numerador (VP) sobe {x} nas duas. No recall, o denominador é o total real da classe ({c['vp'] + c['fn']}) e **não muda**; na precisão, o denominador é o total previsto como {T}, que **cresce {x}** (de {c['vp'] + c['fp']} para {c2['vp'] + c2['fp']}), porque os casos movidos entram na coluna {T}. Aqui, o denominador fixo do recall e o denominador crescente da precisão explicam por que o recall sobe mais.", "Resposta:")))
    # c
    C = q3_c(M, t, u); csC = allcls(C)
    mp0, mp1 = macro(M, "P"), macro(C, "P"); a0, a1 = acc(M), acc(C)
    dA, dM = a1 - a0, mp1 - mp0
    corrigidos = M[t][u] + M[u][t]
    steps.append(step(f"Item (c): corrigir todos os erros entre {T} e {U}",
        P(f"**O que este item pede:** zerar as duas células de confusão ({T}→{U} e {U}→{T}), jogando esses casos na diagonal, e recalcular acurácia global e precisão macro antes e depois."),
        MAT(labels, C, {f"{t},{t}": "used", f"{u},{u}": "used", f"{t},{u}": "gone", f"{u},{t}": "gone"}, f"Matriz nova: {M[t][u]} casos de ({T}, {U}) foram para ({T}, {T}); {M[u][t]} casos de ({U}, {T}) foram para ({U}, {U}). O total continua {n}."),
        EQ(f"acurácia antes  = diagonal/n = ({' + '.join(str(M[i][i]) for i in range(k))})/{n} = {fstr(a0)} = {fdec(a0)}\n"
           f"acurácia depois = ({' + '.join(str(C[i][i]) for i in range(k))})/{n} = {fstr(a1)} = {fdec(a1)}     variação {dsigned(dA)}   (= {corrigidos}/{n})"),
        TAB(["Classe", "Precisão antes", "Precisão depois"], [[labels[i], f"{cs[i]['vp']}/{cs[i]['vp']+cs[i]['fp']} = {fdec(cs[i]['P'])}", f"{csC[i]['vp']}/{csC[i]['vp']+csC[i]['fp']} = {fdec(csC[i]['P'])}"] for i in range(k)]),
        EQ(f"precisão macro antes  = ({' + '.join(fdec(x['P']) for x in cs)})/{k} = {fdec(mp0)}\n"
           f"precisão macro depois = ({' + '.join(fdec(x['P']) for x in csC)})/{k} = {fdec(mp1)}     variação {dsigned(dM)}"),
        BOX("emerald", f"Nesta matriz, **{'a acurácia' if dA > dM else 'a precisão macro'}** teve o maior aumento ({dsigned(max(dA, dM))} contra {dsigned(min(dA, dM))}).", "Resposta (primeiro ponto):"),
        H("Segundo ponto: essa relação vale para qualquer matriz?"),
        P("**Não: depende dos valores.** A acurácia é uma média **ponderada pelo número de amostras** (cada erro corrigido soma 1/n). A precisão macro é uma média **simples entre classes**: uma classe pequena com precisão baixa que passa a 100% puxa muito a média, mesmo valendo poucas amostras."),
        TAB(["Versão", "Δ acurácia", "Δ precisão macro", "Quem sobe mais"], evid, "Mesma questão, mesmo tipo de correção, três matrizes diferentes: o resultado se **inverte** entre elas."),
        P(f"**Contraexemplo extremo** (calculado): {counter['M']} → {counter['C']}. A acurácia sobe {counter['dA']} e a precisão macro sobe {counter['dP']}; a classe pequena passa de precisão 0 para 1."),
        BOX("amber", "na prova, não basta dizer 'depende': mostre dois números (ou duas matrizes) em que a ordem muda, ou o argumento de pesos (amostras × classes).", "Para ganhar os pontos:")))
    # d
    D = q3_d(M, u); rowU = D[u]; fnU = sum(rowU)
    cU = cls(M, u)
    steps.append(step(f"Item (d): remover a coluna 'Predito = {U}'",
        P(f"**O que este item pede:** retirar do teste todos os casos que o modelo previu como {U} (a coluna inteira) e recalcular precisão e recall da classe {U}. Uma das duas deixa de existir."),
        MAT(labels, M, {**{f"{r},{u}": "gone" for r in range(k)}}, f"Coluna {U} riscada: contém os {cU['vp']} acertos de {U} (VP) e os {cU['fp']} FP dessa classe."),
        CALC([(f"célula ({U}, {U}) (estava na coluna removida)", "removida", "VP = 0"),
              (f"coluna Predito = {U} (removida), sem a diagonal", "removida", "FP = 0"),
              (f"linha Real = {U} que sobrou", " + ".join(str(x_) for x_ in rowU), f"FN = {fnU}")]),
        EQ(f"precisão = VP/(VP+FP) = 0/(0+0) = 0/0 → indefinida\nrecall   = VP/(VP+FN) = 0/(0+{fnU}) = 0"),
        BOX("emerald", f"A **precisão** deixa de poder ser calculada. Matematicamente: precisão = VP/(VP+FP) e o denominador é o total de previsões da classe {U}; ao remover toda a coluna, esse total vira 0 e a divisão 0/0 não é definida (o modelo não previu {U} nenhuma vez, então não há 'confiança' a medir). O **recall** continua definido: o denominador é o total real da classe ({fnU} casos restantes), e vale 0/{fnU} = 0, pois todos os acertos estavam na coluna removida.", "Resposta:")))
    # fim
    steps.append(step("Resposta pronta para escrever na prova",
        EQ(f"(a) {T}: P = {c['vp']}/({c['vp']}+{c['fp']}) = {fstr(c['P'])} ≈ {fdec(c['P'])}; R = {c['vp']}/({c['vp']}+{c['fn']}) = {fstr(c['R'])} ≈ {fdec(c['R'])}; F1 = {fdec(c['F1'])}. Pior classe.\n"
           f"(b) após mover {x}: P = {c2['vp']}/({c2['vp']}+{c2['fp']}) ≈ {fdec(c2['P'])}; R = {c2['vp']}/({c2['vp']}+{c2['fn']}) ≈ {fdec(c2['R'])}. {'Recall' if dR > dP else 'Precisão'} sobe mais (denominador fixo).\n"
           f"(c) acurácia {fdec(a0)} → {fdec(a1)}; precisão macro {fdec(mp0)} → {fdec(mp1)}. Maior aumento: {'acurácia' if dA > dM else 'precisão macro'}. Não é geral: depende da matriz (acurácia pesa amostras, macro pesa classes).\n"
           f"(d) {U}: precisão = 0/0 (indefinida); recall = 0/{fnU} = 0."),
        BOX("blue", "confira os totais antes de entregar: VP + FP + FN + VN = n em cada classe.", "Última checagem:")))
    return steps

def page5():
    evid = []
    for key, lab in (("pdf", "PDF (Normal, Atenção, Alagamento)"), ("A", "Versão A (Fiel, Risco leve, Risco alto)"), ("B", "Versão B (No prazo, Atraso leve, Atraso grave)")):
        v = Q3[key]; M, t, u = v["M"], v["t"], v["u"]; C = q3_c(M, t, u)
        dA = acc(C) - acc(M); dM = macro(C, "P") - macro(M, "P")
        evid.append([lab, dsigned(dA), dsigned(dM), "acurácia" if dA > dM else "precisão macro"])
    cm = [[4, 11, 0], [3, 9, 6], [0, 3, 0]]; cC = q3_c(cm, 1, 2)
    assert macro(cC, "P") - macro(cm, "P") > acc(cC) - acc(cm)
    counter = dict(M=str(cm), C=str(cC), dA=dsigned(acc(cC) - acc(cm)), dP=dsigned(macro(cC, "P") - macro(cm, "P")))
    versoes = []
    for key, tab in (("pdf", "Prova do PDF (Atenção)"), ("A", "Versão A (Risco leve)"), ("B", "Versão B (Atraso leve)")):
        versoes.append(dict(id=key, tab=tab, steps=q3_steps(key, evid, counter)))
    return dict(titulo="Gabarito animado: AV1 Parte 1, Questão 3", sub="Matriz 3×3, itens a–d. Três versões encontradas nas provas: use a que corresponde à sua.", versoes=versoes)

PAGE5_APP = r"""
function App() {
  const [v, setV] = useState("pdf");
  const cur = DATA.versoes.find(x => x.id === v);
  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold text-indigo-950 mb-1">{DATA.titulo}</h1>
      <p className="text-sm text-neutral-600 mb-4">{DATA.sub}</p>
      <div className="flex flex-wrap gap-2 mb-4">
        {DATA.versoes.map(x => (
          <button key={x.id} onClick={() => setV(x.id)} className={"px-3 py-1 rounded text-sm font-semibold " + (v === x.id ? "bg-indigo-700 text-white" : "bg-neutral-200 hover:bg-neutral-300")}>{x.tab}</button>
        ))}
      </div>
      <StepsView key={v} steps={cur.steps} widgets={{}} />
    </div>
  );
}
"""
