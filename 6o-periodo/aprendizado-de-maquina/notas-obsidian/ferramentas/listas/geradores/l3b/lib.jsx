// ===================== BIBLIOTECA (copiada do padrão gabarito-av1-q1 / gabarito-lista5-f) =====================
const { useState } = React;
const clean = (v) => Math.round(v * 1e9) / 1e9;
const fmt = (v, d = 2) => {
  const x = clean(v);
  if (Number.isInteger(x)) return String(x).replace("-", "−");
  return x.toFixed(d).replace(".", ",").replace("-", "−");
};
const pct = (v, d = 1) => fmt(v, d) + " %";
const mean = (a) => a.reduce((s, x) => s + x, 0) / a.length;
const holdoutSizes = (N, testFrac) => { const t = Math.ceil(clean(N * testFrac)); return { train: N - t, test: t }; };
const kfoldTests = (N, k) => Array.from({ length: k }, (_, i) => Math.floor(N / k) + (i < N % k ? 1 : 0));
const tssSizes = (N, s) => { const t = Math.floor(N / (s + 1)); const first = N - s * t; return Array.from({ length: s }, (_, i) => ({ train: first + i * t, test: t })); };
// hipergeométrica: P(X = k) com N itens, K "Sim", n sorteados sem reposição (via soma de logaritmos)
const logFact = (() => { const cache = [0]; return (n) => { for (let i = cache.length; i <= n; i++) cache[i] = cache[i - 1] + Math.log(i); return cache[n]; }; })();
const logC = (n, k) => (k < 0 || k > n ? -Infinity : logFact(n) - logFact(k) - logFact(n - k));
const hyperPmf = (N, K, n, k) => Math.exp(logC(K, k) + logC(N - K, n - k) - logC(N, n));
const hyperSum = (N, K, n, a, b) => { let s = 0; for (let k = Math.max(0, a); k <= Math.min(b, K, n); k++) s += hyperPmf(N, K, n, k); return s; };
const hyperSd = (N, K, n) => Math.sqrt(n * (K / N) * ((N - K) / N) * ((N - n) / (N - 1)));
const REVEAL_ALL = typeof globalThis !== "undefined" && globalThis.__REVEAL_ALL__ === true;

const BOX_STYLES = {
  def: ["border-emerald-500 bg-emerald-50", "Definição"],
  warn: ["border-red-500 bg-red-50", "Pegadinha"],
  conn: ["border-blue-500 bg-blue-50", "Conexão"],
  formula: ["border-amber-500 bg-amber-50", "Fórmula"],
  extra: ["border-neutral-400 bg-neutral-100", "(complemento)"],
  read: ["border-violet-500 bg-violet-50", "Como ler"],
};
function Box({ kind, label, children }) {
  const [cls, defaultLabel] = BOX_STYLES[kind];
  return (<div className={"border-l-4 p-3 rounded text-sm my-2 " + cls}><b>{label || defaultLabel}:</b> {children}</div>);
}
function SimpleTable({ columns, rows, highlightRow = -1, small = false }) {
  return (
    <div className="overflow-x-auto"><table className={"w-full border-collapse my-2 " + (small ? "text-xs" : "text-sm")}>
      <thead><tr className="bg-neutral-800 text-white">
        {columns.map((c, i) => <th key={i} className="px-2 py-1.5 text-left">{c.label}</th>)}
      </tr></thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={i} className={"border-b border-neutral-200 align-top " + (i === highlightRow ? "bg-amber-100" : "")}>
            {columns.map((c, j) => <td key={j} className="px-2 py-1.5">{r[c.key]}</td>)}
          </tr>
        ))}
      </tbody>
    </table></div>
  );
}
function Code({ children }) {
  return <pre className="bg-neutral-900 text-neutral-100 text-xs rounded p-3 my-2 overflow-x-auto">{children}</pre>;
}
function Eq({ children }) {
  return <div className="font-mono text-sm bg-amber-50 border border-amber-200 rounded px-3 py-1.5 my-1.5 overflow-x-auto">{children}</div>;
}
function NumInput({ label, value, onChange, min = 1, max = 1000000, step = 1 }) {
  return (
    <label className="text-sm inline-flex items-center gap-2 mr-4 my-1">
      <span className="text-neutral-700">{label}</span>
      <input type="number" value={value} min={min} max={max} step={step}
        onChange={(e) => { const v = parseFloat(e.target.value); if (!isNaN(v)) onChange(Math.max(min, Math.min(max, v))); }}
        className="w-24 border border-neutral-300 rounded px-2 py-1 bg-white" />
    </label>
  );
}

