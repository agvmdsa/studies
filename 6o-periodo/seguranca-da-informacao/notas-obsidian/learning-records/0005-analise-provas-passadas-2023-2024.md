# Análise de `provas-passadas/` — evolução do formato de prova e conteúdo reaproveitável

Pasta `provas-passadas/` continha 7 provas reais da disciplina (2023.1 até 2026.1), das quais só 3 (2025.1, 2025.2, 2026.1) já tinham sido digitalizadas em `simulados/`. As outras 4 (2023.1, 2023.2, 2024.1, 2024.2) nunca tinham sido abertas nesta vault. Processadas em 2026-09-27.

## Linha do tempo do formato de prova

| Período | Formato | Nº questões | Consulta |
|---|---|---|---|
| 2023.1 | 100% dissertativa | 10 | Livre (exceto IA) |
| 2023.2 | 100% dissertativa | 10 | Livre (exceto IA) |
| 2024.1 | 100% dissertativa | 5 | Não especificado |
| 2024.2 | 2 questões-guarda-chuva (meta: ordenar+resumir tópicos) | 2 | Livre (exceto IA), 1h30 |
| 2025.1 | 100% V/F | 10 | Sem consulta |
| 2025.2 | Metade objetiva + metade V/F | 10 | Sem consulta |
| 2026.1 | 100% V/F | 10 | Sem consulta |

**Conclusão prática:** o formato estabilizou a partir de 2025.1 em **10 questões, sem consulta**, migrando para o modelo híbrido (metade objetiva + metade V/F) confirmado pelo professor como o formato de 2026.2 — exatamente o tamanho usado nos simulados de treino gerados em `simulado-treino-01-aulas-01-06.html` e `simulado-treino-02-aulas-07-10.html`. As provas de 2023-2024, sendo dissertativas, não têm gabarito objetivo compatível com esse formato — foram usadas como *fonte de conteúdo/inspiração*, não convertidas verbatim.

## Conteúdo reaproveitável encontrado

- **2023.1, Q6** — código PHP `saldo.php` com IDOR quase idêntico ao demonstrado na aula de 22/09 (Room Bank) — confirma que esse padrão de vulnerabilidade é recorrente entre anos diferentes, não um exemplo isolado de uma turma.
- **2023.1, Q8** — código PHP `vuln.php` com SQLi clássico via parâmetro `id` concatenado — bom exemplo real pra ilustrar extração de dados via UNION-based.
- **2023.2, Q4** — screenshot real do Firefox mostrando erro de HSTS causado pelo certificado da CA do Burp/PortSwigger — ótimo exemplo visual de por que HSTS bloqueia proxies de interceptação (útil pro `.tex` de HSTS).
- **2023.2, Q7** — cenário de "esqueci minha senha" que envia a senha antiga por e-mail em texto claro — vulnerabilidade de recuperação de senha, reforça o padrão "nunca reenviar senha antiga, sempre gerar token de uso único".
- **2024.1, Q2** — código PHP de login com **duas vulnerabilidades simultâneas**: SQL Injection (concatenação de `$login`/`$senha` na query) + armazenamento de senha em texto plano (comparada diretamente na query, sem hash). Bom exemplo combinado pra questão dissertativa futura.
- **2024.1, Q4** — a pergunta "CSRF e XSS têm a mesma causa raiz? V ou F?" é uma questão REAL de prova — já incorporada como Q03 do `simulado-treino-02-aulas-07-10.html`.
- **2024.1, Q5** — pergunta sobre IV vs. nonce — conceito já cobrto no `.tex` de criptografia (seção de nonce), mas vale conferir se a formulação da prova real bate com o que já está escrito lá.

## Como aplicar

- Ao expandir os simulados de treino (mais questões, ou um "Treino 03" de revisão geral), preferir extrair cenários REAIS destas provas antigas em vez de inventar cenários novos — a probabilidade de recorrência entre anos é alta (confirmado pelo caso do IDOR em `saldo.php`, quase idêntico entre 2023.1 e a demo de 22/09/2026).
- Se algum dia o formato da prova voltar a ser dissertativo (pouco provável dado o histórico recente, mas não impossível), os PDFs de 2023-2024 já têm exemplos completos de como o professor formula pergunta dissertativa — útil como modelo de resposta.
- Ver [[teach-workspace-seguranca-informacao]] pra contexto geral do workspace, e [[0004-spoilers-de-prova-do-professor]] pra spoilers verbais que complementam esses padrões de prova escrita.
