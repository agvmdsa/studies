// ===================== DADOS (calc.py, frações exatas) =====================
const D = {"q1": {"n": 8, "counts": [4, 4], "G": "0,5", "Gf": "1/2", "H": "1", "Gexpr": "1 − [(4/8)² + (4/8)²] = 1 − (16/64 + 16/64) = 1/2 = 0,5", "Hexpr": "−(4/8)·log₂(4/8) − (4/8)·log₂(4/8) = 0,5 + 0,5 = 1", "attrs": {"Palavra-chave": {"groups": [{"v": "Contém", "n": 4, "counts": [3, 1], "G": "0,375", "Gf": "3/8", "H": "0,8113", "Gexpr": "1 − [(3/4)² + (1/4)²] = 1 − (9/16 + 1/16) = 3/8 = 0,375", "Hexpr": "−(3/4)·log₂(3/4) − (1/4)·log₂(1/4) = 0,3113 + 0,5 = 0,8113", "rows": [1, 4, 5, 6]}, {"v": "Não contém", "n": 4, "counts": [1, 3], "G": "0,375", "Gf": "3/8", "H": "0,8113", "Gexpr": "1 − [(1/4)² + (3/4)²] = 1 − (1/16 + 9/16) = 3/8 = 0,375", "Hexpr": "−(1/4)·log₂(1/4) − (3/4)·log₂(3/4) = 0,5 + 0,3113 = 0,8113", "rows": [2, 3, 7, 8]}], "wG": "0,375", "wGf": "3/8", "wH": "0,8113", "wGexpr": "(4/8)·0,375 + (4/8)·0,375 = 0,375", "wHexpr": "(4/8)·0,8113 + (4/8)·0,8113 = 0,8113", "red": "0,125", "redf": "1/8", "gain": "0,1887", "_wg": 0.375, "_wh": 0.8112781244591328}, "Links externos": {"groups": [{"v": "Sim", "n": 4, "counts": [3, 1], "G": "0,375", "Gf": "3/8", "H": "0,8113", "Gexpr": "1 − [(3/4)² + (1/4)²] = 1 − (9/16 + 1/16) = 3/8 = 0,375", "Hexpr": "−(3/4)·log₂(3/4) − (1/4)·log₂(1/4) = 0,3113 + 0,5 = 0,8113", "rows": [1, 3, 5, 6]}, {"v": "Não", "n": 4, "counts": [1, 3], "G": "0,375", "Gf": "3/8", "H": "0,8113", "Gexpr": "1 − [(1/4)² + (3/4)²] = 1 − (1/16 + 9/16) = 3/8 = 0,375", "Hexpr": "−(1/4)·log₂(1/4) − (3/4)·log₂(3/4) = 0,5 + 0,3113 = 0,8113", "rows": [2, 4, 7, 8]}], "wG": "0,375", "wGf": "3/8", "wH": "0,8113", "wGexpr": "(4/8)·0,375 + (4/8)·0,375 = 0,375", "wHexpr": "(4/8)·0,8113 + (4/8)·0,8113 = 0,8113", "red": "0,125", "redf": "1/8", "gain": "0,1887", "_wg": 0.375, "_wh": 0.8112781244591328}, "Domínio": {"groups": [{"v": "Novo", "n": 5, "counts": [3, 2], "G": "0,48", "Gf": "12/25", "H": "0,971", "Gexpr": "1 − [(3/5)² + (2/5)²] = 1 − (9/25 + 4/25) = 12/25 = 0,48", "Hexpr": "−(3/5)·log₂(3/5) − (2/5)·log₂(2/5) = 0,4422 + 0,5288 = 0,971", "rows": [1, 2, 4, 5, 7]}, {"v": "Antigo", "n": 3, "counts": [1, 2], "G": "0,4444", "Gf": "4/9", "H": "0,9183", "Gexpr": "1 − [(1/3)² + (2/3)²] = 1 − (1/9 + 4/9) = 4/9 = 0,4444", "Hexpr": "−(1/3)·log₂(1/3) − (2/3)·log₂(2/3) = 0,5283 + 0,39 = 0,9183", "rows": [3, 6, 8]}], "wG": "0,4667", "wGf": "7/15", "wH": "0,9512", "wGexpr": "(5/8)·0,48 + (3/8)·0,4444 = 0,4667", "wHexpr": "(5/8)·0,971 + (3/8)·0,9183 = 0,9512", "red": "0,0333", "redf": "1/30", "gain": "0,0488", "_wg": 0.4666666666666667, "_wh": 0.9512050593046015}}, "rows": [["Contém", "Sim", "Novo", "1"], ["Não contém", "Não", "Novo", "1"], ["Não contém", "Sim", "Antigo", "0"], ["Contém", "Não", "Novo", "0"], ["Contém", "Sim", "Novo", "1"], ["Contém", "Sim", "Antigo", "1"], ["Não contém", "Não", "Novo", "0"], ["Não contém", "Não", "Antigo", "0"]]}, "q2": {"a": {"counts": [7, 3], "G": "0,42", "Gexpr": "1 − [(7/10)² + (3/10)²] = 1 − (49/100 + 9/100) = 21/50 = 0,42", "H": "0,8813", "Hexpr": "−(7/10)·log₂(7/10) − (3/10)·log₂(3/10) = 0,3602 + 0,5211 = 0,8813"}, "b": {"counts": [5, 5], "G": "0,5", "Gexpr": "1 − [(5/10)² + (5/10)²] = 1 − (25/100 + 25/100) = 1/2 = 0,5", "H": "1", "Hexpr": "−(5/10)·log₂(5/10) − (5/10)·log₂(5/10) = 0,5 + 0,5 = 1"}}, "q3": [{"c": "A", "renda": 6000, "hist": "Ruim", "res": "Aprovar", "path": "Renda 6000 > 5000? Sim → Aprovar"}, {"c": "B", "renda": 4000, "hist": "Bom", "res": "Aprovar", "path": "Renda 4000 > 5000? Não → Histórico bom? Sim → Aprovar"}, {"c": "C", "renda": 2000, "hist": "Ruim", "res": "Negar", "path": "Renda 2000 > 5000? Não → Histórico bom? Não → Negar"}, {"c": "D", "renda": 8000, "hist": "Bom", "res": "Aprovar", "path": "Renda 8000 > 5000? Sim → Aprovar"}], "q4": [{"m": "A", "d": 2, "tr": 72, "te": 70, "gap": 2}, {"m": "B", "d": 5, "tr": 91, "te": 84, "gap": 7}, {"m": "C", "d": 15, "tr": 100, "te": 68, "gap": 32}], "q5": {"L": [30, 35, 40], "R": [70, 75, 80], "mL": "35", "mR": "75", "mT": "55", "sseL": "50", "sseR": "50", "sse": "100", "sseT": "2500", "mse": "16,6667", "mseT": "416,6667", "devL": ["−5", "0", "5"], "devR": ["−5", "0", "5"], "devT": ["−25", "−20", "−15", "15", "20", "25"]}, "q7": {"log": "19,93", "pot": 1048576}, "q9": [{"p": "P1", "x1": 25, "x2": 1500, "res": "A", "path": "x1 = 25 ≤ 30? Sim → x2 = 1500 ≤ 2000? Sim → Classe A"}, {"p": "P2", "x1": 28, "x2": 4000, "res": "B", "path": "x1 = 28 ≤ 30? Sim → x2 = 4000 ≤ 2000? Não → Classe B"}, {"p": "P3", "x1": 35, "x2": 3000, "res": "B", "path": "x1 = 35 ≤ 30? Não → x2 = 3000 ≤ 5000? Sim → Classe B"}, {"p": "P4", "x1": 40, "x2": 7000, "res": "C", "path": "x1 = 40 ≤ 30? Não → x2 = 7000 ≤ 5000? Não → Classe C"}], "q15": [{"x1": 50, "x2": 2, "res": "C", "path": "x1 = 50 ≤ 40? Não → Classe C"}, {"x1": 30, "x2": 10, "res": "B", "path": "x1 = 30 ≤ 40? Sim → x2 = 10 ≤ 3? Não → Classe B"}], "q10": {"n": 10, "counts": [5, 5], "G": "0,5", "Gf": "1/2", "H": "1", "Gexpr": "1 − [(5/10)² + (5/10)²] = 1 − (25/100 + 25/100) = 1/2 = 0,5", "Hexpr": "−(5/10)·log₂(5/10) − (5/10)·log₂(5/10) = 0,5 + 0,5 = 1", "attrs": {"Clima": {"groups": [{"v": "Ensolarado", "n": 4, "counts": [1, 3], "G": "0,375", "Gf": "3/8", "H": "0,8113", "Gexpr": "1 − [(1/4)² + (3/4)²] = 1 − (1/16 + 9/16) = 3/8 = 0,375", "Hexpr": "−(1/4)·log₂(1/4) − (3/4)·log₂(3/4) = 0,5 + 0,3113 = 0,8113", "rows": [1, 2, 8, 9]}, {"v": "Nublado", "n": 2, "counts": [2, 0], "G": "0", "Gf": "0", "H": "0", "Gexpr": "1 − ((2/2)²) = 1 − 1 = 0  (nó puro)", "Hexpr": "−(2/2)·log₂(2/2) = −1·0 = 0  (nó puro)", "rows": [3, 7]}, {"v": "Chuvoso", "n": 4, "counts": [2, 2], "G": "0,5", "Gf": "1/2", "H": "1", "Gexpr": "1 − [(2/4)² + (2/4)²] = 1 − (4/16 + 4/16) = 1/2 = 0,5", "Hexpr": "−(2/4)·log₂(2/4) − (2/4)·log₂(2/4) = 0,5 + 0,5 = 1", "rows": [4, 5, 6, 10]}], "wG": "0,35", "wGf": "7/20", "wH": "0,7245", "wGexpr": "(4/10)·0,375 + (2/10)·0 + (4/10)·0,5 = 0,35", "wHexpr": "(4/10)·0,8113 + (2/10)·0 + (4/10)·1 = 0,7245", "red": "0,15", "redf": "3/20", "gain": "0,2755", "_wg": 0.35, "_wh": 0.7245112497836532}, "Temperatura": {"groups": [{"v": "Alta", "n": 3, "counts": [1, 2], "G": "0,4444", "Gf": "4/9", "H": "0,9183", "Gexpr": "1 − [(1/3)² + (2/3)²] = 1 − (1/9 + 4/9) = 4/9 = 0,4444", "Hexpr": "−(1/3)·log₂(1/3) − (2/3)·log₂(2/3) = 0,5283 + 0,39 = 0,9183", "rows": [1, 2, 3]}, {"v": "Média", "n": 3, "counts": [1, 2], "G": "0,4444", "Gf": "4/9", "H": "0,9183", "Gexpr": "1 − [(1/3)² + (2/3)²] = 1 − (1/9 + 4/9) = 4/9 = 0,4444", "Hexpr": "−(1/3)·log₂(1/3) − (2/3)·log₂(2/3) = 0,5283 + 0,39 = 0,9183", "rows": [4, 8, 10]}, {"v": "Baixa", "n": 4, "counts": [3, 1], "G": "0,375", "Gf": "3/8", "H": "0,8113", "Gexpr": "1 − [(3/4)² + (1/4)²] = 1 − (9/16 + 1/16) = 3/8 = 0,375", "Hexpr": "−(3/4)·log₂(3/4) − (1/4)·log₂(1/4) = 0,3113 + 0,5 = 0,8113", "rows": [5, 6, 7, 9]}], "wG": "0,4167", "wGf": "5/12", "wH": "0,8755", "wGexpr": "(3/10)·0,4444 + (3/10)·0,4444 + (4/10)·0,375 = 0,4167", "wHexpr": "(3/10)·0,9183 + (3/10)·0,9183 + (4/10)·0,8113 = 0,8755", "red": "0,0833", "redf": "1/12", "gain": "0,1245", "_wg": 0.4166666666666667, "_wh": 0.8754887502163469}, "Vento": {"groups": [{"v": "Fraco", "n": 6, "counts": [4, 2], "G": "0,4444", "Gf": "4/9", "H": "0,9183", "Gexpr": "1 − [(4/6)² + (2/6)²] = 1 − (16/36 + 4/36) = 4/9 = 0,4444", "Hexpr": "−(4/6)·log₂(4/6) − (2/6)·log₂(2/6) = 0,39 + 0,5283 = 0,9183", "rows": [1, 3, 4, 5, 8, 9]}, {"v": "Forte", "n": 4, "counts": [1, 3], "G": "0,375", "Gf": "3/8", "H": "0,8113", "Gexpr": "1 − [(1/4)² + (3/4)²] = 1 − (1/16 + 9/16) = 3/8 = 0,375", "Hexpr": "−(1/4)·log₂(1/4) − (3/4)·log₂(3/4) = 0,5 + 0,3113 = 0,8113", "rows": [2, 6, 7, 10]}], "wG": "0,4167", "wGf": "5/12", "wH": "0,8755", "wGexpr": "(6/10)·0,4444 + (4/10)·0,375 = 0,4167", "wHexpr": "(6/10)·0,9183 + (4/10)·0,8113 = 0,8755", "red": "0,0833", "redf": "1/12", "gain": "0,1245", "_wg": 0.4166666666666667, "_wh": 0.8754887502163469}}, "rows": [["Ensolarado", "Alta", "Fraco", "Não"], ["Ensolarado", "Alta", "Forte", "Não"], ["Nublado", "Alta", "Fraco", "Sim"], ["Chuvoso", "Média", "Fraco", "Sim"], ["Chuvoso", "Baixa", "Fraco", "Sim"], ["Chuvoso", "Baixa", "Forte", "Não"], ["Nublado", "Baixa", "Forte", "Sim"], ["Ensolarado", "Média", "Fraco", "Não"], ["Ensolarado", "Baixa", "Fraco", "Sim"], ["Chuvoso", "Média", "Forte", "Não"]], "ens": {"n": 4, "counts": [1, 3], "G": "0,375", "Gf": "3/8", "H": "0,8113", "Gexpr": "1 − [(1/4)² + (3/4)²] = 1 − (1/16 + 9/16) = 3/8 = 0,375", "Hexpr": "−(1/4)·log₂(1/4) − (3/4)·log₂(3/4) = 0,5 + 0,3113 = 0,8113", "attrs": {"Clima": {"groups": [{"v": "Ensolarado", "n": 4, "counts": [1, 3], "G": "0,375", "Gf": "3/8", "H": "0,8113", "Gexpr": "1 − [(1/4)² + (3/4)²] = 1 − (1/16 + 9/16) = 3/8 = 0,375", "Hexpr": "−(1/4)·log₂(1/4) − (3/4)·log₂(3/4) = 0,5 + 0,3113 = 0,8113", "rows": [1, 2, 3, 4]}], "wG": "0,375", "wGf": "3/8", "wH": "0,8113", "wGexpr": "(4/4)·0,375 = 0,375", "wHexpr": "(4/4)·0,8113 = 0,8113", "red": "0", "redf": "0", "gain": "0", "_wg": 0.375, "_wh": 0.8112781244591328}, "Temperatura": {"groups": [{"v": "Alta", "n": 2, "counts": [0, 2], "G": "0", "Gf": "0", "H": "0", "Gexpr": "1 − ((2/2)²) = 1 − 1 = 0  (nó puro)", "Hexpr": "−(2/2)·log₂(2/2) = −1·0 = 0  (nó puro)", "rows": [1, 2]}, {"v": "Média", "n": 1, "counts": [0, 1], "G": "0", "Gf": "0", "H": "0", "Gexpr": "1 − ((1/1)²) = 1 − 1 = 0  (nó puro)", "Hexpr": "−(1/1)·log₂(1/1) = −1·0 = 0  (nó puro)", "rows": [3]}, {"v": "Baixa", "n": 1, "counts": [1, 0], "G": "0", "Gf": "0", "H": "0", "Gexpr": "1 − ((1/1)²) = 1 − 1 = 0  (nó puro)", "Hexpr": "−(1/1)·log₂(1/1) = −1·0 = 0  (nó puro)", "rows": [4]}], "wG": "0", "wGf": "0", "wH": "0", "wGexpr": "(2/4)·0 + (1/4)·0 + (1/4)·0 = 0", "wHexpr": "(2/4)·0 + (1/4)·0 + (1/4)·0 = 0", "red": "0,375", "redf": "3/8", "gain": "0,8113", "_wg": 0.0, "_wh": 0.0}, "Vento": {"groups": [{"v": "Fraco", "n": 3, "counts": [1, 2], "G": "0,4444", "Gf": "4/9", "H": "0,9183", "Gexpr": "1 − [(1/3)² + (2/3)²] = 1 − (1/9 + 4/9) = 4/9 = 0,4444", "Hexpr": "−(1/3)·log₂(1/3) − (2/3)·log₂(2/3) = 0,5283 + 0,39 = 0,9183", "rows": [1, 3, 4]}, {"v": "Forte", "n": 1, "counts": [0, 1], "G": "0", "Gf": "0", "H": "0", "Gexpr": "1 − ((1/1)²) = 1 − 1 = 0  (nó puro)", "Hexpr": "−(1/1)·log₂(1/1) = −1·0 = 0  (nó puro)", "rows": [2]}], "wG": "0,3333", "wGf": "1/3", "wH": "0,6887", "wGexpr": "(3/4)·0,4444 + (1/4)·0 = 0,3333", "wHexpr": "(3/4)·0,9183 + (1/4)·0 = 0,6887", "red": "0,0417", "redf": "1/24", "gain": "0,1226", "_wg": 0.3333333333333333, "_wh": 0.6887218755408672}}}, "chu": {"n": 4, "counts": [2, 2], "G": "0,5", "Gf": "1/2", "H": "1", "Gexpr": "1 − [(2/4)² + (2/4)²] = 1 − (4/16 + 4/16) = 1/2 = 0,5", "Hexpr": "−(2/4)·log₂(2/4) − (2/4)·log₂(2/4) = 0,5 + 0,5 = 1", "attrs": {"Clima": {"groups": [{"v": "Chuvoso", "n": 4, "counts": [2, 2], "G": "0,5", "Gf": "1/2", "H": "1", "Gexpr": "1 − [(2/4)² + (2/4)²] = 1 − (4/16 + 4/16) = 1/2 = 0,5", "Hexpr": "−(2/4)·log₂(2/4) − (2/4)·log₂(2/4) = 0,5 + 0,5 = 1", "rows": [1, 2, 3, 4]}], "wG": "0,5", "wGf": "1/2", "wH": "1", "wGexpr": "(4/4)·0,5 = 0,5", "wHexpr": "(4/4)·1 = 1", "red": "0", "redf": "0", "gain": "0", "_wg": 0.5, "_wh": 1.0}, "Temperatura": {"groups": [{"v": "Média", "n": 2, "counts": [1, 1], "G": "0,5", "Gf": "1/2", "H": "1", "Gexpr": "1 − [(1/2)² + (1/2)²] = 1 − (1/4 + 1/4) = 1/2 = 0,5", "Hexpr": "−(1/2)·log₂(1/2) − (1/2)·log₂(1/2) = 0,5 + 0,5 = 1", "rows": [1, 4]}, {"v": "Baixa", "n": 2, "counts": [1, 1], "G": "0,5", "Gf": "1/2", "H": "1", "Gexpr": "1 − [(1/2)² + (1/2)²] = 1 − (1/4 + 1/4) = 1/2 = 0,5", "Hexpr": "−(1/2)·log₂(1/2) − (1/2)·log₂(1/2) = 0,5 + 0,5 = 1", "rows": [2, 3]}], "wG": "0,5", "wGf": "1/2", "wH": "1", "wGexpr": "(2/4)·0,5 + (2/4)·0,5 = 0,5", "wHexpr": "(2/4)·1 + (2/4)·1 = 1", "red": "0", "redf": "0", "gain": "0", "_wg": 0.5, "_wh": 1.0}, "Vento": {"groups": [{"v": "Fraco", "n": 2, "counts": [2, 0], "G": "0", "Gf": "0", "H": "0", "Gexpr": "1 − ((2/2)²) = 1 − 1 = 0  (nó puro)", "Hexpr": "−(2/2)·log₂(2/2) = −1·0 = 0  (nó puro)", "rows": [1, 2]}, {"v": "Forte", "n": 2, "counts": [0, 2], "G": "0", "Gf": "0", "H": "0", "Gexpr": "1 − ((2/2)²) = 1 − 1 = 0  (nó puro)", "Hexpr": "−(2/2)·log₂(2/2) = −1·0 = 0  (nó puro)", "rows": [3, 4]}], "wG": "0", "wGf": "0", "wH": "0", "wGexpr": "(2/4)·0 + (2/4)·0 = 0", "wHexpr": "(2/4)·0 + (2/4)·0 = 0", "red": "0,5", "redf": "1/2", "gain": "1", "_wg": 0.0, "_wh": 0.0}}}}, "q11": {"n": 5, "counts": [2, 3], "G": "0,48", "Gf": "12/25", "H": "0,971", "Gexpr": "1 − [(2/5)² + (3/5)²] = 1 − (4/25 + 9/25) = 12/25 = 0,48", "Hexpr": "−(2/5)·log₂(2/5) − (3/5)·log₂(3/5) = 0,5288 + 0,4422 = 0,971", "attrs": {"Tempo": {"groups": [{"v": "Ensolarado", "n": 2, "counts": [0, 2], "G": "0", "Gf": "0", "H": "0", "Gexpr": "1 − ((2/2)²) = 1 − 1 = 0  (nó puro)", "Hexpr": "−(2/2)·log₂(2/2) = −1·0 = 0  (nó puro)", "rows": [1, 2]}, {"v": "Nublado", "n": 1, "counts": [1, 0], "G": "0", "Gf": "0", "H": "0", "Gexpr": "1 − ((1/1)²) = 1 − 1 = 0  (nó puro)", "Hexpr": "−(1/1)·log₂(1/1) = −1·0 = 0  (nó puro)", "rows": [3]}, {"v": "Chuvoso", "n": 2, "counts": [1, 1], "G": "0,5", "Gf": "1/2", "H": "1", "Gexpr": "1 − [(1/2)² + (1/2)²] = 1 − (1/4 + 1/4) = 1/2 = 0,5", "Hexpr": "−(1/2)·log₂(1/2) − (1/2)·log₂(1/2) = 0,5 + 0,5 = 1", "rows": [4, 5]}], "wG": "0,2", "wGf": "1/5", "wH": "0,4", "wGexpr": "(2/5)·0 + (1/5)·0 + (2/5)·0,5 = 0,2", "wHexpr": "(2/5)·0 + (1/5)·0 + (2/5)·1 = 0,4", "red": "0,28", "redf": "7/25", "gain": "0,571", "_wg": 0.2, "_wh": 0.4}, "Umidade": {"groups": [{"v": "Alta", "n": 4, "counts": [1, 3], "G": "0,375", "Gf": "3/8", "H": "0,8113", "Gexpr": "1 − [(1/4)² + (3/4)²] = 1 − (1/16 + 9/16) = 3/8 = 0,375", "Hexpr": "−(1/4)·log₂(1/4) − (3/4)·log₂(3/4) = 0,5 + 0,3113 = 0,8113", "rows": [1, 2, 3, 5]}, {"v": "Baixa", "n": 1, "counts": [1, 0], "G": "0", "Gf": "0", "H": "0", "Gexpr": "1 − ((1/1)²) = 1 − 1 = 0  (nó puro)", "Hexpr": "−(1/1)·log₂(1/1) = −1·0 = 0  (nó puro)", "rows": [4]}], "wG": "0,3", "wGf": "3/10", "wH": "0,649", "wGexpr": "(4/5)·0,375 + (1/5)·0 = 0,3", "wHexpr": "(4/5)·0,8113 + (1/5)·0 = 0,649", "red": "0,18", "redf": "9/50", "gain": "0,3219", "_wg": 0.3, "_wh": 0.6490224995673063}, "Vento": {"groups": [{"v": "Fraco", "n": 3, "counts": [2, 1], "G": "0,4444", "Gf": "4/9", "H": "0,9183", "Gexpr": "1 − [(2/3)² + (1/3)²] = 1 − (4/9 + 1/9) = 4/9 = 0,4444", "Hexpr": "−(2/3)·log₂(2/3) − (1/3)·log₂(1/3) = 0,39 + 0,5283 = 0,9183", "rows": [1, 3, 4]}, {"v": "Forte", "n": 2, "counts": [0, 2], "G": "0", "Gf": "0", "H": "0", "Gexpr": "1 − ((2/2)²) = 1 − 1 = 0  (nó puro)", "Hexpr": "−(2/2)·log₂(2/2) = −1·0 = 0  (nó puro)", "rows": [2, 5]}], "wG": "0,2667", "wGf": "4/15", "wH": "0,551", "wGexpr": "(3/5)·0,4444 + (2/5)·0 = 0,2667", "wHexpr": "(3/5)·0,9183 + (2/5)·0 = 0,551", "red": "0,2133", "redf": "16/75", "gain": "0,42", "_wg": 0.26666666666666666, "_wh": 0.5509775004326937}}, "rows": [["Ensolarado", "Alta", "Fraco", "Não"], ["Ensolarado", "Alta", "Forte", "Não"], ["Nublado", "Alta", "Fraco", "Sim"], ["Chuvoso", "Baixa", "Fraco", "Sim"], ["Chuvoso", "Alta", "Forte", "Não"]], "chu": {"n": 2, "counts": [1, 1], "G": "0,5", "Gf": "1/2", "H": "1", "Gexpr": "1 − [(1/2)² + (1/2)²] = 1 − (1/4 + 1/4) = 1/2 = 0,5", "Hexpr": "−(1/2)·log₂(1/2) − (1/2)·log₂(1/2) = 0,5 + 0,5 = 1", "attrs": {"Tempo": {"groups": [{"v": "Chuvoso", "n": 2, "counts": [1, 1], "G": "0,5", "Gf": "1/2", "H": "1", "Gexpr": "1 − [(1/2)² + (1/2)²] = 1 − (1/4 + 1/4) = 1/2 = 0,5", "Hexpr": "−(1/2)·log₂(1/2) − (1/2)·log₂(1/2) = 0,5 + 0,5 = 1", "rows": [1, 2]}], "wG": "0,5", "wGf": "1/2", "wH": "1", "wGexpr": "(2/2)·0,5 = 0,5", "wHexpr": "(2/2)·1 = 1", "red": "0", "redf": "0", "gain": "0", "_wg": 0.5, "_wh": 1.0}, "Umidade": {"groups": [{"v": "Baixa", "n": 1, "counts": [1, 0], "G": "0", "Gf": "0", "H": "0", "Gexpr": "1 − ((1/1)²) = 1 − 1 = 0  (nó puro)", "Hexpr": "−(1/1)·log₂(1/1) = −1·0 = 0  (nó puro)", "rows": [1]}, {"v": "Alta", "n": 1, "counts": [0, 1], "G": "0", "Gf": "0", "H": "0", "Gexpr": "1 − ((1/1)²) = 1 − 1 = 0  (nó puro)", "Hexpr": "−(1/1)·log₂(1/1) = −1·0 = 0  (nó puro)", "rows": [2]}], "wG": "0", "wGf": "0", "wH": "0", "wGexpr": "(1/2)·0 + (1/2)·0 = 0", "wHexpr": "(1/2)·0 + (1/2)·0 = 0", "red": "0,5", "redf": "1/2", "gain": "1", "_wg": 0.0, "_wh": 0.0}, "Vento": {"groups": [{"v": "Fraco", "n": 1, "counts": [1, 0], "G": "0", "Gf": "0", "H": "0", "Gexpr": "1 − ((1/1)²) = 1 − 1 = 0  (nó puro)", "Hexpr": "−(1/1)·log₂(1/1) = −1·0 = 0  (nó puro)", "rows": [1]}, {"v": "Forte", "n": 1, "counts": [0, 1], "G": "0", "Gf": "0", "H": "0", "Gexpr": "1 − ((1/1)²) = 1 − 1 = 0  (nó puro)", "Hexpr": "−(1/1)·log₂(1/1) = −1·0 = 0  (nó puro)", "rows": [2]}], "wG": "0", "wGf": "0", "wH": "0", "wGexpr": "(1/2)·0 + (1/2)·0 = 0", "wHexpr": "(1/2)·0 + (1/2)·0 = 0", "red": "0,5", "redf": "1/2", "gain": "1", "_wg": 0.0, "_wh": 0.0}}}, "bin": [{"left": ["Ensolarado"], "cl": [0, 2], "cr": [2, 1], "Gl": "0", "Gr": "0,4444", "w": "0,2667", "wf": "4/15", "expr": "(2/5)·0 + (3/5)·0,4444 = 0,2667", "_w": 0.26666666666666666}, {"left": ["Nublado"], "cl": [1, 0], "cr": [1, 3], "Gl": "0", "Gr": "0,375", "w": "0,3", "wf": "3/10", "expr": "(1/5)·0 + (4/5)·0,375 = 0,3", "_w": 0.3}, {"left": ["Chuvoso"], "cl": [1, 1], "cr": [1, 2], "Gl": "0,5", "Gr": "0,4444", "w": "0,4667", "wf": "7/15", "expr": "(2/5)·0,5 + (3/5)·0,4444 = 0,4667", "_w": 0.4666666666666667}], "sk": [{"left": ["Chuvoso"], "cl": [1, 1], "cr": [1, 2], "Gl": "0,5", "Gr": "0,4444", "w": "0,4667", "wf": "7/15", "expr": "(2/5)·0,5 + (3/5)·0,4444 = 0,4667", "_w": 0.4666666666666667}, {"left": ["Chuvoso", "Ensolarado"], "cl": [1, 3], "cr": [1, 0], "Gl": "0,375", "Gr": "0", "w": "0,3", "wf": "3/10", "expr": "(4/5)·0,375 + (1/5)·0 = 0,3", "_w": 0.3}], "imp": {"t": "0,28", "u": "0,2", "tot": "0,48", "tn": "0,583", "un": "0,417", "tf": "7/25", "uf": "1/5"}}, "q13": {"w": "0,0737", "wf": "221/3000", "expr": "(50/150)·0 + (54/150)·0,168 + (46/150)·0,043 = 0 + 0,0605 + 0,0132 = 0,0737", "num": "11,05", "red": "0,5933", "rel": "89", "wex": "0,0735", "g168": "0,168", "g043": "0,0425", "g667": "0,6667", "g05": "0,5"}, "q14": [{"p": "0,1", "q": "0,9", "expr": "1 − (0,1² + 0,9²) = 1 − (0,01 + 0,81)", "G": "0,18"}, {"p": "0,3", "q": "0,7", "expr": "1 − (0,3² + 0,7²) = 1 − (0,09 + 0,49)", "G": "0,42"}, {"p": "0,5", "q": "0,5", "expr": "1 − (0,5² + 0,5²) = 1 − (0,25 + 0,25)", "G": "0,5"}, {"p": "0,7", "q": "0,3", "expr": "1 − (0,7² + 0,3²) = 1 − (0,49 + 0,09)", "G": "0,42"}, {"p": "0,9", "q": "0,1", "expr": "1 − (0,9² + 0,1²) = 1 − (0,81 + 0,01)", "G": "0,18"}], "q14_032": {"p": "0,8", "expr": "1 − (0,8² + 0,2²) = 1 − (0,64 + 0,04) = 0,32"}};

