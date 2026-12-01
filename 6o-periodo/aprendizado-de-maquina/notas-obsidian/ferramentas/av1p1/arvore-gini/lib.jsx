// ===================== BIBLIOTECA COMPARTILHADA — Aula 07 (Árvores de Decisão) =====================
const { useState, useEffect, useMemo } = React;

// ---------- formatação (pt-BR) ----------
const fmt = (v, d = 2) => {
  if (v === null || v === undefined || !isFinite(v)) return "?";
  const r = Math.round(v * Math.pow(10, d)) / Math.pow(10, d);
  return String(r).replace("-", "−").replace(".", ",");
};
const fx = (v, d = 3) => {                                   // casas fixas: 0,320
  if (v === null || v === undefined || !isFinite(v)) return "?";
  const r = Math.round(v * Math.pow(10, d)) / Math.pow(10, d);
  return r.toFixed(d).replace("-", "−").replace(".", ",");
};

// ---------- frações exatas (para o Gini sair sem erro de arredondamento) ----------
const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) { const t = a % b; a = b; b = t; } return a || 1; };
const Fr = (n, d = 1) => { if (d < 0) { n = -n; d = -d; } const g = gcd(n, d); return { n: n / g, d: d / g }; };
const frAdd = (a, b) => Fr(a.n * b.d + b.n * a.d, a.d * b.d);
const frSub = (a, b) => Fr(a.n * b.d - b.n * a.d, a.d * b.d);
const frMul = (a, b) => Fr(a.n * b.n, a.d * b.d);
const frNum = (a) => a.n / a.d;
const frStr = (a) => (a.d === 1 ? String(a.n) : a.n + "/" + a.d);
const sum = (a) => a.reduce((s, x) => s + x, 0);

// ---------- impureza ----------
// Gini = 1 − Σ p_i²   (p_i = contagem da classe i dividida pelo total do nó)
const giniFr = (counts) => { const N = sum(counts); if (N === 0) return Fr(0); return Fr(N * N - sum(counts.map((c) => c * c)), N * N); };
// Entropia H = −Σ p_i·log2(p_i)   (0·log 0 = 0)
const entropyOf = (counts) => { const N = sum(counts); let h = 0; counts.forEach((c) => { if (c > 0) { const p = c / N; h -= p * Math.log2(p); } }); return h + 0; };
const impOf = (counts, crit) => (crit === "gini" ? frNum(giniFr(counts)) : entropyOf(counts));

// texto da substituição numérica, para mostrar a conta inteira
function giniExpr(counts) {
  const N = sum(counts); const S = sum(counts.map((c) => c * c));
  const terms = counts.map((c) => "(" + c + "/" + N + ")²").join(" + ");
  const red = Fr(N * N - S, N * N); const raw = (N * N - S) + "/" + (N * N);
  return "1 − [" + terms + "] = 1 − " + S + "/" + (N * N) + " = " + raw + (frStr(red) !== raw ? " = " + frStr(red) : "") + " ≈ " + fx(frNum(red), 3);
}
function entropyExpr(counts) {
  const N = sum(counts); const pos = counts.filter((c) => c > 0);
  const t1 = pos.map((c) => "(" + c + "/" + N + ")·log₂(" + c + "/" + N + ")").join(" + ");
  const t2 = pos.map((c) => fx(c / N, 3) + "·(" + fx(Math.log2(c / N), 3) + ")").join(" + ");
  return "−[" + t1 + "] = −[" + t2 + "] = " + fx(entropyOf(counts), 3);
}
const impExpr = (counts, crit) => (crit === "gini" ? giniExpr(counts) : entropyExpr(counts));

