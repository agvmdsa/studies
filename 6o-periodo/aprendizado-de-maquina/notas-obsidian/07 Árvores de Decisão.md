**Anterior:** [[05 Avaliando modelos preditivos]] *(a Aula 06 ainda não tem nota nesta vault)* · **Próxima:** *(Aulas 08 a 13 ainda sem nota; a [[14 Ensemble Learning|Aula 14]] retoma as árvores)*

# Árvores de Decisão

A [[03 KNN|Aula 03]] aprendia **medindo distância**. Esta aula pergunta: *e se aprender fosse apenas fazer as perguntas certas?* (slides 2 e 3). Uma **árvore de decisão** é uma sequência de perguntas sobre os atributos (cada pergunta divide os dados em grupos) até chegar a uma resposta. O ponto central é **como escolher a melhor pergunta**: a que deixa os grupos mais **puros**. Para isso a aula apresenta duas medidas de impureza, **entropia** (com **ganho de informação**) e **Gini**. O arquivo tem 46 slides; muitas fórmulas estão em imagem. A capa diz "2026 | Agosto". Marco com *(complemento)* o que não está nos slides e com **erro de digitação do slide** o que encontrei de errado.

> [!warning] Esta é a aula da Q2 da prova (AV1 Parte 1)
> A Q2 da prova de 02/09 (alerta de enchente) pede: **construir a árvore completa com o coeficiente de Gini** e julgar quatro afirmações (V/F, alternativas A a E), **justificando cada uma com os cálculos**. Foi nesta questão que o professor escreveu "Não demonstrado como chegou a esta resposta!". Gabarito animado: [[aulas-html/av1/parte1/gabarito-av1-q2.html|gabarito-av1-q2.html]]; cálculo completo: [[aulas-html/av1/parte1/calculo-arvore-gini-completo.html|calculo-arvore-gini-completo.html]].

## O que é e vocabulário (slides 5 a 9)

<mark style="background:#b9f6ca">Técnica de aprendizado supervisionado para classificação e regressão; estrutura em árvore, onde cada nó interno representa uma decisão sobre um atributo e cada folha representa uma classe ou resultado</mark>. Não exige muita preparação de dados (por exemplo, **não precisa normalizar**; compare com o KNN).

| Termo | O que é (slide 7) |
|---|---|
| **Nó raiz** (*root*) | o primeiro nó de decisão |
| **Nó de decisão** (interno) | todo nó que se divide em filhos |
| **Nó folha** (*leaf*) | nó final, que não se divide mais; guarda a classe |
| **Galho / ramo** (*branch*) | cada seta de uma divisão |
| **Profundidade** | quantas decisões consecutivas são necessárias para chegar a uma predição |

O slide 9 mostra o Iris com uma árvore de profundidade 2 e outra de profundidade 5: árvores mais fundas separam mais, mas **memorizam** mais *(complemento: é o overfitting; veja abaixo)*. Para **contar nós** *(complemento)*: some a raiz, todos os nós internos e todas as folhas; o número de **folhas** é o de caixas finais. Na convenção usual a raiz tem profundidade 0.

## Construindo à mão: o exemplo "praticar esporte" (slides 11 a 17 e 45)

Dados do slide 11 (atributos: tempo, umidade, vento):

| Tempo | Umidade | Vento | Praticar esporte |
|---|---|---|---|
| Ensolarado | Alta | Fraco | Não |
| Ensolarado | Alta | Forte | Não |
| Nublado | Alta | Fraco | Sim |
| Chuvoso | Baixa | Fraco | Sim |
| Chuvoso | Alta | Forte | Não |

O slide 12 dá o algoritmo em quatro passos:

1. Qual atributo parece separar melhor "Sim" e "Não"?
2. Qual categoria já ficou **pura**?
3. Escolhemos o atributo que deixa os grupos mais organizados?
4. Para cada folha: se todos os exemplos são da mesma classe, associe essa classe à folha; senão **repita os passos 1 a 4**.

Aplicando (valores por Python, medindo a impureza que os slides ainda não usam neste exemplo; *complemento*): por **Tempo**, Ensolarado (2 exemplos, ambos Não) e Nublado (1 exemplo, Sim) ficam puros; só Chuvoso (Baixa/Fraco = Sim; Alta/Forte = Não) segue misturado. Então a raiz é **Tempo**, e dentro de Chuvoso divide-se por **Umidade** (Baixa → Sim, Alta → Não) **ou** por **Vento** (Fraco → Sim, Forte → Não): as duas separam perfeitamente (empate; a escolha entre elas é arbitrária).

