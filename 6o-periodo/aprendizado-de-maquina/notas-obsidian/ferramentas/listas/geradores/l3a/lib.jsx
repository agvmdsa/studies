// ===================== BIBLIOTECA — Gabarito Lista 3 (árvores de decisão) =====================
const { useState } = React;
const REVEAL_ALL = typeof window !== "undefined" && window.__REVEAL_ALL__ === true;
const GabCtx = React.createContext({ open: 0, close: 0 });

// ---------- caixas, tabelas e equações ----------
const BOX_STYLES = {
  def: ["border-emerald-500 bg-emerald-50", "Definição"],
  warn: ["border-red-500 bg-red-50", "Leitura errada comum"],
  conn: ["border-blue-500 bg-blue-50", "Conexão"],
  formula: ["border-amber-500 bg-amber-50", "Fórmula"],
  compl: ["border-purple-500 bg-purple-50", "(complemento)"],
  prova: ["border-neutral-700 bg-neutral-100", "Como escrever na prova"],
};
function Box({ kind, label, children }) {
  const [cls, defaultLabel] = BOX_STYLES[kind];
  return <div className={"border-l-4 p-3 rounded text-sm my-2 leading-relaxed " + cls}><b>{label || defaultLabel}:</b> {children}</div>;
}
function Eq({ children }) {
  return <p className="font-mono text-[13px] bg-white border border-neutral-200 rounded px-2 py-1 overflow-x-auto whitespace-pre-wrap">{children}</p>;
}
function SimpleTable({ columns, rows, highlightRow = -1 }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm border-collapse my-2">
        <thead><tr className="bg-neutral-800 text-white">{columns.map((c, i) => <th key={i} className="px-2 py-1.5 text-left">{c.label}</th>)}</tr></thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className={"border-b border-neutral-200 " + (i === highlightRow ? "bg-amber-100" : "")}>
              {columns.map((c, j) => <td key={j} className="px-2 py-1.5 align-top">{r[c.key]}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ---------- "De onde vem cada valor" ----------
const FONTE_STYLE = {
  enun: ["bg-blue-100 text-blue-900", "enunciado"], tab: ["bg-blue-100 text-blue-900", "tabela da questão"],
  ant: ["bg-amber-100 text-amber-900", "item anterior"], agora: ["bg-emerald-100 text-emerald-900", "calculado agora"],
  regra: ["bg-neutral-200 text-neutral-800", "fórmula"], slide: ["bg-orange-100 text-orange-900", "slide"],
  comp: ["bg-purple-100 text-purple-900", "complemento"],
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
    </div>
  );
}

// ---------- "Mostrar o resultado" ----------
function Reveal({ children, label = "Mostrar o resultado" }) {
  const ctx = React.useContext(GabCtx);
  const [open, setOpen] = useState(REVEAL_ALL);
  React.useEffect(() => { if (ctx.open > 0) setOpen(true); }, [ctx.open]);
  React.useEffect(() => { if (ctx.close > 0) setOpen(false); }, [ctx.close]);
  if (!open) return <button onClick={() => setOpen(true)} className="my-1 px-3 py-1 rounded bg-amber-300 text-amber-950 text-xs font-bold hover:bg-amber-400">{label}</button>;
  return <div className="border border-emerald-300 bg-emerald-50 rounded px-3 py-2 my-1 fadein">{children}</div>;
}

// ---------- tabela como o professor desenha ----------
// head: cabeçalhos; rows: linhas; alvo: índice da coluna-alvo (ou -1 se a tabela não tem alvo); hiRows: linhas destacadas
function ProfTable({ head, rows, alvo = head.length - 1, hiRows = [], numbered = true, hiCol = -1, note = null }) {
  return (
    <div className="overflow-x-auto my-2">
      <table className="text-sm border-collapse border border-neutral-800 bg-white">
        <thead>
          <tr>
            {numbered && <th className="border border-neutral-300 px-2 py-1 text-neutral-400 text-xs font-normal bg-neutral-50">linha</th>}
            {head.map((h, i) => (
              <th key={i} className={"border border-neutral-800 px-3 py-1.5 text-left " + (i === alvo ? "bg-rose-100" : i === hiCol ? "bg-sky-100" : "")}>
                {h}{i === alvo && <span className="block text-[10px] font-bold text-rose-700 uppercase">alvo (o que se quer prever)</span>}
                {i === hiCol && <span className="block text-[10px] font-bold text-sky-700 uppercase">atributo que estamos contando</span>}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, k) => (
            <tr key={k} className={hiRows.includes(k + 1) ? "bg-amber-100" : ""}>
              {numbered && <td className="border border-neutral-300 px-2 py-1 text-neutral-400 text-xs text-center bg-neutral-50">{k + 1}</td>}
              {r.map((c, i) => <td key={i} className={"border border-neutral-800 px-3 py-1 " + (i === alvo ? "font-bold text-rose-800" : i === hiCol ? "font-semibold text-sky-800" : "")}>{String(c)}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
      {note && <p className="text-xs text-neutral-500 mt-1">{note}</p>}
    </div>
  );
}

// ---------- tabela de contagem atributo × classe (de onde saem os p_i) ----------
function CountTable({ name, A, classes, showH = true, showG = true }) {
  const cols = [{ label: name, key: "v" }, { label: "linhas da tabela", key: "r" }, { label: "nº de exemplos", key: "n" }]
    .concat(classes.map((c, i) => ({ label: "alvo = " + c, key: "c" + i })))
    .concat(showG ? [{ label: "Gini do ramo", key: "g" }] : []).concat(showH ? [{ label: "Entropia do ramo", key: "h" }] : []);
  const rows = A.groups.map((g) => {
    const o = { v: <b>{g.v}</b>, r: g.rows.join(", "), n: g.n, g: g.G, h: g.H };
    g.counts.forEach((c, i) => { o["c" + i] = c; });
    return o;
  });
  return <SimpleTable columns={cols} rows={rows} />;
}

// ---------- árvore desenhada (SVG) ----------
// nó: { t: "pergunta" | "classe", sub: "linha extra", leaf: bool, cls: "A"|..., kids: [{ e: "Sim", n: nó }] }
const LEAF_COLORS = { Sim: "#bbf7d0", Aprovar: "#bbf7d0", A: "#bfdbfe", B: "#fde68a", C: "#fbcfe8", Não: "#fecaca", Negar: "#fecaca", setosa: "#fed7aa", versicolor: "#bbf7d0", virginica: "#ddd6fe", "1": "#fecaca", "0": "#bbf7d0" };
function layoutTree(node, depth = 0, acc = { x: 0, nodes: [], edges: [] }) {
  const me = { node, depth };
  if (!node.kids || node.kids.length === 0) { me.x = acc.x; acc.x += 1; }
  else {
    const kids = node.kids.map((k) => ({ e: k.e, c: layoutTree(k.n, depth + 1, acc) }));
    me.x = (kids[0].c.x + kids[kids.length - 1].c.x) / 2;
    kids.forEach((k) => acc.edges.push({ from: me, to: k.c, e: k.e }));
  }
  acc.nodes.push(me);
  return me;
}
function TreeDiagram({ tree, w = 170, h = 96, caption = null }) {
  const acc = { x: 0, nodes: [], edges: [] };
  layoutTree(tree, 0, acc);
  const maxD = Math.max(...acc.nodes.map((n) => n.depth));
  const W = Math.max(acc.x * w, 260), H = (maxD + 1) * h + 10;
  const px = (n) => n.x * w + w / 2, py = (n) => n.depth * h + 30;
  return (
    <div className="overflow-x-auto my-2">
      <svg width={W} height={H} style={{ fontFamily: "inherit" }}>
        {acc.edges.map((e, i) => (
          <g key={i}>
            <line x1={px(e.from)} y1={py(e.from) + 22} x2={px(e.to)} y2={py(e.to) - 22} stroke="#525252" strokeWidth="1.5" />
            <text x={(px(e.from) + px(e.to)) / 2 + (px(e.to) >= px(e.from) ? 6 : -6)} y={(py(e.from) + py(e.to)) / 2 + 4} fontSize="12" fontWeight="700" fill="#4338ca" textAnchor={px(e.to) >= px(e.from) ? "start" : "end"}>{e.e}</text>
          </g>
        ))}
        {acc.nodes.map((n, i) => {
          const leaf = !n.node.kids || n.node.kids.length === 0;
          const fill = leaf ? (LEAF_COLORS[n.node.cls] || "#e5e5e5") : "#ffffff";
          const bw = w - 18;
          return (
            <g key={i}>
              <rect x={px(n) - bw / 2} y={py(n) - 22} width={bw} height={44} rx={leaf ? 18 : 6} fill={fill} stroke={leaf ? "#737373" : "#1e1b4b"} strokeWidth={leaf ? 1 : 1.8} />
              <text x={px(n)} y={py(n) + (n.node.sub ? -3 : 4)} fontSize="12" fontWeight="700" textAnchor="middle" fill="#171717">{n.node.t}</text>
              {n.node.sub && <text x={px(n)} y={py(n) + 13} fontSize="10.5" textAnchor="middle" fill="#525252">{n.node.sub}</text>}
            </g>
          );
        })}
      </svg>
      {caption && <p className="text-xs text-neutral-500">{caption}</p>}
    </div>
  );
}
function AsciiTree({ text }) {
  return <pre className="font-mono text-[13px] bg-neutral-100 border border-neutral-300 rounded px-3 py-2 my-2 overflow-x-auto leading-6">{text}</pre>;
}

// ---------- plano com regiões retangulares (SVG) ----------
function RegionPlot({ xmax, ymax, regions, points = [], xlab, ylab, xticks = [], yticks = [] }) {
  const W = 420, H = 300, L = 54, B = 36, T = 10, R = 10;
  const sx = (x) => L + (x / xmax) * (W - L - R), sy = (y) => H - B - (y / ymax) * (H - B - T);
  return (
    <svg width={W} height={H} className="my-2 bg-white border border-neutral-200 rounded">
      {regions.map((r, i) => (
        <g key={i}>
          <rect x={sx(r.x0)} y={sy(r.y1)} width={sx(r.x1) - sx(r.x0)} height={sy(r.y0) - sy(r.y1)} fill={r.color} opacity="0.75" stroke="#525252" strokeDasharray="4 3" />
          <text x={(sx(r.x0) + sx(r.x1)) / 2} y={(sy(r.y0) + sy(r.y1)) / 2 + 5} textAnchor="middle" fontSize="15" fontWeight="800" fill="#1f2937">{r.label}</text>
        </g>
      ))}
      <line x1={L} y1={H - B} x2={W - R} y2={H - B} stroke="#171717" />
      <line x1={L} y1={T} x2={L} y2={H - B} stroke="#171717" />
      {xticks.map((t) => <g key={"x" + t}><line x1={sx(t)} y1={H - B} x2={sx(t)} y2={H - B + 4} stroke="#171717" /><text x={sx(t)} y={H - B + 16} fontSize="11" textAnchor="middle">{t}</text></g>)}
      {yticks.map((t) => <g key={"y" + t}><line x1={L - 4} y1={sy(t)} x2={L} y2={sy(t)} stroke="#171717" /><text x={L - 6} y={sy(t) + 4} fontSize="11" textAnchor="end">{t}</text></g>)}
      <text x={(W + L) / 2} y={H - 4} fontSize="12" textAnchor="middle" fontWeight="700">{xlab}</text>
      <text x={14} y={(H - B) / 2} fontSize="12" textAnchor="middle" fontWeight="700" transform={`rotate(-90 14 ${(H - B) / 2})`}>{ylab}</text>
      {points.map((p, i) => (
        <g key={"p" + i}><circle cx={sx(p.x)} cy={sy(p.y)} r="5" fill="#111827" /><text x={sx(p.x) + 7} y={sy(p.y) - 6} fontSize="11" fontWeight="700">{p.label}</text></g>
      ))}
    </svg>
  );
}

// ---------- curva do Gini para duas classes ----------
function GiniCurve({ marks = [] }) {
  const W = 420, H = 230, L = 46, B = 34, T = 12, R = 12;
  const sx = (p) => L + p * (W - L - R), sy = (g) => H - B - (g / 0.5) * (H - B - T);
  const pts = Array.from({ length: 101 }, (_, i) => i / 100).map((p) => `${sx(p)},${sy(2 * p * (1 - p))}`).join(" ");
  return (
    <svg width={W} height={H} className="my-2 bg-white border border-neutral-200 rounded">
      <line x1={L} y1={H - B} x2={W - R} y2={H - B} stroke="#171717" /><line x1={L} y1={T} x2={L} y2={H - B} stroke="#171717" />
      {[0, 0.25, 0.5, 0.75, 1].map((t) => <text key={t} x={sx(t)} y={H - B + 15} fontSize="11" textAnchor="middle">{String(t).replace(".", ",")}</text>)}
      {[0, 0.25, 0.5].map((t) => <text key={t} x={L - 6} y={sy(t) + 4} fontSize="11" textAnchor="end">{String(t).replace(".", ",")}</text>)}
      <polyline points={pts} fill="none" stroke="#4338ca" strokeWidth="2.5" />
      {marks.map((m, i) => <g key={i}><circle cx={sx(m.p)} cy={sy(m.g)} r="4.5" fill="#dc2626" /><text x={sx(m.p)} y={sy(m.g) - 8} fontSize="10.5" textAnchor="middle" fontWeight="700">{m.label}</text></g>)}
      <text x={(W + L) / 2} y={H - 3} fontSize="12" textAnchor="middle" fontWeight="700">p (proporção da classe 1)</text>
      <text x={12} y={(H - B) / 2} fontSize="12" textAnchor="middle" fontWeight="700" transform={`rotate(-90 12 ${(H - B) / 2})`}>Gini</text>
    </svg>
  );
}

// ---------- player de passos, bloco de questão e página ----------
function StepPlayer({ steps, answer }) {
  const ctx = React.useContext(GabCtx);
  const n = steps.length;
  const [k, setK] = useState(REVEAL_ALL ? n : 0);
  const [playing, setPlaying] = useState(false);
  React.useEffect(() => { if (ctx.open > 0) setK(n); }, [ctx.open]);
  React.useEffect(() => { if (ctx.close > 0) { setK(0); setPlaying(false); } }, [ctx.close]);
  React.useEffect(() => {
    if (!playing) return undefined;
    if (k >= n) { setPlaying(false); return undefined; }
    const id = setTimeout(() => setK((v) => Math.min(n, v + 1)), 2200);
    return () => clearTimeout(id);
  }, [playing, k, n]);
  return (
    <div className="border border-indigo-200 rounded-lg bg-white p-3 my-2">
      <div className="flex items-center gap-2 flex-wrap mb-2">
        <button onClick={() => { setPlaying(false); setK((v) => Math.max(0, v - 1)); }} disabled={k === 0} className="px-3 py-1 rounded bg-neutral-200 text-sm font-semibold disabled:opacity-40">← Voltar</button>
        <button onClick={() => { setPlaying(false); setK((v) => Math.min(n, v + 1)); }} disabled={k === n} className="px-3 py-1 rounded bg-indigo-700 text-white text-sm font-semibold disabled:opacity-40">Próximo passo →</button>
        <button onClick={() => { if (k >= n) setK(0); setPlaying((p) => !p); }} className="px-3 py-1 rounded bg-amber-200 text-amber-900 text-sm font-semibold">{playing ? "⏸ Pausar" : "▶ Tocar"}</button>
        <button onClick={() => { setPlaying(false); setK(n); }} className="px-3 py-1 rounded text-neutral-600 text-sm hover:text-neutral-900">Mostrar tudo</button>
        <button onClick={() => { setPlaying(false); setK(0); }} className="px-3 py-1 rounded text-neutral-600 text-sm hover:text-neutral-900">Recomeçar</button>
        <span className="text-xs text-neutral-500 ml-auto">Passo {k} de {n}</span>
      </div>
      {k === 0 && <p className="text-sm text-neutral-500">Tente resolver no papel primeiro. Depois clique em <b>Próximo passo</b> para ver a solução se construir.</p>}
      {steps.slice(0, k).map((s, i) => (
        <div key={i} className={"border-l-4 rounded px-3 py-2 my-2 text-sm leading-relaxed " + (i === k - 1 && k < n ? "border-indigo-600 bg-indigo-50/60 fadein" : "border-neutral-300 bg-neutral-50")}>
          <p className="text-xs font-bold text-indigo-900 mb-1">Passo {i + 1} — {s.title}</p>
          <div className="space-y-1.5">{s.body}</div>
        </div>
      ))}
      {k === n && answer && <div className="border-l-4 border-emerald-600 bg-emerald-50 rounded px-3 py-2 my-2 text-sm fadein"><b>Resposta:</b> {answer}</div>}
    </div>
  );
}

function QuestionBlock({ q }) {
  return (
    <div id={"q" + q.num} className="border border-neutral-300 rounded-xl p-5 bg-white mb-8">
      <h2 className="text-lg font-bold text-indigo-950 mb-2">Questão {q.num}{q.title ? " — " + q.title : ""}</h2>
      <div className="border-l-4 border-neutral-400 bg-neutral-50 rounded px-3 py-2 text-sm leading-relaxed mb-3">{q.statement}</div>
      {q.data}{q.overview}
      {(q.parts || []).map((p) => (
        <div key={p.label} className="mt-4">
          <p className="text-sm">
            <span className={"inline-block text-xs font-bold rounded px-2 py-0.5 mr-2 " + (p.pre ? "bg-rose-700 text-white" : "bg-indigo-700 text-white")}>{p.pre ? "antes dos itens" : p.label + ")"}</span>{p.prompt}
          </p>
          <StepPlayer steps={p.steps} answer={p.answer} />
        </div>
      ))}
    </div>
  );
}

function GabaritoPage({ title, subtitle, intro = null, questions }) {
  const [ctx, setCtx] = useState({ open: 0, close: 0 });
  return (
    <GabCtx.Provider value={ctx}>
      <div className="max-w-4xl mx-auto px-6 py-10">
        <h1 className="text-2xl font-bold text-indigo-950 mb-1">{title}</h1>
        <p className="text-sm text-neutral-600 mb-4">{subtitle}</p>
        {intro}
        <div className="sticky top-0 z-10 bg-neutral-50/95 backdrop-blur border-b border-neutral-200 py-2 mb-6 text-sm flex items-center gap-2 flex-wrap">
          <span className="font-semibold text-indigo-950">Questões:</span>
          {questions.map((q) => <a key={q.num} href={"#q" + q.num} className="px-2 py-0.5 rounded bg-indigo-100 text-indigo-900 font-semibold hover:bg-indigo-200">{q.num}</a>)}
          <button onClick={() => setCtx((c) => ({ open: c.open + 1, close: 0 }))} className="ml-auto px-3 py-1 rounded bg-neutral-200 text-xs font-semibold">Abrir todos os passos</button>
          <button onClick={() => setCtx((c) => ({ open: 0, close: c.close + 1 }))} className="px-3 py-1 rounded bg-neutral-200 text-xs font-semibold">Fechar todos</button>
        </div>
        {questions.map((q) => <QuestionBlock key={q.num} q={q} />)}
      </div>
    </GabCtx.Provider>
  );
}
