# Spoilers de prova do professor — apanhado de todas as aulas

Compilação de toda vez que o prof. Henrique Arcoverde avisou, ao vivo, que uma confusão específica **vai cair na prova e a turma vai errar**. Separado em dois níveis de confiança:

- **Tier 1** — ele literalmente prediz que vai colocar a questão e que vamos errar (às vezes até com estatística de quanto a turma erra historicamente). Sinal mais forte, prioridade máxima de revisão.
- **Tier 2** — ele marca a confusão como recorrente/histórica entre alunos ("erro comum", "inclusive de turma anterior", "não confundir na prova") mas sem a previsão explícita "vou perguntar isso esse ano". Ainda vale muito, mas é um nível a menos de certeza sobre estar exatamente nesse formato na prova.

---

## Tier 1 — previsão explícita de erro

### 1. HttpOnly vs. Secure — os nomes enganam

**Aula:** [[04 Gerenciamento de sessão]] (transcrição `0002-raw.md`)

**Citação literal:** *"Vocês vão errar isso na prova, entre 10 e 20% da turma erra, porque os nomes enganam."*

**A pegadinha:** os nomes dos atributos do cookie sugerem o oposto do que eles fazem.
- **`HttpOnly`** — apesar do nome, **não tem nada a ver com HTTP vs. HTTPS**. Ele diz respeito a **quem pode acessar o cookie**: bloqueia o acesso via mecanismos **client-side** (JavaScript, CSS, WebAssembly, Silverlight, Flash) — o cookie continua sendo enviado normalmente em requisições HTTP e HTTPS, o nome só é uma péssima escolha histórica.
- **`Secure`** — esse sim é sobre protocolo: só permite o cookie ser **enviado em requisições HTTPS**, nunca em HTTP puro. É o atributo que resolve o problema de confidencialidade em trânsito.

**Como ele testa isso:** descreve o comportamento de um atributo e pergunta se é o outro. Ex.: descreve "só é enviado em requisições cifradas" e pergunta se isso é `HttpOnly` — resposta certa é **falso** (isso é `Secure`). E vice-versa.

**Regra de bolso pra nunca confundir:** `HttpOnly` = ninguém do lado cliente (JS) toca; `Secure` = só viaja em HTTPS. Nenhum dos dois nomes descreve literalmente o que o atributo faz — decore pela função, não pelo nome.

---

### 2. Papel do cookie/Referer/token — identificar ≠ autorizar

**Aula:** [[06 Controle de acesso]] (aula 22/09, transcrição `0006-aula-2209-controle-acesso-idor-referer-lfi.md`)

**Citação literal:** *"Eu vou com uma questão sobre isso na prova, que você vai errar. Essa é uma que eu boto, mas eu vou botar esse ano e o pessoal vai errar. [...] O papel do cookie no processo de autenticação e autorização é identificar o usuário e apenas identificar o usuário. Ele não é utilizado para definir o controle de acesso, ele é um meio necessário para o controle de acesso."*

**A pegadinha:** qualquer dado que só serve pra **identificar** quem está fazendo a requisição (cookie, header `Referer`, token) é confundido com algo que pode **autorizar** uma ação. Ele nunca pode — quem define o controle de acesso é a lógica no backend associada a esse identificador, nunca o dado que viaja com a requisição.

**Generaliza pra 3 mecanismos vistos na mesma aula:** `Referer` (não é fonte de verdade de origem), cookie (`admin=true` setado direto no cookie é o erro clássico), JWT (se a assinatura não é checada, o cliente altera o payload livremente).

---

## Tier 2 — confusão recorrente marcada como pegadinha (sem previsão estatística "esse ano")

### 3. Session fixation — o nome aponta pro culpado errado

**Aula:** [[04 Gerenciamento de sessão]] (`0002-raw.md`)

**A confusão:** o nome "session fixation" sugere que o **atacante** faz algo sofisticado sozinho. Na real, o atacante só planta/entrega um valor de sessão conhecido pra vítima — quem tem a falha é o **servidor**, por não regenerar o ID de sessão na transição de não-autenticado pra autenticado. Citação: *"o nome leva a um lugar errado — o responsável pelo problema é a implementação do backend."*

**Correção:** `session_regenerate_id()` (PHP) ou equivalente, sempre no momento do login.

### 4. Diffie-Hellman não cifra dados

**Aula:** [[03 Criptografia e HTTPS]] (`0003-raw.md`)

**A confusão testada:** *"O DH é utilizado para cifrar dados utilizando criptografia assimétrica"* — **falso**. DH só combina um segredo compartilhado; quem cifra dados de fato é outro algoritmo (RSA). Truque do professor pra não confundir: ao pensar em DH puro, evitar vocabulário "chave pública/privada" (isso é RSA) — pensar em "número privado" e "valor público calculado".

### 5. RSA — direção da chave (cifra com a pública do destinatário, nunca a privada do remetente)

**Aula:** [[03 Criptografia e HTTPS]] (`0003-raw.md`)

**A confusão testada (citada como recorrente "inclusive de turma anterior"):** achar que se cifra com a chave **privada do remetente**. Errado — sempre se cifra com a chave **pública do destinatário**, e decifra com a **privada do destinatário**. A chave do remetente nunca entra na conta de cifragem (só entra em outro contexto: assinatura digital).

### 6. Inverso multiplicativo ≠ exponenciação (RSA)

**Aula:** [[03 Criptografia e HTTPS]] (`0003-raw.md`)

**A confusão:** ao calcular `d` (chave privada) a partir de `e` e `φ(N)`, os alunos comumente confundem a operação de **inverso multiplicativo módulo φ(N)** com uma simples exponenciação — são operações matemáticas distintas (a primeira usa o algoritmo estendido de Euclides).

---

## Como usar isso

Ao montar o `.tex` de cada tópico (`latex/`), toda entrada Tier 1 acima **precisa** virar uma `pegadinha`/`provareal` de destaque máximo — são as únicas em que o próprio professor confirmou verbalmente a intenção de testar e a estatística histórica de erro. As Tier 2 também merecem `pegadinha`, mas com prioridade um degrau abaixo.

Lista viva — atualizar conforme novas aulas forem processadas em `transcripts/raw/`. Ver também [[0003-padroes-conceituais-provas-anteriores]] para os padrões extraídos dos **simulados reais** (fonte diferente: provas já aplicadas, não avisos do professor em aula).
