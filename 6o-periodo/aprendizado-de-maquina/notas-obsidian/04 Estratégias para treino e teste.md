**Anterior:** [[03 KNN]] · **Próxima:** [[05 Avaliando modelos preditivos]]

# Estratégias para treino, validação e teste

A aula parte de uma frase: <mark style="background:#b9f6ca">um modelo que funciona bem no treino nem sempre funciona bem na prática: erro de treino ≠ erro real</mark>. Para estimar o erro real, separamos dados que o modelo **não viu** (teste) e avaliamos nele. O problema é que **uma única divisão pode enganar**. A aula apresenta os métodos que corrigem isso (hold-out, hold-out repetido, validação cruzada k-fold, leave-one-out), os cuidados com dados desbalanceados (estratificação), com **vazamento de dados** e com **séries temporais**. O arquivo tem 34 slides; a capa diz "2026 | Agosto". Marco com *(complemento)* o que não está nos slides.

> [!warning] Esta é a Aula da Q1 da prova (AV1 Parte 1)
> A Q1 da prova de 02/09 (alagamentos, 30 registros) pede: qual método tem **maior variabilidade e por quê, com cálculos**, como avaliar um 96% do hold-out único, e qual estratégia recomendar considerando tamanho e custo. O professor escreveu "Não demonstrado como chegou a esta resposta!": **mostre as contas** (média, amplitude, desvio padrão). Gabarito animado: [[aulas-html/av1/parte1/gabarito-av1-q1.html|gabarito-av1-q1.html]].

## Hold-out (slides 3 a 9)

O hold-out divide **uma vez**, aleatoriamente, em três partes (slide 4):

| Parte | Para que serve |
|---|---|
| **Treino** | treinar o modelo |
| **Validação** | auxiliar o *fine-tuning*: ajuste de hiperparâmetros e prevenção de overfitting |
| **Teste** | avaliar o modelo **finalmente** treinado |

O código do slide 6 faz a divisão em **dois passos**: 30% vão para um conjunto temporário (`test_size=0.3`) e esse temporário é dividido **ao meio** (`test_size=0.5`) em validação e teste. Resultado: **70% treino, 15% validação, 15% teste** (a conta é nossa: 0,3 x 0,5 = 0,15).

O trade-off do slide 5: **mais dados de treino** → melhor aprendizado; **mais dados de teste** → avaliação mais confiável. Não dá para ter os dois ao mesmo tempo.

**Problemas do hold-out** (slides 7 e 9):

1. **Alta variabilidade:** o desempenho muda muito conforme a divisão sorteada.
2. **Dependência da aleatoriedade:** o resultado depende de como os dados foram separados.
3. **Subutilização dos dados:** parte do dataset não treina o modelo, e os dados de teste podem ter potencial de aprendizado.
4. Em dataset pequeno pode ser **inviável** separar em 3 subconjuntos.
5. **Dados desbalanceados:** uma divisão aleatória pode deixar quase nenhuma amostra da classe rara no teste. A solução do slide 8 é a **estratificação** (`stratify=y`): as classes mantêm a **mesma proporção** em treino, validação e teste.

> [!note] Quantos exemplos o teste tem? (complemento)
> Com 30 registros e `test_size=0.3`, o teste tem **9 exemplos**. Cada erro a mais ou a menos muda a acurácia em $1/9 \approx 11{,}1$ pontos percentuais: com 9 exemplos os únicos valores possíveis são múltiplos de 11,1% (88,9%; 100%...). Os percentuais da prova (96, 79, 86, 71, 92) **não** são múltiplos disso, então trate-os como ilustrativos e **não tente reconstruir os acertos**. A lição é a mesma: um teste minúsculo faz o número pular.

## Hold-out repetido (slide 10)

<mark style="background:#b9f6ca">Executar múltiplas divisões aleatórias e reportar a média das métricas: reduz a variabilidade</mark>. O slide 30 sugere 30 repetições ("o número mágico", conforme o professor). *(complemento: as divisões sorteadas podem se sobrepor, e algum exemplo pode nunca cair no teste; o k-fold garante que cada exemplo seja testado exatamente uma vez.)*

