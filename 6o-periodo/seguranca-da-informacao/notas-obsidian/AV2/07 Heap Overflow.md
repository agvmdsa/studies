**Anterior:** [[06 Format String]]

# Heap Overflow

*Fontes: slides 0x0C (55 slides, "Heap Overflow") e a transcrição da aula de 17/11, que é a segunda aula de heap desta turma — a primeira (onde o professor deve ter apresentado o programa de exemplo pela primeira vez) não está entre as gravações recebidas. Onde a aula confirma ou acrescenta algo ao slide, o texto diz "na aula"; onde só o slide cobre o ponto, sem confirmação de que o professor já deu isso nesta turma, o texto diz isso explicitamente. Trechos ambíguos no reconhecimento de voz (ASR) estão marcados como "a confirmar". A seção final usa o gabarito de AV2 2025.2.*

## O que é Heap Overflow

<mark style="background: #fff3a3;">Heap overflow é um erro de programação que ocorre quando um programa escreve mais dados em um bloco de memória alocado dinamicamente (um chunk) do que o espaço reservado para ele — esse transbordamento pode sobrescrever áreas adjacentes da heap ou os metadados do próprio alocador.</mark> Na aula, o professor faz questão de separar isso de uma coisa parecida de nome: heap overflow **não é** o heap ficar sem espaço livre e o sistema operacional recusar uma nova alocação. São dois problemas diferentes — um é escrever além de um bloco específico (o bug em si), o outro é o heap inteiro estar cheio.

## Por que existem tantas primitivas de exploração

Diferente do stack-based buffer overflow, que tem um alvo clássico e único (o endereço de retorno), <mark style="background: #fff3a3;">o heap overflow oferece várias formas de exploração — chamadas de primitivas — porque a heap guarda tanto objetos usados pelo programa em execução quanto os metadados dos próprios gerenciadores de memória dinâmica (listas, bins, chunks etc.). Corromper essas estruturas abre caminhos de ataque diferentes.</mark> O slide nomeia cinco primitivas:

- **Arbitrary write**: forçar a escrita em um endereço escolhido pelo atacante.
- **Pointer overwrite**: sobrescrever o ponteiro de um objeto vizinho.
- **Vtable hijack**: sobrescrever um ponteiro de tabela virtual para desviar a execução — específico de linguagens com despacho de método virtual, como C++.
- **Use-after-free**: ver seção própria mais abaixo.
- **Double free**: liberar o mesmo bloco mais de uma vez, o que também pode corromper metadados e viabilizar escrita arbitrária.

<mark style="background: #d9d9d9;">Essas cinco primitivas vêm do slide. A transcrição de 17/11 cobriu em detalhe arbitrary write/pointer overwrite (seção "Causa raiz" abaixo) e GOT overwrite; vtable hijack e double free ainda não têm confirmação de que foram explicados em aula desta turma.</mark> O ponto que vale fixar para a prova não é decorar os cinco nomes, é entender por que o heap tem mais de um jeito de ser explorado enquanto a pilha tem um alvo fixo.

## Heap: a região, não a estrutura de dados

<mark style="background: #ffb3b3;">"Heap" aqui é só o nome dado à região de memória usada para alocação dinâmica — não confundir com a estrutura de dados heap, usada por exemplo na implementação de filas de prioridade.</mark> São dois conceitos homônimos e sem relação direta.

## Heap allocators: por que não existe um único comportamento

O gerenciamento da região heap é feito por um **heap allocator**, e <mark style="background: #fff3a3;">existem várias implementações diferentes de alocador, cada uma com suas próprias estruturas internas, políticas de alinhamento e técnicas de mitigação de segurança.</mark> O slide cita como exemplos: dlmalloc ("Doug Lea's Malloc", histórico, base de várias implementações posteriores), ptmalloc (derivado do dlmalloc, padrão em várias distribuições Linux), jemalloc (focado em reduzir fragmentação em aplicações multithread), tcmalloc (do Google, voltado a alto desempenho) e scudo (versão "hardenizada", padrão no Android e no Fuchsia).

<mark style="background: #ffb3b3;">É exatamente essa variedade de implementações que torna a exploração de heap mais desafiadora do que a de pilha: não existe um único layout de metadado válido para qualquer programa — depende de qual alocador está em uso.</mark> Para a prova, o que importa é essa ideia geral, não memorizar características de cada alocador específico.

