# Listas do professor x provas (2026-12-02)

As provas reaproveitam questões das listas: o professor parece pegar uma questão da lista, trocar o cenário e os números e acrescentar uma conta ou uma armadilha que a lista não tinha. Treinar as listas trocando os números é o melhor preparo.

Listas em `Listas de Exercícios/`. L1 = KNN, L2 = avaliando modelos e divisão de bases, L3 = árvores de decisão (também validação), L4 = ensemble e regressores, L5 = Perceptron e MLP, L6 = agrupamento.

## AV1 Parte 1

| Prova | Questões da lista que a antecipam | O que a prova acrescentou |
|---|---|---|
| Q1: validação (hold-out ~95%, repetido, k-fold, LOO) | L2 Q1 (hold-out 95% x k-fold 86% ± 4%), L2 Q3 e Q4 (repeated hold-out, LOO), L3 Q16, Q17, Q19, Q21 (variabilidade, classe rara, 90±10 x 85±2, tabela viés/variância/custo) | calcular a variabilidade (a lista dá o desvio pronto) |
| Q2: árvore com Gini + 4 V/F | L3 Q11 (árvore completa por Gini até as folhas puras), L3 Q1 e Q10 (Gini e ganho), L3 Q3, Q9, Q15 (classificar com a árvore), L3 Q4, Q8, Q13 (profundidade), L1 Q9 (mesmo formato V/F A–E) | contar nós e folhas (afirmativa I) |
| Q3: matriz 3×3, F1, macro, contrafactuais | L2 Q11 e Q12 (matrizes 3×3), L2 Q13 e Q14 (macro x micro), L2 Q9 e Q10 (precisão x recall), L2 Q6 (coluna inteira zerada: 0/0) | recalcular depois de corrigir parte dos erros (itens b e c) |

A L3 Q13 usa as árvores do Iris de profundidade 2 e 5 dos slides 8 e 9 da Aula 07.

## AV1 Parte 2

| Prova | Questões da lista | O que a prova acrescentou |
|---|---|---|
| Q1: MAE, RMSE, MAPE de dois modelos | L4 Q16 (mesmo MAE, RMSE diferente), L4 Q15 e Q19c (as quatro métricas), L4 Q17 (MAPE) | o "pois" e a divergência RMSE x MAPE |
| Q2: Bike Sharing | L4 Q18 (RMSE treino x teste), L4 Q17 (MAPE com valor pequeno ou zero), L3 Q23 (série temporal) | `casual` e `registered` (vazamento; vem da Atividade 07) |
| Q3: Bagging, RF, Boosting | L4 Q19 (5 árvores, erro de cada uma x da floresta), L4 Q6 e Q10 (bagging x boosting), L4 Q7b (subconjunto de atributos), L4 Q11 e Q21 (OOB) | o "é obrigatório" sobre validação à parte |

## AV2

Pela mesma regra, os candidatos são L6 Q5 a Q9 (k-means) e L5 Q31 a Q38 (contas de backpropagation), com L5 Q27 e Q39 se a prova pedir derivada. Gabaritos animados em `aulas-html/av2/`.

Leitura feita a partir do texto extraído dos PDFs e DOCX. Gabaritos animados: Listas 1, 2 e 3 em `aulas-html/av1/parte1/` (`gabarito-lista1`, `gabarito-lista2-a` e `-b`, `gabarito-lista3-a` e `-b`), Lista 4 parcial em `aulas-html/av1/parte2/gabarito-lista-exercicios-4` (cobre só parte das 29 questões), Listas 5 e 6 em `aulas-html/av2/`.
