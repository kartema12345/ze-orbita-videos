/* V24: e se voce fosse a pe ate a Lua */
Object.assign(P,{mostra:[[-.62,.95,.3],[-.62,1.38,.42],[.7,1.0,.25],[.72,1.42,.5],0,0],pe:[[-.5,.78,.38],[-.05,.72,.72],[.55,.78,.38],[.42,.72,.72],0,0],anda:[[-.6,.85,.15],[-.55,.8,.45],[.6,.85,.0],[.55,.7,-.2],0,0],corre:[[-.55,1.1,.35],[-.4,1.35,.8],[.55,1.1,.35],[.4,1.35,.8],0,0],marmita:[[-.58,.88,.36],[-.3,.95,.72],[.58,.88,.36],[.3,.95,.72],0,0]});
/* tenis: cabedal, sola que abre pelo bico, dentes de prego e lingua */
const tA=M(0x1f9dff,.55),tB=M(0xffffff,.5),tC=M(0xffd21f,.5),tD=M(0x7a1028,.7),tE=M(0xff7a96,.6);
const mkT=(p,c=tA)=>{const G=new T.Group();p.add(G);el(c,0,.15,.05,.165,.125,.27,G);el(c,0,.2,-.13,.145,.15,.15,G);el(tB,0,.115,.2,.15,.075,.14,G);const k=new T.Mesh(new T.TorusGeometry(.115,.035,10,28),tB);k.rotation.x=Math.PI/2;k.position.set(0,.325,-.13);G.add(k);for(let i=0;i<3;i++)link(cy(tC,G),V(-.075,.262-i*.012,.02+i*.07),V(.075,.262-i*.012,.02+i*.07),.016);
 el(tD,0,.075,.03,.15,.035,.25,G);const q=new T.Group();q.position.set(0,.055,-.25);G.add(q);const s=rb(tB,.33,.06,.6,.028,0,-.02,.28,q);rb(M(0xff3d6a,.6),.335,.022,.605,.01,0,-.045,.28,q);el(tE,0,.02,.3,.085,.025,.2,q);
 const n=[];for(let i=0;i<7;i++){const a=(i/6-.5)*2.4,c1=new T.Mesh(new T.ConeGeometry(.018,.06,8),tB);c1.position.set(Math.sin(a)*.135,.035,.4+Math.cos(a)*.14);q.add(c1);n.push(c1)}
 return{G,q,op:k=>{q.rotation.x=k*.85;n.forEach(m=>m.visible=k>.08)}}};
