from lib import *
from fractions import Fraction as F
from math import sqrt

# ---------------- dados (cenário novo: falhas raras em equipamentos, 24 registros, 6 falhas) ----------------
N, FALHAS = 24, 6
HO_UNICO = F(6, 6) * 100
HR_ACERTOS = [5, 4, 6, 3, 5]          # teste de 6 registros em cada execução
HR = [F(a, 6) * 100 for a in HR_ACERTOS]
KF_ACERTOS = [3, 4, 3, 4, 3, 3]       # k = 6 folds, 4 registros por fold
KF = [F(a, 4) * 100 for a in KF_ACERTOS]
LOO_MEDIA = F(19, 24) * 100

def media(v): return sum(v) / len(v)
def var_amostral(v):
    m = media(v); return sum((x - m) ** 2 for x in v) / (len(v) - 1)
def var_pop(v):
    m = media(v); return sum((x - m) ** 2 for x in v) / len(v)
def amp(v): return max(v) - min(v)

mHR, mKF = media(HR), media(KF)
assert amp(HR) == 50 and amp(KF) == 25
assert mHR > 0 and abs(float(mHR) - 76.6667) < 1e-3 and abs(float(mKF) - 83.3333) < 1e-3
sdHR, sdKF = sqrt(var_amostral(HR)), sqrt(var_amostral(KF))
sdHRp, sdKFp = sqrt(var_pop(HR)), sqrt(var_pop(KF))

def tab_desvio(v, m, nome):
    rows = []
    for x in v:
        d = x - m
        rows.append([dec(x, 2), dec(d, 2), dec(d * d, 2)])
    soma = sum((x - m) ** 2 for x in v)
    rows.append(["", "<b>soma</b>", f"<b>{dec(soma, 2)}</b>"])
    return table(["x (acurácia %)", "x − média", "(x − média)²"], rows), soma

body = []
body.append(box("def", "Este treino cobre <b>só validação</b> (Aula 04): hold-out, hold-out repetido, k-fold, estratificação, leave-one-out, vazamento de dados e escolha da estratégia. "
                "Os cenários são <b>novos</b> (não são os da prova nem os dos slides)."))

# ============ EXERCÍCIO 1 (V/F A–E + abertos) ============
tabela_cen = table(["Estratégia", "Resultado (acurácia)"], [
    ["Hold-out único (75/25)", f"{pct(HO_UNICO,0)} (teste com 6 registros)"],
    ["Hold-out repetido (5 execuções, sementes diferentes)", " — ".join(pct(x, 1) for x in HR)],
    ["K-Fold (k = 6, 4 registros por fold)", " — ".join(pct(x, 1) for x in KF)],
    ["Leave-One-Out (24 execuções)", f"média {pct(LOO_MEDIA,1)}; exigiu treinar 24 modelos"],
])
cen = (f"<p>Uma fábrica quer prever <b>falha rara</b> de um equipamento. O dataset tem <b>{N} registros</b>, dos quais apenas <b>{FALHAS} são falhas</b> "
       "(classe positiva). A equipe testou quatro estratégias de validação:</p>" + tabela_cen)

