
// ======== componentes extras: Lista 2 (como ler a tabela do professor) ========
function Reveal({ label, blocks, widgets }) {
  const [open, setOpen] = useState(typeof window !== "undefined" && window.__REVEAL_ALL__ ? true : false);
  return (
    <div className="my-3">
      {!open && <button onClick={() => setOpen(true)} className="px-3 py-1.5 rounded bg-amber-400 hover:bg-amber-500 text-amber-950 text-sm font-semibold">{label || "Mostrar o resultado"}</button>}
      {open && <div className="fadein border-l-4 border-amber-400 pl-3"><Blocks blocks={blocks} widgets={widgets} /></div>}
    </div>
  );
}

// Reproduz o desenho do professor. layout: "lista" (Predito em cima, Real na lateral),
// "prova" (canto Real \ Predito), "slide7" (colunas = Real, linhas = Predição).
function ProfMatrix({ labels, M, layout, caption }) {
  const k = labels.length;
  const cell = "px-4 py-2 text-center font-mono";
  const lab = "px-3 py-2 font-bold text-center";
  let table;
  if (layout === "prova") {
    table = (
      <table className="text-sm border border-neutral-500 border-collapse bg-white">
        <thead><tr>
          <th className="px-3 py-2 border border-neutral-500 font-bold text-xs">Real \ Predito</th>
          {labels.map((l, j) => <th key={j} className={lab + " border border-neutral-500"}>{l}</th>)}
        </tr></thead>
        <tbody>{M.map((r, i) => (
          <tr key={i}><th className={lab + " border border-neutral-500"}>{labels[i]}</th>
            {r.map((v, j) => <td key={j} className={cell + " border border-neutral-500"}>{v}</td>)}</tr>))}
        </tbody>
      </table>);
  } else {
    const top = layout === "slide7" ? "Classe real" : "Predito";
    const side = layout === "slide7" ? "Predição" : "Real";
    table = (
      <table className="text-sm bg-white">
        <tbody>
          <tr><td></td><td></td><td colSpan={k} className="text-center font-bold pb-1 text-indigo-800">{top}</td></tr>
          <tr><td></td><td></td>{labels.map((l, j) => <td key={j} className={lab}>{l}</td>)}</tr>
          {M.map((r, i) => (
            <tr key={i}>
              {i === 0 && <td rowSpan={k} className="px-3 font-bold align-middle text-indigo-800">{side}</td>}
              <td className={lab}>{labels[i]}</td>
              {r.map((v, j) => <td key={j} className={cell}>{v}</td>)}
            </tr>))}
        </tbody>
      </table>);
  }
  return (
    <div className="my-3 overflow-x-auto">
      <div className="inline-block border border-dashed border-neutral-400 rounded p-3 bg-white">{table}</div>
      {caption && <p className="text-xs text-neutral-500 mt-1"><Rich text={caption} /></p>}
    </div>);
}

const TAGC = { VP: "bg-emerald-200", FP: "bg-red-200", FN: "bg-orange-200", VN: "bg-neutral-100" };
function tagOf(i, j, f) { return i === f && j === f ? "VP" : j === f ? "FP" : i === f ? "FN" : "VN"; }

// Matriz anotada: cada celula com o papel (VP/FP/FN/VN) da classe 'focus', mais somas de linha e coluna.
function AMatrix({ labels, M, focus, caption, wrong }) {
  const k = labels.length;
  const rows = M.map(r => r.reduce((a, b) => a + b, 0));
  const cols = labels.map((_, j) => M.reduce((a, r) => a + r[j], 0));
  const th = "p-2 border border-neutral-300 bg-neutral-100 text-xs";
  return (
    <div className="my-3 overflow-x-auto">
      <table className={"text-sm border-collapse " + (wrong ? "border-2 border-red-500" : "border border-neutral-300")}>
        <thead><tr>
          <th className={th + " text-left"}>{wrong ? "LIDO ERRADO: coluna tratada como Real" : "linha = Real ↓ · coluna = Predito →"}</th>
          {labels.map((l, j) => <th key={j} className={th}>{wrong ? "real " : "previu "}{l}</th>)}
          <th className={th + " bg-indigo-50"}>Σ linha</th>
        </tr></thead>
        <tbody>
          {M.map((r, i) => (
            <tr key={i}>
              <th className={th + " text-left"}>{wrong ? "previu " : "era "}{labels[i]}</th>
              {r.map((v, j) => {
                const t = tagOf(i, j, focus);
                return (<td key={j} className={"p-2 border border-neutral-300 text-center " + TAGC[t]}>
                  <div className="font-mono font-semibold">{v}</div>
                  <div className="text-[10px] font-bold">{t}</div>
                </td>);
              })}
              <td className="p-2 border border-neutral-300 text-center font-mono bg-indigo-50">{rows[i]}</td>
            </tr>))}
          <tr>
            <th className={th + " text-left bg-indigo-50"}>Σ coluna</th>
            {cols.map((c, j) => <td key={j} className="p-2 border border-neutral-300 text-center font-mono bg-indigo-50">{c}</td>)}
            <td className="p-2 border border-neutral-300 text-center font-mono bg-indigo-100">{rows.reduce((a, b) => a + b, 0)}</td>
          </tr>
        </tbody>
      </table>
      {caption && <p className="text-xs text-neutral-500 mt-1"><Rich text={caption} /></p>}
    </div>);
}

// One-vs-rest: escolha a classe e veja VP, FP, FN, VN e as metricas (valores calculados em Python, fracoes exatas).
function OVR({ labels, M, per }) {
  const [f, setF] = useState(0);
  const x = per[f];
  return (
    <div className="my-3 border border-neutral-300 rounded p-3 bg-neutral-50">
      <div className="flex flex-wrap gap-2 mb-2">
        <span className="text-sm text-neutral-600">Classe positiva:</span>
        {labels.map((l, i) => (
          <button key={i} onClick={() => setF(i)} className={"px-3 py-1 rounded text-sm font-semibold " + (i === f ? "bg-indigo-700 text-white" : "bg-white border border-neutral-300 hover:bg-neutral-100")}>{l}</button>))}
      </div>
      <AMatrix labels={labels} M={M} focus={f} />
      <p className="text-sm"><b>Classe {labels[f]}:</b> VP = {x.vp} · FP = {x.fp} (resto da coluna) · FN = {x.fn} (resto da linha) · VN = {x.vn} (o resto)</p>
      <p className="text-sm font-mono">precisão = {x.P} · recall = {x.R} · especificidade = {x.S} · F1 = {x.F1}</p>
    </div>);
}
const WIDGETS = { OVR };
