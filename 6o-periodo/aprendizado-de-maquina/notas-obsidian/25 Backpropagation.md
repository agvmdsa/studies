**Anterior:** [[24 Redes Multi-Layer Perceptron]] *(a Aula 23 ainda não tem nota nesta vault)*

# Backpropagation

Esta aula responde à pergunta que a [[24 Redes Multi-Layer Perceptron|aula de MLP]] deixou aberta: **como uma rede com várias camadas aprende?** A resposta tem quatro etapas que se repetem: o **forward pass** (a rede faz uma previsão), a **loss** (medimos o erro), o **backward pass** (distribuímos a "culpa" do erro pelos pesos, de trás para frente, com a regra da cadeia) e a **atualização** dos pesos por gradiente descendente. O nome *backpropagation* vem da terceira etapa. O slide termina com um exemplo numérico à mão (slides 12 e 13) e uma apresentação do CIFAR-10 (slide 14).

> [!warning] Cálculo à mão e a "questão estilo prova"
> A AV2 (02/12) é prova escrita presencial, papel e caneta (Plano de Ensino). Segundo o relato do usuário, o professor avisou que haverá questão estilo prova sobre este conteúdo. **Qual será a questão não foi confirmado.** A única conta numérica do slide é o exemplo dos slides 12 e 13 (rede de 3 neurônios no XOR); é o candidato mais óbvio, mas isso é inferência minha. Treine as contas do forward, do δ e da atualização dos pesos até sair no automático (veja o treino e o simulado listados no final).

> [!note] Sobre o slide desta aula
> O arquivo se chama *"Aula 25 - Backpropagation"* e tem 16 slides. Quase todas as equações estão em **imagem**, e a figura grande "Backpropagation in a 3-Layer Neural Network" (com o forward em azul e o backward em vermelho) reaparece em vários slides. A capa diz "2026 | Maio" (cópia do modelo de slides; ignore). Esta nota segue a ordem dos slides e marca com *(complemento)* o que não está neles.

## Relembrando: o que a MLP tem e o que falta (slides 2 e 3)

O slide 2 resume a aula anterior: as redes MLP têm **múltiplas camadas** de Perceptrons e **funções de ativação** (sigmoide, tanh, ReLU) que introduzem **não linearidade**. A pergunta é: <mark style="background:#b9f6ca">como uma rede descobre que errou e quanto cada peso contribuiu para o erro</mark>?

Na [[22 Perceptron|Aula 22]] o Perceptron aprendia comparando a saída com o alvo (erro $e = t - y$). Isso só funciona onde existe alvo: no neurônio de saída. Nos neurônios das camadas ocultas **não existe alvo**, e a Aula 22 já tinha apontado essa limitação (a regra do Perceptron não treina a camada oculta). O backpropagation é a solução, e ele precisa de duas peças: um número que meça o erro (a **loss**) e uma forma de calcular o gradiente da loss em **cada** peso.

## Forward pass (slide 4)

O forward pass leva os dados **da entrada para a saída**. Em cada neurônio:

1. <mark style="background:#b9f6ca">Combinação linear: multiplica as entradas pelos pesos e soma o viés</mark>: $z = \sum_i w_i a_i + \text{viés}$.
2. <mark style="background:#b9f6ca">Ativação: aplica uma função não linear (sigmoide, ReLU, ...)</mark>: $a = f(z)$.
3. O resultado da última camada é a **previsão final** $\hat y$.

O slide mostra, como figura, a ideia da aula anterior: dois neurônios (cada um com uma reta como fronteira) combinados por um terceiro geram uma fronteira não linear.

> [!warning] O viés no exemplo do slide é uma entrada fixa de −1
> Na figura do exemplo (slide 12), o bias aparece como **uma entrada fixa igual a −1 com um peso próprio**: $z = w_1 a_1 + w_2 a_2 + \text{peso}\cdot(-1)$. Na Aula 22 somávamos "+ b". É a mesma coisa com $b = -\text{peso}$. Atenção a isso ao calcular: em $z_1 = -0{,}60$ do exemplo, o termo do viés é $0{,}6\cdot(-1)$.

## Loss function (slide 5)

<mark style="background:#b9f6ca">A loss é uma função que diz o quão longe a rede está da resposta certa; a meta do treino é minimizá-la</mark>. O slide usa o erro quadrático médio (o mesmo MSE da [[15 Regressão, Avaliação de Regressores e Otimização de Hiperparâmetros|Aula 15]]):

$$L = \frac{1}{n}\sum (y - \hat y)^2$$

