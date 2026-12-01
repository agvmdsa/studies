**Anterior:** [[02 Aprendizado Supervisionado]] · **Próxima:** [[04 Estratégias para treino e teste]]

# KNN (k-Nearest Neighbors)

O KNN responde à pergunta "como classificar uma amostra nova?" **olhando para os exemplos mais parecidos que já conhecemos**. Não há treino no sentido de ajustar parâmetros: guarda-se a base inteira e, na hora de prever, mede-se a **distância** da amostra nova a cada exemplo, escolhem-se os **k mais próximos** e eles **votam** (classificação) ou têm o valor **médio** calculado (regressão). A aula tem 26 slides; os cálculos estão nos slides 14 a 20. A capa diz "2026 | Agosto". Marco com *(complemento)* o que não está nos slides e com **erro de digitação do slide** o que encontrei de errado neles.

> [!tip] Onde isto cai
> O KNN é o modelo que o professor usa nos exercícios de avaliação da [[05 Avaliando modelos preditivos|Aula 05]] (slides 2, 11, 27 a 31). Saber calcular distância e votar à mão é pré-requisito para fazer a matriz de confusão desses exercícios.

## Aprendizado baseado em instâncias (slides 3 a 6)

O slide 6 contrasta duas famílias:

- **Paramétricos:** assumem que os dados são descritos por uma função com **número fixo de parâmetros** (guardam parâmetros e descartam os dados).
- **Não paramétricos (baseados em instâncias):** o aprendizado equivale a **armazenar os dados de treino**; instâncias de teste são classificadas usando instâncias de treino **semelhantes**.

O slide 4 mostra um conjunto onde **não é possível construir uma superfície de decisão linear**; o KNN lida com isso porque a fronteira nasce dos próprios vizinhos. O slide 7 propõe as três perguntas que a aula responde: *é razoável assumir que exemplos próximos são do mesmo grupo? quantos exemplos próximos decidem? como medir a proximidade?*

## O algoritmo (slides 8, 9 e 11)

<mark style="background:#b9f6ca">Armazene todos os exemplos com seus rótulos; para uma entrada nova, calcule a distância até todos, selecione os k mais próximos e atribua a classe mais comum entre eles (votação) ou a média (regressão)</mark>.

Passo a passo para uma amostra nova $x$:

1. **Normalize** os atributos (o slide 11 diz que cada instância é guardada "com atributos numéricos **normalizados**"; veja a seção sobre escala abaixo).
2. Calcule $d(x, x_j)$ para **cada** exemplo $x_j$ do treino.
3. **Ordene** as distâncias da menor para a maior.
4. Pegue as $k$ primeiras linhas e **conte os rótulos**.
5. A classe com mais votos é a previsão. Em regressão, a previsão é a média dos valores:

$$\hat y = \frac{1}{k}\sum_{i=1}^{k} y_i$$

Com $k = 1$ (o *1-NN*, slide 8) o vizinho único decide. Com $k > 1$ o ruído de pontos isolados é **amenizado**, porque um ponto estranho perde a votação.

> [!note] Superfície de decisão (slide 12)
> O KNN não calcula uma superfície explicitamente, mas dá para inferi-la: o **diagrama de Voronoï** divide o plano em regiões; cada segmento de linha é **equidistante** de dois pontos de classes diferentes (valendo para 1-NN).

## Funções de distância (slide 13)

O slide 13 traz três fórmulas e a figura que as compara (Manhattan, Euclidiana e Minkowski):

| Distância | Fórmula | Observação |
|---|---|---|
| **Manhattan** | $d(\mathbf x,\mathbf y)=\sum_{i=1}^{n}\lvert x_i-y_i\rvert$ | soma as diferenças em módulo (anda só nos eixos) |
| **Euclidiana** | $d(\mathbf x,\mathbf y)=\sqrt{\sum_{i=1}^{n}(x_i-y_i)^2}$ | a linha reta; é a usada nos exemplos |
| **Minkowski** | $d(\mathbf x,\mathbf y)=\Big(\sum_{i=1}^{n}\lvert x_i-y_i\rvert^{p}\Big)^{1/p}$, $p\ge 1$ | $p=1$ dá Manhattan; $p=2$ dá Euclidiana |

### De onde pegar cada variável

