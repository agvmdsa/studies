# Transcrição bruta — Aula 22/09 (Controle de Acesso: modelos, escalação, IDOR, falhas de função/recurso)

> Transcrição automática de voz, colada verbatim pelo usuário em 2026-09-23. Processada em Contexto/Conceito/Exemplos por tópico (ver metodologia do workspace), preservando 100% das anedotas, valores concretos, nomes de exemplo e citações diretas do professor — nada foi resumido a ponto de perder detalhe. Material oficial de referência desta aula: `/Users/agvms/Downloads/0x05-access-control-full.pdf` (slide completo de Controle de Acesso, citado pelo próprio professor ao final da aula).

> [!warning] ⚠️ SPOILER DE PROVA (o professor disse literalmente "vou botar essa questão esse ano e o pessoal vai errar")
> **Pergunta esperada:** qual é o papel do cookie (ou de um dado equivalente controlado pelo cliente — Referer, token) no processo de autenticação/autorização?
> **Resposta certa:** o cookie serve **só para identificar** o usuário/sessão — ele **não define** o controle de acesso. Quem define é a lógica no backend associada a esse identificador; o dado que trafega no cookie/Referer/token nunca é a fonte de verdade da autorização.
> **Citação literal:** *"O papel do cookie no processo de autenticação e autorização é identificar o usuário e apenas identificar o usuário. Ele não é utilizado para definir o controle de acesso, ele é um meio necessário para o controle de acesso."*
> Mesmo princípio generalizado em 3 mecanismos vistos nesta aula: Referer (Anti-padrão 2), cookie `admin=true` (Anti-padrão 3), JWT sem checar assinatura (Anti-padrão 4) — ver seções abaixo.

---

## Recapitulação e motivação para o controle de acesso

**Contexto:** o professor abre retomando o fio condutor das aulas anteriores — geração de token de sessão, manipulação correta desses tokens, processo de autenticação — para justificar por que o próximo assunto lógico é controle de acesso.

**Conceito:** não basta um mecanismo que identifique corretamente quem está logado (autenticação); é preciso também avaliar se essa pessoa possui privilégio para acessar determinados recursos — não só pessoas, "em qualquer companhia". Uma vez que a aplicação identifica corretamente a conta que entrou, faz-se necessário avaliar se ela possui privilégio para tal ação. Esse mecanismo se chama **controle de acesso** (do inglês *Access Control*), e é o "principal personagem" que garante que só quem deveria ter acesso a algo, tenha.

**Exemplos:** nenhum exemplo concreto ainda nesta abertura — é enquadramento conceitual puro, retomando o encadeamento token → autenticação → controle de acesso.

## Modelos de controle de acesso

**Contexto:** pergunta direta em aula — quais são os exemplos de modelos que implementam controle de acesso?

**Conceito:** existem diversos modelos possíveis para implementar o mecanismo de controle de acesso. Os citados nominalmente em aula: **ACL** (Access Control List), **grupos de papéis** (roles), **controle de acesso discricionário (DAC)**, **controle de acesso mandatório (MAC)**. O professor descreve informalmente essa variedade de siglas como "sopa de letras".

**Exemplos:** nenhum exemplo de implementação concreta desses modelos é dado aqui — é uma enumeração rápida antes de a aula fixar terminologia própria (ver próximo item).

## Decisão terminológica: "perfil de usuário"

**Contexto:** para não se prender a nenhuma sigla específica (ACL, RBAC, DAC...), o professor decide fixar um termo único para usar durante o resto da aula.

**Conceito:** daqui para frente, o controle de acesso da aula será discutido em termos de **perfil de usuário** (ou "perfil de acesso"), termo próximo de "grupos e papéis" — em vez de usar ACL, DAC ou qualquer sigla específica.

**Exemplos:** contexto de exemplo fixado para o resto da aula: uma aplicação acadêmica, com os perfis citados pelos alunos e pelo professor — **aluno**, **professor**, e mencionados também **coordenador**, **diretor**, **monitor**. Quando perguntado por um exemplo de perfil, um aluno respondeu "acesso a suas notas, presença" caracterizando o perfil **aluno**; para outro perfil, a resposta dada foi **professor**.

## Escalação de privilégios — origem e definição formal

**Contexto:** encadeamento lógico direto após fixar o conceito de perfil de usuário — o professor introduz o que ocorre quando esse controle é subvertido.

**Conceito:** a ideia de escalação de privilégios **precede a web** — vem dos sistemas operacionais. Em qualquer sistema (SO ou aplicação web), usuários devem estar associados, segundo o mecanismo de controle de acesso implementado, a um conjunto de ações permitidas (privilégios). Se esse controle for subvertido, ocorre escalação de privilégios: **formalmente, escalação de privilégio consiste na capacidade de realizar uma ação que não foi originalmente concedida a partir de um determinado perfil.** Exemplo abstrato dado: um usuário pouco privilegiado vira "administrador" — teoricamente não deveria acontecer, mas ocorre quando há uma falha que permite a escalação (o professor não nomeou esse usuário pouco privilegiado com nenhum rótulo específico).

**Exemplos:** nenhum exemplo de sistema real ainda; a definição é dada de forma abstrata antes de se dividir em horizontal/vertical.

## Escalação horizontal

**Contexto:** o professor divide escalação de privilégios em dois conceitos usados tipicamente em aplicações web — horizontal e vertical — e começa pela horizontal.

**Conceito:** escalação horizontal ocorre quando um usuário **A**, de um perfil **X**, realiza uma ação como se fosse um usuário **B**, também do perfil **X** (mesmo perfil — "mantém o horizonte"). O perfil não muda; a ação indevida é sobre outro usuário do mesmo nível.

**Exemplos:** no sistema acadêmico fictício da aula, a aluna **Débora** (perfil aluno) é capaz de ver a nota do aluno **Rafael** (também perfil aluno). Débora não mudou de perfil — ela teve uma escalação horizontal, não vertical: "o perfil é o mesmo, mas a ação não deveria ser acessada, não deveria ser permitida, não deveria ser dada por ela, e sim por [Rafael]".

## Escalação vertical

**Contexto:** por analogia direta com a horizontal, o professor deduz a definição de vertical e imediatamente desmonta uma suposição intuitiva sobre ela (que envolveria hierarquia).

**Conceito:** escalação vertical ocorre quando um usuário **A**, de um perfil **X**, realiza uma ação como um usuário de um perfil **diferente**. Ponto de destaque explícito do professor: **"a ideia da escalação vertical não denota hierarquia"** — não existe necessariamente uma noção de "para baixo" e "para cima" embutida no sistema; o sistema pode até modelar hierarquia (ex.: herança de classes: Pessoa → Diretor/Coordenador/Professor/Aluno), mas normalmente não o faz. Mesmo uma ação que pareceria "subir" (aluno agindo como professor) e uma que pareceria "descer" (professor agindo como aluno) são igualmente escalação vertical — ambas são falhas.

