**Anterior:** (nenhuma nota anterior neste workspace — as Aulas 1–13 cobriram validação cruzada, árvores de decisão e métricas de avaliação, já testadas na AV1 Parte 1; ver `Avaliações Anteriores/` e [[../learning-records/0001-prova-modelo-av1-parte1-calibra-profundidade|learning record 0001]])

# Ensemble Learning: Bagging, Random Forest e Boosting

O slide desta aula abre com uma frase em latim, sem nenhuma explicação ao redor: *"Vox populi, vox Dei"* — "a voz do povo é a voz de Deus". Vale parar nela antes de qualquer definição formal, porque é literalmente a tese da aula inteira resumida em quatro palavras.

> [!tip] Pare e pense antes de continuar
> Se você pedisse a 1000 pessoas, cada uma com pouquíssimo conhecimento de geografia, para chutar a população de um país, e depois tirasse a **média** dos 1000 chutes — você esperaria que essa média fosse melhor ou pior do que o chute de um único "especialista"? E se, em vez de 1000 pessoas aleatórias, fossem 1000 classificadores de machine learning, cada um só um pouco melhor que aleatório?

A resposta, tanto para as pessoas quanto para os classificadores, é: a combinação tende a ser **melhor** do que qualquer membro individual — desde que os erros de cada um sejam, em boa medida, independentes entre si. Esse é o núcleo teórico que sustenta todo o resto da aula: <mark style="background:#b9f6ca">um ensemble (ou comitê) é uma coleção de preditores que, combinados, produzem uma predição melhor do que qualquer um deles produziria isoladamente.</mark>

## Viés e variância: o vocabulário que explica tudo nesta aula

Antes de entrar em Bagging e Boosting, vale fixar dois termos que vão aparecer o resto da aula inteira — e que não são conceitos inventados pelo Machine Learning: são **viés e variância de um estimador**, direto da teoria estatística clássica. Treinar um modelo numa amostra de dados é, estatisticamente falando, calcular um estimador de uma função verdadeira desconhecida — a mesma lógica de usar a média de uma amostra para estimar a média de uma população.

**O cenário:** existe uma relação verdadeira entre entrada e saída, que você nunca vê diretamente — só vê amostras dela, com ruído. Se você treinar o mesmo tipo de modelo repetidas vezes, cada vez numa amostra diferente (por exemplo, amostras bootstrap diferentes), você obtém uma família de versões treinadas, cada uma ligeiramente diferente.

- <mark style="background:#b9f6ca">Viés é o quanto, em média entre todas essas versões treinadas, a previsão fica longe do valor verdadeiro</mark> — um erro sistemático: o modelo erra sempre pelo mesmo motivo, na mesma direção, não importa qual amostra específica ele viu.
- <mark style="background:#b9f6ca">Variância é o quanto a previsão muda de uma versão treinada para outra, só por terem visto amostras de treino diferentes</mark> — instabilidade: não necessariamente errado na média, mas imprevisível de um treino para o outro.

> [!warning] Pegadinha: variância não é "distância de um resultado pro outro"
> É tentador pensar em variância como a diferença entre dois resultados específicos (ex.: o primeiro treino deu 10,5, o segundo deu 22,0, "a diferença é a variância"). Não é isso — não existe um único par de referência. Variância é a distância de **cada** resultado até a **média de todos eles**, elevada ao quadrado, e depois a média dessas distâncias quadradas. É por isso que viés e variância usam a mesma "média do grupo" como ponto de partida, só que comparando com coisas diferentes: viés compara essa média com o valor **verdadeiro** (externo ao grupo); variância compara cada resultado individual com a própria **média do grupo** (interno, não precisa saber a resposta certa).

**Exemplo com números que já usamos:** suponha 5 versões treinadas de um modelo, com previsões 10,5 — 22,0 — 9,0 — 25,3 — 11,8 para o mesmo caso. A média é 15,72. A variância é a média dos quadrados dos desvios até essa média — $\frac{(10{,}5-15{,}72)^2+(22{,}0-15{,}72)^2+(9{,}0-15{,}72)^2+(25{,}3-15{,}72)^2+(11{,}8-15{,}72)^2}{5}\approx 43{,}8$. Note que essa conta nunca usou o valor verdadeiro — você mede variância só olhando como os resultados variam entre si. Já o viés precisaria saber (ou assumir) qual é o valor verdadeiro, para comparar com 15,72 — por isso, na prática, medir instabilidade (variância) é fácil, mas medir viés de verdade exige saber a resposta certa, algo que normalmente só é possível em cenários controlados/sintéticos.

