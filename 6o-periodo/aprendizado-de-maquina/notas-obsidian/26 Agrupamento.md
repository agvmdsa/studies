**Anterior:** [[25 Backpropagation]] *(a Aula 23 ainda não tem nota nesta vault)*

# Agrupamento (clustering) e k-means

Esta aula muda de assunto: sai das redes neurais (aprendizado **supervisionado**) e entra no aprendizado **não supervisionado**. Em vez de aprender a prever um rótulo, o objetivo é **formar grupos a partir dos exemplos, sem rótulos**. O fio da aula é: **o que é agrupar** (e como medir "parecido" com uma distância), **o algoritmo k-means** (atribuir ao centróide mais próximo, atualizar o centróide como média), **como escolher k** (WCSS e método do cotovelo) e **como avaliar os grupos** (distância intra e inter-cluster, single e complete linkage, largura de silhueta). Os slides trazem 5 exercícios numéricos (4 de k-means/WCSS e 1 de silhueta) e um exercício de código com o dataset Wine.

> [!warning] Cálculo à mão
> A AV2 (02/12) é prova escrita presencial, papel e caneta (Plano de Ensino). Segundo o relato do usuário, o professor disse que a prova vai de Perceptron em diante e enviou duas listas de treino (Lista 5: Perceptron e MLP; Lista 6: Agrupamento). **Quais contas caem não foi confirmado.** Os exercícios do slide (centróides, atribuição por distância ao quadrado, WCSS, silhueta de um ponto) são o candidato mais óbvio; treine-os até sair no automático.

> [!note] Sobre o slide desta aula
> O arquivo se chama *"Aula 26 - AM - Agrupamento"*, tem 40 slides e a capa diz **"2026 | Novembro"**. Os exercícios dos slides 19, 20, 25, 26 e 37 estão resolvidos abaixo; os números foram conferidos por uma simulação independente (Python, frações exatas). O que não está nos slides vem marcado como *(complemento)*.

## Clustering (slide 3)

<mark style="background:#b9f6ca">Agrupamento consiste em formar grupos a partir dos exemplos e sem rótulos</mark>. É uma tarefa do paradigma de aprendizado não supervisionado: os dados só têm atributos, ninguém informa a "resposta certa". O slide dá três fatos:

- <mark style="background:#ff8a80">Cada algoritmo de agrupamento tem um viés diferente e forma agrupamentos diferentes</mark>: não há "o" agrupamento correto dos mesmos dados.
- A tarefa também é conhecida como <mark style="background:#b9f6ca">quantização de vetores</mark> (cada vetor é substituído pelo representante do seu grupo).
- Ligação com a Aula 14 e a Aula 15: lá havia rótulo (classificação e regressão); aqui não.

## O problema de agrupamento (slides 4 a 8)

<mark style="background:#b9f6ca">Dado um conjunto de pontos, com uma noção de distância entre eles, agrupe os pontos em um número determinado de clusters de modo que membros do mesmo cluster sejam próximos e membros de clusters diferentes sejam dissimilares</mark>. Geralmente os pontos estão em um espaço de alta dimensão e a similaridade é definida por uma **medida de distância**. Exemplos do slide 4: **euclidiana, cosseno, Jaccard e distância de edição**.

*(Complemento, só nomes no slide)*: cosseno compara o ângulo entre vetores (1 − cos); Jaccard compara conjuntos (1 − |interseção| / |união|); edição conta inserções, remoções e trocas de letra entre textos.

**Classificação x agrupamento (slide 5).** Classificação tem rótulos no treino e prevê o rótulo de pontos novos; agrupamento não tem rótulos e descobre a estrutura. Classificar tarefas é pergunta clássica de prova (spam com e-mails já rotulados = classificação; clientes com o mesmo comportamento sem rótulo = agrupamento).

**Exemplo do Spotify (slide 6).** Pense num espaço com **uma dimensão para cada usuário**. Uma música é o ponto $(x_1, \dots, x_d)$ com $x_i = 1$ se, e somente se, o $i$-ésimo usuário a ouviu. Para o Spotify esse espaço teria centenas de milhões de dimensões. A tarefa é achar clusters de músicas ouvidas por públicos parecidos.