**Exemplos:** aluna **Sofia**, sendo aluna, é capaz de realizar uma ação como o usuário **Henrique**, que é professor — escalação vertical clássica. Mas o professor dá o exemplo inverso como igualmente uma escalação: se o professor **Henrique** for capaz de "responder a um exercício como se fosse a Sofia" (aluna), isso também é escalação de privilégio, apesar de aparentemente "descer" de nível — reforçando que a direção não importa, só importa a mudança indevida de perfil.

## O usuário "superadmin" como exceção deliberada

**Contexto:** o professor antecipa uma objeção — "mas e o admin que pode fazer tudo?" — e trata isso como um caso especial e explícito, não como uma falha.

**Conceito:** por padrão de projeto, um sistema pode ter um usuário **superadmin** que consegue "personificar" (impersonar) qualquer outro usuário, fazendo qualquer coisa como qualquer perfil — isso é uma **exceção deliberada e documentada**, não uma escalação de privilégio indevida. O professor pede cautela: "isso é dado, torço para ninguém pegar, torço para não ser abusado" — reconhecendo que, embora seja um recurso legítimo do sistema, é sensível e idealmente não deveria existir ("o ideal seria se você não tivesse esse tipo de usuário").

**Exemplos:** nenhum exemplo de sistema real citado aqui — é uma ressalva conceitual sobre o próprio modelo, não um caso de aula.

## Bug tecnicamente real, mas de baixa prioridade

**Contexto:** o professor faz uma ressalva importante sobre como priorizar a correção de escalações: nem toda escalação técnica merece a mesma urgência.

**Conceito:** quando a mudança de perfil ocorre (para baixo ou para cima), há escalação de privilégio — mas mesmo isso exige cautela na priorização: **se um usuário realiza uma ação com um perfil diferente do seu, porém essa ação está "englobada por tudo aquilo que o usuário original já poderia fazer", isso é tecnicamente um bug, mas de impacto irrelevante.** O professor é explícito: "corrija, é bom praticar" corrigir, mas na hora de priorizar os valores/esforços, isso "bota pra depois".

**Exemplos:** exemplo dado — "eu ver a nota de um aluno, eu ver a nota de um aluno [meu]: se o aluno já é meu aluno, isso não é um problema, ainda que você modele como se não fosse, e por um bug eu vejo [através de] uma interface que ele deveria ver [não deveria], não é essa [prioridade alta]" — ou seja, um professor acessando a nota de um aluno que já é seu, mas por um caminho/interface tecnicamente incorreto, é um bug real porém de baixíssima prioridade de correção.

### Padrão pedagógico observado neste trecho

O professor usa fortemente **pergunta socrática direta ao aluno antes de formalizar** ("quais são os exemplos de modelos de controle de acesso?", "me diga um exemplo de perfil de acesso", "me diga outro perfil") — deixando a turma responder ("aluno", "professor") antes de ele consolidar a terminologia. Também usa o recurso de **deduzir por analogia direta** um conceito a partir do anterior já formalizado (deriva a definição de escalação vertical a partir da horizontal, pedindo que a turma "já consiga concluir" antes de ele confirmar). Emprega **nomes recorrentes de alunos reais da turma como personagens fixos** dos exemplos (Débora, Rafael, Sofia, Henrique) em vez de nomes genéricos tipo "Usuário A/B".

---

## Como as falhas de controle de acesso se materializam na prática

**Contexto:** depois de fechar a discussão sobre escalação horizontal/vertical de privilégio, o professor levanta a pergunta seguinte: **como** essas escalações efetivamente ocorrem de forma concreta? Resposta dele: sempre através de alguma falha no mecanismo de controle de acesso — nunca "do nada". E o ponto central que ele enfatiza antes de entrar nos exemplos: essas falhas costumam estar **acopladas à lógica de negócio da própria aplicação**, não são um bug genérico de framework.

**Conceito:** existem várias formas concretas de um controle de acesso falhar. O professor percorre uma lista de anti-padrões reais, cada um com uma anedota real explicando por que parece funcionar mas não é confiável.

## Anti-padrão 1: validar controle de acesso só no lado cliente

**Contexto:** primeiro anti-padrão citado: confiar que a interface (front-end) esconder uma opção é suficiente para proteger o recurso por trás dela.

**Conceito:** validação client-side de controle de acesso nunca é suficiente, porque o cliente está sob controle total do adversário em um sistema distribuído — "o cliente sempre será tratado como malicioso". Não basta montar o front condicionalmente por perfil; é obrigatório checar no servidor toda vez que a requisição chegar, independentemente do que a interface exibia.

**Exemplos:** anedota pessoal do professor sobre seu primeiro projeto de segurança: um sistema para uma entidade responsável por manter **registros criminais**. A aplicação fazia uma espécie de "validação de controle de acesso" que dependia de reconstruir o front a partir de um **JAR** (arquivo Java — tecnicamente um `.zip` contendo `.class` compilados). O time de pentest pegou o JAR, fez engenharia reversa/descompilação dos `.class` (relação direta entre bytecode e código-fonte em Java), e obteve o código-fonte completo. Ele traça o paralelo explícito com hoje: aquele JAR "montado no cliente" era conceitualmente equivalente a uma **SPA (Single Page Application)** moderna — "manda a aplicação toda" pro cliente, que localmente decide o que mostrar por perfil (`se o usuário tiver o perfil tal, monta o front assim; se tiver outro perfil, monta o front assado`).

Dentro do JAR descompilado estava **todo** o controle de acesso: quais chamadas/endpoints existiam, sob quais condições, inclusive chamadas administrativas que deveriam rodar só na rede local. Como as chamadas (XML trafegado, no caso) estavam todas ali no código do cliente, o time simplesmente montou as requisições manualmente e conseguiu agir como um usuário administrativo, mesmo sem ser um.

Ele generaliza pro cenário atual: "você baixa aquele monte de coisa [a SPA] e diz lá, seu usuário público tal, monta o front assim — mas as chamadas estão todas lá, pra quem for capaz de ler o código já montado vai conseguir montar [as requisições]." A pergunta de um aluno — "então não posso mostrar no front quais seriam as requisições de admin?" — é respondida com clareza: tecnicamente você deveria evitar isso; o ideal seria montar a SPA só depois do login, mas ele reconhece a dor de cabeça prática disso ("eu sei a dor de cabeça que é você montar um SPA em função do perfil de acesso"). O ponto inegociável, porém, não é esconder a informação no front — é **nunca assumir que a validação do cliente é suficiente**; a validação no servidor é obrigatória sempre, mesmo que a do lado cliente também exista por UX.

## Anti-padrão 2: validação de controle de acesso baseada no header `Referer`

