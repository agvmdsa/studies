const Q1 = DATA.Q1P2, Q2 = DATA.Q2P2;

// Confere, no carregamento, que o JS chega aos mesmos numeros do Python.
function tabelaJS(prev) {
  const L = Q1.real.map((r, i) => { const e = r - prev[i]; return { erro: e, abs: Math.abs(e), quad: e * e, pct: Math.abs(e) / r * 100 }; });
  const n = L.length, sa = L.reduce((a, l) => a + l.abs, 0), sq = L.reduce((a, l) => a + l.quad, 0);
  return { L, mae: sa / n, mse: sq / n, rmse: Math.sqrt(sq / n), mape: L.reduce((a, l) => a + l.pct, 0) / n };
}
for (const [k, prev] of [["X", Q1.prevX], ["Y", Q1.prevY]]) {
  const js = tabelaJS(prev), py = Q1[k];
  if (Math.abs(js.mae - py.mae.dec) > 1e-9 || Math.abs(js.mse - py.mse.dec) > 1e-9 || Math.abs(js.rmse - py.rmse) > 1e-9 || Math.abs(js.mape - py.mape.dec) > 1e-9) throw new Error("JS e Python divergem no modelo " + k);
}

function TabelaQ1({ destaque = null }) {
  const cab = ["Produto", "Real", "Previsto Modelo X", "Previsto Modelo Y"];
  const cor = (j) => destaque === "X" ? (j === 1 || j === 2 ? "bg-emerald-100" : j === 3 ? "text-neutral-300" : "") : destaque === "Y" ? (j === 1 || j === 3 ? "bg-blue-100" : j === 2 ? "text-neutral-300" : "") : "";
  return (
    <table className="border-collapse text-base my-3">
      <thead><tr>{cab.map((c, j) => <th key={j} className={"border-2 border-neutral-700 px-3 py-2 bg-white " + cor(j)}>{c}</th>)}</tr></thead>
      <tbody>{Q1.produtos.map((p, i) => <tr key={i}>{[p, Q1.real[i], Q1.prevX[i], Q1.prevY[i]].map((x, j) => <td key={j} className={"border-2 border-neutral-700 px-4 py-2 text-center font-mono text-lg " + cor(j)}>{x}</td>)}</tr>)}</tbody>
    </table>
  );
}

function Trabalho({ k }) {
  const t = Q1[k];
  return (
    <div className="overflow-x-auto">
      <table className="border-collapse text-base my-2">
        <thead><tr className="bg-neutral-100">{["Produto", "Real (y)", `Previsto ${k} (ŷ)`, "erro = y − ŷ", "|erro|", "erro²", "|erro| / Real"].map((h, i) => <th key={i} className="border border-neutral-300 px-3 py-1">{h}</th>)}</tr></thead>
        <tbody>
          {t.linhas.map((l, i) => <tr key={i}>
            <td className="border border-neutral-300 px-3 py-1 text-center">{i + 1}</td>
            <td className="border border-neutral-300 px-3 py-1 text-center font-mono">{l.real}</td>
            <td className="border border-neutral-300 px-3 py-1 text-center font-mono">{l.prev}</td>
            <td className="border border-neutral-300 px-3 py-1 text-center font-mono">{l.real} − {l.prev} = {l.erro}</td>
            <td className="border border-neutral-300 px-3 py-1 text-center font-mono">{l.abs}</td>
            <td className="border border-neutral-300 px-3 py-1 text-center font-mono">{l.quad}</td>
            <td className="border border-neutral-300 px-3 py-1 text-center font-mono">{l.abs}/{l.real} = {dec(l.pct.dec, 2)}%</td>
          </tr>)}
          <tr className="bg-amber-50 font-semibold"><td className="border border-neutral-300 px-3 py-1" colSpan={4}>soma (4 produtos)</td>
            <td className="border border-neutral-300 px-3 py-1 text-center font-mono">{t.soma_abs}</td><td className="border border-neutral-300 px-3 py-1 text-center font-mono">{t.soma_quad}</td>
            <td className="border border-neutral-300 px-3 py-1 text-center font-mono">{dec(t.linhas.reduce((a, l) => a + l.pct.dec, 0), 2)}%</td></tr>
        </tbody>
      </table>
      <div className="font-mono text-base bg-neutral-100 border border-neutral-300 rounded p-3 my-2 whitespace-pre-wrap">{
`MAE  = soma |erro| / n = ${t.soma_abs} / 4 = ${dec(t.mae.dec, 2)}
MSE  = soma erro²  / n = ${t.soma_quad} / 4 = ${dec(t.mse.dec, 2)}
RMSE = √MSE = √${dec(t.mse.dec, 2)} ≈ ${dec(t.rmse, 3)}
MAPE = soma (|erro|/Real) / n × 100 = ${dec(t.mape.dec, 2)}%`}</div>
    </div>
  );
}

