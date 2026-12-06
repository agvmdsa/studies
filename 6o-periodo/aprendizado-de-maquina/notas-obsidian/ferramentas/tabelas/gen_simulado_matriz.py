#!/usr/bin/env python3
"""Gera aulas-html/av1/parte1/simulado-matriz-confusao.html (simulado só de matriz de confusão)."""
import os, json, html
from fractions import Fraction as F
RAIZ = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
OUT = os.path.join(RAIZ, 'aulas-html', 'av1', 'parte1', 'simulado-matriz-confusao.html')
Q = [
 dict(tit='Questão 1 — Detecção de fraude (2×2)', ctx='Um modelo classifica transações como Fraude (positiva) ou Normal. Resultado em 100 transações de teste.', cls=['Fraude','Normal'], M=[[45,15],[5,35]], alvo=0, nota='Classe positiva: Fraude.'),
 dict(tit='Questão 2 — Doença rara (2×2)', ctx='Um exame detecta uma doença rara. Positivo = doente. 200 pacientes no teste.', cls=['Doente','Saudável'], M=[[8,12],[4,176]], alvo=0, nota='Classe positiva: Doente. Repare na acurácia.'),
 dict(tit='Questão 3 — Categorias de produto (3×3)', ctx='Um modelo classifica produtos em A, B e C.', cls=['A','B','C'], M=[[30,5,5],[10,25,5],[2,3,20]], alvo=1, nota=''),
 dict(tit='Questão 4 — Nível de risco (3×3)', ctx='Clientes classificados em Baixo, Médio e Alto risco.', cls=['Baixo','Médio','Alto'], M=[[18,2,0],[6,12,2],[1,5,14]], alvo=1, nota=''),
 dict(tit='Questão 5 — Modelo que nunca prevê uma classe (3×3)', ctx='Um modelo de três classes (X, Y, Z). Alguma conta pode ser impossível: se for, escreva indefinido e diga por quê.', cls=['X','Y','Z'], M=[[14,6,0],[3,17,0],[2,8,0]], alvo=2, nota='Atenção à coluna Z.'),
 dict(tit='Questão 6 — Classes desiguais (3×3)', ctx='Três classes com quantidades diferentes de exemplos.', cls=['A','B','C'], M=[[25,3,2],[4,20,6],[1,9,30]], alvo=0, nota=''),
 dict(tit='Questão 7 — Gravidade de ocorrências (3×3)', ctx='Ocorrências classificadas em Leve, Moderado e Grave. O erro mais caro é deixar passar uma ocorrência Grave.', cls=['Leve','Moderado','Grave'], M=[[40,6,4],[8,30,12],[2,10,38]], alvo=2, nota='Compare recall e especificidade da classe Grave.'),
 dict(tit='Questão 8 — Reconhecimento de animais (3×3)', ctx='Fotos classificadas em Gato, Cão e Pássaro.', cls=['Gato','Cão','Pássaro'], M=[[12,1,2],[0,9,6],[3,2,15]], alvo=0, nota=''),
 dict(tit='Questão 9 — Classe ausente no teste (3×3)', ctx='No conjunto de teste não havia nenhum exemplo real da classe Y, mas o modelo previu Y algumas vezes. Alguma conta pode ser impossível.', cls=['X','Y','Z'], M=[[20,3,2],[0,0,0],[4,1,25]], alvo=1, nota='Olhe a linha Y.'),
]
def fr(x): return '—' if x is None else ('%s' % x if x.denominator == 1 else '%d/%d' % (x.numerator, x.denominator))
def dec(x): return 'indefinido' if x is None else ('%.4f' % float(x)).replace('.', ',')
def calc(q):
    M = q['M']; k = len(M); i = q['alvo']; n = sum(map(sum, M))
    tp = M[i][i]; fn = sum(M[i]) - tp; fp = sum(M[r][i] for r in range(k)) - tp; tn = n - tp - fn - fp
    acc = F(sum(M[j][j] for j in range(k)), n)
    p = F(tp, tp + fp) if tp + fp else None
    r = F(tp, tp + fn) if tp + fn else None
    f1 = (2 * p * r / (p + r)) if p is not None and r is not None and p + r else None
    esp = F(tn, tn + fp) if tn + fp else None
    resto = [M[a][b] for a in range(k) for b in range(k) if a != i and b != i]
    return dict(n=n, tp=tp, fn=fn, fp=fp, tn=tn, acc=acc, p=p, r=r, f1=f1, esp=esp, resto=resto, diag=[M[j][j] for j in range(k)])
