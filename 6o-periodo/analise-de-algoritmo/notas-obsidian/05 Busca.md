# 05 Busca

⬅ [[04 Ordenação]] | ➡ [[06 Árvores]]

## O que é / pra que serve
Algoritmos de busca resolvem o problema de localizar um elemento (ou verificar sua presença) dentro de uma estrutura de dados, retornando sua posição/ponteiro ou `NIL` quando ausente. A aula cobre um espectro de técnicas com trade-offs diferentes entre tempo e espaço: busca linear (sem pré-condição sobre a estrutura), busca binária (exige ordenação ou balanceamento), tabelas e conjuntos de espalhamento (hashing, tempo esperado $O(1)$ às custas de colisões) e o filtro de Bloom (estrutura probabilística, memória fixa, admite falsos positivos mas nunca falsos negativos). Escolher a técnica certa depende de como os dados estão organizados e de qual garantia de complexidade é aceitável.

## Como funciona

**Busca Linear** — percorre a estrutura do início ao fim comparando cada elemento com o valor buscado. Não exige que a estrutura esteja ordenada.
```
LINEAR-SEARCH(A, v):
  for i ← 1 to A.length
    if A[i] == v
      return i
  return NIL

LINEAR-SEARCH(L, k):   // lista encadeada
  x ← L.head
  while x ≠ NIL and x.key ≠ k
    x ← x.next
  return x
```

**Busca Binária** — exige um vetor **ordenado** ou uma árvore binária de busca **balanceada***. Aplica a estratégia de dividir para conquistar: compara o elemento do meio, descarta a metade que não pode conter o valor e repete no restante.
```
BINARY-SEARCH(A, v):
  inicio ← 1
  fim ← A.length
  while inicio ≤ fim
    meio ← (inicio + fim) / 2
    if A[meio] == v        return meio
    elseif A[meio] < v      inicio ← meio + 1
    else                     fim ← meio - 1
  return NIL

TREE-SEARCH(x, k):     // árvore binária de busca
  while x ≠ NIL and k ≠ x.key
    if k < x.key   x ← x.left
    else            x ← x.right
  return x
```
A propriedade que sustenta a busca em árvore (Cormen): para um nó x, todo nó y na subárvore esquerda tem `y.chave ≤ x.chave`, e todo nó y na subárvore direita tem `x.chave ≥ y.chave`. Árvores auto-balanceadas (AVL, rubro-negra) garantem que essa busca permaneça $O(\log n)$ mesmo no pior caso, restringindo o desbalanceamento a cada inserção/remoção.

**Espalhamento (Hash) — Tabela** — generaliza o endereçamento direto (`T[k]`) para o caso em que o universo de chaves é grande: em vez de usar a chave como índice, uma função hash `h(k)` calcula a posição em `T[0..m-1]`. Como o domínio é maior que `m`, duas chaves podem mapear para a mesma posição (**colisão**). A resolução vista na aula é por **encadeamento**: cada posição `j` guarda um ponteiro para a lista de todos os elementos que colidiram em `j` (ou `nil` se vazia).

**Espalhamento — Conjunto (Set/HashSet)** — mesma lógica da tabela de espalhamento, mas sem associar valor à chave: armazena apenas a chave, permitindo consultar eficientemente se um elemento já pertence ao conjunto (ex.: `HashSet` do Java).

**Filtro de Bloom** — estrutura probabilística: um vetor de bits `V[0..m-1]` (inicialmente todo zero) e `k` funções hash independentes `h₁...h_k`, cada uma mapeando uma chave para um índice em `{0,...,m-1}`.
```
BLOOM-INICIALIZA(m): cria V de tamanho m, todos os bits em 0.

BLOOM-INSERE(V, x, k, m):
  para i = 1 a k:  V[h_i(x)] ← 1

BLOOM-CONSULTA(V, x, k, m):
  para i = 1 a k:
    se V[h_i(x)] = 0: devolva FALSO   // x certamente não pertence
  devolva VERDADEIRO                  // x provavelmente pertence
```

## Complexidade

| Técnica | Melhor caso | Caso médio | Pior caso | Espaço |
|---|---|---|---|---|
| Busca Linear (vetor ou lista) | $O(1)$ | $O(n)$ | $O(n)$ | $O(n)$ |
| Busca Binária (vetor ordenado) | $O(1)$ | $O(\log n)$ | $O(\log n)$ | $O(n)$ |
| Árvore Binária de Busca balanceada (AVL/rubro-negra) | $O(1)$ | $O(\log n)$ | $O(\log n)$ | $O(n)$ |
| Árvore Binária de Busca **desbalanceada** | $O(1)$ | — | $O(n)$ | $O(n)$ |
| Tabela de Espalhamento (encadeamento) — inserção | $O(1)$ | $O(1)$ | $O(1)$* | $O(n)$ |
| Tabela de Espalhamento (encadeamento) — busca | $O(1)$ | $O(n/m)$ | $O(n)$ | $O(n)$ |
| Tabela de Espalhamento (encadeamento) — remoção | $O(1)$** | $O(1)$** | $O(1)$** | $O(n)$ |
| Conjunto de Espalhamento (HashSet) — inserção/consulta | $O(1)$ | $O(1)$ esperado | $O(n)$ | $O(tamanho da chave)$ |
| Filtro de Bloom — inserção/consulta | $O(k)$ | $O(k)$ | $O(k)$, k constante | $O(m)$, fixo, independente de n |

