**Anterior:** [[02 Protocolo HTTP]]

# Criptografia e HTTPS

Depois de XSS e SQLi você já sabe reconhecer uma falha de *lógica de aplicação*: alguém validou mal uma entrada, confiou no cliente, esqueceu de escapar uma string. HTTPS é de uma natureza diferente. A segurança aqui não vem de validar nada — vem de matemática que torna certos problemas computacionalmente inviáveis de resolver sem uma informação secreta. Esta nota percorre a jornada inteira: por que a forma mais antiga de criptografia (a simétrica) trava num problema que parecia insolúvel até os anos 1970, como duas descobertas independentes resolveram esse problema, por que as duas famílias de criptografia acabaram sendo complementares em vez de concorrentes, como isso aparece byte a byte no handshake TLS de todo `https://` que você abre, e por que ainda sobra uma janela de ataque que só o HSTS fecha.

Uma nota sobre o que **não** vai aparecer aqui: os slides e as aulas trabalham vários exemplos numéricos completos de Diffie-Hellman e RSA — primos pequenos, exponenciação modular passo a passo, o algoritmo estendido de Euclides. Isso é ótimo para intuição, mas as provas objetivas e de V/F desta disciplina nunca pedem conta — pedem conceito. Então esta nota explica *por que* cada algoritmo funciona, sem reproduzir nenhuma exponenciação modular. Se você quiser revisar a aritmética em si, ela já está verificada dígito a dígito nos seus materiais de estudo anteriores.

## O que criptografia promete entregar

Criptografia (do grego "escrita escondida") é a parte da criptologia que constrói técnicas de comunicação segura na presença de um adversário. Ela se propõe a entregar quatro garantias distintas, e a prova gosta de testar se você separa bem as quatro:

- **Confidencialidade** — só o destinatário entende o conteúdo.
- **Integridade** — qualquer modificação no meio do caminho é detectável.
- **Não-repúdio** — quem enviou não pode depois negar que enviou.
- **Autenticação** — emissor e/ou receptor conseguem checar a identidade um do outro.

Guarde essa lista — a assinatura digital, mais adiante nesta nota, entrega três das quatro de uma vez (integridade, autenticação, não-repúdio), mas note bem: **não** entrega confidencialidade por si só.

Vale também separar três palavras que se parecem mas não são sinônimos: **criptologia** é o campo inteiro; **criptografia** é o lado de construir esquemas de cifragem; **criptoanálise** é o lado de quebrá-los. É um jogo de gato e rato histórico — cada cifra "morre" para uma técnica de criptoanálise específica, e a criptografia responde com a próxima geração.

## Criptografia simétrica: a mesma chave cifra e decifra

A forma mais antiga de criptografia — e a única que existiu até a década de 1970 — <mark style="background: #fff3a3;">usa uma única chave secreta tanto para cifrar quanto para decifrar</mark>. O modelo tem cinco peças, válidas de qualquer cifra desse tipo, da mais rudimentar ao AES:

1. Texto plano (entrada).
2. Algoritmo de cifragem.
3. Chave secreta.
4. Texto cifrado (saída).
5. Algoritmo de decifragem (o mesmo algoritmo, de trás para frente).

O exemplo mais simples possível é a **cifra de César**: cada letra do alfabeto desloca-se um número fixo de posições. É uma cifra de substituição monoalfabética — cada letra do texto plano sempre mapeia para a mesma letra cifrada — e isso é exatamente o que a torna quebrável, por duas rotas diferentes que vale não confundir. A primeira é força bruta trivial: com só 26 deslocamentos possíveis, testar todos leva milissegundos, sem nenhum conhecimento de criptoanálise. A segunda é mais interessante: generalize para uma substituição arbitrária de todas as 26 letras (não só um deslocamento fixo) e o espaço de chaves explode para um número astronômico — força bruta deixa de ser viável. Mesmo assim a cifra continua quebrada, porque a substituição preserva a distribuição estatística das letras do idioma: em português, "A" e "E" aparecem muito mais que "K" ou "Z", então a letra cifrada mais frequente do texto quase certamente corresponde a uma dessas. Essa técnica — análise de frequência — foi documentada por Al-Kindi já no século IX, e é a demonstração de que **tamanho do espaço de chaves e resistência à criptoanálise são propriedades independentes**: uma cifra pode ter um número gigantesco de chaves possíveis e ainda assim vazar estrutura do texto plano.

> [!quote] Princípio de Kerckhoffs (1883)
> "O método de cifragem não precisa ser secreto, e deve poder cair em mãos do inimigo sem inconveniente."