**A analogia do alvo de dardos** (a mais usada para isso, com razão): imagine jogar vários dardos num alvo, onde o centro é o valor verdadeiro e cada dardo é a previsão de uma versão treinada diferente. Viés baixo + variância baixa = dardos agrupados no centro (ideal). Viés alto + variância baixa = dardos agrupados juntos, mas longe do centro, sempre do mesmo lado (consistente, porém errado). Viés baixo + variância alta = dardos espalhados ao redor do centro, a média até fica perto dele, mas cada dardo individual pousa num lugar diferente (instável, mas não sistematicamente errado). Viés alto + variância alta = espalhados e fora do centro (o pior caso).

<mark style="background:#80d8ff">No contexto de árvores de decisão: uma árvore profunda tende a ter viés baixo (flexível o bastante para capturar o padrão verdadeiro) mas variância alta (amostras de treino diferentes produzem árvores bem diferentes — o próprio overfitting). Uma árvore rasa tende ao oposto: viés alto (simples demais, erra sempre do mesmo jeito previsível) mas variância baixa (tem tão pouca liberdade que amostras diferentes ainda produzem quase a mesma árvore).</mark> É essa dupla de propriedades — viés de cada modelo individual, variância entre amostras — que explica por que **Bagging** (parte de árvores profundas: viés já baixo, e tira a média para cancelar a variância alta) e **Boosting** (parte de *weak learners* simples: viés alto de propósito, corrigido passo a passo pela sequência) atacam exatamente o erro que cada técnica consegue atacar — ver a pegadinha mais abaixo sobre esse contraste.

## Por que combinar modelos funciona: um exemplo que você pode conferir na mão

A justificativa formal para "juntar opiniões melhora o resultado" vem da teoria da probabilidade — é a mesma lógica do Teorema do Júri de Condorcet (1785), aplicada a classificadores em vez de jurados. Em vez de aceitar isso de cara, vale fazer a conta com um exemplo pequeno o suficiente para verificar cada passo.

Suponha 5 classificadores, cada um **independente** dos outros (erram em exemplos diferentes, sem padrão em comum) e cada um com 60% de acurácia — ou seja, cada um sozinho já é melhor que "cara ou coroa", mas não muito melhor. Combinando por **votação majoritária** (a classe que recebe 3 ou mais dos 5 votos vence), qual a acurácia do comitê?

A votação majoritária acerta se **3, 4 ou 5** dos 5 classificadores acertarem. Isso é uma distribuição binomial com $n=5$ e $p=0{,}6$:

$$P(\text{maioria acerta}) = \binom{5}{3}(0{,}6)^3(0{,}4)^2 + \binom{5}{4}(0{,}6)^4(0{,}4)^1 + \binom{5}{5}(0{,}6)^5$$

Calculando cada termo:
- $\binom{5}{3}=10$, $(0{,}6)^3=0{,}216$, $(0{,}4)^2=0{,}16$ → $10 \times 0{,}216 \times 0{,}16 = 0{,}3456$
- $\binom{5}{4}=5$, $(0{,}6)^4=0{,}1296$, $(0{,}4)^1=0{,}4$ → $5 \times 0{,}1296 \times 0{,}4 = 0{,}2592$
- $\binom{5}{5}=1$, $(0{,}6)^5=0{,}07776$ → $0{,}07776$

Somando: $0{,}3456 + 0{,}2592 + 0{,}07776 = 0{,}68256$, ou <mark style="background:#ffd54f">≈ 68,3%</mark>.

Cinco classificadores de 60% de acurácia cada, combinados por voto majoritário, chegam a 68,3% — um ganho real, sem que nenhum classificador individual tenha melhorado nem um pouco. Se você repetir essa conta trocando 5 por 1000 classificadores (mantendo os 60% e a independência), o resultado converge para perto de 100% — é a Lei dos Grandes Números em ação: conforme o número de "opiniões" independentes cresce, a chance de a maioria delas estar errada simultaneamente cai exponencialmente.

> [!warning] Pegadinha de prova
> <mark style="background:#ff8a80">Essa matemática depende inteiramente da palavra independentes.</mark> Se os 5 classificadores erram sistematicamente nos *mesmos* exemplos (porque foram treinados com o mesmo algoritmo, nos mesmos dados, do mesmo jeito), a conta acima não vale — combinar cópias correlacionadas de um mesmo erro não cancela nada. Essa é exatamente a razão de existir Bagging e Random Forest: os dois são, em essência, engenharia para *forçar* independência entre os modelos de um comitê que, de outra forma, seriam quase idênticos.

