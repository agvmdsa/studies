const pathTxt = (n) => (n.path.length ? n.path.join(" e ") : "raiz (todos os exemplos)");
const decN = (v) => fx(v, 3);

// bloco de um atributo candidato: ramos, impureza de cada um, soma ponderada e ganho
function CandBlock({ ds, node, cand, crit, best }) {
  const gini = crit === "gini";
  const parentTxt = gini ? frStr(node.impFr) + " ≈ " + decN(node.impNum) : decN(node.impNum);
  const terms = cand.groups.map((g) => "(" + g.n + "/" + cand.n + ")·" + (gini ? "(" + frStr(g.impFr) + ")" : decN(g.impNum))).join(" + ");
  return (
    <div className={"border rounded-lg p-3 my-2 " + (best ? "border-emerald-500 bg-emerald-50" : "border-neutral-300 bg-white")}>
      <p className="font-bold text-sm mb-1">Atributo: {cand.label}{best ? "  ← melhor" : ""}</p>
      <SimpleTable columns={[{ label: "Ramo", key: "v" }, { label: "n", key: "n" }, { label: "Contagem", key: "c" }, { label: gini ? "Gini do ramo (1 − Σ p²)" : "Entropia do ramo", key: "i" }]}
        rows={cand.groups.map((g) => ({ v: <b>{g.value}</b>, n: g.n, c: countsStr(ds, g.counts), i: <span className="font-mono text-xs">{impExpr(g.counts, crit)}</span> }))} />
      <Eq>{(gini ? "Gini_divisão" : "Σ (|Sv|/|S|)·H(Sv)") + " = " + terms + " = " + (gini ? frStr(cand.weightedFr) + " ≈ " : "") + decN(cand.weightedNum)}</Eq>
      <Eq>{gini ? "ΔGini = Gini(pai) − Gini_divisão = " + parentTxt + " − " + frStr(cand.weightedFr) + " = " + frStr(cand.gainFr) + " ≈ " + decN(cand.gainNum)
                : "Ganho = H(S) − Σ = " + decN(node.impNum) + " − " + decN(cand.weightedNum) + " = " + decN(cand.gainNum)}</Eq>
    </div>
  );
}

function nodeRowsTable(ds, node) {
  const cols = ds.attrs.map((a, i) => ({ label: a.label, key: "c" + i })).concat([{ label: ds.target, key: "y" }]);
  return <SimpleTable columns={cols} rows={node.rows.map((r) => { const o = { y: <b>{r[ds.attrs.length]}</b> }; ds.attrs.forEach((_, i) => { o["c" + i] = r[i]; }); return o; })} />;
}

