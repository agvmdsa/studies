#!/usr/bin/env python3
"""Gera aulas-html/index.html e a visao geral (index.html) de cada prova. Depois rode sync_sidebar.py.
Uso: python3 -I ferramentas/gerar_indices.py   (rode de novo quando entrarem paginas novas)"""
import json, os, re, html
from urllib.parse import quote
RAIZ = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
DIR = os.path.join(RAIZ, 'aulas-html')
dados = json.load(open(os.path.join(RAIZ, 'ferramentas', 'sidebar_dados.json'), encoding='utf8'))
EX = {e['id']: e for e in dados['exams']}
esc = lambda t: html.escape(t, quote=False)
ROTULO = {(e['id'], l[0]): l[1] for e in dados['exams'] for sec in e['sections'] for l in sec['links']}
norm = lambda t: re.sub(r'[^a-z0-9]', '', re.sub(r'animação', '', t.lower()))

def titulo_de(exam, nome):
    p = os.path.join(DIR, EX[exam]['dir'], nome + '.html')
    if not os.path.exists(p): return None
    m = re.search(r'<title>(.*?)</title>', open(p, encoding='utf8').read(), re.S)
    t = html.unescape(m.group(1)).strip() if m else nome
    return re.sub(r'\s*[—-]\s*Aprendizado de Máquina\s*$', '', t)

def href(de_exam, para_exam, nome):
    base = os.path.join(DIR, EX[de_exam]['dir']) if de_exam else DIR
    return os.path.relpath(os.path.join(DIR, EX[para_exam]['dir'], nome + '.html'), base).replace(os.sep, '/')

def lk(de, para, nome, rotulo=None):
    t = titulo_de(para, nome)
    if t is None: return None
    return '<a class="text-blue-700 underline" href="%s">%s</a>' % (href(de, para, nome), esc(rotulo or ROTULO.get((para, nome)) or t))

HEAD = '''<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>%s — Aprendizado de Máquina</title>
<script src="https://cdn.tailwindcss.com"></script>
<style>
body{font-family:-apple-system,BlinkMacSystemFont,"Helvetica Neue",Arial,sans-serif}
.box{border-left:4px solid;border-radius:4px;padding:8px 12px;margin:10px 0;font-size:14px;line-height:1.55}
.box-def{border-color:#10b981;background:#ecfdf5}.box-conn{border-color:#3b82f6;background:#eff6ff}
.box-warn{border-color:#f59e0b;background:#fffbeb}.box-gap{border-color:#a855f7;background:#faf5ff}
table.data{border-collapse:collapse;margin:8px 0;font-size:14px;width:100%%}
table.data th,table.data td{border:1px solid #d4d4d4;padding:6px 10px;text-align:left;vertical-align:top}
table.data th{background:#e5e5e5}
.tag{display:inline-block;font-size:11px;border-radius:10px;padding:0 7px;margin:0 2px;font-weight:600;vertical-align:1px}
.t-enun{background:#dbeafe;color:#1e40af}.t-form{background:#fef3c7;color:#92400e}.t-prev{background:#dcfce7;color:#166534}.t-comp{background:#f3e8ff;color:#6b21a8}
h2{font-size:20px;font-weight:700;margin:26px 0 6px}
li.pg{margin:3px 0}
.muted{color:#737373;font-size:13px}
</style>
</head>
<body class="bg-neutral-50 text-neutral-900">
<nav></nav>
<div class="ml-52">
<div class="max-w-4xl mx-auto px-6 py-10">
'''
FOOT = '''
<hr class="my-8">
<p class="muted">Material de estudo de Aprendizado de Máquina (CESAR School, prof. Diego Bezerra, 2026.2). Os números de cada gabarito foram gerados e conferidos por código. Quando algo não vem do slide do professor, a página marca <span class="tag t-comp">complemento</span>. Erros de digitação encontrados nos slides estão anotados nas notas <code>.md</code> do vault.</p>
</div>
</div>
</body>
</html>
'''
LEGENDA = '''<div class="box box-def"><b>Como ler as páginas:</b> cada gabarito abre <b>um passo por vez</b>. Etiquetas de origem dos valores:
<span class="tag t-enun">do enunciado</span> <span class="tag t-form">fórmula</span> <span class="tag t-prev">do passo anterior</span> <span class="tag t-comp">complemento</span> (<i>complemento</i> = não está nos slides do professor; veio de fora e está marcado). Tente resolver <b>no papel antes de abrir o gabarito</b>, como na prova, e escreva sempre a conta: o professor penaliza resposta sem demonstração.</div>
<div class="box box-warn"><b>Antes de abrir:</b> as páginas carregam Tailwind e React por CDN, então a primeira abertura precisa de internet. A numeração "Aula NN" segue os arquivos de slide do professor (por exemplo, Perceptron = Aula 22); o Plano de Ensino numera de outro jeito (Perceptron = Aula 21).</div>'''

