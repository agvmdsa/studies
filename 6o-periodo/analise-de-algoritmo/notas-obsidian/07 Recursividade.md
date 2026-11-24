# 07 Recursividade

⬅ [[06 Árvores]] | ➡ [[08 Revisão de Grafos]]

## O que é / pra que serve
Recursividade é a técnica de resolver um problema resolvendo instâncias menores do mesmo problema. Como resume Cormen, "para a recursão funcionar, duas propriedades devem valer: [...] deve haver um ou mais casos-base, nos quais computamos a solução diretamente sem recursão [e] cada chamada recursiva do procedimento deve ser a uma instância menor do mesmo problema que eventualmente chegará a um caso-base" (Cormen, *Desmistificando Algoritmos*, p. 19). 

É a base natural dos algoritmos dividir para conquistar (ex.: Merge Sort), embora o slide destaque que existem algoritmos dividir para conquistar implementados de forma iterativa e não recursiva. 

Sobre o trade-off de usar recursão, o slide traz a frase de Leigh Caldwell citada por Bhargava: "Os loops podem melhorar o desempenho do seu programa. 

A recursão melhora o desempenho do seu programador. Escolha o que for mais importante para a sua situação" (Bhargava, *Entendendo Algoritmos*, p. 73) — reforçando que algoritmos recursivos normalmente têm desempenho pior de tempo e espaço, mas ganham em clareza.

## Como funciona
Mecanismo básico: cada chamada recursiva empilha um novo quadro de execução (pilha de chamadas) até que uma chamada atinja o caso base; a partir daí as chamadas retornam e vão "desempilhando", combinando os resultados parciais no caminho de volta.

Exemplo mínimo (FATORIAL, Cormen p. 19-20):
```
Procedimento FATORIAL (n)
  Se n = 0
    retorne 1          ← caso base
  Caso contrário
    retorne n * FATORIAL(n − 1)   ← caso recursivo, instância menor (n−1)
```

O slide também traz um contraexemplo proposital, o FATORIAL-DO-MAL (BAD-FACTORIAL no original), que usa a identidade matematicamente correta $n! = (n+1)!/(n+1)$, mas chama recursivamente uma instância **maior** $(n+1)$ em vez de menor:
```
Procedimento FATORIAL-DO-MAL (n)
  Se n = 0
    retorne 1
  Caso contrário
    retorne FATORIAL-DO-MAL(n + 1)/(n+1)
```
Chamar FATORIAL-DO-MAL(1) gera FATORIAL-DO-MAL(2), depois (3), e assim por diante, nunca atingindo o caso base $n=0$ — o resultado é estouro de pilha. A lição do slide: matemática correta não garante recursão correta; é preciso que a chamada recursiva convirja para o caso base.

Como montar a recorrência de um algoritmo dividir para conquistar: segundo Dasgupta, Papadimitriou e Vazirani (citados no slide), "eles resolvem um problema de tamanho n resolvendo de forma recursiva [...] a subproblemas de tamanho n/b e então combinando essas respostas num tempo $O(n^d)$" (Dasgupta et al., *Algorithms*, 2006, p. 49, tradução do slide). Ou seja, a recorrência geral tem a forma:

**$T(n) = a \cdot T(n/b) + O(n^d)$**

onde:
- $a$ = número de chamadas recursivas (subproblemas) geradas em cada nível;
- $b$ = fator pelo qual o tamanho do problema é dividido (subproblema tem tamanho $n/b$);
- $n^d$ = custo do trabalho feito fora das chamadas recursivas (dividir + combinar).

O slide resolve essa recorrência diretamente pelo Teorema Mestre, sem detalhar os métodos de árvore de recorrência ou substituição — se a prova cobrir esses métodos alternativos, **verificar com o professor**, pois não aparecem nos slides desta aula.

**Teorema Mestre** (Dasgupta, Papadimitriou e Vazirani, 2006, p. 49): se $T(n) = a \cdot T(n/b) + O(n^d)$ para constantes $a > 0$, $b > 1$ e $d \geq 0$, então:
- $T(n) = O(n^d)$, se $d > \log_b(a)$
- $T(n) = O(n^d \log n)$, se $d = \log_b(a)$
- $T(n) = O(n^{\log_b a})$, se $d < \log_b(a)$

## Como extrair a, b, d direto do pseudocódigo (o professor pode pedir isso sem já dar a recorrência)
Às vezes você não recebe $T(n) = aT(n/b) + O(n^d)$ de bandeja — recebe o pseudocódigo do algoritmo e precisa extrair a recorrência sozinho antes de aplicar o Teorema Mestre.

