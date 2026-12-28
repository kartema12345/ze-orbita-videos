/* V32: qual planeta voce apagaria */
Object.assign(P,{apaga:[[-.6,.8,.2],[-.5,.6,.5],[.64,1.10,.36],[.74,1.42,.66],0,0],alcanca:[[-.72,1.0,.1],[-.95,1.3,.3],[.62,1.32,.2],[.62,1.78,.45],0,0],segura:[[-.62,.86,.34],[-.36,.92,.78],[.62,.86,.34],[.36,.92,.78],0,0],escudo:[[-.62,.86,.30],[-.42,.90,.70],[.62,.86,.30],[.42,.90,.70],0,0],lapis:[[-.6,.8,.2],[-.45,.62,.5],[.70,1.02,.30],[.66,1.36,.60],0,0],mostra:[[-.62,.86,.2],[-.45,.7,.5],[.70,1.05,.1],[.95,1.45,.3],0,0]});
/* texturas */
const crM=[...Array(40)].map((_,i)=>{const a=h2(i,1)*6.283,y=h2(i,2)*2-1,r=Math.sqrt(1-y*y);return[r*Math.cos(a),y,r*Math.sin(a),.05+.15*h2(i,3)**2]});
const maT=ptex((x,y,z)=>{const n=fb(x*2+3,y*2.4,z*2+1),m=fb(x*5+9,y*5,z*5);let k=lm([232,96,44],[150,50,28],(n-.48)*6);k=lm(k,[255,164,96],(m-.52)*4);for(const[a,b,c,r]of crM){const d=Math.hypot(x-a,y-b,z-c)/r;if(d<1.2)k=d<.85?lm(k,[140,48,30],.45):lm(k,[255,176,120],.5)}if(y>.86+.08*(m-.5)||y<-.92)k=[255,246,240];return k},1024,512);
const juT=ptex((x,y,z)=>{const w=fb(x*2.6+3,y*7,z*2.6+1)-.5,q=y+w*.10,B_=[[-.95,[150,120,104]],[-.72,[196,160,130]],[-.55,[236,214,184]],[-.42,[176,112,74]],[-.24,[168,92,56]],[-.13,[246,232,208]],[.05,[250,240,220]],[.14,[186,104,62]],[.30,[158,84,52]],[.38,[240,220,190]],[.58,[206,166,130]],[.75,[176,140,118]],[.95,[140,114,104]]];let i=0;while(i<B_.length-2&&q>B_[i+1][0])i++;let k=lm(B_[i][1],B_[i+1][1],ss(B_[i][0],B_[i+1][0],q));k=lm(k,[255,246,228],Math.max(0,fb(x*5+2,y*22,z*5)-.52)*1.7);const d=Math.hypot(x-.55,(y+.36)*2.1,z-.78);if(d<.34)k=lm([206,70,40],k,ss(.2,.34,d));return k},1024,512);
const saT=ptex((x,y,z)=>{const v=.5+.5*Math.sin(y*21+Math.sin(y*7)*2.2);return lm([246,214,150],[206,150,86],v*.85)},256,128);
const urT=ptex((x,y,z)=>lm([150,232,236],[196,248,246],fb(x*2,y*4,z*2)),256,128),veT=ptex((x,y,z)=>lm([250,214,140],[216,150,70],fb(x*2+4,y*5,z*2+fb(x*3,y*3,z*3))*1.2),256,128),meT=ptex((x,y,z)=>{const v=.5+.6*(fb(x*5,y*5,z*5)-.4);return[v*230,v*210,v*196]},256,128);
const plT=ptex((x,y,z)=>{let k=lm([196,140,104],[120,74,54],(fb(x*3+2,y*3,z*3)-.45)*5);const a=x*.98-.05,b=y*1.05+.18;const hx=Math.abs(a)*1.25,hy=b*1.2;if(z>0&&hx*hx+Math.pow(hy-Math.sqrt(hx)*.62,2)<.16)k=[255,238,214];return k},512,256);
/* planeta que se apaga: et 1.4 inteiro, -1.4 sumido; ed = lado que some primeiro (no mundo) */
const plan=(map,em=.3)=>{const u={ed:{value:V(-.8,.25,.5).normalize()},et:{value:1.4}},m=new T.MeshStandardMaterial({map,roughness:.9,side:2,emissive:0xffffff,emissiveMap:map,emissiveIntensity:em,fog:false});
 m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);s.vertexShader='varying vec3 vW,vO;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvO=position;vW=normalize(mat3(modelMatrix)*position);');s.fragmentShader='varying vec3 vW,vO;uniform vec3 ed;uniform float et;float eQ;\n'+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
 vec3 q_=normalize(vW);float nn=sin(q_.x*15.+sin(q_.y*12.)*2.)*.05+sin(q_.y*27.+q_.z*23.)*.035+sin(q_.z*51.+q_.x*41.)*.02;eQ=dot(q_,ed)+nn-et;if(eQ>0.)discard;if(eQ>-.06&&et<1.2)diffuseColor.rgb=vec3(1.);if(!gl_FrontFacing)diffuseColor.rgb=mix(vec3(.60,.50,.72),vec3(.80,.72,.90),step(.5,fract((q_.x+q_.y)*7.)));`).replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
 if(!gl_FrontFacing)totalEmissiveRadiance=vec3(.12,.08,.2);`)};m.customProgramCacheKey=()=>'era';
 const q=new T.Mesh(new T.SphereGeometry(1,72,48),m);S.add(q);
 const c=new T.Mesh(new T.PlaneGeometry(2.16,2.16),new T.MeshBasicMaterial({map:olT,transparent:true,depthWrite:false,toneMapped:false}));S.add(c);q.userData={u,c};return q};