# ---------- conteudo por prova ----------
INFO = {
 'av1p1': dict(
  escopo='Aulas 02 a 09 do Plano de Ensino: aprendizado supervisionado, KNN, estratégias de validação, métricas de classificação, árvores de decisão (entropia, ganho de informação e Gini).',
  formato='3 questões que somam 4,0 pontos (1,0 + 1,5 + 1,5). 1h30, sem consulta, só calculadora, resposta final a caneta. A prova é escrita; não cai código. A AV1 vale 80% prova escrita (Parte 1 + Parte 2, 4,0 pontos cada) e 20% exercícios práticos.',
  desc={'Comece aqui: como ler as tabelas da prova':'Antes de calcular: como ler cada tipo de tabela que o professor usa na prova (linhas, colunas, de onde sai cada número e as leituras erradas comuns), com mini-treino.',
        'Listas do professor — gabaritos':'Todas as questões das Listas 1, 2 e 3 resolvidas passo a passo, com um passo "Como ler esta tabela" em cada questão com tabela. As provas reaproveitam essas questões.',
        'Aula 03 — KNN':'Base dos exemplos de distância e dos exercícios de classificação. Comece aqui.',
        'Aula 04 — Validação':'Hold-out, k-fold, leave-one-out, vazamento de dados. Cai na Q1.',
        'Aula 05 — Métricas':'Matriz de confusão, precisão, recall, F1, macro e ponderada. Cai na Q3.',
        'Aula 07 — Árvore de Decisão':'Estrutura, Gini, entropia e ganho. Cai na Q2.',
        'AV1 Parte 1 — Treino e prova':'Gabaritos animados das questões reais (as três versões), treinos, simulado e cheatsheet.'},
  caiu=[('Q1 (1,0)','Validação com poucos registros e evento raro: qual método varia mais (calcule), por que o hold-out único de ~95% não é confiável, qual estratégia recomendar e os trade-offs.',['ler-tabela-validacao','conceito-validacao-holdout','conceito-validacao-kfold-loo','calculo-validacao-completo','treino-av1p1-validacao','gabarito-lista2-a','gabarito-lista3-b'],'gabarito-av1-q1'),
        ('Q2 (1,5)','Árvore de decisão completa com Gini a partir de uma tabela de 6 linhas, depois 4 afirmativas V/F (contagem de nós e folhas, impureza antes da divisão, afirmação sobre um atributo, profundidade limitada a 1) e alternativas A–E.',['ler-tabela-arvore','conceito-arvore-estrutura','conceito-arvore-impureza-gini','calculo-arvore-gini-completo','treino-av1p1-arvore-gini','gabarito-lista3-a'],'gabarito-av1-q2'),
        ('Q3 (1,5)','Matriz de confusão 3×3 com itens em cadeia: precisão, recall e F1 de uma classe; o que acontece se parte dos erros for corrigida; acurácia e precisão macro antes e depois; remover uma coluna (0/0).',['ler-tabela-matriz-confusao','analisar-matriz-3x3','conceito-metricas-matriz-confusao','conceito-metricas-acuracia-precisao-recall-f1','conceito-metricas-multiclasse-averaging','calculo-metricas-completo','treino-av1p1-metricas','gabarito-lista2-b'],'gabarito-av1-q3')],
  versoes='<b>A prova teve três versões</b> (a do PDF, a A e a B), com o mesmo esqueleto e números diferentes. Os gabaritos das três questões trazem as três versões. Resultado da Q2: PDF = F-V-V-F (E), A = F-V-F-F (C), B = F-V-V-F (A). Em todas, a divisão da árvore é múltipla (a divisão binária dá uma sequência que nem consta nas alternativas). A afirmativa III é a que muda: é verdadeira se citar o ramo puro e falsa se citar o ramo impuro. <b>Estude a técnica, não a letra da alternativa.</b>',
  pre=[], lacunas='Aula 01 (introdução) sem slide recebido. As Aulas 06, 08 e 09 do Plano parecem estar dentro dos decks das Aulas 05 e 07 (um deck cobre 5–6 e outro 7–9), mas o tema <i>overfitting</i> da Aula 09 não tem slide próprio nesses decks: confirmar. As Aulas 11 a 13 (práticas) vieram depois desta prova.'),
 'av1p2': dict(
  escopo='Aula 14 (Ensemble Learning: bagging, Random Forest, OOB, boosting, votação) e Aula 15 (modelos de regressão, métricas MAE, MSE, RMSE e MAPE, Grid e Random Search), escopo confirmado pelo professor.',
  formato='3 questões que somam 4,0 pontos (2,0 + 1,0 + 1,0), todas de V/F com 4 afirmativas e alternativas A–E. Na Q1 a prova exige o cálculo que justifica cada afirmativa; nas Q2 e Q3 exige justificar as afirmativas marcadas como falsas. 1h30, sem consulta, só calculadora; não cai código. Ensemble é conceitual; a Aula 15 é numérica.',
  desc={'Comece aqui: como ler as tabelas da prova':'Como ler a tabela real × previsto (Q1) e a tabela de resultados treino × teste (Q2), com as armadilhas de cada uma.',
        'Aula 14 — Ensemble Learning':'Vox populi, viés e variância, bagging, Random Forest, OOB, boosting, votação. Cai na Q3 (e apoia a Q2).',
        'Aula 15 — Regressão e métricas':'Regressão, MAE, MSE, RMSE, MAPE, Grid e Random Search. Cai na Q1 e na Q2.',
        'Material de apoio':'Cheatsheet, construção da árvore de regressão por MSE e animações de RMSE x MAE.',
        'Simulados e lista':'Simulados (completo e conceitual), treino de árvore de regressão e gabarito da Lista 4 do professor.',
        'AV1 Parte 2 — Gabaritos da prova':'Gabaritos animados das três questões reais, com o cálculo de cada afirmativa.'},
  caiu=[('Q1 (2,0)','Dois modelos de regressão em 4 produtos: V/F sobre MAE, RMSE e MAPE (calcular cada um) e sobre por que RMSE e MAPE podem discordar sobre qual modelo é melhor.',['ler-tabela-real-previsto','conceito-mae','conceito-mse','conceito-rmse','conceito-mape','animacao-rmse-mae'],'gabarito-av1p2-q1'),
        ('Q2 (1,0)','Bike Sharing: RMSE de treino e teste (overfitting da árvore), variáveis que vazam o alvo, hold-out aleatório em série temporal, MAPE com valores reais pequenos.',['ler-tabela-real-previsto','conceito-overfitting-underfitting','conceito-mape','conceito-random-forest-regressor'],'gabarito-av1p2-q2'),
        ('Q3 (1,0)','Bagging, Random Forest e Boosting: média das árvores e redução de variância, bagging x boosting, subconjunto de atributos, OOB e "é obrigatório" separar validação.',['conceito-bagging-bootstrap','conceito-random-forest','conceito-oob','conceito-boosting-sequencial','conceito-vies-variancia'],'gabarito-av1p2-q3')],
  versoes='Respostas: Q1 = B (V-F-V-V), Q2 = A (F-F-V-V) e Q3 = D (V-F-V-F), todas conferidas na prova real (Av1.2.pdf), que saiu 4,0/4,0. A alternativa E da Q2 saiu impressa com uma letra no lugar de V/F (erro de digitação da prova).',
  pre=[('av1p1','conceito-validacao-vazamento-temporal','Vazamento de dados e validação temporal (apoia a Q2)'),('av1p1','conceito-arvore-estrutura','Árvore de decisão: base do Random Forest, do boosting e da árvore de regressão'),('av1p1','conceito-knn-distancia-normalizacao','KNN: base do KNN Regressor')],
  lacunas='Sem slide recebido: R² (Aula 17 do Plano; a nota registra que R² não apareceu no slide da Aula 15), Optuna (Aula 20), a prática da Aula 18 (comparando regressores). A Aula 15 do professor reúne o que o Plano separava nas Aulas 15, 17 e 20.'),
 'av2': dict(
  escopo='Do Perceptron em diante, como disse o professor: Perceptron, Multi-Layer Perceptron, Backpropagation e Agrupamento (k-means, hierárquico).',
  formato='A AV2 vale 40% prova escrita presencial e 60% projeto em grupo. Prova em 02/12/2026. O esqueleto da AV1 se repetiu entre versões e partes (3 questões, V/F A–E com cálculo por afirmativa), então o treino segue esse formato. Nenhuma prova da AV2 foi aplicada ainda.',
  desc={'Aula 22 — Perceptron':'Do neurônio ao Perceptron: pesos, bias, ativação, regra de treino, XOR, taxa de aprendizagem e épocas.',
        'Aula 22 — Treinos':'Treinos de conta à mão: saída, treinamento e XOR com duas camadas.',
        'Aula 24 — MLP':'Camadas, parâmetros, forward passo a passo, funções de ativação (sigmoide, tanh, ReLU).',
        'Aula 25 — Backpropagation':'Forward e perda, gradiente descendente, regra da cadeia, δ da saída e das camadas ocultas, ciclo de treino, exemplo do slide, cálculo completo e derivadas mínimas.',
        'Treinos (Aulas 24–25)':'Treinos de camadas, ativação e backpropagation.',
        'Aula 26 — Agrupamento':'k-means (algoritmo, média, WCSS e cotovelo), distância, hard x fuzzy, dimensionalidade, linkage e silhueta.',
        'Gabaritos animados (Listas 5 e 6)':'Todas as questões das Listas 5 (Perceptron e MLP) e 6 (Agrupamento) do professor, resolvidas passo a passo.',
        'Cheatsheets':'Resumos de uma página para revisão final.',
        'Simulados (AV2)':'Simulados no formato da prova (A a D e T) e simulados por tema.'},
  caiu=[],
  versoes='<b>Prioridades (conselho do professor, 12/11):</b> "bom estar seguro" em <b>k-means</b> (WCSS, cotovelo, silhueta) e em <b>como funciona o backpropagation</b> (o exemplo numérico dos slides 12 a 13 da Aula 25 é o primeiro candidato). Atenção: a Lista 5 do professor <b>pede derivadas</b> em algumas questões (Q27, Q39), não só contas com fórmula pronta.',
  pre=[('av1p1','conceito-knn-distancia-normalizacao','Distância euclidiana e normalização (usadas no k-means)')],
  lacunas='Sem slide recebido: prática MNIST/CIFAR (Plano, aula 24) e prática de K-Means (aula 27). O projeto em grupo (60% da AV2) não tem material aqui. A Aula 26 cobre os dois temas de k-means do Plano (aulas 25 e 26).'),
}

