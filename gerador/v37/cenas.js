/* V37: e se a gravidade sumisse na hora do cafe */
Object.assign(P,{cafe:[[-.6,.86,.22],[-.68,1.06,.5],[.6,.84,.28],[.62,1.0,.64],0,0],puxao:[[-.6,.86,.22],[-.7,1.08,.46],[.62,.86,.26],[.66,1.06,.6],0,0],voa:[[-.7,1.12,.0],[-.98,1.32,.12],[.7,1.05,.05],[.94,1.16,.3],0,0],estatela:[[-.7,1.12,-.08],[-1.0,1.32,-.05],[.7,1.12,-.08],[1.0,1.32,-.05],0,0],pao:[[-.6,.95,.3],[-.58,1.26,.6],[.7,1.05,-.05],[.98,1.12,.0],0,0],molha:[[-.6,.9,.32],[-.12,1.02,.72],[.7,1.05,-.05],[.98,1.12,.0],0,0],agar:[[-.7,1.1,0],[-.96,1.28,.05],[.55,.82,.35],[.2,.86,.66],0,0],bate:[[-.7,1.1,0],[-.96,1.28,.05],[.7,1.2,-.05],[.92,1.5,-.12],0,0],aponta:[[-.62,.88,.2],[-.8,1.0,.42],[.62,1.2,.1],[.6,1.62,.25],0,1],voce:[[-.62,.88,.2],[-.8,1.0,.42],[.56,.92,.34],[.42,1.0,.72],0,2]});
/* pijama coral de bolinhas, pantufa branca, sem capacete nem mochila */
const pj=canv(512,512,g=>{g.fillStyle='#f2495f';g.fillRect(0,0,512,512);for(let i=0;i<32;i++){const x=(i%4)*128+((i/4|0)%2)*64+32,y=(i/4|0)*64+32;g.fillStyle='#fff3dc';g.beginPath();g.arc(x,y,15,0,7);g.fill()}});pj.repeat.set(1.6,1);
suit.color.set(0xffffff);suit.map=pj;suit.roughness=.85;navy.color.set(0xb32440);HG.visible=false;
body.children.slice(3).forEach(q=>q.visible=false);{const c=M(0xfff3dc,.8);for(let i=0;i<3;i++)el(M(0xfff3dc,.4),0,1.02-i*.15,.335+i*.026,.03,.03,.02,body);for(const s of[-1,1])el(c,s*.13,1.17,.27,.13,.045,.06,body).rotation.z=-s*.4}
{const nk=cy(skin,Z);nk.scale.set(.14,.22,.14);nk.position.y=1.24}
AR.forEach(A=>{for(const q of[A.h,A.f,A.ft,A.th])q.material=skin});
LG.forEach(l=>{l.b.scale.set(.18,.15,.27);for(const s of[-1,1]){const e=el(whi,s*.32,1.25,-.1,.2,.75,.12,l.b);e.rotation.z=-s*.2;el(pu,s*.35,.45,.8,.12,.14,.08,l.b)}el(M(0xff5a8a,.5),0,.15,1.0,.14,.12,.08,l.b)});
/* cafe com leite: liquido grosso que treme */
const CM=[],cafM=(amp=.05)=>{const m=new T.MeshStandardMaterial({color:0xd9a66c,roughness:.1,emissive:0x7a4a20,emissiveIntensity:.3}),u={t:{value:0},a:{value:amp}};m.userData.u=u;m.onBeforeCompile=s=>{s.uniforms.wt=u.t;s.uniforms.wa=u.a;s.vertexShader='uniform float wt,wa;\n'+s.vertexShader.replace('#include <beginnormal_vertex>','vec3 objectNormal=normalize(normal-wa*1.2*vec3(cos(position.x*3.+wt*2.6),cos(position.y*3.7-wt*2.1),cos(position.z*3.3+wt*3.1)));').replace('#include <begin_vertex>','vec3 transformed=position*(1.+wa*.6*(sin(position.x*3.+wt*2.6)+sin(position.y*3.7-wt*2.1)+sin(position.z*3.3+wt*3.1)));')};CM.push(u);return m};
const BSG=new T.SphereGeometry(1,56,40),caf=(p,amp)=>{const q=new T.Mesh(BSG,cafM(amp));q.castShadow=q.receiveShadow=true;p.add(q);return q};
const BAR=new T.Group();Z.add(BAR);const BA=[[0,.86,.24,.3,.27,.19],[-.17,.72,.22,.19,.17,.17],[.19,.99,.2,.17,.17,.15],[.2,.7,.2,.15,.18,.16],[-.17,1.0,.19,.14,.14,.14]].map((v,i)=>{const q=caf(BAR,.07);q.userData.v=v;return q});
const MG_=[...Array(5)].map((_,j)=>{const q=new T.Mesh(j<2?CG:BSG,cafM(j<2?0:.05));q.castShadow=true;Z.add(q);return q}),JA=new T.Mesh(new T.BufferGeometry(),cafM(0));JA.castShadow=true;JA.frustumCulled=false;Z.add(JA);
const BO=caf(S,.06),GO=new T.InstancedMesh(new T.SphereGeometry(1,20,14),cafM(0),90);GO.frustumCulled=false;GO.castShadow=true;S.add(GO);
const fio=(A,B,t,r,bar=.2)=>{const q=[];for(let j=0;j<=10;j++){const v=j/10,w=Math.sin(v*3.1416);q.push(A.clone().lerp(B,v).add(V(.02*w*Math.sin(t*4+j),(-bar+.05*Math.sin(t*3))*w+.04*w*Math.sin(v*10-t*7),.07*w)))}JA.geometry.dispose();JA.geometry=new T.TubeGeometry(new T.CatmullRomCurve3(q),50,r,12);JA.visible=true};
/* caneca, pao frances, colher, acucar, laranja */
const CN=new T.Group();S.add(CN);{const m=M(0x12b08c,.3),q=new T.Mesh(new T.CylinderGeometry(.17,.15,.3,36,1,true),new T.MeshStandardMaterial({color:0x12b08c,roughness:.3,side:2}));q.castShadow=true;CN.add(q);const b=cy(m,CN);b.scale.set(.15,.02,.15);b.position.y=-.14;const h=new T.Mesh(new T.TorusGeometry(.09,.028,10,28),m);h.position.x=.2;h.castShadow=true;CN.add(h);const r=new T.Mesh(new T.TorusGeometry(.17,.016,8,36),m);r.rotation.x=Math.PI/2;r.position.y=.15;CN.add(r)}
const PF=new T.Group();S.add(PF);{const c=M(0xd98f3a,.6),l=M(0xffe2a8,.8);el(c,0,0,0,.3,.13,.14,PF);const q=el(l,0,.075,.055,.2,.05,.06,PF);q.rotation.z=.12;PF.userData.m=el(new T.MeshStandardMaterial({color:0xb87a40,roughness:.2}),.2,-.005,0,.115,.112,.122,PF)}
const COL=new T.Group();S.add(COL);{el(met,0,.17,0,.075,.1,.03,COL);link(cy(met,COL),V(0,.08,0),V(0,-.26,0),.016)}
const AC=[0,1,2].map(()=>rb(M(0xffffff,.55),.12,.12,.12,.02,0,0,0,S)),LJ=new T.Group();S.add(LJ);{el(M(0xff9a1f,.6),0,0,0,.15,.15,.15,LJ);el(M(0x3aa04a,.6),.05,.16,0,.07,.02,.04,LJ)}
/* cozinha azul */
const CE=3.5,Co=mk('coz'),pis=new T.Group();Co.add(pis);
{const az=canv(512,512,g=>{for(let y=0;y<8;y++)for(let x=0;x<8;x++){g.fillStyle=['#4a9cec','#5aa9f4','#4293e2'][(x*5+y*3)%3];g.fillRect(x*64,y*64,64,64);g.strokeStyle='#cfe8ff';g.lineWidth=4;g.strokeRect(x*64,y*64,64,64)}});az.repeat.set(2.2,1.0);
 const w=new T.Mesh(new T.PlaneGeometry(8.4,CE),new T.MeshStandardMaterial({map:az,roughness:.45}));w.position.set(0,CE/2,-2.75);w.receiveShadow=true;Co.add(w);
 const pt=canv(256,256,g=>{for(let y=0;y<2;y++)for(let x=0;x<2;x++){g.fillStyle=(x+y)%2?'#fff8ea':'#ffce6a';g.fillRect(x*128,y*128,128,128)}});pt.repeat.set(9,9);const f=new T.Mesh(new T.PlaneGeometry(9,9),new T.MeshStandardMaterial({map:pt,roughness:.5}));f.rotation.x=-Math.PI/2;f.position.z=1.5;f.receiveShadow=true;pis.add(f);
 /* teto de tabuas claras com luminaria */
 const tt=canv(512,512,g=>{for(let i=0;i<4;i++){g.fillStyle=['#7fb4ea','#8cbef0','#78aee6','#86baee'][i];g.fillRect(i*128,0,128,512);g.fillStyle='#5a90cc';g.fillRect(i*128,0,5,512)}});tt.repeat.set(3.4,1);
 const c=new T.Mesh(new T.PlaneGeometry(9,9),new T.MeshStandardMaterial({map:tt,emissiveMap:tt,roughness:.8,emissive:0xffffff,emissiveIntensity:.3}));c.rotation.x=Math.PI/2;c.position.set(0,CE,1.7);c.receiveShadow=true;Co.add(c);
 rb(M(0xffffff,.5),8.4,.16,.12,.03,0,CE-.08,-2.68,Co).castShadow=false;
 /* bancada, fogao, pia */
 const br=M(0xffffff,.4),am=M(0xffc23d,.45);rb(br,6,.86,.72,.04,0,.45,-2.34,Co);rb(M(0x2f5fa8,.4),6.1,.09,.82,.03,0,.92,-2.32,Co);for(let i=0;i<7;i++){rb(am,.72,.68,.04,.04,-2.4+i*.8,.44,-1.97,Co);rb(met,.2,.035,.05,.012,-2.4+i*.8,.7,-1.94,Co)}
 /* janela da manha */
 const jn=canv(256,256,g=>{const a=g.createLinearGradient(0,0,0,256);a.addColorStop(0,'#8fd6ff');a.addColorStop(1,'#ffe9b8');g.fillStyle=a;g.fillRect(0,0,256,256);g.fillStyle='#fff6c8';g.beginPath();g.arc(180,120,34,0,7);g.fill();g.fillStyle='#6cc070';g.beginPath();g.ellipse(60,270,130,60,0,0,7);g.fill();g.beginPath();g.ellipse(220,275,110,46,0,0,7);g.fill()});
 rb(br,1.36,1.2,.1,.05,-.98,2.3,-2.7,Co);const j=new T.Mesh(new T.PlaneGeometry(1.16,1.0),bas(0xffffff,{map:jn}));j.position.set(-.98,2.3,-2.64);Co.add(j);rb(br,.06,1.05,.05,.02,-.98,2.3,-2.62,Co);rb(br,1.2,.06,.05,.02,-.98,2.3,-2.62,Co);
 /* prateleira com potes e relogio */
 rb(wood,1.3,.09,.36,.03,1.1,1.75,-2.52,Co);[0xff5a7a,0x3ac08a,0xff9a3d].forEach((q,i)=>{const p=cy(M(q,.4),Co);p.scale.set(.13,.28,.13);p.position.set(.68+i*.4,1.94,-2.5);const t=cy(whi,Co);t.scale.set(.1,.06,.1);t.position.set(.68+i*.4,2.11,-2.5)});
 const rl=cy(redM,Co);rl.rotation.x=Math.PI/2;rl.scale.set(.32,.08,.32);rl.position.set(1.12,2.72,-2.68);const rf=cy(whi,Co);rf.rotation.x=Math.PI/2;rf.scale.set(.26,.09,.26);rf.position.set(1.12,2.72,-2.67);link(cy(dk,Co),V(1.12,2.72,-2.61),V(.96,2.82,-2.61),.016);link(cy(dk,Co),V(1.12,2.72,-2.61),V(1.0,2.7,-2.61),.02);
 /* chaleira e geladeira presas */
 el(M(0xe0405a,.3),-1.25,1.16,-2.3,.24,.2,.22,Co);el(dk,-1.25,1.38,-2.3,.05,.05,.05,Co);link(cy(M(0xe0405a,.3),Co),V(-1.05,1.15,-2.3),V(-.9,1.32,-2.3),.045);
 /* luminaria no teto */
 const lu=cy(am,Co);lu.scale.set(.34,.07,.34);lu.position.set(-1.0,CE-.04,-1.55);const lz=el(bas(0xfff6d8),-1.0,CE-.09,-1.55,.27,.1,.27,Co);lz.castShadow=false}