A especificação do C, aliás, não define a entidade "heap allocator" — ela só exige que a biblioteca padrão (libc) forneça quatro funções para alocação dinâmica: `malloc`, `calloc`, `realloc` e `free`.

## malloc, calloc, realloc e free

- <mark style="background: #fff3a3;">malloc(size) aloca um bloco de size bytes sem inicializar o conteúdo — a área alocada contém "lixo" de memória, valores residuais que já estavam ali.</mark>
- <mark style="background: #fff3a3;">calloc(nmemb, size) aloca memória para múltiplos elementos e inicializa todos os bytes com zero — é a opção certa quando o programa precisa garantir que os dados comecem zerados.</mark>
- <mark style="background: #fff3a3;">realloc(ptr, size) redimensiona um bloco já alocado para um novo tamanho, preservando o conteúdo existente (até o menor dos dois tamanhos) — o bloco pode ser movido para outro endereço, por isso a convenção é sempre reatribuir o retorno à mesma variável.</mark> *Nota sobre o slide: a legenda de texto dessa página está com um erro de cópia e repete, palavra por palavra, a descrição do malloc; o exemplo de código da mesma página, porém, mostra o comportamento real do realloc (aumentar um array de 3 para 6 inteiros preservando os 3 valores originais) — é essa definição, e não a legenda, que está registrada aqui.*
- <mark style="background: #fff3a3;">free(ptr) "desaloca" a região, mas não apaga o conteúdo da memória — ela só ajusta, nos metadados do alocador, uma marcação de que aquela região já pode ser reutilizada.</mark> Esse detalhe — o dado continua fisicamente presente até algo escrever por cima — é o que sustenta tanto o "lixo residual" do malloc quanto o mecanismo de use-after-free, mais abaixo.

Em C++, `new` e `delete` são uma camada de abstração sobre essas mesmas funções: além de alocar/liberar memória, chamam automaticamente o construtor e o destrutor do objeto. Por padrão usam a implementação de alocação do C por baixo, embora o padrão C++ permita trocar esse comportamento.

## O que pode ser corrompido: dado de uso x metadado do alocador

Na aula, o professor distingue dois tipos de coisa que podem estar logo depois do chunk transbordado:

- **Dado de uso**: valores e estruturas do próprio programa — outra variável, outro ponteiro, outro objeto alocado em seguida.
- **Metadado de controle**: informação que o alocador usa para administrar os blocos (tamanho do chunk, se está livre ou ocupado, ligação com os chunks vizinhos).

<mark style="background: #b3f0b3;">Se existe metadado junto do chunk, corromper logo depois dele também corrompe esse metadado — mas isso depende de como o alocador foi implementado. A maioria mantém o metadado junto do bloco, mas um alocador pode manter esse controle em outro lugar, fora do chunk; nesse caso o overflow não atinge o metadado.</mark> Não é uma regra fixa da linguagem, é uma escolha de implementação do alocador — a mesma ideia da seção anterior.

## Contraste com stack overflow

Na pilha, [[04 Stack Overflow, Shellcode e ret2libc|stack-based buffer overflow]] tem um alvo clássico: o endereço de retorno, sempre na mesma posição relativa ao buffer. No heap não existe esse alvo único — o que fica comprometido depende inteiramente de como aquele programa específico organiza suas estruturas na memória (qual variável foi alocada antes, qual depois, o que está guardado em cada uma). <mark style="background: #ffb3b3;">Por isso não existe uma "receita única" de heap overflow: cada programa pede uma leitura própria de quais dados ficam vizinhos uns dos outros, e quais premissas precisam valer para a exploração funcionar.</mark>

## Corromper não é o mesmo que quebrar na hora

Uma corrupção no heap pode não gerar nenhum erro imediato. O professor usa o exemplo de um ponteiro corrompido: nada acontece até o programa efetivamente usar (seguir) aquele ponteiro — por exemplo numa chamada de liberação de memória (free) futura, ou ao ler o valor para onde ele aponta. Enquanto isso não ocorre, o programa continua rodando normalmente, mesmo já corrompido.

## Causa raiz: a mesma do stack overflow

