**Anterior:** [[05 Autenticação]]

# Controle de acesso

[[05 Autenticação|Autenticação]] prova *quem* você é. Controle de acesso decide *o que* você, sendo quem é, pode fazer. São duas defesas separadas, e a confusão entre elas é o erro mais comum de quem está aprendendo segurança web: um sistema pode autenticar perfeitamente bem e ainda deixar qualquer usuário logado fazer coisas que não devia. É exatamente por isso que <mark style="background: #fff3a3;">Broken Access Control é a categoria #1 do OWASP Top 10 2021 (A01:2021)</mark> — e não é teoria distante: <mark style="background: #b3f0b3;">no pentest que fiz, três das 17 vulnerabilidades documentadas caem exatamente aqui (IDOR em notas/mensagens, IDOR em perfil de usuário, e uma escalada vertical crítica via campo `role` aceito do cliente)</mark>.

A causa raiz, resumida antes de entrar em qualquer caso específico: <mark style="background: #fff3a3;">controle de acesso só é confiável quando a decisão "este usuário pode acessar ou alterar este objeto específico" é recalculada no servidor, a cada requisição, usando a identidade que vem da sessão — nunca um valor que vem do cliente</mark> (parâmetro, cookie não assinado, campo de formulário, header `Referer`). Qualquer checagem que confia em algo que o cliente pode reescrever é, por definição, controle de acesso quebrado. Todo o resto desta nota é essa frase aplicada a casos concretos.

## Escalação de privilégios, a definição-guarda-chuva

Antes de separar em vertical e horizontal, vale fixar a definição que cobre as duas: escalação de privilégios é a capacidade de realizar uma ação que não foi originalmente concebida a partir de um determinado perfil. A mecânica é sempre a mesma — agir fora do que o próprio perfil permite. O que muda de um caso para outro é contra quem, ou contra o quê, essa ação indevida é exercida. É essa pergunta — *o atacante termina agindo como outro usuário do mesmo nível, ou com um nível de privilégio que nunca deveria ter?* — que separa os dois escopos abaixo.

## Vertical vs. horizontal

## **Escalação horizontal** 
é o usuário A, de perfil X, acessando ou agindo como o usuário B, do mesmo perfil X. No código, isso quase sempre aparece como a ausência de um `WHERE owner_id = session.user_id` — o servidor busca o objeto pelo ID que veio na requisição e nunca confirma que quem está pedindo é o dono dele (ou tem permissão explícita). A CWE típica é a 639, Authorization Bypass Through User-Controlled Key. <mark style="background: #b3f0b3;">No meu pentest isso apareceu duas vezes: um aluno trocando o `id` em `/notas/<id>` e em `/mensagens/<message_id>` e lendo dados de outro aluno, e `/perfil/<user_id>` sendo enumerado sequencialmente (1, 2, 3…) para expor perfis de terceiros.</mark>

## **Escalação vertical** 
é o usuário A, de perfil X, realizando uma ação reservada a um perfil Y diferente — normalmente mais privilegiado. Aqui a falta não é de comparação de dono, é de *allowlist de campos*: o servidor faz bind direto do corpo da requisição num modelo que inclui campos sensíveis (`role`, `is_admin`, `balance`) sem filtrar o que um usuário comum tem permissão de alterar em si mesmo. A CWE típica é a 266, Incorrect Privilege Assignment. <mark style="background: #b3f0b3;">No pentest, isso foi um aluno enviando `role=admin` no corpo do POST de `/perfil/editar`, e a aplicação aceitando e atualizando a sessão com o papel elevado.</mark>

Vale entender por que a escalada vertical foi classificada como crítica enquanto os dois IDORs horizontais ficaram como altas, não críticas: a horizontal compromete confidencialidade de terceiros — grave, mas limitada ao escopo de dados que ela alcança. A vertical compromete a árvore de decisão inteira da aplicação: uma vez admin, o atacante herda acesso a todo IDOR, toda função administrativa e qualquer outro controle que dependa do papel. Não é uma falha isolada, é um multiplicador de todas as outras. É também por isso que "mass assignment" — aceitar campos não previstos num payload — ganhou uma CWE própria (915) em revisão de código, mesmo sendo, na raiz, só mais uma forma de controle de acesso quebrado.

