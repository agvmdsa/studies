import pathlib
V=pathlib.Path("/tmp/verify")
lib=(V/"knn_lib.jsx").read_text()
for tag,page in [("conceito","page_conceito.jsx"),("calculo","page_calculo.jsx")]:
    p=(V/page).read_text().rstrip().split("\n")
    # remove a última linha (ReactDOM.createRoot ...) e a função App que a usa continua válida
    assert p[-1].startswith("ReactDOM.createRoot"); p=p[:-1]
    code=lib.replace("const { useState, useMemo, createContext, useContext } = React;","const { useState, useMemo, createContext, useContext } = React;")+"\n"+"\n".join(p)
    ctx = "Ctx" if tag=="calculo" else "null"
    code += f"""
export {{ LESSON, DATASETS, rankNeighbors, voteK, fitScaler, transform, App }};
export const CTX = {ctx};
"""
    (V/f"h_{tag}.jsx").write_text(code)
