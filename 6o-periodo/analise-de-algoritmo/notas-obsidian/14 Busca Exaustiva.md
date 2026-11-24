# 14 Busca Exaustiva

⬅ [[13 Heaps]]

## O que é / pra que serve
Busca exaustiva (também chamada de força bruta) é um método geral que pode ser usado para resolver quase qualquer problema: a ideia é gerar todas as soluções possíveis usando força bruta e então selecionar a melhor solução ou simplesmente contar as soluções, dependendo do que o problema pede. É a técnica indicada quando é viável explorar todo o espaço de soluções — ela é fácil de implementar e sempre fornece uma resposta correta. Quando a busca exaustiva se torna lenta demais para o tamanho da entrada, o slide indica que algoritmos gulosos ou programação dinâmica podem ser usados como alternativa.

## Como funciona
O slide cobre dois "geradores" clássicos de soluções (subconjuntos e permutações), uma técnica de busca com retrocesso (backtracking), uma otimização de poda sobre o backtracking, e uma técnica de divisão do espaço de busca (meet in the middle). São cinco ideias distintas — cada uma resolve um tipo diferente de problema.

### Subconjuntos
Quando as soluções de um problema são os subconjuntos de um conjunto de n elementos, o algoritmo precisa gerar todos os $2^n$ subconjuntos possíveis. A lógica: cada um dos n elementos, um por um, tem exatamente duas possibilidades — entrar no subconjunto ou não entrar. Percorrendo os n elementos e ramificando em duas opções a cada um, a árvore de decisão resultante tem exatamente $2^n$ folhas, uma para cada subconjunto possível.

Pseudocódigo do slide (adaptado de LAAKSONEN):
```
GEN(n, k, v)
  IF k == n + 1
    ▷ processa o subconjunto em v
  ELSE
    GEN(n, k + 1, v)   ▷ não inclui k
    PUSH(v, k)
    GEN(n, k + 1, v)   ▷ inclui k
    POP(v)
```
O parâmetro k percorre os números de 1 a n; v é o subconjunto parcial sendo construído. A execução começa em `GEN(n, 1, v)` com v vazio. Quando k chega a n+1, v contém um subconjunto completo, que é processado ali mesmo (impresso, contado, testado, etc. — depende do problema). PUSH/POP entram e saem do subconjunto parcial antes/depois de cada chamada que inclui k, exatamente como uma pilha.

### Permutações
Quando as soluções são permutações de um conjunto de n elementos, o algoritmo precisa gerar as $n!$ permutações possíveis. A lógica é parecida com subconjuntos, mas agora cada posição da permutação escolhe **um elemento ainda não usado**, e todos os elementos precisam aparecer — não há "não incluir".

Pseudocódigo do slide (adaptado de LAAKSONEN):
```
PERM(n, k, v, p)
  SE k == n + 1
    ▷ processa a permutação em v
  ELSE
    for i = 1 to n
      if p[i] == 1
        continue        ▷ i já está sendo usado em v
      p[i] = 1
      PUSH(v, i)
      PERM(n, k + 1, v, p)
      p[i] = 0
      POP(v)
```
O vetor auxiliar p marca quais elementos já foram usados na permutação parcial (p[i]=1 significa "i já está em v"). A cada nível de recursão, um laço tenta cada elemento i ainda não usado: marca p[i]=1, empilha i em v, recursa pro próximo nível, e ao voltar desfaz (p[i]=0, POP) pra liberar i e tentar o próximo candidato.

### Backtracking
Um algoritmo de backtracking começa de uma solução vazia e a estende passo a passo; a cada passo a busca explora todas as direções possíveis de extensão, e depois de esgotar um caminho a busca "retrocede" e continua por outra direção. O exemplo clássico dado é o problema das N-rainhas: posicionar N rainhas em um tabuleiro N×N de forma que nenhuma rainha ataque outra, adicionando rainhas linha a linha e descartando posições que gerem ataque (mesma coluna, mesma linha ou mesma diagonal). Para N=4 existem 2 soluções.

