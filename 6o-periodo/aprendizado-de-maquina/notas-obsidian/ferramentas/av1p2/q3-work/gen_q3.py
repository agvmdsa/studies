#!/usr/bin/env python3
"""Gera /tmp/parte2-out/gabarito-av1p2-q3.html (AV1 Parte 2, Q3: Bagging, Random Forest e Boosting).
Todos os números saem daqui, com frações exatas; o JS refaz as contas ao carregar (selfCheck)."""
import json, re, itertools
from fractions import Fraction as F

PATTERN = '/tmp/aulas-html-pre-reorg/gabarito-av1-q3.html'
OUT = '/tmp/parte2-out/gabarito-av1p2-q3.html'

def pt(x, d=1):
    return f"{float(x):.{d}f}".replace('.', ',')
def frs(x):
    x = F(x)
    return str(x.numerator) if x.denominator == 1 else f"{x.numerator}/{x.denominator}"

# ------------------------------------------------------------------ dados e contas
preds = [80, 100, 90, 120, 110]
y = 105
B = len(preds)
mean = F(sum(preds), B)                      # 100
ae = [abs(p - y) for p in preds]             # 25 5 15 15 5
err = [p - y for p in preds]                 # -25 -5 -15 15 5
se = [e * e for e in err]                    # 625 25 225 225 25
avg_ae = F(sum(ae), B)                       # 13
avg_se = F(sum(se), B)                       # 225
f_err = abs(mean - y)                        # 5
f_se = (mean - y) ** 2                       # 25
dev = [p - mean for p in preds]
var_p = F(sum(d * d for d in dev), B)        # 200
assert mean == 100 and avg_ae == 13 and f_err == 5 and avg_se == 225 and f_se == 25 and var_p == 200
assert avg_se == f_se + var_p                # identidade (complemento)
assert f_err <= avg_ae and f_se <= avg_se    # sempre vale (Jensen)
best_ae, worst_ae = min(ae), max(ae)

def scenario(yv, ps=preds):
    m = F(sum(ps), len(ps))
    a = F(sum(abs(p - yv) for p in ps), len(ps))
    return dict(y=yv, mean=m, avg_ae=a, f_err=abs(m - yv))
sc100 = scenario(100)                        # floresta acerta
sc130 = scenario(130)                        # todas abaixo do valor real
sc_same = scenario(105, [100] * 5)           # árvores idênticas
assert sc100['avg_ae'] == 12 and sc100['f_err'] == 0
assert sc130['avg_ae'] == 30 and sc130['f_err'] == 30
assert sc_same['avg_ae'] == 5 and sc_same['f_err'] == 5

# correlação entre árvores: Var(média) = rho*s2 + (1-rho)*s2/B   (complemento; s2 = 1)
def var_mean(rho, b):
    return rho + (1 - rho) / b
rhos = [F(0), F(1, 2), F(9, 10)]
corr_rows = []
for r in rhos:
    corr_rows.append([pt(r, 1), frs(var_mean(r, 5)) + " = " + pt(var_mean(r, 5), 3),
                      pt(var_mean(r, 100), 3)])

# bootstrap: P(exemplo ficar de fora) = (1 - 1/n)^n
ns = [5, 10, 100, 1000]
oob = []
for n in ns:
    p = F(n - 1, n) ** n
    oob.append(dict(n=n, p=float(p), frac=(frs(p) if n <= 10 else None)))
import math
e_inv = math.exp(-1)
# enumeração exata (n=5): conta amostras bootstrap em que um exemplo fixo não aparece
cnt_absent = sum(1 for s in itertools.product(range(5), repeat=5) if 0 not in s)
assert F(cnt_absent, 5 ** 5) == F(4, 5) ** 5 == F(1024, 3125)
dist5 = F(5) * (1 - F(4, 5) ** 5)           # nº esperado de exemplos distintos (n=5)

# alternativas
OPTS = {"A": "VVFF", "B": "FVVF", "C": "VFFV", "D": "VFVF", "E": "FFVV"}
OURS = "VFVF"
CORRECT = "D"
assert [k for k, v in OPTS.items() if v == OURS] == [CORRECT]
def spaced(s): return " ".join(s)
elim = []
alive = list(OPTS)
for idx in (1, 3, 0, 2):                     # ordem: afirmações 2, 4, 1, 3
    killed = [k for k in alive if OPTS[k][idx] != OURS[idx]]
    alive = [k for k in alive if k not in killed]
    elim.append((idx + 1, OURS[idx], killed, list(alive)))
# pares de afirmações que bastam
pairs = []
for i, j in itertools.combinations(range(4), 2):
    surv = [k for k, v in OPTS.items() if v[i] == OURS[i] and v[j] == OURS[j]]
    if surv == [CORRECT]: pairs.append((i + 1, j + 1))
assert (2, 4) in pairs

def diff_text(k):
    d = [i + 1 for i in range(4) if OPTS[k][i] != OURS[i]]
    return "discorda nas afirmações " + ", ".join(map(str, d))

# ------------------------------------------------------------------ construtores de blocos
def P(t): return {"t": "p", "text": t}
def H(t): return {"t": "h", "text": t}
def EQ(t): return {"t": "eq", "text": t}
def BOX(kind, title, text): return {"t": "box", "kind": kind, "title": title, "text": text}
def TABLE(head, rows, caption=None): return {"t": "table", "head": head, "rows": rows, "caption": caption}
def CALC(title, rows): return {"t": "calc", "title": title, "rows": [dict(origin=a, expr=b, value=c) for a, b, c in rows]}
def LIST(items): return {"t": "list", "items": items}
def QA(items): return {"t": "qa", "items": [dict(q=q, a=a) for q, a in items]}
def WIDGET(name, **props): return {"t": "widget", "name": name, "props": props}
def VF(claim, answer): return {"t": "vf", "claim": claim, "answer": answer}
def CHOICE(options, correct): return {"t": "choice", "options": options, "correct": correct}

S1 = "No Random Forest de regressão, 5 árvores previram 80, 100, 90, 120 e 110 para um imóvel cujo valor real é 105. A previsão final da floresta é 100, e seu erro absoluto (5) é menor que o erro absoluto médio das árvores individuais (13). Isso ilustra a redução de variância obtida pelo Bagging."
S2 = "Um colega explica que o Bagging treina os modelos em sequência, com cada árvore focando nos erros da anterior, e por isso reduz principalmente o viés."
S3 = "Uma colega diz que a diferença entre o Bagging simples e a RF é que esta, além do bootstrap, sorteia um subconjunto de atributos em cada divisão. Isso torna as árvores mais diferentes entre si."
S4 = "Em uma RF, cada árvore é treinada com cerca de 67% dos exemplos (amostra bootstrap), e os ~33% restantes (out-of-bag) funcionam como validação daquela árvore. Mesmo assim, para estimar o desempenho da floresta, é obrigatório separar um conjunto de validação à parte."

