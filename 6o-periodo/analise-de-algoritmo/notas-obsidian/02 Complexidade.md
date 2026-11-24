# 02 Complexidade

➡ [[04 Ordenação]]

## O que é / pra que serve
Para uma mesma família de problemas normalmente existem várias soluções possíveis, cada uma com vantagens diferentes de tempo e de espaço. Analisar um algoritmo é estimar o consumo de recursos durante a execução — seja **tempo** (para concluir) ou **espaço** (memória de pilha e heap, e armazenamento permanente) — para poder comparar essas soluções e prever seu comportamento antes de colocá-las em produção. O professor destaca que, diferente da maior parte da literatura (que foca só em tempo), a disciplina também cobra complexidade de espaço, porque plataformas como HackerRank/LeetCode limitam por tempo de execução e algumas soluções passam do limite por gastarem espaço demais; além disso, ambientes com Garbage Collector (Java, JavaScript, Go) sentem mais a diferença entre um algoritmo in-place e um que usa espaço extra.

## Como funciona
- **Operação dominante**: conjunto de operações básicas executadas repetidamente; é o que se conta para chegar à função de complexidade. A função f(n) modela essa contagem para uma entrada de n elementos: T(n) = $O(f(n))$.
- **Notação assintótica** ignora constantes e foca no comportamento da função quando n cresce.
- **Três escalas de caso** (como apresentado no slide):
  - **Melhor caso — Ω (ômega)**: menor tempo de execução possível para entradas de tamanho N. Aplicação em poucos casos.
  - **Caso médio — Θ (theta)**: média dos tempos de execução sobre todas as entradas de tamanho N, ou baseado em probabilidade de uma condição ocorrer. É o mais difícil de determinar dos três.
  - **Pior caso — O (ômicron)**: maior tempo de execução sobre todas as entradas de tamanho N. É o mais fácil de obter e o mais cobrado na prática.
- **Regras para simplificar a notação O**:
  - Ignoram-se constantes multiplicativas: `C1 + C2*n → O(n)`; `C1*n/2 → O(n)`.
  - Ignoram-se constantes aditivas/multiplicativas simples: `2n → O(n)`; `n+1 → O(n)`.
  - Usa-se o termo de **maior grau** — o que domina a curva da função.
  - Funções/métodos nativos da linguagem têm complexidade própria especificada na documentação (não se assume $O(1)$ automaticamente).
- Recorrências não foram cobertas neste slide — verificar com o professor se entram em aula futura (Ordenação, Divisão e Conquista etc.).

## Complexidade
Do melhor para o pior, conforme a tabela do slide ("Crescimento das funções"):

| Notação | Nome | Descrição |
|---|---|---|
| $O(1)$ | Constante | Executa um número fixo de instruções, independente da entrada |
| $O(\log n)$ | Logarítmica | Divide o problema em problemas menores (ex.: busca binária) |
| $O(n)$ | Linear | Um loop simples percorrendo a entrada |
| $O(n \log n)$ | N log N | Divide o problema em partes menores e depois junta as soluções |
| $O(n^2)$ | Quadrática | Itens processados aos pares, geralmente com loop aninhado |
| $O(n^3)$ | Cúbica | Itens processados três a três, geralmente com loop dentro de outros dois |
| $O(2^n)$ | Exponencial | Tipicamente força bruta — abordagem direta baseada no enunciado do problema |

## Exemplo passo a passo
Busca em uma lista de N números (exemplo do slide, ligado às notações Ω/O):
- **Melhor caso — $\Omega(1)$**: assume-se que o número procurado está logo na cabeça da lista → 1 comparação, independente de N.
- **Pior caso — $O(n)$**: assume-se que o número está no final da lista (ou não existe) → N comparações no total.

Trecho de complexidade linear dado no slide:
```python
soma = 0
for i in range(a):
    soma += a[i]
```
O loop percorre `a` uma única vez → operação dominante executada N vezes → $O(n)$.

Impacto prático (tabela "Entrada vs Tempo" do slide, assumindo 1 milhão de instruções/segundo, N = 100 milhões):
- $O(n)$ ≈ 10 segundos
- $O(n^2)$ ≈ 31 anos
- $O(2^n)$ ≈ tempo impraticável ("muito grande")

Isso mostra por que um algoritmo $O(n)$ chamado repetidamente (ex.: re-renderizar uma tela a cada item adicionado a uma lista) já pode inviabilizar um sistema, e por que a diferença de classe de complexidade importa muito mais que otimizar constantes.

## Pegadinhas de prova
- **Mapeamento Ω/Θ/O do slide é uma simplificação didática**: o professor associa diretamente Ω→melhor caso, Θ→caso médio, O→pior caso. Rigorosamente (CLRS), essas notações são limites assintóticos (inferior, apertado, superior) e não sinônimos automáticos de melhor/médio/pior caso — qualquer um dos três limites pode, em teoria, ser aplicado a qualquer um dos três cenários. Para a prova, use o mapeamento como o professor apresentou; se a questão for mais rigorosa sobre essa distinção, **verificar com o professor**.
- Esquecer de eliminar **constantes aditivas ou multiplicativas** (escrever $O(2n)$ ou $O(n + 1)$ em vez de $O(n)$).
- Não reduzir para o **termo de maior grau** quando há soma de termos (ex.: $O(n^2 + n)$ deve virar $O(n^2)$).
- Confundir **loops aninhados** (geram $O(n^2)$, $O(n^3)$...) com **loops sequenciais** (um depois do outro, sem aninhar, que somam e continuam $O(n)$).
- Assumir que funções/métodos da linguagem são O(1) sem checar a documentação.
- Esquecer que a disciplina também cobra **complexidade de espaço**, não só tempo — atenção especial a algoritmos in-place vs. que usam estrutura auxiliar, principalmente em linguagens com Garbage Collector.

## Fonte primária
- Slide oficial: `2 - AA - Complexidade.pdf` (prof. Rafael Ribeiro)
- Livro-texto: CLRS (Cormen et al., 2ª ed.), capítulos sobre crescimento de funções e recorrências / Goodrich & Tamassia, capítulo equivalente
- Ficou alguma dúvida? Pergunte ao seu professor/agente de estudo antes de seguir pro próximo tópico.

➡ [[04 Ordenação]]
