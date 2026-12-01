import React from "react";
import { renderToString } from "react-dom/server";
globalThis.React = React;
const out = {};
for (const tag of ["conceito","calculo"]) {
  const m = await import(`./h_${tag}.bundle.mjs`);
  console.log("== ", tag, "passos:", m.LESSON.steps.length);
  // números do núcleo
  const cl = m.rankNeighbors(m.DATASETS.clientes, false).rows.map(r=>r.n+" "+r.d.toFixed(4));
  const cs = m.rankNeighbors(m.DATASETS.clientes, true).rows.map(r=>r.n+" "+r.d.toFixed(4));
  const jr = m.rankNeighbors(m.DATASETS.joquei, false).rows.map(r=>r.n+" "+r.d.toFixed(4));
  const js = m.rankNeighbors(m.DATASETS.joquei, true).rows.map(r=>r.n+" "+r.d.toFixed(4));
  if (tag==="conceito") { console.log("clientes cru:",cl.join(" | ")); console.log("clientes pad:",cs.join(" | ")); console.log("joquei cru:",jr.join(" | ")); console.log("joquei pad:",js.join(" | "));
    const s=m.fitScaler(m.DATASETS.clientes.train.map(r=>r.x),0); console.log("mu",s.mu.map(v=>v.toFixed(4)),"sd",s.sd.map(v=>v.toFixed(4)));
    for (const k of [1,3,5]) { const v=m.voteK(m.rankNeighbors(m.DATASETS.clientes,false).rows,k); console.log("clientes k",k,JSON.stringify(v.counts)); }
    for (const k of [1,3,5]) { const v=m.voteK(m.rankNeighbors(m.DATASETS.joquei,false).rows,k); console.log("joquei k",k,JSON.stringify(v.counts)); }
  }
  // renderiza cada passo (em todas as combinações de estado, na página de cálculo)
  const states = tag==="calculo" ? [{dsKey:"clientes",scaled:false,k:3},{dsKey:"clientes",scaled:true,k:5},{dsKey:"joquei",scaled:false,k:1},{dsKey:"joquei",scaled:true,k:9}] : [null];
  for (const st of states) {
    const value = st && { ...st, set(){} };
    m.LESSON.steps.forEach((s, i) => {
      const el = value ? React.createElement(m.CTX.Provider, {value}, s.body) : s.body;
      const html = renderToString(el);
      if (/NaN|undefined|\?\?|\[object/.test(html.replace(/\?<\/b>/g,""))) console.log("ATENÇÃO passo",i+1,JSON.stringify(st),"contém NaN/undefined");
      if (html.length < 200) console.log("passo curto",i+1,html.length);
    });
  }
  console.log("render OK:", states.length, "estado(s) x", m.LESSON.steps.length, "passos");
}