/* carimbo de cafe no teto */
const CAR=new T.Mesh(new T.PlaneGeometry(2.9,3.7),new T.MeshStandardMaterial({transparent:true,depthWrite:false,roughness:.25,emissive:0xa8713c,emissiveIntensity:.45,color:0xd49f64,map:null,alphaMap:(()=>{const t=canv(725,925,g=>{g.fillStyle='#000';g.fillRect(0,0,725,925);g.fillStyle=g.strokeStyle='#fff';g.lineCap='round';const X=x=>362+x*250,Y=y=>462-y*250,c=(x,y,r)=>{g.beginPath();g.arc(X(x),Y(y),r*250,0,7);g.fill()},l=(a,b,c_,d,w)=>{g.lineWidth=w*250;g.beginPath();g.moveTo(X(a),Y(b));g.lineTo(X(c_),Y(d));g.stroke()};
 c(0,.86,.6);c(0,.08,.54);c(0,-.2,.5);for(const s of[-1,1]){l(s*.3,.2,s*.98,.5,.42);c(s*1.0,.52,.25);l(s*.2,-.3,s*.3,-.95,.42);c(s*.3,-1.0,.27)}for(let i=0;i<60;i++){const a=h2(i,1)*6.283,r=1+.45*h2(i,2);c(Math.cos(a)*r*.95,Math.sin(a)*r*1.18,.03+.09*h2(i,3)**2)}for(let i=0;i<36;i++){const a=i/36*6.283;c(Math.cos(a)*(.6+.05*h2(i,5)),.86+Math.sin(a)*(.6+.05*h2(i,5)),.06*h2(i,6)+.03)}});t.colorSpace=T.NoColorSpace;return t})()}));CAR.rotation.x=Math.PI/2;CAR.position.set(0,CE-.012,0);CAR.receiveShadow=true;Co.add(CAR);