**Aplicações (slide 8).** Quando não se conhece a classe dos exemplos: identificar clientes com o mesmo comportamento; criar uma taxonomia entre os elementos; reduzir a quantidade de cores de uma imagem; identificar características redundantes em um problema de classificação; agrupar usuários pelo mesmo interesse (livros, música).

## Hard ou fuzzy (slides 9 e 10)

- <mark style="background:#b9f6ca">Hard (rígido): cada exemplo pertence a um único grupo</mark>.
- <mark style="background:#b9f6ca">Fuzzy (nebuloso): cada exemplo pertence a todos os grupos, cada um com um grau de pertinência</mark>.
- Conversão fuzzy para hard: atribuir o exemplo ao grupo de **maior** pertinência.

**Exemplo "pessoas altas" (slide 10).** Em hard, 1,80 m pertenceria 100% ao conjunto e 1,60 m não pertenceria. Em fuzzy, 1,80 m teria grau 0,9 e 1,60 m teria grau 0,4: transição gradual e mais realista.

> [!warning] Empate e perda de informação *(complemento)*
> Se dois grupos empatam no maior grau (0,45 e 0,45), a regra "maior pertinência" é ambígua e é preciso um desempate (por exemplo, menor índice). E, depois da conversão, pertinências 0,40 e 0,80 aparecem do mesmo jeito: perde-se o **grau de certeza**.

## Agrupar é fácil? A maldição da dimensionalidade (slide 11)

Agrupar em duas dimensões e com poucos dados parece fácil, e <mark style="background:#ff8a80">na maioria dos casos as aparências enganam</mark>: muitas aplicações têm 10, ou até 10.000 dimensões. <mark style="background:#ff8a80">Em espaços de alta dimensão, quase todos os pares de pontos estão muito distantes uns dos outros</mark>: é a **Maldição da Dimensionalidade**.

*(Complemento, conta de ilustração)*: a distância euclidiana entre $(0,\dots,0)$ e $(1,\dots,1)$ em $d$ dimensões é $\sqrt{d}$: 1,41 para $d=2$; 3,16 para $d=10$; 10 para $d=100$; 100 para $d=10.000$. O mesmo fenômeno atrapalha o KNN da Aula 15.

## Principais algoritmos (slide 12)

k-médias (k-means); k-medóides; hierárquico (aglomerativo e divisivo); SOM (uma rede neural). A aula aprofunda só o k-means. *(Complemento)*: k-medóides usa um ponto real do conjunto como representante; o aglomerativo junta grupos de baixo para cima e o divisivo divide de cima para baixo.

## k-means (slides 13 a 18)

<mark style="background:#b9f6ca">O k-means (k-médias, nuvens móveis, algoritmo de Lloyd) usa o centróide, o representante de um grupo, e busca os centros que minimizam a soma dos quadrados das distâncias de cada ponto ao seu centro</mark>, dados o espaço (distância euclidiana) e o número de clusters $k$. O slide faz uma ressalva: <mark style="background:#ff8a80">o k-means é uma formulação do problema, não um algoritmo</mark>; o algoritmo (de Lloyd) é uma forma iterativa de resolvê-la.

**Algoritmo (slide 14).** Entrada: $k$ e o conjunto $X = \{x_1,\dots,x_n\}$. Saída: o vetor $g$ com o grupo de cada exemplo.

1. Escolha, do conjunto de treino, $k$ centróides aleatórios.
2. **Enquanto** algum exemplo trocou de grupo:
   - para cada exemplo $x_i$: atribua $x_i$ ao centróide mais próximo e verifique se o grupo novo é o mesmo do anterior;
   - para cada centróide $z_j$: calcule-o como a **média** de todos os elementos do grupo.
3. Retorne $g$.

**Condições de parada (slide 17).** <mark style="background:#80d8ff">Quando não há mudança de grupo</mark>, ou quando se atinge um erro mínimo entre os centróides e os exemplos (aí é a quantização de vetores). **Centróides iniciais:** $k$ exemplos do treino aleatórios **sem repetição**, ou $k$ vetores aleatórios, ou uma estratégia determinística (garante sempre o mesmo resultado final).

