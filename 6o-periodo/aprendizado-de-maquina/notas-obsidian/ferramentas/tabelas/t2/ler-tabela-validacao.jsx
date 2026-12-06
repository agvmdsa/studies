// Constantes calculadas em Python com frações exatas (consts.py); o código abaixo recalcula e confere.
const C = {"arv": {"pdf": {"raiz": [4, 2], "giniRaiz": [4, 9], "attrs": [{"nome": "Nível do Rio", "ramos": [{"valor": "Alto", "cont": [1, 1], "gini": [1, 2]}, {"valor": "Médio", "cont": [2, 0], "gini": [0, 1]}, {"valor": "Baixo", "cont": [1, 1], "gini": [1, 2]}], "pond": [1, 3], "simples": [1, 3]}, {"nome": "Chuva Recente", "ramos": [{"valor": "Forte", "cont": [1, 2], "gini": [4, 9]}, {"valor": "Fraca", "cont": [3, 0], "gini": [0, 1]}], "pond": [2, 9], "simples": [2, 9]}], "melhor": 1, "erroContarAtributo": {"cont": [3, 3], "gini": [1, 2]}}, "A": {"raiz": [4, 2], "giniRaiz": [4, 9], "attrs": [{"nome": "Faixa Etária", "ramos": [{"valor": "Jovem", "cont": [2, 0], "gini": [0, 1]}, {"valor": "Adulto", "cont": [1, 1], "gini": [1, 2]}, {"valor": "Idoso", "cont": [1, 1], "gini": [1, 2]}], "pond": [1, 3], "simples": [1, 3]}, {"nome": "Engajamento", "ramos": [{"valor": "Alto", "cont": [1, 2], "gini": [4, 9]}, {"valor": "Baixo", "cont": [3, 0], "gini": [0, 1]}], "pond": [2, 9], "simples": [2, 9]}], "melhor": 1, "erroContarAtributo": {"cont": [3, 3], "gini": [1, 2]}}, "B": {"raiz": [4, 2], "giniRaiz": [4, 9], "attrs": [{"nome": "Localização", "ramos": [{"valor": "Próxima", "cont": [2, 0], "gini": [0, 1]}, {"valor": "Média", "cont": [1, 1], "gini": [1, 2]}, {"valor": "Distante", "cont": [1, 1], "gini": [1, 2]}], "pond": [1, 3], "simples": [1, 3]}, {"nome": "Valor", "ramos": [{"valor": "Alto", "cont": [3, 0], "gini": [0, 1]}, {"valor": "Baixo", "cont": [1, 2], "gini": [4, 9]}], "pond": [2, 9], "simples": [2, 9]}], "melhor": 1, "erroContarAtributo": {"cont": [3, 3], "gini": [1, 2]}}}, "val": {"pdf": {"n": 30, "unico": 96, "rep": {"media": [424, 5], "amp": 25, "sq": [2014, 5], "s2": [1007, 10], "sigma2": [2014, 25], "s": 10.0349, "sigma": 8.9755}, "kf": {"media": [85, 1], "amp": 4, "sq": [10, 1], "s2": [5, 2], "sigma2": [2, 1], "s": 1.5811, "sigma": 1.4142}, "loo": 85, "tema": "previsão de eventos raros de alagamento", "reg": "registros históricos", "um": "registro", "teste": [9, 1], "testeInt": 9, "treinoInt": 21, "fold": [6, 1], "mediaOutros": [849, 10], "unicoIgualPrimeiraRep": true}, "A": {"n": 50, "unico": 94, "rep": {"media": [82, 1], "amp": 26, "sq": [426, 1], "s2": [213, 2], "sigma2": [426, 5], "s": 10.3199, "sigma": 9.2304}, "kf": {"media": [82, 1], "amp": 4, "sq": [10, 1], "s2": [5, 2], "sigma2": [2, 1], "s": 1.5811, "sigma": 1.4142}, "loo": 82, "tema": "previsão de churn de clientes", "reg": "clientes", "um": "cliente", "teste": [15, 1], "testeInt": 15, "treinoInt": 35, "fold": [10, 1], "mediaOutros": [82, 1], "unicoIgualPrimeiraRep": true}, "B": {"n": 45, "unico": 95, "rep": {"media": [83, 1], "amp": 26, "sq": [426, 1], "s2": [213, 2], "sigma2": [426, 5], "s": 10.3199, "sigma": 9.2304}, "kf": {"media": [84, 1], "amp": 4, "sq": [10, 1], "s2": [5, 2], "sigma2": [2, 1], "s": 1.5811, "sigma": 1.4142}, "loo": 84, "tema": "detectar pedidos fraudulentos", "reg": "pedidos", "um": "pedido", "teste": [27, 2], "testeInt": 14, "treinoInt": 31, "fold": [9, 1], "mediaOutros": [167, 2], "unicoIgualPrimeiraRep": true}}, "parque": {"ramos": [{"valor": "Ensolarado", "cont": [1, 3], "gini": [3, 8]}, {"valor": "Nublado", "cont": [2, 0], "gini": [0, 1]}, {"valor": "Chuvoso", "cont": [2, 2], "gini": [1, 2]}], "pond": [7, 20], "simples": [7, 24], "raiz": [5, 5], "giniRaiz": [1, 2]}};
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

