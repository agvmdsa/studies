# Transcrição bruta — Aula: processo de autenticação, MFA, força bruta, Burp Intruder, CAPTCHA, SMS 2FA

> Transcrição automática de voz, colada verbatim pelo usuário em 2026-09-15 (limpeza leve de ruído de reconhecimento de fala). Corresponde à Aula 9 da ementa ("Falhas no mecanismo de autenticação") — hoje lição `0009-falhas-mecanismo-autenticacao.html` após a renumeração da disciplina.

## O que é autenticação — recapitulação conceitual

O processo de autenticação serve para garantir que um usuário lógico seja quem diz ser — não é sobre "dar acesso a recursos" (isso é autorização/controle de acesso, tratado em lição própria), é o meio pelo qual uma aplicação avalia se um determinado usuário é quem alega ser.

A disciplina já tinha feito um processo de autenticação "frouxo" (login/senha tipo Hello World, usado para introduzir gerenciamento de sessão) — mas também já foi feito, de forma rigorosa, um processo de autenticação: a autenticação do **servidor** via HTTPS/certificado digital. O servidor entrega um certificado digital assinado por uma CA em quem o browser confia, provando que o dono da chave privada associada àquela chave pública é o dono legítimo do domínio (ex.: `www.cesar.school`). Isso é autenticação do servidor para o cliente.

Do lado do cliente, a forma tradicional de identificar um usuário é login/senha. Certificado digital no cliente é tecnicamente possível mas incomum (não é prático negociar previamente um "login" com o dono de cada servidor).

## Os três fatores de autenticação (a tríade)

O cenário ideal de autenticação, segundo a literatura (ex.: Ross Anderson, *Security Engineering*), combina três fatores — a ordem não importa:

1. **O que você sabe** — ex.: senha. Conceitualmente algo que existe só na sua memória (mesmo que você anote em algum lugar seguro, a categoria continua sendo "algo que se sabe").
2. **O que você possui** — algo externo, associado a você: um dispositivo físico, um token de hardware, um número de telefone (você não "possui" o número, possui o dispositivo/SIM associado a ele), um endereço de e-mail (prova que você é dono da caixa de entrada), um certificado digital armazenado num token.
3. **O que você é** — uma característica biométrica: sua digital, geometria da mão, íris, voz, código genético. Uma propriedade imutável (ignorar casos de borda como perda de um dedo — isso prejudica a capacidade de generalização do conceito).

### Por que raramente se usam os três juntos

Do ponto de vista de segurança pura, usar os três seria ideal. Do ponto de vista prático, não é viável — por isso "múltiplos fatores de autenticação" normalmente significa **dois** fatores: login/senha (padrão, quase universal) + um segundo fator, tipicamente "algo que você possui".

### Por que "o que você é" é perigoso em sistemas distribuídos

Usar biometria (Face ID, digital) para destravar o *seu próprio dispositivo local* é seguro — porque, para um adversário abusar disso, ele precisa de acesso físico ao aparelho, o que reduz drasticamente a superfície de ataque. **Mas usar biometria como fator de autenticação num sistema distribuído (a internet) é uma péssima ideia**, pelo motivo central: dados biométricos não são trocáveis. Se sua senha vaza, você troca a senha. Se o dado da sua digital vaza (capturado por um adversário), não há "troca de digital" possível — o dano é permanente. Fora isso, biometria trafegando por rede está sujeita a ataque de replay: se alguém capturar o dado digitalizado uma vez, pode reenviá-lo indefinidamente. A única forma razoavelmente seguro de usar biometria é confinada a um dispositivo local (não distribuída) — nunca mandando o dado biométrico bruto pela rede.

## Autenticação contextual

Além da tríade clássica, sistemas modernos incorporam **dados de contexto** para decidir dinamicamente como (ou se) exigir fatores de autenticação. Ninguém gosta de preencher MFA toda vez — um bom mecanismo de autenticação pode ser determinante para o sucesso comercial de um produto.

