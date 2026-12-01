
// ===================== BIBLIOTECA / MATEMÁTICA — AV1 Parte 2 · Q1 (regressão) =====================
// Todos os números da página saem das constantes REAL e PRED abaixo. Nada é digitado à mão.
// ===MATH-START===
const clean = (v) => Math.round(v * 1e9) / 1e9;
const fmt = (v, d = 2) => {
  if (v === null || v === undefined || !isFinite(v)) return "?";
  const r = Math.round(v * Math.pow(10, d)) / Math.pow(10, d);
  return String(r).replace("-", "−").replace(".", ",");
};
const gcd = (a, b) => (b === 0 ? Math.abs(a) : gcd(b, a % b));
const frac = (n, d = 1) => { if (d < 0) { n = -n; d = -d; } const g = gcd(n, d) || 1; return { n: n / g, d: d / g }; };
const fAdd = (a, b) => frac(a.n * b.d + b.n * a.d, a.d * b.d);
const fMul = (a, b) => frac(a.n * b.n, a.d * b.d);
const fStr = (f) => (f.d === 1 ? String(f.n) : f.n + "/" + f.d);

// Dados do enunciado (AV1 Parte 2, Q1): vendas reais e previstas de 4 produtos
const REAL = [100, 200, 50, 150];
const PRED = { X: [110, 180, 60, 150], Y: [105, 195, 45, 175] };
// Resposta oficial (transcrição da prova): V F V V = alternativa B
const OFICIAL = "VFVV";
const LETRA_OFICIAL = "B";
const ALTS = { A: "VVFF", B: "VFVV", C: "FVFV", D: "FFVV", E: "VFFV" };

function metrics(real, pred) {
  const n = real.length;
  const err = real.map((y, i) => y - pred[i]);           // erro com sinal: yi − ŷi
  const abs = err.map((e) => Math.abs(e));               // |erro|
  const sq = err.map((e) => e * e);                      // erro²
  const pct = abs.map((a, i) => 100 * a / real[i]);      // |erro| ÷ yi × 100  (denominador = REAL)
  const pctFr = abs.map((a, i) => frac(100 * a, real[i]));
  const sum = (a) => a.reduce((s, x) => s + x, 0);
  const sumErr = sum(err), sumAbs = sum(abs), sumSq = sum(sq), sumPct = sum(pct);
  const sumPctFr = pctFr.reduce(fAdd, frac(0));
  return {
    n, err, abs, sq, pct, pctFr, sumErr, sumAbs, sumSq, sumPct, sumPctFr,
    mae: sumAbs / n, mse: sumSq / n, rmse: Math.sqrt(sumSq / n), mape: sumPct / n,
    maeFr: frac(sumAbs, n), mseFr: frac(sumSq, n), mapeFr: fMul(sumPctFr, frac(1, n)),
  };
}
const MX = metrics(REAL, PRED.X);
const MY = metrics(REAL, PRED.Y);

// Julgamento das quatro afirmações, calculado
const V1 = MX.sumAbs === MY.sumAbs;                                       // mesmo n, então basta comparar as somas
const V2 = MY.sumSq < MX.sumSq;                                           // "RMSE de Y menor que o de X"
const V3 = fStr(MX.mapeFr) === "10" && Math.round(MY.mape * 10) / 10 === 8.5;
const V4 = MX.rmse < MY.rmse && MY.mape < MX.mape;
const TRUTH = [V1, V2, V3, V4].map((v) => (v ? "V" : "F")).join("");
if (TRUTH !== OFICIAL) throw new Error("Cálculo diverge do gabarito oficial: " + TRUTH + " contra " + OFICIAL);
const LETRA = Object.keys(ALTS).filter((L) => ALTS[L] === TRUTH);
if (LETRA.join("") !== LETRA_OFICIAL) throw new Error("Letra diverge: " + LETRA.join(""));
// alternativas que sobram depois de aplicar as afirmações 1..k
const STAGES = [0, 1, 2, 3].map((k) => Object.keys(ALTS).filter((L) => ALTS[L].slice(0, k + 1) === TRUTH.slice(0, k + 1)));

// Armadilha: dividir o erro pelo PREVISTO (errado) em vez do real
const mapeDivPrevisto = (real, pred) => real.reduce((s, y, i) => s + 100 * Math.abs(y - pred[i]) / pred[i], 0) / real.length;
const WRONG_X = mapeDivPrevisto(REAL, PRED.X), WRONG_Y = mapeDivPrevisto(REAL, PRED.Y);

// Participação do erro de 25 (produto 4 do modelo Y) em cada métrica
const SHARE = {
  abs: MY.abs[3] / MY.sumAbs, sq: MY.sq[3] / MY.sumSq, pct: MY.pct[3] / MY.sumPct,
  sqFr: frac(MY.sq[3], MY.sumSq), absFr: frac(MY.abs[3], MY.sumAbs),
  ratioAbs: MY.abs[3] / MY.abs[0], ratioSq: MY.sq[3] / MY.sq[0], ratioPct: MY.pct[3] / MY.pct[0],
};
// Economia dos quadrados de Y (nos 3 produtos em que Y erra menos) contra o prejuízo no produto 4
const SAVE = REAL.map((_, i) => MX.sq[i] - MY.sq[i]);
const SAVE3 = SAVE[0] + SAVE[1] + SAVE[2];
const Y_MENOR = REAL.filter((_, i) => MY.abs[i] < MX.abs[i]).length;

