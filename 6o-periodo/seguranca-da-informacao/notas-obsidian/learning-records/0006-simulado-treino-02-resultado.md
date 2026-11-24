# Treino 02 completo: 4,60/10 — gaps reais em MFA (risco), superadmin e log de tokens

Usuário completou o `simulado-treino-02-aulas-01-06.html` (27/09/2026). Acertou cheio Q02 (HTTP redirects 301/302/307/308), Q05 (cookie Domain/Path), Q08 (evolução de armazenamento de senha). Zerou Q06 e Q09 por 1 afirmação errada cada (regra V/F: qualquer erro zera a questão inteira, mesmo acertando as outras 4).

## Gaps conceituais reais (não é só pressa de tempo)

**Q07 — MFA reduz impacto, não probabilidade (05 Autenticação).** Respondeu C ("MFA reduz a probabilidade de sucesso da força bruta no login, mas não afeta o impacto") quando o correto é A ("MFA não reduz a probabilidade... reduz o impacto, adicionando uma barreira posterior"). Essa é EXATAMENTE a inversão que o professor gasta tempo desmontando em aula com os cenários C1/C2/C3 (ver `transcripts/raw/0005-aula-1709-enumeracao-risco-logout-senha-recuperacao.md`): risco = probabilidade × impacto, e MFA não interfere na etapa de força bruta em si — ele intercepta DEPOIS, reduzindo o impacto de um login comprometido. Essa era a primeira vez que esse ângulo específico apareceu num dos treinos (o Treino 01 testou MFA por um ângulo ligeiramente diferente que não expôs esse erro) — vale reler a seção de risco/MFA da nota `05 Autenticação.md` com atenção.

**Q09, item C — superadmin não é escalação indevida (06 Controle de acesso).** Marcou V pra "um superadministrador capaz de impersonar qualquer outro usuário, por design documentado, é um exemplo de escalação de privilégio indevida" — o correto é F. O professor foi explícito na aula de 22/09 (`transcripts/raw/0006-...md`): esse é um caso de **exceção deliberada e documentada** do sistema, não uma falha de controle de acesso. Vale reler a seção "usuário superadmin" da nota 06.

**Q06, item B — log de token "seguro se restrito à equipe interna" é falso (04 Gerenciamento de sessão).** Marcou V pra essa afirmação; o correto é F. O ponto da aula (anedota do SOC terceirizado, "você loga no Itaú e o cara do help desk tem acesso ao seu token?") não é "restrinja quem acessa o log" — é que **qualquer parte adicional com acesso ao log já é superfície de vazamento**, então o ideal é nunca colocar token de sessão em log, ponto final, independente de quem tem acesso administrativo ao servidor depois.

## Blancos concentrados em Cripto e no fim da prova — investigar se é lacuna ou pressa

Q03 (ECB/nonce/cifra de fluxo) ficou com 3 de 5 itens em branco, e Q04 (DH vs RSA, logaritmo discreto vs fatoração) ficou **inteiramente em branco**. Como esses são os itens 3 e 4 de 10 (não estão no fim da prova), branco total em Q04 sugere mais incerteza genuína sobre a distinção DH/RSA do que corrida contra o tempo. Já Q10 (CDN/S3/escala, 3 de 5 itens em branco) está na última posição — mais plausível que seja pressa de tempo. **Recomendação:** fazer o Treino 01 ou 03 de novo focando só nessas duas áreas (DH vs RSA, e CDN/S3/escala) pra separar lacuna real de pressa, igual foi feito no workspace de Análise de Algoritmos depois do primeiro simulado.

## Acertos que confirmam domínio sólido

301/302/307/308 (preservação de método/corpo), atributos Domain/Path de cookie, e a evolução de armazenamento de senha (texto plano → hash com sal) — sem hesitação, sem erro. Não precisa revisar esses três de novo por agora.
