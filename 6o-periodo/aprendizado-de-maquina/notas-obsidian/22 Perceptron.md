**Anterior:** [[15 Regressão, Avaliação de Regressores e Otimização de Hiperparâmetros]] *(as Aulas 16–21 ainda não têm nota nesta vault)*

# Perceptron

Esta aula abre a parte de **Redes Neurais Artificiais** da disciplina, que entra na **AV2** (prova escrita presencial em 02/12, mais o projeto em grupo). Ela parte do neurônio artificial mais simples, o **Perceptron**, e responde três perguntas em sequência: **o que ele calcula** (entradas, pesos, bias, função de ativação), **como ele aprende** (a regra de atualização dos pesos) e **onde ele falha** (o problema XOR e a separabilidade linear), o que leva naturalmente à ideia de **várias camadas**. O slide tem 4 problemas numéricos para resolver à mão — eles estruturam esta nota.

> [!note] Sobre o slide desta aula
> O arquivo se chama *"Aula 22 - Perceptron"* e cobre: relembrança histórica, entradas/pesos/bias/ativação, três exercícios de cálculo e treino à mão (Problemas 1 a 4), a limitação do XOR, uma figura de rede multicamadas e os hiperparâmetros de treino (taxa de aprendizagem, época, critério de parada, convergência). O Plano de Ensino lista a Aula 21 (19/10) como *"Perceptron: implementação e prática com dados lineares"* e a Aula 22 (21/10) como *"Redes Multi-Layer Perceptron: arquitetura e funções de ativação"* — o conteúdo real do slide mistura as duas. Como já aconteceu nas Aulas 14 e 15, o título do cronograma escrito não é um guia confiável do conteúdo; vale esta nota (feita a partir do slide real).

> [!warning] Cálculo à mão
> A AV2 é prova escrita presencial, papel e caneta (Plano de Ensino). Os Problemas 1 a 4 do slide são exatamente o tipo de conta que se faz à mão, então são **bons candidatos a questão** — mas isso é uma inferência minha, **não foi confirmado pelo professor**. Treine as quatro contas até sair no automático. Atenção: o slide **não informa a taxa de aprendizagem nem a ordem dos padrões** no treino; numa questão, declare sempre os valores que adotar.

## Relembrando: de onde vem o Perceptron

O slide resume a história em quatro linhas. Redes Neurais Artificiais têm **inspiração biológica**: um neurônio real recebe sinais pelos dendritos, integra no corpo celular (núcleo) e dispara um sinal pelo axônio; o neurônio artificial imita só a *estrutura geral* (várias entradas, uma combinação, uma saída), e é muito mais simples que o real. O slide também lembra que as RNAs são **guiadas a minimizar o erro quadrático**, a mesma ideia de erro entre previsto e real que você viu no MSE da Aula 15.

- <mark style="background:#b9f6ca">McCulloch e Pitts (1943) propuseram o primeiro neurônio artificial, o LTU (Logic Threshold Unit), que soma as entradas e compara com um limiar para produzir uma saída 0 ou 1</mark>.
- <mark style="background:#b9f6ca">Rosenblatt (1958) criou o Perceptron, baseado no LTU, cuja novidade é uma regra de aprendizagem que ajusta os pesos a partir dos erros</mark>.

O LTU de McCulloch e Pitts tinha pesos e limiar escolhidos à mão: ele **calculava** funções lógicas, mas **não aprendia**. O mérito de Rosenblatt foi fazer os pesos serem ajustados automaticamente com exemplos (complemento: o Géron, cap. 10, liga a regra à ideia de Hebb, "células que disparam juntas conectam-se juntas"). O slide mostra uma foto da máquina física construída por Rosenblatt.

**Dois exemplos de LTU (complemento), só para fixar a ideia de "soma + limiar":**

| Porta | Pesos | Limiar | Regra | Resultado para (0,0), (0,1), (1,0), (1,1) |
|---|---|---|---|---|
| AND | (1, 1) | 2 | soma ≥ 2 → 1 | 0, 0, 0, 1 |
| OR | (1, 1) | 1 | soma ≥ 1 → 1 | 0, 1, 1, 1 |

