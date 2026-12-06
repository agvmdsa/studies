
// ===================== Gabarito animado — Lista de Exercícios 1 (KNN) =====================
// Números: gerados por /tmp/listas-work/l1/calc.py (frações exatas) e embutidos em D.
// O próprio JS refaz as contas principais (checkData) e lança erro se divergir do Python.
const { useState } = React;
const D = {"q1": {"train": [["P1", 25, 2000, "A"], ["P2", 30, 2500, "A"], ["P3", 45, 4000, "B"], ["P4", 50, 4500, "B"], ["P5", 35, 3000, "A"]], "p6": [40, 3500], "rows": [{"p": "P1", "idade": 25, "renda": 2000, "cls": "A", "da": -15, "dr": -1500, "da2": 225, "dr2": 2250000, "soma": 2250225, "d": 1500.0749981250938, "d_br": "1500,0750", "share_renda": "99,99"}, {"p": "P2", "idade": 30, "renda": 2500, "cls": "A", "da": -10, "dr": -1000, "da2": 100, "dr2": 1000000, "soma": 1000100, "d": 1000.0499987500625, "d_br": "1000,0500", "share_renda": "99,99"}, {"p": "P3", "idade": 45, "renda": 4000, "cls": "B", "da": 5, "dr": 500, "da2": 25, "dr2": 250000, "soma": 250025, "d": 500.02499937503126, "d_br": "500,0250", "share_renda": "99,99"}, {"p": "P4", "idade": 50, "renda": 4500, "cls": "B", "da": 10, "dr": 1000, "da2": 100, "dr2": 1000000, "soma": 1000100, "d": 1000.0499987500625, "d_br": "1000,0500", "share_renda": "99,99"}, {"p": "P5", "idade": 35, "renda": 3000, "cls": "A", "da": -5, "dr": -500, "da2": 25, "dr2": 250000, "soma": 250025, "d": 500.02499937503126, "d_br": "500,0250", "share_renda": "99,99"}], "order": ["P3", "P5", "P2", "P4", "P1"], "k5": [3, 2]}, "q2": {"mm": [{"p": "P1", "na": "0,1250", "nr": "0,1111", "da": "-3/8", "dr": "-1/6", "da_br": "−0,3750", "dr_br": "−0,1667", "soma": "97/576", "soma_br": "0,168403", "d": 0.4103690750748377, "d_br": "0,4104", "share_idade": "83,5"}, {"p": "P2", "na": "0,2500", "nr": "0,1667", "da": "-1/4", "dr": "-1/9", "da_br": "−0,2500", "dr_br": "−0,1111", "soma": "97/1296", "soma_br": "0,074846", "d": 0.2735793833832251, "d_br": "0,2736", "share_idade": "83,5"}, {"p": "P3", "na": "0,6250", "nr": "0,3333", "da": "1/8", "dr": "1/18", "da_br": "0,1250", "dr_br": "0,0556", "soma": "97/5184", "soma_br": "0,018711", "d": 0.13678969169161256, "d_br": "0,1368", "share_idade": "83,5"}, {"p": "P4", "na": "0,7500", "nr": "0,3889", "da": "1/4", "dr": "1/9", "da_br": "0,2500", "dr_br": "0,1111", "soma": "97/1296", "soma_br": "0,074846", "d": 0.2735793833832251, "d_br": "0,2736", "share_idade": "83,5"}, {"p": "P5", "na": "0,3750", "nr": "0,2222", "da": "-1/8", "dr": "-1/18", "da_br": "−0,1250", "dr_br": "−0,0556", "soma": "97/5184", "soma_br": "0,018711", "d": 0.13678969169161256, "d_br": "0,1368", "share_idade": "83,5"}], "p6_mm": ["0,5000", "0,2778"], "p6_mm_frac": ["1/2", "5/18"], "z": {"mu_a": "37", "mu_r": "3200", "var_a": "86", "var_r": "860000", "sa": "9,2736", "sr": "927,3618", "p6": ["0,3235", "0,3235"], "rows": [{"p": "P1", "za": "−1,2940", "zr": "−1,2940", "d": 2.28747855498907, "d_br": "2,2875"}, {"p": "P2", "za": "−0,7548", "zr": "−0,7548", "d": 1.5249857033260468, "d_br": "1,5250"}, {"p": "P3", "za": "0,8627", "zr": "0,8627", "d": 0.7624928516630234, "d_br": "0,7625"}, {"p": "P4", "za": "1,4018", "zr": "1,4018", "d": 1.5249857033260468, "d_br": "1,5250"}, {"p": "P5", "za": "−0,2157", "zr": "−0,2157", "d": 0.7624928516630234, "d_br": "0,7625"}]}, "linear": true, "share_renda_bruto": ["99,99", "99,99", "99,99", "99,99", "99,99"]}, "q3": [{"k": 1, "tr": 100, "te": 65, "gap": 35}, {"k": 3, "tr": 92, "te": 85, "gap": 7}, {"k": 10, "tr": 80, "te": 78, "gap": 2}], "q4": {"x": 75, "rows": [{"area": 50, "preco": 200, "d": 25}, {"area": 60, "preco": 220, "d": 15}, {"area": 70, "preco": 250, "d": 5}, {"area": 80, "preco": 300, "d": 5}, {"area": 90, "preco": 320, "d": 15}], "cases": {"com60": {"idx": [2, 3, 1], "precos": [250, 300, 220], "dists": [5, 5, 15], "soma": 770, "media": "770/3", "media_br": "256,67", "wmedia": "1870/7", "wmedia_br": "267,14", "wnum": "374/3", "wden": "7/15"}, "com90": {"idx": [2, 3, 4], "precos": [250, 300, 320], "dists": [5, 5, 15], "soma": 870, "media": "290", "media_br": "290,00", "wmedia": "1970/7", "wmedia_br": "281,43", "wnum": "394/3", "wden": "7/15"}, "k2": {"idx": [2, 3], "precos": [250, 300], "dists": [5, 5], "soma": 550, "media": "275", "media_br": "275,00", "wmedia": "275", "wmedia_br": "275,00", "wnum": "110", "wden": "2/5"}, "k4": {"idx": [2, 3, 1, 4], "precos": [250, 300, 220, 320], "dists": [5, 5, 15, 15], "soma": 1090, "media": "545/2", "media_br": "272,50", "wmedia": "1095/4", "wmedia_br": "273,75", "wnum": "146", "wden": "8/15"}}, "tree": {"cands": [{"t": 55, "esq": [200], "dir": [220, 250, 300, 320], "mesq": "200,00", "mdir": "272,50", "sse": "6275", "sse_br": "6275,00"}, {"t": 65, "esq": [200, 220], "dir": [250, 300, 320], "mesq": "210,00", "mdir": "290,00", "sse": "2800", "sse_br": "2800,00"}, {"t": 75, "esq": [200, 220, 250], "dir": [300, 320], "mesq": "223,33", "mdir": "310,00", "sse": "4400/3", "sse_br": "1466,67"}, {"t": 85, "esq": [200, 220, 250, 300], "dir": [320], "mesq": "242,50", "mdir": "320,00", "sse": "5675", "sse_br": "5675,00"}], "best": 75, "pred75": "223,33"}}, "q5": {"dx": 3, "dy": 4, "eu2": 25, "eu": 5.0, "man": 7, "cheb": 4, "ex": {"c1": [3, 3], "c2": [5, 0], "eu2_c1": 18, "eu2_c2": 25, "eu_c1": "4,243", "eu_c2": "5,000", "man_c1": 6, "man_c2": 5}}, "q10": [{"dim": 1, "lado": "0,100", "diag": "1,00"}, {"dim": 2, "lado": "0,316", "diag": "1,41"}, {"dim": 3, "lado": "0,464", "diag": "1,73"}, {"dim": 10, "lado": "0,794", "diag": "3,16"}, {"dim": 100, "lado": "0,977", "diag": "10,00"}]};
const REVEAL_ALL = typeof globalThis !== "undefined" && globalThis.__REVEAL_ALL__ === true;

// ---------- conferência JS x Python ----------
function checkData() {
  const p6 = D.q1.p6;
  D.q1.train.forEach((t, i) => {
    const s = (t[1] - p6[0]) ** 2 + (t[2] - p6[1]) ** 2;
    if (s !== D.q1.rows[i].soma) throw new Error("Divergência Q1 " + t[0]);
    if (Math.abs(Math.sqrt(s) - D.q1.rows[i].d) > 1e-9) throw new Error("Divergência Q1 raiz " + t[0]);
  });
  D.q4.rows.forEach((r) => { if (Math.abs(D.q4.x - r.area) !== r.d) throw new Error("Divergência Q4 " + r.area); });
  const eu = Math.sqrt(3 * 3 + 4 * 4);
  if (eu !== D.q5.eu || 3 + 4 !== D.q5.man) throw new Error("Divergência Q5");
  const c = D.q4.cases.com60;
  if (Math.abs((250 + 300 + 220) / 3 - Number(c.media_br.replace(",", "."))) > 0.006) throw new Error("Divergência Q4 média");
}
checkData();

