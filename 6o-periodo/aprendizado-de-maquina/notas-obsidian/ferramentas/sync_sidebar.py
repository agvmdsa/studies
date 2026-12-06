#!/usr/bin/env python3
"""Regenera a barra lateral (<nav>) de todos os HTMLs de aulas-html/ (subpastas por prova).
Dados: ferramentas/sidebar_dados.json (provas > secoes > [arquivo, rotulo]).
Cada pagina mostra: voltar a todas as provas, a visao geral da propria prova, as secoes da propria prova
(com a pagina atual destacada) e links para a visao geral das outras provas. Links sao relativos.
Dois estilos: Tailwind (maioria) e 'sidebar-nav' (cheatsheets antigos). Paginas sem alvo existente sao omitidas (aviso).
Uso: python3 -I ferramentas/sync_sidebar.py [--dry]"""
import json, os, re, sys, glob, html
RAIZ = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
DIR = os.path.join(RAIZ, 'aulas-html')
NAV = re.compile(r'<nav.*?</nav>', re.S)
dados = json.load(open(os.path.join(RAIZ, 'ferramentas', 'sidebar_dados.json'), encoding='utf8'))
EX = {e['id']: e for e in dados['exams']}
POR_PASTA = {e['dir']: e['id'] for e in dados['exams']}
dry = '--dry' in sys.argv
avisos = []

# ---- tamanho da fonte (2026-12-05): base maior, ajustavel por A- / A / A+ na barra lateral ----
FONTE_PADRAO = 118.75   # % da base do navegador (16px -> 19px); tudo em rem acompanha
FONTE_BLOCO = ('<!-- ml-fonte:inicio -->\n'
 '<style id="ml-fonte">html{font-size:var(--ml-fs,%s%%)}'
 '@media print{html{font-size:100%%!important}.ml-fonte-ctl{display:none!important}}'
 '.ml-fonte-ctl{display:flex;gap:4px;margin:0 0 14px}'
 '.ml-fonte-ctl button{flex:1;border:1px solid #525252;border-radius:6px;background:#262626;color:#e5e5e5;font-size:13px;line-height:1.2;padding:4px 0;cursor:pointer}'
 '.ml-fonte-ctl button:hover{background:#404040}</style>\n'
 '<script>(function(){var k="ml-fonte",d=%s;function g(){try{return parseFloat(localStorage.getItem(k))||d}catch(e){return d}}'
 'function a(x){document.documentElement.style.setProperty("--ml-fs",x+"%%")}a(g());'
 'window.mlFonte=function(n){var c=n===0?d:Math.min(175,Math.max(87.5,g()+n*12.5));try{localStorage.setItem(k,c)}catch(e){}a(c)}})();</script>\n'
 '<!-- ml-fonte:fim -->') % (FONTE_PADRAO, FONTE_PADRAO)
FONTE_RE = re.compile(r'<!-- ml-fonte:inicio -->.*?<!-- ml-fonte:fim -->\n?', re.S)
PX_CSS = re.compile(r'(font-size\s*:\s*)(\d+(?:\.\d+)?)px')
PX_TW = re.compile(r'text-\[(\d+(?:\.\d+)?)px\]')
def rem(px): return ('%.4f' % (float(px) / 16)).rstrip('0').rstrip('.') + 'rem'
def aplicar_fonte(s):
    s = PX_CSS.sub(lambda m: m.group(1) + rem(m.group(2)), s)
    s = PX_TW.sub(lambda m: 'text-[' + rem(m.group(1)) + ']', s)
    s = FONTE_RE.sub('', s)
    i = s.find('</head>')
    return s if i < 0 else s[:i] + FONTE_BLOCO + '\n' + s[i:]
CONTROLE_TW = '  <div class="ml-fonte-ctl" title="Tamanho da letra (fica salvo neste navegador)"><button type="button" onclick="mlFonte(-1)">A−</button><button type="button" onclick="mlFonte(0)">A</button><button type="button" onclick="mlFonte(1)">A+</button></div>'