O bug de origem é o mesmo das outras notas deste bloco: uma função de cópia (como as da família strcpy) que não checa se o que está sendo copiado cabe no destino. A diferença entre isso acontecer na pilha ou no heap é só onde o buffer transbordado foi alocado — a falta de checagem de tamanho é idêntica.

<mark style="background: #ffb3b3;">Um heap overflow também pode corromper um dado adjacente (como um ponteiro) sem desviar o fluxo de execução diretamente.</mark> É a mesma ideia de corrupção de dado sem controle de fluxo que aparece em [[03 Memory Corruption, Pilha e x86|Memory Corruption]]. O exemplo do slide usa exatamente essa estrutura: dois blocos alocados em sequência, cada um com um campo numérico e um ponteiro para uma área de texto alocada à parte; copiar texto demais no primeiro ultrapassa o espaço do seu próprio campo de texto e atinge o ponteiro do segundo bloco — o atacante passa a escolher tanto o endereço de destino quanto o valor escrito ali, o que é uma escrita arbitrária.

## Ligação dinâmica x estática

O professor retoma esse assunto na aula porque ele é pré-requisito para entender GOT e PLT:

- <mark style="background: #fff3a3;">Ligação dinâmica: as referências a funções de bibliotecas externas só são resolvidas em tempo de execução, por um linker dinâmico (parte do carregador do sistema operacional). A biblioteca (shared object no Linux, DLL no Windows) fica compartilhada entre vários programas ao mesmo tempo, e pode ser atualizada sem recompilar os programas que a usam.</mark>
- <mark style="background: #fff3a3;">Ligação estática: o código da biblioteca é copiado para dentro do próprio binário em tempo de compilação. O binário fica maior, e atualizar a biblioteca exige recompilar o programa.</mark>

<mark style="background: #b3f0b3;">O professor cita Go, na aula, como exemplo de linguagem que faz ligação estática de quase tudo, para evitar que o programa dependa de bibliotecas instaladas separadamente no sistema.</mark> A libc no Linux, por padrão, é ligada de forma dinâmica.

## GOT e PLT, em conceito

Isso existe porque, com ligação dinâmica, o endereço real de uma função de biblioteca só é conhecido durante a execução — nunca em tempo de compilação. Para resolver esse problema, existe uma camada de indireção:

- <mark style="background: #fff3a3;">GOT (Global Offset Table) é uma tabela, no segmento de dados de um executável ELF, que armazena os endereços reais de símbolos externos (funções e variáveis de bibliotecas compartilhadas).</mark>
- <mark style="background: #fff3a3;">PLT (Procedure Linkage Table) é um conjunto de pequenos trechos de código, no segmento executável, que intermedeiam a chamada a essas funções externas: o programa chama a entrada da PLT, que consulta a GOT para saber o endereço real e salta para lá.</mark>

A resolução do endereço pode ser feita aos poucos, à medida que cada função é chamada pela primeira vez — **lazy binding**: na primeira chamada, a PLT aciona o linker dinâmico para localizar o endereço correto e atualizar a GOT; nas chamadas seguintes, a PLT já salta direto para o endereço resolvido.

<mark style="background: #fff3a3;">É essa camada de indireção — e não um endereço fixo decidido em compilação — que permite ao programa acessar um símbolo sem conhecer de antemão seu endereço real, que pode variar entre execuções por causa de mecanismos como o ASLR.</mark> Em outras palavras: a GOT existe para guardar um endereço que só é conhecido em tempo de execução, e é exatamente essa indireção que torna possível ter ASLR e ligação dinâmica funcionando juntos sem quebrar as chamadas entre bibliotecas — a cada execução, só o conteúdo da GOT muda, não o código do programa. Na aula, o professor liga as duas coisas, mas o trecho em que explica a conexão saiu confuso no áudio; <mark style="background: #d9d9d9;">a confirmar: a formulação exata que o professor usou para ligar GOT/PLT ao ASLR não ficou clara na transcrição, embora o próprio slide confirme que a relação existe.</mark>

## RELRO, em conceito

<mark style="background: #fff3a3;">RELRO (Relocation Read-Only) é um mecanismo de segurança em executáveis ELF que protege estruturas de relocação dinâmica — especialmente a GOT — contra escrita. Depois que o linker dinâmico termina as relocações necessárias, certas regiões de memória passam a ser somente leitura.</mark> O objetivo é dificultar ataques que dependem de sobrescrever endereços de função ou outras referências usadas pelo programa.