steps = []

# ---------------------------------------------------------------- passo 1: enunciado
steps.append({"title": "O que a questão pede (Q3, 1,0 ponto)", "blocks": [
    P("**Questão 3 da AV1 Parte 2 (1,0 ponto).** Tema: **Bagging, Random Forest e Boosting**. São quatro afirmações para julgar V ou F, e cinco alternativas (A a E) com as sequências possíveis. Você marca a alternativa e **justifica cada afirmação**."),
    TABLE(["#", "Afirmação (texto da prova)", "Conceito testado"], [
        ["1", S1, "Média das árvores, erro da floresta e variância"],
        ["2", S2, "Bagging (paralelo) x Boosting (sequencial)"],
        ["3", S3, "Bagging x Random Forest"],
        ["4", S4, "Bootstrap, out-of-bag e a palavra 'obrigatório'"],
    ]),
    TABLE(["Alternativa", "Sequência (afirmações 1, 2, 3, 4)"], [[k, spaced(v)] for k, v in OPTS.items()],
          "Alternativas como aparecem na transcrição da prova. A conferência de qual delas bate fica no passo 8."),
    BOX("red", "Regra de ouro do professor:", "na Q1 desta mesma prova ele escreveu 'Para que a resposta seja considerada válida, deve ser indicado o cálculo que justifica cada afirmativa'; na AV1 Parte 1 ele anotou 'Não demonstrado como chegou a esta resposta!'. Mesmo quando a afirmação é conceitual, escreva **a conta ou o argumento** que a decide."),
    H("Como usar esta página"),
    LIST([
        "Em cada afirmação, **marque V ou F antes** de ler a demonstração (caixa 'Seu palpite'). Errar o palpite aqui é de graça; na prova não.",
        "Os passos 2 e 3 cuidam da afirmação 1 (a única com conta), o 4 da afirmação 2, o 5 da 3, e os 6 e 7 da 4.",
        "O passo 8 usa as alternativas para conferir, o 9 muda os números ('e se...') e o 10 é a resposta pronta para copiar o formato.",
        "O que não está no slide da Aula 14 vem marcado como **(complemento)**.",
    ]),
    BOX("blue", "Lições de apoio (mesma pasta):", "[Bagging e bootstrap](conceito-bagging-bootstrap.html) · [Random Forest](conceito-random-forest.html) · [Out-of-Bag](conceito-oob.html) · [Boosting sequencial](conceito-boosting-sequencial.html) · [Viés e variância](conceito-vies-variancia.html)"),
]})

# ---------------------------------------------------------------- passo 2: afirmação 1, a conta
steps.append({"title": "Afirmação 1 (a conta): média das árvores e erro da floresta", "blocks": [
    BOX("amber", "Afirmação 1:", S1),
    VF("Você marcaria a afirmação 1 como V ou F?", "V"),
    P("**O que este item pede:** conferir três números do enunciado (a previsão da floresta, o erro dela e o erro médio das árvores) e a comparação 5 < 13. A parte final ('ilustra a redução de variância') é interpretação e vem no próximo passo."),
    H("Passo A: a previsão da floresta é a média das árvores"),
    P("Em **regressão**, a floresta agrega as árvores pela **média** (slide 7 da Aula 14: 'Para regressão, usa-se a média'; na classificação seria votação)."),
    CALC("Previsão da floresta", [
        ("previsões das 5 árvores (enunciado)", "80 + 100 + 90 + 120 + 110", "= 500"),
        ("fórmula: soma ÷ número de árvores", "500 ÷ 5", f"= {frs(mean)}"),
        ("conferência com o enunciado", "o texto diz 'previsão final = 100'", "confere"),
    ]),
    H("Passo B: o erro absoluto de cada árvore"),
    P("Erro absoluto = |previsão − valor real|, com **valor real = 105** (enunciado)."),
    TABLE(["Árvore", "Previsão (enunciado)", "|previsão − 105|"],
          [[str(i + 1), str(p), f"|{p} − 105| = {a}"] for i, (p, a) in enumerate(zip(preds, ae))] +
          [["Soma", "", f"{sum(ae)}"], ["Média (soma ÷ 5)", "", f"{sum(ae)} ÷ 5 = {frs(avg_ae)}"]]),
    H("Passo C: o erro da floresta e a comparação"),
    CALC("Erro da floresta", [
        ("previsão da floresta (passo A)", "|100 − 105|", f"= {frs(f_err)}"),
        ("erro médio das árvores (passo B)", f"{sum(ae)} ÷ 5", f"= {frs(avg_ae)}"),
        ("comparação", f"{frs(f_err)} < {frs(avg_ae)}", "verdadeiro"),
    ]),
    BOX("emerald", "Parte numérica:", f"os três números do enunciado estão certos (100, 5 e 13) e a comparação vale. Falta decidir se isso 'ilustra a redução de variância': é o próximo passo."),
    BOX("amber", "Erro típico:", "comparar o erro da floresta com o erro de **uma** árvore qualquer. A afirmação compara com o erro **médio** das árvores (13). Contra a pior árvore (25) a floresta ganha por muito; contra as melhores (5) ela só empata."),
]})

