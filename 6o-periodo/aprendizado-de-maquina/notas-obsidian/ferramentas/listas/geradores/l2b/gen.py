#!/usr/bin/env python3
"""Gera /tmp/listas-out/gabarito-lista2-b.html (Lista 2, Q6-Q15). Numeros por Fraction."""
import json, re, sys
from fractions import Fraction as F
VAULT = '/Users/agvms/Library/Mobile Documents/com~apple~CloudDocs/ObsidianVault/Machine Learning/aulas-html/av1/parte1/'
OUT = '/tmp/listas-out/gabarito-lista2-b.html'

def dec(x, n=3):
    if x is None: return 'indefinida (0/0)'
    return f'{float(x):.{n}f}'.replace('.', ',')
def frs(x):
    if x is None: return '0/0 = indefinida'
    return f'{x.numerator}/{x.denominator} = {dec(x)}' if x.denominator != 1 else f'{x.numerator}'
def pct(x):
    return 'indefinida' if x is None else (f'{float(x)*100:.1f}%'.replace('.', ','))
def div(a, b): return None if b == 0 else F(a, b)
def f1(p, r):
    if p is None or r is None or p + r == 0: return None
    return 2 * p * r / (p + r)

def ovr(M):
    k = len(M); n = sum(map(sum, M)); out = []
    for i in range(k):
        vp = M[i][i]; col = sum(M[r][i] for r in range(k)); row = sum(M[i])
        fp, fn = col - vp, row - vp; vn = n - vp - fp - fn
        P, R, S = div(vp, vp + fp), div(vp, vp + fn), div(vn, vn + fp)
        out.append(dict(vp=vp, fp=fp, fn=fn, vn=vn, P=P, R=R, S=S, F1=f1(P, R), sup=row, col=col))
    acc = F(sum(M[i][i] for i in range(k)), n)
    return out, acc, n

def transpose(M): return [list(r) for r in zip(*M)]

# ---------- blocos ----------
P = lambda t: {"t": "p", "text": t}
H = lambda t: {"t": "h", "text": t}
EQ = lambda t: {"t": "eq", "text": t}
BOX = lambda kind, title, text: {"t": "box", "kind": kind, "title": title, "text": text}
LIST = lambda items: {"t": "list", "items": items}
TABLE = lambda head, rows, caption=None: {"t": "table", "head": head, "rows": rows, "caption": caption}
CALC = lambda title, rows: {"t": "calc", "title": title, "rows": [{"origin": o, "expr": e, "value": v} for o, e, v in rows]}
REVEAL = lambda blocks, label="Mostrar o resultado": {"t": "reveal", "label": label, "blocks": blocks}
PROF = lambda labels, M, layout="lista", caption=None: {"t": "profmatrix", "labels": labels, "M": M, "layout": layout, "caption": caption}
def AMAT(labels, M, focus=0, caption=None, wrong=False):
    return {"t": "amatrix", "labels": labels, "M": M, "focus": focus, "caption": caption, "wrong": wrong}
LEG = BOX("blue", "Etiquetas de origem:", "**da tabela** = número lido na matriz do professor · **fórmula** = regra da Aula 05 · **passo anterior** = calculado acima · **complemento** = não está nos slides do professor (veio de fora e está marcado).")

def binary_reading_steps(qid, M, posname="P", negname="N", contexto=""):
    """Passos 'como ler esta tabela' + 'leitura errada' para uma matriz 2x2 do professor."""
    (vp, fn), (fp, vn) = M
    rowP, rowN, colP, colN = vp + fn, fp + vn, vp + fp, fn + vn
    c, acc, n = ovr(M)
    Pr, Rc = c[0]['P'], c[0]['R']
    T = transpose(M)
    ct, _, _ = ovr(T)
    s1 = {"title": f"{qid} · Como ler esta tabela", "blocks": [
        P("É assim que o professor desenhou (copiado da lista): **'Predito' em cima** e **'Real' na lateral esquerda**."),
        PROF(["P", "N"], M, "lista"),
        P("Leia cada número fazendo duas perguntas: **em que linha ele está?** (isso é o que o caso **era de verdade**) e **em que coluna ele está?** (isso é o que o **modelo disse**). Linha = Real, coluna = Predito."),
        AMAT(["P", "N"], M, 0, "Classe positiva = P. Verde = VP, laranja = FN, vermelho = FP, cinza = VN. A coluna Σ da direita soma a linha; a linha Σ de baixo soma a coluna."),
        TABLE(["Célula", "Linha (era de verdade)", "Coluna (o modelo disse)", "Nome", "Valor"], [
            ["canto de cima, à esquerda", "P", "P", "**VP** (acertou um positivo)", str(vp)],
            ["canto de cima, à direita", "P", "N", "**FN** (perdeu um positivo: 'omissão')", str(fn)],
            ["canto de baixo, à esquerda", "N", "P", "**FP** (alarme falso: 'excesso')", str(fp)],
            ["canto de baixo, à direita", "N", "N", "**VN** (acertou um negativo)", str(vn)],
        ]),
        BOX("emerald", "Truque para nunca errar:", f"**some a linha** e você tem quantos casos **existiam de verdade** daquela classe (o *support*): linha P = {vp} + {fn} = **{rowP}** positivos reais; linha N = {fp} + {vn} = **{rowN}** negativos reais. **Some a coluna** e você tem quantas vezes o modelo **previu** aquela classe: coluna P = {vp} + {fp} = **{colP}** previsões 'P'; coluna N = {fn} + {vn} = **{colN}** previsões 'N'. O **recall** divide pela **linha** (Real), a **precisão** divide pela **coluna** (Predito). Para lembrar: **R**ecall ↔ **R**eal, **P**recisão ↔ **P**redito *(o mnemônico é complemento)*."),
        LEG,
    ]}
    s2 = {"title": f"{qid} · A leitura errada mais comum (e o que ela faria com a sua nota)", "blocks": [
        P("O erro típico é ler a tabela **de lado**: tratar a coluna como se fosse o Real. É o mesmo que **transpor** a matriz. A diagonal (acertos) não muda, mas **FP e FN trocam de lugar**, e com eles **precisão e recall trocam de valor**."),
        AMAT(["P", "N"], T, 0, "Matriz lida ERRADO (transposta): o que era FN virou FP e vice-versa.", True),
        TABLE(["Métrica", "Leitura certa (linha = Real)", "Leitura errada (coluna = Real)"], [
            ["precisão de P = VP/(VP+FP)", f"{vp}/({vp}+{fp}) = {dec(Pr)}", f"{vp}/({vp}+{fn}) = {dec(ct[0]['P'])}"],
            ["recall de P = VP/(VP+FN)", f"{vp}/({vp}+{fn}) = {dec(Rc)}", f"{vp}/({vp}+{fp}) = {dec(ct[0]['R'])}"],
            ["acurácia = diagonal / total", f"({vp}+{vn})/{n} = {dec(acc)}", f"({vp}+{vn})/{n} = {dec(acc)} (igual)"],
        ], "A acurácia não denuncia o erro de leitura, porque a diagonal é a mesma. Por isso o erro passa despercebido."),
        BOX("red", "Atenção à figura do slide 7 da Aula 05:", "ela coloca **Classes Reais nas colunas e Predição nas linhas**, ao contrário dos slides 14, 21, 23 e 30, das listas e da prova. Não decore a posição do VP: **procure onde está escrito 'Real'** a cada tabela nova."),
    ]}
    return [s1, s2]