function buildSteps(dsKey, crit) {
  const ds = DS[dsKey]; const gini = crit === "gini"; const tree = buildTree(ds, crit); const st = treeStats(tree);
  const steps = [];
  steps.push({ title: "O que a conta pede", body: (<div>
    <p className="mb-2">Construir a árvore de <b>{ds.name}</b> usando <b>{gini ? "o coeficiente de Gini" : "entropia e ganho de informação"}</b>, dividindo até não ser possível reduzir a impureza. Depois responder sobre nós, folhas e previsões.</p>
    <DataTable ds={ds} />
    <p className="text-sm">Classes ({ds.target}): {ds.classes.join(" e ")}. Contagem na base inteira: <b>{countsStr(ds, tree.counts)}</b>, {ds.rows.length} exemplos.</p>
    <Box kind="def" label="Roteiro (serve para qualquer questão)">1) calcule a impureza do nó atual; 2) para cada atributo ainda não usado, divida e calcule a impureza ponderada dos ramos; 3) escolha o atributo que mais reduz a impureza; 4) cada ramo puro vira folha, os demais repetem 1–3; 5) conte nós e folhas e responda.</Box>
  </div>) });
  steps.push({ title: "Fórmula → de onde pegar cada termo", body: gini ? (<Fonte formulas={["Gini(nó) = 1 − Σ pᵢ²", "Gini_divisão = Σ (n_ramo / n)·Gini_ramo        (slide: n_esq/n·Gini_esq + n_dir/n·Gini_dir)", "ΔGini = Gini(pai) − Gini_divisão        →  escolha o atributo com MENOR Gini_divisão (= maior ΔGini)"]} rows={[
    ["pᵢ", "contagem da classe i no nó ÷ n do nó", "tab", "filtre a tabela pelo caminho até o nó e conte cada classe"],
    ["n", "exemplos do nó que está sendo dividido", "tab", "linhas que sobraram depois dos filtros do caminho"],
    ["n_ramo", "exemplos de cada valor do atributo", "tab", "contagem da subtabela de cada ramo"],
    ["Gini_ramo", "Gini calculado só com as contagens do ramo", "agora", "mesma fórmula, nova subtabela"],
    ["Σ de vários ramos", "soma de um termo por ramo", "compl", "o slide mostra 2 ramos; com 3 valores soma-se 3 termos"],
    ["parada", "nó puro, sem atributos ou ΔGini ≤ 0", "compl", "enunciado da Q2: 'até que não seja possível reduzir a impureza'"],
  ]} />) : (<Fonte formulas={["H(S) = − Σ pᵢ·log₂(pᵢ)", "Ganho(S, A) = H(S) − Σ (|Sv| / |S|)·H(Sv)        →  escolha o atributo com MAIOR ganho"]} rows={[
    ["pᵢ", "contagem da classe i no nó ÷ |S|", "tab", "filtre a tabela pelo caminho até o nó"],
    ["|S|, |Sv|", "exemplos do nó, exemplos de cada ramo", "tab", "contagens de linhas"],
    ["H(S)", "entropia antes da divisão", "agora", "calculada no 1º passo de cada nó"],
    ["H(Sv)", "entropia de cada ramo", "agora", "mesma fórmula com as contagens do ramo"],
    ["parada", "nó puro, sem atributos ou ganho ≤ 0", "compl", "um nó puro tem H = 0"],
  ]} />) });
  const internals = []; walk(tree, (n) => { if (!n.leaf) internals.push(n); });
  internals.forEach((node, k) => {
    const label = "Nó " + (k + 1) + " — " + (node.path.length ? node.path.join(" e ") : "raiz");
    steps.push({ title: label + ": contagem e impureza", body: (<div>
      <p className="text-sm mb-1">Exemplos que chegam aqui ({pathTxt(node)}): <b>{node.n}</b>.</p>
      {node.depth > 0 && nodeRowsTable(ds, node)}
      <Fonte formulas={[gini ? "Gini(nó) = 1 − Σ pᵢ²" : "H(nó) = − Σ pᵢ·log₂(pᵢ)"]} rows={[
        ["n", String(node.n), "tab", node.depth === 0 ? "todas as linhas da tabela" : "linhas filtradas pelo caminho acima"],
        ["contagem por classe", countsStr(ds, node.counts), "tab", "conte cada classe nessas linhas"],
        ["pᵢ", node.counts.map((c, i) => c + "/" + node.n).join(" ; "), "agora", "contagem ÷ n"],
        [gini ? "Gini(nó)" : "H(nó)", gini ? frStr(node.impFr) + " ≈ " + decN(node.impNum) : decN(node.impNum), "agora", "esta é a impureza ANTES de dividir"],
      ]} />
      <Eq>{impExpr(node.counts, crit)}</Eq>
    </div>) });
    steps.push({ title: label + ": testar os atributos e escolher", body: (<div>
      <p className="text-sm mb-1">Atributos ainda disponíveis aqui: {node.cands.map((c) => c.label).join(", ")}. (Os já usados no caminho não são testados de novo: complemento.)</p>
      {node.cands.map((c) => <CandBlock key={c.ai} ds={ds} node={node} cand={c} crit={crit} best={c === node.best} />)}
      <Box kind="conn" label="Escolha">{gini ? "Menor Gini ponderado (= maior ΔGini)" : "Maior ganho de informação"}: <b>{node.best.label}</b> ({gini ? "Gini_divisão = " + frStr(node.best.weightedFr) : "ganho = " + decN(node.best.gainNum)}).
        {node.ties.length ? " Empate com " + node.ties.join(", ") + ": qualquer um serve; usei o primeiro da lista (complemento)." : ""}</Box>
      <SimpleTable columns={[{ label: "Ramo", key: "v" }, { label: "Contagem", key: "c" }, { label: "Destino", key: "d" }]} rows={node.children.map((c) => ({
        v: <b>{ds.attrs[node.attr].label} = {c.value}</b>, c: countsStr(ds, c.node.counts),
        d: c.node.leaf ? <span>folha <b>{c.node.label}</b> ({c.node.stop})</span> : "ainda impuro: será dividido (próximo nó)",
      }))} />
    </div>) });
  });
  steps.push({ title: "Árvore final e contagens", body: (<div>
    <TreeSVG ds={ds} tree={tree} crit={crit} />
    <SimpleTable columns={[{ label: "Medida", key: "m" }, { label: "Valor", key: "v" }]} rows={[
      { m: "Nós internos (de decisão, com a raiz)", v: st.internal }, { m: "Folhas", v: st.leaves }, { m: "Total de nós", v: <b>{st.total}</b> }, { m: "Profundidade", v: st.depth },
      { m: "Acerto no treino", v: trainHits(ds, tree) + "/" + ds.rows.length },
    ]} />
    {dsKey === "spam" && (<Box kind="conn" label="Conferência com o slide 19 e 33–40">Raiz Palavras-chave; Contém → Links Externos; Não contém → Domínio; 4 folhas puras. Gini: Gini(S) = 0,5, Gini_novo = 0,32 e ΔGini = 0,18 (slides 37–38). Entropia: ganhos 0,28 (Palavras-chave), 0,12 (Domínio) e 0,03 (Links Externos) (slide 33).</Box>)}
    {dsKey === "enchente" && (<Box kind="conn" label="Q2 da prova">Esta é a árvore da Q2: 6 nós e 4 folhas. O gabarito com as afirmativas I–IV e a alternativa E está em <a className="text-indigo-700 underline" href="gabarito-av1-q2.html">gabarito-av1-q2.html</a>.</Box>)}
    {dsKey === "esporte" && (<Box kind="compl" label="(complemento) Empate no ramo Chuvoso">Umidade e Vento separam Chuvoso perfeitamente (Sim/Não). Escolher um ou outro é correto; só avise na resposta que houve empate.</Box>)}
    <Box kind="def" label="Como escrever isso na prova">Para cada nó: contagens, substituição na fórmula e resultado; depois a comparação dos atributos e a justificativa da escolha; por fim o desenho da árvore. O professor escreveu "Não demonstrado como chegou a esta resposta!" quando só havia o resultado.</Box>
  </div>) });
  return steps;
}

