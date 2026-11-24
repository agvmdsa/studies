# Checklist de revisão — AV1

Checklist conceitual pra marcar o que já revisei de cada tópico. Cada item é o que preciso saber explicar de cabeça (o que é, como funciona, por que existe, qual pegadinha de prova). Detalhe completo em cada nota linkada. Pegadinhas marcadas com ⚠️ já apareceram de verdade nos meus simulados ou na prova real (`AV1-C-TRD.pdf`) — não são genéricas.

## [[02 Complexidade]]
- [ ] Classes de complexidade, do melhor pro pior — O(1), O(log n), O(n), O(n log n), O(n²), O(n³), O(2ⁿ), O(n!)
    - [ ] Ω/Θ/O como simplificação didática (melhor/médio/pior caso) — não é a definição formal de limite assintótico do CLRS
- [ ] Como analisar tempo a partir de código
    - [ ] Laço simples → O(n); laços aninhados multiplicam (dois → O(n²)); laços sequenciais somam (continua O(n))
    - [ ] Laço que divide o índice pela metade a cada passo → O(log n)
    - [ ] Funções nativas podem esconder um laço — não assumir O(1) sem checar
- [ ] Complexidade de espaço é um eixo separado do tempo
    - [ ] Não-in-place = espaço extra por definição; recursão = espaço extra pela pilha de chamadas
    - [ ] Merge Sort (não in-place, O(n) espaço) é mais RÁPIDO em tempo que Selection Sort (in-place, O(1) espaço) — não-in-place não implica mais lento
- [ ] ⚠️ Violar uma pré-condição pode ser sobre **corretude**, não só velocidade (ex.: busca binária sem array ordenado não fica "só mais lenta", fica errada)

## [[04 Ordenação]]
- [ ] Selection Sort — O(n²) sempre (melhor=médio=pior), O(1) espaço, **instável**
- [ ] Insertion Sort — Θ(n) melhor caso (já ordenado), O(n²) pior caso, O(1) espaço, **estável**
- [ ] Counting Sort — Θ(n+k) tempo (todos os casos), O(n+k) espaço (**não é in-place**), estável só se percorrer o vetor de entrada de trás pra frente no passo final
    - [ ] ⚠️ "Não compara elementos" ≠ "não usa memória extra"
- [ ] Toda ordenação por comparação tem piso Ω(n log n) — Counting/Radix/Bucket escapam por não comparar
- [ ] **Complementares (não são do slide oficial, mas estão na nota — "estar blindado pra prova/entrevista"):**
    - [ ] Bubble Sort — Θ(n) melhor caso **só se implementado com flag** de saída antecipada (senão é sempre O(n²)); O(1) espaço; estável
    - [ ] Merge Sort — Θ(n log n) em TODOS os casos (melhor=médio=pior); O(n) espaço (**não é in-place**); estável; o melhor pior-caso de tempo entre os de comparação, mas paga em espaço
    - [ ] Quick Sort — Θ(n log n) médio, **O(n²) pior caso** (pivô ruim, ex. array já ordenado + pivô nas pontas); espaço O(log n)–O(n) — ⚠️ o mesmo pivô ruim que degrada o tempo pra O(n²) TAMBÉM degrada o espaço pra O(n) (a pilha de recursão acompanha), não fica em O(log n) sozinho; instável
        - [ ] ⚠️ "Falso Ouro do Quick Sort": achar que o pior caso é O(n log n) — é O(n²)
    - [ ] Heap Sort — Θ(n log n) em todos os casos; O(1) espaço (in-place); instável; usa heap de **máximo** (não confundir com fila de prioridade, que usa heap de mínimo)

## [[05 Busca]]
- [ ] Busca linear (sem pré-condição) vs. busca binária (**exige** array ordenado)
- [ ] BST balanceada O(log n) vs. desbalanceada O(n) — inserir em ordem crescente sem rebalancear degenera numa "corrente"
- [ ] Tabela de espalhamento (hash) — O(1) **esperado** vs. O(n) **observado** com hash ruim
    - [ ] ⚠️ Confirmado em prova real: `hashCode()` mal implementado (retorna constante) faz todas as chaves colidirem na mesma posição
- [ ] Filtro de Bloom — nunca dá falso negativo (só liga bits, nunca desliga), pode dar falso positivo

## [[06 Árvores]]
- [ ] As 4 travessias — pré-ordem, em-ordem, pós-ordem (recursão/pilha, LIFO) e em nível (**fila**, FIFO)
    - [ ] Em-ordem numa BST dá saída crescente (esq < raiz < dir, recursivamente)
    - [ ] ⚠️ Travessia em nível usa fila, NUNCA pilha — essa é a pegadinha que mais errei nos meus próprios simulados (troquei P3 com pilha por travessia em nível)
- [ ] Por que fila preserva ordem por nível e pilha "mergulha" num ramo só — simular as duas lado a lado se esquecer