**Contexto:** um anti-padrão "peculiar" que ele diz encontrar de vez em quando: checar controle de acesso com base em **de onde** a requisição parece ter vindo, em vez de com base em quem está autenticado e qual seu perfil.

**Conceito:** o `Referer` é um cabeçalho HTTP (presente na requisição) que indica a partir de qual página/URL aquela requisição foi originada. Algumas aplicações checam esse cabeçalho para decidir se uma requisição pode ser autorizada — por exemplo: "se a requisição pra uma rota sensível chegou com `Referer` apontando pra uma página interna (`Home`, que só é alcançável depois de logar), então considera que o usuário já passou pelas checagens anteriores e libera."

O professor classifica isso como "a coisa mais acoplada do mundo" e ilustra com uma analogia:

> Imagina que você tá num condomínio e pra entrar no condomínio você tem que passar pela portaria. Aí chega na primeira casa e o cara pergunta "você veio de onde?" — "Eu vim da portaria." Aí ele libera, porque "você veio da portaria" implica que você passou por todas as checagens que o porteiro fez. [...] O adversário vai lá e faz de propósito uma requisição onde ele muda [o cabeçalho], mesmo que ele não tenha passado pela portaria. Aí teu controle de acesso estourou.

Ou seja: o `Referer` é um dado enviado pelo **cliente**, e como qualquer dado de cliente em sistema distribuído, pode ser forjado/omitido/alterado livremente por um adversário fazendo a requisição manualmente (fora do fluxo normal do navegador). Usar `Referer` para *autorizar* é confiar em algo que o cliente controla. O professor ressalva que o `Referer` tem usos legítimos — ex.: telemetria/analytics dentro da própria página, pra saber de onde o tráfego está vindo — só não pode ser a fonte de verdade para autorização.

### ⚠️ Spoiler de prova

Logo depois de fechar o Referer, o professor faz a transição pro próximo anti-padrão (cookie/sessão) e é nesse ponto exato que ele anuncia o spoiler — a formulação literal dele generaliza o mesmo princípio para **cookie/token**, não fica restrita ao Referer:

> "Eu vou com uma questão sobre isso na prova, que você vai errar. Essa é uma que eu boto, mas eu vou botar esse ano e o pessoal vai errar. [...] A gente precisa entender qual é o papel do cookie no processo de autenticação e autorização. E o papel do cookie no processo de autenticação e autorização é identificar o usuário e apenas identificar o usuário. Ele não é utilizado para definir o controle de acesso, ele é um meio necessário para o controle de acesso."

A pegadinha, formalmente, é a mesma em espírito da que acabou de ser ilustrada com o Referer: qualquer dado que só serve para **identificar** a origem/o portador (Referer, cookie, token) é confundido, pela turma, com algo que pode **autorizar** uma ação — e não pode. Ver a formulação completa e o exemplo de código no Anti-padrão 3 (cookie), abaixo, onde o professor formaliza isso explicitamente. Ele mesmo antecipa que a turma "migrou pra JWT" mas "continua tendo o mesmo problema, por outra razão" — ver Anti-padrão 4.

**Exemplos:** demonstração verbal do ataque: fazer manualmente uma requisição GET `/algumacoisa HTTP/1.1` definindo o cabeçalho `Referer: https://alvo.com/Home` mesmo sem ter passado pelo fluxo de login — "é meio bizarro, é a coisa mais acoplada do mundo, mas não vai aparecer um maluquinho pra fazer isso? Vai."

## Anti-padrão 3: cookies carregando o controle de acesso diretamente (ex.: `admin=true`)

**Contexto:** antes de chegar no JWT (o padrão "moderno"), o professor explica a versão clássica desse erro usando cookies de sessão tradicionais em PHP — e é exatamente aqui, na transição do Referer pra esse tópico, que ele solta o spoiler de prova citado acima.

**Conceito:** o papel correto de um identificador de sessão (ex.: `PHPSESSID`) é **apenas identificar** o usuário/sessão — ele **não determina** o controle de acesso por si só (essa é a formulação exata do spoiler de prova: "o papel do cookie é identificar o usuário e apenas identificar o usuário"). A determinação do controle de acesso deve acontecer no **backend**, no momento em que o valor da sessão é criado e associado a uma estrutura de dados server-side (ex.: um mapa chave→valor guardando login, perfil, etc., todos vinculados ao identificador opaco de sessão). O cookie/token em si é só a chave pública dessa associação — nunca deve, ele mesmo, carregar o dado de autorização de forma legível/editável pelo cliente.

**Exemplo do funcionamento correto (baseline), dado pelo professor antes de mostrar o anti-padrão:** no login, o servidor valida usuário/senha, cria uma sessão associada a um `PHPSESSID`, e no backend associa a esse ID valores como login (`Antônio`), perfil (`estudante`) — ele comenta que salvar a senha na sessão ("123") não tem razão de ser, mas é comum ver isso feito mesmo assim. É esse modelo (dado de autorização só existindo no backend, nunca no corpo do cookie) que o anti-padrão abaixo viola.

> "Você entende que o cookie ele não determina o controle de acesso, ele é um meio para que você determine o controle de acesso — e a determinação do controle de acesso está no momento que você cria esses valores e associa a esse corpo, mas não é o corpo que vai definir isso. É sutil a diferença, mas tá claro?"

O anti-padrão: em vez de só emitir um `PHPSESSID` opaco e guardar o perfil associado no servidor, a aplicação seta um **segundo cookie** carregando diretamente o dado de autorização — por exemplo `admin=true` (ou `admin=false`) — e depois, no código, checa esse cookie para decidir se libera funcionalidades administrativas.

**Exemplos:** cenário de ataque descrito passo a passo: um usuário comum, sabendo desse mecanismo, sabe que seu cookie chega com `admin=false`. Ele intercepta/edita manualmente a requisição HTTP (ex.: para "ver notas") e simplesmente reescreve o cookie na requisição: `admin=true`. Como o servidor está confiando diretamente no valor do cookie (que é dado de cliente, portanto manipulável), a aplicação libera o acesso indevido.

> "O cara pode mandar o cookie se fazendo como... o problema é que o cara diz o seguinte: 'eu tenho um cookie que não está associado no backend ao perfil de acesso. Esse perfil está sendo controlado pelo cliente, cliente pode mudar.'"

## Anti-padrão 4: JWT sem validar a assinatura

**Contexto:** ele traz a versão "moderna" do mesmo erro conceitual do anti-padrão 3, agora usando JWT — mostrando que a tecnologia mudou, mas se usada errado, reproduz exatamente o mesmo problema "por outra razão".