**Centróide mais próximo (slide 18).** É o de menor distância. A distância euclidiana entre $x_i$ e $y_i$ em $d$ dimensões é $d(x,y)=\sqrt{\sum_{i=1}^{d}(y_i-x_i)^2}$. <mark style="background:#b9f6ca">Cada distância define uma forma de atualizar o centróide; com a euclidiana, a média dos elementos do grupo é o centróide que minimiza a distância aos elementos do grupo</mark>.

> [!tip] Distância ao quadrado
> Os exercícios mandam usar a distância **ao quadrado**: a raiz é crescente, então a ordem dos centróides (o mais próximo) não muda e a conta fica mais curta.

> [!warning] Empate e contagem de iterações *(complemento, convenção usada na Lista 6)*
> Se um ponto empata entre dois centróides, vai para o de **menor índice**. A iteração que só confirma que ninguém trocou de grupo **conta** no total de iterações.

## Exercícios 1 e 2 (slides 19 e 20)

**Exercício 1 (slide 19).** Grupo A: $P_1=(1,2)$, $P_2=(3,4)$, $P_3=(5,0)$. Grupo B: $P_4=(8,8)$, $P_5=(10,6)$. Calcule o centróide de cada grupo. Um novo ponto $P_6=(4,3)$ chegou: de qual centróide está mais próximo?

> [!example]- Solução do Exercício 1
> $z_A = \left(\frac{1+3+5}{3}, \frac{2+4+0}{3}\right) = (3,\,2)$ e $z_B = \left(\frac{8+10}{2}, \frac{8+6}{2}\right) = (9,\,7)$.
>
> Para $P_6=(4,3)$: $d^2(P_6,z_A) = (4-3)^2+(3-2)^2 = 2$ e $d^2(P_6,z_B) = (4-9)^2+(3-7)^2 = 41$. Como $2 < 41$, **$P_6$ pertence ao grupo A** (distâncias reais: 1,41 contra 6,40).

**Exercício 2 (slide 20).** Pontos $P_1=(1,1)$, $P_2=(2,3)$, $P_3=(6,5)$, $P_4=(7,7)$, $P_5=(3,2)$; centróides iniciais $z_1=(2,2)$ e $z_2=(7,6)$. Atribua com a distância ao quadrado, recalcule os centróides e diga se o algoritmo continua ou para.

> [!example]- Solução do Exercício 2
> | Ponto | $d^2$ a $z_1=(2,2)$ | $d^2$ a $z_2=(7,6)$ | Grupo |
> |---|---|---|---|
> | $P_1=(1,1)$ | 2 | 61 | 1 |
> | $P_2=(2,3)$ | 1 | 34 | 1 |
> | $P_3=(6,5)$ | 25 | 2 | 2 |
> | $P_4=(7,7)$ | 50 | 1 | 2 |
> | $P_5=(3,2)$ | 1 | 32 | 1 |
>
> Grupo 1 = {P1, P2, P5}: média $\left(\frac{1+2+3}{3},\frac{1+3+2}{3}\right) = (2,2)$ (**não mudou**). Grupo 2 = {P3, P4}: média $(6{,}5;\,6)$ (**mudou** de $(7,6)$).
>
> Reatribuindo com $z_1=(2,2)$ e $z_2=(6{,}5;\,6)$: os $d^2$ ao centróide 2 passam a 55,25; 29,25; 1,25; 1,25; 28,25, e ao 1 continuam 2; 1; 25; 50; 1. **Ninguém troca de grupo**, então o algoritmo **para** (2 iterações, contando a que só confirma). WCSS final $= 4 + 2{,}5 = 6{,}5$.

## Qual é o valor de k? WCSS e cotovelo (slides 21 a 27)

<mark style="background:#b9f6ca">WCSS (within-cluster sum of squares) é a soma das distâncias quadráticas entre cada ponto e o centróide do cluster ao qual pertence</mark>:

$$\text{WCSS} = \sum_{i=1}^{k}\sum_{x\in C_i}\lVert x-\mu_i\rVert^2$$

com $C_i$ o conjunto de pontos do cluster $i$ e $\mu_i$ o seu centróide. <mark style="background:#ff8a80">À medida que k aumenta, o WCSS sempre diminui</mark>: mais centróides deixam os pontos mais perto de algum deles. Nos extremos: **$k=1$** tem um único cluster e WCSS muito alto; **$k=n$** faz cada ponto ser seu próprio cluster e o WCSS vai a **0**.

