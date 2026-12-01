import json, re, os
from fractions import Fraction as F
from metrics import *

VAULT = "/Users/agvms/Library/Mobile Documents/com~apple~CloudDocs/ObsidianVault/Machine Learning"
OUT = VAULT + "/aulas-html"
MARK = "<!-- gerado: agente metricas (AV1 Parte 1, Aula 05) -->"

def get_nav():
    src = open(OUT + "/conceito-mae.html", encoding="utf-8").read()
    nav = re.search(r"<nav.*?</nav>", src, flags=re.S).group(0)
    return nav.replace("bg-red-800 text-white", "hover:bg-neutral-800")

# ---------- blocos ----------
def P(t): return {"t": "p", "text": t}
def H(t): return {"t": "h", "text": t}
def EQ(t): return {"t": "eq", "text": t}
def BOX(kind, text, title=None): return {"t": "box", "kind": kind, "text": text, "title": title}
def MAT(labels, M, hl=None, caption=None): return {"t": "matrix", "labels": labels, "M": M, "hl": hl or {}, "caption": caption}
def TAB(head, rows, caption=None): return {"t": "table", "head": head, "rows": rows, "caption": caption}
def CALC(rows, title="De onde vem cada valor"): return {"t": "calc", "title": title, "rows": [dict(origin=a, expr=b, value=c) for a, b, c in rows]}
def LIST(items): return {"t": "list", "items": items}
def QA(items): return {"t": "qa", "items": [dict(q=q, a=a) for q, a in items]}
def W(name, **props): return {"t": "widget", "name": name, "props": props}
def step(title, *blocks): return {"title": title, "blocks": list(blocks)}

def hl_ovr(k, i):
    d = {}
    for r in range(k):
        for c in range(k):
            d[f"{r},{c}"] = "vp" if (r == i and c == i) else "fn" if r == i else "fp" if c == i else "vn"
    return d
def hl_cells(cells, kind="used"):
    return {f"{r},{c}": kind for r, c in cells}

def rat(x):
    return "indefinida (0/0)" if x is None else f"{fstr(x)} = {fdec(x)}"
def ratio_line(num, den_terms, val):
    """ex: 9/(9+3) = 9/12 = 0,750"""
    den = sum(den_terms)
    inner = "+".join(str(t) for t in den_terms)
    if den == 0: return f"{num}/({inner}) = {num}/0 → indefinida (0/0)"
    return f"{num}/({inner}) = {num}/{den} = {fdec(val)}"
def f1_line(P, R, F1):
    if F1 is None: return "indefinido (P ou R indefinida, ou P+R = 0)"
    return f"2 × {fdec(P)} × {fdec(R)} / ({fdec(P)} + {fdec(R)}) = {fdec(F1)}"

def per_class_table(M, labels, with_spec=True):
    head = ["Classe", "VP", "FP", "FN", "VN", "Precisão", "Recall"] + (["Espec."] if with_spec else []) + ["F1", "Support"]
    rows = []
    for i, c in enumerate(allcls(M)):
        r = [labels[i], c["vp"], c["fp"], c["fn"], c["vn"], fdec(c["P"]), fdec(c["R"])]
        if with_spec: r.append(fdec(c["S"]))
        r += [fdec(c["F1"]), c["sup"]]
        rows.append(r)
    return TAB(head, rows)

def ovr_calc(M, labels, i):
    """linhas 'de onde vem cada valor' para a classe i"""
    k = len(M); L = labels[i]; c = cls(M, i)
    col = [M[r][i] for r in range(k)]; row = M[i]
    colfp = [str(M[r][i]) for r in range(k) if r != i]; rowfn = [str(M[i][cc]) for cc in range(k) if cc != i]
    others = [M[r][cc] for r in range(k) for cc in range(k) if r != i and cc != i]
    return [
        (f"célula (linha {L}, coluna {L})", f"M[{i+1},{i+1}]", f"VP = {c['vp']}"),
        (f"coluna Predito = {L}, sem a diagonal", " + ".join(colfp) if colfp else "0", f"FP = {c['fp']}"),
        (f"linha Real = {L}, sem a diagonal", " + ".join(rowfn) if rowfn else "0", f"FN = {c['fn']}"),
        (f"células fora da linha e da coluna de {L}", " + ".join(str(x) for x in others), f"VN = {c['vn']}"),
    ]

