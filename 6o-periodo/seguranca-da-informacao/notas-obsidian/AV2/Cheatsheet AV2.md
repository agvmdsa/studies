# Cheat-Sheet — AV2 (SQLi, CSRF, Corrupção de Memória)

Documento de referência cruzada, no mesmo espírito do `Cheat-Sheet Comparativo.md` de Análise de Algoritmos: junta em tabelas o que está espalhado nas 7 notas, porque a prova testa reconhecer qual propriedade pertence a qual técnica/conceito, com pegadinha no absoluto ("sempre", "nunca", "basta", "elimina", "impossível"). Cada seção linka de volta pra nota completa. Prova é conceitual — nada aqui precisa de debugger, endereço ou payload decorado.

## 0. A pegadinha mais recorrente de todas

**Nenhuma mitigação, sozinha, elimina a classe de bug.** ASLR, DEP/NX, canário, SameSite, token anti-CSRF, prepared statements — cada uma fecha uma via de exploração específica, não a vulnerabilidade de origem. Toda afirmação do tipo "X impede completamente Y" ou "X é suficiente para prevenir Y" é candidata forte a falsa.

## 1. SQL Injection — ver [[01 SQL Injection]]

| Técnica | Quando usar | Mecanismo |
|---|---|---|
| Subversão de login | Consulta de autenticação por concatenação | Aspa fecha a string, `--` comenta o resto da consulta (`administrator'--`) |
| Extração de dado oculto | Filtro numa cláusula WHERE | Comentar a restrição ou forçar condição sempre verdadeira (`OR 1=1`) |
| UNION-based | Resposta devolve o resultado da consulta | Igualar nº de colunas (ORDER BY ou padding com NULL) → achar coluna de texto → UNION SELECT de outra tabela |
| Error-based | Aplicação expõe erro do banco | Forçar erro (conversão de tipo incompatível, função mal-formada) cujo texto carrega o dado |
| Blind boolean-based | Sem erro nem resultado visível, mas resposta muda | Condição injetada muda o comportamento (ex.: mensagem aparece/some); busca binária por caractere |
| Blind time-based | Nem resposta muda | Condição decide se uma função de atraso roda; mede-se o tempo de resposta |
| Out-of-band | Nem resposta, nem erro, nem tempo variam | Canal de rede separado (DNS) — citado só pra registrar que existe |

**Pegadinha central:** SQLi não é exclusivo de SELECT (afeta INSERT/UPDATE/DELETE), não exige parâmetro de texto (numérico sem aspas é igualmente injetável), e não exige acesso direto ao banco pela internet (passa pela aplicação). **Correção:** prepared statements (estrutura compilada separada do dado — nunca vira código); allowlist quando o dado define um identificador (tabela/coluna), porque isso não é parametrizável.

## 2. CSRF — ver [[02 CSRF]]

| Conceito | Resposta rápida |
|---|---|
| Causa raiz | Servidor confia no navegador autenticado; não confirma intenção, só sessão válida |
| Por que o cookie vai junto | Anexado pelo domínio de **destino** da requisição, não pela origem de quem a disparou |
| GET vs. POST | GET: `<img>`, zero interação. POST: form oculto + auto-submit via JS |
| SameSite=Lax (padrão atual) | Já bloqueia cookie em POST cross-site; não bloqueia toda navegação GET de nível superior |
| Token anti-CSRF | Funciona porque o atacante não consegue *ler* a página legítima pra descobrir o valor (Same-Origin Policy) |
| Per-session × per-page | Per-session: reusável se vazar uma vez. Per-page: mais robusto, token novo a cada carregamento |
| CSRF × CORS | CSRF = impedir **execução** sem consentimento. CORS = permitir ou não **leitura** entre origens — problemas diferentes |
| XSS quebra o token | Se há XSS, o script lê o token direto do DOM e monta a requisição via `fetch()` — a premissa do token cai |

**Pegadinha central:** HttpOnly não protege contra CSRF (protege contra leitura via JS, não contra o navegador anexar o cookie). Defesas que **não** funcionam: cookie "anti-CSRF" (usa exatamente os cookies legítimos), múltiplos passos, token só validado em POST, token não amarrado à sessão, token reutilizável/previsível.

## 3. Memory Corruption — fundamentos — ver [[03 Memory Corruption, Pilha e x86]]

| Registrador/instrução | Papel |
|---|---|
| EIP | Próxima instrução a executar — controlar o EIP é o objetivo de todo exploit de fluxo |
| ESP | Topo da pilha |
| EBP | Base do frame atual — referência fixa porque não há garantia de onde o ESP termina ao fim da função |
| CALL | Empilha o endereço de retorno **e** muda o EIP (duas coisas, não uma) |
| RET | Lê o topo da pilha e salta pra lá |
| PUSH / POP | Empilha / desempilha um valor |
| LEAVE | `mov esp,ebp` + `pop ebp` — desfaz o prólogo antes do RET |

**Pegadinha central:** registradores são da CPU, nunca ficam na RAM. Prólogo/epílogo não são opcionais (sem eles a chamada não funciona) e mexem só na pilha, nunca na heap. Parâmetros passam pela pilha **ou** por registrador — não é sempre a pilha. Memory safety é propriedade do **modelo da linguagem** (Go/Rust checam em tempo de compilação/runtime), não de "não ser interpretada" — e `unsafe` desliga a garantia só naquele trecho.

