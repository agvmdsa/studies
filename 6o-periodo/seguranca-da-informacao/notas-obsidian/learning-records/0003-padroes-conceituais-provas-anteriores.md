---
name: padroes-conceituais-provas-anteriores
description: Padrões conceituais recorrentes extraídos dos gabaritos de AV1/AV2 de anos anteriores — usar para calibrar profundidade e ângulo das lições
metadata:
  type: project
---

# Padrões conceituais recorrentes nas provas anteriores (AV1 2024-1/2025-1/2025-2, AV2 2024-2/2025-1/2025-2)

Extraído em 2026-09-15 dos gabaritos em `Downloads/Segurança/AV1/Avaliações Anteriores/` e `AV2/Avaliações Anteriores/` (arquivos `Gabarito.md`/`gabarito.md`). O professor testa quase sempre **compreensão de mecanismo e limite de validade de uma afirmação** (V/F com justificativa, ou múltipla escolha com distratores plausíveis) — não decoreba de sintaxe. Estes são os padrões que se repetem entre anos diferentes, portanto de alta probabilidade de recorrência.

## Tema transversal nº1 (o mais recorrente de todos): "mitigação reduz custo, nunca garante invulnerabilidade"
Aparece em quase toda prova de AV2, com alvos diferentes a cada vez:
- ASLR+DEP+Canários juntos elevam o custo do ataque mas **não** garantem invulnerabilidade (vazamento de memória neutraliza qualquer um deles).
- Heap hardening + ASLR reduzem confiabilidade da exploração, mas técnicas como *Heap Feng Shui* ainda funcionam.
- ASLR sozinho é neutralizado por um único memory leak.
- **Como isso deveria aparecer numa lição**: sempre que uma mitigação for descrita, incluir explicitamente o que a QUEBRA (não deixar a mitigação parecer definitiva). [[0020-buffer-overflow-parte-3-protecoes-canary-aslr-nx]] e [[0024-heap-parte-1-estrutura-metadata]] em diante devem reforçar isso como tese central, não como nota de rodapé.

## Tema transversal nº2: "stack exhaustion" ≠ "buffer overflow" (distratores em ≥2 anos diferentes)
Recursão infinita/esgotamento de pilha é uma categoria de bug DIFERENTE de escrita fora dos limites de um buffer — ambas colocam a palavra "stack" no nome, mas uma é exaustão de recurso e a outra é corrupção de memória por escrita indevida. Isso é citado como distrator explícito em pelo menos duas provas de anos diferentes (2024-2 Q3A/Q5E, 2025-1 Q4A). **Ação**: [[0018-buffer-overflow-parte-1-fundamentos-stack]] deveria ter uma seção/pegadinha dedicada a essa distinção, já que é reincidente.

## Tema transversal nº3: shellcode é opcode/código de máquina, nunca "comando bash"
Testado quase idênticamente em dois anos (2024-2 Q4, 2025-1 Q4B). Reforçar isso com ênfase onde shellcode é introduzido.

## Nuances específicas por tópico

### Memory corruption (intro) — [[0017-introducao-corrupcao-memoria]]
- Não exige modificar bytes "sensíveis" (senha etc.) — alterar relação aritmética/integridade de ponteiros adjacentes já quebra regras estruturais internas.
- **"Efeito retardado"**: o erro ocorre em T1 (ex.: escrita fora do limite), mas o crash só se manifesta em T2, quando a região corrompida é efetivamente acessada — nome técnico citado explicitamente no gabarito, vale introduzir esse termo.
- Corromper variável de controle/estado (ex.: `is_admin`) influencia o fluxo lógico SEM alterar instruções nem desviar o fluxo de controle explicitamente — uma categoria de ataque "data-only", distinta de sequestro de fluxo de controle clássico.
- Sofre de não-determinismo (ASLR, variáveis de ambiente, decisões do SO) — a exploração nunca é 100% garantida de primeira.
- **NÃO é exclusiva de SQLi/vulnerabilidades web** — SQLi é falha de aplicação/banco, memory corruption é RAM/binário; são camadas diferentes (testado explicitamente como distrator).
- Pode gerar RCE, não só DoS (distrator comum: achar que só derruba o processo).
- Pode ser explorada remotamente via serviço de rede — não exige acesso local.
- Ocorre principalmente em linguagens não memory-safe (C/C++); linguagens interpretadas/gerenciadas (Java, Python) têm proteções nativas — mas o gabarito também confirma a nuance oposta: **é possível escrever código seguro em C** com boas práticas (`strncpy` em vez de `strcpy`, bounds checking manual) — não é "C = inseguro por definição", é "C não é memory-safe por padrão".
- Paginação/MMU isola processos entre si (programa A não acessa memória de B diretamente) — grounding de por que a exploração via memory corruption é sempre "dentro do próprio processo vulnerável".

### Stack overflow / prólogo-epílogo — [[0018-buffer-overflow-parte-1-fundamentos-stack]]
- Prólogo e epílogo gerenciam a **stack**, nunca a heap.
- O prólogo **aloca** o frame (ex.: `sub esp, X`); o epílogo **desaloca**/restaura EBP e ESP.
- O prólogo é executado **depois** do `CALL` (é a primeira parte da função chamada, não algo que acontece antes da chamada).
- A instrução **`CALL`** faz DUAS coisas na mesma instrução: empilha o endereço de retorno E altera o EIP para o endereço da sub-rotina — testado como pegadinha porque alunos tendem a lembrar só uma das duas ações.
- Não é "só evitar `gets()`" — qualquer manipulação incorreta de tamanho de buffer (mesmo com `fgets`/`strncpy` usados com tamanho errado) ainda causa overflow; a causa raiz é ausência de checagem de limite, não a função específica usada.

