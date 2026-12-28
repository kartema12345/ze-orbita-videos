import json,subprocess,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro('/home/claude/tts/kokoro-v1.0.onnx','/home/claude/tts/voices-v1.0.bin')
SR=44100;FPS=24
# versao: '' (normal, quatro redes) ou 'c' (curta, so YouTube). uso: python3 v35/voz.py [c]
import sys
C=sys.argv[1] if len(sys.argv)>1 else ''
# (quem, fala, pausa, cena)
LN=[('z','Nina! A cadeira derreteu em mim!',.06,'abre'),
('n','Você veio pegar Sol em Mercúrio, Zé?!',.06,'puxa'),
('z','Levantei! Ih, ela veio junto!',.06,'levanta'),
('n','Olha o guarda-sol!',.06,'murcha'),
('z','Ai! O protetor explodiu em mim!',.1,'espirra'),
('z','Que calor!|Ventilador ou ar-condicionado?',.08,'escolha'),
('z','Eu vou de ventilador! Ué, não venta!',.06,'vent'),
('n','Aqui nem tem ar pra ventar! Eu vou de ar-condicionado!',.1,'ar'),
('n','E o Sol, daqui, parece duas vezes e meia mais largo que na Terra!',.1,'sol'),
('z','Então eu vou pra Vênus, que é mais quente ainda!',.08,'venus'),
('n','Vênus vive nublado! Só uns dez por cento da luz chega ao chão!',.08,'nuvem'),
('z','Praia nublada?! Nem pensar! Próximo!',.1,'praia'),
('n','Em Urano o Sol é tão fraco que um minuto da nossa luz leva seis horas pra chegar!',.08,'urano'),
('z','Seis horas?! E eu só trouxe um sanduíche!',.1,'lanche'),
('n','E em Plutão, o planeta anão, leva mais de um dia!',.08,'plutao'),
('z','Opa! A cadeira congelou e me soltou!',.55,'solta'),
('z','Marte! Friozinho, Sol fraco. Aqui eu não me queimo!',.1,'marte'),
('n','Cuidado! Marte tem menos da metade da nossa luz, mas até sete vezes mais dos raios UV mais perigosos!',.08,'uv'),
('z','Ué! Dá pra se queimar no frio?!',.08,'frio'),
('n','Dá! O ar de lá quase não segura esses raios. Protetor, sempre!',.1,'escudo'),
('z','Me segue, que o meu acabou todo!|Eu vou de ventilador! E você?',.1,'fim')]
L=LN
SP={'Que calor!':(1.1,.1),'Ventilador ou ar-condicionado?':(1.1,0),'Me segue, que o meu acabou todo!':(1.12,.08),'Eu vou de ventilador! E você?':(1.12,0)}
Y=lambda x:x.replace('UV','u vê')
F={'v':'asetrate=24000*0.77,aresample=44100,atempo=1.3,bass=g=4:f=140,aecho=0.8:0.6:22:0.2','s':'anull','z':'asetrate=24000*1.07,aresample=44100,atempo=0.97','n':'aresample=44100,highpass=f=180,lowpass=f=7500,aecho=0.8:0.5:14:0.22'}
EV=[];out=[];t=.15;out.append(np.zeros(int(SR*.15)));info=[]
for i,(w,x,g,ce) in enumerate(L):
    if '|' in x:
        ps=[]
        for q in x.split('|'):
            y,sr=k.create(Y(q),voice='pm_alex',speed=SP[q][0],lang='pt-br');ix=np.where(abs(y)>.01)[0];y=y[max(0,ix[0]-300):ix[-1]+900];ps+=[y/abs(y).max(),np.zeros(int(sr*SP[q][1]))]
        a=np.concatenate(ps);x=x.replace('|',' ')
    else:a,sr=k.create(Y(x),voice='pm_alex' if w!='n' else 'pf_dora',speed=1.04 if w!='n' else 1.09,lang='pt-br')
    sf.write('v35/t.wav',a,sr);subprocess.run(['ffmpeg','-y','-v','error','-i','v35/t.wav','-af',F[w],'-ar','44100','-ac','1','v35/l.wav'],check=True)
    b,_=sf.read('v35/l.wav');b=b/abs(b).max()*.85;E0=b
    if w=='s':b=b*0
    info.append(dict(w=w,k=ce,x=x.replace('dez por cento','10%'),t=t,d=len(b)/SR));p=np.zeros(int(SR*(g+.1)));out+=[b,p];EV.append((t,E0));t+=(len(b)+len(p))/SR
v=np.concatenate(out);n=int(np.ceil(len(v)/SR*FPS));env=[]
for f in range(n):
    s=v[int(f/FPS*SR):int((f+1)/FPS*SR)];env.append(float(np.sqrt((s**2).mean())) if len(s) else 0)
for (q,E),r in zip(EV,info):
    if r['w']=='s':
        for f in range(int(q*FPS),int((q+r['d'])*FPS)):
            y=E[max(0,int((f/FPS-q)*SR)):int(((f+1)/FPS-q)*SR)]
            if len(y):env[f]=float(np.sqrt((y**2).mean()))
m=np.percentile([e for e in env if e>.01],90);env=[round(min(1,e/m),3) for e in env]
sf.write(f'v35/voz{C}.wav',v,SR);json.dump(dict(lines=info,env=env,frames=n,fps=FPS),open(f'v35/t{C}.json','w'),ensure_ascii=False)
print(n/FPS);[print(i,round(r['t'],2),round(r['d'],2),r['x']) for i,r in enumerate(info)]
