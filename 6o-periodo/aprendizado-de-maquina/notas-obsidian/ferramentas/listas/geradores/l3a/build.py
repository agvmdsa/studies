import re, json
V = "/Users/agvms/Library/Mobile Documents/com~apple~CloudDocs/ObsidianVault/Machine Learning/"
pat = open(V + "aulas-html/av2/gabarito-lista5-f.html", encoding="utf8").read()
head = pat[:pat.find("</head>")]
head = re.sub(r"<title>.*?</title>", "<title>Gabarito animado — Lista 3 · Questões 1 a 15 (Árvores de decisão)</title>", head, flags=re.S)
if 'name="viewport"' not in head: head = head.replace('<meta charset="UTF-8">', '<meta charset="UTF-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">')
nav = re.search(r"<nav.*?</nav>", open(V + "aulas-html/av1/parte1/gabarito-av1-q1.html", encoding="utf8").read(), re.S).group(0)
D = json.load(open("data.json", encoding="utf8"))
js = "// ===================== DADOS (calc.py, frações exatas) =====================\nconst D = " + json.dumps(D, ensure_ascii=False) + ";\n\n"
script = js + open("lib.jsx", encoding="utf8").read() + "\n\n" + open("page.jsx", encoding="utf8").read()
html = head + "</head>\n<body class=\"bg-neutral-50 text-neutral-900\">\n\n" + nav + "\n\n<div class=\"ml-52\">\n<div id=\"root\"></div>\n</div>\n\n<script type=\"text/babel\">\n" + script + "\n</script>\n\n</body>\n</html>\n"
open("/tmp/listas-out/gabarito-lista3-a.html", "w", encoding="utf8").write(html)
open("page.full.jsx", "w", encoding="utf8").write(script)
print(len(html), "bytes")
