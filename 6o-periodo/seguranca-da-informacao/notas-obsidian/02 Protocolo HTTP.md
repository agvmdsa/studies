# Protocolo HTTP

**Anterior:** [[01 Motivação e panorama]]

HTTP é o protocolo de camada de aplicação que sustenta praticamente tudo que a disciplina vai explorar depois. É requisição/resposta, roda sobre TCP (porta 80, ou 443 quando tem TLS por cima), e a RFC 2616 descreve isso de um jeito bem direto: o cliente manda uma requisição, o servidor devolve uma linha de status seguida de uma mensagem parecida com MIME. Três coisas desse protocolo sustentam quase toda vulnerabilidade web que vem depois: a semântica exata dos métodos, os headers virando superfície de ataque, e — o ponto mais importante de todos — <mark style="background: #fff3a3;">o fato de ele não guardar estado nenhum</mark>.

## O modelo requisição/resposta, e por que o Burp consegue existir

A mesma seção da RFC que define o modelo requisição/resposta também define formalmente três papéis que um intermediário pode assumir:

- **Proxy** — reescreve e repassa a requisição pro servidor identificado na URI.
- **Gateway** — traduz pra um protocolo subjacente diferente.
- **Tunnel** — repassa bytes sem entender o conteúdo, usado pra atravessar firewalls.

Isso não é curiosidade de RFC — é exatamente o que o Burp Suite faz quando você o usa como proxy interceptador, e é o motivo de existir o método `CONNECT`: ele estabelece o túnel que deixa o Burp ver tráfego HTTPS entre o navegador e o servidor real. O slide oficial da disciplina justifica isso sem rodeio: <mark style="background: #b3d9ff;">seria muito inconveniente estudar segurança de aplicações web sem poder alterar requisições e respostas de um jeito simples</mark>. O desenho é a topologia que você já usa na prática — navegador → proxy de interceptação na porta 8080 → gateway de rede → internet, com o tráfego "cru" saindo direto pela porta 80.

> [!note] Camada de transporte não é camada de aplicação
> Desde o HTTP/1.1, conexões persistentes (keep-alive) deixam reaproveitar a mesma conexão TCP pra várias requisições. Isso é otimização de *transporte*. Não confunda com estado de *aplicação* — a conexão TCP continuar aberta não significa que o servidor "lembra" quem você é entre requisições. São duas camadas independentes, e é fácil misturar as duas na hora da prova.

## A anatomia da mensagem

A gramática é simples de propósito: uma linha de requisição (`Method SP Request-URI SP HTTP-Version CRLF`) ou de status (`HTTP-Version SP Status-Code SP Reason-Phrase CRLF`), seguida de headers, seguida de uma linha em branco, seguida de um corpo opcional. Vale memorizar essa estrutura porque toda técnica de *HTTP request smuggling* explora justamente ambiguidades nela — mais sobre isso no final.

## Métodos: safe e idempotente não são só jargão de RFC

A RFC define duas propriedades formais por método:

- **Safe** — o método não deveria produzir efeito colateral no servidor além de recuperação de informação.
- **Idempotente** — repetir a mesma requisição N vezes (N>0) produz o mesmo efeito líquido de uma vez só.

Essas duas propriedades são o motivo real pelo qual cada método vira, ou não, um vetor natural de ataque.

- **`GET` e `HEAD`** — safe e idempotentes, nunca deveriam alterar estado no servidor. Quando uma aplicação coloca uma ação sensível atrás de um GET (o clássico `/logout?confirm=1`), isso vira vetor trivial de CSRF, e ainda fica registrado em logs, no histórico do navegador e no header `Referer` de terceiros. `HEAD` é idêntico ao GET só que sem corpo — é o que scanners usam pra sondar existência e tamanho de um recurso sem baixar o conteúdo.
- **`POST`** — não é safe nem idempotente por definição: muda estado, e repetir a mesma POST pode duplicar o efeito (duas compras, por exemplo). É o alvo clássico de CSRF justamente porque muda estado.
- **`PUT` e `DELETE`** — não são safe, mas são idempotentes: sobrescrever o mesmo recurso N vezes com o mesmo conteúdo é equivalente a fazer uma vez, e deletar o que já foi deletado não muda o resultado. Se a aplicação aceita PUT com um path controlado pelo cliente, isso é caminho direto pra upload arbitrário ou path traversal.
- **`OPTIONS`** — safe e idempotente, usado pra descoberta de capacidades: é o método das *preflight requests* de CORS.
- **`TRACE`** — também safe e idempotente, e ecoa de volta a requisição recebida; historicamente foi explorado em Cross-Site Tracing (XST) pra ler headers marcados `HttpOnly` via JavaScript, por isso deveria vir desabilitado em produção.
- **`CONNECT`** — não é nem safe nem idempotente: estabelece o túnel bruto que proxies HTTP(S), Burp incluso, usam pra intermediar TLS.