| Atributo | Gini ponderado | Ganho de informação (entropia) |
|---|---|---|
| **Tempo** | **0,200** | **0,571** |
| Umidade | 0,300 | 0,322 |
| Vento | 0,267 | 0,420 |

(Gini da raiz $=0{,}48$; entropia da raiz $=0{,}971$.) Os dois critérios elegem **Tempo**.

> [!note] "Isso significa que Tempo é o atributo mais importante?" (slides 15 e 16)
> O slide responde com cautela: a **importância** de um atributo está ligada ao quanto ele contribui para organizar os dados **ao longo da árvore**: atributos usados **perto da raiz** afetam mais exemplos; atributos que **aparecem várias vezes** influenciam várias decisões; atributos que deixam grupos mais **puros** têm maior relevância. Estar na raiz é um bom indício, mas não prova sozinho. *(complemento: no sklearn, `feature_importances_` soma a queda de impureza que cada atributo produz, ponderada pelo número de amostras.)*

## Construindo com um exemplo maior: spam (slides 19, 20 e 26)

Dez e-mails com atributos *Palavras-chave* (contém / não contém), *Links externos* (sim / não) e *Domínio* (novo / antigo) e o rótulo *Spam* (1 ou 0). **5 são spam e 5 não** (slide 22). O slide 20 mostra a árvore resultante e testa o exemplo "contém; links externos: sim; domínio: novo", que cai em **Spam** (Contém → Links externos = Sim → Spam). A árvore tem **Palavras-chave** na raiz; o ramo "Contém" ($[1,4]$: 1 não spam, 4 spam) divide por **Links externos**, e o ramo "Não contém" ($[4,1]$) divide por **Domínio**. As folhas são todas **puras** (entropia 0).

## Impureza (slides 21 a 23)

<mark style="background:#b9f6ca">Um conjunto é puro quando todos os exemplos são da mesma classe. A árvore de decisão procura decisões que deixem os grupos puros</mark>. Com duas classes, $p_1$ é a **proporção da classe positiva**: $p_1=\dfrac{\text{nº de exemplos positivos}}{\text{nº de exemplos totais}}$. O slide 22: com 5 spam em 10, $p_1=0{,}5$, a **máxima impureza possível**; com 100% de uma classe, o conjunto é **puro**.

## Entropia (slides 24 a 30)

$$H(S) = -\sum_{i=1}^{c} p_i \log_2 (p_i)$$

| Símbolo | De onde pegar |
|---|---|
| $S$ | o conjunto de exemplos **do nó** que você está medindo |
| $c$ | número de classes (2 em spam/não spam) |
| $p_i$ | proporção da classe $i$ no nó: **(nº de exemplos da classe $i$) ÷ (total de exemplos do nó)** |
| $\log_2$ | logaritmo **na base 2** (na calculadora: $\log_2 x=\ln x/\ln 2$) |

Propriedades do slide: a curva **começa em 0, sobe até 1 (em $p_1=0{,}5$) e volta a 0**; e $0\le H(S)\le\log_2(c)$.

**Passo a passo:** (1) conte os exemplos de cada classe no nó; (2) divida cada contagem pelo total do nó para obter $p_i$; (3) calcule $p_i\log_2 p_i$ para cada classe (se $p_i=0$, o termo vale 0); (4) some e **troque o sinal**.

**Exemplos do slide 25 / figura:** $p_1=2/6=0{,}33\Rightarrow H=0{,}92$; $p_1=5/6=0{,}83\Rightarrow H=0{,}65$; $p_1=5/10=0{,}5\Rightarrow H=1$. Exemplo completo: $H(2/6)=-(\tfrac13\log_2\tfrac13+\tfrac23\log_2\tfrac23)=0{,}9183$.

> [!tip] Atalhos para provas (complemento)
> $H=0$ para um nó puro; $H=1$ para $p_1=0{,}5$. Valores úteis: $H(0{,}2)=H(0{,}8)=0{,}722$; $H(1/3)=0{,}918$; $H(1/4)=0{,}811$. Memorize-os para não depender do log na hora da prova.

