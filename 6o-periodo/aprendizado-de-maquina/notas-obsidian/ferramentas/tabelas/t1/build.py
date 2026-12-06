import json, re, os
V = "/Users/agvms/Library/Mobile Documents/com~apple~CloudDocs/ObsidianVault/Machine Learning/aulas-html/"
nav = re.search(r"<nav.*?</nav>", open(V + "av1/parte1/gabarito-av1-q1.html", encoding="utf8").read(), re.S).group(0)
data = open("dados.json", encoding="utf8").read()
comum = open("comum.jsx", encoding="utf8").read()
HEAD = """<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>%s</title>
<script src="https://cdn.tailwindcss.com"></script>
<script src="https://unpkg.com/react@18/umd/react.development.js" crossorigin></script>
<script src="https://unpkg.com/react-dom@18/umd/react-dom.development.js" crossorigin></script>
<script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
<style>
  body { font-family: -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif; }
  @keyframes fadein { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
  .fadein { animation: fadein .35s ease-out; }
</style>
<!-- gerado: ler-tabela (numeros em dados.json, Python com fracoes exatas) -->
</head>
<body class="bg-neutral-50 text-neutral-900">
"""
for arq, titulo, jsx in [("ler-tabela-matriz-confusao.html", "Como ler a matriz de confusão do professor", "pagina1.jsx"),
                         ("ler-tabela-real-previsto.html", "Como ler as tabelas de regressão do professor", "pagina2.jsx")]:
    script = "const DATA = " + data + ";\n" + comum + "\n" + open(jsx, encoding="utf8").read()
    html = HEAD % titulo + nav + '\n\n<div class="ml-52">\n<div id="root"></div>\n</div>\n\n<script type="text/babel">\n' + script + "\n</script>\n</body>\n</html>\n"
    open("/tmp/tabelas-out/" + arq, "w", encoding="utf8").write(html)
    print(arq, len(html))
