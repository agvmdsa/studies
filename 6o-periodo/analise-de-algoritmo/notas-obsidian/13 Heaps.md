# 13 Heaps

⬅ [[11 Algoritmos para Strings]] | ➡ [[14 Busca Exaustiva]]

## O que é / pra que serve
Um heap binário é um arranjo (array) que pode ser visto como uma árvore binária quase completa: todos os níveis estão completamente preenchidos, exceto possivelmente o mais baixo, que é preenchido a partir da esquerda. O arranjo tem dois atributos — comprimento (capacidade total) e tamanho (quantos elementos do heap estão de fato armazenados, e que pode diminuir/aumentar conforme elementos são removidos/inseridos). Existem dois tipos: heap de máximo, em que $A[PAI(i)] \geq A[i]$ para todo nó (o maior elemento fica na raiz), e heap de mínimo, em que $A[PAI(i)] \leq A[i]$ (o menor elemento fica na raiz). Serve como estrutura de dados preferida quando a aplicação precisa computar rapidamente o mínimo ou o máximo de um conjunto de objetos que muda dinamicamente (Roughgarden, *Algorithms Illuminated*, p. 104) — é o meio-termo entre um array desordenado (consulta ao máximo O(n), inserção O(1)) e um array ordenado (consulta O(1), inserção O(n)): o heap faz as duas coisas em $O(\log n)$.

## De onde vêm as fórmulas de índice (pai, filho esquerda, filho direita)
As fórmulas $PAI(i) = \lfloor i/2 \rfloor$, $FILHO\text{-}ESQUERDA(i) = 2i$ e $FILHO\text{-}DIREITA(i) = 2i+1$ não são regras arbitrárias — elas caem direto da forma como os nós são numerados: **nível por nível, da esquerda pra direita**, e cada nó, ao ser "aberto", recebe as **próximas duas posições livres** como filhos.

Simulando isso com um contador de "próxima posição livre" (que começa em 2, porque a posição 1 já é a raiz):

| Processando o nó | Posição livre (antes) | Filho esquerda | Filho direita | Posição livre (depois) |
|---|---|---|---|---|
| 1 (raiz) | 2 | **2** | **3** | 4 |
| 2 | 4 | **4** | **5** | 6 |
| 3 | 6 | **6** | **7** | 8 |
| 4 | 8 | **8** | **9** | 10 |

Reparem: quando chega a vez do nó `i`, a posição livre naquele momento é sempre `2i`. Isso é a consequência direta de cada nó já processado ter consumido exatamente 2 posições novas — não é coincidência. Conferindo na árvore:

```
              1
           /     \
          2       3
        /  \    /   \
       4    5  6     7
```

Nó `1`: filhos `2` (=2×1) e `3` (=2×1+1) ✓. Nó `2`: filhos `4` (=2×2) e `5` (=2×2+1) ✓. Nó `3`: filhos `6` (=2×3) e `7` (=2×3+1) ✓. O **pai** é só a conta inversa: dividir a posição do filho por 2 e arredondar pra baixo (ex.: `7/2=3,5 → 3`).

**Como saber se um índice é folha:** um índice `i` é folha quando `2×i` é maior que o **tamanho atual** do heap — ou seja, quando a posição do filho esquerdo simplesmente não existe. Essa checagem usa o tamanho *atual* do heap, que pode ser menor que o tamanho do array inteiro (importante em `HEAP-EXTRAI-MAXIMO`, ver exemplo abaixo).

## Como funciona
Todo heap se resume a **dois movimentos básicos**: um elemento **afunda** (desce até achar seu lugar) ou um elemento **sobe** (sobe até achar seu lugar). As operações abaixo são só combinações desses dois movimentos.

**MAX-HEAPIFY(A, i)** — "afundar" um elemento. Pressupõe que as subárvores com raiz em FILHO-ESQUERDA(i) e FILHO-DIREITA(i) já são heaps de máximo válidos, e só A[i] pode estar violando a propriedade. A lógica: (1) compara A[i] com os dois filhos; (2) se A[i] já for o maior dos três, não faz nada — acabou; (3) se não, troca A[i] com o **maior** dos filhos; (4) essa troca empurrou o valor errado pra uma posição mais abaixo, então repete o processo inteiro nessa nova posição; (5) continua até o valor achar um lugar onde já é maior que os filhos, ou até virar folha (que não tem filho pra comparar, então para sozinho).

