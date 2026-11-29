**Anterior:** [[03 Memory Corruption, Pilha e x86]]

# Stack Overflow, Shellcode e ret2libc

*Fontes: slides 0x09 (32–46), trecho final da transcrição da aula "Memory Corruption" (parte 1), as gravações de 20/10 (shellcode, NOP sled, escalonamento de privilégio) e 22/10 (NX/DEP, ret2libc, ROP, ASLR, canário, correção) e, nas seções finais, gabaritos e provas de AV2 (2023.2 a 2025.2). Onde a aula acrescenta algo ao slide, o texto diz "na aula". Trechos em que o áudio (ASR) ficou ambíguo estão marcados como "a confirmar".*

## Stack-based buffer overflow

<mark style="background: #fff3a3;">Um stack-based buffer overflow é uma vulnerabilidade que ocorre quando um programa tenta armazenar mais dados em um buffer do que ele foi projetado para acomodar.</mark> Se o programa não verifica a quantidade de dados que está sendo armazenada, o atacante consegue sobrescrever dados do programa — em especial o endereço de retorno da função, que controla o fluxo de execução. Em C, quem deveria fazer essa checagem é o programador, porque a linguagem não é memory safe.

O mecanismo, na ordem em que as coisas são atingidas:

- O buffer vive dentro do stack frame da função, e a escrita nele avança de endereços menores para endereços maiores.
- Ao ultrapassar o limite do frame, os primeiros bytes a mais caem sobre o EBP salvo (o valor do EBP do chamador, guardado no prólogo).
- Mais alguns bytes e a escrita atinge o endereço de retorno.
- Quando a função termina, o epílogo restaura o EBP e o RET lê o endereço de retorno — que agora é um valor escolhido pelo atacante.

Por isso há duas direções ao mesmo tempo, e confundi-las é fácil: a pilha cresce para endereços menores quando alguém empilha, mas o buffer enche para endereços maiores quando alguém escreve nele.

O exemplo da aula usa um preenchimento repetido com a letra A, só para ser fácil de reconhecer na pilha:

- Quatro bytes a mais ("AAAA") sobrescrevem o EBP salvo.
- Mais quatro bytes sobrescrevem o endereço de retorno, que passa a valer o padrão de bytes correspondente a essas letras.
- No RET, o processador tenta continuar a execução nesse valor, que não corresponde a nenhum endereço mapeado — e o programa recebe um SIGSEGV (segmentation fault).
- O professor explica por que o crash é o resultado comum de um valor aleatório: o espaço de endereços é enorme e a chance de cair num lugar que tenha instrução válida é muito pequena.

O ponto central não é o crash, é o que ele prova. <mark style="background: #b3d9ff;">eu sou capaz de escolher pra onde o programa retorna e por consequência eu sou capaz de controlar o [EIP]</mark> — essa é a conclusão que ele tira da demonstração. Quem controla o EIP escolhe qual código roda a seguir.

Sobre o que se faz com esse controle, a fala do professor é que apenas ler dados do programa em execução costuma servir pouco; na prática, o que interessa é executar comandos — e o resultado mínimo é derrubar o programa. A exploração em si (para onde apontar o EIP) é o assunto das próximas seções e, segundo ele, da aula seguinte.

<mark style="background: #ffb3b3;">O programa não precisa ter sido feito para isso: basta que ele não verifique o tamanho do dado, e o adversário passa a escolher o valor do EIP.</mark>

## Stack overflow (esgotamento da pilha) não é stack-based buffer overflow

Os dois nomes têm "stack" e "overflow", e a prova usa isso como armadilha. O professor faz questão de separar:

- **Stack-based buffer overflow** (o assunto desta aula): escrever mais dados do que cabe num buffer da pilha, corrompendo o que está adjacente, como o endereço de retorno.
- **Stack overflow no sentido do site StackOverflow** (esgotamento da pilha, stack exhaustion): chamar funções sem parar, tipicamente por recursão sem condição de parada, até não haver mais espaço na pilha para criar um novo frame. O sistema não consegue alocar espaço e o programa cai.

A diferença é de causa e de efeito: um é escrita fora do limite de um buffer; o outro é consumo de todo o espaço disponível porque nenhuma chamada retornou. <mark style="background: #ffb3b3;">Recursão infinita não é buffer overflow.</mark> Esse é um dos motivos pelos quais ele não gosta muito de funções recursivas: um descuido esgota a pilha.