Esse é o divisor de águas entre criptografia de brinquedo e criptografia de engenharia: **a segurança deve residir inteiramente na chave, nunca no sigilo do algoritmo**. AES, RSA, SHA-256 são todos especificações públicas, revisadas por milhares de criptoanalistas — o que protege seus dados é o valor secreto da chave, não a obscuridade do desenho. É o oposto do "security through obscurity" que falha em qualquer contexto de segurança, web incluído. Uma pegadinha clássica de prova é <mark style="background: #ffb3b3;">achar que "se o atacante não sabe que uso cifra de César, ele não consegue quebrar" — falso</mark>: Kerckhoffs assume o pior caso, atacante conhecendo o algoritmo por completo, e mesmo assim César cai em milissegundos. Ocultar o algoritmo no máximo atrasa um atacante casual.

Dentro da criptografia simétrica moderna, toda cifra cai numa de duas famílias. 

## **Cifras de fluxo** 

(RC4, ChaCha20) processam a mensagem bit a bit ou byte a byte contra um fluxo pseudoaleatório do mesmo tamanho, combinado via XOR — rápidas, baixa latência, ideais para tempo real, mas reusar o mesmo fluxo pseudoaleatório (o *keystream*) com a mesma chave é catastrófico. <mark style="background: #ffb3b3;">Manter a seed do gerador em segredo não é suficiente pra tornar esse keystream seguro</mark> — é o mesmo princípio já visto na geração de token de sessão ([[04 Gerenciamento de sessão]]) e de token de recuperação de senha ([[05 Autenticação]]): um PRNG comum (não um CSPRNG) vaza estado interno observável através da própria saída. Como o keystream é combinado por XOR com o texto claro, um atacante que conhece ou adivinha parte do conteúdo (headers previsíveis, padding, campos fixos de protocolo — comum na prática) recupera bytes do keystream por XOR e, com poucos bytes, reconstrói o estado interno de um gerador fraco — sem nunca ter visto a seed. O requisito de segurança não é "a seed é secreta", é "o gerador é imprevisível mesmo observando parte da saída" — exatamente a propriedade que diferencia um CSPRNG de um PRNG comum.

## **Cifras de bloco** 

(AES, DES) exigem dividir a mensagem em blocos de tamanho fixo (64 ou 128 bits) e cifrar cada bloco — mais lentas para dados contínuos, exigem padding quando a mensagem não é múltiplo exato do bloco. TLS usa majoritariamente AES em modo GCM (bloco) e ocasionalmente ChaCha20 (fluxo) em dispositivos sem aceleração de hardware para AES.

Cifras de bloco por si só só sabem cifrar um bloco isolado; o **modo de operação** decide como estender isso a uma mensagem inteira. Dois merecem menção porque ilustram um erro estrutural clássico: 

### **ECB**
Cada bloco é cifrado independentemente com a mesma chave, então blocos de texto plano idênticos produzem blocos cifrados idênticos — <mark style="background: #b3f0b3;">a demonstração clássica é cifrar a imagem do pinguim do Tux em ECB e o contorno continuar visível no resultado</mark>. Regra prática: nunca use ECB. 

### **CBC**
Corrige isso encadeando cada bloco com o resultado cifrado do bloco anterior (usando um vetor de inicialização aleatório para o primeiro bloco), mas exige que esse vetor seja realmente imprevisível — um vetor previsível abre a porta para ataques de oráculo de preenchimento. O professor foi explícito sobre o corte de profundidade aqui: para entender HTTPS, basta abstrair "eu cifro" — a mecânica exata de cada modo (CFB, OFB, CTR) é curiosidade pessoal, não matéria de prova; o que importa é entender *por que* um vetor de inicialização ou nonce existe (garantir que mensagens iguais, cifradas com a mesma chave, produzam saídas diferentes), não a implementação byte a byte.

Uma terceira categoria não se encaixa nem em simétrica nem em assimétrica: 

## **Funções de hash criptográfico** 

Não usam chave alguma. É computacionalmente inviável (a) encontrar uma entrada que produza um hash específico já dado (propriedade de mão única) ou (b) encontrar duas entradas diferentes que produzam o mesmo hash (propriedade livre de colisão). Não faz sentido perguntar "decifrar um hash com qual chave" — hash é unidirecional por definição, não existe operação inversa. Suas quatro aplicações mais citadas:

- Autenticação de mensagens (checar integridade).
- Assinaturas digitais (você vai ver o mecanismo completo mais adiante nesta nota).
- Derivação de chaves (é o que alimenta a chave de sessão no final do handshake TLS).
- Armazenamento de senhas (guardar o resumo, nunca a senha em si).

## O problema que a simétrica sozinha nunca resolveu