# ---------------------------------------------------------------- passo 3: afirmação 1, por que a média ajuda
steps.append({"title": "Afirmação 1 (a interpretação): por que a média reduz a variância", "blocks": [
    P("**O que este item pede:** justificar a frase final. O slide 7 diz que o Bagging reduz a variância e 'cria um efeito de suavização, onde erros extremos de modelos individuais são compensados pelos acertos de outros'. Vamos **ver** essa compensação nos seus números."),
    H("1) Os erros têm sinais diferentes e se compensam"),
    TABLE(["Árvore", "Previsão", "Erro com sinal (previsão − 105)", "Erro ao quadrado"],
          [[str(i + 1), str(p), f"{e:+d}", str(s)] for i, (p, e, s) in enumerate(zip(preds, err, se))] +
          [["Soma", "", f"{sum(err):+d}", str(sum(se))], ["Média (÷ 5)", "", f"{frs(F(sum(err), B))}  (= erro com sinal da floresta)", f"{frs(avg_se)}"]]),
    P("A média dos erros com sinal é **−5**, exatamente o erro com sinal da floresta (100 − 105). Árvores que erram para baixo (−25, −5, −15) são compensadas pelas que erram para cima (+15, +5). Isso é a 'suavização' do slide."),
    H("2) A decomposição exata do erro quadrático (complemento)"),
    TABLE(["Árvore", "Desvio até a média (previsão − 100)", "Desvio ao quadrado"],
          [[str(i + 1), f"{p} − 100 = {int(d):+d}", str(int(d * d))] for i, (p, d) in enumerate(zip(preds, dev))] +
          [["Soma", "", f"{int(sum(d * d for d in dev))}"], ["Média (÷ 5)", "", f"{frs(var_p)}  (variância das previsões)"]]),
    EQ(f"média dos erros² das árvores = {frs(avg_se)}\nerro² da floresta               = (100 − 105)² = {frs(f_se)}\nvariância das previsões         = {frs(var_p)}\n\n{frs(avg_se)} = {frs(f_se)} + {frs(var_p)}   →   erro² médio das árvores = erro² da floresta + variância entre as árvores"),
    BOX("blue", "(complemento) Por que isso vale sempre:", "é álgebra: para quaisquer previsões p1..pB e valor real y, a média de (pi − y)² é igual a (média − y)² mais a média de (pi − média)². Como a segunda parcela nunca é negativa, **o erro² da floresta nunca passa do erro² médio das árvores** (é a desigualdade de Jensen). O mesmo vale para o erro absoluto: |média − y| ≤ média de |pi − y|."),
    H("3) Como ler os dois pedaços"),
    LIST([
        f"**{frs(f_se)} (erro² da média)**: vem do que as árvores erram **em conjunto** (aqui, a maioria erra para baixo). Isso é o lado do **viés**: a média não consegue corrigir.",
        f"**{frs(var_p)} (variância entre as árvores)**: vem de elas **discordarem** umas das outras. Tirar a média elimina essa parcela do erro da floresta. É a **redução de variância** do Bagging.",
        "Em palavras de prova: 'a floresta erra menos que a árvore média porque a média cancela as flutuações individuais (variância), embora não corrija um erro que todas as árvores compartilham (viés)'.",
    ]),
    BOX("amber", "Observação honesta (complemento):", f"com 5 árvores e **estes** números, a floresta erra {frs(f_err)}, o mesmo que as árvores 2 e 5 (as melhores), e menos que a média ({frs(avg_ae)}) e que a pior ({worst_ae}). O que é **garantido** é 'floresta ≤ erro médio das árvores', não 'floresta melhor que a melhor árvore'. Além disso, numa floresta de verdade as árvores são parecidas entre si (erros correlacionados), então a redução é menor do que a de árvores independentes (veja a afirmação 3)."),
    BOX("emerald", "Conclusão da afirmação 1:", "**V.** Os números conferem (100, 5 e 13) e o exemplo ilustra o que o slide 7 diz: a média compensa erros de sinais opostos e reduz a variância."),
    H("Mexa nos números (complemento)"),
    P("Troque as previsões ou o valor real e veja o que acontece com o erro da floresta, o erro médio e a decomposição."),
    WIDGET("ForestCalc", initial=preds, y0=y),
]})

# ---------------------------------------------------------------- passo 4: afirmação 2
steps.append({"title": "Afirmação 2: Bagging é paralelo; quem treina em sequência é o Boosting", "blocks": [
    BOX("amber", "Afirmação 2:", S2),
    VF("Você marcaria a afirmação 2 como V ou F?", "F"),
    P("**O que este item pede:** perceber que a frase **descreve o Boosting** mas dá o nome de Bagging. A pegadinha é trocar o sujeito e manter o resto verdadeiro."),
    TABLE(["Critério", "Bagging", "Boosting"], [
        ["Como os modelos são treinados", "**em paralelo**, cada um **sem saber nada dos outros** (a ordem não importa)", "**em sequência**: o modelo novo depende do resultado do anterior (slide 19)"],
        ["O que cada modelo vê", "uma amostra bootstrap própria, sorteada de forma independente (slide 9)", "o modelo novo é treinado para corrigir onde os anteriores erraram ('aprender com os erros anteriores', slides 16 e 19)"],
        ["Efeito principal", "reduz a **variância** (slide 7)", "reduz principalmente o **viés** (complemento: o slide diz 'weak learners viram um strong learner', e a nota 14 explica o viés)"],
        ["Modelos base", "modelos fortes e instáveis, como árvores profundas (slide 7: 'por exemplo, uma árvore de decisão')", "modelos fracos (weak learners, slide 18)"],
        ["Paraleliza o treino?", "sim (complemento: cada árvore é independente)", "não entre os modelos (complemento: cada estágio espera o anterior)"],
        ["Exemplos", "Bagging, Random Forest", "AdaBoost, Gradient Boosting, XGBoost (slide 19)"],
    ]),
    P("Na frase da prova: 'treina os modelos **em sequência**, com cada árvore **focando nos erros da anterior**' é a definição do slide 19 para o **Boosting**. O trecho final ('reduz principalmente o viés') também é do Boosting. Como o sujeito está errado, a afirmação inteira é **F**."),
    BOX("emerald", "Conclusão da afirmação 2:", "**F.** Bagging é paralelo e reduz principalmente a variância; o que treina em sequência corrigindo o anterior e reduz principalmente o viés é o Boosting."),
    QA([
        ("E se a frase dissesse 'o **Boosting** treina em sequência... e por isso reduz principalmente o viés'?", "Aí seria **V**. É a mesma frase com o sujeito certo (complemento para o trecho do viés; o slide 19 confirma a parte sequencial)."),
        ("Por que o Bagging precisa de modelos de variância alta?", "Porque a média só tem o que cancelar se as árvores flutuarem de uma amostra para outra (variância). Um modelo muito simples e estável (viés alto) dá o mesmo erro em todas as amostras e a média não ajuda: é o caso que o Boosting ataca (complemento)."),
    ]),
]})

