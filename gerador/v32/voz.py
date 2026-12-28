import json,subprocess,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro('/home/claude/tts/kokoro-v1.0.onnx','/home/claude/tts/voices-v1.0.bin')
SR=44100;FPS=24
# versao: '' (normal, quatro redes) ou 'c' (curta, so YouTube). uso: python3 v32/voz.py [c]
import sys
C=sys.argv[1] if len(sys.argv)>1 else ''
# (quem, fala, pausa, cena)
LN=[('z','Nina! Eu apaguei Marte!',.06,'abre'),
('n','Zé! Esse é o Sistema Solar de verdade! Larga essa borracha!',.06,'larga'),
('z','Calma, eu conserto! Opa... apaguei mais!',.08,'conserta'),
('z','Volta aqui, borracha! Ai! Lá se foi Netuno!',.08,'fuga'),
('n','E agora ela tá raspando Júpiter!',.1,'raspa'),
('z','Que dia você apagava:|segunda ou domingo à noite?',.08,'escolha'),
('z','Eu apagava a segunda!',.06,'seg'),
('n','Eu, o domingo à noite!',.1,'dom'),
('z','Mas Marte é tão pequenininho! Nem faz falta!',.08,'falta'),
('n','Faz, sim! Nas simulações, sem ele, some um ritmo do clima da Terra que leva mais de dois milhões de anos!',.1,'clima'),
('z','Eita! E o Plutão ali, sozinho?',.08,'solo'),
('n','Perdeu o par! Netuno dá três voltas enquanto Plutão dá duas! Por isso os dois nunca chegam perto!',.1,'danca'),
('z','E Júpiter? Eu só raspei um pouquinho!',.08,'raspei'),
('n','Pouquinho?! Com um Júpiter cinco vezes mais leve, cairiam quase o dobro de asteroides na Terra!',.1,'chuva'),
('z','Então Júpiter é o nosso escudo!',.08,'escudo'),
('n','Mais ou menos! Ele ajuda a barrar cometa que vem de longe, mas também joga asteroide pra cá!',.1,'mais'),
('z','Escudo que atira pedra?! Nina, desenha tudo de volta!',.08,'pedra'),
('n','Pronto! Cada um no seu lugar! Ué... que Marte é esse?!',.08,'pronto'),
('z','Fui eu que fiz! Ficou lindo!',.1,'lindo'),
('z','Eu não apagava nenhum! Mexeu num, mexe na vizinhança!',.1,'nenhum'),
('z','Me segue, que agora eu achei o lápis!|Eu apagava a segunda! E você?',.1,'fim')]
L=LN
SP={'Que dia você apagava:':(1.1,.05),'segunda ou domingo à noite?':(1.12,0),'Me segue, que agora eu achei o lápis!':(1.13,.08),'Eu apagava a segunda! E você?':(1.1,0)}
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
    sf.write('v32/t.wav',a,sr);subprocess.run(['ffmpeg','-y','-v','error','-i','v32/t.wav','-af',F[w],'-ar','44100','-ac','1','v32/l.wav'],check=True)
    b,_=sf.read('v32/l.wav');b=b/abs(b).max()*.85;E0=b
    if w=='s':b=b*0
    info.append(dict(w=w,k=ce,x=x.replace('dois milhões','2 milhões').replace('três voltas','3 voltas').replace('dá duas','dá 2').replace('cinco vezes','5 vezes'),t=t,d=len(b)/SR));p=np.zeros(int(SR*(g+.1)));out+=[b,p];EV.append((t,E0));t+=(len(b)+len(p))/SR
v=np.concatenate(out);n=int(np.ceil(len(v)/SR*FPS));env=[]
for f in range(n):
    s=v[int(f/FPS*SR):int((f+1)/FPS*SR)];env.append(float(np.sqrt((s**2).mean())) if len(s) else 0)
for (q,E),r in zip(EV,info):
    if r['w']=='s':
        for f in range(int(q*FPS),int((q+r['d'])*FPS)):
            y=E[max(0,int((f/FPS-q)*SR)):int(((f+1)/FPS-q)*SR)]
            if len(y):env[f]=float(np.sqrt((y**2).mean()))
m=np.percentile([e for e in env if e>.01],90);env=[round(min(1,e/m),3) for e in env]
sf.write(f'v32/voz{C}.wav',v,SR);json.dump(dict(lines=info,env=env,frames=n,fps=FPS),open(f'v32/t{C}.json','w'),ensure_ascii=False)
print(n/FPS);[print(i,round(r['t'],2),round(r['d'],2),r['x']) for i,r in enumerate(info)]