def existe(exam, nome): return os.path.exists(os.path.join(DIR, EX[exam]['dir'], nome + '.html'))
def idx(exam): return os.path.join(DIR, EX[exam]['dir'], 'index.html')
def rel(de_arq, para): return os.path.relpath(para, os.path.dirname(de_arq)).replace(os.sep, '/')

def gerar(arq, exam, estilo):
    """arq: caminho absoluto da pagina; exam: id da prova ou None (indice raiz)."""
    raiz_idx = os.path.join(DIR, 'index.html')
    itens = []  # (tipo, texto, href, ativo)
    def H(t, primeiro=False): itens.append(('h', t, None, False, primeiro))
    def A(t, href, ativo=False): itens.append(('a', t, href, ativo, False))
    if exam is not None:
        A('← Todas as provas', rel(arq, raiz_idx), False)
        H(EX[exam]['nome'] + ' · ' + EX[exam]['data'])
        A('Visão geral e ordem de estudo', rel(arq, idx(exam)), os.path.abspath(arq) == os.path.abspath(idx(exam)))
        for sec in EX[exam]['sections']:
            links = []
            for nome, rot in sec['links']:
                if not existe(exam, nome): avisos.append(f'omitido (nao existe): {EX[exam]["dir"]}/{nome}.html'); continue
                links.append((nome, rot))
            if not links: continue
            H(sec['titulo'])
            for nome, rot in links:
                alvo = os.path.join(DIR, EX[exam]['dir'], nome + '.html')
                A(rot, rel(arq, alvo), os.path.abspath(arq) == os.path.abspath(alvo))
        H('Outras provas')
        for k, e in EX.items():
            if k != exam: A(e['nome'] + ' · ' + e['data'], rel(arq, idx(k)), False)
    else:
        H('Provas')
        for k, e in EX.items(): A(e['nome'] + ' · ' + e['data'], rel(arq, idx(k)), False)
    L = []
    L.append('<nav class="fixed top-0 left-0 h-screen w-52 bg-neutral-900 text-neutral-300 p-4 overflow-y-auto z-20 text-sm">' if estilo == 'tw' else '<nav class="sidebar-nav">')
    L.append(CONTROLE_TW)
    primeiro = True
    for it in itens:
        if it[0] == 'h':
            if estilo == 'tw': L.append('  <p class="text-xs uppercase tracking-wide text-neutral-500 mb-3%s">%s</p>' % ('' if primeiro else ' mt-4', html.escape(it[1], quote=False)))
            else: L.append('  <p class="cat">%s</p>' % html.escape(it[1], quote=False))
            primeiro = False
        else:
            if estilo == 'tw':
                cls = 'bg-red-800 text-white' if it[3] else 'hover:bg-neutral-800'
                L.append('  <a href="%s" class="block px-2 py-1.5 rounded mb-1 text-xs %s">%s</a>' % (it[2], cls, html.escape(it[1], quote=False)))
            else:
                L.append('  <a href="%s"%s>%s</a>' % (it[2], ' class="current"' if it[3] else '', html.escape(it[1], quote=False)))
            primeiro = False
    L.append('</nav>')
    return '\n'.join(L)

def main():
    n = 0
    for p in sorted(glob.glob(os.path.join(DIR, '**', '*.html'), recursive=True)):
        pasta = os.path.relpath(os.path.dirname(p), DIR).replace(os.sep, '/')
        exam = POR_PASTA.get(pasta)
        if exam is None and pasta != '.': avisos.append('pasta sem prova: ' + pasta); continue
        s = open(p, encoding='utf8').read(); m = NAV.search(s)
        if not m: avisos.append('SEM <nav>: ' + os.path.relpath(p, DIR)); continue
        estilo = 'sb' if 'class="sidebar-nav"' in m.group(0)[:60] else 'tw'
        novo = aplicar_fonte(s[:m.start()] + gerar(p, exam, estilo) + s[m.end():])
        if novo != s:
            n += 1
            if not dry: open(p, 'w', encoding='utf8').write(novo)
    print(('[dry] ' if dry else '') + 'arquivos alterados:', n)
    for a in sorted(set(avisos)): print('  aviso:', a)
main()