# ---------------------------------------------------------------- passo 5: afirmação 3
steps.append({"title": "Afirmação 3: Bagging x Random Forest, o sorteio de atributos", "blocks": [
    BOX("amber", "Afirmação 3:", S3),
    VF("Você marcaria a afirmação 3 como V ou F?", "V"),
    P("**O que este item pede:** reconhecer a definição do slide e o motivo (árvores mais diferentes). Nenhuma conta é necessária, mas o professor quer o argumento escrito."),
    TABLE(["", "Bagging", "Random Forest"], [
        ["Sorteio dos exemplos", "bootstrap (com reposição)", "bootstrap (com reposição)"],
        ["Sorteio de atributos", "**não**", "**sim**, um subconjunto de atributos **em cada divisão** (slides 9 e 11)"],
        ["Relação", "técnica geral de comitê", "**caso particular** de Bagging (slides 9 e 11)"],
        ["Árvores", "parecidas entre si", "'mais independentes (i.e., diferentes) umas das outras quando comparado ao bagging' (slides 9 e 11)"],
    ]),
    BOX("blue", "Frase do slide:", "'Importante: A seleção aleatória de features aparece no Random Forest, não no bagging' (slide 9). O professor repete isso no slide 11, o que é sinal de pergunta de prova."),
    H("Por que árvores mais diferentes ajudam (complemento)"),
    P("Se as B árvores têm cada uma variância σ² e correlação ρ entre elas, a variância da média é **ρ·σ² + (1 − ρ)·σ²/B** (fórmula padrão da estatística). Tomando σ² = 1 para comparar:"),
    TABLE(["Correlação ρ entre árvores", f"Variância da média, B = 5", "Variância da média, B = 100"], corr_rows,
          "Com ρ = 0,9 (árvores quase iguais), ir de 5 para 100 árvores quase não ajuda: o piso é ρ·σ². Para baixar o piso é preciso baixar ρ, e é isso que o sorteio de atributos faz."),
    P("Sem o sorteio, um atributo muito forte vence a escolha da raiz em quase toda árvore, todas ficam parecidas e ρ fica alto. Com o sorteio, esse atributo nem sempre é candidato naquela divisão, então outras árvores aparecem e ρ cai."),
    BOX("emerald", "Conclusão da afirmação 3:", "**V.** A RF = Bagging + sorteio de um subconjunto de atributos a cada divisão, e isso deixa as árvores mais diferentes (menos correlacionadas), exatamente como diz o slide."),
    QA([
        ("O subconjunto de atributos é sorteado uma vez por árvore?", "Não: é sorteado **de novo em cada divisão**, inclusive dentro da mesma árvore (nota 14). Sortear uma vez por árvore seria outro método (complemento)."),
        ("No scikit-learn, qual parâmetro controla isso?", "`max_features` (complemento). O valor padrão muda entre classificador e regressor e entre versões: confira na documentação da sua versão antes de afirmar um número."),
        ("A RF dispensa o bootstrap?", "Não. Ela usa os **dois** sorteios (exemplos e atributos). A afirmação 3 acerta ao dizer 'além do bootstrap'."),
    ]),
]})

# ---------------------------------------------------------------- passo 6: afirmação 4, os números
rows_oob = []
for o in oob:
    rows_oob.append([str(o["n"]), (o["frac"] + " = " if o["frac"] else "") + pt(o["p"], 4), pt(o["p"] * 100, 1) + "%", pt((1 - o["p"]) * 100, 1) + "%"])
rows_oob.append(["n → ∞", "e⁻¹ = " + pt(e_inv, 4), pt(e_inv * 100, 1) + "%", pt((1 - e_inv) * 100, 1) + "%"])
steps.append({"title": "Afirmação 4 (parte 1): os números do bootstrap e do out-of-bag", "blocks": [
    BOX("amber", "Afirmação 4:", S4),
    VF("Você marcaria a afirmação 4 como V ou F?", "F"),
    P("**O que este item pede:** separar a afirmação em três pedaços, ver quais são verdadeiros e achar o que a torna falsa."),
    TABLE(["Pedaço", "Texto", "Julgamento"], [
        ["(i)", "cada árvore é treinada com cerca de 67% dos exemplos (amostra bootstrap)", "**ok**: é a aproximação do próprio slide 13 ('~67% dos dados')"],
        ["(ii)", "os ~33% restantes (out-of-bag) funcionam como validação daquela árvore", "**ok**: slide 13 ('Funcionam como conjunto de validação do modelo')"],
        ["(iii)", "para estimar o desempenho da floresta, é **obrigatório** separar um conjunto de validação à parte", "**falso**: veja o passo 7"],
    ]),
    H("De onde vêm 67% e 33%? A conta exata"),
    P("Em cada árvore, o bootstrap sorteia **n vezes, com reposição**, de um conjunto de n exemplos. A chance de um exemplo específico **não** ser sorteado em um sorteio é (n − 1)/n. Em n sorteios independentes:"),
    EQ("P(exemplo fica de fora) = ((n − 1)/n)ⁿ = (1 − 1/n)ⁿ   →   e⁻¹ ≈ 0,368 quando n é grande\nP(exemplo entra)          = 1 − (1 − 1/n)ⁿ"),
    TABLE(["n (tamanho do dataset)", "P(fica de fora) = (1 − 1/n)ⁿ", "Fica de fora (OOB)", "Entra (in-bag)"], rows_oob,
          "Valores calculados por código com frações exatas. O n = 5 vem do exemplo da nota 14; o limite e⁻¹ é o 36,8% da nota."),
    BOX("blue", "Leitura:", f"para datasets reais o exato é **≈ 63,2% dentro e ≈ 36,8% fora**; o slide arredonda para '~67% e ~33%' (aproximadamente 2/3 e 1/3). Curiosidade (complemento): para n = 5 o exato é {pt(100 * (1 - F(4, 5) ** 5), 1)}% dentro e {pt(100 * F(4, 5) ** 5, 1)}% fora, bem perto de 67/33."),
    BOX("emerald", "Consequência para a prova:", "o '67%/33%' do enunciado vem do slide, então **não é ele** que torna a afirmação falsa. Se você quiser ser preciso, diga 'cerca de 63% (≈ 2/3 no slide)'. Quem marca F por causa de 67 em vez de 63,2 acerta a letra pelo motivo errado, e o professor desconta."),
    H("Um exemplo concreto (da nota 14)"),
    P(f"Dataset {{A, B, C, D, E}}, amostra bootstrap de tamanho 5: {{B, B, D, A, D}}. Entram 3 exemplos distintos (A, B, D) e ficam de fora C e E: 2 de 5 = 40% OOB. Outra amostra, {{C, E, E, A, B}}, deixa só D de fora (20%). **Cada árvore tem o seu próprio OOB**, e o número médio converge para 36,8% ao repetir muitas vezes (em média, {pt(dist5, 2)} exemplos distintos por amostra de 5)."),
    H("Calculadora (complemento)"),
    WIDGET("OOBCalc", initial=5),
    QA([
        ("Bootstrap divide o dataset em pedaços, como o k-fold?", "Não. É um **resorteio com reposição**, do mesmo tamanho n, do dataset **inteiro**: as amostras se sobrepõem e o mesmo exemplo pode aparecer repetido na mesma árvore (registro de aprendizado 0004)."),
        ("A reposição existe para completar o tamanho n?", "Não. Sem reposição, n sorteios de n exemplos dariam sempre o dataset original. A reposição existe para **gerar diversidade**; o OOB é um efeito colateral dela (registro de aprendizado 0005)."),
    ]),
]})

