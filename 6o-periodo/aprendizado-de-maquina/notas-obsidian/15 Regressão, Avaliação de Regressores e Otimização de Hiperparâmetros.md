**Anterior:** [[14 Ensemble Learning]]

# Regressão, Avaliação de Regressores e Otimização de Hiperparâmetros

Esta aula pega três algoritmos que você já conhece de classificação — KNN, Árvore de Decisão e Random Forest — e mostra que eles servem, quase sem alteração, para prever um **valor numérico contínuo** em vez de uma categoria. Depois, resolve um problema novo que essa mudança cria: as métricas de avaliação que você já domina (acurácia, matriz de confusão, precisão/recall/F1) simplesmente não fazem sentido aqui, e é preciso um conjunto de métricas diferente. Por fim, a aula muda de assunto de novo, para uma pergunta que vale para *qualquer* modelo, de classificação ou regressão: como escolher os hiperparâmetros de forma sistemática, em vez de "no olho".

> [!note] Sobre o slide desta aula
> O arquivo oficial se chama *"Regressão, Avaliação de Regressores e Otimização de Hiperparâmetros"* — um único slide que, na prática, consolida três itens que o Plano de Ensino escrito listava separadamente como Aulas 15, 17 e 20. Ou seja: o ritmo real da disciplina está mais rápido do que o cronograma escrito sugeria. Isso também bate com o que o professor confirmou verbalmente sobre a AV1 Parte 2: o escopo é Ensemble Learning (Aula 14) + exatamente o conteúdo desta aula — nada de Aulas 11–13.

> [!warning] Os blocos de código abaixo não caem na prova
> O professor confirmou que a AV1 Parte 2 **não cobra código** — é prova escrita, presencial, papel e caneta, sem computador. Os blocos Python/scikit-learn que aparecem ao longo desta nota (`KNeighborsRegressor`, `GridSearchCV`, etc.) são só para referência de implementação prática (os exercícios reais no Colab/Jupyter) — não precisa memorizar sintaxe, nome exato de parâmetro ou `import`. Foco de prova é conceito, mecanismo e conta na mão.

## Da classificação para a regressão: o que muda e o que não muda

O ponto de partida do slide é simples e vale fixar antes de qualquer algoritmo: em aprendizado supervisionado, classificação e regressão resolvem o mesmo tipo de problema — prever uma saída a partir de dados de entrada — e a única diferença estrutural é o **tipo da variável alvo**. Classificação prevê categorias; regressão prevê valores numéricos contínuos. Isso não é só uma observação filosófica: é o motivo pelo qual KNN, Árvore de Decisão e Random Forest — os três algoritmos que você já estudou — reaparecem aqui quase intactos, com uma única peça trocada em cada um: o jeito de agregar a resposta final.

## KNN Regressor

O algoritmo é literalmente o mesmo processo do KNN de classificação: calcular a distância do novo exemplo para todos os exemplos de treino, localizar os $k$ vizinhos mais próximos, e usar esses vizinhos para fazer a predição. A única mudança está no último passo: em vez de contar votos e devolver a classe majoritária, o KNN Regressor calcula a **média** dos valores-alvo dos $k$ vizinhos e devolve esse número.

**Exemplo concreto (o mesmo tipo usado em aula):** imagine prever o preço de um imóvel a partir da área. Um novo imóvel tem seus 3 vizinhos mais próximos (por área) identificados no conjunto de treino, com preços R\$ 48.000, R\$ 50.000 e R\$ 58.000. A predição do KNN Regressor para esse imóvel é a média: $\frac{48.000+50.000+58.000}{3} = 52.000$. Não há votação nenhuma — só aritmética.

```python
from sklearn.neighbors import KNeighborsRegressor
knn_reg = KNeighborsRegressor(n_neighbors=5)
knn_reg.fit(X_train_scaled, y_train)
y_pred = knn_reg.predict(X_test_scaled)
```

