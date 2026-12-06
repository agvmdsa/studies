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
// ===================== PÁGINA: Lista 3, Questões 16 a 24 =====================
// Dados retomados de outras questões da mesma lista (Q1, Q4, Q5), copiados do PDF do professor.
const SPAM = [
  ["Contém", "Sim", "Novo", 1], ["Não contém", "Não", "Novo", 1], ["Não contém", "Sim", "Antigo", 0], ["Contém", "Não", "Novo", 0],
  ["Contém", "Sim", "Novo", 1], ["Contém", "Sim", "Antigo", 1], ["Não contém", "Não", "Novo", 0], ["Não contém", "Não", "Antigo", 0],
];
const Q4 = [["A", 2, 72, 70], ["B", 5, 91, 84], ["C", 15, 100, 68]];
const KF19 = { A: [70, 1], B: [84, 3], C: [68, 9] };
const SAL = [[1, 30], [2, 35], [3, 40], [6, 70], [7, 75], [8, 80]];
const V21 = [["Hold-out", "Médio", "Alto", "Baixo"], ["K-Fold", "Baixo", "Médio", "Médio"], ["LOO", "Baixo", "Alto", "Alto"]];

// ---------- contas (todas por código; conferidas por um Python independente com frações exatas) ----------
const K = (() => {
  const N = SPAM.length, pos = SPAM.filter((r) => r[3] === 1).length;
  const h16 = holdoutSizes(N, 0.2);
  const accPoss = Array.from({ length: h16.test + 1 }, (_, a) => 100 * a / h16.test);
  const comb = (n, k) => Math.round(Math.exp(logC(n, k)));
  // pares de e-mails com os mesmos atributos
  const groups = {};
  SPAM.forEach((r, i) => { const key = r.slice(0, 3).join(" / "); (groups[key] = groups[key] || []).push([i + 1, r[3]]); });
  const conflitos = Object.entries(groups).filter(([, v]) => new Set(v.map((x) => x[1])).size > 1);
  const iguais = Object.entries(groups).filter(([, v]) => v.length > 1 && new Set(v.map((x) => x[1])).size === 1);
  // Q17
  const N17 = 1000, K17 = Math.round(N17 * 0.05), h17 = holdoutSizes(N17, 0.2);
  const estrat = Math.round(K17 * h17.test / N17);
  const q17 = {
    N: N17, K: K17, test: h17.test, train: h17.train, esperado: K17 * h17.test / N17, estratTeste: estrat, estratTreino: K17 - estrat,
    dp: hyperSd(N17, K17, h17.test), p0: hyperPmf(N17, K17, h17.test, 0), pLe5: hyperSum(N17, K17, h17.test, 0, 5),
    pGe15: hyperSum(N17, K17, h17.test, 15, K17), pFora: 1 - hyperSum(N17, K17, h17.test, 8, 12),
    accSempreNao: 100 * (N17 - K17) / N17, recallPasso: 100 / estrat,
    p0pequeno: hyperPmf(100, 5, holdoutSizes(100, 0.2).test, 0),
  };
  // Q18
  const q18 = { val: kfoldTests(200, 5)[0], train: 200 - kfoldTests(200, 5)[0], val10: kfoldTests(200, 10)[0] };
  // Q19
  const q19 = {};
  Object.entries(KF19).forEach(([m, [mu, s]]) => { q19[m] = { lo: mu - s, hi: mu + s }; });
  const gaps = Q4.map((r) => r[2] - r[3]);
  // Q20
  const q20 = { iter: N, train: N - 1, test: 1, passo: 100 / N, maxLOO: 100 * (N - 2) / N, vsK5: 100000 / 5, comum: (N - 2) / (N - 1) };
  // Q22: pd.cut (bordas iguais; pandas estende a borda esquerda em 0,1% da amplitude)
  const cut = (vals, b) => {
    const lo = Math.min(...vals), hi = Math.max(...vals), w = (hi - lo) / b;
    const edges = Array.from({ length: b + 1 }, (_, i) => lo + i * w); edges[0] = lo - (hi - lo) / 1000;
    const idx = vals.map((v) => edges.findIndex((e, i) => i < b && v > e && v <= edges[i + 1]));
    return { edges, idx, cont: Array.from({ length: b }, (_, i) => idx.filter((x) => x === i).length) };
  };
  const sal = SAL.map((r) => r[1]);
  const g1 = SAL.filter((r) => r[0] <= 3).map((r) => r[1]), g2 = SAL.filter((r) => r[0] > 3).map((r) => r[1]);
  const m1 = mean(g1), m2 = mean(g2);
  const err = SAL.map(([x, y]) => y - (x <= 3 ? m1 : m2));
  const sse = err.reduce((s, e) => s + e * e, 0), mse = sse / err.length, mae = err.reduce((s, e) => s + Math.abs(e), 0) / err.length;
  const q22 = { b2: cut(sal, 2), b5: cut(sal, 5), m1, m2, err, sse, mse, rmse: Math.sqrt(mse), mae };
  // Q23
  const D = 3 * 365, tss = tssSizes(D, 5), h23 = holdoutSizes(D, 0.2);
  const q23 = { D, tss, hoTrain: h23.train, hoTest: h23.test, meses1: tss[0].train / (365 / 12) };
  // Q24
  const q24 = { bPos: 50000 * 0.02, bPosFold: 50000 * 0.02 / 5, bTest: holdoutSizes(50000, 0.2).test, bTestPos: holdoutSizes(50000, 0.2).test * 0.02, dFold: kfoldTests(150, 5)[0], dPorClasse: kfoldTests(150, 5)[0] / 3 };
  return { N, pos, h16, accPoss, nDiv: comb(N, h16.test), conflitos, iguais, q17, q18, q19, gaps, q20, q22, q23, q24 };
})();
if (typeof globalThis !== "undefined") globalThis.__L3B__ = K;

const spamTable = (hl = -1) => <ProfTable head={["Palavra-chave", "Links externos", "Domínio", "Spam"]} rows={SPAM} hlRow={hl} caption="Dataset da Questão 1 da lista (8 e-mails), como o professor desenhou." />;
const q4Table = <ProfTable head={["Modelo", "max_depth", "Acurácia Treino", "Acurácia Teste"]} rows={Q4.map((r) => [r[0], r[1], r[2] + "%", r[3] + "%"])} caption="Tabela da Questão 4 da lista (um único hold-out)." />;
const v21Table = <ProfTable head={["Método", "Viés", "Variância", "Custo"]} rows={V21} caption="Tabela da Questão 21 (no deck recebido da Aula 04 ela é o slide 18; a lista diz slide 20)." />;
const salTable = <ProfTable head={["Experiência", "Salário"]} rows={SAL} caption="Dataset da Questão 5 da lista (salário em mil reais)." />;
const q28Table = <ProfTable head={["Cenário", "Estratégia recomendada"]} rows={[
  ["Classificação, dados balanceados", "Hold-out ou K-Fold"], ["Classificação, dados desbalanceados", "Hold-out ou K-Fold estratificado"],
  ["Regressão", "Hold-out/K-Fold (estratificar por bins se y for assimétrico)"], ["Dataset muito pequeno", "Leave-one-out (LOO)"],
  ["Dados com ordem temporal", "Hold-out temporal ou TimeSeriesSplit, sem embaralhar"]]} caption="Slide 28 da Aula 04, “Resumo: qual usar?”." />;