Vale a pena reconstruir o caminho exato dos dois tipos, porque é o que aparece em retest. Para o IDOR horizontal (as vulnerabilidades V-06 e V-07 do pentest): autenticar normalmente como o próprio aluno, observar a URL de um recurso legítimo — `/notas/<id>` ou `/perfil/<user_id>` — e trocar esse identificador por um valor vizinho ou por uma sequência, sem tocar em cookie ou sessão. A resposta volta com dados de outro aluno porque o servidor busca o registro pelo ID recebido e nunca compara com `session['user_id']` antes de responder; rodar isso automatizado no Burp Intruder com um range numérico é o que transforma um bug pontual em vazamento de toda a base de usuários. A correção é comparar `objeto.dono_id` com `session['user_id']` (ou permissão explícita de admin) antes de responder, em toda rota que aceita identificador de objeto.

Para a escalada vertical (V-09): capturar num proxy a requisição legítima de auto-edição de perfil de um usuário comum, adicionar ao corpo um campo que não estava no formulário original — `role=admin` — e reenviar. A aplicação faz bind direto do payload no modelo de dados e grava o campo sem checar se o usuário tinha permissão de alterá-lo; ao atualizar a sessão, a conta passa a ter privilégio de administrador e herda tudo que vem junto com isso.

## IDOR: o mecanismo, não só o sintoma

IDOR (Insecure Direct Object Reference) <mark style="background: #ffb3b3;">não é "o ID está na URL" — IDs na URL são normais e necessários, é basicamente o que faz REST funcionar</mark>. <mark style="background: #fff3a3;">O bug é uma linha que *não existe*: a comparação entre o dono do recurso encontrado e o usuário da sessão.</mark> E a definição vale para qualquer ação sobre o objeto, não só leitura: da mesma forma que um `GET` pode devolver a nota de outro aluno, um `POST`, `PUT` ou `DELETE` pode editar ou apagar um recurso de outro usuário só trocando o ID no corpo da requisição, sem validar posse antes de executar.

O padrão vulnerável, no caso de leitura, é este:

```python
# Vulnerável — busca sem checar ownership
@app.route("/notas/<id>")
def ver_nota(id):
    nota = db.query("SELECT * FROM notas WHERE id = ?", id)
    return render(nota)   # nenhuma comparação com session['user_id']
```

E a correção é sempre a mesma linha extra:

```python
# Corrigido — ownership check obrigatório antes de responder
@app.route("/notas/<id>")
def ver_nota(id):
    nota = db.query("SELECT * FROM notas WHERE id = ?", id)
    if nota.aluno_id != session['user_id'] and not is_admin(session):
        abort(403)
    return render(nota)
```

Um erro comum é achar que a correção é "esconder o ID" — trocar IDs sequenciais por UUID. <mark style="background: #ffb3b3;">Isso aumenta o custo de enumeração, mas não elimina a falta de checagem</mark>; é segurança por obscuridade, o mesmo antipadrão que aparece na seção de acesso direto não autenticado, abaixo. Se algum outro canal vazar um UUID válido de outro usuário — uma API de listagem, um link compartilhado, outro endpoint que o exponha — o acesso direto ainda funciona, porque a causa raiz nunca foi tocada. A correção real é sempre a comparação explícita entre dono do recurso e usuário da sessão, em toda rota que aceita um identificador de objeto, inclusive em endpoints "secundários" como leitura de mensagem.

## Os lugares errados para confiar em controle de acesso

Em toda revisão de código, ou testando com o Burp Repeater, a pergunta útil é: "se eu remover ou editar isto num cliente HTTP cru, sem passar pela UI, a autorização ainda vale?" Existem quatro lugares clássicos onde essa pergunta revela que a resposta é não, em ordem crescente de sutileza:

1. **Validação client-side.** Esconder um botão "Excluir usuário" via CSS, ou checar permissão em JavaScript, não impede a requisição direta ao endpoint. <mark style="background: #ffb3b3;">JavaScript nunca é fronteira de confiança, é conveniência de UX.</mark>
2. **Header `Referer`.** Ele só indica de onde a requisição "diz" ter vindo. Navegadores podem omiti-lo por privacidade, e um atacante o define livremente em qualquer cliente HTTP raw ([[02 Protocolo HTTP|já visto como header de requisição]]). <mark style="background: #ffb3b3;">Nunca é prova de navegação, e muito menos de autorização.</mark>
3. **Cookie não assinado usado como flag de privilégio.** Se o servidor confia num cookie que o cliente edita livremente no DevTools, qualquer usuário vira admin trocando um valor de texto — o mesmo cookie cujos atributos (Secure, HttpOnly, SameSite) são detalhados em [[04 Gerenciamento de sessão]], mas aqui o problema não é como o cookie trafega, é confiar no **conteúdo** que ele carrega. Nomes que aparecem recorrentemente nesse papel:
   - `admin`
   - `isAdmin`
   - `isAuthenticated`
   - `control`
   - `allow`
   - `hasPrivilege` (e variações)
