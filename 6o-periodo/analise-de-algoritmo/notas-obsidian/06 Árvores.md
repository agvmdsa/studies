# 06 Árvores

⬅ [[05 Busca]] | ➡ [[07 Recursividade]]

## O que é / pra que serve
Uma árvore é um grafo acíclico conectado com n nós e n-1 arestas: remover qualquer aresta a divide em duas árvores, acrescentar qualquer aresta cria um ciclo, e existe sempre um caminho único entre dois nós quaisquer (as folhas são os nós com apenas um vizinho). Uma **árvore livre** é apenas essa estrutura, sem nó especial (ex.: quatro cidades A-B-C, com D pendurado em B). Uma **árvore enraizada** é a mesma estrutura, mas com um nó escolhido como raiz, o que define hierarquia de pai/filho (todo nó tem exatamente um pai, exceto a raiz) — e essa estrutura é recursiva, pois cada nó é raiz da subárvore formada por ele e seus descendentes. A mesma árvore livre pode gerar árvores enraizadas completamente diferentes dependendo do nó escolhido como raiz. Estudamos árvores porque suas propriedades especiais permitem algoritmos especializados mais eficientes do que os algoritmos gerais de grafos; em quase todo algoritmo prático (busca em profundidade, heaps binários, árvores de decisão, árvores de prefixo) trabalhamos com árvores enraizadas, já que a noção de pai/filho e de nível é essencial para o algoritmo funcionar.

## Como funciona
Travessia é a estratégia de percorrer, uma única vez, todos os nós de uma árvore. Divide-se em busca em profundidade (pré-ordem, em-ordem, pós-ordem) e busca em largura (travessia em nível). Os pseudocódigos abaixo usam a notação do slide, em que `x` é um nó com atributos `x.chave`, `x.esq` e `x.dir`:

**Pré-ordem** (raiz → esquerda → direita):
```
PROCEDIMENTO TRAVESSIA-PRÉ-ORDEM(x)
    se x ≠ NIL
        imprima x.chave
        TRAVESSIA-PRÉ-ORDEM(x.esq)
        TRAVESSIA-PRÉ-ORDEM(x.dir)
```

**Em ordem** (esquerda → raiz → direita):
```
PROCEDIMENTO TRAVESSIA-EM-ORDEM(x)
    se x ≠ NIL
        TRAVESSIA-EM-ORDEM(x.esq)
        imprima x.chave
        TRAVESSIA-EM-ORDEM(x.dir)
```

**Pós-ordem** (esquerda → direita → raiz):
```
PROCEDIMENTO TRAVESSIA-POS-ORDEM(x)
    se x ≠ NIL
        TRAVESSIA-POS-ORDEM(x.esq)
        TRAVESSIA-POS-ORDEM(x.dir)
        imprima x.chave
```

**Travessia em nível / BFS** (usa fila, não pilha e não recursão):
```
PROCEDIMENTO TRAVESSIA-EM-NIVEL(x)
    Q ← ∅
    ENFILEIRAR(Q, T.raiz)
    enquanto Q ≠ ∅
        faça x ← DESENFILEIRAR(Q)
             imprima x.chave
             se x.esq ≠ NIL
                 ENFILEIRAR(Q, x.esq)
             se x.dir ≠ NIL
                 ENFILEIRAR(Q, x.dir)
```

O slide também apresenta **árvores de prefixo (trie)**: árvores enraizadas em que cada nó (exceto a raiz) guarda um valor e um indicador booleano de "nó terminal de palavra" (implementações especializadas podem guardar também a frequência de uso/aparição). A busca de uma palavra percorre a trie caractere por caractere a partir da raiz; se o termo não existir no dicionário que originou a trie, não há caminho da raiz até um nó terminal. O autocompletar funciona buscando o prefixo digitado e, a partir do último nó visitado, disparando uma busca em largura ou em profundidade pelas subárvores para sugerir as palavras completas. O slide não apresentou pseudocódigo de inserção/busca em árvore binária de busca (BST) propriamente — os procedimentos de travessia usam vocabulário de BST (`x.chave`, `x.esq`, `x.dir`), mas o algoritmo de inserção/busca em si não foi coberto nesta aula; verificar com o professor se isso cai na prova.

