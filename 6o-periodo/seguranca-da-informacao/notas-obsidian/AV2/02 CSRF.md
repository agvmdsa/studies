**Anterior:** [[01 SQL Injection]]

# CSRF

*Fontes: slide 0x08 ("Cross-Site Request Forgery, aka Session Riding", 30 slides) e material externo, sempre rotulado à parte — não há transcrição de aula para este tópico nesta turma. Diferente do slide de SQLi, este é bem detalhado: tem um walkthrough completo, passo a passo, de ataque e de correção. O material externo usado aqui é uma síntese própria do usuário (`AV1/CSRF e CORS.md`), um achado do pentest pessoal no AcademiPortal, e um artigo do blog Tempest/SideChannel.*

## Definição

<mark style="background: #fff3a3;">CSRF (Cross-Site Request Forgery) é um ataque em que um adversário faz o navegador de uma vítima autenticada executar uma requisição sem o consentimento dela, aproveitando-se da confiança que a aplicação deposita naquele navegador.</mark> A causa raiz, por contraste com XSS (ver [[07 XSS]]): no CSRF é o *servidor* que confia cegamente no *navegador* — ele assume que qualquer requisição chegando com o cookie de sessão certo foi disparada intencionalmente pelo usuário dono daquela sessão.

## Mecanismo, passo a passo

O slide monta o cenário com dois sites abertos ao mesmo tempo no navegador da vítima: `theffz.net` (a aplicação alvo, onde ela está autenticada, com um cookie de sessão válido) e `evil.com` (o site do atacante). O caminho do ataque:

1. A vítima está autenticada em `theffz.net` — o navegador já guarda o cookie de sessão dela.
2. A vítima acessa `evil.com` (por um link, um anúncio, qualquer pretexto).
3. A página de `evil.com` contém um formulário (visível ou escondido) que aponta para uma ação sensível de `theffz.net` — no exemplo do slide, uma transferência de valor — e se autossubmete via JavaScript assim que a página carrega.
4. <mark style="background: #fff3a3;">O navegador da vítima monta a requisição para theffz.net e, como o destino da requisição é esse domínio (não importa de onde a página que a disparou veio), anexa automaticamente o cookie de sessão daquele domínio.</mark> É esse comportamento padrão do navegador — anexar cookie pelo domínio de destino, não pela origem de quem iniciou a requisição — que o CSRF explora.
5. `theffz.net` recebe uma requisição com um cookie de sessão válido, não tem como diferenciar isso de uma ação legítima, e executa a transferência.

<mark style="background: #ffb3b3;">Ponto que a pergunta do próprio slide força a perceber: o atacante nunca vê a resposta dessa requisição forjada — a Same-Origin Policy impede que o JavaScript de evil.com leia o conteúdo vindo de theffz.net. O CSRF "clássico" é cego por construção: ele dispara a ação, mas não confirma nem lê o resultado.</mark>

## GET vs. POST

A forma de disparar a requisição forjada muda conforme o verbo HTTP que a ação sensível espera (ponto do material externo, não do slide):

- **GET**: o mais simples — basta uma tag de carregamento automático (`<img src="...">`, por exemplo) apontando para a URL da ação. Não exige nenhuma interação da vítima nem JavaScript.
- **POST**: exige montar um formulário (geralmente oculto) e disparar o envio via JavaScript assim que a página carrega — é o modelo do slide.

<mark style="background: #d9d9d9;">Material externo: navegadores modernos usam o atributo SameSite=Lax por padrão nos cookies, o que já impede o envio automático do cookie de sessão em requisições POST disparadas de outra origem — mitigando boa parte do CSRF via POST mesmo sem nenhuma defesa adicional da aplicação. Esse padrão não existia na época em que o ataque ficou famoso, e ainda assim algumas variações de CSRF via GET, em navegação de nível superior (o usuário sendo redirecionado, não um recurso carregado em segundo plano), continuam possíveis mesmo com Lax.</mark>

## Como corrigir: token anti-CSRF

A correção que o slide desenvolve em detalhe é o token sincronizado (synchronizer token):

1. Ao servir o formulário da ação sensível, a aplicação gera um token (um valor imprevisível) e inclui como campo escondido no HTML.
2. O formulário forjado do atacante não tem como incluir esse token, porque ele não consegue *ler* a página legítima de `theffz.net` para descobrir o valor — de novo, a Same-Origin Policy barra isso.
3. Ao processar a submissão, a aplicação confere se o token recebido bate com o esperado para aquela sessão/página. Se bater, executa a ação; se não bater (ou faltar), rejeita.

<mark style="background: #fff3a3;">O token resolve exatamente o que o cookie sozinho não resolve: o cookie prova "esse navegador tem uma sessão válida", mas não prova "o dono dessa sessão quis fazer essa ação agora". O token, por ser gerado pela própria página e inacessível a quem não pode lê-la, amarra a submissão à intenção.</mark>

Duas variantes, com um trade-off:

- **Per-session token**: um único token vale pela sessão inteira. Mais simples, mas se vazar uma vez (por exemplo, por um log ou outra falha), serve para repetir o ataque até a sessão expirar.
- **Per-page/per-request token**: um token novo a cada carregamento de formulário. Mais robusto, porque reduz a janela de reaproveitamento de um token vazado — mas só funciona se cada token for mesmo de uso único.

