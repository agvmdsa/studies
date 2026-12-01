#!/usr/bin/env python3
"""Move os HTMLs de aulas-html/ (pasta plana) para aulas-html/{av1/parte1,av1/parte2,av2}/.
Fonte da classificação: ferramentas/sidebar_dados.json. Uso:
  python3 -I ferramentas/reorganizar_html.py [--dry]      # move + reescreve links do corpo
  python3 -I ferramentas/reorganizar_html.py --refs [--dry] # reescreve citacoes aulas-html/NOME.html em .md/.py/.mjs
Desfazer: extrair ferramentas/backups/aulas-html-antes-da-reorganizacao-2026-12-01.tar.gz na raiz do vault."""
import json, os, re, sys, glob
RAIZ = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
DIR = os.path.join(RAIZ, 'aulas-html')
NAV = re.compile(r'<nav.*?</nav>', re.S)
dados = json.load(open(os.path.join(RAIZ, 'ferramentas', 'sidebar_dados.json'), encoding='utf8'))
destino = {l[0]: e['dir'] for e in dados['exams'] for s in e['sections'] for l in s['links']}
dry = '--dry' in sys.argv

def caminho_novo(nome): return os.path.join(DIR, destino[nome], nome + '.html')

def mover():
    planos = [f[:-5] for f in sorted(os.listdir(DIR)) if f.endswith('.html')]
    sem = [n for n in planos if n not in destino]
    assert not sem, f'HTMLs sem classificacao: {sem}'
    for n in planos:
        assert not os.path.exists(caminho_novo(n)), f'ja existe: {n}'
    # 1) reescreve links do corpo (usa posicao antiga e nova de cada pagina)
    pat = re.compile(r'href="([A-Za-z0-9_.-]+)\.html(#[^"]*)?"')
    n_links = 0
    conteudos = {}
    for n in planos:
        s = open(os.path.join(DIR, n + '.html'), encoding='utf8').read()
        m = NAV.search(s); a, b = (s[:m.start()], s[m.end():]) if m else (s, '')
        def troca(mm):
            nonlocal n_links
            alvo = mm.group(1)
            if alvo not in destino: return mm.group(0)
            n_links += 1
            rel = os.path.relpath(caminho_novo(alvo), os.path.dirname(caminho_novo(n))).replace(os.sep, '/')
            return f'href="{rel}{mm.group(2) or ""}"'
        b2 = pat.sub(troca, b); a2 = pat.sub(troca, a)
        conteudos[n] = (a2 + (m.group(0) if m else '') + b2)
    print(('[dry] ' if dry else '') + f'{len(planos)} paginas a mover; {n_links} links internos reescritos')
    if dry: return
    for n in planos:
        os.makedirs(os.path.dirname(caminho_novo(n)), exist_ok=True)
        open(caminho_novo(n), 'w', encoding='utf8').write(conteudos[n])
        os.remove(os.path.join(DIR, n + '.html'))
    mapa = {n + '.html': os.path.relpath(caminho_novo(n), DIR).replace(os.sep, '/') for n in planos}
    json.dump(mapa, open(os.path.join(RAIZ, 'ferramentas', 'mapa-reorganizacao-2026-12-01.json'), 'w', encoding='utf8'), ensure_ascii=False, indent=1)
    print('movidas; mapa salvo em ferramentas/mapa-reorganizacao-2026-12-01.json')

# notas que citam 'aulas-html/' sem caminho completo (nomes de arquivo soltos): pasta de cada uma
NOTA_PASTA = {'14 ': 'av1/parte2', '15 ': 'av1/parte2', '22 ': 'av2', '24 ': 'av2', '25 ': 'av2', '26 ': 'av2'}

def refs():
    pat = re.compile(r'aulas-html/([A-Za-z0-9_.-]+)\.html')
    total = 0; arqs = []
    for p in glob.glob(os.path.join(RAIZ, '**', '*'), recursive=True):
        if not os.path.isfile(p) or not p.endswith(('.md', '.py', '.mjs', '.js', '.txt')): continue
        if '/aulas-html/' in p or '/backups/' in p or '/node_modules/' in p: continue
        try: s = open(p, encoding='utf8').read()
        except Exception: continue
        def troca(m):
            if m.group(1) not in destino: return m.group(0)
            return f'aulas-html/{destino[m.group(1)]}/{m.group(1)}.html'
        s2 = pat.sub(troca, s)
        base = os.path.basename(p)
        pasta = NOTA_PASTA.get(next((k for k in NOTA_PASTA if base.startswith(k)), None))
        if pasta: s2 = s2.replace('`aulas-html/`', f'`aulas-html/{pasta}/`')
        if s2 != s:
            c = sum(1 for _ in pat.finditer(s)); total += c; arqs.append(os.path.relpath(p, RAIZ))
            if not dry: open(p, 'w', encoding='utf8').write(s2)
    print(('[dry] ' if dry else '') + f'{total} citacoes reescritas em {len(arqs)} arquivos:', arqs)

if '--refs' in sys.argv: refs()
else: mover()