SL = 'Slides 2026.2/[CESAR School] - AM - Aula %s'
AV = 'Avaliações Anteriores/'
FONTES = {
 'av1p1': [('Slides do professor', [
    ('Aula 02: Aprendizado supervisionado', SL % '02 - Aprendizado Supervisionado.pptx'),
    ('Aula 03: KNN', SL % '03 - KNN.pptx'),
    ('Aula 04: Estratégias para treino e teste', SL % '04 - Estratégias para treino e teste.pptx'),
    ('Aula 05: Avaliando modelos preditivos', SL % '05 - Avaliando modelos preditivos.pptx'),
    ('Aula 07: Árvores de decisão', SL % '07 - Árvores de Decisão.pptx')]),
  ('Prova AV1 Parte 1 (fotos e PDF)', [
    ('Versão do PDF: prova completa (3 páginas, escaneada)', AV + 'Av1.1 ML.pdf'),
    ('Versão A, página 1 (Q1 e Q2)', AV + 'AV1-Parte1-2026.2-versaoA-pag1.jpg'),
    ('Versão A, página 2 (Q2 e Q3)', AV + 'AV1-Parte1-2026.2-versaoA-pag2.jpg'),
    ('Versão B, página 1 (Q1 e Q2)', AV + 'AV1-Parte1-2026.2-versaoB-pag1.jpg'),
    ('Versão B, página 1, segunda foto', AV + 'AV1-Parte1-2026.2-versaoB-pag1-foto2.jpg'),
    ('Versão B, página 2 (Q2 e Q3)', AV + 'AV1-Parte1-2026.2-versaoB-pag2.jpg'),
    ('Versão B, página 2, segunda foto', AV + 'AV1-Parte1-2026.2-versaoB-pag2-foto2.jpg'),
    ('Transcrição das provas (Parte 1 e Parte 2)', AV + 'Transcrição das provas AV1 Parte 1 e Parte 2 (fotos do usuário).md')]),
  ('Listas do professor', [
    ('Lista de Exercícios 1: KNN', 'Listas de Exercícios/[CESAR School] - ML I - Lista de Exerícios 1 - KNN.pdf'),
    ('Lista de Exercícios 2: avaliando modelos e divisão de bases (base da Q1 e da Q3)', 'Listas de Exercícios/Lista de Exercícios 2 - Avaliando modelos preditivos e divisão de bases de dados.pdf'),
    ('Lista de Exercícios 3: árvores de decisão (base da Q2; também traz validação)', 'Listas de Exercícios/Lista de Exerícios 3 - Árvores de Decisão.pdf'),
    ('Como as listas se parecem com as provas', 'Listas do professor x provas.md')])],
 'av1p2': [('Slides do professor', [
    ('Aula 14: Ensemble Learning (PDF)', SL % '14 - Ensemble Learning.pptx.pdf'),
    ('Aula 14: Ensemble Learning (PowerPoint)', SL % '14 - Ensemble Learning.pptx'),
    ('Aula 15: Regressão, avaliação e hiperparâmetros (PDF)', SL % '15 - Regressão, Avaliação de Regressores e Otimização de Hiperparametros.pptx.pdf')]),
  ('Prova AV1 Parte 2 e lista do professor', [
    ('Prova AV1 Parte 2: resolvida e corrigida (2 páginas, escaneada)', AV + 'Av1.2.pdf'),
    ('Transcrição das provas (Parte 1 e Parte 2)', AV + 'Transcrição das provas AV1 Parte 1 e Parte 2 (fotos do usuário).md'),
    ('Lista de Exercícios 4: Ensemble e avaliação de regressores', 'Listas de Exercícios/Lista de Exerícios 4 - Ensemble Learning e Avaliação de Regressores.pdf')])],
 'av2': [('Slides do professor', [
    ('Aula 22: Perceptron', SL % '22 - Perceptron.pptx'),
    ('Aula 24: Redes Multi-Layer Perceptron', SL % '24 - Redes Multi-Layer Perceptron.pptx'),
    ('Aula 25: Backpropagation', SL % '25 - Backpropagation.pptx'),
    ('Aula 26: Agrupamento', 'Slides 2026.2/[CESAR School] - Aula 26 - AM - Agrupamento.pptx')]),
  ('Listas do professor', [
    ('Lista de Exercícios 5: Perceptron e MLP', 'Listas de Exercícios/Lista de Exercicios 5 - Perceptron e MLP.docx'),
    ('Lista de Exercícios 6: Agrupamento', 'Listas de Exercícios/Lista de Exercicios 6 - Agrupamento.docx')])],
}
PLANO = ('Plano de Ensino (cronograma, avaliação e bibliografia)', 'Plano de Ensino - AM - 2026.2.pdf')

