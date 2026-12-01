**Anterior:** [[22 Perceptron]] *(a Aula 23 não tem slide nem nota nesta vault)*

# Redes Multi-Layer Perceptron (MLP)

Esta aula continua a parte de **Redes Neurais Artificiais** da AV2 (prova escrita presencial em 02/12, mais o projeto em grupo). Ela responde duas perguntas: **o que acontece quando combinamos vários Perceptrons** (a MLP: camadas, conectividade, capacidade, feedforward) e **por que precisamos de funções de ativação** (sigmoide, tangente hiperbólica e ReLU). A aula seguinte, [[25 Backpropagation]], mostra como essa rede aprende.

> [!note] Sobre o slide desta aula
> O arquivo se chama *"Aula 24 - Redes Multi-Layer Perceptron"* e tem 22 slides (o último é vazio). O rodapé da capa diz "2026 | Maio", resto de um modelo antigo: ignore. Várias figuras do slide são **imagens** (redes desenhadas, curvas das ativações, animações de treino); as fórmulas e os números abaixo foram lidos delas. Quando algo **não está no slide**, aparece marcado como *(complemento)*.

> [!warning] O que o professor disse sobre a prova
> O usuário relatou que o professor avisou que haverá **questão estilo prova** sobre esta parte (Aulas 24 e 25). Não foi confirmado qual conteúdo exato cai. Pelo que a Aula 24 contém, os candidatos mais "calculáveis" são: **o forward de uma rede** (slide 9) e, *(complemento, minha inferência)*, **contar parâmetros**. Os conceitos de ativação (faixas, gradiente máximo, dissipação, neurônios mortos) são pegadinhas naturais de V/F.

## Relembrando o Perceptron

O slide 2 resume a Aula 22. O Perceptron:

- <mark style="background:#b9f6ca">representa a menor unidade de uma rede neural: soma ponderada das entradas e seus pesos, aplicada a uma função de ativação</mark>;
- é uma boa estratégia para problemas **linearmente separáveis**, com **garantia de convergência**;
- é treinado atualizando os pesos ao longo de **iterações (épocas)**;
- tem <mark style="background:#ff8a80">aplicabilidade limitada em problemas complexos</mark>.

O slide 3 faz a pergunta que abre a aula: **"O que acontece quando combinamos diversos Perceptrons?"**

## Redes Perceptron de Múltiplas Camadas (slide 4)

<mark style="background:#b9f6ca">A MLP tem uma camada de entrada, uma ou mais camadas intermediárias (escondidas) e uma camada de saída; adicionar camadas intermediárias permite aprender relações não lineares e combinar múltiplas transformações</mark>.

A figura do slide mostra um "objeto com dois atributos" entrando em **duas camadas intermediárias de 4 neurônios** e saindo por **2 neurônios de saída**; as linhas entre os círculos são as **conexões** (cada uma com um peso). A **camada de entrada** só entrega os valores; quem calcula (soma ponderada + ativação) são os neurônios das camadas intermediárias e da saída.

**O desenho à mão do slide.** O slide traz um desenho em que cada neurônio traça uma reta e um neurônio de saída combina as duas:

| Neurônio | Pesos | Bias | Reta |
|---|---|---|---|
| A | 2 e 3 | 6 | $2x + 3y + 6 = 0$ |
| B | 5 e 4 | 3 | $5x + 4y + 3 = 0$ |
| Saída | 10 (de A) e 5 (de B) | "bias = 3" | combina as duas respostas |

Cada neurônio sozinho só decide o lado de uma reta. A saída junta as duas respostas e produz uma fronteira **dobrada**, que nenhum neurônio sozinho consegue.

> [!warning] Leitura do desenho (minha interpretação)
> O desenho não diz qual convenção de sinal vale para o "bias = 3" do neurônio de saída. Com $z_{saida} = 10\,h_A + 5\,h_B + 3$ e $h_A, h_B \ge 0$ teríamos $z \ge 3$ sempre e a saída nunca seria 0: a rede não separaria nada. O único jeito de reproduzir a fronteira dobrada da figura é tratar o 3 como **limiar**: $z_{saida} = 10\,h_A + 5\,h_B - 3$. Isso é interpretação minha, não está escrito no slide.

