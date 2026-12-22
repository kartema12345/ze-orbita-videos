import json,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt,fftconvolve
SR=44100;D=json.load(open('v3/t.json'));L=D['lines'];n=int(D['frames']/D['fps']*SR);v,_=sf.read('v3/voz.wav');v=np.pad(v,(0,max(0,n-len(v))))[:n]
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
B=60/112
def saw(k,d,c=900):t=T(d);x=sum(np.sin(2*np.pi*f0(k)*h*t*q)/h for h in range(1,7) for q in(.997,1.003));return lp(x,c)*np.minimum(1,t*60)*np.minimum(1,(d-t)*12)
def pluck(k,d=.5):t=T(d);x=sum(np.sin(2*np.pi*f0(k)*h*t)*np.exp(-t*(5+3*h))/h for h in(1,2,3,4));return x*np.minimum(1,t*400)
def tense(a,b,tr,lv):
    # ostinato grave que desce em semitons, como agua num ralo
    bs=[45,44,43,41];t=a;i=0
    while t<b-.1:
        r0=bs[(i//8)%4]+tr;add(m,saw(r0-12,B/2*.9,420+260*lv),t,.13)
        ar=[0,7,12,15,12,7,15,19][i%8];add(m,pluck(r0+24+ar),t,.13+.03*lv)
        if i%4==0:add(m,kick(),t,.34)
        if lv>0 and i%4==2:add(m,snap(),t,.17)
        if lv>1:add(m,shk(),t,.07);add(m,shk(),t+B/4,.045)
        if i%16==0:add(m,pad([r0,r0+3,r0+7],min(8*B,b-t+.4)),t,.42)
        t+=B/2;i+=1
def light(a,b,tr):
    ch=[[60,64,67],[65,69,72],[62,65,69],[67,71,74]];t=a;i=0
    while t<b-.1:
        c=[k+tr for k in ch[(i//8)%4]]
        if i%8 in(0,3,4,6):add(m,pluck(c[(i*2)%3]+12,.45),t,.2)
        if i%4==0:add(m,bass(c[0]-24),t,.24);add(m,kick(),t,.26)
        if i%4==2:add(m,snap(),t,.17)
        add(m,shk(),t,.055);t+=B/2;i+=1
tense(0,st[4],0,1);tense(st[4],st[8],0,0);tense(st[8],st[11],2,1);tense(st[11],st[15],3,2);light(st[15],st[17],0)
add(m,pad([57,60,64,69],st[19]-st[17]),st[17],.6)
for j in range(7):add(m,bell([81,76,84,79,83,76,88][j],1.8),st[17]+.3+j*.85,.09)
light(st[19],n/SR,2)
def who(d=.32):t=T(d);x=nz(d)[:len(t)];return (lp(x,900)*(1-t/d)+lp(x,4200)*(t/d))*np.sin(np.pi*t/d)**2
for i in range(1,21):add(fx,who(),st[i]-.14,.2)
def noise(a,b,f,g,mod=.5,w=.35):
    t=T(b-a);x=lp(lp(nz(b-a)[:len(t)],f),max(60,f*.25),'high');add(fx,x*(1-mod+mod*np.sin(2*np.pi*w*t)**2)*np.minimum(1,t/.25)*np.minimum(1,(b-a-t)/.25),a,g)
def tone(fa,fb,d,k=3):t=T(d);f=fa+(fb-fa)*t/d;return np.sin(2*np.pi*np.cumsum(f)/SR)*np.minimum(1,t*200)*np.exp(-t*k)
def boom(t0,g=.9):t=T(1.1);add(fx,np.sin(2*np.pi*(38*t+7*(1-np.exp(-14*t))))*np.exp(-t*4),t0,g);add(fx,lp(nz(.5),700)*np.exp(-T(.5)*9),t0,g*.6)
def rumble(a,b,g):noise(a,b,130,g,.4,.9)
boom(.05);rumble(0,st[1],.9)
for k in range(10):add(fx,tone(500+60*k,1500+60*k,.11,9),st[1]+.5+k*.12,.05)
boom(st[1]+1.75,.5);add(fx,bell(88,.7),st[1]+2.6,.12)
add(fx,tone(900,450,.3,5),st[2]+.5,.1);noise(st[3],st[4],500,.25,.6,.5)
for k in(0,1,2):add(fx,bell(74+5*k,.6),st[5]+[.35,2.2,2.35][k],.09)
for k in range(6):add(fx,tone(2600-90*k,700,.55,3),st[6]+.2+k*.42,.05)
t=T(.18);add(fx,lp(nz(.18)[:len(t)],2200)*np.exp(-t*22),st[7]+.2,.7);noise(st[7],st[8],3500,.13,.4,2)
for k in range(8):add(fx,tone(1900+130*k,900,.12,14),st[7]+.45+k*.21,.05)
boom(st[8]+.05,.8);rumble(st[8],st[10],.6);add(fx,tone(700,330,.5,4),st[9]+2.45,.12)
noise(st[10],st[10]+1.12,1700,.35,.5,1.2)
for k in range(5):add(fx,bell(91+[0,3,7,10,14][k],.6),st[10]+.1+k*.16,.05)
t=T(.95);add(fx,bp(nz(.95)[:len(t)],2500,7500)*np.minimum(1,t/.05)*np.exp(-t*2.2),st[10]+1.12,.26)
rumble(st[11],st[13],.5);t=T(1.7);f=260-90*t+40*np.sin(2*np.pi*(5+4*t)*t);add(fx,np.sin(2*np.pi*np.cumsum(f)/SR)*np.minimum(1,t*10)*np.minimum(1,(1.7-t)*4),st[12]+.05,.09)
rumble(st[13],st[15],1.0);noise(st[13]+2.4,st[15],420,.4,.7,1.6)
for k in range(9):add(fx,tone(90+20*(k%3),220,.13,12),st[14]+k*.2,.2)
t=T(1.0);f=np.where(t<.75,330-60*t,300-900*(t-.75));add(fx,(np.sin(2*np.pi*np.cumsum(f)/SR)*.4+.5*bp(nz(1.0)[:len(t)],500,2600))*np.minimum(1,t*20)*np.minimum(1,(1-t)*5),st[15],.2)
add(fx,tone(190,140,.22,6),st[15]+1.0,.35);add(fx,tone(150,110,.3,6),st[15]+1.2,.35)
add(fx,tone(900,160,.7,2.5),st[16]+1.2,.13);add(fx,bell(84,.9),st[16]+1.65,.1)
noise(st[17],st[18],650,.25,.6,.4)
for k in range(14):add(fx,tone(1200+45*k,1250+45*k,.04,30),st[18]+.9+k*.14,.05)
for k in(0,1):add(fx,bell([76,83][k],.8),st[19]+.6+k*.12,.1)
for k in range(13):a=st[19]+.2+k*.5;add(fx,tone(2300+400*(k%3),3100,.09,9),a,.045);add(fx,tone(2900,2400,.08,9),a+.11,.035)
add(fx,bell(81,.7),st[20]+1.6,.09)
for l in L:
    if l['w']=='n':
        t=T(.09)
        for f,o in((1400,.13),(1900,.07)):add(fx,np.sin(2*np.pi*f*t)*np.sin(np.pi*t/.09),max(0,l['t']-o),.05)
e=np.abs(v);w=int(.06*SR);e=fftconvolve(e,np.ones(w)/w,'same');e=np.clip(e/.12,0,1);duck=1-.55*fftconvolve(e,np.ones(8000)/8000,'same')
x=v+m*.45*duck+fx*.55*(1-.3*(1-duck));x*=np.clip((n/SR-np.arange(n)/SR)/.25,0,1);x=np.tanh(x/abs(x).max()*1.25);sf.write('v3/mix.wav',x/abs(x).max()*.88,SR);print('mix',n/SR,'voz/musica',np.std(v)/np.std(m*.45*duck))