Até o fim dos anos 1970, para duas partes se comunicarem com segurança usando qualquer cifra simétrica, elas precisavam primeiro trocar a chave secreta *por um canal já seguro*. É um problema circular quando as duas partes nunca se encontraram fisicamente — exatamente o cenário de um navegador falando com um servidor web que nunca viu antes.

A formulação certa da pergunta importa, porque a errada não tem solução: não é "como *transmitir* um segredo por um canal inseguro" (se alguém fala um segredo em voz alta numa sala cheia, todo mundo escuta e ele deixa de ser segredo, ponto final). A pergunta certa é **como duas partes podem *combinar* um segredo, com um espião ouvindo toda a conversa, de forma que só as duas cheguem ao mesmo valor final**.

> [!warning] Até os anos 1970, isso era considerado impossível
> Boa parte da comunidade criptográfica achava que não havia solução — houve até tentativas de prova formal de que o problema era insolúvel. Nada do que a criptografia simétrica oferece — nem César, nem Kerckhoffs, nem os modos de bloco — ajuda aqui: nenhuma dessas técnicas diz como duas partes combinam uma chave sem já terem uma chave.

Essa não é uma nota de rodapé da criptografia simétrica — é o motivo pelo qual ela, sozinha, nunca poderia sustentar a internet como você a usa hoje. Toda vez que seu navegador abre uma conexão HTTPS com um site que nunca visitou, as duas pontas não compartilham nenhum segredo prévio.

## Diffie-Hellman: combinando um segredo em público

Diffie-Hellman (DH) resolve exatamente o problema de distribuição de chaves de cima — e só ele. A ressalva mais importante, repetida com ênfase pelo professor: <mark style="background: #b3d9ff;">**DH não cifra dado nenhum**</mark>. Ele só resolve o problema de duas partes chegarem a um segredo compartilhado, que depois pode virar a chave de uma cifra simétrica.

A intuição inteira cabe numa analogia de mistura de tintas, e ela é conceitual — não precisa de número nenhum para funcionar. É fácil misturar duas tintas, mas é extremamente difícil reverter a mistura de volta às cores originais — essa assimetria fácil/difícil é uma **função de mão única**, o ingrediente central de toda criptografia assimétrica. O roteiro:

1. Alice e Bob concordam publicamente numa cor base (digamos, amarelo) — visível para qualquer observador, incluindo um espião.
2. Cada um escolhe, em segredo, uma cor própria (Alice: vermelho; Bob: azul) — nenhum dos dois revela essa cor.
3. Cada um mistura sua cor privada com a cor base pública e manda essa *mistura* — nunca a cor privada isolada — pelo canal público.
4. Aqui está o truque: cada um pega a mistura que *recebeu* do outro e adiciona a ela sua *própria* cor privada.
5. Os dois chegam à mesma cor final, porque misturar é comutativo — a ordem não importa. Um espião que viu as duas misturas trafegando (e a cor base) não consegue desmisturar para extrair as cores privadas isoladas.

Traduzido para números (sem fazer a conta): "misturar" vira exponenciação modular com um número primo grande — fácil de calcular num sentido. "Desmisturar" vira descobrir o expoente original a partir do resultado — isso é o **problema do logaritmo discreto**, caríssimo computacionalmente para números grandes, e é a base de segurança do DH. É um problema matemático *diferente* do que sustenta o RSA (fatoração de primos, a seguir) — os dois não são intercambiáveis numa prova.

> [!danger] Pegadinha de prova, citada explicitamente em aula
> "O DH é utilizado para cifrar dados usando criptografia assimétrica." <mark style="background: #ffb3b3;">**Falso.** DH não cifra dado nenhum — ele só permite que duas partes combinem um segredo compartilhado sobre um canal inseguro.</mark> Quem cifra/decifra dados de fato é outro algoritmo (RSA, a seguir). Truque para não confundir os dois na prova: ao pensar em DH puro, evite o vocabulário "chave pública/privada" — isso pertence ao modelo de cifragem assimétrica. Pense em "número privado" e "valor público calculado".

## Criptografia assimétrica e RSA: agora sim, cifrando dados de verdade

DH resolveu o problema de combinar um segredo — mas continua sem existir um algoritmo, até aqui, que efetivamente cifre e decifre uma mensagem usando duas chaves diferentes. É esse o papel do modelo de criptografia assimétrica em geral, e do RSA (Rivest, Shamir, Adleman, 1977) em particular, o primeiro algoritmo capaz de fazer exatamente isso.

Aqui cada parte gera **duas chaves matematicamente relacionadas**: uma pública, distribuída livremente, e uma privada, que nunca sai da posse do dono. O modelo, em quatro passos:

1. Cada usuário gera as duas chaves.
2. Torna pública uma delas.
3. Se Bob quer mandar uma mensagem para Alice, ele cifra usando a **chave pública de Alice**.
4. <mark style="background: #fff3a3;">Só a **chave privada de Alice** decifra — nem Bob, depois de cifrar, consegue reverter.</mark>

Não é mágica — é teoria da complexidade computacional: problemas fáceis de calcular numa direção e (acredita-se) inviáveis de inverter sem informação extra, a chave privada.

> [!tip] Analogia do cadeado aberto
> Pense na chave pública como um cadeado já aberto que você distribui livremente — cem cópias idênticas espalhadas por aí, todas destrancáveis só pela chave que você guarda (a privada). Se alguém quer te mandar uma mensagem, escreve o bilhete, fecha a caixa com um dos seus cadeados abertos. A partir desse instante, **nem quem fechou a caixa consegue reabri-la** — o resultado da cifragem só é revertido por quem tem a chave que fecha aquele cadeado específico.

E aqui mora <mark style="background: #ffb3b3;">um erro clássico de aluno, citado como recorrente em turmas anteriores: achar que se cifra com a chave privada do *remetente*. Errado</mark> — a conta é sempre em função do **destinatário**: cifra-se com a chave pública do destinatário, decifra-se com a chave privada do destinatário. A chave do remetente nunca entra nessa equação de cifragem (ela aparece em outro contexto, o de assinatura digital, mais abaixo).

O RSA usa como problema difícil <mark style="background: #fff3a3;">a **fatoração de inteiros grandes** — dado um número enorme que é produto de dois primos, é inviável recuperar os dois primos originais sem já conhecê-los.</mark> É um problema matemático diferente do logaritmo discreto do DH; são duas funções de mão única distintas. A geração de chaves, em espírito conceitual:

1. Escolhe-se dois primos grandes e distintos (secretos).
2. Multiplica-se para obter um módulo público.
3. A partir dos dois primos calcula-se um valor auxiliar secreto (a função totiente de Euler).
4. Escolhe-se um expoente público que seja compatível com esse valor auxiliar.
5. Deriva-se, por um algoritmo específico (Euclides estendido), o expoente privado correspondente.

Cifrar e decifrar acabam sendo **matematicamente a mesma operação** — elevar um número a um expoente e tirar módulo do mesmo número público; a única diferença é qual dos dois expoentes (público ou privado) você usa. "Público" e "privado" são só convenção sobre qual metade do par você distribui.

Duas regras práticas que a prova gosta de cobrar sem exigir conta:

- Os dois primos escolhidos precisam ser **diferentes entre si** — reusar o mesmo primo colapsa toda a segurança do esquema.
- O "tamanho" do RSA (RSA-2048, RSA-4096) se refere aos bits necessários para representar o módulo público, não ao tamanho da mensagem cifrada.

RSA de verdade usa primos de centenas de dígitos — módulos de 2048 ou 3072 bits são o mínimo recomendado hoje, porque a fatoração de números bem menores já é factível para um atacante com recursos moderados.

### De cifragem a assinatura: um giro de 180°

Depois de ver o RSA cifrar de verdade, sobra uma pergunta que nada até aqui resolve: como Bob sabe que a chave para a qual ele está cifrando de fato pertence à Alice? Cifrar corretamente com uma chave pública não garante nada sobre *de quem* é essa chave — esse problema de identidade só vai ser resolvido de verdade com certificados e Autoridades Certificadoras, na seção de TLS mais abaixo. Antes disso, existe um passo intermediário: um mecanismo para provar posse de uma chave privada, a **assinatura digital**.

A reflexão que leva até lá: o que acontece se alguém cifra uma mensagem com a *própria* chave privada, em vez da chave pública do destinatário? Qualquer um com a chave pública correspondente consegue "decifrar" — então isso não dá confidencialidade nenhuma. Mas dá outra coisa: **prova de autoria**, porque só quem possui aquela chave privada poderia ter produzido aquele resultado. Na prática, não se assina a mensagem inteira (caro computacionalmente) — assina-se o *hash* dela, cifrado com a chave privada do emissor. O receptor recalcula o hash da mensagem recebida e compara com o hash decifrado usando a chave pública do emissor; se baterem, a mensagem não foi alterada (integridade) e veio de quem alega ter enviado (autenticidade e não-repúdio). Frequentemente as duas coisas são combinadas: cifrar com a chave pública do destinatário *e* assinar com a chave privada do remetente — exatamente o mecanismo por trás da assinatura de um certificado digital, na próxima seção.