// "De onde vem cada valor" (mesmas cores do gabarito-lista5-f, mais "slide" e "complemento")
const FONTE_STYLE = {
  enun: ["bg-blue-100 text-blue-900", "enunciado"], ant: ["bg-amber-100 text-amber-900", "outra questão da lista"],
  agora: ["bg-emerald-100 text-emerald-900", "calculado agora"], regra: ["bg-neutral-200 text-neutral-800", "regra"],
  slide: ["bg-orange-100 text-orange-900", "slide da Aula 04"], comp: ["bg-purple-100 text-purple-900", "complemento"],
};
function FonteTag({ k, children }) {
  const st = FONTE_STYLE[k];
  return <span><span className={"inline-block text-[10px] font-bold rounded px-1.5 py-0.5 mr-1 " + st[0]}>{st[1]}</span>{children}</span>;
}
function Fonte({ formulas = [], rows }) {
  return (
    <div>
      {formulas.map((f, i) => <Eq key={i}>{f}</Eq>)}
      <SimpleTable columns={[{ label: "Termo", key: "t" }, { label: "Valor", key: "v" }, { label: "De onde vem", key: "d" }]}
        rows={rows.map((r) => ({ t: <b>{r[0]}</b>, v: r[1], d: <FonteTag k={r[2]}>{r[3]}</FonteTag> }))} />
    </div>
  );
}

// Tabela desenhada como no PDF do professor (bordas pretas, centralizada, sem cores), com destaque opcional.
function ProfTable({ head, rows, hlRow = -1, hlCol = -1, caption }) {
  return (
    <div className="my-3 overflow-x-auto">
      <table className="border-collapse bg-white text-sm mx-auto">
        <thead><tr>{head.map((h, j) => <th key={j} className={"border border-black px-4 py-2 font-bold " + (j === hlCol ? "bg-violet-100" : "")}>{h}</th>)}</tr></thead>
        <tbody>{rows.map((r, i) => (
          <tr key={i}>{r.map((c, j) => <td key={j} className={"border border-black px-4 py-2 text-center " + (i === hlRow || j === hlCol ? "bg-violet-50" : "")}>{c}</td>)}</tr>
        ))}</tbody>
      </table>
      {caption && <p className="text-xs text-neutral-500 text-center mt-1">{caption}</p>}
    </div>
  );
}
// Passo "Como ler esta tabela": o que é cada linha, cada coluna e as leituras erradas comuns.
function ReadTable({ table, linha, cols, erradas, depois }) {
  return (
    <div>
      {table}
      <Box kind="read" label="Primeiro: o que é uma linha?">{linha}</Box>
      <SimpleTable small columns={[{ key: "c", label: "Coluna" }, { key: "s", label: "O que significa" }]} rows={cols.map(([c, s]) => ({ c: <b>{c}</b>, s }))} />
      {erradas.map((e, i) => <Box key={i} kind="warn" label={"Leitura errada comum " + (i + 1)}>{e}</Box>)}
      {depois}
    </div>
  );
}

