import json,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt,fftconvolve
SR=44100;D=json.load(open('v13/t.json'));L=D['lines'];n=int(D['frames']/D['fps']*SR);v,_=sf.read('v13/voz.wav');v=np.pad(v,(0,max(0,n-len(v))))[:n]
r=np.random.default_rng(1212);st=[0]+[l['t']-.12 for l in L[1:]]+[n/SR];m=np.zeros(n);fx=np.zeros(n)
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

B=60/126
def cav(k,d=.16):t=T(d);return sum(np.sin(2*np.pi*f0(k)*h*t)*np.exp(-t*(9+4*h))/h**.7 for h in range(1,7))*np.minimum(1,t*700)
def samba(a,b,ks,lv=1,sp=1,mel=1):
    # churrasco: cavaquinho, surdo, tamborim e chocalho
    t=a;i=0;q=B*.25/sp;ba=[1,0,0,1,0,0,1,0,1,0,1,0,0,1,0,1];tb=[1,0,1,0,1,1,0,1,0,1,0,1,1,0,1,0];M_=[12,None,11,None,9,7,None,9,None,7,4,None,5,None,7,None]
    while t<b-.06:
        r0=ks[(i//16)%len(ks)];s=i%16
        if ba[s]:
            for z in(0,4,7,9):add(m,cav(r0+z),t+z*.0012,.06)
        if s in(0,8):T_=T(.4);add(m,np.sin(2*np.pi*((62 if s else 74)*T_+2*(1-np.exp(-20*T_))))*np.exp(-T_*7),t,(.42 if s else .26)*lv)
        if s in(3,11):add(m,bass(r0-24+7,.2),t,.22)
        if s in(0,8):add(m,bass(r0-24,.3),t,.3)
        if tb[s]:add(m,bp(nz(.05),900,3200)*np.exp(-T(.05)*70),t,.2*lv)
        add(m,shk(),t,(.075 if s%4==2 else .04)*lv)
        if mel and M_[s] is not None:add(m,mar(r0+M_[s],.25),t,.12)
        t+=q;i+=1
def gelo(a,b,ks):
    t=a;i=0
    while t<b-.1:
        r0=ks[(i//8)%len(ks)]
        if i%8==0:add(m,pad([r0-12,r0,r0+3,r0+10],min(8*B*.8,b-t+.2)),t,.75)
        add(m,bell(r0+24+[0,3,7,10,14,10,7,3][i%8],1.4),t,.05);t+=B*.8;i+=1
def sapato(a,b,ks):
    # toca da vovo: fagote curioso e pizzicato
    t=a;i=0;M_=[0,4,7,4,9,7,4,2]
    while t<b-.08:
        r0=ks[(i//8)%len(ks)];add(m,pluck(r0+M_[i%8],.3),t,.2)
        if i%2==0:add(m,tr(r0-12+(0 if i%4==0 else 7),.2),t,.16)
        if i%4==3:add(m,snap(),t,.08)
        t+=B*.5;i+=1

B=60/112
def tictac(a,b,ks,sp0=1,sp1=1.0):
    # relogio nervoso: tique-taque, coracao e pizzicato que acelera
    t=a;i=0;M_=[0,None,3,None,7,6,None,3,8,None,7,None,3,2,None,-1]
    while t<b-.08:
        r0=ks[(i//16)%len(ks)];n=M_[i%16];q=B*.5/(sp0+(sp1-sp0)*(t-a)/(b-a))
        add(m,bp(nz(.03),2600 if i%2 else 1700,5200)*np.exp(-T(.03)*120),t,.42)
        if i%4==0:add(m,kick(),t,.34);add(m,bass(r0-12,.3),t,.26)
        if i%4==1:add(m,kick(),t,.16)
        if n is not None:add(m,pluck(r0+12+n,.3),t,.17)
        t+=q;i+=1
def flutua(a,b,ks):
    # orgao de brinquedo boiando, em tres tempos
    t=a;i=0;M_=[0,7,12,16,14,12,11,7,4,9,7,4]
    while t<b-.1:
        r0=ks[(i//12)%len(ks)];d=.42;T_=T(d)
        if i%3==0:add(m,bass(r0-12+(7 if i%6 else 0),.45),t,.3)
        f=f0(r0+12+M_[i%12]);add(m,(np.sin(2*np.pi*f*T_+.5*np.sin(2*np.pi*5*T_))+.35*np.sin(4*np.pi*f*T_))*np.minimum(1,T_*40)*np.minimum(1,(d-T_)*9),t,.1)
        if i%3:
            for w in(0,4,7):add(m,tr(r0+w,.14),t,.045)
        t+=B*.55;i+=1
def balao(a,b,ks):
    # tuba que incha: sobe meio tom a cada compasso
    t=a;i=0
    while t<b-.08:
        r0=ks[0]+i//8
        if i%2==0:add(m,saw(r0-24+(0 if i%4==0 else 7),.28,520),t,.3);add(m,bass(r0-24+(0 if i%4==0 else 7),.3),t,.2)
        else:
            for w in(0,4,7):add(m,tr(r0+w,.12),t,.06)
        add(m,mar(r0+12+[0,2,4,5,7,9,11,12][i%8],.25),t,.15)
        t+=B*.45;i+=1
def valvula(a,b,ks):
    # suspense de laboratorio antigo: teremim e vibrafone
    d=b-a;T_=T(d);g=np.zeros(len(T_));N_=[0,3,7,6,3,8,7,2]
    for x in range(len(g)//2000+1):g[x*2000:(x+1)*2000]=ks[0]+12+N_[int(x*2000/SR/(B*1.5))%8]
    g=lp(np.pad(g,(3000,0),mode='edge'),5)[3000:];f=440*2**((g-69)/12)
    add(m,np.sin(2*np.pi*np.cumsum(f*(1+.012*np.sin(2*np.pi*5.6*T_)))/SR)*np.minimum(1,T_/.3)*np.minimum(1,(d-T_)/.3),a,.12)
    t=a;i=0
    while t<b-.1:
        add(m,bass(ks[(i//8)%len(ks)]-12,.4),t,.24 if i%2==0 else 0);add(m,bell(ks[(i//8)%len(ks)]+12+[0,3,7,10][i%4],.8),t,.05);add(m,shk(),t,.05);t+=B*.75;i+=1
def bossa(a,b,ks):
    # praia no espaco: violao, aro de caixa e flauta
    t=a;i=0;V_=[1,0,0,1,0,0,1,0,0,1,0,0,1,0,1,0];R_=[1,0,0,1,0,0,1,0,0,0,1,0,0,1,0,0];F_=[14,None,None,11,None,7,None,None,9,None,11,None,7,None,None,None]
    while t<b-.06:
        r0=ks[(i//16)%len(ks)];s=i%16
        if V_[s]:
            for w in(0,4,7,11):add(m,pluck(r0+w,.35),t+w*.001,.07)
        if s%8==0:add(m,bass(r0-12,.4),t,.3)
        if s%8==6:add(m,bass(r0-5,.3),t,.22)
        if R_[s]:add(m,snap(),t,.12)
        add(m,shk(),t,.05 if s%2 else .03)
        if F_[s] is not None:T_=T(.4);f=f0(r0+12+F_[s]);add(m,np.sin(2*np.pi*f*T_+.3*np.sin(2*np.pi*5*T_))*np.minimum(1,T_*20)*np.minimum(1,(.4-T_)*8),t,.11)
        t+=B*.25*1.12;i+=1
def marchinha(a,b,ks,lv=1):
    # final: marchinha de corredor com assobio
    t=a;i=0;M_=[7,None,9,7,4,None,0,None,2,4,5,None,4,2,None,None,7,None,9,11,12,None,7,None,9,7,5,4,2,None,0,None]
    while t<b-.06:
        r0=ks[(i//16)%len(ks)];n=M_[i%32]
        if i%4==0:add(m,bass(r0-12+(0 if i%8==0 else -5),.25),t,.34);add(m,kick(),t,.26*lv)
        if i%4==2:
            for w in(0,4,7):add(m,cav(r0+w),t,.06)
            add(m,snap(),t,.15*lv)
        if n is not None:T_=T(.24);f=f0(r0+24+n);add(m,np.sin(2*np.pi*f*T_+.12*np.sin(2*np.pi*6*T_))*np.minimum(1,T_*50)*np.minimum(1,(.24-T_)*14),t,.075);add(m,mar(r0+12+n,.25),t,.08)
        add(m,shk(),t,.04);t+=B*.25;i+=1
CA=st[17]+.16;OUT=st[5]+1.75
marchinha(.05,.5,[60],.5);flutua(.75,st[1],[57]);tictac(st[1],st[4]-.1,[50,53,50],1,1.55);balao(st[4]+.05,OUT-.1,[48]);flutua(OUT+.9,st[6],[53])
balao(st[6]+.1,st[8],[46]);tictac(st[8],st[9],[52],1.4,1.8);marchinha(st[9]+.1,st[10],[60,65],.7);flutua(st[10],st[11],[56]);valvula(st[11]+.1,st[12]-.05,[50,46])
gelo(st[12],st[13],[53]);flutua(st[13],st[14],[60,57,65]);bossa(st[14],st[15],[62]);tictac(st[15],st[16],[53,54],1.3,1.8);gelo(st[16],CA,[45])
marchinha(CA+.3,st[18],[65,60]);marchinha(st[18],st[19],[60],.6);sapato(st[19],st[20],[62,59,67]);marchinha(st[20]+.6,st[21],[60,65,67,60],1);marchinha(st[21],n/SR-.35,[60,65,60,60],.9)
def who(d=.32):t=T(d);x=nz(d)[:len(t)];return (lp(x,900)*(1-t/d)+lp(x,4200)*(t/d))*np.sin(np.pi*t/d)**2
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


for i in range(1,len(L)):
    if i!=17:add(fx,who(),st[i]-.14,.18)
def sopro(a,d,g):t=T(d);add(fx,(lp(nz(d)[:len(t)],2600)*.8+bp(nz(d)[:len(t)],700,1500)*.6)*np.minimum(1,t*30)*np.exp(-t*2.6/d),a,g)
def bolhas(a,b,k,g=.1):
    for _ in range(k):
        f=500+900*r.random();add(fx,tone(f,f*1.9,.07,18),a+(b-a)*r.random(),g)
sopro(.0,1.5,1.0);boom(.0,.7);clang(.02,.25);assobio(.05,1.2,500,1500,.1)
for z in range(3):add(fx,tone(620+z*140,900+z*160,.1,14),st[1]+.3+z*.13,.08)
n10=10
for z in range(n10):add(fx,tone(1500,1500,.05,40),st[3]+.45+z*(st[4]-st[3]-.7)/n10,.16)
sopro(st[4]+.05,.5,.25);assobio(st[4]+.5,1.3,260,620,.07)
sopro(OUT,1.25,.9);assobio(OUT,1.2,1300,300,.12)
t_=T(1.5);add(fx,np.sin(2*np.pi*np.cumsum((130+190*t_/1.5)*(1+.05*np.sin(2*np.pi*13*t_)))/SR)*np.minimum(1,t_*8)*np.minimum(1,(1.5-t_)*8),st[6]+.15,.2)
bolhas(st[6]+.3,st[8],20,.05)
for z in range(6):add(fx,tone(180+30*z,300+40*z,.12,12),st[8]+.2+z*.18,.16)
for z,kk in enumerate((72,76,79)):add(fx,bell(kk,.9),st[9]+.15+z*.08,.09)
bolhas(st[10]+.05,st[11],46,.12)
motor(st[11]+.1,st[12]-.1,55,.05,62);sopro(st[11]+.5,1.8,.4);clique(st[11]+.35)
for z in range(6):add(fx,tone(2100+300*r.random(),2600,.05,40),st[12]+.05+z*.05,.1)
noise(st[12],st[13],900,.12);bolhas(st[13]+.5,st[14],8,.05);clang(st[13]+.12,.12)
add(fx,bell(86,1),st[14]+.1,.08);fry(st[15],st[16],.22);noise(st[15],st[16],700,.18)
add(fx,tone(500,50,1.7,1.4),st[16]+.1,.3)
for z in range(3):add(fx,kick(),st[16]+.2+z*.62,.5);add(fx,kick(),st[16]+.36+z*.62,.3)
boom(CA,.8);poc(CA);freio(CA+.05,.3,.12);motor(CA+.2,st[18]-.1,90,.03,110)
for z,kk in enumerate((67,72,76,79,84)):add(fx,bell(kk,1),CA+.35+z*.07,.09)
boom(st[18],.35);clique(st[18]+.05)
for z,kk in enumerate((74,78,81,86)):add(fx,bell(kk,1.1),st[19]+.35+z*.09,.09)
for z in range(10):add(fx,tone(900+60*z,960+60*z,.05,34),st[19]+1.62+z*.13,.12)
for z in range(8):add(fx,tone(300,170,.05,34),st[19]+.3+z*.42,.12)
for z in range(6):add(fx,tone(230,120,.06,28),st[20]+.9+z*.22,.14)
for z in range(3):add(fx,tone(190,120,.08,26),st[21]+4.1+z*.16,.2)
for l in L:
    if l['w']=='n':
        t=T(.09)
        for f,o in((1400,.13),(1900,.07)):add(fx,np.sin(2*np.pi*f*t)*np.sin(np.pi*t/.09),max(0,l['t']-o),.05)
e=np.abs(v);w=int(.06*SR);e=fftconvolve(e,np.ones(w)/w,'same');e=np.clip(e/.12,0,1);duck=1-.55*fftconvolve(e,np.ones(8000)/8000,'same')
x=v+m*.45*duck+fx*.55*(1-.3*(1-duck));x*=np.clip((n/SR-np.arange(n)/SR)/.25,0,1);x=np.tanh(x/abs(x).max()*1.25);sf.write('v13/mix.wav',x/abs(x).max()*.88,SR);print('mix',n/SR,'voz/musica',np.std(v)/np.std(m*.45*duck))
