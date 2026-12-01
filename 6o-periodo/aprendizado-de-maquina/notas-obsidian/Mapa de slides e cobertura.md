# Mapa de slides e cobertura (2026-12-01)

Cruza o cronograma do `Plano de Ensino - AM - 2026.2.pdf` com os slides recebidos. Serve para saber **o que falta enviar**.

> [!warning] Duas numerações
> O Plano numera as aulas de um jeito, e os **arquivos de slide do professor** de outro (por exemplo, o arquivo "Aula 22 - Perceptron" corresponde à aula 21 do Plano; "Aula 24 - MLP" à 22; "Aula 25 - Backpropagation" à 23; "Aula 26 - Agrupamento" às 25 e 26). As notas e as páginas HTML seguem a numeração dos **arquivos de slide**. A coluna "Slide" abaixo usa o nome do arquivo.

> [!note] Correção de escopo
> A AV1 Parte 1 foi na **aula 10 do Plano (02/09)**, então o escopo dela são as **aulas 1 a 9**. As aulas 11 a 13 (práticas) vieram **depois** dessa prova. A frase "Aulas 1–13" que aparecia no handoff e na `MISSION.md` estava larga demais.

Legenda: ✅ slide recebido e coberto · 🟡 provavelmente dentro de outro deck, confirmar · ❌ sem slide · ➖ não é conteúdo (prova, feriado, projeto).

## AV1 Parte 1 (prova em 02/09, aulas 1 a 9)

| Plano | Data | Tema | Slide recebido | Onde está o material |
|---|---|---|---|---|
| 1 | 03/08 | Apresentação, introdução ao AM | ❌ | sem material (provavelmente sem conteúdo cobrável) |
| 2 | 05/08 | Aprendizado supervisionado | ✅ Aula 02 | [[02 Aprendizado Supervisionado]] |
| 3 | 10/08 | Métodos baseados em instâncias (KNN) | ✅ Aula 03 | [[03 KNN]] + 2 HTMLs em `av1/parte1/` |
| 4 | 12/08 | Prática KNN; hold-out, LOO, k-fold | ✅ Aula 04 | [[04 Estratégias para treino e teste]] + 4 HTMLs |
| 5 | 17/08 | Avaliação de classificadores I | ✅ Aula 05 | [[05 Avaliando modelos preditivos]] + 4 HTMLs |
| 6 | 19/08 | Avaliação de classificadores II | 🟡 mesmo deck da Aula 05 (multiclasse, macro, ponderada) | idem; confirmar se existe deck separado |
| 7 | 24/08 | Árvores: interpretação, importância dos atributos | ✅ Aula 07 | [[07 Árvores de Decisão]] + 4 HTMLs |
| 8 | 26/08 | Entropia e ganho de informação | 🟡 no deck da Aula 07 (slides 21 a 34) | idem |
| 9 | 31/08 | Coeficiente de Gini; **Overfitting** | 🟡 Gini no deck da Aula 07 (slides 35 a 41); **overfitting não tem slide próprio** nesse deck | idem; confirmar se há slides de overfitting da Aula 09 |
| 10 | 02/09 | AV1 Parte 1 | ➖ | gabaritos Q1–Q3 (três versões) |

## Depois da AV1 Parte 1, antes da Parte 2

| Plano | Data | Tema | Slide recebido | Observação |
|---|---|---|---|---|
| 11 | 09/09 | Prática: comparando classificadores | ❌ | prática; não cai na Parte 2 pelo escopo que o professor confirmou |
| 12 | 14/09 | MLFlow | ❌ | extra-classe também lista MLFlow |
| 13 | 16/09 | Prática: seleção de hiperparâmetros | ❌ | prática |

## AV1 Parte 2 (prova em 05/10)

Escopo confirmado pelo professor: Ensemble (Aula 14) e a Aula 15 completa.