const GabCtx = React.createContext({ open: 0, close: 0 });
function StepPlayer({ steps, answer }) {
  const ctx = React.useContext(GabCtx);
  const n = steps.length;
  const [k, setK] = useState(REVEAL_ALL ? n : 0);
  const [playing, setPlaying] = useState(false);
  React.useEffect(() => { if (ctx.open > 0) setK(n); }, [ctx.open]);
  React.useEffect(() => { if (ctx.close > 0) { setK(0); setPlaying(false); } }, [ctx.close]);
  React.useEffect(() => {
    if (!playing) return undefined;
    if (k >= n) { setPlaying(false); return undefined; }
    const id = setTimeout(() => setK((v) => Math.min(n, v + 1)), 1800);
    return () => clearTimeout(id);
  }, [playing, k, n]);
  return (
    <div className="border border-indigo-200 rounded-lg bg-white p-3 my-2">
      <div className="flex items-center gap-2 flex-wrap mb-2">
        <button onClick={() => { setPlaying(false); setK((v) => Math.max(0, v - 1)); }} disabled={k === 0} className="px-3 py-1 rounded bg-neutral-200 text-sm font-semibold disabled:opacity-40">← Voltar</button>
        <button onClick={() => { setPlaying(false); setK((v) => Math.min(n, v + 1)); }} disabled={k === n} className="px-3 py-1 rounded bg-indigo-700 text-white text-sm font-semibold disabled:opacity-40">Próximo passo →</button>
        <button onClick={() => { if (k >= n) setK(0); setPlaying((p) => !p); }} className="px-3 py-1 rounded bg-amber-200 text-amber-900 text-sm font-semibold">{playing ? "⏸ Pausar" : "▶ Tocar"}</button>
        <button onClick={() => { setPlaying(false); setK(n); }} className="px-3 py-1 rounded text-neutral-600 text-sm hover:text-neutral-900">Mostrar tudo</button>
        <button onClick={() => { setPlaying(false); setK(0); }} className="px-3 py-1 rounded text-neutral-600 text-sm hover:text-neutral-900">Recomeçar</button>
        <span className="text-xs text-neutral-500 ml-auto">Passo {k} de {n}</span>
      </div>
      {k === 0 && <p className="text-sm text-neutral-500">Tente responder no papel primeiro. Depois clique em <b>Próximo passo</b> para ver o raciocínio se construir.</p>}
      {steps.slice(0, k).map((s, i) => (
        <div key={i} className={"border-l-4 rounded px-3 py-2 my-2 text-sm leading-relaxed " + (i === k - 1 && k < n ? "border-indigo-600 bg-indigo-50/60 fadein" : "border-neutral-300 bg-neutral-50")}>
          <p className="text-xs font-bold text-indigo-900 mb-1">Passo {i + 1} — {s.title}</p>
          <div className="space-y-1.5">{s.body}</div>
        </div>
      ))}
      {k === n && answer && <div className="border-l-4 border-emerald-600 bg-emerald-50 rounded px-3 py-2 my-2 text-sm fadein"><b>Resposta-modelo (o que escrever):</b> {answer}</div>}
    </div>
  );
}
function QuestionBlock({ q }) {
  return (
    <div id={"q" + q.num} className="border border-neutral-300 rounded-xl p-5 bg-white mb-8">
      <h2 className="text-lg font-bold text-indigo-950 mb-2">Questão {q.num}{q.title ? " — " + q.title : ""}</h2>
      <div className="border-l-4 border-neutral-400 bg-neutral-50 rounded px-3 py-2 text-sm leading-relaxed mb-3">{q.statement}</div>
      {q.data}{q.overview}
      {(q.parts || []).map((p) => (
        <div key={p.label} className="mt-4">
          <p className="text-sm"><span className="inline-block bg-indigo-700 text-white text-xs font-bold rounded px-2 py-0.5 mr-2">{p.label})</span>{p.prompt}</p>
          <StepPlayer steps={p.steps} answer={p.answer} />
        </div>
      ))}
    </div>
  );
}
function GabaritoPage({ title, subtitle, intro = null, questions }) {
  const [ctx, setCtx] = useState({ open: 0, close: 0 });
  return (
    <GabCtx.Provider value={ctx}>
      <div className="max-w-4xl mx-auto px-6 py-10">
        <h1 className="text-2xl font-bold text-indigo-950 mb-1">{title}</h1>
        <p className="text-sm text-neutral-600 mb-4">{subtitle}</p>
        {intro}
        <div className="sticky top-0 z-10 bg-neutral-50/95 backdrop-blur border-b border-neutral-200 py-2 mb-6 text-sm flex items-center gap-2 flex-wrap">
          <span className="font-semibold text-indigo-950">Questões:</span>
          {questions.map((q) => <a key={q.num} href={"#q" + q.num} className="px-2 py-0.5 rounded bg-indigo-100 text-indigo-900 font-semibold hover:bg-indigo-200">{q.num}</a>)}
          <button onClick={() => setCtx((c) => ({ open: c.open + 1, close: 0 }))} className="ml-auto px-3 py-1 rounded bg-neutral-200 text-xs font-semibold">Abrir todos os passos</button>
          <button onClick={() => setCtx((c) => ({ open: 0, close: c.close + 1 }))} className="px-3 py-1 rounded bg-neutral-200 text-xs font-semibold">Fechar todos</button>
        </div>
        {questions.map((q) => <QuestionBlock key={q.num} q={q} />)}
      </div>
    </GabCtx.Provider>
  );
}