> [!warning] Prioridade de estudo: KNN Regressor tem boa chance de cair nesta prova
> KNN <mark style="background:#ff8a80">não caiu na AV1 Parte 1</mark> (que cobrou KNN classificador, árvore de decisão e métricas de classificação, mas não a versão de regressão). Segundo o próprio professor comentou em aula, <mark style="background:#ff8a80">KNN Regressor deve cair na AV1 Parte 2</mark> — exatamente por não ter caído ainda. Não é um tópico de prioridade baixa: é candidato específico a aparecer nesta prova, ainda mais por ser rápido de formular como questão (é literalmente o KNN de classificação com a votação trocada por uma média — dá para pedir, por exemplo, um cálculo manual de KNN Regressor com $k$ pequeno, no mesmo estilo da questão de árvore/Gini que caiu na AV1 Parte 1).

## Decision Tree Regressor

A lógica de construção da árvore permanece a mesma — divisões sucessivas do espaço de atributos em regiões cada vez mais homogêneas — mas duas coisas mudam: o que cada folha retorna, e o critério usado para decidir cada divisão.

**O que a folha retorna:** em classificação, uma folha retorna a classe majoritária dos exemplos que caíram nela. Em regressão, a folha retorna a **média dos valores-alvo** desses exemplos. Exemplo do professor: um dataset de veículos, com preço como alvo. Se uma folha específica reúne 10 veículos ao final das divisões, a resposta daquela folha é a média do preço desses 10 veículos — não o preço de um veículo específico, a média de todos que caíram ali.

**O critério de divisão:** em árvores de classificação, cada split é escolhido minimizando impureza de Gini (ou entropia). Em árvores de regressão, <mark style="background:#b9f6ca">cada split é escolhido minimizando o erro quadrático médio (MSE) dentro dos nós resultantes</mark> — quanto menor o MSE de um nó depois da divisão, melhor aquela divisão é considerada. O resto do processo (regras de parada, poda, profundidade máxima) funciona exatamente do mesmo jeito que você já viu para classificação; só o que está sendo minimizado a cada split é que muda, de impureza de classe para erro numérico.

**Exemplo numérico do MSE de uma folha:** suponha uma folha com 3 exemplos de preço R\$ 40.000, R\$ 42.000 e R\$ 44.000. A média (a resposta da folha) é R\$ 42.000. O MSE dessa folha é $\frac{(40-42)^2+(42-42)^2+(44-42)^2}{3} = \frac{4+0+4}{3} \approx 2{,}67$ (em milhares de reais ao quadrado). Compare com uma folha que tem um único exemplo, digamos R\$ 42.000: a média é o próprio valor, R\$ 42.000, e o MSE é $\frac{(42-42)^2}{1}=0$.

> [!warning] Pegadinha de prova: folha com um único exemplo
> Uma folha com um único exemplo tem MSE exatamente igual a **zero** — parece o resultado perfeito, mas é exatamente o oposto: <mark style="background:#ff8a80">é a árvore memorizando aquele exemplo específico, ou seja, overfitting no seu estado mais extremo</mark>, a mesma lógica de overfitting já discutida para árvores de classificação, só que aqui o sintoma numérico é "erro zero" em vez de "impureza zero". O ideal não é MSE igual a zero — é MSE **diferente de zero, mas o menor possível**, o que implica ter mais de um exemplo por folha o suficiente para generalizar, sem deixar a árvore crescer tanto que cada folha vire uma memorização de um caso isolado.

```python
from sklearn.tree import DecisionTreeRegressor
dt_reg = DecisionTreeRegressor(max_depth=5, random_state=42)
dt_reg.fit(X_train, y_train)
y_pred = dt_reg.predict(X_test)
```

## Random Forest Regressor

Nenhuma novidade estrutural aqui — é exatamente o Random Forest da [[14 Ensemble Learning|Aula 14]], com <mark style="background:#80d8ff">a mesma dupla fonte de aleatoriedade (bootstrap dos exemplos de treino + seleção aleatória de features por split), aplicado a árvores de regressão em vez de árvores de classificação</mark>. A única mudança está, de novo, na agregação final: em vez de votação majoritária entre as árvores, o Random Forest Regressor calcula a **média das saídas** de todas as árvores da floresta.

Vale destacar essa cadeia com todas as suas etapas, porque é fácil perder o fio entre tantas médias: cada árvore individual já retorna, na sua própria folha, a média dos exemplos que caíram ali (seção anterior). A floresta inteira, por sua vez, retorna a **média dessas médias** — a média das respostas de cada árvore. Não é uma segunda camada conceitualmente nova, é literalmente aplicar "tirar a média" duas vezes, em dois níveis diferentes da hierarquia (dentro da árvore, depois entre as árvores).

