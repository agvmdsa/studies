# Checklist de revisão — AV2

Marque o que já revisou. Cada item é algo que preciso explicar de cabeça: o que é, por que existe, qual a pegadinha de prova. Detalhe em cada nota. Itens marcados com (prova) vêm das AV2 anteriores e ainda precisam de confirmação em aula.

## [[01 SQL Injection]]
- [ ] Definição: dado do usuário concatenado numa consulta SQL, sem tratamento
- [ ] Taxonomia: injeção do lado do servidor (SQL, template, GraphQL, XPath, comando de SO, SMTP, XML, LDAP, NoSQL)
- [ ] Mecanismo de subversão de login: aspa fecha a string, `--` comenta o resto (ex.: `administrator'--`)
- [ ] Pegadinha: não é exclusivo de SELECT — afeta INSERT, UPDATE, DELETE também
- [ ] Pegadinha: parâmetro numérico sem aspas é igualmente injetável
- [ ] UNION-based: mesmo número de colunas e tipos compatíveis; descobrir colunas (ORDER BY ou NULL), achar coluna de texto, extrair de outra tabela
- [ ] Error-based: aproveitar mensagem de erro verbosa do banco pra vazar dado
- [ ] Blind: boolean-based (diferença de resposta) e time-based (diferença de tempo), ambos com extração caractere a caractere
- [ ] Correção: prepared statements (estrutura compilada separada do dado); allowlist quando o dado define identificador (tabela/coluna), não valor
- [ ] Pegadinha (prova): SQLi não exige acesso direto ao banco pela internet — passa pela aplicação

## [[02 CSRF]]
- [ ] Definição: servidor confia no navegador autenticado; ação disparada sem consentimento da vítima
- [ ] Mecanismo: cookie é anexado pelo domínio de destino da requisição, não pela origem de quem a disparou
- [ ] Pegadinha: CSRF clássico é cego — a Same-Origin Policy impede o atacante de ler a resposta
- [ ] GET (zero interação) × POST (precisa de auto-submit via JS); SameSite=Lax (padrão atual) já mitiga boa parte do CSRF via POST
- [ ] Correção: token anti-CSRF (per-session × per-page); funciona porque o atacante não consegue ler a página pra descobrir o token
- [ ] CSRF ≠ CORS: CSRF é sobre impedir execução, CORS é sobre permitir leitura entre origens
- [ ] Pegadinha: HttpOnly não protege contra CSRF (protege contra leitura via JS/XSS, não contra o navegador anexar o cookie)
- [ ] Defesas que não funcionam: cookie "anti-CSRF", múltiplos passos, token só em POST, token não amarrado à sessão, token reutilizável
- [ ] Pegadinha (prova): se há XSS, a defesa de token cai (o script lê o token direto do DOM) — ver [[07 XSS]]

## [[03 Memory Corruption, Pilha e x86]]
- [ ] Definição de memory corruption e que é uma classe de falhas
    - [ ] Stack-based buffer overflow, use-after-free, integer overflow, format string
    - [ ] Todas nascem de erro de programação (verificação ausente ou manipulação incorreta da memória)
- [ ] Por que existe em C/C++ e não em linguagens memory safe
    - [ ] A linguagem delega a checagem ao programador em troca de desempenho
    - [ ] Go e Rust são memory safe por padrão, mas permitem blocos unsafe
    - [ ] Pegadinha (prova): dá para escrever código seguro em C com boas práticas
    - [ ] Pegadinha (prova): não é falha de SQL/web, não serve só para DoS e pode ser remota
- [ ] Buffer overflow: dado copiado excede o espaço reservado (analogia do copo)
- [ ] Páginas de memória e MMU: isolamento lógico entre programas
- [ ] Layout x86 de 32 bits: Kernel, Stack, Heap, BSS, Data, Text
    - [ ] Kernel é um programa com privilégio mais alto; User Land × Kernel Land
    - [ ] Heap como região ≠ heap como estrutura de dados
