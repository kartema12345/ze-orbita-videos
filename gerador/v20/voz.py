import json,subprocess,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro('/home/claude/tts/kokoro-v1.0.onnx','/home/claude/tts/voices-v1.0.bin')
SR=44100;FPS=24
L=[('z','Nina! A minha colher furou o chão!',.12),
('n','Larga, Zé! Isso aí pesa mais de um bilhão de toneladas!',.12),
('z','Essa colherinha?!|Eita! Lá se foi a cozinha!',.12),
('n','É estrela de nêutrons! Uma colherinha dessas pesa igual ao Monte Everest!',.13),
('z','E eu ia botar no café!',.12),
('n','É matéria muito espremida! Desse jeito, a humanidade inteira cabia num cubinho de açúcar!',.13),
('z','Todo mundo?!|Ei! Quem tá pisando no meu pé?',.12),
('n','E isso nem é o pior! Ela quer explodir! Só o meu campo de força tá segurando!',.13),
('z','E se ele falhar?!',.12),
('n','Ela incha de uma vez e vaporiza um bom pedaço da Terra!',.14),
('z','Devolve! Devolve! De quem é isso?!',.12),
('n','Dela! Tem o tamanho de uma cidade e pesa mais que o Sol!',.13),
('z','Ah, que fofinha! Vou descer lá!',.12),
('n','Nem pensa! A gravidade lá é uns cem bilhões de vezes a daqui!',.13),
('z','Ops! Caiu o meu marshmallow!',.12),
('n','Corre! Ele vai bater com a energia de mil bombas de hidrogênio!',.3),
('z','Por causa de um docinho?!',.13),
('n','Agora olha a sua medalha! O ouro dela pode ter nascido da batida de duas estrelas dessas!',.13),
('z','Peraí! Eu ando com um pedaço de estrela no pescoço?!',.12),
('n','Anda! Só que esse aí não fura o chão!',.12),
('z','Ufa!|Ó, me segue aí, vai, que eu tô sem cozinha!|E você?|Botava essa colher onde?',.1)]
SP={'Essa colherinha?!':(1.04,.18),'Eita! Lá se foi a cozinha!':(1.1,0),'Todo mundo?!':(1.02,.2),'Ei! Quem tá pisando no meu pé?':(1.08,0),'Ufa!':(1.05,.08),'Ó, me segue aí, vai, que eu tô sem cozinha!':(1.12,.1),'E você?':(1.05,.07),'Botava essa colher onde?':(1.08,0)}
Y=lambda x:x.replace('marshmallow','marchimélou')
F={'v':'asetrate=24000*0.77,aresample=44100,atempo=1.3,bass=g=4:f=140,aecho=0.8:0.6:22:0.2','s':'anull','z':'asetrate=24000*1.07,aresample=44100,atempo=0.97','n':'aresample=44100,highpass=f=180,lowpass=f=7500,aecho=0.8:0.5:14:0.22'}
EV=[];out=[];t=.15;out.append(np.zeros(int(SR*.15)));info=[]
for i,(w,x,g) in enumerate(L):
    if '|' in x:
        ps=[]
        for q in x.split('|'):
            y,sr=k.create(Y(q),voice='pm_alex',speed=SP[q][0],lang='pt-br');ix=np.where(abs(y)>.01)[0];y=y[max(0,ix[0]-300):ix[-1]+900];ps+=[y/abs(y).max(),np.zeros(int(sr*SP[q][1]))]
        a=np.concatenate(ps);x=x.replace('|',' ')
    else:a,sr=k.create(Y(x),voice='pm_alex' if w!='n' else 'pf_dora',speed=1.04 if w!='n' else 1.09,lang='pt-br')
    sf.write('v20/t.wav',a,sr);subprocess.run(['ffmpeg','-y','-v','error','-i','v20/t.wav','-af',F[w],'-ar','44100','-ac','1','v20/l.wav'],check=True)
    b,_=sf.read('v20/l.wav');b=b/abs(b).max()*.85;E0=b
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
sf.write('v20/voz.wav',v,SR);json.dump(dict(lines=info,env=env,frames=n,fps=FPS),open('v20/t.json','w'),ensure_ascii=False)
print(n/FPS);[print(i,round(r['t'],2),round(r['d'],2),r['x']) for i,r in enumerate(info)]
