# Transcrição — Aula 25/08: Criptografia assimétrica, Diffie-Hellman, RSA

Transcrição bruta (fala do professor), colada pelo usuário em 2026-09-15. Cobre a introdução formal de **criptografia de chave pública/assimétrica**, a história e mecânica do **Diffie-Hellman** (troca de chaves), e a geração de chaves + cifragem/decifragem no **RSA**. Corresponde à Aula 4 da ementa ("HTTPS: uma breve introdução à criptografia - Parte 1") e é pré-requisito direto para as lições 0003/0004 (TLS usa exatamente esses dois algoritmos).

## Observações pedagógicas do professor (contexto, não conteúdo técnico, mas relevante para o tom das lições)
- O professor reforça que estudar dói e que o material de aula é um recorte, não o todo — espera que o aluno complemente com leitura própria. Ênfase em **julgamento crítico sobre o que é essencial** (o encadeamento do raciocínio) versus minúcia decorável (ex.: "qual o nome do desenhozinho que aparece no console da AWS" — isso o LLM resolve, não precisa saber de cor). É uma pista de calibração: as lições devem privilegiar o "porquê" e o encadeamento causal sobre trivia.
- Ele deliberadamente **não ensina a fundo o funcionamento interno de cada cifra simétrica específica** (ex.: como exatamente o "nonce"/IV é usado difere entre modos ECB/CBC/GCM) — o que importa para a disciplina é entender o papel estrutural (por que um IV existe: para que duas mensagens iguais com a mesma chave produzam saídas diferentes), não a mecânica exata de cada modo.
- Nota de avaliação: nota 7 não é ruim — é aprovação. Nota 10 significaria perfeição, incomum. Isso é contexto do curso, não entra nas lições técnicas.

## Conteúdo técnico

### Criptossistema assimétrico — componentes
- Mesma estrutura de um criptossistema simétrico (Plaintext, algoritmo de cifragem, Ciphertext, algoritmo de decifragem), mas com **duas chaves matematicamente relacionadas**: pública (`PU`) e privada (`PR`).
- Cifragem: `Y = E(PU_destinatário, X)` — sempre com a **chave pública do destinatário**.
- Decifragem: `X = D(PR_destinatário, Y)` — sempre com a **chave privada do destinatário** (nunca do remetente).
- Ponto de confusão comum em aula (o professor tratou como pegadinha recorrente): a operação de cifrar SEMPRE usa a chave pública de quem vai *receber* a mensagem, nunca a do remetente. Um erro clássico de aluno é achar que se cifra com a chave privada de quem envia.
- Analogia didática usada (cadeado aberto): a chave pública é como um cadeado aberto distribuído livremente; qualquer um pode fechar uma caixa com ele (cifrar), mas só quem tem a chave privada correspondente consegue abrir (decifrar) — nem quem fechou o cadeado consegue reabri-lo.
- Fundamento matemático: teoria da complexidade computacional — existem operações "fáceis" (baratas computacionalmente) numa direção e "difíceis" (caras) na direção inversa. Isso é a base de uma **função de mão única (one-way function)**.

### O problema da distribuição de chaves (motivação histórica)
- Até os anos 1970, criptografia simétrica tinha o "problema da distribuição de chaves": como duas partes **combinam** (não transmitem) um segredo compartilhado usando um canal de comunicação inseguro/observado por terceiros. Considerado por muitos pesquisadores como insolúvel na época.
- Resolvido independentemente por duas linhas de pesquisa:
  - **Ralph Merkle** — "Merkle Puzzles" (paper rejeitado em 1974, ideia correta mas confusa/sem rigor matemático).
  - **Whitfield Diffie e Martin Hellman** — paper "New Directions in Cryptography" (junho de 1975), que formaliza a solução (viria a ser o algoritmo Diffie-Hellman). Hellman foi orientador de doutorado de Merkle.
  - Em 2002, Hellman afirmou publicamente que a ideia original deveria ser creditada a Merkle.
  - Diffie, Hellman e Merkle dividiram o Prêmio Turing (ACM Turing Award) de 2015 por essa contribuição (o professor citou "2002" na fala, mas o ano correto do prêmio é 2015 — **conferir e corrigir na lição**, não repetir o erro da transcrição).

### Diffie-Hellman — intuição com a analogia das cores (vídeo Khan Academy / Art of the Problem citado em aula)
- Passo a passo da analogia (cores de tinta, mistura):
  1. Alice e Bob combinam publicamente uma cor base (ex.: amarelo) — todos, inclusive um espião ("Eve/eavesdropper"), sabem essa cor.
  2. Cada um escolhe **em segredo** uma cor privada (Alice: vermelho; Bob: azul) — nunca revelada.
  3. Cada um mistura sua cor privada com a cor base pública e envia essa **mistura** (não a cor privada) pelo canal público (ex.: Alice manda "amarelo+vermelho", Bob manda "amarelo+azul").
  4. Ao receber a mistura do outro, cada um adiciona sua PRÓPRIA cor privada a ela: Alice pega a mistura de Bob (amarelo+azul) e soma vermelho → chega a "amarelo+azul+vermelho". Bob pega a mistura de Alice (amarelo+vermelho) e soma azul → chega ao mesmo resultado "amarelo+azul+vermelho".
  5. Ambos chegam à MESMA cor final combinada, sem nunca terem transmitido suas cores privadas individualmente.
  6. Um observador que só viu as misturas trafegando (amarelo+vermelho e amarelo+azul) não consegue "desmisturar" para descobrir as cores privadas — misturar é fácil, desmisturar é computacionalmente impraticável (a mesma ideia de função de mão única).
