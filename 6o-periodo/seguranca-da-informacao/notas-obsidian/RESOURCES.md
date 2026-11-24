# Segurança da Informação — Resources

## Knowledge

- **Book (cópia local): _The Web Application Hacker's Handbook_, 2ed — Stuttard & Pinto** → `books/The Web Application Hackers Handbook - 2nd Edition.pdf` (nesta mesma workspace)
  Bibliografia básica da disciplina. Use para: sessão, autenticação, controle de acesso, XSS, CSRF, SQLi, XXE — praticamente todo o conteúdo de AV1. Como está local agora, é fonte primária preferencial sobre WebFetch (que está falhando neste ambiente) para citações desse livro — ler diretamente com a ferramenta Read (é grande, ~14MB; se exceder o limite de páginas, ler por trechos/capítulo).
- [Book: _The Shellcoder's Handbook_, 2ed — Anley, Heasman, Lindner, Richarte](https://www.wiley.com/en-us/The+Shellcoder%27s+Handbook%3A+Discovering+and+Exploiting+Security+Holes%2C+2nd+Edition-p-9780470080238)
  Bibliografia complementar. Use para: buffer overflow, format string, heap exploitation — todo o conteúdo de AV2.
- [Book: _Cryptography and Network Security: Principles and Practice_ — William Stallings](https://www.pearson.com/en-us/subject-catalog/p/cryptography-and-network-security-principles-and-practice/P200000003321)
  Bibliografia complementar. Use para: fundamentos de criptografia simétrica/assimétrica, TLS/HTTPS.
- [PortSwigger Web Security Academy](https://portswigger.net/web-security)
  Fonte primária para labs interativos (já usados: XSS, SQL Injection). Use para: qualquer tópico de AV1, sempre com labs práticos gratuitos.
- [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/)
  Referência de mitigação padrão-ouro por vetor (Session Management, Authentication, XSS Prevention, CSRF Prevention, SQL Injection Prevention, XXE Prevention, HSTS).
- [RFC 6797 — HTTP Strict Transport Security (HSTS)](https://www.rfc-editor.org/rfc/rfc6797)
  Especificação formal do mecanismo onde o estudo anterior parou.
- [RFC 6265 — HTTP State Management Mechanism (Cookies)](https://www.rfc-editor.org/rfc/rfc6265) *(vault já tinha RFC 2616 e 6262 baixados; 6265 é a versão que substitui 6262 para cookies — conferir qual a cátedra realmente cobra)*
- [RFC 2616 / RFC 9110 — HTTP semantics](https://www.rfc-editor.org/rfc/rfc9110) — 2616 está obsoleta, 9110 é a atual; já em `Downloads/Segurança/RFC`.
- [microcorruption.com](https://microcorruption.com/)
  CTF de embedded reverse engineering/exploitation — já usado (níveis Reykjavik→Hanoi resolvidos, ver `Downloads/Segurança/microcorruption/`). Use para: prática de corrupção de memória.
- [Tempest Security Intelligence — Blog](https://insights.blackberry.com/) / posts salvos em `Downloads/Segurança/Tempest Side Channel`
  Artigos em português, alinhados ao nível da disciplina, cobrindo XSS, CSRF, IDOR, SQLi, enumeração de usuários, força bruta, path traversal.

## Local (já na sua máquina — tratar como fonte primária antes de pesquisar fora)

- `Downloads/Segurança/AV1/Aulas/0x00`–`0x08` — slides oficiais das aulas 1–18 (até CSRF).
- `Downloads/Segurança/AV2/Aulas/0x09`–`0x12` — slides oficiais das aulas 19–34 (corrupção de memória em diante).
- `Downloads/Segurança/Labs/lab01`–`lab06` — labs próprios da disciplina (hello world → login → manutenção de estado → session fixation → HSTS).
- `Downloads/Segurança/Port Swigger XSS/` e `Port Swigger SQL Injection/` — resoluções detalhadas já feitas.
- `Downloads/Segurança/Pentesting/` — engajamento de pentest completo (17 vulnerabilidades, relatório em LaTeX/Markdown) — validação prática de ponta a ponta.
- `Downloads/Segurança/AV2/conceitos/` — notas próprias sobre prólogo/epílogo, heap hardening, integer overflow, format string, shellcode.
- `Downloads/Segurança/microcorruption/` — CTF binário resolvido.
- `Downloads/Segurança/AV2/Avaliações Anteriores/` e `AV1/Avaliações Anteriores/` — provas antigas, ótimas para calibrar profundidade esperada.

## Gaps

- Nenhuma fonte local para **Injeção de XML / XXE** (Aula 16) — pesquisar no OWASP e no Web App Hacker's Handbook.
- Nenhuma fonte local específica sobre **CORS** isolado (só CSRF) — cobrir com MDN + OWASP.
- Confirmar com o professor/slide se a disciplina usa RFC 6265 (atual) ou 6262 (a que já está salva) para cookies.

## Wisdom (Communities)

- Sem preferência registrada ainda sobre comunidades (fórum de pentest, CTF team etc.) — perguntar antes de sugerir.