## Shellcode

O slide apresenta a motivação: redirecionar o fluxo de execução é uma prova de conceito do stack overflow, mas o que o atacante tipicamente quer é obter uma shell (spawn a shell) a partir do programa vulnerável. Uma das formas tradicionais é o shellcode.

<mark style="background: #fff3a3;">Um shellcode é um fragmento de código de baixo nível, escrito em linguagem assembly, projetado tipicamente para ser injetado em um programa a fim de explorar uma vulnerabilidade e fornecer acesso privilegiado a um sistema.</mark> O nome vem do objetivo principal: dar acesso a um shell, a interface de linha de comando do sistema operacional.

O fluxo para construir um shellcode tem duas etapas:

- Escrever um programa em assembly que faz o que se deseja.
- Extrair os opcodes desse programa — os bytes de código de máquina.

Com o shellcode em mãos, é preciso colocá-lo na memória do programa vulnerável. O slide responde à pergunta "onde injetar?" com uma palavra: a pilha — o mesmo buffer que está sendo transbordado.

<mark style="background: #ffb3b3;">Shellcode não é uma sequência de comandos bash: é uma sequência de opcodes, código de máquina executado diretamente pela CPU depois que o EIP é desviado até ele.</mark>

## NOP sled

Na aula, o professor mostrou um problema prático de calcular exatamente o endereço de retorno: a posição da pilha varia de uma execução para outra (muda, por exemplo, dependendo de rodar o programa dentro ou fora de um depurador), então o atacante raramente acerta de primeira o endereço exato do começo do shellcode. A solução que ele descreve é o NOP sled ("escorregador de NOP").

<mark style="background: #fff3a3;">NOP é uma instrução de processador que não faz nada: ela só avança para a próxima instrução.</mark> A ideia é preencher a pilha com uma sequência longa de NOPs logo antes do shellcode. Se o endereço de retorno cair em qualquer ponto dessa sequência — não precisa ser o primeiro nem o último — a execução "escorrega" instrução por instrução até alcançar o shellcode de qualquer forma. É esse efeito de tolerância à imprecisão que dá nome à técnica: em vez de precisar acertar um único endereço exato, o atacante acerta uma faixa inteira de endereços.

Se o retorno cair antes do início do sled ou depois do fim dele, o resultado costuma ser o mesmo tipo de falha de um endereço de retorno aleatório: segmentation fault, ou, se o byte aleatório por coincidência parecer uma instrução válida, um erro de instrução ilegal.

## Por que a pilha deixou de ser executável: NX/DEP

Na aula, o professor explica que colocar e executar código diretamente na pilha é uma exceção, não a regra — normalmente é só quem faz esse tipo de exploração que faz isso. Por isso os sistemas modernos adotam uma proteção que marca a página de memória da pilha como não executável.

<mark style="background: #fff3a3;">NX/DEP (Data Execution Prevention) é uma proteção, em cooperação entre compilador, sistema operacional e processador, que marca certas páginas de memória (como a da pilha) como não executáveis.</mark> Se o fluxo de execução for desviado para dentro de uma página marcada assim, o processador recusa executar o que está lá e gera uma exceção, interrompendo o programa.

Um ponto que a prova gosta de testar: <mark style="background: #ffb3b3;">o NX/DEP não impede o atacante de desviar o EIP para onde quiser — ele só impede executar instruções a partir de uma página marcada como não executável. O bug continua existindo e continua explorável, só que por outra técnica.</mark>

Segundo o professor, hoje em dia os compiladores (ele cita o GCC) deixam a pilha não executável por padrão; essa prática se popularizou a partir de um projeto do kernel Linux chamado PaX, e depois foi incorporada por outros sistemas operacionais — *a confirmar: o motivo exato que ele deu para o surgimento do PaX ficou com áudio ruim na gravação.*

## Return-to-libc (ret2libc)

Uma alternativa a retornar para um shellcode é retornar para a biblioteca C. A técnica se chama Return-to-libc, ou ret2libc. Ela existe porque, muitas vezes, não é possível executar código na pilha por causa de proteções como o NX/DEP, presentes nos sistemas operacionais e nas CPUs.

