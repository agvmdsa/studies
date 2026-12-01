// ===================== PÁGINA: KNN — distância e normalização (Aula 03, slides 14 a 21) =====================

// ---------- Passo 1: o problema ----------
function StepProblema() {
  const ds = DATASETS.clientes;
  const { rows } = rankNeighbors(ds, false);
  const raquel = rows.find((r) => r.n === "Raquel");
  const total = raquel.sumsq;
  return (
    <div className="space-y-3 text-sm">
      <p>A distância euclidiana <b>soma</b> os quadrados das diferenças de <b>todos</b> os atributos na mesma conta. Se um atributo tem números grandes, o quadrado dele é enorme e <b>engole</b> os outros.</p>
      <p>Exemplo do slide 20: a distância entre <b>João</b> [37; 50; 2] e <b>Raquel</b> [63; 200; 1]:</p>
      <div className="bg-neutral-50 border border-neutral-200 rounded p-3 font-mono text-xs leading-6">
        d = √( (37 − 63)² + (50 − 200)² + (2 − 1)² )<br />
        d = √( {fmt(raquel.terms[0], 0)} + {fmt(raquel.terms[1], 0)} + {fmt(raquel.terms[2], 0)} )<br />
        d = √{fmt(total, 0)} = <b>{fmt(raquel.d, 4)}</b>
      </div>
      <ShareBar ds={ds} terms={raquel.terms} />
      <Box kind="warn" label="Leitura">
        O salário contribui com {fmt(raquel.terms[1], 0)} de {fmt(total, 0)}: <b>{pct(raquel.terms[1] / total)}</b> da soma. Idade e número de cartões quase não aparecem. O cartão, que é uma diferença de 1 unidade, vale {pct(raquel.terms[2] / total, 3)}.
      </Box>
      <Box kind="def" label="Slide 21">
        Características com magnitude maior terão impacto maior; as de magnitude menor, impacto menor. Para sanar, <b>normalize</b>: todas as características devem ter a mesma magnitude. Solução mais comum: <b>StandardScaler</b>.
      </Box>
    </div>
  );
}

// ---------- Passo 2: quem manda na distância ----------
function StepShares() {
  const [dsKey, setDsKey] = useState("clientes");
  const ds = DATASETS[dsKey];
  const raw = rankNeighbors(ds, false).rows;
  const scl = rankNeighbors(ds, true).rows;
  const [sel, setSel] = useState(0);
  const names = ds.train.map((r) => r.n);
  const idx = Math.min(sel, names.length - 1);
  const name = names[idx];
  const r1 = raw.find((r) => r.n === name), r2 = scl.find((r) => r.n === name);
  return (
    <div className="space-y-3 text-sm">
      <Pills value={dsKey} onChange={(v) => { setDsKey(v); setSel(0); }}
        options={[{ value: "clientes", label: "Clientes (3 atributos)" }, { value: "joquei", label: "Jóquei x Halterofilista (2 atributos)" }]} />
      <label className="block">Distância de <b>{ds.test.n}</b> até:{" "}
        <select className="border border-neutral-300 rounded px-2 py-1" value={idx} onChange={(e) => setSel(Number(e.target.value))}>
          {names.map((n, i) => <option key={n} value={i}>{n}</option>)}
        </select>
      </label>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="border border-neutral-200 rounded p-3">
          <p className="font-semibold mb-1">Sem normalizar</p>
          <p className="text-xs text-neutral-500 mb-2">d = {fmt(r1.d, 4)}</p>
          <ShareBar ds={ds} terms={r1.terms} />
        </div>
        <div className="border border-neutral-200 rounded p-3">
          <p className="font-semibold mb-1">Com StandardScaler</p>
          <p className="text-xs text-neutral-500 mb-2">d = {fmt(r2.d, 4)}</p>
          <ShareBar ds={ds} terms={r2.terms} />
        </div>
      </div>
      <p>Cada barra mostra a <b>fração da soma dos quadrados</b> que vem de cada atributo. Sem normalizar, um atributo costuma dominar; depois de padronizar, as contribuições ficam na mesma ordem de grandeza.</p>
      {dsKey === "joquei" && (
        <Box kind="warn" label="Slide 17">
          No exemplo do jóquei, a altura contribui com cerca de 0,0001% da soma (diferença de 0,02 m contra 17 kg). Por isso j2 (17,0000) e h5 (17,0003) parecem empatados: só o peso decide.
        </Box>
      )}
    </div>
  );
}

