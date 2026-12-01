**Anterior:** [[04 Estratégias para treino e teste]] *(a Aula 06 ainda não tem nota nesta vault)* · **Próxima:** [[07 Árvores de Decisão]]

# Avaliando modelos preditivos (matriz de confusão e métricas de classificação)

Esta aula responde: **"seu KNN acertou 95%. E daí?"** (slides 2 e 3). Um número só não diz **quais** amostras o modelo errou. A ferramenta é a **matriz de confusão**, e dela saem as métricas: **acurácia, precisão, recall (sensibilidade), especificidade e F1**. Depois a aula estende tudo para **mais de duas classes** (um-contra-o-resto) e para as **médias** macro, micro e ponderada. O arquivo tem 33 slides; as fórmulas estão em imagem. Marco com *(complemento)* o que não está nos slides e com **erro de digitação do slide** o que encontrei de errado.

> [!warning] Esta é a aula da Q3 da prova (AV1 Parte 1)
> A Q3 da prova de 02/09 usa uma matriz 3 x 3 (Normal, Atenção, Alagamento) e pede precisão, recall, F1, macro, acurácia e o caso em que uma classe nunca é prevista (0/0). O professor penaliza resposta **sem demonstração**: escreva a fórmula, de onde tirou cada número e a conta. Gabarito animado: [[aulas-html/av1/parte1/gabarito-av1-q3.html|gabarito-av1-q3.html]]; cálculo completo: [[aulas-html/av1/parte1/calculo-metricas-completo.html|calculo-metricas-completo.html]].

## Matriz de confusão (slides 4 a 8)

<mark style="background:#b9f6ca">Permite ver os erros de classificação do modelo no teste: se ele favorece uma classe e quais classes ele mais confunde</mark>. Para duas classes (uma "positiva", a que você quer detectar):

| | Previsto Positivo | Previsto Negativo |
|---|---|---|
| **Real Positivo** | **VP** (verdadeiro positivo) | **FN** (falso negativo) |
| **Real Negativo** | **FP** (falso positivo) | **VN** (verdadeiro negativo) |

- **VP:** classificou corretamente a classe positiva como positiva. **VN:** corretamente a negativa como negativa.
- **FP:** classificou a negativa como positiva. Exemplo do slide 6: "o alarme toca, mas não há fogo" (custo: irritação e perda de tempo).
- **FN:** classificou a positiva como negativa. "Há fogo, mas o alarme não toca" (custo: **desastre total**).

> [!warning] A orientação da matriz muda entre slides. Confira o eixo sempre
> A **figura do slide 7** coloca **Classes Reais nas colunas e Predição nas linhas**. Os slides **14, 21, 23 e 30** (e o `confusion_matrix` do sklearn) colocam **Real nas linhas e Previsto nas colunas**. São transpostas uma da outra: se você confundir, **FP e FN trocam de lugar**, e precisão e recall também. Antes de qualquer conta, leia o cabeçalho da tabela e escreva "linhas = real, colunas = previsto" no papel. Este guia usa **linhas = real**.

O slide 8 mostra o código: `confusion_matrix(y_val, y_val_predicted)` e `ConfusionMatrixDisplay`. Os slides 9 e 10 comparam duas matrizes (acurácia de ~71% e de 96,31%) e perguntam "o que pode ter causado?". *(complemento: no primeiro caso, a classe `good` domina e o modelo chuta `bad` para `good` (dados desbalanceados); no breast cancer as classes são mais separáveis, e o resultado alto reflete isso.)*

## Acurácia (slides 12 a 15)

$$\text{acurácia}=\frac{VP+VN}{VP+FN+VN+FP}$$

**De onde pegar:** os quatro termos são as quatro células da matriz; o denominador é o **total de amostras** (soma de toda a matriz). <mark style="background:#b9f6ca">É a porcentagem de acertos</mark>. **Passo a passo:** some a diagonal principal, some a matriz inteira, divida.