**CONSTROI-HEAP-MAX(A)** — construir o heap do zero a partir de um array bagunçado. A lógica: (1) as folhas nunca violam a propriedade — não tem ninguém abaixo delas pra comparar, então "já estão prontas" de graça; (2) começa no **último nó que tem filho** (índice $\lfloor comprimento/2 \rfloor$ — ver por que essa é exatamente a fronteira folha/não-folha no exemplo abaixo) e roda MAX-HEAPIFY nele; (3) sobe um índice por vez, repetindo, até chegar na raiz. **Por que de baixo pra cima e não o contrário:** MAX-HEAPIFY só funciona se puder confiar que as subárvores dos filhos já são heaps válidos — arrumando de baixo pra cima, isso é sempre garantido quando você chega em qualquer nó.

**HEAP-MAXIMO(A)** — apenas retorna A[1], sem remover.

**HEAP-EXTRAI-MAXIMO(A)** — remover o maior elemento (a raiz) e continuar com um heap válido. A lógica: (1) guarda o valor da raiz — é isso que a função devolve; (2) pega o **último elemento** do array (é garantidamente uma folha, então tirar ele de lá não desorganiza a forma da árvore) e põe ele na raiz, no lugar do que saiu; (3) diminui o tamanho do heap em 1; (4) chama MAX-HEAPIFY na raiz, porque esse elemento que "subiu" provavelmente é pequeno e precisa afundar até o lugar certo.

**HEAP-MAXIMO-INSERE(A, v)** — adicionar um elemento novo sem quebrar forma nem propriedade. A lógica: (1) coloca v na **última posição** do array (aumentando o tamanho) — isso preserva a forma automaticamente, é exatamente onde a próxima vaga ficaria; (2) chama DESLOCA-PARA-CIMA pra "subir" o elemento até o lugar certo.

**DESLOCA-PARA-CIMA(A, i)** — o movimento inverso do MAX-HEAPIFY. A lógica: enquanto `i` não for a raiz e `A[PAI(i)] < A[i]`, troca A[i] com A[PAI(i)] e atualiza `i = PAI(i)`. A pergunta de parada aqui não é "é folha?" (isso é do afundar) — é **"chegou na raiz?"** ou **"o pai já é maior?"**.

**MAX-HEAP-DELETE(A, i)** — substitui A[i] pelo último elemento do arranjo, decrementa A.tamanho e chama tanto MAX-HEAPIFY(A, i) quanto DESLOCA-PARA-CIMA(A, i) (na prática só uma das duas produz efeito, dependendo se o valor que chegou é maior ou menor que o antigo).

O slide cita o **HeapSort** apenas como aplicação de heap de máximo (slide 25), sem detalhar o algoritmo completo de ordenação passo a passo — **verificar com o professor** se o pseudocódigo completo do HeapSort (construir heap + extrair o máximo repetidamente) é exigido na prova.

*Observação sobre o slide:* o pseudocódigo de MAX-HEAPIFY (slide 12) tem **três** problemas, não só os dois já conhecidos:
1. Grafa FILHO-DIREITA(i) como "retorne 2\*1+1" (deveria ser 2\*i+1).
2. Na comparação com o filho direito, escreve "maior = r" (deveria ser "maior = d").
3. **Bug de lógica, não só de digitação:** a comparação do filho direito testa `A[d] > A[i]`, mas deveria testar `A[d] > A[maior]` — comparar contra o valor original de `i` em vez do melhor candidato já encontrado (`maior`, que pode já ser o filho esquerdo) faz o algoritmo escolher errado quando o filho esquerdo é maior que o direito, mas o direito ainda é maior que `i`. Exemplo: A[i]=5, filho esquerdo=10, filho direito=8 — a versão do slide (só corrigindo o nome da variável) escolheria erroneamente o 8 em vez do 10.