## Simétrica e assimétrica: complementares, não opostas

Se você chegou até aqui perguntando qual das duas é "melhor", a pergunta em si está mal formulada — elas foram desenhadas para resolver problemas diferentes. A simétrica resolve "como cifrar/decifrar dados rapidamente, dado que as duas partes já compartilham uma chave secreta". A assimétrica resolve "como duas partes que nunca compartilharam nada estabelecem confiança e/ou combinam um segredo, sobre um canal que um espião está ouvindo". O segundo problema é literalmente um pré-requisito não resolvido do primeiro — a simétrica pressupõe uma chave já compartilhada e nunca diz como ela chegou lá; é esse buraco que a assimétrica preenche. Não são alternativas concorrentes para o mesmo problema; são dois estágios de um mesmo pipeline.

Por que não usar só assimétrica para tudo, já que ela resolve mais coisas? Não é questão de poder, é questão de custo. AES opera sobre blocos de 128 bits com operações de bit nativas do processador — em hardware comum, cifra a velocidades de gigabytes por segundo. RSA exige elevar um número de centenas de dígitos a um expoente também gigante, módulo outro número gigante; cada uma dessas operações, mesmo otimizada, é ordens de magnitude mais cara que uma operação de bits. A regra de bolso citada na literatura (Stallings, NIST): RSA é tipicamente de 100 a 1000 vezes mais lento que AES para a mesma quantidade de dados. Cifrar um streaming de vídeo inteiro, ou o tráfego de uma sessão de navegação completa, usando só RSA seria inviável na prática.

A solução, adotada por praticamente todo protocolo de segurança que existe, é usar as duas cifras em sequência, cada uma no papel em que é boa — <mark style="background: #fff3a3;">o **criptossistema híbrido**: uma fase de handshake assimétrico (DH e/ou RSA) estabelece um segredo compartilhado, pagando o custo computacional alto uma única vez, no início da conexão; esse segredo alimenta a derivação de uma chave simétrica; e a partir daí todo o volume real de dados</mark> — o HTML da página, as imagens, o payload da API — é cifrado com essa chave simétrica, a velocidades de gigabytes por segundo.

> [!tip] Uma analogia, se ajudar a fixar
> A criptografia assimétrica é o carro-forte blindado que transporta a combinação de um cofre, uma única vez, por uma rota vigiada — lento, caro, mas usado só nesse momento de entrega. A criptografia simétrica é o cofre em si, que depois disso abre e fecha centenas de vezes por segundo, rápido, para o trabalho pesado do dia a dia. Ninguém usa o carro-forte para guardar documentos; ninguém manda o cofre pela rua para combinar a senha com o banco.

Três cenários fixam quando usar cada uma:

- Cifrar um backup de 500 GB que só você mesmo vai descriptografar depois pede **só simétrica** — não há segunda parte, não há problema de distribuição de chave, você já tem a senha.
- Assinar um contrato digital pequeno, provando quem o produziu, pede **só assimétrica** — o volume é irrelevante e o problema é provar autoria, algo que uma chave compartilhada não resolve (ela não diz *qual* das duas partes assinou).
- Seu navegador abrindo `https://banco.com` pede **as duas, em sequência** — é o cenário mais comum de todos, e é exatamente o que o handshake TLS implementa.

## TLS: o handshake mostrando isso na prática

HTTP roda diretamente sobre TCP. HTTPS introduz uma camada intermediária: o TCP transporta bytes de **TLS** (Transport Layer Security), e é dentro desse canal já cifrado e autenticado que a requisição HTTP de fato trafega. É por isso que acessar `http://algumsite.com` primeiro faz TCP na porta 80, recebe um redirecionamento apontando para a versão HTTPS, e só então abre uma *nova* conexão TCP na porta 443 seguida do handshake TLS — enquanto acessar `https://` diretamente pula a etapa insegura. Guarde essa janela do redirecionamento: é exatamente a falha que o HSTS, na última seção, resolve.

Antes de qualquer byte de HTTP trafegar, cliente e servidor precisam resolver três problemas ao mesmo tempo:

- **Autenticação** — o cliente precisa ter certeza de que fala com o servidor legítimo, não com um atacante no meio do caminho.
- **Negociação de algoritmos** — qual cifra simétrica, qual hash, qual mecanismo de troca de chave (o *cipher suite*).
- **Estabelecimento de chave** — derivar uma chave simétrica compartilhada sem jamais transmiti-la em claro.

O truque estrutural: criptografia assimétrica resolve a autenticação e bootstrapa o estabelecimento de chave; criptografia simétrica faz o trabalho pesado, a partir daí, de cifrar os dados de aplicação.

