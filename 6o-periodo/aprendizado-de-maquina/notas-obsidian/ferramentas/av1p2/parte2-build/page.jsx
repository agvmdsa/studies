
const { useState, useEffect, useMemo } = React;

// ---------- formatação (pt-BR) ----------
const fmt = (v, d = 2) => {
  if (v === null || v === undefined || !isFinite(v)) return "?";
  const r = Math.round(v * Math.pow(10, d)) / Math.pow(10, d);
  return String(r).replace("-", "−").replace(".", ",");
};
const fx = (v, d = 3) => {
  if (v === null || v === undefined || !isFinite(v)) return "?";
  const r = Math.round(v * Math.pow(10, d)) / Math.pow(10, d);
  return r.toFixed(d).replace("-", "−").replace(".", ",");
};

// ==CALC-START==  (cálculos puros: nada daqui depende de React; conferido em Node contra Python com frações exatas)
const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) { const t = a % b; a = b; b = t; } return a || 1; };
const Fr = (n, d = 1) => { if (d < 0) { n = -n; d = -d; } const g = gcd(n, d); return { n: n / g, d: d / g }; };
const frAdd = (a, b) => Fr(a.n * b.d + b.n * a.d, a.d * b.d);
const frMul = (a, b) => Fr(a.n * b.n, a.d * b.d);
const frDiv = (a, b) => Fr(a.n * b.d, a.d * b.n);
const frNum = (a) => a.n / a.d;
const frStr = (a) => (a.d === 1 ? String(a.n) : a.n + "/" + a.d);
const sum = (a) => a.reduce((s, x) => s + x, 0);
const vf = (b) => (b ? "V" : "F");

// dados do enunciado (tabela do RMSE)
const MODELS = [
  { id: "knn", name: "KNN (k=5)", short: "KNN (k=5)", train: 650, test: 780 },
  { id: "tree", name: "Árvore de decisão (sem limite de profundidade)", short: "Árvore sem limite", train: 0, test: 900 },
  { id: "rf", name: "Random Forest (100 árvores)", short: "Random Forest (100)", train: 280, test: 600 },
];
// alternativas impressas na prova; a E saiu com um "E" no último lugar (erro de digitação da prova)
const OPTS = { A: "FFVV", B: "VFFV", C: "FVFV", D: "VVFF", E: "FVV?" };

function calcAll(testOfTree) {
  const models = MODELS.map((m) => {
    const test = m.id === "tree" && testOfTree !== undefined ? testOfTree : m.test;
    return { ...m, test, gap: test - m.train, ratio: m.train === 0 ? null : Fr(test, m.train) };
  });
  const pick = (k, better) => models.reduce((a, b) => (better(b[k], a[k]) ? b : a));
  const bestTrain = pick("train", (x, y) => x < y), bestTest = pick("test", (x, y) => x < y), worstTest = pick("test", (x, y) => x > y);
  const AF1 = bestTest.id === "tree";                          // afirmação 1: "a árvore é a melhor opção"

  // afirmação 2: vazamento
  const before = 600, after = 40;
  const drop = Fr(before - after, before);                     // queda do RMSE de teste
  const leak = true;                                           // cnt = casual + registered (enunciado da Atividade 07)
  const AF2 = !leak;                                           // "é boa prática" só seria V se não houvesse vazamento
  const ex = { casual: 12, registered: 38, cnt: 12 + 38 };     // exemplo ilustrativo (números nossos)

  // afirmação 3: hold-out aleatório x temporal (exemplo ilustrativo de 10 dias; a divisão é escolhida por nós)
  const N = 10, all = Array.from({ length: N }, (_, i) => i + 1);
  const info = (test) => {
    const tr = all.filter((d) => !test.includes(d));
    const adj = test.map((d) => [d - 1, d + 1].filter((x) => tr.includes(x)).length);
    const fut = test.map((d) => tr.filter((x) => x > d).length);
    return { test, train: tr, adj, adjTotal: sum(adj), fut, futTotal: sum(fut) };
  };
  const R = info([3, 6, 7]), T = info([8, 9, 10]);
  const AF3 = R.futTotal > 0 && T.futTotal === 0 && R.adjTotal >= T.adjTotal;
  // TimeSeriesSplit(n_splits=5) em 12 dias: test_size = N // (n_splits + 1)   (regra documentada do sklearn: complemento)
  const tsN = 12, tsK = 5, tsTest = Math.floor(tsN / (tsK + 1)), folds = [];
  for (let s = tsN - tsK * tsTest; s < tsN; s += tsTest) folds.push({ train: [1, s], test: [s + 1, s + tsTest] });

  // afirmação 4: MAPE com valores reais pequenos
  const small = { y: 1, p: 3 }, big = { y: 100, p: 102 };
  small.ae = Math.abs(small.y - small.p); small.ape = Fr(small.ae, small.y);
  big.ae = Math.abs(big.y - big.p); big.ape = Fr(big.ae, big.y);
  const set4 = [{ y: 1, p: 3 }, { y: 2, p: 4 }, { y: 120, p: 118 }, { y: 200, p: 198 }].map((r) => ({ ...r, ae: Math.abs(r.y - r.p), ape: Fr(Math.abs(r.y - r.p), r.y) }));
  const mae4 = Fr(sum(set4.map((r) => r.ae)), 4);
  const mse4 = Fr(sum(set4.map((r) => r.ae * r.ae)), 4), rmse4 = Math.sqrt(frNum(mse4));
  const mapeAll = frDiv(set4.map((r) => r.ape).reduce(frAdd, Fr(0)), Fr(4));
  const mapeBig = frDiv(set4.slice(2).map((r) => r.ape).reduce(frAdd, Fr(0)), Fr(2));
  const AF4 = frNum(small.ape) > 10 * frNum(big.ape) && frNum(mapeAll) > 10 * frNum(mapeBig);

  const SEQ = vf(AF1) + vf(AF2) + vf(AF3) + vf(AF4);
  const LETRA = Object.keys(OPTS).filter((k) => OPTS[k] === SEQ)[0] || null;
  return { models, bestTrain: bestTrain.id, bestTest: bestTest.id, worstTest: worstTest.id, AF1, AF2, AF3, AF4, before, after, drop, ex,
    R, T, folds, tsN, tsK, tsTest, small, big, set4, mae4, mse4, rmse4, mapeAll, mapeBig, SEQ, LETRA };
}
// ==CALC-END==