def binary_calc_step(qid, M):
    (vp, fn), (fp, vn) = M
    c, acc, n = ovr(M); x = c[0]; y = c[1]
    rows = [
        ("da tabela", "VP = linha P, coluna P", str(vp)),
        ("da tabela", "FN = linha P, coluna N", str(fn)),
        ("da tabela", "FP = linha N, coluna P", str(fp)),
        ("da tabela", "VN = linha N, coluna N", str(vn)),
        ("fórmula", f"acurácia = (VP+VN)/total = ({vp}+{vn})/{n}", frs(acc)),
        ("fórmula", f"precisão = VP/(VP+FP) = {vp}/({vp}+{fp})", frs(x['P'])),
        ("fórmula", f"recall (sensibilidade) = VP/(VP+FN) = {vp}/({vp}+{fn})", frs(x['R'])),
        ("fórmula", f"especificidade = VN/(VN+FP) = {vn}/({vn}+{fp})", frs(x['S'])),
        ("passo anterior", f"F1 = 2·P·R/(P+R) = 2·{dec(x['P'])}·{dec(x['R'])}/({dec(x['P'])}+{dec(x['R'])})", dec(x['F1']) if x['F1'] is not None else 'indefinido'),
    ]
    blocks = [P("A lista pede uma leitura qualitativa, mas **na prova o professor cobra a conta**. Aqui estão todas, para você conferir a intuição."),
              REVEAL([CALC("De onde vem cada valor (classe positiva = P)", rows),
                      P(f"Visto pela classe N (a outra classe como positiva): precisão de N = VN/(VN+FN) = {vn}/({vn}+{fn}) → **{frs(y['P'])}**; recall de N = VN/(VN+FP) = {vn}/({vn}+{fp}) → **{frs(y['R'])}**.")])]
    return {"title": f"{qid} · As contas, todas (por código)", "blocks": blocks}

def item(qid, letra, pergunta, pede, resposta):
    return {"title": f"{qid} · Item ({letra})", "blocks": [
        P(f"**({letra}) {pergunta}**"),
        BOX("amber", "O que este item pede (em português simples):", pede),
        REVEAL(resposta)]}

def enun(qid, M, perguntas, labels=("P", "N"), extra=None):
    b = [P(f"**{qid}** (Lista de Exercícios 2, transcrita da imagem da lista)."), PROF(list(labels), M, "lista")]
    if extra: b.append(P(extra))
    b.append(LIST([f"**{l})** {t}" for l, t in perguntas]))
    return {"title": f"{qid} · Enunciado", "blocks": b}

