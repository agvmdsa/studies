# Motivação e panorama

A disciplina parte do pressuposto de que eu já sei explorar coisa na prática — já fiz XSS e SQLi no PortSwigger Web Security Academy, já zerei níveis de microcorruption, já escrevi relatório de pentest com várias vulnerabilidades. O que falta é o vocabulário formal: CVE, CWE, CVSS, KEV, tríade CIA. São os termos que aparecem em prova e em relatório profissional de verdade, pra nomear com precisão o que eu já sei fazer.

## O que significa "seguro"

Primeiro precisa desconstruir a palavra "segurança". A definição genérica (tipo Wikipédia) é "conjunto de medidas visando à proteção de riscos, perigos ou perdas a pessoas ou coisas" — ampla demais pra ser útil sozinha. O slide provoca com uma pergunta: o que é mais seguro, um caixa eletrônico (ATM) ou um app de internet banking? Não tem resposta certa sem perguntar antes "seguro contra o quê?" — segurança nunca é absoluta, é sempre relativa a uma ameaça específica que se está tentando neutralizar.

Daí a definição que o curso de fato usa: **software seguro** é aquele que "<mark style="background: #fff3a3;">oferece garantias racionais de que certos eventos indesejados específicos não irão ocorrer</mark>." A definição não promete ausência de risco — promete garantia racional contra eventos *específicos*, previamente definidos, não contra "tudo que pode dar errado".

E o escopo do curso é explícito: é segurança contra **omissões técnicas** — falhas do próprio software. Não entra segurança física (cadeado, câmera), processual (política interna) ou engenharia social isolada, embora esses domínios se cruzem na prática de um pentest real. Essas omissões técnicas se materializam como um tipo específico de bug: a vulnerabilidade de segurança.

> [!tip] Pegadinha de prova
> Se a questão perguntar "isso é seguro?" sem qualificar contra o quê, a resposta certa é sempre "depende da ameaça" — segurança é sempre relativa, nunca absoluta.

## Bug, vulnerabilidade, exploit, 0-day

A definição de vulnerabilidade que o curso usa vem de Dowd, McDonald e Schuh, *The Art of Software Security Assessment*:

> "No contexto de segurança de software, <mark style="background: #b3d9ff;">vulnerabilidades são tipos específicos de falhas ou descuidos em uma parte do software que permitem a um atacante realizar algo malicioso</mark> — expor ou alterar informações sensíveis, quebrar ou destruir um kevsistema, ou tomar controle de um sistema ou programa de computador."

Isso monta uma cadeia conceitual que a prova cobra com precisão:

- **Bug** — <mark style="background: #fff3a3;">qualquer defeito de software, com ou sem implicação de segurança</mark>.
- **Vulnerabilidade** — <mark style="background: #fff3a3;">um bug específico que quebra uma garantia de segurança</mark> (confidencialidade, integridade ou disponibilidade — a tríade CIA, detalhada mais abaixo).
- **Exploit** — <mark style="background: #fff3a3;">os passos ou código, manual ou automatizado, que tira proveito de uma vulnerabilidade pra obter uma vantagem concreta</mark>: acesso não autorizado, execução de código, negação de serviço.
- **Zero-day (0day)** — <mark style="background: #fff3a3;">uma vulnerabilidade que o fabricante ainda não conhece no momento em que é descoberta</mark> (e, com frequência, já está sendo explorada).

Um SQLi que eu encontro num lab é a vulnerabilidade. O payload `' UNION SELECT ...` que escrevo pra extrair dados é o exploit. <mark style="background: #ffb3b3;">A distinção importa porque uma vulnerabilidade pode existir por anos sem exploit público — e o inverso também acontece: um exploit público circulando sem que o fabricante tenha reconhecido a falha.</mark>

> [!warning] Pegadinha de prova
> "Vulnerabilidade" e "exploit" não são sinônimos, mesmo aparecendo sempre juntos. A prova costuma testar exatamente essa independência entre os dois — um pode existir sem o outro.

## A anatomia de uma vulnerabilidade catalogada

O catálogo CVE (Common Vulnerabilities and Exposures) sozinho já passa de **353 mil** entradas (contagem do slide 2026.2 — o número sobe todo dia). Ninguém memoriza CVE individual; o que vale aprender é a estrutura fixa de campos que qualquer entrada desse catálogo segue.

O exemplo real usado no slide é a <mark style="background: #b3f0b3;">CVE-2023-24684: uma SQL injection no parâmetro `EID` do ChurchCRM, em `GetText.php?EID=VALOR`</mark>. Passando pelos campos — definição geral primeiro, valor específico desse exemplo depois:

