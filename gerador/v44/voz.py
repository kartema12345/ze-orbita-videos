import json,subprocess,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro('/home/claude/tts/kokoro-v1.0.onnx','/home/claude/tts/voices-v1.0.bin')
SR=44100;FPS=24
# versao: '' (normal, quatro redes) ou 'c' (curta, so YouTube). uso: python3 v44/voz.py [c]
import sys
C=sys.argv[1] if len(sys.argv)>1 else ''
# (quem, fala, pausa, cena)
LN=[('z','Nina! O paraquedas não segura!',.05,'treme'),
('n','Vinte e quatro segundos pro chão, Zé!',.1,'prazo'),
('z','Quê?!|Ai! A minha bicicleta se soltou!',.08,'solta'),
('n','O ar de Marte é fininho! Só paraquedas não dá conta!',.1,'ar'),
('z','Não quero olhar!|Viagem: janela ou corredor?',.06,'perg'),
('z','Eu vou na janela!',.05,'jan'),
('n','Eu, no corredor! Agora solta o paraquedas!',.08,'corr'),
('z','Soltar?! Tá maluca?!|Ai! Soltou!',.06,'larga'),
('n','Foguetes ligados! Segura firme!',.08,'fogo'),
('z','Ei! A bicicleta passou a gente!',.05,'passa'),
('z','Três,|dois,|um...',.47,'tres'),
('z','Coitadinha!',.08,'zero'),
('n','Sem os foguetes, era a gente ali!',.08,'ali'),
('z','A gente vinha tão rápido assim?',.06,'rap'),
('n','Uns trezentos e vinte por hora! Com paraquedas e tudo!',.1,'vel'),
('z','Então liga pra Terra! Pede ajuda!',.06,'liga'),
('n','Não dá tempo! Neste começo de janeiro, o sinal leva mais de sete minutos!',.1,'sinal'),
('z','E o pouso leva quanto?',.06,'quanto'),
('n','Uns sete, do alto do céu até o chão! Quando a Terra souber que começou, já acabou!',.1,'sete'),
('z','Então quem tá dirigindo?!',.06,'quem'),
('n','O computador! O robô Perseverance pousou assim, sozinho!',.1,'robo'),
('z','Ué! Por que a gente tá pendurado?',.06,'pend'),
('n','Ele também desceu assim, em cabos! Encostou no chão, corta!',.1,'cabos'),
('z','Pousei!|Ei! O foguete foi embora!',.06,'pouso'),
('n','Ele cai longe, pra não acertar a gente!',.1,'longe'),
('z','Me segue, que eu vou colar a bicicleta!|Eu vou na janela! E você?',.1,'fim')]
L=LN
SP={'Nina! O paraquedas não segura!':(1.06,0),'Quê?!':(1.0,.1),'Ai! A minha bicicleta se soltou!':(1.1,0),'Não quero olhar!':(1.1,.12),'Viagem: janela ou corredor?':(1.06,0),'Soltar?! Tá maluca?!':(1.1,.16),'Ai! Soltou!':(1.05,0),'Pousei!':(1.0,.18),'Ei! O foguete foi embora!':(1.08,0),'Me segue, que eu vou colar a bicicleta!':(1.12,.08),'Eu vou na janela! E você?':(1.08,0),'Três,':(1.0,-1),'dois,':(1.0,-1),'um...':(1.0,-1)}
Y=lambda x:x.replace('Perseverance','Persevirans')
F={'v':'asetrate=24000*0.77,aresample=44100,atempo=1.3,bass=g=4:f=140,aecho=0.8:0.6:22:0.2','s':'anull','z':'asetrate=24000*1.07,aresample=44100,atempo=0.97','n':'aresample=44100,highpass=f=180,lowpass=f=7500,aecho=0.8:0.5:14:0.22'}
EV=[];out=[];t=.15;out.append(np.zeros(int(SR*.15)));info=[]
for i,(w,x,g,ce) in enumerate(L):
    if '|' in x:
        ps=[]
        for q in x.split('|'):
            y,sr=k.create(Y(q),voice='pm_alex',speed=SP[q][0],lang='pt-br');ix=np.where(abs(y)>.01)[0];y=y[max(0,ix[0]-300):ix[-1]+900];y=y/abs(y).max();r_=SP[q][1];ps+=[y,np.zeros(max(0,int(sr*.97)-len(y)) if r_<0 else int(sr*r_))]
        a=np.concatenate(ps);x=x.replace('|',' ')
    else:a,sr=k.create(Y(x),voice='pm_alex' if w!='n' else 'pf_dora',speed=1.04 if w!='n' else 1.09,lang='pt-br')
    sf.write('v44/t.wav',a,sr);subprocess.run(['ffmpeg','-y','-v','error','-i','v44/t.wav','-af',F[w],'-ar','44100','-ac','1','v44/l.wav'],check=True)
    b,_=sf.read('v44/l.wav');b=b/abs(b).max()*.85;E0=b
    if w=='s':b=b*0
    info.append(dict(w=w,k=ce,x=x,t=t,d=len(b)/SR));p=np.zeros(int(SR*(g+(.1 if ce!='tres' else .03))));out+=[b,p];EV.append((t,E0));t+=(len(b)+len(p))/SR
v=np.concatenate(out);n=int(np.ceil(len(v)/SR*FPS));env=[]
for f in range(n):
    s=v[int(f/FPS*SR):int((f+1)/FPS*SR)];env.append(float(np.sqrt((s**2).mean())) if len(s) else 0)
for (q,E),r in zip(EV,info):
    if r['w']=='s':
        for f in range(int(q*FPS),int((q+r['d'])*FPS)):
            y=E[max(0,int((f/FPS-q)*SR)):int(((f+1)/FPS-q)*SR)]
            if len(y):env[f]=float(np.sqrt((y**2).mean()))
m=np.percentile([e for e in env if e>.01],90);env=[round(min(1,e/m),3) for e in env]
sf.write(f'v44/voz{C}.wav',v,SR);json.dump(dict(lines=info,env=env,frames=n,fps=FPS),open(f'v44/t{C}.json','w'),ensure_ascii=False)
print(n/FPS);[print(i,round(r['t'],2),round(r['d'],2),r['x']) for i,r in enumerate(info)]