def fontes_html(exam):
    de = os.path.join(DIR, EX[exam]['dir'] if exam else '')
    def a(rot, rel_vault):
        alvo = os.path.join(RAIZ, rel_vault)
        if not os.path.exists(alvo): return None
        return '<a class="text-blue-700 underline" href="%s">%s</a>' % (quote(os.path.relpath(alvo, de).replace(os.sep, '/'), safe='/'), esc(rot))
    out = []
    for grupo, itens in FONTES.get(exam, []) + [('Plano de Ensino', [PLANO])]:
        li = [x for x in (a(r, p) for r, p in itens) if x]
        if li: out.append('<h3 class="font-semibold mt-3">%s</h3><ul class="list-disc ml-6">%s</ul>' % (esc(grupo), ''.join('<li class="pg">%s</li>' % x for x in li)))
    return '<div class="box box-conn">Os arquivos originais ficam no mesmo repositório que estas páginas (pastas <code>Slides 2026.2</code>, <code>Avaliações Anteriores</code> e <code>Listas de Exercícios</code>); os links abrem direto, desde que a estrutura de pastas seja mantida.</div>' + ''.join(out)

def secoes_html(exam):
    e = EX[exam]; out = []
    for i, sec in enumerate(e['sections'], 1):
        itens = []
        for nome, rot in sec['links']:
            t = titulo_de(exam, nome)
            if t is None: continue
            extra = '' if norm(rot) in norm(t) else ' <span class="muted">— %s</span>' % esc(re.sub(r'^Animação\s*[—-]\s*', '', t))
            itens.append('<li class="pg">%s%s</li>' % (lk(exam, exam, nome, rot), extra))
        if not itens: continue
        out.append('<h3 class="font-semibold mt-5">%d. %s</h3><p class="muted mb-1">%s</p><ul class="list-disc ml-6">%s</ul>' % (i, esc(sec['titulo']), esc(INFO[exam]['desc'].get(sec['titulo'], '')), ''.join(itens)))
    return '\n'.join(out)

