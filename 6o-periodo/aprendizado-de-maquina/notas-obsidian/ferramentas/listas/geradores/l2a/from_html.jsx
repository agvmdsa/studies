
// ===================== Gabarito animado — Lista de Exercícios 2, Questões 1 a 5 (validação) =====================
// Todos os números desta página são calculados aqui a partir dos dados das constantes abaixo
// e conferidos por um script Python independente (frações exatas).
const { useState } = React;
const REVEAL_ALL = typeof globalThis !== "undefined" && globalThis.__REVEAL_ALL__ === true;

// ---------- matemática ----------
const fmt = (v, d = 2) => {
  if (v === null || v === undefined || !isFinite(v)) return "?";
  const r = Math.round(v * Math.pow(10, d)) / Math.pow(10, d);
  return String(r).replace("-", "−").replace(".", ",");
};
const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) { [a, b] = [b, a % b]; } return a; };
const frac = (a, b) => { const g = gcd(a, b); a /= g; b /= g; return b === 1 ? String(a) : a + "/" + b; };
const sum = (a) => a.reduce((s, x) => s + x, 0);
const mean = (a) => sum(a) / a.length;
const ssq = (a) => { const m = mean(a); return a.reduce((s, x) => s + (x - m) * (x - m), 0); };
const stdP = (a) => Math.sqrt(ssq(a) / a.length);          // np.std (slide 15): divide por N
const stdS = (a) => Math.sqrt(ssq(a) / (a.length - 1));    // amostral: divide por N − 1
const comb = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return Math.round(r); };
const pct = (v, d = 1) => fmt(100 * v, d) + "%";

// ---------- dados ----------
const Q1 = { ho: 95, kf: 86, sd: 4, k: 10 };
const Q1_EX = { N: 500, folds: [78, 82, 84, 84, 86, 86, 88, 90, 90, 92] };   // ilustrativo (complemento)
const Q2_EX = { N: 40, pos: 4 };                                              // ilustrativo (complemento)
const Q3 = { rep: 88, kf: 86, R: 10, testFrac: 0.3 };                        // 70/30 é suposição (o enunciado não diz)
const Q4_EX = { n: 20, acertos: 18 };                                         // ilustrativo (complemento)
const Q5_EX = { treino: [2, 4, 4, 4, 5, 5, 7, 9], val: [40, 50] };           // ilustrativo (complemento)

// Q1
const Q1_GAP = Q1.ho - Q1.kf;
const Q1_Z = Q1_GAP / Q1.sd;
const Q1_F1 = [Q1.kf - Q1.sd, Q1.kf + Q1.sd];
const Q1_F2 = [Q1.kf - 2 * Q1.sd, Q1.kf + 2 * Q1.sd];
const Q1_EP = Q1.sd / Math.sqrt(Q1.k);
const Q1_FT = Q1_EX.N / Q1.k, Q1_FTR = Q1_EX.N - Q1_FT, Q1_HOT = Math.ceil(Q1_EX.N * 0.3);
const Q1_M = mean(Q1_EX.folds), Q1_SQ = ssq(Q1_EX.folds);
// Q2
const Q2_P0 = comb(Q2_EX.N - Q2_EX.pos, 20) / comb(Q2_EX.N, 20);
const Q2_P1 = comb(Q2_EX.pos, 1) * comb(Q2_EX.N - Q2_EX.pos, 19) / comb(Q2_EX.N, 20);
const Q2_P0_FR = frac(comb(Q2_EX.N - Q2_EX.pos, 20), comb(Q2_EX.N, 20));
const Q2_P01_FR = frac(comb(Q2_EX.N - Q2_EX.pos, 20) + comb(Q2_EX.pos, 1) * comb(Q2_EX.N - Q2_EX.pos, 19), comb(Q2_EX.N, 20));
// Q3
const Q3_NUNCA = Math.pow(1 - Q3.testFrac, Q3.R);
const Q3_VEZES = Q3.R * Q3.testFrac;
// Q4
const Q4_SC = Array.from({ length: Q4_EX.n }, (_, i) => (i < Q4_EX.acertos ? 100 : 0));
const Q4_ACC = Q4_EX.acertos / Q4_EX.n;
const Q4_EP = Math.sqrt(Q4_ACC * (1 - Q4_ACC) / Q4_EX.n);
// Q5
const Q5_TODOS = Q5_EX.treino.concat(Q5_EX.val);
const Q5_MT = mean(Q5_EX.treino), Q5_ST = stdP(Q5_EX.treino);
const Q5_MA = mean(Q5_TODOS), Q5_SA = stdP(Q5_TODOS);
const zc = (x) => (x - Q5_MT) / Q5_ST, zv = (x) => (x - Q5_MA) / Q5_SA;