## Por que JavaScript não contorna isso por padrão: CORS

O próprio slide levanta a pergunta: e se, em vez de só submeter um formulário cego, o atacante usasse JavaScript para primeiro *ler* o token (abrindo a página legítima, lendo o campo escondido) e só depois montar a requisição com o token certo? <mark style="background: #fff3a3;">Por padrão, isso não é possível — a Same-Origin Policy bloqueia um script de uma origem ler a resposta de uma requisição para outra origem. Só passa a ser possível se a própria aplicação alvo flexibilizar essa política via CORS (Cross-Origin Resource Sharing), permitindo explicitamente que o site do atacante leia essa resposta.</mark>

<mark style="background: #ffb3b3;">Pegadinha comum: CSRF e CORS não resolvem o mesmo problema. CSRF é sobre impedir a execução de uma ação sem consentimento; CORS é uma política do navegador sobre permitir ou não a leitura de dados entre origens diferentes. Uma aplicação pode ter CORS corretamente restrito e ainda assim ser vulnerável a CSRF (a ação é disparada sem que o atacante precise ler nada) — e, inversamente, um CORS mal configurado pode ser o que abre a porta para o JavaScript do atacante ler um token anti-CSRF e quebrar essa defesa.</mark>

## Defesas que parecem funcionar mas não funcionam

Do material externo (Tempest/SideChannel), uma lista de "correções" comuns que não resolvem o problema:

- Criar um cookie chamado "anti-CSRF": não faz sentido — o ataque já usa exatamente os cookies legítimos da vítima; um cookie a mais também seria enviado automaticamente.
- Exigir múltiplos passos para concluir a ação: não impede um script (ou uma sequência de requisições forjadas) de simplesmente repetir cada passo.
- Validar o token só em requisições POST, deixando GET de fora: a mesma ação disparada via GET continua vulnerável.
- Token não amarrado à sessão do usuário (vem de um pool global): o atacante pode usar o próprio token válido dele para forjar uma ação na conta de outra pessoa.
- Token reutilizável ou previsível: anula a vantagem do token, que depende de ser um segredo de uso único e imprevisível.

## Relação com XSS

Como já registrado em [[07 XSS]]: <mark style="background: #ffb3b3;">se a aplicação tem uma falha de XSS, a defesa de token anti-CSRF cai inteira — o script injetado roda dentro da própria origem legítima, lê o token direto do DOM (mesmo que seja per-page) e monta a requisição completa via fetch(), já com o token certo.</mark> A premissa do token (o atacante não consegue ler a página) deixa de valer assim que existe XSS. Essa seção não repete a comparação técnica completa entre os dois — ela já está em [[07 XSS]], incluindo os dois itens de prova reais que testam exatamente essa relação.

**Achado real (pentest próprio, AcademiPortal):** a vulnerabilidade V-05 documentou ausência de token CSRF em formulários sensíveis (avisos, mensagens, perfil, lançamento de notas, upload) — CWE-352, severidade alta, por permitir execução de ações autenticadas sem consentimento da vítima e por facilitar o encadeamento com XSS.

## Onde isso já caiu

**AV1 2025.2, Q6 (escolha única — questão pulada no material consultado, sem gabarito registrado).** Alternativas candidatas, pela formulação geral do padrão de prova: afirmações que usam termos absolutos ("impede completamente", "depende exclusivamente", "só pode ocorrer") tendem a ser as falsas — por exemplo, "o uso de cookies com a flag HttpOnly impede completamente ataques de CSRF" é falso (HttpOnly protege contra leitura via JavaScript/XSS, não contra o navegador enviar o cookie automaticamente numa requisição cross-site). <mark style="background: #d9d9d9;">Sem gabarito oficial consultado para esta questão específica — tratar como leitura de padrão, não como veredito confirmado.</mark>

**AV1 2026.1, Q3 (V/F, respostas registradas no material).**
- 1) "Para que um ataque CSRF seja viável, normalmente a vítima precisa estar autenticada na aplicação alvo" → **V**.
- 2) "O navegador pode enviar automaticamente cookies de sessão em uma requisição CSRF se a política de cookies permitir" → **V** — a ressalva "se a política de cookies permitir" está ligada ao SameSite, acima.
- 3) "CSRF ocorre quando um atacante induz o navegador da vítima a enviar uma requisição autenticada para uma aplicação alvo sem intenção da vítima" → **V**.
- 4) "CSRF explora a confiança da aplicação no navegador autenticado da vítima" → **V**.
- 5) "CSRF depende da capacidade do atacante de ler a resposta da requisição forjada" → **F**: é exatamente o oposto — o CSRF clássico é cego, não lê a resposta (ver "Mecanismo, passo a passo" acima).

**Ver também [[07 XSS]]**, seção "XSS vs. CSRF", para AV1 2023.1 Q07 ("tudo que é possível com XSS é possível com CSRF?" — não, não é via de mão dupla) e AV1 2024.1 Q04 ("XSS e CSRF têm a mesma causa raiz" — falso, gabarito oficial).

---
**Próxima:** [[03 Memory Corruption, Pilha e x86]]