const olT=canv(512,512,g=>{g.strokeStyle='#fff';g.lineWidth=13;g.lineCap='round';for(let i=0;i<22;i++){const a=i/22*6.283;g.beginPath();g.arc(256,256,238+3*Math.sin(i*2.3),a,a+.17);g.stroke()}});
const PLN={mer:plan(meT),ven:plan(veT),ter:plan(earT,.35),mar:plan(maT,.28),jup:plan(juT,.3),sat:plan(saT,.35),ura:plan(urT,.3),net:plan(nT,.5),plu:plan(plT,.32)};
rings(PLN.sat,[[1.3,1.62,0xb89868,.6],[1.66,2.05,0xf4dca0,.95],[2.1,2.35,0xd0ac78,.85]]).rotation.x=1.25;
const FC={};for(const k of['plu','mar','jup','ter']){FC[k]=face(S,1);FC[k].userData.br=[-1,1].map(s=>{const q=rb(dk,.34,.07,.06,.02,s*.3,.45,.94,FC[k]);return q})}
/* poe planeta: et apagado, ol contorno, ry giro */
const po_=(k,x,y,z,r,{et=1.4,ed=null,ry=.3,ol=1,rx=.15,f=0,sad=0,sx=1,sy=1,rz=0}={})=>{const q=PLN[k],u=q.userData.u,c=q.userData.c;q.visible=et>-1.3;q.position.set(x,y,z);q.scale.set(r*sx,r*sy,r);q.rotation.set(rx,ry,rz);u.et.value=et;if(ed)u.ed.value.copy(ed).normalize();else u.ed.value.set(-.8,.25,.5).normalize();c.visible=!!ol&&et<1.1;c.position.set(x,y,z);c.scale.setScalar(r);c.quaternion.copy(cam.quaternion);if(FC[k])FC[k].visible=false;if(f){const F=FC[k];F.visible=true;F.position.set(x,y,z);F.scale.setScalar(r*1.005);F.rotation.set(0,f===1?0:f,rz);F.children[2].rotation.z=sad?0:Math.PI;F.children[2].position.y=sad?-.36:-.14;F.userData.br.forEach((b,j)=>b.rotation.z=(j?1:-1)*(sad?-.38:.32))}};
const SOL=pl(ptex((x,y,z)=>lm([255,196,50],[255,120,20],(fb(x*4,y*4,z*4)-.4)*4),256,128),S,{fog:false,emissive:0xffa020,emissiveIntensity:.9});SOL.castShadow=SOL.receiveShadow=false;const SOh=glow(0xffb040,1,S,0,0,0,.8);
const sol=(x,y,z,r,t)=>{SOL.visible=SOh.visible=true;SOL.position.set(x,y,z);SOL.scale.setScalar(r);SOL.rotation.y=t*.2;SOh.position.set(x,y,z);SOh.scale.setScalar(r*5.5)};
/* posicoes do modelo vivo */
const SY={mer:[-.42,2.42,-2.6,.10],ven:[-.2,3.36,-2.7,.15],ter:[-1.5,2.5,-1.5,.21],mar:[.80,1.93,.15,.68],jup:[.82,3.28,-1.0,.56],sat:[-1.62,1.62,-1.5,.23],ura:[-1.5,.98,-1.0,.17],net:[-.70,3.02,-.4,.42],plu:[-1.36,3.36,-.2,.15]};
const sist=(t,o_={},off=[0,0,0],sc=1,hid=[])=>{sol(off[0]+.1*sc,off[1]+2.85*sc,off[2]-3.4*sc,.34*sc,t);for(const k in SY){if(hid.includes(k))continue;const[x,y,z,r]=SY[k];po_(k,off[0]+x*sc,off[1]+y*sc+.03*Math.sin(t*1.6+x*9)*sc,off[2]+z*sc,r*sc,{ry:t*.35+x*3,...o_[k]})}};
/* borracha de duas cores com cinta */
const BO=new T.Group();S.add(BO);{rb(M(0xff5f8f,.6),.52,.40,.30,.075,-.26,0,0,BO);rb(M(0x2f8cff,.6),.52,.40,.30,.075,.26,0,0,BO);rb(M(0xfff6e0,.7),.44,.425,.325,.02,.05,0,0,BO);plate('APAGA','#fff6e0',.40,BO,.05,0,.166,320,150,82,'#ff3d5a')}
/* lapis gigante */
const LAP=new T.Group();S.add(LAP);{const c=(m,r0,r1,h,y)=>{const q=new T.Mesh(new T.CylinderGeometry(r1,r0,h,6),m);q.position.y=y;q.castShadow=true;LAP.add(q)};c(M(0xffc81f,.45,{flatShading:true}),.075,.075,.95,0);c(M(0xf0c890,.8),.012+.02,.075,.2,-.575);c(M(0x2b2f42,.5),.002,.032,.07,-.71);c(met,.08,.08,.09,.52);c(M(0xff7fa0,.7),.078,.07,.12,.62)}
/* plataforma */
const La=mk('lab');{const f=M(0xe8f4ff,.55),f2=M(0xb9d6f2,.6);const d=new T.Mesh(new T.CylinderGeometry(5.4,5.2,.3,8),f2);d.position.set(0,-.15,-1.2);d.rotation.y=.39;d.receiveShadow=true;La.add(d);const l=[];for(let i=-6;i<=6;i++)for(let j=-5;j<=3;j++){if(Math.hypot(i*.74,j*.74-0)<4.6)l.push([i*.74,.005,j*.74-1.2,.69,.03,.69,0,0,0,(i+j)%2?0xf2f8ff:0xcfe4fa])}inst(BG,M(0xffffff,.6),l,La);
 const tb=(r,y,m,a=.03)=>{const q=new T.Mesh(new T.TorusGeometry(r,a,10,80,Math.PI*1.16),m);q.rotation.x=-Math.PI/2;q.rotation.z=-.25;q.position.set(0,y,-1.0);La.add(q)};tb(3.5,1.0,M(0xffc81f,.4),.05);tb(3.5,.55,met);for(let i=0;i<17;i++){const a=-.25+i/16*Math.PI*1.16;link(cy(met,La),V(3.5*Math.cos(a),0,-1-3.5*Math.sin(a)),V(3.5*Math.cos(a),1,-1-3.5*Math.sin(a)),.03)}}
