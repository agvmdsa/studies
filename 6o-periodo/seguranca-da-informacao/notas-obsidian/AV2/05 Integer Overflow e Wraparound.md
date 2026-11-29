**Anterior:** [[04 Stack Overflow, Shellcode e ret2libc]]

# Integer Overflow e Wraparound

*Fonte: slides 0x0A - Integer Overflow (77 slides), incluindo as tabelas que são só imagem (limites dos tipos e operadores que geram overflow). Estado: slides mais as aulas gravadas em 27/10 (tipos, complemento de 2, wraparound x overflow, promoção de inteiros) e 29/10 (promoção com exemplos, rank e conversões aritméticas usuais; a gravação termina no intervalo, antes das consequências). Trechos que vêm só da aula aparecem como "Na aula"; o que não é da aula nem dos slides vem rotulado como material externo.*

O deck abre com a frase que resume a pegadinha da aula inteira: 255 + 1 = 0. Antes de falar em vulnerabilidade, o professor monta o vocabulário certo — o que é um inteiro em C, quando há overflow de verdade e quando há só wraparound — porque é a diferença entre esses dois termos que a prova cobra.

## Inteiros em C

<mark style="background: #fff3a3;">Inteiros em C são tipos de dados que provêm um subconjunto finito do conjunto matemático dos inteiros.</mark> O padrão define os tipos por palavras-chave, mas o tamanho de cada um está associado à arquitetura onde o programa roda: o C11 só determina um tamanho mínimo, e a implementação depende do compilador e da plataforma. Os limites de cada tipo ficam em constantes no cabeçalho limits.h.

Na aula, o professor detalhou o que "tamanho mínimo" quer dizer. <mark style="background: #fff3a3;">O C11 fixa só a magnitude mínima de cada tipo: a implementação pode aumentar o tipo, nunca diminuir.</mark> Os mínimos ditos foram char com pelo menos 8 bits (valor máximo 255), short e int com pelo menos 16, long com pelo menos 32 e long long com pelo menos 64. Em x86 de 32 bits com GCC, char tem 8 bits, short 16 e int 32; o int ficou com o tamanho da palavra do processador por conveniência. Nessa arquitetura int e long têm o mesmo tamanho, o que a norma permite, mas os dois continuam com ranks diferentes. Ele ainda comentou que a norma admitiria um compilador com short de 64 bits e int de 16, e por isso um cast não checa se o destino é menor: quem faz o cast presume que conhece a implementação.

Os tipos se dividem em dois grupos, e para cada tipo sem sinal existe um equivalente com sinal (a exceção é o _Bool, tratado só como sem sinal, com valores 0 e 1):

- **Unsigned (sem sinal):** unsigned char, unsigned short int, unsigned int, unsigned long int, unsigned long long int.
- **Signed (com sinal):** signed char, signed short, signed int, signed long int, signed long long int.

Como cada grupo foi pensado:

- **Unsigned.** <mark style="background: #fff3a3;">O padrão determina que inteiros unsigned usem um sistema puramente binário, sem offsets e sem bit de sinal; o valor máximo é 2 elevado a n menos 1, onde n é o tamanho em bits.</mark> Foram concebidos para contagem (por exemplo, em estruturas iterativas), atuando de maneira semelhante aos números naturais da matemática.
- **Signed.** Foram concebidos como aproximação dos inteiros da matemática, para operações aritméticas e lógicas de negócio em que há valores positivos e negativos. O padrão permite três representações para negativos (sinal e magnitude, complemento de 1 e complemento de 2), mas a mais presente em desktops é o complemento de 2.
- **Complemento de 2.** O bit mais significativo (o da esquerda) indica o sinal: 0 para positivos, 1 para negativos. O maior valor representável é 2 elevado a n-1 menos 1; o menor é menos 2 elevado a n-1. Um negativo se obtém invertendo todos os bits e somando 1, e isso permite somar e subtrair usando as mesmas operações binárias.

Na aula, o professor explicou por que há um negativo a mais. O zero é a sequência de bits toda zerada, e ela começa com o bit 0, o mesmo dos positivos. Como a quantidade total de combinações é par, sobra um valor negativo sem par positivo. Com 8 bits, o intervalo em complemento de 2 vai de menos 128 a 127. <mark style="background: #fff3a3;">A norma só garante de menos 127 a 127 para o char com sinal, porque também admite sinal e magnitude e complemento de 1; o x86 usa complemento de 2 e chega a menos 128.</mark> O ganho para o hardware é que a mesma unidade de soma serve para subtrair, bastando inverter os bits e somar 1.