## Validação cruzada k-fold (slides 11 a 15)

Algoritmo (slides 11 a 13):

1. Divida aleatoriamente o dataset em **k grupos (folds)** de tamanho igual.
2. Em cada uma das **k iterações**, um fold é a **validação** e os outros $k-1$ são o **treino**.
3. Em cada iteração, **calcule a métrica** (ex.: acurácia).
4. **Resultado final: a média** das k métricas (e o desvio padrão, para ver a estabilidade).

Cada exemplo é usado como validação **exatamente uma vez** e como treino $k-1$ vezes. A forma mais usada é **k = 5 ou 10**. O **trade-off do slide 14: k pequeno → maior viés; k grande → maior custo.**

> [!example] Tamanhos de fold (complemento)
> 30 registros e $k=5$: 5 folds de **6** registros. Em cada rodada: treino com **24**, validação com **6**; são **5 modelos treinados**. Com $k=10$: folds de 3, treino com 27, **10 modelos**.

O código do slide 15 usa `KFold(n_splits=5, shuffle=True, random_state=42)`, junta as acurácias em `scores` e imprime a média e `np.std`.

> [!warning] `np.std` é desvio padrão **populacional** (divisor N)
> No slide 15, `np.std(scores)` usa **N** no denominador (padrão do NumPy). A estatística de amostra pequena usa **N − 1** (`ddof=1`). Para os dados da Q1 os dois dão conclusões iguais, mas os números diferem (veja abaixo). Na prova, **declare qual fórmula adotou**.

## Leave-one-out (slides 16 e 17)

<mark style="background:#b9f6ca">É o caso extremo do k-fold: k = N (o número de registros)</mark>. Cada rodada treina com **N − 1** exemplos e testa com **1**. Usa quase todos os dados para treino, mas tem **alto custo** (N modelos) e **alta variância**. É a **ótima aplicação para datasets muito pequenos**. Com os 30 registros da prova: **30 modelos**.

## Comparação dos métodos (slide 18)

| Método | Viés | Variância | Custo |
|---|---|---|---|
| **Hold-out** | médio | alto | baixo |
| **K-Fold** | baixo | médio | médio |
| **LOO** | baixo | alto | alto |

| Método | Quantos modelos treina | De onde vem a estimativa |
|---|---|---|
| Hold-out | 1 | um teste só *(complemento)* |
| Hold-out repetido | $r$ repetições | média de $r$ testes *(complemento)* |
| K-Fold | $k$ | média de $k$ folds |
| LOO | $N$ | média de $N$ testes de 1 exemplo |

*(complemento)* Intuição do viés: quanto **menos** dado de treino, mais **pessimista** é a estimativa (o modelo final, treinado com tudo, será melhor). O hold-out treina com 70%, o k-fold com $(k-1)/k$ (80% se $k=5$), o LOO com $(N-1)/N$.

## Vazamento de dados (slide 19)

**Erro crítico: usar informação do teste no treino.** O desempenho fica **artificialmente alto**. Exemplos do slide: **normalizar antes da divisão** e **ajustar o modelo usando o teste**. O jeito correto (código do slide):

```python
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3)
scaler = StandardScaler()
X_train = scaler.fit_transform(X_train)  # aprende só no treino
X_test  = scaler.transform(X_test)       # aplica no teste
```

Regra: **`fit` só no treino; `transform` nos dois**. Se você calcula a média e o desvio de **todo** o dataset antes de dividir, o teste já "contaminou" os parâmetros.

## Regressão (slides 20 a 22)

Hold-out, k-fold e LOO funcionam **igual** em regressão (a lógica de dividir não depende do tipo de problema). O que muda: `stratify=y` **não funciona direto** (y é contínuo; "não existe a classe 3,7") e as métricas viram **RMSE, MAE ou R²** (em vez de acurácia). Para estratificar um y assimétrico, **agrupe y em faixas (bins)** antes: `y_bins = pd.cut(y, bins=5, labels=False)` e use `stratify=y_bins`.

