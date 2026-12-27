import json,subprocess,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro('/home/claude/tts/kokoro-v1.0.onnx','/home/claude/tts/voices-v1.0.bin')
SR=44100;FPS=24
# versao: '' (normal, quatro redes) ou 'c' (curta, so YouTube). uso: python3 v29/voz.py [c]
import sys
C=sys.argv[1] if len(sys.argv)>1 else ''
# (quem, fala, pausa, cena)
LN=[('z','Nina! O saco rasgou!|Meus Plutões tão fugindo!',.08,'abre'),
('n','Zé! Eles tão caindo no que talvez seja o maior buraco negro já medido!',.08,'rasga'),
('z','O corrimão! Tá entortando!',.08,'entorta'),
('n','Abaixa! Esse Plutão aí é em tamanho real!',.1,'passa'),
('z','Ufa! Sobrou um!|Último brigadeiro: divide ou come escondido?',.1,'escolha'),
('z','Pra mim, é escondido!',.08,'zesc'),
('n','Pra mim, divide!',.1,'ndiv'),
('n','E olha o tamanho do bicho! Ele pesa uns trinta e seis bilhões de sóis!',.1,'peso'),
('z','E quantos Plutões cabem aí dentro?',.1,'cabem'),
('n','Só numa fila, de uma ponta à outra, uns noventa milhões!',.1,'fila'),
('n','Mas pra encher a bola toda, uns setecentos sextilhões!',.1,'encher'),
('z','Sextilhão existe ou você inventou agora?',.1,'inventou'),
('n','Existe! É o sete com vinte e três zeros atrás!',.1,'zeros'),
('z','Moleza! Vou jogar um por segundo!',.1,'segundo'),
('n','Então leva um lanche! Vai demorar mais de vinte quatrilhões de anos!',.1,'anos'),
('z','E eles viram macarrão, igual eu virei?',.1,'macarrao'),
('n','Aqui não! Esse buraco é tão grande que Plutão passa da borda inteirinho!',.1,'inteiro'),
('z','Beleza! Então uma hora ele enche!',.12,'enche'),
('n','Nunca! Cada Plutão que cai faz o buraco crescer um pouquinho!',.1,'cresce'),
('n','Se caíssem todos, ele ficaria cento e trinta mil vezes maior!',.1,'enorme'),
('z','Pera! Eu tô engordando o bicho?!',.1,'bicho'),
('z','Me segue, que ele ainda tá com fome!|Eu como escondido! E você?',.1,'fim')]
LC=LN
L=LN
SP={'Nina! O saco rasgou!':(1.1,.05),'Meus Plutões tão fugindo!':(1.12,0),'Ufa! Sobrou um!':(1.06,.14),'Último brigadeiro: divide ou come escondido?':(1.12,0),'Me segue, que ele ainda tá com fome!':(1.12,.08),'Eu como escondido! E você?':(1.08,0)}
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
    sf.write('v29/t.wav',a,sr);subprocess.run(['ffmpeg','-y','-v','error','-i','v29/t.wav','-af',F[w],'-ar','44100','-ac','1','v29/l.wav'],check=True)
    b,_=sf.read('v29/l.wav');b=b/abs(b).max()*.85;E0=b
    if w=='s':b=b*0
    info.append(dict(w=w,k=ce,x=x.replace('trinta e seis bilhões','36 bilhões').replace('noventa milhões','90 milhões').replace('setecentos sextilhões','700 sextilhões').replace('o sete com vinte e três','o 7 com 23').replace('vinte quatrilhões','20 quatrilhões').replace('cento e trinta mil','130 mil'),t=t,d=len(b)/SR));p=np.zeros(int(SR*(g+.1)));out+=[b,p];EV.append((t,E0));t+=(len(b)+len(p))/SR
v=np.concatenate(out);n=int(np.ceil(len(v)/SR*FPS));env=[]
for f in range(n):
    s=v[int(f/FPS*SR):int((f+1)/FPS*SR)];env.append(float(np.sqrt((s**2).mean())) if len(s) else 0)
for (q,E),r in zip(EV,info):
    if r['w']=='s':
        for f in range(int(q*FPS),int((q+r['d'])*FPS)):
            y=E[max(0,int((f/FPS-q)*SR)):int(((f+1)/FPS-q)*SR)]
            if len(y):env[f]=float(np.sqrt((y**2).mean()))
m=np.percentile([e for e in env if e>.01],90);env=[round(min(1,e/m),3) for e in env]
sf.write(f'v29/voz{C}.wav',v,SR);json.dump(dict(lines=info,env=env,frames=n,fps=FPS),open(f'v29/t{C}.json','w'),ensure_ascii=False)
print(n/FPS);[print(i,round(r['t'],2),round(r['d'],2),r['x']) for i,r in enumerate(info)]
