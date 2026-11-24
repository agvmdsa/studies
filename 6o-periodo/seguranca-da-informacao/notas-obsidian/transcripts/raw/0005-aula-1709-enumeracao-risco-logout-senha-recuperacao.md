# Transcrição estruturada — Aula 17/09 (Segurança da Informação)

> Fonte: transcrição bruta de voz colada pelo usuário em 2026-09-17, mais os tópicos que ele já tinha anotado de cabeça antes de colar a transcrição (enumeração de usuário, motivação do pentester, enumeração pela exposição do captcha, side channel por tempo de resposta, política de senha, fatores de risco, falha de logout). Organizada por conceito, no formato Contexto → Conceito → Exemplos, com nota sobre o padrão pedagógico do professor ao final. Ver [[transcript-processing-style]] na memória para o porquê desse formato.

## Padrão pedagógico do professor nesta aula (observação transversal)

Antes de entrar em cada conceito: o professor raramente começa pela definição. O padrão recorrente nesta aula é:
1. Pergunta retórica/socrática pro aluno ("você concorda?", "por quê?", "qual seria o problema?") antes de fechar a definição.
2. Uma analogia cotidiana ou escatológica pra fixar a intuição ANTES de formalizar (o exemplo do papel higiênico para "side channel" é o mais extremo disso — ele mesmo hesita em contar, mas conta porque funciona).
3. Anedota real de mercado/pentest ilustrando a consequência prática, geralmente com nomes trocados ou anonimizados ("Daniel", "esporte clube do Recife", "cliente que disse que enumeração não era problema").
4. Comparação lado a lado de cenários (C1 vs. C2 vs. C3) variando UMA característica por vez, pra isolar o efeito de cada mitigação isoladamente — usado tanto para força bruta/risco quanto, implicitamente, para as três formas de armazenar senha (texto puro → cifrado reversível → hash → hash com sal).
5. Fecha quase todo bloco com uma frase-resumo ("moral da história", "então", "show de bola") que funciona como âncora de memorização.
6. Demonstração prática ao vivo quando possível (ex.: gerar hashes MD5 reais num site online e tentar quebrá-los num crack station, ao vivo, com senhas que ele mesmo teria testado).

## 1. Enumeração de usuários

### Contexto
Retomada direta da aula anterior (motivação do pentester do banco): ele já tinha mostrado que o pentester conseguiu enumerar contas por um padrão sequencial de ID. Agora ele generaliza: enumeração de usuário não é só "ver a mensagem de erro do login" — é uma categoria ampla de vazamento de informação, e ele lista várias formas distintas de vazar isso, cada uma com seu próprio mecanismo.

### Conceito
"A gente diz que uma aplicação é vulnerável à enumeração de usuários quando o adversário é capaz de inferir se um usuário está ou não cadastrado numa determinada aplicação." Não precisa ser uma mensagem totalmente diferente — **basta um bit de diferença** entre o comportamento para login existente vs. inexistente para o adversário distinguir os dois casos.