```python
from sklearn.ensemble import RandomForestRegressor
rf = RandomForestRegressor(n_estimators=100, random_state=42)
rf.fit(X_train, y_train)
y_pred = rf.predict(X_test)
```

## Por que as métricas de classificação não servem para regressão

As métricas discutidas para classificação (acurácia, matriz de confusão, precisão, recall, F1-score) contam **acertos e erros discretos**: a classe prevista bateu ou não bateu com a classe real. Em regressão isso não tem como funcionar, porque a previsão quase nunca vai bater exatamente com o valor real — a pergunta relevante não é "acertou ou errou", é **"o quão próximo o modelo chegou do valor real"**.

> [!tip] Callback para a Aula 14
> O professor usou em aula uma analogia clássica de estatística: o experimento de colocar uma certa quantidade de moedas dentro de um pote e pedir para um grupo de pessoas estimar quantas moedas há ali. Ninguém vai acertar o número exato — a qualidade da estimativa de cada pessoa (e a qualidade da média das estimativas do grupo) é medida pela **proximidade** do valor real, não por acerto exato. <mark style="background:#80d8ff">É essencialmente o mesmo raciocínio da "sabedoria das multidões" que abriu a Aula 14 (Vox populi, vox Dei)</mark> — só que lá a pergunta era "a maioria acerta a classe certa?" e aqui a pergunta é "a média chega perto do valor certo?". A avaliação de regressão formaliza exatamente essa segunda pergunta.

## Mean Absolute Error (MAE)

$$\text{MAE} = \frac{1}{n}\sum_{i=1}^{n} |y_i - \hat{y}_i|$$

MAE é a média do valor absoluto do erro de cada exemplo — a distância entre o valor previsto ($\hat y_i$) e o valor real ($y_i$), sem se importar se a previsão foi para cima ou para baixo. Quanto maior o MAE, maior o erro do modelo, numa relação direta e simples.

> [!warning] Pegadinha de prova: MAE também é sensível a outliers, segundo este professor
> Muita fonte de ML por aí ensina "MAE é robusto a outliers, MSE não" (por causa da penalização linear vs. quadrática — ver seção de MSE abaixo). <mark style="background:#ff8a80">O slide e a fala deste professor caracterizam explicitamente o MAE como "sensível a outliers" também</mark>, porque ele "busca minimizar o erro de todos os pontos" igualmente — um outlier com erro grande ainda pesa na média, só que proporcionalmente ao seu valor absoluto (não ao quadrado dele, como no MSE). Ou seja: a diferença entre MAE e MSE não é "robusto vs. sensível", é **"sensível, porém linear" vs. "sensível, e além disso amplificado"** — uma questão de grau, não de categoria. Para a prova deste professor, siga essa caracterização, não a simplificação genérica de outras fontes.

### O sinal do erro importa? Depende do domínio, não da métrica

Usar valor absoluto no MAE significa que, para essa métrica especificamente, não importa se o modelo superestimou ou subestimou — só a magnitude do erro conta. Mas isso não quer dizer que a direção do erro seja irrelevante *na prática*: em muitos problemas reais, errar para cima e errar para baixo têm custos completamente diferentes, e é uma decisão de negócio, não uma decisão técnica de métrica, saber qual direção é mais tolerável. Três exemplos discutidos em aula, cobrindo posições diferentes nesse espectro:

- **Avaliação de preço de imóvel:** depende de quem está perguntando — corretor e cliente comprador têm interesses opostos em relação à direção do erro (a turma nem chegou a um consenso único aqui — é genuinamente "mão dupla", sem resposta certa universal).
- **Dimensionamento de infraestrutura para atendimento de público** (ex.: estimar quantas pessoas vão aparecer em um evento, para planejar capacidade de atendimento): aqui **superestimar é preferível a subestimar** — uma estimativa alta demais só significa capacidade ociosa; uma estimativa baixa demais significa gente sem atendimento, o que é bem mais grave.
- **Estimativa de tempo até falha de uma instância redundante** (ex.: quando trocar/substituir um componente antes que ele falhe): **subestimar** esse tempo leva a substituir a instância mais cedo do que o necessário, deixando o cliente sem serviço disponível durante a troca; **superestimar** ajuda a manter o serviço disponível dentro do prazo acordado (SLA) sem interrupção prematura — aqui a preferência inverte em relação ao exemplo anterior.