// "E se mudasse": o previsto do modelo Y no produto 4 vira p
function whatIf(p) { return metrics(REAL, [PRED.Y[0], PRED.Y[1], PRED.Y[2], p]); }
const SUM3_PCT = MY.pct[0] + MY.pct[1] + MY.pct[2];
const E_RMSE = Math.sqrt(MX.sumSq - (MY.sq[0] + MY.sq[1] + MY.sq[2]));         // acima disso Y perde no RMSE
const E_MAPE = (MX.n * MX.mape - SUM3_PCT) * REAL[3] / 100;                     // acima disso Y perde no MAPE
const winner = (x, y) => (Math.abs(x - y) < 1e-9 ? "empate" : x < y ? "Modelo X" : "Modelo Y");
// ===MATH-END===

const { useState } = React;

function Stepper({ step, setStep, total }) {
  return (
    <div className="flex items-center justify-between mt-6">
      <button onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0}
        className="px-4 py-2 rounded bg-neutral-200 text-neutral-800 font-semibold disabled:opacity-40 disabled:cursor-not-allowed hover:bg-neutral-300">← Anterior</button>
      <div className="flex gap-1.5 flex-wrap justify-center max-w-xs">
        {Array.from({ length: total }).map((_, i) => (
          <span key={i} className={"w-2.5 h-2.5 rounded-full " + (i === step ? "bg-indigo-700" : "bg-neutral-300")}></span>
        ))}
      </div>
      <button onClick={() => setStep((s) => Math.min(total - 1, s + 1))} disabled={step === total - 1}
        className="px-4 py-2 rounded bg-indigo-700 text-white font-semibold disabled:opacity-40 disabled:cursor-not-allowed hover:bg-indigo-800">Próximo →</button>
    </div>
  );
}

// Caixas: def (verde) | warn (vermelho) | conn (azul) | formula (amarelo) | extra (cinza: complemento)
const BOX_STYLES = {
  def: ["border-emerald-500 bg-emerald-50", "Definição"],
  warn: ["border-red-500 bg-red-50", "Pegadinha"],
  conn: ["border-blue-500 bg-blue-50", "Conexão"],
  formula: ["border-amber-500 bg-amber-50", "Fórmula"],
  extra: ["border-neutral-400 bg-neutral-100", "(complemento)"],
};
function Box({ kind, label, children }) {
  const [cls, defaultLabel] = BOX_STYLES[kind];
  return (<div className={"border-l-4 p-3 rounded text-sm my-2 " + cls}><b>{label || defaultLabel}:</b> {children}</div>);
}

