// ===================== PÁGINA: Como ler a tabela de dados da árvore =====================
// C (constantes calculadas em Python com frações exatas) é injetado antes deste código.

const CLASSES = ["Sim", "Não"];
const DSV = {
  pdf: { nome: "PDF (alagamento)", enunciado: "Considere o conjunto de dados abaixo, que registra se um alerta deve ser emitido, com base no nível do rio e na intensidade da chuva recente.",
    attrs: ["Nível do Rio", "Chuva Recente"], alvo: "Emitir Alerta?",
    rows: [["Alto", "Forte", "Não"], ["Alto", "Fraca", "Sim"], ["Médio", "Forte", "Sim"], ["Médio", "Fraca", "Sim"], ["Baixo", "Forte", "Não"], ["Baixo", "Fraca", "Sim"]],
    III: "Todo exemplo cuja Chuva Recente seja Fraca será classificado como \"Sim\", independentemente do Nível do Rio.", IIIattr: 1, IIIval: "Fraca" },
  A: { nome: "Versão A (oferta)", enunciado: "Considere o conjunto de dados abaixo, que registra se uma oferta promocional deve ser enviada, com base na faixa etária do cliente e no seu nível de engajamento.",
    attrs: ["Faixa Etária", "Engajamento"], alvo: "Enviar Oferta?",
    rows: [["Jovem", "Alto", "Sim"], ["Jovem", "Baixo", "Sim"], ["Adulto", "Alto", "Não"], ["Adulto", "Baixo", "Sim"], ["Idoso", "Alto", "Não"], ["Idoso", "Baixo", "Sim"]],
    III: "Todo exemplo cujo Engajamento seja Alto será classificado como \"Sim\", independentemente da Faixa Etária.", IIIattr: 1, IIIval: "Alto" },
  B: { nome: "Versão B (entrega)", enunciado: "Considere o conjunto de dados abaixo, que registra se um pedido deve receber entrega prioritária, com base na localização de destino e no valor do pedido.",
    attrs: ["Localização", "Valor"], alvo: "Prioritária?",
    rows: [["Próxima", "Alto", "Sim"], ["Próxima", "Baixo", "Sim"], ["Média", "Alto", "Sim"], ["Média", "Baixo", "Não"], ["Distante", "Alto", "Sim"], ["Distante", "Baixo", "Não"]],
    III: "Todo exemplo cujo Valor do Pedido seja Alto será classificado como \"Sim\", independentemente da Localização.", IIIattr: 1, IIIval: "Alto" },
};
const NOMES = { pdf: DSV.pdf.nome, A: DSV.A.nome, B: DSV.B.nome };

// ---------- contas (o JS recalcula e confere com o Python) ----------
const valuesOf = (ds, i) => { const v = []; ds.rows.forEach((r) => { if (!v.includes(r[i])) v.push(r[i]); }); return v; };
const countCls = (rows) => CLASSES.map((c) => rows.filter((r) => r[r.length - 1] === c).length);
function splitInfo(ds, i, rows = ds.rows) {
  const n = rows.length;
  const ramos = valuesOf({ rows }, i).map((v) => { const sub = rows.filter((r) => r[i] === v); const cont = countCls(sub); return { valor: v, sub, cont, gini: giniFr(cont) }; });
  let pond = Fr(0); ramos.forEach((r) => { pond = frAdd(pond, frMul(Fr(r.sub.length, n), r.gini)); });
  let simples = Fr(0); ramos.forEach((r) => { simples = frAdd(simples, frDiv(r.gini, Fr(ramos.length))); });
  return { ramos, pond, simples, n };
}
const bestAttr = (ds) => (frNum(splitInfo(ds, 0).pond) <= frNum(splitInfo(ds, 1).pond) ? 0 : 1);
// conferência com as constantes do Python: se divergir, a página avisa em vez de ensinar número errado
const CONF = [];
Object.keys(DSV).forEach((k) => {
  const ds = DSV[k]; const py = C.arv[k];
  if (!frEq(giniFr(countCls(ds.rows)), py.giniRaiz)) CONF.push(k + ": Gini da raiz");
  [0, 1].forEach((i) => { const s = splitInfo(ds, i); if (!frEq(s.pond, py.attrs[i].pond)) CONF.push(k + ": ponderado de " + ds.attrs[i]);
    s.ramos.forEach((r, j) => { if (!frEq(r.gini, py.attrs[i].ramos[j].gini)) CONF.push(k + ": Gini do ramo " + r.valor); }); });
  if (bestAttr(ds) !== py.melhor) CONF.push(k + ": melhor atributo");
});
(function () { const p = C.parque; let pond = Fr(0), simp = Fr(0); p.ramos.forEach((r) => { const g = giniFr(r.cont); pond = frAdd(pond, frMul(Fr(sum(r.cont), 10), g)); simp = frAdd(simp, frDiv(g, Fr(3))); });
  if (!frEq(pond, p.pond) || !frEq(simp, p.simples)) CONF.push("exemplo do parque"); })();