| Símbolo | O que é | De onde vem na conta |
|---|---|---|
| $\mathbf x$ | a amostra **nova** (teste) | a linha que o enunciado pede para classificar (ex.: $[70;\,1{,}63]$) |
| $\mathbf y$ (ou $x_j$) | **um** exemplo de treino | cada linha da tabela de treino, uma de cada vez |
| $n$ | número de atributos | quantas colunas de atributos (peso e altura: $n=2$; idade, salário e cartões: $n=3$). **Não** conte a coluna do rótulo |
| $x_i,\,y_i$ | o atributo $i$ dos dois pontos | mesma coluna nos dois pontos: subtraia peso com peso, altura com altura |
| $p$ | expoente do Minkowski | escolha sua ($p=2$ é a Euclidiana) |

### Passo a passo da distância Euclidiana

1. Escreva o ponto novo e o exemplo lado a lado, coluna por coluna.
2. **Subtraia** coluna a coluna ($x_i - y_i$).
3. **Eleve ao quadrado** cada diferença (o sinal some).
4. **Some** os quadrados.
5. Tire a **raiz quadrada**. (Para só *comparar* distâncias, a soma dos quadrados já ordena igual à raiz; a raiz é necessária só se o enunciado pede o valor.)

> [!warning] Erros típicos
> - Subtrair colunas diferentes (peso de um com altura do outro).
> - Esquecer o quadrado ou a raiz.
> - Incluir o **rótulo** como atributo na soma.
> - Esquecer de **normalizar** quando as escalas são muito diferentes (próxima seção).
> - Ordenar as distâncias e escolher as **maiores** em vez das menores.

## Exemplo 1 (slides 14 a 17): jóquei ou halterofilista?

Treino, com $[\text{peso (kg)};\ \text{altura (m)}]$: j1 = [50; 1,60], j2 = [53; 1,65], j3 = [60; 1,58], j4 = [62; 1,62] (Jóquei); h1 = [91; 1,75], h2 = [102; 1,85], h3 = [105; 1,82], h4 = [103; 1,77], h5 = [87; 1,73] (Halterofilista). Amostra nova: $x = [70;\ 1{,}63]$. Pergunta: $f(x)=\,?$

Como exemplo da conta (slide 14 mostra a fórmula com $j_2$):

$d(x,j_2)=\sqrt{(70-53)^2+(1{,}63-1{,}65)^2}=\sqrt{289+0{,}0004}=17{,}00001$

Todas as distâncias (calculadas por Python; o slide deixa as contas em branco), da menor para a maior:

| Ordem | Ponto | Distância | Classe |
|---|---|---|---|
| 1 | j4 | 8,0000 | Jóquei |
| 2 | j3 | 10,0001 | Jóquei |
| 3 | j2 | 17,0000 | Jóquei |
| 4 | h5 | 17,0003 | Halterofilista |
| 5 | j1 | 20,0000 | Jóquei |
| 6 | h1 | 21,0003 | Halterofilista |
| 7 | h2 | 32,0008 | Halterofilista |
| 8 | h4 | 33,0003 | Halterofilista |
| 9 | h3 | 35,0005 | Halterofilista |

- **$k = 1$:** o vizinho mais próximo é j4 → **Jóquei** (é o resultado que o slide 16 mostra).
- **$k = 3$:** j4, j3, j2 → 3 Jóqueis → **Jóquei** *(complemento)*.
- **$k = 5$:** j4, j3, j2, h5, j1 → 4 Jóqueis x 1 Halterofilista → **Jóquei** *(complemento)*.

> [!warning] A altura quase não conta (slide 17)
> Em $d(x,j_2)$ o peso contribui com $17^2=289$ e a altura com $0{,}02^2=0{,}0004$: a altura vale **0,0001%** da soma. Por isso j2 (17,0000) e h5 (17,0003) parecem empatados: só o peso decide. O slide diz exatamente isso ("a altura acaba tendo uma influência desprezível!") e sugere normalizar.

> [!bug] Erros de digitação do slide
> - **Slide 15 e 16:** a lista de distâncias vai de $d(x,j_1)$ a $d(x,h_5)$ **sem $d(x,h_1)$**, embora $h_1$ esteja no treino (slide 14). Aqui $d(x,h_1)=21{,}0003$.
> - **Slide 17:** a linha "$d(x,j_3)=\sqrt{17^2+-0{,}02^2}=17{,}000$" tem o rótulo trocado (a conta é a de **$j_2$**; $d(x,j_3)=10{,}0001$) e escreve "$+\,-0{,}02^2$", com sinal misturado ao quadrado. A linha de $h_5$ escreve "$\sqrt{-17^2+-0{,}1^2}$": o certo é $\sqrt{(-17)^2+(-0{,}1)^2}=\sqrt{289+0{,}01}$. Um sinal negativo **dentro** de um quadrado some; sem parênteses ele parece mudar a soma. Use parênteses.