// ---------- componentes de layout (mesmo padrão das Listas 5 e 6) ----------
const BOX_STYLES = {
  def: ["border-emerald-500 bg-emerald-50", "Definição"],
  warn: ["border-red-500 bg-red-50", "Pegadinha"],
  conn: ["border-blue-500 bg-blue-50", "Conexão"],
  formula: ["border-amber-500 bg-amber-50", "Fórmula"],
  compl: ["border-purple-500 bg-purple-50", "Complemento"],
};
function Box({ kind, label, children }) {
  const [cls, defaultLabel] = BOX_STYLES[kind];
  return (
    <div className={"border-l-4 p-3 rounded text-sm my-2 " + cls}>
      <b>{label || defaultLabel}:</b> {children}
    </div>
  );
}
function SimpleTable({ columns, rows, highlightRow = -1 }) {
  return (
    <table className="w-full text-sm border-collapse my-2">
      <thead>
        <tr className="bg-neutral-800 text-white">
          {columns.map((c, i) => <th key={i} className="px-2 py-1.5 text-left">{c.label}</th>)}
        </tr>
      </thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={i} className={"border-b border-neutral-200 " + (i === highlightRow || r._hl ? "bg-amber-100" : "")}>
            {columns.map((c, j) => <td key={j} className="px-2 py-1.5">{r[c.key]}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
function Eq({ children }) {
  return <p className="font-mono text-[13px] bg-white border border-neutral-200 rounded px-2 py-1 overflow-x-auto">{children}</p>;
}
const C = ({ children }) => <span className="inline-block text-[10px] font-bold rounded px-1.5 py-0.5 bg-purple-100 text-purple-900 ml-1">{children || "complemento"}</span>;

// ---------- "De onde vem cada valor" ----------
const FONTE_STYLE = { enun: ["bg-blue-100 text-blue-900", "enunciado"], tab: ["bg-blue-100 text-blue-900", "tabela"], ant: ["bg-amber-100 text-amber-900", "item anterior"], agora: ["bg-emerald-100 text-emerald-900", "calculado agora"], regra: ["bg-neutral-200 text-neutral-800", "regra"] };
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
      <p className="text-xs text-neutral-500">Azul = dado pela questão (enunciado ou tabela) · âmbar = calculado em um item acima · verde = sai da conta deste item · cinza = regra.</p>
    </div>
  );
}

// ---------- tabelas no formato do professor ----------
// Reproduz a tabela como ela aparece na lista: grade preta, cabeçalho em negrito, valores alinhados à esquerda.
function ProfTable({ head, rows }) {
  return (
    <div className="overflow-x-auto my-2">
      <table className="border-collapse bg-white text-sm" style={{ fontFamily: "Helvetica, Arial, sans-serif" }}>
        <thead><tr>{head.map((h, i) => <th key={i} className="border border-black px-6 py-3 text-center font-bold">{h}</th>)}</tr></thead>
        <tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j} className="border border-black px-3 py-3 text-left min-w-[90px]">{c}</td>)}</tr>)}</tbody>
      </table>
      <p className="text-xs text-neutral-500 mt-1">Assim está na lista do professor.</p>
    </div>
  );
}
// Papéis de coluna: o que cada coluna é e o que você faz com ela.
const ROLE = {
  nome: ["bg-neutral-100", "bg-neutral-300 text-neutral-900", "nome da linha"],
  atrib: ["bg-sky-50", "bg-sky-200 text-sky-900", "atributo (entra na distância)"],
  rotulo: ["bg-amber-50", "bg-amber-200 text-amber-900", "rótulo (só no voto)"],
  alvo: ["bg-emerald-50", "bg-emerald-200 text-emerald-900", "alvo (entra na média)"],
  param: ["bg-neutral-100", "bg-neutral-300 text-neutral-900", "o modelo (valor de k)"],
  medida: ["bg-violet-50", "bg-violet-200 text-violet-900", "resultado medido"],
};
function AnnotTable({ head, rows, roles, notes = null, rowNote = null }) {
  return (
    <div className="overflow-x-auto my-2">
      <table className="border-collapse bg-white text-sm">
        <thead>
          <tr>{head.map((h, i) => <th key={i} className={"border border-neutral-500 px-4 py-2 text-center font-bold " + ROLE[roles[i]][0]}>{h}</th>)}{rowNote && <th className="px-2 py-2 text-left text-xs text-neutral-500 font-normal">cada linha é…</th>}</tr>
          <tr>{head.map((h, i) => <th key={i} className={"border border-neutral-500 px-2 py-1 " + ROLE[roles[i]][0]}><span className={"inline-block text-[10px] font-bold rounded px-1.5 py-0.5 " + ROLE[roles[i]][1]}>{ROLE[roles[i]][2]}</span></th>)}{rowNote && <th></th>}</tr>
        </thead>
        <tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j} className={"border border-neutral-400 px-3 py-1.5 text-left " + ROLE[roles[j]][0]}>{c}</td>)}{rowNote && <td className="px-2 py-1 text-xs text-neutral-600">{rowNote(i)}</td>}</tr>)}</tbody>
      </table>
      {notes && <ul className="list-disc ml-5 text-sm mt-2 space-y-1">{notes.map((n, i) => <li key={i}>{n}</li>)}</ul>}
    </div>
  );
}
function Erros({ items }) {
  return <Box kind="warn" label="Leituras erradas mais comuns"><ul className="list-disc ml-5 mt-1 space-y-1">{items.map((x, i) => <li key={i}>{x}</li>)}</ul></Box>;
}

// ---------- framework de gabaritos animados (mesmo das Listas 5 e 6) ----------
const GabCtx = React.createContext({ open: 0, close: 0 });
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
    const id = setTimeout(() => setK((v) => Math.min(n, v + 1)), 1800);
    return () => clearTimeout(id);
  }, [playing, k, n]);
  return (
    <div className="border border-indigo-200 rounded-lg bg-white p-3 my-2">
      <div className="flex items-center gap-2 flex-wrap mb-2">
        <button onClick={() => { setPlaying(false); setK((v) => Math.max(0, v - 1)); }} disabled={k === 0} className="px-3 py-1 rounded bg-neutral-200 text-sm font-semibold disabled:opacity-40">← Voltar</button>
        <button onClick={() => { setPlaying(false); setK((v) => Math.min(n, v + 1)); }} disabled={k === n} className="px-3 py-1 rounded bg-indigo-700 text-white text-sm font-semibold disabled:opacity-40">Próximo passo →</button>
        <button onClick={() => { if (k >= n) setK(0); setPlaying((p) => !p); }} className="px-3 py-1 rounded bg-amber-200 text-amber-900 text-sm font-semibold">{playing ? "⏸ Pausar" : "▶ Tocar"}</button>
        <button onClick={() => { setPlaying(false); setK(n); }} className="px-3 py-1 rounded text-neutral-600 text-sm hover:text-neutral-900">Mostrar o resultado</button>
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
          <p className="text-sm"><span className="inline-block bg-indigo-700 text-white text-xs font-bold rounded px-2 py-0.5 mr-2">{p.label})</span>{p.prompt}</p>
          <StepPlayer steps={p.steps} answer={p.answer} />
        </div>
      ))}
      {!q.parts && q.steps && <StepPlayer steps={q.steps} answer={q.answer} />}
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
        <Box kind="def" label="Como usar">Cada item tem um <b>passo a passo animado</b>: tente no papel, depois use <b>Próximo passo</b> (ou ▶ Tocar) para ver a solução se construir. A <b>Resposta</b> aparece no fim. Enunciados copiados da lista do professor. Em toda questão com tabela, um passo <b>Como ler esta tabela</b> mostra a tabela do jeito que o professor desenha e depois a mesma tabela anotada: o que é cada linha, o que é cada coluna e qual número vai para qual fórmula.</Box>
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

// ===================== FOLHA DE FÓRMULAS =====================
function FormulasLista() {
  return (
    <div className="mb-4">
      <Box kind="formula" label="As fórmulas desta lista e de onde vem cada termo (consulta rápida)">
        <div className="overflow-x-auto mt-1">
          <SimpleTable columns={[{ label: "O que calcular", key: "o" }, { label: "Fórmula", key: "f" }, { label: "De onde pegar cada termo", key: "d" }]} rows={[
            { o: "Distância Euclidiana (slide 13)", f: "d(x, y) = √( Σ (xᵢ − yᵢ)² )", d: "x = o ponto novo (o que o enunciado manda classificar); y = uma linha da tabela de treino, uma de cada vez; i percorre só as colunas de atributo (nunca o nome nem a classe)." },
            { o: "Distância Manhattan (slide 13)", f: "d(x, y) = Σ |xᵢ − yᵢ|", d: "Os mesmos termos; soma as diferenças em módulo, sem quadrado e sem raiz." },
            { o: "Minkowski (slide 13)", f: "d = ( Σ |xᵢ − yᵢ|ᵖ )^(1/p)", d: "p = 1 dá Manhattan; p = 2 dá Euclidiana." },
            { o: "Classificação (slides 9 e 11)", f: "classe = a mais comum entre os k vizinhos", d: "k: enunciado. Vizinhos: as k MENORES distâncias. Conte a coluna Classe só desses k." },
            { o: "Regressão (slides 8 e 11)", f: "ŷ = (y₁ + … + y_k) / k", d: "y = coluna do alvo (ex.: Preço) dos k vizinhos. A distância usa só a coluna do atributo (ex.: Área)." },
            { o: "Média ponderada por distância", f: "ŷ = Σ (yᵢ/dᵢ) / Σ (1/dᵢ)", d: "dᵢ = distância de cada vizinho; peso = 1/dᵢ (mais perto, mais peso). (complemento)" },
            { o: "Padronização / StandardScaler (slide 21)", f: "z = (x − μ) / σ", d: "μ e σ: média e desvio padrão da coluna, calculados só no treino (σ populacional, divisor N)." },
            { o: "Min-max", f: "x′ = (x − mín) / (máx − mín)", d: "mín e máx da coluna (aqui o enunciado da Q2 dá as faixas). Resultado entre 0 e 1. (complemento)" },
            { o: "Gap treino × teste", f: "gap = acurácia treino − acurácia teste", d: "As duas colunas de uma mesma linha da tabela. Gap grande = overfitting. (complemento; a ideia é do slide 22)" },
          ]} />
        </div>
      </Box>
      <Box kind="conn" label="Achado importante desta lista">O ponto novo da Questão 1, P6 = (40, 3500), fica <b>exatamente no meio</b> de P3 e P5 e também de P2 e P4. Por isso há <b>empates de distância</b> que a lista não menciona: k = 1 e k = 3 dependem de como você desempata. O mesmo acontece no 3º vizinho da Questão 4. Na prova, quando isso acontecer: mostre as distâncias, aponte o empate e declare a regra de desempate que você usou.</Box>
    </div>
  );
}