// ---------- tabela no formato do professor ----------
const VAL_COLORS = ["bg-sky-100", "bg-amber-100", "bg-violet-100"];
const VAL_TEXT = ["text-sky-900", "text-amber-900", "text-violet-900"];
function ProfTable({ ds, rows = ds.rows, rowCls = null, anatomy = false, onRow = null, sel = -1, dimAlvo = false, colHl = -1 }) {
  const th = "border-2 border-neutral-900 px-3 py-2 font-bold text-left align-bottom";
  const td = "border-2 border-neutral-900 px-3 py-1.5 text-center";
  return (
    <div className="overflow-x-auto my-2"><table className="border-collapse bg-white text-base">
      <thead>
        {anatomy && <tr>
          {ds.attrs.map((a, i) => <th key={i} className="px-2 pb-1 text-left"><Tag color="bg-blue-100 text-blue-900">ATRIBUTO {i + 1}</Tag><span className="block text-xs font-normal text-blue-900">uma pergunta que a árvore pode fazer</span></th>)}
          <th className="px-2 pb-1 text-left"><Tag color="bg-emerald-100 text-emerald-900">ALVO</Tag><span className="block text-xs font-normal text-emerald-900">a resposta que se quer prever</span></th>
        </tr>}
        <tr>{ds.attrs.map((a, i) => <th key={i} className={th + (colHl === i ? " bg-amber-100" : "")}>{a}</th>)}<th className={th + " bg-emerald-50"}>{ds.alvo}</th></tr>
      </thead>
      <tbody>{rows.map((r, k) => (
        <tr key={k} onClick={onRow ? () => onRow(k) : undefined}
          className={(rowCls ? rowCls(r, k) : "") + (onRow ? " cursor-pointer hover:outline hover:outline-2 hover:outline-indigo-400" : "") + (sel === k ? " outline outline-2 outline-indigo-600" : "")}>
          {r.slice(0, -1).map((c, j) => <td key={j} className={td + (colHl === j ? " font-bold" : "")}>{c}</td>)}
          <td className={td + " font-bold " + (dimAlvo ? "" : "bg-emerald-50")}>{r[r.length - 1]}</td>
        </tr>))}</tbody>
    </table></div>
  );
}

// ---------- tabela de contagem atributo × classe ----------
function CountTable({ ds, i, info }) {
  return (
    <SimpleTable columns={[{ label: ds.attrs[i] + " (ramo)", key: "v" }, { label: "Sim", key: "s" }, { label: "Não", key: "n" }, { label: "Total no ramo", key: "t" }, { label: "Gini do ramo", key: "g" }]}
      rows={info.ramos.map((r, j) => ({ v: <span className={"px-1.5 rounded " + VAL_COLORS[j] + " " + VAL_TEXT[j] + " font-semibold"}>{r.valor}</span>, s: r.cont[0], n: r.cont[1], t: r.sub.length,
        g: <span className="font-mono text-sm">{giniExpr(r.cont)}</span> }))} />
  );
}