> [!tip] Contexto histórico (complemento, fora do slide)
> Em 1969, Minsky e Papert destacaram os limites do Perceptron (como o XOR, que veremos abaixo), e as RNAs perderam fôlego por um tempo; o *backpropagation*, popularizado em 1986 por Rumelhart, Hinton e Williams, tornou possível treinar redes de várias camadas. Isso é o assunto das próximas aulas (MLP e backpropagation).

## Entradas e pesos

As **entradas** representam as características (*features*) do problema. Cada entrada $x_i$ é multiplicada por um **peso** $w_i$ associado, e os pesos indicam a **importância** de cada variável na decisão. Um peso positivo favorece a saída 1, um negativo inibe, um peso zero ignora a variável e a magnitude mede a força da influência.

<mark style="background:#b9f6ca">A soma ponderada combina cada entrada com seu peso, produzindo o valor z que será passado para a função de ativação</mark>:

$$z = w_1 x_1 + w_2 x_2 + b$$

O enunciado do slide (Problema 1) usa uma notação diferente, que vale a pena reconhecer: $u_i = \sum_{j=1}^{d} x_i^{j}\, w^{j}$, em que **$i$ indexa o exemplo** e **$j$ indexa o atributo** (há $d$ atributos). É o mesmo produto escalar entradas × pesos.

**Exemplo A.** Com $x = (1, 0)$ e $w = (2, 1)$ (sem bias): $z = 2\cdot 1 + 1\cdot 0 = 2$. **Exemplo B (d = 3).** Com $x = (2, 1, 3)$ e $w = (1, -1, 0{,}5)$: $u = 2 - 1 + 1{,}5 = 2{,}5$.

> [!warning] Pesos só são comparáveis com entradas em escalas parecidas
> "Peso grande = variável importante" só vale se as entradas estiverem em escalas comparáveis. Exemplo hipotético: uma entrada em reais ($x_1 = 3000$, $w_1 = 0{,}001$) contribui 3, e uma entrada 0/1 ($x_2 = 1$, $w_2 = 2$) contribui 2 — a escala distorce a leitura dos pesos. É o mesmo motivo de padronizar os dados no KNN (Aula 15).

## Bias

<mark style="background:#b9f6ca">O bias (viés) é um valor constante adicionado à soma ponderada, que permite deslocar a fronteira de decisão</mark>. O slide destaca duas consequências: o perceptron consegue fazer previsões corretas **mesmo quando todas as entradas são zero**, e o modelo **não fica restrito a fronteiras que passam pela origem**.

Sem bias, $z = w_1 x_1 + w_2 x_2$ vale 0 para a entrada $(0,0)$ e o degrau ($z \ge 0$) dá **saída 1 sempre**, quaisquer que sejam os pesos; a reta $w_1 x_1 + w_2 x_2 = 0$ passa pela origem. Com bias, $z = w_1 x_1 + w_2 x_2 + b$, e a reta vira $w_1 x_1 + w_2 x_2 + b = 0$. Na figura do slide, o bias aparece como uma entrada extra $x_0 = 1$ com peso $b$.

**Exemplo A (w = (1,1), entrada (0,0)).** Com $b = -1$: $z = -1$, saída 0. Com $b = +1$: $z = +1$, saída 1. **Exemplo B (AND com w = (1,1)).** Variando só o bias: $b = 0$ acerta 1 dos 4 padrões do AND; $b = -0{,}5$ acerta 2; $b = -1$ acerta 2 (o neurônio vira OR); $b = -1{,}5$ e $b = -2$ acertam os 4. Só deslocar a reta já resolve o AND.

> [!warning] Bias e limiar: atenção à desigualdade
> O Problema 1 do slide usa um **limiar** $w_0$ (saída 1 se $u > w_0$; se $u \le w_0$, saída 0), enquanto os Problemas 2 a 4 usam **bias** com $z \ge 0$. São a mesma ideia com $w_0 = -b$, mas a desigualdade do Problema 1 é **estrita**: com $u = 0{,}5$ e $w_0 = 0{,}5$ a saída é **0** nessa regra, e seria 1 na regra $z \ge 0$. Sempre leia a desigualdade do enunciado.

