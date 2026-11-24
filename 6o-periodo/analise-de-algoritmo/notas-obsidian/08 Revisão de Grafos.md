# 08 Revisão de Grafos

⬅ [[07 Recursividade]] | ➡ [[11 Algoritmos para Strings]]

## O que é / pra que serve
Um grafo é uma estrutura formada por um conjunto de vértices (nós) V e um conjunto de arestas E entre pares de vértices, usada para modelar relações entre elementos com "clareza e precisão" onde uma representação tradicional (como um mapa) carregaria informação irrelevante. O slide usa o exemplo clássico da coloração de mapas: cada país vira um vértice e cada fronteira entre países vira uma aresta, e o problema de colorir o mapa com o mínimo de cores sem que países vizinhos compartilhem cor se reduz a um problema sobre o grafo. Grafos podem ser não direcionados (relação simétrica: se x está ligado a y, y também está ligado a x — ex.: fronteiras) ou direcionados (a relação pode valer só num sentido — ex.: links entre páginas da web).

## Como funciona
**Definição formal:** G = (V, E), onde V é o conjunto de vértices e E o conjunto de arestas entre pares de vértices. Em grafo não direcionado, uma aresta é denotada e = (x, y) e a relação é simétrica. Em grafo direcionado pode haver aresta de x para y, de y para x, ou ambas.

**Medidas básicas de um grafo:**
- Ordem: número total de vértices, $|V|$.
- Tamanho: número total de arestas, $|E|$.
- Grau de um vértice: quantidade de arestas que chegam ou partem dele. Em grafo direcionado, separa-se grau de entrada (arestas que chegam) e grau de saída (arestas que partem).

**Representações de grafo cobertas no slide:**
- ## **Matriz de adjacência:** 
Grafo com n vértices é representado por uma matriz M de tamanho n × n, onde $m_{ij}$ = 1 se há aresta do vértice v_i para v_j, e 0 caso contrário. Para grafos não direcionados a matriz é simétrica ($m_{ij}$ = $m_{ji}$).
- ## **Lista de adjacência:** 
para cada vértice V do grafo, mantém-se uma lista (encadeada) com os identificadores dos vértices para os quais ele tem aresta. Em grafo direcionado, se o identificador 2 aparece na lista do vértice V1, existe aresta de V1 para V2.

**Nota importante:** este slide ("8 - AA - Revisão Grafos") cobre apenas definição e as duas formas de representação de grafo (matriz e lista de adjacência) — **não contém pseudocódigo nem explicação de Busca em Largura (BFS) ou Busca em Profundidade (DFS)**. Como o programa oficial da disciplina lista BFS e DFS como tópicos centrais da Unidade 1, e eles não aparecem neste material específico, **verificar com o professor** se esses algoritmos serão apresentados em outro slide/aula antes da prova, e revisar via fonte externa (CLRS) enquanto isso.

## Complexidade
O slide não traz uma tabela de complexidade fechada (os exercícios pedem justamente que o aluno derive isso), mas a partir da definição de cada representação e da literatura padrão (CLRS / Goodrich & Tamassia) tem-se, em função de $|V|$ e $|E|$:

- **Espaço:**
  - Matriz de adjacência: $O(V^2)$, independente do número de arestas — desperdiça memória em grafos esparsos (poucas arestas em relação a V²).
  - Lista de adjacência: $O(V + E)$ — cada vértice guarda uma lista do tamanho do seu grau; a soma dos graus é 2E (não direcionado) ou E (direcionado).
- **Tempo:**
  - Verificar se existe aresta entre dois vértices específicos: $O(1)$ na matriz; $O(grau do vértice)$ — no pior caso $O(V)$ — na lista.
  - Enumerar todos os vizinhos de um vértice (passo central de BFS/DFS): $O(V)$ na matriz (precisa varrer a linha inteira mesmo com poucos vizinhos); $O(grau do vértice)$ na lista.
  - Percorrer o grafo inteiro (ex.: um BFS ou DFS completo): $O(V^2)$ usando matriz; $O(V + E)$ usando lista.

Consequência direta (padrão em CLRS, não detalhada no slide): como BFS e DFS visitam cada vértice e cada aresta uma vez, ambos têm complexidade **$O(V + E)$ com lista de adjacência** e **$O(V^2)$ com matriz de adjacência** — por isso lista de adjacência é a representação preferida quando o grafo é esparso, que é o caso mais comum na prática. **Verificar com o professor** se ele espera exatamente essa formulação ($O(V + E)$ vs $O(V^2)$) para BFS/DFS, já que o slide da aula não confirma isso explicitamente.

