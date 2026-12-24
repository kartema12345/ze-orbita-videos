import json,subprocess,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro('/home/claude/tts/kokoro-v1.0.onnx','/home/claude/tts/voices-v1.0.bin')
SR=44100;FPS=24
L=[('z','Nina! A bola derreteu no meu pé!',.15),
('n','Zé, isso é Vênus! Aqui passa de quatrocentos e sessenta graus!',.13),
('z','E por que essa outra tá murchando?!',.13),
('n','É o ar! Ele aperta noventa vezes mais que o da Terra. E esse nem é o pior campo!',.17),
('z','Mercúrio! Sem ar pra atrapalhar! Lá vai!',.15),
('n','Olha isso! Duzentos metros! Na Terra, esse chute nem chegava a cinquenta.',.17),
('z','Marte! Falta perigosa! Vou bater com efeito!',.13),
('n','Esquece! O ar é tão fininho que a bola quase não faz curva. Ela vai re...',.03),
('z','Opa! Desculpa, Nina!',.13),
('n','Cartão amarelo! Próximo campo: Júpiter!',.15),
('z','Ué! Cadê o gramado?!',.13),
('n','Não tem chão! A bola cai, cai, cai, até a pressão esmagar tudo.',.17),
('z','Netuno! Preparou, chutou e... gol contra?!',.13),
('n','Foi o vento! Aqui ele chega a dois mil quilômetros por hora!',.15),
('z','Eu só quero um campinho sem vento!',.13),
('n','Tem Deimos, uma lua de Marte. Mas chuta fraquinho!',.15),
('z','Fraquinho? Eu sou o camisa dez!',.25),
('n','Zé! Passou de vinte por hora, ela escapa da gravidade! Essa não volta mais!',.17),
('z','E no espaço, já jogaram bola de verdade?',.13),
('n','Já! Em dois mil e dezoito, na Estação Espacial. E a bola foi parar na abertura da Copa!',.17),
('z','Na Copa?!|E a minha sumiu no espaço!|Gente, segue o Zé, vai! Meu time tá sem goleiro!',.35),
('z','E você?|Ia bater um pênalti em qual planeta?|Me conta!',.15)]
# frases com | sao gravadas separadas, cada uma com ritmo proprio
SP={'Na Copa?!':(1.0,.18),'E a minha sumiu no espaço!':(1.03,.28),'Gente, segue o Zé, vai! Meu time tá sem goleiro!':(1.05,0),'E você?':(.98,.2),'Ia bater um pênalti em qual planeta?':(1.03,.3),'Me conta!':(1.0,0)}
F={'z':'asetrate=24000*1.07,aresample=44100,atempo=0.97','n':'aresample=44100,highpass=f=180,lowpass=f=7500,aecho=0.8:0.5:14:0.22'}
out=[];t=.15;out.append(np.zeros(int(SR*.15)));info=[]
for i,(w,x,g) in enumerate(L):
    if '|' in x:
        ps=[]
        for q in x.split('|'):
            y,sr=k.create(q,voice='pm_alex',speed=SP[q][0],lang='pt-br');ix=np.where(abs(y)>.01)[0];y=y[max(0,ix[0]-300):ix[-1]+900];ps+=[y/abs(y).max(),np.zeros(int(sr*SP[q][1]))]
        a=np.concatenate(ps);x=x.replace('|',' ')
    else:a,sr=k.create(x,voice='pm_alex' if w=='z' else 'pf_dora',speed=1.04 if w=='z' else 1.09,lang='pt-br')
    sf.write('v15/t.wav',a,sr);subprocess.run(['ffmpeg','-y','-v','error','-i','v15/t.wav','-af',F[w],'-ar','44100','-ac','1','v15/l.wav'],check=True)
    b,_=sf.read('v15/l.wav');b=b/abs(b).max()*.85
    info.append(dict(w=w,x=x,t=t,d=len(b)/SR));p=np.zeros(int(SR*(g+.1)));out+=[b,p];t+=(len(b)+len(p))/SR
v=np.concatenate(out);n=int(np.ceil(len(v)/SR*FPS));env=[]
for f in range(n):
    s=v[int(f/FPS*SR):int((f+1)/FPS*SR)];env.append(float(np.sqrt((s**2).mean())) if len(s) else 0)
m=np.percentile([e for e in env if e>.01],90);env=[round(min(1,e/m),3) for e in env]
sf.write('v15/voz.wav',v,SR);json.dump(dict(lines=info,env=env,frames=n,fps=FPS),open('v15/t.json','w'),ensure_ascii=False)
print(n/FPS);[print(i,round(r['t'],2),round(r['d'],2),r['x']) for i,r in enumerate(info)]
