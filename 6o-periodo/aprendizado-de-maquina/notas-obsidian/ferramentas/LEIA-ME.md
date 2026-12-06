# ferramentas/

Scripts do material de estudo. `/tmp` é apagado entre sessões, então o que importa mora aqui.

## Organização dos HTMLs (2026-12-01)
`aulas-html/` tem uma subpasta por prova: `av1/parte1`, `av1/parte2`, `av2`, mais `index.html` na raiz e em cada prova.

- `sidebar_dados.json`: **fonte única** das provas, das seções e dos rótulos da barra lateral (e de qual pasta cada página mora).
- `sync_sidebar.py`: regenera a barra lateral de todos os HTMLs (links relativos; mostra a prova da página, a página atual destacada e as outras provas). `python3 -I ferramentas/sync_sidebar.py [--dry]`.
- `gerar_indices.py`: gera `index.html` da raiz e de cada prova (escopo, formato, o que caiu, ordem de estudo, lacunas). O texto de cada prova fica no dicionário `INFO` do script.
- `verificar_links.py`: confere todos os links relativos dos HTMLs e das notas e a integridade da barra lateral. Rode depois de qualquer mudança.
- `reorganizar_html.py`: moveu os 117 HTMLs da pasta plana para as pastas por prova (já executado; `--refs` reescreveu as citações nas notas). `mapa-reorganizacao-2026-12-01.json` guarda antigo → novo.
- `backups/aulas-html-antes-da-reorganizacao-2026-12-01.tar.gz`: a pasta plana original. Para desfazer: apagar `aulas-html/` e extrair o arquivo na raiz do vault.

### Para incluir uma página nova
1. Salve o HTML na pasta da prova. 2. Acrescente `["nome-sem-html", "rótulo"]` na seção certa de `sidebar_dados.json`. 3. `python3 -I ferramentas/gerar_indices.py && python3 -I ferramentas/sync_sidebar.py && python3 -I ferramentas/verificar_links.py`.

## Geração do material da AV1 Parte 1 (2026-11-21)
- `av1p1/extract_pptx.py`: extrai o texto de um `.pptx` (lê o XML). As fórmulas dos slides são imagens: `unzip` do `.pptx` e abrir `ppt/media/*`.
- `av1p1/verificacao-q1-q2-q3/`: Python com frações exatas que confere Q1, Q2 e Q3 da prova (e das versões A e B).
- `av1p1/arvore-gini/`, `av1p1/metricas/`, `av1p1/treinos-simulado-cheatsheet/`: geradores e verificadores dos HTMLs de árvore, métricas e treinos. Os caminhos de entrada e saída apontam para `/tmp/...` e para a antiga pasta plana; ajuste antes de rodar.

## Gabaritos da AV1 Parte 2 (2026-12-01)
`av1p2/` guarda os geradores e verificadores dos três gabaritos (`q1-verify/`, `parte2-build/`, `q3-work/`). Os HTMLs finais estão em `aulas-html/av1/parte2/gabarito-av1p2-q1|q2|q3.html`. Os caminhos internos apontam para `/tmp/parte2-out`; ajuste antes de rodar.

## Tamanho da letra (2026-12-05)
`sync_sidebar.py` também aplica a fonte em todas as páginas: troca tamanhos em px por rem, insere em `<head>` o bloco `<!-- ml-fonte:inicio -->…<!-- ml-fonte:fim -->` (base 118,75%, ou seja 19px em vez de 16px; na impressão volta a 100%) e põe os botões **A− · A · A+** no topo da barra lateral, que ajustam de 87,5% a 175% e guardam a escolha no navegador. Para mudar o padrão, edite `FONTE_PADRAO`. Backup de antes: `backups/aulas-html-antes-da-fonte-2026-12-05.tar.gz`.

## Listas do professor (2026-12-05)
`listas/`: `pdftext.swift` e `pdfrender.swift` (extrair texto e renderizar páginas de PDF com o PDFKit do macOS), os textos extraídos `lista1.txt` a `lista4.txt` e as páginas em `listas/png/l1` a `l4`.
