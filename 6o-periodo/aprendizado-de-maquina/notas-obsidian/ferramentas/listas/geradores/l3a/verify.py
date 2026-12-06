"""Conferência independente: recalcula da tabela bruta (Counter + math, sem calc.py) e procura cada valor na página renderizada."""
import math, re, html
from collections import Counter
txt = html.unescape(re.sub(r"<[^>]+>", " ", open("rendered.html", encoding="utf8").read()))
txt = re.sub(r"\s+", " ", txt)
def fmt(x, d=4):
    s = ("%.*f" % (d, x)).rstrip("0").rstrip("."); return s.replace(".", ",")
def G(lbls): c = Counter(lbls); n = len(lbls); return 1 - sum((v / n) ** 2 for v in c.values())
def H(lbls): c = Counter(lbls); n = len(lbls); return -sum((v / n) * math.log2(v / n) for v in c.values())
def wsplit(rows, i, f):
    n = len(rows); tot = 0
    for v in set(r[i] for r in rows):
        sub = [r[-1] for r in rows if r[i] == v]; tot += len(sub) / n * f(sub)
    return tot
fails = []; checks = 0
def expect(label, value, d=4):
    global checks; checks += 1; s = fmt(value, d)
    if s not in txt: fails.append((label, s))
spam = [("C","S","N",1),("NC","N","N",1),("NC","S","A",0),("C","N","N",0),("C","S","N",1),("C","S","A",1),("NC","N","N",0),("NC","N","A",0)]
y = [r[-1] for r in spam]
expect("Q1 Gini total", G(y)); expect("Q1 H total", H(y))
for i, nm in enumerate(["Palavra", "Links", "Dominio"]):
    expect(f"Q1 {nm} Gini pond", wsplit(spam, i, G)); expect(f"Q1 {nm} H pond", wsplit(spam, i, H))
    expect(f"Q1 {nm} ganho", H(y) - wsplit(spam, i, H)); expect(f"Q1 {nm} reducao", G(y) - wsplit(spam, i, G))
expect("Q1 ramo Contem Gini", G([1,0,1,1])); expect("Q1 ramo H", H([1,0,1,1]))
expect("Q2 H 7/3", H(["A"]*7+["B"]*3)); expect("Q2 G 7/3", G(["A"]*7+["B"]*3))
expect("Q5 media esq", (30+35+40)/3); expect("Q5 media dir", (70+75+80)/3)
sse = sum((v-35)**2 for v in [30,35,40]) + sum((v-75)**2 for v in [70,75,80]); expect("Q5 SSE", sse)
m = sum([30,35,40,70,75,80])/6; expect("Q5 SSE total antes", sum((v-m)**2 for v in [30,35,40,70,75,80]))
park = [("E","A","Fr","S"),("E","A","Fo","N"),("Nu","A","Fr","S"),("C","M","Fr","S"),("C","B","Fr","S"),("C","B","Fo","N"),("Nu","B","Fo","S"),("E","M","Fr","N"),("E","B","Fr","S"),("C","M","Fo","N")]
# atenção: linha 1 do parque é Ensolarado/Alta/Fraco/NÃO — corrigir abaixo antes de conferir
park[0] = ("E","A","Fr","N")
yp = [r[-1] for r in park]
expect("Q10 Gini total", G(yp)); expect("Q10 H total", H(yp))
for i, nm in enumerate(["Clima", "Temp", "Vento"]):
    expect(f"Q10 {nm} Gini pond", wsplit(park, i, G)); expect(f"Q10 {nm} H pond", wsplit(park, i, H))
    expect(f"Q10 {nm} ganho", H(yp) - wsplit(park, i, H)); expect(f"Q10 {nm} red", G(yp) - wsplit(park, i, G))
ens = [r for r in park if r[0] == "E"]
expect("Q10 ens Vento", wsplit(ens, 2, G)); expect("Q10 ens Temp ganho", H([r[-1] for r in ens]) - wsplit(ens, 1, H))
sport = [("E","A","Fr","N"),("E","A","Fo","N"),("Nu","A","Fr","S"),("C","B","Fr","S"),("C","A","Fo","N")]
ys = [r[-1] for r in sport]
expect("Q11 Gini total", G(ys))
for i, nm in enumerate(["Tempo", "Umidade", "Vento"]): expect(f"Q11 {nm} pond", wsplit(sport, i, G))
def binG(rows, i, left):
    a = [r[-1] for r in rows if r[i] in left]; b = [r[-1] for r in rows if r[i] not in left]; n = len(rows)
    return len(a)/n*G(a) + len(b)/n*G(b)
expect("Q11 sklearn Tempo<=0,5", binG(sport, 0, {"C"})); expect("Q11 sklearn Tempo<=1,5", binG(sport, 0, {"C","E"})); expect("Q11 binaria Ens", binG(sport, 0, {"E"}))
expect("Q11 importancia Tempo", G(ys) - wsplit(sport, 0, G)); expect("Q11 importancia Umidade", 2/5*0.5)
expect("Q13 Gini medio", (54*0.168 + 46*0.043)/150); expect("Q13 reducao", 0.667 - (54*0.168 + 46*0.043)/150)
expect("Q13 exato", 54/150*(1-(49**2+5**2)/54**2) + 46/150*(1-(1+45**2)/46**2))
for p in [0.1, 0.3, 0.5]: expect(f"Q14 p={p}", 1 - p*p - (1-p)**2)
expect("Q7 log2", math.log2(1e6), 2)
# classificações
def q3(r, h): return "Aprovar" if r > 5000 or h == "Bom" else "Negar"
for c, r, h in [("A",6000,"Ruim"),("B",4000,"Bom"),("C",2000,"Ruim"),("D",8000,"Bom")]:
    checks += 1
    if f"Cliente {c}: {q3(r,h)}" not in txt: fails.append(("Q3 " + c, q3(r, h)))
def q9(a, b): return ("A" if b <= 2000 else "B") if a <= 30 else ("B" if b <= 5000 else "C")
for p, a, b in [("P1",25,1500),("P2",28,4000),("P3",35,3000),("P4",40,7000)]:
    checks += 1
    if f"{p}: Classe {q9(a,b)}" not in txt: fails.append(("Q9 " + p, q9(a, b)))
def q15(a, b): return ("A" if b <= 3 else "B") if a <= 40 else "C"
checks += 1
if f"(50, 2) → {q15(50,2)}; (30, 10) → {q15(30,10)}" not in txt: fails.append(("Q15", q15(50,2) + q15(30,10)))
print(f"{checks} conferências; falhas: {fails if fails else 'nenhuma'}")