function HyperCalc() {
  const [N, setN] = useState(1000), [p, setP] = useState(5), [t, setT] = useState(20);
  const Kp = Math.round(N * p / 100), n = holdoutSizes(N, t / 100).test;
  const ok = Kp >= 1 && n >= 1 && n < N;
  return (
    <div className="border border-purple-200 rounded p-3 my-2 bg-purple-50/40">
      <p className="text-xs font-bold text-purple-900 mb-1">Calculadora (complemento): quantos “Sim” caem no teste sem estratificar?</p>
      <NumInput label="clientes" value={N} onChange={setN} min={10} max={100000} />
      <NumInput label="% de Sim" value={p} onChange={setP} min={0.1} max={50} step={0.1} />
      <NumInput label="% de teste" value={t} onChange={setT} min={1} max={90} />
      {ok ? (
        <p className="text-sm mt-1">{Kp} “Sim” no total; teste com {n} clientes. Com estratificação: {fmt(Kp * n / N, 1)} “Sim” no teste (a proporção é mantida). Sem estratificação: em média {fmt(Kp * n / N, 1)}, mas com desvio de {fmt(hyperSd(N, Kp, n), 2)}; chance de o teste ficar <b>sem nenhum “Sim”</b>: {fmt(100 * hyperPmf(N, Kp, n, 0), 3)} %.</p>
      ) : <p className="text-sm mt-1">Ajuste os valores (precisa haver pelo menos 1 “Sim” e 1 cliente no teste).</p>}
    </div>
  );
}
function FoldCalc() {
  const [N, setN] = useState(200), [k, setK] = useState(5);
  const kk = Math.max(2, Math.min(Math.round(k), Math.min(N, 20)));
  const sz = kfoldTests(N, kk);
  return (
    <div className="border border-neutral-300 rounded p-3 my-2">
      <NumInput label="exemplos N" value={N} onChange={(v) => setN(Math.round(v))} min={2} max={100000} />
      <NumInput label="k" value={k} onChange={setK} min={2} max={20} />
      <p className="text-sm">Validação por fold: {[...new Set(sz)].join(" ou ")} exemplos (treino: {[...new Set(sz.map((s) => N - s))].join(" ou ")}). {N % kk !== 0 ? "Como " + N + " não divide por " + kk + ", os primeiros " + (N % kk) + " folds ficam com 1 exemplo a mais (regra do sklearn, complemento)." : ""}</p>
      {N <= 2000 && kk <= 10 ? <FoldDiagram N={N} k={kk} /> : null}
    </div>
  );
}

const pc = (v, d = 1) => fmt(100 * v, d) + " %";