// ---------- Passo 3: StandardScaler ----------
function StepScaler() {
  const ds = DATASETS.clientes;
  const [col, setCol] = useState(0);
  const [ddof, setDdof] = useState(0);
  const X = ds.train.map((r) => r.x);
  const { mu, sd } = fitScaler(X, ddof);
  const vals = X.map((r) => r[col]);
  const dev = vals.map((v) => v - mu[col]);
  const sq = dev.map((v) => v * v);
  const n = vals.length;
  const q = transform(ds.test.x, mu, sd);
  const cols = [
    { key: "n", label: "Cliente" }, { key: "v", label: "valor x" }, { key: "dev", label: "x − μ" }, { key: "sq", label: "(x − μ)²" }, { key: "z", label: "z = (x − μ) / σ" },
  ];
  const tab = ds.train.map((r, i) => ({ n: r.n, v: fmt(vals[i], 0), dev: fmt(dev[i], 2), sq: fmt(sq[i], 2), z: fmt(dev[i] / sd[col], 4) }));
  return (
    <div className="space-y-3 text-sm">
      <Box kind="formula">z = (x − μ) / σ, com μ = média da coluna <b>no treino</b> e σ = desvio padrão da coluna <b>no treino</b>.</Box>
      <Pills value={col} onChange={setCol} options={ds.attrs.map((a, i) => ({ value: i, label: a }))} />
      <Pills value={ddof} onChange={setDdof} options={[{ value: 0, label: "σ populacional (÷ N): é o do StandardScaler" }, { value: 1, label: "σ amostral (÷ N − 1)" }]} />
      <ol className="list-decimal ml-5 space-y-1">
        <li>Média: μ = ({vals.join(" + ")}) ÷ {n} = <b>{fmt(mu[col], 4)}</b></li>
        <li>Desvios x − μ e seus quadrados (tabela abaixo). Soma dos quadrados = <b>{fmt(sq.reduce((a, b) => a + b, 0), 2)}</b></li>
        <li>σ = √( {fmt(sq.reduce((a, b) => a + b, 0), 2)} ÷ {n - ddof} ) = <b>{fmt(sd[col], 4)}</b></li>
        <li>Cada z = (x − μ) ÷ σ.</li>
      </ol>
      <SimpleTable columns={cols} rows={tab} />
      <Box kind="conn" label="A amostra nova (João)">
        João é transformado com <b>o mesmo μ e σ do treino</b>: z({ds.attrs[col]}) = ({ds.test.x[col]} − {fmt(mu[col], 4)}) ÷ {fmt(sd[col], 4)} = <b>{fmt(q[col], 4)}</b>.
        {" "}Todas as colunas de João: [{q.map((v) => fmt(v, 4)).join("; ")}].
      </Box>
      <p className="text-xs text-neutral-500">Escolher σ amostral muda um pouco os z, mas não muda a ideia. O <code>StandardScaler</code> do sklearn usa o populacional.</p>
    </div>
  );
}

// ---------- Passo 4: antes x depois ----------
function StepAntesDepois() {
  const [dsKey, setDsKey] = useState("clientes");
  const [k, setK] = useState(3);
  const ds = DATASETS[dsKey];
  const raw = rankNeighbors(ds, false).rows;
  const scl = rankNeighbors(ds, true).rows;
  const kk = Math.min(k, ds.train.length);
  const v1 = voteK(raw, kk), v2 = voteK(scl, kk);
  const order = (rows) => rows.map((r) => r.n).join(" → ");
  const same = order(raw) === order(scl);
  const colsT = [{ key: "pos", label: "#" }, { key: "n", label: "Ponto" }, { key: "d", label: "Distância" }, { key: "y", label: "Classe" }];
  const mk = (rows) => rows.map((r, i) => ({ pos: i + 1, n: r.n, d: fmt(r.d, 4), y: yLabel(ds, r.y) }));
  const winTxt = (v) => (v.tie ? "empate: " + v.winners.map((w) => yLabel(ds, w)).join(" / ") : yLabel(ds, v.winners[0]));
  const allK = Array.from({ length: ds.train.length }, (_, i) => i + 1);
  return (
    <div className="space-y-3 text-sm">
      <Pills value={dsKey} onChange={(v) => { setDsKey(v); setK(3); }}
        options={[{ value: "clientes", label: "Clientes" }, { value: "joquei", label: "Jóquei x Halterofilista" }]} />
      <label className="block">k = <b>{kk}</b>{" "}
        <input type="range" min="1" max={ds.train.length} value={kk} onChange={(e) => setK(Number(e.target.value))} />
      </label>
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <p className="font-semibold">Sem normalizar</p>
          <SimpleTable columns={colsT} rows={mk(raw)} highlightRows={raw.map((_, i) => i).filter((i) => i < kk)} />
          <p>Previsão com k = {kk}: <b>{winTxt(v1)}</b></p>
        </div>
        <div>
          <p className="font-semibold">Com StandardScaler</p>
          <SimpleTable columns={colsT} rows={mk(scl)} highlightRows={scl.map((_, i) => i).filter((i) => i < kk)} />
          <p>Previsão com k = {kk}: <b>{winTxt(v2)}</b></p>
        </div>
      </div>
      <p>Ordem dos vizinhos: {same ? "a mesma nos dois casos" : <b>muda ao normalizar</b>}.</p>
      <Box kind="def" label="O que observar">
        {dsKey === "clientes"
          ? "Aqui a ordem e a votação não mudam (Paulo, George, Ana, Pedro, Raquel), mas as distâncias deixam de ser dominadas pelo salário. Que a decisão não mude neste exemplo não garante que não mude em outros dados."
          : "Aqui a ordem muda: depois de padronizar, j1 passa à frente de h5 (o 4º e o 5º trocam), porque a altura passa a contar. Com k = 4 o conjunto de vizinhos muda (sem normalizar entra h5; padronizado entra j1), embora a classe prevista continue Jóquei em todos os k de 1 a 5."}
      </Box>
      <p className="font-semibold">Previsão para cada k (sem normalizar / padronizado):</p>
      <div className="flex flex-wrap gap-2 text-xs">
        {allK.map((q) => (
          <span key={q} className="border border-neutral-300 rounded px-2 py-1 bg-neutral-50">k={q}: {winTxt(voteK(raw, q))} / {winTxt(voteK(scl, q))}</span>
        ))}
      </div>
    </div>
  );
}

