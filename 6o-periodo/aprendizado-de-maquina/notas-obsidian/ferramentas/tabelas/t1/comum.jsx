const { useState } = React;
const SHOW_ALL = typeof window !== "undefined" && window.__SHOW_ALL__ === true;

function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { [a, b] = [b, a % b]; } return a; }
function frac(n, d) { if (d === 0) return null; const g = gcd(n, d) || 1; return { n: n / g, d: d / g }; }
function fstr(f) { return f === null || f === undefined ? "indefinida (0/0)" : (f.d === 1 ? String(f.n) : f.n + "/" + f.d); }
function dec(x, k = 3) { return x === null || x === undefined ? "—" : Number(x).toFixed(k).replace(".", ","); }
function fdec(f, k = 3) { return f === null || f === undefined ? "—" : dec(f.n / f.d, k); }
function same(a, b) { if (a === null || b === null) return a === b; return a.n === b.n && a.d === b.d; }

function Rich({ text }) {
  const parts = String(text).split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return <>{parts.map((p, i) =>
    p.startsWith("**") ? <b key={i}>{p.slice(2, -2)}</b>
    : p.startsWith("`") ? <code key={i} className="font-mono bg-neutral-100 px-1 rounded">{p.slice(1, -1)}</code>
    : <span key={i}>{p}</span>)}</>;
}
const KIND = { def: "border-emerald-500 bg-emerald-50", warn: "border-amber-500 bg-amber-50", red: "border-red-500 bg-red-50", blue: "border-blue-500 bg-blue-50", comp: "border-purple-500 bg-purple-50" };
function Box({ kind = "blue", title, children }) {
  return <div className={"border-l-4 rounded p-3 my-3 text-base " + KIND[kind]}>{title && <b>{title} </b>}{children}</div>;
}
function Comp() { return <span className="text-sm font-semibold bg-purple-100 text-purple-800 rounded-full px-2 mx-1">complemento</span>; }

function Stepper({ steps }) {
  const [n, setN] = useState(SHOW_ALL ? steps.length : 1);
  return (
    <div>
      {steps.slice(0, n).map((s, i) => (
        <section key={i} className="fadein bg-white border border-neutral-200 rounded-lg p-5 my-5">
          <h2 className="text-xl font-bold mb-2"><span className="text-neutral-400 mr-2">{i + 1}.</span>{s.title}</h2>
          <div className="text-base leading-relaxed">{s.body}</div>
        </section>
      ))}
      <div className="flex gap-2 my-6 sticky bottom-3">
        <button className="px-4 py-2 rounded bg-neutral-200 text-base disabled:opacity-40" disabled={n <= 1} onClick={() => setN(n - 1)}>Anterior</button>
        <button className="px-4 py-2 rounded bg-neutral-900 text-white text-base disabled:opacity-40" disabled={n >= steps.length} onClick={() => setN(n + 1)}>Próximo passo ({n}/{steps.length})</button>
        <button className="px-4 py-2 rounded bg-neutral-200 text-base disabled:opacity-40" disabled={n >= steps.length} onClick={() => setN(steps.length)}>Mostrar tudo</button>
      </div>
    </div>
  );
}

function Reveal({ label = "Mostrar o resultado", children }) {
  const [open, setOpen] = useState(SHOW_ALL);
  return open ? <div className="fadein">{children}</div>
    : <button className="px-3 py-1.5 rounded bg-amber-200 text-base my-2" onClick={() => setOpen(true)}>{label}</button>;
}

function parseResposta(txt) {
  const t = String(txt).trim().replace("%", "").replace(",", ".");
  if (!t) return null;
  if (t.includes("/")) { const [a, b] = t.split("/").map(Number); return b ? a / b : null; }
  const v = Number(t); return isNaN(v) ? null : v;
}

function Treino({ perguntas, render }) {
  const [resp, setResp] = useState({});
  const acertos = perguntas.filter((p, i) => resp[i] && resp[i].ok).length;
  return (
    <div>
      <p className="mb-3 text-base">Responda sem olhar a explicação acima. A resposta aparece na hora. <b>Acertos: {acertos}/{perguntas.length}</b></p>
      {perguntas.map((p, i) => (
        <div key={i} className="border border-neutral-200 rounded p-4 my-3 bg-white">
          <p className="mb-2 text-base"><b>{i + 1}.</b> <Rich text={p.texto} /></p>
          {render(p, i, resp[i], (r) => setResp({ ...resp, [i]: r }))}
          {resp[i] && <p className={"mt-2 text-base " + (resp[i].ok ? "text-emerald-700" : "text-red-700")}>{resp[i].ok ? "Certo. " : "Ainda não. "}<Rich text={p.explica} /></p>}
        </div>
      ))}
    </div>
  );
}

function NumInput({ p, onAnswer }) {
  const [v, setV] = useState("");
  const conferir = () => { const x = parseResposta(v); onAnswer({ ok: x !== null && Math.abs(x - p.valor) < (p.tol || 1e-6) }); };
  return (
    <div className="flex gap-2 items-center">
      <input className="border border-neutral-400 rounded px-2 py-1 text-base w-40" value={v} placeholder="ex.: 9/19 ou 0,474" onChange={(e) => setV(e.target.value)} onKeyDown={(e) => e.key === "Enter" && conferir()} />
      <button className="px-3 py-1 rounded bg-neutral-900 text-white text-base" onClick={conferir}>Conferir</button>
    </div>
  );
}