Exemplos de sinais de contexto usados: frequência/horário de autenticação, geolocalização, rede Wi-Fi/Bluetooth conectada, se é dispositivo móvel, modelo do dispositivo, versão do browser, bibliotecas/plugins instalados, padrão de uso histórico do usuário.

- **Gmail** é citado como referência em agressividade de autenticação contextual — a conta corporativa praticamente nunca desloga; ele infere risco a partir de mudança de máquina, localização, browser. O motivo por trás disso: vazamento de credenciais (login+senha, cookies, tokens de sessão, JWTs) ocorre numa escala muito maior do que se imagina, via **infostealers** (malwares cujo único objetivo é coletar bancos de dados/tokens/cookies salvos no navegador da vítima) — esses dados são depois vendidos, e eventualmente tornados públicos em fóruns, indexados até pelo Google. O Gmail cruza sinais (plugins instalados, versão do SO, etc.) para inferir se uma sessão restaurada de cookie roubado é "genuinamente" o mesmo usuário, mesmo que login/senha estejam corretos — chegando ao ponto de bloquear login mesmo com credenciais certas, se o contexto destoar.
  - Anedota pessoal do professor: um estudo acadêmico próprio testando o "frescor" de credenciais vazadas (testando login em massa contra bases vazadas) — todo provedor de e-mail testado permitiu login sem fricção, exceto o Gmail, que bloqueou e disparou alerta de segurança ao dono da conta.
- **Nubank** é citado como outro exemplo de excelência em autenticação contextual, com uma filosofia de "nunca deslogar o usuário" apoiada em avaliação constante de contexto — mencionado como uma referência de mercado, sem detalhar o mecanismo interno.

## A história do pentester (anedota longa, ilustrativa de falhas encadeadas)

Contada pelo professor como algo que ele mesmo ouviu quando estagiava, ~2007-2008, numa palestra de segurança dada por um pentester (profissão então desconhecida do professor) que trabalhava para a Motorola.

O pentester foi contratado por um banco para um teste de intrusão. Na reunião de kickoff, o diretor de tecnologia do banco disse abertamente que só contratou o pentest por exigência de compliance anual, e que a segurança deles já era excelente — desmotivando/desmoralizando a equipe de pentest na frente do cliente. Ofendido, o pentester decidiu recomeçar do zero, presencialmente, em campo:

1. Foi fisicamente a uma agência do banco (modelo "sem catraca", balcão aberto tipo banco americano) e abriu uma conta normal, recebendo um dossiê físico de documentos.
2. Sentou no saguão e observou outro cliente abrir conta na mesma mesa — percebeu que os documentos de abertura de conta eram entregues sem controle de acesso, e voltou ao balcão pedindo para abrir uma **segunda** conta (sem nenhuma restrição institucional a isso).
3. Comparando os dois números de conta recebidos (formato tipo `002-032-00-42` e depois `002-032-00-43`), percebeu que o identificador de conta era **sequencial** — a parte variável havia incrementado em 1 entre as duas aberturas, indicando um contador incremental previsível para todas as contas do banco.
4. **Insight central:** a partir disso, ele podia enumerar (decrementando o índice) virtualmente todos os números de conta cadastrados no banco.
5. Tentou inicialmente força bruta de senha numa única conta — mas o sistema bloqueava a conta após poucas tentativas erradas (3), o que é inaceitável num pentest, pois bloquear a conta de um cliente legítimo é um efeito colateral proibido (o pentester não pode se comportar como um adversário disposto a causar dano colateral).
6. **Virada de estratégia — password spraying:** em vez de fixar um login e tentar várias senhas (o que bloquearia a conta), ele fixou **uma única senha candidata** e testou-a contra a lista inteira de números de conta enumerados (cada conta só sofre 1 tentativa, nunca atingindo o limiar de bloqueio). A senha testada foi uma senha numérica óbvia (o sistema exigia senha numérica de poucos dígitos) — e essa única tentativa, replicada em centenas de contas, teve sucesso em uma fração significativa delas.
7. Ao final do engajamento, para demonstrar o impacto de forma inequívoca ao cliente, ele fez uma transferência real de uma quantia pequena de uma das contas comprometidas para a própria conta que havia aberto, sacou o dinheiro, e anexou o comprovante ao relatório final entregue ao mesmo diretor que havia desmerecido o trabalho.

