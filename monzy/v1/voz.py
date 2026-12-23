import json,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt
from kokoro_onnx import Kokoro
k=Kokoro('/home/claude/tts/kokoro-v1.0.onnx','/home/claude/tts/voices-v1.0.bin')
SR=24000;FPS=30
# (cena, texto da legenda, texto falado se for diferente, pausa)
L=[(0,'Quatro abas do PokeIdle abertas e você perdido no meio delas?','Quatro abas do Póque Áidou abertas, e você perdido no meio delas?',.3),
(1,'Esse é o Monzy: um programa de Windows que junta tudo numa janela só.','Esse é o Mônzi: um programa de Uíndous que junta tudo numa janela só.',.35),
(2,'Primeiro, as contas. O jogo permite até quatro por pessoa, e aqui elas ficam lado a lado.',None,.2),
(2,'Cada uma tem a própria sessão, e o login é feito na página oficial do jogo.',None,.4),
(3,'Segundo: caçar shiny barato. No Ajudante do Mercado, você escolhe o pokémon, os atributos e quantas Gemas quer pagar.','Segundo: caçar xáini barato. No Ajudante do Mercado, você escolhe o pokémon, os atributos e quantas gemas quer pagar.',.2),
(3,'Quando aparece um dentro do seu preço, chega um aviso no Windows.','Quando aparece um dentro do seu preço, chega um aviso no Uíndous.',.4),
(4,'Terceiro: não vender no escuro. O Precificador, que é do plano Pro, ajuda você a ter uma ideia de preço antes de anunciar.','Terceiro: não vender no escuro. O Precificador, que é do plano pró, ajuda você a ter uma ideia de preço antes de anunciar.',.4),
(5,'Quarto: se você está começando, tem uma aba que explica o jogo e dá dicas pra evoluir.',None,.4),
(6,'Quanto custa? No grátis, você abre uma conta.',None,.2),
(6,'E nestes primeiros meses do Monzy, o mensal está em promoção: só quatro reais e noventa!','E nestes primeiros meses do Mônzi, o mensal está em promoção: só quatro reais e noventa!',.15),
(6,'São quatro contas por trinta dias, e não renova sozinho.',None,.2),
(6,'Tem também o vitalício: noventa e nove e noventa, uma vez só.',None,.4),
(7,'Pra instalar, use o link da descrição: baixe, rode o instalador, crie sua conta e entre no jogo.',None,.2),
(7,'O Windows pode mostrar um aviso de programa novo. Por isso, baixe só pelo link oficial.','O Uíndous pode mostrar um aviso de programa novo. Por isso, baixe só pelo link oficial.',.4),
(8,'Qual função você quer ver no próximo vídeo? Conta nos comentários!',None,1.3)]
out=[np.zeros(int(SR*.25))];t=.25;info=[]
for c,x,f,g in L:
    y,_=k.create(f or x,voice='pm_alex',speed=1.04,lang='pt-br');ix=np.where(abs(y)>.01)[0];y=y[max(0,ix[0]-300):ix[-1]+1200];y=y/abs(y).max()*.85
    info.append(dict(c=c,x=x,t=t,d=len(y)/SR));out+=[y,np.zeros(int(SR*g))];t+=len(y)/SR+g
v=np.concatenate(out);n=int(np.ceil(t*FPS));N=int(n/FPS*SR);v=np.pad(v,(0,max(0,N-len(v))))[:N]
env=[float(np.sqrt((v[int(i/FPS*SR):int((i+1)/FPS*SR)]**2).mean())) for i in range(n)];m=np.percentile([e for e in env if e>.01],90);env=[round(min(1,e/m),3) for e in env]
json.dump(dict(lines=info,env=env,frames=n,fps=FPS),open('t.json','w'),ensure_ascii=False)
# trilha: acordes suaves e batida leve, baixa sob a voz
mus=np.zeros(N);r=np.random.default_rng(5);b=60/96;f0=lambda q:440*2**((q-69)/12);A=lambda x,q,g:mus.__setitem__(slice(int(q*SR),int(q*SR)+len(x)),mus[int(q*SR):int(q*SR)+len(x)]+(x*g)[:max(0,N-int(q*SR))])
T=lambda d:np.arange(int(d*SR))/SR;i=0;q=0
while q<n/FPS-.3:
    ch=[[45,60,64,67],[41,57,60,64],[48,60,64,67],[43,59,62,67]][(i//8)%4]
    if i%8==0:
        z=T(min(b*4,n/FPS-q));A(sum(np.sin(2*np.pi*f0(p)*z*c) for p in ch for c in(.998,1.002))*np.minimum(1,z*3)*np.exp(-z*.7),q,.045)
    z=T(.4);A(np.sin(2*np.pi*f0(ch[1+[0,2,1,2][i%4]]+12)*z)*np.exp(-z*9),q,.07)
    if i%4==0:z=T(.22);A(np.sin(2*np.pi*(48*z+4*(1-np.exp(-25*z))))*np.exp(-z*16),q,.3)
    if i%4==2:z=T(.08);A(sosfilt(butter(2,[1500,5000],'band',fs=SR,output='sos'),r.standard_normal(len(z)))*np.exp(-z*45),q,.14)
    q+=b/2;i+=1
for j,l in enumerate(info):
    if j and info[j-1]['c']!=l['c']:
        z=T(.35);w=sosfilt(butter(2,1800,fs=SR,output='sos'),r.standard_normal(len(z)))*np.sin(np.pi*z/.35)**2;A(w,l['t']-.3,.35)
for l in (info[5],):
    for p,d in((84,.5),(91,.62)):z=T(.7);A(np.sin(2*np.pi*f0(p)*z)*np.exp(-z*6),l['t']+d,.22)
fade=np.clip((n/FPS-np.arange(N)/SR)/.8,0,1);x=v+mus*.55*fade;sf.write('mix.wav',x/abs(x).max()*.9,SR)
print(n/FPS);[print(l['c'],round(l['t'],2),round(l['d'],2),l['x']) for l in info]
