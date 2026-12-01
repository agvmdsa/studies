from lib import *
from fractions import Fraction as F
from math import log2, sqrt
from collections import Counter, OrderedDict

# ---------------- utilitários de árvore ----------------
def counts(rows): return Counter(r[-1] for r in rows)
def gini(rows):
    n = len(rows); return 1 - sum(F(v, n) ** 2 for v in counts(rows).values())
def ent(rows):
    n = len(rows); return -sum((v / n) * log2(v / n) for v in counts(rows).values())
def split(rows, i):
    d = OrderedDict()
    for r in rows: d.setdefault(r[i], []).append(r)
    return d
def wg(groups):
    n = sum(len(g) for g in groups); return sum(F(len(g), n) * gini(g) for g in groups)

def cls_str(rows, order=("Sim", "Não")):
    c = counts(rows); return ", ".join(f"{c.get(k,0)} {k}" for k in order)

def gini_expl(rows, nome, order=("Sim", "Não")):
    n = len(rows); c = counts(rows)
    terms = " + ".join(f"({c.get(k,0)}/{n})²" for k in order if c.get(k, 0) > 0)
    sq = " + ".join(fr(F(c.get(k, 0), n) ** 2) for k in order if c.get(k, 0) > 0)
    return (f"<p><b>{nome}</b>: n = {n} ({cls_str(rows, order)}).<br>Gini = 1 − [{terms}] = 1 − [{sq}] = <b>{fr(gini(rows))}</b>"
            + ("" if gini(rows).denominator == 1 else f" ≈ {dec(gini(rows),3)}") + "</p>")

# ---------------- dados do Exercício 1: concessão de crédito (9 registros) ----------------
D = [("Alta", "Bom", "Sim"), ("Alta", "Ruim", "Sim"), ("Alta", "Ruim", "Não"), ("Alta", "Ruim", "Não"),
     ("Média", "Bom", "Sim"), ("Média", "Ruim", "Não"), ("Baixa", "Bom", "Não"), ("Baixa", "Ruim", "Não"), ("Média", "Bom", "Sim")]
ATTR = ["Renda", "Histórico"]
tabela_D = table(["#", "Renda", "Histórico", "Aprovar crédito?"], [[i + 1, *r] for i, r in enumerate(D)])

g_root = gini(D)
w_renda = wg(list(split(D, 0).values())); w_hist = wg(list(split(D, 1).values()))
assert g_root == F(40, 81) and w_renda == F(10, 27) and w_hist == F(31, 90) and w_hist < w_renda
bom = [r for r in D if r[1] == "Bom"]; ruim = [r for r in D if r[1] == "Ruim"]
assert gini(bom) == F(3, 8) and gini(ruim) == F(8, 25)
w_ruim_renda = wg(list(split(ruim, 0).values())); assert w_ruim_renda == F(4, 15)
w_bom_renda = wg(list(split(bom, 0).values())); assert w_bom_renda == 0
alta_ruim = [r for r in ruim if r[0] == "Alta"]; assert gini(alta_ruim) == F(4, 9)
# contagem da árvore completa (divisão múltipla)
nos, folhas, internos, prof = 9, 6, 3, 2
acc_full = F(8, 9); acc_d1 = F(7, 9)

def branch_table(rows, i, nome_attr):
    g = split(rows, i); n = len(rows); lin = []
    for v, gr in g.items():
        lin.append([f"{nome_attr} = {v}", len(gr), cls_str(gr), fr(gini(gr)), f"{len(gr)}/{n} × {fr(gini(gr))} = {fr(F(len(gr), n) * gini(gr))}"])
    return table(["Ramo", "n", "Classes", "Gini do ramo", "n/total × Gini"], lin) + f"<p>Gini ponderado = soma da última coluna = <b>{both(wg(list(g.values())))}</b></p>"

body = []
body.append(box("def", "Este treino cobre <b>só árvore de decisão com Gini</b> (e entropia/ganho) — Aula 07. Cenários novos, diferentes da prova e dos slides."))
body.append(box("form",
    "<b>Gini do nó</b> = 1 − Σ p<sub>i</sub>² (soma sobre as classes; p<sub>i</sub> = proporção da classe i no nó) " + src("slide", "slide 35") +
    "<br><b>Gini da divisão</b> = (n<sub>esq</sub>/n)·Gini<sub>esq</sub> + (n<sub>dir</sub>/n)·Gini<sub>dir</sub> " + src("slide", "slide 35") +
    "<br><b>Generalização a k ramos</b>: Σ (n<sub>v</sub>/n)·Gini<sub>v</sub>, uma parcela por valor do atributo " + src("comp") + " (o slide só mostra esq/dir; é o mesmo princípio)."))

