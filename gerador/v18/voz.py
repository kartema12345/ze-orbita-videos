import json,subprocess,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro('/home/claude/tts/kokoro-v1.0.onnx','/home/claude/tts/voices-v1.0.bin')
SR=44100;FPS=24
L=[('z','Nina! O presente pegou fogo na minha mão!',.12),
('n','Claro, Zé! Você tá entregando rápido demais!',.12),
('z','Ai, não! Agora foi o saco inteiro!',.13),
('z','Mas eu prometi ajudar o Papai Noel!',.12),
('n','São uns setecentos milhões de crianças! Em uma noite só!',.13),
('z','Uma noite?! Não dá tempo!',.12),
('n','Dá pra esticar! Fugindo do amanhecer, de fuso em fuso, a noite rende trinta e uma horas!',.13),
('z','Trinta e uma horas? Ah, então é moleza!',.12),
('n','Moleza? São mais de seis mil crianças por segundo!',.13),
('z','Por segundo?! Pisa fundo, trenó!',.13),
('n','Pelos cálculos, são dez milhões de quilômetros por hora!',.13),
('z','Eita! Aquilo ali era a Lua?!',.12),
('n','Era! Nessa velocidade, ela fica a pouco mais de dois minutos!',.15),
('z','Nina, por que tá tão quente aqui?!',.12),
('n','É o ar! Uma nave voltando da Lua passa de dois mil e setecentos graus. E você tá duzentas e cinquenta vezes mais rápido!',.15),
('z','E esse saco? Pesa quanto?!',.12),
('n','Com um quilo por presente? Mais que cem mil elefantes!',.15),
('z','Desisto! Como é que o Papai Noel consegue?!',.13),
('n','Aí é segredo dele! Mas quem corre assim envelhece mais devagar. Ele voltaria uns cinco segundos mais novo!',.17),
('z','Nina, olha! Ele já entregou tudo! Até o meu!',.13),
('z','Um extintor?!|Gente, segue o Zé, que ele me conhece bem!|E você?|Entregava o primeiro presente pra quem?',.12)]
# frases com | sao gravadas separadas, cada uma com ritmo proprio
SP={'Um extintor?!':(1.0,.18),'Gente, segue o Zé, que ele me conhece bem!':(1.07,.16),'E você?':(1.0,.13),'Entregava o primeiro presente pra quem?':(1.04,0)}
F={'z':'asetrate=24000*1.07,aresample=44100,atempo=0.97','n':'aresample=44100,highpass=f=180,lowpass=f=7500,aecho=0.8:0.5:14:0.22'}
out=[];t=.15;out.append(np.zeros(int(SR*.15)));info=[]
for i,(w,x,g) in enumerate(L):
    if '|' in x:
        ps=[]
        for q in x.split('|'):
            y,sr=k.create(q,voice='pm_alex',speed=SP[q][0],lang='pt-br');ix=np.where(abs(y)>.01)[0];y=y[max(0,ix[0]-300):ix[-1]+900];ps+=[y/abs(y).max(),np.zeros(int(sr*SP[q][1]))]
        a=np.concatenate(ps);x=x.replace('|',' ')
    else:a,sr=k.create(x,voice='pm_alex' if w=='z' else 'pf_dora',speed=1.04 if w=='z' else 1.09,lang='pt-br')
    sf.write('v18/t.wav',a,sr);subprocess.run(['ffmpeg','-y','-v','error','-i','v18/t.wav','-af',F[w],'-ar','44100','-ac','1','v18/l.wav'],check=True)
    b,_=sf.read('v18/l.wav');b=b/abs(b).max()*.85
    info.append(dict(w=w,x=x,t=t,d=len(b)/SR));p=np.zeros(int(SR*(g+.1)));out+=[b,p];t+=(len(b)+len(p))/SR
v=np.concatenate(out);n=int(np.ceil(len(v)/SR*FPS));env=[]
for f in range(n):
    s=v[int(f/FPS*SR):int((f+1)/FPS*SR)];env.append(float(np.sqrt((s**2).mean())) if len(s) else 0)
m=np.percentile([e for e in env if e>.01],90);env=[round(min(1,e/m),3) for e in env]
sf.write('v18/voz.wav',v,SR);json.dump(dict(lines=info,env=env,frames=n,fps=FPS),open('v18/t.json','w'),ensure_ascii=False)
print(n/FPS);[print(i,round(r['t'],2),round(r['d'],2),r['x']) for i,r in enumerate(info)]