<mark style="background: #fff3a3;">A ideia do ret2libc é explorar funções já presentes em bibliotecas compartilhadas, como a libc, para executar operações maliciosas sem precisar injetar código novo.</mark> O atacante aproveita funções legítimas, não escreve as próprias instruções.

- Uma das funções usadas é a system(): ao redirecionar o fluxo para ela, o atacante controla quais comandos serão executados.
- O comando é passado como parâmetro pela pilha: o parâmetro é uma referência a uma string.
- Como o código executado já existe no processo, não depende de a pilha ser executável.

Na aula, o professor resume o princípio geral por trás disso: o atacante só controla os valores que ficam na pilha, e é a partir desses valores que ele determina para onde o programa retorna — nunca precisa escrever instrução nenhuma, só escolher endereços e parâmetros. Ele também descreve que dá para encadear: depois de executar a função desejada (como a system()), o fluxo pode ser direcionado para outra função da libc, por exemplo uma que apenas encerra o programa de forma limpa, em vez de deixá-lo cair num estado inconsistente.

Comparando as duas técnicas, a diferença que a prova explora:

- **Shellcode:** o atacante injeta código na pilha (precisa que a pilha seja executável).
- **ret2libc:** o atacante reutiliza código que já está no processo (libc), sem injetar nada.

Uma forma prática de decidir qual técnica um enunciado está pedindo, a partir do racional por trás de AV2 2023.2 Q2 (que descreve um alvo sem ASLR, sem canário e sem libc instalada — não é uma regra tirada de um gabarito, é a lógica que o próprio enunciado impõe):

- Sem libc instalada, não há o que reaproveitar — só sobra o shellcode.
- Pilha marcada como não executável (NX/DEP) elimina o shellcode na pilha — sobra o ret2libc (ou ROP).
- A ausência de ASLR não decide sozinha entre as duas técnicas, mas facilita qualquer uma delas, porque os endereços ficam previsíveis de execução para execução.

## ROP e gadgets

Na aula, o professor apresenta o Return-Oriented Programming (ROP) como uma generalização do ret2libc: em vez de retornar só para uma função inteira da libc, a técnica encadeia retornos para pequenos trechos de instruções já existentes em qualquer parte do programa ou das bibliotecas carregadas — esses trechinhos são chamados de gadgets. Encadeando gadgets suficientes, é possível montar, em teoria, qualquer computação (ele usa o termo "Turing completo"), sem nunca injetar uma instrução nova. <mark style="background: #ffb3b3;">O ret2libc sozinho fica limitado às funções que já existem na biblioteca; para algo que a libc não oferece pronto, o ROP é o caminho mais geral.</mark>

## Como corrigir e mitigar

O slide parte de que é preciso entender em qual cenário o overflow ocorre no código, mas que a ideia geral é garantir que os dados copiados cabem no buffer alocado. As recomendações:

- Evitar funções sabidamente vulneráveis, trocando gets() por fgets(), strcat() por strncat() e strcpy() por snprintf(), entre outras.
- Garantir que o compilador, o sistema operacional e a CPU tenham recursos para dificultar a exploração: ASLR, Stack Canary e pilha não executável.

O slide apenas nomeia os três mecanismos. O que importa para a prova é a atitude: <mark style="background: #ffb3b3;">proteções dificultam a exploração, mas nenhuma delas sozinha garante que o overflow deixou de ser explorável.</mark> Além disso, evitar uma função perigosa como gets() não basta: qualquer manipulação incorreta do tamanho de um buffer causa o problema (ponto vindo do gabarito de AV2 2024.2 Q3-A, não dos slides).

Essa armadilha aparece de forma concreta numa questão dissertativa de AV2 2024.1 (ver tratamento completo em [[06 Format String]], porque a vulnerabilidade principal do trecho é format string, não falta de limite): o código usa `sprintf(mydata, buffer)`, onde `buffer` guarda texto derivado da entrada do usuário. A consequência que pertence a esta nota é indireta: dependendo dos especificadores de formato que vierem dentro de `buffer`, essa chamada pode escrever em `mydata` mais do que os bytes reservados para ele — ou seja, um overflow que nasce do controle sobre o *formato*, não de uma função de cópia simplesmente "sem limite" como `strcpy`. <mark style="background: #ffb3b3;">Ter usado uma função segura num passo (o snprintf anterior) não protege o passo seguinte: o risco aqui não é o tamanho do dado copiado, é o papel que esse dado assume na chamada seguinte.</mark>