# --- afirmativas do Ex 1 ---
stI = [
    ("O que a afirmativa pede", "<p>Conferir qual atributo vira a raiz: o que tem <b>menor Gini ponderado</b> (slide 35).</p>"),
    ("Gini da raiz", gini_expl(D, "Raiz")),
    ("Gini ponderado se dividir por Renda", branch_table(D, 0, "Renda")),
    ("Gini ponderado se dividir por Histórico", branch_table(D, 1, "Histórico")),
    ("Comparação", f"<p>Histórico: {dec(w_hist,4)} &lt; Renda: {dec(w_renda,4)}. Menor impureza média ponderada → <b>Histórico é a raiz</b>.</p><p>Afirmativa dizia isso, com números corretos: verdadeira.</p>"),
]
stII = [
    ("O que a afirmativa pede", "<p>Dizer se <b>todas</b> as folhas da árvore completa têm Gini = 0. Palavra-armadilha: <i>todas</i>.</p>"),
    ("Construir a árvore até onde der", "<p>Raiz Histórico → Bom (Gini 3/8) divide por Renda em 3 folhas puras; Ruim (Gini 8/25) divide por Renda em Alta, Média, Baixa.</p>"),
    ("Olhar o ramo Histórico = Ruim, Renda = Alta", gini_expl(alta_ruim, "Folha Ruim/Alta") + "<p>Nenhum atributo sobrou (já usamos Histórico e Renda) e os 3 registros são <b>idênticos nos atributos</b> com rótulos diferentes: não dá para reduzir mais a impureza.</p>"),
    ("Conclusão", "<p>Existe uma folha com Gini 4/9 ≠ 0. Logo nem todas as folhas são puras: <b>falsa</b>.</p>"),
]
stIII = [
    ("O que a afirmativa pede", "<p>Contar nós e folhas da árvore completa (divisão múltipla, um ramo por valor).</p>"),
    ("Contar nível a nível", "<table class='data'><tr><th>Nível</th><th>Nós</th></tr><tr><td>0 (raiz)</td><td>Histórico → 1</td></tr><tr><td>1</td><td>Bom e Ruim → 2</td></tr><tr><td>2</td><td>Bom: Alta, Média, Baixa (3 folhas); Ruim: Alta, Média, Baixa (3 folhas) → 6</td></tr></table>"),
    ("Totais", f"<p>Nós = 1 + 2 + 6 = <b>{nos}</b>. Folhas = <b>{folhas}</b>. Nós internos (raiz, Bom, Ruim) = {internos}.</p><p>Conferência pela regra das folhas: 1 + Σ(b−1) = 1 + 1 + 2 + 2 = 6 {src('comp')}.</p>"),
    ("Conclusão", "<p>9 nós, 6 folhas: afirmativa verdadeira (com divisão múltipla). Declare isso na resposta.</p>"),
]
stIV = [
    ("O que a afirmativa pede", "<p>Ver se limitar a profundidade em 1 mantém a acurácia no treino em 8/9, pois &ldquo;a raiz já separa as classes&rdquo;.</p>"),
    ("Acurácia da árvore completa", f"<p>Bom: as 3 folhas são puras → 4 acertos. Ruim: Alta/Ruim prevê <b>Não</b> (2 de 3) → 2 acertos; Média/Ruim e Baixa/Ruim → 2 acertos. Total = 8/9 ≈ {dec(acc_full,3)}.</p>"),
    ("Acurácia com profundidade 1", f"<p>Só a raiz divide: Bom vira folha com maioria <b>Sim</b> (3 de 4 → 3 acertos); Ruim vira folha com maioria <b>Não</b> (4 de 5 → 4 acertos). Total = 7/9 ≈ {dec(acc_d1,3)}.</p>"),
    ("Conclusão", "<p>A acurácia cai de 8/9 para 7/9, e a raiz <b>não</b> deixa os grupos puros (Gini 3/8 e 8/25). <b>Falsa</b>.</p>"),
]
opts = {"A": "F-V-V-F", "B": "V-V-F-F", "C": "V-F-F-V", "D": "V-F-V-F", "E": "F-F-V-V"}
vf = vf_block("arv_q1", [
    (f"A raiz da árvore é Histórico, pois seu Gini ponderado ({fr(w_hist)}) é menor que o de Renda ({fr(w_renda)}).", True, stI),
    ("Todas as folhas da árvore completa são puras (Gini igual a zero).", False, stII),
    ("Com divisão múltipla (um ramo por valor), a árvore completa tem 9 nós, dos quais 6 são folhas.", True, stIII),
    ("Se a profundidade fosse limitada a 1, a acurácia no conjunto de treino permaneceria 8/9, pois a raiz já separa as classes.", False, stIV),
], opts, "D", "Assinale a sequência correta (V/F) e justifique cada afirmativa com cálculo. Considere divisão múltipla.")

