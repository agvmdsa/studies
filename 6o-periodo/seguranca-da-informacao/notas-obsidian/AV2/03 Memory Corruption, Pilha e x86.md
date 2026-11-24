**Anterior:** [[00 Índice AV2]]

# Memory Corruption, Pilha e x86

*Escrita a partir dos slides 0x09 (1–31), da transcrição da aula Memory Corruption (parte 1) e das gravações de 15/10 (layout, pilha, chamada de função) e 20/10 (revisão de prólogo e epílogo). Onde a aula acrescenta algo ao slide, o texto diz "na aula". A seção "Onde isso já caiu" vem das provas anteriores de AV2; os itens que não aparecem na transcrição estão marcados como "confirmar se o professor deu em aula".*

Até a AV1, toda falha estudada (XSS, IDOR, sessão, autenticação) vivia na camada de aplicação web. Aqui o terreno muda: a falha vive dentro da memória do próprio processo, em programas compilados. O raciocínio de causa raiz continua o mesmo de [[07 XSS]]: alguém confiou em algo que não deveria, e um adversário aproveitou.

## O que é Memory Corruption

<mark style="background: #fff3a3;">Vulnerabilidades de corrupção de memória são falhas de segurança em software que permitem a um adversário modificar ou corromper a memória de um programa de computador de maneira não intencional</mark>. O programa roda normalmente, mas algo na memória dele é alterado de um jeito que ele nunca esperou, e a consequência é que o adversário passa a fazer coisas que, em teoria, não deveria.

É uma classe de vulnerabilidades, não uma falha única. Os exemplos que o slide cita:

- Stack-based buffer overflow (o foco desta e da próxima nota).
- Use-after-free.
- Integer overflow.
- Format string.

<mark style="background: #ffb3b3;">Todas elas envolvem a exploração de erros de programação: o programa recebe dados sem fazer as verificações adequadas ou manipula a memória de maneira incorreta.</mark> O erro está no código, não na linguagem em si.

<mark style="background: #fff3a3;">Corromper memória não exige desviar o fluxo de execução nem sobrescrever o endereço de retorno.</mark> Basta que o dado corrompido seja outra coisa que o programa usa para decidir algo: uma variável de controle como uma flag de permissão, ou um ponteiro para outra estrutura que fica logo ao lado na memória. Nesse caso o programa continua seguindo a sequência normal de instruções, mas toma uma decisão diferente porque o dado que ele lê para decidir foi alterado. (Gabarito de AV2 anterior, 2025.2 Q1-C e Q6: corromper uma variável como `is_admin`, ou a relação entre ponteiros adjacentes, muda o comportamento lógico do programa sem alterar nenhuma instrução.)

Por que isso aparece em C e C++? Porque são linguagens de alto desempenho que não fazem uma série de checagens automáticas, deixando essa responsabilidade para o programador. O professor deu dois exemplos de onde isso pesa:

- <mark style="background: #b3f0b3;">Um servidor web recebe a requisição HTTP, trata cada cabeçalho e repassa à aplicação. Esse tipo de software precisa de desempenho e costuma ser escrito em C ou C++. Se a requisição trouxer algo inesperado, a aplicação trata de forma errada, e no extremo o adversário executa um comando na máquina que roda o servidor.</mark>
- <mark style="background: #b3f0b3;">Um leitor de PDF também é escrito em C ou C++. Um PDF malicioso, ao ser aberto, manipula a memória da máquina da vítima e, em última instância, executa código.</mark>

A linguagem, portanto, não é "ruim". Ela cobra experiência de quem programa. O professor lembrou que muita gente já passou pela sensação de que o programa em C não faz o que deveria, quando na verdade faz exatamente o que o código mandou.

Duas linguagens populares fogem desse padrão por serem memory safe por padrão:

- Go e Rust: as checagens de memória são feitas pelo compilador, por especificação da linguagem.
- Mas ambas permitem declarar blocos unsafe, nos quais a garantia é desligada de propósito, tipicamente por desempenho.

Na aula de 15/10 o professor reforçou três pontos sobre isso:

- <mark style="background: #fff3a3;">Memory safety é propriedade do modelo da linguagem (as checagens que a especificação manda o compilador fazer), não uma otimização opcional do compilador.</mark> Dentro de um bloco unsafe a garantia some só naquele trecho; fora dele continua valendo.
- Em C quem controla o tamanho do buffer é o programador. Em Java, Go, Python e Ruby quem controla é o compilador ou o interpretador. Frase dele em tom de aviso: o compilador não vai salvar quem escreve C, porque C não é memory safe. Se fosse, ele salvaria.
- C não checa fronteiras de array por herança: na aula de 20/10 ele explicou que a linguagem preserva isso para não quebrar a compatibilidade com o passado, e que Go e Rust tentam um meio-termo. Sobra ao programador a tarefa de checar.

<mark style="background: #ffb3b3;">O critério que decide se uma linguagem está sujeita a essa classe de falha não é ela ser interpretada ou compilada — é se o modelo dela faz checagem de memória.</mark> (Gabarito de AV2 anterior, 2024.2 Q2-E: dizer que "ocorre em qualquer linguagem não interpretada" é falso; linguagens interpretadas costumam ter proteções nativas justamente porque gerenciam a memória automaticamente, não porque são interpretadas.)

Um detalhe que o professor fez questão de separar: o array de tamanho fixo em C só tem tamanho fixo porque a sintaxe da linguagem o trata como estático. Isso não tem relação com memory safety. Escrever 11 posições num array de 10 não dá erro na hora: o valor é gravado e corrompe o que estiver ao lado, que pode ser outra variável ou uma estrutura de controle. A correção é no código: ler no máximo N bytes e ignorar o excedente.

## O que é Buffer Overflow

<mark style="background: #fff3a3;">Um buffer overflow ocorre quando um dado copiado para uma região de memória excede o espaço originalmente reservado para tal.</mark> A analogia usada em aula é o copo: se cabe uma quantidade de água e você coloca mais, transborda. Com memória é igual. Se você reserva uma área e escreve nela mais do que cabe, algo vai ser atingido, seja ou não explorável depois.

<mark style="background: #fff3a3;">Buffer overflow é a forma mais comum de bug de corrupção de memória, e sua variante mais comum é o Stack-Based Buffer Overflow, ou simplesmente Stack Overflow.</mark> Na [[04 Stack Overflow, Shellcode e ret2libc|próxima nota]] ele é desmontado. Antes, é preciso entender onde a pilha vive e como ela funciona.

## Páginas de memória e isolamento entre programas

Sistemas operacionais modernos, junto com os processadores, fornecem aos programas em execução uma abstração chamada página de memória. <mark style="background: #fff3a3;">Páginas de memória fazem o programa agir como se pudesse endereçar toda a memória física do computador</mark>, mesmo dividindo essa memória com vários outros programas.

Isso produz um isolamento lógico entre programas: o programa A não consegue ler diretamente os dados que estão na memória do programa B.

- Quem implementa o mecanismo é um componente de hardware dentro da CPU, a MMU (Memory Management Unit). O sistema operacional interpreta e gerencia, mas a implementação é do processador.
- Cada programa recebe a sua página própria e "enxerga" o espaço inteiro como se fosse só dele.
- <mark style="background: #b3f0b3;">Antigamente a memória era de acesso físico direto, e um programa podia ler a memória de outro. Hoje o Firefox não lê os dados do Chrome nem da calculadora.</mark>
- Memória virtual aqui não tem relação com máquina virtual. Significa apenas que o endereço que o programa vê não corresponde a uma posição física fixa.
- O mesmo dado pode estar na RAM, no cache da CPU ou até em disco. Quem decide é o sistema operacional junto com o processador, por critérios como frequência de uso.

Nos estudos, o programa é sempre visto como se tivesse a memória inteira, sabendo que fisicamente ela pode estar espalhada.