\* inserção por encadeamento é sempre $O(1)$ (o slide não separa caso médio/pior para inserção); \** remoção $O(1)$ apenas se a lista for duplamente encadeada e já tivermos o ponteiro para o elemento a remover.

Observação sobre AVL vs. Rubro-Negra (não é complexidade de busca isolada, mas afeta o "pior caso" de cada operação):

| Critério | AVL | Rubro-Negra |
|---|---|---|
| Rigor do balanceamento | Mais rígido | Mais relaxado |
| Altura no pior caso | $\approx 1.44 \log(n+2)$ | $\leq 2\log(n+1)$ |
| Rotações por inserção | até $O(\log n)$ | no máximo 2 |
| Rotações por remoção | até $O(\log n)$ | no máximo 3 |
| Busca | mais rápida (árvore mais "baixa") | levemente mais lenta |
| Inserção/remoção | mais lenta (mais rebalanceamento) | mais rápida (menos rotações) |
| Overhead de memória por nó | 1 inteiro (fator de balanceamento) ou 2 bits | 1 bit (cor) |

## Exemplo passo a passo
Usando a árvore binária de busca do slide (Cormen, 2012), árvore (a): raiz `6`, filho esquerdo `5` (com filhos `2` e `5`), filho direito `7` (com filho `8`). Buscar a chave `k = 8` com `TREE-SEARCH`:

1. `x ← 6` (raiz). `k=8 ≠ x.key=6`. Como `8 < 6` é falso, `x ← x.right = 7`.
2. `x = 7`. `k=8 ≠ x.key=7`. Como `8 < 7` é falso, `x ← x.right = 8`.
3. `x = 8`. `k=8 = x.key=8` → laço termina.
4. `return x` (o nó de valor 8).

Total: 3 comparações para uma árvore de 6 nós — consistente com $O(\log n)$, já que a árvore está balanceada (altura 3 para n=6). Se a mesma chave `8` estivesse na ponta de uma árvore degenerada (ex.: inserida em ordem crescente 2,5,5,6,7,8, formando uma "corrente" só de filhos à direita), a busca precisaria percorrer os 6 nós — $O(n)$, não $O(\log n)$.

## Pegadinhas de prova
- **Busca binária exige pré-condição**: só funciona em vetor **ordenado** ou árvore binária de busca **balanceada** (o próprio slide marca isso com asterisco). Sem ordenação/balanceamento, o algoritmo não garante resultado correto (vetor) ou degrada para $O(n)$ (árvore desbalanceada) — é exatamente o Exercício 3 da lista oficial: explicar por que uma BST pode ficar desbalanceada (ex.: inserir chaves já ordenadas) e como isso destrói a garantia de log n.
- **Tabela/Conjunto de espalhamento — complexidade esperada vs. observada**: o tempo de inserção/consulta é $O(1)$ **esperado**, mas o slide é explícito que "pode degradar para $O(n)$ no pior caso com muitas colisões". Se a função de hash (`hashCode`) for mal implementada — por exemplo, sempre retornando o mesmo valor —, todas as chaves colidem na mesma posição da tabela: o encadeamento nessa posição vira uma lista de tamanho n, e a busca deixa de ser $O(n/m)$ (caso médio) e passa a ser $O(n)$ sempre, mesmo para poucas chaves. Isso é justamente o tipo de pergunta que já caiu em prova anterior: comparar a complexidade "esperada" da tabela hash com a complexidade "observada" quando o hashCode é ruim.
- **Não confundir Tabela de Espalhamento com Conjunto de Espalhamento (HashSet)**: a tabela associa chave→valor; o conjunto armazena só a chave (existe/não existe). As duas têm o mesmo comportamento assintótico de colisão.
- **Filtro de Bloom nunca dá falso negativo, mas pode dar falso positivo**: se `BLOOM-CONSULTA` retorna FALSO, o elemento **certamente não está** no conjunto; se retorna VERDADEIRO, ele **provavelmente está** (pode ser falso positivo). Trocar essas duas garantias é erro clássico de V/F.
- **Busca linear não depende de ordenação** — ao contrário da busca binária, funciona igual em estrutura ordenada ou não; seu custo é sempre $O(1)$ melhor caso / $O(n)$ pior caso.
- **AVL não é sempre "melhor" que rubro-negra**: AVL tem busca mais rápida (árvore mais baixa) mas inserção/remoção mais lenta (mais rotações); rubro-negra é o inverso. Cuidado com afirmações que generalizam uma estrutura como superior em tudo.
- **Dividir para conquistar não é sinônimo de recursão**: o slide destaca que, embora comumente implementado de forma recursiva, pode ser expresso iterativamente (como a versão iterativa de `BINARY-SEARCH` do slide) — a vantagem do iterativo é menor uso de memória (sem pilha de chamadas).

## Fonte primária
- Slides oficiais: `5- AA - Busca.pdf` e `5 - AA - Exercícios.pdf` (prof. Rafael Ribeiro)
- Livro-texto: CLRS (Cormen et al., 2ª ed.), capítulo sobre Tabelas de Espalhamento (Hash Tables) / Goodrich & Tamassia, capítulo equivalente
- Ficou alguma dúvida? Pergunte ao seu professor/agente de estudo antes de seguir pro próximo tópico.

⬅ [[04 Ordenação]] | ➡ [[06 Árvores]]
