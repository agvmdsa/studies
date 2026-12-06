from fractions import Fraction as F
from itertools import combinations_with_replacement
from math import comb, sqrt
import json
out = {}
# Q1: 95 x 86 +- 4 (k = 10)
out['q1_gap'] = 95 - 86
out['q1_z'] = str(F(95 - 86, 4))
out['q1_faixa1'] = [86 - 4, 86 + 4]; out['q1_faixa2'] = [86 - 8, 86 + 8]
out['q1_ep'] = 4 / sqrt(10)
# exemplo ilustrativo: N = 500, k = 10 -> 50 exemplos de validação por fold, acurácias múltiplas de 2%
N = 500; k = 10; t = N // k
vals = list(range(76, 97, 2))
achou = []
for c in combinations_with_replacement(vals, 10):
    if sum(c) != 860: continue
    m = F(sum(c), 10); sq = sum((F(x) - m) ** 2 for x in c)
    if sq / 10 == 16: achou.append(c)      # desvio populacional exatamente 4 (np.std)
achou.sort(key=lambda c: (-len(set(c)), max(c) - min(c)))
out['q1_N'] = N; out['q1_fold_test'] = t; out['q1_fold_train'] = N - t; out['q1_ho_test'] = N * 3 // 10
ex = achou[0]
out['q1_folds'] = list(ex)
m = F(sum(ex), 10); sq = sum((F(x) - m) ** 2 for x in ex)
out['q1_folds_media'] = str(m); out['q1_folds_sq'] = str(sq)
out['q1_folds_pop'] = str(sq / 10); out['q1_folds_amos'] = str(sq / 9)
out['q1_n_achados'] = len(achou)
# Q2: N = 40, 10% de classe rara (4 positivos)
N2, pos = 40, 4
out['q2'] = {'N': N2, 'pos': pos, 'h50': [20, 20], 'h80': [32, 8], 'k5_train': 32, 'k5_test': 8}
p0 = F(comb(N2 - pos, 20), comb(N2, 20))       # 0 positivos nos 20 de treino (sem estratificar)
out['q2_p0_treino'] = str(p0); out['q2_p0_treino_dec'] = float(p0)
p1 = F(comb(pos, 1) * comb(N2 - pos, 19), comb(N2, 20))
out['q2_p_ate1'] = str(p0 + p1); out['q2_p_ate1_dec'] = float(p0 + p1)
out['q2_esperado_treino'] = str(F(pos * 20, N2))
# Q3: repeated hold-out 10 x (70/30): chance de um exemplo nunca cair no teste
pn = F(7, 10) ** 10
out['q3_nunca'] = str(pn); out['q3_nunca_dec'] = float(pn)
out['q3_vezes_esperadas'] = str(F(3, 10) * 10)
out['q3_N100_nunca'] = float(100 * pn)
# Q4: LOO com n = 20, 18 acertos
n4 = 20; ac = 18
p = F(ac, n4); out['q4_acc'] = str(p)
scores = [1] * ac + [0] * (n4 - ac)
mm = F(sum(scores), n4); sq4 = sum((F(x) - mm) ** 2 for x in scores)
out['q4_var_pop'] = str(sq4 / n4); out['q4_std_pop'] = sqrt(sq4 / n4)
out['q4_var_amos'] = str(sq4 / (n4 - 1)); out['q4_std_amos'] = sqrt(sq4 / (n4 - 1))
out['q4_passo'] = str(F(100, n4))                  # pontos percentuais por exemplo
out['q4_ep'] = sqrt(p * (1 - p) / n4)
out['q4_sobrep_loo'] = str(F(n4 - 2, n4 - 1))       # fração do treino compartilhada por 2 iterações
out['q4_sobrep_k5'] = str(F(5 - 2, 5 - 1))
out['q4_treino_loo'] = n4 - 1; out['q4_treino_k5'] = n4 * 4 // 5
out['q4_comum_loo'] = n4 - 2; out['q4_comum_k5'] = n4 * 3 // 5
# Q5: vazamento ao normalizar antes do k-fold
treino = [2, 4, 4, 4, 5, 5, 7, 9]; val = [40, 50]; todos = treino + val
def ms(a):
    m = F(sum(a), len(a)); v = sum((F(x) - m) ** 2 for x in a) / len(a); return m, v
mt, vt = ms(treino); ma, va = ms(todos)
out['q5'] = {'treino': treino, 'val': val, 'media_treino': str(mt), 'var_treino': str(vt), 'std_treino': sqrt(vt),
             'media_todos': str(ma), 'var_todos': str(va), 'std_todos': sqrt(va),
             'sq_todos': str(va * len(todos)), 'sq_treino': str(vt * len(treino)),
             'z40_certo': str((40 - mt) / F(2)) if vt == 4 else None,
             'z50_certo': str((50 - mt) / F(2)) if vt == 4 else None,
             'z40_vazado': (40 - float(ma)) / sqrt(va), 'z50_vazado': (50 - float(ma)) / sqrt(va),
             'zmax_treino_certo': str((9 - mt) / F(2))}
json.dump(out, open('/tmp/listas-work/l2a/numeros.json', 'w'), ensure_ascii=False, indent=1)
for kk, vv in out.items(): print(kk, '=', vv)
