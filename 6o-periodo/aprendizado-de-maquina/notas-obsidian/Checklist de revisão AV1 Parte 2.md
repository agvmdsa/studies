# Checklist de revisão — AV1 Parte 2 (05/10/2026, segunda-feira)

Escopo confirmado pelo professor: **Ensemble Learning (Aula 14) + Regressão/Avaliação de Regressores/Otimização de Hiperparâmetros (Aula 15)**. Ver [[14 Ensemble Learning]] e [[15 Regressão, Avaliação de Regressores e Otimização de Hiperparâmetros]] para o conteúdo completo — este documento é só o recorte de revisão + a previsão de formato, baseada no padrão real de prova deste professor (ver `learning-records/0003-padrao-prova-confirmado-duas-versoes.md`).

> [!warning] Confirmado pelo professor: NÃO cai código na prova
> A prova é escrita, presencial, papel e caneta (sem computador) — então não dava mesmo pra cobrar código, mas o professor confirmou isso explicitamente em aula. Os blocos de código Python/scikit-learn nas notas 14 e 15 (`KNeighborsRegressor`, `GridSearchCV`, etc.) são **só para referência de implementação prática** (os exercícios reais no Colab/Jupyter), não para memorizar sintaxe ou nomes exatos de parâmetro. <mark style="background:#80d8ff">Isso libera tempo de estudo</mark> — foco total em conceito, mecanismo e conta na mão (impureza/MSE, pesos, contagem de combinações, MAE/MSE/RMSE/MAPE), nada de decorar `import` ou assinatura de função.

> [!tip] Conceitual vs. numérico — onde focar o tempo (confirmado em conversa, 2026-10-02)
> **Ensemble Learning é majoritariamente conceitual**: o slide do professor é só bullet points de mecanismo/comparação (bagging vs. RF, OOB, feature importance, weak vs. strong learner) — não tem nenhum exercício numérico no material original. Risco de prova aqui é mais V/F com pegadinha conceitual. **Ressalva:** bootstrap (~63,2%/36,8%) e o peso $\alpha$ do AdaBoost são contas que ainda podem cair — não é zero cálculo, só é proporcionalmente menos.
> **A Aula 15 é objetivamente mais numérica**: fórmulas de MAE/MSE/RMSE/MAPE, código real, e duas perguntas explícitas de conta no próprio slide ("quantos modelos o Grid Search testou?" / "quantos o Random Search testou?"). <mark style="background:#80d8ff">Bate direto com o padrão de Q1 e Q3 da AV1 Parte 1</mark> (as que valem mais pontos: 1,0 e 1,5). <mark style="background:#ff8a80">Se o tempo de prática for curto, priorizar os exercícios numéricos da Aula 15 tem o maior retorno esperado</mark> — mas sem abandonar os pegadinhas conceituais de Ensemble, que são o tipo de pergunta mais provável de Q2 (bloco V/F).

## Material real do professor: Lista de Exercícios 4

O professor disponibilizou `Listas de Exercícios/Lista de Exerícios 4 - Ensemble Learning e Avaliação de Regressores.pdf` — 29 questões dissertativas/numéricas cobrindo exatamente o escopo da AV1 Parte 2. Isso é muito mais forte que a previsão por analogia da seção anterior: não é mais extrapolação, é o material de prática real do professor para este exato conteúdo.

**Estrutura do que a lista cobre** (agrupado por tema, não por número — a lista mistura classificação e regressão de propósito, retomando questões anteriores):
- Q1–Q2: entropia/Gini em árvore de classificação multiclasse (pré-requisito, aulas 1–13 — revisão, não é a aula 14/15 propriamente)
- Q3, Q18, Q25: diagnóstico de overfitting via gap treino/teste (acurácia na Q3, **RMSE na Q18/Q25** — mesmo critério, métrica diferente)
- Q4, Q22, Q23: árvore de regressão via MSE — média por folha, cálculo de variância/MSE de um nó, por que a fronteira é "em degraus" e RMSE nunca chega a zero
- Q6, Q7, Q8, Q10, Q11, Q12, Q13: conceitual puro — Bagging, Random Forest, Boosting, OOB, hiperparâmetros (`n_estimators`, `max_depth`, `max_features`), RF para regressão
- Q9, Q27: feature importance (classificação e regressão) — ⚠️ repete o alerta "importância ≠ causalidade" com um exemplo de salário
- Q15, Q16, Q24: **cálculo direto de MAE/MSE/RMSE/MAPE** a partir de tabelas pequenas — Q16 em particular é quase idêntica ao Exercício B abaixo (dois modelos com MAE igual, RMSE diferente, por causa de UM erro grande)
- Q17, Q26, Q28: limitações do MAPE (zero no denominador, assimetria superestimar/subestimar) e do RMSE (não comparável entre escalas diferentes) — conecta direto com os exemplos reais da transcrição (mercado de ações, BMW X1)
- Q19: **Random Forest Regressor numérico de ponta a ponta** — 5 árvores com previsões individuais, calcular a previsão agregada e comparar erro individual vs. erro da floresta (ilustra na prática a redução de variância do Bagging)
- Q20: **Gradient Boosting com números reais** — única fonte com um exemplo numérico completo de boosting (previsão inicial 80, resíduo, nova árvore, learning rate 0,8, 3 rodadas) — preenche exatamente o gap de "Ensemble é só conceitual" apontado antes
- Q21: OOB para regressão (MSE-OOB em vez de acurácia-OOB)
- Q29: questão de síntese dissertativa juntando tudo (overfitting, métricas, Bagging vs. Boosting, o que reportar pra diretoria)

