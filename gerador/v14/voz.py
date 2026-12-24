import json,subprocess,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro('/home/claude/tts/kokoro-v1.0.onnx','/home/claude/tts/voices-v1.0.bin')
SR=44100;FPS=24
L=[('z','Nina! O meu bolo tá explodindo!',.15),
('n','Zé, são cento e vinte e quatro velas! É a sua idade em Mercúrio!',.13),
('z','E essa barba?! Eu fiz trinta!',.13),
('n','Trinta na Terra! Idade é a conta de voltas no Sol, e Mercúrio dá uma em oitenta e oito dias.',.17),
('z','Vênus! Quarenta e oito anos e... cadê o resto do bolo?',.13),
('n','Derreteu! Aqui passa de quatrocentos e sessenta graus. E o pior bolo nem chegou!',.17),
('z','Marte! Quinze?! Vou ter que voltar pra escola?',.13),
('n','Calma! O corpo é o mesmo, só muda a conta. E o próximo bolo demora quase dois anos!',.17),
('z','Nina... por que eu tô de babador?',.13),
('n','Porque em Júpiter você tem dois aninhos! Uma volta leva quase doze anos.',.13),
('z','E em Saturno?',.15),
('n','Um! O seu primeiro aniversário aqui foi aos vinte e nove e meio.',.2),
('z','Netuno! Ué... roubaram o meu bolo?!',.13),
('n','Não! Aqui você tem zero. Faltam uns cento e trinta e cinco anos!',.17),
('z','E Netuno? Já fez aniversário?',.13),
('n','Desde que foi descoberto, só um! Em dois mil e onze.',.17),
('z','Eu quero um planeta com bolo todo dia!',.13),
('n','Tem! Num planeta distante, o ano dura umas quatro horas. São cinco bolos por dia!',.2),
('z','Chega! E o Sol, faz quantos?',.13),
('n','Em voltas na galáxia? Pelos cálculos, só uns vinte!',.17),
('z','Vinte?!|O Sol é mais novo que eu!|Ó, me segue aí, vai, que eu não quero cantar parabéns sozinho!',.35),
('z','E você?|Ia querer fazer aniversário em qual planeta?|Me conta!',.15)]
# frases com | sao gravadas separadas, cada uma com ritmo proprio
SP={'Vinte?!':(1.0,.2),'O Sol é mais novo que eu!':(1.03,.3),'Ó, me segue aí, vai, que eu não quero cantar parabéns sozinho!':(1.06,0),'E você?':(.98,.2),'Ia querer fazer aniversário em qual planeta?':(1.04,.3),'Me conta!':(1.0,0)}
F={'z':'asetrate=24000*1.07,aresample=44100,atempo=0.97','n':'aresample=44100,highpass=f=180,lowpass=f=7500,aecho=0.8:0.5:14:0.22'}
out=[];t=.15;out.append(np.zeros(int(SR*.15)));info=[]
for i,(w,x,g) in enumerate(L):
    if '|' in x:
        ps=[]
        for q in x.split('|'):
            y,sr=k.create(q,voice='pm_alex',speed=SP[q][0],lang='pt-br');ix=np.where(abs(y)>.01)[0];y=y[max(0,ix[0]-300):ix[-1]+900];ps+=[y/abs(y).max(),np.zeros(int(sr*SP[q][1]))]
        a=np.concatenate(ps);x=x.replace('|',' ')
    else:a,sr=k.create(x,voice='pm_alex' if w=='z' else 'pf_dora',speed=1.04 if w=='z' else 1.09,lang='pt-br')
    sf.write('v14/t.wav',a,sr);subprocess.run(['ffmpeg','-y','-v','error','-i','v14/t.wav','-af',F[w],'-ar','44100','-ac','1','v14/l.wav'],check=True)
    b,_=sf.read('v14/l.wav');b=b/abs(b).max()*.85
    info.append(dict(w=w,x=x,t=t,d=len(b)/SR));p=np.zeros(int(SR*(g+.1)));out+=[b,p];t+=(len(b)+len(p))/SR
v=np.concatenate(out);n=int(np.ceil(len(v)/SR*FPS));env=[]
for f in range(n):
    s=v[int(f/FPS*SR):int((f+1)/FPS*SR)];env.append(float(np.sqrt((s**2).mean())) if len(s) else 0)
m=np.percentile([e for e in env if e>.01],90);env=[round(min(1,e/m),3) for e in env]
sf.write('v14/voz.wav',v,SR);json.dump(dict(lines=info,env=env,frames=n,fps=FPS),open('v14/t.json','w'),ensure_ascii=False)
print(n/FPS);[print(i,round(r['t'],2),round(r['d'],2),r['x']) for i,r in enumerate(info)]
