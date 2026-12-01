const T_ENCH = buildTree(DS.enchente, "gini");
const T_SPAM = buildTree(DS.spam, "gini");
const T_ESP = buildTree(DS.esporte, "gini");
const S_ENCH = treeStats(T_ENCH), S_SPAM = treeStats(T_SPAM), S_ESP = treeStats(T_ESP);

// explorador: escolha o conjunto e o limite de profundidade; a árvore, a contagem e o acerto no treino se recalculam
function DepthExplorer() {
  const [key, setKey] = useState("enchente");
  const [d, setD] = useState(1);
  const ds = DS[key];
  const tree = useMemo(() => buildTree(ds, "gini", { maxDepth: d }), [key, d]);
  const st = treeStats(tree);
  const hits = trainHits(ds, tree);
  const full = treeStats(buildTree(ds, "gini"));
  return (
    <div className="border border-indigo-200 bg-indigo-50 rounded-lg p-3 my-3">
      <div className="flex gap-4 flex-wrap items-center text-sm mb-2">
        <label>Conjunto: <select value={key} onChange={(e) => { setKey(e.target.value); setD(1); }} className="border border-neutral-300 rounded px-1 py-0.5">
          <option value="enchente">Alerta de enchente (Q2)</option><option value="spam">E-mail spam (slides)</option><option value="esporte">Praticar esporte (slides)</option>
        </select></label>
        <label>Profundidade máxima: <b>{d}</b> <input type="range" min="0" max="3" value={d} onChange={(e) => setD(parseInt(e.target.value, 10))} /></label>
      </div>
      <TreeSVG ds={ds} tree={tree} crit="gini" />
      <SimpleTable columns={[{ label: "Medida", key: "m" }, { label: "Valor", key: "v" }]} rows={[
        { m: "Nós no total", v: st.total }, { m: "Folhas", v: st.leaves }, { m: "Nós internos (de decisão, contando a raiz)", v: st.internal },
        { m: "Profundidade real da árvore", v: st.depth + " (a árvore completa deste conjunto tem profundidade " + full.depth + ")" },
        { m: "Acerto nos próprios dados de treino", v: hits + "/" + ds.rows.length + " = " + fx(hits / ds.rows.length, 3) },
      ]} />
      <p className="text-xs text-neutral-600">Com profundidade 0 a árvore é só a raiz: uma folha que responde a classe majoritária. Quando uma folha tem empate, a escolha é arbitrária (complemento): aqui o código pega a primeira classe da lista.</p>
    </div>
  );
}

