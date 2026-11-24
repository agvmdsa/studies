# 04 Ordenação

⬅ [[02 Complexidade]] | ➡ [[05 Busca]]

## O que é / pra que serve
Algoritmos de ordenação rearranjam os elementos de uma coleção (vetor) em ordem não decrescente (ou não crescente), com base em uma chave de comparação ou em propriedades diretas dos valores. A aula oficial focou em **Selection Sort**, **Insertion Sort** (ordenação por comparação, $O(n^2)$) e **Counting Sort** (ordenação linear, sem comparação, $O(n + k)$). Para uma compreensão completa do assunto (e estar blindado para provas/entrevistas), detalhamos aqui também os outros clássicos: **Bubble Sort**, **Merge Sort**, **Quick Sort**, **Heap Sort** e **Radix Sort**. Ordenar é um problema fundamental porque destrava outras operações eficientes (ex.: busca binária) e serve de base conceitual para entender trade-offs entre tempo, espaço e estabilidade — os critérios mais cobrados em avaliações.

## Como funciona

**Selection Sort** — a cada posição i, percorre o restante do vetor procurando o menor elemento e troca com a posição i.
```
Procedimento SELECTION-SORT(A, n)
1. Para i = 1 a n − 1:
   a. Iguale menor a i.
   b. Para j = i + 1 a n:
      • Se A[j] < A[menor], então iguale menor a j.
   c. Troque A[i] por A[menor].
```

**Insertion Sort** — a cada posição i, "insere" o elemento na posição correta dentro da parte já ordenada (posições 1..i-1), deslocando os maiores para a direita.
```
Procedimento INSERTION-SORT(A, n)
1. Para i = 2 a n:
   a. Iguale chave a A[i] e j a i − 1.
   b. Enquanto j > 0 e A[j] > chave, faça:
      • Iguale A[j + 1] a A[j].
      • Decremente j.
   c. Iguale A[j + 1] a chave.
```

**Bubble Sort** — empurra iterativamente o maior elemento para o final do array, trocando elementos adjacentes se estiverem na ordem errada (como "bolhas" subindo na água).
```
Procedimento BUBBLE-SORT(A, n)
1. Para i = 1 a n - 1:
   a. Para j = 1 a n - i:
      • Se A[j] > A[j+1], troque A[j] por A[j+1].
```

**Merge Sort** — abordagem de "divisão e conquista". Divide o array pela metade recursivamente até chegar em elementos únicos, e então "mescla" (merge) as metades num novo vetor garantindo a ordenação.
```
Procedimento MERGE-SORT(A, inicio, fim)
1. Se inicio < fim:
   a. meio = (inicio + fim) / 2
   b. MERGE-SORT(A, inicio, meio)
   c. MERGE-SORT(A, meio + 1, fim)
   d. MERGE(A, inicio, meio, fim) # Função auxiliar que funde metades
```

**Quick Sort** — divisão e conquista com "pivô". Escolhe um elemento da lista, particiona o array movendo os menores para a esquerda do pivô e os maiores para a direita, e repete a recursão nas duas partições.
```
Procedimento QUICK-SORT(A, inicio, fim)
1. Se inicio < fim:
   a. p = PARTITION(A, inicio, fim)
   b. QUICK-SORT(A, inicio, p - 1)
   c. QUICK-SORT(A, p + 1, fim)
```

**Heap Sort** — constrói um Heap de Máximo a partir do vetor, extrai a raiz (maior elemento) repetidamente e a coloca no fim. Mais detalhes sobre a estrutura estão em [[13 Heaps]].
```
Procedimento HEAP-SORT(A, n)
1. CONSTROI-HEAP-MAX(A)
2. Para i = n até 2, decrementando:
   a. Troque A[1] por A[i]
   b. A.tamanho = A.tamanho - 1
   c. MAX-HEAPIFY(A, 1)
```

