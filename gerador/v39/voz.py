import json,subprocess,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro('/home/claude/tts/kokoro-v1.0.onnx','/home/claude/tts/voices-v1.0.bin')
SR=44100;FPS=24
# versao: '' (normal, quatro redes) ou 'c' (curta, so YouTube). uso: python3 v39/voz.py [c]
import sys
C=sys.argv[1] if len(sys.argv)>1 else ''
# (quem, fala, pausa, cena)
LN=[('z','Nina! A minha cama tá fugindo comigo dentro!',.06,'abre'),
('n','Segura firme, Zé! No espaço, cama solta sai voando!',.06,'amarra'),
('z','Soltou a outra tira! Eu tô girando!',.06,'gira'),
('z','Ai, que claridade! O Sol já nasceu?!',.06,'sol'),
('z','Fecha, cortina! Ih! Rasguei!',.08,'rasga'),
('z','Agora rasgou a cama! Meu pé fugiu!',.1,'pe'),
('z','Que frio! Você dorme de pé pra fora ou coberto até o pé?',.1,'escolha'),
('z','Eu durmo coberto!',.06,'coberto'),
('n','Eu, de pé pra fora! E olha que eu nem tenho pé!',.1,'fora'),
('z','Mas como já amanheceu? Eu acabei de deitar!',.08,'porque'),
('n','A Estação dá uma volta na Terra a cada hora e meia! O Sol nasce dezesseis vezes por dia!',.08,'volta'),
('n','Em oito horas de sono, são umas cinco manhãs!',.08,'cinco'),
('z','Cinco manhãs e nenhum café?!',.1,'cafe'),
('n','E dorme perto do ventinho! Sem ele, o gás que você solta pode ficar parado em volta da cabeça!',.1,'vento'),
('z','Ventinho bom! Ó, escureceu! Boa noite!',.15,'noite'),
('z','Ô, Nina! Apaga essa luz! Eu tô de olho fechado!',.1,'risco'),
('n','Não fui eu! São raios cósmicos passando pelo seu olho!',.1,'raios'),
('z','Tem raio do espaço dentro do meu olho?!',.08,'susto'),
('n','Um astronauta contou um ou dois clarões a cada dez minutos, no escuro!',.08,'conta'),
('n','E quem foi à Lua já via esses risquinhos!',.1,'lua'),
('z','De novo?! Me segue, que a cama tá fugindo outra vez!|Eu fui de coberto! E você?',.1,'fim')]
L=LN
SP={'De novo?! Me segue, que a cama tá fugindo outra vez!':(1.12,.08),'Eu fui de coberto! E você?':(1.1,0)}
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
    sf.write('v39/t.wav',a,sr);subprocess.run(['ffmpeg','-y','-v','error','-i','v39/t.wav','-af',F[w],'-ar','44100','-ac','1','v39/l.wav'],check=True)
    b,_=sf.read('v39/l.wav');b=b/abs(b).max()*.85;E0=b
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
sf.write(f'v39/voz{C}.wav',v,SR);json.dump(dict(lines=info,env=env,frames=n,fps=FPS),open(f'v39/t{C}.json','w'),ensure_ascii=False)
print(n/FPS);[print(i,round(r['t'],2),round(r['d'],2),r['x']) for i,r in enumerate(info)]
