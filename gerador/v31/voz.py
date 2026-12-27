import json,subprocess,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro('/home/claude/tts/kokoro-v1.0.onnx','/home/claude/tts/voices-v1.0.bin')
SR=44100;FPS=24
# versao: '' (normal, quatro redes) ou 'c' (curta, so YouTube). uso: python3 v31/voz.py [c]
import sys
C=sys.argv[1] if len(sys.argv)>1 else ''
# (quem, fala, pausa, cena)
LN=[('z','Nina! Trocaram a minha Lua por Saturno!',.06,'abre'),
('n','Zé, sai daí! A sua rede tá rasgando!',.06,'rasga'),
('z','E por que o poste tá entortando?!',.06,'poste'),
('n','A maré de Saturno é tão forte que poderia até sacudir o chão!',.1,'telha'),
('z','Ai! Caí! Ué... já amanheceu?!',.1,'cai'),
('n','Não! É Saturno cheio! Bem mais claro que a Lua cheia!',.08,'cheio'),
('z','E como é que eu durmo?|Você dorme com luz acesa ou no breu?',.08,'escolha'),
('z','Eu, de luz acesa!',.06,'acesa'),
('n','Eu, só no breu!',.1,'breu'),
('n','E ele ficaria enorme! Dava pra enfileirar trinta e cinco Luas na frente dele! Com os anéis, mais de setenta!',.1,'luas'),
('z','E esse anel é feito de quê?',.08,'anel'),
('n','De pedacinhos de gelo! Tem grão de poeira e tem bloco do tamanho de uma casa!',.1,'gelo'),
('z','Oba! Então dá pra gelar o meu suco!',.1,'suco'),
('z','Mas toda noite vai ser clara assim?',.08,'toda'),
('n','Não! Ele teria fases, igual à Lua! Só que todas passariam em menos de três dias!',.1,'fases'),
('z','E a Terra não se despedaça?',.08,'quebra'),
('n','Não! A gente ainda tá umas cinco vezes além do limite!',.1,'limite'),
('n','O problema é outro: essa vaga já tem dona! Dione, uma lua de Saturno, gira quase nessa distância!',.1,'dona'),
('z','Nina... ela tá vindo pra cá?!',.08,'vem'),
('n','Se os caminhos se cruzassem, ela passaria raspando! E poderia até bater!',.1,'raspa'),
('z','Me segue, que essa noite eu não durmo!|Eu quero luz acesa! E você?',.1,'fim')]
L=LN
SP={'E como é que eu durmo?':(1.12,.12),'Você dorme com luz acesa ou no breu?':(1.12,0),'Me segue, que essa noite eu não durmo!':(1.13,.08),'Eu quero luz acesa! E você?':(1.1,0)}
Y=lambda x:x.replace('Dione','Diône')
F={'v':'asetrate=24000*0.77,aresample=44100,atempo=1.3,bass=g=4:f=140,aecho=0.8:0.6:22:0.2','s':'anull','z':'asetrate=24000*1.07,aresample=44100,atempo=0.97','n':'aresample=44100,highpass=f=180,lowpass=f=7500,aecho=0.8:0.5:14:0.22'}
EV=[];out=[];t=.15;out.append(np.zeros(int(SR*.15)));info=[]
for i,(w,x,g,ce) in enumerate(L):
    if '|' in x:
        ps=[]
        for q in x.split('|'):
            y,sr=k.create(Y(q),voice='pm_alex',speed=SP[q][0],lang='pt-br');ix=np.where(abs(y)>.01)[0];y=y[max(0,ix[0]-300):ix[-1]+900];ps+=[y/abs(y).max(),np.zeros(int(sr*SP[q][1]))]
        a=np.concatenate(ps);x=x.replace('|',' ')
    else:a,sr=k.create(Y(x),voice='pm_alex' if w!='n' else 'pf_dora',speed=1.04 if w!='n' else 1.09,lang='pt-br')
    sf.write('v31/t.wav',a,sr);subprocess.run(['ffmpeg','-y','-v','error','-i','v31/t.wav','-af',F[w],'-ar','44100','-ac','1','v31/l.wav'],check=True)
    b,_=sf.read('v31/l.wav');b=b/abs(b).max()*.85;E0=b
    if w=='s':b=b*0
    info.append(dict(w=w,k=ce,x=x.replace('trinta e cinco','35').replace('mais de setenta','mais de 70').replace('três dias','3 dias').replace('cinco vezes','5 vezes'),t=t,d=len(b)/SR));p=np.zeros(int(SR*(g+.1)));out+=[b,p];EV.append((t,E0));t+=(len(b)+len(p))/SR
v=np.concatenate(out);n=int(np.ceil(len(v)/SR*FPS));env=[]
for f in range(n):
    s=v[int(f/FPS*SR):int((f+1)/FPS*SR)];env.append(float(np.sqrt((s**2).mean())) if len(s) else 0)
for (q,E),r in zip(EV,info):
    if r['w']=='s':
        for f in range(int(q*FPS),int((q+r['d'])*FPS)):
            y=E[max(0,int((f/FPS-q)*SR)):int(((f+1)/FPS-q)*SR)]
            if len(y):env[f]=float(np.sqrt((y**2).mean()))
m=np.percentile([e for e in env if e>.01],90);env=[round(min(1,e/m),3) for e in env]
sf.write(f'v31/voz{C}.wav',v,SR);json.dump(dict(lines=info,env=env,frames=n,fps=FPS),open(f'v31/t{C}.json','w'),ensure_ascii=False)
print(n/FPS);[print(i,round(r['t'],2),round(r['d'],2),r['x']) for i,r in enumerate(info)]
