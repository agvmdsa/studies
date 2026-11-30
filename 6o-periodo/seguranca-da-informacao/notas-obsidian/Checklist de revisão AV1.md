# Checklist de revisão — AV1

Checklist conceitual pra marcar o que já revisei de cada aula. Cada item é o que preciso saber explicar de cabeça (o que é, como funciona, por que existe, qual pegadinha de prova). Detalhe completo em cada nota linkada.

## Apoio visual (opcional)

Um HTML por nota, no mesmo estilo interativo usado no bloco de AV2 (steppers, diagramas de fluxo, comparações lado a lado, chips clicáveis, flip-cards de pegadinha):
- `aulas-html/conceito-motivacao-panorama.html` — [[01 Motivação e panorama]]
- `aulas-html/conceito-protocolo-http.html` — [[02 Protocolo HTTP]]
- `aulas-html/conceito-criptografia-https.html` — [[03 Criptografia e HTTPS]]
- `aulas-html/conceito-gerenciamento-sessao.html` — [[04 Gerenciamento de sessão]]
- `aulas-html/conceito-autenticacao.html` — [[05 Autenticação]]
- `aulas-html/conceito-controle-acesso.html` — [[06 Controle de acesso]]
- `aulas-html/conceito-xss.html` — [[07 XSS]]

`aulas-html/checklist-av1.html` — os mesmos itens desta nota, com caixa de marcação de verdade e progresso salvo no navegador (por item e por nota).

Esses 8 arquivos têm uma barra lateral própria do bloco AV1, separada da barra do bloco AV2 — mas cada bloco tem um elo de ida e volta pro outro ("➡️ Ir para AV2" / "➡️ Ir para AV1"), pra não precisar voltar pro índice pra trocar de prova.

## [[01 Motivação e panorama]]
- [ ] O que é "seguro" — sempre relativo a uma ameaça, nunca absoluto
    - [ ] Definição do curso: garantias racionais contra eventos específicos
    - [ ] Escopo: só omissões técnicas (não física/processual)
- [ ] Cadeia bug → vulnerabilidade → exploit → 0-day
    - [ ] Vulnerabilidade ≠ exploit (pegadinha: um pode existir sem o outro)
- [ ] Anatomia de uma vulnerabilidade catalogada
    - [ ] Os campos de uma CVE (CVE, CWE, CVSS, KEV, etc.)
    - [ ] CVE (instância) vs. CWE (categoria)
    - [ ] Vetor CVSS: as 8 métricas, leitura qualitativa
    - [ ] Pegadinha: CVSS ≠ risco real (KEV pesa mais que CVSS alto sem exploração ativa)
- [ ] Tríade CIA
    - [ ] Confidencialidade / Integridade / Disponibilidade + exemplo de cada
    - [ ] Regra rápida: vazou→C, alterou sem autorização→I, caiu→D
- [ ] Os 6 princípios arquiteturais
    - [ ] Diminua a superfície de ataque
    - [ ] Privilégio mínimo
    - [ ] Defesa em camadas
    - [ ] Não confie só em obscuridade (Kerckhoffs)
    - [ ] Segurança por padrão
    - [ ] Avalie relação de confiança / negue por padrão

## [[02 Protocolo HTTP]]
- [ ] Modelo requisição/resposta — papéis de proxy/gateway/tunnel
    - [ ] Conexão persistente (transporte) ≠ estado de aplicação
- [ ] Anatomia da mensagem (request-line/status-line + headers + corpo)
- [ ] Métodos: safe e idempotente
    - [ ] GET/HEAD (safe+idempotente) — ação sensível atrás de GET = CSRF trivial
    - [ ] POST (nem safe nem idempotente)
    - [ ] PUT/DELETE (idempotentes, não safe)
    - [ ] OPTIONS (preflight), TRACE (XST), CONNECT (túnel)
- [ ] Códigos de status
    - [ ] 401 (autenticação) vs. 403 (autorização)
    - [ ] 301/308 vs. 302/307 (preservação de método/corpo)
    - [ ] 404 no lugar de 403 pra evitar enumeração