const STEPS = [
  { title: "A ideia: aprender é fazer as perguntas certas", body: (<div>
    <p className="mb-2">No KNN (Aula 03) o modelo <b>guardava os exemplos</b> e media distância. Na árvore de decisão (slides 3–5 e 10) o modelo <b>deriva uma estrutura de perguntas</b> que explica os dados, em vez de memorizar exemplos.</p>
    <Box kind="def" label="Árvore de decisão (slide 5)">Técnica de aprendizado <b>supervisionado</b>, usada em <b>classificação e regressão</b>. Estrutura em árvore: cada <b>nó interno</b> é uma decisão sobre um <b>atributo</b> e cada <b>folha</b> é uma classe ou resultado.</Box>
    <Box kind="conn" label="Diferença prática para o KNN">O slide 5 diz que a árvore <b>não requer muita preparação de dados (ex.: normalização)</b>. No KNN a escala das variáveis mudava as distâncias (Aula 03, slide 21); na árvore cada pergunta olha um atributo por vez.</Box>
    <Box kind="compl" label="(complemento)">Para ler uma previsão basta seguir as perguntas da raiz até uma folha: é isso que torna o modelo fácil de explicar a quem não é da área (slide 44).</Box>
  </div>) },
  { title: "Vocabulário: raiz, nó de decisão, folha, ramo e profundidade", body: (<div>
    <p className="mb-1">Os cinco termos do slide 7, ilustrados com a árvore da <b>Q2 da prova</b> (alerta de enchente, construída com Gini):</p>
    <TreeSVG ds={DS.enchente} tree={T_ENCH} crit="gini" />
    <SimpleTable columns={[{ label: "Termo (slide 7)", key: "t" }, { label: "O que é", key: "o" }, { label: "Nesta árvore", key: "e" }]} rows={[
      { t: <b>Nó raiz (Root Node)</b>, o: "O primeiro nó de decisão; recebe todos os exemplos.", e: "Chuva Recente?" },
      { t: <b>Nó de decisão (Decision Node)</b>, o: "Todo nó que se divide em nós filhos.", e: "A raiz e o nó Chuva = Forte (que divide por Nível do Rio)." },
      { t: <b>Nó folha (Leaf Node)</b>, o: "Nó final, que não se divide mais; guarda a resposta.", e: "Chuva Fraca → Sim; Nível Alto → Não; Médio → Sim; Baixo → Não." },
      { t: <b>Galho / ramo (Branch)</b>, o: "Cada seta de uma divisão (um valor do atributo).", e: "As 5 setas, rotuladas Forte, Fraca, Alto, Médio e Baixo." },
      { t: <b>Profundidade</b>, o: "Quantas decisões consecutivas são necessárias para chegar a uma predição final.", e: "Até Nível = Médio são 2 decisões (Chuva, depois Nível): profundidade 2." },
    ]} />
    <Box kind="compl" label="(complemento)">Convenção usual (a do scikit-learn): a raiz está na profundidade 0 e a profundidade da árvore é a da folha mais funda. O slide não fixa essa convenção; na dúvida, escreva o que você contou.</Box>
  </div>) },
  { title: "Contando nós e folhas (a conta que a prova cobra)", body: (<div>
    <Eq>nós no total = nós internos (de decisão, contando a raiz) + folhas</Eq>
    <p className="my-2">Conte desenhando a árvore inteira primeiro. Os números abaixo saem do código, não da mão:</p>
    <SimpleTable columns={[{ label: "Árvore (divisão múltipla, Gini)", key: "a" }, { label: "Internos", key: "i" }, { label: "Folhas", key: "f" }, { label: "Total", key: "t" }, { label: "Profundidade", key: "p" }]} rows={[
      { a: "Alerta de enchente (Q2)", i: S_ENCH.internal, f: S_ENCH.leaves, t: <b>{S_ENCH.total}</b>, p: S_ENCH.depth },
      { a: "E-mail spam (slide 19)", i: S_SPAM.internal, f: S_SPAM.leaves, t: <b>{S_SPAM.total}</b>, p: S_SPAM.depth },
      { a: "Praticar esporte (slide 11)", i: S_ESP.internal, f: S_ESP.leaves, t: <b>{S_ESP.total}</b>, p: S_ESP.depth },
    ]} />
    <Box kind="compl" label="(complemento) Atalho de conferência">Se cada nó interno tem sempre <b>c</b> filhos, então total = 1 + c × (nós internos). Na divisão <b>binária</b> (c = 2): folhas = internos + 1. Na árvore de enchente com 3 ramos no segundo nível o atalho não é "binário"; por isso contar à mão, ramo a ramo, é mais seguro.</Box>
    <Box kind="warn" label="Pegadinha da Q2">A afirmativa I diz "exatamente cinco nós, sendo três folhas". Com divisão múltipla são <b>6 nós e 4 folhas</b>. Cinco nós e três folhas só acontece se o nó Chuva = Forte se dividir em <b>dois</b> ramos (veja o gabarito da Q2).</Box>
  </div>) },
  { title: "Como a árvore cresce: os 4 passos do slide 12", body: (<div>
    <p className="mb-2">O professor usa o problema "praticar esporte?" (slide 11) com 5 exemplos. Acompanhe os 4 passos:</p>
    <DataTable ds={DS.esporte} />
    <ol className="list-decimal ml-5 text-sm space-y-1 my-2">
      <li><b>Passo 1:</b> qual atributo parece separar melhor Sim de Não? (Aqui: Tempo, porque dois dos seus três valores já saem puros.)</li>
      <li><b>Passo 2:</b> qual categoria já ficou pura? Nublado → só Sim; Ensolarado → só Não.</li>
      <li><b>Passo 3:</b> escolhemos o atributo que deixa os grupos <b>mais organizados</b>. Dizer "parece" é o slide; o número que mede "organizado" é a impureza (Gini ou entropia, próximas lições).</li>
      <li><b>Passo 4:</b> em cada folha, se todos os exemplos são da mesma classe, a folha recebe essa classe; senão, <b>repita os passos 1 a 4</b> naquele subconjunto (Chuvoso).</li>
    </ol>
    <TreeSVG ds={DS.esporte} tree={T_ESP} crit="gini" />
    <Box kind="compl" label="(complemento) Empate">No ramo Chuvoso tanto Umidade quanto Vento separam perfeitamente (impureza 0). O código escolhe o primeiro da lista (Umidade), mas Vento seria igualmente correto. Em prova, escolha um e diga que houve empate.</Box>
  </div>) },
  { title: "Isso significa que Tempo é o atributo mais importante?", body: (<div>
    <p className="mb-2">É a pergunta do slide 15, e a resposta é <b>"não necessariamente"</b>. O slide 16 define importância como o quanto o atributo <b>ajuda a organizar os dados ao longo da árvore inteira</b>:</p>
    <ul className="list-disc ml-5 text-sm space-y-1">
      <li>Atributos usados <b>perto da raiz</b> afetam mais exemplos (a raiz recebe todos).</li>
      <li>Atributos que <b>aparecem várias vezes</b> influenciam várias decisões.</li>
      <li>Atributos que deixam grupos mais <b>puros</b> têm maior relevância.</li>
    </ul>
    <Box kind="conn" label="No exemplo do esporte">Tempo está na raiz e decide os 5 exemplos. Mas no ramo Chuvoso, Umidade e Vento empatam: nada garante que o escolhido seja "mais importante" que o outro. Estar na raiz é <b>indício</b> de importância, não prova.</Box>
    <p className="text-sm">Para a medida numérica que o scikit-learn usa, veja <a className="text-indigo-700 underline" href="conceito-feature-importance.html">Feature Importance</a> (Aula 14). <i>(complemento: ligação entre as aulas)</i></p>
  </div>) },
  { title: "Profundidade máxima: mexa e veja a árvore mudar", body: (<div>
    <p className="mb-1">Nos slides 8 e 9 a mesma base Iris aparece com profundidade 2 e com profundidade 5: quanto mais fundo, mais perguntas e mais regiões. Teste com os três conjuntos:</p>
    <DepthExplorer />
    <Box kind="conn" label="Ligação com a Q2, afirmativa IV">Com o conjunto "Alerta de enchente" e profundidade 1, o ramo Chuva = Forte vira folha "Não" (2 de 3 são Não) e o exemplo Médio/Forte/Sim passa a ser classificado errado. Por isso a IV é falsa. Confira acima: o acerto cai de 6/6 para 5/6.</Box>
  </div>) },
  { title: "Superfície de decisão e overfitting", body: (<div>
    <Box kind="def" label="Superfície de decisão (slide 42)">O espaço dos atributos é cortado em regiões <b>retangulares</b> (ou hiper-retangulares) e cada região é uma folha. Cada novo nível acrescenta um corte; árvores mais profundas geram superfícies mais <b>fragmentadas e complexas</b>.</Box>
    <Box kind="conn" label="Por que isso importa (Aula 04, slide 2)">"Erro de treino ≠ erro real". Uma árvore sem limite de profundidade chega a 100% de acerto no treino (veja o explorador acima) e isso <b>não prova que generaliza</b>. O slide 10 diz que o objetivo é derivar uma estrutura que explique os dados, não decorá-los.</Box>
    <Box kind="compl" label="(complemento) Overfitting em árvore">Profundidade e tamanho mínimo da folha são <b>hiperparâmetros</b>. Escolha-os com o conjunto de validação ou com validação cruzada (Aula 04, slide 4), nunca olhando o acerto no treino. Fonte do termo overfitting: Aula 03, slide 22 (k pequeno).</Box>
  </div>) },
  { title: "Erros típicos", body: (<ul className="list-disc ml-5 text-sm space-y-2">
    <li>Contar só as folhas e esquecer que a raiz e os nós de decisão também são nós.</li>
    <li>Contar a profundidade como número de nós no caminho: profundidade é o número de <b>decisões</b> (setas) até a folha.</li>
    <li>Dividir um nó já puro: ele vira folha imediatamente (passo 4 do slide 12).</li>
    <li>Reutilizar no mesmo caminho um atributo categórico que já foi usado: ele já foi "gasto" na divisão. <i>(complemento)</i></li>
    <li>Escrever só o resultado da contagem. O professor anotou "Não demonstrado como chegou a esta resposta!": desenhe a árvore e mostre as contagens.</li>
  </ul>) },
];

function App() {
  return <LessonShell title="Árvore de decisão: estrutura, nós, folhas e profundidade" subtitle="Aula 07 (slides 3–16, 42). Vocabulário, contagem de nós e folhas e efeito da profundidade. Tudo marcado com (complemento) não está nos slides." steps={STEPS} />;
}