def esc(t): return html.escape(t, quote=False)
def tabela(q):
    k = len(q['cls']); h = '<table class="mt"><tr><th class="corner">Real \\ Predito</th>' + ''.join('<th>%s</th>' % esc(c) for c in q['cls']) + '</tr>'
    for a, row in enumerate(q['M']):
        h += '<tr><th>%s</th>' % esc(q['cls'][a]) + ''.join('<td>%d</td>' % v for v in row) + '</tr>'
    return h + '</table>'
def gabarito(q, c):
    cl = q['cls']; i = q['alvo']; nome = cl[i]; M = q['M']; k = len(M)
    out = ['<div class="g">']
    out.append('<p class="gt">Passo 0 — Ler a matriz</p><p>Linha = o que era <b>de verdade</b>; coluna = o que o modelo <b>disse</b>. Total de exemplos = soma de todas as células = <b>%d</b>.</p>' % c['n'])
    out.append('<p class="gt">Passo 1 — Acurácia (global)</p><p>Acertos = diagonal principal = %s = <b>%d</b>.</p><p class="calc">Acurácia = %d / %d = <b>%s ≈ %s</b></p>' % (' + '.join(map(str, c['diag'])), sum(c['diag']), sum(c['diag']), c['n'], fr(c['acc']), dec(c['acc'])))
    col = ' + '.join(str(M[r][i]) for r in range(k)); lin = ' + '.join(str(v) for v in M[i])
    out.append('<p class="gt">Passo 2 — Pegar VP, FP e FN da classe %s</p><ul><li><b>VP</b> = célula (%s, %s) = <b>%d</b></li><li><b>FP</b> = resto da <u>coluna</u> %s = %s − %d = <b>%d</b> (o modelo disse %s, mas era outra classe)</li><li><b>FN</b> = resto da <u>linha</u> %s = %s − %d = <b>%d</b> (era %s, mas o modelo disse outra)</li><li><b>VN</b> = tudo que <u>não</u> está na linha nem na coluna de %s = %s = <b>%d</b> (confira: total %d − VP %d − FP %d − FN %d = %d)</li></ul>' % (esc(nome), esc(nome), esc(nome), c['tp'], esc(nome), col, c['tp'], c['fp'], esc(nome), esc(nome), lin, c['tp'], c['fn'], esc(nome), esc(nome), ' + '.join(map(str, c['resto'])), c['tn'], c['n'], c['tp'], c['fp'], c['fn'], c['tn']))
    if c['p'] is None: pr = '<p class="calc">Precisão = VP / (VP + FP) = %d / (%d + %d) = %d / %d = <b>0/0, indefinida</b>: o modelo <u>nunca previu</u> a classe %s, então não há o que dividir.</p>' % (c['tp'], c['tp'], c['fp'], c['tp'], c['tp'] + c['fp'], esc(nome))
    else: pr = '<p class="calc">Precisão = VP / (VP + FP) = %d / (%d + %d) = %d / %d = <b>%s ≈ %s</b></p>' % (c['tp'], c['tp'], c['fp'], c['tp'], c['tp'] + c['fp'], fr(c['p']), dec(c['p']))
    out.append('<p class="gt">Passo 3 — Precisão da classe %s</p>%s' % (esc(nome), pr))
    if c['r'] is None: rc = '<p class="calc">Recall = VP / (VP + FN) = %d / (%d + %d) = %d / %d = <b>0/0, indefinido</b>: <u>não existe nenhum exemplo real</u> da classe %s no teste, então não há o que dividir.</p>' % (c['tp'], c['tp'], c['fn'], c['tp'], c['tp'] + c['fn'], esc(nome))
    else: rc = '<p class="calc">Recall = VP / (VP + FN) = %d / (%d + %d) = %d / %d = <b>%s ≈ %s</b></p>' % (c['tp'], c['tp'], c['fn'], c['tp'], c['tp'] + c['fn'], fr(c['r']), dec(c['r']))
    out.append('<p class="gt">Passo 4 — Recall da classe %s</p>%s' % (esc(nome), rc))
    if c['f1'] is None:
        f = '<p class="calc">F1 = 2·P·R / (P + R): como a %s é indefinida (precisão = %s, recall = %s), o F1 <b>não pode ser calculado</b>. Por convenção, muitas bibliotecas devolvem 0 com aviso.</p>' % ('precisão' if c['p'] is None else 'recall', fr(c['p']), fr(c['r']))
    else:
        f = '<p class="calc">F1 = 2·P·R / (P + R) = 2·(%s)·(%s) / ((%s) + (%s)) = <b>%s ≈ %s</b></p><p class="mut">Conferência pela forma equivalente: 2·VP / (2·VP + FP + FN) = %d / %d = %s.</p>' % (fr(c['p']), fr(c['r']), fr(c['p']), fr(c['r']), fr(c['f1']), dec(c['f1']), 2 * c['tp'], 2 * c['tp'] + c['fp'] + c['fn'], fr(F(2 * c['tp'], 2 * c['tp'] + c['fp'] + c['fn'])))
    out.append('<p class="gt">Passo 5 — F1 da classe %s</p>%s' % (esc(nome), f))
    out.append('<p class="gt">Passo 6 — Especificidade da classe %s</p><p class="calc">Especificidade = VN / (VN + FP) = %d / (%d + %d) = %d / %d = <b>%s ≈ %s</b></p><p class="mut">É o recall dos que <u>não</u> são %s: de todos os exemplos que não eram %s, quantos o modelo também disse que não eram.</p>' % (esc(nome), c['tn'], c['tn'], c['fp'], c['tn'], c['tn'] + c['fp'], fr(c['esp']), dec(c['esp']), esc(nome), esc(nome)))
    out.append('<p class="mut">Resumo: acurácia %s · precisão %s · recall %s · F1 %s · especificidade %s.</p>' % (dec(c['acc']), dec(c['p']), dec(c['r']), dec(c['f1']), dec(c['esp'])))
    return ''.join(out) + '</div>'
