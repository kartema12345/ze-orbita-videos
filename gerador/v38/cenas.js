/* V38: e se uma colher de estrela de neutrons caisse no mar */
Object.assign(P,{vara:[[-.42,.86,.42],[-.02,.92,.66],[.66,1.0,.2],[.56,1.22,.5],0,0],solta:[[-.7,1.2,.1],[-.95,1.65,.2],[.7,1.2,.1],[.95,1.62,.15],0,0],quer:[[-.62,.88,.2],[-.8,1.0,.42],[.66,1.12,.1],[.84,1.58,.2],0,1],olha:[[-.62,.88,.2],[-.8,1.0,.42],[.7,1.08,-.02],[1.02,1.3,-.1],0,1],tigela:[[-.5,.82,.36],[-.2,.86,.66],[.5,.82,.36],[.2,.86,.66],0,0],voce:[[-.62,.88,.2],[-.8,1.0,.42],[.56,.92,.34],[.42,1.0,.72],0,2],pensa:[[-.55,.82,.3],[-.1,.8,.5],[.62,.95,.34],[.3,1.34,.62],0,0]});
/* colete salva-vidas */
{const v=M(0xffe14a,.75),c=M(0xffffff,.6);for(const s of[-1,1]){rb(v,.3,.52,.2,.08,s*.19,.92,.3,body);rb(v,.26,.24,.62,.09,s*.27,1.13,.0,body)}rb(v,.7,.5,.16,.07,0,.93,-.58,body);rb(c,.72,.07,.24,.03,0,.82,.31,body);rb(dk,.12,.1,.05,.02,0,.82,.44,body)}
/* mar com morro puxado pela colher: altura A/raiz(r2+b2), como na conta (energia igual na superficie) */
const SX=1.15,SZ=-4.5,LV=-2.2,BB=1.2;
const Ma=mk('mar'),agM=new T.ShaderMaterial({transparent:true,uniforms:{t:{value:0},h:{value:4.3},lv:{value:LV},sp:{value:V(SX,2.6,SZ)},gl:{value:1},wv:{value:1},rg:{value:V(0,0,0)}},vertexShader:`varying vec3 w;uniform float t,h,lv,wv;uniform vec3 rg;
float H(vec2 p){float r=length(p-vec2(${SX},${SZ}));float a=.05*sin(p.x*1.5+t*2.2)+.045*sin(p.y*2.1-t*1.9+p.x*.6)+.028*sin(p.x*3.7-p.y*2.9+t*3.1);return lv+a*wv+h*${BB}/sqrt(r*r+${(BB*BB).toFixed(3)})+rg.x*exp(-pow((r-rg.y)/.7,2.));}
void main(){vec4 q=modelMatrix*vec4(position,1.);q.y=H(q.xz);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}`,fragmentShader:`varying vec3 w;uniform float t,h,lv,gl,wv;uniform vec3 sp,rg;
float H(vec2 p){float r=length(p-vec2(${SX},${SZ}));float a=.05*sin(p.x*1.5+t*2.2)+.045*sin(p.y*2.1-t*1.9+p.x*.6)+.028*sin(p.x*3.7-p.y*2.9+t*3.1);return lv+a*wv+h*${BB}/sqrt(r*r+${(BB*BB).toFixed(3)})+rg.x*exp(-pow((r-rg.y)/.7,2.))+.012*sin(p.x*9.+p.y*5.+t*4.)+.01*sin(p.x*-6.+p.y*11.-t*5.);}
void main(){vec2 p=w.xz;float e=.03;float a=H(p);vec3 n=normalize(vec3(a-H(p+vec2(e,0.)),e,a-H(p+vec2(0.,e))));vec3 v=normalize(cameraPosition-w);vec3 l=normalize(vec3(-.45,.75,.5));float d=length(w-cameraPosition),r=length(p-vec2(${SX},${SZ}));
float di=.55+.5*max(0.,dot(n,l));float fr=pow(1.-max(0.,dot(n,v)),3.);float up=clamp((w.y-lv)/5.,0.,1.);
vec3 c=mix(vec3(.005,.16,.36),vec3(.01,.42,.55),up*1.1)*di*1.35;c=mix(c,vec3(.45,.75,.95),fr*.5);c+=vec3(1.)*pow(max(0.,dot(reflect(-l,n),v)),60.)*.8;
float an=atan(p.y-(${SZ}),p.x-(${SX}));float k=smoothstep(.62,1.,sin(an*13.+sin(r*2.6+t*3.)*1.2)*.5+.5)*smoothstep(.35,.95,sin(w.y*5.-t*7.+an*3.)*.5+.5);c=mix(c,vec3(.85,.98,1.),k*.55*smoothstep(.12,.45,up)*smoothstep(3.6,1.2,r));
float fo=smoothstep(.93,1.,sin(p.x*2.2+sin(p.y*1.7+t)*2.)*.5+.5)*smoothstep(.0,.1,a-lv-h*${BB}/sqrt(r*r+${(BB*BB).toFixed(3)}));c=mix(c,vec3(1.),fo*.5*(1.-smoothstep(10.,30.,d)));c=mix(c,vec3(1.),smoothstep(.15,.8,rg.x)*exp(-pow((r-rg.y)/.35,2.))*.7);
vec3 q=sp-cameraPosition;float m=length(q-(-v)*dot(q,-v));float g=exp(-m*m/.75)*gl;c+=vec3(.12,.5,.95)*g*.75;
c=mix(c,vec3(.55,.82,.96),smoothstep(25.,120.,d)*.85);gl_FragColor=vec4(c,mix(.96,.5,g*step(0.,dot(q,-v))));
#include <colorspace_fragment>
}`});
{const g=new T.RingGeometry(.0001,1,150,130),a=g.attributes.position;for(let i=0;i<a.count;i++){const x=a.getX(i),y=a.getY(i),r=Math.hypot(x,y),k=r>0?170*Math.pow(r,2.6)/r:0;a.setXYZ(i,x*k,0,y*k)}const id=g.index.array;for(let i=0;i<id.length;i+=3){const q=id[i];id[i]=id[i+1];id[i+1]=q}var AG=new T.Mesh(g,agM);agM.side=2;AG.position.set(SX,0,SZ);AG.frustumCulled=false;AG.renderOrder=3;Ma.add(AG)}
/* nuvens */
{const m=bas(0xffffff,{fog:false});[[-16,17,-90,6],[13,22,-95,7],[24,13,-100,5],[-30,12,-100,5]].forEach(([x,y,z,s],i)=>{for(let k=0;k<5;k++)el(m,x+(k-2)*s*.55,y+(h2(i,k)-.3)*s*.25,z,s*(.4+.25*h2(i,k+4)),s*.26,s*.2,Ma).castShadow=false})}
/* plataforma: tabuas em fileiras; as 3 do fundo se soltam */
const DK=new T.Group();Ma.add(DK);const TBm=[M(0xd9955a,.8),M(0xc98048,.8)],ROW=[...Array(9)].map((_,i)=>{const q=rb(TBm[i%2],3.7,.13,.3,.03,0,-.07,.95-i*.32,DK);for(const s of[-1,1])el(met,s*1.6,.0,.95-i*.32,.03,.02,.03,DK).userData.i=i;return q});
{const b=M(0x8a5530,.85);for(const s of[-1,1]){rb(b,.16,.2,1.95,.03,s*1.45,-.24,.12,DK);for(const z of[.8,-.45]){const f=cy(M(0xff5a3a,.5),DK);f.scale.set(.27,.6,.27);f.position.set(s*1.45,-.62,z);const w=cy(whi,DK);w.scale.set(.275,.16,.275);w.position.set(s*1.45,-.6,z)}}}
/* cadeira listrada de dobrar, balde */
const lsT=canv(256,256,g=>{for(let i=0;i<8;i++){g.fillStyle=i%2?'#ffffff':'#ff3d6a';g.fillRect(i*32,0,32,256)}});
const CD=new T.Group();S.add(CD);{const w=M(0xf5d08a,.6),f=new T.MeshStandardMaterial({map:lsT,roughness:.8,side:2});for(const s of[-1,1]){link(cy(w,CD),V(s*.42,0,.42),V(s*.42,1.25,-.32),.035);link(cy(w,CD),V(s*.42,0,-.4),V(s*.42,.62,.44),.035);link(cy(w,CD),V(s*.42,.6,.42),V(s*.42,.62,-.02),.03)}link(cy(w,CD),V(-.42,1.25,-.32),V(.42,1.25,-.32),.035);link(cy(w,CD),V(-.42,.62,.44),V(.42,.62,.44),.035);const g=new T.PlaneGeometry(.78,1,1,16),a=g.attributes.position;for(let i=0;i<a.count;i++){const v=.5-a.getY(i),z=mix(.44,-.32,1-v),y=mix(1.24,.6,v)-.42*Math.sin(v*3.14);a.setXYZ(i,a.getX(i),y,z)}g.computeVertexNormals();const q=new T.Mesh(g,f);q.castShadow=true;CD.add(q)}
const BL=new T.Group();S.add(BL);{const m=new T.MeshStandardMaterial({color:0x2ad06a,roughness:.4,side:2}),q=new T.Mesh(new T.CylinderGeometry(.24,.17,.42,28,1,true),m);q.castShadow=true;BL.add(q);const b=cy(m,BL);b.scale.set(.17,.02,.17);b.position.y=-.2;const r=new T.Mesh(new T.TorusGeometry(.24,.022,8,30),whi);r.rotation.x=1.57;r.position.y=.21;BL.add(r);const h=new T.Mesh(new T.TorusGeometry(.23,.014,8,24,3.14),met);h.position.y=.21;BL.add(h)}
/* vara */
const VA=new T.Mesh(new T.BufferGeometry(),M(0xf0c23a,.45));VA.castShadow=true;VA.frustumCulled=false;S.add(VA);const vara=pts=>{VA.visible=true;VA.geometry.dispose();VA.geometry=new T.TubeGeometry(new T.CatmullRomCurve3(pts),40,.034,10)};
/* peixes assustados */
const FI=[0xff9a2a,0xff5aa0,0xffd23d,0x7ae05a,0xff6a4a].map((c,i)=>{const g=new T.Group();S.add(g);const m=M(c,.45);el(m,0,0,0,.24,.15,.1,g);const t=new T.Mesh(new T.ConeGeometry(.13,.2,4),m);t.rotation.z=-1.57;t.position.x=-.28;t.scale.z=.35;g.add(t);el(M(0xffffff,.7),.0,-.05,0,.16,.09,.085,g);for(const s of[-1,1]){el(ew,.13,.05,s*.07,.065,.07,.045,g);el(pu,.15,.05,s*.105,.032,.036,.016,g)}el(bas(0x4a1018),.225,-.03,0,.022,.035,.03,g);g.userData.t=t;return g});
/* gotas */
const GO=new T.InstancedMesh(new T.SphereGeometry(1,12,8),new T.MeshStandardMaterial({color:0x9fe0ff,roughness:.08,emissive:0x1a6aa0,emissiveIntensity:.45}),110);GO.frustumCulled=false;S.add(GO);const zG=()=>{for(let j=0;j<110;j++)sety(GO,j,0,-99,0,.0001,.0001,.0001)};
const POC=[0,1].map(()=>{const q=new T.Mesh(new T.CircleGeometry(1,40),new T.MeshStandardMaterial({color:0x6ab8e0,roughness:.05,transparent:true,opacity:.6}));q.rotation.x=-1.57;S.add(q);return q});
/* tigela de sopa */
const TG=new T.Group();S.add(TG);{const q=new T.Mesh(new T.SphereGeometry(.3,30,16,0,6.283,1.57,1.57),new T.MeshStandardMaterial({color:0x4a7af0,roughness:.35,side:2}));q.scale.y=.8;q.castShadow=true;TG.add(q);const s=cy(M(0xff8a2a,.3),TG);s.scale.set(.285,.02,.285);s.position.y=-.03;for(let i=0;i<5;i++)el(M([0x5ac83a,0xffe07a][i%2],.6),.15*Math.cos(i*1.4),-.0,.15*Math.sin(i*1.4),.045,.025,.045,TG)}
/* raio da Nina */
const RY=new T.Mesh(CG,new T.MeshBasicMaterial({color:0x4df3ff,transparent:true,opacity:.4,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false}));S.add(RY);RY.renderOrder=6;
/* fundo do mar */
const Fu=mk('fun');gnd(Fu,0xd8c48a,.8,0,17);rocks(Fu,0x5a7a8a,8,31);{const cs=[0xff5a8a,0xff9a3a,0xb06af0,0xffd84a];for(let i=0;i<14;i++){const x=(i%2?1:-1)*(.75+h2(i,3)*2.2),z=-.4-h2(i,5)*4,m=M(cs[i%4],.7);for(let k=0;k<4;k++){const a=(k-1.5)*.35;link(cy(m,Fu),V(x,0,z),V(x+Math.sin(a)*.55,.5+.25*h2(i,k),z+.1*k-.15),.055);el(m,x+Math.sin(a)*.55,.5+.25*h2(i,k),z+.1*k-.15,.09,.09,.09,Fu)}}for(let i=0;i<4;i++){const q=new T.Mesh(new T.PlaneGeometry(.8,12),bas(0x9fe8ff,{transparent:true,opacity:.1,blending:T.AdditiveBlending,depthWrite:false,side:2}));q.position.set(-2+i*1.4,5,-3-i*.4);q.rotation.z=.25;Fu.add(q)}}
/* fundo liso das explicacoes */
const Do=mk('dois');{const f=new T.Mesh(new T.CircleGeometry(14,50),M(0xffffff,.9));f.rotation.x=-1.5708;f.receiveShadow=true;Do.add(f);Do.userData.f=f}
const BR=[0x3a8af0,0xff5a3a].map((c,i)=>{const q=rb(M(c,.45),1,1,1,.04,0,0,0,Do);q.castShadow=true;return q});
const SE=[...Array(6)].map((_,i)=>{const g=new T.Group();Do.add(g);const m=M(0xffffff,.4,{emissive:0x9fc0ff,emissiveIntensity:.3});link(cy(m,g),V(0,.55,0),V(0,.2,0),.06);const c=new T.Mesh(new T.ConeGeometry(.16,.26,18),m);c.rotation.x=3.1416;c.position.y=.1;c.castShadow=true;g.add(c);return g});
const NU=new T.Group();Do.add(NU);{const b=el(M(0xb8c0d8,.4),0,0,0,.72,.72,.72,NU);NU.userData.f=face(NU,.72)}
const sinal=(c,s,r)=>{const g=new T.Group();Do.add(g);el(M(c,.35),0,0,0,r,r,r,g);rb(whi,r*.95,r*.24,.05,.02,0,0,r*1.0,g);if(s)rb(whi,r*.24,r*.95,.05,.02,0,0,r*1.0,g);return g};
const PO=sinal(0xf0324a,1,.55),EL=sinal(0x2a8af0,0,.3);
const RGm=new T.Group();Ma.add(RGm);{const m=canv(64,512,g=>{g.fillStyle='#ffffff';g.fillRect(0,0,64,512);for(let i=0;i<=20;i++){g.fillStyle=i%2?'#ff3d5a':'#ffffff';g.fillRect(0,i*25.6,64,25.6)}});const q=new T.Mesh(new T.BoxGeometry(.13,1.6,.05),new T.MeshStandardMaterial({map:m,roughness:.6}));RGm.add(q)}
const st=L.map((l,i)=>i?l.t-.12:0);st.push(D.frames/D.fps);const at=k=>st[L.findIndex(l=>l.k==k)];
const TC=at('cai')+.12,TP=at('pega'),TE_=at('escolha'),TV=at('volta')-.55,TS=at('sobe')+.75,TF=at('fim');
/* altura da colher e do morro pelo tempo total */
const colh=t=>{if(t<TC)return 2.2+.04*Math.sin(t*2);if(t<TP)return 2.2-5.2*(t-TC)**2;if(t<TS)return 2.15+.05*Math.sin(t*1.6);return 2.15+4.2*(t-TS)**2};
const morro=t=>{if(t<TC)return mix(4.1,5.35,cl(t/3.6))+.5*cl((t-3.6)/6);if(t<TP)return Math.max(1.2,5.85-5.0*ss(.25,1.3,t-TC));if(t<TS)return 5.0+.08*Math.sin(t*1.3);return 5.0*(1-ss(.1,1.15,t-TS))};
const anel=t=>t>TC+.75&&t<TP?[1.1*Math.exp(-(t-TC-.75)*.8),(t-TC-.75)*3.2]:t>TS+.5?[1.0*Math.exp(-(t-TS-.5)*1.1),(t-TS-.5)*3.4]:[0,0];
const nivel=(x,z,t)=>LV+morro(t)*BB/Math.sqrt((x-SX)**2+(z-SZ)**2+BB*BB);
/* objetos soltos: presos ao caminho deque -> morro -> deque, pelo tempo total */
const voo=(t,t0,d,A,B)=>{const v=cl((t-t0)/d),k=v*v*(3-2*v)*.4+v*v*.6;return[A.clone().lerp(B,k).add(V(0,Math.sin(v*3.1416)*.9,0)),v]};
const orb=(j,t)=>{const a=t*.5+j*1.57,y=colh(t<TP?Math.min(t,TC+1):t);return V(SX+.95*Math.cos(a),y-1.0-.35*(j%2)+.1*Math.sin(t*1.4+j),SZ+.55*Math.sin(a)+.25)};
const DEF={
abre:{s:'mar',c:[.35,2.2,11.2,.25,1.3,-1],d:[.35,2.15,10.7,.3,1.32,-1],p:'vara',x:'shock'},
segura:{s:'mar',c:[.3,2.15,10.6,.28,1.32,-1],d:[.25,2.1,10.2,.25,1.35,-1],p:'vara',x:'worry',N:[-1.0,2.72,.3,.42]},
balde:{s:'mar',c:[.1,2.3,10.4,.22,1.42,-1],d:[.3,2.3,10.6,.32,1.45,-1],p:'vara',x:'shock'},
tabua:{s:'mar',c:[.45,3.6,11.2,.15,1.05,-1.2],d:[.6,3.8,11.2,.2,1.05,-1.2],p:'vara',x:'shock'},
cai:{s:'mar',c:[.1,2.8,11.8,.15,.95,-1.4],d:[.1,2.7,11.4,.15,.8,-1.4],p:'solta',x:'shock'},
pega:{s:'fun',c:[-.2,2.0,8.6,.0,1.85,0],d:[.1,1.9,7.9,.0,1.8,0],N:[-.95,2.85,.3,.44]},
escolha:{s:'mar',c:[-.1,2.0,9.2,.05,1.45,-1],d:[-.05,1.95,8.8,.0,1.45,-1],p:'quer',x:'happy'},
mar:{s:'mar',c:[-.25,1.9,7.9,-.15,1.4,-1],d:[-.25,1.9,7.6,-.15,1.4,-1],p:'solta',x:'happy'},
areia:{s:'mar',c:[0,2.0,8.6,.12,1.5,-1],d:[0,2.0,8.3,.12,1.5,-1],p:'idle',x:'flat',N:[.72,1.3,.8,.5]},
como:{s:'mar',c:[.1,2.3,9.8,.32,1.7,-1],d:[.2,2.3,9.3,.38,1.75,-1],p:'pensa',x:'worry'},
pesa:{s:'dois',c:[-.1,1.9,7.6,0,1.7,0],d:[.15,1.85,6.9,0,1.75,0],N:[-.85,2.85,.2,.4]},
um:{s:'dois',c:[-.2,1.7,9.6,0,1.6,0],d:[.1,1.7,9.3,0,1.6,0],N:[-.72,2.75,.2,.55]},
volta:{s:'mar',c:[.35,2.6,10.4,.2,1.25,-1],d:[.3,2.4,9.8,.2,1.2,-1],p:'olha',x:'shock'},
campo:{s:'mar',c:[.9,3.1,6.3,.85,1.9,-4],d:[.95,3.0,5.6,.9,2.0,-4],N:[-.35,3.35,-3.2,.48]},
mundo:{s:'mar',c:[-.35,1.9,8.2,-.25,1.45,-1],d:[-.4,1.9,7.6,-.3,1.45,-1],p:'solta',x:'shock'},
nada:{s:'mar',c:[17,-1.25,42,3.2,.3,-4],d:[16.6,-1.3,41.2,3.2,.4,-4],p:'idle',x:'flat',N:[0,0,0,.42]},
desliga:{s:'mar',c:[.0,2.1,9.0,.1,1.55,-1],d:[.05,2.1,8.6,.15,1.55,-1],p:'olha',x:'smug'},
explode:{s:'dois',c:[-.1,1.9,8.8,0,1.8,0],d:[.1,1.85,8.4,0,1.8,0]},
neutron:{s:'dois',c:[-.1,1.9,8.4,0,1.75,0],d:[.1,1.85,8.0,0,1.75,0],N:[-.9,2.95,.2,.38]},
sopa:{s:'mar',c:[-.35,1.9,7.8,-.3,1.4,-1],d:[-.4,1.85,7.3,-.35,1.4,-1],p:'tigela',x:'shock'},
sobe:{s:'mar',c:[.35,2.8,11.4,.3,1.35,-1.4],d:[.35,2.6,11.0,.3,1.2,-1.4],p:'olha',x:'happy',N:[-1.05,2.8,.2,.42]},
fim:{s:'mar',c:[.1,2.1,9.4,.1,1.35,-.6],d:[.1,2.0,8.8,.08,1.3,-.6],p:'voce',x:'happy'}};
const SH=L.map(l=>({k:l.k,...DEF[l.k]}));
const FC={pesa:[0x3a2aa8,0xb8b0ff,0x8478e0],um:[0x12a06a,0xd0ffe4,0x58cf98],explode:[0xe0523a,0xffe0b8,0xf59a62],neutron:[0x1f8ac8,0xd0f2ff,0x62bce4]};
window.draw=(f,cover)=>{const t=f/D.fps;let i=0;while(i<SH.length-1&&t>=st[i+1])i++;const s=SH[i],a=t-st[i],du=st[i+1]-st[i];
 const u=cl(a/du),k=s.k,sc=s.s,env=(D.env[f]||0)*.6+(D.env[f+1]||0)*.4,e=u*(1.6-.6*u),is=(...l)=>l.includes(k),mr=sc=='mar';
 for(const n in sets)sets[n].visible=n==sc;const wz=L[i].w!='n',on=t>=L[i].t-.03&&t<L[i].t+L[i].d,talkZ=wz&&on,talkN=!wz&&on;
 for(const q of[...FL_,...FM,duck,EA,AT,PT,IS,LAN,CO,GR,CPO,CD,BL,VA,...FI,GO,...POC,TG,RY,...BR,...SE,NU,PO,EL,RGm])q.visible=false;FOG.intensity=0;scf.visible=false;HG.visible=true;lamp.intensity=.25;zG();
 Z.visible=!!s.p;N.visible=!!s.N&&!cover;Z.scale.setScalar(1);let x=E_[s.x||'flat'],p=P[s.p||'idle'],shk=0,lk=[0,.05];
 const cp=s.c.map((v,j)=>mix(v,s.d[j],e)),po=V(cp[0],cp[1],cp[2]),lo=V(cp[3],cp[4],cp[5]);if(i&&!is('segura','cai'))po.lerp(lo,.03*Math.exp(-a*7));
 if(N.visible){N.position.set(...s.N.slice(0,3));N.scale.setScalar(s.N[3])}
 let ZX=-.55,zr=0,zrx=0,zy=0;const drop=(j,X,Y,Zz,r)=>sety(GO,j,X,Y,Zz,r*.85,r*1.15,r*.85);
 const YC=colh(t);
 const bolha_=(X,Y,Zz,sc_,g=1)=>{CO.visible=GR.visible=CPO.visible=true;CO.position.set(X,Y,Zz);CO.rotation.set(0,0,.1*Math.sin(t*1.7));CO.scale.setScalar(sc_);GR.position.set(X,Y+.02*sc_,Zz+.12*sc_);GR.scale.setScalar(.125*sc_*g);GR.rotation.set(0,.1*Math.sin(t*2),0);CPO.position.set(X,Y+.1*sc_,Zz);CPO.scale.setScalar(.62*sc_);CPO.material.uniforms.t.value=t;CPO.material.uniforms.k.value=1};
 if(mr){agM.uniforms.t.value=t;agM.uniforms.h.value=morro(t);const[r1,r2]=anel(t);agM.uniforms.rg.value.set(r1,r2,0);agM.uniforms.sp.value.set(SX,YC,SZ);agM.uniforms.gl.value=t>TS+1.2?0:1;agM.uniforms.wv.value=k=='nada'?.3:1;
  if(t<TP||(t>=TE_&&t<TS+1.6))bolha_(SX,YC,SZ,1.3);
  /* tabuas do fundo: 8, 7 e 6 */
  ROW.forEach((q,j)=>{const z0=.95-j*.32,t0=at('tabua')-.15+(8-j)*.42;q.visible=true;if(j<6||t<t0){const w=j>5?ss(t0-1.6,t0,t):0;q.position.set(0,-.07+.05*w*Math.abs(Math.sin(t*17+j)),z0);q.rotation.set(-.12*w*Math.abs(Math.sin(t*17+j)),0,0);q.scale.setScalar(1)}else{const[v,g]=voo(t,t0,1.0,V(0,-.07,z0),V(SX-.2+(j-7)*.5,Math.min(YC,2.6)-1.35,SZ+.2));if(g>=1){const b=t>TP;q.position.copy(V(SX+(j-7)*.75,nivel(SX+(j-7)*.75,SZ+2.1,t)+.02+(b?0:0),SZ+2.1+.2*(j%2)));q.rotation.set(.75,.5*(j-7)+.1*Math.sin(t*1.3+j),.1*Math.sin(t+j));q.scale.set(.5,1,1)}else{q.position.copy(v);q.rotation.set(-g*3,g*1.2,g*(j-6.5)*2);q.scale.set(1-.5*g,1,1)}}});
  DK.children.forEach(q=>{if(q.userData.i!==undefined){const w=q.userData.i;q.visible=w<6||t<at('tabua')-.15+(8-w)*.42-.9}});
  /* balde: escorrega, voa, fica no morro, volta */
  const tb=3.7,B0=V(-1.15,.22,.35);BL.visible=true;{if(t<tb){const w=ss(2.6,tb,t);BL.position.set(-1.15+.1*w,.22,.45-.4*w);BL.rotation.set(-.25*w*Math.abs(Math.sin(t*14)),0,.1*Math.sin(t*14)*w)}else if(t<TV){const[v,g]=voo(t,tb,2.3,V(-1.05,.22,.05),orb(0,t));BL.position.copy(v);if(t<tb+2.3)BL.position.y+=1.5*Math.sin(g*3.1416);BL.rotation.set(-g*5+t*.0,t*.4,g*4)}else{const v=ss(TV+.15,TV+1.0,t);BL.position.lerpVectors(orb(0,t),V(-1.18,.22,.5),v);BL.position.y+=1.7*Math.sin(v*3.1416);BL.rotation.set(-5*(1-v),0,4*(1-v))}}
  /* cadeira */
  const tc=at('tabua')+1.0,C0=V(.95,0,-.55);CD.visible=true;CD.scale.setScalar(1);{if(t<tc){const w=ss(tc-1.3,tc,t);CD.position.set(.95,.05*w*Math.abs(Math.sin(t*15)),-.55-.25*w);CD.rotation.set(-.18*w*Math.abs(Math.sin(t*15)),-.35,.04*w*Math.sin(t*15))}else if(t<TV){const[v,g]=voo(t,tc,1.15,V(.95,0,-.8),orb(2,t));CD.position.copy(v);CD.rotation.set(-g*2.6+.3*Math.sin(t*.8)*g,-.35+g*.8,g*.9);CD.scale.setScalar(1-.25*g)}else{const v=ss(TV,TV+.85,t);CD.position.lerpVectors(orb(2,t),V(.95,0,-.2),v);CD.position.y+=1.5*Math.sin(v*3.1416)+(v>=1?.08*Math.abs(Math.sin((t-TV-.85)*9))*Math.exp(-(t-TV-.85)*5):0);CD.rotation.set(-2.6*(1-v),-.35+.8*(1-v),.9*(1-v));CD.scale.setScalar(.75+.25*v)}}
  if(t>TV+.8){POC.forEach((q,j)=>{q.visible=true;q.position.set(j?-1.18:.95,.004+j*.002,j?.5:-.1);const g=ss(TV+.8,TV+4,t);q.scale.setScalar((j?.34:.62)*(.4+.6*g))});}
  GO.visible=true;if(t>TV+.5)for(let j=0;j<26;j++){const c=j<18,v=(h2(j,1)+t*1.1)%1,X=c?.95+(h2(j,2)-.5)*.85:-1.18+(h2(j,2)-.5)*.45,Z0=c?-.2+(h2(j,3)-.5)*.6:.5+(h2(j,3)-.5)*.3,y0=c?.35+.75*h2(j,4):.4;if(t<TV+.95){drop(j,CD.position.x+(h2(j,2)-.5),CD.position.y+h2(j,4)-.5*v,CD.position.z,.035)}else drop(j,X,y0*(1-v*v),Z0,.03*(1-.4*v))}
  /* agua voando para a bolha */
  if(t<TC)for(let j=26;j<70;j++){const v=(h2(j,1)+t*(.5+.4*h2(j,2)))%1,an=h2(j,3)*6.283,r=mix(2.6,.55,v);const X=SX+Math.cos(an)*r,Zz=SZ+Math.abs(Math.sin(an))*r*.8+.3;drop(j,X,nivel(X,Zz,t)+.12+.55*Math.sin(v*3.14)*h2(j,5),Zz,.025+.045*h2(j,6)**2)}
  if(r1>.05)for(let j=70;j<110;j++){const v=(t-(t>TS?TS+.5:TC+.75))*1.1,an=h2(j,3)*6.283,r=v*(1.2+1.8*h2(j,4));drop(j,SX+Math.cos(an)*r,LV+1+(t<TP?1.2:0)+v*(3.2+2*h2(j,5))-3.6*v*v,SZ+Math.sin(an)*r,.05+.07*h2(j,6))}
  /* peixes na beira do morro; quando ele desce, voltam a nadar */
  FI.forEach((q,j)=>{q.visible=true;const an=.35+j*.56+.16*Math.sin(t*.9+j*2),r=2.15+.35*(j%2)+.1*Math.sin(t*1.7+j),X=SX+Math.cos(an)*r*(j<2?1:1),Zz=SZ+Math.sin(an)*r;const y=nivel(X,Zz,t);q.position.set(X,y+.1+(t>TS+.5?.5*Math.max(0,Math.sin(t*4+j*1.7)):.05*Math.sin(t*7+j)),Zz);const sd=X>SX?1:-1;q.rotation.set(0,sd>0?-.35:3.14+.35,.35+.15*Math.sin(t*9+j));q.scale.setScalar(1.25);q.userData.t.rotation.y=.6*Math.sin(t*18+j)});
  /* um peixe no balde, no fim */
  if(t>TV+1.05){const q=FI[4];q.position.set(-1.18,.5+.13*Math.max(0,Math.sin(t*2.6)),.5);q.rotation.set(0,-.4,1.0+.15*Math.sin(t*8));q.scale.setScalar(.95)}
  /* Ze e vara */
  if(t<TC){const w=.05*Math.sin(t*15);const pull=ss(0,9.4,t);ZX=-.6+.14*pull;zr=-.1-.07*pull+.015*Math.sin(t*13);zrx=-.05*pull;p=p.map((v,j)=>j==1||j==3?[v[0]+w*.4,v[1]+w,v[2]]:v);shk=.006}
  else ZX=t<TP?-.46:-.6;
  Z.position.set(ZX,zy,0);Z.rotation.set(zrx,mr&&t<TC?.12:0,zr);
  if(t<TC){Z.updateMatrixWorld(true);const A=Z.localToWorld(V(-.3,.72,.72)),B=Z.localToWorld(V(-.02,.92,.68)),C_=Z.localToWorld(V(.56,1.24,.52)),E1=V(SX,YC+1.3,SZ);const w=.06*Math.sin(t*15);vara([A,B,C_,V(.52,2.75+w,-.35),V(.72,3.75+w,-1.5),V(.95,4.1+w*.5,-3.0),E1])}
  else if(t<TP){const v=t-TC;const E1=V(SX,YC+1.3,SZ);vara([E1.clone().add(V(-.8,2.0-1.0*v,3.4-2*cl(v))),E1.clone().add(V(-.2,1.5,1.8)),E1.clone().add(V(0,.7,.6)),E1])}
  else if(t<TS+1.6){const E1=V(SX,YC+1.3,SZ);vara([E1,E1.clone().add(V(.1,.5,0)),E1.clone().add(V(.5,1.3,.1)),E1.clone().add(V(1.2,1.9,.2))])}
  if(k=='abre')lk=[.55,-.05];if(k=='segura')lk=[.5+.1*Math.sin(t*4),.1];if(k=='balde'){lk=[mix(-.3,.8,ss(0,.7,a)),.55]}if(k=='tabua'){lk=[.7,-.35+.5*ss(1.2,2,a)]}
  if(k=='cai'){const v=t-TC;lk=[.65,-.55];if(v>0){zy=.0;Z.position.y=.22*Math.max(0,Math.sin(Math.min(1,v/.4)*3.14));Z.rotation.z=.12*Math.exp(-v*2)*Math.sin(v*9);shk=v>.75&&v<1.1?.02:0}else p=P.vara}
  if(k=='escolha')lk=a<1?[.4,.1]:[0,.05];if(k=='mar'){const j_=Math.abs(Math.sin(a*6));Z.position.y=.16*j_;lk=[.05,.05]}if(k=='areia')lk=[.7,.25];if(k=='como'){lk=[.75,.35];const w=.03*Math.sin(t*6);p=p.map((v,j)=>j==3?[v[0]+w,v[1],v[2]]:v)}
  if(k=='volta'){lk=[.7,mix(.7,-.45,ss(0,.6,a))];x=a<1?E_.shock:E_.worry}if(k=='mundo'){lk=[.4*Math.sin(t*5),.1]}
  if(k=='desliga'){lk=a<1?[.75,.4]:[.1,.05]}if(k=='sopa'){lk=a<.8?[.1,-.75]:[0,.05];shk=.0;TG.visible=true}
  if(k=='sobe'){lk=[.6,cl(.3+.7*ss(.6,1.4,a)-1.2*ss(1.6,2.2,a),-1,1)]}if(k=='fim')lk=a<1.2?[.6,-.4]:[0,.05];
  if(k=='fim'){const g=ss(1.5,1.78,a),A_=P.olha.map((v,j)=>j==3?[.95,1.0,.1]:v);p=p.map((q,j)=>Array.isArray(q)?q.map((v,m)=>mix(A_[j][m],v,g)):g>.5?q:A_[j])}
  if(k=='campo')CD.visible=BL.visible=POC[0].visible=POC[1].visible=false;if(k=='campo'||k=='sobe'&&t<TS+1.1){RY.visible=true;link(RY,N.position.clone(),V(SX,YC+.1,SZ),.09+.02*Math.sin(t*20))}
  if(k=='nada'){const F=lo.clone().sub(po).normalize(),Rr=V(-F.z,0,F.x).normalize(),g=V(...[0,0,0]).copy(po).addScaledVector(F,9.0);const wl=LV+.0+morro(t)*BB/50;po.y+=0;RGm.visible=true;RGm.position.copy(g).addScaledVector(Rr,.8);const sobe_=ss(.7,1.6,a);RGm.position.y=wl+.5;RGm.lookAt(po.x,RGm.position.y,po.z);N.position.copy(g).addScaledVector(Rr,.78);N.position.y=.55;duck.visible=true;duck.position.copy(po).addScaledVector(F,13).addScaledVector(Rr,-1.55);duck.position.y=LV+.18+.03*Math.sin(t*3);duck.rotation.set(0,1.2,.1*Math.sin(t*2));duck.scale.setScalar(1.1);s._=[RGm.position.clone(),wl,sobe_]}
  if(TG.visible){Z.updateMatrixWorld(true);TG.position.copy(Z.localToWorld(V(0,.98,.72)));TG.rotation.set(.25,0,.05*Math.sin(t*9))}
 }
 if(k=='pega'){const v=ss(0,.75,a),Y=mix(5.6,1.75,1-(1-v)**2)+.05*Math.sin(t*3);bolha_(.15,Y,0,1.15);RY.visible=a>.45;if(RY.visible)link(RY,N.position.clone().add(V(.1,-.1,0)),V(.15,Y+.1,0),.1+.025*Math.sin(t*20));CD.visible=BL.visible=true;CD.scale.setScalar(.8);CD.position.set(1.05,Y+.75,-1.2);CD.rotation.set(.5*Math.sin(t),.5,.7);BL.position.set(-.95,Y-.35+.1*Math.sin(t*2),-.7);BL.rotation.set(.4,0,2.2);
  FI.forEach((q,j)=>{q.visible=true;const sd=j%2?1:-1;q.position.set(sd*(1.05+.25*j*.5),.75+j*.42+.06*Math.sin(t*3+j),-.9-.4*j);q.rotation.set(0,sd>0?3.14+.4:-.4,.12*Math.sin(t*5+j));q.scale.setScalar(1.25);q.userData.t.rotation.y=.6*Math.sin(t*16+j)});
  GO.visible=true;for(let j=0;j<60;j++){const v_=(h2(j,1)+t*.45)%1;drop(j,(h2(j,2)-.5)*3+.06*Math.sin(t*4+j),mix(.2,4.6,v_),-1.2+h2(j,3)*1.6-.6,.02+.05*h2(j,4)**2)}vara([V(.15,Y+1.25,0),V(.2,Y+1.9,-.1),V(.6,Y+2.7,-.3),V(1.3,Y+3.3,-.5)])}
 if(k=='pesa'){bolha_(.1,1.45+.05*Math.sin(t*2),0,1.75,1.25+.12*Math.sin(t*5));GO.visible=true;for(let j=0;j<90;j++){const v=(h2(j,1)+a*(.28+.2*h2(j,2)))%1,an=h2(j,3)*6.283+v*5,r=mix(2.9,1.15,v);drop(j,.1+Math.cos(an)*r,1.6+Math.sin(an)*r*.95,-.4+.8*h2(j,4),(.03+.06*h2(j,5)**2)*Math.min(1,(1-v)*6)*Math.min(1,v*6))}}
 if(k=='um'){const g=ss(.35,1.5,a),h1=.3,h2_=.3*mix(1,6.8,g);BR[0].visible=BR[1].visible=true;BR[0].scale.set(.8,h1,.8);BR[0].position.set(-.75,h1/2,0);BR[1].scale.set(.8,h2_,.8);BR[1].position.set(.75,h2_/2,0);terra(-.75,h1+.52,0,.48,t*.6,.3);bolha_(.75,h2_+.5+.03*Math.sin(t*3),0,.72);s._=[h1,h2_]}
 if(k=='explode'){const te=du*.58,g=ss(te,te+1.1,a),bm=ss(te+1.05,te+1.35,a);GR.visible=true;const w=a>te?.06*Math.sin(t*40)*(1-bm):.015*Math.sin(t*8);const R_=.62*(1+1.25*g)*(1+w)*(1-bm);GR.position.set(0,1.75,0);GR.scale.setScalar(Math.max(.001,R_));GR.rotation.set(0,.1*Math.sin(t*2),0);SE.forEach((q,j)=>{const an=j*1.0472+.52,out=a>te?6*(a-te)**2:0,r=.78+.09*Math.sin(t*9)+out;q.visible=out<4;q.position.set(Math.cos(an)*r,1.75+Math.sin(an)*r,.25);q.rotation.set(0,0,an-1.5708)});if(bm>0){PT.visible=true;for(let j=0;j<64;j++){const v=a-te-1.05,an=h2(j,1)*6.283,z=h2(j,2)*2-1,q=Math.sqrt(1-z*z),r=.7+v*(2+3*h2(j,3));sety(PT,j,Math.cos(an)*q*r,1.75+Math.sin(an)*q*r,z*r*.6,.12*(1+h2(j,4)));PT.setColorAt(j,new T.Color([0xffffff,0x7ac0ff,0xffe07a,0x3a7aff][j%4]));const s_=.06+.12*h2(j,4);sety(PT,j,Math.cos(an)*q*r,1.75+Math.sin(an)*q*r,z*r*.6,s_,s_,s_)}PT.instanceMatrix.needsUpdate=true;PT.instanceColor.needsUpdate=true}shk=a>te?.012+.03*bm*Math.exp(-(a-te-1.05)*3):0}
 if(k=='neutron'){const tq=du*.44,v=ss(tq,tq+.5,a);NU.visible=a<tq+.08;NU.position.set(0,1.7+.04*Math.sin(t*3),0);const w=ss(tq-.8,tq,a);NU.scale.setScalar(1+.08*w*Math.sin(t*38));NU.rotation.y=.12*Math.sin(t*2);PO.visible=EL.visible=a>=tq+.08;const jn=ss(du*.72,du*.84,a),an=t*3.2;PO.position.set(mix(-.75*v,0,jn),1.6,0);PO.rotation.set(0,0,0);EL.position.set(mix(.8*v,1.15*Math.cos(an),jn),mix(1.6,1.6+.5*Math.sin(an),jn),mix(.1,1.0*Math.sin(an),jn));s._=[tq,v,jn]}
 if(cover){}
 GO.instanceMatrix.needsUpdate=true;
 cam.up.set(0,1,0);po.x+=Math.sin(t*61)*shk+Math.sin(t*.9)*.03;po.y+=Math.cos(t*53)*shk+Math.sin(t*.7)*.02;cam.position.copy(po);cam.lookAt(lo);cam.updateMatrixWorld();sky.position.copy(cam.position);
 const c=FC[k]||(sc=='fun'?[0x1a9ad0,0x06406e,0]:[0x2f8ef0,0xcdefff,0]);U.a.value.set(c[0]);U.b.value.set(c[1]);if(sc=='dois')Do.userData.f.material.color.set(c[2]);U.s.value=0;U.n.value=0;U.t.value=t;U.be.value=0;
 key.color.set(sc=='fun'?0xa8e8ff:0xfff2dc);key.intensity=sc=='fun'?1.9:2.6;key.position.set(-2.8,6.5,5.5);key.target.position.set(0,1,mr?-1:0);hemi.color.set(sc=='fun'?0x8ad8ff:0xf4f8ff);hemi.groundColor.set(sc=='fun'?0x2a6a8a:0x8aa0b0);hemi.intensity=1.1;S.environmentIntensity=.35;S.fog=null;rim.color.set(0xa8d0ff);rim.intensity=1;nl.distance=3;
 const en=ss(0,.2,k=='cai'?t-TC:a),pk=i&&SH[i-1].p?SH[i-1].p:null,pp=pk&&SH[i-1].s==sc?P[pk]:p;p=p.map((q,j)=>Array.isArray(q)?q.map((v,m)=>mix(pp[j][m],v,en)):q);
 if(Z.visible){arms(p,t,shk>.015);const b_=Math.sin(t*2.4)*.012;body.scale.set(1-b_*.5,1+b_,1);HD.position.y=1.72+b_*1.5+(talkZ?env*.03:0);
 HD.rotation.set(-lk[1]*.2+(talkZ?Math.sin(t*6)*.025:0),lk[0]*.42+Math.sin(t*1.1)*.03,Math.sin(t*1.7)*.03);
 const jy=Z.position.y;LG.forEach(l=>{l.b.position.set(l.s*(mr&&t<TC?.3:.21),.09-jy*.35,.07);l.b.rotation.x=jy*.8;link(l.a,V(l.s*.18,.56,0),V(l.b.position.x,.15-jy*.3,l.b.position.z-.03),.145)});
 const bl=(t*.37+.13)%1<.045||(t*.61+.4)%1<.03?.1:1;eyes.forEach(([g,q])=>{g.scale.y=x.e*(i==0&&a<.3?1:bl);g.scale.x=mix(1,x.e,.5);q.position.set(lk[0]*.045,cl(lk[1],-1,1)*.045,0)});brows.forEach((q,j)=>{const m=j?1:-1;q.position.y=.215+x.b+(talkZ?env*.012:0);q.rotation.z=Math.PI/2+m*x.r});
 mouth(x.w*(talkZ?1-env*.18:1),x.s,talkZ?.012+env*.12:x==E_.shock?.07:x==E_.happy?.05:0);cheek.forEach(q=>q.visible=false)}
 if(N.visible){nl.intensity=.4;N.position.y+=Math.sin(t*2.3)*.04;N.up.copy(UP);N.lookAt(mix(N.position.x,cam.position.x,.8),cam.position.y,cam.position.z);N.rotateZ(Math.sin(t*1.9)*.07);nb.forEach((q,j)=>{const v=talkN?.02+env*.075*(.5+.5*Math.sin(t*31+j*1.7)):.012;q.scale.set(.02,v,.012)});const q=(t*.43)%1<.04?.15:1;ne.forEach(m=>m.scale.y=.045*q)}else nl.intensity=0;nl.position.set(0,0,.5);
 R.render(S,cam);o.drawImage(R.domElement,0,0,W,H);
 const vg=o.createRadialGradient(W/2,H*.45,H*.3,W/2,H*.5,H*.72);vg.addColorStop(0,'rgba(5,3,25,0)');vg.addColorStop(1,'rgba(5,3,25,.2)');o.fillStyle=vg;o.fillRect(0,0,W,H);
 if(cover){txt(cover[0],W/2,265,`900 ${cover[2]||140}px Poppins`,'#fff',30);txt(cover[1],W/2,440,`900 ${cover[3]||150}px Poppins`,'#ffd23d',32);return}
 if(t<3.4)qbox(t,t<.3?mix(.92,1,ss(0,.3,t)):1-ss(3.2,3.4,t)*.999);
 const op=(kk,sel)=>{opc('MAR','AREIA',kk,sel,'#1a7ae0','#e0922a');if(kk>.9)txt('NA PRAIA?',W/2,412,'800 50px Poppins','#fff',14)};
 if(k=='escolha')op(pop(a-1.35),-1);if(k=='mar')op(1,0);if(k=='areia')op(1,1);
 if(k=='pesa')pill('+ DE 1 BILHÃO DE TONELADAS',250,pop(a-2.4),'#2a1a90',52);
 if(k=='um'){const[h1,h_]=s._;pill('A 1 METRO DA COLHER',235,pop(a-.3),'#0a7a4a',58);lab('TERRA: 1 x',-.75,h1+1.25,0,pop(a-.5)*1.15,'#fff',0);lab('COLHER: 6,8 x',.75,h_*.5-.2,.45,pop(a-1.4)*1.15,'#ffd23d',0)}
 if(k=='nada'){const[q,wl,v]=s._;pill('A 50 METROS DA COLHER',250,pop(a-.4),'#0f5ac0',56);pv.set(q.x,wl+.14,q.z).project(cam);const X=(pv.x+1)*W/2,Y=(1-pv.y)*H/2;pv.set(q.x,wl,q.z).project(cam);const Y0=(1-pv.y)*H/2;if(v>0){o.save();o.globalAlpha=v;o.strokeStyle='#ffd23d';o.lineWidth=8;for(const y of[Y,Y0]){o.beginPath();o.moveTo(X-70,y);o.lineTo(X+70,y);o.stroke()}txt('+14 cm',X-10,Y-60,'900 76px Poppins','#ffd23d',18);o.restore()}}
 if(k=='explode'&&a<du*.56)pill('O APERTO DA ESTRELA',250,pop(a-.9),'#a8301a',58);
 if(k=='neutron'){const[tq,v,jn]=s._;if(a<tq+.1){pill('NÊUTRON SOLTO',250,pop(a-.2),'#1a5a9a',62);const g=cl((a-.4)/(tq-.4));big(`${Math.round(15*g)} min`,420,pop(a-.5),'#ffd23d',110)}else{lab('PRÓTON',PO.position.x,2.2,0,pop(a-tq-.25)*(1-jn)*1.15,'#ff8a9a',0);lab('ELÉTRON',.8,1.98,0,pop(a-tq-.45)*(1-jn)*1.15,'#fff',0);pill('PEÇAS DO HIDROGÊNIO',250,pop(a-du*.74),'#1a5a9a',58)}}
 if(k=='fim'){const f0=du-1.6;if(a>.35&&a<f0-.1)pill('SEGUE O ZÉ',270,pop(a-.4)*(1+.03*Math.sin(t*7)),'#ff3d5a',78);if(a>=f0)op(pop(a-f0),0)}
 captions(i,t)};
window.shots=st;draw(0);window.ready=true;