## Função de ativação

A soma ponderada passa por uma **função de ativação**, que produz a saída do modelo. O slide lista: step (degrau), sigmoid, ReLU, tangente hiperbólica e linear, entre outras, e mostra as duas primeiras:

- **Degrau (unit step):** $f(z) = 0$ se $z < 0$ e $f(z) = 1$ se $z \ge 0$. É a do Perceptron clássico.
- **Sigmoide:** $f(z) = \dfrac{1}{1 + e^{-\beta z}}$, suave, com saída em $(0,1)$; quanto maior $\beta$, mais ela se parece com o degrau.

| Função | Faixa da saída | Uso típico |
|---|---|---|
| Degrau | {0, 1} | Perceptron clássico |
| Sigmoide | (0, 1) | classificação binária, saída tipo probabilidade |
| Tangente hiperbólica | (−1, 1) | camadas ocultas |
| ReLU $= \max(0, z)$ | [0, +∞) | camadas ocultas modernas (complemento) |
| Linear $f(z) = z$ | (−∞, +∞) | saída de regressão (Aula 15) |

> [!warning] O slide generaliza demais
> O slide diz que a ativação "converte qualquer valor real em um número entre 0 e 1". Isso só é verdade para o **degrau** (que dá exatamente 0 ou 1) e para a **sigmoide**. A ReLU vai de 0 a +∞, a tangente hiperbólica vai de −1 a 1 e a linear não limita nada. Em prova, responda conforme a função citada.

## Problema 1 — calcular a saída

**Enunciado (slide 6).** Modelo com $w_1 = -1$, $w_2 = 2$ e limiar $w_0 = 0{,}5$. Ativação: $u_i = \sum_j x_i^j w^j$ e $f(u_i, w_0) = 1$ se $u_i > w_0$, $0$ se $u_i \le w_0$. Calcular a saída para $(0{,}6;\,0{,}5)$, $(0{,}6;\,0{,}7)$ e $(1{,}0;\,0{,}5)$.

> [!example]- Solução do Problema 1
> | Padrão $(x_1, x_2)$ | $u = -1\cdot x_1 + 2\cdot x_2$ | $u > 0{,}5$? | Saída |
> |---|---|---|---|
> | (0,6; 0,5) | $-0{,}6 + 1{,}0 = 0{,}4$ | não | **0** |
> | (0,6; 0,7) | $-0{,}6 + 1{,}4 = 0{,}8$ | sim | **1** |
> | (1,0; 0,5) | $-1{,}0 + 1{,}0 = 0$ | não | **0** |
>
> O neurônio dispara quando $2x_2 - x_1 > 0{,}5$: $x_2$ pesa a favor, $x_1$ pesa contra.
> **Pegadinha:** $u = 0$ não significa "saída 0 automática"; o que decide é a comparação $0 > 0{,}5$, que é falsa.

**Segundo exemplo (fictício).** Com $w = (2, -1)$, $b = 0{,}5$, ativação $z \ge 0$ e entrada $(1;\,0{,}5)$: $z = 2 - 0{,}5 + 0{,}5 = 2 \ge 0$, saída **1**.

## Problema 2 — o neurônio resolve o AND?

**Enunciado (slide 7).** Modelo com $w_1 = 1$, $w_2 = 1$, $b = -1$; ativação $y = 1$ se $z \ge 0$, senão $0$. Pergunta: "para a operação lógica AND, qual o comportamento do neurônio?".

> [!example]- Solução do Problema 2
> | $(x_1, x_2)$ | $z = x_1 + x_2 - 1$ | $y$ | AND esperado | Acertou? |
> |---|---|---|---|---|
> | (0,0) | −1 | 0 | 0 | sim |
> | (0,1) | 0 | **1** | 0 | **não** |
> | (1,0) | 0 | **1** | 0 | **não** |
> | (1,1) | 1 | 1 | 1 | sim |
>
> O neurônio acerta 2 de 4. Ele devolve 1 sempre que $x_1 + x_2 \ge 1$, ou seja, **calcula a porta OR, não a AND**. Com esses pesos ele ainda não resolve o AND — é isso que o treinamento do Problema 3 vai corrigir.

