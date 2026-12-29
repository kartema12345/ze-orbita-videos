import json,subprocess,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro('/home/claude/tts/kokoro-v1.0.onnx','/home/claude/tts/voices-v1.0.bin')
SR=44100;FPS=24
# versao: '' (normal, quatro redes) ou 'c' (curta, so YouTube). uso: python3 v38/voz.py [c]
import sys
C=sys.argv[1] if len(sys.argv)>1 else ''
# (quem, fala, pausa, cena)
LN=[('z','Nina! A colher tá puxando o mar pra cima!',.06,'abre'),
('n','É a gravidade dela, Zé! Não solta essa vara!',.06,'segura'),
('z','Ei! Meu balde! Volta aqui!',.06,'balde'),
('z','As tábuas também?! Ih, lá se foi a cadeira!',.06,'tabua'),
('z','Ai! Escapou! Ela tá afundando!',.08,'cai'),
('n','Peguei! Com o meu campo de força!',.1,'pega'),
('z','Ufa! Que susto!|Na praia: entra no mar ou fica na areia?',.1,'escolha'),
('z','Eu entro no mar!',.06,'mar'),
('n','Eu fico na areia! Robô molhado dá problema!',.1,'areia'),
('z','Mas como uma colherinha levanta tanta água?',.08,'como'),
('n','Tem um pedacinho de estrela de nêutrons nela! Pesa mais de um bilhão de toneladas!',.1,'pesa'),
('n','A um metro, ela puxa quase sete vezes mais que a Terra inteira!',.1,'um'),
('z','Olha! Minha cadeira voltou! Toda molhada!',.08,'volta'),
('n','Meu campo segura a colher! Só não segura a gravidade dela!',.1,'campo'),
('z','Então o mar do mundo todo subiu?!',.08,'mundo'),
('n','Nada! A cinquenta metros daqui, a água sobe menos de um palmo!',.1,'nada'),
('z','E se você desligar esse campo?',.08,'desliga'),
('n','Nem pensar! Fora da estrela, sem aquele aperto todo, ela explodiria!',.08,'explode'),
('n','E nêutron solto dura uns quinze minutos! Vira próton e elétron, as peças do hidrogênio!',.1,'neutron'),
('z','E eu ia mexer a sopa com ela?!',.1,'sopa'),
('n','Vou devolver pra estrela! Olha o mar descendo!',.12,'sobe'),
('z','Me segue, que eu vou secar essa cadeira!|Eu entro no mar! E você?',.1,'fim')]
L=LN
SP={'Ufa! Que susto!':(1.08,.08),'Na praia: entra no mar ou fica na areia?':(1.08,0),'Me segue, que eu vou secar essa cadeira!':(1.12,.08),'Eu entro no mar! E você?':(1.1,0)}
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
    sf.write('v38/t.wav',a,sr);subprocess.run(['ffmpeg','-y','-v','error','-i','v38/t.wav','-af',F[w],'-ar','44100','-ac','1','v38/l.wav'],check=True)
    b,_=sf.read('v38/l.wav');b=b/abs(b).max()*.85;E0=b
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
sf.write(f'v38/voz{C}.wav',v,SR);json.dump(dict(lines=info,env=env,frames=n,fps=FPS),open(f'v38/t{C}.json','w'),ensure_ascii=False)
print(n/FPS);[print(i,round(r['t'],2),round(r['d'],2),r['x']) for i,r in enumerate(info)]