| Parte | O que é | Onde procurar no código | Padrões comuns |
|---|---|---|---|
| $a$ | quantas chamadas recursivas *realmente rodam* numa execução | conte as chamadas à própria função, separando: estão em sequência (todas rodam) ou dentro de um `se/senão` (só uma roda)? | 2 chamadas seguidas → $a=2$; 1 chamada dentro de `se/senão` → $a=1$ (mesmo que o código escreva 2 alternativas); laço fixo `para i=1 até k` chamando a recursão → $a=k$ |
| $b$ | por qual fator o tamanho diminui | olhe o argumento passado na chamada recursiva | `n/2` → $b=2$; `n/3` → $b=3$; se o argumento vem de uma variável calculada em tempo de execução (não é fração fixa de $n$) → **não se aplica** |
| $d$ | custo de tudo que NÃO é chamada recursiva | apague mentalmente as linhas de chamada recursiva e some o resto: laços, merges, comparações | um laço simples pelo array → $O(n)$=$d=1$; só comparação → $O(1)$=$d=0$; laço aninhado → $O(n^2)$=$d=2$ |

Isso cobre os 3 formatos que aparecem na prática: **chamadas sequenciais**, **chamada dentro de `if/else`** (a pegadinha — só uma roda) e **laço chamando a recursão um número fixo de vezes**.

**Exemplo — Merge Sort (chamadas sequenciais):**
```
MERGE-SORT(A, inicio, fim)
  se inicio < fim:
    meio = (inicio+fim)/2
    MERGE-SORT(A, inicio, meio)
    MERGE-SORT(A, meio+1, fim)
    MERGE(A, inicio, meio, fim)
```
Duas chamadas sequenciais (sempre as duas rodam) → $a=2$. Cada uma recebe metade do intervalo → $b=2$. O que sobra é `MERGE`, que percorre todo o intervalo → $O(n)$ → $d=1$. Resultado: $T(n)=2T(n/2)+O(n)$, já resolvido acima.

**Exemplo — Busca Binária recursiva (a pegadinha do if/else):**
```
BUSCA-BINARIA(A, inicio, fim, v)
  se inicio > fim: retorne NIL
  meio = (inicio+fim)/2
  se A[meio] = v: retorne meio
  senao se A[meio] < v: retorne BUSCA-BINARIA(A, meio+1, fim, v)
  senao: retorne BUSCA-BINARIA(A, inicio, meio-1, v)
```
O código *escreve* duas chamadas recursivas, mas elas estão dentro de um `senao se/senao` — só uma roda por vez. Então $a=1$ (não 2), $b=2$ (recebe metade do intervalo), $d=0$ (só a comparação `A[meio]=v`). Resultado: $T(n)=T(n/2)+O(1)$ → caso 2 → $O(\log n)$.

**Exemplo — laço chamando a recursão um número fixo de vezes:**
```
MULT(X, Y, n)
  se n = 1: retorne X*Y
  para i = 1 a 8:
    MULT(bloco_i(X,Y), n/2)
  COMBINA-BLOCOS(n)
```
O laço `para i=1 a 8` roda 8 vezes fixas (não depende de $n$, é sempre 8), e cada iteração chama a recursão → $a=8$. Cada chamada recebe `n/2` → $b=2$. `COMBINA-BLOCOS` soma submatrizes, custando $O(n^2)$ → $d=2$. Resultado: $T(n)=8T(n/2)+O(n^2)$ → $\log_2(8)=3>2$ → caso 3 → $O(n^3)$ (multiplicação de matrizes recursiva ingênua).

## Complexidade
A complexidade final de um algoritmo recursivo dividir para conquistar deriva da resolução da recorrência $T(n) = a \cdot T(n/b) + O(n^d)$, comparando $d$ (custo do trabalho "fora" da recursão) com $\log_b(a)$ (taxa de crescimento do número de subproblemas). O caso que se aplica no Teorema Mestre depende de qual dos dois termos domina assintoticamente.

Exemplo do slide — Merge Sort: $T(n) = 2 \cdot T(n/2) + O(n)$, logo $a=2$, $b=2$, $d=1$. Como $\log_2(2) = 1 = d$, cai no caso 2 do teorema: **$T(n) = O(n \log n)$**. O slide reforça, citando Cormen, que essa é "uma troca que você deve fazer sem pensar duas vezes" frente aos $O(n^2)$ do pior caso de ordenação por seleção/inserção — mas ressalva duas desvantagens do Merge Sort: fator constante mais alto oculto na notação assintótica, e o fato de não ser in-place (precisa copiar o vetor de entrada inteiro em vetores auxiliares).

Recorrências comuns citadas/derivadas na aula e sua complexidade final:
- $T(n) = T(n-1) + O(1)$ → $O(n)$ (recursão linear simples, ex. estrutura do fatorial)
- $T(n) = 2 \cdot T(n/2) + O(n)$ → $O(n \log n)$ (Merge Sort — caso 2 do Teorema Mestre)
- $T(n) = 8 \cdot T(n/2) + O(n^2)$ → $O(n^3)$ (multiplicação de matrizes recursiva do Exercício 1 — caso 3 do Teorema Mestre)

## Exemplo passo a passo
Merge Sort sobre o vetor `[5, 3, 1, 9, 7, 2, 4, 5, 8, 3]` (exemplo do slide):

