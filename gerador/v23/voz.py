import json,subprocess,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro('/home/claude/tts/kokoro-v1.0.onnx','/home/claude/tts/voices-v1.0.bin')
SR=44100;FPS=24
# versao: '' (normal, quatro redes) ou 'c' (curta, so YouTube). uso: python3 v23/voz.py [c]
import sys
C=sys.argv[1] if len(sys.argv)>1 else ''
# (quem, fala, pausa, cena)
LN=[('z','Nina! Minha pipa derreteu!',.12,'abre'),
('n','Zé! Você soltou pipa em VÊNUS?! Aí faz quatrocentos e sessenta e quatro graus!',.12,'graus'),
('z','Mas ela subiu tão bem!|Ih! Pingou em mim!',.12,'pingo'),
('n','É que o ar é grosso! Um ventinho de três por hora já empurra forte!',.12,'grosso'),
('z','Marte ou Vênus: onde você soltava pipa?|Eu vou de Marte!',.12,'escolha'),
('n','Eu fico com Vênus! O ar de Marte tem só um por cento do nosso!',.12,'marte'),
('z','Mas vento tem! Olha a poeira!|Ué... por que ela não sobe?',.12,'corre'),
('n','O vento mais forte de lá, quase cem por hora, parece uma brisa de dez!',.13,'brisa'),
('z','Nina... a pipa pousou em mim.',.12,'cabeca'),
('n','E piora! Lá em Netuno, o vento passa de mil e setecentos por hora!',.12,'netuno'),
('z','Segura a liiinha!',.12,'puxa'),
('n','É mais rápido que o som! Não sobra nem a rabiola!',.12,'rasga'),
('z','Sobrou o carretel!|Cadê um lugar calmo?',.12,'carretel'),
('n','Titã, lua de Saturno! Ar quatro vezes mais denso e um sétimo da gravidade!',.12,'tita'),
('z','Nina, a pipa subiu!|E EU TAMBÉM!',.12,'voa'),
('n','Pois é! Lá, com asas nos braços, uma pessoa poderia voar!',.12,'asas'),
('z','Mas pipa não serve pra nada sério!',.12,'serio'),
('n','Serve, sim! Antes do avião, os irmãos Wright testaram uma pipa!',.12,'wright'),
('n','E um pedacinho do tecido do avião deles já voou em Marte, num helicóptero!',.13,'heli'),
('z','O pano deles voa lá e a minha pipa não?!|Me segue, que eu vou tentar de novo!|Eu fui de Marte! E você?',.1,'fim')]
LC=[('z','Nina! Minha pipa derreteu!',.1,'abre'),
('n','Zé! Soltar pipa em VÊNUS?! Lá faz quatrocentos e sessenta e quatro graus!',.1,'graus'),
('z','Mas ela subiu tão bem!|Ih! Pingou em mim!',.1,'pingo'),
('n','O ar é grosso! Um ventinho de três por hora já empurra forte!',.1,'grosso'),
('z','E em Marte?|Ué... ela não sobe!',.1,'corre'),
('n','O ar tem um por cento do nosso! Cem por hora parece uma brisa!',.1,'brisa'),
('n','Bom mesmo é em Titã! Ar denso e um sétimo da gravidade!',.1,'tita'),
('z','A pipa subiu!|E EU TAMBÉM!|Marte ou Titã: onde você soltava?',.1,'voa')]
L=LC if C else LN
SP={'Mas ela subiu tão bem!':(1.08,.15),'Ih! Pingou em mim!':(1.08,0),'Marte ou Vênus: onde você soltava pipa?':(1.1,.12),'Eu vou de Marte!':(1.08,0),'Mas vento tem! Olha a poeira!':(1.1,.25),'Ué... por que ela não sobe?':(1.04,0),'Sobrou o carretel!':(1.04,.12),'Cadê um lugar calmo?':(1.06,0),'Nina, a pipa subiu!':(1.08,.15),'E EU TAMBÉM!':(1.0,.12),'O pano deles voa lá e a minha pipa não?!':(1.12,.1),'Me segue, que eu vou tentar de novo!':(1.13,.08),'Eu fui de Marte! E você?':(1.08,0),'E em Marte?':(1.05,.12),'Ué... ela não sobe!':(1.05,0),'A pipa subiu!':(1.08,.1),'Marte ou Titã: onde você soltava?':(1.08,0)}
Y=lambda x:x.replace('VÊNUS','Vênus').replace('EU TAMBÉM','eu também').replace('Wright','Ráit')
F={'v':'asetrate=24000*0.77,aresample=44100,atempo=1.3,bass=g=4:f=140,aecho=0.8:0.6:22:0.2','s':'anull','z':'asetrate=24000*1.07,aresample=44100,atempo=0.97','n':'aresample=44100,highpass=f=180,lowpass=f=7500,aecho=0.8:0.5:14:0.22'}
EV=[];out=[];t=.15;out.append(np.zeros(int(SR*.15)));info=[]
for i,(w,x,g,ce) in enumerate(L):
    if '|' in x:
        ps=[]
        for q in x.split('|'):
            y,sr=k.create(Y(q),voice='pm_alex',speed=SP[q][0],lang='pt-br');ix=np.where(abs(y)>.01)[0];y=y[max(0,ix[0]-300):ix[-1]+900];ps+=[y/abs(y).max(),np.zeros(int(sr*SP[q][1]))]
        a=np.concatenate(ps);x=x.replace('|',' ')
    else:a,sr=k.create(Y(x),voice='pm_alex' if w!='n' else 'pf_dora',speed=1.04 if w!='n' else 1.09,lang='pt-br')
    sf.write('v23/t.wav',a,sr);subprocess.run(['ffmpeg','-y','-v','error','-i','v23/t.wav','-af',F[w],'-ar','44100','-ac','1','v23/l.wav'],check=True)
    b,_=sf.read('v23/l.wav');b=b/abs(b).max()*.85;E0=b
    if w=='s':b=b*0
    info.append(dict(w=w,k=ce,x=x.replace('quatrocentos e sessenta e quatro','464').replace('mil e setecentos','1.700').replace('liiinha','linhaaa'),t=t,d=len(b)/SR));p=np.zeros(int(SR*(g+.1)));out+=[b,p];EV.append((t,E0));t+=(len(b)+len(p))/SR
v=np.concatenate(out);n=int(np.ceil(len(v)/SR*FPS));env=[]
for f in range(n):
    s=v[int(f/FPS*SR):int((f+1)/FPS*SR)];env.append(float(np.sqrt((s**2).mean())) if len(s) else 0)
for (q,E),r in zip(EV,info):
    if r['w']=='s':
        for f in range(int(q*FPS),int((q+r['d'])*FPS)):
            y=E[max(0,int((f/FPS-q)*SR)):int(((f+1)/FPS-q)*SR)]
            if len(y):env[f]=float(np.sqrt((y**2).mean()))
m=np.percentile([e for e in env if e>.01],90);env=[round(min(1,e/m),3) for e in env]
sf.write(f'v23/voz{C}.wav',v,SR);json.dump(dict(lines=info,env=env,frames=n,fps=FPS),open(f'v23/t{C}.json','w'),ensure_ascii=False)
print(n/FPS);[print(i,round(r['t'],2),round(r['d'],2),r['x']) for i,r in enumerate(info)]