## Complexidade

| Operação | Tempo | Espaço (pilha/estrutura auxiliar) | Observação |
|---|---|---|---|
| Pré-ordem / Em-ordem / Pós-ordem (recursivas) | $O(n)$ | $O(h)$ — altura da árvore (pilha de recursão) | Árvore balanceada: $O(\log n)$; árvore degenerada (tipo lista): $O(n)$ |
| Travessia em nível (BFS com fila) | $O(n)$ | $O(w)$ — maior largura de um nível | Pior caso $O(n)$ se o nível mais largo contiver quase todos os nós |
| Busca em trie | $O(L)$, L = tamanho da palavra buscada | $O(alfabeto × total de caracteres armazenados)$ | Independente do número de palavras armazenadas, só depende do tamanho do termo |

## Exemplo passo a passo
Árvore binária usada no slide (nós numerados pela ordem de visita em cada travessia):

```
          A
         / \
        B   C
       / \ / \
      D  E F  G
```

- **Pré-ordem** (raiz, esq, dir): A → B → D → E → C → F → G
- **Em-ordem** (esq, raiz, dir): D → B → E → A → F → C → G
- **Pós-ordem** (esq, dir, raiz): D → E → B → F → G → C → A
- **Travessia em nível / BFS** (por fila, nível 0, 1, 2...): A → B → C → D → E → F → G

Reparem que as quatro travessias produzem quatro sequências diferentes para a mesma árvore — é exatamente esse ponto que a prova cobra.

## Pegadinhas de prova
- Não confundir **pré-ordem** (imprime a raiz antes de descer para esquerda/direita) com **em-ordem** (imprime a raiz entre a subárvore esquerda e a direita) e **pós-ordem** (imprime a raiz só depois de esquerda e direita). O truque mnemônico: a posição da palavra "ordem" em relação a "pré/pós" indica quando a raiz é impressa (antes, no meio, depois).
- A travessia em nível (BFS) usa **fila** (FIFO) — não pilha e não recursão. As três travessias de profundidade (pré, em, pós) usam recursão/pilha (LIFO).
- Árvore livre ≠ árvore enraizada: a mesma árvore livre pode gerar diferentes hierarquias pai/filho dependendo de qual nó é escolhido como raiz (ver exemplo A-B-C-D do slide, com B ou A como raiz).
- Em uma trie, o indicador de "nó terminal" existe em todo nó **exceto a raiz** — cuidado com pegadinhas de V/F sobre esse detalhe.
- A busca em trie depende do tamanho da palavra (L), não do número de palavras armazenadas — não confundir com busca em BST, que depende da altura da árvore.
- O exercício "maior distância" (convites em árvore binária, cada nó com 2 filhos) trata do conceito de distância/diâmetro entre dois nós de uma árvore — o algoritmo específico para calcular essa maior distância não está detalhado no slide de conteúdo, apenas no de exercícios; verificar com o professor qual técnica exata (ex.: duas buscas em profundidade/largura a partir de um nó) ele espera na prova.

## Fonte primária
- Slides oficiais: `6 - AA - Arvores.pdf` e `6 - AA - Exercícios.pdf` (prof. Rafael Ribeiro)
- Livro-texto: CLRS (Cormen et al., 2ª ed.), capítulos sobre Árvores Binárias de Busca / Árvores Rubro-Negras / Goodrich & Tamassia, capítulo equivalente
- Ficou alguma dúvida? Pergunte ao seu professor/agente de estudo antes de seguir pro próximo tópico.

⬅ [[05 Busca]] | ➡ [[07 Recursividade]]
