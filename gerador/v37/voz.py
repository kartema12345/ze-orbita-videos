import json,subprocess,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro('/home/claude/tts/kokoro-v1.0.onnx','/home/claude/tts/voices-v1.0.bin')
SR=44100;FPS=24
# versao: '' (normal, quatro redes) ou 'c' (curta, so YouTube). uso: python3 v37/voz.py [c]
import sys
C=sys.argv[1] if len(sys.argv)>1 else ''
# (quem, fala, pausa, cena)
LN=[('z','Nina! Liga a gravidade de volta!',.06,'abre'),
('n','Calma! Desliguei só na cozinha! Não puxa esse café!',.06,'puxa'),
('z','Agora pegou a minha manga!',.06,'manga'),
('z','Ih! Cadê o chão? Nina, cadê o chão?!',.06,'sobe'),
('n','Você tá subindo, Zé! E o café também!',.06,'alto'),
('z','Ai! Bati no teto! E carimbei tudo de café!',.1,'teto'),
('z','Mas salvei o pão!|Pão: molha no café ou come seco?',.1,'escolha'),
('z','Eu molho!',.06,'molho'),
('n','Eu como seco! Eu sou robô, Zé! Café me dá curto!',.1,'seco'),
('z','E por que esse café não desgruda de mim?',.08,'gruda'),
('n','Sem peso, quem manda é a pele do líquido: a tensão superficial! Ele vira bola e agarra no que encostar!',.1,'tensao'),
('n','Por isso, na Estação Espacial, o normal é beber no saquinho, de canudinho!',.08,'saco'),
('z','Café de canudinho?! Que tristeza!',.1,'triste'),
('n','Mas já testaram lá um copo diferente! Ele tem um vinco que puxa o café até a boca!',.08,'copo'),
('z','Eu quero um! Eu quero dois!',.1,'quero'),
('z','Tá, e por que eu tô grudado aqui? Esse teto tem ímã?!',.08,'preso'),
('n','O teto não puxa nada! A Terra gira, a casa faz a curva junto, e o que tá solto segue reto!',.1,'curva'),
('n','Da sua mão até o teto, em São Paulo, o café levaria uns dez segundos!',.08,'dez'),
('z','Dez segundos?! Ganhou do elevador do meu prédio!',.1,'elev'),
('n','Tá bom, vou ligar a gravidade! Bem devagar!',.12,'liga'),
('z','Ufa! Chão! Só que a minha mancha ficou lá em cima!',.1,'desce'),
('z','Me segue, que eu vou limpar esse teto!|Eu molho! E você?',.1,'fim')]
L=LN
SP={'Mas salvei o pão!':(1.08,.08),'Pão: molha no café ou come seco?':(1.08,0),'Me segue, que eu vou limpar esse teto!':(1.12,.08),'Eu molho! E você?':(1.1,0)}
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
    sf.write('v37/t.wav',a,sr);subprocess.run(['ffmpeg','-y','-v','error','-i','v37/t.wav','-af',F[w],'-ar','44100','-ac','1','v37/l.wav'],check=True)
    b,_=sf.read('v37/l.wav');b=b/abs(b).max()*.85;E0=b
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
sf.write(f'v37/voz{C}.wav',v,SR);json.dump(dict(lines=info,env=env,frames=n,fps=FPS),open(f'v37/t{C}.json','w'),ensure_ascii=False)
print(n/FPS);[print(i,round(r['t'],2),round(r['d'],2),r['x']) for i,r in enumerate(info)]