| Plano | Data | Tema | Slide recebido | Onde está o material |
|---|---|---|---|---|
| 14 | 21/09 | Ensemble: bagging e boosting | ✅ Aula 14 (PDF) | [[14 Ensemble Learning]] + 12 HTMLs em `av1/parte2/` |
| 15 | 23/09 | Modelos de regressão | ✅ Aula 15 (PDF) | [[15 Regressão, Avaliação de Regressores e Otimização de Hiperparâmetros]] |
| 16 | 24/09 | Status Report 1 | ➖ | |
| 17 | 28/09 | Avaliação de regressores: MAE, MSE, RMSE, MAPE, **R²** | 🟡 no deck da Aula 15, **sem R²** | R² não apareceu no slide; não inventar |
| 18 | 30/09 | Prática: comparando regressores | ❌ | existe a atividade `Atividades/cc-am-a-atividade-07-regressores-agvmdsa` |
| 19 | 05/10 | AV1 Parte 2 | ➖ | gabaritos Q1–Q3 |
| 20 | 14/10 | Grid Search, Random Search, **Optuna** | 🟡 Grid e Random no deck da Aula 15; **Optuna ausente** | não inventar |

## AV2 (prova em 02/12, do Perceptron em diante)

| Plano | Data | Tema | Slide recebido | Onde está o material |
|---|---|---|---|---|
| 21 | 19/10 | Perceptron | ✅ arquivo "Aula 22" | [[22 Perceptron]] + HTMLs em `av2/` |
| 22 | 21/10 | MLP: arquitetura e ativações | ✅ arquivo "Aula 24" | [[24 Redes Multi-Layer Perceptron]] |
| 23 | 26/10 | Backpropagation | ✅ arquivo "Aula 25" | [[25 Backpropagation]] |
| 24 | 28/10 | Prática: MNIST, CIFAR-10, CIFAR-100 | ❌ | prática |
| 25 | 04/11 | K-Means: hiperparâmetros | ✅ arquivo "Aula 26" | [[26 Agrupamento]] |
| 26 | 09/11 | K-Means: avaliando agrupamento | ✅ mesmo deck (WCSS, cotovelo, silhueta) | idem |
| 27 | 11/11 | Prática: K-Means | ❌ (o slide 38 da Aula 26 é o exercício Wine, de código) | prática |
| 28 | 16/11 a 30/11 | Acompanhamento de projeto | ➖ | o projeto vale 60% da AV2 e não tem material aqui |
| 29 | 02/12 | AV2 | ➖ | simulados A–D e T, Listas 5 e 6 |

## Resumo: o que vale a pena pedir

Em ordem de utilidade para as provas:

1. **Aula 09 (overfitting)**: tema que o Plano coloca na AV1 Parte 1 e que nenhum deck recebido trata em slide próprio.
2. **Aulas 06, 08 e 09**: se existirem como decks separados, para confirmar que nada caiu fora dos decks 05 e 07.
3. **Aula 01**: introdução; baixa prioridade.
4. **R² (aula 17) e Optuna (aula 20)**: citados no Plano e ausentes do deck da Aula 15.
5. **Aulas 11, 12, 13, 18, 24, 27**: práticas (código); não entram em prova escrita.

Para a AV2 de amanhã (02/12), tudo o que o professor ensinou de Perceptron, MLP, Backpropagation e K-Means já está coberto: **não falta slide de conteúdo para a prova**.

## Quando chegarem novos slides

1. Extrair o texto: `python3 -I ferramentas/av1p1/extract_pptx.py "<arquivo>.pptx" /tmp/slides-txt/aulaNN.txt`; as fórmulas costumam ser imagens (`unzip` e abrir `ppt/media/*`).
2. Criar a nota `NN ....md` e as lições em `aulas-html/<prova>/`.
3. Acrescentar as páginas em `ferramentas/sidebar_dados.json` e rodar `python3 -I ferramentas/gerar_indices.py && python3 -I ferramentas/sync_sidebar.py && python3 -I ferramentas/verificar_links.py`.
