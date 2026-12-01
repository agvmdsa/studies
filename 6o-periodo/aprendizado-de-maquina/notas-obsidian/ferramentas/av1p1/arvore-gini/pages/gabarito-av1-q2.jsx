const Q = DS.enchente;
const TREE = buildTree(Q, "gini");
const ST = treeStats(TREE);
const T1 = buildTree(Q, "gini", { maxDepth: 1 });
const ST1 = treeStats(T1);
const ROOT_SPLITS = TREE.cands;                         // [Nível do Rio, Chuva Recente]
const C_NIVEL = ROOT_SPLITS[0], C_CHUVA = ROOT_SPLITS[1];
const FORTE = TREE.children.find((c) => c.value === "Forte").node;
const FRACA = TREE.children.find((c) => c.value === "Fraca").node;
const OPTS = { A: "FFVF", B: "VFVF", C: "FVVV", D: "VVFV", E: "FVVF" };
const optOf = (seq) => Object.keys(OPTS).filter((k) => OPTS[k] === seq)[0] || null;
const vf = (b) => (b ? "V" : "F");

// ---- valor de verdade de cada afirmativa, calculado a partir da árvore (nada digitado à mão) ----
const internals = []; walk(TREE, (n) => { if (!n.leaf) internals.push(n); });
const AFI = ST.total === 5 && ST.leaves === 3;                       // I
const AFII = internals.some((n) => n.impNum > 1e-12);                // II
const fracaRows = Q.rows.filter((r) => r[1] === "Fraca");
const AFIII = fracaRows.every((r) => predictRow(Q, TREE, r) === "Sim"); // III
const AFIV = Q.rows.every((r) => predictRow(Q, T1, r) === predictRow(Q, TREE, r)); // IV
const SEQ = vf(AFI) + vf(AFII) + vf(AFIII) + vf(AFIV);
const LETRA = optOf(SEQ);

// ---- leitura binária (complemento): divide Chuva = Forte em 2 ramos, testando as 3 partições possíveis ----
const vals = Q.attrs[0].values;                                       // Alto, Médio, Baixo
const BIN = vals.map((v) => {
  const a = FORTE.rows.filter((r) => r[0] === v), b = FORTE.rows.filter((r) => r[0] !== v);
  const ca = countsOf(Q, a), cb = countsOf(Q, b);
  const w = frAdd(frMul(Fr(a.length, FORTE.n), giniFr(ca)), frMul(Fr(b.length, FORTE.n), giniFr(cb)));
  return { v, ca, cb, na: a.length, nb: b.length, w, pure: frNum(w) === 0 };
});
const BEST_BIN = BIN.filter((x) => x.pure)[0];
const BIN_TOTAL = 1 + 1 + 1 + 2, BIN_LEAVES = 1 + 2;                  // raiz + Fraca + Forte + 2 filhos ; folhas = Fraca + 2
const SEQ_BIN = vf(BIN_TOTAL === 5 && BIN_LEAVES === 3) + vf(AFII) + vf(AFIII) + vf(AFIV);

const sg = (c) => frStr(c.weightedFr) + " ≈ " + fx(c.weightedNum, 3);

