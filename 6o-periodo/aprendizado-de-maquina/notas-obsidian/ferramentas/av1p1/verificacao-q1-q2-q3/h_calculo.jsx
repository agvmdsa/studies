const { useState, useMemo, createContext, useContext } = React;

// ---------- formatação pt-BR ----------
const fmt = (v, d = 2) => {
  if (v === null || v === undefined || !isFinite(v)) return "?";
  const r = Math.round(v * Math.pow(10, d)) / Math.pow(10, d);
  return (r === 0 ? 0 : r).toFixed(d).replace("-", "−").replace(".", ",");
};
const pct = (v, d = 1) => fmt(v * 100, d) + "%";

// ---------- cálculo (o mesmo que foi conferido em Python) ----------
function fitScaler(X, ddof = 0) {
  const n = X.length, d = X[0].length, mu = [], sd = [];
  for (let j = 0; j < d; j++) {
    const m = X.reduce((s, r) => s + r[j], 0) / n;
    const v = X.reduce((s, r) => s + (r[j] - m) ** 2, 0) / (n - ddof);
    mu.push(m); sd.push(Math.sqrt(v));
  }
  return { mu, sd };
}
const transform = (x, mu, sd) => x.map((v, j) => (v - mu[j]) / sd[j]);

function rankNeighbors(ds, scaled, ddof = 0) {
  const X = ds.train.map((r) => r.x);
  const { mu, sd } = fitScaler(X, ddof);
  const q = scaled ? transform(ds.test.x, mu, sd) : ds.test.x;
  const rows = ds.train.map((r) => {
    const p = scaled ? transform(r.x, mu, sd) : r.x;
    const terms = p.map((v, j) => (q[j] - v) ** 2);
    const sumsq = terms.reduce((a, b) => a + b, 0);
    return { n: r.n, y: r.y, raw: r.x, p, terms, sumsq, d: Math.sqrt(sumsq) };
  });
  rows.sort((a, b) => a.d - b.d);
  return { rows, q, mu, sd };
}

function voteK(rows, k) {
  const nb = rows.slice(0, k);
  const counts = {};
  nb.forEach((r) => { counts[r.y] = (counts[r.y] || 0) + 1; });
  const max = Math.max(...Object.values(counts));
  const winners = Object.keys(counts).filter((c) => counts[c] === max);
  return { nb, counts, winners, tie: winners.length > 1 };
}

// ---------- dados dos slides 14 a 20 da Aula 03 ----------
const DATASETS = {
  joquei: {
    label: "Jóquei x Halterofilista (slides 14 a 17)",
    attrs: ["peso (kg)", "altura (m)"],
    dec: [0, 2],
    classes: ["Jóquei", "Halterofilista"],
    train: [
      { n: "j1", x: [50, 1.60], y: "Jóquei" }, { n: "j2", x: [53, 1.65], y: "Jóquei" },
      { n: "j3", x: [60, 1.58], y: "Jóquei" }, { n: "j4", x: [62, 1.62], y: "Jóquei" },
      { n: "h1", x: [91, 1.75], y: "Halterofilista" }, { n: "h2", x: [102, 1.85], y: "Halterofilista" },
      { n: "h3", x: [105, 1.82], y: "Halterofilista" }, { n: "h4", x: [103, 1.77], y: "Halterofilista" },
      { n: "h5", x: [87, 1.73], y: "Halterofilista" },
    ],
    test: { n: "x", x: [70, 1.63] },
  },
  clientes: {
    label: "Clientes e o João (slides 18 a 20)",
    attrs: ["idade", "salário", "# cartões"],
    dec: [0, 0, 0],
    classes: ["0", "1"],
    train: [
      { n: "George", x: [35, 35, 3], y: "0" }, { n: "Paulo", x: [22, 50, 2], y: "1" },
      { n: "Raquel", x: [63, 200, 1], y: "0" }, { n: "Pedro", x: [59, 170, 1], y: "1" },
      { n: "Ana", x: [25, 40, 4], y: "0" },
    ],
    test: { n: "João", x: [37, 50, 2] },
  },
};
const fmtAttr = (ds, j, v, scaled) => fmt(v, scaled ? 4 : ds.dec[j]);
const yLabel = (ds, y) => (ds === DATASETS.clientes ? "y = " + y : y);

