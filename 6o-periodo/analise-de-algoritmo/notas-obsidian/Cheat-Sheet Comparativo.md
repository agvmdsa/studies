# Cheat-Sheet Comparativo — Análise de Algoritmos

Documento de referência cruzada: junta as tabelas de comparação espalhadas nas 9 notas de estudo, porque a prova (calibrada por `AV1-C-TRD.pdf`) sistematicamente testa "qual propriedade pertence a qual algoritmo" — não pede pra escrever código. Cada seção linka de volta pra nota completa.

## 1. Classes de complexidade (do melhor pro pior)

| Notação | Nome | Exemplo típico |
|---|---|---|
| $O(1)$ | Constante | Acesso direto a índice |
| $O(\log n)$ | Logarítmica | Busca binária |
| $O(n)$ | Linear | Um loop simples |
| $O(n \log n)$ | Log-linear | Merge Sort, Heapsort |
| $O(n^2)$ | Quadrática | Loop aninhado, Selection/Insertion Sort |
| $O(n^3)$ | Cúbica | Loop triplo, multiplicação de matrizes ingênua |
| $O(2^n)$ | Exponencial | Força bruta, subconjuntos |
| $O(n!)$ | Fatorial | Permutações |

**Pegadinha central:** o professor usa Ω=melhor caso / Θ=caso médio / O=pior caso como simplificação didática — não é a definição rigorosa de limite assintótico do CLRS, mas é o que vale pra prova. → ver [[02 Complexidade]]

### Como analisar complexidade a partir do código (checklist prático)

1. **Ache a operação dominante** — a instrução que se repete mais e domina o custo.
2. **Olhe a estrutura dos laços:**
   - **Um laço simples** percorrendo `n` elementos → $O(n)$.
   - **Laços aninhados** (um dentro do outro) → **multiplica**: dois aninhados → $O(n^2)$, três → $O(n^3)$.
   - **Laços sequenciais** (um depois do outro, não aninhados) → **soma, não multiplica**: $n + n = 2n$ → simplifica pra $O(n)$, não $O(n^2)$. Erro clássico: achar que dois laços = automaticamente quadrático — só é quadrático se um estiver *dentro* do outro.
   - **Laço que reduz o problema pela metade a cada passo** (ex.: `i = i / 2` a cada iteração) → $O(\log n)$ — padrão da busca binária.
3. **Simplifique**: ignore constantes ($2n$ → $O(n)$) e fique só com o termo de maior grau ($n^2 + n$ → $O(n^2)$).

**Onde "contar laços" não basta:**
- **Recursão não tem laço explícito** — não dá pra contar iterações; monta-se uma recorrência e resolve pelo Teorema Mestre. A complexidade de **espaço** da recursão é medida pela profundidade máxima alcançada (pilha de chamadas).
- **Funções nativas podem esconder um laço** — `.sort()`, `.contains()`, `HashMap.get()` etc. têm complexidade própria; não assumir $O(1)$ sem critério.

## 2. Ordenação

| Algoritmo | Melhor caso | Pior caso | Espaço | Estável? | In-place? | Comparação? |
|---|---|---|---|---|---|---|
| Selection Sort | $O(n^2)$ | $O(n^2)$ | $O(1)$ | **Não** | Sim | Sim |
| Insertion Sort | $\Theta(n)$ | $O(n^2)$ | $O(1)$ | **Sim** | Sim | Sim |
| Bubble Sort | $\Theta(n)$* | $O(n^2)$ | $O(1)$ | **Sim** | Sim | Sim |
| Merge Sort | $\Theta(n \log n)$ | $\Theta(n \log n)$ | $O(n)$ | **Sim** | **Não** | Sim |
| Quick Sort | $\Theta(n \log n)$ | $O(n^2)$** | $O(\log n)$–$O(n)$** — pilha | **Não** | Sim | Sim |
| Heap Sort | $\Theta(n \log n)$ | $\Theta(n \log n)$ | $O(1)$ | **Não** | Sim | Sim |
| Counting Sort | $\Theta(n+k)$ | $\Theta(n+k)$ | $O(n+k)$ | **Sim*** | **Não** | Não |
| Radix Sort | $\Theta(d(n+k))$ | $\Theta(d(n+k))$ | $O(n+k)$ | **Sim†** | **Não** | Não |

\* **Bubble Sort** só é $\Theta(n)$ se programado com "flag" para sair cedo. **Counting Sort** só é estável porque percorre o vetor de entrada de trás pra frente no passo final.
\*\* **Quick Sort** degrada pra $O(n^2)$ de tempo com um péssimo pivô — e no mesmo cenário a pilha de recursão também cresce pra $O(n)$, não $O(\log n)$, a menos que a implementação recurse primeiro na partição menor (otimização que limita a pilha a $O(\log n)$ mesmo com pivô ruim).
† **Radix Sort** só é estável se a ordenação auxiliar usada em cada dígito (normalmente Counting Sort) também for estável — do contrário, cada passada por dígito pode embaralhar a ordem relativa já corrigida pelas passadas anteriores. $d$ = número de dígitos do maior valor; $k$ = base (geralmente 10, então $O(n+k) \approx O(n)$ por passada).

