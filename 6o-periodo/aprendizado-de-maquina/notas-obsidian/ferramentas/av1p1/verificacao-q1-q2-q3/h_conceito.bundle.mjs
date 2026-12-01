// h_conceito.jsx
var { useState, useMemo, createContext, useContext } = React;
var fmt = (v, d = 2) => {
  if (v === null || v === void 0 || !isFinite(v)) return "?";
  const r = Math.round(v * Math.pow(10, d)) / Math.pow(10, d);
  return (r === 0 ? 0 : r).toFixed(d).replace("-", "\u2212").replace(".", ",");
};
var pct = (v, d = 1) => fmt(v * 100, d) + "%";
function fitScaler(X, ddof = 0) {
  const n = X.length, d = X[0].length, mu = [], sd = [];
  for (let j = 0; j < d; j++) {
    const m = X.reduce((s, r) => s + r[j], 0) / n;
    const v = X.reduce((s, r) => s + (r[j] - m) ** 2, 0) / (n - ddof);
    mu.push(m);
    sd.push(Math.sqrt(v));
  }
  return { mu, sd };
}
var transform = (x, mu, sd) => x.map((v, j) => (v - mu[j]) / sd[j]);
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
  nb.forEach((r) => {
    counts[r.y] = (counts[r.y] || 0) + 1;
  });
  const max = Math.max(...Object.values(counts));
  const winners = Object.keys(counts).filter((c) => counts[c] === max);
  return { nb, counts, winners, tie: winners.length > 1 };
}
var DATASETS = {
  joquei: {
    label: "J\xF3quei x Halterofilista (slides 14 a 17)",
    attrs: ["peso (kg)", "altura (m)"],
    dec: [0, 2],
    classes: ["J\xF3quei", "Halterofilista"],
    train: [
      { n: "j1", x: [50, 1.6], y: "J\xF3quei" },
      { n: "j2", x: [53, 1.65], y: "J\xF3quei" },
      { n: "j3", x: [60, 1.58], y: "J\xF3quei" },
      { n: "j4", x: [62, 1.62], y: "J\xF3quei" },
      { n: "h1", x: [91, 1.75], y: "Halterofilista" },
      { n: "h2", x: [102, 1.85], y: "Halterofilista" },
      { n: "h3", x: [105, 1.82], y: "Halterofilista" },
      { n: "h4", x: [103, 1.77], y: "Halterofilista" },
      { n: "h5", x: [87, 1.73], y: "Halterofilista" }
    ],
    test: { n: "x", x: [70, 1.63] }
  },
  clientes: {
    label: "Clientes e o Jo\xE3o (slides 18 a 20)",
    attrs: ["idade", "sal\xE1rio", "# cart\xF5es"],
    dec: [0, 0, 0],
    classes: ["0", "1"],
    train: [
      { n: "George", x: [35, 35, 3], y: "0" },
      { n: "Paulo", x: [22, 50, 2], y: "1" },
      { n: "Raquel", x: [63, 200, 1], y: "0" },
      { n: "Pedro", x: [59, 170, 1], y: "1" },
      { n: "Ana", x: [25, 40, 4], y: "0" }
    ],
    test: { n: "Jo\xE3o", x: [37, 50, 2] }
  }
};
var yLabel = (ds, y) => ds === DATASETS.clientes ? "y = " + y : y;
function Stepper({ step, setStep, total }) {
  return /* @__PURE__ */ React.createElement("div", { className: "flex items-center justify-between mt-6" }, /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: () => setStep((s) => Math.max(0, s - 1)),
      disabled: step === 0,
      className: "px-4 py-2 rounded bg-neutral-200 text-neutral-800 font-semibold disabled:opacity-40 disabled:cursor-not-allowed hover:bg-neutral-300"
    },
    "\u2190 Anterior"
  ), /* @__PURE__ */ React.createElement("div", { className: "flex gap-1.5 flex-wrap justify-center max-w-xs" }, Array.from({ length: total }).map((_, i) => /* @__PURE__ */ React.createElement("span", { key: i, className: "w-2.5 h-2.5 rounded-full " + (i === step ? "bg-indigo-700" : "bg-neutral-300") }))), /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: () => setStep((s) => Math.min(total - 1, s + 1)),
      disabled: step === total - 1,
      className: "px-4 py-2 rounded bg-indigo-700 text-white font-semibold disabled:opacity-40 disabled:cursor-not-allowed hover:bg-indigo-800"
    },
    "Pr\xF3ximo \u2192"
  ));
}
var BOX_STYLES = {
  def: ["border-emerald-500 bg-emerald-50", "Defini\xE7\xE3o"],
  warn: ["border-red-500 bg-red-50", "Pegadinha"],
  conn: ["border-blue-500 bg-blue-50", "Conex\xE3o"],
  formula: ["border-amber-500 bg-amber-50", "F\xF3rmula"]
};
function Box({ kind, label, children }) {
  const [cls, defaultLabel] = BOX_STYLES[kind];
  return /* @__PURE__ */ React.createElement("div", { className: "border-l-4 p-3 rounded text-sm my-2 " + cls }, /* @__PURE__ */ React.createElement("b", null, label || defaultLabel, ":"), " ", children);
}
function SimpleTable({ columns, rows, highlightRow = -1, highlightRows = [] }) {
  return /* @__PURE__ */ React.createElement("table", { className: "w-full text-sm border-collapse my-2" }, /* @__PURE__ */ React.createElement("thead", null, /* @__PURE__ */ React.createElement("tr", { className: "bg-neutral-800 text-white" }, columns.map((c, i) => /* @__PURE__ */ React.createElement("th", { key: i, className: "px-2 py-1.5 text-left" }, c.label)))), /* @__PURE__ */ React.createElement("tbody", null, rows.map((r, i) => /* @__PURE__ */ React.createElement("tr", { key: i, className: "border-b border-neutral-200 " + (i === highlightRow || highlightRows.includes(i) ? "bg-amber-100" : "") }, columns.map((c, j) => /* @__PURE__ */ React.createElement("td", { key: j, className: "px-2 py-1.5" }, r[c.key]))))));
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
  return /* @__PURE__ */ React.createElement("div", { className: "max-w-4xl mx-auto px-6 py-10" }, /* @__PURE__ */ React.createElement("h1", { className: "text-2xl font-bold text-indigo-950 mb-1" }, title), /* @__PURE__ */ React.createElement("p", { className: "text-sm text-neutral-600 mb-6" }, subtitle), /* @__PURE__ */ React.createElement("div", { className: "border border-neutral-300 rounded-xl p-6 bg-white fadein", key: step }, /* @__PURE__ */ React.createElement("p", { className: "text-xs uppercase tracking-wide text-neutral-500 mb-1" }, "Passo ", step + 1, " de ", steps.length), /* @__PURE__ */ React.createElement("h2", { className: "text-lg font-bold mb-3" }, steps[step].title), steps[step].body), /* @__PURE__ */ React.createElement(Stepper, { step, setStep, total: steps.length }), /* @__PURE__ */ React.createElement("p", { className: "text-xs text-neutral-400 mt-3 text-center" }, "Dica: use as setas \u2190 \u2192 do teclado para navegar."));
}
function Pills({ options, value, onChange }) {
  return /* @__PURE__ */ React.createElement("div", { className: "flex flex-wrap gap-2 my-2" }, options.map((o) => /* @__PURE__ */ React.createElement(
    "button",
    {
      key: o.value,
      onClick: () => onChange(o.value),
      className: "px-3 py-1.5 rounded-full text-sm border " + (value === o.value ? "bg-indigo-700 text-white border-indigo-700" : "bg-white text-neutral-700 border-neutral-300 hover:bg-neutral-100")
    },
    o.label
  )));
}
var BAR_COLORS = ["bg-indigo-500", "bg-amber-500", "bg-emerald-500", "bg-rose-500"];
function ShareBar({ ds, terms }) {
  const total = terms.reduce((a, b) => a + b, 0);
  return /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "flex h-5 w-full rounded overflow-hidden bg-neutral-200" }, terms.map((t, j) => /* @__PURE__ */ React.createElement("div", { key: j, className: BAR_COLORS[j % 4], style: { width: (total ? t / total * 100 : 0) + "%" }, title: ds.attrs[j] }))), /* @__PURE__ */ React.createElement("div", { className: "flex flex-wrap gap-x-4 text-xs text-neutral-600 mt-1" }, terms.map((t, j) => /* @__PURE__ */ React.createElement("span", { key: j }, /* @__PURE__ */ React.createElement("span", { className: "inline-block w-2 h-2 rounded-sm mr-1 " + BAR_COLORS[j % 4] }), ds.attrs[j], ": ", pct(total ? t / total : 0)))));
}
function StepProblema() {
  const ds = DATASETS.clientes;
  const { rows } = rankNeighbors(ds, false);
  const raquel = rows.find((r) => r.n === "Raquel");
  const total = raquel.sumsq;
  return /* @__PURE__ */ React.createElement("div", { className: "space-y-3 text-sm" }, /* @__PURE__ */ React.createElement("p", null, "A dist\xE2ncia euclidiana ", /* @__PURE__ */ React.createElement("b", null, "soma"), " os quadrados das diferen\xE7as de ", /* @__PURE__ */ React.createElement("b", null, "todos"), " os atributos na mesma conta. Se um atributo tem n\xFAmeros grandes, o quadrado dele \xE9 enorme e ", /* @__PURE__ */ React.createElement("b", null, "engole"), " os outros."), /* @__PURE__ */ React.createElement("p", null, "Exemplo do slide 20: a dist\xE2ncia entre ", /* @__PURE__ */ React.createElement("b", null, "Jo\xE3o"), " [37; 50; 2] e ", /* @__PURE__ */ React.createElement("b", null, "Raquel"), " [63; 200; 1]:"), /* @__PURE__ */ React.createElement("div", { className: "bg-neutral-50 border border-neutral-200 rounded p-3 font-mono text-xs leading-6" }, "d = \u221A( (37 \u2212 63)\xB2 + (50 \u2212 200)\xB2 + (2 \u2212 1)\xB2 )", /* @__PURE__ */ React.createElement("br", null), "d = \u221A( ", fmt(raquel.terms[0], 0), " + ", fmt(raquel.terms[1], 0), " + ", fmt(raquel.terms[2], 0), " )", /* @__PURE__ */ React.createElement("br", null), "d = \u221A", fmt(total, 0), " = ", /* @__PURE__ */ React.createElement("b", null, fmt(raquel.d, 4))), /* @__PURE__ */ React.createElement(ShareBar, { ds, terms: raquel.terms }), /* @__PURE__ */ React.createElement(Box, { kind: "warn", label: "Leitura" }, "O sal\xE1rio contribui com ", fmt(raquel.terms[1], 0), " de ", fmt(total, 0), ": ", /* @__PURE__ */ React.createElement("b", null, pct(raquel.terms[1] / total)), " da soma. Idade e n\xFAmero de cart\xF5es quase n\xE3o aparecem. O cart\xE3o, que \xE9 uma diferen\xE7a de 1 unidade, vale ", pct(raquel.terms[2] / total, 3), "."), /* @__PURE__ */ React.createElement(Box, { kind: "def", label: "Slide 21" }, "Caracter\xEDsticas com magnitude maior ter\xE3o impacto maior; as de magnitude menor, impacto menor. Para sanar, ", /* @__PURE__ */ React.createElement("b", null, "normalize"), ": todas as caracter\xEDsticas devem ter a mesma magnitude. Solu\xE7\xE3o mais comum: ", /* @__PURE__ */ React.createElement("b", null, "StandardScaler"), "."));
}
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
  return /* @__PURE__ */ React.createElement("div", { className: "space-y-3 text-sm" }, /* @__PURE__ */ React.createElement(
    Pills,
    {
      value: dsKey,
      onChange: (v) => {
        setDsKey(v);
        setSel(0);
      },
      options: [{ value: "clientes", label: "Clientes (3 atributos)" }, { value: "joquei", label: "J\xF3quei x Halterofilista (2 atributos)" }]
    }
  ), /* @__PURE__ */ React.createElement("label", { className: "block" }, "Dist\xE2ncia de ", /* @__PURE__ */ React.createElement("b", null, ds.test.n), " at\xE9:", " ", /* @__PURE__ */ React.createElement("select", { className: "border border-neutral-300 rounded px-2 py-1", value: idx, onChange: (e) => setSel(Number(e.target.value)) }, names.map((n, i) => /* @__PURE__ */ React.createElement("option", { key: n, value: i }, n)))), /* @__PURE__ */ React.createElement("div", { className: "grid md:grid-cols-2 gap-4" }, /* @__PURE__ */ React.createElement("div", { className: "border border-neutral-200 rounded p-3" }, /* @__PURE__ */ React.createElement("p", { className: "font-semibold mb-1" }, "Sem normalizar"), /* @__PURE__ */ React.createElement("p", { className: "text-xs text-neutral-500 mb-2" }, "d = ", fmt(r1.d, 4)), /* @__PURE__ */ React.createElement(ShareBar, { ds, terms: r1.terms })), /* @__PURE__ */ React.createElement("div", { className: "border border-neutral-200 rounded p-3" }, /* @__PURE__ */ React.createElement("p", { className: "font-semibold mb-1" }, "Com StandardScaler"), /* @__PURE__ */ React.createElement("p", { className: "text-xs text-neutral-500 mb-2" }, "d = ", fmt(r2.d, 4)), /* @__PURE__ */ React.createElement(ShareBar, { ds, terms: r2.terms }))), /* @__PURE__ */ React.createElement("p", null, "Cada barra mostra a ", /* @__PURE__ */ React.createElement("b", null, "fra\xE7\xE3o da soma dos quadrados"), " que vem de cada atributo. Sem normalizar, um atributo costuma dominar; depois de padronizar, as contribui\xE7\xF5es ficam na mesma ordem de grandeza."), dsKey === "joquei" && /* @__PURE__ */ React.createElement(Box, { kind: "warn", label: "Slide 17" }, "No exemplo do j\xF3quei, a altura contribui com cerca de 0,0001% da soma (diferen\xE7a de 0,02 m contra 17 kg). Por isso j2 (17,0000) e h5 (17,0003) parecem empatados: s\xF3 o peso decide."));
}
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
    { key: "n", label: "Cliente" },
    { key: "v", label: "valor x" },
    { key: "dev", label: "x \u2212 \u03BC" },
    { key: "sq", label: "(x \u2212 \u03BC)\xB2" },
    { key: "z", label: "z = (x \u2212 \u03BC) / \u03C3" }
  ];
  const tab = ds.train.map((r, i) => ({ n: r.n, v: fmt(vals[i], 0), dev: fmt(dev[i], 2), sq: fmt(sq[i], 2), z: fmt(dev[i] / sd[col], 4) }));
  return /* @__PURE__ */ React.createElement("div", { className: "space-y-3 text-sm" }, /* @__PURE__ */ React.createElement(Box, { kind: "formula" }, "z = (x \u2212 \u03BC) / \u03C3, com \u03BC = m\xE9dia da coluna ", /* @__PURE__ */ React.createElement("b", null, "no treino"), " e \u03C3 = desvio padr\xE3o da coluna ", /* @__PURE__ */ React.createElement("b", null, "no treino"), "."), /* @__PURE__ */ React.createElement(Pills, { value: col, onChange: setCol, options: ds.attrs.map((a, i) => ({ value: i, label: a })) }), /* @__PURE__ */ React.createElement(Pills, { value: ddof, onChange: setDdof, options: [{ value: 0, label: "\u03C3 populacional (\xF7 N): \xE9 o do StandardScaler" }, { value: 1, label: "\u03C3 amostral (\xF7 N \u2212 1)" }] }), /* @__PURE__ */ React.createElement("ol", { className: "list-decimal ml-5 space-y-1" }, /* @__PURE__ */ React.createElement("li", null, "M\xE9dia: \u03BC = (", vals.join(" + "), ") \xF7 ", n, " = ", /* @__PURE__ */ React.createElement("b", null, fmt(mu[col], 4))), /* @__PURE__ */ React.createElement("li", null, "Desvios x \u2212 \u03BC e seus quadrados (tabela abaixo). Soma dos quadrados = ", /* @__PURE__ */ React.createElement("b", null, fmt(sq.reduce((a, b) => a + b, 0), 2))), /* @__PURE__ */ React.createElement("li", null, "\u03C3 = \u221A( ", fmt(sq.reduce((a, b) => a + b, 0), 2), " \xF7 ", n - ddof, " ) = ", /* @__PURE__ */ React.createElement("b", null, fmt(sd[col], 4))), /* @__PURE__ */ React.createElement("li", null, "Cada z = (x \u2212 \u03BC) \xF7 \u03C3.")), /* @__PURE__ */ React.createElement(SimpleTable, { columns: cols, rows: tab }), /* @__PURE__ */ React.createElement(Box, { kind: "conn", label: "A amostra nova (Jo\xE3o)" }, "Jo\xE3o \xE9 transformado com ", /* @__PURE__ */ React.createElement("b", null, "o mesmo \u03BC e \u03C3 do treino"), ": z(", ds.attrs[col], ") = (", ds.test.x[col], " \u2212 ", fmt(mu[col], 4), ") \xF7 ", fmt(sd[col], 4), " = ", /* @__PURE__ */ React.createElement("b", null, fmt(q[col], 4)), ".", " ", "Todas as colunas de Jo\xE3o: [", q.map((v) => fmt(v, 4)).join("; "), "]."), /* @__PURE__ */ React.createElement("p", { className: "text-xs text-neutral-500" }, "Escolher \u03C3 amostral muda um pouco os z, mas n\xE3o muda a ideia. O ", /* @__PURE__ */ React.createElement("code", null, "StandardScaler"), " do sklearn usa o populacional."));
}
function StepAntesDepois() {
  const [dsKey, setDsKey] = useState("clientes");
  const [k, setK] = useState(3);
  const ds = DATASETS[dsKey];
  const raw = rankNeighbors(ds, false).rows;
  const scl = rankNeighbors(ds, true).rows;
  const kk = Math.min(k, ds.train.length);
  const v1 = voteK(raw, kk), v2 = voteK(scl, kk);
  const order = (rows) => rows.map((r) => r.n).join(" \u2192 ");
  const same = order(raw) === order(scl);
  const colsT = [{ key: "pos", label: "#" }, { key: "n", label: "Ponto" }, { key: "d", label: "Dist\xE2ncia" }, { key: "y", label: "Classe" }];
  const mk = (rows) => rows.map((r, i) => ({ pos: i + 1, n: r.n, d: fmt(r.d, 4), y: yLabel(ds, r.y) }));
  const winTxt = (v) => v.tie ? "empate: " + v.winners.map((w) => yLabel(ds, w)).join(" / ") : yLabel(ds, v.winners[0]);
  const allK = Array.from({ length: ds.train.length }, (_, i) => i + 1);
  return /* @__PURE__ */ React.createElement("div", { className: "space-y-3 text-sm" }, /* @__PURE__ */ React.createElement(
    Pills,
    {
      value: dsKey,
      onChange: (v) => {
        setDsKey(v);
        setK(3);
      },
      options: [{ value: "clientes", label: "Clientes" }, { value: "joquei", label: "J\xF3quei x Halterofilista" }]
    }
  ), /* @__PURE__ */ React.createElement("label", { className: "block" }, "k = ", /* @__PURE__ */ React.createElement("b", null, kk), " ", /* @__PURE__ */ React.createElement("input", { type: "range", min: "1", max: ds.train.length, value: kk, onChange: (e) => setK(Number(e.target.value)) })), /* @__PURE__ */ React.createElement("div", { className: "grid md:grid-cols-2 gap-4" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("p", { className: "font-semibold" }, "Sem normalizar"), /* @__PURE__ */ React.createElement(SimpleTable, { columns: colsT, rows: mk(raw), highlightRows: raw.map((_, i) => i).filter((i) => i < kk) }), /* @__PURE__ */ React.createElement("p", null, "Previs\xE3o com k = ", kk, ": ", /* @__PURE__ */ React.createElement("b", null, winTxt(v1)))), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("p", { className: "font-semibold" }, "Com StandardScaler"), /* @__PURE__ */ React.createElement(SimpleTable, { columns: colsT, rows: mk(scl), highlightRows: scl.map((_, i) => i).filter((i) => i < kk) }), /* @__PURE__ */ React.createElement("p", null, "Previs\xE3o com k = ", kk, ": ", /* @__PURE__ */ React.createElement("b", null, winTxt(v2))))), /* @__PURE__ */ React.createElement("p", null, "Ordem dos vizinhos: ", same ? "a mesma nos dois casos" : /* @__PURE__ */ React.createElement("b", null, "muda ao normalizar"), "."), /* @__PURE__ */ React.createElement(Box, { kind: "def", label: "O que observar" }, dsKey === "clientes" ? "Aqui a ordem e a vota\xE7\xE3o n\xE3o mudam (Paulo, George, Ana, Pedro, Raquel), mas as dist\xE2ncias deixam de ser dominadas pelo sal\xE1rio. Que a decis\xE3o n\xE3o mude neste exemplo n\xE3o garante que n\xE3o mude em outros dados." : "Aqui a ordem muda: depois de padronizar, j1 passa \xE0 frente de h5 (o 4\xBA e o 5\xBA trocam), porque a altura passa a contar. Com k = 4 o conjunto de vizinhos muda (sem normalizar entra h5; padronizado entra j1), embora a classe prevista continue J\xF3quei em todos os k de 1 a 5."), /* @__PURE__ */ React.createElement("p", { className: "font-semibold" }, "Previs\xE3o para cada k (sem normalizar / padronizado):"), /* @__PURE__ */ React.createElement("div", { className: "flex flex-wrap gap-2 text-xs" }, allK.map((q) => /* @__PURE__ */ React.createElement("span", { key: q, className: "border border-neutral-300 rounded px-2 py-1 bg-neutral-50" }, "k=", q, ": ", winTxt(voteK(raw, q)), " / ", winTxt(voteK(scl, q))))));
}
function StepVazamento() {
  const ds = DATASETS.clientes;
  const X = ds.train.map((r) => r.x);
  const ok = fitScaler(X, 0);
  const bad = fitScaler([...X, ds.test.x], 0);
  const zOk = transform(ds.test.x, ok.mu, ok.sd);
  const zBad = transform(ds.test.x, bad.mu, bad.sd);
  const cols = [{ key: "a", label: "Atributo" }, { key: "mo", label: "\u03BC (s\xF3 treino)" }, { key: "mb", label: "\u03BC (treino + teste)" }, { key: "zo", label: "z do Jo\xE3o (correto)" }, { key: "zb", label: "z do Jo\xE3o (com vazamento)" }];
  const rows = ds.attrs.map((a, j) => ({ a, mo: fmt(ok.mu[j], 4), mb: fmt(bad.mu[j], 4), zo: fmt(zOk[j], 4), zb: fmt(zBad[j], 4) }));
  return /* @__PURE__ */ React.createElement("div", { className: "space-y-3 text-sm" }, /* @__PURE__ */ React.createElement(Box, { kind: "warn", label: "Vazamento de dados (Aula 04, slide 19)" }, "Calcular \u03BC e \u03C3 usando ", /* @__PURE__ */ React.createElement("b", null, "tamb\xE9m"), ' a amostra de teste faz o teste "contaminar" os par\xE2metros. O desempenho medido fica artificialmente alto.'), /* @__PURE__ */ React.createElement(SimpleTable, { columns: cols, rows }), /* @__PURE__ */ React.createElement("p", null, "A diferen\xE7a \xE9 pequena aqui porque o teste \xE9 um ponto s\xF3, mas a regra n\xE3o muda: ", /* @__PURE__ */ React.createElement("b", null, "ajuste (fit) no treino; aplique (transform) no teste"), "."), /* @__PURE__ */ React.createElement("pre", { className: "bg-neutral-900 text-neutral-100 rounded p-3 text-xs overflow-x-auto" }, `scaler = StandardScaler()
X_train = scaler.fit_transform(X_train)   # aprende \u03BC e \u03C3 s\xF3 no treino
X_test  = scaler.transform(X_test)        # aplica os mesmos \u03BC e \u03C3`), /* @__PURE__ */ React.createElement(Box, { kind: "conn", label: "Com valida\xE7\xE3o cruzada" }, "Em cada fold, ajuste o scaler ", /* @__PURE__ */ React.createElement("b", null, "s\xF3 no treino daquele fold"), "."));
}
function StepFicha() {
  return /* @__PURE__ */ React.createElement("div", { className: "space-y-3 text-sm" }, /* @__PURE__ */ React.createElement(SimpleTable, { columns: [{ key: "a", label: "Pergunta" }, { key: "b", label: "Resposta curta" }], rows: [
    { a: "Por que normalizar no KNN?", b: "A dist\xE2ncia soma todos os atributos; os de escala grande dominam." },
    { a: "Qual f\xF3rmula?", b: "z = (x \u2212 \u03BC) / \u03C3, coluna por coluna." },
    { a: "De onde v\xEAm \u03BC e \u03C3?", b: "Das linhas de treino. A amostra nova usa os mesmos." },
    { a: "\u03C3 populacional ou amostral?", b: "O StandardScaler usa populacional (\xF7 N)." },
    { a: "A \xE1rvore de decis\xE3o precisa disso?", b: "N\xE3o: compara um atributo por vez, sem somar escalas (slide 5 da Aula 07)." },
    { a: "Normalizar muda sempre a previs\xE3o?", b: "N\xE3o. Pode mudar a ordem dos vizinhos (j\xF3quei) ou n\xE3o (clientes)." }
  ] }), /* @__PURE__ */ React.createElement(Box, { kind: "warn", label: "Erros t\xEDpicos" }, "Normalizar o dataset inteiro antes de dividir (vazamento); normalizar s\xF3 algumas colunas; calcular \u03BC e \u03C3 separadamente para o teste; esquecer de normalizar a amostra nova."), /* @__PURE__ */ React.createElement("p", { className: "text-xs text-neutral-500" }, "N\xFAmeros calculados por Python independente (n\xE3o s\xE3o os dos slides, que t\xEAm erros de digita\xE7\xE3o em Raquel e Pedro). Esta p\xE1gina n\xE3o foi vista renderizada em navegador; foi validada por an\xE1lise de sintaxe e por confer\xEAncia do c\xE1lculo contra Python."));
}
var LESSON = {
  title: "KNN: dist\xE2ncia e normaliza\xE7\xE3o",
  subtitle: "Aula 03 \xB7 por que a escala distorce a dist\xE2ncia e como o StandardScaler corrige, com os exemplos dos slides 14 a 21.",
  steps: [
    { title: "O problema: um atributo engole os outros", body: /* @__PURE__ */ React.createElement(StepProblema, null) },
    { title: "Quem manda na dist\xE2ncia?", body: /* @__PURE__ */ React.createElement(StepShares, null) },
    { title: "StandardScaler passo a passo", body: /* @__PURE__ */ React.createElement(StepScaler, null) },
    { title: "Antes x depois: vizinhos e vota\xE7\xE3o", body: /* @__PURE__ */ React.createElement(StepAntesDepois, null) },
    { title: "Armadilha: vazamento ao normalizar", body: /* @__PURE__ */ React.createElement(StepVazamento, null) },
    { title: "Ficha para a prova", body: /* @__PURE__ */ React.createElement(StepFicha, null) }
  ]
};
function App() {
  return /* @__PURE__ */ React.createElement(LessonShell, { title: LESSON.title, subtitle: LESSON.subtitle, steps: LESSON.steps });
}
var CTX = null;
export {
  App,
  CTX,
  DATASETS,
  LESSON,
  fitScaler,
  rankNeighbors,
  transform,
  voteK
};