**Exercício dos slides 26 a 30 (Palavras-chave):** todo o conjunto: 5 spam, 5 não: $p_1=0{,}5\Rightarrow H=1$. Ramo **Contém** (5 exemplos, 4 spam): $p_1=0{,}8\Rightarrow H=0{,}72$. Ramo **Não contém** (5 exemplos, 1 spam): $p_1=0{,}2\Rightarrow H=0{,}72$.

## Ganho de informação (slides 31 a 34)

> *"Informação não é o que você sabe, é o quanto de dúvida você consegue eliminar."*

$$\text{Gain}(S,A)=H(S)-\sum_{v}\frac{|S_v|}{|S|}\,H(S_v)$$

| Símbolo | De onde pegar |
|---|---|
| $H(S)$ | entropia do nó **antes** da divisão (o pai) |
| $A$ | o atributo candidato à divisão |
| $S_v$ | o subconjunto de exemplos com o valor $v$ do atributo (cada ramo) |
| $|S_v|,\ |S|$ | número de exemplos do ramo, e do pai |
| $\dfrac{|S_v|}{|S|}$ | o **peso** do ramo (fração dos exemplos que foi para ele) |
| $H(S_v)$ | entropia **do ramo** |

**Regra:** escolhemos o atributo com **maior ganho**; depois repetimos o mesmo processo, **recursivamente**, em cada subconjunto (slide 34).

**Passo a passo:** (1) $H(S)$ do pai; (2) para cada ramo, $H(S_v)$; (3) multiplique cada $H(S_v)$ pelo peso $|S_v|/|S|$ e **some** (a entropia média ponderada depois da divisão); (4) subtraia do $H(S)$.

| Atributo | Ramos (exemplos; spam) | Entropia ponderada | **Ganho** |
|---|---|---|---|
| **Palavras-chave** | Contém (5; 4), Não contém (5; 1) | 0,722 | **0,278** |
| Domínio | Antigo (6; 2), Novo (4; 3) | 0,876 | 0,125 |
| Links externos | Não (3; 1), Sim (7; 4) | 0,965 | 0,035 |

Conta de Palavras-chave (slide 35): $H(0{,}5)-\left(\tfrac{5}{10}H(0{,}8)+\tfrac{5}{10}H(0{,}2)\right)=1-(0{,}5\cdot0{,}72+0{,}5\cdot0{,}72)=0{,}28$. **Palavras-chave tem o maior ganho e vira a raiz**, como na árvore do slide 20. (Os slides arredondam as entropias a 2 casas; o ganho exato é 0,278.)

> [!bug] Erro de digitação do slide
> **Slide 33:** o cálculo do **Domínio** (4 exemplos "Novo" com $p_1=3/4$ e 6 "Antigo" com $p_1=2/6$, entropias 0,81 e 0,92) termina escrevendo "$H(0{,}5)-\left(\tfrac4{10}H(0{,}57)+\tfrac6{10}H(0{,}33)\right)=0{,}12$". O correto é $H(0{,}\mathbf{75})$ no primeiro termo (o 0,57 é a proporção do atributo **Links externos**, calculada no mesmo slide). O resultado 0,12 só fecha com 0,81: $1-(0{,}4\cdot0{,}81+0{,}6\cdot0{,}92)=0{,}124$.

## Coeficiente de Gini (slides 35 a 40)

$$\text{Gini}(S)=1-\sum_{i=1}^{C} p_i^{\,2}$$

<mark style="background:#b9f6ca">Mede o grau de mistura de classes em um nó: quanto mais puro, menor o Gini</mark>. Na construção, calculamos o Gini de cada divisão e escolhemos a que gera a **menor impureza média ponderada**. O slide dá a fórmula da **divisão** para dois ramos (esquerda e direita):

$$\text{Gini}_{\text{divisão}}=\frac{n_{esq}}{n}\cdot\text{Gini}_{esq}+\frac{n_{dir}}{n}\cdot\text{Gini}_{dir}$$

| Símbolo | De onde pegar |
|---|---|
| $p_i$ | proporção da classe $i$ **no nó**: (nº da classe $i$) ÷ (total do nó) |
| $C$ | número de classes |
| $n$ | número de exemplos do **pai** (o nó antes da divisão) |
| $n_{esq},\,n_{dir}$ | exemplos que foram para cada filho |
| $\text{Gini}_{esq},\,\text{Gini}_{dir}$ | Gini de cada filho (calculado pela primeira fórmula, com os $p_i$ **do filho**) |