// ===================== PÁGINA: Como ler a tabela de estratégias de validação =====================
// C (constantes calculadas em Python com frações exatas) é injetado antes deste código.

const VV = {
  pdf: { nome: "PDF (alagamento)", ...C.val.pdf, pontos: "1,0" },
  A: { nome: "Versão A (churn)", ...C.val.A, pontos: "1,0" },
  B: { nome: "Versão B (fraude)", ...C.val.B, pontos: "1,0" },
};
const NOMES = { pdf: VV.pdf.nome, A: VV.A.nome, B: VV.B.nome };

// ---------- estatística em frações (o JS recalcula e confere com o Python) ----------
function stats(xs) {
  const k = xs.length; const media = Fr(sum(xs), k);
  let sq = Fr(0); xs.forEach((x) => { const d = frSub(Fr(x), media); sq = frAdd(sq, frMul(d, d)); });
  return { k, media, sq, s2: frDiv(sq, Fr(k - 1)), sigma2: frDiv(sq, Fr(k)), amp: Math.max(...xs) - Math.min(...xs) };
}
const CONF = [];
// os vetores ficam em VALS para não confundir com os resumos do Python (C.val[k].rep e .kf)
const VALS = { pdf: { rep: [96, 79, 86, 71, 92], kf: [85, 87, 83, 86, 84] }, A: { rep: [94, 76, 83, 68, 89], kf: [82, 84, 80, 83, 81] }, B: { rep: [95, 77, 84, 69, 90], kf: [84, 86, 82, 85, 83] } };
Object.keys(VALS).forEach((k) => {
  ["rep", "kf"].forEach((nm) => {
    const s = stats(VALS[k][nm]); const py = C.val[k][nm];
    if (!frEq(s.media, py.media) || !frEq(s.sq, py.sq) || !frEq(s.s2, py.s2) || !frEq(s.sigma2, py.sigma2) || s.amp !== py.amp) CONF.push(k + ": " + nm);
  });
  if (!frEq(Fr(3 * C.val[k].n, 10), C.val[k].teste)) CONF.push(k + ": tamanho do teste");
  if (!frEq(Fr(C.val[k].n, 5), C.val[k].fold)) CONF.push(k + ": tamanho do fold");
});
const pct = (x) => x + "%";
const frPct = (f) => frStr(f) + (f.d !== 1 ? " = " + fmt(frNum(f), 2) : "");
const dec = (f) => (f.d === 1 ? String(f.n) : fmt(frNum(f), 2));
const testeTxt = (v) => (v.teste[1] === 1 ? String(v.teste[0]) : fmt(v.teste[0] / v.teste[1], 1) + ", arredondado para " + v.testeInt);

// ---------- a lista como o professor escreve ----------
function ProfList({ v }) {
  return (
    <div className="bg-white border border-neutral-300 rounded p-4 my-2 text-base leading-relaxed">
      <p><b>QUESTÃO 1 - ({v.pontos} pontos)</b> Uma equipe está desenvolvendo um modelo para <b>{v.tema}</b>, usando um dataset com apenas <b>{v.n} {v.reg}</b>. Para validar o modelo, testaram quatro estratégias diferentes:</p>
      <ul className="list-disc ml-6 my-2 space-y-1">
        <li><b>Hold-out único</b> (70% treino / 30% teste): acurácia = <b>{pct(v.unico)}</b></li>
        <li><b>Hold-out repetido</b> (5 execuções, sementes diferentes): acurácias = <b>{VALS_OF(v).rep.map(pct).join(", ")}</b></li>
        <li><b>K-Fold Cross-Validation</b> (k=5): acurácias = <b>{VALS_OF(v).kf.map(pct).join(", ")}</b></li>
        <li><b>Leave-One-Out</b> ({v.n} execuções, um por {v.um}): acurácia média = <b>{pct(v.loo)}</b>, mas exigiu treinar {v.n} modelos diferentes</li>
      </ul>
      <p className="text-sm">a) (0,25) Qual método apresenta maior variabilidade? <b>Explique por que isso acontece.</b> · b) (0,25) O hold-out único reportou {pct(v.unico)}, valor bem acima da média das demais estratégias. Como você avalia esse desempenho? · c) (0,5) Considerando o tamanho do dataset e o custo computacional, qual estratégia você recomendaria como prática padrão? <b>Discuta os trade-offs.</b></p>
    </div>
  );
}
const VALS_OF = (v) => VALS[Object.keys(VV).find((k) => VV[k] === v)];

