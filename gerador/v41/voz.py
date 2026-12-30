import json,subprocess,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro('/home/claude/tts/kokoro-v1.0.onnx','/home/claude/tts/voices-v1.0.bin')
SR=44100;FPS=24
# versao: '' (normal, quatro redes) ou 'c' (curta, so YouTube). uso: python3 v41/voz.py [c]
import sys
C=sys.argv[1] if len(sys.argv)>1 else ''
# (quem, fala, pausa, cena)
LN=[('z','Nina! Minha roupa limpa!',.05,'rou'),
('n','Voltei o tempo, Zé! Essa nuvem ia virar o Sol!',.06,'nuvem'),
('z','O Sol?! Ai! A corda arrebentou!',.08,'corda'),
('n','Foi há quatro vírgula seis bilhões de anos!',.08,'idade'),
('z','E agora caiu o cesto! Sujou tudo!',.12,'cesto'),
('z','Roupa limpa: guarda ou deixa na cadeira?|Eu deixo na cadeira!',.08,'escolha'),
('n','Eu guardo! Cadeira não é armário!',.1,'guarda'),
('z','E se essa nuvem nunca virasse nada?',.08,'manda'),
('n','Aí não tem Sol, nem Terra, nem varal!',.1,'nada'),
('z','Nem varal?! E o que fez ela desabar?',.06,'quem'),
('n','Talvez uma estrela que explodiu ali perto! O empurrão espremeu a nuvem!',.1,'empurrao'),
('z','Espremeu que nem pano de chão?!',.08,'torce'),
('n','Isso! No meio, apertou tanto que o hidrogênio começou a virar hélio! Nasceu o Sol!',.08,'sol'),
('n','O que sobrou em volta foi grudando, até virar planeta!',.1,'planeta'),
('z','A Terra é feita de sobra?!',.08,'sobra'),
('n','E olha que é raro! Numa galáxia estudada, só dois ou três por cento do gás dessas nuvens vira estrela!',.1,'tres'),
('z','Nossa! Quanta poeira desperdiçada!',.06,'tanta'),
('n','Nem tanta! Um quilômetro cúbico de uma nuvem dessas pesa como um grãozinho de areia! Exagerei na poeira!',.12,'grao'),
('z','Então, sem ela, eu nem existia?',.08,'eu'),
('n','Você, não! Mas as peças dos seus ossos, sim! Vieram de estrelas mais velhas que o Sol!',.15,'ossos'),
('z','Peraí! Eu sujei o lençol de mim?!',.12,'lencol'),
('z','Me segue, que eu vou lavar tudo de novo!|Eu deixo na cadeira! E você?',.1,'fim')]
L=LN
SP={'Me segue, que eu vou lavar tudo de novo!':(1.12,.08),'Eu deixo na cadeira! E você?':(1.08,0),'Roupa limpa: guarda ou deixa na cadeira?':(1.06,.16),'Eu deixo na cadeira!':(1.06,0)}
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
    sf.write('v41/t.wav',a,sr);subprocess.run(['ffmpeg','-y','-v','error','-i','v41/t.wav','-af',F[w],'-ar','44100','-ac','1','v41/l.wav'],check=True)
    b,_=sf.read('v41/l.wav');b=b/abs(b).max()*.85;E0=b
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
sf.write(f'v41/voz{C}.wav',v,SR);json.dump(dict(lines=info,env=env,frames=n,fps=FPS),open(f'v41/t{C}.json','w'),ensure_ascii=False)
print(n/FPS);[print(i,round(r['t'],2),round(r['d'],2),r['x']) for i,r in enumerate(info)]