**Counting Sort** — não compara elementos entre si; conta quantas vezes cada valor aparece (vetor `C`), transforma essa contagem em contagem acumulada, e usa isso para posicionar cada elemento diretamente no vetor de saída `B`. Requer saber o maior valor possível `k`.
```
Procedimento COUNTING-SORT(A, n, k)
1. Crie um arranjo C de tamanho k e um arranjo B de tamanho n.
2. Para i = 1 a n:
   a. Incremente C[A[i]]              # computa ocorrências
3. Para i = 1 a k:
   a. Iguale C[i] a C[i] + C[i − 1]   # ocorrências cumulativas
4. Para i = n até 1, decrementando:
   a. Iguale B[C[A[i]]] a A[i].
   b. Decremente C[A[i]]
5. Devolva B.
```

**Radix Sort** — em vez de comparar elementos inteiros, ordena número por número olhando **um dígito por vez**, começando pelo dígito **menos significativo** (unidades) e terminando no mais significativo. Em cada passada, os elementos são reordenados de acordo com aquele dígito, usando internamente um algoritmo de ordenação **estável** (normalmente o próprio Counting Sort, já que dígitos vão só de 0 a 9 — um intervalo pequeno, o caso ideal do Counting Sort).

A parte que não é óbvia: por que começar pelo dígito das **unidades**, e não pelo das centenas? Porque cada passada só sabe comparar aquele dígito — ela não "olha" pros outros. Se a passada não for estável, ela pode embaralhar elementos que já estavam na ordem certa por causa de dígitos já processados. Processando do menos pro mais significativo, cada passada nova refina a ordenação da passada anterior sem destruí-la: ao terminar de processar o dígito mais significativo, o vetor já reflete a ordem correta considerando todos os dígitos, porque cada empate num dígito mais significativo foi resolvido preservando a ordem que os dígitos menos significativos já tinham estabelecido.

```
Procedimento RADIX-SORT(A, n, d)
1. Para i = 1 a d:
   a. Use um algoritmo de ordenação estável (ex.: Counting Sort) para
      ordenar A pelo dígito i, contando a partir do menos significativo.
```
`d` é o número de dígitos do maior valor em `A` (ex.: se o maior número tem 3 dígitos, `d = 3`).

## Complexidade

| Algoritmo | Melhor caso | Caso médio | Pior caso | Espaço | Estável? |
|---|---|---|---|---|---|
| Selection Sort | $O(n^2)$ | $O(n^2)$ | $O(n^2)$ | $O(1)$ — in-place | Não (geralmente) |
| Insertion Sort | $\Theta(n)$ — já ordenado | $O(n^2)$ | $O(n^2)$ — inverso | $O(1)$ — in-place | Sim |
| Bubble Sort | $\Theta(n)$ — já ordenado* | $O(n^2)$ | $O(n^2)$ | $O(1)$ — in-place | Sim |
| Merge Sort | $\Theta(n \log n)$ | $\Theta(n \log n)$ | $\Theta(n \log n)$ | $O(n)$ — não in-place | Sim |
| Quick Sort | $\Theta(n \log n)$ | $\Theta(n \log n)$ | $O(n^2)$ — pivô ruim | $O(\log n)$–$O(n)$** — pilha | Não |
| Heap Sort | $\Theta(n \log n)$ | $\Theta(n \log n)$ | $\Theta(n \log n)$ | $O(1)$ — in-place | Não |
| Counting Sort | $\Theta(n + k)$ | $\Theta(n + k)$ | $\Theta(n + k)$ | $O(n + k)$ — não in-place | Sim (se feito certo) |
| Radix Sort | $\Theta(d(n+k))$ | $\Theta(d(n+k))$ | $\Theta(d(n+k))$ | $O(n + k)$ — não in-place | Sim (se a passada por dígito for estável) |

