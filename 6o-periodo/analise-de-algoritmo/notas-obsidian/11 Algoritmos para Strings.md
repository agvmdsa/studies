# 11 Algoritmos para Strings

⬅ [[08 Revisão de Grafos]] | ➡ [[13 Heaps]]

## O que é / pra que serve
Algoritmos de casamento de strings (*string matching*) resolvem o problema de encontrar a(s) posição(ões) onde um padrão `P` ocorre dentro de um texto `T`. 

Eles são usados extensivamente em bioinformática, engenhos de busca, editores de texto, filtros de spam e detectores de plágio. O escopo da disciplina restringe-se ao **casamento exato** de strings (P igual a um trecho de T).

## Como funciona (Detalhamento dos Algoritmos)

### 1. Algoritmo Ingênuo (Força Bruta / Naive)
A abordagem mais direta: "desliza" o padrão sobre o texto, avançando apenas **1 casa** a cada tentativa.
- **Funcionamento:**
  1. Alinha o início do padrão `P` com a janela atual do texto `T`.
  2. Compara os caracteres um a um, **da esquerda para a direita**.
  3. Se todos baterem, achamos um *match* (registramos o índice).
  4. Se encontrar **qualquer divergência** (mismatch) numa letra, o algoritmo abandona a janela, avança o padrão em exatamente **1 posição** à frente no texto, e recomeça a checagem da estaca zero (da primeira letra do padrão).
- **O Problema:** Desperdiça informação. Se o padrão for "AAAAB" e falhar na última letra contra o texto "AAAAC", ele descarta tudo, desloca uma posição e compara os 'A's todos novamente do início.

### 2. Knuth-Morris-Pratt (KMP)
O KMP resolve o desperdício do algoritmo ingênuo baixando o tempo para **linear** ($O(n + m)$). A sacada genial é: "se eu já comparei letras e sei que elas batiam, como evito reavaliá-las ao deslizar o padrão?"
- **Pré-processamento (Tabela LPS - Longest Prefix Suffix):** 
  - Antes sequer de olhar o texto, o KMP varre apenas o padrão `P` (num custo de $O(m)$).
  - Ele constrói uma tabela indicando o tamanho do **Maior Prefixo que também é Sufixo** para cada posição.
  - O que isso significa na prática? Se eu tiver o padrão `ABABCABAB` e falhar na letra 'C' (após casar `ABAB`), a tabela LPS me diz que o pedaço `AB` do final que eu já casei é idêntico ao `AB` do começo do padrão. Assim, eu não recomeço do zero, eu amarro as pontas.
- **Funcionamento na Busca:**
  1. Usa dois ponteiros: `I` (percorre o texto) e `J` (percorre o padrão), ambos começando em 0.
  2. Se as letras baterem (`T[I] == P[J]`), os dois ponteiros dão um passo à frente.
  3. Se ocorrer **divergência (mismatch)**:
     - E `J > 0`: Em vez de zerar `J` e voltar `I` para trás (como no ingênuo), o KMP faz `J = LPS[J-1]`. O ponteiro do texto **NUNCA retrocede**. O padrão pula magicamente para frente alinhando o que ele sabe que já bate.
     - E `J == 0`: O padrão já está na primeira letra e não casou. Apenas incrementamos o ponteiro `I` do texto para seguir a vida.

### 3. Boyer-Moore
Se o KMP otimiza lembrando do que já foi lido da esquerda para a direita, o Boyer-Moore pensa o inverso e é ainda mais agressivo.
- **Funcionamento:** 
  1. Alinha o padrão ao texto, mas, dentro de uma janela, ele compara as letras **da direita para a esquerda** (começando do último caractere do padrão).
  2. Ao esbarrar em um mismatch, ele faz consultas em duas tabelas pré-computadas e **escolhe dar o salto mais longo possível** entre elas:
- **Tabela 1 - Regra do Caractere Ruim (Bad Character):** 
  - Qual foi a letra do texto que interrompeu a festa? Ela sequer existe no padrão? Se não existe, podemos saltar o padrão **inteiro** para frente dela de uma só vez (por que deslizar 1 a 1 se a letra intrusa invalidaria todas as próximas janelas também?). Se ela existir, alinhamos essa ocorrência do padrão com o caractere do texto.
- **Tabela 2 - Regra do Bom Sufixo (Good Suffix):**
  - Digamos que 4 letras do final já tinham batido perfeitamente antes de dar erro na 5ª. Ele procura se aquele bloco de 4 letras se repete mais pra trás no próprio padrão. Se sim, ele joga esse bloco "reserva" exatamente em cima das letras do texto que ele sabe que casam.

## Complexidade

| Algoritmo | Pré-processamento | Tabelas Computadas | Busca (Pior Caso) | Busca (Melhor Caso) | Total (Pior Caso) |
|---|---|---|---|---|---|
| Ingênuo | Nenhum | 0 | $O((n-m+1) \cdot m)$ | $O(n)$ | $O(n \cdot m)$ |
| KMP | $O(m)$ | 1 (LPS/$\pi$) | $O(n)$ | $O(n)$ | $O(n + m)$ |
| Boyer-Moore | $O(m + \|\Sigma\|)$ | 2 (Caractere Ruim + Bom Sufixo) | $O(n \cdot m)$ *teórico | $O(n/m)$ (Sublinear) | $O(n \cdot m)$ *teórico |

*(OBS: $n$ = tamanho do texto, $m$ = tamanho do padrão. A complexidade do vídeo para o KMP está perfeita: somando a tabela com a varredura dá $O(m) + O(n) = O(n + m)$. Sobre o Boyer-Moore, o pior caso rigorosamente teórico em textos maliciosos cai para $O(n \cdot m)$, mas estatisticamente ele varre e descarta grandes trechos do texto sem nem ler, conseguindo tempos surreais de $O(n/m)$ na prática).*

## Pegadinhas de prova
- **Direção de comparação**: Ingênuo e KMP comparam as letras da **esquerda para a direita**. Boyer-Moore compara as letras da **direita para a esquerda**. (A prova adora inverter isso em alternativas V/F).
- **Retrocesso no Texto**: No Algoritmo Ingênuo, o ponteiro que lê o texto volta para trás a cada nova tentativa. No **KMP**, o ponteiro do texto (`I`) **NUNCA retrocede**, ele apenas anda pra frente.
- **Tabelas de apoio**: 
  - Ingênuo usa **0** tabelas.
  - KMP usa **1** tabela (LPS / Maior Prefixo-Sufixo).
  - Boyer-Moore usa **2** tabelas (Caractere ruim e Bom sufixo).
- **Tempo Sublinear**: O único capaz de pular letras do texto sem nem avaliá-las (fazendo o tempo ser incrivelmente rápido e fracionado, sublinear $O(n/m)$) é o **Boyer-Moore**. O KMP é rigorosamente linear $O(n)$.

## Fonte primária
- Slides originais e lista: `11 - AA - Algoritmos para Strings.pdf` (prof. Rafael Ribeiro)
- Livro-texto: SKIENA, Steven S. *The Algorithm Design Manual*, Springer, 1998 (cobre os três algoritmos, citado no próprio slide da disciplina) e CLRS (Cormen et al., 2ª ed.)
- Ficou alguma dúvida? Pergunte ao seu professor/agente de estudo antes de seguir pro próximo tópico.

⬅ [[08 Revisão de Grafos]] | ➡ [[13 Heaps]]
