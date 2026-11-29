**Anterior:** [[00 Índice AV2]]

# SQL Injection

*Fontes: slide 0x07 ("SQL Injection", 29 slides) e material externo, sempre rotulado à parte — não há transcrição de aula para este tópico nesta turma (o professor pulou SQLi/CSRF em 2026-10-18 para começar direto o bloco de corrupção de memória, e não há registro de que tenha voltado a eles depois). O slide em si é enxuto: boa parte das técnicas aparece só como título de slide seguido de "Hands on!", sem conteúdo escrito. Onde isso acontece, o texto desta nota vem do material externo indicado — PortSwigger (documentação oficial e os laboratórios que o próprio slide recomenda, já resolvidos pelo usuário), o pentest pessoal no AcademiPortal, e um artigo do blog Tempest/SideChannel. Nada aqui deve ser lido como "o professor disse", porque não há confirmação disso.*

## Onde isso se encaixa: injeção do lado do servidor

Como já visto em [[07 XSS]], falhas de injeção se dividem, no nível mais alto, em injeção do lado do cliente (o navegador executa o código injetado) e injeção do lado do servidor (o atacante manipula a geração de um código que o servidor executa). <mark style="background: #fff3a3;">SQL Injection é o exemplo clássico de injeção do lado do servidor: o código gerado e executado é uma consulta SQL.</mark> O slide lista outras variantes da mesma família — template, GraphQL, XPath, comando de sistema operacional, SMTP, XML, LDAP, NoSQL — todas compartilhando a mesma causa raiz: dado do usuário vira parte do código interpretado por outro componente.

## Como uma aplicação fala com um banco de dados

O slide monta o cenário antes de falar da falha: o navegador manda uma requisição HTTP para a aplicação (ex.: um POST de login); a aplicação, por sua vez, abre uma conexão própria com o servidor de banco de dados (numa porta típica, como 3306 do MySQL) e manda um comando SQL por esse canal, num protocolo específico do banco; o banco devolve um conjunto de resultados (result set); a aplicação usa esse resultado para montar a resposta HTTP (ex.: a página de boas-vindas, ou um cookie de sessão). <mark style="background: #fff3a3;">O ponto central é que existem dois canais de comunicação em série — cliente↔aplicação e aplicação↔banco — e a vulnerabilidade mora na fronteira entre os dois: o que a aplicação recebe do primeiro canal como dado vira, sem tratamento, parte do comando enviado no segundo canal.</mark>

## Definição

<mark style="background: #fff3a3;">SQL Injection consiste na possibilidade de injetar comandos SQL numa consulta executada contra um banco de dados relacional, a partir de uma aplicação web. Está normalmente associado à concatenação direta de parâmetros numa consulta SQL, em vez de tratá-los como dado.</mark>

## Subvertendo a lógica da aplicação: bypass de login

O exemplo mais citado é também o mais didático. Considere uma consulta de login montada por concatenação:

```sql
SELECT * FROM users WHERE username = 'wiener' AND password = 'bluecheese'
```

Se o atacante submeter o nome de usuário `administrator'--` com senha em branco, a consulta vira:

```sql
SELECT * FROM users WHERE username = 'administrator'--' AND password = ''
```

<mark style="background: #ffb3b3;">A aspa simples fecha a string que deveria conter só o nome de usuário, e -- é o indicador de comentário em SQL: tudo que vem depois é ignorado pelo interpretador. A checagem de senha nunca chega a ser avaliada — a consulta retorna o usuário administrator só pelo nome, e a aplicação autentica o atacante como se a senha estivesse certa.</mark> É a mesma lógica (fechar a string, inserir uma condição sempre verdadeira ou comentar o resto) que aparece em qualquer SQLi por concatenação, não só em login.

**Achado real (pentest próprio, AcademiPortal):** a vulnerabilidade V-03 documentou exatamente esse padrão nas rotas de login e registro — submeter `admin' OR '1'='1` como usuário, com senha qualquer, autenticava indevidamente. Classificada como CWE-89, severidade crítica, pela possibilidade de bypass de autenticação em massa.

## Extraindo dados ocultos

Em vez de uma condição booleana, a injeção pode comentar uma restrição que a aplicação usa para esconder dados. Exemplo clássico: uma consulta de catálogo que só mostra produtos já lançados:

```sql
SELECT * FROM products WHERE category = 'Gifts' AND released = 1
```

<mark style="background: #ffb3b3;">Submetendo Gifts'-- como categoria, a condição AND released = 1 é comentada, e a consulta passa a devolver produtos não lançados também.</mark> O mesmo raciocínio vale para parâmetros numéricos: uma prova de AV1 de 2023.1 (Q08) usa exatamente esse formato — um parâmetro id concatenado diretamente numa cláusula WHERE, sem aspas, onde 1 OR 1=1 faz a condição ser sempre verdadeira e devolve todos os registros da tabela, não só o pedido.