## Exemplo passo a passo
O slide usa o mesmo grafo direcionado pequeno para ilustrar as duas representações: vértices {1, 2, 3}, arestas 1→2, 2→3 e um laço (self-loop) 3→3.

- **Como matriz de adjacência** (linhas/colunas na ordem 1, 2, 3):
  ```
      1  2  3
  1 [ 0  1  0 ]
  2 [ 0  0  1 ]
  3 [ 0  0  1 ]
  ```
  $m_{12}$ = 1 (aresta 1→2), $m_{23}$ = 1 (aresta 2→3), $m_{33}$ = 1 (laço em 3). Todo o resto é 0.

- **Como lista de adjacência**, o mesmo grafo fica:
  ```
  V1 = [2]
  V2 = [3]
  V3 = [3]
  ```
  A lista do vértice 1 contém 2 (existe aresta 1→2); a lista do vértice 2 contém 3 (existe aresta 2→3); a lista do vértice 3 contém 3 (o laço).

O slide não apresenta uma ordem de visita de BFS ou DFS sobre este grafo (nem sobre nenhum outro) — **verificar com o professor** um exemplo de execução de BFS/DFS antes da prova, já que esse é o tipo de exercício mais provável em uma questão dissertativa ou V/F sobre esses algoritmos.

## Pegadinhas de prova
- Confundir **ordem** (número de vértices, $|V|$) com **tamanho** (número de arestas, $|E|$) — são medidas diferentes e aparecem separadamente nas definições do slide.
- Assumir que toda matriz de adjacência é simétrica: isso só vale para **grafos não direcionados**. Em grafo direcionado a matriz geralmente não é simétrica.
- Em grafo direcionado, tratar "grau" como um único número — é preciso separar **grau de entrada** e **grau de saída** de cada vértice.
- Esquecer o efeito de um **laço (self-loop)** no grau: no exemplo do slide, o laço em 3→3 aparece na diagonal da matriz ($m_{33}$ = 1) e na própria lista do vértice (V3 = [3]) — atenção a como isso conta no cálculo de grau/tamanho do grafo.
- Trocar a complexidade de espaço das duas representações: matriz de adjacência é **$O(V^2)$** (fixa, independe da quantidade de arestas), lista de adjacência é **$O(V + E)$** (cresce com o número de arestas). Erro comum é achar que a lista é sempre $O(V)$ ou que a matriz é $O(E)$.
- Achar que a matriz de adjacência é sempre melhor porque responde "existe aresta entre x e y?" em $O(1)$ — isso é verdade, mas para grafos **esparsos** (poucas arestas em relação a V²) a lista de adjacência é preferível por gastar muito menos espaço e ser mais rápida para enumerar vizinhos.
- No exercício de implementação (leitura de entrada com ordem, tamanho e pares x,y), atenção a arestas repetidas e a laços (ex.: par "5,5" no exercício oficial) ao popular matriz e lista — eles precisam ser tratados corretamente na estrutura escolhida.
- No "desafio" dos exercícios oficiais (evitar o desperdício de memória da matriz simétrica de um grafo não direcionado): a resposta esperada é lembrar que dá pra guardar só a metade da matriz (por exemplo, apenas o triângulo superior), ou trocar direto para lista de adjacência, que já resolve esse desperdício com $O(V + E)$ em vez de $O(V^2)$.
- Como BFS e DFS não aparecem neste slide específico mas são tópicos centrais do programa oficial da Unidade 1, não assumir que "revisão de grafos" cobre tudo que pode cair na prova sobre esse assunto — confundir "fila → BFS" e "pilha/recursão → DFS", ou esquecer de marcar vértices como visitados, são erros clássicos apontados pela literatura (CLRS), mas **isso não foi verificado contra o slide desta aula — confirme com o professor** antes de assumir que é exatamente assim que ele vai cobrar.

## Fonte primária
- Slides oficiais: `8 - AA - Revisão Grafos.pdf` e `8 - AA - Exercícios.pdf` (prof. Rafael Ribeiro)
- Livro-texto: CLRS (Cormen et al., 2ª ed.), capítulo sobre Algoritmos Elementares de Grafos (BFS/DFS) / Goodrich & Tamassia, capítulo equivalente
- Ficou alguma dúvida? Pergunte ao seu professor/agente de estudo antes de seguir pro próximo tópico.

⬅ [[07 Recursividade]] | ➡ [[11 Algoritmos para Strings]]
