const { useState } = React;
const clean = (v) => Math.round(v * 1e9) / 1e9;
const fmt = (v, d = 2) => {
  const x = clean(v);
  if (Number.isInteger(x)) return String(x).replace("-", "\u2212");
  return x.toFixed(d).replace(".", ",").replace("-", "\u2212");
};
const pct = (v, d = 1) => fmt(v, d) + " %";
const mean = (a) => a.reduce((s, x) => s + x, 0) / a.length;
const holdoutSizes = (N, testFrac) => {
  const t = Math.ceil(clean(N * testFrac));
  return { train: N - t, test: t };
};
const kfoldTests = (N, k) => Array.from({ length: k }, (_, i) => Math.floor(N / k) + (i < N % k ? 1 : 0));
const tssSizes = (N, s) => {
  const t = Math.floor(N / (s + 1));
  const first = N - s * t;
  return Array.from({ length: s }, (_, i) => ({ train: first + i * t, test: t }));
};
const logFact = /* @__PURE__ */ (() => {
  const cache = [0];
  return (n) => {
    for (let i = cache.length; i <= n; i++) cache[i] = cache[i - 1] + Math.log(i);
    return cache[n];
  };
})();
const logC = (n, k) => k < 0 || k > n ? -Infinity : logFact(n) - logFact(k) - logFact(n - k);
const hyperPmf = (N, K2, n, k) => Math.exp(logC(K2, k) + logC(N - K2, n - k) - logC(N, n));
const hyperSum = (N, K2, n, a, b) => {
  let s = 0;
  for (let k = Math.max(0, a); k <= Math.min(b, K2, n); k++) s += hyperPmf(N, K2, n, k);
  return s;
};
const hyperSd = (N, K2, n) => Math.sqrt(n * (K2 / N) * ((N - K2) / N) * ((N - n) / (N - 1)));
const REVEAL_ALL = typeof globalThis !== "undefined" && globalThis.__REVEAL_ALL__ === true;
const BOX_STYLES = {
  def: ["border-emerald-500 bg-emerald-50", "Defini\xE7\xE3o"],
  warn: ["border-red-500 bg-red-50", "Pegadinha"],
  conn: ["border-blue-500 bg-blue-50", "Conex\xE3o"],
  formula: ["border-amber-500 bg-amber-50", "F\xF3rmula"],
  extra: ["border-neutral-400 bg-neutral-100", "(complemento)"],
  read: ["border-violet-500 bg-violet-50", "Como ler"]
};
function Box({ kind, label, children }) {
  const [cls, defaultLabel] = BOX_STYLES[kind];
  return /* @__PURE__ */ React.createElement("div", { className: "border-l-4 p-3 rounded text-sm my-2 " + cls }, /* @__PURE__ */ React.createElement("b", null, label || defaultLabel, ":"), " ", children);
}
function SimpleTable({ columns, rows, highlightRow = -1, small = false }) {
  return /* @__PURE__ */ React.createElement("div", { className: "overflow-x-auto" }, /* @__PURE__ */ React.createElement("table", { className: "w-full border-collapse my-2 " + (small ? "text-xs" : "text-sm") }, /* @__PURE__ */ React.createElement("thead", null, /* @__PURE__ */ React.createElement("tr", { className: "bg-neutral-800 text-white" }, columns.map((c, i) => /* @__PURE__ */ React.createElement("th", { key: i, className: "px-2 py-1.5 text-left" }, c.label)))), /* @__PURE__ */ React.createElement("tbody", null, rows.map((r, i) => /* @__PURE__ */ React.createElement("tr", { key: i, className: "border-b border-neutral-200 align-top " + (i === highlightRow ? "bg-amber-100" : "") }, columns.map((c, j) => /* @__PURE__ */ React.createElement("td", { key: j, className: "px-2 py-1.5" }, r[c.key])))))));
}
function Code({ children }) {
  return /* @__PURE__ */ React.createElement("pre", { className: "bg-neutral-900 text-neutral-100 text-xs rounded p-3 my-2 overflow-x-auto" }, children);
}
function Eq({ children }) {
  return /* @__PURE__ */ React.createElement("div", { className: "font-mono text-sm bg-amber-50 border border-amber-200 rounded px-3 py-1.5 my-1.5 overflow-x-auto" }, children);
}
function NumInput({ label, value, onChange, min = 1, max = 1e6, step = 1 }) {
  return /* @__PURE__ */ React.createElement("label", { className: "text-sm inline-flex items-center gap-2 mr-4 my-1" }, /* @__PURE__ */ React.createElement("span", { className: "text-neutral-700" }, label), /* @__PURE__ */ React.createElement(
    "input",
    {
      type: "number",
      value,
      min,
      max,
      step,
      onChange: (e) => {
        const v = parseFloat(e.target.value);
        if (!isNaN(v)) onChange(Math.max(min, Math.min(max, v)));
      },
      className: "w-24 border border-neutral-300 rounded px-2 py-1 bg-white"
    }
  ));
}
const FONTE_STYLE = {
  enun: ["bg-blue-100 text-blue-900", "enunciado"],
  ant: ["bg-amber-100 text-amber-900", "outra quest\xE3o da lista"],
  agora: ["bg-emerald-100 text-emerald-900", "calculado agora"],
  regra: ["bg-neutral-200 text-neutral-800", "regra"],
  slide: ["bg-orange-100 text-orange-900", "slide da Aula 04"],
  comp: ["bg-purple-100 text-purple-900", "complemento"]
};
function FonteTag({ k, children }) {
  const st = FONTE_STYLE[k];
  return /* @__PURE__ */ React.createElement("span", null, /* @__PURE__ */ React.createElement("span", { className: "inline-block text-[10px] font-bold rounded px-1.5 py-0.5 mr-1 " + st[0] }, st[1]), children);
}
function Fonte({ formulas = [], rows }) {
  return /* @__PURE__ */ React.createElement("div", null, formulas.map((f, i) => /* @__PURE__ */ React.createElement(Eq, { key: i }, f)), /* @__PURE__ */ React.createElement(
    SimpleTable,
    {
      columns: [{ label: "Termo", key: "t" }, { label: "Valor", key: "v" }, { label: "De onde vem", key: "d" }],
      rows: rows.map((r) => ({ t: /* @__PURE__ */ React.createElement("b", null, r[0]), v: r[1], d: /* @__PURE__ */ React.createElement(FonteTag, { k: r[2] }, r[3]) }))
    }
  ));
}
function ProfTable({ head, rows, hlRow = -1, hlCol = -1, caption }) {
  return /* @__PURE__ */ React.createElement("div", { className: "my-3 overflow-x-auto" }, /* @__PURE__ */ React.createElement("table", { className: "border-collapse bg-white text-sm mx-auto" }, /* @__PURE__ */ React.createElement("thead", null, /* @__PURE__ */ React.createElement("tr", null, head.map((h, j) => /* @__PURE__ */ React.createElement("th", { key: j, className: "border border-black px-4 py-2 font-bold " + (j === hlCol ? "bg-violet-100" : "") }, h)))), /* @__PURE__ */ React.createElement("tbody", null, rows.map((r, i) => /* @__PURE__ */ React.createElement("tr", { key: i }, r.map((c, j) => /* @__PURE__ */ React.createElement("td", { key: j, className: "border border-black px-4 py-2 text-center " + (i === hlRow || j === hlCol ? "bg-violet-50" : "") }, c)))))), caption && /* @__PURE__ */ React.createElement("p", { className: "text-xs text-neutral-500 text-center mt-1" }, caption));
}
function ReadTable({ table, linha, cols, erradas, depois }) {
  return /* @__PURE__ */ React.createElement("div", null, table, /* @__PURE__ */ React.createElement(Box, { kind: "read", label: "Primeiro: o que \xE9 uma linha?" }, linha), /* @__PURE__ */ React.createElement(SimpleTable, { small: true, columns: [{ key: "c", label: "Coluna" }, { key: "s", label: "O que significa" }], rows: cols.map(([c, s]) => ({ c: /* @__PURE__ */ React.createElement("b", null, c), s })) }), erradas.map((e, i) => /* @__PURE__ */ React.createElement(Box, { key: i, kind: "warn", label: "Leitura errada comum " + (i + 1) }, e)), depois);
}
const GabCtx = React.createContext({ open: 0, close: 0 });
function StepPlayer({ steps, answer }) {
  const ctx = React.useContext(GabCtx);
  const n = steps.length;
  const [k, setK] = useState(REVEAL_ALL ? n : 0);
  const [playing, setPlaying] = useState(false);
  React.useEffect(() => {
    if (ctx.open > 0) setK(n);
  }, [ctx.open]);
  React.useEffect(() => {
    if (ctx.close > 0) {
      setK(0);
      setPlaying(false);
    }
  }, [ctx.close]);
  React.useEffect(() => {
    if (!playing) return void 0;
    if (k >= n) {
      setPlaying(false);
      return void 0;
    }
    const id = setTimeout(() => setK((v) => Math.min(n, v + 1)), 1800);
    return () => clearTimeout(id);
  }, [playing, k, n]);
  return /* @__PURE__ */ React.createElement("div", { className: "border border-indigo-200 rounded-lg bg-white p-3 my-2" }, /* @__PURE__ */ React.createElement("div", { className: "flex items-center gap-2 flex-wrap mb-2" }, /* @__PURE__ */ React.createElement("button", { onClick: () => {
    setPlaying(false);
    setK((v) => Math.max(0, v - 1));
  }, disabled: k === 0, className: "px-3 py-1 rounded bg-neutral-200 text-sm font-semibold disabled:opacity-40" }, "\u2190 Voltar"), /* @__PURE__ */ React.createElement("button", { onClick: () => {
    setPlaying(false);
    setK((v) => Math.min(n, v + 1));
  }, disabled: k === n, className: "px-3 py-1 rounded bg-indigo-700 text-white text-sm font-semibold disabled:opacity-40" }, "Pr\xF3ximo passo \u2192"), /* @__PURE__ */ React.createElement("button", { onClick: () => {
    if (k >= n) setK(0);
    setPlaying((p) => !p);
  }, className: "px-3 py-1 rounded bg-amber-200 text-amber-900 text-sm font-semibold" }, playing ? "\u23F8 Pausar" : "\u25B6 Tocar"), /* @__PURE__ */ React.createElement("button", { onClick: () => {
    setPlaying(false);
    setK(n);
  }, className: "px-3 py-1 rounded text-neutral-600 text-sm hover:text-neutral-900" }, "Mostrar tudo"), /* @__PURE__ */ React.createElement("button", { onClick: () => {
    setPlaying(false);
    setK(0);
  }, className: "px-3 py-1 rounded text-neutral-600 text-sm hover:text-neutral-900" }, "Recome\xE7ar"), /* @__PURE__ */ React.createElement("span", { className: "text-xs text-neutral-500 ml-auto" }, "Passo ", k, " de ", n)), k === 0 && /* @__PURE__ */ React.createElement("p", { className: "text-sm text-neutral-500" }, "Tente responder no papel primeiro. Depois clique em ", /* @__PURE__ */ React.createElement("b", null, "Pr\xF3ximo passo"), " para ver o racioc\xEDnio se construir."), steps.slice(0, k).map((s, i) => /* @__PURE__ */ React.createElement("div", { key: i, className: "border-l-4 rounded px-3 py-2 my-2 text-sm leading-relaxed " + (i === k - 1 && k < n ? "border-indigo-600 bg-indigo-50/60 fadein" : "border-neutral-300 bg-neutral-50") }, /* @__PURE__ */ React.createElement("p", { className: "text-xs font-bold text-indigo-900 mb-1" }, "Passo ", i + 1, " \u2014 ", s.title), /* @__PURE__ */ React.createElement("div", { className: "space-y-1.5" }, s.body))), k === n && answer && /* @__PURE__ */ React.createElement("div", { className: "border-l-4 border-emerald-600 bg-emerald-50 rounded px-3 py-2 my-2 text-sm fadein" }, /* @__PURE__ */ React.createElement("b", null, "Resposta-modelo (o que escrever):"), " ", answer));
}
function QuestionBlock({ q }) {
  return /* @__PURE__ */ React.createElement("div", { id: "q" + q.num, className: "border border-neutral-300 rounded-xl p-5 bg-white mb-8" }, /* @__PURE__ */ React.createElement("h2", { className: "text-lg font-bold text-indigo-950 mb-2" }, "Quest\xE3o ", q.num, q.title ? " \u2014 " + q.title : ""), /* @__PURE__ */ React.createElement("div", { className: "border-l-4 border-neutral-400 bg-neutral-50 rounded px-3 py-2 text-sm leading-relaxed mb-3" }, q.statement), q.data, q.overview, (q.parts || []).map((p) => /* @__PURE__ */ React.createElement("div", { key: p.label, className: "mt-4" }, /* @__PURE__ */ React.createElement("p", { className: "text-sm" }, /* @__PURE__ */ React.createElement("span", { className: "inline-block bg-indigo-700 text-white text-xs font-bold rounded px-2 py-0.5 mr-2" }, p.label, ")"), p.prompt), /* @__PURE__ */ React.createElement(StepPlayer, { steps: p.steps, answer: p.answer }))));
}
function GabaritoPage({ title, subtitle, intro = null, questions }) {
  const [ctx, setCtx] = useState({ open: 0, close: 0 });
  return /* @__PURE__ */ React.createElement(GabCtx.Provider, { value: ctx }, /* @__PURE__ */ React.createElement("div", { className: "max-w-4xl mx-auto px-6 py-10" }, /* @__PURE__ */ React.createElement("h1", { className: "text-2xl font-bold text-indigo-950 mb-1" }, title), /* @__PURE__ */ React.createElement("p", { className: "text-sm text-neutral-600 mb-4" }, subtitle), intro, /* @__PURE__ */ React.createElement("div", { className: "sticky top-0 z-10 bg-neutral-50/95 backdrop-blur border-b border-neutral-200 py-2 mb-6 text-sm flex items-center gap-2 flex-wrap" }, /* @__PURE__ */ React.createElement("span", { className: "font-semibold text-indigo-950" }, "Quest\xF5es:"), questions.map((q) => /* @__PURE__ */ React.createElement("a", { key: q.num, href: "#q" + q.num, className: "px-2 py-0.5 rounded bg-indigo-100 text-indigo-900 font-semibold hover:bg-indigo-200" }, q.num)), /* @__PURE__ */ React.createElement("button", { onClick: () => setCtx((c) => ({ open: c.open + 1, close: 0 })), className: "ml-auto px-3 py-1 rounded bg-neutral-200 text-xs font-semibold" }, "Abrir todos os passos"), /* @__PURE__ */ React.createElement("button", { onClick: () => setCtx((c) => ({ open: 0, close: c.close + 1 })), className: "px-3 py-1 rounded bg-neutral-200 text-xs font-semibold" }, "Fechar todos")), questions.map((q) => /* @__PURE__ */ React.createElement(QuestionBlock, { key: q.num, q }))));
}
const C_TR = "#4f46e5", C_VA = "#f59e0b", C_TE = "#dc2626", C_NO = "#d4d4d4";
function FoldDiagram({ N, k }) {
  const sizes = kfoldTests(N, k);
  return /* @__PURE__ */ React.createElement("div", { className: "my-2" }, sizes.map((_, it) => /* @__PURE__ */ React.createElement("div", { key: it, className: "flex items-center gap-2 my-1" }, /* @__PURE__ */ React.createElement("span", { className: "text-xs w-20 text-neutral-600" }, "itera\xE7\xE3o ", it + 1), /* @__PURE__ */ React.createElement("div", { className: "flex flex-1 h-6 rounded overflow-hidden border border-neutral-300 text-[11px] text-white" }, sizes.map((s, f) => /* @__PURE__ */ React.createElement("div", { key: f, style: { width: 100 * s / N + "%", background: f === it ? C_VA : C_TR }, className: "flex items-center justify-center border-r border-white/60" }, f === it ? "valida " + s : "treina " + s))))), /* @__PURE__ */ React.createElement("p", { className: "text-xs text-neutral-500" }, "Azul = treino daquela itera\xE7\xE3o \xB7 amarelo = valida\xE7\xE3o daquela itera\xE7\xE3o. Cada exemplo fica amarelo exatamente uma vez."));
}
function TSSDiagram({ N, s }) {
  const folds = tssSizes(N, s);
  return /* @__PURE__ */ React.createElement("div", { className: "my-2" }, folds.map((f, i) => /* @__PURE__ */ React.createElement("div", { key: i, className: "flex items-center gap-2 my-1" }, /* @__PURE__ */ React.createElement("span", { className: "text-xs w-16 text-neutral-600" }, "fold ", i + 1), /* @__PURE__ */ React.createElement("div", { className: "flex flex-1 h-6 rounded overflow-hidden border border-neutral-300 text-[11px] text-white" }, /* @__PURE__ */ React.createElement("div", { style: { width: 100 * f.train / N + "%", background: C_TR }, className: "flex items-center justify-center whitespace-nowrap overflow-hidden" }, "treino ", f.train), /* @__PURE__ */ React.createElement("div", { style: { width: 100 * f.test / N + "%", background: C_TE }, className: "flex items-center justify-center whitespace-nowrap overflow-hidden" }, "teste ", f.test), /* @__PURE__ */ React.createElement("div", { style: { width: 100 * (N - f.train - f.test) / N + "%", background: C_NO } })))), /* @__PURE__ */ React.createElement("p", { className: "text-xs text-neutral-500" }, "Tempo corre da esquerda (dia 1) para a direita (dia ", N, "). Cinza = futuro que aquele fold ainda n\xE3o usa."));
}
function IntervalChart({ items, lo = 50, hi = 100 }) {
  const W = 560, H = 40 + items.length * 46, x = (v) => 60 + (W - 90) * (v - lo) / (hi - lo);
  return /* @__PURE__ */ React.createElement("svg", { viewBox: "0 0 " + W + " " + H, className: "w-full max-w-xl my-2" }, [50, 60, 70, 80, 90, 100].filter((t) => t >= lo && t <= hi).map((t) => /* @__PURE__ */ React.createElement("g", { key: t }, /* @__PURE__ */ React.createElement("line", { x1: x(t), x2: x(t), y1: 10, y2: H - 22, stroke: "#e5e5e5" }), /* @__PURE__ */ React.createElement("text", { x: x(t), y: H - 6, fontSize: "11", textAnchor: "middle", fill: "#737373" }, t, "%"))), items.map((it, i) => {
    const y = 30 + i * 46;
    return /* @__PURE__ */ React.createElement("g", { key: it.name }, /* @__PURE__ */ React.createElement("text", { x: 8, y: y + 4, fontSize: "13", fontWeight: "bold" }, it.name), /* @__PURE__ */ React.createElement("line", { x1: x(it.m - it.s), x2: x(it.m + it.s), y1: y, y2: y, stroke: it.color, strokeWidth: "8", strokeLinecap: "round", opacity: "0.45" }), /* @__PURE__ */ React.createElement("circle", { cx: x(it.m), cy: y, r: "6", fill: it.color }), /* @__PURE__ */ React.createElement("text", { x: x(it.m + it.s) + 8, y: y + 4, fontSize: "11", fill: "#404040" }, it.m, "% \xB1 ", it.s, "% \u2192 de ", it.m - it.s, "% a ", it.m + it.s, "%"));
  }));
}
const SPAM = [
  ["Cont\xE9m", "Sim", "Novo", 1],
  ["N\xE3o cont\xE9m", "N\xE3o", "Novo", 1],
  ["N\xE3o cont\xE9m", "Sim", "Antigo", 0],
  ["Cont\xE9m", "N\xE3o", "Novo", 0],
  ["Cont\xE9m", "Sim", "Novo", 1],
  ["Cont\xE9m", "Sim", "Antigo", 1],
  ["N\xE3o cont\xE9m", "N\xE3o", "Novo", 0],
  ["N\xE3o cont\xE9m", "N\xE3o", "Antigo", 0]
];
const Q4 = [["A", 2, 72, 70], ["B", 5, 91, 84], ["C", 15, 100, 68]];
const KF19 = { A: [70, 1], B: [84, 3], C: [68, 9] };
const SAL = [[1, 30], [2, 35], [3, 40], [6, 70], [7, 75], [8, 80]];
const V21 = [["Hold-out", "M\xE9dio", "Alto", "Baixo"], ["K-Fold", "Baixo", "M\xE9dio", "M\xE9dio"], ["LOO", "Baixo", "Alto", "Alto"]];
const K = (() => {
  const N = SPAM.length, pos = SPAM.filter((r) => r[3] === 1).length;
  const h16 = holdoutSizes(N, 0.2);
  const accPoss = Array.from({ length: h16.test + 1 }, (_, a) => 100 * a / h16.test);
  const comb = (n, k) => Math.round(Math.exp(logC(n, k)));
  const groups = {};
  SPAM.forEach((r, i) => {
    const key = r.slice(0, 3).join(" / ");
    (groups[key] = groups[key] || []).push([i + 1, r[3]]);
  });
  const conflitos = Object.entries(groups).filter(([, v]) => new Set(v.map((x) => x[1])).size > 1);
  const iguais = Object.entries(groups).filter(([, v]) => v.length > 1 && new Set(v.map((x) => x[1])).size === 1);
  const N17 = 1e3, K17 = Math.round(N17 * 0.05), h17 = holdoutSizes(N17, 0.2);
  const estrat = Math.round(K17 * h17.test / N17);
  const q17 = {
    N: N17,
    K: K17,
    test: h17.test,
    train: h17.train,
    esperado: K17 * h17.test / N17,
    estratTeste: estrat,
    estratTreino: K17 - estrat,
    dp: hyperSd(N17, K17, h17.test),
    p0: hyperPmf(N17, K17, h17.test, 0),
    pLe5: hyperSum(N17, K17, h17.test, 0, 5),
    pGe15: hyperSum(N17, K17, h17.test, 15, K17),
    pFora: 1 - hyperSum(N17, K17, h17.test, 8, 12),
    accSempreNao: 100 * (N17 - K17) / N17,
    recallPasso: 100 / estrat,
    p0pequeno: hyperPmf(100, 5, holdoutSizes(100, 0.2).test, 0)
  };
  const q18 = { val: kfoldTests(200, 5)[0], train: 200 - kfoldTests(200, 5)[0], val10: kfoldTests(200, 10)[0] };
  const q19 = {};
  Object.entries(KF19).forEach(([m, [mu, s]]) => {
    q19[m] = { lo: mu - s, hi: mu + s };
  });
  const gaps = Q4.map((r) => r[2] - r[3]);
  const q20 = { iter: N, train: N - 1, test: 1, passo: 100 / N, maxLOO: 100 * (N - 2) / N, vsK5: 1e5 / 5, comum: (N - 2) / (N - 1) };
  const cut = (vals, b) => {
    const lo = Math.min(...vals), hi = Math.max(...vals), w = (hi - lo) / b;
    const edges = Array.from({ length: b + 1 }, (_, i) => lo + i * w);
    edges[0] = lo - (hi - lo) / 1e3;
    const idx = vals.map((v) => edges.findIndex((e, i) => i < b && v > e && v <= edges[i + 1]));
    return { edges, idx, cont: Array.from({ length: b }, (_, i) => idx.filter((x) => x === i).length) };
  };
  const sal = SAL.map((r) => r[1]);
  const g1 = SAL.filter((r) => r[0] <= 3).map((r) => r[1]), g2 = SAL.filter((r) => r[0] > 3).map((r) => r[1]);
  const m1 = mean(g1), m2 = mean(g2);
  const err = SAL.map(([x, y]) => y - (x <= 3 ? m1 : m2));
  const sse = err.reduce((s, e) => s + e * e, 0), mse = sse / err.length, mae = err.reduce((s, e) => s + Math.abs(e), 0) / err.length;
  const q22 = { b2: cut(sal, 2), b5: cut(sal, 5), m1, m2, err, sse, mse, rmse: Math.sqrt(mse), mae };
  const D = 3 * 365, tss = tssSizes(D, 5), h23 = holdoutSizes(D, 0.2);
  const q23 = { D, tss, hoTrain: h23.train, hoTest: h23.test, meses1: tss[0].train / (365 / 12) };
  const q24 = { bPos: 5e4 * 0.02, bPosFold: 5e4 * 0.02 / 5, bTest: holdoutSizes(5e4, 0.2).test, bTestPos: holdoutSizes(5e4, 0.2).test * 0.02, dFold: kfoldTests(150, 5)[0], dPorClasse: kfoldTests(150, 5)[0] / 3 };
  return { N, pos, h16, accPoss, nDiv: comb(N, h16.test), conflitos, iguais, q17, q18, q19, gaps, q20, q22, q23, q24 };
})();
if (typeof globalThis !== "undefined") globalThis.__L3B__ = K;
const spamTable = (hl = -1) => /* @__PURE__ */ React.createElement(ProfTable, { head: ["Palavra-chave", "Links externos", "Dom\xEDnio", "Spam"], rows: SPAM, hlRow: hl, caption: "Dataset da Quest\xE3o 1 da lista (8 e-mails), como o professor desenhou." });
const q4Table = /* @__PURE__ */ React.createElement(ProfTable, { head: ["Modelo", "max_depth", "Acur\xE1cia Treino", "Acur\xE1cia Teste"], rows: Q4.map((r) => [r[0], r[1], r[2] + "%", r[3] + "%"]), caption: "Tabela da Quest\xE3o 4 da lista (um \xFAnico hold-out)." });
const v21Table = /* @__PURE__ */ React.createElement(ProfTable, { head: ["M\xE9todo", "Vi\xE9s", "Vari\xE2ncia", "Custo"], rows: V21, caption: "Tabela da Quest\xE3o 21 (no deck recebido da Aula 04 ela \xE9 o slide 18; a lista diz slide 20)." });
const salTable = /* @__PURE__ */ React.createElement(ProfTable, { head: ["Experi\xEAncia", "Sal\xE1rio"], rows: SAL, caption: "Dataset da Quest\xE3o 5 da lista (sal\xE1rio em mil reais)." });
const q28Table = /* @__PURE__ */ React.createElement(ProfTable, { head: ["Cen\xE1rio", "Estrat\xE9gia recomendada"], rows: [
  ["Classifica\xE7\xE3o, dados balanceados", "Hold-out ou K-Fold"],
  ["Classifica\xE7\xE3o, dados desbalanceados", "Hold-out ou K-Fold estratificado"],
  ["Regress\xE3o", "Hold-out/K-Fold (estratificar por bins se y for assim\xE9trico)"],
  ["Dataset muito pequeno", "Leave-one-out (LOO)"],
  ["Dados com ordem temporal", "Hold-out temporal ou TimeSeriesSplit, sem embaralhar"]
], caption: "Slide 28 da Aula 04, \u201CResumo: qual usar?\u201D." });
function HyperCalc() {
  const [N, setN] = useState(1e3), [p, setP] = useState(5), [t, setT] = useState(20);
  const Kp = Math.round(N * p / 100), n = holdoutSizes(N, t / 100).test;
  const ok = Kp >= 1 && n >= 1 && n < N;
  return /* @__PURE__ */ React.createElement("div", { className: "border border-purple-200 rounded p-3 my-2 bg-purple-50/40" }, /* @__PURE__ */ React.createElement("p", { className: "text-xs font-bold text-purple-900 mb-1" }, "Calculadora (complemento): quantos \u201CSim\u201D caem no teste sem estratificar?"), /* @__PURE__ */ React.createElement(NumInput, { label: "clientes", value: N, onChange: setN, min: 10, max: 1e5 }), /* @__PURE__ */ React.createElement(NumInput, { label: "% de Sim", value: p, onChange: setP, min: 0.1, max: 50, step: 0.1 }), /* @__PURE__ */ React.createElement(NumInput, { label: "% de teste", value: t, onChange: setT, min: 1, max: 90 }), ok ? /* @__PURE__ */ React.createElement("p", { className: "text-sm mt-1" }, Kp, " \u201CSim\u201D no total; teste com ", n, " clientes. Com estratifica\xE7\xE3o: ", fmt(Kp * n / N, 1), " \u201CSim\u201D no teste (a propor\xE7\xE3o \xE9 mantida). Sem estratifica\xE7\xE3o: em m\xE9dia ", fmt(Kp * n / N, 1), ", mas com desvio de ", fmt(hyperSd(N, Kp, n), 2), "; chance de o teste ficar ", /* @__PURE__ */ React.createElement("b", null, "sem nenhum \u201CSim\u201D"), ": ", fmt(100 * hyperPmf(N, Kp, n, 0), 3), " %.") : /* @__PURE__ */ React.createElement("p", { className: "text-sm mt-1" }, "Ajuste os valores (precisa haver pelo menos 1 \u201CSim\u201D e 1 cliente no teste)."));
}
function FoldCalc() {
  const [N, setN] = useState(200), [k, setK] = useState(5);
  const kk = Math.max(2, Math.min(Math.round(k), Math.min(N, 20)));
  const sz = kfoldTests(N, kk);
  return /* @__PURE__ */ React.createElement("div", { className: "border border-neutral-300 rounded p-3 my-2" }, /* @__PURE__ */ React.createElement(NumInput, { label: "exemplos N", value: N, onChange: (v) => setN(Math.round(v)), min: 2, max: 1e5 }), /* @__PURE__ */ React.createElement(NumInput, { label: "k", value: k, onChange: setK, min: 2, max: 20 }), /* @__PURE__ */ React.createElement("p", { className: "text-sm" }, "Valida\xE7\xE3o por fold: ", [...new Set(sz)].join(" ou "), " exemplos (treino: ", [...new Set(sz.map((s) => N - s))].join(" ou "), "). ", N % kk !== 0 ? "Como " + N + " n\xE3o divide por " + kk + ", os primeiros " + N % kk + " folds ficam com 1 exemplo a mais (regra do sklearn, complemento)." : ""), N <= 2e3 && kk <= 10 ? /* @__PURE__ */ React.createElement(FoldDiagram, { N, k: kk }) : null);
}
const pc = (v, d = 1) => fmt(100 * v, d) + " %";
const QUESTIONS = [
  // ---------------------------------------------------------------- Q16
  {
    num: 16,
    title: "\xC1rvore sem limite, 100% num \xFAnico hold-out",
    statement: /* @__PURE__ */ React.createElement("span", null, "Voc\xEA treina uma \xC1rvore de Decis\xE3o sem limite de profundidade (", /* @__PURE__ */ React.createElement("code", null, "max_depth=None"), ") no dataset de spam da Quest\xE3o 1 e obt\xE9m 100% de acur\xE1cia no teste usando um \xFAnico hold-out (80/20). ", /* @__PURE__ */ React.createElement("b", null, "a)"), ' Isso significa que o modelo generaliza bem? Relacione com a frase do slide 2: "erro de treino \u2260 erro real". ', /* @__PURE__ */ React.createElement("b", null, "b)"), " Se voc\xEA repetisse esse hold-out com 10 sementes aleat\xF3rias diferentes, o que provavelmente aconteceria com a acur\xE1cia? Por que uma \xE1rvore sem restri\xE7\xE3o de profundidade \xE9 especialmente sens\xEDvel a isso (dica: pense em vi\xE9s x vari\xE2ncia)? ", /* @__PURE__ */ React.createElement("b", null, "c)"), ' Qual m\xE9todo visto na aula resolve justamente esse problema de "alta variabilidade nos resultados"?'),
    overview: /* @__PURE__ */ React.createElement(Box, { kind: "conn", label: "Vis\xE3o geral" }, "A quest\xE3o parece conceitual, mas tem uma conta escondida: ", /* @__PURE__ */ React.createElement("b", null, "quantos e-mails sobram para o teste"), ". Com 8 e-mails e 20% de teste, s\xE3o s\xF3 ", K.h16.test, ". \xC9 isso que decide os tr\xEAs itens."),
    parts: [
      {
        label: "a",
        prompt: "Isso significa que o modelo generaliza bem? Relacione com \u201Cerro de treino \u2260 erro real\u201D.",
        steps: [
          { title: "Como ler esta tabela (o dataset da Quest\xE3o 1)", body: /* @__PURE__ */ React.createElement(
            ReadTable,
            {
              table: spamTable(),
              linha: /* @__PURE__ */ React.createElement("span", null, "cada linha \xE9 ", /* @__PURE__ */ React.createElement("b", null, "um e-mail"), " (um exemplo). S\xE3o ", K.N, " linhas, ent\xE3o ", K.N, " e-mails: ", K.pos, " spam e ", K.N - K.pos, " n\xE3o spam."),
              cols: [["Palavra-chave, Links externos, Dom\xEDnio", "atributos: o que a \xE1rvore pode perguntar (as entradas)."], ["Spam", "o r\xF3tulo que a \xE1rvore tenta acertar (1 = spam, 0 = n\xE3o spam). N\xE3o \xE9 um atributo."]],
              erradas: [
                /* @__PURE__ */ React.createElement("span", null, "ler \u201CSpam\u201D como mais um atributo. \xC9 a ", /* @__PURE__ */ React.createElement("b", null, "resposta"), "; a \xE1rvore nunca a usa para decidir."),
                /* @__PURE__ */ React.createElement("span", null, "achar que linhas iguais s\xE3o erro de digita\xE7\xE3o. As linhas ", K.iguais.map(([, v]) => v.map((x) => x[0]).join(" e ")).join(", "), " t\xEAm os mesmos atributos e o mesmo r\xF3tulo: s\xE3o e-mails diferentes que se parecem."),
                /* @__PURE__ */ React.createElement("span", null, "n\xE3o notar o ", /* @__PURE__ */ React.createElement("b", null, "conflito"), ": as linhas ", K.conflitos.map(([, v]) => v.map((x) => x[0] + " (Spam = " + x[1] + ")").join(" e ")).join(", "), " t\xEAm exatamente os mesmos atributos (", K.conflitos.map(([k]) => k).join(""), ") e r\xF3tulos diferentes. Nenhuma \xE1rvore separa as duas. Isso vai pesar nas Quest\xF5es 16 e 20.")
              ]
            }
          ) },
          { title: "O que o item pede", body: /* @__PURE__ */ React.createElement("p", null, "Decidir se \u201C100% no teste\u201D prova que a \xE1rvore acerta e-mails ", /* @__PURE__ */ React.createElement("b", null, "novos"), " (generaliza). A frase do slide 2 da Aula 04 lembra que acertar os dados que voc\xEA tem n\xE3o \xE9 o mesmo que acertar os dados do mundo.") },
          { title: "Quantos e-mails ficam no teste", body: /* @__PURE__ */ React.createElement(Fonte, { formulas: ["teste = 20% \xD7 8 = 1,6 \u2192 arredonda para cima \u2192 2 e-mails;  treino = 8 \u2212 2 = 6"], rows: [
            ["N", K.N, "ant", "Quest\xE3o 1: 8 linhas na tabela"],
            ["fra\xE7\xE3o de teste", "20%", "enun", "\u201Chold-out (80/20)\u201D"],
            ["teste", K.h16.test, "comp", "o train_test_split do sklearn arredonda o teste para cima"],
            ["treino", K.h16.train, "agora", "8 \u2212 2"]
          ] }) },
          { title: "Que acur\xE1cias s\xE3o poss\xEDveis com 2 e-mails", body: /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("p", null, "Cada e-mail de teste vale ", /* @__PURE__ */ React.createElement("b", null, fmt(100 / K.h16.test), " pontos"), ". S\xF3 existem ", K.accPoss.length, " resultados poss\xEDveis: ", K.accPoss.map((a) => fmt(a) + "%").join(", "), "."), /* @__PURE__ */ React.createElement("p", null, "\u201C100%\u201D quer dizer apenas: ", /* @__PURE__ */ React.createElement("b", null, "acertou 2 de 2"), ". H\xE1 ", K.nDiv, " maneiras diferentes de escolher os 2 e-mails de teste (combina\xE7\xF5es de 8 tomados 2 a 2, complemento); a semente escolheu uma delas.")) },
          { title: "Liga\xE7\xE3o com \u201Cerro de treino \u2260 erro real\u201D", body: /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("p", null, "Uma \xE1rvore sem limite cresce at\xE9 cada folha ficar pura: ela praticamente ", /* @__PURE__ */ React.createElement("b", null, "decora"), " os 6 e-mails de treino. O erro dela nos dados que viu \xE9 quase zero, mas isso n\xE3o diz nada sobre e-mails novos (slide 2)."), /* @__PURE__ */ React.createElement("p", null, "O teste deveria medir o \u201Cerro real\u201D, mas um teste de 2 e-mails \xE9 pequeno demais: acertar 2 por sorte \xE9 f\xE1cil. O 100% \xE9 uma estimativa com ", /* @__PURE__ */ React.createElement("b", null, "alt\xEDssima incerteza"), ", n\xE3o uma prova.")) }
        ],
        answer: /* @__PURE__ */ React.createElement("span", null, "N\xE3o. Com 8 e-mails, o teste 80/20 tem s\xF3 2 exemplos (cada um vale 50 pontos; os resultados poss\xEDveis s\xE3o 0%, 50% e 100%). Acertar 2 de 2 pode ser sorte daquela divis\xE3o. A \xE1rvore sem limite decora o treino, e o slide 2 lembra que erro de treino \u2260 erro real; aqui nem o teste \xE9 grande o bastante para medir o erro real.")
      },
      {
        label: "b",
        prompt: "E se repetisse o hold-out com 10 sementes? Por que a \xE1rvore sem restri\xE7\xE3o \xE9 especialmente sens\xEDvel?",
        steps: [
          { title: "O que o item pede", body: /* @__PURE__ */ React.createElement("p", null, "Prever o que acontece com a acur\xE1cia quando s\xF3 muda ", /* @__PURE__ */ React.createElement("b", null, "quais"), " e-mails v\xE3o para o teste, e explicar pelo par vi\xE9s \xD7 vari\xE2ncia.") },
          { title: "O resultado vai pular entre 0%, 50% e 100%", body: /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("p", null, "Com outra semente, o teste pega outros 2 e-mails. Como s\xF3 existem 3 resultados poss\xEDveis, a acur\xE1cia vai ", /* @__PURE__ */ React.createElement("b", null, "oscilar muito"), " entre as 10 repeti\xE7\xF5es; um 100% isolado n\xE3o se repetiria sempre."), /* @__PURE__ */ React.createElement("p", null, "Um caso que d\xE1 erro garantido: se o e-mail ", K.conflitos[0][1][0][0], " cair no teste e o ", K.conflitos[0][1][1][0], " ficar no treino (ou o contr\xE1rio), a \xE1rvore aprende o r\xF3tulo do que est\xE1 no treino para aqueles atributos id\xEAnticos e ", /* @__PURE__ */ React.createElement("b", null, "erra com certeza"), " o do teste.")) },
          { title: "Vi\xE9s x vari\xE2ncia", body: /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("p", null, "\xC1rvore sem limite = ", /* @__PURE__ */ React.createElement("b", null, "vi\xE9s baixo e vari\xE2ncia alta"), ": tirar ou trocar um \xFAnico e-mail do treino pode mudar a primeira pergunta da \xE1rvore e, com ela, a \xE1rvore inteira (Aula 07). \xC1rvore diferente a cada semente \u2192 previs\xF5es diferentes \u2192 acur\xE1cia diferente."), /* @__PURE__ */ React.createElement("p", null, "Somam-se duas fontes de oscila\xE7\xE3o: o modelo inst\xE1vel e o teste min\xFAsculo.")) }
        ],
        answer: /* @__PURE__ */ React.createElement("span", null, "A acur\xE1cia mudaria bastante de uma semente para outra (com 2 e-mails de teste ela s\xF3 pode ser 0%, 50% ou 100%). A \xE1rvore sem limite de profundidade tem baixo vi\xE9s e alta vari\xE2ncia: pequenas mudan\xE7as no treino mudam a \xE1rvore inteira, ent\xE3o o resultado depende muito de qual divis\xE3o foi sorteada.")
      },
      {
        label: "c",
        prompt: "Qual m\xE9todo resolve a \u201Calta variabilidade nos resultados\u201D?",
        steps: [
          { title: "O que o slide diz", body: /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("p", null, "O slide 9 lista os problemas do hold-out: ", /* @__PURE__ */ React.createElement("b", null, "alta variabilidade"), " e depend\xEAncia da aleatoriedade. O slide 10 apresenta o ", /* @__PURE__ */ React.createElement("b", null, "hold-out repetido"), " (\u201Creduz a variabilidade\u201D) e os slides 11 a 14 a ", /* @__PURE__ */ React.createElement("b", null, "valida\xE7\xE3o cruzada (K-Fold)"), ", \u201Cmenos impactada pela divis\xE3o dos dados\u201D."), /* @__PURE__ */ React.createElement(Box, { kind: "conn" }, "com s\xF3 8 exemplos, o caso extremo do K-Fold, o ", /* @__PURE__ */ React.createElement("b", null, "Leave-one-out"), ", \xE9 o recomendado para \u201Cdataset muito pequeno\u201D (slide 28). \xC9 o tema da Quest\xE3o 20.")) }
        ],
        answer: /* @__PURE__ */ React.createElement("span", null, "A valida\xE7\xE3o cruzada (K-Fold): cada exemplo \xE9 testado uma vez e o resultado \xE9 a m\xE9dia dos k folds, com o desvio padr\xE3o mostrando a varia\xE7\xE3o. O hold-out repetido tamb\xE9m reduz a variabilidade. Com 8 exemplos, o Leave-one-out (k = N) \xE9 a escolha natural.")
      }
    ]
  },
  // ---------------------------------------------------------------- Q17
  {
    num: 17,
    title: "Classe rara (5%) e stratify",
    statement: /* @__PURE__ */ React.createElement("span", null, 'Voc\xEA tem um dataset de 1.000 clientes para prever "vai cancelar assinatura" (Sim/N\xE3o), sendo apenas 5% "Sim" (classe rara). ', /* @__PURE__ */ React.createElement("b", null, "a)"), " Por que um hold-out comum (", /* @__PURE__ */ React.createElement("code", null, "train_test_split"), " sem ", /* @__PURE__ */ React.createElement("code", null, "stratify"), ") \xE9 arriscado nesse caso, especialmente para treinar uma \xE1rvore de decis\xE3o pequena (", /* @__PURE__ */ React.createElement("code", null, "max_depth=3"), ")? ", /* @__PURE__ */ React.createElement("b", null, "b)"), " Mesmo estratificado, uma \xFAnica divis\xE3o ainda \xE9 suficiente para confiar no desempenho da \xE1rvore? Justifique."),
    overview: /* @__PURE__ */ React.createElement(Box, { kind: "conn", label: "Vis\xE3o geral" }, "O enunciado n\xE3o diz o tamanho do teste. Usamos ", /* @__PURE__ */ React.createElement("b", null, "80/20"), " (o mesmo da Quest\xE3o 16); a calculadora abaixo deixa voc\xEA trocar."),
    parts: [
      {
        label: "a",
        prompt: "Por que o hold-out sem stratify \xE9 arriscado, especialmente para uma \xE1rvore pequena?",
        steps: [
          { title: "O que o item pede", body: /* @__PURE__ */ React.createElement("p", null, "Explicar o que pode dar errado quando a divis\xE3o \xE9 sorteada sem olhar a classe, numa base onde s\xF3 1 em cada 20 clientes \xE9 \u201CSim\u201D.") },
          { title: "Quantos \u201CSim\u201D existem e onde deveriam cair", body: /* @__PURE__ */ React.createElement(Fonte, { formulas: ["Sim = 5% \xD7 1.000 = 50;   teste = 20% \xD7 1.000 = 200;   Sim esperados no teste = 50 \xD7 200/1.000 = 10"], rows: [
            ["clientes", K.q17.N, "enun", "1.000 clientes"],
            ["Sim", K.q17.K, "agora", "5% de 1.000"],
            ["teste / treino", K.q17.test + " / " + K.q17.train, "comp", "80/20 assumido"],
            ["Sim no teste com stratify", K.q17.estratTeste + " (e " + K.q17.estratTreino + " no treino)", "slide", "slide 8: divis\xE3o proporcional das classes"]
          ] }) },
          { title: "Sem stratify, o n\xFAmero de \u201CSim\u201D no teste \xE9 sorteio", body: /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("p", null, "Em m\xE9dia continua ", fmt(K.q17.esperado), ", mas varia com desvio de cerca de ", /* @__PURE__ */ React.createElement("b", null, fmt(K.q17.dp, 2)), " (distribui\xE7\xE3o hipergeom\xE9trica, complemento):"), /* @__PURE__ */ React.createElement(SimpleTable, { small: true, columns: [{ key: "e", label: "O que pode acontecer" }, { key: "p", label: "Chance" }], rows: [
            { e: "5 ou menos \u201CSim\u201D no teste (metade do esperado)", p: pc(K.q17.pLe5) },
            { e: "15 ou mais \u201CSim\u201D no teste", p: pc(K.q17.pGe15) },
            { e: "fora da faixa de 8 a 12", p: pc(K.q17.pFora) },
            { e: "nenhum \u201CSim\u201D no teste", p: fmt(100 * K.q17.p0, 4) + " %" }
          ] }), /* @__PURE__ */ React.createElement("p", null, "Com 1.000 clientes, ficar sem nenhum \u201CSim\u201D \xE9 rar\xEDssimo, mas a propor\xE7\xE3o varia bastante. Em bases pequenas o risco \xE9 real: com 100 clientes e 5 \u201CSim\u201D, um teste de 20 fica sem nenhum \u201CSim\u201D em ", pc(K.q17.p0pequeno), " das divis\xF5es."), /* @__PURE__ */ React.createElement(HyperCalc, null)) },
          { title: "Por que piora com uma \xE1rvore pequena (max_depth = 3)", body: /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("p", null, "Uma \xE1rvore de profundidade 3 tem no m\xE1ximo 3 perguntas em sequ\xEAncia. Com poucos \u201CSim\u201D no treino, as divis\xF5es que reduzem a impureza quase s\xF3 separam \u201CN\xE3o\u201D de \u201CN\xE3o\u201D, e as folhas ficam com maioria \u201CN\xE3o\u201D."), /* @__PURE__ */ React.createElement("p", null, "O resultado prov\xE1vel \xE9 prever \u201CN\xE3o\u201D para quase todos. Um modelo que ", /* @__PURE__ */ React.createElement("b", null, "sempre"), " diz \u201CN\xE3o\u201D j\xE1 tem ", /* @__PURE__ */ React.createElement("b", null, fmt(K.q17.accSempreNao), "% de acur\xE1cia"), " e recall zero para quem cancela: a acur\xE1cia engana (Aula 05)."), /* @__PURE__ */ React.createElement("p", null, "E o teste mede mal a classe rara: com ", K.q17.estratTeste, " \u201CSim\u201D no teste, cada cliente vale ", fmt(K.q17.recallPasso), " pontos de recall.")) }
        ],
        answer: /* @__PURE__ */ React.createElement("span", null, "Com s\xF3 50 \u201CSim\u201D (5% de 1.000), o sorteio sem stratify pode deixar o treino ou o teste com bem menos \u201CSim\u201D que o esperado (em 20% de teste espera-se 10, mas varia com desvio \u2248 2,8). A \xE1rvore rasa, com poucos exemplos da classe rara, tende a prever sempre \u201CN\xE3o\u201D (95% de acur\xE1cia e recall zero), e o teste fica com t\xE3o poucos \u201CSim\u201D que o desempenho nessa classe n\xE3o \xE9 medido de forma confi\xE1vel. O stratify mant\xE9m os 5% nos dois lados.")
      },
      {
        label: "b",
        prompt: "Mesmo estratificado, uma \xFAnica divis\xE3o basta?",
        steps: [
          { title: "O que o item pede", body: /* @__PURE__ */ React.createElement("p", null, "Separar dois problemas: ", /* @__PURE__ */ React.createElement("b", null, "propor\xE7\xE3o"), " das classes (o stratify resolve) e ", /* @__PURE__ */ React.createElement("b", null, "variabilidade"), " de uma divis\xE3o s\xF3 (o stratify n\xE3o resolve).") },
          { title: "O que o stratify n\xE3o resolve", body: /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("p", null, "Ele garante 10 \u201CSim\u201D no teste, mas ", /* @__PURE__ */ React.createElement("b", null, "quais"), " 10 ainda \xE9 sorteio. Trocar 1 cliente dif\xEDcil por um f\xE1cil j\xE1 muda o recall em ", fmt(K.q17.recallPasso), " pontos. Continua sendo uma estimativa de uma divis\xE3o s\xF3, com a alta variabilidade do hold-out (slides 7 e 9).")) },
          { title: "O que fazer", body: /* @__PURE__ */ React.createElement("p", null, "Repetir a avalia\xE7\xE3o: K-Fold estratificado (cada fold com os 5%; ", /* @__PURE__ */ React.createElement("code", null, "StratifiedKFold"), " no sklearn, complemento) ou hold-out repetido estratificado, e reportar ", /* @__PURE__ */ React.createElement("b", null, "m\xE9dia \xB1 desvio"), ". Slide 28: \u201Cclassifica\xE7\xE3o, dados desbalanceados \u2192 hold-out ou K-Fold estratificado\u201D.") }
        ],
        answer: /* @__PURE__ */ React.createElement("span", null, "N\xE3o. A estratifica\xE7\xE3o s\xF3 garante a propor\xE7\xE3o de 5% em cada lado; o resultado ainda depende de quais clientes ca\xEDram no teste, e com s\xF3 10 \u201CSim\u201D no teste cada um vale 10 pontos de recall. Para confiar, use K-Fold estratificado (ou hold-out repetido estratificado) e reporte m\xE9dia e desvio padr\xE3o.")
      }
    ]
  },
  // ---------------------------------------------------------------- Q18
  {
    num: 18,
    title: "K-Fold com uma \xE1rvore max_depth = 4",
    statement: /* @__PURE__ */ React.createElement("span", null, "Voc\xEA quer validar uma ", /* @__PURE__ */ React.createElement("code", null, "DecisionTreeClassifier(max_depth=4)"), " usando K-Fold. ", /* @__PURE__ */ React.createElement("b", null, "a)"), " Explique, em suas palavras, o que acontece em cada uma das k itera\xE7\xF5es (qual parte dos dados \xE9 treino e qual \xE9 valida\xE7\xE3o). ", /* @__PURE__ */ React.createElement("b", null, "b)"), " k pequeno gera mais vi\xE9s e k grande gera mais custo. Escolhendo k=5 para um dataset de 200 exemplos, quantos exemplos aproximadamente v\xE3o para valida\xE7\xE3o em cada fold?"),
    parts: [
      {
        label: "a",
        prompt: "O que acontece em cada uma das k itera\xE7\xF5es?",
        steps: [
          { title: "O que o item pede", body: /* @__PURE__ */ React.createElement("p", null, "Descrever o la\xE7o do K-Fold: como os dados s\xE3o divididos e o que se faz em cada volta.") },
          { title: "Divide uma vez, roda k vezes", body: /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("p", null, "Os dados s\xE3o divididos ", /* @__PURE__ */ React.createElement("b", null, "uma vez"), " em k grupos (folds) de tamanho parecido (slide 11). Depois, k itera\xE7\xF5es (slide 12):"), /* @__PURE__ */ React.createElement("ol", { className: "list-decimal ml-5 space-y-1" }, /* @__PURE__ */ React.createElement("li", null, "um fold \xE9 a ", /* @__PURE__ */ React.createElement("b", null, "valida\xE7\xE3o"), " e os outros k \u2212 1 s\xE3o o ", /* @__PURE__ */ React.createElement("b", null, "treino"), ";"), /* @__PURE__ */ React.createElement("li", null, "treina-se uma \xE1rvore ", /* @__PURE__ */ React.createElement("b", null, "nova"), ", do zero, com ", /* @__PURE__ */ React.createElement("code", null, "max_depth=4"), ", s\xF3 no treino;"), /* @__PURE__ */ React.createElement("li", null, "mede-se a acur\xE1cia no fold de valida\xE7\xE3o (slide 13);"), /* @__PURE__ */ React.createElement("li", null, "na volta seguinte, o fold de valida\xE7\xE3o \xE9 outro.")), /* @__PURE__ */ React.createElement(FoldDiagram, { N: 200, k: 5 })) },
          { title: "O resultado final", body: /* @__PURE__ */ React.createElement("p", null, "Ao fim, h\xE1 k acur\xE1cias, uma por fold. Reporta-se a ", /* @__PURE__ */ React.createElement("b", null, "m\xE9dia"), " e o ", /* @__PURE__ */ React.createElement("b", null, "desvio padr\xE3o"), " (c\xF3digo do slide 15). Cada exemplo foi valida\xE7\xE3o ", /* @__PURE__ */ React.createElement("b", null, "exatamente uma vez"), " e treino k \u2212 1 vezes; as k \xE1rvores treinadas servem s\xF3 para medir, n\xE3o para escolher uma delas.") }
        ],
        answer: /* @__PURE__ */ React.createElement("span", null, "O dataset \xE9 dividido em k folds. Em cada itera\xE7\xE3o, um fold diferente vira a valida\xE7\xE3o e os k \u2212 1 restantes s\xE3o o treino: treina-se uma \xE1rvore nova com max_depth=4 no treino e mede-se a acur\xE1cia na valida\xE7\xE3o. Depois de k itera\xE7\xF5es, cada exemplo foi validado uma vez; o desempenho \xE9 a m\xE9dia das k acur\xE1cias, com o desvio padr\xE3o.")
      },
      {
        label: "b",
        prompt: "k = 5 e 200 exemplos: quantos v\xE3o para valida\xE7\xE3o em cada fold?",
        steps: [
          { title: "A conta", body: /* @__PURE__ */ React.createElement(Fonte, { formulas: ["valida\xE7\xE3o por fold = N / k = 200 / 5 = 40;   treino = 200 \u2212 40 = 160"], rows: [
            ["N", 200, "enun", "dataset de 200 exemplos"],
            ["k", 5, "enun", "k = 5"],
            ["valida\xE7\xE3o por fold", K.q18.val, "agora", "200 / 5"],
            ["treino por fold", K.q18.train, "agora", "200 \u2212 40 (80% dos dados)"]
          ] }) },
          { title: "E o trade-off da frase", body: /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("p", null, "Com k = 10, seriam ", K.q18.val10, " na valida\xE7\xE3o e 180 no treino: treino maior (menos vi\xE9s) e 10 \xE1rvores em vez de 5 (mais custo), como diz o slide 14."), /* @__PURE__ */ React.createElement(FoldCalc, null)) }
        ],
        answer: /* @__PURE__ */ React.createElement("span", null, "Cerca de 40 exemplos por fold (200 / 5); cada \xE1rvore treina com os outros 160.")
      }
    ]
  },
  // ---------------------------------------------------------------- Q19
  {
    num: 19,
    title: "Escolher max_depth com K-Fold",
    statement: /* @__PURE__ */ React.createElement("span", null, "Lembrando a Quest\xE3o 4 (modelos A, B e C com ", /* @__PURE__ */ React.createElement("code", null, "max_depth"), " = 2, 5 e 15), agora voc\xEA vai escolher a profundidade usando K-Fold em vez de um \xFAnico hold-out. ", /* @__PURE__ */ React.createElement("b", null, "a)"), " Por que usar K-Fold para comparar os tr\xEAs valores de ", /* @__PURE__ */ React.createElement("code", null, "max_depth"), " \xE9 mais confi\xE1vel do que usar um \xFAnico hold-out, como fizemos antes? ", /* @__PURE__ */ React.createElement("b", null, "b)"), ' Suponha que a acur\xE1cia m\xE9dia (desvio padr\xE3o) de cada modelo no K-Fold (k=5) tenha sido: A = 70% (\xB11%), B = 84% (\xB13%), C = 68% (\xB19%). Qual modelo voc\xEA escolheria e por qu\xEA? (Use a pergunta do slide 33: "\xE9 melhor um modelo com 90%\xB110% ou 85%\xB12%?" como refer\xEAncia.) ', /* @__PURE__ */ React.createElement("b", null, "c)"), " O desvio padr\xE3o alto do modelo C confirma o comportamento de overfitting discutido na lista anterior? Explique a rela\xE7\xE3o."),
    data: q4Table,
    parts: [
      {
        label: "a",
        prompt: "Por que K-Fold \xE9 mais confi\xE1vel que um \xFAnico hold-out para comparar os max_depth?",
        steps: [
          { title: "Como ler esta tabela (Quest\xE3o 4)", body: /* @__PURE__ */ React.createElement(
            ReadTable,
            {
              table: q4Table,
              linha: /* @__PURE__ */ React.createElement("span", null, "cada linha \xE9 ", /* @__PURE__ */ React.createElement("b", null, "uma \xE1rvore"), " (um modelo), treinada com uma profundidade m\xE1xima diferente. N\xE3o \xE9 um exemplo de dados."),
              cols: [["Modelo", "o nome da \xE1rvore (A, B, C)."], ["max_depth", "o hiperpar\xE2metro: quantas perguntas em sequ\xEAncia a \xE1rvore pode fazer."], ["Acur\xE1cia Treino", /* @__PURE__ */ React.createElement("span", null, "quanto a \xE1rvore acerta nos dados que ", /* @__PURE__ */ React.createElement("b", null, "viu"), " ao ser treinada.")], ["Acur\xE1cia Teste", /* @__PURE__ */ React.createElement("span", null, "quanto acerta num conjunto separado (dados novos) de ", /* @__PURE__ */ React.createElement("b", null, "um \xFAnico hold-out"), ".")]],
              erradas: [
                /* @__PURE__ */ React.createElement("span", null, "escolher pela coluna de treino. O C tem 100% no treino e \xE9 o ", /* @__PURE__ */ React.createElement("b", null, "pior"), " no teste (68%)."),
                /* @__PURE__ */ React.createElement("span", null, "olhar as colunas separadas. O que mostra overfitting \xE9 a ", /* @__PURE__ */ React.createElement("b", null, "diferen\xE7a"), " entre elas, linha a linha: A ", K.gaps[0], ", B ", K.gaps[1], ", C ", K.gaps[2], " pontos."),
                /* @__PURE__ */ React.createElement("span", null, "esquecer que a coluna de teste vem de ", /* @__PURE__ */ React.createElement("b", null, "uma divis\xE3o s\xF3"), ". Com outra semente, esses n\xFAmeros mudariam.")
              ]
            }
          ) },
          { title: "O que o item pede", body: /* @__PURE__ */ React.createElement("p", null, "Explicar por que trocar o \xFAnico hold-out da Quest\xE3o 4 por K-Fold d\xE1 uma compara\xE7\xE3o mais segura entre as tr\xEAs profundidades.") },
          { title: "Um n\xFAmero por modelo contra k n\xFAmeros por modelo", body: /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("p", null, "No hold-out, cada modelo tem ", /* @__PURE__ */ React.createElement("b", null, "uma"), " acur\xE1cia de teste, de ", /* @__PURE__ */ React.createElement("b", null, "uma"), " divis\xE3o. A diferen\xE7a entre B (84%) e C (68%) poderia encolher ou crescer com outra semente: o hold-out tem alta variabilidade (slide 9)."), /* @__PURE__ */ React.createElement("p", null, "No K-Fold, cada profundidade \xE9 avaliada em k folds, todos os exemplos s\xE3o testados uma vez, e o resultado \xE9 m\xE9dia \xB1 desvio (slides 13 e 14). Comparar m\xE9dias de 5 folds \xE9 menos sujeito \xE0 sorte de uma divis\xE3o; e o desvio mostra qu\xE3o est\xE1vel cada modelo \xE9."), /* @__PURE__ */ React.createElement(Box, { kind: "extra" }, "para a compara\xE7\xE3o ser justa, os tr\xEAs modelos devem usar os ", /* @__PURE__ */ React.createElement("b", null, "mesmos"), " folds (mesma semente no ", /* @__PURE__ */ React.createElement("code", null, "KFold"), ").")) }
        ],
        answer: /* @__PURE__ */ React.createElement("span", null, "Porque o hold-out d\xE1 um \xFAnico n\xFAmero de teste por modelo, vindo de uma \xFAnica divis\xE3o; a diferen\xE7a entre os modelos pode ser s\xF3 sorte dessa divis\xE3o. O K-Fold avalia cada max_depth em k folds (todos os exemplos s\xE3o testados uma vez) e d\xE1 m\xE9dia e desvio padr\xE3o, ent\xE3o a compara\xE7\xE3o depende muito menos de como os dados foram separados e ainda mostra a estabilidade de cada modelo.")
      },
      {
        label: "b",
        prompt: "A = 70% (\xB11%), B = 84% (\xB13%), C = 68% (\xB19%). Qual escolher?",
        steps: [
          { title: "Como ler \u201C70% (\xB11%)\u201D", body: /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("p", null, "\xC9 ", /* @__PURE__ */ React.createElement("b", null, "m\xE9dia \xB1 desvio padr\xE3o"), " das 5 acur\xE1cias, uma por fold. O \xB1 diz o quanto o resultado ", /* @__PURE__ */ React.createElement("b", null, "variou de fold para fold"), "."), /* @__PURE__ */ React.createElement(Box, { kind: "warn", label: "Leitura errada comum 1" }, "achar que \xB11% \xE9 \u201Co erro do modelo\u201D. O erro do A \xE9 30% (100 \u2212 70); o \xB11% \xE9 a ", /* @__PURE__ */ React.createElement("b", null, "oscila\xE7\xE3o"), " desse resultado."), /* @__PURE__ */ React.createElement(Box, { kind: "warn", label: "Leitura errada comum 2" }, "pensar \u201Co C pode chegar a 77%, ent\xE3o pode ser o melhor\u201D. Pelo mesmo racioc\xEDnio ele pode cair a 59%. O \xB1 n\xE3o \xE9 uma promessa de valor alto."), /* @__PURE__ */ React.createElement(Box, { kind: "extra" }, "a lista n\xE3o diz se \xE9 o desvio amostral ou o populacional (o ", /* @__PURE__ */ React.createElement("code", null, "np.std"), " do slide 15 \xE9 populacional); para comparar modelos, tanto faz.")) },
          { title: "Faixas m\xE9dia \xB1 1 desvio", body: /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement(IntervalChart, { items: [{ name: "A", m: 70, s: 1, color: "#737373" }, { name: "B", m: 84, s: 3, color: "#059669" }, { name: "C", m: 68, s: 9, color: "#dc2626" }] }), /* @__PURE__ */ React.createElement(SimpleTable, { small: true, columns: [{ key: "m", label: "Modelo" }, { key: "d", label: "max_depth" }, { key: "f", label: "m\xE9dia \xB1 desvio" }, { key: "r", label: "faixa t\xEDpica" }], rows: ["A", "B", "C"].map((m, i) => ({ m, d: Q4[i][1], f: KF19[m][0] + "% \xB1 " + KF19[m][1] + "%", r: "de " + K.q19[m].lo + "% a " + K.q19[m].hi + "%" })) })) },
          { title: "A refer\xEAncia do slide (90%\xB110% ou 85%\xB12%)", body: /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("p", null, "90% \xB1 10% vai de ", 90 - 10, "% a ", 90 + 10, "%; 85% \xB1 2% vai de ", 85 - 2, "% a ", 85 + 2, "%. A m\xE9dia maior vem com uma oscila\xE7\xE3o t\xE3o grande que o \u201Cpior caso t\xEDpico\u201D (80%) fica abaixo do pior caso do outro (83%). Prefere-se o mais ", /* @__PURE__ */ React.createElement("b", null, "est\xE1vel"), " quando a diferen\xE7a de m\xE9dia \xE9 pequena diante da dispers\xE3o."), /* @__PURE__ */ React.createElement(Box, { kind: "extra" }, "o slide s\xF3 faz a pergunta (\xE9 o slide 29 no deck recebido; a lista diz slide 33). A resposta \u201Cprefira o est\xE1vel\u201D \xE9 a leitura usual, n\xE3o um texto do slide.")) },
          { title: "Aplicando aos tr\xEAs", body: /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("p", null, /* @__PURE__ */ React.createElement("b", null, "B"), " tem a maior m\xE9dia (84%) e, mesmo no pior caso t\xEDpico (", K.q19.B.lo, "%), fica acima do melhor caso t\xEDpico de A (", K.q19.A.hi, "%) e bem acima da m\xE9dia de C. Aqui n\xE3o h\xE1 o dilema do slide: B \xE9 melhor ", /* @__PURE__ */ React.createElement("b", null, "e"), " razoavelmente est\xE1vel."), /* @__PURE__ */ React.createElement("p", null, "A \xE9 o mais est\xE1vel (\xB11%), mas acerta pouco (\xE1rvore rasa, vi\xE9s alto). C oscila muito (\xB19%) e ainda tem a menor m\xE9dia.")) }
        ],
        answer: /* @__PURE__ */ React.createElement("span", null, "O modelo B (max_depth = 5): tem a maior m\xE9dia (84%) e desvio pequeno (\xB13%), ent\xE3o mesmo no pior caso t\xEDpico (81%) supera o melhor caso t\xEDpico de A (71%) e a m\xE9dia de C (68%). Seguindo o slide, entre m\xE9dia alta com muita oscila\xE7\xE3o e m\xE9dia um pouco menor est\xE1vel, prefere-se o est\xE1vel; aqui o B \xE9 ao mesmo tempo o melhor e est\xE1vel. A \xE9 est\xE1vel mas fraco; C \xE9 inst\xE1vel e fraco.")
      },
      {
        label: "c",
        prompt: "O desvio alto de C confirma o overfitting?",
        steps: [
          { title: "O que o item pede", body: /* @__PURE__ */ React.createElement("p", null, "Ligar o \xB19% do C (K-Fold) com o que a Quest\xE3o 4 mostrou (hold-out).") },
          { title: "As duas evid\xEAncias", body: /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement(SimpleTable, { small: true, columns: [{ key: "e", label: "Evid\xEAncia" }, { key: "v", label: "Modelo C" }, { key: "s", label: "O que indica" }], rows: [
            { e: "Quest\xE3o 4: treino \xD7 teste", v: "100% \xD7 68% (diferen\xE7a de " + K.gaps[2] + " pontos)", s: "decorou o treino: overfitting" },
            { e: "Quest\xE3o 19: K-Fold", v: "68% \xB1 9%", s: "o desempenho muda muito conforme os dados de treino: alta vari\xE2ncia" }
          ] }), /* @__PURE__ */ React.createElement("p", null, "Uma \xE1rvore de profundidade 15 se ajusta aos detalhes (e ao ru\xEDdo) do treino de cada fold. Treino diferente \u2192 \xE1rvore diferente \u2192 acerto diferente em cada fold. Por isso o desvio alto \xE9 ", /* @__PURE__ */ React.createElement("b", null, "coerente"), " com o overfitting.")) },
          { title: "Cuidado com a palavra \u201Cconfirma\u201D", body: /* @__PURE__ */ React.createElement(Box, { kind: "warn" }, "desvio alto sozinho n\xE3o prova overfitting (pode vir de folds pequenos ou de dados muito heterog\xEAneos). Quem prova o overfitting \xE9 a diferen\xE7a treino \xD7 teste; o desvio alto \xE9 o ", /* @__PURE__ */ React.createElement("b", null, "sintoma de alta vari\xE2ncia"), " que acompanha esse overfitting.") }
        ],
        answer: /* @__PURE__ */ React.createElement("span", null, "Sim, \xE9 coerente. Na Quest\xE3o 4, o C tinha 100% no treino e 68% no teste (32 pontos de diferen\xE7a: overfitting). O \xB19% no K-Fold mostra que o resultado dele muda muito de um fold para outro: a \xE1rvore profunda se ajusta ao treino de cada fold, o que \xE9 a alta vari\xE2ncia t\xEDpica do overfitting. O desvio sozinho n\xE3o prova overfitting; junto com a diferen\xE7a treino \xD7 teste, refor\xE7a o diagn\xF3stico.")
      }
    ]
  },
  // ---------------------------------------------------------------- Q20
  {
    num: 20,
    title: "Leave-one-out no dataset de 8 e-mails",
    statement: /* @__PURE__ */ React.createElement("span", null, "Retome o dataset de 8 exemplos de Spam (Quest\xE3o 1). ", /* @__PURE__ */ React.createElement("b", null, "a)"), " Esse dataset \xE9 um bom candidato para Leave-One-Out? Justifique. ", /* @__PURE__ */ React.createElement("b", null, "b)"), " Quantas itera\xE7\xF5es de treino a \xC1rvore de Decis\xE3o precisaria rodar nesse caso? Em cada itera\xE7\xE3o, quantos exemplos s\xE3o usados para treino e quantos para teste? ", /* @__PURE__ */ React.createElement("b", null, "c)"), " Cite uma desvantagem de usar LOO se esse dataset tivesse 100.000 exemplos em vez de 8."),
    data: spamTable(),
    parts: [
      {
        label: "a",
        prompt: "\xC9 um bom candidato para LOO?",
        steps: [
          { title: "Como ler esta tabela", body: /* @__PURE__ */ React.createElement("p", null, "\xC9 a mesma tabela da Quest\xE3o 16: ", /* @__PURE__ */ React.createElement("b", null, "cada linha \xE9 um e-mail"), ", as tr\xEAs primeiras colunas s\xE3o atributos e \u201CSpam\u201D \xE9 o r\xF3tulo. Para o LOO, importa contar as linhas: N = ", K.N, ".") },
          { title: "O que o slide diz", body: /* @__PURE__ */ React.createElement("p", null, "Slide 17: o LOO \u201Cusa quase todos os dados para treino\u201D, tem \u201Calto custo computacional e alta vari\xE2ncia\u201D e a \u201C\xF3tima aplica\xE7\xE3o\u201D \xE9 em ", /* @__PURE__ */ React.createElement("b", null, "datasets muito pequenos"), ". Com 8 exemplos, o custo \xE9 desprez\xEDvel (8 \xE1rvores) e cada \xE1rvore treina com 7 dos 8 e-mails.") },
          { title: "As ressalvas (o que a conta mostra)", body: /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("p", null, "Cada teste tem 1 e-mail: cada itera\xE7\xE3o d\xE1 0% ou 100%. A acur\xE1cia final \xE9 acertos \xF7 8, ent\xE3o s\xF3 anda de ", /* @__PURE__ */ React.createElement("b", null, fmt(K.q20.passo), " em ", fmt(K.q20.passo), " pontos"), "."), /* @__PURE__ */ React.createElement("p", null, "O par em conflito (e-mails ", K.conflitos[0][1].map((x) => x[0]).join(" e "), ") tem os mesmos atributos e r\xF3tulos diferentes: quando um deles \xE9 o teste, o outro est\xE1 no treino e a \xE1rvore responde o r\xF3tulo do outro. Os dois erram sempre, ent\xE3o a acur\xE1cia do LOO aqui ", /* @__PURE__ */ React.createElement("b", null, "nunca passa de ", fmt(K.q20.maxLOO), "%"), " (complemento).")) }
        ],
        answer: /* @__PURE__ */ React.createElement("span", null, "Sim. O slide 17 indica o LOO justamente para datasets muito pequenos: com 8 e-mails o custo \xE9 desprez\xEDvel (8 treinos) e cada \xE1rvore treina com 7 dos 8. A ressalva \xE9 a alta vari\xE2ncia: cada teste tem 1 exemplo (0% ou 100%) e a acur\xE1cia final s\xF3 varia de 12,5 em 12,5 pontos.")
      },
      {
        label: "b",
        prompt: "Quantas itera\xE7\xF5es? Quantos exemplos de treino e de teste em cada uma?",
        steps: [
          { title: "A conta", body: /* @__PURE__ */ React.createElement(Fonte, { formulas: ["itera\xE7\xF5es = N = 8;   em cada uma: treino = N \u2212 1 = 7, teste = 1"], rows: [
            ["N", K.N, "ant", "Quest\xE3o 1: 8 e-mails"],
            ["k", "N = 8", "slide", "slide 16: no LOO, k \xE9 igual ao n\xFAmero total de dados"],
            ["itera\xE7\xF5es", K.q20.iter, "agora", "uma por e-mail deixado de fora"],
            ["treino / teste", K.q20.train + " / " + K.q20.test, "agora", "8 \u2212 1 e 1"]
          ] }) }
        ],
        answer: /* @__PURE__ */ React.createElement("span", null, "8 itera\xE7\xF5es (k = N = 8). Em cada uma, a \xE1rvore treina com 7 e-mails e \xE9 testada no 1 que ficou de fora; cada e-mail \xE9 o teste exatamente uma vez.")
      },
      {
        label: "c",
        prompt: "Uma desvantagem com 100.000 exemplos.",
        steps: [
          { title: "A conta do custo", body: /* @__PURE__ */ React.createElement(Fonte, { formulas: ["LOO: 100.000 treinos;   K-Fold com k = 5: 5 treinos;   100.000 / 5 = 20.000 vezes mais"], rows: [
            ["N", "100.000", "enun", "\u201C100.000 exemplos\u201D"],
            ["treinos no LOO", "100.000", "slide", "k = N"],
            ["treinos no K-Fold (k = 5)", 5, "slide", "slide 14: k = 5 ou 10"],
            ["raz\xE3o", fmt(K.q20.vsK5), "agora", "100.000 / 5"]
          ] }) },
          { title: "E o ganho \xE9 quase nenhum", body: /* @__PURE__ */ React.createElement("p", null, "Com tanto dado, o K-Fold j\xE1 treina com 80% de 100.000; o LOO s\xF3 acrescentaria um pouco de treino em cada itera\xE7\xE3o, ao pre\xE7o de 100.000 \xE1rvores. Al\xE9m disso, cada teste segue com 1 exemplo (alta vari\xE2ncia, slide 17).") }
        ],
        answer: /* @__PURE__ */ React.createElement("span", null, "O custo computacional: seriam 100.000 \xE1rvores treinadas (uma por exemplo), contra 5 num K-Fold com k = 5, cerca de 20.000 vezes mais trabalho, sem ganho real de qualidade da estimativa.")
      }
    ]
  },
  // ---------------------------------------------------------------- Q21
  {
    num: 21,
    title: "Tabela vi\xE9s, vari\xE2ncia e custo",
    statement: /* @__PURE__ */ React.createElement("span", null, "Quest\xE3o 21 \u2014 Tabela de compara\xE7\xE3o: vi\xE9s, vari\xE2ncia e custo (slide 20). ", /* @__PURE__ */ React.createElement("b", null, "a)"), " Uma \xE1rvore de decis\xE3o bem profunda (", /* @__PURE__ */ React.createElement("code", null, "max_depth"), " alto) j\xE1 tem naturalmente alta vari\xE2ncia (Quest\xE3o 13). Se voc\xEA validar esse modelo com Hold-out, o que acontece com a vari\xE2ncia total da sua estimativa de desempenho? E se validar com K-Fold? ", /* @__PURE__ */ React.createElement("b", null, "b)"), " Por que o LOO tem alta vari\xE2ncia mesmo tendo baixo vi\xE9s? (Dica: pense em qu\xE3o parecidos s\xE3o os conjuntos de treino entre as itera\xE7\xF5es.) ", /* @__PURE__ */ React.createElement("b", null, "c)"), " Para uma \xE1rvore rasa (", /* @__PURE__ */ React.createElement("code", null, "max_depth=2"), ", alto vi\xE9s), qual dessas tr\xEAs estrat\xE9gias de valida\xE7\xE3o voc\xEA recomendaria e por qu\xEA?"),
    data: v21Table,
    overview: /* @__PURE__ */ React.createElement(Box, { kind: "warn", label: "Antes de tudo" }, "esta quest\xE3o usa \u201Cvari\xE2ncia\u201D em ", /* @__PURE__ */ React.createElement("b", null, "dois sentidos"), ": a vari\xE2ncia do ", /* @__PURE__ */ React.createElement("b", null, "modelo"), " (a \xE1rvore profunda) e a vari\xE2ncia da ", /* @__PURE__ */ React.createElement("b", null, "estimativa"), " (a tabela). Separar os dois \xE9 metade da resposta."),
    parts: [
      {
        label: "a",
        prompt: "\xC1rvore profunda validada com Hold-out: o que acontece com a vari\xE2ncia da estimativa? E com K-Fold?",
        steps: [
          { title: "Como ler esta tabela", body: /* @__PURE__ */ React.createElement(
            ReadTable,
            {
              table: v21Table,
              linha: /* @__PURE__ */ React.createElement("span", null, "cada linha \xE9 ", /* @__PURE__ */ React.createElement("b", null, "um m\xE9todo de valida\xE7\xE3o"), " (um jeito de medir o desempenho), n\xE3o um modelo. A tabela diz como \xE9 o ", /* @__PURE__ */ React.createElement("b", null, "n\xFAmero"), " que cada m\xE9todo entrega."),
              cols: [
                ["Vi\xE9s", "o quanto a estimativa tende a errar sempre para o mesmo lado. Treinar com menos dados deixa a estimativa pessimista (o hold-out treina com 70%; o K-Fold com 80% se k = 5; o LOO com quase tudo) (intui\xE7\xE3o: complemento da nota 04)."],
                ["Vari\xE2ncia", "o quanto o n\xFAmero reportado muda se voc\xEA refizer a divis\xE3o com outra semente."],
                ["Custo", "quantos modelos \xE9 preciso treinar: 1 no hold-out, k no K-Fold, N no LOO."]
              ],
              erradas: [
                /* @__PURE__ */ React.createElement("span", null, "ler \u201CVari\xE2ncia: Alto\u201D do hold-out como \u201Co modelo tem alta vari\xE2ncia\u201D. \xC9 a ", /* @__PURE__ */ React.createElement("b", null, "medi\xE7\xE3o"), " que oscila, n\xE3o a \xE1rvore. A \xE1rvore profunda ter alta vari\xE2ncia \xE9 outra coisa (Aula 07, Quest\xE3o 13)."),
                /* @__PURE__ */ React.createElement("span", null, "ler \u201CAlto\u201D como bom. Nas tr\xEAs colunas, ", /* @__PURE__ */ React.createElement("b", null, "baixo \xE9 melhor"), "."),
                /* @__PURE__ */ React.createElement("span", null, "concluir que o LOO \xE9 o melhor porque tem vi\xE9s baixo. Ele perde em vari\xE2ncia e em custo: a tabela \xE9 um trade-off, n\xE3o um ranking.")
              ]
            }
          ) },
          { title: "O que o item pede", body: /* @__PURE__ */ React.createElement("p", null, "Juntar as duas vari\xE2ncias: a \xE1rvore profunda j\xE1 \xE9 inst\xE1vel; o que cada m\xE9todo de valida\xE7\xE3o faz com essa instabilidade na hora de medir?") },
          { title: "Hold-out: as duas oscila\xE7\xF5es se somam", body: /* @__PURE__ */ React.createElement("p", null, "A \xE1rvore profunda muda muito com os dados de treino; o hold-out mede com ", /* @__PURE__ */ React.createElement("b", null, "uma divis\xE3o s\xF3"), ", que j\xE1 oscila por si (vari\xE2ncia alta na tabela). A estimativa fica muito inst\xE1vel: outra semente d\xE1 outra \xE1rvore ", /* @__PURE__ */ React.createElement("b", null, "e"), " outro teste. \xC9 o que a Quest\xE3o 16 mostrou.") },
          { title: "K-Fold: a m\xE9dia amortece a medi\xE7\xE3o", body: /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("p", null, "O K-Fold tira a m\xE9dia de k estimativas, ent\xE3o o ", /* @__PURE__ */ React.createElement("b", null, "n\xFAmero reportado"), " oscila menos (vari\xE2ncia m\xE9dia na tabela). Ele n\xE3o deixa a \xE1rvore menos inst\xE1vel: essa instabilidade aparece no ", /* @__PURE__ */ React.createElement("b", null, "desvio entre folds"), " (o \xB19% do modelo C da Quest\xE3o 19), que agora fica vis\xEDvel em vez de escondida.")) }
        ],
        answer: /* @__PURE__ */ React.createElement("span", null, "Com hold-out, a vari\xE2ncia da estimativa fica muito alta: a instabilidade do modelo (\xE1rvore profunda) soma-se \xE0 de medir com uma \xFAnica divis\xE3o, e o resultado muda muito de semente para semente. Com K-Fold, a m\xE9dia dos k folds reduz a vari\xE2ncia da estimativa; a instabilidade do modelo continua, mas aparece no desvio padr\xE3o entre folds em vez de distorcer um \xFAnico n\xFAmero.")
      },
      {
        label: "b",
        prompt: "Por que o LOO tem alta vari\xE2ncia mesmo com baixo vi\xE9s?",
        steps: [
          { title: "Vi\xE9s baixo: treina com quase tudo", body: /* @__PURE__ */ React.createElement("p", null, "Cada \xE1rvore do LOO treina com N \u2212 1 exemplos, quase o dataset inteiro: a estimativa quase n\xE3o \xE9 pessimista (vi\xE9s baixo, slide 17).") },
          { title: "A dica: os treinos s\xE3o quase iguais", body: /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("p", null, "Entre duas itera\xE7\xF5es, os conjuntos de treino diferem em s\xF3 2 exemplos: compartilham N \u2212 2 dos N \u2212 1. Com os 8 e-mails, ", K.N - 2, " de ", K.N - 1, " (", pc(K.q20.comum), "); com 1.000 exemplos, 998 de 999."), /* @__PURE__ */ React.createElement("p", null, "Os N modelos s\xE3o quase o mesmo modelo, e erram de forma muito parecida. Tirar a m\xE9dia de N n\xFAmeros muito parecidos (correlacionados) reduz pouco a oscila\xE7\xE3o: a m\xE9dia herda a instabilidade daquele modelo (complemento)."), /* @__PURE__ */ React.createElement("p", null, "E cada teste tem 1 exemplo s\xF3: cada itera\xE7\xE3o d\xE1 0% ou 100%.")) }
        ],
        answer: /* @__PURE__ */ React.createElement("span", null, "Porque, embora cada \xE1rvore treine com quase todos os dados (vi\xE9s baixo), os N conjuntos de treino s\xE3o praticamente id\xEAnticos (dois deles diferem em s\xF3 2 exemplos). Os N modelos ficam quase iguais e com erros correlacionados, ent\xE3o a m\xE9dia n\xE3o \u201Ccancela\u201D a oscila\xE7\xE3o; al\xE9m disso, cada teste tem um \xFAnico exemplo (acerta ou erra). Por isso o slide classifica o LOO com vari\xE2ncia alta.")
      },
      {
        label: "c",
        prompt: "\xC1rvore rasa (max_depth = 2, alto vi\xE9s): qual estrat\xE9gia recomendar?",
        steps: [
          { title: "Pensar no modelo antes da tabela", body: /* @__PURE__ */ React.createElement("p", null, "A \xE1rvore rasa \xE9 ", /* @__PURE__ */ React.createElement("b", null, "est\xE1vel"), " (baixa vari\xE2ncia do modelo): trocar alguns exemplos quase n\xE3o muda as 2 perguntas dela. O que se quer \xE9 medir bem o desempenho com custo razo\xE1vel.") },
          { title: "Passando pela tabela", body: /* @__PURE__ */ React.createElement(SimpleTable, { small: true, columns: [{ key: "m", label: "M\xE9todo" }, { key: "o", label: "Para a \xE1rvore rasa" }], rows: [
            { m: "Hold-out", o: "barato, mas a estimativa de uma divis\xE3o s\xF3 ainda oscila (vari\xE2ncia alta)." },
            { m: "K-Fold", o: "vi\xE9s baixo, vari\xE2ncia m\xE9dia, custo m\xE9dio (k = 5 \xE1rvores pequenas e r\xE1pidas): o melhor equil\xEDbrio." },
            { m: "LOO", o: "N \xE1rvores para quase nenhum ganho, j\xE1 que o modelo \xE9 est\xE1vel e o K-Fold j\xE1 treina com 80%." }
          ] }) }
        ],
        answer: /* @__PURE__ */ React.createElement("span", null, "K-Fold (k = 5 ou 10). A \xE1rvore rasa \xE9 est\xE1vel e barata de treinar, ent\xE3o o K-Fold entrega uma estimativa com vi\xE9s baixo e vari\xE2ncia m\xE9dia por um custo pequeno. O LOO custaria N treinos sem ganho real, e o hold-out \xFAnico ainda depende de uma s\xF3 divis\xE3o.")
      }
    ]
  },
  // ---------------------------------------------------------------- Q22
  {
    num: 22,
    title: "Estratificar uma regress\xE3o (sal\xE1rio \xD7 experi\xEAncia)",
    statement: /* @__PURE__ */ React.createElement("span", null, "Retome o dataset de sal\xE1rio x experi\xEAncia da Quest\xE3o 5 e responda. ", /* @__PURE__ */ React.createElement("b", null, "a)"), " Por que ", /* @__PURE__ */ React.createElement("code", null, "stratify=y"), " n\xE3o funcionaria diretamente para validar essa \xE1rvore de regress\xE3o? ", /* @__PURE__ */ React.createElement("b", null, "b)"), " Se os valores de sal\xE1rio fossem muito assim\xE9tricos (poucos sal\xE1rios muito altos), como voc\xEA adaptaria a estratifica\xE7\xE3o? ", /* @__PURE__ */ React.createElement("b", null, "c)"), " Qual m\xE9trica de avalia\xE7\xE3o voc\xEA usaria no lugar de acur\xE1cia para essa \xE1rvore de regress\xE3o?"),
    data: salTable,
    parts: [
      {
        label: "a",
        prompt: "Por que stratify=y n\xE3o funciona direto?",
        steps: [
          { title: "Como ler esta tabela (Quest\xE3o 5)", body: /* @__PURE__ */ React.createElement(
            ReadTable,
            {
              table: salTable,
              linha: /* @__PURE__ */ React.createElement("span", null, "cada linha \xE9 ", /* @__PURE__ */ React.createElement("b", null, "uma pessoa"), "."),
              cols: [["Experi\xEAncia", "o atributo (anos de experi\xEAncia)."], ["Sal\xE1rio", "o alvo y, em mil reais. \xC9 um n\xFAmero cont\xEDnuo, n\xE3o uma classe."]],
              erradas: [/* @__PURE__ */ React.createElement("span", null, "tratar cada sal\xE1rio como uma \u201Cclasse\u201D. 30, 35, 40\u2026 s\xE3o valores numa escala cont\xEDnua; n\xE3o h\xE1 categorias."), /* @__PURE__ */ React.createElement("span", null, "ler \u201C30\u201D como 30 reais. A Quest\xE3o 5 diz que o sal\xE1rio est\xE1 em ", /* @__PURE__ */ React.createElement("b", null, "mil reais"), ".")]
            }
          ) },
          { title: "O que o stratify precisa", body: /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("p", null, "Estratificar = manter a mesma propor\xE7\xE3o de cada ", /* @__PURE__ */ React.createElement("b", null, "classe"), " no treino e no teste (slide 8). Para isso, cada classe precisa ter v\xE1rios exemplos para repartir."), /* @__PURE__ */ React.createElement("p", null, "Aqui os 6 sal\xE1rios s\xE3o todos diferentes: seriam 6 \u201Cclasses\u201D de ", /* @__PURE__ */ React.createElement("b", null, "1 exemplo cada"), ", imposs\xEDveis de repartir. Slide 21: \u201Cy \xE9 um valor cont\xEDnuo, n\xE3o uma classe; n\xE3o existe a classe 3.7\u201D."), /* @__PURE__ */ React.createElement(Box, { kind: "extra" }, "na pr\xE1tica, o sklearn recusa: d\xE1 erro avisando que a classe menos populosa tem s\xF3 1 membro.")) }
        ],
        answer: /* @__PURE__ */ React.createElement("span", null, "Porque stratify=y sup\xF5e que y \xE9 uma classe com v\xE1rios exemplos por categoria. O sal\xE1rio \xE9 cont\xEDnuo: cada valor aparece uma vez (6 \u201Cclasses\u201D de 1 exemplo), ent\xE3o n\xE3o h\xE1 propor\xE7\xE3o de classes para preservar (slide 21: \u201Cn\xE3o existe a classe 3.7\u201D).")
      },
      {
        label: "b",
        prompt: "Sal\xE1rios muito assim\xE9tricos: como adaptar a estratifica\xE7\xE3o?",
        steps: [
          { title: "A t\xE9cnica do slide 22: faixas (bins)", body: /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("p", null, "Agrupa-se y em faixas com ", /* @__PURE__ */ React.createElement("code", null, "pd.cut"), " e estratifica-se pelas faixas (slide 22):"), /* @__PURE__ */ React.createElement(Code, null, "y_bins = pd.cut(y, bins=5, labels=False)\ntrain_test_split(X, y, test_size=0.2, stratify=y_bins, random_state=42)")) },
          { title: "Fazendo com os 6 sal\xE1rios (aten\xE7\xE3o ao n\xFAmero de faixas)", body: /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("p", null, /* @__PURE__ */ React.createElement("code", null, "pd.cut"), " divide a amplitude (30 a 80, ou seja, 50) em faixas de mesma largura (a borda esquerda \xE9 afastada em 0,1% da amplitude, comportamento do pandas, complemento):"), /* @__PURE__ */ React.createElement(SimpleTable, { small: true, columns: [{ key: "b", label: "bins" }, { key: "e", label: "bordas" }, { key: "c", label: "pessoas por faixa" }], rows: [
            { b: 5, e: K.q22.b5.edges.map((x) => fmt(x, 2)).join(" | "), c: K.q22.b5.cont.join(", ") + " (faixas vazias e uma com 1 pessoa: o stratify volta a falhar)" },
            { b: 2, e: K.q22.b2.edges.map((x) => fmt(x, 2)).join(" | "), c: K.q22.b2.cont.join(", ") + " (sal\xE1rios 30, 35, 40 e 70, 75, 80: funciona)" }
          ] }), /* @__PURE__ */ React.createElement("p", null, "Com pouqu\xEDssimos dados, use ", /* @__PURE__ */ React.createElement("b", null, "poucas faixas"), ". Com sal\xE1rios assim\xE9tricos (muitos baixos, poucos altos), faixas de mesma largura deixam as faixas de cima quase vazias; uma alternativa \xE9 cortar por ", /* @__PURE__ */ React.createElement("b", null, "quantis"), " (", /* @__PURE__ */ React.createElement("code", null, "pd.qcut"), ", faixas com o mesmo n\xFAmero de pessoas, complemento), garantindo que os sal\xE1rios altos apare\xE7am no treino e no teste.")) }
        ],
        answer: /* @__PURE__ */ React.createElement("span", null, "Discretizando o sal\xE1rio em faixas (bins) com pd.cut e usando as faixas como stratify (slide 22), para que os poucos sal\xE1rios altos fiquem representados no treino e no teste. \xC9 preciso escolher poucas faixas para que cada uma tenha pelo menos 2 exemplos (com 6 pessoas, 2 faixas funcionam; 5 deixam faixas vazias); com assimetria forte, faixas por quantis (pd.qcut) equilibram melhor.")
      },
      {
        label: "c",
        prompt: "Que m\xE9trica usar no lugar da acur\xE1cia?",
        steps: [
          { title: "O que o slide diz", body: /* @__PURE__ */ React.createElement("p", null, "Slide 21: em regress\xE3o, \u201Cem vez de acur\xE1cia, usamos ", /* @__PURE__ */ React.createElement("b", null, "RMSE, MAE ou R\xB2"), "\u201D. Acur\xE1cia n\xE3o faz sentido: prever 39 para um sal\xE1rio de 40 \xE9 quase certo, mas contaria como \u201Cerro\u201D.") },
          { title: "Como fica a conta (exemplo com a divis\xE3o da Quest\xE3o 5)", body: /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("p", null, "A divis\xE3o Experi\xEAncia \u2264 3 prev\xEA a m\xE9dia de cada grupo: ", fmt(K.q22.m1), " e ", fmt(K.q22.m2), ". Erros: ", K.q22.err.map((e) => fmt(e)).join(", "), "."), /* @__PURE__ */ React.createElement(Fonte, { formulas: ["MAE = m\xE9dia de |erro| = 20/6 \u2248 " + fmt(K.q22.mae, 2) + " mil;   RMSE = \u221A(\u03A3 erro\xB2 / 6) = \u221A(" + fmt(K.q22.sse) + "/6) \u2248 " + fmt(K.q22.rmse, 2) + " mil"], rows: [
            ["m\xE9dias das folhas", fmt(K.q22.m1) + " e " + fmt(K.q22.m2), "ant", "Quest\xE3o 5(a)"],
            ["\u03A3 erro\xB2", fmt(K.q22.sse), "ant", "Quest\xE3o 5(b)"],
            ["MAE", fmt(K.q22.mae, 2) + " mil", "agora", "(5 + 0 + 5 + 5 + 0 + 5)/6"],
            ["RMSE", fmt(K.q22.rmse, 2) + " mil", "agora", "\u221A(100/6)"]
          ] }), /* @__PURE__ */ React.createElement(Box, { kind: "warn" }, "esses valores s\xE3o sobre os pr\xF3prios dados de treino. Na valida\xE7\xE3o, a mesma conta \xE9 feita com os exemplos de teste (ou de cada fold), que a \xE1rvore n\xE3o viu.")) }
        ],
        answer: /* @__PURE__ */ React.createElement("span", null, "Uma m\xE9trica de regress\xE3o: RMSE ou MAE (ou R\xB2), como no slide 21. Elas medem o tamanho do erro na mesma unidade do sal\xE1rio (mil reais), por exemplo MAE \u2248 3,33 mil e RMSE \u2248 4,08 mil para a divis\xE3o da Quest\xE3o 5 nos dados de treino.")
      }
    ]
  },
  // ---------------------------------------------------------------- Q23
  {
    num: 23,
    title: "Prever chuva com 3 anos de dados di\xE1rios",
    statement: /* @__PURE__ */ React.createElement("span", null, "Uma empresa quer usar uma \xE1rvore de decis\xE3o para prever se vai chover amanh\xE3 (Sim/N\xE3o), com dados di\xE1rios dos \xFAltimos 3 anos. ", /* @__PURE__ */ React.createElement("b", null, "a)"), " Por que embaralhar os dados antes de um K-Fold tradicional seria um erro grave nesse cen\xE1rio? Qual o nome desse problema? ", /* @__PURE__ */ React.createElement("b", null, "b)"), " Explique a diferen\xE7a entre Hold-out temporal e TimeSeriesSplit para validar essa \xE1rvore. ", /* @__PURE__ */ React.createElement("b", null, "c)"), " No TimeSeriesSplit, o conjunto de treino cresce a cada fold. Isso muda o comportamento da \xE1rvore treinada de um fold para o outro (ex.: profundidade necess\xE1ria, overfitting)? Comente."),
    overview: /* @__PURE__ */ React.createElement(Box, { kind: "conn", label: "Vis\xE3o geral" }, "3 anos de dias = ", K.q23.D, " dias (sem contar ano bissexto, complemento). Os n\xFAmeros abaixo usam esse total."),
    parts: [
      {
        label: "a",
        prompt: "Por que embaralhar antes do K-Fold \xE9 um erro grave? Nome do problema?",
        steps: [
          { title: "O que acontece ao embaralhar", body: /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("p", null, "O K-Fold tradicional embaralha e sorteia os folds (slide 24). Dias de ", /* @__PURE__ */ React.createElement("b", null, "depois"), " v\xE3o para o treino e dias de ", /* @__PURE__ */ React.createElement("b", null, "antes"), " para o teste: a \xE1rvore aprende com o futuro para \u201Cprever\u201D o passado."), /* @__PURE__ */ React.createElement("p", null, "Al\xE9m disso, dias vizinhos s\xE3o parecidos (chuva costuma vir em sequ\xEAncia). Se ontem e amanh\xE3 est\xE3o no treino, prever hoje fica f\xE1cil demais: o resultado sai otimista e n\xE3o vale para prever amanh\xE3 de verdade.")) },
          { title: "O nome", body: /* @__PURE__ */ React.createElement("p", null, /* @__PURE__ */ React.createElement("b", null, "Vazamento temporal (look-ahead bias)"), ", slide 24. Regra de ouro: ", /* @__PURE__ */ React.createElement("b", null, "treino no passado, teste no futuro"), ".") }
        ],
        answer: /* @__PURE__ */ React.createElement("span", null, "Porque embaralhar mistura o tempo: dias futuros entram no treino e dias passados no teste, e dias vizinhos (muito parecidos) ficam dos dois lados. A \xE1rvore \u201Caprende com o futuro\u201D e a avalia\xE7\xE3o fica otimista. O problema \xE9 o vazamento temporal (look-ahead bias); a regra \xE9 treinar no passado e testar no futuro.")
      },
      {
        label: "b",
        prompt: "Diferen\xE7a entre Hold-out temporal e TimeSeriesSplit.",
        steps: [
          { title: "Hold-out temporal (slide 25)", body: /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("p", null, "Um \xFAnico corte no tempo: o come\xE7o \xE9 treino, o final \xE9 teste, sem embaralhar. Com 80/20 (complemento): os primeiros ", /* @__PURE__ */ React.createElement("b", null, K.q23.hoTrain), " dias treinam e os \xFAltimos ", /* @__PURE__ */ React.createElement("b", null, K.q23.hoTest), " testam."), /* @__PURE__ */ React.createElement("p", null, "Problema do slide: \xE9 uma divis\xE3o s\xF3, ent\xE3o pode enganar (o \xFAltimo per\xEDodo pode ter sido at\xEDpico).")) },
          { title: "TimeSeriesSplit (slides 26 e 27)", body: /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("p", null, "V\xE1rios cortes: cada fold treina com ", /* @__PURE__ */ React.createElement("b", null, "tudo at\xE9 um ponto"), " e testa no ", /* @__PURE__ */ React.createElement("b", null, "bloco seguinte"), "; o treino cresce (walk-forward). Com ", /* @__PURE__ */ React.createElement("code", null, "n_splits=5"), " e ", K.q23.D, " dias, o sklearn faz blocos de teste de ", K.q23.tss[0].test, " dias (regra: ", K.q23.D, " \xF7 6, arredondado para baixo, complemento):"), /* @__PURE__ */ React.createElement(TSSDiagram, { N: K.q23.D, s: 5 }), /* @__PURE__ */ React.createElement(SimpleTable, { small: true, columns: [{ key: "f", label: "fold" }, { key: "t", label: "treino (dias)" }, { key: "e", label: "teste (dias)" }], rows: K.q23.tss.map((f, i) => ({ f: i + 1, t: "1 a " + f.train + " (" + f.train + ")", e: f.train + 1 + " a " + (f.train + f.test) + " (" + f.test + ")" })) })) }
        ],
        answer: /* @__PURE__ */ React.createElement("span", null, "O hold-out temporal faz um \xFAnico corte: treina com o per\xEDodo mais antigo e testa no mais recente (uma estimativa s\xF3, que pode enganar). O TimeSeriesSplit repete isso em v\xE1rios folds: cada um treina com tudo at\xE9 um ponto e testa no bloco seguinte, com o treino crescendo (walk-forward). Em ambos o teste \xE9 sempre posterior ao treino; o TimeSeriesSplit d\xE1 v\xE1rias medidas (m\xE9dia e desvio) em vez de uma.")
      },
      {
        label: "c",
        prompt: "O treino crescer muda o comportamento da \xE1rvore de um fold para outro?",
        steps: [
          { title: "O primeiro fold \xE9 curto", body: /* @__PURE__ */ React.createElement("p", null, "No fold 1 a \xE1rvore treina com ", K.q23.tss[0].train, " dias, cerca de ", /* @__PURE__ */ React.createElement("b", null, fmt(K.q23.meses1, 1), " meses"), ": talvez s\xF3 uma esta\xE7\xE3o do ano. Ela pode nunca ter visto um per\xEDodo chuvoso e errar muito no bloco seguinte. No fold 5, com ", K.q23.tss[4].train, " dias (2,5 anos), j\xE1 viu v\xE1rias esta\xE7\xF5es.") },
          { title: "Profundidade e overfitting mudam junto", body: /* @__PURE__ */ React.createElement("p", null, "Com poucos dados, a mesma ", /* @__PURE__ */ React.createElement("code", null, "max_depth"), " tem mais chance de decorar o treino (overfitting); com mais dados, a \xE1rvore pode ser mais profunda sem decorar, porque cada folha tem mais exemplos. Ent\xE3o a profundidade ideal tende a crescer com o treino, e as \xE1rvores dos folds iniciais e finais podem ser bem diferentes.") },
          { title: "Consequ\xEAncia para a leitura dos resultados", body: /* @__PURE__ */ React.createElement("p", null, "Os folds n\xE3o s\xE3o \u201Ciguais\u201D: \xE9 comum o erro cair nos \xFAltimos folds (mais dados), ou subir se o clima mudar. Vale olhar o resultado fold a fold, e n\xE3o s\xF3 a m\xE9dia.") }
        ],
        answer: /* @__PURE__ */ React.createElement("span", null, "Sim. Nos primeiros folds a \xE1rvore treina com pouco hist\xF3rico (cerca de 6 meses no fold 1), pode n\xE3o ter visto todas as esta\xE7\xF5es e tende a errar mais ou a sofrer overfitting com a mesma profundidade. Conforme o treino cresce, ela v\xEA mais padr\xF5es, pode usar mais profundidade sem decorar e costuma ficar mais est\xE1vel. Por isso os resultados variam de fold para fold e devem ser lidos um a um, n\xE3o s\xF3 pela m\xE9dia.")
      }
    ]
  },
  // ---------------------------------------------------------------- Q24
  {
    num: 24,
    title: "Qual estrat\xE9gia de valida\xE7\xE3o em cada cen\xE1rio",
    statement: /* @__PURE__ */ React.createElement("span", null, "Para cada cen\xE1rio abaixo, indique qual estrat\xE9gia de valida\xE7\xE3o (dentre Hold-out, Hold-out estratificado, K-Fold, LOO, Hold-out temporal/TimeSeriesSplit) voc\xEA usaria para validar uma \xC1rvore de Decis\xE3o, e justifique em uma frase: ", /* @__PURE__ */ React.createElement("b", null, "a)"), " Classificar e-mails como spam/n\xE3o-spam, com apenas 8 exemplos rotulados manualmente (como o dataset da Quest\xE3o 1). ", /* @__PURE__ */ React.createElement("b", null, "b)"), " Prever aprova\xE7\xE3o de cr\xE9dito (Quest\xE3o 3 da lista anterior), com 50.000 clientes e apenas 2% de inadimplentes. ", /* @__PURE__ */ React.createElement("b", null, "c)"), " Prever se uma pessoa vai ao parque (Quest\xE3o 10), com 10.000 exemplos coletados dia ap\xF3s dia ao longo de um ano. ", /* @__PURE__ */ React.createElement("b", null, "d)"), " Prever a classe de uma flor no dataset Iris, com 150 exemplos balanceados entre as 3 classes."),
    data: q28Table,
    overview: /* @__PURE__ */ React.createElement(Box, { kind: "conn", label: "Como resolver" }, "para cada cen\xE1rio, fa\xE7a tr\xEAs perguntas na ordem: (1) os dados t\xEAm ", /* @__PURE__ */ React.createElement("b", null, "ordem no tempo"), "? (2) as classes s\xE3o ", /* @__PURE__ */ React.createElement("b", null, "desbalanceadas"), "? (3) o dataset \xE9 ", /* @__PURE__ */ React.createElement("b", null, "muito pequeno"), " ou muito grande? A primeira que der \u201Csim\u201D decide. \xC9 a tabela do slide 28."),
    parts: [
      {
        label: "a",
        prompt: "8 e-mails rotulados \xE0 m\xE3o.",
        steps: [
          { title: "Como ler esta tabela (slide 28)", body: /* @__PURE__ */ React.createElement(
            ReadTable,
            {
              table: q28Table,
              linha: /* @__PURE__ */ React.createElement("span", null, "cada linha \xE9 ", /* @__PURE__ */ React.createElement("b", null, "um tipo de situa\xE7\xE3o"), "; a coluna da direita diz qual estrat\xE9gia o professor recomenda para ela."),
              cols: [["Cen\xE1rio", "a caracter\xEDstica dos dados que manda na escolha."], ["Estrat\xE9gia recomendada", "o m\xE9todo de valida\xE7\xE3o para aquele cen\xE1rio."]],
              erradas: [/* @__PURE__ */ React.createElement("span", null, "achar que cada caso cai em uma linha s\xF3. Um problema pode ser pequeno ", /* @__PURE__ */ React.createElement("b", null, "e"), " desbalanceado ", /* @__PURE__ */ React.createElement("b", null, "e"), " temporal; a ordem no tempo, quando existe, manda (embaralhar vaza o futuro)."), /* @__PURE__ */ React.createElement("span", null, "ler \u201CHold-out ou K-Fold\u201D como \u201Ctanto faz\u201D. Com poucos dados prefira K-Fold; com muitos, o hold-out j\xE1 \xE9 est\xE1vel e mais barato.")]
            }
          ) },
          { title: "Decis\xE3o", body: /* @__PURE__ */ React.createElement("p", null, "Sem ordem temporal; 8 exemplos = ", /* @__PURE__ */ React.createElement("b", null, "dataset muito pequeno"), " \u2192 LOO: ", K.N, " treinos de 7 e-mails cada, custo desprez\xEDvel (Quest\xE3o 20).") }
        ],
        answer: /* @__PURE__ */ React.createElement("span", null, "LOO: com s\xF3 8 exemplos, cada \xE1rvore treina com 7 e o custo de 8 treinos \xE9 desprez\xEDvel (slide 28: dataset muito pequeno).")
      },
      {
        label: "b",
        prompt: "Cr\xE9dito: 50.000 clientes, 2% inadimplentes.",
        steps: [
          { title: "Decis\xE3o", body: /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("p", null, "Classe rara (2%) \u2192 precisa ", /* @__PURE__ */ React.createElement("b", null, "estratificar"), ". Dataset grande: 2% de 50.000 = ", fmt(K.q24.bPos), " inadimplentes; num teste de 20% ficam ", fmt(K.q24.bTestPos), " deles, o bastante para uma estimativa est\xE1vel com uma divis\xE3o s\xF3."), /* @__PURE__ */ React.createElement("p", null, "Hold-out estratificado \xE9 suficiente e barato. Se houver tempo de computa\xE7\xE3o, K-Fold estratificado (\u2248 ", fmt(K.q24.bPosFold), " inadimplentes por fold com k = 5) d\xE1 tamb\xE9m o desvio.")) }
        ],
        answer: /* @__PURE__ */ React.createElement("span", null, "Hold-out estratificado: com 2% de inadimplentes \xE9 preciso manter essa propor\xE7\xE3o no treino e no teste, e com 50.000 clientes uma divis\xE3o estratificada j\xE1 deixa cerca de 200 inadimplentes no teste (K-Fold estratificado tamb\xE9m serve, a um custo maior).")
      },
      {
        label: "c",
        prompt: "Parque: 10.000 exemplos coletados dia ap\xF3s dia.",
        steps: [
          { title: "Decis\xE3o", body: /* @__PURE__ */ React.createElement("p", null, "\u201CDia ap\xF3s dia ao longo de um ano\u201D = ", /* @__PURE__ */ React.createElement("b", null, "ordem temporal"), " (clima e esta\xE7\xF5es mudam). Embaralhar seria vazamento temporal (Quest\xE3o 23) \u2192 hold-out temporal ou TimeSeriesSplit, sem embaralhar; com 10.000 exemplos, o TimeSeriesSplit d\xE1 v\xE1rias medidas a um custo aceit\xE1vel.") }
        ],
        answer: /* @__PURE__ */ React.createElement("span", null, "Hold-out temporal ou TimeSeriesSplit, sem embaralhar: os dados seguem a ordem dos dias, ent\xE3o \xE9 preciso treinar no passado e testar no futuro para n\xE3o vazar informa\xE7\xE3o temporal.")
      },
      {
        label: "d",
        prompt: "Iris: 150 exemplos balanceados, 3 classes.",
        steps: [
          { title: "Decis\xE3o", body: /* @__PURE__ */ React.createElement("p", null, "Sem tempo, classes balanceadas, dataset pequeno mas n\xE3o min\xFAsculo \u2192 ", /* @__PURE__ */ React.createElement("b", null, "K-Fold"), " (slide 28: \u201Cclassifica\xE7\xE3o, dados balanceados\u201D). Com k = 5, cada fold valida ", K.q24.dFold, " flores (com estratifica\xE7\xE3o, ", K.q24.dPorClasse, " de cada classe) e todas as 150 s\xE3o testadas uma vez.") }
        ],
        answer: /* @__PURE__ */ React.createElement("span", null, "K-Fold (k = 5 ou 10): as classes j\xE1 s\xE3o balanceadas e 150 exemplos \xE9 pouco para confiar num \xFAnico hold-out; o K-Fold usa todos os dados para testar e custa s\xF3 5 ou 10 \xE1rvores.")
      }
    ]
  }
];
function Intro() {
  return /* @__PURE__ */ React.createElement("div", { className: "mb-4" }, /* @__PURE__ */ React.createElement(Box, { kind: "def", label: "Como usar" }, "tente cada item no papel; depois use ", /* @__PURE__ */ React.createElement("b", null, "Pr\xF3ximo passo"), " (ou \u25B6 Tocar). A ", /* @__PURE__ */ React.createElement("b", null, "resposta-modelo"), " aparece no fim de cada item. Enunciados copiados da Lista 3 do professor (p\xE1ginas 13 a 16 do PDF)."), /* @__PURE__ */ React.createElement(Box, { kind: "read", label: "Como ler qualquer tabela do professor (o que mais confunde na prova)" }, /* @__PURE__ */ React.createElement("ol", { className: "list-decimal ml-5 space-y-1 mt-1" }, /* @__PURE__ */ React.createElement("li", null, /* @__PURE__ */ React.createElement("b", null, "Descubra o que \xE9 uma linha."), " Pode ser um ", /* @__PURE__ */ React.createElement("i", null, "exemplo"), " (um e-mail, uma pessoa), um ", /* @__PURE__ */ React.createElement("i", null, "modelo"), " (\xE1rvore A, B, C), um ", /* @__PURE__ */ React.createElement("i", null, "m\xE9todo"), " (hold-out, K-Fold) ou um ", /* @__PURE__ */ React.createElement("i", null, "cen\xE1rio"), ". Quase todo erro de leitura come\xE7a aqui."), /* @__PURE__ */ React.createElement("li", null, /* @__PURE__ */ React.createElement("b", null, "Separe as colunas de entrada da coluna de resposta."), " Nos datasets, a \xFAltima coluna costuma ser o r\xF3tulo (Spam, Sal\xE1rio); as outras s\xE3o atributos."), /* @__PURE__ */ React.createElement("li", null, /* @__PURE__ */ React.createElement("b", null, "Compare dentro da linha antes de comparar entre linhas."), " Ex.: treino \xD7 teste da mesma \xE1rvore (a diferen\xE7a \xE9 o overfitting)."), /* @__PURE__ */ React.createElement("li", null, /* @__PURE__ */ React.createElement("b", null, "Confira a unidade e o arredondamento:"), " % de qu\xEA, mil reais, quantos exemplos sobram."))), /* @__PURE__ */ React.createElement(Box, { kind: "extra", label: "Origem das etiquetas" }, "azul = enunciado \xB7 \xE2mbar = outra quest\xE3o da lista \xB7 verde = calculado agora \xB7 laranja = slide da Aula 04 \xB7 roxo = complemento (n\xE3o est\xE1 nos slides). Os n\xFAmeros da lista citam slides com outra numera\xE7\xE3o (slide 20, slide 33); no deck recebido da Aula 04 s\xE3o os slides 18 e 29."));
}
function App() {
  return /* @__PURE__ */ React.createElement(GabaritoPage, { title: "Gabarito animado \u2014 Lista 3 \xB7 Quest\xF5es 16 a 24", subtitle: "Valida\xE7\xE3o aplicada a \xE1rvores de decis\xE3o: hold-out, sementes, classe rara, K-Fold, escolha de max_depth, LOO, vi\xE9s \xD7 vari\xE2ncia \xD7 custo, regress\xE3o com bins, s\xE9ries temporais e escolha da estrat\xE9gia.", intro: /* @__PURE__ */ React.createElement(Intro, null), questions: QUESTIONS });
}
ReactDOM.createRoot(document.getElementById("root")).render(/* @__PURE__ */ React.createElement(App, null));