<mark style="background:#b9f6ca">Método do cotovelo: no gráfico WCSS x k, o ponto onde a curva dobra é o k que equilibra qualidade e simplicidade</mark>. Nos primeiros incrementos de k o WCSS cai muito; depois cada cluster extra dá só ganhos marginais.

**Exemplo do slide 24 (e-commerce).** Com k=2 já se separa quem compra barato de quem compra caro; com k=3 descobre-se um grupo intermediário; com k=4 ou 5 os clusters extras são variações pequenas e a interpretação perde sentido. Nesse caso o cotovelo pode estar em k=3.

**Limitações (slide 27).** <mark style="background:#ff8a80">A localização do cotovelo pode ser subjetiva</mark> (em alguns conjuntos a curva não tem ponto de dobra claro) e nem sempre o k escolhido pelo cotovelo coincide com a estrutura real dos dados.

## Exercícios 3 e 4 (slides 25 e 26)

**Exercício 3 (slide 25).** Pontos $P_1=(1,2)$, $P_2=(2,2)$, $P_3=(3,3)$, $P_4=(8,8)$, $P_5=(9,8)$, com k=2 e clusters {P1, P2, P3} e {P4, P5} *(o slide escreve "P4,P5P": erro de digitação)*. Calcule os centróides, as distâncias quadráticas, o WCSS e diga o que acontece com o WCSS se k passar a 3.

> [!example]- Solução do Exercício 3
> Centróides: $\mu_1 = \left(\frac{1+2+3}{3},\frac{2+2+3}{3}\right) = (2;\,2{,}33)$ e $\mu_2 = (8{,}5;\,8)$.
>
> | Ponto | $\lVert x-\mu\rVert^2$ |
> |---|---|
> | $P_1$ | $1 + 0{,}111 = 1{,}111$ |
> | $P_2$ | $0 + 0{,}111 = 0{,}111$ |
> | $P_3$ | $1 + 0{,}444 = 1{,}444$ |
> | $P_4$ | $0{,}25$ |
> | $P_5$ | $0{,}25$ |
>
> **WCSS $= 1{,}111+0{,}111+1{,}444+0{,}25+0{,}25 = 3{,}167$** ($=19/6$).
>
> Com k=3 o WCSS **não aumenta**: com a divisão {P1, P2}, {P3}, {P4, P5} ele cai para 1,0 (0,5 + 0 + 0,5). Vale em geral que adicionar um cluster nunca piora o WCSS ótimo, e no limite k=n ele chega a 0.

**Exercício 4 (slide 26).** Oito clientes (compras por mês $x$, gasto médio em dezenas de R$ $y$): A(1,2), B(2,1), C(2,3), D(3,2), E(8,8), F(9,7), G(9,9), H(10,8). Centróides iniciais $z_1=A=(1,2)$ e $z_2=E=(8,8)$. Marque os pontos (quantos grupos se enxergam?), atribua por $d^2$, recalcule, repita, calcule o WCSS final e compare com k=1.

> [!example]- Solução do Exercício 4
> **A olho:** dois grupos (um perto de (2,2) e outro perto de (9,8)).
>
> **Iteração 1** (centróides (1,2) e (8,8)):
>
> | Cliente | $d^2$ a $z_1$ | $d^2$ a $z_2$ | Grupo |
> |---|---|---|---|
> | A (1,2) | 0 | 85 | 1 |
> | B (2,1) | 2 | 85 | 1 |
> | C (2,3) | 2 | 61 | 1 |
> | D (3,2) | 4 | 61 | 1 |
> | E (8,8) | 85 | 0 | 2 |
> | F (9,7) | 89 | 2 | 2 |
> | G (9,9) | 113 | 2 | 2 |
> | H (10,8) | 117 | 4 | 2 |
>
> Novos centróides: grupo 1 $=\left(\frac{1+2+2+3}{4},\frac{2+1+3+2}{4}\right)=(2,2)$; grupo 2 $=\left(\frac{8+9+9+10}{4},\frac{8+7+9+8}{4}\right)=(9,8)$.
>
> **Iteração 2** (centróides (2,2) e (9,8)): $d^2$ ao centróide do próprio grupo = 1; 1; 1; 1 (grupo 1) e 1; 1; 1; 1 (grupo 2); ao centróide do outro grupo, entre 72 e 100. **Ninguém trocou de grupo: o algoritmo para** (2 iterações, contando a que só confirma).
>
> **WCSS final:** grupo 1 (centróide (2,2)): A $=1$, B $=1$, C $=1$, D $=1$, total 4; grupo 2 (centróide (9,8)): E $=1$, F $=1$, G $=1$, H $=1$, total 4. **WCSS $=4+4=8$.**
>
> **k=1:** centróide $(5{,}5;\,5)$ e WCSS $=178$. Passar de k=1 para k=2 reduz o WCSS de 178 para 8 (queda de ~95%): é um cotovelo muito claro em k=2.