Existem duas modalidades: **Partial RELRO** e **Full RELRO**. <mark style="background: #d9d9d9;">O slide só nomeia as duas, sem detalhar a diferença entre elas nem se há lastro de aula — a confirmar.</mark> Na aula, o professor explicou a ideia central sem usar esses dois nomes: resolver todos os símbolos antes do `main` começar a rodar (em vez de sob demanda, como no lazy binding) e então marcar a GOT como somente leitura — isso elimina a necessidade do lazy binding, porque não há mais nada para resolver depois.

## Use-After-Free

<mark style="background: #fff3a3;">Use-after-free (UAF) é uma das vulnerabilidades mais exploradas em heap exploitation. Sua causa raiz é um programa usar uma referência (ponteiro) que aponta para uma região de memória que já foi desalocada (via free ou delete).</mark>

O risco concreto, segundo o slide: como `free()` não apaga o conteúdo da memória (só marca a região como reutilizável — ver seção de `malloc`/`free` acima), nada impede que uma alocação *seguinte*, feita por outra parte do programa (ou controlada pelo atacante), reutilize exatamente esse mesmo endereço. Se o programa ainda guarda, em algum lugar, o ponteiro antigo (agora "pendurado", apontando para essa região reaproveitada) e volta a usá-lo mais tarde, ele está na prática usando o dado novo, escrito por outra alocação, através da referência antiga. O exemplo do slide usa um objeto com um campo que é ponteiro de função: liberar o objeto original sem invalidar o ponteiro, aproveitar essa falta de invalidação para alocar um novo objeto com um ponteiro de função diferente (escolhido pelo atacante) na mesma região de memória, e então acionar o ponteiro antigo — que efetivamente dispara a função do atacante. É a mesma lógica do **vtable hijack** citado antes, generalizada para qualquer ponteiro de função guardado numa estrutura.

<mark style="background: #fff3a3;">A correção que o slide apresenta é direta: depois de free(ptr), atribuir ptr = NULL imediatamente.</mark> Assim, um uso indevido posterior do ponteiro tentaria seguir um ponteiro nulo — um erro imediato e seguro de se identificar — em vez de acessar, silenciosamente, uma região de memória já reaproveitada por outra coisa.

<mark style="background: #d9d9d9;">Esta seção inteira vem só do slide 0x0C (slides 49–53). Não há, até agora, nenhuma transcrição confirmando que o professor já deu use-after-free em aula para esta turma — trate como "no nível do slide" até chegar confirmação.</mark>

## O que ainda falta

<mark style="background: #d9d9d9;">A primeira aula de heap desta turma (onde o professor deve ter apresentado o programa de exemplo pela primeira vez, antes da continuação de 17/11) não está entre as gravações recebidas — pode haver contexto introdutório, anedotas ou ênfases de prova que não estão nesta nota. Use-after-free, double free e vtable hijack têm definição de slide mas nenhuma confirmação de aula.</mark>

## Onde isso já caiu

Único registro disponível, do gabarito de AV2 2025.2 — ainda não há prova com heap desta turma:

**AV2 2025.2, Q2 (V/F, Heap Overflow e Use After Free):**
- Heap overflow só atinge dados dentro do próprio heap, nunca variáveis globais/estáticas → F: pode atingir variáveis globais ou estáticas adjacentes, dependendo do layout de memória.
- Heap overflow não permite alterar dados de estruturas já alocadas em endereços superiores adjacentes → F: permite, sim.
- Corromper metadados do alocador pode subverter o comportamento de alocar/liberar memória e permitir escrita arbitrária → V.
- ASLR e hardening de heap eliminam a exploração de heap overflow → F: reduzem a confiabilidade do ataque, mas não eliminam a classe de bug.
- O erro pode estar na manipulação lógica subsequente (índices, laços), mesmo com a alocação original pedindo um tamanho seguro → V.

**AV2 2025.2, Q7 (escolha única, Use After Free — gabarito C):**
- Tema: o ciclo de vida de um objeto alocado dinamicamente. O gabarito define UAF como usar um ponteiro para uma região de memória já liberada; se o atacante conseguir controlar o que ocupa essa memória depois de realocada, pode desviar o fluxo de execução do programa — exatamente o mecanismo descrito na seção "Use-After-Free" acima, agora com lastro de slide.