- [ ] Headers que a aplicação confia demais (Host, Referer, Origin, X-Forwarded-For, Cookie/Set-Cookie)
- [ ] A demonstração stateless (vulnbank) — por que falha sem identificação
- [ ] HTTP é stateless — cada requisição precisa provar quem é, sozinha
- [ ] Request smuggling (Content-Length vs. Transfer-Encoding) — nível curiosidade

## [[03 Criptografia e HTTPS]]
- [ ] As 4 garantias (confidencialidade, integridade, não-repúdio, autenticação)
- [ ] Criptografia simétrica
    - [ ] Modelo de 5 peças
    - [ ] Cifra de César — força bruta vs. análise de frequência
    - [ ] Kerckhoffs: segurança na chave, nunca no algoritmo
    - [ ] Fluxo vs. bloco (ECB quebrado, CBC corrige)
    - [ ] Funções de hash (mão única, sem chave)
- [ ] O problema não resolvido: distribuição de chaves
- [ ] Diffie-Hellman — combina segredo, **não cifra dados** (pegadinha)
    - [ ] Analogia das tintas / logaritmo discreto
- [ ] RSA — cifra com a pública do destinatário, decifra com a privada dele
    - [ ] Fatoração de primos grandes
- [ ] Assinatura digital — cifrar com a própria privada = prova de autoria, não confidencialidade
- [ ] Simétrica + assimétrica = complementares (híbrido), não opostas
- [ ] TLS handshake — sequência de mensagens, por que o `Finished` importa
- [ ] Certificados — cadeia de confiança, CA; pegadinha: certificado sozinho não autentica
- [ ] HSTS — ARP spoofing → SSL stripping → o que HSTS resolve
    - [ ] Trust-on-first-use e a preload list

## [[04 Gerenciamento de sessão]]
- [ ] Mecanismo de sessão — Set-Cookie/Cookie, ambient authority
- [ ] Geração do token
    - [ ] Previsão de token = mesmo efeito que interceptação
    - [ ] Hash sem segredo ainda é determinístico
    - [ ] Casos históricos: PHP/Samy Kamkar, MIFARE Classic
- [ ] Atributos do cookie
    - [ ] Domain (host-only vs. subdomínios)
    - [ ] Path (não é isolamento de segurança)
    - [ ] SameSite (Strict/Lax/None)
    - [ ] Secure (confidencialidade, não integridade)
    - [ ] HttpOnly (bloqueia JS, não tem a ver com HTTP/HTTPS)
    - [ ] ⚠️ **Spoiler de prova confirmado**: "vocês vão errar isso na prova, 10-20% da turma erra, porque os nomes enganam" — `HttpOnly` ≠ sobre protocolo (é sobre JS/client-side); `Secure` = sobre protocolo (só HTTPS). Ele descreve o comportamento de um e pergunta se é o outro.
- [ ] Session fixation — atacante planta token; correção = regenerar ID
    - [ ] Fixation vs. hijacking
- [ ] Múltiplas sessões simultâneas — as 3 opções, exemplo Netflix
- [ ] Boas práticas — nunca token na URL, cuidado com Referer/logs

## [[05 Autenticação]]
- [ ] Tríade de fatores — saber/possuir/ser
    - [ ] Por que biometria em rede é arriscada
- [ ] Autenticação contextual (Gmail/infostealers)
- [ ] Enumeração de usuários — o teste mental (a resposta difere?)
    - [ ] Mensagem de erro, tempo de resposta, bloqueio, CAPTCHA, 2FA, erro 500, cadastro
- [ ] Força bruta
    - [ ] Vertical vs. horizontal/spraying
    - [ ] Online vs. offline, dicionário, fuzzing
    - [ ] Mitigações e seus limites (IP, usuário, prova de trabalho, CAPTCHA, MFA)
- [ ] Risco = probabilidade × impacto — MFA reduz **impacto**, não probabilidade (pegadinha)
- [ ] Armazenamento de senha — plaintext → cifra reversível → hash sem sal → hash com sal
- [ ] MFA — formas + como cada uma é subvertida (SIM swap, validação client-side, reuso de token)
- [ ] Falha de logout — os 3 cenários (por que o 2 é pior que o 1)
- [ ] Recuperação de senha — CSPRNG, expiração, uso único, vínculo token↔usuário