*Observações e Entendimentos:*
- **Bubble Sort**: O melhor caso $\Theta(n)$ só ocorre se implementado com uma "flag" (uma variável que encerra o laço se nenhuma troca ocorreu na iteração). Sem ela, é sempre $O(n^2)$.
- **Selection vs Insertion**: O Selection executa todos os laços independente da entrada; o Insertion, num array ordenado, nunca entra no laço interno (por isso $\Theta(n)$).
- **Merge Sort**: É o rei da estabilidade de performance ($O(n \log n)$ blindado no pior caso). O defeito é que ele **exige espaço $O(n)$** para alocar os vetores temporários durante a união (merge).
- **Quick Sort**: O pior caso absoluto é $O(n^2)$ (ocorre se a lista já estiver ordenada e escolhermos os extremos como pivôs, caindo em uma recursão linear degenerada). **No mesmo cenário degenerado, a pilha de recursão também cresce pra $O(n)$** — o espaço $O(\log n)$ só vale pro caso médio/balanceado, ou se a implementação recursar primeiro na partição menor (otimização que limita a profundidade da pilha mesmo com pivô ruim). Na vida real, a escolha randômica do pivô mitiga isso, e ele domina a performance em RAM porque não aloca vetores novos e tem constantes muito eficientes.
- **Heap Sort**: Mistura as vantagens de tempo do Merge com a vantagem de espaço in-place do Quick Sort, mas sofre por não ser estável e por pular muito na memória em vez de fazer leituras sequenciais.
- Toda ordenação por comparação tem limite inferior de $\Omega(n \log n)$ no pior caso. Algoritmos de "tempo linear" como o Counting Sort escapam disso unicamente porque **não comparam** itens entre si, usando as próprias chaves como endereços diretos na memória.
- **Radix Sort**: como cada passada é $\Theta(n+k)$ e há $d$ passadas, a complexidade não tem "melhor/pior caso" separados como os algoritmos de comparação — é sempre $\Theta(d(n+k))$, porque o número de dígitos de cada valor não muda com a ordem dos dados de entrada (só muda a distribuição dos valores, o que o Counting Sort interno já absorve). Vira competitivo com $O(n \log n)$ quando $d$ é pequeno e constante (ex.: números de até 10 dígitos) — mas se $d$ crescer junto com $n$ (chaves muito longas), a vantagem desaparece.

## Exemplo passo a passo (Counting Sort)
Imagine que temos o seguinte array para ordenar: `[4, 2, 2, 8, 3, 3, 1]`

**1. Encontrar o maior elemento ($K$):**
O maior valor do array é 8. Criaremos um array auxiliar de contagem (geralmente zerado) com tamanho $K + 1$ (de 0 a 8).

**2. Contar as ocorrências:**
Percorremos o array original e incrementamos a posição correspondente no array de contagem:
Array de Contagem: `[0, 1, 2, 2, 1, 0, 0, 0, 1]`
*(Lê-se: 0 uns, 1 um, 2 dois, 2 três, 1 quatro, 0 cincos... e 1 oito).*

**3. Calcular as somas acumuladas (Prefixo):**
Somamos cada elemento com o seu anterior no array de contagem. Isso indica a posição final exata de cada elemento no array ordenado:
Array com acumulados: `[0, 1, 3, 5, 6, 6, 6, 6, 7]`

**4. Construir o array final (Estabilidade):**
Percorremos o array original de trás para frente, colocando cada elemento no seu devido índice no array de saída e decrementando o valor no array de contagem acumulado.
Array de Saída: `[1, 2, 2, 3, 3, 4, 8]`

## Exemplo passo a passo (Radix Sort)
Array: `A = [170, 45, 75, 90, 802, 24, 2, 66]`. O maior valor (802) tem 3 dígitos, então `d = 3` — precisamos de 3 passadas (unidades, dezenas, centenas), cada uma com um Counting Sort estável sobre aquele dígito.

