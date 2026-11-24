# 17 Programação Dinâmica

⬅ [[16 Algoritmos Gulosos]]

## O que é / pra que serve
A programação dinâmica (PD), como a divisão e conquista, resolve problemas combinando soluções de subproblemas. A diferença (Cormen):
- **Divisão e conquista:** subproblemas **independentes**. Resolve-os recursivamente e combina.
- **PD:** serve quando os subproblemas **se sobrepõem**, ou seja, compartilham subsubproblemas. A divisão e conquista trabalharia mais que o necessário, resolvendo os mesmos subsubproblemas várias vezes.
- A PD resolve **cada subproblema uma única vez** e grava a resposta numa tabela, evitando recalcular.

"Programação" aqui vem de **método tabular**, não de escrever código.

## Quando usar
Problemas de **otimização** e de **contagem** (Halim, p. 95):
- "Maximize/minimize um valor" → forte candidato a PD.
- "Conte de quantas formas diferentes …" → forte candidato a PD.

Esses problemas podem ter várias soluções possíveis, cada uma com um valor. Buscamos **uma** solução ótima, e não "a" solução ótima, porque pode haver várias com o mesmo valor ótimo.

⚠️ PD **se aplica** justamente quando há **maximização/minimização** e **sobreposição de subproblemas**. Dizer que "PD não se aplica a maximizar" ou "não se aplica quando os subproblemas se sobrepõem" é **falso**.

## Os 4 passos (Cormen)
1. **Caracterizar** a estrutura de uma solução ótima.
2. **Definir recursivamente** o valor de uma solução ótima (a recorrência).
3. **Calcular** o valor de uma solução ótima, normalmente **de baixo para cima**.
4. **Construir** uma solução ótima a partir das informações calculadas.

## Dois estilos
| | **Memoização** | **Tabular** |
|---|---|---|
| Direção | **Cima para baixo** (top-down) | **Baixo para cima** (bottom-up) |
| Como | Recursão natural, mas **guarda** cada resultado (arranjo ou tabela hash) e consulta antes de calcular | Ordena os subproblemas por tamanho e resolve do **menor para o maior** |
| Implementação | Recursiva | Normalmente iterativa (laços) |
| Subproblemas calculados | Só os que a recursão alcança | Todos |

- Memoização: o procedimento primeiro verifica se já resolveu o subproblema. Se sim, devolve o valor salvo. Se não, calcula e grava. Diz-se que foi **memoizado** ("lembra" o que já calculou).
- Tabular: depende de uma noção natural de "tamanho" do subproblema, de modo que resolver um subproblema só depende de **menores**. Quando chega nele, todos os pré-requisitos já estão resolvidos.
- Os dois têm o **mesmo comportamento assintótico**, exceto quando a abordagem top-down **não avalia todos os casos**. Por ser iterativa, a tabular costuma ter **fatores constantes melhores** (sem custo de chamadas e de pilha).

⚠️ O Cormen associa a PD ao "de baixo para cima", mas na prática existem as duas formas.

## Exemplo do slide: Fibonacci
O Fibonacci ingênuo recalcula os mesmos valores (a árvore de recursão tem muita repetição):
```
FIB(n)
  if n <= 1 return n
  return FIB(n-1) + FIB(n-2)
```
**Memoizado (top-down):**
```
FIB-MEMOIZADO(n, m = NIL)
  if m == NIL: m = novo dicionário vazio
  if n in m: return m[n]          // subproblema já resolvido
  if n <= 1: q = n
  else: q = FIB-MEMOIZADO(n-1, m) + FIB-MEMOIZADO(n-2, m)
  m[n] = q
  return q
```
**Tabular (bottom-up):**
```
FIB-BOTTOM-UP(n)
  if n <= 1 return n
  seja r[0..n] um novo arranjo
  r[0] = 0 ; r[1] = 1
  for i = 2 to n: r[i] = r[i-1] + r[i-2]
  return r[n]
```

