const { useState, useEffect, useMemo } = React;
const fmt = (v, d = 2) => {
  if (v === null || v === void 0 || !isFinite(v)) return "?";
  const r = Math.round(v * Math.pow(10, d)) / Math.pow(10, d);
  return String(r).replace("-", "\u2212").replace(".", ",");
};
const fx = (v, d = 3) => {
  if (v === null || v === void 0 || !isFinite(v)) return "?";
  const r = Math.round(v * Math.pow(10, d)) / Math.pow(10, d);
  return r.toFixed(d).replace("-", "\u2212").replace(".", ",");
};
const gcd = (a, b) => {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) {
    const t = a % b;
    a = b;
    b = t;
  }
  return a || 1;
};
const Fr = (n, d = 1) => {
  if (d < 0) {
    n = -n;
    d = -d;
  }
  const g = gcd(n, d);
  return { n: n / g, d: d / g };
};
const frAdd = (a, b) => Fr(a.n * b.d + b.n * a.d, a.d * b.d);
const frMul = (a, b) => Fr(a.n * b.n, a.d * b.d);
const frDiv = (a, b) => Fr(a.n * b.d, a.d * b.n);
const frNum = (a) => a.n / a.d;
const frStr = (a) => a.d === 1 ? String(a.n) : a.n + "/" + a.d;
const sum = (a) => a.reduce((s, x) => s + x, 0);
const vf = (b) => b ? "V" : "F";
const MODELS = [
  { id: "knn", name: "KNN (k=5)", short: "KNN (k=5)", train: 650, test: 780 },
  { id: "tree", name: "\xC1rvore de decis\xE3o (sem limite de profundidade)", short: "\xC1rvore sem limite", train: 0, test: 900 },
  { id: "rf", name: "Random Forest (100 \xE1rvores)", short: "Random Forest (100)", train: 280, test: 600 }
];
const OPTS = { A: "FFVV", B: "VFFV", C: "FVFV", D: "VVFF", E: "FVV?" };
function calcAll(testOfTree) {
  const models = MODELS.map((m) => {
    const test = m.id === "tree" && testOfTree !== void 0 ? testOfTree : m.test;
    return { ...m, test, gap: test - m.train, ratio: m.train === 0 ? null : Fr(test, m.train) };
  });
  const pick = (k, better) => models.reduce((a, b) => better(b[k], a[k]) ? b : a);
  const bestTrain = pick("train", (x, y) => x < y), bestTest = pick("test", (x, y) => x < y), worstTest = pick("test", (x, y) => x > y);
  const AF1 = bestTest.id === "tree";
  const before = 600, after = 40;
  const drop = Fr(before - after, before);
  const leak = true;
  const AF2 = !leak;
  const ex = { casual: 12, registered: 38, cnt: 12 + 38 };
  const N = 10, all = Array.from({ length: N }, (_, i) => i + 1);
  const info = (test) => {
    const tr = all.filter((d) => !test.includes(d));
    const adj = test.map((d) => [d - 1, d + 1].filter((x) => tr.includes(x)).length);
    const fut = test.map((d) => tr.filter((x) => x > d).length);
    return { test, train: tr, adj, adjTotal: sum(adj), fut, futTotal: sum(fut) };
  };
  const R = info([3, 6, 7]), T = info([8, 9, 10]);
  const AF3 = R.futTotal > 0 && T.futTotal === 0 && R.adjTotal >= T.adjTotal;
  const tsN = 12, tsK = 5, tsTest = Math.floor(tsN / (tsK + 1)), folds = [];
  for (let s = tsN - tsK * tsTest; s < tsN; s += tsTest) folds.push({ train: [1, s], test: [s + 1, s + tsTest] });
  const small = { y: 1, p: 3 }, big = { y: 100, p: 102 };
  small.ae = Math.abs(small.y - small.p);
  small.ape = Fr(small.ae, small.y);
  big.ae = Math.abs(big.y - big.p);
  big.ape = Fr(big.ae, big.y);
  const set4 = [{ y: 1, p: 3 }, { y: 2, p: 4 }, { y: 120, p: 118 }, { y: 200, p: 198 }].map((r) => ({ ...r, ae: Math.abs(r.y - r.p), ape: Fr(Math.abs(r.y - r.p), r.y) }));
  const mae4 = Fr(sum(set4.map((r) => r.ae)), 4);
  const mse4 = Fr(sum(set4.map((r) => r.ae * r.ae)), 4), rmse4 = Math.sqrt(frNum(mse4));
  const mapeAll = frDiv(set4.map((r) => r.ape).reduce(frAdd, Fr(0)), Fr(4));
  const mapeBig = frDiv(set4.slice(2).map((r) => r.ape).reduce(frAdd, Fr(0)), Fr(2));
  const AF4 = frNum(small.ape) > 10 * frNum(big.ape) && frNum(mapeAll) > 10 * frNum(mapeBig);
  const SEQ = vf(AF1) + vf(AF2) + vf(AF3) + vf(AF4);
  const LETRA = Object.keys(OPTS).filter((k) => OPTS[k] === SEQ)[0] || null;
  return {
    models,
    bestTrain: bestTrain.id,
    bestTest: bestTest.id,
    worstTest: worstTest.id,
    AF1,
    AF2,
    AF3,
    AF4,
    before,
    after,
    drop,
    ex,
    R,
    T,
    folds,
    tsN,
    tsK,
    tsTest,
    small,
    big,
    set4,
    mae4,
    mse4,
    rmse4,
    mapeAll,
    mapeBig,
    SEQ,
    LETRA
  };
}
function Stepper({ step, setStep, total, playing, setPlaying }) {
  return /* @__PURE__ */ React.createElement("div", { className: "flex items-center justify-between mt-6 gap-2" }, /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: () => setStep((s) => Math.max(0, s - 1)),
      disabled: step === 0,
      className: "px-4 py-2 rounded bg-neutral-200 text-neutral-800 font-semibold disabled:opacity-40 disabled:cursor-not-allowed hover:bg-neutral-300"
    },
    "\u2190 Anterior"
  ), /* @__PURE__ */ React.createElement("div", { className: "flex items-center gap-3 flex-wrap justify-center" }, /* @__PURE__ */ React.createElement("div", { className: "flex gap-1.5 flex-wrap justify-center max-w-xs" }, Array.from({ length: total }).map((_, i) => /* @__PURE__ */ React.createElement("button", { key: i, onClick: () => setStep(i), title: "Passo " + (i + 1), className: "w-2.5 h-2.5 rounded-full " + (i === step ? "bg-indigo-700" : "bg-neutral-300 hover:bg-neutral-400") }))), setPlaying && /* @__PURE__ */ React.createElement("button", { onClick: () => setPlaying(!playing), className: "px-3 py-1 rounded bg-neutral-200 text-xs font-semibold hover:bg-neutral-300" }, playing ? "\u275A\u275A Pausar" : "\u25B6 Tocar")), /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: () => setStep((s) => Math.min(total - 1, s + 1)),
      disabled: step === total - 1,
      className: "px-4 py-2 rounded bg-indigo-700 text-white font-semibold disabled:opacity-40 disabled:cursor-not-allowed hover:bg-indigo-800"
    },
    "Pr\xF3ximo \u2192"
  ));
}
const BOX_STYLES = {
  def: ["border-emerald-500 bg-emerald-50", "Defini\xE7\xE3o"],
  warn: ["border-red-500 bg-red-50", "Pegadinha"],
  conn: ["border-blue-500 bg-blue-50", "Conex\xE3o"],
  formula: ["border-amber-500 bg-amber-50", "F\xF3rmula"],
  compl: ["border-neutral-400 bg-neutral-100", "(complemento)"]
};
function Box({ kind, label, children }) {
  const [cls, defaultLabel] = BOX_STYLES[kind];
  return /* @__PURE__ */ React.createElement("div", { className: "border-l-4 p-3 rounded text-sm my-2 " + cls }, /* @__PURE__ */ React.createElement("b", null, label || defaultLabel, ":"), " ", children);
}
function Eq({ children }) {
  return /* @__PURE__ */ React.createElement("p", { className: "font-mono text-[13px] bg-white border border-neutral-200 rounded px-2 py-1 my-1 overflow-x-auto" }, children);
}
function SimpleTable({ columns, rows, highlightRow = -1 }) {
  return /* @__PURE__ */ React.createElement("div", { className: "overflow-x-auto" }, /* @__PURE__ */ React.createElement("table", { className: "w-full text-sm border-collapse my-2" }, /* @__PURE__ */ React.createElement("thead", null, /* @__PURE__ */ React.createElement("tr", { className: "bg-neutral-800 text-white" }, columns.map((c, i) => /* @__PURE__ */ React.createElement("th", { key: i, className: "px-2 py-1.5 text-left" }, c.label)))), /* @__PURE__ */ React.createElement("tbody", null, rows.map((r, i) => /* @__PURE__ */ React.createElement("tr", { key: i, className: "border-b border-neutral-200 align-top " + (i === highlightRow ? "bg-amber-100" : "") }, columns.map((c, j) => /* @__PURE__ */ React.createElement("td", { key: j, className: "px-2 py-1.5" }, r[c.key])))))));
}
const FONTE_STYLE = {
  slide: ["bg-violet-100 text-violet-900", "SLIDE"],
  ativ: ["bg-pink-100 text-pink-900", "ATIVIDADE 07"],
  tab: ["bg-blue-100 text-blue-900", "ENUNCIADO"],
  ant: ["bg-amber-100 text-amber-900", "J\xC1 CALCULADO"],
  agora: ["bg-emerald-100 text-emerald-900", "AGORA"],
  compl: ["bg-neutral-200 text-neutral-700", "COMPLEMENTO"]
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
  ), /* @__PURE__ */ React.createElement("p", { className: "text-xs text-neutral-500" }, "Roxo = dito nos slides \xB7 rosa = enunciado da Atividade 07 do professor \xB7 azul = dado do enunciado da prova \xB7 \xE2mbar = calculado em passo anterior \xB7 verde = sai da conta deste passo \xB7 cinza = complemento (n\xE3o est\xE1 no slide)."));
}
function Reveal({ label = "Mostrar o resultado", children }) {
  const [open, setOpen] = useState(false);
  return /* @__PURE__ */ React.createElement("div", { className: "my-2" }, !open ? /* @__PURE__ */ React.createElement("button", { onClick: () => setOpen(true), className: "px-3 py-1.5 rounded bg-amber-500 text-white text-sm font-semibold hover:bg-amber-600" }, label) : /* @__PURE__ */ React.createElement("div", { className: "fadein border border-amber-400 bg-amber-50 rounded p-3 text-sm" }, children));
}
function LessonShell({ title, subtitle, steps, intro = null, after = null }) {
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
    if (!playing) return void 0;
    const t = setInterval(() => setStep((s) => {
      if (s >= steps.length - 1) {
        setPlaying(false);
        return s;
      }
      return s + 1;
    }), 3500);
    return () => clearInterval(t);
  }, [playing, steps.length]);
  return /* @__PURE__ */ React.createElement("div", { className: "max-w-4xl mx-auto px-6 py-10" }, /* @__PURE__ */ React.createElement("h1", { className: "text-2xl font-bold text-indigo-950 mb-1" }, title), /* @__PURE__ */ React.createElement("p", { className: "text-sm text-neutral-600 mb-4" }, subtitle), intro, /* @__PURE__ */ React.createElement("div", { className: "border border-neutral-300 rounded-xl p-6 bg-white fadein", key: step }, /* @__PURE__ */ React.createElement("p", { className: "text-xs uppercase tracking-wide text-neutral-500 mb-1" }, "Passo ", step + 1, " de ", steps.length), /* @__PURE__ */ React.createElement("h2", { className: "text-lg font-bold mb-3" }, steps[step].title), steps[step].body), /* @__PURE__ */ React.createElement(Stepper, { step, setStep, total: steps.length, playing, setPlaying }), /* @__PURE__ */ React.createElement("p", { className: "text-xs text-neutral-400 mt-3 text-center" }, "Dica: use as setas \u2190 \u2192 do teclado, clique nas bolinhas ou \u25B6 Tocar."), after);
}
function RmseBars({ models, bestTestId }) {
  const W = 640, H = 270, pad = 44, max = 1e3, bw = 50;
  const y = (v) => H - 44 - v / max * (H - 80);
  return /* @__PURE__ */ React.createElement("div", { className: "overflow-x-auto" }, /* @__PURE__ */ React.createElement("svg", { viewBox: "0 0 " + W + " " + H, width: W, style: { maxWidth: "100%" }, className: "bg-white border border-neutral-200 rounded my-2" }, [0, 250, 500, 750, 1e3].map((t) => /* @__PURE__ */ React.createElement("g", { key: t }, /* @__PURE__ */ React.createElement("line", { x1: pad, x2: W - 10, y1: y(t), y2: y(t), stroke: "#e5e7eb" }), /* @__PURE__ */ React.createElement("text", { x: pad - 5, y: y(t) + 3, textAnchor: "end", fontSize: "10", fill: "#64748b" }, t))), models.map((m, i) => {
    const cx = pad + 105 + i * 190;
    return /* @__PURE__ */ React.createElement("g", { key: m.id }, /* @__PURE__ */ React.createElement("rect", { x: cx - bw - 3, y: y(m.train), width: bw, height: Math.max(y(0) - y(m.train), 1), fill: "#3b82f6" }), /* @__PURE__ */ React.createElement("rect", { x: cx + 3, y: y(m.test), width: bw, height: y(0) - y(m.test), fill: "#ef4444", stroke: m.id === bestTestId ? "#047857" : "none", strokeWidth: "3" }), /* @__PURE__ */ React.createElement("text", { x: cx - bw / 2 - 3, y: y(m.train) - 4, textAnchor: "middle", fontSize: "11", fontWeight: "700", fill: "#1e3a8a" }, m.train), /* @__PURE__ */ React.createElement("text", { x: cx + bw / 2 + 3, y: y(m.test) - 4, textAnchor: "middle", fontSize: "11", fontWeight: "700", fill: "#7f1d1d" }, m.test), /* @__PURE__ */ React.createElement("text", { x: cx, y: H - 24, textAnchor: "middle", fontSize: "11.5", fontWeight: "600", fill: "#0f172a" }, m.short));
  }), /* @__PURE__ */ React.createElement("rect", { x: W - 215, y: "8", width: "10", height: "10", fill: "#3b82f6" }), /* @__PURE__ */ React.createElement("text", { x: W - 200, y: "17", fontSize: "11", fill: "#334155" }, "RMSE de treino"), /* @__PURE__ */ React.createElement("rect", { x: W - 110, y: "8", width: "10", height: "10", fill: "#ef4444" }), /* @__PURE__ */ React.createElement("text", { x: W - 95, y: "17", fontSize: "11", fill: "#334155" }, "RMSE de teste"), /* @__PURE__ */ React.createElement("text", { x: pad, y: H - 6, fontSize: "10", fill: "#047857" }, "contorno verde = menor RMSE de teste")));
}
const pct = (fr, d = 2) => fx(frNum(fr) * 100, d) + "%";
const seqTxt = (s) => s.split("").join("-");
function makeSteps() {
  const K = calcAll();
  const M = Object.fromEntries(K.models.map((m) => [m.id, m]));
  const KNN = M.knn, TREE = M.tree, RF = M.rf;
  const H = calcAll(500);
  const trainHit = (m) => m.train;
  const statements = [
    "A \xE1rvore \xE9 a melhor op\xE7\xE3o, pois zera o RMSE de treino, enquanto a RF erra 280 bicicletas/dia mesmo nos dados que j\xE1 viu.",
    "Um colega mant\xE9m casual e registered como atributos de entrada e viu o RMSE de teste cair de 600 para 40. Como essas vari\xE1veis s\xE3o medidas no pr\xF3prio dia, isso \xE9 uma boa pr\xE1tica de modelagem.",
    "Como os dados s\xE3o uma s\xE9rie di\xE1ria, um hold-out com divis\xE3o aleat\xF3ria coloca dias vizinhos (parecidos) no treino e no teste, o que tende a deixar o RMSE de teste otimista em rela\xE7\xE3o a prever dias futuros.",
    "Na vers\xE3o hor\xE1ria do dataset, h\xE1 horas com apenas 1 ou 2 alugu\xE9is. Nesses casos, o MAPE tende a ficar inflado, pois pequenos erros absolutos viram grandes erros percentuais, o que o torna menos adequado que o MAE ou o RMSE para esses dados."
  ];
  const verdictBox = (i, ok, text) => /* @__PURE__ */ React.createElement(Reveal, { label: "Mostrar o veredito da afirma\xE7\xE3o " + (i + 1) }, /* @__PURE__ */ React.createElement("p", null, /* @__PURE__ */ React.createElement("b", null, "Afirma\xE7\xE3o ", i + 1, ": ", ok ? "VERDADEIRA (V)" : "FALSA (F)", "."), " ", text));
  const steps = [
    { title: "Enunciado (transcrito das fotos da prova)", body: /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("p", { className: "text-sm mb-2" }, /* @__PURE__ */ React.createElement("b", null, "Q2 (1,0 pt)."), " Prever os alugu\xE9is di\xE1rios de bicicletas (", /* @__PURE__ */ React.createElement("code", null, "cnt"), ") com o ", /* @__PURE__ */ React.createElement("b", null, "Bike Sharing Dataset"), " (2 anos de dados). Tr\xEAs modelos foram avaliados:"), /* @__PURE__ */ React.createElement(SimpleTable, { columns: [{ label: "Modelo", key: "m" }, { label: "RMSE Treino", key: "a" }, { label: "RMSE Teste", key: "b" }], rows: K.models.map((m) => ({ m: m.name, a: m.train, b: m.test })) }), /* @__PURE__ */ React.createElement("p", { className: "text-sm mb-1" }, "Julgue as afirma\xE7\xF5es:"), /* @__PURE__ */ React.createElement("ul", { className: "text-sm space-y-1.5 my-2" }, statements.map((s, i) => /* @__PURE__ */ React.createElement("li", { key: i }, /* @__PURE__ */ React.createElement("b", null, i + 1, "."), " ", s))), /* @__PURE__ */ React.createElement("p", { className: "text-sm" }, "Alternativas: ", /* @__PURE__ */ React.createElement("b", null, "A)"), " F-F-V-V \xB7 ", /* @__PURE__ */ React.createElement("b", null, "B)"), " V-F-F-V \xB7 ", /* @__PURE__ */ React.createElement("b", null, "C)"), " F-V-F-V \xB7 ", /* @__PURE__ */ React.createElement("b", null, "D)"), " V-V-F-F \xB7 ", /* @__PURE__ */ React.createElement("b", null, "E)"), " F-V-V-E (impresso assim)."), /* @__PURE__ */ React.createElement(Box, { kind: "warn", label: "Erro de digita\xE7\xE3o da prova" }, 'A alternativa E saiu impressa como "F-V-V-E", com a letra E no lugar do \xFAltimo V/F. Ela n\xE3o pode ser avaliada como sequ\xEAncia; de todo modo, ela j\xE1 come\xE7a com F-V e a afirma\xE7\xE3o 2 \xE9 F (veja adiante), ent\xE3o estaria eliminada.'), /* @__PURE__ */ React.createElement(Box, { kind: "compl", label: "Transcri\xE7\xE3o" }, 'O texto vem da transcri\xE7\xE3o feita das fotos (cabe\xE7alho resumido). A frase de instru\xE7\xE3o ("indique o c\xE1lculo que justifica cada afirmativa") aparece na Q1 desta prova; no padr\xE3o do professor, a justificativa com c\xE1lculo vale em toda quest\xE3o V/F. A transcri\xE7\xE3o ', /* @__PURE__ */ React.createElement("b", null, "n\xE3o informa qual \xE9 a letra correta da Q2"), ".")) },
    { title: "O que a quest\xE3o pede (em portugu\xEAs simples)", body: /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("p", { className: "mb-2" }, "S\xE3o quatro afirma\xE7\xF5es, e cada uma testa uma ideia diferente. Para cada uma voc\xEA diz V ou F ", /* @__PURE__ */ React.createElement("b", null, "e mostra o motivo, com n\xFAmero quando houver"), "; no fim, junta as quatro respostas e acha a letra."), /* @__PURE__ */ React.createElement(SimpleTable, { columns: [{ label: "Afirma\xE7\xE3o", key: "a" }, { label: "Tema", key: "t" }, { label: "Pergunta escondida", key: "p" }], rows: [
      { a: "1", t: "Comparar modelos (treino x teste)", p: "Qual \xE9 o crit\xE9rio para dizer que um modelo \xE9 o melhor?" },
      { a: "2", t: "Vazamento de dados", p: "O modelo pode usar essa coluna na hora de prever de verdade?" },
      { a: "3", t: "Valida\xE7\xE3o em s\xE9rie temporal", p: "Dividir ao acaso respeita a ordem do tempo?" },
      { a: "4", t: "Limite do MAPE", p: "O que acontece com o erro percentual quando o valor real \xE9 pequeno?" }
    ] }), /* @__PURE__ */ React.createElement(Box, { kind: "warn", label: "Onde se perde nota" }, 'Neste curso o professor j\xE1 escreveu "N\xE3o demonstrado como chegou a esta resposta!" em prova. Acertar a letra sem mostrar a conta n\xE3o vale. Para cada afirma\xE7\xE3o escreva o n\xFAmero que a decide (um gap, uma soma, um percentual).'), /* @__PURE__ */ React.createElement(Box, { kind: "warn", label: "Padr\xE3o das afirma\xE7\xF5es" }, "Quase todas misturam ", /* @__PURE__ */ React.createElement("b", null, "um fato verdadeiro"), " com ", /* @__PURE__ */ React.createElement("b", null, "uma conclus\xE3o errada"), ' (note o "pois" e o "como... isso \xE9 uma boa pr\xE1tica"). Separe o fato da conclus\xE3o e julgue a conclus\xE3o.')) },
    { title: "De onde vem cada valor", body: /* @__PURE__ */ React.createElement(Fonte, { formulas: [
      "RMSE = \u221A[ (1/n) \xB7 \u03A3 (y\u1D62 \u2212 \u0177\u1D62)\xB2 ]        (mesma unidade do alvo: bicicletas/dia)",
      "Gap = RMSE de teste \u2212 RMSE de treino        Crit\xE9rio de escolha: menor RMSE de TESTE",
      "Erro percentual de um ponto = |y \u2212 \u0177| / |y| \xD7 100%        MAPE = m\xE9dia desses erros"
    ], rows: [
      ["RMSE treino de cada modelo", "650 \xB7 0 \xB7 280", "tab", "coluna 'RMSE Treino' da tabela do enunciado"],
      ["RMSE teste de cada modelo", "780 \xB7 900 \xB7 600", "tab", "coluna 'RMSE Teste' da tabela do enunciado"],
      ["Gap", "130 \xB7 900 \xB7 320", "agora", "teste \u2212 treino, calculado no passo 4"],
      ["Erro de treino \u2260 erro real", "regra", "slide", "Aula 04, slide 2: um modelo bom no treino nem sempre funciona na pr\xE1tica"],
      ["cnt = casual + registered", "identidade", "ativ", "enunciado da Atividade 07: as duas colunas 'comp\xF5em diretamente' o alvo e n\xE3o podem ser entradas"],
      ["Regra de ouro temporal", "treino no passado, teste no futuro", "slide", "Aula 04, slide 24; hold-out temporal (25) e TimeSeriesSplit (26 e 27)"],
      ["F\xF3rmula do MAPE", "m\xE9dia de |y \u2212 \u0177| / |y|", "slide", "Aula 15, slide do MAPE (nota 15)"],
      ["MAPE quebra perto de zero", "divis\xE3o por y", "compl", "a nota 15 registra que isso n\xE3o aparecia no slide; a prova cobrou"]
    ] }) },
    { title: "Os n\xFAmeros dos tr\xEAs modelos: treino, teste, gap e raz\xE3o", body: /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement(RmseBars, { models: K.models, bestTestId: K.bestTest }), /* @__PURE__ */ React.createElement(SimpleTable, { columns: [{ label: "Modelo", key: "m" }, { label: "Treino", key: "a" }, { label: "Teste", key: "b" }, { label: "Gap = teste \u2212 treino", key: "g" }, { label: "Raz\xE3o teste \xF7 treino", key: "r" }], rows: K.models.map((m) => ({
      m: m.short,
      a: m.train,
      b: /* @__PURE__ */ React.createElement("b", null, m.test),
      g: m.test + " \u2212 " + m.train + " = " + m.gap,
      r: m.ratio ? m.test + "/" + m.train + " = " + frStr(m.ratio) + " \u2248 " + fmt(frNum(m.ratio), 2) : "indefinida (" + m.test + " \xF7 0)"
    })), highlightRow: K.models.findIndex((m) => m.id === K.bestTest) }), /* @__PURE__ */ React.createElement("p", { className: "text-sm" }, "Ordem pelo ", /* @__PURE__ */ React.createElement("b", null, "RMSE de teste"), " (menor \xE9 melhor): ", /* @__PURE__ */ React.createElement("b", null, [...K.models].sort((a, b) => a.test - b.test).map((m) => m.short + " (" + m.test + ")").join(" < ")), "."), /* @__PURE__ */ React.createElement(Box, { kind: "warn", label: "Pegadinha" }, "O gap maior ", /* @__PURE__ */ React.createElement("b", null, "n\xE3o"), " significa modelo pior. A Random Forest tem gap ", RF.gap, ", maior que o do KNN (", KNN.gap, "), e mesmo assim erra menos nos dados novos (", RF.test, " contra ", KNN.test, "). O gap serve para ", /* @__PURE__ */ React.createElement("b", null, "diagnosticar"), " overfitting; quem ", /* @__PURE__ */ React.createElement("b", null, "decide"), " o melhor modelo \xE9 o RMSE de teste."), /* @__PURE__ */ React.createElement(Reveal, { label: "Mostrar as contas do gap e da raz\xE3o" }, /* @__PURE__ */ React.createElement(Eq, null, "KNN:    " + KNN.test + " \u2212 " + KNN.train + " = " + KNN.gap + "      raz\xE3o " + KNN.test + "/" + KNN.train + " = " + frStr(KNN.ratio)), /* @__PURE__ */ React.createElement(Eq, null, "\xC1rvore: " + TREE.test + " \u2212 " + TREE.train + " = " + TREE.gap + "      raz\xE3o " + TREE.test + "/0 = indefinida"), /* @__PURE__ */ React.createElement(Eq, null, "RF:     " + RF.test + " \u2212 " + RF.train + " = " + RF.gap + "      raz\xE3o " + RF.test + "/" + RF.train + " = " + frStr(RF.ratio)))) },
    { title: "Afirma\xE7\xE3o 1: a \xE1rvore \xE9 a melhor porque zera o RMSE de treino?", body: /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement(Box, { kind: "conn", label: "A afirma\xE7\xE3o" }, statements[0]), /* @__PURE__ */ React.createElement("p", { className: "text-sm mb-2" }, /* @__PURE__ */ React.createElement("b", null, "Separe o fato da conclus\xE3o.")), /* @__PURE__ */ React.createElement(SimpleTable, { columns: [{ label: "Parte da frase", key: "p" }, { label: "Confere?", key: "c" }, { label: "N\xFAmero", key: "n" }], rows: [
      { p: "A \xE1rvore zera o RMSE de treino", c: "Sim (fato)", n: "treino da \xE1rvore = " + TREE.train },
      { p: "A RF erra 280 nos dados que j\xE1 viu", c: "Sim (fato)", n: "treino da RF = " + RF.train },
      { p: "Logo a \xE1rvore \xE9 a melhor op\xE7\xE3o", c: /* @__PURE__ */ React.createElement("b", { className: "text-red-700" }, "N\xE3o (conclus\xE3o)"), n: "teste: \xE1rvore " + TREE.test + " contra RF " + RF.test }
    ] }), /* @__PURE__ */ React.createElement("p", { className: "text-sm mb-1" }, /* @__PURE__ */ React.createElement("b", null, "Por qu\xEA."), " Erro de treino zero em uma \xE1rvore ", /* @__PURE__ */ React.createElement("b", null, "sem limite de profundidade"), " \xE9 sinal de que ela ", /* @__PURE__ */ React.createElement("b", null, "decorou"), " os exemplos (cada folha guarda um caso). O que importa \xE9 o desempenho em dados ", /* @__PURE__ */ React.createElement("b", null, "novos"), ", e ali a \xE1rvore \xE9 a pior das tr\xEAs (", TREE.test, "), com gap de ", TREE.gap, ". A Random Forest faz a m\xE9dia de muitas \xE1rvores e reduz essa vari\xE2ncia; por isso erra algo no treino (", RF.train, "), mas tem o ", /* @__PURE__ */ React.createElement("b", null, "menor RMSE de teste"), " (", RF.test, ")."), /* @__PURE__ */ React.createElement(Eq, null, "melhor no treino = " + K.models.find((m) => m.id === K.bestTrain).short + " (" + TREE.train + ")     melhor no teste = " + K.models.find((m) => m.id === K.bestTest).short + " (" + RF.test + ")     pior no teste = " + K.models.find((m) => m.id === K.worstTest).short + " (" + TREE.test + ")"), /* @__PURE__ */ React.createElement(Box, { kind: "compl", label: "Liga\xE7\xE3o com a Aula 14" }, "A queda de vari\xE2ncia pela m\xE9dia de \xE1rvores \xE9 a ideia do Bagging/Random Forest (nota 14 e li\xE7\xE3o de vi\xE9s e vari\xE2ncia). O fato de a \xE1rvore sem limite zerar o treino \xE9 a forma cl\xE1ssica de overfitting."), verdictBox(0, K.AF1, "A \xE1rvore tem o melhor RMSE de treino (0) e o pior de teste (900). O crit\xE9rio correto \xE9 o menor RMSE de teste, que \xE9 o da Random Forest (600). A conclus\xE3o da frase est\xE1 errada.")) },
    { title: "Afirma\xE7\xE3o 2: manter casual e registered como entradas", body: /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement(Box, { kind: "conn", label: "A afirma\xE7\xE3o" }, statements[1]), /* @__PURE__ */ React.createElement("p", { className: "text-sm mb-2" }, /* @__PURE__ */ React.createElement("b", null, "Passo 1: o que s\xE3o casual e registered?"), " No Bike Sharing Dataset, ", /* @__PURE__ */ React.createElement("code", null, "cnt"), " (o alvo) \xE9 a soma dos alugu\xE9is de usu\xE1rios casuais e registrados. O pr\xF3prio enunciado da Atividade 07 do professor manda ", /* @__PURE__ */ React.createElement("b", null, "n\xE3o"), " usar essas colunas como entrada, porque elas comp\xF5em diretamente o alvo."), /* @__PURE__ */ React.createElement(Eq, null, "cnt = casual + registered      exemplo ilustrativo: " + K.ex.casual + " + " + K.ex.registered + " = " + K.ex.cnt), /* @__PURE__ */ React.createElement("p", { className: "text-sm mb-2" }, /* @__PURE__ */ React.createElement("b", null, "Passo 2: o que isso faz com o modelo."), " Se as duas colunas entram como atributos, o modelo s\xF3 precisa aprender uma ", /* @__PURE__ */ React.createElement("b", null, "soma"), ' para "prever" o alvo. Isso \xE9 ', /* @__PURE__ */ React.createElement("b", null, "vazamento de informa\xE7\xE3o"), ": a resposta est\xE1 escrita nas entradas, s\xF3 de outro jeito."), /* @__PURE__ */ React.createElement(Eq, null, "queda do RMSE de teste = (" + K.before + " \u2212 " + K.after + ") / " + K.before + " = " + frStr(K.drop) + " \u2248 " + pct(K.drop, 1)), /* @__PURE__ */ React.createElement("p", { className: "text-sm mb-2" }, "Uma melhora de ", pct(K.drop, 1), ' s\xF3 por incluir duas colunas n\xE3o \xE9 "modelo melhor": \xE9 ', /* @__PURE__ */ React.createElement("b", null, "desempenho artificialmente alto"), ", a mesma assinatura do vazamento descrita no slide 19 da Aula 04 (RMSE 40 contra 600)."), /* @__PURE__ */ React.createElement("p", { className: "text-sm mb-2" }, /* @__PURE__ */ React.createElement("b", null, "Passo 3: a justificativa da frase."), ' "S\xE3o medidas no pr\xF3prio dia" \xE9 justamente o problema, n\xE3o a defesa. Na hora de prever o dia, voc\xEA ainda ', /* @__PURE__ */ React.createElement("b", null, "n\xE3o tem"), " quantos alugu\xE9is casuais e registrados houve: eles s\xF3 s\xE3o conhecidos depois que o dia acontece, junto com o alvo. Um modelo que depende delas n\xE3o funciona em produ\xE7\xE3o."), /* @__PURE__ */ React.createElement(Box, { kind: "compl", label: "(complemento)" }, "Vazamento do ", /* @__PURE__ */ React.createElement("i", null, "alvo"), " pelas entradas (target leakage) \xE9 um tipo de vazamento; os exemplos do slide 19 s\xE3o de outro tipo (normalizar antes de dividir, ajustar com o teste). O conceito geral (informa\xE7\xE3o indevida inflando o desempenho) \xE9 o mesmo."), verdictBox(1, K.AF2, "casual + registered = cnt: manter essas colunas \xE9 vazamento, e o RMSE de 40 \xE9 artificial. A frase conclui o contr\xE1rio do correto.")) },
    { title: "Afirma\xE7\xE3o 3: hold-out aleat\xF3rio em s\xE9rie temporal", body: /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement(Box, { kind: "conn", label: "A afirma\xE7\xE3o" }, statements[2]), /* @__PURE__ */ React.createElement("p", { className: "text-sm mb-2" }, /* @__PURE__ */ React.createElement("b", null, "Regra de ouro (Aula 04, slide 24):"), " em s\xE9rie temporal, ", /* @__PURE__ */ React.createElement("b", null, "treino no passado, teste no futuro"), ". Dividir ao acaso embaralha os dias e causa vazamento temporal (look-ahead): o modelo aprende com o futuro para prever o passado."), /* @__PURE__ */ React.createElement("p", { className: "text-sm mb-1" }, /* @__PURE__ */ React.createElement("b", null, "Exemplo ilustrativo"), " (10 dias numerados em ordem; as duas divis\xF5es foram escolhidas por n\xF3s, 7 dias de treino e 3 de teste):"), /* @__PURE__ */ React.createElement(SimpleTable, { columns: [{ label: "Divis\xE3o", key: "d" }, { label: "Dias de teste", key: "t" }, { label: "Dias de treino", key: "r" }, { label: "Vizinhos de cada dia de teste que est\xE3o no treino", key: "a" }, { label: "Dias de treino POSTERIORES a cada dia de teste", key: "f" }], rows: [
      { d: "Aleat\xF3ria", t: K.R.test.join(", "), r: K.R.train.join(", "), a: K.R.test.map((d, i) => "dia " + d + ": " + K.R.adj[i]).join(" \xB7 ") + "  (total " + K.R.adjTotal + ")", f: K.R.test.map((d, i) => "dia " + d + ": " + K.R.fut[i]).join(" \xB7 ") + "  (total " + K.R.futTotal + ")" },
      { d: "Temporal (corte no tempo)", t: K.T.test.join(", "), r: "1 a 7", a: K.T.test.map((d, i) => "dia " + d + ": " + K.T.adj[i]).join(" \xB7 ") + "  (total " + K.T.adjTotal + ")", f: K.T.test.map((d, i) => "dia " + d + ": " + K.T.fut[i]).join(" \xB7 ") + "  (total " + K.T.futTotal + ")" }
    ] }), /* @__PURE__ */ React.createElement("p", { className: "text-sm mb-2" }, "Na divis\xE3o aleat\xF3ria, o teste tem dias ", /* @__PURE__ */ React.createElement("b", null, "colados"), " a dias de treino (vizinhos parecidos) e o treino cont\xE9m ", K.R.futTotal, ' combina\xE7\xF5es "dia de treino posterior a um dia de teste", ou seja, o modelo viu o futuro dos dias que vai prever. Na temporal, nenhum dia de treino vem depois de um dia de teste (', K.T.futTotal, '). Como o modelo "j\xE1 viu" dias quase iguais aos de teste, o erro de teste sai ', /* @__PURE__ */ React.createElement("b", null, "menor do que seria ao prever dias realmente futuros"), ": um RMSE de teste ", /* @__PURE__ */ React.createElement("b", null, "otimista"), "."), /* @__PURE__ */ React.createElement(Box, { kind: "compl", label: "(complemento)" }, "Que dias vizinhos s\xE3o parecidos (autocorrela\xE7\xE3o) \xE9 uma ideia da afirma\xE7\xE3o, n\xE3o do slide. O slide traz a regra de ouro, o hold-out temporal e o TimeSeriesSplit."), verdictBox(2, K.AF3, "A divis\xE3o aleat\xF3ria mistura passado e futuro e p\xF5e dias parecidos dos dois lados; o RMSE de teste fica otimista para prever o futuro. A frase est\xE1 certa.")) },
    { title: "Como validar certo em s\xE9rie temporal (hold-out temporal e TimeSeriesSplit)", body: /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("p", { className: "text-sm mb-2" }, "Dois rem\xE9dios do slide: ", /* @__PURE__ */ React.createElement("b", null, "hold-out temporal"), " (um corte no tempo; n\xE3o embaralha e n\xE3o usa ", /* @__PURE__ */ React.createElement("code", null, "random_state"), ", mas ainda \xE9 uma divis\xE3o s\xF3) e ", /* @__PURE__ */ React.createElement("b", null, "TimeSeriesSplit"), " (walk-forward: o treino cresce a cada fold e o teste \xE9 sempre o bloco seguinte)."), /* @__PURE__ */ React.createElement("p", { className: "text-sm mb-1" }, "Exemplo com ", K.tsN, " dias e ", /* @__PURE__ */ React.createElement("code", null, "n_splits=", K.tsK), " (tamanho do teste = ", K.tsN, " \xF7 (", K.tsK, " + 1) = ", K.tsTest, " dias, regra documentada do sklearn):"), /* @__PURE__ */ React.createElement(SimpleTable, { columns: [{ label: "Fold", key: "f" }, { label: "Treino (dias)", key: "t" }, { label: "Teste (dias)", key: "e" }], rows: K.folds.map((f, i) => ({ f: i + 1, t: "1 a " + f.train[1] + "  (" + f.train[1] + " dias)", e: f.test[0] + " a " + f.test[1] })) }), /* @__PURE__ */ React.createElement("p", { className: "text-sm" }, "O teste de cada fold \xE9 sempre posterior ao seu treino, ent\xE3o n\xE3o h\xE1 dado do futuro no treino. A m\xE9dia dos ", K.tsK, " RMSE e o desvio padr\xE3o mostram a estabilidade (como no k-fold)."), /* @__PURE__ */ React.createElement(Box, { kind: "compl", label: "(complemento)" }, "A tabela de tamanhos (teste = N \xF7 (n_splits + 1)) segue a documenta\xE7\xE3o do scikit-learn e n\xE3o foi verificada online nesta sess\xE3o; o slide s\xF3 mostra o c\xF3digo e a ideia.")) },
    { title: "Afirma\xE7\xE3o 4: MAPE com poucos alugu\xE9is por hora", body: /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement(Box, { kind: "conn", label: "A afirma\xE7\xE3o" }, statements[3]), /* @__PURE__ */ React.createElement("p", { className: "text-sm mb-2" }, /* @__PURE__ */ React.createElement("b", null, "A conta do MAPE divide pelo valor real."), " O mesmo erro absoluto vira um percentual enorme quando o valor real \xE9 pequeno:"), /* @__PURE__ */ React.createElement(SimpleTable, { columns: [{ label: "Valor real y", key: "y" }, { label: "Previs\xE3o \u0177", key: "p" }, { label: "Erro absoluto |y \u2212 \u0177|", key: "a" }, { label: "Erro percentual |y \u2212 \u0177| / |y|", key: "e" }], rows: [
      { y: K.small.y, p: K.small.p, a: K.small.ae, e: /* @__PURE__ */ React.createElement("b", null, K.small.ae + "/" + K.small.y + " = " + pct(K.small.ape, 0)) },
      { y: K.big.y, p: K.big.p, a: K.big.ae, e: /* @__PURE__ */ React.createElement("b", null, K.big.ae + "/" + K.big.y + " = " + pct(K.big.ape, 0)) }
    ] }), /* @__PURE__ */ React.createElement("p", { className: "text-sm mb-2" }, "O erro absoluto \xE9 o mesmo (", K.small.ae, " em ambos), mas o percentual \xE9 ", frNum(frDiv(K.small.ape, K.big.ape)), " vezes maior no ponto de valor real 1. Agora um conjunto com 2 horas de poucos alugu\xE9is e 2 de muitos, todas com erro absoluto 2:"), /* @__PURE__ */ React.createElement(SimpleTable, { columns: [{ label: "Hora", key: "h" }, { label: "y", key: "y" }, { label: "\u0177", key: "p" }, { label: "|y \u2212 \u0177|", key: "a" }, { label: "Erro percentual", key: "e" }], rows: K.set4.map((r, i) => ({ h: i + 1, y: r.y, p: r.p, a: r.ae, e: r.ae + "/" + r.y + " = " + pct(r.ape, 2) })) }), /* @__PURE__ */ React.createElement(Eq, null, "MAE = " + frStr(K.mae4) + "      RMSE = \u221A" + frStr(K.mse4) + " = " + fmt(K.rmse4, 0) + "      MAPE = " + frStr(K.mapeAll) + " \u2248 " + pct(K.mapeAll, 2)), /* @__PURE__ */ React.createElement("p", { className: "text-sm mb-2" }, 'MAE e RMSE dizem "erro de ', frStr(K.mae4), ' alugu\xE9is" em qualquer hora, o que \xE9 coerente. O MAPE sai em ', pct(K.mapeAll, 1), " s\xF3 por causa das duas primeiras horas; olhando apenas as duas horas de muitos alugu\xE9is ele seria ", pct(K.mapeBig, 2), "."), /* @__PURE__ */ React.createElement(Box, { kind: "compl", label: "(complemento)" }, "Se algum valor real for 0, a divis\xE3o por zero deixa o MAPE indefinido; segundo a nota 15 isso n\xE3o aparecia no slide, e a prova cobrou o racioc\xEDnio. O scikit-learn evita o erro trocando o denominador por um n\xFAmero min\xFAsculo, o que gera um percentual gigantesco (n\xE3o verificado online nesta sess\xE3o)."), verdictBox(3, K.AF4, "Erros absolutos pequenos viram percentuais enormes quando o valor real \xE9 1 ou 2, e o MAPE de todo o conjunto fica inflado. MAE e RMSE ficam na escala dos alugu\xE9is e n\xE3o t\xEAm esse problema. A frase est\xE1 certa.")) },
    { title: "A sequ\xEAncia e a alternativa (por elimina\xE7\xE3o)", body: /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement(Eq, null, "1 = " + vf(K.AF1) + "   2 = " + vf(K.AF2) + "   3 = " + vf(K.AF3) + "   4 = " + vf(K.AF4) + "   \u2192   " + seqTxt(K.SEQ)), /* @__PURE__ */ React.createElement(SimpleTable, { columns: [{ label: "Alternativa", key: "a" }, { label: "Sequ\xEAncia", key: "s" }, { label: "Confere?", key: "c" }], rows: Object.keys(OPTS).map((k) => ({
      a: /* @__PURE__ */ React.createElement("b", null, k),
      s: seqTxt(OPTS[k]),
      c: OPTS[k] === K.SEQ ? /* @__PURE__ */ React.createElement("b", { className: "text-emerald-700" }, "SIM, alternativa ", k) : "n\xE3o: " + OPTS[k].split("").map((x, i) => x === "?" ? "o item " + (i + 1) + " saiu impresso como 'E' (n\xE3o avali\xE1vel)" : x !== K.SEQ[i] ? "a afirma\xE7\xE3o " + (i + 1) + " diverge" : null).filter(Boolean).join(", ")
    })), highlightRow: K.LETRA ? Object.keys(OPTS).indexOf(K.LETRA) : -1 }), /* @__PURE__ */ React.createElement("p", { className: "text-sm mb-1" }, /* @__PURE__ */ React.createElement("b", null, "Atalho por elimina\xE7\xE3o"), " (confira sempre as quatro, mas isto mostra a l\xF3gica): a afirma\xE7\xE3o 1 \xE9 F, o que elimina B e D (come\xE7am com V); a afirma\xE7\xE3o 2 \xE9 F, o que elimina C e E (segunda letra V). Sobra ", /* @__PURE__ */ React.createElement("b", null, "A"), "."), /* @__PURE__ */ React.createElement(Box, { kind: "def", label: "Resposta" }, "Alternativa ", /* @__PURE__ */ React.createElement("b", null, K.LETRA), " (", seqTxt(K.SEQ), ")."), /* @__PURE__ */ React.createElement(Box, { kind: "warn", label: "A conferir" }, "A transcri\xE7\xE3o das fotos n\xE3o registra qual letra o professor marcou como correta na Q2. A letra A sai do c\xE1lculo acima; vale conferir contra o gabarito do professor.")) },
    { title: "As armadilhas desta quest\xE3o (fato certo, conclus\xE3o errada)", body: /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement(SimpleTable, { columns: [{ label: "#", key: "n" }, { label: "Fato dentro da frase", key: "f" }, { label: "Conclus\xE3o da frase", key: "c" }, { label: "Veredito", key: "v" }], rows: [
      { n: 1, f: "\xC1rvore tem RMSE de treino 0 (certo)", c: "Logo \xE9 a melhor (errado: o crit\xE9rio \xE9 o teste)", v: /* @__PURE__ */ React.createElement("b", null, vf(K.AF1)) },
      { n: 2, f: "Vari\xE1veis s\xE3o medidas no pr\xF3prio dia (certo)", c: "Logo \xE9 boa pr\xE1tica (errado: \xE9 vazamento)", v: /* @__PURE__ */ React.createElement("b", null, vf(K.AF2)) },
      { n: 3, f: "Hold-out aleat\xF3rio mistura dias vizinhos (certo)", c: "RMSE de teste fica otimista (certo)", v: /* @__PURE__ */ React.createElement("b", null, vf(K.AF3)) },
      { n: 4, f: "Poucos alugu\xE9is por hora (certo)", c: "MAPE fica inflado e \xE9 menos adequado (certo)", v: /* @__PURE__ */ React.createElement("b", null, vf(K.AF4)) }
    ] }), /* @__PURE__ */ React.createElement("ul", { className: "text-sm list-disc pl-5 space-y-1 mt-2" }, /* @__PURE__ */ React.createElement("li", null, /* @__PURE__ */ React.createElement("b", null, '"RMSE de treino zero" \xE9 alarme, n\xE3o pr\xEAmio.'), " Modelo sem limite de complexidade que acerta tudo no treino quase sempre decorou."), /* @__PURE__ */ React.createElement("li", null, /* @__PURE__ */ React.createElement("b", null, '"Mais atributos, menor erro" pode ser trapa\xE7a.'), " Antes de comemorar uma queda enorme (600 para 40), pergunte se aquela coluna existiria na hora de prever."), /* @__PURE__ */ React.createElement("li", null, /* @__PURE__ */ React.createElement("b", null, "S\xE9rie temporal pede divis\xE3o temporal."), ' Se a prova diz "dados di\xE1rios" ou "s\xE9rie", pense em passado e futuro.'), /* @__PURE__ */ React.createElement("li", null, /* @__PURE__ */ React.createElement("b", null, "Nenhuma m\xE9trica serve para tudo."), " O MAPE compara escalas, mas quebra com valores pequenos ou zero; por isso a nota 15 recomenda reportar MAE, MSE, RMSE e MAPE juntos."))) },
    { title: "E se mudasse...? (hip\xF3teses para treinar o racioc\xEDnio)", body: /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement(SimpleTable, { columns: [{ label: "Mudan\xE7a", key: "m" }, { label: "O que acontece", key: "o" }], rows: [
      { m: "A \xE1rvore tivesse RMSE de teste 500 (hip\xF3tese nossa), mantendo treino 0", o: "O menor teste passaria a ser o da \xE1rvore (" + H.models.find((x) => x.id === H.bestTest).short + ", " + H.models.find((x) => x.id === H.bestTest).test + ") e a conclus\xE3o 'a \xE1rvore \xE9 a melhor' seria verdadeira. Mas o motivo continuaria errado: n\xE3o \xE9 'zerar o treino', \xE9 ter o menor teste. O crit\xE9rio decide, n\xE3o o treino." },
      { m: "O colega removesse casual e registered", o: "A informa\xE7\xE3o que vazava some e o RMSE de teste volta a um valor realista (o enunciado d\xE1 600 como refer\xEAncia). O erro de 40 desaparece." },
      { m: "O hold-out fosse temporal (corte no tempo)", o: "O RMSE de teste tende a subir um pouco (resultado menos otimista e mais honesto para prever dias futuros). Sem n\xFAmero: depende dos dados." },
      { m: "Houvesse horas com 0 alugu\xE9is", o: "O MAPE fica indefinido nessas horas (divis\xE3o por zero); MAE e RMSE continuam funcionando." },
      { m: "Fosse uma vers\xE3o sem s\xE9rie temporal (dados independentes)", o: "O hold-out aleat\xF3rio voltaria a ser adequado (estratificado, se houver desbalanceamento); a cr\xEDtica da afirma\xE7\xE3o 3 deixaria de valer." }
    ] }), /* @__PURE__ */ React.createElement(Box, { kind: "compl", label: "(complemento)" }, "Os cen\xE1rios s\xE3o hip\xF3teses de estudo, n\xE3o fazem parte do enunciado; s\xF3 os n\xFAmeros 600, 40 e a tabela dos tr\xEAs modelos v\xEAm da prova.")) },
    { title: "Modelo de resposta para escrever na prova", body: /* @__PURE__ */ React.createElement("div", { className: "text-sm space-y-1.5" }, /* @__PURE__ */ React.createElement("p", null, /* @__PURE__ */ React.createElement("b", null, "Crit\xE9rio."), " Escolho o modelo pelo RMSE de ", /* @__PURE__ */ React.createElement("b", null, "teste"), " (erro em dados novos), n\xE3o pelo de treino (Aula 04: erro de treino \u2260 erro real)."), /* @__PURE__ */ React.createElement("p", null, /* @__PURE__ */ React.createElement("b", null, "1 (F)."), " \xC1rvore: treino ", TREE.train, ", teste ", TREE.test, ", gap ", TREE.test, " \u2212 ", TREE.train, " = ", TREE.gap, ": decorou os dados (overfitting). RF: treino ", RF.train, ", teste ", RF.test, ", gap ", RF.gap, ". KNN: teste ", KNN.test, ". Menor teste = Random Forest (", RF.test, "), n\xE3o a \xE1rvore."), /* @__PURE__ */ React.createElement("p", null, /* @__PURE__ */ React.createElement("b", null, "2 (F)."), " cnt = casual + registered; usar as duas colunas \xE9 vazamento (o alvo escrito de outro jeito). Queda de (", K.before, " \u2212 ", K.after, ")/", K.before, " = ", pct(K.drop, 1), " \xE9 artificial. Elas s\xF3 s\xE3o conhecidas depois do dia, ent\xE3o n\xE3o existem na hora de prever."), /* @__PURE__ */ React.createElement("p", null, /* @__PURE__ */ React.createElement("b", null, "3 (V)."), " S\xE9rie temporal: regra de ouro treino no passado, teste no futuro. Divis\xE3o aleat\xF3ria p\xF5e dias vizinhos e dias futuros no treino e deixa o RMSE de teste otimista; o correto \xE9 hold-out temporal ou TimeSeriesSplit."), /* @__PURE__ */ React.createElement("p", null, /* @__PURE__ */ React.createElement("b", null, "4 (V)."), " MAPE = m\xE9dia de |y \u2212 \u0177|/|y|: com y = ", K.small.y, " e erro ", K.small.ae, ", ", pct(K.small.ape, 0), "; com y = ", K.big.y, " e o mesmo erro, ", pct(K.big.ape, 0), ". Valores pequenos inflam o MAPE (indefinido se y = 0); MAE e RMSE ficam na escala dos alugu\xE9is."), /* @__PURE__ */ React.createElement("p", null, /* @__PURE__ */ React.createElement("b", null, "Sequ\xEAncia:"), " ", seqTxt(K.SEQ), " \u2192 alternativa ", /* @__PURE__ */ React.createElement("b", null, K.LETRA), ".")) }
  ];
  return { steps, K };
}
function App() {
  const built = useMemo(() => makeSteps(), []);
  return /* @__PURE__ */ React.createElement(
    LessonShell,
    {
      title: "Gabarito animado \u2014 AV1 Parte 2 \xB7 Quest\xE3o 2 (Bike Sharing)",
      subtitle: "Compara\xE7\xE3o de modelos de regress\xE3o (RMSE de treino x teste), vazamento de dados, valida\xE7\xE3o em s\xE9rie temporal e limite do MAPE. Enunciado transcrito das fotos da prova; todos os n\xFAmeros e os V/F s\xE3o calculados pelo c\xF3digo.",
      steps: built.steps,
      intro: /* @__PURE__ */ React.createElement(Box, { kind: "def", label: "Como usar" }, "Tente cada afirma\xE7\xE3o no papel primeiro. Os vereditos ficam atr\xE1s do bot\xE3o amarelo; avance com ", /* @__PURE__ */ React.createElement("b", null, "Pr\xF3ximo"), " (ou \u25B6 Tocar). A resposta \xE9 constru\xEDda passo a passo, igual ao que se espera na folha de prova.")
    }
  );
}
ReactDOM.createRoot(document.getElementById("root")).render(/* @__PURE__ */ React.createElement(App, null));