Aqui $y$ é o valor **verdadeiro**, $\hat y$ a **previsão** e $n$ o número de exemplos.

> [!warning] Os nomes mudaram em relação à Aula 22
> Nos slides 5 e 8, **$y$ é o verdadeiro e $\hat y$ a previsão**. Na Aula 22 era $t$ o alvo e $y$ a saída. No slide 13, "(0 − 0,27)" é (alvo − saída). Mesmos objetos, nomes diferentes.

O slide 5 mostra também um gráfico das curvas de **loss de treino e de teste** ao longo das **épocas** (0 a 500): ambas caem depressa no começo e estabilizam perto de 0,15 (valores lidos da figura, aproximados), enquanto a acurácia sobe de uns 85% para uns 95%. O slide 11 diz o mesmo em palavras: o ciclo se repete centenas de vezes até o erro estabilizar. A comparação treino x teste é o raciocínio de overfitting das Aulas 14 e 15.

## Gradiente descendente (slide 6)

Os três fatos do slide: <mark style="background:#b9f6ca">o gradiente indica para qual direção o erro cresce</mark>, atualizamos os pesos na direção **oposta**, e a taxa de aprendizado controla o **tamanho do passo**:

$$w \leftarrow w - \eta\,\frac{\partial L}{\partial w}$$

com $w$ o peso, $\eta$ a taxa de aprendizado e $\partial L/\partial w$ o gradiente. A figura do slide mostra a loss como uma superfície acidentada com uma trajetória descendo até um vale.

> [!example]- Exemplo (complemento): $L(w) = (w-3)^2$, começando em $w = 0$
> O gradiente é $2(w - 3)$ e o mínimo está em $w = 3$. O fator por passo é $(1 - 2\eta)$:
>
> | $\eta$ | fator | $w$ após 10 passos | comportamento |
> |---|---|---|---|
> | 0,05 | 0,9 | 1,954 | converge devagar |
> | 0,4 | 0,2 | 3 | converge rápido |
> | 0,5 | 0 | 3 | acerta em 1 passo |
> | 0,95 | −0,9 | 1,954 | oscila e converge devagar |
> | 1,0 | −1 | 0 | oscila para sempre (0 ↔ 6) |
> | 1,1 | −1,2 | −15,575 | diverge |
>
> É a mesma lição de $\eta$ da Aula 22: pequeno é lento, grande oscila e pode divergir.

> [!tip] Ligação com a Aula 22 (complemento)
> A regra do Perceptron, $w \leftarrow w + \eta\,(t-y)\,x$, **não** é um gradiente descendente de uma loss: o degrau tem derivada 0 em quase todo ponto. Com uma ativação derivável (sigmoide) e $L=\tfrac12(t-y)^2$, o gradiente dá $\delta=\sigma'(z)\,(t-y)$ e $w \leftarrow w + \eta\,\delta\,x$, uma versão suave da mesma ideia. Por isso a ativação da MLP precisa ser derivável.

## Regra da cadeia (slide 7)

O problema (slide 7): <mark style="background:#b9f6ca">o peso do início da rede não afeta o erro diretamente: afeta o neurônio seguinte, que afeta o próximo, até afetar o erro</mark>. A ferramenta do cálculo para isso é a regra da cadeia: se $y$ depende de $u$, e $u$ depende de $x$, então

$$\frac{dy}{dx} = \frac{dy}{du}\cdot\frac{du}{dx}$$

As taxas de variação **se multiplicam**. Num peso da camada de saída a cadeia tem 3 elos; num peso da camada oculta, 5. E quando uma variável chega ao erro por mais de um caminho (a entrada $x_1$ da rede do exemplo alimenta dois neurônios ocultos), as contribuições dos caminhos **somam** *(complemento; é o que a figura grande do slide mostra para $\partial L/\partial x_1$)*.

## Backpropagation: camada de saída (slide 8)

Como o erro depende de várias etapas intermediárias, o slide multiplica três perguntas (a numeração das equações segue a ordem do slide):

| Eq. | Pergunta | Resultado |
|---|---|---|
| 1 | Quanto o erro muda quando a previsão muda? | $\dfrac{\partial L}{\partial \hat y} = -(y-\hat y)$ |
| 2 | Quanto a saída do neurônio muda antes da ativação? | $\dfrac{\partial \hat y}{\partial z_2} = \sigma'(z_2)$ |
| 3 | Quanto a entrada do neurônio muda quando alteramos o peso? | $\dfrac{\partial z_2}{\partial w_2} = a_1$ |
| 4 | Produto dos três termos (gradiente do peso $w_2$) | $\dfrac{\partial L}{\partial w_2} = -(y-\hat y)\,\sigma'(z_2)\,a_1$ |
| 5 | Delta da camada de saída | $\delta^{(L)} = -(y-\hat y)\,\sigma'(z_2)$ |
| 6 | Gradiente = delta × entrada | $\dfrac{\partial L}{\partial w_2} = \delta^{(L)}\,a_1$ |