# --- itens abertos do Ex 1 ---
a_steps = [
    ("O que o item pede", "<p>Calcular o Gini do conjunto e o <b>Gini ponderado</b> de cada atributo candidato, e escolher a raiz.</p>"),
    ("De onde pegar cada termo", table(["Termo", "De onde vem"], [
        ["p<sub>i</sub>", "contagem da classe i no nó ÷ n do nó (conte na tabela " + src("enun") + ")"],
        ["n<sub>v</sub>", "quantos registros caem no ramo v do atributo (conte as linhas)"],
        ["n", "total de registros do nó que está sendo dividido"],
        ["Gini<sub>v</sub>", "calculado com a primeira fórmula, só com os registros do ramo"]])),
    ("Gini do conjunto", gini_expl(D, "Raiz")),
    ("Divisão por Renda", branch_table(D, 0, "Renda")),
    ("Divisão por Histórico", branch_table(D, 1, "Histórico")),
    ("Escolha", f"<p>Menor Gini ponderado: Histórico ({dec(w_hist,4)}) contra Renda ({dec(w_renda,4)}). Raiz = <b>Histórico</b>.</p>"),
]
b_steps = [
    ("O que o item pede", "<p>Desenhar a árvore completa e contar nós, folhas e profundidade.</p>"),
    ("Ramo Histórico = Bom", gini_expl(bom, "Nó Bom") + f"<p>Dividir por Renda (único atributo restante): Alta (1 Sim), Média (2 Sim), Baixa (1 Não) → Gini ponderado = <b>0</b>. Três folhas puras.</p>"),
    ("Ramo Histórico = Ruim", gini_expl(ruim, "Nó Ruim") + branch_table(ruim, 0, "Renda") + "<p>Reduz de 8/25 = 0,320 para 4/15 ≈ 0,267: vale dividir.</p>"),
    ("Ruim / Alta", gini_expl(alta_ruim, "Nó Ruim/Alta") + "<p>Sem atributos restantes e registros idênticos nos atributos: <b>vira folha</b> (rótulo = maioria, Não).</p>"),
    ("Árvore final", "<pre class='tree'>Histórico?\n├─ Bom  → Renda?\n│        ├─ Alta  → Sim\n│        ├─ Média → Sim\n│        └─ Baixa → Não\n└─ Ruim → Renda?\n         ├─ Alta  → Não   (impura: 1 Sim, 2 Não, Gini 4/9)\n         ├─ Média → Não\n         └─ Baixa → Não</pre>"),
    ("Contagem", f"<p>Nós = {nos}; folhas = {folhas}; internos = {internos}; profundidade = {prof} (duas decisões seguidas até a folha, slide 7).</p>"),
]
c_steps = [
    ("O que o item pede", "<p>Explicar por que o nó Ruim/Alta não é dividido e o que a folha prevê.</p>"),
    ("Por que parar", "<p>O critério do slide 12: se todos os exemplos têm a mesma classe, vira folha; senão repete. Aqui <b>não há atributo</b> que separe os registros (iguais em Renda e Histórico). Dividir não reduziria a impureza: o enunciado da prova real pede &ldquo;até que não seja possível reduzir a impureza&rdquo;.</p>"),
    ("O que a folha prevê", "<p>Classe da maioria: 2 Não contra 1 Sim → <b>Não</b>. Probabilidade estimada de Sim = 1/3. " + src("comp") + "</p>"),
    ("Cuidado com overfitting", "<p>Se houvesse mais atributos, a árvore continuaria dividindo até decorar o treino. Árvores mais profundas = superfície mais fragmentada (slide 42). Limitar a profundidade é uma forma de conter isso. " + src("comp") + "</p>"),
]
ex1 = ('<section class="ex"><h2>Exercício 1 — Concessão de crédito (Gini)</h2>'
       "<p>Um banco decide se <b>aprova crédito</b> a partir de <b>Renda</b> (Alta, Média, Baixa) e <b>Histórico</b> (Bom, Ruim). Use o coeficiente de Gini, divisão múltipla (um ramo por valor do atributo) e divida até não ser possível reduzir a impureza.</p>"
       + tabela_D + '<h3 class="font-bold mt-4 mb-2">Parte A — afirmativas (1,0 ponto)</h3>' + vf
       + '<h3 class="font-bold mt-6 mb-2">Parte B — itens abertos (1,0 ponto)</h3>'
       + item("a)", 0.25, "Calcule o Gini do conjunto e o Gini ponderado de cada atributo. Qual vira a raiz?", a_steps)
       + item("b)", 0.5, "Construa a árvore completa e informe nós, folhas e profundidade.", b_steps)
       + item("c)", 0.25, "Por que o nó Ruim/Alta não pode ser dividido? O que a folha prevê?", c_steps) + "</section>")