// ---------- conjuntos de dados (linha = valores dos atributos, depois a classe) ----------
const DS = {
  spam: {
    name: "E-mail spam (slides 19–40)", target: "Spam", classes: ["Spam", "Não spam"],
    attrs: [
      { label: "Palavras-chave", values: ["Contém", "Não contém"] },
      { label: "Links Externos", values: ["Sim", "Não"] },
      { label: "Domínio", values: ["Novo", "Antigo"] },
    ],
    rows: [
      ["Contém", "Sim", "Novo", "Spam"], ["Não contém", "Não", "Novo", "Spam"], ["Não contém", "Sim", "Antigo", "Não spam"],
      ["Contém", "Não", "Novo", "Não spam"], ["Contém", "Sim", "Novo", "Spam"], ["Contém", "Sim", "Antigo", "Spam"],
      ["Não contém", "Não", "Antigo", "Não spam"], ["Contém", "Sim", "Antigo", "Spam"], ["Não contém", "Sim", "Antigo", "Não spam"],
      ["Não contém", "Sim", "Antigo", "Não spam"],
    ],
  },
  esporte: {
    name: "Praticar esporte (slides 11–14)", target: "Praticar esporte", classes: ["Sim", "Não"],
    attrs: [
      { label: "Tempo", values: ["Ensolarado", "Nublado", "Chuvoso"] },
      { label: "Umidade", values: ["Alta", "Baixa"] },
      { label: "Vento", values: ["Fraco", "Forte"] },
    ],
    rows: [
      ["Ensolarado", "Alta", "Fraco", "Não"], ["Ensolarado", "Alta", "Forte", "Não"], ["Nublado", "Alta", "Fraco", "Sim"],
      ["Chuvoso", "Baixa", "Fraco", "Sim"], ["Chuvoso", "Alta", "Forte", "Não"],
    ],
  },
  enchente: {
    name: "Alerta de enchente (prova AV1 Parte 1, Q2)", target: "Emitir Alerta?", classes: ["Sim", "Não"],
    attrs: [
      { label: "Nível do Rio", values: ["Alto", "Médio", "Baixo"] },
      { label: "Chuva Recente", values: ["Forte", "Fraca"] },
    ],
    rows: [
      ["Alto", "Forte", "Não"], ["Alto", "Fraca", "Sim"], ["Médio", "Forte", "Sim"],
      ["Médio", "Fraca", "Sim"], ["Baixo", "Forte", "Não"], ["Baixo", "Fraca", "Sim"],
    ],
  },
};

const countsOf = (ds, rows) => ds.classes.map((c) => rows.filter((r) => r[ds.attrs.length] === c).length);
const countsStr = (ds, counts) => "[" + counts.map((c, i) => c + " " + ds.classes[i]).join(", ") + "]";
const majority = (ds, counts) => { let b = 0; counts.forEach((c, i) => { if (c > counts[b]) b = i; }); return ds.classes[b]; };

// avalia uma divisão por atributo ai (divisão múltipla: um ramo por valor)
function evalSplit(ds, rows, ai, crit) {
  const n = rows.length; const parent = countsOf(ds, rows);
  const groups = ds.attrs[ai].values.map((v) => {
    const g = rows.filter((r) => r[ai] === v); const counts = countsOf(ds, g);
    return { value: v, rows: g, n: g.length, counts, impNum: impOf(counts, crit), impFr: crit === "gini" ? giniFr(counts) : null };
  }).filter((g) => g.n > 0);
  let weightedNum, gainNum, weightedFr = null, gainFr = null;
  if (crit === "gini") {
    weightedFr = groups.reduce((acc, g) => frAdd(acc, frMul(Fr(g.n, n), g.impFr)), Fr(0));
    gainFr = frSub(giniFr(parent), weightedFr); weightedNum = frNum(weightedFr); gainNum = frNum(gainFr);
  } else {
    weightedNum = groups.reduce((acc, g) => acc + (g.n / n) * g.impNum, 0); gainNum = entropyOf(parent) - weightedNum;
  }
  return { ai, label: ds.attrs[ai].label, groups, n, weightedNum, weightedFr, gainNum, gainFr };
}