// ---------- layout ----------
function Stepper({ step, setStep, total }) {
  return (
    <div className="flex items-center justify-between mt-6">
      <button onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0}
        className="px-4 py-2 rounded bg-neutral-200 text-neutral-800 font-semibold disabled:opacity-40 disabled:cursor-not-allowed hover:bg-neutral-300">← Anterior</button>
      <div className="flex gap-1.5 flex-wrap justify-center max-w-xs">
        {Array.from({ length: total }).map((_, i) => (
          <span key={i} className={"w-2.5 h-2.5 rounded-full " + (i === step ? "bg-indigo-700" : "bg-neutral-300")}></span>
        ))}
      </div>
      <button onClick={() => setStep((s) => Math.min(total - 1, s + 1))} disabled={step === total - 1}
        className="px-4 py-2 rounded bg-indigo-700 text-white font-semibold disabled:opacity-40 disabled:cursor-not-allowed hover:bg-indigo-800">Próximo →</button>
    </div>
  );
}

const BOX_STYLES = {
  def: ["border-emerald-500 bg-emerald-50", "Definição"],
  warn: ["border-red-500 bg-red-50", "Pegadinha"],
  conn: ["border-blue-500 bg-blue-50", "Conexão"],
  formula: ["border-amber-500 bg-amber-50", "Fórmula"],
};
function Box({ kind, label, children }) {
  const [cls, defaultLabel] = BOX_STYLES[kind];
  return (
    <div className={"border-l-4 p-3 rounded text-sm my-2 " + cls}>
      <b>{label || defaultLabel}:</b> {children}
    </div>
  );
}