## Bagging: diversidade via amostragem

A definição do slide: **Bagging** ("**B**ootstrap **agg**regat**ing**") é um comitê que treina (fit) os modelos em **subconjuntos aleatórios do conjunto de dados original** e, em seguida, agrega as previsões individuais — por votação (classificação) ou por média (regressão) — para formar a previsão final.

O mecanismo específico por trás de "subconjuntos aleatórios" é a **amostragem bootstrap**: se o dataset original tem $n$ exemplos, cada modelo do comitê é treinado numa amostra também de tamanho $n$, sorteada **com reposição** a partir do original. Isso significa que, numa única amostra bootstrap, o mesmo exemplo original pode aparecer duas, três, ou nenhuma vez.

**Exemplo concreto (amostragem bootstrap):** dataset original com 5 exemplos, identificados $\{A, B, C, D, E\}$. Uma amostra bootstrap de tamanho 5, sorteada com reposição, pode sair assim: $\{B, B, D, A, D\}$ — note que $B$ e $D$ aparecem duplicados, e $C$ e $E$ não aparecem nenhuma vez nesta amostra específica. Uma segunda amostra bootstrap, do mesmo dataset, pode sair completamente diferente: $\{C, E, E, A, B\}$. É essa variação amostra-a-amostra que faz cada árvore da "floresta" ver um recorte levemente diferente dos dados — e é isso, não nenhuma mágica no algoritmo da árvore em si, que produz a diversidade necessária para a matemática da seção anterior funcionar.

**Quantos exemplos originais ficam de fora, em média?** A probabilidade de um exemplo específico *não* ser sorteado em nenhuma das $n$ sorteadas (com reposição, de um universo de $n$) é $\left(1 - \frac{1}{n}\right)^n$. Para $n$ grande, esse valor converge para $e^{-1} \approx 0{,}368$, ou seja, **≈ 36,8%** dos exemplos originais tendem a não entrar em uma amostra bootstrap qualquer — os outros **≈ 63,2%** entram, alguns repetidos. Guarde esse número: ele é a base matemática exata da seção de Out-of-Bag mais abaixo — não é uma estimativa vaga de "mais ou menos um terço", é o limite de $\left(1-\frac1n\right)^n$ quando $n\to\infty$. <mark style="background:#ffd54f">≈36,8% ficam fora (OOB), ≈63,2% entram (in-bag)</mark>.

O efeito prático do Bagging, segundo o slide, é reduzir a **variância** de um estimador de alta variância (o exemplo canônico é justamente a árvore de decisão) introduzindo essa aleatoriedade na construção dos datasets. O resultado é um efeito de suavização: erros extremos de modelos individuais tendem a ser compensados pelos acertos dos outros.

> [!tip] Não confundir os dois usos da palavra "variância" no curso
> Na Aula sobre validação cruzada, "variância" apareceu para descrever o quão instável é a **estimativa do erro de generalização** entre diferentes divisões treino/teste (por isso k-fold e leave-one-out, que usam múltiplas divisões, dão uma estimativa mais estável — menos variável — do que um único holdout). Aqui, "variância" é outra coisa: é o quão instáveis são as **próprias previsões do modelo** quando ele é treinado em conjuntos de dados de treino levemente diferentes. <mark style="background:#80d8ff">Bagging ataca essa segunda variância — a do modelo — não a primeira.</mark> As duas idéias são parentes (ambas tratam de "sensibilidade a qual amostra de dados você usou"), mas vivem em etapas diferentes do pipeline: uma mede a confiabilidade da avaliação, a outra mede a estabilidade do próprio modelo treinado.

Para classificação, o Bagging agrega as previsões dos modelos individuais por **votação** (a classe mais votada vence — exatamente o voto majoritário do exemplo dos 5 classificadores acima); para regressão, agrega por **média** das previsões numéricas.

## Random Forest: Bagging de árvores, com uma segunda fonte de aleatoriedade

O slide insiste nisso duas vezes, com a palavra "Importante" em destaque em ambas — o que é, por si só, um forte sinal de pegadinha de prova: **Random Forest é um caso particular de Bagging**, não um algoritmo concorrente ou paralelo a ele. A diferença específica é que o Random Forest gera seus subconjuntos de dados a partir de **duas** fontes de aleatoriedade, não uma:

1. **Bootstrap do conjunto de treinamento** (com reposição) — exatamente o mecanismo do Bagging, descrito acima.
2. **Subconjuntos aleatórios de atributos (features)** — a cada divisão (split) de cada árvore, o algoritmo não considera todas as features disponíveis para escolher o melhor corte; considera só um subconjunto aleatório delas.