// ===================== DADOS AUXILIARES =====================
const Q1R = D.q1.rows;
const rowByP = (p) => Q1R.find((r) => r.p === p);
const TRAIN_ROWS = D.q1.train.map((t) => [t[0], String(t[1]), String(t[2]), t[3]]);
const sgn = (v) => (v < 0 ? "(−" + Math.abs(v) + ")" : String(v));
const q1Line = (r) => "d(P6, " + r.p + ") = √( (" + r.idade + " − 40)² + (" + r.renda + " − 3500)² ) = √( " + sgn(r.da) + "² + " + sgn(r.dr) + "² ) = √( " + r.da2 + " + " + r.dr2.toLocaleString("pt-BR") + " ) = √" + r.soma.toLocaleString("pt-BR") + " ≈ " + r.d_br;
const Q1_SORTED = D.q1.order.map(rowByP);

// ===================== QUESTÃO 1 =====================
const Q1 = {
  num: 1, title: "Classificação com KNN (distância Euclidiana)",
  statement: <span>Um modelo KNN será utilizado para classificar se um cliente vai comprar um produto (Classe A ou B), com base em dois atributos: Idade e Renda. Conjunto de treinamento: (tabela abaixo). Classifique o ponto: <b>P6 = (40, 3500)</b>.</span>,
  data: <ProfTable head={["Ponto", "Idade", "Renda", "Classe"]} rows={TRAIN_ROWS} />,
  parts: [
    { label: "a", prompt: "Calcule a distância Euclidiana entre P6 e todos os pontos do conjunto.", steps: [
      { title: "O que este item pede (em português simples)", body: <p>Medir a distância em linha reta entre o ponto novo P6 e <b>cada um</b> dos 5 pontos da tabela. São 5 contas iguais, uma por linha. Guarde as 5 distâncias: os itens b, c e d só reaproveitam esses números.</p> },
      { title: "Como ler esta tabela", body: <div>
        <p>Primeiro, a tabela do jeito que o professor desenhou:</p>
        <ProfTable head={["Ponto", "Idade", "Renda", "Classe"]} rows={TRAIN_ROWS} />
        <p>Agora a mesma tabela anotada. <b>Cada linha é um cliente do treino</b>, ou seja, um ponto no plano (Idade, Renda) com a resposta já conhecida.</p>
        <AnnotTable head={["Ponto", "Idade", "Renda", "Classe"]} rows={TRAIN_ROWS} roles={["nome", "atrib", "atrib", "rotulo"]} rowNote={(i) => "o cliente " + TRAIN_ROWS[i][0] + " = ponto (" + TRAIN_ROWS[i][1] + ", " + TRAIN_ROWS[i][2] + ")"} notes={[
          <span><b>Ponto</b> é só o nome da linha. Não entra em conta nenhuma.</span>,
          <span><b>Idade</b> e <b>Renda</b> são as coordenadas do ponto. São as duas colunas que entram na fórmula da distância, por isso n = 2.</span>,
          <span><b>Classe</b> é a resposta conhecida (o rótulo). Não é número e <b>não entra na distância</b>; ela só é usada depois, na votação do item c.</span>,
          <span><b>P6 não está na tabela</b>: é o ponto novo, o que queremos classificar. Ele vem na mesma ordem dos atributos: P6 = (40, 3500) quer dizer Idade = 40 e Renda = 3500. Ele não tem classe: descobrir a classe dele é a pergunta.</span>,
        ]} />
        <Erros items={["Ler P6 = (40, 3500) ao contrário (como Renda = 40). A ordem é a da lista de atributos do enunciado: Idade, depois Renda.", "Pôr a coluna Classe (A/B) na conta da distância.", "Subtrair a Idade de um ponto da Renda do outro: sempre coluna com coluna (Idade com Idade, Renda com Renda).", "Achar que P1 a P5 são pontos de teste. Eles são o treino; o único teste é P6."]} />
      </div> },
      { title: "De onde vem cada valor", body: <Fonte formulas={["d(P6, Pᵢ) = √( (Idadeᵢ − Idade₆)² + (Rendaᵢ − Renda₆)² )"]} rows={[
        ["Idade₆, Renda₆", "40 ; 3500", "enun", "P6 = (40, 3500), dado no enunciado"],
        ["Idadeᵢ, Rendaᵢ", "uma linha por vez", "tab", "Colunas Idade e Renda da linha Pᵢ"],
        ["n (nº de atributos)", "2", "regra", "Só Idade e Renda. Ponto e Classe não contam"],
        ["d", "5 valores", "agora", "Uma distância por linha, calculada nos próximos passos"],
      ]} /> },
      { title: "A conta completa para P1 (as outras seguem o mesmo molde)", body: <div>
        <p>1) subtraia coluna a coluna · 2) eleve ao quadrado (o sinal some) · 3) some · 4) tire a raiz.</p>
        <Eq>{q1Line(Q1R[0])}</Eq>
        <p>A Idade contribui com {Q1R[0].da2} e a Renda com {Q1R[0].dr2.toLocaleString("pt-BR")}. Guarde isso: a Renda vai dominar (é a Questão 2).</p>
      </div> },
      { title: "As cinco distâncias", body: <div>
        {Q1R.map((r) => <Eq key={r.p}>{q1Line(r)}</Eq>)}
        <SimpleTable columns={[{ label: "Ponto", key: "p" }, { label: "Δ Idade", key: "a" }, { label: "Δ Renda", key: "r" }, { label: "Δ Idade²", key: "a2" }, { label: "Δ Renda²", key: "r2" }, { label: "Soma", key: "s" }, { label: "d", key: "d" }, { label: "Classe", key: "c" }]}
          rows={Q1R.map((r) => ({ p: r.p, a: r.da, r: r.dr, a2: r.da2, r2: r.dr2.toLocaleString("pt-BR"), s: r.soma.toLocaleString("pt-BR"), d: <b>{r.d_br}</b>, c: r.cls }))} />
      </div> },
      { title: "O que esses números já mostram", body: <div>
        <p>Em toda linha a Renda responde por <b>{Q1R[0].share_renda}%</b> da soma dos quadrados. Na prática a distância é só a diferença de Renda; a Idade quase não muda nada. É exatamente o problema de escala do slide 17 e do slide 21 (a Questão 2 trata disso).</p>
        <Box kind="warn" label="Olhe os valores repetidos">P3 e P5 deram a mesma distância ({rowByP("P3").d_br}), e P2 e P4 também ({rowByP("P2").d_br}). Isso vai criar empates nos itens b e d.</Box>
      </div> },
    ], answer: <span>{Q1R.map((r) => r.p + " = " + r.d_br).join("; ")} (P3 e P5 empatados; P2 e P4 empatados).</span> },

    { label: "b", prompt: "Considere k = 3. Quais são os vizinhos mais próximos?", steps: [
      { title: "O que este item pede (em português simples)", body: <p>Ordenar as 5 distâncias do item a, da <b>menor</b> para a maior, e pegar as 3 primeiras. Ainda não é para dizer a classe (isso é o item c).</p> },
      { title: "De onde vem cada valor", body: <Fonte rows={[["k", "3", "enun", "Dado no item"], ["As 5 distâncias", "item a", "ant", "Tabela do item a"]]} /> },
      { title: "Ordenando", body: <SimpleTable columns={[{ label: "Ordem", key: "o" }, { label: "Ponto", key: "p" }, { label: "d", key: "d" }, { label: "Classe", key: "c" }]} rows={Q1_SORTED.map((r, i) => ({ o: i + 1, p: r.p, d: r.d_br, c: r.cls, _hl: i < 3 }))} /> },
      { title: "Há um empate na 3ª vaga", body: <div>
        <p>As duas primeiras vagas são P3 e P5 (ambos com {rowByP("P3").d_br}). A 3ª vaga tem <b>dois candidatos com a mesma distância</b>: P2 (classe A) e P4 (classe B), ambos com {rowByP("P2").d_br}.</p>
        <p>Por que isso acontece: P6 está exatamente no meio dos dois pares.</p>
        <Eq>meio de P3 e P5: ( (45 + 35)/2 ; (4000 + 3000)/2 ) = (40 ; 3500) = P6</Eq>
        <Eq>meio de P2 e P4: ( (30 + 50)/2 ; (2500 + 4500)/2 ) = (40 ; 3500) = P6</Eq>
        <Box kind="warn" label="A lista não fala desse empate">Nada no enunciado diz como desempatar. Não esconda o empate: na prova, mostre as distâncias, diga que P2 e P4 empatam e declare a regra que você usou.</Box>
      </div> },
      { title: "Regras de desempate que você pode declarar", body: <div>
        <SimpleTable columns={[{ label: "Regra", key: "r" }, { label: "Vizinhos", key: "v" }]} rows={[
          { r: "Ordem da tabela (o que aparece primeiro fica): P2 vem antes de P4", v: "P3, P5, P2" },
          { r: "Incluir todos os empatados (passa a ter 4 vizinhos)", v: "P3, P5, P2, P4" },
        ]} />
        <Box kind="compl" label="Complemento">Na biblioteca scikit-learn, quando dois vizinhos têm a mesma distância, a documentação avisa que o resultado depende da ordem dos dados de treino.</Box>
      </div> },
    ], answer: <span>P3 e P5 (d ≈ {rowByP("P3").d_br}) e mais um entre P2 e P4, empatados (d ≈ {rowByP("P2").d_br}). Pela ordem da tabela: <b>P3, P5 e P2</b>.</span> },

    { label: "c", prompt: "Qual será a classe prevista para P6?", steps: [
      { title: "O que este item pede (em português simples)", body: <p>Fazer a votação entre os 3 vizinhos do item b: cada vizinho vota com a sua Classe, e ganha a classe com mais votos.</p> },
      { title: "De onde vem cada valor", body: <Fonte rows={[["Os 3 vizinhos", "P3, P5 e (P2 ou P4)", "ant", "Item b"], ["A classe de cada um", "B, A, A ou B", "tab", "Coluna Classe da tabela"]]} /> },
      { title: "A votação, nos dois desempates", body: <SimpleTable columns={[{ label: "Desempate", key: "d" }, { label: "Votos", key: "v" }, { label: "Resultado", key: "r" }]} rows={[
        { d: "Ordem da tabela → P3, P5, P2", v: "B, A, A → A = 2, B = 1", r: <b>A</b> },
        { d: "Se fosse P4 no lugar de P2", v: "B, A, B → A = 1, B = 2", r: "B" },
        { d: "Todos os empatados (4 vizinhos)", v: "B, A, A, B → 2 × 2", r: "novo empate" },
      ]} /> },
      { title: "Pesar o voto pela distância também não resolve", body: <div>
        <p>Com peso 1/d, P3 (B) e P5 (A) têm o mesmo peso 1/{rowByP("P3").d_br}, e P2 (A) e P4 (B) têm o mesmo peso 1/{rowByP("P2").d_br}. Os pesos se cancelam: continua empatado. <C /></p>
        <p>Com k = 5 o empate some: os 5 pontos votam e fica A = {D.q1.k5[0]}, B = {D.q1.k5[1]} → <b>A</b>. <C /></p>
      </div> },
      { title: "Resposta-modelo para escrever na prova", body: <Box kind="def" label="Escreva assim">"Com k = 3, os vizinhos são P3 (B) e P5 (A), ambos a {rowByP("P3").d_br}, e a 3ª vaga empata entre P2 (A) e P4 (B), ambos a {rowByP("P2").d_br}. Adotando a ordem da tabela como desempate (P2), a votação fica A = 2 e B = 1, então P6 é classificado como <b>A</b>. Observação: o resultado depende do desempate, porque P6 está exatamente no meio dos pares P3–P5 e P2–P4."</Box> },
    ], answer: <span><b>Classe A</b>, com o desempate pela ordem da tabela (P2 na 3ª vaga). Se a 3ª vaga fosse P4, daria B: deixe o desempate declarado.</span> },

    { label: "d", prompt: "O que acontece se k = 1?", steps: [
      { title: "O que este item pede (em português simples)", body: <p>Refazer a decisão usando só <b>o vizinho mais próximo</b>, e comparar com o resultado de k = 3.</p> },
      { title: "De onde vem cada valor", body: <Fonte rows={[["k", "1", "enun", "Dado no item"], ["Distâncias ordenadas", "item b", "ant", "Tabela ordenada"]]} /> },
      { title: "O vizinho mais próximo também empata", body: <div>
        <p>A menor distância ({rowByP("P3").d_br}) é dividida entre <b>P3 (classe B)</b> e <b>P5 (classe A)</b>. Com k = 1 só um deles decide:</p>
        <SimpleTable columns={[{ label: "Desempate", key: "d" }, { label: "Vizinho", key: "v" }, { label: "Classe prevista", key: "c" }]} rows={[
          { d: "Ordem da tabela (P3 vem antes de P5)", v: "P3", c: <b>B</b> },
          { d: "Se fosse P5", v: "P5", c: "A" },
        ]} />
      </div> },
      { title: "O que isso ensina", body: <div>
        <p>Com o mesmo desempate (ordem da tabela), <b>k = 1 dá B e k = 3 dá A</b>. Só mudar k mudou a resposta. Com k = 1 um único ponto decide sozinho, então a decisão é instável: qualquer ponto ruidoso perto do ponto novo vira a resposta (slide 8: k maior ameniza o ruído de pontos isolados).</p>
      </div> },
    ], answer: <span>O único vizinho decide. Aqui ele empata entre P3 (B) e P5 (A); pela ordem da tabela, P3 → <b>B</b>. A previsão muda em relação a k = 3 (que deu A): k = 1 é sensível demais a um único ponto.</span> },

    { label: "e", prompt: "Explique o impacto da escolha de k no modelo.", steps: [
      { title: "O que este item pede (em português simples)", body: <p>Explicar o que muda no modelo quando k é pequeno ou grande, de preferência usando o que você viu nos itens anteriores.</p> },
      { title: "O que o slide 22 diz", body: <SimpleTable columns={[{ label: "", key: "a" }, { label: "k pequeno", key: "p" }, { label: "k grande", key: "g" }]} rows={[
        { a: "Regiões por classe", p: "muitas e pequenas", g: "poucas e grandes" },
        { a: "Superfície de decisão", p: "pouco suave", g: "mais suave" },
        { a: "Risco", p: "overfitting", g: "underfitting" },
      ]} /> },
      { title: "Com os números desta questão", body: <p>k = 1 → B; k = 3 → A (com desempate); k = 5 → A (todos votam, vence a classe com mais pontos). Se k for igual ao número de pontos do treino, o modelo sempre responde a classe mais frequente do treino, sem olhar para P6. <C /></p> },
      { title: "Como escolher na prática", body: <p>O valor ideal depende dos dados: o slide 22 indica busca em grade (grid search) com validação cruzada. Em problemas com duas classes, usar k ímpar evita empate na votação <C />, mas não evita empate de distância, como aconteceu aqui.</p> },
    ], answer: <span>k pequeno: fronteira irregular, sensível a ruído, risco de overfitting (aqui k = 1 deu B). k grande: fronteira suave, risco de underfitting (no limite, sempre a classe majoritária). Escolher k por grid search com validação cruzada (slide 22).</span> },
  ],
};

