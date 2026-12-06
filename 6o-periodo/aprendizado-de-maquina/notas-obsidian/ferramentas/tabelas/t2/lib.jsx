// ===================== BIBLIOTECA — lições "Como ler a tabela do professor" =====================
const { useState, useEffect, useMemo } = React;

// ---------- formatação pt-BR ----------
const fx = (v, d = 3) => {
  if (v === null || v === undefined || !isFinite(v)) return "?";
  const r = Math.round(v * Math.pow(10, d)) / Math.pow(10, d);
  return r.toFixed(d).replace("-", "−").replace(".", ",");
};
const fmt = (v, d = 2) => {
  if (v === null || v === undefined || !isFinite(v)) return "?";
  const r = Math.round(v * Math.pow(10, d)) / Math.pow(10, d);
  return String(r).replace("-", "−").replace(".", ",");
};

// ---------- frações exatas ----------
const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) { const t = a % b; a = b; b = t; } return a || 1; };
const Fr = (n, d = 1) => { if (d < 0) { n = -n; d = -d; } const g = gcd(n, d); return { n: n / g, d: d / g }; };
const frAdd = (a, b) => Fr(a.n * b.d + b.n * a.d, a.d * b.d);
const frSub = (a, b) => Fr(a.n * b.d - b.n * a.d, a.d * b.d);
const frMul = (a, b) => Fr(a.n * b.n, a.d * b.d);
const frDiv = (a, b) => Fr(a.n * b.d, a.d * b.n);
const frNum = (a) => a.n / a.d;
const frStr = (a) => (a.d === 1 ? String(a.n) : a.n + "/" + a.d);
const frEq = (a, pair) => a.n === pair[0] && a.d === pair[1];
const sum = (a) => a.reduce((s, x) => s + x, 0);
const giniFr = (counts) => { const N = sum(counts); if (N === 0) return Fr(0); return Fr(N * N - sum(counts.map((c) => c * c)), N * N); };
function giniExpr(counts) {
  const N = sum(counts); const S = sum(counts.map((c) => c * c));
  const terms = counts.map((c) => "(" + c + "/" + N + ")²").join(" + ");
  const red = Fr(N * N - S, N * N); const raw = (N * N - S) + "/" + (N * N);
  return "1 − [" + terms + "] = 1 − " + S + "/" + (N * N) + " = " + raw + (frStr(red) !== raw ? " = " + frStr(red) : "") + " ≈ " + fx(frNum(red), 3);
}

// ---------- caixas ----------
const BOX_STYLES = {
  def: ["border-emerald-500 bg-emerald-50", "Definição"],
  tip: ["border-sky-500 bg-sky-50", "Dica"],
  warn: ["border-red-500 bg-red-50", "Pegadinha"],
  conn: ["border-blue-500 bg-blue-50", "Conexão"],
  formula: ["border-amber-500 bg-amber-50", "Fórmula"],
  compl: ["border-neutral-400 bg-neutral-100", "(complemento)"],
  ok: ["border-emerald-600 bg-emerald-50", "Certo"],
};
function Box({ kind, label, children }) {
  const [cls, defaultLabel] = BOX_STYLES[kind];
  return (<div className={"border-l-4 p-3 rounded text-sm my-2 " + cls}><b>{label || defaultLabel}:</b> {children}</div>);
}
function Eq({ children }) {
  return <p className="font-mono text-sm bg-white border border-neutral-200 rounded px-2 py-1 my-1 overflow-x-auto">{children}</p>;
}
function SimpleTable({ columns, rows }) {
  return (
    <div className="overflow-x-auto"><table className="w-full text-sm border-collapse my-2">
      <thead><tr className="bg-neutral-800 text-white">{columns.map((c, i) => <th key={i} className="px-2 py-1.5 text-left">{c.label}</th>)}</tr></thead>
      <tbody>{rows.map((r, i) => (
        <tr key={i} className={"border-b border-neutral-200 align-top " + (r._hl ? "bg-amber-100" : "")}>
          {columns.map((c, j) => <td key={j} className="px-2 py-1.5">{r[c.key]}</td>)}
        </tr>))}</tbody>
    </table></div>
  );
}
function Tag({ color, children }) {
  return <span className={"inline-block text-xs font-bold rounded px-1.5 py-0.5 mr-1 " + color}>{children}</span>;
}
function Reveal({ label = "Mostrar o resultado", children }) {
  const [open, setOpen] = useState(typeof window !== "undefined" && !!window.__REVEAL_ALL__);
  return (<div className="my-2">
    {!open && <button className="px-3 py-1.5 rounded bg-amber-500 text-white text-sm font-semibold hover:bg-amber-600" onClick={() => setOpen(true)}>{label}</button>}
    {open && <div className="fadein">{children}</div>}
  </div>);
}

