from fractions import Fraction as F
import statistics as st, math, itertools

print("== Q1 ==")
for nome,v in [("holdout rep",[96,79,86,71,92]),("kfold",[85,87,83,86,84])]:
    print(nome,"media",st.mean(v),"amplitude",max(v)-min(v),"desvio amostral",round(st.stdev(v),2),"populacional",round(st.pstdev(v),2))

print("== Q3 ==")
M=[[11,5,0],[2,9,8],[0,5,11]]
n=sum(map(sum,M)); print("total",n,"diag",sum(M[i][i] for i in range(3)))
def stats(M):
    k=len(M); n=sum(map(sum,M)); out=[]
    for i in range(k):
        vp=M[i][i]; fp=sum(M[r][i] for r in range(k))-vp; fn=sum(M[i])-vp
        p=F(vp,vp+fp) if vp+fp else None; r=F(vp,vp+fn) if vp+fn else None
        f=(2*p*r/(p+r) if p is not None and r is not None and p+r else None)
        out.append((vp,fp,fn,p,r,f,sum(M[i])))
    return out
for name,s in zip(["Normal","Atencao","Alagamento"],stats(M)):
    print(name,"VP,FP,FN",s[:3],"P",s[3] and float(s[3]),"R",s[4] and float(s[4]),"F1",s[5] and float(s[5]),"support",s[6])
s=stats(M)
print("acc",float(F(sum(M[i][i] for i in range(3)),n)))
print("macro P",float(sum(x[3] for x in s)/3),"macro R",float(sum(x[4] for x in s)/3),"macro F1",float(sum(x[5] for x in s)/3))
