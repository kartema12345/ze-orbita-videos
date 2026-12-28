/* V36: e se a Terra tivesse duas Luas */
/* a mao direita fica sempre no cabo do remo nas cenas do barco */
const rE=[.64,.88,.2],rH=[.76,1.04,.5];
Object.assign(P,{seg:[[-.62,.84,.2],[-.62,.66,.46],rE,rH,0,0],alto:[[-.7,1.12,.1],[-.9,1.6,.22],rE,rH,0,0],ombro:[[-.62,.82,.12],[-.92,1.04,.34],rE,rH,0,0],cab:[[-.72,1.12,.2],[-.6,1.5,.42],rE,rH,0,0],apL:[[-.66,1.05,.08],[-.84,1.5,.16],rE,rH,1,0],voce:[[-.56,.9,.34],[-.36,1.0,.72],rE,rH,2,0],tchau:[[-.68,1.2,.05],[-.86,1.72,.12],rE,rH,0,0]});
const tela=(x,y,d)=>{const q=V(x/W*2-1,1-y/H*2,.5).unproject(cam).sub(cam.position).normalize();const f=cam.getWorldDirection(V(0,0,0));return cam.position.clone().addScaledVector(q,d/q.dot(f))};
const pxr=(px,d)=>px/(H/2)*d*Math.tan(16*Math.PI/180);
/* Luas com fase propria; de dia o lado escuro deixa ver o ceu */
const CRT=[...Array(26)].map((_,i)=>{const a=h2(i,1)*6.283,b=Math.acos(2*h2(i,2)-1);return[Math.sin(b)*Math.cos(a),Math.cos(b),Math.sin(b)*Math.sin(a),.07+.17*h2(i,3)**2]});
const luT=ptex((x,y,z)=>{const m=fb(x*1.5+5,y*1.5+2,z*1.5+8,4);let k=lm([238,238,240],[150,154,172],(m-.46)*6);for(const[a,b,c,s]of CRT){const d=Math.hypot(x-a,y-b,z-c)/s;if(d<1.2)k=d<.85?lm(k,[150,152,168],.5):lm(k,[255,255,255],.7*(1-(d-.85)/.35))}return k},768,384);
const mkL=()=>{const g=new T.Group();S.add(g);const u={m:{value:luT},ld:{value:V(-1,.15,.2).normalize()},dy:{value:0},br:{value:1}};const q=new T.Mesh(new T.SphereGeometry(1,56,40),new T.ShaderMaterial({transparent:true,uniforms:u,vertexShader:'varying vec2 u;varying vec3 n;void main(){u=uv;n=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`uniform sampler2D m;uniform vec3 ld;uniform float dy,br;varying vec2 u;varying vec3 n;void main(){float l=smoothstep(-.06,.3,dot(normalize(n),ld));vec3 c=texture2D(m,u).rgb;gl_FragColor=vec4(c*mix(mix(.09,1.,dy),1.12,l)*br,mix(1.,.06+.94*l,dy));
#include <colorspace_fragment>
}`}));g.add(q);const f=face(g,1,0x3a1a30);const h=glow(0xc4d4ff,5,S,0,0,0,.5);h.material.fog=false;return{g,q,u,f,h}};
const LA=mkL(),LB=mkL(); /* LA: a nossa. LB: a gemea */
/* porto: lama, casas, peixaria, estacas */
const Po=mk('porto');const mud=gnd(Po,0x9a7450,.32,0,31);mud.material.roughness=.5;
const MRa=M(0x6d4a30,.35);[[-1.7,-.9,.5],[1.9,-.2,.6],[-3.2,-4,1.2],[3.4,-3.6,1.1],[.6,1.5,.5]].forEach(([x,z,s])=>{const q=el(MRa,x,.015,z,s,.045,s*.42,Po);q.castShadow=false});
const BL_=(()=>{const g=new T.Group();g.position.set(.25,0,-2.95);Po.add(g);rb(M(0x2fb6c4,.7),3.5,2.0,2.3,.05,0,1.0,0,g);rb(M(0xd8482e,.7),3.75,.2,2.5,.06,0,2.1,0,g);for(let i=0;i<10;i++)rb(M(i%2?0xb8381f:0xe45a3a,.75),.36,.05,2.5,.02,-1.69+i*.375,2.2,0,g);plate('PEIXARIA','#ffffff',1.7,g,-.13,1.72,1.17,700,170,118,'#d8482e');for(const x of[-1.15])rb(bas(0xffe9a0),.5,.55,.03,.02,x,1.3,1.16,g);rb(M(0x7a4a2a,.8),.62,1.2,.05,.02,.7,.62,1.16,g);const fs=el(M(0xff9a3a,.5),-1.15,1.33,1.19,.17,.09,.03,g);const c=new T.Mesh(new T.ConeGeometry(.08,.14,4),fs.material);c.rotation.z=-Math.PI/2;c.position.set(-1.36,1.33,1.19);g.add(c);return g})();
const winM=bas(0xffffff);{const cs=[0xf2c14e,0xe87a5a,0x7ab87a,0xf4efe2,0x6a9ad8,0xd87aa0];for(let i=0;i<13;i++){const s=i%2?1:-1,x=s*(2.7+.9*((i/2)|0)*.9+h2(i,1)*.5)-(i%2?0:1.5),z=-6.5-h2(i,2)*7-((i/2)|0)*.7,h=2.6+2.0*h2(i,3),w=1.5+.5*h2(i,4);rb(M(cs[i%6],.8),w,h,1.5,.04,x,h/2,z,Po);const r=new T.Mesh(new T.ConeGeometry(w*.86,.8,4),M(0xb0482e,.8));r.rotation.y=Math.PI/4;r.position.set(x,h+.4,z);r.castShadow=true;Po.add(r);for(const a of[-.3,.3])rb(winM,.3,.42,.03,.01,x+a,h-.65,z+.76,Po)}
 for(const[x,z,h]of[[-1.95,-1.5,1.7],[2.15,-1.3,3.1]]){const c=cy(wood,Po);link(c,V(x,-.2,z),V(x,h,z),.085);const w=cy(whi,Po);link(w,V(x,h-.35,z),V(x,h-.1,z),.09)}
 const b=el(redM,1.35,.17,-.75,.21,.21,.21,Po);b.userData.b=1;Po.userData.boia=b;const w=new T.Mesh(new T.TorusGeometry(.205,.03,8,30),whi);w.rotation.x=1.4;b.add(w);w.scale.setScalar(4.9);w.material=whi}
/* mar */
const AG=new T.Mesh((()=>{const g=new T.PlaneGeometry(80,60,200,160);g.rotateX(-Math.PI/2);g.translate(0,0,-22);return g})(),agM);AG.renderOrder=3;S.add(AG);
/* barquinho e remo */
const BA=new T.Group();S.add(BA);{const hu=(m,k)=>{const q=new T.Mesh(new T.SphereGeometry(1,48,20,0,6.2832,Math.PI/2,Math.PI/2),m);q.scale.set(1.12*k,.58*k,.7*k);q.castShadow=q.receiveShadow=true;BA.add(q)};hu(M(0xffc21f,.5,{side:2}),1);hu(M(0x9a5a2a,.9,{side:2}),.93);const r=new T.Mesh(new T.TorusGeometry(1,.055,10,60),whi);r.rotation.x=Math.PI/2;r.scale.set(1.12,.7,1);r.castShadow=true;BA.add(r);const f=new T.Mesh(new T.TorusGeometry(1,.035,10,60),redM);f.rotation.x=Math.PI/2;f.scale.set(1.09,.68,1);f.position.y=-.16;BA.add(f)}
const RE=new T.Group();S.add(RE);{link(cy(wood,RE),V(0,-.95,0),V(0,.2,0),.035);const p=rb(M(0xff3d5a,.5),.24,.5,.05,.022,0,-1.12,0,RE);rb(whi,.245,.09,.055,.02,0,-.98,0,RE)}
/* peixe */
const PX=new T.Group();S.add(PX);{const m=M(0xff8a2a,.4);el(m,0,0,0,.2,.12,.08,PX);const c=new T.Mesh(new T.ConeGeometry(.11,.18,4),m);c.rotation.z=-Math.PI/2;c.position.x=-.25;c.scale.z=.4;PX.add(c);for(const s of[-1,1]){el(ew,.1,.03,s*.065,.035,.035,.02,PX);el(pu,.115,.03,s*.08,.018,.018,.012,PX)}}
const GO=new T.InstancedMesh(new T.SphereGeometry(1,10,8),M(0xd4f4ff,.1,{emissive:0x4ab4e0,emissiveIntensity:.5}),70);GO.frustumCulled=false;S.add(GO);
/* espaco: trilhas, mare, setas */
const Es=mk('esp');const orb_=(r,c)=>{const p=[];for(let i=0;i<=120;i++){const a=i/120*6.2832;p.push(V(...oP(r,a)))}const q=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(p),160,.014,6),bas(c,{transparent:true,opacity:.6}));S.add(q);return q};
function oP(r,a){return[r*Math.cos(a),1.15+r*Math.sin(a)*.8,-r*Math.sin(a)*.6]}
const O1=orb_(1.72,0xc8d0ff),O2=orb_(.86,0xffd23d);
const TD=new T.Mesh(SG,new T.MeshBasicMaterial({color:0x3ab8ff,transparent:true,opacity:.42,depthWrite:false}));S.add(TD);TD.renderOrder=4;
const seta=(c)=>{const g=new T.Group();S.add(g);const m=bas(c),a=new T.Mesh(CG,m),b=new T.Mesh(new T.ConeGeometry(1,1,24),m);g.add(a,b);g.userData.set=(A,d,l,r)=>{const D_=d.clone().normalize(),B=A.clone().addScaledVector(D_,l);link(a,A,B,r);b.position.copy(B).addScaledVector(D_,r*1.3);b.scale.set(r*2.3,r*3.2,r*2.3);b.quaternion.setFromUnitVectors(UP,D_)};return g};
const S1=seta(0xc8d0ff),S8=seta(0xffd23d);
const DEF={
abre:{s:'porto',c:[0,.75,9.1,0,.72],d:[.03,.72,8.9,0,.72],p:'alto',x:'shock'},
seco:{s:'porto',c:[.03,.72,8.9,0,.72],d:[0,.75,8.3,0,.74],p:'alto',x:'worry',N:[-1.08,1.42,.1,.46]},
tomba:{s:'porto',c:[-.05,.8,7.9,-.05,.8],d:[-.05,.78,7.5,-.08,.8],p:'seg',x:'shock'},
volta:{s:'porto',c:[0,.9,8.6,0,.75],d:[0,.95,8.9,0,.75],p:'seg',x:'worry',N:[-1.1,1.45,.1,.46]},
sobe:{s:'porto',c:[0,1.0,8.8,0,.72],d:[0,1.05,9.0,0,.7],p:'alto',x:'shock'},
telha:{s:'porto',c:[0,1.1,9.2,0,.62],d:[0,1.05,8.8,0,.62],p:'alto',x:'shock'},
escolha:{s:'porto',c:[0,1.0,8.2,0,.86],d:[0,1.0,7.9,0,.88],p:'voce',x:'worry'},
atras:{s:'porto',c:[0,1.0,7.6,0,.95],d:[0,1.0,7.3,0,.96],p:'ombro',x:'happy'},
cedo:{s:'porto',c:[0,1.0,8.4,-.05,.9],d:[0,1.0,8.1,-.05,.92],p:'ombro',x:'angry',N:[-1.0,1.5,.25,.5]},
gemea:{s:'porto',c:[0,.6,8.6,0,1.0],d:[0,.55,8.3,0,1.05],p:'cab',x:'shock'},
supo:{s:'esp',c:[0,.5,12.6,0,.5,0],d:[0,.5,12.3,0,.5,0],N:[-1.25,-.35,1,.62]},
larga:{s:'porto',c:[0,.6,8.8,0,1.1],d:[0,.55,8.6,0,1.15],p:'cab',x:'worry'},
oito:{s:'esp',c:[0,.5,12.6,0,.5,0],d:[0,.5,12.3,0,.5,0],N:[-1.2,-.8,1,.58]},
peixe:{s:'porto',c:[0,1.0,8.8,-.06,.72],d:[0,1.0,8.5,-.06,.74],p:'alto',x:'shock'},
dez:{s:'esp',c:[0,.5,12.6,0,.5,0],d:[.2,.6,12.4,0,.5,0],N:[1.15,-.85,1,.58]},
cinco:{s:'porto',c:[0,.6,9.0,0,1.05],d:[0,.6,8.7,0,1.08],p:'cab',x:'happy',N:[-1.02,1.35,.2,.48]},
dormir:{s:'porto',c:[0,1.0,7.7,0,.92],d:[0,1.0,7.3,0,.95],p:'ombro',x:'sleep'},
testes:{s:'esp',c:[0,.5,12.6,0,.5,0],d:[-.2,.6,12.4,0,.5,0],N:[-1.15,-.85,1,.58]},
fuga:{s:'esp',c:[0,.5,12.6,0,.5,0],d:[0,.5,12.5,0,.5,0]},
tchau:{s:'porto',c:[0,.7,8.7,0,1.0],d:[0,.65,8.4,0,1.02],p:'tchau',x:'shock'},
tarde:{s:'porto',c:[0,.8,8.4,-.05,.98],d:[0,.8,8.1,-.05,.98],p:'cab',x:'worry',N:[-1.02,1.5,.2,.5]},
fim:{s:'porto',c:[0,1.0,8.0,0,.9],d:[0,1.0,7.6,0,.92],p:'voce',x:'happy'}};
const SH=L.map(l=>({k:l.k,...DEF[l.k]}));
const st=L.map((l,i)=>i?l.t-.12:0);st.push(D.frames/D.fps);const at=k=>st[L.findIndex(l=>l.k==k)],fe=k=>st[L.findIndex(l=>l.k==k)+1];
/* tudo que e agua, barco e hora do dia vem do tempo total */
const T0=at('volta')+.25,T1=at('telha')-.1,TL=at('telha')+.62,TN=at('escolha')-.8,TF_=at('fuga');
const agua=t=>t<T0?-.35:t<T1?mix(-.35,2.72,ss(T0,T1+.25,t)):mix(mix(-.35,2.72,ss(T0,T1+.25,t)),1.35,ss(TL,TL+16,t)*.45+.55*ss(TL-.35,TL+.75,t));
const RT=2.81;
const barco=t=>{const wy=agua(t),v=ss(TL-.75,TL-.05,t),fl=wy+.2+.06*Math.sin(t*4);let y=Math.max(.56,fl);const z=-2.75*v,x=.12*v;if(t>TL-.1)y=Math.max(RT,mix(y,RT,ss(TL-.1,TL+.08,t)));y+=t>TL?.1*Math.abs(Math.sin((t-TL)*11))*Math.exp(-(t-TL)*5):0;
 const seco=mix(.12,.62,ss(-.3,T0+.1,t))+.035*Math.sin(t*7)*ss(0,.3,t),boi=.09*Math.sin(t*4.4)+.05*Math.sin(t*7.1),lev=ss(T0+.35,T0+1.3,t);let r=mix(seco,boi,lev);if(t>TL-.1)r=mix(r,-.17,ss(TL-.1,TL+.12,t))+.1*Math.sin((t-TL)*13)*Math.exp(-(Math.max(0,t-TL))*3.5)*(t>TL?1:0);return{x,y,z,r,wy}};
const YB=.95,EX=V(Math.cos(YB),0,-Math.sin(YB)),qr=new T.Quaternion(),qy=new T.Quaternion(),q2=new T.Quaternion();
const lerpC=(A,B,k)=>new T.Color(A).lerp(new T.Color(B),k);
window.draw=(f,cover)=>{const t=f/D.fps;let i=0;while(i<SH.length-1&&t>=st[i+1])i++;const s=SH[i],a=t-st[i],du=st[i+1]-st[i];
 const u=cl(a/du),k=s.k,sc=s.s,env=(D.env[f]||0)*.6+(D.env[f+1]||0)*.4,e=u*(1.6-.6*u),is=(...l)=>l.includes(k);
 for(const n in sets)sets[n].visible=n==sc;const wz=L[i].w!='n',on=t>=L[i].t-.03&&t<L[i].t+L[i].d,talkZ=wz&&on,talkN=!wz&&on;
 for(const q of[...FL_,...FM,duck,EA,AT,PT,IS,LAN,AG,BA,RE,PX,GO,LA.g,LB.g,LA.h,LB.h,LA.f,LB.f,O1,O2,TD,S1,S8])q.visible=false;FOG.intensity=0;scf.visible=false;HG.visible=true;lamp.intensity=.5;
 const po_=sc=='porto',B=barco(t),dk=ss(TN-.6,TN+2.6,t);
 Z.visible=po_;N.visible=!!s.N&&!cover;if(N.visible){N.position.set(...s.N.slice(0,3));if(po_)N.position.add(V(B.x,B.y,B.z));N.scale.setScalar(s.N[3])}
 Z.scale.setScalar(1);let x=E_[s.x||'flat'],p=P[s.p||'idle'],shk=0,lk=[0,.05];
 if(po_){
  AG.visible=B.wy>-.3;AG.position.set(0,B.wy,0);AG.scale.y=.5;agM.uniforms.t.value=t*(1);agM.uniforms.rx.value=3;agM.uniforms.bh.value=0;agM.uniforms.c1.value.copy(lerpC(0x24b8cc,0x1c4a8a,dk));agM.uniforms.c2.value.copy(lerpC(0x1476c4,0x10265c,dk));agM.uniforms.rf.value.copy(lerpC(0xffffff,0x9ab4ec,dk));agM.uniforms.fo.value=1-.75*dk;
  winM.color.copy(lerpC(0x5a7a94,0xffd870,dk));const bo=Po.userData.boia;bo.position.set(1.62,Math.max(.17,B.wy+.05+.05*Math.sin(t*3)),-.55);bo.rotation.z=B.wy>.1?.2*Math.sin(t*2.6):.5;
  qr.setFromAxisAngle(EX,-B.r);qy.setFromAxisAngle(UP,YB);BA.visible=true;BA.position.set(B.x,B.y,B.z);BA.quaternion.copy(qr).multiply(qy);
  q2.setFromAxisAngle(EX,-B.r*.62);Z.quaternion.copy(q2);Z.position.copy(V(0,-.47,0).applyQuaternion(qr)).add(BA.position);if(t<T0)Z.position.x+=.1;
  if(k=='abre'){lk=[.55*Math.sin(t*4.5),-.1];shk=.004}if(k=='seco')lk=[.5,.7];if(k=='tomba'){lk=[.3,-.6];shk=.006}
  if(k=='volta')lk=[-.7,.4];if(k=='sobe'){lk=[.4*Math.sin(t*6),-.5]}if(k=='telha'){lk=a<.62?[.2,-.6]:[.1,-.7];shk=t>TL&&t<TL+.35?.03:0;x=t<TL+.8?E_.shock:E_.worry}
  if(k=='escolha')lk=a<.9?[-.2,-.5]:[0,.05];if(k=='atras')lk=[0,0];if(k=='cedo')lk=[-.8,.15];
  if(k=='gemea'||k=='larga')lk=[.25+.3*Math.sin(t*2.4),.95];if(k=='peixe')lk=a<.5?[0,.1]:[-.65,-.5];if(k=='cinco')lk=[.35*Math.sin(t*1.6),.95];if(k=='dormir'){lk=[-.1,-.1];x=a<1.1?E_.shock:E_.sleep}
  if(k=='tchau'){lk=[-.45,.95];const w=.2*Math.sin(t*13);p=p.map((v,j)=>j==1?[v[0]+w,v[1],v[2]]:v)}if(k=='tarde')lk=a<du*.5?[-.4,.9]:[-.7,.1];
  if(k=='fim'){lk=a<du-1.75?[.1,-.45]:[0,.05];x=a<du-1.75?E_.worry:E_.happy}
  if(k=='peixe'){PX.visible=true;const v=cl((a-.35)/.75),A=V(B.x-1.75,B.wy-.2,B.z+.6),C=V(B.x-.6,B.y-.02,B.z+.78),b2=Math.max(0,a-1.1);PX.position.copy(A).lerp(C,v);PX.position.y+=1.25*Math.sin(v*3.14)+(b2>0?.16*Math.abs(Math.sin(b2*9)):0);PX.rotation.set(0,0,v<1?mix(1.1,-1.0,v):.5*Math.sin(b2*18));PX.scale.setScalar(1.25);
   duck.visible=true;duck.position.set(1.12,B.wy+.0+.04*Math.sin(t*3),-.9);duck.rotation.set(0,2.7,.1*Math.sin(t*4));duck.scale.setScalar(.85)}
  /* respingos: a agua chegando e a batida no telhado */
  const g1=t>T0+.2&&t<TL?1:0,g2=t>TL&&t<TL+.8;if(g1||g2||(k=='peixe'&&a<.9)){GO.visible=true;for(let j=0;j<70;j++){let v,X,Y,Z_,r;if(g2){v=(t-TL)/.8;const an=h2(j,1)*6.28,R_=1.0+1.1*v*h2(j,2);X=B.x+Math.cos(an)*R_;Z_=B.z+Math.abs(Math.sin(an))*R_*.8;Y=RT-.5+1.6*v*h2(j,3)-2*v*v;r=(.03+.04*h2(j,4))*(1-v)}else if(g1){v=(h2(j,1)+t*1.3)%1;const s_=j%2?1:-1;X=B.x+s_*(.95+.6*h2(j,2)*v+.2*h2(j,5));Z_=B.z+.2-1.0*h2(j,3);Y=B.wy+.7*v*(1-v)*2*h2(j,4);r=(.02+.035*h2(j,6))*(1-v)}else{v=cl(a/.9);X=B.x-1.75+(h2(j,1)-.5)*.6*v;Z_=B.z+.6;Y=B.wy+1.2*v*(1-v)*h2(j,2)*2;r=j<24?.03*(1-v):0}sety(GO,j,X,Y,Z_,r,r,r)}GO.instanceMatrix.needsUpdate=true}
 }
 if(cover){p=P.alto;x=E_.shock;lk=[.2,0]}
 const cp=s.c.map((v,j)=>mix(v,s.d[j],e)),po=V(cp[0],cp[1],cp[2]),lo=V(cp[3],cp[4],cp[5]||0);if(po_){po.sub(lo).multiplyScalar(1.07).add(lo);po.y-=.2;lo.y-=.2;po.add(V(B.x,B.y,B.z));lo.add(V(B.x,B.y,B.z))}if(cover){po.set(0,1.5,8.3);lo.set(0,1.45,0)}if(i&&!is('seco','sobe'))po.lerp(lo,.08*Math.exp(-a*7));
 po.x+=Math.sin(t*61)*shk+Math.sin(t*.9)*.03;po.y+=Math.cos(t*53)*shk+Math.sin(t*.7)*.02;cam.position.copy(po);cam.up.set(0,1,0);cam.lookAt(lo);cam.updateMatrixWorld();sky.position.copy(cam.position);
 /* Luas no ceu do porto, em pontos certos da tela */
 const poe=(Q_,X,Y,r,o_=1,lx=-1,lz=.2)=>{if(r<=0)return;Q_.g.visible=true;const d=60;Q_.g.position.copy(tela(X,Y,d));Q_.g.scale.setScalar(pxr(r,d));Q_.g.lookAt(cam.position);Q_.q.rotation.y=2.4;Q_.u.ld.value.set(lx,.18,lz).normalize();Q_.u.dy.value=1-dk;Q_.u.br.value=1.02;Q_.h.visible=dk>.2;Q_.h.position.copy(tela(X,Y,d+3));Q_.h.scale.setScalar(pxr(r,d+3)*5.2);Q_.h.material.opacity=.42*dk*o_};
 if(po_){const n=dk,ch=k=='cinco'?ss(.1,1.0,a):is('dormir','peixe')?(k=='dormir'?1:0):0,lz=mix(.2,2.6,ch),lx=mix(-1,-.35,ch);
  const pg={abre:[912,462,122],seco:[912,462,122],tomba:[912,462,122],volta:[912,462,122],sobe:[912,462,122],telha:[912,462,122],escolha:[925,470,90],atras:[925,465,90],cedo:[925,465,90],gemea:[830,400,145],larga:[800,405,160],peixe:[890,430,105],cinco:[800,425,140],dormir:[915,440,100],tchau:[830,430,140],tarde:[840,430,135],fim:[920,470,90]}[k];
  const pa={abre:[170,450,61],seco:[170,450,61],tomba:[170,450,61],volta:[170,450,61],sobe:[170,450,61],telha:[170,450,61],escolha:[160,455,45],atras:[160,450,45],cedo:[165,425,45],gemea:[330,370,72],larga:[260,440,80],peixe:[190,440,52],cinco:[300,400,70],dormir:[165,440,50]}[k];
  if(cover){pg.splice(0,3,905,560,125);pa.splice(0,3,150,570,62)}poe(LB,...pg,1,lx,lz);if(pa)poe(LA,...pa,.8,lx,lz);
  if(k=='tchau'){const v=ss(0,1,u);poe(LA,mix(300,70,v),mix(400,220,v),mix(75,22,v),.8)}if(k=='tarde'){const v=ss(0,.6,u);poe(LA,mix(70,40,v),mix(220,150,v),mix(22,0,v),.5)}
  const sus=is('cedo','gemea','larga')?0:0}
 if(!po_){const pos=(Q_,v,r,o_=.35,fc=true)=>{Q_.g.visible=true;Q_.g.position.copy(v);Q_.g.scale.setScalar(r);Q_.g.rotation.set(0,0,0);Q_.q.rotation.y=2.4;Q_.u.ld.value.set(-.5,.45,1).normalize();Q_.u.dy.value=0;Q_.u.br.value=1;Q_.f.visible=fc;Q_.f.children[2].rotation.z=is('testes','fuga')?0:Math.PI;Q_.f.children[2].position.y=is('testes','fuga')?-.38:-.14;Q_.h.visible=true;Q_.h.position.copy(v).add(V(0,0,-.4));Q_.h.scale.setScalar(r*4.4);Q_.h.material.opacity=o_};
  if(k=='supo'){terra(0,-.62,0,.5,t*.5);const v=ss(du*.18,du*.32,a),w=ss(du*.5,du*.66,a);pos(LA,V(-.0-.42*v*(1-w),2.95,0),.3);if(v>0)pos(LB,V(mix(-0,.42,v)*(1-w),mix(2.95,1.165,w),.02),.3*mix(.6,1,v));LA.f.rotation.y=.4*v}
  if(k=='oito'){const g=ss(.3,1.3,a),dg=V(1.15,2.35,0),dl=V(-1.15,3.0,0),pe_=1+.03*Math.sin(t*5);terra(.1,-.05,0,.72,t*.5);TD.visible=true;TD.position.set(.1,-.05,0);const dr=dg.clone().sub(TD.position).normalize();TD.quaternion.setFromUnitVectors(UP,dr);TD.scale.set(.76,mix(.78,1.18,g)*pe_,.76);pos(LB,dg,.42);pos(LA,dl,.3);S1.visible=S8.visible=true;const dq=dl.clone().sub(TD.position).normalize();S1.userData.set(TD.position.clone().addScaledVector(dq,.95).add(V(0,0,.3)),dq,.22*pop(a-.5)+.01,.035);S8.userData.set(TD.position.clone().addScaledVector(dr,1.24).add(V(0,0,.3)),dr,.52*pop(a-1.0)*pe_+.01,.12);if(a<1)S8.visible=false;if(a<.5)S1.visible=false}
  if(is('dez','testes','fuga')){O1.visible=O2.visible=true;O1.material.opacity=O2.material.opacity=.6;terra(0,1.15,0,.3,t*.8);
   if(k=='dez'){const d=9.65*cl((a-.15)/(du*.62))+27.3*0+ (a>du*.62+.15?(a-du*.62-.15)*4:0);pos(LB,V(...oP(.86,.5+d/9.65*6.2832)),.2);pos(LA,V(...oP(1.72,2.2+d/27.3*6.2832)),.2)}
   if(k=='testes'){const w=ss(du*.35,du,a),n1=.17*w*Math.sin(t*5.1),n2=.13*w*Math.sin(t*6.3+1);O1.material.opacity=O2.material.opacity=.6-.42*w;pos(LB,V(...oP(.86+n2,1.6+t*1.9)),.2);pos(LA,V(...oP(1.72+n1,2.2+t*.75)),.2)}
   if(k=='fuga'){const h=du*.5;O1.material.opacity=O2.material.opacity=.18;if(a<h){const v=(a/h);pos(LB,V(...oP(.86,1+t*1.9)),.2);const q=V(...oP(1.72,2.6)).lerp(V(2.9,3.6,.5),v*v*.6+v*.4);pos(LA,q.setX(mix(-1.4,2.8,v)).setY(1.9+1.5*v),.24)}
    else{const v=cl((a-h)/(du*.26)),M_=V(.0,2.35,.3),w=a-h-du*.26;const q=v*v;pos(LA,V(mix(-1.8,-.27,q),mix(2.8,2.35,q),.3),.28);pos(LB,V(mix(1.8,.27,q),mix(1.9,2.35,q),.3),.28);if(w>0){const j=.03*Math.sin(t*50)*Math.exp(-w*5);LA.g.position.x+=j-.09*ss(0,.25,w);LB.g.position.x-=j-.09*ss(0,.25,w);GO.visible=false;PT.visible=true;for(let m=0;m<64;m++){const an=h2(m,1)*6.28,R_=(.2+1.1*h2(m,2))*ss(0,.6,w),r=.045*(1-cl(w/.8))*(.5+h2(m,3));sety(PT,m,M_.x+Math.cos(an)*R_,M_.y+Math.sin(an)*R_,.7,r,r,r)}PT.instanceMatrix.needsUpdate=true}}}}
 }
 const nt=lerpC(0x2a8ae0,0x0c1440,dk),nb_=lerpC(0xb4e0ff,0x3a4a94,dk),mid=1-Math.abs(dk*2-1);if(po_){U.a.value.copy(nt).lerp(new T.Color(0x6a58b0),mid*.6);U.b.value.copy(nb_).lerp(new T.Color(0xffb080),mid*.75);U.s.value=dk*.9;U.n.value=.1*dk}else{U.a.value.set(0x05041a);U.b.value.set(0x120c30);U.s.value=1;U.n.value=.5}U.t.value=t;U.be.value=0;
 const ex=is('cinco','dormir')?1:0,ne_=po_?dk:0;key.color.copy(po_?lerpC(0xfff0d0,0xb8ccff,dk):new T.Color(0xfff4e4));key.intensity=po_?mix(2.9,1.7,dk)+.7*(k=='cinco'?ss(.1,1,a):ex):2.8;key.position.set(-3.5,6.5,5.5).add(po_?V(B.x,B.y,B.z):V(0,0,0));key.target.position.set(0,1,0).add(po_?V(B.x,B.y-.5,B.z):V(0,0,0));hemi.color.copy(po_?lerpC(0xffffff,0x9ab0ff,dk):new T.Color(0xffffff));hemi.groundColor.set(po_?0x8a7a64:0x445);hemi.intensity=po_?mix(1.2,.95,dk)+.35*(k=='cinco'?ss(.1,1,a):ex):.8;S.environmentIntensity=.35;S.fog=null;rim.color.set(0xa8c0ff);rim.intensity=1.2;nl.distance=3;
 /* bracos: mistura com a pose anterior, para nao cair no corte */
 const en=ss(0,.2,a),pp=i&&SH[i-1].p?P[SH[i-1].p]:p;p=p.map((q,j)=>Array.isArray(q)?q.map((v,m)=>mix(pp[j][m],v,en)):q);if(po_)arms(p,t,shk>.015);
 const b_=Math.sin(t*2.4)*.012;body.scale.set(1-b_*.5,1+b_,1);HD.position.y=1.72+b_*1.5+(talkZ?env*.03:0);
 HD.rotation.set(-lk[1]*.2+(talkZ?Math.sin(t*6)*.025:0),lk[0]*.42+Math.sin(t*1.1)*.03,Math.sin(t*1.7)*.03);
 LG.forEach(l=>{l.b.position.set(l.s*.2,.09,.07);l.b.rotation.x=0;link(l.a,V(l.s*.18,.56,0),V(l.b.position.x,.15,.04),.145);l.a.visible=l.b.visible=false});
 const bl=(t*.37+.13)%1<.045||(t*.61+.4)%1<.03?.1:1;eyes.forEach(([g,q])=>{g.scale.y=x.e*(i==0&&a<.3?1:bl);g.scale.x=mix(1,x.e,.5);q.position.set(lk[0]*.045,cl(lk[1],-1,1)*.045,0)});brows.forEach((q,j)=>{const m=j?1:-1;q.position.y=.215+x.b+(talkZ?env*.012:0);q.rotation.z=Math.PI/2+m*x.r});
 mouth(x.w*(talkZ?1-env*.18:1),x.s,talkZ?.012+env*.12:x==E_.shock?.07:x==E_.happy?.05:0);cheek.forEach(q=>q.visible=false);
 Z.updateMatrixWorld(true);
 if(po_){RE.visible=true;const h=Z.localToWorld(V(...rH)),g=V(B.x+1.18,B.y-.5,B.z+.72);RE.position.copy(h);RE.quaternion.setFromUnitVectors(V(0,-1,0),g.sub(h).normalize());const esc=.34*ss(.2,at('tomba')+.8,t)*(1-ss(T0+.4,T0+1.4,t));RE.translateY(-.02-esc+.2)}
 if(N.visible){nl.intensity=.4;N.position.y+=Math.sin(t*2.3)*.04;N.lookAt(mix(N.position.x,cam.position.x,.8),cam.position.y,cam.position.z);N.rotation.z+=Math.sin(t*1.9)*.07;nb.forEach((q,j)=>{const v=talkN?.02+env*.075*(.5+.5*Math.sin(t*31+j*1.7)):.012;q.scale.set(.02,v,.012)});const q=(t*.43)%1<.04?.15:1;ne.forEach(m=>m.scale.y=.045*q)}else nl.intensity=0;nl.position.set(0,0,.5);
 R.render(S,cam);o.drawImage(R.domElement,0,0,W,H);
 const vg=o.createRadialGradient(W/2,H*.45,H*.3,W/2,H*.5,H*.72);vg.addColorStop(0,'rgba(5,3,25,0)');vg.addColorStop(1,'rgba(5,3,25,.22)');o.fillStyle=vg;o.fillRect(0,0,W,H);
 if(cover){txt(cover[0],W/2,230,`900 ${cover[2]||140}px Poppins`,'#fff',30);txt(cover[1],W/2,415,`900 ${cover[3]||150}px Poppins`,'#ffd23d',32);return}
 if(t<3.4)qbox(t,t<.3?mix(.92,1,ss(0,.3,t)):1-ss(3.2,3.4,t)*.999);
 const op=(kk,sel)=>opc('CEDO','ATRASADO',kk,sel,'#0f9a78','#d8482e');
 if(t>=T0-.2&&t<T1+.1){const h=400*ss(T0,T1-.3,t),H_=(h/60)|0,m=((h%60)/10|0)*10;pill(`+${H_} h ${m?(m<10?'0':'')+m:'00'}`,215,pop(t-T0+.2),'#1a4ad0',84)}
 if(k=='escolha')op(pop(a-.95),-1);if(k=='atras')op(1,1);if(k=='cedo')op(1,0);
 if(k=='supo'){if(a>.2)lab('NOSSA LUA',LA.g.position.x,2.95,0,pop(a-.2),'#fff',-105);const w=du*.66;if(a>w){o.save();o.setLineDash([16,16]);o.lineDashOffset=-t*60;o.strokeStyle='#ffd23d';o.lineWidth=8;const ln=(y0,y1)=>{pv.set(0,y0,0).project(cam);const A=[(pv.x+1)*W/2,(1-pv.y)*H/2];pv.set(0,y1,0).project(cam);o.beginPath();o.moveTo(...A);o.lineTo((pv.x+1)*W/2,(1-pv.y)*H/2);o.stroke()};ln(-.1,.83);ln(1.5,2.6);o.restore();big('METADE',1010,pop(a-w),'#ffd23d',70,760);big('METADE',560,pop(a-w-.15),'#ffd23d',70,760)}if(a>du*.32)lab('GÊMEA',LB.g.position.x+.62,LB.g.position.y,0,pop(a-du*.32),'#ffd23d',16)}
 if(k=='larga'){const br=(X,Y,r,s_,g,c)=>{if(g<=0)return;const q=Y-r-26;o.save();o.strokeStyle=c;o.lineWidth=9;o.lineCap='round';o.beginPath();o.moveTo(X-r*g,q);o.lineTo(X+r*g,q);o.moveTo(X-r*g,q-16);o.lineTo(X-r*g,q+16);o.moveTo(X+r*g,q-16);o.lineTo(X+r*g,q+16);o.stroke();o.restore();txt(s_,X,q-34,`900 ${66*g}px Poppins`,c,16)};br(260,440,80,'1',pop(a-.3),'#fff');br(800,405,160,'2 VEZES',pop(a-.9),'#ffd23d')}
 if(k=='oito'){if(a>.5)lab('PUXA 1',-1.15,3.0,0,pop(a-.5),'#fff',130);if(a>1.0)lab('PUXA 8!',1.15,2.35,0,pop(a-1.0)*1.5,'#ffd23d',-135)}
 if(k=='dez'){const d=9.65*cl((a-.15)/(du*.62)),v=a>du*.62+.1;v?pill('GÊMEA: MENOS DE 10 DIAS',235,pop(a-du*.62-.1),'#d88a10',56):pill(`DIA ${1+(d|0)}`,235,pop(a),'#1a4ad0',84);if(v)pill('NOSSA LUA: 27 DIAS',345,pop(a-du*.62-.35),'#5a64b0',56)}
 if(k=='cinco'&&a>du*.42)pill('5 VEZES MAIS CLARA',205,pop(a-du*.42),'#1a4ad0',66);
 if(k=='testes'&&a>.2)pill('TESTE NO COMPUTADOR',205,pop(a-.2),'#5a4ab0',58);
 if(k=='fuga'){a<du*.5?pill('UMA FOGE...',205,pop(a),'#5a4ab0',66):pill('...OU BATEM!',205,pop(a-du*.5),'#ff3d5a',72)}
 if(k=='fim'){const f0=du-1.75;if(a>.35&&a<f0-.1)pill('SEGUE O ZÉ',270,pop(a-.4)*(1+.03*Math.sin(t*7)),'#ff3d5a',78);if(a>=f0)op(pop(a-f0),1)}
 captions(i,t)};
window.shots=st;draw(0);window.ready=true;