### Proteções (canary/ASLR/NX) — [[0020-buffer-overflow-parte-3-protecoes-canary-aslr-nx]]
- Canário mitiga a sobrescrita do **endereço de retorno** (detecta corrupção linear antes do `ret`); DEP/NX mitiga a **execução** de código injetado — são camadas diferentes que protegem coisas diferentes; um erro comum de prova é atribuir a mitigação errada ao mecanismo errado (ex.: "canário compilado estaticamente" não é um conceito válido para impedir execução de shellcode — isso é papel do DEP/NX).
- ret2libc contorna DEP/NX especificamente porque **não executa código na stack** — salta para código legítimo (`.text`) de uma biblioteca (`system()` etc.).
- NOP sled expande a "área de acerto" mitigando incerteza de endereçamento (útil quando o endereço exato do shellcode não é 100% previsível).
- ASLR é neutralizado por um único vazamento de memória (memory leak) — nunca tratar ASLR como suficiente sozinho.

### Integer overflow — [[0022-integer-overflow-wraparound]]
- Unsigned: wraparound é aritmética modular **bem definida** pela especificação C (nunca "overflow" no sentido de comportamento indefinido).
- Signed: overflow/underflow é **undefined behavior** — o compilador pode assumir que nunca ocorre e otimizar de formas surpreendentes.
- **Promoção de inteiros**: tipos menores que `int` (`char`, `short`) SÃO promovidos para `int` antes de operações aritméticas — isso simplifica a implementação da linguagem e reduz alguns problemas de overflow intermediário. (Testado como V/F onde a alternativa falsa dizia que a promoção NÃO acontece.)
- O bug de integer overflow explorável pode estar na **lógica subsequente** (um índice, um loop) que usa o valor após o overflow — não precisa estar necessariamente na própria chamada de alocação (`malloc(tamanho)`) para ser perigoso.

### Heap — [[0024-heap-parte-1-estrutura-metadata]] a [[0027-heap-parte-4-tecnicas-avancadas-cve]]
- Heap overflow pode atingir **variáveis globais/estáticas adjacentes**, dependendo do layout de memória — não é restrito a "outro objeto alocado dinamicamente".
- Também pode alterar dados de estruturas **já alocadas em endereços superiores** adjacentes (não só metadados do alocador).
- Corromper metadados do alocador (ex.: `ptmalloc`) subverte `malloc`/`free`, permitindo escrita arbitrária.
- Ideia central de exploração de heap: nem sempre é sobre desviar o fluxo de execução para código malicioso — pode ser só sobre **corromper dados** para alterar o comportamento do programa (ataque "data-only" na heap).
- Use-After-Free: causa raiz é usar uma referência que aponta pra uma região já desalocada (`free`/`delete`); se o atacante controlar o que é realocado naquele endereço, pode desviar o fluxo.

### XSS vs. CSRF — causa raiz (recorrente em AV1) — [[0011-xss-parte-1-refletido-persistido]] / [[0013-csrf-e-cors]]
Testado explicitamente como V/F com justificativa: **CSRF e XSS NÃO têm a mesma causa raiz**, mesmo ambas ocorrendo no lado do cliente e envolvendo cookies de sessão.
- **XSS**: causa raiz é a falta de sanitização/encoding de dados do usuário renderizados no HTML — o **navegador confia nos dados vindos do servidor**.
- **CSRF**: causa raiz é a confiança implícita que o **servidor deposita no navegador** — o servidor assume que uma requisição com o cookie correto foi intencionalmente disparada pelo usuário.
- Formule exatamente assim (browser-confia-no-servidor vs. servidor-confia-no-browser) — é a frase que o gabarito usa e que resolve a maioria das confusões entre os dois vetores.

### Diversos (AV1, T/F básico)
- Validação de permissão só no front-end (esconder botão) é o erro clássico de controle de acesso — validação real tem que ser sempre no backend.
- `HttpOnly` faz o OPOSTO do que alguns alunos assumem: ele **impede** acesso via JavaScript (mitiga roubo de cookie via XSS) — não é sobre "só" permitir HTTP/HTTPS (isso é o `Secure`).
- Segurança por obscuridade não é segurança real — só atrasa o atacante.
- Criptografia protege confidencialidade, mas não impede um DoS.
- Defense in depth é citado como conceito nomeado esperado na prova.
- Hash é função de via única — nunca "desfeito", só comparado.
- Mensagem de erro que revela se um e-mail/login existe facilita ataques direcionados (user enumeration) — mesmo tema da lição 0009/0016, reforçar a ligação com "qual mensagem de erro vaza informação".
- SQLi explorável via qualquer entrada que chegue ao banco, inclusive internamente — não é exclusivo de formulários web públicos.
- Prepared statements separam "comando" de "dado", neutralizando o ataque — a formulação exata usada no gabarito.

## Exames sem gabarito transcrito (não lidos em detalhe nesta passada)
`av01-2023-1.pdf`, `av02-2023-2.pdf`, `av02-2024-1.pdf` — só o PDF de questões, sem resolução em markdown. Não extraídos nesta rodada (menor sinal sem gabarito confirmado); revisar manualmente se quiser cobertura de 100% dos anos disponíveis.