### Exemplos (cada um é um MECANISMO distinto de vazamento, não uma variação do mesmo)
- **Mensagem de erro no login**: "usuário ou senha incorretos" genérico é seguro; "login inválido" vs. "senha inválida" (mesmo com só 1 bit de diferença) já vaza.
- **Fluxo de "esqueci minha senha"**: usuário inexistente → "usuário não cadastrado"; usuário existente → "enviamos um link pro seu e-mail". Ponto chave que ele enfatiza: **enumeração de usuário no login pode até ser um risco aceito pelo cliente** ("não é um problema pra mim"), mas isso NÃO justifica manter a falha no fluxo de recuperação de senha — são superfícies diferentes, aceitar o risco numa não significa aceitar automaticamente na outra. A recomendação dele: ajuste a mensagem de erro onde você NÃO tem esse risco aceito, mesmo que você tolere a numeração noutro lugar.
- **Exposição do CAPTCHA**: mecanismo comum de proteção contra força bruta é mostrar CAPTCHA após N tentativas erradas. Só que se o CAPTCHA só aparece quando o login é válido (porque a lógica de "contar tentativas" só é ativada para usuários que existem), a AUSÊNCIA do captcha em usuário inexistente já denuncia que ele não existe. Mesmo padrão se aplica a bloqueio de conta: tentar errar 10x um login inexistente nunca bloqueia "a conta" (porque não existe conta pra bloquear); um login existente bloqueia na Nª tentativa — a presença/ausência do bloqueio já é o vazamento.
- **Enumeração por input gigante causando erro 500** (caso raro, citado como "só vi uma vez"): a aplicação, ao processar a senha de um login VÁLIDO, chamava uma função de processamento de senha que tinha um bug e travava (erro 500) quando a senha era muito grande. Login inexistente nunca chegava a chamar essa função (a validação de existência do usuário vinha antes), então nunca travava — mandar uma senha gigante e comparar "veio 500 ou não" virava um oráculo de enumeração.
- **Side channel por tempo de resposta** (explicado com mecanismo técnico completo — ver seção própria abaixo).
- **Enumeração no cadastro**: formulário de cadastro que diz "esse login já existe" ao tentar reusar um nome de usuário já vazado é um enumerador direto. **Correção discutida em detalhe**: usar e-mail como identificador de login E não confirmar a existência no próprio formulário — a aplicação sempre responde "enviamos um e-mail para você concluir/confirmar o cadastro", independentemente de o e-mail já existir ou não; só dentro do próprio e-mail (que só o dono legítimo acessa) é que a mensagem se diferencia ("clique para recuperar sua senha" vs. "clique para confirmar sua conta"). Ele é explícito: isso só funciona porque o login É o e-mail — se o login for um username independente do e-mail, não tem como aplicar essa mesma solução (o formulário de cadastro precisaria negar duplicidade de username de algum jeito, e aí enumera).

### Side channel por tempo de resposta — detalhe técnico completo
**Contexto**: um aluno pergunta especificamente sobre isso depois da explicação geral de enumeração.
**Conceito**: side channel é "uma forma indireta de avaliar um determinado comportamento" — a informação vazada não é o dado em si, é um EFEITO colateral observável (tempo, consumo de energia, emissão eletromagnética, calor residual). No caso de login: se o backend só computa o hash da senha QUANDO o usuário existe (pseudocódigo do professor: `if login existe: hash = HASH(senha); compara hash` — ou seja, o hash só é computado dentro do `if`), então login inexistente retorna quase instantaneamente (nunca entra no `if`), e login existente demora o tempo de computar o hash (que é deliberadamente caro/lento). Essa diferença de tempo (ex.: 300ms vs. 100ms no exemplo dado) é o side channel.
**Correção proposta por um aluno, validada pelo professor**: sempre computar o hash, independentemente do usuário existir ou não (comparando contra um hash "dummy" pré-computado quando o usuário não existe) — assim o tempo fica constante nos dois casos, eliminando o side channel.
**Outros exemplos de side channel citados (fora do contexto de autenticação, pra explicar o conceito geral)**: consumo de eletricidade de um dispositivo revelando o que ele está processando; emissão eletromagnética de teclado (cada tecla emite um padrão diferente ao fechar o circuito — a área de pesquisa/defesa disso se chama **TEMPEST**, curiosamente o mesmo nome da empresa brasileira onde o professor trabalhou); vazamento eletromagnético de monitores CRT/LCD reconstruível a distância; assinatura térmica residual em teclados metálicos de caixa eletrônico revelando a sequência de PIN digitada via câmera térmica. E a analogia "escatológica" final (avisando que ia contar mesmo achando meio deselegante): saber se alguém "já terminou de se limpar" observando indiretamente se o papel está sujo ou não — ele frisa que isso não é uma pergunta direta, é uma inferência indireta a partir de um efeito observável, exatamente a definição de side channel.

