import re, json, itertools, math
from decimal import Decimal as D, getcontext
getcontext().prec = 50
html = open('/tmp/parte2-out/gabarito-av1p2-q3.html', encoding='utf8').read()
data = json.loads(re.search(r'const DATA = (\{.*?\});\n\nfunction App', html, re.S).group(1))
text = json.dumps(data['steps'], ensure_ascii=False)
ok = True
def need(label, cond):
    global ok; ok &= bool(cond); print(('OK  ' if cond else 'ERRO'), label)

# --- afirmação 1, só com inteiros/Decimal
preds = [80, 100, 90, 120, 110]; y = 105
mean = D(sum(preds)) / 5
need('média das previsões = 100', mean == 100)
need('erros absolutos 25,5,15,15,5', [abs(p - y) for p in preds] == [25, 5, 15, 15, 5])
need('média dos erros absolutos = 13', D(sum(abs(p - y) for p in preds)) / 5 == 13)
need('erro da floresta = 5', abs(mean - y) == 5)
need('erro² médio das árvores = 225', D(sum((p - y) ** 2 for p in preds)) / 5 == 225)
need('variância entre previsões = 200', D(sum((p - mean) ** 2 for p in preds)) / 5 == 200)
# força bruta: a decomposição vale para 2000 conjuntos aleatórios
import random
random.seed(1)
for _ in range(2000):
    ps = [random.randint(0, 200) for _ in range(5)]; yy = random.randint(0, 200); m = D(sum(ps)) / 5
    lhs = D(sum((p - yy) ** 2 for p in ps)) / 5; rhs = (m - yy) ** 2 + D(sum((p - m) ** 2 for p in ps)) / 5
    assert lhs == rhs and abs(m - yy) <= D(sum(abs(p - yy) for p in ps)) / 5
need('identidade e desigualdade em 2000 casos aleatórios', True)
# cenários
for yy, ae_exp, fe_exp in [(100, 12, 0), (130, 30, 30)]:
    need(f'cenário y={yy}: média {ae_exp}, floresta {fe_exp}', D(sum(abs(p - yy) for p in preds)) / 5 == ae_exp and abs(mean - yy) == fe_exp)
# --- bootstrap n=5 por enumeração exata das 3125 amostras
samples = list(itertools.product(range(5), repeat=5))
absent = sum(1 for s in samples if 0 not in s)
need('P(fora) n=5 = 1024/3125 por enumeração', absent == 1024 and len(samples) == 3125)
distinct = sum(len(set(s)) for s in samples) / len(samples)
need('nº esperado de distintos (n=5) = 3,3616 exato (3,36 arredondado)', abs(distinct - 3.3616) < 1e-12 and f'{distinct:.2f}'.replace('.', ',') == '3,36')
need('texto traz 32,8% e 67,2% e 3,36', all(x in text for x in ['32,8%', '67,2%', '3,36']))
for n, esp in [(10, '0,3487'), (100, '0,3660'), (1000, '0,3677')]:
    need(f'(1-1/{n})^{n} ≈ {esp}', esp in text and f'{(1-1/n)**n:.4f}'.replace('.', ',') == esp)
need('limite e^-1 = 0,3679 e 36,8%/63,2%', '0,3679' in text and '36,8%' in text and '63,2%' in text)
# --- correlação: rho*s2+(1-rho)*s2/B
from fractions import Fraction as F
for rho, b, exp in [(F(0), 5, '0,200'), (F(1, 2), 5, '0,600'), (F(9, 10), 5, '0,920'), (F(0), 100, '0,010'), (F(1, 2), 100, '0,505'), (F(9, 10), 100, '0,901')]:
    v = rho + (1 - rho) / b
    need(f'var média rho={rho} B={b} = {exp}', f'{float(v):.3f}'.replace('.', ',') == exp and exp in text)
# --- eliminação
opts = {"A": "VVFF", "B": "FVVF", "C": "VFFV", "D": "VFVF", "E": "FFVV"}
need('só D = V F V F', [k for k, v in opts.items() if v == 'VFVF'] == ['D'])
need('par (2,4) isola D', [k for k, v in opts.items() if v[1] == 'F' and v[3] == 'F'] == ['D'])
need('texto cita o par (2, 4)', '(2, 4)' in text)
# --- texto: veredictos e fontes
need('gabarito por afirmação V F V F no texto', all(s in text for s in ['**V.** Os números conferem', '**F.** Bagging é paralelo', '**V.** A RF = Bagging', '**F.** Os dois primeiros pedaços']))
need('slide 13 citado (~67% / ~33%)', '~67% dos dados' in text and 'slide 13' in text)
need('marcas de complemento presentes', text.count('complemento') >= 8)
need('sem LaTeX', '\\frac' not in html and '$' not in text.replace('R$', ''))
need('sem U+FFFD', '�' not in html)
need('links de apoio presentes', all(f'{a}.html' in text for a in ['conceito-bagging-bootstrap', 'conceito-random-forest', 'conceito-oob', 'conceito-boosting-sequencial', 'conceito-vies-variancia']))
print('TUDO OK' if ok else 'HÁ ERROS')