<mark style="background: #d9d9d9;">Atenção (material externo): se a mesma entrada alimentar mais de uma consulta na mesma requisição, uma condição como OR 1=1 que parecia inofensiva num SELECT pode acabar atingindo um UPDATE ou DELETE na mesma cadeia de execução, causando perda de dado por acidente.</mark>

## SQL Injection não se limita ao SELECT

<mark style="background: #ffb3b3;">Pegadinha provável: SQL Injection não é exclusivo de consultas de leitura. Pode ocorrer em INSERT (nos valores inseridos), em UPDATE (nos valores ou na cláusula WHERE), e até dentro de um SELECT, no nome de uma tabela/coluna ou numa cláusula ORDER BY.</mark> O gabarito de AV1 2026.1 testa isso de forma direta: a afirmação "SQL Injection pode afetar operações além de SELECT, incluindo UPDATE, DELETE e INSERT" é verdadeira.

## UNION-based: lendo dados de outra tabela

Quando a resposta da aplicação devolve o resultado da consulta, dá para usar o operador `UNION` do SQL para colar uma segunda consulta (de uma tabela diferente) ao resultado da primeira. <mark style="background: #fff3a3;">Para o UNION funcionar, a segunda consulta precisa ter o mesmo número de colunas da original, com tipos compatíveis — isso é regra da linguagem SQL, não um detalhe do ataque.</mark> Daí vem um processo em passos, confirmado tanto pela documentação oficial quanto pelos laboratórios resolvidos:

1. **Descobrir o número de colunas.** Duas formas equivalentes: ir incrementando um `ORDER BY` por um número de coluna até a consulta dar erro (o número anterior é o total de colunas), ou ir testando um `UNION SELECT` com uma quantidade crescente de valores `NULL` até a consulta parar de falhar — `NULL` é aceito por qualquer tipo de coluna, o que evita o problema de incompatibilidade de tipo nesta etapa.
2. **Descobrir que coluna aceita texto.** Com o número de colunas em mãos, substitui-se cada posição `NULL`, uma de cada vez, por uma string de teste; a posição que não gera erro é a que aceita texto — é nela que dados como usuário e senha poderão ser concatenados depois.
3. **Extrair o dado de outra tabela.** Com as colunas mapeadas, a segunda consulta do UNION busca da tabela desejada (ex.: `users`, com colunas `username`/`password`) e devolve o resultado concatenado na posição de texto já identificada.

<mark style="background: #d9d9d9;">Quando os nomes de tabela/coluna do alvo não são conhecidos de antemão, é possível descobri-los lendo tabelas padrão do próprio SGBD que listam metadados do banco (ex.: information_schema.tables) — mecanismo citado no material externo, sem confirmação de que entra no nível de detalhe da prova.</mark>

**Achado real (pentest próprio, AcademiPortal):** a vulnerabilidade V-04, no parâmetro de busca de disciplinas, permitia um UNION SELECT que trazia `id`, `username`, `password` e `email` de `users` junto com a listagem normal de cursos — exposição de credenciais via exfiltração direta no resultado.

## Error-based: quando a aplicação devolve o erro do banco

<mark style="background: #fff3a3;">Se a aplicação expõe a mensagem de erro do banco de dados na resposta, é possível desenhar uma injeção que force um erro cujo texto carrega o dado que se quer extrair.</mark> Duas formas comuns, ambas dependentes do SGBD usado: forçar uma função que falha ao tentar converter um tipo incompatível (ex.: converter um texto para inteiro), fazendo a mensagem de erro ecoar o valor que não coube na conversão; ou abusar de uma função que espera um formato específico (como XML/XPath) para embutir, no parâmetro mal-formado, uma subconsulta cujo resultado aparece na mensagem de erro gerada. Em ambos os casos, o que faz o ataque funcionar é a aplicação não tratar o erro — ele chega "cru" até a resposta.

## Blind SQL Injection: quando não há erro nem resultado visível

<mark style="background: #fff3a3;">Blind SQL Injection é quando a aplicação é vulnerável, mas a resposta não mostra nem o resultado da consulta nem a mensagem de erro do banco — a informação precisa ser inferida indiretamente, um bit de cada vez.</mark> Duas variantes:

- **Boolean-based.** A aplicação se comporta de um jeito quando a condição injetada é verdadeira (ex.: mostra "Welcome back") e de outro jeito quando é falsa (não mostra nada). Enviando repetidamente uma condição do tipo "o primeiro caractere da senha é maior que X" e observando qual resposta volta, dá para descobrir o valor exato de cada caractere — uma busca binária reduz bastante o número de tentativas necessárias, em vez de testar caractere por caractere do alfabeto inteiro.
- **Time-based.** Usada quando nem o resultado nem o comportamento da resposta mudam — a única diferença observável é o tempo. A condição injetada decide se uma função de atraso (ex.: um "dormir" controlado) é executada ou não; medindo quanto tempo a resposta demorou, dá para inferir se a condição era verdadeira, caractere por caractere, do mesmo jeito que no boolean-based.

