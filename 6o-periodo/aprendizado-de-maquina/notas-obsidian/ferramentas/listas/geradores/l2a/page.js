const { useState } = React;
const REVEAL_ALL = typeof globalThis !== "undefined" && globalThis.__REVEAL_ALL__ === true;
const fmt = (v, d = 2) => {
  if (v === null || v === void 0 || !isFinite(v)) return "?";
  const r = Math.round(v * Math.pow(10, d)) / Math.pow(10, d);
  return String(r).replace("-", "\u2212").replace(".", ",");
};
const gcd = (a, b) => {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) {
    [a, b] = [b, a % b];
  }
  return a;
};
const frac = (a, b) => {
  const g = gcd(a, b);
  a /= g;
  b /= g;
  return b === 1 ? String(a) : a + "/" + b;
};
const sum = (a) => a.reduce((s, x) => s + x, 0);
const mean = (a) => sum(a) / a.length;
const ssq = (a) => {
  const m = mean(a);
  return a.reduce((s, x) => s + (x - m) * (x - m), 0);
};
const stdP = (a) => Math.sqrt(ssq(a) / a.length);
const stdS = (a) => Math.sqrt(ssq(a) / (a.length - 1));
const comb = (n, k) => {
  let r = 1;
  for (let i = 1; i <= k; i++) r = r * (n - k + i) / i;
  return Math.round(r);
};
const pct = (v, d = 1) => fmt(100 * v, d) + "%";
const Q1 = { ho: 95, kf: 86, sd: 4, k: 10 };
const Q1_EX = { N: 500, folds: [78, 82, 84, 84, 86, 86, 88, 90, 90, 92] };
const Q2_EX = { N: 40, pos: 4 };
const Q3 = { rep: 88, kf: 86, R: 10, testFrac: 0.3 };
const Q4_EX = { n: 20, acertos: 18 };
const Q5_EX = { treino: [2, 4, 4, 4, 5, 5, 7, 9], val: [40, 50] };
const Q1_GAP = Q1.ho - Q1.kf;
const Q1_Z = Q1_GAP / Q1.sd;
const Q1_F1 = [Q1.kf - Q1.sd, Q1.kf + Q1.sd];
const Q1_F2 = [Q1.kf - 2 * Q1.sd, Q1.kf + 2 * Q1.sd];
const Q1_EP = Q1.sd / Math.sqrt(Q1.k);
const Q1_FT = Q1_EX.N / Q1.k, Q1_FTR = Q1_EX.N - Q1_FT, Q1_HOT = Math.ceil(Q1_EX.N * 0.3);
const Q1_M = mean(Q1_EX.folds), Q1_SQ = ssq(Q1_EX.folds);
const Q2_P0 = comb(Q2_EX.N - Q2_EX.pos, 20) / comb(Q2_EX.N, 20);
const Q2_P1 = comb(Q2_EX.pos, 1) * comb(Q2_EX.N - Q2_EX.pos, 19) / comb(Q2_EX.N, 20);
const Q2_P0_FR = frac(comb(Q2_EX.N - Q2_EX.pos, 20), comb(Q2_EX.N, 20));
const Q2_P01_FR = frac(comb(Q2_EX.N - Q2_EX.pos, 20) + comb(Q2_EX.pos, 1) * comb(Q2_EX.N - Q2_EX.pos, 19), comb(Q2_EX.N, 20));
const Q3_NUNCA = Math.pow(1 - Q3.testFrac, Q3.R);
const Q3_VEZES = Q3.R * Q3.testFrac;
const Q4_SC = Array.from({ length: Q4_EX.n }, (_, i) => i < Q4_EX.acertos ? 100 : 0);
const Q4_ACC = Q4_EX.acertos / Q4_EX.n;
const Q4_EP = Math.sqrt(Q4_ACC * (1 - Q4_ACC) / Q4_EX.n);
const Q5_TODOS = Q5_EX.treino.concat(Q5_EX.val);
const Q5_MT = mean(Q5_EX.treino), Q5_ST = stdP(Q5_EX.treino);
const Q5_MA = mean(Q5_TODOS), Q5_SA = stdP(Q5_TODOS);
const zc = (x) => (x - Q5_MT) / Q5_ST, zv = (x) => (x - Q5_MA) / Q5_SA;
const BOX_STYLES = {
  def: ["border-emerald-500 bg-emerald-50", "Defini\xE7\xE3o"],
  warn: ["border-red-500 bg-red-50", "Pegadinha"],
  conn: ["border-blue-500 bg-blue-50", "Conex\xE3o"],
  formula: ["border-amber-500 bg-amber-50", "F\xF3rmula"],
  extra: ["border-neutral-400 bg-neutral-100", "(complemento)"]
};
function Box({ kind, label, children }) {
  const [cls, defaultLabel] = BOX_STYLES[kind];
  return /* @__PURE__ */ React.createElement("div", { className: "border-l-4 p-3 rounded text-sm my-2 " + cls }, /* @__PURE__ */ React.createElement("b", null, label || defaultLabel, ":"), " ", children);
}
function SimpleTable({ columns, rows, highlightRow = -1, small = false }) {
  return /* @__PURE__ */ React.createElement("div", { className: "overflow-x-auto" }, /* @__PURE__ */ React.createElement("table", { className: "w-full border-collapse my-2 " + (small ? "text-xs" : "text-sm") }, /* @__PURE__ */ React.createElement("thead", null, /* @__PURE__ */ React.createElement("tr", { className: "bg-neutral-800 text-white" }, columns.map((c, i) => /* @__PURE__ */ React.createElement("th", { key: i, className: "px-2 py-1.5 text-left" }, c.label)))), /* @__PURE__ */ React.createElement("tbody", null, rows.map((r, i) => /* @__PURE__ */ React.createElement("tr", { key: i, className: "border-b border-neutral-200 align-top " + (i === highlightRow ? "bg-amber-100" : "") }, columns.map((c, j) => /* @__PURE__ */ React.createElement("td", { key: j, className: "px-2 py-1.5" }, r[c.key])))))));
}
function Eq({ children }) {
  return /* @__PURE__ */ React.createElement("p", { className: "font-mono text-[13px] bg-white border border-neutral-200 rounded px-2 py-1 overflow-x-auto" }, children);
}
function Code({ children }) {
  return /* @__PURE__ */ React.createElement("pre", { className: "bg-neutral-900 text-neutral-100 text-xs rounded p-3 my-2 overflow-x-auto" }, children);
}
function Reveal({ label = "Mostrar o resultado", children }) {
  const [open, setOpen] = useState(REVEAL_ALL);
  return /* @__PURE__ */ React.createElement("div", { className: "my-2" }, !open ? /* @__PURE__ */ React.createElement("button", { onClick: () => setOpen(true), className: "px-3 py-1.5 rounded bg-amber-500 text-white text-sm font-semibold hover:bg-amber-600" }, label) : /* @__PURE__ */ React.createElement("div", { className: "fadein border border-amber-400 bg-amber-50 rounded p-3 text-sm" }, children));
}
const FONTE_STYLE = {
  enun: ["bg-blue-100 text-blue-900", "enunciado"],
  slide: ["bg-sky-100 text-sky-900", "slide"],
  regra: ["bg-neutral-200 text-neutral-800", "f\xF3rmula"],
  ant: ["bg-amber-100 text-amber-900", "item anterior"],
  agora: ["bg-emerald-100 text-emerald-900", "calculado agora"],
  ilus: ["bg-violet-100 text-violet-900", "exemplo ilustrativo"],
  compl: ["bg-purple-100 text-purple-900", "complemento"]
};
function Tag({ k }) {
  const st = FONTE_STYLE[k];
  return /* @__PURE__ */ React.createElement("span", { className: "inline-block text-[10px] font-bold rounded px-1.5 py-0.5 mr-1 align-middle " + st[0] }, st[1]);
}
function Fonte({ formulas = [], rows }) {
  return /* @__PURE__ */ React.createElement("div", null, formulas.map((f, i) => /* @__PURE__ */ React.createElement(Eq, { key: i }, f)), /* @__PURE__ */ React.createElement(
    SimpleTable,
    {
      columns: [{ label: "Termo", key: "t" }, { label: "Valor", key: "v" }, { label: "De onde vem", key: "d" }],
      rows: rows.map((r) => ({ t: /* @__PURE__ */ React.createElement("b", null, r[0]), v: r[1], d: /* @__PURE__ */ React.createElement("span", null, /* @__PURE__ */ React.createElement(Tag, { k: r[2] }), r[3]) }))
    }
  ), /* @__PURE__ */ React.createElement("p", { className: "text-xs text-neutral-500" }, "Azul = dado pela quest\xE3o \xB7 azul-claro = dito no slide \xB7 cinza = f\xF3rmula \xB7 \xE2mbar = vem de um item acima \xB7 verde = sai da conta deste item \xB7 lil\xE1s = n\xFAmero inventado s\xF3 para ilustrar (a quest\xE3o n\xE3o d\xE1) \xB7 roxo = complemento (n\xE3o est\xE1 no slide)."));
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
  }, className: "px-3 py-1 rounded text-neutral-600 text-sm hover:text-neutral-900" }, "Recome\xE7ar"), /* @__PURE__ */ React.createElement("span", { className: "text-xs text-neutral-500 ml-auto" }, "Passo ", k, " de ", n)), k === 0 && /* @__PURE__ */ React.createElement("p", { className: "text-sm text-neutral-500" }, "Tente responder no papel primeiro. Depois clique em ", /* @__PURE__ */ React.createElement("b", null, "Pr\xF3ximo passo"), " para ver o racioc\xEDnio se construir."), steps.slice(0, k).map((s, i) => /* @__PURE__ */ React.createElement("div", { key: i, className: "border-l-4 rounded px-3 py-2 my-2 text-sm leading-relaxed " + (i === k - 1 && k < n ? "border-indigo-600 bg-indigo-50/60 fadein" : "border-neutral-300 bg-neutral-50") }, /* @__PURE__ */ React.createElement("p", { className: "text-xs font-bold text-indigo-900 mb-1" }, "Passo ", i + 1, " \u2014 ", s.title), /* @__PURE__ */ React.createElement("div", { className: "space-y-1.5" }, s.body))), k === n && answer && /* @__PURE__ */ React.createElement("div", { className: "border-l-4 border-emerald-600 bg-emerald-50 rounded px-3 py-2 my-2 text-sm fadein" }, /* @__PURE__ */ React.createElement("b", null, "Resposta-modelo (como escrever na prova):"), " ", answer));
}
function QuestionBlock({ q }) {
  return /* @__PURE__ */ React.createElement("div", { id: "q" + q.num, className: "border border-neutral-300 rounded-xl p-5 bg-white mb-8" }, /* @__PURE__ */ React.createElement("h2", { className: "text-lg font-bold text-indigo-950 mb-2" }, "Quest\xE3o ", q.num, q.title ? " \u2014 " + q.title : ""), /* @__PURE__ */ React.createElement("div", { className: "border-l-4 border-neutral-400 bg-neutral-50 rounded px-3 py-2 text-sm leading-relaxed mb-3" }, q.statement), q.overview, q.parts.map((p) => /* @__PURE__ */ React.createElement("div", { key: p.label, className: "mt-4" }, /* @__PURE__ */ React.createElement("p", { className: "text-sm" }, /* @__PURE__ */ React.createElement("span", { className: "inline-block bg-indigo-700 text-white text-xs font-bold rounded px-2 py-0.5 mr-2" }, p.label, ")"), p.prompt), /* @__PURE__ */ React.createElement(StepPlayer, { steps: p.steps, answer: p.answer }))));
}
function FormulasLista() {
  return /* @__PURE__ */ React.createElement("div", { className: "mb-4" }, /* @__PURE__ */ React.createElement(Box, { kind: "def", label: "As contas destas cinco quest\xF5es e de onde pegar cada termo (consulta r\xE1pida)" }, /* @__PURE__ */ React.createElement(SimpleTable, { small: true, columns: [{ label: "O que calcular", key: "o" }, { label: "F\xF3rmula", key: "f" }, { label: "De onde pegar cada termo", key: "d" }], rows: [
    { o: "Hold-out", f: "teste = N \xD7 fra\xE7\xE3o de teste;  treino = N \u2212 teste", d: /* @__PURE__ */ React.createElement("span", null, "N e a fra\xE7\xE3o (70/30, 50/50\u2026) v\xEAm do enunciado. O slide 6 usa 70% de treino e divide os 30% restantes ao meio (valida\xE7\xE3o e teste). ", /* @__PURE__ */ React.createElement(Tag, { k: "compl" }), "o train_test_split arredonda o teste para cima.") },
    { o: "K-Fold", f: "valida\xE7\xE3o por fold = N / k;  treino por fold = N \u2212 N/k;  n\xBA de treinos = k", d: /* @__PURE__ */ React.createElement("span", null, "N e k do enunciado. Cada exemplo \xE9 valida\xE7\xE3o ", /* @__PURE__ */ React.createElement("b", null, "exatamente uma vez"), " e treino k \u2212 1 vezes ", /* @__PURE__ */ React.createElement(Tag, { k: "slide" }), "slides 11 e 12.") },
    { o: "Leave-one-out", f: "k = N;  N treinos;  valida\xE7\xE3o de 1 exemplo (acerta 100% ou 0%)", d: /* @__PURE__ */ React.createElement("span", null, "N do enunciado ", /* @__PURE__ */ React.createElement(Tag, { k: "slide" }), 'slide 16: "k \xE9 igual ao n\xFAmero total de dados N".') },
    { o: "M\xE9dia das execu\xE7\xF5es", f: "m\xE9dia = (x\u2081 + x\u2082 + \u2026 + x_k) / k", d: "x = acur\xE1cia de cada fold ou de cada execu\xE7\xE3o do hold-out repetido." },
    { o: "Desvio padr\xE3o", f: "\u03C3 = \u221A( \u03A3(x \u2212 m\xE9dia)\xB2 / k )   \xB7   s = \u221A( \u03A3(x \u2212 m\xE9dia)\xB2 / (k \u2212 1) )", d: /* @__PURE__ */ React.createElement("span", null, "\u03C3 \xE9 o que o c\xF3digo do slide 15 imprime (np.std divide por k). ", /* @__PURE__ */ React.createElement(Tag, { k: "compl" }), "s (divide por k \u2212 1) \xE9 o da estat\xEDstica de amostra pequena; declare qual usou.") },
    { o: 'Ler "86% \xB1 4%"', f: "m\xE9dia \xB1 desvio padr\xE3o das k execu\xE7\xF5es", d: '86 = m\xE9dia; 4 = desvio. N\xE3o \xE9 garantia de faixa nem "4% de erro".' },
    { o: "Hold-out repetido: exemplo nunca testado", f: "P(nunca) = (1 \u2212 fra\xE7\xE3o de teste)^R", d: /* @__PURE__ */ React.createElement("span", null, "R = n\xBA de repeti\xE7\xF5es, do enunciado ", /* @__PURE__ */ React.createElement(Tag, { k: "compl" }), "conta de probabilidade, fora do slide.") },
    { o: "Padroniza\xE7\xE3o sem vazamento", f: "z = (x \u2212 m\xE9dia do TREINO) / desvio do TREINO", d: /* @__PURE__ */ React.createElement("span", null, "M\xE9dia e desvio calculados ", /* @__PURE__ */ React.createElement("b", null, "s\xF3"), " com o treino (fit_transform no treino, transform no teste) ", /* @__PURE__ */ React.createElement(Tag, { k: "slide" }), "slide 19.") }
  ] }), /* @__PURE__ */ React.createElement("p", { className: "text-xs mt-1" }, 'Em cada item, um passo "De onde vem cada valor" mostra a origem de cada n\xFAmero usado. N\xFAmeros marcados como ', /* @__PURE__ */ React.createElement(Tag, { k: "ilus" }), " s\xE3o inventados para tornar a explica\xE7\xE3o concreta: o enunciado n\xE3o os d\xE1.")));
}
const Q1_BLOCK = {
  num: 1,
  title: "Hold-out 95% x K-Fold 86% \xB1 4%",
  statement: /* @__PURE__ */ React.createElement("span", null, "Um modelo foi avaliado com hold-out e obteve ", /* @__PURE__ */ React.createElement("b", null, "95% de acur\xE1cia"), ". Ao aplicar K-Fold (k=10), o resultado foi ", /* @__PURE__ */ React.createElement("b", null, "86% \xB1 4%"), ". ", /* @__PURE__ */ React.createElement("span", { className: "text-xs text-neutral-500" }, '(Na lista est\xE1 escrito "K-Foldk=10)": falta o par\xEAntese de abertura.)')),
  overview: /* @__PURE__ */ React.createElement(Box, { kind: "conn", label: "Vis\xE3o geral da quest\xE3o" }, "O mesmo modelo foi medido de dois jeitos e deu dois n\xFAmeros diferentes. A quest\xE3o quer que voc\xEA saiba ", /* @__PURE__ */ React.createElement("b", null, "qual n\xFAmero acreditar"), ' e por qu\xEA. \xC9 a pergunta do slide 29 ("Se o hold-out deu 95% e o K-Fold deu 88%, qual voc\xEA acredita?") e a mesma ideia da Q1 da AV1 Parte 1.'),
  parts: [
    { label: "a", prompt: "Explique por que o resultado do hold-out pode estar superestimado.", steps: [
      { title: "O que este item pede (em portugu\xEAs simples)", body: /* @__PURE__ */ React.createElement("p", null, '"Superestimado" = maior do que o desempenho que o modelo ter\xE1 de verdade. Voc\xEA precisa dizer ', /* @__PURE__ */ React.createElement("b", null, "o que no hold-out pode ter inflado o 95%"), ", usando o K-Fold como refer\xEAncia.") },
      { title: "De onde vem cada valor", body: /* @__PURE__ */ React.createElement(Fonte, { formulas: ["diferen\xE7a = hold-out \u2212 m\xE9dia do K-Fold", "diferen\xE7a em desvios = diferen\xE7a / desvio do K-Fold"], rows: [
        ["95%", "acur\xE1cia do hold-out", "enun", "uma \xFAnica divis\xE3o treino/teste"],
        ["86%", "m\xE9dia do K-Fold", "enun", "m\xE9dia das 10 acur\xE1cias de valida\xE7\xE3o"],
        ["4", "desvio padr\xE3o do K-Fold", "enun", "quanto as 10 acur\xE1cias se espalham em torno de 86"],
        ["k = 10", "10 divis\xF5es", "enun", "cada exemplo vira valida\xE7\xE3o uma vez"],
        ["alta variabilidade", "\u2014", "slide", "slides 7 e 9: o hold-out muda muito conforme a divis\xE3o e depende da aleatoriedade"]
      ] }) },
      { title: "Qu\xE3o longe o 95% est\xE1 do K-Fold", body: /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement(Eq, null, "diferen\xE7a = ", Q1.ho, " \u2212 ", Q1.kf, " = ", Q1_GAP, " pontos percentuais"), /* @__PURE__ */ React.createElement(Eq, null, "em desvios = ", Q1_GAP, " / ", Q1.sd, " = ", fmt(Q1_Z, 2), " desvios acima da m\xE9dia"), /* @__PURE__ */ React.createElement("p", null, "A maior parte dos folds fica a at\xE9 1 desvio da m\xE9dia: entre ", /* @__PURE__ */ React.createElement("b", null, Q1_F1[0], "% e ", Q1_F1[1], "%"), ". A 2 desvios: entre ", /* @__PURE__ */ React.createElement("b", null, Q1_F2[0], "% e ", Q1_F2[1], "%"), ". O 95% est\xE1 ", /* @__PURE__ */ React.createElement("b", null, "fora at\xE9 da faixa de 2 desvios"), ": n\xE3o parece um resultado t\xEDpico deste modelo.")) },
      { title: "Por que uma \xFAnica divis\xE3o engana", body: /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("ul", { className: "list-disc ml-5 space-y-1" }, /* @__PURE__ */ React.createElement("li", null, /* @__PURE__ */ React.createElement("b", null, "Sorte na divis\xE3o"), " ", /* @__PURE__ */ React.createElement(Tag, { k: "slide" }), "slide 9: o resultado depende de como os dados foram separados. Se o teste recebeu exemplos f\xE1ceis, a acur\xE1cia sobe sem o modelo ser melhor."), /* @__PURE__ */ React.createElement("li", null, /* @__PURE__ */ React.createElement("b", null, "Um s\xF3 peda\xE7o testado"), ": o hold-out mede o modelo em uma parte dos dados; o K-Fold testa ", /* @__PURE__ */ React.createElement("b", null, "todos os exemplos, uma vez cada"), ", e tira a m\xE9dia de 10 divis\xF5es ", /* @__PURE__ */ React.createElement(Tag, { k: "slide" }), "slides 12 e 13."), /* @__PURE__ */ React.createElement("li", null, /* @__PURE__ */ React.createElement("b", null, "Teste usado para ajustar"), ': se o mesmo teste serviu para escolher hiperpar\xE2metros ou o modelo, ele deixou de ser "dado nunca visto" ', /* @__PURE__ */ React.createElement(Tag, { k: "slide" }), 'slide 19: "ajustar modelo usando teste" \xE9 vazamento.'), /* @__PURE__ */ React.createElement("li", null, /* @__PURE__ */ React.createElement("b", null, "Dados desbalanceados sem estratificar"), ": o teste pode ter ca\xEDdo com poucos exemplos da classe dif\xEDcil ", /* @__PURE__ */ React.createElement(Tag, { k: "slide" }), "slides 7 e 8."))) },
      { title: "Exemplo concreto (n\xFAmeros inventados, s\xF3 para ver o efeito)", body: /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("p", null, /* @__PURE__ */ React.createElement(Tag, { k: "ilus" }), "Suponha N = ", Q1_EX.N, " exemplos. No K-Fold com k = 10, cada fold valida ", Q1_FT, " exemplos e treina com ", Q1_FTR, ". Um hold-out 70/30 testaria ", Q1_HOT, ". Uma possibilidade de 10 acur\xE1cias com m\xE9dia 86 e desvio 4:"), /* @__PURE__ */ React.createElement(Eq, null, Q1_EX.folds.join("%, "), "%"), /* @__PURE__ */ React.createElement(Reveal, null, /* @__PURE__ */ React.createElement("p", null, "M\xE9dia = ", sum(Q1_EX.folds), " / 10 = ", /* @__PURE__ */ React.createElement("b", null, fmt(Q1_M, 2), "%"), ". Maior fold = ", /* @__PURE__ */ React.createElement("b", null, Math.max(...Q1_EX.folds), "%"), ". ", /* @__PURE__ */ React.createElement("b", null, "Nenhum"), " dos 10 testes chegou a 95%."), /* @__PURE__ */ React.createElement("p", null, /* @__PURE__ */ React.createElement(Tag, { k: "compl" }), "Um teste de ", Q1_HOT, " exemplos varia ", /* @__PURE__ */ React.createElement("b", null, "menos"), " que um fold de ", Q1_FT, ", ent\xE3o tirar 95% por pura sorte num teste maior \xE9 ainda menos prov\xE1vel: vale procurar vazamento ou uso do teste no ajuste."))) }
    ], answer: /* @__PURE__ */ React.createElement("span", null, "O hold-out usa ", /* @__PURE__ */ React.createElement("b", null, "uma \xFAnica divis\xE3o"), ": o n\xFAmero depende de quais exemplos ca\xEDram no teste (slide 9). Os 95% est\xE3o ", Q1_GAP, " pontos acima da m\xE9dia do K-Fold, ou ", Q1_GAP, "/", Q1.sd, " = ", fmt(Q1_Z, 2), " desvios, fora da faixa ", Q1_F2[0], "\u2013", Q1_F2[1], "% (\xB12 desvios). Provavelmente a divis\xE3o foi favor\xE1vel (teste com exemplos f\xE1ceis) ou o teste foi usado para ajustar o modelo, o que \xE9 vazamento. O K-Fold \xE9 mais confi\xE1vel porque testa cada exemplo uma vez e faz a m\xE9dia de 10 divis\xF5es.") },
    { label: "b", prompt: "O desvio padr\xE3o do K-Fold indica o qu\xEA sobre o modelo?", steps: [
      { title: "O que este item pede (em portugu\xEAs simples)", body: /* @__PURE__ */ React.createElement("p", null, 'Interpretar o "\xB1 4": o que esse n\xFAmero diz sobre o comportamento do modelo quando os dados de treino e de valida\xE7\xE3o mudam.') },
      { title: 'Como ler "86% \xB1 4%"', body: /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement(SimpleTable, { small: true, columns: [{ key: "p", label: "Parte" }, { key: "s", label: "O que \xE9" }], rows: [
        { p: "86%", s: "a m\xE9dia das 10 acur\xE1cias de valida\xE7\xE3o (uma por fold)" },
        { p: "\xB1 4%", s: "o desvio padr\xE3o dessas 10 acur\xE1cias: o quanto elas se afastam, em m\xE9dia, de 86" }
      ] }), /* @__PURE__ */ React.createElement(Box, { kind: "warn", label: "Leituras erradas comuns" }, '"o modelo acerta sempre entre 82% e 90%" (n\xE3o \xE9 garantia; \xE9 o espalhamento t\xEDpico) \xB7 "4% de erro" (o erro \xE9 100 \u2212 86 = 14%) \xB7 "4% \xE9 a diferen\xE7a entre treino e teste" (n\xE3o: \xE9 a varia\xE7\xE3o entre os folds).'), /* @__PURE__ */ React.createElement("p", null, "O c\xF3digo do slide 15 imprime exatamente isto: ", /* @__PURE__ */ React.createElement("code", null, "np.mean(scores)"), " e ", /* @__PURE__ */ React.createElement("code", null, "np.std(scores)"), ".")) },
      { title: "De onde vem o 4 (conta com os folds do exemplo)", body: /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("p", null, /* @__PURE__ */ React.createElement(Tag, { k: "ilus" }), "Com as 10 acur\xE1cias inventadas do item (a):"), /* @__PURE__ */ React.createElement(
        SimpleTable,
        {
          small: true,
          columns: [{ key: "i", label: "fold" }, { key: "x", label: "acur\xE1cia x (%)" }, { key: "d", label: "x \u2212 " + fmt(Q1_M, 0) }, { key: "q", label: "(x \u2212 " + fmt(Q1_M, 0) + ")\xB2" }],
          rows: Q1_EX.folds.map((x, i) => ({ i: i + 1, x, d: fmt(x - Q1_M, 0), q: fmt((x - Q1_M) * (x - Q1_M), 0) })).concat([{ i: "\u03A3", x: sum(Q1_EX.folds), d: "0", q: fmt(Q1_SQ, 0) }])
        }
      ), /* @__PURE__ */ React.createElement(Reveal, null, /* @__PURE__ */ React.createElement(Eq, null, "\u03C3 (np.std, divide por 10) = \u221A(", fmt(Q1_SQ, 0), " / 10) = \u221A", fmt(Q1_SQ / 10, 0), " = ", fmt(stdP(Q1_EX.folds), 2)), /* @__PURE__ */ React.createElement(Eq, null, "s (amostral, divide por 9) = \u221A(", fmt(Q1_SQ, 0), " / 9) = ", fmt(stdS(Q1_EX.folds), 2)), /* @__PURE__ */ React.createElement("p", null, "Os dois servem; na prova, ", /* @__PURE__ */ React.createElement("b", null, "declare qual usou"), "."))) },
      { title: "O que o desvio diz sobre o modelo", body: /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("ul", { className: "list-disc ml-5 space-y-1" }, /* @__PURE__ */ React.createElement("li", null, 'O K-Fold mostra "como o modelo se comporta diante de varia\xE7\xF5es nos dados de treinamento" ', /* @__PURE__ */ React.createElement(Tag, { k: "slide" }), "slide 14. O desvio mede essa sensibilidade."), /* @__PURE__ */ React.createElement("li", null, /* @__PURE__ */ React.createElement("b", null, "Desvio baixo"), " = desempenho est\xE1vel, pouco dependente de quais dados o modelo recebe. ", /* @__PURE__ */ React.createElement("b", null, "Desvio alto"), " = modelo inst\xE1vel (alta vari\xE2ncia), dataset pequeno ou heterog\xEAneo."), /* @__PURE__ */ React.createElement("li", null, "4 pontos \xE9 moderado: a maioria dos folds fica entre ", Q1_F1[0], "% e ", Q1_F1[1], '%. Compare com a pergunta do slide 29: "\xC9 melhor um modelo com 90% \xB1 10% ou 85% \xB1 2%?". O segundo \xE9 mais previs\xEDvel.'))) },
      { title: "Qu\xE3o precisa \xE9 a m\xE9dia 86% (complemento)", body: /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("p", null, /* @__PURE__ */ React.createElement(Tag, { k: "compl" }), "O desvio dos folds (4) n\xE3o \xE9 a incerteza da m\xE9dia. A m\xE9dia de 10 folds varia menos, cerca de desvio / \u221Ak:"), /* @__PURE__ */ React.createElement(Eq, null, "4 / \u221A10 = ", fmt(Q1_EP, 2), " ponto  \u2192  86 \xB1 2 \xD7 ", fmt(Q1_EP, 2), " \u2248 ", fmt(Q1.kf - 2 * Q1_EP, 1), "% a ", fmt(Q1.kf + 2 * Q1_EP, 1), "%"), /* @__PURE__ */ React.createElement("p", { className: "text-xs text-neutral-500" }, "Aproxima\xE7\xE3o: trata os folds como independentes, o que n\xE3o \xE9 exato (eles compartilham dados de treino). N\xE3o est\xE1 nos slides.")) }
    ], answer: /* @__PURE__ */ React.createElement("span", null, '"86% \xB1 4%" \xE9 a m\xE9dia e o desvio padr\xE3o das 10 acur\xE1cias de valida\xE7\xE3o. O desvio mostra o quanto o desempenho muda quando mudam os dados de treino e de valida\xE7\xE3o (slide 14). 4 pontos indica estabilidade moderada: a maioria dos folds fica entre ', Q1_F1[0], "% e ", Q1_F1[1], "%. O desvio n\xE3o \xE9 o erro do modelo (o erro \xE9 cerca de 14%) nem uma faixa garantida. Quanto menor o desvio, mais previs\xEDvel o modelo; um desvio alto indicaria um modelo sens\xEDvel aos dados (alta vari\xE2ncia).") },
    { label: "c", prompt: "Voc\xEA confiaria nesse modelo para produ\xE7\xE3o? Justifique", steps: [
      { title: "O que este item pede (em portugu\xEAs simples)", body: /* @__PURE__ */ React.createElement("p", null, "Uma decis\xE3o justificada. N\xE3o h\xE1 uma \xFAnica resposta certa: a nota vem de ", /* @__PURE__ */ React.createElement("b", null, "usar os n\xFAmeros certos"), " e dizer ", /* @__PURE__ */ React.createElement("b", null, "o que falta conferir"), ".") },
      { title: "O que pesar", body: /* @__PURE__ */ React.createElement("ul", { className: "list-disc ml-5 space-y-1" }, /* @__PURE__ */ React.createElement("li", null, /* @__PURE__ */ React.createElement("b", null, "Qual n\xFAmero usar:"), " o esperado em produ\xE7\xE3o \xE9 ~86%, n\xE3o 95% (item a)."), /* @__PURE__ */ React.createElement("li", null, /* @__PURE__ */ React.createElement("b", null, "Estabilidade:"), " \xB1 4 pontos; o pior fold t\xEDpico fica perto de ", Q1_F2[0], "%\u2013", Q1_F1[0], "%. Isso atende o requisito do problema?"), /* @__PURE__ */ React.createElement("li", null, /* @__PURE__ */ React.createElement("b", null, "Diferen\xE7a 95 x 86:"), " precisa ser explicada antes. Se houver vazamento, o pr\xF3prio 86% pode estar contaminado."), /* @__PURE__ */ React.createElement("li", null, /* @__PURE__ */ React.createElement("b", null, "M\xE9trica:"), " se as classes forem desbalanceadas, acur\xE1cia engana (Aula 05): olhe precis\xE3o, recall e F1 por classe."), /* @__PURE__ */ React.createElement("li", null, /* @__PURE__ */ React.createElement("b", null, "Teste final:"), " o slide 4 separa treino, valida\xE7\xE3o e teste; o teste reservado deve ser usado ", /* @__PURE__ */ React.createElement("b", null, "uma vez"), ", no fim, para confirmar.")) }
    ], answer: /* @__PURE__ */ React.createElement("span", null, "Confiaria com ressalvas, e com a expectativa de cerca de ", /* @__PURE__ */ React.createElement("b", null, "86%"), ", n\xE3o de 95%. O K-Fold (10 divis\xF5es, cada exemplo testado uma vez) \xE9 a estimativa confi\xE1vel; os 95% vieram de uma \xFAnica divis\xE3o e ficam ", fmt(Q1_Z, 2), " desvios acima. O desvio de 4 pontos indica estabilidade razo\xE1vel. Antes de colocar em produ\xE7\xE3o, eu (1) investigaria a diferen\xE7a 95 x 86 para descartar vazamento, (2) confirmaria que 86% atende ao requisito do neg\xF3cio, (3) olharia precis\xE3o e recall por classe, caso os dados sejam desbalanceados, e (4) confirmaria o resultado no conjunto de teste reservado.") }
  ]
};
const Q2_BLOCK = {
  num: 2,
  title: "50% treino e 50% teste",
  statement: /* @__PURE__ */ React.createElement("span", null, "Um iniciante em machine learning decide usar: ", /* @__PURE__ */ React.createElement("b", null, "50% treino"), " e ", /* @__PURE__ */ React.createElement("b", null, "50% teste"), ", e afirma: ", /* @__PURE__ */ React.createElement("i", null, '"Minha avalia\xE7\xE3o \xE9 mais confi\xE1vel."')),
  overview: /* @__PURE__ */ React.createElement(Box, { kind: "conn", label: "Vis\xE3o geral da quest\xE3o" }, "\xC9 o trade-off do slide 5: ", /* @__PURE__ */ React.createElement("b", null, "mais dados de treino"), " \u2192 o modelo aprende melhor; ", /* @__PURE__ */ React.createElement("b", null, "mais dados de teste"), " \u2192 a medida \xE9 mais est\xE1vel. O iniciante s\xF3 olhou o segundo lado. Os tr\xEAs itens v\xE3o do erro (a), ao caso em que ele custa caro (b), at\xE9 a escolha equilibrada (c)."),
  parts: [
    { label: "a", prompt: "O que ele est\xE1 ignorando sobre aprendizado do modelo?", steps: [
      { title: "O que este item pede (em portugu\xEAs simples)", body: /* @__PURE__ */ React.createElement("p", null, "Dizer o que se perde ao ", /* @__PURE__ */ React.createElement("b", null, "tirar metade dos dados do treino"), ".") },
      { title: "O que o slide diz", body: /* @__PURE__ */ React.createElement(Fonte, { rows: [
        ["mais dados de treino", "melhor aprendizado", "slide", "slide 5"],
        ["mais dados de teste", "avalia\xE7\xE3o mais confi\xE1vel", "slide", "slide 5"],
        ["trade-off", "n\xE3o d\xE1 para ter os dois", "slide", 'slide 5: "Trade-off entre aprendizado e avalia\xE7\xE3o"'],
        ["uma s\xF3 divis\xE3o", "alta variabilidade", "slide", "slides 7 e 9: o 50/50 continua sendo um hold-out \xFAnico"]
      ] }) },
      { title: "O que ele ignora", body: /* @__PURE__ */ React.createElement("ul", { className: "list-disc ml-5 space-y-1" }, /* @__PURE__ */ React.createElement("li", null, /* @__PURE__ */ React.createElement("b", null, "O modelo aprende menos"), ": com metade dos dados, ele v\xEA menos exemplos e menos varia\xE7\xE3o. Fica pior do que poderia ser."), /* @__PURE__ */ React.createElement("li", null, /* @__PURE__ */ React.createElement("b", null, "A avalia\xE7\xE3o mede outro modelo"), ": o teste grande d\xE1 uma medida est\xE1vel ", /* @__PURE__ */ React.createElement("b", null, "de um modelo pior"), ", treinado com 50%. ", /* @__PURE__ */ React.createElement(Tag, { k: "compl" }), "Quanto menos treino, mais ", /* @__PURE__ */ React.createElement("b", null, "pessimista"), " \xE9 a estimativa em rela\xE7\xE3o ao modelo final, treinado com tudo."), /* @__PURE__ */ React.createElement("li", null, /* @__PURE__ */ React.createElement("b", null, "Continua sendo uma \xFAnica divis\xE3o"), ': "mais confi\xE1vel" exigiria v\xE1rias divis\xF5es (repetir ou K-Fold), n\xE3o um teste maior.')) }
    ], answer: /* @__PURE__ */ React.createElement("span", null, "Ele ignora que o modelo aprende com o treino: tirar metade dos dados do treino deixa o modelo pior (slide 5: mais treino, melhor aprendizado). O teste grande d\xE1 uma medida mais est\xE1vel, mas de um modelo enfraquecido, e continua sendo uma \xFAnica divis\xE3o, sujeita \xE0 sorte do sorteio (slides 7 e 9). Mais teste n\xE3o compensa menos aprendizado: \xE9 um trade-off.") },
    { label: "b", prompt: "Em que cen\xE1rio essa decis\xE3o pode ser desastrosa?", steps: [
      { title: "O que este item pede (em portugu\xEAs simples)", body: /* @__PURE__ */ React.createElement("p", null, "Um cen\xE1rio concreto em que perder metade do treino ", /* @__PURE__ */ React.createElement("b", null, "estraga o modelo"), ".") },
      { title: "Os cen\xE1rios", body: /* @__PURE__ */ React.createElement("ul", { className: "list-disc ml-5 space-y-1" }, /* @__PURE__ */ React.createElement("li", null, /* @__PURE__ */ React.createElement("b", null, "Dataset pequeno"), ": o slide 7 j\xE1 avisa que, dependendo do tamanho, pode ser invi\xE1vel separar os dados; com 50/50 fica pior."), /* @__PURE__ */ React.createElement("li", null, /* @__PURE__ */ React.createElement("b", null, "Classe rara"), ": poucos exemplos positivos; metade pode nem aparecer no treino."), /* @__PURE__ */ React.createElement("li", null, /* @__PURE__ */ React.createElement("b", null, "Modelo que precisa de muitos dados"), " ou com muitos atributos.")) },
      { title: "Exemplo com n\xFAmeros (inventados)", body: /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("p", null, /* @__PURE__ */ React.createElement(Tag, { k: "ilus" }), Q2_EX.N, " exemplos, dos quais ", Q2_EX.pos, " s\xE3o da classe rara (10%). Com 50/50 sem estratificar, o treino recebe ", Q2_EX.N / 2, " exemplos sorteados. Em m\xE9dia caem ", Q2_EX.pos * (Q2_EX.N / 2) / Q2_EX.N, " positivos no treino, mas pode cair menos:"), /* @__PURE__ */ React.createElement(Reveal, null, /* @__PURE__ */ React.createElement(Eq, null, "P(nenhum positivo no treino) = C(", Q2_EX.N - Q2_EX.pos, ", 20) / C(", Q2_EX.N, ", 20) = ", Q2_P0_FR, " \u2248 ", pct(Q2_P0, 1)), /* @__PURE__ */ React.createElement(Eq, null, "P(no m\xE1ximo 1 positivo no treino) = ", Q2_P01_FR, " \u2248 ", pct(Q2_P0 + Q2_P1, 1)), /* @__PURE__ */ React.createElement("p", null, "Em cerca de ", /* @__PURE__ */ React.createElement("b", null, "1 em cada 3 sorteios"), " o modelo treina com 0 ou 1 exemplo da classe que mais importa. Ele n\xE3o tem como aprender a reconhec\xEA-la."), /* @__PURE__ */ React.createElement("p", { className: "text-xs text-neutral-500" }, /* @__PURE__ */ React.createElement(Tag, { k: "compl" }), "Conta hipergeom\xE9trica: escolher os 20 do treino entre os ", Q2_EX.N - Q2_EX.pos, " negativos, dividido por todas as escolhas de 20 entre ", Q2_EX.N, ". N\xE3o est\xE1 nos slides."))) }
    ], answer: /* @__PURE__ */ React.createElement("span", null, "Em um dataset pequeno ou com classe rara. Por exemplo, com ", Q2_EX.N, " registros e ", Q2_EX.pos, " casos de fraude, o 50/50 treina com ", Q2_EX.N / 2, " registros. Sem estratificar, h\xE1 ", pct(Q2_P0 + Q2_P1, 0), " de chance de o treino ter no m\xE1ximo 1 caso de fraude, e o modelo nunca aprende a classe que importa. O mesmo vale para modelos que precisam de muitos exemplos ou datasets com muitos atributos.") },
    { label: "c", prompt: "Qual seria um compromisso mais adequado?", steps: [
      { title: "O que este item pede (em portugu\xEAs simples)", body: /* @__PURE__ */ React.createElement("p", null, "Propor uma divis\xE3o (ou um m\xE9todo) que equilibre aprender e avaliar.") },
      { title: "As op\xE7\xF5es do slide", body: /* @__PURE__ */ React.createElement("ul", { className: "list-disc ml-5 space-y-1" }, /* @__PURE__ */ React.createElement("li", null, /* @__PURE__ */ React.createElement("b", null, "Hold-out 70/30 ou 80/20"), ": o slide 6 usa 70% de treino e divide os 30% restantes em valida\xE7\xE3o e teste."), /* @__PURE__ */ React.createElement("li", null, /* @__PURE__ */ React.createElement("b", null, "Estratificar"), " se houver classe rara (slide 8: ", /* @__PURE__ */ React.createElement("code", null, "stratify=y"), ")."), /* @__PURE__ */ React.createElement("li", null, /* @__PURE__ */ React.createElement("b", null, "K-Fold (k = 5 ou 10)"), " (slide 14): cada exemplo serve de treino e de valida\xE7\xE3o, sem perder dados.")) },
      { title: "Comparando com o exemplo de 40 registros", body: /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement(SimpleTable, { small: true, columns: [{ key: "m", label: "M\xE9todo" }, { key: "t", label: "Treino" }, { key: "v", label: "Avaliado em" }], rows: [
        { m: "50/50", t: Q2_EX.N / 2 + " exemplos", v: Q2_EX.N / 2 + " exemplos, uma vez" },
        { m: "80/20", t: Q2_EX.N * 0.8 + " exemplos", v: Q2_EX.N * 0.2 + " exemplos, uma vez" },
        { m: "K-Fold, k = 5", t: Q2_EX.N * 4 / 5 + " exemplos em cada um dos 5 treinos", v: "todos os " + Q2_EX.N + ", cada um uma vez" }
      ] }), /* @__PURE__ */ React.createElement("p", null, /* @__PURE__ */ React.createElement(Tag, { k: "compl" }), "Depois de escolher o modelo, treina-se o modelo final com todos os dados.")) }
    ], answer: /* @__PURE__ */ React.createElement("span", null, "Uma divis\xE3o como 70/30 ou 80/20 (o slide 6 usa 70% de treino), estratificada se houver classe rara (slide 8). Melhor ainda, K-Fold com k = 5 ou 10 (slide 14): cada modelo treina com 80% a 90% dos dados e, ao final, todos os exemplos foram avaliados uma vez. Assim o modelo aprende com quase tudo e a avalia\xE7\xE3o usa v\xE1rias divis\xF5es, n\xE3o uma s\xF3.") }
  ]
};
const Q3_BLOCK = {
  num: 3,
  title: "Repeated hold-out 88% x K-Fold 86%",
  statement: /* @__PURE__ */ React.createElement("span", null, "Um modelo foi avaliado com: ", /* @__PURE__ */ React.createElement("b", null, "Repeated hold-out (10 execu\xE7\xF5es): m\xE9dia = 88%"), " e ", /* @__PURE__ */ React.createElement("b", null, "K-Fold: m\xE9dia = 86%"), ". O aluno afirma: ", /* @__PURE__ */ React.createElement("i", null, '"Repeated hold-out \xE9 melhor porque deu maior acur\xE1cia."')),
  overview: /* @__PURE__ */ React.createElement(Box, { kind: "conn", label: "Vis\xE3o geral da quest\xE3o" }, 'A pegadinha \xE9 o "porque deu maior acur\xE1cia". O m\xE9todo de avalia\xE7\xE3o ', /* @__PURE__ */ React.createElement("b", null, "n\xE3o muda o modelo"), ": os dois n\xFAmeros s\xE3o duas estimativas do mesmo modelo. O crit\xE9rio para escolher um m\xE9todo \xE9 a ", /* @__PURE__ */ React.createElement("b", null, "confiabilidade"), " (vi\xE9s, vari\xE2ncia e custo, slide 18), n\xE3o o valor mais alto."),
  parts: [
    { label: "a", prompt: "Identifique o erro conceitual", steps: [
      { title: "O que este item pede (em portugu\xEAs simples)", body: /* @__PURE__ */ React.createElement("p", null, "Apontar o erro de racioc\xEDnio na frase do aluno.") },
      { title: "De onde vem cada valor", body: /* @__PURE__ */ React.createElement(Fonte, { rows: [
        ["88%", "m\xE9dia do repeated hold-out", "enun", "10 execu\xE7\xF5es com sementes diferentes"],
        ["86%", "m\xE9dia do K-Fold", "enun", "o k n\xE3o foi informado"],
        ["desvios", "n\xE3o informados", "enun", "sem eles n\xE3o d\xE1 para saber se 2 pontos \xE9 diferen\xE7a real"],
        ["vi\xE9s, vari\xE2ncia, custo", "tabela", "slide", "slide 18: \xE9 assim que se comparam os m\xE9todos"]
      ] }) },
      { title: "O erro", body: /* @__PURE__ */ React.createElement("ul", { className: "list-disc ml-5 space-y-1" }, /* @__PURE__ */ React.createElement("li", null, /* @__PURE__ */ React.createElement("b", null, "O m\xE9todo avalia, n\xE3o treina um modelo melhor."), " \xC9 o mesmo modelo medido de dois jeitos. Escolher o m\xE9todo pelo maior n\xFAmero \xE9 escolher o term\xF4metro que marca a temperatura que voc\xEA queria."), /* @__PURE__ */ React.createElement("li", null, /* @__PURE__ */ React.createElement("b", null, "2 pontos pode ser ru\xEDdo"), ": ", Q3.rep, " \u2212 ", Q3.kf, " = ", Q3.rep - Q3.kf, ". Sem os desvios padr\xE3o n\xE3o h\xE1 como dizer que as estimativas diferem."), /* @__PURE__ */ React.createElement("li", null, /* @__PURE__ */ React.createElement("b", null, "A estimativa mais alta pode ser a mais otimista"), ", n\xE3o a mais correta. Um m\xE9todo se escolhe pela confiabilidade.")) }
    ], answer: /* @__PURE__ */ React.createElement("span", null, "O aluno trata o m\xE9todo de avalia\xE7\xE3o como se ele melhorasse o modelo. Os dois n\xFAmeros s\xE3o estimativas do mesmo modelo, e o m\xE9todo se escolhe pela confiabilidade (vi\xE9s, vari\xE2ncia e custo, slide 18), n\xE3o pelo valor mais alto. A diferen\xE7a de ", Q3.rep - Q3.kf, " pontos tamb\xE9m pode ser s\xF3 ru\xEDdo: sem os desvios padr\xE3o, n\xE3o d\xE1 para afirmar que um resultado \xE9 maior que o outro.") },
    { label: "b", prompt: "Qual m\xE9todo tende a usar melhor os dados?", steps: [
      { title: "O que este item pede (em portugu\xEAs simples)", body: /* @__PURE__ */ React.createElement("p", null, "Dizer qual m\xE9todo aproveita melhor cada exemplo, para treino e para avalia\xE7\xE3o.") },
      { title: "Como cada um usa os exemplos", body: /* @__PURE__ */ React.createElement("ul", { className: "list-disc ml-5 space-y-1" }, /* @__PURE__ */ React.createElement("li", null, /* @__PURE__ */ React.createElement("b", null, "K-Fold"), ": cada exemplo \xE9 valida\xE7\xE3o ", /* @__PURE__ */ React.createElement("b", null, "exatamente uma vez"), " e treino k \u2212 1 vezes (slides 11 e 12). Ningu\xE9m fica de fora e ningu\xE9m \xE9 contado duas vezes."), /* @__PURE__ */ React.createElement("li", null, /* @__PURE__ */ React.createElement("b", null, "Repeated hold-out"), ": cada execu\xE7\xE3o sorteia de novo, independente das outras (slide 10). Os testes se sobrep\xF5em: alguns exemplos s\xE3o testados v\xE1rias vezes, outros nunca.")) },
      { title: "Quantos exemplos nunca s\xE3o testados (conta)", body: /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("p", null, /* @__PURE__ */ React.createElement(Tag, { k: "compl" }), "O enunciado n\xE3o diz a propor\xE7\xE3o do hold-out; supondo 70/30, em cada execu\xE7\xE3o um exemplo tem 70% de chance de ficar fora do teste. Em ", Q3.R, " execu\xE7\xF5es:"), /* @__PURE__ */ React.createElement(Reveal, null, /* @__PURE__ */ React.createElement(Eq, null, "P(nunca testado) = 0,7^", Q3.R, " = ", fmt(Q3_NUNCA, 4), " \u2248 ", pct(Q3_NUNCA, 1)), /* @__PURE__ */ React.createElement("p", null, "Em m\xE9dia cada exemplo cai no teste ", fmt(Q3_VEZES, 0), " vezes, mas de forma desigual, e cerca de ", /* @__PURE__ */ React.createElement("b", null, pct(Q3_NUNCA, 1), " dos exemplos nunca s\xE3o avaliados"), ". No K-Fold, 0% fica sem avalia\xE7\xE3o."))) }
    ], answer: /* @__PURE__ */ React.createElement("span", null, "O K-Fold. Cada exemplo \xE9 usado como valida\xE7\xE3o exatamente uma vez e como treino k \u2212 1 vezes, ent\xE3o todos os dados s\xE3o aproveitados de forma sistem\xE1tica. No repeated hold-out as divis\xF5es s\xE3o sorteadas de forma independente e se sobrep\xF5em: com 10 execu\xE7\xF5es de 70/30, cerca de ", pct(Q3_NUNCA, 1), " dos exemplos nunca entram no teste, enquanto outros entram v\xE1rias vezes.") },
    { label: "c", prompt: "Quando repeated hold-out pode ser prefer\xEDvel?", steps: [
      { title: "O que este item pede (em portugu\xEAs simples)", body: /* @__PURE__ */ React.createElement("p", null, "Um caso em que repetir o hold-out faz mais sentido que o K-Fold. ", /* @__PURE__ */ React.createElement(Tag, { k: "compl" }), 'O slide s\xF3 diz que o repeated hold-out "reduz a variabilidade" (slide 10) e sugere 30 repeti\xE7\xF5es na pr\xE1tica (slide 30); os cen\xE1rios abaixo s\xE3o complemento.') },
      { title: "Os cen\xE1rios", body: /* @__PURE__ */ React.createElement("ul", { className: "list-disc ml-5 space-y-1" }, /* @__PURE__ */ React.createElement("li", null, /* @__PURE__ */ React.createElement("b", null, "Quando se quer controlar o tamanho do teste e o n\xFAmero de repeti\xE7\xF5es separadamente"), ": no K-Fold, o teste \xE9 sempre 1/k dos dados; no repeated hold-out d\xE1 para usar 30% de teste e 30 repeti\xE7\xF5es."), /* @__PURE__ */ React.createElement("li", null, /* @__PURE__ */ React.createElement("b", null, "Quando se quer mais repeti\xE7\xF5es do que um K-Fold permite"), " (o slide 30 fala em 30 execu\xE7\xF5es), para estabilizar a m\xE9dia."), /* @__PURE__ */ React.createElement("li", null, /* @__PURE__ */ React.createElement("b", null, "Dataset grande"), ": cada teste j\xE1 \xE9 grande e est\xE1vel, ent\xE3o poucas repeti\xE7\xF5es bastam e o custo fica sob controle."), /* @__PURE__ */ React.createElement("li", null, /* @__PURE__ */ React.createElement("b", null, "Imitar a divis\xE3o que ser\xE1 usada em produ\xE7\xE3o"), " (por exemplo, sempre 80/20 estratificado).")) }
    ], answer: /* @__PURE__ */ React.createElement("span", null, "Quando se quer escolher livremente o tamanho do teste e o n\xFAmero de repeti\xE7\xF5es (no K-Fold o teste \xE9 sempre 1/k), quando se quer muitas repeti\xE7\xF5es (o slide 30 sugere 30) para estabilizar a m\xE9dia, ou em datasets grandes, em que poucas repeti\xE7\xF5es com testes grandes j\xE1 d\xE3o uma estimativa est\xE1vel a custo controlado.") }
  ]
};
const Q4_BLOCK = {
  num: 4,
  title: "Leave-One-Out com 90% e alta instabilidade",
  statement: /* @__PURE__ */ React.createElement("span", null, "Voc\xEA aplica Leave-One-Out em um dataset pequeno e obt\xE9m ", /* @__PURE__ */ React.createElement("b", null, "90% de acur\xE1cia"), ", mas percebe alta instabilidade."),
  overview: /* @__PURE__ */ React.createElement(Box, { kind: "conn", label: "Vis\xE3o geral da quest\xE3o" }, "O LOO \xE9 o K-Fold com k = N (slide 16): cada itera\xE7\xE3o treina com todos menos um e testa nesse um. A tabela do slide 18 d\xE1 ao LOO ", /* @__PURE__ */ React.createElement("b", null, "vi\xE9s baixo, vari\xE2ncia alta e custo alto"), ". Os itens pedem o porqu\xEA da vari\xE2ncia (a), o risco de otimismo (b) e quando ainda vale a pena (c)."),
  parts: [
    { label: "a", prompt: "Por que esse m\xE9todo pode ter alta vari\xE2ncia?", steps: [
      { title: "O que este item pede (em portugu\xEAs simples)", body: /* @__PURE__ */ React.createElement("p", null, "Explicar por que o resultado do LOO oscila muito, mesmo usando quase todos os dados para treinar.") },
      { title: "De onde vem cada valor", body: /* @__PURE__ */ React.createElement(Fonte, { rows: [
        ["90%", "acur\xE1cia do LOO", "enun", "m\xE9dia de N testes de 1 exemplo"],
        ["k = N", "\u2014", "slide", "slide 16"],
        ["vari\xE2ncia alta", "\u2014", "slide", "slides 17 e 18"],
        ["n = " + Q4_EX.n + ", " + Q4_EX.acertos + " acertos", "90%", "ilus", "tamanho inventado para as contas abaixo"]
      ] }) },
      { title: "Motivo 1: cada teste tem um exemplo s\xF3", body: /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("p", null, "Cada itera\xE7\xE3o acerta (100%) ou erra (0%). Com ", /* @__PURE__ */ React.createElement(Tag, { k: "ilus" }), "n = ", Q4_EX.n, " e ", Q4_EX.acertos, " acertos, os resultados s\xE3o ", Q4_EX.acertos, " vezes 100% e ", Q4_EX.n - Q4_EX.acertos, " vezes 0%."), /* @__PURE__ */ React.createElement(Reveal, null, /* @__PURE__ */ React.createElement(Eq, null, "m\xE9dia = (", Q4_EX.acertos, " \xD7 100 + ", Q4_EX.n - Q4_EX.acertos, " \xD7 0) / ", Q4_EX.n, " = ", fmt(100 * Q4_ACC, 0), "%"), /* @__PURE__ */ React.createElement(Eq, null, "desvio entre as itera\xE7\xF5es (np.std) = ", fmt(stdP(Q4_SC), 1), " pontos  \xB7  amostral = ", fmt(stdS(Q4_SC), 1), " pontos"), /* @__PURE__ */ React.createElement("p", null, "Um desvio de ~30 pontos: cada itera\xE7\xE3o, sozinha, n\xE3o diz quase nada. E ", /* @__PURE__ */ React.createElement("b", null, "um \xFAnico erro a mais"), " muda a acur\xE1cia em 100/", Q4_EX.n, " = ", fmt(100 / Q4_EX.n, 0), " pontos."))) },
      { title: "Motivo 2: os treinos s\xE3o quase id\xEAnticos", body: /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("p", null, "Duas itera\xE7\xF5es do LOO treinam com ", Q4_EX.n - 1, " exemplos cada e compartilham ", Q4_EX.n - 2, " deles. No K-Fold com k = 5, cada treino tem ", Q4_EX.n * 4 / 5, " exemplos e dois treinos compartilham ", Q4_EX.n * 3 / 5, ":"), /* @__PURE__ */ React.createElement(Reveal, null, /* @__PURE__ */ React.createElement(Eq, null, "LOO: ", Q4_EX.n - 2, " / ", Q4_EX.n - 1, " = ", frac(Q4_EX.n - 2, Q4_EX.n - 1), " \u2248 ", pct((Q4_EX.n - 2) / (Q4_EX.n - 1), 1), " do treino em comum"), /* @__PURE__ */ React.createElement(Eq, null, "K-Fold k = 5: ", Q4_EX.n * 3 / 5, " / ", Q4_EX.n * 4 / 5, " = 3/4 = 75% em comum"), /* @__PURE__ */ React.createElement("p", null, "Os ", Q4_EX.n, " modelos do LOO s\xE3o praticamente o mesmo modelo. Tirar a m\xE9dia de resultados t\xE3o parecidos ", /* @__PURE__ */ React.createElement("b", null, "n\xE3o cancela"), " a varia\xE7\xE3o como acontece com divis\xF5es mais diferentes. O resultado depende muito do conjunto de dados em si: trocar alguns exemplos do dataset muda tudo. (A Lista 3, Quest\xE3o 21-b, d\xE1 essa mesma dica.)"), /* @__PURE__ */ React.createElement("p", { className: "text-xs text-neutral-500" }, /* @__PURE__ */ React.createElement(Tag, { k: "compl" }), "A explica\xE7\xE3o por correla\xE7\xE3o entre os treinos n\xE3o est\xE1 no slide; o slide s\xF3 afirma a vari\xE2ncia alta."))) }
    ], answer: /* @__PURE__ */ React.createElement("span", null, "Porque cada teste tem um \xFAnico exemplo, ent\xE3o cada itera\xE7\xE3o d\xE1 100% ou 0%: com ", Q4_EX.n, " exemplos, um erro a mais muda a acur\xE1cia em ", fmt(100 / Q4_EX.n, 0), " pontos e o desvio entre itera\xE7\xF5es \xE9 de cerca de ", fmt(stdP(Q4_SC), 0), " pontos. Al\xE9m disso, os N treinos s\xE3o quase id\xEAnticos (compartilham ", Q4_EX.n - 2, " de ", Q4_EX.n - 1, " exemplos, ", pct((Q4_EX.n - 2) / (Q4_EX.n - 1), 1), "), ent\xE3o a m\xE9dia de modelos t\xE3o parecidos n\xE3o reduz a varia\xE7\xE3o. O resultado fica muito dependente do conjunto de dados, como mostra a tabela do slide 18 (LOO: vari\xE2ncia alta).") },
    { label: "b", prompt: 'Por que ele pode parecer "otimista demais"?', steps: [
      { title: "O que este item pede (em portugu\xEAs simples)", body: /* @__PURE__ */ React.createElement("p", null, "Explicar por que os 90% podem ser maiores do que o desempenho real. ", /* @__PURE__ */ React.createElement(Tag, { k: "compl" }), "O slide n\xE3o trata disso: os argumentos abaixo s\xE3o complemento.") },
      { title: "Argumento 1: poucos casos, muita incerteza", body: /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("p", null, "Com ", /* @__PURE__ */ React.createElement(Tag, { k: "ilus" }), "20 exemplos, 90% s\xE3o 18 acertos. 2 acertos a menos e seria 80%; 2 a mais, 100%."), /* @__PURE__ */ React.createElement(Reveal, null, /* @__PURE__ */ React.createElement(Eq, null, "erro padr\xE3o \u2248 \u221A(0,9 \xD7 0,1 / 20) = ", fmt(Q4_EP, 3), " \u2192 90% \xB1 2 \xD7 ", fmt(100 * Q4_EP, 1), " pontos \u2248 ", fmt(100 * (Q4_ACC - 2 * Q4_EP), 0), "% a 100%"), /* @__PURE__ */ React.createElement("p", null, "Os 90% s\xE3o compat\xEDveis com um desempenho real bem mais baixo. Num dataset pequeno, um resultado alto pode ser sorte."))) },
      { title: "Argumento 2: treina com quase tudo", body: /* @__PURE__ */ React.createElement("p", null, "Cada modelo treina com N \u2212 1 exemplos, quase o dataset inteiro. A estimativa \xE9 ", /* @__PURE__ */ React.createElement("b", null, "pouco pessimista"), " (vi\xE9s baixo, slide 18). Comparada com um K-Fold de k pequeno, ela tende a dar um n\xFAmero mais alto.") },
      { title: "Argumento 3: armadilhas que viram otimismo", body: /* @__PURE__ */ React.createElement("ul", { className: "list-disc ml-5 space-y-1" }, /* @__PURE__ */ React.createElement("li", null, /* @__PURE__ */ React.createElement("b", null, "Usar o mesmo LOO para escolher hiperpar\xE2metros"), " e reportar o mesmo n\xFAmero: o melhor de v\xE1rias tentativas \xE9 otimista."), /* @__PURE__ */ React.createElement("li", null, /* @__PURE__ */ React.createElement("b", null, "Exemplos duplicados ou quase iguais"), ': quando um sai para teste, o "g\xEAmeo" fica no treino. Um KNN com k = 1 acerta de gra\xE7a.')) }
    ], answer: /* @__PURE__ */ React.createElement("span", null, "Porque, num dataset pequeno, os 90% v\xEAm de poucos casos (com ", Q4_EX.n, " exemplos, s\xE3o ", Q4_EX.acertos, " acertos) e a incerteza \xE9 grande: o desempenho real pode estar bem abaixo. Al\xE9m disso, cada modelo treina com quase todos os dados, o que deixa a estimativa pouco pessimista. Se o mesmo LOO for usado para escolher hiperpar\xE2metros, ou se houver exemplos duplicados, o n\xFAmero sobe artificialmente. (Esses argumentos s\xE3o complemento: o slide s\xF3 cita custo e vari\xE2ncia.)") },
    { label: "c", prompt: "Em que cen\xE1rio ele ainda faz sentido?", steps: [
      { title: "O que este item pede (em portugu\xEAs simples)", body: /* @__PURE__ */ React.createElement("p", null, "Quando vale pagar o custo e aceitar a vari\xE2ncia do LOO.") },
      { title: "O que o slide diz", body: /* @__PURE__ */ React.createElement(Fonte, { rows: [
        ["\xF3tima aplica\xE7\xE3o", "datasets muito pequenos", "slide", "slide 17"],
        ["dataset muito pequeno \u2192 LOO", "\u2014", "slide", 'slide 28 (tabela "qual usar?")'],
        ["custo alto", "N treinos", "slide", "slides 17 e 18"]
      ] }) },
      { title: "Os cen\xE1rios", body: /* @__PURE__ */ React.createElement("ul", { className: "list-disc ml-5 space-y-1" }, /* @__PURE__ */ React.createElement("li", null, /* @__PURE__ */ React.createElement("b", null, "Dataset muito pequeno"), ": cada exemplo \xE9 precioso e o LOO treina com quase todos."), /* @__PURE__ */ React.createElement("li", null, /* @__PURE__ */ React.createElement("b", null, "Modelo barato de treinar"), " (", /* @__PURE__ */ React.createElement(Tag, { k: "compl" }), "por exemplo, o KNN, que s\xF3 guarda os dados): os N treinos n\xE3o pesam."), /* @__PURE__ */ React.createElement("li", null, /* @__PURE__ */ React.createElement("b", null, "Quando se quer um resultado sem sorteio"), ": o LOO n\xE3o depende de semente aleat\xF3ria ", /* @__PURE__ */ React.createElement(Tag, { k: "compl" }), "."), /* @__PURE__ */ React.createElement("li", null, /* @__PURE__ */ React.createElement("b", null, "N\xE3o faz sentido"), " com dataset grande: com ", /* @__PURE__ */ React.createElement(Tag, { k: "ilus" }), "100.000 exemplos, s\xE3o 100.000 treinos.")) }
    ], answer: /* @__PURE__ */ React.createElement("span", null, "Em datasets muito pequenos (slides 17 e 28), em que separar dados para teste custa caro e o LOO aproveita quase tudo para treinar, de prefer\xEAncia com modelos baratos de treinar, j\xE1 que s\xE3o N treinos. Em datasets grandes ele n\xE3o compensa: o custo cresce com N e a vari\xE2ncia continua alta.") }
  ]
};
const Q5_BLOCK = {
  num: 5,
  title: "Normalizar antes do K-Fold",
  statement: /* @__PURE__ */ React.createElement("span", null, "Um pipeline: ", /* @__PURE__ */ React.createElement("b", null, "1."), " Normaliza os dados \xB7 ", /* @__PURE__ */ React.createElement("b", null, "2."), " Faz K-Fold. Resultado: ", /* @__PURE__ */ React.createElement("b", null, "desempenho alt\xEDssimo"), "."),
  overview: /* @__PURE__ */ React.createElement(Box, { kind: "conn", label: "Vis\xE3o geral da quest\xE3o" }, "\xC9 o exemplo do slide 19: ", /* @__PURE__ */ React.createElement("b", null, "data leakage"), ' (vazamento de dados), "usar informa\xE7\xE3o do teste no treino", com "desempenho artificialmente alto". O primeiro exemplo do slide \xE9 justamente "normalizar antes da divis\xE3o".'),
  parts: [
    { label: "a", prompt: "Onde est\xE1 o erro?", steps: [
      { title: "O que este item pede (em portugu\xEAs simples)", body: /* @__PURE__ */ React.createElement("p", null, "Apontar o passo do pipeline que est\xE1 errado.") },
      { title: "O erro", body: /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("p", null, "A normaliza\xE7\xE3o foi feita ", /* @__PURE__ */ React.createElement("b", null, "antes"), " da divis\xE3o. Para normalizar, o scaler calcula a m\xE9dia e o desvio de cada atributo. Calculados no dataset inteiro, esses n\xFAmeros ", /* @__PURE__ */ React.createElement("b", null, "incluem os exemplos que depois ser\xE3o valida\xE7\xE3o"), " em cada fold."), /* @__PURE__ */ React.createElement(Box, { kind: "def", label: "Regra (slide 19)" }, "O scaler aprende s\xF3 no treino (", /* @__PURE__ */ React.createElement("code", null, "fit_transform"), " no treino) e s\xF3 \xE9 ", /* @__PURE__ */ React.createElement("b", null, "aplicado"), " no teste (", /* @__PURE__ */ React.createElement("code", null, "transform"), " no teste).")) }
    ], answer: /* @__PURE__ */ React.createElement("span", null, 'No passo 1: a normaliza\xE7\xE3o foi feita antes da divis\xE3o do K-Fold. A m\xE9dia e o desvio usados para normalizar foram calculados com todos os dados, inclusive os que servem de valida\xE7\xE3o em cada fold. Isso \xE9 vazamento de dados (slide 19: "normalizar antes da divis\xE3o").') },
    { label: "b", prompt: "Por que isso infla o resultado?", steps: [
      { title: "O que este item pede (em portugu\xEAs simples)", body: /* @__PURE__ */ React.createElement("p", null, 'Explicar o mecanismo: como a informa\xE7\xE3o da valida\xE7\xE3o "vaza" e por que o n\xFAmero sobe.') },
      { title: "De onde vem cada valor (exemplo inventado)", body: /* @__PURE__ */ React.createElement(Fonte, { formulas: ["z = (x \u2212 m\xE9dia) / desvio   (padroniza\xE7\xE3o, como o StandardScaler)"], rows: [
        ["treino do fold", Q5_EX.treino.join(", "), "ilus", "8 valores de um atributo"],
        ["valida\xE7\xE3o do fold", Q5_EX.val.join(", "), "ilus", "2 valores, bem maiores"],
        ["m\xE9dia e desvio do treino", fmt(Q5_MT, 0) + " e " + fmt(Q5_ST, 0), "agora", "o certo: s\xF3 com os 8 do treino (desvio populacional)"],
        ["m\xE9dia e desvio de todos", fmt(Q5_MA, 0) + " e " + fmt(Q5_SA, 2), "agora", "o errado: com os 10 (treino + valida\xE7\xE3o)"]
      ] }) },
      { title: "A conta, do jeito certo e do jeito errado", body: /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement(Reveal, null, /* @__PURE__ */ React.createElement(Eq, null, "certo:  m\xE9dia = ", sum(Q5_EX.treino), "/8 = ", fmt(Q5_MT, 0), ";  desvio = \u221A(", fmt(ssq(Q5_EX.treino), 0), "/8) = ", fmt(Q5_ST, 0)), /* @__PURE__ */ React.createElement(Eq, null, "errado: m\xE9dia = ", sum(Q5_TODOS), "/10 = ", fmt(Q5_MA, 0), ";  desvio = \u221A(", fmt(ssq(Q5_TODOS), 0), "/10) = ", fmt(Q5_SA, 2)), /* @__PURE__ */ React.createElement(SimpleTable, { small: true, columns: [{ key: "x", label: "valor da valida\xE7\xE3o" }, { key: "c", label: "z certo (estat\xEDstica do treino)" }, { key: "v", label: "z com vazamento (estat\xEDstica de todos)" }], rows: Q5_EX.val.map((x) => ({ x, c: fmt(zc(x), 1), v: fmt(zv(x), 2) })) }), /* @__PURE__ */ React.createElement("p", null, "No treino, o maior z correto \xE9 (", Math.max(...Q5_EX.treino), " \u2212 ", fmt(Q5_MT, 0), ")/", fmt(Q5_ST, 0), " = ", fmt(zc(Math.max(...Q5_EX.treino)), 0), ". Do jeito certo, os valores da valida\xE7\xE3o ficam em z \u2248 ", fmt(zc(40), 1), " e ", fmt(zc(50), 1), ": muito diferentes do que o modelo viu, exatamente como dados novos de verdade. Com vazamento, eles viram z \u2248 ", fmt(zv(40), 2), " e ", fmt(zv(50), 2), ": parecem dados comuns."))) },
      { title: "Por que o n\xFAmero sobe", body: /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("ul", { className: "list-disc ml-5 space-y-1" }, /* @__PURE__ */ React.createElement("li", null, 'A valida\xE7\xE3o deixa de ser "dado nunca visto": a escala foi ajustada tamb\xE9m com ela.'), /* @__PURE__ */ React.createElement("li", null, "Em produ\xE7\xE3o, os dados novos ser\xE3o normalizados com a estat\xEDstica do treino. O desempenho real ser\xE1 o do jeito certo, mais baixo.")), /* @__PURE__ */ React.createElement(Box, { kind: "extra" }, "com uma padroniza\xE7\xE3o simples, o aumento costuma ser pequeno. Um resultado ", /* @__PURE__ */ React.createElement("b", null, "alt\xEDssimo"), " sugere procurar outros vazamentos do mesmo tipo: selecionar atributos olhando o alvo antes do K-Fold, balancear (oversampling) antes de dividir, exemplos duplicados, ou atributos que s\xE3o o pr\xF3prio alvo disfar\xE7ado.")) }
    ], answer: /* @__PURE__ */ React.createElement("span", null, "Porque a m\xE9dia e o desvio usados na normaliza\xE7\xE3o foram calculados tamb\xE9m com os dados de valida\xE7\xE3o: informa\xE7\xE3o da valida\xE7\xE3o entrou no treino, e a valida\xE7\xE3o deixa de ser um dado novo. No exemplo, um valor 40 da valida\xE7\xE3o fica com z = ", fmt(zc(40), 1), " com a estat\xEDstica do treino (claramente fora do que o modelo viu), mas com z = ", fmt(zv(40), 2), " com a estat\xEDstica de todos (parece comum). Em produ\xE7\xE3o, os dados novos ser\xE3o normalizados com a estat\xEDstica do treino, ent\xE3o o desempenho medido fica artificialmente alto (slide 19).") },
    { label: "c", prompt: "Como corrigir corretamente?", steps: [
      { title: "O que este item pede (em portugu\xEAs simples)", body: /* @__PURE__ */ React.createElement("p", null, "Reescrever o pipeline na ordem certa.") },
      { title: "A ordem certa", body: /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("ol", { className: "list-decimal ml-5 space-y-1" }, /* @__PURE__ */ React.createElement("li", null, "Dividir em folds ", /* @__PURE__ */ React.createElement("b", null, "primeiro"), "."), /* @__PURE__ */ React.createElement("li", null, "Em cada fold: calcular a m\xE9dia e o desvio ", /* @__PURE__ */ React.createElement("b", null, "s\xF3 no treino do fold"), " (", /* @__PURE__ */ React.createElement("code", null, "fit"), ")."), /* @__PURE__ */ React.createElement("li", null, "Aplicar essa transforma\xE7\xE3o no treino e na valida\xE7\xE3o do fold (", /* @__PURE__ */ React.createElement("code", null, "transform"), ")."), /* @__PURE__ */ React.createElement("li", null, "Treinar, avaliar e guardar a acur\xE1cia do fold; no fim, m\xE9dia e desvio das k acur\xE1cias.")), /* @__PURE__ */ React.createElement("p", null, "\xC9 o c\xF3digo do slide 19 (scaler no treino) dentro do la\xE7o do slide 15 (K-Fold):"), /* @__PURE__ */ React.createElement(Code, null, `for train_index, val_index in kf.split(X):
    X_train, X_val = X[train_index], X[val_index]
    y_train, y_val = y[train_index], y[val_index]
    scaler = StandardScaler()
    X_train = scaler.fit_transform(X_train)   # aprende s\xF3 no treino do fold
    X_val = scaler.transform(X_val)           # s\xF3 aplica na valida\xE7\xE3o
    # treina o modelo, prev\xEA X_val e guarda a acur\xE1cia`), /* @__PURE__ */ React.createElement("p", null, /* @__PURE__ */ React.createElement(Tag, { k: "compl" }), "No scikit-learn, o jeito mais seguro \xE9 um Pipeline: ele refaz o fit do scaler dentro de cada fold automaticamente."), /* @__PURE__ */ React.createElement(Code, null, `from sklearn.pipeline import make_pipeline
modelo = make_pipeline(StandardScaler(), KNeighborsClassifier(n_neighbors=5))
scores = cross_val_score(modelo, X, y, cv=KFold(n_splits=5, shuffle=True, random_state=42))`)) }
    ], answer: /* @__PURE__ */ React.createElement("span", null, "Inverter a ordem: dividir primeiro e normalizar dentro de cada fold. Em cada itera\xE7\xE3o, a m\xE9dia e o desvio s\xE3o calculados s\xF3 com o treino daquele fold (fit) e aplicados ao treino e \xE0 valida\xE7\xE3o (transform), como no c\xF3digo do slide 19. Na pr\xE1tica, um Pipeline do scikit-learn faz isso automaticamente em cada fold.") }
  ]
};
const QUESTIONS = [Q1_BLOCK, Q2_BLOCK, Q3_BLOCK, Q4_BLOCK, Q5_BLOCK];
function GabaritoPage() {
  const [ctx, setCtx] = useState({ open: 0, close: 0 });
  return /* @__PURE__ */ React.createElement(GabCtx.Provider, { value: ctx }, /* @__PURE__ */ React.createElement("div", { className: "max-w-4xl mx-auto px-6 py-10" }, /* @__PURE__ */ React.createElement("h1", { className: "text-2xl font-bold text-indigo-950 mb-1" }, "Gabarito animado \u2014 Lista de Exerc\xEDcios 2 \xB7 Quest\xF5es 1 a 5 (valida\xE7\xE3o)"), /* @__PURE__ */ React.createElement("p", { className: "text-sm text-neutral-600 mb-4" }, "Hold-out, K-Fold, repeated hold-out, Leave-one-out e vazamento de dados (Aula 04). Enunciados copiados da lista do professor."), /* @__PURE__ */ React.createElement(Box, { kind: "def", label: "Como usar" }, "As quest\xF5es s\xE3o dissertativas. Em cada item, tente escrever a resposta no papel e depois use ", /* @__PURE__ */ React.createElement("b", null, "Pr\xF3ximo passo"), " (ou \u25B6 Tocar) para ver o racioc\xEDnio se construir. No fim aparece uma ", /* @__PURE__ */ React.createElement("b", null, "resposta-modelo"), ", curta, no tamanho que cabe numa prova. Quando a quest\xE3o n\xE3o traz n\xFAmeros, a p\xE1gina usa um exemplo inventado (etiqueta lil\xE1s) s\xF3 para deixar a ideia concreta. As Quest\xF5es 6 a 15 (matriz de confus\xE3o e m\xE9tricas) ficam na parte B deste gabarito."), /* @__PURE__ */ React.createElement(FormulasLista, null), /* @__PURE__ */ React.createElement("div", { className: "sticky top-0 z-10 bg-neutral-50/95 backdrop-blur border-b border-neutral-200 py-2 mb-6 text-sm flex items-center gap-2 flex-wrap" }, /* @__PURE__ */ React.createElement("span", { className: "font-semibold text-indigo-950" }, "Quest\xF5es:"), QUESTIONS.map((q) => /* @__PURE__ */ React.createElement("a", { key: q.num, href: "#q" + q.num, className: "px-2 py-0.5 rounded bg-indigo-100 text-indigo-900 font-semibold hover:bg-indigo-200" }, q.num)), /* @__PURE__ */ React.createElement("button", { onClick: () => setCtx((c) => ({ open: c.open + 1, close: 0 })), className: "ml-auto px-3 py-1 rounded bg-neutral-200 text-xs font-semibold" }, "Abrir todos os passos"), /* @__PURE__ */ React.createElement("button", { onClick: () => setCtx((c) => ({ open: 0, close: c.close + 1 })), className: "px-3 py-1 rounded bg-neutral-200 text-xs font-semibold" }, "Fechar todos")), QUESTIONS.map((q) => /* @__PURE__ */ React.createElement(QuestionBlock, { key: q.num, q })), /* @__PURE__ */ React.createElement("p", { className: "text-xs text-neutral-400 mt-3 text-center" }, "Fonte: Lista de Exerc\xEDcios 2 do prof. Diego Bezerra e slides da Aula 04. O que n\xE3o est\xE1 no slide vem marcado como complemento. N\xFAmeros calculados nesta p\xE1gina e conferidos por um script Python independente (fra\xE7\xF5es exatas).")));
}
function App() {
  return /* @__PURE__ */ React.createElement(GabaritoPage, null);
}
ReactDOM.createRoot(document.getElementById("root")).render(/* @__PURE__ */ React.createElement(App, null));