> [!tip] Moral da história
> Não existe uma regra universal de "sempre é melhor superestimar" ou "sempre é melhor subestimar" — cada domínio tem sua própria assimetria de custo entre os dois tipos de erro, e MAE por si só não captura essa assimetria (ele trata os dois sentidos igualmente). Se a direção do erro importa para o seu problema, é preciso uma análise separada (ex.: olhar erros positivos e negativos separadamente), não apenas o MAE agregado.

### A vantagem prática do MAE: está na escala dos dados

Diferente das métricas ao quadrado (próxima seção), o MAE fica na mesma unidade da variável alvo, o que o torna diretamente interpretável. Exemplo do professor: avaliando um modelo de preço de carros usados (o caso ilustrativo era um Fiat Strada 99 diesel bem conservado), se o modelo estima R\$ 50.000 e o valor real de venda é R\$ 53.000, o erro daquele exemplo — e o MAE agregado do modelo — é comunicável diretamente em reais, sem precisar de nenhuma tradução ou explicação extra para quem não é técnico.

```python
from sklearn.metrics import mean_absolute_error
mae = mean_absolute_error(y_test, y_pred)
```

## Mean Squared Error (MSE)

$$\text{MSE} = \frac{1}{n}\sum_{i=1}^{n} (y_i - \hat{y}_i)^2$$

Elevar o erro ao quadrado penaliza erros grandes de forma desproporcional em relação a erros pequenos — o slide resume isso como "sensível a outliers e maximiza erros maiores", numa caracterização mais forte que a do MAE.

**Exemplo numérico da amplificação:** compare um erro de 2 com um erro de 10 (mesma unidade). No MAE, a razão entre os dois é simplesmente $10/2=5$. Elevando ao quadrado, o primeiro erro contribui com $2^2=4$ e o segundo com $10^2=100$ — <mark style="background:#ffd54f">a razão salta para 100/4 = 25</mark>. Um erro 5 vezes maior passa a pesar 25 vezes mais na métrica — é essa amplificação quadrática que torna o MSE muito mais sensível à presença de alguns poucos erros grandes do que o MAE.

**Desvantagem: perde a escala original.** Se a variável alvo está em reais, o MSE está em reais *ao quadrado* — uma unidade sem significado físico direto. Exemplo do professor: um modelo que estima o preço de um BMW X1 avaliado em torno de R\$ 120.000, com um erro absoluto de R\$ 10.000, gera uma contribuição de <mark style="background:#ffd54f">(10.000)² = 100.000.000 (100 milhões)</mark> para o MSE. Comunicar "o erro do modelo é de 100 milhões" para alguém que só entende a escala em reais (não em reais-ao-quadrado) causa um alarme completamente desproporcional ao erro real — o professor descreve isso como o tipo de número que "dá um ataque cardíaco" em quem recebe o relatório sem contexto.

```python
from sklearn.metrics import mean_squared_error
mse = mean_squared_error(y_test, y_pred)
```

## Root Mean Squared Error (RMSE)

$$\text{RMSE} = \sqrt{\text{MSE}}$$

RMSE resolve o problema de escala do MSE simplesmente tirando a raiz quadrada — o resultado volta a estar na mesma unidade da variável alvo, recuperando a interpretabilidade que o MSE tinha perdido.

> [!warning] Pegadinha de prova: RMSE não é "MAE com outro nome"
> Mesmo depois de voltar à escala original, RMSE **não é matematicamente igual ao MAE**, nem uma versão simplesmente equivalente dele. A penalização quadrática que amplificou os erros grandes já aconteceu *dentro* do MSE, antes da raiz — tirar a raiz só recalibra a unidade de volta ao original, não desfaz a amplificação que já ocorreu. Por isso vale como fato geral: <mark style="background:#ff8a80">RMSE é sempre maior ou igual ao MAE, para o mesmo conjunto de previsões</mark>, e quanto maior a diferença entre os dois, mais heterogêneo é o tamanho dos erros do modelo (alguns exemplos com erro bem maior que a média, arrastando o RMSE para cima em relação ao MAE). Se RMSE ≈ MAE, os erros do modelo são todos parecidos em tamanho; se RMSE >> MAE, há uns poucos erros bem maiores que os demais escondidos ali.