**Moral técnica, segundo o professor:** não havia nenhuma vulnerabilidade "grande" isolada — eram vários problemas pequenos (IDs sequenciais previsíveis, ausência de segundo fator, política de senha numérica fraca, ausência de mecanismo de defesa contra password spraying) que, **encadeados**, geraram um impacto crítico.

## Taxonomia de força bruta

Força bruta é um **ataque conceitual**: qualquer problema de busca é, em última instância, suscetível a força bruta — a pergunta nunca é "existe risco de força bruta" (sempre existe), é "quão cara/inviável ela é na prática".

- **Força bruta online**: interação direta e repetida com um "oráculo" (o sistema-alvo responde "certo"/"errado" a cada tentativa) — ex.: tentar logins contra o formulário de login real.
- **Força bruta offline**: quando se possui o valor de saída de uma função (ex.: um hash de senha vazado) e testa-se candidatos de entrada localmente, computando a função e comparando com a saída, sem precisar interagir com o sistema remoto.
- **Password spraying** (força bruta "reversa" / "inversa" — nome mais antigo para o mesmo conceito): fixar uma senha candidata e testá-la contra uma lista grande de logins, em vez do inverso — é exatamente a estratégia usada na anedota do banco, motivada pela necessidade de evitar bloqueio de conta por excesso de tentativas no mesmo usuário.
- **Ataque de dicionário**: usar uma lista de candidatos relevante ao contexto (ex.: senhas mais comuns no Brasil — citadas em aula: "Flamengo", "Jesus", variações de "123456"/"12345"/sequências numéricas), em vez de testar todo o espaço de busca — muito mais eficiente que força bruta pura.
- Força bruta também se aplica a **descoberta de URLs, parâmetros e cabeçalhos** — não é restrita a login. Exemplos citados: procurar um painel administrativo (`/portal`, `/admin`, `/teste`), descobrir se um parâmetro existe numa requisição chutando nomes, descobrir se um valor de ID em uma URL aponta para outro objeto. Esse tipo específico (descobrir caminhos/parâmetros/cabeçalhos) é comumente chamado de **fuzzing** — tecnicamente uma variação frouxa de força bruta, mas com nome próprio na prática.

## Demonstração prática: Burp Suite Intruder

Ferramenta usada para automatizar a repetição de uma requisição HTTP variando partes dela (payloads), com diversos tipos de ataque:

- **Marcação de posição do payload**: selecionar o trecho da requisição a variar (ex.: o valor da senha) e marcá-lo com os delimitadores especiais do Intruder — tudo entre eles é substituído a cada tentativa.
- **Tipos de ataque** (4 no total):
  - **Sniper**: insere cada payload, um de cada vez, em cada posição marcada, usando um único conjunto de payloads — útil quando só uma posição deve variar por vez (ex.: só a senha, mantendo o login fixo).
  - **Cluster bomb**: quando há duas ou mais posições marcadas com listas de payload diferentes, testa **todas as combinações possíveis** entre os conjuntos (produto cartesiano) — é o que se usa para testar simultaneamente uma lista de logins × uma lista de senhas.
  - **Battering ram**: usa um único conjunto de payload, mas insere o **mesmo valor simultaneamente em todas as posições marcadas** numa mesma requisição.
  - **Pitchfork**: com duas ou mais posições/listas, itera **em paralelo** (posição N da lista 1 com posição N da lista 2), sem gerar o produto cartesiano completo — mais rápido que Cluster bomb quando os pares já são conhecidos/correspondentes, mas não garante testar todas as combinações.