> [!warning] Isso muda a calibração "conceitual vs. numérico" de antes
> A lista mostra que o professor **tem**, sim, material numérico pronto para Ensemble Learning (Q19 Random Forest, Q20 Gradient Boosting) — não é só pegadinha conceitual como eu tinha calibrado antes de ver este arquivo. Mantenha a prioridade na Aula 15 (ainda tem mais peso numérico agregado), mas não deixe de treinar Q19 e Q20 à mão — são os dois exercícios mais prováveis de virar questão de prova com números, dentro de Ensemble.



- Nota máxima 4,0 pontos, 1h30, só calculadora, prova individual, papel e caneta.
- **3 questões fixas, sempre 1,0 + 1,5 + 1,5 pontos, nessa ordem.** Cenário de negócio e números mudam entre versões A/B, a estrutura não muda.
- Questão 1: tabela numérica comparando 4 variações de uma técnica + 3 sub-perguntas (variabilidade / avaliar um valor específico / recomendar prática padrão considerando custo computacional).
- Questão 2: construir uma estrutura à mão a partir de uma tabela pequena, até não dar mais pra melhorar + bloco V/F de 4 afirmações (contagem de nós, impureza/erro≠0 antes de um split, uma feature decidindo sozinha, contrafactual de profundidade limitada a 1) com 5 alternativas A–E.
- Questão 3: matriz de confusão (ou, no caso de regressão, tabela real-vs-previsto) + cadeia de 4 sub-perguntas contrafactuais, recalculando a cada vez a partir de uma mudança hipotética, sempre comparando duas métricas e pedindo justificativa matemática.

## Previsão por analogia estrutural para a AV1 Parte 2

> [!warning] É previsão, não vazamento de prova
> O que segue é uma extrapolação do padrão estrutural observado, mapeado para o conteúdo de Ensemble Learning/Regressão — não é o conteúdo real da prova de segunda. Útil para treinar o *formato* de resposta esperado, não para "adivinhar a prova".

- **Questão 1 provável:** tabela numérica comparando variações de uma técnica, com as mesmas 3 sub-perguntas. Candidatos mais fortes com base no que as notas já cobrem:
  - Grid Search vs. Random Search — já temos a conta exata feita em [[15 Regressão, Avaliação de Regressores e Otimização de Hiperparâmetros]] (270 vs. 100 treinos): "qual tem mais garantia, qual tem menor custo, o que recomendar para esse dataset".
  - Comparação de acurácia/erro entre variações de ensemble (ex.: árvore única vs. bagging vs. Random Forest com diferentes `n_estimators`).
- **Questão 2 provável:** construir à mão uma pequena **árvore de regressão** usando **MSE** como critério de split (em vez de Gini), a partir de uma tabela pequena, com o mesmo bloco V/F (contagem de nós/folhas, nó com MSE≠0 antes do split, uma feature decidindo o valor sozinha, contrafactual de profundidade limitada a 1). É o análogo mais previsível, porque é literalmente a adaptação do padrão de Gini já visto, só troca o critério — ver [[14 Ensemble Learning]] e [[15 Regressão...]], seção Decision Tree Regressor.
- **Questão 3 provável:** tabela pequena de valores reais vs. previstos (regressão) + cadeia de contrafactuais: (a) calcular MAE/MSE/RMSE/MAPE; (b/c) "suponha que um erro específico fosse corrigido/um exemplo removido — recalcule, qual métrica mudou mais, justifique" (mapeia direto para o callout de RMSE ≥ MAE e sensibilidade a outliers já registrado na nota); pergunta conceitual do tipo "essa relação se manteria para qualquer conjunto de erros, ou depende dos valores desta tabela?".