No fluxo "clássico" (TLS 1.2), a sequência de mensagens vale memorizar porque cada uma resolve um problema específico:

1. `ClientHello` — cliente envia versão suportada, um número aleatório, a lista de cifras que suporta.
2. `ServerHello` — servidor responde com a versão e cifra escolhidas, e seu próprio número aleatório.
3. `Certificate` — servidor envia sua cadeia de certificados (a próxima seção explica por quê).
4. `ServerKeyExchange` — parâmetros de troca de chave efêmera, assinados com a chave privada do servidor, para provar posse.
5. `ServerHelloDone`.
6. `ClientKeyExchange` — o cliente contribui com sua parte do segredo, cifrada com a chave pública do servidor ou via seu próprio valor de DH.
7. Duas mensagens `ChangeCipherSpec` — sinalizando "a partir daqui, tudo cifrado com a cifra simétrica negociada".
8. Duas mensagens `Finished` — a primeira mensagem já cifrada do handshake, e ela carrega um resumo (hash) de *tudo* que foi trocado até ali.

É por isso que o `Finished` é tão importante: se um atacante no meio do caminho alterou qualquer mensagem anterior — por exemplo, forçando a escolha de uma cifra fraca, um ataque de downgrade — os resumos calculados pelos dois lados vão divergir e o handshake falha.

O TLS 1.3 (2018) reprojetou esse fluxo com dois objetivos: menos idas e voltas e menos superfície de ataque. O `ClientHello` já inclui o valor público de Diffie-Hellman efêmero, então o handshake completo cabe numa única ida e volta. A troca de chave estática via RSA foi eliminada — só sobrou Diffie-Hellman efêmero — porque cifrar o segredo pré-mestre diretamente com a chave pública de longo prazo do servidor não garante **forward secrecy**: se essa chave privada vazar no futuro, todo tráfego gravado anteriormente pode ser decifrado retroativamente. Com Diffie-Hellman efêmero, cada sessão gera um par de chaves descartado logo depois — comprometer a chave de longo prazo do servidor não expõe sessões passadas já encerradas.

### Certificados e a cadeia de confiança

A mensagem `Certificate` resolve o problema de identidade que ficou pendente na assinatura digital: quem garante que a chave pública recebida pertence mesmo a quem eu acho que estou falando? O raciocínio que leva até a resposta vale reconstruir passo a passo. Assinatura prova posse de uma chave, não identidade — qualquer um com a chave pública de alguém consegue verificar se uma mensagem foi assinada com a chave privada correspondente, mas isso não prova que aquela chave é de fato de quem você pensa que é. O problema recua um passo: de onde vem essa chave pública, com garantia de que não foi substituída por um atacante no caminho? A solução não elimina a necessidade de confiança — ela a delega: em vez de precisar da chave pública genuína de cada pessoa com quem quer falar, basta confiar na chave pública de alguém que se comprometa a checar, por quaisquer meios, que uma dada chave pertence mesmo a quem alega. Isso só empurra o problema para trás — e a resposta assume esse ponto de ancoragem como premissa, não como algo que se prova com mais criptografia: existe uma "chave pública inicial" de "alguém conhecido" em quem você já confia de antemão.

Traduzindo para o vocabulário de HTTPS: essa chave pública inicial é o **certificado raiz**; o "alguém conhecido" é uma **Autoridade Certificadora (CA)**. Um servidor prova que é quem alega ser apresentando um certificado assinado por uma CA que o cliente já confia.

> [!danger] Pegadinha: "o certificado, por si só, já autentica o servidor"
> Não. A mensagem `Certificate` sozinha não resolveria nada, porque <mark style="background: #ffb3b3;">um certificado é público por definição — nada impede um atacante de simplesmente copiá-lo.</mark> Num cenário de interceptação, o que impede o atacante de apresentar o certificado legítimo se fingindo de dono dele? Nada, se o protocolo parasse ali. É por isso que o handshake não termina na mensagem `Certificate`: a mensagem seguinte é assinada com a **chave privada** do servidor, algo que o atacante não possui mesmo tendo o certificado inteiro em mãos. Copiar um certificado é trivial; forjar a assinatura que prova posse da chave privada correspondente é o problema difícil que sustenta toda a garantia.

Um certificado X.509 associa uma chave pública a uma identidade (o domínio) e é assinado digitalmente por uma CA. <mark style="background: #fff3a3;">Navegadores e sistemas operacionais trazem embutida uma lista de CAs raiz confiáveis. A verificação sobe a cadeia: certificado do servidor (leaf) → uma ou mais CAs intermediárias → uma CA raiz já confiável para o cliente</mark>, cada elo validado checando a assinatura do elo anterior. O que efetivamente amarra a chave pública à identidade é essa assinatura da CA sobre os dois — verificável por qualquer um com a chave pública da própria CA. Ao subir essa cadeia, o cliente checa:

- Validade temporal de cada certificado.
- Uso permitido da chave.
- Correspondência do domínio pedido contra o domínio coberto pelo certificado.
- Status de revogação.

Isso também explica por que ferramentas como o Burp Suite conseguem interceptar HTTPS em ambiente de laboratório: <mark style="background: #b3f0b3;">elas apresentam ao navegador um certificado forjado, assinado por uma CA própria — e isso só passa despercebido porque essa CA foi manualmente instalada na lista de confiáveis da máquina de estudo.</mark> Um atacante de verdade, sem esse passo, apresentaria um certificado não assinado por nenhuma CA confiável, e o navegador bloquearia a conexão com um erro visível. É a cadeia de confiança fazendo exatamente o que deveria.

## HSTS: fechando a última janela

Handshake correto, certificado válido, cifra forte negociada — e mesmo assim existe uma janela em que um atacante posicionado no meio do caminho consegue manter a vítima presa em HTTP para sempre, sem que nenhuma das garantias acima chegue a entrar em jogo.

O pré-requisito para essa posição, numa rede local, é o **ARP spoofing**. Quando uma máquina entra numa rede, ela recebe o IP do gateway padrão, mas para entregar qualquer pacote na camada de enlace precisa também do endereço físico (MAC) desse gateway — resolução feita pelo protocolo ARP, o equivalente ao DNS mas restrito ao segmento local. O problema: ARP não tem autenticação nem criptografia nenhuma. Qualquer máquina da rede pode simplesmente anunciar "eu sou o dono deste IP", inclusive sem que ninguém tenha perguntado. Um atacante configura sua própria máquina para responder sempre que ele é o gateway; se ganhar essa corrida contra o gateway real, a vítima passa a mandar todo o tráfego de saída para o atacante, que apenas repassa adiante — um *man-in-the-middle* via ARP spoofing. Não existe correção de protocolo para isso, só mitigação por configuração manual ou isolamento de rede. Importante: essa posição de rede, por si só, não permite ler o conteúdo de uma sessão HTTPS em curso — TLS continua cifrado e autenticado do ponto de vista de quem só controla a camada de enlace. O que essa posição viabiliza é interceptar qualquer coisa que trafegue em HTTP puro.

E é exatamente essa a janela que o **SSL stripping** explora — técnica apresentada por Moxie Marlinspike em 2009. O primeiro request de alguém que digita um endereço sem esquema, ou clica num link antigo em `http://`, trafega por definição em texto plano antes do redirecionamento para HTTPS acontecer. Um atacante posicionado no meio intercepta esse primeiro request e nunca deixa o redirecionamento de verdade ocorrer: <mark style="background: #b3f0b3;">ele mesmo estabelece a conexão HTTPS legítima com o servidor real, mas devolve para a vítima uma cópia da página inteiramente em HTTP, reescrevendo na hora todo link `https://` para `http://`.</mark> A vítima nunca vê o cadeado; o atacante lê e altera tudo em trânsito — e nenhuma garantia de TLS chega a entrar em jogo, porque a vítima nunca negocia TLS com ninguém de fato. A mesma abertura — o navegador chegando a emitir uma requisição HTTP real para o host — também é o que permite roubar um cookie de sessão sem a flag `Secure`, mesmo numa aplicação nominalmente "100% HTTPS": basta o atacante injetar, em qualquer página HTTP não relacionada, um recurso apontando para o domínio da aplicação via `http://`, e o navegador anexa o cookie normalmente se ele não tiver essa flag. Veja [[04 Gerenciamento de sessão]] para o detalhamento desse cenário específico de roubo de cookie.

HTTP Strict Transport Security (RFC 6797, 2012) é a resposta padronizada a esse modelo de ameaça. A ideia central: o servidor diz ao navegador, uma vez, "de agora em diante e por N segundos, nunca mais fale comigo por HTTP puro — nem eu envio, nem você tenta". O navegador guarda essa instrução associada ao host, que passa a ser um *Known HSTS Host*, e a partir daí reescreve internamente qualquer tentativa de navegação para `http://` naquele host, transformando-a em `https://` *antes* de qualquer pacote sair para a rede — sem depender de um redirecionamento do servidor, que é justamente o elo fraco que o SSL stripping explora. O cabeçalho tem uma diretiva obrigatória (por quantos segundos vale a política) e uma opcional que estende a regra a todos os subdomínios. A diferença de fundo entre essa proteção e a flag `Secure` de um cookie: `Secure` impede o cookie de vazar numa requisição HTTP que já aconteceu; HSTS impede essa requisição de acontecer, em primeiro lugar.