> [!warning] Pegadinha de prova
> "A seleção aleatória de features aparece no Random Forest, não no Bagging" — é uma citação quase literal do slide, repetida duas vezes por ele. Se uma questão descrever "um comitê de árvores que faz bootstrap dos dados **e também** sorteia um subconjunto de features a cada split" e perguntar se isso é Bagging, a resposta é <mark style="background:#ff8a80">não — isso já é Random Forest, especificamente por causa da segunda parte.</mark>

**Exemplo concreto (seleção de features por split):** imagine um dataset com 9 features. Numa árvore de decisão "normal" (ou numa árvore de um Bagging comum), cada split é escolhido avaliando o ganho de impureza de Gini de todas as 9 features candidatas. Numa árvore de uma Random Forest, um valor típico de features candidatas por split é <mark style="background:#ffd54f">√9 = 3</mark> (ou seja, $\sqrt{9}=3$) — ou seja, cada split escolhe a melhor divisão entre apenas 3 features sorteadas naquele momento, não as 9. Um split diferente, mais adiante na mesma árvore, sorteia outras 3 (possivelmente diferentes) das 9. É importante notar: <mark style="background:#80d8ff">o critério de escolha do split continua sendo a impureza de Gini, exatamente como nas aulas anteriores de árvore de decisão</mark> — o que muda no Random Forest não é como uma árvore decide "qual é o melhor corte", e sim quais features ela tem permissão de considerar em cada decisão.

Por que isso ajuda? Porque força as árvores a serem **mais independentes (diferentes) entre si** do que ficariam só com bootstrap dos dados. Se uma feature for muito forte e sempre disponível, praticamente toda árvore de um Bagging comum vai escolhê-la logo no topo, e as árvores resultantes ficam parecidas (correlacionadas) mesmo tendo visto amostras bootstrap diferentes. Ao esconder aleatoriamente parte das features em cada split, o Random Forest impede que essa feature dominante apareça sempre — algumas árvores são forçadas a "descobrir" padrões usando outras features, o que aumenta a diversidade do comitê e, lembrando a conta da Lei dos Grandes Números, aproxima o comitê real da condição idealizada de "erros independentes".

> [!warning] Pegadinha de prova: as duas aleatoriedades acontecem em frequências diferentes
> É fácil ler "bootstrap dos exemplos + seleção aleatória de features" e imaginar que as duas acontecem **no mesmo momento, uma vez por árvore** — como se cada árvore ganhasse, de uma vez só, uma amostra de exemplos fixa e um conjunto fixo de features pra usar do início ao fim. **Não é isso.** As duas aleatoriedades têm granularidades diferentes:
> - **Amostra bootstrap dos exemplos:** sorteada **uma vez por árvore** (no início do treino daquela árvore).
> - **Subconjunto de features candidatas:** sorteado **de novo em cada split**, inclusive dentro da mesma árvore — o split da raiz sorteia um trio de features, o split seguinte (mais abaixo, na mesma árvore) sorteia outro trio independente, e assim por diante.
>
> Exemplo concreto com 9 features (Preço, Idade, Localização, Renda, Experiência, ...): o split da raiz pode sortear {Preço, Idade, Localização} e escolher o melhor corte entre essas 3; um split mais abaixo, na mesma árvore, sorteia um novo trio, digamos {Renda, Localização, Experiência} — pode repetir alguma feature do sorteio anterior, mas é um sorteio novo e independente, não o mesmo trio reaproveitado. Se a seleção de features fosse feita só uma vez por árvore (igual ao bootstrap dos exemplos), aquela árvore ficaria restrita a usar só aquelas poucas features sorteadas em toda a sua estrutura — bem mais pobre. Sortear de novo a cada split mantém a árvore com acesso a **todas** as features ao longo da sua construção inteira (só não todas de uma vez, em cada decisão isolada).
>
> **Será que existe um "≈36,8% para features", igual ao OOB dos exemplos? Não — e a razão é justamente essa diferença de frequência.** O bootstrap dos exemplos é um sorteio único (com reposição, $n$ de $n$) por árvore, por isso dá um número fixo. A seleção de features é um sorteio sem reposição ($m$ de $p$) repetido a cada split, então a conta é outra: a chance de uma feature específica **não entrar num split específico** é $1-\frac{m}{p}$ (por simetria, a chance de entrar é $m/p$). Com $p=9$ e $m=3$: $1-\frac39=\frac23\approx66{,}7\%$ — bem mais alto que 36,8%, porque só $1/3$ das features entra por vez. Mas, como o sorteio se repete a cada split de forma independente, a chance de uma feature ficar de fora de **todos** os $k$ splits de uma árvore é $\left(\frac23\right)^k$, que **encolhe rápido**: ≈13,2% com 5 splits, ≈1,7% com 10 splits, ≈0,03% com 20 splits. Ou seja: a exclusão de uma feature é só **local e temporária** (pode ficar de fora de um split específico), não **fixa e duradoura** como a exclusão de um exemplo no bootstrap — numa árvore com splits suficientes, é cada vez mais improvável que alguma feature fique de fora da árvore inteira.