## 2. Motivação do pentester (retomada rápida)

### Contexto
Referência de volta à aula anterior — o professor confirma que a numeração de contas do banco (padrão sequencial no ID) foi como o pentester descobriu todos os usuários cadastrados, sem precisar adivinhar nada.

### Conceito
Enumeração de usuário pode vir de **qualquer padrão de formação de identificador** que o atacante consiga inferir observando poucos exemplos — não é uma técnica isolada, é o pré-requisito de vários outros ataques (a enumeração geralmente vem antes de força bruta/password spraying, exatamente como no caso do banco).

## 3. Política de senha

### Contexto
Depois de fechar enumeração, o professor faz a ponte natural: mesmo sem conseguir enumerar, se a senha do usuário for fraca/previsível, o adversário ainda vence.

### Conceito
Uma política de senha precisa impor requisitos que reduzam a chance de senha previsível — mas os requisitos certos dependem do **apetite ao risco** do sistema (ver seção de risco abaixo), não existe uma política universal "correta para qualquer projeto".

### Exemplos
- **Geração automática de senha pelo sistema** (em vez do usuário escolher) é arriscada SE o algoritmo de geração for previsível (ex.: baseado em data/hora/nome do usuário) — ironicamente, delegar a geração pro sistema não é sinônimo de segurança se o gerador for ruim.
- **Entropia baixa** = senha dentro de dicionários de ataque conhecidos (ex.: "123456" citado explicitamente como exemplo do que NUNCA deveria ser aceito).
- **Checagem sintática vs. semântica**: sintática é sobre formato (tamanho mínimo, classes de caracteres); semântica é sobre CONTEÚDO relacionado ao próprio usuário (data de nascimento, iniciais, nome do sistema) — mesmo uma senha "sintaticamente forte" pode ser semanticamente óbvia (fácil de "guessing").
- **Anedota "Daniel"**: colega desenvolvedor cuja senha corporativa era literalmente "Daniel" (o próprio nome/login) — colegas hackeavam a conta dele recorrentemente como brincadeira de escritório; ele trocou a senha depois de ser hackeado e a nova senha continuou sendo previsível com base no padrão anterior ("Daniel1", etc.), ganhando o apelido "Daniel um". Moral: derivar a senha do próprio login/nome é o antipadrão mais básico e mesmo assim recorrente.
- **Parâmetros concretos de política sugeridos** (para ~60 bits de entropia, "bem aceitável"): mínimo de 10 caracteres, pelo menos 1 maiúscula, 1 minúscula, 1 número OU 1 caractere especial, geração não previsível, e checagem contra listas de senha vazadas/dicionários de ataque conhecidos.
- **Reuso de senha entre sistemas**: mesmo uma senha forte, se reusada, propaga o dano de qualquer vazamento pontual para todos os outros sistemas — motivação central para uso de gerenciador de senhas.
- **Gerenciadores de senha**: o professor declara preferência por soluções LOCAIS (ele cita KeePassXC) sobre soluções baseadas em nuvem, com a ressalva explícita de que o backup do arquivo de senhas fica sob responsabilidade do próprio usuário nesse modelo.
- **Passphrases (método Diceware/XKCD)**: em vez de uma senha curta com substituições "leet" (ex.: "Tr0ub4dor&3", que soa forte mas tem só ~28 bits de entropia e cai em ~horas de força bruta offline moderna), usar 4+ palavras aleatórias separadas por espaço (ex.: "correct horse battery staple", citado como referência direta à tira do XKCD) — tecnicamente mais forte (~44 bits no exemplo, ~550 anos a 1000 tentativas/segundo) e mais fácil de lembrar via mnemônico visual (ele descreve o mnemônico da tira: um cavalo dizendo "correto" com uma pilha empilhada em cima). Método de geração real: rolar um dado com "tantas faces quanto palavras no dicionário" (dicionário citado: ~170.000 palavras comuns em inglês, ~1 milhão estimado no total) — o espaço de busca de 4 palavras aleatórias desse dicionário é maior do que parece à primeira vista, mesmo "parecendo" uma senha pior visualmente.

