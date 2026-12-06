
const DATA = {
 "VERS": [
  {
   "id": "pdf",
   "nome": "Versão do PDF (Av1.1)",
   "cenario": "monitoramento de uma bacia",
   "classes": [
    "Normal",
    "Atenção",
    "Alagamento"
   ],
   "M": [
    [
     11,
     5,
     0
    ],
    [
     2,
     9,
     8
    ],
    [
     0,
     5,
     11
    ]
   ],
   "met": {
    "total": 51,
    "diag": 31,
    "acc": {
     "n": 31,
     "d": 51,
     "dec": 0.6078431372549019
    },
    "classes": [
     {
      "classe": "Normal",
      "vp": 11,
      "fp": 2,
      "fn": 5,
      "vn": 33,
      "linha": 16,
      "coluna": 13,
      "prec": {
       "n": 11,
       "d": 13,
       "dec": 0.8461538461538461
      },
      "rec": {
       "n": 11,
       "d": 16,
       "dec": 0.6875
      },
      "f1": {
       "n": 22,
       "d": 29,
       "dec": 0.7586206896551724
      },
      "prec_trocada": {
       "n": 11,
       "d": 16,
       "dec": 0.6875
      },
      "rec_trocada": {
       "n": 11,
       "d": 13,
       "dec": 0.8461538461538461
      }
     },
     {
      "classe": "Atenção",
      "vp": 9,
      "fp": 10,
      "fn": 10,
      "vn": 22,
      "linha": 19,
      "coluna": 19,
      "prec": {
       "n": 9,
       "d": 19,
       "dec": 0.47368421052631576
      },
      "rec": {
       "n": 9,
       "d": 19,
       "dec": 0.47368421052631576
      },
      "f1": {
       "n": 9,
       "d": 19,
       "dec": 0.47368421052631576
      },
      "prec_trocada": {
       "n": 9,
       "d": 19,
       "dec": 0.47368421052631576
      },
      "rec_trocada": {
       "n": 9,
       "d": 19,
       "dec": 0.47368421052631576
      }
     },
     {
      "classe": "Alagamento",
      "vp": 11,
      "fp": 8,
      "fn": 5,
      "vn": 27,
      "linha": 16,
      "coluna": 19,
      "prec": {
       "n": 11,
       "d": 19,
       "dec": 0.5789473684210527
      },
      "rec": {
       "n": 11,
       "d": 16,
       "dec": 0.6875
      },
      "f1": {
       "n": 22,
       "d": 35,
       "dec": 0.6285714285714286
      },
      "prec_trocada": {
       "n": 11,
       "d": 16,
       "dec": 0.6875
      },
      "rec_trocada": {
       "n": 11,
       "d": 19,
       "dec": 0.5789473684210527
      }
     }
    ]
   }
  },
  {
   "id": "A",
   "nome": "Versão A",
   "cenario": "churn de clientes",
   "classes": [
    "Fiel",
    "Risco leve",
    "Risco alto"
   ],
   "M": [
    [
     16,
     2,
     0
    ],
    [
     4,
     8,
     2
    ],
    [
     0,
     4,
     9
    ]
   ],
   "met": {
    "total": 45,
    "diag": 33,
    "acc": {
     "n": 11,
     "d": 15,
     "dec": 0.7333333333333333
    },
    "classes": [
     {
      "classe": "Fiel",
      "vp": 16,
      "fp": 4,
      "fn": 2,
      "vn": 23,
      "linha": 18,
      "coluna": 20,
      "prec": {
       "n": 4,
       "d": 5,
       "dec": 0.8
      },
      "rec": {
       "n": 8,
       "d": 9,
       "dec": 0.8888888888888888
      },
      "f1": {
       "n": 16,
       "d": 19,
       "dec": 0.8421052631578947
      },
      "prec_trocada": {
       "n": 8,
       "d": 9,
       "dec": 0.8888888888888888
      },
      "rec_trocada": {
       "n": 4,
       "d": 5,
       "dec": 0.8
      }
     },
     {
      "classe": "Risco leve",
      "vp": 8,
      "fp": 6,
      "fn": 6,
      "vn": 25,
      "linha": 14,
      "coluna": 14,
      "prec": {
       "n": 4,
       "d": 7,
       "dec": 0.5714285714285714
      },
      "rec": {
       "n": 4,
       "d": 7,
       "dec": 0.5714285714285714
      },
      "f1": {
       "n": 4,
       "d": 7,
       "dec": 0.5714285714285714
      },
      "prec_trocada": {
       "n": 4,
       "d": 7,
       "dec": 0.5714285714285714
      },
      "rec_trocada": {
       "n": 4,
       "d": 7,
       "dec": 0.5714285714285714
      }
     },
     {
      "classe": "Risco alto",
      "vp": 9,
      "fp": 2,
      "fn": 4,
      "vn": 30,
      "linha": 13,
      "coluna": 11,
      "prec": {
       "n": 9,
       "d": 11,
       "dec": 0.8181818181818182
      },
      "rec": {
       "n": 9,
       "d": 13,
       "dec": 0.6923076923076923
      },
      "f1": {
       "n": 3,
       "d": 4,
       "dec": 0.75
      },
      "prec_trocada": {
       "n": 9,
       "d": 13,
       "dec": 0.6923076923076923
      },
      "rec_trocada": {
       "n": 9,
       "d": 11,
       "dec": 0.8181818181818182
      }
     }
    ]
   }
  },
  {
   "id": "B",
   "nome": "Versão B",
   "cenario": "entregas de uma transportadora",
   "classes": [
    "No prazo",
    "Atraso leve",
    "Atraso grave"
   ],
   "M": [
    [
     13,
     3,
     0
    ],
    [
     2,
     10,
     4
    ],
    [
     0,
     3,
     13
    ]
   ],
   "met": {
    "total": 48,
    "diag": 36,
    "acc": {
     "n": 3,
     "d": 4,
     "dec": 0.75
    },
    "classes": [
     {
      "classe": "No prazo",
      "vp": 13,
      "fp": 2,
      "fn": 3,
      "vn": 30,
      "linha": 16,
      "coluna": 15,
      "prec": {
       "n": 13,
       "d": 15,
       "dec": 0.8666666666666667
      },
      "rec": {
       "n": 13,
       "d": 16,
       "dec": 0.8125
      },
      "f1": {
       "n": 26,
       "d": 31,
       "dec": 0.8387096774193549
      },
      "prec_trocada": {
       "n": 13,
       "d": 16,
       "dec": 0.8125
      },
      "rec_trocada": {
       "n": 13,
       "d": 15,
       "dec": 0.8666666666666667
      }
     },
     {
      "classe": "Atraso leve",
      "vp": 10,
      "fp": 6,
      "fn": 6,
      "vn": 26,
      "linha": 16,
      "coluna": 16,
      "prec": {
       "n": 5,
       "d": 8,
       "dec": 0.625
      },
      "rec": {
       "n": 5,
       "d": 8,
       "dec": 0.625
      },
      "f1": {
       "n": 5,
       "d": 8,
       "dec": 0.625
      },
      "prec_trocada": {
       "n": 5,
       "d": 8,
       "dec": 0.625
      },
      "rec_trocada": {
       "n": 5,
       "d": 8,
       "dec": 0.625
      }
     },
     {
      "classe": "Atraso grave",
      "vp": 13,
      "fp": 4,
      "fn": 3,
      "vn": 28,
      "linha": 16,
      "coluna": 17,
      "prec": {
       "n": 13,
       "d": 17,
       "dec": 0.7647058823529411
      },
      "rec": {
       "n": 13,
       "d": 16,
       "dec": 0.8125
      },
      "f1": {
       "n": 26,
       "d": 33,
       "dec": 0.7878787878787878
      },
      "prec_trocada": {
       "n": 13,
       "d": 16,
       "dec": 0.8125
      },
      "rec_trocada": {
       "n": 13,
       "d": 17,
       "dec": 0.7647058823529411
      }
     }
    ]
   }
  }
 ],
 "L2Q7": {
  "classes": [
   "P",
   "N"
  ],
  "M": [
   [
    5,
    45
   ],
   [
    0,
    950
   ]
  ],
  "met": {
   "total": 1000,
   "diag": 955,
   "acc": {
    "n": 191,
    "d": 200,
    "dec": 0.955
   },
   "classes": [
    {
     "classe": "P",
     "vp": 5,
     "fp": 0,
     "fn": 45,
     "vn": 950,
     "linha": 50,
     "coluna": 5,
     "prec": {
      "n": 1,
      "d": 1,
      "dec": 1.0
     },
     "rec": {
      "n": 1,
      "d": 10,
      "dec": 0.1
     },
     "f1": {
      "n": 2,
      "d": 11,
      "dec": 0.18181818181818182
     },
     "prec_trocada": {
      "n": 1,
      "d": 10,
      "dec": 0.1
     },
     "rec_trocada": {
      "n": 1,
      "d": 1,
      "dec": 1.0
     }
    },
    {
     "classe": "N",
     "vp": 950,
     "fp": 45,
     "fn": 0,
     "vn": 5,
     "linha": 950,
     "coluna": 995,
     "prec": {
      "n": 190,
      "d": 199,
      "dec": 0.9547738693467337
     },
     "rec": {
      "n": 1,
      "d": 1,
      "dec": 1.0
     },
     "f1": {
      "n": 380,
      "d": 389,
      "dec": 0.9768637532133676
     },
     "prec_trocada": {
      "n": 1,
      "d": 1,
      "dec": 1.0
     },
     "rec_trocada": {
      "n": 190,
      "d": 199,
      "dec": 0.9547738693467337
     }
    }
   ]
  }
 },
 "Q1P2": {
  "produtos": [
   1,
   2,
   3,
   4
  ],
  "real": [
   100,
   200,
   50,
   150
  ],
  "X": {
   "linhas": [
    {
     "real": 100,
     "prev": 110,
     "erro": -10,
     "abs": 10,
     "quad": 100,
     "pct": {
      "n": 10,
      "d": 1,
      "dec": 10.0
     },
     "pct_errado": {
      "n": 100,
      "d": 11,
      "dec": 9.090909090909092
     }
    },
    {
     "real": 200,
     "prev": 180,
     "erro": 20,
     "abs": 20,
     "quad": 400,
     "pct": {
      "n": 10,
      "d": 1,
      "dec": 10.0
     },
     "pct_errado": {
      "n": 100,
      "d": 9,
      "dec": 11.11111111111111
     }
    },
    {
     "real": 50,
     "prev": 60,
     "erro": -10,
     "abs": 10,
     "quad": 100,
     "pct": {
      "n": 20,
      "d": 1,
      "dec": 20.0
     },
     "pct_errado": {
      "n": 50,
      "d": 3,
      "dec": 16.666666666666668
     }
    },
    {
     "real": 150,
     "prev": 150,
     "erro": 0,
     "abs": 0,
     "quad": 0,
     "pct": {
      "n": 0,
      "d": 1,
      "dec": 0.0
     },
     "pct_errado": {
      "n": 0,
      "d": 1,
      "dec": 0.0
     }
    }
   ],
   "soma_abs": 40,
   "soma_quad": 600,
   "mae": {
    "n": 10,
    "d": 1,
    "dec": 10.0
   },
   "mse": {
    "n": 150,
    "d": 1,
    "dec": 150.0
   },
   "rmse": 12.24744871391589,
   "mape": {
    "n": 10,
    "d": 1,
    "dec": 10.0
   },
   "mape_dividindo_previsto": {
    "n": 1825,
    "d": 198,
    "dec": 9.217171717171718
   },
   "erro_medio_sem_modulo": {
    "n": 0,
    "d": 1,
    "dec": 0.0
   },
   "media_das_raizes": 10.0
  },
  "Y": {
   "linhas": [
    {
     "real": 100,
     "prev": 105,
     "erro": -5,
     "abs": 5,
     "quad": 25,
     "pct": {
      "n": 5,
      "d": 1,
      "dec": 5.0
     },
     "pct_errado": {
      "n": 100,
      "d": 21,
      "dec": 4.761904761904762
     }
    },
    {
     "real": 200,
     "prev": 195,
     "erro": 5,
     "abs": 5,
     "quad": 25,
     "pct": {
      "n": 5,
      "d": 2,
      "dec": 2.5
     },
     "pct_errado": {
      "n": 100,
      "d": 39,
      "dec": 2.5641025641025643
     }
    },
    {
     "real": 50,
     "prev": 45,
     "erro": 5,
     "abs": 5,
     "quad": 25,
     "pct": {
      "n": 10,
      "d": 1,
      "dec": 10.0
     },
     "pct_errado": {
      "n": 100,
      "d": 9,
      "dec": 11.11111111111111
     }
    },
    {
     "real": 150,
     "prev": 175,
     "erro": -25,
     "abs": 25,
     "quad": 625,
     "pct": {
      "n": 50,
      "d": 3,
      "dec": 16.666666666666668
     },
     "pct_errado": {
      "n": 100,
      "d": 7,
      "dec": 14.285714285714286
     }
    }
   ],
   "soma_abs": 40,
   "soma_quad": 700,
   "mae": {
    "n": 10,
    "d": 1,
    "dec": 10.0
   },
   "mse": {
    "n": 175,
    "d": 1,
    "dec": 175.0
   },
   "rmse": 13.228756555322953,
   "mape": {
    "n": 205,
    "d": 24,
    "dec": 8.541666666666666
   },
   "mape_dividindo_previsto": {
    "n": 6700,
    "d": 819,
    "dec": 8.18070818070818
   },
   "erro_medio_sem_modulo": {
    "n": -5,
    "d": 1,
    "dec": -5.0
   },
   "media_das_raizes": 10.0
  },
  "prevX": [
   110,
   180,
   60,
   150
  ],
  "prevY": [
   105,
   195,
   45,
   175
  ]
 },
 "Q2P2": {
  "modelos": [
   {
    "nome": "KNN (k = 5)",
    "treino": 650,
    "teste": 780,
    "gap": 130,
    "razao": {
     "n": 6,
     "d": 5,
     "dec": 1.2
    }
   },
   {
    "nome": "Árvore de decisão (sem limite de profundidade)",
    "treino": 0,
    "teste": 900,
    "gap": 900,
    "razao": null
   },
   {
    "nome": "Random Forest (100 árvores)",
    "treino": 280,
    "teste": 600,
    "gap": 320,
    "razao": {
     "n": 15,
     "d": 7,
     "dec": 2.142857142857143
    }
   }
  ],
  "melhor_teste": "Random Forest (100 árvores)",
  "menor_gap": "KNN (k = 5)"
 }
};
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

