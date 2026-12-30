import json,subprocess,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro('/home/claude/tts/kokoro-v1.0.onnx','/home/claude/tts/voices-v1.0.bin')
SR=44100;FPS=24
# versao: '' (normal, quatro redes) ou 'c' (curta, so YouTube). uso: python3 v42/voz.py [c]
import sys
C=sys.argv[1] if len(sys.argv)>1 else ''
# (quem, fala, pausa, cena)
LN=[('z','Nina! Ele não aguenta esse barulho!|Ih! Puxou a toalha! Olha os copos!',.05,'dog'),
('n','São os fogos do vizinho! Eu cuido dele!',.08,'vizi'),
('z','Vou achar um planeta sem barulho!',.1,'acho'),
('n','Só no botão! É coisa de profissional!',.1,'botao'),
('z','Vênus! Apertei! Ué, só isso?!',.1,'venus'),
('n','O ar aí aperta umas noventa vezes mais! O foguete mal sobe!',.1,'ar'),
('z','Marte! E a virada: festa cheia ou sofá?|Eu vou de festa cheia!',.08,'marte'),
('n','Eu, de sofá! Com ele do lado!',.1,'sofa'),
('z','Olha! Agora o foguete foi longe!',.08,'longe'),
('n','Gravidade fraca e ar fininho! Pelas nossas contas, chega a umas quatro vezes a altura daqui!',.1,'quatro'),
('z','O som quase não chega! Mas de perto tem!',.12,'som'),
('z','Júpiter! Ué, cadê o chão?',.08,'jup'),
('n','Não tem chão firme! E a gravidade aí passa do dobro da nossa!',.08,'chao'),
('z','Ei! A minha plataforma caiu!',.12,'caiu'),
('z','Mercúrio! Três, dois, um... Ih, falhou?',.35,'merc'),
('n','Olha pra cima! Estourou! Aí quase não tem ar pra levar o som!',.1,'estoura'),
('z','Mas sem ar, como é que queimou?',.08,'semar'),
('n','Fogos já levam o próprio oxigênio na mistura!',.1,'dentro'),
('z','Silêncio total! Traz o cachorro!',.08,'silen'),
('n','Nem pensar! Ele fica em casa! Traz você a ideia: luz sem barulho!',.12,'ideia'),
('z','O vizinho parou! E olha, ele saiu!',.12,'saiu'),
('z','Me segue, que a festa agora é silenciosa!|Eu vou de festa! E você?',.1,'fim')]
L=LN
SP={'Nina! Ele não aguenta esse barulho!':(1.08,.1),'Ih! Puxou a toalha! Olha os copos!':(1.08,0),'Marte! E a virada: festa cheia ou sofá?':(1.06,.16),'Eu vou de festa cheia!':(1.06,0),'Me segue, que a festa agora é silenciosa!':(1.12,.08),'Eu vou de festa! E você?':(1.08,0)}
Y=lambda x:x
F={'v':'asetrate=24000*0.77,aresample=44100,atempo=1.3,bass=g=4:f=140,aecho=0.8:0.6:22:0.2','s':'anull','z':'asetrate=24000*1.07,aresample=44100,atempo=0.97','n':'aresample=44100,highpass=f=180,lowpass=f=7500,aecho=0.8:0.5:14:0.22'}
EV=[];out=[];t=.15;out.append(np.zeros(int(SR*.15)));info=[]
for i,(w,x,g,ce) in enumerate(L):
    if '|' in x:
        ps=[]
        for q in x.split('|'):
            y,sr=k.create(Y(q),voice='pm_alex',speed=SP[q][0],lang='pt-br');ix=np.where(abs(y)>.01)[0];y=y[max(0,ix[0]-300):ix[-1]+900];ps+=[y/abs(y).max(),np.zeros(int(sr*SP[q][1]))]
        a=np.concatenate(ps);x=x.replace('|',' ')
    else:a,sr=k.create(Y(x),voice='pm_alex' if w!='n' else 'pf_dora',speed=1.04 if w!='n' else 1.09,lang='pt-br')
    sf.write('v42/t.wav',a,sr);subprocess.run(['ffmpeg','-y','-v','error','-i','v42/t.wav','-af',F[w],'-ar','44100','-ac','1','v42/l.wav'],check=True)
    b,_=sf.read('v42/l.wav');b=b/abs(b).max()*.85;E0=b
    if w=='s':b=b*0
    info.append(dict(w=w,k=ce,x=x,t=t,d=len(b)/SR));p=np.zeros(int(SR*(g+.1)));out+=[b,p];EV.append((t,E0));t+=(len(b)+len(p))/SR
v=np.concatenate(out);n=int(np.ceil(len(v)/SR*FPS));env=[]
for f in range(n):
    s=v[int(f/FPS*SR):int((f+1)/FPS*SR)];env.append(float(np.sqrt((s**2).mean())) if len(s) else 0)
for (q,E),r in zip(EV,info):
    if r['w']=='s':
        for f in range(int(q*FPS),int((q+r['d'])*FPS)):
            y=E[max(0,int((f/FPS-q)*SR)):int(((f+1)/FPS-q)*SR)]
            if len(y):env[f]=float(np.sqrt((y**2).mean()))
m=np.percentile([e for e in env if e>.01],90);env=[round(min(1,e/m),3) for e in env]
sf.write(f'v42/voz{C}.wav',v,SR);json.dump(dict(lines=info,env=env,frames=n,fps=FPS),open(f'v42/t{C}.json','w'),ensure_ascii=False)
print(n/FPS);[print(i,round(r['t'],2),round(r['d'],2),r['x']) for i,r in enumerate(info)]