> [!example]- Conferindo o desenho com o degrau (z ≥ 0 → 1)
> Com $z_A = 2x + 3y + 6$ e $z_B = 5x + 4y + 3$ (cada neurônio liga se $z \ge 0$) e $z_{saida} = 10\,h_A + 5\,h_B - 3$:
>
> | Ponto $(x, y)$ | $z_A$ | $h_A$ | $z_B$ | $h_B$ | $z_{saida}$ | saída |
> |---|---|---|---|---|---|---|
> | (1, 1) | 11 | 1 | 12 | 1 | 12 | 1 |
> | (−2, 0) | 2 | 1 | −7 | 0 | 7 | 1 |
> | (4, −5) | −1 | 0 | 3 | 1 | 2 | 1 |
> | (−3, −1) | −3 | 0 | −16 | 0 | −3 | 0 |
>
> A saída vale 1 quando **A liga ou B liga** (união de dois semiplanos), e 0 só na cunha onde os dois estão desligados. Com a sigmoide no lugar do degrau a fronteira fica suave (por exemplo, (−3, −1) dá saída ≈ 0,07).

> [!tip] Conexão com a Aula 22
> O XOR com duas camadas que aparecia como complemento na [[22 Perceptron]] (h₁ = OR, h₂ = NAND, saída = AND) é o caso mais simples de MLP: duas retas combinadas por um E. A diferença para o desenho do slide é só a regra de combinação (E em vez de OU).

## Conectividade entre camadas (slide 5)

O slide diz que <mark style="background:#b9f6ca">um neurônio pode estar completamente, localmente ou parcialmente conectado aos neurônios da camada anterior</mark>. A figura usa 9 neurônios na camada *i* e 1 na camada *i+1*:

- **Completamente conectado:** o neurônio recebe **todas** as saídas da camada anterior.
- **Localmente conectado:** recebe só um **bloco vizinho**.
- **Parcialmente conectado:** recebe um **subconjunto** qualquer.

A rede típica (e a da figura do slide 4) é **completamente conectada**. *(Complemento: a conectividade local é a ideia por trás das redes convolucionais, assunto fora desta aula.)*

## Quantas camadas intermediárias? (slide 6)

O slide afirma, para cada quantidade de camadas intermediárias:

- **sem** camadas intermediárias: a rede aproxima **apenas funções lineares**;
- **com uma** camada intermediária: aproxima **qualquer função contínua**;
- **com duas** camadas intermediárias: aproxima **qualquer função**.

A figura do slide mostra, de uma rede para outra, regiões de decisão cada vez mais ricas: um semiplano, uma região poligonal e formas com partes separadas e buracos.

> [!tip] Aproximação universal (complemento, citado no Géron, cap. 10)
> A segunda afirmação é o **teorema da aproximação universal**: com neurônios escondidos **suficientes** e ativação não linear, uma única camada escondida aproxima qualquer função contínua. O teorema garante que a rede **existe**, não que seja pequena ou fácil de treinar; na prática, redes mais profundas costumam ser mais eficientes. *Conhecimento consolidado da área, não conferido online nesta sessão.*

> [!warning] Não leia a figura ao pé da letra (complemento)
> "Uma camada → região convexa; duas camadas → regiões separadas" é uma **simplificação didática**. Com degrau, uma única camada escondida cuja saída faz **OU** já produz uma união de semiplanos (a região dobrada do slide 4, não convexa). A ideia da figura é a construção por etapas: *retas → regiões → combinação de regiões*.