# --- afirmativas ---
# I
stI = [
    ("O que a afirmativa pede", "<p>Comparar a <b>variabilidade</b> do hold-out repetido com a do k-fold e conferir a explicação dada (&ldquo;cada rodada do hold-out testa em poucos registros sorteados&rdquo;).</p>"),
    ("Amplitude do hold-out repetido", f"<p>Amplitude = máximo − mínimo, usando os valores {src('tab','da tabela')}.</p><p>maior = {pct(max(HR),1)}, menor = {pct(min(HR),1)} → amplitude = <b>{dec(amp(HR),1)} p.p.</b></p>"),
    ("Amplitude do k-fold", f"<p>maior = {pct(max(KF),1)}, menor = {pct(min(KF),1)} → amplitude = <b>{dec(amp(KF),1)} p.p.</b></p>"),
    ("Desvio padrão (confirma a amplitude)", f"<p>Média do hold-out repetido = {dec(mHR,2)}%; do k-fold = {dec(mKF,2)}% {src('form')}.</p>"
        f"<p>Desvio amostral (÷ N−1, o da calculadora): hold-out repetido ≈ <b>{dec(sdHR,2)}</b>; k-fold ≈ <b>{dec(sdKF,2)}</b>.</p>"
        f"<p>Desvio populacional (÷ N, o <span class='code'>np.std</span> do slide de código): {dec(sdHRp,2)} e {dec(sdKFp,2)}. Qualquer um dos dois leva à mesma conclusão — <b>declare qual usou</b>. {src('comp')}</p>"),
    ("Confere a explicação?", "<p>Sim: no hold-out repetido cada execução avalia em apenas <b>6 registros</b> sorteados, então um ou dois erros mexem muito (cada registro vale 16,7 p.p.). No k-fold cada registro é testado <b>exatamente uma vez</b> e a nota é a média de 6 folds.</p>"),
]
stII = [
    ("O que a afirmativa pede", "<p>Conferir se as <b>médias</b> do hold-out repetido e do k-fold são iguais.</p>"),
    ("Média do hold-out repetido", f"<p>Soma dos acertos = {' + '.join(map(str,HR_ACERTOS))} = {sum(HR_ACERTOS)} acertos em {5*6} previsões (5 execuções × 6 testes).</p><p>Média = {sum(HR_ACERTOS)}/30 = <b>{dec(mHR,2)}%</b>.</p>"),
    ("Média do k-fold", f"<p>Soma dos acertos = {' + '.join(map(str,KF_ACERTOS))} = {sum(KF_ACERTOS)} acertos em {6*4} previsões (6 folds × 4 registros).</p><p>Média = {sum(KF_ACERTOS)}/24 = <b>{dec(mKF,2)}%</b>.</p>"),
    ("Comparação", f"<p>{dec(mHR,2)}% ≠ {dec(mKF,2)}% (diferença de {dec(mKF-mHR,2)} p.p.). As médias <b>não</b> coincidem; a afirmativa diz que são iguais, logo é falsa.</p>"),
]
stIII = [
    ("O que a afirmativa pede", "<p>Afirma que o LOO tem <b>baixa variância e baixo custo</b>, &ldquo;por isso&rdquo; seria <b>sempre</b> a melhor. Duas palavras-armadilha: <i>por isso</i> e <i>sempre</i>.</p>"),
    ("Custo: quantos modelos cada método treina?", f"<p>LOO com N = {N} treina <b>{N}</b> modelos (k = N). K-fold com k = 6 treina <b>6</b>. Hold-out único treina <b>1</b>. {src('slide','slide 16–18')}</p><p>Logo o custo do LOO é {N}× o do hold-out e 4× o do k-fold: <b>alto</b>.</p>"),
    ("Variância segundo o professor", f"<p>Tabela de comparação do slide: Hold-out = viés médio, variância alta, custo baixo; K-Fold = viés baixo, variância média, custo médio; <b>LOO = viés baixo, variância alta, custo alto</b>. {src('slide','slide 18')}</p>"),
    ("Conclusão", "<p>Duas partes erradas (variância não é baixa; custo não é baixo) e &ldquo;sempre&rdquo; é exagero: o slide só recomenda LOO para <b>datasets muito pequenos</b>. Falsa.</p>"),
]
stIV = [
    ("O que a afirmativa pede", "<p>Avaliar se o 100% do hold-out único é compatível com um modelo pior do que parece, dado que o teste tem só 6 registros.</p>"),
    ("Quanto vale cada registro de teste?", f"<p>Teste = 25% de {N} = <b>6 registros</b>. Cada registro vale 1/6 = {dec(F(100,6),1)} p.p. de acurácia.</p>"),
    ("Quantas falhas (classe rara) caem no teste?", f"<p>Se as {FALHAS} falhas estivessem distribuídas por igual, o teste teria cerca de 25% × {FALHAS} = <b>1,5 falha</b>. Sem estratificação, pode cair 0 ou 1 — e acertar tudo é fácil. {src('comp')}</p>"),
    ("Comparação com as outras estratégias", f"<p>As demais estratégias avaliam em mais dados e dão médias entre {dec(mHR,1)}% e {dec(mKF,1)}% (LOO: {dec(LOO_MEDIA,1)}%). O 100% está <b>acima de todas</b> e vem de uma única divisão sobre 6 registros.</p>"),
    ("Conclusão", "<p>Verdadeira: o 100% é compatível com uma acurácia real bem menor; com evento raro, ainda por cima, a acurácia engana (slide 5: &ldquo;uma única divisão pode ser enganosa&rdquo;).</p>"),
]
opts = {"A": "F-F-V-V", "B": "V-V-F-V", "C": "V-F-F-V", "D": "F-V-V-F", "E": "V-F-V-V"}
vf = vf_block("val_q1", [
    (f"O hold-out repetido apresenta maior variabilidade que o k-fold (amplitude de {dec(amp(HR),0)} p.p. contra {dec(amp(KF),0)} p.p.), pois cada execução testa em poucos registros sorteados.", True, stI),
    (f"O hold-out repetido e o k-fold têm a mesma acurácia média (cerca de {dec(mKF,1)}%).", False, stII),
    ("O leave-one-out treina menos modelos que o k-fold e tem baixa variância, por isso é sempre a melhor estratégia.", False, stIII),
    ("O 100% do hold-out único é compatível com um modelo cuja acurácia real é menor, pois o teste tem só 6 registros e uma única divisão pode ser enganosa.", True, stIV),
], opts, "C", "Assinale a sequência correta (V/F) e justifique cada afirmativa com cálculo.")