const STEPS = [
  { title: "Enunciado (transcrito das fotos da prova)", body: (<div>
    <p className="text-sm mb-2"><b>Q2 (1,5 pt).</b> Alerta de enchente. Utilizando o coeficiente de Gini, construa a árvore de decisão completa, realizando todas as divisões necessárias até que não seja possível reduzir a impureza dos nós. Em seguida, analise as afirmações:</p>
    <DataTable ds={Q} />
    <ul className="text-sm space-y-1 my-2">
      <li><b>I.</b> A árvore construída possui exatamente cinco nós, sendo três folhas.</li>
      <li><b>II.</b> Pelo menos um dos nós internos apresenta impureza diferente de zero antes da realização de sua divisão.</li>
      <li><b>III.</b> Todo exemplo cuja Chuva Recente seja Fraca será classificado como "Sim", independentemente do Nível do Rio.</li>
      <li><b>IV.</b> Caso a profundidade fosse limitada a 1, a classificação de todos os exemplos do conjunto permaneceria inalterada.</li>
    </ul>
    <p className="text-sm">Assinale a sequência correta (V/F) e <b>justifique, de forma objetiva e com os respectivos cálculos, cada afirmação</b>. Alternativas: A) F-F-V-F  B) V-F-V-F  C) F-V-V-V  D) V-V-F-V  E) F-V-V-F.</p>
  </div>) },
  { title: "O que a questão pede (em português simples)", body: (<div>
    <p className="mb-2">Duas tarefas em ordem: <b>(1)</b> montar a árvore inteira com Gini, mostrando as contas; <b>(2)</b> usar a árvore pronta para decidir se cada afirmativa é V ou F, com uma justificativa numérica para cada uma.</p>
    <Box kind="warn" label="Onde se perde nota">O professor anotou "Não demonstrado como chegou a esta resposta!". Escolher só a letra, mesmo certa, não vale: mostre Gini de cada nó, a comparação dos atributos e, para cada afirmativa, o número que a decide (nº de nós e folhas, Gini do nó, previsão do exemplo).</Box>
    <p className="text-sm">Roteiro: Gini da raiz → testar Nível do Rio e Chuva Recente → escolher → repetir no ramo impuro → desenhar → contar → julgar I a IV → montar a sequência.</p>
  </div>) },
  { title: "De onde vem cada valor", body: (<Fonte formulas={["Gini(nó) = 1 − Σ pᵢ²", "Gini_divisão = Σ (n_ramo / n)·Gini_ramo        ΔGini = Gini(pai) − Gini_divisão"]} rows={[
    ["Classes", "Sim, Não", "tab", "coluna 'Emitir Alerta?' da tabela do enunciado"],
    ["n da raiz", "6", "tab", "6 linhas da tabela"],
    ["Contagem na raiz", countsStr(Q, TREE.counts), "tab", "4 linhas Sim e 2 linhas Não"],
    ["pᵢ de um ramo", "contagem da classe no ramo ÷ n do ramo", "tab", "filtre a tabela pelo valor do atributo (ex.: Chuva = Forte) e conte"],
    ["n_ramo / n", "peso de cada ramo", "tab", "nº de linhas do ramo ÷ nº de linhas do nó pai"],
    ["Σ com 3 ramos", "um termo por valor de Nível", "compl", "o slide escreve só esq/dir; generalizamos a soma"],
  ]} />) },
  { title: "Gini da raiz", body: (<div>
    <p className="mb-2">Na raiz entram as 6 linhas: {countsStr(Q, TREE.counts)}.</p>
    <Eq>{giniExpr(TREE.counts)}</Eq>
    <p className="text-sm">A raiz é <b>impura</b> (Gini ≠ 0), então precisa ser dividida. Este número, 4/9, é o "Gini do pai" que usaremos nos ganhos.</p>
  </div>) },
  { title: "Teste 1: dividir por Nível do Rio", body: (<div>
    <SimpleTable columns={[{ label: "Nível do Rio", key: "v" }, { label: "n", key: "n" }, { label: "Contagem", key: "c" }, { label: "Gini do ramo", key: "g" }]} rows={C_NIVEL.groups.map((g) => ({ v: <b>{g.value}</b>, n: g.n, c: countsStr(Q, g.counts), g: <span className="font-mono text-xs">{giniExpr(g.counts)}</span> }))} />
    <Eq>{"Gini_divisão = (2/6)·(1/2) + (2/6)·0 + (2/6)·(1/2) = " + sg(C_NIVEL)}</Eq>
    <p className="text-sm">Alto e Baixo ficam misturados (1 Sim e 1 Não); só Médio fica puro.</p>
  </div>) },
  { title: "Teste 2: dividir por Chuva Recente", body: (<div>
    <SimpleTable columns={[{ label: "Chuva Recente", key: "v" }, { label: "n", key: "n" }, { label: "Contagem", key: "c" }, { label: "Gini do ramo", key: "g" }]} rows={C_CHUVA.groups.map((g) => ({ v: <b>{g.value}</b>, n: g.n, c: countsStr(Q, g.counts), g: <span className="font-mono text-xs">{giniExpr(g.counts)}</span> }))} />
    <Eq>{"Gini_divisão = (3/6)·(4/9) + (3/6)·0 = " + sg(C_CHUVA)}</Eq>
    <p className="text-sm">Fraca fica <b>pura</b> (3 Sim). Forte continua misturada: 1 Sim e 2 Não.</p>
  </div>) },
  { title: "Escolha da raiz", body: (<div>
    <SimpleTable columns={[{ label: "Atributo", key: "a" }, { label: "Gini_divisão", key: "w" }, { label: "ΔGini = 4/9 − Gini_divisão", key: "d" }]} rows={[
      { a: "Nível do Rio", w: sg(C_NIVEL), d: frStr(C_NIVEL.gainFr) + " ≈ " + fx(C_NIVEL.gainNum, 3) },
      { a: <b>Chuva Recente</b>, w: <b>{sg(C_CHUVA)}</b>, d: <b>{frStr(C_CHUVA.gainFr) + " ≈ " + fx(C_CHUVA.gainNum, 3)}</b> },
    ]} highlightRow={1} />
    <Box kind="conn" label="Decisão">Menor impureza ponderada: {frStr(C_CHUVA.weightedFr)} &lt; {frStr(C_NIVEL.weightedFr)}. A raiz é <b>Chuva Recente</b>. O ramo <b>Fraca</b> é puro ({countsStr(Q, FRACA.counts)}) e vira folha "Sim". O ramo <b>Forte</b> ({countsStr(Q, FORTE.counts)}, Gini {frStr(FORTE.impFr)}) é impuro e continua.</Box>
  </div>) },
  { title: "O nó Chuva = Forte: dividir de novo", body: (<div>
    <p className="text-sm mb-1">Chegam 3 exemplos: Alto/Não, Médio/Sim, Baixo/Não. Só sobrou o atributo Nível do Rio (Chuva já foi usado).</p>
    <SimpleTable columns={[{ label: "Nível do Rio", key: "v" }, { label: "n", key: "n" }, { label: "Contagem", key: "c" }, { label: "Gini", key: "g" }]} rows={FORTE.best.groups.map((g) => ({ v: <b>{g.value}</b>, n: g.n, c: countsStr(Q, g.counts), g: frStr(g.impFr) }))} />
    <Eq>{"Gini_divisão = (1/3)·0 + (1/3)·0 + (1/3)·0 = " + frStr(FORTE.best.weightedFr)}</Eq>
    <Eq>{"ΔGini = " + frStr(FORTE.impFr) + " − " + frStr(FORTE.best.weightedFr) + " = " + frStr(FORTE.best.gainFr) + " ≈ " + fx(FORTE.best.gainNum, 3) + "  (toda a impureza some)"}</Eq>
    <p className="text-sm">Três ramos, todos puros: Alto → Não, Médio → Sim, Baixo → Não. Não há mais o que dividir.</p>
  </div>) },
  { title: "A árvore final e a contagem", body: (<div>
    <TreeSVG ds={Q} tree={TREE} crit="gini" />
    <SimpleTable columns={[{ label: "Medida", key: "m" }, { label: "Valor", key: "v" }, { label: "Como contar", key: "c" }]} rows={[
      { m: "Nós internos", v: ST.internal, c: "a raiz (Chuva Recente) e o nó Chuva = Forte (Nível do Rio)" },
      { m: "Folhas", v: ST.leaves, c: "Fraca→Sim; Alto→Não; Médio→Sim; Baixo→Não" },
      { m: "Total de nós", v: <b>{ST.total}</b>, c: ST.internal + " + " + ST.leaves },
      { m: "Profundidade", v: ST.depth, c: "caminho mais longo: Chuva, depois Nível" },
    ]} />
  </div>) },
  { title: "Afirmativa I: exatamente cinco nós, sendo três folhas", body: (<div>
    <Box kind="conn" label={"Resultado: " + vf(AFI)}>A árvore tem <b>{ST.total} nós</b> ({ST.internal} internos + {ST.leaves} folhas), não cinco. Também são <b>{ST.leaves} folhas</b>, não três. Portanto a afirmativa I é <b>{AFI ? "verdadeira" : "falsa"}</b>.</Box>
    <Eq>{"nós = " + ST.internal + " internos + " + ST.leaves + " folhas = " + ST.total + "  ≠ 5"}</Eq>
    <p className="text-sm">Cinco nós e três folhas só ocorre se Chuva = Forte se dividisse em <b>dois</b> ramos (passo "E se a divisão for binária?").</p>
  </div>) },
  { title: "Afirmativa II: algum nó interno é impuro antes de dividir", body: (<div>
    <Box kind="conn" label={"Resultado: " + vf(AFII)}>Nós internos e suas impurezas antes da divisão:</Box>
    <SimpleTable columns={[{ label: "Nó interno", key: "n" }, { label: "Contagem", key: "c" }, { label: "Gini antes de dividir", key: "g" }]} rows={internals.map((n) => ({ n: n.path.length ? n.path.join(" e ") : "raiz", c: countsStr(Q, n.counts), g: frStr(n.impFr) + " ≈ " + fx(n.impNum, 3) }))} />
    <p className="text-sm">Os dois têm Gini 4/9 ≠ 0, então a afirmativa II é <b>verdadeira</b>. Observação: todo nó interno é impuro por construção, porque um nó puro vira folha e não se divide.</p>
  </div>) },
  { title: "Afirmativa III: Chuva Fraca → sempre Sim", body: (<div>
    <Box kind="conn" label={"Resultado: " + vf(AFIII)}>O ramo Chuva = Fraca tem {countsStr(Q, FRACA.counts)}: Gini = {frStr(FRACA.impFr)} (puro), e é folha "Sim". Conferindo cada exemplo desse ramo:</Box>
    <SimpleTable columns={[{ label: "Nível do Rio", key: "n" }, { label: "Chuva", key: "c" }, { label: "Real", key: "r" }, { label: "Previsto pela árvore", key: "p" }]} rows={fracaRows.map((r) => ({ n: r[0], c: r[1], r: r[2], p: <b>{predictRow(Q, TREE, r)}</b> }))} />
    <p className="text-sm">Os três (Alto, Médio e Baixo) são previstos "Sim", <b>independentemente do Nível do Rio</b>. A afirmativa III é <b>verdadeira</b>.</p>
  </div>) },
  { title: "Afirmativa IV: profundidade limitada a 1 não muda nada?", body: (<div>
    <Box kind="conn" label={"Resultado: " + vf(AFIV)}>Com profundidade máxima 1 a árvore é só a raiz Chuva Recente e dois filhos que viram folhas pela <b>classe majoritária</b>: Fraca → Sim ({countsStr(Q, FRACA.counts)}); Forte → <b>{T1.children.find((c) => c.value === "Forte").node.label}</b> ({countsStr(Q, FORTE.counts)}: 2 Não contra 1 Sim).</Box>
    <SimpleTable columns={[{ label: "Nível", key: "n" }, { label: "Chuva", key: "c" }, { label: "Real", key: "r" }, { label: "Árvore completa", key: "p" }, { label: "Profundidade 1", key: "q" }, { label: "Mudou?", key: "m" }]} rows={Q.rows.map((r) => {
      const a = predictRow(Q, TREE, r), b = predictRow(Q, T1, r);
      return { n: r[0], c: r[1], r: r[2], p: a, q: b, m: a === b ? "não" : <b className="text-red-700">SIM</b> };
    })} />
    <TreeSVG ds={Q} tree={T1} crit="gini" />
    <p className="text-sm">O exemplo <b>Médio / Forte</b> (real Sim) passa de "Sim" para "Não": a classificação mudou. A afirmativa IV é <b>falsa</b>. Acerto no treino: {trainHits(Q, TREE)}/6 com a árvore completa e {trainHits(Q, T1)}/6 com profundidade 1.</p>
  </div>) },
  { title: "A sequência e a alternativa", body: (<div>
    <Eq>{"I = " + vf(AFI) + "   II = " + vf(AFII) + "   III = " + vf(AFIII) + "   IV = " + vf(AFIV) + "   →   " + SEQ.split("").join("-")}</Eq>
    <SimpleTable columns={[{ label: "Alternativa", key: "a" }, { label: "Sequência", key: "s" }, { label: "Confere?", key: "c" }]} rows={Object.keys(OPTS).map((k) => ({
      a: <b>{k}</b>, s: OPTS[k].split("").join("-"), c: OPTS[k] === SEQ ? <b className="text-emerald-700">SIM, alternativa {k}</b> : "não: " + OPTS[k].split("").map((x, i) => (x !== SEQ[i] ? ["I", "II", "III", "IV"][i] + " diverge" : null)).filter(Boolean).join(", "),
    }))} highlightRow={LETRA ? Object.keys(OPTS).indexOf(LETRA) : -1} />
    <Box kind="def" label="Resposta">Alternativa <b>{LETRA}</b> ({SEQ.split("").join("-")}).</Box>
  </div>) },
  { title: "E se a divisão for binária? (complemento)", body: (<div>
    <p className="text-sm mb-2">O enunciado não diz se cada nó se divide em um ramo por valor ou em dois ramos. Veja o que muda no nó Chuva = Forte se a árvore só pudesse separar em 2 grupos (o formato esq/dir da fórmula do slide):</p>
    <SimpleTable columns={[{ label: "Partição de Nível do Rio", key: "p" }, { label: "Contagens", key: "c" }, { label: "Gini_divisão", key: "w" }]} rows={BIN.map((x) => ({
      p: "{" + x.v + "} contra {" + vals.filter((v) => v !== x.v).join(", ") + "}", c: countsStr(Q, x.ca) + " e " + countsStr(Q, x.cb), w: frStr(x.w) + " ≈ " + fx(frNum(x.w), 3) + (x.pure ? "  ← puro" : ""),
    }))} highlightRow={BIN.indexOf(BEST_BIN)} />
    <p className="text-sm my-2">A melhor partição é <b>{"{" + BEST_BIN.v + "} contra o resto"}</b>: os dois filhos ficam puros. A árvore teria <b>{BIN_TOTAL} nós e {BIN_LEAVES} folhas</b>, e a afirmativa I viraria <b>verdadeira</b>. A sequência seria <b>{SEQ_BIN.split("").join("-")}</b>.</p>
    <Box kind={optOf(SEQ_BIN) ? "conn" : "warn"} label="Por que a leitura é divisão múltipla">{optOf(SEQ_BIN) ? "Essa sequência está nas alternativas." : "A sequência " + SEQ_BIN.split("").join("-") + " NÃO existe entre as alternativas A–E. Só a leitura com um ramo por valor (6 nós, 4 folhas) produz uma sequência oferecida (" + SEQ.split("").join("-") + " = " + LETRA + ")."} Portanto a leitura coerente com as alternativas é a de divisão múltipla (inferência: o enunciado não afirma isso). Mesmo assim, escreva na resposta "usei um ramo por valor do atributo" para não deixar a leitura implícita.</Box>
  </div>) },
  { title: "Modelo de resposta para escrever na prova", body: (<div className="text-sm space-y-1">
    <p><b>1. Raiz.</b> Contagem [4 Sim, 2 Não]; Gini = 1 − (4/6)² − (2/6)² = 4/9.</p>
    <p><b>2. Candidatos.</b> Nível: (2/6)(1/2) + (2/6)(0) + (2/6)(1/2) = 1/3. Chuva: (3/6)(4/9) + (3/6)(0) = 2/9. Menor Gini ponderado: Chuva Recente. Fraca = puro → folha Sim.</p>
    <p><b>3. Chuva = Forte.</b> [1 Sim, 2 Não], Gini = 4/9 ≠ 0. Dividir por Nível: três folhas puras (Alto→Não, Médio→Sim, Baixo→Não), Gini ponderado 0. Usei um ramo por valor.</p>
    <p><b>4. Contagem.</b> 2 nós internos + 4 folhas = 6 nós.</p>
    <p><b>5. I:</b> F (são 6 nós e 4 folhas). <b>II:</b> V (raiz e Chuva = Forte têm Gini 4/9). <b>III:</b> V (Fraca é nó puro, 3 Sim). <b>IV:</b> F (com profundidade 1, Forte vira "Não" e Médio/Forte/Sim é classificado errado).</p>
    <p><b>6. Resposta:</b> F-V-V-F, alternativa <b>E</b>.</p>
  </div>) },
];

function App() {
  return <LessonShell title="Gabarito animado — AV1 Parte 1 · Questão 2" subtitle="Árvore de decisão com Gini, contagem de nós e folhas e quatro afirmativas V/F. Enunciado transcrito das fotos da prova; todos os números e os V/F são calculados pelo código." steps={STEPS}
    intro={<Box kind="def" label="Como usar">Tente no papel primeiro; depois avance com <b>Próximo</b> (ou ▶ Tocar). A resposta é construída passo a passo, igual ao que se espera na folha de prova.</Box>} />;
}