- [ ] Pilha: LIFO, cresce para endereços menores, guarda locais, parâmetros e endereço de retorno
- [ ] Registradores EIP, ESP e EBP
    - [ ] Pegadinha: registradores são da CPU, não ficam na memória RAM
- [ ] PUSH, POP, CALL, RET e LEAVE: o que cada um faz
    - [ ] Pegadinha: CALL faz duas coisas (empilha o retorno e muda o EIP)
- [ ] Stack frame, prólogo e epílogo
    - [ ] Prólogo aloca; epílogo desfaz e devolve o controle
    - [ ] Pegadinha (prova): mexem na pilha, nunca na heap
    - [ ] Pegadinha (prova): o prólogo roda depois do call, na função chamada
    - [ ] Prólogo e epílogo não são opcionais: sem eles a chamada de função não funciona
    - [ ] Parâmetros passam pela pilha OU por registrador — não é sempre a pilha
    - [ ] Biblioteca dinâmica fica entre heap e stack; estática é copiada para o Text
    - [ ] Liberar/desalocar memória não a apaga; sobra lixo de chamadas anteriores
- [ ] Padrões de prova sobre memory corruption
    - [ ] Não exige alterar byte sensível; efeito retardado; não determinismo
    - [ ] Corromper variável de estado muda a lógica sem desviar fluxo
    - [ ] ASLR + DEP + canário juntos não garantem invulnerabilidade

## [[04 Stack Overflow, Shellcode e ret2libc]]
- [ ] Mecanismo: o buffer enche para endereços maiores e atinge o EBP salvo e depois o endereço de retorno
- [ ] Controlar o endereço de retorno é controlar o EIP (AAAA sobrescreve o retorno → SIGSEGV prova o controle)
- [ ] Pegadinha: stack overflow (esgotamento por recursão) ≠ stack-based buffer overflow
- [ ] Shellcode: opcodes de código de máquina, não comandos bash
    - [ ] Construção: programa em assembly + extração dos opcodes + injeção
- [ ] ret2libc: reutiliza código legítimo da libc, sem injetar código
    - [ ] Contorna pilha não executável (DEP/NX)
- [ ] Correção: evitar funções sem checagem de tamanho; mitigações ASLR, canário e pilha não executável
    - [ ] Pegadinha (prova): evitar gets() não basta
    - [ ] Pegadinha (prova): nenhuma mitigação sozinha elimina o problema
    - [ ] Pegadinha: `strcpy` não é proibida, precisa de garantia de tamanho
- [ ] NOP sled: tolerância à imprecisão do endereço de retorno, não é truque mágico
- [ ] NX/DEP: página de pilha marcada não executável; impede executar ali, não impede desviar o EIP
- [ ] ret2libc contorna NX/DEP reaproveitando função já carregada (a libc está sempre no processo)
- [ ] ROP/gadgets: generalização do ret2libc para qualquer trecho de código já existente
- [ ] Canário: valor sentinela entre locais e retorno, checado no epílogo
    - [ ] Pegadinha: se o atacante lê o valor por outro meio, pode reescrevê-lo e passar pela checagem
- [ ] ASLR: muda a base, não a estrutura interna/distância relativa
    - [ ] Pegadinha (prova): um vazamento de endereço (leak) permite recalcular as demais posições — ASLR não é eficaz contra isso
- [ ] Mitigações atuam em conjunto; cada uma isolada tem contorno conhecido

## [[05 Integer Overflow e Wraparound]]
- [ ] Inteiros em C: unsigned × signed, faixas, complemento de 2
- [ ] Os três comportamentos do C: bem definido, definido pela implementação, indefinido
    - [ ] Pegadinha (prova): `char` sem modificador NÃO é signed por definição do padrão — é a implementação que escolhe
