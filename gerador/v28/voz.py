import json,subprocess,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro('/home/claude/tts/kokoro-v1.0.onnx','/home/claude/tts/voices-v1.0.bin')
SR=44100;FPS=24
# versao: '' (normal, quatro redes) ou 'c' (curta, so YouTube). uso: python3 v28/voz.py [c]
import sys
C=sys.argv[1] if len(sys.argv)>1 else ''
# (quem, fala, pausa, cena)
LN=[('z','Nina! Minha bola de boliche virou um meteoro!',.1,'abre'),
('n','Zé! Ela tá rachando no meio! De onde ela veio?',.1,'racha'),
('z','Volta a fita!|Eu só soltei ela... e ela não caiu!',.12,'solta'),
('n','Caiu, sim! É que ela corre a vinte e oito mil por hora, igual a você!',.1,'corre'),
('z','Ei! Minha maleta tá fugindo!|Pior perder: o celular ou a chave de casa?',.1,'escolha'),
('z','Pra mim, é a chave!',.08,'chave'),
('n','Pra mim, o celular!',.1,'celular'),
('n','E isso já aconteceu! Em dois mil e oito, uma astronauta perdeu uma bolsa de ferramentas no espaço!',.1,'bolsa'),
('z','E ela caiu na cabeça de alguém?',.1,'cabeca'),
('n','Não! Deu voltas na Terra por mais de oito meses e queimou no ar!',.1,'meses'),
('z','Então eu espero a minha bola aqui!',.1,'espera'),
('n','Senta! Ela dá uma volta na Terra a cada hora e meia!',.1,'volta'),
('z','Tchau, bola!|Oi, bola!|Tchau, bola!',.1,'tchau'),
('n','Ela tá caindo o tempo todo! Só que a Terra é redonda e o chão foge embaixo dela!',.12,'curva'),
('z','E se eu parasse a bola no lugar e soltasse?',.1,'para'),
('n','Aí, sim! Cairia direto e chegaria no chão em menos de dez minutos!',.1,'reto'),
('z','Dá tempo de fazer pipoca!',.1,'pipoca'),
('n','Mas a sua vai demorar meses, talvez anos! Lá em cima só tem um restinho de ar pra frear!',.1,'freio'),
('n','E na volta, ela espreme o ar da frente, que esquenta demais! Deve rachar ou queimar inteira!',.1,'brasa'),
('z','Nina... aquela ali não é a minha chave?!',.1,'some'),
('z','Me segue, que eu fiquei trancado pra fora!|Eu perdi a chave! E você?',.1,'fim')]
LC=[('z','Nina! Minha bola de boliche virou um meteoro!',.1,'abre'),
('n','Zé! Ela tá rachando no meio! De onde ela veio?',.1,'racha'),
('z','Volta a fita!|Eu só soltei ela... e ela não caiu!',.1,'solta'),
('n','É que ela já corre a vinte e oito mil por hora! Cai em volta da Terra, sem parar!',.1,'corre'),
('n','Em dois mil e oito, uma bolsa de ferramentas escapou assim! Girou por mais de oito meses!',.1,'bolsa'),
('n','A sua levaria meses, talvez anos! Na volta, espreme o ar, que esquenta demais!',.1,'brasa'),
('z','Nina... aquela ali não é a minha chave?!|Pior perder: o celular ou a chave de casa?',.1,'some')]
L=LC if C else LN
SP={'Volta a fita!':(1.12,.16),'Eu só soltei ela... e ela não caiu!':(1.08,0),'Ei! Minha maleta tá fugindo!':(1.12,.1),'Pior perder: o celular ou a chave de casa?':(1.12,0),'Tchau, bola!':(1.02,.28),'Oi, bola!':(1.02,.28),'Me segue, que eu fiquei trancado pra fora!':(1.13,.08),'Eu perdi a chave! E você?':(1.08,0),'Nina... aquela ali não é a minha chave?!':(1.1,.12)}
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
    sf.write('v28/t.wav',a,sr);subprocess.run(['ffmpeg','-y','-v','error','-i','v28/t.wav','-af',F[w],'-ar','44100','-ac','1','v28/l.wav'],check=True)
    b,_=sf.read('v28/l.wav');b=b/abs(b).max()*.85;E0=b
    if w=='s':b=b*0
    info.append(dict(w=w,k=ce,x=x.replace('vinte e oito mil','28 mil').replace('dois mil e oito','2008').replace('oito meses','8 meses').replace('dez minutos','10 minutos'),t=t,d=len(b)/SR));p=np.zeros(int(SR*(g+.1)));out+=[b,p];EV.append((t,E0));t+=(len(b)+len(p))/SR
v=np.concatenate(out);n=int(np.ceil(len(v)/SR*FPS));env=[]
for f in range(n):
    s=v[int(f/FPS*SR):int((f+1)/FPS*SR)];env.append(float(np.sqrt((s**2).mean())) if len(s) else 0)
for (q,E),r in zip(EV,info):
    if r['w']=='s':
        for f in range(int(q*FPS),int((q+r['d'])*FPS)):
            y=E[max(0,int((f/FPS-q)*SR)):int(((f+1)/FPS-q)*SR)]
            if len(y):env[f]=float(np.sqrt((y**2).mean()))
m=np.percentile([e for e in env if e>.01],90);env=[round(min(1,e/m),3) for e in env]
sf.write(f'v28/voz{C}.wav',v,SR);json.dump(dict(lines=info,env=env,frames=n,fps=FPS),open(f'v28/t{C}.json','w'),ensure_ascii=False)
print(n/FPS);[print(i,round(r['t'],2),round(r['d'],2),r['x']) for i,r in enumerate(info)]