## Checklist de conceitos

Checklist conceitual pra marcar o que já revisei de cada aula. Cada item é o que preciso saber explicar de cabeça (o que é, como funciona, por que existe, qual pegadinha de prova). Detalhe completo em cada nota linkada.

### [[14 Ensemble Learning]]
- [ ] Por que combinar modelos funciona — sabedoria das multidões / Teorema do Júri de Condorcet
    - [ ] Conta do exemplo (5 classificadores a 60%, voto majoritário → 68,3%)
    - [ ] ⚠️ Só funciona se os erros forem **independentes** — correlacionados não cancela nada
- [ ] Viés e variância de um estimador (vocabulário-base da aula)
    - [ ] Viés = distância da **média** dos resultados treinados até o valor verdadeiro (erro sistemático)
    - [ ] Variância = distância de **cada** resultado até a média do grupo, ao quadrado (instabilidade)
    - [ ] ⚠️ Variância não é "distância de um resultado pro outro" — é sempre em relação à média do grupo, nunca ao valor verdadeiro
    - [ ] Árvore profunda = viés baixo, variância alta; árvore rasa = viés alto, variância baixa
    - [ ] É o mesmo "viés/variância de estimador" da estatística clássica, não um conceito exclusivo de ML
- [ ] Bagging (Bootstrap Aggregating)
    - [ ] Amostragem bootstrap: tamanho $n$ (igual ao original), com reposição, a partir do dataset **inteiro**
    - [ ] ⚠️ Não é "dividir em subconjuntos" (partição) — as amostras têm o mesmo tamanho $n$ e se sobrepõem
    - [ ] ⚠️ A reposição existe pra criar **diversidade** entre amostras, não "pra completar até $n$" (sem reposição também completaria $n$, só que sempre igual ao original)
    - [ ] Exemplo duplicado numa amostra = matematicamente equivalente a peso 2 nas estatísticas daquela árvore
    - [ ] ≈63,2% in-bag / ≈36,8% out-of-bag — limite de $(1-1/n)^n$ quando $n\to\infty$
    - [ ] Reduz **variância**, não necessariamente o viés
- [ ] Random Forest = Bagging + seleção aleatória de features por split
    - [ ] ⚠️ Seleção de features só existe no Random Forest, não no Bagging genérico (citação quase literal do slide)
    - [ ] ⚠️ As duas aleatoriedades têm frequências diferentes: bootstrap dos exemplos é sorteado **uma vez por árvore**; subconjunto de features é sorteado **de novo em cada split**
    - [ ] Critério de escolha do split continua sendo Gini (classificação) ou MSE (regressão) — o que muda é só quais features estão disponíveis
    - [ ] ⚠️ Não existe um "≈36,8% fixo" para features — a chance de uma feature ficar fora de **todos** os splits de uma árvore é $(1-m/p)^k$, que **encolhe** conforme a árvore cresce (diferente do bootstrap, que é fixo)
    - [ ] Random Forest tolera árvores mais profundas — 3 mecanismos (bootstrap, features, agregação), nenhum isolado resolve o overfitting, é o efeito agregado
- [ ] Out-of-Bag (OOB)
    - [ ] Validação "de graça" — exemplos não vistos no treino daquela árvore específica
    - [ ] ⚠️ O conjunto OOB é **diferente para cada árvore** — não são "os mesmos 33%" repetidos
    - [ ] Vantagem: sem o custo de re-treinar $k$ vezes como k-fold exige
- [ ] Feature importance
    - [ ] Soma (normalizada) da redução de impureza/MSE atribuída a cada feature, somando todas as árvores e splits
    - [ ] ⚠️ Importância ≠ causalidade (citação literal do slide, repetida em V/F de prova)