Na aula de 15/10 o professor acrescentou a ideia de que essa memória virtual existe como ideia, não como RAM reservada: se cada um de cem programas tivesse de fato 4 GB, a máquina não aguentaria. O mapeamento para a memória física é feito sob demanda, em tempo de acesso, e a MMU é configurada pelo sistema operacional. Ele comparou com um mapa de jogo que só é construído quando o jogador chega ao lugar.

## Layout de memória (x86, 32 bits)

Para um Linux em arquitetura Intel x86 de 32 bits, <mark style="background: #fff3a3;">o espaço de endereçamento vai do endereço mais baixo ao mais alto, totalizando 4 GB endereçáveis</mark>. A organização é uma convenção combinada entre quem desenvolve sistemas operacionais e processadores. Sem ela, o programa não saberia nem como começar.

Do endereço mais alto para o mais baixo:

- **Kernel (1 GB).** Reservado ao kernel do sistema operacional. O kernel é só um programa, mas roda com privilégio mais alto. Daí a divisão entre User Land (onde roda o seu programa) e Kernel Land. Para fazer algo que exige privilégio, como ler da rede ou de um arquivo, o programa chama o kernel por meio de uma chamada de sistema (system call), que gera uma interrupção.
- **Stack (pilha).** Guarda variáveis locais (no escopo da função), o endereço de retorno etc.
- **Heap.** Região para alocação dinâmica de memória, tradicionalmente por malloc e new e liberada por free e delete.
- **BSS.** Variáveis estáticas ainda não inicializadas.
- **Data.** Variáveis estáticas explicitamente inicializadas.
- **Text.** O código do programa em execução. Ao executar um programa, o sistema o carrega do disco para a memória e coloca as instruções no segmento Text.

Dois detalhes que o professor destacou:

- <mark style="background: #ffb3b3;">Heap, aqui, é o nome de uma região de memória. Não tem relação com a estrutura de dados heap (a árvore).</mark>
- A pilha cresce para endereços mais baixos. A heap tende a crescer para endereços mais altos e sofre fragmentação: ao liberar um pedaço no meio, surge um buraco que pode ser reutilizado depois. A pilha não fragmenta, porque só se coloca e tira do topo.

Bibliotecas, segundo a aula de 15/10, aparecem de duas formas:

- Na ligação (linkagem) dinâmica, o programa não carrega o código da biblioteca. O loader resolve as referências na carga ou sob demanda, e a biblioteca fica numa região entre a heap e a stack. No Linux é um objeto compartilhado (extensão so); no Windows, uma DLL. Vários programas compartilham a mesma cópia.
- Na ligação estática, o código da biblioteca é copiado para dentro do programa e fica no segmento Text, como se tivesse sido escrito nele.

Isso importa porque, na linkagem dinâmica, a libc já está mapeada no processo mesmo que o programador não tenha pedido, o que é a base do ret2libc da [[04 Stack Overflow, Shellcode e ret2libc|próxima nota]].

## A pilha (Stack)

<mark style="background: #fff3a3;">A pilha é uma estrutura de dados LIFO, em que o último a entrar é o primeiro a sair.</mark> Os slides resumem cinco propriedades:

- É LIFO.
- Cresce "decrescendo": ao empilhar, o endereço do topo diminui.
- Armazena variáveis locais.
- Armazena parâmetros de função.
- Armazena o endereço de retorno.

Sobre os parâmetros, a aula de 15/10 corrigiu a leitura literal do slide: <mark style="background: #ffb3b3;">parâmetros costumam ir pela pilha, mas também podem ir por registrador, e não é a pilha o único caminho.</mark> Registradores são em número limitado, então um compilador pode escolher passar parâmetros de forma arbitrária, em especial com funções variádicas. Quando se passa uma referência, o que viaja é um ponteiro (um endereço), e o objeto pode estar na heap. O professor chamou a pilha de "hiperconveniente" para isso, não de obrigatória.

Esse último ponto é o que importa para segurança. Quando uma função é chamada e termina, o programa precisa saber para onde voltar, e essa informação fica salva na pilha. Também é por isso que a variável local só existe durante a execução da função: o espaço dela na pilha deixa de ter referência quando a função retorna.

