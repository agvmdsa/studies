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