def tolist(M): return [list(r) for r in M]

def avg_str(vals, labels=None):
    return " + ".join(fdec(v) for v in vals)

# ---------- JS compartilhado ----------
COMMON_JS = r"""
const { useState } = React;

function Rich({ text }) {
  const parts = String(text).split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return <>{parts.map((p, i) =>
    p.startsWith("**") ? <b key={i}>{p.slice(2, -2)}</b>
    : p.startsWith("`") ? <code key={i} className="font-mono bg-neutral-100 px-1 rounded">{p.slice(1, -1)}</code>
    : <span key={i}>{p}</span>)}</>;
}

const HLC = { vp: "bg-emerald-200", fp: "bg-red-200", fn: "bg-orange-200", vn: "bg-neutral-100", used: "bg-indigo-200", gone: "bg-neutral-300 line-through text-neutral-500" };
const KIND = { amber: "border-amber-500 bg-amber-50", emerald: "border-emerald-500 bg-emerald-50", red: "border-red-500 bg-red-50", blue: "border-blue-500 bg-blue-50" };

function Matrix({ labels, M, hl, caption, corner }) {
  hl = hl || {};
  return (
    <div className="my-3 overflow-x-auto">
      <table className="text-sm border border-neutral-300 border-collapse">
        <thead>
          <tr>
            <th className="p-2 border border-neutral-300 bg-neutral-100 text-xs text-left">{corner || "Real ↓ / Predito →"}</th>
            {labels.map((l, j) => <th key={j} className="p-2 border border-neutral-300 bg-neutral-100">{l}</th>)}
          </tr>
        </thead>
        <tbody>
          {M.map((r, i) => (
            <tr key={i}>
              <th className="p-2 border border-neutral-300 bg-neutral-100 text-left">{labels[i]}</th>
              {r.map((v, j) => (
                <td key={j} className={"p-2 border border-neutral-300 text-center font-mono " + (HLC[hl[i + "," + j]] || "")}>{v}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {caption && <p className="text-xs text-neutral-500 mt-1"><Rich text={caption} /></p>}
    </div>
  );
}

function Table({ head, rows, caption }) {
  return (
    <div className="my-3 overflow-x-auto">
      <table className="w-full text-sm border border-neutral-300">
        <thead className="bg-neutral-100">
          <tr>{head.map((h, i) => <th key={i} className="p-2 text-left border-b border-neutral-300">{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-b border-neutral-200">
              {r.map((c, j) => <td key={j} className="p-2 align-top"><Rich text={c} /></td>)}
            </tr>
          ))}
        </tbody>
      </table>
      {caption && <p className="text-xs text-neutral-500 mt-1"><Rich text={caption} /></p>}
    </div>
  );
}

function Calc({ title, rows }) {
  return (
    <div className="my-3 border border-indigo-200 rounded bg-indigo-50 p-3">
      <p className="text-xs uppercase tracking-wide text-indigo-800 font-semibold mb-2">{title}</p>
      {rows.map((r, i) => (
        <div key={i} className="flex flex-wrap items-baseline gap-2 mb-1.5 text-sm">
          <span className="text-xs bg-indigo-100 text-indigo-900 rounded px-1.5 py-0.5">{r.origin}</span>
          <span className="font-mono">{r.expr}</span>
          <span className="font-mono font-semibold">{r.value}</span>
        </div>
      ))}
    </div>
  );
}

function Blocks({ blocks, widgets }) {
  return (
    <div>
      {blocks.map((b, i) => {
        switch (b.t) {
          case "p": return <p key={i} className="mb-2"><Rich text={b.text} /></p>;
          case "h": return <h3 key={i} className="font-semibold mt-4 mb-1 text-indigo-900">{b.text}</h3>;
          case "eq": return <pre key={i} className="font-mono text-sm bg-neutral-100 border border-neutral-300 rounded p-3 my-2 whitespace-pre-wrap">{b.text}</pre>;
          case "box": return (
            <div key={i} className={"border-l-4 p-3 rounded text-sm my-2 " + KIND[b.kind]}>
              {b.title && <b>{b.title} </b>}<Rich text={b.text} />
            </div>);
          case "matrix": return <Matrix key={i} labels={b.labels} M={b.M} hl={b.hl} caption={b.caption} />;
          case "table": return <Table key={i} head={b.head} rows={b.rows} caption={b.caption} />;
          case "calc": return <Calc key={i} title={b.title} rows={b.rows} />;
          case "list": return <ul key={i} className="list-disc ml-5 mb-2 text-sm space-y-1">{b.items.map((t, j) => <li key={j}><Rich text={t} /></li>)}</ul>;
          case "qa": return (
            <div key={i} className="my-2 space-y-2">
              {b.items.map((it, j) => (
                <details key={j} className="border border-neutral-300 rounded p-2 text-sm">
                  <summary className="cursor-pointer font-semibold"><Rich text={it.q} /></summary>
                  <div className="mt-2"><Rich text={it.a} /></div>
                </details>))}
            </div>);
          case "widget": { const Wg = widgets[b.name]; return <Wg key={i} {...b.props} />; }
          default: return null;
        }
      })}
    </div>
  );
}

function Stepper({ step, setStep, total }) {
  return (
    <div className="flex items-center justify-between mt-6">
      <button
        onClick={() => setStep(s => Math.max(0, s - 1))}
        disabled={step === 0}
        className="px-4 py-2 rounded bg-neutral-200 text-neutral-800 font-semibold disabled:opacity-40 disabled:cursor-not-allowed hover:bg-neutral-300"
      >← Anterior</button>
      <div className="flex gap-1.5">
        {Array.from({ length: total }).map((_, i) => (
          <span key={i} className={"w-2.5 h-2.5 rounded-full " + (i === step ? "bg-indigo-700" : "bg-neutral-300")}></span>
        ))}
      </div>
      <button
        onClick={() => setStep(s => Math.min(total - 1, s + 1))}
        disabled={step === total - 1}
        className="px-4 py-2 rounded bg-indigo-700 text-white font-semibold disabled:opacity-40 disabled:cursor-not-allowed hover:bg-indigo-800"
      >Próximo →</button>
    </div>
  );
}

function StepsView({ steps, widgets }) {
  const [step, setStep] = useState(0);
  const s = steps[Math.min(step, steps.length - 1)];
  return (
    <div className="border border-neutral-300 rounded-xl p-6 bg-white fadein" key={step}>
      <p className="text-xs uppercase tracking-wide text-neutral-500 mb-1">Passo {step + 1} de {steps.length}</p>
      <h2 className="text-lg font-bold mb-3">{s.title}</h2>
      <Blocks blocks={s.blocks} widgets={widgets} />
      <Stepper step={step} setStep={setStep} total={steps.length} />
    </div>
  );
}

// ---- cálculo puro (testável fora do navegador) ----
function computeMetrics(M) {
  const k = M.length;
  const n = M.reduce((a, r) => a + r.reduce((x, y) => x + y, 0), 0);
  const classes = [];
  for (let i = 0; i < k; i++) {
    const vp = M[i][i];
    let colsum = 0; for (let r = 0; r < k; r++) colsum += M[r][i];
    const rowsum = M[i].reduce((x, y) => x + y, 0);
    const fp = colsum - vp, fn = rowsum - vp, vn = n - vp - fp - fn;
    const P = vp + fp > 0 ? vp / (vp + fp) : null;
    const R = vp + fn > 0 ? vp / (vp + fn) : null;
    const S = vn + fp > 0 ? vn / (vn + fp) : null;
    const F1 = (P !== null && R !== null && P + R > 0) ? 2 * P * R / (P + R) : null;
    classes.push({ vp, fp, fn, vn, P, R, S, F1, sup: rowsum });
  }
  const diag = classes.reduce((a, c) => a + c.vp, 0);
  const meanOf = (key) => classes.some(c => c[key] === null) ? null : classes.reduce((a, c) => a + c[key], 0) / k;
  const wOf = (key) => classes.some(c => c[key] === null) ? null : classes.reduce((a, c) => a + c[key] * c.sup, 0) / n;
  return {
    n, k, classes, acc: n > 0 ? diag / n : null,
    macro: { P: meanOf("P"), R: meanOf("R"), F1: meanOf("F1") },
    weighted: { P: wOf("P"), R: wOf("R"), F1: wOf("F1") },
  };
}
const f3 = (x) => x === null ? "indefinida" : x.toFixed(3).replace(".", ",");
"""