*(complemento)* Com mais de dois ramos (um atributo de 3 valores, como o **Nível do Rio** da Q2), a fórmula **generaliza** somando um termo por ramo: $\text{Gini}_{div}=\sum_v \frac{n_v}{n}\,\text{Gini}_v$. O slide só escreve o caso de dois ramos.

**Passo a passo:** (1) Gini do pai (os $p_i$ do pai); (2) para cada atributo candidato, separe os exemplos pelos valores e calcule o Gini de **cada ramo**; (3) pondere pelo tamanho do ramo e some; (4) **escolha o atributo com menor Gini ponderado** (equivalente a maior $\Delta\text{Gini}=\text{Gini}_{pai}-\text{Gini}_{div}$); (5) repita em cada ramo **impuro**; ramo puro vira folha.

**Exemplo do slide 36 a 40 (spam, Palavras-chave):** $\text{Gini}(S)=1-(0{,}5^2+0{,}5^2)=0{,}5$. Cada ramo: $p(1)=0{,}8,\ p(0)=0{,}2\Rightarrow\text{Gini}=1-(0{,}64+0{,}04)=0{,}32$. Ponderado: $\tfrac5{10}\cdot0{,}32+\tfrac5{10}\cdot0{,}32=0{,}32$. $\Delta\text{Gini}=0{,}5-0{,}32=0{,}18$.

| Atributo | Gini ponderado | $\Delta$Gini |
|---|---|---|
| **Palavras-chave** | **0,320** | **0,180** |
| Domínio | 0,417 | 0,083 |
| Links externos | 0,476 | 0,024 |

> [!warning] Erros típicos no Gini
> - Esquecer de **ponderar** pelo tamanho do ramo (média simples dos Ginis).
> - Calcular $p_i$ com o total do **dataset inteiro** em vez do total **do nó**.
> - Esquecer de **subtrair de 1** (isso dá a soma dos quadrados, que é a "pureza").
> - Escolher o **maior** Gini ponderado (escolhe-se o **menor**) ou o **menor** ganho.
> - Dividir de novo um nó que já é puro.

## Entropia x Gini (slide 41)

"Geralmente a árvore construída com entropia ou Gini é muito parecida."

| | Entropia | Gini |
|---|---|---|
| Base | teoria da informação | probabilidade de erro de classificação aleatória |
| Sensibilidade | **mais sensível** a mudanças próximas de 0,5 | computacionalmente mais simples (sem log) |
| Máximo, 2 classes *(complemento)* | 1 | 0,5 |

Em prova, **use o critério que o enunciado pede** (a Q2 pede Gini) e não misture os números dos dois.

## Superfície de decisão e overfitting (slides 42 e 43)

O espaço é **particionado em regiões retangulares** (hiper-retângulos) e cada região corresponde a uma **folha**. Cada nível novo adiciona um corte. **Árvores mais profundas produzem superfícies mais fragmentadas e complexas.** *(complemento: uma árvore sem limite cresce até as folhas serem puras e **memoriza o ruído do treino** (overfitting). As formas de impedir são limitar a **profundidade máxima**, exigir um **mínimo de exemplos** para dividir, ou exigir uma **queda mínima** de impureza.)*

> [!info] Profundidade limitada: o que a folha prevê? (complemento)
> Quando a árvore para antes de ficar pura, a folha prevê a **classe majoritária** dos exemplos que caíram nela. Isso é o que decide a afirmativa IV da Q2 ("com profundidade 1, a classificação de todos os exemplos permaneceria inalterada?").

## Vantagens (slide 44)

Fáceis de interpretar; explicáveis para não técnicos; funcionam para **classificação e regressão**; são a **base de modelos mais avançados** (Random Forest, Boosting; veja a [[14 Ensemble Learning|Aula 14]]).

## Aplicação à Q2 da prova (resumo, verificado por Python com frações exatas)

Tabela da Q2 (Nível do Rio, Chuva Recente → Emitir alerta?): Alto/Forte/Não; Alto/Fraca/Sim; Médio/Forte/Sim; Médio/Fraca/Sim; Baixo/Forte/Não; Baixo/Fraca/Sim.