> [!warning] "Safe" não é sinônimo de "sem efeito nenhum"
> A própria RFC reconhece que um recurso dinâmico pode gerar efeito colateral numa GET (um contador de visitas, por exemplo). A distinção formal é que o *usuário* não pediu esse efeito e não deve ser responsabilizado por ele — isso não abre exceção pra colocar ações sensíveis atrás de GET, pelo contrário: reforça por que fazer isso é falha grave de design.

## Códigos de status: o primeiro sinal, antes de qualquer corpo de resposta

As classes 1xx a 5xx dizem muito antes de você ler uma linha do corpo. 1xx é informacional e raramente relevante pra segurança — o resto vale organizar por código:

| Código | Classe | Significado | Por que importa pra segurança |
|---|---|---|---|
| `200 OK` | 2xx sucesso | Requisição processada com sucesso | — |
| `201 Created` | 2xx sucesso | Recurso novo criado | Deveria vir acompanhado de um header `Location` apontando pro recurso novo |
| `301 Moved Permanently` | 3xx redirecionamento | Redirecionamento **permanente** | Historicamente não garante preservar método/corpo no redirecionamento |
| `302 Found` | 3xx redirecionamento | Redirecionamento **temporário** | Historicamente não garante preservar método/corpo no redirecionamento |
| `307 Temporary Redirect` | 3xx redirecionamento | Redirecionamento **temporário** | Garante preservar método e corpo — a versão "corrigida" do 302 |
| `308 Permanent Redirect` | 3xx redirecionamento | Redirecionamento **permanente** | Garante preservar método e corpo — a versão "corrigida" do 301 |
| `401 Unauthorized` | 4xx erro do cliente | Falha de **autenticação** | Quem você é não foi validado — <mark style="background: #ffb3b3;">não confundir com 403</mark> |
| `403 Forbidden` | 4xx erro do cliente | Falha de **autorização** | Você foi autenticado, mas não tem permissão — <mark style="background: #ffb3b3;">confundir os dois é erro comum na implementação de controle de acesso</mark> |
| `404 Not Found` | 4xx erro do cliente | Recurso não encontrado | Às vezes devolvido de propósito no lugar de 403, pra evitar enumeração de recursos |
| `429 Too Many Requests` | 4xx erro do cliente | Limite de taxa excedido | A **ausência** desse código onde deveria aparecer sinaliza rate limiting ausente ou insuficiente |
| `500 Internal Server Error` | 5xx erro do servidor | Erro não tratado no servidor | Vazar stack trace em produção já é, por si só, um finding de exposição de informação |

A distinção 301/308 vs. 302/307 não é só formalismo de RFC: é relevante tanto pra *open redirect* (o destino do redirecionamento pode ser controlado pelo atacante) quanto pra lógica de retry em clientes automatizados, que decidem se reenviam método/corpo com base em qual desses quatro códigos recebem.

> [!tip] 401 vs 403, e por que às vezes vem 404 no lugar dos dois
> Um sistema que devolve `404` para um recurso que existe mas que o usuário não tem permissão de ver — em vez de `403` — não está "errado": está evitando enumeração de recursos de propósito. É uma decisão de design, não uma falha.

## Os headers que a aplicação decide confiar cegamente

Boa parte da superfície de ataque de uma aplicação web mora exatamente nos headers que ela decide confiar sem questionar. `Host` é obrigatório em HTTP/1.1 — a ausência dele deveria gerar `400 Bad Request` — e permite virtual hosting (vários sites, um IP só). Se a aplicação usa esse valor sem desconfiar (pra montar link de reset de senha, por exemplo), abre a porta pra Host header injection / password reset poisoning.

- **`Referer`** — carrega a URL de origem da navegação e <mark style="background: #ffb3b3;">não deveria nunca ser usado como controle de segurança</mark>: pode ser omitido por política de privacidade do navegador ou por `Referrer-Policy`, e carrega a URL completa — inclusive tokens que estejam na query string — pra qualquer terceiro que receba o clique. É exatamente esse header que aparece como um dos "lugares errados para confiar" em [[06 Controle de acesso]].
- **`Origin`** — enviado em requisições cross-origin, carrega só esquema+domínio+porta, sem path; por não ser suprimido do mesmo jeito que o Referer, é a escolha mais confiável pra decisões de CORS/CSRF.
- **`User-Agent`** — identifica cliente/navegador e é usado (mal, geralmente) pra fingerprinting ou bloqueios triviais de contornar.
- **`Authorization`** — carrega credenciais (Basic, Bearer token) e é o mecanismo padrão de uma requisição stateless "provar quem é" a cada chamada.
- **`X-Forwarded-For`** — nem é padronizado pela RFC 2616: é convenção de proxies e load balancers pra carregar o IP original do cliente, e se o backend confia nele sem validar que a requisição veio mesmo de um proxy confiável, é <mark style="background: #ffb3b3;">trivialmente forjável — vetor clássico de bypass de allowlist por IP</mark>.