def npaginas(exam): return sum(1 for s in EX[exam]['sections'] for n, _ in s['links'] if titulo_de(exam, n) is not None)

def pagina_prova(exam):
    e = EX[exam]; i = INFO[exam]
    h = HEAD % esc(e['nome'] + ' — visão geral')
    h += '<h1 class="text-2xl font-bold">%s</h1><p class="text-neutral-600">Prova em %s · %d páginas</p>' % (esc(e['nome']), e['data'], npaginas(exam))
    h += '<div class="box box-conn"><b>Escopo:</b> %s</div><div class="box box-conn"><b>Formato:</b> %s</div>' % (esc(i['escopo']), esc(i['formato']))
    h += LEGENDA
    if i['caiu']:
        h += '<h2>O que caiu na prova</h2><table class="data"><tr><th>Questão</th><th>O que pede</th><th>Estude</th><th>Gabarito</th></tr>'
        for q, pede, estude, gab in i['caiu']:
            ests = [x for x in (lk(exam, exam, n) for n in estude) if x]
            g = lk(exam, exam, gab, 'Abrir gabarito animado') or '<span class="muted">em preparação</span>'
            h += '<tr><td><b>%s</b></td><td>%s</td><td>%s</td><td>%s</td></tr>' % (esc(q), esc(pede), '<br>'.join(ests), g)
        h += '</table>'
    h += '<div class="box box-warn">%s</div>' % i['versoes']
    if i['pre']:
        pl = [lk(exam, p, n, rot) for p, n, rot in i['pre']]
        h += '<h2>Pré-requisitos de outras provas</h2><ul class="list-disc ml-6">%s</ul>' % ''.join('<li class="pg">%s</li>' % x for x in pl if x)
    h += '<h2>Material-fonte: slides e provas</h2>' + fontes_html(exam)
    h += '<h2>Ordem de estudo sugerida</h2>' + secoes_html(exam)
    h += '<h2>O que ainda falta (slides não recebidos)</h2><div class="box box-gap">%s</div>' % i['lacunas']
    return h + FOOT