A versão corrigida (comparando sempre contra `maior`, o candidato atual) é a usada nesta nota. Achados menores adicionais, prováveis typos de formatação: `HEAP-MAXIMO-INSERE` (slide 21) escreve `A[1.tamanho] = v`, provavelmente deveria ser `A[A.tamanho] = v`; e algumas operações (`CONSTROI-HEAP-MAX`, `HEAP-MAXIMO`, `HEAP-EXTRAI-MAXIMO`) declaram um parâmetro `i` na assinatura que nunca é usado no corpo.

## Complexidade
- Altura da árvore representada pelo heap: $\Theta(\log n)$.
- Operações básicas custam tempo proporcional à altura: **$O(\log n)$**.
- MAX-HEAPIFY: $O(\log n)$.
- HEAP-EXTRAI-MAXIMO: $O(\log n)$.
- HEAP-MAXIMO-INSERE / DESLOCA-PARA-CIMA: $O(\log n)$.
- MAX-HEAP-DELETE: $O(\log n)$.
- HEAP-MAXIMO (consulta, sem remoção): $O(1)$.
- CONSTROI-HEAP-MAX: **$O(n)$**, e não $O(n \log n)$ — resultado clássico do CLRS (não demonstrado explicitamente no slide, mas cobrado em prova): embora MAX-HEAPIFY custe $O(\log n)$ e seja chamado ~n/2 vezes, a maioria dos nós está próxima das folhas (altura pequena), e a soma dos custos converge para $O(n)$.
- HeapSort completo (se cobrado): construir o heap é $O(n)$ + n chamadas de HEAP-EXTRAI-MAXIMO a $O(\log n)$ cada = **$O(n \log n)$** no total — verificar com o professor se este ponto foi detalhado em aula.

## Exemplo passo a passo — MAX-HEAPIFY isolado
Diferente do CONSTROI-HEAP-MAX (que corrige o arranjo inteiro), aqui a subárvore já é válida em todo lugar **exceto na raiz**. `A = [4, 14, 7, 10, 9, 3, 6]`.

```
Árvore inicial:                  i=1: compara 4 com {14,7}
                                  → maior é 14 → troca
        4
      /   \                             14
    14      7          ──►            /   \
   /  \    /  \                      4      7
  10   9  3    6                    /  \    /  \
                                   10   9  3    6

Continua em i=2 (onde o 4 foi): compara 4 com {10,9} → maior é 10 → troca

        14
      /   \
    10      7
   /  \    /  \
  4    9  3    6

(posição do 4 não tem filhos — é folha — para aqui)
```

**Resultado: [14, 10, 7, 4, 9, 3, 6].**

## Exemplo passo a passo — CONSTROI-HEAP-MAX
`A = [5, 17, 10, 3, 12, 8, 20]`, n=7. O algoritmo começa em `⌊7/2⌋=3` — que é exatamente o **último nó que tem filho** (o nó 4 já é folha, nada pra checar nele).

```
Array inicial: [5, 17, 10, 3, 12, 8, 20]

        5
      /   \
    17      10
   /  \    /  \
  3   12  8    20

i=3: compara 10 com filhos {8, 20} → maior é 20 → troca

        5
      /   \
    17      20
   /  \    /  \
  3   12  8    10

i=2: compara 17 com filhos {3, 12} → 17 já é o maior → nenhuma troca

i=1: compara 5 com filhos {17, 20} → maior é 20 → troca

        20
      /   \
    17      5
   /  \    /  \
  3   12  8    10

   continua descendo o 5: compara com filhos {8, 10} → maior é 10 → troca

        20
      /   \
    17      10
   /  \    /  \
  3   12  8    5
```

**Resultado: [20, 17, 10, 3, 12, 8, 5].**

**Exemplo maior (reproduzindo o clássico do CLRS/slides 16-18):** `A = [4, 1, 3, 2, 16, 9, 10, 14, 8, 7]` (n=10). Aqui só mostramos a árvore depois de cada valor de `i` processado (a mecânica de comparar-e-trocar é a mesma do exemplo acima):

