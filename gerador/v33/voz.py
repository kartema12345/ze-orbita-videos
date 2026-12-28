import json,subprocess,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro('/home/claude/tts/kokoro-v1.0.onnx','/home/claude/tts/voices-v1.0.bin')
SR=44100;FPS=24
# versao: '' (normal, quatro redes) ou 'c' (curta, so YouTube). uso: python3 v33/voz.py [c]
import sys
C=sys.argv[1] if len(sys.argv)>1 else ''
# (quem, fala, pausa, cena)
LN=[('z','Nina! A pasta de dente tá me atacando!',.08,'abre'),
('n','Para de apertar o tubo, Zé! Ela não vai cair nunca!',.08,'cobra'),
('z','Grudou no espelho! Cadê a pia?',.06,'espelho'),
('n','Que pia? No espaço não tem pia!',.06,'pia'),
('z','Então eu cuspo aqui mesmo!',.1,'cospe'),
('n','No meu tablet, não!',.08,'tablet'),
('z','Foi mal!|Você escova antes ou depois do café?',.08,'escolha'),
('z','Eu, depois!',.06,'depois'),
('n','Eu, antes! Quando eu tiver dentes!',.1,'antes'),
('n','Lá em cima, uns astronautas cospem numa toalha. Outros engolem a espuma!',.08,'toalha'),
('z','Engolem?! Eca!',.08,'eca'),
('n','É o jeito, sem pia! Mas você, em casa, cospe!',.1,'casa'),
('n','E olha isto: em dois minutinhos de escovação, a Estação Espacial anda uns novecentos quilômetros!',.08,'viagem'),
('z','Dá pra ir de São Paulo a Brasília com a boca cheia de espuma!',.1,'mapa'),
('n','E cada escova dura uns vinte e um dias. Em seis meses, lá se vão umas oito!',.08,'escovas'),
('z','Oito?! A minha já faz até aniversário!',.1,'velha'),
('n','Agora, o mais estranho: quando você cospe, a espuma vai pra um lado, e você vai pro outro!',.08,'foguete'),
('z','Pera aí! Eu virei um foguete?!',.08,'virei'),
('n','Um foguetinho bem lento! Em teoria, você anda uns quinze centímetros em dez minutos!',.08,'lento'),
('z','Nesse ritmo, quando eu chegar no café, já virou almoço!',.1,'cafe'),
('z','Me segue, que eu vou limpar o espelho!|Eu escovo depois! E você?',.1,'fim')]
LC=[('z','Nina! A pasta de dente tá me atacando!',.06,'abre'),
('n','Para de apertar o tubo, Zé! Ela não vai cair nunca!',.06,'cobra'),
('z','Cadê a pia?',.05,'espelho'),
('n','No espaço não tem pia!',.05,'pia'),
('z','Então eu cuspo aqui mesmo!',.06,'cospe'),
('n','No meu tablet, não! Lá, uns cospem numa toalha. Outros engolem!',.08,'toalha'),
('n','Mas em casa, cospe!',.08,'casa'),
('n','E o mais estranho: quando você cospe, a espuma vai pra um lado, e você vai pro outro!',.08,'foguete'),
('z','Eu virei um foguete?!',.06,'virei'),
('n','Um foguetinho bem lento!',.06,'lento'),
('z','Nina, me puxa!|Eu escovo depois do café! E você?',.1,'fim')]
L=LC if C else LN
SP={'Foi mal!':(1.1,.06),'Você escova antes ou depois do café?':(1.1,0),'Me segue, que eu vou limpar o espelho!':(1.12,.08),'Eu escovo depois! E você?':(1.1,0),'Nina, me puxa!':(1.1,.1),'Eu escovo depois do café! E você?':(1.1,0)}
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
    sf.write('v33/t.wav',a,sr);subprocess.run(['ffmpeg','-y','-v','error','-i','v33/t.wav','-af',F[w],'-ar','44100','-ac','1','v33/l.wav'],check=True)
    b,_=sf.read('v33/l.wav');b=b/abs(b).max()*.85;E0=b
    if w=='s':b=b*0
    info.append(dict(w=w,k=ce,x=x.replace('novecentos','900').replace('vinte e um','21').replace('quinze centímetros','15 cm').replace('dez minutos','10 minutos').replace('umas oito','umas 8'),t=t,d=len(b)/SR));p=np.zeros(int(SR*(g+.1)));out+=[b,p];EV.append((t,E0));t+=(len(b)+len(p))/SR
v=np.concatenate(out);n=int(np.ceil(len(v)/SR*FPS));env=[]
for f in range(n):
    s=v[int(f/FPS*SR):int((f+1)/FPS*SR)];env.append(float(np.sqrt((s**2).mean())) if len(s) else 0)
for (q,E),r in zip(EV,info):
    if r['w']=='s':
        for f in range(int(q*FPS),int((q+r['d'])*FPS)):
            y=E[max(0,int((f/FPS-q)*SR)):int(((f+1)/FPS-q)*SR)]
            if len(y):env[f]=float(np.sqrt((y**2).mean()))
m=np.percentile([e for e in env if e>.01],90);env=[round(min(1,e/m),3) for e in env]
sf.write(f'v33/voz{C}.wav',v,SR);json.dump(dict(lines=info,env=env,frames=n,fps=FPS),open(f'v33/t{C}.json','w'),ensure_ascii=False)
print(n/FPS);[print(i,round(r['t'],2),round(r['d'],2),r['x']) for i,r in enumerate(info)]