**Conceito:** um JWT (JSON Web Token) tipicamente carrega dados como `login`, `perfil`, etc., diretamente no corpo do token — e isso, à primeira vista, parece o mesmo erro do cookie `admin=true`. A diferença é que o JWT é **assinado** pelo servidor (com uma chave privada que só o servidor possui) antes de ser entregue ao cliente. A cada requisição subsequente, o cliente reenvia o JWT junto com sua assinatura; o servidor deve **recalcular/validar essa assinatura**. Se o cliente alterar qualquer campo do payload (ex.: o perfil), a assinatura antiga deixa de corresponder ao novo conteúdo — e como o cliente não tem a chave privada, ele não consegue gerar uma assinatura válida para o payload alterado. Isso é o que teoricamente protege o esquema: "o cliente não consegue alterar sem ser detectado."

O erro real e recorrente: **o servidor recebe o JWT alterado, mas não checa a assinatura** — só lê o payload e confia nele. Nesse caso, um atacante pode simplesmente gerar um JWT novo, assinado com **qualquer chave própria** (já que ninguém vai comparar contra a chave certa), e o servidor aceita os dados como verdadeiros.

> "Eu posso simplesmente não checar a assinatura, criar uma chave qualquer e assinar com essa chave qualquer. [...] É igual você ir no browser, o browser tá vermelho dizendo que aquilo causa não é normal, e eu digo 'beleza'."

**Exemplos:** a analogia dele com o aviso de certificado inválido no navegador (o usuário/servidor "ignora o alerta vermelho" e aceita mesmo assim) ilustra o ponto: ter o mecanismo de assinatura disponível não protege nada se a etapa de verificação simplesmente não é executada no backend.

## Justificativa histórica (não uma desculpa válida hoje)

**Contexto:** um aluno pergunta, essencialmente, por que alguém faria algo tão claramente errado (colocar o perfil de acesso direto no cookie/token do cliente). O professor dá o contexto histórico honesto, sem validar a prática.

**Conceito:** no passado, manter estado de sessão em memória no servidor tinha custo de infraestrutura considerável. Para reduzir esse custo, muitos desenvolvedores tentavam tirar o máximo possível do lado servidor e empurrar para o cliente — incluindo, erroneamente, dados de autorização — como forma de "distribuir o custo computacional".

> "Num passado muito distante o custo de você manter a sessão [em memória] era alto. Então, ao invés de manter isso em memória, você tentava tirar o máximo que tivesse em memória e jogar pro cliente."

Ele classifica isso como uma prática ruim motivada por um trade-off de outra época, e a compara ironicamente a outro hábito preguiçoso persistente:

> "É a mesma estupidez que faz a gente usar HTTP e não HTTPS."

**Exemplos:** sem exemplo numérico adicional aqui — o argumento é puramente histórico/motivacional, conectando a prática antiga (cookies carregando autorização) à sua sobrevivência acidental em ambientes modernos com JWT (mesma pressão de performance, tecnologia diferente).

## O mesmo erro via parâmetro de requisição (não só cookie/token)

**Contexto:** generalização importante: o problema de "confiar em dado de cliente pra autorizar" não está restrito a cookies — pode aparecer em qualquer lugar onde o cliente controla um valor que a aplicação usa pra decidir permissão.

**Conceito:** o mesmo anti-padrão pode se manifestar através de um **parâmetro dentro da própria requisição** (querystring ou corpo), não apenas via cookie. Se a aplicação lê esse parâmetro e o usa diretamente para computar o controle de acesso, o resultado é idêntico: o cliente edita o parâmetro e escala privilégio.

**Exemplos:** exemplo dado: uma requisição onde o parâmetro `perfil=estudante` é enviado pelo cliente; se a aplicação confia nesse parâmetro (em vez de derivar o perfil real do lado servidor a partir da sessão autenticada), basta o atacante reescrever a requisição alterando esse valor pra obter acesso indevido — mesma lógica de ataque do cookie `admin=true`, aplicada a outro canal de transporte do dado.

## Tangente: devs não entendem os mecanismos de autenticação/autorização que usam

**Contexto:** reflexão do professor sobre por que esses erros continuam acontecendo mesmo com tecnologias "mais seguras" disponíveis (JWT, OAuth, OpenID Connect) — ele observa isso recorrentemente nos próprios alunos da disciplina.

**Conceito:** boa parte dos desenvolvedores (e alunos, segundo ele, "a grande maioria" no início da disciplina) usa mecanismos de sessão/autenticação sem entender de fato como funcionam por baixo — inclusive tratando-os como "mágica": "magicamente sabe que aquele usuário é aquele usuário [porque] me disseram que se eu fizesse isso aqui nesse pedaço, o cara tá autenticado." Quando a stack muda (ex.: de sessão tradicional pra "auth com JWT e OpenID Connect" por decisão de um tech lead), o desenvolvedor troca de ferramenta sem entender o que está ganhando ou perdendo com a troca.

Ele dá o critério prático de quando cada abordagem faz sentido:
- **Sessão tradicional baseada em cookie**: adequada pra aplicações de porte comum (ele cita a faixa de ~5.000–10.000 usuários) — migrar pra algo baseado em token *sem necessidade* nesse caso não traz ganho significativo, só introduz risco/complexidade nova.
- **JWT / OAuth / arquiteturas token-based**: fazem sentido quando a aplicação precisa escalar horizontalmente pelo mundo com **milhões de acessos simultâneos em paralelo** — nesse caso, sessão tradicional centralizada de fato não escala, e a arquitetura baseada em token resolve um problema real de distribuição.

Ele também traça um paralelo histórico: tecnologias antigas (Java EE, ASP clássico/ASP.NET) já tinham equivalentes conceituais a esses mecanismos modernos, reforçando que o problema de fundo (autenticação/autorização distribuída) não é novo — só a "moda" da stack muda.

**Exemplos:** frase-chave, citada quase como crítica pedagógica direta: "Você quer ver se um desenvolvedor sabe o que tá fazendo? Você pega as [tags/stack de] soluções que ele tá usando versus o problema que ele tá resolvendo." Exemplo contrastado: uma aplicação com 5.000–10.000 usuários migrando pra token-based sem necessidade real ("você não vai ter ganho significativo, você só vai introduzir problema") versus uma aplicação de milhões de acessos simultâneos que **precisa** de token-based pra escalar ("se ele não sabe o que tá fazendo, ele não vai conseguir escalar essa aplicação").

### Padrão pedagógico observado neste trecho

- **Anedota de carreira real antes da formalização**: ele sempre ancora o anti-padrão numa história concreta e verificável (o projeto dos registros criminais) antes de generalizar o conceito — reforça que isso não é teórico, ele viu na prática.
- **Analogia cotidiana explícita e nomeada**: a analogia do condomínio/portaria para o `Referer` é construída passo a passo, com diálogo direto ("você veio de onde?"), e ele mesmo valida a analogia ("sacou?") antes de seguir.
- **Aviso direto de prova como ferramenta pedagógica**: ele não escondeu que vai cobrar isso — usar o "spoiler" como forma de forçar atenção redobrada num ponto sutil que historicamente a turma erra.
- **Ironia/humor recorrente para grudar o conceito**: comparações como "a mesma estupidez que faz a gente usar HTTP e não HTTPS" e a analogia do aviso vermelho do navegador funcionam como gancho de memorização, não só decoração.
- **Critério prático em vez de dogma**: ao invés de dizer "sempre use JWT" ou "sempre use sessão", ele dá um critério de decisão explícito (escala de usuários) — coerente com o padrão dele de contrastar cenários pra fazer o aluno sentir o efeito da variável, não só memorizar a regra.