> [!warning] A métrica que mais engana (slide 15)
> Com 700 exemplos de teste, 679 da classe A e 21 da classe B, **errar todas as da B** ainda dá $679/700 = 97\%$. Em dados **desbalanceados**, acurácia alta pode esconder um modelo inútil para a classe rara. Foi exatamente a armadilha do hold-out de 96% da Q1 ([[04 Estratégias para treino e teste]]).

**Exercício do slide 14** (linhas = real): $VP=40$, $FN=10$, $FP=20$, $VN=30$. Acurácia $=(40+30)/100 = 0{,}70$. *(Sobre o impacto de muitos FP, o slide pergunta e não responde. complemento: FP alto derruba a **precisão**: 40 de 60 alarmes eram certos, 66,7%; no contexto do alarme é custo de irritação e perda de tempo.)*

## Precisão (slide 16)

$$\text{precisão}=\frac{VP}{VP+FP}$$

**De onde pegar:** $VP$ = célula da classe positiva (real positivo, previsto positivo); $VP+FP$ = **a coluna inteira da classe positiva** (tudo que o modelo *previu* como positivo). **Pergunta que responde:** "quando o modelo diz Sim, qual a confiança de que é Sim?" Use quando **falsos positivos são perigosos**. Exemplo do slide: filtro de spam: é melhor um spam chegar à caixa de entrada (FN) do que um e-mail importante do chefe ir para o lixo (FP).

## Recall ou sensibilidade (slide 17)

$$\text{recall}=\frac{VP}{VP+FN}$$

**De onde pegar:** $VP+FN$ = **a linha inteira da classe positiva** (todos os positivos que existem de verdade). **Pergunta:** "dos positivos reais, quantos o modelo achou?" Use quando **falsos negativos custam muito**: diagnóstico de câncer ou fraude bancária (melhor investigar um alarme falso do que mandar um paciente doente para casa).

## Especificidade (slides 18 e 19)

$$\text{especificidade}=\frac{VN}{VN+FP}$$

**De onde pegar:** $VN+FP$ = todos os **negativos reais**. É o recall da classe negativa. O slide usa o princípio jurídico "melhor soltar um culpado (FN) do que condenar um inocente (FP)": o modelo "cético". Comparação do slide 19: **recall é o caçador** (não quer deixar passar nenhum positivo); **especificidade é o júri** (não quer condenar nenhum inocente).

## F1-score (slide 20)

$$F_1 = 2\cdot\frac{\text{precisão}\cdot\text{recall}}{\text{precisão}+\text{recall}}$$

**De onde pegar:** primeiro calcule precisão e recall da **mesma classe**, depois combine. É a **média harmônica**: só é alta se as duas forem altas. Use quando **FP e FN são igualmente importantes**.

> [!bug] Erro de digitação do slide
> **Slide 25:** a linha do F1 aparece como "$2 \times ((0{,}75^2)/(0{,}75^2)) = 0{,}75$". Isso daria $2\times 1=2$. O certo é $2\times\dfrac{0{,}75\times 0{,}75}{0{,}75+0{,}75}=2\times\dfrac{0{,}5625}{1{,}5}=0{,}75$. O resultado 0,75 está certo; a expressão está com o denominador errado (ele deve ser uma **soma**, não um produto). Também no **slide 30** a palavra "Postivio" tem erro de grafia.

## Passo a passo: do enunciado às métricas

1. Escreva "linhas = real, colunas = previsto".
2. Monte a matriz contando cada par (real, previsto), **uma amostra por vez**.
3. Escolha qual classe é a **positiva** (a que o enunciado quer detectar).
4. Leia **VP, FN, FP, VN** nas células certas.
5. Aplique as fórmulas, escrevendo **a conta com os números** antes do resultado.
6. Confira: $VP+FN+FP+VN$ deve ser igual ao total de amostras.

## Multiclasse (slides 22 a 25)

Na matriz $k\times k$, a **diagonal principal** continua sendo os acertos; fora dela, os erros. Para calcular precisão e recall **de cada classe**, isole uma classe por vez como positiva (**um-contra-o-resto**). Para a classe $i$ (linhas = real, colunas = previsto):

