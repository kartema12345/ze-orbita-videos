import json,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt,fftconvolve
SR=44100;D=json.load(open('v11/t.json'));L=D['lines'];n=int(D['frames']/D['fps']*SR);v,_=sf.read('v11/voz.wav');v=np.pad(v,(0,max(0,n-len(v))))[:n]
r=np.random.default_rng(99);st=[0]+[l['t']-.12 for l in L[1:]]+[n/SR];m=np.zeros(n);fx=np.zeros(n)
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
B=60/138
def saw(k,d,c=900):t=T(d);x=sum(np.sin(2*np.pi*f0(k)*h*t*q)/h for h in range(1,7) for q in(.997,1.003));return lp(x,c)*np.minimum(1,t*60)*np.minimum(1,(d-t)*12)
def pluck(k,d=.5):t=T(d);x=sum(np.sin(2*np.pi*f0(k)*h*t)*np.exp(-t*(5+3*h))/h for h in(1,2,3,4));return x*np.minimum(1,t*400)
def calipso(a,b,ks,lv=1,oc=0,sp=1):
    # calipso de praia: tambor de aco, baixo sincopado e chocalho
    t=a;i=0;mel=[0,4,7,12,None,11,7,None,9,7,4,None,5,4,2,None];q=B*.5/sp
    while t<b-.1:
        r0=ks[(i//16)%len(ks)];n=mel[i%16]
        if i%8 in(0,3,6):add(m,bass(r0-12+(0 if i%8==0 else 7)),t,.27)
        if n is not None:
            f=f0(r0+12+n+oc);T_=T(.5);add(m,(np.sin(2*np.pi*f*T_)+.55*np.sin(2*np.pi*2*f*T_+.6*np.sin(2*np.pi*5*T_))+.25*np.sin(2*np.pi*3.01*f*T_))*np.exp(-T_*6)*np.minimum(1,T_*300),t,.13)
        if i%4==2:add(m,snap(),t,.14*lv)
        if i%4==0:add(m,kick(),t,.24*lv)
        add(m,shk(),t,(.07 if i%2 else .04)*lv);t+=q;i+=1
def furtivo(a,b,ks):
    # passo de ponta de pe no escuro
    t=a;i=0;mel=[0,3,7,6,3,None,8,7,None,3,2,0,-1,None,-5,None]
    while t<b-.1:
        r0=ks[(i//16)%len(ks)];n=mel[i%16]
        if n is not None:add(m,pluck(r0+n,.35),t,.22);add(m,pluck(r0+12+n,.2),t,.07)
        if i%4==0:add(m,bass(r0-12,.4),t,.22)
        if i%8==0:add(m,pad([r0-12,r0,r0+3],min(4*B,b-t+.2)),t,.35)
        if i%8==6:add(m,bell(r0+24+[3,7,8,2][(i//8)%4],1.1),t,.05)
        if i%2:add(m,shk(),t,.035)
        t+=B*.55;i+=1
def orbita(a,b,ks):
    t=a;i=0
    while t<b-.1:
        r0=ks[(i//12)%len(ks)]
        if i%12==0:add(m,pad([r0-12,r0-5,r0,r0+4,r0+11],min(6*B,b-t+.3)),t,.75)
        add(m,bell(r0+12+[0,7,11,14,16,14,11,7,4,7,11,7][i%12],.9),t,.075)
        if i%6==0:add(m,kick(),t,.2)
        t+=B*.5;i+=1
def tr(k,d=.3):t=T(d);x=sum(np.sin(2*np.pi*f0(k)*h*t)*(.8**h) for h in(1,3,5,7));return x*np.minimum(1,t*120)*np.exp(-t*7)
def galope(a,b,ks,lv=1,oc=0,sp=1):
    # corrida maluca: tuba no contratempo, xilofone correndo e caixa em galope
    t=a;i=0;q=B*.25/sp;mel=[0,None,4,7,12,None,7,4,9,None,7,4,5,2,-1,2]
    while t<b-.08:
        r0=ks[(i//16)%len(ks)];n=mel[i%16]
        if i%4==0:add(m,bass(r0-24+(0 if i%8==0 else 7),.22),t,.36)
        if i%4==2:
            for z in(0,4,7):add(m,tr(r0-12+z,.12),t,.06*lv)
        if n is not None:add(m,mar(r0+12+n+oc,.25),t,.17)
        if i%4 in(0,2,3):add(m,snap(),t,(.13 if i%4==2 else .06)*lv)
        if i%8==0:add(m,kick(),t,.26*lv)
        t+=q;i+=1
def suspense(a,b,ks):
    t=a;i=0
    while t<b-.08:
        r0=ks[(i//16)%len(ks)];add(m,saw(r0-12+[0,0,1,0,3,0,1,-1][i%8],.16,700),t,.15);add(m,bass(r0-24,.2),t,.2 if i%4==0 else 0)
        if i%8==4:add(m,tr(r0+12+[6,8][(i//8)%2],.5),t,.12)
        if i%4==0:add(m,kick(),t,.3)
        t+=B*.36;i+=1
def tuba(a,b,ks):
    # valsinha gorda para a barriga da Terra
    t=a;i=0
    while t<b-.1:
        r0=ks[(i//6)%len(ks)]
        if i%3==0:add(m,bass(r0-24,.5),t,.42);add(m,bell(r0+12+[7,9,4,11][(i//3)%4],1.2),t,.07)
        else:
            for z in(0,4,7):add(m,tr(r0+z,.16),t,.055)
        t+=B*.8;i+=1
def ninar(a,b,ks):
    # caixinha de musica
    t=a;i=0;mel=[12,7,4,7,14,7,5,7,11,7,5,7,12,7,4,None]
    while t<b-.1:
        r0=ks[(i//16)%len(ks)];n=mel[i%16]
        if n is not None:add(m,bell(r0+12+n,1.0),t,.085)
        if i%8==0:add(m,pad([r0-12,r0,r0+7],min(4*B,b-t+.2)),t,.5)
        t+=B*.55;i+=1
def selva(a,b,ks):
    # tambores e flauta para o dinossauro
    t=a;i=0;mel=[0,None,3,5,7,None,5,3,10,None,7,None,5,3,0,None]
    while t<b-.1:
        r0=ks[(i//16)%len(ks)];n=mel[i%16];T_=T(.34)
        if i%8 in(0,3,6):add(m,np.sin(2*np.pi*(70*T_+3*(1-np.exp(-20*T_))))*np.exp(-T_*9),t,.42)
        if i%4==2:add(m,np.sin(2*np.pi*150*T_)*np.exp(-T_*16),t,.2)
        if n is not None:f=f0(r0+12+n);add(m,np.sin(2*np.pi*f*T_+.35*np.sin(2*np.pi*5.5*T_))*np.minimum(1,T_*25)*np.minimum(1,(.34-T_)*12),t,.13)
        add(m,shk(),t,.05);t+=B*.5;i+=1
def pingos(a,b,ks,lv=1,q=.25,mel=(0,None,7,4,None,12,None,7,9,None,5,None,4,7,None,2),oc=0):
    # chuva de notas: pizzicato e marimba que pingam em eco
    t=a;i=0
    while t<b-.08:
        r0=ks[(i//16)%len(ks)];n=mel[i%len(mel)]
        if n is not None:
            for z,g in((0,.2),(q*1.5*B/.25*.25,.08),(q*3*B/.25*.25,.035)):add(m,pluck(r0+12+n+oc,.4),t+z,g);
            add(m,mar(r0+24+n+oc,.25),t,.06)
        if i%8 in(0,5):add(m,bass(r0-12,.3),t,.3)
        if i%8==4:add(m,snap(),t,.13*lv)
        if i%8 in(0,3):add(m,kick(),t,.24*lv)
        if i%2:add(m,shk(),t,.06*lv)
        t+=B*q*2;i+=1
def tango(a,b,ks):
    # tango torto para o chao quente
    t=a;i=0;mel=[0,None,3,2,0,None,-1,None,3,None,7,6,3,None,2,None]
    while t<b-.08:
        r0=ks[(i//16)%len(ks)];n=mel[i%16]
        if i%8 in(0,3,4,6):add(m,saw(r0-12,.16,900),t,.2);add(m,bass(r0-24,.25),t,.3)
        if n is not None:add(m,tr(r0+12+n,.28),t,.16)
        if i%4==2:add(m,snap(),t,.12)
        t+=B*.5;i+=1
def sinos(a,b,ks):
    # neve quadrada: sininhos em passo duro
    t=a;i=0;mel=[0,4,7,4,9,7,4,2]
    while t<b-.08:
        r0=ks[(i//16)%len(ks)];add(m,bell(r0+24+mel[i%8],.7),t,.075)
        if i%2==0:add(m,pluck(r0-12+(0 if i%4==0 else 7),.35),t,.26)
        if i%4==2:add(m,snap(),t,.1)
        add(m,shk(),t,.06);t+=B*.5;i+=1
E0=n/SR
def relogio(a,b,ks,sp=1,lv=1):
    # tique-taque que vira melodia; sp acelera como o dia de cada planeta
    t=a;i=0;q=B*.5/sp;mel=[0,7,3,7,8,7,3,None,0,7,5,7,10,8,7,2]
    while t<b-.08:
        r0=ks[(i//16)%len(ks)];nn=mel[i%16];x=T(.03);add(m,np.sin(2*np.pi*(2300 if i%2 else 1700)*x)*np.exp(-x*160),t,.16*lv)
        if nn is not None:add(m,pluck(r0+12+nn,.4),t,.2);add(m,bell(r0+24+nn,.5),t,.025)
        if i%4==0:add(m,bass(r0-12+(0 if i%8==0 else 7),.35),t,.32)
        if i%8==4:add(m,snap(),t,.13*lv)
        if i%8==0:add(m,kick(),t,.26*lv)
        t+=q;i+=1
relogio(.05,st[2],[50,48],1.15);galope(st[2],st[4],[50,55],.9);ninar(st[4],st[5],[60]);orbita(st[5],st[6],[48,45])
tuba(st[6],st[8],[51,46]);relogio(st[8],st[9],[55],1);ninar(st[9],st[11],[53,48])
relogio(st[11],st[13],[57,53],1.7);relogio(st[13],st[14],[62],2.3);orbita(st[14],st[15],[50,55,46]);furtivo(st[15],st[17]+1.1,[45,43])
relogio(st[18],st[19],[55,57,60],1.3);relogio(st[19],st[19]+2.1,[52],.8);calipso(st[19]+2.1,E0-.2,[60,65,67,60],.9)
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
def mar_(a,b,g):
    t=T(b-a);x=lp(lp(nz(b-a)[:len(t)],1500),200,'high');add(fx,x*(.35+.65*np.sin(np.pi*(t+a)/4.2)**2)*np.minimum(1,t/.3)*np.minimum(1,(b-a-t)/.3),a,g)
def poc(t0):
    add(fx,tone(900,140,.35,9),t0,.6);boom(t0,.7);add(fx,lp(nz(.35),2500,'high')*np.exp(-T(.35)*11),t0,.35)
def clique(t0):add(fx,tone(1800,1500,.03,60),t0,.3);add(fx,tone(900,700,.04,50),t0+.05,.25)
def grilo(a,b,g):
    t=a
    while t<b-.4:
        for z in range(3):add(fx,np.sin(2*np.pi*4300*T(.045))*np.sin(np.pi*T(.045)/.045),t+z*.075,g)
        t+=.9+.5*r.random()
def freio(t0,d=.5,g=.3):
    t=T(d);f=2300-1200*t/d;x=np.sin(2*np.pi*np.cumsum(f*(1+.03*np.sin(2*np.pi*47*t)))/SR)+.5*np.sin(2*np.pi*np.cumsum(f*1.51)/SR);add(fx,(x+.5*bp(nz(d)[:len(t)],1800,5000))*np.minimum(1,t*60)*np.minimum(1,(d-t)*10),t0,g)
def mu(t0,g=.4,d=1.0):
    t=T(d);f=165+35*np.sin(np.pi*t/d)-30*t/d;ph=2*np.pi*np.cumsum(f*(1+.012*np.sin(2*np.pi*6*t)))/SR;x=sum(np.sin(ph*h)*np.exp(-((f0(0)*0+165*h-520)/420)**2) for h in range(1,12));add(fx,lp(x,1500)*np.sin(np.pi*np.minimum(1,t/d))**.5,t0,g)
def chuva(a,b,g,f=5200):noise(a,b,f,g,.12,.6)
def plim(t0,k,g=.1):add(fx,bell(k,.7),t0,g)
def chia(a,b,g):fry(a,b,g)
def trim(t0,d,g=.16):
    t=T(d);add(fx,(np.sin(2*np.pi*2050*t)+.6*np.sin(2*np.pi*2710*t))*(np.sin(2*np.pi*23*t)>0)*np.minimum(1,t*80)*np.minimum(1,(d-t)*20),t0,g)
def tique(a,b,q,g=.13):
    t=a;i=0
    while t<b-.05:x=T(.03);add(fx,np.sin(2*np.pi*(2600 if i%2 else 1900)*x)*np.exp(-x*140),t,g);t+=q;i+=1
trim(.0,.75,.2);boom(.05,.4);noise(0,st[2],500,.12);assobio(st[1]+.5,1.9,300,1100,.06);plim(st[1]+2.45,88,.14)
for z in range(int((st[4]-st[2])/.449)):add(fx,lp(nz(.09),500)*np.exp(-T(.09)*40),st[2]+.1+z*.449,.55)
plim(st[4]+.05,84);plim(st[4]+.4,91);assobio(st[5]+.2,1.6,400,800,.07);assobio(st[5]+2.0,1.6,400,800,.07);plim(st[5]+1.8,86);plim(st[5]+3.5,91)
assobio(st[6]+.1,1.4,300,900,.09);noise(st[6],st[9],450,.2);plim(st[7]+1.9,82,.14);add(fx,tone(300,900,.18,10),st[8]+.15,.4);clique(st[8]+.5)
grilo(st[9],st[11],.03);plim(st[9]+1.35,86,.12);trim(st[10]+1.9,.6,.13);noise(st[9],st[11],350,.1)
vento(st[11],st[14],.22,1200);assobio(st[11]+.55,.9,1200,300,.14);clique(st[11]+1.35);tique(st[12],st[14],.16,.09)
for z in range(6):clang(st[13]+.05+z*.4,.05)
for z in range(22):plim(st[14]+1.6+z*.17,79+[0,4,7,11,14][z%5],.035)
noise(st[14],st[15],300,.12);clique(st[15]+.05);clique(st[15]+.42);noise(st[15],st[18],260,.25);grilo(st[16],st[17],.02)
for z in range(5):add(fx,bp(nz(.05),1500,5000)*np.exp(-T(.05)*50),st[17]+1.05+z*.07,.3)
clique(st[17]+1.42);add(fx,tone(500,90,.5,5),st[17]+1.45,.4)
for z in range(24):add(fx,tone(300+z*28,420+z*28,.05,30),st[18]+.15+z*.11,.14)
boom(st[18]+3.3,.4);trim(st[19]+.0,.5,.1);clique(st[19]+2.0);grilo(st[19],E0,.012);plim(E0-1.0,84);plim(E0-.8,91)
for l in L:
    if l['w']=='n':
        t=T(.09)
        for f,o in((1400,.13),(1900,.07)):add(fx,np.sin(2*np.pi*f*t)*np.sin(np.pi*t/.09),max(0,l['t']-o),.05)
e=np.abs(v);w=int(.06*SR);e=fftconvolve(e,np.ones(w)/w,'same');e=np.clip(e/.12,0,1);duck=1-.55*fftconvolve(e,np.ones(8000)/8000,'same')
x=v+m*.45*duck+fx*.55*(1-.3*(1-duck));x*=np.clip((n/SR-np.arange(n)/SR)/.25,0,1);x=np.tanh(x/abs(x).max()*1.25);sf.write('v11/mix.wav',x/abs(x).max()*.88,SR);print('mix',n/SR,'voz/musica',np.std(v)/np.std(m*.45*duck))