# ======================= ABA 0: LEIA PRIMEIRO =======================
ex = [[8, 2, 0], [2, 9, 1], [0, 1, 7]]
cex, accx, nx = ovr(ex)
leia = [
 {"title": "Os três jeitos de desenhar a mesma matriz", "blocks": [
   P("O professor usa **três desenhos** para a matriz de confusão. A informação é a mesma; o que muda é **onde estão os rótulos**. Se você não achar os rótulos primeiro, lê tudo trocado."),
   H("1. Nas listas e nos slides 14, 21, 23 e 30: 'Predito' em cima, 'Real' na lateral"),
   PROF(["P", "N"], [["VP", "FN"], ["FP", "VN"]], "lista", "A palavra 'Predito' fica sobre as colunas; 'Real' fica à esquerda das linhas."),
   H("2. Na prova (AV1 Parte 1, Q3): o canto 'Real \\ Predito'"),
   PROF(["P", "N"], [["VP", "FN"], ["FP", "VN"]], "prova", "Leia o canto como uma fração de eixos: o que vem **antes da barra (Real) vale para as linhas** (a lateral); o que vem **depois (Predito) vale para as colunas** (o topo). É a mesma tabela do desenho 1."),
   H("3. Na figura do slide 7 da Aula 05: eixos invertidos"),
   PROF(["P", "N"], [["VP", "FP"], ["FN", "VN"]], "slide7", "Aqui as **colunas são o Real** e as **linhas são a Predição**. VP e VN continuam na diagonal, mas **FP e FN trocam de canto**."),
   BOX("red", "Regra:", "antes de qualquer conta, **ache a palavra 'Real'**. O eixo onde ela está diz o que cada caso **era de verdade**; o outro eixo diz o que o **modelo respondeu**."),
 ]},
 {"title": "Ler uma célula em 3 perguntas", "blocks": [
   LIST(["**Em que linha está?** Com o Real na lateral, a linha é a classe **verdadeira**.",
         "**Em que coluna está?** Com o Predito em cima, a coluna é a classe que o **modelo previu**.",
         "**Linha e coluna são a mesma classe?** Então é **acerto** (está na diagonal). Se forem diferentes, é **erro**, e o nome do erro depende de qual classe você escolheu como positiva."]),
   P("Exemplo da Questão 8 da lista: a célula com **80** está na linha **P** e na coluna **N**. Logo eram 80 casos **positivos de verdade** que o modelo **chamou de negativos**: são **falsos negativos** (o modelo deixou passar)."),
   AMAT(["P", "N"], [[20, 80], [10, 90]], 0, "Questão 8 anotada: o 80 é FN, o 10 é FP."),
 ]},
 {"title": "Truque para nunca errar: somar linha e somar coluna", "blocks": [
   TABLE(["O que você soma", "O que o total significa", "Onde entra"], [
     ["a **linha** de uma classe", "quantos casos **existiam de verdade** daquela classe (o **support**)", "denominador do **recall** (VP + FN) e o peso da média **ponderada**"],
     ["a **coluna** de uma classe", "quantas vezes o modelo **previu** aquela classe", "denominador da **precisão** (VP + FP)"],
     ["a **diagonal**", "quantos acertos houve", "numerador da **acurácia**"],
     ["a matriz inteira", "quantos casos foram testados", "denominador da **acurácia**"],
   ]),
   BOX("emerald", "Mnemônico (complemento):", "**R**ecall ↔ **R**eal (linha) e **P**recisão ↔ **P**redito (coluna). Vale quando o Real está na lateral, como nas listas e na prova."),
   P("Se a soma de uma **coluna** é **0**, o modelo **nunca previu** aquela classe: a precisão dela fica **0/0, indefinida** (é o item (d) da Q3 da prova e a Questão 6 desta lista)."),
 ]},
 {"title": "Folha de fórmulas: fórmula → de onde pegar cada termo", "blocks": [
   TABLE(["Métrica", "Fórmula", "De onde pegar cada termo (Real na lateral)", "Pergunta que responde"], [
     ["Acurácia", "(VP + VN) / total", "VP e VN = diagonal; total = soma de tudo", "quantos o modelo acertou no geral?"],
     ["Precisão", "VP / (VP + FP)", "VP = diagonal da classe; VP + FP = **coluna** da classe", "quando o modelo diz 'sim', quantas vezes é 'sim' mesmo?"],
     ["Recall (sensibilidade)", "VP / (VP + FN)", "VP + FN = **linha** da classe", "dos positivos que existem, quantos o modelo achou?"],
     ["Especificidade", "VN / (VN + FP)", "VN + FP = **linha** da classe negativa", "dos negativos que existem, quantos o modelo reconheceu?"],
     ["F1", "2·P·R / (P + R)", "P e R calculados antes", "precisão e recall equilibrados"],
     ["Macro", "média simples das classes", "uma métrica por classe, soma, divide pelo nº de classes", "cada classe pesa igual (a rara conta tanto quanto a comum)"],
     ["Ponderada (weighted)", "Σ métrica·support / total", "support = soma da **linha** de cada classe", "classes grandes pesam mais"],
     ["Recall micro", "Σ VP / Σ (VP + FN)", "soma da diagonal / total", "é igual à **acurácia** (junta todos os acertos)"],
   ]),
   LEG,
 ]},
 {"title": "No 3×3: one-vs-rest, uma classe de cada vez (slide 23)", "blocks": [
   P("Com três classes não existe 'o' VP: cada classe tem o seu. Escolha a classe que está avaliando e trate **ela** como positiva e **as outras duas juntas** como negativas."),
   TABLE(["Termo", "Onde está (classe i)"], [
     ["VP", "a célula **(linha i, coluna i)**, na diagonal"],
     ["FP", "o **resto da coluna i** (outras classes que o modelo chamou de i)"],
     ["FN", "o **resto da linha i** (casos de i que o modelo chamou de outra coisa)"],
     ["VN", "tudo que **não** está na linha i nem na coluna i"],
   ]),
   P("Clique numa classe para ver as células mudarem de papel (exemplo do slide 23, 30 amostras):"),
   {"t": "widget", "name": "OVR", "props": {"labels": ["A", "B", "C"], "M": ex, "per": [
       {"vp": x['vp'], "fp": x['fp'], "fn": x['fn'], "vn": x['vn'], "P": frs(x['P']), "R": frs(x['R']), "S": frs(x['S']), "F1": dec(x['F1'])} for x in cex]}},
   P(f"Conferência com o slide 24 (classe B): VP = 9, FP = 2 + 1 = 3, FN = 2 + 1 = 3, VN = 8 + 0 + 0 + 7 = 15. Pelo código: VP = {cex[1]['vp']}, FP = {cex[1]['fp']}, FN = {cex[1]['fn']}, VN = {cex[1]['vn']}."),
 ]},
]

# ======================= Q6 =======================
M6 = [[50, 0], [50, 0]]
c6, a6, n6 = ovr(M6)
q6 = [enun("Questão 6", M6, [("a", "Sem calcular tudo, descreva precisão e recall qualitativamente"), ("b", "O modelo parece bom olhando só recall?"), ("c", "O que ele está fazendo na prática?")])] \
  + binary_reading_steps("Q6", M6) + [binary_calc_step("Q6", M6),
  item("Q6", "a", "Sem calcular tudo, descreva precisão e recall qualitativamente", "dizer, olhando a tabela, se precisão e recall são altos ou baixos e por quê.", [
     P(f"**Recall de P perfeito**: a linha P é {M6[0][0]} | {M6[0][1]}; todos os {c6[0]['sup']} positivos reais caíram na coluna P, nenhum foi perdido (FN = 0). Recall = {frs(c6[0]['R'])}."),
     P(f"**Precisão de P só razoável (metade)**: a coluna P soma {c6[0]['col']}, mas só {c6[0]['vp']} desses eram positivos; os outros {c6[0]['fp']} eram negativos (FP). Precisão = {frs(c6[0]['P'])}: **metade dos alarmes é falsa**."),
     P(f"Para a classe N a coluna é **0 | 0**: o modelo **nunca disse N**. Precisão de N = 0/0, **indefinida**; recall de N = 0/{c6[1]['sup']} = **0**; especificidade = VN/(VN+FP) = 0/50 = **0**."),
  ]),
  item("Q6", "b", "O modelo parece bom olhando só recall?", "julgar se recall sozinho basta.", [
     P(f"**Parece ótimo e não é.** Recall = 1 (100%) porque o modelo diz 'P' para **tudo**. Recall só olha a linha P: não vê os {M6[1][0]} negativos marcados como P. A especificidade (0) e a precisão ({dec(c6[0]['P'])}) mostram o problema; a acurácia é {frs(a6)}, igual a um chute de moeda."),
  ]),
  item("Q6", "c", "O que ele está fazendo na prática?", "descrever o comportamento do modelo em uma frase.", [
     P("**Está classificando todo mundo como positivo** (classificador constante). A coluna N vazia é a assinatura disso. Ele não aprendeu nada sobre os dados: um alarme que toca sempre 'acerta' todos os incêndios, mas também toca quando não há fogo."),
  ])]