<mark style="background: #d9d9d9;">Material externo, para completar o quadro sem aprofundar: existe ainda uma terceira família, out-of-band, usada quando nem resposta, nem erro, nem tempo variam — a extração usa um canal de rede separado (tipicamente uma consulta DNS) para vazar o dado pra fora. É mais avançada e depende de recursos específicos do SGBD; citada aqui só para registrar que existe, sem profundidade de prova.</mark>

**Achado real (pentest próprio, laboratórios PortSwigger resolvidos):** nos dois laboratórios de blind SQLi, a exploração seguiu exatamente esse roteiro — primeiro descobrir o tamanho da senha por busca binária, depois confirmar cada posição por comparação de caractere, usando a diferença de mensagem (boolean) ou de tempo de resposta (time-based) como sinal.

## Stacked queries (nota rápida)

<mark style="background: #d9d9d9;">Material externo: alguns SGBDs (como o SQL Server) permitem encadear uma segunda consulta separada por ponto e vírgula na mesma injeção. Isso não é universal — MySQL e Oracle, por exemplo, não suportam — e nem sempre o resultado da segunda consulta é devolvido pela aplicação, então costuma ser combinado com as técnicas acima.</mark>

## Como corrigir: Prepared Statements

<mark style="background: #fff3a3;">A correção central é usar consultas parametrizadas (prepared statements): a estrutura da consulta é definida e compilada separadamente dos dados, que entram só como valor através de um placeholder.</mark> Como a estrutura já está fixada antes de qualquer dado do usuário chegar, não existe mais como um valor de entrada alterar a lógica da consulta — ele é sempre tratado como dado, nunca como código. Um efeito colateral favorável: o banco pode reaproveitar o plano de execução já compilado em chamadas repetidas da mesma consulta, só trocando os valores, o que também ganha desempenho.

<mark style="background: #ffb3b3;">Limite importante: prepared statements só protegem pontos onde o dado do usuário é um valor. Quando a aplicação usa a entrada do usuário para decidir, por exemplo, qual coluna ou tabela usar num ORDER BY, isso não é um "valor" parametrizável — nesses casos a defesa é outra: uma allowlist que só aceita um conjunto fechado e conhecido de opções, nunca a string do usuário repassada direto.</mark>

## Onde isso já caiu

**AV1 2023.1, Q08 (dissertativa, sem gabarito oficial no material).** Código com um parâmetro `id` concatenado diretamente numa cláusula WHERE; pergunta qual técnica extrai dados e como corrigir. <mark style="background: #d9d9d9;">Resposta esperada, por dedução: a técnica é comentar a condição de filtro ou usar OR 1=1 pra forçar retorno de todos os registros (eventualmente evoluindo para UNION se a aplicação listar o resultado completo); a correção é prepared statements.</mark>

**AV1 2025.2, Q10 (V/F; uma alternativa errada anula a questão).** Gabarito oficial:
- A) "SQL Injection ocorre quando entradas do usuário são inseridas em comandos SQL sem validação/tratamento adequados, permitindo alterar a lógica da consulta" → **V**.
- B) "Só pode ser explorada se o servidor de banco de dados estiver acessível diretamente da Internet" → **F**: a exploração passa pela aplicação, não exige acesso direto ao banco.
- C) "Usar apenas autenticação de usuários é suficiente para impedir SQLi, mesmo com consultas por concatenação" → **F**.
- D) "Filtragem de entrada e escaping de caracteres especiais pode ajudar a reduzir a superfície [de ataque]" → **V** (ajuda, mas não é a correção central — ver prepared statements acima).
- E) "Prepared statements separam o comando dos dados, neutralizando o ataque" → **V**.

**AV1 2026.1, Q1 (V/F, respostas registradas no material).**
- 1) "O simples fato de um parâmetro esperar valor numérico elimina o risco de SQL Injection" → **F**: um parâmetro numérico concatenado sem aspas é igualmente injetável (ver exemplo do `id`/2023.1 acima).
- 2) "Uma aplicação pode estar vulnerável a SQL Injection mesmo que utilize autenticação robusta" → **V**: autenticação e tratamento de consulta são camadas independentes.
- 3) "SQL Injection depende necessariamente da utilização de banco de dados MySQL para ocorrer" → **F**: o problema é da camada de aplicação (concatenação), não de um SGBD específico.
- 4) "SQL Injection pode afetar operações além de SELECT, incluindo UPDATE, DELETE e INSERT" → **V**.
- 5) "SQL Injection ocorre quando dados controlados pelo usuário influenciam indevidamente a estrutura de uma consulta SQL executada pela aplicação" → **V** — é a definição central desta nota, só com outras palavras.

**Ver também [[07 XSS]]**, seção "XSS vs. CSRF", para a distinção entre SQL Injection (injeção do lado do servidor) e XSS/CSRF (do lado do cliente) cobrada em AV1 2023.1 Q07 e 2024.1 Q04.

---
**Próxima:** [[02 CSRF]]