## [[07 Recursividade]]
- [ ] Caso base + caso recursivo convergindo pra ele (contraexemplo do slide: FATORIAL-DO-MAL nunca converge)
- [ ] Teorema Mestre: $T(n)=aT(n/b)+O(n^d)$, comparar $d$ com $\log_b(a)$
    - [ ] Caso 1 ($d>\log_b(a)$) → $O(n^d)$; Caso 2 ($d=\log_b(a)$) → $O(n^d \log n)$; Caso 3 ($d<\log_b(a)$) → $O(n^{\log_b a})$
    - [ ] De onde vem cada caso — custo por nível da árvore de recursão cresce (caso 3) / constante (caso 2) / encolhe (caso 1)
- [ ] Extrair a, b, d direto do pseudocódigo (o professor avisou que pode pedir assim)
    - [ ] ⚠️ Chamada dentro de `se/senão` conta como $a=1$, não 2, mesmo que o código escreva duas alternativas
    - [ ] Laço fixo `para i=1 a k` chamando a recursão → $a=k$
    - [ ] Quando NÃO se aplica: tamanho do subproblema depende dos dados (Hoare-Select) OU redução por subtração em vez de divisão (recorrência tipo fatorial, $T(n)=T(n-1)+O(1)$)
- [ ] Treinar de novo: [[simulado-teorema-mestre-01]], [[simulado-teorema-mestre-02]], [[simulado-teorema-mestre-03]], [[simulado-teorema-mestre-codigo-01]], [[simulado-teorema-mestre-codigo-02]]

## [[08 Revisão de Grafos]]
- [ ] Matriz de adjacência — O(V²) SEMPRE (independente do nº de arestas), O(1) pra checar aresta, simétrica só se não-direcionado
- [ ] Lista de adjacência — O(V+E), O(grau) pra checar aresta (pior caso O(V))
- [ ] Esparso → lista é melhor; denso → matriz pode compensar
- [ ] ⚠️ Gap conhecido: o slide desta aula NÃO cobre BFS/DFS, mesmo a ementa oficial listando os dois como tópicos centrais — **confirmar com o professor antes da prova**, não assumir que "revisão de grafos" cobriu tudo

## [[11 Algoritmos para Strings]]
- [ ] Ingênuo — 0 tabelas, esquerda→direita, $O(n \cdot m)$ pior caso
- [ ] KMP — 1 tabela (LPS/prefixo-sufixo), esquerda→direita, **nunca** retrocede o ponteiro do texto, $O(n+m)$ garantido (linear)
- [ ] Boyer-Moore — 2 tabelas (caractere ruim + bom sufixo), **direita→esquerda**, pode saltar mais de 1 posição, $O(n/m)$ melhor caso (sublinear)
- [ ] "Zero/uma/duas tabelas" = ingênuo/KMP/Boyer-Moore — pegada clássica

## [[13 Heaps]]
- [ ] Array = árvore quase-completa; $pai(i)=\lfloor i/2\rfloor$, filhos $=2i$ e $2i+1$ — de onde vêm essas fórmulas (contagem de posição livre nível por nível)
- [ ] Heap **NÃO é BST** — só relação vertical pai/filho, sem ordem entre irmãos, não dá pra buscar valor arbitrário em O(log n)
- [ ] MAX-HEAPIFY (afundar) vs. DESLOCA-PARA-CIMA (subir) — os dois movimentos básicos de todo heap
- [ ] CONSTROI-HEAP-MAX é O(n), **não** O(n log n) — saber explicar por quê (maioria dos nós perto das folhas custa bem menos que o pior caso O(log n))
- [ ] ⚠️ **Meu ponto mais fraco confirmado**: deixei essa questão em branco em 4 simulados seguidos antes de treinar direito — refazer [[simulado-heaps-01]] até sair de cabeça, sem precisar desenhar a árvore

## [[14 Busca Exaustiva]]
- [ ] Subconjuntos O(2ⁿ) vs. permutações O(n!)
- [ ] Backtracking — poda reduz tempo **na prática**, nunca a classe de complexidade de pior caso (continua exponencial/fatorial)
    - [ ] ⚠️ Já errei essa exata pegadinha 2 vezes em simulados diferentes (simulado 02 e simulado 05) — reforçar
- [ ] Meet in the middle — $O(2^{n/2})$, mais rápido que $O(2^n)$ mas **ainda exponencial**

## Meta-padrão (vale pra qualquer questão nova, mesmo assunto que eu não revisei a fundo)
- [ ] "Sempre/nunca" costuma ser a armadilha — quase toda estrutura tem um trade-off (AVL vs. Rubro-Negra, matriz vs. lista, heap vs. BST)
- [ ] Esperado ≠ observado/pior caso (hash, BST desbalanceada, Quick Sort com pivô ruim)
- [ ] "Não faz X" ≠ "não usa recurso Y" (Counting Sort não compara, mas usa espaço; poda não muda complexidade assintótica)
- [ ] Contar tabelas/estruturas auxiliares é uma pegada comum (0/1/2 tabelas em busca de strings)
- [ ] Violar pré-condição pode ser sobre corretude, não só velocidade

## Praticando
- [ ] Rodar pelo menos 1 dos 7 simulados completos ([[simulado-01-todos-topicos|Simulado 01]] a [[simulado-07-todos-topicos|Simulado 07]]) cronometrado, sem consulta
- [ ] Revisar o [[Cheat-Sheet Comparativo]] antes da prova — tabela por tabela

Ver também: [[MISSION.md]], [[RESOURCES.md]] (bibliografia e gaps confirmados).