---

## IDOR (Insecure Direct Object Reference) — definição e demonstração prática (Room Bank)

**Contexto:** fecha a lista de falhas de controle de acesso mencionadas antes ("o pior é o mais pontuado, SQL é o que você vai encontrar mais em contato") com o próximo tópico: uma falha em que a aplicação simplesmente entrega uma referência direta a um objeto (ex.: ID de usuário) sem checar se quem pediu tem autorização pra acessar aquele objeto específico. Em vez de continuar só na teoria, o professor abre o Firefox com o Burp Suite configurado como proxy e demonstra ao vivo numa aplicação de exemplo chamada "Room Bank" (Lab 07).

**Conceito:** **IDOR** é quando a aplicação usa uma referência (tipicamente um identificador — número, chave) fornecida pelo próprio cliente para localizar e entregar um recurso, sem validar que aquele identificador pertence ao usuário autenticado na sessão atual. A falha não está em ter um identificador na requisição — está em usar esse identificador vindo do parâmetro do cliente, ao invés do identificador real associado à sessão autenticada, para decidir qual dado retornar.

**Exemplos — fluxo de autenticação observado via interceptação (Burp):**
- A aplicação de exemplo ("Room Bank") tem duas interfaces; o professor faz questão de mostrar o repositório/lado estático dos arquivos antes de começar, para a turma ter noção do que está de fato acontecendo por baixo antes de ver a demo pelo proxy.
- Requisição para `/home` sem cookie algum → servidor responde com `Set-Cookie` + redirecionamento (302) para a tela de login. Analogia repetida da "portaria": sem passar pelo porteiro (login), não se chega ao apartamento (Home).
- Login com usuário **Antônio**: ao autenticar, a sessão é trocada (nova sessão emitida pós-login — prevenção de session fixation), resposta 302 redireciona para Home.
- Requisição para Home autenticado retorna a página com opções, entre elas "ver saldo".

**O endpoint vulnerável — saldo:**
- A requisição de saldo retorna, no exemplo, `seu saldo é 37.021`.
- Pergunta socrática do professor: "a que objeto essa requisição se refere?" Resposta guiada: ao usuário, e esse usuário é identificado por um valor específico presente na própria requisição.
- O identificador está na **URL** (query string), não no corpo — porque o método usado é **GET**. Observação lateral: se GET e POST tivessem o mesmo comportamento no mesmo endpoint, isso já seria considerado um bug (indica falta de separação/consistência esperada entre os dois métodos).
- Valor original do parâmetro: **3** (Antônio) → saldo **37.021**.

**Ataque manual:**
- Professor troca o parâmetro do usuário para **1** manualmente na requisição interceptada → recebe um saldo diferente, que claramente não é o de Antônio → confirma o IDOR.

**Automatização com Burp Intruder:**
- Envia a requisição para o **Intruder**.
- Marca o parâmetro do identificador de usuário como posição de ataque (payload position).
- Escolhe o tipo de ataque **Sniper** (uma única posição variando).
- Payload do tipo **Numbers**, variando de 1 até ~50, incremento de 1 em 1.
- Dispara o ataque.
- Para não precisar abrir resposta por resposta manualmente, usa a funcionalidade **Grep - Extract** para extrair automaticamente o valor do saldo de cada resposta e listar tudo numa coluna.
- Resultado: vários saldos de outros usuários vazam nas respostas (ex.: payload 4 e 6 retornam saldos, incluindo um bem alto — piada do professor: "eu não venho nem pra cá porque eu tava direto pra Ibiza").

**Revisão do código vulnerável (`saldo.php`, associado à rota de saldo — Lab 07):**
```
session_start();
// checa se existe valor de login na sessão -> indica se está autenticado
if (/* sessão tem login */) {
    $id = $_GET['id'];           // BUG: pega o ID direto do parâmetro do cliente
    // monta consulta SQL: SELECT ... WHERE id = $id LIMIT 1
    // executa a query, extrai o registro, extrai o saldo, imprime
}
```
- Sem sessão válida, a aplicação corretamente bloqueia e pede autenticação (testado ao vivo removendo o cookie).
- Com sessão válida, entra no bloco `if` — e é aí que o bug ocorre: usa o `id` do parâmetro da requisição (controlado pelo cliente) para montar a consulta ao banco, em vez de usar o ID do usuário autenticado.

**A correção (usando a sessão em vez do parâmetro):**
- No momento do login, o sistema já busca o usuário no banco e salva na sessão o conjunto de dados reais do usuário: o **ID** (`id=3`), o **login** (`Antônio`), a **senha** (`123456` — o professor observa que salvar a senha na sessão é desnecessário/redundante para essa finalidade) e a flag de autorização **`admin=false`**. É justamente esse detalhe — a flag de admin vivendo dentro da sessão do lado do servidor, nunca num cookie separado editável pelo cliente — que conecta de volta ao Anti-padrão 3 visto antes na aula (cookie `admin=true`): aqui está o jeito correto de fazer o que lá estava errado.
- A correção consiste em: em vez de ler `$_GET['id']`, ler o ID a partir de `$_SESSION` (o campo já preenchido por `session_start()` no momento do login).
- Demonstração ao vivo pós-correção: variando o parâmetro na URL para 3, 1, `-1`, ou removendo o parâmetro por completo — o saldo retornado é **sempre o de Antônio (37.021)**, porque a aplicação passou a ignorar o parâmetro e usar exclusivamente o valor da sessão.
- Reforço do professor: entender a fundo como `session_start()` preenche as variáveis de sessão é o que evita esse tipo de erro — não é acidente, é confundir "dado que veio do cliente" com "dado que devia vir do servidor".

### Padrão pedagógico observado neste trecho

Aula 100% "aprender fazendo": em vez de só definir IDOR, o professor demonstra o ataque completo com ferramenta real (Burp Suite — interceptação manual, depois automação com Intruder + Grep Extract), e imediatamente depois abre o código-fonte da aplicação vulnerável para conectar o comportamento observado no proxy à linha exata de código responsável. Usa perguntas socráticas intercaladas ("a que objeto isso se refere?", "onde exatamente no código isso ocorre?") para guiar o raciocínio antes de revelar a resposta, e fecha corrigindo o código ao vivo e revalidando o comportamento corrigido testando os mesmos valores manipulados antes (3, 1, -1, ausência de parâmetro) para provar que a correção realmente neutraliza o ataque demonstrado.