- Tradução para aritmética modular: a "mistura fácil, desmistura difícil" vira exponenciação modular com um número primo grande — fácil de calcular na ida (`g^x mod p`), inviável de reverter (encontrar `x` dado `g^x mod p`, `g` e `p`) quando `p` é grande. Esse é o **problema do logaritmo discreto**, base de segurança do Diffie-Hellman (diferente do RSA, que se baseia no problema da fatoração de números primos grandes).

### Exemplo numérico do Diffie-Hellman dado em aula
- Público: primo `p = 17`, gerador `g = 3` (uma raiz primitiva de 17 — ao elevar 3 a expoentes de 1 a 16 módulo 17, todos os 16 resíduos possíveis aparecem exatamente uma vez, distribuição uniforme).
- Alice escolhe segredo privado `a = 15`, calcula e publica `A = 3^15 mod 17 = 6`.
- Bob escolhe segredo privado `b = 13`, calcula e publica `B = 3^13 mod 17` (valor citado em aula como 12).
- Alice calcula o segredo compartilhado: `B^a mod 17 = 12^15 mod 17`.
- Bob calcula: `A^b mod 17 = 6^13 mod 17`.
- Ambos chegam ao mesmo valor porque `(g^b)^a ≡ (g^a)^b ≡ g^(ab) (mod p)` — é só troca de ordem na exponenciação.
- **Nota de verificação para quem escrever a lição**: os valores concretos citados em aula (p=17, g=3, a=15, b=13, A=6, B=12) devem ser recalculados/conferidos antes de publicar (a aritmética modular de cabeça em transcrição de áudio é propensa a erro de dígito) — mas a estrutura pedagógica do exemplo está correta e é exatamente o que a disciplina cobra.
- Importante para a prova (dito explicitamente pelo professor): Diffie-Hellman **não cifra dados** — ele só permite duas partes combinarem um segredo compartilhado num canal inseguro. Uma questão de prova citada como armadilha: "o DH é usado para cifrar dados usando criptografia assimétrica" → **falso** (DH é troca de chave; RSA é que cifra/decifra dados).

### RSA — geração de chaves, cifragem e decifragem
- Ordem: (1) gerar par de chaves, (2) cifrar, (3) decifrar.
- **Geração de chaves**:
  1. Escolher dois primos distintos e secretos `P` e `Q`.
  2. Calcular `N = P × Q` — o tamanho em bits de `N` é o que se chama de "RSA-2048", "RSA-4096" etc. (tamanho da chave, não da mensagem).
  3. Calcular a função totiente de Euler: `φ(N) = (P-1)(Q-1)`. φ(N) conta quantos inteiros no intervalo são coprimos com N (dois números são coprimos quando seu máximo divisor comum é 1).
  4. Escolher `e` tal que `1 < e < φ(N)` e `mdc(e, φ(N)) = 1` (e e φ(N) coprimos).
  5. Calcular `d` como o **inverso multiplicativo** de `e` módulo `φ(N)` — ou seja, o valor tal que `(d × e) mod φ(N) = 1`. Calculado via algoritmo estendido de Euclides.
  6. Chave pública = `(e, N)`. Chave privada = `(d, N)`.
- **Cifragem**: `C = M^e mod N` (usa a chave pública do destinatário).
- **Decifragem**: `M = C^d mod N` (usa a chave privada do destinatário).
- Ponto-chave pedagógico enfatizado: cifrar e decifrar são **matematicamente a mesma operação** (elevar e tirar módulo de N) — a única diferença é qual expoente (`e` ou `d`) é usado; "público" e "privado" são só rótulos de convenção sobre qual dos dois você distribui.
- Restrição prática: a mensagem `M` cifrada por vez deve ser numericamente menor que `N` (não é limite de "tamanho de string", é limite do valor numérico representável); mensagens maiores exigem particionamento — mas isso já é além do escopo puro do algoritmo RSA em si.
- **Exemplo numérico completo dado em aula**: `P, Q` escolhidos tal que resultam em `N = 187`. Chave pública `e = 7`. Chave privada derivada `d = 23`. Mensagem `M = 88`. Cifragem: `C = 88^7 mod 187 = 11`. Decifragem: `M = 11^23 mod 187 = 88` (volta ao valor original).
  - **Nota de verificação**: `187 = 11 × 17`, então `φ(187) = 10 × 16 = 160`. Verificar se `mdc(7, 160) = 1` (sim, 7 é primo e não divide 160) e se `d=23` realmente satisfaz `7 × 23 mod 160 = 161 mod 160 = 1` — confirmar essa aritmética antes de publicar a lição, mas o exemplo é didaticamente correto e é o mesmo tipo de exemplo numérico pequeno usado universalmente para ensinar RSA (números pequenos o bastante para calcular à mão).
- RSA se baseia no **problema da fatoração de números primos grandes** (dado N=P×Q muito grande, é inviável recuperar P e Q) — diferente da base do Diffie-Hellman (logaritmo discreto), mesmo que a intuição de "função de mão única" seja compartilhada por ambos.

## Uso recomendado
- Lição **0003 (Criptografia simétrica e assimétrica — fundamentos)**: substituir/enriquecer a explicação genérica de assimetria por esta sequência real de aula — a motivação histórica (problema da distribuição de chaves, Merkle vs. Diffie-Hellman, Turing Award), a analogia das cores como ferramenta pedagógica central (é a mesma que o professor usa, citar a fonte do vídeo se identificável — parece ser um vídeo estilo Khan Academy/Art of the Problem sobre Diffie-Hellman), o exemplo numérico de DH, e o walkthrough completo de geração de chaves + cifra/decifra do RSA com números concretos.
- Reforçar explicitamente a pegadinha de prova: "cifra-se sempre com a chave pública do destinatário, nunca do remetente" e "Diffie-Hellman não cifra dados, só combina uma chave".