**Pegadinhas centrais:** "não faz comparação" ≠ "não usa memória extra" (Counting Sort usa $O(n+k)$, nunca $O(1)$). Toda ordenação por comparação tem piso de pior caso $\Omega(n \log n)$; Counting/Radix/Bucket escapam disso por não comparar. O **Merge Sort** tem o melhor pior-caso de tempo, mas exige alto gasto de espaço. **Radix Sort não elimina a comparação por mágica** — ele delega pra uma ordenação estável (Counting Sort) rodada uma vez por dígito, do menos pro mais significativo; é a estabilidade de cada passada que preserva o trabalho das passadas anteriores. → ver [[04 Ordenação]]

## 3. Busca

| Técnica | Pré-condição | Melhor caso | Pior caso | Espaço |
|---|---|---|---|---|
| Busca Linear | Nenhuma | $O(1)$ | $O(n)$ | $O(n)$ |
| Busca Binária | Vetor **ordenado** | $O(1)$ | $O(\log n)$ | $O(n)$ |
| BST **balanceada** (AVL/rubro-negra) | Árvore balanceada | $O(1)$ | $O(\log n)$ | $O(n)$ |
| BST **desbalanceada** | — | $O(1)$ | **$O(n)$** | $O(n)$ |
| Tabela/Conjunto de Espalhamento (hash) | Boa função de hash | $O(1)$ | **$O(n)$** se hash ruim | $O(n)$ |
| Filtro de Bloom | — | $O(k)$ | $O(k)$, k constante | $O(m)$ fixo |

**AVL vs Rubro-Negra** — nenhuma das duas é "sempre melhor":

| Critério | AVL | Rubro-Negra |
|---|---|---|
| Busca | Mais rápida (árvore mais baixa) | Levemente mais lenta |
| Inserção/remoção | Mais lenta (mais rotações) | Mais rápida (no máx. 2-3 rotações) |

**Pegadinhas centrais:**
- Busca binária/BST **exige** ordenação/balanceamento — sem isso, o algoritmo erra ou degrada para $O(n)$.
- Hash: complexidade **esperada** $O(1)$ vs. **observada** $O(n)$ se o `hashCode`/função de hash for ruim (colisão de 100% vira lista encadeada).
- Filtro de Bloom: FALSO = certamente não está; VERDADEIRO = provavelmente está (pode ser falso positivo). Nunca falso negativo.
→ ver [[05 Busca]]

## 4. Travessias de árvore

| Travessia | Ordem de visita | Estrutura usada |
|---|---|---|
| Pré-ordem | raiz → esquerda → direita | Recursão/pilha (DFS) |
| Em-ordem | esquerda → raiz → direita | Recursão/pilha (DFS) |
| Pós-ordem | esquerda → direita → raiz | Recursão/pilha (DFS) |
| Em nível | nível 0, 1, 2... | **Fila** (BFS) |

Mnemônico: a posição da palavra "ordem" em relação a "pré/pós" indica quando a raiz é impressa (antes / no meio / depois).

**Pegadinha central:** travessia em nível usa fila (FIFO), nunca pilha ou recursão — é o oposto das outras três de profundidade (LIFO). → ver [[06 Árvores]]

## 5. Recursão — Teorema Mestre

Para $T(n) = a \cdot T(n/b) + O(n^d)$, compare $d$ com $\log_b(a)$:

| Caso | Condição | Resultado |
|---|---|---|
| 1 | $d > \log_b(a)$ | $T(n) = O(n^d)$ |
| 2 | $d = \log_b(a)$ | $T(n) = O(n^d \log n)$ |
| 3 | $d < \log_b(a)$ | $T(n) = O(n^{\log_b(a)})$ |

**Pegadinha central:** Hoare-Select (Quickselect) tem $a=1$ (uma única chamada recursiva) e o tamanho do subproblema depende dos dados — quebra a premissa de $a$/$b$/$d$ constantes, **não se encaixa mecanicamente** no Teorema Mestre. → ver [[07 Recursividade]]

**Extraindo a/b/d de pseudocódigo:** (1) chamadas dentro de `se/senão` = só 1 roda por vez, conte como $a=1$ mesmo que o código escreva duas; chamadas sequenciais contam todas. (2) o argumento da chamada recursiva dá o $b$ (ex.: `n/2` → $b=2$) — se não for uma fração fixa de $n$, não se aplica. (3) tudo que NÃO é chamada recursiva (laços, merges, comparações) dá o $d$.

## 6. Representação de grafos

| Representação | Espaço | Existe aresta (x,y)? | Enumerar vizinhos |
|---|---|---|---|
| Matriz de adjacência | $O(V^2)$ sempre | $O(1)$ | $O(V)$ |
| Lista de adjacência | $O(V + E)$ | $O(grau)$, pior caso $O(V)$ | $O(grau)$ |

