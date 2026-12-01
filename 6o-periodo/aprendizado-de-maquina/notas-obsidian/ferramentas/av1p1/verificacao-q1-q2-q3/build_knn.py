import re, pathlib
V = pathlib.Path("/tmp/verify")
OUT = pathlib.Path("/Users/agvms/Library/Mobile Documents/com~apple~CloudDocs/ObsidianVault/Machine Learning/aulas-html")
src = (OUT / "calculo-backprop-completo.html").read_text(encoding="utf-8")
nav = re.search(r"<nav .*?</nav>", src, flags=re.S).group(0)
lib = (V / "knn_lib.jsx").read_text(encoding="utf-8")
pages = {
  "conceito-knn-distancia-normalizacao.html": ("KNN — distância e normalização", (V/"page_conceito.jsx").read_text(encoding="utf-8")),
  "calculo-knn-completo.html": ("KNN — o cálculo completo, passo a passo", (V/"page_calculo.jsx").read_text(encoding="utf-8")),
}
TPL = """<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<title>{title}</title>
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
{page}
</script>

</body>
</html>
"""
for name,(title,page) in pages.items():
    (OUT/name).write_text(TPL.format(title=title, nav=nav, lib=lib, page=page), encoding="utf-8")
    print("escrito", name, len((OUT/name).read_text(encoding="utf-8")))