## Os três comportamentos do C e o caso do char

Na aula, antes de falar de overflow, o professor apresentou o vocabulário da norma ISO do C (escrita por um comitê; quem a implementa é, em geral, o compilador). Há três categorias de comportamento, e entender qual é qual é o que explica o resto do tema:

- **Bem definido (well-defined):** a implementação é obrigada a seguir. Exemplo dado: short, int, long e long long sem modificador são tratados como signed.
- **Definido pela implementação (implementation-defined):** a norma exige que o implementador escolha, mas deixa a escolha com ele.
- **Indefinido (undefined):** a norma não diz o que fazer, e o compilador pode fazer o que quiser. O professor resumiu como "lavo minhas mãos".

O caso que ele destacou é o char. Ele perguntou à turma se alguém discordava de que o tipo sem modificador é signed, e depois corrigiu: para o char isso não é verdade. <mark style="background: #ffb3b3;">O char sem modificador não é signed por definição do padrão: se ele tem sinal ou não é escolha da implementação, e a maioria dos compiladores usa com sinal, inclusive o GCC em x86.</mark> Afirmações como "char é sempre signed" são pegadinha provável de V/F.

## Overflow ou wraparound?

A pergunta dos slides: o que acontece se somarmos 1 ao maior valor representável de um tipo? A resposta do professor é "depende", e o que decide é o tipo ser unsigned ou signed.

- **Unsigned: wraparound, não overflow.** <mark style="background: #ffb3b3;">Computações com operandos unsigned nunca geram overflow: o resultado que não cabe no tipo é reduzido módulo o número que é uma unidade maior que o maior valor representável.</mark> Isso é comportamento bem definido (well-defined behavior) pela especificação do C, então todo compilador é obrigado a implementá-lo. Bem definido não significa inofensivo: o wraparound pode gerar comportamentos inesperados no programa.
- **Signed: overflow (ou underflow) de verdade.** Overflow é quando o valor excede o máximo do tipo; underflow é quando passa do mínimo. <mark style="background: #ffb3b3;">Em signed, overflow e underflow são undefined behavior na especificação do C: não é possível garantir o que o programa vai fazer.</mark> Por isso o slide é direto: para ter bom comportamento, é mandatório que o programa não permita overflow nem underflow em inteiros signed.

Uma armadilha de percepção: como na maioria dos compiladores o overflow de signed produz um wraparound silencioso, alguns programadores assumem que isso é comportamento definido. Não é — o fato de "funcionar" no seu compilador não é garantia do padrão.

Na aula, o professor reforçou os dois lados com a norma na mão:

- **Unsigned.** Ele leu o trecho da norma: operações com operandos unsigned nunca fazem overflow, porque o resultado que não cabe é reduzido módulo o número que é uma unidade maior que o maior valor do tipo. <mark style="background: #fff3a3;">Como isso está na especificação, todo compilador é obrigado a implementar o wraparound de unsigned.</mark> Exemplo numérico dele: 255 mais 255 dá 510, e 510 módulo 256 dá 254. Ele alertou que o programador pode não ter pensado no wraparound ao escrever a lógica, e aí o programa quebra mesmo com um comportamento bem definido.
- **Signed.** Overflow é ultrapassar o máximo e underflow é ultrapassar o mínimo, e a norma não diz o que fazer. Ele reconheceu que a maioria dos compiladores faz um wraparound silencioso, e que o GCC provavelmente também, mas não é obrigado porque isso não está na especificação. <mark style="background: #ffb3b3;">Não dá para escrever a lógica do programa contando com wraparound quando na verdade há overflow de signed.</mark> Sobre o porquê de a norma não definir, ele relatou, em conversa com alguém que trabalha na especificação do C, que cada detalhe pode ter impacto grande em quem escreve compiladores e que definir isso poderia quebrar sistemas existentes. Isso é o que ele contou, sem fonte escrita na aula.

<mark style="background: #b3f0b3;">Caso real contado na aula: num avião, um palestrante (o mesmo da história do hacker motivado) usou a porta USB do sistema de entretenimento para controlar a vida do boneco de um jogo, chegou a 127, apertou mais uma vez e a iluminação da cabine apagou e o entretenimento caiu.</mark> Que a vida fosse um char com sinal que estourou é dedução do professor ("será que ele utilizou um char?"), não fato. Ele acrescentou que o estrago ficou limitado porque o controle do avião está em redes fisicamente separadas das de iluminação e entretenimento, que dividem a mesma rede.