# ======================= Q7 =======================
M7 = [[5, 45], [0, 950]]
c7, a7, n7 = ovr(M7)
base7 = F(M7[1][0] + M7[1][1], n7)
q7 = [enun("Questão 7", M7, [("a", "Por que a acurácia engana nesse caso?"), ("b", "Qual métrica expõe o problema imediatamente?"), ("c", "Que mudança simples poderia melhorar o modelo?")])] \
  + binary_reading_steps("Q7", M7) + [binary_calc_step("Q7", M7),
  item("Q7", "a", "Por que a acurácia engana nesse caso?", "explicar por que um número alto de acurácia esconde um modelo ruim.", [
     P(f"Acurácia = ({M7[0][0]} + {M7[1][1]})/{n7} = **{pct(a7)}**. Mas a linha P soma só {c7[0]['sup']} de {n7} casos ({pct(F(c7[0]['sup'], n7))}): a base é **desbalanceada**."),
     P(f"Um modelo que dissesse **sempre N** teria acurácia {M7[1][1]+M7[1][0]}/{n7} = **{pct(base7)}**, quase o mesmo. Os 950 VN 'carregam' a acurácia, enquanto o modelo **perde {M7[0][1]} dos {c7[0]['sup']} positivos**. É o exemplo do slide 15 (679 A e 21 B → 97%)."),
  ]),
  item("Q7", "b", "Qual métrica expõe o problema imediatamente?", "apontar a métrica que cai quando o modelo perde positivos.", [
     P(f"O **recall** da classe P: {M7[0][0]}/({M7[0][0]} + {M7[0][1]}) = **{frs(c7[0]['R'])}** ({pct(c7[0]['R'])}). O modelo acha só 1 em cada 10 positivos. O F1 também denuncia: **{dec(c7[0]['F1'])}**."),
     BOX("amber", "Armadilha:", f"a precisão aqui é **{frs(c7[0]['P'])}** (perfeita): as 5 vezes que o modelo disse P estavam certas. Precisão alta **não** salva um modelo que quase nunca diz P."),
  ]),
  item("Q7", "c", "Que mudança simples poderia melhorar o modelo?", "propor uma ação concreta.", [
     LIST(["**Baixar o limiar de decisão (threshold)** para o modelo dizer P com menos certeza: troca um pouco de precisão por muito recall *(complemento: threshold não aparece nos slides; veja a Questão 10)*.",
           "**Balancear o treino** (dar mais peso à classe rara, ou mais exemplos dela) *(complemento)*.",
           "Avaliar com **recall/F1** e com **validação estratificada** (Aula 04), não só com acurácia."]),
  ])]

# ======================= Q8 =======================
M8 = [[20, 80], [10, 90]]
c8, a8, n8 = ovr(M8)
q8 = [enun("Questão 8", M8, [("a", "O modelo é mais sensível ou mais específico?"), ("b", "Ele erra mais por omissão ou por excesso?"), ("c", "Em qual aplicação isso seria crítico?")])] \
  + binary_reading_steps("Q8", M8) + [binary_calc_step("Q8", M8),
  item("Q8", "a", "O modelo é mais sensível ou mais específico?", "comparar sensibilidade (recall de P) com especificidade (recall de N).", [
     P(f"Sensibilidade = {M8[0][0]}/({M8[0][0]}+{M8[0][1]}) = **{frs(c8[0]['R'])}**; especificidade = {M8[1][1]}/({M8[1][1]}+{M8[1][0]}) = **{frs(c8[0]['S'])}**. É **muito mais específico**: reconhece bem os negativos (o 'júri cético' do slide 19) e quase não acha os positivos."),
  ]),
  item("Q8", "b", "Ele erra mais por omissão ou por excesso?", "comparar FN (omissão: deixou passar) com FP (excesso: alarme falso).", [
     P(f"**Por omissão.** FN = {M8[0][1]} (positivos reais que ele chamou de N) contra FP = {M8[1][0]} (negativos que ele chamou de P). Ele deixa passar 8 vezes mais do que inventa."),
  ]),
  item("Q8", "c", "Em qual aplicação isso seria crítico?", "dar um exemplo em que FN é caro.", [
     P("Onde **perder um positivo é grave**: diagnóstico de câncer, detecção de fraude, alarme de incêndio (o 'há fogo, mas o alarme não toca' do slide 6). Com recall de 0,2, 4 em cada 5 doentes iriam para casa sem tratamento."),
  ])]

