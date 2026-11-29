# Índice — AV2

Mapa da segunda prova. Formato igual ao da AV1 deste semestre: <mark style="background: #fff3a3;">10 questões, 5 objetivas de escolha única e 5 V/F; em V/F, qualquer afirmação errada zera a questão, e deixar em branco só custa aquele item</mark>. A prova é conceitual: o que cai é saber explicar o conceito e enxergar a pegadinha, não operar debugger nem decorar endereços.

## Como estas notas são montadas

- Ordem de confiança: <mark style="background: #b3f0b3;">slide, depois transcrição da aula, depois material externo (sempre rotulado à parte)</mark>.
- Cada nota termina com "Onde isso já caiu": afirmações reais de AV2 anteriores (2023.2 a 2025.2), com prova, questão, letra, veredito e motivo.
- Trechos em cinza são lacunas honestas: assunto que o slide só nomeia ou demo feita ao vivo que ainda não tenho em texto.
- Quando uma transcrição chega, ela é estruturada em `transcripts/raw/`, a nota correspondente é enriquecida e o checklist é atualizado.

## Notas

| Nota | Deck | Estado |
|---|---|---|
| [[01 SQL Injection]] | 0x07 (29 slides) | slide + material externo (PortSwigger, pentest próprio, artigo Tempest); <mark style="background: #d9d9d9;">sem transcrição de aula — o slide é enxuto, várias técnicas aparecem só como título de "Hands on!"</mark> |
| [[02 CSRF]] | 0x08 (30 slides) | slide completo (walkthrough detalhado) + material externo (síntese própria, pentest próprio, artigo Tempest); <mark style="background: #d9d9d9;">sem transcrição de aula</mark> |
| [[03 Memory Corruption, Pilha e x86]] | 0x09, slides 1–31 | slides + transcrição da parte 1 + gravações de 15/10 e 20/10 |
| [[04 Stack Overflow, Shellcode e ret2libc]] | 0x09, slides 32–46 | slides + final da parte 1 + gravações de 20/10 e 22/10 (shellcode, NOP sled, NX/DEP, ret2libc, ROP, ASLR, canário) |
| [[05 Integer Overflow e Wraparound]] | 0x0A | slides + gravações de 27/10 e 29/10 (até promoção/conversões; consequências finais não gravadas) |
| [[06 Format String]] | 0x0B | slides + primeira metade da gravação de 03/11 (até o leak; `%n` escrita arbitrária não gravado) |
| [[07 Heap Overflow]] | 0x0C (55 slides) | slides completos + gravação de 17/11 (2ª aula do tema); use-after-free, double free e vtable hijack só no nível do slide, sem confirmação de aula |

**Sobre 01 e 02**: diferente de 03-07, não existe nenhuma transcrição de aula para SQL Injection e CSRF nesta turma — o professor pulou os dois em 2026-10-18 para começar direto o bloco de corrupção de memória, e não há registro de que tenha voltado a eles. Por isso essas duas notas também não têm "Onde isso já caiu" vindo de AV2 anteriores (a AV2 historicamente não cobre SQLi/CSRF, são tópicos de AV1) — usam, em vez disso, questões reais de AV1 de outros semestres, que testaram esses temas antes de este semestre adiá-los pra AV2.

## O que as AV2 anteriores mais cobram

Cruzando as provas 2023.2 a 2025.2 e seus gabaritos:

- Prólogo, epílogo, `call` e stack frame: aparecem em 2024.2, 2025.1 e 2025.2.
- Stack-based buffer overflow, shellcode e ret2libc: aparecem em todas as provas.
- Mitigações (ASLR, canário, pilha não executável) e o limite de cada uma: aparecem em 2024.2, 2025.1 e 2025.2.
- Integer overflow (wraparound contra undefined behavior): 2023.2 e 2025.2.
- Format string (`%n`, leitura de memória, correção): 2023.2, 2024.1 e 2025.2.
- Heap e use-after-free: 2025.2.

## Material externo (rotulado à parte, não é fonte da disciplina)