## k-means: vantagens e desvantagens (slide 28)

Vantagens: <mark style="background:#b9f6ca">simples, rápido e consome pouca memória (guarda apenas os centróides)</mark>. Desvantagens: <mark style="background:#ff8a80">resultados muito dependentes dos centróides iniciais</mark>, exige calcular as distâncias a cada iteração e **é preciso definir o número de grupos** antecipadamente. *(Complemento)*: por isso é comum rodar várias inicializações e ficar com a de menor WCSS.

## Análise de agrupamento: intra e inter-cluster (slides 29 a 33)

Definidos os clusters, a pergunta é se os objetos de um grupo são mesmo mais similares entre si do que aos de outro. A similaridade é uma distância; <mark style="background:#b9f6ca">uma boa partição minimiza a distância intra-cluster (entre elementos do mesmo grupo) e maximiza a distância inter-cluster (entre elementos de grupos distintos)</mark>.

**Distância entre dois clusters (slide 31).** Quatro possibilidades: distância **mínima**, distância **máxima**, distância **média do grupo** e distância **entre centroides**.

| Método | Definição | Vantagem | Desvantagem |
|---|---|---|---|
| **Single linkage** (vizinho mais próximo) | menor distância entre dois objetos, um de cada cluster | atua bem em clusters sem forma elíptica | sensível a ruídos e outliers |
| **Complete linkage** (vizinho mais distante) | maior distância entre dois objetos, um de cada cluster | menos sensível a ruídos e outliers | tende a definir clusters muito grandes |

## Largura de silhueta (slides 34 a 37)

Cada objeto $i$ recebe um valor $s(i)$ que mostra se ele está bem posicionado no cluster ou numa posição intermediária. Com $a_i$ a dissimilaridade média de $i$ em relação aos outros objetos do **seu** cluster e $b_i$ a dissimilaridade média de $i$ em relação aos objetos do cluster **vizinho mais próximo**:

$$s(i)=\frac{b_i-a_i}{\max(a_i,\,b_i)}, \qquad -1\le s(i)\le 1$$

- <mark style="background:#b9f6ca">Próximo de 1: o ponto está bem agrupado e distante de outros</mark>.
- <mark style="background:#ff8a80">Próximo de 0: o ponto está na fronteira entre clusters</mark>.
- <mark style="background:#ff8a80">Próximo de -1: o ponto pode estar no cluster errado</mark>.

**Exemplo do slide 36 (três clusters).** A figura do slide mostra um ponto $x_1$ do cluster $C_1$ com as distâncias escritas: até os outros dois pontos de $C_1$, 3 e 5; até os dois de $C_2$, 6 e 8; até os dois de $C_3$, 10 e 12 (valores lidos da imagem). Então:

$$a(x_1)=\frac{3+5}{2}=4,\qquad b(x_1)=\min\left(\frac{6+8}{2},\ \frac{10+12}{2}\right)=\min(7,\,11)=7,\qquad s(x_1)=\frac{7-4}{7}=\frac{3}{7}\approx 0{,}43$$

> [!warning] Pegadinha do $b_i$
> $b_i$ é a **menor** das médias por cluster (o vizinho mais próximo), não a média de todos os pontos dos outros clusters: misturar $C_2$ e $C_3$ daria $(6+8+10+12)/4=9$ e $s\approx 0{,}56$, que está errado. *(Complemento)*: $0{,}43$ é positivo mas longe de 1, um encaixe intermediário; o slide só descreve os extremos.