`Cookie` e `Set-Cookie` (RFC 6265) são o mecanismo prático de contornar a ausência de estado — é o assunto do resto desta lição e o ponto de partida da próxima, sobre gerenciamento de sessão. `Strict-Transport-Security` resolve um problema ortogonal ao de estado: força HTTPS, e fica pra lição adiante sobre HSTS.

## A demonstração: um "internet banking" sem estado

Antes de simplesmente dizer "HTTP é stateless, por isso existem cookies", o slide oficial 2026.2 monta um roteiro de tentativa e erro com um banco fictício, `vulnbank.com.br`, que vale reproduzir porque <mark style="background: #b3f0b3;">é literalmente o que foi demonstrado em aula</mark> — e porque expõe na prática o antipadrão de credenciais em query string que a seção de headers já sinalizava só na teoria.

**Tentativa #1 — nenhuma identificação.** O cliente pergunta o saldo sem dizer quem é:

```
GET /saldo.php HTTP/1.1
Host: vulnbank.com.br
User-agent: ffz browser
```

```
HTTP/1.1 401 Unauthorized
Server: ffz server
Content-length: 92

Eu não sei quem é você, não posso fornecer o saldo.
```

Falha esperada: nada na requisição diz ao servidor quem está perguntando.

**Tentativa #2 — credenciais na query string.** Agora funciona:

```
GET /saldo.php?login=hfa&senha=112233 HTTP/1.1
Host: vulnbank.com.br
User-agent: ffz browser
```

```
HTTP/1.1 200 OK
Server: ffz server
Content-length: 73

Olá hfa, seu saldo é R$1337,00.
```

O próprio slide chama isso de <mark style="background: #b3d9ff;">"Sucesso!"</mark> entre aspas — porque funciona, mas é exatamente o antipadrão que o header `Referer` já sinalizava: <mark style="background: #b3f0b3;">credenciais em query string ficam gravadas em log de servidor e no histórico do navegador</mark>, e vazam pra terceiros via `Referer` a partir de qualquer link clicado nessa página.

**Tentativa #3 — a "sessão" não sobrevive até a próxima requisição.** Mesmo já tendo "logado" na tentativa anterior, uma transferência volta a falhar:

```
POST /transferir.php HTTP/1.1
Host: vulnbank.com.br
User-agent: ffz browser
Content-length: 24

destino=bff&valor=100,00
```

```
HTTP/1.1 401 Unauthorized
Server: ffz server
Content-length: 98

Eu não sei quem é você, não posso fazer a transferência.
```

Esse é o ponto pedagógico central de toda a demonstração: a transferência não carregava login/senha de novo, então falha — não existe sessão guardada em lugar nenhum entre uma requisição e outra. É isso que "stateless" quer dizer, na prática e não só na teoria.

Isso trouxe o problema de como fazer o servidor "lembrar" de alguém entre requisições sem que o protocolo ofereça isso nativamente. Antes de revelar cookies como solução formal, o slide mostra o professor inventando à mão um mecanismo caseiro de estado:

```
POST /login.php HTTP/1.1
Host: vulnbank.com.br
User-agent: ffz browser
Content-length: 24

login=hfa&valor=112233
```

```
HTTP/1.1 200 OK
Server: ffz server
Salve-Segredo: Nome-Segredo=d78b6f30225cdc811adfe8d4e7c9fd34
Content-length: 48

Bem-vindo, HFA!
```

```
GET /saldo.php HTTP/1.1
Host: vulnbank.com.br
User-agent: ffz browser
Segredo: Nome-Segredo=d78b6f30225cdc811adfe8d4e7c9fd34
```

```
HTTP/1.1 200 OK
Server: ffz server
Content-length: 73

Olá hfa, seu saldo é R$1337,00.
```

`Salve-Segredo` e `Segredo` não são headers padronizados — são nomes inventados só pra essa demonstração. Isso só funciona porque o cliente do exemplo foi programado manualmente pra guardar o valor recebido e reenviá-lo depois. Um navegador de verdade não faz isso sozinho pra um header arbitrário qualquer.

