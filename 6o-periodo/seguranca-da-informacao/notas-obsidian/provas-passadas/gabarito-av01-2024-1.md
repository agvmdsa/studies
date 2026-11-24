> [!PDF|255, 208, 0] [[av01-2024-1.pdf#page=1&annotation=33R|av01-2024-1, p.1]]
> > Questão 04 - CSRF e XSS, em última instância são vulnerabilidades que possuem a mesma causa raíz. Esta afirmação é verdadeira ou falsa? Justifique sua resposta e explique como as vulnerabilidades podem ser corrigidas.

A afirmação de que CSRF e XSS possuem a mesma causa raiz é Falsa.

Embora ambas as vulnerabilidades ocorram no lado do cliente (browser) e frequentemente envolvam a manipulação de Cookies de sessão, elas exploram falhas em camadas lógicas distintas da aplicação web.

1. XSS vs CSRF: Distinção de Causa Raiz
XSS (Cross-Site Scripting): A causa raiz é a ==falta de sanitização ou codificação (encoding) de dados fornecidos pelo usuário que são posteriormente renderizados no HTML.== O problema reside na confiança que o navegador deposita nos dados vindos do servidor. Se o servidor envia um script malicioso (porque não o filtrou), o navegador o executa como se fosse legítimo.

CSRF (Cross-Site Request Forgery): ==A causa raiz é a confiança implícita que o servidor deposita no navegador.== O servidor assume que, se uma requisição HTTP chega com o cookie de sessão correto, ela foi intencionalmente disparada pelo usuário. O CSRF explora o fato de que navegadores anexam cookies de sessão automaticamente a requisições feitas para o domínio de origem, permitindo que um site malicioso "force" o navegador da vítima a realizar ações em outro site onde ela está autenticada.

> [!PDF|255, 208, 0] [[av01-2024-1.pdf#page=1&annotation=39R|av01-2024-1, p.1]]
> > Questão 05  - Qual a diferença entre um IV (vetor de inicialização) e um nonce em criptografia? Explique o propósito de cada um deles.


**IV** é um bloco de dados aleatórios utilizado para iniciar o processo de cifragem em modos de operação de ==**Cifras de Bloco**==
- **Propósito:** Introduzir entropia no primeiro bloco de dados. No modo CBC, o IV sofre uma operação XOR com o primeiro bloco de texto claro antes da cifragem. O resultado cifrado do primeiro bloco é então usado como "IV" para o segundo, e assim por diante.
    
- **Requisito:** Deve ser **imprevisível** (aleatório). Se um atacante puder prever o IV, ele pode realizar ataques de colisão ou ataques de oráculo de preenchimento (Padding Oracle).

O **Nonce** é um valor numérico que, como o nome indica, deve ser utilizado **apenas uma vez** para uma determinada chave. É amplamente utilizado em **Cifras de Fluxo** (como ChaCha20) e modos de autenticação (como GCM).
- **Propósito:** Garantir a unicidade. Em cifras de fluxo, a reutilização de um nonce com a mesma chave (conhecido como _nonce reuse_) é catastrófica, pois permite que um atacante realize uma operação XOR entre dois ciphertexts e recupere o XOR dos plaintexts originais.
    
- **Requisito:** Deve ser **único**. Diferente do IV em alguns contextos, o nonce não precisa necessariamente ser aleatório ou imprevisível (pode ser um contador), desde que nunca se repita para a mesma chave.