def pagina_raiz():
    h = HEAD % 'Material de estudo'
    h += '<h1 class="text-2xl font-bold">Aprendizado de Máquina — material de estudo</h1><p class="text-neutral-600">CESAR School · prof. Diego Bezerra · 2026.2. Organizado por prova.</p>'
    h += '<div class="box box-conn">A <b>AV1</b> teve duas provas (Parte 1 e Parte 2) e a <b>AV2</b> teve uma. Cada prova tem uma visão geral com o escopo, o formato, o que caiu, a ordem de estudo e o que ainda falta.</div>'
    h += '<div class="grid gap-4 mt-4" style="grid-template-columns:repeat(auto-fit,minmax(250px,1fr))">'
    for k, e in EX.items():
        h += '<a href="%s/index.html" class="block border border-neutral-300 rounded-lg bg-white p-4 hover:bg-neutral-100"><div class="text-lg font-bold">%s</div><div class="muted">Prova em %s · %d páginas</div><p class="mt-2 text-sm">%s</p></a>' % (e['dir'], esc(e['nome']), e['data'], npaginas(k), esc(INFO[k]['escopo']))
    h += '</div>' + LEGENDA
    h += '<h2>Como estudar qualquer prova</h2><ol class="list-decimal ml-6"><li>Leia a visão geral da prova e veja o que caiu.</li><li>Siga a ordem de estudo: uma lição por conceito, depois a página de cálculo completo, que mostra a fórmula e de onde pegar cada termo.</li><li>Faça os treinos no papel.</li><li>Só então abra os gabaritos animados das questões reais.</li><li>Termine com o simulado e o cheatsheet.</li></ol>'
    return h + FOOT

def escrever(caminho, conteudo):
    os.makedirs(os.path.dirname(caminho), exist_ok=True)
    open(caminho, 'w', encoding='utf8').write(conteudo)

escrever(os.path.join(DIR, 'index.html'), pagina_raiz())
for k, e in EX.items(): escrever(os.path.join(DIR, e['dir'], 'index.html'), pagina_prova(k))
print('indices gerados:', ['index.html'] + [e['dir'] + '/index.html' for e in EX.values()])
