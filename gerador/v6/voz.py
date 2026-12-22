import json,subprocess,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro('/home/claude/tts/kokoro-v1.0.onnx','/home/claude/tts/voices-v1.0.bin')
SR=44100;FPS=24
L=[('z','Nina! Cadê o chão?!',.25),
('n','Sumiu, Zé. Abriu um buraco que atravessa a Terra.',.2),
('z','Atravessa até onde?!',.2),
('n','Até o outro lado. São quase treze mil quilômetros de queda.',.25),
('z','Ah, então é só esperar. Fácil!',.25),
('n','O buraco mais fundo já cavado tem doze quilômetros. Lá, a pedra chega a cento e oitenta graus.',.2),
('z','Meu bumbum tá assando!',.3),
('n','E piora. Lá no fundo, o ar seria grosso feito sopa. Você ficaria preso no meio.',.25),
('z','Então tira esse ar daqui!',.25),
('n','Tirei. Só que a Terra gira. Você bateria na parede o caminho todo.',.2),
('z','Ai! Ui! Faz alguma coisa!',.3),
('n','Só daria certo de polo a polo. Mudei o buraco pro Polo Sul.',.25),
('z','Que frio! Cadê os pinguins?',.25),
('n','Pinguim mora no litoral. Pula logo!',.5),
('n','No centro, uns seis mil graus. E você passaria a mais de vinte e oito mil quilômetros por hora.',.2),
('z','Cadê o freio?!',.3),
('n','Nem precisa. Trinta e oito minutos depois do pulo, você sairia do outro lado.',.3),
('z','Cheguei! Polo Norte!|Ué. Tô caindo de novo?',.35),
('n','Ninguém te segurou. Sem ar, você iria e voltaria pra sempre.',.25),
('z','De novo não!|Gente, me segue aí!|Quem sabe alguém me puxa na volta!',.35),
('z','E você?|Se furasse o chão da sua casa, ia querer sair onde?|Me conta!',1.1)]
# frases com | sao gravadas separadas, cada uma com ritmo proprio, para o convite soar falado
SP={'Cheguei! Polo Norte!':(1.05,.45),'Ué. Tô caindo de novo?':(.98,0),'De novo não!':(1.1,.24),'Gente, me segue aí!':(1.02,.16),'Quem sabe alguém me puxa na volta!':(1.08,0),'E você?':(1.0,.2),'Se furasse o chão da sua casa, ia querer sair onde?':(1.06,.24),'Me conta!':(1.0,0)}
F={'z':'asetrate=24000*1.07,aresample=44100,atempo=0.97','n':'aresample=44100,highpass=f=180,lowpass=f=7500,aecho=0.8:0.5:14:0.22'}
out=[];t=.15;out.append(np.zeros(int(SR*.15)));info=[]
for i,(w,x,g) in enumerate(L):
    if '|' in x:
        ps=[]
        for q in x.split('|'):
            y,sr=k.create(q,voice='pm_alex',speed=SP[q][0],lang='pt-br');ix=np.where(abs(y)>.01)[0];y=y[max(0,ix[0]-300):ix[-1]+900];ps+=[y/abs(y).max(),np.zeros(int(sr*SP[q][1]))]
        a=np.concatenate(ps);x=x.replace('|',' ')
    else:a,sr=k.create(x,voice='pm_alex' if w=='z' else 'pf_dora',speed=1.02 if w=='z' else .98,lang='pt-br')
    sf.write('v6/t.wav',a,sr);subprocess.run(['ffmpeg','-y','-v','error','-i','v6/t.wav','-af',F[w],'-ar','44100','-ac','1','v6/l.wav'],check=True)
    b,_=sf.read('v6/l.wav');b=b/abs(b).max()*.85
    info.append(dict(w=w,x=x,t=t,d=len(b)/SR));p=np.zeros(int(SR*(g+.1)));out+=[b,p];t+=(len(b)+len(p))/SR
v=np.concatenate(out);n=int(np.ceil(len(v)/SR*FPS));env=[]
for f in range(n):
    s=v[int(f/FPS*SR):int((f+1)/FPS*SR)];env.append(float(np.sqrt((s**2).mean())) if len(s) else 0)
m=np.percentile([e for e in env if e>.01],90);env=[round(min(1,e/m),3) for e in env]
sf.write('v6/voz.wav',v,SR);json.dump(dict(lines=info,env=env,frames=n,fps=FPS),open('v6/t.json','w'),ensure_ascii=False)
print(n/FPS);[print(i,round(r['t'],2),round(r['d'],2),r['x']) for i,r in enumerate(info)]