- **Fontes de payload (wordlists)**: podem ser inseridas manualmente ou carregadas de arquivo. Repositórios de wordlists populares para isso incluem listas associadas a ferramentas como **wfuzz**, além de alternativas conhecidas como **OWASP ZAP**, **DirBuster**, **Gobuster** (a escolha específica da lista não costuma ser crítica — o importante é ter uma lista de boa cobertura para o contexto).
- **Processamento de payload**: o Intruder permite pré/pós-processamento de cada valor de payload antes de enviá-lo (adicionar prefixo/sufixo, substituir substring, converter para maiúsculas, codificar/decodificar em Base64, etc.).
- **Configurações adicionais**: pool de conexões paralelas (número de threads simultâneas — controla a velocidade do ataque; a versão gratuita do Burp é mais lenta/limitada que a versão paga), throttling/delay entre requisições, e o recurso de **Grep Extract**: definir, a partir de uma resposta de exemplo, um trecho de texto (via regex automática) a ser extraído de cada resposta do ataque e exibido numa coluna própria nos resultados — útil, por exemplo, para extrair automaticamente uma mensagem de erro de "login inválido" e comparar entre as tentativas.
- **Análise de resultado**: ordenar os resultados por código de status HTTP é o primeiro filtro prático — uma resposta com status diferente das demais (ex.: `302` em vez do `200`/erro padrão) costuma indicar sucesso. Tamanho da resposta e o conteúdo extraído via Grep Extract são sinais complementares.
- **Explosão combinatória em Cluster bomb**: o número total de requisições é o produto das quantidades de cada lista de payload — cresce multiplicativamente a cada lista/valor adicionado (exemplo dado em aula: 8 logins × ~60 senhas ≈ 477 requisições; adicionar mais um login sobe para 530).
- Casos extremamente raros exigem uma extensão como **Turbo Intruder** (para performance/customização via script) — na prática cotidiana do professor, o Intruder padrão resolve quase tudo.

## Mitigações contra força bruta — e seus próprios problemas

Pergunta central da aula: como limitar/inviabilizar força bruta sem introduzir um novo problema pior?

- **Bloqueio por IP**: problema 1 — endereço IP é reciclável/trocável pelo atacante (nova conexão, nova rede, VPN) a baixo custo. Problema 2 — em redes com NAT/IP compartilhado (ex.: toda uma sala/escola atrás do mesmo IP público), bloquear por IP pode banir usuários legítimos inteiros (caso real citado: o portal da própria instituição de ensino do professor já bloqueou a rede inteira da sala ao detectar tentativas de força bruta de um único aluno).
- **Bloqueio/lockout de conta após N tentativas** (usado no caso do banco na anedota): resolve força bruta *tradicional* contra um único usuário, mas abre a porta para **negação de serviço direcionada** — um adversário pode bloquear deliberadamente a conta de terceiros só errando a senha dela de propósito (é exatamente o motivo pelo qual o pentester da anedota teve que trocar de estratégia para password spraying).
- **Rate limiting** (limitar tentativas por unidade de tempo, não necessariamente bloqueio permanente): mitiga mas não resolve completamente — força bruta continua conceitualmente possível, só fica mais lenta.
- **Prova de trabalho (proof-of-work / "hashcash"-like)**: o servidor gera um desafio computacional (ex.: encontrar um valor cujo hash, junto com uma string aleatória fornecida pelo servidor, produza uma saída com os primeiros N bytes/bits iguais a um valor-alvo) antes de aceitar uma tentativa de login. Resolver o desafio tem custo computacional para o cliente; o servidor pode escalar a dificuldade dinamicamente (aumentando quantos bytes/bits precisam bater) conforme detecta comportamento suspeito, tornando a força bruta cada vez mais cara sem nunca bloquear o usuário legítimo. **A mesma técnica fundamenta a mineração de Bitcoin** (encontrar um valor cujo hash tenha um determinado padrão de bits) — citada em aula como analogia direta.
- **CAPTCHA**: acrônimo de "Completely Automated Public Turing test to tell Computers and Humans Apart" — objetivo é diferenciar humano de robô. O CAPTCHA é um **conceito**; reCAPTCHA (Google) é uma **implementação** popular dele.
  - **reCAPTCHA usa sinais comportamentais/contextuais** (não só o desafio visual) para inferir, com uma pontuação de risco, se a interação parece "orgânica" (movimento do mouse, histórico do navegador/IP, ausência de tráfego anômalo saindo do mesmo dispositivo) — só exibindo o desafio visual explícito quando o score de confiança está baixo.
  - **Por que o Google oferece reCAPTCHA de graça**: o desafio de imagens (grade 3×3 pedindo para identificar ônibus, faixa de pedestre, etc.) é simultaneamente um mecanismo de **treinamento de modelos de visão computacional** — parte das imagens mostradas já são conhecidas (rótulo correto já estabelecido, usado para validar se o solver é humano) e parte são imagens ainda "na fronteira" do que o modelo de IA não sabe classificar com confiança; a resposta agregada de múltiplos usuários humanos gera, estatisticamente, um rótulo de treinamento para essas imagens ambíguas. Simbiose: quem usa reCAPTCHA de graça "paga" fornecendo a força de trabalho dos próprios usuários para rotular dados de treinamento de IA para o Google.
  - **CAPTCHA também é quebrável por força bruta** — na prática, redes de "quebra de CAPTCHA humana" existiam comercialmente (serviços que pagavam humanos, tipicamente em países de mão de obra mais barata, para resolver CAPTCHAs em massa; uma implementação antiga e antiética citada em aula chegava a apresentar o CAPTCHA de terceiros para visitantes de um site de conteúdo adulto, como "preço de entrada" disfarçado, sem o conhecimento desses visitantes).
  - MFA não elimina força bruta, mas garante que, mesmo que a força bruta na senha seja bem-sucedida, ainda resta uma segunda barreira — combinando adequadamente dois mecanismos de defesa (ex.: rate limiting/proof-of-work + MFA) chega-se a um nível de proteção considerado razoável.