// ---------- componentes de layout ----------
function Stepper({ step, setStep, total, playing, setPlaying }) {
  return (
    <div className="flex items-center justify-between mt-6 gap-2">
      <button onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0}
        className="px-4 py-2 rounded bg-neutral-200 text-neutral-800 font-semibold disabled:opacity-40 disabled:cursor-not-allowed hover:bg-neutral-300">← Anterior</button>
      <div className="flex items-center gap-3 flex-wrap justify-center">
        <div className="flex gap-1.5 flex-wrap justify-center max-w-xs">
          {Array.from({ length: total }).map((_, i) => (
            <button key={i} onClick={() => setStep(i)} title={"Passo " + (i + 1)} className={"w-2.5 h-2.5 rounded-full " + (i === step ? "bg-indigo-700" : "bg-neutral-300 hover:bg-neutral-400")}></button>
          ))}
        </div>
        {setPlaying && <button onClick={() => setPlaying(!playing)} className="px-3 py-1 rounded bg-neutral-200 text-xs font-semibold hover:bg-neutral-300">{playing ? "❚❚ Pausar" : "▶ Tocar"}</button>}
      </div>
      <button onClick={() => setStep((s) => Math.min(total - 1, s + 1))} disabled={step === total - 1}
        className="px-4 py-2 rounded bg-indigo-700 text-white font-semibold disabled:opacity-40 disabled:cursor-not-allowed hover:bg-indigo-800">Próximo →</button>
    </div>
  );
}

const BOX_STYLES = {
  def: ["border-emerald-500 bg-emerald-50", "Definição"],
  warn: ["border-red-500 bg-red-50", "Pegadinha"],
  conn: ["border-blue-500 bg-blue-50", "Conexão"],
  formula: ["border-amber-500 bg-amber-50", "Fórmula"],
  compl: ["border-neutral-400 bg-neutral-100", "(complemento)"],
};
function Box({ kind, label, children }) {
  const [cls, defaultLabel] = BOX_STYLES[kind];
  return (<div className={"border-l-4 p-3 rounded text-sm my-2 " + cls}><b>{label || defaultLabel}:</b> {children}</div>);
}
function Eq({ children }) {
  return <p className="font-mono text-[13px] bg-white border border-neutral-200 rounded px-2 py-1 my-1 overflow-x-auto">{children}</p>;
}
function SimpleTable({ columns, rows, highlightRow = -1 }) {
  return (
    <div className="overflow-x-auto"><table className="w-full text-sm border-collapse my-2">
      <thead><tr className="bg-neutral-800 text-white">{columns.map((c, i) => <th key={i} className="px-2 py-1.5 text-left">{c.label}</th>)}</tr></thead>
      <tbody>{rows.map((r, i) => (
        <tr key={i} className={"border-b border-neutral-200 align-top " + (i === highlightRow ? "bg-amber-100" : "")}>
          {columns.map((c, j) => <td key={j} className="px-2 py-1.5">{r[c.key]}</td>)}
        </tr>))}</tbody>
    </table></div>
  );
}

// tabela "fórmula → de onde pegar cada termo" com etiqueta de origem
const FONTE_STYLE = {
  slide: ["bg-violet-100 text-violet-900", "SLIDE"],
  ativ: ["bg-pink-100 text-pink-900", "ATIVIDADE 07"],
  tab: ["bg-blue-100 text-blue-900", "ENUNCIADO"],
  ant: ["bg-amber-100 text-amber-900", "JÁ CALCULADO"],
  agora: ["bg-emerald-100 text-emerald-900", "AGORA"],
  compl: ["bg-neutral-200 text-neutral-700", "COMPLEMENTO"],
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
      <p className="text-xs text-neutral-500">Roxo = dito nos slides · rosa = enunciado da Atividade 07 do professor · azul = dado do enunciado da prova · âmbar = calculado em passo anterior · verde = sai da conta deste passo · cinza = complemento (não está no slide).</p>
    </div>
  );
}

function Reveal({ label = "Mostrar o resultado", children }) {
  const [open, setOpen] = useState(false);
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
    if (!playing) return undefined;
    const t = setInterval(() => setStep((s) => { if (s >= steps.length - 1) { setPlaying(false); return s; } return s + 1; }), 3500);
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
      <p className="text-xs text-neutral-400 mt-3 text-center">Dica: use as setas ← → do teclado, clique nas bolinhas ou ▶ Tocar.</p>
      {after}
    </div>
  );
}

