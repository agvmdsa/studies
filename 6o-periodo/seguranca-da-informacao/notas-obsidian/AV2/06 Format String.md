**Anterior:** [[05 Integer Overflow e Wraparound]]

# Format String

*Fonte: slides 0x0B (54 slides, "Format String Vulnerabilities"), a gravação da primeira metade da aula (03/11) e, na seção final, as provas de AV2 anteriores. **Estado: slides + primeira metade da aula.** A gravação cobre definição, funções variádicas, anatomia da format string, o leak com `%x` e o impacto sobre canário e ASLR; termina antes da escrita arbitrária com `%n` (anunciada para a aula seguinte, que não está entre as gravações). O que veio só dos slides, só da aula ou só das provas está indicado no texto; o que continua sem fonte fica em cinza.*

## O que é uma Format String Vulnerability

<mark style="background: #fff3a3;">Format String Vulnerability é um tipo de vulnerabilidade de software que ocorre quando um programa usa dados fornecidos pelo usuário como um parâmetro de "string formatável" (format string) em uma função de saída formatada.</mark> Em outras palavras: o dado do usuário deixa de ser só conteúdo a ser impresso e passa a ser a própria instrução que diz à função *como* imprimir.

Segundo o slide, as consequências possíveis são:

- Execução arbitrária de comandos.
- Sobrescrita de memória.
- Vazamento de dados em memória.
- Subversão de mecanismos anti-corrupção de memória.
- Crash do programa.

É mais uma classe de corrupção de memória (a lista de classes está em [[03 Memory Corruption, Pilha e x86]]). E repete uma ideia que já apareceu na disciplina: a falha nasce quando o sistema não distingue dado de código. No [[07 XSS]] quem interpretava o dado como código era o navegador; aqui é a função de saída formatada.

## Funções de saída formatada e funções variádicas

Funções de saída formatada são funções de linguagens ou bibliotecas que permitem formatar e exibir dados de uma maneira específica. Em C, elas são implementadas como funções variádicas, e <mark style="background: #ffb3b3;">as limitações dessa implementação em C contribuem diretamente para a existência das vulnerabilidades de string formatada.</mark> Os exemplos do slide:

- `printf()`, `fprintf()`, `sprintf()`, `snprintf()`.
- `vfprintf()`, `vprintf()`, `vsprintf()`, `vsnprintf()`.

**Função variádica** (ou de número variável de argumentos) é uma função em C que pode receber um número indefinido de argumentos. É útil quando não se sabe, em tempo de compilação, quantos argumentos serão necessários. Os exemplos citados:

- Funções de lista (coleções).
- Funções utilitárias (soma, média, mediana).
- Funções de saída formatada.

O ponto central é como ela acessa o que foi passado, já que os parâmetros só são conhecidos na hora da chamada:

- A função variádica **espera que os parâmetros estejam disponíveis na pilha**.
- Ela os acessa por um **argument pointer** (no slide, `args`, via `va_list`/`va_arg`).
- Nas funções de saída formatada, espera-se pelo menos um argumento com a string formatável, seguido de uma lista possível de outros argumentos.

No exemplo do slide, `calculateAverage(5, 10.5, 8.2, 7.6, 9.3, 6.9)` sabe quantos valores ler porque o primeiro argumento (`count`) diz. Na `printf` não há um `count`: quem determina quantos argumentos serão lidos da pilha é a própria format string. Por isso, <mark style="background: #ffb3b3;">se quem escreve a format string é o adversário, é ele quem decide quantos valores a função vai tentar ler da pilha.</mark> (Esta última frase é a consequência que a nota tira dos dois slides, não uma citação deles.)

**O que a aula (03/11) acrescenta sobre funções variádicas:**