## Séries temporais (slides 23 a 27)

Hold-out e k-fold tradicionais **embaralham** os dados. Em série temporal isso gera **vazamento temporal (look-ahead bias)**: o modelo aprende com o futuro para prever o passado (exemplo do slide: prever a demanda de amanhã com modelo treinado com dados da semana que vem). **Regra de ouro: treino no passado, teste no futuro.**

- **Hold-out temporal** (slide 25): um ponto de corte no tempo; **não embaralha** e não usa `random_state`. Sofre do mesmo problema do hold-out clássico (uma divisão só).
- **TimeSeriesSplit** (slides 26 e 27): cada fold treina com **tudo até um ponto** e testa no **bloco seguinte**; o treino **cresce** a cada fold (*walk-forward validation*). O teste nunca usa dados anteriores ao próprio treino.

> [!example] Como o TimeSeriesSplit divide (complemento)
> 12 observações e `n_splits=5`: o sklearn corta em 6 blocos de 2.
>
> | Fold | Treino | Teste |
> |---|---|---|
> | 1 | obs. 1–2 | obs. 3–4 |
> | 2 | obs. 1–4 | obs. 5–6 |
> | 3 | obs. 1–6 | obs. 7–8 |
> | 4 | obs. 1–8 | obs. 9–10 |
> | 5 | obs. 1–10 | obs. 11–12 |
>
> Note que o primeiro bloco **nunca** é teste.

## Qual usar? (slide 28)

| Cenário | Estratégia recomendada |
|---|---|
| Classificação, dados balanceados | Hold-out ou K-Fold |
| Classificação, dados **desbalanceados** | Hold-out ou K-Fold **estratificado** |
| Regressão | Hold-out/K-Fold (estratificar por bins se y for assimétrico) |
| Dataset muito pequeno | **Leave-one-out (LOO)** |
| Dados com ordem temporal | Hold-out temporal ou TimeSeriesSplit, **sem embaralhar** |

## Fórmulas para a conta da Q1: média, amplitude e desvio padrão

Para comparar a estabilidade dos métodos, calcule estas três medidas sobre as métricas obtidas em cada execução.

| Medida | Fórmula | De onde pegar cada termo |
|---|---|---|
| **Média** | $\bar x = \dfrac{1}{n}\sum x_i$ | $x_i$ = a acurácia de cada execução (cada repetição do hold-out, cada fold); $n$ = quantas execuções (5) |
| **Amplitude** | $\max x_i - \min x_i$ | os valores extremos da mesma lista |
| **Desvio padrão amostral** | $s = \sqrt{\dfrac{\sum (x_i-\bar x)^2}{n-1}}$ | $\bar x$ é a média acima; some os quadrados dos desvios e divida por $n-1$ |
| **Desvio padrão populacional** | $\sigma = \sqrt{\dfrac{\sum (x_i-\bar x)^2}{n}}$ | igual, mas divide por $n$ (é o que `np.std` calcula) |

**Passo a passo (Q1, hold-out repetido: 96, 79, 86, 71, 92):**

1. Média: $(96+79+86+71+92)/5 = 424/5 = 84{,}8$.
2. Amplitude: $96-71=25$.
3. Desvios $x_i-\bar x$: $11{,}2;\ -5{,}8;\ 1{,}2;\ -13{,}8;\ 7{,}2$.
4. Quadrados: $125{,}44;\ 33{,}64;\ 1{,}44;\ 190{,}44;\ 51{,}84$. Soma: $402{,}8$.
5. $s=\sqrt{402{,}8/4}=\sqrt{100{,}7}\approx 10{,}03$ (populacional: $\sqrt{402{,}8/5}\approx 8{,}98$).

**K-fold (85, 87, 83, 86, 84):** média 85; amplitude $87-83=4$; desvios $0;\,2;\,-2;\,1;\,-1$; soma dos quadrados $=10$; $s=\sqrt{10/4}\approx 1{,}58$ (populacional: $\approx 1{,}41$).

