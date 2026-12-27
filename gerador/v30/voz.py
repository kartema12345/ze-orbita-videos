import json,subprocess,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro('/home/claude/tts/kokoro-v1.0.onnx','/home/claude/tts/voices-v1.0.bin')
SR=44100;FPS=24
# versao: '' (normal, quatro redes) ou 'c' (curta, so YouTube). uso: python3 v30/voz.py [c]
import sys
C=sys.argv[1] if len(sys.argv)>1 else ''
# (quem, fala, pausa, cena)
LN=[('z','Nina! Pulei corda na Lua e fisguei a nave!',.08,'abre'),
('n','Zé, para de puxar! A antena tá entortando!',.08,'puxa'),
('z','Não sou eu! É a corda que não desgruda!',.08,'tomba'),
('n','Claro! Aqui a gravidade é seis vezes menor! Você pulou alto demais!',.1,'quebra'),
('z','E agora enrolou em mim!|Você pula ou só bate a corda?',.08,'escolha'),
('z','Eu pulo!',.06,'pula'),
('n','Eu só bato! É mais seguro!',.1,'bate'),
('n','E a Lua foi só o aquecimento! Em Marte, o mesmo pulinho sobe mais que o dobro do daqui da Terra!',.1,'marte'),
('z','Olha! Duas voltas num pulo só!',.1,'marte2'),
('n','Em Vênus é o contrário! O ar é umas cinquenta vezes mais denso!',.08,'venus'),
('z','A corda... não... passa! Parece que eu tô pulando dentro da água!',.1,'venus2'),
('n','E Júpiter nem tem chão!',.06,'jup'),
('z','Então eu pulo de ondeee?!',.1,'jup2'),
('n','Em Plutão, o planeta-anão, o pulinho dura mais de três segundos!',.1,'plutao'),
('z','Uma!|Duas!|Três!|Quatro!|Cinco!|Seis!',.1,'conta'),
('z','E no espaço, sem chão nenhum?',.1,'espaco'),
('n','Já tentaram! Em dois mil e dois, um astronauta levou uma corda pra Estação Espacial!',.1,'est'),
('n','Pular não deu! Aí ele encolheu as pernas e girou a corda em volta do corpo todo!',.08,'gira'),
('z','Funciona! Eu virei um liquidificador!',.08,'gira2'),
('n','Zé, cuidado! Ele só parou quando bateu na...',.06,'parede'),
('z','Ai! Me segue, que eu não sei frear!|Eu ainda pulo! E você?',.1,'fim')]
LC=[('z','Nina! Pulei corda na Lua e fisguei a nave!',.06,'abre'),
('n','Aqui a gravidade é seis vezes menor! Você pulou alto demais!',.08,'puxa'),
('n','E isso é só o aquecimento! Em Marte, o mesmo pulinho sobe mais que o dobro do da Terra!',.08,'marte'),
('n','Em Vênus, o ar é tão denso que segura a corda! E Júpiter nem tem chão!',.08,'venus'),
('z','E no espaço?',.06,'espaco'),
('n','Um astronauta tentou! Pular não deu, mas dá pra girar a corda em volta do corpo todo!',.08,'gira'),
('z','Funciona! Ai!|Eu pulo! E você: pula ou só bate a corda?',.1,'fim')]
L=LC if C else LN
SP={'E agora enrolou em mim!':(1.12,.1),'Você pula ou só bate a corda?':(1.1,0),'Ai! Me segue, que eu não sei frear!':(1.12,.08),'Eu ainda pulo! E você?':(1.08,0),'Funciona! Ai!':(1.08,.12),'Eu pulo! E você: pula ou só bate a corda?':(1.1,0),**{w:(1.08,.2) for w in('Uma!','Duas!','Três!','Quatro!','Cinco!','Seis!')}}
Y=lambda x:x.replace('ondeee','ondêêê')
F={'v':'asetrate=24000*0.77,aresample=44100,atempo=1.3,bass=g=4:f=140,aecho=0.8:0.6:22:0.2','s':'anull','z':'asetrate=24000*1.07,aresample=44100,atempo=0.97','n':'aresample=44100,highpass=f=180,lowpass=f=7500,aecho=0.8:0.5:14:0.22'}
EV=[];out=[];t=.15;out.append(np.zeros(int(SR*.15)));info=[]
for i,(w,x,g,ce) in enumerate(L):
    if '|' in x:
        ps=[]
        for q in x.split('|'):
            y,sr=k.create(Y(q),voice='pm_alex',speed=SP[q][0],lang='pt-br');ix=np.where(abs(y)>.01)[0];y=y[max(0,ix[0]-300):ix[-1]+900];ps+=[y/abs(y).max(),np.zeros(int(sr*SP[q][1]))]
        a=np.concatenate(ps);x=x.replace('|',' ')
    else:a,sr=k.create(Y(x),voice='pm_alex' if w!='n' else 'pf_dora',speed=1.04 if w!='n' else 1.09,lang='pt-br')
    sf.write('v30/t.wav',a,sr);subprocess.run(['ffmpeg','-y','-v','error','-i','v30/t.wav','-af',F[w],'-ar','44100','-ac','1','v30/l.wav'],check=True)
    b,_=sf.read('v30/l.wav');b=b/abs(b).max()*.85;E0=b
    if w=='s':b=b*0
    info.append(dict(w=w,k=ce,x=x.replace('dois mil e dois','2002').replace('seis vezes','6 vezes').replace('cinquenta vezes','50 vezes').replace('três segundos','3 segundos'),t=t,d=len(b)/SR));p=np.zeros(int(SR*(g+.1)));out+=[b,p];EV.append((t,E0));t+=(len(b)+len(p))/SR
v=np.concatenate(out);n=int(np.ceil(len(v)/SR*FPS));env=[]
for f in range(n):
    s=v[int(f/FPS*SR):int((f+1)/FPS*SR)];env.append(float(np.sqrt((s**2).mean())) if len(s) else 0)
for (q,E),r in zip(EV,info):
    if r['w']=='s':
        for f in range(int(q*FPS),int((q+r['d'])*FPS)):
            y=E[max(0,int((f/FPS-q)*SR)):int(((f+1)/FPS-q)*SR)]
            if len(y):env[f]=float(np.sqrt((y**2).mean()))
m=np.percentile([e for e in env if e>.01],90);env=[round(min(1,e/m),3) for e in env]
sf.write(f'v30/voz{C}.wav',v,SR);json.dump(dict(lines=info,env=env,frames=n,fps=FPS),open(f'v30/t{C}.json','w'),ensure_ascii=False)
print(n/FPS);[print(i,round(r['t'],2),round(r['d'],2),r['x']) for i,r in enumerate(info)]
