/* V23: e se voce soltasse pipa em cada planeta */
Object.assign(P,{segura:[[-.6,.95,.25],[-.62,1.35,.5],[.66,1.25,.18],[.74,1.72,.32],0,0],linha:[[-.6,.88,.3],[-.2,1.02,.72],[.62,1.05,.3],[.42,1.36,.66],0,0],puxando:[[-.72,1.68,.12],[-.17,2.46,.08],[.72,1.68,.12],[.17,2.5,.08],0,0],carr:[[-.58,.88,.36],[-.2,1.0,.8],[.58,.88,.36],[.2,1.0,.8],0,0],baixo:[[-.62,.8,.1],[-.6,.5,.2],[.62,.8,.12],[.66,.48,.3],0,0]});
/* pipa: papel que balanca e derrete, varetas, rabiola e linha */
const pT=(a,b,c)=>canv(256,320,g=>{g.fillStyle=a;g.fillRect(0,0,256,320);g.fillStyle=b;g.beginPath();g.moveTo(128,0);g.lineTo(256,122);g.lineTo(128,122);g.fill();g.beginPath();g.moveTo(0,122);g.lineTo(128,122);g.lineTo(128,320);g.fill();g.fillStyle=c;g.beginPath();g.arc(128,122,34,0,7);g.fill();g.fillStyle='#1c1440';for(const x of[116,140]){g.beginPath();g.arc(x,116,5,0,7);g.fill()}g.lineWidth=5;g.strokeStyle='#1c1440';g.lineCap='round';g.beginPath();g.arc(128,122,15,.35,2.8);g.stroke()});
const PU_=13,PV_=19,hw=v=>.5*Math.min(v/.62,(1-v)/.38);
const mkP=(a,b,c,tail=true)=>{const G=new T.Group();S.add(G);const g=new T.PlaneGeometry(1,1,PU_-1,PV_-1),uv=g.attributes.uv;for(let j=0;j<PV_;j++)for(let i=0;i<PU_;i++){const u=i/(PU_-1)*2-1,v=1-j/(PV_-1);uv.setXY(j*PU_+i,.5+u*hw(v),v)}const q=new T.Mesh(g,new T.MeshStandardMaterial({map:pT(a,b,c),roughness:.55,side:2,emissive:0xffffff,emissiveMap:pT(a,b,c),emissiveIntensity:.22}));q.frustumCulled=false;q.castShadow=true;G.add(q);const v1=cy(wood,G),h1=cy(wood,G);link(v1,V(0,-.62,-.02),V(0,.64,-.02),.018);link(h1,V(-.5,.156,-.03),V(.5,.156,-.03),.016);
 const R_=[];if(tail)for(let i=0;i<15;i++){const w=new T.Group();S.add(w);const m=M([0xff3d8a,0xffd21f,0x22c8f0][i%3],.6,{side:2,emissive:[0xff3d8a,0xffd21f,0x22c8f0][i%3],emissiveIntensity:.18});for(const s of[-1,1]){const f=new T.Mesh(new T.ConeGeometry(.05,.13,8),m);f.position.x=s*.06;f.rotation.z=s*Math.PI/2;f.scale.z=.4;w.add(f)}R_.push(w)}
 return{G,q,v1,h1,R_}};
const PI_=mkP('#ff2f7d','#ffd21f','#ffffff'),WL=mkP('#1fc8f0','#ffd21f','#ffffff',false),WR=mkP('#ff2f7d','#1fc8f0','#ffffff',false);
const wav3=(x,y)=>Math.sin(x*7.3+1)*.5+Math.sin(x*13.1+2)*.3+Math.sin(x*23+y*2)*.2;
function pipa(K,t,{p,r=[0,0,0],s=1,m=0,fl=.03,td=[0,-1,0],tw=.06,n=15,rip=0}){K.G.visible=true;K.G.position.set(...p);K.G.rotation.set(...r);K.G.scale.setScalar(s);const a=K.q.geometry.attributes.position;for(let j=0;j<PV_;j++)for(let i=0;i<PU_;i++){const u=i/(PU_-1)*2-1,v=1-j/(PV_-1);let x=u*hw(v),y=(v-.5)*1.28,z=.10*u*u*-1+fl*Math.sin(u*4+t*13+v*5)*(1-v*.4);if(m){const d=m*(.25+.75*cl(.5+wav3(u*.5+.2,1)))*(1-v*.72);y-=d*.95;x*=1-.32*m*(1-v)+.0;x+=.02*m*Math.sin(y*9+t*2);z+=.08*m*Math.sin(v*7+u*3)+.05*m}a.setXYZ(j*PU_+i,x,y,z)}a.needsUpdate=true;K.q.geometry.computeVertexNormals();
 K.G.updateMatrixWorld();const b=K.G.localToWorld(V(0,m?-.66-.35*m:-.64,0)),D_=V(...td).normalize(),up=Math.abs(D_.y)>.8?V(1,0,0):V(0,1,0);K.R_.forEach((w,i)=>{w.visible=i<n;const k=(i+1)*.135*s;w.position.copy(b).addScaledVector(D_,k).addScaledVector(up,Math.sin(i*.75-t*7)*tw*(.3+i*.12)*s);w.position.z+=Math.cos(i*.6-t*5)*tw*.5*s;w.scale.setScalar(s*(1-.02*i));w.rotation.set(0,Math.sin(t*4+i)*.5,Math.atan2(D_.y,D_.x)+Math.PI/2+Math.sin(i*.75-t*7)*.4)})}