- [ ] Pegadinha central: unsigned nunca tem overflow, tem wraparound (bem definido, módulo máximo+1)
- [ ] Signed que estoura é undefined behavior; "wraparound silencioso" é comum mas não garantido
- [ ] Conversão explícita × implícita
- [ ] Promoção de inteiros: tipos menores que int viram int — na OPERAÇÃO, nunca na atribuição; não muda o tipo da variável
    - [ ] Pegadinha: intermediário guardado num tipo menor pode estourar mesmo a expressão original não estourando
- [ ] Rank de conversão e conversões aritméticas usuais
    - [ ] Exemplo: comparar int −1 com unsigned 1 dá resultado contraintuitivo
    - [ ] Não precisa decorar as regras de conversão, só saber que existem
- [ ] Que falhas isso viabiliza e como corrigir
    - [ ] Checar o limite antes da operação, não depois (depois, o wraparound já aconteceu)

## [[06 Format String]]
- [ ] Definição: dado do usuário usado como format string
- [ ] Funções variádicas: exigem ao menos 1 argumento fixo; quem chama informa quantidade e tipo
- [ ] Anatomia da format string e o que é o conversion specifier (único campo obrigatório)
    - [ ] `printf` sabe a quantidade pela contagem de `%` e o tipo pelo specifier
- [ ] Por que `%s` sem argumentos quebra o programa
- [ ] O que importa é o PRIMEIRO argumento ser controlado pelo atacante, não os demais
- [ ] Impactos: vazamento de memória, escrita, execução de código, subversão de ASLR e canário
    - [ ] `%x` vaza dados da pilha (prefira a `%s`, que pode seguir ponteiro e dar segfault); `%n` escreve a contagem de caracteres em um endereço
    - [ ] Leak de format string pode revelar o canário (reescrito intacto depois) e o offset para contornar o ASLR
- [ ] Correção: format string sempre literal, dado do usuário como argumento
    - [ ] Pegadinha (prova): ASLR não elimina o problema, o próprio vazamento revela endereços
    - [ ] Pegadinha (prova): não é só leitura, também permite escrita

## [[07 Heap Overflow]]
- [ ] Heap overflow ≠ esgotar o heap (faltar memória)
- [ ] Por que o heap tem várias primitivas de exploração (arbitrary write, pointer overwrite, vtable hijack, UAF, double free), ao contrário do alvo único da pilha
- [ ] "Heap" é só o nome da região de memória; não confundir com a estrutura de dados heap
- [ ] Existem vários heap allocators (ptmalloc, jemalloc, tcmalloc, scudo...) — não há um layout de metadado universal
- [ ] malloc (não inicializa), calloc (inicializa com zero), realloc (redimensiona preservando dados), free (não apaga o conteúdo, só marca a região como livre)
- [ ] O que pode ser corrompido: dado de uso e, dependendo do alocador, metadados de controle
- [ ] Contraste com a pilha: não há alvo único como o endereço de retorno
- [ ] Corrupção pode não quebrar o programa na hora (efeito só aparece quando o dado for usado)
- [ ] Mesma causa raiz do stack overflow: falta de checagem de tamanho ao copiar
- [ ] Ligação dinâmica × estática, em alto nível
- [ ] GOT/PLT: camada indireta porque o endereço real só existe em tempo de execução
    - [ ] Pegadinha: essa indireção é o que permite ASLR e ligação dinâmica coexistirem sem quebrar as chamadas
- [ ] RELRO: resolve tudo antes do `main` e torna a tabela só leitura (Partial × Full, sem detalhe confirmado)
- [ ] Use-after-free: usar um ponteiro para memória já liberada; `free` não apaga o dado, então uma alocação seguinte pode reocupar o mesmo endereço
    - [ ] Correção: `ptr = NULL` logo depois de `free(ptr)`
    - [ ] Pendente: UAF, double free e vtable hijack têm só lastro de slide, nenhuma confirmação de aula desta turma

---
Índice: [[00 Índice AV2]]