// ---------- explorador: escolha um atributo ----------
function Explorer({ ds }) {
  const [i, setI] = useState(0);
  const info = splitInfo(ds, i);
  const vals = info.ramos.map((r) => r.valor);
  const raiz = countCls(ds.rows);
  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-2"><span className="text-sm font-semibold">Dividir por:</span>
        {ds.attrs.map((a, j) => <button key={j} onClick={() => setI(j)} className={"px-3 py-1 rounded border text-sm " + (i === j ? "bg-indigo-700 text-white border-indigo-700" : "bg-white border-neutral-300")}>{a}</button>)}</div>
      <p className="text-sm">Cada cor é um <b>ramo</b>: as linhas que respondem a pergunta "{ds.attrs[i]}?" com o mesmo valor. Conte, <b>dentro de cada cor</b>, quantas linhas têm Sim e quantas têm Não na coluna <b>{ds.alvo}</b>.</p>
      <ProfTable ds={ds} colHl={i} rowCls={(r) => VAL_COLORS[vals.indexOf(r[i])]} />
      <CountTable ds={ds} i={i} info={info} />
      <Box kind="formula" label="Ponderado (cada ramo pesa pelo número de linhas)">
        <span className="font-mono">Gini({ds.attrs[i]}) = {info.ramos.map((r) => r.sub.length + "/" + info.n + " · " + frStr(r.gini)).join(" + ")} = <b>{frStr(info.pond)} ≈ {fx(frNum(info.pond))}</b></span>
      </Box>
      <p className="text-sm">Antes de dividir, o nó raiz tem {raiz[0]} Sim e {raiz[1]} Não: <span className="font-mono">{giniExpr(raiz)}</span>. A redução de impureza com {ds.attrs[i]} é {frStr(giniFr(raiz))} − {frStr(info.pond)} = <b>{frStr(frSub(giniFr(raiz), info.pond))}</b>. Troque o atributo acima e compare: vence o que tiver o <b>menor</b> ponderado.</p>
    </div>
  );
}

// ---------- a tabela encolhe: sub-tabelas por ramo ----------
function Shrink({ ds }) {
  const b = bestAttr(ds); const o = 1 - b; const info = splitInfo(ds, b);
  return (
    <div>
      <p className="text-sm">O melhor atributo é <b>{ds.attrs[b]}</b> (ponderado {frStr(info.pond)}). Depois de dividir, cada ramo fica com uma <b>tabela menor</b>, só com as linhas dele. A coluna {ds.attrs[b]} some, porque dentro do ramo todas as linhas têm o mesmo valor.</p>
      <div className="grid gap-3 md:grid-cols-2">
        {info.ramos.map((r, j) => {
          const pura = r.cont[0] === 0 || r.cont[1] === 0;
          const sub2 = pura ? null : splitInfo(ds, o, r.sub);
          return (
            <div key={j} className={"rounded-lg border p-3 " + VAL_COLORS[j]}>
              <p className="font-semibold text-sm mb-1">Ramo {ds.attrs[b]} = {r.valor} ({r.sub.length} linhas: {r.cont[0]} Sim, {r.cont[1]} Não; Gini {frStr(r.gini)})</p>
              <ProfTable ds={{ attrs: [ds.attrs[o]], alvo: ds.alvo }} rows={r.sub.map((x) => [x[o], x[2]])} />
              {pura ? <Box kind="ok" label="Puro">só tem "{r.sub[0][2]}" na coluna-alvo, então vira <b>FOLHA = {r.sub[0][2]}</b>. Não há mais o que perguntar.</Box>
                : <Box kind="tip" label="Impuro">ainda mistura Sim e Não, então pergunta-se o outro atributo, <b>{ds.attrs[o]}</b>: {sub2.ramos.map((s) => s.valor + " → " + s.sub[0][2]).join("; ")}. Cada sub-ramo tem 1 linha (Gini 0) e vira folha. Ponderado do nó: {frStr(sub2.pond)}.</Box>}
            </div>);
        })}
      </div>
      <TreeText ds={ds} />
    </div>
  );
}
function TreeText({ ds }) {
  const b = bestAttr(ds); const o = 1 - b; const info = splitInfo(ds, b);
  const lines = [ds.attrs[b] + "?"];
  info.ramos.forEach((r, j) => {
    const last = j === info.ramos.length - 1; const pura = r.cont[0] === 0 || r.cont[1] === 0;
    lines.push((last ? "└── " : "├── ") + r.valor + (pura ? " → " + r.sub[0][2] + "  (folha)" : " → " + ds.attrs[o] + "?"));
    if (!pura) splitInfo(ds, o, r.sub).ramos.forEach((s, t, arr) => lines.push((last ? "    " : "│   ") + (t === arr.length - 1 ? "└── " : "├── ") + s.valor + " → " + s.sub[0][2] + "  (folha)"));
  });
  return (<div><p className="text-sm font-semibold mt-3">A árvore que sai dessas tabelas (no mesmo estilo de desenho da Lista 3 do professor):</p>
    <pre className="bg-neutral-100 border border-neutral-300 rounded p-3 text-sm overflow-x-auto">{lines.join("\n")}</pre></div>);
}