```python
from sklearn.metrics import mean_squared_error
import numpy as np
mse = mean_squared_error(y_test, y_pred)
rmse = np.sqrt(mse)
```

## Mean Absolute Percentage Error (MAPE)

$$\text{MAPE} = \frac{1}{n}\sum_{i=1}^{n} \left|\frac{y_i - \hat{y}_i}{y_i}\right| \times 100\%$$

MAPE expressa o erro em termos **percentuais** em relação ao valor real, o que facilita comparar erros entre datasets ou modelos com escalas completamente diferentes — algo que MAE, MSE e RMSE não conseguem fazer bem, porque ficam presos à escala (ou à escala ao quadrado) da variável alvo original.

**Exemplo do professor (mercado de ações):** ações de alto volume de negociação (o exemplo citado foi um caso real de ação historicamente negociada em grande volume, tipo Oi/Telemar) podem ter um volume diário de referência de centenas de milhões de reais. Um erro absoluto de previsão de "4 milhões de reais" parece enorme isoladamente — é um número grande em qualquer contexto cotidiano. Mas se o volume de referência é de ~100 milhões, esse erro representa uma fração pequena (poucos pontos percentuais) do total — o MAPE captura exatamente essa relatividade, enquanto MAE/MSE/RMSE reportariam "4 milhões" sem qualquer contexto de se isso é grave ou irrelevante para aquela escala específica.

> [!tip] Conclusão do professor: use as quatro métricas juntas
> Nenhuma métrica isolada conta a história completa. MAE/MSE/RMSE alertam sobre a magnitude do erro na escala original (e o MSE/RMSE em particular sinalizam se existem alguns erros bem piores que a média). MAPE contextualiza a gravidade *relativa* desse erro. Um "susto" inicial com MSE ou RMSE alto pode se dissolver quando o MAPE mostra que, proporcionalmente, o erro está dentro do aceitável para aquela escala — e vice-versa: um MAPE baixo pode escondar que, em valores absolutos, o erro é grande demais para o seu orçamento. A prática recomendada é sempre reportar as quatro juntas, não escolher uma só.

> [!note] Cuidado (não mencionado no slide, mas importante): MAPE quebra perto de zero
> O MAPE divide pelo valor real ($y_i$) de cada exemplo. <mark style="background:#ff8a80">Se algum exemplo do seu conjunto de teste tiver valor real igual ou muito próximo de zero, essa divisão explode (ou literalmente gera divisão por zero)</mark> — MAPE fica indefinido ou artificialmente enorme nesses casos. Isso não apareceu na aula, mas é uma limitação prática conhecida do MAPE que vale ter em mente sempre que o valor-alvo puder ser zero ou próximo disso (típico em séries com muitos zeros, como contagens esparsas).

> [!warning] Cuidado com o nome exato da função no scikit-learn
> O código mostrado no slide oficial da aula importa `mean_absolute_percentual_error` — esse nome, com "percentual" em vez de "percentage", <mark style="background:#ff8a80">não existe no scikit-learn (a função real chama-se mean_absolute_percentage_error, em inglês)</mark>. Parece um erro de digitação do próprio material do professor. Se for copiar o código do slide direto para testar, ajuste esse nome, ou vai dar `ImportError`.

```python
from sklearn.metrics import mean_absolute_percentage_error
mape = mean_absolute_percentage_error(y_test, y_pred)
```

## Otimização de hiperparâmetros: Grid Search vs. Random Search

A segunda metade da aula muda de assunto, mas a pergunta é igualmente relevante para tudo que já foi estudado (KNN, árvores, Random Forest, classificação ou regressão): depois de saber *quais* algoritmos existem e *como* avaliá-los, como escolher os **hiperparâmetros** de cada um — o $k$ do KNN, a profundidade máxima de uma árvore, a taxa de aprendizado de outro algoritmo — de forma sistemática, em vez de testar valores "no olho"?

