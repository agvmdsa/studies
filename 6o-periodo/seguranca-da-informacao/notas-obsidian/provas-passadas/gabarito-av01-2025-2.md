---
data: 2026-04-12
assunto: Correção Completa AV01 - Segurança da Informação
---
# Gabarito: Segurança em Aplicações Web

## 1. Controle de Acesso
**Resposta: C**
* **Por que?** O erro clássico (e perigoso) é validar permissões apenas no front-end (esconder botões). Um atacante pode interceptar a requisição e enviá-la diretamente ao servidor. A validação real **deve** ocorrer no back-end.

## 2. XSS (Cross-Site Scripting)
**Resposta: A**
* **Por que?** O XSS ocorre quando o navegador interpreta dados maliciosos como código. A "codificação de saída" (output encoding) transforma caracteres como `<` em `&lt;`, impedindo a execução do script.

## 3. Protocolo HTTP
* A) **F** (GET envia dados via URL/Query String; POST é o indicado para dados sensíveis no corpo).
* B) **V** (O HTTP é *stateless*; por isso usamos Cookies ou Tokens para manter a sessão).
* C) **V**
* D) **V**
* E) **V**

## 4. Conceitos Básicos de Segurança
* A) **F** (Segurança por obscuridade não é segurança real; é apenas um "atraso" para o atacante).
* B) **F** (Criptografia protege a confidencialidade, mas não impede, por exemplo, um ataque de negação de serviço).
* C) **V**
* D) **V**
* E) **V** (Conceito de *Defense in Depth*).

## 5. Cookies
* A) **V**
* B) **V**
* C) **V**
* D) **F** (O `HttpOnly` faz exatamente o oposto: **impede** o acesso via JavaScript para mitigar roubo de sessão via XSS).
* E) **V**

## 6. CSRF
*(Questão pulada conforme solicitado)*

## 7. Processo de Autenticação
**Resposta: A**
* **Por que?** Se o sistema diz "Usuário não encontrado" em vez de "Login inválido", ele confirma que aquele e-mail existe na base, facilitando ataques direcionados.

## 8. Criptografia
* A) **F** (Cifras de fluxo cifram bit a bit ou byte a byte; cifras de **bloco** usam tamanhos fixos).
* B) **V**
* C) **V** (Essencial para o funcionamento do HTTPS).
* D) **V**
* E) **F** (Hash é uma função de via única; você não "desfaz" um hash, você apenas compara resultados).

## 9. HTTPS
**Resposta: A**
* **Por que?** O HTTPS provê o "aperto de mão" (handshake) que garante que você está falando com o servidor real (autenticação) e que ninguém no caminho lerá os dados (confidencialidade).

## 10. SQL Injection
* A) **V**
* B) **F** (Pode ser explorado via qualquer entrada de usuário que chegue ao banco, mesmo internamente).
* C) **F**
* D) **V**
* E) **V** (Prepared statements separam o "comando" dos "dados", neutralizando o ataque).
