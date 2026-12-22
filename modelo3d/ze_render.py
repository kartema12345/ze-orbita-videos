import sys
from playwright.sync_api import sync_playwright
W,H,T=1080,1920,120
FS=r'''#version 300 es
precision highp float; out vec4 o; uniform vec2 R; 
float h1(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*ns(p);p=p*2.03+7.1;a*=.5;}return s;}
float el(vec3 p,vec3 r){float k0=length(p/r),k1=length(p/(r*r));return k0*(k0-1.)/k1;}
float cp(vec3 p,vec3 a,vec3 b,float r){vec3 q=p-a,d=b-a;return length(q-d*clamp(dot(q,d)/dot(d,d),0.,1.))-r;}
float bx(vec3 p,vec3 b,float r){vec3 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;}
float sm(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float gr(vec2 p){float y=.05*fb(p*1.3)+.012*ns(p*9.);for(int i=0;i<5;i++){float f=float(i);vec2 c=vec2(sin(f*2.4+.6)*2.6,-1.8+cos(f*1.7)*2.2);if(i==0)c=vec2(1.25,.75);if(i==1)c=vec2(-1.35,.3);float r=.28+.16*fract(f*.37),d=length(p-c)/r;y+=r*(.16*exp(-pow((d-1.)*4.,2.))-.22*smoothstep(1.,.2,d));}return y-.05;}
vec2 mn(vec2 a,float d,float m){return d<a.x?vec2(d,m):a;}
vec3 C=vec3(0,1.72,0);
vec2 map(vec3 p){
 vec2 r=vec2((p.y-gr(p.xz))*.7,1.);
 if(length(p-vec3(0,1.1,0))>1.75) return mn(r,length(p-vec3(0,1.1,0))-1.6,1.);
 vec3 h=p-C; h.xy=mat2(.995,.1,-.1,.995)*h.xy;
 float open=el(h-vec3(0,-.02,.5),vec3(.47,.4,.5)),sh=abs(length(h)-.6)-.035;
 r=mn(r,max(sh,-open),2.);
 r=mn(r,length(vec2(length(h)-.62,open*.9))-.04,3.);
 for(float s=-1.;s<2.;s+=2.){vec3 q=h-vec3(s*.63,-.02,0);r=mn(r,bx(q,vec3(.07,.13,.13),.06),4.);}
 r=mn(r,cp(h,vec3(.68,.05,-.05),vec3(.74,.55,-.05),.018),3.); r=mn(r,length(h-vec3(.74,.58,-.05))-.055,9.);
 r=mn(r,el(h-vec3(0,-.05,.06),vec3(.43,.45,.4)),5.);
 float hair=el(h-vec3(0,.03,.02),vec3(.455,.455,.42)); hair=max(hair,-(h.y-.17-.05*sin(h.x*9.+1.)-.1*h.x));
 hair=sm(hair,el(h-vec3(-.1,.3,.31),vec3(.2,.085,.12)),.08); r=mn(r,hair,6.);
 for(float s=-1.;s<2.;s+=2.){
  r=mn(r,el(h-vec3(s*.155,.035,.4),vec3(.128,.15,.075)),7.);
  r=mn(r,cp(h,vec3(s*.07,.215+(s>0.?.0:.0),.455),vec3(s*.24,.215+(s>0.?.045:-.01),.4),.022),6.);}
 r=mn(r,el(h-vec3(0,-.09,.475),vec3(.06,.045,.045)),5.);
 float b=el(p-vec3(0,.86,0),vec3(.4,.42,.34)); b=sm(b,el(p-vec3(0,.66,0),vec3(.39,.32,.33)),.12); r=mn(r,b,4.);
 float nk=length(vec2(length(p.xz)-.27,p.y-1.17))-.055; r=mn(r,nk,3.);
 float bt=length(vec2(length(p.xz*vec2(.9,1.))-.335,p.y-.62))-.04; r=mn(r,bt,2.);
 r=mn(r,bx(p-vec3(0,.93,.33),vec3(.2,.13,.05),.045),2.);
 for(int i=0;i<3;i++) r=mn(r,length(p-vec3(-.11+.11*float(i),.975,.385))-.034,10.+float(i));
 r=mn(r,bx(p-vec3(0,.88,.385),vec3(.13,.02,.012),.012),13.);
 r=mn(r,bx(p-vec3(0,.98,-.4),vec3(.34,.36,.16),.1),3.);
 float a=min(cp(p,vec3(-.34,1.05,0),vec3(-.6,.8,.06),.125),cp(p,vec3(-.6,.8,.06),vec3(-.56,.56,.24),.115)); a=min(a,min(cp(p,vec3(.34,1.05,0),vec3(.68,.98,.08),.125),cp(p,vec3(.68,.98,.08),vec3(.84,1.3,.14),.115))); r=mn(r,sm(a,b,.06),4.);
 float g=length(p-vec3(-.55,.46,.3))-.14; g=sm(g,cp(p,vec3(-.46,.47,.36),vec3(-.42,.52,.42),.05),.05);
 float g2=length(p-vec3(.87,1.44,.16))-.14; g2=sm(g2,cp(p,vec3(.87,1.5,.17),vec3(.89,1.76,.18),.05),.04); g2=sm(g2,cp(p,vec3(.78,1.44,.22),vec3(.76,1.52,.29),.045),.05); r=mn(r,min(g,g2),2.);
 float l=min(cp(p,vec3(-.18,.5,0),vec3(-.2,.2,.02),.145),cp(p,vec3(.18,.5,0),vec3(.2,.2,.02),.145)); r=mn(r,sm(l,b,.08),4.);
 for(float s=-1.;s<2.;s+=2.) r=mn(r,max(el(p-vec3(s*.21,.09,.07),vec3(.17,.15,.25)),-p.y+.01),2.);
 return r;}
vec3 nr(vec3 p){vec2 e=vec2(.0012,-.0012);return normalize(e.xyy*map(p+e.xyy).x+e.yyx*map(p+e.yyx).x+e.yxy*map(p+e.yxy).x+e.xxx*map(p+e.xxx).x);}
float shd(vec3 p,vec3 l){float t=.02,r=1.;for(int i=0;i<44;i++){float d=map(p+l*t).x;r=min(r,11.*d/t);t+=clamp(d,.015,.18);if(r<.01||t>5.)break;}r=clamp(r,0.,1.);return r*r*(3.-2.*r);}
vec3 sky(vec3 d){
 vec3 c=mix(vec3(.035,.02,.12),vec3(.005,.006,.03),smoothstep(-.1,.8,d.y));
 vec2 u=vec2(d.x,d.y)/max(-d.z,.2); c+=vec3(.22,.06,.38)*pow(fb(u*2.2+3.),3.)*.8+vec3(.02,.12,.25)*pow(fb(u*2.8+9.),3.);
 vec2 g=u*46.,i=floor(g);float s=h1(i);if(s>.86){vec2 q=fract(g)-.5-(vec2(h1(i+3.),h1(i+8.))-.5)*.6;c+=exp(-dot(q,q)*(90.+500.*h1(i+5.)))*(.5+1.2*h1(i+1.));}
 vec3 e=normalize(vec3(-.195,.225,-1.));float R0=.075;float b=dot(d,e),q=length(d-e*b);
 c+=vec3(.12,.4,1.)*.6*exp(-max(q-R0,0.)*60.)*step(R0,q);
 if(q<R0&&b>0.){float z=sqrt(R0*R0-q*q);vec3 n=normalize((d-e*b)+(-e)*z);vec2 w=vec2(atan(n.x,n.z)*1.6+2.2,n.y*2.2);float f=fb(w*1.7+1.);
  vec3 a=mix(vec3(.01,.12,.42),vec3(.03,.3,.62),fb(w*4.));a=mix(a,mix(vec3(.08,.32,.08),vec3(.45,.36,.15),fb(w*6.)),smoothstep(.5,.54,f));a=mix(a,vec3(.95),smoothstep(.5,.72,fb(w*vec2(2.2,4.5)+20.))*.9);
  float l=max(dot(n,normalize(vec3(.6,.35,.8))),0.);c=a*(l*1.5+.02)+vec3(.15,.45,1.)*pow(1.-max(dot(n,-e),0.),3.)*(.25+l);}
 return c;}
vec3 shade(vec2 f){
 vec2 u=(f-.5*R)/R.y; vec3 ro=vec3(.6,1.42,6.2),ta=vec3(.09,1.3,0),w=normalize(ta-ro),x=normalize(cross(w,vec3(0,1,0))),y=cross(x,w),d=normalize(u.x*x+u.y*y+1.62*w);
 float t=2.5;vec2 m;bool hit=false;for(int i=0;i<190;i++){m=map(ro+d*t);if(m.x<.0008*t){hit=true;break;}t+=m.x*.85;if(t>26.)break;}
 vec3 c=sky(d); vec3 L=normalize(vec3(.75,.85,.75));
 if(hit){vec3 p=ro+d*t,n=nr(p);vec3 a=vec3(.8);float sp=.25,gl=40.,sss=0.;int k=int(m.y+.5);
  vec3 h=p-C;h.xy=mat2(.995,.1,-.1,.995)*h.xy;
  if(k==1){a=vec3(.36,.35,.42)*(.65+.6*fb(p.xz*5.));sp=0.;}
  if(k==2){a=vec3(.86,.87,.93);sp=.5;gl=70.;} if(k==3){a=vec3(.2,.21,.42);sp=.6;}
  if(k==4){a=vec3(.93,.15,.008);sp=.2;gl=24.;}
  if(k==5){a=vec3(.52,.2,.08);sp=.12;sss=.25;if(h.z>.1){float mx=h.x/.17,top=-.205+.035*mx*mx+.02*h.x,bot=-.325+.11*mx*mx;if(abs(mx)<1.&&h.y<top&&h.y>bot){a=vec3(.2,.015,.03);if(h.y>top-.042)a=vec3(.95);else if(length((h.xy-vec2(0,-.33))/vec2(.09,.05))<1.)a=vec3(.8,.16,.17);}
    a=mix(a,vec3(.85,.25,.15),.45*exp(-60.*dot(vec2(abs(h.x)-.25,h.y+.14),vec2(abs(h.x)-.25,h.y+.14))));}}
  if(k==6){a=vec3(.045,.02,.012);sp=.35;gl=18.;}
  if(k==7){a=vec3(.93);sp=.7;gl=120.;float s=sign(h.x);vec2 q=h.xy-vec2(s*.155-.0*s+.012,.03);float r=length(q);if(r<.068)a=vec3(.16,.07,.03);if(r<.042)a=vec3(.01);if(length(q-vec2(.022,.03))<.019)a=vec3(4.);}
  if(k==9){a=vec3(1.,.08,.1)*2.;} if(k==10)a=vec3(.95,.04,.08); if(k==11)a=vec3(1.,.62,.03); if(k==12)a=vec3(.03,.7,.38); if(k==13)a=vec3(.13,.1,.6);
  float df=max(dot(n,L),0.),s=df>0.?shd(p+n*.006,L):0.;float ao=1.;for(int i=1;i<5;i++){float e=.05*float(i);ao-=(e-map(p+n*e).x)*1.5/float(i);}ao=clamp(ao,.12,1.);
  float fr=pow(1.-max(dot(n,-d),0.),3.);vec3 H=normalize(L-d);
  c=a*(df*s*vec3(1.55,1.42,1.26)+ao*(vec3(.24,.24,.36)+.1*n.y)+sss*.8*ao*vec3(1.,.5,.35)+ao*max(dot(n,normalize(vec3(-.6,.2,.75))),0.)*vec3(.2,.2,.3))+sp*pow(max(dot(n,H),0.),gl)*s*2.;
  if(k!=1)c+=fr*ao*vec3(.25,.4,1.)*(.6+max(-n.x,0.)*1.3);
  if(k==1)c=mix(c,vec3(.03,.02,.1),smoothstep(6.,22.,t));
 }
 vec3 oc=ro-C;float b=dot(oc,d),q=b*b-dot(oc,oc)+.6*.6;if(q>0.){float tt=-b-sqrt(q);vec3 p=ro+d*tt,h=p-C;h.xy=mat2(.995,.1,-.1,.995)*h.xy;if(el(h-vec3(0,-.02,.5),vec3(.47,.4,.5))<-.02&&tt<t+.1){vec3 n=h/.6;float fr=pow(1.-max(dot(normalize(p-C),-d),0.),2.);c=mix(c,vec3(.12,.25,.6),.1+fr*.35);float arc=smoothstep(.035,.0,abs(length(n.xy-vec2(.02,-.04))-.6))*smoothstep(.25,.6,-n.x)*smoothstep(.0,.35,n.y);c+=arc*.75;c+=.8*exp(-420.*dot(n.xy-vec2(.36,.36),n.xy-vec2(.36,.36)));}}
 c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);return pow(clamp(c,0.,1.),vec3(1./2.2));}
void main(){vec3 s=vec3(0);for(int i=0;i<2;i++)for(int j=0;j<2;j++)s+=shade(gl_FragCoord.xy+vec2(i,j)*.5-.25);s/=4.;vec2 v=gl_FragCoord.xy/R-.5;s*=1.-.45*dot(v,v);o=vec4(s,1);}'''
HTML='<canvas id=c></canvas>'
JS='''([fs,W,H])=>{const c=document.getElementById('c');c.width=W;c.height=H;const g=c.getContext('webgl2',{preserveDrawingBuffer:true});window.g=g;
const S=(t,s)=>{const x=g.createShader(t);g.shaderSource(x,s);g.compileShader(x);if(!g.getShaderParameter(x,g.COMPILE_STATUS))throw g.getShaderInfoLog(x);return x};
const p=g.createProgram();g.attachShader(p,S(g.VERTEX_SHADER,`#version 300 es
void main(){vec2 v=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(v*2.-1.,0,1);}`));g.attachShader(p,S(g.FRAGMENT_SHADER,fs));g.linkProgram(p);g.useProgram(p);g.uniform2f(g.getUniformLocation(p,'R'),W,H);g.viewport(0,0,W,H);g.enable(g.SCISSOR_TEST);}'''
s=float(sys.argv[1]);w,h=int(W*s),int(H*s)
import base64,time
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--disable-gpu-watchdog'])
    g=b.new_page();g.set_content(HTML);g.evaluate(JS,[FS,w,h]);t=time.time()
    for y in range(0,h,T): 
        g.evaluate('([y,T,W])=>{g.scissor(0,y,W,T);g.drawArrays(g.TRIANGLES,0,3);const a=new Uint8Array(4);g.readPixels(0,y,1,1,g.RGBA,g.UNSIGNED_BYTE,a)}',[y,T,w])
    d=g.evaluate("document.getElementById('c').toDataURL('image/png')");open(sys.argv[2],'wb').write(base64.b64decode(d.split(',')[1]));print(time.time()-t);b.close()