// ===================== QUESTÃO 2 =====================
const MM = D.q2.mm, Z = D.q2.z;
const Q2 = {
  num: 2, title: "Normalização (escalas diferentes)",
  statement: <span>Considere o mesmo conjunto da questão anterior, mas agora com atributos em escalas diferentes: <b>Idade: varia de 20 a 60</b>; <b>Renda: varia de 1000 a 10000</b>.</span>,
  parts: [
    { label: "a", prompt: "Explique por que a normalização é importante no KNN.", steps: [
      { title: "O que este item pede (em português simples)", body: <p>Explicar o que dá errado na distância quando os atributos têm tamanhos muito diferentes, e por que normalizar resolve.</p> },
      { title: "Como ler estas informações", body: <div>
        <p>A questão não traz tabela nova: os pontos são os mesmos da Questão 1. As duas linhas novas dizem <b>a faixa de cada coluna</b>:</p>
        <SimpleTable columns={[{ label: "Frase do enunciado", key: "f" }, { label: "O que significa", key: "s" }, { label: "Onde usa", key: "u" }]} rows={[
          { f: "Idade: varia de 20 a 60", s: "mínimo = 20, máximo = 60 (amplitude 40)", u: "na normalização min-max da Idade" },
          { f: "Renda: varia de 1000 a 10000", s: "mínimo = 1000, máximo = 10000 (amplitude 9000)", u: "na normalização min-max da Renda" },
        ]} />
        <Erros items={["Achar que 20, 60, 1000 e 10000 são pontos novos para classificar. São só os limites de cada coluna.", "Usar a mesma amplitude para as duas colunas: cada coluna tem a sua."]} />
      </div> },
      { title: "O problema, com os números da Questão 1", body: <div>
        <p>Na distância de P1 a P6: Idade contribui com {Q1R[0].da2}, Renda com {Q1R[0].dr2.toLocaleString("pt-BR")}. A Renda responde por <b>{Q1R[0].share_renda}%</b> da soma, em todas as linhas.</p>
        <p>O slide 21: "características diferentes são colocadas na mesma equação" e "terão impacto proporcional à sua magnitude". A Renda está em milhares; a Idade, em dezenas. Sem normalizar, o KNN vira um KNN só de Renda.</p>
      </div> },
    ], answer: <span>Porque a distância soma diferenças de colunas com tamanhos diferentes: a coluna de maior magnitude (Renda) domina e a outra (Idade) quase não conta ({Q1R[0].share_renda}% da soma vem da Renda). Normalizar põe todas as colunas na mesma escala, para que todas influenciem.</span> },
    { label: "b", prompt: "Qual atributo terá maior influência sem normalização?", steps: [
      { title: "O que este item pede (em português simples)", body: <p>Dizer qual coluna domina a distância, e mostrar com um número.</p> },
      { title: "A conta", body: <SimpleTable columns={[{ label: "Ponto", key: "p" }, { label: "Δ Idade²", key: "a" }, { label: "Δ Renda²", key: "r" }, { label: "% da Renda na soma", key: "s" }]} rows={Q1R.map((r) => ({ p: r.p, a: r.da2, r: r.dr2.toLocaleString("pt-BR"), s: r.share_renda + "%" }))} /> },
    ], answer: <span>A <b>Renda</b>: tem a maior magnitude (milhares) e responde por {Q1R[0].share_renda}% da soma dos quadrados em todas as distâncias.</span> },
    { label: "c", prompt: "Cite duas técnicas de normalização.", steps: [
      { title: "O que este item pede (em português simples)", body: <p>Citar duas técnicas. Vale mostrar cada uma com os números da questão, para não ficar só no nome.</p> },
      { title: "Técnica 1: padronização (StandardScaler, slide 21)", body: <div>
        <Fonte formulas={["z = (x − μ) / σ"]} rows={[
          ["μ Idade, μ Renda", Z.mu_a + " ; " + Z.mu_r, "agora", "Média de cada coluna nos 5 pontos de treino"],
          ["σ Idade, σ Renda", Z.sa + " ; " + Z.sr, "agora", "Desvio populacional (divisor 5): √" + Z.var_a + " e √" + Z.var_r],
          ["x", "Idade ou Renda", "tab", "Valor da tabela (ou de P6)"],
        ]} />
        <Eq>P6: z Idade = (40 − 37)/{Z.sa} = {Z.p6[0]} · z Renda = (3500 − 3200)/{Z.sr} = {Z.p6[1]}</Eq>
        <SimpleTable columns={[{ label: "Ponto", key: "p" }, { label: "z Idade", key: "a" }, { label: "z Renda", key: "r" }, { label: "d até P6", key: "d" }]} rows={Z.rows.map((r) => ({ p: r.p, a: r.za, r: r.zr, d: r.d_br }))} />
        <Box kind="compl" label="Curiosidade desta tabela">Os z de Idade e de Renda saíram iguais em todas as linhas. Isso acontece porque, nestes dados, Renda = 100 × Idade − 500 em todos os pontos (inclusive P6): as duas colunas carregam a mesma informação. Depois de padronizar, cada uma pesa 50%.</Box>
      </div> },
      { title: "Técnica 2: min-max, com as faixas do enunciado (complemento)", body: <div>
        <Fonte formulas={["x′ = (x − mín) / (máx − mín)"]} rows={[
          ["mín, máx da Idade", "20 ; 60", "enun", "Idade varia de 20 a 60"],
          ["mín, máx da Renda", "1000 ; 10000", "enun", "Renda varia de 1000 a 10000"],
        ]} />
        <Eq>P6: Idade′ = (40 − 20)/40 = {D.q2.p6_mm[0]} · Renda′ = (3500 − 1000)/9000 = {D.q2.p6_mm[1]}</Eq>
        <SimpleTable columns={[{ label: "Ponto", key: "p" }, { label: "Idade′", key: "a" }, { label: "Renda′", key: "r" }, { label: "d até P6", key: "d" }, { label: "% da Idade na soma", key: "s" }]} rows={MM.map((r) => ({ p: r.p, a: r.na, r: r.nr, d: r.d_br, s: r.share_idade + "%" }))} />
        <p>Agora quem pesa mais é a <b>Idade</b> ({MM[0].share_idade}%): a faixa da Renda (9000) é bem mais larga que a variação real dos dados (2000 a 4500). Normalizar não "iguala" automaticamente; depende de qual mínimo e máximo você usa.</p>
      </div> },
      { title: "E os empates?", body: <p>Nas duas técnicas, a ordem dos vizinhos e os empates da Questão 1 continuam iguais. Normalizar multiplica cada coluna por um número; como P6 está no meio exato dos pares, os dois lados do par continuam à mesma distância. <C /></p> },
    ], answer: <span>(1) <b>Padronização (z-score, StandardScaler)</b>: z = (x − μ)/σ; (2) <b>Min-max</b>: x′ = (x − mín)/(máx − mín), resultado entre 0 e 1.</span> },
    { label: "d", prompt: "O KNN sempre precisa de normalização? Justifique.", steps: [
      { title: "O que este item pede (em português simples)", body: <p>Dizer se existe caso em que não é preciso normalizar. Atenção à palavra "sempre": é a armadilha.</p> },
      { title: "Raciocínio", body: <div>
        <p>A normalização serve para que nenhuma coluna domine só por ter números maiores. Se todas as colunas já estão na mesma escala e unidade, não há o que corrigir. <C /></p>
        <ul className="list-disc ml-5"><li>Atributos já na mesma unidade e faixa: por exemplo, pixels de uma imagem (todos de 0 a 255).</li><li>Um único atributo (como a Área da Questão 4): não há com quem competir.</li><li>Quando se quer de propósito que um atributo pese mais.</li></ul>
      </div> },
    ], answer: <span>Não. É necessária quando as escalas são diferentes (como Idade e Renda). Se os atributos já estão na mesma escala (ou só há um atributo), a distância já é justa e normalizar não muda a resposta.</span> },
    { label: "e", prompt: "Compare com árvores de decisão nesse aspecto.", steps: [
      { title: "O que este item pede (em português simples)", body: <p>Dizer se a árvore de decisão também precisa normalizar e explicar por quê.</p> },
      { title: "Raciocínio", body: <p>A árvore não calcula distância. Cada nó compara <b>um atributo de cada vez</b> com um limiar (por exemplo, Renda ≤ 3250). Multiplicar uma coluna por um número muda o limiar, mas não muda quem fica de cada lado: a árvore separa os mesmos exemplos. O slide 5 da Aula 07 diz que a árvore "não requer muita preparação de dados (ex.: normalização)".</p> },
    ], answer: <span>A árvore não precisa normalizar: cada divisão usa um atributo de cada vez e só a ordem dos valores importa. O KNN precisa, porque mistura todas as colunas numa mesma distância.</span> },
  ],
};

