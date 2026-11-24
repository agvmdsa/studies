## Resolução das Questões da AV02-2024.2

### Questão 01: Prólogo e Epílogo em Assembly x86
*   **Tópicos:** [[Prólogo e Epílogo]], Stack Frame, Assembly x86.

#### Justificativas:
*   **A) FALSO:** O prólogo e epílogo gerenciam a **Stack (Pilha)**, não a Heap. A Heap é gerenciada por `malloc`/`free`.
*   **B) FALSO:** O prólogo **aloca** o stack frame na pilha, não na heap.
*   **C) FALSO:** O prólogo **aloca** o espaço (ex: `sub esp, X`), o epílogo é quem desaloca.
*   **D) VERDADEIRO:** O epílogo restaura os registradores (`EBP`, `ESP`) para que o stack frame da função que terminou seja "esquecido" e o controle volte à chamadora.
*   **E) FALSO:** O prólogo é a **primeira parte da função chamada**, executada *após* o `call`.

![[av02-2024-2.pdf#page=1&rect=71,364,541,521|av02-2024-2, p.1]]

---

### Questão 02: Corrupção de Memória
*   **Tópicos:** [[Resumo#Memory Corruption]], Segurança de Software.

#### Justificativas:
*   **A) FALSO:** Injeção SQL é uma falha de aplicação/banco de dados, não de corrupção de memória (que lida com RAM/binários).
*   **B) FALSO:** Podem permitir execução de código (RCE), não apenas DoS.
*   **C) FALSO:** Podem ser exploradas remotamente (ex: via rede em um serviço vulnerável).
*   **D) VERDADEIRO:** Definição clássica: permitem modificar a memória de forma não intencional. Ver [[Resumo Slides#Stack Overflow]].
*   **E) FALSO:** Ocorrem principalmente em linguagens **não memory-safe** como C/C++. Linguagens interpretadas costumam ter proteções nativas.

![[av02-2024-2.pdf#page=1&rect=71,191,545,361|av02-2024-2, p.1]]

---

### Questão 03: Stack-Based Buffer Overflow
*   **Tópicos:** [[Resumo Slides#Stack Overflow]], [[Resumo#Stack-Based Buffer Overflow]].

#### Justificativas:
*   **A) FALSO:** Não basta evitar `gets()`; qualquer manipulação incorreta de buffers (mesmo com `fgets` se o tamanho for errado) pode causar overflow.
*   **B) VERDADEIRO:** Ao sobrescrever o endereço de retorno, o atacante controla o `EIP`.
*   **C) VERDADEIRO:** Alvos comuns: [[shellcode]] na stack ou técnicas como [[Resumo#DEP/NX (Data Execution Prevention / No-Execute)|ret2libc]].
*   **D) VERDADEIRO:** A pilha (stack) é a região afetada.
*   **E) FALSO:** O que a alternativa descreve é um *Stack Exhaustion* (recursão infinita), não um *Buffer Overflow* (escrita fora do limite).

![[av02-2024-2.pdf#page=1&rect=72,84,544,187|av02-2024-2, p.1]]
![[av02-2024-2.pdf#page=2&rect=75,667,543,726|av02-2024-2, p.2]]

---

### Questão 04: Shellcode
*   **Tópicos:** [[shellcode]], Opcodes, Exploração.

#### Justificativas:
*   **A) VERDADEIRO:** Shellcode é código de máquina (opcodes) injetado para ganhar uma shell.
*   **B) FALSO:** É código de máquina binário, não script bash.
*   **C) FALSO:** É executado diretamente pela CPU após o desvio do `EIP`.
*   **D) FALSO:** Assunto fundamental da disciplina.
*   **E) FALSO:** Canários mitigam a *escrita* do endereço de retorno, mas "compilação estática de canários" não é um termo técnico padrão para mitigar a execução de shellcode em si (isso seria o [[Resumo#DEP/NX (Data Execution Prevention / No-Execute)|DEP/NX]]).

![[av02-2024-2.pdf#page=2&rect=71,477,544,662|av02-2024-2, p.2]]

---

### Questão 05: Correções e Mitigações
*   **Tópicos:** [[Resumo#Mitigações]], ASLR, DEP, Canários.

#### Justificativas:
*   **A) VERDADEIRO:** C/C++ (non memory-safe) são as principais linguagens vulneráveis.
*   **B) VERDADEIRO:** Funções sem checagem de tamanho são vetores primários.
*   **C) FALSO:** São proteções que dificultam, mas **não são suficientes** (ex: podem ser burladas por Memory Leaks ou ROP). Ver [[Resumo#ASLR: Address Space Layout Randomization|Limitações do ASLR]].
*   **D) FALSO:** Continua sendo um problema crítico em sistemas modernos.
*   **E) FALSO:** O ASLR sozinho pode ser mitigado se o atacante vazar um endereço de memória.

![[av02-2024-2.pdf#page=2&rect=68,249,546,476|av02-2024-2, p.2]]

---
![[av02-2024-2.pdf]]
