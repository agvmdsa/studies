from fractions import Fraction as F
import math
def cm(real,pred,labels):
    return [[sum(1 for r,p in zip(real,pred) if r==a and p==b) for b in labels] for a in labels]
def show(M,labels):
    n=sum(map(sum,M)); k=len(M); out={}
    print("matriz",M,"n",n,"acertos",sum(M[i][i] for i in range(k)),"acc",F(sum(M[i][i] for i in range(k)),n),float(F(sum(M[i][i] for i in range(k)),n)))
    P=[];R=[];Fs=[];S=[]
    for i,l in enumerate(labels):
        vp=M[i][i];fp=sum(M[r][i] for r in range(k))-vp;fn=sum(M[i])-vp;vn=n-vp-fp-fn
        p=F(vp,vp+fp) if vp+fp else None; r=F(vp,vp+fn) if vp+fn else None
        f=2*p*r/(p+r) if p is not None and r is not None and p+r else None
        sp=F(vn,vn+fp) if vn+fp else None
        print(l,"VP",vp,"FP",fp,"FN",fn,"VN",vn,"P",p,float(p) if p is not None else None,"R",r,float(r) if r is not None else None,"Esp",sp,float(sp) if sp is not None else None,"F1",float(f) if f is not None else None,"sup",sum(M[i]))
        P.append(p);R.append(r);Fs.append(f);S.append(sum(M[i]))
    mac=lambda v: float(sum(v)/len(v)); wei=lambda v: float(sum(a*s for a,s in zip(v,S))/n)
    print("macro P",mac(P),"R",mac(R),"F1",mac(Fs),"| weighted P",wei(P),"R",wei(R),"F1",wei(Fs),"| micro = acc")
print("--slide11 ex1");R="N N F N F F N N F F".split();Pp="N F F N N F N N F N".split();show(cm(R,Pp,["N","F"]),["N","F"])
print("--slide11 ex2");R="A A B B C C C A B C".split();Pp="A B B C C B A A B C".split();show(cm(R,Pp,["A","B","C"]),["A","B","C"])
print("--slide14");show([[40,10],[20,30]],["Pos","Neg"])
print("--slide15 desbalanceado", F(679,700), float(F(679,700)))
print("--slide21");show([[40,15],[10,35]],["Choveu","Não"])
print("--slide23");show([[8,2,0],[2,9,1],[0,1,7]],["A","B","C"])
print("--slide27")
real="S S N S N N N S S N".split();pred="S N N S S N N N S N".split();show(cm(real,pred,["S","N"]),["S","N"])
print("--slide28")
real="Ma Ba La Ma La Ba Ma La Ba Ma La Ba".split();pred="Ma Ba Ba La La Ma Ma Ba Ba Ma La La".split();show(cm(real,pred,["Ma","Ba","La"]),["Ma","Ba","La"])
print("--slide29 animais")
tr=[((1.0,2),"Sol"),((1.5,8),"Soc"),((0.8,1),"Sol"),((1.7,9),"Soc"),((2.0,10),"Ale"),((1.6,9),"Soc")]
te=[((1.9,10),"Ale"),((1.4,8),"Soc"),((1.0,2),"Sol")]
pr=[]
for x,t in te:
    ds=sorted([(math.dist(x,a),c) for a,c in tr]); print(x,t,[(round(d,4),c) for d,c in ds]);
    for k in (1,3,5):
        v=[c for _,c in ds[:k]]; print("  k",k,{c:v.count(c) for c in set(v)})
    v=[c for _,c in ds[:3]]; pr.append(max(set(v),key=v.count))
print("pred k=3",pr)
M=cm([t for _,t in te],pr,["Sol","Soc","Ale"]);show(M,["Sol","Soc","Ale"])
print("--entropia/gini spam slide 26 (10 ex: 5/5)")
H=lambda *c: -sum(F(a,sum(c)) and float(F(a,sum(c)))*math.log2(float(F(a,sum(c)))) for a in c if a)
print("H(5,5)",H(5,5),"H(2,4)",H(2,4),"H(5,1)",H(5,1))