# ---------------------------------------------------------------- passo 7: afirmação 4, o 'obrigatório'
steps.append({"title": "Afirmação 4 (parte 2): o OOB já estima o desempenho, 'obrigatório' é a armadilha", "blocks": [
    P("**O que este item pede:** decidir se a floresta precisa de um conjunto de validação separado para ter uma estimativa de desempenho."),
    H("Como o erro OOB da floresta é calculado (nota 14)"),
    LIST([
        "Para **cada exemplo** do dataset, pegue só as árvores que **não o viram** no treino (aquelas em que ele é OOB).",
        "Agregue as previsões dessas árvores (média, em regressão; votação, em classificação) e compare com o valor verdadeiro.",
        "Some o erro sobre todos os exemplos. Esse é o **erro OOB da floresta**: uma estimativa do erro em dados novos, sem reservar nada à parte.",
    ]),
    BOX("blue", "Slide 13:", "'Os out-of-bag (OOB) ... Funcionam como conjunto de validação do modelo.' Se o OOB **já é** o conjunto de validação, então separar outro **não é obrigatório**."),
    H("A palavra que muda tudo: 'obrigatório'"),
    P("A afirmação junta duas coisas verdadeiras (67%/33% e OOB funcionando como validação) e depois diz 'mesmo assim ... é obrigatório'. 'Mesmo assim' contradiz o que acabou de afirmar: se o OOB valida cada árvore, a separação à parte deixa de ser **obrigatória**. Palavras absolutas (**obrigatório, sempre, nunca, apenas, somente**) pedem uma pergunta: existe **algum** caso em que isso não vale? Aqui existe: o próprio OOB."),
    BOX("amber", "Nuance honesta (complemento):", "separar um conjunto de teste continua sendo **boa prática**, principalmente para o relatório final e se você usar o OOB para escolher hiperparâmetros (aí a estimativa vira otimista por ter sido usada na escolha). Também vale lembrar que o OOB não substitui k-fold ou hold-out como técnica geral de avaliação (nota 14). Mas 'boa prática' não é 'obrigatório para estimar o desempenho'."),
    BOX("emerald", "Conclusão da afirmação 4:", "**F.** Os dois primeiros pedaços estão certos (aproximações do slide 13), mas dizer que é **obrigatório** separar um conjunto à parte contradiz o próprio uso do OOB como validação."),
    QA([
        ("E se a frase fosse 'não é obrigatório separar um conjunto à parte para ter uma estimativa, pois o erro OOB já fornece uma'?", "Seria **V**: é o mesmo conteúdo sem a palavra absoluta."),
        ("E se dissesse 'o OOB substitui totalmente qualquer conjunto de teste'?", "Também seria uma frase perigosa (**sempre/totalmente**): não substitui o teste final nem o k-fold como técnica geral (complemento, nota 14). Leia o absoluto antes de julgar."),
    ]),
]})

# ---------------------------------------------------------------- passo 8: eliminação
elim_rows = []
for k, v in OPTS.items():
    cut = [i + 1 for i in range(4) if v[i] != OURS[i]]
    elim_rows.append([k, spaced(v)] + [("**" + c + "**" if v[i] != OURS[i] else c) for i, c in enumerate(v)] + ["afirmações " + ", ".join(map(str, cut)) if cut else "nenhuma: é a resposta"])
elim_text = []
for idx, val, killed, left in elim:
    elim_text.append(f"Afirmação {idx} = {val}: corta {', '.join(killed) if killed else 'ninguém'}; restam {', '.join(left)}.")
steps.append({"title": "Escolha por eliminação: confira a sua alternativa", "blocks": [
    P(f"Resultado das quatro análises: **{spaced(OURS)}** (afirmação 1 = V, 2 = F, 3 = V, 4 = F). Veja qual alternativa bate:"),
    TABLE(["Alt.", "Sequência", "1", "2", "3", "4", "Discorda de nós em"], elim_rows,
          "Em negrito, onde a alternativa discorda das nossas conclusões."),
    H("Eliminando passo a passo"),
    LIST(elim_text),
    BOX("blue", "Truque:", f"duas certezas já bastam: com **afirmação 2 = F** e **afirmação 4 = F**, só sobra a **D**. Os pares de afirmações que isolam a resposta são: " + ", ".join(f"({a}, {b})" for a, b in pairs) + ". Útil para **conferir**, nunca para **substituir** a justificativa de cada afirmação."),
    BOX("red", "Cuidado:", "se a sua análise de uma afirmação der uma sequência que **não existe** entre as alternativas, é sinal de erro de leitura (palavra absoluta, sujeito trocado) e não de prova mal feita. Volte e releia."),
    H("Confira a sua escolha"),
    CHOICE([dict(letter=k, seq=spaced(v), why=("É esta." if k == CORRECT else diff_text(k))) for k, v in OPTS.items()], CORRECT),
]})

# ---------------------------------------------------------------- passo 9: e se mudasse
steps.append({"title": "E se mudasse...? Variações que o professor pode fazer", "blocks": [
    P("O professor reaproveita o esqueleto e troca números ou uma palavra. Estas variações foram calculadas por código:"),
    TABLE(["Variação", "Conta", "O que muda"], [
        ["Valor real = 100 (a floresta acerta)", f"erros das árvores: 20, 0, 10, 20, 10 → média {frs(sc100['avg_ae'])}; floresta: |100 − 100| = {frs(sc100['f_err'])}", "Afirmação 1 continua **V** (0 < 12)."],
        ["Valor real = 130 (todas as árvores erram para baixo)", f"erros: 50, 30, 40, 10, 20 → média {frs(sc130['avg_ae'])}; floresta: |100 − 130| = {frs(sc130['f_err'])}", f"{frs(sc130['f_err'])} **não** é menor que {frs(sc130['avg_ae'])}: é **igual**. A afirmação 'menor' vira **F**."],
        ["As 5 árvores idênticas (todas preveem 100; real = 105)", f"erro de cada árvore = 5, média = {frs(sc_same['avg_ae'])}; floresta = {frs(sc_same['f_err'])}", "Sem diferença entre as árvores não há variância a cancelar: nenhum ganho."],
        ["Afirmação 2 com 'Boosting' no lugar de 'Bagging'", "—", "Passa a ser **V**."],
        ["Afirmação 3 com 'o Bagging simples também sorteia atributos'", "—", "Passa a ser **F** (slide 9: só a RF faz isso)."],
        ["Afirmação 4 com 'não é obrigatório separar...'", "—", "Passa a ser **V**."],
    ]),
    H("O que as três primeiras linhas ensinam"),
    LIST([
        "**Valor real = 130:** quando todas as árvores erram para o mesmo lado, a média herda o erro compartilhado. É o **viés**: o Bagging reduz variância, não viés (liga com a afirmação 2).",
        "**Árvores idênticas:** sem **diversidade** (bootstrap e sorteio de atributos) a média não ganha nada (liga com a afirmação 3).",
        "**Valor real = 100:** com erros para os dois lados, a média pode acertar quase tudo. É o caso 'feliz' que o enunciado ilustra.",
    ]),
    BOX("amber", "Em prova:", "se a afirmação 1 trouxesse o valor real = 130, **não bastaria** repetir 'a média reduz variância': você precisaria da conta (30 contra 30) para dizer que a comparação 'menor' falha. Por isso o professor pede o cálculo."),
]})

