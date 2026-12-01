import json
from metrics import *
js=json.load(open("js_out.json"))
mats={"s23":[[8,2,0],[2,9,1],[0,1,7]],"pdf":Q3["pdf"]["M"],"A":Q3["A"]["M"],"B":Q3["B"]["M"],"bin":[[40,10],[20,30]],"rain":[[40,15],[10,35]],"imb":[[679,0],[21,0]]}
def num(x): return None if x is None else float(x)
bad=0
for k,M in mats.items():
    r=js[k]; cs=allcls(M)
    py=dict(acc=num(acc(M)),macroP=num(macro(M,"P")),macroR=num(macro(M,"R")),macroF1=num(macro(M,"F1")),wP=num(weighted(M,"P")),wR=num(weighted(M,"R")),wF1=num(weighted(M,"F1")))
    for key,v in py.items():
        j=r[key]
        if (v is None)!=(j is None) or (v is not None and abs(v-j)>1e-12): print("DIF",k,key,v,j); bad+=1
    for i,c in enumerate(cs):
        for jj,key in enumerate(["P","R","S","F1"]):
            v=num(c[key]); j=r["cls"][i][jj]
            if (v is None)!=(j is None) or (v is not None and abs(v-j)>1e-12): print("DIF",k,i,key,v,j); bad+=1
print("diferencas:",bad)
