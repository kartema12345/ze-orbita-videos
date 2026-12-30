/* V41: e se o sistema solar nunca tivesse existido */
Object.assign(P,{
susto:[[-.66,1.08,.14],[-.5,1.42,.5],[.66,1.12,.12],[.62,1.66,.34],0,0],
cabeca:[[-.62,1.3,.16],[-.4,1.84,.34],[.62,1.3,.16],[.42,1.86,.34],0,0],
aponta:[[-.66,1.02,.16],[-.86,1.34,.4],[.6,.84,.2],[.46,.72,.42],1,0],
olha:[[-.6,.8,.12],[-.52,.56,.34],[.62,1.26,.2],[.36,1.62,.52],0,0],
duas:[[-.62,.86,.22],[-.74,1.06,.56],[.62,.86,.22],[.74,1.06,.56],0,0],
pano:[[-.6,.88,.28],[-.36,1.02,.66],[.6,.88,.28],[.36,1.02,.66],0,0],
panob:[[-.6,.8,.26],[-.36,.84,.64],[.6,.8,.26],[.36,.84,.64],0,0],
terraM:[[-.58,.84,.3],[-.26,1.0,.64],[.58,.84,.3],[.26,1.0,.64],0,0],
abana:[[-.6,.84,.2],[-.5,.6,.4],[.7,1.14,.14],[.86,1.5,.4],0,0],
vocev:[[-.62,.92,.2],[-.6,1.12,.52],[.56,.92,.34],[.42,1.0,.72],0,2]});
/* roupa de lavar: camiseta azul, avental amarelo, chinelo coral; sem capacete nem mochila */
suit.color.set(0x2a68e0);navy.color.set(0x173a94);HG.visible=false;
body.children.slice(3).forEach((q,j)=>{if(q.geometry.type!='TorusGeometry')q.visible=false});
{const nk=cy(skin,Z);nk.scale.set(.15,.22,.15);nk.position.y=1.26;const a=M(0xffc93a,.7);el(a,0,.78,.05,.37,.36,.335,body);el(a,0,1.0,.1,.2,.14,.24,body);rb(M(0xff7a4a,.6),.3,.2,.06,.03,0,.72,.375,body);for(const[x,c]of[[-.08,0x38c8a0],[.02,0xff4a6a],[.1,0xffffff]])rb(M(c,.5),.035,.13,.03,.008,x,.85,.385,body)}
AR.forEach(A=>{for(const q of[A.h,A.f,A.ft,A.th,A.b])q.material=skin});LG.forEach(l=>{l.b.material=M(0xff6a4a,.5)});
const tex=(w,h,f,rx=1,ry=1)=>{const t=canv(w,h,f);t.repeat.set(rx,ry);return t};
/* ---------- quintal claro ---------- */
const Q_=mk('qtl');{const g=new T.Mesh(new T.PlaneGeometry(40,30),M(0x7fd06a,.95));g.rotation.x=-Math.PI/2;g.receiveShadow=true;Q_.add(g);
 const l=[];for(let i=0;i<90;i++){const x=(h2(i,1)-.5)*9,z=1.8-h2(i,2)*5.4;l.push([x,.05,z,.04,.13+.08*h2(i,3),.04,(h2(i,4)-.5)*.5,0,(h2(i,5)-.5)*.5,[0x5fb850,0x92dc78,0x4fa845][i%3]])}inst(new T.ConeGeometry(1,1,5),M(0xffffff,.9),l,Q_);
 rb(M(0xfff2de,.8),14,2.1,.2,.03,0,1.05,-3.6,Q_);rb(M(0xe8744a,.7),14.2,.16,.36,.05,0,2.16,-3.6,Q_);
 for(const[x,c]of[[1.35,0xff7aa8],[.7,0xffd23d],[-.2,0xff8a5a]]){const v=new T.Mesh(new T.CylinderGeometry(.17,.12,.26,18),M(0xd8623a,.7));v.position.set(x,1.35,-3.36);Q_.add(v);for(let i=0;i<7;i++)el(i%2?M(0x3f9a4a,.9):M(c,.6),x+(h2(i,x*9)-.5)*.34,1.56+.16*h2(i,4),-3.3,.08,.08,.07,Q_)}}