# ---------------------------------------------------------------- passo 10: resposta pronta
steps.append({"title": "Resposta pronta para escrever na prova", "blocks": [
    EQ(
        f"(1) V. Média = (80+100+90+120+110)/5 = 500/5 = 100. Erro da floresta = |100 − 105| = 5.\n"
        f"    Erros das árvores = 25, 5, 15, 15, 5; média = 65/5 = 13. Como 5 < 13, a média compensa\n"
        f"    erros de sinais opostos (menor variância): ilustra o Bagging. (erro² médio {frs(avg_se)} = {frs(f_se)} + {frs(var_p)})\n"
        f"(2) F. Treinar em sequência, cada modelo corrigindo os erros do anterior, é Boosting (reduz\n"
        f"    principalmente o viés). Bagging treina modelos independentes em paralelo e reduz a variância.\n"
        f"(3) V. RF = Bagging + sorteio de um subconjunto de atributos em cada divisão; isso deixa as\n"
        f"    árvores menos correlacionadas (mais diferentes) e reduz mais a variância da média.\n"
        f"(4) F. ~67% (exato ≈ 63,2%) treinam e ~33% (≈ 36,8%) são OOB e validam cada árvore. O erro OOB\n"
        f"    já estima o desempenho da floresta, então separar outro conjunto não é obrigatório.\n"
        f"Alternativa: V F V F = D."),
    BOX("blue", "Checklist antes de entregar:", "(1) escrevi a conta da afirmação 1 com os 5 erros e as duas médias? (2) disse **qual técnica** (Bagging ou Boosting) cada frase descreve? (3) citei os **dois sorteios** da RF? (4) apontei a palavra **obrigatório** e o motivo? (5) a sequência escolhida existe entre as alternativas?"),
    BOX("emerald", "Resumo em uma linha por afirmação:", "1 = média e erro (13 contra 5), 2 = sujeito trocado (Boosting), 3 = RF sorteia atributos, 4 = OOB já valida ('obrigatório' é falso)."),
    BOX("amber", "Fontes e limites:", "slides 6, 7, 9, 11, 12, 13, 16, 18 e 19 da Aula 14 e a nota 14 Ensemble Learning. A decomposição do erro quadrático, a fórmula da variância da média com correlação, as variações do passo 9 e a 'nuance honesta' do OOB são **(complemento)**. As quatro respostas V/F, a alternativa D e a sequência V F V F vêm da transcrição da prova; a conta de cada número foi conferida por código."),
]})

CHECK = dict(preds=preds, y=y, mean=float(mean), avg_ae=float(avg_ae), avg_se=float(avg_se), f_err=float(f_err),
             f_se=float(f_se), var_p=float(var_p), oob=[dict(n=o['n'], p=o['p']) for o in oob])
DATA = dict(titulo="Gabarito animado: AV1 Parte 2, Questão 3 (Bagging, Random Forest e Boosting)",
            sub="Quatro afirmações V/F com alternativas A–E. Marque o seu palpite, leia a demonstração e confira a alternativa.",
            steps=steps, check=CHECK)

# ------------------------------------------------------------------ HTML
pat = open(PATTERN, encoding='utf8').read()
nav = re.search(r'<nav.*?</nav>', pat, re.S).group(0).replace('bg-red-800 text-white', 'hover:bg-neutral-800')
assert nav.count('href=') == 117

