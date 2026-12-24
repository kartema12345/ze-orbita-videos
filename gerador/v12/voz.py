import json,subprocess,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro('/home/claude/tts/kokoro-v1.0.onnx','/home/claude/tts/voices-v1.0.bin')
SR=44100;FPS=24
L=[('z','Nina, tem dois sóis no céu!',.2),
('n','Um deles é o asteroide dos dinossauros. E tá vindo pra cá!',.2),
('z','Calma! Eu trouxe uma luva!',.2),
('n','Ele tem mais de dez quilômetros. É maior que o Everest!',.2),
('z','Ih... não vai caber na luva.',.2),
('n','E vem a sessenta e quatro mil quilômetros por hora!',.55),
('z','Caiu lá longe! Ufa, escapei!',.2),
('n','Escapou nada! Mesmo a mil quilômetros, em oito minutos chove pedra quente.',.2),
('z','Ai! Ai! Meu churrasco passou do ponto!',.2),
('n','E perto do impacto, a onda passa de um quilômetro de altura!',.2),
('z','E eu só trouxe uma pranchinha!',.25),
('n','E isso nem é o pior. A fuligem tapa o Sol por quase dois anos!',.2),
('z','Dois anos no escuro?! E que frio é esse?',.2),
('n','Em terra, uns vinte e oito graus a menos. Três em cada quatro espécies sumiram.',.25),
('z','E quem foi que escapou?',.2),
('n','Quem cabia num buraco. Tipo a sua tatatataravó!',.25),
('z','Vovó?! A senhora tem o meu nariz!',.3),
('n','E hoje dá pra tentar desviar. A Nasa já bateu uma nave num asteroide e mudou a órbita dele!',.2),
('z','Então eu guardo a luva?',.2),
('n','Guarda! Uns noventa e cinco por cento dos gigantes já foram achados. Nenhum deve bater aqui nos próximos cem anos.',.35),
('z','Opa! Peguei!|Viu? Salvei o planeta!|Me segue, que alguém tem que espalhar isso!',.35),
('z','E você?|Se no buraco coubesse só mais um,|levava quem?|Me conta!',.45)]
# frases com | sao gravadas separadas, cada uma com ritmo proprio
SP={'Opa! Peguei!':(1.0,.22),'Viu? Salvei o planeta!':(1.04,.2),'Me segue, que alguém tem que espalhar isso!':(1.06,0),'E você?':(.98,.2),'Se no buraco coubesse só mais um,':(1.04,.1),'levava quem?':(1.0,.3),'Me conta!':(1.0,0)}
F={'z':'asetrate=24000*1.07,aresample=44100,atempo=0.97','n':'aresample=44100,highpass=f=180,lowpass=f=7500,aecho=0.8:0.5:14:0.22'}
out=[];t=.15;out.append(np.zeros(int(SR*.15)));info=[]
for i,(w,x,g) in enumerate(L):
    if '|' in x:
        ps=[]
        for q in x.split('|'):
            y,sr=k.create(q,voice='pm_alex',speed=SP[q][0],lang='pt-br');ix=np.where(abs(y)>.01)[0];y=y[max(0,ix[0]-300):ix[-1]+900];ps+=[y/abs(y).max(),np.zeros(int(sr*SP[q][1]))]
        a=np.concatenate(ps);x=x.replace('|',' ')
    else:a,sr=k.create(x,voice='pm_alex' if w=='z' else 'pf_dora',speed=1.04 if w=='z' else 1.05,lang='pt-br')
    sf.write('v12/t.wav',a,sr);subprocess.run(['ffmpeg','-y','-v','error','-i','v12/t.wav','-af',F[w],'-ar','44100','-ac','1','v12/l.wav'],check=True)
    b,_=sf.read('v12/l.wav');b=b/abs(b).max()*.85
    info.append(dict(w=w,x=x,t=t,d=len(b)/SR));p=np.zeros(int(SR*(g+.1)));out+=[b,p];t+=(len(b)+len(p))/SR
v=np.concatenate(out);n=int(np.ceil(len(v)/SR*FPS));env=[]
for f in range(n):
    s=v[int(f/FPS*SR):int((f+1)/FPS*SR)];env.append(float(np.sqrt((s**2).mean())) if len(s) else 0)
m=np.percentile([e for e in env if e>.01],90);env=[round(min(1,e/m),3) for e in env]
sf.write('v12/voz.wav',v,SR);json.dump(dict(lines=info,env=env,frames=n,fps=FPS),open('v12/t.json','w'),ensure_ascii=False)
print(n/FPS);[print(i,round(r['t'],2),round(r['d'],2),r['x']) for i,r in enumerate(info)]