cards = []; data = []
for n, q in enumerate(Q):
    c = calc(q); nome = q['cls'][q['alvo']]
    camp = [('acc', 'Acurácia (global)', 'acertos (diagonal) ÷ total'), ('p', 'Precisão (%s)' % nome, 'VP ÷ (VP + FP)'), ('r', 'Recall (%s)' % nome, 'VP ÷ (VP + FN)'), ('f1', 'F1 (%s)' % nome, '2·P·R ÷ (P + R)'), ('esp', 'Especificidade (%s)' % nome, 'VN ÷ (VN + FP)')]
    inputs = ''.join('<label class="inp"><span>%s</span><em>%s</em><input data-q="%d" data-k="%s" inputmode="decimal" placeholder="ex.: 0,75"></label>' % (esc(t), esc(f), n, key) for key, t, f in camp)
    data.append({k2: (None if c[k2] is None else float(c[k2])) for k2 in ('acc', 'p', 'r', 'f1', 'esp')})
    cards.append('<section class="card"><h2>%s</h2><p>%s%s</p>%s<div class="inps">%s</div><div class="bar"><button class="btn" type="button" onclick="conferir(%d)">Conferir minhas respostas</button> <button class="btn dark" type="button" onclick="gab(%d)" id="b%d">Mostrar o gabarito com as contas</button></div><p class="res" id="r%d"></p><div id="g%d" class="hid">%s</div></section>' % (esc(q['tit']), esc(q['ctx']), (' <i>' + esc(q['nota']) + '</i>') if q['nota'] else '', tabela(q), inputs, n, n, n, n, n, gabarito(q, c)))