```
Árvore inicial (i=5, sem troca — 16 já é maior que seu único filho 7):

                    4
              /            \
            1                3
          /   \            /   \
         2     16         9     10
        / \    /
      14   8  7

Depois de i=4 (troca 2↔14):

                    4
              /            \
            1                3
          /   \            /   \
        14     16         9     10
        / \    /
       2   8  7

Depois de i=3 (troca 3↔10):

                    4
              /            \
            1               10
          /   \            /   \
        14     16         9     3
        / \    /
       2   8  7

Depois de i=2 (troca 1↔16, depois 1↔7 ao continuar descendo):

                    4
              /            \
           16                10
          /   \            /   \
        14     7          9     3
        / \    /
       2   8  1

Depois de i=1 (troca 4↔16, depois 4↔14, depois 4↔8 ao continuar descendo):

                   16
              /            \
            14                10
          /   \            /   \
         8     7          9     3
        / \    /
       2   4  1
```

**Heap de máximo final: A = [16, 14, 10, 8, 7, 9, 3, 2, 4, 1].**

## Exemplo passo a passo — HEAP-EXTRAI-MAXIMO (o tamanho muda no meio do processo)
`A = [20, 17, 10, 3, 12, 8, 5]`, tamanho = 7.

```
Heap inicial (tamanho 7):

        20
      /    \
    17       10
   /  \     /  \
  3   12   8    5

1. max = 20 (a raiz) — é isso que a operação retorna.
2. Move o último elemento (5) para a raiz, tamanho vira 6:

        5
      /    \
    17       10
   /  \     /
  3   12   8

3. MAX-HEAPIFY na raiz: compara 5 com filhos {17, 10} → maior é 17 → troca

        17
      /    \
     5       10
   /  \     /
  3   12   8

4. continua descendo o 5: compara com filhos {3, 12} → maior é 12 → troca

        17
      /    \
    12       10
   /  \     /
  3    5   8

   (posição do 5 não tem filhos — tamanho é 6 — para aqui)
```

**Resultado: heap vira [17, 12, 10, 3, 5, 8] (tamanho 6), retornou 20.**

## Exemplo passo a passo — HEAP-MAXIMO-INSERE (a pergunta é "chegou na raiz?", não "é folha?")
`A = [17, 12, 10, 3, 5, 8]`, tamanho=6. Inserir `16`.

```
Heap inicial (tamanho 6):

        17
      /    \
    12       10
   /  \     /
  3    5   8

1. Coloca 16 na última posição (tamanho vira 7):

        17
      /    \
    12       10
   /  \     /  \
  3    5   8    16

2. DESLOCA-PARA-CIMA: compara 16 com o pai (10) → 16>10 → troca

        17
      /    \
    12       16
   /  \     /  \
  3    5   8    10

3. continua subindo: compara 16 com o novo pai (17) → 16<17 → PARA
```

**Resultado: [17, 12, 16, 3, 5, 8, 10].**

## Exemplo passo a passo — MAX-HEAP-DELETE (os dois casos possíveis)
Remover um nó **qualquer** (não necessariamente a raiz) é diferente de HEAP-EXTRAI-MAXIMO: você substitui a posição pelo **último elemento** do array e chama tanto MAX-HEAPIFY (pra afundar, se o valor que chegou for pequeno demais) quanto DESLOCA-PARA-CIMA (pra subir, se for grande demais) — só uma das duas de fato faz alguma coisa. Veja os dois casos:

**Caso 1 — o valor que chega precisa afundar.** Heap: `[30, 25, 28, 10, 20, 15, 27, 5, 8]` (9 elementos). Remover o nó na posição 2 (valor 25).

```
Árvore inicial:
                    30
              /            \
            25               28
          /    \            /   \
        10      20         15    27
       /  \
      5    8

Substitui a posição 2 pelo último elemento (8), tamanho vira 8:

                    30
              /            \
             8               28
          /    \            /   \
        10      20         15    27
       /
      5

MAX-HEAPIFY(A,2): compara 8 com filhos {10, 20} → maior é 20 → troca

                    30
              /            \
            20               28
          /    \            /   \
        10       8         15    27
       /
      5

(posição do 8 não tem filhos — para)

DESLOCA-PARA-CIMA(A,2): compara o valor atual da posição (20) com o pai (30) → 20<30 → nenhum efeito.
```

