import json, re, sys
VAULT='/Users/agvms/Library/Mobile Documents/com~apple~CloudDocs/ObsidianVault/Machine Learning'
nav=re.search(r'<nav.*?</nav>', open(VAULT+'/aulas-html/av1/parte1/gabarito-av1-q1.html',encoding='utf8').read(), re.S).group(0)
C=json.load(open('/tmp/tabelas-work/t2/consts.json',encoding='utf8'))
lib=open('/tmp/tabelas-work/t2/lib.jsx',encoding='utf8').read()
HEAD='''<!DOCTYPE html>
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
</head>
<body class="bg-neutral-50 text-neutral-900">
'''
for name,title,src in [('ler-tabela-arvore','Como ler a tabela de dados da árvore de decisão','arvore.jsx'),('ler-tabela-validacao','Como ler a tabela de estratégias de validação','validacao.jsx')]:
    page=open('/tmp/tabelas-work/t2/'+src,encoding='utf8').read()
    script='// Constantes calculadas em Python com frações exatas (consts.py); o código abaixo recalcula e confere.\nconst C = '+json.dumps(C,ensure_ascii=False)+';\n'+lib+'\n'+page
    open('/tmp/tabelas-work/t2/'+name+'.jsx','w',encoding='utf8').write(script)
    html=HEAD%title+nav+'\n\n<div class="ml-52">\n<div id="root"></div>\n</div>\n\n<script type="text/babel">\n'+script+'\n</script>\n</body>\n</html>\n'
    open('/tmp/tabelas-out/'+name+'.html','w',encoding='utf8').write(html)
    print(name, len(html))