Outra armadilha: não são só os operadores de incremento e decremento que causam o problema. A tabela do slide 26 (duas tabelas, uma com a coluna Wrap e outra com a coluna Overflow) mostra que:

- **Podem estourar:** soma, subtração, multiplicação, deslocamento à esquerda e as formas compostas correspondentes (+=, -=, *=, <<=), mais ++, -- e o menos unário. Divisão e resto (e /=, %=) aparecem como overflow na segunda tabela, mas não na de wrap.
- **Não estouram:** comparações, operadores lógicos, atribuição simples, deslocamento à direita e os operadores bit a bit (&, |, ^, ~).

Não é para decorar operador por operador; o ponto é saber que a categoria "operação aritmética" inteira está sujeita ao problema, não só o incremento.

## Conversão de inteiros

Para dar flexibilidade, o C permite misturar tipos inteiros diferentes em operações e atribuições, e para isso precisa converter entre eles. Há dois jeitos:

- **Conversão explícita:** resultado de uma operação de cast escrita pelo programador, como converter um int em short.
- **Conversão implícita:** acontece sozinha quando uma operação usa operandos de tipos diferentes ou quando um valor precisa ser convertido para o tipo apropriado para a operação. Os slides mostram um exemplo em que um char é somado a um int.

A conversão explícita é trivial de entender. A implícita é a que importa, e ela acontece por dois mecanismos: a promoção de inteiros e as conversões aritméticas usuais.

## Promoção de inteiros

<mark style="background: #fff3a3;">A promoção de inteiros é um mecanismo automático do C que converte tipos inteiros menores para um tipo inteiro mais apropriado antes de a operação acontecer.</mark>

- **Por que existe:** tipos pequenos como char e short normalmente não representam o tamanho natural de processamento da CPU. Promover para int antes das operações aritméticas simplifica a implementação da linguagem, melhora a eficiência e reduz alguns problemas de overflow ou wraparound intermediários.
- **Quando acontece:** o compilador decide avaliando se o rank do tipo do operando é inferior ao de int.
- **Para qual tipo:** o small int é convertido para int ou unsigned int. A promoção é para signed int quando os valores do tipo original cabem em signed int; caso contrário, é para unsigned int.
- **Exemplo do slide 57:** três variáveis signed char multiplicadas e divididas na mesma expressão. A conta é feita depois de promover os operandos para int, não dentro do tamanho de um char.

Na aula, o professor acrescentou o que costuma confundir:

- **Quando acontece:** a promoção ocorre na operação (soma, subtração, multiplicação), não na atribuição. Se o short ou o char já tem o tamanho da palavra naquela arquitetura, a semântica não muda. Em x86 de 32 bits com GCC o char tem 8 bits e o short 16, então os dois são promovidos.
- **Por que existe:** a CPU opera melhor com a palavra inteira do que com meia palavra ou um quarto, e operar em int ainda reduz a chance de wraparound ou overflow nas contas intermediárias.
- **Quem são os small ints:** só char e short (com e sem sinal).
- <mark style="background: #ffb3b3;">A promoção não muda o tipo da variável: muda como o valor é tratado dentro da expressão, e na atribuição o tipo declarado é preservado, porque o C tem tipagem estática.</mark> O professor repetiu isso várias vezes e pediu para não confundir tipo da variável com promoção.

Os exemplos de código dele mostram o efeito, e valem como cenários para V/F:

- <mark style="background: #b3f0b3;">Com c1 igual a 100, c2 igual a 3 e c3 igual a 4, todos signed char, a expressão c1 vezes c2 dividido por c3 dá 75 sem overflow: a conta é feita em int (300 dividido por 4) e 75 cabe num char.</mark>
- Se o resultado de c1 vezes c2 for guardado numa variável char intermediária, o 300 não cabe, e há overflow na atribuição, não na operação. Na máquina da aula o intermediário virou 44 e o resultado final 11. O professor disse que, sem a divisão, o resultado não seria 300, mas qual seria ele não sabe dizer; o 44 é só o que apareceu naquele compilador, nunca uma garantia.
- Com a igual a 30, b igual a 40 e c igual a 10 em signed char, a expressão a vezes b dividido por c dá 120 direto. Quebrada em duas contas, com a vezes b guardado em char, o intermediário vira menos 80 e o resultado menos 8. Ele chamou isso de wraparound silencioso e frisou que em outro compilador o menos 80 não é certo, porque é overflow de signed. A lição dele: quem desmembra uma expressão achando que o resultado será igual cai em bug, porque a precisão da operação deixa de ser coerente com o tipo da variável.
- <mark style="background: #b3f0b3;">Com dois unsigned char de valor 255, a soma na expressão vale 510 por causa da promoção, e guardada numa variável unsigned char vira 254, que é 510 módulo 256.</mark> Então a comparação "c maior que 300" nunca é verdadeira, porque o máximo de unsigned char é 255, mas "a mais b maior que 300" é verdadeira, porque a expressão foi tratada como int. Isso é wraparound na atribuição, não overflow, e mostra como a promoção introduz bugs.