- O professor parte de uma estranheza: ao escrever uma função em C declara-se o nome e os parâmetros, e mesmo assim a `printf` aceita um número qualquer de argumentos. Isso é possível porque ela é uma função variádica, e não porque existam várias versões da `printf`.
- Função de saída formatada e função variádica não são a mesma coisa: as funções de saída formatada são um caso particular, a forma como se implementa uma função variádica. Ele observa que o `f` no fim do nome costuma indicar saída formatada.
- <mark style="background: #ffb3b3;">Em C, uma função variádica precisa ter pelo menos um argumento fixo (obrigatório); depois dele, o número de argumentos variáveis é livre.</mark> Na função de média do slide, o argumento fixo é o `count`.
- <mark style="background: #fff3a3;">Quem chama a função variádica precisa informar, direta ou indiretamente, a quantidade e o tipo dos argumentos fornecidos.</mark> Na função de média, a quantidade vem do `count` e o tipo é presumido (todos `double`). A função precisa dessas duas informações porque lê de uma determinada posição da pilha um determinado tipo.
- O argument pointer (`va_list`) guarda um contador interno de em que posição da lista a função está. Cada leitura entrega o argumento da vez e avança o ponteiro pelo tamanho do tipo lido. Esse suporte é parte da biblioteca padrão (libc); a especificação do C só define as assinaturas.
- Se a chamada declarar 6 argumentos mas fornecer 5, <mark style="background: #ffb3b3;">nada trava na hora: a função lê o que estiver naquela posição da memória, que ninguém colocou ali como argumento.</mark> Essa inconsistência entre o que foi declarado e o que foi passado é o que beneficia o adversário.
- O professor afirma que os problemas de corrupção de memória da format string decorrem de ela ser implementada como função variádica, e que não há, na prática, outra forma de implementar a `printf` com as mesmas capacidades sem uma função variádica.
- Ele também aponta o motivo de funções variádicas serem pouco populares: há uma fronteira entre quem define e quem chama a função, e quando ela é mal especificada surgem problemas, entre eles a corrupção de memória.

## Anatomia de uma format string

Uma format string é uma sequência de caracteres ordinários (tudo, exceto `%`) e de especificações de conversão:

- Os **caracteres ordinários** são simplesmente copiados para a saída.
- As **especificações de conversão** são consumidas como argumentos, processadas, e o resultado é escrito na saída.

Exemplo do slide (`hello.c`): em `printf("Bem-vindo, %s %s\n", argv[1], argv[2])`, o texto entre aspas é a string formatável e `argv[1]`, `argv[2]` são os parâmetros variáveis. Rodando `./hello Henrique Arcoverde`, sai "Bem-vindo, Henrique Arcoverde". <mark style="background: #b3f0b3;">Este exemplo já mostra o padrão correto: string formatável literal e o dado do usuário passado como argumento.</mark>

**Da aula (03/11):**

- O professor diz que, <mark style="background: #ffb3b3;">se o adversário controla apenas os argumentos seguintes, está tudo certo; se ele controla o primeiro argumento, a format string, "a casa caiu".</mark> Essa é a fala que organiza o resto do tema.
- Uma string sem nenhum especificador de conversão não é, de fato, uma format string: ele mostra que o compilador troca `printf("texto")` por `puts`, que é mais eficiente e não formata nada. Só há format string de verdade quando há especificador.
- A saída da função formatada não é necessariamente o terminal: pode ser uma variável ou buffer (caso do `sprintf`), um arquivo ou a rede.
- Os caracteres ordinários são copiados; cada especificador de conversão consome argumentos, os processa conforme o que foi pedido e só então escreve na saída.
- Como a `printf` sabe quantos argumentos ler, se não recebe um `count`: <mark style="background: #fff3a3;">a quantidade vem da contagem de especificadores (os caracteres de porcentagem) na format string, e o tipo vem do conversion specifier.</mark> É por isso que o conversion specifier é o único campo obrigatório: sem ele a função não saberia se o argumento é inteiro, ponteiro para string, `double` etc., nem quantos bytes tirar da memória para que o argument pointer passe a apontar para o próximo argumento.

Cada especificação de conversão tem esta forma geral:

```
%[flags][width][.precision][length-modifier]conversion-specifier
```

- **conversion specifier**: <mark style="background: #fff3a3;">é o único campo obrigatório e indica o tipo de conversão aplicada ao dado.</mark>
- **flags**: justificam a saída, definem prefixos octal/hexadecimal, sinais etc.
- **width**: número mínimo de caracteres na saída; se faltar, completa com espaços; se a saída for maior, não trunca.
- **precision**: inteiro não negativo; para inteiros é o mínimo de caracteres impressos, para ponto flutuante é o número de casas decimais ou de dígitos significativos.
- **length modifier**: especifica o tamanho do argumento utilizado.

