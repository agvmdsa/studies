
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

const VERS = DATA.VERS, L2Q7 = DATA.L2Q7;

// Confere, no carregamento, que o JS calcula o mesmo que o Python (fracoes exatas).
function calc(M) {
  const k = M.length; const tot = M.flat().reduce((a, b) => a + b, 0); const out = [];
  for (let i = 0; i < k; i++) {
    const vp = M[i][i], linha = M[i].reduce((a, b) => a + b, 0); let col = 0; for (let r = 0; r < k; r++) col += M[r][i];
    out.push({ vp, fp: col - vp, fn: linha - vp, vn: tot - linha - col + vp, linha, coluna: col, prec: frac(vp, col), rec: frac(vp, linha) });
  }
  return { tot, classes: out };
}
for (const v of [...VERS, L2Q7]) {
  const js = calc(v.M);
  js.classes.forEach((c, i) => { const py = v.met.classes[i];
    if (c.vp !== py.vp || c.fp !== py.fp || c.fn !== py.fn || c.vn !== py.vn || !same(c.prec, py.prec) || !same(c.rec, py.rec)) throw new Error("JS e Python divergem: " + py.classe); });
}

const COR = { vp: "bg-emerald-200", fn: "bg-orange-200", fp: "bg-red-200", vn: "bg-neutral-100", diag: "bg-emerald-100", sel: "ring-4 ring-blue-500" };

function papel(i, j, c) { if (c === null) return null; if (i === c && j === c) return "vp"; if (i === c) return "fn"; if (j === c) return "fp"; return "vn"; }

// Tabela no estilo da prova: canto "Real \ Predito"
function TabelaProva({ v, classe = null, celula = null, onCell, diag = false, margens = false }) {
  const k = v.M.length; const met = v.met;
  return (
    <div className="overflow-x-auto my-3">
      <table className="border-collapse text-base">
        <thead><tr>
          <th className="border-2 border-neutral-700 px-3 py-2 bg-white text-left leading-tight">Real \<br />Predito</th>
          {v.classes.map((c, j) => <th key={j} className="border-2 border-neutral-700 px-3 py-2 bg-white">{c}</th>)}
          {margens && <th className="border-2 border-blue-400 px-3 py-2 bg-blue-50 text-blue-900">soma da linha<br /><span className="font-normal text-sm">quantos eram de verdade</span></th>}
        </tr></thead>
        <tbody>
          {v.M.map((row, i) => (
            <tr key={i}>
              <th className="border-2 border-neutral-700 px-3 py-2 bg-white text-left">{v.classes[i]}</th>
              {row.map((x, j) => {
                const p = papel(i, j, classe);
                const cls = (p ? COR[p] : (diag && i === j ? COR.diag : "bg-white")) + (celula && celula[0] === i && celula[1] === j ? " " + COR.sel : "");
                return <td key={j} className={"border-2 border-neutral-700 px-4 py-2 text-center font-mono text-lg cursor-pointer " + cls} onClick={() => onCell && onCell(i, j)}>
                  {x}{p && <div className="text-xs font-sans font-semibold uppercase">{p}</div>}
                </td>;
              })}
              {margens && <td className="border-2 border-blue-400 px-3 py-2 text-center font-mono bg-blue-50">{met.classes[i].linha}</td>}
            </tr>
          ))}
          {margens && <tr>
            <th className="border-2 border-red-300 px-3 py-2 bg-red-50 text-red-900 text-left">soma da coluna<br /><span className="font-normal text-sm">quantas vezes o modelo disse</span></th>
            {met.classes.map((c, j) => <td key={j} className="border-2 border-red-300 px-3 py-2 text-center font-mono bg-red-50">{c.coluna}</td>)}
            <td className="border-2 border-neutral-500 px-3 py-2 text-center font-mono bg-neutral-100">total {met.total}</td>
          </tr>}
        </tbody>
      </table>
    </div>
  );
}

