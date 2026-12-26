import json,subprocess,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro('/home/claude/tts/kokoro-v1.0.onnx','/home/claude/tts/voices-v1.0.bin')
SR=44100;FPS=24
# versao: '' (normal, quatro redes) ou 'c' (curta, so YouTube). uso: python3 v24/voz.py [c]
import sys
C=sys.argv[1] if len(sys.argv)>1 else ''
# (quem, fala, pausa, cena)
LN=[('z','Nina! Meu tênis abriu a boca!',.1,'abre'),
('n','Zé! Você tá indo a pé pra LUA?! Só andou oitocentos quilômetros!',.1,'ceu'),
('z','Só?! Já perdi a sola inteira!|Ai, meu dedão!',.1,'sola'),
('n','Faltam uns trezentos e oitenta mil! Vai gastar quase quinhentos pares!',.1,'pares'),
('n','Andando oito horas por dia, dá vinte e seis anos!',.1,'anos'),
('z','A pé ou três dias num foguete sem banheiro?|Eu vou a pé!',.1,'escolha'),
('n','Eu vou de foguete! Mas nas naves Apollo era num saquinho, na frente dos colegas!',.1,'saco'),
('z','Mas o começo foi fácil! No terceiro dia, eu já tava no espaço!',.1,'espaco'),
('n','É que o espaço começa a uns cem quilômetros! É mais perto que muita praia!',.1,'cem'),
('z','Aí passei pela Estação Espacial!|Ué... eles flutuam e eu não?',.1,'estacao'),
('n','Aí em cima, a gravidade ainda é noventa por cento! Eles flutuam porque tão sempre caindo em volta da Terra!',.12,'queda'),
('z','Nina... já faz vinte anos.|Acabou o lanche.',.1,'barba'),
('n','E piora! A Lua tá fugindo de você! Quase quatro centímetros por ano!',.1,'foge'),
('z','Ei! Volta aqui!',.1,'volta'),
('z','Ué... por que ficou tudo de ponta-cabeça?!',.1,'vira'),
('n','É a virada! Daqui pra frente, a Lua puxa mais que a Terra!',.1,'puxa'),
('z','Então não preciso mais andar?',.1,'para'),
('n','Não! Agora você CAI! Mais de trinta mil quilômetros!',.1,'cai'),
('z','Cheguei!|Cadê o ônibus da volta?',.1,'lua'),
('n','E sabe quanto uma pessoa anda na vida inteira? Mais ou menos um quarto desse caminho!',.1,'vida'),
('z','Ih, abriu o outro!|Me segue, que a volta também é a pé!|Eu fui a pé! E você?',.1,'fim')]
L=LN
SP={'Só?! Já perdi a sola inteira!':(1.1,.1),'Ai, meu dedão!':(1.06,0),'A pé ou três dias num foguete sem banheiro?':(1.12,.12),'Eu vou a pé!':(1.06,0),'Aí passei pela Estação Espacial!':(1.1,.12),'Ué... eles flutuam e eu não?':(1.06,0),'Nina... já faz vinte anos.':(1.0,.15),'Acabou o lanche.':(1.0,0),'Cheguei!':(1.02,.2),'Cadê o ônibus da volta?':(1.08,0),'Ih, abriu o outro!':(1.1,.08),'Me segue, que a volta também é a pé!':(1.13,.08),'Eu fui a pé! E você?':(1.08,0)}
Y=lambda x:x.replace('LUA?!','Lua?!').replace('CAI!','cai!').replace('Apollo','Apólo')
F={'v':'asetrate=24000*0.77,aresample=44100,atempo=1.3,bass=g=4:f=140,aecho=0.8:0.6:22:0.2','s':'anull','z':'asetrate=24000*1.07,aresample=44100,atempo=0.97','n':'aresample=44100,highpass=f=180,lowpass=f=7500,aecho=0.8:0.5:14:0.22'}
EV=[];out=[];t=.15;out.append(np.zeros(int(SR*.15)));info=[]
for i,(w,x,g,ce) in enumerate(L):
    if '|' in x:
        ps=[]
        for q in x.split('|'):
            y,sr=k.create(Y(q),voice='pm_alex',speed=SP[q][0],lang='pt-br');ix=np.where(abs(y)>.01)[0];y=y[max(0,ix[0]-300):ix[-1]+900];ps+=[y/abs(y).max(),np.zeros(int(sr*SP[q][1]))]
        a=np.concatenate(ps);x=x.replace('|',' ')
    else:a,sr=k.create(Y(x),voice='pm_alex' if w!='n' else 'pf_dora',speed=1.04 if w!='n' else 1.09,lang='pt-br')
    sf.write('v24/t.wav',a,sr);subprocess.run(['ffmpeg','-y','-v','error','-i','v24/t.wav','-af',F[w],'-ar','44100','-ac','1','v24/l.wav'],check=True)
    b,_=sf.read('v24/l.wav');b=b/abs(b).max()*.85;E0=b
    if w=='s':b=b*0
    info.append(dict(w=w,k=ce,x=x.replace('oitocentos quilômetros','800 quilômetros').replace('trezentos e oitenta mil','380 mil').replace('quase quinhentos','quase 500').replace('oito horas','8 horas').replace('vinte e seis','26').replace('três dias','3 dias').replace('cem quilômetros','100 quilômetros').replace('noventa por cento','90%').replace('vinte anos','20 anos').replace('quatro centímetros','4 centímetros').replace('trinta mil','30 mil'),t=t,d=len(b)/SR));p=np.zeros(int(SR*(g+.1)));out+=[b,p];EV.append((t,E0));t+=(len(b)+len(p))/SR
v=np.concatenate(out);n=int(np.ceil(len(v)/SR*FPS));env=[]
for f in range(n):
    s=v[int(f/FPS*SR):int((f+1)/FPS*SR)];env.append(float(np.sqrt((s**2).mean())) if len(s) else 0)
for (q,E),r in zip(EV,info):
    if r['w']=='s':
        for f in range(int(q*FPS),int((q+r['d'])*FPS)):
            y=E[max(0,int((f/FPS-q)*SR)):int(((f+1)/FPS-q)*SR)]
            if len(y):env[f]=float(np.sqrt((y**2).mean()))
m=np.percentile([e for e in env if e>.01],90);env=[round(min(1,e/m),3) for e in env]
sf.write(f'v24/voz{C}.wav',v,SR);json.dump(dict(lines=info,env=env,frames=n,fps=FPS),open(f'v24/t{C}.json','w'),ensure_ascii=False)
print(n/FPS);[print(i,round(r['t'],2),round(r['d'],2),r['x']) for i,r in enumerate(info)]
