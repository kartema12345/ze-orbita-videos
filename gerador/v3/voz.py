import json,subprocess,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro('/home/claude/tts/kokoro-v1.0.onnx','/home/claude/tts/voices-v1.0.bin')
SR=44100;FPS=24
L=[('z','Nina! Um buraco negro! E ele tá vindo pra cá!',.2),
('n','Ele tem a massa de dez sóis, e só uns sessenta quilômetros de largura.',.25),
('z','Só isso?! Cabe entre duas cidades!',.3),
('n','E não emite luz. A gente só nota pelo que ele bagunça.',.35),
('z','Mas ele tá longe, né?',.25),
('n','Um pouco além de Plutão. Dali, já mexeria nas órbitas de Urano e Netuno.',.25),
('n','E poderia jogar cometas na nossa direção.',.3),
('z','Calma! Eu trouxe guarda-chuva!',.4),
('n','Piorou. Ele cruzou a órbita de Saturno.',.3),
('n','Agora a Terra provavelmente sairia da zona onde existe água líquida.',.3),
('z','Então a gente congela... ou frita?!',.4),
('n','E dentro da órbita de Júpiter, a Terra começaria a girar em volta dele.',.3),
('z','Trocaram o Sol por um ralo?!',.4),
('n','Perto de Marte, a gravidade dele deformaria a Terra. O chão viraria magma.',.3),
('z','E aí ele engole tudo?!',.45),
('n','Que nada! Buraco negro não é aspirador de pó.',.3),
('n','Se o Sol virasse um, com a mesma massa, a Terra seguiria na mesma órbita.',.35),
('z','No escuro e no frio. Que alívio, hein?',.35),
('n','E o mais próximo que conhecemos está a uns mil e quinhentos anos-luz.',.4),
('z','Ufa! Segue o Zé, que a Nina já achou outro desastre!',.35),
('z','O que assusta mais: o buraco negro ou o Sol sumir? Comenta!',1.1)]
F={'z':'asetrate=24000*1.07,aresample=44100,atempo=0.97','n':'aresample=44100,highpass=f=180,lowpass=f=7500,aecho=0.8:0.5:14:0.22'}
out=[];t=.15;out.append(np.zeros(int(SR*.15)));info=[]
for i,(w,x,g) in enumerate(L):
    a,sr=k.create(x,voice='pm_alex' if w=='z' else 'pf_dora',speed=1.02 if w=='z' else .98,lang='pt-br')
    sf.write('v3/t.wav',a,sr);subprocess.run(['ffmpeg','-y','-v','error','-i','v3/t.wav','-af',F[w],'-ar','44100','-ac','1','v3/l.wav'],check=True)
    b,_=sf.read('v3/l.wav');b=b/abs(b).max()*.85
    info.append(dict(w=w,x=x,t=t,d=len(b)/SR));p=np.zeros(int(SR*(g+.1)));out+=[b,p];t+=(len(b)+len(p))/SR
v=np.concatenate(out);n=int(np.ceil(len(v)/SR*FPS));env=[]
for f in range(n):
    s=v[int(f/FPS*SR):int((f+1)/FPS*SR)];env.append(float(np.sqrt((s**2).mean())) if len(s) else 0)
m=np.percentile([e for e in env if e>.01],90);env=[round(min(1,e/m),3) for e in env]
sf.write('v3/voz.wav',v,SR);json.dump(dict(lines=info,env=env,frames=n,fps=FPS),open('v3/t.json','w'),ensure_ascii=False)
print(n/FPS);[print(i,round(r['t'],2),round(r['d'],2),r['x']) for i,r in enumerate(info)]
