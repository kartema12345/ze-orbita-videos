import json,subprocess,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro('/home/claude/tts/kokoro-v1.0.onnx','/home/claude/tts/voices-v1.0.bin')
SR=44100;FPS=24
L=[('z','Nina! Faz oitenta e oito dias que não anoitece!',.2),
('n','Um dia em Mercúrio dura cento e setenta e seis dos nossos!',.2),
('z','Então eu fujo do Sol. A pé!',.2),
('n','E dá! O amanhecer lá anda a menos de quatro quilômetros por hora.',.2),
('z','Ué! Dois bolos de aniversário?',.2),
('n','Um dia de Mercúrio dura dois anos de Mercúrio. E isso nem é o mais estranho.',.2),
('z','Em Vênus, o Sol nasceu do lado errado!',.2),
('n','Lá ele nasce no oeste. E demora cento e dezessete dias pra nascer de novo.',.2),
('z','Minha barba já tem até CEP!',.25),
('n','Marte é melhor. O dia só tem quarenta minutos a mais.',.2),
('z','Quarenta minutos a mais na cama? Vou morar aqui!',.2),
('z','Bom dia, Júpiter! Ué... boa noite?!',.2),
('n','O dia lá tem menos de dez horas. O Sol some em cinco!',.2),
('z','Café, almoço e janta na mesma bandeja?!',.2),
('n','Em Saturno, dez horas e meia. Só descobrimos em dois mil e dezenove, pelas ondas dos anéis.',.2),
('z','Quem apagou a luz de Urano?!',.2),
('n','No polo de lá, uma noite passa de vinte anos.',.2),
('z','Vinte anos?! Eu só trouxe uma pilha!',.3),
('n','Com Netuno, a viagem deu quase trezentos dias. Duzentos e noventa e três foram nos dois primeiros!',.3),
('z','E eu não fiz a barba em nenhum!|Ó, me segue aí, vai,|que alguém tem que me avisar que dia é hoje!',.35),
('z','E você?|Num dia de Mercúrio,|ia dormir até quando?|Me conta!',.45)]
# frases com | sao gravadas separadas, cada uma com ritmo proprio
SP={'E eu não fiz a barba em nenhum!':(1.02,.25),'Ó, me segue aí, vai,':(1.02,.08),'que alguém tem que me avisar que dia é hoje!':(1.06,0),'E você?':(.98,.2),'Num dia de Mercúrio,':(1.02,.08),'ia dormir até quando?':(1.0,.3),'Me conta!':(1.0,0)}
F={'z':'asetrate=24000*1.07,aresample=44100,atempo=0.97','n':'aresample=44100,highpass=f=180,lowpass=f=7500,aecho=0.8:0.5:14:0.22'}
out=[];t=.15;out.append(np.zeros(int(SR*.15)));info=[]
for i,(w,x,g) in enumerate(L):
    if '|' in x:
        ps=[]
        for q in x.split('|'):
            y,sr=k.create(q,voice='pm_alex',speed=SP[q][0],lang='pt-br');ix=np.where(abs(y)>.01)[0];y=y[max(0,ix[0]-300):ix[-1]+900];ps+=[y/abs(y).max(),np.zeros(int(sr*SP[q][1]))]
        a=np.concatenate(ps);x=x.replace('|',' ')
    else:a,sr=k.create(x,voice='pm_alex' if w=='z' else 'pf_dora',speed=1.04 if w=='z' else 1.05,lang='pt-br')
    sf.write('v11/t.wav',a,sr);subprocess.run(['ffmpeg','-y','-v','error','-i','v11/t.wav','-af',F[w],'-ar','44100','-ac','1','v11/l.wav'],check=True)
    b,_=sf.read('v11/l.wav');b=b/abs(b).max()*.85
    info.append(dict(w=w,x=x,t=t,d=len(b)/SR));p=np.zeros(int(SR*(g+.1)));out+=[b,p];t+=(len(b)+len(p))/SR
v=np.concatenate(out);n=int(np.ceil(len(v)/SR*FPS));env=[]
for f in range(n):
    s=v[int(f/FPS*SR):int((f+1)/FPS*SR)];env.append(float(np.sqrt((s**2).mean())) if len(s) else 0)
m=np.percentile([e for e in env if e>.01],90);env=[round(min(1,e/m),3) for e in env]
sf.write('v11/voz.wav',v,SR);json.dump(dict(lines=info,env=env,frames=n,fps=FPS),open('v11/t.json','w'),ensure_ascii=False)
print(n/FPS);[print(i,round(r['t'],2),round(r['d'],2),r['x']) for i,r in enumerate(info)]
