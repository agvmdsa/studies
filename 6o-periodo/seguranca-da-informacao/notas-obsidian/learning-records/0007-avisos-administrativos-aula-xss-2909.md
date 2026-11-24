# Avisos administrativos da aula de XSS (29/09) — peso da nota, aviso sobre LLM na prática, filosofia de "pegadinha"

Extraído de `transcripts/raw/0007-aula-2909-xss.md`. Conteúdo não-técnico mas diretamente acionável — principalmente o aviso sobre relatórios gerados por LLM, que é relevante pra quando a avaliação prática (a aplicação vulnerável) for liberada.

## Composição da nota da disciplina

- **Prova (AV1): 60%**
- **Exercícios: 20%**
- **Avaliação prática: 20%** — uma aplicação web que o próprio professor deixa vulnerável de propósito; o aluno precisa encontrar e documentar as falhas. Prevista para ser liberada numa quinta-feira (a mais próxima da aula de 29/09).

## ⚠️ Aviso direto sobre uso de LLM na avaliação prática — relevante pro workflow deste assistente

O professor relatou o caso de um aluno de turma anterior que, ao responder "o que acontece quando você clica no link", escreveu uma resposta de **45 páginas** — claramente gerada por LLM (ele rodou um detector, resultado "95%"). Reação: "eu não vou ler... não é possível escrever 45 páginas sobre o que acontece quando você clica num link." Ele reclama especificamente do estilo de escrita de LLM ("fica um texto ridículo... cafona... parece evangélico").

**Consequência anunciada:** ele vai **penalizar relatórios longos/com estilo de LLM óbvio** na correção da prática — mecanismo descrito: ele mesmo gera (com LLM) uma versão "gabarito" extensa pra comparar, mas mesmo penalizando não zera a nota, "pra não piorar" ainda mais quem pelo menos tentou.

**Como aplicar:** quando a avaliação prática (a aplicação vulnerável) for liberada e o usuário pedir ajuda para documentar os achados, **NÃO escrever relatório longo/prolixo no estilo típico de LLM**. Seguir o modelo que já está estabelecido nesta vault em `06 Controle de acesso.md` (achados objetivos, CWE, PoC direto, recomendação em 1-2 frases) — curto, direto, sem enrolação, sem tom "evangélico". Ver também [[downloads-seguranca-material-pessoal]] — o usuário já tem um relatório de pentest anterior próprio (AcademiPortal, V-01 a V-17) que é exatamente o estilo certo de se seguir: direto, técnico, sem prosa inflada.

## Filosofia de "pegadinha de prova" (ele nega que exista, com ressalva)

Ele nega fazer questões **deliberadamente** ambíguas — mas admite que, sendo humano, ocasionalmente escreve algo mal formulado sem querer (já ocorreu uma vez; a questão foi anulada nesse caso, por ser ambiguidade genuinamente forte).

**Regra de ouro que ele dá pra não cair em "pegadinha" auto-inflingida:** adotar a interpretação **razoável**, nunca caçar o caso extremo (corner case) pra invalidar uma afirmação clara. Analogia usada: *"Se eu soltar uma bola de metal, ela cairá com aceleração de 9,8 m/s². V ou F?"* — a leitura correta assume Terra por padrão; contestar com "mas você não disse que era na Terra, e em Vênus não seria assim" é exatamente o tipo de raciocínio que ele classifica como contraproducente ("processo de emburrecimento que você faz com o seu próprio eu").

**Como aplicar:** ao revisar questões de V/F nos simulados de treino (ou ao escrever novas), sempre assumir a leitura mais razoável de uma afirmação, e não hesitar em marcar V/F com base nisso — não ficar procurando exceção pra evitar responder. Isso vale tanto para o usuário estudando quanto para mim ao escrever gabarito de questões novas: não escrever afirmações pensando em ambiguidade proposital, mas também não ter medo de afirmações "óbvias" por medo de uma exceção teórica improvável.

## Confirmação de sequência de tópicos

SQL Injection e CSRF são os próximos assuntos (nessa ordem) — confirmado explicitamente em aula. Não entram na prova atual (que cobre até XSS), mas serão ensinados mesmo assim ("não dá pra fazer uma disciplina de segurança web sem passar por eles").
