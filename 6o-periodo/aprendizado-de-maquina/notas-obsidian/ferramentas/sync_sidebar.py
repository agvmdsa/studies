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
        novo = s[:m.start()] + gerar(p, exam, estilo) + s[m.end():]
        if novo != s:
            n += 1
            if not dry: open(p, 'w', encoding='utf8').write(novo)
    print(('[dry] ' if dry else '') + 'arquivos alterados:', n)
    for a in sorted(set(avisos)): print('  aviso:', a)
main()
