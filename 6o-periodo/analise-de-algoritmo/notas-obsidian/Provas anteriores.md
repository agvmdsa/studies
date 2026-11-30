# Provas anteriores

Arquivos em `provas-anteriores/` (inclui o simulado da AV2 do professor: `av2-simulado.pdf` e a figura da Q3, `av2-simulado-q3-arvore-gen.png`). Versão interativa, com resposta para cada questão: `aulas-html/prova-anterior-av1.html`.

## O que dá para aprender com o formato
- Prova de 1h, nota máxima 8,0.
- **Q1 (3 pts):** dissertativa. Nas duas versões, é um **cenário** em que algo foi mal implementado ou degradou, e o aluno explica o impacto ou a causa e o que fazer (HashSet com `hashCode` constante; filtro de Bloom que ficou lento).
- **Q2 e Q3 (1,5 pt cada):** V/F com combinação em letra (A a E), sobre um pseudocódigo ou uma figura.
- **Q4 (2 pts):** quatro afirmações V/F de 0,5 cada.
- Na AV2 a Q1 vira dissertativa sobre um **pseudocódigo** dado pelo professor, mas o estilo "explique a causa e proponha a correção" deve continuar. Treino: `aulas-html/treino-dissertativo-1.html` a `4.html`.

## Como o professor monta a dissertativa (análise das duas provas)
Padrão que se repete nas duas Q1:
1. **Cenário real** (backend Java, aplicação web) em que algo funcionava e passou a degradar ou a dar resultado inesperado.
2. **Um elemento concreto** que causa o problema: um trecho de código (`hashCode` que retorna 1) ou uma propriedade da estrutura (o filtro de Bloom tem memória fixa).
3. **A pergunta pede três coisas:** (a) a explicação da causa; (b) a complexidade **esperada x observada** (no HashSet) ou o que fazer para recuperar o desempenho (no Bloom); (c) a correção.
4. A resposta boa liga a causa a uma **propriedade** da estrutura (colisões viram lista; falsos positivos crescem com o preenchimento) e dá números.

Na AV2 ele disse que dará um **pseudocódigo** e a questão será dissertativa sobre ele. A previsão é o mesmo padrão, com um algoritmo de busca exaustiva, guloso ou PD no lugar da estrutura de dados. Treino: `aulas-html/pseudocodigo-dissertativo-1.html` a `4.html`.

## AV1, versão com filtro de Bloom (fotos)
Arquivos: `av1-versao-bloom-pagina-1.jpeg`, `-2.jpeg`, `-3.jpeg`.

**Q1 (3 pts).** Uma aplicação web usa filtro de Bloom para acelerar a verificação de nome de usuário já em uso. Nas primeiras semanas a resposta levava poucos milissegundos. Com o tempo a resposta ficou consideravelmente mais lenta, sugerindo que uma estrutura menos eficiente também estava sendo consultada. Qual a explicação e o que fazer para voltar ao desempenho esperado?
- Resposta: o filtro tem **memória fixa** (m bits). A cada nome inserido mais bits viram 1, então a **taxa de falsos positivos sobe**. Um "provavelmente existe" precisa ser confirmado na estrutura lenta (banco de dados); com o vetor saturado, quase toda consulta cai nessa confirmação. Para corrigir: **reconstruir o filtro com mais bits** (m maior) e k adequado para o número atual de nomes, reinserindo todos; assim a taxa de falsos positivos volta a ser baixa. O filtro nunca dá falso negativo.

**Q2 (1,5 pt).** Insertion-Sort: (1) o melhor caso ocorre quando o laço interno faz zero iterações, e para isso A[j] > chave deve ser verdadeiro na primeira vez; (2) o pior caso ocorre com o vetor já ordenado crescente; (3) espaço O(n); (4) tempo O(log n). Opções: A) V F V F, B) V V V V, C) V V F F, D) F F F F, E) F V F V.
- Resposta: **D) F F F F.** (1) falso: para zero iterações o teste deve ser **falso**; (2) falso: o pior caso é o vetor em ordem decrescente; (3) falso: espaço O(1); (4) falso: tempo O(n²) no pior caso (O(n) no melhor).

**Q3 (1,5 pt).** Árvore de prefixo (trie) com nós comuns (azul) e terminais (verde): (1) com a entrada CAS e sem limite, retorna CASA e CASARÃO; (2) com a entrada CAS, 13 nós são avaliados no total; (3) com a entrada E, nenhum elemento é sugerido.
- A foto não mostra a árvore inteira, então **não consegui confirmar** os itens 1 e 2. Na foto, os itens 1 e 3 estão marcados V à caneta.

**Q4 (2 pts).** Heaps: (1) inserções são proporcionais à altura e têm custo O(n log n); (2) a consulta do menor elemento em heap mínima pode ser O(log n) em casos extremos; (3) a remoção do menor elemento tem custo O(1); (4) em heap mínima o pai é sempre menor que os filhos e o filho da esquerda é menor que o da direita.
- Respostas: (1) **F** (uma inserção é O(log n), proporcional à altura; O(n log n) seria para n inserções; a redação é ambígua); (2) **F** (consultar o mínimo é O(1), a raiz); (3) **F** (remoção é O(log n), por causa do reajuste); (4) **F** (não há ordem entre irmãos, e o pai é menor ou igual).

## AV1, versão com HashSet (PDF)
Arquivo: `av1-versao-hashset.pdf` (o mesmo `AV1-C-TRD.pdf` da raiz).

**Q1 (3 pts).** `hashCode` da classe CPF retorna sempre 1. Impacto na inserção e consulta em um HashSet e complexidade esperada x observada.
- Resposta: todas as chaves colidem no mesmo balde, que vira uma lista com n elementos. Esperado: O(1) em média. Observado: **O(n)** para inserção (para verificar duplicata) e consulta.

**Q2.** Counting-Sort: (1) tempo O(n+k); (2) espaço O(k); (3) não é estável. Resposta: **E) V F F** (espaço O(n+k); é estável porque o último passo percorre de trás para frente).

**Q3.** T1 (raiz, esquerda, direita), T2 (esquerda, direita, raiz), T3 (fila): (1) T1 é em ordem; (2) T2 é pré-ordem; (3) T3 é em nível. Resposta: **B) F F V** (T1 é pré-ordem; T2 é pós-ordem).

**Q4.** Busca em strings: (1) o ingênuo é O(n); (2) KMP pré-processa o padrão; (3) Boyer-Moore usa uma única tabela como o KMP; (4) KMP casa da direita para a esquerda. Respostas: **F V F F** (o ingênuo é O(n·m); Boyer-Moore usa duas tabelas; o KMP compara da esquerda para a direita).

Relacionado: [[NOTES]], [[RESOURCES]], [[Simulado AV2 - Resolvido]].

## Simulado da AV2 (do professor)
Arquivos: `av2-simulado.pdf` e `av2-simulado-q3-arvore-gen.png`. Respostas completas em [[Simulado AV2 - Resolvido]].
- Q1 (3 pts): soma de subconjunto (no simulado pedia código; na AV2 virou dissertativa sobre pseudocódigo).
- Q2 (1,5 pt): PD, resposta **D) F F F**.
- Q3 (1,5 pt): árvore do GEN (n = 3), resposta **E) F V V**.
- Q4 (2 pts): força bruta, respostas **V, F, F, F**.