const ME_=new T.Group();S.add(ME_);{const m=M(0x5b57c9,.4);const a=new T.Mesh(new T.CylinderGeometry(.34,.5,.5,32),m);a.position.y=.25;ME_.add(a);const b=new T.Mesh(new T.CylinderGeometry(.66,.6,.12,48),M(0x7a6cf0,.35));b.position.y=.56;b.castShadow=b.receiveShadow=true;ME_.add(b);const c=new T.Mesh(new T.TorusGeometry(.58,.03,10,60),bas(0x5cf2ff));c.rotation.x=Math.PI/2;c.position.y=.63;ME_.add(c);const d=new T.Mesh(new T.CylinderGeometry(.62,.5,.75,40,1,true),bas(0x5cf2ff,{transparent:true,opacity:.10,side:2,depthWrite:false,blending:T.AdditiveBlending}));d.position.y=1.0;ME_.add(d)}
/* calendario: a folha se apaga em riscos */
const CAc=document.createElement('canvas');CAc.width=CAc.height=512;const CAt=new T.CanvasTexture(CAc);CAt.colorSpace=T.SRGBColorSpace;const CA=new T.Group();S.add(CA);{rb(M(0xf6f7ff,.6),1.16,1.2,.07,.05,0,0,0,CA);const q=new T.Mesh(new T.PlaneGeometry(1.1,1.1),new T.MeshBasicMaterial({map:CAt,toneMapped:false}));q.position.z=.042;CA.add(q);for(const s of[-.3,0,.3]){const r=new T.Mesh(new T.TorusGeometry(.06,.016,8,20),met);r.position.set(s,.6,.02);r.rotation.y=1.2;CA.add(r)}}
const cale=(a,b,bg,k)=>{const g=CAc.getContext('2d');g.fillStyle='#fffdf4';g.fillRect(0,0,512,512);g.fillStyle=bg;g.fillRect(0,0,512,130);g.fillStyle='#fff';g.textAlign='center';g.font='900 74px Poppins';g.fillText(a,256,92);g.fillStyle='#1c1440';g.font='900 200px Poppins';g.fillText(b,256,390);if(k>0){g.strokeStyle='#fffdf4';g.lineWidth=74;g.lineJoin='round';g.lineCap='round';g.beginPath();g.moveTo(20,30);const n=Math.floor(k*9);for(let i=0;i<=Math.min(8,n);i++){const f=i<n?1:k*9-n,y0=30+i*56,x1=i%2?20:492,x0=i%2?492:20;g.lineTo(x0+(x1-x0)*f,y0+44*f)}g.stroke()}CAt.needsUpdate=true};
/* marte desenhado pelo Ze */
const MZ=new T.Mesh(new T.PlaneGeometry(2.7,2.7),new T.MeshBasicMaterial({transparent:true,toneMapped:false,side:2,map:canv(768,768,g=>{g.translate(384,384);const R_=a=>230+34*Math.sin(a*2+.6)+22*Math.sin(a*3+2)+14*Math.sin(a*5);g.beginPath();for(let i=0;i<=80;i++){const a=i/80*6.283;g.lineTo(R_(a)*Math.cos(a),R_(a)*Math.sin(a))}g.save();g.clip();g.fillStyle='#ff8a4a';g.fillRect(-384,-384,768,768);g.strokeStyle='#e0401c';g.lineWidth=17;g.lineCap='round';g.beginPath();for(let i=0;i<34;i++){g.lineTo(-330+i*21,i%2?-300+i*4:300-i*3)}g.stroke();g.restore();g.strokeStyle='#8a1c10';g.lineWidth=20;g.lineJoin='round';g.beginPath();for(let i=0;i<=80;i++){const a=i/80*6.283;g.lineTo(R_(a)*Math.cos(a),R_(a)*Math.sin(a))}g.stroke();g.beginPath();for(let i=0;i<=84;i++){const a=i/80*6.283,r=R_(a)+6*Math.sin(i*.9);g.lineTo(r*Math.cos(a)+4,r*Math.sin(a)-3)}g.stroke();g.fillStyle='#fff';for(const[x,y,r]of[[-88,-60,60],[84,-84,44]]){g.beginPath();g.arc(x,y,r,0,7);g.fill();g.lineWidth=11;g.stroke();g.fillStyle='#1a0a10';g.beginPath();g.arc(x+12,y+10,r*.42,0,7);g.fill();g.fillStyle='#fff'}g.lineWidth=18;g.beginPath();g.moveTo(-110,62);g.quadraticCurveTo(0,190,130,34);g.stroke();g.fillStyle='#fff';g.fillRect(-12,102,44,38);g.lineWidth=9;g.strokeRect(-12,102,44,38)})}));S.add(MZ);
/* pedras, cometa, orbitas */
const rkG=new T.DodecahedronGeometry(1,1);{const a=rkG.attributes.position;for(let j=0;j<a.count;j++){const k=.72+.5*n3(a.getX(j)*1.7+3,a.getY(j)*1.7+1,a.getZ(j)*1.7+5);a.setXYZ(j,a.getX(j)*k,a.getY(j)*k,a.getZ(j)*k)}rkG.computeVertexNormals()}
const RKm=M(0xa88a74,.9,{flatShading:true,emissive:0x3a2418,emissiveIntensity:.5}),RK=new T.InstancedMesh(rkG,RKm,30);RK.frustumCulled=false;RK.castShadow=true;S.add(RK);const pdr=(i,x,y,z,s,r)=>sety(RK,i,x,y,z,s,s,s,r,r*1.3,i);
const TA_=[...Array(30)].map(()=>{const q=new T.Sprite(new T.SpriteMaterial({map:glowT,color:0xffa050,transparent:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false}));S.add(q);return q});
const luz=(i,x,y,z,s,c,o_)=>{const q=TA_[i];q.visible=true;q.position.set(x,y,z);q.scale.setScalar(s);q.material.color.set(c);q.material.opacity=o_};
const linha=(pts,c)=>{const q=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts,true),160,.014,6,true),bas(c,{transparent:true,opacity:.75}));S.add(q);return q};
const AU=.0268,oN=a=>V(30*AU*Math.cos(a),0,-30*AU*Math.sin(a)),oP=m=>{let E=m;for(let i=0;i<6;i++)E=E-(E-.249*Math.sin(E)-m)/(1-.249*Math.cos(E));const x=39.5*(Math.cos(E)-.249)*AU,z=39.5*.9685*Math.sin(E)*AU;return V(x*Math.cos(.30),x*Math.sin(.30),-z)};
const OG=new T.Group();S.add(OG);const L1=linha([...Array(48)].map((_,i)=>oN(i/48*6.283)),0x6aa8ff),L2=linha([...Array(48)].map((_,i)=>oP(i/48*6.283)),0xffc890);OG.add(L1,L2);
/* farelo de borracha */
const farelo=(x,y,z,t,n=40,w=.5,c=[0xff9ab8,0xffffff,0xf08050])=>{PT.visible=true;for(let j=0;j<64;j++){const v=(h2(j,1)+t*(.7+.5*h2(j,2)))%1,s=j<n?.012+.026*h2(j,3):.0001;sety(PT,j,x+(h2(j,4)-.5)*w+(h2(j,5)-.5)*.5*v,y+(h2(j,7)-.5)*w*.8+.15*v-1.5*v*v,z+.12*h2(j,6),s*1.6,s*.8,s,j+t*5,j*2,t*4);PT.setColorAt(j,new T.Color(c[j%c.length]))}PT.instanceMatrix.needsUpdate=true;PT.instanceColor.needsUpdate=true};
mk('esp');
const LA_=[0x0c2a66,0x7a3aa8,1.3,.85,0xfff2dc,3.0,3,6,6,0xd8e6ff,0x6a5a90,1.15,.42],ESP=[0x04061e,0x14305a,1.5,.8,0xfff4e0,3.0,-3,5,6,0xc8d0ff,0x3a3a7a,1.0,.36],VIO=[0x14062e,0x4a1a6a,1.4,.9,0xfff4e0,3.0,3,5,6,0xe0c8ff,0x4a3a7a,1.0,.36],VER=[0x2a0a1a,0x7a2a1a,1.2,.6,0xffe8d0,3.0,-3,5,6,0xffd8c8,0x5a3a4a,1.0,.36];
const c_=new T.Color();const DEF={
abre:{s:'lab',c:[-.1,1.95,10.5,.02,1.85,0],d:[0,1.9,9.9,.04,1.85,0],p:'apaga',x:'shock',h:1},
larga:{s:'lab',c:[.1,1.95,10.3,.03,1.9,0],d:[-.05,1.9,9.8,.02,1.88,0],p:'apaga',x:'worry',h:1,N:[.03,2.72,.9,.44]},
conserta:{s:'lab',c:[.05,1.85,9.5,.04,1.82,0],d:[.1,1.85,8.9,.05,1.8,0],p:'apaga',x:'happy',h:1},
fuga:{s:'lab',c:[0,2.0,10.6,-.02,2.0,0],d:[-.1,2.05,10.0,-.08,2.05,0],p:'alcanca',x:'shock',h:1},
raspa:{s:'lab',c:[.1,2.1,10.2,.05,2.05,0],d:[.2,2.2,9.2,.16,2.15,0],p:'panic',x:'shock',h:1,N:[-.1,3.35,.7,.46]},
escolha:{s:'lab',c:[.1,1.7,7.9,0,1.55,0],d:[0,1.65,7.0,0,1.5,0],p:'segura',x:'smug',bo:1},
seg:{s:'lab',c:[-.1,1.7,9.7,.04,1.72,0],d:[0,1.7,9.2,.04,1.7,0],p:'apaga',x:'happy',h:2},
dom:{s:'esp',B:VIO,c:[0,1.7,8.6,0,1.75,0],d:[0,1.7,8.1,0,1.75,0],N:[-.62,1.8,.3,.95]},
falta:{s:'lab',c:[.1,1.75,9.8,.02,1.75,0],d:[.05,1.7,9.2,.04,1.72,0],p:'point',x:'smug',h:3},
clima:{s:'esp',c:[0,2.0,9.4,0,1.9,0],d:[0,2.0,9.0,0,1.9,0],N:[-1.0,1.1,1.2,.46]},
solo:{s:'esp',B:VIO,c:[.1,1.75,9.8,0,1.8,0],d:[0,1.75,9.3,0,1.8,0],p:'pointL',x:'worry'},
danca:{s:'esp',c:[0,8.9,5.3,0,1.75,0],d:[.2,8.8,5.1,0,1.75,0],N:[-.95,1.9,1.75,.36]},
raspei:{s:'lab',c:[0,1.8,10.0,.03,1.8,0],d:[.1,1.8,9.5,.05,1.78,0],p:'point',x:'smug',h:4},
chuva:{s:'esp',B:VER,c:[-.2,1.9,9.4,0,1.85,0],d:[.2,1.9,9.0,0,1.85,0]},
escudo:{s:'lab',c:[-.2,1.8,8.4,0,1.55,0],d:[.1,1.7,7.6,0,1.5,0],p:'escudo',x:'happy',esc:1},
mais:{s:'esp',c:[0,2.0,9.4,0,1.95,0],d:[0,2.0,9.0,0,1.95,0],N:[-1.12,.98,1.0,.42]},
pedra:{s:'lab',c:[.2,1.8,8.8,0,1.62,0],d:[0,1.8,8.2,0,1.62,0],p:'panic',x:'shock'},
pronto:{s:'lab',c:[0,1.95,10.6,.02,1.95,0],d:[.1,1.95,10.0,.04,1.95,0],N:[-.1,2.2,1.0,.56]},
lindo:{s:'lab',c:[.1,1.75,9.8,.05,1.75,0],d:[0,1.7,9.1,.05,1.72,0],p:'hips',x:'happy',h:5},
nenhum:{s:'lab',c:[-.1,1.95,10.4,.02,1.92,0],d:[0,1.9,9.8,.03,1.9,0],p:'shrug',x:'worry',h:6},
fim:{s:'lab',c:[0,1.75,8.2,0,1.6,0],d:[0,1.7,7.4,0,1.56,0],p:'lapis',x:'happy',la:1}};
const SH=L.map(l=>({k:l.k,...DEF[l.k]}));
const st=L.map((l,i)=>i?l.t-.12:0);st.push(D.frames/D.fps);
const pal=(k,w)=>{for(const g of caps[L.findIndex(l=>l.k==k)])for(const q of g)if(q.x.startsWith(w))return q.a;return 1e9};
const E1=V(-.9,.25,.32),E2=V(.35,-.35,.87),E3=V(-.75,-.5,.35);
/* FRAME */
window.draw=(f,cover)=>{const t=f/D.fps;let i=0;while(i<SH.length-1&&t>=st[i+1])i++;const s=SH[i],a=t-st[i],du=st[i+1]-st[i];
 const u=cl(a/du),k=s.k,sc=s.s,env=(D.env[f]||0)*.6+(D.env[f+1]||0)*.4,e=u*(1.6-.6*u),is=(...l)=>l.includes(k);
 for(const n in sets)sets[n].visible=n==sc;const wz=L[i].w!='n',on=t>=L[i].t-.03&&t<L[i].t+L[i].d,talkZ=wz&&on,talkN=!wz&&on;
 for(const q of[...FL_,...FM,...EST,...TA_,duck,EA,AT,PT,BO,LAP,ME_,CA,MZ,RK,SOL,SOh,OG])q.visible=false;for(const q in PLN){PLN[q].visible=PLN[q].userData.c.visible=false;if(FC[q])FC[q].visible=false}FOG.intensity=0;scf.visible=false;
 Z.visible=!!s.p;N.visible=!!s.N&&!cover;if(N.visible){N.position.set(...s.N.slice(0,3));N.scale.setScalar(s.N[3])}
 Z.scale.setScalar(1);Z.position.set(0,0,0);Z.rotation.set(0,0,0);let x=E_[s.x||'flat'],p=P[s.p||'idle'],shk=0,lk=[0,0],leg=0;
 const cp=s.c.map((v,j)=>mix(v,s.d[j],e)),po=V(cp[0],cp[1],cp[2]),lo=V(cp[3],cp[4],cp[5]);if(cover){po.set(0,2.15,10.7);lo.set(0,2.2,0)}
 if(k=='fuga'){for(const h of[.36,1.18])if(a>h)shk+=.07*Math.exp(-(a-h)*7)}if(k=='raspa')shk=.012;if(k=='pedra')shk=.02;
 if(!is('abre','larga','fuga','raspa'))po.lerp(lo,.1*Math.exp(-a*7));
 po.x+=Math.sin(t*61)*shk+Math.sin(t*.9)*.03;po.y+=Math.cos(t*53)*shk+Math.sin(t*.7)*.02;cam.position.copy(po);cam.up.set(Math.sin(t*.8)*.01,1,0);cam.lookAt(lo);cam.updateMatrixWorld();cam.updateProjectionMatrix();sky.position.copy(cam.position);
 const c=s.B||(sc=='lab'?LA_:ESP);
 U.a.value.set(c[0]);U.b.value.set(c[1]);U.s.value=c[2];U.n.value=c[3];U.t.value=t;U.be.value=0;key.color.set(c[4]);key.intensity=c[5];key.position.set(c[6],c[7],c[8]);key.target.position.set(0,1,0);hemi.color.set(c[9]);hemi.groundColor.set(c[10]);hemi.intensity=c[11];S.environmentIntensity=c[12];S.fog=null;rim.color.set(0xa8c8ff);rim.intensity=2.0;lamp.intensity=.55;nl.distance=3;
 let bo=null,la=null; /* bo: [x,y,z,rx,ry,rz,escala] da borracha no mundo */
 const M0={et:.18,ed:E1},M1={et:-.42,ed:E1},N1={et:-1.4},J1={et:.42,ed:E3};
 const zx=-.74;
 if(sc=='lab'&&s.h&&s.h!=2){Z.position.x=zx}
 if(is('abre','larga','conserta','fuga','raspa')||cover){ME_.visible=true;ME_.position.set(.80,0,.1);
  let me=k=='abre'?mix(.24,.12,e):k=='larga'?.12:k=='conserta'?mix(.12,-.42,ss(1.0,2.05,a)):-.42;
  const nk=k=='fuga'?mix(1.4,-1.4,ss(1.18,1.75,a)):k=='raspa'?-1.4:1.4,jk=k=='raspa'?mix(1.05,.36,ss(.05,1.7,a)):1.4;
  sist(t,{mar:{et:me,ed:E1},net:{et:nk,ed:V(.7,-.3,.6)},jup:{et:jk,ed:E3},plu:{f:1,sad:1}},[0,0,0],1);
  if(k=='abre'||k=='larga'||(k=='conserta')){const rb_=k=='larga'?.25:1,q=t*15;bo=[zx+.98+.05*Math.cos(q)*rb_,1.62+.10*Math.sin(q)*rb_,.98,0,-.35,.55+.08*Math.sin(q)*rb_,.92];if(k!='larga'){farelo(.30,1.68,.75,t,44,.5)}
   if(k=='conserta'){const w=ss(1.0,2.05,a);bo[0]+=.16*w;bo[1]+=.08*w}}
  if(k=='abre')lk=u<.55?[.8,.15]:[0,0];if(k=='larga')lk=[.75,.9];if(k=='conserta'){lk=[.85,.1];if(a>1.2)x=E_.shock}
  if(k=='fuga'){lk=a<.5?[.7,-.5]:a<1.0?[.3,.7]:[-.1,1];
   if(a<.36){const v=a/.36;bo=[mix(.42,.72,v),mix(1.68,.80,v*v),mix(.98,.95,v),v*2,-.35,.55+v*3,.92]}
   else if(a<1.18){const v=(a-.36)/.82,b=(p0,p1,p2)=>(1-v)*(1-v)*p0+2*v*(1-v)*p1+v*v*p2;bo=[b(.72,.75,-.42),b(.80,3.9,2.98),b(.95,1.4,.25),2+v*8,-.35,3.55+v*7,.92]}
   else{const v=ss(1.18,1.75,a),q=t*17;const w=ss(1.8,du,a);bo=[mix(mix(-.42,-.98,v),.35,w),mix(3.0+.12*Math.sin(q)*(1-w),3.75,w),mix(.3,-.1,w),0,.2,10.5+.3*Math.sin(q),.92];farelo(-.7,3.0,.15,t,46,.6,[0x6aa0ff,0xffffff,0xff9ab8])}
   if(a<.42)farelo(.72,.8,.9,t,20,.4)}
  if(k=='raspa'){const v=ss(.05,1.7,a),q=t*17;bo=[mix(.35,.66,v)+.05*Math.sin(q),mix(3.30,2.86,v)+.05*Math.cos(q),-.32,.2,.2,.4+.25*Math.sin(q),.80];farelo(.5,2.95,-.25,t,50,.55,[0xf0c890,0xffffff,0xc87a50]);lk=[.5,.9];const w=ss(0,.6,a);N.position.x=mix(-1.3,-.05,w);N.position.y=mix(2.6,3.35,w);la=[N.position.x+.32,N.position.y-.30,.95,.2,0,-.75+.1*Math.sin(t*20),.62]}
 }
 else if(is('escolha','seg','falta','escudo','pedra','lindo','fim','nenhum','pronto','raspei')){
  const bg=[0,-.15,-4.2];
  if(k=='escolha'){sist(t,{mar:M1,net:N1,jup:J1},bg,1.3);bo=1;lk=[.3*Math.sin(t*1.7),.1];if(a>1.4)lk=[0,.05]}
  if(k=='seg'){sist(t,{mar:M1,net:N1,jup:J1},bg,1.3,['mar']);Z.position.x=-.66;CA.visible=true;CA.position.set(.78,1.72,-.05);CA.rotation.set(0,-.18,.04*Math.sin(t*9));CA.scale.setScalar(1.05);const kk=ss(.25,1.35,a);cale('AGENDA','SEG','#ff3d5a',kk);const n=kk*9,f_=n%1,j=Math.floor(n)%2;bo=[.78+(j?-1:1)*(f_-.5)*.72-.1,2.12-kk*.78,.42,0,-.1,.5,.8];lk=[.8,.1];farelo(.7,1.7,.3,t,34,.7,[0xff9ab8,0xffffff,0x1c1440])}
  if(k=='falta'){sist(t,{net:N1,jup:J1},bg,1.3,['mar','sat','ura']);ME_.visible=true;ME_.position.set(.80,0,.1);po_('mar',.80,1.62+.04*Math.sin(t*2),.15,.60,{...M1,ry:t*.3});lk=u<.5?[.8,-.1]:[0,0]}
  if(k=='raspei'){sist(t,{net:N1},[0,.1,-5],1.3,['mar','jup','sat','ura']);po_('jup',.86,1.72+.03*Math.sin(t*2),-.1,.80,{et:mix(.06,.0,u),ed:E3,ry:t*.3});lk=[.75,.1];if(a>1.1){lk=[0,.05]}}
  if(k=='escudo'){sist(t,{mar:M1,net:N1},bg,1.3,['jup']);po_('jup',0,.80,.98,.56,{ry:t*.3+.6});lk=[.5*Math.sin(t*3),.2];RK.visible=true;for(let j=0;j<30;j++){if(j>7){pdr(j,0,-9,0,.001,0);continue}const q=(t*1.15+j*.37)%1.6,sd=j%2?1:-1,q0=V(sd*1.9,1.5+.5*h2(j,1),3.2),q1=V(sd*.42,.78+.3*h2(j,2),1.40),q2=V(sd*2.3,.9+1.2*h2(j,3),2.6);const v=q<.7?q0.lerp(q1,q/.7):q1.lerp(q2,(q-.7)/.7);pdr(j,v.x,v.y,v.z,.05+.035*h2(j,4),t*6+j)}RK.instanceMatrix.needsUpdate=true;duck.visible=true;duck.position.set(-1.25,1.06,-2.9);duck.rotation.set(0,-.4,.06*Math.sin(t*3));duck.scale.setScalar(1.15)}
  if(k=='pedra'){sist(t,{mar:M1,net:N1,jup:J1},bg,1.3);RK.visible=true;for(let j=0;j<30;j++){const q=(t*.9+h2(j,1))%1,sd=j%2?1:-1;pdr(j,sd*(.98+.9*h2(j,2)),4.6-5.2*q,-.9-1.6*h2(j,3),.05+.09*h2(j,4),t*4+j)}RK.instanceMatrix.needsUpdate=true;lk=[.7*Math.sin(t*6),.7]}
  if(k=='pronto'){const r=(d)=>mix(-1.4,1.4,ss(d,d+.45,a));ME_.visible=true;ME_.position.set(.80,0,.1);const el_=pal('pronto','Ué')-st[i];sist(t,{net:{et:r(.1),ed:V(.7,-.3,.6)},jup:{et:mix(.36,1.4,ss(.55,1.1,a)),ed:E3},plu:{f:1}},[0,0,0],1,['mar']);
    const an=a*9;la=a<el_?[N.position.x+.62*Math.cos(an)*.6+.1,N.position.y+.55+.3*Math.sin(an),1.0,.2,0,-.5+.2*Math.sin(an),.7]:[N.position.x-.42,N.position.y-.15,1.0,.2,0,.5,.7];
    const m=pop(a-.9);MZ.visible=m>0;MZ.position.set(.80,1.86+.03*Math.sin(t*2),.15);MZ.scale.setScalar(.62*m);MZ.rotation.z=-.12+.05*Math.sin(t*3);const w=ss(el_-.1,el_+.15,a);N.position.x=mix(-.25,-.32,w);N.position.y=mix(2.35,1.75,w)}
  if(k=='lindo'){sist(t,{},bg,1.3,['mar','sat','ura']);Z.position.x=-.66;MZ.visible=true;MZ.position.set(.80,1.72+.05*Math.sin(t*3),.1);MZ.scale.setScalar(.66);MZ.rotation.z=.10*Math.sin(t*5);ME_.visible=true;ME_.position.set(.8,0,.05);lk=u<.45?[.8,.1]:[0,.05]}
  if(k=='nenhum'){ME_.visible=true;ME_.position.set(.80,0,.1);sist(t,{plu:{f:1}},[0,0,0],1,['mar']);MZ.visible=true;MZ.position.set(.80,1.86+.03*Math.sin(t*2),.15);MZ.scale.setScalar(.62);MZ.rotation.z=-.1+.05*Math.sin(t*3);lk=u<.4?[0,.05]:[.5,.6]}
  if(k=='fim'){sist(t,{plu:{f:1}},bg,1.3,['mar']);MZ.visible=true;MZ.position.set(.98,2.42+.04*Math.sin(t*2),-1.6);MZ.scale.setScalar(.52);MZ.rotation.z=-.1+.06*Math.sin(t*4);la=2;lk=a<1.7?[.45,.35]:[0,.05]}
 }
 else if(k=='dom'){CA.visible=true;CA.position.set(.56,1.68+.03*Math.sin(t*2),.2);CA.rotation.set(0,-.12,.05*Math.sin(t*3));CA.scale.setScalar(.92);cale('22 HORAS','DOM','#5a4ad0',ss(.55,1.3,a));}
 else if(k=='clima'){po_('ter',.15,1.42,0,.86,{ry:t*.25,rx:.4+.06*Math.sin(t)});const w=ss(1.2,2.0,a);po_('mar',1.12,2.62,-.4,.30,{et:mix(1.4,-1.4,w),ed:V(-.6,.5,.6),ry:t*.4});if(w>.02&&w<.98)farelo(1.05,2.6,0,t,34,.35)}
 else if(k=='solo'){Z.position.x=.72;lk=[-.7,.2];po_('plu',-.82,1.98+.05*Math.sin(t*2),.2,.56,{f:.12*Math.sin(t*2.6)+.001,sad:1,ry:-.2,rx:.05});po_('net',-1.0,3.0,-3.2,.85,N1)}
 else if(k=='danca'){OG.visible=true;OG.position.set(.26,1.95,0);const m=12.566*ss(.06,.80,u),n=oN(1.5*m-1.5708+3.1416*0).add(OG.position),q=oP(m).add(OG.position);sol(OG.position.x,OG.position.y,0,.16,t);po_('net',n.x,n.y,n.z,.21,{ry:t});po_('plu',q.x,q.y,q.z,.115,{ry:0,f:0});for(let j=1;j<12;j++){const m2=Math.max(0,m-j*.09),n2=oN(1.5*m2-1.5708).add(OG.position),q2=oP(m2).add(OG.position);luz(j,n2.x,n2.y,n2.z,.24*(1-j/13),0x4a90ff,.5*(1-j/12));luz(j+12,q2.x,q2.y,q2.z,.16*(1-j/13),0xffb070,.6*(1-j/12))}}
 else if(k=='chuva'){po_('ter',.05,1.32,0,.78,{ry:t*.25,rx:.35,f:.02*Math.sin(t*9)+.001,sad:1});po_('jup',-1.02,3.0,-.8,.42,{et:.0,ed:V(-.75,.45,.35),ry:t*.4});RK.visible=true;const dn=ss(.35,.55,u);for(let j=0;j<30;j++){const sp=.55+.35*h2(j,1),q=(t*sp+h2(j,2))%1,act=j<(dn>.5?26:13),an=mix(.15,3.0,h2(j,3)),d=mix(3.6,.80,q),X=.05+Math.cos(an)*d,Y=1.32+Math.sin(an)*d,zz=.35;if(!act||(h2(j,2)+t*sp)<0){pdr(j,0,-9,0,.001,0);continue}pdr(j,X,Y,zz,.045+.05*h2(j,4),t*4+j);const o_=ss(.35,.9,q);luz(j,X+Math.cos(an)*.10,Y+Math.sin(an)*.10,zz-.02,.28+.35*ss(.93,1,q),0xff8a30,.75*o_)}RK.instanceMatrix.needsUpdate=true;shk=.01}
 else if(k=='mais'){po_('jup',-.05,2.55,-.2,.74,{ry:t*.3+.4,f:.18*Math.sin(t*1.4)+.001});po_('ter',.95,1.18,.2,.34,{ry:t*.3});const tv=pal('mais','também')-st[i]-.15;
   {const v=cl((a-.7)/(tv-1.0)),b=(p0,p1,p2)=>(1-v)*(1-v)*p0+2*v*(1-v)*p1+v*v*p2,X=b(-1.65,-.62,-1.5),Y=b(1.35,2.55,3.95);if(v>0&&v<1){RK.visible=true;for(let j=0;j<30;j++)pdr(j,0,-9,0,.001,0);pdr(0,X,Y,.5,.13,t*3);RK.instanceMatrix.needsUpdate=true;for(let j=0;j<12;j++){const w=Math.max(0,v-j*.014),b2=(p0,p1,p2)=>(1-w)*(1-w)*p0+2*w*(1-w)*p1+w*w*p2;luz(j,b2(-1.65,-.62,-1.5),b2(1.35,2.55,3.95),  .45,.75-.045*j,0x8ae0ff,.75*(1-j/13))}lk=[0,0];s._l=['COMETA',Math.max(X+.25,-1.0),Y-.62]}else s._l=null}
   if(a>tv){RK.visible=true;const v=cl((a-tv)/1.15),g=3.1416*(1.15-1.62*Math.min(1,v/.62)),R_=1.02;let X,Y;if(v<.62){X=-.05+R_*Math.cos(g+1.2);Y=2.55+R_*Math.sin(g+1.2)}const g1=3.1416*(1.15-1.62)+1.2,ax=-.05+R_*Math.cos(g1),ay=2.55+R_*Math.sin(g1);if(v>=.62){const w=(v-.62)/.38;X=mix(ax,.92,w);Y=mix(ay,1.50,w)}for(let j=0;j<30;j++)pdr(j,0,-9,0,.001,0);if(v<1){pdr(0,X,Y,.55,.11,t*5);luz(20,X,Y,.5,.4,0xff8a30,.6)}else luz(21,.92,1.44,.6,.9*Math.exp(-(a-tv-1.15)*5),0xffc060,.9);RK.instanceMatrix.needsUpdate=true;s._l=v<1?['ASTEROIDE',X,Y+.0]:null}}
 const en=ss(0,.16,a);p=p.map((q,j)=>Array.isArray(q)?q.map((v,m)=>mix(P.idle[j][m],v,i==0||is('larga','conserta','fuga')?1:.35+.65*en)):q);arms(p,t,is('pedra','raspa'));
 Z.updateMatrixWorld();
 if(bo){BO.visible=true;if(bo===1){const h=AR[0].h.position,g=AR[1].h.position;const m=h.clone().add(g).multiplyScalar(.5).add(V(0,.03,.12));Z.localToWorld(m);BO.position.copy(m);BO.rotation.set(.05,0,.06*Math.sin(t*2.4));BO.scale.setScalar(.95)}else{BO.position.set(bo[0],bo[1],bo[2]);BO.rotation.set(bo[3],bo[4],bo[5]);BO.scale.setScalar(bo[6]);
   if(Z.visible&&s.p=='apaga'){const h=Z.worldToLocal(BO.position.clone()).add(V(-.17,-.13,-.08)),sh=V(.34,1.03,0),d=h.clone().sub(sh);if(d.length()>1.02)h.copy(sh).addScaledVector(d.normalize(),1.02);const A=AR[1],el_=sh.clone().lerp(h,.5).add(V(.10,-.16,.02));link(A.a,sh,el_,.125);link(A.b,el_,h,.112);A.e.position.copy(el_);A.h.position.copy(h);A.th.position.copy(h).add(V(-.02,.11,.08))}}}
 if(la){LAP.visible=true;if(la===2){const h=AR[1].h.position.clone().add(V(.02,.04,.05));Z.localToWorld(h);LAP.position.copy(h);LAP.rotation.set(.15,0,2.62+.10*Math.sin(t*5));LAP.scale.setScalar(.85)}else{LAP.position.set(la[0],la[1],la[2]);LAP.rotation.set(la[3],la[4],la[5]);LAP.scale.setScalar(la[6])}}
 if(Z.visible){const b_=Math.sin(t*2.4)*.012;body.scale.set(1-b_*.5,1+b_,1);HD.position.y=1.72+b_*1.5+(talkZ?env*.03:0);
  HD.rotation.set(-lk[1]*.2+(talkZ?Math.sin(t*6)*.025:0),lk[0]*.42+cam.position.x*.05+Math.sin(t*1.1)*.03,Math.sin(t*1.7)*.03);
  LG.forEach((l,j)=>{const hop=is('fuga')?.05*Math.max(0,Math.sin(t*12+(l.s>0?0:3.14))):0;l.b.position.set(l.s*.21,.09+hop+(sc=='esp'?.03*Math.sin(t*2+l.s):0),.07);l.b.rotation.x=sc=='esp'?.25:0;link(l.a,V(l.s*.18,.55,.02),V(l.b.position.x,l.b.position.y+.06,l.b.position.z-.03),.145)});
  const bl=(t*.37+.13)%1<.045||(t*.61+.4)%1<.03?.1:1;eyes.forEach(([g,q])=>{g.scale.y=x.e*(i==0&&a<.3?1:bl);g.scale.x=mix(1,x.e,.5);q.position.set(lk[0]*.045,cl(lk[1],-1,1)*.045,0)});brows.forEach((q,j)=>{const m=j?1:-1;q.position.y=.215+x.b+(talkZ?env*.012:0);q.rotation.z=Math.PI/2+m*x.r});
  mouth(x.w*(talkZ?1-env*.18:1),x.s,talkZ?.012+env*.12:x==E_.shock?.07:x==E_.happy?.05:0);cheek.forEach(q=>q.visible=false)}
 if(N.visible){nl.intensity=.4;N.position.y+=Math.sin(t*2.3)*.03;N.lookAt(mix(N.position.x,cam.position.x,.8),cam.position.y,cam.position.z);N.rotation.z+=Math.sin(t*1.9)*.07;nb.forEach((q,j)=>{const v=talkN?.02+env*.075*(.5+.5*Math.sin(t*31+j*1.7)):.012;q.scale.set(.02,v,.012)});const q=(t*.43)%1<.04?.15:1;ne.forEach(m=>m.scale.y=.045*q)}else nl.intensity=0;nl.position.set(0,0,.5);
 R.render(S,cam);o.drawImage(R.domElement,0,0,W,H);
 const vg=o.createRadialGradient(W/2,H*.45,H*.3,W/2,H*.5,H*.72);vg.addColorStop(0,'rgba(5,3,25,0)');vg.addColorStop(1,'rgba(5,3,25,.25)');o.fillStyle=vg;o.fillRect(0,0,W,H);
 if(cover){txt(cover[0],W/2,235,`900 ${cover[2]||140}px Poppins`,'#fff',30);txt(cover[1],W/2,410,`900 ${cover[3]||150}px Poppins`,'#ffd23d',32);return}
 if(t<3.4)qbox(t,t<.3?mix(.92,1,ss(0,.3,t)):1-ss(3.2,3.4,t)*.999);
 const sub=(s,y=400)=>txt(s,W/2,y,'800 50px Poppins','#fff',14),A_='#e0324a',B_='#5a4ad0',OP=['SEGUNDA','DOMINGO|À NOITE'];
 if(k=='escolha')opd(OP,pop(t-pal('escolha','segunda')),-1,A_,B_);if(k=='seg')opd(OP,1,0,A_,B_);if(k=='dom')opd(OP,1,1,A_,B_);
 if(k=='clima'){const w=ss(1.2,2.0,a),y0=640;o.save();o.globalAlpha=cl(a*4);o.fillStyle='rgba(8,6,40,.62)';o.strokeStyle='#8ae0ff';o.lineWidth=6;o.beginPath();o.roundRect(70,430,690,330,36);o.fill();o.stroke();o.restore();txt('RITMO DO CLIMA',415,492,'800 44px Poppins','#8ae0ff',10);o.save();o.beginPath();o.rect(86,500,658,250);o.clip();o.strokeStyle='#ffd23d';o.lineWidth=11;o.lineJoin='round';o.beginPath();for(let q=0;q<=658;q+=6){const f_=q/658,big_=70*Math.sin((f_*2+t*.18)*6.283)*(1-w),sm=13*Math.sin((f_*9+t*.8)*6.283);o.lineTo(86+q,y0-big_-sm)}o.stroke();o.restore();if(w>.5)pill('SEM MARTE',300,pop(a-1.6),'#ff3d5a',72);const m=t-pal('clima','2');if(m>0){big('2,4 MILHÕES',870,pop(m),'#ffd23d',104);big('DE ANOS',965,pop(m-.12),'#fff',72)}}
 if(k=='danca'){const g=ss(.06,.80,u);txt('NETUNO',300,300,'900 56px Poppins','#7ab4ff',14);txt('PLUTÃO',780,300,'900 56px Poppins','#ffc890',14);const m=(v,n)=>Math.min(n,Math.floor(v*n+1e-4)),a1=m(g,3),b1=m(g,2);o.save();txt(a1+(a1==1?' VOLTA':' VOLTAS'),300,385,'900 74px Poppins','#fff',16);txt(b1+(b1==1?' VOLTA':' VOLTAS'),780,385,'900 74px Poppins','#fff',16);o.restore()}
 if(k=='chuva'){if(u<.46)pill('JÚPITER 5x MAIS LEVE',235,pop(a-.9),'#e0701a',62);else pill('QUASE O DOBRO!',235,pop(a-du*.46),'#ff3d5a',80)}
 if(k=='mais'&&s._l)lab(s._l[0],s._l[1],s._l[2],.5,1,s._l[0]=='COMETA'?'#8ae0ff':'#ffb060',-52);
 if(k=='escudo')pill('ESCUDO?',235,pop(a-.9),'#2a8ad8',78);
 if(k=='fim'){const m=du-1.75;if(a>.3&&a<m)pill('SEGUE O ZÉ',235,pop(a-.3)*(1+.03*Math.sin(t*7)),'#ff3d5a',78);if(a>=m)opd(OP,pop(a-m),a>m+.35&&a<m+1.05?0:-1,A_,B_)}
 captions(i,t)};
function opd(l,k,sel,ca,cb){if(k<=0)return;o.save();o.translate(W/2,285);o.scale(k,k);[[l[0],-1,ca],[l[1],1,cb]].forEach(([s,d,c],i)=>{const on=sel==i,z=sel<0||on?1:.86;o.save();o.translate(d*238,0);o.scale(z*(on?1.04:1),z*(on?1.04:1));o.globalAlpha=sel<0||on?1:.55;o.fillStyle=c;o.strokeStyle='#fff';o.lineWidth=on?12:7;o.beginPath();o.roundRect(-186,-70,372,140,36);o.fill();o.stroke();o.fillStyle='#fff';o.textAlign='center';const p=s.split('|');o.font=`900 ${p.length>1?52:58}px Poppins`;p.forEach((q,j)=>o.fillText(q,0,p.length>1?-6+j*56:20));o.restore()});txt('ou',0,16,'900 50px Poppins','#ffd23d',14);o.restore()}
window.shots=st;draw(0);window.ready=true;