---

## Interfaces administrativas expostas publicamente

**Contexto:** encadeamento direto da lista de falhas recorrentes de controle de acesso — o professor conecta esse ponto de volta à Aula 1 (motivação/panorama), onde já havia falado em reduzir superfície de ataque, usando o exemplo de e-commerce.

**Conceito:** não deixar a interface administrativa acessível publicamente pela internet. O erro comum é achar que "não conhecer o caminho" (security through obscurity) é suficiente para dispensar controle de acesso de verdade — mesmo uma URL "difícil de adivinhar" pode ser descoberta (fuzzing de diretórios), e mesmo com login exigido, esse próprio mecanismo de login pode falhar.

**Exemplos:** o professor cita genericamente "lá na aula" (Aula 1) o exemplo do e-commerce que expunha um caminho administrativo "escroto" (obscuro) sem login algum. Frase-chave: "diminua a superfície de ataque, não coloque as interfaces [administrativas expostas]". Ele também menciona a técnica de forced browsing/adivinhação de caminho como forma de descobrir esses painéis mesmo sem link nenhum — tentar diretamente URLs como `/administrador`, `/Administrator` etc. até encontrar algo.

## Acesso direto não autenticado (missing function-level access control)

**Contexto:** introdução do próximo tópico da aula, "acesso direto não autenticado".

**Conceito:** ocorre quando um recurso não tem seu acesso validado corretamente. Dois cenários distintos:

1. **Arquivos dinâmicos** que checam controle de acesso só na página de entrada (ex.: `home.php`), mas não replicam a checagem nas páginas/rotas seguintes (ex.: cadastro de usuário) — o desenvolvedor assume erroneamente que só se chega lá "depois" de passar pela Home logada.
2. **Arquivos estáticos** (PDF, ZIP, XLSX etc.) — problema mais grave estruturalmente: um arquivo estático não executa código, então não tem como "decidir" por si mesmo se deve ou não ser entregue a quem pediu. A checagem tem que morar em algum outro lugar, antes da entrega.

**Exemplos:**
- Analogia da portaria/prédio: "é como se eu chegasse na portaria do prédio e dissesse 'quero ir pro apartamento 401'... só que essa portaria só tem [checagem] à frente — se você simplesmente for pro lado, contornar a parede, subir no elevador pro 401, você chegaria." Controle de acesso feito só na Home, não replicado página a página.
- A imagem da "cancela": "há uma imagem que descreve isso... uma cancela onde absolutamente ninguém passa por ela — porque é só contornar a cancela."
- Exemplo de arquivo estático: relatórios cadastrados num formato padrão (ex.: `relatorio-janeiro-26.pdf`), armazenados em `/relatorios/`. Uma página `relatorios.php` lista os relatórios disponíveis e faz a checagem de sessão/perfil corretamente antes de exibir os links — mas se o usuário pular direto para `/relatorios/relatorio-janeiro-26.pdf`, o arquivo é servido sem checagem nenhuma, porque o servidor de arquivos estáticos não sabe nada sobre sessão ou perfil.

## Solução tradicional: mover o arquivo estático pra fora do público e servir via endpoint dinâmico

**Contexto:** resposta direta ao problema anterior — "como é que a gente resolve isso?"

**Conceito:** mover os arquivos estáticos protegidos para FORA do diretório servido publicamente (ex.: de `/var/www/html/relatorios/` para um diretório fora da raiz pública), e criar um endpoint dinâmico dedicado (ex.: `baixar-relatorio.php?id=75`) que: (1) recebe o identificador do recurso, (2) checa se o usuário logado (via sessão) tem permissão para aquele relatório específico, (3) só então lê o arquivo do disco (filesystem) e o entrega no corpo da resposta.

**Exemplos:** fluxo descrito: `baixar-relatorio.php` recebe `id=75`; o código checa se o usuário associado à sessão pode baixar o relatório 75; se puder, lê do filesystem e retorna o conteúdo na resposta. O professor observa que isso tecnicamente não é diferente de outros bugs já vistos (path traversal, se o nome do arquivo não for sanitizado — "fica pra outra vida"), mas assumindo checagem correta, "tá suave".

**Trade-off explícito:** custo computacional/desempenho — "isso vai pra casa do caralho" em aplicações modernas de alta escala, porque cada download vira uma requisição dinâmica lendo disco e devolvendo em memória, em vez de servir estático direto — inviável para "milhares, dezenas de milhares ou centenas de milhares" de downloads simultâneos de dados estáticos.

## CDN e o problema de proteger arquivos estáticos

**Contexto:** ao escalar, a solução do endpoint dinâmico não aguenta o volume — motiva a explicação de CDN e por que ela não resolve (e piora) o problema de controle de acesso em estáticos.

**Conceito:** CDN (Content Delivery Network) é a infraestrutura de empresas especializadas que resolve o problema de latência geográfica: servidor no Brasil, cliente no Japão — sem CDN, cada ida-e-volta cruza o mundo, somando delay. A CDN espalha servidores pelo mundo todo e faz cache do conteúdo estático (imagens, HTML, JS, fontes) para que o roteamento seja muito mais curto. **Ponto crítico:** a CDN SÓ entrega arquivos estáticos — ela não executa a aplicação (não roda `baixar-relatorio.php`), então não há como aplicar checagem de controle de acesso dentro da CDN.

**Erro grave:** colocar um recurso estático que EXIGE controle de acesso (ex.: um relatório privado) direto na CDN — quem descobre/conhece o caminho consegue baixar sem qualquer checagem, porque a CDN "só entrega o estático" sem saber nada sobre sessão/perfil.

**Exemplos:** aside sobre o incômodo de cache da CDN: "eu preciso alterar o arquivo estático... a CDN não faz [a atualização automaticamente]... você fez o deploy todo feliz, só que a [Cloudflare, citada nominalmente] atualizou o cache 2h depois, e você fica maluco sem saber se foi o cache ou se você esqueceu de apertar um botão."

## Amazon S3 / buckets como anti-padrão de "URL impossível de adivinhar"

**Contexto:** continuação do problema de arquivos grandes — se o próprio servidor da aplicação tiver que servir um arquivo "brutalmente grande", a banda do servidor "vai pro saco" (exemplo: 10 pessoas baixando um arquivo de 500GB simultaneamente causa timeout).

**Conceito:** anti-padrão comum: usar um bucket do Amazon S3 (ou equivalente) com um nome de arquivo/link gerado de forma pouco previsível como ÚNICA proteção, sem autenticação real na própria S3 — "eu boto num bucket lá... digo que qualquer pessoa consegue acessar desde que saiba o nome do arquivo." O nome do arquivo (link) é gerado dinamicamente pela aplicação (que sabe quem é o usuário) e entregue só a ele — mas a partir daí, a S3 não sabe quem está baixando, porque a requisição de download parte direto do browser do cliente pra S3, sem passar pelo backend da aplicação. Risco: alguém que obtiver esse link durante a janela em que ele é válido pode baixar também, sem que a aplicação consiga associar esse download a nenhum usuário.