body.append(ex1)

# ---------------- Exercício 2: entropia e ganho ----------------
E = [("Quente", "Útil", "Não"), ("Quente", "Útil", "Não"), ("Quente", "Fim", "Não"), ("Quente", "Fim", "Sim"),
     ("Frio", "Útil", "Sim"), ("Frio", "Fim", "Sim"), ("Frio", "Útil", "Sim"), ("Frio", "Fim", "Não")]
HE = ent(E); assert abs(HE - 1.0) < 1e-12
def gain(rows, i):
    g = split(rows, i)
    return ent(rows) - sum(len(x) / len(rows) * ent(x) for x in g.values())
gC, gD = gain(E, 0), gain(E, 1)
assert abs(gC - (1 - ent(split(E, 0)["Quente"]))) < 1e-9 and abs(gD) < 1e-12
wgC, wgD = wg(list(split(E, 0).values())), wg(list(split(E, 1).values()))
assert wgC == F(3, 8) and wgD == F(1, 2) and F(1, 2) == gini(E)
tab_E = table(["#", "Clima", "Dia", "Vai à academia?"], [[i + 1, *r] for i, r in enumerate(E)])

def ent_expl(rows, nome):
    n = len(rows); c = counts(rows); parts = []; vals = []
    for k in ("Sim", "Não"):
        if c.get(k, 0):
            p = c[k] / n; parts.append(f"({c[k]}/{n})·log₂({c[k]}/{n})"); vals.append(p * log2(p))
    return (f"<p><b>{nome}</b>: n = {n} ({cls_str(rows)}).<br>H = −[{' + '.join(parts)}] = −[{' + '.join(dec(v,3) for v in vals)}] = <b>{dec(ent(rows),3)}</b></p>")

ea = [("O que o item pede", "<p>Entropia do conjunto todo (antes de dividir).</p>"),
      ("Fórmula e termos", f"<p>H(S) = − Σ p<sub>i</sub> log₂ p<sub>i</sub> {src('slide','slide 24')}. p<sub>i</sub> = fração da classe i; log₂ na base 2. Valores de 0 a log₂(c), com c = número de classes (aqui c = 2, então H vai de 0 a 1).</p>"),
      ("Conta", ent_expl(E, "Conjunto") + "<p>4 Sim e 4 Não = 50%/50% = impureza máxima (como no slide 22).</p>")]
eb_steps = [("O que o item pede", "<p>Entropia de cada ramo, ganho de informação de cada atributo e escolha.</p>"),
    ("Fórmula do ganho", f"<p>Ganho(S, A) = H(S) − Σ (|S<sub>v</sub>|/|S|) · H(S<sub>v</sub>) {src('slide','slide 32')}. H(S) = entropia antes (passo anterior: {dec(HE,3)}); S<sub>v</sub> = registros do ramo v.</p>")]
for i, nm in enumerate(["Clima", "Dia"]):
    g = split(E, i)
    lines = "".join(ent_expl(v, f"{nm} = {k}") for k, v in g.items())
    media_h = sum(len(v) / len(E) * ent(v) for v in g.values())
    eb_steps.append((f"Atributo {nm}", lines + f"<p>H ponderada = " + " + ".join(f"({len(v)}/{len(E)})·{dec(ent(v),3)}" for v in g.values()) + f" = {dec(media_h,3)}.<br>Ganho({nm}) = {dec(HE,3)} − {dec(media_h,3)} = <b>{dec(gain(E,i),3)}</b></p>"))
eb_steps.append(("Escolha", f"<p>Ganho(Clima) = {dec(gC,3)} &gt; Ganho(Dia) = {dec(gD,3)}. Maior ganho → <b>Clima é a raiz</b>. Dia não ajuda em nada (50%/50% em cada ramo).</p>"))
ec_steps = [("O que o item pede", "<p>Refazer a escolha com Gini ponderado e comparar com a entropia.</p>"),
    ("Gini do conjunto", gini_expl(E, "Conjunto")),
    ("Clima", branch_table(E, 0, "Clima")),
    ("Dia", branch_table(E, 1, "Dia")),
    ("Comparação", f"<p>Gini ponderado: Clima {fr(wgC)} = {dec(wgC,3)} &lt; Dia {fr(wgD)} = {dec(wgD,3)}. Menor impureza média → <b>Clima</b>, a mesma escolha da entropia (o slide 41 diz que, em geral, as árvores por entropia e Gini são muito parecidas).</p>")]