// ---------- filtro para conferir afirmativas ----------
function Filter({ ds }) {
  const [i, setI] = useState(ds.IIIattr);
  const vals = valuesOf(ds, i);
  const [v, setV] = useState(ds.IIIval);
  const vv = vals.includes(v) ? v : vals[0];
  const rows = ds.rows.filter((r) => r[i] === vv);
  const c = countCls(rows);
  return (
    <div>
      <div className="flex flex-wrap gap-2 items-center text-sm mb-1">
        <span className="font-semibold">Mostrar só as linhas com</span>
        <select className="border rounded px-2 py-1" value={i} onChange={(e) => setI(+e.target.value)}>{ds.attrs.map((a, j) => <option key={j} value={j}>{a}</option>)}</select>
        <span>=</span>
        <select className="border rounded px-2 py-1" value={vv} onChange={(e) => setV(e.target.value)}>{vals.map((x) => <option key={x}>{x}</option>)}</select>
      </div>
      <ProfTable ds={ds} rowCls={(r) => (r[i] === vv ? "bg-amber-100" : "opacity-30")} />
      <p className="text-sm">Linhas filtradas: <b>{rows.length}</b>, com {c[0]} Sim e {c[1]} Não. {c[1] === 0 ? "Todas são Sim: o filtro confirma a afirmação \"todo exemplo com " + ds.attrs[i] + " = " + vv + " é Sim\"." : c[0] === 0 ? "Todas são Não." : "Há mistura: a afirmação \"todo exemplo com " + ds.attrs[i] + " = " + vv + " é Sim\" é falsa."}</p>
    </div>
  );
}

