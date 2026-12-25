import json,subprocess,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro('/home/claude/tts/kokoro-v1.0.onnx','/home/claude/tts/voices-v1.0.bin')
SR=44100;FPS=24
L=[('z','Nina! O foguete foi embora sem mim!',.12),
('n','Grita, Zé! Ele obedece por voz!',.12),
('z','Foguete! Volta!',.35),
('n','Não adianta! Em Marte, o som já falha em uns oito metros!',.13),
('z','Oito metros?! Ele já passou das nuvens!',.12),
('n','Lá o ar é fino e gelado. Sua voz sai rouca e bem baixinha!',.13),
('z','Olha! Ele pousou em Vênus! Agora vai!',.13),
('v','Foguete! Abre a porta!',.15),
('v','Ué! Que voz é essa?!',.12),
('n','É o ar pesado de Vênus! Ele freia as suas cordas vocais. E, mesmo grossa, a voz parece de alguém pequenininho!',.13),
('v','Um ogro de bolso?!|Ei! Ele não me reconheceu!',.13),
('n','Corre pra Titã, a lua de Saturno! Lá o grito vai longe!',.13),
('z','Foguete! Vem cá!|Eita! Devagar! Devagar!',.13),
('n','O ar de lá é gelado e denso, e leva bem o som. Ele ouviu até demais!',.13),
('z','Tô quase! Só falta entrar na...',.05),
('s','Socorro! Ninaaaa!',.12),
('n','No espaço não tem ar, Zé! Aí o grito nem sai do lugar!',.13),
('z','Ué! E como é que eu tô te ouvindo?',.12),
('n','Pelo rádio! Que, aliás, fala com o foguete também.',.13),
('z','Eu tinha um rádio esse tempo todo?!',.12),
('n','E ainda bem que o espaço é mudo! Senão, pelos cálculos, o Sol faria uns cem decibéis aqui na Terra. O dia inteiro!',.15),
('z','Igualzinho a você!|Ó, me segue aí, vai, que gritar não resolveu!|E você?|Gritava o quê em Marte?',.12)]
SP={'Um ogro de bolso?!':(1.02,.15),'Ei! Ele não me reconheceu!':(1.06,0),'Foguete! Vem cá!':(1.0,.45),'Eita! Devagar! Devagar!':(1.12,0),'Igualzinho a você!':(1.03,.13),'Ó, me segue aí, vai, que gritar não resolveu!':(1.09,.12),'E você?':(1.02,.1),'Gritava o quê em Marte?':(1.05,0)}
F={'v':'asetrate=24000*0.77,aresample=44100,atempo=1.3,bass=g=4:f=140,aecho=0.8:0.6:22:0.2','s':'anull','z':'asetrate=24000*1.07,aresample=44100,atempo=0.97','n':'aresample=44100,highpass=f=180,lowpass=f=7500,aecho=0.8:0.5:14:0.22'}
EV=[];out=[];t=.15;out.append(np.zeros(int(SR*.15)));info=[]
for i,(w,x,g) in enumerate(L):
    if '|' in x:
        ps=[]
        for q in x.split('|'):
            y,sr=k.create(q,voice='pm_alex',speed=SP[q][0],lang='pt-br');ix=np.where(abs(y)>.01)[0];y=y[max(0,ix[0]-300):ix[-1]+900];ps+=[y/abs(y).max(),np.zeros(int(sr*SP[q][1]))]
        a=np.concatenate(ps);x=x.replace('|',' ')
    else:a,sr=k.create(x,voice='pm_alex' if w!='n' else 'pf_dora',speed=1.04 if w!='n' else 1.09,lang='pt-br')
    sf.write('v19/t.wav',a,sr);subprocess.run(['ffmpeg','-y','-v','error','-i','v19/t.wav','-af',F[w],'-ar','44100','-ac','1','v19/l.wav'],check=True)
    b,_=sf.read('v19/l.wav');b=b/abs(b).max()*.85;E0=b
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
sf.write('v19/voz.wav',v,SR);json.dump(dict(lines=info,env=env,frames=n,fps=FPS),open('v19/t.json','w'),ensure_ascii=False)
print(n/FPS);[print(i,round(r['t'],2),round(r['d'],2),r['x']) for i,r in enumerate(info)]
