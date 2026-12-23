import json,subprocess,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro('/home/claude/tts/kokoro-v1.0.onnx','/home/claude/tts/voices-v1.0.bin')
SR=44100;FPS=24
L=[('z','Nina! O avião não sobe!',.2),
('n','Claro, Zé. Você tá em Marte. O ar daqui é fininho demais.',.2),
('z','E agora, o que eu faço?!',.2),
('n','Corre! Na Terra, uns trezentos por hora bastam. Aqui, precisaria passar de mil e duzentos.',.2),
('z','Acabou a pista!',.75),
('n','Tenta Vênus. Lá o ar é tão grosso que uns quarenta por hora bastariam.',.25),
('z','Decolei! Eu sou piloto!',.25),
('n','Só que o chão passa dos quatrocentos e sessenta graus. Derrete até chumbo.',.2),
('z','Nina, tá saindo fumaça de mim!',.25),
('n','E o motor apagou. Sem oxigênio no ar, o combustível não queima.',.2),
('z','Então me tira daqui!',.35),
('z','Ufa! Júpiter! Cadê a pista?',.25),
('n','Não tem. Aqui não tem nem chão. É gás até lá embaixo, com vento de mais de seiscentos por hora.',.2),
('z','O avião tá encolhendo!',.25),
('n','É a pressão. Uma sonda da Nasa só aguentou uma hora caindo aí.',.25),
('z','Chega! Eu desisto de avião!',.35),
('n','Ótimo. Em Titã, uma lua de Saturno, você nem precisa de avião. Bastaria pôr asas nos braços.',.25),
('z','Eu tô voando!|Nina, eu sou um passarinho!',.25),
('n','O ar é quatro vezes mais denso que o nosso, e a gravidade é um sétimo.',.25),
('z','Ai, ai, ai!|Ó, me segue aí,|que eu ainda não aprendi a pousar!',.45),
('z','Tá, e você?|Se tivesse asas, ia voar pra onde primeiro?|Me conta!',1.1)]
# frases com | sao gravadas separadas, cada uma com ritmo proprio, para o convite soar falado
SP={'Eu tô voando!':(1.02,.3),'Nina, eu sou um passarinho!':(1.0,0),'Ai, ai, ai!':(1.12,.2),'Ó, me segue aí,':(1.0,.1),'que eu ainda não aprendi a pousar!':(1.07,0),'Tá, e você?':(.98,.22),'Se tivesse asas, ia voar pra onde primeiro?':(1.05,.25),'Me conta!':(1.0,0)}
F={'z':'asetrate=24000*1.07,aresample=44100,atempo=0.97','n':'aresample=44100,highpass=f=180,lowpass=f=7500,aecho=0.8:0.5:14:0.22'}
out=[];t=.15;out.append(np.zeros(int(SR*.15)));info=[]
for i,(w,x,g) in enumerate(L):
    if '|' in x:
        ps=[]
        for q in x.split('|'):
            y,sr=k.create(q,voice='pm_alex',speed=SP[q][0],lang='pt-br');ix=np.where(abs(y)>.01)[0];y=y[max(0,ix[0]-300):ix[-1]+900];ps+=[y/abs(y).max(),np.zeros(int(sr*SP[q][1]))]
        a=np.concatenate(ps);x=x.replace('|',' ')
    else:a,sr=k.create(x,voice='pm_alex' if w=='z' else 'pf_dora',speed=1.02 if w=='z' else .98,lang='pt-br')
    sf.write('v7/t.wav',a,sr);subprocess.run(['ffmpeg','-y','-v','error','-i','v7/t.wav','-af',F[w],'-ar','44100','-ac','1','v7/l.wav'],check=True)
    b,_=sf.read('v7/l.wav');b=b/abs(b).max()*.85
    info.append(dict(w=w,x=x,t=t,d=len(b)/SR));p=np.zeros(int(SR*(g+.1)));out+=[b,p];t+=(len(b)+len(p))/SR
v=np.concatenate(out);n=int(np.ceil(len(v)/SR*FPS));env=[]
for f in range(n):
    s=v[int(f/FPS*SR):int((f+1)/FPS*SR)];env.append(float(np.sqrt((s**2).mean())) if len(s) else 0)
m=np.percentile([e for e in env if e>.01],90);env=[round(min(1,e/m),3) for e in env]
sf.write('v7/voz.wav',v,SR);json.dump(dict(lines=info,env=env,frames=n,fps=FPS),open('v7/t.json','w'),ensure_ascii=False)
print(n/FPS);[print(i,round(r['t'],2),round(r['d'],2),r['x']) for i,r in enumerate(info)]
