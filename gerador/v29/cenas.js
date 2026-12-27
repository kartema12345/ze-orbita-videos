/* V29: quantos Plutoes cabem no maior buraco negro */
Object.assign(P,{jogaA:[[-.6,.88,.2],[-.5,.7,.5],[.72,1.25,-.1],[.8,1.72,-.1],0,0],jogaB:[[-.6,.88,.2],[-.6,.8,.45],[.7,1.25,.2],[.98,1.55,.55],0,0],mede:[[-.72,1.1,.15],[-1.05,1.3,.35],[.72,1.1,.15],[1.05,1.3,.35],0,0],doisA:[[-.6,.95,.25],[-.62,1.2,.6],[.6,.95,.25],[.62,1.2,.6],0,0],calc:[[-.58,.78,.06],[-.5,.52,.26],[.62,.95,.3],[.52,1.25,.66],0,0],vira:[[-.68,1.2,.15],[-.55,1.75,.4],[.68,1.2,.15],[.62,1.8,.4],0,0],esc:[[-.58,.78,.06],[-.5,.52,.26],[.66,.95,.28],[.6,1.2,.62],0,0]});
/* Plutao com a mancha em forma de coracao */
const plT=ptex((x,y,z)=>{const n=fb(x*2.6+3,y*2.6+1,z*2.6,5);let c=lm([150,104,72],[232,200,160],(n-.28)*2.6);{const h=Math.hypot(x,z)+1e-6,ca=(-.2*x+.98*z)/h;c=lm(c,[92,54,40],.75*ss(.34,.14,Math.abs(y+.12)+(n-.5)*.5)*ss(.8,.35,ca))}if(z>0){const X=(x+.2)/.46,Y=(y+.2)/.46,q=X*X+Y*Y-1;if(q*q*q-X*X*Y*Y*Y<0)c=lm([255,246,228],[246,226,200],n)}return c},768,384);
const plM=new T.MeshStandardMaterial({map:plT,roughness:.85,emissive:0x3a2a20,emissiveIntensity:.35});
const LPG=new T.SphereGeometry(1,20,14);
const PI_=new T.InstancedMesh(LPG,plM,90);PI_.frustumCulled=false;S.add(PI_);
const TL=new T.InstancedMesh(new T.SphereGeometry(1,8,8),bas(0xffe6c0,{transparent:true,opacity:.34,depthWrite:false}),90);TL.frustumCulled=false;S.add(TL);
const qA=new T.Quaternion(),mA=new T.Matrix4(),sA=V(1,1,1);
/* fluxo: cada Plutao sai de A, vai para B, encolhe e some inteiro na borda; o rastro fica atras */
const fluxo=(n,A,B,t,v0,sz,sp=.9,ini=1e9)=>{PI_.visible=TL.visible=true;PI_.count=TL.count=n;const pos=(j,v)=>{const e=v**1.55,b=Math.sin(Math.PI*v)*sp;return V(mix(A.x,B.x,e)+(h2(j,1)-.5)*b*2.2,mix(A.y,B.y,e)+(h2(j,2)-.4)*b*1.6,mix(A.z,B.z,e)+(h2(j,3)-.5)*b*.8)};
 for(let j=0;j<n;j++){const u=j/n+t*v0*(1+.0*j),v=u%1,ok=Math.floor(u)>=0&&t*v0+j/n<ini,k=sz*(.8+.45*h2(j,4))*ss(0,.05,v)*(1-ss(.86,.99,v))*(ok?1:0);const p=pos(j,v),q=pos(j,Math.max(0,v-.075));d3_.position.copy(p);d3_.rotation.set(.35*Math.sin(j+t*2),.5*Math.sin(j*2+t*1.5),.5*Math.sin(j*3+t*1.8));d3_.scale.setScalar(Math.max(k,1e-4));d3_.updateMatrix();PI_.setMatrixAt(j,d3_.matrix);
  const d=p.clone().sub(q),l=d.length()||1e-3;qA.setFromUnitVectors(UP,d.clone().normalize());sA.set(Math.max(k*.62,1e-4),Math.max(l*.5,1e-4)*(k>.001?1:.001),Math.max(k*.62,1e-4));mA.compose(p.clone().add(q).multiplyScalar(.5),qA,sA);TL.setMatrixAt(j,mA)}PI_.instanceMatrix.needsUpdate=TL.instanceMatrix.needsUpdate=true};
