# Checklist de revisão — AV2

Escopo da AV2 (confirmado pelo professor): busca exaustiva, algoritmos gulosos e programação dinâmica. Simulado resolvido em [[Simulado AV2 - Resolvido]]. Prova de 1h, nota máxima 8,0. ⚠️ marca pegadinhas que já apareceram no simulado.

## [[14 Busca Exaustiva]]
- [ ] Ideia: gerar **todas** as soluções e escolher/contar; sempre correta, mas lenta
- [ ] Subconjuntos: $2^{n}$, cada elemento entra ou não (árvore binária de profundidade n)
- [ ] Permutações: $n!$, cada posição escolhe um elemento ainda não usado (vetor `p`)
- [ ] ⚠️ Saber identificar a árvore: 2 filhos por nó = subconjuntos ($2^{n}$); n, n−1, … filhos = permutações ($n!$)
- [ ] Backtracking: estende passo a passo e **retrocede**; N rainhas é o exemplo clássico (N=4 tem 2 soluções) ⚠️ N rainhas **pode** ser resolvido por backtracking
- [ ] Poda: corta ramos que não levam a solução; **não muda o pior caso teórico**, mas reduz muito na prática (grade 7×7: 483 s → 0,6 s)
- [ ] Meet in the middle: divide o espaço em duas metades, $2^{n}$ → $2^{n/2}$ = $\sqrt{2^{n}}$ ⚠️ **não** são equivalentes
- [ ] Soma de subconjunto em backtracking (código)

## [[16 Algoritmos Gulosos]]
- [ ] Definição: escolha ótima **local** esperando o ótimo global; nunca reconsidera
- [ ] Duas propriedades: **subestrutura ótima** + **propriedade gulosa**
- [ ] Função de objetivo: a regra de escolha; pode haver várias e só uma funcionar
- [ ] Palestras: mais curta ✗, começa mais cedo ✗, **termina mais cedo ✓**
- [ ] Saber dar um contraexemplo para uma função de objetivo errada
- [ ] Argumento de troca (roteiro de 4 passos)
- [ ] Custo típico $O(n \log n)$ pela ordenação
- [ ] Guloso ≠ força bruta: guloso é rápido e pode errar; força bruta sempre acerta

## [[17 Programação Dinâmica]]
- [ ] Quando usar: otimização (max/min) e contagem; subproblemas que **se sobrepõem**
- [ ] DP vs divisão e conquista (sobrepostos × independentes)
- [ ] 4 passos de Cormen
- [ ] ⚠️ **Memoização = top-down** (recursiva) × **tabular = bottom-up** (iterativa)
- [ ] Mesmo assintótico; tabular com constantes melhores
- [ ] Fibonacci: ingênuo $\Theta(\varphi ^{n})$, memoizado $\Theta(n)$/$\Theta(n)$, tabular $\Theta(n)$/$\Theta(n)$, espaço constante $\Theta(n)$/$\Theta(1)$
- [ ] ⚠️ PD **se aplica** a maximizar e **se aplica** quando há sobreposição
- [ ] Soma de subconjunto em PD (código, $O(n \cdot t)$)
- [ ] Mochila 0/1 (laço decrescente) × ilimitada (crescente)
- [ ] Distância de edição: recorrência e redução de espaço para $O(\min)$

## Comparativo rápido
| | Busca exaustiva | Guloso | Programação dinâmica |
|---|---|---|---|
| Ideia | Tenta todas as soluções | Uma escolha local por passo, sem voltar | Resolve cada subproblema uma vez e guarda |
| Garante ótimo? | Sempre | Só com propriedade gulosa | Sim (com subestrutura ótima) |
| Custo típico | $2^{n}$, $n!$ | $O(n \log n)$ | Polinomial (ex.: $O(n \cdot t)$) |
| Volta atrás? | Sim (backtracking) | Nunca | Considera todas as opções de subproblema |

## Dissertativa sobre pseudocódigo (nova Q1)
- [ ] Saber dizer **o que o algoritmo resolve** e o significado das variáveis/tabela
- [ ] Classificar a técnica: exaustiva, gulosa, PD (e, na PD, **memoização x tabular**)
- [ ] Julgar a correção: poda válida? função de objetivo correta (contraexemplo)? laço da PD certo?
- [ ] Justificar **tempo e espaço** a partir dos laços/recursão
- [ ] Dar um exemplo numérico ou contraexemplo
- [ ] Treinar com os simulados B a E (resposta modelo + rubrica)