1. **Dividir**: o vetor de 10 elementos é dividido no meio em `[5,3,1,9,7]` e `[2,4,5,8,3]`.
2. Cada metade é dividida recursivamente: `[5,3,1,9,7]` → `[5,3,1]` e `[9,7]`; `[5,3,1]` → `[5,3]` e `[1]`; `[5,3]` → `[5]` e `[3]`. O mesmo ocorre no ramo direito até restarem subvetores de tamanho ≤ 1 (caso base: p ≥ r).
3. **Combinar (merge) subindo na árvore de chamadas**: `[5]` e `[3]` são intercalados em `[3,5]`; `[3,5]` intercalado com `[1]` gera `[1,3,5]`; `[9]` e `[7]` formam `[7,9]`; `[1,3,5]` intercalado com `[7,9]` fecha a primeira metade em `[1,3,5,7,9]`.
4. O mesmo processo ocorre no ramo direito: `[2,4,5,8,3]` → ... → segunda metade ordenada `[2,3,4,5,8]`.
5. **Merge final**: `[1,3,5,7,9]` intercalado com `[2,3,4,5,8]` produz o vetor totalmente ordenado `[1,2,3,3,4,5,5,7,8,9]`.

Resolução da recorrência para este algoritmo pelo Teorema Mestre: $T(n) = 2 \cdot T(n/2) + O(n^1)$ → $a=2$, $b=2$, $d=1$ → $\log_2(2) = 1 = d$ → caso 2 → **$T(n) = O(n \log n)$**, exatamente como o slide calcula.

## Pegadinhas de prova
- **Esquecer o caso base ou definir um caso base que nunca é alcançado.** O contraexemplo do FATORIAL-DO-MAL do slide mostra que uma fórmula matematicamente correta ($n! = (n+1)!/(n+1)$) pode gerar uma recursão que caminha para instâncias **maiores** em vez de menores, nunca atingindo o caso base — resultado prático: estouro de pilha. Sempre verifique se a chamada recursiva se aproxima do caso base.
- **Montar a recorrência errada ao aplicar o Teorema Mestre**, confundindo o que entra em $a$, $b$ e $d$. No Exercício 1 (multiplicação de matrizes quadradas recursiva), há **8** chamadas recursivas ($a=8$), cada uma sobre submatrizes de tamanho $n/2$ ($b=2$), e o custo fora da recursão é a soma de submatrizes $n/2 \times n/2$, que é $O(n^2)$ ($d=2$). Aplicando o teorema: $\log_2(8) = 3 > d = 2$ → caso 3 → $T(n) = O(n^{\log_2(8)})$ = **$O(n^3)$** — ou seja, essa versão recursiva "ingênua" não ganha nada assintoticamente em relação à multiplicação de matrizes tradicional $O(n^3)$.
- **Confundir número de subproblemas com tamanho do subproblema.** No Exercício 2 (Hoare-Select), o algoritmo faz **apenas uma** chamada recursiva por invocação (o `se ... senão` escolhe um único ramo, nunca os dois), logo $a=1$ — diferente do Merge Sort, que sempre dispara duas chamadas. Além disso, o tamanho do subproblema `k` depende do resultado do particionamento (dado de entrada), e não é uma fração fixa de $n$, o que quebra a premissa do Teorema Mestre de que $a$, $b$ e $d$ sejam constantes para qualquer $n$. Encaixar mecanicamente essa recorrência no Teorema Mestre (assumindo, por exemplo, $b=2$ "no caso médio") é um erro comum de prova — **verificar com o professor** qual o tratamento esperado para recorrências desse tipo (partição desbalanceada / dependente dos dados), já que os slides não cobrem métodos alternativos (substituição, árvore de recorrência, análise amortizada) para esse caso.
- **Lendo pseudocódigo: contar chamadas dentro de `se/senão` como se fossem todas simultâneas.** Só uma alternativa roda por chamada — o `a` real é 1, não o número de linhas de chamada recursiva escritas no código.
- **Uma recorrência da forma $T(n) = T(n-1) + O(1)$ (como o fatorial) não é do formato $T(n) = aT(n/b) + O(n^d)$** — a redução é por subtração ($n-1$), não por divisão ($n/b$). O Teorema Mestre não se aplica a esse formato; resolve-se por desenrolamento direto (dá $O(n)$).
- **Achar que matemática correta garante recursão correta** — ver o contraexemplo do FATORIAL-DO-MAL: a igualdade é válida, mas a recursão não converge.
- **Trocar $\log_b(a)$ por $\log_a(b)$, ou esquecer de comparar $d$ com $\log_b(a)$** antes de escolher qual dos três casos do Teorema Mestre se aplica.

## Fonte primária
- Slides oficiais: `7 - AA - Recursividade.pdf` e `7 - AA - Exercícios.pdf` (prof. Rafael Ribeiro)
- Livro-texto: CLRS (Cormen et al., 2ª ed.), capítulo sobre Recorrências / Goodrich & Tamassia, capítulo equivalente
- Ficou alguma dúvida? Pergunte ao seu professor/agente de estudo antes de seguir pro próximo tópico.

⬅ [[06 Árvores]] | ➡ [[08 Revisão de Grafos]]
