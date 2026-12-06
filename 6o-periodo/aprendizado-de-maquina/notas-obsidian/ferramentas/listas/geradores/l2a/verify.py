# Verificação independente: recalcula com frações exatas e procura cada número no texto renderizado.
from fractions import Fraction as F
from math import comb, sqrt
txt = open('ssr.txt', encoding='utf8').read()
c = lambda v, d: (f"{v:.{d}f}" if d else str(round(v))).replace('.', ',')
exp = []
# Q1
folds = [78, 82, 84, 84, 86, 86, 88, 90, 90, 92]
m = F(sum(folds), 10); sq = sum((x - m) ** 2 for x in folds)
assert m == 86 and sq == 160 and sq / 10 == 16
exp += ["95 − 86 = 9 pontos", "9 / 4 = 2,25 desvios", "entre 82% e 90%", "entre 78% e 94%",
        ", ".join(f"{x}%" for x in folds), f"{sum(folds)} / 10 = 86%", "Maior fold = 92%",
        "√(160 / 10) = √16 = 4", "√(160 / 9) = " + c(sqrt(160 / 9), 2), "4 / √10 = " + c(4 / sqrt(10), 2),
        c(86 - 2 * 4 / sqrt(10), 1) + "% a " + c(86 + 2 * 4 / sqrt(10), 1) + "%",
        "valida 50 exemplos e treina com 450", "testaria 150"]
# Q2
p0 = F(comb(36, 20), comb(40, 20)); p01 = p0 + F(4 * comb(36, 19), comb(40, 20))
exp += [f"C(36, 20) / C(40, 20) = {p0.numerator}/{p0.denominator} ≈ " + c(100 * float(p0), 1) + "%",
        f"= {p01.numerator}/{p01.denominator} ≈ " + c(100 * float(p01), 1) + "%", "Em média caem 2 positivos",
        "50/50 20 exemplos 20 exemplos, uma vez", "80/20 32 exemplos 8 exemplos, uma vez", "32 exemplos em cada um dos 5 treinos"]
# Q3
pn = F(7, 10) ** 10
exp += ["88 − 86 = 2", "0,7^10 = " + c(float(pn), 4) + " ≈ " + c(100 * float(pn), 1) + "%", "cai no teste 3 vezes"]
# Q4
sc = [100] * 18 + [0] * 2; mm = F(sum(sc), 20); s4 = sum((x - mm) ** 2 for x in sc)
ep = sqrt(F(9, 10) * F(1, 10) / 20)
exp += ["(18 × 100 + 2 × 0) / 20 = 90%", "(np.std) = " + c(sqrt(s4 / 20), 0) + " pontos", "amostral = " + c(sqrt(s4 / 19), 1) + " pontos",
        "100/20 = 5 pontos", "18 / 19 = 18/19 ≈ " + c(100 * 18 / 19, 1) + "%", "12 / 16 = 3/4 = 75%",
        "√(0,9 × 0,1 / 20) = " + c(ep, 3), "2 × " + c(100 * ep, 1) + " pontos ≈ " + c(100 * (0.9 - 2 * ep), 0) + "% a 100%",
        "compartilham 18 de 19 exemplos, " + c(100 * 18 / 19, 1) + "%", "um erro a mais muda a acurácia em 5 pontos"]
# Q5
tr = [2, 4, 4, 4, 5, 5, 7, 9]; al = tr + [40, 50]
mt = F(sum(tr), 8); vt = sum((x - mt) ** 2 for x in tr) / 8
ma = F(sum(al), 10); sa2 = sum((x - ma) ** 2 for x in al)
assert mt == 5 and vt == 4 and ma == 13 and sa2 == 2642
sa = sqrt(sa2 / 10)
exp += ["40/8 = 5;  desvio = √(32/8) = 2", "130/10 = 13;  desvio = √(2642/10) = " + c(sa, 2),
        "40 " + c(F(35, 2), 1) + " " + c((40 - 13) / sa, 2), "50 " + c(F(45, 2), 1) + " " + c((50 - 13) / sa, 2),
        "(9 − 5)/2 = 2", "z = " + c(F(35, 2), 1) + " com a estatística do treino", "z = " + c((40 - 13) / sa, 2) + " com a estatística de todos"]
import re
norm = lambda t: re.sub(r'\s+', ' ', t)
faltam = [e for e in exp if norm(e) not in txt]
assert sqrt(s4 / 20) == 30.0
print(len(exp), 'valores conferidos; ausentes no texto renderizado:', faltam)