/* Plutao com olhos (o que sobra) e Plutao gigante */
const PF=new T.Group();S.add(PF);const pfB=new T.Mesh(new T.SphereGeometry(1,48,36),plM.clone());pfB.castShadow=true;PF.add(pfB);const pfE=[-1,1].map(s=>{const g=new T.Group();g.position.set(s*.3,.3,.9);PF.add(g);el(ew,0,0,0,.2,.25,.1,g);el(pu,0,0,.07,.11,.14,.06,g);el(hi,.04,.06,.12,.04,.04,.03,g);return g});
const pfM=el(bas(0x4a1a18),0,-.12,.985,.1,.07,.03,PF);
const GP=new T.Mesh(new T.SphereGeometry(1,72,54),plM.clone());S.add(GP);
/* olhos e boca do buraco negro */
const OL=new T.Group();S.add(OL);const olE=[-1,1].map(s=>{const g=new T.Group();g.position.set(s*.38,.42,0);OL.add(g);el(bas(0xfff3d8),0,0,0,.27,.33,.06,g);const p=new T.Group();g.add(p);el(bas(0x1a0505),0,0,.06,.14,.18,.03,p);el(bas(0xffffff),.05,.07,.1,.05,.05,.02,p);const b=rb(bas(0xff8a2a),.5,.09,.05,.02,0,.42,.08,g);b.rotation.z=-s*.3;b.castShadow=false;return{g,p,b}});
const olB=new T.Group();OL.add(olB);olB.position.set(0,-.32,.12);el(bas(0x5a0a12),0,0,0,.42,.24,.03,olB);el(bas(0xff5a7a),0,-.1,.04,.24,.1,.02,olB);for(const s of[-1,0,1]){const q=new T.Mesh(new T.ConeGeometry(.07,.13,4),bas(0xffffff));q.rotation.x=Math.PI;q.position.set(s*.2,.16,.05);olB.add(q)}OL.traverse(q=>{q.castShadow=q.receiveShadow=false});
let HP=null;const olhos=(open,lx,ly,t)=>{const[x,y,z,r]=HP;OL.visible=true;OL.quaternion.copy(cam.quaternion);const d=cam.position.clone().sub(V(x,y,z)).normalize().multiplyScalar(.4);OL.position.set(x,y,z).add(d);OL.scale.setScalar(r*2.45);const bl=(t*.31)%1<.04?.1:1;olE.forEach(e=>{e.g.scale.y=bl;e.p.position.set(lx*.1,ly*.12,0)});olB.scale.set(1,.12+open,1)};
/* saco rasgado */
const SC=new T.Group();S.add(SC);const cl_=new T.MeshStandardMaterial({map:canv(512,256,g=>{g.fillStyle='#c0463a';g.fillRect(0,0,512,256);for(let i=0;i<70;i++){g.fillStyle=i%2?'rgba(255,160,120,.10)':'rgba(70,0,20,.12)';g.fillRect(0,i*4,512,2)}g.fillStyle='#fff';g.font='900 50px Poppins';g.textAlign='center';for(const x of[128,384])g.fillText('PLUTÕES',x,158)}),roughness:.9,side:2});
{const p=[[.02,-.5],[.3,-.48],[.45,-.3],[.48,-.05],[.4,.2],[.22,.38],[.12,.45],[.16,.56],[.24,.64]].map(v=>new T.Vector2(...v));const q=new T.Mesh(new T.LatheGeometry(new T.SplineCurve(p).getPoints(40),48),cl_);q.castShadow=true;q.rotation.y=Math.PI*.5;SC.add(q);const r=new T.Mesh(new T.TorusGeometry(.13,.035,10,28),yel);r.rotation.x=Math.PI/2;r.position.y=.45;SC.add(r)}
const RG=new T.Group();SC.add(RG);RG.position.set(.34,.05,.3);RG.rotation.set(-.1,.85,0);el(bas(0x2a0510),0,0,0,.17,.3,.03,RG);const rgF=[...Array(10)].map((_,i)=>{const a=i/10*6.283,q=new T.Mesh(new T.ConeGeometry(.06,.17,4),M(0xe06a50,.9,{side:2}));q.position.set(Math.cos(a)*.17,Math.sin(a)*.3,.03);q.rotation.z=a-Math.PI/2;q.rotation.x=.5;RG.add(q);return q});
/* conves da nave */
const Nv=mk('nav');{const top=canv(512,512,(g)=>{g.fillStyle='#1c8f96';g.fillRect(0,0,512,512);for(let i=0;i<4;i++)for(let j=0;j<4;j++){g.fillStyle=(i+j)%2?'#23a3a8':'#1a858d';g.fillRect(i*128+3,j*128+3,122,122);g.fillStyle='rgba(255,255,255,.25)';for(const[a,b]of[[14,14],[114,14],[14,114],[114,114]]){g.beginPath();g.arc(i*128+a,j*128+b,4,0,7);g.fill()}}});top.repeat.set(1.6,1);
 const f=new T.Mesh(new RB(5.2,.3,3.4,4,.1),[...Array(6)].map(()=>new T.MeshStandardMaterial({map:top,roughness:.55,metalness:.2})));f.position.set(0,-.17,.1);f.receiveShadow=true;Nv.add(f);for(let i=0;i<13;i++)rb(i%2?M(0xffd23d,.5):dk,.4,.12,.05,.01,-2.4+i*.4,-.1,1.82,Nv)}