### Overfitting e underfitting: por que Random Forest tolera árvores mais profundas

Uma árvore de decisão isolada, muito profunda, tende a *overfitar* — memoriza ruído específico do conjunto de treino. O slide lista três mecanismos, todos já explicados acima, que juntos reduzem esse risco no Random Forest:

- Cada árvore vê apenas uma amostra bootstrap dos dados (≈63,2% dos exemplos, com repetições) — não o dataset inteiro.
- Cada divisão usa apenas um subconjunto de features — não todas.
- A previsão final é uma **agregação** de várias árvores — não a decisão de uma árvore só.

Nenhum desses três mecanismos, isoladamente, elimina o overfitting de uma árvore individual — cada árvore da floresta pode, sim, continuar profunda e overfitada nos seus próprios dados bootstrap. O que reduz o overfitting é o efeito **agregado**: cada árvore overfita de um jeito ligeiramente diferente (porque viu dados e features diferentes), e a votação/média final tende a cancelar esses overfits individuais e distintos entre si — voltando, de novo, à mesma lógica da Lei dos Grandes Números da primeira seção.

## Out-of-Bag (OOB): validação "de graça"

Lembra do número **≈36,8%** calculado na seção de Bagging? Esses são exatamente os exemplos que ficam de fora da amostra bootstrap de uma árvore específica — o slide os chama de **out-of-bag (OOB)**: os exemplos que não foram selecionados no bootstrap para treinar aquele modelo específico.

Como cada árvore vê, em média, ≈63,2% dos dados (chamados de dados "in-bag") para treino, os ≈36,8% restantes (out-of-bag) nunca foram vistos por aquela árvore durante o treino — e por isso podem ser usados para **testar** aquela árvore especificamente, como se fosse um conjunto de validação separado, sem precisar reservar dados extras à parte antes de começar o treino.

> [!tip] Conecta com a Aula de validação cruzada
> OOB não substitui k-fold ou holdout como técnica geral de avaliação de modelo — é uma vantagem **específica** de ensembles baseados em bootstrap (Bagging, Random Forest). A ideia de "testar em dados que o modelo não viu" é a mesma ideia central por trás de qualquer holdout, mas aqui ela sai de graça, como subproduto da própria amostragem bootstrap, sem gastar exemplos extras nem rodar o treino várias vezes como k-fold exige. Se uma questão pedir para comparar o **custo computacional** de diferentes formas de estimar o erro de generalização (que já apareceu na AV1 Parte 1), o uso do erro OOB de um Random Forest é um contraponto interessante: estimativa quase gratuita, sem o custo de re-treinar $k$ vezes como no k-fold.

Importante notar que <mark style="background:#ff8a80">o conjunto out-of-bag é diferente para cada árvore da floresta — não existe "os mesmos 33% que ficam sempre de fora"</mark>; cada árvore tem sua própria amostra bootstrap sorteada de forma independente, então cada árvore tem seu próprio conjunto OOB específico. O erro OOB do Random Forest inteiro é calculado agregando, para cada exemplo do dataset original, as previsões só das árvores para as quais aquele exemplo era OOB (isto é, que não o usaram no treino) — e comparando com o rótulo verdadeiro.

## Feature importance: o que a floresta "aprendeu" ser importante

O slide descreve a importância de uma feature como calculada "com base na redução de impureza gerada pelas divisões nas árvores da floresta" — em outras palavras: toda vez que alguma feature é escolhida para um split (em qualquer árvore, em qualquer profundidade), aquele split reduz a impureza de Gini daquele nó em uma certa quantidade. Somando (e normalizando) essa redução de impureza atribuída a cada feature, ao longo de todas as árvores e todos os splits, chega-se a um ranking de quais features mais "ajudaram" o modelo a tomar decisões.