## Exemplo 2 (slides 18 a 20): o cliente João

Prever se **João** (idade 37, salário 50, 2 cartões) cancela ($y=1$) ou não ($y=0$). Treino:

| Cliente | Idade | Salário | # cartões | $y$ |
|---|---|---|---|---|
| George | 35 | 35 | 3 | 0 |
| Paulo | 22 | 50 | 2 | 1 |
| Raquel | 63 | 200 | 1 | 0 |
| Pedro | 59 | 170 | 1 | 1 |
| Ana | 25 | 40 | 4 | 0 |

Distâncias de João (3 atributos, $n=3$), conferidas por Python:

| Cliente | Conta | Distância | $y$ |
|---|---|---|---|
| Paulo | $\sqrt{15^2+0^2+0^2}$ | **15,0000** | 1 |
| George | $\sqrt{2^2+15^2+(-1)^2}=\sqrt{230}$ | 15,1658 | 0 |
| Ana | $\sqrt{12^2+10^2+(-2)^2}=\sqrt{248}$ | 15,7480 | 0 |
| Pedro | $\sqrt{22^2+120^2+1^2}=\sqrt{14885}$ | 122,0041 | 1 |
| Raquel | $\sqrt{26^2+150^2+1^2}=\sqrt{23177}$ | 152,2399 | 0 |

- **$k = 1$:** Paulo → $y=1$ (cancela).
- **$k = 3$:** Paulo (1), George (0), Ana (0) → 2 contra 1 → $y=0$ *(complemento)*.
- **$k = 5$:** 3 zeros contra 2 uns → $y=0$ *(complemento)*.

Note a **sensibilidade a k**: com $k=1$ o resultado é 1; com $k=3$ ou 5 é 0. Os slides 18 a 20 só calculam as distâncias, sem declarar a classe final de João.

> [!bug] Erro de digitação do slide
> **Slide 20:** a distância de Raquel aparece como 152,2247 e a de Pedro como 121,995. Os valores corretos são **152,2399** e **122,0041**. Não muda a ordem, então a votação continua igual, mas o número está errado. As outras (15,1658; 15; 15,7480) estão certas.

## O problema da escala e a normalização (slide 21)

<mark style="background:#b9f6ca">Características diferentes entram na mesma equação, com impacto proporcional à sua magnitude: o salário (dezenas a centenas) engole a idade e os cartões (unidades)</mark>. No cálculo de Raquel, $150^2 = 22\,500$ de um total de $23\,177$: **97,1% da distância vem do salário**.

A solução do slide: **normalizar**, com o `StandardScaler`. Fórmula:

$$z = \frac{x-\mu}{\sigma}$$

| Símbolo | De onde vem |
|---|---|
| $x$ | o valor original (da amostra de treino **ou** da amostra nova) |
| $\mu$ | **média da coluna calculada só no treino** |
| $\sigma$ | **desvio padrão da coluna só no treino** (no sklearn é o populacional, divisor $N$) |
| $z$ | o valor padronizado (média 0, desvio 1 no treino) |

Passo a passo: (1) calcule $\mu$ e $\sigma$ de **cada coluna do treino**; (2) transforme todas as linhas do treino; (3) transforme a amostra nova **com os mesmos $\mu$ e $\sigma$ do treino**; (4) calcule as distâncias com os valores padronizados.

No exemplo de João (treino de 5 clientes): médias 40,8 / 99 / 2,2 e desvios 17,0927 / 71,0211 / 1,1662. Padronizado, João = [−0,2223; −0,6899; −0,1715] e as distâncias ficam Paulo 0,8776; George 0,8908; Ana 1,8585; Pedro 2,2906; Raquel 2,7404. A ordem e a votação **não mudam neste exemplo**, mas a participação do salário cai e todas as colunas passam a contar. No exemplo do jóquei a ordem **muda**: com atributos padronizados, j1 (0,9850) passa a ficar à frente de h5 (1,3343). Os resultados com $k=1$, 3 e 5 continuam Jóquei *(complemento, contas por Python)*.

