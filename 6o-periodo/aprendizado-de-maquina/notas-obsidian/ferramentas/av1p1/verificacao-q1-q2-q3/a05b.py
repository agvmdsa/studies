from fractions import Fraction as F
def stats(M):
    k=len(M);n=sum(map(sum,M));S=[sum(r) for r in M];P=[];R=[];Fs=[]
    for i in range(k):
        vp=M[i][i];fp=sum(M[r][i] for r in range(k))-vp;fn=S[i]-vp
        p=F(vp,vp+fp);r=F(vp,vp+fn);P.append(p);R.append(r);Fs.append(2*p*r/(p+r))
    acc=F(sum(M[i][i] for i in range(k)),n)
    print("acc",acc,float(acc),"P",[str(x) for x in P],"R",[str(x) for x in R])
    print("macro P",float(sum(P)/k),"macro R",float(sum(R)/k),"macro F1",float(sum(Fs)/k),"wP",float(sum(p*s for p,s in zip(P,S))/n),"wR",float(sum(r*s for r,s in zip(R,S))/n))
stats([[10,0,0],[0,9,1],[0,0,10]])
stats([[19,0,0],[0,22,0],[0,1,12]])
