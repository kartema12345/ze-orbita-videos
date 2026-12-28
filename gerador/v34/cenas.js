/* V34: e se voce abrisse um refrigerante no espaco */
Object.assign(P,{luva:[[-.62,.86,.25],[-.52,1.06,.56],[.68,.84,.25],[.62,.98,.6],0,0],ambas:[[-.62,.8,.3],[-.24,.86,.68],[.62,.8,.3],[.24,.86,.68],0,0],solto:[[-.72,1.05,.05],[-.98,1.28,.2],[.72,1.05,.05],[.98,1.28,.2],0,0],parede:[[-.6,1.05,.35],[-.22,1.2,.72],[.6,1.05,.35],[.22,1.2,.72],0,0],arr:[[-.62,.84,.22],[-.3,.78,.5],[.62,.95,.3],[.95,1.2,.42],0,0]});
{const c=cy(skin,body);c.scale.set(.16,.2,.16);c.position.y=1.27}
/* guardanapo xadrez no pescoco */
{const g=new T.Shape();g.moveTo(-.27,.0);g.quadraticCurveTo(0,.07,.27,0);g.lineTo(.0,-.3);g.closePath();const q=new T.Mesh(new T.ShapeGeometry(g,12),new T.MeshStandardMaterial({side:2,roughness:.9,map:canv(128,128,c=>{c.fillStyle='#fff';c.fillRect(0,0,128,128);c.fillStyle='rgba(40,150,220,.55)';for(let i=0;i<4;i++){c.fillRect(i*32,0,16,128);c.fillRect(0,i*32,128,16)}})}));q.material.map.repeat.set(2.6,2.6);q.position.set(0,1.17,.375);q.rotation.x=-.2;q.castShadow=true;body.add(q)}
/* refrigerante que flutua: marrom, borda ambar e bolhinhas presas na superficie */
const refM=(cb=4.2)=>new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:{value:0},amp:{value:.05},sd:{value:0},cb:{value:cb},al:{value:1}},vertexShader:`varying vec3 n,v,o;uniform float t,amp,sd;void main(){vec3 p=position,m=normal;o=position;float q=sd;
#ifdef USE_INSTANCING
q+=instanceMatrix[3][0]*7.;
#endif
float a=p.x*3.+t*2.6+q,b=p.y*3.7-t*2.1+q*2.,d=p.z*3.3+t*3.1;p*=1.+amp*(sin(a)+sin(b)+sin(d))*.6;m-=amp*1.3*vec3(cos(a),cos(b),cos(d));
#ifdef USE_INSTANCING
p=(instanceMatrix*vec4(p,1.)).xyz;
#endif
vec4 w=modelViewMatrix*vec4(p,1.);n=normalize(normalMatrix*m);v=normalize(-w.xyz);gl_Position=projectionMatrix*w;}`,fragmentShader:`varying vec3 n,v,o;uniform float al,cb,t;float h(vec3 q){return fract(sin(dot(q,vec3(127.1,311.7,74.7)))*43758.5);}
void main(){vec3 q=normalize(n);float f=pow(1.-clamp(dot(q,v),0.,1.),1.8);float s=pow(max(dot(q,normalize(vec3(-.5,.75,.6))),0.),60.)*1.2+pow(max(dot(q,normalize(vec3(.55,-.6,.6))),0.),12.)*.18;
vec3 k=mix(vec3(.13,.030,.006),vec3(.62,.24,.05),f);float bb=0.;
for(int e=0;e<2;e++){float sc=cb*(e==0?1.:1.9);vec3 g=o*sc+float(e)*7.3,i=floor(g);vec3 c=i+.5+(vec3(h(i),h(i+3.1),h(i+5.7))-.5)*.4;float r=.16+.24*h(i+9.);if(h(i+1.7)>.42){float d=length(g-c)/r;bb+=smoothstep(1.,.82,d)*(.18+.75*smoothstep(.45,.95,d));}}
k+=vec3(.95,.70,.42)*min(bb,1.)*.62+s;gl_FragColor=vec4(k,min(1.,.66+f*.34+s+bb*.2)*al);
#include <colorspace_fragment>
}`});
const BSG=new T.SphereGeometry(1,64,48),RM=[];const refri=(p,cb)=>{const m=refM(cb),q=new T.Mesh(BSG,m);q.renderOrder=6;p.add(q);RM.push(m);return q};
const BL=refri(Z,3.6),BS=refri(S,3.6),GO=new T.InstancedMesh(new T.SphereGeometry(1,20,14),refM(2.2),90);BS.material.uniforms.sd.value=3;GO.frustumCulled=false;GO.renderOrder=5;S.add(GO);RM.push(GO.material);
const liq=new T.MeshStandardMaterial({color:0x5a230a,roughness:.12,transparent:true,opacity:.96});
const JA=new T.Mesh(new T.BufferGeometry(),liq);JA.castShadow=true;JA.frustumCulled=false;Z.add(JA);
/* latinha propria */
const lata=(p,c1,c2,t_)=>{const g=new T.Group();p.add(g);const q=new T.Mesh(new T.CylinderGeometry(.15,.15,.42,36,1,true),new T.MeshStandardMaterial({roughness:.3,metalness:.25,map:canv(512,256,g=>{g.fillStyle=c1;g.fillRect(0,0,512,256);g.fillStyle=c2;for(let i=0;i<26;i++){g.globalAlpha=.55;g.beginPath();g.arc(h2(i,1)*512,h2(i,2)*256,5+11*h2(i,3),0,7);g.fill()}g.globalAlpha=1;g.fillStyle='#fff';g.font='900 74px Poppins';g.textAlign='center';g.fillText(t_,128,150);g.fillText(t_,384,150)})}));q.castShadow=true;g.add(q);for(const s of[-1,1]){const e=new T.Mesh(new T.CylinderGeometry(s>0?.115:.15,s>0?.15:.115,.05,36),met);e.position.y=s*.232;e.castShadow=true;g.add(e)}const h=new T.Mesh(new T.CircleGeometry(.05,20),bas(0x1a0a06));h.rotation.x=-Math.PI/2;h.scale.y=1.3;h.position.set(0,.259,.04);g.add(h);q.rotation.y=-Math.PI*.5+Math.PI;return g};
const CN=lata(S,'#7a34d8','#ffd23d','REFRI'),L1=lata(S,'#e8ecf6','#2a9ad8','A'),L2=lata(S,'#2f3a7a','#ff8ab8','B');for(const l of[L1,L2]){const c=new T.Mesh(new T.CylinderGeometry(.05,.1,.16,24),dk);c.position.y=.32;l.add(c);link(cy(redM,l),V(0,.4,0),V(.13,.4,0),.03)}
const CB_=[0,1,2].map(()=>{const g=new T.Group();S.add(g);const q=new T.Mesh(new T.CylinderGeometry(.15,.15,.46,36),new T.MeshStandardMaterial({color:0xffffff,transparent:true,opacity:.5,roughness:.1,depthWrite:false}));q.renderOrder=7;g.add(q);for(const s of[-1,1]){const t=new T.Mesh(new T.TorusGeometry(.15,.022,10,40),M(0x7a34d8,.4));t.rotation.x=Math.PI/2;t.position.y=s*.23;g.add(t)}return g});
/* canudo, espuma, bolinhas claras */
const CA=cy(new T.MeshStandardMaterial({map:canv(32,128,g=>{for(let i=0;i<8;i++){g.fillStyle=i%2?'#fff':'#ff3d6a';g.fillRect(0,i*16,32,16)}}),roughness:.5}),Z);
const esM=M(0xffe6bf,.6,{emissive:0x7a5a30,emissiveIntensity:.22}),espu=(p,n,R_,r,sy=1)=>{const g=new T.Group();p.add(g);for(let i=0;i<n;i++){const a=i*2.4,q=R_*Math.sqrt(i/n);el(esM,Math.cos(a)*q,(.04+.05*h2(i,4))*sy,Math.sin(a)*q,r*(.7+.6*h2(i,1)),null,null,g)}return g};
const EF=espu(S,46,.27,.075),EG=new T.Group();S.add(EG);for(let i=0;i<60;i++){const y=1-1.15*(i+.5)/60,a=i*2.4,q=Math.sqrt(Math.max(0,1-y*y));el(esM,Math.cos(a)*q*.44,y*.44,Math.sin(a)*q*.44,.06+.05*h2(i,2),null,null,EG)}
const bub=new T.InstancedMesh(new T.SphereGeometry(1,16,12),new T.MeshStandardMaterial({color:0xfff2dc,roughness:.15,emissive:0xc89a60,emissiveIntensity:.45}),80);bub.frustumCulled=false;bub.renderOrder=8;S.add(bub);
/* copa amarela da nave */
const Co=sala('copa',[0xffd45a,0xfff1c4,0xffc23a,0xffe58e],0x9a6a1a);jan(Co,-1.15,3.15,-3.95,.62,M(0x2aa0c8,.4));
{rb(whi,1.5,1.05,.4,.06,.95,2.75,-3.85,Co);for(const[x,t,c]of[[.6,'SOPA','#1f9a8a'],[1.3,'DOCE','#e0508a']]){rb(M(0xfff8e4,.5),.64,.86,.05,.04,x,2.75,-3.64,Co);plate(t,c,.5,Co,x,2.85,-3.6,300,120,84);rb(met,.2,.04,.05,.015,x,2.48,-3.58,Co)}
 rb(M(0x2aa0c8,.4),1.0,.72,.45,.07,.95,1.72,-3.8,Co);rb(dk,.62,.46,.04,.03,.83,1.74,-3.56,Co);for(let i=0;i<3;i++)el(M([0xff4a6a,0xffd23d,0x3ad07a][i],.3,{emissive:[0xff4a6a,0xffd23d,0x3ad07a][i],emissiveIntensity:.6}),1.32,1.92-i*.18,-3.55,.05,.05,.03,Co);
 for(let i=0;i<3;i++){rb(M([0xff7a3a,0x3ac08a,0xe0508a][i],.6),.36,.46,.09,.05,-1.5+i*.44,1.75,-3.92,Co);rb(whi,.24,.13,.02,.02,-1.5+i*.44,1.8,-3.86,Co)}
 rb(M(0x2aa0c8,.5),1.35,.09,.8,.04,0,-.12,.08,Co);for(const s of[-1,1]){const t=new T.Mesh(new T.TorusGeometry(.17,.03,10,30,Math.PI),M(0xff5a3a,.5));t.position.set(s*.22,-.08,.16);t.scale.y=1.25;Co.add(t)}}
