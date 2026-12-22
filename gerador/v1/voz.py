import json,subprocess,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro('/home/claude/tts/kokoro-v1.0.onnx','/home/claude/tts/voices-v1.0.bin')
SR=44100;FPS=24
L=[('z','O Sol sumiu. E ninguém percebeu ainda!',.25),('n','A luz dele leva oito minutos e vinte segundos pra chegar aqui.',.25),('z','Então isso aí no céu é luz atrasada?',.45),('n','Era.',1.1),('z','Cadê a Lua?!',.3),('n','Ela só refletia o Sol. Apagou junto.',.3),('z','Ué, mas Júpiter ainda tá brilhando!',.25),('n','A luz vai até lá e volta. Ele ainda brilharia por mais de uma hora.',.35),('n','E, sem a gravidade do Sol, a Terra segue reto, a mais de cem mil por hora.',.3),('z','Quem tá dirigindo isso?!',.3),('n','Ninguém. No primeiro dia, a temperatura cairia uns vinte graus.',.3),('n','Em dois ou três dias, quase o mundo todo estaria abaixo de zero.',.35),('z','Então o mar congelou inteiro?',.25),('n','Não. Por baixo do gelo, ele poderia ficar líquido por anos.',.3),('n','E perto dos vulcões do fundo, a vida continuaria.',.4),('z','Perdi pra uma bactéria.',.6),('z','E a gente? Tem chance?',.3),('n','Só debaixo da terra, com calor do planeta ou energia nuclear.',.35),('z','Então eu já vou cavando!',.55),('z','O que você faria nos últimos oito minutos de luz? Comenta!',1.2)]
F={'z':'asetrate=24000*1.07,aresample=44100,atempo=0.97','n':'aresample=44100,highpass=f=180,lowpass=f=7500,aecho=0.8:0.5:14:0.22'}
out=[];t=.15;out.append(np.zeros(int(SR*.15)));info=[]
for i,(w,x,g) in enumerate(L):
    a,sr=k.create(x,voice='pm_alex' if w=='z' else 'pf_dora',speed=1.02 if w=='z' else .98,lang='pt-br')
    sf.write('v1/t.wav',a,sr);subprocess.run(['ffmpeg','-y','-v','error','-i','v1/t.wav','-af',F[w],'-ar','44100','-ac','1','v1/l.wav'],check=True)
    b,_=sf.read('v1/l.wav');b=b/abs(b).max()*.85
    info.append(dict(w=w,x=x,t=t,d=len(b)/SR));p=np.zeros(int(SR*(g+.1)));out+=[b,p];t+=(len(b)+len(p))/SR
v=np.concatenate(out);n=int(np.ceil(len(v)/SR*FPS));env=[]
for f in range(n):
    s=v[int(f/FPS*SR):int((f+1)/FPS*SR)];env.append(float(np.sqrt((s**2).mean())) if len(s) else 0)
m=np.percentile([e for e in env if e>.01],90);env=[round(min(1,e/m),3) for e in env]
sf.write('v1/voz.wav',v,SR);json.dump(dict(lines=info,env=env,frames=n,fps=FPS),open('v1/t.json','w'),ensure_ascii=False)
print(n/FPS);[print(i,round(r['t'],2),round(r['d'],2),r['x']) for i,r in enumerate(info)]