// ===================== QUESTÃO 3 =====================
const Q3T = D.q3.map((r) => [String(r.k), r.tr + "%", r.te + "%"]);
const Q3 = {
  num: 3, title: "Diferentes valores de k",
  statement: <span>Um modelo KNN foi treinado com diferentes valores de k: (tabela abaixo).</span>,
  data: <ProfTable head={["k", "Acurácia Treino", "Acurácia Teste"]} rows={Q3T} />,
  parts: [
    { label: "a", prompt: "Qual valor de k apresenta overfitting?", steps: [
      { title: "O que este item pede (em português simples)", body: <p>Achar o modelo que vai muito bem nos dados que já viu e mal nos dados novos.</p> },
      { title: "Como ler esta tabela", body: <div>
        <ProfTable head={["k", "Acurácia Treino", "Acurácia Teste"]} rows={Q3T} />
        <p>Esta tabela é de outro tipo que a da Questão 1. Aqui <b>cada linha é um modelo inteiro</b> (o mesmo KNN com um k diferente), não um cliente.</p>
        <AnnotTable head={["k", "Acurácia Treino", "Acurácia Teste"]} rows={Q3T} roles={["param", "medida", "medida"]} rowNote={(i) => "o KNN com k = " + Q3T[i][0]} notes={[
          <span><b>k</b> identifica o modelo da linha.</span>,
          <span><b>Acurácia Treino</b>: quanto ele acerta nos dados que usou para aprender (que já viu).</span>,
          <span><b>Acurácia Teste</b>: quanto ele acerta em dados novos. É a que mostra se o modelo generaliza.</span>,
          <span>Para diagnosticar, compare as duas colunas <b>da mesma linha</b>: gap = treino − teste.</span>,
        ]} />
        <Erros items={["Achar que cada linha é um exemplo do dataset: cada linha é um modelo.", "Escolher o modelo pela maior acurácia de treino (o k = 1, com 100%).", "Comparar o treino de uma linha com o teste de outra."]} />
      </div> },
      { title: "De onde vem cada valor", body: <Fonte formulas={["gap = Acurácia Treino − Acurácia Teste"]} rows={[["Treino e Teste", "colunas da mesma linha", "tab", "Tabela"], ["gap", "por linha", "agora", "Calculado no próximo passo"]]} /> },
      { title: "O gap de cada modelo", body: <div>
        <SimpleTable columns={[{ label: "k", key: "k" }, { label: "Treino", key: "tr" }, { label: "Teste", key: "te" }, { label: "gap", key: "g" }]} rows={D.q3.map((r) => ({ k: r.k, tr: r.tr + "%", te: r.te + "%", g: <b>{r.gap} pontos</b>, _hl: r.k === 1 }))} />
        <p>k = 1 acerta 100% no treino e cai para 65% no teste: gap de {D.q3[0].gap} pontos. Com k = 1, cada ponto do treino é o vizinho mais próximo de si mesmo (distância 0), então o treino sai sempre perfeito: ele decorou os dados. <C /></p>
      </div> },
    ], answer: <span><b>k = 1</b>: 100% no treino e 65% no teste (gap de {D.q3[0].gap} pontos).</span> },
    { label: "b", prompt: "Qual valor apresenta melhor generalização?", steps: [
      { title: "O que este item pede (em português simples)", body: <p>Escolher o modelo que vai melhor em dados novos.</p> },
      { title: "Raciocínio", body: <p>Generalizar = acertar no teste. A maior acurácia de teste é a de <b>k = 3 ({D.q3[1].te}%)</b>, com gap pequeno ({D.q3[1].gap} pontos). k = 10 tem gap menor ({D.q3[2].gap}), mas acerta menos no teste ({D.q3[2].te}%): gap pequeno sozinho não basta.</p> },
    ], answer: <span><b>k = 3</b>: a maior acurácia de teste ({D.q3[1].te}%), com gap pequeno.</span> },
    { label: "c", prompt: "O que acontece quando k é muito grande?", steps: [
      { title: "O que este item pede (em português simples)", body: <p>Descrever o outro extremo de k.</p> },
      { title: "Raciocínio", body: <p>Com k grande, a votação junta pontos cada vez mais longe, e a fronteira fica suave demais: o modelo deixa de capturar o padrão (underfitting, slide 22). Já se vê em k = 10: treino e teste caem juntos (80% e 78%). No limite, com k igual ao número de exemplos, o modelo sempre responde a classe mais frequente. <C /></p> },
    ], answer: <span>Underfitting: a fronteira fica suave demais, o modelo perde detalhes e as duas acurácias caem (k = 10: 80% e 78%). No limite, prevê sempre a classe majoritária.</span> },
    { label: "d", prompt: "Como escolher o melhor k na prática?", steps: [
      { title: "O que este item pede (em português simples)", body: <p>Dar o procedimento, não um número.</p> },
      { title: "Raciocínio", body: <p>Testar vários valores de k com <b>validação cruzada</b> e ficar com o de melhor desempenho médio (grid search, slide 22; a validação cruzada é da Aula 04). Não escolha k olhando o conjunto de teste: isso é usar o teste no treino (vazamento de dados, Aula 04, slide 19).</p> },
    ], answer: <span>Grid search com validação cruzada: testar vários k, comparar a acurácia média nos folds de validação e escolher o melhor, deixando o teste só para a avaliação final.</span> },
  ],
};

