/* V35: e se voce tentasse se bronzear em cada planeta */
Object.assign(P,{puxa:[[-.6,.95,.3],[-.35,1.05,.66],[.62,.95,.3],[.5,1.1,.68],0,0],abre:[[-.72,1.05,.05],[-1.0,1.25,.2],[.72,1.05,.05],[1.0,1.25,.2],0,0],frio:[[-.56,.8,.3],[-.16,.98,.56],[.56,.8,.3],[.16,.9,.58],0,0],venta:[[-.66,1.0,.25],[-.82,1.2,.55],[.6,.8,.1],[.6,.5,.25],0,0],pao:[[-.56,.8,.32],[-.17,.84,.62],[.56,.8,.32],[.17,.84,.62],0,0],tubo:[[-.62,.84,.25],[-.52,1.02,.6],[.58,.78,.06],[.55,.5,.24],0,0]});
const tex=(cs,n=8)=>canv(256,64,g=>{for(let i=0;i<n;i++){g.fillStyle=cs[i%cs.length];g.fillRect(i*256/n,0,256/n+1,64)}});
/* cadeira de praia de plastico, presa nas costas do Ze; pernas esticam como queijo */
const plM_=new T.MeshStandardMaterial({color:0xff2f86,roughness:.22}),teM=new T.MeshStandardMaterial({map:tex(['#ffd21f','#ffffff'],10),roughness:.6,side:2});
const CH=new T.Group();S.add(CH);
{const a=new T.Mesh(new T.PlaneGeometry(1.2,1.3,1,8),teM),p=a.geometry.attributes.position;for(let i=0;i<p.count;i++){const v=p.getY(i)/1.3+.5;p.setZ(i,-.1*Math.sin(v*3.14))}a.geometry.computeVertexNormals();a.position.set(0,1.12,-.8);a.rotation.x=-.2;a.castShadow=a.receiveShadow=true;CH.add(a);
 const b=new T.Mesh(new T.PlaneGeometry(1.2,.56),teM);b.rotation.x=-Math.PI/2;b.position.set(0,.4,-.4);b.castShadow=true;CH.add(b);
 for(const s of[-1,1]){link(cy(plM_,CH),V(s*.63,.4,-.68),V(s*.63,1.78,-.95),.05);link(cy(plM_,CH),V(s*.63,.4,-.7),V(s*.63,.4,-.1),.05);el(plM_,s*.63,1.78,-.95,.065,null,null,CH);el(plM_,s*.63,.4,-.1,.06,null,null,CH);el(plM_,s*.63,.4,-.69,.06,null,null,CH)}
 link(cy(plM_,CH),V(-.63,1.78,-.95),V(.63,1.78,-.95),.05);link(cy(plM_,CH),V(-.63,.4,-.1),V(.63,.4,-.1),.045)}