O slide mostra um exemplo com os cinco campos de uma vez: `%-50.8lf` (flag `-`, width 50, precisão `.8`, length modifier `l`, specifier `f`).

Da tabela de conversion specifiers do slide (extraída do livro Secure Coding in C and C++, de Seacord), três importam para o resto da nota:

- **%s**: o argumento é um ponteiro para o primeiro elemento de um array de caracteres; os caracteres são escritos até o caractere nulo que termina a string.
- **%x** (junto com o, u, X): o argumento é um inteiro sem sinal, escrito em notação hexadecimal (ou octal/decimal, conforme a letra).
- **%n**: <mark style="background: #fff3a3;">o número de caracteres escritos até ali é armazenado no inteiro cujo endereço é dado como argumento; nenhuma conversão é feita, mas um argumento é consumido.</mark> É o único dos três que não exibe nada: ele **grava**. Na aula, o professor descreve o `%n` do mesmo jeito: grava, na variável de destino, a quantidade de caracteres impressos até aquele ponto, o que o torna "peculiar" entre os especificadores.

**Do gabarito (AV2 2025.2, Q10-B), não da aula — a gravação termina antes deste ponto:** <mark style="background: #fff3a3;">o atacante não escreve o valor do %n diretamente; ele o ajusta controlando quantos caracteres são impressos antes dele.</mark> O campo **width** é a alavanca disso: como ele força um mínimo de caracteres na saída (completando com espaços quando faltar), colocar especificadores com width maior ou menor antes do `%n` muda a contagem acumulada de caracteres impressos — e é essa contagem que o `%n` grava. Por isso o gabarito fala em "valores escritos via `%n` e modificadores de largura (width)": um não funciona sem o outro para alcançar um valor escolhido.

## Por que um printf sem argumentos suficientes quebra

Slides 36 a 43: um programa chama `printf("%s%s%s%s%s%s%s%s%s%s%s%s")`, sem nenhum parâmetro além da própria string. O que acontece:

- O especificador `%s` indica que o valor deve ser lido a partir dos parâmetros passados na chamada.
- Como a função é variádica e nada foi fornecido, ela **ainda assim espera os parâmetros na pilha** e tenta ler o valor presente nessas posições (no diagrama, células marcadas com "????", acima do endereço de retorno).
- Esses valores não são previsíveis: o programa lê dado que ninguém colocou ali como argumento.
- Eventualmente, a leitura cai numa região não mapeada e o resultado é um **segmentation fault**.

A causa do crash é a ausência dos parâmetros esperados, e não um erro dentro do `printf`. Sobre região não mapeada, ver as páginas de memória em [[03 Memory Corruption, Pilha e x86]].

**Da aula (03/11):** o professor segue o mesmo raciocínio: a `printf` conta os especificadores, espera um ponteiro para cada `%s`, e como nada foi passado "lê o que tiver na memória". Eventualmente ela chega numa referência que aponta para um lugar não mapeado, e o resultado é a falha de segmentação. Ele adianta o desfecho ("o spoiler é esse") antes de rodar o exemplo.

## O caso realista: printf(argv[1])

O slide 44 mostra um programa que faz `printf(argv[1])`, isto é, <mark style="background: #ffb3b3;">a entrada do usuário passada diretamente como o primeiro parâmetro, a format string.</mark> Nenhum argumento adicional é fornecido. Segundo o slide 46:

- O problema é o mesmo do exemplo anterior: não são fornecidos na pilha os parâmetros esperados pela `printf`.
- A função tenta ler um endereço de memória e exibi-lo segundo a especificação da string formatável.
- No exemplo do slide, com `%04x`, o resultado exibe em hexadecimal 4 bytes.

Isso é um **memory leak**: o conteúdo da pilha aparece na saída do programa. Em termos práticos, a diferença entre os dois exemplos está no que o especificador faz com o valor lido: `%s` trata o valor como ponteiro (e pode derrubar o programa), enquanto `%x` só o exibe (e vaza).

**Da aula (03/11):**