body.append('<section class="ex"><h2>Exercício 2 — Entropia, ganho de informação e Gini</h2>'
            "<p>Oito registros: a pessoa vai à academia (Sim/Não) conforme <b>Clima</b> e <b>Dia</b>.</p>" + tab_E
            + item("a)", 0.25, "Calcule a entropia do conjunto.", ea)
            + item("b)", 0.5, "Calcule a entropia de cada ramo e o ganho de informação de Clima e de Dia. Qual é escolhido?", eb_steps)
            + item("c)", 0.25, "Repita a escolha com Gini ponderado. A decisão muda?", ec_steps) + "</section>")

# ---------------- Exercício 3: contagem de nós, caminho, binária x múltipla ----------------
tree3 = ("Tamanho?\n├─ Pequeno → Não\n├─ Médio → Cor?\n│          ├─ Azul     → Sim\n│          ├─ Vermelho → Não\n│          └─ Verde    → Sim\n└─ Grande → Sim")
t3a = [("O que o item pede", "<p>Contar nós, folhas, nós internos e profundidade.</p>"),
       ("Como contar", "<p>Nó = qualquer caixa (raiz, internos, folhas). Folha = nó sem filhos. Profundidade = nº de decisões consecutivas até a folha mais distante (slide 7).</p>"),
       ("Contagem", "<p>Internos: Tamanho, Cor = <b>2</b>. Folhas: Pequeno, Grande, Azul, Vermelho, Verde = <b>5</b>. Total = <b>7</b> nós. Profundidade = <b>2</b> (Tamanho → Cor → folha).</p>"),
       ("Conferência", "<p>Regra: folhas = 1 + Σ(b−1) = 1 + 2 + 2 = 5 (b = nº de filhos do nó interno). " + src("comp") + "</p>")]
t3b = [("O que o item pede", "<p>Percorrer a árvore para cada exemplo (pergunta no nó → ramo correspondente → folha).</p>"),
       ("(Médio, Vermelho)", "<p>Tamanho = Médio → vai a Cor; Cor = Vermelho → <b>Não</b>.</p>"),
       ("(Pequeno, Verde)", "<p>Tamanho = Pequeno → folha direta → <b>Não</b>. A cor nem é consultada.</p>"),
       ("(Grande, Azul)", "<p>Tamanho = Grande → folha direta → <b>Sim</b>.</p>")]
t3c = [("O que o item pede", "<p>Mostrar que a contagem muda se a divisão for <b>binária</b> e dizer qual você adotou.</p>"),
       ("Divisão múltipla (usada acima)", "<p>7 nós, 5 folhas, 2 internos.</p>"),
       ("Só o nó Cor em versão binária", "<p>Médio → Cor?: {Vermelho} contra {Azul, Verde}. Os dois grupos já são puros (Não; Sim, Sim). O nó interno Cor passa a ter <b>2</b> filhos, não 3.</p><p>Contagem: raiz 1 + (Pequeno, Médio, Grande) 3 + 2 filhos de Cor = <b>6 nós, 4 folhas</b>.</p>"),
       ("Moral", "<p>O enunciado muitas vezes não diz se a divisão é binária ou múltipla. <b>Declare a escolha na resposta</b> e confira se alguma alternativa A–E só fecha com uma das leituras. " + src("comp") + " O slide do professor mostra a fórmula do Gini com ramos esquerdo/direito, mas a soma generaliza a k ramos.</p>")]
body.append('<section class="ex"><h2>Exercício 3 — Ler uma árvore pronta</h2><p>Árvore para &ldquo;aprovar peça?&rdquo;:</p><pre class="tree">' + tree3 + "</pre>"
            + item("a)", 0.25, "Quantos nós, folhas, nós internos? Qual a profundidade?", t3a)
            + item("b)", 0.25, "Classifique (Médio, Vermelho), (Pequeno, Verde) e (Grande, Azul).", t3b)
            + item("c)", 0.5, "A divisão por Cor poderia ser binária? Como isso muda a contagem de nós e folhas?", t3c) + "</section>")

write("treino-av1p1-arvore-gini.html", page("Treino AV1 P1 — Árvore de decisão (Gini, entropia, ganho)", "Aula 07 · estilo da prova do professor Diego Bezerra · cenários novos", "".join(body)))