const icM=M(0xe4f7ff,.12,{emissive:0x5a9ac0,emissiveIntensity:.35}),ICE=new T.Group();CH.add(ICE);for(let i=0;i<13;i++){const h=.12+.2*h2(i,3),q=new T.Mesh(new T.ConeGeometry(.045,h,10),icM);q.rotation.x=Math.PI;q.position.set(-.6+i*.1,.36-h/2,i%2?-.1:-.68);ICE.add(q);if(i<9)el(icM,-.6+i*.15,1.82,-.95,.09,.05,.08,ICE)}
const QJ=[...Array(7)].map(()=>{const q=new T.Mesh(new T.BufferGeometry(),plM_);q.castShadow=true;q.frustumCulled=false;S.add(q);return q}),QP=[...Array(7)].map(()=>el(plM_,0,-5,0,.1,.03,.1,S)),QG=[...Array(7)].map(()=>el(plM_,0,-5,0,.05,.07,.05,S));
const fioQ=(j,A,B,r0,r1,sag,mid=.35)=>{const q=[];for(let i=0;i<=8;i++){const v=i/8,w=Math.sin(v*Math.PI);q.push(A.clone().lerp(B,v).add(V(0,-sag*w,0)))}const N_=28,K=10,c=new T.CatmullRomCurve3(q),g=new T.TubeGeometry(c,N_,1,K),p=g.attributes.position;for(let i=0;i<=N_;i++){const v=i/N_,r=mix(r0,r1,v)*(1-(1-mid)*Math.sin(v*Math.PI))*Math.sqrt(Math.min(1,v*16)),o_=c.getPointAt(v);for(let m=0;m<=K;m++){const n=i*(K+1)+m;p.setXYZ(n,o_.x+(p.getX(n)-o_.x)*r,o_.y+(p.getY(n)-o_.y)*r,o_.z+(p.getZ(n)-o_.z)*r)}}QJ[j].geometry.dispose();QJ[j].geometry=g;QJ[j].visible=true};
/* de onde sai cada fio (na cadeira) e onde gruda no chao */
const QA=[[-.63,.4,-.68],[.63,.4,-.68],[-.63,.4,-.1],[.63,.4,-.1],[-.63,1.78,-.95],[-.63,.78,-.75],[-.63,1.3,-.86]],QB=[[-1.0,.02,.1],[-.75,.02,-1.5],[-.55,.02,.3],[-.1,.02,.25],[-1.75,.02,-.6],[-1.3,.02,.05],[-1.55,.02,-.25]],QL=[.34,.4,.24,.3,.5,.26,.34];
/* guarda-sol que murcha */
const GS=new T.Group();S.add(GS);const gsG=new T.SphereGeometry(1,48,14,0,6.2832,0,1.2),gs0=gsG.attributes.position.array.slice(),gsC=new T.Mesh(gsG,new T.MeshStandardMaterial({map:tex(['#12b8c8','#ffffff'],12),roughness:.6,side:2}));gsC.castShadow=true;GS.add(gsC);const gsP=new T.Mesh(new T.BufferGeometry(),whi);gsP.castShadow=true;GS.add(gsP);const gsT=el(redM,0,0,0,.06,null,null,GS);
const sol_=(x,y,z,k,t=0,h=2.25)=>{GS.visible=true;GS.position.set(x,y,z);const tip=V(.75*k,h-1.05*k,0),c=new T.CatmullRomCurve3([V(0,0,0),V(0,h*.45,0),V(.12*k,h*.78-.12*k,0),tip]);gsP.geometry.dispose();gsP.geometry=new T.TubeGeometry(c,30,.04,10);const p=gsG.attributes.position;for(let i=0;i<p.count;i++){const X=gs0[i*3],Y=gs0[i*3+1],Z_=gs0[i*3+2],r=Math.hypot(X,Z_),an=Math.atan2(Z_,X),q=1-.58*k*r;p.setXYZ(i,X*q,(Y-1)*.62-k*r*r*(.62+.2*Math.sin(an*6+t*2)),Z_*q)}p.needsUpdate=true;gsG.computeVertexNormals();gsC.position.copy(tip);gsC.rotation.z=-1.1*k;gsT.position.copy(tip).add(V(.05*k,.05-.03*k,0))};
/* protetor, caixa termica, mancha, jato */
const PRo=new T.Group();S.add(PRo);{const m=M(0xffa51f,.35);const b=new T.Mesh(new RB(.34,.5,.2,5,.08),m);b.castShadow=true;PRo.add(b);const c=cy(whi,PRo);link(c,V(0,.24,0),V(0,.36,0),.07);plate('PROTETOR','#ffffff',.3,PRo,0,.04,.104,300,120,56,'#e0601a')}
const CXt=new T.Group();S.add(CXt);rb(M(0x2a7ae8,.5),.62,.4,.46,.06,0,.22,0,CXt);rb(whi,.66,.1,.5,.04,0,.46,0,CXt);
const crM=M(0xfffaf0,.35,{emissive:0x8a8070,emissiveIntensity:.25}),MN=new T.Group();body.add(MN);[[0,.98,.37,.17,.13],[-.13,.9,.37,.12,.12],[.14,.92,.37,.13,.11],[.05,.8,.37,.13,.1],[-.08,.76,.36,.08,.13],[.17,.77,.34,.06,.14],[-.02,1.09,.32,.1,.06],[.02,.66,.35,.05,.1]].forEach(([x,y,z,a,b])=>el(crM,x,y,z,a,b,.075,MN));
const JT=new T.Mesh(new T.BufferGeometry(),crM);JT.castShadow=true;JT.frustumCulled=false;S.add(JT);
const GT=new T.InstancedMesh(new T.SphereGeometry(1,14,10),crM,40);GT.frustumCulled=false;S.add(GT);
/* ventilador e ar-condicionado */
const VN=new T.Group();S.add(VN);const VP=new T.Group();{const m=M(0x18c49a,.4);const b=new T.Mesh(new T.CylinderGeometry(.24,.3,.08,40),m);b.position.y=.05;b.castShadow=true;VN.add(b);link(cy(whi,VN),V(0,.08,0),V(0,.92,-.06),.04);el(m,0,1.05,-.1,.14,.14,.16,VN);for(const r of[.42,.3,.17])for(const z of[.03,.17]){const q=new T.Mesh(new T.TorusGeometry(r,r>.4?.026:.01,8,44),r>.4?m:whi);q.position.set(0,1.05,z);VN.add(q)}for(let i=0;i<10;i++){const a=i*.628;link(cy(whi,VN),V(Math.cos(a)*.06,1.05+Math.sin(a)*.06,.19),V(Math.cos(a)*.42,1.05+Math.sin(a)*.42,.16),.007)}VP.position.set(0,1.05,.09);VN.add(VP);for(let i=0;i<4;i++){const g=new T.Group();g.rotation.z=i*1.5708;VP.add(g);const e=el(yel,.2,0,0,.18,.1,.02,g);e.rotation.x=.4}el(redM,0,0,.05,.06,.06,.05,VP)}
const AC=new T.Group();S.add(AC);rb(M(0xf7faff,.4),1.0,.34,.26,.07,0,0,0,AC);rb(dk,.84,.045,.02,.01,0,-.1,.128,AC);rb(M(0x4df3ff,.3,{emissive:0x22ccee,emissiveIntensity:1}),.12,.04,.02,.01,.34,.08,.13,AC);for(let i=0;i<3;i++)rb(M(0xc8d2e6,.5),.84,.012,.02,.004,0,.12-i*.05,.13,AC);
/* Sol enorme de Mercurio */
const SOL=V(-7,8.6,-60),Me=mk('merc');gnd(Me,0x9a8f94,.8,18,61);rocks(Me,0x6e6268,12,19);mts(Me,[0x7d6f78,0x63565f,0x958690],9,37,3.4);
const soT=ptex((x,y,z)=>{const v=fb(x*5,y*5,z*5);return lm([255,190,60],[255,250,214],(v-.25)*2.2)}),SO=new T.Mesh(new T.SphereGeometry(1,64,48),bas(0xffffff,{map:soT,fog:false}));SO.position.copy(SOL);SO.scale.setScalar(5);Me.add(SO);glow(0xffb040,22,Me,SOL.x,SOL.y,SOL.z-2,.75);const GL2=glow(0xffe0a0,15,Me,SOL.x,SOL.y,SOL.z-1,.6);
/* Venus nublado: dez raios, um passa */
const Vn=mk('vn');gnd(Vn,0xb8742c,1.0,3,22);rocks(Vn,0x7a451c,14,44);mts(Vn,[0xa8682a,0x8c5220,0xc08038],9,18,5);
const nuM=[M(0xf4d48c,1),M(0xe8bc68,1),M(0xfbe6b4,1)],NU=[...Array(44)].map((_,i)=>{const q=el(nuM[i%3],0,0,0,.55+.35*h2(i,1),.26+.14*h2(i,2),.5,Vn);q.castShadow=false;q.userData=[(h2(i,3)-.5)*7,3.22+(h2(i,4)-.5)*.42,-2.2+2.4*h2(i,5)];return q});
const RA=[...Array(10)].map((_,j)=>{const m=bas(0xfff4b0,{transparent:true,opacity:.85,depthWrite:false,blending:T.AdditiveBlending}),g=new T.Group();Vn.add(g);const a=cy(m,g);a.castShadow=false;const pk=[...Array(4)].map(()=>{const e=el(bas(0xffffff),0,0,0,.05,.12,.05,g);e.castShadow=false;return e});return{g,a,pk,x:-1.42+j*.315}});
/* Urano: plataforma nas nuvens */
const Ur=mk('ur');const uM=[M(0x7fe0e4,1),M(0xb4f4f0,1),M(0x58c4d4,1)];const UP_=[...Array(34)].map((_,i)=>{const g=new T.Group();Ur.add(g);for(let k=0;k<4;k++)el(uM[i%3],(k-1.5)*.7,(h2(i,k)-.5)*.3,(h2(i,k+9)-.5)*.6,.8+.6*h2(i,k+3),.34+.2*h2(i,k+4),.6,g).castShadow=false;g.userData={x:(h2(i,20)-.5)*20,y:-1.5-h2(i,21)*1.8,z:.5-h2(i,22)*18,v:.4+h2(i,23)*.8};return g});
{const p=new T.Mesh(new T.CylinderGeometry(1.5,1.6,.16,60),M(0xe8ecf6,.5));p.position.y=-.06;p.receiveShadow=true;Ur.add(p);const r=new T.Mesh(new T.TorusGeometry(1.52,.06,10,70),M(0xff8a2a,.4));r.rotation.x=Math.PI/2;Ur.add(r);const t=new T.Mesh(new T.PlaneGeometry(1.5,1.8),new T.MeshStandardMaterial({map:tex(['#ff5a8a','#ffe0ec'],8),roughness:.9}));t.rotation.x=-Math.PI/2;t.position.set(0,.03,.1);t.receiveShadow=true;Ur.add(t);for(let i=0;i<4;i++){const q=new T.Mesh(new T.TorusGeometry(26+i*1.1,.05,6,120),bas(0xe8ffff,{transparent:true,opacity:.4,fog:false}));q.position.set(16,4,-60);q.rotation.y=1.25;Ur.add(q)}glow(0xffffff,2.6,Ur,-6,13,-40,1);glow(0xfff4d0,1.1,Ur,-6,13,-39.5,1)}
/* Plutao, planeta anao */
const Pl=mk('plu');gnd(Pl,0xdcc8b0,.6,8,57);rocks(Pl,0xf0f4ff,10,19);mts(Pl,[0xeef3ff,0xcdb59c,0xe2e8fa],11,63,4);const CR=pl(ptex((x,y,z)=>{const v=fb(x*3,y*3,z*3);return lm([110,108,116],[186,180,178],v*1.3)}),Pl,{fog:false});CR.position.set(8.4,11.5,-46);CR.scale.setScalar(2.7);glow(0xffffff,2.4,Pl,-6.5,10.2,-45,1);glow(0xfff0c8,.9,Pl,-6.5,10.2,-44,1);
/* Marte com raios UV */
const Ma=mk('ma');gnd(Ma,0xc4552c,.8,6,12);rocks(Ma,0x8a3a1e,14,73);mts(Ma,[0xaa4826,0x8c381c,0xc26238],9,41,4.4);glow(0xffffff,4.2,Ma,-6.5,13.2,-45,1);{const t=new T.Mesh(new T.PlaneGeometry(1.5,1.9),new T.MeshStandardMaterial({map:tex(['#2aa8e0','#e8f8ff'],8),roughness:.9}));t.rotation.x=-Math.PI/2;t.position.set(0,.06,.1);t.receiveShadow=true;Ma.add(t)}
const uvM=bas(0xa030ff),uvG=(()=>{const q=[];for(let i=0;i<=24;i++){const v=i/24;q.push(V(.075*Math.sin(v*Math.PI*5)*Math.min(1,6*(1-v)),.5-v,0))}return new T.TubeGeometry(new T.CatmullRomCurve3(q),60,.024,8)})(),UV=[...Array(20)].map(()=>{const g=new T.Group();S.add(g);g.add(new T.Mesh(uvG,uvM));const c=new T.Mesh(new T.ConeGeometry(.07,.16,12),uvM);c.rotation.x=Math.PI;c.position.y=-.55;g.add(c);return g});
const CFP={merc:[0x040310,0x0c0a1c,1,.15,0xfff1d8,2.9,-3.2,5.5,6,0xffffff,0x8a7468,.95,.35],vn:[0xe0a040,0xfbe09a,0,0,0xfff0c4,1.9,-1,7,5,0xfff0c0,0xb07a34,1.35,.4],ur:[0x1278a4,0xb2f4f0,.15,0,0xf2ffff,2.2,-3,6,5.5,0xe4ffff,0x4aa8b8,1.15,.4],plu:[0x070b20,0x2c3860,1,.25,0xf0f4ff,2.0,-3.5,5.5,5.5,0xc4d4ff,0x86786c,.95,.35],ma:[0xb87a4c,0xf4cfa0,0,0,0xfff0dc,2.6,-3,6,5.5,0xffeedd,0x9a5a3a,1.1,.4]};
const DEF={
abre:{s:'merc',c:[-.05,1.4,7.2,-.12,1.05,0],d:[0,1.4,6.9,-.08,1.05,0],p:'puxa',x:'shock'},
puxa:{s:'merc',c:[-.05,1.5,7.6,-.05,1.12,0],d:[.05,1.45,7.0,.0,1.1,0],p:'puxa',x:'worry',N:[-.72,2.1,.2,.52]},
levanta:{s:'merc',c:[0,1.45,7.2,.05,1.1,0],d:[.05,1.4,6.8,.08,1.12,0],p:'puxa',x:'shock'},
murcha:{s:'merc',c:[.2,1.5,7.9,.34,1.18,0],d:[.28,1.5,7.5,.36,1.16,0],p:'panic',x:'worry',N:[-.6,2.1,.2,.52]},
espirra:{s:'merc',c:[-.1,1.45,7.1,-.02,1.1,0],d:[-.05,1.4,6.3,.02,1.12,0],p:'abre',x:'shock'},
escolha:{s:'merc',c:[.1,1.5,7.6,.12,1.2,0],d:[.12,1.45,7.2,.14,1.2,0],p:'hips',x:'worry'},
vent:{s:'merc',c:[.2,1.45,6.9,.24,1.2,0],d:[.24,1.45,6.6,.26,1.22,0],p:'venta',x:'smug'},
ar:{s:'merc',c:[.1,1.5,7.7,.12,1.2,0],d:[.12,1.5,7.4,.12,1.22,0],p:'shrug',x:'worry',N:[.86,1.5,.35,.52]},
sol:{s:'merc',c:[0,1.25,8.2,-.34,1.38,0],d:[-.06,1.3,8.0,-.36,1.42,0],p:'hips',x:'flat',N:[.5,2.85,-.2,.46]},
venus:{s:'vn',c:[-.1,1.4,7.4,0,1.25,0],d:[0,1.4,6.8,0,1.22,0],p:'panic',x:'happy'},
nuvem:{s:'vn',c:[.3,1.5,9.2,0,1.72,0],d:[-.1,1.4,8.9,0,1.72,0],p:'shrug',x:'worry',N:[-.9,1.75,.3,.55]},
praia:{s:'vn',c:[.05,1.55,5.9,0,1.42,0],d:[0,1.55,5.4,0,1.45,0],p:'shrug',x:'angry'},
urano:{s:'ur',c:[-.2,1.7,8.0,.0,1.45,0],d:[.1,1.65,7.6,0,1.45,0],p:'abre',x:'flat',N:[-.82,2.0,.2,.5]},
lanche:{s:'ur',c:[.1,1.6,6.6,0,1.28,0],d:[0,1.55,6.1,0,1.28,0],p:'pao',x:'worry'},
plutao:{s:'plu',c:[.2,1.6,7.9,0,1.4,0],d:[-.05,1.55,7.5,0,1.38,0],p:'frio',x:'worry',N:[.84,1.9,.1,.5]},
solta:{s:'plu',c:[-.1,1.6,7.4,-.05,1.2,0],d:[0,1.5,7.0,-.05,1.12,0],p:'abre',x:'shock'},
marte:{s:'ma',c:[.1,1.5,7.2,0,1.22,0],d:[0,1.45,6.6,0,1.24,0],p:'hips',x:'smug'},
uv:{s:'ma',c:[-.1,1.5,8.2,0,1.42,0],d:[.1,1.45,7.7,0,1.4,0],p:'panic',x:'shock',N:[.84,2.15,.1,.5]},
frio:{s:'ma',c:[.05,1.55,6.0,0,1.38,0],d:[0,1.55,5.6,0,1.4,0],p:'frio',x:'shock'},
escudo:{s:'ma',c:[.1,1.6,8.4,0,1.55,0],d:[0,1.55,8.0,0,1.55,0],p:'hips',x:'happy',N:[.98,1.7,.35,.52]},
fim:{s:'ma',c:[.05,1.55,7.4,0,1.38,0],d:[0,1.55,6.9,0,1.38,0],p:'tubo',x:'happy',N:[.98,1.7,.35,.52]}};
const SH=L.map(l=>({k:l.k,...DEF[l.k]}));
const st=L.map((l,i)=>i?l.t-.12:0);st.push(D.frames/D.fps);const at=k=>st[L.findIndex(l=>l.k==k)];
const TS=at('levanta')+.42,TE=at('espirra')+.38,TV=at('escolha')+.95,TX=at('solta')+1.12;
window.draw=(f,cover)=>{const t=f/D.fps;let i=0;while(i<SH.length-1&&t>=st[i+1])i++;const s=SH[i],a=t-st[i],du=st[i+1]-st[i];
 const u=cl(a/du),k=s.k,sc=s.s,env=(D.env[f]||0)*.6+(D.env[f+1]||0)*.4,e=u*(1.6-.6*u),is=(...l)=>l.includes(k);
 for(const n in sets)sets[n].visible=n==sc;const wz=L[i].w!='n',on=t>=L[i].t-.03&&t<L[i].t+L[i].d,talkZ=wz&&on,talkN=!wz&&on;
 for(const q of[...FL_,...FM,duck,EA,AT,PT,IS,CH,...QJ,...QP,...QG,GS,PRo,CXt,JT,GT,VN,AC,LAN,...UV])q.visible=false;FOG.intensity=0;scf.visible=false;HG.visible=true;lamp.intensity=.5;
 Z.visible=!!s.p;N.visible=!!s.N&&!cover;if(N.visible){N.position.set(...s.N.slice(0,3));N.scale.setScalar(s.N[3])}
 Z.scale.setScalar(1);Z.position.set(0,0,0);Z.rotation.set(0,0,0);
 let x=E_[s.x||'flat'],p=P[s.p||'idle'],shk=0,lk=[0,.05],pe=0,gel=0;
 MN.visible=t>TE+.08;{const g=ss(TE+.08,TE+.5,t);MN.scale.set(1,mix(.5,1,g),1);MN.position.y=.44*(1-g)}
 const gruda=t<TX; /* cadeira nas costas ate Plutao */
 if(sc=='merc'){
  SO.rotation.y=t*.06;GL2.scale.setScalar(15+1.2*Math.sin(t*2.3));
  const pu_=ss(0,TS,t),solt=ss(TS,TS+.35,t),X=mix(.06,.34,pu_)-.1*solt;pe=1-solt;Z.position.set(X+(pe>.5?.03*Math.sin(t*15):0),mix(-.2,-.06,pu_)*pe+.16*Math.sin(cl((t-TS)/.4)*3.14),mix(0,.1,pu_));
  const ry=is('abre','puxa')?mix(.95,1.05,u):k=='levanta'?mix(1.05,.5,ss(.5,1.2,a)):k=='murcha'?mix(.5,.35,u):k=='espirra'?mix(.35,.12,ss(0,.3,a)):is('escolha')?.1:k=='vent'?-.5:k=='sol'?-.3:-.05;Z.rotation.y=ry;Z.rotation.x=.12*pe;Z.rotation.z=-.05*pe+.02*Math.sin(t*9)*pe;
  if(is('abre','puxa')){shk=.006;lk=[-.6+.2*Math.sin(t*3),-.15]}if(k=='levanta'){lk=a<.5?[.2,.2]:[-.8,.1];p=a>.5?P.abre:p}if(k=='murcha'){lk=[.75,.55]}
  sol_(1.02,0,-1.0,cl(.12*ss(1,at('murcha'),t)+.88*ss(at('murcha')+.05,at('murcha')+1.2,t)),t);
  CXt.visible=PRo.visible=true;CXt.position.set(1.0,0,.4);CXt.rotation.y=-.3;const inc=ss(2,TE,t)*(1-ss(TE,TE+.35,t)),tr_=t>TE-.7&&t<TE+.5?1:0;PRo.position.set(1.0+.012*Math.sin(t*50)*tr_,.77,.4);PRo.rotation.set(0,-.3,1.0*ss(TE-.3,TE,t)*(1-ss(TE+.9,TE+1.3,t)));PRo.scale.set(1+.5*inc-.3*ss(TE,TE+.6,t),1+.12*inc,1+.9*inc-.45*ss(TE,TE+.6,t));
  if(t>TE&&t<TE+.75){Z.updateMatrixWorld(true);PRo.updateMatrixWorld(true);const A=PRo.localToWorld(V(0,.36,0)),B=Z.localToWorld(V(.05,.95,.42)),v0=ss(.45,.75,t-TE),v1=ss(0,.12,t-TE),q=[];for(let j=0;j<=8;j++){const v=mix(v0,v1,j/8)+.0001*j;q.push(A.clone().lerp(B,v).add(V(0,.13*Math.sin(v*3.14)+.02*Math.sin(v*14-t*30),.16*Math.sin(v*3.14))))}JT.visible=v1-v0>.05;JT.geometry.dispose();JT.geometry=new T.TubeGeometry(new T.CatmullRomCurve3(q),40,.065*(1-.5*v0),10);
   GT.visible=true;for(let j=0;j<40;j++){const v=(t-TE-.1)/.75,an=-2.2+3.2*h2(j,1),r=v>0?(.02+.03*h2(j,2))*(1-v):0;sety(GT,j,B.x+Math.cos(an)*(.2+.5*h2(j,3))*v,B.y-.12+Math.sin(an)*.35*v-.5*v*v,B.z-.05-.35*v,r,r,r)}GT.instanceMatrix.needsUpdate=true}
  if(k=='espirra'){lk=[.4,-.5];shk=a>.38&&a<.8?.02:0;p=a<.38?P.panic:P.abre;Z.position.x-=.05*ss(.38,.55,a)}
  if(t>TV){VN.visible=true;const g=pop(t-TV);VN.position.set(-.94,0,.5);VN.scale.setScalar(g+.001);VN.rotation.y=.75;VP.rotation.z=t*17}
  if(k=='escolha'){lk=a<1?[0,-.3]:[-.7,-.1];Z.position.x+=.04*ss(.7,1.2,a)}
  if(is('vent','ar','sol'))Z.position.x+=.04;
  if(k=='vent'){lk=a<1.2?[-.7,-.1]:[-.55+.25*Math.sin(t*8),.1];x=a<1.25?E_.smug:E_.shock}
  if(k=='ar'){AC.visible=true;AC.position.set(.82,2.0+.02*Math.sin(t*2),.2);AC.scale.setScalar(pop(a-.05)*.85+.001);Z.position.x-=.42;lk=[.6,.2];x=E_.angry}
  if(k=='sol'){lk=[.5,.35];Z.position.x+=.08;CXt.visible=PRo.visible=false}}
 if(sc=='vn'){NU.forEach((q,j)=>{const[X,Y,Z_]=q.userData;q.position.set(((X+t*.35+3.5+70)%7)-3.5,Y+.05*Math.sin(t+j),Z_)});RA.forEach((r,j)=>{r.g.visible=k=='nuvem';if(!r.g.visible)return;const ok=j==6,y1=ok?mix(2.9,.12,ss(du*.45,du*.62,a)):3.35;link(r.a,V(r.x,4.7,-.75),V(r.x,y1,-.75),ok?.045:.035);r.pk.forEach((e_,m)=>{const v=(m/4+t*.7+j*.13)%1;e_.position.set(r.x,mix(4.7,y1,v),-.7)})});
  if(k=='venus'){const q=cl(a/.42);Z.position.y=2.2*(1-q*q)+(q>=1?.1*Math.sin(cl((a-.42)/.25)*3.14):0);shk=a>.42&&a<.65?.03:0;p=q<1?P.fall:P.abre;Z.rotation.y=.35}
  if(k=='nuvem'){Z.position.x=.0;Z.rotation.y=.3;lk=[.2,.9]}if(k=='praia'){Z.rotation.y=.28+.06*Math.sin(t*5);lk=[0,.05]}}
 if(sc=='ur'){UP_.forEach(g=>{const d=g.userData;g.position.set(((d.x+t*d.v+10+80)%20)-10,d.y,d.z)});Z.rotation.y=k=='urano'?.4:-.25;Z.position.y=.03;if(k=='urano'){lk=[-.4+.2*Math.sin(t),.5]}if(k=='lanche'){lk=[0,-.7]}}
 if(sc=='plu'){CR.rotation.y=t*.05;duck.visible=true;duck.position.set(-.98,.08,-.1);duck.rotation.set(0,.25,0);duck.scale.setScalar(.95);gel=ss(at('plutao')+.6,at('plutao')+2.4,t);Z.rotation.y=k=='plutao'?.42:mix(.42,.0,ss(1.2,1.6,a));if(k=='plutao'){shk=.0;Z.position.x=.012*Math.sin(t*55);lk=[.3,.2]}else{Z.position.x=(t<TX?.02*Math.sin(t*60):0)+.2*ss(1.1,1.5,a);lk=t<TX+.15?[-.5,.1]:[-.7,-.2];x=t<TX+.6?E_.shock:E_.happy;Z.position.y=.12*Math.sin(cl((t-TX)/.5)*3.14)}}
 if(sc=='ma'){const uvo=is('uv','frio','escudo','fim');Z.rotation.y=k=='marte'?.12*Math.sin(t*1.4):0;
  if(uvo)UV.forEach((g,j)=>{const v=(h2(j,1)+t*.85)%1,sd_=j%2?1:-1,cob=is('escudo','fim');const X0=cob?-1.7+j*.18:sd_*(.72+.95*h2(j,2)),Z_=cob?-.95-1.2*h2(j,3):-.5-1.4*h2(j,3);let Y=mix(4.3,.5,v);if(k=='uv'&&a<du*.42)return;g.visible=true;g.position.set(X0+(1-v)*-.5,Y,Z_);g.rotation.z=.13;g.scale.setScalar(1);if(cob){const lim=3.0-.55*Math.max(0,(X0-.0)**2);if(Math.abs(X0)<1.25&&Y<lim+.45){const w=(lim+.45-Y);g.position.set(X0+Math.sign(X0||1)*w*1.1,lim+.45+w*.55,Z_);g.rotation.z=Math.sign(X0||1)*2.2;g.scale.setScalar(Math.max(.01,1-w*.8))}}});
  if(k=='marte'){lk=[.3*Math.sin(t*1.2),.05]}
  if(k=='uv'){const q=a>du*.42;x=q?E_.shock:E_.smug;p=q?P.panic:P.hips;lk=q?[.7*Math.sin(t*5),.4]:[.4,.3];if(q){Z.position.x=.09*Math.sin(t*6);Z.position.y=.05*Math.abs(Math.sin(t*9));shk=.004}}
  if(k=='frio')lk=[.3*Math.sin(t*4),-.1];
  if(is('escudo','fim')){const q=k=='escudo'?ss(0,.45,a):1;sol_(.72,mix(2.6,0,q),-.35,0,t,2.98);GS.scale.set(1.45,1,1.45);GS.position.x=.72;gsP.scale.set(.7,1,.7);gsC.position.x=-.42;gsT.position.x=-.42;PRo.visible=true;if(k=='escudo'){PRo.position.set(-.98,.62+.04*Math.sin(t*3),.35);PRo.rotation.set(0,.2,.08*Math.sin(t*4));PRo.scale.setScalar(1.7*pop(a-du*.6)+.001);lk=[-.2,.3]}else{const w=.06*Math.sin(t*16)*(a<du-1.7?1:0);p=p.map((v,j)=>j==1?[v[0],v[1]+w,v[2]]:v);const h=Z.localToWorld(V(-.52,1.2+w,.66));PRo.position.copy(h);PRo.rotation.set(0,.15,Math.PI-.25);PRo.scale.set(.8,1,.45);lk=a<du-1.75?[-.5,-.3]:[0,.05];x=a<du-1.75?E_.worry:E_.happy;if(a>=du-1.75)p=p.map((v,j)=>j==2?P.you[2]:j==3?P.you[3]:j==5?2:v)}}}
 if(!is('escudo','fim')){GS.scale.set(1,1,1);gsP.scale.set(1,1,1)}
 if(cover){p=P.panic;x=E_.shock;Z.position.set(.25,0,.1);Z.rotation.y=.55;lk=[-.4,.1]}
 const cp=s.c.map((v,j)=>mix(v,s.d[j],e)),po=V(cp[0],cp[1],cp[2]),lo=V(cp[3],cp[4],cp[5]);if(cover){po.set(0,1.6,7.6);lo.set(-.02,1.42,0)}if(i&&!is('sol'))po.lerp(lo,.1*Math.exp(-a*7));
 po.x+=Math.sin(t*61)*shk+Math.sin(t*.9)*.03;po.y+=Math.cos(t*53)*shk+Math.sin(t*.7)*.02;cam.position.copy(po);cam.up.set(0,1,0);cam.lookAt(lo);cam.updateMatrixWorld();sky.position.copy(cam.position);
 const c=CFP[sc];U.a.value.set(c[0]);U.b.value.set(c[1]);U.s.value=c[2];U.n.value=c[3];U.t.value=t;U.be.value=0;key.color.set(c[4]);key.intensity=c[5];key.position.set(c[6],c[7],c[8]);key.target.position.set(0,1,0);hemi.color.set(c[9]);hemi.groundColor.set(c[10]);hemi.intensity=c[11];S.environmentIntensity=c[12];S.fog=sc=='vn'?FV:sc=='ma'?FMa:null;rim.color.set(sc=='merc'?0xffc070:0xa8c0ff);rim.intensity=sc=='merc'?3.2:1.2;nl.distance=3;
 const en=ss(0,.16,a);p=p.map((q,j)=>Array.isArray(q)?q.map((v,m)=>mix(P.idle[j][m],v,i?.35+.65*en:1)):q);arms(p,t,shk>.015);
 const b_=Math.sin(t*2.4)*.012;body.scale.set(1-b_*.5,1+b_,1);AR.forEach(A=>{A.sh.position.x=A.s*.34});HD.position.y=1.72+b_*1.5+(talkZ?env*.03:0);
 HD.rotation.set(-lk[1]*.2+(talkZ?Math.sin(t*6)*.025:0),lk[0]*.42+Math.sin(t*1.1)*.03,Math.sin(t*1.7)*.03);if(is('abre','puxa'))HD.rotation.y=-Z.rotation.y*.62+.1*Math.sin(t*3);if(k=='levanta')HD.rotation.y=mix(-Z.rotation.y*.62,HD.rotation.y,ss(.7,1.2,a));
 LG.forEach(l=>{const fal=k=='venus'&&a<.42,no=Z.position.y>0?0:-Z.position.y;l.b.position.set(l.s*(.22+.1*pe),.09+no,.07+.1*pe*l.s);l.b.rotation.x=fal?.4:0;link(l.a,V(l.s*.18,.56,0),V(l.b.position.x,l.b.position.y+.06,l.b.position.z-.03),.145)});
 const bl=(t*.37+.13)%1<.045||(t*.61+.4)%1<.03?.1:1;eyes.forEach(([g,q])=>{g.scale.y=x.e*(i==0&&a<.3?1:bl);g.scale.x=mix(1,x.e,.5);q.position.set(lk[0]*.045,cl(lk[1],-1,1)*.045,0)});brows.forEach((q,j)=>{const m=j?1:-1;q.position.y=.215+x.b+(talkZ?env*.012:0);q.rotation.z=Math.PI/2+m*x.r});
 mouth(x.w*(talkZ?1-env*.18:1),x.s,talkZ?.012+env*.12:x==E_.shock?.07:x==E_.happy?.05:0);cheek.forEach(q=>q.visible=false);
 Z.updateMatrixWorld(true);
 /* cadeira e fios */
 plM_.color.set(0xff2f86).lerp(new T.Color(0x9fdcff),gel*.8);teM.color.set(0xffffff).lerp(new T.Color(0xbfe4ff),gel*.7);ICE.visible=gel>.02;ICE.scale.set(1,1,1);ICE.children.forEach(q=>{if(q.geometry.type=='ConeGeometry')q.scale.setScalar(gel+.001)});
 if(sc!='ma'){CH.visible=true;CH.scale.setScalar(1);if(gruda){CH.position.copy(Z.position);CH.quaternion.copy(Z.quaternion);const bal=sc=='merc'&&t>TS?.05*Math.exp(-(t-TS)*2)*Math.sin((t-TS)*18):0;CH.rotateX(bal)}
  else{const q=cl((t-TX)/.62),b2=t-TX-.62;CH.position.set(mix(0,-.5,q),mix(0,-.06,q)+.16*Math.sin(q*3.14)+(b2>0?.09*Math.abs(Math.sin(b2*9))*Math.exp(-b2*4):0)+.0,mix(0,-.55,q));CH.rotation.set(.0,mix(.42,.55,q),b2>0?.05*Math.sin(b2*22)*Math.exp(-b2*4):-.1*Math.sin(q*3.14));}
  CH.updateMatrixWorld(true);
  QA.forEach((v,j)=>{const A=CH.localToWorld(V(...v)),br=TS+(j%4)*.07;if(sc=='merc'&&t<br){const B=V(...QB[j]);fioQ(j,A,B,.075,.1,.05+.22*A.distanceTo(B)*(1-.6*ss(0,TS,t))*(.6+.4*h2(j,8)),mix(.7,.3,ss(0,TS,t)));QP[j].visible=true;QP[j].position.copy(B);QP[j].scale.set(.2,.035,.16)}
   else{const w=t<TX&&gel<.5?1:0,l_=QL[j]*(sc=='merc'?ss(br,br+.25,t)*.3+.7:1),B=A.clone().add(V((.05*Math.sin(t*3+j)+(sc=='venus'?.0:0))*w,-l_,.02));const cai=!gruda?Math.max(0,.05-B.y):0;B.y+=cai;fioQ(j,A,B,.05,.04,0,.62);QG[j].visible=true;QG[j].position.copy(B);if(sc=='merc'){QP[j].visible=true;QP[j].position.set(...QB[j]);QP[j].scale.set(.2,.04,.16);const g=j;/* resto grudado no chao */}}})}
 if(k=='lanche'){LAN.visible=true;LAN.position.copy(Z.localToWorld(V(0,.92,.72)));LAN.rotation.set(.35,-.25,.04*Math.sin(t*5));LAN.scale.setScalar(.78)}
 if(N.visible){nl.intensity=.4;N.position.y+=Math.sin(t*2.3)*.04;N.lookAt(mix(N.position.x,cam.position.x,.8),cam.position.y,cam.position.z);N.rotation.z+=Math.sin(t*1.9)*.07;nb.forEach((q,j)=>{const v=talkN?.02+env*.075*(.5+.5*Math.sin(t*31+j*1.7)):.012;q.scale.set(.02,v,.012)});const q=(t*.43)%1<.04?.15:1;ne.forEach(m=>m.scale.y=.045*q)}else nl.intensity=0;nl.position.set(0,0,.5);
 R.render(S,cam);o.drawImage(R.domElement,0,0,W,H);
 const vg=o.createRadialGradient(W/2,H*.45,H*.3,W/2,H*.5,H*.72);vg.addColorStop(0,'rgba(5,3,25,0)');vg.addColorStop(1,'rgba(5,3,25,.22)');o.fillStyle=vg;o.fillRect(0,0,W,H);
 if(cover){txt(cover[0],W/2,290,`900 ${cover[2]||140}px Poppins`,'#fff',30);txt(cover[1],W/2,460,`900 ${cover[3]||150}px Poppins`,'#ffd23d',32);return}
 if(t<3.4)qbox(t,t<.3?mix(.92,1,ss(0,.3,t)):1-ss(3.2,3.4,t)*.999);
 const A_='#0f9a78',B_='#2a6ae0',op=(kk,sel)=>opv(kk,sel,A_,B_);
 if(k=='escolha')op(pop(t-TV),-1);if(k=='vent')op(1,0);if(k=='ar')op(1,1);
 if(k=='vent'&&a>1.3)pill('VENTO: ZERO',455,pop(a-1.3),'#ff3d5a',50);if(k=='ar'&&a<1.7)pill('SEM AR, SEM VENTO',455,pop(a-.3)*(1-ss(1.6,1.7,a)*.999),'#ff3d5a',50);
 if(k=='sol'){pv.copy(SOL).project(cam);const X=(pv.x+1)*W/2,Y=(1-pv.y)*H/2;pv.copy(SOL).add(V(0,5,0)).project(cam);const r=Y-(1-pv.y)*H/2,g=pop(a-.5);if(g>0){o.save();o.translate(X,Y);o.scale(g,g);o.fillStyle='rgba(200,70,10,.88)';o.beginPath();o.arc(0,0,r/2.58,0,7);o.fill();o.rotate(t*.6);o.strokeStyle='#fff';o.lineWidth=8;o.setLineDash([26,18]);o.beginPath();o.arc(0,0,r/2.58,0,7);o.stroke();o.restore();txt('NA TERRA',X,Y+14,`900 ${36*g}px Poppins`,'#fff',9)}if(a>1.4)txt('EM MERCÚRIO',X+20,Y-r-34,`900 ${54*pop(a-1.4)}px Poppins`,'#ffd23d',16);if(a>2.0)pill('2,5 VEZES MAIS LARGO',275,pop(a-2.0),'#d8501a',58)}
 if(k=='nuvem'){if(a>du*.5)pill('SÓ 10% DA LUZ',650,pop(a-du*.5),'#8a4a10',62)}
 if(k=='urano'){const T1=du*.42;if(a>T1){pill('1 MINUTO DA NOSSA LUZ',250,pop(a-T1),'#0f6a8a',58);if(a>T1+.75)pill('LEVA 6 HORAS',365,pop(a-T1-.75),'#ff3d5a',70)}rel(845,640,120,a>T1?(a-T1)*2.4:0,pop(a-T1+.2))}
 if(k=='plutao'){pill('PLANETA-ANÃO',250,pop(a-.75),'#5a4a9a',54);if(a>du*.62)pill('MAIS DE 1 DIA!',370,pop(a-du*.62),'#ff3d5a',72)}
 if(k=='uv'){const T1=du*.42;if(a<T1)pill('LUZ: MENOS DA METADE',270,pop(a-.9),'#c87a1a',58);else{big('ATÉ 7x MAIS',310,pop(a-T1-.05),'#ffd23d',128);if(a>T1+.6)txt('RAIOS UV MAIS PERIGOSOS',W/2,400,'800 50px Poppins','#fff',14)}}
 if(k=='escudo'&&a>du*.6)pill('PROTETOR, SEMPRE!',250,pop(a-du*.6),'#e0601a',66);
 if(k=='fim'){const f0=du-1.75;if(a>.35&&a<f0-.1)pill('SEGUE O ZÉ',270,pop(a-.4)*(1+.03*Math.sin(t*7)),'#ff3d5a',78);if(a>=f0)op(pop(a-f0),0)}
 captions(i,t)};