- <mark style="background: #ffb3b3;">O compilador não consegue resolver o problema de printf(argv[1]): o conteúdo da string só existe em tempo de execução, então não há como o compilador saber o que ela contém.</mark> O professor usa isso para mostrar por que ele não trocaria essa chamada por `puts`, como faz com a string literal sem especificadores.
- A origem do dado pode ser qualquer uma: rede, teclado, arquivo, metadado, requisição HTTP. O que importa é que o primeiro argumento, a format string, esteja sob controle do usuário.
- Se a entrada for um `%s`, a função espera um ponteiro que ninguém passou e tenta lê-lo na pilha, na posição onde imagina que estariam os argumentos empilhados; encadear vários `%s` leva ao mesmo segmentation fault. Ler com `%s` é pouco útil para o adversário justamente porque o valor lido é tratado como ponteiro e a leitura quebra.
- <mark style="background: #fff3a3;">A leitura controlada é feita com %x: ele exibe o valor da pilha em hexadecimal, sem seguir ponteiro, e por isso vaza em vez de derrubar o programa.</mark> A demonstração: o atacante começa a entrada com uma sequência de letras A e depois encadeia vários `%x`; na saída reconhece o valor correspondente aos A, o que prova que a própria entrada do usuário está na pilha, ao lado de valores que parecem ponteiro de frame e endereço de retorno.

## O que um adversário consegue

Depois dos exemplos de leak, o slide 47 pergunta o que seria possível fazer de forma maliciosa e o slide 48 lista, em forma de pergunta:

- Subverter o mecanismo de Stack Canary?
- Subverter o mecanismo de ASLR?
- Ler dados sensíveis da memória?

O slide 51 acrescenta que, em certos cenários, a vulnerabilidade viabiliza a **execução de código arbitrário**. <mark style="background: #d9d9d9;">As demos dos slides 45 e 50 foram feitas ao vivo e não aparecem na gravação disponível (a aula de 03/11 termina antes delas).</mark>

**Respostas da aula (03/11) às perguntas do slide 48.** O professor diz que a format string serve como meio para várias coisas e que, com ela, é possível baixar dado da memória e passar por algumas proteções:

- **Dados sensíveis.** Ler coisas que o programa não queria mostrar: uma sessão de usuário, uma senha, um certificado digital. Se o alvo for remoto, basta um serviço que receba a entrada, interprete como format string e devolva o resultado: <mark style="background: #b3f0b3;">o serviço passa a devolver trechos da memória do servidor.</mark>
- **Canário (conceito dito pelo professor).** Num overflow com canário, o valor do canário fica na pilha, junto ao endereço de retorno que o overflow quer alcançar (a posição exata não está clara na gravação). Com uma format string, é muito provável conseguir ler esse valor. O cenário descrito: o programa pede uma entrada duas vezes; na primeira o atacante usa a format string para vazar o canário; na segunda faz o overflow reescrevendo o canário com o mesmo valor, e <mark style="background: #ffb3b3;">a verificação do canário não detecta o smash porque o valor continua o mesmo.</mark>
- **ASLR (conceito dito pelo professor).** O ASLR desloca o programa, mas as distâncias relativas dentro dele são as mesmas, porque senão o programa não saberia para onde saltar. Ao vazar um endereço da memória, o atacante compara com o endereço que esperaria sem ASLR; a diferença é o deslocamento (offset). Somando ou subtraindo esse deslocamento aos endereços que o interessam, por exemplo os da libc, ele chega ao lugar certo. <mark style="background: #ffb3b3;">O leak de um endereço permite calcular o deslocamento e, com ele, contornar o ASLR.</mark> Na aula de 22/10 o professor já havia feito a mesma ligação ao falar do ret2libc: se vazar algum endereço, dá para calcular o deslocamento, e cita a format string como exemplo de vazamento.
- **Escrita e execução.** O professor anuncia que a aula seguinte mostra a escrita arbitrária com `%n` e um stack overflow que nasce de uma format string, em programa sem nenhuma função tradicionalmente perigosa: a `printf` não é considerada função perigosa. Esse conteúdo não está na gravação; vale o que o slide e as provas dizem (abaixo).

**Impacto → mecanismo.** Quadro de apoio para as dissertativas (AV2 2023.2 Q4 e 2024.1 Q4), só com o que tem lastro:

- **Crash:** `%s` sem argumento correspondente faz a função tratar o que está na pilha como ponteiro; ao cair em região não mapeada, o resultado é segmentation fault (slides e aula).
- **Vazamento de dados:** `%x` e afins exibem valores da pilha sem seguir ponteiros; a entrada do próprio usuário aparece na pilha (aula).
- **Escrita em memória:** `%n` grava na memória a quantidade de caracteres impressos até ali (slide 27, aula e provas). O controle do valor escrito pelos modificadores de largura aparece nas provas de AV2 2025.2 e não foi coberto na gravação.
- **Execução de código:** consequência da escrita ou da subversão de proteções (slide 51; o desenvolvimento ficou para a aula seguinte).
- **Subversão de canário e ASLR:** vazar o valor do canário para reescrevê-lo intacto no overflow; vazar um endereço para calcular o deslocamento do ASLR (aula).

O que já se pode afirmar com lastro:

- **Leitura** (slides): especificadores como `%x` e `%s` fazem a função ler valores da pilha e exibi-los. Valores vazados podem ser endereços, e isso é o que permite enfraquecer o ASLR.
- **Escrita** (slide 27 e provas): a tabela do slide mostra que `%n` grava na memória o número de caracteres impressos. As provas de AV2 de 2025.2 (Q9 e Q10) afirmam que isso permite sobrescrever endereços e manipular o fluxo de execução, e que o atacante controla o valor escrito por meio dos modificadores de largura (width).
- **ASLR não resolve** (prova AV2 2025.2, Q10): o próprio leak pode ser usado para ler ponteiros da pilha, então a presença de ASLR não impede a exploração.

## Exemplo do slide 49: a format string de segunda ordem

O slide apresenta o programa abaixo e só pergunta "Algo de errado com este programa?":

```c
void test() {
  char userData[20];
  char outbuf[60];
  char buffer[40];
  fgets(userData, sizeof(userData), stdin);
  sprintf(buffer, "ERR Wrong command: %.400s", userData);
  sprintf(outbuf, buffer);
  printf("%s\n", buffer);
}
```

<mark style="background: #d9d9d9;">Leitura desta nota, a confirmar com a transcrição: a linha problemática é sprintf(outbuf, buffer). O buffer foi montado com texto vindo do usuário (userData) e depois é passado como primeiro parâmetro, ou seja, como format string. A entrada do usuário não foi passada direto a uma função de saída formatada, mas chegou lá por um buffer intermediário.</mark> Já o `printf("%s\n", buffer)` da última linha usa uma string literal e passa o dado como argumento, que é o padrão correto. A gravação de 03/11 termina antes desse slide, então a leitura continua sem confirmação da aula — mas o mesmo padrão (dado do usuário chegando à format string por um buffer intermediário) aparece confirmado, com código real, na AV2 2024.1 Q1 (ver "Onde isso já caiu").

## Como corrigir

O deck 0x0B não tem um slide de correção. <mark style="background: #d9d9d9;">Esta seção vem das provas de AV2 e deve ser confirmada na transcrição.</mark> O que as provas afirmam como verdadeiro:

- A defesa comum é garantir que funções como `printf` recebam sempre uma format string literal e nunca dados fornecidos pelo usuário (AV2 2025.2, Q10-C).
- Passar a entrada do usuário diretamente como primeiro parâmetro é vulnerável, mesmo com `printf` sem argumentos adicionais (AV2 2025.2, Q10-D).
- O ASLR não elimina a possibilidade de explorar a falha (AV2 2025.2, Q10-E).

O `hello.c` do slide 24 é a forma correta em exemplo: literal na primeira posição, dados nos parâmetros seguintes. A aula (03/11) reforça o princípio: o problema está em o adversário controlar o primeiro argumento, e o compilador não pode compensar isso porque o conteúdo só existe em tempo de execução.

## Onde isso já caiu

**AV2 2025.2, Q9 (objetiva, "assinale a única alternativa correta").** O gabarito é a B: a vulnerabilidade permite manipular o fluxo de execução ao sobrescrever endereços na memória usando especificadores como `%n`. As falsas:

- A: "exclusivo de linguagens interpretadas como Python, não afeta C". Falso: o contrário, o problema é típico de C.
- C: "limitada à impressão incorreta de strings, sem leitura ou escrita de memória". Falso: permite leitura (leak) e escrita (`%n`).
- D: "só quando o usuário controla argumentos adicionais, nunca o primeiro parâmetro". Falso: a falha é justamente controlar o primeiro parâmetro (a format string).
- E: "ASLR impede completamente qualquer vazamento de memória". Falso: o ASLR pode ser contornado com o próprio leak.

