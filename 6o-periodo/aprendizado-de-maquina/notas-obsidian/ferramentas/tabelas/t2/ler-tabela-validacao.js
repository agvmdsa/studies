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
const VV = {
  pdf: { nome: "PDF (alagamento)", ...C.val.pdf, pontos: "1,0" },
  A: { nome: "Vers\xE3o A (churn)", ...C.val.A, pontos: "1,0" },
  B: { nome: "Vers\xE3o B (fraude)", ...C.val.B, pontos: "1,0" }
};
const NOMES = { pdf: VV.pdf.nome, A: VV.A.nome, B: VV.B.nome };
function stats(xs) {
  const k = xs.length;
  const media = Fr(sum(xs), k);
  let sq = Fr(0);
  xs.forEach((x) => {
    const d = frSub(Fr(x), media);
    sq = frAdd(sq, frMul(d, d));
  });
  return { k, media, sq, s2: frDiv(sq, Fr(k - 1)), sigma2: frDiv(sq, Fr(k)), amp: Math.max(...xs) - Math.min(...xs) };
}
const CONF = [];
const VALS = { pdf: { rep: [96, 79, 86, 71, 92], kf: [85, 87, 83, 86, 84] }, A: { rep: [94, 76, 83, 68, 89], kf: [82, 84, 80, 83, 81] }, B: { rep: [95, 77, 84, 69, 90], kf: [84, 86, 82, 85, 83] } };
Object.keys(VALS).forEach((k) => {
  ["rep", "kf"].forEach((nm) => {
    const s = stats(VALS[k][nm]);
    const py = C.val[k][nm];
    if (!frEq(s.media, py.media) || !frEq(s.sq, py.sq) || !frEq(s.s2, py.s2) || !frEq(s.sigma2, py.sigma2) || s.amp !== py.amp) CONF.push(k + ": " + nm);
  });
  if (!frEq(Fr(3 * C.val[k].n, 10), C.val[k].teste)) CONF.push(k + ": tamanho do teste");
  if (!frEq(Fr(C.val[k].n, 5), C.val[k].fold)) CONF.push(k + ": tamanho do fold");
});
const pct = (x) => x + "%";
const frPct = (f) => frStr(f) + (f.d !== 1 ? " = " + fmt(frNum(f), 2) : "");
const dec = (f) => f.d === 1 ? String(f.n) : fmt(frNum(f), 2);
const testeTxt = (v) => v.teste[1] === 1 ? String(v.teste[0]) : fmt(v.teste[0] / v.teste[1], 1) + ", arredondado para " + v.testeInt;
function ProfList({ v }) {
  return /* @__PURE__ */ React.createElement("div", { className: "bg-white border border-neutral-300 rounded p-4 my-2 text-base leading-relaxed" }, /* @__PURE__ */ React.createElement("p", null, /* @__PURE__ */ React.createElement("b", null, "QUEST\xC3O 1 - (", v.pontos, " pontos)"), " Uma equipe est\xE1 desenvolvendo um modelo para ", /* @__PURE__ */ React.createElement("b", null, v.tema), ", usando um dataset com apenas ", /* @__PURE__ */ React.createElement("b", null, v.n, " ", v.reg), ". Para validar o modelo, testaram quatro estrat\xE9gias diferentes:"), /* @__PURE__ */ React.createElement("ul", { className: "list-disc ml-6 my-2 space-y-1" }, /* @__PURE__ */ React.createElement("li", null, /* @__PURE__ */ React.createElement("b", null, "Hold-out \xFAnico"), " (70% treino / 30% teste): acur\xE1cia = ", /* @__PURE__ */ React.createElement("b", null, pct(v.unico))), /* @__PURE__ */ React.createElement("li", null, /* @__PURE__ */ React.createElement("b", null, "Hold-out repetido"), " (5 execu\xE7\xF5es, sementes diferentes): acur\xE1cias = ", /* @__PURE__ */ React.createElement("b", null, VALS_OF(v).rep.map(pct).join(", "))), /* @__PURE__ */ React.createElement("li", null, /* @__PURE__ */ React.createElement("b", null, "K-Fold Cross-Validation"), " (k=5): acur\xE1cias = ", /* @__PURE__ */ React.createElement("b", null, VALS_OF(v).kf.map(pct).join(", "))), /* @__PURE__ */ React.createElement("li", null, /* @__PURE__ */ React.createElement("b", null, "Leave-One-Out"), " (", v.n, " execu\xE7\xF5es, um por ", v.um, "): acur\xE1cia m\xE9dia = ", /* @__PURE__ */ React.createElement("b", null, pct(v.loo)), ", mas exigiu treinar ", v.n, " modelos diferentes")), /* @__PURE__ */ React.createElement("p", { className: "text-sm" }, "a) (0,25) Qual m\xE9todo apresenta maior variabilidade? ", /* @__PURE__ */ React.createElement("b", null, "Explique por que isso acontece."), " \xB7 b) (0,25) O hold-out \xFAnico reportou ", pct(v.unico), ", valor bem acima da m\xE9dia das demais estrat\xE9gias. Como voc\xEA avalia esse desempenho? \xB7 c) (0,5) Considerando o tamanho do dataset e o custo computacional, qual estrat\xE9gia voc\xEA recomendaria como pr\xE1tica padr\xE3o? ", /* @__PURE__ */ React.createElement("b", null, "Discuta os trade-offs.")));
}
const VALS_OF = (v) => VALS[Object.keys(VV).find((k) => VV[k] === v)];
function Anatomy({ v }) {
  const vals = VALS_OF(v);
  return /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("p", { className: "text-sm" }, 'A "tabela" da Q1 \xE9 uma lista: ', /* @__PURE__ */ React.createElement("b", null, "cada estrat\xE9gia \xE9 uma linha"), ", e os n\xFAmeros depois dos dois-pontos s\xE3o ", /* @__PURE__ */ React.createElement("b", null, "acur\xE1cias medidas no teste"), ", uma para cada divis\xE3o dos dados. Quantos n\xFAmeros aparecem diz quantas divis\xF5es (e quantos modelos) foram feitas."), /* @__PURE__ */ React.createElement(
    SimpleTable,
    {
      columns: [{ label: "Estrat\xE9gia", key: "e" }, { label: "N\xFAmeros na prova", key: "q" }, { label: "O que cada n\xFAmero \xE9", key: "o" }, { label: "Modelos treinados", key: "m" }, { label: "Exemplos testados por modelo", key: "t" }],
      rows: [
        { e: /* @__PURE__ */ React.createElement("b", null, "Hold-out \xFAnico"), q: "1 (" + pct(v.unico) + ")", o: "a acur\xE1cia de uma \xFAnica divis\xE3o 70/30", m: "1", t: "30% de " + v.n + " = " + testeTxt(v) },
        { e: /* @__PURE__ */ React.createElement("b", null, "Hold-out repetido"), q: "5 (" + vals.rep.map(pct).join(", ") + ")", o: "uma acur\xE1cia por semente: cada semente sorteia outra divis\xE3o 70/30", m: "5", t: testeTxt(v) + " (em cada repeti\xE7\xE3o)" },
        { e: /* @__PURE__ */ React.createElement("b", null, "K-Fold (k = 5)"), q: "5 (" + vals.kf.map(pct).join(", ") + ")", o: "uma acur\xE1cia por fold: em cada rodada um dos 5 grupos \xE9 o teste e os outros 4 treinam", m: "5", t: v.n + "/5 = " + frStr(Fr(v.fold[0], v.fold[1])) },
        { e: /* @__PURE__ */ React.createElement("b", null, "Leave-One-Out"), q: "s\xF3 a m\xE9dia (" + pct(v.loo) + ")", o: "a m\xE9dia de " + v.n + " execu\xE7\xF5es; cada uma testa 1 exemplo e d\xE1 0% ou 100%", m: String(v.n), t: "1" }
      ]
    }
  ), /* @__PURE__ */ React.createElement(Box, { kind: "formula", label: "De onde sai o tamanho do teste" }, '"70% treino / 30% teste" quer dizer que 30% dos ', v.n, " ", v.reg, " ficam fora do treino: 0,3 \xD7 ", v.n, " = ", /* @__PURE__ */ React.createElement("b", null, fmt(v.teste[0] / v.teste[1], 1)), ".", v.teste[1] !== 1 && /* @__PURE__ */ React.createElement(React.Fragment, null, " Como n\xE3o existe meio exemplo, a divis\xE3o usa ", v.testeInt, " no teste e ", v.treinoInt, " no treino (o ", /* @__PURE__ */ React.createElement("code", null, "train_test_split"), " do scikit-learn arredonda o teste para cima; complemento).")), /* @__PURE__ */ React.createElement(Box, { kind: "tip", label: "O que o k = 5 conta" }, "k \xE9 o n\xFAmero de ", /* @__PURE__ */ React.createElement("b", null, "grupos"), " (folds), n\xE3o de exemplos. Com ", v.n, " ", v.reg, " e k = 5, cada fold tem ", frStr(Fr(v.fold[0], v.fold[1])), " ", v.reg, "."));
}
function lcgPick(n, m, seed) {
  let s = seed * 9301 + 49297;
  const idx = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    s = (s * 9301 + 49297) % 233280;
    const j = Math.floor(s / 233280 * (i + 1));
    [idx[i], idx[j]] = [idx[j], idx[i]];
  }
  return new Set(idx.slice(0, m));
}
function Row({ n, testSet, label, value }) {
  return /* @__PURE__ */ React.createElement("div", { className: "flex items-center gap-2 my-1" }, /* @__PURE__ */ React.createElement("span", { className: "text-xs w-24 shrink-0 text-neutral-600" }, label), /* @__PURE__ */ React.createElement("div", { className: "flex flex-wrap gap-0.5" }, Array.from({ length: n }, (_, i) => /* @__PURE__ */ React.createElement("span", { key: i, className: "inline-block w-3 h-3 rounded-sm " + (testSet.has(i) ? "bg-amber-500" : "bg-sky-300") }))), /* @__PURE__ */ React.createElement("span", { className: "text-sm font-bold ml-2 shrink-0" }, value));
}
function Explorer({ v }) {
  const [e, setE] = useState("kf");
  const vals = VALS_OF(v);
  const n = v.n;
  const t = v.testeInt;
  const f = v.fold[0] / v.fold[1];
  let rows = [], nota = null;
  if (e === "unico") {
    rows = [{ label: "divis\xE3o \xFAnica", set: lcgPick(n, t, 1), value: pct(v.unico) }];
    nota = "Um \xFAnico sorteio: " + t + " " + v.reg + " no teste. O n\xFAmero da prova \xE9 a acur\xE1cia nesse teste.";
  }
  if (e === "rep") {
    rows = vals.rep.map((x, i) => ({ label: "semente " + (i + 1), set: lcgPick(n, t, i + 1), value: pct(x) }));
    nota = "Cinco sorteios diferentes, cada um com " + t + " no teste. Os conjuntos de teste podem se repetir em parte entre as sementes. Os cinco n\xFAmeros da prova s\xE3o as cinco acur\xE1cias, uma por linha.";
  }
  if (e === "kf") {
    rows = vals.kf.map((x, i) => ({ label: "fold " + (i + 1) + " no teste", set: new Set(Array.from({ length: f }, (_, j) => i * f + j)), value: pct(x) }));
    nota = "Os dados s\xE3o embaralhados uma vez e cortados em 5 grupos de " + f + ". Em cada rodada um grupo \xE9 o teste e os outros 4 treinam. Cada exemplo cai no teste exatamente uma vez.";
  }
  if (e === "loo") {
    rows = [0, 1, 2].map((i) => ({ label: "execu\xE7\xE3o " + (i + 1), set: /* @__PURE__ */ new Set([i]), value: "0% ou 100%" }));
    rows.push({ label: "\u2026", set: /* @__PURE__ */ new Set(), value: "" });
    rows.push({ label: "execu\xE7\xE3o " + n, set: /* @__PURE__ */ new Set([n - 1]), value: "0% ou 100%" });
    nota = n + " execu\xE7\xF5es, cada uma deixa 1 exemplo de fora. Cada uma acerta ou erra esse exemplo; a prova s\xF3 informa a m\xE9dia, " + pct(v.loo) + ".";
  }
  return /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "flex flex-wrap gap-2 mb-2" }, [["unico", "Hold-out \xFAnico"], ["rep", "Hold-out repetido"], ["kf", "K-Fold"], ["loo", "Leave-One-Out"]].map(([k, l]) => /* @__PURE__ */ React.createElement("button", { key: k, onClick: () => setE(k), className: "px-3 py-1 rounded border text-sm " + (e === k ? "bg-indigo-700 text-white border-indigo-700" : "bg-white border-neutral-300") }, l))), /* @__PURE__ */ React.createElement("p", { className: "text-xs text-neutral-600 mb-1" }, "Cada quadradinho \xE9 um dos ", n, " ", v.reg, ". ", /* @__PURE__ */ React.createElement("span", { className: "inline-block w-3 h-3 bg-sky-300 rounded-sm align-middle" }), " treino \xB7 ", /* @__PURE__ */ React.createElement("span", { className: "inline-block w-3 h-3 bg-amber-500 rounded-sm align-middle" }), " teste. Qual exemplo caiu em cada grupo \xE9 ilustrativo: a prova n\xE3o informa."), /* @__PURE__ */ React.createElement("div", { className: "bg-white border border-neutral-200 rounded p-2" }, rows.map((r, i) => /* @__PURE__ */ React.createElement(Row, { key: i, n, testSet: r.set, label: r.label, value: r.value }))), /* @__PURE__ */ React.createElement("p", { className: "text-sm mt-2" }, nota), /* @__PURE__ */ React.createElement(Box, { kind: "compl", label: "Por que alguns n\xFAmeros da prova n\xE3o fecham (complemento)" }, "uma acur\xE1cia medida em ", t, " exemplos s\xF3 pode ser m\xFAltiplo de 1/", t, " (cada exemplo vale ", fmt(100 / t, 1), " pontos). ", pct(v.unico), " n\xE3o \xE9 um desses valores, ent\xE3o os n\xFAmeros da prova s\xE3o ilustrativos. Isso n\xE3o muda a leitura: cada n\xFAmero continua sendo a acur\xE1cia de uma divis\xE3o."));
}
function Contas({ v }) {
  const vals = VALS_OF(v);
  const linha = (nm, rot) => {
    const x = vals[nm];
    const s = stats(x);
    return /* @__PURE__ */ React.createElement("div", { className: "mb-3" }, /* @__PURE__ */ React.createElement("p", { className: "text-sm font-semibold" }, rot, ": ", x.map(pct).join(", ")), /* @__PURE__ */ React.createElement(Eq, null, "m\xE9dia = (", x.join(" + "), ") / 5 = ", sum(x), "/5 = ", dec(s.media)), /* @__PURE__ */ React.createElement(Eq, null, "amplitude = maior \u2212 menor = ", Math.max(...x), " \u2212 ", Math.min(...x), " = ", s.amp), /* @__PURE__ */ React.createElement(Eq, null, "SQ = \u03A3 (x\u1D62 \u2212 m\xE9dia)\xB2 = ", x.map((xi) => "(" + xi + " \u2212 " + fmt(frNum(s.media), 1) + ")\xB2").join(" + "), " = ", frPct(s.sq)), /* @__PURE__ */ React.createElement(Eq, null, "desvio amostral s = \u221A(SQ / (5 \u2212 1)) = \u221A(", frStr(s.s2), ") \u2248 ", fmt(Math.sqrt(frNum(s.s2)), 2)), /* @__PURE__ */ React.createElement(Eq, null, "desvio populacional \u03C3 = \u221A(SQ / 5) = \u221A(", frStr(s.sigma2), ") \u2248 ", fmt(Math.sqrt(frNum(s.sigma2)), 2)));
  };
  return /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("p", { className: "text-sm" }, "Com os n\xFAmeros de cada linha d\xE1 para calcular o que a al\xEDnea (a) pede: o quanto as acur\xE1cias ", /* @__PURE__ */ React.createElement("b", null, "variam"), " de uma divis\xE3o para outra. S\xF3 as linhas com v\xE1rios n\xFAmeros permitem isso (repetido e K-Fold)."), linha("rep", "Hold-out repetido"), linha("kf", "K-Fold"), /* @__PURE__ */ React.createElement(Box, { kind: "warn", label: "Declare qual desvio usou" }, "o slide 15 da Aula 04 usa ", /* @__PURE__ */ React.createElement("code", null, "np.std"), ", que \xE9 o populacional (\xF7 n). A calculadora e a maioria dos livros d\xE3o o amostral (\xF7 n \u2212 1). Os dois servem para comparar, desde que voc\xEA escreva qual usou e use o mesmo nas duas linhas."), /* @__PURE__ */ React.createElement("p", { className: "text-sm" }, "Conclus\xE3o que a tabela permite: as m\xE9dias s\xE3o parecidas (", dec(stats(vals.rep).media), "% e ", dec(stats(vals.kf).media), "%), mas o repetido varia ", stats(vals.rep).amp, " pontos e o K-Fold s\xF3 ", stats(vals.kf).amp, ". \xC9 a ", /* @__PURE__ */ React.createElement("b", null, "dispers\xE3o"), ", n\xE3o a m\xE9dia, que separa as duas estrat\xE9gias."));
}
function Erros({ v }) {
  const vals = VALS_OF(v);
  return /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement(Box, { kind: "warn", label: "Erro 1: achar que os 5 n\xFAmeros do K-Fold s\xE3o 5 modelos competindo" }, 'n\xE3o se escolhe "o melhor fold" (', Math.max(...vals.kf), "%). Os cinco n\xFAmeros s\xE3o cinco medidas do ", /* @__PURE__ */ React.createElement("b", null, "mesmo procedimento"), ", cada uma com um peda\xE7o diferente dos dados no teste. O resultado do K-Fold \xE9 a m\xE9dia com o desvio: ", dec(stats(vals.kf).media), "% \xB1 ", fmt(Math.sqrt(frNum(stats(vals.kf).s2)), 2), " (amostral)."), /* @__PURE__ */ React.createElement(Box, { kind: "warn", label: "Erro 2: comparar o hold-out \xFAnico com as m\xE9dias como se fosse outro m\xE9todo melhor" }, v.unicoIgualPrimeiraRep ? /* @__PURE__ */ React.createElement(React.Fragment, null, "repare que o hold-out \xFAnico (", pct(v.unico), ") \xE9 exatamente a ", /* @__PURE__ */ React.createElement("b", null, "primeira"), " acur\xE1cia do repetido (", pct(vals.rep[0]), "). ") : null, "Ele \xE9 um \xFAnico sorteio, e o repetido mostra que outro sorteio podia ter dado ", Math.min(...vals.rep), '%. Por isso "', pct(v.unico), '" n\xE3o \xE9 confi\xE1vel sozinho: falta saber o quanto ele variaria.'), /* @__PURE__ */ React.createElement(Box, { kind: "warn", label: "Erro 3: confundir n\xFAmero de folds com n\xFAmero de exemplos" }, '"k = 5" s\xE3o 5 grupos de ', frStr(Fr(v.fold[0], v.fold[1])), " ", v.reg, ', n\xE3o 5 exemplos. No LOO, "', v.n, ' execu\xE7\xF5es" s\xE3o ', v.n, " modelos treinados, cada um testado em 1 exemplo."), /* @__PURE__ */ React.createElement(Box, { kind: "warn", label: "Erro 4: concluir que tanto faz porque as m\xE9dias s\xE3o parecidas" }, "o LOO e o K-Fold d\xE3o m\xE9dias pr\xF3ximas (", pct(v.loo), " e ", dec(stats(vals.kf).media), "%), mas o LOO treinou ", v.n, " modelos e o K-Fold 5 (", v.n / 5, " vezes mais caro). A al\xEDnea (c) pede exatamente esse trade-off."), /* @__PURE__ */ React.createElement(Box, { kind: "warn", label: "Erro 5: tratar o 70/30 como acur\xE1cia" }, '"70% treino / 30% teste" descreve a ', /* @__PURE__ */ React.createElement("b", null, "divis\xE3o dos dados"), " (", v.treinoInt, " para treinar, ", v.testeInt, " para testar), n\xE3o um resultado."));
}
function buildQuiz() {
  const qs = [];
  {
    const v = VV.A;
    qs.push({ q: "Vers\xE3o A (50 clientes): no hold-out \xFAnico 70/30, quantos clientes ficam no teste?", options: ["30", "15", "35", "10"], correct: 1, explain: "30% de 50 = 0,3 \xD7 50 = 15 clientes no teste e 35 no treino." });
  }
  {
    const v = VV.B;
    qs.push({ q: "Vers\xE3o B (45 pedidos): com k = 5, quantos pedidos tem cada fold?", options: ["5", "9", "13,5", "45"], correct: 1, explain: "45 / 5 = 9 pedidos por fold. O k conta grupos, n\xE3o exemplos." });
  }
  {
    qs.push({
      q: "Vers\xE3o do PDF: os n\xFAmeros 85%, 87%, 83%, 86%, 84% do K-Fold s\xE3o\u2026",
      options: ["5 modelos diferentes; o melhor \xE9 o de 87%", "a acur\xE1cia de cada fold no teste; o resultado \xE9 a m\xE9dia com o desvio", "5 sementes do hold-out"],
      correct: 1,
      explain: "Cada n\xFAmero \xE9 a acur\xE1cia de uma rodada, com um fold diferente no teste. Reporta-se a m\xE9dia (85%) e o desvio."
    });
  }
  {
    const v = VV.pdf;
    qs.push({ q: "Vers\xE3o do PDF: quantos modelos o Leave-One-Out treinou?", options: ["1", "5", "29", "30"], correct: 3, explain: "Um modelo por registro deixado de fora: 30 modelos, cada um testado em 1 registro." });
  }
  {
    const x = VALS.A.rep;
    const s = stats(x);
    const ok = fmt(Math.sqrt(frNum(s.s2)), 2);
    qs.push({
      q: "Vers\xE3o A: qual \xE9 o desvio padr\xE3o amostral do hold-out repetido (94, 76, 83, 68, 89)?",
      options: ["1,58", ok, "9,23", "26"],
      correct: 1,
      explain: "m\xE9dia 82; SQ = 144 + 36 + 1 + 196 + 49 = " + frStr(s.sq) + "; s = \u221A(" + frStr(s.sq) + "/4) = \u221A" + frStr(s.s2) + " \u2248 " + ok + ". 9,23 \xE9 o populacional (\xF75) e 26 \xE9 a amplitude."
    });
  }
  {
    const v = VV.B;
    qs.push({
      q: "Vers\xE3o B: o hold-out \xFAnico (95%) \xE9 igual a qual n\xFAmero da lista?",
      options: ["\xE0 m\xE9dia do K-Fold", "\xE0 primeira acur\xE1cia do hold-out repetido", "\xE0 m\xE9dia do LOO"],
      correct: 1,
      explain: "95% \xE9 a primeira das cinco acur\xE1cias do repetido (95, 77, 84, 69, 90). Outro sorteio daria outro n\xFAmero: por isso um hold-out \xFAnico n\xE3o basta."
    });
  }
  return qs;
}
function makeSteps(ver) {
  const v = VV[ver];
  return [
    { title: "1. A lista como o professor escreve", body: /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement(ProfList, { v }), /* @__PURE__ */ React.createElement("p", { className: "text-sm" }, 'Na Q1 a "tabela" vem como uma lista com quatro marcadores, um por estrat\xE9gia. N\xE3o h\xE1 colunas desenhadas, ent\xE3o \xE9 f\xE1cil ler os n\xFAmeros como se fossem todos da mesma coisa. Os pr\xF3ximos passos separam o que cada n\xFAmero significa.'), /* @__PURE__ */ React.createElement(Box, { kind: "conn" }, "A Lista 2 (Q1, Q3, Q4) e a Lista 3 (Q16, Q19, Q21) do professor usam a mesma forma de escrever: nome da estrat\xE9gia, entre par\xEAnteses como os dados foram divididos, e depois as acur\xE1cias.")) },
    { title: "2. Anatomia: cada linha \xE9 uma estrat\xE9gia, cada n\xFAmero \xE9 uma divis\xE3o", body: /* @__PURE__ */ React.createElement(Anatomy, { v }) },
    { title: "3. Explorador: como os dados foram divididos em cada linha", body: /* @__PURE__ */ React.createElement(Explorer, { v, key: ver }) },
    { title: "4. O que calcular com cada linha", body: /* @__PURE__ */ React.createElement(Contas, { v }) },
    { title: "5. Leituras erradas comuns", body: /* @__PURE__ */ React.createElement(Erros, { v }) },
    { title: "6. Mini-treino de leitura (as tr\xEAs vers\xF5es)", body: /* @__PURE__ */ React.createElement("div", null, buildQuiz().map((q, i) => /* @__PURE__ */ React.createElement(Quiz, { key: ver + i, ...q }))) },
    { title: "7. Checklist antes de responder", body: /* @__PURE__ */ React.createElement("ol", { className: "list-decimal ml-5 text-sm space-y-2" }, /* @__PURE__ */ React.createElement("li", null, "Para cada linha, anotei ", /* @__PURE__ */ React.createElement("b", null, "quantos n\xFAmeros"), " aparecem e o que cada um \xE9 (uma acur\xE1cia por divis\xE3o; no LOO, s\xF3 a m\xE9dia)."), /* @__PURE__ */ React.createElement("li", null, "Calculei o tamanho do teste: 30% de ", v.n, " = ", testeTxt(v), "; e o do fold: ", v.n, "/5 = ", frStr(Fr(v.fold[0], v.fold[1])), "."), /* @__PURE__ */ React.createElement("li", null, "Para o repetido e o K-Fold calculei m\xE9dia, amplitude e desvio, e ", /* @__PURE__ */ React.createElement("b", null, "escrevi qual desvio"), " usei."), /* @__PURE__ */ React.createElement("li", null, "Comparei a ", /* @__PURE__ */ React.createElement("b", null, "dispers\xE3o"), ", n\xE3o s\xF3 a m\xE9dia (al\xEDnea a)."), /* @__PURE__ */ React.createElement("li", null, "Tratei o hold-out \xFAnico como um sorteio s\xF3, que o repetido mostra que poderia ter dado outro valor (al\xEDnea b)."), /* @__PURE__ */ React.createElement("li", null, "Contei os modelos de cada estrat\xE9gia (1, 5, 5, ", v.n, ") para discutir custo (al\xEDnea c)."), /* @__PURE__ */ React.createElement("li", null, "Escrevi as contas, n\xE3o s\xF3 a conclus\xE3o.")) }
  ];
}
function App() {
  const [ver, setVer] = useState("pdf");
  const steps = useMemo(() => makeSteps(ver), [ver]);
  return /* @__PURE__ */ React.createElement("div", null, CONF.length > 0 && /* @__PURE__ */ React.createElement("div", { className: "bg-red-600 text-white p-3 text-sm" }, "Diverg\xEAncia entre o JS e o Python: ", CONF.join("; ")), /* @__PURE__ */ React.createElement(
    LessonShell,
    {
      title: "Como ler a tabela de estrat\xE9gias de valida\xE7\xE3o",
      subtitle: "AV1 Parte 1, Quest\xE3o 1 (as tr\xEAs vers\xF5es da prova) e Aula 04. O que \xE9 cada n\xFAmero, quantos modelos foram treinados e o que calcular.",
      steps,
      intro: /* @__PURE__ */ React.createElement(VersionPicker, { ver, setVer, nomes: NOMES })
    }
  ));
}
ReactDOM.createRoot(document.getElementById("root")).render(/* @__PURE__ */ React.createElement(App, null));
