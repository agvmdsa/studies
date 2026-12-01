// h_calculo.jsx
var { useState, useMemo, createContext, useContext } = React;
var fmt = (v, d = 2) => {
  if (v === null || v === void 0 || !isFinite(v)) return "?";
  const r = Math.round(v * Math.pow(10, d)) / Math.pow(10, d);
  return (r === 0 ? 0 : r).toFixed(d).replace("-", "\u2212").replace(".", ",");
};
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
var fmtAttr = (ds, j, v, scaled) => fmt(v, scaled ? 4 : ds.dec[j]);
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
var Ctx = createContext(null);
var useCtx = () => {
  const c = useContext(Ctx);
  const ds = DATASETS[c.dsKey];
  const k = Math.max(1, Math.min(c.k, ds.train.length));
  const res = rankNeighbors(ds, c.scaled);
  return { ...c, ds, k, res };
};
function Controls({ showK = true, showScale = true }) {
  const c = useCtx();
  return /* @__PURE__ */ React.createElement("div", { className: "bg-neutral-50 border border-neutral-200 rounded p-3 mb-3 text-sm space-y-1" }, /* @__PURE__ */ React.createElement(
    Pills,
    {
      value: c.dsKey,
      onChange: (v) => c.set({ dsKey: v, k: 3 }),
      options: Object.keys(DATASETS).map((key) => ({ value: key, label: DATASETS[key].label }))
    }
  ), showScale && /* @__PURE__ */ React.createElement(
    Pills,
    {
      value: c.scaled,
      onChange: (v) => c.set({ scaled: v }),
      options: [{ value: false, label: "Valores originais" }, { value: true, label: "Padronizados (StandardScaler)" }]
    }
  ), showK && /* @__PURE__ */ React.createElement("label", { className: "block" }, "k = ", /* @__PURE__ */ React.createElement("b", null, c.k), " ", /* @__PURE__ */ React.createElement("input", { type: "range", min: "1", max: c.ds.train.length, value: c.k, onChange: (e) => c.set({ k: Number(e.target.value) }) })));
}
var fmtTerm = (t) => Number.isInteger(t) ? fmt(t, 0) : fmt(t, 4);
function StepFormula() {
  return /* @__PURE__ */ React.createElement("div", { className: "space-y-3 text-sm" }, /* @__PURE__ */ React.createElement(Box, { kind: "formula" }, "d(x, y) = \u221A( \u03A3 (x\u1D62 \u2212 y\u1D62)\xB2 ), somando sobre os n atributos. Tamb\xE9m existem Manhattan: \u03A3 |x\u1D62 \u2212 y\u1D62| e Minkowski: (\u03A3 |x\u1D62 \u2212 y\u1D62|\u1D56)^(1/p); com p = 1 \xE9 Manhattan e com p = 2 \xE9 Euclidiana (slide 13)."), /* @__PURE__ */ React.createElement(SimpleTable, { columns: [{ key: "s", label: "S\xEDmbolo" }, { key: "q", label: "O que \xE9" }, { key: "o", label: "De onde pegar" }], rows: [
    { s: "x", q: "a amostra nova (teste)", o: "a linha que o enunciado pede para classificar" },
    { s: "y (ou x\u2C7C)", q: "um exemplo de treino", o: "cada linha da tabela de treino, uma por vez" },
    { s: "n", q: "n\xFAmero de atributos", o: "colunas de atributos (n\xE3o conte o r\xF3tulo)" },
    { s: "x\u1D62, y\u1D62", q: "o atributo i dos dois pontos", o: "mesma coluna nos dois: peso com peso, altura com altura" },
    { s: "k", q: "quantos vizinhos votam", o: "enunciado, ou escolhido por valida\xE7\xE3o cruzada (slide 22)" }
  ] }), /* @__PURE__ */ React.createElement("p", { className: "font-semibold" }, "Passo a passo:"), /* @__PURE__ */ React.createElement("ol", { className: "list-decimal ml-5 space-y-1" }, /* @__PURE__ */ React.createElement("li", null, "Normalize os atributos (\u03BC e \u03C3 calculados s\xF3 no treino)."), /* @__PURE__ */ React.createElement("li", null, "Para cada exemplo de treino, subtraia coluna a coluna, eleve ao quadrado, some e tire a raiz."), /* @__PURE__ */ React.createElement("li", null, "Ordene as dist\xE2ncias da menor para a maior."), /* @__PURE__ */ React.createElement("li", null, "Pegue os k primeiros e conte os r\xF3tulos (ou calcule a m\xE9dia, em regress\xE3o)."), /* @__PURE__ */ React.createElement("li", null, "A classe mais votada \xE9 a previs\xE3o. Se empatar, mude k ou desempate por dist\xE2ncia.")), /* @__PURE__ */ React.createElement(Box, { kind: "warn", label: "Erros t\xEDpicos" }, "Subtrair colunas diferentes; esquecer o quadrado ou a raiz; incluir o r\xF3tulo na soma; escolher as dist\xE2ncias ", /* @__PURE__ */ React.createElement("b", null, "maiores"), "; n\xE3o normalizar com escalas muito diferentes."));
}
function StepDados() {
  const c = useCtx();
  const cols = [{ key: "n", label: "Exemplo" }, ...c.ds.attrs.map((a, j) => ({ key: "a" + j, label: a })), { key: "y", label: "R\xF3tulo" }];
  const rows = c.ds.train.map((r) => {
    const o = { n: r.n, y: yLabel(c.ds, r.y) };
    r.x.forEach((v, j) => {
      o["a" + j] = fmt(v, c.ds.dec[j]);
    });
    return o;
  });
  rows.push({ n: c.ds.test.n + " (nova)", y: "?", ...Object.fromEntries(c.ds.test.x.map((v, j) => ["a" + j, fmt(v, c.ds.dec[j])])) });
  return /* @__PURE__ */ React.createElement("div", { className: "space-y-3 text-sm" }, /* @__PURE__ */ React.createElement(Controls, { showK: false, showScale: false }), /* @__PURE__ */ React.createElement(SimpleTable, { columns: cols, rows, highlightRow: rows.length - 1 }), /* @__PURE__ */ React.createElement("p", null, "Treino: ", c.ds.train.length, " exemplos, n = ", c.ds.attrs.length, " atributos. A \xFAltima linha \xE9 a amostra a classificar. ", c.dsKey === "joquei" && "Nota: o slide 15 omite d(x, h1) na lista; ela existe e vale 21,0003."));
}
function StepDistancias() {
  const c = useCtx();
  const { rows, q } = c.res;
  const order = c.ds.train.map((r) => rows.find((x) => x.n === r.n));
  return /* @__PURE__ */ React.createElement("div", { className: "space-y-3 text-sm" }, /* @__PURE__ */ React.createElement(Controls, { showK: false }), c.scaled && /* @__PURE__ */ React.createElement(Box, { kind: "conn", label: "Padronizado" }, "A amostra nova vira [", q.map((v) => fmt(v, 4)).join("; "), "] com \u03BC = [", c.res.mu.map((v) => fmt(v, 4)).join("; "), "] e \u03C3 = [", c.res.sd.map((v) => fmt(v, 4)).join("; "), "] (do treino)."), /* @__PURE__ */ React.createElement("div", { className: "space-y-2" }, order.map((r) => /* @__PURE__ */ React.createElement("div", { key: r.n, className: "border border-neutral-200 rounded p-2 font-mono text-xs leading-6 bg-white" }, /* @__PURE__ */ React.createElement("b", null, "d(", c.ds.test.n, ", ", r.n, ")"), " = \u221A( ", r.p.map((v, j) => "(" + fmtAttr(c.ds, j, q[j], c.scaled) + " \u2212 " + fmtAttr(c.ds, j, v, c.scaled) + ")\xB2").join(" + "), " )", /* @__PURE__ */ React.createElement("br", null), "= \u221A( ", r.terms.map(fmtTerm).join(" + "), " ) = \u221A", fmtTerm(r.sumsq), " = ", /* @__PURE__ */ React.createElement("b", null, fmt(r.d, 4))))), /* @__PURE__ */ React.createElement("p", { className: "text-xs text-neutral-500" }, "Os r\xF3tulos n\xE3o entram na conta. Valores com 4 casas; os da vers\xE3o original do slide diferem em Raquel (152,2247 \u2192 certo: 152,2399) e Pedro (121,995 \u2192 certo: 122,0041)."));
}
function StepOrdenar() {
  const c = useCtx();
  const { rows } = c.res;
  const cols = [{ key: "pos", label: "Posi\xE7\xE3o" }, { key: "n", label: "Exemplo" }, { key: "d", label: "Dist\xE2ncia" }, { key: "y", label: "R\xF3tulo" }, { key: "in", label: "Entra no voto?" }];
  const data = rows.map((r, i) => ({ pos: i + 1, n: r.n, d: fmt(r.d, 4), y: yLabel(c.ds, r.y), in: i < c.k ? "sim (um dos " + c.k + " mais pr\xF3ximos)" : "n\xE3o" }));
  return /* @__PURE__ */ React.createElement("div", { className: "space-y-3 text-sm" }, /* @__PURE__ */ React.createElement(Controls, null), /* @__PURE__ */ React.createElement(SimpleTable, { columns: cols, rows: data, highlightRows: rows.map((_, i) => i).filter((i) => i < c.k) }), /* @__PURE__ */ React.createElement("p", null, "Ordene da ", /* @__PURE__ */ React.createElement("b", null, "menor para a maior"), " dist\xE2ncia e pegue as primeiras k linhas."));
}
function StepVotar() {
  const c = useCtx();
  const { rows } = c.res;
  const v = voteK(rows, c.k);
  const winTxt = (vv) => vv.tie ? "empate (" + vv.winners.map((w) => yLabel(c.ds, w)).join(" / ") + ")" : yLabel(c.ds, vv.winners[0]);
  const allK = Array.from({ length: c.ds.train.length }, (_, i) => i + 1);
  return /* @__PURE__ */ React.createElement("div", { className: "space-y-3 text-sm" }, /* @__PURE__ */ React.createElement(Controls, null), /* @__PURE__ */ React.createElement("p", null, "Vizinhos (k = ", c.k, "): ", v.nb.map((r) => r.n + " (" + yLabel(c.ds, r.y) + ", d = " + fmt(r.d, 4) + ")").join("; "), "."), /* @__PURE__ */ React.createElement(
    SimpleTable,
    {
      columns: [{ key: "c", label: "Classe" }, { key: "v", label: "Votos" }],
      rows: Object.keys(v.counts).map((cl) => ({ c: yLabel(c.ds, cl), v: v.counts[cl] }))
    }
  ), /* @__PURE__ */ React.createElement("p", { className: "text-base" }, "Previs\xE3o para ", /* @__PURE__ */ React.createElement("b", null, c.ds.test.n), ": ", /* @__PURE__ */ React.createElement("b", null, winTxt(v))), v.tie && /* @__PURE__ */ React.createElement(Box, { kind: "warn", label: "Empate" }, "Os votos empataram: aumente ou diminua k, ou desempate pela menor dist\xE2ncia."), /* @__PURE__ */ React.createElement("p", { className: "font-semibold" }, "A previs\xE3o para cada k:"), /* @__PURE__ */ React.createElement("div", { className: "flex flex-wrap gap-2 text-xs" }, allK.map((q) => /* @__PURE__ */ React.createElement("span", { key: q, className: "border rounded px-2 py-1 " + (q === c.k ? "border-indigo-600 bg-indigo-50" : "border-neutral-300 bg-neutral-50") }, "k=", q, ": ", winTxt(voteK(rows, q))))), /* @__PURE__ */ React.createElement(Box, { kind: "conn", label: "Sensibilidade a k (slide 22)" }, "k pequeno: fronteira pouco suave, risco de overfitting. k grande: fronteira mais suave, risco de underfitting. Em classifica\xE7\xE3o bin\xE1ria prefira k \xEDmpar para evitar empate."));
}
function StepNormalizar() {
  const c = useCtx();
  const raw = rankNeighbors(c.ds, false), scl = rankNeighbors(c.ds, true);
  const order = (rows) => rows.map((r) => r.n).join(" \u2192 ");
  const same = order(raw.rows) === order(scl.rows);
  const winTxt = (rows, k) => {
    const v = voteK(rows, k);
    return v.tie ? "empate" : yLabel(c.ds, v.winners[0]);
  };
  const allK = Array.from({ length: c.ds.train.length }, (_, i) => i + 1);
  const cols = [{ key: "a", label: "Atributo" }, { key: "mu", label: "\u03BC (treino)" }, { key: "sd", label: "\u03C3 (treino, \xF7 N)" }];
  const tab = c.ds.attrs.map((a, j) => ({ a, mu: fmt(scl.mu[j], 4), sd: fmt(scl.sd[j], 4) }));
  return /* @__PURE__ */ React.createElement("div", { className: "space-y-3 text-sm" }, /* @__PURE__ */ React.createElement(Controls, { showK: false, showScale: false }), /* @__PURE__ */ React.createElement(SimpleTable, { columns: cols, rows: tab }), /* @__PURE__ */ React.createElement("div", { className: "grid md:grid-cols-2 gap-3" }, /* @__PURE__ */ React.createElement("div", { className: "border border-neutral-200 rounded p-3" }, /* @__PURE__ */ React.createElement("p", { className: "font-semibold" }, "Sem normalizar"), /* @__PURE__ */ React.createElement("p", { className: "text-xs" }, order(raw.rows))), /* @__PURE__ */ React.createElement("div", { className: "border border-neutral-200 rounded p-3" }, /* @__PURE__ */ React.createElement("p", { className: "font-semibold" }, "Padronizado"), /* @__PURE__ */ React.createElement("p", { className: "text-xs" }, order(scl.rows)))), /* @__PURE__ */ React.createElement("p", null, "Ordem dos vizinhos: ", same ? "igual nos dois casos" : /* @__PURE__ */ React.createElement("b", null, "muda ao normalizar"), "."), /* @__PURE__ */ React.createElement("div", { className: "flex flex-wrap gap-2 text-xs" }, allK.map((q) => /* @__PURE__ */ React.createElement("span", { key: q, className: "border border-neutral-300 rounded px-2 py-1 bg-neutral-50" }, "k=", q, ": ", winTxt(raw.rows, q), " / ", winTxt(scl.rows, q)))), /* @__PURE__ */ React.createElement("p", { className: "text-xs text-neutral-500" }, "Cada par mostra a previs\xE3o sem normalizar / padronizado. Quando os dois lados coincidem, a normaliza\xE7\xE3o n\xE3o mudou a decis\xE3o naquele k, mas ela muda as dist\xE2ncias."));
}
function StepRegressao() {
  const ds = DATASETS.clientes;
  const [scaled, setScaled] = useState(false);
  const { rows } = rankNeighbors(ds, scaled);
  const mean = (k) => rows.slice(0, k).reduce((s, r) => s + Number(r.y), 0) / k;
  const cols = [{ key: "k", label: "k" }, { key: "nb", label: "Vizinhos" }, { key: "conta", label: "M\xE9dia dos y" }, { key: "yhat", label: "\u0177" }];
  const data = [1, 2, 3, 4, 5].map((k) => ({ k, nb: rows.slice(0, k).map((r) => r.n).join(", "), conta: "(" + rows.slice(0, k).map((r) => r.y).join(" + ") + ") \xF7 " + k, yhat: fmt(mean(k), 3) }));
  return /* @__PURE__ */ React.createElement("div", { className: "space-y-3 text-sm" }, /* @__PURE__ */ React.createElement(Box, { kind: "def", label: "Regress\xE3o (slides 8 e 11)" }, "Em vez de votar, a previs\xE3o \xE9 a ", /* @__PURE__ */ React.createElement("b", null, "m\xE9dia dos valores"), " dos k vizinhos: \u0177 = (1/k) \u03A3 y\u1D62."), /* @__PURE__ */ React.createElement(Pills, { value: scaled, onChange: setScaled, options: [{ value: false, label: "Valores originais" }, { value: true, label: "Padronizados" }] }), /* @__PURE__ */ React.createElement(SimpleTable, { columns: cols, rows: data }), /* @__PURE__ */ React.createElement("p", { className: "text-xs text-neutral-500" }, "Uso did\xE1tico (complemento): aqui o y \xE9 0 ou 1, ent\xE3o a m\xE9dia l\xEA-se como a fra\xE7\xE3o de vizinhos que cancelam. Em regress\xE3o de verdade o y \xE9 uma quantidade cont\xEDnua (ex.: pre\xE7o)."));
}
function StepFicha() {
  return /* @__PURE__ */ React.createElement("div", { className: "space-y-3 text-sm" }, /* @__PURE__ */ React.createElement(SimpleTable, { columns: [{ key: "a", label: "Etapa" }, { key: "b", label: "O que escrever na prova" }], rows: [
    { a: "1", b: "A f\xF3rmula d = \u221A\u03A3(x\u1D62 \u2212 y\u1D62)\xB2 e o que \xE9 cada letra." },
    { a: "2", b: "Se houver escalas diferentes: normaliza\xE7\xE3o com \u03BC e \u03C3 do treino (mostre os valores)." },
    { a: "3", b: "Cada dist\xE2ncia escrita por extenso, com os quadrados e a soma." },
    { a: "4", b: "A tabela ordenada e a marca dos k mais pr\xF3ximos." },
    { a: "5", b: "A contagem de votos e a classe vencedora (ou a m\xE9dia)." },
    { a: "6", b: "Coment\xE1rio sobre k: o que muda com k menor ou maior." }
  ] }), /* @__PURE__ */ React.createElement(Box, { kind: "warn", label: "Erros de digita\xE7\xE3o nos slides (n\xE3o repita)" }, 'Slide 15 e 16: lista sem d(x, h1). Slide 17: "d(x, j3)" mostra a conta de j2, e "\u221A(\u221217\xB2 + \u22120,1\xB2)" tem sinais errados; o certo \xE9 \u221A((\u221217)\xB2 + (\u22120,1)\xB2). Slide 20: Raquel \xE9 152,2399 e Pedro \xE9 122,0041.'), /* @__PURE__ */ React.createElement("p", { className: "text-xs text-neutral-500" }, "Todos os n\xFAmeros desta p\xE1gina s\xE3o calculados na hora pelo mesmo algoritmo que foi conferido contra Python independente. Esta p\xE1gina n\xE3o foi vista renderizada em navegador; foi validada por an\xE1lise de sintaxe e confer\xEAncia do c\xE1lculo."));
}
var LESSON = {
  title: "KNN: o c\xE1lculo completo, passo a passo",
  subtitle: "Aula 03 \xB7 dist\xE2ncia euclidiana, ordena\xE7\xE3o, vota\xE7\xE3o e k, com os exemplos dos slides 14 a 20. Troque o conjunto, a normaliza\xE7\xE3o e o k.",
  steps: [
    { title: "A f\xF3rmula e de onde pegar cada termo", body: /* @__PURE__ */ React.createElement(StepFormula, null) },
    { title: "Os dados e a amostra nova", body: /* @__PURE__ */ React.createElement(StepDados, null) },
    { title: "Cada dist\xE2ncia, escrita por extenso", body: /* @__PURE__ */ React.createElement(StepDistancias, null) },
    { title: "Ordenar e pegar os k mais pr\xF3ximos", body: /* @__PURE__ */ React.createElement(StepOrdenar, null) },
    { title: "Votar", body: /* @__PURE__ */ React.createElement(StepVotar, null) },
    { title: "Normalizar muda algo?", body: /* @__PURE__ */ React.createElement(StepNormalizar, null) },
    { title: "E em regress\xE3o? A m\xE9dia dos vizinhos", body: /* @__PURE__ */ React.createElement(StepRegressao, null) },
    { title: "Ficha para a prova", body: /* @__PURE__ */ React.createElement(StepFicha, null) }
  ]
};
function App() {
  const [st, setSt] = useState({ dsKey: "clientes", scaled: false, k: 3 });
  const value = { ...st, set: (p) => setSt((s) => ({ ...s, ...p })) };
  return /* @__PURE__ */ React.createElement(Ctx.Provider, { value }, /* @__PURE__ */ React.createElement(LessonShell, { title: LESSON.title, subtitle: LESSON.subtitle, steps: LESSON.steps }));
}
var CTX = Ctx;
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