const TH=mkT(S),TF=[mkT(Z),mkT(Z)],TV=mkT(S,M(0xff8a1c,.6));
/* pe de meia furada com o dedao de fora */
const ME=new T.Group();Z.add(ME);const mei=M(0xf6f2e6,.95),dedM=M(0xd08a5c,.55);{el(mei,0,.12,.0,.13,.12,.23,ME);el(mei,0,.2,-.12,.125,.17,.13,ME);el(M(0xff3d6a,.9),0,.3,-.12,.13,.03,.135,ME)}
const DE=el(dedM,-.085,.1,.25,.06,.06,.085,ME),unha=el(M(0xffd8cc,.3),-.085,.14,.31,.034,.018,.03,ME);const de2=M(0xc17a49,.6);for(let i=0;i<4;i++)el(de2,-.012+i*.043,.088-i*.004,.245-i*.022,.034,.036,.06,ME);
/* escada ate a Lua */
const EN=34,DX=.95,RY=.24,ES=new T.Group();S.add(ES);const eM=[M(0x2fd0c0,.5),M(0xf4f7ff,.5)];const EP=eM.map(m=>{const q=new T.InstancedMesh(new RB(.93,.1,1.7,3,.035),m,EN/2);q.frustumCulled=false;q.castShadow=q.receiveShadow=true;ES.add(q);return q}),EB=new T.InstancedMesh(new T.CylinderGeometry(.022,.022,1,8),M(0xffc21f,.4,{emissive:0xff9a00,emissiveIntensity:.25}),EN);EB.frustumCulled=false;ES.add(EB);const EC=new T.InstancedMesh(new T.SphereGeometry(.06,12,10),bas(0xffe27a),EN);EC.frustumCulled=false;ES.add(EC);
const d3_=new T.Object3D(),sety=(m,i,x,y,z,sx=1,sy=1,sz=1,rx=0,ry=0,rz=0)=>{d3_.position.set(x,y,z);d3_.scale.set(sx,sy,sz);d3_.rotation.set(rx,ry,rz);d3_.updateMatrix();m.setMatrixAt(i,d3_.matrix)};
const escada=sc=>{ES.visible=true;const b=Math.floor(sc),f=sc-b;for(let i=0;i<EN;i++){const j=i-13-f,x=j*DX,y=j*RY,z=-x*.32,id=((i+b)%2+2)%2;sety(EP[id],i>>1,x,y-.05,z,1,1,1,0,.25,0);sety(EB,i,x,y+.35,z-.82,1,.75,1);sety(EC,i,x,y+.74,z-.82)}for(const m of[...EP,EB,EC])m.instanceMatrix.needsUpdate=true};
/* Terra e Lua */
const EA=pl(earT,S,{fog:false}),AT=new T.Mesh(new T.SphereGeometry(1,64,48),new T.ShaderMaterial({transparent:true,depthWrite:false,side:1,blending:T.AdditiveBlending,vertexShader:'varying vec3 n,v;void main(){vec4 w=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-w.xyz);gl_Position=projectionMatrix*w;}',fragmentShader:'varying vec3 n,v;void main(){float f=pow(clamp(-dot(n,v)*3.2,0.,1.),1.6);gl_FragColor=vec4(vec3(.25,.6,1.)*f*.9,f);}'}));S.add(AT);EA.castShadow=EA.receiveShadow=false;
const terra=(x,y,z,s,r=0,rx=.3)=>{EA.visible=AT.visible=true;EA.position.set(x,y,z);EA.scale.setScalar(s);EA.rotation.set(rx,r,0);AT.position.copy(EA.position);AT.scale.setScalar(s*1.06)};
const CRT=[...Array(46)].map((_,i)=>{const a=h2(i,1)*6.283,y=h2(i,2)*2-1,r=Math.sqrt(1-y*y);return[r*Math.cos(a),y,r*Math.sin(a),.05+.2*h2(i,3)**3]});
const luT=ptex((x,y,z)=>{const m=fb(x*1.5+5,y*1.5+2,z*1.5+8,4);let k=lm([214,214,222],[142,144,160],(m-.46)*6);const g=(fb(x*9,y*9,z*9,3)-.45)*40;for(const[a,b,c,s]of CRT){const d=Math.hypot(x-a,y-b,z-c)/s;if(d<1.25)k=d<.85?lm(k,[128,130,146],.6):lm(k,[240,240,246],.75*(1-(d-.85)/.4))}return k.map(v=>v+g)},1024,512);
const LU=new T.Group();S.add(LU);const LUb=pl(luT,LU,{roughness:.95,emissive:0x8890b0,emissiveIntensity:.12});LUb.castShadow=LUb.receiveShadow=false;const LF=face(LU,1,0x3a1a30);const LL=[-1,1].map(s=>({s,a:cy(M(0xc4c6d2,.8),LU),t:mkT(LU,M(0xff3d8a,.5))}));LL.forEach(l=>l.t.G.scale.setScalar(1.25));
const lua=(x,y,z,s,{f=0,run=0,t=0,ry=0}={})=>{LU.visible=true;LU.position.set(x,y,z);LU.scale.setScalar(s);LU.rotation.set(0,ry,0);LF.visible=!!f;LUb.rotation.y=2.2;LL.forEach(l=>{const w=Math.sin(t*15+(l.s>0?0:3.14));l.a.visible=l.t.G.visible=!!run;if(run){const p=V(l.s*.4,-1.45+Math.max(0,w)*.2,.1+w*.35);link(l.a,V(l.s*.35,-.8,0),p.clone().add(V(0,.3,-.1)),.09);l.t.G.position.copy(p);l.t.op(0)}})};
/* monte de tenis */
const NP=70,cPa=[0x1f9dff,0xff3d6a,0xffd21f,0x2fd0a0,0x9a5cff,0xff8a1c],pcM=()=>M(0xffffff,.6);
const MP=[[SG,[0,.15,.05,.165,.125,.27],1],[SG,[0,.2,-.13,.145,.15,.15],1],[SG,[0,.115,.2,.15,.075,.14],0],[new RB(.33,.07,.6,2,.03),[0,.035,.03,1,1,1],0]].map(([g,o_,c])=>{const q=new T.InstancedMesh(g==SG?new T.SphereGeometry(1,18,12):g,pcM(),NP);q.frustumCulled=false;q.castShadow=q.receiveShadow=true;S.add(q);for(let i=0;i<NP;i++)q.setColorAt(i,new T.Color(c?cPa[i%6]:0xffffff));q.userData=o_;return q});
const mA_=new T.Matrix4(),mB_=new T.Matrix4();const tenis=(i,x,y,z,s,rx,ry,rz)=>{d3_.position.set(x,y,z);d3_.scale.setScalar(Math.max(s,.0001));d3_.rotation.set(rx,ry,rz);d3_.updateMatrix();mA_.copy(d3_.matrix);for(const q of MP){const o_=q.userData;mB_.makeScale(o_[3],o_[4],o_[5]).setPosition(o_[0],o_[1],o_[2]);mB_.premultiply(mA_);q.setMatrixAt(i,mB_)}};
const monte=(a,n0,sc=1)=>{MP.forEach(q=>q.visible=true);for(let i=0;i<NP;i++){const L_=i/NP,r=mix(1.75,.35,L_)*Math.sqrt(h2(i,1)*.8+.2),an_=i*2.4,x=Math.cos(an_)*r,z=Math.sin(an_)*r*.6+.35,y=.02+L_*.95*(1-.3*h2(i,4)),q=a*1.0-(i-n0)*.035,fy=i<n0?0:q<0?9:Math.max(0,5*(1-(q/.5)**2));tenis(i,x*sc,y+(q>.5||i<n0?0:fy),z,q<0&&i>=n0?0:1.05,(h2(i,6)-.5)*1.6,h2(i,7)*6.28,(h2(i,8)-.5)*1.8)}MP.forEach(q=>q.instanceMatrix.needsUpdate=true)};
/* foguete com janela, cara de lata, e saquinho amarrado */
const FO=new T.Group();S.add(FO);{const pf=[[0,-1.0],[.42,-1.0],[.52,-.6],[.55,0],[.48,.55],[.28,1.0],[0,1.32]].map(q=>new T.Vector2(...q)),b=new T.Mesh(new T.LatheGeometry(new T.SplineCurve(pf).getPoints(40).map(q=>new T.Vector2(Math.max(0,q.x),q.y)),40),M(0xf6f7ff,.35));b.castShadow=true;FO.add(b);const n=new T.Mesh(new T.ConeGeometry(.3,.46,32),redM);n.position.y=1.17;FO.add(n);for(let i=0;i<3;i++){const g=new T.Group();g.rotation.y=i*2.094+.5;FO.add(g);const f=rb(redM,.42,.62,.07,.03,.6,-.88,0,g);f.rotation.z=.35}const w=new T.Mesh(new T.TorusGeometry(.33,.06,14,40),met);w.position.set(0,.15,.5);FO.add(w);const v=new T.Mesh(new T.CircleGeometry(.33,40),M(0x14204a,.2));v.position.set(0,.15,.51);FO.add(v)}
const SA=new T.Group();S.add(SA);{const m=M(0xe8c25a,.45,{transparent:true,opacity:.92});el(m,0,0,0,.24,.23,.2,SA);const c=new T.Mesh(new T.ConeGeometry(.1,.2,20),m);c.position.y=.24;SA.add(c);const e=new T.Mesh(new T.ConeGeometry(.12,.14,20,1,true),m);e.rotation.x=Math.PI;e.position.y=.38;SA.add(e);const r=new T.Mesh(new T.TorusGeometry(.055,.025,10,24),redM);r.rotation.x=Math.PI/2;r.position.y=.31;SA.add(r);el(M(0x6a3f1c,.8),0,-.08,.03,.15,.1,.12,SA)}
/* mosquinhas */
const MO=[0,1,2,3].map(i=>{const g=new T.Group();SA.add(g);el(dk,0,0,0,.022,.02,.03,g);for(const s of[-1,1])el(whi,s*.025,.018,0,.022,.006,.014,g);return g});
/* estacao espacial e astronauta que flutua */
const IS=new T.Group();S.add(IS);{link(cy(met,IS),V(-1.5,0,0),V(1.5,0,0),.05);for(const s of[-1,1])for(const x of[.85,1.35])for(const y of[-1,1]){rb(M(0xd88a1c,.35,{metalness:.4,emissive:0x8a4a00,emissiveIntensity:.35}),.34,.95,.02,.008,s*x,y*.58,0,IS);for(let i=0;i<4;i++)rb(dk,.34,.012,.026,.004,s*x,y*(.25+i*.22),0,IS)}for(const[x,l]of[[0,.5],[-.34,.3],[.34,.3]]){const c=cy(whi,IS);link(c,V(x,-l,.12),V(x,l,.12),.15);el(whi,x,l,.12,.15,.1,.15,IS);el(whi,x,-l,.12,.15,.1,.15,IS)}const c=cy(met,IS);link(c,V(-.45,0,.14),V(.45,0,.14),.13)}
const AS=new T.Group();S.add(AS);{el(whi,0,.62,0,.27,.27,.26,AS);el(M(0xffb03a,.1,{metalness:.7}),0,.62,.09,.2,.18,.2,AS);el(whi,0,.12,0,.24,.32,.2,AS);rb(met,.36,.4,.16,.05,0,.16,-.22,AS);AS.userData=[-1,1].map(s=>{const a=cy(whi,AS),h=el(M(0xff5a3a,.5),0,0,0,.08,null,null,AS),l=cy(whi,AS),b=el(whi,0,0,0,.1,.08,.14,AS);return{s,a,h,l,b}})}
const astro=t=>AS.userData.forEach(q=>{const h=V(q.s*.55,.3+.2*Math.sin(t*2.4+q.s),.1);link(q.a,V(q.s*.2,.28,0),h,.075);q.h.position.copy(h);const f=V(q.s*.2,-.52+.05*Math.sin(t*2+q.s),.08*Math.sin(t*1.7+q.s*2));link(q.l,V(q.s*.12,-.1,0),f,.09);q.b.position.copy(f)});
/* balanca de banheiro */
const BA=new T.Group();S.add(BA);rb(M(0xff5a8a,.5),.95,.14,.75,.05,0,.05,.1,BA);
/* pontinhos em orbita e passos */
const PT=new T.InstancedMesh(new T.SphereGeometry(1,12,10),bas(0xffffff),64);PT.frustumCulled=false;for(let i=0;i<64;i++)PT.setColorAt(i,new T.Color(0xffffff));S.add(PT);
const LI=new T.InstancedMesh(new T.SphereGeometry(1,8,6),bas(0xffffff,{transparent:true,opacity:.6,depthWrite:false}),80);LI.frustumCulled=false;S.add(LI);
/* nuvens do comeco */
const NV=[...Array(12)].map((_,i)=>{const g=new T.Group();S.add(g);for(let k=0;k<5;k++)el(M(0xffffff,1,{emissive:0x9ab8e0,emissiveIntensity:.25}),(k-2)*.6,.25*(h2(i,k)-.3),(h2(i,k+7)-.5)*.6,.5+.4*h2(i,k+3),.4+.2*h2(i,k+4),.5,g).castShadow=false;return g});
/* placas */
const PL=new T.Group();S.add(PL);{link(cy(wood,PL),V(0,0,-.06),V(0,2.2,-.06),.05);plate('ESPAÇO|100 km','#2a3ad8',1.35,PL,0,1.95,.02,512,240,88);PL.userData=plate('PRAIA|bem longe','#e0821a',1.35,PL,0,1.22,.02,512,240,72)}
const PO_=new T.Group();S.add(PO_);{link(cy(met,PO_),V(0,0,-.05),V(0,2.0,-.05),.045);plate('ÔNIBUS|PRA TERRA','#1f9a5a',1.2,PO_,0,1.8,.02,512,260,80)}
/* marmita vazia */
const MR=new T.Group();Z.add(MR);{rb(M(0xc8d0e0,.3,{metalness:.5}),.62,.16,.4,.05,0,0,0,MR);rb(M(0x5a6478,.5),.54,.02,.32,.01,0,.085,0,MR);const l=rb(M(0xff3d6a,.4),.62,.06,.4,.025,0,.24,-.28,MR);l.rotation.x=-1.25;el(M(0xd8a050,.8),.1,.11,.04,.03,.02,.03,MR);el(M(0xd8a050,.8),-.12,.11,-.05,.02,.015,.02,MR)}
/* solo da Lua */
const Lu=mk('lua');gnd(Lu,0xa4a6b2,.9,16,31);rocks(Lu,0x868894,14,52);mts(Lu,[0x9a9ca8,0x82848f],9,22,3.6);
mk('alt');mk('meio');mk('ceu');mk('orb');mk('vida');mk('perto');
const DUS=[...Array(18)].map(()=>{const q=new T.Sprite(new T.SpriteMaterial({map:glowT,color:0xc8cad6,transparent:true,depthWrite:false,opacity:.5}));S.add(q);return q});
const EST=[0,1,2,3,4].map(i=>{const s=new T.Shape();for(let j=0;j<10;j++){const a=j*.6283+1.5708,r=j%2?.045:.11;s[j?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}const q=new T.Mesh(new T.ShapeGeometry(s),bas(0xffd23d,{side:2}));S.add(q);return q});
const X0=[0x04051c,0x101a50,1,.35,0,0xfff2dc,3.3,-4,6,6,0xbcd0ff,0x3a4a8a,1.0,.38];
const CF={alt:X0,meio:[0x0c0426,0x34105c,1,1,0,0xfff0e0,3.2,-4,6,6,0xd8c0ff,0x4a2a7a,1.05,.38],ceu:[0x06103c,0x6ab8f8,.5,0,0,0xfff4dc,3.2,-4,6,6,0xd8ecff,0x5a80c0,1.1,.4],orb:[0x05082a,0x0c2a5c,1,.4,0,0xfff2dc,3.2,-4,5,7,0xbcd8ff,0x2a4a8a,1.0,.4],vida:[0x0a0630,0x2a1468,1,.7,0,0xfff2dc,3.2,-4,5,7,0xd0c8ff,0x3a2a8a,1.05,.4],perto:[0x03040f,0x1c1e38,1,.2,0,0xfff6e8,3.3,-4,6,6,0xc8d0f0,0x8088a8,1.0,.38],lua:[0x030410,0x0c0f28,1,.15,0,0xfff6e8,3.4,-4,6,6,0xc8d4ff,0x8a8c9a,.9,.35]};
const DEF={
abre:{s:'alt',c:[.15,2.05,6.2,.2,1.85,0],d:[.18,2.0,5.6,.2,1.85,0],p:'mostra',x:'shock',nN:1},
ceu:{s:'alt',c:[.2,2.05,6.4,.2,1.85,0],d:[.1,2.6,9.6,.1,1.9,0],p:'mostra',x:'worry',N:[-.72,2.95,.4,.55]},
sola:{s:'alt',c:[.1,1.5,6.9,0,.75,0],d:[-.05,1.3,6.2,0,.62,0],p:'shrug',x:'angry',nN:1},
pares:{s:'alt',c:[-.3,2.3,8.6,0,1.75,0],d:[.2,2.1,7.6,0,1.75,0],p:'fall',x:'shock',N:[-.85,3.0,.5,.55]},
anos:{s:'meio',c:[-.3,2.0,8.4,.1,1.75,0],d:[.3,1.9,7.4,.1,1.75,0],p:'anda',x:'worry',N:[-.82,2.75,.5,.55]},
escolha:{s:'meio',c:[.1,1.85,6.6,0,1.6,0],d:[0,1.8,5.8,0,1.62,0],p:'shrug',x:'happy',nN:1},
saco:{s:'meio',c:[-.1,2.0,8.0,.1,1.9,0],d:[.2,1.9,7.0,.1,1.85,0],p:'cheeks',x:'worry',N:[0,0,0,.4]},
espaco:{s:'ceu',c:[-.3,2.0,8.6,.1,1.75,0],d:[.3,1.9,7.6,.1,1.75,0],p:'anda',x:'happy',nN:1},
cem:{s:'ceu',c:[-.2,2.1,7.8,.1,1.75,0],d:[.2,2.0,7.0,.1,1.7,0],p:'hips',x:'shock',N:[-.8,2.95,.5,.55]},
estacao:{s:'orb',c:[-.3,2.1,9.0,.1,2.2,0],d:[.2,2.0,8.2,.1,2.2,0],p:'point',x:'happy',nN:1},
queda:{s:'orb',c:[.1,2.0,7.2,0,1.75,0],d:[-.1,1.9,6.6,0,1.75,0],p:'hips',x:'flat',N:[-.85,2.6,.4,.5]},
barba:{s:'meio',c:[.1,1.85,6.2,0,1.5,0],d:[0,1.8,5.2,0,1.48,0],p:'marmita',x:'worry',nN:1},
foge:{s:'meio',c:[-.2,2.2,9.6,.1,2.2,0],d:[.3,2.1,8.8,.2,2.2,0],p:'corre',x:'shock',N:[-.95,3.2,.5,.58]},
volta:{s:'meio',c:[-.1,1.9,8.6,.1,1.9,0],d:[.1,1.85,7.9,.1,1.9,0],p:'corre',x:'angry',nN:1},
vira:{s:'meio',c:[0,1.9,7.4,0,1.6,0],d:[0,1.8,6.6,0,1.6,0],p:'panic',x:'shock',nN:1},
puxa:{s:'perto',c:[.2,1.9,9.2,0,1.9,0],d:[-.1,1.8,8.4,0,1.9,0],p:'panic',x:'worry',N:[-.9,1.45,.8,.55]},
para:{s:'perto',c:[.1,1.9,6.4,0,1.9,0],d:[0,1.85,5.8,0,1.9,0],p:'shrug',x:'happy',nN:1},
cai:{s:'perto',c:[.1,2.4,8.8,0,1.9,0],d:[-.1,2.2,8.0,0,1.8,0],p:'fall',x:'shock',N:[-.9,2.9,.5,.55]},
lua:{s:'lua',c:[.3,2.2,8.4,.1,1.7,0],d:[.1,2.0,7.0,.1,1.65,0],p:'panic',x:'happy',nN:1},
vida:{s:'vida',c:[-.1,2.1,8.6,0,1.95,0],d:[.1,2.0,8.0,0,1.95,0],p:'hips',x:'smug',N:[.85,1.55,.5,.5]},
fim:{s:'lua',c:[.15,2.05,6.2,.18,1.8,0],d:[.08,1.95,5.8,.1,1.75,0],p:'mostra',x:'shock',nN:1}};
const SH=L.map(l=>({k:l.k,...DEF[l.k]}));
const st=L.map((l,i)=>i?l.t-.12:0);st.push(D.frames/D.fps);
/* cartao com as duas opcoes */
function opc(a,b,k,sel=-1,ca='#e0701a',cb='#c8321a'){if(k<=0)return;o.save();o.translate(W/2,285);o.scale(k,k);[[a,-1,ca],[b,1,cb]].forEach(([s,d,c],i)=>{const on=sel==i,z=sel<0||on?1:.86;o.save();o.translate(d*232,0);o.scale(z*(on?1.1:1),z*(on?1.1:1));o.globalAlpha=sel<0||on?1:.55;o.fillStyle=c;o.strokeStyle='#fff';o.lineWidth=on?12:7;o.beginPath();o.roundRect(-186,-62,372,124,36);o.fill();o.stroke();o.fillStyle='#fff';o.textAlign='center';o.font='900 62px Poppins';o.fillText(s,0,22);o.restore()});txt('ou',0,16,'900 50px Poppins','#ffd23d',14);o.restore()}
/* FRAME */
window.draw=(f,cover)=>{const t=f/D.fps;let i=0;while(i<SH.length-1&&t>=st[i+1])i++;const s=SH[i],a=t-st[i],du=st[i+1]-st[i];
 const u=cl(a/du),k=s.k,sc=s.s,env=(D.env[f]||0)*.6+(D.env[f+1]||0)*.4,e=u*(1.6-.6*u),is=(...l)=>l.includes(k);
 for(const n in sets)sets[n].visible=n==sc;const wz=L[i].w!='n',on=t>=L[i].t-.03&&t<L[i].t+L[i].d,talkZ=wz&&on,talkN=!wz&&on;
 const cp=s.c.map((v,j)=>mix(v,s.d[j],e)),po=V(cp[0],cp[1],cp[2]),lo=V(cp[3],cp[4],cp[5]);if(cover){po.y+=.35;lo.y+=.42;po.z+=.9}po.sub(lo).multiplyScalar(1.08).add(lo);po.lerp(lo,.12*Math.exp(-a*7)*(i?1:0));
 const dq=k=='queda'&&a>2.75; /* segunda metade: a orbita */
 let sk={abre:.01+.05*Math.exp(-a*3),cai:.035,vira:.02}[k]||0;if(k=='lua')sk=.09*Math.exp(-a*5);
 po.x+=Math.sin(t*61)*sk+Math.sin(t*.9)*.03;po.y+=Math.cos(t*53)*sk+Math.sin(t*.7)*.02;cam.position.copy(po);const ro=k=='vira'?Math.PI*ss(.15,.75,u):0;cam.up.set(Math.sin(ro),Math.cos(ro),0);cam.lookAt(lo);cam.updateMatrixWorld();sky.position.copy(cam.position);
 const c=CF[sc];U.a.value.set(c[0]);U.b.value.set(c[1]);U.s.value=c[2];U.n.value=c[3];U.t.value=t;U.be.value=0;key.color.set(c[5]);key.intensity=c[6];key.position.set(c[7],c[8],c[9]);key.target.position.set(0,1,0);hemi.color.set(c[10]);hemi.groundColor.set(c[11]);hemi.intensity=c[12];S.environmentIntensity=c[13];S.fog=null;rim.color.set(0xa8c0ff);rim.intensity=1.7;lamp.intensity=.3;
 for(const q of[...FL_,...FM,...DUS,...EST,...MP,...NV,duck,ES,EA,AT,LU,FO,SA,IS,AS,BA,PT,LI,PL,PO_,MR,TH.G,TV.G,ME])q.visible=false;FOG.intensity=0;scf.visible=false;beard(0,t);
 /* cenario */
 FM.forEach(q=>q.material.color.set(0x9aa0b8));
 const old=is('barba','foge','volta','vira','puxa','para','cai','lua','fim');
 let run=0,kick_=0,sc_=0;
 if(is('anos','espaco')){run=1;sc_=a*1.75}if(k=='espaco'){const m=du*.72;sc_=Math.min(a,m)*1.75;run=a<m?1:0}
 if(is('foge','volta')){run=1;sc_=a*2.1}
 if(sc=='alt'){terra(-1.5,-18.6,-24,16,.6+t*.02,1.25);lua(3.6,9.2,-30,1.5);escada(sc_)}
 if(sc=='meio'){terra(-4.6,-3.2,-22,k=='anos'?1.9:1.15,t*.1+2);if(!is('foge','volta'))lua(3.7,7.6,-20,k=='anos'||k=='escolha'||k=='saco'?1.5:2.3);escada(sc_)}
 if(sc=='ceu'){escada(sc_);NV.forEach((g,j)=>{g.visible=true;const y=((h2(j,1)*9-sc_*.55-(run?0:0))%9+9)%9-4.6;g.position.set((h2(j,2)-.5)*13,y-1.2,-5-6*h2(j,3));g.scale.setScalar(.9+.5*h2(j,5))});terra(0,-31,-30,24,.6,1.25)}
 if(sc=='orb'&&!dq){terra(-1.5,-18.6,-24,16,.6+t*.03,1.25);escada(0)}
 if(sc=='perto'){lua(0,k=='cai'?mix(-12.4,-9.6,u*u):-12.4,-9,11);terra(-2.4,9.6,-30,1.2,t*.1+2)}
 if(sc=='lua')terra(k=='fim'?3.3:2.9,k=='fim'?5.5:6.9,-30,k=='fim'?1.0:1.7,t*.1+2);
 /* nina e ze */
 Z.visible=true;N.visible=!s.nN&&!cover;if(N.visible){N.position.set(...s.N.slice(0,3));N.scale.setScalar(s.N[3])}
 Z.scale.setScalar(1);Z.position.set(0,0,0);Z.rotation.set(0,0,0);
 if(is('abre','ceu','fim'))Z.position.x=k=='fim'?-.3:-.38;
 if(run)Z.rotation.y=.85;
 if(k=='pares')Z.position.set(.1,.55*ss(0,.5,u),0);
 if(k=='saco'){Z.position.x=-.72;Z.rotation.y=.3;Z.scale.setScalar(.92)}
 if(k=='cem')Z.position.x=-.52;
 if(k=='espaco'&&!run){Z.position.x=-.55*ss(du*.72,du*.72+.3,a)}
 if(k=='estacao')Z.position.set(-.55,-.13,0);
 if(k=='queda')Z.position.y=.13;
 if(is('foge','volta')){Z.position.x=-.68;Z.scale.setScalar(.78)}
 if(k=='vira'){const g=ss(.45,.85,u);Z.position.y=.25*g+.05*Math.sin(t*6)*g;kick_=g>.1?1:0}
 if(is('puxa','para')){Z.rotation.z=Math.PI;Z.position.set(.1,3.35+.04*Math.sin(t*3),0);kick_=0}
 if(k=='cai'){Z.position.set(.1+.06*Math.sin(t*5),1.0+.1*Math.sin(t*7),0);Z.scale.setScalar(.9);Z.rotation.set(.25,.2*Math.sin(t*3),Math.PI*(1-ss(0,.25,u))+.25*Math.sin(t*6));kick_=1}
 if(k=='lua')Z.position.set(-.45,-.12,0);
 if(k=='vida'){Z.scale.setScalar(.42)}
 if(dq||(k=='vida'&&false))Z.visible=false;
 if(is('puxa','para')){ES.visible=true;const S_=3.4;escada(0);ES.position.set(.1,S_,0);ES.rotation.z=Math.PI}else{ES.position.set(0,0,0);ES.rotation.z=0}
 let x=E_[s.x],p=P[s.p];if(k=='sola'&&a>1.45){x=E_.shock;p=P.cheeks}if(k=='escolha'&&a>2.35)p=P.point;if(k=='estacao'&&a>1.75){x=E_.worry;p=P.shrug}if(k=='espaco'&&!run){p=P.hips}if(k=='para'&&u>.75)x=E_.flat;if(k=='lua'&&a>.95){x=E_.worry;p=P.shrug}
 if(k=='fim'){if(a>.95){x=E_.happy}if(a>2.75)p=P.you}
 if(run&&k!='foge'&&k!='volta'){const w=Math.sin(t*11);p=[[-.58,.85,.1+.12*w],[-.5,.85,.2+.35*w],[.58,.85,.1-.12*w],[.5,.85,.2-.35*w],0,0]}
 const en=ss(0,.16,a);p=p.map((q,j)=>Array.isArray(q)?q.map((v,m)=>mix(P.idle[j][m],v,i==0||run?1:.35+.65*en)):q);
 arms(p,t,is('abre','cai','vira'));
 if(old&&Z.visible){beard(is('lua','fim')?.95:1.0,t,1.0)}
 if(is('puxa','para','vira')&&BB.visible&&k!='vira'){BB.rotation.x=0}
 /* tenis nos pes */
 const so=is('abre','ceu','sola')?1:k=='fim'?1:-1;
 if(Z.visible){const b_=Math.sin(t*2.4)*.012;body.scale.set(1-b_*.5,1+b_,1);HD.position.y=1.72+b_*1.5+(talkZ?env*.03:0);if(run)Z.position.y+=.08*Math.abs(Math.sin(t*11));
  const lk={abre:[.75,.2],ceu:[a<2?-.5:.7,.7],sola:a<1.45?[.7,-.1]:[.3,-1],pares:[Math.sin(t*2)*.4,.8],anos:[-.5,.1],escolha:[0,.05],saco:[.3,-.1],espaco:run?[-.3,.2]:[.4,.4],cem:[.6,.4],estacao:[.6,.9],queda:[-.4,.6],barba:u<.6?[0,.1]:[0,-.8],foge:[0,.2],volta:[0,.2],vira:[Math.sin(t*5)*.6,.3],puxa:[-.3,.4],para:[0,.05],cai:[0,-.4],lua:a<.95?[0,.1]:[.7,.3],vida:[.3,.3],fim:a<.95?[.7,.1]:[0,.05]}[k]||[0,0];
  HD.rotation.set(-lk[1]*.2+(talkZ?Math.sin(t*6)*.025:0),lk[0]*.4+Math.sin(t*1.1)*.03,Math.sin(t*1.7)*.03);
  LG.forEach((l,j)=>{const w=run?Math.sin(t*11+(l.s>0?0:3.14)):0,b=kick_?.22*Math.sin(t*9+l.s*1.6):0;l.b.visible=false;l.b.position.set(l.s*.21,.09+Math.max(0,w)*.2,.07+w*.26+b);if(k=='sola'&&l.s>0)l.b.position.set(.27,.13,.5);link(l.a,V(l.s*.18,.55,0),V(l.b.position.x,l.b.position.y+.07,l.b.position.z-.05),.145);
   const g=TF[j].G;g.visible=!(so==j);g.position.set(l.b.position.x,l.b.position.y-.075,l.b.position.z);g.scale.setScalar(1.12);g.rotation.set(run?-.35*w:0,l.s*.12,0);TF[j].op(run?.12*Math.max(0,Math.sin(t*22)):0);if(so==j){ME.visible=true;ME.position.copy(g.position);ME.rotation.set(k=='sola'?-.62:0,k=='sola'?-.1:l.s*.12,0);ME.scale.setScalar(k=='sola'?1.6:1.1)}});
  const bl=(t*.37+.13)%1<.045||(t*.61+.4)%1<.03?.1:1;eyes.forEach(([g,q])=>{g.scale.y=x.e*(i==0&&a<.3?1:bl);g.scale.x=mix(1,x.e,.5);q.position.set(lk[0]*.045,cl(lk[1],-1,1)*.045,0)});brows.forEach((q,j)=>{const m=j?1:-1;q.position.y=.215+x.b+(talkZ?env*.012:0);q.rotation.z=Math.PI/2+m*x.r});
  mouth(x.w*(talkZ?1-env*.18:1),x.s,talkZ?.012+env*.12:x==E_.shock?.07:x==E_.happy?.05:0);cheek.forEach(q=>q.visible=false)}
 const th=k=='sola'&&a>1.45?1+.35*Math.abs(Math.sin(a*8)):1;DE.scale.set(.06*th,.06*th,.085*th);dedM.emissive.set(0xff2000);dedM.emissiveIntensity=k=='sola'&&a>1.45?.35+.25*Math.sin(a*16):.08;
 /* objetos */
 Z.updateMatrixWorld(true);const hR=Z.localToWorld(AR[1].h.position.clone());
 if(is('abre','ceu')||(k=='fim'&&a<2.75)){TH.G.visible=true;TH.G.position.set(hR.x+.18,hR.y+.12+.02*Math.sin(t*5),hR.z+.1);TH.G.rotation.set(-.5+.05*Math.sin(t*4),.62,.12);TH.G.scale.setScalar(1.6);const m=.62+.38*Math.abs(Math.sin(t*(talkZ?9:4)));TH.op(k=='fim'?m*ss(.1,.35,a):m);if(k!='fim'||a<1.2)fumo(TH.G.position.x+.25,TH.G.position.y+.35,TH.G.position.z,t,.28,.6)}
 if(k=='sola'){const q=a-.35;TV.G.visible=false;if(q<1.4){TH.G.visible=true;TH.G.scale.setScalar(1.55);TH.G.position.set(.85+q*.3,1.5+q*1.0-2.6*q*q,.6);TH.G.rotation.set(-.4+q*4,.7,q*2);TH.op(1)}}
 if(k=='pares')monte(a,14);
 if(k=='saco'){FO.visible=true;FO.scale.setScalar(.82);FO.position.set(.68,2.3+.07*Math.sin(t*2),-.2);FO.rotation.z=.08*Math.sin(t*1.6);N.position.set(FO.position.x,FO.position.y+.1,.36);FO.rotation.y=0;SA.visible=a>1.3;const q=pop(a-1.35);SA.scale.setScalar(1.25*q+.001);SA.position.set(.12,1.28+.08*Math.sin(t*2.2),1.0);SA.rotation.z=.2*Math.sin(t*2);MO.forEach((g,j)=>{const w=t*4+j*1.6;g.position.set(Math.cos(w)*.36,.12+.16*Math.sin(w*1.7+j),Math.sin(w)*.3)});fogo(0,16,FO.position.x,FO.position.y-1.05,-.2,.36,-.6,t,1);FL_.forEach((q2,j)=>{if(j<16)q2.scale.y*=-1})}
 if(sc=='ceu'){PL.visible=true;const m=du*.72*1.75;PL.scale.setScalar(.8);PL.position.set(k=='cem'?.68:.68+(m-sc_)*DX,k=='cem'?.24:.24+(m-sc_)*RY,k=='cem'?-.3:-.3-(m-sc_)*DX*.32);PL.rotation.y=-.1;PL.userData.visible=k=='cem'&&a>2.0}
 if(sc=='orb'){IS.visible=true;if(!dq){IS.position.set(k=='estacao'?mix(2.2,.15,ss(0,.5,u)):.75,(k=='estacao'?3.75:3.0)+.05*Math.sin(t),k=='estacao'?-3:-5);IS.rotation.set(.35,-.35,.18);IS.scale.setScalar(.8);if(k=='estacao'){AS.visible=true;AS.position.set(mix(1.9,.78,ss(0,.4,u)),2.15+.16*Math.sin(t*1.8),.1);AS.rotation.set(.1,-.3,.35*Math.sin(t*.9)+.3);AS.scale.setScalar(.85);astro(t)}else{BA.visible=true}}
  else{const w=-(a-2.75)*1.5+1.9,R0=1.13;terra(0,1.95,-.6,.86,t*.25+2);IS.position.set(Math.cos(w)*R0,1.95+Math.sin(w)*R0,.1);IS.scale.setScalar(.26);IS.rotation.set(.3,0,w);PT.visible=true;for(let j=0;j<64;j++){const v=w+.26+j*.085;sety(PT,j,Math.cos(v)*R0,1.95+Math.sin(v)*R0,.0,j<38?.028*(1-j/42):0,j<38?.028*(1-j/42):0,.02);PT.setColorAt(j,cc(0xffd23d,0xff7a3d,j/40))}PT.instanceMatrix.needsUpdate=true;PT.instanceColor.needsUpdate=true}}
 if(k=='barba'){MR.visible=true;MR.position.set(0,.98,.95);MR.rotation.set(.45,0,.04*Math.sin(t*3))}
 if(is('foge','volta')){lua(k=='foge'?mix(.5,.68,u):.62+.12*u,k=='foge'?2.45:2.35,-1.1,.62,{f:1,run:1,t,ry:-.25});LU.position.y+=.1*Math.abs(Math.sin(t*15))}
 if(k=='cai'){LI.visible=true;for(let j=0;j<80;j++){const v=(h2(j,1)+t*(1.3+h2(j,2)))%1;sety(LI,j,(h2(j,3)-.5)*8,mix(-2,7,v),1.5-6*h2(j,4),.012,.32,.012)}LI.instanceMatrix.needsUpdate=true}
 if(k=='lua'){DUS.forEach((q,j)=>{const g=j/18*6.283,r=.4+2.1*(1-Math.exp(-a*2.2));q.visible=true;q.position.set(-.3+Math.cos(g)*r,.2+.35*h2(j,1)+a*.12,.2+Math.sin(g)*r*.5);q.scale.setScalar(.9+a*.7);q.material.opacity=.55*Math.exp(-a*1.3)});PO_.visible=a>.85;PO_.position.set(.72,0,-.3);PO_.scale.setScalar(.85*pop(a-.85)+.001);EST.forEach((q,j)=>{q.visible=a<1.5;const w=t*4+j*1.2566;q.position.set(-.45+Math.cos(w)*.6,2.55+.06*Math.sin(w*2),Math.sin(w)*.5);q.scale.setScalar(1.3)})}
 if(k=='fim'){PO_.visible=true;PO_.position.set(-1.9,0,-3.2);PO_.scale.setScalar(1)}
 if(k=='vida'){terra(-.72,1.3,-.4,.62,t*.2+2.3);lua(.86,3.0,-.4,.32,{f:1,ry:-.3});PT.visible=true;const A=V(-.42,1.82,0),B=V(.62,2.82,0);const n=40,qk=ss(.42,.78,u)*10;for(let j=0;j<64;j++){const v=j/(n-1),m=A.clone().lerp(B,v),off=(j%2?.035:-.035),b=.28*Math.sin(v*Math.PI);sety(PT,j,m.x-off-b*.7,m.y+off+b*.7,.05,j<n?(j<qk?.05:.03):0,j<n?(j<qk?.05:.03):0,.02);PT.setColorAt(j,new T.Color(j<qk?0xffd23d:0x8f9cd8))}PT.instanceMatrix.needsUpdate=true;PT.instanceColor.needsUpdate=true;const v=.25*ss(.42,.78,u),m=A.clone().lerp(B,v),b=.28*Math.sin(v*Math.PI);Z.position.set(m.x-b*.7-.12,m.y+b*.7+.12,.15)}
 /* patinho: boia ao lado da estacao */
 if(k=='estacao'){duck.visible=true;duck.position.set(-.98,3.05+.08*Math.sin(t*1.4),-1.2);duck.rotation.set(.2,-.3,.5*Math.sin(t*.8)+.4);duck.scale.setScalar(.85)}
 if(N.visible){nl.intensity=.4;N.position.y+=Math.sin(t*2.3)*(k=='saco'?.0:.045);N.lookAt(cam.position.x*.6,cam.position.y,cam.position.z);N.rotation.z+=Math.sin(t*1.9)*.07;nb.forEach((q,j)=>{const v=talkN?.02+env*.075*(.5+.5*Math.sin(t*31+j*1.7)):.012;q.scale.set(.02,v,.012)});const q=(t*.43)%1<.04?.15:1;ne.forEach(m=>m.scale.y=.045*q)}else nl.intensity=0;nl.position.set(0,0,.5);
 R.render(S,cam);o.drawImage(R.domElement,0,0,W,H);
 const vg=o.createRadialGradient(W/2,H*.45,H*.3,W/2,H*.5,H*.72);vg.addColorStop(0,'rgba(5,3,25,0)');vg.addColorStop(1,'rgba(5,3,25,.3)');o.fillStyle=vg;o.fillRect(0,0,W,H);
 if(cover){txt(cover[0],W/2,270,`900 ${cover[2]||140}px Poppins`,'#fff',30);txt(cover[1],W/2,440,`900 ${cover[3]||150}px Poppins`,'#ffd23d',32);return}
 if(t<3.5)qbox(t,t<.3?mix(.92,1,ss(0,.3,t)):1-ss(3.3,3.5,t)*.999);
 const sub=(s,y=395)=>txt(s,W/2,y,'800 50px Poppins','#fff',14),nf=v=>Math.round(v).toLocaleString('pt-BR');
 if(k=='ceu'&&t>3.6){big(`${nf(800*ss(3.6,4.7,t))} km`,300,pop(t-3.6),'#ffd23d',150);sub('E O TÊNIS JÁ ERA',385)}
 if(k=='pares'){if(a<1.7){big('380.000 km',300,pop(a-.2),'#ffd23d',130);sub('AINDA FALTAM')}else{big(`${nf(470*ss(1.7,3.2,a))} pares`,300,pop(a-1.7),'#ffd23d',140);sub('DE TÊNIS GASTOS')}}
 if(k=='anos'){big(`${nf(26*ss(.5,2.0,a))} anos`,310,pop(a-.4),'#ffd23d',160);sub('ANDANDO 8 HORAS POR DIA',400)}
 if(k=='escolha')opc('A PÉ','FOGUETE',pop(a-.15),a>2.35?0:-1,'#e0701a','#2a5ad8');
 if(k=='saco'){if(a<1.3)opc('A PÉ','FOGUETE',1,a>.3?1:-1,'#e0701a','#2a5ad8');else pill('APOLLO: SEM BANHEIRO',270,pop(a-1.4),'#2a5ad8',62)}
 if(k=='espaco'){pill('3º DIA',270,pop(a-.9),'#2a5ad8',84)}
 if(k=='cem'){big('100 km',300,pop(a-.4),'#ffd23d',150);sub('E JÁ É ESPAÇO')}
 if(k=='estacao')pill('ESTAÇÃO ESPACIAL: 400 km',250,pop(a-.3),'#2a5ad8',56);
 if(k=='queda'){if(!dq){big(`${nf(mix(100,90,ss(.7,1.7,a)))}%`,300,pop(a-.4),'#ffd23d',160);sub('DA GRAVIDADE DO CHÃO')}else pill('CAINDO EM VOLTA DA TERRA',270,pop(a-2.9),'#d8641a',56)}
 if(k=='barba')pill('ANO 20',270,pop(a-.2),'#8a3ad0',90);
 if(k=='foge'){big('+3,8 cm',300,pop(a-1.7),'#ffd23d',150);if(a>1.7)sub('POR ANO')}
 if(k=='puxa'){pill('A LUA PUXA MAIS!',270,pop(a-.9),'#ff3d5a',74)}
 if(k=='cai'){big(`${nf(36000*(1-ss(.25,1,u)))} km`,300,pop(a-.3),'#ffd23d',150);sub('ATÉ O CHÃO')}
 if(k=='vida'){if(u>.42){big('1/4',300,pop(a-du*.45),'#ffd23d',170);if(a>du*.45)sub('O QUE VOCÊ ANDA NA VIDA')}else{lab('TERRA',.12,1.05,0,pop(a-.2),'#fff',0);lab('LUA',.86,3.3,0,pop(a-.3),'#fff',-20)}}
 if(k=='fim'){if(a>.95&&a<2.7)pill('SEGUE O ZÉ',270,pop(a-.95)*(1+.03*Math.sin(t*7)),'#ff3d5a',78);if(a>=2.7)opc('A PÉ','FOGUETE',pop(a-2.7),a<3.6?0:-1,'#e0701a','#2a5ad8')}
 captions(i,t)};
window.shots=st;draw(0);window.ready=true;