**Cada camada tem seu papel (slide 7).** A figura mostra uma rede de duas camadas escondidas e, acima de cada camada, o que ela desenha sobre os dados das classes A e B: a **primeira camada** traça **retas**, a **segunda** combina as retas em **regiões** e a **saída** combina as regiões na **fronteira final**. O slide indica o *TensorFlow Playground* (http://playground.tensorflow.org/) para experimentar (não acessei o site nesta sessão).

## Feedforward ou recorrente (slide 8)

<mark style="background:#b9f6ca">Feedforward é o tipo de rede aplicada em problemas de classificação ou regressão sem dependência temporal</mark>. As **redes recorrentes** dependem das **entradas atuais** e de uma **resposta anterior** da rede (a recorrência): na figura (b) as setas tracejadas devolvem a saída à rede.

O slide termina com a pergunta **"É uma MLP?"**, sem resposta escrita. Pela definição do slide 9 (o processamento vai da esquerda para a direita), a **MLP é feedforward**; a rede recorrente da figura (b) **não é uma MLP**. *(Leitura minha, coerente com o slide.)*

## MLP: o forward (slide 9)

<mark style="background:#b9f6ca">No feedforward o processamento ocorre da esquerda para a direita: cada neurônio recebe entradas, aplica pesos, soma os valores e aplica a ativação</mark>. A saída da última camada é a **previsão**. As entradas de cada camada são as **saídas da camada anterior** (e, para a primeira camada escondida, os dados).

**Exemplo (fictício, para praticar).** Rede 2-2-1 com sigmoide em todos os neurônios e o bias **somado** (como na Aula 22). Neurônio n₁: pesos $(0{,}5;\,-1)$, bias $0{,}5$. Neurônio n₂: pesos $(1;\,0{,}5)$, bias $-1$. Saída: pesos $(2;\,-1)$ sobre $(a_1, a_2)$, bias $0{,}5$. Entrada $x = (1,\,2)$.

> [!example]- Solução do forward
> **n₁:** $z_1 = 0{,}5\cdot 1 + (-1)\cdot 2 + 0{,}5 = -1$, logo $a_1 = \sigma(-1) \approx 0{,}2689$.
> **n₂:** $z_2 = 1\cdot 1 + 0{,}5\cdot 2 - 1 = 1$, logo $a_2 = \sigma(1) \approx 0{,}7311$.
> **Saída:** $z = 2\cdot 0{,}2689 + (-1)\cdot 0{,}7311 + 0{,}5 \approx 0{,}3068$, logo $y = \sigma(0{,}3068) \approx 0{,}5761$.
>
> Em forma matricial *(complemento)*: $z^{(1)} = W^{(1)}x + b^{(1)}$, $a^{(1)} = f(z^{(1)})$, $z^{(2)} = W^{(2)}a^{(1)} + b^{(2)}$, $y = f(z^{(2)})$.
> **Pegadinha:** a entrada do neurônio de saída são $a_1$ e $a_2$ (as **saídas** de n₁ e n₂), não $x_1$ e $x_2$; e $z$ (antes da ativação) não é a saída do neurônio.

> [!warning] Duas convenções de bias
> Na Aula 22 o bias é **somado**: $z = w\cdot x + b$. No slide da [[25 Backpropagation]] o bias é desenhado como uma **entrada fixa igual a −1** com um peso: $z = w\cdot x - \text{peso}$. A rede acima, escrita na segunda convenção, teria os pesos de bias $-0{,}5$; $+1$; $-0{,}5$ (sinais trocados) e daria exatamente os mesmos $z$. Veja sempre qual convenção o enunciado usa.

## Contando parâmetros (complemento)

Isto **não está no slide**, mas é uma conta natural em prova. Cada conexão tem um **peso** e cada neurônio (fora a entrada) tem um **bias**. Para uma rede totalmente conectada com camadas de tamanhos $n_0, n_1, \dots, n_L$:

$$\text{parâmetros} = \sum_{l=1}^{L} \left( n_{l-1}\,n_l + n_l \right) = \sum_{l=1}^{L} n_l\,(n_{l-1} + 1)$$

> [!example]- A rede 2-4-4-2 da figura do slide 4
> | Camada | pesos $n_{in}\cdot n_{out}$ | biases | total |
> |---|---|---|---|
> | oculta 1 (2 → 4) | 8 | 4 | 12 |
> | oculta 2 (4 → 4) | 16 | 4 | 20 |
> | saída (4 → 2) | 8 | 2 | 10 |
> | **soma** | **32** | **10** | **42** |
>
> Outras: 2-2-1 → 9 parâmetros; 2-3-2 → 17; 784-128-10 → 101 770.
> **Pegadinha:** "quantos pesos?" (32) e "quantos parâmetros?" (42) são respostas diferentes; se o enunciado disser que não há bias, o total de parâmetros é igual ao de pesos.

## Por que precisamos de funções de ativação? (slides 10 a 12)

O slide 12 é direto: <mark style="background:#ff8a80">sem uma função de ativação, a rede neural poderia ser completamente substituída por uma transformação afim</mark>. Por quê? Empilhar camadas lineares é compor transformações lineares, e a composição de transformações afins é **uma** transformação afim:

$$W_2\,(W_1 x + b_1) + b_2 = (W_2 W_1)\,x + (W_2 b_1 + b_2)$$

> [!example]- Conferindo com números (complemento)
> Camada 1: $W_1 = \begin{pmatrix}1&2\\0&1\end{pmatrix}$, $b_1 = (1,\,0)$. Camada 2: $W_2 = (2,\,-1)$, $b_2 = 3$, **sem ativação**.
> Então $W_2W_1 = (2,\,3)$ e $W_2b_1 + b_2 = 5$: a rede inteira equivale a $y = 2x_1 + 3x_2 + 5$, **um único neurônio linear**.
> Conferência com $x = (1,1)$: camada 1 dá $(4,\,1)$, e $y = 2\cdot 4 - 1 + 3 = 10$; a fórmula dá $2 + 3 + 5 = 10$. Com $x = (2,-1)$: camada 1 dá $(1,\,-1)$, $y = 2 + 1 + 3 = 6$; a fórmula dá $4 - 3 + 5 = 6$.

O slide 11 anuncia a ideia (**"a ativação retorce o espaço"**) e o slide 12 mostra um conjunto de dados curvo (duas curvas, uma por classe): a solução provável de uma rede só afim é uma **reta**, que erra nas pontas das curvas ("claramente, a rede não chegou nem perto da solução!"). A não linearidade da ativação **dobra o espaço** de modo que, na nova representação, as classes passam a ser separáveis. Isso liga com o XOR da [[22 Perceptron]]: a camada escondida com degrau transforma os pontos (0,0), (0,1), (1,0), (1,1) em (0,1), (1,1), (1,1), (1,0), e aí uma reta separa.

## Função sigmoide (slide 13)

$$\sigma(z) = \frac{1}{1 + e^{-z}}$$

- <mark style="background:#b9f6ca">A sigmoide espreme os valores de entrada no intervalo de 0 a 1</mark>, e a saída pode ser interpretada como **probabilidade**.
- É usada na **camada de saída** de problemas de classificação.
- A saída fica **centrada em 0,5** (σ(0) = 0,5), não em zero.
- <mark style="background:#ffd54f">O valor máximo do gradiente é 0,25, para z igual a 0</mark>.
- <mark style="background:#ff8a80">O gradiente se aproxima de zero para valores de |z| iguais a 5 ou mais</mark>.

> [!warning] O que "aproxima-se de zero" quer dizer
> O slide fala do **gradiente**, não da saída. A derivada da sigmoide é $\sigma'(z) = \sigma(z)\,(1 - \sigma(z))$. Com $z = 0$: $\sigma = 0{,}5$ e $\sigma' = 0{,}25$ (o máximo). Com $z = 5$: $\sigma \approx 0{,}9933$ (a **saída** está perto de 1) e $\sigma' \approx 0{,}0066$ (o **gradiente** está perto de 0). Saída perto de 1 e gradiente perto de 0 acontecem juntos: é a **saturação**.

O slide 14 mostra o efeito da sigmoide ao longo do treino (uma animação da fronteira, dos histogramas e da curva de perda).

## Função tangente hiperbólica (slide 15)

$$\tanh(z) = \frac{1 - e^{-2z}}{1 + e^{-2z}} \qquad \text{(complemento: } \tanh(z) = 2\sigma(2z) - 1 \text{)}$$

- <mark style="background:#b9f6ca">A tangente hiperbólica espreme os valores de entrada no intervalo de −1 a 1</mark>.
- O valor máximo (do gradiente) é mais alto: **1**, para z = 0 (contra 0,25 da sigmoide).
- O gradiente se aproxima de zero **mais rapidamente**, para |z| iguais a 3 ou mais.
- <mark style="background:#ff8a80">A rápida redução nos valores dos gradientes é o problema da dissipação dos gradientes, uma das causas da progressiva lentidão no treinamento de redes neurais</mark>.

> [!warning] "Valor máximo mais alto (1, para z = 0)"
> O 1 do slide é o máximo do **gradiente** da tanh, não da saída (a saída chega a ±1 só no limite). Com $z = 3$: $\tanh \approx 0{,}9951$ (saída saturada) e $\tanh'(z) = 1 - \tanh^2(z) \approx 0{,}0099$ (gradiente quase nulo). Por isso o slide cita $|z| \ge 3$ para a tanh e $|z| \ge 5$ para a sigmoide.

**Dissipação dos gradientes (complemento).** No backpropagation ([[25 Backpropagation]]) os gradientes de camadas anteriores são **multiplicados** pelas derivadas das ativações. Se cada derivada é pequena, o produto some: para a sigmoide, que tem $\sigma' \le 0{,}25$, o produto ao longo de 5 camadas é no máximo $0{,}25^5 \approx 0{,}001$ e ao longo de 10 camadas $\approx 10^{-6}$. As primeiras camadas quase não aprendem.

## Função ReLU (slide 17)

$$\text{ReLU}(z) = \max(0,\, z)$$

- A ReLU **não espreme** os valores em um intervalo fixo: preserva os **positivos** e transforma todos os **negativos em zero**.
- <mark style="background:#ffd54f">O gradiente é igual a 1 para valores positivos e igual a 0 para valores negativos</mark>.
- <mark style="background:#b9f6ca">Sem dissipação dos gradientes para z positivo, o que ajuda a rede a convergir mais rápido</mark>.
- <mark style="background:#ff8a80">Problema: o surgimento de neurônios mortos</mark>.

> [!tip] O que é um neurônio morto (explicação, complemento)
> Se, para **todos** os dados, o $z$ de um neurônio ReLU fica negativo, a saída é sempre 0 e o gradiente também é 0: os pesos dele **nunca mais mudam** e o neurônio deixa de contribuir. É o preço do gradiente exatamente nulo na região negativa.

## Comparando as ativações (slides 19 e 20)

O slide 19 compara as três em dois conjuntos de dados (figuras de fronteira de decisão após 149 épocas): a sigmoide e a tanh dobram o espaço de forma **suave e curva**; a ReLU dobra em **segmentos retos**, e a fronteira fica com "quinas". O slide 20 mostra as curvas de acurácia e perda por época das três e pergunta: **"Por que a ReLU virou padrão no Deep Learning moderno?"** (lendo as curvas, a ReLU alcança acurácia próxima de 1 em menos épocas que a tanh e a sigmoide, na ordem de ~40, ~65 e ~100 épocas; é leitura do gráfico, não um dado do slide).

| | Sigmoide | Tanh | ReLU |
|---|---|---|---|
| Faixa da saída | (0, 1) | (−1, 1) | [0, +∞) |
| Gradiente máximo | 0,25 (z = 0) | 1 (z = 0) | 1 (z > 0) |
| Gradiente some quando | \|z\| ≥ 5 | \|z\| ≥ 3 | z < 0 (zero exato) |
| Centrada em | 0,5 | 0 | — |
| Problema | dissipação dos gradientes | dissipação (mais rápida) | neurônios mortos |
| Uso típico | camada de **saída** de classificação (slide 13) | camadas escondidas *(complemento)* | camadas escondidas, padrão moderno (slide 20) |

**Por que a ReLU virou padrão** (a pergunta do slide 20, respondida com o que o slide diz): gradiente 1 nos positivos (sem dissipação), convergência mais rápida e conta barata (só um `max`); o custo é o risco de neurônios mortos. *(Complemento: variações como a Leaky ReLU existem justamente para reduzir esse problema; veja o Géron, cap. 10.)*

## Material interativo desta aula

Cada tópico tem uma página animada (passo a passo, gráficos e explorers) em `aulas-html/av2/`, ligadas pela barra lateral (seção *Aula 24 — MLP*):

- `conceito-mlp-perceptron-para-mlp.html` — slides 2 a 4: combinar Perceptrons; o exemplo das duas retas
- `conceito-mlp-camadas-parametros.html` — slides 4 e 5: camadas, conectividade e contagem de parâmetros
- `conceito-mlp-profundidade.html` — slides 6 a 8: quantas camadas; feedforward x recorrente
- `conceito-mlp-forward.html` — slide 9: o forward passo a passo
- `conceito-mlp-por-que-ativacao.html` — slides 10 a 12: por que precisamos de ativação
- `conceito-mlp-sigmoide.html` — slides 13 e 14: sigmoide
- `conceito-mlp-tanh.html` — slides 15 e 16: tangente hiperbólica
- `conceito-mlp-relu.html` — slides 17 a 20: ReLU e comparação

Exercícios estilo prova das Aulas 24 e 25: `treino-mlp-camadas-ativacao.html`, `treino-backprop-calculo.html`, `simulado-redes-neurais.html` e `cheatsheet-mlp-backprop.html`.

## Referências

- Slide oficial: `Slides 2026.2/[CESAR School] - AM - Aula 24 - Redes Multi-Layer Perceptron.pptx` (cópia local).
- GÉRON, Aurélien. *Hands-On Machine Learning with Scikit-Learn, Keras, and TensorFlow*, 2ª ed., O'Reilly, 2019 — **Capítulo 10** (citado no slide).
- GODOY, Daniel. *Deep Learning with PyTorch Step-by-Step: A Beginner's Guide*, Volume I: Fundamentals (citado no slide).
- Complementos de conhecimento consolidado da área, **não verificados online nesta sessão**: teorema da aproximação universal, interpretação clássica das regiões de decisão por número de camadas e a Leaky ReLU.

---
**Próxima:** [[25 Backpropagation]] — como a MLP aprende: loss, gradiente descendente, regra da cadeia e o exemplo numérico do slide.
