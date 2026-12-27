import json,subprocess,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro('/home/claude/tts/kokoro-v1.0.onnx','/home/claude/tts/voices-v1.0.bin')
SR=44100;FPS=24
# versao: '' (normal, quatro redes) ou 'c' (curta, so YouTube). uso: python3 v27/voz.py [c]
import sys
C=sys.argv[1] if len(sys.argv)>1 else ''
# (quem, fala, pausa, cena)
LN=[('z','Nina! Fui passar a Terra a ferro e tá vazando mar!',.1,'abre'),
('n','Zé! Você alisou o planeta! Sem morro nem buraco, a água não tem onde ficar!',.1,'alisou'),
('z','Minha casa! Meu quintal!',.1,'casa'),
('n','Os cálculos dão um mar só, com mais de dois quilômetros e meio de fundo!',.1,'fundo'),
('z','Morar num barco ou num submarino?|Eu fico com o barco!',.1,'escolha'),
('n','E eu, com o submarino!',.1,'sub'),
('z','Não sobra nem uma prainha?',.1,'praia'),
('n','Nenhuma! Hoje, quase um terço do planeta é terra. Aí, seria zero!',.1,'zero'),
('z','Nina... que sombra é essa?',.1,'sombra'),
('n','É onda! No mar da Antártida, sem terra no caminho, já mediram uma de mais de vinte e três metros!',.1,'onda'),
('z','Isso é um prédio de oito andares!',.1,'predio'),
('n','E sem terra nenhuma, as ondas poderiam dar a volta no mundo!',.1,'volta'),
('z','Chega! Abre aí que eu vou de submarino!',.1,'mergulha'),
('n','Aqui embaixo é um breu! Passou de duzentos metros, quase não chega luz!',.1,'breu'),
('z','Tá, e o que tem pro almoço?',.1,'almoco'),
('n','Talvez pouco! Parte da comida do plâncton vem da terra, na poeira e nos rios!',.1,'fome'),
('z','Nina, desfaz isso! Cadê o botão de amassar?',.1,'desfaz'),
('n','Nem precisa! A Terra se amassa sozinha! Um dia, um vulcão fura o mar!',.1,'vulcao'),
('n','O Havaí nasceu assim! E tem outro crescendo lá agora, a uns mil metros da superfície!',.1,'havai'),
('z','Terra à vista!|Ai, tá quente!',.1,'ilha'),
('n','E quer saber? Se a Terra fosse uma bola de bilhar, o Everest teria quatro centésimos de milímetro!',.1,'bilhar'),
('z','Então já era lisa?! Me segue, que eu não sei passar roupa!|Eu fui de barco! E você?',.1,'fim')]
L=LN
SP={'Morar num barco ou num submarino?':(1.12,.12),'Eu fico com o barco!':(1.1,0),'Terra à vista!':(1.0,.25),'Ai, tá quente!':(1.1,0),'Então já era lisa?! Me segue, que eu não sei passar roupa!':(1.12,.1),'Eu fui de barco! E você?':(1.08,0)}
Y=lambda x:x
F={'v':'asetrate=24000*0.77,aresample=44100,atempo=1.3,bass=g=4:f=140,aecho=0.8:0.6:22:0.2','s':'anull','z':'asetrate=24000*1.07,aresample=44100,atempo=0.97','n':'aresample=44100,highpass=f=180,lowpass=f=7500,aecho=0.8:0.5:14:0.22'}
EV=[];out=[];t=.15;out.append(np.zeros(int(SR*.15)));info=[]
for i,(w,x,g,ce) in enumerate(L):
    if '|' in x:
        ps=[]
        for q in x.split('|'):
            y,sr=k.create(Y(q),voice='pm_alex',speed=SP[q][0],lang='pt-br');ix=np.where(abs(y)>.01)[0];y=y[max(0,ix[0]-300):ix[-1]+900];ps+=[y/abs(y).max(),np.zeros(int(sr*SP[q][1]))]
        a=np.concatenate(ps);x=x.replace('|',' ')
    else:a,sr=k.create(Y(x),voice='pm_alex' if w!='n' else 'pf_dora',speed=1.04 if w!='n' else 1.09,lang='pt-br')
    sf.write('v27/t.wav',a,sr);subprocess.run(['ffmpeg','-y','-v','error','-i','v27/t.wav','-af',F[w],'-ar','44100','-ac','1','v27/l.wav'],check=True)
    b,_=sf.read('v27/l.wav');b=b/abs(b).max()*.85;E0=b
    if w=='s':b=b*0
    info.append(dict(w=w,k=ce,x=x.replace('dois quilômetros e meio','2,5 quilômetros').replace('vinte e três metros','23 metros').replace('duzentos metros','200 metros').replace('uns mil metros','uns 1.000 metros').replace('quatro centésimos de milímetro','0,04 milímetro').replace('oito andares','8 andares'),t=t,d=len(b)/SR));p=np.zeros(int(SR*(g+.1)));out+=[b,p];EV.append((t,E0));t+=(len(b)+len(p))/SR
v=np.concatenate(out);n=int(np.ceil(len(v)/SR*FPS));env=[]
for f in range(n):
    s=v[int(f/FPS*SR):int((f+1)/FPS*SR)];env.append(float(np.sqrt((s**2).mean())) if len(s) else 0)
for (q,E),r in zip(EV,info):
    if r['w']=='s':
        for f in range(int(q*FPS),int((q+r['d'])*FPS)):
            y=E[max(0,int((f/FPS-q)*SR)):int(((f+1)/FPS-q)*SR)]
            if len(y):env[f]=float(np.sqrt((y**2).mean()))
m=np.percentile([e for e in env if e>.01],90);env=[round(min(1,e/m),3) for e in env]
sf.write(f'v27/voz{C}.wav',v,SR);json.dump(dict(lines=info,env=env,frames=n,fps=FPS),open(f'v27/t{C}.json','w'),ensure_ascii=False)
print(n/FPS);[print(i,round(r['t'],2),round(r['d'],2),r['x']) for i,r in enumerate(info)]