Uma regra de segurança que a RFC é explícita sobre: um navegador deve **ignorar completamente** um cabeçalho HSTS recebido fora de um canal já seguro (ou seja, dentro de TLS). Se aceitasse instruções de HSTS vindas por HTTP puro, o mesmíssimo atacante que o mecanismo tenta neutralizar poderia forjar esse cabeçalho para desativar a proteção de um site legítimo. Consequência prática: a única forma de desligar HSTS antes do prazo expirar é servir, sobre uma conexão HTTPS já válida, uma nova política com prazo zero — o que exige que o certificado ainda esteja funcionando. Por isso a boa prática operacional é começar com um prazo curto ao ativar HSTS por primeira vez, e ir esticando gradualmente conforme cada implantação confirma que o HTTPS está estável: publicar um prazo longo de uma vez e depois quebrar o HTTPS tranca os usuários do lado de fora, sem fallback, até o prazo expirar.

E também é explícito que HSTS não é uma garantia de protocolo — é uma política que cada cliente HTTP escolhe, ou não, respeitar. Navegadores implementam a reescrita porque optaram por isso; ferramentas como `curl` não implementam HSTS por padrão e simplesmente emitem a requisição em HTTP se você pedir isso explicitamente, mesmo tendo acabado de receber o cabeçalho numa resposta anterior. É a mesma lição de "nunca confie no cliente" aplicada ao próprio mecanismo de defesa: o servidor não tem como forçar tecnicamente nada, só contar com a cooperação de quem implementa o cliente.

Sobra uma limitação que a própria especificação nomeia e assume de saída: HSTS protege a partir da *segunda* visita — é, por natureza, *trust-on-first-use*. Na primeira vez que um navegador específico fala com um host que nunca viu, não existe ainda nenhuma política em cache; esse primeiríssimo request está exposto ao mesmo ataque de downgrade que motivou o mecanismo inteiro (a RFC chama isso de "Bootstrap MITM Vulnerability"). A solução para fechar essa última brecha é a **HSTS preload list**: uma lista fixa de domínios, mantida pelo projeto Chromium e embutida diretamente no binário dos principais navegadores. Para um domínio na lista, não existe primeira conexão em HTTP — o navegador recusa a tentativa desde a inicialização, sem nunca ter falado com o servidor antes. Isso funciona inteiramente fora do protocolo TLS/HTTP em si — é submissão manual (em hstspreload.org), não parte do fluxo normativo da RFC. Uma armadilha conceitual comum: <mark style="background: #ffb3b3;">a diretiva `preload` no próprio cabeçalho HTTP não é parte da RFC e, por si só, **não muda nenhum comportamento do navegador**</mark> — funciona só como sinal para humanos e ferramentas de que o operador pretende submeter o domínio à lista; sem a submissão de fato, não tem efeito nenhum.

Entrar na lista tem um preço: praticamente todo subdomínio passa a exigir HTTPS válido de fato (senão fica inacessível), e sair da lista depende do ciclo de release dos navegadores, levando meses para se propagar. E, diferente de um erro de certificado comum, onde o navegador oferece um botão de "avançar mesmo assim", um host protegido por HSTS recebe um bloqueio duro, sem opção de clique para prosseguir — o que é intencional: se alguém está de fato interceptando a conexão, dar ao usuário a opção de ignorar o aviso anularia a proteção inteira.

Dois mecanismos relacionados foram tentados e abandonados, e o padrão que emerge deles vale reter como princípio de engenharia:

- **`Expect-CT`** — pedia enforcement de Certificate Transparency via cabeçalho, e foi descontinuado quando essa exigência passou a ser obrigatória por política das CAs, tornando o header redundante.
- **HPKP (`Public-Key-Pins`)** — fixava quais chaves/CAs eram aceitáveis para um domínio, e foi removido de todos os navegadores principais porque um site que perdesse a chave fixada — ou configurasse errado — podia se auto-bloquear de forma irrecuperável, virando uma espécie de "ransomware de certificado".

Quanto mais rígido e mais dependente de cache no cliente um controle de segurança é, maior o risco de o próprio mecanismo virar uma ferramenta de negação de serviço contra o site que o ativou. HSTS sobreviveu a essa pressão porque seu modo de falha — recusar HTTP — é exatamente o que se quer por padrão, mesmo em cenário de erro de configuração.

---
**Próxima:** [[04 Gerenciamento de sessão]]