Um monitor da disciplina publicou um site de revisão (central-estudos-seguranca.vercel.app) cobrindo o mesmo bloco de corrupção de memória, incluindo Heap Overflow, GOT/PLT/RELRO e Use-After-Free, com um gabarito comentado que cita inclusive a AV2 de 2026.1 — prova mais recente do que qualquer uma das que temos em arquivo (nossa coleção vai só até 2025.2). Não foi usado como fonte: é material de terceiro (não o professor), e o que consegui extrair da página foi só tema + resposta final por questão, sem o enunciado exato, então não dá pra saber a pegadinha real de cada item. Se o usuário conseguir a prova/gabarito oficial de 2026.1, vale incorporar como qualquer outra prova anterior.

A AV2 de 2025.2 é o molde mais próximo do formato desta turma. O padrão dela: definição geral com a pegadinha no absoluto ("sempre", "nunca", "elimina completamente", "é suficiente").

## Apoio visual (opcional)

`aulas-html/animacao-stack-overflow-prologo-epilogo.html` mostra o prólogo, o epílogo e o overflow passo a passo. É apoio para enxergar o frame; a prova não cobra endereços nem assembly além do que cada instrução faz.

`aulas-html/sqli-csrf-interativo.html` cobre [[01 SQL Injection]] e [[02 CSRF]] com diagramas de fluxo passo a passo (cliente↔aplicação↔banco, mecanismo do CSRF, defesa por token), toggles de "antes/depois" do payload (bypass de login, UNION, dados ocultos) e cartões de pegadinha clicáveis. Mesma paleta de cor das notas (amarelo=definição, vermelho=pegadinha, verde=exemplo real).

Um HTML por nota cobre o bloco de corrupção de memória, no mesmo estilo (steppers, chips, flip-cards de pegadinha), calibrado pelas provas reais — nenhum entra em debugger, endereço de memória ou construção de payload, porque é isso que a prova testa:
- `aulas-html/conceito-memory-corruption.html` — [[03 Memory Corruption, Pilha e x86]]
- `aulas-html/conceito-stack-overflow.html` — [[04 Stack Overflow, Shellcode e ret2libc]]
- `aulas-html/conceito-integer-overflow.html` — [[05 Integer Overflow e Wraparound]]
- `aulas-html/conceito-format-string.html` — [[06 Format String]]
- `aulas-html/conceito-heap-overflow.html` — [[07 Heap Overflow]]

`aulas-html/checklist-av2.html` — os mesmos itens de [[Checklist de revisão AV2]], com caixa de marcação de verdade e progresso salvo no navegador (por item e por nota).

Esses 7 arquivos têm uma barra lateral em comum, ligando todos entre si e ao checklist — dá pra navegar o bloco inteiro de AV2 sem voltar pro índice a cada troca de assunto.

## Revisão rápida

[[Cheatsheet AV2]] — referência em tabelas (técnicas de SQLi, mitigações de stack/heap, specifiers de format string etc.), complementar ao [[Checklist de revisão AV2]].

## Materiais brutos (fonte, não leitura direta)

Ficam dentro da própria pasta `AV2/`, por tema do bloco inteiro (não por nota):

- `Slides/` — os decks oficiais usados nas notas acima (0x07-sqli, 0x08-csrf, 0x09-stack-overflow em versão full e nas duas partes gravadas em aula, 0x0A-integer-overflow, 0x0B-format-string, 0x0C-heap-overflow).
- `Transcrições/` — as 7 gravações brutas (ASR, não processadas em Contexto/Conceito/Exemplos) usadas para enriquecer 03-07: `Segurança 1510`, `Segurança 2010`, `Seguranca 2210`, `Seguranca 2710`, `Seguranca 2910`, `Seguranca 0311`, `Seguranca 1711` — nome do arquivo é a data de gravação, não o tema (ver o mapa tema↔data nas notas 03-07).
- `Avaliações Anteriores/` — provas de AV2 de turmas passadas (2023.2 a 2025.2) com gabarito quando existe; é a fonte de toda a seção "Onde isso já caiu" de cada nota.

## Conteúdo relacionado

- A mesma ideia de causa raiz, dado tratado como código, aparece em [[07 XSS]] e na [[06 Format String]].
- Definições de vulnerabilidade, exploit e mitigação em camadas: [[01 Motivação e panorama]].

---
**Próxima:** [[Checklist de revisão AV2]]
