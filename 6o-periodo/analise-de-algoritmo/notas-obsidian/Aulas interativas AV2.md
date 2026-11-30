# Aulas interativas AV2

Páginas HTML na pasta `aulas-html/` (abrir no navegador; precisam de internet para carregar React e Tailwind). Comece por `aulas-html/index.html`.

## Aula 14 · Busca Exaustiva ([[14 Busca Exaustiva]])
- `conceito-busca-o-que-e.html`
- `conceito-busca-subconjuntos.html` (gerador de folhas 2ⁿ)
- `conceito-busca-permutacoes.html` (gerador de n!; o passo 4 mostra o vetor p visualmente: posições v, marcadores p com cadeado, o elemento testado e a opção de remover p[i] = 0 para ver o erro)
- `conceito-busca-backtracking.html` (N rainhas passo a passo)
- `conceito-busca-poda.html` (contador de chamadas com e sem poda)
- `conceito-busca-meet-middle.html` (2ⁿ x 2^(n/2))

## Aula 16 · Gulosos ([[16 Algoritmos Gulosos]])
- `conceito-guloso-o-que-e.html` (troco: guloso x ótimo, receita em 4 passos)
- `conceito-guloso-funcao-objetivo.html` (3 regras de palestras, passo a passo com 11 palestras e tabela da propriedade gulosa)
- `conceito-guloso-troca.html` (troca visual: termina mais cedo x mais curta)
- `conceito-guloso-caminhao.html` (caminhão elétrico: mais distante x maior carga)

## Aula 17 · Programação Dinâmica ([[17 Programação Dinâmica]])
- `conceito-pd-o-que-e.html` (árvore do Fibonacci com e sem memoização)
- `conceito-pd-pilha-recursao.html` (pilha de chamadas, árvore de recursão e dicionário passo a passo; tabular sem pilha; limite de recursão)
- `conceito-pd-fibonacci.html` (memoização como caderno interativo, ordem de preenchimento da tabular, redução de espaço de Θ(n) para Θ(1) com a, b e t passo a passo, receita de uma PD)
- `conceito-pd-soma-subconjunto.html` (matriz dp[i][x] célula a célula, os dois sentidos do laço lado a lado, memoização com contagem de estados)
- `conceito-pd-mochila.html` (matriz d[i][w] com reconstrução dos itens, leitura do vetor antigo x novo, por que o guloso falha)

## Treino e prova (a Q1 agora é dissertativa sobre pseudocódigo)
- `dissertativa-pseudocodigo.html` (roteiro de 5 perguntas, exemplo resolvido) ([[Simulado AV2 - Resolvido]], [[Checklist de revisão AV2]])
- `treino-vf-av2.html` (15 afirmações V/F)
- `simulado-av2.html` (simulado do professor, com a Q1 adaptada para dissertativa)
- `simulado-av2-b.html` (mochila 0/1, permutações, guloso)
- `simulado-av2-c.html` (troco, N rainhas, memoização x tabular)
- `simulado-av2-d.html` (seleção de palestras, PD)
- `simulado-av2-e.html` (soma de subconjuntos, Fibonacci, busca exaustiva)
- `cheatsheet-av2.html`

## Simulados grandes de Busca Exaustiva
Misturam múltipla escolha (marque X), V/F item a item, V/F com combinação (letra), resposta numérica (rastreio e contagem de chamadas) e análise de algoritmo dissertativa, com correção automática e rubrica.
- `simulado-busca-subconjuntos.html` (GEN)
- `simulado-busca-permutacoes.html` (PERM e vetor p)
- `simulado-busca-backtracking.html` (N rainhas)
- `simulado-busca-poda.html`
- `simulado-busca-meet-middle.html`
- `simulado-busca-completo.html` (todos os conceitos)

## Simulados grandes por assunto da AV2 (Busca Exaustiva, Gulosos e PD)
- `simulado-guloso.html` (16 questões)
- `simulado-pd.html` (18 questões)
- `simulado-av2-completo.html` (49 questões, os três assuntos)

## Comparação
- `comparacao-tecnicas.html` (força bruta x guloso x PD: mesmo problema resolvido, custos com LaTeX e como reconhecer cada uma)