### Poda da árvore de busca
Um algoritmo de backtracking pode ser otimizado detectando o mais cedo possível que uma solução parcial não pode mais ser estendida em uma solução completa, cortando ramos inteiros da árvore de busca antes de explorá-los até o fim. O slide ilustra isso com o problema de contar caminhos entre o canto superior-esquerdo e o canto inferior-direito de uma grade N×N, aplicando sucessivas otimizações de poda.

### Meet in the middle
Técnica em que o espaço de busca é dividido em duas partes de tamanho igual; executa-se uma busca em cada parte separadamente e, ao final, combinam-se os resultados. Só vale a pena se houver uma forma eficiente de combinar os dois resultados. Exemplo do slide: dada uma lista L de n números e um inteiro x, existe alguma combinação de números de L que soma x? A solução ingênua enumera todos os $2^n$ subconjuntos; dividindo L em L1 e L2 e resolvendo os dois subproblemas separadamente, obtém-se complexidade $O(\sqrt{2^n})$.

## Complexidade
- Geração de subconjuntos: $O(2^n)$.
- Geração de permutações: $O(n!)$.
- Backtracking sem otimização: no exemplo da grade 7×7 do slide, o algoritmo básico fez 76 bilhões de chamadas recursivas e levou 483 segundos.
- Poda/otimizações no backtracking não mudam a classe de complexidade de pior caso do problema, mas podem ter "efeito tremendo na eficiência da busca" na prática: no mesmo exemplo da grade 7×7, quatro otimizações sucessivas (evitar simetria do primeiro passo, cortar ramos que terminam cedo demais, cortar ramos que dividem a grade em duas regiões — primeiro num caso específico, depois generalizado) reduziram o tempo de execução de 483s para 0,6s e as chamadas recursivas de 76 bilhões para 69 milhões — quase 1000x mais rápido.
- Meet in the middle: transforma um fator $2^n$ em um fator $2^{n/2}$, que é igual a $\sqrt{2^n}$. O slide reforça explicitamente que $O(2^n)$ e $O(2^{n/2})$ são complexidades diferentes — a segunda é a raiz quadrada da primeira, ainda exponencial, mas com crescimento muito mais lento.

## Exemplo passo a passo — Subconjuntos
Geração de subconjuntos para n = 3 usando `GEN(n, k, v)`, começando em `GEN(3, 1, v)` com v vazio. Cada chamada gera dois ramos: o da esquerda não inclui o elemento k, o da direita inclui k em v. A árvore de recursão do slide (para gen(1), gen(2), gen(3), gen(4)) termina, ao atingir k = n+1 = 4, nos $2^3 = 8$ subconjuntos:

- ramo sem 1, sem 2, sem 3 → ∅
- ramo sem 1, sem 2, com 3 → {3}
- ramo sem 1, com 2, sem 3 → {2}
- ramo sem 1, com 2, com 3 → {2, 3}
- ramo com 1, sem 2, sem 3 → {1}
- ramo com 1, sem 2, com 3 → {1, 3}
- ramo com 1, com 2, sem 3 → {1, 2}
- ramo com 1, com 2, com 3 → {1, 2, 3}

Ou seja, a enumeração exaustiva percorre a árvore binária completa de profundidade n, e cada folha (nível k = n+1) corresponde a um subconjunto distinto do conjunto {1, 2, 3}.

## Exemplo passo a passo — Permutações
Geração de permutações para n = 3 usando `PERM(n, k, v, p)`, começando em `PERM(3, 1, [], [0,0,0])`. Diferente de subconjuntos, aqui cada nível escolhe **um** elemento ainda livre (não "incluir ou não"), então a ramificação diminui a cada nível (3 opções, depois 2, depois 1):

- escolhe 1 → sobra {2,3}: escolhe 2 → sobra {3}: escolhe 3 → **[1,2,3]**
- escolhe 1 → sobra {2,3}: escolhe 3 → sobra {2}: escolhe 2 → **[1,3,2]**
- escolhe 2 → sobra {1,3}: escolhe 1 → sobra {3}: escolhe 3 → **[2,1,3]**
- escolhe 2 → sobra {1,3}: escolhe 3 → sobra {1}: escolhe 1 → **[2,3,1]**
- escolhe 3 → sobra {1,2}: escolhe 1 → sobra {2}: escolhe 2 → **[3,1,2]**
- escolhe 3 → sobra {1,2}: escolhe 2 → sobra {1}: escolhe 1 → **[3,2,1]**