function SimpleTable({ columns, rows, highlightRow = -1, highlightRows = [] }) {
  return (
    <table className="w-full text-sm border-collapse my-2">
      <thead>
        <tr className="bg-neutral-800 text-white">
          {columns.map((c, i) => <th key={i} className="px-2 py-1.5 text-left">{c.label}</th>)}
        </tr>
      </thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={i} className={"border-b border-neutral-200 " + ((i === highlightRow || highlightRows.includes(i)) ? "bg-amber-100" : "")}>
            {columns.map((c, j) => <td key={j} className="px-2 py-1.5">{r[c.key]}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function LessonShell({ title, subtitle, steps }) {
  const [step, setStep] = useState(0);
  React.useEffect(() => {
    const onKey = (e) => {
      const tag = e.target && e.target.tagName;
      if (tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA") return;
      if (e.key === "ArrowRight") setStep((s) => Math.min(steps.length - 1, s + 1));
      if (e.key === "ArrowLeft") setStep((s) => Math.max(0, s - 1));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [steps.length]);
  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      <h1 className="text-2xl font-bold text-indigo-950 mb-1">{title}</h1>
      <p className="text-sm text-neutral-600 mb-6">{subtitle}</p>
      <div className="border border-neutral-300 rounded-xl p-6 bg-white fadein" key={step}>
        <p className="text-xs uppercase tracking-wide text-neutral-500 mb-1">Passo {step + 1} de {steps.length}</p>
        <h2 className="text-lg font-bold mb-3">{steps[step].title}</h2>
        {steps[step].body}
      </div>
      <Stepper step={step} setStep={setStep} total={steps.length} />
      <p className="text-xs text-neutral-400 mt-3 text-center">Dica: use as setas ← → do teclado para navegar.</p>
    </div>
  );
}

// controles reutilizáveis
function Pills({ options, value, onChange }) {
  return (
    <div className="flex flex-wrap gap-2 my-2">
      {options.map((o) => (
        <button key={o.value} onClick={() => onChange(o.value)}
          className={"px-3 py-1.5 rounded-full text-sm border " + (value === o.value ? "bg-indigo-700 text-white border-indigo-700" : "bg-white text-neutral-700 border-neutral-300 hover:bg-neutral-100")}>{o.label}</button>
      ))}
    </div>
  );
}

// barra de participação de cada atributo na soma dos quadrados
const BAR_COLORS = ["bg-indigo-500", "bg-amber-500", "bg-emerald-500", "bg-rose-500"];
function ShareBar({ ds, terms }) {
  const total = terms.reduce((a, b) => a + b, 0);
  return (
    <div>
      <div className="flex h-5 w-full rounded overflow-hidden bg-neutral-200">
        {terms.map((t, j) => (
          <div key={j} className={BAR_COLORS[j % 4]} style={{ width: (total ? (t / total) * 100 : 0) + "%" }} title={ds.attrs[j]}></div>
        ))}
      </div>
      <div className="flex flex-wrap gap-x-4 text-xs text-neutral-600 mt-1">
        {terms.map((t, j) => (
          <span key={j}><span className={"inline-block w-2 h-2 rounded-sm mr-1 " + BAR_COLORS[j % 4]}></span>{ds.attrs[j]}: {pct(total ? t / total : 0)}</span>
        ))}
      </div>
    </div>
  );
}

// ===================== PÁGINA: KNN — o cálculo completo (Aula 03, slides 8 a 22) =====================
const Ctx = createContext(null);
const useCtx = () => {
  const c = useContext(Ctx);
  const ds = DATASETS[c.dsKey];
  const k = Math.max(1, Math.min(c.k, ds.train.length));
  const res = rankNeighbors(ds, c.scaled);
  return { ...c, ds, k, res };
};

function Controls({ showK = true, showScale = true }) {
  const c = useCtx();
  return (
    <div className="bg-neutral-50 border border-neutral-200 rounded p-3 mb-3 text-sm space-y-1">
      <Pills value={c.dsKey} onChange={(v) => c.set({ dsKey: v, k: 3 })}
        options={Object.keys(DATASETS).map((key) => ({ value: key, label: DATASETS[key].label }))} />
      {showScale && (
        <Pills value={c.scaled} onChange={(v) => c.set({ scaled: v })}
          options={[{ value: false, label: "Valores originais" }, { value: true, label: "Padronizados (StandardScaler)" }]} />
      )}
      {showK && (
        <label className="block">k = <b>{c.k}</b>{" "}
          <input type="range" min="1" max={c.ds.train.length} value={c.k} onChange={(e) => c.set({ k: Number(e.target.value) })} />
        </label>
      )}
    </div>
  );
}

const fmtTerm = (t) => (Number.isInteger(t) ? fmt(t, 0) : fmt(t, 4));

// ---------- Passo 1: fórmula e de onde pegar ----------
function StepFormula() {
  return (
    <div className="space-y-3 text-sm">
      <Box kind="formula">d(x, y) = √( Σ (xᵢ − yᵢ)² ), somando sobre os n atributos. Também existem Manhattan: Σ |xᵢ − yᵢ| e Minkowski: (Σ |xᵢ − yᵢ|ᵖ)^(1/p); com p = 1 é Manhattan e com p = 2 é Euclidiana (slide 13).</Box>
      <SimpleTable columns={[{ key: "s", label: "Símbolo" }, { key: "q", label: "O que é" }, { key: "o", label: "De onde pegar" }]} rows={[
        { s: "x", q: "a amostra nova (teste)", o: "a linha que o enunciado pede para classificar" },
        { s: "y (ou xⱼ)", q: "um exemplo de treino", o: "cada linha da tabela de treino, uma por vez" },
        { s: "n", q: "número de atributos", o: "colunas de atributos (não conte o rótulo)" },
        { s: "xᵢ, yᵢ", q: "o atributo i dos dois pontos", o: "mesma coluna nos dois: peso com peso, altura com altura" },
        { s: "k", q: "quantos vizinhos votam", o: "enunciado, ou escolhido por validação cruzada (slide 22)" },
      ]} />
      <p className="font-semibold">Passo a passo:</p>
      <ol className="list-decimal ml-5 space-y-1">
        <li>Normalize os atributos (μ e σ calculados só no treino).</li>
        <li>Para cada exemplo de treino, subtraia coluna a coluna, eleve ao quadrado, some e tire a raiz.</li>
        <li>Ordene as distâncias da menor para a maior.</li>
        <li>Pegue os k primeiros e conte os rótulos (ou calcule a média, em regressão).</li>
        <li>A classe mais votada é a previsão. Se empatar, mude k ou desempate por distância.</li>
      </ol>
      <Box kind="warn" label="Erros típicos">
        Subtrair colunas diferentes; esquecer o quadrado ou a raiz; incluir o rótulo na soma; escolher as distâncias <b>maiores</b>; não normalizar com escalas muito diferentes.
      </Box>
    </div>
  );
}

// ---------- Passo 2: os dados ----------
function StepDados() {
  const c = useCtx();
  const cols = [{ key: "n", label: "Exemplo" }, ...c.ds.attrs.map((a, j) => ({ key: "a" + j, label: a })), { key: "y", label: "Rótulo" }];
  const rows = c.ds.train.map((r) => {
    const o = { n: r.n, y: yLabel(c.ds, r.y) };
    r.x.forEach((v, j) => { o["a" + j] = fmt(v, c.ds.dec[j]); });
    return o;
  });
  rows.push({ n: c.ds.test.n + " (nova)", y: "?", ...Object.fromEntries(c.ds.test.x.map((v, j) => ["a" + j, fmt(v, c.ds.dec[j])])) });
  return (
    <div className="space-y-3 text-sm">
      <Controls showK={false} showScale={false} />
      <SimpleTable columns={cols} rows={rows} highlightRow={rows.length - 1} />
      <p>Treino: {c.ds.train.length} exemplos, n = {c.ds.attrs.length} atributos. A última linha é a amostra a classificar. {c.dsKey === "joquei" && "Nota: o slide 15 omite d(x, h1) na lista; ela existe e vale 21,0003."}</p>
    </div>
  );
}

// ---------- Passo 3: cada distância ----------
function StepDistancias() {
  const c = useCtx();
  const { rows, q } = c.res;
  const order = c.ds.train.map((r) => rows.find((x) => x.n === r.n));
  return (
    <div className="space-y-3 text-sm">
      <Controls showK={false} />
      {c.scaled && (
        <Box kind="conn" label="Padronizado">
          A amostra nova vira [{q.map((v) => fmt(v, 4)).join("; ")}] com μ = [{c.res.mu.map((v) => fmt(v, 4)).join("; ")}] e σ = [{c.res.sd.map((v) => fmt(v, 4)).join("; ")}] (do treino).
        </Box>
      )}
      <div className="space-y-2">
        {order.map((r) => (
          <div key={r.n} className="border border-neutral-200 rounded p-2 font-mono text-xs leading-6 bg-white">
            <b>d({c.ds.test.n}, {r.n})</b> = √( {r.p.map((v, j) => "(" + fmtAttr(c.ds, j, q[j], c.scaled) + " − " + fmtAttr(c.ds, j, v, c.scaled) + ")²").join(" + ")} )
            <br />= √( {r.terms.map(fmtTerm).join(" + ")} ) = √{fmtTerm(r.sumsq)} = <b>{fmt(r.d, 4)}</b>
          </div>
        ))}
      </div>
      <p className="text-xs text-neutral-500">Os rótulos não entram na conta. Valores com 4 casas; os da versão original do slide diferem em Raquel (152,2247 → certo: 152,2399) e Pedro (121,995 → certo: 122,0041).</p>
    </div>
  );
}

// ---------- Passo 4: ordenar ----------
function StepOrdenar() {
  const c = useCtx();
  const { rows } = c.res;
  const cols = [{ key: "pos", label: "Posição" }, { key: "n", label: "Exemplo" }, { key: "d", label: "Distância" }, { key: "y", label: "Rótulo" }, { key: "in", label: "Entra no voto?" }];
  const data = rows.map((r, i) => ({ pos: i + 1, n: r.n, d: fmt(r.d, 4), y: yLabel(c.ds, r.y), in: i < c.k ? "sim (um dos " + c.k + " mais próximos)" : "não" }));
  return (
    <div className="space-y-3 text-sm">
      <Controls />
      <SimpleTable columns={cols} rows={data} highlightRows={rows.map((_, i) => i).filter((i) => i < c.k)} />
      <p>Ordene da <b>menor para a maior</b> distância e pegue as primeiras k linhas.</p>
    </div>
  );
}

// ---------- Passo 5: votar ----------
function StepVotar() {
  const c = useCtx();
  const { rows } = c.res;
  const v = voteK(rows, c.k);
  const winTxt = (vv) => (vv.tie ? "empate (" + vv.winners.map((w) => yLabel(c.ds, w)).join(" / ") + ")" : yLabel(c.ds, vv.winners[0]));
  const allK = Array.from({ length: c.ds.train.length }, (_, i) => i + 1);
  return (
    <div className="space-y-3 text-sm">
      <Controls />
      <p>Vizinhos (k = {c.k}): {v.nb.map((r) => r.n + " (" + yLabel(c.ds, r.y) + ", d = " + fmt(r.d, 4) + ")").join("; ")}.</p>
      <SimpleTable columns={[{ key: "c", label: "Classe" }, { key: "v", label: "Votos" }]}
        rows={Object.keys(v.counts).map((cl) => ({ c: yLabel(c.ds, cl), v: v.counts[cl] }))} />
      <p className="text-base">Previsão para <b>{c.ds.test.n}</b>: <b>{winTxt(v)}</b></p>
      {v.tie && <Box kind="warn" label="Empate">Os votos empataram: aumente ou diminua k, ou desempate pela menor distância.</Box>}
      <p className="font-semibold">A previsão para cada k:</p>
      <div className="flex flex-wrap gap-2 text-xs">
        {allK.map((q) => (
          <span key={q} className={"border rounded px-2 py-1 " + (q === c.k ? "border-indigo-600 bg-indigo-50" : "border-neutral-300 bg-neutral-50")}>k={q}: {winTxt(voteK(rows, q))}</span>
        ))}
      </div>
      <Box kind="conn" label="Sensibilidade a k (slide 22)">
        k pequeno: fronteira pouco suave, risco de overfitting. k grande: fronteira mais suave, risco de underfitting. Em classificação binária prefira k ímpar para evitar empate.
      </Box>
    </div>
  );
}

// ---------- Passo 6: normalizar muda algo? ----------
function StepNormalizar() {
  const c = useCtx();
  const raw = rankNeighbors(c.ds, false), scl = rankNeighbors(c.ds, true);
  const order = (rows) => rows.map((r) => r.n).join(" → ");
  const same = order(raw.rows) === order(scl.rows);
  const winTxt = (rows, k) => { const v = voteK(rows, k); return v.tie ? "empate" : yLabel(c.ds, v.winners[0]); };
  const allK = Array.from({ length: c.ds.train.length }, (_, i) => i + 1);
  const cols = [{ key: "a", label: "Atributo" }, { key: "mu", label: "μ (treino)" }, { key: "sd", label: "σ (treino, ÷ N)" }];
  const tab = c.ds.attrs.map((a, j) => ({ a, mu: fmt(scl.mu[j], 4), sd: fmt(scl.sd[j], 4) }));
  return (
    <div className="space-y-3 text-sm">
      <Controls showK={false} showScale={false} />
      <SimpleTable columns={cols} rows={tab} />
      <div className="grid md:grid-cols-2 gap-3">
        <div className="border border-neutral-200 rounded p-3"><p className="font-semibold">Sem normalizar</p><p className="text-xs">{order(raw.rows)}</p></div>
        <div className="border border-neutral-200 rounded p-3"><p className="font-semibold">Padronizado</p><p className="text-xs">{order(scl.rows)}</p></div>
      </div>
      <p>Ordem dos vizinhos: {same ? "igual nos dois casos" : <b>muda ao normalizar</b>}.</p>
      <div className="flex flex-wrap gap-2 text-xs">
        {allK.map((q) => (
          <span key={q} className="border border-neutral-300 rounded px-2 py-1 bg-neutral-50">k={q}: {winTxt(raw.rows, q)} / {winTxt(scl.rows, q)}</span>
        ))}
      </div>
      <p className="text-xs text-neutral-500">Cada par mostra a previsão sem normalizar / padronizado. Quando os dois lados coincidem, a normalização não mudou a decisão naquele k, mas ela muda as distâncias.</p>
    </div>
  );
}

// ---------- Passo 7: regressão ----------
function StepRegressao() {
  const ds = DATASETS.clientes;
  const [scaled, setScaled] = useState(false);
  const { rows } = rankNeighbors(ds, scaled);
  const mean = (k) => rows.slice(0, k).reduce((s, r) => s + Number(r.y), 0) / k;
  const cols = [{ key: "k", label: "k" }, { key: "nb", label: "Vizinhos" }, { key: "conta", label: "Média dos y" }, { key: "yhat", label: "ŷ" }];
  const data = [1, 2, 3, 4, 5].map((k) => ({ k, nb: rows.slice(0, k).map((r) => r.n).join(", "), conta: "(" + rows.slice(0, k).map((r) => r.y).join(" + ") + ") ÷ " + k, yhat: fmt(mean(k), 3) }));
  return (
    <div className="space-y-3 text-sm">
      <Box kind="def" label="Regressão (slides 8 e 11)">Em vez de votar, a previsão é a <b>média dos valores</b> dos k vizinhos: ŷ = (1/k) Σ yᵢ.</Box>
      <Pills value={scaled} onChange={setScaled} options={[{ value: false, label: "Valores originais" }, { value: true, label: "Padronizados" }]} />
      <SimpleTable columns={cols} rows={data} />
      <p className="text-xs text-neutral-500">Uso didático (complemento): aqui o y é 0 ou 1, então a média lê-se como a fração de vizinhos que cancelam. Em regressão de verdade o y é uma quantidade contínua (ex.: preço).</p>
    </div>
  );
}

// ---------- Passo 8: ficha ----------
function StepFicha() {
  return (
    <div className="space-y-3 text-sm">
      <SimpleTable columns={[{ key: "a", label: "Etapa" }, { key: "b", label: "O que escrever na prova" }]} rows={[
        { a: "1", b: "A fórmula d = √Σ(xᵢ − yᵢ)² e o que é cada letra." },
        { a: "2", b: "Se houver escalas diferentes: normalização com μ e σ do treino (mostre os valores)." },
        { a: "3", b: "Cada distância escrita por extenso, com os quadrados e a soma." },
        { a: "4", b: "A tabela ordenada e a marca dos k mais próximos." },
        { a: "5", b: "A contagem de votos e a classe vencedora (ou a média)." },
        { a: "6", b: "Comentário sobre k: o que muda com k menor ou maior." },
      ]} />
      <Box kind="warn" label="Erros de digitação nos slides (não repita)">
        Slide 15 e 16: lista sem d(x, h1). Slide 17: "d(x, j3)" mostra a conta de j2, e "√(−17² + −0,1²)" tem sinais errados; o certo é √((−17)² + (−0,1)²). Slide 20: Raquel é 152,2399 e Pedro é 122,0041.
      </Box>
      <p className="text-xs text-neutral-500">Todos os números desta página são calculados na hora pelo mesmo algoritmo que foi conferido contra Python independente. Esta página não foi vista renderizada em navegador; foi validada por análise de sintaxe e conferência do cálculo.</p>
    </div>
  );
}

const LESSON = {
  title: "KNN: o cálculo completo, passo a passo",
  subtitle: "Aula 03 · distância euclidiana, ordenação, votação e k, com os exemplos dos slides 14 a 20. Troque o conjunto, a normalização e o k.",
  steps: [
    { title: "A fórmula e de onde pegar cada termo", body: <StepFormula /> },
    { title: "Os dados e a amostra nova", body: <StepDados /> },
    { title: "Cada distância, escrita por extenso", body: <StepDistancias /> },
    { title: "Ordenar e pegar os k mais próximos", body: <StepOrdenar /> },
    { title: "Votar", body: <StepVotar /> },
    { title: "Normalizar muda algo?", body: <StepNormalizar /> },
    { title: "E em regressão? A média dos vizinhos", body: <StepRegressao /> },
    { title: "Ficha para a prova", body: <StepFicha /> },
  ],
};

function App() {
  const [st, setSt] = useState({ dsKey: "clientes", scaled: false, k: 3 });
  const value = { ...st, set: (p) => setSt((s) => ({ ...s, ...p })) };
  return (
    <Ctx.Provider value={value}>
      <LessonShell title={LESSON.title} subtitle={LESSON.subtitle} steps={LESSON.steps} />
    </Ctx.Provider>
  );
}
export { LESSON, DATASETS, rankNeighbors, voteK, fitScaler, transform, App };
export const CTX = Ctx;