function TabelaQ2({ gap = false }) {
  return (
    <table className="border-collapse text-base my-3">
      <thead><tr>{["Modelo", "RMSE Treino", "RMSE Teste", ...(gap ? ["gap = teste − treino"] : [])].map((c, j) => <th key={j} className="border-2 border-neutral-700 px-3 py-2 bg-white">{c}</th>)}</tr></thead>
      <tbody>{Q2.modelos.map((m, i) => <tr key={i} className={m.nome === Q2.melhor_teste ? "bg-emerald-50" : ""}>
        <td className="border-2 border-neutral-700 px-3 py-2">{m.nome}</td>
        <td className="border-2 border-neutral-700 px-4 py-2 text-center font-mono">{m.treino}</td>
        <td className="border-2 border-neutral-700 px-4 py-2 text-center font-mono">{m.teste}</td>
        {gap && <td className="border-2 border-neutral-700 px-4 py-2 text-center font-mono">{m.teste} − {m.treino} = {m.gap}</td>}
      </tr>)}</tbody>
    </table>
  );
}

const X = Q1.X, Y = Q1.Y;

function passos() { return [
  { title: "Como a tabela da Q1 está organizada", body: (<div>
    <p>Na Q1 da AV1 Parte 2 o professor põe <b>dois modelos na mesma tabela</b>:</p>
    <TabelaQ1 />
    <ul className="list-disc ml-6 my-2 space-y-1">
      <li><b>Cada linha é um produto</b>, ou seja, um exemplo do conjunto de teste. São 4 produtos, então n = 4.</li>
      <li><b>Real</b> é o valor verdadeiro (as vendas que aconteceram). É a mesma coluna para os dois modelos.</li>
      <li><b>Cada coluna "Previsto" é um modelo diferente.</b> "Previsto Modelo X" é o que o modelo X chutou; "Previsto Modelo Y", o que o Y chutou.</li>
    </ul>
    <Box kind="def" title="Como ler:">para avaliar um modelo, use <b>só duas colunas por vez</b>: a do Real e a do Previsto daquele modelo. Para o X, compare Real com Previsto X (em verde); para o Y, Real com Previsto Y (em azul).</Box>
    <div className="grid gap-4" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(17rem, 1fr))" }}><TabelaQ1 destaque="X" /><TabelaQ1 destaque="Y" /></div>
  </div>) },

  { title: "Montar a tabela de trabalho do Modelo X", body: (<div>
    <p>Na prova, a tabela do enunciado não tem os erros: você tem de <b>montar</b> as colunas que as fórmulas pedem, uma linha por produto. Em todas as colunas o "Real" fica no lugar dele: é ele que vai no denominador do erro percentual.</p>
    <Trabalho k="X" />
    <p className="text-sm text-neutral-600">O sinal do erro (Real − Previsto, como o resíduo da Questão 20 da Lista 4) não altera nenhuma das quatro métricas, porque todas usam o módulo ou o quadrado.</p>
  </div>) },

  { title: "A mesma tabela de trabalho para o Modelo Y", body: (<div>
    <Trabalho k="Y" />
    <table className="border-collapse text-base my-3"><thead><tr className="bg-neutral-100">{["Métrica", "Modelo X", "Modelo Y", "Quem ganha"].map((h, i) => <th key={i} className="border border-neutral-300 px-3 py-1">{h}</th>)}</tr></thead>
      <tbody>{[["MAE", X.mae.dec, Y.mae.dec], ["MSE", X.mse.dec, Y.mse.dec], ["RMSE", X.rmse, Y.rmse], ["MAPE (%)", X.mape.dec, Y.mape.dec]].map(([n, a, b], i) =>
        <tr key={i}><td className="border border-neutral-300 px-3 py-1">{n}</td><td className="border border-neutral-300 px-3 py-1 font-mono">{dec(a, 3)}</td><td className="border border-neutral-300 px-3 py-1 font-mono">{dec(b, 3)}</td>
          <td className="border border-neutral-300 px-3 py-1">{Math.abs(a - b) < 1e-9 ? "empate" : a < b ? "X" : "Y"}</td></tr>)}</tbody></table>
    <p>Com as duas tabelas de trabalho, cada afirmativa da Q1 vira uma conferência de números. O gabarito completo está em <a className="text-blue-700 underline" href="gabarito-av1p2-q1.html">gabarito da Q1 (MAE, RMSE, MAPE)</a>.</p>
  </div>) },

  { title: "As armadilhas de leitura da Q1", body: (<div>
    <ol className="list-decimal ml-6 space-y-3">
      <li><b>Dividir pelo previsto em vez do real.</b> O erro percentual é |erro| / <b>Real</b>. Dividindo pelo previsto, o MAPE do X daria {dec(X.mape_dividindo_previsto.dec, 2)}% em vez de {dec(X.mape.dec, 2)}%, e o do Y, {dec(Y.mape_dividindo_previsto.dec, 2)}% em vez de {dec(Y.mape.dec, 2)}%. Na prova, isso faria a afirmativa 3 ("MAPE do X é 10%") parecer falsa.</li>
      <li><b>Misturar as colunas dos modelos.</b> "Previsto X" contra "Previsto Y" não é erro de ninguém: o erro de cada modelo é sempre contra o <b>Real</b>.</li>
      <li><b>Esquecer o módulo.</b> <Comp />A média dos erros com sinal dá {dec(X.erro_medio_sem_modulo.dec, 0)} para o X (os erros −10, +20, −10 e 0 se cancelam) e {dec(Y.erro_medio_sem_modulo.dec, 0)} para o Y. "Erro médio zero" não quer dizer que o X acerta: o MAE dele é {dec(X.mae.dec, 0)}.</li>
      <li><b>Tirar a raiz antes da média.</b> <Comp />O RMSE é a raiz <b>da média</b> dos quadrados. A média das raízes dos quadrados dá {dec(X.media_das_raizes, 0)} para os dois modelos, que é só o MAE de novo. O RMSE certo é {dec(X.rmse, 3)} (X) e {dec(Y.rmse, 3)} (Y).</li>
    </ol>
  </div>) },

  { title: "A tabela da Q2 é de resultados, não de dados", body: (<div>
    <TabelaQ2 />
    <p>Aqui as linhas <b>não são exemplos</b>. <b>Cada linha é um modelo</b> já treinado, e <b>cada coluna é o RMSE desse modelo num conjunto</b>: no treino (dados que ele viu) e no teste (dados novos). Não há nada para somar nem para dividir por n.</p>
    <TabelaQ2 gap />
    <ul className="list-disc ml-6 my-2 space-y-1">
      <li><b>Quem generaliza melhor</b>: o menor RMSE de <b>teste</b>, a coluna que mede o erro em dados novos. Aqui é a {Q2.melhor_teste} (em verde).</li>
      <li><b>RMSE de treino 0</b>: a árvore sem limite decorou o treino. O teste {Q2.modelos[1].teste}, o pior dos três, mostra o overfitting.</li>
      <li><b>O gap</b> (teste − treino, como na Questão 18 da Lista 4) mostra quanto o modelo piora fora do treino. O menor gap é o do {Q2.menor_gap} ({Q2.modelos[0].gap}), mas ele erra mais no teste ({Q2.modelos[0].teste}) que a Random Forest ({Q2.modelos[2].teste}). <b>Gap menor não quer dizer modelo melhor.</b></li>
    </ul>
    <Box kind="warn" title="Leituras erradas comuns:">escolher pelo RMSE de treino (daria a árvore); escolher pelo menor gap (daria o KNN); ler 280 como "a RF erra 280 nos dados novos" (280 é no treino).</Box>
  </div>) },

  { title: "Mini-treino de leitura", body: <TreinoRP /> },

  { title: "Checklist antes de calcular na prova", body: (<div>
    <ol className="list-decimal ml-6 space-y-2 text-base">
      <li><b>Pergunte o que é cada linha</b>: um exemplo (Q1, há contas por linha) ou um modelo (Q2, só comparação).</li>
      <li><b>Escolha as duas colunas</b> de cada modelo (Real + Previsto daquele modelo) e monte a tabela de trabalho: erro, |erro|, erro², |erro|/Real.</li>
      <li><b>Some as colunas</b> e divida por n; só no RMSE tire a raiz <b>depois</b> da média.</li>
      <li><b>Escreva a conta de cada afirmativa</b> com os números, mesmo quando a resposta parecer óbvia.</li>
    </ol>
    <Box kind="comp" title="Observação:"><Comp />o checklist é uma recomendação de estudo, não está nos slides.</Box>
  </div>) },
]; }