# ======================= Q9 =======================
MA = [[90, 10], [80, 20]]; MB = [[60, 40], [10, 90]]
cA, aA, nA = ovr(MA); cB, aB, nB = ovr(MB)
q9 = [{"title": "Questão 9 · Enunciado", "blocks": [
        P("**Questão 9** (Lista de Exercícios 2). Dois modelos:"), H("Modelo A"), PROF(["P", "N"], MA, "lista"), H("Modelo B"), PROF(["P", "N"], MB, "lista"),
        LIST(["**a)** Qual tem maior recall?", "**b)** Qual tem maior precisão?", "**c)** Escolha para: câncer; spam"])]}] \
  + binary_reading_steps("Q9 · Modelo A", MA) + binary_reading_steps("Q9 · Modelo B", MB) + [
  {"title": "Q9 · As contas dos dois modelos", "blocks": [REVEAL([TABLE(["Métrica", "Modelo A", "Modelo B"], [
      ["VP / FN / FP / VN (da tabela)", f"{MA[0][0]} / {MA[0][1]} / {MA[1][0]} / {MA[1][1]}", f"{MB[0][0]} / {MB[0][1]} / {MB[1][0]} / {MB[1][1]}"],
      ["recall = VP/(VP+FN) (linha P)", f"90/100 = {dec(cA[0]['R'])}", f"60/100 = {dec(cB[0]['R'])}"],
      ["precisão = VP/(VP+FP) (coluna P)", f"90/170 = {dec(cA[0]['P'])}", f"60/70 = {dec(cB[0]['P'])}"],
      ["especificidade = VN/(VN+FP)", f"20/100 = {dec(cA[0]['S'])}", f"90/100 = {dec(cB[0]['S'])}"],
      ["F1", dec(cA[0]['F1']), dec(cB[0]['F1'])],
      ["acurácia", f"110/200 = {dec(aA)}", f"150/200 = {dec(aB)}"],
  ])])]},
  item("Q9", "a", "Qual tem maior recall?", "comparar as linhas P dos dois modelos.", [
     P(f"**Modelo A**: recall {dec(cA[0]['R'])} contra {dec(cB[0]['R'])}. Na linha P, A perde só 10 positivos; B perde 40.")]),
  item("Q9", "b", "Qual tem maior precisão?", "comparar as colunas P dos dois modelos.", [
     P(f"**Modelo B**: precisão {dec(cB[0]['P'])} contra {dec(cA[0]['P'])}. A coluna P de A tem 80 negativos misturados (90 + 80 = 170 alarmes, só 90 certos); a de B tem só 10 (60 + 10 = 70).")]),
  item("Q9", "c", "Escolha para: câncer; spam", "escolher o modelo pelo **custo do erro** em cada aplicação: qual erro dói mais, FN ou FP?", [
     TABLE(["Aplicação", "Positivo =", "Erro mais caro", "Métrica a priorizar", "Escolha"], [
       ["câncer", "doente", "**FN**: mandar um doente para casa sem tratamento", "recall", f"**Modelo A** (recall {dec(cA[0]['R'])})"],
       ["spam", "spam", "**FP**: e-mail importante do chefe indo para o lixo", "precisão", f"**Modelo B** (precisão {dec(cB[0]['P'])})"],
     ]),
     P("São exatamente os exemplos dos slides 16 (spam, precisão) e 17 (câncer, recall) da Aula 05. Justifique pela consequência do erro, não pelo número sozinho."),
  ])]

# ======================= Q10 =======================
scores = [(0.95, 'P'), (0.85, 'P'), (0.80, 'N'), (0.70, 'P'), (0.60, 'N'), (0.55, 'N'), (0.45, 'P'), (0.40, 'N'), (0.30, 'N'), (0.20, 'N')]
def thr(t):
    vp = sum(1 for s, y in scores if s >= t and y == 'P'); fp = sum(1 for s, y in scores if s >= t and y == 'N')
    fn = sum(1 for s, y in scores if s < t and y == 'P')
    return vp, fp, fn, div(vp, vp + fp), div(vp, vp + fn)
t1, t2 = thr(0.40), thr(0.75)
q10 = [{"title": "Questão 10 · Enunciado", "blocks": [P("**Questão 10.** Um modelo tem: recall alto; precisão baixa."),
        LIST(["**a)** Descreva como a matriz de confusão deve ser", "**b)** O que isso diz sobre o threshold?", "**c)** Como melhorar a precisão?"]),
        BOX("amber", "O que a questão pede (em português simples):", "aqui não há tabela: você tem de **desenhar** a tabela a partir das métricas. Recall vem da **linha** P; precisão vem da **coluna** P.")]},
  item("Q10", "a", "Descreva como a matriz de confusão deve ser", "dizer quais células são grandes e quais são pequenas.", [
     LIST(["**Recall alto** → a **linha P** quase toda na coluna P: **FN pequeno**.",
           "**Precisão baixa** → a **coluna P** cheia de negativos: **FP grande** (a célula linha N, coluna P)."]),
     P("Exemplo concreto: o Modelo A da Questão 9."),
     AMAT(["P", "N"], MA, 0, f"Modelo A: FN = 10 (pequeno), FP = 80 (grande). Recall {dec(cA[0]['R'])}, precisão {dec(cA[0]['P'])}."),
  ]),
  item("Q10", "b", "O que isso diz sobre o threshold?", "relacionar 'diz sim fácil demais' com o limiar de decisão.", [
     P("O modelo diz 'positivo' **com pouca certeza**: o **limiar (threshold) está baixo**. Ele prefere não perder ninguém, à custa de muitos alarmes falsos *(complemento: threshold não está nos slides da Aula 05)*."),
     P("Demonstração com 10 casos, cada um com a 'certeza' (score) que o modelo dá para P *(complemento, exemplo inventado)*:"),
     TABLE(["score", "real"], [[str(s).replace('.', ','), y] for s, y in scores]),
     TABLE(["Limiar", "VP", "FP", "FN", "Precisão", "Recall"], [
        ["0,40 (baixo)", str(t1[0]), str(t1[1]), str(t1[2]), frs(t1[3]), frs(t1[4])],
        ["0,75 (alto)", str(t2[0]), str(t2[1]), str(t2[2]), frs(t2[3]), frs(t2[4])],
     ], "Subir o limiar troca recall por precisão."),
  ]),
  item("Q10", "c", "Como melhorar a precisão?", "dar ações que reduzam FP.", [
     LIST(["**Subir o threshold** (o modelo só diz P com mais certeza): menos FP, mais precisão, recall cai (tabela do item b) *(complemento)*.",
           "Melhorar o modelo: atributos que separem melhor P de N, mais dados de N, ajuste de hiperparâmetros.",
           "Escolher a métrica pelo custo: se FP custa caro (spam), priorize precisão; se FN custa caro, aceite precisão menor."]),
  ])]

