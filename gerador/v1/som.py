import json,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt,fftconvolve
SR=44100;D=json.load(open('v1/t.json'));L=D['lines'];n=int(D['frames']/D['fps']*SR);v,_=sf.read('v1/voz.wav');v=np.pad(v,(0,max(0,n-len(v))))[:n]
r=np.random.default_rng(3);st=[0]+[l['t']-.12 for l in L[1:]]+[n/SR];m=np.zeros(n);fx=np.zeros(n)
def lp(x,f,b='low'):return sosfilt(butter(2,f,b,fs=SR,output='sos'),x)
def add(b,x,t,g=1):
    i=int(t*SR);k=min(len(x),n-i)
    if k>0 and i>=0:b[i:i+k]+=x[:k]*g
def T(d):return np.arange(int(d*SR))/SR
f0=lambda k:440*2**((k-69)/12)
def pluck(k,d=.5):t=T(d);return (np.sin(2*np.pi*f0(k)*t)+.35*np.sin(4*np.pi*f0(k)*t)*np.exp(-t*9)+.15*np.sin(6*np.pi*f0(k)*t)*np.exp(-t*16))*np.exp(-t*6)*np.minimum(1,t*300)
def pad(ks,d):
    t=T(d);x=sum(np.sin(2*np.pi*f0(k)*t*c+k)for k in ks for c in(.997,1,1.004));return x*np.minimum(1,t/.8)*np.minimum(1,(d-t)/.8)/len(ks)/3
def kick():t=T(.28);return np.sin(2*np.pi*(48*t+ (110/22)*(1-np.exp(-22*t))))*np.exp(-t*13)
def hat():t=T(.05);return lp(r.standard_normal(len(t)),7000,'high')*np.exp(-t*80)
bo=L[3]['t']-.0+.0;bo=st[3]+.05;gold=st[19]
B=60/112
def happy(a,b):
    ch=[[60,64,67,72],[57,60,64,69],[53,57,60,65],[55,59,62,67]];t=a;i=0
    while t<b-.1:
        c=ch[(i//8)%4];add(m,pluck(c[[0,2,1,3,2,1,3,2][i%8]]+12),t,.16)
        if i%8==0:add(m,pluck(c[0]-24,.9),t,.4)
        if i%2==0:add(m,kick(),t,.3)
        else:add(m,hat(),t,.06)
        t+=B/2;i+=1
def tense(a,b):
    ch=[[45,52,57,60],[41,48,53,57],[43,50,55,58],[40,47,52,56]];t=a;i=0
    while t<b-.1:
        d=min(B*8,b-t);add(m,pad([k+12 for k in ch[i%4]],d+.6 if d+.6<b-t+1 else d),t,.30);add(m,lp(pad([ch[i%4][0]-12],d),200),t,.5);t+=B*8;i+=1
    t=a;i=0
    while t<b-.1:
        c=ch[int((t-a)/(B*8))%4];add(m,pluck(c[[0,1,2,3,2,1,3,1][i%8]]+24,.6),t,.075)
        if i%4==0:add(m,kick(),t,.28)
        if i%4==2:add(m,hat(),t,.05)
        t+=B/2;i+=1
happy(0,bo);tense(bo+1.35,gold);happy(gold,n/SR)
def who(d=.32,u=1):t=T(d);x=r.standard_normal(len(t));e=np.sin(np.pi*t/d)**2;a=lp(x,900)*(1-t/d)+lp(x,4200)*(t/d);return a*e
for i in range(1,20):
    if i!=3:add(fx,who(),st[i]-.14,.2)
t=T(1.1);dn=np.sin(2*np.pi*np.cumsum(420*np.exp(-t*3.2)+34)/SR)*np.exp(-t*1.6);add(fx,dn,bo,.55);t=T(1.6);add(fx,lp(r.standard_normal(len(t)),120)*np.exp(-t*3),bo+.22,2.2)
def noise(a,b,f,g,mod=.5,w=.35):
    t=T(b-a);x=lp(lp(r.standard_normal(len(t)),f),max(60,f*.25),'high');add(fx,x*(1-mod+mod*np.sin(2*np.pi*w*t)**2)*np.minimum(1,t/.25)*np.minimum(1,(b-a-t)/.25),a,g)
noise(0,st[1],1400,.13);noise(st[2],bo,1400,.13);noise(st[3]+.3,st[5],700,.10);noise(gold,n/SR,1400,.12)
for i in(10,11,12,16,18):noise(st[i],st[i+1],850,.42,.7,.45)
noise(st[9],st[10],2600,.28,.3,3);noise(st[14],st[16],180,.9,.3,1);noise(st[17],st[18],220,.7,.3,1.3)
for k in range(16):
    t=T(.12);f=300+r.random()*500;add(fx,np.sin(2*np.pi*(f*t+f*2.2*t*t))*np.sin(np.pi*t/.12),st[13]+.1+r.random()*(st[14]-st[13]-.4),.09)
for i,l in enumerate(L):
    if l['w']=='n':
        t=T(.09);add(fx,np.sin(2*np.pi*1400*t)*np.sin(np.pi*t/.09),l['t']-.13,.05);add(fx,np.sin(2*np.pi*1900*t)*np.sin(np.pi*t/.09),l['t']-.07,.05)
for k in range(3):t=T(.13);add(fx,lp(r.standard_normal(len(t)),2500)*np.exp(-t*30),st[18]+.25+k*.9,.5)
t=T(.5);add(fx,(np.sin(2*np.pi*880*t)+np.sin(2*np.pi*1320*t))*np.exp(-t*8),st[19]+2.3,.07)
e=np.abs(v);w=int(.06*SR);e=fftconvolve(e,np.ones(w)/w,'same');e=np.clip(e/.12,0,1);duck=1-.55*fftconvolve(e,np.ones(8000)/8000,'same')
x=v*1.0+m*.42*duck+fx*.55*(1-.3*(1-duck));fo=np.minimum(1,(n/SR-np.arange(n)/SR)/.25);x*=np.clip(fo,0,1);sf.write('v1/mix.wav',x/abs(x).max()*.9,SR)
print('mix',n/SR)