// ---------- mini-treino (respostas calculadas a partir dos dados) ----------
function buildQuiz() {
  const qs = [];
  const shuffle = (opts, correctVal) => ({ options: opts, correct: opts.indexOf(correctVal) });
  // 1. qual é o alvo (A)
  { const ds = DSV.A; const o = shuffle([ds.attrs[0], ds.attrs[1], ds.alvo], ds.alvo);
    qs.push({ q: "Versão A: qual coluna é o ALVO (o que a árvore tem de prever)?", ...o, explain: "É a última coluna, a que tem \"?\": \"" + ds.alvo + "\". As duas primeiras são atributos, as perguntas que a árvore pode fazer." }); }
  // 2. contagem simples (PDF)
  { const ds = DSV.pdf; const n = ds.rows.filter((r) => r[0] === "Alto" && r[2] === "Sim").length;
    qs.push({ q: "Versão do PDF: quantos exemplos têm Nível do Rio = Alto E Emitir Alerta? = Sim?", options: ["0", "1", "2", "3"], correct: n,
      explain: "Filtre as linhas com Alto (são 2: Alto/Forte/Não e Alto/Fraca/Sim) e conte os Sim no alvo: " + n + "." }); }
  // 3. quais contagens entram no Gini (B, Valor = Baixo)
  { const ds = DSV.B; const sub = ds.rows.filter((r) => r[1] === "Baixo"); const c = countCls(sub); const certo = c[0] + " Sim e " + c[1] + " Não";
    const o = shuffle(["3 Baixo e 3 Alto", certo, "2 Sim e 1 Não", "4 Sim e 2 Não"], certo);
    qs.push({ q: "Versão B: para calcular o Gini do ramo Valor = Baixo, quais contagens você usa?", ...o,
      explain: "Use as classes do ALVO dentro do ramo: as 3 linhas com Valor Baixo são Próxima/Sim, Média/Não e Distante/Não, então " + certo + ". \"3 Baixo e 3 Alto\" é a contagem do atributo, que não mede impureza." }); }
  // 4. Gini de ramo (A, Engajamento = Alto)
  { const ds = DSV.A; const g = frStr(giniFr(countCls(ds.rows.filter((r) => r[1] === "Alto")))); const o = shuffle(["0", "1/2", "4/9", "2/3"], g);
    qs.push({ q: "Versão A: qual é o Gini do ramo Engajamento = Alto?", ...o, explain: "No ramo há 1 Sim (Jovem) e 2 Não (Adulto e Idoso): " + giniExpr([1, 2]) + "." }); }
  // 5. ponderado (PDF, Nível)
  { const ds = DSV.pdf; const p = frStr(splitInfo(ds, 0).pond); const o = shuffle(["1/3", "2/9", "4/9", "1/2"], p);
    qs.push({ q: "Versão do PDF: qual é o Gini ponderado da divisão por Nível do Rio?", ...o,
      explain: "Ramos Alto (1 Sim, 1 Não: 1/2), Médio (2 Sim: 0) e Baixo (1 Sim, 1 Não: 1/2), cada um com 2 de 6 linhas: 2/6·1/2 + 2/6·0 + 2/6·1/2 = " + p + ". A Chuva Recente dá 2/9, menor, por isso ela vai para a raiz." }); }
  // 6. afirmativa III (B)
  { const ds = DSV.B; const ok = countCls(ds.rows.filter((r) => r[1] === "Alto"))[1] === 0; const a = "V: as 3 linhas com Valor Alto são Sim", b = "F: há uma linha com Valor Alto e Não";
    qs.push({ q: "Versão B: a afirmativa III (\"todo exemplo com Valor Alto será Sim\") se confere filtrando a tabela. Ela é…", options: [a, b], correct: ok ? 0 : 1,
      explain: "Filtre Valor = Alto: Próxima/Sim, Média/Sim e Distante/Sim. Como esse ramo é puro, a árvore o transforma numa folha Sim." }); }
  // 7. profundidade 1 (A)
  { const ds = DSV.A; const b = bestAttr(ds); const imp = splitInfo(ds, b).ramos.find((r) => r.cont[0] && r.cont[1]); const maj = imp.cont[0] >= imp.cont[1] ? "Sim" : "Não"; const err = imp.sub.filter((r) => r[2] !== maj).length;
    qs.push({ q: "Versão A: se a profundidade fosse limitada a 1, quantos exemplos passariam a ser classificados errado?", options: ["0", "1", "2", "3"], correct: err,
      explain: "Com profundidade 1 só a raiz (" + ds.attrs[b] + ") divide. O ramo " + imp.valor + " (" + imp.cont[0] + " Sim, " + imp.cont[1] + " Não) vira folha pela maioria, \"" + maj + "\", e a linha " + imp.sub.filter((r) => r[2] !== maj).map((r) => r.join("/")).join(", ") + " fica errada: " + err + " exemplo." }); }
  return qs;
}

