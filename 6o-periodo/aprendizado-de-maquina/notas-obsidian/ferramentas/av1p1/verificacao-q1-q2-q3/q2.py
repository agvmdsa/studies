from fractions import Fraction as F
from itertools import combinations
D=[("Alto","Forte","Não"),("Alto","Fraca","Sim"),("Médio","Forte","Sim"),("Médio","Fraca","Sim"),("Baixo","Forte","Não"),("Baixo","Fraca","Sim")]
def gini(rows):
    n=len(rows); 
    return 1-sum(F(sum(1 for r in rows if r[2]==c),n)**2 for c in {r[2] for r in rows})
def wg(groups):
    n=sum(len(g) for g in groups); return sum(F(len(g),n)*gini(g) for g in groups)
print("raiz",gini(D),float(gini(D)))
for idx,nome in [(0,"Nivel"),(1,"Chuva")]:
    vals=sorted({r[idx] for r in D}); gs=[[r for r in D if r[idx]==v] for v in vals]
    print(nome,{v:str(gini(g)) for v,g in zip(vals,gs)},"ponderado",wg(gs),float(wg(gs)))
forte=[r for r in D if r[1]=="Forte"]; print("Chuva Forte",gini(forte),[r[0]+":"+r[2] for r in forte])
# multiway Nivel in Forte
gs=[[r for r in forte if r[0]==v] for v in ["Alto","Médio","Baixo"]]; print("multi Forte por Nivel ponderado",wg(gs))
# binary options on Forte
for sub in [{"Alto"},{"Médio"},{"Baixo"}]:
    a=[r for r in forte if r[0] in sub]; b=[r for r in forte if r[0] not in sub]
    print("binaria",sub,"ponderado",wg([a,b]),float(wg([a,b])))
print("multiway: nos=6 folhas=4 | binaria (Medio vs resto): nos=5 folhas=3")
# afirmacao IV: profundidade 1 = so Chuva; Forte vira folha por maioria
maj="Não" if sum(r[2]=="Não" for r in forte)>len(forte)/2 else "Sim"
err=[r for r in D if r[1]=="Forte" and r[2]!=maj]; print("IV: Forte->",maj,"erros",err)
opts={"A":"FFVF","B":"VFVF","C":"FVVV","D":"VVFV","E":"FVVF"}
for nome,seq in [("multiway","FVVF"),("binaria","VVVF")]:
    print(nome,seq,[k for k,v in opts.items() if v==seq] or "nenhuma alternativa")
