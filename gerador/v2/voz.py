import json,subprocess,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro('/home/claude/tts/kokoro-v1.0.onnx','/home/claude/tts/voices-v1.0.bin')
SR=44100;FPS=24
L=[('z','Tirei o capacete em Mercúrio! Cadê o ar?!',.2),('n','Quase não existe. Você desmaiaria em menos de quinze segundos.',.25),('z','Então eu prendo a respiração!',.3),('n','Pior! No vácuo, o ar preso machuca o pulmão.',.4),('z','Próximo! Vênus tem ar de sobra!',.25),('n','Tem. Mas é quase todo gás carbônico, a mais de quatrocentos e sessenta graus.',.25),('n','E com uma pressão noventa vezes maior que a da Terra.',.35),('z','Eu pousei numa panela de pressão?!',.4),('z','Marte! Esse é tranquilo, né?',.25),('n','O ar é cem vezes mais fino que o nosso, e quase sem oxigênio.',.35),('z','Júpiter, então! Ué, cadê o chão?!',.3),('n','Não tem. Em Júpiter e Saturno, é gás até a pressão te esmagar.',.3),('n','Já as nuvens de Urano têm o gás do ovo podre.',.4),('z','Nina, foi o planeta. Eu juro!',.45),('n','E Netuno tem ventos de dois mil quilômetros por hora.',.3),('z','Desisto! Nenhum serve!',.45),('n','Planeta, não. Mas tem uma lua: Titã, de Saturno.',.3),('n','Lá você não precisaria de traje pressurizado. Só de oxigênio e muito agasalho.',.3),('z','Eu trouxe um cachecol! Tá muito frio?',.25),('n','Cento e setenta e nove graus negativos.',.55),('z','Me segue, que eu sempre acho um lugar pior!',.35),('z','Em qual deles você tiraria o capacete? Comenta!',1.1)]
F={'z':'asetrate=24000*1.07,aresample=44100,atempo=0.97','n':'aresample=44100,highpass=f=180,lowpass=f=7500,aecho=0.8:0.5:14:0.22'}
out=[];t=.15;out.append(np.zeros(int(SR*.15)));info=[]
for i,(w,x,g) in enumerate(L):
    a,sr=k.create(x,voice='pm_alex' if w=='z' else 'pf_dora',speed=1.02 if w=='z' else .98,lang='pt-br')
    sf.write('v2/t.wav',a,sr);subprocess.run(['ffmpeg','-y','-v','error','-i','v2/t.wav','-af',F[w],'-ar','44100','-ac','1','v2/l.wav'],check=True)
    b,_=sf.read('v2/l.wav');b=b/abs(b).max()*.85
    info.append(dict(w=w,x=x,t=t,d=len(b)/SR));p=np.zeros(int(SR*(g+.1)));out+=[b,p];t+=(len(b)+len(p))/SR
v=np.concatenate(out);n=int(np.ceil(len(v)/SR*FPS));env=[]
for f in range(n):
    s=v[int(f/FPS*SR):int((f+1)/FPS*SR)];env.append(float(np.sqrt((s**2).mean())) if len(s) else 0)
m=np.percentile([e for e in env if e>.01],90);env=[round(min(1,e/m),3) for e in env]
sf.write('v2/voz.wav',v,SR);json.dump(dict(lines=info,env=env,frames=n,fps=FPS),open('v2/t.json','w'),ensure_ascii=False)
print(n/FPS);[print(i,round(r['t'],2),round(r['d'],2),r['x']) for i,r in enumerate(info)]
