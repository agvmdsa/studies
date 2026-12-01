**Anterior:** *(a Aula 01 ainda não tem nota nesta vault)* · **Próxima:** [[03 KNN]]

# Aprendizado Supervisionado

Esta aula organiza o mapa do Aprendizado de Máquina: **os três tipos de aprendizado** (supervisionado, não supervisionado, por reforço), **os tipos de problema** (classificação, regressão, ranking, agrupamento, redução de dimensionalidade), **como o modelo é treinado** (offline x online), **como ele guarda o que aprendeu** (baseado em instâncias x baseado em modelo) e **o que pode dar errado** (algoritmo ruim, dado ruim). Quase não há fórmula; o valor da aula é o **vocabulário**, que reaparece em todas as outras. O arquivo tem 37 slides e a capa diz "2026 | Agosto". Marco com *(complemento)* o que não está nos slides.

> [!note] Estas aulas e a prova
> Nas questões da AV1 Parte 1 (02/09: validação, árvore com Gini, matriz de confusão) este conteúdo não aparece de forma direta. Ele é a base de vocabulário: se você não distingue rótulo de atributo, classificação de regressão ou treino de teste, as contas das aulas seguintes perdem o sentido.

## Tipos de aprendizado (slide 2)

| Tipo | O que o slide diz | Tarefas citadas |
|---|---|---|
| **Supervisionado** | aprende com exemplos **rotulados** | classificação e regressão |
| **Não supervisionado** | só tem as entradas, sem rótulo | agrupamento, associação, sumarização |
| **Por reforço** | guiado por **recompensa** | otimização |

## Aprendizado supervisionado (slides 3 a 5 e 28 a 30)

<mark style="background:#b9f6ca">Aprender com exemplos rotulados: o padrão já foi observado e anotado, e o treino busca uma função que associa uma entrada a uma saída</mark>. O slide destaca a **indução**: criar uma regra (função) a partir de exemplos e **generalizar além dos dados que vemos**.

O exemplo do slide 3 é uma tabela de entrada e saída:

| entrada | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| saída | 1 | 4 | 9 | 16 | 25 |

Você induz a regra "saída = entrada²" e a usa onde não há dado: para a entrada 6 ela prevê 36 *(complemento: o slide só mostra a tabela; a previsão para 6 é a conta que a regra permite)*.

O slide 5 pergunta: **qual o preço estimado de uma casa de 90 m² e 3 quartos?**

| Tamanho (m²) | Quartos | Preço (R$) |
|---|---|---|
| 50 | 2 | 150.000 |
| 70 | 3 | 220.000 |
| 120 | 4 | 400.000 |

O slide **não dá a resposta**. Uma forma de responder *(complemento)* é interpolar o preço pelo tamanho entre as casas de 70 m² e 120 m² (as duas que cercam os 90 m²): $220\,000 + \frac{90-70}{120-70}\,(400\,000-220\,000) = 292\,000$. Outras regras darão outros valores (o KNN da [[03 KNN|Aula 03]] com k = 1, sem normalizar, devolveria 220.000). Isso ilustra que **a resposta depende da regra que você induz**, e que ela é uma aposta, não uma certeza.

Os slides 28 a 30 fecham a ideia: o supervisionado **depende de um rótulo** que define um padrão já identificado, e os rótulos podem ser **categóricos** (classificação) ou **numéricos contínuos** (regressão). O que diferencia o supervisionado dos outros é justamente o sinal do que deve ser buscado (slide 9): ele **prediz um resultado, aproximando uma função**.

## Não supervisionado (slides 6 a 9)

<mark style="background:#b9f6ca">Não depende dos rótulos, só das entradas: busca derivar uma estrutura a partir da observação dos dados (descrever)</mark>. Exemplos do slide 8: segmentação de clientes por perfil de consumo e agrupamento de músicas no Spotify. A comparação do slide 9:

| | Supervisionado | Não supervisionado |
|---|---|---|
| Sinal | diz que resposta buscar | não há resposta dada |
| Saída | prediz um resultado (aproximação de função) | uma descrição (*insights*) |

O slide acrescenta que o não supervisionado **pode ajudar o supervisionado**, como passo intermediário para identificar padrões, e termina com a pergunta "Exemplo?", sem resposta. *(complemento: um exemplo é agrupar clientes e usar o grupo como atributo extra de um modelo que prevê cancelamento.)*

## Aprendizado por reforço (slides 10 e 11)

Aprendizado **guiado por recompensa**: define-se um objetivo para um agente, que deve buscá-lo diante de um conjunto finito de ações. Cada ação pode dar recompensa ou punição. O slide 11 cita o experimento da OpenAI com agentes jogando pique-esconde.

