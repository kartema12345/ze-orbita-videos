import json,subprocess,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro('/home/claude/tts/kokoro-v1.0.onnx','/home/claude/tts/voices-v1.0.bin')
SR=44100;FPS=24
L=[('z','Nina! A Lua sumiu!',.2),
('n','Zé, o que foi que você apertou?',.2),
('z','Só esse botãozinho aqui, ó!',.25),
('n','Pois é. A Lua cheia brilha quase duas mil vezes mais que Vênus, que vem logo atrás dela na noite.',.2),
('z','Eu não enxergo nem o meu pé!',.3),
('n','E os bichos se confundem. Filhote de tartaruga usa o brilho da Lua na água pra achar o mar.',.2),
('z','Ei! O mar é pro outro lado, gente!',.35),
('z','Nina, meu barco encalhou! Cadê a maré cheia?',.2),
('n','Ficou com mais ou menos um terço do tamanho. Agora, quem puxa o mar é só o Sol.',.25),
('z','Tá. Escuro e sem maré. Acabou, né?',.25),
('n','Não. A Lua ajuda a segurar a inclinação da Terra. Sem ela, os cálculos indicam que o planeta balançaria bem mais.',.25),
('z','Opa! Quem inclinou o chão?!',.3),
('n','E a inclinação é que faz as estações. Ao longo de milhões de anos, o clima poderia ir de um extremo a outro.',.2),
('z','Tô congelando!|Agora tô fritando!',.3),
('z','Chega! Volta, Lua! Volta!',.45),
('n','Voltou. Só que ela já tá indo embora de verdade.',.2),
('z','Como assim, indo embora?!',.2),
('n','Quase quatro centímetros por ano. Mais ou menos o ritmo da sua unha crescendo.',.25),
('z','Ah, não! Essa eu vou amarrar!',.3),
('z','Opa, opa, opa!|Me segue, vai!|Alguém tem que me ajudar com essa corda!',.45),
('z','E você?|Se tivesse esse botão,|ia apagar o quê?|Me conta!',.75)]
# frases com | sao gravadas separadas, cada uma com ritmo proprio, para o convite soar falado
SP={'Tô congelando!':(1.05,.35),'Agora tô fritando!':(1.05,0),'Opa, opa, opa!':(1.12,.2),'Me segue, vai!':(1.0,.18),'Alguém tem que me ajudar com essa corda!':(1.06,0),'E você?':(.98,.2),'Se tivesse esse botão,':(1.03,.08),'ia apagar o quê?':(1.0,.3),'Me conta!':(1.0,0)}
F={'z':'asetrate=24000*1.07,aresample=44100,atempo=0.97','n':'aresample=44100,highpass=f=180,lowpass=f=7500,aecho=0.8:0.5:14:0.22'}
out=[];t=.15;out.append(np.zeros(int(SR*.15)));info=[]
for i,(w,x,g) in enumerate(L):
    if '|' in x:
        ps=[]
        for q in x.split('|'):
            y,sr=k.create(q,voice='pm_alex',speed=SP[q][0],lang='pt-br');ix=np.where(abs(y)>.01)[0];y=y[max(0,ix[0]-300):ix[-1]+900];ps+=[y/abs(y).max(),np.zeros(int(sr*SP[q][1]))]
        a=np.concatenate(ps);x=x.replace('|',' ')
    else:a,sr=k.create(x,voice='pm_alex' if w=='z' else 'pf_dora',speed=1.02 if w=='z' else .98,lang='pt-br')
    sf.write('v8/t.wav',a,sr);subprocess.run(['ffmpeg','-y','-v','error','-i','v8/t.wav','-af',F[w],'-ar','44100','-ac','1','v8/l.wav'],check=True)
    b,_=sf.read('v8/l.wav');b=b/abs(b).max()*.85
    info.append(dict(w=w,x=x,t=t,d=len(b)/SR));p=np.zeros(int(SR*(g+.1)));out+=[b,p];t+=(len(b)+len(p))/SR
v=np.concatenate(out);n=int(np.ceil(len(v)/SR*FPS));env=[]
for f in range(n):
    s=v[int(f/FPS*SR):int((f+1)/FPS*SR)];env.append(float(np.sqrt((s**2).mean())) if len(s) else 0)
m=np.percentile([e for e in env if e>.01],90);env=[round(min(1,e/m),3) for e in env]
sf.write('v8/voz.wav',v,SR);json.dump(dict(lines=info,env=env,frames=n,fps=FPS),open('v8/t.json','w'),ensure_ascii=False)
print(n/FPS);[print(i,round(r['t'],2),round(r['d'],2),r['x']) for i,r in enumerate(info)]