// ---------- Passo 5: vazamento ----------
function StepVazamento() {
  const ds = DATASETS.clientes;
  const X = ds.train.map((r) => r.x);
  const ok = fitScaler(X, 0);
  const bad = fitScaler([...X, ds.test.x], 0);
  const zOk = transform(ds.test.x, ok.mu, ok.sd);
  const zBad = transform(ds.test.x, bad.mu, bad.sd);
  const cols = [{ key: "a", label: "Atributo" }, { key: "mo", label: "μ (só treino)" }, { key: "mb", label: "μ (treino + teste)" }, { key: "zo", label: "z do João (correto)" }, { key: "zb", label: "z do João (com vazamento)" }];
  const rows = ds.attrs.map((a, j) => ({ a, mo: fmt(ok.mu[j], 4), mb: fmt(bad.mu[j], 4), zo: fmt(zOk[j], 4), zb: fmt(zBad[j], 4) }));
  return (
    <div className="space-y-3 text-sm">
      <Box kind="warn" label="Vazamento de dados (Aula 04, slide 19)">
        Calcular μ e σ usando <b>também</b> a amostra de teste faz o teste "contaminar" os parâmetros. O desempenho medido fica artificialmente alto.
      </Box>
      <SimpleTable columns={cols} rows={rows} />
      <p>A diferença é pequena aqui porque o teste é um ponto só, mas a regra não muda: <b>ajuste (fit) no treino; aplique (transform) no teste</b>.</p>
      <pre className="bg-neutral-900 text-neutral-100 rounded p-3 text-xs overflow-x-auto">{`scaler = StandardScaler()
X_train = scaler.fit_transform(X_train)   # aprende μ e σ só no treino
X_test  = scaler.transform(X_test)        # aplica os mesmos μ e σ`}</pre>
      <Box kind="conn" label="Com validação cruzada">
        Em cada fold, ajuste o scaler <b>só no treino daquele fold</b>.
      </Box>
    </div>
  );
}

// ---------- Passo 6: ficha ----------
function StepFicha() {
  return (
    <div className="space-y-3 text-sm">
      <SimpleTable columns={[{ key: "a", label: "Pergunta" }, { key: "b", label: "Resposta curta" }]} rows={[
        { a: "Por que normalizar no KNN?", b: "A distância soma todos os atributos; os de escala grande dominam." },
        { a: "Qual fórmula?", b: "z = (x − μ) / σ, coluna por coluna." },
        { a: "De onde vêm μ e σ?", b: "Das linhas de treino. A amostra nova usa os mesmos." },
        { a: "σ populacional ou amostral?", b: "O StandardScaler usa populacional (÷ N)." },
        { a: "A árvore de decisão precisa disso?", b: "Não: compara um atributo por vez, sem somar escalas (slide 5 da Aula 07)." },
        { a: "Normalizar muda sempre a previsão?", b: "Não. Pode mudar a ordem dos vizinhos (jóquei) ou não (clientes)." },
      ]} />
      <Box kind="warn" label="Erros típicos">
        Normalizar o dataset inteiro antes de dividir (vazamento); normalizar só algumas colunas; calcular μ e σ separadamente para o teste; esquecer de normalizar a amostra nova.
      </Box>
      <p className="text-xs text-neutral-500">Números calculados por Python independente (não são os dos slides, que têm erros de digitação em Raquel e Pedro). Esta página não foi vista renderizada em navegador; foi validada por análise de sintaxe e por conferência do cálculo contra Python.</p>
    </div>
  );
}

const LESSON = {
  title: "KNN: distância e normalização",
  subtitle: "Aula 03 · por que a escala distorce a distância e como o StandardScaler corrige, com os exemplos dos slides 14 a 21.",
  steps: [
    { title: "O problema: um atributo engole os outros", body: <StepProblema /> },
    { title: "Quem manda na distância?", body: <StepShares /> },
    { title: "StandardScaler passo a passo", body: <StepScaler /> },
    { title: "Antes x depois: vizinhos e votação", body: <StepAntesDepois /> },
    { title: "Armadilha: vazamento ao normalizar", body: <StepVazamento /> },
    { title: "Ficha para a prova", body: <StepFicha /> },
  ],
};

function App() {
  return <LessonShell title={LESSON.title} subtitle={LESSON.subtitle} steps={LESSON.steps} />;
}
ReactDOM.createRoot(document.getElementById("root")).render(<App />);
