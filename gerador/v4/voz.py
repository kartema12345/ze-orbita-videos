import json,subprocess,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro('/home/claude/tts/kokoro-v1.0.onnx','/home/claude/tts/voices-v1.0.bin')
SR=44100;FPS=24
L=[('z','Nina! Meu ovo virou carvão!',.2),
('n','Zé, isso é Vênus! O chão passa de quatrocentos e cinquenta graus.',.25),
('z','Tá bom! Vou fritar em Mercúrio!',.25),
('n','De dia, uns quatrocentos e trinta graus. E quase nenhum ar.',.25),
('n','Sem pressão, a água do ovo ferveria e escaparia. Sobraria uma casca seca.',.3),
('z','E de noite?',.25),
('n','Cento e oitenta graus negativos.',.2),
('z','Picolé de ovo! Próximo!',.3),
('n','Em Marte o ar é tão fino que a água líquida ferve, ou congela.',.25),
('z','Decide, ovo!',.4),
('z','Júpiter é gigante! Lá cabe uma omelete!',.3),
('n','Só que Júpiter não tem chão. Você e a frigideira cairiam.',.3),
('z','Isso se avisa antes!',.35),
('n','Urano já marcou duzentos e vinte e quatro graus negativos.',.25),
('n','E em Netuno, o vento passa de dois mil quilômetros por hora.',.25),
('z','Lá se foi meu último ovo!',.45),
('n','Calma! Tem um lugar. Vênus de novo, mas a cinquenta quilômetros de altura.',.3),
('n','Lá faz uns setenta e cinco graus, com pressão parecida com a daqui. O ovo cozinharia!',.3),
('z','Achei minha cozinha!',.25),
('n','Só não abre a janela. As nuvens são de ácido sulfúrico.',.4),
('z','Meu chapéu!|Ó, me segue, tá?|Amanhã eu queimo outra coisa!',.35),
('z','Tá, e você?|Faria o quê pro almoço em Marte?|Me conta!',1.1)]
# frases com | sao gravadas separadas, cada uma com ritmo proprio, para o convite soar falado
SP={'Meu chapéu!':(1.12,.22),'Ó, me segue, tá?':(1.0,.16),'Amanhã eu queimo outra coisa!':(1.1,0),'Tá, e você?':(1.0,.2),'Faria o quê pro almoço em Marte?':(1.1,.24),'Me conta!':(1.0,0)}
F={'z':'asetrate=24000*1.07,aresample=44100,atempo=0.97','n':'aresample=44100,highpass=f=180,lowpass=f=7500,aecho=0.8:0.5:14:0.22'}
out=[];t=.15;out.append(np.zeros(int(SR*.15)));info=[]
for i,(w,x,g) in enumerate(L):
    if '|' in x:
        ps=[]
        for q in x.split('|'):
            y,sr=k.create(q,voice='pm_alex',speed=SP[q][0],lang='pt-br');ix=np.where(abs(y)>.01)[0];y=y[max(0,ix[0]-300):ix[-1]+900];ps+=[y/abs(y).max(),np.zeros(int(sr*SP[q][1]))]
        a=np.concatenate(ps);x=x.replace('|',' ')
    else:a,sr=k.create(x,voice='pm_alex' if w=='z' else 'pf_dora',speed=1.02 if w=='z' else .98,lang='pt-br')
    sf.write('v4/t.wav',a,sr);subprocess.run(['ffmpeg','-y','-v','error','-i','v4/t.wav','-af',F[w],'-ar','44100','-ac','1','v4/l.wav'],check=True)
    b,_=sf.read('v4/l.wav');b=b/abs(b).max()*.85
    info.append(dict(w=w,x=x,t=t,d=len(b)/SR));p=np.zeros(int(SR*(g+.1)));out+=[b,p];t+=(len(b)+len(p))/SR
v=np.concatenate(out);n=int(np.ceil(len(v)/SR*FPS));env=[]
for f in range(n):
    s=v[int(f/FPS*SR):int((f+1)/FPS*SR)];env.append(float(np.sqrt((s**2).mean())) if len(s) else 0)
m=np.percentile([e for e in env if e>.01],90);env=[round(min(1,e/m),3) for e in env]
sf.write('v4/voz.wav',v,SR);json.dump(dict(lines=info,env=env,frames=n,fps=FPS),open('v4/t.json','w'),ensure_ascii=False)
print(n/FPS);[print(i,round(r['t'],2),round(r['d'],2),r['x']) for i,r in enumerate(info)]