TEMPLATE = """<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<title>__TITLE__</title>
<script src="https://cdn.tailwindcss.com"></script>
<script src="https://unpkg.com/react@18/umd/react.development.js" crossorigin></script>
<script src="https://unpkg.com/react-dom@18/umd/react-dom.development.js" crossorigin></script>
<script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
<style>
  body { font-family: -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif; }
  @keyframes fadein { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
  .fadein { animation: fadein .35s ease-out; }
</style>
__MARK__
</head>
<body class="bg-neutral-50 text-neutral-900">

__NAV__

<div class="ml-52">
<div id="root"></div>
</div>

<script type="text/babel">
__COMMON__
const DATA = __DATA__;
__APP__
ReactDOM.createRoot(document.getElementById('root')).render(<App />);
</script>
</body>
</html>
"""

def write_page(fname, title, data, app_js):
    path = os.path.join(OUT, fname)
    if os.path.exists(path):
        if MARK not in open(path, encoding="utf-8").read():
            raise SystemExit(f"RECUSA sobrescrever arquivo existente que não é meu: {fname}")
    dj = json.dumps(data, ensure_ascii=False).replace("</", "<\\/")
    html = (TEMPLATE.replace("__TITLE__", title).replace("__MARK__", MARK).replace("__NAV__", get_nav())
            .replace("__COMMON__", COMMON_JS).replace("__DATA__", dj).replace("__APP__", app_js))
    assert "�" not in html
    open(path, "w", encoding="utf-8").write(html)
    return path

