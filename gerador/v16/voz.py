import json,subprocess,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro('/home/claude/tts/kokoro-v1.0.onnx','/home/claude/tts/voices-v1.0.bin')
SR=44100;FPS=24
L=[('z','Nina! Minha pizza tá virando macarrão!',.13),
('n','Zé, solta! Aquilo ali é um buraco negro!',.13),
('z','E por que o meu pé também tá esticando?!',.13),
('n','Porque ele puxa o pé muito mais forte que a cabeça. Chama espaguetificação!',.15),
('z','Ah, para! Esse nome não existe!',.13),
('n','Existe, sim! E esse é dos pequenos. Você nem chegava inteiro na borda!',.17),
('z','Então me arruma um maior!',.13),
('n','Tem um no centro da galáxia, com a massa de quatro milhões de sóis!',.17),
('z','Ué! Passei da borda e não senti nada!',.15),
('n','Nesse tamanho, dá pra passar inteiro. Ruim é voltar: nem a luz consegue!',.17),
('z','Tá, e quanto tempo eu tenho?',.13),
('n','Pela conta da Nasa, doze vírgula oito segundos até virar espaguete!',.17),
('z','Doze?! Não dá nem pra terminar a pizza!',.15),
('n','E eu, aqui de longe, te vejo quase parado. Você vai avermelhando, até sumir!',.17),
('z','Parado?! Eu tô caindo feito um doido!',.13),
('n','É que, perto do buraco, o tempo passa mais devagar!',.15),
('z','Então eu volto mais novo?!',.13),
('n','Se não cair, volta! Seis horas dando a volta nele, e você fica trinta e seis minutos mais novo que eu.',.17),
('z','Só isso?! A pizza demorou mais que isso pra chegar!',.15),
('n','E relaxa! O mais perto que a gente conhece fica a mil quinhentos e sessenta anos-luz.',.17),
('z','Ufa!|Então dá tempo de pedir outra!|Gente, me segue, vai! A Nina já desistiu de mim!',.35),
('z','E você?|Ia jogar o que nesse buraco?|Me conta!',.15)]
# frases com | sao gravadas separadas, cada uma com ritmo proprio
SP={'Ufa!':(.95,.2),'Então dá tempo de pedir outra!':(1.04,.28),'Gente, me segue, vai! A Nina já desistiu de mim!':(1.05,0),'E você?':(.98,.2),'Ia jogar o que nesse buraco?':(1.0,.3),'Me conta!':(1.0,0)}
F={'z':'asetrate=24000*1.07,aresample=44100,atempo=0.97','n':'aresample=44100,highpass=f=180,lowpass=f=7500,aecho=0.8:0.5:14:0.22'}
out=[];t=.15;out.append(np.zeros(int(SR*.15)));info=[]
for i,(w,x,g) in enumerate(L):
    if '|' in x:
        ps=[]
        for q in x.split('|'):
            y,sr=k.create(q,voice='pm_alex',speed=SP[q][0],lang='pt-br');ix=np.where(abs(y)>.01)[0];y=y[max(0,ix[0]-300):ix[-1]+900];ps+=[y/abs(y).max(),np.zeros(int(sr*SP[q][1]))]
        a=np.concatenate(ps);x=x.replace('|',' ')
    else:a,sr=k.create(x,voice='pm_alex' if w=='z' else 'pf_dora',speed=1.04 if w=='z' else 1.09,lang='pt-br')
    sf.write('v16/t.wav',a,sr);subprocess.run(['ffmpeg','-y','-v','error','-i','v16/t.wav','-af',F[w],'-ar','44100','-ac','1','v16/l.wav'],check=True)
    b,_=sf.read('v16/l.wav');b=b/abs(b).max()*.85
    info.append(dict(w=w,x=x,t=t,d=len(b)/SR));p=np.zeros(int(SR*(g+.1)));out+=[b,p];t+=(len(b)+len(p))/SR
v=np.concatenate(out);n=int(np.ceil(len(v)/SR*FPS));env=[]
for f in range(n):
    s=v[int(f/FPS*SR):int((f+1)/FPS*SR)];env.append(float(np.sqrt((s**2).mean())) if len(s) else 0)
m=np.percentile([e for e in env if e>.01],90);env=[round(min(1,e/m),3) for e in env]
sf.write('v16/voz.wav',v,SR);json.dump(dict(lines=info,env=env,frames=n,fps=FPS),open('v16/t.json','w'),ensure_ascii=False)
print(n/FPS);[print(i,round(r['t'],2),round(r['d'],2),r['x']) for i,r in enumerate(info)]