# --- itens abertos (mesmo cenário) ---
a_steps = [
    ("O que o item pede", "<p>Identificar qual método varia mais e <b>demonstrar com cálculo</b> (a prova penaliza resposta sem demonstração).</p>"),
    ("Escolher a medida de dispersão", "<p>Use <b>amplitude</b> (máx − mín) e, se tiver calculadora, o <b>desvio padrão</b>. Declare qual desvio usou (amostral ÷ N−1 ou populacional ÷ N). " + src("comp") + "</p>"),
    ("Tabela do desvio — hold-out repetido", f"<p>Média = {dec(mHR,2)}% {src('prev')}.</p>" + tab_desvio(HR, mHR, "HR")[0]),
    ("Desvio — hold-out repetido", f"<p>Soma = {dec(tab_desvio(HR, mHR, 'HR')[1],2)}. Variância amostral = soma ÷ (5−1) = {dec(var_amostral(HR),2)}. Desvio = √{dec(var_amostral(HR),2)} ≈ <b>{dec(sdHR,2)}</b>.</p>"),
    ("Tabela do desvio — k-fold", f"<p>Média = {dec(mKF,2)}%.</p>" + tab_desvio(KF, mKF, "KF")[0]),
    ("Desvio — k-fold", f"<p>Soma = {dec(tab_desvio(KF, mKF, 'KF')[1],2)}. Variância amostral = soma ÷ (6−1) = {dec(var_amostral(KF),2)}. Desvio ≈ <b>{dec(sdKF,2)}</b>.</p>"),
    ("Resposta", f"<p>Maior variabilidade: <b>hold-out repetido</b> (amplitude {dec(amp(HR),0)} contra {dec(amp(KF),0)}; desvio ≈ {dec(sdHR,1)} contra ≈ {dec(sdKF,1)}).</p><p><b>Por quê:</b> cada execução testa em 6 registros sorteados; poucos dados de teste = nota instável (slide 7: &ldquo;alta variabilidade&rdquo;). O k-fold usa todos os registros como teste, uma vez cada, e faz média.</p>"),
]
b_steps = [
    ("O que o item pede", "<p>Avaliar tecnicamente o 100% do hold-out único em relação às outras estratégias.</p>"),
    ("Comparar com a média das demais", f"<p>Hold-out repetido: {dec(mHR,1)}%; k-fold: {dec(mKF,1)}%; LOO: {dec(LOO_MEDIA,1)}% {src('enun')}. O 100% fica de {dec(100-mKF,1)} a {dec(100-mHR,1)} p.p. acima.</p>"),
    ("Por que desconfiar", "<ul class='list-disc pl-5'><li><b>Uma única divisão</b>: depende da sorte do sorteio (slide 3, 7 e 9).</li><li><b>Teste de 6 registros</b>: cada um vale 16,7 p.p.</li><li><b>Evento raro</b>: com 6 falhas em 24, o teste pode ter 0 ou 1 falha; acurácia alta engana (slide 15).</li></ul>"),
    ("Resposta", "<p>O 100% <b>não é confiável</b>: é uma estimativa de alta variância, provavelmente otimista. Para um número confiável, usar hold-out repetido, k-fold ou LOO e reportar média ± desvio; ver também recall da classe rara.</p>"),
]
c_steps = [
    ("O que o item pede", "<p>Recomendar uma estratégia padrão e discutir <b>trade-offs</b> (viés, variância, custo), considerando 24 registros e só 6 falhas.</p>"),
    ("Tabela do professor", table(["Método", "Viés", "Variância", "Custo"], [["Hold-out", "Médio", "Alto", "Baixo"], ["K-Fold", "Baixo", "Médio", "Médio"], ["LOO", "Baixo", "Alto", "Alto"]]) + f"<p>{src('slide','slide 18')}</p>"),
    ("Aplicar ao cenário", f"<p>Poucos dados: hold-out desperdiça treino e oscila. Dados desbalanceados ({FALHAS} de {N}): <b>estratificar</b> (slide 28: &ldquo;desbalanceados → K-Fold estratificado&rdquo;). LOO é &ldquo;ótimo para datasets muito pequenos&rdquo; mas tem variância alta e treina {N} modelos.</p>"),
    ("Limite do k", f"<p>Estratificado precisa de pelo menos 1 falha por fold: com {FALHAS} falhas, <b>k ≤ {FALHAS}</b>. O usual (k = 5 ou 10, slide 14) já não cabe com k = 10; k = 5 deixa 1 ou 2 falhas por fold, k = 6 deixa exatamente 1. {src('comp')}</p>"),
    ("Resposta", "<p>K-Fold <b>estratificado</b> com k = 5 ou 6: viés baixo, variância média, custo de 5–6 treinos (barato com 24 registros). LOO é defensável pelo tamanho, mas com custo e variância maiores; hold-out único, não. Reportar média ± desvio e o recall da classe rara.</p>"),
]
ex1 = (f'<section class="ex"><h2>Exercício 1 — Falha rara em equipamento (V/F A–E + abertos)</h2>{cen}'
       '<h3 class="font-bold mt-4 mb-2">Parte A — afirmativas (1,0 ponto)</h3>' + vf +
       '<h3 class="font-bold mt-6 mb-2">Parte B — itens abertos (1,0 ponto)</h3>'
       + item("a)", 0.25, "Qual método apresenta maior variabilidade? Explique por quê e demonstre com cálculos.", a_steps)
       + item("b)", 0.25, "O hold-out único reportou 100%, acima de todas as outras estratégias. Como você avalia esse resultado? Justifique tecnicamente.", b_steps)
       + item("c)", 0.5, "Considerando o tamanho do dataset e o custo computacional, qual estratégia recomenda como padrão? Discuta os trade-offs.", c_steps)
       + "</section>")
