const E_SPAM = DS.spam.attrs.map((_, i) => evalSplit(DS.spam, DS.spam.rows, i, "entropy"));
const E_ESP = DS.esporte.attrs.map((_, i) => evalSplit(DS.esporte, DS.esporte.rows, i, "entropy"));
const ROOT_S = countsOf(DS.spam, DS.spam.rows), ROOT_E = countsOf(DS.esporte, DS.esporte.rows);
const T_SPAM_H = buildTree(DS.spam, "entropy");

// curva da entropia com 2 classes (slide 24/25): sobe de 0 até 1 em p = 0,5 e volta a 0
function EntropyCurve() {
  const W = 420, H = 240, L = 40, Bm = 30;
  const px = (p) => L + p * (W - L - 10), py = (h) => H - Bm - h * (H - Bm - 14);
  const pts = []; for (let i = 1; i < 100; i++) { const p = i / 100; pts.push(px(p) + "," + py(entropyOf([p * 1000, (1 - p) * 1000]))); }
  const marks = [[2 / 6, "2/6"], [5 / 10, "5/10"], [5 / 6, "5/6"]];
  return (
    <svg viewBox={"0 0 " + W + " " + H} width="100%" style={{ maxWidth: 460 }} className="bg-white border border-neutral-200 rounded my-2">
      <line x1={L} y1={py(0)} x2={W - 10} y2={py(0)} stroke="#475569" /><line x1={L} y1={py(0)} x2={L} y2={py(1)} stroke="#475569" />
      <polyline points={pts.join(" ")} fill="none" stroke="#be185d" strokeWidth="2" />
      {[0, 0.5, 1].map((p) => <text key={p} x={px(p)} y={H - 12} fontSize="11" textAnchor="middle" fill="#334155">{fmt(p, 1)}</text>)}
      {[0, 0.5, 1].map((h) => <text key={h} x={L - 6} y={py(h) + 4} fontSize="11" textAnchor="end" fill="#334155">{fmt(h, 1)}</text>)}
      <text x={W / 2} y={H - 1} fontSize="11" textAnchor="middle" fill="#334155">p₁ (fração de positivos)</text>
      <text x="12" y="20" fontSize="11" fill="#334155">H</text>
      {marks.map(([p, lab]) => { const h = entropyOf([p * 1000, (1 - p) * 1000]); return (<g key={lab}>
        <line x1={px(p)} y1={py(h)} x2={px(p)} y2={py(0)} stroke="#2563eb" strokeDasharray="3 3" /><circle cx={px(p)} cy={py(h)} r="4" fill="#2563eb" />
        <text x={px(p) + 5} y={py(h) - 6} fontSize="11" fill="#1e3a8a">{lab} → {fx(h, 2)}</text></g>); })}
    </svg>
  );
}

