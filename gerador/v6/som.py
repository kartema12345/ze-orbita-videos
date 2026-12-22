import json,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt,fftconvolve
SR=44100;D=json.load(open('v6/t.json'));L=D['lines'];n=int(D['frames']/D['fps']*SR);v,_=sf.read('v6/voz.wav');v=np.pad(v,(0,max(0,n-len(v))))[:n]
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
B=60/136
def saw(k,d,c=900):t=T(d);x=sum(np.sin(2*np.pi*f0(k)*h*t*q)/h for h in range(1,7) for q in(.997,1.003));return lp(x,c)*np.minimum(1,t*60)*np.minimum(1,(d-t)*12)
def pluck(k,d=.5):t=T(d);x=sum(np.sin(2*np.pi*f0(k)*h*t)*np.exp(-t*(5+3*h))/h for h in(1,2,3,4));return x*np.minimum(1,t*400)
def queda(a,b,ks,lv=1,oct=0):
    # escala que nunca para de descer, sobre baixo de surf
    t=a;i=0;sc=[24,22,19,17,15,12,10,7]
    while t<b-.1:
        r0=ks[(i//16)%len(ks)];add(m,pluck(r0+sc[i%8]+oct),t,.2);add(m,pluck(r0+sc[(i+3)%8]+oct-12),t+B/4,.08)
        if i%2==0:add(m,bass(r0-12+(0 if i%4==0 else 7)),t,.26);add(m,kick(),t,.26*lv)
        else:add(m,snap(),t,.17*lv)
        add(m,shk(),t,.05*lv);add(m,shk(),t+B/4,.035*lv);t+=B/2;i+=1
def lento(a,b,ks):
    t=a;i=0
    while t<b-.1:
        r0=ks[(i//4)%len(ks)];add(m,saw(r0-12,B*1.1,380),t,.17);add(m,mar(r0+[0,3,6,3][i%4],.7),t+B/2,.14)
        if i%2==0:add(m,kick(),t,.3)
        t+=B;i+=1
def globo(a,b,ks):
    t=a;i=0
    while t<b-.1:
        r0=ks[(i//8)%len(ks)]
        if i%8==0:add(m,pad([r0,r0+4,r0+7,r0+11],min(4*B,b-t+.3)),t,.55)
        add(m,bell(r0+24+[0,7,11,4,14,7,11,16][i%8],.8),t,.07)
        if i%4==0:add(m,bass(r0-12),t,.22);add(m,kick(),t,.18)
        add(m,shk(),t,.03);t+=B/2;i+=1
def gelo(a,b,ks):
    t=a;i=0
    while t<b-.1:
        r0=ks[(i//8)%len(ks)];add(m,bell(r0+24+[0,3,7,12,7,3,10,7][i%8],.7),t,.08)
        if i%4==0:add(m,bass(r0-12),t,.22)
        if i%4==2:add(m,snap(),t,.12)
        add(m,shk(),t,.045);t+=B/2;i+=1
queda(.5,st[3],[52,50]);globo(st[3],st[4],[48,53]);queda(st[4],st[5],[55,60],.6);queda(st[5],st[7],[52,53]);lento(st[7],st[9],[45,46]);queda(st[9],st[11],[53,56],1.3,2);globo(st[11],st[12],[50,55]);gelo(st[12],st[14]-.9,[57,53])
queda(st[14],st[16],[50,51],1.4);globo(st[16],st[17],[48,53,55]);add(m,pad([60,64,67,72],2.6),st[17],.7)
for j in range(6):add(m,bell([72,76,79,84,88,91][j],1.2),st[17]+.1+j*.11,.1)
globo(st[18],st[19],[45,53]);queda(st[19],st[20],[57,53,60]);gelo(st[20],n/SR,[60,65,67])
def who(d=.32):t=T(d);x=nz(d)[:len(t)];return (lp(x,900)*(1-t/d)+lp(x,4200)*(t/d))*np.sin(np.pi*t/d)**2
for i in range(1,len(L)):add(fx,who(),st[i]-.14,.2)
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
def vento(a,b,g,f=1800):noise(a,b,f,g,.35,.7);noise(a,b,5200,g*.35,.3,1.7)
def assobio(t0,d,fa,fb_,g):t=T(d);f=fa+(fb_-fa)*(t/d)**1.4;add(fx,np.sin(2*np.pi*np.cumsum(f*(1+.012*np.sin(2*np.pi*6*t)))/SR)*np.minimum(1,t*20)*np.minimum(1,(d-t)*8),t0,g)
boom(.14,1.0);rumble(.1,1.3,.8);add(fx,lp(nz(.6),1800)*np.exp(-T(.6)*6),.14,.6)
for k in(0,1):add(fx,tone(700,880,.09,12),.75+k*.13,.14)
assobio(1.1,1.4,1500,520,.12)
for x,y,g in((1,3,.42),(4,7,.36),(9,11,.55),(14,16,.6),(19,20,.4)):vento(st[x],st[y],g)
for x in(3,11,16,18):add(fx,bell(84,1.0),st[x]+.15,.08)
for k in range(12):add(fx,tone(900+k*60,900+k*60,.03,40),st[3]+.9+k*.14,.05)
for k in range(3):add(fx,tone(620,760,.07,14),st[4]+.4+k*.28,.06)
t0=st[5]+2.2
for k in range(16):add(fx,tone(500+k*45,520+k*45,.04,30),t0+k*.15,.06)
fry(st[6],st[7],.2);add(fx,lp(nz(.3),2500)*np.exp(-T(.3)*8),st[6]+.05,.4)
rumble(st[6],st[11],.45);noise(st[7],st[9],420,.55,.5,.5)
for k in range(22):add(fx,tone(140+160*r.random(),320+260*r.random(),.16,11),st[7]+.2+r.random()*(st[9]-st[7]-.4),.13)
add(fx,who(.6),st[9]+.05,.6);add(fx,tone(300,1500,.4,3),st[9]+.05,.1)
k0=int(np.ceil(st[9]*1.55))
for k in range(k0,int(st[11]*1.55)+1):
    if k/1.55<st[11]-.1:boom(k/1.55,.5);add(fx,tone(520,180,.16,14),k/1.55,.22)
add(fx,tone(300,620,1.0,.6),st[11]+1.1,.08);clang(st[11]+2.0,.12)
noise(st[12],st[14],700,.34,.6,.5)
for k in range(24):add(fx,tone(2100+300*(k%2),2000,.03,40),st[12]+.2+k*.075,.06)
p0=st[14]-.98;add(fx,tone(260,760,.24,5),p0,.3);assobio(p0+.45,.5,1500,700,.12)
rumble(st[14],st[16],.8);fry(st[14],st[16],.07)
for k in range(20):add(fx,tone(300+k*55,330+k*55,.06,18),st[14]+2.0+k*.11,.06)
for k in(0,1,2):add(fx,tone(980,980,.12,4),st[15]+.1+k*.3,.07)
d0=st[17]-st[16];assobio(st[16]+d0*.25,d0*.67,320,1400,.05)
add(fx,who(.6),st[17]-.1,.6);boom(st[17]+.1,.5)
for k in range(5):add(fx,bell(84+[0,4,7,12,16][k],.8),st[17]+.35+k*.08,.08)
assobio(st[17]+2.6,.9,1400,480,.13)
for k in range(4):add(fx,who(.7),st[18]+.3+k*1.05,.35)
add(fx,bell(84,.8),st[19]+1.1,.1);add(fx,bell(91,.8),st[19]+1.22,.1)
boom(st[20],.5);add(fx,bell(84,.8),st[20]+2.4,.1)
for q0 in range(9):
    b0=st[20]+.5+q0*.5
    for z in range(3):add(fx,tone(2700,2700*(1.25 if z%2 else .85),.07,14),b0+z*.09,.03)
for l in L:
    if l['w']=='n':
        t=T(.09)
        for f,o in((1400,.13),(1900,.07)):add(fx,np.sin(2*np.pi*f*t)*np.sin(np.pi*t/.09),max(0,l['t']-o),.05)
e=np.abs(v);w=int(.06*SR);e=fftconvolve(e,np.ones(w)/w,'same');e=np.clip(e/.12,0,1);duck=1-.55*fftconvolve(e,np.ones(8000)/8000,'same')
x=v+m*.45*duck+fx*.55*(1-.3*(1-duck));x*=np.clip((n/SR-np.arange(n)/SR)/.25,0,1);x=np.tanh(x/abs(x).max()*1.25);sf.write('v6/mix.wav',x/abs(x).max()*.88,SR);print('mix',n/SR,'voz/musica',np.std(v)/np.std(m*.45*duck))