// constrói a árvore: em cada nó testa os atributos que ainda não foram usados no caminho, escolhe o de maior ganho
// (= menor impureza ponderada) e para quando o nó é puro, não há atributos, atinge maxDepth ou nenhuma divisão reduz a impureza
function buildTree(ds, crit, opts) {
  const maxDepth = opts && opts.maxDepth !== undefined ? opts.maxDepth : Infinity;
  let counter = 0;
  function rec(rows, attrIdxs, depth, path) {
    const counts = countsOf(ds, rows);
    const node = { id: counter++, depth, path, rows, counts, n: rows.length, impNum: impOf(counts, crit), impFr: crit === "gini" ? giniFr(counts) : null, label: majority(ds, counts) };
    const pure = counts.filter((c) => c > 0).length <= 1;
    if (pure || attrIdxs.length === 0 || depth >= maxDepth) {
      node.leaf = true; node.stop = pure ? "nó puro" : attrIdxs.length === 0 ? "não restam atributos" : "limite de profundidade"; return node;
    }
    const cands = attrIdxs.map((ai) => evalSplit(ds, rows, ai, crit));
    let best = cands[0]; cands.forEach((c) => { if (c.gainNum > best.gainNum + 1e-12) best = c; });
    node.cands = cands; node.best = best;
    node.ties = cands.filter((c) => Math.abs(c.gainNum - best.gainNum) < 1e-12 && c !== best).map((c) => c.label);
    if (best.gainNum <= 1e-12) { node.leaf = true; node.stop = "nenhuma divisão reduz a impureza"; return node; }
    node.leaf = false; node.attr = best.ai;
    node.children = best.groups.map((g) => ({ value: g.value, node: rec(g.rows, attrIdxs.filter((x) => x !== best.ai), depth + 1, path.concat([ds.attrs[best.ai].label + " = " + g.value])) }));
    return node;
  }
  return rec(ds.rows, ds.attrs.map((_, i) => i), 0, []);
}
function treeStats(node) {
  if (node.leaf) return { total: 1, leaves: 1, internal: 0, depth: node.depth };
  const s = node.children.map((c) => treeStats(c.node));
  return { total: 1 + sum(s.map((x) => x.total)), leaves: sum(s.map((x) => x.leaves)), internal: 1 + sum(s.map((x) => x.internal)), depth: Math.max(...s.map((x) => x.depth)) };
}
function predictRow(ds, node, row) {
  if (node.leaf) return node.label;
  const c = node.children.find((ch) => ch.value === row[node.attr]);
  return c ? predictRow(ds, c.node, row) : node.label;
}
const trainHits = (ds, tree) => ds.rows.filter((r) => predictRow(ds, tree, r) === r[ds.attrs.length]).length;
function walk(node, fn) { fn(node); if (!node.leaf) node.children.forEach((c) => walk(c.node, fn)); }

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
  tab: ["bg-blue-100 text-blue-900", "TABELA"],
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
      <p className="text-xs text-neutral-500">Roxo = fórmula dita nos slides · azul = contagem na tabela de dados · âmbar = calculado em passo anterior · verde = sai da conta deste passo · cinza = complemento (não está no slide).</p>
    </div>
  );
}

// estrutura de toda lição/gabarito: título, subtítulo e lista de passos [{ title, body }]; setas do teclado e ▶ Tocar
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

// ---------- tabela de dados ----------
function DataTable({ ds, mark = null }) {
  const cols = ds.attrs.map((a, i) => ({ label: a.label, key: "c" + i })).concat([{ label: ds.target, key: "y" }]);
  const rows = ds.rows.map((r, k) => { const o = { y: <b>{r[ds.attrs.length]}</b> }; ds.attrs.forEach((_, i) => { o["c" + i] = r[i]; }); o.n = k + 1; return o; });
  return <SimpleTable columns={[{ label: "#", key: "n" }].concat(cols)} rows={rows} highlightRow={mark === null ? -1 : mark} />;
}

