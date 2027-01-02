import json,sys,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt,fftconvolve
CV=sys.argv[1] if len(sys.argv)>1 else ''
SR=44100;D=json.load(open(f'v45/t{CV}.json'));L=D['lines'];n=int(D['frames']/D['fps']*SR);v,_=sf.read(f'v45/voz{CV}.wav');v=np.pad(v,(0,max(0,n-len(v))))[:n]
r=np.random.default_rng(3535);st=[0]+[l['t']-.12 for l in L[1:]]+[n/SR];m=np.zeros(n);fx=np.zeros(n)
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
B=60/118
def sanf(k,d=.2):t=T(d);x=sum(np.sin(2*np.pi*f0(k)*h*t*q)/h for h in range(1,8) for q in(.994,1.006));return lp(x,2600)*np.minimum(1,t*70)*np.minimum(1,(d-t)*18)*(.85+.15*np.sin(2*np.pi*6*t))
def tri(d=.12,k=30):t=T(d);return (np.sin(2*np.pi*4100*t)+.6*np.sin(2*np.pi*6230*t))*np.exp(-t*k)
def baiao(a,b,ks,lv=1,sp=1,mel=None):
    # festa no interior: sanfona, zabumba e triangulo
    M_=mel or [0,None,4,7,None,10,7,None,9,None,7,4,None,5,4,2];t=a;i=0;q=B*.25/sp
    while t<b-.06:
        r0=ks[(i//16)%len(ks)];s=i%16;n=M_[s]
        if s in(0,3,8,11):T_=T(.36);add(m,np.sin(2*np.pi*(58*T_+3*(1-np.exp(-20*T_))))*np.exp(-T_*8),t,(.5 if s in(0,8) else .32)*lv);add(m,bass(r0-24+(0 if s<8 else 7),.24),t,.26)
        if s in(6,14):add(m,snap(),t,.14*lv)
        add(m,tri(.16 if s%4==2 else .05,14 if s%4==2 else 60),t,(.03 if s%4==2 else .016)*lv)
        if s in(2,6,10,14):
            for w in(0,4,7):add(m,sanf(r0+w,.1),t,.022*lv)
        if n is not None:add(m,sanf(r0+12+n,.21/sp),t,.05)
        t+=q;i+=1
def calor(a,b,ks):
    # Venus: a sanfona escorrega para baixo, como a cobertura
    t=a;i=0
    while t<b-.1:
        d=.55;T_=T(d);k=ks[(i//4)%len(ks)]+[12,10,9,7][i%4];f=f0(k)*2**(-T_/d*2/12);ph=2*np.pi*np.cumsum(f)/SR
        add(m,lp(sum(np.sin(ph*h)/h for h in range(1,6)),1700)*np.minimum(1,T_*30)*np.minimum(1,(d-T_)*8),t,.12);add(m,bass(ks[(i//4)%len(ks)]-12,.4),t,.28);add(m,shk(),t+B*.4,.05);t+=B*.8;i+=1
def recreio(a,b,ks):
    # escola: flauta doce e palmas
    M_=[7,7,4,None,9,7,4,None,5,5,2,None,7,5,4,2];t=a;i=0
    while t<b-.08:
        r0=ks[(i//16)%len(ks)];n=M_[i%16]
        if n is not None:T_=T(.22);f=f0(r0+12+n);add(m,(np.sin(2*np.pi*f*T_)+.18*np.sin(4*np.pi*f*T_)+.04*lp(nz(.22)[:len(T_)],3000))*np.minimum(1,T_*40)*np.minimum(1,(.22-T_)*16),t,.14)
        if i%4==0:add(m,bass(r0-12+(0 if i%8==0 else 7),.25),t,.28);add(m,kick(),t,.22)
        if i%4==2:add(m,snap(),t,.17);add(m,snap(),t+.012,.1)
        t+=B*.42;i+=1
def torcida(a,b,ks,sp=1,lv=1):
    # charanga de arquibancada: repique, bumbo, corneta e palmas
    t=a;i=0;M_=[0,None,0,4,None,7,None,4,9,None,7,None,4,2,0,None];q=B*.25/sp
    while t<b-.06:
        r0=ks[(i//16)%len(ks)];s=i%16;n=M_[s]
        if s in(0,6,8,14):T_=T(.36);add(m,np.sin(2*np.pi*(60*T_+3*(1-np.exp(-20*T_))))*np.exp(-T_*8),t,.46*lv)
        if s in(4,12,15):add(m,snap(),t,.17*lv)
        add(m,bp(nz(.05),900,3200)*np.exp(-T(.05)*70),t,(.17 if s in(0,3,6,10,12) else .05)*lv)
        if s in(0,8):add(m,bass(r0-24+(0 if s==0 else 7),.3),t,.3)
        if n is not None:add(m,tr(r0+12+n,.2),t,.1);add(m,saw(r0+n,.17,1500),t,.05)
        t+=q;i+=1
def tarantela(a,b,ks,lv=1,sp=1,oc=0):
    # pizzaria em seis por oito: bandolim tremulado, baixo saltitante e pandeiro
    t=a;i=0;q=60/158/2/sp*1.0;M_=[0,3,7,12,None,11,12,10,7,8,7,5,3,None,7,5,3,2,0,None,-5,0,2,3]
    while t<b-.06:
        r0=ks[(i//12)%len(ks)];s=i%6;n=M_[i%24]
        if s==0:add(m,bass(r0-24+(0 if i%12==0 else 7),.24),t,.36);add(m,kick(),t,.22*lv)
        if s in(2,3,5):
            for w in(0,3,7):add(m,cav(r0+w,.12),t,.045)
        if n is not None:
            for z in(0,.045):add(m,pluck(r0+12+n+oc,.26),t+z,.13-z)
        add(m,tri(.05,60),t,(.022 if s in(0,3) else .01)*lv)
        if s in(0,3,4):add(m,bp(nz(.05),1500,5200)*np.exp(-T(.05)*60),t,.12*lv)
        t+=q;i+=1
def abismo(a,b,ks):
    # dentro do buraco: drone que desce sem parar, coral e gota de sino
    d=b-a;T_=T(d)
    for k0 in range(5):
        p=(k0/5+T_/9)%1;f=f0(ks[0]+24)*2**(-p*4);add(m,np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*p)**2*np.minimum(1,T_/.4)*np.minimum(1,(d-T_)/.3),a,.13)
    t=a;i=0
    while t<b-.1:
        r0=ks[(i//8)%len(ks)]
        if i%8==0:add(m,pad([r0-12,r0-5,r0,r0+3],min(8*B*.6,b-t+.2)),t,.7)
        if i%2==0:add(m,bass(r0-24,.3),t,.25)
        add(m,bell(r0+24+[0,3,7,8,7,3,2,-1][i%8],.8),t,.045);t+=B*.6;i+=1
B=60/132
def guizo(t0,g=.05):
    # guizos de treno: varios sininhos agudos batendo quase juntos
    t=T(.16);x=sum(np.sin(2*np.pi*f*t+f) for f in(5230,6120,7050,7910,8840))/5+.5*lp(nz(.16)[:len(t)],6000,'high');add(m,x*np.exp(-t*24)*np.minimum(1,t*600),t0,g)
def natal(a,b,ks,lv=1,sp=1,oc=0,mel=None):
    # festa de Natal nossa: carrilhao, guizos, tuba e palmas (melodia propria)
    M_=mel or [4,None,7,9,12,None,11,9,7,None,4,2,5,4,None,-1,2,None,5,7,11,None,9,7,4,None,2,4,0,None,7,None];t=a;i=0;q=B*.25/sp
    while t<b-.06:
        r0=ks[(i//16)%len(ks)];s=i%16;n=M_[i%len(M_)]
        if s%4==0:add(m,bass(r0-24+(0 if s%8==0 else 7),.24),t,.34);add(m,kick(),t,.2*lv)
        if s%4==2:
            for w in(0,4,7):add(m,cav(r0+w,.12),t,.05)
            add(m,snap(),t,.11*lv)
        if s%2==0:guizo(t,(.10 if s%4==0 else .055)*lv)
        if n is not None:add(m,bell(r0+12+n+oc,.7),t,.075);add(m,mar(r0+12+n+oc,.22),t,.1)
        t+=q;i+=1
def caixinha(a,b,ks):
    # neve caindo devagar: caixinha de musica com guizo longe
    t=a;i=0;M_=[12,None,16,14,None,11,9,None,7,None,11,12,None,7,4,None]
    while t<b-.1:
        r0=ks[(i//16)%len(ks)];n=M_[i%16]
        if n is not None:add(m,bell(r0+12+n,1.3),t,.08)
        if i%8==0:add(m,pad([r0-12,r0-5,r0,r0+4],min(4*B*1.1,b-t+.2)),t,.6)
        if i%4==0:guizo(t,.05)
        t+=B*.55;i+=1
def correria(a,b,ks,lv=1,sp=1,oc=0,mel=None):
    # corrida contra o relogio: xilofone ligeiro em dois, tuba, guizos e caixa clara (melodia propria)
    M_=mel or [0,4,7,4,9,7,4,2,5,9,12,9,7,4,2,None,11,7,4,7,9,5,2,5,4,2,0,2,4,7,12,None];t=a;i=0;q=60/152/4/sp
    while t<b-.05:
        r0=ks[(i//16)%len(ks)];s_=i%8;n=M_[i%len(M_)]
        if s_==0:add(m,bass(r0-24+(0 if i%16==0 else 7),.2),t,.36);add(m,kick(),t,.24*lv)
        if s_==4:
            for w in(0,4,9):add(m,cav(r0+w,.1),t,.055)
            add(m,snap(),t,.14*lv);guizo(t,.09*lv)
        if s_ in(2,6):guizo(t,.05*lv)
        if i%16 in(13,14,15):add(m,bp(nz(.04),1200,4200)*np.exp(-T(.04)*80),t,.12*lv)
        if n is not None and i%2==0:add(m,mar(r0+12+n+oc,.18),t,.15);add(m,pluck(r0+24+n+oc,.12),t,.05)
        elif n is not None:add(m,mar(r0+12+n+oc,.1),t,.06)
        t+=q;i+=1
def sobe(a,b,k0,passo=1):
    # tensao: mesma celula subindo meio tom a cada compasso
    t=a;i=0
    while t<b-.06:
        k=k0+(i//6)*passo
        if i%3==0:add(m,bass(k-24,.25),t,.34);add(m,kick(),t,.22)
        add(m,saw(k+[0,3,7,3,7,10][i%6],.12,1700),t,.06);add(m,shk(),t,.05);t+=60/150/3*1.15;i+=1
def eco(a,b,ks,lv=1,sp=1,ec=3,mel=None):
    # chamada e resposta: corneta chama, a mesma frase volta mais fraca, com palmas e tuba (melodia propria)
    M_=mel or [0,None,4,7,None,7,None,None,9,None,7,4,None,2,None,None];t=a;i=0;q=60/136/4/sp
    while t<b-.06:
        r0=ks[(i//16)%len(ks)];n=M_[i%len(M_)];s_=i%8
        if s_ in(0,3,6):add(m,bass(r0-24+(0 if s_!=6 else 7),.22),t,.34)
        if s_==0:add(m,kick(),t,.26*lv)
        if s_==4:add(m,snap(),t,.16*lv);add(m,snap(),t+.014,.09*lv)
        if i%2==0:add(m,shk(),t,.05*lv)
        if n is not None:
            for z in range(ec):
                if t+z*q*3<b-.1:add(m,tr(r0+12+n,.2),t+z*q*3,.13*.5**z);add(m,mar(r0+24+n,.2),t+z*q*3,.07*.45**z)
        t+=q;i+=1
def grave(a,b,ks):
    # Venus: a mesma chamada, em camera lenta e la embaixo
    t=a;i=0;M_=[0,4,7,None,9,7,4,2]
    while t<b-.1:
        r0=ks[(i//8)%len(ks)];n=M_[i%8]
        if i%2==0:add(m,saw(r0-24,.3,420),t,.26);add(m,kick(),t,.24)
        if n is not None:add(m,saw(r0-12+n,.24,800),t,.13);add(m,bass(r0-12+n,.24),t,.12)
        if i%4==3:add(m,snap(),t,.1)
        t+=.27;i+=1
def bolhas(a,b,ks,lv=1,sp=1,oc=0):
    # valsinha de banheira: bolhas que estouram afinadas, baixo gordo e esponja no contratempo
    t=a;i=0;q=.21/sp;M_=[0,None,4,7,None,12,9,None,7,4,None,5,2,None,7,11,None,7,0,None,None,4,7,None]
    while t<b-.08:
        r0=ks[(i//12)%len(ks)];n=M_[i%24]
        if n is not None:
            f=f0(r0+12+n+oc);T_=T(.16);add(m,np.sin(2*np.pi*np.cumsum(f*(1+.55*(T_/.16)**2))/SR)*np.exp(-T_*13)*np.minimum(1,T_*300),t,.2);add(m,mar(r0+n+oc,.3),t,.08)
        if i%6==0:add(m,bass(r0-24+(0 if i%12==0 else 7),.4),t,.32);add(m,kick(),t,.2*lv)
        if i%6 in(2,4):add(m,pad([r0,r0+4,r0+7],.24),t,.2);add(m,shk(),t,.09*lv)
        if i%12==9:add(m,snap(),t,.12*lv)
        t+=q;i+=1
def surfe(a,b,ks,lv=1,sp=1,oc=0):
    # onda gigante: guitarra molhada em tremolo, baixo que anda e bateria de praia (melodia propria)
    t=a;i=0;q=60/150/4/sp;M_=[0,0,3,3,7,7,3,3,8,8,7,7,3,3,2,2,0,0,-2,-2,3,3,5,5,7,7,10,10,8,7,5,3]
    while t<b-.05:
        r0=ks[(i//32)%len(ks)];n=M_[i%32];T_=T(.2);f=f0(r0+n+oc);x=sum(np.sin(2*np.pi*f*h*T_)*np.exp(-T_*(9+2*h))/h for h in range(1,8));x=lp(np.tanh(x*1.5),3200)
        for z,g in((0,.12),(.11,.05),(.21,.025)):
            if t+z<b-.1:add(m,x,t+z,g)
        if i%4==0:add(m,bass(r0-12+[0,3,5,7][(i//4)%4],.22),t,.32)
        if i%8==0:add(m,kick(),t,.3*lv)
        if i%8==4 or i%16==14:add(m,snap(),t,.2*lv)
        if i%2==0:add(m,tri(.05,60),t,.02*lv)
        t+=q;i+=1
def lento(a,b,ks):
    # Jupiter apaga o Sol: metais graves e sino distante
    t=a;i=0
    while t<b-.1:
        r0=ks[(i//4)%len(ks)]
        if i%2==0:add(m,saw(r0-24,.55,600),t,.24);add(m,saw(r0-17,.55,600),t,.12);add(m,kick(),t,.22)
        add(m,bell(r0+12+[0,6,7,3][i%4],1.0),t,.06);t+=.36;i+=1
def ciranda(a,b,ks,lv=1,sp=1,oc=0):
    # tarde de pipa: flauta que sobe e desce como a linha, violao dedilhado e pandeiro (melodia propria)
    t=a;i=0;q=60/124/4/sp;M_=[0,None,2,4,None,7,9,None,12,None,9,None,7,None,4,None,5,None,7,9,None,12,14,None,11,None,9,7,None,4,2,None]
    while t<b-.06:
        r0=ks[(i//16)%len(ks)];n=M_[i%32]
        if i%2==0:add(m,pluck(r0+[0,7,4,7,12,7,4,7][(i//2)%8],.32),t,.12)
        if i%8==0:add(m,bass(r0-24+(0 if i%16==0 else 7),.3),t,.32);add(m,kick(),t,.2*lv)
        if i%8 in(3,6):add(m,bp(nz(.05),1500,5200)*np.exp(-T(.05)*60),t,.13*lv)
        if i%8==4:add(m,snap(),t,.13*lv)
        if n is not None:d=.24;T_=T(d);f=f0(r0+12+n+oc);add(m,(np.sin(2*np.pi*f*T_+.25*np.sin(2*np.pi*5.5*T_))+.15*np.sin(4*np.pi*f*T_))*np.minimum(1,T_*35)*np.minimum(1,(d-T_)*12),t,.13)
        t+=q;i+=1
def caminho(a,b,ks,lv=1,sp=1,oc=0):
    # caminhada sem fim: assobio de quem passeia, baixo que da passos e estalo de dedos (melodia propria)
    t=a;i=0;q=60/116/4/sp;M_=[7,None,None,9,None,7,4,None,None,None,5,None,4,None,2,None,0,None,None,4,None,7,12,None,None,None,11,None,9,None,None,None]
    while t<b-.06:
        r0=ks[(i//16)%len(ks)];n=M_[i%32]
        if i%4==0:add(m,bass(r0-24+[0,4,7,9][(i//4)%4],.24),t,.36)
        if i%8==0:add(m,kick(),t,.18*lv)
        if i%8==4:add(m,snap(),t,.2*lv)
        if i%4==2:add(m,pluck(r0+4,.18),t,.08);add(m,pluck(r0+7,.18),t,.08)
        if n is not None:d=.3;T_=T(d);f=f0(r0+24+n+oc);add(m,(np.sin(2*np.pi*f*T_+.5*np.sin(2*np.pi*6*T_)))*np.minimum(1,T_*30)*np.minimum(1,(d-T_)*10),t,.075)
        t+=q;i+=1
def sozinho(a,b,ks):
    # vinte anos andando: harmonio cansado e passos lentos
    t=a;i=0
    while t<b-.1:
        r0=ks[(i//6)%len(ks)]
        if i%6==0:add(m,pad([r0-12,r0-5,r0+3],min(2.2,b-t)),t,.5)
        if i%2==0:add(m,bass(r0-24,.4),t,.28)
        add(m,sanf(r0+[12,None,10,7,None,3][i%6],.3) if [1,0,1,1,0,1][i%6] else np.zeros(10),t,.05);t+=.3;i+=1
KS=[l['k'] for l in L]
def cena(k):
    i=KS.index(k);return st[i],st[i+1]
def escorrega(a,b,ks,lv=1,sp=1,oc=0):
    # tobogã: a melodia sobe a escada aos pulinhos e desce escorregando (melodia propria)
    t=a;i=0;q=60/126/4/sp;M_=[0,None,4,None,7,None,9,None,12,None,None,None,16,14,12,11,9,7,5,4,2,None,0,None,None,None,-5,None,0,None,None,None]
    while t<b-.07:
        r0=ks[(i//32)%len(ks)];n=M_[i%32]
        if i%8==0:add(m,bass(r0-24),t,.3);add(m,kick(),t,.3*lv)
        if i%8==4:add(m,bass(r0-17),t,.2);add(m,snap(),t,.17*lv)
        if n is not None:add(m,pluck(r0+n+oc,.3),t,.17);add(m,mar(r0+12+n+oc,.25),t,.1)
        add(m,shk(),t,(.05 if i%2 else .03)*lv)
        t+=q;i+=1
def marujo(a,b,ks,lv=1,sp=1,oc=0):
    # cantiga de barco em 6/8: sanfona, baixo balancando e palma. Melodia propria
    t=a;i=0;q=60/132/2*1.12/sp;M_=[0,None,4,7,None,4,9,None,7,4,2,None,5,None,9,12,None,9,7,4,2,0,None,None]
    while t<b-.07:
        r0=ks[(i//24)%len(ks)];k_=M_[i%24]
        if i%6==0:add(m,bass(r0-24,.4),t,.34);add(m,kick(),t,.26*lv)
        if i%6==3:add(m,bass(r0-17,.35),t,.26);add(m,snap(),t,.17*lv)
        if i%6 in(2,5):add(m,saw(r0,.13,1400)+saw(r0+4,.13,1400)+saw(r0+7,.13,1400),t,.035)
        if k_ is not None:add(m,saw(r0+12+k_+oc,q*1.7,2100),t,.075);add(m,pluck(r0+12+k_+oc,.3),t,.12)
        add(m,shk(),t,(.05 if i%3==0 else .025)*lv);t+=q;i+=1
def boliche(a,b,ks,lv=1,sp=1,oc=0):
    # rock de pista de boliche: baixo que caminha, contratempo de guitarra e piano saltitante. Melodia propria
    t=a;i=0;q=60/152/2/sp;BX=[0,4,7,9,10,9,7,4];M_=[12,None,12,15,16,None,12,None,9,None,7,None,None,7,9,None,12,None,16,None,19,None,16,None,15,14,12,None,None,None,7,None]
    while t<b-.07:
        r0=ks[(i//32)%len(ks)];k_=M_[i%32]
        if i%2==0:add(m,bass(r0-24+BX[(i//2)%8],.24),t,.34)
        if i%4==0:add(m,kick(),t,.3*lv)
        if i%4==2:add(m,snap(),t,.22*lv);[add(m,tr(r0+z,.1),t,.045) for z in(4,7,10)]
        if k_ is not None:add(m,cav(r0+k_+oc,.2),t,.13);add(m,mar(r0+12+k_+oc,.2),t,.07)
        add(m,shk(),t,(.06 if i%2 else .035)*lv);t+=q;i+=1
def recreio2(a,b,ks,lv=1,sp=1,oc=0):
    # corda no patio: palma no tempo, violao saltado, flauta de cantiga e batida da corda. Melodia propria
    t=a;i=0;q=60/132/4/sp;M_=[7,None,4,None,7,None,9,7,4,None,0,None,2,None,4,None,5,None,2,None,5,None,7,5,4,2,0,None,-5,None,0,None]
    while t<b-.06:
        r0=ks[(i//32)%len(ks)];n=M_[i%32]
        if i%8==0:add(m,bass(r0-24,.26),t,.34);add(m,kick(),t,.26*lv)
        if i%8==4:add(m,bass(r0-17,.22),t,.26);add(m,snap(),t,.2*lv);add(m,snap(),t+.013,.1*lv)
        if i%4==2:
            for z in(0,4,7):add(m,cav(r0+z,.1),t,.045)
        if n is not None:add(m,mar(r0+12+n+oc,.25),t,.16);T_=T(.17);f=f0(r0+24+n+oc);add(m,np.sin(2*np.pi*f*T_)*np.minimum(1,T_*50)*np.minimum(1,(.17-T_)*16),t,.05)
        if i%2==0:add(m,shk(),t,.05*lv)
        t+=q;i+=1
def espuma(a,b,ks,lv=1,sp=1,oc=0):
    # banheiro da estacao: clarinete de desenho, escovinha no lugar do chocalho e baixo aos pulos. Melodia propria
    t=a;i=0;q=60/128/4/sp;M_=[0,None,None,4,5,None,6,None,7,None,12,None,None,9,7,None,5,None,None,9,None,7,5,None,4,2,None,0,None,None,-1,None]
    while t<b-.06:
        r0=ks[(i//32)%len(ks)];n=M_[i%32]
        if i%8==0:add(m,bass(r0-24+(0 if i%16==0 else 5),.24),t,.34);add(m,kick(),t,.22*lv)
        if i%8==4:add(m,bass(r0-17,.2),t,.24);add(m,snap(),t,.15*lv)
        if i%8 in(2,6):
            for z in(4,7,9):add(m,pluck(r0+z,.14),t,.055)
        if i%2==0:x=bp(nz(.07),3200,7600)*np.sin(np.pi*T(.07)/.07);add(m,x,t,(.10 if i%4==0 else .06)*lv)
        if n is not None:d=.2;T_=T(d);f=f0(r0+12+n+oc);x=sum(np.sin(2*np.pi*f*h*T_+.2*np.sin(2*np.pi*5.5*T_))*g for h,g in((1,1),(3,.38),(5,.14)));add(m,x*np.minimum(1,T_*45)*np.minimum(1,(d-T_)*14),t,.11);add(m,mar(r0+12+n+oc,.2),t,.05)
        t+=q;i+=1
def lanche(a,b,ks,lv=1,sp=1,oc=0):
    # hora do lanche: orgao de lanchonete no contratempo, baixo gordinho, tampinha e gas no lugar do chocalho. Melodia propria
    t=a;i=0;q=60/142/4/sp;M_=[12,None,None,9,None,None,7,None,4,None,7,None,9,None,None,None,14,None,None,12,None,None,9,None,7,None,5,None,4,None,2,None]
    while t<b-.06:
        r0=ks[(i//32)%len(ks)];n=M_[i%32]
        if i%8 in(0,3):add(m,bass(r0-24+(0 if i%16<8 else 5),.22),t,.34)
        if i%8==0:add(m,kick(),t,.26*lv)
        if i%8==4:add(m,snap(),t,.18*lv);add(m,np.sin(2*np.pi*3300*T(.05))*np.exp(-T(.05)*70),t,.05*lv)
        if i%4==2:
            for z in(0,4,9):T_=T(.1);f=f0(r0+z);add(m,(np.sin(2*np.pi*f*T_)+.5*np.sin(4*np.pi*f*T_)+.3*np.sin(6*np.pi*f*T_))*np.minimum(1,T_*90)*np.minimum(1,(.1-T_)*40),t,.045)
        if i%2==0:x=lp(nz(.06),5200,'high')*np.exp(-T(.06)*38);add(m,x,t,(.07 if i%4==2 else .035)*lv)
        if n is not None:d=.19;T_=T(d);f=f0(r0+12+n+oc)*(1+.006*np.sin(2*np.pi*6.5*T_));p_=2*np.pi*np.cumsum(f)/SR;add(m,(np.sin(p_)+.45*np.sin(2*p_)+.2*np.sin(4*p_))*np.minimum(1,T_*60)*np.minimum(1,(d-T_)*18),t,.085);add(m,mar(r0+12+n+oc,.2),t,.06)
        t+=q;i+=1
def bronze(a,b,ks,lv=1,sp=1,oc=0):
    # tarde de praia: reggae ensolarado, guitarra no contratempo, baixo redondo e tambor de aco. Melodia propria
    t=a;i=0;q=60/150/2/sp;M_=[7,None,9,None,12,None,None,9,7,None,4,None,None,2,4,None,5,None,7,None,9,None,None,7,4,None,2,None,0,None,None,None];BX=[0,None,None,0,7,None,4,None]
    while t<b-.06:
        r0=ks[(i//32)%len(ks)];n=M_[i%32];x=BX[i%8]
        if x is not None:add(m,bass(r0-24+x,.3),t,.36)
        if i%4==2:
            for z in(0,4,7):add(m,cav(r0+z,.11),t,.06);add(m,sanf(r0+z,.09),t,.018)
        if i%8==4:add(m,kick(),t,.28*lv);add(m,snap(),t,.2*lv)
        add(m,shk(),t,(.06 if i%2 else .035)*lv)
        if n is not None:
            f=f0(r0+12+n+oc);T_=T(.42);add(m,(np.sin(2*np.pi*f*T_)+.5*np.sin(4*np.pi*f*T_+.5*np.sin(2*np.pi*5*T_))+.2*np.sin(2*np.pi*3.01*f*T_))*np.exp(-T_*7)*np.minimum(1,T_*300),t,.13)
        t+=q;i+=1
def barcarola(a,b,ks,lv=1,sp=1,oc=0):
    # barquinho entre duas Luas: 6/8 balancado, marimba em duas vozes que se respondem e baixo de porto. Melodia propria
    t=a;i=0;q=60/138/2*1.1/sp;M_=[12,None,9,7,None,4,5,None,9,12,None,14,16,None,12,9,None,7,5,7,9,7,None,None];W_=[None,4,None,None,7,None,None,5,None,None,9,None,None,7,None,None,4,None,None,None,None,None,2,4]
    while t<b-.07:
        r0=ks[(i//24)%len(ks)];n=M_[i%24];w=W_[i%24]
        if i%6==0:add(m,bass(r0-24,.42),t,.36);add(m,kick(),t,.28*lv)
        if i%6==4:add(m,bass(r0-17,.3),t,.24)
        if i%6==3:add(m,snap(),t,.17*lv)
        if i%3==2:
            for z in(0,4,7):add(m,cav(r0+z,.12),t,.045)
        if n is not None:add(m,mar(r0+12+n+oc),t,.2);add(m,pluck(r0+n+oc,.3),t,.07)
        if w is not None:add(m,mar(r0+24+w+oc),t,.09)
        add(m,shk(),t,(.05 if i%3==0 else .028)*lv);t+=q;i+=1
def cafezinho(a,b,ks,lv=1,sp=1,oc=0):
    # manha na cozinha: chorinho ligeiro, cavaquinho no contratempo, flauta assobiada, colherinha na xicara. Melodia propria
    t=a;i=0;q=60/124/4/sp;M_=[7,None,9,7,None,4,None,2,4,None,7,None,12,None,11,9,None,7,9,None,5,None,4,5,7,None,4,None,2,None,None,None];C_=(1,0,1,1,0,1,1,0,1,0,1,1,0,1,0,1)
    while t<b-.06:
        r0=ks[(i//32)%len(ks)];n=M_[i%32]
        if i%8 in(0,6):add(m,bass(r0-24+(0 if i%16<8 else 7),.24),t,.34)
        if i%8==4:add(m,kick(),t,.26*lv)
        if C_[i%16]:
            for z in(0,4,9 if i%32<16 else 7):add(m,cav(r0+z,.1),t,.042)
        add(m,shk(),t,(.05 if i%4==2 else .022)*lv)
        if i%16 in(6,14):add(m,tri(.1,40),t,.035*lv)
        if n is not None:d=.17;T_=T(d);f=f0(r0+12+n+oc)*(1+.008*np.sin(2*np.pi*6*T_));p_=2*np.pi*np.cumsum(f)/SR;add(m,(np.sin(p_)+.18*np.sin(2*p_)+.05*lp(nz(d)[:len(T_)],5000))*np.minimum(1,T_*45)*np.minimum(1,(d-T_)*16),t,.12);add(m,pluck(r0+n+oc,.22),t,.06)
        t+=q;i+=1
def cabine(a,b,ks,lv=1,sp=1,oc=0):
    # cabine lilas: valsinha preguicosa de celesta com baixo gordinho e um bocejo de clarinete; melodia propria
    t=a;i=0;q=60/138/2/sp;M_=[4,None,7,11,None,9,7,None,4,2,None,None,5,None,9,12,None,11,9,None,5,4,None,None]
    while t<b-.06:
        r0=ks[(i//24)%len(ks)];n=M_[i%24];c=(0,4,7) if (i//12)%2==0 else (5,9,12)
        if i%6==0:add(m,bass(r0-24+c[0],.3),t,.34);add(m,kick(),t,.2*lv)
        if i%6 in(2,4):
            for z in c[1:]:add(m,cav(r0+z,.1),t,.045)
            add(m,snap(),t,.09*lv)
        add(m,shk(),t,(.04 if i%2==0 else .018)*lv)
        if n is not None:
            d=.42;T_=T(d);f=f0(r0+12+n+oc);add(m,(np.sin(2*np.pi*f*T_)+.35*np.sin(2*np.pi*f*4*T_)*np.exp(-T_*18))*np.minimum(1,T_*300)*np.exp(-T_*7),t,.12);add(m,pluck(r0+n+oc,.22),t,.05)
        t+=q;i+=1
def ninada(a,b,ks):cabine(a,b,ks,.25,.62)
def alarme(a,b,ks,lv=1,sp=1,oc=0):
    # nave furada: funkzinho apressado, baixo saltado em menor, sirene de brinquedo na resposta e relogio no contratempo; melodia propria
    t=a;i=0;q=60/132/4/sp;B_=(0,None,0,None,None,7,None,0,10,None,7,None,5,None,3,None);M_=[12,None,None,10,None,7,None,None,15,None,14,None,12,None,None,None,7,None,None,10,None,12,None,None,14,None,10,None,7,None,None,None]
    while t<b-.06:
        r0=ks[(i//32)%len(ks)];n=M_[i%32];z=B_[i%16]
        if z is not None:add(m,bass(r0-24+z,.2),t,.36)
        if i%8==0:add(m,kick(),t,.28*lv)
        if i%8==4:add(m,snap(),t,.2*lv)
        add(m,shk(),t,(.05 if i%4==2 else .02)*lv)
        if i%4==0:add(m,tone(1900,1600,.02,80) if i%8 else tone(1500,1250,.02,80),t,.045*lv)
        if i%16 in(3,6,11):
            for w in(0,3,7):add(m,cav(r0+w,.09),t,.04)
        if n is not None:add(m,pluck(r0+n+oc,.26),t,.13);add(m,tr(r0+n+oc,.16),t,.035)
        t+=q;i+=1
def tone(fa,fb,d,k=3):t=T(d);f=fa+(fb-fa)*t/d;return np.sin(2*np.pi*np.cumsum(f)/SR)*np.minimum(1,t*200)*np.exp(-t*k)
def lavadeira(a,b,ks,lv=1,sp=1,oc=0):
    # roupa no varal: maxixe de quintal, tabua de esfregar no lugar do chocalho, clarinete saltitante e baixo de tuba; melodia propria
    t=a;i=0;q=60/112/4/sp;B_=(0,None,None,7,None,None,4,None,0,None,None,9,7,None,5,None);M_=[7,None,4,5,7,None,9,None,12,None,11,9,None,7,None,None,5,None,2,4,5,None,7,None,9,None,7,4,None,2,0,None];RR=(1,0,1,1,0,1,1,0)
    while t<b-.06:
        r0=ks[(i//32)%len(ks)];n=M_[i%32];z=B_[i%16]
        if z is not None:add(m,bass(r0-24+z,.24),t,.36)
        if i%8==0:add(m,kick(),t,.24*lv)
        if i%8==4:add(m,snap(),t,.17*lv)
        if RR[i%8]:x=bp(nz(.075),1700,4600)*(.4+.6*(np.sin(2*np.pi*62*T(.075))>0))*np.sin(np.pi*T(.075)/.075);add(m,x,t,(.17 if i%4==0 else .1)*lv)
        if i%4==2:
            for w in(0,4,7):add(m,cav(r0+w,.1),t,.045)
        if n is not None:d=.17;T_=T(d);f=f0(r0+12+n+oc);x=sum(np.sin(2*np.pi*f*h*T_)*g for h,g in((1,1),(3,.33),(5,.12)));add(m,x*np.minimum(1,T_*50)*np.minimum(1,(d-T_)*16),t,.1);add(m,pluck(r0+n+oc,.22),t,.07)
        t+=q;i+=1
def virada(a,b,ks,lv=1,sp=1,oc=0):
    # vespera de Ano-Novo: frevinho de terraco, metais curtos em pergunta e resposta, caixa rufando e surdo. Melodia propria
    t=a;i=0;q=60/146/4/sp;B_=(0,None,None,None,7,None,None,0,None,None,4,None,7,None,None,None);M_=[None,None,7,9,12,None,11,None,9,7,None,4,None,None,5,7,None,None,9,11,14,None,12,None,11,9,7,None,5,4,2,None]
    while t<b-.05:
        r0=ks[(i//32)%len(ks)];n=M_[i%32];z=B_[i%16]
        if z is not None:add(m,bass(r0-24+z,.2),t,.36)
        if i%8==4:add(m,kick(),t,.3*lv)
        add(m,snap(),t,(.17 if i%4==2 else .05)*lv)
        if i%8 in(2,6):
            for w in(0,4,7):add(m,cav(r0+w,.09),t,.05)
        if n is not None:add(m,tr(r0+n+oc,.15),t,.075);add(m,tr(r0+n-5+oc,.13),t,.03);add(m,pluck(r0+12+n+oc,.2),t,.06)
        t+=q;i+=1
def confete(a,b,ks,lv=1,sp=1,oc=0):
    # rua de Carnaval: marchinha de bloco, metais curtos, cavaquinho no contratempo e pratinho. Melodia propria
    t=a;i=0;q=60/132/4/sp;M_=[12,None,11,None,9,None,7,None,4,None,None,5,7,None,None,None,9,None,7,None,5,None,2,None,4,None,None,None,None,None,7,9];B_=(0,4,7,4)
    while t<b-.05:
        r0=ks[(i//32)%len(ks)];n=M_[i%32]
        if i%4==0:add(m,bass(r0-24+B_[(i//4)%4],.24),t,.36)
        if i%8==0:add(m,kick(),t,.34*lv)
        if i%4==2:
            add(m,snap(),t,.13*lv)
            for w in(0,4,7,12):add(m,cav(r0+w,.08),t,.042)
        add(m,shk(),t,(.05 if i%2==0 else .025)*lv)
        if n is not None:add(m,tr(r0+n+oc,.17),t,.085);add(m,tr(r0+n-3+oc,.14),t,.035);add(m,tr(r0+12+n+oc,.1),t,.02)
        t+=q;i+=1
def sereno(a,b,ks):
    # noite de ceu limpo: sininhos espacados sobre acorde longo. Melodia propria
    add(m,pad((ks[0]-12,ks[0]-5,ks[0]+4,ks[0]+11),b-a),a,.5);t=a;i=0;M_=(7,11,14,None,12,11,None,7,4,None,9,7)
    while t<b-.1:
        n=M_[i%12]
        if n is not None:add(m,bell(ks[0]+12+n,1.3),t,.06);add(m,pluck(ks[0]+n,.4),t,.09)
        t+=.3;i+=1
def descida(a,b,ks,lv=1,sp=1,oc=0,mj=0):
    # pouso em Marte: arpejo que escorrega para baixo, baixo em galope curto e caixa de marcha. Melodia propria
    t=a;i=0;q=60/144/4/sp;M_=[12,None,11,12,None,7,None,3,8,None,7,8,None,3,None,0,10,None,8,10,None,5,None,2,7,None,6,7,3,None,2,None]
    if mj:M_=[12,None,11,12,None,7,None,4,9,None,7,9,None,4,None,0,11,None,9,11,None,5,None,2,7,None,9,11,14,None,16,None]
    while t<b-.06:
        r0=ks[(i//32)%len(ks)];n=M_[i%32]
        if i%8 in(0,3,6):add(m,bass(r0-24+(0 if i%16<8 else (-4 if not mj else -5)),.2),t,.36)
        if i%8==0:add(m,kick(),t,.28*lv)
        if i%8==4:add(m,snap(),t,.17*lv)
        if i%16 in(13,14,15):add(m,snap(),t,.07*lv)
        add(m,shk(),t,(.045 if i%4==2 else .018)*lv)
        if i%8==4:
            for w in(0,4 if mj else 3,7):add(m,cav(r0+w,.1),t,.045)
        if n is not None:add(m,mar(r0+12+n+oc,.3),t,.13);add(m,pluck(r0+n+oc,.22),t,.06)
        t+=q;i+=1
def picole(a,b,ks,lv=1,sp=1,oc=0,mn=0):
    # quintal no verao: cavaco pulado, marimba e palminha. Melodia propria
    t=a;i=0;q=60/126/4/sp;M_=[7,None,9,None,12,None,9,7,None,4,None,7,None,None,2,4,5,None,7,None,9,None,7,5,None,4,None,2,None,0,None,None]
    if mn:M_=[x if x is None else {4:3,9:8}.get(x,x) for x in M_]
    while t<b-.06:
        r0=ks[(i//32)%len(ks)];n=M_[i%32]
        if i%16 in(0,6,8,14):add(m,bass(r0-24+(0 if i%16<8 else 7),.24),t,.34)
        if i%8==0:add(m,kick(),t,.24*lv)
        if i%16 in(4,12):add(m,snap(),t,.17*lv);add(m,snap(),t+.012,.09*lv)
        add(m,shk(),t,(.05 if i%4==2 else .02)*lv)
        if i%8 in(3,6):
            for w in(0,3 if mn else 4,7,12):add(m,cav(r0+w,.09),t,.042)
        if n is not None:add(m,mar(r0+12+n+oc,.3),t,.14);add(m,pluck(r0+n+oc,.25),t,.07)
        t+=q;i+=1
R=picole
_l=lambda k:next(l for l in L if l['k']==k)
TP=_l('pe')['t']+1.0;TE=_l('erra')['t']+1.14;TG=_l('guarda')['t']-.05;TU=_l('ufa')['t']+.18
mus={k:None for k in KS}
mus.update({'treme':lambda a,b:R(max(a,.05),b,[60],1.15,1.05),'braco':lambda a,b:R(a,b,[60],1.15,1.08),'pe':lambda a,b:R(a,b,[62],1.2,1.12),'sol':lambda a,b:tuba(a,b,[50]),'puxou':lambda a,b:R(a,b,[57],1,1,0,1),'perg':lambda a,b:R(a,b,[60],.8),'lambe':lambda a,b:R(a,b,[65],.9),'agua':lambda a,b:tuba(a,b,[48]),
'venus':lambda a,b:R(a,b,[57],.9,1,0,1),'erra':lambda a,b:tictac(a,min(b,TE-.05),[57],1,1.7),'merc':lambda a,b:R(a,b,[59],1.2,1.14,0,1),'guarda':lambda a,b:tuba(a,b,[47]),'cinco':lambda a,b:furtivo(a,b,[57]),'so':lambda a,b:furtivo(a,b,[59]),'ano':lambda a,b:R(a,b,[60],1,1.16),'bolo':lambda a,b:R(a,b,[65],1.1,1.1),'volta':lambda a,b:tuba(a,b,[50]),
'ufa':lambda a,b:R(a,b,[60],.8,.96),'hoje':lambda a,b:orbita(a,b,[57,62]),'ah':lambda a,b:R(a,b,[60],.9),'incl':lambda a,b:orbita(a,b,[60,65]),'fim':lambda a,b:R(a,b-.25,[60],1.15,1.05)})
def natalzinho(a,b):
    for z,k in enumerate((60,64,67,72,76)):add(m,tr(k,.7),a+z*.07,.13);add(m,bell(k+12,1.0),a+z*.07,.06)
for i,k in enumerate(KS):mus[k](st[i],st[i+1]-.05)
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
    if KS[i] not in('solta','passa'):add(fx,who(),st[i]-.14,.16)
def chute(t0,g=.9):add(fx,tone(210,60,.16,20),t0,g);add(fx,lp(nz(.06),2600)*np.exp(-T(.06)*60),t0,g*.7)
def quique(t0,g=.5):add(fx,tone(330,150,.12,24),t0,g)
def apito(t0,d=.35,g=.13):t=T(d);add(fx,np.sin(2*np.pi*2750*t+2.2*np.sin(2*np.pi*34*t))*np.minimum(1,t*80)*np.minimum(1,(d-t)*30),t0,g)
def galera(a,b,g):noise(a,b,1500,g,.25,.6);noise(a,b,600,g*.8,.3,.9)
def sorvo(a,b,g):
    t=T(b-a);add(fx,lp(nz(b-a)[:len(t)],1100)*(t/(b-a))**2*np.minimum(1,(b-a-t)/.08),a,g)
def elast(t0,d,fa,fb_,g):
    t=T(d);f=(fa+(fb_-fa)*t/d)*(1+.08*np.sin(2*np.pi*13*t));p=2*np.pi*np.cumsum(f)/SR;add(fx,(np.sin(p)+.4*np.sin(2*p))*np.minimum(1,t*60)*np.minimum(1,(d-t)*12),t0,g)
def foguete(a,b,g,f=700):noise(a,b,f,g,.2,3.1);noise(a,b,170,g*1.3,.3,5.3)
def plim(ks,t0,g=.08,d=.08):
    for z,kk in enumerate(ks):add(fx,bell(kk,1.1),t0+z*d,g)
def bip(ks,t0,g=.1,d=.11):
    for z,kk in enumerate(ks):t=T(.09);add(fx,np.sign(np.sin(2*np.pi*f0(kk)*t))*.5*np.sin(np.pi*t/.09),t0+z*d,g)
def chiado(a,b,g):t=T(b-a);add(fx,bp(nz(b-a)[:len(t)],1400,3600)*np.minimum(1,t/.02)*np.minimum(1,(b-a-t)/.03),a,g)
def glub(t0,g=.3,k=1):
    for z in range(k):f=260+240*r.random();add(fx,tone(f,f*2.3,.09,9),t0+z*.085+.03*r.random(),g)
def agua(a,b,g):noise(a,b,1300,g,.3,5);noise(a,b,3800,g*.3,.4,7)
def pinga(a,b,n_):
    for z in range(n_):t0=a+(b-a)*(z+.6*r.random())/n_;add(fx,tone(520+300*r.random(),190,.1,16),t0,.2)
def bate(a,b,g,v=14):
    # papel batendo no vento
    t=a
    while t<b-.06:add(fx,bp(nz(.045),700,3800)*np.sin(np.pi*T(.045)/.045),t,g*(.6+.6*r.random()));t+=1/v*(.8+.4*r.random())
def SE(k):return k in KS
def passos(a,b,d=.285,g=.45):
    z=a+.05
    while z<b-.1:add(fx,lp(nz(.06),1100)*np.exp(-T(.06)*50),z,g);add(fx,tone(190,90,.06,24),z,g*.6);z+=d
def crac(t0,g=.8):boom(t0,g*.7);[add(fx,bp(nz(.07),700,4200)*np.exp(-T(.07)*45),t0+z*.05+.02*r.random(),g*.8) for z in range(5)];[quique(t0+.25+z*.11,.22) for z in range(3)]
def zum(t0,g=.3,d=.2):
    # corda cortando o ar e batendo no chao
    add(fx,bp(nz(d),500,2600)*np.sin(np.pi*T(d)/d)**2,t0-d/2,g)
def tapa(t0,g=.4):add(fx,bp(nz(.05),900,5000)*np.exp(-T(.05)*70),t0,g);add(fx,tone(220,90,.07,24),t0,g*.8)
def voltas(a,b,p,o_=0,g=.3):
    t=a+o_
    while t<b-.1:
        if t>a:zum(t,g)
        t+=p
def escovando(a,b,g=.13):
    t=a
    while t<b-.12:add(fx,bp(nz(.11),2600,6500)*np.sin(np.pi*T(.11)/.11)**2,t,g*(.8+.4*r.random()));t+=.143
def cuspe(t0,g=.5):add(fx,lp(nz(.12),5200)*np.exp(-T(.12)*26),t0,g);add(fx,tone(420,180,.12,18),t0,g*.6);[glub(t0+.05+z*.04,.12) for z in range(3)]
def plof(t0,g=.6):add(fx,lp(nz(.25),1100)*np.exp(-T(.25)*16),t0,g);add(fx,tone(210,80,.2,14),t0,g);glub(t0+.08,.16,3)
def aperta(a,b,g=.13):
    t=a
    while t<b-.35:elast(t,.34,130+40*r.random(),230+60*r.random(),g);t+=.55
def who_(t0):add(fx,who(.6),t0,.35)
def gas_(a,b,g=.12):
    t=T(b-a);add(fx,lp(nz(b-a)[:len(t)],4200,'high')*np.exp(-t*1.6)*np.minimum(1,t*60),a,g)
def arroto(t0,d=.72,g=.75):
    t=T(d);f=92-26*t/d+9*np.sin(2*np.pi*8*t)+6*np.interp(t,np.linspace(0,d,40),r.standard_normal(40));p=2*np.pi*np.cumsum(f)/SR;x=sum(np.sin(p*h)/h**.7 for h in range(1,16))*(.55+.45*np.sign(np.sin(p/2)));y=bp(x,280,620)*1.6+bp(x,900,1500)*.6+lp(x,220)*.7;add(fx,y/abs(y).max()*np.minimum(1,t*30)*np.minimum(1,(d-t)*9),t0,g)
dq=lambda k:next(l['d'] for l in L if l['k']==k)
S_=lambda k:cena(k)[0]
def raio(a,b,g=.05):
    t=a
    while t<b-.2:add(fx,tone(1500+500*r.random(),500,.16,12),t,g);t+=.17
def rasg(t0,d=.35,g=.4):
    t=T(d);add(fx,bp(nz(d)[:len(t)],1200,6500)*(.35+.65*(np.sin(2*np.pi*46*t)>0))*np.minimum(1,t*60)*np.exp(-t*3.2),t0,g)
def risquinho(t0):add(fx,tone(2600,1500,.28,11),t0,.12);plim((93,),t0,.05)
def rola(a,b,g=.12):
    t=a
    while t<b:add(fx,lp(nz(.05),900)*np.exp(-T(.05)*50),t,g);add(fx,tone(300,220,.04,40),t,g*.5);t+=.085
def estala(a,b,g=.05):
    k=int((b-a)*26)
    for z in range(k):add(fx,bp(nz(.02),2500,8000)*np.exp(-T(.02)*160),a+(b-a)*r.random(),g*(.5+r.random()))
def fogo_(t0,g=.5,dist=0):
    # estouro: grave mais estalinhos; longe fica abafado
    if dist:t=T(.7);add(fx,lp(nz(.7)[:len(t)],500)*np.exp(-t*7),t0,g*1.6);add(fx,tone(90,42,.5,8),t0,g);estala(t0+.25,t0+.9,.02*g*2)
    else:boom(t0,g);estala(t0+.15,t0+1.1,.09*g*2)
def sobe_(a,b,g=.08):noise(a,b,2600,g,.2,9);assobio(a,b-a,500,1700,g*.6)
def amassa(a,b,g=.16):
    t=a
    while t<b:add(fx,bp(nz(.05),500,3200)*np.exp(-T(.05)*55),t,g*(.5+r.random()));t+=.05+.11*r.random()
def risco_(t0,g=.1):assobio(t0,.45,2600,1300,g)
FXS={k:(lambda a,b:0) for k in KS}
FXS.update({'treme':lambda a,b:([glub(.05+z*.33,.16) for z in range(6)],plof(.02,.3)),
'braco':lambda a,b:([glub(a+.1+z*.3,.15) for z in range(7)],elast(a+.9,.9,300,150,.06)),
'pe':lambda a,b:(assobio(TP,.33,1300,420,.16),plof(TP+.33,1.0),[quique(TP+.55+z*.34,.25) for z in range(3)]),
'sol':lambda a,b:(elast(a+.1,.6,160,330,.1),fry(a,b,.07)),'puxou':lambda a,b:(clique(a+.95),fry(a,b,.05)),
'perg':lambda a,b:plim((76,81),a+1.15,.08),'lambe':lambda a,b:(bip((84,88),a+.1,.05),gas_(a+1.0,b,.16)),'agua':lambda a,b:(glub(a+.05,.35,3),gas_(a+.1,b,.08)),
'venus':lambda a,b:(assobio(a+.3,1.0,500,1100,.08),plim((79,84),a+1.25,.08)),
'erra':lambda a,b:(clang(TE-.06,.2),boom(TE,.9),foguete(TE,b+.1,.2),elast(TE+.05,.9,110,420,.16)),
'merc':lambda a,b:(fry(a,b,.16),assobio(a+.1,.9,600,1500,.08),plim((79,84,88),a+1.55,.08)),
'guarda':lambda a,b:(elast(TG,.85,360,110,.2),plof(TG+.8,.5),fry(a,b,.12)),
'cinco':lambda a,b:(bip((88,),a+1.5,.06),gas_(a+2.7,a+4.3,.12),fry(a,b,.07)),'so':lambda a,b:fry(a,b,.1),
'ano':lambda a,b:([clique_(a+.1+z*.14) for z in range(int((b-a-.5)/.14))],plim((88,),b-.35,.1)),
'bolo':lambda a,b:([poc_(a+.25+z*.35) for z in range(3)],plim((72,76,79,84),a+1.7,.09)),
'volta':lambda a,b:(elast(a+.05,1.1,320,100,.14),plof(a+.9,.5),fry(a,b,.1)),
'ufa':lambda a,b:(clang(TU-.04,.2),zum(TU+.02,.5,.6),assobio(TU,.8,1300,420,.12),plim((72,79,84),TU+.8,.07)),
'hoje':lambda a,b:(assobio(a+.6,1.4,420,760,.05),plim((76,81,86),a+2.0,.09)),'incl':lambda a,b:(elast(a+.1,.5,180,260,.07),bip((84,),a+.5,.05),bip((88,),a+1.7,.05)),
'fim':lambda a,b:(glub(a+.3,.14),plim((76,81),a+.4,.05),plim((76,),b-2.1,.09))})
def tr_tq(a,b):
    t=a
    while t<b-.1:clique_(t);t+=.16
def clique_(t0):add(fx,tone(1500,1200,.025,70),t0,.12)
def poc_(t0):add(fx,tone(500,1100,.12,14),t0,.3)
for k in KS:
    a,b=cena(k);FXS[k](a,b)
for l in L:
    if l['w']=='n':
        t=T(.09)
        for f,o in((1400,.13),(1900,.07)):add(fx,np.sin(2*np.pi*f*t)*np.sin(np.pi*t/.09),max(0,l['t']-o),.05)
e=np.abs(v);w=int(.06*SR);e=fftconvolve(e,np.ones(w)/w,'same');e=np.clip(e/.12,0,1);duck=1-.55*fftconvolve(e,np.ones(8000)/8000,'same')
x=v+m*.36*duck+fx*.55*(1-.3*(1-duck));x*=np.clip((n/SR-np.arange(n)/SR)/.25,0,1);x=np.tanh(x/abs(x).max()*1.25);sf.write(f'v45/mix{CV}.wav',x/abs(x).max()*.88,SR);print('mix',n/SR,'voz/musica',np.std(v)/np.std(m*.36*duck))