body.append(ex1)

# ============ EXERCÍCIO 2 — qual estratégia usar ============
cenarios = [
    ("Prever cancelamento de clientes; 5.000 registros, só 4% cancelam.", "K-Fold <b>estratificado</b> (ou hold-out estratificado)",
     "Classificação com classes desbalanceadas → estratificação mantém ~4% de cancelamentos em cada fold. 5.000 registros é bastante: k = 5 ou 10 cabe sem problema.", "slide 28, linha 2"),
    ("Diagnosticar uma doença rara com apenas 25 pacientes.", "<b>Leave-One-Out</b> (alternativa: k-fold estratificado com k pequeno)",
     "Slide 28: dataset muito pequeno → LOO; slide 17: ótima aplicação. Custo de 25 treinos é aceitável; a variância alta é o preço.", "slide 17 e 28"),
    ("Prever a demanda diária de energia usando 3 anos de histórico.", "<b>Hold-out temporal ou TimeSeriesSplit</b>, sem embaralhar",
     "Dados com ordem temporal: treino no passado, teste no futuro. Embaralhar (hold-out ou k-fold comuns, ou <span class='code'>shuffle=True</span>) causa vazamento temporal / look-ahead bias.", "slides 24–28"),
    ("Prever o preço de imóveis (regressão); o preço é muito assimétrico, com poucos imóveis caríssimos.", "Hold-out ou K-Fold <b>estratificando por faixas</b> do preço",
     "Regressão: stratify=y não funciona direto (y contínuo); discretize y em faixas (<span class='code'>pd.cut</span>) e use as faixas como stratify. Métricas: RMSE, MAE, R².", "slides 21–22 e 28"),
]
its = []
for i, (cn, resp, why, fonte) in enumerate(cenarios):
    its.append(item(f"{'abcd'[i]})", 0.25, f"<b>Cenário:</b> {cn} Qual estratégia de validação você usaria e por quê?", [
        ("O que o item pede", "<p>Reconhecer o tipo de problema (balanceamento, tamanho, ordem temporal, tipo de saída) e mapear na tabela do slide 28.</p>"),
        ("De onde pegar a pista", f"<p>Olhe no enunciado: tipo de saída, proporção das classes, número de registros, existência de datas. {src('enun')}</p>"),
        ("Resposta", f"<p>{resp}.</p><p>{why} {src('slide', fonte)}</p>"),
    ]))