const FV=new T.Fog(0xf6d488,9,44),FMa=new T.Fog(0xf0c898,14,60);
function opv(k,sel,ca,cb){if(k<=0)return;o.save();o.translate(W/2,285);o.scale(k,k);[[['VENTILADOR'],-1,ca],[['AR-','CONDICIONADO'],1,cb]].forEach(([l,d,c],i)=>{const on=sel==i,z=sel<0||on?1:.86;o.save();o.translate(d*244,0);o.scale(z*(on?1.04:1),z*(on?1.04:1));o.globalAlpha=sel<0||on?1:.55;o.fillStyle=c;o.strokeStyle='#fff';o.lineWidth=on?12:7;o.beginPath();o.roundRect(-200,-66,400,132,36);o.fill();o.stroke();o.fillStyle='#fff';o.textAlign='center';if(l.length==1){o.font='900 52px Poppins';o.fillText(l[0],0,18,360)}else{o.font='900 44px Poppins';o.fillText(l[0],0,-6,360);o.fillText(l[1],0,42,360)}o.restore()});txt('ou',0,16,'900 46px Poppins','#ffd23d',14);o.restore()}
function rel(x,y,r,h,k){if(k<=0)return;o.save();o.translate(x,y);o.scale(k,k);o.fillStyle='#fff';o.strokeStyle='#0a0722';o.lineWidth=14;o.beginPath();o.arc(0,0,r,0,7);o.fill();o.stroke();o.fillStyle='#0a0722';for(let i=0;i<12;i++){o.save();o.rotate(i*Math.PI/6);o.fillRect(-4,-r+12,8,18);o.restore()}h=Math.min(6,h);for(const[a,l,w,c]of[[h*Math.PI/6,.5,16,'#0a0722'],[h*Math.PI*2,.76,10,'#ff3d5a']]){o.save();o.rotate(a);o.strokeStyle=c;o.lineCap='round';o.lineWidth=w;o.beginPath();o.moveTo(0,0);o.lineTo(0,-r*l);o.stroke();o.restore()}o.restore()}
window.shots=st;draw(0);window.ready=true;