/* mesa */
{const w=M(0xe8b070,.7),w2=M(0xc98a4c,.7);rb(w,1.55,.08,.95,.03,-.78,.82,-.52,Q_);for(const x of[-1.45,-.12])for(const z of[-.92,-.14])rb(w2,.08,.8,.08,.02,x,.4,z,Q_);rb(w2,1.4,.06,.06,.02,-.78,.66,-.1,Q_)}
/* postes do varal */
const poM=M(0x9ad8f0,.5);const POS=[-1.78,1.12].map(x=>{const g=new T.Group();Q_.add(g);g.position.set(x,0,-.78);const c=cy(poM,g);link(c,V(0,0,0),V(0,2.78,0),.05);el(poM,0,2.8,0,.075,null,null,g);return g});
/* ---------- nuvem de poeira em volta ---------- */
const pfG=(()=>{const g=new T.SphereGeometry(1,40,28),a=g.attributes.position;for(let j=0;j<a.count;j++){const x=a.getX(j),y=a.getY(j),z=a.getZ(j),k=.86+.5*Math.pow(fb(x*2.6+3,y*2.6+5,z*2.6+7,3),1.3);a.setXYZ(j,x*k,y*k,z*k)}g.computeVertexNormals();return g})();
/* fumaca fofa: a borda some aos poucos */
const fofo=m=>{m.transparent=true;m.depthWrite=false;m.onBeforeCompile=q=>{q.fragmentShader=q.fragmentShader.replace('#include <opaque_fragment>',`#include <opaque_fragment>
gl_FragColor.a*=smoothstep(.12,.8,abs(dot(normalize(vNormal),normalize(vViewPosition))));`)};return m};
const NP=230,PF_=new T.InstancedMesh(pfG,fofo(M(0xffffff,1,{emissive:0x9a6a44,emissiveIntensity:.35})),NP);PF_.frustumCulled=false;PF_.castShadow=PF_.receiveShadow=false;S.add(PF_);
const pfD=[...Array(NP)].map((_,i)=>{const x=-2.7+5.3*((i*.618034)%1),y=.1+5.4*h2(i,2)**1.1,z=-2.85+1.35*i/NP;PF_.setColorAt(i,new T.Color([0xb07a50,0xc99466,0x9a6440,0xdcae80,0xa8704a][i%5]));const r=.44+.46*h2(i,4);return{x,y,z:Math.min(z,-1.02-r*1.38),r,o:h2(i,5)}});
/* frente da nuvem (x) e quanto ela rareia no fim */
const puD_=new T.Object3D();
const nuvem=(t,X,raro=0)=>{PF_.visible=true;for(let i=0;i<NP;i++){const p=pfD[i],k=ss(-.35,.75,X-p.x-.5*p.o+.25*Math.sin(p.y*1.7+t*.8))*(1-raro*(p.o>.28?1:0))*(1-raro*.35);puD_.position.set(p.x+.07*Math.sin(t*1.3+i),p.y+.08*Math.sin(t*1.1+i*2.3),p.z);puD_.scale.setScalar(p.r*k*(1+.05*Math.sin(t*2.1+i*1.7))+1e-5);puD_.rotation.set(t*.25+i,t*.3*(i%2?1:-1)+i,i);puD_.updateMatrix();PF_.setMatrixAt(i,puD_.matrix)}PF_.instanceMatrix.needsUpdate=true};
/* graos soltos, sempre atras do Ze */
const GR=new T.InstancedMesh(new T.SphereGeometry(1,8,6),bas(0xffffff),70);GR.frustumCulled=false;for(let i=0;i<70;i++)GR.setColorAt(i,new T.Color([0xa06a40,0xc89058,0x7d4e2c][i%3]));S.add(GR);
const graos=(t,X,k)=>{GR.visible=true;for(let i=0;i<70;i++){const v=(h2(i,1)+t*(.1+.12*h2(i,2)))%1,x=X-.5+1.5*v,y=.5+2.9*h2(i,3)+.12*Math.sin(t*2+i),s=(.012+.018*h2(i,4))*Math.sin(v*3.14)*k;sety(GR,i,x,y,-1.15+.35*h2(i,5),s,s,s)}GR.instanceMatrix.needsUpdate=true};
/* ---------- lencol ---------- */
const LU={uD:{value:0}},leM=new T.MeshStandardMaterial({color:0xffffff,roughness:.85,side:2});
leM.onBeforeCompile=s=>{s.uniforms.uD=LU.uD;s.vertexShader='varying vec2 vQ;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvQ=uv;');s.fragmentShader=`varying vec2 vQ;uniform float uD;float hq(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float nq(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hq(i),hq(i+vec2(1,0)),f.x),mix(hq(i+vec2(0,1)),hq(i+vec2(1,1)),f.x),f.y);}\n`+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
float hem=smoothstep(.93,.935,1.-vQ.y)*(1.-smoothstep(.965,.97,1.-vQ.y));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.25,.55,.95),hem);
float n_=nq(vQ*5.)*.6+nq(vQ*13.)*.4;float e_=uD+(n_-.5)*.34;float d_=1.-smoothstep(e_-.05,e_+.02,vQ.x);diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.16,.07,.025),vec3(.36,.18,.08),n_),d_*.95);`)};
const NU_=30,NV_=26,LE=new T.Mesh(new T.PlaneGeometry(1,1,NU_,NV_),leM);LE.castShadow=true;LE.receiveShadow=true;LE.frustumCulled=false;S.add(LE);
const setL=f=>{const a=LE.geometry.attributes.position,u=LE.geometry.attributes.uv;for(let i=0;i<a.count;i++){const p=f(u.getX(i),1-u.getY(i));a.setXYZ(i,p.x,p.y,p.z)}a.needsUpdate=true;LE.geometry.computeVertexNormals();LE.visible=true};
/* corda em gomos */
const coM=M(0xff5a5a,.7),CO=[...Array(36)].map(()=>{const q=cy(coM,S);q.userData.j=el(coM,0,0,0,.02,.02,.02,S);return q});
const corda=(i0,pts)=>{for(let j=0;j<pts.length-1;j++){const q=CO[i0+j];q.visible=true;link(q,pts[j],pts[j+1],.02);q.userData.j.visible=true;q.userData.j.position.copy(pts[j+1])}};
const PRE=[0x38c8a0,0xffd23d,0xff4a6a,0x8a6af0].map(c=>rb(M(c,.5),.05,.16,.06,.012,0,0,0,S));
/* cesto e roupas */
const CEg=new T.Group();S.add(CEg);{const m=new T.MeshStandardMaterial({roughness:.8,side:2,map:tex(256,128,g=>{g.fillStyle='#f0c27a';g.fillRect(0,0,256,128);for(let i=0;i<16;i++)for(let j=0;j<8;j++){g.fillStyle=(i+j)%2?'#d99a4a':'#ffdc9a';g.fillRect(i*16+1,j*16+2,14,12)}},2,1)});const c=new T.Mesh(new T.CylinderGeometry(.3,.23,.42,36,1,true),m);c.position.y=.21;c.castShadow=true;CEg.add(c);const b=new T.Mesh(new T.CircleGeometry(.23,30),m);b.rotation.x=-Math.PI/2;b.position.y=.01;CEg.add(b);const r=new T.Mesh(new T.TorusGeometry(.3,.03,10,40),M(0xc97a30,.7));r.rotation.x=Math.PI/2;r.position.y=.42;CEg.add(r);for(const s of[-1,1]){const h=new T.Mesh(new T.TorusGeometry(.09,.024,8,20,Math.PI),M(0xc97a30,.7));h.position.set(s*.3,.42,0);h.rotation.y=Math.PI/2;CEg.add(h)}}
const RCs=[0xff5a7a,0x3ac8b0,0xffd23d,0x8a6af0,0xff8a3a],ROU=RCs.map((c,i)=>{const g=new T.Group();S.add(g);const m=M(c,.8);g.userData={m,c:new T.Color(c)};rb(m,.3,.1,.24,.045,0,0,0,g);rb(m,.22,.08,.2,.035,.03,.07,-.01,g);for(const s of[-1,1])rb(m,.12,.08,.14,.03,s*.17,.01,.03,g).rotation.z=s*-.5;return g});
/* pano torcido */
const twT=tex(128,64,g=>{g.fillStyle='#f4efe6';g.fillRect(0,0,128,64);g.strokeStyle='#7a4a28';g.lineWidth=20;for(let i=-1;i<4;i++){g.beginPath();g.moveTo(i*42,70);g.lineTo(i*42+46,-6);g.stroke()}g.strokeStyle='#a87444';g.lineWidth=7;for(let i=-1;i<4;i++){g.beginPath();g.moveTo(i*42+20,70);g.lineTo(i*42+66,-6);g.stroke()}}),twM=new T.MeshStandardMaterial({map:twT,roughness:.9});
const TW=new T.Group();S.add(TW);const tw0=new T.Mesh((()=>{const g=new T.CylinderGeometry(1,1,1,28,24,true),a=g.attributes.position;for(let j=0;j<a.count;j++){const y=a.getY(j),an=Math.atan2(a.getZ(j),a.getX(j)),k=1+.16*Math.sin(an*3+y*16)-.18*Math.cos(y*6.283);a.setX(j,a.getX(j)*k);a.setZ(j,a.getZ(j)*k)}g.computeVertexNormals();return g})(),twM);tw0.castShadow=true;TW.add(tw0);twT.repeat.set(2,3);
const twE=[-1,1].map(s=>{const q=new T.Mesh(new T.ConeGeometry(1,1,18,1),new T.MeshStandardMaterial({color:0xb98a62,roughness:.9}));q.castShadow=true;TW.add(q);return q});
const torcido=(A,B,r,tw)=>{TW.visible=true;link(tw0,A,B,r);tw0.scale.set(r,A.distanceTo(B),r);twT.offset.x=tw;const d=B.clone().sub(A).normalize();[[A,-1],[B,1]].forEach(([p,s],i)=>{const q=twE[i];const D=d.clone().multiplyScalar(s).add(V(0,-.9,0)).normalize();q.position.copy(p).addScaledVector(D,.09);q.scale.set(r*1.15,.26,r*1.15);q.quaternion.setFromUnitVectors(V(0,-1,0),D);q.rotateX(Math.PI)})};
/* gotas de lama */
const GT=new T.InstancedMesh(new T.SphereGeometry(1,10,8),M(0x7a4a28,.4),26);GT.frustumCulled=false;S.add(GT);
/* ---------- janela de projecao da Nina ---------- */
const HOx=.02,HOy=3.02,HOr=1.1,HO=new T.Group();S.add(HO);HO.position.set(HOx,HOy,-.35);{const t=tex(512,512,g=>{const a=g.createRadialGradient(256,256,20,256,256,256);a.addColorStop(0,'#2b2470');a.addColorStop(1,'#0d0a34');g.fillStyle=a;g.fillRect(0,0,512,512);for(let i=0;i<110;i++){g.fillStyle='#fff';g.globalAlpha=.25+.7*h2(i,2);const r=1+2.2*h2(i,4);g.beginPath();g.arc(512*h2(i,1),512*h2(i,3),r,0,7);g.fill()}});const c=new T.Mesh(new T.CircleGeometry(HOr,72),bas(0xffffff,{map:t}));HO.add(c);const r=new T.Mesh(new T.TorusGeometry(HOr,.045,12,80),bas(0x4df3ff));HO.add(r);const r2=new T.Mesh(new T.TorusGeometry(HOr+.075,.014,8,80),bas(0xffffff));HO.add(r2)}
const hp=(x,y,z=.1)=>V(HOx+x,HOy+y,-.35+z);
/* mini nuvem */
const NM=110,MN_=new T.InstancedMesh(pfG,fofo(M(0xffffff,.9,{emissive:0x9a4a18,emissiveIntensity:.7})),NM);MN_.frustumCulled=false;for(let i=0;i<NM;i++)MN_.setColorAt(i,new T.Color([0xd8945a,0xf0b878,0xb8703e,0xffd6a0][i%4]));S.add(MN_);
const neb=(cx,cy_,R_,flat,t,s0=.17,dir=0)=>{MN_.visible=true;for(let i=0;i<NM;i++){const u=h2(i,11)*2-1,an=h2(i,12)*6.283+t*(.25+flat*1.4/(.35+h2(i,13))),q=Math.cbrt(.05+.95*h2(i,13)),c=Math.sqrt(1-u*u);let x=Math.cos(an)*mix(c,1,flat)*q*R_,z=Math.sin(an)*mix(c,1,flat)*q*R_,y=u*q*R_*(1-flat);const Y=y+z*.42*flat;const s=s0*(.6+.7*h2(i,14))*(1-.45*flat);x+=dir*Math.exp(-q*2)*0;const p=hp(cx+x,cy_+Y,.32+z*.22);puD_.position.copy(p);puD_.scale.setScalar(s);puD_.rotation.set(t*.4+i,i,t*.3);puD_.updateMatrix();MN_.setMatrixAt(i,puD_.matrix)}MN_.instanceMatrix.needsUpdate=true};
/* sol, estrela que explode, terra */
const soT=ptex((x,y,z)=>lm([255,168,40],[255,226,110],fb(x*4,y*4,z*4)*1.25),512,256),SO=new T.Group();S.add(SO);{const m=new T.Mesh(new T.SphereGeometry(1,40,28),bas(0xffffff,{map:soT}));SO.add(m);SO.userData.f=face(SO,1,0x7a2a10);SO.userData.g=glow(0xffb040,4.2,SO,0,0,-.2,.85)}
const XS=new T.Group();S.add(XS);{XS.add(new T.Mesh(new T.SphereGeometry(1,32,24),bas(0x9fd4ff)));XS.userData.f=face(XS,1,0x14305a);XS.userData.g=glow(0x6ab8ff,4,XS,0,0,-.2,.8)}
const BR=glow(0xffffff,1,S);BR.renderOrder=3;
const anel=[0,1,2].map(i=>{const q=new T.Mesh(new T.TorusGeometry(1,.03,8,70),bas([0x9fe8ff,0xffffff,0xffd23d][i],{transparent:true,depthWrite:false}));S.add(q);return q});
const arco=[0,1,2].map(i=>{const q=new T.Mesh(new T.TorusGeometry(1,.035,8,50,1.22),bas([0x9fe8ff,0xffffff,0xffd23d][i],{transparent:true,depthWrite:false}));q.rotation.z=-1.04;S.add(q);return q});
const FA=new T.InstancedMesh(new T.SphereGeometry(1,8,6),bas(0xffffff),60);FA.frustumCulled=false;for(let i=0;i<60;i++)FA.setColorAt(i,new T.Color([0xffe08a,0xffffff,0x9fe8ff,0xffb060][i%4]));S.add(FA);
/* atomos: H e He */
const atT=(s,c)=>canv(256,128,g=>{g.fillStyle=c;g.fillRect(0,0,256,128);g.fillStyle='#fff';g.font='900 74px Poppins';g.textAlign='center';g.fillText(s,64,90)});
const AH=[0,1,2,3].map(()=>{const q=new T.Mesh(SG,M(0xffffff,.35,{map:atT('H','#e0384e')}));S.add(q);return q}),AHe=new T.Mesh(SG,M(0xffffff,.3,{map:atT('He','#c24a00')}));S.add(AHe);
const AS_=[0,1,2,3].map(()=>{const g=new T.Group();S.add(g);const m=bas(0x4df3ff);const b=new T.Mesh(new T.BoxGeometry(.2,.07,.03),m);g.add(b);const c=new T.Mesh(new T.ConeGeometry(.09,.15,4),m);c.rotation.z=-Math.PI/2;c.position.x=.16;g.add(c);return g});
/* planetas que se juntam */
const PLc=[0xb8a498,0xf0c070,0x3a90e8,0xe0603a,0xe8b888,0xf4dca0,0x8ae0e8,0x4a70f0],PL=PLc.map(c=>el(M(c,.6,{emissive:c,emissiveIntensity:.25}),0,0,0,.1,.1,.1,S));
const anS=rings(S,[[1.35,1.9,0xe8c890,.9]]);
/* cem nuvenzinhas */
const HM=new T.InstancedMesh(pfG,M(0xffffff,.9,{emissive:0x7a3a18,emissiveIntensity:.5}),100);HM.frustumCulled=false;for(let i=0;i<100;i++)HM.setColorAt(i,new T.Color([0xd8945a,0xf0b878,0xb8703e][i%3]));S.add(HM);
const hmP=i=>{const r=.96*Math.sqrt((i+.5)/100),a=i*2.39996;return[Math.cos(a)*r,Math.sin(a)*r]};
const ESg=(()=>{const s=new T.Shape();for(let j=0;j<10;j++){const a=j*.6283+1.5708,r=j%2?.5:1;s[j?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}return new T.ExtrudeGeometry(s,{depth:.3,bevelEnabled:true,bevelSize:.1,bevelThickness:.1,bevelSegments:2})})(),ES3=[0,1,2].map(()=>{const q=new T.Mesh(ESg,bas(0xffe04a));S.add(q);return q});
/* cubo de 1 km e o graozinho */
const CB=new T.Group();S.add(CB);{const m=bas(0x9ff4ff),c=[-.5,.5];for(const a of c)for(const b of c){link(cy(m,CB),V(-.5,a,b),V(.5,a,b),.014);link(cy(m,CB),V(a,-.5,b),V(a,.5,b),.014);link(cy(m,CB),V(a,b,-.5),V(a,b,.5),.014)}const g=new T.Mesh(new T.BoxGeometry(1,1,1),new T.MeshBasicMaterial({color:0x6ad8ff,transparent:true,opacity:.13,depthWrite:false}));CB.add(g);for(let i=0;i<22;i++)el(bas(0xffc890),(h2(i,1)-.5)*.9,(h2(i,2)-.5)*.9,(h2(i,3)-.5)*.9,.012,.012,.012,CB)}
const GZ=new T.Mesh(pfG,M(0xffcf70,.5,{emissive:0x9a5a10,emissiveIntensity:.5}));S.add(GZ);
/* ossos desenhados por cima do Ze */
const osM=new T.MeshBasicMaterial({color:0xfffbe8,depthTest:false,depthWrite:false,transparent:true,toneMapped:false}),osK=new T.MeshBasicMaterial({color:0x5a3a18,depthTest:false,depthWrite:false,transparent:true,toneMapped:false});
const mkO=()=>{const g=[];for(const[m,x,ro]of[[osK,.02,20],[osM,0,21]]){const c=cy(m,S);c.castShadow=false;c.renderOrder=ro;const b=[0,1,2,3].map(()=>{const q=el(m,0,0,0,.1,.1,.1,S);q.castShadow=false;q.renderOrder=ro;return q});g.push([c,b,x])}return g};
const OS=[...Array(6)].map(mkO),CT_=[0,1,2,3].map(i=>[[osK,.05,20],[osM,.028,21]].map(([m,r,ro])=>{const q=new T.Mesh(new T.TorusGeometry(1,r/.25,8,26,Math.PI*1.1),m);q.renderOrder=ro;S.add(q);return q})),COL=[[osK,.05,20],[osM,.03,21]].map(([m,r,ro])=>{const q=cy(m,S);q.castShadow=false;q.renderOrder=ro;q.userData.r=r;return q});
const osso=(O,A,B,r,k)=>{const d=B.clone().sub(A).normalize(),n=V(-d.y,d.x,0).normalize();O.forEach(([c,b,x])=>{c.visible=true;const e=(r+x)*k;link(c,A,B,e*.8);b.forEach((q,j)=>{q.visible=true;q.position.copy(j<2?A:B).addScaledVector(n,(j%2?1:-1)*r*.95*k);q.scale.setScalar(e*1.15)})})};
/* ---------- tempo ---------- */
const st=L.map((l,i)=>i?l.t-.12:0);st.push(D.frames/D.fps);const at=k=>st[L.findIndex(l=>l.k==k)],END=st.at(-1),LD_=k=>L.find(l=>l.k==k).d;
const TC=at('corda')+.92,TB_=at('cesto')+.55,TT=at('torce'),TRa=at('grao')+LD_('grao')-1.35;
const Hc=[.12,2.2,8.3,.12,2.2,0],Hd=[.1,2.22,7.9,.1,2.22,0],HN=[-.62,1.62,.55,.62];
const DEF={
rou:{s:'qtl',c:[-.12,1.62,7.9,-.14,1.58,0],d:[-.12,1.62,7.6,-.14,1.58,0]},
nuvem:{s:'qtl',c:[-.14,1.7,7.3,-.18,1.66,0],d:[-.2,1.7,7.0,-.22,1.66,0],N:[.0,2.5,-.1,.5]},
corda:{s:'qtl',c:[-.14,1.66,7.8,-.16,1.6,0],d:[-.14,1.6,7.5,-.16,1.5,0]},
idade:{s:'qtl',c:[-.1,1.66,7.3,-.1,1.56,0],d:[-.08,1.66,6.9,-.08,1.58,0],N:[-.62,2.25,.3,.66]},
cesto:{s:'qtl',c:[-.14,1.6,7.4,-.16,1.4,0],d:[-.16,1.5,7.0,-.18,1.32,0]},
escolha:{s:'qtl',c:[.04,1.66,6.9,.04,1.56,0],d:[.08,1.66,6.4,.08,1.58,0]},
guarda:{s:'qtl',c:[-.04,1.66,7.0,-.04,1.55,0],d:[-.02,1.66,6.6,-.02,1.56,0],N:[-.6,2.0,.5,.92]},
manda:{s:'qtl',c:[.1,1.62,6.9,.12,1.58,0],d:[.14,1.62,6.4,.16,1.6,0]},
nada:{s:'qtl',c:Hc,d:Hd,N:HN,h:1},
quem:{s:'qtl',c:[.2,1.66,6.4,.22,1.6,0],d:[.22,1.66,5.9,.24,1.62,0]},
empurrao:{s:'qtl',c:Hc,d:Hd,N:HN,h:1},
torce:{s:'qtl',c:[.24,1.5,6.3,.3,1.42,0],d:[.28,1.5,5.7,.34,1.42,0]},
sol:{s:'qtl',c:Hc,d:Hd,N:HN,h:1},
planeta:{s:'qtl',c:Hc,d:[.08,2.3,7.4,.08,2.36,0],N:HN,h:1},
sobra:{s:'qtl',c:[.26,1.55,6.2,.3,1.5,0],d:[.28,1.55,5.6,.34,1.5,0]},
tres:{s:'qtl',c:Hc,d:Hd,N:HN,h:1},
tanta:{s:'qtl',c:[.3,1.7,7.3,.3,1.62,0],d:[.34,1.7,6.9,.34,1.62,0]},
grao:{s:'qtl',c:Hc,d:Hd,N:HN,h:1},
eu:{s:'qtl',c:[.2,1.66,6.6,.24,1.58,0],d:[.24,1.66,5.9,.28,1.6,0]},
ossos:{s:'qtl',c:[.2,1.72,7.8,.2,1.64,0],d:[.24,1.72,7.4,.24,1.62,0],N:[-.5,1.8,.5,.62]},
lencol:{s:'qtl',c:[.2,1.6,6.6,.26,1.5,0],d:[.26,1.6,6.0,.34,1.5,0]},
fim:{s:'qtl',c:[.1,1.62,7.0,.14,1.5,0],d:[.12,1.62,6.6,.16,1.5,0],N:[-.62,2.05,.4,.58]}};
const SH=L.map(l=>({k:l.k,...DEF[l.k]})),ZX=.5;
const mP=(A,B,k)=>A.map((q,j)=>Array.isArray(q)?q.map((v,m)=>mix(v,B[j][m],k)):(k>.6?B[j]:q));
/* pose, olhar e rosto: so dependem da cena e do tempo, para misturar no corte sem salto */
const FFc=st[L.findIndex(l=>l.k=='fim')]+LD_('fim')-1.2;
function cen(k,a,t,du){let p=P.idle,lk=[0,.05],x=E_.flat;const on=(u,v)=>ss(u,v,a),w=Math.sin(t*12)*.04;const wv=(q,j,dx,dy)=>q.map((v,m)=>m==j?[v[0]+dx,v[1]+dy,v[2]]:v);
 if(k=='rou'){p=wv(wv(P.susto,1,w,w),3,-w,w);lk=[mix(-.95,-.8,on(.5,1)),mix(.15,.3,on(.5,1))];x=E_.shock}
 if(k=='nuvem'){p=mP(P.susto,P.cheeks,on(.5,.9));lk=[mix(-.8,-.5,on(.15,.45)*(1-on(1.9,2.2))),mix(.3,.6,on(.2,.5)*(1-on(1.9,2.2)))];x=a<1.9?E_.worry:E_.shock}
 if(k=='corda'){const h=ss(TC-.05,TC+.18,t);p=mP(P.shrug,P.cabeca,h);lk=[mix(.0,-.75,on(.5,.75)),mix(.1,mix(.55,-.45,ss(TC+.12,TC+.55,t)),on(.5,.75))];x=E_.shock}
 if(k=='idade'){p=mP(P.cabeca,P.hips,on(.5,.9));lk=[mix(-.75,-.55,on(0,.3)),mix(-.45,.35,on(0,.3))];x=E_.flat}
 if(k=='cesto'){const h=ss(TB_-.1,TB_+.2,t);p=mP(P.hips,P.cabeca,h);lk=[-.75,mix(-.1,-.55,h)];x=a<.4?E_.worry:E_.shock}
 if(k=='escolha'){const h=on(du-1.35,du-1.1);p=mP(P.shrug,P.vocev,0);p=mP(P.shrug,P.hips,h);lk=[0,.05];x=h>.5?E_.smug:E_.worry}
 if(k=='guarda'){p=P.hips;lk=[-.6,.2];x=E_.flat}
 if(k=='manda'){p=mP(P.hips,P.aponta,on(.2,.5));lk=[mix(0,-.55,on(.3,.6)),mix(.05,.35,on(.3,.6))];x=E_.worry}
 if(k=='nada'){p=mP(P.idle,P.cheeks,on(1.2,1.6));lk=[-.3,mix(.6,.85,on(.2,.6))];x=a<1.4?E_.flat:E_.worry}
 if(k=='quem'){p=mP(P.cheeks,P.shrug,on(.8,1.1));lk=[0,.05];x=a<.8?E_.shock:E_.worry}
 if(k=='empurrao'){const h=on(1.35,1.6);p=mP(P.olha,P.cabeca,h);lk=[mix(-.55,-.25,h),.8];x=h>.5?E_.shock:E_.flat}
 if(k=='torce'){const c=.5+.5*Math.sin(t*9);p=mP(P.pano,P.pano,0);p=wv(wv(p,1,0,.09*c),3,0,-.09*c);lk=[.05*Math.sin(t*4),mix(-.6,0,on(.9,1.2))];x=E_.angry}
 if(k=='sol'){const h=on(du-1.25,du-.95);p=mP(P.hips,P.cheeks,h);lk=[-.3,.8];x=h>.5?E_.shock:E_.flat}
 if(k=='planeta'){p=mP(P.cheeks,P.idle,on(.1,.5));lk=[-.35+.35*Math.sin(t*1.6),.75];x=E_.happy}
 if(k=='sobra'){p=P.terraM;lk=[mix(-.1,0,on(.7,1)),mix(-.6,.0,on(.8,1.1))];x=a<.8?E_.worry:E_.shock}
 if(k=='tres'){p=mP(P.hips,P.olha,on(2.5,2.9));lk=[-.3+.15*Math.sin(t*1.3),.8];x=E_.flat}
 if(k=='tanta'){const c=Math.sin(t*11)*.12;p=wv(P.abana,3,c,.02);lk=[mix(-.5,.6,on(.5,1.1)),.35];x=E_.shock}
 if(k=='grao'){const h=on(du-1.4,du-1.1);p=mP(P.idle,P.shrug,h);lk=[-.25,mix(.75,.55,h)];x=h>.5?E_.happy:E_.flat}
 if(k=='eu'){p=mP(P.idle,P.cheeks,on(.3,.7));lk=[0,.05];x=E_.worry}
 if(k=='ossos'){const h=on(.95,1.3);p=mP(P.cheeks,P.duas,h);lk=[mix(-.6,mix(0,-.55,on(2.6,2.9)),h),mix(.3,mix(-.6,.45,on(2.6,2.9)),h)];x=h>.5?E_.shock:E_.worry}
 if(k=='lencol'){p=P.pano;lk=[0,mix(-.65,.05,on(.85,1.1))];x=a<.6?E_.flat:E_.shock}
 if(k=='fim'){const h=ss(FFc-.1,FFc+.12,t);p=mP(P.panob,P.vocev,h);lk=[0,.05];x=t<FFc?E_.happy:E_.smug}
 return{p,lk,x}}
/* posicao do lencol: pendurado, escorrendo e caido na mesa */
const LX=-1.3,LW=1.02,LH=1.36,SZ=-.74,Y0=2.74;
const sag=t=>.07+.36*ss(2.4,TC,t)+.012*Math.sin(t*6),cY=(x,t)=>{const u=cl((x+1.78)/2.9);return Y0-sag(t)*Math.sin(Math.pow(u,.8)*3.1416)};
const pend=(u,v,t)=>{const x=LX+u*LW;return V(x+.02*Math.sin(v*5+t*2.4),cY(x,t)-v*LH,SZ+.055*Math.sin(u*13+t*1.6)*(.35+v)+.08*v*Math.sin(t*1.9+u*3))};
const caido=(u,v)=>{const x=-1.42+u*.62+.05*Math.sin(v*9),s=v*LH*.86,f=.035*Math.sin(u*19+v*3)+.03*Math.sin(v*17+u*5);if(s<.6)return V(x,.93+f+.05*Math.sin(s*5),-.72+s);const q=s-.6;return V(x+.03*Math.sin(q*9),.93-q*.92+.02,-.06+.05*Math.sin(u*17)+.03)};
window.draw=(f,cover)=>{const t=f/D.fps;let i=0;while(i<SH.length-1&&t>=st[i+1])i++;const s=SH[i],a=t-st[i],du=st[i+1]-st[i];
 const u=cl(a/du),k=s.k,env=(D.env[f]||0)*.6+(D.env[f+1]||0)*.4,e=u*(1.6-.6*u);
 for(const n in sets)sets[n].visible=n=='qtl';const wz=L[i].w!='n',on=t>=L[i].t-.03&&t<L[i].t+L[i].d,talkZ=wz&&on,talkN=!wz&&on;
 for(const q of[...FL_,...FM,duck,EA,AT,PT,IS,LAN,GR,LE,...CO,...CO.map(c=>c.userData.j),...PRE,TW,GT,HO,MN_,SO,XS,BR,...anel,...arco,FA,...AH,AHe,...AS_,...PL,anS,HM,...ES3,CB,GZ,...COL,...CT_.flat(),...OS.flat().flatMap(([c,b])=>[c,...b])])q.visible=false;FOG.intensity=0;scf.visible=false;HG.visible=false;lamp.intensity=0;
 Z.visible=true;N.visible=!!s.N&&!cover;Z.scale.setScalar(1);Z.position.set(ZX,0,0);Z.rotation.set(0,0,.02*Math.sin(t*1.3));
 if(N.visible){N.position.set(...s.N.slice(0,3));N.scale.setScalar(s.N[3])}
 const C=cen(k,a,t,du);let p=C.p,lk=C.lk,x=C.x,shk=0;const en=ss(0,.22,a);if(i&&en<1){const B=cen(SH[i-1].k,st[i]-st[i-1],st[i],st[i]-st[i-1]);p=mP(B.p,p,en);lk=lk.map((v,j)=>mix(B.lk[j],v,en))}
 if(t>TC&&t<TC+.3)shk=.022;if(t>TB_+.42&&t<TB_+.7)shk=.02;
 const cp=s.c.map((v,j)=>mix(v,s.d[j],e)),po=V(cp[0],cp[1],cp[2]),lo=V(cp[3],cp[4],cp[5]);if(cover){po.set(-.2,1.86,7.2);lo.set(-.2,1.86,0)}else if(i)po.lerp(lo,.05*Math.exp(-a*7));
 {arms(p,t,shk>.015);const b_=Math.sin(t*2.6)*.014;body.scale.set(1-b_*.5,1+b_,1);HD.position.y=1.72+b_*1.5+(talkZ?env*.03:0);
  HD.rotation.set(-lk[1]*.2+(talkZ?Math.sin(t*6)*.025:0),lk[0]*.42+Math.sin(t*1.1)*.03,Math.sin(t*1.7)*.03);
  LG.forEach(l=>{l.b.position.set(l.s*.21,.09,.07);link(l.a,V(l.s*.18,.56,0),V(l.s*.21,.15,.04),.145)});
  const bl=(t*.37+.13)%1<.045||(t*.61+.4)%1<.03?.1:1;eyes.forEach(([g,q])=>{g.scale.y=x.e*(a<.25?1:bl);g.scale.x=mix(1,x.e,.5);q.position.set(lk[0]*.045,cl(lk[1],-1,1)*.045,0)});brows.forEach((q,j)=>{const m=j?1:-1;q.position.y=.215+x.b+(talkZ?env*.012:0);q.rotation.z=Math.PI/2+m*x.r});
  mouth(x.w*(talkZ?1-env*.18:1),x.s,talkZ?.012+env*.12:x==E_.shock?.07:x==E_.happy?.05:0);cheek.forEach(q=>q.visible=false)}
 Z.updateMatrixWorld(true);const HA=j=>Z.localToWorld(V(...p[j]));
 /* nuvem, corda, lencol, cesto e roupas: tudo pelo tempo total */
 const raro=ss(TRa,TRa+1.1,t),X=cover?.3:mix(-.75,3.6,Math.pow(ss(-1.5,12.5,t),1.15));nuvem(t,X,raro);if(t<14)graos(t,X,1);
 {const q=t-TC,n=.02*Math.sin(t*2);POS[1].rotation.z=q<0?.05*ss(2.4,TC,t):.05*Math.exp(-q*4)*Math.cos(q*16);
  if(q<0||cover){const l=[];for(let j=0;j<=26;j++){const xx=mix(-1.78,1.12,j/26);l.push(V(xx,cY(xx,cover?1.2:t),SZ))}corda(0,l)}
  else{const g=ss(0,.5,q),sw=Math.exp(-q*1.6)*Math.sin(q*9)*.5;const R_=[];for(let j=0;j<=12;j++){const v=j/12,xx=mix(1.12,-.2,v);R_.push(V(mix(xx,1.12-.05-sw*v*v*.9-.04*Math.sin(v*6),g),mix(cY(xx,TC),2.76-v*1.32,g)+.25*Math.sin(v*3.14)*Math.sin(g*3.14),SZ+.03))}corda(0,R_);const L_=[];for(let j=0;j<=10;j++){const v=j/10;L_.push(V(mix(mix(-1.78,-.2,v),-1.72+sw*v*v*.4,g),mix(cY(mix(-1.78,-.2,v),TC),2.76-v*1.3,g),SZ))}corda(14,L_)}
  LU.uD.value=cover?.62:.5+.9*ss(-.6,9.4,t)*ss(-.6,9.4,t)+.12*ss(0,5,t);
  if(t<TT||cover){const g=cover?0:cl(q/.62),gg=g*g,w=Math.sin(g*3.14),tt=cover?1.2:Math.min(t,TC);setL((U_,v)=>{const A=pend(U_,v,tt);if(gg<=0)return A;const B=caido(U_,v),h=cl(gg*1.25-.25*v);const Q=A.lerp(B,h);Q.z+=.16*w*Math.sin(U_*9+t*14);Q.y+=.05*w*Math.sin(v*8+t*11);return Q});if(q>.62&&!cover){const o_=.05*Math.exp(-(q-.62)*7)*Math.sin((q-.62)*24);LE.position.y=Math.max(0,o_)}else LE.position.y=0;
   PRE.forEach((c,j)=>{const uu=.06+j*.293;if(q<0||cover){c.visible=true;const xx=LX+uu*LW;c.position.set(xx,cY(xx,tt)+.0,SZ+.03);c.rotation.set(0,0,0)}else if(q<.75){c.visible=true;const xx=LX+uu*LW;c.position.set(xx-(.3+.25*h2(j,2))*q,cY(xx,TC)+1.7*q-5.4*q*q,SZ+.1+.5*q);c.rotation.set(q*9,0,q*(j%2?13:-11))}})}
 }
 {const q=cover?-1:t-TB_,g=q<0?.05*ss(TC+.55,TC+.7,t)*Math.exp(-Math.max(0,t-TC-.7)*3)*Math.sin(t*22):0,v=cl(q/.42),r=1.5*v*v+(q>.42?.1*Math.exp(-(q-.42)*7)*Math.sin((q-.42)*26):0);CEg.visible=true;const pz=-.12-.36*v,h=.23;CEg.position.set(-.5,.865,0);CEg.position.y=.865+h*Math.sin(r);CEg.position.z=pz-h*Math.cos(r)+0;CEg.rotation.set(r+g,0,0);
  const FI_=[[-.76,.93,-.16,.2,.3,.1],[-.52,.92,-.12,.1,-.4,0],[-.36,.93,-.26,.1,.2,-.1],[-.62,1.06,-.24,.1,.8,.1],[-.42,1.05,-.3,-.1,-.9,-.1]],I0=[[-.11,.36,.08],[.11,.36,.06],[0,.42,-.08],[-.1,.45,-.08],[.1,.47,.02]];
  CEg.updateMatrixWorld(true);ROU.forEach((G,j)=>{G.visible=true;const A=CEg.localToWorld(V(...I0[j])),w=cl((q-.16-.05*j)/.5),B=V(...FI_[j]),Q=A.lerp(B,ss(0,1,w));Q.y+=.16*Math.sin(w*3.14);G.position.copy(Q);G.rotation.set(mix(CEg.rotation.x,FI_[j][3],w),FI_[j][4]*w,FI_[j][5]*w);G.scale.setScalar(.92);G.userData.m.color.copy(G.userData.c).lerp(new T.Color(0x9a6a44),.62*ss(TB_+.3,TB_+1.5,t)*(cover?0:1)+.12)})}
 if(cover){const h=0}
 /* pano torcido: na mao ou na mesa */
 if(t>=TT&&!cover){if(k=='torce'||k=='lencol'||k=='fim'){let A=HA(1).add(V(-.0,0,.06)),B=HA(3).add(V(0,0,.06));if(k=='fim'){const h=ss(FFc-.12,FFc+.12,t);B=mix_(B,A.clone().add(V(.06,-.52,.02)),h);A=A.clone().add(V(0,.05*h,0))}const v=k=='torce'?.5+.5*Math.sin(t*9):0;torcido(A,B,k=='torce'?.135-.03*v:.13,k=='torce'?v*.5:0);if(k=='torce'){GT.visible=true;for(let j=0;j<26;j++){const q=(h2(j,1)+t*1.5)%1,xx=mix(A.x,B.x,.12+.76*h2(j,2)),y0=mix(A.y,B.y,.5)-.12;const s_=.026*(.5+.7*h2(j,3))*(1-.3*q)*ss(.15,.4,a);sety(GT,j,xx,y0-1.05*q*q,A.z+.05,s_*.8,s_*(1+q),s_*.8)}GT.instanceMatrix.needsUpdate=true}}
  else torcido(V(-1.32,.99,-.26),V(-.7,.99,-.12),.12,0)}
 /* ---------- projecao ---------- */
 const H_=s.h&&!cover;if(H_){HO.visible=true;const kk=a<.3?pop(a+.02):1;HO.scale.setScalar(Math.max(.01,kk))}
 const face_=(g,X_=0)=>g.userData.f.userData.ey.forEach(q=>{q.children[1].position.x=X_});
 if(k=='nada'){const w=(q)=>caps[i].flat().find(c=>c.x.startsWith(q)).a-st[i],T_=[w('Sol'),w('Terra'),w('varal')];const z=(j)=>pop(a-.12-j*.08)*(1-ss(T_[j]+.12,T_[j]+.36,a));const r0=z(0),r1=z(1),r2=z(2);
  if(r0>.01){SO.visible=true;SO.position.copy(hp(-.5,.36,.3));SO.scale.setScalar(.33*r0);SO.rotation.set(0,.15*Math.sin(t*2),0)}
  if(r1>.01){const q=hp(.5,.36,.3);terra(q.x,q.y,q.z,.31*r1,t*.6);EA.scale.setScalar(.31*r1)}
  if(r2>.01){AS_[0].visible=false;const A=hp(-.42,-.28,.3),B=hp(.42,-.28,.3);[[A,COL_[0]],[B,COL_[1]]].forEach(([q,c])=>{c.visible=true;link(c,q.clone().add(V(0,-.42*r2,0)),q.clone().add(V(0,.12*r2,0)),.028*r2)});COL_[2].visible=true;link(COL_[2],A.clone().add(V(0,.08*r2,0)),B.clone().add(V(0,.08*r2,0)),.013);MV.forEach((q,j)=>{q.visible=true;q.position.copy(hp((-.24+j*.24),-.28+.08*r2-.13*r2,.32));q.scale.setScalar(r2);q.rotation.z=.08*Math.sin(t*4+j)})}else COL_.concat(MV).forEach(q=>q.visible=false);
  T_.forEach((q,j)=>{const c=[hp(-.5,.36,.4),hp(.5,.36,.4),hp(0,-.35,.4)][j],b=a-q-.14;if(b>0&&b<.5){PT.visible=true}});if(PT.visible){for(let m=0;m<64;m++){const j=m%3,b=a-T_[j]-.14,c=[hp(-.5,.36,.4),hp(.5,.36,.4),hp(0,-.35,.4)][j],an=m*2.4,rr=.12+1.0*b*(.4+.6*h2(m,3));const s_=b>0&&b<.5?.028*(1-b/.5):1e-5;sety(PT,m,c.x+Math.cos(an)*rr*.8,c.y+Math.sin(an)*rr*.8,c.z,s_,s_,s_)}PT.instanceMatrix.needsUpdate=true}}
 else COL_.concat(MV).forEach(q=>q.visible=false);
 if(k=='empurrao'){const TX=1.5,b=a-TX;const press=ss(TX+.45,du-.15,a);neb(mix(.28,.34,press),mix(-.04,0,press),mix(.72,.3,press),0,t,mix(.19,.12,press));
  if(b<0){XS.visible=true;const g=1+.1*Math.sin(t*(12+10*a))*ss(.7,TX,a)+.25*ss(TX-.25,TX,a);XS.position.copy(hp(-.72,.42,.45)).add(V(.012*Math.sin(t*60)*ss(.8,TX,a),0,0));XS.scale.setScalar(.2*g*pop(a-.15)+.001);face_(XS)}
  else{BR.visible=true;BR.position.copy(hp(-.72,.42,.5));BR.material.color.set(0xd8f0ff);BR.scale.setScalar(2.6*Math.exp(-b*3)+.3);BR.material.opacity=cl(1.2-b*1.3);arco.forEach((q,j)=>{const r=(b-j*.16)*1.05;if(r<=0||r>1.5)return;q.visible=true;q.position.copy(hp(-.72,.42,.55));q.scale.setScalar(Math.max(.01,r));q.material.opacity=.95*(1-r/1.5)});FA.visible=true;for(let j=0;j<60;j++){const an=j*2.4,rr=(1-Math.exp(-b*2.2))*(.35+1.0*h2(j,3)),qx=-.72+Math.cos(an)*rr,qy=.42+Math.sin(an)*rr,o_=Math.hypot(qx,qy)<1.02?1:0;const s_=(.014+.02*h2(j,5))*o_*cl(1.5-b*.7);const Q=hp(qx,qy,.6);sety(FA,j,Q.x,Q.y,Q.z,s_,s_,s_)}FA.instanceMatrix.needsUpdate=true}}
 if(k=='sol'){const T1=du-1.28,q=ss(.0,T1,a);if(a<T1){neb(0,0,.98,.35*q,t,.14,0);MN_.scale.setScalar(1);const d=mix(.62,.17,Math.pow(ss(.25,T1-.12,a),1.4));AH.forEach((m,j)=>{m.visible=true;const an=j*1.5708+.785+t*.9*(1+q);m.position.copy(hp(Math.cos(an)*d,Math.sin(an)*d,.72));m.scale.setScalar(.17*pop(a-.1));m.rotation.set(0,.1*Math.sin(t*3+j),.1*Math.sin(t*20)*q)});AS_.forEach((m,j)=>{m.visible=a>.35;const an=j*1.5708,r=mix(.98,.62,q)+.05*Math.sin(t*9);m.position.copy(hp(Math.cos(an)*r,Math.sin(an)*r,.78));m.rotation.z=an+Math.PI})}
  else{const b=a-T1;neb(0,0,1.05,1,t,.13);SO.visible=true;SO.position.copy(hp(0,0,.5));SO.scale.setScalar(mix(.12,.44,pop(b*1.1)));SO.rotation.set(0,.2*Math.sin(t*2),0);BR.visible=b<.6;BR.position.copy(hp(0,0,.9));BR.material.color.set(0xfff0c0);BR.scale.setScalar(3.2);BR.material.opacity=cl(1-b*2.2);anel.forEach((m,j)=>{const r=(b-j*.12)*1.7;if(r<=0||r>1.05)return;m.visible=true;m.position.copy(hp(0,0,.6));m.scale.setScalar(r);m.material.opacity=1-r/1.05});if(b<.75){AHe.visible=true;AHe.position.copy(hp(.0,.0,.98)).add(V(0,.62*ss(0,.35,b),0));AHe.scale.setScalar(.19*pop(b+.1)*(1-ss(.55,.75,b)));AHe.rotation.set(0,0,0)}}}
 if(k=='planeta'){const q=ss(.3,du-.6,a);neb(0,0,1.02,1,t,.13*(1-.96*q));SO.visible=true;SO.position.copy(hp(0,0,.42));SO.scale.setScalar(.25);SO.rotation.set(0,.2*Math.sin(t*2),0);PL.forEach((m,j)=>{const r=.36+.09*j,an=j*2.3+t*(1.5-.14*j),z=Math.sin(an)*r,R_=[.045,.062,.07,.052,.125,.11,.085,.085][j]*(.15+.85*ss(.15+j*.05,.95,q))*(1+.12*Math.sin(t*16+j)*(1-q));m.visible=true;m.position.copy(hp(Math.cos(an)*r,z*.42,.42+z*.35));m.scale.setScalar(R_);if(j==5){anS.visible=true;anS.position.copy(m.position);anS.scale.setScalar(R_);anS.rotation.set(-1.15,.2,0)}})}
 if(k=='sobra'){const c=HA(1).add(HA(3)).multiplyScalar(.5).add(V(0,.2,.06));terra(c.x,c.y,c.z,.3*(1+.03*Math.sin(t*9)),t*.7);AT.visible=false;for(let j=0;j<6;j++){const m=PL[j];m.visible=true;const an=j*1.047+t*1.3,r=.44+.03*Math.sin(t*3+j);m.position.set(c.x+Math.cos(an)*r,c.y+Math.sin(an)*r*.5,c.z+.12*Math.sin(an));m.material=RKm;m.scale.set(.035,.028,.032)}}else PL.forEach((m,j)=>m.material=PLm[j]);
 if(k=='tres'){const T3=2.55;HM.visible=true;const pick=[7,41,68];for(let j=0;j<100;j++){const[xx,yy]=hmP(j),kk=pop(a-.1-j*.012),pi=pick.indexOf(j),sh=a>T3+.1?(pi>=0?0:1-.28*ss(T3,T3+1,a)):1;const Q=hp(xx,yy,.2);const r=.068*kk*sh*(j==83?0:1)*(1+.08*Math.sin(t*4+j));puD_.position.copy(Q);puD_.scale.setScalar(r+1e-5);puD_.rotation.set(t*.5+j,j,0);puD_.updateMatrix();HM.setMatrixAt(j,puD_.matrix)}HM.instanceMatrix.needsUpdate=true;
  {const[xx,yy]=hmP(83);duck.visible=a>1.1;const Q=hp(xx,yy-.05,.22);duck.position.copy(Q);duck.scale.setScalar(.3*pop(a-1.1)+.001);duck.rotation.set(0,-.4,.08*Math.sin(t*3))}
  pick.forEach((j,m)=>{const b=a-T3-m*.38;if(b<=0)return;const[xx,yy]=hmP(j);const q=ES3[m];q.visible=true;q.position.copy(hp(xx,yy,.4));q.scale.setScalar(.15*pop(b)*(1+.08*Math.sin(t*8+m)));q.rotation.set(0,.5*Math.sin(t*2.4+m),0)})}
 if(k=='grao'){const T1=2.55,v=ss(T1,T1+.5,a);CB.visible=true;CB.position.copy(hp(mix(0,-.42,v),mix(.0,.08,v),.55));CB.scale.setScalar(mix(1.0,.62,v)*pop(a-.35)+.001);CB.rotation.set(.35,t*.5,0);if(a>T1+.55){GZ.visible=true;const b=a-T1-.55;GZ.position.copy(hp(.55,.04,.5));GZ.scale.setScalar(.085*pop(b));GZ.rotation.set(t,t*.7,0);BR.visible=true;BR.position.copy(hp(.55,.04,.4));BR.material.color.set(0xffd880);BR.scale.setScalar(.75*pop(b));BR.material.opacity=.6}}
 if(k=='ossos'){const TO=1.05,kk=pop(a-TO)*(1),T2=2.75;if(kk>0){const J=(v)=>Z.localToWorld(V(v[0],v[1],v[2])),pu_=1+.08*Math.sin(t*7);
   [[ [-.34,1.03,0],p[0]],[p[0],p[1]],[[.34,1.03,0],p[2]],[p[2],p[3]]].forEach(([A,B],j)=>{const a_=J(A),b_=J(B);osso(OS[j],a_.clone().lerp(b_,.16),b_.clone().lerp(a_,.2),.04,kk*pu_)});for(const j of[0,1]){const q=j?1:-1;osso(OS[4+j],J([q*.18,.5,.1]),J([q*.21,.2,.12]),.045,kk*pu_)}
   COL.forEach(c=>{c.visible=true;link(c,J([0,.56,.4]),J([0,1.12,.4]),c.userData.r*kk)});CT_.forEach((R2,j)=>R2.forEach(q=>{q.visible=true;q.position.copy(J([0,1.05-j*.13,.4]));const w=[.2,.24,.24,.19][j]*kk;q.scale.set(w,w*.42,w*.3);q.rotation.set(0,0,-.157)}))}
  /* poeirinha dourada de estrela antiga entra nos ossos */
  if(a>T2-.9){FA.visible=true;const SX=V(-.62,2.72,-.2);for(let j=0;j<60;j++){const v=(h2(j,1)+t*.75)%1,B=Z.localToWorld(V((h2(j,2)-.5)*1.1,.5+.8*h2(j,4),.45)),Q=SX.clone().lerp(B,v*v*(3-2*v));Q.y+=.35*Math.sin(v*3.14);const s_=.026*Math.sin(v*3.14)*ss(T2-.9,T2-.2,a)*(.6+.6*h2(j,5));sety(FA,j,Q.x,Q.y,mix(-.75,.62,ss(.8,.97,v)),s_,s_,s_)}FA.instanceMatrix.needsUpdate=true}
  if(a>T2-1.1){XS.visible=true;XS.position.set(-.62,2.72,-.2);XS.scale.setScalar(.27*pop(a-T2+1.1)*(1+.04*Math.sin(t*8)))}}
 cam.up.set(0,1,0);po.x+=Math.sin(t*61)*shk+Math.sin(t*.9)*.03;po.y+=Math.cos(t*53)*shk+Math.sin(t*.7)*.02;cam.position.copy(po);cam.lookAt(lo);cam.updateMatrixWorld();sky.position.copy(cam.position);
 const dz=cover?.25:ss(0,11,t)*(1-raro*.75);U.a.value.set(cc(0x4ab4f8,0xc99a70,dz));U.b.value.set(cc(0xdff4ff,0xe8c8a0,dz));U.s.value=0;U.n.value=0;U.t.value=t;U.be.value=0;
 key.color.set(cc(0xfff4dc,0xffe0b0,dz));key.intensity=mix(3.1,2.6,dz);key.position.set(-1.6,6.2,5.8);key.target.position.set(0,1.2,0);hemi.color.set(cc(0xf4faff,0xffe8cc,dz));hemi.groundColor.set(cc(0x9ac880,0xb08a60,dz));hemi.intensity=1.2;S.environmentIntensity=.38;S.fog=null;rim.color.set(0xbfd8ff);rim.intensity=1;nl.distance=3;
 if(N.visible){nl.intensity=.5;N.position.y+=Math.sin(t*2.3)*.04;N.lookAt(mix(N.position.x,cam.position.x,.8),cam.position.y,cam.position.z);N.rotateZ(Math.sin(t*1.9)*.07);nb.forEach((q,j)=>{const v=talkN?.02+env*.075*(.5+.5*Math.sin(t*31+j*1.7)):.012;q.scale.set(.02,v,.012)});const q=(t*.43)%1<.04?.15:1;ne.forEach(m=>m.scale.y=.045*q)}else nl.intensity=0;nl.position.set(0,0,.5);
 R.render(S,cam);o.drawImage(R.domElement,0,0,W,H);
 const vg=o.createRadialGradient(W/2,H*.45,H*.3,W/2,H*.5,H*.72);vg.addColorStop(0,'rgba(5,3,25,0)');vg.addColorStop(1,'rgba(5,3,25,.18)');o.fillStyle=vg;o.fillRect(0,0,W,H);
 if(cover){txt(cover[0],W/2,265,`900 ${cover[2]||140}px Poppins`,'#fff',30);txt(cover[1],W/2,440,`900 ${cover[3]||150}px Poppins`,'#ffd23d',32);return}
 if(t<3.4)qbox(t,t<.3?mix(.92,1,ss(0,.3,t)):1-ss(3.2,3.4,t)*.999);
 const op=(kk,sel)=>{if(kk<=0)return;o.save();o.translate(0,35);opc('GUARDA','CADEIRA',kk,sel,'#1a8a6a','#e0701a');o.restore()};
 const pl_=(s_,X_,Y_,kk,c_,fs)=>{if(kk<=0)return;o.save();o.translate(X_-W/2,0);pill(s_,Y_,kk,c_,fs);o.restore()};
 if(k=='idade')pill('4,6 BILHÕES DE ANOS',215,pop(a-.75),'#6a3ad8',68);
 if(k=='escolha'){const h=a>du-1.35;op(pop(a-1.15),h?1:-1);if(a>.15)txt('ROUPA LIMPA:',W/2,205,'900 60px Poppins','#fff',16)}
 if(k=='guarda'){op(1,0);txt('ROUPA LIMPA:',W/2,205,'900 60px Poppins','#fff',16)}
 if(k=='empurrao')pill('TALVEZ',165,pop(a-.15),'#6a3ad8',62);
 if(k=='sol'){const T1=du-1.28;if(a<T1)pill('HIDROGÊNIO',165,pop(a-1.5),'#e0384e',62);else pill('NASCEU O SOL!',165,pop(a-T1),'#e08a10',66)}
 if(k=='tres'){if(a<2.55)pill('GALÁXIA NGC 300',165,pop(a-1.0),'#2a5ac8',56);else pill('SÓ 2 OU 3 EM CADA 100',165,pop(a-2.6),'#d8402a',60)}
 if(k=='grao'){const T1=2.55;if(a<TRa-st[i]){if(a<T1)pill('1 KM DE CADA LADO',165,pop(a-.7),'#1a7ab8',58);else pill('1 GRÃOZINHO DE AREIA',165,pop(a-T1-.6),'#c87a10',58);if(a>T1+.6)big('=',760,pop(a-T1-.6),'#fff',110,W/2+30)}}
 if(k=='ossos')pill('MAIS VELHAS QUE O SOL',215,pop(a-3.0),'#2a5ac8',62);
 if(k=='fim'){const f0=FFc-st[i];if(a>.35&&a<f0-.06)pill('SEGUE O ZÉ',250,pop(a-.4)*(1+.03*Math.sin(t*7)),'#ff3d5a',78);if(a>=f0)op(pop(a-f0),1)}
 captions(i,t)};
const mix_=(A,B,k)=>A.clone().lerp(B,k);
const COL_=[0,1,2].map(j=>cy(bas([0x9ad8f0,0x9ad8f0,0xff5a5a][j]),S)),MV=[0xffffff,0xffd23d,0xff7aa8].map(c=>rb(bas(c),.17,.24,.03,.02,0,0,0,S));
const PLm=PL.map(m=>m.material),RKm=M(0xb98a62,.95,{flatShading:true});
window.shots=st;draw(0);window.ready=true;