## 4. Fatores que definem risco

### Contexto
Ponte explícita do professor: ele avisa que normalmente não tem slide formal de risco ("é muito chato"), mas insere esse conceito no meio da discussão de política de senha porque a política "certa" depende diretamente de como você calcula risco.

### Conceito
Risco é função de dois fatores multiplicados/combinados: **(1) a probabilidade do risco se concretizar** e **(2) o impacto, uma vez concretizado**. "Mapear risco é uma arte" — não tem fórmula fechada universal, depende de entender profundamente o sistema e o negócio.

### Exemplos — comparação de cenários (o método pedagógico central desse bloco)
O professor constrói 3 cenários variando as mitigações presentes, e pede pro aluno estimar probabilidade e impacto em cada um:

- **Cenário C1** (extremo fraco): sem CAPTCHA, sem prova de trabalho, política de senha = 6 dígitos numéricos, sem MFA. Resultado: probabilidade de força bruta ter sucesso = **muito alta**; impacto = **muito alto** (assumindo um sistema de alta criticidade) — os dois extremos no pior sentido.
- **Cenário C2** (extremo forte): CAPTCHA em todas as requisições, prova de trabalho, política de senha = 12 caracteres com maiúscula/minúscula/especiais, MFA mandatório. Resultado: probabilidade = **muito baixa** (várias camadas independentes reduzindo o espaço de ataque e o poder computacional disponível ao atacante médio); impacto = **muito baixo**, PORQUE MESMO SE a força bruta no login tiver sucesso, o MFA ainda intercepta antes do acesso real — ponto pedagógico chave: **o MFA não reduz a probabilidade da força bruta no login em si ter sucesso** (ele não interfere nessa etapa nenhuma), ele reduz o IMPACTO de essa etapa ter sucesso, porque adiciona uma barreira posterior. É um exemplo direto de como as duas variáveis (probabilidade, impacto) podem ser afetadas por mitigações DIFERENTES e não devem ser confundidas.
- **Cenário C3** (mais realista, "o que a gente faz pra clientes"): sem CAPTCHA, sem prova de trabalho, política de 12 caracteres com maiúscula/minúscula/especiais, MFA mandatório. Resultado: probabilidade fica em nível intermediário (nem muito alta nem muito baixa) — a política de senha por si só já eleva bastante o custo de acordo com o professor, mesmo sem CAPTCHA/prova de trabalho.
- Ponto crítico levantado no meio da discussão: a percepção de risco/impacto muda dependendo de QUEM está avaliando — o exemplo dado é "você é o desenvolvedor do Minecraft, qual é o risco pra você" — o mesmo cenário técnico pode ter avaliação de impacto diferente dependendo do modelo de negócio e do que está em jogo.

## 5. Armazenamento de senha (hash, sal, rainbow tables) — bloco extenso, demonstração ao vivo

### Contexto
Progressão natural depois de política de senha: não importa quão boa seja a senha escolhida pelo usuário, se ela for armazenada de forma ruim no banco, o problema volta pela porta dos fundos (vazamento de banco de dados).