SIMPLE_APP = r"""
const WIDGETS = { picker: ClassPicker };
function App() {
  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold text-indigo-950 mb-1">{DATA.titulo}</h1>
      <p className="text-sm text-neutral-600 mb-6">{DATA.sub}</p>
      <StepsView steps={DATA.steps} widgets={WIDGETS} />
    </div>
  );
}
"""

PICKER_JS = r"""
function ClassPicker({ labels, M, intro }) {
  const [i, setI] = useState(1);
  const k = M.length;
  const m = computeMetrics(M);
  const c = m.classes[i];
  const hl = {};
  for (let r = 0; r < k; r++) for (let q = 0; q < k; q++)
    hl[r + "," + q] = (r === i && q === i) ? "vp" : r === i ? "fn" : q === i ? "fp" : "vn";
  return (
    <div className="my-3">
      {intro && <p className="mb-2 text-sm"><Rich text={intro} /></p>}
      <div className="flex gap-2 mb-2">
        {labels.map((l, j) => (
          <button key={j} onClick={() => setI(j)}
            className={"px-3 py-1 rounded text-sm font-semibold " + (i === j ? "bg-indigo-700 text-white" : "bg-neutral-200 hover:bg-neutral-300")}>Classe {l}</button>
        ))}
      </div>
      <Matrix labels={labels} M={M} hl={hl} caption="Verde = VP · laranja = FN (resto da linha) · vermelho = FP (resto da coluna) · cinza = VN (o que sobra)" />
      <p className="text-sm font-mono">VP = {c.vp} · FP = {c.fp} · FN = {c.fn} · VN = {c.vn}</p>
    </div>
  );
}
"""