## Provas modelo (formato suposto da AV2: 6 questões, 10 pontos)
Quatro questões de 2 pontos (três dissertativas sobre pseudocódigo e um V/F) e duas de 1 ponto. A divisão de pontos é uma suposição.
- `prova-modelo-1.html`
- `prova-modelo-2.html`
- `prova-modelo-3.html`
- `prova-modelo-4.html`

## Provas anteriores e treino dissertativo
- `prova-anterior-av1.html`: duas versões da AV1 (filtro de Bloom e HashSet) com a resposta de cada questão. Arquivos em `provas-anteriores/`. Resumo em [[Provas anteriores]].
- `treino-dissertativo-1.html` a `treino-dissertativo-7.html`: cenários em que algo foi mal implementado ou ficou lento (busca exaustiva, gulosos e PD); você explica a causa e propõe a correção, com resposta modelo e rubrica. 37 questões no total (sem pseudocódigo).
- `pseudocodigo-dissertativo-1.html` a `pseudocodigo-dissertativo-7.html`: 21 questões no estilo do professor. Cada uma traz um cenário e um pseudocódigo com um defeito (soma recalculada em cada folha, busca linear no lugar do vetor p, poda com números negativos, meet in the middle com laços aninhados, ordenação por início, troco guloso, caminhão que para no primeiro posto, mochila gulosa, memoização que recria o dicionário, soma com laço crescente, troco inicializado com 0, matriz com t gigante). Você explica a causa, a complexidade ou resultado esperado x observado e a correção.
- Defeitos de pseudocódigo nos simulados 5 a 7: teste de ataque só de coluna (24 em vez de 2 soluções), parada em k == n (perde o último elemento), meet in the middle com metades desiguais, comparação `>` no lugar de `≥`, caminhão que reutiliza o posto, troco com `if` no lugar de `while`, memoização com chave só no resto, mochila com laços invertidos e Fibonacci de espaço constante com atribuição na ordem errada.

## Gabarito por questão
Em todos os simulados (e no treino V/F) cada questão tem o botão "Mostrar gabarito desta questão". Se o gabarito for aberto antes de responder, a questão não pontua (as dissertativas continuam com a autocorreção pela rubrica); se for aberto depois de responder, a pontuação é mantida.

## Simulado só de objetivas
- `simulado-objetivo-20.html`: 20 questões objetivas (múltipla escolha, V/F e V/F com combinação), 0,5 ponto cada, soma 10. Questões 1 a 7: busca exaustiva; 8 a 13: gulosos; 14 a 20: programação dinâmica. Inclui questões com pseudocódigo (complexidade do GEN-SOMA, mochila com laço crescente, troco inicializado com 0).

## Algoritmos dos slides (estilo da questão do filtro de Bloom)
Só os algoritmos com pseudocódigo explícito nos slides: GEN, PERM (Aula 14) e FIB, FIB-MEMOIZADO, FIB-BOTTOM-UP (Aula 17).
- `slides-algoritmos-analise.html`: lição com o pseudocódigo de cada um, como executa, custo de tempo e espaço e uma tabela de falhas (sintoma, causa, correção). Inclui a questão do filtro de Bloom como modelo de resposta (propriedade, causa, números, correção).
- `slides-estilo-bloom-1.html` (GEN e PERM, 6 cenários) e `slides-estilo-bloom-2.html` (Fibonacci, 5 cenários): dissertativas no estilo da prova, com resposta modelo e rubrica.
- Gulosos, N rainhas, poda e meet in the middle não têm pseudocódigo nos slides; o professor deve trazer o pseudocódigo na prova.

## Só conteúdo dos slides
A prova usa apenas o que foi trabalhado nos slides (nas provas anteriores o professor não menciona "slides" no enunciado e cobra algoritmos que estão explícitos neles, como o Insertion-Sort e o filtro de Bloom, com o pseudocódigo dentro da questão). Por isso, nos simulados com várias questões, as questões baseadas em **atividades** (mochila, troco, caminhão elétrico, escadas, soma de subconjunto em PD) ficam **escondidas por padrão** pelo botão "Só conteúdo dos slides". Dá para mostrá-las clicando no botão. As lições de atividades têm o rótulo "(atividade)" na barra lateral.
