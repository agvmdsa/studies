---
name: sistema-de-cores-highlightr
description: Esquema de cores do plugin Highlightr usado nas anotações de Aprendizado de Máquina — 4 cores, cada uma com um papel fixo, pra revisão rápida antes de prova.
---

# Sistema de cores (Highlightr) — Aprendizado de Máquina

4 cores, cada uma com **um papel fixo e exclusivo**. Objetivo: dar uma passada visual rápida numa nota (ex.: na manhã da prova) e identificar na hora o que é fórmula, o que é pegadinha, o que é definição e o que é conexão entre aulas — sem precisar reler o parágrafo inteiro.

| Cor | Papel | Quando usar |
|---|---|---|
| 🟡 **Amarelo** | Fórmula / número que você precisa saber fazer a conta | Equações, resultados numéricos de exemplo, contagens (ex.: "270 treinos", "≈63,2%/≈36,8%", "$\alpha=\frac12\ln\frac{1-\varepsilon}{\varepsilon}$") |
| 🔴 **Vermelho** | Pegadinha de prova / contraintuitivo / já confirmado que cai | A frase exata que resume a armadilha — ex.: "MAE também é sensível a outliers", "RMSE ≥ MAE sempre", "KNN Regressor deve cair nesta prova" |
| 🟢 **Verde** | Definição central — "o que é", em uma frase | A frase que define o conceito, não o exemplo nem a justificativa |
| 🔵 **Azul** | Conexão/callback entre aulas (14↔15, ou com Aulas 1–13 já dominadas) | Frases tipo "mesma lógica da Aula 14", "critério continua sendo Gini/MSE", "mesmo raciocínio da validação cruzada" |

## Regras de uso

- **Grife a frase-chave, não o parágrafo inteiro.** Se tudo tiver grifo, nada se destaca — o valor do sistema é contraste.
- **Uma cor por trecho.** Não misturar (ex.: não grifar a mesma frase de amarelo e vermelho); se um trecho é fórmula E pegadinha ao mesmo tempo, prioridade pro vermelho (pegadinha é mais raro e mais decisivo pra pontuação).
- ⚠️ **Nunca aninhar markdown dentro do `<mark>`** — nem `**negrito**`, nem `` `código` ``, nem `$fórmula$`, nem `[[wikilink]]`. O Obsidian trata o conteúdo de uma tag HTML bruta (`<mark>`, `<span>` etc.) como HTML opaco e **não** reprocessa a sintaxe markdown por dentro — o resultado é o texto cru aparecendo literalmente (asteriscos, cifrões) em vez de renderizado. Isso vale tanto pro `<mark>` escrito manualmente quanto pro que o próprio Highlightr insere.
  - Dentro do grifo: só texto puro. A cor já é a ênfase — não precisa de negrito por cima.
  - Fórmula em LaTeX ($...$) que precise ser destacada: **não** grife o `$...$` em si. Ou (a) grife o texto em português ao redor da fórmula, deixando a fórmula sem grifo; ou (b) se o número final importa mais que a notação, escreva o resultado em texto plano fora do bloco de fórmula (ex.: "Resultado: α≈0,693") e grife esse texto plano.
  - Link para outra nota que precise ser destacado: coloque o `[[wikilink]]` fora do `<mark>`, grifando só o texto ao redor.
- **Markup usado nas notas geradas:** `<mark style="background:#COR">texto simples, sem sintaxe markdown por dentro</mark>` — renderiza nativo no Obsidian independente de qual paleta exata o Highlightr tiver configurado. Cores usadas no HTML:
  - Amarelo: `#ffd54f`
  - Vermelho: `#ff8a80`
  - Verde: `#b9f6ca`
  - Azul: `#80d8ff`
- Se quiser ajustar o Highlightr para usar exatamente essas cores na paleta dele (pra grifar manualmente enquanto lê e manter consistência visual com o que já venho gerando), as opções de paleta ficam em `Configurações → Highlightr → Highlighter Pens`.

## Onde já foi aplicado

- [[14 Ensemble Learning]] — pegadinhas e fórmulas principais grifadas.
- [[15 Regressão, Avaliação de Regressores e Otimização de Hiperparâmetros]] — pegadinhas e fórmulas principais grifadas.
- [[22 Perceptron]] — definições, pegadinhas e fórmulas grifadas.
- `Checklist de revisão AV1 Parte 2.md` — callout de prioridade conceitual vs. numérico e itens ⚠️ do checklist.

Novas notas (Aula 16 em diante) devem seguir o mesmo esquema por padrão, sem precisar pedir de novo.