body.append('<section class="ex"><h2>Exercício 2 — Qual estratégia usar? (1,0 ponto)</h2>'
            + box("form", "Tabela do slide 28: classificação balanceada → hold-out ou k-fold; desbalanceada → estratificado; regressão → hold-out/k-fold (estratificar por bins se y for assimétrico); dataset muito pequeno → LOO; ordem temporal → hold-out temporal ou TimeSeriesSplit, sem embaralhar.")
            + "".join(its) + "</section>")

# ============ EXERCÍCIO 3 — vazamento de dados (cálculo) ============
X = [3, 5, 7, 9, 11, 21]
treino, teste = X[:4], X[4:]
def pop_std(v):
    m = F(sum(v), len(v)); return sqrt(sum((x - m) ** 2 for x in v) / len(v)), m
sd_t, m_t = pop_std(treino)
sd_a, m_a = pop_std(X)
z_ok = [(x - float(m_t)) / sd_t for x in teste]
z_leak = [(x - float(m_a)) / sd_a for x in teste]
ex3_a = [
    ("O que o item pede", "<p>Padronizar (z-score) os dois valores de teste do jeito <b>correto</b>: aprender média e desvio <b>só no treino</b>.</p>"),
    ("Fórmula", f"<p>z = (x − média<sub>treino</sub>) ÷ desvio<sub>treino</sub> {src('form')}. O <span class='code'>StandardScaler</span> usa desvio <b>populacional</b> (÷ N). {src('comp')}</p>"),
    ("Média e desvio do treino", f"<p>Treino = {{{', '.join(map(str,treino))}}} {src('enun')}. Média = {sum(treino)}/4 = <b>{dec(m_t,2)}</b>.</p><p>Variância = ((3−6)² + (5−6)² + (7−6)² + (9−6)²)/4 = (9+1+1+9)/4 = 5. Desvio = √5 ≈ <b>{dec(sd_t,3)}</b>.</p>"),
    ("z dos valores de teste", f"<p>z(11) = (11 − 6)/{dec(sd_t,3)} ≈ <b>{dec(z_ok[0],3)}</b>.</p><p>z(21) = (21 − 6)/{dec(sd_t,3)} ≈ <b>{dec(z_ok[1],3)}</b>.</p>"),
]
ex3_b = [
    ("O que o item pede", "<p>Refazer usando média e desvio do conjunto <b>todo</b> (treino + teste) — o erro &ldquo;normalizar antes da divisão&rdquo; (slide 19).</p>"),
    ("Média e desvio do conjunto inteiro", f"<p>Todos = {{{', '.join(map(str,X))}}}. Média = {sum(X)}/6 = <b>{dec(m_a,3)}</b>.</p><p>Variância = {dec(sum((x-m_a)**2 for x in X)/6,3)} → desvio ≈ <b>{dec(sd_a,3)}</b>.</p>"),
    ("z com vazamento", f"<p>z(11) = (11 − {dec(m_a,3)})/{dec(sd_a,3)} ≈ <b>{dec(z_leak[0],3)}</b>; z(21) ≈ <b>{dec(z_leak[1],3)}</b>.</p>"),
    ("Diferença", f"<p>Correto: {dec(z_ok[0],2)} e {dec(z_ok[1],2)}. Com vazamento: {dec(z_leak[0],2)} e {dec(z_leak[1],2)}. Os valores mudam porque a média e o desvio &ldquo;enxergaram&rdquo; o teste. O 21 (outlier) puxou a média para cima e deixou os valores de teste artificialmente mais <b>próximos do que o modelo viu</b>.</p>"),
]
ex3_c = [
    ("O que o item pede", "<p>Explicar por que isso é um erro e escrever a ordem correta.</p>"),
    ("Por que é erro", "<p>Data leakage = usar informação do teste no treino; produz desempenho <b>artificialmente alto</b> (slide 19). O teste deixa de simular dados nunca vistos.</p>"),
    ("Ordem correta (slide 19)", "<pre class='tree'>X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3)\nscaler = StandardScaler()\nX_train = scaler.fit_transform(X_train)   # aprende só no treino\nX_test  = scaler.transform(X_test)        # só aplica no teste</pre>"),
    ("Em validação cruzada", "<p>O mesmo vale dentro de <b>cada fold</b>: o ajuste (média, desvio, escolha de hiperparâmetros) usa só o treino daquele fold. " + src("comp") + "</p>"),
]
body.append('<section class="ex"><h2>Exercício 3 — Vazamento de dados (cálculo)</h2>'
            "<p>Uma variável de um dataset tem os valores <b>3, 5, 7, 9, 11, 21</b>. Na divisão, o <b>treino</b> ficou com 3, 5, 7, 9 e o <b>teste</b> com 11 e 21.</p>"
            + item("a)", 0.25, "Padronize os dois valores de teste do jeito correto.", ex3_a)
            + item("b)", 0.25, "Refaça usando a média e o desvio do conjunto inteiro. O que mudou?", ex3_b)
            + item("c)", 0.5, "Por que o procedimento do item (b) é um erro? Mostre a ordem correta.", ex3_c)
            + "</section>")

write("treino-av1p1-validacao.html", page("Treino AV1 P1 — Validação (hold-out, k-fold, LOO, vazamento)", "Aula 04 · estilo da prova do professor Diego Bezerra · cenários novos", "".join(body)))