### Conceito — as 3 (+1) formas de armazenar credenciais, em ordem de menos para mais seguro
1. **Texto plano**: login/senha salvos diretamente. Falha óbvia: qualquer vazamento de banco expõe a senha real imediatamente.
2. **Criptografia reversível (simétrica)**: senha cifrada com uma chave. Ainda falho, porque se o banco vazar, e a CHAVE também vazar (ou for descoberta), o adversário decifra tudo — a segurança inteira agora depende só de proteger uma chave central, um único ponto de falha. **Como identificar isso num teste black-box**: se o fluxo de "esqueci minha senha" te ENVIA sua senha original de volta por e-mail (em vez de te dar um link pra definir uma nova), a aplicação necessariamente está guardando a senha em texto plano OU cifrada de forma reversível — nunca em hash (hash não permite recuperar o valor original).
3. **Hash simples (sem sal)**: guarda-se `HASH(senha)`; login compara `HASH(senha_digitada) == hash_salvo`. Ainda vulnerável a **rainbow tables** (tabelas pré-computadas de hash→entrada conhecida) — se o hash de alguém bater com uma entrada na tabela pré-computada, quebrou instantaneamente. Mesmo quando o hash específico não está em nenhuma rainbow table pública, o professor mostra uma técnica adicional: se, numa base vazada, VÁRIOS usuários têm o MESMO hash (sem sal, hashes iguais para senhas iguais), isso já é uma pista — vale tentar um dicionário customizado baseado no CONTEXTO do sistema (ex.: "sistema de cadastro de sócio do Esporte Clube do Recife" → testar "CASAR" [nome do clube], "87 é nosso" [ano de título], "1987 meu amor", "torcida jovem", etc.) — a lógica: se várias pessoas independentes escolheram a MESMA senha, ela provavelmente tem relação com um tema comum do domínio da aplicação, o que reduz drasticamente o espaço de busca de um ataque de dicionário direcionado.
   - **Demonstração ao vivo**: o professor gera hashes MD5 reais (site MD5 Online / ferramenta pública) para strings como "12345", "casar", "87 é nosso", "let me", "flamengo", "Jesus", "Daniel", "Daniel2", "da Silva" — depois consulta um "crack station" (serviço de rainbow table pública) e mostra que a maioria quebra instantaneamente, exceto as mais contextualizadas (ex.: "87 é nosso" não está na rainbow table pública, mas SE aparecesse repetido numa base vazada de um sistema relacionado a um clube de futebol, seria óbvio testar essa hipótese primeiro).
4. **Hash com sal criptográfico (a solução correta)**: gera-se um `sal` aleatório e criptograficamente seguro (ex.: 16 bytes) POR USUÁRIO, no momento do cadastro; armazena-se `hash_com_sal = HASH(sal + senha)` E o próprio `sal` (em texto plano, isso é OK) junto ao login. Na verificação, recupera-se o sal daquele usuário específico, recalcula `HASH(sal_recuperado + senha_digitada)` e compara com o hash salvo. **Por que isso quebra as rainbow tables**: como o sal é único por usuário, o mesmo valor de senha gera hashes DIFERENTES para usuários diferentes — não existe mais "uma" rainbow table universal reutilizável; o atacante teria que pré-computar uma tabela nova PARA CADA sal individual, o que é computacionalmente inviável em escala. Mesmo que dois usuários tenham escolhido a mesma senha, seus hashes salvos serão diferentes (porque os sais são diferentes) — não dá mais nem para detectar hashes duplicados na base vazada.

### Exemplos adicionais
- Pergunta de aluno sobre usar checksum/CRC pra igualar tempo de resposta ao invés de hash de verdade — professor confirma que a lógica central da correção é sempre igualar o tempo de resposta entre os dois casos (usuário existe / não existe), computando algo de custo equivalente nos dois ramos, independente do mecanismo exato escolhido.
- Reforço explícito: política de senha forte E hash com sal se COMPLEMENTAM — mesmo com sal, uma senha "123456" ainda cai rápido pra força bruta direcionada; o sal neutraliza reuso de tabela pré-computada entre usuários, mas não substitui a política de senha.

## 6. Falha no mecanismo de logout

### Contexto
Bloco novo, introduzido como "temos que fazer o log[out] das nossas aplicações de maneira correta" — ele lista 3 implementações possíveis de logout, pedindo pro aluno achar o problema em cada uma antes de revelar.

