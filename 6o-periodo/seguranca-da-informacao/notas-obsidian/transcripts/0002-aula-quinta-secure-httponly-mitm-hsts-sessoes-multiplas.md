# Transcrição — "Aula quinta": correção do session fixation, Secure/HttpOnly, MITM/ARP spoofing, HSTS, sessões múltiplas

Transcrição bruta (fala do professor), colada pelo usuário em 2026-09-14, continuação direta da transcrição 0001. Cobre a demonstração prática da correção de session fixation, os atributos **Secure** e **HttpOnly**, uma explicação detalhada de **ARP spoofing / MITM / SSL stripping**, o mecanismo **HSTS (RFC 6797)** com demo prática, os riscos de **token na URL/logs**, e a política de **múltiplas sessões simultâneas** (exemplo Netflix).

## Pontos-chave extraídos

### Correção de session fixation (recapitulação)
- O nome "session fixation" é enganoso — não é sobre "fixar" um valor externamente, é sobre a aplicação **não regenerar o token de sessão** na transição não-autenticado → autenticado. Solução: `session_regenerate_id()` (ou equivalente) imediatamente após autenticar com sucesso. Demonstrado nos labs `lab03-manutencao-do-estado` (bug) vs `lab06-session-fixation` (correção).

### Atributo Path (revisão)
- Cookie com `Path=/app/01` só é enviado em requisições cujo caminho começa com `/app/01`; requisição para `/app/02` não recebe o cookie. Independente do `Domain`.

### Atributo Secure
- Cookie só é enviado em requisições HTTPS. Importante mesmo que a aplicação seja "100% HTTPS": um MITM pode **forçar** o browser a fazer uma requisição HTTP para o mesmo domínio (ex.: injetando um recurso `<img src="http://dominio/...">` numa resposta interceptada), e sem a flag `Secure` o cookie vazaria nessa requisição HTTP forjada. Demonstrado no lab de atributos (`Cook Secure` só aparece nas dev tools quando acessado via HTTPS, não via HTTP).

### Atributo HttpOnly
- Cookie fica inacessível para mecanismos client-side (JavaScript via `document.cookie`), mas continua sendo enviado normalmente em requisições HTTP(S) pelo browser. É proteção contra roubo de cookie via **XSS**, não contra transporte inseguro (isso é papel do `Secure`). Demonstrado: `document.cookie` retorna vazio para o cookie marcado `HttpOnly`, mas o cookie sem essa flag aparece normalmente.
- Nomenclatura confunde alunos na prova: "HttpOnly" parece dizer respeito a HTTP vs HTTPS, mas na verdade é sobre client-side JS vs. requisições HTTP.

### ARP Spoofing / Man-in-the-Middle (explicação técnica detalhada)
- Contexto: rede local, resolução de IP→MAC via protocolo **ARP** (Address Resolution Protocol), sem nenhuma autenticação/criptografia embutida no protocolo.
- Ataque: atacante na rede local responde a requisições ARP (ou faz broadcast não solicitado — "gratuitous ARP") afirmando falsamente ser o dono do IP do gateway, fazendo vítimas encaminharem tráfego para ele em vez do gateway real (**ARP spoofing / ARP poisoning**). Não há correção de protocolo — mitigação só via configuração manual/estática do MAC do gateway na máquina, ou segmentação/isolamento de rede (ex.: "client isolation" em Wi-Fi corporativo).
- O atacante, posicionado no meio, pode terminar a conexão TLS ele mesmo (agindo como o servidor perante a vítima) SE a vítima aceitar conexões HTTP simples — ele não precisa "quebrar" TLS, só evitar que ele exista naquele trecho específico da comunicação.
- Tráfego 100% HTTPS legítimo: o atacante no meio vê que há tráfego mas não consegue interpretar o conteúdo (está cifrado abaixo da camada onde ele atua). Tráfego HTTP: o atacante vê e pode **alterar** a requisição/resposta livremente, pois não há garantia de integridade nem confidencialidade no protocolo.

### SSL Stripping
- Técnica em que o MITM intercepta o redirecionamento inicial HTTP→HTTPS (comum quando o usuário digita a URL sem `https://`) e nunca deixa a vítima migrar de fato para HTTPS — ele conversa em HTTPS com o servidor real e em HTTP (não cifrado) com a vítima, retransmitindo/traduzindo o conteúdo. A vítima nunca percebe porque a maior parte da navegação "parece" funcionar.
- Também é possível o MITM forçar uma navegação legítima em HTTPS a fazer uma sub-requisição HTTP (ex.: para buscar uma imagem), interceptar essa sub-requisição, e usar isso como vetor de roubo de cookie — daí a importância do atributo `Secure` mesmo em aplicações "só HTTPS" (ver acima).

### HSTS — explicação e demo detalhada (RFC 6797)
- Cabeçalho **`Strict-Transport-Security`**. Dois atributos:
  - `max-age` (obrigatório): tempo em segundos que o browser deve lembrar que aquele domínio só aceita HTTPS.
  - `includeSubDomains` (opcional): estende a regra para todos os subdomínios.