function App() {
  const [dsKey, setDsKey] = useState("spam");
  const [crit, setCrit] = useState("gini");
  const steps = useMemo(() => buildSteps(dsKey, crit), [dsKey, crit]);
  const intro = (
    <div className="border border-indigo-200 bg-indigo-50 rounded-lg p-3 mb-4 flex gap-6 flex-wrap items-center text-sm">
      <label>Conjunto: <select value={dsKey} onChange={(e) => setDsKey(e.target.value)} className="border border-neutral-300 rounded px-1 py-0.5">
        <option value="spam">{DS.spam.name}</option><option value="esporte">{DS.esporte.name}</option><option value="enchente">{DS.enchente.name}</option>
      </select></label>
      <label>Critério: <select value={crit} onChange={(e) => setCrit(e.target.value)} className="border border-neutral-300 rounded px-1 py-0.5">
        <option value="gini">Gini (menor impureza ponderada)</option><option value="entropy">Entropia (maior ganho)</option>
      </select></label>
      <span className="text-xs text-neutral-600">Trocar qualquer opção refaz todos os passos.</span>
    </div>
  );
  return <LessonShell key={dsKey + crit} title="Cálculo completo da árvore de decisão" subtitle="Aula 07. Cada número sai de uma contagem da tabela; todas as contas são refeitas pelo código para o conjunto e o critério escolhidos." steps={steps} intro={intro} />;
}