JS = r'''
const { useState } = React;

function Rich({ text }) {
  const parts = String(text).split(/(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g);
  return <>{parts.map((p, i) => {
    if (p.startsWith("**")) return <b key={i}>{p.slice(2, -2)}</b>;
    if (p.startsWith("`")) return <code key={i} className="font-mono bg-neutral-100 px-1 rounded">{p.slice(1, -1)}</code>;
    const m = p.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (m) return <a key={i} href={m[2]} className="text-indigo-700 underline">{m[1]}</a>;
    return <span key={i}>{p}</span>;
  })}</>;
}

const KIND = { amber: "border-amber-500 bg-amber-50", emerald: "border-emerald-500 bg-emerald-50", red: "border-red-500 bg-red-50", blue: "border-blue-500 bg-blue-50" };
const fmt = (x, d) => (Number.isFinite(x) ? x.toFixed(d).replace(".", ",") : "—");

function Table({ head, rows, caption }) {
  return (
    <div className="my-3 overflow-x-auto">
      <table className="w-full text-sm border border-neutral-300">
        <thead className="bg-neutral-100">
          <tr>{head.map((h, i) => <th key={i} className="p-2 text-left border-b border-neutral-300">{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-b border-neutral-200">
              {r.map((c, j) => <td key={j} className="p-2 align-top"><Rich text={c} /></td>)}
            </tr>
          ))}
        </tbody>
      </table>
      {caption && <p className="text-xs text-neutral-500 mt-1"><Rich text={caption} /></p>}
    </div>
  );
}

function Calc({ title, rows }) {
  return (
    <div className="my-3 border border-indigo-200 rounded bg-indigo-50 p-3">
      <p className="text-xs uppercase tracking-wide text-indigo-800 font-semibold mb-2">{title}</p>
      {rows.map((r, i) => (
        <div key={i} className="flex flex-wrap items-baseline gap-2 mb-1.5 text-sm">
          <span className="text-xs bg-indigo-100 text-indigo-900 rounded px-1.5 py-0.5">{r.origin}</span>
          <span className="font-mono">{r.expr}</span>
          <span className="font-mono font-semibold">{r.value}</span>
        </div>
      ))}
    </div>
  );
}

function VF({ claim, answer }) {
  const [pick, setPick] = useState(null);
  return (
    <div className="my-3 border border-neutral-300 rounded p-3 bg-neutral-50">
      <p className="text-xs uppercase tracking-wide text-neutral-500 mb-1">Seu palpite antes da conta</p>
      <p className="text-sm mb-2"><Rich text={claim} /></p>
      <div className="flex gap-2">
        {["V", "F"].map(x => (
          <button key={x} onClick={() => setPick(x)}
            className={"px-4 py-1.5 rounded font-bold text-sm " + (pick === x ? "bg-indigo-700 text-white" : "bg-neutral-200 hover:bg-neutral-300")}>{x}</button>
        ))}
      </div>
      {pick && (
        <p className={"mt-2 text-sm fadein " + (pick === answer ? "text-emerald-800" : "text-red-800")}>
          {pick === answer ? "Acertou o palpite. " : "O palpite não bate. "}
          Gabarito: <b>{answer === "V" ? "Verdadeira" : "Falsa"}</b>. A demonstração está logo abaixo; confira se o seu motivo é o mesmo.
        </p>
      )}
    </div>
  );
}

function Choice({ options, correct }) {
  const [pick, setPick] = useState(null);
  const sel = options.find(o => o.letter === pick);
  return (
    <div className="my-3 border border-neutral-300 rounded p-3 bg-neutral-50">
      <p className="text-xs uppercase tracking-wide text-neutral-500 mb-2">Qual alternativa você marcaria?</p>
      <div className="flex flex-wrap gap-2">
        {options.map(o => (
          <button key={o.letter} onClick={() => setPick(o.letter)}
            className={"px-3 py-1.5 rounded text-sm font-semibold " + (pick === o.letter ? "bg-indigo-700 text-white" : "bg-neutral-200 hover:bg-neutral-300")}>
            {o.letter}) {o.seq}
          </button>
        ))}
      </div>
      {sel && (
        <p className={"mt-2 text-sm fadein " + (sel.letter === correct ? "text-emerald-800" : "text-red-800")}>
          {sel.letter === correct ? "Correto: alternativa " + correct + ". " : "Não é a " + sel.letter + ": " + sel.why + ". "}
          {sel.letter !== correct && <span>Volte às afirmações em que ela discorda e releia a demonstração.</span>}
        </p>
      )}
    </div>
  );
}

function ForestCalc({ initial, y0 }) {
  const [preds, setPreds] = useState(initial.map(String));
  const [y, setY] = useState(String(y0));
  const valid = (s) => String(s).trim() !== "" && Number.isFinite(Number(s));
  const ok = preds.every(valid) && valid(y);
  const nums = preds.map(Number), yy = Number(y), B = nums.length;
  let o = null;
  if (ok) {
    const mean = nums.reduce((a, b) => a + b, 0) / B;
    const ae = nums.map(p => Math.abs(p - yy));
    const avgAe = ae.reduce((a, b) => a + b, 0) / B;
    const avgSe = nums.reduce((a, p) => a + (p - yy) * (p - yy), 0) / B;
    const varP = nums.reduce((a, p) => a + (p - mean) * (p - mean), 0) / B;
    const fErr = Math.abs(mean - yy);
    o = { mean, ae, avgAe, avgSe, varP, fErr, fSe: fErr * fErr, minAe: Math.min(...ae) };
  }
  return (
    <div className="my-3 border border-indigo-200 rounded bg-white p-3 text-sm">
      <p className="text-xs uppercase tracking-wide text-indigo-800 font-semibold mb-2">Calculadora da floresta (5 árvores)</p>
      <div className="flex flex-wrap gap-2 items-center mb-3">
        {preds.map((p, i) => (
          <label key={i} className="text-xs">árvore {i + 1}{" "}
            <input value={p} onChange={e => setPreds(preds.map((q, j) => j === i ? e.target.value : q))}
              className="w-16 border border-neutral-300 rounded px-1 py-0.5 font-mono" />
          </label>
        ))}
        <label className="text-xs ml-2">valor real{" "}
          <input value={y} onChange={e => setY(e.target.value)} className="w-16 border border-neutral-300 rounded px-1 py-0.5 font-mono" />
        </label>
      </div>
      {!o ? <p className="text-red-700">Digite números em todos os campos.</p> : (
        <div>
          <table className="text-sm border border-neutral-300 mb-2">
            <thead className="bg-neutral-100"><tr><th className="p-1.5 border border-neutral-300">árvore</th><th className="p-1.5 border border-neutral-300">previsão</th><th className="p-1.5 border border-neutral-300">erro absoluto</th></tr></thead>
            <tbody>{nums.map((p, i) => (
              <tr key={i}><td className="p-1.5 border border-neutral-300 text-center">{i + 1}</td><td className="p-1.5 border border-neutral-300 text-center font-mono">{fmt(p, 1)}</td><td className="p-1.5 border border-neutral-300 text-center font-mono">{fmt(o.ae[i], 1)}</td></tr>
            ))}</tbody>
          </table>
          <ul className="space-y-0.5">
            <li>previsão da floresta (média): <b className="font-mono">{fmt(o.mean, 2)}</b></li>
            <li>erro da floresta: <b className="font-mono">{fmt(o.fErr, 2)}</b> · erro médio das árvores: <b className="font-mono">{fmt(o.avgAe, 2)}</b> · melhor árvore: <b className="font-mono">{fmt(o.minAe, 2)}</b></li>
            <li>erro² médio das árvores: <b className="font-mono">{fmt(o.avgSe, 2)}</b> = erro² da floresta <b className="font-mono">{fmt(o.fSe, 2)}</b> + variância entre as árvores <b className="font-mono">{fmt(o.varP, 2)}</b></li>
          </ul>
          <p className={"mt-2 font-semibold " + (o.fErr < o.avgAe - 1e-9 ? "text-emerald-800" : "text-amber-800")}>
            {o.fErr < o.avgAe - 1e-9 ? "Erro da floresta MENOR que o erro médio das árvores: a afirmação 1 vale." : "Erro da floresta IGUAL ao erro médio das árvores (todas as previsões ficam do mesmo lado do valor real): a média não corrige o erro compartilhado, e 'menor' deixa de valer."}
          </p>
        </div>
      )}
    </div>
  );
}

function OOBCalc({ initial }) {
  const [n, setN] = useState(String(initial));
  const v = parseInt(n, 10);
  const ok = Number.isFinite(v) && v >= 1 && v <= 1000000;
  const p = ok ? Math.pow(1 - 1 / v, v) : null;
  return (
    <div className="my-3 border border-indigo-200 rounded bg-white p-3 text-sm">
      <p className="text-xs uppercase tracking-wide text-indigo-800 font-semibold mb-2">Quantos exemplos ficam de fora (OOB)?</p>
      <label className="text-xs">n (tamanho do dataset){" "}
        <input value={n} onChange={e => setN(e.target.value)} className="w-24 border border-neutral-300 rounded px-1 py-0.5 font-mono" />
      </label>
      {!ok ? <p className="text-red-700 mt-2">Digite um inteiro entre 1 e 1000000.</p> : (
        <ul className="mt-2 space-y-0.5">
          <li>P(um exemplo fica de fora) = (1 − 1/{v})^{v} = <b className="font-mono">{fmt(p, 4)}</b> = <b className="font-mono">{fmt(100 * p, 1)}%</b></li>
          <li>P(entra na amostra) = <b className="font-mono">{fmt(100 * (1 - p), 1)}%</b></li>
          <li>limite quando n cresce: e⁻¹ = <b className="font-mono">{fmt(Math.exp(-1), 4)}</b> ({fmt(100 * Math.exp(-1), 1)}%)</li>
        </ul>
      )}
    </div>
  );
}

const WIDGETS = { ForestCalc, OOBCalc };

function Blocks({ blocks }) {
  return (
    <div>
      {blocks.map((b, i) => {
        switch (b.t) {
          case "p": return <p key={i} className="mb-2"><Rich text={b.text} /></p>;
          case "h": return <h3 key={i} className="font-semibold mt-4 mb-1 text-indigo-900">{b.text}</h3>;
          case "eq": return <pre key={i} className="font-mono text-sm bg-neutral-100 border border-neutral-300 rounded p-3 my-2 whitespace-pre-wrap">{b.text}</pre>;
          case "box": return (
            <div key={i} className={"border-l-4 p-3 rounded text-sm my-2 " + KIND[b.kind]}>
              {b.title && <b>{b.title} </b>}<Rich text={b.text} />
            </div>);
          case "table": return <Table key={i} head={b.head} rows={b.rows} caption={b.caption} />;
          case "calc": return <Calc key={i} title={b.title} rows={b.rows} />;
          case "list": return <ul key={i} className="list-disc ml-5 mb-2 text-sm space-y-1">{b.items.map((t, j) => <li key={j}><Rich text={t} /></li>)}</ul>;
          case "qa": return (
            <div key={i} className="my-2 space-y-2">
              {b.items.map((it, j) => (
                <details key={j} className="border border-neutral-300 rounded p-2 text-sm">
                  <summary className="cursor-pointer font-semibold"><Rich text={it.q} /></summary>
                  <div className="mt-2"><Rich text={it.a} /></div>
                </details>))}
            </div>);
          case "vf": return <VF key={i} claim={b.claim} answer={b.answer} />;
          case "choice": return <Choice key={i} options={b.options} correct={b.correct} />;
          case "widget": { const Wg = WIDGETS[b.name]; return <Wg key={i} {...b.props} />; }
          default: return null;
        }
      })}
    </div>
  );
}

function Stepper({ step, setStep, total }) {
  return (
    <div className="flex items-center justify-between mt-6">
      <button onClick={() => setStep(s => Math.max(0, s - 1))} disabled={step === 0}
        className="px-4 py-2 rounded bg-neutral-200 text-neutral-800 font-semibold disabled:opacity-40 disabled:cursor-not-allowed hover:bg-neutral-300">← Anterior</button>
      <div className="flex gap-1.5">
        {Array.from({ length: total }).map((_, i) => (
          <span key={i} className={"w-2.5 h-2.5 rounded-full " + (i === step ? "bg-indigo-700" : "bg-neutral-300")}></span>
        ))}
      </div>
      <button onClick={() => setStep(s => Math.min(total - 1, s + 1))} disabled={step === total - 1}
        className="px-4 py-2 rounded bg-indigo-700 text-white font-semibold disabled:opacity-40 disabled:cursor-not-allowed hover:bg-indigo-800">Próximo →</button>
    </div>
  );
}

function StepsView({ steps }) {
  const [step, setStep] = useState(0);
  React.useEffect(() => {
    const onKey = (e) => {
      const tag = e.target && e.target.tagName;
      if (tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA") return;
      if (e.key === "ArrowRight") setStep(s => Math.min(steps.length - 1, s + 1));
      if (e.key === "ArrowLeft") setStep(s => Math.max(0, s - 1));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [steps.length]);
  const s = steps[Math.min(step, steps.length - 1)];
  return (
    <div>
      <div className="border border-neutral-300 rounded-xl p-6 bg-white fadein" key={step}>
        <p className="text-xs uppercase tracking-wide text-neutral-500 mb-1">Passo {step + 1} de {steps.length}</p>
        <h2 className="text-lg font-bold mb-3">{s.title}</h2>
        <Blocks blocks={s.blocks} />
      </div>
      <Stepper step={step} setStep={setStep} total={steps.length} />
      <p className="text-xs text-neutral-400 mt-3 text-center">Dica: use as setas ← → do teclado. Fonte: slides da Aula 14 e nota 14 Ensemble Learning; o que não está no slide vem marcado como (complemento).</p>
    </div>
  );
}

// ---- refaz as contas principais ao carregar; se divergir do que o gerador gravou, avisa ----
function selfCheck(C) {
  const preds = C.preds, y = C.y, B = preds.length, bad = [];
  const mean = preds.reduce((a, b) => a + b, 0) / B;
  const avgAe = preds.reduce((a, p) => a + Math.abs(p - y), 0) / B;
  const avgSe = preds.reduce((a, p) => a + (p - y) * (p - y), 0) / B;
  const varP = preds.reduce((a, p) => a + (p - mean) * (p - mean), 0) / B;
  if (mean !== C.mean) bad.push("média");
  if (avgAe !== C.avg_ae) bad.push("erro absoluto médio");
  if (Math.abs(mean - y) !== C.f_err) bad.push("erro da floresta");
  if (avgSe !== C.avg_se) bad.push("erro² médio");
  if (varP !== C.var_p) bad.push("variância");
  if (Math.abs(avgSe - (C.f_se + varP)) > 1e-9) bad.push("decomposição");
  C.oob.forEach(o => { if (Math.abs(Math.pow(1 - 1 / o.n, o.n) - o.p) > 1e-9) bad.push("OOB n=" + o.n); });
  return bad;
}

const DATA = __DATA__;

function App() {
  const bad = selfCheck(DATA.check);
  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold text-indigo-950 mb-1">{DATA.titulo}</h1>
      <p className="text-sm text-neutral-600 mb-4">{DATA.sub}</p>
      {bad.length > 0 && <p className="mb-3 p-2 bg-red-100 text-red-800 text-sm rounded">Aviso: os números desta página divergem da conferência automática ({bad.join(", ")}). Não use o gabarito.</p>}
      <StepsView steps={DATA.steps} />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
'''

head = '''<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<title>Gabarito animado: AV1 Parte 2, Questão 3 (Bagging, Random Forest e Boosting)</title>
<script src="https://cdn.tailwindcss.com"></script>
<script src="https://unpkg.com/react@18/umd/react.development.js" crossorigin></script>
<script src="https://unpkg.com/react-dom@18/umd/react-dom.development.js" crossorigin></script>
<script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
<style>
  body { font-family: -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif; }
  @keyframes fadein { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
  .fadein { animation: fadein .35s ease-out; }
</style>
<!-- gerado: fork AV1 Parte 2 Q3 (Aula 14) -->
</head>
<body class="bg-neutral-50 text-neutral-900">

'''
html = (head + nav + '\n\n<div class="ml-52">\n<div id="root"></div>\n</div>\n\n<script type="text/babel">\n'
        + JS.replace('__DATA__', json.dumps(DATA, ensure_ascii=False)) + '</script>\n</body></html>\n')
assert '�' not in html
open(OUT, 'w', encoding='utf8').write(html)
print('ok', len(html), 'bytes;', len(steps), 'passos')