// ---------- gráfico de barras: RMSE de treino x teste ----------
function RmseBars({ models, bestTestId }) {
  const W = 640, H = 270, pad = 44, max = 1000, bw = 50;
  const y = (v) => H - 44 - (v / max) * (H - 80);
  return (
    <div className="overflow-x-auto"><svg viewBox={"0 0 " + W + " " + H} width={W} style={{ maxWidth: "100%" }} className="bg-white border border-neutral-200 rounded my-2">
      {[0, 250, 500, 750, 1000].map((t) => (
        <g key={t}><line x1={pad} x2={W - 10} y1={y(t)} y2={y(t)} stroke="#e5e7eb" /><text x={pad - 5} y={y(t) + 3} textAnchor="end" fontSize="10" fill="#64748b">{t}</text></g>
      ))}
      {models.map((m, i) => {
        const cx = pad + 105 + i * 190;
        return (
          <g key={m.id}>
            <rect x={cx - bw - 3} y={y(m.train)} width={bw} height={Math.max(y(0) - y(m.train), 1)} fill="#3b82f6" />
            <rect x={cx + 3} y={y(m.test)} width={bw} height={y(0) - y(m.test)} fill="#ef4444" stroke={m.id === bestTestId ? "#047857" : "none"} strokeWidth="3" />
            <text x={cx - bw / 2 - 3} y={y(m.train) - 4} textAnchor="middle" fontSize="11" fontWeight="700" fill="#1e3a8a">{m.train}</text>
            <text x={cx + bw / 2 + 3} y={y(m.test) - 4} textAnchor="middle" fontSize="11" fontWeight="700" fill="#7f1d1d">{m.test}</text>
            <text x={cx} y={H - 24} textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#0f172a">{m.short}</text>
          </g>
        );
      })}
      <rect x={W - 215} y="8" width="10" height="10" fill="#3b82f6" /><text x={W - 200} y="17" fontSize="11" fill="#334155">RMSE de treino</text>
      <rect x={W - 110} y="8" width="10" height="10" fill="#ef4444" /><text x={W - 95} y="17" fontSize="11" fill="#334155">RMSE de teste</text>
      <text x={pad} y={H - 6} fontSize="10" fill="#047857">contorno verde = menor RMSE de teste</text>
    </svg></div>
  );
}

// ===================== PÁGINA: gabarito-av1p2-q2 (AV1 Parte 2, Questão 2: Bike Sharing) =====================
const pct = (fr, d = 2) => fx(frNum(fr) * 100, d) + "%";
const seqTxt = (s) => s.split("").join("-");