// Tabela no estilo da Lista 2: "Predito" em cima, "Real" na lateral
function TabelaLista2({ M, classes }) {
  return (
    <table className="border-collapse text-base my-2">
      <tbody>
        <tr><td></td><td></td><td colSpan={classes.length} className="text-center font-bold pb-1">Predito</td></tr>
        <tr><td></td><td></td>{classes.map((c, j) => <td key={j} className="px-4 text-center font-bold">{c}</td>)}</tr>
        {M.map((row, i) => (
          <tr key={i}>
            {i === 0 && <td rowSpan={M.length} className="pr-3 font-bold align-middle">Real</td>}
            <td className="pr-3 font-bold">{classes[i]}</td>
            {row.map((x, j) => <td key={j} className="px-4 py-1 text-center font-mono">{x}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function frase(v, i, j) {
  const x = v.M[i][j], a = v.classes[i], b = v.classes[j];
  if (i === j) return `**${x}** casos eram **${a}** de verdade e o modelo disse **${b}**: acerto (está na diagonal).`;
  return `**${x}** casos eram **${a}** de verdade, mas o modelo disse **${b}**: erro ("era ${a}, virou ${b}").`;
}

function Explorador() {
  const [vi, setVi] = useState(0); const [c, setC] = useState(1); const [cel, setCel] = useState([1, 2]);
  const v = VERS[vi]; const m = v.met.classes[c];
  return (
    <div>
      <div className="flex flex-wrap gap-2 my-2">{VERS.map((x, i) => <button key={i} className={"px-3 py-1 rounded text-base " + (i === vi ? "bg-neutral-900 text-white" : "bg-neutral-200")} onClick={() => setVi(i)}>{x.nome}</button>)}</div>
      <div className="flex flex-wrap gap-2 my-2 items-center"><span className="text-base">Classe que estou avaliando:</span>
        {v.classes.map((x, i) => <button key={i} className={"px-3 py-1 rounded text-base " + (i === c ? "bg-blue-700 text-white" : "bg-blue-100")} onClick={() => setC(i)}>{x}</button>)}</div>
      <TabelaProva v={v} classe={c} celula={cel} onCell={(i, j) => setCel([i, j])} />
      <p className="text-base my-2 p-3 bg-blue-50 rounded"><b>Célula clicada:</b> <Rich text={frase(v, cel[0], cel[1])} /></p>
      <table className="text-base my-2 border-collapse">
        <tbody>
          <tr><td className={"px-3 py-1 " + COR.vp}><b>VP</b></td><td className="px-3">a interseção (linha {v.classes[c]} × coluna {v.classes[c]})</td><td className="px-3 font-mono">{m.vp}</td></tr>
          <tr><td className={"px-3 py-1 " + COR.fn}><b>FN</b></td><td className="px-3">o resto da <b>linha</b> {v.classes[c]}: era {v.classes[c]}, o modelo disse outra coisa</td><td className="px-3 font-mono">{m.fn}</td></tr>
          <tr><td className={"px-3 py-1 " + COR.fp}><b>FP</b></td><td className="px-3">o resto da <b>coluna</b> {v.classes[c]}: o modelo disse {v.classes[c]}, mas era outra coisa</td><td className="px-3 font-mono">{m.fp}</td></tr>
          <tr><td className={"px-3 py-1 " + COR.vn}><b>VN</b></td><td className="px-3">todo o resto (nem a linha nem a coluna de {v.classes[c]})</td><td className="px-3 font-mono">{m.vn}</td></tr>
        </tbody>
      </table>
      <p className="text-sm text-neutral-600">Conferência: VP + FN + FP + VN = {m.vp} + {m.fn} + {m.fp} + {m.vn} = {m.vp + m.fn + m.fp + m.vn} = total da tabela ({v.met.total}).</p>
    </div>
  );
}

const PDF = VERS[0], AT = PDF.met.classes[1], NO = PDF.met.classes[0];

function passos() { return [
  { title: "A mesma tabela, três desenhos diferentes", body: (<div>
    <p>O professor desenha a matriz de confusão de jeitos diferentes. Os números significam a mesma coisa, mas a posição dos rótulos muda. Antes de fazer qualquer conta, descubra <b>o que são as linhas</b> e <b>o que são as colunas</b>.</p>
    <div className="grid gap-6 my-3" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(17rem, 1fr))" }}>
      <div className="border border-neutral-300 rounded p-3 bg-white"><p className="font-semibold mb-1">1. Na prova (AV1 Parte 1, Q3)</p>
        <TabelaProva v={PDF} />
        <p className="text-base">O canto diz <code className="font-mono bg-neutral-100 px-1">Real \ Predito</code>. Leia como uma legenda: o que vem <b>antes</b> da barra (<b>Real</b>) nomeia as <b>linhas</b>, que descem pela esquerda; o que vem <b>depois</b> (<b>Predito</b>) nomeia as <b>colunas</b>, no topo.</p></div>
      <div className="border border-neutral-300 rounded p-3 bg-white"><p className="font-semibold mb-1">2. Na Lista 2 (Questão 7)</p>
        <TabelaLista2 M={L2Q7.M} classes={L2Q7.classes} />
        <p className="text-base">A palavra <b>Predito</b> fica em cima das colunas e <b>Real</b> fica ao lado das linhas. É o <b>mesmo</b> arranjo da prova: linhas = Real, colunas = Predito. P = positivo, N = negativo.</p></div>
      <div className="border border-neutral-300 rounded p-3 bg-white"><p className="font-semibold mb-1">3. No estilo da figura do slide 7 da Aula 05</p>
        <table className="border-collapse text-base my-3"><thead><tr><th className="border-2 border-neutral-700 px-3 py-2 text-left leading-tight">Predito \<br />Real</th>{PDF.classes.map((c, j) => <th key={j} className="border-2 border-neutral-700 px-3 py-2">{c}</th>)}</tr></thead>
          <tbody>{PDF.classes.map((c, i) => <tr key={i}><th className="border-2 border-neutral-700 px-3 py-2 text-left">{c}</th>{PDF.classes.map((_, j) => <td key={j} className="border-2 border-neutral-700 px-4 py-2 text-center font-mono text-lg">{PDF.M[j][i]}</td>)}</tr>)}</tbody></table>
        <p className="text-base">A figura do slide 7 põe a <b>predição nas linhas</b> e o <b>real nas colunas</b>: é a tabela <b>transposta</b>. Aqui os números da prova foram transpostos só para mostrar o efeito. Os outros slides (14, 21, 23, 30) e o sklearn usam linhas = Real.</p></div>
    </div>
    <Box kind="warn" title="Regra de ouro:">nunca suponha a orientação. Leia os rótulos e escreva, ao lado da tabela na prova, <b>"linhas = Real, colunas = Predito"</b>.</Box>
  </div>) },

  { title: "A regra: linha = o que era de verdade, coluna = o que o modelo disse", body: (<div>
    <p>Cada célula responde a uma pergunta: <b>"quantos casos eram X de verdade e o modelo disse Y?"</b>. A linha dá o X (a verdade) e a coluna dá o Y (a resposta do modelo).</p>
    <TabelaProva v={PDF} diag />
    <ul className="list-disc ml-6 my-2 space-y-1">
      <li><Rich text={frase(PDF, 0, 0)} /></li>
      <li><Rich text={frase(PDF, 1, 2)} /></li>
      <li><Rich text={frase(PDF, 2, 1)} /></li>
    </ul>
    <p>A <b>diagonal</b> (verde) é onde a linha e a coluna têm o mesmo nome: são os <b>acertos</b>. Fora da diagonal, cada célula é <b>um tipo específico de erro</b>, e a célula diz qual confusão aconteceu.</p>
    <h3 className="font-semibold mt-4 text-lg">E na tabela binária (P e N)?</h3>
    <TabelaLista2 M={L2Q7.M} classes={L2Q7.classes} />
    <p>Com a classe positiva P: <b>VP = {L2Q7.M[0][0]}</b> (era P, disse P), <b>FN = {L2Q7.M[0][1]}</b> (era P, disse N), <b>FP = {L2Q7.M[1][0]}</b> (era N, disse P), <b>VN = {L2Q7.M[1][1]}</b> (era N, disse N). Na linha P estão os {L2Q7.met.classes[0].linha} casos que eram positivos de verdade: o modelo achou só {L2Q7.M[0][0]}.</p>
  </div>) },

  { title: "Explorador: clique numa célula e escolha uma classe", body: (<div>
    <p>Clique em qualquer número para ver a frase que ele representa. Escolha uma classe para ver onde ficam o VP, o FN, o FP e o VN dela (o método <b>one-vs-rest</b> do slide 23 da Aula 05).</p>
    <Explorador />
  </div>) },

  { title: "Somas: a linha diz quantos existiam, a coluna diz quantos o modelo apontou", body: (<div>
    <TabelaProva v={PDF} margens diag />
    <ul className="list-disc ml-6 my-2 space-y-1">
      <li><b>Soma da linha</b> de uma classe = quantos casos daquela classe <b>existiam de verdade</b> (o <i>support</i>). Ex.: {PDF.met.classes.map((c) => c.classe + " = " + c.linha).join(", ")}.</li>
      <li><b>Soma da coluna</b> de uma classe = quantas vezes o modelo <b>disse</b> aquela classe. Ex.: {PDF.met.classes.map((c) => c.classe + " = " + c.coluna).join(", ")}.</li>
      <li><b>Total</b> = {PDF.met.total} casos. <b>Diagonal</b> = {PDF.M.map((r, i) => r[i]).join(" + ")} = {PDF.met.diag} acertos. Acurácia = {PDF.met.diag}/{PDF.met.total} ≈ {fdec(PDF.met.acc)}.</li>
    </ul>
    <Box kind="def" title="Para conferir a leitura:">se o enunciado disser quantos casos de cada classe havia no teste, esse número tem de bater com a <b>soma da linha</b>. Se bater com a soma da coluna, você leu a tabela trocada.</Box>
  </div>) },

  { title: "De onde sai cada número da precisão e do recall", body: (<div>
    <p>A <b>precisão</b> pergunta: "quando o modelo disse X, quantas vezes acertou?". Ela olha a <b>coluna</b> de X. O <b>recall</b> pergunta: "dos casos que eram X, quantos o modelo achou?". Ele olha a <b>linha</b> de X.</p>
    <TabelaProva v={PDF} classe={1} />
    <div className="font-mono text-base bg-neutral-100 border border-neutral-300 rounded p-3 my-2 whitespace-pre-wrap">{
`Precisão(Atenção) = VP / (VP + FP)  →  coluna Atenção = ${PDF.M.map((r) => r[1]).join(" + ")} = ${AT.coluna}
                  = ${AT.vp} / ${AT.coluna} = ${fstr(AT.prec)} ≈ ${fdec(AT.prec)}
Recall(Atenção)   = VP / (VP + FN)  →  linha Atenção  = ${PDF.M[1].join(" + ")} = ${AT.linha}
                  = ${AT.vp} / ${AT.linha} = ${fstr(AT.rec)} ≈ ${fdec(AT.rec)}
F1(Atenção)       = 2·P·R / (P + R) = ${fstr(AT.f1)} ≈ ${fdec(AT.f1)}`}</div>
    <p>Na Atenção as duas dão iguais, porque a linha e a coluna somam {AT.linha}. Na <b>Normal</b> elas diferem: precisão = {NO.vp}/{NO.coluna} ≈ {fdec(NO.prec)} (coluna) e recall = {NO.vp}/{NO.linha} ≈ {fdec(NO.rec)} (linha).</p>
    <Box kind="comp" title="Truque para lembrar:"><Comp />Precisão → <b>P</b>revisto → coluna. <b>R</b>ecall → <b>R</b>eal → linha.</Box>
  </div>) },

  { title: "O erro de ler a tabela trocada", body: (<div>
    <p>Se você ler as linhas como "o que o modelo disse", a precisão vira o recall e o recall vira a precisão. A tabela mostra o que sairia de errado, nas três versões da prova.</p>
    <div className="overflow-x-auto"><table className="border-collapse text-base my-2">
      <thead><tr className="bg-neutral-100">{["Versão", "Classe", "Precisão certa", "Recall certo", "Precisão lendo trocado", "Recall lendo trocado", "Muda?"].map((h, i) => <th key={i} className="border border-neutral-300 px-3 py-1 text-left">{h}</th>)}</tr></thead>
      <tbody>{VERS.flatMap((v) => v.met.classes.map((c, i) => {
        const muda = !same(c.prec, c.prec_trocada);
        return <tr key={v.id + i} className={i === 1 ? "bg-amber-50" : ""}>
          <td className="border border-neutral-300 px-3 py-1">{i === 0 ? v.nome : ""}</td><td className="border border-neutral-300 px-3 py-1">{c.classe}</td>
          <td className="border border-neutral-300 px-3 py-1 font-mono">{fstr(c.prec)} ≈ {fdec(c.prec)}</td><td className="border border-neutral-300 px-3 py-1 font-mono">{fstr(c.rec)} ≈ {fdec(c.rec)}</td>
          <td className="border border-neutral-300 px-3 py-1 font-mono text-red-700">{fstr(c.prec_trocada)} ≈ {fdec(c.prec_trocada)}</td><td className="border border-neutral-300 px-3 py-1 font-mono text-red-700">{fstr(c.rec_trocada)} ≈ {fdec(c.rec_trocada)}</td>
          <td className="border border-neutral-300 px-3 py-1">{muda ? "sim" : "não"}</td></tr>; }))}</tbody></table></div>
    <Box kind="warn" title="Por que a troca passa despercebida:">nas três versões, a <b>classe do meio</b> (Atenção, Risco leve, Atraso leve), justamente a que o item (a) pergunta, tem a soma da linha igual à soma da coluna. Para ela, ler trocado dá a mesma resposta. O erro aparece quando você compara com as outras classes (também pedido no item a) e nos itens (b), (c) e (d).</Box>
  </div>) },

  { title: "Mini-treino de leitura", body: <TreinoMatriz /> },

  { title: "Checklist antes de calcular na prova", body: (<div>
    <ol className="list-decimal ml-6 space-y-2 text-base">
      <li><b>Leia o canto ou os rótulos</b> e escreva ao lado da tabela: "linhas = Real, colunas = Predito" (ou o contrário, se for o caso).</li>
      <li><b>Some as linhas</b>: cada soma é quantos casos daquela classe existiam. Se o enunciado der esses números, confira.</li>
      <li><b>Circule a diagonal</b>: são os acertos. A soma dela dividida pelo total é a acurácia.</li>
      <li><b>Para a classe pedida, escreva VP, FP (resto da coluna) e FN (resto da linha) antes de dividir</b>, e depois escreva a fórmula com os números. É isso que o professor quer ver demonstrado.</li>
    </ol>
    <Box kind="comp" title="Observação:"><Comp />o checklist é uma recomendação de estudo, não está nos slides.</Box>
  </div>) },
]; }

function TreinoMatriz() {
  const A = VERS[1], B = VERS[2];
  const perguntas = [
    { tipo: "cel", v: 0, i: 1, j: 2, texto: `(${PDF.nome}) Clique na célula com os casos que eram **Atenção** de verdade e o modelo disse **Alagamento**.`, explica: `É a linha Atenção (verdade) e a coluna Alagamento (o que o modelo disse): ${PDF.M[1][2]}.` },
    { tipo: "num", valor: PDF.met.classes[2].linha, texto: `(${PDF.nome}) Quantos casos eram **Alagamento** de verdade?`, explica: `Soma da linha Alagamento: ${PDF.M[2].join(" + ")} = ${PDF.met.classes[2].linha}.` },
    { tipo: "num", valor: PDF.met.classes[0].fp, texto: `(${PDF.nome}) Quanto vale o **FP** da classe Normal?`, explica: `Resto da coluna Normal (o modelo disse Normal, mas não era): ${PDF.M.map((r) => r[0]).filter((_, i) => i !== 0).join(" + ")} = ${PDF.met.classes[0].fp}.` },
    { tipo: "num", valor: A.met.classes[1].fn, texto: `(${A.nome}) Quanto vale o **FN** da classe Risco leve?`, explica: `Resto da linha Risco leve (era Risco leve, o modelo disse outra coisa): ${A.M[1].filter((_, j) => j !== 1).join(" + ")} = ${A.met.classes[1].fn}.` },
    { tipo: "num", valor: A.met.classes[2].coluna, texto: `(${A.nome}) Quantas vezes o modelo **disse** Risco alto?`, explica: `Soma da coluna Risco alto: ${A.M.map((r) => r[2]).join(" + ")} = ${A.met.classes[2].coluna}.` },
    { tipo: "cel", v: 2, i: 2, j: 2, texto: `(${B.nome}) Clique no **VP** da classe Atraso grave.`, explica: `O VP fica na interseção da linha e da coluna Atraso grave: ${B.M[2][2]}.` },
    { tipo: "num", valor: B.met.classes[1].prec.n / B.met.classes[1].prec.d, tol: 0.0005, texto: `(${B.nome}) Qual é a **precisão** de Atraso leve? (fração ou decimal)`, explica: `Coluna Atraso leve: ${B.M.map((r) => r[1]).join(" + ")} = ${B.met.classes[1].coluna}; precisão = ${B.met.classes[1].vp}/${B.met.classes[1].coluna} = ${fstr(B.met.classes[1].prec)} ≈ ${fdec(B.met.classes[1].prec)}.` },
    { tipo: "num", valor: L2Q7.met.classes[0].rec.n / L2Q7.met.classes[0].rec.d, tol: 0.0005, texto: `(Lista 2, Questão 7) Qual é o **recall** da classe P? (fração ou decimal)`, explica: `Linha P (os positivos de verdade): ${L2Q7.M[0].join(" + ")} = ${L2Q7.met.classes[0].linha}; recall = ${L2Q7.M[0][0]}/${L2Q7.met.classes[0].linha} = ${fstr(L2Q7.met.classes[0].rec)}. A acurácia é ${fdec(L2Q7.met.acc)} e esconde isso.` },
  ];
  return <Treino perguntas={perguntas} render={(p, i, r, set) => p.tipo === "num" ? <NumInput p={p} onAnswer={set} />
    : <TabelaProva v={VERS[p.v]} celula={null} onCell={(a, b) => set({ ok: a === p.i && b === p.j })} />} />;
}

function App() {
  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-1">Como ler a matriz de confusão do professor</h1>
      <p className="text-lg text-neutral-600 mb-4">AV1 Parte 1 · Questão 3 · Aula 05. Antes de calcular precisão ou recall, é preciso saber o que cada linha e cada coluna significam.</p>
      <Box kind="blue" title="Fontes:">as matrizes são as das três versões da prova (Av1.1 e as fotos das versões A e B) e a da Questão 7 da Lista 2. As contas foram feitas em Python com frações exatas, e a página confere, ao abrir, que o JavaScript chega aos mesmos números.</Box>
      <Stepper steps={passos()} />
    </div>
  );
}
ReactDOM.createRoot(document.getElementById("root")).render(<App />);