// ---------- componentes ----------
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
function SimpleTable({ columns, rows, highlightRow = -1, small = false }) {
  return (
    <div className="overflow-x-auto">
      <table className={"w-full border-collapse my-2 " + (small ? "text-xs" : "text-sm")}>
        <thead><tr className="bg-neutral-800 text-white">
          {columns.map((c, i) => <th key={i} className="px-2 py-1.5 text-left">{c.label}</th>)}
        </tr></thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className={"border-b border-neutral-200 align-top " + (i === highlightRow ? "bg-amber-100" : "")}>
              {columns.map((c, j) => <td key={j} className="px-2 py-1.5">{r[c.key]}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
function Eq({ children }) {
  return <p className="font-mono text-[13px] bg-white border border-neutral-200 rounded px-2 py-1 overflow-x-auto">{children}</p>;
}
function Code({ children }) {
  return <pre className="bg-neutral-900 text-neutral-100 text-xs rounded p-3 my-2 overflow-x-auto">{children}</pre>;
}
function Reveal({ label = "Mostrar o resultado", children }) {
  const [open, setOpen] = useState(REVEAL_ALL);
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
// etiquetas de origem
const FONTE_STYLE = {
  enun: ["bg-blue-100 text-blue-900", "enunciado"],
  slide: ["bg-sky-100 text-sky-900", "slide"],
  regra: ["bg-neutral-200 text-neutral-800", "fórmula"],
  ant: ["bg-amber-100 text-amber-900", "item anterior"],
  agora: ["bg-emerald-100 text-emerald-900", "calculado agora"],
  ilus: ["bg-violet-100 text-violet-900", "exemplo ilustrativo"],
  compl: ["bg-purple-100 text-purple-900", "complemento"],
};
function Tag({ k }) {
  const st = FONTE_STYLE[k];
  return <span className={"inline-block text-[10px] font-bold rounded px-1.5 py-0.5 mr-1 align-middle " + st[0]}>{st[1]}</span>;
}
function Fonte({ formulas = [], rows }) {
  return (
    <div>
      {formulas.map((f, i) => <Eq key={i}>{f}</Eq>)}
      <SimpleTable columns={[{ label: "Termo", key: "t" }, { label: "Valor", key: "v" }, { label: "De onde vem", key: "d" }]}
        rows={rows.map((r) => ({ t: <b>{r[0]}</b>, v: r[1], d: <span><Tag k={r[2]} />{r[3]}</span> }))} />
      <p className="text-xs text-neutral-500">Azul = dado pela questão · azul-claro = dito no slide · cinza = fórmula · âmbar = vem de um item acima · verde = sai da conta deste item · lilás = número inventado só para ilustrar (a questão não dá) · roxo = complemento (não está no slide).</p>
    </div>
  );
}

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
        <button onClick={() => { setPlaying(false); setK(n); }} className="px-3 py-1 rounded text-neutral-600 text-sm hover:text-neutral-900">Mostrar tudo</button>
        <button onClick={() => { setPlaying(false); setK(0); }} className="px-3 py-1 rounded text-neutral-600 text-sm hover:text-neutral-900">Recomeçar</button>
        <span className="text-xs text-neutral-500 ml-auto">Passo {k} de {n}</span>
      </div>
      {k === 0 && <p className="text-sm text-neutral-500">Tente responder no papel primeiro. Depois clique em <b>Próximo passo</b> para ver o raciocínio se construir.</p>}
      {steps.slice(0, k).map((s, i) => (
        <div key={i} className={"border-l-4 rounded px-3 py-2 my-2 text-sm leading-relaxed " + (i === k - 1 && k < n ? "border-indigo-600 bg-indigo-50/60 fadein" : "border-neutral-300 bg-neutral-50")}>
          <p className="text-xs font-bold text-indigo-900 mb-1">Passo {i + 1} — {s.title}</p>
          <div className="space-y-1.5">{s.body}</div>
        </div>
      ))}
      {k === n && answer && <div className="border-l-4 border-emerald-600 bg-emerald-50 rounded px-3 py-2 my-2 text-sm fadein"><b>Resposta-modelo (como escrever na prova):</b> {answer}</div>}
    </div>
  );
}
function QuestionBlock({ q }) {
  return (
    <div id={"q" + q.num} className="border border-neutral-300 rounded-xl p-5 bg-white mb-8">
      <h2 className="text-lg font-bold text-indigo-950 mb-2">Questão {q.num}{q.title ? " — " + q.title : ""}</h2>
      <div className="border-l-4 border-neutral-400 bg-neutral-50 rounded px-3 py-2 text-sm leading-relaxed mb-3">{q.statement}</div>
      {q.overview}
      {q.parts.map((p) => (
        <div key={p.label} className="mt-4">
          <p className="text-sm"><span className="inline-block bg-indigo-700 text-white text-xs font-bold rounded px-2 py-0.5 mr-2">{p.label})</span>{p.prompt}</p>
          <StepPlayer steps={p.steps} answer={p.answer} />
        </div>
      ))}
    </div>
  );
}

function FormulasLista() {
  return (
    <div className="mb-4">
      <Box kind="def" label="As contas destas cinco questões e de onde pegar cada termo (consulta rápida)">
        <SimpleTable small columns={[{ label: "O que calcular", key: "o" }, { label: "Fórmula", key: "f" }, { label: "De onde pegar cada termo", key: "d" }]} rows={[
          { o: "Hold-out", f: "teste = N × fração de teste;  treino = N − teste", d: <span>N e a fração (70/30, 50/50…) vêm do enunciado. O slide 6 usa 70% de treino e divide os 30% restantes ao meio (validação e teste). <Tag k="compl" />o train_test_split arredonda o teste para cima.</span> },
          { o: "K-Fold", f: "validação por fold = N / k;  treino por fold = N − N/k;  nº de treinos = k", d: <span>N e k do enunciado. Cada exemplo é validação <b>exatamente uma vez</b> e treino k − 1 vezes <Tag k="slide" />slides 11 e 12.</span> },
          { o: "Leave-one-out", f: "k = N;  N treinos;  validação de 1 exemplo (acerta 100% ou 0%)", d: <span>N do enunciado <Tag k="slide" />slide 16: "k é igual ao número total de dados N".</span> },
          { o: "Média das execuções", f: "média = (x₁ + x₂ + … + x_k) / k", d: "x = acurácia de cada fold ou de cada execução do hold-out repetido." },
          { o: "Desvio padrão", f: "σ = √( Σ(x − média)² / k )   ·   s = √( Σ(x − média)² / (k − 1) )", d: <span>σ é o que o código do slide 15 imprime (np.std divide por k). <Tag k="compl" />s (divide por k − 1) é o da estatística de amostra pequena; declare qual usou.</span> },
          { o: "Ler \"86% ± 4%\"", f: "média ± desvio padrão das k execuções", d: "86 = média; 4 = desvio. Não é garantia de faixa nem \"4% de erro\"." },
          { o: "Hold-out repetido: exemplo nunca testado", f: "P(nunca) = (1 − fração de teste)^R", d: <span>R = nº de repetições, do enunciado <Tag k="compl" />conta de probabilidade, fora do slide.</span> },
          { o: "Padronização sem vazamento", f: "z = (x − média do TREINO) / desvio do TREINO", d: <span>Média e desvio calculados <b>só</b> com o treino (fit_transform no treino, transform no teste) <Tag k="slide" />slide 19.</span> },
        ]} />
        <p className="text-xs mt-1">Em cada item, um passo "De onde vem cada valor" mostra a origem de cada número usado. Números marcados como <Tag k="ilus" /> são inventados para tornar a explicação concreta: o enunciado não os dá.</p>
      </Box>
    </div>
  );
}

// ---------- QUESTÃO 1 ----------
const Q1_BLOCK = {
  num: 1, title: "Hold-out 95% x K-Fold 86% ± 4%",
  statement: <span>Um modelo foi avaliado com hold-out e obteve <b>95% de acurácia</b>. Ao aplicar K-Fold (k=10), o resultado foi <b>86% ± 4%</b>. <span className="text-xs text-neutral-500">(Na lista está escrito "K-Foldk=10)": falta o parêntese de abertura.)</span></span>,
  overview: <Box kind="conn" label="Visão geral da questão">O mesmo modelo foi medido de dois jeitos e deu dois números diferentes. A questão quer que você saiba <b>qual número acreditar</b> e por quê. É a pergunta do slide 29 ("Se o hold-out deu 95% e o K-Fold deu 88%, qual você acredita?") e a mesma ideia da Q1 da AV1 Parte 1.</Box>,
  parts: [
    { label: "a", prompt: "Explique por que o resultado do hold-out pode estar superestimado.", steps: [
      { title: "O que este item pede (em português simples)", body: <p>"Superestimado" = maior do que o desempenho que o modelo terá de verdade. Você precisa dizer <b>o que no hold-out pode ter inflado o 95%</b>, usando o K-Fold como referência.</p> },
      { title: "De onde vem cada valor", body: <Fonte formulas={["diferença = hold-out − média do K-Fold", "diferença em desvios = diferença / desvio do K-Fold"]} rows={[
        ["95%", "acurácia do hold-out", "enun", "uma única divisão treino/teste"],
        ["86%", "média do K-Fold", "enun", "média das 10 acurácias de validação"],
        ["4", "desvio padrão do K-Fold", "enun", "quanto as 10 acurácias se espalham em torno de 86"],
        ["k = 10", "10 divisões", "enun", "cada exemplo vira validação uma vez"],
        ["alta variabilidade", "—", "slide", "slides 7 e 9: o hold-out muda muito conforme a divisão e depende da aleatoriedade"]]} /> },
      { title: "Quão longe o 95% está do K-Fold", body: <div>
        <Eq>diferença = {Q1.ho} − {Q1.kf} = {Q1_GAP} pontos percentuais</Eq>
        <Eq>em desvios = {Q1_GAP} / {Q1.sd} = {fmt(Q1_Z, 2)} desvios acima da média</Eq>
        <p>A maior parte dos folds fica a até 1 desvio da média: entre <b>{Q1_F1[0]}% e {Q1_F1[1]}%</b>. A 2 desvios: entre <b>{Q1_F2[0]}% e {Q1_F2[1]}%</b>. O 95% está <b>fora até da faixa de 2 desvios</b>: não parece um resultado típico deste modelo.</p>
      </div> },
      { title: "Por que uma única divisão engana", body: <div>
        <ul className="list-disc ml-5 space-y-1">
          <li><b>Sorte na divisão</b> <Tag k="slide" />slide 9: o resultado depende de como os dados foram separados. Se o teste recebeu exemplos fáceis, a acurácia sobe sem o modelo ser melhor.</li>
          <li><b>Um só pedaço testado</b>: o hold-out mede o modelo em uma parte dos dados; o K-Fold testa <b>todos os exemplos, uma vez cada</b>, e tira a média de 10 divisões <Tag k="slide" />slides 12 e 13.</li>
          <li><b>Teste usado para ajustar</b>: se o mesmo teste serviu para escolher hiperparâmetros ou o modelo, ele deixou de ser "dado nunca visto" <Tag k="slide" />slide 19: "ajustar modelo usando teste" é vazamento.</li>
          <li><b>Dados desbalanceados sem estratificar</b>: o teste pode ter caído com poucos exemplos da classe difícil <Tag k="slide" />slides 7 e 8.</li>
        </ul>
      </div> },
      { title: "Exemplo concreto (números inventados, só para ver o efeito)", body: <div>
        <p><Tag k="ilus" />Suponha N = {Q1_EX.N} exemplos. No K-Fold com k = 10, cada fold valida {Q1_FT} exemplos e treina com {Q1_FTR}. Um hold-out 70/30 testaria {Q1_HOT}. Uma possibilidade de 10 acurácias com média 86 e desvio 4:</p>
        <Eq>{Q1_EX.folds.join("%, ")}%</Eq>
        <Reveal>
          <p>Média = {sum(Q1_EX.folds)} / 10 = <b>{fmt(Q1_M, 2)}%</b>. Maior fold = <b>{Math.max(...Q1_EX.folds)}%</b>. <b>Nenhum</b> dos 10 testes chegou a 95%.</p>
          <p><Tag k="compl" />Um teste de {Q1_HOT} exemplos varia <b>menos</b> que um fold de {Q1_FT}, então tirar 95% por pura sorte num teste maior é ainda menos provável: vale procurar vazamento ou uso do teste no ajuste.</p>
        </Reveal>
      </div> },
    ], answer: <span>O hold-out usa <b>uma única divisão</b>: o número depende de quais exemplos caíram no teste (slide 9). Os 95% estão {Q1_GAP} pontos acima da média do K-Fold, ou {Q1_GAP}/{Q1.sd} = {fmt(Q1_Z, 2)} desvios, fora da faixa {Q1_F2[0]}–{Q1_F2[1]}% (±2 desvios). Provavelmente a divisão foi favorável (teste com exemplos fáceis) ou o teste foi usado para ajustar o modelo, o que é vazamento. O K-Fold é mais confiável porque testa cada exemplo uma vez e faz a média de 10 divisões.</span> },

    { label: "b", prompt: "O desvio padrão do K-Fold indica o quê sobre o modelo?", steps: [
      { title: "O que este item pede (em português simples)", body: <p>Interpretar o "± 4": o que esse número diz sobre o comportamento do modelo quando os dados de treino e de validação mudam.</p> },
      { title: "Como ler \"86% ± 4%\"", body: <div>
        <SimpleTable small columns={[{ key: "p", label: "Parte" }, { key: "s", label: "O que é" }]} rows={[
          { p: "86%", s: "a média das 10 acurácias de validação (uma por fold)" },
          { p: "± 4%", s: "o desvio padrão dessas 10 acurácias: o quanto elas se afastam, em média, de 86" },
        ]} />
        <Box kind="warn" label="Leituras erradas comuns">"o modelo acerta sempre entre 82% e 90%" (não é garantia; é o espalhamento típico) · "4% de erro" (o erro é 100 − 86 = 14%) · "4% é a diferença entre treino e teste" (não: é a variação entre os folds).</Box>
        <p>O código do slide 15 imprime exatamente isto: <code>np.mean(scores)</code> e <code>np.std(scores)</code>.</p>
      </div> },
      { title: "De onde vem o 4 (conta com os folds do exemplo)", body: <div>
        <p><Tag k="ilus" />Com as 10 acurácias inventadas do item (a):</p>
        <SimpleTable small columns={[{ key: "i", label: "fold" }, { key: "x", label: "acurácia x (%)" }, { key: "d", label: "x − " + fmt(Q1_M, 0) }, { key: "q", label: "(x − " + fmt(Q1_M, 0) + ")²" }]}
          rows={Q1_EX.folds.map((x, i) => ({ i: i + 1, x, d: fmt(x - Q1_M, 0), q: fmt((x - Q1_M) * (x - Q1_M), 0) })).concat([{ i: "Σ", x: sum(Q1_EX.folds), d: "0", q: fmt(Q1_SQ, 0) }])} />
        <Reveal>
          <Eq>σ (np.std, divide por 10) = √({fmt(Q1_SQ, 0)} / 10) = √{fmt(Q1_SQ / 10, 0)} = {fmt(stdP(Q1_EX.folds), 2)}</Eq>
          <Eq>s (amostral, divide por 9) = √({fmt(Q1_SQ, 0)} / 9) = {fmt(stdS(Q1_EX.folds), 2)}</Eq>
          <p>Os dois servem; na prova, <b>declare qual usou</b>.</p>
        </Reveal>
      </div> },
      { title: "O que o desvio diz sobre o modelo", body: <div>
        <ul className="list-disc ml-5 space-y-1">
          <li>O K-Fold mostra "como o modelo se comporta diante de variações nos dados de treinamento" <Tag k="slide" />slide 14. O desvio mede essa sensibilidade.</li>
          <li><b>Desvio baixo</b> = desempenho estável, pouco dependente de quais dados o modelo recebe. <b>Desvio alto</b> = modelo instável (alta variância), dataset pequeno ou heterogêneo.</li>
          <li>4 pontos é moderado: a maioria dos folds fica entre {Q1_F1[0]}% e {Q1_F1[1]}%. Compare com a pergunta do slide 29: "É melhor um modelo com 90% ± 10% ou 85% ± 2%?". O segundo é mais previsível.</li>
        </ul>
      </div> },
      { title: "Quão precisa é a média 86% (complemento)", body: <div>
        <p><Tag k="compl" />O desvio dos folds (4) não é a incerteza da média. A média de 10 folds varia menos, cerca de desvio / √k:</p>
        <Eq>4 / √10 = {fmt(Q1_EP, 2)} ponto  →  86 ± 2 × {fmt(Q1_EP, 2)} ≈ {fmt(Q1.kf - 2 * Q1_EP, 1)}% a {fmt(Q1.kf + 2 * Q1_EP, 1)}%</Eq>
        <p className="text-xs text-neutral-500">Aproximação: trata os folds como independentes, o que não é exato (eles compartilham dados de treino). Não está nos slides.</p>
      </div> },
    ], answer: <span>"86% ± 4%" é a média e o desvio padrão das 10 acurácias de validação. O desvio mostra o quanto o desempenho muda quando mudam os dados de treino e de validação (slide 14). 4 pontos indica estabilidade moderada: a maioria dos folds fica entre {Q1_F1[0]}% e {Q1_F1[1]}%. O desvio não é o erro do modelo (o erro é cerca de 14%) nem uma faixa garantida. Quanto menor o desvio, mais previsível o modelo; um desvio alto indicaria um modelo sensível aos dados (alta variância).</span> },

    { label: "c", prompt: "Você confiaria nesse modelo para produção? Justifique", steps: [
      { title: "O que este item pede (em português simples)", body: <p>Uma decisão justificada. Não há uma única resposta certa: a nota vem de <b>usar os números certos</b> e dizer <b>o que falta conferir</b>.</p> },
      { title: "O que pesar", body: <ul className="list-disc ml-5 space-y-1">
        <li><b>Qual número usar:</b> o esperado em produção é ~86%, não 95% (item a).</li>
        <li><b>Estabilidade:</b> ± 4 pontos; o pior fold típico fica perto de {Q1_F2[0]}%–{Q1_F1[0]}%. Isso atende o requisito do problema?</li>
        <li><b>Diferença 95 x 86:</b> precisa ser explicada antes. Se houver vazamento, o próprio 86% pode estar contaminado.</li>
        <li><b>Métrica:</b> se as classes forem desbalanceadas, acurácia engana (Aula 05): olhe precisão, recall e F1 por classe.</li>
        <li><b>Teste final:</b> o slide 4 separa treino, validação e teste; o teste reservado deve ser usado <b>uma vez</b>, no fim, para confirmar.</li>
      </ul> },
    ], answer: <span>Confiaria com ressalvas, e com a expectativa de cerca de <b>86%</b>, não de 95%. O K-Fold (10 divisões, cada exemplo testado uma vez) é a estimativa confiável; os 95% vieram de uma única divisão e ficam {fmt(Q1_Z, 2)} desvios acima. O desvio de 4 pontos indica estabilidade razoável. Antes de colocar em produção, eu (1) investigaria a diferença 95 x 86 para descartar vazamento, (2) confirmaria que 86% atende ao requisito do negócio, (3) olharia precisão e recall por classe, caso os dados sejam desbalanceados, e (4) confirmaria o resultado no conjunto de teste reservado.</span> },
  ],
};

// ---------- QUESTÃO 2 ----------
const Q2_BLOCK = {
  num: 2, title: "50% treino e 50% teste",
  statement: <span>Um iniciante em machine learning decide usar: <b>50% treino</b> e <b>50% teste</b>, e afirma: <i>"Minha avaliação é mais confiável."</i></span>,
  overview: <Box kind="conn" label="Visão geral da questão">É o trade-off do slide 5: <b>mais dados de treino</b> → o modelo aprende melhor; <b>mais dados de teste</b> → a medida é mais estável. O iniciante só olhou o segundo lado. Os três itens vão do erro (a), ao caso em que ele custa caro (b), até a escolha equilibrada (c).</Box>,
  parts: [
    { label: "a", prompt: "O que ele está ignorando sobre aprendizado do modelo?", steps: [
      { title: "O que este item pede (em português simples)", body: <p>Dizer o que se perde ao <b>tirar metade dos dados do treino</b>.</p> },
      { title: "O que o slide diz", body: <Fonte rows={[
        ["mais dados de treino", "melhor aprendizado", "slide", "slide 5"],
        ["mais dados de teste", "avaliação mais confiável", "slide", "slide 5"],
        ["trade-off", "não dá para ter os dois", "slide", "slide 5: \"Trade-off entre aprendizado e avaliação\""],
        ["uma só divisão", "alta variabilidade", "slide", "slides 7 e 9: o 50/50 continua sendo um hold-out único"]]} /> },
      { title: "O que ele ignora", body: <ul className="list-disc ml-5 space-y-1">
        <li><b>O modelo aprende menos</b>: com metade dos dados, ele vê menos exemplos e menos variação. Fica pior do que poderia ser.</li>
        <li><b>A avaliação mede outro modelo</b>: o teste grande dá uma medida estável <b>de um modelo pior</b>, treinado com 50%. <Tag k="compl" />Quanto menos treino, mais <b>pessimista</b> é a estimativa em relação ao modelo final, treinado com tudo.</li>
        <li><b>Continua sendo uma única divisão</b>: "mais confiável" exigiria várias divisões (repetir ou K-Fold), não um teste maior.</li>
      </ul> },
    ], answer: <span>Ele ignora que o modelo aprende com o treino: tirar metade dos dados do treino deixa o modelo pior (slide 5: mais treino, melhor aprendizado). O teste grande dá uma medida mais estável, mas de um modelo enfraquecido, e continua sendo uma única divisão, sujeita à sorte do sorteio (slides 7 e 9). Mais teste não compensa menos aprendizado: é um trade-off.</span> },

    { label: "b", prompt: "Em que cenário essa decisão pode ser desastrosa?", steps: [
      { title: "O que este item pede (em português simples)", body: <p>Um cenário concreto em que perder metade do treino <b>estraga o modelo</b>.</p> },
      { title: "Os cenários", body: <ul className="list-disc ml-5 space-y-1">
        <li><b>Dataset pequeno</b>: o slide 7 já avisa que, dependendo do tamanho, pode ser inviável separar os dados; com 50/50 fica pior.</li>
        <li><b>Classe rara</b>: poucos exemplos positivos; metade pode nem aparecer no treino.</li>
        <li><b>Modelo que precisa de muitos dados</b> ou com muitos atributos.</li>
      </ul> },
      { title: "Exemplo com números (inventados)", body: <div>
        <p><Tag k="ilus" />{Q2_EX.N} exemplos, dos quais {Q2_EX.pos} são da classe rara (10%). Com 50/50 sem estratificar, o treino recebe {Q2_EX.N / 2} exemplos sorteados. Em média caem {Q2_EX.pos * (Q2_EX.N / 2) / Q2_EX.N} positivos no treino, mas pode cair menos:</p>
        <Reveal>
          <Eq>P(nenhum positivo no treino) = C({Q2_EX.N - Q2_EX.pos}, 20) / C({Q2_EX.N}, 20) = {Q2_P0_FR} ≈ {pct(Q2_P0, 1)}</Eq>
          <Eq>P(no máximo 1 positivo no treino) = {Q2_P01_FR} ≈ {pct(Q2_P0 + Q2_P1, 1)}</Eq>
          <p>Em cerca de <b>1 em cada 3 sorteios</b> o modelo treina com 0 ou 1 exemplo da classe que mais importa. Ele não tem como aprender a reconhecê-la.</p>
          <p className="text-xs text-neutral-500"><Tag k="compl" />Conta hipergeométrica: escolher os 20 do treino entre os {Q2_EX.N - Q2_EX.pos} negativos, dividido por todas as escolhas de 20 entre {Q2_EX.N}. Não está nos slides.</p>
        </Reveal>
      </div> },
    ], answer: <span>Em um dataset pequeno ou com classe rara. Por exemplo, com {Q2_EX.N} registros e {Q2_EX.pos} casos de fraude, o 50/50 treina com {Q2_EX.N / 2} registros. Sem estratificar, há {pct(Q2_P0 + Q2_P1, 0)} de chance de o treino ter no máximo 1 caso de fraude, e o modelo nunca aprende a classe que importa. O mesmo vale para modelos que precisam de muitos exemplos ou datasets com muitos atributos.</span> },

    { label: "c", prompt: "Qual seria um compromisso mais adequado?", steps: [
      { title: "O que este item pede (em português simples)", body: <p>Propor uma divisão (ou um método) que equilibre aprender e avaliar.</p> },
      { title: "As opções do slide", body: <ul className="list-disc ml-5 space-y-1">
        <li><b>Hold-out 70/30 ou 80/20</b>: o slide 6 usa 70% de treino e divide os 30% restantes em validação e teste.</li>
        <li><b>Estratificar</b> se houver classe rara (slide 8: <code>stratify=y</code>).</li>
        <li><b>K-Fold (k = 5 ou 10)</b> (slide 14): cada exemplo serve de treino e de validação, sem perder dados.</li>
      </ul> },
      { title: "Comparando com o exemplo de 40 registros", body: <div>
        <SimpleTable small columns={[{ key: "m", label: "Método" }, { key: "t", label: "Treino" }, { key: "v", label: "Avaliado em" }]} rows={[
          { m: "50/50", t: Q2_EX.N / 2 + " exemplos", v: Q2_EX.N / 2 + " exemplos, uma vez" },
          { m: "80/20", t: Q2_EX.N * 0.8 + " exemplos", v: Q2_EX.N * 0.2 + " exemplos, uma vez" },
          { m: "K-Fold, k = 5", t: Q2_EX.N * 4 / 5 + " exemplos em cada um dos 5 treinos", v: "todos os " + Q2_EX.N + ", cada um uma vez" },
        ]} />
        <p><Tag k="compl" />Depois de escolher o modelo, treina-se o modelo final com todos os dados.</p>
      </div> },
    ], answer: <span>Uma divisão como 70/30 ou 80/20 (o slide 6 usa 70% de treino), estratificada se houver classe rara (slide 8). Melhor ainda, K-Fold com k = 5 ou 10 (slide 14): cada modelo treina com 80% a 90% dos dados e, ao final, todos os exemplos foram avaliados uma vez. Assim o modelo aprende com quase tudo e a avaliação usa várias divisões, não uma só.</span> },
  ],
};

// ---------- QUESTÃO 3 ----------
const Q3_BLOCK = {
  num: 3, title: "Repeated hold-out 88% x K-Fold 86%",
  statement: <span>Um modelo foi avaliado com: <b>Repeated hold-out (10 execuções): média = 88%</b> e <b>K-Fold: média = 86%</b>. O aluno afirma: <i>"Repeated hold-out é melhor porque deu maior acurácia."</i></span>,
  overview: <Box kind="conn" label="Visão geral da questão">A pegadinha é o "porque deu maior acurácia". O método de avaliação <b>não muda o modelo</b>: os dois números são duas estimativas do mesmo modelo. O critério para escolher um método é a <b>confiabilidade</b> (viés, variância e custo, slide 18), não o valor mais alto.</Box>,
  parts: [
    { label: "a", prompt: "Identifique o erro conceitual", steps: [
      { title: "O que este item pede (em português simples)", body: <p>Apontar o erro de raciocínio na frase do aluno.</p> },
      { title: "De onde vem cada valor", body: <Fonte rows={[
        ["88%", "média do repeated hold-out", "enun", "10 execuções com sementes diferentes"],
        ["86%", "média do K-Fold", "enun", "o k não foi informado"],
        ["desvios", "não informados", "enun", "sem eles não dá para saber se 2 pontos é diferença real"],
        ["viés, variância, custo", "tabela", "slide", "slide 18: é assim que se comparam os métodos"]]} /> },
      { title: "O erro", body: <ul className="list-disc ml-5 space-y-1">
        <li><b>O método avalia, não treina um modelo melhor.</b> É o mesmo modelo medido de dois jeitos. Escolher o método pelo maior número é escolher o termômetro que marca a temperatura que você queria.</li>
        <li><b>2 pontos pode ser ruído</b>: {Q3.rep} − {Q3.kf} = {Q3.rep - Q3.kf}. Sem os desvios padrão não há como dizer que as estimativas diferem.</li>
        <li><b>A estimativa mais alta pode ser a mais otimista</b>, não a mais correta. Um método se escolhe pela confiabilidade.</li>
      </ul> },
    ], answer: <span>O aluno trata o método de avaliação como se ele melhorasse o modelo. Os dois números são estimativas do mesmo modelo, e o método se escolhe pela confiabilidade (viés, variância e custo, slide 18), não pelo valor mais alto. A diferença de {Q3.rep - Q3.kf} pontos também pode ser só ruído: sem os desvios padrão, não dá para afirmar que um resultado é maior que o outro.</span> },

    { label: "b", prompt: "Qual método tende a usar melhor os dados?", steps: [
      { title: "O que este item pede (em português simples)", body: <p>Dizer qual método aproveita melhor cada exemplo, para treino e para avaliação.</p> },
      { title: "Como cada um usa os exemplos", body: <ul className="list-disc ml-5 space-y-1">
        <li><b>K-Fold</b>: cada exemplo é validação <b>exatamente uma vez</b> e treino k − 1 vezes (slides 11 e 12). Ninguém fica de fora e ninguém é contado duas vezes.</li>
        <li><b>Repeated hold-out</b>: cada execução sorteia de novo, independente das outras (slide 10). Os testes se sobrepõem: alguns exemplos são testados várias vezes, outros nunca.</li>
      </ul> },
      { title: "Quantos exemplos nunca são testados (conta)", body: <div>
        <p><Tag k="compl" />O enunciado não diz a proporção do hold-out; supondo 70/30, em cada execução um exemplo tem 70% de chance de ficar fora do teste. Em {Q3.R} execuções:</p>
        <Reveal>
          <Eq>P(nunca testado) = 0,7^{Q3.R} = {fmt(Q3_NUNCA, 4)} ≈ {pct(Q3_NUNCA, 1)}</Eq>
          <p>Em média cada exemplo cai no teste {fmt(Q3_VEZES, 0)} vezes, mas de forma desigual, e cerca de <b>{pct(Q3_NUNCA, 1)} dos exemplos nunca são avaliados</b>. No K-Fold, 0% fica sem avaliação.</p>
        </Reveal>
      </div> },
    ], answer: <span>O K-Fold. Cada exemplo é usado como validação exatamente uma vez e como treino k − 1 vezes, então todos os dados são aproveitados de forma sistemática. No repeated hold-out as divisões são sorteadas de forma independente e se sobrepõem: com 10 execuções de 70/30, cerca de {pct(Q3_NUNCA, 1)} dos exemplos nunca entram no teste, enquanto outros entram várias vezes.</span> },

    { label: "c", prompt: "Quando repeated hold-out pode ser preferível?", steps: [
      { title: "O que este item pede (em português simples)", body: <p>Um caso em que repetir o hold-out faz mais sentido que o K-Fold. <Tag k="compl" />O slide só diz que o repeated hold-out "reduz a variabilidade" (slide 10) e sugere 30 repetições na prática (slide 30); os cenários abaixo são complemento.</p> },
      { title: "Os cenários", body: <ul className="list-disc ml-5 space-y-1">
        <li><b>Quando se quer controlar o tamanho do teste e o número de repetições separadamente</b>: no K-Fold, o teste é sempre 1/k dos dados; no repeated hold-out dá para usar 30% de teste e 30 repetições.</li>
        <li><b>Quando se quer mais repetições do que um K-Fold permite</b> (o slide 30 fala em 30 execuções), para estabilizar a média.</li>
        <li><b>Dataset grande</b>: cada teste já é grande e estável, então poucas repetições bastam e o custo fica sob controle.</li>
        <li><b>Imitar a divisão que será usada em produção</b> (por exemplo, sempre 80/20 estratificado).</li>
      </ul> },
    ], answer: <span>Quando se quer escolher livremente o tamanho do teste e o número de repetições (no K-Fold o teste é sempre 1/k), quando se quer muitas repetições (o slide 30 sugere 30) para estabilizar a média, ou em datasets grandes, em que poucas repetições com testes grandes já dão uma estimativa estável a custo controlado.</span> },
  ],
};

// ---------- QUESTÃO 4 ----------
const Q4_BLOCK = {
  num: 4, title: "Leave-One-Out com 90% e alta instabilidade",
  statement: <span>Você aplica Leave-One-Out em um dataset pequeno e obtém <b>90% de acurácia</b>, mas percebe alta instabilidade.</span>,
  overview: <Box kind="conn" label="Visão geral da questão">O LOO é o K-Fold com k = N (slide 16): cada iteração treina com todos menos um e testa nesse um. A tabela do slide 18 dá ao LOO <b>viés baixo, variância alta e custo alto</b>. Os itens pedem o porquê da variância (a), o risco de otimismo (b) e quando ainda vale a pena (c).</Box>,
  parts: [
    { label: "a", prompt: "Por que esse método pode ter alta variância?", steps: [
      { title: "O que este item pede (em português simples)", body: <p>Explicar por que o resultado do LOO oscila muito, mesmo usando quase todos os dados para treinar.</p> },
      { title: "De onde vem cada valor", body: <Fonte rows={[
        ["90%", "acurácia do LOO", "enun", "média de N testes de 1 exemplo"],
        ["k = N", "—", "slide", "slide 16"],
        ["variância alta", "—", "slide", "slides 17 e 18"],
        ["n = " + Q4_EX.n + ", " + Q4_EX.acertos + " acertos", "90%", "ilus", "tamanho inventado para as contas abaixo"]]} /> },
      { title: "Motivo 1: cada teste tem um exemplo só", body: <div>
        <p>Cada iteração acerta (100%) ou erra (0%). Com <Tag k="ilus" />n = {Q4_EX.n} e {Q4_EX.acertos} acertos, os resultados são {Q4_EX.acertos} vezes 100% e {Q4_EX.n - Q4_EX.acertos} vezes 0%.</p>
        <Reveal>
          <Eq>média = ({Q4_EX.acertos} × 100 + {Q4_EX.n - Q4_EX.acertos} × 0) / {Q4_EX.n} = {fmt(100 * Q4_ACC, 0)}%</Eq>
          <Eq>desvio entre as iterações (np.std) = {fmt(stdP(Q4_SC), 1)} pontos  ·  amostral = {fmt(stdS(Q4_SC), 1)} pontos</Eq>
          <p>Um desvio de ~30 pontos: cada iteração, sozinha, não diz quase nada. E <b>um único erro a mais</b> muda a acurácia em 100/{Q4_EX.n} = {fmt(100 / Q4_EX.n, 0)} pontos.</p>
        </Reveal>
      </div> },
      { title: "Motivo 2: os treinos são quase idênticos", body: <div>
        <p>Duas iterações do LOO treinam com {Q4_EX.n - 1} exemplos cada e compartilham {Q4_EX.n - 2} deles. No K-Fold com k = 5, cada treino tem {Q4_EX.n * 4 / 5} exemplos e dois treinos compartilham {Q4_EX.n * 3 / 5}:</p>
        <Reveal>
          <Eq>LOO: {Q4_EX.n - 2} / {Q4_EX.n - 1} = {frac(Q4_EX.n - 2, Q4_EX.n - 1)} ≈ {pct((Q4_EX.n - 2) / (Q4_EX.n - 1), 1)} do treino em comum</Eq>
          <Eq>K-Fold k = 5: {Q4_EX.n * 3 / 5} / {Q4_EX.n * 4 / 5} = 3/4 = 75% em comum</Eq>
          <p>Os {Q4_EX.n} modelos do LOO são praticamente o mesmo modelo. Tirar a média de resultados tão parecidos <b>não cancela</b> a variação como acontece com divisões mais diferentes. O resultado depende muito do conjunto de dados em si: trocar alguns exemplos do dataset muda tudo. (A Lista 3, Questão 21-b, dá essa mesma dica.)</p>
          <p className="text-xs text-neutral-500"><Tag k="compl" />A explicação por correlação entre os treinos não está no slide; o slide só afirma a variância alta.</p>
        </Reveal>
      </div> },
    ], answer: <span>Porque cada teste tem um único exemplo, então cada iteração dá 100% ou 0%: com {Q4_EX.n} exemplos, um erro a mais muda a acurácia em {fmt(100 / Q4_EX.n, 0)} pontos e o desvio entre iterações é de cerca de {fmt(stdP(Q4_SC), 0)} pontos. Além disso, os N treinos são quase idênticos (compartilham {Q4_EX.n - 2} de {Q4_EX.n - 1} exemplos, {pct((Q4_EX.n - 2) / (Q4_EX.n - 1), 1)}), então a média de modelos tão parecidos não reduz a variação. O resultado fica muito dependente do conjunto de dados, como mostra a tabela do slide 18 (LOO: variância alta).</span> },

    { label: "b", prompt: "Por que ele pode parecer \"otimista demais\"?", steps: [
      { title: "O que este item pede (em português simples)", body: <p>Explicar por que os 90% podem ser maiores do que o desempenho real. <Tag k="compl" />O slide não trata disso: os argumentos abaixo são complemento.</p> },
      { title: "Argumento 1: poucos casos, muita incerteza", body: <div>
        <p>Com <Tag k="ilus" />20 exemplos, 90% são 18 acertos. 2 acertos a menos e seria 80%; 2 a mais, 100%.</p>
        <Reveal>
          <Eq>erro padrão ≈ √(0,9 × 0,1 / 20) = {fmt(Q4_EP, 3)} → 90% ± 2 × {fmt(100 * Q4_EP, 1)} pontos ≈ {fmt(100 * (Q4_ACC - 2 * Q4_EP), 0)}% a 100%</Eq>
          <p>Os 90% são compatíveis com um desempenho real bem mais baixo. Num dataset pequeno, um resultado alto pode ser sorte.</p>
        </Reveal>
      </div> },
      { title: "Argumento 2: treina com quase tudo", body: <p>Cada modelo treina com N − 1 exemplos, quase o dataset inteiro. A estimativa é <b>pouco pessimista</b> (viés baixo, slide 18). Comparada com um K-Fold de k pequeno, ela tende a dar um número mais alto.</p> },
      { title: "Argumento 3: armadilhas que viram otimismo", body: <ul className="list-disc ml-5 space-y-1">
        <li><b>Usar o mesmo LOO para escolher hiperparâmetros</b> e reportar o mesmo número: o melhor de várias tentativas é otimista.</li>
        <li><b>Exemplos duplicados ou quase iguais</b>: quando um sai para teste, o "gêmeo" fica no treino. Um KNN com k = 1 acerta de graça.</li>
      </ul> },
    ], answer: <span>Porque, num dataset pequeno, os 90% vêm de poucos casos (com {Q4_EX.n} exemplos, são {Q4_EX.acertos} acertos) e a incerteza é grande: o desempenho real pode estar bem abaixo. Além disso, cada modelo treina com quase todos os dados, o que deixa a estimativa pouco pessimista. Se o mesmo LOO for usado para escolher hiperparâmetros, ou se houver exemplos duplicados, o número sobe artificialmente. (Esses argumentos são complemento: o slide só cita custo e variância.)</span> },

    { label: "c", prompt: "Em que cenário ele ainda faz sentido?", steps: [
      { title: "O que este item pede (em português simples)", body: <p>Quando vale pagar o custo e aceitar a variância do LOO.</p> },
      { title: "O que o slide diz", body: <Fonte rows={[
        ["ótima aplicação", "datasets muito pequenos", "slide", "slide 17"],
        ["dataset muito pequeno → LOO", "—", "slide", "slide 28 (tabela \"qual usar?\")"],
        ["custo alto", "N treinos", "slide", "slides 17 e 18"]]} /> },
      { title: "Os cenários", body: <ul className="list-disc ml-5 space-y-1">
        <li><b>Dataset muito pequeno</b>: cada exemplo é precioso e o LOO treina com quase todos.</li>
        <li><b>Modelo barato de treinar</b> (<Tag k="compl" />por exemplo, o KNN, que só guarda os dados): os N treinos não pesam.</li>
        <li><b>Quando se quer um resultado sem sorteio</b>: o LOO não depende de semente aleatória <Tag k="compl" />.</li>
        <li><b>Não faz sentido</b> com dataset grande: com <Tag k="ilus" />100.000 exemplos, são 100.000 treinos.</li>
      </ul> },
    ], answer: <span>Em datasets muito pequenos (slides 17 e 28), em que separar dados para teste custa caro e o LOO aproveita quase tudo para treinar, de preferência com modelos baratos de treinar, já que são N treinos. Em datasets grandes ele não compensa: o custo cresce com N e a variância continua alta.</span> },
  ],
};

// ---------- QUESTÃO 5 ----------
const Q5_BLOCK = {
  num: 5, title: "Normalizar antes do K-Fold",
  statement: <span>Um pipeline: <b>1.</b> Normaliza os dados · <b>2.</b> Faz K-Fold. Resultado: <b>desempenho altíssimo</b>.</span>,
  overview: <Box kind="conn" label="Visão geral da questão">É o exemplo do slide 19: <b>data leakage</b> (vazamento de dados), "usar informação do teste no treino", com "desempenho artificialmente alto". O primeiro exemplo do slide é justamente "normalizar antes da divisão".</Box>,
  parts: [
    { label: "a", prompt: "Onde está o erro?", steps: [
      { title: "O que este item pede (em português simples)", body: <p>Apontar o passo do pipeline que está errado.</p> },
      { title: "O erro", body: <div>
        <p>A normalização foi feita <b>antes</b> da divisão. Para normalizar, o scaler calcula a média e o desvio de cada atributo. Calculados no dataset inteiro, esses números <b>incluem os exemplos que depois serão validação</b> em cada fold.</p>
        <Box kind="def" label="Regra (slide 19)">O scaler aprende só no treino (<code>fit_transform</code> no treino) e só é <b>aplicado</b> no teste (<code>transform</code> no teste).</Box>
      </div> },
    ], answer: <span>No passo 1: a normalização foi feita antes da divisão do K-Fold. A média e o desvio usados para normalizar foram calculados com todos os dados, inclusive os que servem de validação em cada fold. Isso é vazamento de dados (slide 19: "normalizar antes da divisão").</span> },

    { label: "b", prompt: "Por que isso infla o resultado?", steps: [
      { title: "O que este item pede (em português simples)", body: <p>Explicar o mecanismo: como a informação da validação "vaza" e por que o número sobe.</p> },
      { title: "De onde vem cada valor (exemplo inventado)", body: <Fonte formulas={["z = (x − média) / desvio   (padronização, como o StandardScaler)"]} rows={[
        ["treino do fold", Q5_EX.treino.join(", "), "ilus", "8 valores de um atributo"],
        ["validação do fold", Q5_EX.val.join(", "), "ilus", "2 valores, bem maiores"],
        ["média e desvio do treino", fmt(Q5_MT, 0) + " e " + fmt(Q5_ST, 0), "agora", "o certo: só com os 8 do treino (desvio populacional)"],
        ["média e desvio de todos", fmt(Q5_MA, 0) + " e " + fmt(Q5_SA, 2), "agora", "o errado: com os 10 (treino + validação)"]]} /> },
      { title: "A conta, do jeito certo e do jeito errado", body: <div>
        <Reveal>
          <Eq>certo:  média = {sum(Q5_EX.treino)}/8 = {fmt(Q5_MT, 0)};  desvio = √({fmt(ssq(Q5_EX.treino), 0)}/8) = {fmt(Q5_ST, 0)}</Eq>
          <Eq>errado: média = {sum(Q5_TODOS)}/10 = {fmt(Q5_MA, 0)};  desvio = √({fmt(ssq(Q5_TODOS), 0)}/10) = {fmt(Q5_SA, 2)}</Eq>
          <SimpleTable small columns={[{ key: "x", label: "valor da validação" }, { key: "c", label: "z certo (estatística do treino)" }, { key: "v", label: "z com vazamento (estatística de todos)" }]} rows={Q5_EX.val.map((x) => ({ x, c: fmt(zc(x), 1), v: fmt(zv(x), 2) }))} />
          <p>No treino, o maior z correto é ({Math.max(...Q5_EX.treino)} − {fmt(Q5_MT, 0)})/{fmt(Q5_ST, 0)} = {fmt(zc(Math.max(...Q5_EX.treino)), 0)}. Do jeito certo, os valores da validação ficam em z ≈ {fmt(zc(40), 1)} e {fmt(zc(50), 1)}: muito diferentes do que o modelo viu, exatamente como dados novos de verdade. Com vazamento, eles viram z ≈ {fmt(zv(40), 2)} e {fmt(zv(50), 2)}: parecem dados comuns.</p>
        </Reveal>
      </div> },
      { title: "Por que o número sobe", body: <div>
        <ul className="list-disc ml-5 space-y-1">
          <li>A validação deixa de ser "dado nunca visto": a escala foi ajustada também com ela.</li>
          <li>Em produção, os dados novos serão normalizados com a estatística do treino. O desempenho real será o do jeito certo, mais baixo.</li>
        </ul>
        <Box kind="extra">com uma padronização simples, o aumento costuma ser pequeno. Um resultado <b>altíssimo</b> sugere procurar outros vazamentos do mesmo tipo: selecionar atributos olhando o alvo antes do K-Fold, balancear (oversampling) antes de dividir, exemplos duplicados, ou atributos que são o próprio alvo disfarçado.</Box>
      </div> },
    ], answer: <span>Porque a média e o desvio usados na normalização foram calculados também com os dados de validação: informação da validação entrou no treino, e a validação deixa de ser um dado novo. No exemplo, um valor 40 da validação fica com z = {fmt(zc(40), 1)} com a estatística do treino (claramente fora do que o modelo viu), mas com z = {fmt(zv(40), 2)} com a estatística de todos (parece comum). Em produção, os dados novos serão normalizados com a estatística do treino, então o desempenho medido fica artificialmente alto (slide 19).</span> },

    { label: "c", prompt: "Como corrigir corretamente?", steps: [
      { title: "O que este item pede (em português simples)", body: <p>Reescrever o pipeline na ordem certa.</p> },
      { title: "A ordem certa", body: <div>
        <ol className="list-decimal ml-5 space-y-1">
          <li>Dividir em folds <b>primeiro</b>.</li>
          <li>Em cada fold: calcular a média e o desvio <b>só no treino do fold</b> (<code>fit</code>).</li>
          <li>Aplicar essa transformação no treino e na validação do fold (<code>transform</code>).</li>
          <li>Treinar, avaliar e guardar a acurácia do fold; no fim, média e desvio das k acurácias.</li>
        </ol>
        <p>É o código do slide 19 (scaler no treino) dentro do laço do slide 15 (K-Fold):</p>
        <Code>{`for train_index, val_index in kf.split(X):
    X_train, X_val = X[train_index], X[val_index]
    y_train, y_val = y[train_index], y[val_index]
    scaler = StandardScaler()
    X_train = scaler.fit_transform(X_train)   # aprende só no treino do fold
    X_val = scaler.transform(X_val)           # só aplica na validação
    # treina o modelo, prevê X_val e guarda a acurácia`}</Code>
        <p><Tag k="compl" />No scikit-learn, o jeito mais seguro é um Pipeline: ele refaz o fit do scaler dentro de cada fold automaticamente.</p>
        <Code>{`from sklearn.pipeline import make_pipeline
modelo = make_pipeline(StandardScaler(), KNeighborsClassifier(n_neighbors=5))
scores = cross_val_score(modelo, X, y, cv=KFold(n_splits=5, shuffle=True, random_state=42))`}</Code>
      </div> },
    ], answer: <span>Inverter a ordem: dividir primeiro e normalizar dentro de cada fold. Em cada iteração, a média e o desvio são calculados só com o treino daquele fold (fit) e aplicados ao treino e à validação (transform), como no código do slide 19. Na prática, um Pipeline do scikit-learn faz isso automaticamente em cada fold.</span> },
  ],
};

const QUESTIONS = [Q1_BLOCK, Q2_BLOCK, Q3_BLOCK, Q4_BLOCK, Q5_BLOCK];

function GabaritoPage() {
  const [ctx, setCtx] = useState({ open: 0, close: 0 });
  return (
    <GabCtx.Provider value={ctx}>
      <div className="max-w-4xl mx-auto px-6 py-10">
        <h1 className="text-2xl font-bold text-indigo-950 mb-1">Gabarito animado — Lista de Exercícios 2 · Questões 1 a 5 (validação)</h1>
        <p className="text-sm text-neutral-600 mb-4">Hold-out, K-Fold, repeated hold-out, Leave-one-out e vazamento de dados (Aula 04). Enunciados copiados da lista do professor.</p>
        <Box kind="def" label="Como usar">As questões são dissertativas. Em cada item, tente escrever a resposta no papel e depois use <b>Próximo passo</b> (ou ▶ Tocar) para ver o raciocínio se construir. No fim aparece uma <b>resposta-modelo</b>, curta, no tamanho que cabe numa prova. Quando a questão não traz números, a página usa um exemplo inventado (etiqueta lilás) só para deixar a ideia concreta. As Questões 6 a 15 (matriz de confusão e métricas) ficam na parte B deste gabarito.</Box>
        <FormulasLista />
        <div className="sticky top-0 z-10 bg-neutral-50/95 backdrop-blur border-b border-neutral-200 py-2 mb-6 text-sm flex items-center gap-2 flex-wrap">
          <span className="font-semibold text-indigo-950">Questões:</span>
          {QUESTIONS.map((q) => <a key={q.num} href={"#q" + q.num} className="px-2 py-0.5 rounded bg-indigo-100 text-indigo-900 font-semibold hover:bg-indigo-200">{q.num}</a>)}
          <button onClick={() => setCtx((c) => ({ open: c.open + 1, close: 0 }))} className="ml-auto px-3 py-1 rounded bg-neutral-200 text-xs font-semibold">Abrir todos os passos</button>
          <button onClick={() => setCtx((c) => ({ open: 0, close: c.close + 1 }))} className="px-3 py-1 rounded bg-neutral-200 text-xs font-semibold">Fechar todos</button>
        </div>
        {QUESTIONS.map((q) => <QuestionBlock key={q.num} q={q} />)}
        <p className="text-xs text-neutral-400 mt-3 text-center">Fonte: Lista de Exercícios 2 do prof. Diego Bezerra e slides da Aula 04. O que não está no slide vem marcado como complemento. Números calculados nesta página e conferidos por um script Python independente (frações exatas).</p>
      </div>
    </GabCtx.Provider>
  );
}

function App() { return <GabaritoPage />; }

ReactDOM.createRoot(document.getElementById('root')).render(<App />);

