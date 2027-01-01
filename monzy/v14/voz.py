import json,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt
from kokoro_onnx import Kokoro
from roteiro import R
k=Kokoro('/home/claude/tts/kokoro-v1.0.onnx','/home/claude/tts/voices-v1.0.bin')
SR=24000;FPS=30
for nome,q0 in R.items():
    out=[np.zeros(int(SR*.12))];t=.12;info=[]
    for c,x,f,g in q0['L']:
        y,_=k.create(f or x,voice=q0.get('voz','pm_alex'),speed=q0.get('vel',1.1),lang='pt-br');ix=np.where(abs(y)>.004)[0];y=y[max(0,ix[0]-900):ix[-1]+1200];y=y/abs(y).max()*.85
        info.append(dict(c=c,x=x,t=t,d=len(y)/SR));out+=[y,np.zeros(int(SR*g))];t+=len(y)/SR+g
    v=np.concatenate(out);n=int(np.ceil(t*FPS));N=int(n/FPS*SR);v=np.pad(v,(0,max(0,N-len(v))))[:N]
    env=[float(np.sqrt((v[int(i/FPS*SR):int((i+1)/FPS*SR)]**2).mean())) for i in range(n)];m=np.percentile([e for e in env if e>.01],90)
    json.dump(dict(lines=info,env=[round(min(1,e/m),3) for e in env],frames=n,fps=FPS),open(f't_{nome}.json','w'),ensure_ascii=False)
    mus=np.zeros(N);r=np.random.default_rng(ord(nome));b=60/q0['bpm'];f0=lambda q:440*2**((q-69)/12);T=lambda d:np.arange(int(d*SR))/SR
    def A(x,q,g):
        i=int(q*SR);j=min(N,i+len(x))
        if j>i:mus[i:j]+=x[:j-i]*g
    pt={'a':[1,2,3,2,1,3,2,3],'b':[3,1,2,1,3,2,1,2],'c':[1,3,1,2,3,1,3,2]}[nome];i=0;q=0
    while q<n/FPS-.3:
        ch=q0['ch'][(i//8)%4]
        if i%8==0:
            z=T(b*4);A(sum(np.sin(2*np.pi*f0(p)*z*c) for p in ch for c in(.998,1.002))*np.minimum(1,z*3)*np.exp(-z*.7),q,.045)
        z=T(.35);A((np.sin(2*np.pi*f0(ch[pt[i%8]]+12)*z)+.25*np.sign(np.sin(2*np.pi*f0(ch[pt[i%8]]+12)*z)))*np.exp(-z*10),q,.06)
        if i%4==0 or(nome=='c' and i%8==3):z=T(.22);A(np.sin(2*np.pi*(48*z+4*(1-np.exp(-25*z))))*np.exp(-z*16),q,.3)
        if i%4==2:z=T(.08);A(sosfilt(butter(2,[1500,5000],'band',fs=SR,output='sos'),r.standard_normal(len(z)))*np.exp(-z*45),q,.14)
        q+=b/2;i+=1
    for j,l in enumerate(info):
        if j and info[j-1]['c']!=l['c']:
            z=T(.35);A(sosfilt(butter(2,1800,fs=SR,output='sos'),r.standard_normal(len(z)))*np.sin(np.pi*z/.35)**2,l['t']-.3,.35)
            for p,d in((79,.1),(86,.18)):z=T(.4);A(np.sin(2*np.pi*f0(p)*z)*np.exp(-z*9),l['t']+d,.1)
    x=v+mus*.5*np.clip((n/FPS-np.arange(N)/SR)/.6,0,1);sf.write(f'mix_{nome}.wav',x/abs(x).max()*.9,SR)
    print(nome,n/FPS);[print(' ',l['c'],round(l['t'],2),round(l['d'],2),l['x']) for l in info]
