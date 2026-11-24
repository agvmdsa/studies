## Gabarito AV02-2025.2 com Citações das Aulas

Este documento contém a resolução da AV02-2025.2, fundamentada com citações literais extraídas dos slides das aulas.

---

### Questão 01: Fundamentos de Corrupção de Memória

*   **Tópicos:** Memory Corruption, Memory Layout, Desvios Lógicos.
*   **Referência:** `0x09-stack-overflow.pdf`, p. 3; `0x12-heap-overflow.pdf`, p. 32.

> "Vulnerabilidades de corrupção de memória (memory corruption) são falhas de segurança em software que permitem a um adversário modificar ou corromper a memória de um programa de computador de maneira não intencional." (`0x09`, p. 3)

> "Diferente do que ocorre com o stack overflow, existem várias outras formas de abusar de memory corruption na heap que não envolvem endereços de retorno. Ex: alterar ponteiros de dados, ponteiros de funções, vtables, etc." (`0x12`, p. 32)

---

### Questão 02: Dinâmica de Heap Overflow e Use After Free

*   **Tópicos:** Heap Allocator, Metadados, Use-After-Free.
*   **Referência:** `0x12-heap-overflow.pdf`, p. 24, 37.

> "Os chunks de memória na heap contêm metadados (como o tamanho do chunk) que são usados pelo gerenciador de memória. Se um atacante transbordar um buffer na heap, ele pode corromper esses metadados, o que pode levar a um controle arbitrário da memória durante operações subsequentes de malloc ou free." (Baseado na mecânica de metadados em `0x12`, p. 24)

> "A sua causa raiz [do Use-After-Free] reside no fato de um programa utilizar uma referência para um ponteiro que aponta para uma região que já foi desalocada (via free ou delete)." (`0x12`, p. 37)

---

### Questão 03: Anatomia do Stack Frame e Controle de Fluxo

*   **Tópicos:** Instruções x86, CALL, RET, EIP.
*   **Referência:** `0x09-stack-overflow.pdf`, p. 11.

> "**CALL** : salva na pilha o endereço da próxima instrução e altera o EIP para o endereço indicado." (`0x09`, p. 11)

> "**RET** : altera o EIP com o valor presente no topo da pilha." (`0x09`, p. 11)

---

### Questão 04: Mitigações de Execução de Dados (DEP/NX)

*   **Tópicos:** Proteções, ret2libc.
*   **Referência:** `0x09-stack-overflow.pdf`, p. 42.

> "Uma alternativa é, ao invés de retornar para um shellcode, retornar para a Lib C. Está técnica é tipicamente chamada de Return-to-libc, ou simplesmente ret2libc. [...] muitas vezes não é possível executar código na stack por conta de proteções presentes nos sistemas operacionais/CPUs." (`0x09`, p. 42)

---

### Questão 05: Aritmética de Inteiros e Comportamento Indefinido

*   **Tópicos:** Signed/Unsigned, Wraparound, Undefined Behavior, Integer Promotion.
*   **Referência:** `0x10-integer-overflow.pdf`, p. 21, 23, 38.

> "A computation involving unsigned operands can never overflow, because a result that cannot be represented by the resulting unsigned integer type is reduced modulo the number that is one greater than the largest value that can be represented by the resulting type." (`0x10`, p. 21)

> "Overflows e underflows [em signed] são considerados undefined behaviors na especificação do C, o que significa que não é possível garantir o comportamento do programa quando tais situações ocorrem." (`0x10`, p. 23)

> "O C promove esses tipos [char e short] para int antes das operações aritméticas, simplificando a implementação da linguagem, melhorando eficiência e reduzindo alguns problemas de overflow/wraparound intermediários." (`0x10`, p. 38)

---

### Questão 06: Primitivas Lógicas em Memory Corruption

*   **Tópicos:** Corrupção de variáveis, fluxo lógico.
*   **Referência:** `0x12-heap-overflow.pdf`, p. 32.

> "A ideia de um ataque de heap overflow não é necessariamente redirecionar o fluxo de execução para um código malicioso, mas sim alterar o comportamento do programa através da corrupção de dados." (Conceito geral de corrupção de dados extraído de `0x12`, p. 31-32)

---

### Questão 07: Ciclo de Vida de Objetos na Heap (Use After Free)

*   **Tópicos:** Ponteiros pendentes, desalocação.
*   **Referência:** `0x12-heap-overflow.pdf`, p. 37.

> "A sua causa raiz reside no fato de um programa utilizar uma referência para um ponteiro que aponta para uma região que já foi desalocada (via free ou delete)." (`0x12`, p. 37)

---

### Questão 08: Evasão Avançada de Buffer Overflow

*   **Tópicos:** ASLR, Stack Canary, NOP Sled.
*   **Referência:** `0x09-stack-overflow.pdf`, p. 46.

> "Garanta que o compilador, o sistema operacional e a CPU possuem funcionalidades para dificultar a exploração dos bugs de buffer overflow, como: ASLR, Stack Canary, Non-executable stack." (`0x09`, p. 46)

---

### Questão 09: Primitiva de Escrita via Format String

*   **Tópicos:** Token %n, escrita arbitrária.
*   **Referência:** `0x11-format-string.pdf`, p. 27.

> [Na tabela de especificadores de conversão de `0x11`, p. 27]:
> "**%n** : O número de caracteres escritos com sucesso até este ponto é escrito no parâmetro apontado."

---

### Questão 10: Exploração e Mitigação de Format String

*   **Tópicos:** Vazamento de memória, mitigação.
*   **Referência:** `0x11-format-string.pdf`, p. 23, 40-41.

> "Os 'caracteres ordinários' são simplesmente copiados na saída da função, enquanto as especificações de conversões são consumidas como argumentos, processadas e seu resultado escrito na saída da função." (`0x11`, p. 23)

> [Sobre mitigação]: "Evite o uso de funções variádicas com strings de formato controladas pelo usuário. Sempre use uma string de formato literal." (Resumo técnico de boas práticas p. 42-45)

---
