#!/usr/bin/env python3
"""Confere que todo link relativo dos HTMLs e das notas .md resolve, e a integridade da barra lateral.
Uso: python3 -I ferramentas/verificar_links.py"""
import os, re, glob, sys
from urllib.parse import unquote
RAIZ = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
DIR = os.path.join(RAIZ, 'aulas-html')
NAV = re.compile(r'<nav.*?</nav>', re.S)
erros = []
htmls = sorted(glob.glob(os.path.join(DIR, '**', '*.html'), recursive=True))
n_links = 0
for p in htmls:
    rel = os.path.relpath(p, DIR); s = open(p, encoding='utf8').read()
    if '�' in s: erros.append((rel, 'U+FFFD'))
    m = NAV.search(s)
    if not m: erros.append((rel, 'sem <nav>')); continue
    ativos = len(re.findall(r'bg-red-800 text-white|class="current"', m.group(0)))
    if ativos != 1 and rel != 'index.html': erros.append((rel, f'{ativos} links ativos na nav'))
    for h in re.findall(r'href="([^"]+)"', s):
        if h.startswith(('http', '#', 'mailto:', 'data:')): continue
        alvo = os.path.normpath(os.path.join(os.path.dirname(p), unquote(h.split('#')[0])))
        n_links += 1
        if not os.path.exists(alvo): erros.append((rel, 'link quebrado: ' + h))
print(f'{len(htmls)} HTMLs, {n_links} links relativos conferidos')
# notas
todos = {os.path.basename(p) for p in htmls}
n_md = 0
for p in glob.glob(os.path.join(RAIZ, '**', '*.md'), recursive=True):
    if '/node_modules/' in p or '/ferramentas/' in p: continue
    s = open(p, encoding='utf8').read(); r = os.path.relpath(p, RAIZ)
    for m in re.finditer(r'aulas-html/([A-Za-z0-9_./-]+\.html)', s):
        n_md += 1
        if not os.path.exists(os.path.join(DIR, m.group(1))): erros.append((r, 'caminho inexistente: aulas-html/' + m.group(1)))
    for m in re.finditer(r'(?<![A-Za-z0-9_./-])([a-z0-9]+(?:-[a-z0-9]+)+\.html)', s):
        n_md += 1
        if m.group(1) not in todos and not re.search(r'aulas-html/[^\s]*' + re.escape(m.group(1)), s): erros.append((r, 'nome de HTML inexistente: ' + m.group(1)))
print(f'{n_md} citacoes de HTML em notas conferidas (caminho e nome solto)')
print('PROBLEMAS:' if erros else 'sem problemas')
for e in erros[:60]: print('  ', e)
sys.exit(1 if erros else 0)