### Complexidades do slide
| Versão | Tempo | Espaço |
|---|---|---|
| Ingênua | $\Theta(\varphi ^{n})$ | $\Theta(n)$ (pilha) |
| Top-down memoizada | $\Theta(n)$ | $\Theta(n)$ |
| Bottom-up | $\Theta(n)$ | $\Theta(n)$ |
| Bottom-up com espaço constante | $\Theta(n)$ | **$\Theta(1)$** (só guarda os dois últimos valores) |

$\varphi$ = razão áurea ≈ 1,618, então a versão ingênua é **exponencial**.

## Exemplo da prova: soma de subconjunto (Questão 1 do simulado)
Problema: dados S = {3, 34, 4, 12, 5, 2} e t = 9, existe subconjunto com soma t? (Sim: 5 + 4.)

Estados: `possivel[x]` = "dá para formar a soma x com os itens vistos até agora".
Recorrência: `possivel[x] = possivel[x] OU possivel[x − item]`, com `possivel[0] = verdadeiro`.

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
- Tempo **$O(n \cdot t)$**, espaço **$O(t)$**. Compare com $O(2^{n})$ da busca exaustiva ([[14 Busca Exaustiva]]).
- O laço de `t` vai de trás para frente: é a mesma ideia da mochila 0/1 em vetor único (cada item entra no máximo uma vez).

## Complementar: dois clássicos do semestre
**Mochila 0/1 em vetor único** (atividade 4):
```
for i = 1 to n
  for w = W downto p[i]        // decrescente: item usado no máximo uma vez
    d[w] = max(d[w], d[w - p[i]] + v[i])
```
- Decrescente: `d[w − p[i]]` ainda é "sem o item i" → mochila 0/1.
- Crescente: `d[w − p[i]]` já pode ter o item i → **mochila ilimitada**.

**Distância de edição** (atividade 3): `d(i,j) = d(i-1,j-1)` se os caracteres são iguais; senão `1 + min(d(i-1,j), d(i,j-1), d(i-1,j-1))`.
- n·m estados, tempo $\Theta(n \cdot m)$. Tabela completa = $O(n \cdot m)$ de espaço, mas só depende da linha anterior → **$O(\min(n,m))$**.

## Pegadinhas de prova
- ⚠️ **Memoização = top-down** (cima para baixo, recursiva). **Tabular = bottom-up** (baixo para cima, iterativa). Trocar os dois é a pegadinha da Questão 2 do simulado.
- ⚠️ "Memoização constrói uma tabela de baixo para cima" é **falso**: quem é de baixo para cima é a forma **tabular**.
- ⚠️ "A PD não se aplica a maximizar" é **falso**: otimização é o uso principal.
- ⚠️ "A PD não se aplica quando os subproblemas se sobrepõem" é **falso**: a **sobreposição** é o que a justifica (se fossem independentes, seria divisão e conquista).
- Os dois estilos têm o mesmo assintótico (salvo quando o top-down não alcança todos os estados); a tabular costuma ter fator constante melhor.
- Memoização em recursão profunda pode estourar a pilha (n+m chamadas na distância de edição com $10^{4}$).
- Redução de espaço: se o estado só depende da linha anterior (ou dos dois últimos valores), dá para guardar só isso.
- PD vs guloso ([[16 Algoritmos Gulosos]]): PD considera **todas** as opções de subproblema e guarda; o guloso escolhe **uma** e não volta atrás.

## Fonte primária
- Slide oficial: `17 - AA - Programacao Dinamica.pdf` (prof. Rafael Ribeiro)
- Citações: CORMEN, T. *Algoritmos: Teoria e Prática*; HALIM, S. *Competitive Programming 3* (p. 95).
- Os exemplos de soma de subconjunto, mochila e distância de edição são complementos meus, ligados à prova e às atividades.

⬅ [[16 Algoritmos Gulosos]]