**Dois usos práticos citados pelo slide, com um exemplo cada:**
- **Identificar quais variáveis mais influenciam as previsões** — por exemplo, num modelo de churn de clientes (o mesmo domínio do exercício de cross-validation da AV1 Parte 1), a feature importance pode revelar que "tempo desde a última compra" domina as decisões da floresta, muito mais do que "faixa etária".
- **Apoiar seleção/redução de features** — se 40 das 50 features de um dataset têm importância próxima de zero, um próximo experimento pode simplesmente remover essas 40 e treinar um modelo mais simples e mais rápido, sem perda relevante de acurácia.

> [!warning] Pegadinha de prova
> O próprio slide faz esse alerta explicitamente, e é exatamente o tipo de frase que costuma reaparecer, reformulada, numa questão V/F: <mark style="background:#ff8a80">"alta importância não significa causalidade, apenas que a variável foi útil para melhorar as divisões das árvores."</mark> Uma feature pode ter alta importância só porque está correlacionada com a verdadeira causa (que nem estava no dataset), ou porque é redundante com outra feature forte. Feature importance é uma medida de *utilidade estatística para o modelo*, não uma prova de relação causal no mundo real.

## Boosting: aprender sequencialmente com os próprios erros

Se Bagging treina todos os modelos **em paralelo**, de forma independente entre si (a ordem em que as árvores são treinadas não importa nem um pouco), **Boosting** é fundamentalmente diferente: é uma técnica de comitê **sequencial**, em que cada classificador base aprende com os erros dos classificadores anteriores. A geração de um novo modelo depende explicitamente do resultado do modelo anterior — não dá para paralelizar o treino de um comitê de Boosting do mesmo jeito que se paraleliza um Random Forest.

> [!warning] Pegadinha de prova (contraste Bagging vs. Boosting)
> Esse é provavelmente o contraste mais testável da aula inteira: <mark style="background:#ff8a80">Bagging treina em paralelo e reduz principalmente variância; Boosting treina sequencialmente e reduz principalmente viés (bias)</mark>, ao forçar cada novo modelo a focar exatamente nos exemplos que os modelos anteriores erraram. Se uma questão descrever "um modelo fraco que é adicionado sequencialmente para corrigir os erros dos anteriores", isso é a assinatura de Boosting — nunca de Bagging/Random Forest, que não têm essa noção de sequência ou de "correção do erro anterior".

### Por que "paralelo vs. sequencial" não é só detalhe de implementação

A diferença entre paralelo e sequencial é a causa raiz de por que cada técnica reduz um tipo diferente de erro — não é só uma curiosidade de engenharia.

No Bagging, cada árvore treina **sem saber nada sobre as outras**. Isso só funciona (lembrando a conta da Seção 1) se os erros forem **independentes**. Mas isso tem uma consequência direta: se **todas** as árvores compartilharem o mesmo tipo de limitação — por exemplo, nenhuma delas consegue capturar algum padrão específico, por limitação do próprio algoritmo, não do acaso — fazer a média de 500 árvores assim **não resolve isso**. A média só cancela a parte do erro que varia aleatoriamente de árvore pra árvore; a parte igual em todas (o viés compartilhado) sobrevive à média, porque não há nada aleatório ali pra cancelar.

No Boosting, cada modelo novo **enxerga explicitamente** onde o comitê atual (soma dos modelos anteriores) está errando, e é treinado especificamente pra corrigir isso. Esse mecanismo de correção direcionada só é possível porque existe uma ordem entre os modelos — é isso que permite ao Boosting reduzir **viés**, um tipo de erro que o Bagging, por ser paralelo e às cegas, não tem ferramenta pra tocar.

> [!tip] Três consequências práticas que vêm direto dessa diferença
> 1. **Custo computacional:** nenhuma árvore do Bagging depende de outra, então todas podem ser treinadas ao mesmo tempo (paralelo). No Boosting, o modelo 5 não pode começar antes do modelo 4 terminar — é uma fila, não paraleliza entre os modelos (ver "Limitações do Boosting" abaixo).
> 2. **Risco de overfitting ao crescer o comitê:** no Bagging/Random Forest, adicionar mais árvores quase nunca piora — é só mais um voto independente reduzindo variância. No Boosting, rodadas demais podem começar a ajustar ruído nos resíduos (overfitting), porque ele continua perseguindo erro cada vez mais fino.
> 3. **Tipo de modelo base:** por isso o Boosting usa *weak learners* de propósito — cada um só precisa dar um empurrão corretivo. O Bagging não tem essa exigência; funciona melhor com modelos já fortes e de alta variância (árvores profundas), porque o papel dele é domar variância, não construir força aos poucos.

### Weak learner e strong learner

O slide define os dois termos com uma precisão que vale memorizar ao pé da letra, porque a definição de weak learner tem uma condição fácil de esquecer:

