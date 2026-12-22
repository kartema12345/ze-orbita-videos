import json,subprocess,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro('/home/claude/tts/kokoro-v1.0.onnx','/home/claude/tts/voices-v1.0.bin')
SR=44100;FPS=24
L=[('z','Nina! Sumiu todo mundo!',.2),
('n','Todos os humanos do planeta, Zé. Só sobrou você.',.25),
('z','Então a pizza é toda minha!',.25),
('n','Aproveita. Sem ninguém cuidando, a luz acabaria em poucos dias.',.2),
('z','Ei! Quem apagou?',.25),
('n','Ninguém. Esse é o problema.',.3),
('n','Sem luz, as bombas param. O metrô de Nova York alagaria em uns dois dias.',.25),
('z','Avisa antes de eu descer!',.3),
('n','Em uma semana, acabaria o diesel que ajuda a resfriar as usinas nucleares.',.25),
('n','Sem isso, muitos reatores poderiam derreter.',.2),
('z','Corre, Nina!',.35),
('n','Um ano depois, nas cidades frias, até as baratas congelariam.',.25),
('z','Enfim, uma notícia boa!',.3),
('n','Em uns vinte anos, ruas afundariam e o mato tomaria conta.',.25),
('z','Minha rua virou salada!',.3),
('n','Em trezentos anos, a maioria das pontes já teria caído.',.25),
('z','Eu tô em cima de uma!',.45),
('n','Mas olha que lindo. Em quinhentos anos, a cidade seria uma floresta.',.3),
('z','E ninguém ia lembrar da gente?',.25),
('n','Ia ter prova, sim. As pegadas na Lua podem durar dezenas de milhares de anos.',.4),
('z','Olha o meu pezão!|Ó, segue o Zé, vai!|Sozinho eu não me viro!',.35),
('z','E você?|Sozinho no mundo, ia morar onde?|Fala aí!',1.1)]
# frases com | sao gravadas separadas, cada uma com ritmo proprio, para o convite soar falado
SP={'Olha o meu pezão!':(1.08,.24),'Ó, segue o Zé, vai!':(1.0,.16),'Sozinho eu não me viro!':(1.08,0),'E você?':(1.0,.2),'Sozinho no mundo, ia morar onde?':(1.08,.24),'Fala aí!':(1.0,0)}
F={'z':'asetrate=24000*1.07,aresample=44100,atempo=0.97','n':'aresample=44100,highpass=f=180,lowpass=f=7500,aecho=0.8:0.5:14:0.22'}
out=[];t=.15;out.append(np.zeros(int(SR*.15)));info=[]
for i,(w,x,g) in enumerate(L):
    if '|' in x:
        ps=[]
        for q in x.split('|'):
            y,sr=k.create(q,voice='pm_alex',speed=SP[q][0],lang='pt-br');ix=np.where(abs(y)>.01)[0];y=y[max(0,ix[0]-300):ix[-1]+900];ps+=[y/abs(y).max(),np.zeros(int(sr*SP[q][1]))]
        a=np.concatenate(ps);x=x.replace('|',' ')
    else:a,sr=k.create(x,voice='pm_alex' if w=='z' else 'pf_dora',speed=1.02 if w=='z' else .98,lang='pt-br')
    sf.write('v5/t.wav',a,sr);subprocess.run(['ffmpeg','-y','-v','error','-i','v5/t.wav','-af',F[w],'-ar','44100','-ac','1','v5/l.wav'],check=True)
    b,_=sf.read('v5/l.wav');b=b/abs(b).max()*.85
    info.append(dict(w=w,x=x,t=t,d=len(b)/SR));p=np.zeros(int(SR*(g+.1)));out+=[b,p];t+=(len(b)+len(p))/SR
v=np.concatenate(out);n=int(np.ceil(len(v)/SR*FPS));env=[]
for f in range(n):
    s=v[int(f/FPS*SR):int((f+1)/FPS*SR)];env.append(float(np.sqrt((s**2).mean())) if len(s) else 0)
m=np.percentile([e for e in env if e>.01],90);env=[round(min(1,e/m),3) for e in env]
sf.write('v5/voz.wav',v,SR);json.dump(dict(lines=info,env=env,frames=n,fps=FPS),open('v5/t.json','w'),ensure_ascii=False)
print(n/FPS);[print(i,round(r['t'],2),round(r['d'],2),r['x']) for i,r in enumerate(info)]