// ===================== QUESTÃO 4 =====================
const Q4 = D.q4, CS = Q4.cases;
const Q4T = Q4.rows.map((r) => [String(r.area), String(r.preco)]);
const Q4Q = {
  num: 4, title: "KNN para regressão (preço de casas)",
  statement: <span>Um modelo KNN deseja prever o preço de casas com base na área (m²). (tabela abaixo) Novo ponto: <b>Área = 75</b>.</span>,
  data: <ProfTable head={["Área", "Preço"]} rows={Q4T} />,
  parts: [
    { label: "a", prompt: "Calcule os 3 vizinhos mais próximos.", steps: [
      { title: "O que este item pede (em português simples)", body: <p>Medir a distância da casa nova (75 m²) a cada casa da tabela e pegar as 3 mais próximas.</p> },
      { title: "Como ler esta tabela", body: <div>
        <ProfTable head={["Área", "Preço"]} rows={Q4T} />
        <AnnotTable head={["Área", "Preço"]} rows={Q4T} roles={["atrib", "alvo"]} rowNote={(i) => "uma casa de " + Q4T[i][0] + " m²"} notes={[
          <span><b>Cada linha é uma casa</b> que já foi vendida.</span>,
          <span><b>Área</b> é o único atributo: é a única coluna que entra na distância.</span>,
          <span><b>Preço</b> é o alvo, o que queremos prever. Ele não entra na distância; entra só na média do item b.</span>,
          <span>O novo ponto (Área = 75) <b>não tem preço</b>: o preço dele é a resposta.</span>,
        ]} />
        <Erros items={["Usar o Preço na distância.", "Tirar a média das Áreas dos vizinhos em vez da média dos Preços.", "Esquecer o módulo: a distância de 80 a 75 é 5, não −5."]} />
      </div> },
      { title: "De onde vem cada valor", body: <Fonte formulas={["d = |75 − Áreaᵢ|  (com um atributo só, a Euclidiana √((75 − Áreaᵢ)²) vira o módulo)"]} rows={[["75", "Área nova", "enun", "Novo ponto"], ["Áreaᵢ", "50 a 90", "tab", "Coluna Área"], ["k", "3", "enun", "Item a"]]} /> },
      { title: "As distâncias", body: <SimpleTable columns={[{ label: "Área", key: "a" }, { label: "Conta", key: "c" }, { label: "d", key: "d" }, { label: "Preço", key: "p" }]} rows={Q4.rows.map((r) => ({ a: r.area, c: "|75 − " + r.area + "|", d: <b>{r.d}</b>, p: r.preco, _hl: r.d === 5 }))} /> },
      { title: "Empate na 3ª vaga (de novo)", body: <div>
        <p>As duas mais próximas são 70 m² e 80 m² (d = 5). Para a 3ª vaga, <b>60 m² e 90 m² empatam</b> (d = 15): 75 está no meio de 60 e 90.</p>
        <Box kind="warn" label="Declare o desempate">Pela ordem da tabela, 60 vem antes de 90. Na prova, diga que há empate e qual regra usou.</Box>
      </div> },
    ], answer: <span>70 m² e 80 m² (d = 5) e, empatados na 3ª vaga, 60 m² e 90 m² (d = 15). Pela ordem da tabela: <b>70, 80 e 60</b>.</span> },
    { label: "b", prompt: "Qual será a predição usando média simples?", steps: [
      { title: "O que este item pede (em português simples)", body: <p>Tirar a média dos <b>preços</b> dos 3 vizinhos.</p> },
      { title: "De onde vem cada valor", body: <Fonte formulas={["ŷ = (Preço₁ + Preço₂ + Preço₃) / 3"]} rows={[["Os 3 vizinhos", "70, 80, 60", "ant", "Item a, com desempate pela ordem da tabela"], ["Preços deles", "250 ; 300 ; 220", "tab", "Coluna Preço dessas linhas"]]} /> },
      { title: "A conta", body: <div>
        <Eq>ŷ = (250 + 300 + 220) / 3 = {CS.com60.soma} / 3 ≈ {CS.com60.media_br}</Eq>
        <SimpleTable columns={[{ label: "Escolha na 3ª vaga", key: "e" }, { label: "Conta", key: "c" }, { label: "ŷ", key: "y" }]} rows={[
          { e: "60 m² (ordem da tabela)", c: "(250 + 300 + 220)/3", y: <b>{CS.com60.media_br}</b> },
          { e: "90 m²", c: "(250 + 300 + 320)/3", y: CS.com90.media_br },
          { e: "os dois (4 vizinhos)", c: "(250 + 300 + 220 + 320)/4", y: CS.k4.media_br },
        ]} />
      </div> },
    ], answer: <span>Com 70, 80 e 60: ŷ = 770/3 ≈ <b>{CS.com60.media_br}</b>. (Se a 3ª vaga fosse 90: {CS.com90.media_br}.)</span> },
    { label: "c", prompt: "Explique como o KNN realiza regressão.", steps: [
      { title: "O que este item pede (em português simples)", body: <p>Descrever o procedimento com palavras.</p> },
      { title: "Raciocínio", body: <p>É o mesmo algoritmo da classificação até a escolha dos vizinhos: guarda o treino, calcula a distância do ponto novo a todos e pega os k mais próximos. Só muda o final: em vez de votar numa classe, <b>tira a média do valor-alvo</b> desses vizinhos (slides 8 e 11).</p> },
    ], answer: <span>Calcula a distância do ponto novo a todos os exemplos, escolhe os k mais próximos e prevê a média dos valores-alvo deles (no lugar do voto da classificação).</span> },
    { label: "d", prompt: "O que muda se usar média ponderada por distância?", steps: [
      { title: "O que este item pede (em português simples)", body: <p>Refazer a previsão dando mais peso aos vizinhos mais perto. <C /></p> },
      { title: "De onde vem cada valor", body: <Fonte formulas={["ŷ = Σ (Preçoᵢ / dᵢ) / Σ (1/dᵢ)"]} rows={[["dᵢ", "5 ; 5 ; 15", "ant", "Distâncias do item a"], ["Preçoᵢ", "250 ; 300 ; 220", "tab", "Coluna Preço"], ["peso", "1/5 ; 1/5 ; 1/15", "agora", "1 dividido pela distância"]]} /> },
      { title: "A conta", body: <div>
        <Eq>numerador = 250/5 + 300/5 + 220/15 = 50 + 60 + 14,667 = {CS.com60.wnum.replace("/", " / ")} ≈ 124,667</Eq>
        <Eq>denominador = 1/5 + 1/5 + 1/15 = {CS.com60.wden}</Eq>
        <Eq>ŷ = 124,667 / 0,4667 ≈ {CS.com60.wmedia_br}</Eq>
        <SimpleTable columns={[{ label: "Vizinhos", key: "v" }, { label: "Média simples", key: "s" }, { label: "Média ponderada", key: "w" }]} rows={[
          { v: "70, 80, 60", s: CS.com60.media_br, w: <b>{CS.com60.wmedia_br}</b> },
          { v: "70, 80, 90", s: CS.com90.media_br, w: CS.com90.wmedia_br },
          { v: "70, 80, 60, 90", s: CS.k4.media_br, w: CS.k4.wmedia_br },
        ]} />
      </div> },
      { title: "O que mudou", body: <p>O vizinho mais longe (60 m², a 15) passa a pesar 1/3 do que pesam os de 70 e 80 m² (a 5). A previsão chega mais perto da média dos dois mais próximos ((250 + 300)/2 = {CS.k2.media_br}) e o empate da 3ª vaga passa a importar menos: as duas escolhas ficam mais próximas entre si ({CS.com60.wmedia_br} contra {CS.com90.wmedia_br}, em vez de {CS.com60.media_br} contra {CS.com90.media_br}).</p> },
    ], answer: <span>Vizinhos mais próximos pesam mais (peso 1/d). Com 70, 80 e 60: ŷ ≈ <b>{CS.com60.wmedia_br}</b> (contra {CS.com60.media_br} na média simples). Reduz a influência de vizinhos distantes e do desempate.</span> },
    { label: "e", prompt: "Compare KNN regressão com árvore de regressão.", steps: [
      { title: "O que este item pede (em português simples)", body: <p>Comparar como cada modelo chega ao número previsto.</p> },
      { title: "Comparação", body: <SimpleTable columns={[{ label: "", key: "a" }, { label: "KNN regressão", key: "k" }, { label: "Árvore de regressão", key: "t" }]} rows={[
        { a: "Treino", k: "só guarda os dados", t: "constrói as divisões (limiares) antes de prever" },
        { a: "Previsão", k: "média dos k vizinhos em volta do ponto novo", t: "média da folha onde o ponto cai (o mesmo valor para a região toda)" },
        { a: "Custo da previsão", k: "alto: distância a todos os exemplos", t: "baixo: percorre a árvore" },
        { a: "Normalização", k: "necessária com várias escalas", t: "não precisa" },
        { a: "Forma da previsão", k: "muda suavemente de ponto a ponto", t: "em degraus (constante por região)" },
      ]} /> },
      { title: "Com os números desta questão (complemento)", body: <div>
        <p>Uma árvore de uma divisão escolhe o limiar que deixa o menor erro quadrático (SSE):</p>
        <SimpleTable columns={[{ label: "Divisão", key: "t" }, { label: "Média à esquerda", key: "l" }, { label: "Média à direita", key: "r" }, { label: "SSE", key: "s" }]} rows={Q4.tree.cands.map((b) => ({ t: "Área ≤ " + b.t, l: b.mesq, r: b.mdir, s: b.sse_br, _hl: b.t === Q4.tree.best }))} />
        <p>A melhor é Área ≤ {Q4.tree.best}. A casa de 75 m² cai à esquerda e a árvore prevê <b>{Q4.tree.pred75}</b> (a média de 200, 220 e 250), contra {CS.com60.media_br} do KNN. Note que 75 cai bem em cima do limiar: um ponto um pouco maior cairia na outra folha e a previsão pularia para {Q4.tree.cands.find((b) => b.t === Q4.tree.best).mdir}. É o "degrau" da árvore. <C /></p>
      </div> },
    ], answer: <span>O KNN prevê a média dos vizinhos em volta do ponto, sem treino e com previsão cara; a árvore aprende limiares e prevê a média da folha, com previsão barata, em degraus, sem precisar normalizar.</span> },
  ],
};

