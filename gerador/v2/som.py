import json,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt,fftconvolve
SR=44100;D=json.load(open('v2/t.json'));L=D['lines'];n=int(D['frames']/D['fps']*SR);v,_=sf.read('v2/voz.wav');v=np.pad(v,(0,max(0,n-len(v))))[:n]
r=np.random.default_rng(11);st=[0]+[l['t']-.12 for l in L[1:]]+[n/SR];m=np.zeros(n);fx=np.zeros(n)
def lp(x,f,b='low'):return sosfilt(butter(2,f,b,fs=SR,output='sos'),x)
def bp(x,a,b):return sosfilt(butter(2,[a,b],'band',fs=SR,output='sos'),x)
def add(b,x,t,g=1):
    i=int(t*SR);k=min(len(x),n-i)
    if k>0 and i>=0:b[i:i+k]+=x[:k]*g
def T(d):return np.arange(int(d*SR))/SR
f0=lambda k:440*2**((k-69)/12)
nz=lambda d:r.standard_normal(int(d*SR))
def mar(k,d=.42):t=T(d);f=f0(k);return (np.sin(2*np.pi*f*t)*np.exp(-t*8)+.4*np.sin(2*np.pi*3.93*f*t)*np.exp(-t*26))*np.minimum(1,t*500)
def bass(k,d=.34):t=T(d);x=sum(np.sin(2*np.pi*f0(k)*h*t)/h for h in(1,2,3));return x*np.exp(-t*5)*np.minimum(1,t*300)
def pad(ks,d):t=T(d);return sum(np.sin(2*np.pi*f0(k)*t*c+k)for k in ks for c in(.996,1,1.005))*np.minimum(1,t/.7)*np.minimum(1,(d-t)/.7)/len(ks)/3
def bell(k,d=1.6):t=T(d);return (np.sin(2*np.pi*f0(k)*t)+.5*np.sin(2*np.pi*2.76*f0(k)*t)*np.exp(-t*4))*np.exp(-t*2.6)
def kick():t=T(.25);return np.sin(2*np.pi*(46*t+5*(1-np.exp(-24*t))))*np.exp(-t*14)
def snap():t=T(.09);return bp(nz(.09)[:len(t)],1500,4200)*np.exp(-t*45)
def shk():t=T(.045);return lp(nz(.045)[:len(t)],6500,'high')*np.exp(-t*70)
B=60/126
def groove(a,b,tr,mode):
    # menor saltitante, sobe de tom a cada planeta
    ch=[[57,60,64],[53,57,60],[55,59,62],[52,56,59]] if mode=='m' else [[60,64,67],[57,60,64],[53,57,60],[55,59,62]]
    pat=[0,None,2,1,None,2,1,2];t=a;i=0
    while t<b-.12:
        c=[k+tr for k in ch[(i//8)%4]]
        if pat[i%8] is not None:add(m,mar(c[pat[i%8]]+12),t,.2)
        if i%8 in(0,3,6):add(m,bass(c[0]-24),t,.24)
        if i%4==0:add(m,kick(),t,.32)
        if i%4==2:add(m,snap(),t,.2)
        add(m,shk(),t,.05+.03*(i%2));t+=B/2;i+=1
def dream(a,b):
    ch=[[62,66,69,73],[59,62,66,69],[55,59,62,66],[57,61,64,69]];t=a;i=0
    while t<b-.2:
        d=min(4.2,b-t+.5);add(m,pad(ch[i%4],d),t,.5);add(m,pad([ch[i%4][0]-24],d),t,.45)
        for j in range(4):
            if t+j*.9<b-.3:add(m,bell(ch[i%4][(j*3)%4]+12),t+j*.9,.1)
        t+=3.6;i+=1
groove(0,st[4],0,'m');groove(st[4],st[8],2,'m');groove(st[8],st[10],3,'m');groove(st[10],st[12],5,'m');groove(st[12],st[14],4,'M');groove(st[14],st[16]-.25,7,'m');dream(st[16],st[20]);groove(st[20],st[21],0,'M');groove(st[21],n/SR,2,'M')
def who(d=.32):t=T(d);x=nz(d)[:len(t)];return (lp(x,900)*(1-t/d)+lp(x,4200)*(t/d))*np.sin(np.pi*t/d)**2
for i in range(1,22):add(fx,who(),st[i]-.14,.2)
def noise(a,b,f,g,mod=.5,w=.35):
    t=T(b-a);x=lp(lp(nz(b-a)[:len(t)],f),max(60,f*.25),'high');add(fx,x*(1-mod+mod*np.sin(2*np.pi*w*t)**2)*np.minimum(1,t/.25)*np.minimum(1,(b-a-t)/.25),a,g)
noise(st[4],st[8],170,.8,.3,.8);noise(st[8],st[10],900,.22,.7,.4);noise(st[10],st[11],2200,.42,.3,2.2);noise(st[11],st[12],220,.6,.4,.5);noise(st[14],st[16],2800,.5,.45,1.7);noise(st[16],st[20],420,.2,.6,.25);noise(st[21],n/SR,3000,.05,.6,.5)
def tone(fa,fb,d,k=3):t=T(d);f=fa+(fb-fa)*t/d;return np.sin(2*np.pi*np.cumsum(f)/SR)*np.minimum(1,t*200)*np.exp(-t*k)
add(fx,tone(300,900,.14,8),.1,.3)                      # capacete sai
for k in range(6):add(fx,tone(980,980,.07,20),st[1]+1.0+k*.45,.09)   # contagem
add(fx,tone(150,420,.5,1.5),st[3]+.15,.13)             # bochecha enche
for i in(4,8):t=T(.4);add(fx,np.sin(2*np.pi*(70*t+6*(1-np.exp(-18*t))))*np.exp(-t*9),st[i]+.32,.8);add(fx,lp(nz(.3),1400)*np.exp(-T(.3)*14),st[i]+.32,.35)
add(fx,tone(420,110,1.6,.8),st[6]+.5,.13)              # esmagado
t=T(1.7);add(fx,bp(nz(1.7)[:len(t)],2500,7000)*np.minimum(1,t/.1)*np.minimum(1,(1.7-t)/.5),st[7]+.05,.2)  # vapor
add(fx,tone(500,560,.1,14),st[9]+.2,.16);add(fx,tone(700,760,.1,14),st[9]+.75,.16)
add(fx,tone(1100,260,1.5,.7),st[10]+.75,.12)           # queda
t=T(.75);f=92+14*np.sin(2*np.pi*5*t)-26*t;ph=np.cumsum(f)/SR;add(fx,lp(np.sign(np.sin(2*np.pi*ph))*(.7+.3*nz(.75)[:len(t)]),520)*np.minimum(1,t*30)*np.minimum(1,(.75-t)/.2),st[13]-.42,.26)  # "foi o planeta"
for k in range(7):add(fx,bell(86+[0,3,7,10,12,15,19][k],.7),st[19]+.3+k*.2,.05)   # congelando
t=T(.35);add(fx,lp(nz(.35)[:len(t)],5200,'high')*np.exp(-t*16),st[20]+.02,.4);add(fx,bell(91,.8),st[20]+.02,.12)
for k in(0,1):add(fx,bell([76,83][k],.8),st[20]+.3+k*.12,.1)
for k in range(9):a=st[21]+.2+k*.42;add(fx,tone(2300+400*(k%3),3100,.09,9),a,.05);add(fx,tone(2900,2400,.08,9),a+.11,.04)  # passarinhos
add(fx,bell(81,.7),st[21]+1.6,.09)
for l in L:
    if l['w']=='n':
        t=T(.09)
        for f,o in((1400,.13),(1900,.07)):add(fx,np.sin(2*np.pi*f*t)*np.sin(np.pi*t/.09),max(0,l['t']-o),.05)
e=np.abs(v);w=int(.06*SR);e=fftconvolve(e,np.ones(w)/w,'same');e=np.clip(e/.12,0,1);duck=1-.55*fftconvolve(e,np.ones(8000)/8000,'same')
x=v+m*.45*duck+fx*.55*(1-.3*(1-duck));x*=np.clip((n/SR-np.arange(n)/SR)/.25,0,1);x=np.tanh(x/abs(x).max()*1.25);sf.write('v2/mix.wav',x/abs(x).max()*.88,SR);print('mix',n/SR,'voz/musica',np.std(v)/np.std(m*.45*duck))
