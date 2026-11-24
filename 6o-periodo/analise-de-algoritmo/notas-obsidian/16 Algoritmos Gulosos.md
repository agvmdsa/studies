# 16 Algoritmos Gulosos

⬅ [[14 Busca Exaustiva]] | ➡ [[17 Programação Dinâmica]]

## O que é / pra que serve
Um algoritmo é **guloso** quando escolhe a alternativa ótima **local** a cada passo, esperando chegar à solução ótima **global**. Em alguns problemas funciona: a solução é curta e eficiente. Em muitos outros **não funciona** (Halim, *Competitive Programming 3*, p. 89).

É a alternativa à busca exaustiva ([[14 Busca Exaustiva]]) quando ela fica lenta demais: em vez de explorar todas as soluções, decide uma vez por passo e nunca volta atrás.

## Como funciona
### As duas propriedades
Para um guloso funcionar, o problema precisa ter **as duas**:
1. **Subestrutura ótima:** uma solução ótima do problema contém soluções ótimas dos subproblemas.
2. **Propriedade gulosa:** escolher a melhor alternativa do momento e resolver o que sobrou leva à solução ótima, **sem nunca reconsiderar decisões anteriores**.

⚠️ Só subestrutura ótima **não basta** (a programação dinâmica também exige, ver [[17 Programação Dinâmica]]). O que separa o guloso é a propriedade gulosa.

### Função de objetivo
Etapa central na construção (Roughgarden, *Algorithms Illuminated*): definir **a regra que escolhe o próximo passo**. Para a maioria dos problemas há mais de uma regra possível, e **às vezes só uma funciona**. Testar uma regra em alguns exemplos não prova que ela está certa; é preciso uma justificativa (ou um contraexemplo, se estiver errada).

### Exemplo do slide: assistir o máximo de palestras
Dada uma tabela com início e fim de cada palestra, escolher o maior número de palestras sem sobreposição (Laaksonen, p. 58–60). Três funções de objetivo:

| # | Função de objetivo | Resultado |
|---|---|---|
| 1 | Escolher a palestra **mais curta** (e as seguintes que couberem) | **Falha** em alguns casos |
| 2 | Escolher a que **começa mais cedo** | **Falha** em alguns casos |
| 3 | Escolher a que **termina mais cedo** | **Correta** |

Por que a 3 funciona: terminar cedo é o que **deixa mais tempo livre** para as próximas escolhas, então cada passo resolve o subproblema atual da melhor forma e permite compor os subproblemas restantes.

Contraexemplos (valores meus, para fixar; o slide mostra figuras):
- **Mais curta falha:** A = [1, 5], B = [4, 6], C = [5, 9]. A mais curta é B (duração 2) e bloqueia A e C. O ótimo é {A, C} = 2 palestras, e o guloso 1 devolve só 1.
- **Começa mais cedo falha:** A = [1, 20], B = [2, 3], C = [4, 5], D = [6, 7]. Escolhe A e bloqueia o resto. O ótimo é {B, C, D} = 3 palestras, contra 1.

### Algoritmo (função de objetivo 3)
```
1. Ordene as palestras pelo horário de FIM, crescente.
2. fim_anterior = -infinito
3. Para cada palestra (ordenada):
       se inicio >= fim_anterior:
           escolhe a palestra
           fim_anterior = fim da palestra
```
Versão em Python (complementar, igual à atividade do semestre):
```python
def max_palestras(palestras):
    por_fim = sorted(palestras, key=lambda p: p[1])
    contagem, ultimo_fim = 0, float("-inf")
    for inicio, fim in por_fim:
        if inicio >= ultimo_fim:
            contagem += 1
            ultimo_fim = fim
    return contagem
```

## Complexidade
- Típico: **$O(n \log n)$**, dominado pela ordenação; o laço depois é $O(n)$.
- O espaço extra é $O(1)$ além da ordenação (ou $O(n)$ se ordenar uma cópia).
- Bem mais rápido que a busca exaustiva ($O(2^{n})$ para escolher subconjuntos de palestras), mas **só correto se a função de objetivo é correta**.

## Prova por argumento de troca (complementar, cai bem em questão dissertativa)
Para mostrar que uma função de objetivo está certa, o roteiro é:
1. Seja **g** a escolha do guloso e **S** uma solução ótima qualquer.
2. Se g ∈ S, está feito.
3. Se g ∉ S, **troque** a primeira escolha de S por g e mostre que S continua válida e com o mesmo tamanho (ou melhor).
4. Logo existe solução ótima que começa por g. Por indução (subestrutura), o guloso inteiro é ótimo.

Aplicado às palestras: g termina no mesmo horário ou antes da primeira palestra de S, então trocá-la não cria sobreposição com as seguintes.

## Pegadinhas de prova
- ⚠️ **"Guloso sempre acha o ótimo"**: falso. Só quando o problema tem subestrutura ótima **e** propriedade gulosa.
- ⚠️ **Função de objetivo errada ≠ algoritmo errado em todos os casos.** As funções 1 e 2 acertam em muitas entradas e falham em algumas. Um exemplo que funciona não prova nada; um contraexemplo basta para refutar.
- Guloso **nunca reconsidera** decisões. Se precisa voltar atrás, é backtracking ([[14 Busca Exaustiva]]) ou DP ([[17 Programação Dinâmica]]).
- Escolher "a mais curta" ou "a que começa mais cedo" não é a regra certa: a regra é **a que termina mais cedo**.
- Complexidade $O(n \log n)$ vem da **ordenação**, não do laço de escolha.
- Guloso é diferente de força bruta: força bruta sempre acerta (explora tudo); guloso é rápido mas pode errar.
- Exemplo clássico de falha do guloso: **a mochila 0/1** (pegar o item de melhor valor/peso pode dar errado) e a **partição em K subconjuntos de soma igual** (a atividade EquiCluster). Moedas de valor arbitrário também quebram o guloso.

## Fonte primária
- Slide oficial: `16 - AA - Algoritmos Gulosos.pdf` (prof. Rafael Ribeiro)
- Citações: HALIM, S. *Competitive Programming 3* (p. 89); ROUGHGARDEN, T. *Algorithms Illuminated, Part 3*; LAAKSONEN, A. *Competitive Programmer's Handbook* (p. 58–60).
- Os slides mostram as palestras em figuras (A, B, C, D); os contraexemplos numéricos e a prova por troca acima são complementos meus.

⬅ [[14 Busca Exaustiva]] | ➡ [[17 Programação Dinâmica]]