const QUESTIONS = [
  // ---------------------------------------------------------------- Q16
  {
    num: 16, title: "Árvore sem limite, 100% num único hold-out",
    statement: <span>Você treina uma Árvore de Decisão sem limite de profundidade (<code>max_depth=None</code>) no dataset de spam da Questão 1 e obtém 100% de acurácia no teste usando um único hold-out (80/20). <b>a)</b> Isso significa que o modelo generaliza bem? Relacione com a frase do slide 2: "erro de treino ≠ erro real". <b>b)</b> Se você repetisse esse hold-out com 10 sementes aleatórias diferentes, o que provavelmente aconteceria com a acurácia? Por que uma árvore sem restrição de profundidade é especialmente sensível a isso (dica: pense em viés x variância)? <b>c)</b> Qual método visto na aula resolve justamente esse problema de "alta variabilidade nos resultados"?</span>,
    overview: <Box kind="conn" label="Visão geral">A questão parece conceitual, mas tem uma conta escondida: <b>quantos e-mails sobram para o teste</b>. Com 8 e-mails e 20% de teste, são só {K.h16.test}. É isso que decide os três itens.</Box>,
    parts: [
      {
        label: "a", prompt: "Isso significa que o modelo generaliza bem? Relacione com “erro de treino ≠ erro real”.",
        steps: [
          { title: "Como ler esta tabela (o dataset da Questão 1)", body: <ReadTable table={spamTable()}
            linha={<span>cada linha é <b>um e-mail</b> (um exemplo). São {K.N} linhas, então {K.N} e-mails: {K.pos} spam e {K.N - K.pos} não spam.</span>}
            cols={[["Palavra-chave, Links externos, Domínio", "atributos: o que a árvore pode perguntar (as entradas)."], ["Spam", "o rótulo que a árvore tenta acertar (1 = spam, 0 = não spam). Não é um atributo."]]}
            erradas={[
              <span>ler “Spam” como mais um atributo. É a <b>resposta</b>; a árvore nunca a usa para decidir.</span>,
              <span>achar que linhas iguais são erro de digitação. As linhas {K.iguais.map(([, v]) => v.map((x) => x[0]).join(" e ")).join(", ")} têm os mesmos atributos e o mesmo rótulo: são e-mails diferentes que se parecem.</span>,
              <span>não notar o <b>conflito</b>: as linhas {K.conflitos.map(([, v]) => v.map((x) => x[0] + " (Spam = " + x[1] + ")").join(" e ")).join(", ")} têm exatamente os mesmos atributos ({K.conflitos.map(([k]) => k).join("")}) e rótulos diferentes. Nenhuma árvore separa as duas. Isso vai pesar nas Questões 16 e 20.</span>,
            ]} /> },
          { title: "O que o item pede", body: <p>Decidir se “100% no teste” prova que a árvore acerta e-mails <b>novos</b> (generaliza). A frase do slide 2 da Aula 04 lembra que acertar os dados que você tem não é o mesmo que acertar os dados do mundo.</p> },
          { title: "Quantos e-mails ficam no teste", body: <Fonte formulas={["teste = 20% × 8 = 1,6 → arredonda para cima → 2 e-mails;  treino = 8 − 2 = 6"]} rows={[
            ["N", K.N, "ant", "Questão 1: 8 linhas na tabela"], ["fração de teste", "20%", "enun", "“hold-out (80/20)”"],
            ["teste", K.h16.test, "comp", "o train_test_split do sklearn arredonda o teste para cima"], ["treino", K.h16.train, "agora", "8 − 2"]]} /> },
          { title: "Que acurácias são possíveis com 2 e-mails", body: <div>
            <p>Cada e-mail de teste vale <b>{fmt(100 / K.h16.test)} pontos</b>. Só existem {K.accPoss.length} resultados possíveis: {K.accPoss.map((a) => fmt(a) + "%").join(", ")}.</p>
            <p>“100%” quer dizer apenas: <b>acertou 2 de 2</b>. Há {K.nDiv} maneiras diferentes de escolher os 2 e-mails de teste (combinações de 8 tomados 2 a 2, complemento); a semente escolheu uma delas.</p>
          </div> },
          { title: "Ligação com “erro de treino ≠ erro real”", body: <div>
            <p>Uma árvore sem limite cresce até cada folha ficar pura: ela praticamente <b>decora</b> os 6 e-mails de treino. O erro dela nos dados que viu é quase zero, mas isso não diz nada sobre e-mails novos (slide 2).</p>
            <p>O teste deveria medir o “erro real”, mas um teste de 2 e-mails é pequeno demais: acertar 2 por sorte é fácil. O 100% é uma estimativa com <b>altíssima incerteza</b>, não uma prova.</p>
          </div> },
        ],
        answer: <span>Não. Com 8 e-mails, o teste 80/20 tem só 2 exemplos (cada um vale 50 pontos; os resultados possíveis são 0%, 50% e 100%). Acertar 2 de 2 pode ser sorte daquela divisão. A árvore sem limite decora o treino, e o slide 2 lembra que erro de treino ≠ erro real; aqui nem o teste é grande o bastante para medir o erro real.</span>,
      },
      {
        label: "b", prompt: "E se repetisse o hold-out com 10 sementes? Por que a árvore sem restrição é especialmente sensível?",
        steps: [
          { title: "O que o item pede", body: <p>Prever o que acontece com a acurácia quando só muda <b>quais</b> e-mails vão para o teste, e explicar pelo par viés × variância.</p> },
          { title: "O resultado vai pular entre 0%, 50% e 100%", body: <div>
            <p>Com outra semente, o teste pega outros 2 e-mails. Como só existem 3 resultados possíveis, a acurácia vai <b>oscilar muito</b> entre as 10 repetições; um 100% isolado não se repetiria sempre.</p>
            <p>Um caso que dá erro garantido: se o e-mail {K.conflitos[0][1][0][0]} cair no teste e o {K.conflitos[0][1][1][0]} ficar no treino (ou o contrário), a árvore aprende o rótulo do que está no treino para aqueles atributos idênticos e <b>erra com certeza</b> o do teste.</p>
          </div> },
          { title: "Viés x variância", body: <div>
            <p>Árvore sem limite = <b>viés baixo e variância alta</b>: tirar ou trocar um único e-mail do treino pode mudar a primeira pergunta da árvore e, com ela, a árvore inteira (Aula 07). Árvore diferente a cada semente → previsões diferentes → acurácia diferente.</p>
            <p>Somam-se duas fontes de oscilação: o modelo instável e o teste minúsculo.</p>
          </div> },
        ],
        answer: <span>A acurácia mudaria bastante de uma semente para outra (com 2 e-mails de teste ela só pode ser 0%, 50% ou 100%). A árvore sem limite de profundidade tem baixo viés e alta variância: pequenas mudanças no treino mudam a árvore inteira, então o resultado depende muito de qual divisão foi sorteada.</span>,
      },
      {
        label: "c", prompt: "Qual método resolve a “alta variabilidade nos resultados”?",
        steps: [
          { title: "O que o slide diz", body: <div>
            <p>O slide 9 lista os problemas do hold-out: <b>alta variabilidade</b> e dependência da aleatoriedade. O slide 10 apresenta o <b>hold-out repetido</b> (“reduz a variabilidade”) e os slides 11 a 14 a <b>validação cruzada (K-Fold)</b>, “menos impactada pela divisão dos dados”.</p>
            <Box kind="conn">com só 8 exemplos, o caso extremo do K-Fold, o <b>Leave-one-out</b>, é o recomendado para “dataset muito pequeno” (slide 28). É o tema da Questão 20.</Box>
          </div> },
        ],
        answer: <span>A validação cruzada (K-Fold): cada exemplo é testado uma vez e o resultado é a média dos k folds, com o desvio padrão mostrando a variação. O hold-out repetido também reduz a variabilidade. Com 8 exemplos, o Leave-one-out (k = N) é a escolha natural.</span>,
      },
    ],
  },
  // ---------------------------------------------------------------- Q17
  {
    num: 17, title: "Classe rara (5%) e stratify",
    statement: <span>Você tem um dataset de 1.000 clientes para prever "vai cancelar assinatura" (Sim/Não), sendo apenas 5% "Sim" (classe rara). <b>a)</b> Por que um hold-out comum (<code>train_test_split</code> sem <code>stratify</code>) é arriscado nesse caso, especialmente para treinar uma árvore de decisão pequena (<code>max_depth=3</code>)? <b>b)</b> Mesmo estratificado, uma única divisão ainda é suficiente para confiar no desempenho da árvore? Justifique.</span>,
    overview: <Box kind="conn" label="Visão geral">O enunciado não diz o tamanho do teste. Usamos <b>80/20</b> (o mesmo da Questão 16); a calculadora abaixo deixa você trocar.</Box>,
    parts: [
      {
        label: "a", prompt: "Por que o hold-out sem stratify é arriscado, especialmente para uma árvore pequena?",
        steps: [
          { title: "O que o item pede", body: <p>Explicar o que pode dar errado quando a divisão é sorteada sem olhar a classe, numa base onde só 1 em cada 20 clientes é “Sim”.</p> },
          { title: "Quantos “Sim” existem e onde deveriam cair", body: <Fonte formulas={["Sim = 5% × 1.000 = 50;   teste = 20% × 1.000 = 200;   Sim esperados no teste = 50 × 200/1.000 = 10"]} rows={[
            ["clientes", K.q17.N, "enun", "1.000 clientes"], ["Sim", K.q17.K, "agora", "5% de 1.000"], ["teste / treino", K.q17.test + " / " + K.q17.train, "comp", "80/20 assumido"],
            ["Sim no teste com stratify", K.q17.estratTeste + " (e " + K.q17.estratTreino + " no treino)", "slide", "slide 8: divisão proporcional das classes"]]} /> },
          { title: "Sem stratify, o número de “Sim” no teste é sorteio", body: <div>
            <p>Em média continua {fmt(K.q17.esperado)}, mas varia com desvio de cerca de <b>{fmt(K.q17.dp, 2)}</b> (distribuição hipergeométrica, complemento):</p>
            <SimpleTable small columns={[{ key: "e", label: "O que pode acontecer" }, { key: "p", label: "Chance" }]} rows={[
              { e: "5 ou menos “Sim” no teste (metade do esperado)", p: pc(K.q17.pLe5) }, { e: "15 ou mais “Sim” no teste", p: pc(K.q17.pGe15) },
              { e: "fora da faixa de 8 a 12", p: pc(K.q17.pFora) }, { e: "nenhum “Sim” no teste", p: fmt(100 * K.q17.p0, 4) + " %" }]} />
            <p>Com 1.000 clientes, ficar sem nenhum “Sim” é raríssimo, mas a proporção varia bastante. Em bases pequenas o risco é real: com 100 clientes e 5 “Sim”, um teste de 20 fica sem nenhum “Sim” em {pc(K.q17.p0pequeno)} das divisões.</p>
            <HyperCalc />
          </div> },
          { title: "Por que piora com uma árvore pequena (max_depth = 3)", body: <div>
            <p>Uma árvore de profundidade 3 tem no máximo 3 perguntas em sequência. Com poucos “Sim” no treino, as divisões que reduzem a impureza quase só separam “Não” de “Não”, e as folhas ficam com maioria “Não”.</p>
            <p>O resultado provável é prever “Não” para quase todos. Um modelo que <b>sempre</b> diz “Não” já tem <b>{fmt(K.q17.accSempreNao)}% de acurácia</b> e recall zero para quem cancela: a acurácia engana (Aula 05).</p>
            <p>E o teste mede mal a classe rara: com {K.q17.estratTeste} “Sim” no teste, cada cliente vale {fmt(K.q17.recallPasso)} pontos de recall.</p>
          </div> },
        ],
        answer: <span>Com só 50 “Sim” (5% de 1.000), o sorteio sem stratify pode deixar o treino ou o teste com bem menos “Sim” que o esperado (em 20% de teste espera-se 10, mas varia com desvio ≈ 2,8). A árvore rasa, com poucos exemplos da classe rara, tende a prever sempre “Não” (95% de acurácia e recall zero), e o teste fica com tão poucos “Sim” que o desempenho nessa classe não é medido de forma confiável. O stratify mantém os 5% nos dois lados.</span>,
      },
      {
        label: "b", prompt: "Mesmo estratificado, uma única divisão basta?",
        steps: [
          { title: "O que o item pede", body: <p>Separar dois problemas: <b>proporção</b> das classes (o stratify resolve) e <b>variabilidade</b> de uma divisão só (o stratify não resolve).</p> },
          { title: "O que o stratify não resolve", body: <div>
            <p>Ele garante 10 “Sim” no teste, mas <b>quais</b> 10 ainda é sorteio. Trocar 1 cliente difícil por um fácil já muda o recall em {fmt(K.q17.recallPasso)} pontos. Continua sendo uma estimativa de uma divisão só, com a alta variabilidade do hold-out (slides 7 e 9).</p>
          </div> },
          { title: "O que fazer", body: <p>Repetir a avaliação: K-Fold estratificado (cada fold com os 5%; <code>StratifiedKFold</code> no sklearn, complemento) ou hold-out repetido estratificado, e reportar <b>média ± desvio</b>. Slide 28: “classificação, dados desbalanceados → hold-out ou K-Fold estratificado”.</p> },
        ],
        answer: <span>Não. A estratificação só garante a proporção de 5% em cada lado; o resultado ainda depende de quais clientes caíram no teste, e com só 10 “Sim” no teste cada um vale 10 pontos de recall. Para confiar, use K-Fold estratificado (ou hold-out repetido estratificado) e reporte média e desvio padrão.</span>,
      },
    ],
  },
  // ---------------------------------------------------------------- Q18
  {
    num: 18, title: "K-Fold com uma árvore max_depth = 4",
    statement: <span>Você quer validar uma <code>DecisionTreeClassifier(max_depth=4)</code> usando K-Fold. <b>a)</b> Explique, em suas palavras, o que acontece em cada uma das k iterações (qual parte dos dados é treino e qual é validação). <b>b)</b> k pequeno gera mais viés e k grande gera mais custo. Escolhendo k=5 para um dataset de 200 exemplos, quantos exemplos aproximadamente vão para validação em cada fold?</span>,
    parts: [
      {
        label: "a", prompt: "O que acontece em cada uma das k iterações?",
        steps: [
          { title: "O que o item pede", body: <p>Descrever o laço do K-Fold: como os dados são divididos e o que se faz em cada volta.</p> },
          { title: "Divide uma vez, roda k vezes", body: <div>
            <p>Os dados são divididos <b>uma vez</b> em k grupos (folds) de tamanho parecido (slide 11). Depois, k iterações (slide 12):</p>
            <ol className="list-decimal ml-5 space-y-1"><li>um fold é a <b>validação</b> e os outros k − 1 são o <b>treino</b>;</li><li>treina-se uma árvore <b>nova</b>, do zero, com <code>max_depth=4</code>, só no treino;</li><li>mede-se a acurácia no fold de validação (slide 13);</li><li>na volta seguinte, o fold de validação é outro.</li></ol>
            <FoldDiagram N={200} k={5} />
          </div> },
          { title: "O resultado final", body: <p>Ao fim, há k acurácias, uma por fold. Reporta-se a <b>média</b> e o <b>desvio padrão</b> (código do slide 15). Cada exemplo foi validação <b>exatamente uma vez</b> e treino k − 1 vezes; as k árvores treinadas servem só para medir, não para escolher uma delas.</p> },
        ],
        answer: <span>O dataset é dividido em k folds. Em cada iteração, um fold diferente vira a validação e os k − 1 restantes são o treino: treina-se uma árvore nova com max_depth=4 no treino e mede-se a acurácia na validação. Depois de k iterações, cada exemplo foi validado uma vez; o desempenho é a média das k acurácias, com o desvio padrão.</span>,
      },
      {
        label: "b", prompt: "k = 5 e 200 exemplos: quantos vão para validação em cada fold?",
        steps: [
          { title: "A conta", body: <Fonte formulas={["validação por fold = N / k = 200 / 5 = 40;   treino = 200 − 40 = 160"]} rows={[
            ["N", 200, "enun", "dataset de 200 exemplos"], ["k", 5, "enun", "k = 5"], ["validação por fold", K.q18.val, "agora", "200 / 5"], ["treino por fold", K.q18.train, "agora", "200 − 40 (80% dos dados)"]]} /> },
          { title: "E o trade-off da frase", body: <div>
            <p>Com k = 10, seriam {K.q18.val10} na validação e 180 no treino: treino maior (menos viés) e 10 árvores em vez de 5 (mais custo), como diz o slide 14.</p>
            <FoldCalc />
          </div> },
        ],
        answer: <span>Cerca de 40 exemplos por fold (200 / 5); cada árvore treina com os outros 160.</span>,
      },
    ],
  },
  // ---------------------------------------------------------------- Q19
  {
    num: 19, title: "Escolher max_depth com K-Fold",
    statement: <span>Lembrando a Questão 4 (modelos A, B e C com <code>max_depth</code> = 2, 5 e 15), agora você vai escolher a profundidade usando K-Fold em vez de um único hold-out. <b>a)</b> Por que usar K-Fold para comparar os três valores de <code>max_depth</code> é mais confiável do que usar um único hold-out, como fizemos antes? <b>b)</b> Suponha que a acurácia média (desvio padrão) de cada modelo no K-Fold (k=5) tenha sido: A = 70% (±1%), B = 84% (±3%), C = 68% (±9%). Qual modelo você escolheria e por quê? (Use a pergunta do slide 33: "é melhor um modelo com 90%±10% ou 85%±2%?" como referência.) <b>c)</b> O desvio padrão alto do modelo C confirma o comportamento de overfitting discutido na lista anterior? Explique a relação.</span>,
    data: q4Table,
    parts: [
      {
        label: "a", prompt: "Por que K-Fold é mais confiável que um único hold-out para comparar os max_depth?",
        steps: [
          { title: "Como ler esta tabela (Questão 4)", body: <ReadTable table={q4Table}
            linha={<span>cada linha é <b>uma árvore</b> (um modelo), treinada com uma profundidade máxima diferente. Não é um exemplo de dados.</span>}
            cols={[["Modelo", "o nome da árvore (A, B, C)."], ["max_depth", "o hiperparâmetro: quantas perguntas em sequência a árvore pode fazer."], ["Acurácia Treino", <span>quanto a árvore acerta nos dados que <b>viu</b> ao ser treinada.</span>], ["Acurácia Teste", <span>quanto acerta num conjunto separado (dados novos) de <b>um único hold-out</b>.</span>]]}
            erradas={[
              <span>escolher pela coluna de treino. O C tem 100% no treino e é o <b>pior</b> no teste (68%).</span>,
              <span>olhar as colunas separadas. O que mostra overfitting é a <b>diferença</b> entre elas, linha a linha: A {K.gaps[0]}, B {K.gaps[1]}, C {K.gaps[2]} pontos.</span>,
              <span>esquecer que a coluna de teste vem de <b>uma divisão só</b>. Com outra semente, esses números mudariam.</span>,
            ]} /> },
          { title: "O que o item pede", body: <p>Explicar por que trocar o único hold-out da Questão 4 por K-Fold dá uma comparação mais segura entre as três profundidades.</p> },
          { title: "Um número por modelo contra k números por modelo", body: <div>
            <p>No hold-out, cada modelo tem <b>uma</b> acurácia de teste, de <b>uma</b> divisão. A diferença entre B (84%) e C (68%) poderia encolher ou crescer com outra semente: o hold-out tem alta variabilidade (slide 9).</p>
            <p>No K-Fold, cada profundidade é avaliada em k folds, todos os exemplos são testados uma vez, e o resultado é média ± desvio (slides 13 e 14). Comparar médias de 5 folds é menos sujeito à sorte de uma divisão; e o desvio mostra quão estável cada modelo é.</p>
            <Box kind="extra">para a comparação ser justa, os três modelos devem usar os <b>mesmos</b> folds (mesma semente no <code>KFold</code>).</Box>
          </div> },
        ],
        answer: <span>Porque o hold-out dá um único número de teste por modelo, vindo de uma única divisão; a diferença entre os modelos pode ser só sorte dessa divisão. O K-Fold avalia cada max_depth em k folds (todos os exemplos são testados uma vez) e dá média e desvio padrão, então a comparação depende muito menos de como os dados foram separados e ainda mostra a estabilidade de cada modelo.</span>,
      },
      {
        label: "b", prompt: "A = 70% (±1%), B = 84% (±3%), C = 68% (±9%). Qual escolher?",
        steps: [
          { title: "Como ler “70% (±1%)”", body: <div>
            <p>É <b>média ± desvio padrão</b> das 5 acurácias, uma por fold. O ± diz o quanto o resultado <b>variou de fold para fold</b>.</p>
            <Box kind="warn" label="Leitura errada comum 1">achar que ±1% é “o erro do modelo”. O erro do A é 30% (100 − 70); o ±1% é a <b>oscilação</b> desse resultado.</Box>
            <Box kind="warn" label="Leitura errada comum 2">pensar “o C pode chegar a 77%, então pode ser o melhor”. Pelo mesmo raciocínio ele pode cair a 59%. O ± não é uma promessa de valor alto.</Box>
            <Box kind="extra">a lista não diz se é o desvio amostral ou o populacional (o <code>np.std</code> do slide 15 é populacional); para comparar modelos, tanto faz.</Box>
          </div> },
          { title: "Faixas média ± 1 desvio", body: <div>
            <IntervalChart items={[{ name: "A", m: 70, s: 1, color: "#737373" }, { name: "B", m: 84, s: 3, color: "#059669" }, { name: "C", m: 68, s: 9, color: "#dc2626" }]} />
            <SimpleTable small columns={[{ key: "m", label: "Modelo" }, { key: "d", label: "max_depth" }, { key: "f", label: "média ± desvio" }, { key: "r", label: "faixa típica" }]} rows={["A", "B", "C"].map((m, i) => ({ m, d: Q4[i][1], f: KF19[m][0] + "% ± " + KF19[m][1] + "%", r: "de " + K.q19[m].lo + "% a " + K.q19[m].hi + "%" }))} />
          </div> },
          { title: "A referência do slide (90%±10% ou 85%±2%)", body: <div>
            <p>90% ± 10% vai de {90 - 10}% a {90 + 10}%; 85% ± 2% vai de {85 - 2}% a {85 + 2}%. A média maior vem com uma oscilação tão grande que o “pior caso típico” (80%) fica abaixo do pior caso do outro (83%). Prefere-se o mais <b>estável</b> quando a diferença de média é pequena diante da dispersão.</p>
            <Box kind="extra">o slide só faz a pergunta (é o slide 29 no deck recebido; a lista diz slide 33). A resposta “prefira o estável” é a leitura usual, não um texto do slide.</Box>
          </div> },
          { title: "Aplicando aos três", body: <div>
            <p><b>B</b> tem a maior média (84%) e, mesmo no pior caso típico ({K.q19.B.lo}%), fica acima do melhor caso típico de A ({K.q19.A.hi}%) e bem acima da média de C. Aqui não há o dilema do slide: B é melhor <b>e</b> razoavelmente estável.</p>
            <p>A é o mais estável (±1%), mas acerta pouco (árvore rasa, viés alto). C oscila muito (±9%) e ainda tem a menor média.</p>
          </div> },
        ],
        answer: <span>O modelo B (max_depth = 5): tem a maior média (84%) e desvio pequeno (±3%), então mesmo no pior caso típico (81%) supera o melhor caso típico de A (71%) e a média de C (68%). Seguindo o slide, entre média alta com muita oscilação e média um pouco menor estável, prefere-se o estável; aqui o B é ao mesmo tempo o melhor e estável. A é estável mas fraco; C é instável e fraco.</span>,
      },
      {
        label: "c", prompt: "O desvio alto de C confirma o overfitting?",
        steps: [
          { title: "O que o item pede", body: <p>Ligar o ±9% do C (K-Fold) com o que a Questão 4 mostrou (hold-out).</p> },
          { title: "As duas evidências", body: <div>
            <SimpleTable small columns={[{ key: "e", label: "Evidência" }, { key: "v", label: "Modelo C" }, { key: "s", label: "O que indica" }]} rows={[
              { e: "Questão 4: treino × teste", v: "100% × 68% (diferença de " + K.gaps[2] + " pontos)", s: "decorou o treino: overfitting" },
              { e: "Questão 19: K-Fold", v: "68% ± 9%", s: "o desempenho muda muito conforme os dados de treino: alta variância" }]} />
            <p>Uma árvore de profundidade 15 se ajusta aos detalhes (e ao ruído) do treino de cada fold. Treino diferente → árvore diferente → acerto diferente em cada fold. Por isso o desvio alto é <b>coerente</b> com o overfitting.</p>
          </div> },
          { title: "Cuidado com a palavra “confirma”", body: <Box kind="warn">desvio alto sozinho não prova overfitting (pode vir de folds pequenos ou de dados muito heterogêneos). Quem prova o overfitting é a diferença treino × teste; o desvio alto é o <b>sintoma de alta variância</b> que acompanha esse overfitting.</Box> },
        ],
        answer: <span>Sim, é coerente. Na Questão 4, o C tinha 100% no treino e 68% no teste (32 pontos de diferença: overfitting). O ±9% no K-Fold mostra que o resultado dele muda muito de um fold para outro: a árvore profunda se ajusta ao treino de cada fold, o que é a alta variância típica do overfitting. O desvio sozinho não prova overfitting; junto com a diferença treino × teste, reforça o diagnóstico.</span>,
      },
    ],
  },
  // ---------------------------------------------------------------- Q20
  {
    num: 20, title: "Leave-one-out no dataset de 8 e-mails",
    statement: <span>Retome o dataset de 8 exemplos de Spam (Questão 1). <b>a)</b> Esse dataset é um bom candidato para Leave-One-Out? Justifique. <b>b)</b> Quantas iterações de treino a Árvore de Decisão precisaria rodar nesse caso? Em cada iteração, quantos exemplos são usados para treino e quantos para teste? <b>c)</b> Cite uma desvantagem de usar LOO se esse dataset tivesse 100.000 exemplos em vez de 8.</span>,
    data: spamTable(),
    parts: [
      {
        label: "a", prompt: "É um bom candidato para LOO?",
        steps: [
          { title: "Como ler esta tabela", body: <p>É a mesma tabela da Questão 16: <b>cada linha é um e-mail</b>, as três primeiras colunas são atributos e “Spam” é o rótulo. Para o LOO, importa contar as linhas: N = {K.N}.</p> },
          { title: "O que o slide diz", body: <p>Slide 17: o LOO “usa quase todos os dados para treino”, tem “alto custo computacional e alta variância” e a “ótima aplicação” é em <b>datasets muito pequenos</b>. Com 8 exemplos, o custo é desprezível (8 árvores) e cada árvore treina com 7 dos 8 e-mails.</p> },
          { title: "As ressalvas (o que a conta mostra)", body: <div>
            <p>Cada teste tem 1 e-mail: cada iteração dá 0% ou 100%. A acurácia final é acertos ÷ 8, então só anda de <b>{fmt(K.q20.passo)} em {fmt(K.q20.passo)} pontos</b>.</p>
            <p>O par em conflito (e-mails {K.conflitos[0][1].map((x) => x[0]).join(" e ")}) tem os mesmos atributos e rótulos diferentes: quando um deles é o teste, o outro está no treino e a árvore responde o rótulo do outro. Os dois erram sempre, então a acurácia do LOO aqui <b>nunca passa de {fmt(K.q20.maxLOO)}%</b> (complemento).</p>
          </div> },
        ],
        answer: <span>Sim. O slide 17 indica o LOO justamente para datasets muito pequenos: com 8 e-mails o custo é desprezível (8 treinos) e cada árvore treina com 7 dos 8. A ressalva é a alta variância: cada teste tem 1 exemplo (0% ou 100%) e a acurácia final só varia de 12,5 em 12,5 pontos.</span>,
      },
      {
        label: "b", prompt: "Quantas iterações? Quantos exemplos de treino e de teste em cada uma?",
        steps: [
          { title: "A conta", body: <Fonte formulas={["iterações = N = 8;   em cada uma: treino = N − 1 = 7, teste = 1"]} rows={[
            ["N", K.N, "ant", "Questão 1: 8 e-mails"], ["k", "N = 8", "slide", "slide 16: no LOO, k é igual ao número total de dados"], ["iterações", K.q20.iter, "agora", "uma por e-mail deixado de fora"], ["treino / teste", K.q20.train + " / " + K.q20.test, "agora", "8 − 1 e 1"]]} /> },
        ],
        answer: <span>8 iterações (k = N = 8). Em cada uma, a árvore treina com 7 e-mails e é testada no 1 que ficou de fora; cada e-mail é o teste exatamente uma vez.</span>,
      },
      {
        label: "c", prompt: "Uma desvantagem com 100.000 exemplos.",
        steps: [
          { title: "A conta do custo", body: <Fonte formulas={["LOO: 100.000 treinos;   K-Fold com k = 5: 5 treinos;   100.000 / 5 = 20.000 vezes mais"]} rows={[
            ["N", "100.000", "enun", "“100.000 exemplos”"], ["treinos no LOO", "100.000", "slide", "k = N"], ["treinos no K-Fold (k = 5)", 5, "slide", "slide 14: k = 5 ou 10"], ["razão", fmt(K.q20.vsK5), "agora", "100.000 / 5"]]} /> },
          { title: "E o ganho é quase nenhum", body: <p>Com tanto dado, o K-Fold já treina com 80% de 100.000; o LOO só acrescentaria um pouco de treino em cada iteração, ao preço de 100.000 árvores. Além disso, cada teste segue com 1 exemplo (alta variância, slide 17).</p> },
        ],
        answer: <span>O custo computacional: seriam 100.000 árvores treinadas (uma por exemplo), contra 5 num K-Fold com k = 5, cerca de 20.000 vezes mais trabalho, sem ganho real de qualidade da estimativa.</span>,
      },
    ],
  },
  // ---------------------------------------------------------------- Q21
  {
    num: 21, title: "Tabela viés, variância e custo",
    statement: <span>Questão 21 — Tabela de comparação: viés, variância e custo (slide 20). <b>a)</b> Uma árvore de decisão bem profunda (<code>max_depth</code> alto) já tem naturalmente alta variância (Questão 13). Se você validar esse modelo com Hold-out, o que acontece com a variância total da sua estimativa de desempenho? E se validar com K-Fold? <b>b)</b> Por que o LOO tem alta variância mesmo tendo baixo viés? (Dica: pense em quão parecidos são os conjuntos de treino entre as iterações.) <b>c)</b> Para uma árvore rasa (<code>max_depth=2</code>, alto viés), qual dessas três estratégias de validação você recomendaria e por quê?</span>,
    data: v21Table,
    overview: <Box kind="warn" label="Antes de tudo">esta questão usa “variância” em <b>dois sentidos</b>: a variância do <b>modelo</b> (a árvore profunda) e a variância da <b>estimativa</b> (a tabela). Separar os dois é metade da resposta.</Box>,
    parts: [
      {
        label: "a", prompt: "Árvore profunda validada com Hold-out: o que acontece com a variância da estimativa? E com K-Fold?",
        steps: [
          { title: "Como ler esta tabela", body: <ReadTable table={v21Table}
            linha={<span>cada linha é <b>um método de validação</b> (um jeito de medir o desempenho), não um modelo. A tabela diz como é o <b>número</b> que cada método entrega.</span>}
            cols={[["Viés", "o quanto a estimativa tende a errar sempre para o mesmo lado. Treinar com menos dados deixa a estimativa pessimista (o hold-out treina com 70%; o K-Fold com 80% se k = 5; o LOO com quase tudo) (intuição: complemento da nota 04)."],
              ["Variância", "o quanto o número reportado muda se você refizer a divisão com outra semente."], ["Custo", "quantos modelos é preciso treinar: 1 no hold-out, k no K-Fold, N no LOO."]]}
            erradas={[
              <span>ler “Variância: Alto” do hold-out como “o modelo tem alta variância”. É a <b>medição</b> que oscila, não a árvore. A árvore profunda ter alta variância é outra coisa (Aula 07, Questão 13).</span>,
              <span>ler “Alto” como bom. Nas três colunas, <b>baixo é melhor</b>.</span>,
              <span>concluir que o LOO é o melhor porque tem viés baixo. Ele perde em variância e em custo: a tabela é um trade-off, não um ranking.</span>,
            ]} /> },
          { title: "O que o item pede", body: <p>Juntar as duas variâncias: a árvore profunda já é instável; o que cada método de validação faz com essa instabilidade na hora de medir?</p> },
          { title: "Hold-out: as duas oscilações se somam", body: <p>A árvore profunda muda muito com os dados de treino; o hold-out mede com <b>uma divisão só</b>, que já oscila por si (variância alta na tabela). A estimativa fica muito instável: outra semente dá outra árvore <b>e</b> outro teste. É o que a Questão 16 mostrou.</p> },
          { title: "K-Fold: a média amortece a medição", body: <div>
            <p>O K-Fold tira a média de k estimativas, então o <b>número reportado</b> oscila menos (variância média na tabela). Ele não deixa a árvore menos instável: essa instabilidade aparece no <b>desvio entre folds</b> (o ±9% do modelo C da Questão 19), que agora fica visível em vez de escondida.</p>
          </div> },
        ],
        answer: <span>Com hold-out, a variância da estimativa fica muito alta: a instabilidade do modelo (árvore profunda) soma-se à de medir com uma única divisão, e o resultado muda muito de semente para semente. Com K-Fold, a média dos k folds reduz a variância da estimativa; a instabilidade do modelo continua, mas aparece no desvio padrão entre folds em vez de distorcer um único número.</span>,
      },
      {
        label: "b", prompt: "Por que o LOO tem alta variância mesmo com baixo viés?",
        steps: [
          { title: "Viés baixo: treina com quase tudo", body: <p>Cada árvore do LOO treina com N − 1 exemplos, quase o dataset inteiro: a estimativa quase não é pessimista (viés baixo, slide 17).</p> },
          { title: "A dica: os treinos são quase iguais", body: <div>
            <p>Entre duas iterações, os conjuntos de treino diferem em só 2 exemplos: compartilham N − 2 dos N − 1. Com os 8 e-mails, {K.N - 2} de {K.N - 1} ({pc(K.q20.comum)}); com 1.000 exemplos, 998 de 999.</p>
            <p>Os N modelos são quase o mesmo modelo, e erram de forma muito parecida. Tirar a média de N números muito parecidos (correlacionados) reduz pouco a oscilação: a média herda a instabilidade daquele modelo (complemento).</p>
            <p>E cada teste tem 1 exemplo só: cada iteração dá 0% ou 100%.</p>
          </div> },
        ],
        answer: <span>Porque, embora cada árvore treine com quase todos os dados (viés baixo), os N conjuntos de treino são praticamente idênticos (dois deles diferem em só 2 exemplos). Os N modelos ficam quase iguais e com erros correlacionados, então a média não “cancela” a oscilação; além disso, cada teste tem um único exemplo (acerta ou erra). Por isso o slide classifica o LOO com variância alta.</span>,
      },
      {
        label: "c", prompt: "Árvore rasa (max_depth = 2, alto viés): qual estratégia recomendar?",
        steps: [
          { title: "Pensar no modelo antes da tabela", body: <p>A árvore rasa é <b>estável</b> (baixa variância do modelo): trocar alguns exemplos quase não muda as 2 perguntas dela. O que se quer é medir bem o desempenho com custo razoável.</p> },
          { title: "Passando pela tabela", body: <SimpleTable small columns={[{ key: "m", label: "Método" }, { key: "o", label: "Para a árvore rasa" }]} rows={[
            { m: "Hold-out", o: "barato, mas a estimativa de uma divisão só ainda oscila (variância alta)." },
            { m: "K-Fold", o: "viés baixo, variância média, custo médio (k = 5 árvores pequenas e rápidas): o melhor equilíbrio." },
            { m: "LOO", o: "N árvores para quase nenhum ganho, já que o modelo é estável e o K-Fold já treina com 80%." }]} /> },
        ],
        answer: <span>K-Fold (k = 5 ou 10). A árvore rasa é estável e barata de treinar, então o K-Fold entrega uma estimativa com viés baixo e variância média por um custo pequeno. O LOO custaria N treinos sem ganho real, e o hold-out único ainda depende de uma só divisão.</span>,
      },
    ],
  },
  // ---------------------------------------------------------------- Q22
  {
    num: 22, title: "Estratificar uma regressão (salário × experiência)",
    statement: <span>Retome o dataset de salário x experiência da Questão 5 e responda. <b>a)</b> Por que <code>stratify=y</code> não funcionaria diretamente para validar essa árvore de regressão? <b>b)</b> Se os valores de salário fossem muito assimétricos (poucos salários muito altos), como você adaptaria a estratificação? <b>c)</b> Qual métrica de avaliação você usaria no lugar de acurácia para essa árvore de regressão?</span>,
    data: salTable,
    parts: [
      {
        label: "a", prompt: "Por que stratify=y não funciona direto?",
        steps: [
          { title: "Como ler esta tabela (Questão 5)", body: <ReadTable table={salTable}
            linha={<span>cada linha é <b>uma pessoa</b>.</span>}
            cols={[["Experiência", "o atributo (anos de experiência)."], ["Salário", "o alvo y, em mil reais. É um número contínuo, não uma classe."]]}
            erradas={[<span>tratar cada salário como uma “classe”. 30, 35, 40… são valores numa escala contínua; não há categorias.</span>, <span>ler “30” como 30 reais. A Questão 5 diz que o salário está em <b>mil reais</b>.</span>]} /> },
          { title: "O que o stratify precisa", body: <div>
            <p>Estratificar = manter a mesma proporção de cada <b>classe</b> no treino e no teste (slide 8). Para isso, cada classe precisa ter vários exemplos para repartir.</p>
            <p>Aqui os 6 salários são todos diferentes: seriam 6 “classes” de <b>1 exemplo cada</b>, impossíveis de repartir. Slide 21: “y é um valor contínuo, não uma classe; não existe a classe 3.7”.</p>
            <Box kind="extra">na prática, o sklearn recusa: dá erro avisando que a classe menos populosa tem só 1 membro.</Box>
          </div> },
        ],
        answer: <span>Porque stratify=y supõe que y é uma classe com vários exemplos por categoria. O salário é contínuo: cada valor aparece uma vez (6 “classes” de 1 exemplo), então não há proporção de classes para preservar (slide 21: “não existe a classe 3.7”).</span>,
      },
      {
        label: "b", prompt: "Salários muito assimétricos: como adaptar a estratificação?",
        steps: [
          { title: "A técnica do slide 22: faixas (bins)", body: <div>
            <p>Agrupa-se y em faixas com <code>pd.cut</code> e estratifica-se pelas faixas (slide 22):</p>
            <Code>{"y_bins = pd.cut(y, bins=5, labels=False)\ntrain_test_split(X, y, test_size=0.2, stratify=y_bins, random_state=42)"}</Code>
          </div> },
          { title: "Fazendo com os 6 salários (atenção ao número de faixas)", body: <div>
            <p><code>pd.cut</code> divide a amplitude (30 a 80, ou seja, 50) em faixas de mesma largura (a borda esquerda é afastada em 0,1% da amplitude, comportamento do pandas, complemento):</p>
            <SimpleTable small columns={[{ key: "b", label: "bins" }, { key: "e", label: "bordas" }, { key: "c", label: "pessoas por faixa" }]} rows={[
              { b: 5, e: K.q22.b5.edges.map((x) => fmt(x, 2)).join(" | "), c: K.q22.b5.cont.join(", ") + " (faixas vazias e uma com 1 pessoa: o stratify volta a falhar)" },
              { b: 2, e: K.q22.b2.edges.map((x) => fmt(x, 2)).join(" | "), c: K.q22.b2.cont.join(", ") + " (salários 30, 35, 40 e 70, 75, 80: funciona)" }]} />
            <p>Com pouquíssimos dados, use <b>poucas faixas</b>. Com salários assimétricos (muitos baixos, poucos altos), faixas de mesma largura deixam as faixas de cima quase vazias; uma alternativa é cortar por <b>quantis</b> (<code>pd.qcut</code>, faixas com o mesmo número de pessoas, complemento), garantindo que os salários altos apareçam no treino e no teste.</p>
          </div> },
        ],
        answer: <span>Discretizando o salário em faixas (bins) com pd.cut e usando as faixas como stratify (slide 22), para que os poucos salários altos fiquem representados no treino e no teste. É preciso escolher poucas faixas para que cada uma tenha pelo menos 2 exemplos (com 6 pessoas, 2 faixas funcionam; 5 deixam faixas vazias); com assimetria forte, faixas por quantis (pd.qcut) equilibram melhor.</span>,
      },
      {
        label: "c", prompt: "Que métrica usar no lugar da acurácia?",
        steps: [
          { title: "O que o slide diz", body: <p>Slide 21: em regressão, “em vez de acurácia, usamos <b>RMSE, MAE ou R²</b>”. Acurácia não faz sentido: prever 39 para um salário de 40 é quase certo, mas contaria como “erro”.</p> },
          { title: "Como fica a conta (exemplo com a divisão da Questão 5)", body: <div>
            <p>A divisão Experiência ≤ 3 prevê a média de cada grupo: {fmt(K.q22.m1)} e {fmt(K.q22.m2)}. Erros: {K.q22.err.map((e) => fmt(e)).join(", ")}.</p>
            <Fonte formulas={["MAE = média de |erro| = 20/6 ≈ " + fmt(K.q22.mae, 2) + " mil;   RMSE = √(Σ erro² / 6) = √(" + fmt(K.q22.sse) + "/6) ≈ " + fmt(K.q22.rmse, 2) + " mil"]} rows={[
              ["médias das folhas", fmt(K.q22.m1) + " e " + fmt(K.q22.m2), "ant", "Questão 5(a)"], ["Σ erro²", fmt(K.q22.sse), "ant", "Questão 5(b)"], ["MAE", fmt(K.q22.mae, 2) + " mil", "agora", "(5 + 0 + 5 + 5 + 0 + 5)/6"], ["RMSE", fmt(K.q22.rmse, 2) + " mil", "agora", "√(100/6)"]]} />
            <Box kind="warn">esses valores são sobre os próprios dados de treino. Na validação, a mesma conta é feita com os exemplos de teste (ou de cada fold), que a árvore não viu.</Box>
          </div> },
        ],
        answer: <span>Uma métrica de regressão: RMSE ou MAE (ou R²), como no slide 21. Elas medem o tamanho do erro na mesma unidade do salário (mil reais), por exemplo MAE ≈ 3,33 mil e RMSE ≈ 4,08 mil para a divisão da Questão 5 nos dados de treino.</span>,
      },
    ],
  },
  // ---------------------------------------------------------------- Q23
  {
    num: 23, title: "Prever chuva com 3 anos de dados diários",
    statement: <span>Uma empresa quer usar uma árvore de decisão para prever se vai chover amanhã (Sim/Não), com dados diários dos últimos 3 anos. <b>a)</b> Por que embaralhar os dados antes de um K-Fold tradicional seria um erro grave nesse cenário? Qual o nome desse problema? <b>b)</b> Explique a diferença entre Hold-out temporal e TimeSeriesSplit para validar essa árvore. <b>c)</b> No TimeSeriesSplit, o conjunto de treino cresce a cada fold. Isso muda o comportamento da árvore treinada de um fold para o outro (ex.: profundidade necessária, overfitting)? Comente.</span>,
    overview: <Box kind="conn" label="Visão geral">3 anos de dias = {K.q23.D} dias (sem contar ano bissexto, complemento). Os números abaixo usam esse total.</Box>,
    parts: [
      {
        label: "a", prompt: "Por que embaralhar antes do K-Fold é um erro grave? Nome do problema?",
        steps: [
          { title: "O que acontece ao embaralhar", body: <div>
            <p>O K-Fold tradicional embaralha e sorteia os folds (slide 24). Dias de <b>depois</b> vão para o treino e dias de <b>antes</b> para o teste: a árvore aprende com o futuro para “prever” o passado.</p>
            <p>Além disso, dias vizinhos são parecidos (chuva costuma vir em sequência). Se ontem e amanhã estão no treino, prever hoje fica fácil demais: o resultado sai otimista e não vale para prever amanhã de verdade.</p>
          </div> },
          { title: "O nome", body: <p><b>Vazamento temporal (look-ahead bias)</b>, slide 24. Regra de ouro: <b>treino no passado, teste no futuro</b>.</p> },
        ],
        answer: <span>Porque embaralhar mistura o tempo: dias futuros entram no treino e dias passados no teste, e dias vizinhos (muito parecidos) ficam dos dois lados. A árvore “aprende com o futuro” e a avaliação fica otimista. O problema é o vazamento temporal (look-ahead bias); a regra é treinar no passado e testar no futuro.</span>,
      },
      {
        label: "b", prompt: "Diferença entre Hold-out temporal e TimeSeriesSplit.",
        steps: [
          { title: "Hold-out temporal (slide 25)", body: <div>
            <p>Um único corte no tempo: o começo é treino, o final é teste, sem embaralhar. Com 80/20 (complemento): os primeiros <b>{K.q23.hoTrain}</b> dias treinam e os últimos <b>{K.q23.hoTest}</b> testam.</p>
            <p>Problema do slide: é uma divisão só, então pode enganar (o último período pode ter sido atípico).</p>
          </div> },
          { title: "TimeSeriesSplit (slides 26 e 27)", body: <div>
            <p>Vários cortes: cada fold treina com <b>tudo até um ponto</b> e testa no <b>bloco seguinte</b>; o treino cresce (walk-forward). Com <code>n_splits=5</code> e {K.q23.D} dias, o sklearn faz blocos de teste de {K.q23.tss[0].test} dias (regra: {K.q23.D} ÷ 6, arredondado para baixo, complemento):</p>
            <TSSDiagram N={K.q23.D} s={5} />
            <SimpleTable small columns={[{ key: "f", label: "fold" }, { key: "t", label: "treino (dias)" }, { key: "e", label: "teste (dias)" }]} rows={K.q23.tss.map((f, i) => ({ f: i + 1, t: "1 a " + f.train + " (" + f.train + ")", e: (f.train + 1) + " a " + (f.train + f.test) + " (" + f.test + ")" }))} />
          </div> },
        ],
        answer: <span>O hold-out temporal faz um único corte: treina com o período mais antigo e testa no mais recente (uma estimativa só, que pode enganar). O TimeSeriesSplit repete isso em vários folds: cada um treina com tudo até um ponto e testa no bloco seguinte, com o treino crescendo (walk-forward). Em ambos o teste é sempre posterior ao treino; o TimeSeriesSplit dá várias medidas (média e desvio) em vez de uma.</span>,
      },
      {
        label: "c", prompt: "O treino crescer muda o comportamento da árvore de um fold para outro?",
        steps: [
          { title: "O primeiro fold é curto", body: <p>No fold 1 a árvore treina com {K.q23.tss[0].train} dias, cerca de <b>{fmt(K.q23.meses1, 1)} meses</b>: talvez só uma estação do ano. Ela pode nunca ter visto um período chuvoso e errar muito no bloco seguinte. No fold 5, com {K.q23.tss[4].train} dias (2,5 anos), já viu várias estações.</p> },
          { title: "Profundidade e overfitting mudam junto", body: <p>Com poucos dados, a mesma <code>max_depth</code> tem mais chance de decorar o treino (overfitting); com mais dados, a árvore pode ser mais profunda sem decorar, porque cada folha tem mais exemplos. Então a profundidade ideal tende a crescer com o treino, e as árvores dos folds iniciais e finais podem ser bem diferentes.</p> },
          { title: "Consequência para a leitura dos resultados", body: <p>Os folds não são “iguais”: é comum o erro cair nos últimos folds (mais dados), ou subir se o clima mudar. Vale olhar o resultado fold a fold, e não só a média.</p> },
        ],
        answer: <span>Sim. Nos primeiros folds a árvore treina com pouco histórico (cerca de 6 meses no fold 1), pode não ter visto todas as estações e tende a errar mais ou a sofrer overfitting com a mesma profundidade. Conforme o treino cresce, ela vê mais padrões, pode usar mais profundidade sem decorar e costuma ficar mais estável. Por isso os resultados variam de fold para fold e devem ser lidos um a um, não só pela média.</span>,
      },
    ],
  },
  // ---------------------------------------------------------------- Q24
  {
    num: 24, title: "Qual estratégia de validação em cada cenário",
    statement: <span>Para cada cenário abaixo, indique qual estratégia de validação (dentre Hold-out, Hold-out estratificado, K-Fold, LOO, Hold-out temporal/TimeSeriesSplit) você usaria para validar uma Árvore de Decisão, e justifique em uma frase: <b>a)</b> Classificar e-mails como spam/não-spam, com apenas 8 exemplos rotulados manualmente (como o dataset da Questão 1). <b>b)</b> Prever aprovação de crédito (Questão 3 da lista anterior), com 50.000 clientes e apenas 2% de inadimplentes. <b>c)</b> Prever se uma pessoa vai ao parque (Questão 10), com 10.000 exemplos coletados dia após dia ao longo de um ano. <b>d)</b> Prever a classe de uma flor no dataset Iris, com 150 exemplos balanceados entre as 3 classes.</span>,
    data: q28Table,
    overview: <Box kind="conn" label="Como resolver">para cada cenário, faça três perguntas na ordem: (1) os dados têm <b>ordem no tempo</b>? (2) as classes são <b>desbalanceadas</b>? (3) o dataset é <b>muito pequeno</b> ou muito grande? A primeira que der “sim” decide. É a tabela do slide 28.</Box>,
    parts: [
      {
        label: "a", prompt: "8 e-mails rotulados à mão.",
        steps: [
          { title: "Como ler esta tabela (slide 28)", body: <ReadTable table={q28Table}
            linha={<span>cada linha é <b>um tipo de situação</b>; a coluna da direita diz qual estratégia o professor recomenda para ela.</span>}
            cols={[["Cenário", "a característica dos dados que manda na escolha."], ["Estratégia recomendada", "o método de validação para aquele cenário."]]}
            erradas={[<span>achar que cada caso cai em uma linha só. Um problema pode ser pequeno <b>e</b> desbalanceado <b>e</b> temporal; a ordem no tempo, quando existe, manda (embaralhar vaza o futuro).</span>, <span>ler “Hold-out ou K-Fold” como “tanto faz”. Com poucos dados prefira K-Fold; com muitos, o hold-out já é estável e mais barato.</span>]} /> },
          { title: "Decisão", body: <p>Sem ordem temporal; 8 exemplos = <b>dataset muito pequeno</b> → LOO: {K.N} treinos de 7 e-mails cada, custo desprezível (Questão 20).</p> },
        ],
        answer: <span>LOO: com só 8 exemplos, cada árvore treina com 7 e o custo de 8 treinos é desprezível (slide 28: dataset muito pequeno).</span>,
      },
      {
        label: "b", prompt: "Crédito: 50.000 clientes, 2% inadimplentes.",
        steps: [
          { title: "Decisão", body: <div>
            <p>Classe rara (2%) → precisa <b>estratificar</b>. Dataset grande: 2% de 50.000 = {fmt(K.q24.bPos)} inadimplentes; num teste de 20% ficam {fmt(K.q24.bTestPos)} deles, o bastante para uma estimativa estável com uma divisão só.</p>
            <p>Hold-out estratificado é suficiente e barato. Se houver tempo de computação, K-Fold estratificado (≈ {fmt(K.q24.bPosFold)} inadimplentes por fold com k = 5) dá também o desvio.</p>
          </div> },
        ],
        answer: <span>Hold-out estratificado: com 2% de inadimplentes é preciso manter essa proporção no treino e no teste, e com 50.000 clientes uma divisão estratificada já deixa cerca de 200 inadimplentes no teste (K-Fold estratificado também serve, a um custo maior).</span>,
      },
      {
        label: "c", prompt: "Parque: 10.000 exemplos coletados dia após dia.",
        steps: [
          { title: "Decisão", body: <p>“Dia após dia ao longo de um ano” = <b>ordem temporal</b> (clima e estações mudam). Embaralhar seria vazamento temporal (Questão 23) → hold-out temporal ou TimeSeriesSplit, sem embaralhar; com 10.000 exemplos, o TimeSeriesSplit dá várias medidas a um custo aceitável.</p> },
        ],
        answer: <span>Hold-out temporal ou TimeSeriesSplit, sem embaralhar: os dados seguem a ordem dos dias, então é preciso treinar no passado e testar no futuro para não vazar informação temporal.</span>,
      },
      {
        label: "d", prompt: "Iris: 150 exemplos balanceados, 3 classes.",
        steps: [
          { title: "Decisão", body: <p>Sem tempo, classes balanceadas, dataset pequeno mas não minúsculo → <b>K-Fold</b> (slide 28: “classificação, dados balanceados”). Com k = 5, cada fold valida {K.q24.dFold} flores (com estratificação, {K.q24.dPorClasse} de cada classe) e todas as 150 são testadas uma vez.</p> },
        ],
        answer: <span>K-Fold (k = 5 ou 10): as classes já são balanceadas e 150 exemplos é pouco para confiar num único hold-out; o K-Fold usa todos os dados para testar e custa só 5 ou 10 árvores.</span>,
      },
    ],
  },
];

