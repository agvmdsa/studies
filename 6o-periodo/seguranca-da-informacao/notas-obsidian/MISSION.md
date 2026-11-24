# Mission: Segurança da Informação (CESAR School, 2026.2)

## Why
Passar na disciplina **Segurança da Informação** (Bacharelado em Ciência da Computação, CESAR School, docente Henrique F. Arcoverde, semestre 2026.2, 60h) com domínio real — não só nota — de segurança de aplicações web e, agora, de corrupção de memória em binários. **AV2 começou em aula real em 2026-10 (bloco de corrupção de memória/buffer overflow) — não está mais fora de escopo.** A ordem real da ementa pulou SQL Injection/CSRF (ainda não dados) e foi direto pra AV2; retomar SQLi/CSRF se/quando o professor voltar a eles.

## Success looks like
- Explicar e demonstrar, para cada aula da ementa de **AV1**, a falha, a causa raiz e a mitigação correta (não só "o payload que funciona").
- Resolver labs práticos (PortSwigger Web Security Academy, labs próprios) sem consultar a resolução antes de tentar.
- Estar pronto para **AV1** (Aulas 1–18: HTTP, HTTPS/TLS/HSTS, sessão, autenticação, controle de acesso, XSS, CSRF/CORS, SQLi, XML/XXE) — hoje as lições 0001–0016 do workspace.
- Ter um relatório de pentest coerente com os vetores estudados (já existe um rascunho em `Downloads/Segurança/Pentesting/Report.md` — usar como validação prática).
- **AV2 (Aulas 19–34) fica para depois** — não é prioridade agora.

## Constraints
- Aulas são de 120 min, 2x/semana; carga é alta — priorizar profundidade nos tópicos que caem em AV1/AV2 sobre tangentes.
- Já existe bagagem prática considerable: labs do PortSwigger (XSS e SQLi) resolvidos, CTF binário (microcorruption: Reykjavik, Cusco, New Orleans, Sydney, Whitehorse, Hanoi) e um pentest completo de 17 vulnerabilidades já documentado. As lições devem partir desse nível, não de zero.
- Bibliografia oficial: *The Web Application Hacker's Handbook* (Stuttard & Pinto), *Cryptography and Network Security* (Stallings), *The Shellcoder's Handbook* (Anley et al.), guia RSA de criptografia.
- Fonte primária de aula: slides `0x00`–`0x12` em `Downloads/Segurança/AV1/Aulas` e `Downloads/Segurança/AV2/Aulas`.

## Out of scope (por agora)
- SQL Injection e CSRF — o professor confirmou como próximos tópicos de AV1 em aula, mas pulou pra AV2 antes de dar os dois; recriar as notas quando ele voltar a eles.
- Análise de riscos, normas/leis (ISO 27001, LGPD), auditoria de sistemas, plano de continuidade de negócio — citados na ementa geral do curso mas não aparecem no cronograma de aulas real; retomar só se entrarem no cronograma.
- Ferramentas ofensivas automatizadas (Burp Pro macros, Metasploit modules prontos) além do que já é usado nos labs — o foco é entender o mecanismo, não operar ferramenta.