**Exemplos:**
- Fluxo descrito: cliente pede o arquivo → aplicação gera/associa um link temporário na AWS → aplicação manda o link pro cliente → cliente acessa a S3 diretamente pelo browser e baixa. "Ele não consegue associar o usuário que está baixando, porque a S3 baixa a partir do cliente dele, do browser — não a partir do meu [servidor]."
- Aside sobre PDFs com senha: a checagem da senha do PDF ocorre no LEITOR de PDF do lado do cliente (seja um app nativo, seja o leitor embutido do próprio browser), nunca no servidor — "a senha está no meu cliente, não está no servidor" — então o servidor não sabe quem de fato conseguiu abrir o arquivo (alguém pode simplesmente quebrar a senha localmente).
- Aside sobre edge computing: ele menciona rapidamente que dá pra "ter edge computing, jogar mais pra conta" como outra camada de arquitetura possível pra esse tipo de problema, mas não desenvolve o ponto.
- Contraste de escala: ele nomeia explicitamente **YouTube, Netflix e Spotify** como o tipo de negócio que de fato "precisa trabalhar com mídia pra caceta" e vai justificar esse tipo de arquitetura pesada (CDN/S3 com verificação); pra "nós, mortais", subindo uma aplicação comum, o problema real não é volume de acesso, é ter arquivos "brutalmente grandes" — cenário distinto do de alta concorrência.

## ⚠️ Demo prática 1 — Acesso direto não autenticado (interface administrativa)

**Contexto:** demonstração ao vivo em Burp Suite contra o laboratório do professor (indicado como Lab 08, mencionado "eu acho que o Lab 08 tá vulnerável ao acesso direto não autenticado... acho... eu acho que tá no [Lab] de mim [admin]"). Ele limpa os cookies antes de começar, para garantir estado não autenticado.

**Conceito:** testar se um recurso que deveria exigir autenticação responde normalmente mesmo sem cookie/token de sessão algum.

**Exemplos (passo a passo):**
1. Acessa `/home` sem nenhum cookie → resposta é um `Set-Cookie` + redirecionamento (302) apontando para a página de login — "não pode acessar a Home porque você não está logado" (analogia da portaria reaparece).
2. Requisição do formulário de login: tentativa inicial de logar com **login "admin", senha "secreta123"** em `/home` (fora do caminho correto) retorna erro de login/senha — o professor percebe que precisa estar no caminho `/admin` (ou equivalente `/admin/home.php`), não em `/home` genérico — reforça que seu próprio mecanismo de controle de acesso "está funcionando coerentemente": só autentica como admin se estiver no caminho correto.
3. Login correto em `/admin`: resposta 302 com `Set-Cookie` de um novo `PHPSESSID` e redirecionamento para a Home administrativa.
4. Requisição da Home admin (enviada ao Burp Repeater): mostra links para "gerenciar usuários" e "listar usuários". Ele chama essa Home de "a portaria" — o "apartamento de destino" é o endpoint de gerenciar/listar usuários. Confirma que sem o token/cookie, a requisição pra Home é redirecionada de volta pro login (302).
5. Requisição de "listar usuários" (também no Repeater): lista usuários cadastrados — nomes citados: **Maria, Antônio, Janete, Paulinho** (Paulinho identificado como o mesmo usuário mencionado em aula anterior no contexto de força bruta/blog de senha fraca).
6. **Teste decisivo**: remove o cookie/token da requisição de "listar usuários" e reenvia — a resposta AINDA retorna a lista de usuários normalmente, confirmando acesso direto não autenticado (vulnerabilidade presente).
7. **Confirmação adicional**: copia a URL do endpoint "gerenciar usuários" e abre numa **nova janela privada** do navegador (sem os cookies da sessão principal, embora janelas privadas ainda possam ter cookies próprios de sessão — ele nota isso lateralmente) — consegue acessar mesmo assim, sem nenhum cookie de autenticação. Nessa tela ele expõe dados de exemplo: um e-mail fictício do tipo `"...@cesar.school"` e senha fraca **"123456"** — brinca que vai "aposentar" esse usuário de exemplo depois, e confirma o cenário acessando diretamente a Home sem estar logado como admin (repete o teste saindo/"deslogando" e reconfirmando o acesso indevido).

## ⚠️ Demo prática 2 — Falha de checagem em função específica (autenticado, mas sem privilégio) + bug de negação lógica / LFI

**Contexto:** demo seguinte (indicada como Lab 10), agora testando não acesso totalmente anônimo, mas um usuário AUTENTICADO com perfil regular tentando acessar função administrativa. Antes de entrar nessa demo, o professor adia deliberadamente um bug relacionado que ele reconhece existir mas decide não abrir agora por tempo: "ela ia cair naquele bug ali que eu não quero falar sobre ele... [fica pro] próximo semestre da próxima vida."

**Conceito:** diferença entre checagem de autenticação (logado ou não) e checagem de AUTORIZAÇÃO/função específica (logado, mas sem o perfil certo) — dois pontos de falha possíveis e independentes.