No scikit-learn (slide 36): `from sklearn.metrics import silhouette_samples, silhouette_score`; `clusterer = KMeans(n_clusters=3)`; `preds = clusterer.fit_predict(flores)`; `score = silhouette_score(flores, preds)` (a média das silhuetas dos pontos). *(Complemento)*: o `inertia_` do `KMeans` é o WCSS.

**Exercício de silhueta (slide 37).** Pontos $P_1=(1,1)$, $P_2=(2,1)$, $P_3=(2,2)$, $P_4=(8,8)$, $P_5=(9,8)$; clusters A = {P1, P2, P3} e B = {P4, P5}. Para $P_2=(2,1)$ calcule $a$, $b$ e $s$ e interprete.

> [!example]- Solução do exercício de silhueta
> $a = \frac{d(P_2,P_1)+d(P_2,P_3)}{2} = \frac{1+1}{2} = 1$.
>
> $b = \frac{d(P_2,P_4)+d(P_2,P_5)}{2} = \frac{\sqrt{85}+\sqrt{98}}{2} = \frac{9{,}2195+9{,}8995}{2} \approx 9{,}56$.
>
> $s(P_2) = \dfrac{9{,}56-1}{9{,}56} \approx \mathbf{0{,}895}$.
>
> **Interpretação:** muito perto de 1, então $P_2$ está bem agrupado e bem longe do outro cluster. (Os outros pontos do mesmo agrupamento têm silhuetas parecidas: 0,88; 0,86; 0,89; 0,90.)

## Exercício Wine (slide 38)

O slide propõe usar o dataset Wine e o k-means: carregar os dados com o sklearn; **tratar e normalizar** os dados; aplicar o k-means; usar o **método do cotovelo** para definir o k; visualizar os clusters num gráfico de dispersão; avaliar os clusters (silhueta e quais características definem os grupos). *(Complemento)*: normalizar importa porque atributos de escala grande (como prolina) dominariam a distância euclidiana. O gabarito animado das Listas 5 e 6 traz um código completo e comentado para este exercício (Lista 6, questão 18).

## Material interativo desta aula

Cada conceito tem uma página animada (passo a passo, com explorers) em `aulas-html/av2/`, ligadas pela barra lateral (seção *Aula 26 — Agrupamento*):

- `conceito-agrup-o-que-e.html` — o que é agrupamento, classificação x agrupamento, aplicações
- `conceito-agrup-distancia.html` — distância e similaridade, exemplo do Spotify
- `conceito-agrup-hard-fuzzy.html` — hard x fuzzy
- `conceito-agrup-dimensionalidade.html` — a maldição da dimensionalidade
- `conceito-kmeans-algoritmo.html` — o algoritmo k-means
- `conceito-kmeans-media-centroide.html` — por que a média é o centróide
- `conceito-kmeans-exemplos-slide.html` — os exercícios dos slides, animados
- `conceito-kmeans-wcss-cotovelo.html` — WCSS e método do cotovelo
- `conceito-agrup-linkage.html` — distância entre clusters (single e complete linkage)
- `conceito-agrup-silhueta.html` — largura de silhueta

Resumo A4: `cheatsheet-agrupamento.html`. Gabaritos com passo a passo animado das listas do professor (seção *Gabaritos animados*): `gabarito-lista5-a.html` a `gabarito-lista5-h.html` (Lista 5, Perceptron e MLP) e `gabarito-lista6-a.html` a `gabarito-lista6-d.html` (Lista 6, Agrupamento).

## Referências

- Slide oficial: `Slides 2026.2/[CESAR School] - AM - Aula 26 - Agrupamento.pptx` (cópia local, se já copiada; a capa diz "2026 | Novembro").
- CARVALHO, André et al. *Inteligência Artificial: uma abordagem de aprendizado de máquina*. LTC, 2011 (bibliografia do slide).
- Complementos desta nota (marcados *(complemento)*): definições curtas de cosseno, Jaccard e edição; conta de $\sqrt{d}$ na maldição da dimensionalidade; explicações de k-medóides e hierárquicos; empate e contagem de iterações; várias inicializações. São conhecimento consolidado da área, **não verificados online nesta sessão**.

---
**Próxima:** (a definir — conferir o slide real da próxima aula antes de assumir o conteúdo)