Na aula, o professor acrescenta uma nuance: não é que uma função como strcpy() seja proibida — ela pode ser usada quando há garantia de que o dado cabe no destino. O problema é usá-la sem essa garantia. A recomendação central, nas palavras dele, é não escrever no buffer mais do que ele comporta; trocar por uma função que recebe o tamanho do destino (fgets(), strncat(), snprintf()) é uma forma de impor esse limite de forma automática. Ele também comenta que essas versões com limite têm um custo pequeno de desempenho (a checagem extra a cada escrita), que só costuma importar em código com exigência de desempenho muito alta — nesse caso cabe ao programador conhecer bem as limitações da linguagem, não abrir mão da checagem por padrão.

## Impacto: escalonamento de privilégio

Na aula, o professor usa a escalação de privilégio como exemplo do que esse tipo de controle de fluxo serve na prática, não como uma técnica nova: se um programa vulnerável é executado com permissões elevadas (ele cita o bit SUID do Linux, usando o binário ping como exemplo — ping manipula pacotes de rede de baixo nível e por isso roda com privilégio alto mesmo quando qualquer usuário o executa), explorar um bug de corrupção de memória nesse programa dá ao atacante o mesmo nível de privilégio que o programa tinha. <mark style="background: #b3f0b3;">É o mesmo raciocínio do controle do EIP, só que o ganho concreto é privilégio no sistema, não só desviar o fluxo.</mark>

## ASLR

<mark style="background: #fff3a3;">ASLR (Address Space Layout Randomization) torna aleatória, a cada execução, a posição onde o programa e as bibliotecas carregadas (como a libc) ficam na memória.</mark> Na aula, o professor explica o mecanismo central: o que muda de execução para execução é só a posição base; a ordem interna da biblioteca — a distância relativa entre as funções dentro dela — continua sempre a mesma. É por isso que, se o atacante conseguir descobrir (vazar) um único endereço dentro da biblioteca, ele consegue calcular o deslocamento (offset) entre esse endereço e a base, e a partir daí recalcular a posição de qualquer outra função que precise.

<mark style="background: #ffb3b3;">ASLR dificulta o ret2libc e o ROP, mas não os torna impossíveis: um vazamento de memória anula a proteção.</mark> O professor também comenta que, em sistemas de 32 bits, o espaço de endereços é pequeno o bastante para a aleatoriedade ser contornável; em 64 bits, o espaço é tão maior que, sem um vazamento, resta pouco além de força bruta — *a confirmar: o trecho sobre uma variante de ASLR aplicada ao espaço do kernel ficou com áudio muito ruim na gravação, então não entra aqui com confiança.*

## Canário (stack canary)

<mark style="background: #fff3a3;">O canário é um valor colocado pelo compilador, no prólogo da função, entre as variáveis locais e o endereço de retorno salvo. No epílogo, antes do RET, o compilador insere instruções que conferem se esse valor continua intacto; se ele foi alterado, o programa é interrompido e um alerta de corrupção da pilha é emitido, antes mesmo de tentar usar o endereço de retorno corrompido.</mark> *A confirmar: a posição exata do canário em relação ao EBP salvo ficou ambígua no áudio da aula — o professor parece dizer que pode vir tanto antes quanto depois dele.*

A lógica de defesa, no termo que um gabarito de prova usa: num transbordamento linear (a escrita contínua de um stack-based buffer overflow comum), para atingir o endereço de retorno o atacante é obrigado a passar por cima do canário primeiro — por isso o canário é corrompido antes mesmo de o RET acontecer. <mark style="background: #b3f0b3;">O professor usa a analogia do canário usado em minas de carvão: ele tem capacidade pulmonar menor que a de uma pessoa, então morre antes de um vazamento de gás afetar os mineiros — funciona como um aviso antecipado. Na pilha, o "canário morre" (é corrompido) antes que o dano real (o desvio do fluxo de execução) aconteça.</mark>

<mark style="background: #ffb3b3;">O canário não é incontornável: se o atacante descobrir o valor do canário por outro meio (por exemplo, um vazamento de memória), ele pode reescrevê-lo com o mesmo valor original antes de sobrescrever o endereço de retorno, e a checagem no epílogo passa normalmente.</mark>

## Onde isso já caiu