## Treinamento

<mark style="background:#b9f6ca">O treinamento atualiza os pesos a partir do erro entre o alvo e a saída do Perceptron, ajustando cada peso conforme a entrada que o acompanha</mark>. As fórmulas do slide (com $t$ = alvo = *y_true* e $y$ = saída = *y_pred*):

$$w_i \leftarrow w_i + \eta\,(t - y)\,x_i \qquad\qquad b \leftarrow b + \eta\,(t - y)$$

O erro $e = t - y$ só pode valer **−1, 0 ou +1** (saídas e alvos são 0 ou 1). Três casos:

| Erro $e$ | Situação | Efeito |
|---|---|---|
| 0 | acertou | nada muda |
| +1 | previu 0, devia ser 1 | pesos das entradas ativas e o bias **sobem** → $z$ aumenta |
| −1 | previu 1, devia ser 0 | pesos das entradas ativas e o bias **descem** → $z$ diminui |

> [!warning] Quem muda e quem não muda
> Uma entrada com $x_i = 0$ **não altera o próprio peso** (o termo $\eta\,e\,x_i$ zera); só o bias muda naquele padrão. O bias se atualiza como um peso cuja entrada é sempre 1.

## Problema 3 — treinar o AND

**Enunciado (slide 9).** Modelo inicial $w_1 = 1$, $w_2 = 1$, $b = -1$; ativação $z \ge 0$. "Para o problema da operação lógica AND, treine o modelo."

O slide **não dá $\eta$ nem a ordem dos padrões**. Adotando $\eta = 1$ e a ordem $(0,0), (0,1), (1,0), (1,1)$ com alvos $0, 0, 0, 1$:

> [!example]- Solução do Problema 3 (η = 1) — todas as atualizações
> | Época | $(x_1, x_2)$ | alvo | $z$ | $y$ | $e$ | $w_1$ | $w_2$ | $b$ |
> |---|---|---|---|---|---|---|---|---|
> | 1 | (0,0) | 0 | −1 | 0 | 0 | 1 | 1 | −1 |
> | 1 | (0,1) | 0 | 0 | 1 | −1 | 1 | 0 | −2 |
> | 1 | (1,0) | 0 | −1 | 0 | 0 | 1 | 0 | −2 |
> | 1 | (1,1) | 1 | −1 | 0 | +1 | 2 | 1 | −1 |
> | 2 | (0,0) | 0 | −1 | 0 | 0 | 2 | 1 | −1 |
> | 2 | (0,1) | 0 | 0 | 1 | −1 | 2 | 0 | −2 |
> | 2 | (1,0) | 0 | 0 | 1 | −1 | 1 | 0 | −3 |
> | 2 | (1,1) | 1 | −2 | 0 | +1 | 2 | 1 | −2 |
> | 3 | (0,0) | 0 | −2 | 0 | 0 | 2 | 1 | −2 |
> | 3 | (0,1) | 0 | −1 | 0 | 0 | 2 | 1 | −2 |
> | 3 | (1,0) | 0 | 0 | 1 | −1 | 1 | 1 | −3 |
> | 3 | (1,1) | 1 | −1 | 0 | +1 | 2 | 2 | −2 |
> | 4 | (0,0) | 0 | −2 | 0 | 0 | 2 | 2 | −2 |
> | 4 | (0,1) | 0 | 0 | 1 | −1 | 2 | 1 | −3 |
> | 4 | (1,0) | 0 | −1 | 0 | 0 | 2 | 1 | −3 |
> | 4 | (1,1) | 1 | 0 | 1 | 0 | 2 | 1 | −3 |
> | 5 | (0,0) | 0 | −3 | 0 | 0 | 2 | 1 | −3 |
> | 5 | (0,1) | 0 | −2 | 0 | 0 | 2 | 1 | −3 |
> | 5 | (1,0) | 0 | −1 | 0 | 0 | 2 | 1 | −3 |
> | 5 | (1,1) | 1 | 0 | 1 | 0 | 2 | 1 | −3 |
>
> A época 5 passa **sem nenhum erro** → o treino terminou, com $w = (2, 1)$ e $b = -3$. Conferência: $z = 2x_1 + x_2 - 3$ dá $(1,1)\to 0 \Rightarrow 1$; $(1,0)\to -1 \Rightarrow 0$; $(0,1)\to -2 \Rightarrow 0$; $(0,0)\to -3 \Rightarrow 0$.
> Erros por época: 2, 3, 2, 1, 0. Pesos no fim de cada época: (2,1,−1), (2,1,−2), (2,2,−2), (2,1,−3), (2,1,−3).