function makeSteps() {
  const K = calcAll();
  const M = Object.fromEntries(K.models.map((m) => [m.id, m]));
  const KNN = M.knn, TREE = M.tree, RF = M.rf;
  const H = calcAll(500);                                     // "e se": árvore com RMSE de teste 500 (hipótese nossa)
  const trainHit = (m) => m.train;

  const statements = [
    "A árvore é a melhor opção, pois zera o RMSE de treino, enquanto a RF erra 280 bicicletas/dia mesmo nos dados que já viu.",
    "Um colega mantém casual e registered como atributos de entrada e viu o RMSE de teste cair de 600 para 40. Como essas variáveis são medidas no próprio dia, isso é uma boa prática de modelagem.",
    "Como os dados são uma série diária, um hold-out com divisão aleatória coloca dias vizinhos (parecidos) no treino e no teste, o que tende a deixar o RMSE de teste otimista em relação a prever dias futuros.",
    "Na versão horária do dataset, há horas com apenas 1 ou 2 aluguéis. Nesses casos, o MAPE tende a ficar inflado, pois pequenos erros absolutos viram grandes erros percentuais, o que o torna menos adequado que o MAE ou o RMSE para esses dados.",
  ];
  const verdictBox = (i, ok, text) => (
    <Reveal label={"Mostrar o veredito da afirmação " + (i + 1)}>
      <p><b>Afirmação {i + 1}: {ok ? "VERDADEIRA (V)" : "FALSA (F)"}.</b> {text}</p>
    </Reveal>
  );

  const steps = [
    { title: "Enunciado (transcrito das fotos da prova)", body: (<div>
      <p className="text-sm mb-2"><b>Q2 (1,0 pt).</b> Prever os aluguéis diários de bicicletas (<code>cnt</code>) com o <b>Bike Sharing Dataset</b> (2 anos de dados). Três modelos foram avaliados:</p>
      <SimpleTable columns={[{ label: "Modelo", key: "m" }, { label: "RMSE Treino", key: "a" }, { label: "RMSE Teste", key: "b" }]} rows={K.models.map((m) => ({ m: m.name, a: m.train, b: m.test }))} />
      <p className="text-sm mb-1">Julgue as afirmações:</p>
      <ul className="text-sm space-y-1.5 my-2">
        {statements.map((s, i) => <li key={i}><b>{i + 1}.</b> {s}</li>)}
      </ul>
      <p className="text-sm">Alternativas: <b>A)</b> F-F-V-V · <b>B)</b> V-F-F-V · <b>C)</b> F-V-F-V · <b>D)</b> V-V-F-F · <b>E)</b> F-V-V-E (impresso assim).</p>
      <Box kind="warn" label="Erro de digitação da prova">A alternativa E saiu impressa como "F-V-V-E", com a letra E no lugar do último V/F. Ela não pode ser avaliada como sequência; de todo modo, ela já começa com F-V e a afirmação 2 é F (veja adiante), então estaria eliminada.</Box>
      <Box kind="compl" label="Transcrição">O texto vem da transcrição feita das fotos (cabeçalho resumido). A frase de instrução ("indique o cálculo que justifica cada afirmativa") aparece na Q1 desta prova; no padrão do professor, a justificativa com cálculo vale em toda questão V/F. A transcrição <b>não informa qual é a letra correta da Q2</b>.</Box>
    </div>) },

    { title: "O que a questão pede (em português simples)", body: (<div>
      <p className="mb-2">São quatro afirmações, e cada uma testa uma ideia diferente. Para cada uma você diz V ou F <b>e mostra o motivo, com número quando houver</b>; no fim, junta as quatro respostas e acha a letra.</p>
      <SimpleTable columns={[{ label: "Afirmação", key: "a" }, { label: "Tema", key: "t" }, { label: "Pergunta escondida", key: "p" }]} rows={[
        { a: "1", t: "Comparar modelos (treino x teste)", p: "Qual é o critério para dizer que um modelo é o melhor?" },
        { a: "2", t: "Vazamento de dados", p: "O modelo pode usar essa coluna na hora de prever de verdade?" },
        { a: "3", t: "Validação em série temporal", p: "Dividir ao acaso respeita a ordem do tempo?" },
        { a: "4", t: "Limite do MAPE", p: "O que acontece com o erro percentual quando o valor real é pequeno?" },
      ]} />
      <Box kind="warn" label="Onde se perde nota">Neste curso o professor já escreveu "Não demonstrado como chegou a esta resposta!" em prova. Acertar a letra sem mostrar a conta não vale. Para cada afirmação escreva o número que a decide (um gap, uma soma, um percentual).</Box>
      <Box kind="warn" label="Padrão das afirmações">Quase todas misturam <b>um fato verdadeiro</b> com <b>uma conclusão errada</b> (note o "pois" e o "como... isso é uma boa prática"). Separe o fato da conclusão e julgue a conclusão.</Box>
    </div>) },

    { title: "De onde vem cada valor", body: (<Fonte formulas={[
      "RMSE = √[ (1/n) · Σ (yᵢ − ŷᵢ)² ]        (mesma unidade do alvo: bicicletas/dia)",
      "Gap = RMSE de teste − RMSE de treino        Critério de escolha: menor RMSE de TESTE",
      "Erro percentual de um ponto = |y − ŷ| / |y| × 100%        MAPE = média desses erros",
    ]} rows={[
      ["RMSE treino de cada modelo", "650 · 0 · 280", "tab", "coluna 'RMSE Treino' da tabela do enunciado"],
      ["RMSE teste de cada modelo", "780 · 900 · 600", "tab", "coluna 'RMSE Teste' da tabela do enunciado"],
      ["Gap", "130 · 900 · 320", "agora", "teste − treino, calculado no passo 4"],
      ["Erro de treino ≠ erro real", "regra", "slide", "Aula 04, slide 2: um modelo bom no treino nem sempre funciona na prática"],
      ["cnt = casual + registered", "identidade", "ativ", "enunciado da Atividade 07: as duas colunas 'compõem diretamente' o alvo e não podem ser entradas"],
      ["Regra de ouro temporal", "treino no passado, teste no futuro", "slide", "Aula 04, slide 24; hold-out temporal (25) e TimeSeriesSplit (26 e 27)"],
      ["Fórmula do MAPE", "média de |y − ŷ| / |y|", "slide", "Aula 15, slide do MAPE (nota 15)"],
      ["MAPE quebra perto de zero", "divisão por y", "compl", "a nota 15 registra que isso não aparecia no slide; a prova cobrou"],
    ]} />) },

    { title: "Os números dos três modelos: treino, teste, gap e razão", body: (<div>
      <RmseBars models={K.models} bestTestId={K.bestTest} />
      <SimpleTable columns={[{ label: "Modelo", key: "m" }, { label: "Treino", key: "a" }, { label: "Teste", key: "b" }, { label: "Gap = teste − treino", key: "g" }, { label: "Razão teste ÷ treino", key: "r" }]} rows={K.models.map((m) => ({
        m: m.short, a: m.train, b: <b>{m.test}</b>, g: m.test + " − " + m.train + " = " + m.gap,
        r: m.ratio ? m.test + "/" + m.train + " = " + frStr(m.ratio) + " ≈ " + fmt(frNum(m.ratio), 2) : "indefinida (" + m.test + " ÷ 0)",
      }))} highlightRow={K.models.findIndex((m) => m.id === K.bestTest)} />
      <p className="text-sm">Ordem pelo <b>RMSE de teste</b> (menor é melhor): <b>{[...K.models].sort((a, b) => a.test - b.test).map((m) => m.short + " (" + m.test + ")").join(" < ")}</b>.</p>
      <Box kind="warn" label="Pegadinha">O gap maior <b>não</b> significa modelo pior. A Random Forest tem gap {RF.gap}, maior que o do KNN ({KNN.gap}), e mesmo assim erra menos nos dados novos ({RF.test} contra {KNN.test}). O gap serve para <b>diagnosticar</b> overfitting; quem <b>decide</b> o melhor modelo é o RMSE de teste.</Box>
      <Reveal label="Mostrar as contas do gap e da razão">
        <Eq>{"KNN:    " + KNN.test + " − " + KNN.train + " = " + KNN.gap + "      razão " + KNN.test + "/" + KNN.train + " = " + frStr(KNN.ratio)}</Eq>
        <Eq>{"Árvore: " + TREE.test + " − " + TREE.train + " = " + TREE.gap + "      razão " + TREE.test + "/0 = indefinida"}</Eq>
        <Eq>{"RF:     " + RF.test + " − " + RF.train + " = " + RF.gap + "      razão " + RF.test + "/" + RF.train + " = " + frStr(RF.ratio)}</Eq>
      </Reveal>
    </div>) },

    { title: "Afirmação 1: a árvore é a melhor porque zera o RMSE de treino?", body: (<div>
      <Box kind="conn" label="A afirmação">{statements[0]}</Box>
      <p className="text-sm mb-2"><b>Separe o fato da conclusão.</b></p>
      <SimpleTable columns={[{ label: "Parte da frase", key: "p" }, { label: "Confere?", key: "c" }, { label: "Número", key: "n" }]} rows={[
        { p: "A árvore zera o RMSE de treino", c: "Sim (fato)", n: "treino da árvore = " + TREE.train },
        { p: "A RF erra 280 nos dados que já viu", c: "Sim (fato)", n: "treino da RF = " + RF.train },
        { p: "Logo a árvore é a melhor opção", c: <b className="text-red-700">Não (conclusão)</b>, n: "teste: árvore " + TREE.test + " contra RF " + RF.test },
      ]} />
      <p className="text-sm mb-1"><b>Por quê.</b> Erro de treino zero em uma árvore <b>sem limite de profundidade</b> é sinal de que ela <b>decorou</b> os exemplos (cada folha guarda um caso). O que importa é o desempenho em dados <b>novos</b>, e ali a árvore é a pior das três ({TREE.test}), com gap de {TREE.gap}. A Random Forest faz a média de muitas árvores e reduz essa variância; por isso erra algo no treino ({RF.train}), mas tem o <b>menor RMSE de teste</b> ({RF.test}).</p>
      <Eq>{"melhor no treino = " + K.models.find((m) => m.id === K.bestTrain).short + " (" + TREE.train + ")     melhor no teste = " + K.models.find((m) => m.id === K.bestTest).short + " (" + RF.test + ")     pior no teste = " + K.models.find((m) => m.id === K.worstTest).short + " (" + TREE.test + ")"}</Eq>
      <Box kind="compl" label="Ligação com a Aula 14">A queda de variância pela média de árvores é a ideia do Bagging/Random Forest (nota 14 e lição de viés e variância). O fato de a árvore sem limite zerar o treino é a forma clássica de overfitting.</Box>
      {verdictBox(0, K.AF1, "A árvore tem o melhor RMSE de treino (0) e o pior de teste (900). O critério correto é o menor RMSE de teste, que é o da Random Forest (600). A conclusão da frase está errada.")}
    </div>) },

    { title: "Afirmação 2: manter casual e registered como entradas", body: (<div>
      <Box kind="conn" label="A afirmação">{statements[1]}</Box>
      <p className="text-sm mb-2"><b>Passo 1: o que são casual e registered?</b> No Bike Sharing Dataset, <code>cnt</code> (o alvo) é a soma dos aluguéis de usuários casuais e registrados. O próprio enunciado da Atividade 07 do professor manda <b>não</b> usar essas colunas como entrada, porque elas compõem diretamente o alvo.</p>
      <Eq>{"cnt = casual + registered      exemplo ilustrativo: " + K.ex.casual + " + " + K.ex.registered + " = " + K.ex.cnt}</Eq>
      <p className="text-sm mb-2"><b>Passo 2: o que isso faz com o modelo.</b> Se as duas colunas entram como atributos, o modelo só precisa aprender uma <b>soma</b> para "prever" o alvo. Isso é <b>vazamento de informação</b>: a resposta está escrita nas entradas, só de outro jeito.</p>
      <Eq>{"queda do RMSE de teste = (" + K.before + " − " + K.after + ") / " + K.before + " = " + frStr(K.drop) + " ≈ " + pct(K.drop, 1)}</Eq>
      <p className="text-sm mb-2">Uma melhora de {pct(K.drop, 1)} só por incluir duas colunas não é "modelo melhor": é <b>desempenho artificialmente alto</b>, a mesma assinatura do vazamento descrita no slide 19 da Aula 04 (RMSE 40 contra 600).</p>
      <p className="text-sm mb-2"><b>Passo 3: a justificativa da frase.</b> "São medidas no próprio dia" é justamente o problema, não a defesa. Na hora de prever o dia, você ainda <b>não tem</b> quantos aluguéis casuais e registrados houve: eles só são conhecidos depois que o dia acontece, junto com o alvo. Um modelo que depende delas não funciona em produção.</p>
      <Box kind="compl" label="(complemento)">Vazamento do <i>alvo</i> pelas entradas (target leakage) é um tipo de vazamento; os exemplos do slide 19 são de outro tipo (normalizar antes de dividir, ajustar com o teste). O conceito geral (informação indevida inflando o desempenho) é o mesmo.</Box>
      {verdictBox(1, K.AF2, "casual + registered = cnt: manter essas colunas é vazamento, e o RMSE de 40 é artificial. A frase conclui o contrário do correto.")}
    </div>) },

    { title: "Afirmação 3: hold-out aleatório em série temporal", body: (<div>
      <Box kind="conn" label="A afirmação">{statements[2]}</Box>
      <p className="text-sm mb-2"><b>Regra de ouro (Aula 04, slide 24):</b> em série temporal, <b>treino no passado, teste no futuro</b>. Dividir ao acaso embaralha os dias e causa vazamento temporal (look-ahead): o modelo aprende com o futuro para prever o passado.</p>
      <p className="text-sm mb-1"><b>Exemplo ilustrativo</b> (10 dias numerados em ordem; as duas divisões foram escolhidas por nós, 7 dias de treino e 3 de teste):</p>
      <SimpleTable columns={[{ label: "Divisão", key: "d" }, { label: "Dias de teste", key: "t" }, { label: "Dias de treino", key: "r" }, { label: "Vizinhos de cada dia de teste que estão no treino", key: "a" }, { label: "Dias de treino POSTERIORES a cada dia de teste", key: "f" }]} rows={[
        { d: "Aleatória", t: K.R.test.join(", "), r: K.R.train.join(", "), a: K.R.test.map((d, i) => "dia " + d + ": " + K.R.adj[i]).join(" · ") + "  (total " + K.R.adjTotal + ")", f: K.R.test.map((d, i) => "dia " + d + ": " + K.R.fut[i]).join(" · ") + "  (total " + K.R.futTotal + ")" },
        { d: "Temporal (corte no tempo)", t: K.T.test.join(", "), r: "1 a 7", a: K.T.test.map((d, i) => "dia " + d + ": " + K.T.adj[i]).join(" · ") + "  (total " + K.T.adjTotal + ")", f: K.T.test.map((d, i) => "dia " + d + ": " + K.T.fut[i]).join(" · ") + "  (total " + K.T.futTotal + ")" },
      ]} />
      <p className="text-sm mb-2">Na divisão aleatória, o teste tem dias <b>colados</b> a dias de treino (vizinhos parecidos) e o treino contém {K.R.futTotal} combinações "dia de treino posterior a um dia de teste", ou seja, o modelo viu o futuro dos dias que vai prever. Na temporal, nenhum dia de treino vem depois de um dia de teste ({K.T.futTotal}). Como o modelo "já viu" dias quase iguais aos de teste, o erro de teste sai <b>menor do que seria ao prever dias realmente futuros</b>: um RMSE de teste <b>otimista</b>.</p>
      <Box kind="compl" label="(complemento)">Que dias vizinhos são parecidos (autocorrelação) é uma ideia da afirmação, não do slide. O slide traz a regra de ouro, o hold-out temporal e o TimeSeriesSplit.</Box>
      {verdictBox(2, K.AF3, "A divisão aleatória mistura passado e futuro e põe dias parecidos dos dois lados; o RMSE de teste fica otimista para prever o futuro. A frase está certa.")}
    </div>) },

    { title: "Como validar certo em série temporal (hold-out temporal e TimeSeriesSplit)", body: (<div>
      <p className="text-sm mb-2">Dois remédios do slide: <b>hold-out temporal</b> (um corte no tempo; não embaralha e não usa <code>random_state</code>, mas ainda é uma divisão só) e <b>TimeSeriesSplit</b> (walk-forward: o treino cresce a cada fold e o teste é sempre o bloco seguinte).</p>
      <p className="text-sm mb-1">Exemplo com {K.tsN} dias e <code>n_splits={K.tsK}</code> (tamanho do teste = {K.tsN} ÷ ({K.tsK} + 1) = {K.tsTest} dias, regra documentada do sklearn):</p>
      <SimpleTable columns={[{ label: "Fold", key: "f" }, { label: "Treino (dias)", key: "t" }, { label: "Teste (dias)", key: "e" }]} rows={K.folds.map((f, i) => ({ f: i + 1, t: "1 a " + f.train[1] + "  (" + f.train[1] + " dias)", e: f.test[0] + " a " + f.test[1] }))} />
      <p className="text-sm">O teste de cada fold é sempre posterior ao seu treino, então não há dado do futuro no treino. A média dos {K.tsK} RMSE e o desvio padrão mostram a estabilidade (como no k-fold).</p>
      <Box kind="compl" label="(complemento)">A tabela de tamanhos (teste = N ÷ (n_splits + 1)) segue a documentação do scikit-learn e não foi verificada online nesta sessão; o slide só mostra o código e a ideia.</Box>
    </div>) },

    { title: "Afirmação 4: MAPE com poucos aluguéis por hora", body: (<div>
      <Box kind="conn" label="A afirmação">{statements[3]}</Box>
      <p className="text-sm mb-2"><b>A conta do MAPE divide pelo valor real.</b> O mesmo erro absoluto vira um percentual enorme quando o valor real é pequeno:</p>
      <SimpleTable columns={[{ label: "Valor real y", key: "y" }, { label: "Previsão ŷ", key: "p" }, { label: "Erro absoluto |y − ŷ|", key: "a" }, { label: "Erro percentual |y − ŷ| / |y|", key: "e" }]} rows={[
        { y: K.small.y, p: K.small.p, a: K.small.ae, e: <b>{K.small.ae + "/" + K.small.y + " = " + pct(K.small.ape, 0)}</b> },
        { y: K.big.y, p: K.big.p, a: K.big.ae, e: <b>{K.big.ae + "/" + K.big.y + " = " + pct(K.big.ape, 0)}</b> },
      ]} />
      <p className="text-sm mb-2">O erro absoluto é o mesmo ({K.small.ae} em ambos), mas o percentual é {frNum(frDiv(K.small.ape, K.big.ape))} vezes maior no ponto de valor real 1. Agora um conjunto com 2 horas de poucos aluguéis e 2 de muitos, todas com erro absoluto 2:</p>
      <SimpleTable columns={[{ label: "Hora", key: "h" }, { label: "y", key: "y" }, { label: "ŷ", key: "p" }, { label: "|y − ŷ|", key: "a" }, { label: "Erro percentual", key: "e" }]} rows={K.set4.map((r, i) => ({ h: i + 1, y: r.y, p: r.p, a: r.ae, e: r.ae + "/" + r.y + " = " + pct(r.ape, 2) }))} />
      <Eq>{"MAE = " + frStr(K.mae4) + "      RMSE = √" + frStr(K.mse4) + " = " + fmt(K.rmse4, 0) + "      MAPE = " + frStr(K.mapeAll) + " ≈ " + pct(K.mapeAll, 2)}</Eq>
      <p className="text-sm mb-2">MAE e RMSE dizem "erro de {frStr(K.mae4)} aluguéis" em qualquer hora, o que é coerente. O MAPE sai em {pct(K.mapeAll, 1)} só por causa das duas primeiras horas; olhando apenas as duas horas de muitos aluguéis ele seria {pct(K.mapeBig, 2)}.</p>
      <Box kind="compl" label="(complemento)">Se algum valor real for 0, a divisão por zero deixa o MAPE indefinido; segundo a nota 15 isso não aparecia no slide, e a prova cobrou o raciocínio. O scikit-learn evita o erro trocando o denominador por um número minúsculo, o que gera um percentual gigantesco (não verificado online nesta sessão).</Box>
      {verdictBox(3, K.AF4, "Erros absolutos pequenos viram percentuais enormes quando o valor real é 1 ou 2, e o MAPE de todo o conjunto fica inflado. MAE e RMSE ficam na escala dos aluguéis e não têm esse problema. A frase está certa.")}
    </div>) },

    { title: "A sequência e a alternativa (por eliminação)", body: (<div>
      <Eq>{"1 = " + vf(K.AF1) + "   2 = " + vf(K.AF2) + "   3 = " + vf(K.AF3) + "   4 = " + vf(K.AF4) + "   →   " + seqTxt(K.SEQ)}</Eq>
      <SimpleTable columns={[{ label: "Alternativa", key: "a" }, { label: "Sequência", key: "s" }, { label: "Confere?", key: "c" }]} rows={Object.keys(OPTS).map((k) => ({
        a: <b>{k}</b>, s: seqTxt(OPTS[k]),
        c: OPTS[k] === K.SEQ ? <b className="text-emerald-700">SIM, alternativa {k}</b> : "não: " + OPTS[k].split("").map((x, i) => (x === "?" ? "o item " + (i + 1) + " saiu impresso como 'E' (não avaliável)" : x !== K.SEQ[i] ? "a afirmação " + (i + 1) + " diverge" : null)).filter(Boolean).join(", "),
      }))} highlightRow={K.LETRA ? Object.keys(OPTS).indexOf(K.LETRA) : -1} />
      <p className="text-sm mb-1"><b>Atalho por eliminação</b> (confira sempre as quatro, mas isto mostra a lógica): a afirmação 1 é F, o que elimina B e D (começam com V); a afirmação 2 é F, o que elimina C e E (segunda letra V). Sobra <b>A</b>.</p>
      <Box kind="def" label="Resposta">Alternativa <b>{K.LETRA}</b> ({seqTxt(K.SEQ)}).</Box>
      <Box kind="warn" label="A conferir">A transcrição das fotos não registra qual letra o professor marcou como correta na Q2. A letra A sai do cálculo acima; vale conferir contra o gabarito do professor.</Box>
    </div>) },

    { title: "As armadilhas desta questão (fato certo, conclusão errada)", body: (<div>
      <SimpleTable columns={[{ label: "#", key: "n" }, { label: "Fato dentro da frase", key: "f" }, { label: "Conclusão da frase", key: "c" }, { label: "Veredito", key: "v" }]} rows={[
        { n: 1, f: "Árvore tem RMSE de treino 0 (certo)", c: "Logo é a melhor (errado: o critério é o teste)", v: <b>{vf(K.AF1)}</b> },
        { n: 2, f: "Variáveis são medidas no próprio dia (certo)", c: "Logo é boa prática (errado: é vazamento)", v: <b>{vf(K.AF2)}</b> },
        { n: 3, f: "Hold-out aleatório mistura dias vizinhos (certo)", c: "RMSE de teste fica otimista (certo)", v: <b>{vf(K.AF3)}</b> },
        { n: 4, f: "Poucos aluguéis por hora (certo)", c: "MAPE fica inflado e é menos adequado (certo)", v: <b>{vf(K.AF4)}</b> },
      ]} />
      <ul className="text-sm list-disc pl-5 space-y-1 mt-2">
        <li><b>"RMSE de treino zero" é alarme, não prêmio.</b> Modelo sem limite de complexidade que acerta tudo no treino quase sempre decorou.</li>
        <li><b>"Mais atributos, menor erro" pode ser trapaça.</b> Antes de comemorar uma queda enorme (600 para 40), pergunte se aquela coluna existiria na hora de prever.</li>
        <li><b>Série temporal pede divisão temporal.</b> Se a prova diz "dados diários" ou "série", pense em passado e futuro.</li>
        <li><b>Nenhuma métrica serve para tudo.</b> O MAPE compara escalas, mas quebra com valores pequenos ou zero; por isso a nota 15 recomenda reportar MAE, MSE, RMSE e MAPE juntos.</li>
      </ul>
    </div>) },

    { title: "E se mudasse...? (hipóteses para treinar o raciocínio)", body: (<div>
      <SimpleTable columns={[{ label: "Mudança", key: "m" }, { label: "O que acontece", key: "o" }]} rows={[
        { m: "A árvore tivesse RMSE de teste 500 (hipótese nossa), mantendo treino 0", o: "O menor teste passaria a ser o da árvore (" + H.models.find((x) => x.id === H.bestTest).short + ", " + H.models.find((x) => x.id === H.bestTest).test + ") e a conclusão 'a árvore é a melhor' seria verdadeira. Mas o motivo continuaria errado: não é 'zerar o treino', é ter o menor teste. O critério decide, não o treino." },
        { m: "O colega removesse casual e registered", o: "A informação que vazava some e o RMSE de teste volta a um valor realista (o enunciado dá 600 como referência). O erro de 40 desaparece." },
        { m: "O hold-out fosse temporal (corte no tempo)", o: "O RMSE de teste tende a subir um pouco (resultado menos otimista e mais honesto para prever dias futuros). Sem número: depende dos dados." },
        { m: "Houvesse horas com 0 aluguéis", o: "O MAPE fica indefinido nessas horas (divisão por zero); MAE e RMSE continuam funcionando." },
        { m: "Fosse uma versão sem série temporal (dados independentes)", o: "O hold-out aleatório voltaria a ser adequado (estratificado, se houver desbalanceamento); a crítica da afirmação 3 deixaria de valer." },
      ]} />
      <Box kind="compl" label="(complemento)">Os cenários são hipóteses de estudo, não fazem parte do enunciado; só os números 600, 40 e a tabela dos três modelos vêm da prova.</Box>
    </div>) },

    { title: "Modelo de resposta para escrever na prova", body: (<div className="text-sm space-y-1.5">
      <p><b>Critério.</b> Escolho o modelo pelo RMSE de <b>teste</b> (erro em dados novos), não pelo de treino (Aula 04: erro de treino ≠ erro real).</p>
      <p><b>1 (F).</b> Árvore: treino {TREE.train}, teste {TREE.test}, gap {TREE.test} − {TREE.train} = {TREE.gap}: decorou os dados (overfitting). RF: treino {RF.train}, teste {RF.test}, gap {RF.gap}. KNN: teste {KNN.test}. Menor teste = Random Forest ({RF.test}), não a árvore.</p>
      <p><b>2 (F).</b> cnt = casual + registered; usar as duas colunas é vazamento (o alvo escrito de outro jeito). Queda de ({K.before} − {K.after})/{K.before} = {pct(K.drop, 1)} é artificial. Elas só são conhecidas depois do dia, então não existem na hora de prever.</p>
      <p><b>3 (V).</b> Série temporal: regra de ouro treino no passado, teste no futuro. Divisão aleatória põe dias vizinhos e dias futuros no treino e deixa o RMSE de teste otimista; o correto é hold-out temporal ou TimeSeriesSplit.</p>
      <p><b>4 (V).</b> MAPE = média de |y − ŷ|/|y|: com y = {K.small.y} e erro {K.small.ae}, {pct(K.small.ape, 0)}; com y = {K.big.y} e o mesmo erro, {pct(K.big.ape, 0)}. Valores pequenos inflam o MAPE (indefinido se y = 0); MAE e RMSE ficam na escala dos aluguéis.</p>
      <p><b>Sequência:</b> {seqTxt(K.SEQ)} → alternativa <b>{K.LETRA}</b>.</p>
    </div>) },
  ];
  return { steps, K };
}

function App() {
  const built = useMemo(() => makeSteps(), []);
  return (
    <LessonShell title="Gabarito animado — AV1 Parte 2 · Questão 2 (Bike Sharing)"
      subtitle="Comparação de modelos de regressão (RMSE de treino x teste), vazamento de dados, validação em série temporal e limite do MAPE. Enunciado transcrito das fotos da prova; todos os números e os V/F são calculados pelo código."
      steps={built.steps}
      intro={<Box kind="def" label="Como usar">Tente cada afirmação no papel primeiro. Os vereditos ficam atrás do botão amarelo; avance com <b>Próximo</b> (ou ▶ Tocar). A resposta é construída passo a passo, igual ao que se espera na folha de prova.</Box>} />
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