// ===================== QUESTÃO 5 =====================
const E5 = D.q5;
const Q5 = {
  num: 5, title: "Euclidiana × Manhattan",
  statement: <span>Considere dois pontos: <b>A = (2, 3)</b> e <b>B = (5, 7)</b>.</span>,
  parts: [
    { label: "a", prompt: "Calcule a distância Euclidiana.", steps: [
      { title: "O que este item pede (em português simples)", body: <p>A distância em linha reta entre A e B.</p> },
      { title: "De onde vem cada valor", body: <Fonte formulas={["d = √( (x_B − x_A)² + (y_B − y_A)² )"]} rows={[["x_A, y_A", "2 ; 3", "enun", "A = (2, 3)"], ["x_B, y_B", "5 ; 7", "enun", "B = (5, 7)"]]} /> },
      { title: "A conta", body: <Eq>d = √( (5 − 2)² + (7 − 3)² ) = √( {E5.dx}² + {E5.dy}² ) = √( 9 + 16 ) = √{E5.eu2} = {E5.eu}</Eq> },
    ], answer: <span><b>{E5.eu}</b></span> },
    { label: "b", prompt: "Calcule a distância Manhattan.", steps: [
      { title: "O que este item pede (em português simples)", body: <p>A soma dos deslocamentos em cada eixo, como andar por quarteirões.</p> },
      { title: "A conta", body: <Eq>d = |5 − 2| + |7 − 3| = {E5.dx} + {E5.dy} = {E5.man}</Eq> },
    ], answer: <span><b>{E5.man}</b></span> },
    { label: "c", prompt: "Explique a diferença entre essas métricas.", steps: [
      { title: "O que este item pede (em português simples)", body: <p>Dizer o que cada uma mede.</p> },
      { title: "Raciocínio", body: <div>
        <p>A Euclidiana é a linha reta (eleva as diferenças ao quadrado e tira a raiz). A Manhattan anda só na direção dos eixos e soma as diferenças em módulo. As duas são casos da Minkowski: p = 2 e p = 1 (slide 13).</p>
        <p>Como o quadrado amplia diferenças grandes, a Euclidiana é mais influenciada por uma diferença grande num único atributo. A Manhattan nunca é menor que a Euclidiana (aqui 7 contra 5). <C /></p>
      </div> },
    ], answer: <span>Euclidiana = linha reta (√ da soma dos quadrados); Manhattan = soma das diferenças em módulo, andando pelos eixos. Minkowski com p = 2 e p = 1.</span> },
    { label: "d", prompt: "Em quais situações Manhattan pode ser melhor?", steps: [
      { title: "O que este item pede (em português simples)", body: <p>Citar casos. Esta parte é complemento: o slide só traz as fórmulas. <C /></p> },
      { title: "Raciocínio", body: <ul className="list-disc ml-5"><li>Quando o deslocamento real é em grade (ruas de uma cidade, movimentos em tabuleiro).</li><li>Quando há valores extremos: sem o quadrado, uma diferença grande pesa menos.</li><li>Com muitos atributos, em que a soma em módulo costuma separar melhor os pontos.</li></ul> },
    ], answer: <span>Deslocamento em grade (ruas), dados com outliers (não eleva ao quadrado) e alta dimensionalidade.</span> },
    { label: "e", prompt: "O KNN depende da escolha da distância? Justifique.", steps: [
      { title: "O que este item pede (em português simples)", body: <p>Dizer se trocar a métrica pode mudar a resposta, e mostrar.</p> },
      { title: "Um exemplo em que as duas discordam (complemento)", body: <div>
        <p>Ponto novo X = (0, 0), candidatos C1 = (3, 3) e C2 = (5, 0):</p>
        <SimpleTable columns={[{ label: "Candidato", key: "c" }, { label: "Euclidiana", key: "e" }, { label: "Manhattan", key: "m" }]} rows={[
          { c: "C1 = (3, 3)", e: "√" + E5.ex.eu2_c1 + " ≈ " + E5.ex.eu_c1, m: "3 + 3 = " + E5.ex.man_c1 },
          { c: "C2 = (5, 0)", e: "√" + E5.ex.eu2_c2 + " = " + E5.ex.eu_c2, m: "5 + 0 = " + E5.ex.man_c2 },
        ]} />
        <p>Pela Euclidiana o mais próximo é C1; pela Manhattan, C2. Com k = 1, a classe prevista seria a de pontos diferentes.</p>
      </div> },
    ], answer: <span>Sim: a métrica define quem é "vizinho". Trocar a métrica pode mudar a ordem dos vizinhos e, com ela, a previsão.</span> },
  ],
};

// ===================== QUESTÕES 6 A 8 (dissertativas) =====================
const dis = (o, p, raciocinio, resp) => ({ label: o, prompt: p, steps: [{ title: "O que este item pede (em português simples)", body: <p>{raciocinio[0]}</p> }, { title: "Raciocínio", body: raciocinio[1] }], answer: resp });
const Q6 = {
  num: 6, title: "Fronteira de decisão com k = 1",
  statement: <span>Um KNN com k = 1 é usado para classificar pontos em um plano 2D.</span>,
  parts: [
    dis("a", "Como será a fronteira de decisão desse modelo?", ["Descrever a forma da fronteira.", <p>Com k = 1, cada ponto de treino "domina" a região do plano mais perto dele que de qualquer outro: é o diagrama de Voronoï (slide 12). A fronteira é formada pelos pedaços de reta equidistantes entre pontos de classes diferentes; fica irregular, cheia de quinas.</p>], <span>Irregular, formada por segmentos de reta equidistantes entre pontos de classes diferentes (diagrama de Voronoï, slide 12).</span>),
    dis("b", "Compare com árvores de decisão (fronteiras retangulares).", ["Comparar as duas formas.", <p>A árvore corta o plano com um atributo de cada vez, então cada corte é paralelo a um eixo e as regiões são retângulos (Aula 07, slide 42). No 1-NN os segmentos podem ter qualquer inclinação, porque dependem da posição dos pares de pontos.</p>], <span>Árvore: cortes paralelos aos eixos, regiões retangulares. 1-NN: segmentos em qualquer inclinação, regiões poligonais em volta de cada ponto.</span>),
    dis("c", "Explique por que KNN pode gerar fronteiras complexas.", ["Explicar a causa.", <p>O KNN não assume forma nenhuma para a fronteira: ela nasce dos próprios pontos. Com k pequeno, cada ponto cria sua própria região, então a fronteira acompanha cada detalhe dos dados (slide 22: k pequeno → muitas regiões pequenas, superfície pouco suave).</p>], <span>Porque a fronteira é definida ponto a ponto pelos exemplos de treino; com k pequeno, cada ponto (inclusive ruído) cria sua própria região.</span>),
    dis("d", "Qual o impacto disso na generalização?", ["Relacionar com overfitting.", <p>Uma fronteira que contorna cada ponto acerta 100% do treino, mas leva o ruído junto: um ponto errado vira uma "ilha" que classifica errado tudo à sua volta. Isso é overfitting (slide 22), como o k = 1 da Questão 3 (100% treino, 65% teste).</p>], <span>Tende a overfitting: acerta o treino todo, mas generaliza mal, porque o ruído também ganha região própria (Questão 3: 100% × 65%).</span>),
    dis("e", "Cite um modelo com comportamento semelhante.", ["Citar um modelo que também decora o treino.", <p>Uma <b>árvore de decisão sem limite de profundidade</b>: também cresce até separar cada exemplo, chega a 100% no treino e tem alta variância. <C /></p>], <span>Árvore de decisão sem limite de profundidade (também memoriza o treino e tem alta variância).</span>),
  ],
};
const Q7 = {
  num: 7, title: "Treinamento e custo",
  statement: <span>Discuta cada item.</span>,
  overview: <Box kind="warn" label="Atenção à numeração">A lista pula o item <b>c</b>: vai de b) para d). Não falta nada aqui; é assim no original.</Box>,
  parts: [
    dis("a", "O KNN possui fase de treinamento? Explique.", ["Dizer o que acontece no 'treino' do KNN.", <p>Praticamente não. O "treinamento" é só <b>armazenar todos os exemplos com seus rótulos</b> (slide 11). Não há parâmetros a ajustar: todo o trabalho fica para a hora da previsão (por isso se chama aprendizado baseado em instâncias, slide 6).</p>], <span>Não no sentido de ajustar parâmetros: só armazena os exemplos (slide 11). O cálculo acontece na previsão.</span>),
    dis("b", "Qual o custo computacional na predição?", ["Dar a ordem de grandeza.", <div><p>Para cada ponto novo, calcula a distância a <b>todos</b> os N exemplos, cada uma com D atributos: <b>O(N·D)</b> por instância de teste (slide 23).</p><p>Na Questão 1: N = 5, D = 2 → 5 distâncias de 2 termos. Com 1 milhão de exemplos e 100 atributos: cerca de 100 milhões de operações por previsão. <C /></p></div>], <span>O(N·D) por ponto previsto: uma distância para cada um dos N exemplos, com D atributos cada (slide 23).</span>),
    dis("d", "Cite uma desvantagem disso em produção (ambiente real).", ["Ligar o custo ao uso real.", <p>O modelo precisa manter <b>todos os dados de treino em memória</b> (slide 23) e cada previsão fica lenta quando a base é grande: alta latência quando muitos usuários pedem previsões ao mesmo tempo.</p>], <span>Precisa guardar todo o treino em memória e cada previsão fica lenta com bases grandes (latência alta).</span>),
    dis("e", "Como reduzir o custo computacional do KNN?", ["Citar técnicas. Complemento: o slide não traz soluções. ", <ul className="list-disc ml-5"><li>Estruturas de busca de vizinhos (KD-tree, Ball tree) ou busca aproximada. <C /></li><li>Reduzir D: selecionar atributos ou usar PCA. <C /></li><li>Reduzir N: amostrar ou guardar só exemplos representativos. <C /></li></ul>], <span>Estruturas de busca (KD-tree, Ball tree), busca aproximada, redução de dimensionalidade (PCA, seleção de atributos) ou redução do número de exemplos guardados.</span>),
  ],
};
const Q8 = {
  num: 8, title: "Ruído e outliers",
  statement: <span>Considere que existem pontos ruidosos (outliers) no dataset.</span>,
  parts: [
    dis("a", "Como o KNN com k = 1 reage a ruído?", ["Dizer o efeito de um ponto errado.", <p>Mal: se o vizinho mais próximo for justamente o ponto ruidoso, ele decide sozinho a classe. Todo ponto novo perto dele herda o erro.</p>], <span>É muito sensível: um único ponto ruidoso decide a classe de todos os pontos novos à sua volta.</span>),
    dis("b", "E com k alto?", ["Comparar.", <p>O ruído perde a votação: os vizinhos corretos são maioria. O slide 8 diz que considerar mais vizinhos "tende a amenizar o ruído que pode existir em alguns pontos isolados". Mas k alto demais leva a underfitting.</p>], <span>Fica mais robusto, porque o ponto ruidoso é voto vencido (slide 8); se k for grande demais, aparece underfitting.</span>),
    dis("c", "Explique por que KNN é sensível a outliers.", ["Explicar a causa.", <p>Ele decide só pela distância aos exemplos guardados, sem resumir os dados num modelo. Todo ponto conta, inclusive os errados. E um valor extremo num atributo distorce as distâncias (o quadrado da Euclidiana amplia ainda mais).</p>], <span>Porque usa diretamente os exemplos guardados: um rótulo errado vira vizinho e um valor extremo distorce as distâncias.</span>),
    dis("d", "Cite duas estratégias para mitigar esse problema.", ["Citar duas.", <ul className="list-disc ml-5"><li>Aumentar k (slide 8).</li><li>Ponderar o voto pela distância. <C /></li><li>Tratar ou remover outliers antes de treinar e normalizar os atributos. <C /></li></ul>], <span>Aumentar k e ponderar o voto pela distância (ou tratar os outliers e normalizar os dados).</span>),
    dis("e", "Compare com Random Forest nesse aspecto.", ["Comparar.", <p>A Random Forest é mais robusta: cada árvore treina com uma amostra bootstrap diferente e a decisão é a votação de muitas árvores, o que dilui o efeito de poucos pontos ruidosos (Aula 14). Além disso, as divisões da árvore dependem da ordem dos valores, não do tamanho, então um valor extremo pesa menos. <C /></p>], <span>A Random Forest é mais robusta: votação de muitas árvores treinadas em amostras diferentes dilui o ruído, e as divisões por limiar sofrem menos com valores extremos.</span>),
  ],
};