function TreinoRP() {
  const perguntas = [
    { valor: 4, texto: "(Q1) Quantos exemplos (n) há na tabela, para dividir na média?", explica: "Cada linha é um produto: são 4 linhas, n = 4." },
    { valor: Y.linhas[3].abs, texto: "(Q1) Qual é o |erro| do **Modelo Y** no produto 4?", explica: `Real ${Y.linhas[3].real} contra Previsto Y ${Y.linhas[3].prev}: |${Y.linhas[3].real} − ${Y.linhas[3].prev}| = ${Y.linhas[3].abs}.` },
    { valor: X.linhas[1].pct.dec, tol: 0.005, texto: "(Q1) Qual é o erro percentual do **Modelo X** no produto 2, em %?", explica: `|erro| / Real = ${X.linhas[1].abs}/${X.linhas[1].real} = ${dec(X.linhas[1].pct.dec, 2)}%. Divide pelo Real (${X.linhas[1].real}), não pelo previsto (${X.linhas[1].prev}).` },
    { valor: Y.soma_quad, texto: "(Q1) Qual é a soma dos erros² do **Modelo Y**?", explica: `${Y.linhas.map((l) => l.quad).join(" + ")} = ${Y.soma_quad}.` },
    { valor: X.mse.dec, texto: "(Q1) Qual é o MSE do **Modelo X**?", explica: `Soma dos erros² / n = ${X.soma_quad}/4 = ${dec(X.mse.dec, 2)}.` },
    { valor: Q2.modelos[2].teste, texto: "(Q2) Qual é o erro da Random Forest em dados **novos**?", explica: `O erro em dados novos é o RMSE de teste: ${Q2.modelos[2].teste}. O ${Q2.modelos[2].treino} é no treino.` },
    { valor: Q2.modelos[1].gap, texto: "(Q2) Qual é o gap (teste − treino) da árvore sem limite?", explica: `${Q2.modelos[1].teste} − ${Q2.modelos[1].treino} = ${Q2.modelos[1].gap}: o maior dos três.` },
  ];
  return <Treino perguntas={perguntas} render={(p, i, r, set) => <NumInput p={p} onAnswer={set} />} />;
}

function App() {
  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-1">Como ler as tabelas de regressão do professor</h1>
      <p className="text-lg text-neutral-600 mb-4">AV1 Parte 2 · Questões 1 e 2 · Aula 15. Real × previsto (uma linha por exemplo) e tabela de resultados (uma linha por modelo).</p>
      <Box kind="blue" title="Fontes:">as tabelas são as da prova real (Av1.2.pdf). As contas foram feitas em Python com frações exatas, e a página confere, ao abrir, que o JavaScript chega aos mesmos números.</Box>
      <Stepper steps={passos()} />
    </div>
  );
}
ReactDOM.createRoot(document.getElementById("root")).render(<App />);