**Passada 1 — dígito das unidades:**
Dígitos: 170→0, 45→5, 75→5, 90→0, 802→2, 24→4, 2→2, 66→6.
Agrupando por dígito (preservando a ordem original entre empates, porque o Counting Sort é estável): 170,90 (dígito 0) → 802,2 (dígito 2) → 24 (dígito 4) → 45,75 (dígito 5) → 66 (dígito 6).
Resultado: `[170, 90, 802, 2, 24, 45, 75, 66]`

**Passada 2 — dígito das dezenas:**
Dígitos (do array já reordenado): 170→7, 90→9, 802→0, 2→0, 24→2, 45→4, 75→7, 66→6.
Agrupando (mantendo a ordem que a passada 1 já deixou entre empates): 802,2 (dígito 0) → 24 (dígito 2) → 45 (dígito 4) → 66 (dígito 6) → 170,75 (dígito 7) → 90 (dígito 9).
Resultado: `[802, 2, 24, 45, 66, 170, 75, 90]`

**Passada 3 — dígito das centenas:**
Dígitos: 802→8, 2→0, 24→0, 45→0, 66→0, 170→1, 75→0, 90→0.
Agrupando (mantendo a ordem da passada 2 entre os que têm dígito 0): 2,24,45,66,75,90 (dígito 0) → 170 (dígito 1) → 802 (dígito 8).
Resultado final: `[2, 24, 45, 66, 75, 90, 170, 802]` — ordenado corretamente.

Repare que em nenhuma passada o algoritmo olhou pra mais de um dígito por vez, e mesmo assim o resultado final está certo — isso só funciona porque cada passada é estável e processamos do dígito menos significativo pro mais significativo.

## Pegadinhas de prova
- **O Falso Ouro do Quick Sort:** Assumir que o Quick Sort tem pior caso $O(n \log n)$. Isso é falso; seu limite assintótico oficial de pior caso é $O(n^2)$ — **e nesse mesmo pior caso o espaço também deixa de ser $O(\log n)$ e vira $O(n)$**, já que a pilha de recursão acompanha a profundidade da árvore de chamadas degenerada.
- **Confundir Memória vs Execução:** Merge Sort tem o melhor pior caso de tempo, mas um dos piores de espaço. O Insertion Sort tem péssimo tempo no pior caso, mas seu consumo de espaço é exímio $O(1)$.
- **Counting Sort não é in-place**: É um erro gravíssimo achar que a falta de loops aninhados significa zero memória auxiliar. Ele exige os arrays de contagem e de resposta.
- **Estabilidade no Counting Sort não é automática**: Ele só consegue ser estável porque o passo final do algoritmo (etapa 4) visita os dados originais iterando *de n até 1* (de trás pra frente). Se fosse de 1 até n, mudaria a ordem relativa de valores iguais.
- **Radix Sort** depende que a ordenação auxiliar usada em cada dígito (frequentemente o Counting Sort) seja perfeitamente estável — sem isso, a ordem correta de uma passada some na passada seguinte.
- **Radix Sort processa do dígito menos significativo pro mais significativo, nunca o contrário** — inverter a ordem das passadas quebra o algoritmo (a passada do dígito mais significativo destruiria uma ordenação fina que ainda nem existe).
- **Bucket Sort** degrada a sua performance ideal $O(n)$ para $O(n^2)$ caso a distribuição estatística dos dados não seja uniforme e tudo caia em um único balde que usa Insertion Sort.

## Fonte primária
- Slides originais: `4 - AA - Ordenacao.pdf` e `4 - AA - Exercícios.pdf` (prof. Rafael Ribeiro)
- Adições complementares: Bubble Sort, Merge Sort, Quick Sort, Heap Sort e Radix Sort inseridos (a pedido em revisão extra) seguindo os padrões do CLRS (Cormen et al., 2ª ed.) — **nenhum deles está no slide oficial do professor**, que cobre apenas Selection Sort, Insertion Sort e Counting Sort.
- Ficou alguma dúvida? Pergunte ao seu professor/agente de estudo antes de seguir pro próximo tópico.

⬅ [[02 Complexidade]] | ➡ [[05 Busca]]
