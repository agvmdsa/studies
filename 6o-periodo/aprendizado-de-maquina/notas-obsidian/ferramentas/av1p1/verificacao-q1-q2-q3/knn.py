import math, statistics as st, json
from fractions import Fraction as F
J=[("j1",50,1.60,"Jóquei"),("j2",53,1.65,"Jóquei"),("j3",60,1.58,"Jóquei"),("j4",62,1.62,"Jóquei"),
   ("h1",91,1.75,"Halterofilista"),("h2",102,1.85,"Halterofilista"),("h3",105,1.82,"Halterofilista"),("h4",103,1.77,"Halterofilista"),("h5",87,1.73,"Halterofilista")]
x=(70,1.63)
def d(a,b): return math.sqrt(sum((p-q)**2 for p,q in zip(a,b)))
print("== jóquei cru ==")
raw=sorted([(d(x,(p,h)),n,c) for n,p,h,c in J])
for r in raw: print(f"{r[1]} {r[0]:.4f} {r[2]}")
for k in (1,3,5,7):
    v=[c for _,_,c in raw[:k]]; print("k",k,{c:v.count(c) for c in set(v)})
print("== jóquei padronizado (ddof=0 sobre treino) ==")
ps=[p for _,p,_,_ in J]; hs=[h for _,_,h,_ in J]
mp,sp=st.mean(ps),st.pstdev(ps); mh,sh=st.mean(hs),st.pstdev(hs)
print("peso media",round(mp,4),"dp",round(sp,4),"altura media",round(mh,4),"dp",round(sh,4))
z=lambda p,h:((p-mp)/sp,(h-mh)/sh)
zx=z(*x); print("x padronizado",[round(t,4) for t in zx])
sc=sorted([(d(zx,z(p,h)),n,c) for n,p,h,c in J])
for r in sc: print(f"{r[1]} {r[0]:.4f} {r[2]}")
for k in (1,3,5):
    v=[c for _,_,c in sc[:k]]; print("k",k,{c:v.count(c) for c in set(v)})
print("contribuição altura cru j2:", (1.63-1.65)**2, "peso:",(70-53)**2, "fração altura", (0.02**2)/(17**2+0.02**2))
print("== clientes ==")
C=[("George",35,35,3,0),("Paulo",22,50,2,1),("Raquel",63,200,1,0),("Pedro",59,170,1,1),("Ana",25,40,4,0)]
j=(37,50,2)
cr=sorted([(d(j,c[1:4]),c[0],c[4]) for c in C])
for r in cr: print(f"{r[1]} {r[0]:.4f} y={r[2]}")
for k in (1,3,5):
    v=[y for _,_,y in cr[:k]]; print("k",k,{c:v.count(c) for c in set(v)}, "->",max(set(v),key=v.count))
cols=list(zip(*[c[1:4] for c in C])); ms=[st.mean(c) for c in cols]; ss=[st.pstdev(c) for c in cols]
print("medias",[round(m,4) for m in ms],"dp",[round(s,4) for s in ss])
zz=lambda r:[(a-m)/s for a,m,s in zip(r,ms,ss)]
zj=zz(j); print("joao z",[round(t,4) for t in zj])
for c in C: print(c[0],[round(t,4) for t in zz(c[1:4])])
cs=sorted([(d(zj,zz(c[1:4])),c[0],c[4]) for c in C])
for r in cs: print(f"{r[1]} {r[0]:.4f} y={r[2]}")
for k in (1,3,5):
    v=[y for _,_,y in cs[:k]]; print("k",k,{c:v.count(c) for c in set(v)},"->",max(set(v),key=v.count))
print("slide: Raquel", math.sqrt(26**2+150**2+1), "slide diz 152.2247; Pedro",math.sqrt(22**2+120**2+1),"slide diz 121.995")
print("sample std (ddof=1) joao z como contraste:",[round((a-m)/st.stdev(c),4) for a,m,c in zip(j,ms,cols)])
