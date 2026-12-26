import json,subprocess,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro('/home/claude/tts/kokoro-v1.0.onnx','/home/claude/tts/voices-v1.0.bin')
SR=44100;FPS=24
# versao: '' (normal, quatro redes) ou 'c' (curta, so YouTube). uso: python3 v26/voz.py [c]
import sys
C=sys.argv[1] if len(sys.argv)>1 else ''
# (quem, fala, pausa, cena)
LN=[('z','Nina! Meu tobogã tá derretendo! E eu tô em cima!',.1,'abre'),
('n','É que aqui é Vênus, Zé! Quatrocentos e sessenta graus! Plástico vira sopa!',.1,'venus'),
('z','Ai, grudou no meu traseiro!',.1,'grudou'),
('z','Tobogã pelando ou tobogã gelado?|Eu vou no gelado! Gelo escorrega!',.1,'escolha'),
('n','Eu vou no pelando! Boa sorte aí em Europa, a lua gelada de Júpiter!',.1,'europa'),
('z','Um, dois, três e...|Ué! Não desce!',.1,'parado'),
('n','É frio demais! A menos cem graus, o gelo já para de escorregar! E aí faz menos cento e sessenta!',.1,'frio'),
('n','Agora, em Júpiter, você desce voando! Seu peso lá é duas vezes e meia o daqui!',.1,'jupiter'),
('z','Tá, mas cadê o fim do tobogã?!',.1,'cade'),
('n','Não tem! Júpiter não tem chão!',.1,'semchao'),
('z','Então eu vou no maior vulcão do Sistema Solar! Em Marte!',.1,'olimpo'),
('z','Nina... isso aqui é reto!',.1,'reto'),
('n','Quase! Ele é tão largo que você nem ia notar a ladeira!',.1,'largo'),
('n','Mas calma! A Nasa acha que, em Marte, blocos de gelo seco descem as dunas sozinhos, flutuando em gás!',.1,'seco'),
('z','Uhuuu!|Esse funciona!',.1,'surfe'),
('n','Quer o maior de todos? Em Miranda, lua de Urano, tem um paredão de vinte quilômetros!',.1,'miranda'),
('z','Caí!|Quanto tempo até lá embaixo?!',.1,'cai'),
('n','Uns doze minutos! A gravidade lá é bem fraquinha!',.1,'doze'),
('z','Ah, dá até tempo de lanchar!',.1,'lanche'),
('n','Só que você chega a duzentos por hora! Abre o airbag!',.1,'airbag'),
('z','Ufa, tobogã de casa!|Ai, tá pelando! Me segue, que eu não aprendo!|Eu fui no gelado! E você?',.1,'fim')]
L=LN
SP={'Tobogã pelando ou tobogã gelado?':(1.12,.12),'Eu vou no gelado! Gelo escorrega!':(1.1,0),'Um, dois, três e...':(1.0,.35),'Ué! Não desce!':(1.06,0),'Uhuuu!':(.9,.1),'Esse funciona!':(1.06,0),'Caí!':(1.0,.12),'Quanto tempo até lá embaixo?!':(1.1,0),'Ufa, tobogã de casa!':(1.08,.3),'Ai, tá pelando! Me segue, que eu não aprendo!':(1.13,.08),'Eu fui no gelado! E você?':(1.08,0)}
Y=lambda x:x.replace('airbag','érbégui').replace('Uhuuu','Urruuu')
F={'v':'asetrate=24000*0.77,aresample=44100,atempo=1.3,bass=g=4:f=140,aecho=0.8:0.6:22:0.2','s':'anull','z':'asetrate=24000*1.07,aresample=44100,atempo=0.97','n':'aresample=44100,highpass=f=180,lowpass=f=7500,aecho=0.8:0.5:14:0.22'}
EV=[];out=[];t=.15;out.append(np.zeros(int(SR*.15)));info=[]
for i,(w,x,g,ce) in enumerate(L):
    if '|' in x:
        ps=[]
        for q in x.split('|'):
            y,sr=k.create(Y(q),voice='pm_alex',speed=SP[q][0],lang='pt-br');ix=np.where(abs(y)>.01)[0];y=y[max(0,ix[0]-300):ix[-1]+900];ps+=[y/abs(y).max(),np.zeros(int(sr*SP[q][1]))]
        a=np.concatenate(ps);x=x.replace('|',' ')
    else:a,sr=k.create(Y(x),voice='pm_alex' if w!='n' else 'pf_dora',speed=1.04 if w!='n' else 1.09,lang='pt-br')
    sf.write('v26/t.wav',a,sr);subprocess.run(['ffmpeg','-y','-v','error','-i','v26/t.wav','-af',F[w],'-ar','44100','-ac','1','v26/l.wav'],check=True)
    b,_=sf.read('v26/l.wav');b=b/abs(b).max()*.85;E0=b
    if w=='s':b=b*0
    info.append(dict(w=w,k=ce,x=x.replace('Quatrocentos e sessenta','460').replace('menos cem graus','-100 graus').replace('menos cento e sessenta','-160').replace('vinte quilômetros','20 quilômetros').replace('Uns doze','Uns 12').replace('duzentos por hora','200 por hora'),t=t,d=len(b)/SR));p=np.zeros(int(SR*(g+.1)));out+=[b,p];EV.append((t,E0));t+=(len(b)+len(p))/SR
v=np.concatenate(out);n=int(np.ceil(len(v)/SR*FPS));env=[]
for f in range(n):
    s=v[int(f/FPS*SR):int((f+1)/FPS*SR)];env.append(float(np.sqrt((s**2).mean())) if len(s) else 0)
for (q,E),r in zip(EV,info):
    if r['w']=='s':
        for f in range(int(q*FPS),int((q+r['d'])*FPS)):
            y=E[max(0,int((f/FPS-q)*SR)):int(((f+1)/FPS-q)*SR)]
            if len(y):env[f]=float(np.sqrt((y**2).mean()))
m=np.percentile([e for e in env if e>.01],90);env=[round(min(1,e/m),3) for e in env]
sf.write(f'v26/voz{C}.wav',v,SR);json.dump(dict(lines=info,env=env,frames=n,fps=FPS),open(f'v26/t{C}.json','w'),ensure_ascii=False)
print(n/FPS);[print(i,round(r['t'],2),round(r['d'],2),r['x']) for i,r in enumerate(info)]
