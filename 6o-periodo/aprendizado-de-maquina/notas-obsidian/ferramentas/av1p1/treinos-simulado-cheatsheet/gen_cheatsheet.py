from lib import *
from fractions import Fraction as F

body = []
body.append(box("def", "Resumo de <b>uma página</b> da AV1 Parte 1 (Aulas 02–07, foco em validação, árvore com Gini e métricas). Cada fórmula vem com <b>de onde pegar cada termo</b> e o <b>erro típico</b>. "
                "Etiquetas: " + src("slide") + " veio do slide do professor; " + src("comp") + " não está nos slides."))

# ---------------- 0. checklist ----------------
body.append('<section class="ex"><h2>0. Checklist de demonstração (o professor escreveu &ldquo;Não demonstrado como chegou a esta resposta!&rdquo;)</h2>'
            "<ol class='list-decimal pl-6 space-y-1 text-sm'>"
            "<li><b>Escreva a fórmula</b> antes de colocar números.</li>"
            "<li><b>Substitua</b> mostrando <i>de onde veio cada número</i> (&ldquo;VP = célula (B,B) = 9&rdquo;; &ldquo;n<sub>esq</sub> = 4 linhas com Chuva Fraca&rdquo;).</li>"
            "<li><b>Mostre a conta</b> (frações exatas ou 3–4 casas decimais; diga o arredondamento).</li>"
            "<li><b>Interprete</b> em uma frase (&ldquo;recall baixo = muitos falsos negativos&rdquo;).</li>"
            "<li>Em <b>V/F</b>: faça o cálculo <b>de cada afirmativa</b>, inclusive das falsas, e então escolha A–E.</li>"
            "<li><b>Declare suas escolhas</b> quando o enunciado não define: desvio amostral (÷ N−1) ou populacional (÷ N); divisão <b>binária ou múltipla</b>; qual classe é a positiva; qual eixo da matriz é o real. " + src("comp") + "</li>"
            "<li>Releia as palavras-armadilha: <b>pois, por isso, sempre, todo, obrigatório, independentemente</b> (um número certo com explicação errada = falsa).</li></ol></section>")

# ---------------- 1. validação ----------------
body.append('<section class="ex"><h2>1. Validação (Aula 04)</h2>'
            + table(["Método", "Como funciona", "Viés", "Variância", "Custo", "Quando usar"], [
                ["Hold-out", "1 divisão aleatória (treino/validação/teste; ex.: 70/15/15)", "Médio", "Alta", "Baixo", "Muitos dados"],
                ["Hold-out repetido", "várias divisões; média das métricas", "—", "Menor que 1 divisão", "Médio", "Reduzir a sorte do sorteio"],
                ["K-Fold", "k grupos; cada um é validação 1 vez; k iterações; média", "Baixo", "Média", "Médio", "Padrão (k = 5 ou 10)"],
                ["Leave-One-Out", "K-Fold com k = N", "Baixo", "Alta", "Alto (N modelos)", "Datasets muito pequenos"],
                ["Estratificado", "mantém a proporção das classes em cada subconjunto", "—", "—", "—", "Classes desbalanceadas"],
                ["Temporal (TimeSeriesSplit)", "treino no passado, teste no futuro; sem embaralhar", "—", "—", "—", "Dados com ordem temporal"],
            ]) + f"<p class='text-xs'>{src('slide','slides 4–18 e 28')}. Linhas de hold-out repetido, estratificado e temporal: viés/variância/custo não constam na tabela do slide (campos &ldquo;—&rdquo;).</p>"
            + box("form", "<b>Média</b> = Σx ÷ N · <b>Amplitude</b> = máx − mín · <b>Desvio</b> = √[ Σ(x − média)² ÷ (N−1) ] (amostral, calculadora) ou ÷ N (<span class='code'>np.std</span> do slide 15) " + src("comp"))
            + table(["Termo", "De onde pegar", "Erro típico"], [
                ["x", "cada acurácia da tabela do enunciado (uma por execução ou fold)", "misturar hold-out único com repetido"],
                ["N", "número de execuções (5 execuções → N = 5; k = 5 folds → N = 5)", "usar o nº de registros do dataset"],
                ["Nº de modelos", "hold-out: 1 · k-fold: k · LOO: N registros", "dizer que LOO treina 1 modelo"],
                ["Tamanho do teste", "% de teste × total (30% de 30 ≈ 9)", "esquecer que cada registro vale 1/teste de acurácia"],
            ])
            + box("warn", "Hold-out único com <b>evento raro</b> e <b>teste pequeno</b> não é confiável: uma divisão, alta variância, acurácia engana. Não normalize/ajuste nada com dados de teste: <b>vazamento</b> (ajuste scaler só no treino, slide 19). k pequeno → maior viés; k grande → maior custo (slide 14).")
            + box("def", "Escolha rápida (slide 28): classificação balanceada → hold-out/k-fold · desbalanceada → estratificado · regressão → hold-out/k-fold (estratificar por bins se y assimétrico) · muito pequeno → LOO · temporal → TimeSeriesSplit sem embaralhar.")
            + "</section>")