1. **Gini da raiz:** 4 Sim e 2 Não em 6: $1-\left(\tfrac49+\tfrac19\right)=\tfrac49\approx0{,}444$.
2. **Por Chuva:** Forte (3 exemplos: Não, Sim, Não) tem Gini $4/9$; Fraca (3 exemplos, todos Sim) tem Gini 0. Ponderado: $\tfrac36\cdot\tfrac49+\tfrac36\cdot0=\tfrac29\approx0{,}222$.
3. **Por Nível:** Alto (Não, Sim) $=0{,}5$; Médio (Sim, Sim) $=0$; Baixo (Não, Sim) $=0{,}5$. Ponderado: $\tfrac26\cdot0{,}5+0+\tfrac26\cdot0{,}5=\tfrac13\approx0{,}333$.
4. **Chuva ganha** (0,222 < 0,333): é a raiz. **Chuva Fraca** é folha pura "Sim". **Chuva Forte** (Gini 0,444) ainda é impuro: divide por **Nível**: Alto → Não, Médio → Sim, Baixo → Não, todos puros.
5. **Contagem:** raiz + Chuva Fraca + Chuva Forte + 3 folhas de Nível = **6 nós, 4 folhas**.

Afirmativas: **I** (cinco nós, três folhas): **F**. **II** (algum nó interno impuro antes de dividir): **V** (Chuva Forte, 0,444). **III** (Chuva Fraca → Sim): **V**. **IV** (profundidade 1 não altera a classificação): **F** (Chuva Forte vira folha "Não" por maioria, 2 de 3; o exemplo Médio/Forte/Sim passa a ser classificado errado). Sequência **F-V-V-F = alternativa E**.

> [!warning] Divisão múltipla x binária: só a múltipla fecha com as alternativas
> Se Chuva Forte fosse dividida em **dois** ramos ({Médio} contra {Alto, Baixo}), a árvore teria 5 nós e 3 folhas, a afirmativa I viraria V e a sequência seria **V-V-V-F**, que **não existe** entre as alternativas A a E. Logo a prova pressupõe **divisão múltipla** por Nível. Em prova, escreva na resposta qual divisão você adotou. Para um atributo de 3 valores, a fórmula do slide (esq/dir) é o caso de 2 ramos; a ponderada é a soma por ramo.

## Material interativo desta aula

Em `aulas-html/`:

- [[aulas-html/av1/parte1/calculo-arvore-gini-completo.html|calculo-arvore-gini-completo.html]] — o cálculo completo de Gini (e entropia/ganho), com a tabela "fórmula → de onde pegar cada termo"
- [[aulas-html/av1/parte1/gabarito-av1-q2.html|gabarito-av1-q2.html]] — gabarito animado da Q2 da prova
- Lições por conceito (uma por assunto): [[aulas-html/av1/parte1/conceito-arvore-estrutura.html|estrutura da árvore (nós, folhas, profundidade)]], [[aulas-html/av1/parte1/conceito-arvore-impureza-gini.html|impureza e Gini]], [[aulas-html/av1/parte1/conceito-arvore-entropia-ganho.html|entropia e ganho de informação]]

Para o uso das árvores em regressão: `arvore-regressao-mse.html` e `animacao-arvore-regressao.html` (já existentes).

## Perguntas para você testar se entendeu

1. Um nó com 3 spam e 3 não spam: qual a entropia? E o Gini? Esse nó é puro?
2. Dois atributos dão Gini ponderado 0,25 e 0,31. Qual vira a raiz? Por quê?
3. Por que a árvore não precisa de normalização, e o KNN precisa?
4. Uma árvore com folhas todas puras no treino sempre é boa? Por quê?

## Referências

- Slide oficial: `Slides 2026.2/[CESAR School] - AM - Aula 07 - Árvores de Decisão.pptx` (cópia em `~/Downloads`, lida em 2026-11-21; há três arquivos idênticos "(1)" e "(2)"). As fórmulas de entropia, ganho e Gini, e as contas dos slides 25, 33, 35 e 36 a 40, foram lidas das **imagens** do arquivo.
- GÉRON, Aurélien. *Hands-On Machine Learning with Scikit-Learn, Keras, and TensorFlow*, 2ª ed., O'Reilly, 2019 — **Capítulo 6** (citado no slide).
- Complementos (marcados *(complemento)*): árvore do exemplo de esporte medida por Gini/entropia, atalhos de entropia, generalização do Gini a vários ramos, critérios de parada e overfitting, importância via `feature_importances_`, a análise da Q2. Todos os números foram recalculados por Python com frações exatas. **Não verificado online nesta sessão.**

---
**Próxima:** *(a definir; a [[14 Ensemble Learning|Aula 14]] usa árvores como base de Random Forest e Boosting)*
