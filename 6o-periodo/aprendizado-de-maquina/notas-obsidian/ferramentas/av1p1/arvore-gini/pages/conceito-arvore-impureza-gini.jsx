const E_SPAM_SPLITS = DS.spam.attrs.map((_, i) => evalSplit(DS.spam, DS.spam.rows, i, "gini"));
const E_PAL = E_SPAM_SPLITS[0];
const ROOT_SPAM = countsOf(DS.spam, DS.spam.rows);

// calculadora de uma divisão em dois ramos (o caso do slide: esq/dir), com 2 classes
function SplitCalc() {
  const [v, setV] = useState([4, 1, 1, 4]);       // [ramo esq: A, B] [ramo dir: A, B]
  const set = (i, x) => { const n = Math.max(0, Math.min(99, parseInt(x, 10) || 0)); setV((o) => o.map((y, k) => (k === i ? n : y))); };
  const L = [v[0], v[1]], R = [v[2], v[3]]; const nL = sum(L), nR = sum(R), n = nL + nR;
  const P = [v[0] + v[2], v[1] + v[3]];
  let body = <p className="text-sm">Preencha as contagens (pelo menos um exemplo).</p>;
  if (n > 0) {
    const gL = giniFr(L), gR = giniFr(R), gP = giniFr(P);
    const w = frAdd(frMul(Fr(nL, n), gL), frMul(Fr(nR, n), gR)); const d = frSub(gP, w);
    body = (<div>
      <Eq>{"Gini do pai " + countsStrPlain(P) + ": " + giniExpr(P)}</Eq>
      {nL > 0 && <Eq>{"Gini_esq " + countsStrPlain(L) + ": " + giniExpr(L)}</Eq>}
      {nR > 0 && <Eq>{"Gini_dir " + countsStrPlain(R) + ": " + giniExpr(R)}</Eq>}
      <Eq>{"Gini_divisão = (" + nL + "/" + n + ")·" + fx(frNum(gL), 3) + " + (" + nR + "/" + n + ")·" + fx(frNum(gR), 3) + " = " + frStr(w) + " ≈ " + fx(frNum(w), 3)}</Eq>
      <Eq>{"ΔGini = Gini_pai − Gini_divisão = " + fx(frNum(gP), 3) + " − " + fx(frNum(w), 3) + " = " + fx(frNum(d), 3)}</Eq>
    </div>);
  }
  const box = (lab, i0) => (<div className="flex items-center gap-1">{lab}
    <input type="number" min="0" max="99" value={v[i0]} onChange={(e) => set(i0, e.target.value)} className="w-14 border border-neutral-300 rounded px-1 py-0.5" /> classe A
    <input type="number" min="0" max="99" value={v[i0 + 1]} onChange={(e) => set(i0 + 1, e.target.value)} className="w-14 border border-neutral-300 rounded px-1 py-0.5" /> classe B</div>);
  return (
    <div className="border border-indigo-200 bg-indigo-50 rounded-lg p-3 my-3">
      <p className="text-sm font-semibold mb-2">Calculadora de divisão: quantos exemplos de cada classe caem em cada ramo?</p>
      <div className="text-sm space-y-1 mb-2">{box("Ramo esquerdo:", 0)}{box("Ramo direito:", 2)}</div>
      {body}
      <p className="text-xs text-neutral-600">Começa com o exemplo do slide: Palavras-chave dividindo 5 spam / 5 não spam em [4, 1] e [1, 4].</p>
    </div>
  );
}
const countsStrPlain = (c) => "[" + c.join(", ") + "]";