const LI=[...Array(18)].map(()=>{const q=new T.Mesh(CG,bas(0xffffff));q.frustumCulled=false;S.add(q);return q});
const linha=(a,b,sag=0,r=.009)=>{const p=k=>{const v=a.clone().lerp(b,k);v.y-=sag*Math.sin(Math.PI*k);return v};LI.forEach((q,i)=>{q.visible=true;link(q,p(i/18),p((i+1)/18),r)})};
const anchor=K=>K.G.localToWorld(V(0,.12,.02));
/* pingos de pipa derretida */
const goo=M(0xff2f7d,.25,{emissive:0xff2f7d,emissiveIntensity:.25}),GO=new T.InstancedMesh(new T.SphereGeometry(1,12,10),goo,24);GO.frustumCulled=false;S.add(GO);
const SPL=new T.Group();HD.add(SPL);{el(goo,.06,.585,.16,.24,.075,.2,SPL);for(const[x,l]of[[-.1,.16],[.05,.27],[.2,.2]]){el(goo,x,.53-l*.5,.42+.06-Math.abs(x)*.12,.05,l*.62,.045,SPL);el(goo,x,.5-l,.52+.05-Math.abs(x)*.12,.062,.075,.055,SPL)}}
const DR1=new T.Mesh(SG,goo);S.add(DR1);
/* vento e poeira */
const WI=new T.InstancedMesh(new T.SphereGeometry(1,8,6),bas(0xffffff,{transparent:true,opacity:.5,depthWrite:false}),110);WI.frustumCulled=false;S.add(WI);
const d3_=new T.Object3D();const pin=(m,i,x,y,z,s,sx)=>{d3_.position.set(x,y,z);d3_.scale.set(Math.max(s*(sx||1),.0001),Math.max(s,.0001),Math.max(s,.0001));d3_.rotation.set(0,0,0);d3_.updateMatrix();m.setMatrixAt(i,d3_.matrix)};
const vento=(t,v,s,L_,c,op,n=110)=>{WI.visible=true;WI.material.color.set(c);WI.material.opacity=op;for(let j=0;j<110;j++){const k=(h2(j,1)+t*v*(.7+.6*h2(j,2)))%1;pin(WI,j,mix(-6,6,k),.2+5*h2(j,3)+.1*Math.sin(t*2+j),1.6-7*h2(j,4),j<n?s*(.5+h2(j,5)):0,L_)}WI.instanceMatrix.needsUpdate=true};
const DU=[...Array(16)].map((_,i)=>{const q=new T.Sprite(new T.SpriteMaterial({map:glowT,color:0xe09a60,transparent:true,depthWrite:false,opacity:.3}));S.add(q);return q});
const poeira=(t,v,o_)=>DU.forEach((q,i)=>{q.visible=true;const k=(i/16+t*v*(.8+.4*h2(i,2)))%1;q.position.set(mix(-8,8,k),.4+2.6*h2(i,5),-1.2-5*h2(i,7));q.scale.setScalar(2.4+2.4*h2(i,9));q.material.opacity=o_*Math.sin(k*3.14)});
/* Marte */
const Ma=mk('mar');gnd(Ma,0xc4562a,.8,4,9);rocks(Ma,0x8a3c20,18,21);mts(Ma,[0xa84e2c,0xc06a40,0x8e4226],9,4,5);glow(0xfff0d8,3.2,Ma,5,13,-40,1);
/* Tita: neblina, lago de metano e Saturno */
const Ti=mk('tit');gnd(Ti,0xa8641e,.6,0,14);rocks(Ti,0x7a4a1c,14,33);mts(Ti,[0xc07c2c,0xa86a24],9,12,4);{const l=new T.Mesh(new T.CircleGeometry(1,60),M(0x4a2408,.08,{metalness:.35}));l.rotation.x=-Math.PI/2;l.scale.set(5.5,3.2,1);l.position.set(.3,.13,-6.2);Ti.add(l)}
const saT=ptex((x,y,z)=>lm([238,196,120],[196,142,74],Math.sin(y*19+fb(x*2,y*4,z*2)*3)*.5+.5),512,256),SAT=new T.Group();Ti.add(SAT);{const q=new T.Mesh(new T.SphereGeometry(1,48,32),new T.MeshBasicMaterial({map:saT,transparent:true,opacity:.6,fog:false}));SAT.add(q);const r=rings(SAT,[[1.3,1.62,0xffe2a8,.55],[1.67,2.1,0xf0c888,.5],[2.16,2.3,0xffe2a8,.35]]);r.rotation.x=-1.3;r.children.forEach(q=>q.material.fog=false);SAT.position.set(-3.6,14.0,-42);SAT.scale.setScalar(2.3);SAT.rotation.z=.3}
/* campo de 1899 e pipa de duas asas */
const Ca=mk('cam');gnd(Ca,0x68b83e,.7,0,25);mts(Ca,[0x4a9a3a,0x5cae48,0x3e8a38],9,16,2.6);for(let i=0;i<9;i++){const x=(i%2?1:-1)*(2.4+h2(i,1)*5),z=-6-h2(i,2)*10,g=new T.Group();g.position.set(x,0,z);Ca.add(g);link(cy(wood,g),V(0,0,0),V(0,1.2,0),.12);for(let j=0;j<4;j++)el(M(j%2?0x2f8a34:0x3fa040,.9),(h2(i,j)-.5)*.9,1.5+h2(j,i)*.8,(h2(i,j+5)-.5)*.6,.62,.55,.6,g)}
for(let i=0;i<5;i++)for(let j=0;j<4;j++)el(bas(0xffffff,{transparent:true,opacity:.85}),-9+i*5+j*1.1,9+h2(i,1)*4+.3*h2(j,i),-32,1.2,.6+.3*h2(i,j),.6,Ca).castShadow=false;
const BP=new T.Group();S.add(BP);{const w=M(0xf6ecd2,.8,{side:2});for(const y of[-.27,.27]){const q=new T.Mesh(new RB(1.6,.03,.42,3,.012),w);q.position.y=y;q.castShadow=true;BP.add(q);link(cy(wood,BP),V(-.8,y+.01,.2),V(.8,y+.01,.2),.017);link(cy(wood,BP),V(-.8,y+.01,-.2),V(.8,y+.01,-.2),.017)}for(const x of[-.72,-.25,.25,.72])for(const z of[-.17,.17])link(cy(wood,BP),V(x,-.27,z),V(x,.27,z),.015);link(cy(wood,BP),V(0,0,-.2),V(0,0,-.75),.014);const f=new T.Mesh(new RB(.7,.025,.24,3,.01),w);f.position.set(0,0,-.8);BP.add(f)}
/* helicoptero de Marte */
const HE=new T.Group();S.add(HE);const RO=[];{const b=rb(M(0xc8b070,.4,{metalness:.3}),.42,.36,.42,.04,0,0,0,HE);link(cy(met,HE),V(0,.18,0),V(0,.86,0),.022);for(let i=0;i<4;i++){const a=i*1.571+.785;link(cy(dk,HE),V(Math.cos(a)*.18,-.1,Math.sin(a)*.18),V(Math.cos(a)*.62,-.62,Math.sin(a)*.62),.016);el(dk,Math.cos(a)*.62,-.62,Math.sin(a)*.62,.035,null,null,HE)}for(const y of[.42,.6]){const g=new T.Group();g.position.y=y;HE.add(g);for(const s of[-1,1])rb(dk,.95,.018,.1,.008,s*.5,0,0,g);RO.push(g);const d=new T.Mesh(new T.CircleGeometry(1,40),bas(0xffffff,{transparent:true,opacity:.13,side:2,depthWrite:false}));d.rotation.x=-Math.PI/2;d.position.y=y;HE.add(d)}rb(M(0x2348a8,.3),.5,.03,.3,.01,0,.88,0,HE)}
const SW=new T.Mesh(new RB(.17,.012,.17,2,.005),M(0xfff4d8,.9,{emissive:0xffe8b0,emissiveIntensity:.5}));HE.add(SW);SW.position.set(.1,.855,.05);const GSW=glow(0xffe08a,.6,HE,.1,.82,.08,.7);
/* nuvem do Ze em Netuno, pedacos e carretel */
const NU=new T.Group();Ne.add(NU);for(let i=0;i<9;i++)el(nc[i%3],(i-4)*.28,-.32-.08*Math.abs(i-4)*.6,(h2(i,2)-.5)*.5,.42,.3,.45,NU).castShadow=false;
const PC=new T.InstancedMesh(new T.CircleGeometry(1,3),M(0xffffff,.6,{side:2,emissive:0xffffff,emissiveIntensity:.15}),46);PC.frustumCulled=false;for(let i=0;i<46;i++)PC.setColorAt(i,new T.Color([0xff2f7d,0xffd21f,0xffffff][i%3]));S.add(PC);
const CR=new T.Group();Z.add(CR);{const a=cy(wood,CR);link(a,V(-.24,0,0),V(.24,0,0),.05);const b=cy(whi,CR);link(b,V(-.1,0,0),V(.1,0,0),.1);for(const s of[-1,1]){const c=cy(redM,CR);link(c,V(s*.1,0,0),V(s*.13,0,0),.15)}link(cy(whi,CR),V(.03,.1,.04),V(.06,.34,.12),.008);link(cy(whi,CR),V(.06,.34,.12),V(.16,.4,.12),.008)}
const CF={ven:[0xa8480c,0xffb648,0,0,0xffe2a8,3.0,-3,6,5,0xffd08a,0x8a3a10,1.0,.35],mar:[0x9a6a5a,0xf4bc90,0,0,0xffeed6,3.1,-4,6,5,0xffd8b8,0x9a4a28,1.0,.35],net:[0x08165a,0x3a86f0,.4,0,0xe6f2ff,2.9,-4,6,5,0xa8d0ff,0x2a4ab0,1.0,.35],tit:[0x8a4a10,0xf4b048,0,0,0xffe0a0,2.7,-3,5,6,0xffd080,0x6a3a12,1.05,.3],cam:[0x2a8cf0,0xd8f2ff,0,0,0xfff4dc,3.1,-4,6,6,0xeaf6ff,0x5a9a40,1.05,.4]};
const DEF={
abre:{s:'ven',c:[.1,2.0,6.7,.24,1.95,0],d:[.1,1.95,5.7,.28,1.9,0],p:'segura',x:'shock',nN:1},
graus:{s:'ven',c:[.1,2.1,6.9,.1,2.05,0],d:[.1,2.0,6.1,.12,2.0,0],p:'segura',x:'worry',N:[-.72,2.75,.4,.6]},
pingo:{s:'ven',c:[.1,2.0,4.6,.05,1.95,0],d:[0,1.95,3.9,0,1.85,0],p:'segura',x:'worry',nN:1},
grosso:{s:'ven',c:[-.4,2.2,9.6,.0,2.5,0],d:[.2,2.1,8.8,0,2.45,0],p:'linha',x:'happy',N:[-.95,2.5,.5,.6]},
escolha:{s:'ven',c:[.1,1.85,4.9,0,1.75,0],d:[0,1.8,4.3,0,1.75,0],p:'shrug',x:'happy',nN:1},
marte:{s:'mar',c:[-.4,2.1,8.0,0,1.95,0],d:[.2,1.95,7.0,0,1.85,0],p:'linha',x:'smug',N:[-.9,2.45,.5,.6]},
corre:{s:'mar',c:[-.3,1.9,7.4,0,1.55,0],d:[.3,1.75,6.4,0,1.45,0],p:'linha',x:'happy',nN:1},
brisa:{s:'mar',c:[.3,2.0,7.6,0,1.9,0],d:[-.2,1.95,6.8,0,1.85,0],p:'linha',x:'flat',N:[.95,2.45,.5,.6]},
cabeca:{s:'mar',c:[.1,1.95,4.3,0,1.8,0],d:[0,1.95,3.8,0,1.82,0],p:'baixo',x:'flat',nN:1},
netuno:{s:'net',c:[-.6,1.9,9.8,.2,2.2,0],d:[.3,1.8,8.8,.2,2.2,0],p:'linha',x:'worry',N:[-1.0,1.0,.8,.6]},
puxa:{s:'net',c:[0,1.8,8.8,.1,1.95,0],d:[0,1.8,7.8,.1,1.95,0],p:'puxando',x:'shock',nN:1},
rasga:{s:'net',c:[.2,1.9,8.4,.1,2.1,0],d:[-.1,1.8,7.4,.1,2.05,0],p:'puxando',x:'shock',N:[-.95,2.9,.8,.58]},
carretel:{s:'net',c:[.1,1.85,4.9,0,1.65,0],d:[0,1.8,4.2,0,1.6,0],p:'carr',x:'worry',nN:1},
tita:{s:'tit',c:[-.5,2.1,9.6,.1,2.35,0],d:[.3,2.0,8.6,.1,2.3,0],p:'linha',x:'happy',N:[-.95,2.3,.5,.6]},
voa:{s:'tit',c:[.1,1.9,6.6,.1,1.9,0],d:[0,2.4,8.6,.1,2.6,0],p:'linha',x:'happy',nN:1},
asas:{s:'tit',c:[-.4,2.5,9.6,0,2.45,0],d:[.4,2.5,8.8,0,2.45,0],x:'happy',p:'idle',N:[-1.05,3.95,.4,.55]},
serio:{s:'tit',c:[.1,1.85,4.9,0,1.65,0],d:[0,1.8,4.4,0,1.65,0],p:'hips',x:'angry',nN:1},
wright:{s:'cam',c:[-.5,2.0,9.4,0,2.3,0],d:[.3,1.9,8.4,0,2.3,0],p:'linha',x:'happy',N:[.95,2.0,.5,.58]},
heli:{s:'mar',c:[.5,2.3,8.6,.05,2.2,0],d:[-.2,2.4,6.6,.1,2.4,0],p:'point',x:'shock',N:[-.8,2.55,.5,.5]},
fim:{s:'mar',c:[.1,1.95,5.9,0,1.85,0],d:[0,1.9,5.0,0,1.78,0],p:'linha',x:'angry',nN:1}};
const SH=L.map(l=>({k:l.k,...DEF[l.k]}));
const CU=!!Q.get('v');
const st=L.map((l,i)=>i?l.t-.12:0);st.push(D.frames/D.fps);
/* cartao com as duas opcoes */
function opc(a,b,k,sel=-1,ca='#e0701a',cb='#c8321a'){if(k<=0)return;o.save();o.translate(W/2,285);o.scale(k,k);[[a,-1,ca],[b,1,cb]].forEach(([s,d,c],i)=>{const on=sel==i,z=sel<0||on?1:.86;o.save();o.translate(d*222,0);o.scale(z*(on?1.1:1),z*(on?1.1:1));o.globalAlpha=sel<0||on?1:.55;o.fillStyle=c;o.strokeStyle='#fff';o.lineWidth=on?12:7;o.beginPath();o.roundRect(-172,-62,344,124,36);o.fill();o.stroke();o.fillStyle='#fff';o.textAlign='center';o.font='900 66px Poppins';o.fillText(s,0,24);o.restore()});txt('ou',W/2-W/2,16,'900 50px Poppins','#ffd23d',14);o.restore()}
/* FRAME */
window.draw=(f,cover)=>{const t=f/D.fps;let i=0;while(i<SH.length-1&&t>=st[i+1])i++;const s=SH[i],a=t-st[i],du=st[i+1]-st[i];
 const u=cl(a/du),k=s.k,sc=s.s,env=(D.env[f]||0)*.6+(D.env[f+1]||0)*.4,e=u*(1.6-.6*u),is=(...l)=>l.includes(k);
 for(const n in sets)sets[n].visible=n==sc;const wz=L[i].w!='n',on=t>=L[i].t-.03&&t<L[i].t+L[i].d,talkZ=wz&&on,talkN=!wz&&on;
 const cp=s.c.map((v,j)=>mix(v,s.d[j],e)),po=V(cp[0],cp[1],cp[2]),lo=V(cp[3],cp[4],cp[5]);if(cover){po.y+=.35;lo.y+=.42;po.z+=.9}po.sub(lo).multiplyScalar(1.08).add(lo);po.lerp(lo,.12*Math.exp(-a*7)*(i?1:0));
 const t2=k=='fim'?a-(du-.75):-9,tq=k=='voa'&&CU?a-2.0:-9;
 let sk={abre:.01+.05*Math.exp(-a*3),netuno:.02,puxa:.035,rasga:.03,brisa:.012}[k]||0;if(t2>.12)sk=.05*Math.exp(-(t2-.12)*5);
 po.x+=Math.sin(t*61)*sk+Math.sin(t*.9)*.03;po.y+=Math.cos(t*53)*sk+Math.sin(t*.7)*.02;cam.position.copy(po);cam.up.set(k=='puxa'?.12*Math.sin(t*5):0,1,0);cam.lookAt(lo);cam.updateMatrixWorld();sky.position.copy(cam.position);
 const c=CF[sc];U.a.value.set(c[0]);U.b.value.set(c[1]);U.s.value=c[2];U.n.value=c[3];U.t.value=t;U.be.value=0;key.color.set(c[4]);key.intensity=c[5];key.position.set(c[6],c[7],c[8]);key.target.position.set(0,1,0);hemi.color.set(c[9]);hemi.groundColor.set(c[10]);hemi.intensity=c[11];S.environmentIntensity=c[12];S.fog=sc=='tit'?new T.Fog(0xe09c3c,12,52):null;rim.color.set(0xffe0c0);rim.intensity=1.5;lamp.intensity=.3;
 for(const q of[...FL_,...FM,...LI,...DU,GO,DR1,WI,BP,HE,PC,duck,CR])q.visible=false;for(const K of[PI_,WL,WR]){K.G.visible=false;K.R_.forEach(q=>q.visible=false)}SPL.visible=false;FOG.intensity=0;scf.visible=false;
 if(sc=='net'){const v=is('netuno','puxa','rasga')?7:1.2;npf.forEach(g=>{const q=g.userData;g.position.set(((q.x+t*q.v*v)%20+30)%20-10,q.y,q.z);g.scale.set(v>2?1.7:1,1,1)});NB.rotation.y=t*.05;NU.visible=is('netuno','carretel');NU.position.y=.05*Math.sin(t*2)}
 if(sc=='ven')vento(t,.10,.012,14,0xfff0c8,.35,50);
 if(sc=='mar'){const h=is('corre','brisa');poeira(t,h?.55:.08,h?.42:.2);if(h)vento(t,k=='brisa'?1.0:.7,.011,20,0xffdcb0,.55)}
 if(is('netuno','puxa','rasga'))vento(t,1.9,.014,34,0xe0f2ff,.6);
 /* nina e ze */
 Z.visible=true;N.visible=!s.nN&&!cover;if(N.visible){N.position.set(...s.N.slice(0,3));N.scale.setScalar(s.N[3])}
 Z.scale.setScalar(1);Z.position.set(0,0,0);Z.rotation.set(0,0,0);let run=0,kick_=0;
 if(is('abre','graus','pingo'))Z.position.x=-.22;
 if(k=='corre'){const m=.60*du,q=cl(a/m);Z.position.x=mix(-1.1,.55,q);run=a<m?1:0;Z.rotation.y=a<m?.75:mix(.75,-.25,ss(m,m+.25,a))}
 if(k=='brisa')Z.position.x=-.35;
 if(k=='netuno'){Z.position.set(-.35,.02+.05*Math.sin(t*9),0);Z.rotation.z=-.16-.05*Math.sin(t*11)}
 if(is('puxa','rasga')){Z.position.set(-1.05+.15*Math.sin(t*3),1.35+.12*Math.sin(t*8),0);Z.rotation.set(0,.25,-1.05+.12*Math.sin(t*9));kick_=1;Z.scale.setScalar(.85)}
 if(k=='rasga'){const q=ss(.6,1,u);Z.position.x+=q*.9;Z.rotation.z+=q*.9}
 if(k=='voa'){const m=1.0,q=ss(m,m+(CU?2.6:1.5),a);Z.position.set(-.1,q*1.5+.05*Math.sin(t*3)*q,0);Z.rotation.z=.07*Math.sin(t*2.4)*q;kick_=q>.03?1:0}
 if(k=='asas'){Z.position.set(.1+.5*Math.sin(t*1.0),1.45+.16*Math.sin(t*7),0);Z.rotation.set(.12,.2*Math.sin(t),-.15*Math.cos(t));Z.scale.setScalar(.8);kick_=1}
 if(k=='heli')Z.position.set(-.25,0,.2),Z.scale.setScalar(.85);
 if(k=='wright')Z.position.x=-.35;
 let x=E_[s.x],p=P[s.p];if(k=='pingo'&&a>1.4)x=E_.shock;if(k=='escolha'&&a>2.3)p=P.point;if(k=='corre'&&!run){x=E_.worry}if(k=='voa'&&a>1.15){x=tq>.2?E_.happy:E_.shock;p=P.puxando}if(k=='carretel'&&u>.6){x=E_.worry}
 if(k=='asas'){const w=Math.sin(t*7);p=[[-.72,1.1-.2*w,.02],[-1.12,1.12-.52*w,.05],[.72,1.1-.2*w,.02],[1.12,1.12-.52*w,.05],0,0]}
 if(k=='fim'){if(a>2.25){x=E_.happy;p=P.linha}if(a>4.15)p=P.you;if(t2>.1){x=E_.flat;p=P.baixo}}
 const en=ss(0,.16,a);p=p.map((q,j)=>Array.isArray(q)?q.map((v,m)=>mix(P.idle[j][m],v,i==0||k=='asas'?1:.35+.65*en)):q);
 arms(p,t,is('abre','puxa'));Z.updateMatrixWorld(true);const hR=Z.localToWorld(AR[1].h.position.clone()),hL=Z.localToWorld(AR[0].h.position.clone());
 /* pipa */
 let kp=null;
 if(is('abre','graus','pingo')){const m=k=='abre'?mix(.62,.95,u):k=='graus'?mix(.95,1.12,u):1.12;kp={p:[hR.x+.02,hR.y+.62,hR.z-.03],r:[-.06,-.12,-.1+.03*Math.sin(t*3)],s:1.02,m,fl:.008,td:[.25,-1,.1],tw:.02,n:0};GO.visible=true;for(let j=0;j<24;j++){const v=(h2(j,1)+t*(.75+.3*h2(j,2)))%1;pin(GO,j,hR.x+.02+(h2(j,3)-.5)*.5,hR.y+.35-v*v*2.2,hR.z+.08+.1*h2(j,4),v<.92?(.028+.03*h2(j,5)):0)}GO.instanceMatrix.needsUpdate=true;
  if(k=='pingo'){const q=(a-.95)/.42;DR1.visible=q>0&&q<1;DR1.position.set(-.18,mix(3.5,2.32,q*q),.2);DR1.scale.set(.1,.15,.1);kp.p[0]+=.02;SPL.visible=a>1.37;const g=ss(1.37,1.6,a);SPL.scale.set(mix(.5,1,g),mix(.8,1.0,g),mix(.6,1,g));}}
 if(k=='escolha'){SPL.visible=true;SPL.scale.setScalar(1)}
 if(k=='grosso'){const q=ss(0,.45,u);kp={p:[mix(.8,.75,q),mix(2.2,3.55,q)+.06*Math.sin(t*2),-.3],r:[-.25,-.2,-.12+.06*Math.sin(t*1.7)],s:1.05,m:.5*ss(.72,1,u),fl:.02,td:[.8,-.55,0],tw:.09}}
 if(k=='marte'){kp={p:[.78,.75+.02*Math.sin(t*3),.35],r:[-.35,-.3,.35],s:.95,fl:.004,td:[-.2,-1,.6],tw:.01,n:5}}
 if(k=='corre'){const b=run?Math.abs(Math.sin(t*9)):0,dx=run?-.95:mix(-.95,-.8,ss(.6*du,.6*du+.3,a));kp={p:[Z.position.x+dx,.55+.28*b*(run?1:0),.1],r:[run?-.2:-1.15,.2,run?.9+.4*Math.sin(t*9):.4],s:.85,fl:.02,td:[-1,run?-.05:-.05,.1],tw:run?.07:.01};if(!run)kp.p[1]=.34}
 if(k=='brisa'){kp={p:[.3,1.0+.05*Math.sin(t*4),.45],r:[-.15,-.2,.5+.12*Math.sin(t*4)],s:.9,fl:.02,td:[.75,-1,.1],tw:.04,n:10}}
 const cab=q=>({p:[Z.position.x+.02,mix(3.6,2.36,q)+.0,.12],r:[-1.12,0,.12],s:1.0,fl:.006,td:[.22,-1,.55],tw:.012,n:8});
 if(k=='cabeca')kp=cab(ss(0,.12,a));
 if(k=='netuno')kp={p:[1.05+.1*Math.sin(t*9),3.35+.12*Math.sin(t*13),-.2],r:[-.2,-.35,-.75+.16*Math.sin(t*17)],s:1.05,fl:.07,td:[1,.12,0],tw:.1};
 if(k=='puxa')kp={p:[.85+.06*Math.sin(t*11),2.75+.1*Math.sin(t*13),-.1],r:[-.1,-.2,-1.15+.2*Math.sin(t*19)],s:1.0,fl:.09,td:[1,.15,0],tw:.12};
 if(k=='rasga'&&u<.42)kp={p:[.85,2.75+.1*Math.sin(t*13),-.1],r:[-.1,-.2,-1.15+.35*Math.sin(t*23)],s:1.0,fl:.14,td:[1,.15,0],tw:.16,n:Math.round(mix(15,0,ss(.05,.4,u)))};
 if(k=='rasga'&&u>=.3){PC.visible=true;const q=(u-.3)/.7*du;for(let j=0;j<46;j++){d3_.position.set(.85+(h2(j,1)-.5)*.9+q*(1.1+2.4*h2(j,2))*(u<.42?.2:1),2.75+(h2(j,3)-.5)*1.1+q*(h2(j,4)-.45)*1.5,-.1+(h2(j,5)-.5)*1.2);d3_.scale.setScalar(u<.4&&j>12?.0001:.07+.12*h2(j,6));d3_.rotation.set(t*9+j,t*7+j*2,j);d3_.updateMatrix();PC.setMatrixAt(j,d3_.matrix)}PC.instanceMatrix.needsUpdate=true}
 if(k=='carretel'){CR.visible=true;CR.position.set(0,1.0,.86);CR.rotation.set(0,.1*Math.sin(t*2),.05*Math.sin(t*3))}
 if(k=='tita')kp={p:[.85,mix(2.8,3.15,ss(0,.6,u))+.05*Math.sin(t*1.6),-.4],r:[-.2,-.25,-.1+.08*Math.sin(t*1.3)],s:1.1,fl:.015,td:[.45,-1,0],tw:.08};
 if(k=='voa'){kp={p:[.35+.1*Math.sin(t*1.5),Z.position.y+3.0+(a<1?.25*u:.15),-.35],r:[-.3,-.15,.08*Math.sin(t*1.8)],s:1.2,fl:.015,td:[.6,-.9,-.4],tw:.09}}
 if(k=='serio')kp={p:[.62,.62,.32],r:[-.12,-.2,-.35],s:.8,fl:.004,td:[.2,-1,.3],tw:.01,n:0};
 if(k=='fim'){if(t2>0)kp=cab(ss(0,.14,t2));else kp={p:[.72,.8,.42],r:[-.25,-.25,.3+.05*Math.sin(t*4)],s:.85,fl:.01,td:[-.1,-1,.4],tw:.01,n:5};if(a>2.25&&t2<=0){const q=ss(2.25,2.7,a);kp.p[1]=mix(.8,3.05,q)+.03*Math.sin(t*5);kp.p[0]=mix(.72,.78,q);kp.p[2]=.0;kp.r=[-.15,-.2,-.1+.1*Math.sin(t*6)];kp.td=[.5,-1,.1];kp.n=7;kp.tw=.04}}
 if(kp){pipa(PI_,t,kp);if(!is('abre','graus','pingo','cabeca','serio')&&!(t2>0)){const an_=anchor(PI_),d=an_.distanceTo(hR);linha(hR,an_,is('netuno','puxa','rasga')?.02:is('corre','brisa','marte')?.12:.16*Math.min(1,d/2),.009)}}
 if(k=='rasga'&&u>=.42)linha(hR,hR.clone().add(V(1.0,.5+.2*Math.sin(t*15),0)),.1*Math.sin(t*20));
 if(k=='asas'){const w=Math.sin(t*7);pipa(WR,t,{p:[hR.x+.22,hR.y+.02,-.12],r:[-.2,0,-1.5-.45*w],s:1.15,fl:.02});pipa(WL,t,{p:[hL.x-.22,hL.y+.02,-.12],r:[-.2,0,1.5+.45*w],s:1.15,fl:.02})}
 if(k=='wright'){BP.visible=true;BP.position.set(.35+.1*Math.sin(t*1.3),3.35+.08*Math.sin(t*2.1),0);BP.rotation.set(.38,-.35+.1*Math.sin(t),.12*Math.sin(t*1.6));BP.updateMatrixWorld();const l=BP.localToWorld(V(-.72,-.27,.17)),r=BP.localToWorld(V(.72,-.27,.17));LI.forEach((q,j)=>{q.visible=j<2});link(LI[0],hL,l,.009);link(LI[1],hR,r,.009)}
 if(k=='heli'){HE.visible=true;HE.position.set(.5,2.75+.06*Math.sin(t*3),.1);HE.rotation.set(-.42+.03*Math.sin(t*2),.3*Math.sin(t*.7),.05*Math.sin(t*2.4));HE.scale.setScalar(1.0);RO[0].rotation.y=t*37;RO[1].rotation.y=-t*41;GSW.material.opacity=.45+.3*Math.sin(t*6)}
 /* patinho: passa voando no vento de Netuno */
 if(is('netuno')){const q=(a-1.0)/1.5;duck.visible=q>0&&q<1;duck.position.set(mix(-2.6,2.7,q),1.62+.25*Math.sin(q*9),-.9);duck.rotation.set(t*3,0,t*4);duck.scale.setScalar(.9)}
 if(CU&&k=='tita'){duck.visible=true;duck.position.set(-1.25+.2*Math.sin(t*.8),.16+.03*Math.sin(t*2),-4.4);duck.rotation.set(0,.2,.05*Math.sin(t*2));duck.scale.setScalar(1.35)}
 if(Z.visible){const b_=Math.sin(t*2.4)*.012;body.scale.set(1-b_*.5,1+b_,1);HD.position.y=1.72+b_*1.5+(talkZ?env*.03:0);if(run){Z.position.y=.1*Math.abs(Math.sin(t*13))}
  const lk={abre:[.75,.8],graus:[a<2?-.5:.7,.8],pingo:a<1.3?[.7,.9]:[0,.8],grosso:[.5,.9],escolha:[0,.05],marte:[-.6,.3],corre:run?[-.2,.1]:[-.8,-.5],brisa:[.5,-.4],cabeca:[0,.6*Math.sin(t*1.5)],netuno:[.7,.8],puxa:[.4,.8],rasga:[.6,.8],carretel:u<.55?[0,-.8]:[Math.sin(t*2.6),.2],tita:[.5,.9],voa:tq>.3?[0,.05]:a<1?[.3,.9]:[.1,-.9],asas:[.3*Math.sin(t*2),-.4],serio:[-.3,.15],wright:[.3,.9],heli:[.7,.8],fim:t2>.1?[0,.7]:a<2.2?[.5,-.4]:[0,.05]}[k]||[0,0];
  HD.rotation.set(-lk[1]*.2+(talkZ?Math.sin(t*6)*.025:0),lk[0]*.4+Math.sin(t*1.1)*.03,Math.sin(t*1.7)*.03);
  LG.forEach(l=>{const w=run?Math.sin(t*13+(l.s>0?0:3.14)):0,b=kick_?.22*Math.sin(t*(is('puxa','rasga')?14:5)+l.s*1.6):0;l.b.position.set(l.s*.21,.09+Math.max(0,w)*.2,.07+w*.24+b);link(l.a,V(l.s*.18,.55,0),V(l.b.position.x,l.b.position.y+.07,l.b.position.z-.05),.145);l.b.rotation.x=0});
  const bl=(t*.37+.13)%1<.045||(t*.61+.4)%1<.03?.1:1;eyes.forEach(([g,q])=>{g.scale.y=x.e*(i==0&&a<.3?1:bl);g.scale.x=mix(1,x.e,.5);q.position.set(lk[0]*.045,cl(lk[1],-1,1)*.045,0)});brows.forEach((q,j)=>{const m=j?1:-1;q.position.y=.215+x.b+(talkZ?env*.012:0);q.rotation.z=Math.PI/2+m*x.r});
  mouth(x.w*(talkZ?1-env*.18:1),x.s,talkZ?.012+env*.12:x==E_.shock?.07:x==E_.happy?.05:0);cheek.forEach(q=>q.visible=false)}
 if(N.visible){nl.intensity=.4;N.position.y+=Math.sin(t*2.3)*.045;N.lookAt(cam.position.x*.6,cam.position.y,cam.position.z);N.rotation.z+=Math.sin(t*1.9)*.07;nb.forEach((q,j)=>{const v=talkN?.02+env*.075*(.5+.5*Math.sin(t*31+j*1.7)):.012;q.scale.set(.02,v,.012)});const q=(t*.43)%1<.04?.15:1;ne.forEach(m=>m.scale.y=.045*q)}else nl.intensity=0;nl.position.set(0,0,.5);
 R.render(S,cam);o.drawImage(R.domElement,0,0,W,H);
 const vg=o.createRadialGradient(W/2,H*.45,H*.3,W/2,H*.5,H*.72);vg.addColorStop(0,'rgba(5,3,25,0)');vg.addColorStop(1,'rgba(5,3,25,.3)');o.fillStyle=vg;o.fillRect(0,0,W,H);
 if(cover){txt(cover[0],W/2,270,`900 ${cover[2]||140}px Poppins`,'#fff',30);txt(cover[1],W/2,440,`900 ${cover[3]||150}px Poppins`,'#ffd23d',32);return}
 if(t<3.5)qbox(t,t<.3?mix(.92,1,ss(0,.3,t)):1-ss(3.3,3.5,t)*.999);
 const sub=(s,y=395)=>txt(s,W/2,y,'800 50px Poppins','#fff',14);
 if(k=='graus'&&t>3.55){big(`${Math.round(464*ss(3.55,4.6,t))} °C`,300,pop(t-3.55),'#ffd23d',150);sub('EM VÊNUS',385)}
 if(k=='grosso'){big('3 km/h',300,pop(a-1.3),'#ffd23d',140);if(a>1.3)sub('E JÁ EMPURRA FORTE',385)}
 if(k=='escolha')opc('MARTE','VÊNUS',pop(a-.15),a>2.35?0:-1,'#c8321a','#e08a1a');
 if(k=='marte'){if(a<1.35)opc('MARTE','VÊNUS',1,a>.35?1:-1,'#c8321a','#e08a1a');else{big('1%',310,pop(a-1.6),'#ffd23d',170);if(a>1.6)sub('DO AR DA TERRA')}}
 if(k=='corre'&&CU&&a<1.2)pill('MARTE',270,pop(a-.1),'#c8321a',76);
 if(k=='brisa'){const m=CU?.55:.56;if(u<m){big(`${Math.round(97*ss(.1,.4,u))} km/h`,300,pop(a-.2),'#ffd23d',140);sub('O VENTO MAIS FORTE',385)}else{big('10 km/h',300,pop(a-m*du),'#8ae0ff',140);sub('É O QUE PARECE',385)}}
 if(k=='netuno'){pill('NETUNO',230,pop(a-.3),'#2a5ad8',62);if(a>1.5){big(`${Math.floor(1700*ss(1.5,2.7,a)).toLocaleString('pt-BR')} km/h`,400,pop(a-1.5),'#ffd23d',130)}}
 if(k=='rasga')pill('MAIS RÁPIDO QUE O SOM!',270,pop(a-.3),'#ff3d5a',62);
 if(k=='tita'){if(u<.42)pill('TITÃ, LUA DE SATURNO',250,pop(a-.2),'#b8661a',62);else{pill('AR 4x MAIS DENSO',220,pop(a-.42*du),'#b8661a',62);pill('GRAVIDADE: 1/7',340,pop(a-.72*du),'#8a3ad0',62)}}
 if(k=='wright')pill('1899',270,pop(a-.9),'#2a7a3a',96);
 if(k=='heli'){pill('PANO DO AVIÃO DE 1903',240,pop(a-.5),'#c8641a',58);HE.updateMatrixWorld();const w=HE.localToWorld(V(.1,1.0,.05));lab('▼',w.x,w.y,w.z,pop(a-.7)*(1+.1*Math.sin(t*8)),'#ffd23d',-26)}
 if(tq>0)opc('MARTE','TITÃ',pop(tq),-1,'#c8321a','#b8761a');
 if(k=='fim'){if(a>2.3&&a<4.1)pill('SEGUE O ZÉ',270,pop(a-2.35)*(1+.03*Math.sin(t*7)),'#ff3d5a',78);if(a>=4.1)opc('MARTE','VÊNUS',pop(a-4.1),a<5.05?0:-1,'#c8321a','#e08a1a')}
 captions(i,t)};
window.shots=st;draw(0);window.ready=true;