Enunciados reais de AV2, no formato afirmação resumida, veredito e por quê. Os gabaritos são os de `Downloads/Segurança/AV2/Avaliações Anteriores/`.

**AV2 2025.2, Q4 (escolha única, gabarito E):**
- Correta: o ret2libc contorna o DEP porque usa código já existente na libc, enquanto o shellcode falha em ambientes com NX quando está na pilha.
- Errada: "shellcode exige pilha não executável" (inverte a lógica).
- Errada: "com canários habilitados, shellcode e ret2libc ficam invariavelmente inviáveis" (o absoluto).
- Errada: "no shellcode o atacante reutiliza funções existentes e no ret2libc injeta instruções na pilha" (trocou as definições).
- Errada: "shellcode depende da localização exata de gadgets na libc, ret2libc não depende de offsets específicos" (troca os papéis: quem reaproveita a libc é o ret2libc).

**AV2 2025.2, Q8 (V/F com penalidade):**
- ASLR torna o ret2libc completamente inviável → F: pode ser contornado com vazamentos de memória.
- NOP sled ajuda a mitigar incerteza sobre o endereço do início do shellcode → V.
- DEP é suficiente para impedir a execução arbitrária via ret2libc → F: o ret2libc usa código legítimo.
- Com shellcode na pilha, o canário não impede a execução → F: o canário impede o retorno quando há transbordamento linear.
- O ret2libc depende de sobrescrever o endereço de retorno, mas não exige injetar shellcode → V.

**AV2 2025.1, Q4 (V/F):**
- Falta de espaço na pilha por excesso de chamadas "batendo" na heap é stack-based buffer overflow → F: isso é esgotamento da pilha.
- Shellcode é uma sequência de comandos bash → F: são opcodes.
- Ret2libc subverte proteções como a pilha não executável → V.
- Em sistemas modernos não é mais possível um buffer overflow porque as proteções resolvem → F.
- Corromper o endereço de retorno permite redirecionar o fluxo → V.

**AV2 2024.2, Q3 (V/F):**
- Pode ser evitado só evitando "funções perigosas" como gets() → F.
- Permite redirecionar o fluxo de execução → V.
- É tipicamente explorado sobrescrevendo o endereço de retorno, para um shellcode ou para código já presente → V.
- Ocorre na região de memória chamada pilha → V.
- Ocorre por chamadas recursivas até a pilha se chocar com a heap → F: isso é esgotamento da pilha.

**AV2 2024.2, Q4 (V/F, shellcode):**
- Sequência de bytes (opcodes) que representa uma ação maliciosa, tipicamente executar uma shell → V.
- É um script bash → F.
- É executado tradicionalmente em Python → F.
- O assunto nem foi visto em sala → F.
- Pode ser mitigado por "compilação estática de canários" → F: não é uma técnica reconhecida; quem impede a execução do shellcode é o DEP/NX.

**AV2 2024.2, Q5 (V/F, mitigações):**
- Memory corruption está ligado a linguagens que não são memory safe → V.
- Evitar funções sem checagem de tamanho (gets, strcat, strcpy) é boa prática → V.
- ASLR, Stack Canary e pilha não executável juntos são suficientes para prevenir a exploração → F.
- Em sistemas modernos não há necessidade de mitigação, é problema dos anos 90 → F.
- Só tornar aleatória a posição de memória basta → F: o ASLR sozinho cai com um vazamento de endereço.

**AV2 2023.2, Q1 e Q2 (dissertativas, sem gabarito no material):**
- Q1 pede o racional da exploração de um stack-based buffer overflow com ret2libc.
- Q2 dá um exploit parcialmente escrito, sem ASLR, sem canários e sem libc instalada, e pergunta qual técnica usar. A premissa de que a libc não existe exclui o ret2libc; por dedução, resta o shellcode — essa leitura é minha, não de um gabarito oficial.

**AV2 2024.1, Q1 (dissertativa, obrigatória, sem gabarito no material):**
- O código mostra um trecho que limita corretamente um buffer com `snprintf(buffer, sizeof(buffer), ...)` e, logo depois, usa `sprintf(mydata, buffer)` para copiar esse resultado para outro buffer do mesmo tamanho — sem limite nenhum na segunda chamada. Essa leitura é minha, não de um gabarito oficial.

---
**Próxima:** [[05 Integer Overflow e Wraparound]]