A derivada da sigmoide (slide 12) tem uma forma curta, $\sigma'(x) = \sigma(x)\,(1-\sigma(x))$, com $\sigma(x) = \dfrac{1}{1+e^{-x}}$. O valor máximo é 0,25, em $z = 0$.

<mark style="background:#b9f6ca">O delta de um neurônio mede quanto o erro muda quando a soma desse neurônio muda; o gradiente de qualquer um de seus pesos é o delta vezes a entrada daquele peso</mark>.

> [!warning] Fator 2 da loss
> A loss do slide 5 não tem o ½, mas o slide 8 escreve $\partial L/\partial\hat y = -(y-\hat y)$ (sem o 2), como se $L = \tfrac12 (y-\hat y)^2$; a figura grande mostra $2(\hat y - y)$. O fator 2 só muda a escala do gradiente (equivale a trocar $\eta$ por $2\eta$). O exemplo numérico (slide 13) **não usa** o 2.

## Camadas intermediárias (slide 9)

<mark style="background:#b9f6ca">Não recalculamos tudo do zero: o delta da camada de saída é propagado para trás, para a camada oculta</mark>. O gradiente de qualquer peso é o delta daquele neurônio multiplicado pela entrada associada ao peso. Para um neurônio oculto ligado a um único neurônio da saída (slide 9):

$$\delta_1 = (\delta_2\, w_5)\,\sigma'(z_1)$$

e, em geral (slide 10), para a camada $l$:

$$\delta^{(l)} = \sigma'\!\big(z^{(l)}\big)\sum_k w_k\,\delta_k^{(l+1)}$$

A soma sobre $k$ junta a "culpa" de todos os neurônios da camada seguinte que dependem deste neurônio, ponderada pelos pesos que os ligam. Os pesos usados são os de **antes** da atualização.

## Backpropagation em resumo (slide 10)

| Etapa | Fórmula |
|---|---|
| Camada de saída | $\delta^{(L)} = (\hat y - y)\,\sigma'(z)$ |
| Camada oculta | $\delta^{(l)} = \sigma'(z^{(l)})\sum_k w_k\,\delta_k^{(l+1)}$ |
| Gradiente | $\dfrac{\partial L}{\partial w} = \delta\cdot\text{entrada}$ |
| Atualiza pesos | $w \leftarrow w - \eta\,\dfrac{\partial L}{\partial w}$ |

> [!warning] O sinal muda entre os slides
> No slide 8, $\delta^{(L)} = -(y-\hat y)\,\sigma'(z_2)$; no slide 10, $\delta^{(L)} = (\hat y - y)\,\sigma'(z)$ (é a mesma expressão). Os dois **subtraem**: $w - \eta\,\delta\,\text{entrada}$. Já no exemplo (slide 13) o delta é $\delta_3 = f(z_3)\,(1-f(z_3))\,(0-f(z_3))$, ou seja, $\sigma'\cdot(y-\hat y)$, de **sinal trocado**, e a atualização **soma**: $w + \eta\,\delta\,\text{entrada}$. As contas são equivalentes; **misturar** os dois sinais faz o peso andar para o lado errado.

## Ciclo de aprendizado (slide 11)

1. **Forward pass:** os dados entram, cruzam a rede e geram previsões.
2. **Compute loss:** calcula-se o tamanho do erro da rodada.
3. **Backward pass:** propaga-se a "culpa" do erro de trás para frente, calculando todos os gradientes.
4. **Update weights:** o otimizador altera os pesos pelo gradiente descendente.

<mark style="background:#b9f6ca">Uma época é quando todo o conjunto de dados passa por esse processo completo uma vez</mark>. O ciclo se repete centenas de vezes até a loss estabilizar perto de zero (o gráfico do slide 5).

> [!tip] Backpropagation não é o otimizador (complemento)
> O backpropagation **calcula os gradientes**; quem os usa para mexer nos pesos é o otimizador (aqui, o gradiente descendente). São duas coisas separadas, e a confusão é comum.

## Exemplo do slide (slides 12 e 13)