## Registradores: EIP, ESP e EBP

Para acompanhar a pilha, a aula usa apenas três registradores de propósito específico da arquitetura x86. O professor pediu explicitamente que se conheçam estes três registradores e as cinco instruções da próxima seção, e deu o motivo: sem entender como funciona uma chamada de função em assembly não se entende o bug de stack overflow, e os tutoriais da internet viram só receita.

- **EIP (Extended Instruction Pointer):** aponta para o endereço de memória da próxima instrução a ser executada. As instruções do programa estão no segmento Text, e o EIP indica qual delas o processador executa agora.
- **ESP (Extended Stack Pointer):** aponta para o topo da pilha.
- **EBP (Extended Base Pointer):** aponta para a base do stack frame da função em execução. Na aula: ele existe para viabilizar uma função chamando outra, que chama outra; sem uma referência de base não há como preservar o estado da pilha entre as chamadas.

<mark style="background: #ffb3b3;">Registradores são parte da CPU. Nenhum registrador fica na memória RAM, nem na pilha.</mark> A CPU tem um estado, formado pelos valores desses registradores, e executa o programa com base no que está na memória e nesse estado. Dizer que o ESP, por exemplo, está na pilha é falso. O professor insistiu nesse ponto, e é o tipo de afirmação que serve de pegadinha.

## Instruções: PUSH, POP, CALL, RET e LEAVE

São as instruções necessárias para entender uma chamada de função. Em 32 bits a pilha opera em múltiplos de 4 bytes (uma DWORD).

- **PUSH:** coloca o valor indicado no topo da pilha e subtrai 4 do ESP. Como a pilha cresce para baixo, empilhar diminui o ESP.
- **POP:** tira o valor do topo, grava no local indicado e soma 4 ao ESP.
- **CALL:** faz duas coisas na mesma instrução. <mark style="background: #fff3a3;">O CALL salva na pilha o endereço da instrução seguinte (o endereço de retorno) e altera o EIP para o endereço da função chamada.</mark> Assim o programa sabe voltar depois. Na aula: <mark style="background: #ffb3b3;">o JMP só desvia o EIP e não salva nada; quem salva o endereço de retorno é o CALL.</mark> O professor chamou esse endereço de ponto nevrálgico da exploração do bug.
- **RET:** altera o EIP com o valor que está no topo da pilha. Como o CALL deixou lá o endereço da instrução seguinte, o programa retoma exatamente de onde saiu.
- **LEAVE:** na prática são duas operações em uma. O ESP passa a valer o que está no EBP (descartando o espaço do frame) e o EBP recebe o valor que está no topo da pilha. É o inverso do início do prólogo. Na aula de 20/10 o professor mostrou o LEAVE desdobrado nessas duas instruções (mover o EBP para o ESP, depois tirar o topo da pilha para o EBP) para deixar claro que o epílogo é literalmente o oposto do prólogo, e que o RET vem em seguida e usa o que ficou no topo.

Nenhuma dessas instruções é uma "função" no sentido de linguagem de alto nível: são ações que o processador sabe executar.

## Stack frame, prólogo e epílogo

Quando uma função chama outra, cada chamada ganha o seu próprio pedaço da pilha, o stack frame. <mark style="background: #fff3a3;">Stack frame é o espaço da pilha reservado para a execução de uma chamada de função, enquanto ela está em execução.</mark> Uma função que chama outra faz a pilha ficar com dois frames empilhados.

O frame é preparado e desfeito por duas etapas padronizadas pelo compilador:

- **Prólogo.** Prepara a pilha para a função. São três passos: salvar na pilha o EBP do chamador, fazer o EBP apontar para a base do novo frame e subtrair do ESP o espaço necessário para as variáveis locais. Esse espaço é calculado de forma estática pelo compilador, a partir das variáveis locais declaradas.
- **Epílogo.** Desfaz isso e devolve o fluxo ao chamador. Ele descarta o frame, restaura o EBP do chamador e termina com o RET, que lê o endereço de retorno no topo da pilha.