PAGE = '''<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Simulado — matriz de confusão (acurácia, precisão, recall, F1 e especificidade) — Aprendizado de Máquina</title>
<script src="https://cdn.tailwindcss.com"></script>
<style>
body{font-family:-apple-system,BlinkMacSystemFont,"Helvetica Neue",Arial,sans-serif}
.card{border:1px solid #d4d4d4;border-radius:8px;background:#fff;padding:1.1rem 1.25rem;margin:1.4rem 0}
.card h2{font-size:1.25rem;font-weight:700;margin-bottom:.4rem}
table.mt{border-collapse:collapse;margin:.6rem 0;font-size:1rem}
table.mt th,table.mt td{border:2px solid #404040;padding:.4rem .9rem;text-align:center}
table.mt th{background:#e5e5e5}table.mt th.corner{background:#fde68a;font-size:.8rem}
.inps{display:grid;grid-template-columns:repeat(auto-fit,minmax(11rem,1fr));gap:.6rem;margin:.6rem 0}
.inp span{display:block;font-size:.9rem;font-weight:600;color:#404040}.inp em{display:block;font-size:.8rem;font-style:normal;color:#1d4ed8;margin-bottom:.15rem}
.inp input{width:100%;border:1px solid #a3a3a3;border-radius:6px;padding:.35rem .5rem;font-size:1rem}
.inp input.ok{border-color:#16a34a;background:#f0fdf4}.inp input.no{border-color:#dc2626;background:#fef2f2}
.btn{border:1px solid #a3a3a3;background:#f5f5f5;border-radius:6px;padding:.35rem .9rem;font-size:.9rem;cursor:pointer}.btn:hover{background:#e5e5e5}
.btn.dark{background:#262626;color:#fff;border-color:#262626}.btn.dark:hover{background:#404040}
.hid{display:none}.g{margin-top:.8rem;background:#fafafa;border:1px solid #e5e5e5;border-radius:8px;padding:.8rem 1rem}
.gt{font-weight:700;margin:.7rem 0 .2rem}.calc{background:#eff6ff;border-left:4px solid #3b82f6;padding:.4rem .7rem;border-radius:4px;margin:.3rem 0}
.mut{color:#737373;font-size:.9rem}.res{margin-top:.5rem;font-weight:600}
.box{border-left:4px solid #10b981;background:#ecfdf5;border-radius:4px;padding:.6rem .9rem;margin:.8rem 0;line-height:1.55}
.box.w{border-color:#f59e0b;background:#fffbeb}
</style>
</head>
<body class="bg-neutral-50 text-neutral-900">
<nav></nav>
<div class="ml-52"><div class="max-w-4xl mx-auto px-6 py-10">
<h1 class="text-2xl font-bold">Simulado — matriz de confusão</h1>
<p class="text-neutral-600 mb-3">9 questões (2 em 2×2 e 7 em 3×3) · calcule acurácia, precisão, recall, F1 e especificidade no papel; depois confira ou abra o gabarito</p>
<div class="box"><b>Como ler a tabela (como na prova):</b> no canto <b>Real \\ Predito</b>, o que vem <u>antes</u> da barra nomeia as <b>linhas</b> (o que era de verdade) e o que vem <u>depois</u> nomeia as <b>colunas</b> (o que o modelo disse). A diagonal são os acertos.<br>
Para a classe C: <b>VP</b> = célula (C, C) · <b>FP</b> = resto da <u>coluna</u> C · <b>FN</b> = resto da <u>linha</u> C · <b>VN</b> = tudo que não está na linha nem na coluna de C (ou total − VP − FP − FN).<br>
<b>Acurácia</b> = diagonal ÷ total · <b>Precisão</b> = VP ÷ (VP + FP) · <b>Recall</b> = VP ÷ (VP + FN) · <b>F1</b> = 2·P·R ÷ (P + R) · <b>Especificidade</b> = VN ÷ (VN + FP).<br>
Na matriz 3×3, calcule as métricas de <u>uma classe por vez</u> (a classe pedida vira a "positiva" e as outras duas juntas viram "negativas").</div>
<div class="box w"><b>Na prova:</b> escreva a conta, não só o resultado. O professor penaliza resposta sem demonstração. Digite as respostas em decimal (vírgula ou ponto; tolerância de 0,005); quando uma conta for impossível (0/0), escreva <i>indefinido</i>.</div>
__CARDS__
<hr class="my-8"><p class="text-sm text-neutral-500">As matrizes são exemplos novos (não são os das provas). As contas do gabarito foram geradas por código com frações exatas. Veja também <code>conceito-metricas-matriz-confusao</code> e <code>ler-tabela-matriz-confusao</code>.</p>
</div></div>
<script>
var D=__DATA__;
function num(s){s=(s||'').trim().toLowerCase().replace(',','.');if(s==='')return undefined;if(s.indexOf('ind')===0||s==='0/0'||s==='nan')return null;var m=s.match(/^(-?[\\d.]+)\\s*\\/\\s*([\\d.]+)$/);if(m)return parseFloat(m[1])/parseFloat(m[2]);var v=parseFloat(s);return isNaN(v)?undefined:v}
function conferir(q){var ok=0,t=0,vazio=0;document.querySelectorAll('input[data-q="'+q+'"]').forEach(function(el){var v=num(el.value),e=D[q][el.dataset.k];el.classList.remove('ok','no');if(v===undefined){vazio++;return}t++;var certo=(e===null)?(v===null):(v!==null&&Math.abs(v-e)<=0.005);el.classList.add(certo?'ok':'no');if(certo)ok++});document.getElementById('r'+q).textContent=t===0?'Preencha ao menos uma resposta.':(ok+' de '+t+' certas'+(vazio?' ('+vazio+' em branco)':'')+(ok===t&&!vazio?' — tudo certo!':'. Abra o gabarito para ver onde errou.'))}
function gab(q){var g=document.getElementById('g'+q),b=document.getElementById('b'+q),a=g.classList.toggle('hid');b.textContent=a?'Mostrar o gabarito com as contas':'Esconder o gabarito'}
</script>
</body>
</html>
'''
open(OUT, 'w', encoding='utf8').write(PAGE.replace('__CARDS__', ''.join(cards)).replace('__DATA__', json.dumps(data)))
for q, d in zip(Q, data): print(q['tit'][:34], {k: (None if v is None else round(v, 4)) for k, v in d.items()})
