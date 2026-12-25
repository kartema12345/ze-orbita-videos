import json,subprocess,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro('/home/claude/tts/kokoro-v1.0.onnx','/home/claude/tts/voices-v1.0.bin')
SR=44100;FPS=24
L=[('z','Nina! A água grudou na minha cara!',.12),
('n','Claro, Zé! No espaço ela não cai! Ela gruda!',.12),
('z','Vou balançar, que sai!|Eita! Grudou mais!',.12),
('n','Para! Isso é perigoso! Em 2013, entrou água no capacete de um astronauta!',.13),
('z','No capacete?!',.12),
('n','Um litro e meio! Tampou olho, ouvido e nariz! Ele voltou tateando o cabo!',.13),
('z','Tá, então cadê o chuveiro?',.12),
('n','Não tem! Na estação, é paninho úmido e xampu que nem precisa enxaguar!',.13),
('z','E nunca teve chuveiro?!',.12),
('n','Teve, nos anos setenta! Um tubo fechado, com uns três litros de água!',.13),
('z','Três litros?!|Eu gasto isso lavando a orelha!',.12),
('n','E demorava mais de duas horas! Tinha que aspirar gota por gota!',.13),
('z','Ah, não! Eu vou chorar!',.12),
('n','Nem pensa! A lágrima também não cai! Vira uma bola, passa pelo nariz e entra no outro olho!',.13),
('z','Então eu vou tomar banho lá fora!',.12),
('n','Lá fora a água ferve na hora! E depois vira gelo!',.13),
('z','Ferve e congela?! Decide, água!',.12),
('n','E o pior: essa água que você tá bebendo já foi suor... e xixi!',.14),
('z','Xixi de quem?!',.12),
('n','De todo mundo! A estação recicla quase tudo! E ela sai mais limpa que a água da Terra!',.13),
('z','Ufa!|Ó, me segue aí, vai, que eu ainda tô com sabão!|E você?|Ficava quantos dias sem banho?',.1)]
SP={'Vou balançar, que sai!':(1.06,.15),'Eita! Grudou mais!':(1.1,0),'Três litros?!':(1.03,.14),'Eu gasto isso lavando a orelha!':(1.08,0),'Ufa!':(1.05,.08),'Ó, me segue aí, vai, que eu ainda tô com sabão!':(1.13,.1),'E você?':(1.05,.07),'Ficava quantos dias sem banho?':(1.1,0)}
Y=lambda x:x.replace('2013','dois mil e treze')
F={'v':'asetrate=24000*0.77,aresample=44100,atempo=1.3,bass=g=4:f=140,aecho=0.8:0.6:22:0.2','s':'anull','z':'asetrate=24000*1.07,aresample=44100,atempo=0.97','n':'aresample=44100,highpass=f=180,lowpass=f=7500,aecho=0.8:0.5:14:0.22'}
EV=[];out=[];t=.15;out.append(np.zeros(int(SR*.15)));info=[]
for i,(w,x,g) in enumerate(L):
    if '|' in x:
        ps=[]
        for q in x.split('|'):
            y,sr=k.create(Y(q),voice='pm_alex',speed=SP[q][0],lang='pt-br');ix=np.where(abs(y)>.01)[0];y=y[max(0,ix[0]-300):ix[-1]+900];ps+=[y/abs(y).max(),np.zeros(int(sr*SP[q][1]))]
        a=np.concatenate(ps);x=x.replace('|',' ')
    else:a,sr=k.create(Y(x),voice='pm_alex' if w!='n' else 'pf_dora',speed=1.04 if w!='n' else 1.09,lang='pt-br')
    sf.write('v21/t.wav',a,sr);subprocess.run(['ffmpeg','-y','-v','error','-i','v21/t.wav','-af',F[w],'-ar','44100','-ac','1','v21/l.wav'],check=True)
    b,_=sf.read('v21/l.wav');b=b/abs(b).max()*.85;E0=b
    if w=='s':b=b*0
    info.append(dict(w=w,x=x,t=t,d=len(b)/SR));p=np.zeros(int(SR*(g+.1)));out+=[b,p];EV.append((t,E0));t+=(len(b)+len(p))/SR
v=np.concatenate(out);n=int(np.ceil(len(v)/SR*FPS));env=[]
for f in range(n):
    s=v[int(f/FPS*SR):int((f+1)/FPS*SR)];env.append(float(np.sqrt((s**2).mean())) if len(s) else 0)
for (q,E),r in zip(EV,info):
    if r['w']=='s':
        for f in range(int(q*FPS),int((q+r['d'])*FPS)):
            y=E[max(0,int((f/FPS-q)*SR)):int(((f+1)/FPS-q)*SR)]
            if len(y):env[f]=float(np.sqrt((y**2).mean()))
m=np.percentile([e for e in env if e>.01],90);env=[round(min(1,e/m),3) for e in env]
sf.write('v21/voz.wav',v,SR);json.dump(dict(lines=info,env=env,frames=n,fps=FPS),open('v21/t.json','w'),ensure_ascii=False)
print(n/FPS);[print(i,round(r['t'],2),round(r['d'],2),r['x']) for i,r in enumerate(info)]