## Ausência de segundo fator como problema em si

Defendido explicitamente pelo professor: **toda aplicação deveria, no mínimo, permitir** que o usuário habilite algum fator de autenticação adicional — não necessariamente obrigar, mas oferecer a opção é considerado um requisito mínimo razoável de segurança. Uma aplicação que não oferece cadastro de nenhum segundo fator é considerada, por definição, abaixo do padrão aceitável.

### Formas de segundo fator citadas

- Aplicativos autenticadores (Google Authenticator e similares).
- Token físico de hardware (o professor recomenda pessoalmente e diz manter múltiplos — um em casa, um pessoal, um "de backup" — pela conveniência de recuperação em caso de perda; menciona um dispositivo específico com suporte a múltiplos protocolos e interface USB/NFC).
- SMS, e-mail, tabela de senhas impressa (mecanismo antigo, hoje visto como fraco por ser vulnerável a phishing simples: convencer a vítima a digitar a tabela inteira).

### Será que dá para "subverter" o segundo fator?

- **Tokens previsíveis**: se o gerador de números do segundo fator (App/SMS/e-mail) tiver um padrão previsível, o mecanismo inteiro é comprometido — o professor conta uma anedota pessoal de testar exaustivamente (catalogando números gerados ao longo de um dia inteiro) se havia algum padrão detectável num token físico RSA de geração periódica; não encontrou nenhum padrão (comportamento esperado de uma implementação correta).
- **Validação feita do lado errado**: caso real citado (projeto do professor, ~2015-2016, quando trabalhava numa empresa de segurança) de uma aplicação cujo segundo fator era validado no **lado do cliente**, não no backend — uma falha de arquitetura fundamental ("nunca confiar no cliente" aplicado à decisão de MFA). O projeto foi interrompido e o cliente refez o design do zero.
- **Reuso de token entre contas** ("furar" o MFA baseado em e-mail): se a implementação de MFA por e-mail gera um pool de tokens válidos sem vinculá-los a um usuário específico (em vez de associar cada token gerado a um usuário concreto no backend), um atacante pode obter um token válido gerado para a **própria conta dele** (numa conta que ele controla) e reutilizá-lo para validar o segundo fator de **outra conta**, à qual ele já tenha o login/senha (ex.: vazados). A causa raiz é a falta de vínculo explícito token↔usuário no backend, ao contrário de implementações corretas (ex.: TOTP), em que o "seed"/segredo do gerador é individualmente atrelado ao usuário desde o cadastro.
- **Força bruta contra o próprio segundo fator**: possível, mas normalmente pouco viável em OTPs de validade curta (geralmente 30 segundos) — mitigado limitando o número de tentativas (ex.: no máximo 3) dentro de cada janela de validade do código, o que divide o risco.

