import json,subprocess,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro('/home/claude/tts/kokoro-v1.0.onnx','/home/claude/tts/voices-v1.0.bin')
SR=44100;FPS=24
L=[('z','Nina! A Terra freou!',.2),
('n','E você, não! Aí no Equador, você girava a quase mil e setecentos quilômetros por hora.',.2),
('z','Por isso eu tô voando de lado?!',.25),
('n','Isso. O chão parou, mas você, o ar e o mar, não.',.2),
('z','Eita! Aquilo ali era uma vaca?!',.2),
('n','O vento varreria quase tudo. Só fica o que tá preso na rocha.',.2),
('z','Então eu fico preso na rocha!|Passou?',.25),
('n','O vento, sim. Agora vem o mar.',.25),
('n','E o giro segura uma barriga de água no Equador, com uns oito quilômetros de altura.',.2),
('z','A Terra tem barriga?!',.25),
('n','Tem. Sem o giro, essa água iria pros polos, e o fundo do mar viraria chão.',.25),
('z','Ué, cadê a praia que tava aqui?',.25),
('n','Foi cobrir quase todo o Canadá, a Europa e a Rússia.',.25),
('z','Tá bom. Vou dormir, que passa.',.25),
('n','Boa sorte! Seriam seis meses de Sol, e depois seis meses de noite.',.25),
('z','Seis meses?! Eu só trouxe um pijama!',.25),
('n','Calma, ela não vai parar. Mas tá freando de verdade! A Lua estica o dia em quase dois milésimos de segundo por século.',.25),
('z','Então o dia dos dinossauros era mais curto?',.2),
('n','Era! Há setenta milhões de anos, durava vinte e três horas e meia.',.2),
('z','Gira, gira, gira!|Me segue agora, vai,|que eu não posso parar pra pedir de novo!',.35),
('z','E você?|Num dia de seis meses,|ia fazer o quê primeiro?|Me conta!',.65)]
# frases com | sao gravadas separadas, cada uma com ritmo proprio, para o convite soar falado
SP={'Então eu fico preso na rocha!':(1.05,.55),'Passou?':(.95,0),'Gira, gira, gira!':(1.1,.2),'Me segue agora, vai,':(1.02,.08),'que eu não posso parar pra pedir de novo!':(1.08,0),'E você?':(.98,.2),'Num dia de seis meses,':(1.02,.08),'ia fazer o quê primeiro?':(1.0,.3),'Me conta!':(1.0,0)}
F={'z':'asetrate=24000*1.07,aresample=44100,atempo=0.97','n':'aresample=44100,highpass=f=180,lowpass=f=7500,aecho=0.8:0.5:14:0.22'}
out=[];t=.15;out.append(np.zeros(int(SR*.15)));info=[]
for i,(w,x,g) in enumerate(L):
    if '|' in x:
        ps=[]
        for q in x.split('|'):
            y,sr=k.create(q,voice='pm_alex',speed=SP[q][0],lang='pt-br');ix=np.where(abs(y)>.01)[0];y=y[max(0,ix[0]-300):ix[-1]+900];ps+=[y/abs(y).max(),np.zeros(int(sr*SP[q][1]))]
        a=np.concatenate(ps);x=x.replace('|',' ')
    else:a,sr=k.create(x,voice='pm_alex' if w=='z' else 'pf_dora',speed=1.02 if w=='z' else .98,lang='pt-br')
    sf.write('v9/t.wav',a,sr);subprocess.run(['ffmpeg','-y','-v','error','-i','v9/t.wav','-af',F[w],'-ar','44100','-ac','1','v9/l.wav'],check=True)
    b,_=sf.read('v9/l.wav');b=b/abs(b).max()*.85
    info.append(dict(w=w,x=x,t=t,d=len(b)/SR));p=np.zeros(int(SR*(g+.1)));out+=[b,p];t+=(len(b)+len(p))/SR
v=np.concatenate(out);n=int(np.ceil(len(v)/SR*FPS));env=[]
for f in range(n):
    s=v[int(f/FPS*SR):int((f+1)/FPS*SR)];env.append(float(np.sqrt((s**2).mean())) if len(s) else 0)
m=np.percentile([e for e in env if e>.01],90);env=[round(min(1,e/m),3) for e in env]
sf.write('v9/voz.wav',v,SR);json.dump(dict(lines=info,env=env,frames=n,fps=FPS),open('v9/t.json','w'),ensure_ascii=False)
print(n/FPS);[print(i,round(r['t'],2),round(r['d'],2),r['x']) for i,r in enumerate(info)]
