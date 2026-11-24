**Anterior:** [[06 Format String]]

# Heap Overflow

*Fonte: só a transcrição da aula de 17/11, que é a segunda aula de heap desta turma — a primeira (onde o professor deve ter apresentado o programa de exemplo pela primeira vez) não está disponível, e não há slide de heap entre os PDFs recebidos. Por isso esta nota não segue a ordem "slide, depois aula" das demais: tudo aqui vem da fala do professor, e o que ficou ambíguo no reconhecimento de voz está marcado como "a confirmar". A seção final usa o gabarito de AV2 2025.2.*

## O que é Heap Overflow

<mark style="background: #fff3a3;">Heap overflow é escrever, a partir de um bloco de memória alocado dinamicamente (um chunk), além do tamanho para o qual aquele bloco foi reservado — atingindo o que estiver logo depois dele na memória.</mark> O professor faz questão de separar isso de uma coisa parecida de nome: heap overflow **não é** o heap ficar sem espaço livre e o sistema operacional recusar uma nova alocação. São dois problemas diferentes — um é escrever além de um bloco específico (o bug em si), o outro é o heap inteiro estar cheio.

## O que pode ser corrompido: dado de uso x metadado do alocador

O professor distingue dois tipos de coisa que podem estar logo depois do chunk transbordado:

- **Dado de uso**: valores e estruturas do próprio programa — outra variável, outro ponteiro, outro objeto alocado em seguida.
- **Metadado de controle**: informação que o alocador de memória usa para administrar os blocos (tamanho do chunk, se está livre ou ocupado, ligação com os chunks vizinhos).

<mark style="background: #b3f0b3;">Se existe metadado junto do chunk, corromper logo depois dele também corrompe esse metadado — mas isso depende de como o alocador foi implementado. A maioria mantém o metadado junto do bloco, mas um alocador pode manter esse controle em outro lugar, fora do chunk; nesse caso o overflow não atinge o metadado.</mark> Não é uma regra fixa da linguagem, é uma escolha de implementação do alocador.

## Contraste com stack overflow

Na pilha, [[04 Stack Overflow, Shellcode e ret2libc|stack-based buffer overflow]] tem um alvo clássico: o endereço de retorno, sempre na mesma posição relativa ao buffer. No heap não existe esse alvo único — o que fica comprometido depende inteiramente de como aquele programa específico organiza suas estruturas na memória (qual variável foi alocada antes, qual depois, o que está guardado em cada uma). <mark style="background: #ffb3b3;">Por isso não existe uma "receita única" de heap overflow: cada programa pede uma leitura própria de quais dados ficam vizinhos uns dos outros.</mark>

## Corromper não é o mesmo que quebrar na hora

Uma corrupção no heap pode não gerar nenhum erro imediato. O professor usa o exemplo de um ponteiro corrompido: nada acontece até o programa efetivamente usar (seguir) aquele ponteiro — por exemplo, numa chamada de liberação de memória (free) futura, ou ao ler o valor para onde ele aponta. Enquanto isso não ocorre, o programa continua rodando normalmente, mesmo já corrompido.

## Causa raiz: a mesma do stack overflow

O bug de origem é o mesmo das outras notas deste bloco: uma função de cópia (como as da família strcpy) que não checa se o que está sendo copiado cabe no destino. A diferença entre isso acontecer na pilha ou no heap é só onde o buffer transbordado foi alocado — a falta de checagem de tamanho é idêntica.

<mark style="background: #ffb3b3;">Um heap overflow também pode corromper um dado adjacente (como um ponteiro) sem desviar o fluxo de execução diretamente.</mark> É a mesma ideia de corrupção de dado sem controle de fluxo que aparece em [[03 Memory Corruption, Pilha e x86|Memory Corruption]].

## Ligação dinâmica x estática

O professor retoma esse assunto porque ele é pré-requisito para entender GOT e PLT (próxima seção):

