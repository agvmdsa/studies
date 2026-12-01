# Como construir uma árvore de regressão via MSE

Documento de referência só sobre esse procedimento específico — o algoritmo completo, o porquê de cada passo, as pegadinhas mais comuns, e como representar o resultado no final. Complementa [[15 Regressão, Avaliação de Regressores e Otimização de Hiperparâmetros]] (onde o conceito é introduzido) e `aulas-html/av1/parte2/treino-arvore-regressao.html` (onde você treina com exercícios variados).

## Visão geral: o que você está realmente decidindo em cada nó

A cada nó da árvore, você está respondendo a mesma pergunta sempre: **"esse grupo de exemplos já está homogêneo o suficiente, ou vale a pena dividi-lo mais?"** — e, se vale, **"dividir por qual atributo reduz mais a heterogeneidade?"**

<mark style="background:#b9f6ca">O motivo de usar MSE como régua dessa heterogeneidade é um fato estatístico: a média de um grupo é, matematicamente, o valor que minimiza a soma dos desvios ao quadrado daquele grupo</mark> — ou seja, "menor MSE possível" e "melhor previsão possível (a média)" são a mesma coisa. É por isso que toda a lógica de construir a árvore se resume a ir cortando os dados em grupos cada vez mais homogêneos (MSE cada vez menor), até não conseguir melhorar mais.

## O algoritmo completo, passo a passo

1. Comece no nó atual (a raiz, na primeira vez) com todos os exemplos que caem ali.
2. Calcule a **média** e o **MSE** desse nó.
3. Decida se o nó para aqui (vira **folha**) ou continua:
   - Para se **MSE = 0** — o grupo já é homogêneo, não dá pra melhorar.
   - Para se **não resta nenhum atributo** ainda não usado nesse caminho específico — mesmo que o MSE ainda seja diferente de zero.
   - Caso contrário, siga pro passo 4.
4. Para **cada** atributo ainda disponível (não usado nesse caminho): simule a divisão que ele geraria — calcule a média e o MSE de cada subgrupo resultante, e combine num **MSE ponderado** (pelo tamanho de cada subgrupo em relação ao total).
5. Compare os MSEs ponderados de **todos** os atributos candidatos testados no passo 4. Escolha o de **menor** valor — esse é o split desse nó.
6. O split cria 2 (ou mais) nós filhos. Repita os passos 2–6 **separadamente, em cada filho** — considerando que o atributo usado neste nó já está "gasto" apenas nesse caminho específico (os outros caminhos da árvore ainda podem usá-lo, se ainda não o usaram).
7. A árvore está completa quando **todos** os ramos tiverem parado (passo 3).

> [!tip] Não existe ordem obrigatória
> No passo 4, a ordem em que você calcula os atributos candidatos não importa — você precisa calcular **todos** antes de decidir, mas pode fazer isso em qualquer ordem. O resultado (qual atributo vence) não muda.

## Por que cada passo existe (o raciocínio, não só a receita)

- **Por que calcular média e MSE do nó primeiro:** a média já é a melhor previsão possível para aquele grupo (ver seção anterior); o MSE mede o quanto esse grupo ainda está "espalhado" — é a régua que vamos usar para comparar antes/depois de qualquer split proposto.
- **Por que testar todos os atributos candidatos, não só um:** você só sabe qual divide melhor **comparando** o resultado de cada opção — não tem como adivinhar sem calcular, porque qual atributo separa melhor depende inteiramente dos dados específicos daquele nó (não existe um atributo que "sempre" vence).
- **Por que escolher o menor MSE ponderado:** é a divisão que mais reduz a heterogeneidade total — a definição operacional de "melhor split" nesse critério.
- <mark style="background:#ff8a80">Por que parar quando MSE=0:</mark> dividir mais não teria efeito — não existe grupo "mais homogêneo que perfeitamente homogêneo" (variância zero é o mínimo possível). Insistir em dividir ali seria só desperdício de trabalho.
- <mark style="background:#ff8a80">Por que parar quando não resta atributo:</mark> você literalmente esgotou as perguntas que pode fazer sobre esses dados — a árvore bateu no limite da informação disponível naquele caminho, mesmo que ainda sobre variação não explicada (MSE residual ≠ 0). <mark style="background:#ff8a80">Essas são duas causas de parada diferentes e independentes</mark> — uma pode acontecer sem a outra, e confundir as duas é pegadinha confirmada (ver Exercício 4 de `treino-arvore-regressao.html`).
- **Por que, dentro de um ramo, você só testa os atributos que não foram usados *nesse caminho*:** um atributo binário/categórico já usado num nó não tem mais nada de novo para oferecer dentro daquele ramo específico — ele já particionou os dados daquele jeito; testá-lo de novo no mesmo caminho não mudaria nada, porque todos os exemplos daquele ramo já compartilham o mesmo valor dele.