**Enunciado (slide 12).** Rede com 2 entradas, 2 neurônios ocultos (n₁ e n₂) e 1 de saída (n₃), ativação **sigmoide**, aprendendo o **XOR** (tabela: $(0,0)\to 0$, $(0,1)\to 1$, $(1,0)\to 1$, $(1,1)\to 0$). Os pesos abaixo foram **lidos da imagem do slide** (confira no arquivo): n₁ recebe 0,3 (de $x_1$), 0,4 (de $x_2$) e viés 0,6; n₂ recebe 0,2, 0,5 e viés 0,7; n₃ recebe 0,1 (de n₁), 0,9 (de n₂) e viés 1,0. Os vieses são entradas fixas de −1. A taxa de aprendizado é $\eta = 20$ (valor bem alto, usado no slide). O slide traz uma **tabela de σ(u)** com valores inteiros de $u$:

| $u$ | −8 | −4 | −2 | −1 | 0 | 1 | 2 | 4 | 8 |
|---|---|---|---|---|---|---|---|---|---|
| $\sigma(u)$ | 0,00 | 0,02 | 0,12 | 0,27 | 0,50 | 0,73 | 0,88 | 0,98 | 1,00 |

O slide 13 resolve **apenas o padrão (0, 0), alvo 0, e só a camada de saída**:

> [!example]- Solução do exemplo, como no slide (padrão (0,0), tabela de σ, η = 20)
> **Forward.**
> - $z_1 = 0{,}3\cdot 0 + 0{,}4\cdot 0 + 0{,}6\cdot(-1) = -0{,}60$ → pela tabela, o valor mais próximo de $-0{,}6$ é $u=-1$: $f(z_1) = 0{,}27$.
> - $z_2 = 0{,}2\cdot 0 + 0{,}5\cdot 0 + 0{,}7\cdot(-1) = -0{,}70$ → $f(z_2) = 0{,}27$.
> - $z_3 = 0{,}1\cdot 0{,}27 + 0{,}9\cdot 0{,}27 + 1{,}0\cdot(-1) = -0{,}73$ → $f(z_3) = 0{,}27$. Então $\hat y = 0{,}27$.
>
> **Delta da saída** (convenção do slide 13, $\sigma'\cdot(y-\hat y)$):
> $\delta_3 = 0{,}27\,(1-0{,}27)\,(0-0{,}27) = -0{,}0532 \approx -0{,}05$.
>
> **Atualização da camada de saída** ($w \leftarrow w + \eta\,\delta_3\,\text{entrada}$, usando $\delta_3 = -0{,}05$):
> - $W_{13} = 0{,}1 + 20\cdot 0{,}27\cdot(-0{,}05) = -0{,}17$ (o slide escreve $-0{,}2$).
> - $W_{23} = 0{,}9 + 20\cdot 0{,}27\cdot(-0{,}05) = 0{,}63$ (o slide escreve $0{,}6$).
> - $W_{03}$ (viés de n₃) $= 1 + 20\cdot(-1)\cdot(-0{,}05) = 2$.
>
> Sem arredondar $\delta_3$ (−0,0532): $W_{13} = -0{,}1874$; $W_{23} = 0{,}6126$; $W_{03} = 2{,}0643$.

> [!warning] Três armadilhas desse exemplo
> 1. **A tabela usa o valor mais próximo.** $z_1$, $z_2$ e $z_3$ ($-0{,}60$, $-0{,}70$, $-0{,}73$) viram todos $0{,}27$. Com a calculadora: $\sigma(-0{,}6) = 0{,}354$; $\sigma(-0{,}7) = 0{,}332$; encadeando os valores exatos, $z_3 = -0{,}666$ e $\hat y = 0{,}339$. Em prova, leia se o enunciado manda usar a tabela ou a calculadora.
> 2. **Arredondamento.** O slide arredonda $\delta_3$ para 2 casas ($-0{,}0532 \to -0{,}05$) e mostra os pesos com 1 casa ($-0{,}17 \to -0{,}2$; $0{,}63 \to 0{,}6$). Declare a precisão que você adotar.
> 3. **Empates na tabela nos outros padrões.** Para $(0,1)$, $(1,0)$ e $(1,1)$ aparecem valores de $z$ exatamente no meio de dois pontos da tabela (por exemplo $z_3 = -0{,}5$, a 0,5 de $-1$ e a 0,5 de $0$): a tabela é **ambígua**. Só o padrão $(0,0)$ é conferível com ela.

> [!example]- Complemento: o que o slide não calcula — a camada oculta (padrão (0,0), tabela, η = 20)
> Delta dos neurônios ocultos (pesos de n₃ **antes** da atualização, $\delta_3 = -0{,}0532$ sem arredondar):
> - $\delta_1 = f(z_1)\,(1-f(z_1))\cdot W_{13}\cdot\delta_3 = 0{,}27\cdot 0{,}73\cdot 0{,}1\cdot(-0{,}0532) = -0{,}00105$.
> - $\delta_2 = 0{,}27\cdot 0{,}73\cdot 0{,}9\cdot(-0{,}0532) = -0{,}00944$.
>
> Como as entradas do padrão (0,0) são zero, os pesos vindos de $x_1$ e $x_2$ **não mudam**; só os vieses mudam: viés de n₁ $= 0{,}6 + 20\cdot(-0{,}00105)\cdot(-1) = 0{,}621$; viés de n₂ $= 0{,}7 + 20\cdot(-0{,}00944)\cdot(-1) = 0{,}8888$. Arredondar $\delta_1$ e $\delta_2$ a 2 casas **zeraria** quase tudo ($\delta_1 \to 0{,}00$, $\delta_2 \to -0{,}01$): em exercícios de camada oculta use mais casas.
>
> Pela **calculadora** (sem tabela), o mesmo padrão dá $\hat y = 0{,}3394$; $\delta_3 = -0{,}0761$; $W_{13} = -0{,}4393$; $W_{23} = 0{,}3950$; $W_{03} = 2{,}5220$; $\delta_1 = -0{,}00174$; $\delta_2 = -0{,}01518$; viés de n₁ $= 0{,}6348$ e de n₂ $= 1{,}0037$.

> [!tip] Conferência independente
> Todos os números acima foram reproduzidos por uma simulação separada (Python, com frações exatas no modo tabela) e conferidos contra diferenças finitas da loss. Os pesos da figura vêm da leitura da imagem; só o padrão $(0,0)$ do slide permite conferir a leitura, e ele bate com $z_1 = -0{,}60$, $z_2 = -0{,}70$ e $z_3 = -0{,}73$.

## CIFAR-10 (slide 14)

O slide 14 apresenta, como contexto de aplicação, o conjunto **CIFAR-10**: 60 mil imagens coloridas (50 mil de treino e 10 mil de teste), RGB, 32 × 32 pixels (3 canais), dados normalizados para $[0,1]$, e a tarefa de classificar cada imagem em uma de 10 categorias (avião, automóvel, pássaro, gato, cachorro, navio, caminhão, etc.). O slide não traz contas sobre ele; é o tipo de problema em que a MLP e o backpropagation entram na prática (complemento: uma imagem 32 × 32 × 3 vira um vetor de 3072 entradas).

## Material interativo desta aula

Cada conceito tem uma página animada (passo a passo, com explorers) em `aulas-html/av2/`, ligadas pela barra lateral (seção *Aula 25 — Backpropagation*):

- `conceito-backprop-forward-loss.html` — forward pass e loss
- `conceito-backprop-gradiente-descendente.html` — gradiente descendente e o efeito de η
- `conceito-backprop-regra-cadeia.html` — regra da cadeia, conferida por diferenças finitas
- `conceito-backprop-camada-saida.html` — equações 1 a 6 e o δ da camada de saída
- `conceito-backprop-camadas-ocultas.html` — δ propagado para a camada oculta
- `conceito-backprop-ciclo-treino.html` — o ciclo forward, loss, backward, update
- `conceito-backprop-exemplo-slide.html` — o exemplo dos slides 12 e 13, completo
- `conceito-backprop-derivada-sigmoide.html` — σ′ = σ(1 − σ) e o gradiente que some

Para treinar a conta (exercícios no mesmo formato da Aula 22: você digita a resposta e confere): `treino-backprop-calculo.html`, `simulado-redes-neurais.html` (estilo prova) e `cheatsheet-mlp-backprop.html` (resumo A4 de MLP e backpropagation).

## Referências

- Slide oficial: `Slides 2026.2/[CESAR School] - AM - Aula 25 - Backpropagation.pptx` (cópia local).
- GÉRON, Aurélien. *Hands-On Machine Learning with Scikit-Learn, Keras, and TensorFlow*, 2ª ed., O'Reilly, 2019 — **Capítulo 10** (citado no slide): MLP e backpropagation.
- Complementos desta nota (marcados *(complemento)*): exemplo da parábola de gradiente descendente, ligação com a regra do Perceptron, soma de contribuições em caminhos múltiplos, delta da camada oculta no exemplo. São conhecimento consolidado da área, **não verificados online nesta sessão**.

---
**Próxima:** (a definir — conferir o slide real da próxima aula antes de assumir o conteúdo)