function Intro() {
  return (
    <div className="mb-4">
      <Box kind="def" label="Como usar">tente cada item no papel; depois use <b>Próximo passo</b> (ou ▶ Tocar). A <b>resposta-modelo</b> aparece no fim de cada item. Enunciados copiados da Lista 3 do professor (páginas 13 a 16 do PDF).</Box>
      <Box kind="read" label="Como ler qualquer tabela do professor (o que mais confunde na prova)">
        <ol className="list-decimal ml-5 space-y-1 mt-1">
          <li><b>Descubra o que é uma linha.</b> Pode ser um <i>exemplo</i> (um e-mail, uma pessoa), um <i>modelo</i> (árvore A, B, C), um <i>método</i> (hold-out, K-Fold) ou um <i>cenário</i>. Quase todo erro de leitura começa aqui.</li>
          <li><b>Separe as colunas de entrada da coluna de resposta.</b> Nos datasets, a última coluna costuma ser o rótulo (Spam, Salário); as outras são atributos.</li>
          <li><b>Compare dentro da linha antes de comparar entre linhas.</b> Ex.: treino × teste da mesma árvore (a diferença é o overfitting).</li>
          <li><b>Confira a unidade e o arredondamento:</b> % de quê, mil reais, quantos exemplos sobram.</li>
        </ol>
      </Box>
      <Box kind="extra" label="Origem das etiquetas">azul = enunciado · âmbar = outra questão da lista · verde = calculado agora · laranja = slide da Aula 04 · roxo = complemento (não está nos slides). Os números da lista citam slides com outra numeração (slide 20, slide 33); no deck recebido da Aula 04 são os slides 18 e 29.</Box>
    </div>
  );
}

function App() {
  return <GabaritoPage title="Gabarito animado — Lista 3 · Questões 16 a 24" subtitle="Validação aplicada a árvores de decisão: hold-out, sementes, classe rara, K-Fold, escolha de max_depth, LOO, viés × variância × custo, regressão com bins, séries temporais e escolha da estratégia." intro={<Intro />} questions={QUESTIONS} />;
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