### Conceito
Logout PRECISA invalidar a sessão no lado do SERVIDOR — qualquer implementação que só lide com o lado do cliente (redirecionamento, remoção de cookie do browser) deixa a sessão original ainda válida no backend, permitindo que quem já tiver capturado aquele valor de sessão (ex.: via sequestro de sessão) continue com acesso mesmo depois do usuário legítimo "deslogar".

### Exemplos — os 3 cenários comparados (mesmo método pedagógico do bloco de risco)
1. **Cenário 1 (mais ingênuo)**: logout só redireciona o usuário para a página de login (resposta HTTP 301 pra `/login`), sem tocar no cookie nem invalidar nada no servidor. Resultado: quem acessar diretamente uma URL autenticada (ex.: `/saldo`) continua logado — o "logout" não fez nada de fato, é só uma navegação.
2. **Cenário 2 (parece melhor, mas é PIOR)**: o servidor manda um `Set-Cookie` com um valor de sessão diferente/vazio pro navegador do usuário que clicou logout, e redireciona pra login. O professor revela que esse cenário é **pior** que o primeiro: se um adversário já tinha sequestrado a sessão ANTES do usuário dar logout, o adversário mantém acesso total (porque a sessão antiga nunca foi invalidada no servidor, só o cookie do dono legítimo foi trocado) — ou seja, o usuário legítimo perde acesso (efeito colateral ruim) enquanto o atacante mantém o dele. É estritamente piorque o cenário 1 porque cria uma falsa sensação de segurança pro usuário que "deslogou" pensando estar protegido.
3. **Cenário 3 (correto)**: o servidor invalida/destrói a sessão no backend (ex.: `session_destroy()`) E só depois redireciona o usuário pra login. Esse é o único cenário em que, se o usuário sofreu sequestro de sessão e usa o botão de logout como resposta a isso, o adversário efetivamente perde o acesso — porque a sessão deixou de existir no servidor, não importa quem tenha o valor do cookie antigo.

### Recomendação complementar
Monitoramento/alertas para ações críticas: o professor defende que toda aplicação deveria notificar o usuário (SMS, e-mail, notificação push) quando uma ação sensível ocorre (troca de senha, troca de e-mail, compra no cartão) — dando ao usuário real a chance de reagir (ex.: "não foi você? clique aqui") caso a ação tenha sido feita por um adversário.

## 7. Mecanismo de recuperação de senha ("esqueci minha senha") — vetores de falha

### Contexto
Chamado de "ponto de caos" pelo professor — ele apresenta primeiro o fluxo "tradicional" correto (link único por e-mail) e depois cataloga os antipadrões históricos e os vetores de falha reais desse fluxo.

### Conceito
Autenticação baseada em **perguntas secretas** ("qual o nome do seu primeiro cachorro?", "qual sua cor favorita?") não é adequada em sistemas DISTRIBUÍDOS/conectados, porque essas informações são amplamente descobríveis publicamente (redes sociais, vazamentos anteriores) — ela só fazia sentido em sistemas locais não-conectados, onde só quem tinha acesso físico ao dispositivo poderia responder.

