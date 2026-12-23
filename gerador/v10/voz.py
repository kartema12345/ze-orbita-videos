import json,subprocess,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro('/home/claude/tts/kokoro-v1.0.onnx','/home/claude/tts/voices-v1.0.bin')
SR=44100;FPS=24
L=[('z','Nina! A chuva comeu meu guarda-chuva!',.2),
('n','É ácido sulfúrico! Você tá nas nuvens de Vênus.',.2),
('z','Então eu vou pro chão!',.2),
('n','Vai, que lá não cai uma gota. Ela evapora a uns trinta quilômetros de altura.',.2),
('z','Nunca chega ao chão? Perfeito!|Ai, ai, ai, meu pé!',.2),
('n','Esse chão derrete chumbo. E isso nem é o pior.',.2),
('z','Me leva pra Marte!',.2),
('n','Lá neva gelo seco. Cada floco seria um cubinho mais fino que um fio de cabelo.',.2),
('z','Neve quadrada? Que preguiça!',.25),
('n','Em Júpiter, cai granizo de água com amônia.',.2),
('z','Isso é raspadinha de produto de limpeza!',.25),
('n','Num planeta a sessenta e quatro anos-luz, pode chover vidro. De lado!',.2),
('z','De lado?! Como é que segura isso?!',.2),
('n','Não segura! O vento passa de sete mil quilômetros por hora.',.2),
('z','Tem alguma chuva boazinha?',.25),
('n','Existe! Em Titã, uma lua de Saturno, chove metano. A gota é quase o dobro da nossa e cai devagar, feito neve.',.2),
('z','Ó! Dá pra desviar de uma por uma!',.25),
('n','E em Netuno, os cientistas acham que chove diamante.',.2),
('z','Diamante?! Cadê meu balde?!',.2),
('n','A uns oito mil quilômetros de profundidade. A pressão te esmagaria bem antes!',.3),
('z','E eu trouxe até o balde!|Ó, me segue aí, vai,|que hoje eu só levei chuva!',.35),
('z','E você?|Em qual dessas chuvas|ia sair sem guarda-chuva?|Me conta!',.45)]
# frases com | sao gravadas separadas, cada uma com ritmo proprio
SP={'Nunca chega ao chão? Perfeito!':(1.04,.35),'Ai, ai, ai, meu pé!':(1.1,0),'E eu trouxe até o balde!':(1.0,.25),'Ó, me segue aí, vai,':(1.02,.08),'que hoje eu só levei chuva!':(1.04,0),'E você?':(.98,.2),'Em qual dessas chuvas':(1.02,.05),'ia sair sem guarda-chuva?':(1.0,.3),'Me conta!':(1.0,0)}
F={'z':'asetrate=24000*1.07,aresample=44100,atempo=0.97','n':'aresample=44100,highpass=f=180,lowpass=f=7500,aecho=0.8:0.5:14:0.22'}
out=[];t=.15;out.append(np.zeros(int(SR*.15)));info=[]
for i,(w,x,g) in enumerate(L):
    if '|' in x:
        ps=[]
        for q in x.split('|'):
            y,sr=k.create(q,voice='pm_alex',speed=SP[q][0],lang='pt-br');ix=np.where(abs(y)>.01)[0];y=y[max(0,ix[0]-300):ix[-1]+900];ps+=[y/abs(y).max(),np.zeros(int(sr*SP[q][1]))]
        a=np.concatenate(ps);x=x.replace('|',' ')
    else:a,sr=k.create(x,voice='pm_alex' if w=='z' else 'pf_dora',speed=1.02 if w=='z' else 1.02,lang='pt-br')
    sf.write('v10/t.wav',a,sr);subprocess.run(['ffmpeg','-y','-v','error','-i','v10/t.wav','-af',F[w],'-ar','44100','-ac','1','v10/l.wav'],check=True)
    b,_=sf.read('v10/l.wav');b=b/abs(b).max()*.85
    info.append(dict(w=w,x=x,t=t,d=len(b)/SR));p=np.zeros(int(SR*(g+.1)));out+=[b,p];t+=(len(b)+len(p))/SR
v=np.concatenate(out);n=int(np.ceil(len(v)/SR*FPS));env=[]
for f in range(n):
    s=v[int(f/FPS*SR):int((f+1)/FPS*SR)];env.append(float(np.sqrt((s**2).mean())) if len(s) else 0)
m=np.percentile([e for e in env if e>.01],90);env=[round(min(1,e/m),3) for e in env]
sf.write('v10/voz.wav',v,SR);json.dump(dict(lines=info,env=env,frames=n,fps=FPS),open('v10/t.json','w'),ensure_ascii=False)
print(n/FPS);[print(i,round(r['t'],2),round(r['d'],2),r['x']) for i,r in enumerate(info)]