# ======================= Q11, Q12 (3x3) =======================
def tri_steps(qid, M, labels, perguntas):
    c, acc, n = ovr(M); ct, _, _ = ovr(transpose(M))
    steps = [enun(qid, M, perguntas, labels)]
    steps.append({"title": f"{qid} · Como ler esta tabela (3×3)", "blocks": [
        P("Mesmo desenho da lista: **'Predito' em cima, 'Real' na lateral**. Cada linha é a classe verdadeira; cada coluna é o que o modelo respondeu. A **diagonal** são os acertos."),
        PROF(labels, M, "lista"),
        TABLE(["Classe", "Soma da linha (casos reais = support)", "Soma da coluna (vezes que o modelo previu)", "Diagonal (acertos)"],
              [[l, " + ".join(map(str, M[i])) + f" = **{c[i]['sup']}**", " + ".join(str(M[r][i]) for r in range(3)) + f" = **{c[i]['col']}**", str(c[i]['vp'])] for i, l in enumerate(labels)]),
        P("Clique em cada classe para ver VP, FP (resto da coluna), FN (resto da linha) e VN (o resto):"),
        {"t": "widget", "name": "OVR", "props": {"labels": labels, "M": M, "per": [
            {"vp": x['vp'], "fp": x['fp'], "fn": x['fn'], "vn": x['vn'], "P": frs(x['P']), "R": frs(x['R']), "S": frs(x['S']), "F1": dec(x['F1'])} for x in c]}},
    ]})
    steps.append({"title": f"{qid} · A leitura errada (trocar linha por coluna)", "blocks": [
        P("Se você ler a coluna como Real, cada classe troca **precisão por recall**:"),
        TABLE(["Classe", "Precisão certa", "Recall certo", "Precisão lida errado", "Recall lido errado"],
              [[l, dec(c[i]['P']), dec(c[i]['R']), dec(ct[i]['P']), dec(ct[i]['R'])] for i, l in enumerate(labels)]),
        BOX("red", "Por isso:", "ache o 'Real' antes de começar. A acurácia não muda com o erro de leitura, então ela não te avisa."),
    ]})
    rows = []
    for i, l in enumerate(labels):
        x = c[i]
        rows += [("da tabela", f"{l}: VP = célula ({l},{l})", str(x['vp'])),
                 ("da tabela", f"{l}: FP = resto da coluna {l}", f"{x['col']} − {x['vp']} = {x['fp']}"),
                 ("da tabela", f"{l}: FN = resto da linha {l}", f"{x['sup']} − {x['vp']} = {x['fn']}"),
                 ("fórmula", f"{l}: precisão = {x['vp']}/{x['col']}", frs(x['P'])),
                 ("fórmula", f"{l}: recall = {x['vp']}/{x['sup']}", frs(x['R'])),
                 ("passo anterior", f"{l}: F1", dec(x['F1']))]
    mP = sum(x['P'] for x in c) / 3; mR = sum(x['R'] for x in c) / 3; mF = sum(x['F1'] for x in c) / 3
    wR = sum(x['R'] * x['sup'] for x in c) / n
    rows += [("fórmula", "acurácia = diagonal / total", f"{sum(x['vp'] for x in c)}/{n} = {dec(acc)}"),
             ("fórmula", "recall macro = média simples", dec(mR)), ("fórmula", "precisão macro", dec(mP)), ("fórmula", "F1 macro", dec(mF)),
             ("fórmula", "recall ponderado = Σ recall·support / total", f"{dec(wR)} (= acurácia)")]
    steps.append({"title": f"{qid} · As contas, todas (por código)", "blocks": [P("A lista diz 'sem calcular tudo'; na prova o professor cobra a conta. Aqui está tudo para conferir."), REVEAL([CALC("De onde vem cada valor (one-vs-rest)", rows)])]})
    return steps, c, acc, n, mR

M11 = [[50, 0, 0], [20, 5, 5], [20, 5, 5]]
s11, c11, a11, n11, mR11 = tri_steps("Questão 11", M11, ["A", "B", "C"], [("a", "Qual classe está dominando o modelo?"), ("b", "Qual classe está sendo negligenciada?"), ("c", "A acurácia seria confiável aqui?")])
q11 = s11 + [
  item("Q11", "a", "Qual classe está dominando o modelo?", "achar a classe que o modelo prevê demais.", [
     P(f"**A classe A.** A coluna A soma **{c11[0]['col']}** de {n11} previsões, embora só {c11[0]['sup']} casos sejam A de verdade. Dos casos reais de B e de C, 20 de cada foram jogados em A.")]),
  item("Q11", "b", "Qual classe está sendo negligenciada?", "achar as classes com recall baixo.", [
     P(f"**B e C** (as linhas são idênticas). Recall de B = 5/30 = **{dec(c11[1]['R'])}**, recall de C = **{dec(c11[2]['R'])}**: o modelo acerta só 1 em cada 6. A classe A tem recall **{dec(c11[0]['R'])}**.")]),
  item("Q11", "c", "A acurácia seria confiável aqui?", "dizer se um único número resume bem esse modelo.", [
     P(f"**Não.** Acurácia = 60/110 = **{dec(a11)}**, e ela mistura um recall perfeito em A com recalls de 0,167 em B e C. O recall macro ({dec(mR11)}) e a matriz por classe mostram o problema que a acurácia esconde.")])]