- [ ] Boosting
    - [ ] Sequencial — cada modelo novo corrige especificamente o erro do comitê anterior
    - [ ] ⚠️ Paralelo (Bagging) só cancela ruído **independente**; sequencial (Boosting) consegue corrigir viés **compartilhado** por todos os modelos
    - [ ] 3 consequências do sequencial vs. paralelo: (1) custo computacional — Boosting é uma fila, não paraleliza entre modelos; (2) risco de overfitting cresce com mais rodadas de Boosting (não com mais árvores de Bagging); (3) Boosting exige *weak learners*, Bagging não
    - [ ] Weak learner: acurácia pouco > 50% — ⚠️ a definição só vale para classificação **binária**
    - [ ] Strong learner: resultado final que o comitê, como um todo, deve alcançar
    - [ ] AdaBoost: reponderação de exemplos errados + voto ponderado por $\alpha=\frac12\ln\frac{1-\varepsilon}{\varepsilon}$
    - [ ] Gradient Boosting: ajusta ao erro residual; XGBoost é implementação otimizada do mesmo princípio, não uma família conceitualmente nova
- [ ] Voting Classifier
    - [ ] Hard voting (voto majoritário) vs. soft voting (média das probabilidades estimadas)
    - [ ] ⚠️ Hard e soft voting podem divergir na decisão final para o mesmo exemplo, com os mesmos modelos

### [[15 Regressão, Avaliação de Regressores e Otimização de Hiperparâmetros]]
- [ ] KNN / Árvore / Random Forest Regressor
    - [ ] Mesma estrutura dos algoritmos de classificação — só muda a agregação final (média, não voto)
    - [ ] ⚠️ KNN Regressor **não caiu** na AV1 Parte 1; o professor sinalizou que deve cair nesta
- [ ] Árvore de regressão
    - [ ] Folha retorna a **média** dos exemplos que caíram ali; critério de split = minimizar **MSE** (não Gini/entropia)
    - [ ] ⚠️ Folha com 1 exemplo tem MSE=0 — não é um bom resultado, é overfitting no estado mais extremo
- [ ] Random Forest Regressor
    - [ ] "Média das médias" — cada árvore já retorna a média da sua folha; a floresta tira a média dessas médias
- [ ] Mean Absolute Error (MAE)
    - [ ] ⚠️ **Este professor** caracteriza o MAE como sensível a outliers também (não "robusto" como muita fonte genérica ensina) — diferença de grau em relação ao MSE, não de categoria
    - [ ] Direção do erro (super vs. subestimar) importa pro negócio, mas o MAE agregado não distingue isso por si só
- [ ] Mean Squared Error (MSE)
    - [ ] Penalização quadrática — amplifica erros grandes desproporcionalmente; perde a escala original (unidade ao quadrado)
- [ ] Root Mean Squared Error (RMSE)
    - [ ] Volta à escala original (raiz do MSE)
    - [ ] ⚠️ RMSE ≥ MAE **sempre**, para o mesmo conjunto de previsões — o gap entre os dois sinaliza presença de outliers
- [ ] Mean Absolute Percentage Error (MAPE)
    - [ ] Erro relativo — melhor pra comparar escalas diferentes entre datasets/modelos
    - [ ] ⚠️ Quebra (divisão por zero ou valor artificialmente enorme) quando o valor real está em zero ou muito perto
    - [ ] ⚠️ Nome correto no scikit-learn é `mean_absolute_percentage_error` — o slide do professor tem um erro de digitação (`..._percentual_...`)
- [ ] Grid Search
    - [ ] Busca exaustiva — testa todas as combinações; saber contar o total de treinos (combinações × `cv`)
- [ ] Random Search
    - [ ] Amostragem aleatória — funciona quase tão bem quanto Grid Search com muito menos tentativas, porque nem todo hiperparâmetro importa igualmente
- [ ] ⚠️ **Confirmado pelo professor: a prova não cobra código** — blocos de sklearn são só referência de implementação prática


## Exercícios de autoavaliação no formato da prova

### Exercício A (análogo à Questão 2 — árvore de regressão via MSE)

Dataset de tempo de entrega (minutos) por Distância e Trânsito:

| # | Distância | Trânsito | Tempo (min) |
|---|---|---|---|
| 1 | Curta | Leve | 10 |
| 2 | Curta | Leve | 12 |
| 3 | Curta | Intenso | 18 |
| 4 | Longa | Leve | 20 |
| 5 | Longa | Intenso | 30 |
| 6 | Longa | Intenso | 34 |

Construa a árvore de regressão completa (critério: minimizar o MSE a cada split), até não ser possível reduzir mais o erro.