## Erros comuns (pegadinhas já discutidas)

> [!warning] "Depois de escolher o atributo vencedor, eu olho dentro dele"
> Não — você olha dentro dos **ramos (filhos)** que esse atributo criou, testando aí os atributos **restantes** (os que ainda não foram usados nesse caminho). O atributo vencedor não é testado de novo dentro dos seus próprios ramos.

> [!warning] "MSE=0 só acontece com 1 exemplo na folha"
> Falso — MSE=0 acontece sempre que **todos os valores do grupo são idênticos**, com qualquer quantidade de exemplos (até 2, 3 ou mais exemplos iguais entre si dão MSE=0). Um único exemplo é só o jeito mais comum disso acontecer em datasets pequenos de prova.

> [!warning] "Parar de dividir" sempre significa que o nó está perfeito
> Falso — pode parar por **MSE já zero** (nó realmente homogêneo) ou por **falta de atributo** (nó ainda heterogêneo, mas sem mais nenhuma pergunta disponível pra refinar). São motivos diferentes, com implicações diferentes sobre a qualidade daquela folha.

> [!tip] Atalho pra calcular MSE/variância sem decorar a fórmula de desvio
> $$\text{Var} = \frac{1}{n}\sum x_i^2 - \left(\frac{1}{n}\sum x_i\right)^2$$
> Isto é, a média dos quadrados dos valores, menos o quadrado da média dos valores — mesma matemática da definição tradicional (desvio até a média, ao quadrado), só reorganizada pra evitar subtrair a média de cada valor individualmente antes de elevar ao quadrado. Dedução completa em `aulas-html/av1/parte2/cheatsheet-ensemble-regressao.html`, bloco 7.

## Como representar a árvore no final (e por que isso ajuda)

<mark style="background:#80d8ff">Desenhar a árvore com ├──/└── é válido numa prova escrita — tem precedente direto na Lista de Exercícios 4 do próprio professor (Questão 5), que já traz uma árvore de classificação desenhada exatamente nesse formato.</mark> É mais fácil de contar nós e folhas corretamente do que descrever a estrutura em texto corrido, e reduz erro bobo de contagem.

Boas práticas de representação:
- Anote explicitamente cada nó como **[raiz]**, **[interno]** ou **[folha]** — facilita responder perguntas de contagem sem precisar recontar na cabeça.
- Em cada folha, anote o **valor previsto** (a média daquele grupo) e **quantos exemplos** caíram ali — informação que as perguntas de V/F quase sempre pedem.
- Se uma folha tiver MSE=0 com mais de 1 exemplo, anote isso explicitamente (ex.: "2 ex., valores idênticos") — é exatamente o tipo de detalhe que uma pegadinha de prova testa.

## Exemplo completo, do início ao fim

Dataset: prever **Horas de estudo** a partir de **Dificuldade** (Fácil/Difícil) e **Experiência** (Novato/Experiente).

