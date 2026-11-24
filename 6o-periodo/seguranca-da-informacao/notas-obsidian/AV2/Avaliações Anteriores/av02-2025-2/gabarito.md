## Resolução das Questões da AV02-2025.2

### Questão 01: Fundamentos de Corrupção de Memória
*   **Tópicos Envolvidos:** [[Resumo#Memory Corruption]], desvios lógicos, não-determinismo.

#### Justificativas Técnicas:
*   **A) VERDADEIRO:** A corrupção de memória não exige a modificação de bytes de dados "sensíveis" (como senhas). Alterar a relação aritmética ou a integridade de ponteiros adjacentes quebra as regras estruturais internas.
*   **B) VERDADEIRO:** Trata-se do conceito de **efeito retardado**. O erro original (ex: escrita fora do limite) pode ocorrer em $T_1$, mas o *crash* só se manifesta em $T_2$ quando a região é acessada.
*   **C) VERDADEIRO:** Um atacante pode alterar variáveis de controle (ex: `is_admin`) para influenciar o fluxo lógico sem alterar instruções.
*   **D) VERDADEIRO:** A exploração sofre com o **não-determinismo** (ASLR, variáveis de ambiente, decisões do SO).
*   **E) FALSO:** A combinação de ASLR, DEP e Canários eleva o custo, mas **não garante** invulnerabilidade (ex: vazamentos de memória podem neutralizá-las).

---

### Questão 02: Dinâmica de Heap Overflow e Use After Free
*   **Tópicos Envolvidos:** [[Heap-Overflow-Completo]], [[Heap Hardening]], metadados.

#### Justificativas Técnicas:
*   **A) FALSO:** Um heap overflow pode atingir variáveis globais ou estáticas adjacentes dependendo do layout de memória.
*   **B) FALSO:** Permite sim a alteração de dados de estruturas já alocadas posicionadas em endereços superiores adjacentes.
*   **C) VERDADEIRO:** Corromper metadados do alocador (ex: `ptmalloc`) subverte o comportamento de `malloc`/`free`, permitindo escrita arbitrária.
*   **D) FALSO:** [[Heap Hardening]] e ASLR reduzem a confiabilidade, mas técnicas como *Heap Feng Shui* ainda possibilitam a exploração.
*   **E) VERDADEIRO:** O erro pode estar na manipulação lógica subsequente (índices, loops), mesmo com `malloc()` chamado com tamanho seguro.

---

### Questão 03: Anatomia do Stack Frame e Controle de Fluxo
*   **Tópicos Envolvidos:** [[Prólogo e Epílogo]], [[Resumo Slides#Registradores e Instruções]], `EIP`, `ESP`, `EBP`.

#### Justificativas Técnicas:
*   **Gabarito Oficial: D**
*   **Justificativa:** A instrução **`call`** empilha o endereço de retorno e altera o **`EIP`** para o endereço da sub-rotina alvo. Ver [[Resumo Slides#Instruções de Manipulação da Pilha e Fluxo]].

---

### Questão 04: Mitigações de Execução de Dados (DEP/NX)
*   **Tópicos Envolvidos:** [[Resumo#DEP/NX (Data Execution Prevention / No-Execute)|DEP/NX]], [[shellcode#3. Como Contornar o DEP/NX: A Técnica Return-to-LibC|Return-to-LibC]].

#### Justificativas Técnicas:
*   **Gabarito Oficial: E**
*   **Justificativa:** O **ret2libc** contorna o DEP/NX porque não executa código na stack; ele salta para o segmento `.text` (executável) de bibliotecas legítimas (como `system()`).

---

### Questão 05: Aritmética de Inteiros e Comportamento Indefinido
*   **Tópicos Envolvidos:** [[0x10-integer-overflow.pdf|Integer Overflow]], Signed vs Unsigned, Wraparound.

#### Justificativas Técnicas:
*   **A) FALSO:** O assunto foi discutido na Unidade 2.
*   **B) VERDADEIRO.** (Aritmética modular unsigned).
*   **C) FALSO:** Tipos menores que `int` passam por **Promoção Integral** antes da operação.
*   **D) VERDADEIRO:** No padrão C, overflow em **signed** é **Undefined Behavior**, enquanto em **unsigned** é **wraparound** definido.
*   **E) VERDADEIRO:** Incremento/decremento em signed no limite gera *undefined behavior*.

---

### Questão 06: Primitivas Lógicas em Memory Corruption
*   **Tópicos Envolvidos:** Corrupção de variáveis de estado, [[Resumo#Memory Corruption]].

#### Justificativas Técnicas:
*   **Gabarito Oficial: B**
*   **Justificativa:** Corromper variáveis de validação (autenticação/privilégio) subverte a segurança sem desviar o fluxo de controle explicitamente.

---

### Questão 07: Ciclo de Vida de Objetos na Heap (Use After Free)
*   **Tópicos Envolvidos:** [[Heap-Overflow-Completo#Use After Free (UAF)]], Dangling Pointers.

#### Justificativas Técnicas:
*   **Gabarito Oficial: C**
*   **Justificativa:** O UAF ocorre ao usar um ponteiro para memória já liberada. Se o atacante controlar a memória realocada naquele endereço, pode desviar o fluxo.

---

### Questão 08: Evasão Avançada de Buffer Overflow
*   **Tópicos Envolvidos:** [[Resumo#ASLR: Address Space Layout Randomization|ASLR]], [[shellcode#Abordagem A: Endereçamento Absoluto (Hardcoded Address)|NOP Sled]], [[Resumo#Stack Canaries|Stack Canary]].

#### Justificativas Técnicas:
*   **A) FALSO:** ASLR não torna o ret2libc inviável; pode ser contornado com vazamentos de memória (*Memory Leaks*).
*   **B) VERDADEIRO:** O **NOP sled** expande a área de acerto na pilha, mitigando incertezas de endereçamento.
*   **C) FALSO:** DEP não impede ret2libc (que usa código legítimo).
*   **D) FALSO:** O canário impede o retorno da função se houver transbordamento linear.
*   **E) VERDADEIRO:** Ret2libc prescinde de injeção de shellcode; usa funções da `libc`.

---

### Questão 09: Primitiva de Escrita via Format String
*   **Tópicos Envolvidos:** [[Format String]], token `%n`.

#### Justificativas Técnicas:
*   **Gabarito Oficial: B**
*   **Justificativa:** O token **`%n`** escreve o número de caracteres impressos em um endereço fornecido na pilha, permitindo escrita arbitrária.

---

### Questão 10: Exploração e Mitigação de Format String
*   **Tópicos Envolvidos:** [[Format String#Mitigação]], vazamento de memória.

#### Justificativas Técnicas:
*   **A) FALSO:** Permite escrita via `%n`.
*   **B) VERDADEIRO:** O atacante controla valores escritos via `%n` e modificadores de largura (*width*).
*   **C) VERDADEIRO:** A correção definitiva é usar strings literais fixas.
*   **D) VERDADEIRO:** Passar o input diretamente como primeiro parâmetro (`printf(input)`) é vulnerável.
*   **E) FALSO:** ASLR pode ser contornado usando a própria vulnerabilidade para ler ponteiros da pilha.

---
![[av02-2025-2.pdf]]