| Termo | Como pegar na matriz |
|---|---|
| **VP** | a célula (linha $i$, coluna $i$) |
| **FP** | a **soma da coluna $i$**, exceto o VP |
| **FN** | a **soma da linha $i$**, exceto o VP |
| **VN** | todas as células que **não** estão na linha $i$ nem na coluna $i$ |

**Exemplo do slide 23** (A, B, C; 30 amostras; linhas = real):

| | prev A | prev B | prev C |
|---|---|---|---|
| **real A** | 8 | 2 | 0 |
| **real B** | 2 | 9 | 1 |
| **real C** | 0 | 1 | 7 |

Classe B (slide 24): $VP=9$; $FP=2+1=3$ (coluna B sem o 9); $FN=2+1=3$ (linha B sem o 9); $VN=8+0+0+7=15$. Precisão $=9/12=0{,}75$; recall $=9/12=0{,}75$; especificidade $=15/18\approx0{,}83$; F1 $=0{,}75$ (como no slide 25). Os valores de **A e C** (o slide pergunta "e para as classes A e C?") por Python:

| Classe | VP | FP | FN | VN | Precisão | Recall | Especificidade | F1 |
|---|---|---|---|---|---|---|---|---|
| A | 8 | 2 | 2 | 18 | 0,800 | 0,800 | 0,900 | 0,800 |
| B | 9 | 3 | 3 | 15 | 0,750 | 0,750 | 0,833 | 0,750 |
| C | 7 | 1 | 1 | 21 | 0,875 | 0,875 | 0,955 | 0,875 |

**Acurácia global** $= (8+9+7)/30 = 24/30 = 0{,}80$ (soma da diagonal dividida pelo total, slide 22).

## Médias: macro, micro e ponderada (slides 22 e 26)

| Média | Fórmula | O que faz |
|---|---|---|
| **Macro** | média simples das classes: $\dfrac{M_A+M_B+M_C}{3}$ | cada classe pesa igual (a minoritária conta tanto quanto a majoritária) |
| **Ponderada (weighted)** | $\dfrac{M_A\,n_A+M_B\,n_B+M_C\,n_C}{n}$ | pesa cada classe pelo **support** ($n_i$ = amostras reais da classe, a **soma da linha**) |
| **Micro** | $\dfrac{\sum VP}{\sum (VP+FN)}$ (recall) | junta todos os acertos globais |

No slide 26 o exemplo ponderado usa suportes 10, 12 e 8 e $n=30$: são exatamente as somas das **linhas** da matriz do slide 23 (A=10, B=12, C=8).

Para o exemplo do slide 23: precisão macro $=(0{,}8+0{,}75+0{,}875)/3=0{,}8083$; recall macro $=0{,}8083$; F1 macro $=0{,}8083$; as ponderadas dão $0{,}80$.

> [!tip] Três fatos que economizam tempo (complemento)
> - Em classificação **multiclasse de um rótulo por amostra**, o recall **micro = a acurácia** (ambos são $\sum VP/n$). O recall **ponderado** também é igual à acurácia.
> - Quando todas as classes têm o **mesmo número de amostras**, macro e ponderada coincidem.
> - O sklearn calcula tudo isso: `precision_score(y_test, y_predict, average='macro')` (slide 31).

## Casos 0/0 (complemento)

Se uma classe **nunca é prevista**, a coluna dela é toda zero: $VP+FP=0$ e a **precisão é indefinida (0/0)**, e o F1 também. O recall dela é $0/(\text{linha})=0$. O sklearn devolve 0 com um aviso (`zero_division`), mas **em prova diga "indefinida (0/0)"** e explique. A Q3 tem esse caso, e o macro "perde" a classe.

## Exercícios do slide, resolvidos e conferidos por Python