M12 = [[45, 5, 0], [30, 10, 10], [25, 5, 20]]
s12, c12, a12, n12, mR12 = tri_steps("Questão 12", M12, ["A", "B", "C"], [("a", "Sem calcular tudo detalhadamente, identifique: qual classe tem maior recall; qual classe tem pior desempenho"), ("b", "O modelo está enviesado para alguma classe? Qual evidência na matriz mostra isso?"), ("c", "Se você reportar apenas acurácia, qual risco você corre?")])
erros_A = M12[1][0] + M12[2][0]; erros_tot = n12 - sum(M12[i][i] for i in range(3))
q12 = s12 + [
  item("Q12", "a", "Qual classe tem maior recall; qual tem pior desempenho", "olhar a diagonal em relação à soma de cada linha.", [
     TABLE(["Classe", "Recall (diagonal / linha)", "Precisão (diagonal / coluna)", "F1"], [[l, f"{c12[i]['vp']}/{c12[i]['sup']} = {dec(c12[i]['R'])}", f"{c12[i]['vp']}/{c12[i]['col']} = {dec(c12[i]['P'])}", dec(c12[i]['F1'])] for i, l in enumerate("ABC")]),
     P(f"**Maior recall: A** ({dec(c12[0]['R'])}). **Pior desempenho: B** (recall {dec(c12[1]['R'])} e F1 {dec(c12[1]['F1'])}, os menores).")]),
  item("Q12", "b", "O modelo está enviesado? Qual evidência?", "apontar a célula ou soma que mostra o viés.", [
     P(f"**Sim, para A.** A coluna A soma **{c12[0]['col']}** previsões para só {c12[0]['sup']} casos reais de A, e **{erros_A} dos {erros_tot} erros** caem na coluna A (30 de B e 25 de C). Por isso a precisão de A é só {dec(c12[0]['P'])}: o modelo 'chuta A' quando está em dúvida.")]),
  item("Q12", "c", "Se reportar só acurácia, qual risco?", "dizer o que a acurácia esconde.", [
     P(f"Acurácia = 75/150 = **{dec(a12)}**. Ela não mostra que **B só é encontrado em 20% das vezes** nem que A recebe previsões demais. Você pode pôr em produção um modelo que praticamente ignora a classe B. Reporte a matriz e as métricas por classe (ou macro: recall macro {dec(mR12)}).")])]

# ======================= Q13, Q14 =======================
r13 = [F(95, 100), F(40, 100), F(35, 100)]; macro13 = sum(r13) / 3
def micro(rs, sup): return sum(r * s for r, s in zip(rs, sup)) / sum(sup)
q13 = [{"title": "Questão 13 · Enunciado", "blocks": [P("**Questão 13.** Um modelo tem: recall da classe A = 0,95; da classe B = 0,40; da classe C = 0,35."),
        LIST(["**a)** O recall macro será alto ou baixo?", "**b)** O recall micro pode esconder problemas? Por quê?", "**c)** Qual usar em dataset desbalanceado?"]),
        BOX("amber", "O que a questão pede (em português simples):", "não há tabela. Macro = **média simples** dos recalls; micro = **todos os acertos juntos** (= acurácia), o que faz a classe grande pesar mais.")]},
  item("Q13", "a", "O recall macro será alto ou baixo?", "fazer a média simples dos três recalls.", [
     CALC("De onde vem cada valor", [("do enunciado", "recalls de A, B, C", "0,95; 0,40; 0,35"), ("fórmula", "macro = (0,95 + 0,40 + 0,35)/3 = 1,70/3", dec(macro13))]),
     P(f"**Baixo (≈ {dec(macro13, 2)})**: duas das três classes são mal reconhecidas, e no macro cada classe pesa igual.")]),
  item("Q13", "b", "O recall micro pode esconder problemas? Por quê?", "mostrar que o micro depende de quantos casos cada classe tem.", [
     P("**Pode.** O micro soma os acertos de todas as classes e divide pelo total: é a **acurácia**. Se A for a classe grande, os acertos de A dominam a soma."),
     TABLE(["Support (A, B, C) *(complemento: a questão não dá)*", "Recall micro = Σ recall·support / total", "Recall macro"], [
        ["800, 100, 100", dec(micro(r13, [800, 100, 100])), dec(macro13)],
        ["100, 100, 100 (balanceado)", dec(micro(r13, [100, 100, 100])), dec(macro13)],
     ], "Com A dominante, o micro sobe para perto de 0,95 e esconde B e C. Com classes do mesmo tamanho, micro = macro.")]),
  item("Q13", "c", "Qual usar em dataset desbalanceado?", "escolher entre macro e micro.", [
     P("**Macro** (e as métricas por classe). Ele trata a classe minoritária com o mesmo peso da majoritária (slide 26), então não deixa um recall de 0,35 sumir na média.")])]

r14 = [F(95, 100), F(50, 100), F(40, 100)]; macro14 = sum(r14) / 3
q14 = [{"title": "Questão 14 · Enunciado", "blocks": [P("**Questão 14.** Classe A: recall 0,95 (muito frequente); classe B: recall 0,50; classe C: recall 0,40 (classes raras)."),
        LIST(["**a)** O recall micro será mais próximo de qual valor? Explique sem calcular exatamente", "**b)** O recall macro será alto ou baixo? Justifique", "**c)** Sistema médico em que B e C são doenças raras: qual métrica usar? Por quê?"])]},
  item("Q14", "a", "O recall micro será mais próximo de qual valor?", "perceber que a classe frequente puxa o micro.", [
     P("**Perto de 0,95**, o recall da classe A, porque A tem quase todos os casos e o micro pesa cada classe pelo seu tamanho."),
     P(f"Exemplo *(complemento: supports inventados)*: com 900 A, 50 B e 50 C, micro = (0,95·900 + 0,50·50 + 0,40·50)/1000 = **{dec(micro(r14, [900, 50, 50]))}**.")]),
  item("Q14", "b", "O recall macro será alto ou baixo?", "fazer a média simples.", [
     CALC("De onde vem cada valor", [("do enunciado", "recalls", "0,95; 0,50; 0,40"), ("fórmula", "macro = (0,95 + 0,50 + 0,40)/3 = 1,85/3", dec(macro14))]),
     P(f"**Baixo (≈ {dec(macro14, 2)})**, bem abaixo do micro: o macro dá às classes raras o mesmo peso da frequente.")]),
  item("Q14", "c", "Sistema médico: qual métrica usar?", "decidir pelo **custo do erro**: aqui o erro caro é FN (não detectar a doença).", [
     P("**Recall de B e de C (por classe) e o recall macro.** Em doença rara, o erro grave é o **FN**: dizer que a pessoa está saudável quando tem a doença. O recall mede exatamente quantos doentes o modelo encontra (slide 17)."),
     BOX("red", "Não use:", f"acurácia ou recall micro, que ficariam perto de 0,95 mesmo com o modelo perdendo **metade** dos casos de B e **60%** dos de C.")])]