### Exemplos
- **Origem histórica do antipadrão "dica de senha"**: Windows 95 introduziu "dica/lembrete de senha" como recurso de UX, fazendo sentido num contexto local (só quem acessasse fisicamente aquele computador veria a dica). O erro recorrente ao longo da história foi "transportar" essa mesma solução para sistemas distribuídos (o exemplo citado: Hotmail replicou esse padrão de dica de senha visível/vazável remotamente) sem considerar que a premissa de "acesso físico necessário" não existe mais.
- **Recuperação por telefone/atendimento** (ex.: banco pedindo "últimos 3 dígitos do CPF"): mesmo problema de fundo — informação supostamente "só sua" mas na prática amplamente vazada/conhecida.
- **Anedota pessoal do professor**: projeto real em que, durante uma crise de segurança, precisaram DESABILITAR completamente o fluxo de "esqueci minha senha" digital e migrar para verificação física com documentação/cartório — motivado por fraude em massa: fraudadores cadastravam o e-mail de OUTRAS pessoas como sendo o próprio (a aplicação não verificava posse do e-mail no cadastro), poluindo a base com "dezenas de milhões" de contas com e-mail de terceiros associado, tornando a recuperação por e-mail inútil/perigosa até corrigirem o cadastro.
- **Fluxo tradicional correto, passo a passo**: usuário informa login no formulário de "esqueci minha senha" → backend gera um token único, gerado com CSPRNG (nunca um PRNG comum) → token é anexado a um link enviado por e-mail (aqui, EXCEPCIONALMENTE, coloca-se token na URL — porque e-mail/SMS não renderiza formulário HTML, então não há alternativa de "botão" real) → token DEVE ser de uso único (desabilitado no primeiro clique) e com expiração curta (janela de "uma ou duas horas no máximo", nunca indefinida).
- **Vetores de falha no fluxo tradicional, cada um citado com o mecanismo exato**:
  - **Token previsível**: se o algoritmo de geração do token puder ser inferido, o atacante prevê o token que SERIA gerado para o login da vítima e acessa o link de redefinição sem nunca ter tido acesso ao e-mail dela.
  - **Token sem expiração**: dá tempo ilimitado pro atacante forçar/adivinhar o token.
  - **Reuso de token entre contas / token não vinculado ao usuário correto**: se o backend recebe DOIS parâmetros separados (username + token) em vez de um token opaco já auto-suficiente, um atacante pode trocar o parâmetro de usuário mantendo o token que ELE MESMO recebeu por e-mail — se a validação não checar que aquele token pertence exatamente àquele usuário, a senha de outra pessoa é redefinida.
  - **Injeção via concatenação de e-mail (SMTP injection / CC injection)**: se o backend concatena o e-mail de destino recebido do usuário diretamente numa string de comando de envio de e-mail (SMTP) sem sanitização, é possível injetar um segundo endereço (ex.: usando `,` ou `.` como separador, dependendo da biblioteca) fazendo com que uma cópia do e-mail de recuperação seja enviada também para o endereço do atacante — analogia direta com SQL injection, mas na camada de protocolo de e-mail. O professor comenta que hoje isso é "exótico" porque a maioria dos sistemas usa provedores de e-mail transacional via API (não concatenação direta de comandos SMTP), mas já encontrou esse padrão "algumas vezes" na carreira.

## Referência mencionada em aula
Blog do PortSwigger sobre enumeração de usuários — citado como leitura complementar direta ("vale a pena ler esse blog"), sem título específico capturado na transcrição; provavelmente o mesmo material já referenciado no workspace (`RESOURCES.md`/lição 0009) sobre user enumeration.

## Uso recomendado
Enriquecer `lessons/0009-falhas-mecanismo-autenticacao.html` com: (a) os mecanismos adicionais de enumeração não cobertos ainda (exposição de CAPTCHA/bloqueio como oráculo, input gigante causando erro 500, enumeração no cadastro e a correção via e-mail-como-login); (b) o bloco de risco (probabilidade × impacto, cenários C1/C2/C3, e o ponto de que MFA reduz impacto e não probabilidade da força bruta no login); (c) o bloco completo de armazenamento de senha (texto plano → cifra reversível → hash → hash com sal, com a técnica de dicionário contextual sobre hashes duplicados); (d) falha de logout (os 3 cenários, especialmente por que o cenário 2 é pior que o 1); (e) o bloco de recuperação de senha (perguntas secretas, histórico Windows95/Hotmail, anedota de fraude em massa, vetores de falha do token). Considerar se o volume justifica uma lição própria dedicada a "armazenamento seguro de credenciais" em vez de espremer tudo em 0009 — decisão a tomar na hora de enriquecer.
