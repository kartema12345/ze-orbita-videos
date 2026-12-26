import json,subprocess,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro('/home/claude/tts/kokoro-v1.0.onnx','/home/claude/tts/voices-v1.0.bin')
SR=44100;FPS=24
# versao: '' (normal, quatro redes) ou 'c' (curta, so YouTube). uso: python3 v25/voz.py [c]
import sys
C=sys.argv[1] if len(sys.argv)>1 else ''
# (quem, fala, pausa, cena)
LN=[('z','Nina! Quebrei a cadeira! E eu nem almocei!',.1,'abre'),
('n','É que a Terra dobrou de tamanho, Zé! Agora você pesa o DOBRO!',.1,'peso'),
('z','Cento e quarenta quilos?!|Ontem eram setenta!',.1,'balanca'),
('z','Pesar o dobro aqui ou mudar pra Marte?|Eu fico! Aqui tem almoço!',.1,'escolha'),
('n','Eu vou pra Marte! Lá você pesa pouco mais de um terço!',.1,'marte'),
('z','Mas por que eu fiquei pesado?!',.1,'porque'),
('n','Porque aí embaixo agora cabem oito Terras das antigas! E elas te puxam com o dobro da força!',.1,'oito'),
('z','Ué... que barulho foi esse?',.1,'barulho'),
('n','Foi a árvore! As gigantes não iam se aguentar em pé!',.1,'arvore'),
('n','E a girafa ia precisar de perna de elefante!',.1,'girafa'),
('n','Piora! Se a Terra crescesse de repente, ia girar mais devagar! Um dia ia durar mais de um mês!',.1,'dia'),
('z','Uma segunda-feira de um mês?!|Nem pensar! Vou embora de foguete!',.1,'segunda'),
('n','Aí que tá! Pelas contas, foguete comum não ia conseguir sair daqui!',.1,'foguete'),
('z','Já voltei!',.1,'voltei'),
('n','E olha pra trás! Podiam nascer centenas de vulcões!',.1,'vulcoes'),
('z','Ai, minhas costas!|Dá pra viver num lugar desses?!',.1,'costas'),
('n','Dá! Com muito treino, uma pessoa ia andar até com o TRIPLO do peso!',.1,'forte'),
('n','E tem planeta assim de verdade! Maior que a Terra e menor que Netuno! Só que no Sistema Solar não tem nenhum!',.1,'super'),
('z','E se tiver ET preso lá, sem foguete?!',.1,'et'),
('z','Ufa, cadeira nova!|Me segue, que eu vou precisar de outra!|Eu fiquei! E você?',.1,'fim')]
L=LN
SP={'Cento e quarenta quilos?!':(1.08,.12),'Ontem eram setenta!':(1.08,0),'Pesar o dobro aqui ou mudar pra Marte?':(1.12,.12),'Eu fico! Aqui tem almoço!':(1.08,0),'Uma segunda-feira de um mês?!':(1.08,.12),'Nem pensar! Vou embora de foguete!':(1.1,0),'Ai, minhas costas!':(1.04,.12),'Dá pra viver num lugar desses?!':(1.1,0),'Ufa, cadeira nova!':(1.08,.3),'Me segue, que eu vou precisar de outra!':(1.13,.08),'Eu fiquei! E você?':(1.08,0)}
Y=lambda x:x.replace('DOBRO','dobro').replace('TRIPLO','triplo').replace('ET preso','êtê preso')
F={'v':'asetrate=24000*0.77,aresample=44100,atempo=1.3,bass=g=4:f=140,aecho=0.8:0.6:22:0.2','s':'anull','z':'asetrate=24000*1.07,aresample=44100,atempo=0.97','n':'aresample=44100,highpass=f=180,lowpass=f=7500,aecho=0.8:0.5:14:0.22'}
EV=[];out=[];t=.15;out.append(np.zeros(int(SR*.15)));info=[]
for i,(w,x,g,ce) in enumerate(L):
    if '|' in x:
        ps=[]
        for q in x.split('|'):
            y,sr=k.create(Y(q),voice='pm_alex',speed=SP[q][0],lang='pt-br');ix=np.where(abs(y)>.01)[0];y=y[max(0,ix[0]-300):ix[-1]+900];ps+=[y/abs(y).max(),np.zeros(int(sr*SP[q][1]))]
        a=np.concatenate(ps);x=x.replace('|',' ')
    else:a,sr=k.create(Y(x),voice='pm_alex' if w!='n' else 'pf_dora',speed=1.04 if w!='n' else 1.09,lang='pt-br')
    sf.write('v25/t.wav',a,sr);subprocess.run(['ffmpeg','-y','-v','error','-i','v25/t.wav','-af',F[w],'-ar','44100','-ac','1','v25/l.wav'],check=True)
    b,_=sf.read('v25/l.wav');b=b/abs(b).max()*.85;E0=b
    if w=='s':b=b*0
    info.append(dict(w=w,k=ce,x=x.replace('Cento e quarenta quilos','140 quilos').replace('eram setenta','eram 70').replace('oito Terras','8 Terras'),t=t,d=len(b)/SR));p=np.zeros(int(SR*(g+.1)));out+=[b,p];EV.append((t,E0));t+=(len(b)+len(p))/SR
v=np.concatenate(out);n=int(np.ceil(len(v)/SR*FPS));env=[]
for f in range(n):
    s=v[int(f/FPS*SR):int((f+1)/FPS*SR)];env.append(float(np.sqrt((s**2).mean())) if len(s) else 0)
for (q,E),r in zip(EV,info):
    if r['w']=='s':
        for f in range(int(q*FPS),int((q+r['d'])*FPS)):
            y=E[max(0,int((f/FPS-q)*SR)):int(((f+1)/FPS-q)*SR)]
            if len(y):env[f]=float(np.sqrt((y**2).mean()))
m=np.percentile([e for e in env if e>.01],90);env=[round(min(1,e/m),3) for e in env]
sf.write(f'v25/voz{C}.wav',v,SR);json.dump(dict(lines=info,env=env,frames=n,fps=FPS),open(f'v25/t{C}.json','w'),ensure_ascii=False)
print(n/FPS);[print(i,round(r['t'],2),round(r['d'],2),r['x']) for i,r in enumerate(info)]
