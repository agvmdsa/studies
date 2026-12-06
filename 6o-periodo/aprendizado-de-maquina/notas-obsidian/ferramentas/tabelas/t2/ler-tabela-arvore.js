const C = { "arv": { "pdf": { "raiz": [4, 2], "giniRaiz": [4, 9], "attrs": [{ "nome": "N\xEDvel do Rio", "ramos": [{ "valor": "Alto", "cont": [1, 1], "gini": [1, 2] }, { "valor": "M\xE9dio", "cont": [2, 0], "gini": [0, 1] }, { "valor": "Baixo", "cont": [1, 1], "gini": [1, 2] }], "pond": [1, 3], "simples": [1, 3] }, { "nome": "Chuva Recente", "ramos": [{ "valor": "Forte", "cont": [1, 2], "gini": [4, 9] }, { "valor": "Fraca", "cont": [3, 0], "gini": [0, 1] }], "pond": [2, 9], "simples": [2, 9] }], "melhor": 1, "erroContarAtributo": { "cont": [3, 3], "gini": [1, 2] } }, "A": { "raiz": [4, 2], "giniRaiz": [4, 9], "attrs": [{ "nome": "Faixa Et\xE1ria", "ramos": [{ "valor": "Jovem", "cont": [2, 0], "gini": [0, 1] }, { "valor": "Adulto", "cont": [1, 1], "gini": [1, 2] }, { "valor": "Idoso", "cont": [1, 1], "gini": [1, 2] }], "pond": [1, 3], "simples": [1, 3] }, { "nome": "Engajamento", "ramos": [{ "valor": "Alto", "cont": [1, 2], "gini": [4, 9] }, { "valor": "Baixo", "cont": [3, 0], "gini": [0, 1] }], "pond": [2, 9], "simples": [2, 9] }], "melhor": 1, "erroContarAtributo": { "cont": [3, 3], "gini": [1, 2] } }, "B": { "raiz": [4, 2], "giniRaiz": [4, 9], "attrs": [{ "nome": "Localiza\xE7\xE3o", "ramos": [{ "valor": "Pr\xF3xima", "cont": [2, 0], "gini": [0, 1] }, { "valor": "M\xE9dia", "cont": [1, 1], "gini": [1, 2] }, { "valor": "Distante", "cont": [1, 1], "gini": [1, 2] }], "pond": [1, 3], "simples": [1, 3] }, { "nome": "Valor", "ramos": [{ "valor": "Alto", "cont": [3, 0], "gini": [0, 1] }, { "valor": "Baixo", "cont": [1, 2], "gini": [4, 9] }], "pond": [2, 9], "simples": [2, 9] }], "melhor": 1, "erroContarAtributo": { "cont": [3, 3], "gini": [1, 2] } } }, "val": { "pdf": { "n": 30, "unico": 96, "rep": { "media": [424, 5], "amp": 25, "sq": [2014, 5], "s2": [1007, 10], "sigma2": [2014, 25], "s": 10.0349, "sigma": 8.9755 }, "kf": { "media": [85, 1], "amp": 4, "sq": [10, 1], "s2": [5, 2], "sigma2": [2, 1], "s": 1.5811, "sigma": 1.4142 }, "loo": 85, "tema": "previs\xE3o de eventos raros de alagamento", "reg": "registros hist\xF3ricos", "um": "registro", "teste": [9, 1], "testeInt": 9, "treinoInt": 21, "fold": [6, 1], "mediaOutros": [849, 10], "unicoIgualPrimeiraRep": true }, "A": { "n": 50, "unico": 94, "rep": { "media": [82, 1], "amp": 26, "sq": [426, 1], "s2": [213, 2], "sigma2": [426, 5], "s": 10.3199, "sigma": 9.2304 }, "kf": { "media": [82, 1], "amp": 4, "sq": [10, 1], "s2": [5, 2], "sigma2": [2, 1], "s": 1.5811, "sigma": 1.4142 }, "loo": 82, "tema": "previs\xE3o de churn de clientes", "reg": "clientes", "um": "cliente", "teste": [15, 1], "testeInt": 15, "treinoInt": 35, "fold": [10, 1], "mediaOutros": [82, 1], "unicoIgualPrimeiraRep": true }, "B": { "n": 45, "unico": 95, "rep": { "media": [83, 1], "amp": 26, "sq": [426, 1], "s2": [213, 2], "sigma2": [426, 5], "s": 10.3199, "sigma": 9.2304 }, "kf": { "media": [84, 1], "amp": 4, "sq": [10, 1], "s2": [5, 2], "sigma2": [2, 1], "s": 1.5811, "sigma": 1.4142 }, "loo": 84, "tema": "detectar pedidos fraudulentos", "reg": "pedidos", "um": "pedido", "teste": [27, 2], "testeInt": 14, "treinoInt": 31, "fold": [9, 1], "mediaOutros": [167, 2], "unicoIgualPrimeiraRep": true } }, "parque": { "ramos": [{ "valor": "Ensolarado", "cont": [1, 3], "gini": [3, 8] }, { "valor": "Nublado", "cont": [2, 0], "gini": [0, 1] }, { "valor": "Chuvoso", "cont": [2, 2], "gini": [1, 2] }], "pond": [7, 20], "simples": [7, 24], "raiz": [5, 5], "giniRaiz": [1, 2] } };
const { useState, useEffect, useMemo } = React;
const fx = (v, d = 3) => {
  if (v === null || v === void 0 || !isFinite(v)) return "?";
  const r = Math.round(v * Math.pow(10, d)) / Math.pow(10, d);
  return r.toFixed(d).replace("-", "\u2212").replace(".", ",");
};
const fmt = (v, d = 2) => {
  if (v === null || v === void 0 || !isFinite(v)) return "?";
  const r = Math.round(v * Math.pow(10, d)) / Math.pow(10, d);
  return String(r).replace("-", "\u2212").replace(".", ",");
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
const frSub = (a, b) => Fr(a.n * b.d - b.n * a.d, a.d * b.d);
const frMul = (a, b) => Fr(a.n * b.n, a.d * b.d);
const frDiv = (a, b) => Fr(a.n * b.d, a.d * b.n);
const frNum = (a) => a.n / a.d;
const frStr = (a) => a.d === 1 ? String(a.n) : a.n + "/" + a.d;
const frEq = (a, pair) => a.n === pair[0] && a.d === pair[1];
const sum = (a) => a.reduce((s, x) => s + x, 0);
const giniFr = (counts) => {
  const N = sum(counts);
  if (N === 0) return Fr(0);
  return Fr(N * N - sum(counts.map((c) => c * c)), N * N);
};
function giniExpr(counts) {
  const N = sum(counts);
  const S = sum(counts.map((c) => c * c));
  const terms = counts.map((c) => "(" + c + "/" + N + ")\xB2").join(" + ");
  const red = Fr(N * N - S, N * N);
  const raw = N * N - S + "/" + N * N;
  return "1 \u2212 [" + terms + "] = 1 \u2212 " + S + "/" + N * N + " = " + raw + (frStr(red) !== raw ? " = " + frStr(red) : "") + " \u2248 " + fx(frNum(red), 3);
}
const BOX_STYLES = {
  def: ["border-emerald-500 bg-emerald-50", "Defini\xE7\xE3o"],
  tip: ["border-sky-500 bg-sky-50", "Dica"],
  warn: ["border-red-500 bg-red-50", "Pegadinha"],
  conn: ["border-blue-500 bg-blue-50", "Conex\xE3o"],
  formula: ["border-amber-500 bg-amber-50", "F\xF3rmula"],
  compl: ["border-neutral-400 bg-neutral-100", "(complemento)"],
  ok: ["border-emerald-600 bg-emerald-50", "Certo"]
};
function Box({ kind, label, children }) {
  const [cls, defaultLabel] = BOX_STYLES[kind];
  return /* @__PURE__ */ React.createElement("div", { className: "border-l-4 p-3 rounded text-sm my-2 " + cls }, /* @__PURE__ */ React.createElement("b", null, label || defaultLabel, ":"), " ", children);
}
function Eq({ children }) {
  return /* @__PURE__ */ React.createElement("p", { className: "font-mono text-sm bg-white border border-neutral-200 rounded px-2 py-1 my-1 overflow-x-auto" }, children);
}
function SimpleTable({ columns, rows }) {
  return /* @__PURE__ */ React.createElement("div", { className: "overflow-x-auto" }, /* @__PURE__ */ React.createElement("table", { className: "w-full text-sm border-collapse my-2" }, /* @__PURE__ */ React.createElement("thead", null, /* @__PURE__ */ React.createElement("tr", { className: "bg-neutral-800 text-white" }, columns.map((c, i) => /* @__PURE__ */ React.createElement("th", { key: i, className: "px-2 py-1.5 text-left" }, c.label)))), /* @__PURE__ */ React.createElement("tbody", null, rows.map((r, i) => /* @__PURE__ */ React.createElement("tr", { key: i, className: "border-b border-neutral-200 align-top " + (r._hl ? "bg-amber-100" : "") }, columns.map((c, j) => /* @__PURE__ */ React.createElement("td", { key: j, className: "px-2 py-1.5" }, r[c.key])))))));
}
function Tag({ color, children }) {
  return /* @__PURE__ */ React.createElement("span", { className: "inline-block text-xs font-bold rounded px-1.5 py-0.5 mr-1 " + color }, children);
}
function Reveal({ label = "Mostrar o resultado", children }) {
  const [open, setOpen] = useState(typeof window !== "undefined" && !!window.__REVEAL_ALL__);
  return /* @__PURE__ */ React.createElement("div", { className: "my-2" }, !open && /* @__PURE__ */ React.createElement("button", { className: "px-3 py-1.5 rounded bg-amber-500 text-white text-sm font-semibold hover:bg-amber-600", onClick: () => setOpen(true) }, label), open && /* @__PURE__ */ React.createElement("div", { className: "fadein" }, children));
}
function Quiz({ q, options, correct, explain }) {
  const [pick, setPick] = useState(null);
  return /* @__PURE__ */ React.createElement("div", { className: "border border-neutral-300 rounded-lg p-3 my-3 bg-white" }, /* @__PURE__ */ React.createElement("p", { className: "text-sm font-semibold mb-2" }, q), /* @__PURE__ */ React.createElement("div", { className: "flex flex-wrap gap-2" }, options.map((o, i) => {
    const chosen = pick === i;
    const good = i === correct;
    const cls = pick === null ? "bg-neutral-100 hover:bg-neutral-200 border-neutral-300" : good ? "bg-emerald-100 border-emerald-500" : chosen ? "bg-red-100 border-red-500" : "bg-neutral-50 border-neutral-200 opacity-60";
    return /* @__PURE__ */ React.createElement("button", { key: i, className: "px-3 py-1.5 rounded border text-sm " + cls, onClick: () => setPick(i) }, o);
  })), pick !== null && /* @__PURE__ */ React.createElement("p", { className: "text-sm mt-2 " + (pick === correct ? "text-emerald-800" : "text-red-800") }, /* @__PURE__ */ React.createElement("b", null, pick === correct ? "Certo." : "N\xE3o. A resposta \xE9 " + options[correct] + "."), " ", explain));
}
function Stepper({ step, setStep, total, playing, setPlaying }) {
  return /* @__PURE__ */ React.createElement("div", { className: "flex items-center justify-between mt-4 gap-3 flex-wrap" }, /* @__PURE__ */ React.createElement("button", { className: "px-3 py-1.5 rounded border border-neutral-300 bg-white text-sm disabled:opacity-40", disabled: step === 0, onClick: () => setStep(step - 1) }, "\u2190 Anterior"), /* @__PURE__ */ React.createElement("div", { className: "flex gap-1.5 flex-wrap" }, Array.from({ length: total }, (_, i) => /* @__PURE__ */ React.createElement(
    "button",
    {
      key: i,
      "aria-label": "Passo " + (i + 1),
      onClick: () => setStep(i),
      className: "w-3 h-3 rounded-full " + (i === step ? "bg-indigo-700" : i < step ? "bg-indigo-300" : "bg-neutral-300")
    }
  ))), /* @__PURE__ */ React.createElement("div", { className: "flex gap-2" }, /* @__PURE__ */ React.createElement("button", { className: "px-3 py-1.5 rounded border border-neutral-300 bg-white text-sm", onClick: () => setPlaying(!playing) }, playing ? "\u275A\u275A Pausar" : "\u25B6 Tocar"), /* @__PURE__ */ React.createElement("button", { className: "px-3 py-1.5 rounded bg-indigo-700 text-white text-sm disabled:opacity-40", disabled: step === total - 1, onClick: () => setStep(step + 1) }, "Pr\xF3ximo \u2192")));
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
    if (!playing) return void 0;
    const t = setInterval(() => setStep((s) => {
      if (s >= steps.length - 1) {
        setPlaying(false);
        return s;
      }
      return s + 1;
    }), 6e3);
    return () => clearInterval(t);
  }, [playing, steps.length]);
  return /* @__PURE__ */ React.createElement("div", { className: "max-w-4xl mx-auto px-6 py-10" }, /* @__PURE__ */ React.createElement("h1", { className: "text-2xl font-bold text-indigo-950 mb-1" }, title), /* @__PURE__ */ React.createElement("p", { className: "text-sm text-neutral-600 mb-4" }, subtitle), intro, /* @__PURE__ */ React.createElement("div", { className: "border border-neutral-300 rounded-xl p-6 bg-white fadein", key: step }, /* @__PURE__ */ React.createElement("p", { className: "text-xs uppercase tracking-wide text-neutral-500 mb-1" }, "Passo ", step + 1, " de ", steps.length), /* @__PURE__ */ React.createElement("h2", { className: "text-lg font-bold mb-3" }, steps[step].title), steps[step].body), /* @__PURE__ */ React.createElement(Stepper, { step, setStep, total: steps.length, playing, setPlaying }), /* @__PURE__ */ React.createElement("p", { className: "text-xs text-neutral-400 mt-3 text-center" }, "Dica: use as setas \u2190 \u2192 do teclado ou clique nas bolinhas."));
}
function VersionPicker({ ver, setVer, nomes }) {
  return /* @__PURE__ */ React.createElement("div", { className: "flex flex-wrap items-center gap-2 mb-4" }, /* @__PURE__ */ React.createElement("span", { className: "text-sm font-semibold text-neutral-700" }, "Vers\xE3o da prova:"), Object.keys(nomes).map((k) => /* @__PURE__ */ React.createElement(
    "button",
    {
      key: k,
      onClick: () => setVer(k),
      className: "px-3 py-1.5 rounded border text-sm " + (ver === k ? "bg-indigo-700 text-white border-indigo-700" : "bg-white border-neutral-300 hover:bg-neutral-100")
    },
    nomes[k]
  )));
}
const CLASSES = ["Sim", "N\xE3o"];
const DSV = {
  pdf: {
    nome: "PDF (alagamento)",
    enunciado: "Considere o conjunto de dados abaixo, que registra se um alerta deve ser emitido, com base no n\xEDvel do rio e na intensidade da chuva recente.",
    attrs: ["N\xEDvel do Rio", "Chuva Recente"],
    alvo: "Emitir Alerta?",
    rows: [["Alto", "Forte", "N\xE3o"], ["Alto", "Fraca", "Sim"], ["M\xE9dio", "Forte", "Sim"], ["M\xE9dio", "Fraca", "Sim"], ["Baixo", "Forte", "N\xE3o"], ["Baixo", "Fraca", "Sim"]],
    III: 'Todo exemplo cuja Chuva Recente seja Fraca ser\xE1 classificado como "Sim", independentemente do N\xEDvel do Rio.',
    IIIattr: 1,
    IIIval: "Fraca"
  },
  A: {
    nome: "Vers\xE3o A (oferta)",
    enunciado: "Considere o conjunto de dados abaixo, que registra se uma oferta promocional deve ser enviada, com base na faixa et\xE1ria do cliente e no seu n\xEDvel de engajamento.",
    attrs: ["Faixa Et\xE1ria", "Engajamento"],
    alvo: "Enviar Oferta?",
    rows: [["Jovem", "Alto", "Sim"], ["Jovem", "Baixo", "Sim"], ["Adulto", "Alto", "N\xE3o"], ["Adulto", "Baixo", "Sim"], ["Idoso", "Alto", "N\xE3o"], ["Idoso", "Baixo", "Sim"]],
    III: 'Todo exemplo cujo Engajamento seja Alto ser\xE1 classificado como "Sim", independentemente da Faixa Et\xE1ria.',
    IIIattr: 1,
    IIIval: "Alto"
  },
  B: {
    nome: "Vers\xE3o B (entrega)",
    enunciado: "Considere o conjunto de dados abaixo, que registra se um pedido deve receber entrega priorit\xE1ria, com base na localiza\xE7\xE3o de destino e no valor do pedido.",
    attrs: ["Localiza\xE7\xE3o", "Valor"],
    alvo: "Priorit\xE1ria?",
    rows: [["Pr\xF3xima", "Alto", "Sim"], ["Pr\xF3xima", "Baixo", "Sim"], ["M\xE9dia", "Alto", "Sim"], ["M\xE9dia", "Baixo", "N\xE3o"], ["Distante", "Alto", "Sim"], ["Distante", "Baixo", "N\xE3o"]],
    III: 'Todo exemplo cujo Valor do Pedido seja Alto ser\xE1 classificado como "Sim", independentemente da Localiza\xE7\xE3o.',
    IIIattr: 1,
    IIIval: "Alto"
  }
};
const NOMES = { pdf: DSV.pdf.nome, A: DSV.A.nome, B: DSV.B.nome };
const valuesOf = (ds, i) => {
  const v = [];
  ds.rows.forEach((r) => {
    if (!v.includes(r[i])) v.push(r[i]);
  });
  return v;
};
const countCls = (rows) => CLASSES.map((c) => rows.filter((r) => r[r.length - 1] === c).length);
function splitInfo(ds, i, rows = ds.rows) {
  const n = rows.length;
  const ramos = valuesOf({ rows }, i).map((v) => {
    const sub = rows.filter((r) => r[i] === v);
    const cont = countCls(sub);
    return { valor: v, sub, cont, gini: giniFr(cont) };
  });
  let pond = Fr(0);
  ramos.forEach((r) => {
    pond = frAdd(pond, frMul(Fr(r.sub.length, n), r.gini));
  });
  let simples = Fr(0);
  ramos.forEach((r) => {
    simples = frAdd(simples, frDiv(r.gini, Fr(ramos.length)));
  });
  return { ramos, pond, simples, n };
}
const bestAttr = (ds) => frNum(splitInfo(ds, 0).pond) <= frNum(splitInfo(ds, 1).pond) ? 0 : 1;
const CONF = [];
Object.keys(DSV).forEach((k) => {
  const ds = DSV[k];
  const py = C.arv[k];
  if (!frEq(giniFr(countCls(ds.rows)), py.giniRaiz)) CONF.push(k + ": Gini da raiz");
  [0, 1].forEach((i) => {
    const s = splitInfo(ds, i);
    if (!frEq(s.pond, py.attrs[i].pond)) CONF.push(k + ": ponderado de " + ds.attrs[i]);
    s.ramos.forEach((r, j) => {
      if (!frEq(r.gini, py.attrs[i].ramos[j].gini)) CONF.push(k + ": Gini do ramo " + r.valor);
    });
  });
  if (bestAttr(ds) !== py.melhor) CONF.push(k + ": melhor atributo");
});
(function() {
  const p = C.parque;
  let pond = Fr(0), simp = Fr(0);
  p.ramos.forEach((r) => {
    const g = giniFr(r.cont);
    pond = frAdd(pond, frMul(Fr(sum(r.cont), 10), g));
    simp = frAdd(simp, frDiv(g, Fr(3)));
  });
  if (!frEq(pond, p.pond) || !frEq(simp, p.simples)) CONF.push("exemplo do parque");
})();
const VAL_COLORS = ["bg-sky-100", "bg-amber-100", "bg-violet-100"];
const VAL_TEXT = ["text-sky-900", "text-amber-900", "text-violet-900"];
function ProfTable({ ds, rows = ds.rows, rowCls = null, anatomy = false, onRow = null, sel = -1, dimAlvo = false, colHl = -1 }) {
  const th = "border-2 border-neutral-900 px-3 py-2 font-bold text-left align-bottom";
  const td = "border-2 border-neutral-900 px-3 py-1.5 text-center";
  return /* @__PURE__ */ React.createElement("div", { className: "overflow-x-auto my-2" }, /* @__PURE__ */ React.createElement("table", { className: "border-collapse bg-white text-base" }, /* @__PURE__ */ React.createElement("thead", null, anatomy && /* @__PURE__ */ React.createElement("tr", null, ds.attrs.map((a, i) => /* @__PURE__ */ React.createElement("th", { key: i, className: "px-2 pb-1 text-left" }, /* @__PURE__ */ React.createElement(Tag, { color: "bg-blue-100 text-blue-900" }, "ATRIBUTO ", i + 1), /* @__PURE__ */ React.createElement("span", { className: "block text-xs font-normal text-blue-900" }, "uma pergunta que a \xE1rvore pode fazer"))), /* @__PURE__ */ React.createElement("th", { className: "px-2 pb-1 text-left" }, /* @__PURE__ */ React.createElement(Tag, { color: "bg-emerald-100 text-emerald-900" }, "ALVO"), /* @__PURE__ */ React.createElement("span", { className: "block text-xs font-normal text-emerald-900" }, "a resposta que se quer prever"))), /* @__PURE__ */ React.createElement("tr", null, ds.attrs.map((a, i) => /* @__PURE__ */ React.createElement("th", { key: i, className: th + (colHl === i ? " bg-amber-100" : "") }, a)), /* @__PURE__ */ React.createElement("th", { className: th + " bg-emerald-50" }, ds.alvo))), /* @__PURE__ */ React.createElement("tbody", null, rows.map((r, k) => /* @__PURE__ */ React.createElement(
    "tr",
    {
      key: k,
      onClick: onRow ? () => onRow(k) : void 0,
      className: (rowCls ? rowCls(r, k) : "") + (onRow ? " cursor-pointer hover:outline hover:outline-2 hover:outline-indigo-400" : "") + (sel === k ? " outline outline-2 outline-indigo-600" : "")
    },
    r.slice(0, -1).map((c, j) => /* @__PURE__ */ React.createElement("td", { key: j, className: td + (colHl === j ? " font-bold" : "") }, c)),
    /* @__PURE__ */ React.createElement("td", { className: td + " font-bold " + (dimAlvo ? "" : "bg-emerald-50") }, r[r.length - 1])
  )))));
}
function CountTable({ ds, i, info }) {
  return /* @__PURE__ */ React.createElement(
    SimpleTable,
    {
      columns: [{ label: ds.attrs[i] + " (ramo)", key: "v" }, { label: "Sim", key: "s" }, { label: "N\xE3o", key: "n" }, { label: "Total no ramo", key: "t" }, { label: "Gini do ramo", key: "g" }],
      rows: info.ramos.map((r, j) => ({
        v: /* @__PURE__ */ React.createElement("span", { className: "px-1.5 rounded " + VAL_COLORS[j] + " " + VAL_TEXT[j] + " font-semibold" }, r.valor),
        s: r.cont[0],
        n: r.cont[1],
        t: r.sub.length,
        g: /* @__PURE__ */ React.createElement("span", { className: "font-mono text-sm" }, giniExpr(r.cont))
      }))
    }
  );
}
function Explorer({ ds }) {
  const [i, setI] = useState(0);
  const info = splitInfo(ds, i);
  const vals = info.ramos.map((r) => r.valor);
  const raiz = countCls(ds.rows);
  return /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "flex flex-wrap gap-2 mb-2" }, /* @__PURE__ */ React.createElement("span", { className: "text-sm font-semibold" }, "Dividir por:"), ds.attrs.map((a, j) => /* @__PURE__ */ React.createElement("button", { key: j, onClick: () => setI(j), className: "px-3 py-1 rounded border text-sm " + (i === j ? "bg-indigo-700 text-white border-indigo-700" : "bg-white border-neutral-300") }, a))), /* @__PURE__ */ React.createElement("p", { className: "text-sm" }, "Cada cor \xE9 um ", /* @__PURE__ */ React.createElement("b", null, "ramo"), ': as linhas que respondem a pergunta "', ds.attrs[i], '?" com o mesmo valor. Conte, ', /* @__PURE__ */ React.createElement("b", null, "dentro de cada cor"), ", quantas linhas t\xEAm Sim e quantas t\xEAm N\xE3o na coluna ", /* @__PURE__ */ React.createElement("b", null, ds.alvo), "."), /* @__PURE__ */ React.createElement(ProfTable, { ds, colHl: i, rowCls: (r) => VAL_COLORS[vals.indexOf(r[i])] }), /* @__PURE__ */ React.createElement(CountTable, { ds, i, info }), /* @__PURE__ */ React.createElement(Box, { kind: "formula", label: "Ponderado (cada ramo pesa pelo n\xFAmero de linhas)" }, /* @__PURE__ */ React.createElement("span", { className: "font-mono" }, "Gini(", ds.attrs[i], ") = ", info.ramos.map((r) => r.sub.length + "/" + info.n + " \xB7 " + frStr(r.gini)).join(" + "), " = ", /* @__PURE__ */ React.createElement("b", null, frStr(info.pond), " \u2248 ", fx(frNum(info.pond))))), /* @__PURE__ */ React.createElement("p", { className: "text-sm" }, "Antes de dividir, o n\xF3 raiz tem ", raiz[0], " Sim e ", raiz[1], " N\xE3o: ", /* @__PURE__ */ React.createElement("span", { className: "font-mono" }, giniExpr(raiz)), ". A redu\xE7\xE3o de impureza com ", ds.attrs[i], " \xE9 ", frStr(giniFr(raiz)), " \u2212 ", frStr(info.pond), " = ", /* @__PURE__ */ React.createElement("b", null, frStr(frSub(giniFr(raiz), info.pond))), ". Troque o atributo acima e compare: vence o que tiver o ", /* @__PURE__ */ React.createElement("b", null, "menor"), " ponderado."));
}
function Shrink({ ds }) {
  const b = bestAttr(ds);
  const o = 1 - b;
  const info = splitInfo(ds, b);
  return /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("p", { className: "text-sm" }, "O melhor atributo \xE9 ", /* @__PURE__ */ React.createElement("b", null, ds.attrs[b]), " (ponderado ", frStr(info.pond), "). Depois de dividir, cada ramo fica com uma ", /* @__PURE__ */ React.createElement("b", null, "tabela menor"), ", s\xF3 com as linhas dele. A coluna ", ds.attrs[b], " some, porque dentro do ramo todas as linhas t\xEAm o mesmo valor."), /* @__PURE__ */ React.createElement("div", { className: "grid gap-3 md:grid-cols-2" }, info.ramos.map((r, j) => {
    const pura = r.cont[0] === 0 || r.cont[1] === 0;
    const sub2 = pura ? null : splitInfo(ds, o, r.sub);
    return /* @__PURE__ */ React.createElement("div", { key: j, className: "rounded-lg border p-3 " + VAL_COLORS[j] }, /* @__PURE__ */ React.createElement("p", { className: "font-semibold text-sm mb-1" }, "Ramo ", ds.attrs[b], " = ", r.valor, " (", r.sub.length, " linhas: ", r.cont[0], " Sim, ", r.cont[1], " N\xE3o; Gini ", frStr(r.gini), ")"), /* @__PURE__ */ React.createElement(ProfTable, { ds: { attrs: [ds.attrs[o]], alvo: ds.alvo }, rows: r.sub.map((x) => [x[o], x[2]]) }), pura ? /* @__PURE__ */ React.createElement(Box, { kind: "ok", label: "Puro" }, 's\xF3 tem "', r.sub[0][2], '" na coluna-alvo, ent\xE3o vira ', /* @__PURE__ */ React.createElement("b", null, "FOLHA = ", r.sub[0][2]), ". N\xE3o h\xE1 mais o que perguntar.") : /* @__PURE__ */ React.createElement(Box, { kind: "tip", label: "Impuro" }, "ainda mistura Sim e N\xE3o, ent\xE3o pergunta-se o outro atributo, ", /* @__PURE__ */ React.createElement("b", null, ds.attrs[o]), ": ", sub2.ramos.map((s) => s.valor + " \u2192 " + s.sub[0][2]).join("; "), ". Cada sub-ramo tem 1 linha (Gini 0) e vira folha. Ponderado do n\xF3: ", frStr(sub2.pond), "."));
  })), /* @__PURE__ */ React.createElement(TreeText, { ds }));
}
function TreeText({ ds }) {
  const b = bestAttr(ds);
  const o = 1 - b;
  const info = splitInfo(ds, b);
  const lines = [ds.attrs[b] + "?"];
  info.ramos.forEach((r, j) => {
    const last = j === info.ramos.length - 1;
    const pura = r.cont[0] === 0 || r.cont[1] === 0;
    lines.push((last ? "\u2514\u2500\u2500 " : "\u251C\u2500\u2500 ") + r.valor + (pura ? " \u2192 " + r.sub[0][2] + "  (folha)" : " \u2192 " + ds.attrs[o] + "?"));
    if (!pura) splitInfo(ds, o, r.sub).ramos.forEach((s, t, arr) => lines.push((last ? "    " : "\u2502   ") + (t === arr.length - 1 ? "\u2514\u2500\u2500 " : "\u251C\u2500\u2500 ") + s.valor + " \u2192 " + s.sub[0][2] + "  (folha)"));
  });
  return /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("p", { className: "text-sm font-semibold mt-3" }, "A \xE1rvore que sai dessas tabelas (no mesmo estilo de desenho da Lista 3 do professor):"), /* @__PURE__ */ React.createElement("pre", { className: "bg-neutral-100 border border-neutral-300 rounded p-3 text-sm overflow-x-auto" }, lines.join("\n")));
}
function Filter({ ds }) {
  const [i, setI] = useState(ds.IIIattr);
  const vals = valuesOf(ds, i);
  const [v, setV] = useState(ds.IIIval);
  const vv = vals.includes(v) ? v : vals[0];
  const rows = ds.rows.filter((r) => r[i] === vv);
  const c = countCls(rows);
  return /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "flex flex-wrap gap-2 items-center text-sm mb-1" }, /* @__PURE__ */ React.createElement("span", { className: "font-semibold" }, "Mostrar s\xF3 as linhas com"), /* @__PURE__ */ React.createElement("select", { className: "border rounded px-2 py-1", value: i, onChange: (e) => setI(+e.target.value) }, ds.attrs.map((a, j) => /* @__PURE__ */ React.createElement("option", { key: j, value: j }, a))), /* @__PURE__ */ React.createElement("span", null, "="), /* @__PURE__ */ React.createElement("select", { className: "border rounded px-2 py-1", value: vv, onChange: (e) => setV(e.target.value) }, vals.map((x) => /* @__PURE__ */ React.createElement("option", { key: x }, x)))), /* @__PURE__ */ React.createElement(ProfTable, { ds, rowCls: (r) => r[i] === vv ? "bg-amber-100" : "opacity-30" }), /* @__PURE__ */ React.createElement("p", { className: "text-sm" }, "Linhas filtradas: ", /* @__PURE__ */ React.createElement("b", null, rows.length), ", com ", c[0], " Sim e ", c[1], " N\xE3o. ", c[1] === 0 ? 'Todas s\xE3o Sim: o filtro confirma a afirma\xE7\xE3o "todo exemplo com ' + ds.attrs[i] + " = " + vv + ' \xE9 Sim".' : c[0] === 0 ? "Todas s\xE3o N\xE3o." : 'H\xE1 mistura: a afirma\xE7\xE3o "todo exemplo com ' + ds.attrs[i] + " = " + vv + ' \xE9 Sim" \xE9 falsa.'));
}
function buildQuiz() {
  const qs = [];
  const shuffle = (opts, correctVal) => ({ options: opts, correct: opts.indexOf(correctVal) });
  {
    const ds = DSV.A;
    const o = shuffle([ds.attrs[0], ds.attrs[1], ds.alvo], ds.alvo);
    qs.push({ q: "Vers\xE3o A: qual coluna \xE9 o ALVO (o que a \xE1rvore tem de prever)?", ...o, explain: '\xC9 a \xFAltima coluna, a que tem "?": "' + ds.alvo + '". As duas primeiras s\xE3o atributos, as perguntas que a \xE1rvore pode fazer.' });
  }
  {
    const ds = DSV.pdf;
    const n = ds.rows.filter((r) => r[0] === "Alto" && r[2] === "Sim").length;
    qs.push({
      q: "Vers\xE3o do PDF: quantos exemplos t\xEAm N\xEDvel do Rio = Alto E Emitir Alerta? = Sim?",
      options: ["0", "1", "2", "3"],
      correct: n,
      explain: "Filtre as linhas com Alto (s\xE3o 2: Alto/Forte/N\xE3o e Alto/Fraca/Sim) e conte os Sim no alvo: " + n + "."
    });
  }
  {
    const ds = DSV.B;
    const sub = ds.rows.filter((r) => r[1] === "Baixo");
    const c = countCls(sub);
    const certo = c[0] + " Sim e " + c[1] + " N\xE3o";
    const o = shuffle(["3 Baixo e 3 Alto", certo, "2 Sim e 1 N\xE3o", "4 Sim e 2 N\xE3o"], certo);
    qs.push({
      q: "Vers\xE3o B: para calcular o Gini do ramo Valor = Baixo, quais contagens voc\xEA usa?",
      ...o,
      explain: "Use as classes do ALVO dentro do ramo: as 3 linhas com Valor Baixo s\xE3o Pr\xF3xima/Sim, M\xE9dia/N\xE3o e Distante/N\xE3o, ent\xE3o " + certo + '. "3 Baixo e 3 Alto" \xE9 a contagem do atributo, que n\xE3o mede impureza.'
    });
  }
  {
    const ds = DSV.A;
    const g = frStr(giniFr(countCls(ds.rows.filter((r) => r[1] === "Alto"))));
    const o = shuffle(["0", "1/2", "4/9", "2/3"], g);
    qs.push({ q: "Vers\xE3o A: qual \xE9 o Gini do ramo Engajamento = Alto?", ...o, explain: "No ramo h\xE1 1 Sim (Jovem) e 2 N\xE3o (Adulto e Idoso): " + giniExpr([1, 2]) + "." });
  }
  {
    const ds = DSV.pdf;
    const p = frStr(splitInfo(ds, 0).pond);
    const o = shuffle(["1/3", "2/9", "4/9", "1/2"], p);
    qs.push({
      q: "Vers\xE3o do PDF: qual \xE9 o Gini ponderado da divis\xE3o por N\xEDvel do Rio?",
      ...o,
      explain: "Ramos Alto (1 Sim, 1 N\xE3o: 1/2), M\xE9dio (2 Sim: 0) e Baixo (1 Sim, 1 N\xE3o: 1/2), cada um com 2 de 6 linhas: 2/6\xB71/2 + 2/6\xB70 + 2/6\xB71/2 = " + p + ". A Chuva Recente d\xE1 2/9, menor, por isso ela vai para a raiz."
    });
  }
  {
    const ds = DSV.B;
    const ok = countCls(ds.rows.filter((r) => r[1] === "Alto"))[1] === 0;
    const a = "V: as 3 linhas com Valor Alto s\xE3o Sim", b = "F: h\xE1 uma linha com Valor Alto e N\xE3o";
    qs.push({
      q: 'Vers\xE3o B: a afirmativa III ("todo exemplo com Valor Alto ser\xE1 Sim") se confere filtrando a tabela. Ela \xE9\u2026',
      options: [a, b],
      correct: ok ? 0 : 1,
      explain: "Filtre Valor = Alto: Pr\xF3xima/Sim, M\xE9dia/Sim e Distante/Sim. Como esse ramo \xE9 puro, a \xE1rvore o transforma numa folha Sim."
    });
  }
  {
    const ds = DSV.A;
    const b = bestAttr(ds);
    const imp = splitInfo(ds, b).ramos.find((r) => r.cont[0] && r.cont[1]);
    const maj = imp.cont[0] >= imp.cont[1] ? "Sim" : "N\xE3o";
    const err = imp.sub.filter((r) => r[2] !== maj).length;
    qs.push({
      q: "Vers\xE3o A: se a profundidade fosse limitada a 1, quantos exemplos passariam a ser classificados errado?",
      options: ["0", "1", "2", "3"],
      correct: err,
      explain: "Com profundidade 1 s\xF3 a raiz (" + ds.attrs[b] + ") divide. O ramo " + imp.valor + " (" + imp.cont[0] + " Sim, " + imp.cont[1] + ' N\xE3o) vira folha pela maioria, "' + maj + '", e a linha ' + imp.sub.filter((r) => r[2] !== maj).map((r) => r.join("/")).join(", ") + " fica errada: " + err + " exemplo."
    });
  }
  return qs;
}
function makeSteps(ver) {
  const ds = DSV[ver];
  const raiz = countCls(ds.rows);
  const b = bestAttr(ds);
  return [
    { title: "1. A tabela como o professor desenha", body: /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("p", { className: "text-sm mb-1 italic" }, '"', ds.enunciado, '"'), /* @__PURE__ */ React.createElement(ProfTable, { ds }), /* @__PURE__ */ React.createElement("p", { className: "text-sm" }, "\xC9 assim que a Q2 aparece na prova (tr\xEAs colunas, seis linhas, bordas grossas). A tabela n\xE3o \xE9 uma conta pronta: \xE9 a ", /* @__PURE__ */ React.createElement("b", null, "lista de exemplos"), " com a qual a \xE1rvore vai ser constru\xEDda. Os pr\xF3ximos passos mostram como ler cada peda\xE7o. Troque a vers\xE3o no topo para ver as outras provas, que t\xEAm exatamente o mesmo formato."), /* @__PURE__ */ React.createElement(Box, { kind: "conn" }, "Nas listas do professor o formato \xE9 o mesmo, com mais colunas: spam (Palavra-chave, Links externos, Dom\xEDnio, Spam), parque (Clima, Temperatura, Vento, Vai ao parque) e esporte (Tempo, Umidade, Vento, Praticar Esporte). A regra de leitura n\xE3o muda.")) },
    { title: "2. Anatomia: linha = exemplo, colunas da esquerda = atributos, \xFAltima coluna = alvo", body: /* @__PURE__ */ React.createElement(Anatomy, { ds, raiz }) },
    { title: "3. Explorador: escolha um atributo e conte as classes de cada ramo", body: /* @__PURE__ */ React.createElement(Explorer, { ds, key: ver }) },
    { title: "4. Depois de dividir, a tabela encolhe", body: /* @__PURE__ */ React.createElement(Shrink, { ds }) },
    { title: "5. Leituras erradas comuns", body: /* @__PURE__ */ React.createElement(Erros, { ds, b }) },
    { title: "6. Ler as afirmativas da prova olhando a tabela", body: /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("p", { className: "text-sm" }, "Algumas afirmativas da Q2 se conferem ", /* @__PURE__ */ React.createElement("b", null, "s\xF3 filtrando linhas"), ", sem conta. A afirmativa III desta vers\xE3o diz:"), /* @__PURE__ */ React.createElement("p", { className: "text-sm italic border-l-4 border-neutral-400 pl-2 my-2" }, "III. ", ds.III), /* @__PURE__ */ React.createElement(Filter, { ds, key: ver }), /* @__PURE__ */ React.createElement(Box, { kind: "tip", label: "Afirmativa IV (profundidade limitada a 1)" }, 'com profundidade 1 s\xF3 a raiz divide. Olhe a sub-tabela do ramo impuro (passo 4): ela vira folha pela classe da maioria, e a linha da minoria passa a ser classificada errado. Se existir pelo menos uma linha assim, "a classifica\xE7\xE3o de todos permaneceria inalterada" \xE9 falsa.'), /* @__PURE__ */ React.createElement(Box, { kind: "tip", label: "Afirmativas I e II" }, "I (n\xF3s e folhas) se conta no desenho do passo 4: cada pergunta e cada folha \xE9 um n\xF3. II (impureza antes de dividir) se v\xEA na sub-tabela: se um n\xF3 interno mistura Sim e N\xE3o, a impureza dele \xE9 diferente de zero.")) },
    { title: "7. Mini-treino de leitura (as tr\xEAs vers\xF5es)", body: /* @__PURE__ */ React.createElement("div", null, buildQuiz().map((q, i) => /* @__PURE__ */ React.createElement(Quiz, { key: ver + i, ...q }))) },
    { title: "8. Checklist antes de calcular", body: /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("ol", { className: "list-decimal ml-5 text-sm space-y-2" }, /* @__PURE__ */ React.createElement("li", null, "Achei a ", /* @__PURE__ */ React.createElement("b", null, "coluna-alvo"), ' (a \xFAltima, normalmente com "?") e a circulei. Ela nunca \xE9 uma pergunta da \xE1rvore.'), /* @__PURE__ */ React.createElement("li", null, "Contei as classes do alvo na tabela inteira (", raiz[0], " Sim, ", raiz[1], " N\xE3o nesta vers\xE3o) e calculei o Gini da raiz."), /* @__PURE__ */ React.createElement("li", null, "Para cada atributo, montei a ", /* @__PURE__ */ React.createElement("b", null, "tabela de contagem"), " (valor \xD7 Sim/N\xE3o), contando o ", /* @__PURE__ */ React.createElement("b", null, "alvo"), " dentro de cada valor, n\xE3o o pr\xF3prio valor."), /* @__PURE__ */ React.createElement("li", null, "Calculei o Gini de cada ramo e o ", /* @__PURE__ */ React.createElement("b", null, "ponderado"), " pelo tamanho do ramo (n_ramo / n)."), /* @__PURE__ */ React.createElement("li", null, "Escolhi o atributo de ", /* @__PURE__ */ React.createElement("b", null, "menor"), " ponderado e escrevi a compara\xE7\xE3o dos dois na prova."), /* @__PURE__ */ React.createElement("li", null, "Refiz a leitura na ", /* @__PURE__ */ React.createElement("b", null, "sub-tabela"), " de cada ramo impuro, at\xE9 todas as folhas ficarem puras."), /* @__PURE__ */ React.createElement("li", null, "Para as afirmativas, filtrei as linhas citadas e conferi contra o desenho da \xE1rvore."), /* @__PURE__ */ React.createElement("li", null, 'Escrevi as contagens e as contas, n\xE3o s\xF3 o resultado: o professor anotou "N\xE3o demonstrado como chegou a esta resposta!" nesta quest\xE3o.'))) }
  ];
}
function Anatomy({ ds, raiz }) {
  const [sel, setSel] = useState(2);
  const r = ds.rows[sel];
  return /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement(ProfTable, { ds, anatomy: true, onRow: setSel, sel }), /* @__PURE__ */ React.createElement(Box, { kind: "def", label: "Linha " + (sel + 1) + " (clique em outra linha)" }, "esta linha \xE9 ", /* @__PURE__ */ React.createElement("b", null, "um exemplo"), " j\xE1 observado: quando ", ds.attrs[0], " = ", /* @__PURE__ */ React.createElement("b", null, r[0]), " e ", ds.attrs[1], " = ", /* @__PURE__ */ React.createElement("b", null, r[1]), ", a resposta foi ", /* @__PURE__ */ React.createElement("b", null, ds.alvo.replace("?", ""), " = ", r[2]), "."), /* @__PURE__ */ React.createElement("ul", { className: "list-disc ml-5 text-sm space-y-1" }, /* @__PURE__ */ React.createElement("li", null, /* @__PURE__ */ React.createElement("b", null, "Colunas da esquerda (", ds.attrs.join(" e "), ")"), ': atributos. S\xE3o as perguntas que a \xE1rvore pode fazer num n\xF3 ("', ds.attrs[0], '?", "', ds.attrs[1], '?"). Cada valor diferente vira um ramo.'), /* @__PURE__ */ React.createElement("li", null, /* @__PURE__ */ React.createElement("b", null, "\xDAltima coluna (", ds.alvo, ")"), ": o alvo. \xC9 a resposta que o modelo tem de prever para um exemplo novo, por isso ", /* @__PURE__ */ React.createElement("b", null, "nunca"), ' \xE9 uma pergunta da \xE1rvore. O "?" no nome \xE9 a pista que o professor deixa.'), /* @__PURE__ */ React.createElement("li", null, /* @__PURE__ */ React.createElement("b", null, "As contas usam s\xF3 as contagens do alvo."), " Na tabela inteira s\xE3o ", raiz[0], " Sim e ", raiz[1], " N\xE3o, ent\xE3o o Gini do n\xF3 raiz \xE9 ", /* @__PURE__ */ React.createElement("span", { className: "font-mono" }, giniExpr(raiz)), ".")));
}
function Erros({ ds, b }) {
  const info = splitInfo(ds, b);
  const vcount = info.ramos.map((r) => r.sub.length);
  const p = C.parque;
  return /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement(Box, { kind: "warn", label: "Erro 1: contar os valores do atributo em vez das classes do alvo" }, 'contar "', info.ramos.map((r) => r.sub.length + " " + r.valor).join(", "), '" e fazer ', /* @__PURE__ */ React.createElement("span", { className: "font-mono" }, giniExpr(vcount)), " mede como o atributo se distribui, n\xE3o a impureza. O certo \xE9 contar, dentro de cada valor, quantos Sim e N\xE3o h\xE1 no alvo: ", info.ramos.map((r) => r.valor + " = " + r.cont[0] + " Sim e " + r.cont[1] + " N\xE3o").join("; "), "."), /* @__PURE__ */ React.createElement(Box, { kind: "warn", label: "Erro 2: esquecer o peso de cada ramo" }, "o Gini da divis\xE3o \xE9 a m\xE9dia ", /* @__PURE__ */ React.createElement("b", null, "ponderada"), " pelo n\xFAmero de linhas do ramo. Nesta prova os ramos t\xEAm o mesmo tamanho, ent\xE3o a m\xE9dia simples d\xE1 o mesmo n\xFAmero por coincid\xEAncia. Na Lista 3 (Q10, parque, atributo Clima) n\xE3o d\xE1: Ensolarado tem 4 linhas (1 Sim, 3 N\xE3o, Gini 3/8), Nublado 2 (Gini 0) e Chuvoso 4 (Gini 1/2).", /* @__PURE__ */ React.createElement("span", { className: "font-mono block mt-1" }, "certo: 4/10\xB73/8 + 2/10\xB70 + 4/10\xB71/2 = ", frStr(Fr(p.pond[0], p.pond[1])), " = ", fx(p.pond[0] / p.pond[1])), /* @__PURE__ */ React.createElement("span", { className: "font-mono block" }, "errado (m\xE9dia simples): (3/8 + 0 + 1/2)/3 = ", frStr(Fr(p.simples[0], p.simples[1])), " \u2248 ", fx(p.simples[0] / p.simples[1]))), /* @__PURE__ */ React.createElement(Box, { kind: "warn", label: "Erro 3: tratar a coluna-alvo como atributo" }, '"dividir por ', ds.alvo, '" daria ramos puros (Gini 0) na hora, mas \xE9 trapa\xE7a: para um exemplo novo voc\xEA n\xE3o sabe o alvo, \xE9 justamente o que quer prever. S\xF3 as colunas da esquerda podem virar perguntas.'), /* @__PURE__ */ React.createElement(Box, { kind: "warn", label: "Erro 4: calcular o p_i com a tabela inteira dentro de um ramo" }, "dentro do ramo, o denominador \xE9 o n\xFAmero de linhas ", /* @__PURE__ */ React.createElement("b", null, "do ramo"), " (3, ou 2), n\xE3o 6. Por isso \xE9 \xFAtil reescrever a sub-tabela do ramo (passo 4) antes de calcular."));
}
function App() {
  const [ver, setVer] = useState("pdf");
  const steps = useMemo(() => makeSteps(ver), [ver]);
  return /* @__PURE__ */ React.createElement("div", null, CONF.length > 0 && /* @__PURE__ */ React.createElement("div", { className: "bg-red-600 text-white p-3 text-sm" }, "Diverg\xEAncia entre o JS e o Python: ", CONF.join("; ")), /* @__PURE__ */ React.createElement(
    LessonShell,
    {
      title: "Como ler a tabela de dados da \xE1rvore de decis\xE3o",
      subtitle: "AV1 Parte 1, Quest\xE3o 2 (as tr\xEAs vers\xF5es da prova) e Aula 07. Linha, atributo, alvo, tabela de contagem e de onde sai cada n\xFAmero do Gini.",
      steps,
      intro: /* @__PURE__ */ React.createElement(VersionPicker, { ver, setVer, nomes: NOMES })
    }
  ));
}
ReactDOM.createRoot(document.getElementById("root")).render(/* @__PURE__ */ React.createElement(App, null));