- **Weak learner (aprendiz fraco):** um classificador **ligeiramente** correlacionado com a classificação verdadeira — o slide especifica que isso significa <mark style="background:#ffd54f">acurácia ligeiramente maior que 50% em problemas de classificação binária</mark>. Não é "um classificador ruim" de forma genérica; é, especificamente, um classificador só um pouco melhor que jogar uma moeda para decidir entre duas classes.
- **Strong learner (aprendiz forte):** um classificador com precisão **significativamente** maior — o resultado que o comitê de boosting, como um todo, deve alcançar.

> [!warning] Pegadinha de prova
> A definição de weak learner é amarrada a **classificação binária** ("acurácia ligeiramente maior que 50%"). Para um problema com, digamos, 5 classes, "50%" nem é o ponto de referência correto para "aleatório" (que seria 20%, se as classes fossem balanceadas) — <mark style="background:#ff8a80">se uma questão trocar o número de classes, a definição literal de "50%" não se aplica sem adaptação</mark>, e vale notar isso na resposta em vez de citar "50%" mecanicamente.

### AdaBoost: reponderando exemplos e votos

O slide cita AdaBoost, XGBoost e Gradient Boosting como exemplos de Boosting. AdaBoost ("Adaptive Boosting") é o mais didático dos três para entender o mecanismo geral, porque expõe explicitamente as duas reponderações que caracterizam a família:

1. **Reponderação dos exemplos:** todo exemplo do treino começa com peso igual. Depois que um weak learner é treinado e avaliado, os exemplos que ele **errou** ganham peso maior antes de treinar o próximo weak learner — forçando o próximo modelo a "prestar mais atenção" exatamente nos casos difíceis que o anterior não resolveu. Os exemplos que já foram acertados têm o peso reduzido (relativamente), porque já estão "resolvidos".
2. **Reponderação dos votos:** na hora de combinar as previsões de todos os weak learners para a previsão final, cada um não vota com peso igual — um weak learner com erro de treino menor recebe um voto mais influente (peso $\alpha$ maior) do que um weak learner que errou mais.

**Exemplo numérico do peso de voto:** uma fórmula padrão para o peso $\alpha$ de um weak learner com taxa de erro $\varepsilon$ é $\alpha = \frac{1}{2}\ln\!\left(\frac{1-\varepsilon}{\varepsilon}\right)$. Para um weak learner com $\varepsilon = 0{,}2$ (errou 20% dos exemplos ponderados): $\alpha = \frac{1}{2}\ln\!\left(\frac{0{,}8}{0{,}2}\right) = \frac{1}{2}\ln(4) \approx \frac{1}{2}\times 1{,}386 \approx 0{,}693$. Para um segundo weak learner mais fraco, com $\varepsilon = 0{,}4$: $\alpha = \frac{1}{2}\ln\!\left(\frac{0{,}6}{0{,}4}\right) = \frac{1}{2}\ln(1{,}5) \approx \frac{1}{2}\times 0{,}405 \approx 0{,}203$. <mark style="background:#ffd54f">Resultado: α≈0,693 para o primeiro, α≈0,203 para o segundo</mark> — <mark style="background:#ffd54f">o primeiro weak learner acaba com um peso de voto mais de 3 vezes maior que o segundo</mark> — é assim, numericamente, que "aprendizes melhores votam mais forte" se traduz em matemática.

### Gradient Boosting: ajustando ao erro residual

Enquanto o AdaBoost reponderar *exemplos*, o **Gradient Boosting** ataca o problema de um jeito distinto, embora com o mesmo espírito sequencial: cada novo modelo é treinado para prever diretamente o **erro residual** (a diferença entre a previsão atual do comitê e o valor real) do modelo acumulado até aquele ponto, em vez de reponderar exemplos. O comitê final é a soma das previsões de todos os modelos sequenciais, cada um corrigindo um pedaço do erro que sobrou depois dos anteriores. **XGBoost**, citado no slide, é uma implementação otimizada (e muito usada na prática, inclusive em competições) desse mesmo princípio de Gradient Boosting, com otimizações de performance e regularização adicional — não é uma família conceitualmente nova, é uma engenharia mais eficiente da mesma ideia.

## Voting Classifier: combinando modelos de tipos diferentes

Vale destacar uma variante que o slide menciona de passagem ("por votação ou por média") e que reaparece diretamente no exercício prático com o dataset Iris: um **Voting Classifier** não precisa ser um comitê de árvores — pode combinar modelos de tipos completamente diferentes (um SVM, uma regressão logística, uma árvore de decisão, por exemplo), todos treinados no mesmo dataset completo (sem bootstrap), e combinados só na hora da predição. Existem duas formas de combinar:

- **Hard voting:** cada modelo vota na sua classe prevista, e a classe com mais votos vence — exatamente a votação majoritária do exemplo dos 5 classificadores da segunda seção deste texto.
- **Soft voting:** em vez de votar só na classe prevista, cada modelo contribui com a sua **probabilidade estimada** para cada classe, e essas probabilidades são calculadas na média entre os modelos antes de escolher a classe com maior probabilidade média.

**Exemplo numérico (hard vs. soft chegando a respostas diferentes):** três classificadores binários (classe A vs. B) estimam a probabilidade da classe A para um mesmo exemplo: Modelo 1 → 0,49 (vota B, pois <0,5), Modelo 2 → 0,49 (vota B), Modelo 3 → 0,95 (vota A). Por **hard voting**: 2 votos para B contra 1 para A → o comitê decide **B**. Por **soft voting**: a média das probabilidades é $\frac{0{,}49+0{,}49+0{,}95}{3} \approx 0{,}64$ → como $0{,}64 > 0{,}5$, o comitê decide **A**. <mark style="background:#ff8a80">Hard e soft voting podem literalmente divergir na decisão final para o mesmo exemplo, com os mesmos três modelos</mark> — soft voting costuma ser preferível quando os modelos têm probabilidades bem calibradas, porque usa mais informação (o quão *confiante* cada modelo estava) do que só o voto binário final.

## Limitações do Boosting

O slide cita duas limitações práticas, ligadas à natureza sequencial: **custo computacional alto**, especialmente com muitos hiperparâmetros ou muitos valores possíveis para cada um (já que, sendo sequencial, o treino de cada estágio depende do anterior e não paraleliza tão bem quanto o Bagging/Random Forest); e o risco de **testar combinações de hiperparâmetros irrelevantes**, que não fazem sentido na prática — o próprio slide dá o exemplo de `max_depth=10` combinado com `n_estimators=10`, uma combinação que pode ser subótima (árvores já profundas o suficiente para overfitar rápido, mas poucos estágios de boosting para se beneficiar da correção sequencial).

## A prática indicada pelo professor

O slide fecha com três exercícios práticos, que valem ser feitos de fato no scikit-learn, não só lidos:

- **Classificação de dígitos manuscritos** — 70 mil imagens (60k treino / 10k teste), tons de cinza, 28×28 pixels, normalizadas e centralizadas (é o dataset MNIST, mesmo sem o slide citar o nome).
- **Classificação de peças de roupa** — mesmo formato (70k imagens, 60k/10k, escala de cinza, 28×28), só que roupas em vez de dígitos (é o Fashion-MNIST).
- **Dataset Iris** — ler o dataset, definir treino/teste de forma **estratificada** (mantendo a proporção de cada classe igual nos dois conjuntos — conceito que conecta direto com a Aula de validação cruzada), e avaliar variações de ensembles de votação e de Random Forest.

O terceiro exercício é o mais direto para fixar o conteúdo desta nota: treinar alguns classificadores individuais no Iris, combiná-los num `VotingClassifier` (testando hard e soft voting) e comparar contra um `RandomForestClassifier` variando `n_estimators` e `max_features` — vendo na prática, com números reais, o mesmo tipo de ganho de acurácia calculado à mão na segunda seção deste texto.

## Referências

- GÉRON, Aurélien. *Hands-On Machine Learning with Scikit-Learn, Keras, and TensorFlow*, 2ª edição, O'Reilly, 2019 — Capítulo 7 (fonte primária citada pelo próprio slide da aula; ainda sem cópia local neste workspace, ver gap em `RESOURCES.md`).
- Slide oficial da aula: `Slides 2026.2/[CESAR School] - AM - Aula 14 - Ensemble Learning.pptx.pdf`.
- [scikit-learn User Guide — Ensemble methods](https://scikit-learn.org/stable/modules/ensemble.html) — não pude confirmar os detalhes exatos (ex.: valor default de `max_features`) nesta sessão porque o acesso à internet falhou no ambiente; recomendo abrir esse link você mesmo antes da prova para conferir qualquer parâmetro específico.

Se algo aqui ficou confuso, ou se você quiser que eu monte mais exemplos numéricos (por exemplo, uma simulação de AdaBoost completa em 2–3 rodadas com um dataset de brinquedo), é só perguntar — é literalmente para isso que estou aqui.

---
**Próxima:** [[15 Regressão, Avaliação de Regressores e Otimização de Hiperparâmetros]]