**Outras taxas, outras soluções.** Com $\eta = 0{,}5$ há **um único ajuste** (no padrão (0,1)) e o treino termina com $w = (1;\,0{,}5)$ e $b = -1{,}5$; com $\eta = 0{,}1$, também um único ajuste, com $w = (1;\,0{,}9)$ e $b = -1{,}1$. Todas essas soluções separam o AND — qualquer reta que separe o ponto (1,1) dos outros três serve.

> [!warning] A resposta depende de η e da ordem
> Como o slide não fixa $\eta$ nem a ordem, a **resposta de prova varia** com essas escolhas. Declare sempre o $\eta$ e a ordem que usou, e confira o resultado final contra a tabela-verdade.

## Problema 4 — treinar o XOR (e o que dá errado)

**Enunciado (slide 10).** Mesmo modelo inicial ($w = (1,1)$, $b = -1$, ativação $z \ge 0$); "para o problema da operação lógica XOR, treine o modelo". O XOR vale 1 quando as entradas são **diferentes**: alvos $0, 1, 1, 0$ para $(0,0), (0,1), (1,0), (1,1)$.

> [!example]- O que acontece com η = 1 (mesma ordem)
> Época 1: os três primeiros padrões já saem certos (os pesos iniciais calculam o OR); só o $(1,1)$ erra: $z = 1 \Rightarrow y = 1$, $e = -1$ → $w = (0, 0)$, $b = -2$.
> Época 2: $(0,0)$ ok; $(0,1)$: $z = -2$, $e = +1$ → $w = (0,1)$, $b = -1$; $(1,0)$: $z = -1$, $e = +1$ → $w = (1,1)$, $b = 0$; $(1,1)$: $z = 2$, $e = -1$ → $w = (0,0)$, $b = -1$.
> **Erros por época:** 1, 3, 2, 3, 4, 4, 4, 4, … — nunca chega a 0. Pesos no fim das épocas 1 a 4: (0,0,−2), (0,0,−1), (−1,0,−1), (−1,0,0). **Da época 5 em diante o estado no fim de cada época se repete** ($w = (-1, 0)$, $b = 0$), com 4 erros durante cada época: o treino entra em ciclo. Com $\eta = 0{,}5$ ou $\eta = 0{,}1$ também não converge.

<mark style="background:#ff8a80">O problema do XOR não pode ser resolvido usando um único Perceptron</mark> (é o "Opaa!" do slide). E não é falta de épocas, nem escolha ruim de $\eta$ ou de pesos iniciais.

**Por quê? Uma prova curta.** Suponha que existam $w_1, w_2, b$ que resolvam. Então: $(0,0)\to 0$ exige $b < 0$; $(0,1)\to 1$ exige $w_2 + b \ge 0$; $(1,0)\to 1$ exige $w_1 + b \ge 0$; $(1,1)\to 0$ exige $w_1 + w_2 + b < 0$. Somando as duas do meio: $w_1 + w_2 + 2b \ge 0$, logo $w_1 + w_2 + b \ge -b > 0$ (porque $b < 0$) — isso contradiz $w_1 + w_2 + b < 0$. **Nenhuma combinação serve.**