// ---------- anatomia ----------
function Anatomy({ v }) {
  const vals = VALS_OF(v);
  return (<div>
    <p className="text-sm">A "tabela" da Q1 é uma lista: <b>cada estratégia é uma linha</b>, e os números depois dos dois-pontos são <b>acurácias medidas no teste</b>, uma para cada divisão dos dados. Quantos números aparecem diz quantas divisões (e quantos modelos) foram feitas.</p>
    <SimpleTable columns={[{ label: "Estratégia", key: "e" }, { label: "Números na prova", key: "q" }, { label: "O que cada número é", key: "o" }, { label: "Modelos treinados", key: "m" }, { label: "Exemplos testados por modelo", key: "t" }]}
      rows={[
        { e: <b>Hold-out único</b>, q: "1 (" + pct(v.unico) + ")", o: "a acurácia de uma única divisão 70/30", m: "1", t: "30% de " + v.n + " = " + testeTxt(v) },
        { e: <b>Hold-out repetido</b>, q: "5 (" + vals.rep.map(pct).join(", ") + ")", o: "uma acurácia por semente: cada semente sorteia outra divisão 70/30", m: "5", t: testeTxt(v) + " (em cada repetição)" },
        { e: <b>K-Fold (k = 5)</b>, q: "5 (" + vals.kf.map(pct).join(", ") + ")", o: "uma acurácia por fold: em cada rodada um dos 5 grupos é o teste e os outros 4 treinam", m: "5", t: v.n + "/5 = " + frStr(Fr(v.fold[0], v.fold[1])) },
        { e: <b>Leave-One-Out</b>, q: "só a média (" + pct(v.loo) + ")", o: "a média de " + v.n + " execuções; cada uma testa 1 exemplo e dá 0% ou 100%", m: String(v.n), t: "1" },
      ]} />
    <Box kind="formula" label="De onde sai o tamanho do teste">"70% treino / 30% teste" quer dizer que 30% dos {v.n} {v.reg} ficam fora do treino: 0,3 × {v.n} = <b>{fmt(v.teste[0] / v.teste[1], 1)}</b>.{v.teste[1] !== 1 && <> Como não existe meio exemplo, a divisão usa {v.testeInt} no teste e {v.treinoInt} no treino (o <code>train_test_split</code> do scikit-learn arredonda o teste para cima; complemento).</>}</Box>
    <Box kind="tip" label="O que o k = 5 conta">k é o número de <b>grupos</b> (folds), não de exemplos. Com {v.n} {v.reg} e k = 5, cada fold tem {frStr(Fr(v.fold[0], v.fold[1]))} {v.reg}.</Box>
  </div>);
}

