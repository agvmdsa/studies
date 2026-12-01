import re,sys
PAT='/tmp/aulas-html-pre-reorg/gabarito-av1-q1.html'
src=open(PAT,encoding='utf8').read()
head=src[:src.index('<body')]
nav=re.search(r'<nav.*?</nav>',src,re.S).group(0)
head=head.replace('<title>Gabarito animado — AV1 Parte 1 · Q1</title>','<title>Gabarito animado — AV1 Parte 2 · Q1</title>')
assert 'AV1 Parte 2 · Q1' in head
body=open('script_body.jsx',encoding='utf8').read()
html=head+'<body class="bg-neutral-50 text-neutral-900">\n\n'+nav+'\n\n<div class="ml-52">\n<div id="root"></div>\n</div>\n\n<script type="text/babel">\n'+body+'</script>\n</body>\n</html>\n'
open('/tmp/parte2-out/gabarito-av1p2-q1.html','w',encoding='utf8').write(html)
print('ok',len(html),'bytes; U+FFFD:', '�' in html)