Material externo, fora do que foi dito em aula: no C11, converter para um tipo signed um valor que não cabe nele é implementation-defined (ou gera um sinal definido pela implementação), e não propriamente undefined behavior como o professor rotulou os exemplos acima. Para a prova, siga a formulação dele e dos slides.

Daí a pegadinha em V/F: dizer que a promoção integral não se aplica a operadores binários, ou que o resultado de uma operação entre dois short fica sempre armazenado com precisão total em short, é falso. Tipos menores que int são promovidos antes da operação.

## Rank de conversão

O rank (integer conversion rank) é a base formal que o padrão usa para decidir quem vence nas conversões implícitas. Com ele o compilador responde a perguntas como: esse tipo é menor que int? Deve ser promovido? Qual tipo domina o outro numa expressão aritmética?

As regras dos slides, em lista curta:

- Todo tipo inteiro padrão tem um rank, e dois tipos de mesmo tamanho (como int e long de 32 bits) precisam ter ranks diferentes.
- O rank de um tipo signed é maior que o de qualquer signed com menos precisão.
- Signed e unsigned do mesmo tipo-base têm o mesmo rank.
- O rank de _Bool é menor que o de qualquer outro tipo inteiro.
- char, signed char e unsigned char têm o mesmo rank.
- short tem rank menor que int, int menor que long, long menor que long long (valendo igual para as versões unsigned).
- Um enum tem o mesmo rank do tipo inteiro que o representa.

A hierarquia que resulta: _Bool, depois char, depois short, depois int, depois long, depois long long. O que a prova cobra é a ideia, não decorar as dez regras: o rank é o critério pelo qual o compilador decide se promove e quem prevalece numa conversão.

Na aula, o professor frisou que a promoção só ocorre se e somente se o rank de algum operando for menor que o rank de int. Sobre o rank, disse que o aluno não precisa ter as regras "no topo da cabeça": basta saber que elas existem e, ao misturar tipos, consultar os slides. Ele mencionou que o bool tem o menor rank e que ninguém opera com bool.

## Conversões aritméticas usuais

São o conjunto de regras que o C usa para determinar um tipo comum para os operandos de uma expressão aritmética, principalmente quando um operador binário recebe tipos diferentes (também vale para o segundo e o terceiro operandos do operador condicional). As regras, em ordem:

1. Se os dois operandos têm o mesmo tipo, nenhuma conversão é necessária.
2. Se os dois são signed ou os dois são unsigned, o operando de menor rank é convertido para o tipo do de maior rank.
3. Se um é signed e o outro é unsigned:
   - se o unsigned tem rank maior ou igual ao do signed, o signed é convertido para o tipo unsigned;
   - caso contrário, se o signed consegue representar todos os valores do unsigned, o unsigned é convertido para o signed;
   - caso contrário, os dois são convertidos para o unsigned correspondente ao tipo signed.

O exemplo dos slides mostra por que isso importa: um int com valor menos 1 comparado com um unsigned int com valor 1. Pela regra 3, como os dois têm o mesmo rank, o signed é convertido para unsigned. <mark style="background: #ffb3b3;">Ao ser convertido para unsigned, o menos 1 vira um número enorme, e a comparação "menor que" se comporta ao contrário do que a intuição sugere.</mark> A versão corrigida do slide converte explicitamente o unsigned para int antes de comparar.

Na aula, o professor acrescentou:

- **Por que existe a regra extra:** a promoção só leva small ints a int. Quando os operandos já são int ou maiores, não há tipo maior para onde promover, e entram as conversões usuais. A promoção é um caso específico delas. Cuidado para não confundir: na promoção, mesmo que os dois tipos sejam iguais, pode haver conversão para int; nas conversões usuais, tipos iguais significam nenhuma conversão.
- **Caso long com unsigned int:** se o signed consegue representar todos os valores do unsigned, o unsigned é convertido para ele; senão os dois viram o unsigned correspondente ao signed. Em arquitetura de 32 bits, int e long têm 32 bits, o long não representa todos os valores do unsigned int, e os dois são tratados como unsigned long. Com long long, de 64 bits, o unsigned int caberia e seria convertido para long long.
- **Ideia central:** <mark style="background: #ffb3b3;">a conversão vale só durante a operação: a variável empresta o valor e não muda de tipo.</mark>
- **Exemplo do menos 1 e do 1:** o professor refez a análise pelas regras e concluiu que o menos 1 é tratado como o maior valor do unsigned, então a comparação "menor que" dá falso. Na explicação dele, o menos 1 sofreria "overflow" ao ser convertido, mas ele mesmo disse não ter certeza dessa formulação e que não dá para testar sem olhar a implementação. Fique com a formulação do slide: a conversão de signed para unsigned faz o menos 1 virar um número enorme.
- **Correção:** o cast explícito do unsigned para int resolve, mas se o valor não couber há perda de informação. Alternativas ditas: usar long long (gasta mais memória) ou controlar a faixa dos valores de entrada. <mark style="background: #ffb3b3;">O cast explícito não checa nada: presume que quem o escreveu sabe o que faz.</mark>

## Que vulnerabilidades isso gera e como corrigir

O deck afirma que integer overflows são uma fonte crescente e subestimada de vulnerabilidades, porque a checagem de limites dos inteiros é negligenciada, mesmo quando engenheiros sabem do risco: checar direito é tedioso, e muita gente acha desnecessário por supor que nenhum problema sério de segurança vai sair daí.

Integer overflow (ou wraparound) pode viabilizar:

- Stack-based buffer overflow (veja [[04 Stack Overflow, Shellcode e ret2libc]]).
- Heap-based buffer overflow.
- Falhas de lógica de negócio.
- Comportamentos inesperados por manipulação dos dados.

As abordagens de correção citadas:

- Selecionar os tipos de inteiro apropriados.
- Checar os ranges.
- Usar pré-condições e pós-condições.

Na aula, o professor só enunciou o fecho do tema, sem exemplo: o integer overflow serve para fazer a lógica de negócio alocar um buffer do tamanho errado por causa de uma conta errada, e a consequência ficou para depois do intervalo, que não está na gravação. A cadeia usual (conta errada, alocação pequena, cópia grande) é a leitura natural dessa fala, mas ele não a detalhou.

O exemplo final do deck mostra que checar errado é o mesmo que não checar. O código soma i a size (que vale UINT_MAX) e testa se size + i é maior que UINT_MAX para detectar wraparound. <mark style="background: #ffb3b3;">Esse teste nunca detecta nada, porque a soma de unsigned já foi reduzida módulo antes da comparação: o resultado nunca passa do valor máximo do tipo.</mark> A forma correta verifica antes de somar, sem estourar: testar se i é maior que UINT_MAX menos size. A regra prática: a checagem tem que acontecer antes da operação e não pode depender do resultado da própria operação que pode estourar.

<mark style="background: #d9d9d9;">Prova anterior (2024.1, sem gabarito oficial), outra fonte de bug ligada ao mesmo tema: uma função declarada como unsigned int recebe dois parâmetros int (signed) e devolve a soma direto, sem checagem nenhuma antes de somar. Dois problemas se somam: primeiro, a soma em int pode estourar, e isso é overflow de signed, comportamento indefinido, não um wraparound garantido; segundo, mesmo que a soma não estoure, o resultado em int ainda precisa ser convertido para unsigned int só no retorno, porque é esse o tipo declarado da função — é a mesma conversão implícita de atribuição já vista acima, só que aplicada ao valor de retorno. Se a soma for negativa, essa conversão produz um número grande sem relação óbvia com a soma matemática esperada. A correção segue a mesma regra desta seção: tipar os parâmetros como unsigned, de forma consistente com o retorno, e checar o limite antes de somar.</mark>

## O que o professor sinalizou sobre a prova

Interpretação minha, com áudio ruim na gravação de 27/10 (não é frase literal, não trate como spoiler confirmado): ele disse que vai voltar a esse ponto na prova, e a leitura mais provável é que um V/F mostrando código unsigned e afirmando que ocorre overflow de verdade é falso, e que um V/F mostrando código signed e afirmando que o código nunca gera overflow também é falso. Isso é coerente com os itens B e D da questão 5 de 2025.2 abaixo.