- Valor de exemplo usado em aula: `max-age=31536000` (= 365 dias: 31536000 / 60 / 60 / 24 = 365).
- **Boa prática operacional citada pelo professor**: ao configurar HSTS pela primeira vez, começar com `max-age` curto (ex.: 1 dia) e ir aumentando gradualmente a cada deploy bem-sucedido — porque se algo quebrar no HTTPS depois de setar um `max-age` longo, os usuários ficam "trancados para fora" (sem fallback para HTTP) até o valor expirar. Analogia usada: partida elétrica de moto — é uma conveniência, mas se você depender só dela e ela falhar, fica na mão; melhor ainda ter o pedal (fallback) disponível no início.
- **Demo prática**: acessando `http://vumbank.store/lab16-hsts/` no browser, mesmo digitando explicitamente `http://`, o browser reescreve automaticamente para `https://` — comportamento visível no DevTools como "Request to HTTPS" (redirecionamento client-side, sem nem chegar a sair uma requisição HTTP real pela rede).
- **Limitação central discutida (bootstrap/TOFU problem)**: o HSTS só protege a partir do momento em que o browser JÁ recebeu o cabeçalho pelo menos uma vez em uma conexão HTTPS legítima anterior. A primeiríssima conexão (ou após o `max-age` expirar) ainda pode ser interceptada por um MITM que força HTTP antes que o cabeçalho HSTS seja visto — o professor chama isso de "janela de possibilidade" onde HSTS pode falhar, mesmo sendo rara/pouco documentada como explorada em massa. (Nota: isso é exatamente a lacuna que a **HSTS preload list** dos browsers resolve, embutindo a política antes mesmo do primeiro acesso — vale a pena a lição 0005 conectar isso explicitamente.)
- **Ferramentas de teste**: o professor demonstra que ferramentas como `curl` NÃO seguem HSTS automaticamente — cada cliente HTTP decide se implementa e respeita o contrato HSTS ou não; o cabeçalho é apenas uma "sugestão vinculante para quem escolhe implementar", não uma garantia enforçada pelo servidor. Isso é consistente com o princípio "nunca confiar no cliente" mencionado na disciplina.

### Token de sessão na URL — por que evitar
- Se o token de sessão for colocado na URL: (1) fica registrado no histórico do navegador; (2) fica registrado em logs de proxies/servidores intermediários; (3) anula completamente a proteção de `HttpOnly` (a URL é acessível via `document.location`/`document.URL` em JavaScript, então um XSS lê o token direto dali); (4) pode vazar para terceiros via cabeçalho **Referer** quando a página faz uma navegação/requisição para outro domínio a partir dessa URL.

### Token/credenciais em logs de aplicação
- Risco citado especificamente para mobile: logs client-side frequentemente são escritos em um caminho de armazenamento com permissão de leitura para outros aplicativos do mesmo dispositivo (ao contrário de apps corretamente sandboxed) — um app malicioso instalado no aparelho pode varrer esses arquivos em busca de padrões de log de sessão/credenciais vazadas. No lado servidor, logs agregados de sessão ficam visíveis para qualquer equipe com acesso ao sistema de observabilidade (ex.: suporte terceirizado, SOC), ampliando desnecessariamente a superfície de exposição de tokens de usuários reais.

### Gerenciamento de múltiplas sessões simultâneas
- Não existe uma resposta "correta" universal — é decisão de negócio, não só de segurança:
  1. **Token único compartilhado entre dispositivos** (login em B reaproveita/retorna o mesmo token de A) — raramente implementado, gera confusão de rastreamento.
  2. **Múltiplos tokens simultâneos ativos**, um por dispositivo/login — modelo mais comum atualmente (ex.: múltiplos dispositivos logados ao mesmo tempo).
  3. **Login novo revoga o anterior** (token antigo invalidado a cada novo login) — modelo usado quando o negócio exige exclusividade de sessão (ex.: transmissões ao vivo/eventos pagos por sessão única, mencionado o caso "Mister Olympia" como exemplo de evento com bloqueio de sessão única).
- **Exemplo Netflix**: limita o número de sessões simultâneas por plano (variando por região/plano) e oferece uma interface para o usuário **gerenciar e revogar** sessões ativas manualmente — motivado tanto por modelo de negócio (compartilhamento de conta entre "famílias"/domicílios distintos) quanto por segurança (permitir à vítima revogar uma sessão sequestrada sem precisar trocar a senha).
- Ponto de segurança transversal: independente da política escolhida, dar ao usuário uma interface para visualizar e revogar sessões ativas é uma boa prática, pois mitiga o impacto de uma sessão comprometida sem exigir troca de senha.

## Uso recomendado
- Lição **0005 (HSTS e hardening de HTTPS)**: incorporar a explicação de ARP spoofing/MITM como pré-requisito para entender POR QUE HSTS existe (motivação, não só sintaxe), a demo do `vumbank.store` reescrevendo HTTP→HTTPS automaticamente, a boa prática operacional de `max-age` crescente, a limitação de bootstrap/TOFU conectada com HSTS preload list, e a observação de que HSTS é "contrato" que depende do cliente implementar (curl não segue).
- Lição **0006 (Falhas no gerenciamento de sessão)**: incorporar Secure vs. HttpOnly com a distinção exata de nomenclatura enganosa, os riscos de token na URL/Referer/logs, e a seção completa de política de múltiplas sessões (Netflix, revogação pelo usuário) como fechamento da lição.