Todas as contas foram conferidas por Python com frações exatas. Conclusão: as médias quase coincidem (84,8 e 85), mas o hold-out repetido **varia cerca de 6 vezes mais** ($10{,}03/1{,}58\approx 6{,}3$) e sua amplitude é 25 contra 4.

> [!warning] Erros típicos na Q1
> - Responder "o hold-out único é o melhor porque tirou 96%" (um número só não é evidência; veja o ponto sobre 9 exemplos de teste).
> - Dizer que a variabilidade vem de "o modelo ser ruim": ela vem de **cada divisão ter um teste pequeno e diferente**.
> - Dar a resposta **sem as contas**: o professor penaliza ("Não demonstrado como chegou a esta resposta!").
> - Recomendar LOO para "usar todos os dados" sem falar que treina **30 modelos** e tem variância alta (slide 18).
> - Esquecer que o evento é **raro**: a acurácia pode ser alta mesmo errando todos os positivos; use estratificação e olhe recall/F1 ([[05 Avaliando modelos preditivos]]).

## Respostas às questões do slide 29 *(complemento: o slide só pergunta)*

1. **Hold-out 95% e K-Fold 88%: qual você acredita?** O K-Fold: usa vários testes e é menos impactado pela divisão; o 95% pode ser uma divisão favorável.
2. **K-Fold com média 88% e desvio alto: o modelo é bom?** Não dá para dizer: a média esconde que o desempenho **depende dos dados** de cada fold.
3. **90% ± 10% ou 85% ± 2%?** Depende do uso, mas o segundo é **previsível** (pior caso perto de 83%); o primeiro pode cair a 80%. É a mesma ideia da Q1.
4. **Hold-out repetido já basta, sem K-Fold?** Reduz a variância, mas as divisões se sobrepõem e nem todo exemplo é testado; o K-Fold garante um uso sistemático dos dados.
5. **Alta acurácia pode ser ruim?** Sim, em dados **desbalanceados** (veja [[05 Avaliando modelos preditivos]], slide 15: 97% errando toda a classe B).

## Material interativo desta aula

Em `aulas-html/`:

- [[aulas-html/av1/parte1/calculo-validacao-completo.html|calculo-validacao-completo.html]] — a conta de média, amplitude e desvio padrão, passo a passo, com a tabela "fórmula → de onde pegar cada termo"
- [[aulas-html/av1/parte1/gabarito-av1-q1.html|gabarito-av1-q1.html]] — gabarito animado da Q1 da prova
- Lições por conceito (uma por assunto): [[aulas-html/av1/parte1/conceito-validacao-holdout.html|hold-out]], [[aulas-html/av1/parte1/conceito-validacao-kfold-loo.html|k-fold e leave-one-out]], [[aulas-html/av1/parte1/conceito-validacao-vazamento-temporal.html|vazamento de dados e validação temporal]]

## Perguntas para você testar se entendeu

1. Por que a média de um k-fold com $k=5$ é mais confiável que um único hold-out?
2. Com 100 registros e $k=10$, quantos registros tem cada fold? Quantos o treino?
3. Em que situação o LOO é a escolha certa? E em qual ele é uma má ideia?
4. O que está errado em padronizar o dataset inteiro e só depois dividir?

## Referências

- Slide oficial: `Slides 2026.2/[CESAR School] - AM - Aula 04 - Estratégias para treino e teste.pptx` (cópia em `~/Downloads`, lida em 2026-11-21).
- GÉRON, Aurélien. *Hands-On Machine Learning with Scikit-Learn, Keras, and TensorFlow*, 2ª ed., O'Reilly, 2019 — **Capítulos 1 e 3** (citados no slide).
- Complementos (marcados *(complemento)*): a contagem de 9 exemplos de teste, a tabela do TimeSeriesSplit, a intuição do viés e as respostas do slide 29. **Não verificados online nesta sessão.** As contas numéricas foram conferidas por Python.

---
**Próxima:** [[05 Avaliando modelos preditivos]]