// ---------- desenho da árvore (SVG) ----------
function TreeSVG({ ds, tree, crit = "gini", showImp = true, nodeMark = null }) {
  const cw = 168, ch = 118, bw = 148, bh = showImp ? 62 : 50;
  let leafCount = 0; let maxD = 0;
  const pos = {};
  (function lay(n) {
    maxD = Math.max(maxD, n.depth);
    if (n.leaf) { pos[n.id] = leafCount++; return; }
    n.children.forEach((c) => lay(c.node));
    pos[n.id] = (pos[n.children[0].node.id] + pos[n.children[n.children.length - 1].node.id]) / 2;
  })(tree);
  const W = Math.max(leafCount * cw, 220) + 20, H = (maxD + 1) * ch + 30;
  const X = (n) => 10 + pos[n.id] * cw + cw / 2, Y = (n) => 14 + n.depth * ch;
  const items = [];
  walk(tree, (n) => items.push(n));
  const impTxt = (n) => (crit === "gini" ? "Gini = " : "H = ") + fx(n.impNum, 3);
  return (
    <div className="overflow-x-auto"><svg viewBox={"0 0 " + W + " " + H} width={W} style={{ maxWidth: "100%" }} className="bg-white border border-neutral-200 rounded my-2">
      {items.filter((n) => !n.leaf).map((n) => n.children.map((c, k) => {
        const x1 = X(n), y1 = Y(n) + bh, x2 = X(c.node), y2 = Y(c.node);
        return (<g key={n.id + "-" + k}>
          <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#475569" strokeWidth="1.5" />
          <text x={(x1 + x2) / 2 + (x2 >= x1 ? 4 : -4)} y={(y1 + y2) / 2 + 3} textAnchor={x2 >= x1 ? "start" : "end"} fontSize="11" fill="#1e3a8a" fontWeight="600">{c.value}</text>
        </g>);
      }))}
      {items.map((n) => (
        <g key={n.id}>
          <rect x={X(n) - bw / 2} y={Y(n)} width={bw} height={bh} rx="6" fill={n.leaf ? "#d1fae5" : "#e0e7ff"} stroke={nodeMark === n.id ? "#b91c1c" : "#334155"} strokeWidth={nodeMark === n.id ? 3 : 1.3} />
          <text x={X(n)} y={Y(n) + 16} textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f172a">{n.leaf ? "Folha: " + n.label : ds.attrs[n.attr].label + "?"}</text>
          <text x={X(n)} y={Y(n) + 31} textAnchor="middle" fontSize="10.5" fill="#334155">{countsStr(ds, n.counts)}</text>
          {showImp && <text x={X(n)} y={Y(n) + 46} textAnchor="middle" fontSize="10.5" fill="#7c2d12">{impTxt(n)}</text>}
        </g>
      ))}
    </svg></div>
  );
}

// ---------- calculadora interativa de impureza ----------
function ImpurityCalc({ mode = "gini", labels = ["Classe A", "Classe B", "Classe C"] }) {
  const [c, setC] = useState([5, 5, 0]);
  const set = (i, v) => { const n = Math.max(0, Math.min(999, parseInt(v, 10) || 0)); setC((old) => old.map((x, k) => (k === i ? n : x))); };
  const eff = c[2] > 0 ? c : c.slice(0, 2);          // a 3ª classe só entra na conta se tiver exemplos
  const N = sum(eff);
  const expr = N === 0 ? "Digite contagens maiores que zero." : impExpr(eff, mode);
  const max = mode === "gini" ? 1 - 1 / eff.length : Math.log2(eff.length);
  return (
    <div className="border border-indigo-200 bg-indigo-50 rounded-lg p-3 my-3">
      <p className="text-sm font-semibold mb-2">Calculadora: digite quantos exemplos de cada classe há no nó</p>
      <div className="flex gap-3 flex-wrap items-center text-sm">
        {labels.map((l, i) => (
          <label key={i} className="flex items-center gap-1">{l}:
            <input type="number" min="0" max="999" value={c[i]} onChange={(e) => set(i, e.target.value)} className="w-16 border border-neutral-300 rounded px-1 py-0.5" />
          </label>))}
      </div>
      <Eq>{"N = " + N}</Eq>
      <Eq>{expr}</Eq>
      {N > 0 && <p className="text-xs text-neutral-600">Máximo possível com {eff.length} classes: {fx(max, 3)}. {impOf(eff, mode) < 1e-12 ? "Nó PURO (impureza zero)." : ""}</p>}
    </div>
  );
}
