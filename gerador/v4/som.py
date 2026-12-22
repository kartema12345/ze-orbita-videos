import json,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt,fftconvolve
SR=44100;D=json.load(open('v4/t.json'));L=D['lines'];n=int(D['frames']/D['fps']*SR);v,_=sf.read('v4/voz.wav');v=np.pad(v,(0,max(0,n-len(v))))[:n]
r=np.random.default_rng(23);st=[0]+[l['t']-.12 for l in L[1:]]+[n/SR];m=np.zeros(n);fx=np.zeros(n)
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
B=60/124
def saw(k,d,c=900):t=T(d);x=sum(np.sin(2*np.pi*f0(k)*h*t*q)/h for h in range(1,7) for q in(.997,1.003));return lp(x,c)*np.minimum(1,t*60)*np.minimum(1,(d-t)*12)
def pluck(k,d=.5):t=T(d);x=sum(np.sin(2*np.pi*f0(k)*h*t)*np.exp(-t*(5+3*h))/h for h in(1,2,3,4));return x*np.minimum(1,t*400)
def coz(a,b,ks,sw=1,lv=1):
    # cozinha atrapalhada: marimba saltitante, contrabaixo e colheres
    t=a;i=0
    while t<b-.1:
        r0=ks[(i//8)%len(ks)];ar=[0,7,4,12,None,9,7,4][i%8];off=B/2*.16*sw if i%2 else 0
        if ar is not None:add(m,mar(r0+12+ar),t+off,.17)
        if i%4==0:add(m,bass(r0-12+(7 if i%8==4 else 0)),t,.27);add(m,kick(),t,.24*lv)
        if i%4==2:add(m,snap(),t,.2*lv);add(m,bell(r0+36,.12),t,.03)
        add(m,shk(),t+off,.055*lv);t+=B/2;i+=1
def frio(a,b,ks):
    t=a;i=0
    while t<b-.1:
        r0=ks[(i//8)%len(ks)]
        if i%8==0:add(m,pad([r0,r0+3,r0+7,r0+14],min(4*B,b-t+.3)),t,.45)
        if i%2==0:add(m,bell(r0+24+[0,7,3,14][(i//2)%4],1.0),t,.09)
        if i%4==0:add(m,bass(r0-12),t,.2)
        t+=B/2;i+=1
def corre(a,b,ks):
    t=a;i=0
    while t<b-.1:
        r0=ks[(i//8)%len(ks)];add(m,saw(r0-12,B/2*.8,620),t,.12);add(m,mar(r0+12+[0,3,7,10,12,10,7,3][i%8]),t,.15)
        if i%2==0:add(m,kick(),t,.32)
        else:add(m,snap(),t,.15)
        add(m,shk(),t,.06);add(m,shk(),t+B/4,.04);t+=B/2;i+=1
corre(0,st[2],[52,51]);coz(st[2],st[5],[60,57,62,55]);frio(st[5],st[8],[57,53]);coz(st[8],st[10],[62,58]);coz(st[10],st[11],[65,60]);corre(st[11],st[13],[55,54]);frio(st[13],st[14],[52,50]);corre(st[14],st[16],[50,53])
add(m,pad([60,64,67,72],st[17]-st[16]+.4),st[16],.6)
for j in range(8):add(m,bell([72,76,79,84,83,79,88,91][j],1.6),st[16]+.2+j*.5,.09)
coz(st[17],st[19],[67,64,69,62]);corre(st[19],st[20],[57,56]);coz(st[20],n/SR,[65,62,67,60])
def who(d=.32):t=T(d);x=nz(d)[:len(t)];return (lp(x,900)*(1-t/d)+lp(x,4200)*(t/d))*np.sin(np.pi*t/d)**2
for i in range(1,22):add(fx,who(),st[i]-.14,.2)
def noise(a,b,f,g,mod=.5,w=.35):
    t=T(b-a);x=lp(lp(nz(b-a)[:len(t)],f),max(60,f*.25),'high');add(fx,x*(1-mod+mod*np.sin(2*np.pi*w*t)**2)*np.minimum(1,t/.25)*np.minimum(1,(b-a-t)/.25),a,g)
def tone(fa,fb,d,k=3):t=T(d);f=fa+(fb-fa)*t/d;return np.sin(2*np.pi*np.cumsum(f)/SR)*np.minimum(1,t*200)*np.exp(-t*k)
def boom(t0,g=.9):t=T(1.1);add(fx,np.sin(2*np.pi*(38*t+7*(1-np.exp(-14*t))))*np.exp(-t*4),t0,g);add(fx,lp(nz(.5),700)*np.exp(-T(.5)*9),t0,g*.6)
def rumble(a,b,g):noise(a,b,130,g,.4,.9)
def fry(a,b,g=.12):
    d=b-a;t=T(d);x=lp(nz(d)[:len(t)],3500,'high');p=(r.random(len(t))<.0009)*r.random(len(t))*9;p=bp(p,1800,6000)*2.2;add(fx,(x*.5+p)*np.minimum(1,t/.15)*np.minimum(1,(d-t)/.2),a,g)
def clang(t0,g=.2):
    t=T(.9)
    for f,q in((620,5),(1483,7),(2410,9),(3790,12)):add(fx,np.sin(2*np.pi*f*t)*np.exp(-t*q),t0,g/2)
def pops(a,b,k0):
    k=int((b-a)*9)
    for z in range(k):add(fx,tone(300+500*r.random(),900+600*r.random(),.07,20),a+(b-a)*r.random(),.07)
clang(.03,.3);boom(.05,.6);fry(0,st[2],.3);rumble(0,st[2],.4)
add(fx,tone(300,1400,1.2,1),st[1]+1.4,.05);add(fx,bell(84,.8),st[2]+.5,.1);clang(st[2]+.1,.1)
add(fx,tone(300,1300,1.2,1),st[3]+.5,.05);pops(st[4]+.2,st[4]+2.9,1);fry(st[4],st[5],.12)
add(fx,tone(900,180,st[6]-st[5],1),st[5],.08)
noise(st[6],st[8],700,.22,.6,.5);t=T(.5);add(fx,bp(nz(.5)[:len(t)],3000,8000)*np.exp(-t*9),st[6]+.35,.25)
for k in range(5):add(fx,bell(91+[0,3,7,10,14][k],.6),st[6]+.35+k*.1,.05)
add(fx,bell(88,.7),st[7]+.1,.12);pops(st[8],st[10],1);noise(st[8],st[10],900,.18,.6,.4)
for k in(0,1):add(fx,tone([520,360][k],[480,330][k],.12,8),st[9]+1.0+k*.13,.12)
for k in(0,1,2):add(fx,bell(72+4*k,.6),st[10]+.2+k*.13,.08)
t=T(1.6);f=1100-480*t;add(fx,np.sin(2*np.pi*np.cumsum(f)/SR)*np.minimum(1,t*10)*np.minimum(1,(1.6-t)*4),st[11]+.05,.08)
noise(st[11],st[13],1500,.4,.3,.8);noise(st[13],st[14],600,.22,.6,.5);t=T(.5);add(fx,bp(nz(.5)[:len(t)],3000,8000)*np.exp(-t*9),st[13]+.1,.2)
noise(st[14],st[16],1300,.6,.55,1.1);noise(st[14],st[16],400,.4,.5,.7);add(fx,tone(400,1700,.7,2),st[14]+1.4,.1);add(fx,tone(700,2100,.9,2),st[15]+.1,.13)
noise(st[16],st[17],500,.18,.4,.3);add(fx,tone(220,880,2.8,.6),st[16]+.3,.05)
fry(st[17],st[19],.2);add(fx,bell(96,1.0),st[17]+3.6,.13)
for k in range(2):add(fx,tone(500,1300,.3,5),st[18]+.1+k*.9,.1)
for k in range(16):add(fx,tone(1700+500*r.random(),700,.08,22),st[19]+.6+k*.17,.06)
fry(st[19]+1.5,st[20]+.8,.22);add(fx,tone(700,260,.45,5),st[20]+.05,.12)
for k in(0,1):add(fx,bell([79,86][k],.8),st[20]+1.0+k*.12,.1)
add(fx,bell(84,.8),st[21]+2.0,.1)
for l in L:
    if l['w']=='n':
        t=T(.09)
        for f,o in((1400,.13),(1900,.07)):add(fx,np.sin(2*np.pi*f*t)*np.sin(np.pi*t/.09),max(0,l['t']-o),.05)
e=np.abs(v);w=int(.06*SR);e=fftconvolve(e,np.ones(w)/w,'same');e=np.clip(e/.12,0,1);duck=1-.55*fftconvolve(e,np.ones(8000)/8000,'same')
x=v+m*.45*duck+fx*.55*(1-.3*(1-duck));x*=np.clip((n/SR-np.arange(n)/SR)/.25,0,1);x=np.tanh(x/abs(x).max()*1.25);sf.write('v4/mix.wav',x/abs(x).max()*.88,SR);print('mix',n/SR,'voz/musica',np.std(v)/np.std(m*.45*duck))