Na gravação de 29/10 ele também disse que não é preciso decorar o ranking nem as regras de conversão: basta saber que existem.

## Onde isso já caiu

Todos os itens abaixo são verificáveis nos arquivos de prova e gabarito indicados.

- **AV2 2025.2, Questão 5 (V/F com penalidade), Integer Overflow:**
  - Item A, "o assunto sequer foi discutido em sala": falso. O gabarito diz apenas que o assunto foi discutido (Unidade 2); ou seja, o tema é cobrado.
  - Item B, "inteiros unsigned nunca sofrem overflow": verdadeiro (aritmética modular; o que ocorre é wraparound).
  - Item C, "numa multiplicação entre dois short o resultado fica sempre em short, pois a promoção integral não se aplica a operadores binários": falso. Tipos menores que int passam por promoção integral antes da operação.
  - Item D, overflow em signed é comportamento indefinido enquanto o "overflow" em unsigned é comportamento definido com wraparound: verdadeiro.
  - Item E, ++ e -- em tipos signed podem causar undefined behavior se o resultado exceder o intervalo representável: verdadeiro.
- **AV2 2023.2, Questão 3 (dissertativa, com consulta, formato antigo):** uma função em C/C++ que apenas retorna a + b com a e b unsigned int; pergunta o nome da vulnerabilidade, por que ocorre em C/C++ e como evitar. <mark style="background: #d9d9d9;">Não há gabarito oficial dessa prova nos arquivos; a resposta esperada decorre dos slides: integer overflow (wraparound em unsigned), que ocorre porque o tipo tem tamanho fixo e a aritmética é modular, e que se evita checando os limites antes de somar.</mark>
- **AV2 2024.1, Questão 02 (dissertativa, com consulta, formato antigo):** código de uma função `unsigned int adicao(int a, int b) { return a + b; }`, chamada com `adicao(11, 12)`; pergunta qual vulnerabilidade existe no trecho e como corrigir. <mark style="background: #d9d9d9;">Não há gabarito oficial dessa prova nos arquivos (só o enunciado). A resposta esperada decorre dos slides e da aula: a soma em int (signed) pode estourar, e isso é overflow de signed, comportamento indefinido, não um wraparound garantido; além disso, o resultado em int só é convertido para unsigned int no retorno, pela mesma regra de conversão implícita usada em atribuição — se a soma for negativa, essa conversão produz um valor sem relação óbvia com a soma matemática. Correção: tipar a e b como unsigned, consistente com o retorno, e checar o limite antes de somar.</mark>
- **AV2 2024.1, Questão 01 (dissertativa, obrigatória, sem gabarito oficial — código lido diretamente da prova):** a mesma questão é tratada com mais detalhe em [[06 Format String]], porque a vulnerabilidade principal do trecho é format string. O ponto que pertence a esta nota é a checagem de tamanho feita no início da função: `unsigned int lengthInput = strlen(argv[1]); if (lengthInput + 50 > UINT_MAX) { ... }`. <mark style="background: #ffb3b3;">Essa checagem nunca dispara: como lengthInput é unsigned, lengthInput + 50 já é calculado em aritmética modular antes da comparação, e por definição um valor unsigned nunca é maior que UINT_MAX depois de reduzido módulo — a condição é sempre falsa, para qualquer tamanho de entrada.</mark> É exatamente o mesmo erro do exemplo final do deck, citado no início desta seção ("checar errado é o mesmo que não checar"): a checagem foi colocada depois de uma conta que já pode ter estourado, então ela está testando um valor que já foi "consertado" pelo wraparound antes de ser visto.
- **Padrões já registrados em gabaritos de AV2 anteriores** (learning-record 0003): wraparound de unsigned é aritmética modular bem definida e nunca é "overflow" no sentido de comportamento indefinido; overflow de signed é undefined behavior e o compilador pode assumir que ele não ocorre e otimizar de formas surpreendentes; a promoção de inteiros (char e short promovidos a int) já foi cobrada em V/F em que a alternativa falsa dizia que a promoção não acontece; e o bug explorável pode estar na lógica seguinte que usa o valor depois do overflow (um índice, um loop), não necessariamente na chamada de alocação.

---
**Próxima:** [[06 Format String]]
