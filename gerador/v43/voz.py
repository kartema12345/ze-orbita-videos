import json,subprocess,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro('/home/claude/tts/kokoro-v1.0.onnx','/home/claude/tts/voices-v1.0.bin')
SR=44100;FPS=24
# versao: '' (normal, quatro redes) ou 'c' (curta, so YouTube). uso: python3 v43/voz.py [c]
import sys
C=sys.argv[1] if len(sys.argv)>1 else ''
# (quem, fala, pausa, cena)
LN=[('z','Nina! A Lua amassou o meu Sol!|Ih! Ela tá rolando de novo!',.05,'sol'),
('n','Cuidado! Lá vai o painel!',.05,'cai'),
('z','Caiu tudo! E era só enfeite!',.08,'enf'),
('n','E vai acontecer de verdade! Em seis de fevereiro, a Lua tampa um pedaço do Sol!',.1,'morde'),
('z','Céu bonito: acorda de madrugada ou vê a foto depois?|Eu vejo a foto!',.06,'perg'),
('n','Eu, de madrugada! Mas esse é de dia!',.08,'madr'),
('z','E dá pra ver do Brasil?',.06,'dabr'),
('n','De quase todo! O anel completo, só no extremo sul!',.1,'mapa'),
('z','Então eu olho de óculos escuros!',.05,'ocul'),
('n','Nunca! Só com óculos próprios pra eclipse! Nem uma olhadinha sem eles!',.12,'nunca'),
('n','Antes, em vinte e dois de janeiro, a maior Lua cheia do ano!',.08,'lua'),
('z','Olha ela nascendo! Essa pode olhar!',.1,'nasce'),
('n','Seis de maio, no fim da madrugada: chuva de meteoros, sem Lua pra atrapalhar!',.08,'chuva'),
('z','Vai cair em mim?!',.06,'risco'),
('n','São grãozinhos! Queimam lá no alto!',.1,'grao'),
('n','Vinte e quatro de novembro, logo depois de escurecer: Vênus e Marte quase encostados!',.1,'venus'),
('z','E o eclipse total de agosto? Armei a cadeira!',.08,'cade'),
('n','Pode desarmar! Do Brasil, não dá pra ver nada!',.08,'nada'),
('z','Nada?! Ai, a cadeira fechou!',.08,'fecha'),
('n','Guarda os óculos! Em janeiro de dois mil e vinte e oito, tem anel no Amazonas!',.1,'anel'),
('z','Me segue, que eu te aviso antes!|Eu vejo a foto! E você?',.1,'fim')]
L=LN
SP={'Nina! A Lua amassou o meu Sol!':(1.08,.08),'Ih! Ela tá rolando de novo!':(1.08,0),'Céu bonito: acorda de madrugada ou vê a foto depois?':(1.08,.16),'Eu vejo a foto!':(1.06,0),'Me segue, que eu te aviso antes!':(1.12,.08),'Eu vejo a foto! E você?':(1.08,0)}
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
    sf.write('v43/t.wav',a,sr);subprocess.run(['ffmpeg','-y','-v','error','-i','v43/t.wav','-af',F[w],'-ar','44100','-ac','1','v43/l.wav'],check=True)
    b,_=sf.read('v43/l.wav');b=b/abs(b).max()*.85;E0=b
    if w=='s':b=b*0
    info.append(dict(w=w,k=ce,x=x,t=t,d=len(b)/SR));p=np.zeros(int(SR*(g+.1)));out+=[b,p];EV.append((t,E0));t+=(len(b)+len(p))/SR
v=np.concatenate(out);n=int(np.ceil(len(v)/SR*FPS));env=[]
for f in range(n):
    s=v[int(f/FPS*SR):int((f+1)/FPS*SR)];env.append(float(np.sqrt((s**2).mean())) if len(s) else 0)
for (q,E),r in zip(EV,info):
    if r['w']=='s':
        for f in range(int(q*FPS),int((q+r['d'])*FPS)):
            y=E[max(0,int((f/FPS-q)*SR)):int(((f+1)/FPS-q)*SR)]
            if len(y):env[f]=float(np.sqrt((y**2).mean()))
m=np.percentile([e for e in env if e>.01],90);env=[round(min(1,e/m),3) for e in env]
sf.write(f'v43/voz{C}.wav',v,SR);json.dump(dict(lines=info,env=env,frames=n,fps=FPS),open(f'v43/t{C}.json','w'),ensure_ascii=False)
print(n/FPS);[print(i,round(r['t'],2),round(r['d'],2),r['x']) for i,r in enumerate(info)]
