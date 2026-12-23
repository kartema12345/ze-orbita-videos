import json,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt,fftconvolve
SR=44100;D=json.load(open('v7/t.json'));L=D['lines'];n=int(D['frames']/D['fps']*SR);v,_=sf.read('v7/voz.wav');v=np.pad(v,(0,max(0,n-len(v))))[:n]
r=np.random.default_rng(41);st=[0]+[l['t']-.12 for l in L[1:]]+[n/SR];m=np.zeros(n);fx=np.zeros(n)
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
def saw(k,d,c=900):t=T(d);x=sum(np.sin(2*np.pi*f0(k)*h*t*q)/h for h in range(1,7) for q in(.997,1.003));return lp(x,c)*np.minimum(1,t*60)*np.minimum(1,(d-t)*12)
def pluck(k,d=.5):t=T(d);x=sum(np.sin(2*np.pi*f0(k)*h*t)*np.exp(-t*(5+3*h))/h for h in(1,2,3,4));return x*np.minimum(1,t*400)
def marcha(a,b,ks,lv=1,oc=0):
    # marcha de aviador: tuba, caixa e assobio de pluck em tercinas
    t=a;i=0;mel=[12,16,19,24,19,16,21,19,17,21,24,21,19,16,14,12]
    while t<b-.1:
        r0=ks[(i//8)%len(ks)];add(m,bass(r0-12+(0 if i%4<2 else 7)) if i%2==0 else mar(r0+7,.2),t,.27 if i%2==0 else .16)
        if i%2==0:add(m,kick(),t,.25*lv)
        else:add(m,snap(),t,.19*lv);add(m,snap(),t+B/3,.08*lv)
        k=mel[i%16]+oc
        add(m,pluck(r0+k),t,.17);add(m,pluck(r0+k+(4 if i%3 else 7)),t+B/3,.08)
        add(m,shk(),t,.05*lv);t+=B/2;i+=1
def forno(a,b,ks):
    t=a;i=0
    while t<b-.1:
        r0=ks[(i//8)%len(ks)];add(m,saw(r0-12,B*.55,520+80*(i%4)),t,.15)
        add(m,mar(r0+[0,1,4,5,7,5,4,1][i%8]+12,.5),t,.13)
        if i%4==0:add(m,kick(),t,.28)
        if i%4==2:add(m,snap(),t,.14)
        add(m,shk(),t+B/4,.04);t+=B/2;i+=1
def gas(a,b,ks):
    t=a;i=0
    while t<b-.1:
        r0=ks[(i//8)%len(ks)]
        if i%8==0:add(m,pad([r0-12,r0-5,r0,r0+3],min(4*B,b-t+.3)),t,.6);add(m,kick(),t,.34)
        if i%8==5:add(m,kick(),t,.2)
        add(m,saw(r0-24+(0 if i%4<3 else 1),B*.45,300),t,.15);add(m,bell(r0+12+[0,3,7,10][i%4],.6),t,.05);t+=B/2;i+=1
def valsa(a,b,ks,lv=1):
    # valsa leve do voo
    t=a;i=0;q=B*.72
    while t<b-.1:
        r0=ks[(i//3)%len(ks)]
        if i%3==0:add(m,bass(r0-12,.6),t,.25);add(m,pad([r0,r0+4,r0+7],min(3*q,b-t+.2)),t,.5)
        else:add(m,mar(r0+4,.25),t,.11);add(m,mar(r0+7,.25),t,.11);add(m,shk(),t,.05*lv)
        add(m,bell(r0+24+[0,4,7,12,11,7,9,7,4,2,4,7][i%12],1.0),t,.085);add(m,pluck(r0+12+[7,4,0][i%3]),t+q/2,.07);t+=q;i+=1
marcha(.4,st[4],[50,50,55,57],1.2);marcha(st[5],st[7],[53,58,53,60],1,2);forno(st[7],st[11]-.2,[52,53]);marcha(st[11],st[12],[55,60],.7);gas(st[12],st[16],[45,46,43]);valsa(st[16],st[19],[53,58,55,60,53,50,58,60]);marcha(st[19],st[20]-.1,[57,62],1.3,3);valsa(st[20],n/SR,[60,65,67,60])
for j in range(6):add(m,bell([65,69,72,77,81,84][j]+12,1.2),st[16]+3.97+j*.08,.09)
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
def motor(a,b,f0_,g,f1=None):
    t=T(b-a);f=f0_+((f1 or f0_)-f0_)*t/(b-a);ph=2*np.pi*np.cumsum(f*(1+.02*np.sin(2*np.pi*7*t)))/SR;x=sum(np.sin(ph*h)/h for h in(1,2,3,5));x=lp(np.tanh(x*1.6),1100)*(.75+.25*np.sin(ph/2))
    add(fx,x*np.minimum(1,t/.12)*np.minimum(1,(b-a-t)/.12),a,g)
def engasga(t0,k):
    for z in range(k):add(fx,lp(nz(.09),900)*np.exp(-T(.09)*30),t0+z*.17+z*z*.02,.6);add(fx,tone(150,70,.1,14),t0+z*.17+z*z*.02,.4)
boom(.05,.5);motor(0,st[1],88,.16,96);motor(st[1],st[3],92,.09);motor(st[3],st[4]+.5,95,.13,150);rumble(0,st[4]+.5,.35)
for k in(0,1):add(fx,tone(700,880,.09,12),.6+k*.13,.12)
for k in range(9):add(fx,tone(500+k*70,520+k*70,.04,30),st[3]+.5+k*.16,.05)
for k in range(12):add(fx,tone(500+k*80,540+k*80,.04,30),st[3]+3.2+k*.13,.05)
add(fx,tone(480,470,.4,4),st[4]+.55,.12);assobio(st[4]+1.05,.85,1500,380,.16)
motor(st[5]+.3,st[7],70,.12,112);motor(st[7],st[9]+.3,104,.07);rumble(st[7],st[11],.25)
add(fx,who(.7),st[5]+3.0,.5);fry(st[7]+.3,st[9],.12);fry(st[8],st[9],.2);add(fx,lp(nz(.4),3000,'high')*np.exp(-T(.4)*7),st[8]+.1,.3)
for k in range(14):add(fx,tone(500+k*45,520+k*45,.04,30),st[7]+.5+k*.12,.05)
engasga(st[9]+.15,7);assobio(st[9]+1.6,1.9,900,600,.05);assobio(st[10],1.5,1100,450,.09)
add(fx,who(.6),st[11]-.1,.6);add(fx,bell(84,1.0),st[11]+.1,.1);motor(st[11],st[12],96,.1);motor(st[12],st[16]-.2,90,.07,70)
vento(st[12],st[13],.7);vento(st[13],st[16]-.1,.3,700);rumble(st[13],st[16],.6)
for x,k in((13,3),(14,4),(15,3)):
    for z in range(k):
        q=st[x]+.35+z*(st[x+1]-st[x]-.5)/k;add(fx,tone(210,120,.32,5),q,.22);clang(q+.05,.1)
for k in range(3):add(fx,tone(980,980,.1,5),st[14]+.5+k*.45,.05)
add(fx,who(.6),st[16]-.1,.6);boom(st[16]+3.97,.25)
for k in range(5):add(fx,bell(84+[0,4,7,12,16][k],.8),st[16]+3.95+k*.07,.07)
t0=st[17]
while t0<st[19]:add(fx,who(.34),t0,.3);t0+=6.283/6.2
while t0<st[20]-.2:add(fx,who(.22),t0,.3);t0+=6.283/15
vento(st[17],st[19],.16);assobio(st[19]+.2,.5,900,1500,.08);assobio(st[20]-.75,.6,1500,500,.12)
boom(st[20],.8);add(fx,lp(nz(.4),1500)*np.exp(-T(.4)*8),st[20],.5);add(fx,bell(84,.8),st[20]+1.6,.1)
for l in L:
    if l['w']=='n':
        t=T(.09)
        for f,o in((1400,.13),(1900,.07)):add(fx,np.sin(2*np.pi*f*t)*np.sin(np.pi*t/.09),max(0,l['t']-o),.05)
e=np.abs(v);w=int(.06*SR);e=fftconvolve(e,np.ones(w)/w,'same');e=np.clip(e/.12,0,1);duck=1-.55*fftconvolve(e,np.ones(8000)/8000,'same')
x=v+m*.45*duck+fx*.55*(1-.3*(1-duck));x*=np.clip((n/SR-np.arange(n)/SR)/.25,0,1);x=np.tanh(x/abs(x).max()*1.25);sf.write('v7/mix.wav',x/abs(x).max()*.88,SR);print('mix',n/SR,'voz/musica',np.std(v)/np.std(m*.45*duck))