> [!example]- Slide 11, exercício 1: transações Normal (N) ou Fraude (F)
> Real: N N F N F F N N F F. Predito: N F F N N F N N F N. Positiva = **F** (fraude).
> Pares: (N,N)(N,F)(F,F)(N,N)(F,N)(F,F)(N,N)(N,N)(F,F)(F,N).
> **VP = 3** (F,F), **VN = 4** (N,N), **FP = 1** (real N, previsto F), **FN = 2** (real F, previsto N). Total 10. Acurácia $=7/10$; precisão $=3/4$; recall $=3/5$; F1 $=0{,}667$.
>
> | | prev N | prev F |
> |---|---|---|
> | real N | 4 | 1 |
> | real F | 2 | 3 |

> [!example]- Slide 11, exercício 2: classes A, B, C
> Real: A A B B C C C A B C. Predito: A B B C C B A A B C.
> Matriz (linhas = real): A: [2, 1, 0]; B: [0, 2, 1]; C: [1, 1, 2]. **Acertos = 6 de 10.**
> **Classe com mais erros:** **C** (2 dos 4 exemplos reais de C foram classificados errado: um como A e um como B; recall $=2/4=0{,}5$). Quem **mais recebe** previsões erradas é **B** (FP $=2$).
> **Principal confusão:** não há uma dominante: A→B, B→C, C→A e C→B têm **1** cada.

> [!example]- Slide 21: previsão do tempo (choveu x não-choveu)
> Matriz do slide (linhas = real; "choveu" é a positiva): VP $=40$, FN $=15$, FP $=10$, VN $=35$ (total 100).
> Acurácia $=75/100=0{,}75$. Precisão $=40/50=0{,}80$. Recall $=40/55=0{,}727$. F1 $=2\cdot\dfrac{0{,}8\times0{,}727}{0{,}8+0{,}727}=0{,}762$.

> [!example]- Slide 27: cancelamento de 10 clientes (positivo = Sim)
> Pares (real, previsto): (S,S)(S,N)(N,N)(S,S)(N,S)(N,N)(N,N)(S,N)(S,S)(N,N).
> $VP=3$, $FN=2$, $FP=1$, $VN=4$. Acurácia $=7/10$; precisão $=3/4=0{,}75$; recall $=3/5=0{,}60$; F1 $=0{,}667$.
>
> | | prev Sim | prev Não |
> |---|---|---|
> | real Sim | 3 | 2 |
> | real Não | 1 | 4 |

> [!example]- Slide 28: frutas Maçã, Banana, Laranja (12 amostras)
> Matriz (linhas = real; colunas = Maçã, Banana, Laranja): Maçã [3, 0, 1]; Banana [1, 2, 1]; Laranja [0, 2, 2]. Acurácia $=7/12=0{,}583$.
> Recall por classe: Maçã $3/4=0{,}75$; Banana $2/4=0{,}50$; Laranja $2/4=0{,}50$.
> **Macro** $=(0{,}75+0{,}5+0{,}5)/3=0{,}583$; **ponderado** (suportes 4, 4, 4) $=0{,}583$; **micro** $=7/12=0{,}583$. **Os três são iguais** porque as classes têm o mesmo support.