## [[06 Controle de acesso]]
- [ ] Autenticação vs. controle de acesso (quem você é vs. o que pode fazer)
- [ ] Escalação de privilégios — definição-guarda-chuva
    - [ ] Vertical (allowlist de campos) vs. horizontal (ownership check)
    - [ ] Por que vertical é crítica e horizontal é alta
- [ ] IDOR — a linha que falta (comparação dono × sessão), vale pra GET e POST/PUT/DELETE
    - [ ] UUID não substitui ownership check
- [ ] Os 4 lugares errados de confiar (client-side JS, Referer, cookie, parâmetro)
    - [ ] ⚠️ **Spoiler de prova confirmado (aula 22/09)**: papel do cookie/Referer/token é só **identificar**, nunca **autorizar** — quem define o controle de acesso é o backend, associado a esse identificador
- [ ] Interface administrativa exposta vs. acesso direto não autenticado
- [ ] Gerenciamento ineficaz de perfis de acesso — a causa raiz que unifica tudo

## [[07 XSS]]
> Nota atualizada com a transcrição real da aula de 2026-09-29 — já não é mais pré-aula.
- [ ] Duas famílias de injeção — client-side (HTML/JS) vs. server-side (SQL, comando, etc.)
- [ ] Refletido — payload volta na mesma requisição; nunca precisa tocar no próprio DOM pra atacar alguém (a diferença que faz o ataque a distância funcionar)
    - [ ] Sequestro de sessão passo a passo: window.location = redirecionamento (única forma via JS); document.cookie = cookies do domínio onde o script rodou
    - [ ] HttpOnly só neutraliza ESSE payload específico (roubo de cookie), não corrige o XSS — com BeEF o atacante nem precisa do cookie, navega como a vítima direto
    - [ ] Phishing é só a técnica de entrega, não é a vulnerabilidade
- [ ] Persistido — duas requisições/duas pessoas, payload plantado uma vez executa pra qualquer visitante
    - [ ] "Todos os ataques do refletido também estão no persistido, só muda a entrega"
- [ ] DOM-based — servidor NUNCA vê o payload; JS já carregado na página lê a própria URL/JSON assíncrono e escreve o valor no DOM — quem monta a página é o CLIENTE, não o servidor (diferente de refletido/persistido)
    - [ ] Analogia SPA do professor: tradicional = backend monta HTML; SPA = cliente já tem os recursos, só pede dados (JSON) e monta ele mesmo
- [ ] ⚠️ **Causa raiz do XSS, dita enfaticamente em aula**: é problema de validação de **SAÍDA**, nunca de entrada — o backend não interpreta HTML, o problema é o servidor devolver o dado sem diferenciar "pra exibir" de "pra interpretar"
- [ ] Mitigação — HTML Entities (história do CERN/Tim Berners-Lee: o próprio HTML teve esse problema ao ensinar HTML numa página HTML). Filtrar/remover `<script>` na entrada é contornável (tag colapsada) e às vezes indesejável (StackOverflow precisa de código de verdade)
    - [ ] URL encoding ≠ HTML Entities — dois encodings pra dois problemas diferentes (transporte vs. exibição)
- [ ] Casos reais — Google 2018 (Kinugawa, DOM-based, ~4 meses no ar, autocomplete) e Samy Kamkar/MySpace (persistido, ~1 milhão de perfis em ~24h, conectado ao bug de sessão do PHP de 2001)
- [ ] ⚠️ **Padrão de prova mais recorrente sobre XSS (2 provas, anos diferentes: 2023.1 Q07, 2024.1 Q04)**: XSS vs. CSRF NÃO têm a mesma causa raiz — XSS = navegador confia no servidor; CSRF = servidor confia no navegador. Não é via de mão dupla: XSS consegue tudo que CSRF faz e mais (lê a resposta); CSRF isolado é blind e nunca executa código.
