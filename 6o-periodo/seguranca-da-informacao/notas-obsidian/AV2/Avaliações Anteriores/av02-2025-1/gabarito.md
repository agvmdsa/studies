## Resolução das Questões da AV02-2025.1

### Questão 03: Corrupção de Memória
*   **Tópicos:** [[Resumo#Memory Corruption]], [[Prólogo e Epílogo]], Paginação.

#### Justificativas Técnicas:
*   **(V) Paginação e Isolamento:** Em SOs modernos, a MMU utiliza paginação para isolar processos. Um programa A não acessa a memória do programa B diretamente.
*   **(V) Stack Frame:** O espaço na pilha reservado para uma função é o *stack frame*, gerenciado pelo [[Prólogo e Epílogo#O Prólogo de Função|Prólogo]] e [[Prólogo e Epílogo#O Epílogo de Função|Epílogo]].
*   **(V) Linguagem C e Memory Safety:** C não é *memory safe* (sem bounds checking), permitindo redirecionar fluxo ou executar [[shellcode]].
*   **(V) Linguagens de Alto Nível:** Java, Python, etc., possuem gerenciamento automático e checagens que evitam corrupção direta de memória.
*   **(F) Escrever código seguro em C:** É possível escrever código seguro em C utilizando boas práticas e evitando funções inseguras (ex: usar `strncpy` em vez de `strcpy`).

![[av02-2025-1.pdf#page=2&rect=71,427,552,720|av02-2025-1, p.2]]

---

### Questão 04: Stack-Based Buffer Overflow
*   **Tópicos:** [[Resumo Slides#Stack Overflow]], [[shellcode]], [[Resumo#DEP/NX (Data Execution Prevention / No-Execute)|ret2libc]].

#### Justificativas Técnicas:
*   **(F) Stack vs Heap:** O que a questão descreve é o esgotamento da pilha (stack exhaustion). O *Buffer Overflow* é a escrita além dos limites de um buffer.
*   **(F) Shellcode:** Não são comandos bash, mas sim **opcodes** (código de máquina). Ver [[shellcode#1. O que é um Shellcode?]].
*   **(V) Return-to-LibC (ret2libc):** Técnica que contorna o DEP/NX ao saltar para funções legítimas da `libc` (ex: `system`). Ver [[shellcode#3. Como Contornar o DEP/NX: A Técnica Return-to-LibC]].
*   **(F) Proteções Infalíveis:** Proteções como ASLR e Canários dificultam, mas não tornam a exploração impossível.
*   **(V) Definição de Overflow:** A vulnerabilidade consiste em corromper o endereço de retorno (Saved EIP) para desviar o fluxo. Ver [[Prólogo e Epílogo#Sobrescrita do Endereço de Retorno (Saved EIP)]].

![[av02-2025-1.pdf#page=2&rect=71,205,554,424|av02-2025-1, p.2]]
---
![[av02-2025-1.pdf]]
