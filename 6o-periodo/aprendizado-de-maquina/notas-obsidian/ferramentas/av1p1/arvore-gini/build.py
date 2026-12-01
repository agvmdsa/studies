import re,sys,os
VAULT="/Users/agvms/Library/Mobile Documents/com~apple~CloudDocs/ObsidianVault/Machine Learning/aulas-html"
B="/tmp/arvore-build"
ref=open(f"{VAULT}/gabarito-lista5-g.html",encoding="utf8").read()
nav=re.search(r'<nav.*?</nav>',ref,re.S).group(0).replace("bg-red-800 text-white","hover:bg-neutral-800")
assert "bg-red-800" not in nav
lib=open(f"{B}/lib.jsx",encoding="utf8").read()
PAGES={
 "conceito-arvore-estrutura":"Árvore de decisão: estrutura, nós, folhas e profundidade",
 "conceito-arvore-impureza-gini":"Árvore de decisão: impureza e coeficiente de Gini",
 "conceito-arvore-entropia-ganho":"Árvore de decisão: entropia e ganho de informação",
 "calculo-arvore-gini-completo":"Cálculo completo da árvore (Gini e entropia)",
 "gabarito-av1-q2":"Gabarito animado — AV1 Parte 1 · Questão 2 (árvore com Gini)",
}
only=sys.argv[1:] or list(PAGES)
for name in only:
    page=open(f"{B}/pages/{name}.jsx",encoding="utf8").read()
    html=f'''<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<title>{PAGES[name]}</title>
<script src="https://cdn.tailwindcss.com"></script>
<script src="https://unpkg.com/react@18/umd/react.development.js" crossorigin></script>
<script src="https://unpkg.com/react-dom@18/umd/react-dom.development.js" crossorigin></script>
<script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
<style>
  body {{ font-family: -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif; }}
  @keyframes fadein {{ from {{ opacity: 0; transform: translateY(6px); }} to {{ opacity: 1; transform: translateY(0); }} }}
  .fadein {{ animation: fadein .35s ease-out; }}
</style>
</head>
<body class="bg-neutral-50 text-neutral-900">

{nav}

<div class="ml-52">
<div id="root"></div>
</div>

<script type="text/babel">
{lib}
// ===================== PÁGINA: {name} =====================
{page}
ReactDOM.createRoot(document.getElementById("root")).render(<App />);
</script>

</body>
</html>
'''
    out=f"{B}/out/{name}.html"; os.makedirs(f"{B}/out",exist_ok=True)
    open(out,"w",encoding="utf8").write(html); print("gerado",out,len(html))