> [!example]- Solução (clique para expandir — ou cubra antes de tentar)
> **MSE da raiz:** média $=\frac{10+12+18+20+30+34}{6}=20{,}67$; $\text{MSE}=\frac{(-10{,}67)^2+(-8{,}67)^2+(-2{,}67)^2+(-0{,}67)^2+(9{,}33)^2+(13{,}33)^2}{6}\approx 76{,}89$.
>
> **Testando split por Distância:** Curta$=\{10,12,18\}$, média$=13{,}33$, MSE$\approx11{,}56$; Longa$=\{20,30,34\}$, média$=28$, MSE$\approx34{,}67$. MSE ponderado $=\frac{3}{6}(11{,}56)+\frac{3}{6}(34{,}67)=23{,}11$.
>
> **Testando split por Trânsito:** Leve$=\{10,12,20\}$, média$=14$, MSE$\approx18{,}67$; Intenso$=\{18,30,34\}$, média$=27{,}33$, MSE$\approx46{,}22$. MSE ponderado $=\frac{3}{6}(18{,}67)+\frac{3}{6}(46{,}22)=32{,}44$.
>
> Distância reduz mais o MSE (23,11 < 32,44) → **primeiro split: Distância**.
>
> Dentro de **Curta** (MSE=11,56≠0): split por Trânsito → Leve$=\{10,12\}$ (média 11, MSE=1) e Intenso$=\{18\}$ (1 exemplo, MSE=0).
> Dentro de **Longa** (MSE=34,67≠0): split por Trânsito → Leve$=\{20\}$ (1 exemplo, MSE=0) e Intenso$=\{30,34\}$ (média 32, MSE=4).
>
> **Árvore final** (desenhar assim na prova é válido e facilita contar nós/folhas):
> ```text
> Distância?                        [nó 1 — raiz, interno]
> ├── Curta
> │   └── Trânsito?                 [nó 2 — interno]
> │       ├── Leve    → ȳ = 11  (2 exemplos)   [nó 3 — folha]
> │       └── Intenso → ȳ = 18  (1 exemplo)    [nó 4 — folha]
> └── Longa
>     └── Trânsito?                 [nó 5 — interno]
>         ├── Leve    → ȳ = 20  (1 exemplo)    [nó 6 — folha]
>         └── Intenso → ȳ = 32  (2 exemplos)   [nó 7 — folha]
> ```
> Contando direto do desenho: 3 nós internos (raiz + 2 "Trânsito?" — a raiz conta como nó) + 4 folhas = **7 nós, 4 folhas**.
>
> **Total: 7 nós, 4 folhas, 3 nós internos** (raiz + Curta + Longa). Duas folhas (Intenso|Curta e Leve|Longa) têm MSE=0 por terem só 1 exemplo cada — mesmo "problema" discutido na nota: overfitting local nessas folhas específicas.

### Exercício B (análogo à Questão 3 — cadeia de contrafactuais com MAE/MSE/RMSE)

| # | Real ($y$) | Previsto ($\hat y$) |
|---|---|---|
| 1 | 50 | 48 |
| 2 | 55 | 54 |
| 3 | 60 | 63 |
| 4 | 65 | 68 |
| 5 | 100 | 70 |

(a) Calcule MAE, MSE e RMSE.
(b) Suponha que a previsão do exemplo 5 fosse corrigida para 95 (em vez de 70). Recalcule MAE e MSE. Qual métrica caiu proporcionalmente mais? Justifique.

> [!example]- Solução
> (a) Erros absolutos: 2, 1, 3, 3, 30. $\text{MAE}=\frac{2+1+3+3+30}{5}=7{,}8$. Erros ao quadrado: 4, 1, 9, 9, 900. $\text{MSE}=\frac{4+1+9+9+900}{5}=184{,}6$. $\text{RMSE}=\sqrt{184{,}6}\approx13{,}59$.
>
> (b) Novo erro do exemplo 5: $|100-95|=5$, ao quadrado $=25$. Novo $\text{MAE}=\frac{2+1+3+3+5}{5}=2{,}8$ (caiu de 7,8 para 2,8 — razão $\approx2{,}79\times$). Novo $\text{MSE}=\frac{4+1+9+9+25}{5}=9{,}6$ (caiu de 184,6 para 9,6 — razão $\approx19{,}2\times$).
>
> **O MSE caiu proporcionalmente muito mais que o MAE** — exatamente a assinatura da penalização quadrática: corrigir o maior erro da tabela (que estava elevado ao quadrado) tem efeito desproporcional no MSE comparado ao efeito no MAE, onde o mesmo erro pesava de forma linear.

Se quiser, posso gerar mais variações desses dois exercícios (números diferentes, ou a versão de classificação equivalente para Ensemble Learning) para treinar até segunda.