### Os dois problemas específicos do SMS como segundo fator

1. **SIM swap**: um adversário, de posse de dados pessoais vazados da vítima (ex.: de uma base vazada de um fórum qualquer, mesmo trivial), pode subornar/manipular um agente de operadora de telecom para realizar uma portabilidade/reassociação indevida do número de telefone da vítima para um chip sob controle do atacante. A vítima perde sinal temporariamente (sinal "sobe" de novo depois que o atacante reverte a mudança), e nesse intervalo o atacante recebe o SMS de segundo fator destinado à vítima. Esse ataque não depende de nenhuma falha técnica na aplicação-alvo — a vulnerabilidade está no processo humano/organizacional da operadora de telecom.
2. **Comprometimento do gateway/API de envio de SMS**: aplicações normalmente não enviam SMS diretamente — usam serviços terceirizados de gateway SMS (SMS gateway/API), acessados por um painel administrativo. Se esse painel/API for comprometido, o atacante pode ler o conteúdo de mensagens SMS de qualquer aplicação-cliente que utilize aquele gateway (o texto passa em claro pelo backend do gateway antes de ser entregue à operadora). Caso real citado: um incidente de segurança (~2013) num provedor de gateway de SMS amplamente utilizado, que motivou alguns profissionais de segurança a recomendar publicamente desabilitar 2FA via SMS no Gmail e migrar para outra opção — a exposição do incidente não teria se tornado pública amplamente na época, mas gerou alerta boca-a-boca na comunidade de segurança.

**Recomendação prática dada em aula**: SMS como único segundo fator disponível é aceitável na ausência de alternativa melhor; se a aplicação oferece outras opções (app autenticador, token físico), evite SMS — a opção ideal, na visão do professor, é o token físico de hardware.

## Ponte para a próxima aula: enumeração de usuários

Fechamento da aula: enumeração de usuários é a possibilidade de descobrir se um determinado login está cadastrado ou não numa aplicação — o exemplo clássico é um formulário de login que diferencia explicitamente as mensagens de erro ("login não encontrado" vs. "senha incorreta"), mas há muitas nuances adicionais tratadas com mais detalhe na aula seguinte (que a transcrição não cobre; o professor menciona que postará os slides dessa próxima aula, numerados a partir de "0x04").

## Uso recomendado

- Lição **0009 (Falhas no mecanismo de autenticação)**: incorporar a tríade completa de fatores de autenticação (saber/possuir/ser) com a explicação de por que biometria é perigosa em sistemas distribuídos; autenticação contextual (Gmail, Nubank, infostealers); a anedota completa do pentester do banco (IDs sequenciais + password spraying) como estudo de caso central de "falhas pequenas encadeadas"; a taxonomia completa de força bruta (online/offline/spraying/dicionário/fuzzing); o walkthrough do Burp Intruder (4 tipos de ataque, Grep Extract, explosão combinatória); as mitigações com seus trade-offs (bloqueio por IP, lockout, rate limiting, proof-of-work/hashcash com analogia ao Bitcoin, CAPTCHA/reCAPTCHA com a explicação de treinamento de IA); e a seção de subversão de MFA (tokens previsíveis, validação client-side, reuso de token entre contas, SIM swap, comprometimento de SMS gateway).