- **Ligação dinâmica**: as referências a funções de bibliotecas externas só são resolvidas em tempo de execução, por um componente chamado linker dinâmico (parte do loader do sistema operacional). A biblioteca (shared object no Linux, DLL no Windows) fica compartilhada entre vários programas ao mesmo tempo, e pode ser atualizada sem recompilar os programas que a usam.
- **Ligação estática**: o código da biblioteca é copiado para dentro do próprio binário em tempo de compilação. O binário fica maior, e atualizar a biblioteca exige recompilar o programa.

<mark style="background: #b3f0b3;">O professor cita Go como exemplo de linguagem que faz ligação estática de quase tudo, para evitar que o programa dependa de bibliotecas instaladas separadamente no sistema.</mark> A libc no Linux, por padrão, é ligada de forma dinâmica.

## GOT e PLT, em conceito

Isso existe porque, com ligação dinâmica, o endereço real de uma função de biblioteca só é conhecido durante a execução — nunca em tempo de compilação. Para resolver esse problema, existe uma camada de indireção:

- <mark style="background: #fff3a3;">GOT (Global Offset Table) é uma tabela, guardada no segmento de dados, que armazena o endereço real de cada função externa usada pelo programa.</mark>
- <mark style="background: #fff3a3;">PLT (Procedure Linkage Table) é um pequeno trecho de código, no segmento executável, que consulta a GOT para saber para onde desviar quando o programa chama uma função externa.</mark>

A resolução pode ser feita aos poucos, à medida que cada função é chamada pela primeira vez (lazy binding), ou toda de uma vez, antes do programa começar a rodar. É essa camada de indireção — e não um endereço fixo decidido em compilação — que permite a uma biblioteca (ou ao próprio programa) mudar de posição na memória a cada execução sem quebrar as chamadas entre eles. O professor liga essa estrutura à existência do ASLR, mas o trecho em que ele explica a conexão saiu confuso no áudio — <mark style="background: #d9d9d9;">a confirmar: o professor relaciona GOT/PLT ao ASLR, sem que o mecanismo exato dessa relação tenha ficado claro na transcrição.</mark>

## RELRO, em conceito

<mark style="background: #fff3a3;">RELRO (Relocation Read-Only) é uma proteção que resolve todos os endereços de função antecipadamente, antes do programa começar a executar, e em seguida marca a GOT como somente leitura.</mark> Isso fecha uma classe inteira de ataque que dependeria de escrever uma nova entrada nessa tabela depois que o programa já está rodando — qualquer tentativa de escrita ali passa a falhar.

## O que ainda falta

<mark style="background: #d9d9d9;">Use-after-free (UAF) não foi coberto nesta aula e continua sem lastro de transcrição. A primeira aula de heap desta turma (que o professor retoma do início, sem repetir) também não está entre as gravações recebidas — pode haver conteúdo introdutório de heap que não está nesta nota.</mark>

## Onde isso já caiu

Único registro disponível, do gabarito de AV2 2025.2 — ainda não há prova com heap desta turma:

**AV2 2025.2, Q2 (V/F, Heap Overflow e Use After Free):**
- Heap overflow só atinge dados dentro do próprio heap, nunca variáveis globais/estáticas → F: pode atingir variáveis globais ou estáticas adjacentes, dependendo do layout de memória.
- Heap overflow não permite alterar dados de estruturas já alocadas em endereços superiores adjacentes → F: permite, sim.
- Corromper metadados do alocador pode subverter o comportamento de alocar/liberar memória e permitir escrita arbitrária → V.
- ASLR e hardening de heap eliminam a exploração de heap overflow → F: reduzem a confiabilidade do ataque, mas não eliminam a classe de bug.
- O erro pode estar na manipulação lógica subsequente (índices, laços), mesmo com a alocação original pedindo um tamanho seguro → V.

**AV2 2025.2, Q7 (escolha única, Use After Free — gabarito C):**
- Tema: o ciclo de vida de um objeto alocado dinamicamente. O gabarito define UAF como usar um ponteiro para uma região de memória já liberada; se o atacante conseguir controlar o que ocupa essa memória depois de realocada, pode desviar o fluxo de execução do programa. Este tema não tem lastro de aula nesta turma — ver seção "O que ainda falta".