| Dificuldade | Experiência | Horas |
|---|---|---|
| Fácil | Novato | 3 |
| Fácil | Novato | 4 |
| Fácil | Experiente | 1 |
| Difícil | Novato | 8 |
| Difícil | Experiente | 5 |
| Difícil | Experiente | 6 |

**Passo 1–2 (raiz):** valores $3,4,1,8,5,6$. Média $=27/6=4{,}5$. Desvios: $-1{,}5,-0{,}5,-3{,}5,3{,}5,0{,}5,1{,}5$. Quadrados: $2{,}25,0{,}25,12{,}25,12{,}25,0{,}25,2{,}25$. Soma $=29{,}5$. $\text{MSE}_{\text{raiz}}=29{,}5/6\approx4{,}92$ — diferente de zero, e ainda restam as duas features: continua pro passo 3–4.

**Passo 3–4 (testar as duas features na raiz):**
- Por **Dificuldade**: Fácil$=\{3,4,1\}$ (média $2{,}667$, MSE$\approx1{,}556$); Difícil$=\{8,5,6\}$ (média $6{,}333$, MSE$\approx1{,}556$) → ponderado $=\frac36(1{,}556)+\frac36(1{,}556)=1{,}556$.
- Por **Experiência**: Novato$=\{3,4,8\}$ (média $5$, MSE$\approx4{,}667$); Experiente$=\{1,5,6\}$ (média $4$, MSE$\approx4{,}667$) → ponderado $=4{,}667$.

**Passo 5:** $1{,}556 < 4{,}667$ → **Dificuldade vence**, é o split da raiz.

**Passo 6 (repetir em cada filho, só com a feature que resta — Experiência):**
- Dentro de **Fácil** (MSE$=1{,}556\neq0$, resta Experiência): Novato$\{3,4\}$ média $3{,}5$, MSE$=0{,}25$; Experiente$\{1\}$ 1 ex., MSE$=0$ → ambos param (MSE=0 ou, no caso do Novato, não resta mais feature).
- Dentro de **Difícil** (MSE$=1{,}556\neq0$, resta Experiência): Novato$\{8\}$ 1 ex., MSE$=0$; Experiente$\{5,6\}$ média $5{,}5$, MSE$=0{,}25$.

**Passo 7 (árvore completa):**

```text
Dificuldade?                        [nó 1 — raiz, interno]
├── Fácil
│   └── Experiência?                [nó 2 — interno]
│       ├── Novato     → ŷ = 3,5  (2 exemplos)   [nó 3 — folha]
│       └── Experiente → ŷ = 1    (1 exemplo)    [nó 4 — folha]
└── Difícil
    └── Experiência?                [nó 5 — interno]
        ├── Novato     → ŷ = 8    (1 exemplo)    [nó 6 — folha]
        └── Experiente → ŷ = 5,5  (2 exemplos)   [nó 7 — folha]
```

7 nós, 4 folhas, 3 nós internos — contado direto do desenho, sem precisar confiar em descrição em texto.

> [!warning] A raiz conta como nó
> "Nó" é o termo guarda-chuva pra **qualquer** ponto da árvore — raiz, nó interno e folha são **tipos** de nó, não categorias separadas de "nó". A raiz também é um nó interno (ela também faz uma pergunta e tem filhos), só que é o primeiro, sem pai. Por isso a contagem certa aqui é **1 raiz + 2 nós internos (não-raiz) + 4 folhas = 7 nós no total** — nunca "esquecer" a raiz da contagem, tipo responder "2 nós e 4 folhas" contando só os "Experiência?" como nó e deixando a raiz de fora.

## Onde praticar

- `aulas-html/av1/parte2/treino-arvore-regressao.html` — 4 exercícios variados (árvore simétrica, assimétrica, MSE=0 com múltiplos exemplos, parada por falta de atributo).
- `aulas-html/av1/parte2/simulado-av1-parte2-completo.html` — Questão 2, no formato completo de prova.
- `Checklist de revisão AV1 Parte 2.md` — Exercício A, com gabarito.