// ---------- pergunta de múltipla escolha com resposta imediata ----------
function Quiz({ q, options, correct, explain }) {
  const [pick, setPick] = useState(null);
  return (
    <div className="border border-neutral-300 rounded-lg p-3 my-3 bg-white">
      <p className="text-sm font-semibold mb-2">{q}</p>
      <div className="flex flex-wrap gap-2">
        {options.map((o, i) => {
          const chosen = pick === i; const good = i === correct;
          const cls = pick === null ? "bg-neutral-100 hover:bg-neutral-200 border-neutral-300"
            : good ? "bg-emerald-100 border-emerald-500" : chosen ? "bg-red-100 border-red-500" : "bg-neutral-50 border-neutral-200 opacity-60";
          return <button key={i} className={"px-3 py-1.5 rounded border text-sm " + cls} onClick={() => setPick(i)}>{o}</button>;
        })}
      </div>
      {pick !== null && <p className={"text-sm mt-2 " + (pick === correct ? "text-emerald-800" : "text-red-800")}>
        <b>{pick === correct ? "Certo." : "Não. A resposta é " + options[correct] + "."}</b> {explain}</p>}
    </div>
  );
}

// ---------- casca da lição: passos, setas e ▶ Tocar ----------
function Stepper({ step, setStep, total, playing, setPlaying }) {
  return (
    <div className="flex items-center justify-between mt-4 gap-3 flex-wrap">
      <button className="px-3 py-1.5 rounded border border-neutral-300 bg-white text-sm disabled:opacity-40" disabled={step === 0} onClick={() => setStep(step - 1)}>← Anterior</button>
      <div className="flex gap-1.5 flex-wrap">{Array.from({ length: total }, (_, i) => (
        <button key={i} aria-label={"Passo " + (i + 1)} onClick={() => setStep(i)}
          className={"w-3 h-3 rounded-full " + (i === step ? "bg-indigo-700" : i < step ? "bg-indigo-300" : "bg-neutral-300")} />))}</div>
      <div className="flex gap-2">
        <button className="px-3 py-1.5 rounded border border-neutral-300 bg-white text-sm" onClick={() => setPlaying(!playing)}>{playing ? "❚❚ Pausar" : "▶ Tocar"}</button>
        <button className="px-3 py-1.5 rounded bg-indigo-700 text-white text-sm disabled:opacity-40" disabled={step === total - 1} onClick={() => setStep(step + 1)}>Próximo →</button>
      </div>
    </div>
  );
}
function LessonShell({ title, subtitle, steps, intro = null }) {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const onKey = (e) => {
      const tag = e.target && e.target.tagName;
      if (tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA") return;
      if (e.key === "ArrowRight") setStep((s) => Math.min(steps.length - 1, s + 1));
      if (e.key === "ArrowLeft") setStep((s) => Math.max(0, s - 1));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [steps.length]);
  useEffect(() => {
    if (!playing) return undefined;
    const t = setInterval(() => setStep((s) => { if (s >= steps.length - 1) { setPlaying(false); return s; } return s + 1; }), 6000);
    return () => clearInterval(t);
  }, [playing, steps.length]);
  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      <h1 className="text-2xl font-bold text-indigo-950 mb-1">{title}</h1>
      <p className="text-sm text-neutral-600 mb-4">{subtitle}</p>
      {intro}
      <div className="border border-neutral-300 rounded-xl p-6 bg-white fadein" key={step}>
        <p className="text-xs uppercase tracking-wide text-neutral-500 mb-1">Passo {step + 1} de {steps.length}</p>
        <h2 className="text-lg font-bold mb-3">{steps[step].title}</h2>
        {steps[step].body}
      </div>
      <Stepper step={step} setStep={setStep} total={steps.length} playing={playing} setPlaying={setPlaying} />
      <p className="text-xs text-neutral-400 mt-3 text-center">Dica: use as setas ← → do teclado ou clique nas bolinhas.</p>
    </div>
  );
}

// ---------- seletor de versão da prova ----------
function VersionPicker({ ver, setVer, nomes }) {
  return (
    <div className="flex flex-wrap items-center gap-2 mb-4">
      <span className="text-sm font-semibold text-neutral-700">Versão da prova:</span>
      {Object.keys(nomes).map((k) => (
        <button key={k} onClick={() => setVer(k)}
          className={"px-3 py-1.5 rounded border text-sm " + (ver === k ? "bg-indigo-700 text-white border-indigo-700" : "bg-white border-neutral-300 hover:bg-neutral-100")}>{nomes[k]}</button>))}
    </div>
  );
}
