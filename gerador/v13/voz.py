import json,subprocess,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro('/home/claude/tts/kokoro-v1.0.onnx','/home/claude/tts/voices-v1.0.bin')
SR=44100;FPS=24
L=[('z','Nina! Essa porta não era o banheiro!',.2),
('n','Zé, você saiu da nave de pijama! Tem uns dez segundos!',.2),
('z','Dez segundos pra quê?!',.2),
('n','Pra ficar acordado! Sem ar, o cérebro apaga em até quinze segundos.',.2),
('z','Então eu prendo a respiração!',.25),
('n','Não! O ar preso machuca o pulmão. Solta! E o pior nem chegou.',.3),
('z','Ué... por que eu tô crescendo?!',.2),
('n','A água do seu corpo tá virando vapor. Dá pra inchar até o dobro do volume!',.2),
('z','Eu vou explodir?!',.2),
('n','Não! Isso é coisa de filme. A sua pele segura.',.2),
('z','E por que a minha língua tá borbulhando?',.2),
('n','É a saliva fervendo! Nos anos sessenta, um técnico passou por isso num teste da Nasa. E ficou bem!',.25),
('z','Peraí! Eu não ia virar picolé?',.2),
('n','Também não! Sem ar, o calor quase não tem pra onde fugir. É tipo uma garrafa térmica!',.2),
('z','Ah, então vou pegar um solzinho!',.2),
('n','Sai daí! No sol, o equipamento pode passar de cem graus. E cadê o filtro solar?',.25),
('z','Nina... quem apagou a luz?',.3),
('n','Peguei! Em até noventa segundos, quase sempre dá pra se recuperar.',.3),
('z','Ufa! E alguém já foi sem traje e voltou?',.2),
('n','Já! O tardígrado. O bichinho passou dez dias no vácuo e voltou vivo!',.25),
('z','Dez dias?!|E eu só queria fazer xixi!|Ó, me segue aí, vai, que eu ainda não achei o banheiro!',.35),
('z','E você?|Se só desse pra levar uma coisa pro espaço,|levava o quê?|Me conta!',.15)]
# frases com | sao gravadas separadas, cada uma com ritmo proprio
SP={'Dez dias?!':(1.0,.2),'E eu só queria fazer xixi!':(1.03,.25),'Ó, me segue aí, vai, que eu ainda não achei o banheiro!':(1.06,0),'E você?':(.98,.2),'Se só desse pra levar uma coisa pro espaço,':(1.04,.1),'levava o quê?':(1.0,.3),'Me conta!':(1.0,0)}
F={'z':'asetrate=24000*1.07,aresample=44100,atempo=0.97','n':'aresample=44100,highpass=f=180,lowpass=f=7500,aecho=0.8:0.5:14:0.22'}
out=[];t=.15;out.append(np.zeros(int(SR*.15)));info=[]
for i,(w,x,g) in enumerate(L):
    if '|' in x:
        ps=[]
        for q in x.split('|'):
            y,sr=k.create(q,voice='pm_alex',speed=SP[q][0],lang='pt-br');ix=np.where(abs(y)>.01)[0];y=y[max(0,ix[0]-300):ix[-1]+900];ps+=[y/abs(y).max(),np.zeros(int(sr*SP[q][1]))]
        a=np.concatenate(ps);x=x.replace('|',' ')
    else:a,sr=k.create(x,voice='pm_alex' if w=='z' else 'pf_dora',speed=1.04 if w=='z' else 1.09,lang='pt-br')
    sf.write('v13/t.wav',a,sr);subprocess.run(['ffmpeg','-y','-v','error','-i','v13/t.wav','-af',F[w],'-ar','44100','-ac','1','v13/l.wav'],check=True)
    b,_=sf.read('v13/l.wav');b=b/abs(b).max()*.85
    info.append(dict(w=w,x=x,t=t,d=len(b)/SR));p=np.zeros(int(SR*(g+.1)));out+=[b,p];t+=(len(b)+len(p))/SR
v=np.concatenate(out);n=int(np.ceil(len(v)/SR*FPS));env=[]
for f in range(n):
    s=v[int(f/FPS*SR):int((f+1)/FPS*SR)];env.append(float(np.sqrt((s**2).mean())) if len(s) else 0)
m=np.percentile([e for e in env if e>.01],90);env=[round(min(1,e/m),3) for e in env]
sf.write('v13/voz.wav',v,SR);json.dump(dict(lines=info,env=env,frames=n,fps=FPS),open('v13/t.json','w'),ensure_ascii=False)
print(n/FPS);[print(i,round(r['t'],2),round(r['d'],2),r['x']) for i,r in enumerate(info)]