function SimpleTable({ columns, rows, highlightRow = -1, small = false, lastRowBold = false }) {
  return (
    <table className={"w-full border-collapse my-2 " + (small ? "text-xs" : "text-sm")}>
      <thead><tr className="bg-neutral-800 text-white">
        {columns.map((c, i) => <th key={i} className="px-2 py-1.5 text-left">{c.label}</th>)}
      </tr></thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={i} className={"border-b border-neutral-200 align-top " + (i === highlightRow ? "bg-amber-100 " : "") + (lastRowBold && i === rows.length - 1 ? "font-bold bg-neutral-100" : "")}>
            {columns.map((c, j) => <td key={j} className="px-2 py-1.5">{r[c.key]}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function Origin({ children }) {
  return <span className="inline-block text-[11px] bg-indigo-100 text-indigo-800 rounded px-1.5 py-0.5 ml-1 align-middle">{children}</span>;
}
function NumInput({ label, value, onChange, min = 0, max = 1000, step = 1 }) {
  return (
    <label className="text-sm inline-flex items-center gap-2 mr-4 my-1">
      <span className="text-neutral-700">{label}</span>
      <input type="number" value={value} min={min} max={max} step={step}
        onChange={(e) => { const v = parseFloat(e.target.value); if (!isNaN(v)) onChange(v); }}
        className="w-24 border border-neutral-300 rounded px-2 py-1 bg-white" />
    </label>
  );
}
function Reveal({ label = "Mostrar o resultado", children }) {
  // window.__REVEAL_ALL__ só existe nos testes automáticos (renderização no servidor)
  const [open, setOpen] = useState(typeof window !== "undefined" && window.__REVEAL_ALL__ === true);
  return (
    <div className="my-2">
      {!open ? (
        <button onClick={() => setOpen(true)} className="px-3 py-1.5 rounded bg-amber-500 text-white text-sm font-semibold hover:bg-amber-600">{label}</button>
      ) : (
        <div className="fadein border border-amber-400 bg-amber-50 rounded p-3 text-sm">{children}</div>
      )}
    </div>
  );
}
function ShareBar({ label, text, pct, color }) {
  return (
    <div className="my-2 text-sm">
      <div className="flex justify-between mb-0.5"><span>{label}</span><span className="font-semibold">{text}</span></div>
      <div className="w-full h-4 bg-neutral-200 rounded overflow-hidden"><div style={{ width: pct + "%", background: color }} className="h-4"></div></div>
    </div>
  );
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
  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      <h1 className="text-2xl font-bold text-indigo-950 mb-1">{title}</h1>
      <p className="text-sm text-neutral-600 mb-6">{subtitle}</p>
      <div className="border border-neutral-300 rounded-xl p-6 bg-white fadein" key={step}>
        <p className="text-xs uppercase tracking-wide text-neutral-500 mb-1">Passo {step + 1} de {steps.length}</p>
        <h2 className="text-lg font-bold mb-3">{steps[step].title}</h2>
        {steps[step].body}
      </div>
      <Stepper step={step} setStep={setStep} total={steps.length} />
      <p className="text-xs text-neutral-400 mt-3 text-center">Dica: use as setas ← → do teclado para navegar. Origem dos dados: enunciado da AV1 Parte 2 (transcrição das fotos do usuário) e slides da Aula 15; o que não está no slide vem marcado como (complemento).</p>
    </div>
  );
}

// ===================== PÁGINA =====================
const sum = (a) => a.reduce((s, x) => s + x, 0);
const absTxt = (M, pred) => REAL.map((y, i) => "|" + y + " − " + pred[i] + "|").join(" + ");
const plus = (a) => a.join(" + ");

function errTable(M, pred, highlight) {
  const rows = REAL.map((y, i) => ({
    p: "Produto " + (i + 1), y: y, h: pred[i], e: fmt(M.err[i], 0), a: M.abs[i], q: M.sq[i], pc: fmt(M.pct[i], 2),
  }));
  rows.push({ p: "Σ (soma)", y: "", h: "", e: fmt(M.sumErr, 0), a: M.sumAbs, q: M.sumSq, pc: fmt(M.sumPct, 2) });
  return (
    <SimpleTable small lastRowBold highlightRow={highlight} columns={[
      { key: "p", label: "Produto" }, { key: "y", label: "Real yᵢ" }, { key: "h", label: "Previsto ŷᵢ" },
      { key: "e", label: "erro yᵢ − ŷᵢ" }, { key: "a", label: "|erro|" }, { key: "q", label: "erro²" }, { key: "pc", label: "|erro| ÷ yᵢ × 100 (%)" },
    ]} rows={rows} />
  );
}

function WhatIf() {
  const [p, setP] = useState(PRED.Y[3]);
  const M = whatIf(p);
  const eY = Math.abs(REAL[3] - p);
  const wRmse = winner(MX.rmse, M.rmse), wMape = winner(MX.mape, M.mape);
  const diverge = wRmse === "Modelo X" && wMape === "Modelo Y";
  return (
    <div className="border border-neutral-300 rounded p-3 bg-neutral-50 my-2">
      <p className="text-sm mb-1">Mude o <b>previsto do Modelo Y no produto 4</b> (real = {REAL[3]}); os demais valores ficam como na prova.</p>
      <NumInput label="ŷ de Y no produto 4:" value={p} onChange={setP} min={0} max={400} />
      <div className="my-1 flex flex-wrap gap-2">
        {[[PRED.Y[3], "como na prova"], [160, "erro 10"], [150, "erro 0"], [190, "erro 40"]].map((b) => (
          <button key={b[0]} onClick={() => setP(b[0])} className="px-2 py-1 rounded text-xs bg-neutral-200 hover:bg-neutral-300">{b[0]} ({b[1]})</button>
        ))}
      </div>
      <p className="text-sm">Erro de Y no produto 4 = |{REAL[3]} − {p}| = <b>{eY}</b></p>
      <SimpleTable small columns={[{ key: "m", label: "Métrica" }, { key: "x", label: "Modelo X" }, { key: "y", label: "Modelo Y (novo)" }, { key: "w", label: "Melhor" }]} rows={[
        { m: "MAE", x: fmt(MX.mae, 2), y: fmt(M.mae, 2), w: winner(MX.mae, M.mae) },
        { m: "RMSE", x: fmt(MX.rmse, 2), y: fmt(M.rmse, 2), w: wRmse },
        { m: "MAPE (%)", x: fmt(MX.mape, 2), y: fmt(M.mape, 2), w: wMape },
      ]} />
      <p className={"text-sm font-semibold " + (diverge ? "text-amber-700" : "text-neutral-700")}>
        {diverge ? "Há divergência: o RMSE favorece X e o MAPE favorece Y (a situação da prova)." : "Sem divergência: as duas métricas apontam o mesmo modelo (ou há empate)."}
      </p>
    </div>
  );
}

function Gabarito() {
  const steps = [
    {
      title: "Enunciado e dados da Q1 (2,0 pontos)",
      body: (
        <div>
          <p className="text-sm mb-2">Dois modelos de regressão para prever o <b>valor de vendas (unidades)</b> de 4 produtos:</p>
          <SimpleTable columns={[{ key: "p", label: "Produto" }, { key: "r", label: "Real" }, { key: "x", label: "Previsto Modelo X" }, { key: "y", label: "Previsto Modelo Y" }]}
            rows={REAL.map((y, i) => ({ p: i + 1, r: y, x: PRED.X[i], y: PRED.Y[i] }))} />
          <p className="text-sm mb-1">"Julgue as afirmações a seguir com V ou F e assinale a alternativa correta. <b>Importante! Para que a resposta seja considerada válida, deve ser indicado o cálculo que justifica cada afirmativa.</b>"</p>
          <ol className="text-sm list-decimal ml-5 space-y-1 my-2">
            <li>O MAE do Modelo X é igual ao MAE do Modelo Y.</li>
            <li>O RMSE do Modelo Y é menor que o do Modelo X, <b>pois</b> os erros de Y são menores em quase todos os produtos.</li>
            <li>O MAPE do Modelo X é 10% e o do Modelo Y é aproximadamente 8,5%.</li>
            <li>Pelo RMSE, o Modelo X é o melhor, mas pelo MAPE, o Modelo Y é melhor. Essa divergência acontece porque o RMSE penaliza fortemente o erro de 25 unidades do Modelo Y, enquanto o MAPE "dilui" esse erro por ele ocorrer em um produto de valor real alto.</li>
          </ol>
          <p className="text-sm">Alternativas: <b>A)</b> V V F F &nbsp; <b>B)</b> V F V V &nbsp; <b>C)</b> F V F V &nbsp; <b>D)</b> F F V V &nbsp; <b>E)</b> V F F V</p>
          <Box kind="warn">o professor escreveu "Não demonstrado como chegou a esta resposta!" na prova anterior (AV1 Parte 1). Aqui o próprio enunciado exige o cálculo de <b>cada</b> afirmativa: acertar a letra sem a conta de cada uma vale pouco.</Box>
          <Box kind="extra">enunciado transcrito das fotos do usuário (AV1 Parte 2). A questão vale 2,0 dos 4,0 pontos da prova.</Box>
        </div>
      ),
    },
    {
      title: "O que a questão pede (em português simples)",
      body: (
        <div>
          <p className="text-sm mb-2">São <b>4 afirmações</b> que comparam os modelos X e Y com três métricas diferentes: <b>MAE</b>, <b>RMSE</b> e <b>MAPE</b>. Para julgar todas, preciso de <b>6 números</b> (3 métricas × 2 modelos) e de comparações entre eles.</p>
          <p className="text-sm font-semibold mb-1">Roteiro (cada passo alimenta o próximo):</p>
          <ol className="text-sm list-decimal ml-5 space-y-1">
            <li><b>Tabela de erros</b> de cada modelo, produto a produto (passo 4). É a única vez que leio os dados do enunciado; depois só uso a tabela.</li>
            <li><b>MAE</b> de X e de Y, e julgar a afirmação 1 (passo 5).</li>
            <li><b>MSE e RMSE</b> de X e de Y, e julgar a afirmação 2 (passo 6).</li>
            <li><b>MAPE</b> de X e de Y, e julgar a afirmação 3 (passo 7).</li>
            <li>Comparar os <b>rankings</b> do RMSE e do MAPE e conferir a <b>explicação</b> da afirmação 4 (passo 8).</li>
            <li>Montar a sequência V/F e achar a <b>letra</b> (passo 9).</li>
          </ol>
          <Box kind="conn">as afirmações 2 e 4 têm uma parte de <b>número</b> (que eu calculo) e uma parte de <b>explicação</b> (que eu preciso conferir). Nas duas, as duas partes precisam estar certas para a afirmação ser V.</Box>
        </div>
      ),
    },
    {
      title: "Fórmulas e de onde pegar cada termo",
      body: (
        <div>
          <SimpleTable small columns={[{ key: "m", label: "Métrica" }, { key: "f", label: "Fórmula" }, { key: "u", label: "Unidade" }, { key: "o", label: "Origem" }]} rows={[
            { m: "MAE", f: "(1 ÷ n) · Σ |yᵢ − ŷᵢ|", u: "unidades de venda", o: <Origin>fórmula · Aula 15</Origin> },
            { m: "MSE", f: "(1 ÷ n) · Σ (yᵢ − ŷᵢ)²", u: "unidades²", o: <Origin>fórmula · Aula 15</Origin> },
            { m: "RMSE", f: "√MSE", u: "unidades de venda", o: <Origin>fórmula · Aula 15</Origin> },
            { m: "MAPE", f: "(1 ÷ n) · Σ |(yᵢ − ŷᵢ) ÷ yᵢ| × 100%", u: "%", o: <Origin>fórmula · Aula 15</Origin> },
          ]} />
          <SimpleTable small columns={[{ key: "t", label: "Termo" }, { key: "v", label: "Valor nesta questão" }, { key: "d", label: "De onde pegar" }]} rows={[
            { t: "n", v: "4", d: <span>número de produtos (linhas da tabela)<Origin>enunciado</Origin></span> },
            { t: "yᵢ", v: REAL.join(", "), d: <span>coluna "Real"<Origin>enunciado</Origin></span> },
            { t: "ŷᵢ", v: "X: " + PRED.X.join(", ") + " · Y: " + PRED.Y.join(", "), d: <span>coluna "Previsto" do modelo que estou avaliando (um cálculo por modelo)<Origin>enunciado</Origin></span> },
            { t: "yᵢ − ŷᵢ", v: "o erro, produto a produto", d: <span>real menos previsto, na tabela do passo 4<Origin>calculado</Origin></span> },
            { t: "denominador do MAPE", v: "yᵢ", d: <span>sempre o valor <b>real</b>, nunca o previsto<Origin>fórmula · Aula 15</Origin></span> },
          ]} />
          <Box kind="warn">dividir pelo <b>previsto</b> no MAPE troca o resultado: com ŷᵢ no denominador o MAPE de X sairia {fmt(WRONG_X, 2)}% (e não 10%) e o de Y {fmt(WRONG_Y, 2)}%. A afirmação 3 pareceria falsa por um erro de conta.</Box>
          <Box kind="extra">sanidade: o RMSE nunca é menor que o MAE do mesmo modelo (a raiz da média dos quadrados é ≥ a média dos valores absolutos). Se der RMSE &lt; MAE, a conta tem erro. Aqui: X, {fmt(MX.rmse, 2)} ≥ {fmt(MX.mae, 0)}; Y, {fmt(MY.rmse, 2)} ≥ {fmt(MY.mae, 0)}.</Box>
        </div>
      ),
    },
    {
      title: "A tabela de erros: a base de todas as contas",
      body: (
        <div>
          <p className="text-sm mb-1">Para cada produto i: <b>erro</b> = yᵢ − ŷᵢ; <b>|erro|</b>; <b>erro²</b>; <b>|erro| ÷ yᵢ × 100</b>. Real e previsto vêm do enunciado; as demais colunas são calculadas aqui.</p>
          <p className="text-sm font-semibold mt-2">Modelo X</p>
          {errTable(MX, PRED.X, -1)}
          <p className="text-sm font-semibold mt-2">Modelo Y (produto 4 destacado)</p>
          {errTable(MY, PRED.Y, 3)}
          <Box kind="warn">a soma dos erros <b>com sinal</b> engana: em X ela dá {fmt(MX.sumErr, 0)} porque os erros positivos e negativos se cancelam, embora X erre {MX.sumAbs} unidades no total. Por isso as métricas usam o valor absoluto (MAE, MAPE) ou o quadrado (MSE, RMSE).</Box>
          <Box kind="conn">guarde os totais: |erro| soma <b>{MX.sumAbs}</b> nos dois modelos; erro² soma <b>{MX.sumSq}</b> (X) e <b>{MY.sumSq}</b> (Y); os percentuais somam <b>{fmt(MX.sumPct, 2)}</b> (X) e <b>{fmt(MY.sumPct, 2)}</b> (Y).</Box>
        </div>
      ),
    },
    {
      title: "Afirmação 1: o MAE de X é igual ao de Y?",
      body: (
        <div>
          <p className="text-sm mb-2">Fórmula: MAE = (1 ÷ n) · Σ |yᵢ − ŷᵢ|, com n = 4<Origin>enunciado</Origin> e os |erro| da tabela<Origin>passo 4</Origin>.</p>
          <ul className="text-sm list-disc ml-5 space-y-1">
            <li>Modelo X: {absTxt(MX, PRED.X)} = {plus(MX.abs)} = {MX.sumAbs}; então MAE = {MX.sumAbs} ÷ 4 = ?</li>
            <li>Modelo Y: {absTxt(MY, PRED.Y)} = {plus(MY.abs)} = {MY.sumAbs}; então MAE = {MY.sumAbs} ÷ 4 = ?</li>
          </ul>
          <Reveal label="Mostrar o resultado e o veredito">
            <p>MAE de X = {MX.sumAbs} ÷ 4 = <b>{fmt(MX.mae, 2)}</b> · MAE de Y = {MY.sumAbs} ÷ 4 = <b>{fmt(MY.mae, 2)}</b></p>
            <p className="mt-1"><b>Veredito: {V1 ? "VERDADEIRA (V)" : "FALSA (F)"}</b>, os dois valem {fmt(MX.mae, 0)} unidades.</p>
            <p className="text-neutral-600 mt-1">Repare: os dois erram <b>{MX.sumAbs} unidades no total</b>, mas distribuídas de forma diferente (X: {MX.abs.join(", ")}; Y: {MY.abs.join(", ")}). O MAE trata todos os erros do mesmo jeito; é isso que as afirmações 2 e 4 vão explorar.</p>
          </Reveal>
        </div>
      ),
    },
    {
      title: "Afirmação 2: RMSE de Y menor que o de X, \"pois\" os erros de Y são menores em quase todos os produtos",
      body: (
        <div>
          <p className="text-sm mb-1">A frase tem <b>duas partes</b>; vou checar cada uma:</p>
          <ol className="text-sm list-decimal ml-5 space-y-1 mb-2">
            <li><b>Conclusão:</b> "o RMSE de Y é menor que o de X".</li>
            <li><b>Justificativa:</b> "os erros de Y são menores em quase todos os produtos".</li>
          </ol>
          <p className="text-sm font-semibold">Parte 1: calcular o RMSE (usa o erro² da tabela<Origin>passo 4</Origin>)</p>
          <ul className="text-sm list-disc ml-5 space-y-1 mb-1">
            <li>X: MSE = ({MX.abs.map((a) => a + "²").join(" + ")}) ÷ 4 = ({plus(MX.sq)}) ÷ 4 = {MX.sumSq} ÷ 4 = ?</li>
            <li>Y: MSE = ({MY.abs.map((a) => a + "²").join(" + ")}) ÷ 4 = ({plus(MY.sq)}) ÷ 4 = {MY.sumSq} ÷ 4 = ?</li>
          </ul>
          <Reveal label="Mostrar os RMSE">
            <p>MSE de X = <b>{fmt(MX.mse, 0)}</b> → RMSE = √{fmt(MX.mse, 0)} ≈ <b>{fmt(MX.rmse, 2)}</b></p>
            <p>MSE de Y = <b>{fmt(MY.mse, 0)}</b> → RMSE = √{fmt(MY.mse, 0)} ≈ <b>{fmt(MY.rmse, 2)}</b></p>
            <p className="mt-1">Como {fmt(MY.rmse, 2)} &gt; {fmt(MX.rmse, 2)}, o RMSE de Y é <b>maior</b>: a conclusão está <b>errada</b>.</p>
          </Reveal>
          <p className="text-sm font-semibold mt-3">Parte 2: a justificativa é verdadeira?</p>
          <SimpleTable small columns={[{ key: "p", label: "Produto" }, { key: "x", label: "|erro| X" }, { key: "y", label: "|erro| Y" }, { key: "q", label: "Quem erra menos" }]}
            rows={REAL.map((_, i) => ({ p: i + 1, x: MX.abs[i], y: MY.abs[i], q: MY.abs[i] < MX.abs[i] ? "Y" : MY.abs[i] > MX.abs[i] ? "X" : "empate" }))} />
          <Reveal label="Mostrar por que a justificativa não sustenta a conclusão">
            <p>Y erra menos em <b>{Y_MENOR} de {REAL.length}</b> produtos: como observação, "quase todos" é razoável. Mas o RMSE <b>eleva os erros ao quadrado</b>, então não conta quantos produtos, e sim o tamanho dos erros.</p>
            <SimpleTable small columns={[{ key: "p", label: "Produto" }, { key: "x", label: "erro² X" }, { key: "y", label: "erro² Y" }, { key: "d", label: "X − Y" }]}
              rows={REAL.map((_, i) => ({ p: i + 1, x: MX.sq[i], y: MY.sq[i], d: fmt(SAVE[i], 0) })).concat([{ p: "Σ", x: MX.sumSq, y: MY.sumSq, d: fmt(SAVE3 + SAVE[3], 0) }])} lastRowBold />
            <p>Nos três produtos em que Y é melhor, ele "economiza" {SAVE[0]} + {SAVE[1]} + {SAVE[2]} = <b>{SAVE3}</b>; no produto 4 ele "gasta" a mais <b>{-SAVE[3]}</b> ({MY.sq[3]} − {MX.sq[3]}). Saldo: {SAVE3} − {-SAVE[3]} = <b>{fmt(SAVE3 + SAVE[3], 0)}</b>, ou seja, Y fica com {MY.sumSq} contra {MX.sumSq} de X.</p>
            <p className="mt-1"><b>Veredito: {V2 ? "VERDADEIRA (V)" : "FALSA (F)"}.</b> A conclusão é falsa; a justificativa tem uma parte verdadeira, mas não leva a ela.</p>
          </Reveal>
          <Box kind="warn">"<b>pois</b>" liga uma conclusão a uma justificativa. Pergunte sempre: (1) o número/conclusão está certo? (2) a justificativa realmente leva a ele? Se a conclusão for falsa, a afirmação é F, mesmo que a justificativa pareça razoável.</Box>
          <Box kind="conn">o slide da Aula 15 resume o MSE como "sensível a outliers e maximiza erros maiores": um erro de 25 vira 625; um erro de 5 vira 25. O RMSE herda isso, só que na unidade original.</Box>
        </div>
      ),
    },
    {
      title: "Afirmação 3: MAPE de X = 10% e de Y ≈ 8,5%?",
      body: (
        <div>
          <p className="text-sm mb-2">Fórmula: MAPE = (1 ÷ n) · Σ |(yᵢ − ŷᵢ) ÷ yᵢ| × 100%. Cada parcela é o erro <b>dividido pelo real</b> daquele produto<Origin>enunciado</Origin>; os |erro| vêm da tabela<Origin>passo 4</Origin>.</p>
          <SimpleTable small columns={[{ key: "p", label: "Produto" }, { key: "x", label: "X: |erro| ÷ real" }, { key: "y", label: "Y: |erro| ÷ real" }]}
            rows={REAL.map((y, i) => ({ p: i + 1, x: MX.abs[i] + " ÷ " + y + " = ?", y: MY.abs[i] + " ÷ " + y + " = ?" }))} />
          <Reveal label="Calcular as parcelas, a média e o veredito">
            <SimpleTable small columns={[{ key: "p", label: "Produto" }, { key: "x", label: "X (%)" }, { key: "y", label: "Y (%)" }]}
              rows={REAL.map((y, i) => ({ p: i + 1, x: fmt(MX.pct[i], 2), y: fmt(MY.pct[i], 2) })).concat([{ p: "Σ", x: fmt(MX.sumPct, 2), y: fmt(MY.sumPct, 2) }])} lastRowBold />
            <p>MAPE de X = {fmt(MX.sumPct, 2)} ÷ 4 = <b>{fmt(MX.mape, 2)}%</b></p>
            <p>MAPE de Y = {fmt(MY.sumPct, 2)} ÷ 4 = <b>{fmt(MY.mape, 2)}%</b> (exato: {fStr(MY.mapeFr)} %). Arredondando a 1 casa: <b>{fmt(MY.mape, 1)}%</b>, que é o "aproximadamente 8,5%" do enunciado.</p>
            <p className="mt-1"><b>Veredito: {V3 ? "VERDADEIRA (V)" : "FALSA (F)"}.</b></p>
          </Reveal>
          <Box kind="warn">"aproximadamente 8,5%" é um arredondamento a uma casa decimal: {fmt(MY.mape, 2)} vira {fmt(MY.mape, 1)}. Mostre o valor com duas casas e diga o arredondamento, em vez de só escrever "8,5".</Box>
          <Box kind="warn">erro comum: dividir pelo previsto. Daria {fmt(WRONG_X, 2)}% para X (e a afirmação pareceria falsa). O denominador é sempre o <b>real</b>.</Box>
        </div>
      ),
    },
    {
      title: "Afirmação 4: por que o RMSE e o MAPE discordam?",
      body: (
        <div>
          <p className="text-sm mb-1">Também são duas partes: (1) o <b>fato</b> da divergência e (2) a <b>explicação</b>.</p>
          <p className="text-sm font-semibold">Parte 1: os dois rankings (valores dos passos 6 e 7)</p>
          <SimpleTable small columns={[{ key: "m", label: "Métrica" }, { key: "x", label: "X" }, { key: "y", label: "Y" }, { key: "w", label: "Menor (melhor)" }]} rows={[
            { m: "RMSE", x: fmt(MX.rmse, 2), y: fmt(MY.rmse, 2), w: "X (" + fmt(MX.rmse, 2) + " < " + fmt(MY.rmse, 2) + ")" },
            { m: "MAPE (%)", x: fmt(MX.mape, 2), y: fmt(MY.mape, 2), w: "Y (" + fmt(MY.mape, 2) + " < " + fmt(MX.mape, 2) + ")" },
          ]} />
          <p className="text-sm">Pelo RMSE X é melhor e pelo MAPE Y é melhor: o <b>fato</b> está certo.</p>
          <p className="text-sm font-semibold mt-3">Parte 2: o erro de 25 de Y pesa quanto em cada métrica?</p>
          <Reveal label="Mostrar o peso do erro de 25 em cada métrica">
            <ShareBar label={"MAE: |erro| 25 de " + MY.sumAbs} text={fStr(SHARE.absFr) + " = " + fmt(100 * SHARE.abs, 1) + "%"} pct={100 * SHARE.abs} color="#6366f1" />
            <ShareBar label={"MSE/RMSE: erro² " + MY.sq[3] + " de " + MY.sumSq} text={fStr(SHARE.sqFr) + " = " + fmt(100 * SHARE.sq, 1) + "%"} pct={100 * SHARE.sq} color="#dc2626" />
            <ShareBar label={"MAPE: " + fmt(MY.pct[3], 2) + "% de " + fmt(MY.sumPct, 2) + "%"} text={fmt(100 * SHARE.pct, 1) + "%"} pct={100 * SHARE.pct} color="#059669" />
            <p className="mt-1">O mesmo erro de 25 pesa <b>{fmt(100 * SHARE.sq, 1)}%</b> do RMSE de Y, mas só <b>{fmt(100 * SHARE.pct, 1)}%</b> do MAPE. Em comparação com um erro de 5:</p>
            <ul className="list-disc ml-5">
              <li>no |erro| ele é <b>{fmt(SHARE.ratioAbs, 0)}×</b> maior (25 contra 5);</li>
              <li>no erro² ele é <b>{fmt(SHARE.ratioSq, 0)}×</b> maior (625 contra 25): <b>amplifica</b>;</li>
              <li>no erro percentual ele é só <b>{fmt(SHARE.ratioPct, 2)}×</b> maior ({fmt(MY.pct[3], 2)}% contra {fmt(MY.pct[0], 0)}%): <b>dilui</b>, porque 25 unidades são {fmt(MY.pct[3], 1)}% de um real de {REAL[3]}.</li>
            </ul>
            <p className="mt-1">E o MAPE pune mais o X em outro lugar: o erro de 10 no produto 3 (real {REAL[2]}) vale {fmt(MX.pct[2], 0)}%, o maior percentual de X.</p>
            <p className="mt-1"><b>Veredito: {V4 ? "VERDADEIRA (V)" : "FALSA (F)"}</b>: o fato e a explicação estão certos.</p>
          </Reveal>
          <Box kind="warn">"dilui" não é "ignora": o erro de 25 continua sendo o <b>maior erro percentual de Y</b> ({fmt(MY.pct[3], 2)}%). Ele só pesa menos do que pesaria em valor absoluto ou ao quadrado.</Box>
          <Box kind="conn">por isso o professor recomenda <b>reportar as quatro métricas juntas</b> (Aula 15): o RMSE denuncia erros grandes isolados; o MAPE mostra a gravidade relativa à escala.</Box>
        </div>
      ),
    },
    {
      title: "A letra: eliminar alternativas com a sequência V/F",
      body: (
        <div>
          <p className="text-sm mb-2">Veredito das afirmações (passos 5 a 8): <b>{TRUTH.split("").join(" ")}</b>. Aplico uma de cada vez e vejo quais alternativas sobram:</p>
          <SimpleTable small columns={[{ key: "a", label: "Alternativa" }, { key: "s", label: "Sequência" }, { key: "k1", label: "1ª (V)" }, { key: "k2", label: "2ª (F)" }, { key: "k3", label: "3ª (V)" }, { key: "k4", label: "4ª (V)" }]}
            rows={Object.keys(ALTS).map((L) => {
              const row = { a: L, s: ALTS[L].split("").join(" ") };
              [0, 1, 2, 3].forEach((k) => { const ok = ALTS[L][k] === TRUTH[k]; row["k" + (k + 1)] = ok ? "confere" : "diverge"; });
              return row;
            })} />
          <ol className="text-sm list-decimal ml-5 space-y-1">
            <li>Afirmação 1 = {TRUTH[0]}: ficam <b>{STAGES[0].join(", ")}</b> (saem C e D, que começam com F).</li>
            <li>Afirmação 2 = {TRUTH[1]}: ficam <b>{STAGES[1].join(", ")}</b> (sai A, que tem V na 2ª).</li>
            <li>Afirmação 3 = {TRUTH[2]}: {STAGES[2].length === 1 ? "sobra só " : "ficam "}<b>{STAGES[2].join(", ")}</b> (sai E, que tem F na 3ª).</li>
            <li>Afirmação 4 = {TRUTH[3]}: confirma <b>{STAGES[3].join(", ")}</b>.</li>
          </ol>
          <Reveal label="Mostrar a alternativa">
            <p>Sequência V F V V → alternativa <b>{LETRA.join("")}</b>.</p>
          </Reveal>
          <Box kind="warn">as afirmações 1 e 2 deixam <b>{STAGES[1].join(" e ")}</b>; só a <b>3</b> desempata. Por isso a conta do MAPE não pode ser pulada para "chutar" a letra.</Box>
        </div>
      ),
    },
    {
      title: "E se mudasse? Teste você mesmo",
      body: (
        <div>
          <p className="text-sm mb-1">A divergência da afirmação 4 depende do tamanho do erro de Y no produto 4. Mexa nele:</p>
          <WhatIf />
          <p className="text-sm font-semibold mt-2">De onde saem os limites (derivação<Origin>(complemento)</Origin>)</p>
          <ul className="text-sm list-disc ml-5 space-y-1">
            <li><b>RMSE de Y &lt; RMSE de X</b> ⇔ soma dos erro² de Y &lt; {MX.sumSq}. Os três primeiros produtos de Y somam {MY.sq[0] + MY.sq[1] + MY.sq[2]}; então e² &lt; {MX.sumSq} − {MY.sq[0] + MY.sq[1] + MY.sq[2]} = {MX.sumSq - (MY.sq[0] + MY.sq[1] + MY.sq[2])}, ou seja, e &lt; √{MX.sumSq - (MY.sq[0] + MY.sq[1] + MY.sq[2])} ≈ <b>{fmt(E_RMSE, 2)}</b>.</li>
            <li><b>MAPE de Y &lt; MAPE de X</b> ⇔ ({fmt(SUM3_PCT, 1)} + e ÷ {REAL[3]} × 100) ÷ 4 &lt; {fmt(MX.mape, 0)}, ou seja, e &lt; <b>{fmt(E_MAPE, 2)}</b>.</li>
          </ul>
          <p className="text-sm mt-2">Logo, só há divergência (X melhor no RMSE e Y melhor no MAPE) para e entre ≈ <b>{fmt(E_RMSE, 1)}</b> e <b>{fmt(E_MAPE, 2)}</b>. A prova escolheu e = <b>{MY.abs[3]}</b> para cair nessa janela. Com e = 10, por exemplo, Y vence nas três métricas e a afirmação 4 deixaria de existir.</p>
          <Box kind="conn">moral: "RMSE e MAPE discordam" não é uma lei; acontece quando o erro grande cai num produto de valor alto, que o MAPE dilui e o RMSE amplifica.</Box>
        </div>
      ),
    },
    {
      title: "Interpretação: qual modelo escolher?",
      body: (
        <div>
          <SimpleTable small columns={[{ key: "m", label: "Métrica" }, { key: "x", label: "Modelo X" }, { key: "y", label: "Modelo Y" }, { key: "w", label: "Melhor" }]} rows={[
            { m: "MAE", x: fmt(MX.mae, 2), y: fmt(MY.mae, 2), w: winner(MX.mae, MY.mae) },
            { m: "RMSE", x: fmt(MX.rmse, 2), y: fmt(MY.rmse, 2), w: winner(MX.rmse, MY.rmse) },
            { m: "MAPE (%)", x: fmt(MX.mape, 2), y: fmt(MY.mape, 2), w: winner(MX.mape, MY.mape) },
          ]} />
          <ul className="text-sm list-disc ml-5 space-y-1">
            <li><b>Erro total igual:</b> os dois erram {MX.sumAbs} unidades (MAE = {fmt(MX.mae, 0)}). A diferença está na <b>forma</b> dos erros.</li>
            <li><b>X tem erros mais uniformes</b> ({MX.abs.join(", ")}); <b>Y concentra o erro num produto</b> ({MY.abs.join(", ")}). Medida: RMSE − MAE vale {fmt(MX.rmse - MX.mae, 2)} em X e {fmt(MY.rmse - MY.mae, 2)} em Y; quanto maior a diferença, mais heterogêneos os erros (Aula 15).</li>
            <li><b>Se um erro grande é muito pior do que vários pequenos</b> (por exemplo, errar 25 unidades num produto de alto giro causa ruptura de estoque), prefira <b>X</b> (menor RMSE).</li>
            <li><b>Se importa o erro relativo à escala de cada produto</b> (comparar produtos de volumes diferentes), prefira <b>Y</b> (menor MAPE).</li>
          </ul>
          <Box kind="conn">a recomendação do professor (Aula 15) é <b>reportar as quatro métricas juntas</b> e decidir pelo custo do erro no problema, não por uma métrica isolada.</Box>
          <Box kind="extra">o critério de custo acima é julgamento de modelagem, não está no slide. E são só 4 produtos: o produto 4 sozinho responde por {fmt(100 * SHARE.sq, 0)}% do erro² de Y; não generalize a escolha com uma amostra tão pequena.</Box>
        </div>
      ),
    },
    {
      title: "Modelo de resposta para copiar o formato na prova",
      body: (
        <div className="text-sm space-y-2">
          <p><b>1) V.</b> MAE X = ({absTxt(MX, PRED.X)}) ÷ 4 = ({plus(MX.abs)}) ÷ 4 = {MX.sumAbs} ÷ 4 = {fmt(MX.mae, 0)}. MAE Y = ({absTxt(MY, PRED.Y)}) ÷ 4 = ({plus(MY.abs)}) ÷ 4 = {MY.sumAbs} ÷ 4 = {fmt(MY.mae, 0)}. Iguais.</p>
          <p><b>2) F.</b> MSE X = ({plus(MX.abs.map((a) => a + "²"))}) ÷ 4 = {MX.sumSq} ÷ 4 = {fmt(MX.mse, 0)} → RMSE = √{fmt(MX.mse, 0)} ≈ {fmt(MX.rmse, 2)}. MSE Y = ({plus(MY.abs.map((a) => a + "²"))}) ÷ 4 = {MY.sumSq} ÷ 4 = {fmt(MY.mse, 0)} → RMSE = √{fmt(MY.mse, 0)} ≈ {fmt(MY.rmse, 2)}. O RMSE de Y é <b>maior</b>. Y erra menos em {Y_MENOR} dos {REAL.length} produtos, mas o erro 25 elevado ao quadrado ({MY.sq[3]}) pesa mais que a economia nos outros ({SAVE3}).</p>
          <p><b>3) V.</b> MAPE X = ({REAL.map((y, i) => MX.abs[i] + "/" + y).join(" + ")}) ÷ 4 × 100% = ({MX.abs.map((a, i) => fmt(a / REAL[i], 2)).join(" + ")}) ÷ 4 × 100% = {fmt(MX.mape, 0)}%. MAPE Y = ({REAL.map((y, i) => MY.abs[i] + "/" + y).join(" + ")}) ÷ 4 × 100% = {fmt(MY.mape, 2)}% ≈ {fmt(MY.mape, 1)}%.</p>
          <p><b>4) V.</b> RMSE: X ({fmt(MX.rmse, 2)}) &lt; Y ({fmt(MY.rmse, 2)}), então X é melhor. MAPE: Y ({fmt(MY.mape, 2)}%) &lt; X ({fmt(MX.mape, 0)}%), então Y é melhor. O erro de 25 de Y é {MY.sq[3]} de {MY.sumSq} ({fmt(100 * SHARE.sq, 0)}%) do erro² mas só {fmt(MY.pct[3], 2)} de {fmt(MY.sumPct, 2)} ({fmt(100 * SHARE.pct, 0)}%) do erro percentual, porque 25 é pequeno perto do real {REAL[3]}.</p>
          <p><b>Sequência:</b> {TRUTH.split("").join(" ")} → alternativa <b>{LETRA.join("")}</b>.</p>
          <Box kind="extra">os valores conferem com o script de verificação (frações exatas): MAPE de Y = {fStr(MY.mapeFr)} %; MSE de X = {fStr(MX.mseFr)} e de Y = {fStr(MY.mseFr)}. A letra B é a indicada como correta na transcrição da prova.</Box>
        </div>
      ),
    },
  ];
  return <LessonShell title="Gabarito animado — AV1 Parte 2 · Questão 1" subtitle="Regressão: MAE, RMSE e MAPE de dois modelos (2,0 pontos; V/F com o cálculo de cada afirmativa)" steps={steps} />;
}

ReactDOM.createRoot(document.getElementById('root')).render(<Gabarito />);