4. **Parâmetro de requisição usado como flag de privilégio** — o que realmente aconteceu no V-09, via `role=admin` no corpo do POST. A mesma lista de nomes candidatos do item 3 reaparece aqui de propósito: cookie e parâmetro são só dois canais de transporte diferentes para a mesma causa raiz.

O cliente nunca deveria poder declarar seu próprio nível de privilégio. A definição de papel tem que viver exclusivamente num fluxo administrativo controlado, nunca numa rota de auto-edição de perfil.

A correção formal para esse padrão (o que resolve o V-09): em qualquer rota de auto-edição, como `/perfil/editar`, fazer uma allowlist explícita dos campos que o próprio usuário pode alterar — nome, e-mail, senha — e descartar no servidor, mesmo que venham no payload, qualquer campo fora dessa lista, especialmente `role` ou `is_admin`. Não basta "não mostrar no formulário"; tem que ser ignorado no backend. Mudança de papel exige uma rota administrativa separada, que por sua vez revalida que quem está chamando já é admin — nunca confiar na sessão só porque ela "já diz que é admin agora": revalidar em toda rota sensível, não só na de entrada.

## Interface administrativa exposta e acesso direto não autenticado

Esses dois são categorias distintas de IDOR e de escalada — aqui não existe uma checagem de posse errada, existe *nenhuma* checagem de autenticação. Testam-se do mesmo jeito: pedir o recurso sem nenhum cookie de sessão. Se ele responde normalmente, ou se um fuzzing trivial de diretório (`ffuf`, `gobuster`) encontra o caminho, a única "proteção" era a URL ser difícil de adivinhar.

**Interface administrativa acessível externamente** é permitir que a interface de administração do sistema seja alcançável a partir da internet. Fica pior se, além de exposta, ela não tiver mecanismo de autenticação nenhum, contando só com a obscuridade da URL — um adversário sem privilégios pode simplesmente tentar inferir esse endereço por fuzzing. E mesmo quando existe alguma restrição de rede (allowlist de IP, VPN), é preciso lembrar que essas restrições podem falhar: restrição de rede não substitui autenticação e autorização próprias da interface administrativa, é uma camada extra, não a defesa em si.

**Acesso direto não autenticado** é acessar diretamente um recurso que deveria ser privado, sem passar por nenhuma checagem. Isso cobre tanto arquivos estáticos sem controle de acesso no servidor de arquivos — backups, includes de código-fonte, comprimidos, documentos, tipicamente em extensões como `.bkp`, `.inc`, `.zip`, `.tar.gz`, `.pdf`, `.png` — quanto rotas ou arquivos dinâmicos onde simplesmente esqueceram o decorator ou middleware de autenticação, mesmo que o resto da aplicação exija sessão normalmente. Nos dois casos, a única "proteção" real é a URL ser difícil de adivinhar, e um fuzzing de diretório trivial derruba isso.

## LFI e RFI: quando uma feature legítima se torna vulnerabilidade

Diferente de tudo visto até aqui, esse caso não é sobre confiar em algo que veio do cliente pra decidir autorização — é sobre uma funcionalidade legítima de linguagem virando vulnerabilidade porque um dos seus parâmetros passou a ser controlado pelo usuário.

`include`/`require` (PHP) — ou o equivalente de inclusão dinâmica de arquivo em qualquer linguagem — não é, por si só, um bug: é um **recurso legítimo**, usado o tempo todo para carregar módulos, templates, configurações. A analogia usada em aula pra fixar isso: <mark style="background: #b3d9ff;">"é como se você dissesse: eu vi uma bicicleta toda quebrada porque ela tem pedal — ela é quebrada porque o pedal quebrou, porque a coroa tá ruim, a corrente tá quebrada. Ter um pedal não é um problema."</mark> Ter um `include` no código não é o problema.

**Local File Inclusion (LFI)** só se torna uma vulnerabilidade real no momento em que o **caminho** do arquivo incluído é montado a partir de um dado controlado pelo usuário — por exemplo, concatenando um parâmetro `GET` direto no caminho do `include`, sem validação. É isso que abre a porta pra *path traversal* (`../../etc/passwd` e variações), permitindo ler ou, em alguns cenários, executar arquivos arbitrários do próprio servidor. Se o `include` usa um caminho **fixo**, hardcoded no código, não é LFI — mesmo que a função `include` esteja ali, o "caminho" nunca é uma variável que o atacante influencia.

