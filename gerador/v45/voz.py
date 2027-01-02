import json,subprocess,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro('/home/claude/tts/kokoro-v1.0.onnx','/home/claude/tts/voices-v1.0.bin')
SR=44100;FPS=24
# versao: '' (normal, quatro redes) ou 'c' (curta, so YouTube). uso: python3 v45/voz.py [c]
import sys
C=sys.argv[1] if len(sys.argv)>1 else ''
# (quem, fala, pausa, cena)
LN=[('z','Nina! Meu picolé tá derretendo inteiro!',.05,'treme'),
('n','Lambe logo, Zé! Tá descendo pelo braço!',.06,'braco'),
('z','Não dá tempo!|Ai! Caiu no meu pé!',.28,'pe'),
('z','Ué! Por que o Sol tá tão grande?!',.1,'sol'),
('n','Claro! Você puxou a Terra pra perto dele!',.08,'puxou'),
('z','Eu só queria verão!|Picolé: morde ou lambe? Eu mordo!',.2,'perg'),
('n','Eu, lamberia! Agora olha a piscina!',.25,'lambe'),
('z','Ei! Cadê a minha água?!',.2,'agua'),
('n','Na distância de Vênus, chega quase o dobro de luz!',.08,'venus'),
('z','Então volta!|Ih! Lado errado!',.35,'erra'),
('n','Distância de Mercúrio! Quase sete vezes mais luz!',.1,'merc'),
('z','Meu guarda-sol murchou!',.3,'guarda'),
('n','E nem precisava tanto! Uns cinco por cento mais perto já podiam acabar com os mares!',.1,'cinco'),
('z','Só cinco?! E tem coisa boa?',.06,'so'),
('n','Tem! Aqui, o ano dura oitenta e oito dias!',.08,'ano'),
('z','Aniversário a cada três meses?!|Oba! Bolo!',.25,'bolo'),
('n','Bolo derretido! Volta a alavanca, Zé!',.08,'volta'),
('z','Pronto!|Ufa! Longe do Sol!',.3,'ufa'),
('n','Longe nada! Hoje à noite, a Terra chega mais perto dele do que em qualquer dia do ano!',.1,'hoje'),
('z','Ah! Então é por isso que é verão!',.15,'ah'),
('n','Não! No norte, agora é inverno! O verão vem da Terra inclinada!',.1,'incl'),
('z','Me segue, que eu vou buscar outro picolé!|Eu mordo! Quem da sua casa morde também?',.1,'fim')]
L=LN
SP={'Não dá tempo!':(1.12,.06),'Ai! Caiu no meu pé!':(1.08,0),'Eu só queria verão!':(1.08,.12),'Picolé: morde ou lambe? Eu mordo!':(1.06,0),'Então volta!':(1.08,.34),'Ih! Lado errado!':(1.04,0),'Aniversário a cada três meses?!':(1.1,.1),'Oba! Bolo!':(1.04,0),'Pronto!':(1.0,.2),'Ufa! Longe do Sol!':(1.03,0),'Me segue, que eu vou buscar outro picolé!':(1.12,.08),'Eu mordo! Quem da sua casa morde também?':(1.08,0)}
Y=lambda x:x
F={'v':'asetrate=24000*0.77,aresample=44100,atempo=1.3,bass=g=4:f=140,aecho=0.8:0.6:22:0.2','s':'anull','z':'asetrate=24000*1.07,aresample=44100,atempo=0.97','n':'aresample=44100,highpass=f=180,lowpass=f=7500,aecho=0.8:0.5:14:0.22'}
EV=[];out=[];t=.15;out.append(np.zeros(int(SR*.15)));info=[]
for i,(w,x,g,ce) in enumerate(L):
    if '|' in x:
        ps=[]
        for q in x.split('|'):
            y,sr=k.create(Y(q),voice='pm_alex',speed=SP[q][0],lang='pt-br');ix=np.where(abs(y)>.01)[0];y=y[max(0,ix[0]-300):ix[-1]+900];y=y/abs(y).max();r_=SP[q][1];ps+=[y,np.zeros(max(0,int(sr*.97)-len(y)) if r_<0 else int(sr*r_))]
        a=np.concatenate(ps);x=x.replace('|',' ')
    else:a,sr=k.create(Y(x),voice='pm_alex' if w!='n' else 'pf_dora',speed=1.04 if w!='n' else 1.09,lang='pt-br')
    sf.write('v45/t.wav',a,sr);subprocess.run(['ffmpeg','-y','-v','error','-i','v45/t.wav','-af',F[w],'-ar','44100','-ac','1','v45/l.wav'],check=True)
    b,_=sf.read('v45/l.wav');b=b/abs(b).max()*.85;E0=b
    if w=='s':b=b*0
    info.append(dict(w=w,k=ce,x=x,t=t,d=len(b)/SR));p=np.zeros(int(SR*(g+(.1 if ce!='tres' else .03))));out+=[b,p];EV.append((t,E0));t+=(len(b)+len(p))/SR
v=np.concatenate(out);n=int(np.ceil(len(v)/SR*FPS));env=[]
for f in range(n):
    s=v[int(f/FPS*SR):int((f+1)/FPS*SR)];env.append(float(np.sqrt((s**2).mean())) if len(s) else 0)
for (q,E),r in zip(EV,info):
    if r['w']=='s':
        for f in range(int(q*FPS),int((q+r['d'])*FPS)):
            y=E[max(0,int((f/FPS-q)*SR)):int(((f+1)/FPS-q)*SR)]
            if len(y):env[f]=float(np.sqrt((y**2).mean()))
m=np.percentile([e for e in env if e>.01],90);env=[round(min(1,e/m),3) for e in env]
sf.write(f'v45/voz{C}.wav',v,SR);json.dump(dict(lines=info,env=env,frames=n,fps=FPS),open(f'v45/t{C}.json','w'),ensure_ascii=False)
print(n/FPS);[print(i,round(r['t'],2),round(r['d'],2),r['x']) for i,r in enumerate(info)]