**AV2 2025.2, Q10 (V/F; alternativa errada anula a questão, em branco só custa o item).**

- A) "Limitada à leitura arbitrária, não permite escrita." **F**. Permite escrita via `%n`.
- B) "O atacante controla totalmente os valores escritos na memória via especificadores como `%n`." **V**. O controle vem dos modificadores de largura (width).
- C) "Defesa comum: printf sempre com format string literal, nunca dados do usuário." **V**.
- D) "É possível explorar mesmo com printf sem argumentos adicionais, se a string do adversário for o primeiro parâmetro." **V**.
- E) "ASLR elimina a possibilidade de explorar, pois impede qualquer leitura de endereços válidos." **F**. O ASLR pode ser contornado lendo ponteiros da pilha pela própria vulnerabilidade. A aula de 03/11 explica o mecanismo: o leak revela um endereço, a diferença para o esperado dá o deslocamento, e as distâncias relativas continuam as mesmas.

**AV2 2023.2, Q4 e AV2 2024.1, Q4 (dissertativas, com consulta liberada).** O enunciado é o mesmo nas duas: descrever com suas palavras os possíveis impactos da exploração de uma vulnerabilidade de format string, descrever como cada um desses impactos pode ser atingido por meio dela e justificar. A estrutura da resposta que o enunciado pede é "impacto → mecanismo que o produz" (por exemplo, vazamento de dados → especificadores que leem a pilha; sobrescrita → `%n`).

**AV2 2024.1, Q3 (enunciado, sem gabarito disponível).** Pede os passos para escrever um exploit contra um alvo com ASLR, DEP e Stack Canary, partindo de um exploit que já tem um vazamento de memória e uma entrada não tratada. É o mesmo raciocínio dos slides 47 e 48 (o leak como ponte para subverter as proteções).

**AV2 2024.1, Q1 (dissertativa, obrigatória, sem gabarito oficial — código lido diretamente da prova, não é inferência).** É uma questão que mistura três vulnerabilidades no mesmo trecho; esta nota cobre a principal. O código:

```c
char buffer[50];
char mydata[50];
unsigned int lengthInput = strlen(argv[1]);

if (lengthInput + 50 > UINT_MAX) { printf("fail..."); return 1; }

snprintf(buffer, sizeof(buffer), "Hello, %s!\n", argv[1]);
sprintf(mydata, buffer);
printf(mydata);
```

<mark style="background: #ffb3b3;">A vulnerabilidade principal é format string, em cadeia: na linha sprintf(mydata, buffer), o segundo argumento de sprintf não é um dado a copiar, é a própria format string — e buffer carrega "Hello, " seguido de argv[1] (controlado pelo atacante). Se argv[1] tiver especificadores como %x ou %n, essa chamada já é explorável ali mesmo, sem nenhum argumento variádico disponível para consumir. Depois, printf(mydata) repete o mesmo erro com o que sprintf acabou de produzir, de novo sem format string literal.</mark> O `snprintf` da linha anterior não protege nada disso — ele só limita o tamanho de `buffer`, e o problema é o *papel* que `buffer` assume na chamada seguinte, não o tamanho dele. É o mesmo padrão do exemplo do slide 49 acima, agora confirmado com uma prova real em vez de leitura só do slide.

As outras duas vulnerabilidades do mesmo trecho, tratadas nas notas correspondentes: o teste `lengthInput + 50 > UINT_MAX` é uma checagem de overflow inútil (ver [[05 Integer Overflow e Wraparound]]), e o formato escrito por `sprintf(mydata, buffer)` pode, a depender dos especificadores de largura em `argv[1]`, escrever mais do que os 50 bytes de `mydata` comporta — um overflow que nasce do format string, não de uma função de cópia sem limite (ver [[04 Stack Overflow, Shellcode e ret2libc]]).

**Padrão das alternativas falsas na AV2 2025.2:** todas são absolutos ("exclusivo", "limitada a", "nunca", "impede completamente", "elimina"). Quando a afirmação sobre format string, ASLR ou leitura/escrita vier com uma dessas palavras, desconfie.

---
**Próxima:** [[07 Heap Overflow]]