/* fundo liso das explicacoes */
const Do=mk('dois');{const f=new T.Mesh(new T.CircleGeometry(14,50),M(0xffffff,.9));f.rotation.x=-Math.PI/2;f.receiveShadow=true;Do.add(f);Do.userData.f=f}
const TX=rb(M(0xf4f8ff,.7),3.4,.22,2.2,.04,.0,3.62,-.3,Do);
const RG=new T.Group();Do.add(RG);{const m=canv(64,512,g=>{g.fillStyle='#ffd23d';g.fillRect(0,0,64,512);g.fillStyle='#2b2f42';for(let i=0;i<=14;i++)g.fillRect(0,i*36.5-3,i%5?26:46,6)});const q=new T.Mesh(new T.BoxGeometry(.16,2.35,.05),new T.MeshStandardMaterial({map:m,roughness:.6}));q.castShadow=true;RG.add(q)}
/* estacao: astronauta com saquinho */
const Es=sala('est',[0xb8a4f0,0xf0ebff,0x9a80e4,0xd8ccff],0x3a2a70);jan(Es,-.98,2.95,-3.95,.72,M(0xffb03a,.4));rb(dk,1.1,.9,.3,.06,1.0,2.6,-3.9,Es);for(let i=0;i<20;i++)rb(M([0xff5a3a,0xffd23d,0x9ae05a,0x5ac8ff][i%4],.3,{emissive:[0xff5a3a,0xffd23d,0x9ae05a,0x5ac8ff][i%4],emissiveIntensity:.6}),.11,.11,.05,.02,.62+(i%5)*.19,2.9-(i/5|0)*.2,-3.72,Es);
const B1=boneco(0x2a7ad8,0x2a1810,0xc98a60),SQ=new T.Group();S.add(SQ);{rb(M(0xd4dcea,.28,{metalness:.5}),.42,.56,.14,.06,0,0,0,SQ);rb(M(0xaab6cc,.3,{metalness:.5}),.44,.07,.06,.02,0,.29,0,SQ);plate('CAFÉ','#8a4a1c',.34,SQ,0,-.02,.078,300,150,96)}
const CA=cy(new T.MeshStandardMaterial({map:canv(32,128,g=>{for(let i=0;i<8;i++){g.fillStyle=i%2?'#fff':'#ff3d6a';g.fillRect(0,i*16,32,16)}}),roughness:.5}),S);
/* copo espacial: boca em gota, com vinco */
const NH=26,NP_=72,copo=(mat,esc,topo)=>{const g=new T.BufferGeometry(),n=(NH+1)*(NP_+1)+(topo?NP_+2:0),ps=new Float32Array(n*3),ix=[];for(let i=0;i<NH;i++)for(let j=0;j<NP_;j++){const a=i*(NP_+1)+j,b=a+NP_+1;ix.push(a,b,a+1,a+1,b,b+1)}if(topo){const c=(NH+1)*(NP_+1);for(let j=0;j<NP_;j++)ix.push(c,c+1+j+1>c+NP_+1?c+1:c+1+j+1,c+1+j)}g.setAttribute('position',new T.BufferAttribute(ps,3));g.setIndex(ix);const q=new T.Mesh(g,mat);q.frustumCulled=false;q.castShadow=!topo?false:true;q.userData={esc,topo};S.add(q);return q};
const cpS=(h,ph)=>{const r=.36+.26*Math.pow(h,.8),pt=Math.pow(Math.max(0,Math.cos(ph)),7);return[r*Math.cos(ph)+pt*(.1+.42*h),h*1.15+pt*.24*h,r*Math.sin(ph)*(1-.35*pt)]};
const setC=(q,nivel,sobe)=>{const p=q.geometry.attributes.position,{esc,topo}=q.userData;let c=0;const lv=ph=>topo?nivel+sobe*Math.pow(Math.max(0,Math.cos(ph)),9)*(1-nivel):1;for(let i=0;i<=NH;i++)for(let j=0;j<=NP_;j++){const ph=j/NP_*6.2832,h=i/NH*lv(ph),[x,y,z]=cpS(h,ph);p.setXYZ(c++,x*esc,y+(topo?.02:0),z*esc)}if(topo){const m=[0,nivel*1.15+.02,0];p.setXYZ(c++,...m);for(let j=0;j<=NP_;j++){const ph=j/NP_*6.2832,[x,y,z]=cpS(lv(ph),ph);p.setXYZ(c++,x*esc,y+.02,z*esc)}}p.needsUpdate=true;q.geometry.computeVertexNormals()};
const CPl=copo(new T.MeshStandardMaterial({color:0xd9a66c,roughness:.15,side:2,emissive:0x7a4a20,emissiveIntensity:.3}),.93,true),CPv=copo(new T.MeshStandardMaterial({color:0xe6f4ff,transparent:true,opacity:.34,side:2,roughness:.05,depthWrite:false}),1,false);CPv.renderOrder=9;setC(CPv,1,0);
const SET=new T.Group();S.add(SET);{link(cy(bas(0xffffff),SET),V(0,-.42,0),V(0,.2,0),.035);const c=new T.Mesh(new T.ConeGeometry(.11,.24,18),bas(0xffffff));c.position.y=.3;SET.add(c)}
/* casa em corte em cima da Terra */
const CS=new T.Group();S.add(CS);{const m=M(0xffe08a,.7);rb(M(0x8a5a34,.8),.86,.06,.5,.02,0,.03,0,CS);for(const s of[-1,1])rb(m,.06,.62,.5,.02,s*.4,.35,0,CS);rb(M(0x5aa9f4,.7),.8,.62,.04,.01,0,.35,-.23,CS);rb(M(0xf4f8ff,.6),.86,.06,.5,.02,0,.68,0,CS);const g=new T.Shape();g.moveTo(-.55,0);g.lineTo(.55,0);g.lineTo(0,.4);g.closePath();const q=new T.Mesh(new T.ExtrudeGeometry(g,{depth:.5,bevelEnabled:false}),M(0xe8404e,.6));q.position.set(0,.7,-.25);q.castShadow=true;CS.add(q)}
const st=L.map((l,i)=>i?l.t-.12:0);st.push(D.frames/D.fps);const at=k=>st[L.findIndex(l=>l.k==k)];
const TB=at('teto')+.2,TD=at('liga')+.75,TF=at('desce')+.45,TH=78*Math.PI/180;
/* corpo do Ze pelo tempo total: sobe como na conta (t ao quadrado), vira, bate no teto, desce devagar */
const corpo=t=>{const r=t<TB?(t/TB)**2:t<TD?1:1-ss(TD,TF,t),th=TH*(t<TB?ss(4.6,TB,t):1-ss(TD+.1,TD+(TF-TD)*.85,t));const bq=t>TB&&t<TB+1.2?.1*Math.abs(Math.sin((t-TB)*8))*Math.exp(-(t-TB)*4.5):0;return{r,th,y:mix(.93,CE-.70,r)-bq-(t>TF?.03:0)}};
const solto=(y0,t)=>{const r=t<TB?(t/TB)**2*1.93:t<TD?9:9;const up=Math.min(CE-.14,y0+(t<TB?r:1.93*(t/TB)**2));return t<TD?up:mix(up,y0,ss(TD,TF,t))};
const DEF={
abre:{s:'coz',c:[7.4,.0,.5],d:[7.0,.02,.46],p:'cafe',x:'shock'},
puxa:{s:'coz',c:[7.3,.02,.5],d:[7.0,.02,.5],p:'puxao',x:'worry',N:[-.8,1.42,.42]},
manga:{s:'coz',c:[6.7,.1,.42],d:[6.4,.1,.42],p:'puxao',x:'shock'},
sobe:{s:'coz',c:[7.4,0,.2],d:[7.8,0,.1],p:'voa',x:'shock'},
alto:{s:'coz',c:[7.6,0,.3],d:[7.3,0,.3],p:'voa',x:'worry',N:[.86,1.15,.42]},
teto:{s:'coz',c:[7.4,0,.25],d:[7.0,0,.2],p:'estatela',x:'shock'},
escolha:{s:'coz',c:[7.1,0,.36],d:[6.7,0,.36],p:'pao',x:'happy'},
molho:{s:'coz',c:[6.6,0,.4],d:[6.4,0,.4],p:'molha',x:'smug'},
seco:{s:'coz',c:[7.0,.06,.42],d:[6.8,.06,.42],p:'estatela',x:'flat',N:[.72,.92,.62]},
gruda:{s:'coz',c:[6.3,.05,.2],d:[6.0,.05,.2],p:'agar',x:'worry'},
tensao:{s:'dois',c:[0,1.85,7.0,0,1.55,0],d:[.15,1.8,6.7,0,1.55,0],N:[-.72,2.62,0,.42]},
saco:{s:'est',c:[-.2,1.75,7.0,0,1.5,0],d:[.1,1.7,6.4,0,1.5,0],N:[.78,2.42,-.2,.4]},
triste:{s:'coz',c:[6.6,0,.25],d:[6.0,0,.3],p:'estatela',x:'worry'},
copo:{s:'dois',c:[-.3,2.1,7.0,0,1.5,0],d:[.25,2.0,6.4,.05,1.5,0],N:[-.72,2.62,0,.42]},
quero:{s:'coz',c:[6.6,0,.25],d:[6.2,0,.28],p:'estatela',x:'happy'},
preso:{s:'coz',c:[7.0,0,.2],d:[6.6,0,.2],p:'bate',x:'worry'},
curva:{s:'ceu',c:[0,1.55,8.6,0,1.45,0],d:[0,1.5,8.2,0,1.45,0],N:[-.84,3.12,0,.36]},
dez:{s:'dois',c:[-.1,1.9,8.8,.1,1.9,0],d:[.1,1.85,8.5,.1,1.9,0],p:'cafe',x:'happy'},
elev:{s:'coz',c:[6.8,0,.25],d:[6.2,0,.28],p:'estatela',x:'shock'},
liga:{s:'coz',c:[7.1,0,.3],d:[7.6,0,.25],p:'voa',x:'worry',N:[.82,1.2,.42]},
desce:{s:'coz',c:[7.6,0,.62],d:[7.9,0,.95],p:'aponta',x:'worry'},
fim:{s:'coz',c:[7.2,0,.72],d:[6.8,0,.66],p:'voce',x:'happy',N:[-.8,1.3,.42]}};
mk('ceu');
const SH=L.map(l=>({k:l.k,...DEF[l.k]}));
const FC={tensao:[0x1fa8b8,0xc0f4ee,0x64cfd0],copo:[0x7a4ae0,0xe2d4ff,0xa88af0],dez:[0xf08a4a,0xffe6cc,0xf8b880]};
window.draw=(f,cover)=>{const t=f/D.fps;let i=0;while(i<SH.length-1&&t>=st[i+1])i++;const s=SH[i],a=t-st[i],du=st[i+1]-st[i];
 const u=cl(a/du),k=s.k,sc=s.s,env=(D.env[f]||0)*.6+(D.env[f+1]||0)*.4,e=u*(1.6-.6*u),is=(...l)=>l.includes(k),cz=sc=='coz';
 for(const n in sets)sets[n].visible=n==sc||(n=='bon'&&k=='saco');const wz=L[i].w!='n',on=t>=L[i].t-.03&&t<L[i].t+L[i].d,talkZ=wz&&on,talkN=!wz&&on;
 for(const q of[...FL_,...FM,duck,EA,AT,PT,IS,LAN,BO,GO,CN,PF,COL,...AC,LJ,JA,...MG_,B1,SQ,CA,CPl,CPv,SET,CS,TX,RG])q.visible=false;FOG.intensity=0;scf.visible=false;HG.visible=false;lamp.intensity=0;CM.forEach(m=>m.t.value=t);
 const B=corpo(t),ab=t>TB,th=cz?B.th:0,C=V(0,B.y,0),q01=th/TH;
 Z.visible=!!s.p;N.visible=!!s.N&&!cover;Z.scale.setScalar(1);let x=E_[s.x||'flat'],p=P[s.p||'idle'],shk=0,lk=[0,.05],post=null;
 const wob=cz&&t<TF?1:0;Z.rotation.set(th,0,cz?(.05*Math.sin(t*1.5)*wob+(t<TB?.16*Math.sin(cl((t-5)/6)*3.14):0)):0);
 Z.position.copy(V(0,-.9,0).applyEuler(Z.rotation)).add(C);if(!cz)Z.position.set(0,0,0);
 /* camera da cozinha: gira junto com o Ze, de frente ate por baixo */
 const Ee=mix(-3,52,q01)*Math.PI/180,dr=V(0,Math.sin(Ee),-Math.cos(Ee)),up_=V(0,Math.cos(Ee),Math.sin(Ee));
 const cp=s.c.map((v,j)=>mix(v,s.d[j],e));let po,lo;
 if(cz){let[ds,dx,dy]=cp;if(cover){ds=7.2;dx=.0;dy=.62}if(i&&!is('puxa','alto','desce'))ds*=1-.03*Math.exp(-a*7);lo=C.clone().addScaledVector(up_,dy).add(V(dx,0,0));po=lo.clone().addScaledVector(dr,-ds)}
 else{po=V(cp[0],cp[1],cp[2]);lo=V(cp[3],cp[4],cp[5]);po.sub(lo).multiplyScalar(1.06).add(lo);po.lerp(lo,.06*Math.exp(-a*7))}
 pis.visible=po.y>.15;
 const NP=(X,Y,s_)=>{N.position.copy(C).addScaledVector(up_,Y).addScaledVector(dr,-.35).add(V(X,0,0));N.scale.setScalar(s_)};
 if(N.visible){if(cz)NP(...s.N);else{N.position.set(...s.N.slice(0,3));N.scale.setScalar(s.N[3])}}
 const gota=(j,X,Y,Z_,r)=>sety(GO,j,X,Y,Z_,r,r,r),noP=(o_,g,rot=[0,0,0],sc_=1)=>{o_.visible=true;const h=V(...g);post2.push(()=>{o_.position.copy(Z.localToWorld(h.clone()));o_.quaternion.copy(Z.quaternion).multiply(new T.Quaternion().setFromEuler(new T.Euler(...rot)));o_.scale.setScalar(sc_)})},post2=[];
 BAR.visible=cz;MG_.forEach(q=>q.visible=false);
 if(cover){x=E_.shock}
 if(cz){
  /* mancha na barriga: cresce sem parar ate o teto */
  const g=mix(.74,1.12,ss(-1,TB-.6,t));BA.forEach((q,j)=>{const v=q.userData.v,w=j?g*cl(.55+(t-j*.7)*.18,.45,1.05):g;q.position.set(v[0]*(.8+.3*g),.86+(v[1]-.86)*(.8+.3*g),v[2]);q.scale.set(v[3]*w,v[4]*w,v[5]*(.75+.3*g))});
  if(k=='abre'){const w=.05*Math.sin(t*13);p=p.map((v,j)=>j==3?[v[0]+w,v[1]+w*.5,v[2]]:v);lk=[.35,-.75];shk=.006}
  if(k=='puxa'){const w=.12*Math.sin(a*9)*ss(0,.3,a);p=p.map((v,j)=>j==3?[v[0]+w,v[1]+.4*w,v[2]]:j==2?[v[0]+w*.4,v[1],v[2]]:v);lk=a<1.6?[-.5,.4]:[.5,-.6];shk=.006}
  if(cover)lk=[.3,-.5];if(k=='manga'){const w=.07*Math.sin(t*17);p=p.map((v,j)=>j==3?[v[0]+w,v[1]+w,v[2]]:v);lk=[.75,-.5];shk=.008}
  if(k=='sobe'){lk=[.3*Math.sin(t*5),-.95];const w=.1*Math.sin(t*9);p=p.map((v,j)=>j==1||j==3?[v[0],v[1]+(j==1?w:-w),v[2]]:v)}
  if(k=='alto'){lk=[.35*Math.sin(t*3),.7];const w=.09*Math.sin(t*8);p=p.map((v,j)=>j==1||j==3?[v[0],v[1]+(j==1?w:-w),v[2]]:v)}
  if(k=='teto'){lk=a<.2?[0,.95]:[.5*Math.sin(t*5),.1];shk=ab&&t<TB+.4?.04*(1-(t-TB)/.4):0;if(!ab)p=P.voa}
  if(k=='escolha')lk=a<1.1?[-.55,-.1]:[0,.05];if(k=='molho'){lk=a<.5?[-.1,-.6]:[0,.05]}if(k=='seco')lk=[.65,.35];
  if(k=='gruda'){const w=.5+.5*Math.sin(a*7-1.4);p=p.map((v,j)=>j==3?[mix(.12,.42,w),mix(.88,.98,w),mix(.52,.86,w)]:j==2?[mix(.55,.66,w),mix(.8,.9,w),v[2]]:v);lk=[.2,-.75]}
  if(k=='triste')lk=[0,-.2+.1*Math.sin(t*2)];if(k=='quero'){lk=[0,.1];if(a>.75)p=P.voa}if(k=='preso'){const w=.12*Math.abs(Math.sin(t*9));p=p.map((v,j)=>j==3?[v[0],v[1],v[2]+w]:v);lk=[.5,.7*Math.sin(t*2.4)]}
  if(k=='elev')lk=[.1,.05];if(k=='liga'){lk=a<.75?[.5,.2]:[.2*Math.sin(t*4),-.9];x=a>.8?E_.shock:x}
  if(k=='desce'){lk=a<.7?[0,-.6]:[.15,.95];x=a<.7?E_.happy:E_.worry;if(t<TF)p=P.voa;shk=t>TF&&t<TF+.15?.012:0}
  if(k=='fim')lk=a<.6?[.1,.7]:[0,.05];
  /* mancha na manga, a partir de "manga" */
  const T1=at('manga')-.15;if(t>T1){const g2=ss(T1,T1+1.3,t),E1=V(...p[2]),H1=V(...p[3]),S1=V(.36,1.0,.08);const L1=H1.clone().lerp(E1,.12),L2=H1.clone().lerp(E1,mix(.14,1,cl(g2*1.8))),L3=E1.clone().lerp(S1,mix(.02,.55,cl(g2*1.8-.8)));const R1=.15+.004*Math.sin(t*5);MG_.forEach(q=>q.visible=true);link(MG_[0],L1,L2,R1);MG_[1].visible=g2>.45;link(MG_[1],E1,L3,R1);[[2,L1],[3,L2],[4,L3]].forEach(([j,v])=>{MG_[j].position.copy(v);MG_[j].scale.setScalar(R1*(j==2?1.04:1.0))});MG_[4].visible=g2>.45}
  /* fio entre a barriga e a caneca; depois do teto a caneca fica solta */
  if(t<TB){const H=p[3];noP(CN,[H[0]+.02,H[1]+.12,H[2]+.14],[.35,.4,-.35+.1*Math.sin(t*5)]);fio(V(.16,.9,.42),V(H[0]-.0,H[1]+.2,H[2]+.17),t,mix(.07,.05,ss(0,3,t)),-.24)}
  else if(k=='gruda'){const H=p[3];fio(V(.05,.86,.4),V(H[0],H[1],H[2]+.1),t,.06,.02)}
  /* pao na mao esquerda */
  {const H=p[1],d=ss(at('molho')+.12,at('molho')+.42,t),md=t>at('molho')+.45;noP(PF,[H[0]+(k=='molho'?.14:-.02),H[1]+.1,H[2]+.12],[.2,-.2,k=='molho'?.1:.35]);PF.userData.m.visible=md}
  /* bola de cafe para molhar o pao */
  if(t>TB&&t<TD){BO.visible=true;const m=k=='molho';const g=m?V(.34,1.0,.98):null;if(m)post2.push(()=>BO.position.copy(Z.localToWorld(g.clone())));else BO.position.set(-1.02,CE-.62+.03*Math.sin(t*1.3),.75);BO.scale.setScalar(m?.2+.015*Math.sin(t*9):.15);if(is('seco','gruda'))BO.visible=true}
  /* soltos: todos no mesmo ritmo */
  const PZ=[[-1.0,1.05,-1.2],[1.08,.98,-1.35],[.92,.72,-1.0]];AC.forEach((q,j)=>{const z=PZ[j];q.visible=true;q.position.set(z[0],solto(z[1],t),z[2]);q.rotation.set(t*.4*wob+j,t*.3*wob,j)});
  COL.visible=true;COL.position.set(-1.12,solto(.98,t),-.75);COL.rotation.set(.3,.4,.6+t*.25*wob);LJ.visible=true;LJ.position.set(1.2,solto(1.1,t),-1.9);LJ.rotation.set(0,0,t*.3*wob);
  if(t>=TB){CN.visible=true;const v=ss(TB,TB+1.0,t);CN.position.set(mix(.95,1.1,v),t<TD?CE-.3+.02*Math.sin(t):mix(CE-.3,1.13,ss(TD,TF,t)),mix(.3,-.9,v));CN.rotation.set(.5*(1-ss(TD,TF,t)),.4,t<TD?.6+t*.12:(.6+TD*.12)*(1-ss(TD,TF,t)));CN.scale.setScalar(1)}
  /* carimbo e gotas no teto */
  CAR.visible=ab;if(ab){const v=ss(TB,TB+.35,t);CAR.scale.setScalar(.55+.45*v)}
  if(ab){GO.visible=true;for(let j=0;j<90;j++){const an=h2(j,1)*6.283,R_=(1.02+.5*h2(j,2)),v=ss(TB+.02*h2(j,7),TB+.3+.35*h2(j,3),t),r=j<44?(.025+.05*h2(j,4)**2):0,X=Math.cos(an)*R_*v*.98,Zz=Math.sin(an)*R_*1.2*v,arc=Math.sin(v*3.14)*.25*h2(j,5);sety(GO,j,X,CE-.02-arc,Zz,r*1.15,r*(.6+.5*(1-v)),r*1.15)}GO.instanceMatrix.needsUpdate=true}
 }
 if(!cz&&s.p){BAR.visible=false}
 if(k=='tensao'){BO.visible=true;const h=du*.53,v=ss(.2,1.7,a),w=ss(h,h+.45,a),z=ss(h+.35,h+1.25,a);const am=mix(.28,.03,v)+.1*Math.exp(-Math.abs(a-h-.45)*4);BO.material.userData.u.a.value=am;const wb=(1-v)*.35;BO.position.set(mix(0,.0,z),1.5+.04*Math.sin(t*1.7),0);BO.scale.set(.52*(1+wb*Math.sin(a*6))+.2*z,.52*(1-wb*Math.sin(a*6))-.16*z,.5-.06*z);
  if(a>h-.5){PF.visible=true;PF.userData.m.visible=false;PF.position.set(mix(2.4,.55-.12*z,ss(h-.5,h+.35,a)),1.52+.03*Math.sin(t*2),.12);PF.rotation.set(.3,-.2,.08);PF.scale.setScalar(2.1)}
  if(a>.9&&a<h-.1){PT.visible=false}}else BO.material.userData.u.a.value=.06;
 if(k=='saco'){B1.visible=true;B1.position.set(-.1,.75+.05*Math.sin(t*1.5),0);B1.scale.setScalar(1.3);B1.rotation.set(0,.12,.04*Math.sin(t*1.1));const w=.03*Math.sin(t*2);B1.userData.set([[[-.2,.75,0],[-.42,.66,.2],[-.14,.62+w,.46]],[[.2,.75,0],[.42,.66,.2],[.16,.62+w,.46]],[[-.12,.25,0],[-.16,-.02,.12],[-.18,-.3,.02+w]],[[.12,.25,0],[.16,-.02,.12],[.18,-.3,.02-w]]]);B1.updateMatrixWorld(true);SQ.visible=CA.visible=true;SQ.position.copy(B1.localToWorld(V(0,.6+w,.5)));SQ.rotation.set(-.1,.12,0);SQ.scale.setScalar(1.05);link(CA,B1.localToWorld(V(.03,.8+w,.5)),B1.localToWorld(V(.0,1.075,.28)),.022);
  duck.visible=true;duck.position.set(.92,1.12+.05*Math.sin(t*1.5),-1.3);duck.rotation.set(.1,2.6,.3*Math.sin(t));duck.scale.setScalar(1.0);
  GO.visible=true;for(let j=0;j<90;j++){const r=j<5?.03+.035*h2(j,4):0;gota(j,-.95+.25*h2(j,1)+.03*Math.sin(t+j),1.3+.7*h2(j,2)+.04*Math.sin(t*1.2+j*2),-.5,r)}GO.instanceMatrix.needsUpdate=true}
 if(k=='copo'){CPl.visible=CPv.visible=true;const v=ss(du*.42,du*.8,a),ry=-.45+.25*Math.sin(t*.8);setC(CPl,.46,v*1.0);for(const q of[CPl,CPv]){q.position.set(-.24,.95+.05*Math.sin(t*1.5),0);q.rotation.set(.18,ry,.06*Math.sin(t*1.2));q.scale.setScalar(1.05)}SET.visible=a>du*.42;if(SET.visible){CPv.updateMatrixWorld(true);const g=ss(du*.42,du*.55,a);SET.position.copy(CPv.localToWorld(V(1.12,.72+.12*Math.sin(t*5),.15)));SET.rotation.set(0,0,-.32);SET.scale.setScalar(1.05*g+.01)}}
 if(k=='curva'){const R_=2.35,cy_=-1.05,f0=-.34,T0=.9,w0=.6/(du-1.6),v=Math.min(a-T0,du-1.5),fi=f0+w0*(v<0?v*.3:v);terra(0,cy_,0,R_,.9+(a)*w0,.12);EA.rotation.set(0,0,-w0*(a-T0));CS.visible=true;CS.position.set(Math.sin(fi)*R_,cy_+Math.cos(fi)*R_,0);CS.rotation.set(0,0,-fi);BO.visible=true;const hh=.2,P0=V(Math.sin(f0)*(R_+hh),cy_+Math.cos(f0)*(R_+hh),.12),Td=V(Math.cos(f0),-Math.sin(f0),0);let rr=Math.max(0,v)*w0*(R_+hh);let q=P0.clone().addScaledVector(Td,rr);if(v<0){q=V(Math.sin(fi)*(R_+hh),cy_+Math.cos(fi)*(R_+hh),.12)}else{const lim=R_+.52,d=V(q.x,q.y-cy_,0).length();if(d>lim){q.x*=lim/d;q.y=cy_+(q.y-cy_)*lim/d}}BO.position.copy(q);BO.scale.setScalar(.125);s._=[P0,Td,rr,R_,cy_,f0,fi,v]}
 if(k=='dez'){TX.visible=RG.visible=true;Z.position.set(-.42,0,0);Z.rotation.y=.12;const H=p[3];noP(CN,[H[0]+.02,H[1]+.12,H[2]+.14],[0,.3,0]);PF.visible=false;const Tz=.5,tt=cl((a-Tz)/(du-1.15)),y0=1.42,y1=3.4;BO.visible=true;post2.push(()=>{const b=Z.localToWorld(V(H[0]+.02,1.42,H[2]+.14));BO.position.set(b.x,mix(y0,3.37,tt*tt),b.z)});BO.scale.set(.15,.15*(tt>=1?.6:1),.15);RG.position.set(1.0,2.32,-.1);lk=[.45,mix(-.2,.95,tt)];s._=tt}
 cam.up.set(0,1,0);po.x+=Math.sin(t*61)*shk+Math.sin(t*.9)*.03;po.y+=Math.cos(t*53)*shk+Math.sin(t*.7)*.02;cam.position.copy(po);cam.lookAt(lo);cam.updateMatrixWorld();sky.position.copy(cam.position);
 const ce=sc=='ceu';const c=FC[k]||(ce?[0x0a0a30,0x2a2060,0]:cz?[0x5aa9f4,0xbfe2ff,0]:[0x2a1c58,0x6a50b0,0]);U.a.value.set(c[0]);U.b.value.set(c[1]);if(sc=='dois')Do.userData.f.material.color.set(c[2]);U.s.value=ce?1:0;U.n.value=ce?.5:0;U.t.value=t;U.be.value=0;
 key.color.set(0xfff2dc);key.intensity=ce?2.7:cz?mix(2.5,2.0,q01):2.5;const kp=V(-2.6,6,5.5).lerp(V(-2.2,-4.2,3.4),q01);key.position.copy(kp).add(cz?V(0,q01*CE,0):V(0,0,0));key.target.position.set(0,cz?C.y:1.2,0);hemi.color.set(0xf4f8ff);hemi.groundColor.set(cz?cc(0x9aa0b8,0xd8e4f8,q01).getHex():0x8a88a0);hemi.intensity=1.1;S.environmentIntensity=.35;S.fog=null;rim.color.set(0xa8c0ff);rim.intensity=1;nl.distance=3;
 /* bracos: mistura com a pose da cena anterior */
 const en=ss(0,.2,a),pp=i&&SH[i-1].p&&SH[i-1].s==sc?P[SH[i-1].p]:p;p=p.map((q,j)=>Array.isArray(q)?q.map((v,m)=>mix(pp[j][m],v,en)):q);if(Z.visible){arms(p,t,shk>.015);
 const b_=Math.sin(t*2.4)*.012;body.scale.set(1-b_*.5,1+b_,1);HD.position.y=1.72+b_*1.5+(talkZ?env*.03:0);
 HD.rotation.set(-lk[1]*.2-q01*.22+(talkZ?Math.sin(t*6)*.025:0),lk[0]*.42+Math.sin(t*1.1)*.03,Math.sin(t*1.7)*.03);
 const fl_=cz&&t<TF?ss(0,1.5,t)*(1-ss(TF-.4,TF,t)):0;LG.forEach(l=>{const b=.12*Math.sin(t*2.1+l.s*1.4)*fl_;l.b.position.set(l.s*(.21+.07*q01),.09,.07+b-.05*q01);l.b.rotation.x=.35*fl_;link(l.a,V(l.s*.18,.56,0),V(l.b.position.x,.15,l.b.position.z-.03),.145)});
 const bl=(t*.37+.13)%1<.045||(t*.61+.4)%1<.03?.1:1;eyes.forEach(([g,q])=>{g.scale.y=x.e*(i==0&&a<.3?1:bl);g.scale.x=mix(1,x.e,.5);q.position.set(lk[0]*.045,cl(lk[1],-1,1)*.045,0)});brows.forEach((q,j)=>{const m=j?1:-1;q.position.y=.215+x.b+(talkZ?env*.012:0);q.rotation.z=Math.PI/2+m*x.r});
 mouth(x.w*(talkZ?1-env*.18:1),x.s,talkZ?.012+env*.12:x==E_.shock?.07:x==E_.happy?.05:0);cheek.forEach(q=>q.visible=false)}
 Z.updateMatrixWorld(true);post2.forEach(q=>q());
 if(N.visible){nl.intensity=.4;N.position.y+=Math.sin(t*2.3)*.04;N.up.copy(cz?up_:UP);N.lookAt(mix(N.position.x,cam.position.x,.8),cam.position.y,cam.position.z);N.rotateZ(Math.sin(t*1.9)*.07);nb.forEach((q,j)=>{const v=talkN?.02+env*.075*(.5+.5*Math.sin(t*31+j*1.7)):.012;q.scale.set(.02,v,.012)});const q=(t*.43)%1<.04?.15:1;ne.forEach(m=>m.scale.y=.045*q)}else nl.intensity=0;nl.position.set(0,0,.5);
 R.render(S,cam);o.drawImage(R.domElement,0,0,W,H);
 const vg=o.createRadialGradient(W/2,H*.45,H*.3,W/2,H*.5,H*.72);vg.addColorStop(0,'rgba(5,3,25,0)');vg.addColorStop(1,'rgba(5,3,25,.2)');o.fillStyle=vg;o.fillRect(0,0,W,H);
 if(cover){txt(cover[0],W/2,265,`900 ${cover[2]||140}px Poppins`,'#fff',30);txt(cover[1],W/2,440,`900 ${cover[3]||150}px Poppins`,'#ffd23d',32);return}
 if(t<3.4)qbox(t,t<.3?mix(.92,1,ss(0,.3,t)):1-ss(3.2,3.4,t)*.999);
 const op=(kk,sel)=>{opc('MOLHA','SECO',kk,sel,'#a0561c','#e0922a');if(kk>.9)txt('O PÃO?',W/2,412,'800 50px Poppins','#fff',14)};
 const tr_=(A,B_,c_,w_=9)=>{o.save();o.setLineDash([22,18]);o.strokeStyle=c_;o.lineWidth=w_;o.lineCap='round';o.beginPath();A.forEach((q,j)=>{pv.copy(q).project(cam);o[j?'lineTo':'moveTo']((pv.x+1)*W/2,(1-pv.y)*H/2)});o.stroke();o.restore()};
 if(k=='escolha')op(pop(a-1.15),-1);if(k=='molho')op(1,0);if(k=='seco')op(1,1);
 if(k=='tensao'&&a>.9)pill('TENSÃO SUPERFICIAL',a<2.2?230:230,pop(a-2.2),'#0f7a8a',62);
 if(k=='saco')pill('NA ESTAÇÃO ESPACIAL',230,pop(a-.5),'#5a3ad8',60);
 if(k=='copo'){pill('COPO ESPACIAL',230,pop(a-.6),'#4a22b8',66);if(a>du*.42)lab('VINCO',.6,2.62,0,pop(a-du*.42)*1.5,'#ffd23d',0)}
 if(k=='curva'){const[P0,Td,rr,R_,cy_,f0,fi,v]=s._;if(v>0){tr_([P0,P0.clone().addScaledVector(Td,2.75)],0,'#ffd23d');const A=[];for(let j=0;j<=20;j++){const q=mix(f0,f0+1.05,j/20);A.push(V(Math.sin(q)*(R_+.2),cy_+Math.cos(q)*(R_+.2),.3))}tr_(A,0,'#fff');lab('CASA: FAZ A CURVA',0,.66,.3,pop(a-du*.42)*1.25,'#fff',0);lab('SOLTO: SEGUE RETO',.0,2.56,.3,pop(a-du*.7)*1.25,'#ffd23d',0)}pill('A TERRA GIRA',230,pop(a-1.1)*(a<du*.42?1:1),'#1a5ad0',62)}
 if(k=='dez'){const v=s._;big(`${Math.round(v*10)} s`,250,pop(a-.4),'#ffd23d',150,300);lab('1,4 m',.98,.98,-.1,pop(a-.9)*1.2,'#fff',0);if(a>1.2)txt('EM SÃO PAULO',300,322,'800 46px Poppins','#fff',13)}
 if(k=='liga'){const g=ss(TD,st[i+1],t);o.save();o.translate(W/2,240);const kk=pop(a-.3);o.scale(kk,kk);o.fillStyle='#1c1440';o.beginPath();o.roundRect(-330,-70,660,130,40);o.fill();o.fillStyle='#fff';o.font='800 42px Poppins';o.textAlign='center';o.fillText('GRAVIDADE',0,-18);o.fillStyle='#4a4080';o.beginPath();o.roundRect(-280,6,560,30,15);o.fill();o.fillStyle='#3ad07a';o.beginPath();o.roundRect(-280,6,30+530*g,30,15);o.fill();o.restore()}
 if(k=='fim'){const f0=du-1.55;if(a>.35&&a<f0-.1)pill('SEGUE O ZÉ',270,pop(a-.4)*(1+.03*Math.sin(t*7)),'#ff3d5a',78);if(a>=f0)op(pop(a-f0),0)}
 captions(i,t)};
window.shots=st;draw(0);window.ready=true;