O que a aula acrescenta ao slide (15/10 e 20/10):

- <mark style="background: #ffb3b3;">Prólogo e epílogo não são opcionais nem uma escolha de estilo: eles precisam existir para que uma chamada de função em assembly funcione.</mark> Quando o fluxo volta do RET, a pilha precisa estar no mesmo estado em que estava antes da chamada. Se estiver diferente, o programa quebra. É essa coesão que prólogo e epílogo garantem. São convenção do compilador, sem relação com a lógica de negócio da função.
- Por que salvar o EBP em vez de só somar de volta ao ESP no epílogo: o professor explicou que não há garantia de onde o ESP termina ao fim da função, então o compilador guarda o EBP como referência fixa da base do frame. A fala está com ruído de ASR no trecho final; o ponto firme é a ideia de referência de base.
- O tamanho do frame é decidido pelo compilador de forma estática, a partir das variáveis locais declaradas e arredondado para um múltiplo de 4 (alinhamento da pilha). O programador define o tamanho do buffer indiretamente, ao declarar as variáveis.
- Cada CALL cria um frame novo, inclusive em recursão. Por isso a mesma função tem variáveis locais diferentes a cada chamada, e a variável local só existe enquanto a função executa.
- Ao voltar de uma função, o conteúdo antigo do frame não é apagado. <mark style="background: #fff3a3;">Liberar ou desalocar memória só muda a marcação de quais posições estão em uso, não limpa o conteúdo.</mark> O que sobra num frame novo pode ser lixo de chamadas anteriores. Limpar de verdade fica por conta do programador, que sobrescreve explicitamente, ou de recursos da linguagem para dados críticos; o coletor de lixo elimina referências, não apaga o conteúdo.

Pontos que costumam cair:

- <mark style="background: #ffb3b3;">Prólogo e epílogo mexem na pilha, nunca na heap.</mark>
- O prólogo aloca o frame e o epílogo é quem o desfaz. Não é o prólogo que desaloca.
- O prólogo é a primeira parte da função chamada, executado depois do CALL. Não vem antes dele.
- Os valores que moram dentro do frame ou logo acima dele são as variáveis locais, o EBP salvo do chamador e o endereço de retorno. O endereço de retorno é o ponto sensível de toda essa história: é ele que o stack overflow sobrescreve, como se vê em [[04 Stack Overflow, Shellcode e ret2libc]].

Existe uma animação opcional dessa sequência em `aulas-html/animacao-stack-overflow-prologo-epilogo.html`, mas a nota vale por si só.

## Onde isso já caiu

Afirmações reais das AV2 anteriores sobre estes temas. O padrão é afirmação geral com pegadinha em absolutos como "sempre", "exclusivamente" e "nunca".

**Prólogo e epílogo (AV2 2024.2 Q1, V/F)**

- Prólogo e epílogo servem para alocar dados na heap, ou o prólogo desaloca estruturas na heap → falso. Eles gerenciam a pilha.
- O prólogo serve para desalocar estruturas na pilha → falso. O prólogo aloca (por exemplo, subtraindo do ESP) e o epílogo desfaz.
- O epílogo restaura o estado da pilha, de modo que o stack frame seja ignorado depois → verdadeiro.
- O prólogo é executado imediatamente antes do CALL → falso. É a primeira parte da função chamada, depois do CALL.

**Corrupção de memória, definição (AV2 2024.2 Q2, V/F)**

- Permite modificar ou corromper a memória de um programa de forma não intencional → verdadeiro.
- É injeção de SQL em banco de dados → falso. SQL injection é falha de aplicação, não de corrupção de memória.
- Serve exclusivamente para negação de serviço → falso. Pode dar execução de código, não só queda do programa.
- Só é explorável a partir de uma máquina com acesso ao terminal → falso. Pode ser explorada remotamente, por exemplo por rede contra um serviço vulnerável. A aula deu o exemplo do servidor web recebendo requisições.
- Pode ocorrer em qualquer linguagem não interpretada → falso. O critério do gabarito é a linguagem não ser memory safe, como C e C++, e linguagens interpretadas costumam ter proteções nativas.
- Relacionado (AV2 2024.2 Q5-A): memory corruption está intimamente ligada a programas escritos em linguagens que não são memory safe → verdadeiro.