## Tipos de problema (slides 12 a 17)

| Problema | Saída | Slide |
|---|---|---|
| **Classificação** | valor de um conjunto **discreto** (categoria; os valores são os *labels*) | 14 |
| **Regressão** | valor **contínuo** | 15 |
| **Ranking** | ordenar itens por algum critério | 16 |
| **Agrupamento** | dividir em subconjuntos **homogêneos** | 17 |
| **Redução de dimensionalidade** | listada no slide 12; sem slide próprio | 12 |

O slide 13 resume o supervisionado em uma figura com os dois ramos: **contínuo** (regressão) e **discreto** (classificação).

> [!tip] Como decidir classificação ou regressão (complemento)
> Olhe o **rótulo**, não o assunto. "Vai chover?" (sim/não) é classificação; "quantos milímetros?" é regressão. Prever a nota de 0 a 10 como número é regressão; prever "aprovado/reprovado" a partir dela é classificação. A Aula 04 usa essa distinção para dizer que `stratify=y` não funciona em regressão.

## Offline x online (slides 20 a 25)

| | **Offline (batch)** | **Online** |
|---|---|---|
| Exemplo do slide | detectar câncer | recomendar vídeos no TikTok |
| Quando aprende | uma só vez, com toda a base | continuamente |
| Novos dados | exigem novo treinamento (total ou parcial) | adaptação imediata |
| Treino e execução | duas fases separadas; em produção o modelo não aprende mais | incremental, antes e/ou em produção |

O online é **mais rápido e barato**, e os dados chegam ao algoritmo **sequencialmente, um a um ou em pequenos grupos (mini-batches)**. O offline pode ser atualizado com dados novos, mas o fluxo é demorado porque exige novo treino. O slide 24 traz o alerta do online: **"Garbage in, garbage out!"**, ou seja, dado ruim entrando contamina o modelo que está aprendendo em produção.

## Problemas do aprendizado de máquina (slides 18, 19 e 36)

O slide 18 diz que o aprendizado de máquina "resolve muitos problemas, mas também cria novos", e o 19 cita o documentário *Coded Bias* (2020), sobre viés em sistemas de reconhecimento. O slide 36 lista os **principais desafios** em duas famílias:

- **Algoritmo ruim.**
- **Dado ruim:** quantidade insuficiente, dados **não representativos**, dados de **baixa qualidade**, **features irrelevantes**.

Esses itens voltam depois como *overfitting*, *vazamento de dados* ([[04 Estratégias para treino e teste]]), sensibilidade a atributos irrelevantes ([[03 KNN]]) e importância dos atributos ([[07 Árvores de Decisão]]).

## Baseado em instâncias x baseado em modelo (slides 31 a 35)

- **Baseado em instâncias** (slide 31): uma instância de teste é **comparada** a um conjunto de exemplos (treino); a análise é de **similaridade** (o quão semelhante a instância é da maioria). Exemplo: o k-nearest neighbors da [[03 KNN|próxima aula]].
- **Baseado em modelo** (slide 35): constrói-se um **modelo** que representa uma função das entradas para as saídas. Pode ser uma **superfície de separação** ou uma **função que se ajusta (fitting) aos dados**.

O slide 34 propõe um teste mental: *"se eu apagar os dados de treino, o seu modelo ainda sabe prever?"* Resposta: **no baseado em modelo, sim** (o que ficou foram os parâmetros); **no KNN, não** (o treino *é* o modelo, então apagar os dados apaga o modelo). A resposta é minha, o slide só pergunta *(complemento)*.

## Perguntas para você testar se entendeu

1. Um banco quer prever o valor da fatura do próximo mês: classificação ou regressão? E se quiser prever "pagará em dia ou não"?
2. Por que agrupar clientes sem rótulo ainda pode ajudar um modelo supervisionado?
3. Você apagaria o conjunto de treino de um KNN depois de treinar? E de uma regressão linear? Por quê?
4. O modelo de recomendação do TikTok é offline ou online? O que muda no risco de dado ruim?

## Referências

- Slide oficial: `Slides 2026.2/[CESAR School] - AM - Aula 02 - Aprendizado Supervisionado.pptx` (cópia em `~/Downloads`, lida em 2026-11-21).
- GÉRON, Aurélien. *Hands-On Machine Learning with Scikit-Learn, Keras, and TensorFlow*, 2ª ed., O'Reilly, 2019 — **Capítulo 1** (citado no slide).
- Complementos desta nota (marcados *(complemento)*): interpolação do preço da casa, previsão para a entrada 6, dicas de decisão e a resposta ao slide 34. **Não verificados online nesta sessão.**

---
**Próxima:** [[03 KNN]]