## Superfície de decisão e separabilidade linear

Um Perceptron só funciona <mark style="background:#ff8a80">quando é possível separar as classes com uma linha (ou hiperplano)</mark>. O slide resume as limitações: só separa o que é linearmente separável, **não captura padrões complexos** e **possui apenas uma camada**. A figura compara três portas lógicas no plano $(x_1, x_2)$: no **AND** e no **OR** uma reta separa as estrelas azuis dos círculos vermelhos; no **XOR** aparece um "?" — nenhuma reta separa. Em mais dimensões, a reta vira um *plano* (3D) ou um *hiperplano* ($n$ dimensões).

## Solução: múltiplas camadas

O slide 13 pergunta "Solução?" e o slide 14 responde com a **rede Perceptron de múltiplas camadas** (MLP): uma camada de entrada, uma ou mais camadas intermediárias (ocultas) e uma camada de saída. A figura do slide mostra, nos gráficos de cima, como a primeira camada traça várias retas no plano, a camada seguinte combina essas retas em regiões e a última combina as regiões em formas mais complexas.

> [!tip] Exemplo: o XOR com duas camadas (complemento, fora do slide)
> Ideia: $\text{XOR}(x_1, x_2) = (x_1 \text{ OU } x_2) \text{ E NÃO}(x_1 \text{ E } x_2)$. Cada pedaço é linearmente separável, então um neurônio basta para cada um (ativação degrau $z \ge 0$):
> - Camada oculta: $h_1 = \text{OR}$ com $w = (1,1)$, $b = -1$; $h_2 = \text{NAND}$ com $w = (-1,-1)$, $b = 1{,}5$.
> - Camada de saída: $y = \text{AND}(h_1, h_2)$ com $w = (1,1)$, $b = -2$.
>
> | $(x_1, x_2)$ | $h_1$ (OR) | $h_2$ (NAND) | $y$ | XOR esperado |
> |---|---|---|---|---|
> | (0,0) | 0 | 1 | 0 | 0 |
> | (0,1) | 1 | 1 | 1 | 1 |
> | (1,0) | 1 | 1 | 1 | 1 |
> | (1,1) | 1 | 0 | 0 | 0 |
>
> No espaço oculto $(h_1, h_2)$ os pontos viram $(0,1)$, $(1,1)$, $(1,1)$ e $(1,0)$ — agora uma reta separa. A camada oculta **transforma a representação** dos dados até que a camada de saída consiga separá-los.

> [!warning] Duas ressalvas (complemento)
> (1) Empilhar neurônios com ativação **linear** não ajuda: a composição de funções lineares continua linear — a não linearidade da ativação é essencial. (2) Os pesos acima foram escolhidos **à mão**; a regra do Perceptron não consegue treinar a camada oculta (não existe "alvo" para $h_1$ e $h_2$). É por isso que surge o *backpropagation*, tema das próximas aulas.

## Hiperparâmetros: taxa de aprendizagem

O slide (Ajuste de hiperparâmetros): com a **taxa de aprendizagem pequena** a convergência é **lenta**; com a **grande**, o treino pode **oscilar demais e não convergir**. Solução apontada: <mark style="background:#80d8ff">diminuir a taxa de aprendizagem a cada época de treino</mark>. $\eta$ é um **hiperparâmetro**: nós escolhemos, o treino não aprende (mesma ideia do Grid/Random Search da Aula 15).

Dois cenários no AND (ordem fixa, só $\eta$ muda), mostrando que o efeito depende de onde se começa:

| Pesos iniciais | η = 1 | η = 0,5 | η = 0,1 | η = 0,01 |
|---|---|---|---|---|
| $w=(1,1)$, $b=-1$ (os do slide) | 5 épocas (4 de ajustes) | 2 (um único ajuste) | 2 (um único ajuste) | 2 |
| $w=(-3,-3)$, $b=2$ (longe da solução) | 10 épocas | 14 | 46 | 406 |