**Remote File Inclusion (RFI)** é a variante remota: em vez de incluir um arquivo local, o `include` aceita uma URL externa, e o atacante hospeda o próprio código malicioso em outro servidor e faz a aplicação vulnerável "importar" e executar esse código de fora. O professor destaca que nunca viu essa capacidade (aceitar URL num `include`) habilitada por padrão em nenhum framework moderno — RFI depende de uma configuração incomum, hoje é bem mais raro que LFI.

Vale o mesmo aside que ele já fez pra SQL Injection, generalizado: <mark style="background: #fff3a3;">o problema nunca é a feature em si (SQL, `include`) — é permitir que um dado controlado pelo usuário influencie indevidamente onde/como essa feature é usada.</mark> "SQL não é vulnerabilidade, é uma linguagem de consulta"; da mesma forma, `include` não é vulnerabilidade, é um recurso de linguagem — o bug está sempre na ausência de validação do dado que chega até ele.

## Gerenciamento ineficaz de perfis de acesso: a causa raiz, nomeada

Tudo que veio antes — validação no cliente, Referer, cookie, parâmetro, IDOR, interface exposta — são manifestações concretas de um problema de design mais amplo, e vale ter a definição exata guardada: dizemos que o gerenciamento de perfis de acesso está falho quando um usuário é capaz de realizar uma escalação de privilégios na aplicação.

Ou seja, a escalação de privilégios não é uma categoria isolada de bug — é o sintoma observável de que o desenho dos perfis de acesso (quem pode fazer o quê, onde essa regra é definida, e onde ela é verificada) tem uma falha estrutural. <mark style="background: #fff3a3;">Todo IDOR, toda validação que confia em client-side, Referer, cookie ou parâmetro, e toda interface administrativa mal exposta são, sob esse enquadramento, formas diferentes do mesmo problema de gerenciamento de perfis malfeito — não bugs desconectados entre si.</mark> Isso é o que torna essa seção o fechamento natural da aula: se a pergunta for "por que o controle de acesso falhou aqui", a resposta de nível mais alto é sempre esta.

## Mitigação

A mitigação, no fim, é uma regra só, repetida em cada seção acima com uma cara diferente: a decisão de autorização é recalculada no servidor, a cada requisição, a partir da identidade da sessão — nunca a partir de algo que o cliente enviou ou de uma verificação que só existe na interface. Isso significa, na prática:

- **Ownership check** em toda rota que recebe identificador de objeto.
- **Allowlist de campos editáveis** em toda rota de auto-edição, com qualquer campo de privilégio descartado no backend mesmo que venha no payload.
- **Nenhuma decisão de acesso apoiada** em Referer, cookie não assinado ou parâmetro de requisição.
- **Autenticação e autorização explícitas** em toda interface administrativa, independente de a URL parecer secreta.
- **Revalidação em cada rota sensível**, nunca confiança em um estado "herdado" da sessão.

"Autenticado" prova identidade uma vez; "autorizado" precisa ser reconfirmado sempre.

---

A referência que formaliza os dois princípios usados aqui — *deny by default* e *revalidar em toda requisição* — é o [OWASP Authorization Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html), complementado pelo [Insecure Direct Object Reference Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Insecure_Direct_Object_Reference_Prevention_Cheat_Sheet.html). Leitura básica indicada nos slides: *The Web Application Hacker's Handbook*, 2ª edição (Stuttard e Pinto), capítulo 8.

Quatro labs do PortSwigger, cada um mapeando para um tópico diferente desta nota:
- [Unprotected admin functionality](https://portswigger.net/web-security/access-control/lab-unprotected-admin-functionality) — interface administrativa sem nenhuma autenticação, só obscuridade de URL.
- [Unprotected admin functionality with unpredictable URL](https://portswigger.net/web-security/access-control/lab-unprotected-admin-functionality-with-unpredictable-url) — mesma falha, mostrando que uma URL "imprevisível" ainda cai para fuzzing ou vazamento por outro canal.
- [User role controlled by request parameter](https://portswigger.net/web-security/access-control/lab-user-role-controlled-by-request-parameter) — escalada vertical via parâmetro de papel controlado pelo cliente, o padrão exato do V-09.
- [User ID controlled by request parameter](https://portswigger.net/web-security/access-control/lab-user-id-controlled-by-request-parameter) — IDOR horizontal via parâmetro de ID controlado pelo cliente, o padrão exato do V-06/V-07.

---
**Próxima:** [[07 XSS]]