Testar no olho é ineficiente e arriscado: uma escolha ruim de hiperparâmetro pode produzir um modelo fraco, ou empurrar o modelo para overfitting (hiperparâmetros que dão liberdade demais) ou underfitting (hiperparâmetros que restringem demais). A solução mais direta é automatizar essa busca.

### Grid Search: busca exaustiva

O Grid Search testa **todas** as combinações possíveis de um conjunto de valores especificados para cada hiperparâmetro, treinando e avaliando um modelo (via validação cruzada) para cada combinação.

```python
param_grid = {
    'n_estimators': [50, 100, 200],
    'max_depth': [5, 10, None],
    'min_samples_split': [2, 5, 10],
    'max_features': ['sqrt', 'log2']
}
grid_rf = GridSearchCV(rf, param_grid, cv=5, n_jobs=-1, scoring='accuracy')
grid_rf.fit(X_train, y_train)
```

**Quantos modelos o Grid Search testou, de fato?** É a própria pergunta que o slide faz, e vale responder com a conta exata: o `param_grid` tem 3 valores de `n_estimators`, 3 de `max_depth`, 3 de `min_samples_split` e 2 de `max_features`. O total de combinações é <mark style="background:#ffd54f">3 × 3 × 3 × 2 = 54</mark>. Como cada combinação é avaliada com `cv=5` (5 dobras de validação cruzada), o número real de **treinos de modelo** executados é <mark style="background:#ffd54f">54 × 5 = 270</mark>. Um número alto para uma grade que, à primeira vista, parece modesta — e é exatamente esse crescimento combinatório que motiva a próxima técnica.

**Vantagens:** garante encontrar a melhor combinação **dentro da grade especificada** (não existe combinação melhor que o Grid Search deixe passar, contanto que ela esteja na grade); fácil de entender e interpretar.

**Desvantagens:** custo computacional alto, especialmente com muitos hiperparâmetros ou muitos valores por hiperparâmetro (a combinatória explode rápido — no exemplo acima, adicionar mais um valor a qualquer um dos 4 hiperparâmetros já aumenta o total proporcionalmente); pode gastar tempo testando combinações irrelevantes que não fazem sentido prático (o próprio slide dá o exemplo de `max_depth=10` combinado com `n_estimators=10`, uma combinação possivelmente subótima que o Grid Search testa do mesmo jeito, sem nenhum conhecimento prévio para descartá-la).

### Random Search: amostragem aleatória

Em vez de testar toda a grade, o Random Search sorteia um número fixo de combinações aleatórias (a partir de valores fixos ou de distribuições de probabilidade) e avalia só essas.

```python
param_dist = {
    'n_estimators': randint(50, 300),
    'max_depth': randint(3, 20),
    'min_samples_split': randint(2, 10),
    'min_samples_leaf': randint(1, 5),
    'max_features': ['sqrt', 'log2']
}
rand_rf = RandomizedSearchCV(rf, param_distributions=param_dist,
                              n_iter=20, cv=5, n_jobs=-1,
                              scoring='accuracy', random_state=42)
rand_rf.fit(X_train, y_train)
```

**Quantos modelos o Random Search testou?** Com `n_iter=20` e `cv=5`, o total de treinos é <mark style="background:#ffd54f">20 × 5 = 100</mark> — bem menos que os 270 do Grid Search do exemplo anterior, mesmo cobrindo um espaço de busca proporcionalmente maior (note que os intervalos de `randint` no Random Search são mais amplos do que as listas discretas do Grid Search).

> [!tip] Por que o Random Search, testando menos combinações, chega perto do ótimo?
> É a própria pergunta que o slide faz, sem responder explicitamente — vale a explicação padrão da literatura de otimização de hiperparâmetros: <mark style="background:#b9f6ca">na maioria dos problemas reais, nem todos os hiperparâmetros importam igualmente para o desempenho final</mark> — geralmente só um ou dois têm impacto grande, e o resto tem impacto marginal. O Grid Search "desperdiça" muitas combinações variando sistematicamente hiperparâmetros pouco importantes em conjunto com poucos valores dos hiperparâmetros importantes. O Random Search, por sortear cada hiperparâmetro de forma independente, tende a cobrir uma faixa mais ampla de valores dos hiperparâmetros que realmente importam, mesmo com um número total de tentativas bem menor — por isso, na prática, costuma alcançar um resultado quase tão bom quanto o Grid Search exaustivo, com uma fração do custo computacional.

