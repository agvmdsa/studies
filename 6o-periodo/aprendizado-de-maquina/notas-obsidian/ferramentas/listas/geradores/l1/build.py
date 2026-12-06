import json, re
V = "/Users/agvms/Library/Mobile Documents/com~apple~CloudDocs/ObsidianVault/Machine Learning/aulas-html/av1/parte1/gabarito-av1-q1.html"
nav = re.search(r'<nav.*?</nav>', open(V, encoding='utf8').read(), re.S).group(0)
data = json.load(open('/tmp/listas-work/l1/data.json'))
jsx = open('/tmp/listas-work/l1/page.jsx', encoding='utf8').read().replace('/*__DATA__*/null', json.dumps(data, ensure_ascii=False))
html = f'''<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Gabarito animado — Lista de Exercícios 1 (KNN)</title>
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
<!-- gerado: agente lista1 (KNN) -->
{nav}

<div class="ml-52">
<div id="root"></div>
</div>

<script type="text/babel">
{jsx}
</script>
</body>
</html>
'''
open('/tmp/listas-out/gabarito-lista1.html', 'w', encoding='utf8').write(html)
print('ok', len(html), 'bytes')
