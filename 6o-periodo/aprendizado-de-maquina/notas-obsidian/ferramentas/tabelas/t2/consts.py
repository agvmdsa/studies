# Constantes das duas lições, em frações exatas. Gera consts.json (embutido no JS, que recalcula e confere).
from fractions import Fraction as F
import json, math
def frs(x): x=F(x); return [x.numerator, x.denominator]
def gini(cs):
    n=sum(cs); return 1-sum(F(c,n)**2 for c in cs) if n else F(0)

ARV = {
 'pdf': dict(nome='Versão do PDF (alagamento)', attrs=['Nível do Rio','Chuva Recente'], alvo='Emitir Alerta?',
   rows=[['Alto','Forte','Não'],['Alto','Fraca','Sim'],['Médio','Forte','Sim'],['Médio','Fraca','Sim'],['Baixo','Forte','Não'],['Baixo','Fraca','Sim']]),
 'A': dict(nome='Versão A (oferta promocional)', attrs=['Faixa Etária','Engajamento'], alvo='Enviar Oferta?',
   rows=[['Jovem','Alto','Sim'],['Jovem','Baixo','Sim'],['Adulto','Alto','Não'],['Adulto','Baixo','Sim'],['Idoso','Alto','Não'],['Idoso','Baixo','Sim']]),
 'B': dict(nome='Versão B (entrega prioritária)', attrs=['Localização','Valor'], alvo='Prioritária?',
   rows=[['Próxima','Alto','Sim'],['Próxima','Baixo','Sim'],['Média','Alto','Sim'],['Média','Baixo','Não'],['Distante','Alto','Sim'],['Distante','Baixo','Não']]),
}
out={'arv':{}, 'val':{}}
for k,d in ARV.items():
    rows=d['rows']; n=len(rows); cls=['Sim','Não']
    raiz=[sum(r[-1]==c for r in rows) for c in cls]
    res={'raiz':raiz,'giniRaiz':frs(gini(raiz)),'attrs':[]}
    for i,a in enumerate(d['attrs']):
        vals=[]; 
        for r in rows:
            if r[i] not in vals: vals.append(r[i])
        ramos=[]; pond=F(0); simples=F(0)
        for v in vals:
            cs=[sum(1 for r in rows if r[i]==v and r[-1]==c) for c in cls]
            g=gini(cs); pond+=F(sum(cs),n)*g; simples+=g/len(vals)
            ramos.append({'valor':v,'cont':cs,'gini':frs(g)})
        res['attrs'].append({'nome':a,'ramos':ramos,'pond':frs(pond),'simples':frs(simples)})
    best=min(range(2),key=lambda i:F(*res['attrs'][i]['pond']))
    res['melhor']=best
    # erro: contar valores do atributo em vez das classes
    other=1-best
    vcount=[sum(1 for r in rows if r[best]==v) for v in [x['valor'] for x in res['attrs'][best]['ramos']]]
    res['erroContarAtributo']={'cont':vcount,'gini':frs(gini(vcount))}
    out['arv'][k]=res
# exemplo de pesos diferentes: Lista 3 Q10 (parque), atributo Clima
parque=[('Ensolarado','Não'),('Ensolarado','Não'),('Nublado','Sim'),('Chuvoso','Sim'),('Chuvoso','Sim'),('Chuvoso','Não'),('Nublado','Sim'),('Ensolarado','Não'),('Ensolarado','Sim'),('Chuvoso','Não')]
pr=[]; pond=F(0); simp=F(0); vals=['Ensolarado','Nublado','Chuvoso']
for v in vals:
    cs=[sum(1 for a,b in parque if a==v and b==c) for c in ['Sim','Não']]; g=gini(cs)
    pond+=F(sum(cs),len(parque))*g; simp+=g/3; pr.append({'valor':v,'cont':cs,'gini':frs(g)})
out['parque']={'ramos':pr,'pond':frs(pond),'simples':frs(simp),'raiz':[6,4] if False else [sum(b=='Sim' for _,b in parque),sum(b=='Não' for _,b in parque)]}
out['parque']['giniRaiz']=frs(gini(out['parque']['raiz']))

VAL={'pdf':dict(n=30,unico=96,rep=[96,79,86,71,92],kf=[85,87,83,86,84],loo=85,tema='previsão de eventos raros de alagamento',reg='registros históricos',um='registro'),
     'A':dict(n=50,unico=94,rep=[94,76,83,68,89],kf=[82,84,80,83,81],loo=82,tema='previsão de churn de clientes',reg='clientes',um='cliente'),
     'B':dict(n=45,unico=95,rep=[95,77,84,69,90],kf=[84,86,82,85,83],loo=84,tema='detectar pedidos fraudulentos',reg='pedidos',um='pedido')}
for k,d in VAL.items():
    n=d['n']; teste=F(3*n,10); 
    r={'teste':frs(teste),'testeInt':math.ceil(teste),'treinoInt':n-math.ceil(teste),'fold':frs(F(n,5))}
    for nome in ['rep','kf']:
        x=d[nome]; m=F(sum(x),len(x)); sq=sum((F(v)-m)**2 for v in x)
        r[nome]={'media':frs(m),'amp':max(x)-min(x),'sq':frs(sq),'s2':frs(sq/(len(x)-1)),'sigma2':frs(sq/len(x)),
                 's':round(math.sqrt(sq/(len(x)-1)),4),'sigma':round(math.sqrt(sq/len(x)),4)}
    todos=d['rep']+d['kf']+[d['loo']]
    r['mediaOutros']=frs(F(sum(d['rep']+d['kf']),10))
    r['unicoIgualPrimeiraRep']= d['unico']==d['rep'][0]
    out['val'][k]={**d,**r}
json.dump(out,open('/tmp/tabelas-work/t2/consts.json','w'),ensure_ascii=False)
for k in out['arv']: a=out['arv'][k]; print(k,'raiz',a['raiz'],a['giniRaiz'],[(x['nome'],x['pond']) for x in a['attrs']],'melhor',a['melhor'],'erroAttr',a['erroContarAtributo'])
print('parque',out['parque'])
for k,v in out['val'].items(): print(k,'teste',v['teste'],v['testeInt'],'fold',v['fold'],'rep',v['rep'],'kf',v['kf'])