const rail=(p,m,r=.05)=>{const a=[...Array(22)].map(()=>{const q=cy(m,p);q.receiveShadow=true;return q}),b=[...Array(21)].map(()=>el(m,0,0,0,r,r,r,p)),c=[...Array(5)].map(()=>cy(m,p));return{a,b,c}};
const rlM=M(0xffd23d,.35,{metalness:.2}),RF_=rail(S,rlM,.055),RB_=rail(Nv,M(0xf4f7ff,.4),.04);
const setR=(R_,y0,z0,k,r)=>{const f=x=>{const g=Math.exp(-((x+.45)**2)/.35)*k;return V(x+.5*g,y0+.55*g,z0-.35*g)};for(let i=0;i<22;i++){const a=f(-2.4+i*.218),b=f(-2.4+(i+1)*.218);link(R_.a[i],a,b,r);if(i<21)R_.b[i].position.copy(b)}R_.c.forEach((q,i)=>{const x=[-2.2,-1.35,-.45,.5,1.5][i],p=f(x);link(q,V(x,-.05,z0),p,r*.8)});return f(-.52)};
setR(RB_,.82,-1.45,0,.04);
/* brigadeiro em duas metades */
const BR=new T.Group();S.add(BR);const brM=M(0x4a2412,.6),brH=[-1,1].map(s=>{const g=new T.Group();BR.add(g);const q=new T.Mesh(new T.SphereGeometry(1,30,24,0,Math.PI),brM);q.rotation.y=s*Math.PI/2;q.castShadow=true;g.add(q);const f=new T.Mesh(new T.CircleGeometry(.98,30),M(0x6a3a1c,.7,{side:2}));f.rotation.y=-s*Math.PI/2;g.add(f);for(let i=0;i<46;i++){const y=1-2*(i+.5)/46,a=i*2.4,r=Math.sqrt(1-y*y),x=Math.abs(Math.cos(a)*r)*s,z=Math.sin(a)*r;const c=rb(M([0x2a1208,0x7a4426,0x3a1a0c][i%3],.5),.09,.26,.09,.02,x*1.02,y*1.02,z*1.02,g);c.rotation.set(i,i*2,i*3)}const p=new T.Mesh(new T.CylinderGeometry(1.08,.75,.75,26,1,true,s>0?0:Math.PI,Math.PI),M(0xff4a8a,.7,{side:2,flatShading:true}));p.position.y=-.78;g.add(p);return g});
const brig=(x,y,z,s,g=0,r=0)=>{BR.visible=true;BR.position.set(x,y,z);BR.scale.setScalar(s);BR.rotation.set(.15,r,0);brH[0].position.x=-g;brH[1].position.x=g;brH[0].rotation.z=g*.18;brH[1].rotation.z=-g*.18};
/* balanca */
const Ba=mk('bal');{link(cy(met,Ba),V(0,-.3,0),V(0,1.55,0),.07);rb(M(0x5a34c8,.5),1.1,.2,.6,.06,0,-.25,0,Ba);el(yel,0,1.6,0,.12,null,null,Ba)}
const BE=new T.Group();BE.position.y=1.6;Ba.add(BE);link(cy(rlM,BE),V(-.75,0,0),V(.75,0,0),.05);
const PRT=[-1,1].map(s=>{const g=new T.Group();Ba.add(g);const q=new T.Mesh(new T.CylinderGeometry(.44,.3,.1,40),rlM);g.add(q);for(const d of[-1,1])link(cy(whi,g),V(d*.38,.05,0),V(0,.62,0),.014);return g});
const SOIS=new T.InstancedMesh(new T.SphereGeometry(1,14,10),bas(0xffffff),120);SOIS.frustumCulled=false;S.add(SOIS);
/* bola cheia de Plutoes */
const NB_=[];for(let k=-7;k<=7;k++)for(let j=-7;j<=7;j++)for(let i=-7;i<=7;i++){const x=(i+(j&1)*.5+(k&1)*.5)*.2,z=(j*.866+(k&1)*.289)*.2,y=k*.163,r=Math.hypot(x,y,z);if(r<1.04&&(r>.62||y>.0)&&z>-.75)NB_.push([x,y,z])}NB_.sort((a,b)=>a[1]-b[1]+.05*(h2(a[0],a[2])-h2(b[0],b[2])));
const EN=new T.InstancedMesh(new T.SphereGeometry(1,14,10),plM,NB_.length);EN.frustumCulled=false;S.add(EN);
const CAS=new T.Mesh(new T.SphereGeometry(1.2,64,48),new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,vertexShader:'varying vec3 n,v;void main(){vec4 w=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-w.xyz);gl_Position=projectionMatrix*w;}',fragmentShader:'varying vec3 n,v;void main(){float f=pow(1.-clamp(dot(n,v),0.,1.),2.4);gl_FragColor=vec4(vec3(1.,.55,.2)*f*1.6,f);}'}));S.add(CAS);
/* 7 e 23 zeros */
const ZR=[...Array(23)].map(()=>{const q=new T.Mesh(new T.TorusGeometry(.105,.042,14,34),rlM);q.castShadow=true;S.add(q);return q});
const G7=new T.Group();S.add(G7);{const m=M(0xff4a6a,.4);link(cy(m,G7),V(-.13,.17,0),V(.12,.17,0),.045);link(cy(m,G7),V(.12,.17,0),V(-.03,-.19,0),.045);for(const[x,y]of[[-.13,.17],[.12,.17],[-.03,-.19]])el(m,x,y,0,.045,null,null,G7)}
/* calculadora com erro e marmita */
const CA=new T.Group();S.add(CA);rb(M(0x6a4af0,.4),.52,.74,.09,.04,0,0,0,CA);{const m=new T.Mesh(new T.PlaneGeometry(.42,.19),bas(0xffffff,{map:canv(256,116,(g)=>{g.fillStyle='#c8f0c0';g.fillRect(0,0,256,116);g.fillStyle='#103018';g.font='900 72px Poppins';g.textAlign='center';g.fillText('ERRO',128,84)})}));m.position.set(0,.22,.05);CA.add(m);for(let i=0;i<12;i++)rb([whi,whi,yel][i%3],.1,.075,.03,.01,-.14+(i%3)*.14,.05-(i/3|0)*.105,.05,CA)}
const LAN=new T.Group();S.add(LAN);{const p=M(0xf0c078,.8),g=M(0x5ac83a,.7),t_=M(0xe83a2a,.6);rb(p,.5,.13,.36,.05,0,.12,0,LAN);rb(g,.54,.05,.4,.02,0,.04,0,LAN);rb(t_,.48,.05,.34,.02,0,-.01,0,LAN);rb(p,.5,.12,.36,.05,0,-.09,0,LAN)}
mk('vaz');
const A_='#2a5ad8',B_='#d8901a';
const CF={nav:[0x03202e,0x0a5a68,2.0,.55,0xfff0dc,3.0,-3.5,5,5.5,0xb8e8f0,0x2a5a6a,1.05,.36],bal:[0x2c0e5a,0xb8447e,.7,.5,0xfff4e4,3.0,-3.5,5,5,0xf0c8ff,0x6a3a8a,1.1,.38],vaz:[0x1c0a48,0x6a2a8a,1.4,.6,0xfff4e4,3.1,-3.5,4,6,0xe0c8ff,0x4a2a7a,1.0,.34]};
const DEF={
abre:{s:'nav',c:[-.15,1.95,8.3,.1,1.62,0],d:[-.1,1.9,7.6,.08,1.6,0],p:'toca',x:'shock',nN:1,B:[1.15,3.05,-8,.36,-.3,0]},
rasga:{s:'nav',c:[-.1,1.9,7.6,.08,1.6,0],d:[.1,1.9,7.0,.1,1.6,0],p:'toca',x:'shock',N:[-.78,2.45,.1,.72],B:[1.15,3.05,-8,.38,-.3,0]},
entorta:{s:'nav',c:[-.4,1.6,7.4,.2,1.55,0],d:[-.2,1.6,6.9,.24,1.58,0],p:'toca',x:'shock',nN:1,B:[1.5,3.3,-8,.4,-.3,0]},
passa:{s:'nav',c:[.2,1.7,8.4,.05,1.75,0],d:[.0,1.75,8.0,.05,1.8,0],p:'cheeks',x:'shock',N:[-.88,1.35,.5,.62],B:[1.25,3.3,-8,.4,-.3,0]},
escolha:{s:'nav',c:[-.3,1.9,6.6,0,1.65,0],d:[-.1,1.85,5.9,0,1.62,0],p:'esc',x:'happy',nN:1,B:[-1.3,3.4,-9,.2,.3,0]},
zesc:{s:'nav',c:[.25,1.8,5.6,.05,1.62,0],d:[.2,1.8,5.2,.05,1.62,0],p:'esc',x:'smug',nN:1,B:[-1.5,3.3,-9,.2,.3,0]},
ndiv:{s:'nav',c:[-.3,1.9,5.7,0,1.7,0],d:[-.1,1.9,5.3,0,1.7,0],N:[-.42,1.8,.2,1.0],B:[1.4,3.2,-9,.22,-.3,0]},
peso:{s:'bal',c:[-.4,1.9,8.3,0,1.55,0],d:[.25,1.8,7.6,0,1.55,0],N:[.05,2.62,.2,.72],B:[-.75,1.62,.05,.135,-.12,0]},
cabem:{s:'nav',c:[.3,1.8,7.2,0,1.75,0],d:[.1,1.8,6.7,0,1.78,0],p:'mede',x:'shock',nN:1,B:[0,3.35,-8,.38,.2,0]},
fila:{s:'vaz',c:[-.3,2.0,8.6,0,1.85,0],d:[.2,2.0,8.1,0,1.85,0],N:[-.8,3.05,.4,.5],B:[0,1.95,-4,.5,-.05,0]},
encher:{s:'vaz',c:[.5,2.5,8.8,0,1.8,0],d:[-.4,2.3,8.3,0,1.8,0],N:[-.98,3.0,.4,.5]},
inventou:{s:'nav',c:[-.2,1.85,5.9,.03,1.62,0],d:[0,1.8,5.4,.05,1.62,0],p:'calc',x:'flat',nN:1,B:[-1.5,3.3,-9,.2,.3,0]},
zeros:{s:'bal',c:[-.4,2.0,7.7,0,1.75,0],d:[.3,1.95,7.3,0,1.75,0],N:[0,1.06,.3,.5]},
segundo:{s:'nav',c:[-.35,1.9,7.6,.1,1.75,0],d:[-.2,1.9,7.1,.1,1.78,0],p:'jogaA',x:'happy',nN:1,B:[1.2,3.2,-8,.32,-.3,0]},
anos:{s:'nav',c:[.2,1.8,7.0,0,1.62,0],d:[0,1.75,6.4,0,1.6,0],p:'calc',x:'flat',N:[-.8,2.42,.1,.6],B:[1.3,3.4,-8,.32,-.3,0]},
macarrao:{s:'nav',c:[.2,1.8,5.8,0,1.55,0],d:[0,1.8,5.4,0,1.55,0],p:'doisA',x:'worry',nN:1,B:[-1.5,3.4,-9,.2,.3,0]},
inteiro:{s:'vaz',c:[-.3,1.9,8.2,0,1.85,0],d:[.2,1.9,7.7,0,1.85,0],N:[-.78,2.75,.4,.62],B:[0,-1.0,-14,1.35,.08,0]},
enche:{s:'nav',c:[-.2,1.85,7.2,.1,1.75,0],d:[0,1.85,6.7,.1,1.78,0],p:'vira',x:'smug',nN:1,B:[1.25,3.3,-8,.34,-.3,0]},
cresce:{s:'vaz',c:[-.2,1.95,8.4,0,1.85,0],d:[.15,1.95,8.0,0,1.85,0],N:[-.82,2.95,.4,.55],B:[.12,1.85,-4,.3,-.06,0]},
enorme:{s:'vaz',c:[.2,1.9,8.4,0,1.8,0],d:[-.1,1.9,8.2,0,1.8,0],p:'panic',x:'shock',nN:1,B:[0,2.15,-6,.12,-.06,0]},
bicho:{s:'nav',c:[0,1.75,7.0,0,1.8,0],d:[0,1.75,6.5,0,1.85,0],p:'cheeks',x:'shock',nN:1,B:[0,3.55,-6,.5,.04,0]},
fim:{s:'nav',c:[-.15,1.9,7.4,.08,1.66,0],d:[-.05,1.9,7.0,.08,1.66,0],p:'esc',x:'worry',nN:1,B:[-1.0,3.15,-8,.36,.2,0]}};
const SH=L.map(l=>({k:l.k,...DEF[l.k]}));
const st=L.map((l,i)=>i?l.t-.12:0);st.push(D.frames/D.fps);
/* contador da Nina girando: de proposito, sem numero que de para ler */
const roda=(y,k,t)=>{if(k<=0)return;o.save();o.translate(W/2,y);o.scale(k,k);o.fillStyle='#0b1a3a';o.strokeStyle='#4df3ff';o.lineWidth=8;o.beginPath();o.roundRect(-330,-70,660,140,34);o.fill();o.stroke();o.save();o.beginPath();o.roundRect(-310,-56,620,112,24);o.clip();o.font='900 92px Poppins';o.textAlign='center';for(let j=0;j<7;j++){const v=t*(5+j*4.5);for(let g=0;g<4;g++){const q=(v+g/4*2.2)%2.2;o.globalAlpha=.42;o.fillStyle='#4df3ff';o.fillText(String(Math.floor(h2(j+g*7,Math.floor(v))*10)),-252+j*84,mix(-90,150,q/2.2))}}o.restore();o.restore();txt('PLUTÕES PERDIDOS',W/2,y-92*k,'800 40px Poppins','#fff',12)};
/* FRAME */
window.draw=(f,cover)=>{const t=f/D.fps;let i=0;while(i<SH.length-1&&t>=st[i+1])i++;const s=SH[i],a=t-st[i],du=st[i+1]-st[i];
 const u=cl(a/du),k=s.k,sc=s.s,env=(D.env[f]||0)*.6+(D.env[f+1]||0)*.4,e=u*(1.6-.6*u),is=(...l)=>l.includes(k);
 for(const n in sets)sets[n].visible=n==sc;const wz=L[i].w!='n',on=t>=L[i].t-.03&&t<L[i].t+L[i].d,talkZ=wz&&on,talkN=!wz&&on;
 const cp=s.c.map((v,j)=>mix(v,s.d[j],e)),po=V(cp[0],cp[1],cp[2]),lo=V(cp[3],cp[4],cp[5]);if(cover){po.set(-.1,2.0,8.0);lo.set(.1,1.95,0)}po.sub(lo).multiplyScalar(1.06).add(lo);if(k!='rasga')po.lerp(lo,.12*Math.exp(-a*7)*(i?1:0));
 const sk={abre:.014,rasga:.02,entorta:.03,passa:.07*Math.exp(-((u-.45)**2)*18),enorme:.02}[k]||0;
 po.x+=Math.sin(t*61)*sk+Math.sin(t*.9)*.03;po.y+=Math.cos(t*53)*sk+Math.sin(t*.7)*.02;cam.position.copy(po);cam.up.set(is('abre','rasga','entorta')?-.07+Math.sin(t*1.5)*.02:Math.sin(t*.8)*.015,1,0);cam.lookAt(lo);cam.updateMatrixWorld();sky.position.copy(cam.position);
 const c=CF[sc];U.a.value.set(c[0]);U.b.value.set(c[1]);U.s.value=c[2];U.n.value=c[3];U.t.value=t;U.be.value=0;key.color.set(c[4]);key.intensity=c[5];key.position.set(c[6],c[7],c[8]);key.target.position.set(0,1,0);hemi.color.set(c[9]);hemi.groundColor.set(c[10]);hemi.intensity=c[11];S.environmentIntensity=c[12];S.fog=null;rim.color.set(0xffa860);rim.intensity=2.4;rim.position.set(3,3,-4);lamp.intensity=.4;nl.distance=3;
 for(const q of[...FL_,...FM,duck,PT,PI_,TL,PF,GP,OL,SC,BR,SOIS,EN,CAS,G7,CA,LAN,...ZR,...RF_.a,...RF_.b,...RF_.c])q.visible=false;FOG.intensity=0;scf.visible=false;beard(0,t);
 const fr_=is('abre','rasga','entorta','passa');RB_.a[0].parent.children;[...RB_.a,...RB_.b,...RB_.c].forEach(q=>q.visible=!fr_);
 Z.visible=!!s.p;N.visible=!!s.N&&!cover;if(N.visible){N.position.set(...s.N.slice(0,3));N.scale.setScalar(s.N[3])}
 const fl=.06*Math.sin(t*1.7);let voa=0;Z.scale.setScalar(1);Z.position.set(0,0,0);Z.rotation.set(0,0,0);let x=E_[s.x||'flat'],p=P[s.p||'idle'];
 /* buraco negro */
 BH.visible=bhG.visible=false;bhM.uniforms.t.value=t*1.4;bhM.uniforms.dq.value=1;HP=null;if(s.B){const b=[...s.B];if(k=='cresce'){const n=5,g=Math.floor(u*n),q=u*n-g;b[3]=.3+.028*g+.05*Math.sin(Math.PI*cl((q-.72)/.28))+.028*ss(.72,1,q)}if(k=='enorme')b[3]=.12+1.15*ss(.12,.95,u)**1.5;if(k=='bicho')b[3]*=1+.03*Math.sin(t*7);HP=b;hole(...b)}
 const HB_=HP?V(HP[0],HP[1],HP[2]+.5):null;
 if(is('abre','rasga','entorta')||k=='passa'){const bk=k=='abre'?.0+.12*u:k=='rasga'?mix(.12,.35,u):k=='entorta'?mix(.35,1,ss(0,.8,u)):1;const h=setR(RF_,.86,k=='passa'?-.75:.72,bk+.02*Math.sin(t*23),.055);[...RF_.a,...RF_.b,...RF_.c].forEach(q=>q.visible=true);
  if(k!='passa'){voa=1;const an=k=='abre'?-.34:k=='rasga'?mix(-.34,-.5,u):mix(-.5,-.85,u);Z.rotation.set(0,.12,an+.03*Math.sin(t*9));Z.position.set(-.38+(k=='entorta'?-.12:0),.16+.03*Math.sin(t*7)+(k=='entorta'?.28*u:0),0);Z.updateMatrixWorld(true);const lh=Z.worldToLocal(h.clone().add(V(0,.04,.0)));const el_=V(-.62,.98,.3).lerp(lh,.35);
   p=[[el_.x-.1,el_.y,el_.z],[lh.x,lh.y,lh.z],[.7,1.12,.15],[.86,1.45,.4],0,0];
   if(k!='entorta'){const hw=Z.localToWorld(V(.86,1.45,.4));SC.visible=true;const tear=k=='abre'?mix(.75,1,u):mix(1,1.45,ss(0,.5,u));SC.position.copy(hw).add(V(.03,-.5,.12));SC.rotation.set(.1,-.35,-.25+.08*Math.sin(t*11));SC.scale.set(.92*(k=='rasga'?1-.22*u:1),.95,.9*(k=='rasga'?1-.3*u:1));RG.scale.setScalar(tear);rgF.forEach((q,j)=>q.rotation.x=.5+.5*Math.sin(t*19+j));const m=SC.localToWorld(V(.42,.08,.38));fluxo(k=='abre'?26:42,m,HB_,t+3,k=='abre'?.42:.5,.15,.9)}
   else{fluxo(18,V(.75,1.9,.5),HB_,t+3,.5,.15,.9,(.5*(st[i]+3))+1.1);SC.visible=true;const q=ss(0,.75,u);SC.position.set(mix(.75,1.4,q),mix(1.45,3.2,q),mix(.4,-7,q));SC.rotation.set(t*3,t*2,t*4);SC.scale.setScalar(.8*(1-ss(.8,1,q)*.999))}}
  else{Z.position.set(-.1,-.34*ss(0,.12,u)*(1-ss(.8,1,u)),0);const v=u;GP.visible=true;GP.position.set(mix(-5.2,HB_.x,ss(0,.92,v)),mix(3.0,HB_.y,v),mix(.6,HB_.z,ss(.1,.95,v)));GP.scale.setScalar(1.75*(1-ss(.78,.96,v)*.9995));GP.rotation.set(.1,mix(-.9,.35,u),.15);x=u<.75?E_.shock:E_.worry}}
 if(is('escolha','zesc')){if(k=='escolha'){PF.visible=a<1.55;if(a>1.3){const z=pop(a-1.35)||.001;brig(.64,1.5,.75,.23*z,0,t*.6);x=a<1.7?E_.happy:E_.flat}}else{const q=ss(.35,.9,a);brig(mix(.64,.1,q),mix(1.5,1.56,q),mix(.75,.95,q),.23*(1-ss(.75,1,q)*.999),0,0);p=[p[0],p[1],mix3(p[2],[.55,.95,.35],q),mix3(p[3],[.14,1.42,.7],q),0,0];x=q>.8?E_.smug:E_.happy}}
 if(k=='ndiv'){const g=.45*ss(.15,.5,a);brig(.46,1.66+.03*Math.sin(t*3),.4,.23,g+.001,-.3)}
 Ba.visible=k=='peso';if(k=='peso'){const w=.06*Math.sin(t*2.2)*Math.exp(-a*.5);BE.rotation.z=w;PRT.forEach((g,j)=>{const d=j?1:-1;g.position.set(d*.75*Math.cos(w),1.6+d*.75*Math.sin(w)-.62,0)});SOIS.visible=true;let n=0;for(let l=0;l<9;l++){const r=.40*(1-l/9.5);const c_=Math.max(1,Math.round(24*(1-l/9)**1.3));for(let j=0;j<c_&&n<120;j++,n++){const an=j*2.4+l,rr=r*Math.sqrt((j+.5)/c_),z=.072*ss(0,.25,a-.02*n+.3);sety(SOIS,n,PRT[1].position.x+Math.cos(an)*rr,PRT[1].position.y+.12+l*.095+Math.max(0,.6*(1-ss(0,.25,a-.02*n+.3))),Math.sin(an)*rr,z+1e-4,z+1e-4,z+1e-4);SOIS.setColorAt(n,cc(0xfff0a0,0xffa020,h2(n,2)))}}SOIS.count=n;SOIS.instanceMatrix.needsUpdate=true;SOIS.instanceColor.needsUpdate=true;FOG.color.set(0xffc040);FOG.position.set(.75,1.8,1);FOG.intensity=4}
 if(k=='cabem'){Z.position.y=.0;p=p.map((q,j)=>j==1||j==3?[q[0],q[1]+.05*Math.sin(t*9),q[2]]:q)}
 if(k=='fila'){PI_.visible=true;PI_.count=11;const R0=1.045;for(let j=0;j<11;j++){const z=.105*pop(a-.15-j*.13)+1e-4,X=mix(-R0,R0,j/10);if(j==7){duck.visible=true;duck.position.set(X,1.87,-2.55);duck.scale.setScalar(z*4.6);duck.rotation.set(0,-.3,0)}const q=j==7?1e-4:z;sety(PI_,j,X,1.97+.015*Math.sin(t*4+j),-2.6,q,q,q,0,.35*Math.sin(t+j),.1*Math.sin(t*2+j))}PI_.instanceMatrix.needsUpdate=true}
 if(k=='encher'){EN.visible=CAS.visible=true;CAS.position.set(0,1.88,0);const n=NB_.length;for(let j=0;j<n;j++){const q=NB_[j],d=cl((a-.1-j/n*1.9)/.22),z=.103*(d>0?1:0)+1e-4;sety(EN,j,q[0],1.88+q[1]+(1-d)*(1-d)*1.3,q[2],z,z,z,h2(j,1)-.5,(h2(j,2)-.5)*1.4,h2(j,3)-.5)}EN.instanceMatrix.needsUpdate=true}
 if(k=='inventou'){CA.visible=true}
 if(k=='zeros'){for(let j=0;j<24;j++){const X=-.88+(j%6)*.352,Y=2.72-(j/6|0)*.42,z=j?pop(a-1.0-j*.055):pop(a-.55);const q=j?ZR[j-1]:G7;q.visible=z>0;q.position.set(X,Y+.02*Math.sin(t*4+j),0);q.scale.set(z*(j?.92:1.05),z*(j?1.25:1.05),z);q.rotation.y=.25*Math.sin(t*2+j*.5)}}
 if(k=='segundo'){const T0=.95,n=Math.floor(a/T0),q=a/T0-n,w=ss(.1,.42,q)*(1-ss(.75,1,q));p=p.map((v,j)=>Array.isArray(v)?v.map((z,m)=>mix(z,P.jogaB[j][m],w)):v);PF.visible=q<.34;if(!PF.visible){const v=ss(.3,1,q),A=V(.95,1.6,.6);GP.visible=true;GP.position.set(mix(A.x,HB_.x,v),mix(A.y,HB_.y,v)+.9*Math.sin(Math.PI*v),mix(A.z,HB_.z,v));GP.scale.setScalar(.2*(1-ss(.82,.98,v)*.9995));GP.rotation.set(0,-t*4,0)}Z.rotation.z=-.06*w}
 if(k=='anos'){beard(mix(.15,1.15,ss(0,.7,u)),t,1);LAN.visible=true}
 if(k=='macarrao'){PF.visible=true;const q=.5+.5*Math.sin(a*5-1.2);p=[p[0],[-.5-.28*q,1.06,.64],p[2],[.5+.28*q,1.06,.64],0,0]}
 if(k=='inteiro'){const v=ss(.05,.95,u);GP.visible=true;GP.position.set(mix(.35,.05,v),mix(2.35,1.25,v),mix(0,-10,v));GP.scale.setScalar(mix(.62,.5,v)*(1-ss(.9,1,v)*.9995));GP.rotation.set(.1,.3*Math.sin(t),.1);GP.material.color.setRGB(1,1-.75*ss(.6,.95,v),1-.85*ss(.6,.95,v))}else GP.material.color.set(0xffffff);
 if(k=='enche'){SC.visible=true;const y=2.62;SC.position.set(.1,y,.45);SC.rotation.set(.2,0,-2.0+.08*Math.sin(t*9));SC.scale.setScalar(.8);RG.scale.setScalar(.6);fluxo(30,V(.62,2.35,.5),HB_,t+3,.55,.14,.7)}
 if(k=='cresce'){const n=5,g=Math.floor(u*n),q=u*n-g,v=ss(0,.8,q);GP.visible=true;GP.position.set(mix(g%2?1.9:-1.9,HP[0],v),mix(3.4,HP[1]-.32*HP[3]*2.4,v),mix(-1,HP[2]+.7,v));GP.scale.setScalar(.2*(1-ss(.78,.98,v)*.9995));GP.rotation.set(0,t*2,0);olhos(q>.25&&q<.8?1.1:.25,g%2?1-v:v-1,.7*(1-v),t)}
 if(k=='enorme'){voa=1;const v=ss(.1,1,u);Z.scale.setScalar(mix(.62,.34,v));Z.position.set(.25*Math.sin(t*2),mix(.75,.95,v),mix(.5,1.2,v));Z.rotation.set(0,.3*Math.sin(t*3),.35*Math.sin(t*4));olhos(.5+.6*v,Math.sin(t*2)*.4,-1,t)}
 if(k=='bicho'){olhos(.55+.35*Math.sin(t*8),0,-1,t)}
 if(k=='fim'){setR(RF_,.7,-1.45,.0,.04);PF.visible=true;olhos(.45+.3*Math.sin(t*6),1,-.9,t);if(a>1.75)x=a<2.7?E_.smug:E_.happy}
 const en=ss(0,.16,a);p=p.map((q,j)=>Array.isArray(q)&&!voa&&i?q.map((v,m)=>mix(P.idle[j][m],v,.35+.65*en)):q);
 arms(p,t,is('abre','rasga','entorta'));
 if(Z.visible){const b_=Math.sin(t*2.4)*.012;body.scale.set(1-b_*.5,1+b_,1);HD.position.y=1.72+b_*1.5+(talkZ?env*.03:0);
  const lk={abre:[.8+.1*Math.sin(t*6),-.05],rasga:[a<1.2?.8:.55,.2],entorta:[-.75,-.6],passa:[mix(-.9,.9,u),.9],escolha:a<1.45?[.6,-.3]:[.5*Math.sin(t*2.4),-.05],zesc:[.55*Math.sin(t*6),0],cabem:[.1,.9],inventou:a<1.3?[.5,-.7]:[-.1,.05],segundo:[.8,.4],anos:[0,-.1],macarrao:[0,-.6],enche:[.7,.35],enorme:[0,1],bicho:[a<.7?0:.1,a<.7?.1:1],fim:a<1.7?[-.75,.5]:[.0,0]}[k]||[0,0];
  HD.rotation.set(-lk[1]*.2+(talkZ?Math.sin(t*6)*.025:0),lk[0]*.42+cam.position.x*.1+Math.sin(t*1.1)*.03,Math.sin(t*1.7)*.03);
  LG.forEach(l=>{const w=Math.sin(t*(voa?9:1.6)+(l.s>0?0:2))*(voa?.12:0);l.b.position.set(l.s*(voa?.2:.23),voa?.08+w*.6:.13,voa?w:.05);l.b.rotation.x=voa?.5:0;link(l.a,V(l.s*.18,.55,0),V(l.b.position.x,l.b.position.y+.07,l.b.position.z-.05),.145)});
  const bl=(t*.37+.13)%1<.045||(t*.61+.4)%1<.03?.1:1;eyes.forEach(([g,q])=>{g.scale.y=x.e*(i==0&&a<.3?1:bl);g.scale.x=mix(1,x.e,.5);q.position.set(lk[0]*.045,cl(lk[1],-1,1)*.045,0)});brows.forEach((q,j)=>{const m=j?1:-1;q.position.y=.215+x.b+(talkZ?env*.012:0);q.rotation.z=Math.PI/2+m*x.r});
  mouth(x.w*(talkZ?1-env*.18:1),x.s,talkZ?.012+env*.12:x==E_.shock?.07:x==E_.happy?.05:0);cheek.forEach(q=>q.visible=k=='zesc'&&a>.85)}
 Z.updateMatrixWorld(true);const hd=j=>Z.localToWorld(AR[j].h.position.clone());
 if(PF.visible){const h=hd(1);let sx=1;if(k=='macarrao'){const g=hd(0);PF.position.copy(g).add(h).multiplyScalar(.5).add(V(0,.05,.1));sx=g.distanceTo(h)/.72;PF.scale.set(.31*sx,.31/Math.sqrt(sx),.31/Math.sqrt(sx))}else{PF.position.copy(h).add(V(.03,.27,.08));PF.scale.setScalar(k=='segundo'?.2:.23)}PF.rotation.set(0,.25*Math.sin(t*3)-.1,.08*Math.sin(t*5));pfE.forEach(g=>g.scale.y=(t*.5)%1<.06?.1:1);pfM.scale.y=.05+.03*Math.sin(t*9)}
 if(CA.visible){CA.position.copy(hd(1)).add(V(-.0,.36,.12));CA.rotation.set(-.1,-.15,.08)}
 if(LAN.visible){LAN.position.copy(hd(1)).add(V(0,.2,.12));LAN.rotation.set(.35,.3,.1)}
 if(N.visible){nl.intensity=.4;N.position.y+=Math.sin(t*2.3)*.045;N.lookAt(mix(N.position.x,cam.position.x,.8),cam.position.y,cam.position.z);N.rotation.z+=Math.sin(t*1.9)*.07;nb.forEach((q,j)=>{const v=talkN?.02+env*.075*(.5+.5*Math.sin(t*31+j*1.7)):.012;q.scale.set(.02,v,.012)});const q=(t*.43)%1<.04?.15:1;ne.forEach(m=>m.scale.y=.045*q)}else nl.intensity=0;nl.position.set(0,0,.5);
 R.render(S,cam);o.drawImage(R.domElement,0,0,W,H);
 const vg=o.createRadialGradient(W/2,H*.45,H*.3,W/2,H*.5,H*.72);vg.addColorStop(0,'rgba(5,3,25,0)');vg.addColorStop(1,'rgba(5,3,25,.25)');o.fillStyle=vg;o.fillRect(0,0,W,H);
 if(cover){txt(cover[0],W/2,290,`900 ${cover[2]||140}px Poppins`,'#fff',30);txt(cover[1],W/2,460,`900 ${cover[3]||150}px Poppins`,'#ffd23d',32);return}
 if(t<3.4)qbox(t,t<.3?mix(.92,1,ss(0,.3,t)):1-ss(3.2,3.4,t)*.999);
 const sub=(s,y=400)=>txt(s,W/2,y,'800 50px Poppins','#fff',14);
 if(k=='rasga')roda(236,pop(t-3.7),t);if(k=='entorta')roda(236,1,t);
 if(k=='passa')pill('PLUTÃO DE VERDADE',270,pop(a-.9),'#7a3cf0',68);
 if(k=='escolha'){if(a<1.35)pill('SOBROU 1!',270,pop(a-.1),'#ff3d5a',78);else opc('DIVIDE','ESCONDE',pop(a-1.5),-1,A_,B_)}
 if(k=='zesc')opc('DIVIDE','ESCONDE',1,1,A_,B_);if(k=='ndiv')opc('DIVIDE','ESCONDE',1,0,A_,B_);
 if(k=='peso'){big('36 BILHÕES',300,pop(a-1.9),'#ffd23d',138);if(a>1.95)sub('DE SÓIS',385)}
 if(k=='fila'){big('90 MILHÕES',300,pop(a-1.6),'#ffd23d',138);if(a>1.65)sub('LADO A LADO',385)}
 if(k=='encher'){big('700 SEXTILHÕES',290,pop(a-1.5),'#ffd23d',112);if(a>1.55)sub('SEM CONTAR OS VÃOS',375)}
 if(k=='segundo'){const n=Math.min(2,Math.floor(a/.95)+1);big(`${n}`,330,pop(a-(n-1)*.95),'#ffd23d',210)}
 if(k=='anos'){big('+20 QUATRILHÕES',290,pop(a-1.6),'#ffd23d',104);if(a>1.65)sub('DE ANOS',375)}
 if(k=='inteiro')pill('ENTRA INTEIRO!',270,pop(a-2.4),'#e0501a',76);
 if(k=='cresce'){if(a<1.1)big('NUNCA!',310,pop(a-.05),'#ff5a6a',170);else pill('ELE CRESCE!',270,pop(a-1.1),'#e0501a',80)}
 if(k=='enorme'){big('130 MIL VEZES',290,pop(a-1.4),'#ffd23d',122);if(a>1.45)sub('MAIOR (CONTA NOSSA)',375)}
 if(k=='fim'){const m=1.72;if(a>.15&&a<m)pill('SEGUE O ZÉ',270,pop(a-.15)*(1+.03*Math.sin(t*7)),'#ff3d5a',78);if(a>=m)opc('DIVIDE','ESCONDE',pop(a-m),a<m+.35?-1:1,A_,B_)}
 captions(i,t)};
const mix3=(a,b,k)=>a.map((v,j)=>mix(v,b[j],k));
window.shots=st;draw(0);window.ready=true;