// ===================== BIBLIOTECA — Gabarito Lista 3 (árvores de decisão) =====================
const { useState } = React;
const REVEAL_ALL = typeof window !== "undefined" && window.__REVEAL_ALL__ === true;
const GabCtx = React.createContext({ open: 0, close: 0 });

// ---------- caixas, tabelas e equações ----------
const BOX_STYLES = {
  def: ["border-emerald-500 bg-emerald-50", "Definição"],
  warn: ["border-red-500 bg-red-50", "Leitura errada comum"],
  conn: ["border-blue-500 bg-blue-50", "Conexão"],
  formula: ["border-amber-500 bg-amber-50", "Fórmula"],
  compl: ["border-purple-500 bg-purple-50", "(complemento)"],
  prova: ["border-neutral-700 bg-neutral-100", "Como escrever na prova"],
};
function Box({ kind, label, children }) {
  const [cls, defaultLabel] = BOX_STYLES[kind];
  return <div className={"border-l-4 p-3 rounded text-sm my-2 leading-relaxed " + cls}><b>{label || defaultLabel}:</b> {children}</div>;
}
function Eq({ children }) {
  return <p className="font-mono text-[13px] bg-white border border-neutral-200 rounded px-2 py-1 overflow-x-auto whitespace-pre-wrap">{children}</p>;
}
function SimpleTable({ columns, rows, highlightRow = -1 }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm border-collapse my-2">
        <thead><tr className="bg-neutral-800 text-white">{columns.map((c, i) => <th key={i} className="px-2 py-1.5 text-left">{c.label}</th>)}</tr></thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className={"border-b border-neutral-200 " + (i === highlightRow ? "bg-amber-100" : "")}>
              {columns.map((c, j) => <td key={j} className="px-2 py-1.5 align-top">{r[c.key]}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ---------- "De onde vem cada valor" ----------
const FONTE_STYLE = {
  enun: ["bg-blue-100 text-blue-900", "enunciado"], tab: ["bg-blue-100 text-blue-900", "tabela da questão"],
  ant: ["bg-amber-100 text-amber-900", "item anterior"], agora: ["bg-emerald-100 text-emerald-900", "calculado agora"],
  regra: ["bg-neutral-200 text-neutral-800", "fórmula"], slide: ["bg-orange-100 text-orange-900", "slide"],
  comp: ["bg-purple-100 text-purple-900", "complemento"],
};
function FonteTag({ k, children }) {
  const st = FONTE_STYLE[k];
  return <span><span className={"inline-block text-[10px] font-bold rounded px-1.5 py-0.5 mr-1 " + st[0]}>{st[1]}</span>{children}</span>;
}
function Fonte({ formulas = [], rows }) {
  return (
    <div>
      {formulas.map((f, i) => <Eq key={i}>{f}</Eq>)}
      <SimpleTable columns={[{ label: "Termo", key: "t" }, { label: "Valor", key: "v" }, { label: "De onde vem", key: "d" }]}
        rows={rows.map((r) => ({ t: <b>{r[0]}</b>, v: r[1], d: <FonteTag k={r[2]}>{r[3]}</FonteTag> }))} />
    </div>
  );
}

// ---------- "Mostrar o resultado" ----------
function Reveal({ children, label = "Mostrar o resultado" }) {
  const ctx = React.useContext(GabCtx);
  const [open, setOpen] = useState(REVEAL_ALL);
  React.useEffect(() => { if (ctx.open > 0) setOpen(true); }, [ctx.open]);
  React.useEffect(() => { if (ctx.close > 0) setOpen(false); }, [ctx.close]);
  if (!open) return <button onClick={() => setOpen(true)} className="my-1 px-3 py-1 rounded bg-amber-300 text-amber-950 text-xs font-bold hover:bg-amber-400">{label}</button>;
  return <div className="border border-emerald-300 bg-emerald-50 rounded px-3 py-2 my-1 fadein">{children}</div>;
}

// ---------- tabela como o professor desenha ----------
// head: cabeçalhos; rows: linhas; alvo: índice da coluna-alvo (ou -1 se a tabela não tem alvo); hiRows: linhas destacadas
function ProfTable({ head, rows, alvo = head.length - 1, hiRows = [], numbered = true, hiCol = -1, note = null }) {
  return (
    <div className="overflow-x-auto my-2">
      <table className="text-sm border-collapse border border-neutral-800 bg-white">
        <thead>
          <tr>
            {numbered && <th className="border border-neutral-300 px-2 py-1 text-neutral-400 text-xs font-normal bg-neutral-50">linha</th>}
            {head.map((h, i) => (
              <th key={i} className={"border border-neutral-800 px-3 py-1.5 text-left " + (i === alvo ? "bg-rose-100" : i === hiCol ? "bg-sky-100" : "")}>
                {h}{i === alvo && <span className="block text-[10px] font-bold text-rose-700 uppercase">alvo (o que se quer prever)</span>}
                {i === hiCol && <span className="block text-[10px] font-bold text-sky-700 uppercase">atributo que estamos contando</span>}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, k) => (
            <tr key={k} className={hiRows.includes(k + 1) ? "bg-amber-100" : ""}>
              {numbered && <td className="border border-neutral-300 px-2 py-1 text-neutral-400 text-xs text-center bg-neutral-50">{k + 1}</td>}
              {r.map((c, i) => <td key={i} className={"border border-neutral-800 px-3 py-1 " + (i === alvo ? "font-bold text-rose-800" : i === hiCol ? "font-semibold text-sky-800" : "")}>{String(c)}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
      {note && <p className="text-xs text-neutral-500 mt-1">{note}</p>}
    </div>
  );
}

// ---------- tabela de contagem atributo × classe (de onde saem os p_i) ----------
function CountTable({ name, A, classes, showH = true, showG = true }) {
  const cols = [{ label: name, key: "v" }, { label: "linhas da tabela", key: "r" }, { label: "nº de exemplos", key: "n" }]
    .concat(classes.map((c, i) => ({ label: "alvo = " + c, key: "c" + i })))
    .concat(showG ? [{ label: "Gini do ramo", key: "g" }] : []).concat(showH ? [{ label: "Entropia do ramo", key: "h" }] : []);
  const rows = A.groups.map((g) => {
    const o = { v: <b>{g.v}</b>, r: g.rows.join(", "), n: g.n, g: g.G, h: g.H };
    g.counts.forEach((c, i) => { o["c" + i] = c; });
    return o;
  });
  return <SimpleTable columns={cols} rows={rows} />;
}

// ---------- árvore desenhada (SVG) ----------
// nó: { t: "pergunta" | "classe", sub: "linha extra", leaf: bool, cls: "A"|..., kids: [{ e: "Sim", n: nó }] }
const LEAF_COLORS = { Sim: "#bbf7d0", Aprovar: "#bbf7d0", A: "#bfdbfe", B: "#fde68a", C: "#fbcfe8", Não: "#fecaca", Negar: "#fecaca", setosa: "#fed7aa", versicolor: "#bbf7d0", virginica: "#ddd6fe", "1": "#fecaca", "0": "#bbf7d0" };
function layoutTree(node, depth = 0, acc = { x: 0, nodes: [], edges: [] }) {
  const me = { node, depth };
  if (!node.kids || node.kids.length === 0) { me.x = acc.x; acc.x += 1; }
  else {
    const kids = node.kids.map((k) => ({ e: k.e, c: layoutTree(k.n, depth + 1, acc) }));
    me.x = (kids[0].c.x + kids[kids.length - 1].c.x) / 2;
    kids.forEach((k) => acc.edges.push({ from: me, to: k.c, e: k.e }));
  }
  acc.nodes.push(me);
  return me;
}
function TreeDiagram({ tree, w = 170, h = 96, caption = null }) {
  const acc = { x: 0, nodes: [], edges: [] };
  layoutTree(tree, 0, acc);
  const maxD = Math.max(...acc.nodes.map((n) => n.depth));
  const W = Math.max(acc.x * w, 260), H = (maxD + 1) * h + 10;
  const px = (n) => n.x * w + w / 2, py = (n) => n.depth * h + 30;
  return (
    <div className="overflow-x-auto my-2">
      <svg width={W} height={H} style={{ fontFamily: "inherit" }}>
        {acc.edges.map((e, i) => (
          <g key={i}>
            <line x1={px(e.from)} y1={py(e.from) + 22} x2={px(e.to)} y2={py(e.to) - 22} stroke="#525252" strokeWidth="1.5" />
            <text x={(px(e.from) + px(e.to)) / 2 + (px(e.to) >= px(e.from) ? 6 : -6)} y={(py(e.from) + py(e.to)) / 2 + 4} fontSize="12" fontWeight="700" fill="#4338ca" textAnchor={px(e.to) >= px(e.from) ? "start" : "end"}>{e.e}</text>
          </g>
        ))}
        {acc.nodes.map((n, i) => {
          const leaf = !n.node.kids || n.node.kids.length === 0;
          const fill = leaf ? (LEAF_COLORS[n.node.cls] || "#e5e5e5") : "#ffffff";
          const bw = w - 18;
          return (
            <g key={i}>
              <rect x={px(n) - bw / 2} y={py(n) - 22} width={bw} height={44} rx={leaf ? 18 : 6} fill={fill} stroke={leaf ? "#737373" : "#1e1b4b"} strokeWidth={leaf ? 1 : 1.8} />
              <text x={px(n)} y={py(n) + (n.node.sub ? -3 : 4)} fontSize="12" fontWeight="700" textAnchor="middle" fill="#171717">{n.node.t}</text>
              {n.node.sub && <text x={px(n)} y={py(n) + 13} fontSize="10.5" textAnchor="middle" fill="#525252">{n.node.sub}</text>}
            </g>
          );
        })}
      </svg>
      {caption && <p className="text-xs text-neutral-500">{caption}</p>}
    </div>
  );
}
function AsciiTree({ text }) {
  return <pre className="font-mono text-[13px] bg-neutral-100 border border-neutral-300 rounded px-3 py-2 my-2 overflow-x-auto leading-6">{text}</pre>;
}

// ---------- plano com regiões retangulares (SVG) ----------
function RegionPlot({ xmax, ymax, regions, points = [], xlab, ylab, xticks = [], yticks = [] }) {
  const W = 420, H = 300, L = 54, B = 36, T = 10, R = 10;
  const sx = (x) => L + (x / xmax) * (W - L - R), sy = (y) => H - B - (y / ymax) * (H - B - T);
  return (
    <svg width={W} height={H} className="my-2 bg-white border border-neutral-200 rounded">
      {regions.map((r, i) => (
        <g key={i}>
          <rect x={sx(r.x0)} y={sy(r.y1)} width={sx(r.x1) - sx(r.x0)} height={sy(r.y0) - sy(r.y1)} fill={r.color} opacity="0.75" stroke="#525252" strokeDasharray="4 3" />
          <text x={(sx(r.x0) + sx(r.x1)) / 2} y={(sy(r.y0) + sy(r.y1)) / 2 + 5} textAnchor="middle" fontSize="15" fontWeight="800" fill="#1f2937">{r.label}</text>
        </g>
      ))}
      <line x1={L} y1={H - B} x2={W - R} y2={H - B} stroke="#171717" />
      <line x1={L} y1={T} x2={L} y2={H - B} stroke="#171717" />
      {xticks.map((t) => <g key={"x" + t}><line x1={sx(t)} y1={H - B} x2={sx(t)} y2={H - B + 4} stroke="#171717" /><text x={sx(t)} y={H - B + 16} fontSize="11" textAnchor="middle">{t}</text></g>)}
      {yticks.map((t) => <g key={"y" + t}><line x1={L - 4} y1={sy(t)} x2={L} y2={sy(t)} stroke="#171717" /><text x={L - 6} y={sy(t) + 4} fontSize="11" textAnchor="end">{t}</text></g>)}
      <text x={(W + L) / 2} y={H - 4} fontSize="12" textAnchor="middle" fontWeight="700">{xlab}</text>
      <text x={14} y={(H - B) / 2} fontSize="12" textAnchor="middle" fontWeight="700" transform={`rotate(-90 14 ${(H - B) / 2})`}>{ylab}</text>
      {points.map((p, i) => (
        <g key={"p" + i}><circle cx={sx(p.x)} cy={sy(p.y)} r="5" fill="#111827" /><text x={sx(p.x) + 7} y={sy(p.y) - 6} fontSize="11" fontWeight="700">{p.label}</text></g>
      ))}
    </svg>
  );
}

// ---------- curva do Gini para duas classes ----------
function GiniCurve({ marks = [] }) {
  const W = 420, H = 230, L = 46, B = 34, T = 12, R = 12;
  const sx = (p) => L + p * (W - L - R), sy = (g) => H - B - (g / 0.5) * (H - B - T);
  const pts = Array.from({ length: 101 }, (_, i) => i / 100).map((p) => `${sx(p)},${sy(2 * p * (1 - p))}`).join(" ");
  return (
    <svg width={W} height={H} className="my-2 bg-white border border-neutral-200 rounded">
      <line x1={L} y1={H - B} x2={W - R} y2={H - B} stroke="#171717" /><line x1={L} y1={T} x2={L} y2={H - B} stroke="#171717" />
      {[0, 0.25, 0.5, 0.75, 1].map((t) => <text key={t} x={sx(t)} y={H - B + 15} fontSize="11" textAnchor="middle">{String(t).replace(".", ",")}</text>)}
      {[0, 0.25, 0.5].map((t) => <text key={t} x={L - 6} y={sy(t) + 4} fontSize="11" textAnchor="end">{String(t).replace(".", ",")}</text>)}
      <polyline points={pts} fill="none" stroke="#4338ca" strokeWidth="2.5" />
      {marks.map((m, i) => <g key={i}><circle cx={sx(m.p)} cy={sy(m.g)} r="4.5" fill="#dc2626" /><text x={sx(m.p)} y={sy(m.g) - 8} fontSize="10.5" textAnchor="middle" fontWeight="700">{m.label}</text></g>)}
      <text x={(W + L) / 2} y={H - 3} fontSize="12" textAnchor="middle" fontWeight="700">p (proporção da classe 1)</text>
      <text x={12} y={(H - B) / 2} fontSize="12" textAnchor="middle" fontWeight="700" transform={`rotate(-90 12 ${(H - B) / 2})`}>Gini</text>
    </svg>
  );
}

// ---------- player de passos, bloco de questão e página ----------
function StepPlayer({ steps, answer }) {
  const ctx = React.useContext(GabCtx);
  const n = steps.length;
  const [k, setK] = useState(REVEAL_ALL ? n : 0);
  const [playing, setPlaying] = useState(false);
  React.useEffect(() => { if (ctx.open > 0) setK(n); }, [ctx.open]);
  React.useEffect(() => { if (ctx.close > 0) { setK(0); setPlaying(false); } }, [ctx.close]);
  React.useEffect(() => {
    if (!playing) return undefined;
    if (k >= n) { setPlaying(false); return undefined; }
    const id = setTimeout(() => setK((v) => Math.min(n, v + 1)), 2200);
    return () => clearTimeout(id);
  }, [playing, k, n]);
  return (
    <div className="border border-indigo-200 rounded-lg bg-white p-3 my-2">
      <div className="flex items-center gap-2 flex-wrap mb-2">
        <button onClick={() => { setPlaying(false); setK((v) => Math.max(0, v - 1)); }} disabled={k === 0} className="px-3 py-1 rounded bg-neutral-200 text-sm font-semibold disabled:opacity-40">← Voltar</button>
        <button onClick={() => { setPlaying(false); setK((v) => Math.min(n, v + 1)); }} disabled={k === n} className="px-3 py-1 rounded bg-indigo-700 text-white text-sm font-semibold disabled:opacity-40">Próximo passo →</button>
        <button onClick={() => { if (k >= n) setK(0); setPlaying((p) => !p); }} className="px-3 py-1 rounded bg-amber-200 text-amber-900 text-sm font-semibold">{playing ? "⏸ Pausar" : "▶ Tocar"}</button>
        <button onClick={() => { setPlaying(false); setK(n); }} className="px-3 py-1 rounded text-neutral-600 text-sm hover:text-neutral-900">Mostrar tudo</button>
        <button onClick={() => { setPlaying(false); setK(0); }} className="px-3 py-1 rounded text-neutral-600 text-sm hover:text-neutral-900">Recomeçar</button>
        <span className="text-xs text-neutral-500 ml-auto">Passo {k} de {n}</span>
      </div>
      {k === 0 && <p className="text-sm text-neutral-500">Tente resolver no papel primeiro. Depois clique em <b>Próximo passo</b> para ver a solução se construir.</p>}
      {steps.slice(0, k).map((s, i) => (
        <div key={i} className={"border-l-4 rounded px-3 py-2 my-2 text-sm leading-relaxed " + (i === k - 1 && k < n ? "border-indigo-600 bg-indigo-50/60 fadein" : "border-neutral-300 bg-neutral-50")}>
          <p className="text-xs font-bold text-indigo-900 mb-1">Passo {i + 1} — {s.title}</p>
          <div className="space-y-1.5">{s.body}</div>
        </div>
      ))}
      {k === n && answer && <div className="border-l-4 border-emerald-600 bg-emerald-50 rounded px-3 py-2 my-2 text-sm fadein"><b>Resposta:</b> {answer}</div>}
    </div>
  );
}

function QuestionBlock({ q }) {
  return (
    <div id={"q" + q.num} className="border border-neutral-300 rounded-xl p-5 bg-white mb-8">
      <h2 className="text-lg font-bold text-indigo-950 mb-2">Questão {q.num}{q.title ? " — " + q.title : ""}</h2>
      <div className="border-l-4 border-neutral-400 bg-neutral-50 rounded px-3 py-2 text-sm leading-relaxed mb-3">{q.statement}</div>
      {q.data}{q.overview}
      {(q.parts || []).map((p) => (
        <div key={p.label} className="mt-4">
          <p className="text-sm">
            <span className={"inline-block text-xs font-bold rounded px-2 py-0.5 mr-2 " + (p.pre ? "bg-rose-700 text-white" : "bg-indigo-700 text-white")}>{p.pre ? "antes dos itens" : p.label + ")"}</span>{p.prompt}
          </p>
          <StepPlayer steps={p.steps} answer={p.answer} />
        </div>
      ))}
    </div>
  );
}

function GabaritoPage({ title, subtitle, intro = null, questions }) {
  const [ctx, setCtx] = useState({ open: 0, close: 0 });
  return (
    <GabCtx.Provider value={ctx}>
      <div className="max-w-4xl mx-auto px-6 py-10">
        <h1 className="text-2xl font-bold text-indigo-950 mb-1">{title}</h1>
        <p className="text-sm text-neutral-600 mb-4">{subtitle}</p>
        {intro}
        <div className="sticky top-0 z-10 bg-neutral-50/95 backdrop-blur border-b border-neutral-200 py-2 mb-6 text-sm flex items-center gap-2 flex-wrap">
          <span className="font-semibold text-indigo-950">Questões:</span>
          {questions.map((q) => <a key={q.num} href={"#q" + q.num} className="px-2 py-0.5 rounded bg-indigo-100 text-indigo-900 font-semibold hover:bg-indigo-200">{q.num}</a>)}
          <button onClick={() => setCtx((c) => ({ open: c.open + 1, close: 0 }))} className="ml-auto px-3 py-1 rounded bg-neutral-200 text-xs font-semibold">Abrir todos os passos</button>
          <button onClick={() => setCtx((c) => ({ open: 0, close: c.close + 1 }))} className="px-3 py-1 rounded bg-neutral-200 text-xs font-semibold">Fechar todos</button>
        </div>
        {questions.map((q) => <QuestionBlock key={q.num} q={q} />)}
      </div>
    </GabCtx.Provider>
  );
}


// ===================== PÁGINA — Gabarito Lista 3, Questões 1 a 15 =====================
// D (números) é gerado por calc.py com frações exatas e injetado antes deste trecho.

const CL_SPAM = ["1 (spam)", "0 (não spam)"];
const CL_SN = ["Sim", "Não"];

// ---------- passos reutilizáveis ----------
// "Como ler esta tabela": ensina a ler a tabela de exemplos do professor e a montar a contagem atributo × classe
function leituraTabela({ head, rows, unidade, alvoNome, classes, attr, A, total, attrIdx }) {
  const g0 = A.groups[0];
  return [
    { title: "A tabela como o professor desenha", body: (<div>
      <ProfTable head={head} rows={rows} />
      <ul className="list-disc ml-5">
        <li><b>Cada linha é um exemplo</b> ({unidade}). Numerei as linhas na coluna cinza só para podermos citar "linha 3"; o professor não numera.</li>
        <li>As colunas da esquerda são os <b>atributos</b>: as perguntas que a árvore pode fazer ({head.slice(0, -1).join(", ")}).</li>
        <li>A <b>última coluna ({alvoNome}) é o alvo</b>: a resposta que a árvore precisa aprender a prever. <b>O Gini e a entropia sempre contam o alvo.</b></li>
      </ul>
    </div>) },
    { title: "Primeiro: conte só o alvo, na tabela inteira", body: (<div>
      <p>Desça pela coluna {alvoNome} e conte quantas vezes aparece cada classe. É o "conjunto total", que alimenta o Gini e a entropia da raiz.</p>
      <SimpleTable columns={[{ label: "Classe do alvo", key: "c" }, { label: "Linhas", key: "r" }, { label: "Quantidade", key: "n" }]}
        rows={classes.map((c, i) => ({ c: <b>{c}</b>, r: rows.map((r, k) => (r[r.length - 1] === c.split(" ")[0] ? k + 1 : null)).filter(Boolean).join(", "), n: total.counts[i] }))} />
      <p>Total: <b>{total.n}</b> exemplos. As proporções são p = {total.counts.map((c) => c + "/" + total.n).join(" e ")}.</p>
    </div>) },
    { title: "Depois: conte o alvo dentro de cada valor do atributo", body: (<div>
      <p>Para avaliar o atributo <b>{attr}</b>, separe as linhas pelo valor desse atributo e, <b>dentro de cada grupo</b>, conte o alvo. Destaquei as linhas com {attr} = <b>{g0.v}</b> (linhas {g0.rows.join(", ")}):</p>
      <ProfTable head={head} rows={rows} hiCol={attrIdx} hiRows={g0.rows} />
      <p>Nessas {g0.n} linhas o alvo vale: {classes.map((c, i) => <span key={i}>{i > 0 ? " e " : ""}<b>{g0.counts[i]}</b> vezes {c}</span>)}. Fazendo o mesmo para cada valor, sai a <b>tabela de contagem atributo × classe</b>. É dela que saem os p_i de cada ramo:</p>
      <CountTable name={attr} A={A} classes={classes} showG={false} showH={false} />
      <p>Exemplo: no ramo {g0.v}, p = {g0.counts.map((c) => c + "/" + g0.n).join(" e ")} (o denominador é o tamanho do ramo, {g0.n}, e não o total {total.n}).</p>
    </div>) },
    { title: "Leituras erradas comuns", body: (<div>
      <Box kind="warn" label="1. Contar o atributo em vez do alvo">"{attr} = {g0.v} aparece {g0.n} vezes" é o <b>tamanho do ramo</b>, não a mistura de classes. A impureza vem de olhar a coluna {alvoNome} dentro do ramo.</Box>
      <Box kind="warn" label="2. Dividir pelo total no lugar do tamanho do ramo">Dentro do ramo {g0.v}, as proporções usam {g0.n} no denominador ({g0.counts.map((c) => c + "/" + g0.n).join(", ")}), e não {total.n}.</Box>
      <Box kind="warn" label="3. Esquecer de ponderar">O Gini (ou a entropia) da divisão não é a média simples dos ramos: cada ramo pesa (exemplos no ramo)/(total). Um ramo pequeno e puro pesa pouco.</Box>
      <Box kind="warn" label="4. Esquecer um valor">Todo valor do atributo vira um ramo, inclusive o que tem um exemplo só (ele costuma ser puro).</Box>
    </div>) },
  ];
}

// Gini e entropia de um nó, com a substituição na fórmula
function noGini(nome, node) { return <div><p><b>Gini({nome})</b>:</p><Eq>{node.Gexpr}</Eq></div>; }
function noEnt(nome, node) { return <div><p><b>Entropia({nome})</b>:</p><Eq>{node.Hexpr}</Eq></div>; }
function ramos(A, attr, tipo) {
  return A.groups.map((g, i) => <div key={i}><p>Ramo <b>{attr} = {g.v}</b> ({g.n} exemplos: {g.counts.join(" e ")}):</p><Eq>{tipo === "G" ? g.Gexpr : g.Hexpr}</Eq></div>);
}
function resumoAtributos(an, attrs) {
  return <SimpleTable columns={[{ label: "Atributo", key: "a" }, { label: "Gini ponderado", key: "g" }, { label: "Redução de impureza", key: "r" }, { label: "Entropia ponderada", key: "h" }, { label: "Ganho de informação", key: "i" }]}
    rows={attrs.map((a) => ({ a: <b>{a}</b>, g: an.attrs[a].wG, r: an.attrs[a].red, h: an.attrs[a].wH, i: an.attrs[a].gain }))} />;
}

// ---------- folha de fórmulas ----------
function Intro() {
  return (
    <div className="mb-4">
      <Box kind="def" label="Como usar">Cada questão com tabela começa por uma parte vermelha, <b>"antes dos itens"</b>, que ensina a ler a tabela do professor. Depois, cada item tem um passo a passo: tente no papel e use <b>Próximo passo</b>. Os botões amarelos <b>Mostrar o resultado</b> escondem os números finais. Enunciados copiados da Lista 3 do professor.</Box>
      <Box kind="formula" label="As fórmulas desta lista e de onde pegar cada termo">
        <SimpleTable columns={[{ label: "O que calcular", key: "o" }, { label: "Fórmula", key: "f" }, { label: "De onde pegar cada termo", key: "d" }]} rows={[
          { o: "Gini de um nó", f: "Gini = 1 − Σ p_i²", d: "p_i = (exemplos da classe i no nó) ÷ (exemplos no nó). Conte na coluna do alvo, só nas linhas que chegam ao nó. (slide 35)" },
          { o: "Entropia de um nó", f: "H = −Σ p_i · log₂(p_i)", d: "Mesmos p_i. Classe com 0 exemplos não entra (0·log₂0 = 0). Máximo: log₂(nº de classes). (slide 24)" },
          { o: "Gini (ou entropia) da divisão", f: "Σ (n_ramo / n) · Gini(ramo)", d: "n_ramo = exemplos que caem no ramo; n = exemplos do nó que está sendo dividido. O slide mostra dois ramos (esq/dir); com três valores a soma tem três parcelas (complemento)." },
          { o: "Ganho de informação", f: "Ganho = H(antes) − Σ (|S_v|/|S|) · H(S_v)", d: "H(antes) = entropia do nó; o resto é a entropia ponderada dos ramos. Escolha o maior ganho. (slide 32)" },
          { o: "Redução de impureza (Gini)", f: "ΔGini = Gini(antes) − Gini ponderado", d: "Mesma ideia do ganho, com Gini. Escolha a maior redução, que é o mesmo que o menor Gini ponderado. (slide 35)" },
          { o: "Árvore de regressão", f: "erro = Σ (y − média do grupo)²", d: "y = valores do alvo numérico em cada grupo; a média é a previsão da folha. (Aula 15 e página da árvore de regressão)" },
        ]} />
      </Box>
      <Box kind="conn" label="Convenção desta página">Divisão <b>múltipla</b>: um ramo por valor do atributo (como nas aulas e na prova). Quando a divisão binária muda a resposta, a página avisa. Empates são declarados. Etiquetas de origem dos valores: <FonteTag k="tab">dado</FonteTag> <FonteTag k="ant">vem de antes</FonteTag> <FonteTag k="agora">sai da conta</FonteTag> <FonteTag k="regra">fórmula</FonteTag> <FonteTag k="comp">não está no slide</FonteTag>.</Box>
    </div>
  );
}

// ======================= Q1 =======================
const A1 = D.q1.attrs;
const Q1 = {
  num: 1, title: "Spam: entropia, Gini e ganho de Palavra-chave",
  statement: <span>Um sistema de filtragem de e-mail deseja classificar mensagens como <b>Spam (1)</b> ou <b>Não Spam (0)</b> com base em três atributos: Palavra-chave (Contém / Não contém), Links externos (Sim / Não) e Domínio (Novo / Antigo). Considere o conjunto de treinamento abaixo.</span>,
  parts: [
    { label: "0", pre: true, prompt: "Como ler esta tabela (e montar a contagem atributo × classe)", steps: leituraTabela({ head: ["Palavra-chave", "Links externos", "Domínio", "Spam"], rows: D.q1.rows, unidade: "um e-mail", alvoNome: "Spam", classes: CL_SPAM, attr: "Palavra-chave", A: A1["Palavra-chave"], total: D.q1, attrIdx: 0 }),
      answer: <span>Alvo = coluna Spam ({D.q1.counts[0]} e-mails com 1 e {D.q1.counts[1]} com 0). Contém: {A1["Palavra-chave"].groups[0].counts.join(" spam e ")} não spam; Não contém: {A1["Palavra-chave"].groups[1].counts.join(" spam e ")} não spam.</span> },
    { label: "a", prompt: "Calcule a entropia e o gini do conjunto total.", steps: [
      { title: "O que este item pede (em português simples)", body: <p>Medir o quanto a tabela inteira está misturada, <b>antes de qualquer pergunta</b>. Só a coluna Spam importa. Esse número é o "antes" que você vai comparar no item (c).</p> },
      { title: "De onde vem cada valor", body: <Fonte formulas={["Gini = 1 − (p₁² + p₀²)", "H = −p₁·log₂(p₁) − p₀·log₂(p₀)"]} rows={[
        ["n", D.q1.n, "tab", "Número de linhas da tabela"], ["exemplos com Spam = 1", D.q1.counts[0], "tab", "Contados na coluna Spam (linhas 1, 2, 5, 6)"],
        ["exemplos com Spam = 0", D.q1.counts[1], "tab", "Contados na coluna Spam (linhas 3, 4, 7, 8)"], ["p₁ ; p₀", D.q1.counts[0] + "/8 ; " + D.q1.counts[1] + "/8", "agora", "Contagem ÷ total"]]} /> },
      { title: "As contas", body: <div>{noGini("total", D.q1)}{noEnt("total", D.q1)}<Reveal><b>Gini = {D.q1.G}</b> e <b>Entropia = {D.q1.H}</b>: os valores máximos para duas classes, porque metade é spam e metade não é.</Reveal></div> },
    ], answer: <span>Entropia = {D.q1.H}; Gini = {D.q1.G} (conjunto 4/4, o mais misturado possível).</span> },
    { label: "b", prompt: "Calcule a entropia e o gini após dividir pelo atributo Palavra-chave.", steps: [
      { title: "O que este item pede (em português simples)", body: <p>Fazer a pergunta "o e-mail contém a palavra-chave?" e ver como ficam os dois grupos: calcular a impureza <b>de cada ramo</b> e depois a impureza <b>ponderada</b> da divisão, que é o número único que representa essa pergunta.</p> },
      { title: "De onde vem cada valor", body: <Fonte formulas={["Gini(divisão) = (n_Contém/n)·Gini(Contém) + (n_Não/n)·Gini(Não contém)"]} rows={[
        ["contagens do ramo Contém", A1["Palavra-chave"].groups[0].counts.join(" e "), "ant", "Tabela de contagem da parte \"antes dos itens\" (linhas 1, 4, 5, 6)"],
        ["contagens do ramo Não contém", A1["Palavra-chave"].groups[1].counts.join(" e "), "ant", "Linhas 2, 3, 7, 8"],
        ["pesos", "4/8 e 4/8", "agora", "Tamanho de cada ramo ÷ 8"]]} /> },
      { title: "Gini e entropia de cada ramo", body: <div>{ramos(A1["Palavra-chave"], "Palavra-chave", "G")}{ramos(A1["Palavra-chave"], "Palavra-chave", "H")}</div> },
      { title: "Ponderar pelos tamanhos dos ramos", body: <div><Eq>{"Gini(divisão) = " + A1["Palavra-chave"].wGexpr}</Eq><Eq>{"H(divisão) = " + A1["Palavra-chave"].wHexpr}</Eq><Reveal>Gini após a divisão = <b>{A1["Palavra-chave"].wG}</b>; entropia após a divisão = <b>{A1["Palavra-chave"].wH}</b>. Os dois ramos têm a mesma mistura (3 contra 1), por isso valores iguais nos dois.</Reveal></div> },
    ], answer: <span>Cada ramo: Gini {A1["Palavra-chave"].groups[0].G}, entropia {A1["Palavra-chave"].groups[0].H}. Ponderado: Gini {A1["Palavra-chave"].wG}, entropia {A1["Palavra-chave"].wH}.</span> },
    { label: "c", prompt: "Calcule o ganho de informação e a redução de impureza dessa divisão.", steps: [
      { title: "O que este item pede (em português simples)", body: <p>Quanto a pergunta "contém a palavra-chave?" <b>diminuiu a bagunça</b>. É sempre "antes menos depois": o antes vem do item (a), o depois do item (b).</p> },
      { title: "De onde vem cada valor", body: <Fonte formulas={["Ganho = H(total) − H(divisão)", "ΔGini = Gini(total) − Gini(divisão)"]} rows={[
        ["H(total) ; Gini(total)", D.q1.H + " ; " + D.q1.G, "ant", "Item (a)"], ["H(divisão) ; Gini(divisão)", A1["Palavra-chave"].wH + " ; " + A1["Palavra-chave"].wG, "ant", "Item (b)"]]} /> },
      { title: "As contas", body: <div><Eq>{"Ganho = " + D.q1.H + " − " + A1["Palavra-chave"].wH + " = " + A1["Palavra-chave"].gain}</Eq><Eq>{"ΔGini = " + D.q1.G + " − " + A1["Palavra-chave"].wG + " = " + A1["Palavra-chave"].red}</Eq><Reveal>Ganho de informação = <b>{A1["Palavra-chave"].gain}</b> bit; redução de impureza (Gini) = <b>{A1["Palavra-chave"].red}</b>.</Reveal></div> },
    ], answer: <span>Ganho = {A1["Palavra-chave"].gain}; redução de Gini = {A1["Palavra-chave"].red}.</span> },
    { label: "d", prompt: "Esse atributo seria uma boa escolha para o nó raiz? Justifique.", steps: [
      { title: "O que este item pede (em português simples)", body: <p>"Bom para a raiz" é <b>comparativo</b>: a raiz é o atributo com maior ganho (ou menor Gini ponderado) <b>entre todos</b>. Então é preciso fazer a mesma conta para Links externos e Domínio.</p> },
      { title: "Contagem dos outros dois atributos", body: <div><CountTable name="Links externos" A={A1["Links externos"]} classes={CL_SPAM} /><CountTable name="Domínio" A={A1["Domínio"]} classes={CL_SPAM} /></div> },
      { title: "Ponderados", body: <div><Eq>{"Gini(Links) = " + A1["Links externos"].wGexpr}</Eq><Eq>{"Gini(Domínio) = " + A1["Domínio"].wGexpr}</Eq><Eq>{"H(Links) = " + A1["Links externos"].wHexpr}</Eq><Eq>{"H(Domínio) = " + A1["Domínio"].wHexpr}</Eq></div> },
      { title: "Comparação", body: <div>{resumoAtributos(D.q1, ["Palavra-chave", "Links externos", "Domínio"])}<Reveal><b>Empate</b> entre Palavra-chave e Links externos (ganho {A1["Palavra-chave"].gain}, Gini {A1["Palavra-chave"].wG}); Domínio é o pior (ganho {A1["Domínio"].gain}). Palavra-chave é uma boa raiz, empatada com Links externos; qualquer uma das duas vale, desde que você <b>declare o empate e o critério de desempate</b>.</Reveal></div> },
      { title: "Repare", body: <Box kind="compl" label="Diferença em relação ao slide">No slide (exemplo do spam com 10 e-mails) a palavra-chave era a melhor. Aqui a tabela tem 8 e-mails e o empate com Links aparece. Bom exemplo de por que a conta tem de ser feita para todos os atributos.</Box> },
    ], answer: <span>Sim, mas empatada: Palavra-chave e Links externos têm o mesmo ganho ({A1["Palavra-chave"].gain}) e o mesmo Gini ponderado ({A1["Palavra-chave"].wG}); Domínio é pior. Declare o empate.</span> },
    { label: "e", prompt: "Explique por que o algoritmo de árvores de decisão aplica esse processo recursivamente.", steps: [
      { title: "O que este item pede (em português simples)", body: <p>Por que a mesma conta é repetida dentro de cada ramo.</p> },
      { title: "Resposta", body: <p>Depois da primeira pergunta, cada ramo é um <b>novo conjunto menor</b> que pode continuar misturado (aqui, cada ramo ficou 3 contra 1). O algoritmo trata cada ramo como se fosse a tabela inteira e repete os passos do slide 12: escolher o melhor atributo, dividir, e parar quando o nó fica puro (ou quando uma regra de parada, como profundidade máxima, mandar parar). Cada nó só olha os exemplos que chegaram até ele, por isso o resultado é uma árvore, e não uma lista.</p> },
    ], answer: <span>Porque cada ramo é um subconjunto que ainda pode estar impuro; o mesmo procedimento é aplicado a ele até as folhas ficarem puras ou uma regra de parada agir.</span> },
  ],
};

// ======================= Q2 =======================
const Q2 = {
  num: 2, title: "Entropia e Gini de um nó (7 × 3 e 5 × 5)",
  statement: <span>Considere um nó de decisão contendo 10 exemplos: classe A = 7, classe B = 3. Calcule (a) a entropia, (b) o Gini; (c) refaça para um nó balanceado A = 5, B = 5; (d) compare; (e) explique por que o Gini é computacionalmente mais eficiente que a entropia.</span>,
  parts: [
    { label: "0", pre: true, prompt: "Como ler esta tabela (ela é diferente da Questão 1)", steps: [
      { title: "Esta tabela já vem contada", body: <div><ProfTable head={["Classe", "Quantidade"]} rows={[["A", 7], ["B", 3]]} alvo={-1} numbered={false} />
        <p>Aqui <b>cada linha não é um exemplo</b>: cada linha é uma classe, e a segunda coluna já diz quantos exemplos dessa classe estão no nó. Você não precisa contar nada; é a tabela de contagem pronta.</p>
        <p>n = 7 + 3 = 10. Proporções: p_A = 7/10 e p_B = 3/10.</p>
        <Box kind="warn" label="Leitura errada comum">Achar que são "2 exemplos". São 10 exemplos, de 2 classes.</Box></div> },
    ], answer: <span>Nó com 10 exemplos: p_A = 0,7 e p_B = 0,3 (segunda tabela: 0,5 e 0,5).</span> },
    { label: "a", prompt: "A entropia do nó (7 A, 3 B).", steps: [
      { title: "De onde vem cada valor", body: <Fonte formulas={["H = −p_A·log₂(p_A) − p_B·log₂(p_B)"]} rows={[["p_A ; p_B", "7/10 ; 3/10", "tab", "Quantidade ÷ 10"]]} /> },
      { title: "A conta", body: <div><Eq>{D.q2.a.Hexpr}</Eq><Reveal>Entropia = <b>{D.q2.a.H}</b></Reveal><Box kind="compl" label="log₂ na calculadora">log₂(x) = log(x) ÷ log(2). Ex.: log₂(0,7) = −0,1549 ÷ 0,3010 = −0,5146.</Box></div> },
    ], answer: <span>H = {D.q2.a.H}</span> },
    { label: "b", prompt: "O coeficiente de Gini (7 A, 3 B).", steps: [
      { title: "A conta", body: <div><Eq>{D.q2.a.Gexpr}</Eq><Reveal>Gini = <b>{D.q2.a.G}</b></Reveal></div> },
    ], answer: <span>Gini = {D.q2.a.G}</span> },
    { label: "c", prompt: "Nó perfeitamente balanceado (5 A, 5 B): entropia e Gini.", steps: [
      { title: "As contas", body: <div><Eq>{D.q2.b.Hexpr}</Eq><Eq>{D.q2.b.Gexpr}</Eq><Reveal>Entropia = <b>{D.q2.b.H}</b> e Gini = <b>{D.q2.b.G}</b>.</Reveal></div> },
    ], answer: <span>H = {D.q2.b.H}; Gini = {D.q2.b.G}</span> },
    { label: "d", prompt: "Compare os resultados e explique qual situação representa maior impureza.", steps: [
      { title: "Comparação", body: <div><SimpleTable columns={[{ label: "Nó", key: "n" }, { label: "Entropia", key: "h" }, { label: "Gini", key: "g" }]} rows={[{ n: "7 A / 3 B", h: D.q2.a.H, g: D.q2.a.G }, { n: "5 A / 5 B", h: D.q2.b.H, g: D.q2.b.G }]} />
        <p>O nó 5/5 tem as duas medidas maiores: ele está no <b>máximo</b> de impureza para duas classes (entropia 1, Gini 0,5). Se você sortear um exemplo dele, é cara ou coroa. No 7/3 já existe uma classe majoritária, então ele é menos impuro.</p></div> },
    ], answer: <span>O nó 5/5 é o mais impuro (H = {D.q2.b.H} e Gini = {D.q2.b.G}, os máximos para duas classes), contra {D.q2.a.H} e {D.q2.a.G} do 7/3.</span> },
    { label: "e", prompt: "Por que o Gini é computacionalmente mais eficiente que a entropia?", steps: [
      { title: "Resposta", body: <p>O Gini só usa <b>quadrados e somas</b> (1 − Σp²). A entropia exige um <b>logaritmo</b> para cada classe, que é uma operação bem mais cara. Como a árvore calcula a impureza para cada atributo, cada valor e cada ponto de corte, em todos os nós, essa diferença se multiplica. Na prática as duas costumam gerar árvores muito parecidas (slide 41).</p> },
    ], answer: <span>Gini não usa logaritmo, só multiplicação e soma; a entropia precisa de log₂ em cada termo.</span> },
  ],
};

// ======================= Q3 =======================
const T3 = { t: "Renda > 5000?", kids: [{ e: "Sim", n: { t: "Aprovar", cls: "Aprovar" } }, { e: "Não", n: { t: "Histórico bom?", kids: [{ e: "Sim", n: { t: "Aprovar", cls: "Aprovar" } }, { e: "Não", n: { t: "Negar", cls: "Negar" } }] } }] };
const ASCII3 = "Renda > 5000?\n├── Sim → Aprovar\n└── Não\n    └── Histórico de crédito bom?\n        ├── Sim → Aprovar\n        └── Não → Negar";
function comoLerArvore(ascii, tree, extra) {
  return [
    { title: "A árvore como o professor desenha", body: <div><AsciiTree text={ascii} />
      <ul className="list-disc ml-5">
        <li>A primeira linha (sem traço) é a <b>raiz</b>: a primeira pergunta, feita para todo exemplo.</li>
        <li><b>├──</b> e <b>└──</b> são os <b>ramos</b>: cada um começa com a resposta da pergunta (Sim / Não). O <b>→</b> quer dizer "e então a resposta é" (uma <b>folha</b>).</li>
        <li>Uma linha mais para a direita (recuada) está <b>dentro</b> do ramo de cima: é a próxima pergunta, feita só para quem chegou ali.</li>
      </ul></div> },
    { title: "A mesma árvore desenhada", body: <div><TreeDiagram tree={tree} />{extra}</div> },
  ];
}
const Q3 = {
  num: 3, title: "Árvore de aprovação de crédito",
  statement: <span>Considere a árvore de decisão treinada para prever aprovação de crédito e classifique os clientes A (Renda 6000, Histórico Ruim), B (4000, Bom), C (2000, Ruim) e D (8000, Bom). Depois: (a) qual atributo tem maior influência; (b) por que atributos perto da raiz tendem a ser mais importantes; (c) duas vantagens das árvores em relação a redes neurais.</span>,
  parts: [
    { label: "0", pre: true, prompt: "Como ler esta árvore e esta tabela", steps: comoLerArvore(ASCII3, T3, <div>
      <ProfTable head={["Cliente", "Renda", "Histórico"]} rows={D.q3.map((r) => [r.c, r.renda, r.hist])} alvo={-1} numbered={false} />
      <Box kind="warn" label="Esta tabela não tem a coluna do alvo">Ela traz só os atributos dos clientes. A resposta (Aprovar / Negar) é o que você vai produzir passando cada cliente pela árvore. "Histórico" na tabela corresponde à pergunta "Histórico de crédito bom?".</Box></div>),
      answer: <span>Raiz: Renda &gt; 5000. Só quem responde Não chega à pergunta do histórico.</span> },
    { label: "classificar", prompt: "Classifique os quatro clientes.", steps: [
      { title: "O que este item pede (em português simples)", body: <p>Para cada cliente, comece na raiz, responda a pergunta com os dados dele e siga o ramo até uma folha.</p> },
      ...D.q3.map((r) => ({ title: "Cliente " + r.c, body: <div><Eq>{r.path}</Eq><Reveal>Cliente {r.c}: <b>{r.res}</b></Reveal></div> })),
    ], answer: <span>{D.q3.map((r) => r.c + " = " + r.res).join("; ")}.</span> },
    { label: "a", prompt: "Qual atributo tem maior influência no modelo?", steps: [
      { title: "Raciocínio", body: <div><p>Renda é a <b>raiz</b>: é perguntada para os 4 clientes e, sozinha, decide A e D. Histórico só é perguntado para quem tem renda ≤ 5000 (B e C).</p>
        <SimpleTable columns={[{ label: "Cliente", key: "c" }, { label: "Perguntas usadas", key: "p" }]} rows={D.q3.map((r) => ({ c: r.c, p: r.renda > 5000 ? "Renda" : "Renda e Histórico" }))} />
        <Box kind="compl" label="Sem a tabela de treino">A importância numérica (redução de impureza ponderada) precisaria dos dados de treino, que a questão não dá. A resposta vem da posição na árvore e de quantos exemplos passam por cada nó.</Box></div> },
    ], answer: <span>Renda: está na raiz, é usada por todos os clientes e decide sozinha metade deles.</span> },
    { label: "b", prompt: "Por que atributos próximos da raiz tendem a ser mais importantes?", steps: [
      { title: "Resposta", body: <p>Porque <b>todo exemplo passa pela raiz</b>, e cada nível abaixo recebe só uma parte dos exemplos. Além disso, o algoritmo coloca na raiz o atributo que <b>mais reduz a impureza</b> do conjunto inteiro (slide 16: atributos perto da raiz impactam mais exemplos; atributos que deixam os grupos mais puros têm mais relevância).</p> },
    ], answer: <span>A raiz afeta 100% dos exemplos e foi escolhida por gerar a maior redução de impureza; nós mais fundos afetam só subconjuntos.</span> },
    { label: "c", prompt: "Duas vantagens das árvores de decisão em comparação com redes neurais.", steps: [
      { title: "Resposta", body: <ul className="list-disc ml-5"><li><b>Interpretáveis</b>: dá para ler a decisão como regras "se… então…" e explicar a um não técnico (slide 44).</li><li><b>Pouca preparação dos dados</b>: não precisam de normalização (slide 5) e aceitam atributos categóricos.</li><li>(outras válidas: treino rápido, funcionam com poucos dados, servem para classificação e regressão.)</li></ul> },
    ], answer: <span>Interpretabilidade (regras legíveis) e não exigir normalização; também treino rápido.</span> },
  ],
};

// ======================= Q4 =======================
const Q4 = {
  num: 4, title: "Três árvores com max_depth diferente",
  statement: <span>Um cientista de dados treinou três árvores: A (max_depth = 2; treino 72%, teste 70%), B (5; 91%, 84%), C (15; 100%, 68%). (a) Qual apresenta overfitting? (b) Por que árvores profundas são mais propensas a overfitting? (c) Três técnicas para reduzir overfitting. (d) O papel de min_samples_split e min_samples_leaf.</span>,
  parts: [
    { label: "0", pre: true, prompt: "Como ler esta tabela", steps: [
      { title: "Cada linha é um modelo", body: <div><ProfTable head={["Modelo", "max_depth", "Acurácia Treino", "Acurácia Teste"]} rows={D.q4.map((r) => [r.m, r.d, r.tr + "%", r.te + "%"])} alvo={-1} numbered={false} />
        <p>Aqui as linhas <b>não são exemplos</b>: cada linha é uma árvore inteira já treinada. max_depth é o limite de perguntas em sequência. As duas últimas colunas são a nota da árvore nos dados que ela viu (treino) e nos dados novos (teste).</p>
        <p>O que se faz com esta tabela é comparar treino com teste <b>na mesma linha</b>: a diferença (gap) mostra o quanto a árvore decorou.</p></div> },
    ], answer: <span>Compare treino e teste de cada modelo (gap = treino − teste).</span> },
    { label: "a", prompt: "Qual modelo apresenta overfitting?", steps: [
      { title: "Gap de cada modelo", body: <div><SimpleTable columns={[{ label: "Modelo", key: "m" }, { label: "Conta", key: "c" }, { label: "Gap", key: "g" }]} rows={D.q4.map((r) => ({ m: r.m, c: r.tr + " − " + r.te, g: r.gap + " pontos" }))} />
        <Reveal><b>C</b>: acerta 100% no treino e só 68% no teste (gap de 32 pontos, o pior teste dos três). Decorou o treino. A tem gap pequeno mas notas baixas nos dois (tende a underfitting); B é o melhor equilíbrio (maior teste, 84%).</Reveal></div> },
    ], answer: <span>Modelo C (gap de 32 pontos: 100% no treino, 68% no teste).</span> },
    { label: "b", prompt: "Por que árvores profundas são mais propensas a overfitting?", steps: [
      { title: "Resposta", body: <p>Cada nível novo é mais um corte nos dados. Com profundidade grande, a árvore consegue criar uma folha para grupos minúsculos (no limite, um exemplo por folha) e passa a seguir o <b>ruído</b> do treino. Resultado: acerta o treino perfeitamente e erra dados novos. Em termos de viés e variância: árvore funda = baixo viés e <b>alta variância</b>.</p> },
    ], answer: <span>Mais profundidade = mais cortes = folhas cada vez menores que decoram o treino (alta variância).</span> },
    { label: "c", prompt: "Três técnicas para reduzir overfitting em árvores.", steps: [
      { title: "Resposta", body: <ul className="list-disc ml-5"><li>Limitar a profundidade (<b>max_depth</b>).</li><li>Exigir um mínimo de exemplos para dividir (<b>min_samples_split</b>) ou por folha (<b>min_samples_leaf</b>).</li><li><b>Poda</b> (podar ramos que pouco reduzem o erro; ccp_alpha no sklearn, complemento).</li><li>Usar <b>Random Forest</b> (média de muitas árvores) ou escolher a profundidade por validação cruzada.</li></ul> },
    ], answer: <span>max_depth, min_samples_split / min_samples_leaf e poda (ou Random Forest).</span> },
    { label: "d", prompt: "O papel de min_samples_split e min_samples_leaf.", steps: [
      { title: "Resposta", body: <div><p><b>min_samples_split</b>: o número mínimo de exemplos que um nó precisa ter para <b>poder ser dividido</b>. Se tiver menos, vira folha.</p><p><b>min_samples_leaf</b>: o número mínimo de exemplos que <b>cada folha</b> precisa ter. Divisões que deixariam uma folha com menos são proibidas.</p><p>Os dois impedem folhas minúsculas, que decoram exemplos isolados, e assim reduzem o overfitting.</p><Box kind="compl" label="Valores padrão do sklearn">min_samples_split = 2 e min_samples_leaf = 1 (sem restrição prática).</Box></div> },
    ], answer: <span>São regras de parada: tamanho mínimo para dividir um nó e tamanho mínimo de cada folha.</span> },
  ],
};

// ======================= Q5 =======================
const Q5 = {
  num: 5, title: "Árvore de regressão: salário × experiência",
  statement: <span>Uma árvore de regressão deseja prever o salário (mil reais) a partir dos anos de experiência: (1, 30), (2, 35), (3, 40), (6, 70), (7, 75), (8, 80). O algoritmo considera dividir em Experiência ≤ 3 e Experiência &gt; 3. Calcule (a) a média do salário em cada grupo e (b) o erro quadrático total após a divisão; (c) explique por que árvores de regressão usam erro quadrático médio; (d) o que acontece se cada folha tiver um exemplo só.</span>,
  parts: [
    { label: "0", pre: true, prompt: "Como ler esta tabela", steps: [
      { title: "O alvo agora é um número", body: <div><ProfTable head={["Experiência", "Salário"]} rows={[[1, 30], [2, 35], [3, 40], [6, 70], [7, 75], [8, 80]]} />
        <p>Cada linha é um funcionário. O alvo (Salário) é um <b>número</b>, não uma classe: por isso não existe "proporção de classes" e o Gini não serve. Mede-se a impureza pela distância de cada salário até a média do grupo.</p>
        <p>A divisão "Experiência ≤ 3" separa as linhas 1 a 3 (grupo da esquerda) das linhas 4 a 6 (grupo da direita).</p></div> },
    ], answer: <span>Esquerda: 30, 35, 40. Direita: 70, 75, 80.</span> },
    { label: "a", prompt: "A média do salário em cada grupo.", steps: [
      { title: "As contas", body: <div><Eq>{"Experiência ≤ 3:  (30 + 35 + 40) / 3 = 105 / 3 = " + D.q5.mL}</Eq><Eq>{"Experiência > 3:  (70 + 75 + 80) / 3 = 225 / 3 = " + D.q5.mR}</Eq><Reveal>Médias: <b>{D.q5.mL}</b> e <b>{D.q5.mR}</b> mil reais. Cada média é a previsão da folha.</Reveal></div> },
    ], answer: <span>{D.q5.mL} mil (≤ 3 anos) e {D.q5.mR} mil (&gt; 3 anos).</span> },
    { label: "b", prompt: "O erro quadrático total após a divisão.", steps: [
      { title: "De onde vem cada valor", body: <Fonte formulas={["SSE = Σ (y − média do grupo)²"]} rows={[["y", "salários", "tab", "Coluna Salário"], ["médias", D.q5.mL + " e " + D.q5.mR, "ant", "Item (a)"]]} /> },
      { title: "As contas", body: <div><Eq>{"Grupo ≤ 3:  (30 − 35)² + (35 − 35)² + (40 − 35)² = 25 + 0 + 25 = " + D.q5.sseL}</Eq><Eq>{"Grupo > 3:  (70 − 75)² + (75 − 75)² + (80 − 75)² = 25 + 0 + 25 = " + D.q5.sseR}</Eq><Eq>{"Total = " + D.q5.sseL + " + " + D.q5.sseR + " = " + D.q5.sse}</Eq><Reveal>Erro quadrático total = <b>{D.q5.sse}</b> (MSE = {D.q5.sse}/6 ≈ {D.q5.mse}).</Reveal></div> },
      { title: "Para comparar: o erro sem dividir", body: <Box kind="compl" label="Antes da divisão">Sem pergunta nenhuma, a previsão seria a média geral {D.q5.mT}, com erro quadrático (−25)² + (−20)² + (−15)² + 15² + 20² + 25² = <b>{D.q5.sseT}</b>. A divisão derrubou o erro de {D.q5.sseT} para {D.q5.sse}: por isso é uma boa pergunta.</Box> },
    ], answer: <span>SSE total = {D.q5.sseL} + {D.q5.sseR} = {D.q5.sse} (antes da divisão: {D.q5.sseT}).</span> },
    { label: "c", prompt: "Por que árvores de regressão utilizam erro quadrático médio como critério de divisão?", steps: [
      { title: "Resposta", body: <p>Porque o alvo é contínuo e a previsão de cada folha é a <b>média</b> do grupo. O erro quadrático mede o quanto os valores se espalham em torno dessa média (é a variância do grupo): grupo com MSE baixo = valores parecidos = nó "puro". O algoritmo testa os cortes e escolhe o que mais reduz o MSE ponderado, que é o papel do Gini na classificação. Além disso, a média é exatamente o valor que minimiza o erro quadrático do grupo.</p> },
    ], answer: <span>O MSE é a "impureza" da regressão: mede a dispersão em torno da média da folha; a melhor divisão é a que mais o reduz.</span> },
    { label: "d", prompt: "O que acontece se a árvore crescer até cada folha ter um único exemplo?", steps: [
      { title: "Resposta", body: <p>Cada folha prevê exatamente o salário do seu único exemplo: o erro de treino vira <b>0</b>. Mas a árvore decorou os 6 pontos (inclusive o ruído) e não aprendeu a tendência; para uma experiência nova (ex.: 4,5 anos) a previsão fica presa ao vizinho do corte. É <b>overfitting</b> (alta variância).</p> },
    ], answer: <span>Erro de treino zero com overfitting: a árvore memoriza os exemplos e generaliza mal.</span> },
  ],
};

// ======================= Q6 a Q8 (conceituais) =======================
const Q6 = {
  num: 6, title: "Normalização, não linearidade, variância e Random Forest",
  statement: <span>Responda e justifique: (a) árvores precisam de normalização? (b) lidam com dados não lineares? (c) árvore muito profunda tende a alta variância ou alto viés? (d) por que Random Forest costuma ser melhor que uma única árvore?</span>,
  parts: [
    { label: "a", prompt: "Árvores precisam que os atributos sejam normalizados ou padronizados?", steps: [{ title: "Resposta", body: <p><b>Não.</b> Cada nó compara um atributo sozinho com um limiar (ex.: Renda &gt; 5000). Mudar a escala (reais para milhares) só muda o número do limiar, não a divisão escolhida. Não há distância entre atributos, ao contrário do KNN (slide 5: não requer normalização).</p> }], answer: <span>Não; cada corte olha um atributo por vez, então a escala não altera as divisões.</span> },
    { label: "b", prompt: "Árvores conseguem lidar naturalmente com dados não lineares?", steps: [{ title: "Resposta", body: <p><b>Sim.</b> Combinando vários cortes, a árvore monta regiões em degraus que aproximam fronteiras curvas ou interações (ex.: "renda alta só importa para jovens"), sem precisar que a relação seja uma reta.</p> }], answer: <span>Sim: a combinação de cortes forma regiões que aproximam relações não lineares.</span> },
    { label: "c", prompt: "Uma árvore muito profunda tende a ter alta variância ou alto viés?", steps: [{ title: "Resposta", body: <p><b>Alta variância</b> (e baixo viés). Ela se ajusta tanto ao treino que pequenas mudanças nos dados geram uma árvore bem diferente. Árvore rasa é o contrário: alto viés.</p> }], answer: <span>Alta variância.</span> },
    { label: "d", prompt: "Por que Random Forest costuma ter melhor desempenho que uma única árvore?", steps: [{ title: "Resposta", body: <p>A Random Forest treina muitas árvores, cada uma num <b>bootstrap</b> dos dados e sorteando atributos em cada divisão, e faz a votação (ou média). Os erros das árvores, que são diferentes entre si, se cancelam em parte: a média <b>reduz a variância</b> sem aumentar muito o viés (Aula 14).</p> }], answer: <span>Porque a média de muitas árvores diversas reduz a variância de uma árvore isolada.</span> },
  ],
};
const Q7 = {
  num: 7, title: "Árvore sem restrições com 1 milhão de exemplos",
  statement: <span>Uma árvore é treinada sem restrições com 1 milhão de exemplos. (a) Profundidade máxima aproximada? (b) Por que isso acontece? (c) Por que isso é risco de overfitting extremo?</span>,
  parts: [
    { label: "a", prompt: "Qual é a profundidade aproximada máxima que essa árvore poderia atingir?", steps: [
      { title: "Dois limites", body: <div><p>Sem restrições, a árvore divide até cada folha ficar pura (no limite, um exemplo por folha).</p>
        <Eq>{"Se cada corte divide o grupo ao meio:  2^profundidade ≥ 1.000.000  →  profundidade ≥ log₂(1.000.000) ≈ " + D.q7.log + "  →  cerca de 20 níveis  (2^20 = " + D.q7.pot.toLocaleString("pt-BR") + ")"}</Eq>
        <Eq>{"Pior caso (cada corte separa um exemplo só):  profundidade = n − 1 = 999.999"}</Eq>
        <Box kind="compl" label="Qual número dar">A questão pede uma aproximação: o esperado é a ordem de grandeza da árvore equilibrada, <b>≈ 20 níveis</b>. O pior caso teórico é 999.999 (uma árvore "em escada"). A conta com log₂ é complemento; o slide só diz que a árvore cresce até as folhas ficarem puras.</Box></div> },
    ], answer: <span>Cerca de 20 níveis (log₂ de 1 milhão ≈ {D.q7.log}) numa árvore equilibrada; no pior caso, até 999.999.</span> },
    { label: "b", prompt: "Explique por que isso acontece.", steps: [{ title: "Resposta", body: <p>Sem limite de profundidade nem mínimo de exemplos por folha, o algoritmo continua dividindo enquanto algum nó tiver classes misturadas. Com dados reais sempre há exemplos "estranhos", então ele só para quando isola praticamente cada exemplo.</p> }], answer: <span>Porque o critério de parada é só "nó puro", e com muitos dados isso exige isolar quase todo exemplo.</span> },
    { label: "c", prompt: "Por que isso representa um risco de overfitting extremo?", steps: [{ title: "Resposta", body: <p>A árvore tem regras específicas para cada exemplo, inclusive para os ruidosos ou rotulados errado. Acerta 100% no treino e erra dados novos, porque aprendeu o ruído e não o padrão.</p> }], answer: <span>As folhas memorizam exemplos individuais (e o ruído deles): 100% no treino, mau desempenho em dados novos.</span> },
  ],
};
const Q8 = {
  num: 8, title: "Treino 100%, teste 60%",
  statement: <span>Uma árvore apresentou acurácia de treino de 100% e de teste de 60%. (a) O que provavelmente ocorreu? (b) Duas possíveis causas. (c) Duas modificações para melhorar a generalização.</span>,
  parts: [
    { label: "a", prompt: "O que provavelmente ocorreu durante o treinamento?", steps: [{ title: "Resposta", body: <p><b>Overfitting</b>: gap de 100 − 60 = 40 pontos. A árvore decorou o treino ("erro de treino ≠ erro real", Aula 04).</p> }], answer: <span>Overfitting (gap de 40 pontos).</span> },
    { label: "b", prompt: "Cite duas possíveis causas.", steps: [{ title: "Resposta", body: <ul className="list-disc ml-5"><li>Árvore sem limite de profundidade (ou min_samples_leaf = 1).</li><li>Poucos dados de treino, ou dados com ruído / atributos irrelevantes que a árvore usou para separar.</li><li>(também: treino e teste com distribuições diferentes.)</li></ul> }], answer: <span>Profundidade sem limite e poucos dados ou dados ruidosos.</span> },
    { label: "c", prompt: "Proponha duas modificações para melhorar a generalização.", steps: [{ title: "Resposta", body: <ul className="list-disc ml-5"><li>Limitar <b>max_depth</b> ou aumentar <b>min_samples_leaf</b> / <b>min_samples_split</b> (ou podar).</li><li>Trocar a árvore por uma <b>Random Forest</b>, e escolher os hiperparâmetros com <b>validação cruzada</b>.</li></ul> }], answer: <span>Restringir a árvore (max_depth, min_samples_leaf, poda) e usar Random Forest / validação cruzada.</span> },
  ],
};

// ======================= Q9 =======================
const T9 = { t: "x1 ≤ 30 ?", kids: [{ e: "Sim", n: { t: "x2 ≤ 2000 ?", kids: [{ e: "Sim", n: { t: "Classe A", cls: "A" } }, { e: "Não", n: { t: "Classe B", cls: "B" } }] } }, { e: "Não", n: { t: "x2 ≤ 5000 ?", kids: [{ e: "Sim", n: { t: "Classe B", cls: "B" } }, { e: "Não", n: { t: "Classe C", cls: "C" } }] } }] };
const ASCII9 = "x1 ≤ 30 ?\n├── Sim\n│   └── x2 ≤ 2000 ?\n│       ├── Sim → Classe A\n│       └── Não → Classe B\n└── Não\n    └── x2 ≤ 5000 ?\n        ├── Sim → Classe B\n        └── Não → Classe C";
const REG9 = [{ x0: 0, x1: 30, y0: 0, y1: 2000, label: "A", color: "#bfdbfe" }, { x0: 0, x1: 30, y0: 2000, y1: 8000, label: "B", color: "#fde68a" }, { x0: 30, x1: 50, y0: 0, y1: 5000, label: "B", color: "#fde68a" }, { x0: 30, x1: 50, y0: 5000, y1: 8000, label: "C", color: "#fbcfe8" }];
const Q9 = {
  num: 9, title: "Árvore no plano (idade × renda)",
  statement: <span>Uma árvore classifica pontos usando x1 (idade) e x2 (renda). Classifique P1 = (25, 1500), P2 = (28, 4000), P3 = (35, 3000) e P4 = (40, 7000); descreva as regiões do plano de cada classe; explique as fronteiras retangulares, uma limitação delas e um modelo que a supera.</span>,
  parts: [
    { label: "0", pre: true, prompt: "Como ler esta árvore", steps: comoLerArvore(ASCII9, T9, <div><ProfTable head={["Ponto", "x1", "x2"]} rows={D.q9.map((r) => [r.p, r.x1, r.x2])} alvo={-1} numbered={false} /><p>A barra vertical <b>│</b> só liga ramos do mesmo nível. Repare que a <b>mesma classe B aparece em duas folhas</b>: uma região pode ser formada por mais de um retângulo.</p></div>),
      answer: <span>Raiz: x1 ≤ 30; os dois filhos perguntam x2, com limiares diferentes (2000 e 5000).</span> },
    { label: "a", prompt: "Classifique cada ponto utilizando a árvore.", steps: D.q9.map((r) => ({ title: r.p + " = (" + r.x1 + ", " + r.x2 + ")", body: <div><Eq>{r.path}</Eq><Reveal>{r.p}: <b>Classe {r.res}</b></Reveal></div> })), answer: <span>{D.q9.map((r) => r.p + " = " + r.res).join("; ")}.</span> },
    { label: "b", prompt: "Descreva quais regiões do plano (x1, x2) correspondem a cada classe.", steps: [
      { title: "Uma região por folha", body: <div><p>Cada caminho até uma folha junta duas condições, e cada par de condições é um retângulo:</p>
        <ul className="list-disc ml-5"><li><b>A</b>: x1 ≤ 30 e x2 ≤ 2000.</li><li><b>B</b>: (x1 ≤ 30 e x2 &gt; 2000) <b>ou</b> (x1 &gt; 30 e x2 ≤ 5000).</li><li><b>C</b>: x1 &gt; 30 e x2 &gt; 5000.</li></ul>
        <RegionPlot xmax={50} ymax={8000} regions={REG9} points={D.q9.map((r) => ({ x: r.x1, y: r.x2, label: r.p }))} xlab="x1 (idade)" ylab="x2 (renda)" xticks={[0, 10, 20, 30, 40, 50]} yticks={[0, 2000, 5000, 8000]} /></div> },
    ], answer: <span>A: x1 ≤ 30 e x2 ≤ 2000; B: x1 ≤ 30 e x2 &gt; 2000, ou x1 &gt; 30 e x2 ≤ 5000; C: x1 &gt; 30 e x2 &gt; 5000.</span> },
    { label: "c", prompt: "Por que árvores produzem fronteiras retangulares (ou hiper-retangulares)?", steps: [{ title: "Resposta", body: <p>Cada nó testa <b>um atributo de cada vez</b> contra um limiar, o que corta o plano com uma reta <b>paralela a um eixo</b> (vertical em x1 = 30, horizontal em x2 = 2000). Somando cortes desse tipo só se obtêm retângulos; com mais atributos, hiper-retângulos (slide 42).</p> }], answer: <span>Porque cada teste usa um atributo só (x ≤ limiar), gerando cortes paralelos aos eixos.</span> },
    { label: "d", prompt: "Discuta uma limitação desse tipo de fronteira.", steps: [{ title: "Resposta", body: <p>Uma fronteira <b>diagonal ou curva</b> (ex.: "renda maior que 100 × idade") só pode ser aproximada por uma escada de muitos retângulos, o que exige uma árvore funda (mais overfitting) e ainda assim fica serrilhada.</p> }], answer: <span>Fronteiras diagonais ou curvas viram escadas de retângulos, que pedem árvores fundas e generalizam mal.</span> },
    { label: "e", prompt: "Cite um modelo que pode superar essa limitação.", steps: [{ title: "Resposta", body: <p>Redes neurais (MLP), regressão logística (fronteira linear em qualquer direção), SVM ou KNN. Random Forest e boosting suavizam a escada, mas continuam feitos de cortes paralelos aos eixos.</p> }], answer: <span>Uma rede neural (MLP), regressão logística, SVM ou KNN.</span> },
  ],
};

// ======================= Q10 =======================
const A10 = D.q10.attrs;
const H10 = ["Clima", "Temperatura", "Vento", "Vai ao parque"];
const Q10 = {
  num: 10, title: "Vai ao parque: Gini, entropia e ganho de Clima",
  statement: <span>Um conjunto de dados é usado para prever se uma pessoa vai ao parque (Sim/Não) a partir de Clima (Ensolarado, Nublado, Chuvoso), Temperatura (Alta, Média, Baixa) e Vento (Fraco, Forte), com 10 exemplos de treinamento.</span>,
  parts: [
    { label: "0", pre: true, prompt: "Como ler esta tabela (10 linhas, que continuam na página seguinte da lista)", steps: leituraTabela({ head: H10, rows: D.q10.rows, unidade: "um dia observado", alvoNome: "Vai ao parque", classes: CL_SN, attr: "Clima", A: A10.Clima, total: D.q10, attrIdx: 0 }).concat([
      { title: "Atenção ao formato da lista", body: <Box kind="warn" label="Tabela quebrada em duas páginas">Na lista do professor, as 3 primeiras linhas estão numa página e as outras 7 na página seguinte, sem repetir o cabeçalho. São 10 linhas no total: conte as duas partes.</Box> }]),
      answer: <span>10 dias: {D.q10.counts[0]} Sim e {D.q10.counts[1]} Não. Clima: Ensolarado 1 Sim e 3 Não; Nublado 2 Sim; Chuvoso 2 Sim e 2 Não.</span> },
    { label: "a", prompt: "Calcule o Gini e a entropia do conjunto total.", steps: [
      { title: "De onde vem cada valor", body: <Fonte rows={[["n", D.q10.n, "tab", "10 linhas"], ["Sim ; Não", D.q10.counts.join(" ; "), "tab", "Coluna Vai ao parque"]]} /> },
      { title: "As contas", body: <div>{noGini("total", D.q10)}{noEnt("total", D.q10)}<Reveal>Gini = <b>{D.q10.G}</b>; entropia = <b>{D.q10.H}</b> (5 contra 5: máximo).</Reveal></div> },
    ], answer: <span>Gini = {D.q10.G}; entropia = {D.q10.H}.</span> },
    { label: "b", prompt: "Divida pelo atributo Clima e calcule a entropia de cada subconjunto.", steps: [
      { title: "Contagem por valor de Clima", body: <CountTable name="Clima" A={A10.Clima} classes={CL_SN} showG={false} showH={false} /> },
      { title: "Entropia de cada ramo", body: <div>{ramos(A10.Clima, "Clima", "H")}<Reveal>{A10.Clima.groups.map((g) => g.v + " = " + g.H).join("; ")}. Nublado é puro (entropia 0); Chuvoso, 2 contra 2, é o mais misturado (entropia 1).</Reveal></div> },
    ], answer: <span>{A10.Clima.groups.map((g) => g.v + " = " + g.H).join("; ")}.</span> },
    { label: "c", prompt: "Calcule a redução de impureza e o ganho de informação dessa divisão.", steps: [
      { title: "De onde vem cada valor", body: <Fonte formulas={["Ganho = H(total) − Σ (n_ramo/10)·H(ramo)", "ΔGini = Gini(total) − Σ (n_ramo/10)·Gini(ramo)"]} rows={[["H(total) ; Gini(total)", D.q10.H + " ; " + D.q10.G, "ant", "Item (a)"], ["entropias dos ramos", A10.Clima.groups.map((g) => g.H).join(" ; "), "ant", "Item (b)"], ["pesos", A10.Clima.groups.map((g) => g.n + "/10").join(" ; "), "agora", "Tamanho de cada ramo ÷ 10"]]} /> },
      { title: "Entropia ponderada e ganho", body: <div><Eq>{"H(Clima) = " + A10.Clima.wHexpr}</Eq><Eq>{"Ganho = " + D.q10.H + " − " + A10.Clima.wH + " = " + A10.Clima.gain}</Eq></div> },
      { title: "Gini ponderado e redução", body: <div>{ramos(A10.Clima, "Clima", "G")}<Eq>{"Gini(Clima) = " + A10.Clima.wGexpr}</Eq><Eq>{"ΔGini = " + D.q10.G + " − " + A10.Clima.wG + " = " + A10.Clima.red}</Eq><Reveal>Ganho de informação = <b>{A10.Clima.gain}</b>; redução de impureza (Gini) = <b>{A10.Clima.red}</b>.</Reveal></div> },
    ], answer: <span>Ganho = {A10.Clima.gain}; ΔGini = {A10.Clima.red}.</span> },
    { label: "d", prompt: "Explique se Clima seria uma boa escolha para o nó raiz.", steps: [
      { title: "Os outros atributos", body: <div><CountTable name="Temperatura" A={A10.Temperatura} classes={CL_SN} /><CountTable name="Vento" A={A10.Vento} classes={CL_SN} /></div> },
      { title: "Comparação", body: <div>{resumoAtributos(D.q10, ["Clima", "Temperatura", "Vento"])}<Reveal><b>Sim.</b> Clima tem o maior ganho ({A10.Clima.gain}) e o menor Gini ponderado ({A10.Clima.wG}); Temperatura e Vento empatam bem atrás (ganho {A10.Temperatura.gain}). Além disso, Clima já deixa o ramo Nublado puro.</Reveal></div> },
    ], answer: <span>Sim: maior ganho ({A10.Clima.gain}) e maior redução de Gini ({A10.Clima.red}) entre os três atributos.</span> },
    { label: "e", prompt: "Se o nó Clima = Ensolarado ainda não está puro, qual atributo testar em seguida?", steps: [
      { title: "Só as linhas de Ensolarado", body: <div><ProfTable head={H10} rows={D.q10.rows} hiRows={A10.Clima.groups.find((g) => g.v === "Ensolarado").rows} hiCol={0} note="Linhas destacadas: Clima = Ensolarado. A conta agora usa só essas 4 linhas." /><p>Nesse nó: {D.q10.ens.counts[0]} Sim e {D.q10.ens.counts[1]} Não (Gini {D.q10.ens.G}).</p></div> },
      { title: "Testar Temperatura e Vento dentro do ramo", body: <div><CountTable name="Temperatura" A={D.q10.ens.attrs.Temperatura} classes={CL_SN} /><CountTable name="Vento" A={D.q10.ens.attrs.Vento} classes={CL_SN} />
        <Eq>{"Gini(Temperatura) = " + D.q10.ens.attrs.Temperatura.wGexpr}</Eq><Eq>{"Gini(Vento) = " + D.q10.ens.attrs.Vento.wGexpr}</Eq>
        <Reveal><b>Temperatura</b>: deixa os três ramos puros (Gini ponderado {D.q10.ens.attrs.Temperatura.wG}; ganho {D.q10.ens.H} − {D.q10.ens.attrs.Temperatura.wH} = {D.q10.ens.attrs.Temperatura.gain}). Vento deixaria um ramo misturado (Gini {D.q10.ens.attrs.Vento.wG}).</Reveal></div> },
      { title: "Repare", body: <Box kind="compl" label="O ramo Chuvoso">No ramo Chuvoso (2 Sim, 2 Não) acontece o contrário: quem separa perfeitamente é o Vento (Fraco → Sim, Forte → Não; Gini ponderado {D.q10.chu.attrs.Vento.wG}). Cada ramo escolhe o seu melhor atributo.</Box> },
    ], answer: <span>Temperatura: dentro de Ensolarado, Alta e Média dão Não e Baixa dá Sim, todos puros (Gini {D.q10.ens.attrs.Temperatura.wG}).</span> },
  ],
};

// ======================= Q11 =======================
const A11 = D.q11.attrs;
const H11 = ["Tempo", "Umidade", "Vento", "Praticar Esporte"];
const T11 = { t: "Tempo?", sub: "Gini " + D.q11.G + " · 5 exemplos", kids: [
  { e: "Ensolarado", n: { t: "Não", sub: "2 exemplos", cls: "Não" } },
  { e: "Nublado", n: { t: "Sim", sub: "1 exemplo", cls: "Sim" } },
  { e: "Chuvoso", n: { t: "Umidade?", sub: "Gini 0,5 · 2 exemplos", kids: [{ e: "Baixa", n: { t: "Sim", sub: "1 exemplo", cls: "Sim" } }, { e: "Alta", n: { t: "Não", sub: "1 exemplo", cls: "Não" } }] } }] };
const T11SLIDE = { t: "Vento = Fraco?", sub: "gini 0,48 · 5 · [3 Não, 2 Sim]", kids: [
  { e: "Não (Forte)", n: { t: "Não", sub: "gini 0 · 2 exemplos", cls: "Não" } },
  { e: "Sim (Fraco)", n: { t: "Umidade = Baixa?", sub: "gini 0,444 · 3", kids: [
    { e: "Não (Alta)", n: { t: "Tempo = Ensolarado?", sub: "gini 0,5 · 2", kids: [{ e: "Sim", n: { t: "Não", sub: "1", cls: "Não" } }, { e: "Não", n: { t: "Sim", sub: "1", cls: "Sim" } }] } },
    { e: "Sim", n: { t: "Sim", sub: "gini 0 · 1", cls: "Sim" } }] } }] };
const Q11 = {
  num: 11, title: "Fechando o exemplo \"Praticar Esporte\" da aula",
  statement: <span>Na aula, chegamos à tabela abaixo (Tempo, Umidade, Vento → Praticar Esporte) e paramos nos passos 1 a 3. (a) Calcule o Gini do conjunto total; (b) o Gini de dividir por Tempo, por Umidade e por Vento; (c) qual deve ser a raiz, e isso bate com a árvore do slide 14 ("Vento" no topo)? (d) Continue até as folhas ficarem puras; (e) classifique Tempo = Nublado, Umidade = Baixa, Vento = Forte.</span>,
  parts: [
    { label: "0", pre: true, prompt: "Como ler esta tabela", steps: leituraTabela({ head: H11, rows: D.q11.rows, unidade: "um dia", alvoNome: "Praticar Esporte", classes: CL_SN, attr: "Tempo", A: A11.Tempo, total: D.q11, attrIdx: 0 }), answer: <span>5 dias: {D.q11.counts[0]} Sim e {D.q11.counts[1]} Não.</span> },
    { label: "a", prompt: "Calcule o Gini do conjunto total.", steps: [{ title: "A conta", body: <div>{noGini("total", D.q11)}<Reveal>Gini = <b>{D.q11.G}</b> (2 Sim, 3 Não). É o mesmo 0,48 que aparece na raiz da árvore do slide 14.</Reveal></div> }], answer: <span>Gini = {D.q11.G}.</span> },
    { label: "b", prompt: "Gini resultante de dividir por Tempo, por Umidade e por Vento.", steps: [
      { title: "Contagens dos três atributos", body: <div><CountTable name="Tempo" A={A11.Tempo} classes={CL_SN} showH={false} /><CountTable name="Umidade" A={A11.Umidade} classes={CL_SN} showH={false} /><CountTable name="Vento" A={A11.Vento} classes={CL_SN} showH={false} /></div> },
      { title: "Gini dos ramos (os que não são puros)", body: <div>{["Tempo", "Umidade", "Vento"].map((a) => A11[a].groups.filter((g) => g.G !== "0").map((g, i) => <div key={a + i}><p>{a} = <b>{g.v}</b>:</p><Eq>{g.Gexpr}</Eq></div>))}<p className="text-xs text-neutral-500">Os ramos puros (todos Sim ou todos Não) têm Gini 0.</p></div> },
      { title: "Ponderados", body: <div>{["Tempo", "Umidade", "Vento"].map((a) => <Eq key={a}>{"Gini(" + a + ") = " + A11[a].wGexpr}</Eq>)}<Reveal>Tempo = <b>{A11.Tempo.wG}</b>; Umidade = <b>{A11.Umidade.wG}</b>; Vento = <b>{A11.Vento.wG}</b>.</Reveal></div> },
    ], answer: <span>Tempo {A11.Tempo.wG}; Umidade {A11.Umidade.wG}; Vento {A11.Vento.wG} (frações {A11.Tempo.wGf}, {A11.Umidade.wGf} e {A11.Vento.wGf}).</span> },
    { label: "c", prompt: "Qual atributo deve ser a raiz? Bate com a árvore do slide 14 (\"Vento\" no topo)?", steps: [
      { title: "Pelo item (b)", body: <div><SimpleTable columns={[{ label: "Atributo", key: "a" }, { label: "Gini ponderado", key: "g" }, { label: "Redução", key: "r" }]} rows={["Tempo", "Umidade", "Vento"].map((a) => ({ a: <b>{a}</b>, g: A11[a].wG, r: A11[a].red }))} /><p>Menor Gini ponderado = maior redução: <b>Tempo</b> ({A11.Tempo.wG}). Ele deixa Ensolarado e Nublado puros.</p></div> },
      { title: "A árvore do slide 14", body: <div><TreeDiagram tree={T11SLIDE} w={190} caption="Redesenho da árvore do slide 14 (gerada pelo sklearn). No slide os testes aparecem como 'Vento ≤ 0,5', 'Umidade ≤ 0,5' e 'Tempo ≤ 1,5', porque o sklearn trabalha com as categorias trocadas por números." />
        <p>No slide a raiz é Vento, com Gini {A11.Vento.wG} ponderado; pelo nosso cálculo Tempo é melhor ({A11.Tempo.wG}). <b>Não bate</b>, e o motivo é o tipo de divisão.</p></div> },
      { title: "Por que o slide pôs Vento no topo", body: <div><p>O sklearn só faz <b>divisões binárias</b> (dois ramos) e trata as categorias como números. Com Tempo codificado em ordem alfabética (Chuvoso = 0, Ensolarado = 1, Nublado = 2), os únicos cortes possíveis são:</p>
        <SimpleTable columns={[{ label: "Corte em Tempo", key: "c" }, { label: "Conta", key: "e" }, { label: "Gini ponderado", key: "g" }]} rows={[{ c: "Tempo ≤ 0,5: {Chuvoso} | {Ensolarado, Nublado}", e: D.q11.sk[0].expr, g: D.q11.sk[0].w }, { c: "Tempo ≤ 1,5: {Chuvoso, Ensolarado} | {Nublado}", e: D.q11.sk[1].expr, g: D.q11.sk[1].w }]} />
        <p>Os dois são piores que Vento ({A11.Vento.wG}), então o sklearn escolhe Vento. A separação boa de Tempo, {"{Ensolarado} | {Nublado, Chuvoso}"} (Gini {D.q11.bin[0].w}), não é alcançável com esses códigos, porque Ensolarado fica "no meio".</p>
        <Box kind="compl" label="Inferência">O slide não diz qual codificação usou; a ordem alfabética é a do LabelEncoder e reproduz exatamente os números da figura (gini 0,48, 0,444 e 0,5; [3, 2], [2, 0], [1, 2]).</Box></div> },
    ], answer: <span>Tempo (Gini ponderado {A11.Tempo.wG}, contra {A11.Vento.wG} de Vento e {A11.Umidade.wG} de Umidade). Não bate com o slide 14, que usa divisões binárias sobre categorias codificadas como números; nesse esquema Vento ganha.</span> },
    { label: "d", prompt: "Continue a construção da árvore até que todas as folhas fiquem puras.", steps: [
      { title: "Depois de Tempo", body: <p>Ensolarado (2 Não) e Nublado (1 Sim) já são folhas. Só <b>Chuvoso</b> continua misturado: linhas 4 (Baixa, Fraco, Sim) e 5 (Alta, Forte, Não), Gini {D.q11.chu.G}.</p> },
      { title: "Escolher o atributo dentro de Chuvoso", body: <div><CountTable name="Umidade" A={D.q11.chu.attrs.Umidade} classes={CL_SN} showH={false} /><CountTable name="Vento" A={D.q11.chu.attrs.Vento} classes={CL_SN} showH={false} /><Reveal><b>Empate</b>: Umidade e Vento deixam os dois ramos puros (Gini ponderado {D.q11.chu.attrs.Umidade.wG}). Escolhi Umidade; Vento daria uma árvore igualmente correta. Diga isso na prova.</Reveal></div> },
      { title: "A árvore final", body: <div><TreeDiagram tree={T11} w={150} /><p>6 nós (2 de decisão e 4 folhas), profundidade 2.</p></div> },
    ], answer: <span>Tempo na raiz; Ensolarado → Não; Nublado → Sim; Chuvoso → Umidade (Baixa → Sim, Alta → Não), com empate com Vento declarado.</span> },
    { label: "e", prompt: "Classifique o novo dia: Tempo = Nublado, Umidade = Baixa, Vento = Forte.", steps: [
      { title: "Pela árvore do item (d)", body: <div><Eq>{"Tempo = Nublado → folha Sim"}</Eq><Reveal>Pela nossa árvore: <b>Sim</b>, a pessoa pratica esporte.</Reveal></div> },
      { title: "Pela árvore do slide 14", body: <div><Eq>{"Vento = Forte → folha Não"}</Eq><Box kind="compl" label="Duas árvores, duas respostas">As duas árvores acertam os 5 exemplos de treino, mas discordam neste dia novo (que não estava na tabela). Com só 5 exemplos, a resposta depende de qual árvore foi construída: é a falta de dados, assunto da Questão 12(c).</Box></div> },
    ], answer: <span>Sim (pela árvore com Tempo na raiz). A árvore do slide 14 diria Não, porque começa por Vento = Forte.</span> },
  ],
};

// ======================= Q12 =======================
const Q12 = {
  num: 12, title: "Tempo é o atributo mais importante?",
  statement: <span>(a) Responda usando a questão anterior (posição na árvore, número de vezes que aparece, pureza gerada). (b) Um atributo pode nunca aparecer perto da raiz e ainda ser relevante? Justifique com um exemplo. (c) Com só 5 exemplos, a importância calculada é confiável? E com 5.000?</span>,
  parts: [
    { label: "a", prompt: "Tempo é o atributo mais importante?", steps: [
      { title: "Os três critérios do slide 16", body: <SimpleTable columns={[{ label: "Critério", key: "c" }, { label: "Tempo", key: "t" }, { label: "Umidade (ou Vento)", key: "u" }]} rows={[
        { c: "Posição", t: "raiz: os 5 exemplos passam por ele", u: "nível 2: só os 2 dias chuvosos" },
        { c: "Vezes que aparece", t: "1", u: "1" },
        { c: "Pureza gerada", t: "Gini " + D.q11.G + " → " + A11.Tempo.wG + "; deixa 2 de 3 ramos puros", u: "Gini 0,5 → 0, mas só num ramo com 2 exemplos" }]} /> },
      { title: "Em número", body: <div><Box kind="compl" label="Importância como no sklearn">Importância = soma, em cada nó onde o atributo é usado, de (exemplos no nó ÷ total) × (redução de Gini no nó).</Box>
        <Eq>{"Tempo:   (5/5)·(" + D.q11.G + " − " + A11.Tempo.wG + ") = " + D.q11.imp.t}</Eq><Eq>{"Umidade: (2/5)·(0,5 − 0) = " + D.q11.imp.u}</Eq>
        <Eq>{"Normalizando pela soma " + D.q11.imp.tot + ":  Tempo = " + D.q11.imp.tn + "  e  Umidade = " + D.q11.imp.un}</Eq>
        <Reveal><b>Sim</b>, na árvore da Questão 11: está na raiz, atende todos os exemplos e gera a maior redução de impureza ({D.q11.imp.t} de {D.q11.imp.tot}, cerca de 58%).</Reveal></div> },
    ], answer: <span>Sim (na árvore com Tempo na raiz): posição mais alta e maior redução de impureza; importância ≈ {D.q11.imp.tn} contra {D.q11.imp.un} de Umidade.</span> },
    { label: "b", prompt: "Um atributo pode nunca aparecer perto da raiz e ainda ser relevante?", steps: [{ title: "Resposta", body: <p><b>Sim.</b> Um atributo pode aparecer várias vezes em níveis baixos e somar muita redução de impureza no total (slide 16: atributos que aparecem várias vezes influenciam várias decisões). Exemplo nesta própria lista: na Questão 11, Umidade nunca está na raiz, mas é ela que resolve o ramo Chuvoso; sem ela a árvore erraria um dos dias chuvosos. Outro caso: um atributo correlacionado com o da raiz fica "escondido" embaixo dele, mas seria quase tão bom quanto.</p> }], answer: <span>Sim: pode aparecer várias vezes em nós profundos ou resolver um ramo importante (como Umidade no ramo Chuvoso).</span> },
    { label: "c", prompt: "Com 5 exemplos a importância é confiável? E com 5.000?", steps: [{ title: "Resposta", body: <p><b>Não é confiável</b> com 5 exemplos: um único dia diferente muda a raiz (a Questão 11 já mostrou que outra árvore, com Vento no topo, também acerta os 5 dias e dá outra resposta para um dia novo), e empates são comuns. Com <b>5.000</b> exemplos as contagens ficam estáveis: mudar alguns dias quase não altera o Gini de cada divisão, então a importância passa a refletir um padrão real e não o acaso da amostra.</p> }], answer: <span>Com 5 exemplos não (qualquer mudança troca a árvore); com 5.000 a estimativa fica muito mais estável.</span> },
  ],
};

// ======================= Q13 =======================
const T13 = { t: "petal length ≤ 2,45", sub: "Gini 0,667 · 150", kids: [
  { e: "Sim", n: { t: "setosa", sub: "Gini 0 · 50", cls: "setosa" } },
  { e: "Não", n: { t: "petal width ≤ 1,75", sub: "Gini 0,5 · 100", kids: [{ e: "Sim", n: { t: "versicolor", sub: "Gini 0,168 · 54", cls: "versicolor" } }, { e: "Não", n: { t: "virginica", sub: "Gini 0,043 · 46", cls: "virginica" } }] } }] };
const Q13 = {
  num: 13, title: "Iris: profundidade 2 × profundidade 5",
  statement: <span>Relembrando o Iris: com profundidade 2, a árvore erra alguns exemplos de versicolor/virginica; com profundidade 5, o treino fica perfeito. A tabela traz Gini, amostras e classe majoritária de cada nó. (a) Calcule o Gini médio ponderado da árvore de profundidade 2 (as duas folhas finais + a folha pura de setosa) e compare com o da raiz; (b) por que 100% no treino não é necessariamente bom? (c) qual árvore tem mais viés e qual tem mais variância? (d) entre max_depth = 2 e 5, sem ver o teste, qual escolher?</span>,
  parts: [
    { label: "0", pre: true, prompt: "Como ler esta tabela", steps: [
      { title: "Cada linha é um nó da árvore", body: <div><ProfTable head={["Nó", "Gini", "Amostras", "Classe majoritária"]} rows={[["Raiz (petal length ≤ 2.45)", "0.667", 150, "setosa"], ["Folha esquerda", "0.0", 50, "setosa"], ["Nó direito (petal width ≤ 1.75)", "0.5", 100, "versicolor"], ["Folha esquerda (profund. 2)", "0.168", 54, "versicolor"], ["Folha direita (profund. 2)", "0.043", 46, "virginica"]]} alvo={-1} numbered={false} />
        <ul className="list-disc ml-5"><li>As linhas <b>não são exemplos</b>: são os <b>nós</b> da árvore dos slides 8 e 9, de cima para baixo.</li><li><b>Amostras</b> = quantas flores chegam àquele nó. <b>Gini</b> já vem calculado. <b>Classe majoritária</b> = a resposta que o nó daria se parasse ali.</li><li>Os ponto decimais (0.667) são o formato do sklearn: 0.667 = 0,667.</li></ul></div> },
      { title: "A tabela vira esta árvore", body: <div><TreeDiagram tree={T13} w={180} /><p>As <b>folhas</b> (onde a árvore para) são as três linhas com "Folha": 50 + 54 + 46 = 150 flores. A raiz e o nó direito são nós de decisão e <b>não entram</b> na média das folhas.</p>
        <Box kind="warn" label="Leitura errada comum">Somar as 5 linhas na média. A pergunta pede só as folhas finais (50, 54 e 46 amostras), que juntas somam as 150 flores.</Box></div> },
    ], answer: <span>Folhas: setosa (Gini 0, 50), versicolor (0,168, 54), virginica (0,043, 46).</span> },
    { label: "a", prompt: "Gini médio ponderado da árvore de profundidade 2, comparado com a raiz.", steps: [
      { title: "De onde vem cada valor", body: <Fonte formulas={["Gini médio = Σ (amostras da folha / 150) · Gini da folha"]} rows={[["Gini das folhas", "0 ; 0,168 ; 0,043", "tab", "Coluna Gini das três folhas"], ["amostras das folhas", "50 ; 54 ; 46", "tab", "Coluna Amostras"], ["total", "150", "tab", "Amostras da raiz"]]} /> },
      { title: "A conta", body: <div><Eq>{D.q13.expr}</Eq><Eq>{"(ou: (50·0 + 54·0,168 + 46·0,043) / 150 = " + D.q13.num + " / 150 = " + D.q13.w + ")"}</Eq><Reveal>Gini médio ponderado = <b>{D.q13.w}</b>, contra <b>0,667</b> da raiz: a árvore de profundidade 2 reduziu a impureza em {D.q13.red} (cerca de {D.q13.rel}%).</Reveal></div> },
      { title: "Conferindo a tabela", body: <Box kind="compl" label="De onde saem os Gini da tabela">Com as contagens dos slides ([50, 50, 50], [0, 49, 5] e [0, 1, 45]): 1 − 3·(1/3)² = {D.q13.g667}; 1 − (49² + 5²)/54² = {D.q13.g168}; 1 − (1² + 45²)/46² = {D.q13.g043}. Com os valores exatos o Gini médio dá {D.q13.wex}; a diferença para {D.q13.w} é só arredondamento da tabela.</Box> },
    ], answer: <span>Gini médio = {D.q13.w} (contra 0,667 da raiz; redução de {D.q13.red}).</span> },
    { label: "b", prompt: "Por que a profundidade 5 chega a 100% no treino, mas isso não é necessariamente bom?", steps: [{ title: "Resposta", body: <p>Com 5 níveis a árvore pode isolar as poucas flores que ficavam misturadas (as 5 virginica no meio das versicolor e a 1 versicolor no meio das virginica), criando folhas para casos quase individuais. Isso zera o erro <b>de treino</b>, mas esses cortes seguem o ruído das bordas entre as classes: em flores novas, a fronteira fragmentada (slide 42) tende a errar. "Erro de treino ≠ erro real".</p> }], answer: <span>Porque os cortes extras decoram casos isolados do treino (overfitting); o desempenho em dados novos pode piorar.</span> },
    { label: "c", prompt: "Qual árvore tem mais viés e qual tem mais variância?", steps: [{ title: "Resposta", body: <p><b>Profundidade 2</b>: mais <b>viés</b> (é simples demais para separar perfeitamente versicolor e virginica), menos variância. <b>Profundidade 5</b>: mais <b>variância</b> (muda bastante se algumas flores do treino mudarem), menos viés.</p> }], answer: <span>Profundidade 2 = mais viés; profundidade 5 = mais variância.</span> },
    { label: "d", prompt: "Entre max_depth = 2 e max_depth = 5, sem ver o teste, qual escolher?", steps: [{ title: "Resposta", body: <p>Sem conjunto de teste, a escolha certa é <b>decidir por validação cruzada</b> (k-fold, Aula 04) e ficar com a de maior média e menor desvio. Sem poder validar, <b>max_depth = 2</b>: já reduz o Gini de 0,667 para {D.q13.w}, separa a setosa perfeitamente e é mais estável; os níveis extras só corrigem poucas flores do treino e têm risco de overfitting.</p> }], answer: <span>Validar com k-fold; na falta disso, max_depth = 2 (mais simples e estável, já com Gini {D.q13.w}).</span> },
  ],
};

// ======================= Q14 =======================
const Q14 = {
  num: 14, title: "Como o Gini varia com a proporção",
  statement: <span>Para um nó com duas classes, complete a tabela Gini = 1 − Σp_i² para p(classe 1) = 0,1; 0,3; 0,5; 0,7; 0,9. (b) Em que p o Gini é máximo? (c) O que acontece quando p vai a 0 ou 1? (d) Um nó com Gini = 0,32 é mais ou menos puro que um com Gini = 0,5?</span>,
  parts: [
    { label: "0", pre: true, prompt: "Como ler esta tabela", steps: [{ title: "Cada linha é um nó diferente", body: <div><ProfTable head={["p(classe 1)", "p(classe 0)", "Gini"]} rows={D.q14.map((r) => [r.p, r.q, ""])} alvo={-1} numbered={false} /><p>Cada linha descreve um nó com outra mistura de classes. As duas primeiras colunas já são as proporções (somam 1). A última coluna está vazia: é você quem preenche.</p></div> }], answer: <span>Use p e 1 − p de cada linha em Gini = 1 − (p² + (1 − p)²).</span> },
    { label: "a", prompt: "Complete a tabela.", steps: [
      { title: "As contas", body: <div>{D.q14.map((r, i) => <Eq key={i}>{"p = " + r.p + ":  " + r.expr + " = " + r.G}</Eq>)}</div> },
      { title: "A tabela preenchida", body: <div><Reveal><SimpleTable columns={[{ label: "p(classe 1)", key: "p" }, { label: "p(classe 0)", key: "q" }, { label: "Gini", key: "g" }]} rows={D.q14.map((r) => ({ p: r.p, q: r.q, g: <b>{r.G}</b> }))} /></Reveal>
        <Box kind="compl" label="Atalho para duas classes">1 − p² − (1 − p)² = 2p(1 − p). Ex.: p = 0,3 → 2 · 0,3 · 0,7 = 0,42.</Box></div> },
    ], answer: <span>{D.q14.map((r) => r.G).join("; ")}.</span> },
    { label: "b", prompt: "Em que valor de p o Gini é máximo? Faz sentido?", steps: [{ title: "A curva", body: <div><GiniCurve marks={D.q14.map((r) => ({ p: parseFloat(r.p.replace(",", ".")), g: parseFloat(r.G.replace(",", ".")), label: r.G }))} /><p>Máximo em <b>p = 0,5</b>, com Gini 0,5. Faz sentido: metade de cada classe é a mistura máxima, o nó em que um palpite acerta só metade das vezes.</p></div> }], answer: <span>p = 0,5 (Gini 0,5), o nó mais misturado possível com duas classes.</span> },
    { label: "c", prompt: "O que acontece com o Gini quando p se aproxima de 0 ou de 1?", steps: [{ title: "Resposta", body: <p>O Gini vai para <b>0</b>: p = 1 dá 1 − (1² + 0²) = 0. Quase todos os exemplos são da mesma classe, então o nó é (quase) <b>puro</b>. A curva é simétrica: p = 0,1 e p = 0,9 dão o mesmo Gini (0,18), porque só importa o quanto está misturado, não qual classe domina.</p> }], answer: <span>Tende a 0: o nó fica puro (uma classe só). A curva é simétrica em torno de 0,5.</span> },
    { label: "d", prompt: "Um nó com Gini = 0,32 é mais ou menos puro que um com Gini = 0,5?", steps: [{ title: "Resposta", body: <div><Eq>{"Gini = 0,32 corresponde a p = 0,8 (ou 0,2):  " + D.q14_032.expr}</Eq><p><b>Mais puro.</b> Gini menor = menos mistura. 0,32 é um nó 80% / 20%; 0,5 é o 50% / 50%, o mais impuro possível.</p></div> }], answer: <span>Mais puro (0,32 é uma mistura 80/20; 0,5 é 50/50).</span> },
  ],
};

// ======================= Q15 =======================
const T15 = { t: "x1 ≤ 40 ?", kids: [{ e: "Sim", n: { t: "x2 ≤ 3 ?", kids: [{ e: "Sim", n: { t: "Classe A", cls: "A" } }, { e: "Não", n: { t: "Classe B", cls: "B" } }] } }, { e: "Não", n: { t: "Classe C", cls: "C" } }] };
const ASCII15 = "x1 ≤ 40 ?\n├── Sim → x2 ≤ 3 ?\n│   ├── Sim → Classe A\n│   └── Não → Classe B\n└── Não → Classe C";
const REG15 = [{ x0: 0, x1: 40, y0: 0, y1: 3, label: "A", color: "#bfdbfe" }, { x0: 0, x1: 40, y0: 3, y1: 12, label: "B", color: "#fde68a" }, { x0: 40, x1: 70, y0: 0, y1: 12, label: "C", color: "#fbcfe8" }];
const Q15 = {
  num: 15, title: "Fronteiras com idade e renda (mil reais)",
  statement: <span>Um modelo separa clientes por Idade (x1) e Renda em mil reais (x2) com a árvore abaixo. (a) Desenhe as três regiões retangulares; (b) classifique (x1 = 50, x2 = 2) e (x1 = 30, x2 = 10); (c) uma reta diagonal (ex.: x2 = 0,1·x1) separaria melhor? Isso é um problema para árvores? (d) Que modelos representam fronteiras diagonais ou curvas mais naturalmente?</span>,
  parts: [
    { label: "0", pre: true, prompt: "Como ler esta árvore", steps: comoLerArvore(ASCII15, T15, <p>Aqui a pergunta seguinte aparece na <b>mesma linha</b> do ramo ("Sim → x2 ≤ 3 ?"): o → não leva a uma folha, leva a outra pergunta. Só é folha quando depois do → vem uma classe.</p>), answer: <span>Raiz x1 ≤ 40; o ramo Sim pergunta x2 ≤ 3; o ramo Não é a folha C.</span> },
    { label: "a", prompt: "Desenhe as três regiões retangulares.", steps: [{ title: "As regiões", body: <div><ul className="list-disc ml-5"><li><b>A</b>: x1 ≤ 40 e x2 ≤ 3.</li><li><b>B</b>: x1 ≤ 40 e x2 &gt; 3.</li><li><b>C</b>: x1 &gt; 40 (qualquer renda).</li></ul>
      <RegionPlot xmax={70} ymax={12} regions={REG15} points={D.q15.map((r, i) => ({ x: r.x1, y: r.x2, label: "cliente " + (i + 1) }))} xlab="x1 (idade)" ylab="x2 (renda, mil R$)" xticks={[0, 20, 40, 60]} yticks={[0, 3, 6, 9, 12]} /></div> }], answer: <span>A: x1 ≤ 40 e x2 ≤ 3; B: x1 ≤ 40 e x2 &gt; 3; C: x1 &gt; 40.</span> },
    { label: "b", prompt: "Classifique (x1 = 50, x2 = 2) e (x1 = 30, x2 = 10).", steps: D.q15.map((r, i) => ({ title: "Cliente " + (i + 1), body: <div><Eq>{r.path}</Eq><Reveal>Classe <b>{r.res}</b></Reveal></div> })), answer: <span>(50, 2) → {D.q15[0].res}; (30, 10) → {D.q15[1].res}.</span> },
    { label: "c", prompt: "Uma reta diagonal separaria melhor? Isso é um problema para árvores?", steps: [{ title: "Resposta", body: <p>Se as classes reais estiverem separadas por uma diagonal como x2 = 0,1·x1 (a renda que separa os grupos cresce com a idade), sim: <b>uma única reta</b> faria o trabalho que a árvore só aproxima com uma escada de retângulos. Para a árvore isso é uma limitação: cada corte é paralelo a um eixo, então ela precisa de muitos cortes (árvore funda, risco de overfitting) e a fronteira fica serrilhada (slide 42 e Questão 9-d).</p> }], answer: <span>Sim, se a separação real for diagonal; é uma limitação da árvore, que só faz cortes paralelos aos eixos e precisaria de muitos degraus.</span> },
    { label: "d", prompt: "Que modelos representam fronteiras diagonais ou curvas de forma mais natural?", steps: [{ title: "Resposta", body: <p>Regressão logística e Perceptron (retas em qualquer direção), redes neurais MLP e SVM com kernel (curvas), KNN (fronteiras irregulares). Ensembles de árvores (Random Forest, boosting) suavizam a escada, mas continuam feitos de cortes paralelos aos eixos.</p> }], answer: <span>Regressão logística / Perceptron (retas), MLP e SVM (curvas), KNN.</span> },
  ],
};

const QUESTIONS = [Q1, Q2, Q3, Q4, Q5, Q6, Q7, Q8, Q9, Q10, Q11, Q12, Q13, Q14, Q15];
function App() {
  return <GabaritoPage title="Gabarito animado — Lista 3 · Questões 1 a 15 (Árvores de decisão)" subtitle="Entropia, Gini, ganho e redução de impureza; leitura de árvores; overfitting; árvore de regressão; fronteiras retangulares; Iris; curva do Gini. Cada questão com tabela começa ensinando a ler a tabela." intro={<Intro />} questions={QUESTIONS} />;
}
ReactDOM.createRoot(document.getElementById("root")).render(<App />);