// ---------- passos ----------
function makeSteps(ver) {
  const ds = DSV[ver];
  const raiz = countCls(ds.rows);
  const b = bestAttr(ds);
  return [
    { title: "1. A tabela como o professor desenha", body: (<div>
      <p className="text-sm mb-1 italic">"{ds.enunciado}"</p>
      <ProfTable ds={ds} />
      <p className="text-sm">É assim que a Q2 aparece na prova (três colunas, seis linhas, bordas grossas). A tabela não é uma conta pronta: é a <b>lista de exemplos</b> com a qual a árvore vai ser construída. Os próximos passos mostram como ler cada pedaço. Troque a versão no topo para ver as outras provas, que têm exatamente o mesmo formato.</p>
      <Box kind="conn">Nas listas do professor o formato é o mesmo, com mais colunas: spam (Palavra-chave, Links externos, Domínio, Spam), parque (Clima, Temperatura, Vento, Vai ao parque) e esporte (Tempo, Umidade, Vento, Praticar Esporte). A regra de leitura não muda.</Box>
    </div>) },
    { title: "2. Anatomia: linha = exemplo, colunas da esquerda = atributos, última coluna = alvo", body: <Anatomy ds={ds} raiz={raiz} /> },
    { title: "3. Explorador: escolha um atributo e conte as classes de cada ramo", body: <Explorer ds={ds} key={ver} /> },
    { title: "4. Depois de dividir, a tabela encolhe", body: <Shrink ds={ds} /> },
    { title: "5. Leituras erradas comuns", body: <Erros ds={ds} b={b} /> },
    { title: "6. Ler as afirmativas da prova olhando a tabela", body: (<div>
      <p className="text-sm">Algumas afirmativas da Q2 se conferem <b>só filtrando linhas</b>, sem conta. A afirmativa III desta versão diz:</p>
      <p className="text-sm italic border-l-4 border-neutral-400 pl-2 my-2">III. {ds.III}</p>
      <Filter ds={ds} key={ver} />
      <Box kind="tip" label="Afirmativa IV (profundidade limitada a 1)">com profundidade 1 só a raiz divide. Olhe a sub-tabela do ramo impuro (passo 4): ela vira folha pela classe da maioria, e a linha da minoria passa a ser classificada errado. Se existir pelo menos uma linha assim, "a classificação de todos permaneceria inalterada" é falsa.</Box>
      <Box kind="tip" label="Afirmativas I e II">I (nós e folhas) se conta no desenho do passo 4: cada pergunta e cada folha é um nó. II (impureza antes de dividir) se vê na sub-tabela: se um nó interno mistura Sim e Não, a impureza dele é diferente de zero.</Box>
    </div>) },
    { title: "7. Mini-treino de leitura (as três versões)", body: (<div>{buildQuiz().map((q, i) => <Quiz key={ver + i} {...q} />)}</div>) },
    { title: "8. Checklist antes de calcular", body: (<div>
      <ol className="list-decimal ml-5 text-sm space-y-2">
        <li>Achei a <b>coluna-alvo</b> (a última, normalmente com "?") e a circulei. Ela nunca é uma pergunta da árvore.</li>
        <li>Contei as classes do alvo na tabela inteira ({raiz[0]} Sim, {raiz[1]} Não nesta versão) e calculei o Gini da raiz.</li>
        <li>Para cada atributo, montei a <b>tabela de contagem</b> (valor × Sim/Não), contando o <b>alvo</b> dentro de cada valor, não o próprio valor.</li>
        <li>Calculei o Gini de cada ramo e o <b>ponderado</b> pelo tamanho do ramo (n_ramo / n).</li>
        <li>Escolhi o atributo de <b>menor</b> ponderado e escrevi a comparação dos dois na prova.</li>
        <li>Refiz a leitura na <b>sub-tabela</b> de cada ramo impuro, até todas as folhas ficarem puras.</li>
        <li>Para as afirmativas, filtrei as linhas citadas e conferi contra o desenho da árvore.</li>
        <li>Escrevi as contagens e as contas, não só o resultado: o professor anotou "Não demonstrado como chegou a esta resposta!" nesta questão.</li>
      </ol>
    </div>) },
  ];
}