> [!example]- Slide 29: animais (KNN) com Solitário, Social, Alerta
> Treino (velocidade; vocalizações): T1 (1,0; 2) Solitário; T2 (1,5; 8) Social; T3 (0,8; 1) Solitário; T4 (1,7; 9) Social; T5 (2,0; 10) Alerta; T6 (1,6; 9) Social. Teste: (1,9; 10) Alerta; (1,4; 8) Social; (1,0; 2) Solitário.
>
> Distâncias euclidianas (sem normalizar):
>
> | Teste | T1 | T2 | T3 | T4 | T5 | T6 |
> |---|---|---|---|---|---|---|
> | (1,9; 10) | 8,0505 | 2,0396 | 9,0670 | 1,0198 | **0,1000** | 1,0440 |
> | (1,4; 8) | 6,0133 | **0,1000** | 7,0257 | 1,0440 | 2,0881 | 1,0198 |
> | (1,0; 2) | **0,0000** | 6,0208 | 1,0198 | 7,0349 | 8,0623 | 7,0257 |
>
> **$k=3$:** teste 1 → vizinhos T5 (Alerta), T4 e T6 (Social) → **Social** (errado; real = Alerta). Teste 2 → T2, T6, T4 → Social (certo). Teste 3 → T1, T3 (Solitário), T2 (Social) → Solitário (certo).
> Matriz (linhas = real, colunas = Solitário, Social, Alerta): Solitário [1, 0, 0]; Social [0, 1, 0]; Alerta [0, 1, 0]. Acurácia $=2/3$.
> Alerta: **precisão $=0/0$ (indefinida)**, recall $=0/1=0$. Social: precisão $=1/2$, recall $=1$ ($F_1=0{,}667$). Solitário: tudo 1.
> **O que explica o erro:** a classe Alerta tem **um único exemplo** de treino; com $k=3$ ele é superado pelos dois Sociais próximos. **$k=1$** acerta os três ($3/3$); **$k=5$** acerta só o teste 2 ($1/3$). Aumentar k piora, porque a classe rara é "afogada" pelas vizinhas. *(Respostas à discussão do slide: complemento.)* Estratégias: mais exemplos da classe Alerta, normalizar (as vocalizações dominam a escala), ou ponderar os votos pela distância.

## Iris com KNN (slide 31)

Matriz do slide (linhas = real): `[ [10, 0, 0], [0, 9, 1], [0, 0, 10] ]`. Acurácia $=29/30=0{,}967$. Precisão por classe: $1$; $1$; $10/11$. Recall: $1$; $9/10$; $1$. Macro: precisão $0{,}970$, recall $0{,}967$, F1 $0{,}967$.

O slide 22 mostra ainda uma matriz 3 x 3 (`19, 22, 12` na diagonal, com um erro: uma amostra real da classe 2 prevista como 1; linhas = *True label*, colunas = *Predicted label*): acurácia $=53/54=0{,}981$; recall da classe 2 $=12/13$; precisão da classe 1 $=22/23$ *(complemento)*.

## Material interativo desta aula

Em `aulas-html/`:

- [[aulas-html/av1/parte1/calculo-metricas-completo.html|calculo-metricas-completo.html]] — o cálculo completo, com a tabela "fórmula → de onde pegar cada termo"
- [[aulas-html/av1/parte1/gabarito-av1-q3.html|gabarito-av1-q3.html]] — gabarito animado da Q3 da prova
- Lições por conceito (uma por assunto): [[aulas-html/av1/parte1/conceito-metricas-matriz-confusao.html|matriz de confusão]], [[aulas-html/av1/parte1/conceito-metricas-acuracia-precisao-recall-f1.html|acurácia, precisão, recall e F1]], [[aulas-html/av1/parte1/conceito-metricas-multiclasse-averaging.html|multiclasse e médias macro, micro e ponderada]]

## Perguntas para você testar se entendeu

1. Uma matriz tem linhas = previsto. Se você usar as fórmulas deste guia sem ajustar, o que sai trocado?
2. Quando você prefere recall à precisão? E precisão ao recall? Dê um exemplo de cada.
3. Por que o recall micro é igual à acurácia em multiclasse?
4. Sua classe rara tem 21 exemplos em 700. O que a acurácia diz? O que o recall dela diz?

## Referências

- Slide oficial: `Slides 2026.2/[CESAR School] - AM - Aula 05 - Avaliando modelos preditivos.pptx` (cópia em `~/Downloads`, lida em 2026-11-21; há dois arquivos idênticos).
- GÉRON, Aurélien. *Hands-On Machine Learning with Scikit-Learn, Keras, and TensorFlow*, 2ª ed., O'Reilly, 2019 — **Capítulo 3** (citado no slide).
- Complementos (marcados *(complemento)*): respostas às perguntas dos slides, fatos sobre micro/ponderada, o caso 0/0. Todos os números desta nota foram recalculados por Python com frações exatas. **Não verificado online nesta sessão.**

---
**Próxima:** [[07 Árvores de Decisão]]