**Isolamento, stack frame e linguagens (AV2 2025.1 Q3, V/F)**

- A paginação de memória isola programas, e o programa A não endereça a memória do B diretamente → verdadeiro.
- O stack frame é o espaço na pilha reservado para a função, alocado no prólogo e desalocado no epílogo → verdadeiro.
- C permite ataques de corrupção de memória (redirecionar fluxo, executar shellcode) porque não é memory safe → verdadeiro.
- Java, Python, JavaScript e Ruby têm gerenciamento automático de memória e checagens que evitam a corrupção **direta** de memória → verdadeiro no gabarito. Repare na palavra "direta": o gabarito não diz que essas linguagens são imunes a todo tipo de falha, só que o mecanismo de corrupção de memória descrito nesta nota (escrever fora dos limites de um buffer e atingir dado vizinho) não se aplica a elas do mesmo jeito.
- Por C não ser memory safe, é impossível escrever em C um programa não vulnerável → falso. Boas práticas, como evitar funções inseguras e usar strncpy em vez de strcpy, permitem escrever código seguro. A linguagem não é segura por padrão, mas isso não condena todo programa.

**Primitivas e mitigações (AV2 2025.2 Q1, V/F)** (cobrado em prova; confirmar se o professor deu em aula, pois não aparece na transcrição desta turma)

- Corrupção de memória pode quebrar regras estruturais do programa mesmo sem alterar byte sensível, desde que a relação entre objetos ou ponteiros seja alterada → verdadeiro.
- Alguns casos só se manifestam depois do erro original, quando o programa acessa a região corrompida → verdadeiro. É o efeito retardado: o erro ocorre em um momento e o travamento só aparece depois.
- Dá para influenciar decisões lógicas do programa corrompendo estruturas usadas em validações, sem desviar o fluxo de controle → verdadeiro. Exemplo do gabarito: alterar uma variável de controle como is_admin.
- A exploração pode ser não determinística, dependendo do layout de memória, de interações prévias e de decisões do sistema operacional → verdadeiro.
- ASLR, DEP e canários combinados garantem que o atacante não derive nenhuma primitiva de leitura, escrita ou fluxo → falso. Elevam o custo, mas não garantem invulnerabilidade, pois um vazamento de memória pode neutralizá-los.

**Stack frame e controle de fluxo (AV2 2025.2 Q3, escolha única; gabarito D)**

- Correta: a instrução CALL empilha o endereço de retorno (o da próxima instrução) e transfere o controle para o endereço da função chamada. A aula confirma: CALL salva o retorno, JMP só desvia.
- Erradas por motivos que esta nota cobre: CALL não grava EAX na pilha; o prólogo não "ajusta o EIP" (ele salva o EBP do chamador, aponta o EBP para a base do frame e reserva espaço), e o epílogo não restaura o EIP a partir de EAX (quem devolve o fluxo é o RET, lendo o topo da pilha); o RET não recupera EBP, ele lê o endereço de retorno e o coloca em EIP; e o stack frame é criado na pilha, com prólogo e epílogo nem opcionais nem raros.

**Primitivas lógicas (AV2 2025.2 Q6, escolha única; gabarito B)**

- Correta: um estado interno inconsistente, resultado de corrupção de memória, pode permitir que o atacante influencie decisões lógicas do programa mesmo sem alterar explicitamente o fluxo de controle, desde que estruturas usadas para validação sejam comprometidas.
- Erradas: que só é explorável alterando instruções diretamente, que com ASLR e DEP a corrupção sempre se limita a travar o programa, que Rust sofre corrupção na execução normal, e que tudo depende só do compilador. Sobre Rust, a aula dá o critério: a garantia vem do modelo da linguagem e só é desligada localmente em blocos unsafe.

---
**Próxima:** [[04 Stack Overflow, Shellcode e ret2libc]]