> [!warning] Armadilhas
> - Calcular $\mu$ e $\sigma$ **usando o teste** é *vazamento de dados* ([[04 Estratégias para treino e teste]], slide 19). Ajuste (`fit`) no treino e aplique (`transform`) no teste.
> - Padronizar só as colunas "grandes" e deixar as outras distorce o peso de cada atributo.
> - Com $\sigma=0$ (coluna constante) a divisão não existe *(complemento)*.

## Escolhendo o valor de k (slide 22)

| | **k pequeno** | **k grande** |
|---|---|---|
| Regiões por classe | muitas e pequenas | poucas e grandes |
| Superfície de decisão | pouco suave | mais suave |
| Risco | **overfitting** | **underfitting** |

"Em geral, k muito grande ou muito pequeno é ruim." A escolha **depende dos dados**: o slide indica **grid search com validação cruzada** (a [[04 Estratégias para treino e teste|Aula 04]] ensina a validação cruzada; a [[15 Regressão, Avaliação de Regressores e Otimização de Hiperparâmetros|Aula 15]] ensina o grid search). *(complemento: em classificação binária prefira k **ímpar** para evitar empate na votação; em multiclasse o empate ainda pode ocorrer.)*

## Vantagens e desvantagens (slide 23)

**Vantagens:** aprendizado simples e intuitivo, fácil implementação; superfícies de decisão flexíveis (varia-se k).

**Desvantagens:**

- os dados de treino ficam **em memória** para fazer o teste;
- custo computacional de **$O(ND)$ por instância de teste** (percorre todo o treino; $N$ = exemplos, $D$ = atributos);
- atributos **irrelevantes** ou pouco correlacionados prejudicam (sensibilidade a ruído);
- tem dificuldade com **alta dimensionalidade**; a noção de distância pode ficar contraintuitiva.

## KNN em regressão (slides 8, 11 e 24)

O slide 24 pergunta "e no caso de regressão?" e a resposta está nos slides 8 e 11: **a previsão é a média** dos valores dos k vizinhos, no lugar do voto. A [[15 Regressão, Avaliação de Regressores e Otimização de Hiperparâmetros|Aula 15]] detalha o KNN regressor.

## Na prática (slide 25)

Roteiro do slide: carregar um dataset no Google Colab, analisar os dados, separar em treino e teste, treinar e testar um modelo KNN. A [[05 Avaliando modelos preditivos|Aula 05]] retoma o ponto com o Iris (slide 31).

## Material interativo desta aula

Em `aulas-html/` (barra lateral atual não foi alterada nestas páginas; a sincronização é feita em outra etapa):

- [[aulas-html/av1/parte1/conceito-knn-distancia-normalizacao.html|conceito-knn-distancia-normalizacao.html]] — por que a escala distorce a distância, com o StandardScaler passo a passo
- [[aulas-html/av1/parte1/calculo-knn-completo.html|calculo-knn-completo.html]] — o cálculo completo: distâncias, ordenação, votação e k, com os exemplos dos slides 14 a 20

Para o KNN regressor: `conceito-knn-regressor.html` (já existente, Aula 15).

## Perguntas para você testar se entendeu

1. Por que, no exemplo do jóquei, a altura praticamente não influencia a classe? O que mudaria com `StandardScaler`?
2. Quanto vale $d(x,h_1)$ no exemplo 1? Por que o slide não mostra?
3. Se João tivesse $k=2$, qual seria a previsão? (Dica: pense no empate.)
4. Em que ordem você executa: normalizar, dividir treino e teste, ou dividir e depois normalizar? Por quê?

## Referências

- Slide oficial: `Slides 2026.2/[CESAR School] - AM - Aula 03 - KNN.pptx` (cópia em `~/Downloads`, lida em 2026-11-21; as fórmulas das distâncias estão em imagem e foram lidas das imagens).
- GÉRON, Aurélien. *Hands-On Machine Learning with Scikit-Learn, Keras, and TensorFlow*, 2ª ed., O'Reilly, 2019 (o slide cita o livro sem capítulo).
- Complementos (marcados *(complemento)*): resultados com k = 3 e 5, o desempate com k ímpar, o caso $\sigma=0$. Todos os valores numéricos desta nota foram recalculados por Python independente (não são os do slide). **Não verificado online nesta sessão.**

---
**Próxima:** [[04 Estratégias para treino e teste]]
