# Simulado AV2 — resolvido

Fonte: `AV2-SIMULADO.pdf` (prof. Rafael Ribeiro). Conteúdo da AV2: [[14 Busca Exaustiva]], [[16 Algoritmos Gulosos]], [[17 Programação Dinâmica]].

## Formato da prova
- Disciplina Análise de Algoritmos, período 6. Duração **1h**, nota máxima **8,0**. NEE: +1h.
- Sem consulta. Individual. Cópia zera a prova.
- Três tipos de questão: **código** (agora **dissertativa sobre pseudocódigo**), **V/F com combinação** (letra A–E) e **V/F item a item**.
- Pesos do simulado: Q1 = 3 pts, Q2 = 1,5, Q3 = 1,5, Q4 = 2 (4 itens de 0,5).

> **Mudança (aviso de 23/11):** a AV2 será em sala, no dia 30/11, e a Q1 de programação virou uma **dissertativa sobre um pseudocódigo** dado pelo professor. O código abaixo continua útil para entender o algoritmo; na prova, o esperado é **analisar** um pseudocódigo (o que resolve, técnica, correção, complexidade). Treino com rubrica: `aulas-html/simulado-av2*.html` e `aulas-html/dissertativa-pseudocodigo.html`.

## Questão 1 (3 pts) — soma de subconjunto
Dados S = {3, 34, 4, 12, 5, 2} e t = 9, existe subconjunto com soma t? Fornecer o código.

**Versão A: programação dinâmica** (a que o conteúdo recente pede, $O(n \cdot t)$)
```python
def soma_subconjunto(s, alvo):
    possivel = [False] * (alvo + 1)
    possivel[0] = True
    for x in s:
        for t in range(alvo, x - 1, -1):
            if possivel[t - x]:
                possivel[t] = True
    return possivel[alvo]

print(soma_subconjunto([3, 34, 4, 12, 5, 2], 9))
```
Saída: `True` (5 + 4 = 9). Testei também com alvo 30: `False`.

**Versão B: busca exaustiva / backtracking** ($O(2^{n})$, serve se o enunciado cobrar a técnica da Busca Exaustiva)
```python
def existe(s, alvo, i=0):
    if alvo == 0:
        return True
    if i == len(s) or alvo < 0:
        return False
    return existe(s, alvo - s[i], i + 1) or existe(s, alvo, i + 1)

print(existe([3, 34, 4, 12, 5, 2], 9))
```
Cada elemento tem duas opções: **entrar** (subtrai do alvo) ou **não entrar**. A poda `alvo < 0` corta ramos que já estouraram (vale porque os inteiros são positivos).

Na prova, **escolha uma e comente a complexidade**: A é $O(n \cdot t)$ tempo, $O(t)$ espaço; B é $O(2^{n})$.

## Questão 2 (1,5 pts) — programação dinâmica
1. "Quando adotamos **memoização**, construímos uma tabela passo a passo que representa a desconstrução **de baixo para cima**" → **F**. Memoização é **de cima para baixo** (recursiva). Quem é de baixo para cima é a forma tabular.
2. "Na **forma tabular**, começamos **de cima para baixo**…" → **F**. A tabular começa pelos **menores** subproblemas (baixo para cima).
3. "PD **não é aplicada** quando queremos **maximizar** algum valor" → **F**. Maximizar/minimizar é o uso típico.

Sequência **F F F** → **D)**.

## Questão 3 (1,5 pts) — árvore de execução de busca exaustiva
A figura (arquivo `provas-anteriores/av2-simulado-q3-arvore-gen.png`) é a árvore do GEN para n = 3: gen(1) com dois filhos gen(2), cada um com dois gen(3), cada um com dois gen(4), e as folhas ∅, {3}, {2}, {2,3}, {1}, {1,3}, {1,2}, {1,2,3}. É uma árvore **binária** de profundidade 3, com $2^3 = 8$ folhas.

1. "A árvore representa um algoritmo de busca exaustiva cuja complexidade de tempo é O(n!)" → **F**. Árvore binária de subconjuntos: $O(2^n)$. $O(n!)$ seria a de permutações (3, 2, 1 filhos por nível).
2. "A cada nível da árvore o algoritmo decide se inclui ou não um elemento" → **V**. Cada nível decide um elemento: incluir ou não.
3. "A árvore acima poderia representar a execução do algoritmo de soma de subconjunto" → **V**. É a árvore de decisão da soma de subconjunto (cada folha é um subconjunto cuja soma se confere).

Sequência **F V V** → **E)** (confirmado com a figura).

Como identificar a árvore:
- **2 filhos por nó, profundidade n** → subconjuntos → $O(2^n)$.
- **n filhos no 1º nível, n−1 no 2º …** → permutações → $O(n!)$.

## Questão 4 (2 pts) — força bruta
1. Enumerar todos os subconjuntos de n elementos tem complexidade esperada **$2^{n}$** → **V**.
2. N rainhas **não pode** ser resolvido com backtracking → **F**. É o exemplo clássico de backtracking.
3. Algoritmos $O(2^{n})$ e $O(2^{n/2})$ têm tempos **equivalentes** → **F**. $2^{n/2}$ = $\sqrt{2^{n}}$: ambos exponenciais, mas bem diferentes (é o ganho do meet in the middle).
4. PD **não se aplica** quando os problemas se sobrepõem → **F**. A sobreposição é o que justifica a PD.

## Padrão da prova (para estudar)
- Todas as V/F são **pegadinhas de troca** de termos: memoização ↔ tabular, cima ↔ baixo, "se aplica" ↔ "não se aplica".
- Questão de código: soma de subconjunto, que liga **busca exaustiva** (subconjuntos, $2^{n}$) e **PD** (tabela). Saber as duas versões e a diferença de custo.
- Nenhuma questão de guloso apareceu neste simulado, mas o conteúdo está no escopo: função de objetivo e contraexemplo ([[16 Algoritmos Gulosos]]).

## Para treinar
- Escrever de cabeça a soma de subconjunto em PD e em backtracking.
- Dado um código de laço crescente x decrescente, dizer se é mochila 0/1 ou ilimitada.
- Dada uma função de objetivo, tentar um contraexemplo antes de aceitar.

## Como responder a dissertativa sobre pseudocódigo
1. **O que resolve?** Entrada, saída e significado das variáveis/tabela.
2. **Qual técnica?** Exaustiva (subconjuntos, permutações, backtracking), gulosa ou PD (memoização top-down ou tabular bottom-up).
3. **Está correto?** Guloso: função de objetivo e contraexemplo. Backtracking: a poda é válida? PD: laço e recorrência.
4. **Quanto custa?** Tempo e espaço, justificando (laços, $2^{n}$ folhas, n·t células).
5. **Exemplo numérico** pequeno ou contraexemplo.

Exemplo (soma de subconjunto em PD tabular): resolve "existe subconjunto com soma t", p[x] = dá para formar x; PD tabular com p[x] = p[x] OU p[x−S[i]]; laço decrescente para cada item entrar uma vez; $O(n \cdot t)$ tempo, $O(t)$ espaço, contra $O(2^{n})$ da exaustiva.
