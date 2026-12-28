import numpy as np
# Terra + Lua + gemea a meia distancia + Sol (mare solar por orbita circular). unidades: 1000 km, dia
G=6.674e-11*86400**2/1e18; ME,MM,MS=5.972e24,7.342e22,1.989e30
def run(ph,ecc,yrs,sg):
    n=len(ph);AU=149597.87
    def orb(a,e,th):
        r=a*(1-e*e)/(1+e*np.cos(th));mu=G*(ME+MM);h=np.sqrt(mu*a*(1-e*e));return np.stack([r*np.cos(th),r*np.sin(th)],-1),np.stack([-mu/h*np.sin(th),mu/h*(e+np.cos(th))],-1)
    p1,v1=orb(384.4,ecc,ph[:,0]);p2,v2=orb(192.2,ecc*sg,ph[:,1]);w=np.sqrt(G*MS/AU**3)
    def acc(p1,p2,t):
        s=AU*np.array([np.cos(w*t),np.sin(w*t)]);f=lambda d:d/(np.sum(d*d,-1,keepdims=True)**1.5)
        ae=G*MM*(f(p1)+f(p2))+G*MS*s/AU**3
        d=p2-p1
        return -G*ME*f(p1)+G*MM*f(d)+G*MS*f(s-p1)-ae, -G*ME*f(p2)-G*MM*f(d)+G*MS*f(s-p2)-ae
    dt=.02;st=np.zeros(n,int);tt=np.zeros(n);a1,a2=acc(p1,p2,0)
    for i in range(int(yrs*365.25/dt)):
        v1+=a1*dt/2;v2+=a2*dt/2;p1=p1+v1*dt;p2=p2+v2*dt;a1,a2=acc(p1,p2,(i+1)*dt);v1+=a1*dt/2;v2+=a2*dt/2
        if i%5==0:
            r1=np.linalg.norm(p1,axis=1);r2=np.linalg.norm(p2,axis=1);d=np.linalg.norm(p1-p2,axis=1)
            for c,m in((1,r1>1500),(2,r2>1500),(3,d<3.6),(4,np.minimum(r1,r2)<8)):
                k=(st==0)&m;st[k]=c;tt[k]=i*dt/365.25
    return st,tt
r=np.random.default_rng(3);ph=r.random((60,2))*2*np.pi
st,tt=run(ph,.03,40,.6);print('fica',(st==0).sum(),'Lua foge',(st==1).sum(),'gemea foge',(st==2).sum(),'batem',(st==3).sum(),'cai',(st==4).sum(),np.round(tt[st>0],1))