const STEPS = [
  { title: "Pureza e impureza (slides 21–23)", body: (<div>
    <p className="mb-2">Uma decisão boa deixa os grupos mais <b>puros</b>. Com duas classes, p₁ é a fração de exemplos positivos (spam) no conjunto:</p>
    <Eq>p₁ = nº de exemplos positivos / nº de exemplos totais   →   5/10 = 0,5</Eq>
    <Box kind="def" label="Slide 22–23">Se metade é positiva e metade negativa (p₁ = 0,5) a impureza é a <b>maior possível</b>. Se o conjunto fosse 100% positivo ou 100% negativo, seria <b>puro</b>. A árvore de decisão procura decisões que levem a nós puros.</Box>
    <p className="text-sm">Falta uma régua: um número que valha 0 para nó puro e cresça com a mistura. O slide 24 oferece a <b>entropia</b> e o slide 35 o <b>Gini</b>. Esta lição é do Gini; a entropia está em <a className="text-indigo-700 underline" href="conceito-arvore-entropia-ganho.html">outra página</a>.</p>
  </div>) },
  { title: "A fórmula do Gini e de onde pegar cada termo", body: (<div>
    <Box kind="def" label="Slide 35">O Gini mede o <b>grau de mistura de classes em um nó</b>. Quanto mais puro (homogêneo) o nó, <b>menor</b> o Gini.</Box>
    <Fonte formulas={["Gini = 1 − Σ pᵢ²      (soma de i = 1 até C)"]} rows={[
      ["C", "nº de valores diferentes da coluna alvo", "tab", "conte as classes da coluna de resposta (ex.: Spam / Não spam → C = 2)"],
      ["pᵢ", "contagem da classe i NO NÓ ÷ total de exemplos do nó", "tab", "aplique o filtro do nó na tabela e conte; não use a base inteira (exceto na raiz)"],
      ["Σ", "somar o quadrado de cada pᵢ", "agora", "eleve cada fração ao quadrado ANTES de somar; depois faça 1 − soma"],
    ]} />
    <Box kind="warn" label="Ordem da conta">Primeiro as proporções, depois o quadrado de cada uma, depois a soma, por último o "1 −". Esquecer de quadrar é o erro mais comum.</Box>
  </div>) },
  { title: "Teste você mesmo: calculadora de nó", body: (<div>
    <p className="text-sm">Digite as contagens de cada classe de um nó. Experimente [5, 5], [4, 1], [5, 0] e [3, 3, 3] (três classes).</p>
    <ImpurityCalc mode="gini" />
    <SimpleTable columns={[{ label: "Nó", key: "n" }, { label: "Gini", key: "g" }, { label: "Leitura", key: "l" }]} rows={[
      { n: "[5, 5]", g: fx(frNum(giniFr([5, 5])), 3), l: "mistura máxima para 2 classes (slide 22)" },
      { n: "[4, 1]", g: fx(frNum(giniFr([4, 1])), 3), l: "bem separado, mas ainda impuro" },
      { n: "[5, 0]", g: fx(frNum(giniFr([5, 0])), 3), l: "puro: vira folha" },
      { n: "[3, 3, 3]", g: fx(frNum(giniFr([3, 3, 3])), 3), l: "(complemento) máximo com 3 classes = 1 − 1/3" },
    ]} />
    <Box kind="compl" label="(complemento)">O máximo do Gini com C classes é 1 − 1/C: 0,5 para duas classes. A entropia vai de 0 a log₂(C) (slide 24), que dá 1 para duas classes.</Box>
  </div>) },
  { title: "Exemplo do slide: o Gini da raiz (spam)", body: (<div>
    <p className="mb-2">Base de e-mail spam (slide 19): 10 exemplos, 5 spam e 5 não spam.</p>
    <Fonte formulas={["Gini(S) = 1 − (0,5² + 0,5²) = 1 − (0,25 + 0,25) = 0,5"]} rows={[
      ["p(spam)", "5/10 = 0,5", "tab", "5 linhas Spam = 1 na tabela de 10 exemplos"],
      ["p(não spam)", "5/10 = 0,5", "tab", "as outras 5 linhas"],
      ["Gini(S)", "0,5", "agora", "1 − (0,25 + 0,25); é a impureza ANTES de dividir"],
    ]} />
    <DataTable ds={DS.spam} />
    <p className="text-sm">Código confere: {giniExpr(ROOT_SPAM)}</p>
  </div>) },
  { title: "O Gini de cada ramo (Palavras-chave)", body: (<div>
    <p className="mb-2">Dividir por Palavras-chave gera dois ramos de 5 exemplos. Em cada um, <b>reconte as classes só daquele ramo</b>:</p>
    <SimpleTable columns={[{ label: "Ramo", key: "r" }, { label: "Contagem", key: "c" }, { label: "p(1), p(0)", key: "p" }, { label: "Gini do ramo", key: "g" }]} rows={E_PAL.groups.map((g) => ({
      r: <b>{g.value}</b>, c: countsStr(DS.spam, g.counts), p: "p(spam) = " + fmt(g.counts[0] / g.n, 1) + ";  p(não spam) = " + fmt(g.counts[1] / g.n, 1), g: frStr(g.impFr) + " = " + fx(g.impNum, 2),
    }))} />
    <Eq>Gini = 1 − (0,8² + 0,2²) = 1 − (0,64 + 0,04) = 0,32     (slide 37–38)</Eq>
    <Box kind="conn" label="Conferência">Os dois ramos têm [4, 1] e [1, 4], então o mesmo Gini: 8/25 = 0,32.</Box>
  </div>) },
  { title: "Gini da divisão (ponderado): a soma dos ramos", body: (<div>
    <Fonte formulas={["Gini_divisão = (n_esq / n)·Gini_esq + (n_dir / n)·Gini_dir      (slide 36)", "(complemento) caso geral com K ramos:  Gini_divisão = Σ (n_k / n)·Gini_k"]} rows={[
      ["n_esq, n_dir", "nº de exemplos em cada ramo", "tab", "contagem da tabela depois de filtrar pelo valor do atributo"],
      ["n", "n_esq + n_dir = exemplos do nó pai", "tab", "total de exemplos do nó que está sendo dividido"],
      ["Gini_esq, Gini_dir", "Gini de cada ramo", "ant", "passo anterior (calculado só com as contagens daquele ramo)"],
      ["(n_ramo / n)", "peso do ramo", "agora", "ramo grande pesa mais; NÃO é média simples dos dois Gini"],
    ]} />
    <Eq>Gini_novo = (5/10)·0,32 + (5/10)·0,32 = 0,32     (slide 37–38)</Eq>
    <Box kind="compl" label="(complemento)">O slide escreve a fórmula só com dois ramos (esq/dir), porque mostra uma divisão binária. Quando o atributo tem 3 valores e a árvore usa um ramo por valor (como na Q2), basta somar um termo por ramo.</Box>
    <SplitCalc />
  </div>) },
  { title: "Ganho de impureza: ΔGini", body: (<div>
    <Fonte formulas={["ΔGini = Gini(S) − Gini_divisão"]} rows={[
      ["Gini(S)", "0,5", "ant", "Gini do nó pai (raiz do spam)"],
      ["Gini_divisão", "0,32", "ant", "Gini ponderado da divisão por Palavras-chave"],
      ["ΔGini", "0,5 − 0,32 = 0,18", "agora", "o quanto a impureza caiu (slides 37–38)"],
    ]} />
    <Box kind="def" label="Regra de escolha (slide 35)">Para cada atributo calculamos o Gini da divisão e escolhemos o que gera a <b>menor impureza média ponderada</b>. É o mesmo que escolher o <b>maior ΔGini</b>, porque o Gini do pai é o mesmo para todos os candidatos.</Box>
    <Box kind="warn" label="Parada (complemento)">Se nenhum atributo tem ΔGini maior que zero, não vale dividir mais: o nó vira folha com a classe majoritária. É o "até que não seja possível reduzir a impureza" do enunciado da Q2.</Box>
  </div>) },
  { title: "Comparando os três atributos do spam", body: (<div>
    <p className="mb-2">O slide detalha a conta de Palavras-chave. Calculei os outros dois com o mesmo método <i>(complemento)</i>:</p>
    <SimpleTable columns={[{ label: "Atributo", key: "a" }, { label: "Ramos: n e Gini", key: "r" }, { label: "Gini ponderado", key: "w" }, { label: "ΔGini", key: "d" }]} rows={E_SPAM_SPLITS.map((s, i) => ({
      a: <b>{s.label}</b>, r: s.groups.map((g) => g.value + ": n = " + g.n + ", " + frStr(g.impFr) + " ≈ " + fx(g.impNum, 3)).join(" | "),
      w: frStr(s.weightedFr) + " ≈ " + fx(s.weightedNum, 3), d: frStr(s.gainFr) + " ≈ " + fx(s.gainNum, 3),
    }))} highlightRow={0} />
    <Box kind="conn" label="Resultado">Palavras-chave tem o menor Gini ponderado (0,32) e o maior ΔGini (0,18): é a <b>raiz</b>, igual à árvore do slide 19.</Box>
  </div>) },
  { title: "Gini × entropia (slide 41)", body: (<div>
    <SimpleTable columns={[{ label: "", key: "c" }, { label: "Entropia", key: "e" }, { label: "Gini", key: "g" }]} rows={[
      { c: <b>Ideia</b>, e: "Baseada na teoria da informação", g: "Mede a probabilidade de erro de classificação aleatória" },
      { c: <b>Sensibilidade</b>, e: "Mais sensível a mudanças perto de 0,5", g: "Menos sensível" },
      { c: <b>Custo</b>, e: "Usa logaritmo", g: "Computacionalmente mais simples (só quadrados)" },
      { c: <b>Máximo (2 classes)</b>, e: "1,0", g: "0,5" },
    ]} />
    <p className="text-sm">O slide avisa: geralmente a árvore construída com entropia ou com Gini é <b>muito parecida</b>. Nas três bases usadas aqui (spam, esporte e enchente) o código escolheu os mesmos atributos nos mesmos nós com os dois critérios.</p>
  </div>) },
  { title: "Erros típicos", body: (<ul className="list-disc ml-5 text-sm space-y-2">
    <li>Calcular pᵢ com a base inteira em vez de com o <b>nó</b> que está sendo avaliado.</li>
    <li>Fazer a média simples dos Gini dos ramos em vez da <b>média ponderada</b> por n_ramo / n.</li>
    <li>Esquecer o quadrado ou o "1 −" (Gini de nó puro tem que dar 0, não 1).</li>
    <li>Arredondar cedo: 0,444 + 0,444 pode virar 0,89 em vez de 8/9. Guarde frações (4/9) até o fim.</li>
    <li>Confundir o "coeficiente de Gini" do slide com o índice de desigualdade da economia: aqui é só 1 − Σ pᵢ². <i>(complemento)</i></li>
    <li>Escrever só o número final. O professor penaliza resposta sem demonstração: mostre as contagens, a substituição e o resultado.</li>
  </ul>) },
];

function App() {
  return <LessonShell title="Árvore de decisão: impureza e coeficiente de Gini" subtitle="Aula 07 (slides 21–23, 35–41). Fórmula, de onde pegar cada termo, ponderação por ramo e escolha do atributo." steps={STEPS} />;
}