É exatamente aqui que entram os cookies: o mecanismo de cookies (RFC 6265) é a versão padronizada desse mesmo truque, com `Set-Cookie` no lugar de "Salve-Segredo" e `Cookie` no lugar de "Segredo" — a diferença crucial é que todo navegador já implementa nativamente o comportamento de guardar o que veio em `Set-Cookie` e reenviar em `Cookie` a cada requisição seguinte pro mesmo domínio, sem a aplicação precisar reinventar isso do zero:

```
POST /login.php HTTP/1.1
Host: vulnbank.com.br
User-agent: ffz browser
Content-length: 24

login=hfa&valor=112233
```

```
HTTP/1.1 200 OK
Server: ffz server
Set-Cookie: PHPSESSID=d78b6f30225cdc811adfe8d4e7c9fd34
Content-length: 48

Bem-vindo, HFA!
```

```
GET /saldo.php HTTP/1.1
Host: vulnbank.com.br
User-agent: ffz browser
Cookie: PHPSESSID=d78b6f30225cdc811adfe8d4e7c9fd34
```

```
HTTP/1.1 200 OK
Server: ffz server
Content-length: 73

Olá hfa, seu saldo é R$1337,00.
```

Mesmo valor de segredo da tentativa anterior, mesma lógica — só que agora é o navegador, e não a aplicação, quem garante que o valor volta em toda requisição seguinte. E aí o próprio slide faz a pergunta que puxa o gatilho da próxima lição: o que aconteceria se alguém obtivesse acesso aos cookies de um usuário? Isso é sequestro de sessão, e é o assunto de [[04 Gerenciamento de sessão]].

> [!tip] Ambiguidades pra confirmar com o professor
> Os nomes `Salve-Segredo`/`Segredo` são inventados só pra este exemplo — vale confirmar se a prova cobra o nome literal desses headers ou só o conceito (mecanismo caseiro de estado via header custom que o navegador não reenvia sozinho). A porta 8080 no diagrama de proxy também vale confirmar: é só a convenção padrão do Burp, ou algo que a disciplina trata como fixo.

## HTTP é stateless — o que isso realmente significa

Stateless quer dizer que o protocolo não guarda nenhuma memória entre requisições: <mark style="background: #fff3a3;">cada requisição precisa carregar, sozinha, toda a informação necessária pra ser processada</mark> — credenciais, identificadores, contexto. O servidor não tem, por definição do próprio protocolo, nenhuma forma nativa de saber que duas requisições vieram do "mesmo usuário" que fez a anterior. A Tentativa #3 lá de cima é a prova prática disso: a "sessão" da tentativa #2 simplesmente não existe mais na requisição seguinte.

Isso não significa que não dá pra autenticar por requisição — significa o oposto: já que o servidor não lembra de nada, cada requisição precisa provar quem é sozinha, e é daí que vêm mecanismos como o header `Authorization` e os cookies de sessão. É uma restrição de design que gerou uma classe inteira de mecanismos — <mark style="background: #d9d9d9;">e de vulnerabilidades pra contorná-la, ainda não estudadas nesta disciplina</mark>.

## Uma ambiguidade que vira vulnerabilidade: request smuggling

A ambiguidade entre os headers `Content-Length` e `Transfer-Encoding: chunked` — usados pra dizer onde termina o corpo de uma requisição — é a raiz técnica do HTTP request smuggling. Se o servidor de borda (proxy/CDN) e o servidor de aplicação discordam sobre qual dos dois manda, um atacante consegue fazer o front-end interpretar uma requisição como uma coisa e o back-end interpretar como duas, "contrabandeando" uma segunda requisição pra dentro da conexão de outro usuário. É pesquisa moderna (James Kettle, PortSwigger) e <mark style="background: #d9d9d9;">não entra no escopo desta prova</mark>, mas é a prova mais clara de que a "anatomia simples" da mensagem HTTP escondia ambiguidade real e explorável.

> [!note] O telnet cru já mostrou isso
> Digitar `GET / HTTP/1.1` + `Host: www.google.com` direto num socket TCP via telnet, sem nenhuma abstração, já mostrou que HTTP é só texto sobre uma conexão TCP — exatamente o que o Burp reconstrói visualmente quando intercepta uma requisição.

## A ponte pro HTTPS

O slide fecha esta aula com uma pergunta de propósito sem resposta ainda: o que aconteceu quando o acesso foi feito via HTTPS — que erro é aquele, e como resolver? É o erro de certificado que aparece quando se coloca um proxy de interceptação (Burp/ZAP) no meio de uma conexão HTTPS. Entender por que o TLS reclama de um proxy no meio do caminho — e como contornar isso de propósito, instalando o certificado da própria ferramenta — exige entender criptografia simétrica e assimétrica primeiro, que é exatamente por onde a próxima lição começa.

---
**Próxima:** [[03 Criptografia e HTTPS]]