// ===================== QUESTÃO 9 (V/F) =====================
const AF9 = [
  ["A distância Euclidiana é a única métrica possível para KNN.", "F", "O slide 13 traz também a Manhattan e a Minkowski."],
  ["A normalização dos dados é importante quando os atributos possuem escalas diferentes.", "V", "Slide 21: atributos de magnitude maior dominam a distância (Questão 2: Renda = 99,99%)."],
  ["O KNN funciona melhor em datasets de alta dimensionalidade.", "F", "Slide 23: o KNN tipicamente tem dificuldades com alta dimensionalidade (Questão 10)."],
  ["A distância Manhattan pode ser usada como alternativa à Euclidiana.", "V", "Slide 13 (Questão 5)."],
];
const ALT9 = [["A", "F – V – F – V"], ["B", "F – V – V – V"], ["C", "V – V – F – V"], ["D", "F – F – F – V"]];
const SEQ9 = AF9.map((a) => a[1]).join(" – ");
const LETRA9 = ALT9.find((a) => a[1] === SEQ9)[0];
const Q9 = {
  num: 9, title: "Verdadeiro ou falso",
  statement: <span>Indique se as afirmações abaixo são verdadeiras ou falsas. Para aquelas que indicar como falsa, justifique. Importante: ao assinalar e não houver uma justificativa para qualquer um dos itens, é considerado a nota zero para a questão.
    <ol className="list-none mt-2 space-y-0.5">{AF9.map((a, i) => <li key={i}>(&nbsp;&nbsp;) {a[0]}</li>)}</ol>
    <p className="mt-2">Alternativas: {ALT9.map((a) => a[0] + ") " + a[1]).join("   ")}</p></span>,
  steps: [
    { title: "O que esta questão pede (em português simples)", body: <p>Marcar V ou F em cada uma das 4 afirmações, justificar as falsas e achar a alternativa que tem a sua sequência.</p> },
    { title: "Como ler as afirmações e as alternativas", body: <div>
      <p>Os parênteses vazios <b>( )</b> são onde você escreve V ou F. As alternativas leem as afirmações <b>de cima para baixo</b>: na alternativa "F – V – F – V", a 1ª letra é a 1ª afirmação, a 2ª letra é a 2ª, e assim por diante.</p>
      <SimpleTable columns={[{ label: "Posição na alternativa", key: "p" }, { label: "Afirmação", key: "a" }]} rows={AF9.map((a, i) => ({ p: (i + 1) + "ª letra", a: a[0] }))} />
      <Box kind="warn" label="A regra da nota zero">A instrução pede justificar as falsas, mas avisa que, se faltar justificativa em qualquer item assinalado, a questão vale zero. Para não arriscar, <b>justifique as quatro</b> (nas verdadeiras, uma frase com o slide basta).</Box>
    </div> },
    ...AF9.map((a, i) => ({ title: "Afirmação " + (i + 1), body: <div><p>"{a[0]}"</p><p><b>{a[1] === "V" ? "Verdadeira" : "Falsa"}.</b> {a[2]}</p></div> })),
    { title: "Achando a alternativa por eliminação", body: <div>
      <p>Sua sequência: <b>{SEQ9}</b>.</p>
      <ul className="list-disc ml-5"><li>Afirmação 1 é F → elimina C (começa com V).</li><li>Afirmação 2 é V → elimina D (2ª letra F).</li><li>Afirmação 3 é F → elimina B (3ª letra V).</li><li>Sobra a <b>{LETRA9}</b>.</li></ul>
    </div> },
  ],
  answer: <span><b>Alternativa {LETRA9}</b> ({SEQ9}). Falsas: a 1ª (existem Manhattan e Minkowski, slide 13) e a 3ª (o KNN tem dificuldade com alta dimensionalidade, slide 23).</span>,
};

// ===================== QUESTÃO 10 =====================
const Q10 = {
  num: 10, title: "Maldição da dimensionalidade",
  statement: <span>Considere um dataset com 100 atributos.</span>,
  overview: <Box kind="conn" label="Esta questão">Esta questão não aparece no texto extraído do PDF; foi copiada da imagem da página 5. O slide 23 só diz que o KNN "tipicamente tem dificuldades com alta dimensionalidade": as explicações e os números abaixo são complemento. Para mais, veja a lição de dimensionalidade da AV2 (Aula 26).</Box>,
  parts: [
    dis("a", "Explique o problema da “maldição da dimensionalidade”.", ["Explicar a ideia.", <div><p>Cada atributo é uma dimensão a mais. O espaço cresce muito rápido e os dados, que não crescem junto, ficam espalhados ("esparsos"): quase nada fica perto de nada. <C /></p><p>Exemplo: num cubo de lado 1 com pontos espalhados por igual, que tamanho de lado precisa um cubo menor para conter 10% dos pontos?</p><SimpleTable columns={[{ label: "Dimensões", key: "d" }, { label: "Lado necessário (0,1^(1/d))", key: "l" }]} rows={D.q10.map((r) => ({ d: r.dim, l: r.lado }))} /><p>Com 100 atributos, para juntar só 10% dos dados é preciso cobrir 97,7% da faixa de cada atributo: a "vizinhança" deixa de ser local.</p></div>], <span>Com muitos atributos o espaço cresce exponencialmente e os dados ficam esparsos: os pontos ficam todos longe uns dos outros e a ideia de "vizinho próximo" perde o sentido.</span>),
    dis("b", "Como isso afeta o KNN?", ["Ligar ao KNN.", <p>O KNN depende inteiramente da noção de proximidade. Se todos os pontos estão mais ou menos à mesma distância, os "k mais próximos" não são parecidos de verdade, e a previsão piora. Atributos irrelevantes ainda somam ruído na distância (slide 23).</p>], <span>Os vizinhos deixam de ser parecidos de verdade e os atributos irrelevantes somam ruído: a previsão piora (slide 23).</span>),
    dis("c", "O que acontece com as distâncias nesse cenário?", ["Descrever o efeito.", <div><p>Elas crescem e ficam parecidas entre si: a diferença entre o vizinho mais perto e o mais longe fica pequena em proporção. A diagonal de um cubo de lado 1 mostra o crescimento: <C /></p><SimpleTable columns={[{ label: "Dimensões", key: "d" }, { label: "Diagonal (√d)", key: "g" }]} rows={D.q10.map((r) => ({ d: r.dim, g: r.diag }))} /></div>], <span>Crescem e se concentram: as distâncias ao vizinho mais perto e ao mais longe ficam quase iguais, então "mais próximo" deixa de discriminar.</span>),
    dis("d", "Cite duas técnicas para reduzir dimensionalidade.", ["Citar duas.", <ul className="list-disc ml-5"><li>PCA (análise de componentes principais). <C /></li><li>Seleção de atributos (remover os irrelevantes ou redundantes). <C /></li></ul>], <span>PCA e seleção de atributos.</span>),
    dis("e", "KNN funciona bem em alta dimensão? Justifique.", ["Responder e justificar.", <p>Em geral não: o slide 23 lista a dificuldade com alta dimensionalidade entre as desvantagens. Com 100 atributos, é recomendável reduzir a dimensão antes ou escolher outro modelo.</p>], <span>Em geral não (slide 23): as distâncias perdem o poder de distinguir vizinhos. Reduzir a dimensionalidade antes ajuda.</span>),
  ],
};

const QUESTIONS = [Q1, Q2, Q3, Q4Q, Q5, Q6, Q7, Q8, Q9, Q10];
function App() {
  return <GabaritoPage title="Gabarito animado — Lista de Exercícios 1 (KNN)" subtitle="Distância Euclidiana e Manhattan, vizinhos e votação, normalização, escolha de k, KNN para regressão, custo, ruído e dimensionalidade. Cada número desta página foi calculado por código (frações exatas) e conferido de forma independente." intro={<FormulasLista />} questions={QUESTIONS} />;
}
ReactDOM.createRoot(document.getElementById("root")).render(<App />);