function Anatomy({ ds, raiz }) {
  const [sel, setSel] = useState(2);
  const r = ds.rows[sel];
  return (<div>
    <ProfTable ds={ds} anatomy onRow={setSel} sel={sel} />
    <Box kind="def" label={"Linha " + (sel + 1) + " (clique em outra linha)"}>esta linha é <b>um exemplo</b> já observado: quando {ds.attrs[0]} = <b>{r[0]}</b> e {ds.attrs[1]} = <b>{r[1]}</b>, a resposta foi <b>{ds.alvo.replace("?", "")} = {r[2]}</b>.</Box>
    <ul className="list-disc ml-5 text-sm space-y-1">
      <li><b>Colunas da esquerda ({ds.attrs.join(" e ")})</b>: atributos. São as perguntas que a árvore pode fazer num nó ("{ds.attrs[0]}?", "{ds.attrs[1]}?"). Cada valor diferente vira um ramo.</li>
      <li><b>Última coluna ({ds.alvo})</b>: o alvo. É a resposta que o modelo tem de prever para um exemplo novo, por isso <b>nunca</b> é uma pergunta da árvore. O "?" no nome é a pista que o professor deixa.</li>
      <li><b>As contas usam só as contagens do alvo.</b> Na tabela inteira são {raiz[0]} Sim e {raiz[1]} Não, então o Gini do nó raiz é <span className="font-mono">{giniExpr(raiz)}</span>.</li>
    </ul>
  </div>);
}

function Erros({ ds, b }) {
  const info = splitInfo(ds, b); const vcount = info.ramos.map((r) => r.sub.length); const p = C.parque;
  return (<div>
    <Box kind="warn" label="Erro 1: contar os valores do atributo em vez das classes do alvo">
      contar "{info.ramos.map((r) => r.sub.length + " " + r.valor).join(", ")}" e fazer <span className="font-mono">{giniExpr(vcount)}</span> mede como o atributo se distribui, não a impureza. O certo é contar, dentro de cada valor, quantos Sim e Não há no alvo: {info.ramos.map((r) => r.valor + " = " + r.cont[0] + " Sim e " + r.cont[1] + " Não").join("; ")}.
    </Box>
    <Box kind="warn" label="Erro 2: esquecer o peso de cada ramo">
      o Gini da divisão é a média <b>ponderada</b> pelo número de linhas do ramo. Nesta prova os ramos têm o mesmo tamanho, então a média simples dá o mesmo número por coincidência. Na Lista 3 (Q10, parque, atributo Clima) não dá: Ensolarado tem 4 linhas (1 Sim, 3 Não, Gini 3/8), Nublado 2 (Gini 0) e Chuvoso 4 (Gini 1/2).
      <span className="font-mono block mt-1">certo: 4/10·3/8 + 2/10·0 + 4/10·1/2 = {frStr(Fr(p.pond[0], p.pond[1]))} = {fx(p.pond[0] / p.pond[1])}</span>
      <span className="font-mono block">errado (média simples): (3/8 + 0 + 1/2)/3 = {frStr(Fr(p.simples[0], p.simples[1]))} ≈ {fx(p.simples[0] / p.simples[1])}</span>
    </Box>
    <Box kind="warn" label="Erro 3: tratar a coluna-alvo como atributo">
      "dividir por {ds.alvo}" daria ramos puros (Gini 0) na hora, mas é trapaça: para um exemplo novo você não sabe o alvo, é justamente o que quer prever. Só as colunas da esquerda podem virar perguntas.
    </Box>
    <Box kind="warn" label="Erro 4: calcular o p_i com a tabela inteira dentro de um ramo">
      dentro do ramo, o denominador é o número de linhas <b>do ramo</b> (3, ou 2), não 6. Por isso é útil reescrever a sub-tabela do ramo (passo 4) antes de calcular.
    </Box>
  </div>);
}

function App() {
  const [ver, setVer] = useState("pdf");
  const steps = useMemo(() => makeSteps(ver), [ver]);
  return (<div>
    {CONF.length > 0 && <div className="bg-red-600 text-white p-3 text-sm">Divergência entre o JS e o Python: {CONF.join("; ")}</div>}
    <LessonShell title="Como ler a tabela de dados da árvore de decisão" subtitle="AV1 Parte 1, Questão 2 (as três versões da prova) e Aula 07. Linha, atributo, alvo, tabela de contagem e de onde sai cada número do Gini."
      steps={steps} intro={<VersionPicker ver={ver} setVer={setVer} nomes={NOMES} />} />
  </div>);
}
ReactDOM.createRoot(document.getElementById("root")).render(<App />);
