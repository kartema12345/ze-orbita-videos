import json,subprocess,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro('/home/claude/tts/kokoro-v1.0.onnx','/home/claude/tts/voices-v1.0.bin')
SR=44100;FPS=24
# versao: '' (normal, quatro redes) ou 'c' (curta, so YouTube). uso: python3 v34/voz.py [c]
import sys
C=sys.argv[1] if len(sys.argv)>1 else ''
# (quem, fala, pausa, cena)
LN=[('z','Nina! O refrigerante engoliu a minha mão!',.08,'abre'),
('n','Para de sacudir, Zé! Aqui ele não escorre, só gruda!',.08,'sacode'),
('z','Agora prendeu as duas!',.06,'duas'),
('n','Olha o seu sanduíche!',.06,'sanduba'),
('z','Meu lanche! Tá voando bolinha pra todo lado!',.1,'bolas'),
('z','E deu vontade de arrotar!|Arroto: segura ou solta?',.08,'escolha'),
('z','Eu solto!',.06,'solto'),
('n','Eu seguro! E olha que eu nem tenho barriga!',.1,'seguro'),
('n','Na Terra, as bolhinhas sobem e vão embora. Aqui, elas não sabem pra que lado é em cima!',.08,'copo'),
('z','Nem eu!',.1,'nemeu'),
('n','E a espuma dura bem mais, porque o líquido não escorre dela!',.1,'espuma'),
('n','Em mil novecentos e oitenta e cinco, levaram latas especiais pro espaço. A bebida saiu morna e espumando!',.08,'lata'),
('z','Refrigerante quente?! Que maldade!',.1,'maldade'),
('n','E tem mais: se todo o gás de uma latinha saísse, dava umas três latinhas só de gás!',.08,'gas'),
('z','Ih! E eu já bebi metade de canudinho!',.1,'barriga'),
('n','Aí mora o perigo! Sem gravidade, o gás não se separa do líquido na barriga. O arroto pode vir molhado!',.08,'mistura'),
('z','Molhado?! Eca!',.1,'eca'),
('n','Um astronauta ensinou um truque: empurrar a parede e arrotar enquanto acelera!',.08,'truque'),
('z','Deixa comigo! Três, dois, um!',1.75,'vai'),
('z','Ops! Arrotei atrasado!',.1,'atraso'),
('z','Me segue, que eu vou treinar esse arroto!|Eu solto! E você?',.1,'fim')]
L=LN
SP={'E deu vontade de arrotar!':(1.1,.08),'Arroto: segura ou solta?':(1.08,0),'Me segue, que eu vou treinar esse arroto!':(1.12,.08),'Eu solto! E você?':(1.1,0)}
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
    sf.write('v34/t.wav',a,sr);subprocess.run(['ffmpeg','-y','-v','error','-i','v34/t.wav','-af',F[w],'-ar','44100','-ac','1','v34/l.wav'],check=True)
    b,_=sf.read('v34/l.wav');b=b/abs(b).max()*.85;E0=b
    if w=='s':b=b*0
    info.append(dict(w=w,k=ce,x=x.replace('mil novecentos e oitenta e cinco','1985'),t=t,d=len(b)/SR));p=np.zeros(int(SR*(g+.1)));out+=[b,p];EV.append((t,E0));t+=(len(b)+len(p))/SR
v=np.concatenate(out);n=int(np.ceil(len(v)/SR*FPS));env=[]
for f in range(n):
    s=v[int(f/FPS*SR):int((f+1)/FPS*SR)];env.append(float(np.sqrt((s**2).mean())) if len(s) else 0)
for (q,E),r in zip(EV,info):
    if r['w']=='s':
        for f in range(int(q*FPS),int((q+r['d'])*FPS)):
            y=E[max(0,int((f/FPS-q)*SR)):int(((f+1)/FPS-q)*SR)]
            if len(y):env[f]=float(np.sqrt((y**2).mean()))
m=np.percentile([e for e in env if e>.01],90);env=[round(min(1,e/m),3) for e in env]
sf.write(f'v34/voz{C}.wav',v,SR);json.dump(dict(lines=info,env=env,frames=n,fps=FPS),open(f'v34/t{C}.json','w'),ensure_ascii=False)
print(n/FPS);[print(i,round(r['t'],2),round(r['d'],2),r['x']) for i,r in enumerate(info)]