// ---------- explorador: como os dados foram divididos ----------
function lcgPick(n, m, seed) { // escolhe m índices de 0..n-1 de forma determinística (desenho ilustrativo)
  let s = seed * 9301 + 49297; const idx = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) { s = (s * 9301 + 49297) % 233280; const j = Math.floor((s / 233280) * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
  return new Set(idx.slice(0, m));
}
function Row({ n, testSet, label, value }) {
  return (<div className="flex items-center gap-2 my-1">
    <span className="text-xs w-24 shrink-0 text-neutral-600">{label}</span>
    <div className="flex flex-wrap gap-0.5">{Array.from({ length: n }, (_, i) => <span key={i} className={"inline-block w-3 h-3 rounded-sm " + (testSet.has(i) ? "bg-amber-500" : "bg-sky-300")} />)}</div>
    <span className="text-sm font-bold ml-2 shrink-0">{value}</span>
  </div>);
}
function Explorer({ v }) {
  const [e, setE] = useState("kf");
  const vals = VALS_OF(v); const n = v.n; const t = v.testeInt; const f = v.fold[0] / v.fold[1];
  let rows = [], nota = null;
  if (e === "unico") { rows = [{ label: "divisão única", set: lcgPick(n, t, 1), value: pct(v.unico) }];
    nota = "Um único sorteio: " + t + " " + v.reg + " no teste. O número da prova é a acurácia nesse teste."; }
  if (e === "rep") { rows = vals.rep.map((x, i) => ({ label: "semente " + (i + 1), set: lcgPick(n, t, i + 1), value: pct(x) }));
    nota = "Cinco sorteios diferentes, cada um com " + t + " no teste. Os conjuntos de teste podem se repetir em parte entre as sementes. Os cinco números da prova são as cinco acurácias, uma por linha."; }
  if (e === "kf") { rows = vals.kf.map((x, i) => ({ label: "fold " + (i + 1) + " no teste", set: new Set(Array.from({ length: f }, (_, j) => i * f + j)), value: pct(x) }));
    nota = "Os dados são embaralhados uma vez e cortados em 5 grupos de " + f + ". Em cada rodada um grupo é o teste e os outros 4 treinam. Cada exemplo cai no teste exatamente uma vez."; }
  if (e === "loo") { rows = [0, 1, 2].map((i) => ({ label: "execução " + (i + 1), set: new Set([i]), value: "0% ou 100%" }));
    rows.push({ label: "…", set: new Set(), value: "" }); rows.push({ label: "execução " + n, set: new Set([n - 1]), value: "0% ou 100%" });
    nota = n + " execuções, cada uma deixa 1 exemplo de fora. Cada uma acerta ou erra esse exemplo; a prova só informa a média, " + pct(v.loo) + "."; }
  return (<div>
    <div className="flex flex-wrap gap-2 mb-2">{[["unico", "Hold-out único"], ["rep", "Hold-out repetido"], ["kf", "K-Fold"], ["loo", "Leave-One-Out"]].map(([k, l]) =>
      <button key={k} onClick={() => setE(k)} className={"px-3 py-1 rounded border text-sm " + (e === k ? "bg-indigo-700 text-white border-indigo-700" : "bg-white border-neutral-300")}>{l}</button>)}</div>
    <p className="text-xs text-neutral-600 mb-1">Cada quadradinho é um dos {n} {v.reg}. <span className="inline-block w-3 h-3 bg-sky-300 rounded-sm align-middle" /> treino · <span className="inline-block w-3 h-3 bg-amber-500 rounded-sm align-middle" /> teste. Qual exemplo caiu em cada grupo é ilustrativo: a prova não informa.</p>
    <div className="bg-white border border-neutral-200 rounded p-2">{rows.map((r, i) => <Row key={i} n={n} testSet={r.set} label={r.label} value={r.value} />)}</div>
    <p className="text-sm mt-2">{nota}</p>
    <Box kind="compl" label="Por que alguns números da prova não fecham (complemento)">uma acurácia medida em {t} exemplos só pode ser múltiplo de 1/{t} (cada exemplo vale {fmt(100 / t, 1)} pontos). {pct(v.unico)} não é um desses valores, então os números da prova são ilustrativos. Isso não muda a leitura: cada número continua sendo a acurácia de uma divisão.</Box>
  </div>);
}

// ---------- contas por linha ----------
function Contas({ v }) {
  const vals = VALS_OF(v);
  const linha = (nm, rot) => { const x = vals[nm]; const s = stats(x);
    return (<div className="mb-3"><p className="text-sm font-semibold">{rot}: {x.map(pct).join(", ")}</p>
      <Eq>média = ({x.join(" + ")}) / 5 = {sum(x)}/5 = {dec(s.media)}</Eq>
      <Eq>amplitude = maior − menor = {Math.max(...x)} − {Math.min(...x)} = {s.amp}</Eq>
      <Eq>SQ = Σ (xᵢ − média)² = {x.map((xi) => "(" + xi + " − " + fmt(frNum(s.media), 1) + ")²").join(" + ")} = {frPct(s.sq)}</Eq>
      <Eq>desvio amostral s = √(SQ / (5 − 1)) = √({frStr(s.s2)}) ≈ {fmt(Math.sqrt(frNum(s.s2)), 2)}</Eq>
      <Eq>desvio populacional σ = √(SQ / 5) = √({frStr(s.sigma2)}) ≈ {fmt(Math.sqrt(frNum(s.sigma2)), 2)}</Eq>
    </div>); };
  return (<div>
    <p className="text-sm">Com os números de cada linha dá para calcular o que a alínea (a) pede: o quanto as acurácias <b>variam</b> de uma divisão para outra. Só as linhas com vários números permitem isso (repetido e K-Fold).</p>
    {linha("rep", "Hold-out repetido")}
    {linha("kf", "K-Fold")}
    <Box kind="warn" label="Declare qual desvio usou">o slide 15 da Aula 04 usa <code>np.std</code>, que é o populacional (÷ n). A calculadora e a maioria dos livros dão o amostral (÷ n − 1). Os dois servem para comparar, desde que você escreva qual usou e use o mesmo nas duas linhas.</Box>
    <p className="text-sm">Conclusão que a tabela permite: as médias são parecidas ({dec(stats(vals.rep).media)}% e {dec(stats(vals.kf).media)}%), mas o repetido varia {stats(vals.rep).amp} pontos e o K-Fold só {stats(vals.kf).amp}. É a <b>dispersão</b>, não a média, que separa as duas estratégias.</p>
  </div>);
}

// ---------- leituras erradas ----------
function Erros({ v }) {
  const vals = VALS_OF(v);
  return (<div>
    <Box kind="warn" label="Erro 1: achar que os 5 números do K-Fold são 5 modelos competindo">não se escolhe "o melhor fold" ({Math.max(...vals.kf)}%). Os cinco números são cinco medidas do <b>mesmo procedimento</b>, cada uma com um pedaço diferente dos dados no teste. O resultado do K-Fold é a média com o desvio: {dec(stats(vals.kf).media)}% ± {fmt(Math.sqrt(frNum(stats(vals.kf).s2)), 2)} (amostral).</Box>
    <Box kind="warn" label="Erro 2: comparar o hold-out único com as médias como se fosse outro método melhor">{v.unicoIgualPrimeiraRep ? <>repare que o hold-out único ({pct(v.unico)}) é exatamente a <b>primeira</b> acurácia do repetido ({pct(vals.rep[0])}). </> : null}Ele é um único sorteio, e o repetido mostra que outro sorteio podia ter dado {Math.min(...vals.rep)}%. Por isso "{pct(v.unico)}" não é confiável sozinho: falta saber o quanto ele variaria.</Box>
    <Box kind="warn" label="Erro 3: confundir número de folds com número de exemplos">"k = 5" são 5 grupos de {frStr(Fr(v.fold[0], v.fold[1]))} {v.reg}, não 5 exemplos. No LOO, "{v.n} execuções" são {v.n} modelos treinados, cada um testado em 1 exemplo.</Box>
    <Box kind="warn" label="Erro 4: concluir que tanto faz porque as médias são parecidas">o LOO e o K-Fold dão médias próximas ({pct(v.loo)} e {dec(stats(vals.kf).media)}%), mas o LOO treinou {v.n} modelos e o K-Fold 5 ({v.n / 5} vezes mais caro). A alínea (c) pede exatamente esse trade-off.</Box>
    <Box kind="warn" label="Erro 5: tratar o 70/30 como acurácia">"70% treino / 30% teste" descreve a <b>divisão dos dados</b> ({v.treinoInt} para treinar, {v.testeInt} para testar), não um resultado.</Box>
  </div>);
}

// ---------- mini-treino ----------
function buildQuiz() {
  const qs = [];
  { const v = VV.A; qs.push({ q: "Versão A (50 clientes): no hold-out único 70/30, quantos clientes ficam no teste?", options: ["30", "15", "35", "10"], correct: 1, explain: "30% de 50 = 0,3 × 50 = 15 clientes no teste e 35 no treino." }); }
  { const v = VV.B; qs.push({ q: "Versão B (45 pedidos): com k = 5, quantos pedidos tem cada fold?", options: ["5", "9", "13,5", "45"], correct: 1, explain: "45 / 5 = 9 pedidos por fold. O k conta grupos, não exemplos." }); }
  { qs.push({ q: "Versão do PDF: os números 85%, 87%, 83%, 86%, 84% do K-Fold são…", options: ["5 modelos diferentes; o melhor é o de 87%", "a acurácia de cada fold no teste; o resultado é a média com o desvio", "5 sementes do hold-out"], correct: 1,
    explain: "Cada número é a acurácia de uma rodada, com um fold diferente no teste. Reporta-se a média (85%) e o desvio." }); }
  { const v = VV.pdf; qs.push({ q: "Versão do PDF: quantos modelos o Leave-One-Out treinou?", options: ["1", "5", "29", "30"], correct: 3, explain: "Um modelo por registro deixado de fora: 30 modelos, cada um testado em 1 registro." }); }
  { const x = VALS.A.rep; const s = stats(x); const ok = fmt(Math.sqrt(frNum(s.s2)), 2);
    qs.push({ q: "Versão A: qual é o desvio padrão amostral do hold-out repetido (94, 76, 83, 68, 89)?", options: ["1,58", ok, "9,23", "26"], correct: 1,
      explain: "média 82; SQ = 144 + 36 + 1 + 196 + 49 = " + frStr(s.sq) + "; s = √(" + frStr(s.sq) + "/4) = √" + frStr(s.s2) + " ≈ " + ok + ". 9,23 é o populacional (÷5) e 26 é a amplitude." }); }
  { const v = VV.B; qs.push({ q: "Versão B: o hold-out único (95%) é igual a qual número da lista?", options: ["à média do K-Fold", "à primeira acurácia do hold-out repetido", "à média do LOO"], correct: 1,
    explain: "95% é a primeira das cinco acurácias do repetido (95, 77, 84, 69, 90). Outro sorteio daria outro número: por isso um hold-out único não basta." }); }
  return qs;
}

function makeSteps(ver) {
  const v = VV[ver];
  return [
    { title: "1. A lista como o professor escreve", body: (<div>
      <ProfList v={v} />
      <p className="text-sm">Na Q1 a "tabela" vem como uma lista com quatro marcadores, um por estratégia. Não há colunas desenhadas, então é fácil ler os números como se fossem todos da mesma coisa. Os próximos passos separam o que cada número significa.</p>
      <Box kind="conn">A Lista 2 (Q1, Q3, Q4) e a Lista 3 (Q16, Q19, Q21) do professor usam a mesma forma de escrever: nome da estratégia, entre parênteses como os dados foram divididos, e depois as acurácias.</Box>
    </div>) },
    { title: "2. Anatomia: cada linha é uma estratégia, cada número é uma divisão", body: <Anatomy v={v} /> },
    { title: "3. Explorador: como os dados foram divididos em cada linha", body: <Explorer v={v} key={ver} /> },
    { title: "4. O que calcular com cada linha", body: <Contas v={v} /> },
    { title: "5. Leituras erradas comuns", body: <Erros v={v} /> },
    { title: "6. Mini-treino de leitura (as três versões)", body: (<div>{buildQuiz().map((q, i) => <Quiz key={ver + i} {...q} />)}</div>) },
    { title: "7. Checklist antes de responder", body: (<ol className="list-decimal ml-5 text-sm space-y-2">
      <li>Para cada linha, anotei <b>quantos números</b> aparecem e o que cada um é (uma acurácia por divisão; no LOO, só a média).</li>
      <li>Calculei o tamanho do teste: 30% de {v.n} = {testeTxt(v)}; e o do fold: {v.n}/5 = {frStr(Fr(v.fold[0], v.fold[1]))}.</li>
      <li>Para o repetido e o K-Fold calculei média, amplitude e desvio, e <b>escrevi qual desvio</b> usei.</li>
      <li>Comparei a <b>dispersão</b>, não só a média (alínea a).</li>
      <li>Tratei o hold-out único como um sorteio só, que o repetido mostra que poderia ter dado outro valor (alínea b).</li>
      <li>Contei os modelos de cada estratégia (1, 5, 5, {v.n}) para discutir custo (alínea c).</li>
      <li>Escrevi as contas, não só a conclusão.</li>
    </ol>) },
  ];
}

function App() {
  const [ver, setVer] = useState("pdf");
  const steps = useMemo(() => makeSteps(ver), [ver]);
  return (<div>
    {CONF.length > 0 && <div className="bg-red-600 text-white p-3 text-sm">Divergência entre o JS e o Python: {CONF.join("; ")}</div>}
    <LessonShell title="Como ler a tabela de estratégias de validação" subtitle="AV1 Parte 1, Questão 1 (as três versões da prova) e Aula 04. O que é cada número, quantos modelos foram treinados e o que calcular."
      steps={steps} intro={<VersionPicker ver={ver} setVer={setVer} nomes={NOMES} />} />
  </div>);
}
ReactDOM.createRoot(document.getElementById("root")).render(<App />);