## 4. Stack Overflow, Shellcode, ret2libc — mitigações — ver [[04 Stack Overflow, Shellcode e ret2libc]]

| Mitigação | O que faz | Como é contornada |
|---|---|---|
| NX / DEP | Marca a pilha como não executável | Não impede desviar o EIP, só impede executar a partir dali → leva ao ret2libc/ROP |
| ASLR | Muda a base do processo/bibliotecas a cada execução; distância relativa interna não muda | Um vazamento de endereço (leak) permite recalcular todas as posições |
| Canário | Valor sentinela entre locais e retorno, checado no epílogo | Se o atacante lê o valor por outro meio (ex.: format string), reescreve-o intacto |

**Shellcode** = sequência de opcodes de código de máquina (nunca bash/Python); precisa ser injetado onde o programa aceita entrada, tipicamente a pilha. **NOP sled** tolera imprecisão no endereço de retorno — não é mágica, é só margem de erro. **ret2libc** reaproveita uma função já carregada na libc (ex.: abrir um programa) passando o parâmetro desejado, sem precisar injetar código — por isso sobrevive ao NX/DEP. **ROP/gadgets** generalizam essa ideia pra qualquer trecho de código já existente no processo. **Correção:** funções que recebem o tamanho do destino (`fgets`, `snprintf`, `strncat`) — `strcpy` não é proibida, só exige garantia prévia de tamanho.

## 5. Integer Overflow — ver [[05 Integer Overflow e Wraparound]]

| Tipo de comportamento | Exemplo |
|---|---|
| Bem definido | unsigned que "estoura" → reduzido módulo (máximo+1): wraparound, nunca overflow |
| Definido pela implementação | `char` sem modificador ser signed ou unsigned — **não** é sempre signed por padrão |
| Indefinido (UB) | signed que estoura na soma/subtração/multiplicação |

**Pegadinha central:** unsigned **nunca** tem overflow (tem wraparound, que é bem definido); signed que estoura é UB, e o "wraparound silencioso" que a maioria dos compiladores faz não é garantido pelo padrão. **Promoção de inteiros** acontece na operação (nunca na atribuição) e não muda o tipo da variável — um valor intermediário guardado num tipo menor pode estourar mesmo que a expressão original não estourasse. **Correção:** checar o limite **antes** da operação — checar depois já viu o valor "consertado" pelo wraparound.

## 6. Format String — ver [[06 Format String]]

| Specifier | Efeito |
|---|---|
| `%s` | Lê uma string (segue ponteiro — pode dar segfault) |
| `%x` | Lê um inteiro em hexadecimal — usado pra vazar dado da pilha sem seguir ponteiro |
| `%n` | **Escreve** a contagem de caracteres impressos até ali num endereço — único specifier que grava |
| width (ex.: `%500d`) | Força um mínimo de caracteres impressos — usado pra controlar o valor que o `%n` grava |

**Pegadinha central:** o que importa é o **primeiro argumento** (a própria format string) estar sob controle do atacante — não os argumentos seguintes. Função variádica exige ≥1 argumento fixo; é a contagem de `%` e o conversion specifier que dizem à função quantos argumentos ler e de que tipo. Um leak de format string pode revelar o canário (lido e depois reescrito intacto) e o offset pra contornar o ASLR. **Correção:** format string sempre literal; dado do usuário só como argumento, nunca como a própria format string.

## 7. Heap Overflow — ver [[07 Heap Overflow]]

| Primitiva | O que é |
|---|---|
| Arbitrary write | Escrita em endereço escolhido pelo atacante |
| Pointer overwrite | Sobrescrever o ponteiro de um objeto vizinho |
| Vtable hijack | Sobrescrever ponteiro de tabela virtual (C++) pra desviar execução |
| Use-after-free | Usar um ponteiro pra memória já liberada |
| Double free | Liberar o mesmo bloco mais de uma vez |

| Função | Efeito |
|---|---|
| `malloc(size)` | Aloca sem inicializar — conteúdo é lixo residual |
| `calloc(n, size)` | Aloca e zera tudo |
| `realloc(ptr, size)` | Redimensiona preservando o conteúdo existente (até o menor dos dois tamanhos) |
| `free(ptr)` | Desaloca mas **não apaga o conteúdo** — só marca a região como reutilizável |

**Pegadinha central:** heap overflow ≠ esgotar o heap (faltar memória são coisas diferentes). Não há alvo único como o endereço de retorno da pilha — por isso existem várias primitivas, e a exploração depende de como cada programa organiza suas estruturas. **GOT/PLT**: indireção que existe porque o endereço real só é conhecido em runtime — é o que permite ASLR e ligação dinâmica conviverem. **RELRO**: resolve tudo antes do `main` e torna a GOT só leitura. **UAF**: como `free` não apaga o dado, uma alocação seguinte pode reocupar o mesmo endereço; correção é `ptr = NULL` logo depois do `free`.

---
Índice: [[00 Índice AV2]] • Checklist: [[Checklist de revisão AV2]]