const STEPS = [
  { title: "Entropia: uma régua de incerteza (slide 24)", body: (<div>
    <Box kind="def" label="Definição do slide">A entropia começa em <b>zero</b>, sobe até o valor máximo de <b>um</b> e volta para zero (a curva abaixo). Vale 0 ≤ H(S) ≤ log₂(c), onde c é o número de classes.</Box>
    <EntropyCurve />
    <p className="text-sm">p₁ = 0 ou 1: o conjunto é puro, sem dúvida nenhuma (H = 0). p₁ = 0,5: dúvida máxima (H = 1). Slide 31: <i>"Informação não é o que você sabe, é o quanto de dúvida você consegue eliminar."</i></p>
  </div>) },
  { title: "A fórmula e de onde pegar cada termo", body: (<div>
    <Fonte formulas={["H(S) = − Σ pᵢ · log₂(pᵢ)"]} rows={[
      ["S", "o nó ou conjunto que está sendo medido", "slide", "pode ser o conjunto todo ou um ramo; sempre uma subtabela"],
      ["pᵢ", "contagem da classe i em S ÷ total de S", "tab", "filtre a tabela pelo nó e conte cada classe"],
      ["log₂", "logaritmo na base 2", "slide", "na calculadora: log₂(x) = ln(x) / ln(2) (complemento)"],
      ["Σ", "soma percorre todas as classes", "slide", "uma parcela por classe que aparece no nó"],
      ["sinal −", "torna o resultado positivo", "agora", "log₂ de fração entre 0 e 1 é negativo; o sinal de fora corrige"],
    ]} />
    <Box kind="compl" label="(complemento) Classe com contagem zero">Convenção 0 · log 0 = 0: a classe ausente não entra na soma. Por isso um nó puro dá H = 0.</Box>
  </div>) },
  { title: "Os exemplos do slide 25: 2/6, 5/10 e 5/6", body: (<div>
    <SimpleTable columns={[{ label: "p₁", key: "p" }, { label: "Contagem [pos, neg]", key: "c" }, { label: "Conta", key: "e" }, { label: "H (código)", key: "h" }, { label: "Slide", key: "s" }]} rows={[
      { p: "2/6 = 0,33", c: "[2, 4]", e: entropyExpr([2, 4]), h: fx(entropyOf([2, 4]), 3), s: "0,92" },
      { p: "5/10 = 0,5", c: "[5, 5]", e: entropyExpr([5, 5]), h: fx(entropyOf([5, 5]), 3), s: "1,0" },
      { p: "5/6 = 0,83", c: "[5, 1]", e: entropyExpr([5, 1]), h: fx(entropyOf([5, 1]), 3), s: "0,65" },
    ]} />
    <p className="text-sm">Note a simetria: 2/6 e 4/6 dariam a mesma entropia, e p₁ = 0,8 e p₁ = 0,2 também (slide 33 mostra H(0,8) = H(0,2) = 0,72).</p>
    <ImpurityCalc mode="entropy" />
  </div>) },
  { title: "A conta completa do slide 28: H(0,8)", body: (<div>
    <Fonte formulas={["H = −[0,8·log₂(0,8) + 0,2·log₂(0,2)]", "H = −[0,8·(−0,32) + 0,2·(−2,32)] = −[−0,256 − 0,464] ≈ 0,72"]} rows={[
      ["p₁ = 4/5", "0,8", "tab", "ramo Contém: 4 spam entre 5 exemplos"],
      ["p₂ = 1/5", "0,2", "tab", "ramo Contém: 1 não spam entre 5"],
      ["log₂(0,8), log₂(0,2)", "−0,32 e −2,32", "agora", "log₂(0,8) = " + fx(Math.log2(0.8), 4) + " e log₂(0,2) = " + fx(Math.log2(0.2), 4)],
      ["H", fx(entropyOf([4, 1]), 4), "agora", "o slide arredonda os logs a 2 casas e chega a 0,72"],
    ]} />
    <Box kind="warn" label="Arredondamento">Se você arredondar log₂ para duas casas, o último dígito pode divergir. Guarde 4 casas nos logs e arredonde só o resultado.</Box>
  </div>) },
  { title: "Entropia do conjunto e de cada ramo (slides 26–30)", body: (<div>
    <p className="mb-2">Exercício do professor: entropia do conjunto todo e de cada ramo de Palavras-chave (spam, 10 exemplos).</p>
    <SimpleTable columns={[{ label: "Nó", key: "n" }, { label: "Contagem", key: "c" }, { label: "H", key: "h" }]} rows={[
      { n: <b>Todo o conjunto S</b>, c: countsStr(DS.spam, ROOT_S), h: fx(entropyOf(ROOT_S), 3) + " (p₁ = 5/10)" },
      ...E_SPAM[0].groups.map((g) => ({ n: "Palavras-chave = " + g.value, c: countsStr(DS.spam, g.counts), h: fx(g.impNum, 3) + " (slide: 0,722 na árvore do slide 19)" })),
    ]} />
    <p className="text-sm">Os dois ramos de Palavras-chave ficam com H = 0,722, bem menor que 1,0 do conjunto: a mistura diminuiu.</p>
  </div>) },
  { title: "Ganho de informação: a fórmula (slide 32)", body: (<div>
    <Fonte formulas={["Ganho(S, A) = H(S) − Σ ( |Sv| / |S| ) · H(Sv)"]} rows={[
      ["H(S)", "entropia ANTES da divisão", "ant", "entropia do nó pai (passo anterior)"],
      ["A", "atributo candidato", "tab", "uma coluna da tabela (Palavras-chave, Links Externos, Domínio)"],
      ["Sv", "subconjunto com A = v (um ramo)", "tab", "filtre a tabela pelo valor v do atributo"],
      ["|Sv|, |S|", "nº de exemplos do ramo, nº do nó pai", "tab", "contagens de linhas"],
      ["H(Sv)", "entropia APÓS a divisão, de cada ramo", "ant", "calcule uma por ramo, só com as contagens daquele ramo"],
    ]} />
    <Box kind="def" label="Regra (slide 32 e 34)">Escolha o atributo com <b>maior ganho</b> e repita o processo, recursivamente, em cada subconjunto.</Box>
    <Box kind="warn" label="Sentido invertido em relação ao Gini">Entropia: escolha o <b>maior</b> ganho. Gini (lição ao lado): escolha o <b>menor</b> Gini ponderado, que equivale ao maior ΔGini. Não misture os dois critérios.</Box>
  </div>) },
  { title: "Ganho dos três atributos do spam (slide 33)", body: (<div>
    <SimpleTable columns={[{ label: "Atributo", key: "a" }, { label: "Ramos (n, H)", key: "r" }, { label: "Σ (|Sv|/|S|)·H(Sv)", key: "w" }, { label: "Ganho (código)", key: "g" }, { label: "Slide", key: "s" }]} rows={E_SPAM.map((s, i) => ({
      a: <b>{s.label}</b>, r: s.groups.map((g) => g.value + ": " + g.n + "/" + s.n + ", " + fx(g.impNum, 3)).join(" | "),
      w: fx(s.weightedNum, 3), g: <b>{fx(1 - s.weightedNum, 3)}</b>, s: ["0,28", "0,03", "0,12"][i],
    }))} highlightRow={0} />
    <p className="text-sm">H(S) = 1,0, então ganho = 1,0 − soma ponderada. <b>Palavras-chave</b> tem o maior ganho e vira a raiz; os dois ramos são divididos de novo (Links Externos no ramo Contém e Domínio no Não contém), o que dá a árvore do slide 19:</p>
    <TreeSVG ds={DS.spam} tree={T_SPAM_H} crit="entropy" />
    <Box kind="warn" label="Erro de digitação no slide 33">Na conta do Domínio o slide escreve H(0,57) onde o certo é <b>H(0,75)</b> (a linha de cima do mesmo slide diz H(0,75) = 0,81). O resultado 0,12 está certo: 1,0 − (0,4·0,811 + 0,6·0,918) = {fx(1 - E_SPAM[2].weightedNum, 3)}.</Box>
  </div>) },
  { title: "Outro exemplo (complemento): praticar esporte", body: (<div>
    <p className="mb-2">Mesma conta no problema do slide 11 (5 exemplos: 2 Sim e 3 Não). H(S) = {fx(entropyOf(ROOT_E), 3)}.</p>
    <SimpleTable columns={[{ label: "Atributo", key: "a" }, { label: "Ramos (n, H)", key: "r" }, { label: "Ganho", key: "g" }]} rows={E_ESP.map((s) => ({
      a: <b>{s.label}</b>, r: s.groups.map((g) => g.value + ": " + g.n + ", " + fx(g.impNum, 3)).join(" | "), g: fx(s.gainNum, 3),
    }))} highlightRow={0} />
    <p className="text-sm">Tempo vence com folga porque dois dos três ramos ficam puros. Isso responde o "Passo 1" do slide 12 com número: o atributo que "parece separar melhor" é o de maior ganho.</p>
  </div>) },
  { title: "Entropia × Gini e erros típicos", body: (<div>
    <p className="text-sm mb-2">Slide 41: a árvore costuma sair parecida com qualquer um; entropia é mais sensível perto de 0,5, Gini é computacionalmente mais simples. Comparação detalhada em <a className="text-indigo-700 underline" href="conceito-arvore-impureza-gini.html">impureza e Gini</a>.</p>
    <ul className="list-disc ml-5 text-sm space-y-2">
      <li>Usar log natural (ln) ou log₁₀ em vez de <b>log₂</b>: o valor muda.</li>
      <li>Esquecer o sinal de menos: entropia nunca é negativa.</li>
      <li>Calcular pᵢ com a base inteira em vez de com o ramo.</li>
      <li>Esquecer de ponderar H(Sv) por |Sv| / |S|.</li>
      <li>Trocar a regra: ganho de informação <b>maximiza</b>; Gini ponderado <b>minimiza</b>.</li>
      <li>Mostrar só o ganho final. Mostre H(S), cada H(Sv), os pesos e a subtração.</li>
    </ul>
  </div>) },
];

function App() {
  return <LessonShell title="Árvore de decisão: entropia e ganho de informação" subtitle="Aula 07 (slides 24–34, 41). Fórmula, de onde pegar cada termo e escolha do atributo pelo maior ganho." steps={STEPS} />;
}