**Pegadinha central:** matriz é $O(V^2)$ **independente** do número de arestas (desperdiça espaço em grafo esparso). Lista é melhor pra grafo esparso (caso mais comum). → ver [[08 Revisão de Grafos]]

## 7. Algoritmos de busca em strings

| Algoritmo | Direção de casamento | Tabelas de apoio | Retrocede no texto? | Pior caso total | Melhor caso |
|---|---|---|---|---|---|
| Ingênuo | Esquerda → direita | 0 (nenhuma) | Reinicia ponteiro e desloca 1 casa | $O(n \cdot m)$ | $O(n)$ |
| KMP | Esquerda → direita | 1 (LPS / prefixo-sufixo) | **Nunca** (ponteiro $i$ só avança) | **$O(n+m)$** | $O(n)$ — linear |
| Boyer-Moore | **Direita → esquerda** | **2** (caractere ruim + bom sufixo) | — | $O(n \cdot m)$* | $O(n/m)$ — sublinear |

**Pegadinhas centrais:**
- "Zero tabelas" = Ingênuo; "Uma tabela" = KMP; "Duas tabelas" = Boyer-Moore.
- **KMP é rigorosamente linear**: seu tempo é exatos $O(m)$ para o pré-processamento LPS + $O(n)$ para a busca completa sem retroceder o ponteiro = $O(n+m)$.
- Apenas Boyer-Moore varre o padrão de trás pra frente, e é o único capaz de saltar blocos inteiros (sublinearidade de $O(n/m)$).
→ ver [[11 Algoritmos para Strings]]

## 8. Heaps

| Operação | Complexidade |
|---|---|
| HEAP-MAXIMO (consulta, sem remover) | $O(1)$ |
| MAX-HEAPIFY | $O(\log n)$ |
| HEAP-EXTRAI-MAXIMO | $O(\log n)$ |
| HEAP-MAXIMO-INSERE | $O(\log n)$ |
| **CONSTROI-HEAP-MAX** (heap inteiro do zero) | **$O(n)$**, não $O(n \log n)$ |
| HeapSort completo | $O(n \log n)$ |

**Pegadinhas centrais:**
- Heap **não é** BST — só relaciona pai/filho verticalmente, não há ordem entre irmãos, não dá pra buscar um valor arbitrário em $O(\log n)$.
- CONSTROI-HEAP-MAX é $O(n)$ mesmo chamando MAX-HEAPIFY ($O(\log n)$) ~n/2 vezes, porque a maioria dos nós está perto das folhas.
→ ver [[13 Heaps]]

## 9. Busca exaustiva

| Técnica | Nº de soluções geradas | Complexidade |
|---|---|---|
| Subconjuntos | $2^n$ | $O(2^n)$ |
| Permutações | $n!$ | $O(n!)$ |
| Backtracking (com poda) | menos que o total, na prática | ainda exponencial/fatorial no pior caso |
| Meet in the middle | divide em 2 metades | $O(2^{n/2}) = O(\sqrt{2^n})$ |

**Pegadinhas centrais:**
- Poda reduz drasticamente o tempo **na prática**, mas não muda a classe de complexidade de pior caso (continua exponencial/fatorial).
- $O(2^n)$ e $O(2^{n/2})$ são complexidades **diferentes** (a segunda é a raiz quadrada da primeira), mas ambas ainda exponenciais.
→ ver [[14 Busca Exaustiva]]

## Meta-padrão das pegadinhas (vale pra qualquer tópico novo)

Reconhecendo esse padrão você já resolve boa parte das V/F da prova, mesmo em assunto que ainda não revisou a fundo:

1. **"Sempre" e "nunca" costumam ser a armadilha** — quase toda estrutura tem um trade-off (AVL vs Rubro-Negra, matriz vs lista, heap vs BST). Se a afirmação diz que algo é "sempre melhor", desconfie.
2. **Esperado ≠ observado/pior caso** — hashing é o exemplo clássico ($O(1)$ esperado, $O(n)$ observado com hash ruim), mas o mesmo raciocínio vale pra BST desbalanceada e Quick Sort com pivô ruim.
3. **"Não faz X" não é o mesmo que "não usa recurso Y"** — Counting Sort não compara, mas usa espaço extra brutal; poda não muda complexidade assintótica, só o tempo prático.
4. **Contar tabelas/estruturas auxiliares é uma pegada comum de prova** — zero tabelas (ingênuo), uma (KMP), duas (Boyer-Moore); zero pilhas explícitas em BFS por fila vs. pilha implícita de recursão nas travessias DFS.
5. **Violar uma pré-condição pode ser sobre corretude, não só velocidade** — ex.: busca binária sem o array ordenado não fica "só mais lenta" (não é uma troca de $O(\log n)$ por $O(n)$); ela pode devolver um resultado **errado**. Corretude e complexidade são eixos diferentes — antes de responder "fica $O(n)$", pergunte se o algoritmo ainda garante o resultado certo.

---
Ver também: [[MISSION.md]], [[RESOURCES.md]] (bibliografia e gaps).