// ---------- diagramas ----------
const C_TR = "#4f46e5", C_VA = "#f59e0b", C_TE = "#dc2626", C_NO = "#d4d4d4";
// K-Fold: uma linha por iteração; o fold amarelo é a validação daquela iteração.
function FoldDiagram({ N, k }) {
  const sizes = kfoldTests(N, k);
  return (
    <div className="my-2">
      {sizes.map((_, it) => (
        <div key={it} className="flex items-center gap-2 my-1">
          <span className="text-xs w-20 text-neutral-600">iteração {it + 1}</span>
          <div className="flex flex-1 h-6 rounded overflow-hidden border border-neutral-300 text-[11px] text-white">
            {sizes.map((s, f) => (
              <div key={f} style={{ width: (100 * s / N) + "%", background: f === it ? C_VA : C_TR }} className="flex items-center justify-center border-r border-white/60">{f === it ? "valida " + s : "treina " + s}</div>
            ))}
          </div>
        </div>
      ))}
      <p className="text-xs text-neutral-500">Azul = treino daquela iteração · amarelo = validação daquela iteração. Cada exemplo fica amarelo exatamente uma vez.</p>
    </div>
  );
}
// TimeSeriesSplit: o treino cresce, o teste é sempre o bloco seguinte.
function TSSDiagram({ N, s }) {
  const folds = tssSizes(N, s);
  return (
    <div className="my-2">
      {folds.map((f, i) => (
        <div key={i} className="flex items-center gap-2 my-1">
          <span className="text-xs w-16 text-neutral-600">fold {i + 1}</span>
          <div className="flex flex-1 h-6 rounded overflow-hidden border border-neutral-300 text-[11px] text-white">
            <div style={{ width: (100 * f.train / N) + "%", background: C_TR }} className="flex items-center justify-center whitespace-nowrap overflow-hidden">treino {f.train}</div>
            <div style={{ width: (100 * f.test / N) + "%", background: C_TE }} className="flex items-center justify-center whitespace-nowrap overflow-hidden">teste {f.test}</div>
            <div style={{ width: (100 * (N - f.train - f.test) / N) + "%", background: C_NO }}></div>
          </div>
        </div>
      ))}
      <p className="text-xs text-neutral-500">Tempo corre da esquerda (dia 1) para a direita (dia {N}). Cinza = futuro que aquele fold ainda não usa.</p>
    </div>
  );
}
// Faixas média ± 1 desvio de cada modelo (Q19)
function IntervalChart({ items, lo = 50, hi = 100 }) {
  const W = 560, H = 40 + items.length * 46, x = (v) => 60 + (W - 90) * (v - lo) / (hi - lo);
  return (
    <svg viewBox={"0 0 " + W + " " + H} className="w-full max-w-xl my-2">
      {[50, 60, 70, 80, 90, 100].filter((t) => t >= lo && t <= hi).map((t) => (
        <g key={t}><line x1={x(t)} x2={x(t)} y1={10} y2={H - 22} stroke="#e5e5e5" /><text x={x(t)} y={H - 6} fontSize="11" textAnchor="middle" fill="#737373">{t}%</text></g>
      ))}
      {items.map((it, i) => {
        const y = 30 + i * 46;
        return (
          <g key={it.name}>
            <text x={8} y={y + 4} fontSize="13" fontWeight="bold">{it.name}</text>
            <line x1={x(it.m - it.s)} x2={x(it.m + it.s)} y1={y} y2={y} stroke={it.color} strokeWidth="8" strokeLinecap="round" opacity="0.45" />
            <circle cx={x(it.m)} cy={y} r="6" fill={it.color} />
            <text x={x(it.m + it.s) + 8} y={y + 4} fontSize="11" fill="#404040">{it.m}% ± {it.s}% → de {it.m - it.s}% a {it.m + it.s}%</text>
          </g>
        );
      })}
    </svg>
  );
}
