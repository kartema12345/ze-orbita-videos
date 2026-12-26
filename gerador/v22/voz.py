import json,subprocess,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro('/home/claude/tts/kokoro-v1.0.onnx','/home/claude/tts/voices-v1.0.bin')
SR=44100;FPS=24
L=[('z','Nina! A Lua virou Júpiter!',.12),
('n','Zé! Você trocou a Lua?! Ele fica quarenta vezes mais largo no céu!',.12),
('z','Eu só queria uma lua maior!|Ih! A água tá subindo!',.12),
('n','Claro! Ele puxa o mar mais de vinte e cinco mil vezes mais forte!',.13),
('z','Vinte e cinco MIL?!|E eu trouxe uma boia!',.12),
('n','E não é só o mar! Em Io, lua de Júpiter, até o chão sobe e desce! Até cem metros!',.13),
('z','Eu tô enjoado... de CHÃO!',.12),
('n','E de tanto esticar, esquenta! Io tem centenas de vulcões!',.13),
('z','Ainda bem que na minha praia não tem vul...|Ah, não!',.12),
('n','E piora! Agora quem manda é ele! A Terra vira lua de Júpiter!',.13),
('z','Eu moro numa LUA?!|E o aluguel, baixa?',.12),
('n','Uma volta nele daria um dia e meio! E olha pra trás: ele vai tapar o Sol!',.13),
('z','Quem apagou a luz?!',.12),
('n','É eclipse! O normal não chega a oito minutos! Esse duraria umas duas horas!',.13),
('z','Vou filmar!|Ué... meu celular fritou!',.12),
('n','É a radiação! Perto de Júpiter, ela estraga até câmera de nave!',.14),
('z','Esse planeta não faz NADA de bom?!',.12),
('n','Faz! Em Europa, outra lua dele, o mesmo puxão deve manter um mar embaixo do gelo!',.13),
('z','Um mar?! Tem praia?',.12),
('n','Deve ter o dobro da água da Terra! E uma nave já tá indo lá ver se dá pra ter vida!',.13),
('z','Tá, mas devolve a Lua!|Me segue, que esse controle tá doido!|Você trocava a Lua pelo quê?',.1)]
SP={'Eu só queria uma lua maior!':(1.06,.12),'Ih! A água tá subindo!':(1.1,0),'Vinte e cinco MIL?!':(1.05,.12),'E eu trouxe uma boia!':(1.06,0),'Ainda bem que na minha praia não tem vul...':(1.08,.22),'Ah, não!':(1.0,0),'Eu moro numa LUA?!':(1.05,.12),'E o aluguel, baixa?':(1.06,0),'Vou filmar!':(1.05,.3),'Ué... meu celular fritou!':(1.06,0),'Tá, mas devolve a Lua!':(1.1,.08),'Me segue, que esse controle tá doido!':(1.13,.08),'Você trocava a Lua pelo quê?':(1.1,0)}
Y=lambda x:x.replace('Io','Íu').replace('MIL','mil').replace('CHÃO','chão').replace('LUA','lua').replace('NADA','nada').replace('vul...','vul')
F={'v':'asetrate=24000*0.77,aresample=44100,atempo=1.3,bass=g=4:f=140,aecho=0.8:0.6:22:0.2','s':'anull','z':'asetrate=24000*1.07,aresample=44100,atempo=0.97','n':'aresample=44100,highpass=f=180,lowpass=f=7500,aecho=0.8:0.5:14:0.22'}
EV=[];out=[];t=.15;out.append(np.zeros(int(SR*.15)));info=[]
for i,(w,x,g) in enumerate(L):
    if '|' in x:
        ps=[]
        for q in x.split('|'):
            y,sr=k.create(Y(q),voice='pm_alex',speed=SP[q][0],lang='pt-br');ix=np.where(abs(y)>.01)[0];y=y[max(0,ix[0]-300):ix[-1]+900];ps+=[y/abs(y).max(),np.zeros(int(sr*SP[q][1]))]
        a=np.concatenate(ps);x=x.replace('|',' ')
    else:a,sr=k.create(Y(x),voice='pm_alex' if w!='n' else 'pf_dora',speed=1.04 if w!='n' else 1.09,lang='pt-br')
    sf.write('v22/t.wav',a,sr);subprocess.run(['ffmpeg','-y','-v','error','-i','v22/t.wav','-af',F[w],'-ar','44100','-ac','1','v22/l.wav'],check=True)
    b,_=sf.read('v22/l.wav');b=b/abs(b).max()*.85;E0=b
    if w=='s':b=b*0
    info.append(dict(w=w,x=x,t=t,d=len(b)/SR));p=np.zeros(int(SR*(g+.1)));out+=[b,p];EV.append((t,E0));t+=(len(b)+len(p))/SR
v=np.concatenate(out);n=int(np.ceil(len(v)/SR*FPS));env=[]
for f in range(n):
    s=v[int(f/FPS*SR):int((f+1)/FPS*SR)];env.append(float(np.sqrt((s**2).mean())) if len(s) else 0)
for (q,E),r in zip(EV,info):
    if r['w']=='s':
        for f in range(int(q*FPS),int((q+r['d'])*FPS)):
            y=E[max(0,int((f/FPS-q)*SR)):int(((f+1)/FPS-q)*SR)]
            if len(y):env[f]=float(np.sqrt((y**2).mean()))
m=np.percentile([e for e in env if e>.01],90);env=[round(min(1,e/m),3) for e in env]
sf.write('v22/voz.wav',v,SR);json.dump(dict(lines=info,env=env,frames=n,fps=FPS),open('v22/t.json','w'),ensure_ascii=False)
print(n/FPS);[print(i,round(r['t'],2),round(r['d'],2),r['x']) for i,r in enumerate(info)]