**Trade-off, na analogia do próprio professor:** Grid Search é como experimentar todos os pratos do cardápio de um restaurante; Random Search é como pedir 20 pratos aleatórios e, ainda assim, descobrir quais são os melhores. A diferença prática é tempo e dinheiro (custo computacional) economizados, geralmente sem perda relevante de qualidade do resultado final.

**Quando usar cada um:** Grid Search faz sentido quando o espaço de hiperparâmetros é pequeno o suficiente para ser exaustivamente testável e a garantia de "melhor da grade" compensa o custo; Random Search faz mais sentido quando o espaço é grande, o modelo é caro de treinar, ou o orçamento de tempo/computação é limitado.

> [!note] Otimização mais além (gap deste material)
> O título oficial da Aula 15 no Plano de Ensino menciona também **Optuna** como técnica de otimização, mas o slide efetivamente usado nesta aula só cobre Grid Search e Random Search — Optuna (uma abordagem mais avançada, baseada em otimização bayesiana/adaptativa) ainda não apareceu no material real. Registrado como gap em `RESOURCES.md`; retomar se o professor cobrir isso numa aula futura.

## A prática indicada pelo professor

O slide fecha com um exercício usando o **Bike Sharing Dataset**: prever a demanda de aluguel de bicicletas a partir de condições climáticas e temporais, com dois conjuntos disponíveis (agregação por hora e por dia). As features estão agrupadas assim:

| Grupo | Variáveis | Descrição |
|---|---|---|
| Tempo | `yr`, `mnth`, `weekday`, `workingday` | Informação temporal e rotina |
| Clima | `weathersit`, `temp`, `hum`, `windspeed` | Condições ambientais |
| Contexto | `season`, `holiday` | Sazonalidade e eventos |
| Usuários | `casual`, `registered` | Tipos de usuários |
| Target | `cnt` | Total de aluguéis |

Esse exercício é o mais completo para fixar a aula inteira: treinar um regressor (KNN, árvore ou Random Forest) para prever `cnt`, avaliar com as quatro métricas (MAE, MSE, RMSE, MAPE) comparando o que cada uma revela, e usar Grid Search ou Random Search para escolher os hiperparâmetros do modelo escolhido — juntando literalmente todos os blocos desta nota num único fluxo de trabalho.

## Referências

- GÉRON, Aurélien. *Hands-On Machine Learning with Scikit-Learn, Keras, and TensorFlow*, 2ª ed., O'Reilly, 2019 — Capítulos 2 (End-to-End Machine Learning Project, cobre divisão treino/teste, validação cruzada, busca de hiperparâmetros) e 4 (Training Models, cobre regressão e otimização) — citados no slide desta aula.
- Slide oficial: `Slides 2026.2/[CESAR School] - AM - Aula 15 - Regressão, Avaliação de Regressores e Otimização de Hiperparametros.pptx.pdf`.
- Transcrição da aula: `transcripts/0001-aula-regressao-metricas-hiperparametros.md` (versão processada) e `transcripts/raw/0001-raw.md` (bruta).
- BERGSTRA, James; BENGIO, Yoshua. "Random Search for Hyper-Parameter Optimization." *Journal of Machine Learning Research*, 2012 — referência clássica para a pergunta "por que Random Search funciona tão bem com tão poucas tentativas" (citada aqui de conhecimento consolidado da área; não verificada via busca online nesta sessão por falha de `WebFetch` no ambiente).
- [scikit-learn — `GridSearchCV`](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.GridSearchCV.html) e [`RandomizedSearchCV`](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.RandomizedSearchCV.html) — conferir parâmetros exatos manualmente; não pôde ser consultado nesta sessão.

Se algo aqui ficou confuso, ou se quiser que eu monte um exercício numérico completo (por exemplo, construir uma árvore de regressão pequena à mão, com MSE em cada split, do mesmo jeito que fizemos com Gini antes), é só pedir.

---
**Próxima:** (a definir — depende de qual aula o professor ministrar em seguida; conferir `Plano de Ensino - AM - 2026.2.pdf` antes de assumir o tópico, já que o ritmo real tem diferido do cronograma escrito)