**Resultado: [30, 20, 28, 10, 8, 15, 27, 5]** — só o MAX-HEAPIFY teve efeito.

**Caso 2 — o valor que chega precisa subir.** Heap: `[20, 10, 18, 5, 8, 3, 15]` (7 elementos). Remover o nó na posição 4 (valor 5, uma folha).

```
Árvore inicial:
        20
      /    \
    10       18
   /  \     /  \
  5    8   3    15

Substitui a posição 4 pelo último elemento (15), tamanho vira 6:

        20
      /    \
    10       18
   /  \     /
  15   8   3

MAX-HEAPIFY(A,4): a posição 4 não tem filhos (tamanho é 6) → nenhum efeito.

DESLOCA-PARA-CIMA(A,4): compara 15 com o pai (10) → 15>10 → troca

        20
      /    \
    15       18
   /  \     /
  10   8   3

(o novo pai de 15 é 20, e 15<20 → para)
```

**Resultado: [20, 15, 18, 10, 8, 3]** — só o DESLOCA-PARA-CIMA teve efeito.

## Sobre desenhar a árvore
O algoritmo nunca "constrói" uma árvore de verdade — ele só usa as fórmulas de índice direto no array. Desenhar a árvore é uma muleta útil **enquanto** a aritmética de índice não é automática, mas o objetivo é conseguir fazer sem desenhar, direto na conta, porque numa prova de 1h não dá tempo de desenhar árvore pra cada questão (e o professor pode dar só o array, sem desenho nenhum).

## Pegadinhas de prova
- Heap **não é** uma árvore binária de busca (BST): a propriedade de heap só relaciona pai e filho, não existe ordem entre irmãos e não é possível fazer busca $O(\log n)$ por um valor arbitrário como numa BST.
- Heap **não está totalmente ordenado** — é uma ordem apenas parcial. A raiz é o maior (ou menor) elemento, mas os demais nós não seguem uma sequência linear entre si.
- **CONSTROI-HEAP-MAX é $O(n)$, não $O(n \log n)$** — erro clássico de assumir n/2 chamadas × O(log n) sem considerar que a maioria dos heapifies ocorre perto das folhas (custo real menor).
- Não confundir **MAX-HEAPIFY** (conserta a propriedade em UM nó, assumindo que as subárvores dos filhos já são heaps válidos) com **CONSTROI-HEAP-MAX** (chama MAX-HEAPIFY repetidamente de baixo para cima em todo o arranjo).
- Índices no pseudocódigo do CLRS começam em **1** (A[1] é a raiz) — atenção a erros de off-by-one se comparar com implementações 0-indexadas.
- HeapSort usa heap de **máximo** (não de mínimo) para produzir ordem crescente — não trocar qual tipo de heap serve para qual aplicação (heap de máximo → HeapSort; heap de mínimo → fila de prioridades, agendamento de tarefas, conforme slide 25).
- Cuidado com os erros de digitação do pseudocódigo de MAX-HEAPIFY no slide original (FILHO-DIREITA grafado como "2\*1+1" e "maior = r"): a lógica correta usa 2\*i+1 e "maior = d".
- Ao checar se um índice é folha, use sempre o **tamanho atual** do heap, não o tamanho original do array — isso muda durante HEAP-EXTRAI-MAXIMO.

## Fonte primária
- Slide oficial: `13 - AA - Heaps.pdf` (prof. Rafael Ribeiro)
- Livro-texto: CLRS (Cormen et al., 2ª ed.), capítulo sobre Heapsort e a estrutura Heap / Goodrich & Tamassia, capítulo equivalente
- Ficou alguma dúvida? Pergunte ao seu professor/agente de estudo antes de seguir pro próximo tópico.

⬅ [[11 Algoritmos para Strings]] | ➡ [[14 Busca Exaustiva]]