# ---------------- 2. árvore ----------------
exemplo = [("Sim",) * 4 + ("Não",) * 2]
body.append('<section class="ex"><h2>2. Árvore de decisão com Gini (Aula 07)</h2>'
            + box("form", "<b>Gini do nó</b> = 1 − Σ p<sub>i</sub>² " + src("slide", "slide 35") +
                  "<br><b>Gini da divisão</b> = (n<sub>esq</sub>/n)·Gini<sub>esq</sub> + (n<sub>dir</sub>/n)·Gini<sub>dir</sub> " + src("slide", "slide 35") +
                  "; com k ramos: Σ (n<sub>v</sub>/n)·Gini<sub>v</sub> " + src("comp") +
                  "<br><b>Entropia</b> H(S) = − Σ p<sub>i</sub> log₂ p<sub>i</sub> " + src("slide", "slide 24") +
                  "<br><b>Ganho</b>(S, A) = H(S) − Σ (|S<sub>v</sub>|/|S|)·H(S<sub>v</sub>) " + src("slide", "slide 32"))
            + table(["Termo", "De onde pegar", "Erro típico"], [
                ["p<sub>i</sub>", "contagem da classe i no <b>nó</b> ÷ n do nó", "dividir pelo total do dataset"],
                ["n<sub>v</sub>", "linhas do nó que têm o valor v do atributo", "contar o dataset inteiro"],
                ["n", "linhas do nó que está sendo dividido (não o dataset)", "usar o n da raiz em nós internos"],
                ["Gini<sub>v</sub>", "Gini do <b>ramo</b>, só com as linhas do ramo", "usar o Gini do pai"],
                ["Escolha", "<b>menor</b> Gini ponderado (ou <b>maior</b> ganho de informação)", "escolher o maior Gini"],
            ])
            + "<p class='text-sm font-bold mt-3'>Algoritmo (slide 12):</p><ol class='list-decimal pl-6 text-sm'>"
              "<li>Calcule o Gini do nó. Se for 0, é folha.</li><li>Para cada atributo, calcule o Gini ponderado dos ramos.</li><li>Escolha o menor e divida.</li><li>Repita em cada ramo impuro; pare quando for puro ou não houver atributo que reduza a impureza.</li></ol>"
            + box("def", "Gini vai de 0 (puro) a 0,5 (2 classes 50/50) " + src("comp") + "; entropia vai de 0 a log₂(c) (1 para 2 classes), slide 24. Em geral Gini e entropia dão árvores muito parecidas (slide 41).")
            + box("warn", "<b>Contagem</b>: nó = qualquer caixa; folha = sem filhos; profundidade = nº de decisões até a folha mais funda (slide 7). folhas = 1 + Σ(b−1) por nó interno com b filhos " + src("comp") +
                  ". <b>Divisão binária × múltipla</b> muda os totais: declare a escolha e veja qual alternativa A–E fecha. Folha impura (atributos acabaram) prevê a <b>classe majoritária</b>.")
            + box("warn", "Profundidade limitada: nós do último nível viram folha com a maioria; a acurácia de treino pode cair. Árvores profundas = superfície fragmentada e overfitting (slide 42).")
            + "</section>")

