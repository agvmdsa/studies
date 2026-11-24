# Primeiro simulado completo: 4,00/7,50 nas objetivas — gaps em Teorema Mestre e corretude vs. complexidade

Usuário completou o `simulado-01-todos-topicos.html` pela primeira vez (26/09/2026). Acertou 100% em Complexidade (Q1), Ordenação (Q2) e Strings (Q7) — domínio sólido nesses três. Errou Q4 (Árvores), Q5 (Recursividade) e Q6 (Grafos); deixou Q8 e Q9 em branco.

**Gap mais importante (Q3, Busca):** respondeu que violar a pré-condição de ordenação da busca binária só piora a complexidade (O(log n) → O(n)), sem perceber que o problema real é de **corretude** (o algoritmo pode devolver resultado errado, não só mais lento). Registrado como padrão novo no cheat-sheet (item 5 do "meta-padrão das pegadinhas"): violar pré-condição pode ser sobre corretude, não só velocidade.

**Gap técnico (Q5, Recursividade):** inverteu os dois itens sobre Teorema Mestre — não soube que T(n)=8T(n/2)+O(n²) cai no caso 3 (O(n³)), e achou que Hoare-Select se encaixa nas premissas do teorema (na verdade não, por ter só 1 chamada recursiva). Como ele já tinha discutido esse assunto corretamente em conversa anterior, é provável erro por pressa/tempo, não desconhecimento — vale uma segunda rodada focada só nisso antes de assumir lacuna de conteúdo.

**Erros pontuais (Q4, Q6):** confundiu travessia com pilha explícita (não é fila) com travessia em nível — exatamente a pegadinha já mapeada na seção 4 do cheat-sheet, mas errou sob pressão de tempo real. Em Q6, errou 1 de 3 itens sobre matriz de adjacência simétrica.

**Como aplicar:** próxima sessão de revisão focar em (1) reler Teorema Mestre com calma, sem cronômetro, (2) fazer um segundo simulado variando a ordem/redação das perguntas de Árvores e Grafos pra testar se o erro foi pressa ou lacuna real, (3) insistir pra completar Q8/Q9 mesmo que dissertativa, já que ficaram em branco.