Total: $3! = 6$ permutações, cada uma processada quando k chega a n+1 = 4. Note que o vetor p é o que impede repetir um elemento já escolhido no ramo atual — é ele que faz o laço `for i = 1 to n` pular os elementos já usados.

## Exemplo passo a passo — Backtracking (N-rainhas, N=4)
Suponha que a primeira rainha (linha 1) já foi colocada na coluna 2. Ao tentar posicionar a segunda rainha (linha 2), o algoritmo testa cada coluna da esquerda pra direita e descarta (poda) qualquer opção que ataque a rainha já colocada:

- coluna 1: mesma diagonal da rainha da linha 1 (diferença de linha = 1, diferença de coluna = 1) → ataque → descartada
- coluna 2: mesma coluna da rainha da linha 1 → ataque → descartada
- coluna 3: mesma diagonal da rainha da linha 1 → ataque → descartada
- coluna 4: nenhum ataque (não é mesma linha, coluna ou diagonal) → válida, a busca continua a partir daqui, tentando posicionar a linha 3

Isso é exatamente o "nível inferior" mostrado no slide: das quatro tentativas pra segunda rainha, as três primeiras são inválidas e só a quarta pode ser estendida — é esse descarte imediato, sem precisar terminar de montar o tabuleiro, que caracteriza o backtracking (a poda, vista a seguir, é otimizar esse mesmo princípio pra descartar ramos ainda maiores de uma vez).

## Pegadinhas de prova
- Confundir busca exaustiva/força bruta com busca gulosa: força bruta explora todas as soluções possíveis e por isso sempre acerta; um algoritmo guloso faz escolhas localmente ótimas sem explorar todas as alternativas, é mais rápido mas não garante solução correta para todo problema.
- Subestimar a explosão combinatória: $2^n$ e $n!$ crescem muito mais rápido que qualquer polinômio — para valores de n moderados (ex.: n=20, n=30) esses números já são impraticáveis sem otimização.
- Achar que $O(2^n)$ e $O(2^{n/2})$ são "quase a mesma coisa": o slide destaca que são complexidades diferentes ($2^{n/2} = \sqrt{2^n}$), mas $2^{n/2}$ ainda é exponencial, só que com uma base de crescimento muito mais lenta.
- Confundir poda com mudança de complexidade assintótica de pior caso: poda reduz drasticamente o número de chamadas recursivas e o tempo de execução na prática, mas o pior caso teórico do backtracking sem poda continua sendo exponencial/fatorial — poda é uma otimização prática, não uma prova de complexidade polinomial.
- Achar que backtracking sempre precisa de poda para "funcionar": poda é opcional (uma otimização), o algoritmo básico de backtracking já enumera corretamente todas as soluções sem ela, só que mais lentamente.
- Confundir subconjuntos ($2^n$ soluções, cada elemento é incluído ou não) com permutações ($n!$ soluções, a ordem importa e cada elemento aparece exatamente uma vez) — são dois geradores recursivos distintos, com estruturas de código diferentes (PUSH/POP direto vs. vetor de marcação p).
- Esquecer que meet in the middle só compensa se houver uma forma eficiente de combinar os resultados das duas buscas parciais — sem isso, não há ganho real de desempenho.

## Fonte primária
- Slide oficial: `14 - AA - Busca Exaustiva.pdf` (prof. Rafael Ribeiro)
- Nota: todas as citações, os pseudocódigos (GEN/PERM) e o exemplo numérico da grade 7×7 no próprio slide são extraídos/adaptados de LAAKSONEN, Antti. *Competitive Programmer's Handbook*. Preprint, v. 5, 2017 (p. 45–52) — essa é a fonte que o professor efetivamente usou para construir a aula; não há capítulo dedicado a busca exaustiva como técnica geral no CLRS.
- Ficou alguma dúvida? Pergunte ao seu professor/agente de estudo antes de seguir pro próximo tópico.

⬅ [[13 Heaps]]

➡ [[16 Algoritmos Gulosos]]