# ======================= Q15 =======================
q15 = [{"title": "Questão 15 · Enunciado", "blocks": [P("**Questão 15.** Você tem: acurácia alta; dataset desbalanceado; recall baixo para a classe positiva; avaliação feita com hold-out."),
        LIST(["**a)** Liste três problemas graves nesse cenário", "**b)** Como você corrigiria a avaliação?", "**c)** Esse modelo deveria ir para produção?"]),
        P(f"É a situação da **Questão 7**: acurácia {pct(a7)}, recall {dec(c7[0]['R'])}.")]},
  item("Q15", "a", "Liste três problemas graves", "achar o que está errado na métrica, no modelo e na validação.", [
     LIST([f"**A acurácia engana**: com classes desbalanceadas, prever só a classe majoritária já dá acurácia alta (Q7: 'sempre N' daria {pct(base7)}).",
           "**O modelo perde os positivos**: recall baixo = muitos FN, justamente a classe que interessa.",
           "**Hold-out único**: uma divisão só tem alta variância (Aula 04) e, sem estratificar, o teste pode ter pouquíssimos positivos; o número pode ser sorte."])]),
  item("Q15", "b", "Como corrigir a avaliação?", "propor a validação e as métricas certas.", [
     LIST(["**K-Fold estratificado** (ou hold-out estratificado repetido), para cada fold ter a mesma proporção de positivos (Aula 04, slide 28).",
           "Reportar **matriz de confusão, recall, precisão e F1 da classe positiva**, e médias **macro**, não só acurácia.",
           "Calcular média e desvio padrão entre os folds."])]),
  item("Q15", "c", "Esse modelo deveria ir para produção?", "decidir e justificar.", [
     P("**Não**, pelo menos não ainda. Ele falha exatamente na classe positiva (a que justifica o sistema existir), e a avaliação não é confiável. Primeiro: validar direito, depois melhorar o recall (balanceamento, limiar) e só então reavaliar.")])]

DATA = {"titulo": "Gabarito animado — Lista 2 · Questões 6 a 15 (matriz de confusão e métricas)",
        "sub": "Comece pela aba 'Leia primeiro': ela ensina a ler a tabela do professor (Predito em cima, Real na lateral) antes das contas. Cada questão tem o passo 'Como ler esta tabela'.",
        "versoes": [{"id": "leia", "tab": "Leia primeiro: como ler a tabela", "steps": leia}] + [
            {"id": f"q{i}", "tab": f"Q{i}", "steps": s} for i, s in zip(range(6, 16), [q6, q7, q8, q9, q10, q11, q12, q13, q14, q15])]}

# ---------- verificacoes internas ----------
assert c6[0]['P'] == F(1, 2) and c6[0]['R'] == 1 and c6[1]['P'] is None
assert a7 == F(955, 1000) and c7[0]['R'] == F(1, 10)
assert c8[0]['R'] == F(1, 5) and c8[0]['S'] == F(9, 10)
assert cA[0]['R'] > cB[0]['R'] and cB[0]['P'] > cA[0]['P']
assert c11[0]['col'] == 90 and c12[0]['col'] == 100 and erros_A == 55
assert t1[3] == F(1, 2) and t1[4] == 1 and t2[3] == F(2, 3) and t2[4] == F(1, 2)
json.dump(DATA, open('/tmp/listas-work/l2b/data.json', 'w'), ensure_ascii=False, indent=0)

# ---------- montagem ----------
q3 = open(VAULT + 'gabarito-av1-q3.html', encoding='utf8').read()
q1 = open(VAULT + 'gabarito-av1-q1.html', encoding='utf8').read()
head = q3[:q3.find('<nav')]
head = re.sub(r'<title>.*?</title>', '<title>Gabarito animado — Lista 2 · Questões 6 a 15 (matriz de confusão e métricas)</title>', head)
head = head.replace('<!-- gerado: agente metricas (AV1 Parte 1, Aula 05) -->', '<!-- gerado: ferramentas/listas (Lista 2, Q6-Q15) -->')
nav = re.search(r'<nav.*?</nav>', q1, re.S).group(0)
lib = re.search(r'<script type="text/babel">(.*?)</script>', q3, re.S).group(1)
lib = lib[:lib.find('const DATA =')]
EXTRA_CASES = '''          case "reveal": return <Reveal key={i} label={b.label} blocks={b.blocks} widgets={widgets} />;
          case "profmatrix": return <ProfMatrix key={i} {...b} />;
          case "amatrix": return <AMatrix key={i} {...b} />;
          default: return null;'''
assert lib.count('default: return null;') == 1
lib = lib.replace('          default: return null;', EXTRA_CASES)
COMP = open('/tmp/listas-work/l2b/components.jsx', encoding='utf8').read()
APP = '''
function App() {
  const [v, setV] = useState(DATA.versoes[0].id);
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
      <StepsView key={v} steps={cur.steps} widgets={WIDGETS} />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
'''
script = lib + COMP + '\nconst DATA = ' + json.dumps(DATA, ensure_ascii=False) + ';\n' + APP
html = head + nav + '\n\n<div class="ml-52">\n<div id="root"></div>\n</div>\n\n<script type="text/babel">\n' + script + '</script>\n</body>\n</html>\n'
open(OUT, 'w', encoding='utf8').write(html)
open('/tmp/listas-work/l2b/page.jsx', 'w', encoding='utf8').write(script)
print('ok', OUT, len(html), 'bytes;', sum(len(v['steps']) for v in DATA['versoes']), 'passos em', len(DATA['versoes']), 'abas')