- **CVE** — identificador único que rastreia *esta instância específica* de vulnerabilidade entre bases de dados, scanners e relatórios; é a "chave primária" do catálogo. *Neste exemplo:* `CVE-2023-24684`.
- **Nome** — rótulo de marketing, só existe pras vulnerabilidades excepcionalmente impactantes ou ubíquas (Heartbleed, Log4Shell); a grande maioria das CVEs não recebe nome nenhum — não é um campo obrigatório. *Neste exemplo:* nenhum nome atribuído.
- **Descrição** — resumo textual, em prosa, do que a falha é e onde ela ocorre no software. *Neste exemplo:* "ChurchCRM v4.5.3 and below was discovered to contain a SQL injection vulnerability via the EID parameter at GetText.php."
- **CVSS** — nota padronizada de severidade *técnica* (0 a 10), calculada a partir de 8 métricas explícitas (detalhado na seção seguinte) — não é uma opinião, é a soma de escolhas discretas sobre como a falha pode ser explorada. *Neste exemplo:* 7.2 (alta).
- **Datas** — quando a entrada foi publicada no catálogo, e a última vez que foi atualizada (uma atualização pode significar reclassificação de severidade, correção de descrição, ou nova informação de exploração). *Neste exemplo:* publicada 09/02/2023, atualizada 02/08/2024.
- **Software vulnerável** — qual produto, e quais versões exatas, são afetados — o que delimita quem precisa se preocupar com aquela CVE. *Neste exemplo:* ChurchCRM 4.5.3 e versões anteriores.
- **CWE** — categoria da causa raiz que esta CVE compartilha com milhares de outras (distinção detalhada abaixo). *Neste exemplo:* CWE-89 (SQL Injection).
- **Ponto vulnerável** — o local exato (endpoint, parâmetro, função) onde o dado perigoso entra no sistema. *Neste exemplo:* `GetText.php?EID=VALOR`.
- **Como corrigir** — a orientação de remediação — pode ser "atualize para a versão X", uma mudança específica de configuração, ou um patch. *Neste exemplo:* atualizar para uma versão não vulnerável do ChurchCRM.
- **Possui exploit público?** — campo booleano: existe, documentado publicamente, um exploit funcional pra essa falha? (Não confundir com o KEV abaixo — isso aqui é sobre o exploit *existir*, não sobre estar sendo *usado* ativamente.) *Neste exemplo:* sim, há uma [issue no GitHub](https://github.com/ChurchCRM/CRM/issues/6440) (#6440) documentando.
- **KEV** — presença no catálogo de exploração ativa **confirmada** da CISA — ou seja, evidência real de que essa falha específica já foi usada em ataques de verdade, não só uma possibilidade teórica. *Neste exemplo:* não, esta CVE não está no catálogo KEV.

O ponto chave é que **<mark style="background: #fff3a3;">CVE e CWE respondem perguntas diferentes</mark>**: CVE identifica *esta* falha específica, nesta versão, deste software — é a instância. CWE identifica *o padrão de causa raiz* que ela compartilha com milhares de outras CVEs — é a categoria. Um bom relatório de pentest cita os dois: o CWE é o que permite ao time de dev consertar a classe inteira do problema, não só a instância relatada.

### O vetor CVSS

O CVSS v3.1 não é um número que cai do céu — é a soma de 8 métricas explícitas, cada uma codificada como uma letra num vetor de string:

- **Attack Vector** — rede / adjacente / local / físico.
- **Attack Complexity** — baixa / alta.
- **Privileges Required** — nenhum / baixo / alto.
- **User Interaction** — nenhuma / necessária.
- **Scope** — inalterado / alterado.
- **Confidencialidade** (impacto) — nenhum / baixo / alto.
- **Integridade** (impacto) — nenhum / baixo / alto.
- **Disponibilidade** (impacto) — nenhum / baixo / alto.

A calculadora oficial do FIRST.org agrega essas 8 escolhas discretas numa nota final — não precisa saber fazer a conta de cabeça, só ler o vetor.

O vetor da CVE-2023-24684 é `AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:N`: explorável pela rede, baixa complexidade, sem privilégio nem interação necessários, escopo inalterado, impacto alto em confidencialidade e integridade, nenhum em disponibilidade. Essa combinação dá 7.2 (alta) — mesmo sem tocar em disponibilidade nenhuma, o que já é um sinal de que essa é a assinatura típica de uma SQL injection não autenticada.

> [!warning] Pegadinha de prova
> CVSS mede gravidade técnica isolada, não risco real do ambiente. Um CVSS 9.8 num serviço interno sem exposição à internet e sem dados sensíveis pode ser menos urgente que um CVSS 6.5 que já está sendo explorado ativamente (presente no [catálogo KEV da CISA](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)) num sistema de borda. Priorização de patch usa CVSS + KEV + contexto de exposição, nunca CVSS sozinho — CVSS é risco potencial, KEV é risco materializado, e por isso um item no KEV pode pesar mais que um CVE com CVSS 9.8 fora do KEV.

## Tríade CIA

Toda vulnerabilidade se encaixa numa (ou mais) das três garantias da tríade CIA — é o critério que a prova usa pra perguntar "que garantia essa falha quebra?":

- **Confidencialidade** — dados só acessíveis por quem tem autorização. No meu próprio pentest: <mark style="background: #b3f0b3;">um IDOR expondo a fatura de outro usuário, ou um XSS roubando cookie de sessão</mark>.
- **Integridade** — dados não são alterados sem detecção por quem não tem autorização. Exemplo: <mark style="background: #b3f0b3;">CSRF forçando uma transferência ou troca de e-mail sem consentimento da vítima</mark>.
- **Disponibilidade** — o sistema continua acessível a usuário legítimo. Exemplo: ausência de rate limiting permitindo esgotar recursos (brute force também é, secundariamente, um ataque de disponibilidade contra a conta-alvo).

Regra rápida pra prova: <mark style="background: #fff3a3;">"vazou dado" → confidencialidade; "alterou dado sem autorização" → integridade; "sistema caiu ou parou de responder" → disponibilidade.</mark>

## Os princípios que voltam em toda aula daqui pra frente

Depois da tríade vêm os princípios arquiteturais — os "porquês" por trás de quase toda falha que vou estudar daqui pra frente. Quando a prova pede pra "explicar por que" uma falha existe (não só descrever ela), a resposta esperada quase sempre cita um destes princípios sendo violado:

- **Diminua a superfície de ataque** — cada endpoint, parâmetro ou funcionalidade exposta é uma hipótese de vulnerabilidade a menos testar. Upload arbitrário de arquivo é superfície; removê-lo quando não é necessário elimina a classe de vulnerabilidade inteira.
- **Privilégio mínimo** — a causa raiz por trás de toda escalada de privilégio: usuário ou processo deve ter exatamente a permissão necessária, nunca mais.
- **Defesa em camadas** — validação de input + WAF + least privilege + logging <mark style="background: #ffb3b3;">não são redundantes entre si, são independentes</mark>; se uma camada falha, as outras seguram.
- **Não confie só em obscuridade** — esconder como o sistema funciona não é, por si só, um controle de segurança. É o [Princípio de Kerckhoffs](https://en.wikipedia.org/wiki/Kerckhoffs%27s_principle), que reaparece na lição de [[03 Criptografia e HTTPS]]. Obscuridade pode ser uma camada extra, nunca a única.
- **Habilite segurança por padrão** — a configuração default deve já ser a segura. Exemplo já visto na lição de [[04 Gerenciamento de sessão]]: navegador hoje trata cookie como `SameSite=Lax` por padrão quando o atributo não é especificado.
- **Avalie relação de confiança / negue por padrão** — assuma que todo input é hostil, que sistema upstream pode estar mentindo (um header como `X-Forwarded-For` pode ser forjado por qualquer cliente — ver [[02 Protocolo HTTP]]) e que a ausência explícita de uma regra de permissão deve significar negação.

> [!tip] Isso já apareceu no meu próprio pentest
> Path traversal e upload arbitrário são falha de "superfície de ataque mal controlada". IDOR e escalada de privilégio são falha de "privilégio mínimo" (ver [[06 Controle de acesso]]). Reset de senha inseguro geralmente quebra porque uma única camada — o token — falhou sem nenhuma verificação adicional: exatamente a ausência de defesa em profundidade.

O capítulo 1 de Dowd, McDonald & Schuh é a fonte primária dessa aula, mas o slide também cita como leitura complementar *Reflections on Trusting Trust* do Ken Thompson, *The Conscience of a Hacker* (The Mentor, Phrack #7) e *Security Engineering* do Ross Anderson (caps. 1–2) — vale ler se sobrar tempo, principalmente o texto do Ken Thompson.

---
**Próxima:** [[02 Protocolo HTTP]]