Nos pesos do slide, que já estão perto de uma solução, o $\eta$ grande "passa do ponto" (zigue-zague) e o pequeno é mais rápido; longe da solução, o $\eta$ pequeno é muito mais lento, como diz o slide. O melhor $\eta$ depende de onde se começa e do problema.

> [!tip] Nuance (complemento)
> Para o Perceptron com degrau em dados **linearmente separáveis**, a convergência é garantida para **qualquer** $\eta > 0$; a oscilação "sem convergir" citada no slide é típica de treinos por gradiente (MLP) e de dados não separáveis. Em prova, responda conforme o slide.

Um cronograma de decaimento simples (complemento) é $\eta_t = \eta_0 / t$, com $t$ = número da época: com $\eta_0 = 1$, as taxas são 1; 0,5; 0,33; 0,25; 0,2… — passos grandes no começo e pequenos no fim, para "assentar".

## Épocas, critério de parada e convergência

No Perceptron, <mark style="background:#80d8ff">cada padrão apresentado atualiza os pesos imediatamente</mark>, e uma **época (ciclo) de treinamento** é quando cada padrão de treino atualizou **exatamente uma vez** a rede. Com $N$ padrões, uma época tem $N$ apresentações: **época não é o mesmo que iteração**.

**Critérios de parada (slide):** o algoritmo para (1) após um **número fixo de épocas**; ou (2) na **taxa máxima de erro sobre o conjunto de validação**, que é uma **partição do treino** usada só para testar a rede (a rede é testada a cada 10 ou 100 épocas). Isso reaproveita a ideia das Aulas 14 e 15 de medir o erro em dados que não participam do ajuste. Na prática (complemento), para dados separáveis, para-se na primeira época sem nenhum erro — como fizemos nos Problemas 3 e 4.

**Convergência (slide):** é **lenta**, **requer muitas épocas** e **garante convergência**. <mark style="background:#ff8a80">A garantia de convergência vale apenas para problemas linearmente separáveis</mark> (teorema de convergência do Perceptron, complemento do Géron, cap. 10): no XOR o treino nunca termina sozinho, por isso é indispensável um **limite de épocas**.

## Material interativo desta aula

Cada conceito tem uma página animada (passo a passo, com gráficos e treinador interativo) em `aulas-html/av2/`, todas ligadas pela barra lateral (seção *Aula 22 — Perceptron*):

- `conceito-perceptron-historia.html` — do neurônio biológico ao Perceptron
- `conceito-perceptron-entradas-pesos.html` — entradas, pesos e soma ponderada
- `conceito-perceptron-bias.html` — bias
- `conceito-perceptron-ativacao.html` — funções de ativação
- `conceito-perceptron-calculo-saida.html` — Problemas 1 e 2
- `conceito-perceptron-treinamento.html` — regra de atualização, Problema 3 (AND)
- `conceito-perceptron-xor.html` — XOR e separabilidade linear, Problema 4
- `conceito-perceptron-mlp.html` — múltiplas camadas
- `conceito-perceptron-taxa-aprendizagem.html` — taxa de aprendizagem
- `conceito-perceptron-epocas-convergencia.html` — épocas, parada e convergência

## Referências

- Slide oficial: `Slides 2026.2/[CESAR School] - AM - Aula 22 - Perceptron.pptx` (cópia local).
- GÉRON, Aurélien. *Hands-On Machine Learning with Scikit-Learn, Keras, and TensorFlow*, 2ª ed., O'Reilly, 2019 — **Capítulo 10** (citado no slide): o Perceptron, a regra de aprendizagem, o teorema de convergência e o MLP.
- Complementos citados de conhecimento consolidado da área, **não verificados online nesta sessão** (o `WebFetch` não funciona neste ambiente): McCulloch e Pitts (1943); Rosenblatt (1958); Minsky e Papert, *Perceptrons* (1969); Rumelhart, Hinton e Williams (1986) sobre o *backpropagation*.

---
**Próxima:** (a definir — o Plano de Ensino lista a Aula 23 como *Redes Multi-Layer Perceptron: backpropagation* em 26/10; conferir o slide real antes de assumir o conteúdo)
