import json,subprocess,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro('/home/claude/tts/kokoro-v1.0.onnx','/home/claude/tts/voices-v1.0.bin')
SR=44100;FPS=24
L=[('z','Nina! Minha árvore de Natal tá derretendo!',.13),
('n','Zé, isso aí é Vênus! Faz quatrocentos e sessenta e quatro graus!',.13),
('z','Ai! O peru virou carvão!',.13),
('n','E sabe a neve lá no topo da montanha? Deve ser metal!',.15),
('z','Metal?! Ah, não! Eu vou pra Marte!',.13),
('z','Aqui tem neve! Mas por que o meu boneco saiu quadrado?!',.13),
('n','Porque é neve de gelo seco! E lá o floco deve ser um cubinho!',.17),
('z','Tá, vou pôr os presentes no chão de Júpiter. Ué! Cadê o chão?!',.13),
('n','Não tem! O presente cai, cai, até ser esmagado e derreter!',.15),
('z','E por que esse gorro tá pesando tanto?!',.13),
('n','Aqui tudo pesa mais que o dobro! Imagina depois da ceia!',.17),
('z','Chega! Onde é que tem Natal branco de verdade?!',.13),
('n','Em Encélado, uma lua de Saturno! A neve é de água, fininha que nem talco.',.15),
('z','Agora sim! Nina? Nina, eu afundei!',.13),
('n','Cuidado! Pelos cálculos, tem lugar com cem metros de neve!',.15),
('z','Perdi a ceia! Quando é o próximo Natal?',.13),
('n','Aqui em Netuno? Um ano dura cento e sessenta e cinco dos nossos!',.17),
('n','E sabia que dois astronautas já avisaram que viram um piloto de roupa vermelha no espaço?',.13),
('z','O Papai Noel?!',.15),
('n','Aí eles tocaram gaita e sininhos: a primeira música tocada no espaço!',.17),
('n','E, de todos os mundos que a gente conhece, só um tem árvore: a Terra. Uns três trilhões!',.2),
('z','Então o Natal é aqui mesmo!|Segue o Zé, que ainda sobrou panetone!|E você?|Ia levar a ceia pra qual planeta?',.12)]
# frases com | sao gravadas separadas, cada uma com ritmo proprio
SP={'Então o Natal é aqui mesmo!':(1.03,.2),'Segue o Zé, que ainda sobrou panetone!':(1.06,.18),'E você?':(1.0,.15),'Ia levar a ceia pra qual planeta?':(1.03,0)}
F={'z':'asetrate=24000*1.07,aresample=44100,atempo=0.97','n':'aresample=44100,highpass=f=180,lowpass=f=7500,aecho=0.8:0.5:14:0.22'}
out=[];t=.15;out.append(np.zeros(int(SR*.15)));info=[]
for i,(w,x,g) in enumerate(L):
    if '|' in x:
        ps=[]
        for q in x.split('|'):
            y,sr=k.create(q,voice='pm_alex',speed=SP[q][0],lang='pt-br');ix=np.where(abs(y)>.01)[0];y=y[max(0,ix[0]-300):ix[-1]+900];ps+=[y/abs(y).max(),np.zeros(int(sr*SP[q][1]))]
        a=np.concatenate(ps);x=x.replace('|',' ')
    else:a,sr=k.create(x,voice='pm_alex' if w=='z' else 'pf_dora',speed=1.04 if w=='z' else 1.09,lang='pt-br')
    sf.write('v17/t.wav',a,sr);subprocess.run(['ffmpeg','-y','-v','error','-i','v17/t.wav','-af',F[w],'-ar','44100','-ac','1','v17/l.wav'],check=True)
    b,_=sf.read('v17/l.wav');b=b/abs(b).max()*.85
    info.append(dict(w=w,x=x,t=t,d=len(b)/SR));p=np.zeros(int(SR*(g+.1)));out+=[b,p];t+=(len(b)+len(p))/SR
v=np.concatenate(out);n=int(np.ceil(len(v)/SR*FPS));env=[]
for f in range(n):
    s=v[int(f/FPS*SR):int((f+1)/FPS*SR)];env.append(float(np.sqrt((s**2).mean())) if len(s) else 0)
m=np.percentile([e for e in env if e>.01],90);env=[round(min(1,e/m),3) for e in env]
sf.write('v17/voz.wav',v,SR);json.dump(dict(lines=info,env=env,frames=n,fps=FPS),open('v17/t.json','w'),ensure_ascii=False)
print(n/FPS);[print(i,round(r['t'],2),round(r['d'],2),r['x']) for i,r in enumerate(info)]