const PL=rb(M(0x4a8af0,.8),.22,2.7,1.9,.09,-1.12,1.3,0,Co),PR=rb(M(0xff7a4a,.8),.22,2.7,1.9,.09,1.12,1.3,0,Co);for(const q of[PL,PR])for(let i=0;i<3;i++)el(dk,(q==PL?1:-1)*.11,-.8+i*.8,.5,.015,.05,.05,q);
/* cena de comparacao: mesa, copo, barrigas */
const Do=mk('dois');{const f=new T.Mesh(new T.CircleGeometry(14,50),M(0xffffff,.9));f.rotation.x=-Math.PI/2;f.receiveShadow=true;Do.add(f);Do.userData.f=f}
const ME=new T.Group();Do.add(ME);{const m=M(0xc07a3a,.7);const t=new T.Mesh(new T.CylinderGeometry(.46,.46,.07,48),m);t.position.y=.78;t.castShadow=t.receiveShadow=true;ME.add(t);link(cy(m,ME),V(0,0,0),V(0,.76,0),.06);const b=new T.Mesh(new T.CylinderGeometry(.24,.28,.06,40),m);b.position.y=.03;ME.add(b)}
const CPO=new T.Group();ME.add(CPO);{const q=new T.Mesh(new T.CylinderGeometry(.34,.27,.92,44,1,true),new T.MeshStandardMaterial({color:0xe8f8ff,transparent:true,opacity:.3,side:2,roughness:.08,depthWrite:false}));q.position.y=1.28;q.renderOrder=9;CPO.add(q);const r=new T.Mesh(new T.TorusGeometry(.34,.016,10,50),whi);r.rotation.x=Math.PI/2;r.position.y=1.74;CPO.add(r);const l=new T.Mesh(new T.CylinderGeometry(.305,.265,.7,44),liq);l.position.y=1.18;l.castShadow=true;CPO.add(l)}
const BG_=[-1,1].map(s=>{const g=new T.Group();Do.add(g);g.position.set(s*.55,1.42,0);const m=new T.MeshStandardMaterial({color:0xffb09a,transparent:true,opacity:.3,roughness:.2,depthWrite:false,side:2});const q=new T.Mesh(BSG,m);q.scale.setScalar(.47);q.renderOrder=9;g.add(q);const t=new T.Mesh(new T.TorusGeometry(.47,.045,14,60),M(0xff7a6a,.5));g.add(t);link(cy(M(0xff7a6a,.5),g),V(.0,.47,0),V(.04,.8,0),.085);return g});
{const h=new T.Mesh(new T.SphereGeometry(.43,48,24,0,6.2832,Math.PI*.54,Math.PI*.46),liq);BG_[0].add(h);const d=new T.Mesh(new T.CircleGeometry(.427,48),M(0x9a4a1a,.15));d.rotation.x=-Math.PI/2;d.position.y=-.054;BG_[0].add(d)}
const BB=refri(BG_[1],2.6);BB.scale.setScalar(.43);
/* onibus espacial de 1985 e modulo do truque */
const R8=sala('r85',[0xb8c4dc,0xdfe6f2,0x8fa2c8,0xf2d8b0],0x3a4468),Cb=sala('cab',[0x4ac08a,0xd8f6e2,0x2f9a70,0x8ae0b4],0x145038);jan(R8,.95,3.0,-3.95,.7,M(0xe8602a,.4));{rb(dk,1.2,1.0,.3,.06,-.95,2.8,-3.9,R8);for(let i=0;i<24;i++)rb(M([0xff5a3a,0xffd23d,0x9ae05a,0x5ac8ff][i%4],.3,{emissive:[0xff5a3a,0xffd23d,0x9ae05a,0x5ac8ff][i%4],emissiveIntensity:.6}),.11,.11,.05,.02,-1.4+(i%6)*.18,3.1-(i/6|0)*.2,-3.72,R8)}
const PC=rb(M(0xffb81f,.8),.24,3.0,1.8,.09,-1.1,1.5,0,Cb);
const B1=boneco(0xe8602a,0x3a2014,0xd8a07a),B2=boneco(0x2a6ad0,0x1c1420,0x8a5a3c);
const solta=(n,t,k=1)=>{GO.visible=true;for(let j=0;j<90;j++){const s=j%2?1:-1,x=s*(.8+.75*h2(j,1))+.05*Math.sin(t*.7+j),y=.45+2.35*h2(j,2)+.06*Math.sin(t*.9+j*2),z=-1.9+2.1*h2(j,3),r=j<n?(.035+.075*h2(j,4)**1.6)*k:0;sety(GO,j,x,y,z,r,r,r)}GO.instanceMatrix.needsUpdate=true};
const CFP={copa:[0xffe08a,0xfff3cf,0,0,0xfff6e4,2.4,-2.2,5.5,6.5,0xfffaf0,0xc89a40,1.15,.4],dois:[0x2ac0c8,0xc8fff4,0,0,0xfff4e4,2.7,-3,6,5,0xf4ffff,0x4a9a98,1.15,.4],r85:[0x2a3458,0x4a5a88,0,0,0xfff2dc,2.4,-2.2,5.5,6.5,0xf4f6ff,0x6a78a8,1.15,.4],cab:[0x145038,0x2f9a70,0,0,0xfff6e8,2.4,-2.2,5.5,6.5,0xf0fff6,0x4a9a78,1.15,.4]};
const FC={copo:[0x20b0c0,0xb8f6f0,0x5ad0d0],espuma:[0xe85a9a,0xffd6e6,0xf08ab8],gas:[0x3a6af0,0xcfe0ff,0x7a9af8],mistura:[0xf09a2a,0xffecc8,0xf8c068]};
const DEF={
abre:{s:'copa',c:[0,1.68,6.5,.03,1.27,0],d:[.05,1.62,6.0,.06,1.23,0],p:'luva',x:'shock'},
sacode:{s:'copa',c:[.1,1.66,6.5,.06,1.29,0],d:[.18,1.62,6.1,.1,1.29,0],p:'luva',x:'worry',N:[-.74,2.4,.1,.38]},
duas:{s:'copa',c:[-.1,1.62,6.1,0,1.25,0],d:[0,1.6,5.7,0,1.23,0],p:'ambas',x:'shock'},
sanduba:{s:'copa',c:[-.1,1.7,6.5,-.06,1.29,0],d:[0,1.66,6.1,0,1.27,0],p:'ambas',x:'worry',N:[.76,2.42,.1,.38]},
bolas:{s:'copa',c:[.1,1.75,7.2,0,1.32,0],d:[0,1.7,6.6,0,1.29,0],p:'ambas',x:'shock'},
escolha:{s:'copa',c:[0,1.68,6.6,0,1.31,0],d:[0,1.64,6.1,0,1.31,0],p:'ambas',x:'worry'},
solto:{s:'copa',c:[0,1.65,5.7,0,1.37,0],d:[0,1.65,5.4,0,1.37,0],p:'ambas',x:'smug'},
seguro:{s:'copa',c:[-.2,1.9,5.3,0,1.72,0],d:[.05,1.85,4.9,0,1.72,0],N:[0,2.0,.2,.95]},
copo:{s:'dois',c:[-.3,1.9,7.3,0,1.5,0],d:[.2,1.8,6.8,0,1.5,0],N:[0,2.35,.0,.5]},
nemeu:{s:'copa',c:[.1,1.65,6.7,0,1.35,0],d:[0,1.6,6.3,0,1.35,0],p:'ambas',x:'worry'},
espuma:{s:'dois',c:[.3,1.95,6.8,0,1.55,0],d:[-.1,1.85,6.4,0,1.55,0],N:[0,2.4,.0,.5]},
lata:{s:'r85',c:[-.2,1.7,7.0,0,1.38,0],d:[.15,1.65,6.5,0,1.38,0],N:[0,2.75,-.6,.34]},
maldade:{s:'copa',c:[.1,1.7,5.8,0,1.37,0],d:[0,1.7,5.2,0,1.42,0],p:'ambas',x:'shock'},
gas:{s:'dois',c:[-.25,1.75,7.0,0,1.5,0],d:[.1,1.7,6.7,0,1.5,0],N:[0,2.2,-.1,.5]},
barriga:{s:'copa',c:[.1,1.65,7.0,0,1.22,0],d:[0,1.6,6.5,0,1.22,0],p:'solto',x:'worry'},
mistura:{s:'dois',c:[-.2,1.7,7.2,0,1.5,0],d:[.1,1.65,6.8,0,1.5,0],N:[0,2.55,-.1,.5]},
eca:{s:'copa',c:[0,1.7,6.4,0,1.45,0],d:[0,1.7,6.0,0,1.48,0],p:'solto',x:'shock'},
truque:{s:'cab',c:[0,1.7,7.1,0,1.45,0],d:[.1,1.66,6.8,0,1.45,0],N:[-.42,2.4,-.3,.36]},
vai:{s:'copa',c:[0,1.68,7.0,0,1.45,0],d:[.05,1.66,6.7,0,1.45,0],p:'parede',x:'smug'},
atraso:{s:'copa',c:[.15,1.7,6.5,.15,1.45,0],d:[.12,1.68,6.0,.15,1.48,0],p:'arr',x:'worry',N:[-.62,2.35,.1,.4]},
fim:{s:'copa',c:[.05,1.7,6.8,0,1.42,0],d:[0,1.65,6.2,0,1.42,0],p:'arr',x:'happy',N:[.78,2.36,.1,.38]}};
const SH=L.map(l=>({k:l.k,...DEF[l.k]}));
const st=L.map((l,i)=>i?l.t-.12:0);st.push(D.frames/D.fps);
const T4=L.findIndex(l=>l.k=='bolas'),LV=L[18].t+L[18].d; /* LV: fim da contagem, hora do empurrao */
window.draw=(f,cover)=>{const t=f/D.fps;let i=0;while(i<SH.length-1&&t>=st[i+1])i++;const s=SH[i],a=t-st[i],du=st[i+1]-st[i];
 const u=cl(a/du),k=s.k,sc=s.s,env=(D.env[f]||0)*.6+(D.env[f+1]||0)*.4,e=u*(1.6-.6*u),is=(...l)=>l.includes(k);
 for(const n in sets)sets[n].visible=n==sc||(n=='bon'&&is('lata','truque'));const wz=L[i].w!='n',on=t>=L[i].t-.03&&t<L[i].t+L[i].d,talkZ=wz&&on,talkN=!wz&&on;
 for(const q of[...FL_,...FM,duck,EA,AT,PT,IS,BL,BS,GO,JA,CN,L1,L2,...CB_,CA,EF,EG,bub,LAN,ME,...BG_,B1,B2,PL,PR])q.visible=false;FOG.intensity=0;scf.visible=false;HG.visible=false;lamp.intensity=0;RM.forEach(m=>m.uniforms.t.value=t);
 Z.visible=!!s.p;N.visible=!!s.N&&!cover;if(N.visible){N.position.set(...s.N.slice(0,3));N.scale.setScalar(s.N[3])}
 Z.scale.setScalar(1);Z.position.set(0,.02+.012*Math.sin(t*1.7),0);Z.rotation.set(0,0,.03*Math.sin(t*1.3));
 let x=E_[s.x||'flat'],p=P[s.p||'idle'],shk=0,lk=[0,.05],fat=0,post=null,livre=false,ab=0;
 const gota=(j,X,Y,Z_,r)=>sety(GO,j,X,Y,Z_,r,r,r),bola=(X,Y,Z_,r,am=.05)=>{BL.visible=true;BL.position.set(X,Y,Z_);BL.scale.setScalar(r);BL.material.uniforms.amp.value=am};
 const lat=(X,Y,Z_,rz,sc_=1)=>{CN.visible=true;CN.position.set(X,Y,Z_);CN.rotation.set(.25,0,rz);CN.scale.setScalar(sc_)};
 const pao=(X,Y,Z_,r,sc_)=>{LAN.visible=true;LAN.position.set(X,Y,Z_);LAN.rotation.set(.25,r,.12);LAN.scale.setScalar(sc_)};
 const gr=mix(.25,.43,ss(-.4,5.4,t)),dentro=t>=st[3]+.9; /* a bola cresce o tempo todo de 0 a 5,4 s */
 /* bola do lanche solta a vista na cena "eca" e fica boiando a esquerda */
 const boia=(X,Y,Z_)=>{BS.visible=true;BS.position.set(X,Y+.04*Math.sin(t*1.4),Z_);BS.scale.setScalar(.34);BS.material.uniforms.amp.value=.06;pao(X,Y+.04*Math.sin(t*1.4),Z_,t*.3,.72)};
 if(is('abre','sacode')){const w=k=='sacode'?1:.45,dx=.1*w*Math.sin(t*15),dy=.07*w*Math.sin(t*17+1);p=p.map((q,j)=>j==3?[q[0]+dx,q[1]+dy,q[2]]:j==2?[q[0]+dx*.4,q[1]+dy*.4,q[2]]:q);ab=1;
  const c=[.66+dx,.95+dy,.66];bola(c[0],c[1]-.02,c[2],gr,.05+.05*w);lk=k=='abre'?[.7,-.6]:[.75,-.5+.3*Math.sin(t*3)];shk=k=='abre'?.008:.012;
  const h=Z.position;lat(h.x-.52,1.28+h.y,.62,-.55);JA.visible=true;{const A=V(-.395,1.45,.7),B=V(c[0]-gr*.75,c[1]+gr*.2,.72),q=[];for(let j=0;j<=10;j++){const v=j/10,w=Math.sin(v*3.1416);q.push(A.clone().lerp(B,v).add(V(.03*w*Math.sin(t*4+j),(-.2+.07*Math.sin(t*3))*w+.05*w*Math.sin(v*11-t*7),.06*w)))}JA.geometry.dispose();JA.geometry=new T.TubeGeometry(new T.CatmullRomCurve3(q),60,.042,12)}
  pao(-.92+.03*Math.sin(t),1.86+.05*Math.sin(t*1.3),-.15,.4,.8);
  GO.visible=true;for(let j=0;j<90;j++){const v=(h2(j,1)+t*.8)%1,an=-1.3+2.9*h2(j,2);gota(j,.7+dx+(gr+.75*v)*Math.cos(an)*.9,.95+(gr+.9*v)*Math.sin(an),.1-.5*h2(j,3),j<34&&an>-.9?(.02+.035*h2(j,4))*(1-v)*2*Math.min(1,v*6):0)}GO.instanceMatrix.needsUpdate=true}
 if(is('duas','sanduba','bolas','escolha','solto','nemeu','maldade')){ab=1;let r=mix(.42,.47,ss(st[2],st[3]+1,t)),am=.05;
  if(k=='duas'){const q=ss(0,.34,a);p=p.map((v,j)=>Array.isArray(v)?v.map((w,m)=>mix(P.luva[j][m],w,q)):v);const w=.07*Math.sin(t*19)*ss(.4,.6,a);p=p.map((v,j)=>j==1||j==3?[v[0]*(1+.25*Math.sin(t*9)*ss(.4,.7,a)),v[1]+w,v[2]]:v);bola(mix(.62,0,q),mix(.95,.84,q)+w*.6,.74,r,.1);lat(mix(-.52,-.86,ss(0,1.2,a)),mix(1.28,1.62,ss(0,1.4,a)),.2,-.55-a*.9);pao(-.92,2.05-.1*a,-.45,.4+a*.3,.8);lk=[.1*Math.sin(t*6),-.8];shk=.01}
  else{lat(1.0+.04*Math.sin(t),1.9+.05*Math.sin(t*1.2),-.8,t*.4);
   if(k=='sanduba'){const q=ss(.25,.95,a);am=.05+.13*Math.exp(-Math.abs(a-1.0)*4);r+=.06*Math.exp(-Math.abs(a-1.05)*5);bola(0,.84,.76,r,am);pao(mix(-.95,-.02,q*q),mix(1.75,.84,Math.sqrt(q)),mix(.05,.74,q),.4+a*2,mix(.85,.8,q));lk=q<.6?[-.7,.1]:[0,-.8];CN.visible=true}
   else{const w=k=='bolas'?.05*Math.sin(t*18):.02*Math.sin(t*2);p=p.map((v,j)=>j==1||j==3?[v[0]+w,v[1],v[2]]:v);bola(w,.84,.76,r,k=='bolas'?.11:.05);const g=V(w,.86,.76);LAN.visible=true;post=()=>{LAN.position.copy(Z.localToWorld(g.clone()));LAN.rotation.set(.3,t*.35,.15+Z.rotation.z);LAN.scale.setScalar(.8)}}}
  if(k=='bolas'){const q=a;GO.visible=true;for(let j=0;j<90;j++){const s_=j%2?1:-1,X=s_*(.8+.75*h2(j,1)),Y=.45+2.35*h2(j,2),Z_=-1.9+2.1*h2(j,3),v=ss(h2(j,5)*1.2,h2(j,5)*1.2+.7,q),r_=j<54?(.035+.075*h2(j,4)**1.6)*Math.min(1,v*5):0;gota(j,mix(s_*.5,X,v)+.05*Math.sin(t*.7+j),mix(.8,Y,v)+.06*Math.sin(t*.9+j*2),mix(-.45,Z_,v),r_)}GO.instanceMatrix.needsUpdate=true;lk=[.8*Math.sin(t*4),.35];shk=.01}
  else if(i>T4)solta(54,t);
  if(k=='escolha')lk=a<1.2?[0,-.7]:[0,.05];if(k=='solto')lk=[0,.05];if(k=='nemeu'){livre=true;Z.rotation.z=Math.PI+.12*Math.sin(t*3);Z.position.set(0,2.72+.05*Math.sin(t*2),0);lk=[.5*Math.sin(t*7),.4]}if(k=='maldade'){lk=[0,.1];Z.rotation.x=.05}}
 if(k=='seguro')solta(54,t);
 if(k=='copo'||k=='espuma'){ME.visible=true;ME.position.set(-.56,0,0);BS.visible=true;BS.position.set(.56,1.3+.05*Math.sin(t*1.6),0);BS.scale.setScalar(.44);BS.material.uniforms.amp.value=.035;
  bub.visible=true;for(let j=0;j<80;j++){if(j<44){const v=(h2(j,1)+t*.55)%1,an=-1.1+2.2*h2(j,2),R_=mix(.27,.31,v);const r=j<(k=='copo'?44:20)?(.012+.02*h2(j,4))*(.6+.6*v):0;sety(bub,j,-.56+Math.sin(an)*R_,.86+.68*v,Math.cos(an)*R_,r,r,r)}else if(j<66&&k=='copo'){const y=.8*(h2(j,1)*2-1),an=(h2(j,2)-.5)*2.2+.08*Math.sin(t+j),q=Math.sqrt(1-y*y)*.44,r=.025+.035*h2(j,4);sety(bub,j,.56+Math.sin(an)*q,BS.position.y+y*.44+.012*Math.sin(t*2+j),Math.cos(an)*q,r,r,r)}else sety(bub,j,0,-9,0,0,0,0)}bub.instanceMatrix.needsUpdate=true;
  if(k=='espuma'){const q=1-ss(.5,2.2,a);EF.visible=q>.02;EF.position.set(-.56,1.53,0);EF.scale.set(1,.15+1.9*q,1);EF.scale.x=EF.scale.z=.55+.45*q;EG.visible=true;EG.position.copy(BS.position);EG.scale.setScalar(1+.012*Math.sin(t*2))}}
 if(k=='lata'){for(const[j,B,l]of[[0,B1,L1],[1,B2,L2]]){B.visible=true;const d=j?1:-1,w=.04*Math.sin(t*2+j);B.position.set(d*.6,.7+.04*Math.sin(t*1.6+j*2),0);B.scale.setScalar(1.12);B.rotation.set(0,-d*.2,.05*Math.sin(t*1.1+j));B.userData.set([[[-.2,.75,0],[-.42,.68,.18],[-.17,.5+w,.42]],[[.2,.75,0],[.42,.68,.18],[.17,.5+w,.42]],[[-.12,.25,0],[-.16,-.02,.12],[-.18,-.3,.02+w]],[[.12,.25,0],[.16,-.02,.12],[.18,-.3,.02-w]]]);B.updateMatrixWorld(true);l.visible=true;l.position.copy(B.localToWorld(V(-d*.0+(d<0?-.0:.0),.56+w,.47)));l.rotation.set(.1,0,-d*.12);l.scale.setScalar(.95)}
  const T0=du*.55,q=a-T0;duck.visible=true;duck.position.set(.02,2.02+.05*Math.sin(t*1.5),-1.6);duck.rotation.set(.1,-.3,.3*Math.sin(t));duck.scale.setScalar(.95);
  GO.visible=bub.visible=q>0;for(let j=0;j<90;j++){const B=j%2?L2:L1,v=ss(h2(j,1)*.9,h2(j,1)*.9+1.1,q),d=j%2?1:-1,h=B.position;const an=.35+2.4*h2(j,2),R_=.25+.62*h2(j,5);const X=h.x+Math.cos(an)*R_*v,Y=h.y+.5+Math.sin(an)*.5*R_*v+.35*v*(h2(j,6)-.3),r=j<40?(.03+.06*h2(j,4))*Math.min(1,v*4):0;gota(j,X,Y,-.35-.3*h2(j,3),r);if(j<80){const e_=r*.9;sety(bub,j,X+.05,Y+r,-.33-.3*h2(j,3),j%3?0:e_,j%3?0:e_,j%3?0:e_)}}GO.instanceMatrix.needsUpdate=bub.instanceMatrix.needsUpdate=true}
 if(k=='gas'){lat(-.78,1.3+.03*Math.sin(t*2),0,-.05+.03*Math.sin(t*3),1.4);const T0=du*.52;CB_.forEach((g,j)=>{const v=pop(a-T0-j*.24);g.visible=v>0;g.position.set(-.16+j*.47,1.3+.04*Math.sin(t*2+j),0);g.scale.setScalar(1.4*v+.001)});bub.visible=true;for(let j=0;j<80;j++){let r=0,X=0,Y=-9,Zz=0;if(j<60&&a>T0+(j%3)*.24+.1){const g=CB_[j%3].position,v=(h2(j,1)+t*.35)%1,an=h2(j,2)*6.28;X=g.x+Math.cos(an)*.13;Zz=Math.sin(an)*.13;Y=g.y-.28+.56*v;r=.018+.022*h2(j,4)}else if(j>=60&&a<T0+.8){const v=(h2(j,1)+t*.8)%1;X=-.76+.8*v;Y=1.68+.35*Math.sin(v*3.14)+.1*(h2(j,3)-.5);r=(.025+.03*h2(j,4))*Math.min(1,v*5)*(1-v)*1.6}sety(bub,j,X,Y,Zz,r,r,r)}bub.instanceMatrix.needsUpdate=true}
 if(k=='barriga'){ab=1;fat=.15+.75*ss(.1,1.5,a)+.03*Math.sin(t*12)*ss(1.2,1.5,a);p=P.ambas.map((q,j)=>Array.isArray(q)?[q[0]*(1+.55*fat),q[1]-.0,q[2]+.42*fat]:q);const zz=.8+.42*fat,Y=.9;p[1][1]=p[3][1]=.9;bola(0,Y,zz,mix(.44,.33,ss(0,1.4,a)),.06);solta(54,t);lat(1.0,1.95,-.8,t*.4);CA.visible=true;link(CA,V(.06,Y+.1,zz+.02),V(.02,1.5+.03*Math.sin(t*9),.56),.026);const g=V(0,Y,zz);post=()=>{LAN.visible=true;LAN.position.copy(Z.localToWorld(g.clone()));LAN.rotation.set(.3,t*.35,.15);LAN.scale.setScalar(.66)};lk=[0,-.55]}
 if(k=='mistura'){BG_.forEach(q=>q.visible=true);bub.visible=true;BB.material.uniforms.amp.value=.02;for(let j=0;j<80;j++){let X=0,Y=-9,Zz=0,r=0;if(j<34){const v=(h2(j,1)+t*.45)%1,an=(h2(j,2)-.5)*2,y=mix(-.36,.0,v),q=Math.sqrt(Math.max(.01,.185-y*y));X=-.55+Math.sin(an)*q;Y=1.42+y;Zz=Math.cos(an)*q;r=(.015+.02*h2(j,4))*Math.min(1,(1-v)*8)}else if(j<62){const y=.78*(h2(j,1)*2-1),an=(h2(j,2)-.5)*2.4+.25*Math.sin(t*.8+j),q=Math.sqrt(1-y*y)*.43;X=.55+Math.sin(an)*q;Y=1.42+y*.43+.03*Math.sin(t*1.3+j);Zz=Math.cos(an)*q;r=.03+.045*h2(j,4)}sety(bub,j,X,Y,Zz,r,r,r)}bub.instanceMatrix.needsUpdate=true}
 if(k=='eca'){const q=ss(.12,.55,a);fat=.55;p=p.map((v,j)=>Array.isArray(v)?v.map((w,m)=>mix(P.ambas[j][m],w,q)):v);boia(mix(0,-.93,ss(.15,1.1,a)),mix(.9,2.02,ss(.15,1.2,a)),mix(.98,-.5,ss(.1,.6,a)));solta(54,t);lat(1.0,1.95,-.8,t*.4);lk=[-.6,.2];x=E_.shock}
 if(k=='truque'){B1.visible=true;const c=1.95,a0=a-.75,v=((a0%c)+c)%c,q=a0<0?0:v;const go=q<.35?0:1-Math.exp(-(q-.35)*2.1),X=mix(-.52,.72,go);const pr=q<.35;B1.position.set(X,.66+.03*Math.sin(t*2),0);B1.scale.setScalar(1.25);B1.rotation.set(0,-.95,pr?.12*ss(0,.35,q):-.16);const w=.05*Math.sin(t*3);const ar=pr?[[-.3,.8,.3],[-.14,.86,mix(.4,.3,q*2)]]:[[-.38,.75,.12],[-.4,.55,.25]];
  B1.userData.set([[[-.2,.75,0],ar[0],ar[1]],[[.2,.75,0],[-ar[0][0],ar[0][1],ar[0][2]],[-ar[1][0],ar[1][1],ar[1][2]]],[[-.12,.25,0],[-.16,.0,.14],[-.17,-.28,.0+w]],[[.12,.25,0],[.16,.0,.14],[.17,-.28,.0-w]]]);B1.updateMatrixWorld(true);B1.rotation.y=pr?-.95:-.35;B1.updateMatrixWorld(true);
  const m=B1.localToWorld(V(0,1.09,.3));bub.visible=q>.4;for(let j=0;j<80;j++){const z=(q-.42-.35*h2(j,1))*1.5,on_=j<26&&z>0&&z<1;sety(bub,j,m.x+.5+z*(.35+.3*h2(j,2)),m.y-.02+(h2(j,3)-.35)*.55*z,m.z-.1,...(on_?[1,1,1].map(()=>(.02+.03*h2(j,4))*(1-z)*1.5):[0,0,0]))}bub.instanceMatrix.needsUpdate=true;s._q=q}
 if(is('vai','atraso','fim')){solta(54,t);PL.visible=k=='vai';PR.visible=is('vai','atraso');}
 if(k=='vai'){livre=true;boia(-.6,2.72,-1.9);const T0=LV-st[i],q=a-T0;const go=q<0?0:ss(0,.42,q);fat=.55-.35*ss(.75,1.3,q);const bq=q>.42?.09*Math.exp(-(q-.42)*5)*Math.sin((q-.42)*22):0;Z.position.set(mix(-.42,.4,go)+bq,.18+.03*Math.sin(t*2)+.1*Math.sin(go*3.14),0);Z.rotation.y=mix(-1.0,.0,ss(.3,.6,q));Z.rotation.z=q<0?.12*ss(T0-.9,T0,a):mix(.12,-.3,ss(0,.15,q))+.32*ss(.42,.7,q);if(q>0){p=q<.42?P.solto:P.arr;x=q>.62?E_.shock:E_.happy}lk=q<0?[0,.05]:[.2,.1];shk=q>.42&&q<.75?.035*(1-(q-.42)/.33):q>.75&&q<1.4?.018:0;
  post=()=>{const m=HD.localToWorld(V(0,-.24,.5)),z0=q-.72;bub.visible=z0>0;for(let j=0;j<80;j++){const z=(z0-.55*h2(j,1))/1.0,o_=j<46&&z>0&&z<1,an=-1.15+1.5*h2(j,2),r=o_?(.02+.04*h2(j,4))*Math.min(1,z*8)*(1-z*.5):0;sety(bub,j,m.x-.06-.15*z-(.9*Math.cos(an))*z*.9,m.y+Math.sin(an)*.75*z+.1*z,m.z+.35*z,r,r,r)}bub.instanceMatrix.needsUpdate=true};if(q>.72&&q<1.45)ab=2}
 if(k=='atraso'){fat=.2;boia(-.98,1.35,-.9);Z.position.x=.36;lk=[-.55,.15];Z.rotation.y=-.12}
 const f0=k=='fim'?Math.max(0,du-1.55):0;
 if(k=='fim'){fat=.1;boia(-.86,1.5,-.35);CN.visible=true;p=a<f0?P.arr:P.you;const h=1;lat(1.0,1.45+.05*Math.sin(t*1.2),-.3,.2*Math.sin(t));lk=[0,.05];x=a<f0*.9?E_.smug:E_.happy}
 const cp=s.c.map((v,j)=>mix(v,s.d[j],e)),po=V(cp[0],cp[1],cp[2]),lo=V(cp[3],cp[4],cp[5]);if(cover){po.set(.05,1.95,6.9);lo.set(.05,1.74,0)}po.sub(lo).multiplyScalar(1.08).add(lo);if(!is('sacode','atraso'))po.lerp(lo,.1*Math.exp(-a*7)*(i?1:0));
 po.x+=Math.sin(t*61)*shk+Math.sin(t*.9)*.03;po.y+=Math.cos(t*53)*shk+Math.sin(t*.7)*.02;cam.position.copy(po);cam.up.set(sc=='dois'?0:Math.sin(t*.8)*.025,1,0);cam.lookAt(lo);cam.updateMatrixWorld();sky.position.copy(cam.position);
 const c=[...CFP[sc]];if(FC[k]){c[0]=FC[k][0];c[1]=FC[k][1];Do.userData.f.material.color.set(FC[k][2])}U.a.value.set(c[0]);U.b.value.set(c[1]);U.s.value=c[2];U.n.value=c[3];U.t.value=t;U.be.value=0;key.color.set(c[4]);key.intensity=c[5];key.position.set(c[6],c[7],c[8]);key.target.position.set(0,1,0);hemi.color.set(c[9]);hemi.groundColor.set(c[10]);hemi.intensity=c[11];S.environmentIntensity=c[12];S.fog=null;rim.color.set(0xa8c0ff);rim.intensity=1.2;nl.distance=3;
 const en=ss(0,.16,a);if(!ab)p=p.map((q,j)=>Array.isArray(q)?q.map((v,m)=>mix(P.idle[j][m],v,.35+.65*en)):q);arms(p,t,shk>.03);
 if(Z.visible){const b_=Math.sin(t*2.4)*.012;body.scale.set(1-b_*.5+.42*fat,1+b_+.04*fat,1+.55*fat);AR.forEach(A=>{A.sh.position.x=A.s*(.34+.1*fat)});HD.position.y=1.72+b_*1.5+(talkZ?env*.03:0)+.03*fat;
  HD.rotation.set(-lk[1]*.2+(talkZ?Math.sin(t*6)*.025:0),lk[0]*.42+Math.sin(t*1.1)*.03,Math.sin(t*1.7)*.03);
  LG.forEach(l=>{const g=livre,b=g?.13*Math.sin(t*2.1+l.s):0;l.b.position.set(l.s*(g?.25:.22),.09-(g?0:Z.position.y-.0),.07+b);l.b.rotation.x=g?.35:0;link(l.a,V(l.s*.18,.56,0),V(l.b.position.x,l.b.position.y+.06,l.b.position.z-.03),.145)});
  const bl=(t*.37+.13)%1<.045||(t*.61+.4)%1<.03?.1:1;eyes.forEach(([g,q])=>{g.scale.y=x.e*(i==0&&a<.3?1:bl);g.scale.x=mix(1,x.e,.5);q.position.set(lk[0]*.045,cl(lk[1],-1,1)*.045,0)});brows.forEach((q,j)=>{const m=j?1:-1;q.position.y=.215+x.b+(talkZ?env*.012:0);q.rotation.z=Math.PI/2+m*x.r});
  const su=k=='barriga'&&!talkZ,bp_=ab==2;mouth(su?.05:bp_?.13:x.w*(talkZ?1-env*.18:1),bp_?.0:x.s,su?.02:bp_?.12+.03*Math.sin(t*40):talkZ?.012+env*.12:x==E_.shock?.07:x==E_.happy?.05:0);cheek.forEach(q=>q.visible=false)}
 Z.updateMatrixWorld(true);if(post)post();
 if(N.visible){nl.intensity=.4;N.position.y+=Math.sin(t*2.3)*.04;N.lookAt(mix(N.position.x,cam.position.x,.8),cam.position.y,cam.position.z);N.rotation.z+=Math.sin(t*1.9)*.07;cyan.color.set(0x4df3ff);nb.forEach((q,j)=>{const v=talkN?.02+env*.075*(.5+.5*Math.sin(t*31+j*1.7)):.012;q.scale.set(.02,v,.012)});const q=(t*.43)%1<.04?.15:1;ne.forEach(m=>m.scale.y=.045*q)}else nl.intensity=0;nl.position.set(0,0,.5);
 R.render(S,cam);o.drawImage(R.domElement,0,0,W,H);
 const vg=o.createRadialGradient(W/2,H*.45,H*.3,W/2,H*.5,H*.72);vg.addColorStop(0,'rgba(5,3,25,0)');vg.addColorStop(1,'rgba(5,3,25,.22)');o.fillStyle=vg;o.fillRect(0,0,W,H);
 if(cover){txt(cover[0],W/2,290,`900 ${cover[2]||140}px Poppins`,'#fff',30);txt(cover[1],W/2,460,`900 ${cover[3]||150}px Poppins`,'#ffd23d',32);return}
 if(t<3.4)qbox(t,t<.3?mix(.92,1,ss(0,.3,t)):1-ss(3.2,3.4,t)*.999);
 const sub=(s_,y=400)=>txt(s_,W/2,y,'800 50px Poppins','#fff',14),A_='#1f8a9a',B_='#d8501a';
 const par=(s_,X,Y,kk,c_,fs=48)=>{if(kk<=0)return;o.save();o.translate(X-W/2,0);pill(s_,Y,kk,c_,fs);o.restore()};
 if(k=='escolha'){const T0=L[i].d*.47;opc('SEGURA','SOLTA',pop(a-T0),-1,A_,B_);if(a>T0+.1)sub('O ARROTO?')}
 if(k=='solto'){opc('SEGURA','SOLTA',1,1,A_,B_);sub('O ARROTO?')}if(k=='seguro'){opc('SEGURA','SOLTA',1,0,A_,B_);sub('O ARROTO?')}
 if(k=='copo'){par('NA TERRA',280,300,pop(a-.15),'#e0701a');par('NO ESPAÇO',800,300,pop(a-du*.52),'#5a3ad8')}
 if(k=='espuma'){par('NA TERRA: SOME',290,300,pop(a-.7),'#e0701a',42);par('NO ESPAÇO: DURA',790,300,pop(a-1.3),'#5a3ad8',42)}
 if(k=='lata'){big('1985',330,pop(a-.25),'#ffd23d',170);if(a>du*.55)pill('MORNA E ESPUMANDO!',430,pop(a-du*.58),'#d8501a',50)}
 if(k=='gas'){const T0=du*.52;if(a<T0)pill('SE TODO O GÁS SAÍSSE...',300,pop(a-.6),'#5a3ad8',56);else{big('3 LATINHAS',300,pop(a-T0-.5),'#ffd23d',124);if(a>T0+.6)sub('SÓ DE GÁS!',390)}}
 if(k=='mistura'){const q1=du*.2,q2=du*.36;par('NA TERRA',280,300,pop(a-q1),'#2a8ad8');par('NO ESPAÇO',800,300,pop(a-q2),'#5a3ad8');if(a>q1+.2){const kk=pop(a-q1-.2);lab('GÁS',-.55,1.62,.4,kk,'#fff',14);lab('LÍQUIDO',-.55,1.2,.4,kk,'#ffd23d',14)}if(a>q2+.3)lab('TUDO JUNTO',.55,.86,.3,pop(a-q2-.3),'#ffd23d',14)}
 if(k=='truque'){const q=s._q;if(a>.75){if(q<.4)pill('1. EMPURRA A PAREDE',250,pop(q+.05),'#2a8ad8',62);else pill('2. ARROTA ACELERANDO!',250,pop(q-.38),'#d8501a',58)}}
 if(k=='vai'){const T0=LV-st[i],n0=T0-1.02,q=a-T0;const n_=q>-.05?0:a>n0+.72?1:a>n0+.36?2:a>n0?3:0;if(n_)big(`${n_}`,360,pop((a-n0)-(3-n_)*.36+.02),'#ffd23d',240);if(q>.72&&q<1.62){o.save();o.translate(W/2,330);o.rotate(-.06+.02*Math.sin(t*40));const kk=pop(q-.7);o.scale(kk,kk);txt('BUUURP!',0,0,'900 200px Poppins','#ffd23d',36);o.restore()}}
 if(k=='fim'){if(a>.35&&a<f0-.1)pill('SEGUE O ZÉ',270,pop(a-.4)*(1+.03*Math.sin(t*7)),'#ff3d5a',78);if(a>=f0){opc('SEGURA','SOLTA',pop(a-f0),1,A_,B_);if(a>f0+.15)sub('O ARROTO?')}}
 if(!(k=='vai'&&a>LV-st[i]+.15))captions(i,t)};
window.shots=st;draw(0);window.ready=true;