**Exemplos:**
1. Login com usuário regular **"Antônio", senha "123456"** no Lab 10.
2. Tentativa de acessar a Home do admin autenticado como Antônio → BLOQUEADO corretamente. Código revisado: inicia sessão, verifica se o usuário é admin; se não for, redireciona pro login. Essa checagem funciona.
3. Tentativa de acessar diretamente o endpoint "gerenciar usuários" como Antônio (logado, mas não admin) → **NÃO bloqueia** — falha de checagem de função específica.
4. Revisão do código de `gerenciar-usuarios.php` (ou nome equivalente): ele faz um `include` de um arquivo chamado algo como `validate-session-admin` (ou similar) — o professor enfatiza explicitamente que **"local file include não é um bug, é uma feature"**, com uma analogia: "é como se você dissesse: eu vi uma bicicleta toda quebrada porque ela tem pedal — ela é quebrada porque o pedal quebrou, porque a coroa tá ruim, a corrente tá quebrada. Ter um pedal não é um problema." O `include`/inclusão de arquivo local (LFI) só é uma vulnerabilidade quando o CAMINHO do arquivo incluído é montado a partir de dado controlado pelo usuário (ex.: concatenando um parâmetro GET no caminho, permitindo path traversal tipo `../../etc/passwd`). Nesse caso específico, o `include` usa um caminho FIXO (não controlado pelo usuário), então não é LFI — é outro tipo de bug, de lógica.
5. **O bug de lógica real**: o código de checagem usa `isset($_SESSION['admin'])` negado (`!isset(...)`) para decidir se bloqueia o acesso — mas `isset()` só verifica se a variável **existe/foi definida**, não qual é o seu **valor booleano** real. A causa raiz: a aplicação centraliza a autenticação buscando no banco um campo `admin` armazenado explicitamente como `true` ou `false` para cada usuário, e copia esse valor pra `$_SESSION['admin']` no momento do login — **inclusive para usuários comuns**, que recebem `$_SESSION['admin'] = false` explicitamente (em vez de simplesmente não setar nada ali). Como o valor FOI setado (ainda que `false`), `isset($_SESSION['admin'])` retorna `true`; negado, vira `false` — e o bloco que deveria bloquear o acesso nunca executa. O próprio professor é explícito sobre a causa: **"se ele não botasse nada no admin, tá suave"** — ou seja, se o campo tivesse ficado indefinido (nunca setado) para usuários comuns, o `!isset(...)` teria funcionado corretamente. Contraste: a Home do admin (que funciona certinho) checa o **valor** real (`"se a sessão não for verdadeira, se o Admin não for verdadeiro, pare"`), não apenas a presença da variável — essa é a diferença entre o código correto e o buggy.
6. **Origem do bug**: o professor relata que esse trecho de código específico apareceu, copiado e colado, em um fórum antigo (ele se autocorrige: não era Stack Overflow, era um fórum antigo chamado algo como "Forum Masters") e foi replicado por anos em vários projetos até alguém perceber o erro e corrigir.
7. **Aside sobre vício de linguagem** ("SQL não é vulnerabilidade, é uma linguagem de consulta"): o professor corrige quem diz "vulnerabilidade de SQL" ou "bug de SQL" — a vulnerabilidade real é a aplicação concatenar dado vindo do usuário na montagem da consulta (SQL Injection), não a linguagem SQL em si; o mesmo raciocínio se aplica ao LFI — a "feature" de incluir arquivos não é o problema, o problema é permitir que o caminho incluído seja controlado externamente. Ele também menciona RFI (Remote File Inclusion) como a variante remota — exigiria que o `include` aceitasse uma URL externa — e afirma nunca ter visto isso habilitado por padrão em nenhum framework.

## Aside final — validação baseada em User-Agent / robots.txt

**Contexto:** comentário lateral de fechamento, ainda dentro do tema de validações que confiam indevidamente em dados do cliente (paralelo ao Referer visto antes).

**Conceito:** alguns sites liberam certos conteúdos/comportamentos especificamente para o "robô do Google" (identificado via header `User-Agent`) que usuários normais não conseguem acessar da mesma forma — validação baseada em algo que o cliente controla (o próprio User-Agent pode ser forjado). Sugestão prática: checar o arquivo `robots.txt` de um site pra ver o que está sendo liberado/restringido para indexação.

**Exemplos:** anedota pessoal do professor: conseguir ler artigos científicos pagos explorando esse tipo de comportamento — colando trechos do artigo no Google, que por vezes tinha indexado o artigo inteiro (não só o trecho pago), permitindo recuperar o conteúdo completo via busca.

## Fechamento da aula

O professor menciona que vai subir mais alguns laboratórios ("temos mais alguns pra vocês, vou subir hoje") e referencia um "breve sumário" e "referências" pra próxima aula, encerrando essa aula de Controle de Acesso. Material de referência oficial desta aula: `/Users/agvms/Downloads/0x05-access-control-full.pdf`.

### Padrão pedagógico observado neste trecho

- **Demo-primeiro, explicação-depois**: em ambos os laboratórios (acesso direto não autenticado e falha de função específica), ele pergunta à turma "vocês preferem ver se rola primeiro, ou ver o código antes?" e por padrão demonstra o ataque funcionando ao vivo antes de abrir o código-fonte para explicar a causa raiz.
- **Analogias físicas recorrentes**: a "portaria"/prédio (reaparece aqui aplicada a `home.php` vs. páginas subsequentes) e a "cancela que todo mundo contorna" — mesmo padrão didático de ancorar conceito abstrato em cenário do cotidiano antes de formalizar.
- **Correção de si mesmo em tempo real**: corrige a atribuição errada de "Stack Overflow" para "Forum Masters" no meio da explicação — preserva a transparência do processo de fala ao vivo.
- **Desmistificação de vocabulário impreciso**: dedica um aside inteiro a corrigir o hábito de chamar funcionalidades legítimas (`include`, SQL) de "vulnerabilidade" — reforça uma distinção conceitual que ele já trouxe em aulas anteriores (feature vs. uso indevido da feature).
- **Trade-off explícito de custo vs. segurança**: ao descrever a solução do endpoint dinâmico para arquivos estáticos, nomeia deliberadamente o custo de performance como preço a pagar — não apresenta a solução como "de graça".
- **Ressalva sobre escala real**: como no bloco anterior (JWT/sessão), volta a enfatizar que a escolha arquitetural (servir estático direto vs. CDN vs. S3 com verificação) depende do tamanho real da aplicação — não recomenda complexidade desnecessária para aplicações pequenas.

---

## Nota de verificação para quem for consolidar isso na nota markdown `06 Controle de acesso.md`

**Revisado com auditoria cruzada (4 agentes comparando cada seção contra a transcrição bruta original) em 2026-09-23.** Um erro técnico real foi corrigido nessa auditoria: a mecânica do bug de negação lógica na Demo prática 2 estava descrita ao contrário na primeira versão (dizia que o campo `admin` ficava indefinido para usuários comuns — na verdade é o oposto: o campo é setado explicitamente como `false`, e é justamente por estar *setado* que `isset()` retorna `true`, fazendo a negação `!isset(...)` falhar em bloquear o acesso). A versão atual do texto já reflete a mecânica correta.

Pontos que continuam como incerteza genuína (a transcrição de voz é confusa demais nesses pontos pra afirmar com certeza):
- Números de Lab citados ("Lab 08", "Lab 10") — o próprio professor hesitou ao citá-los ("eu acho que o Lab 08 tá vulnerável... acho..."). Confirmar contra os laboratórios reais antes de citar número de Lab específico em qualquer nota derivada.
- Nome do fórum de origem do bug de negação lógica, corrigido ao vivo de "Stack Overflow" para algo como "Forum Masters" — grafia exata não confirmada, tratar como aproximação.
- O aside sobre validação por User-Agent/robots.txt aparece no original antes da Demo prática 2 (numa transição sobre desafios de gerenciamento de perfil), mas foi reposicionado neste documento para depois de todas as demos, por clareza de leitura — nenhum conteúdo foi alterado, só a ordem.
- A segunda razão histórica que o professor anuncia para "duas razões" de jogar o controle de acesso pro cliente (ver seção "Justificativa histórica") não ficou reconstruível com confiança a partir do áudio — só a razão de custo de memória/desempenho está documentada; pode haver uma segunda razão perdida.