# ---------------- 3. métricas ----------------
vp, fn, fp, vn = 4, 1, 2, 5
P = F(vp, vp + fp); R = F(vp, vp + fn); F1 = 2 * P * R / (P + R)
assert F1 == F(8, 11)
body.append('<section class="ex"><h2>3. Métricas de classificação (Aula 05)</h2>'
            + table(["", "Previsto Positivo", "Previsto Negativo"], [["<b>Real Positivo</b>", "VP", "FN"], ["<b>Real Negativo</b>", "FP", "VN"]])
            + box("form", "Acurácia = (VP+VN) ÷ total · Precisão = VP ÷ (VP+FP) · Recall = VP ÷ (VP+FN) · Especificidade = VN ÷ (VN+FP) · F1 = 2PR ÷ (P+R) " + src("slide", "slides 13–20") +
                  f"<br>Exemplo: VP={vp}, FN={fn}, FP={fp}, VN={vn} → P = {fr(P)} ≈ {dec(P,3)}; R = {fr(R)} = {dec(R,3)}; F1 = {fr(F1)} ≈ {dec(F1,3)}; acurácia = {fr(F(vp+vn,12))} = {dec(F(vp+vn,12),3)}.")
            + table(["Quando usar", "Métrica", "Pista"], [
                ["Falso positivo é perigoso (spam: e-mail do chefe no lixo)", "Precisão", "olha a coluna Previsto Positivo"],
                ["Falso negativo é perigoso (câncer, fraude)", "Recall", "olha a linha Real Positivo"],
                ["FP e FN pesam igual", "F1", "média harmônica de P e R"],
                ["Não condenar inocente", "Especificidade", "olha a linha Real Negativo"],
            ])
            + "<p class='text-sm font-bold mt-3'>Multiclasse, uma classe i por vez (one-vs-rest, slide 23):</p>"
            + table(["Termo", "De onde pegar na matriz (linhas = real, colunas = previsto)"], [
                ["VP", "célula (i, i) da diagonal"], ["FP", "soma da <b>coluna</b> i, sem o VP"], ["FN", "soma da <b>linha</b> i, sem o VP"], ["VN", "todo o resto da matriz (nem linha nem coluna i)"],
                ["Acurácia", "soma da diagonal ÷ soma de todas as células"],
                ["Macro", "média simples entre as classes (classe pequena pesa igual)"],
                ["Weighted", "média ponderada pelo support (nº real da classe = soma da linha)"],
                ["Micro", "agrega todos os acertos globais; P = R = F1 = acurácia (slide 22)"],
            ])
            + box("warn", "Se a prova trouxer a matriz <b>transposta</b> (previsto nas linhas), FP e FN trocam. Recall ponderado <b>sempre</b> = acurácia; recall macro, em geral, não. " + src("comp") +
                  " Precisão = 0/0 quando o modelo nunca prevê a classe: <b>indefinida</b>, não zero; recall = 0/n = 0.")
            + box("warn", "<b>Desbalanceamento</b>: 679 A e 21 B, acertando só A, dá 97% de acurácia e recall de B = 0 (slide 15). Sempre olhe por classe.")
            + "</section>")

body.append(box("conn", "Para praticar com gabarito passo a passo: treino de validação, treino de árvore/Gini, treino de métricas e o simulado AV1 Parte 1 (arquivos <span class='code'>treino-av1p1-*.html</span> e <span class='code'>simulado-av1p1.html</span>)."))

write("cheatsheet-av1p1.html", page("Cheatsheet AV1 Parte 1 — Validação, Gini e Métricas", "Fórmulas, de onde pegar cada termo, erros típicos e checklist de demonstração", "".join(body), legend=False))
