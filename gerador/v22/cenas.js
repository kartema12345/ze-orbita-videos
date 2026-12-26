/* V22: e se Jupiter ficasse no lugar da Lua */
Object.assign(P,{ctrl:[[-.72,1.15,.1],[-.95,1.62,.2],[.56,.95,.36],[.42,1.1,.74],0,0],boia:[[-.66,.98,.2],[-.72,.86,.5],[.66,.98,.2],[.72,.86,.5],0,0],enj:[[-.6,.8,.25],[-.2,.8,.5],[.62,1.0,.3],[.2,1.36,.62],0,0],cel:[[-.55,.95,.4],[-.2,1.12,.82],[.55,.95,.4],[.24,1.12,.82],0,0],bravo:[[-.7,.86,-.02],[-.42,.66,.2],[.68,1.15,.05],[.88,1.6,.0],0,1],click:[[-.58,.78,.06],[-.5,.6,.24],[.68,1.15,.2],[.85,1.6,.4],0,0]});
const spd=[.15,-.36,.92].map((v,i,a)=>v/Math.hypot(...a));
const jupT=ptex((x,y,z)=>{const w=fb(x*2.6+3,y*7,z*2.6+1)-.5,q=y+w*.10,B_=[[-.95,[150,120,104]],[-.72,[196,160,130]],[-.55,[236,214,184]],[-.42,[176,112,74]],[-.24,[168,92,56]],[-.13,[246,232,208]],[.05,[250,240,220]],[.14,[186,104,62]],[.30,[158,84,52]],[.38,[240,220,190]],[.58,[206,166,130]],[.75,[176,140,118]],[.95,[140,114,104]]];let i=0;while(i<B_.length-2&&q>B_[i+1][0])i++;let k=lm(B_[i][1],B_[i+1][1],ss(B_[i][0],B_[i+1][0],q));k=lm(k,[255,246,228],Math.max(0,fb(x*5+2,y*22,z*5)-.52)*1.7);k=lm(k,[120,62,40],Math.max(0,fb(x*7+9,y*30,z*7)-.56)*1.3);
 const dx=Math.asin(cl(x*spd[2]-z*spd[0],-1,1)),dy=(y-spd[1]),f=x*spd[0]+z*spd[2],d=Math.hypot(dx/.27,dy/.13);if(f>0&&d<1.45){if(d<1)k=lm([206,70,36],[226,112,70],d*d*.9+.35*Math.sin(d*16+Math.atan2(dy,dx)*2)*.5);else k=lm([255,238,214],k,(d-1)/.45)}return k},1536,768);
const mkJ=(p,r,x,y,z,em=.38)=>{const q=new T.Mesh(new T.SphereGeometry(1,96,64),new T.MeshStandardMaterial({map:jupT,roughness:1,fog:false,emissive:0xffffff,emissiveMap:jupT,emissiveIntensity:em}));q.scale.set(r,r*.94,r);q.position.set(x,y,z);p.add(q);return q};
/* agua do mar */
const agM=new T.ShaderMaterial({transparent:true,uniforms:{t:{value:0},bh:{value:0},c1:{value:new T.Color()},c2:{value:new T.Color()},rf:{value:new T.Color()},rx:{value:0},fo:{value:1}},vertexShader:`varying vec3 w;varying float h;uniform float t,bh;void main(){vec3 p=position;float a=.055*sin(p.x*1.5+t*2.2)+.045*sin(p.z*2.1-t*1.9+p.x*.6)+.03*sin(p.x*3.7-p.z*2.9+t*3.1);float g=exp(-pow(p.x-1.,2.)/70.-pow(p.z+17.,2.)/26.);h=a;p.y+=a*(1.+smoothstep(4.,24.,-p.z)*2.)+bh*g*(1.+.05*sin(p.x*2.+t*4.));w=vec3(p.x,g*bh,p.z);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:`varying vec3 w;varying float h;uniform float t,rx,fo;uniform vec3 c1,c2,rf;void main(){float d=smoothstep(2.,26.,-w.z);vec3 c=mix(c1,c2,d*.75);float r=sin(w.x*4.+sin(w.z*2.6+t*1.7)*1.5)+sin(w.z*7.-t*3.+w.x*1.3);c+=.05*r*(1.-d);float s=smoothstep(.55,1.,sin(w.z*(5.-3.*d)+t*2.5+sin(w.x*1.4+t)*1.3))*exp(-pow((w.x-rx*(-w.z/40.))/(1.2+.16*-w.z),2.));c=mix(c,rf,s*.6);float f=smoothstep(.93,1.,sin(w.x*2.2+sin(w.z*1.7+t)*2.)*.5+.5)*smoothstep(.02,.1,h);c=mix(c,vec3(1.),f*.7*fo);float fg=smoothstep(.55,.95,sin(w.z*3.+w.x*.7*sin(w.x*.5)+t*5.)*.5+.5)*smoothstep(.6,3.,w.y);c=mix(c,vec3(1.),fg*.45*fo);gl_FragColor=vec4(c,.94);
#include <colorspace_fragment>
}`});
const Pr=mk('pra');gnd(Pr,0xf2cf8a,.5,0,5);
const AG=new T.Mesh((()=>{const g=new T.PlaneGeometry(80,60,200,160);g.rotateX(-Math.PI/2);g.translate(0,0,-22);return g})(),agM);AG.renderOrder=3;Pr.add(AG);
const JP=mkJ(Pr,10.3,3.2,10.6,-48),JF=face(JP,1);JF.rotation.y=-.05;
const JN=new T.Mesh(new T.SphereGeometry(1,64,48),bas(0x05030c,{fog:false}));Pr.add(JN);
const anT=canv(512,512,g=>{const r=g.createRadialGradient(256,256,168,256,256,256);r.addColorStop(0,'rgba(255,120,40,0)');r.addColorStop(.06,'rgba(255,150,70,1)');r.addColorStop(.13,'rgba(255,110,40,.55)');r.addColorStop(.4,'rgba(200,60,30,.16)');r.addColorStop(1,'rgba(120,20,30,0)');g.fillStyle=r;g.fillRect(0,0,512,512)});
const AN=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:anT,transparent:true,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false}));Pr.add(AN);
const SOL=glow(0xfff2c0,13,Pr,0,0,-62,1),SOL2=glow(0xffffff,6,Pr,0,0,-61.5,1);
const luT=ptex((x,y,z)=>{let v=.62+.5*(fb(x*3,y*3,z*3)-.5);const m=fb(x*1.6+5,y*1.6,z*1.6+2);if(m>.52)v*=.72;return[v*250,v*246,v*238]},512,256);
const LU=pl(luT,Pr,{fog:false,emissive:0xffffff,emissiveMap:luT,emissiveIntensity:.5});
const palm=(p,x,z,h,ln)=>{const g=new T.Group();g.position.set(x,0,z);p.add(g);const c=[0,.33,.66,1].map(v=>V(ln*v*v*h*.45,h*v,0)),k=new T.CatmullRomCurve3(c),tr=new T.Mesh(new T.TubeGeometry(k,24,.13,10),M(0x9a6a3c,.95));tr.castShadow=true;g.add(tr);for(let i=0;i<9;i++){const w=k.getPoint(i/9);el(M(0x7a4f2a,.95),w.x,w.y,0,.155,.03,.155,g)}const t=new T.Group();t.position.copy(c[3]);g.add(t);const lf=M(0x1fa04a,.7,{side:2}),l2=M(0x3ac05a,.7,{side:2});for(let i=0;i<9;i++){const a=i/9*6.283,s=new T.Shape();s.moveTo(0,0);for(let j=1;j<=7;j++){s.lineTo(j*.2,.2*Math.sin(j/7.6*3.14)+.07);s.lineTo(j*.2+.05,.12*Math.sin(j/7.6*3.14))}for(let j=7;j>=1;j--){s.lineTo(j*.2+.05,-.12*Math.sin(j/7.6*3.14));s.lineTo(j*.2,-.2*Math.sin(j/7.6*3.14)-.07)}const q=new T.ShapeGeometry(s),ps=q.attributes.position;for(let j=0;j<ps.count;j++){const X=ps.getX(j);ps.setZ(j,.35*X-.42*X*X-Math.abs(ps.getY(j))*.4)}q.rotateX(-Math.PI/2);q.computeVertexNormals();const m=new T.Mesh(q,i%2?lf:l2);m.rotation.y=a;m.castShadow=true;t.add(m)}for(let i=0;i<3;i++)el(M(0x6a3f1c,.8),.14*Math.cos(i*2.1),-.1,.14*Math.sin(i*2.1),.1,null,null,t);g.userData.t=t;return g};
const PL_=[palm(Pr,-2.35,-4.6,3.3,.35),palm(Pr,2.9,-6.2,3.5,-.35),palm(Pr,-3.6,-9,3.8,.5)];
/* guarda-sol boiando */
const GU=new T.Group();Pr.add(GU);{const c=[0xff3d5a,0xffffff];for(let i=0;i<10;i++){const q=new T.Mesh(new T.ConeGeometry(.85,.4,4,1,true,i*.6283,.6283),M(c[i%2],.7,{side:2}));q.castShadow=true;q.position.y=.9;GU.add(q)}link(cy(wood,GU),V(0,-.4,0),V(0,1.1,0),.03)}
/* vulcao que nasce na praia e em Io */
const vul=(p,x,z,h,r,c)=>{const g=new T.Group();g.position.set(x,0,z);p.add(g);const q=new T.Mesh(new T.CylinderGeometry(r*.24,r,h,22,8),M(c,.95,{flatShading:true})),a=q.geometry.attributes.position;for(let j=0;j<a.count;j++){const k=.9+.25*fb(a.getX(j)*1.2+x,a.getY(j)*1.3,a.getZ(j)*1.2);a.setX(j,a.getX(j)*k);a.setZ(j,a.getZ(j)*k)}q.geometry.computeVertexNormals();q.position.y=h/2;q.castShadow=true;g.add(q);const l=new T.Mesh(new T.CylinderGeometry(r*.23,r*.23,.1,20),bas(0xffc040));l.position.y=h;g.add(l);for(let i=0;i<4;i++){const an=i*1.5+.5,P0=[0,.3,.6,.9].map(v=>V(Math.cos(an+.2*Math.sin(v*6))*r*(.24+.76*v)*1.06,h*(1-v)+.04,Math.sin(an+.2*Math.sin(v*6))*r*(.24+.76*v)*1.06));g.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(P0),20,.07*r*.6,8),bas(0xff6a1a)))}glow(0xff7a20,r*2.6,g,0,h,.4,.8);g.userData.h=h;return g};
const VU=vul(Pr,-2.0,-8.5,4.3,2.6,0x6a3a2c);
/* Io */
const Io=mk('io');gnd(Io,0xeac23a,1.0,5,31,{map:canv(512,512,g=>{g.fillStyle='#fff';g.fillRect(0,0,512,512);for(let i=0;i<70;i++){g.fillStyle=['rgba(214,96,30,.35)','rgba(255,250,210,.5)','rgba(120,70,30,.3)'][i%3];g.beginPath();g.ellipse(h2(i,1)*512,h2(i,2)*512,8+34*h2(i,3),6+20*h2(i,4),i,0,7);g.fill()}})});rocks(Io,0xb87a24,16,12);mts(Io,[0xc89a34,0xa87428,0xd8b04a],8,9,5);mkJ(Io,12,-7,13.5,-50,.3);
const VI=[vul(Io,-1.9,-6,2.6,1.7,0x8a5a24),vul(Io,2.3,-8,3.4,2.0,0x9a6426),vul(Io,.4,-13,4.2,2.6,0x7a4a20)];
const MO=new T.Mesh(new T.SphereGeometry(1,64,40),M(0xe2b433,.95));MO.castShadow=MO.receiveShadow=true;Io.add(MO);
const RU=new T.Group();Io.add(RU);{rb(whi,.34,2.6,.08,.03,0,1.3,0,RU);for(let i=0;i<=10;i++)rb(i%5?dk:redM,i%5?.14:.26,.035,.1,.01,.0,i*.26,.01,RU);plate('100 m','#ff3d5a',.95,RU,0,2.86,.08,512,170,120);RU.position.set(1.28,0,.6)}
const PD=new T.Group();Io.add(PD);{rb(M(0x4a7ae0,.4),.62,2.6,.5,.04,0,1.3,0,PD);const l=[];for(let i=0;i<15;i++)for(let j=0;j<4;j++)l.push([-.21+j*.14,.18+i*.165,.26,.085,.1,.02,0,0,0,h2(i,j)>.35?0xffe08a:0x2a3a6a]);inst(BG,bas(0xffffff),l,PD);PD.position.set(-1.25,0,.5)}
/* espaco: Jupiter, Terra em orbita, cinturoes e sonda */
const Es=mk('esp');const JE=mkJ(Es,1.55,0,2.0,0,.22),TE=pl(earT,Es,{emissive:0x0a1a40});const TF=face(TE,1),TH=glow(0x5ab4ff,1,Es,0,0,0,.35);
const OR=new T.Group();Es.add(OR);{const q=new T.Mesh(new T.TorusGeometry(1,.0065,8,140),bas(0x8ae0ff,{transparent:true,opacity:.75}));q.rotation.x=Math.PI/2;OR.add(q)}OR.position.set(0,2,0);OR.rotation.x=.42;OR.rotation.z=.1;
const CT=new T.Group();Es.add(CT);[[1.95,.16,0x8a5aff,.34],[2.25,.2,0x4a8aff,.24],[2.6,.22,0xc04aff,.16]].forEach(([r,w,c,o_])=>{const q=new T.Mesh(new T.TorusGeometry(r,w,14,90),bas(c,{transparent:true,opacity:o_,blending:T.AdditiveBlending,depthWrite:false}));q.rotation.x=Math.PI/2;q.scale.z=.7;CT.add(q)});CT.position.set(0,2,0);CT.rotation.set(.35,0,.14);
const EL=new T.InstancedMesh(new T.SphereGeometry(1,8,6),bas(0xe8d0ff,{blending:T.AdditiveBlending,transparent:true}),260);EL.frustumCulled=false;S.add(EL);
const sonda=(n,w,l)=>{const g=new T.Group();S.add(g);const b=new T.Mesh(new T.CylinderGeometry(.26,.26,.34,6),M(0xd8a83a,.35,{metalness:.5}));b.castShadow=true;g.add(b);const a=new T.Mesh(new T.SphereGeometry(.24,30,12,0,6.283,0,1.1),M(0xf4f6ff,.35,{side:2}));a.position.y=.3;a.rotation.x=Math.PI;g.add(a);for(let i=0;i<n;i++){const h=new T.Group();h.rotation.y=i/n*6.283+(n==3?.5:0);g.add(h);rb(M(0x2348c8,.3,{metalness:.3}),l,.03,w,.01,.32+l/2,0,0,h);for(let k=0;k<5;k++)rb(whi,.018,.035,w,.004,.32+l*(k+.5)/5,0,0,h)}return g};
const JU_=sonda(3,.34,1.15),CLI=sonda(2,.42,1.5);const LEN=new T.Group();JU_.add(LEN);{const q=new T.Mesh(new T.CylinderGeometry(.1,.1,.2,24),dk);q.rotation.x=Math.PI/2;LEN.add(q);el(M(0x4ac8ff,.05,{emissive:0x1a6a9a,emissiveIntensity:.7}),0,0,.1,.075,.075,.04,LEN);LEN.position.set(0,.02,.32);LEN.scale.setScalar(1.7)}
/* Europa em corte */
const Eu=mk('eur');mkJ(Eu,10,6,16.5,-50,.25);const oT=canv(64,512,g=>{const r=g.createLinearGradient(0,0,0,512);r.addColorStop(0,'#3ad0ff');r.addColorStop(.35,'#1a7ae0');r.addColorStop(1,'#0a1c70');g.fillStyle=r;g.fillRect(0,0,64,512)});
const EG=new T.Group();Eu.add(EG);{const q=new T.Mesh(new T.PlaneGeometry(24,4.2),bas(0xffffff,{map:oT}));q.position.set(0,.25,-1.2);EG.add(q);const ic=M(0xbfe4ff,.25,{emissive:0x3a9ae0,emissiveIntensity:.3});for(let i=0;i<13;i++)rb(ic,1.22,.72+.16*h2(i,2),3.6,.1,(i-6)*1.2,2.42+.05*h2(i,4),-1.1,EG);for(let i=0;i<9;i++){const a=-4+i,l=[];for(let j=0;j<=6;j++)l.push(V(a+(h2(i,j)-.5)*.5,2.85+.04*h2(j,i),.6-j*.55));EG.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(l),20,.035,6),M(0xb05a3a,.9)))}const fl=M(0x3a2a5a,.95);for(let i=0;i<14;i++)el(fl,(i-6.5)*.7,-1.0+.2*h2(i,3),-.6,.7,.45+.35*h2(i,1),.6,EG);for(const[x,h]of[[-1.15,1.0],[.25,.7],[1.25,1.15]]){const c=new T.Mesh(new T.CylinderGeometry(.07,.24,h,12),M(0x6a4030,.95));c.position.set(x,-.45+h/2,-.4);EG.add(c);glow(0xff8a30,1.1,EG,x,-.45+h,-.2,.8)}}
const EF=mk('eufa');{const g=gnd(EF,0xdff0fa,.7,0,8,{roughness:.4});rocks(EF,0xcfeaff,14,20);for(let i=0;i<7;i++){const l=[];for(let j=0;j<=8;j++)l.push(V(-3+i*1.05+(h2(i,j)-.5)*.7,.1,1-j*1.5));EF.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(l),30,.05,6),M(0xb86a48,.9)))}mkJ(EF,10,-3.5,11,-48,.3)}
/* bolhas */
const BU=new T.InstancedMesh(new T.SphereGeometry(1,12,8),bas(0xd8f6ff,{transparent:true,opacity:.6}),70);BU.frustumCulled=false;S.add(BU);
const d3_=new T.Object3D();const pin=(m,i,x,y,z,s,sx)=>{d3_.position.set(x,y,z);d3_.scale.set(Math.max(s*(sx||1),.0001),Math.max(s,.0001),Math.max(s,.0001));d3_.rotation.set(0,0,0);d3_.updateMatrix();m.setMatrixAt(i,d3_.matrix)};
/* borrifo */
const SP_=new T.InstancedMesh(new T.SphereGeometry(1,10,8),M(0xe8fbff,.2,{emissive:0x7ad0ff,emissiveIntensity:.35}),90);SP_.frustumCulled=false;S.add(SP_);
/* controle, boia, celular */
const RC=new T.Group();Z.add(RC);{rb(dk,.17,.42,.09,.04,0,0,0,RC);el(M(0xff2040,.3,{emissive:0xff2040,emissiveIntensity:1}),0,.1,.05,.055,.055,.03,RC);for(let i=0;i<6;i++)el(whi,-.035+(i%2)*.07,-.02-(i/2|0)*.06,.048,.02,.02,.012,RC);link(cy(met,RC),V(.05,.2,0),V(.09,.46,0),.01);el(redM,.09,.47,0,.025,null,null,RC)}
const BOI=new T.Group();Z.add(BOI);{const q=new T.Mesh(new T.TorusGeometry(.56,.17,20,60),new T.MeshStandardMaterial({map:canv(512,32,g=>{for(let i=0;i<10;i++){g.fillStyle=i%2?'#ffffff':'#ff3d6a';g.fillRect(i*51.2,0,52,32)}}),roughness:.35}));q.rotation.x=Math.PI/2;q.castShadow=true;BOI.add(q);BOI.position.y=.72}
const CEL=new T.Group();Z.add(CEL);const TLA=bas(0x8ad8ff);{rb(dk,.52,.34,.05,.04,0,0,0,CEL);const q=new T.Mesh(new T.PlaneGeometry(.45,.27),TLA);q.position.z=-.03;q.rotation.y=Math.PI;CEL.add(q);el(M(0x4a5a8a,.1),.17,.09,.03,.045,.045,.015,CEL);el(M(0x4a5a8a,.1),.17,-.02,.03,.045,.045,.015,CEL)}
const ESP=new T.Mesh(new T.TorusGeometry(.5,.05,10,50),bas(0xffffff,{transparent:true,opacity:.85}));ESP.rotation.x=Math.PI/2;S.add(ESP);
const sk0=skin.color.clone();
const dia=[0x2a86e0,0xc4ecff,0,0,0xfff0d4,3.1,-3.5,6,6,0xeaf6ff,0xd8b070,1.1,.4],noi=[0x050316,0x3a1420,1.3,.4,0xffa070,.9,-2,4,5,0x6a78c8,0x3a2030,.75,.16];
const CF={pra:dia,io:[0x04030e,0x3a2408,1.2,.3,0xfff0d0,3.1,-4,6,5,0xffe8b0,0xa86a20,.8,.28],esp:[0x040216,0x120a3a,1.8,1.0,0xfff4e4,3.2,-5,4,6,0xb0b8ff,0x2a2a6a,.55,.22],eur:[0x030212,0x0c1a40,1.6,.5,0xfff4e4,2.7,-4,6,6,0xd0e8ff,0x2a5a9a,.9,.3],eufa:[0x030212,0x10204a,1.6,.5,0xfff4e4,2.8,-4,5,6,0xd0e8ff,0x6a90c0,.8,.3]};
const SH=[
{s:'pra',k:'abre',c:[-.1,1.95,7.0,.05,2.0,0],d:[0,1.9,5.7,.05,1.85,0],p:'ctrl',x:'shock',nN:1,w:[.62,.72]},
{s:'pra',k:'quarenta',c:[-.3,2.1,8.6,.1,2.5,0],d:[.1,2.1,7.8,.1,2.45,0],p:'ctrl',x:'worry',N:[.98,2.35,.6,.62],w:[.72,.85]},
{s:'pra',k:'sobe',c:[0,1.95,5.4,0,1.75,0],d:[0,2.0,4.7,0,1.75,0],p:'shrug',x:'smug',nN:1,w:[.85,1.38]},
{s:'pra',k:'puxa',c:[-.6,2.5,11.5,.2,3.0,0],d:[.3,2.4,10.2,.2,3.0,0],p:'boia',x:'shock',N:[1.25,2.6,1.2,.7],w:[1.3,1.7],bo:1},
{s:'pra',k:'boia',c:[.2,3.0,5.4,0,2.55,0],d:[0,3.0,4.7,0,2.6,0],p:'boia',x:'happy',nN:1,w:[1.7,1.7],bo:1},
{s:'io',k:'cem',c:[-.5,2.3,11.6,0,1.95,0],d:[.3,2.2,10.6,0,1.95,0],p:'fall',x:'shock',N:[.45,3.95,.8,.42]},
{s:'io',k:'enjoo',c:[.1,1.9,5.0,0,1.6,0],d:[0,1.85,4.5,0,1.6,0],p:'enj',x:'worry',nN:1},
{s:'io',k:'vulcoes',c:[-.4,2.2,8.4,.1,1.95,0],d:[.3,2.1,7.4,.1,1.95,0],p:'panic',x:'shock',N:[.95,2.5,.7,.52]},
{s:'pra',k:'vul',c:[.3,2.2,6.6,-.15,2.05,0],d:[.1,2.2,6.0,-.15,2.1,0],p:'hips',x:'smug',nN:1,w:[.35,.35]},
{s:'esp',k:'lua',c:[-1.6,1.9,7.8,-1.25,1.6,1.2],d:[.3,2.6,15,0,2.05,0],N:[1.35,4.0,1.6,.75]},
{s:'esp',k:'moro',c:[.3,1.9,7.2,0,1.6,0],d:[-.1,1.8,6.2,0,1.65,0],p:'shrug',x:'shock',nN:1},
{s:'esp',k:'volta',c:[0,3.2,15.5,0,2.1,0],d:[0,3.0,14.8,0,2.1,0],N:[-1.35,.7,1.6,.7],al:{s:'pra',k:'poe',c:[.2,2.1,7.2,.1,2.3,0],d:[0,2.1,6.8,.1,2.3,0],p:'point',x:'flat',nN:1,w:[.45,.45]}},
{s:'pra',k:'escuro',c:[.1,1.85,4.5,0,1.7,0],d:[0,1.8,4.0,0,1.7,0],p:'panic',x:'shock',nN:1,w:[.45,.45],no:1},
{s:'pra',k:'ecl',c:[-.4,2.1,9.2,.1,2.9,0],d:[.3,2.1,8.4,.1,2.85,0],p:'cheeks',x:'worry',N:[1.0,2.3,.6,.62],w:[.45,.5],no:1},
{s:'pra',k:'cel',c:[.3,1.9,5.2,0,1.6,0],d:[0,1.85,4.6,0,1.6,0],p:'cel',x:'happy',nN:1,w:[.45,.45],no:1},
{s:'esp',k:'rad',c:[-.5,2.3,10.5,0,2.0,0],d:[.4,2.1,9.0,0,1.95,0],N:[-1.05,3.05,2,.5]},
{s:'pra',k:'nada',c:[-.1,2.1,8.8,.1,2.7,0],d:[0,2.0,8.0,.1,2.7,0],p:'bravo',x:'angry',nN:1,w:[.5,.5]},
{s:'eur',k:'europa',c:[-.4,2.1,10.4,0,2.05,0],d:[.2,2.0,9.4,0,2.0,0],p:'point',x:'happy',N:[1.05,3.45,.5,.5]},
{s:'eufa',k:'praia',c:[.1,1.9,5.2,0,1.6,0],d:[0,1.85,4.6,0,1.6,0],p:'boia',x:'happy',nN:1,bo:1},
{s:'eur',k:'dobro',c:[.3,1.9,9.4,0,2.0,0],d:[-.2,2.0,10.2,0,2.05,0],p:'boia',x:'shock',N:[1.25,3.8,.5,.46],bo:1},
{s:'pra',k:'fim',c:[.15,1.95,6.4,0,1.85,0],d:[-.05,1.9,5.4,.05,1.72,0],p:'click',x:'worry',nN:1,w:[.62,.62]}];
const st=L.map((l,i)=>i?l.t-.12:0);st.push(D.frames/D.fps);
/* FRAME */
window.draw=(f,cover)=>{const t=f/D.fps;let i=0;while(i<SH.length-1&&t>=st[i+1])i++;let s=SH[i],a=t-st[i],du=st[i+1]-st[i];if(s.al){const m=L[i].d*.47+.12;if(a>=m){s=s.al;a-=m;du-=m}else du=m}
 const u=cl(a/du),k=s.k,sc=s.s,env=(D.env[f]||0)*.6+(D.env[f+1]||0)*.4,e=u*(1.6-.6*u),is=(...l)=>l.includes(k);is0=is('vul','vulcoes');
 for(const n in sets)sets[n].visible=n==sc;const wz=L[i].w!='n',on=t>=L[i].t-.03&&t<L[i].t+L[i].d,talkZ=wz&&on,talkN=!wz&&on;
 const ee=k=='lua'?ss(.15,.9,u):e,cp=s.c.map((v,j)=>mix(v,s.d[j],ee)),po=V(cp[0],cp[1],cp[2]),lo=V(cp[3],cp[4],cp[5]);if(cover){po.y+=.35;lo.y+=.42;po.z+=.5}po.sub(lo).multiplyScalar(1.08).add(lo);po.lerp(lo,.12*Math.exp(-a*7)*(i?1:0));
 const tv=a-(du-1.0),t2=k=='fim'?a-(du-.62):-9,tc=a-1.32;let sk={abre:.012+.05*Math.exp(-a*3),puxa:.03,cem:.02,vulcoes:.03,rad:.012}[k]||0;if(k=='vul'&&tv>0)sk=.02+.08*Math.exp(-tv*2.5);if(t2>0)sk=.05*Math.exp(-t2*4);
 po.x+=Math.sin(t*61)*sk+Math.sin(t*.9)*.03;po.y+=Math.cos(t*53)*sk+Math.sin(t*.7)*.02;cam.position.copy(po);cam.up.set(k=='enjoo'?Math.sin(t*2.2)*.09:0,1,0);cam.lookAt(lo);cam.updateMatrixWorld();sky.position.copy(cam.position);
 const no=s.no,c=no?noi:CF[sc];U.a.value.set(c[0]);U.b.value.set(c[1]);U.s.value=c[2];U.n.value=c[3];U.t.value=t;U.be.value=0;key.color.set(c[4]);key.intensity=c[5];key.position.set(c[6],c[7],c[8]);key.target.position.set(0,1,0);hemi.color.set(c[9]);hemi.groundColor.set(c[10]);hemi.intensity=c[11];S.environmentIntensity=c[12];S.fog=null;rim.color.set(no?0xff8a50:0x9ab0ff);rim.intensity=no?2.6:1.6;lamp.intensity=no?1.6:.25;nl.distance=3;
 for(const q of[...FL_,...FM,EL,JU_,CLI,BU,SP_,ESP,duck,RC,BOI,CEL])q.visible=false;FOG.intensity=0;scf.visible=false;FM.forEach(q=>q.material.color.set(0x2a2024));
 let WY=s.w?mix(s.w[0],s.w[1],k=='sobe'?ss(.45,1,u):u):0;
 /* praia */
 let jup=1;if(sc=='pra'){if(k=='fim'){jup=t2>0?1:tc>0?0:1;const lk_=ss(tc>0?0:9,tc>0?.7:10,tc);WY=mix(.62,.12,tc>0?lk_:0);if(t2>0)WY=mix(.12,.62,ss(0,.35,t2))}
  AG.position.y=WY;agM.uniforms.t.value=t;agM.uniforms.bh.value=k=='puxa'?mix(1.2,6.2,ss(0,1,u)):is('boia','sobe')?2.2:is('abre','quarenta','fim')&&jup?1.0:0;agM.uniforms.c1.value.set(no?0x0c1a40:0x18b4c8);agM.uniforms.c2.value.set(no?0x2a1430:0x0f6ec0);agM.uniforms.rf.value.set(no?0xff7a40:jup?0xffd8a0:0xffffff);agM.uniforms.rx.value=3;agM.uniforms.fo.value=no?.25:1;
  JP.visible=!no&&!!jup;JF.visible=k=='nada';JN.visible=AN.visible=!!no;JP.scale.set(10.3,9.7,10.3).multiplyScalar(t2>0?pop(t2+.05):k=='abre'?1+.03*Math.exp(-a*4)*Math.sin(a*20):1);JP.position.set(is('puxa','nada')?1.2:k=='quarenta'?2.6:2.7,is('ecl','quarenta','puxa')?13:k=='nada'?14.2:is('abre','fim')?11.6:10.8,-48);if(k=='boia')JP.position.y=12.5;JP.rotation.y=k=='nada'?2.7:.1+t*.012;JF.rotation.y=-JP.rotation.y-.05;JP.rotation.z=.05;
  JN.position.set(k=='ecl'?1.2:2.2,k=='ecl'?14.5:11.5,-48);JN.scale.setScalar(10.1);AN.position.copy(JN.position);AN.position.z=-47;AN.scale.setScalar(10.1/168*256*2*1.005);
  SOL.visible=SOL2.visible=k=='poe';if(k=='poe'){const q=ss(0,.95,u);SOL.position.set(mix(-8.5,-1.5,q),16,-62);SOL2.position.set(SOL.position.x,16,-61.5);const dk_=ss(.55,1,u);U.a.value.lerp(new T.Color(0x0a0a30),dk_*.85);U.b.value.lerp(new T.Color(0x6a3040),dk_*.8);key.intensity*=1-.65*dk_;hemi.intensity*=1-.4*dk_;agM.uniforms.c1.value.lerp(new T.Color(0x0c1a40),dk_*.8);agM.uniforms.c2.value.lerp(new T.Color(0x2a1430),dk_*.8);JP.material.emissiveIntensity=.38*(1-.75*dk_)}else JP.material.emissiveIntensity=.38;
  LU.visible=k=='quarenta'||(k=='fim'&&!jup);LU.scale.setScalar(k=='quarenta'?.25*pop(a-.9)+.001:.85*pop(tc)+.001);LU.position.set(k=='quarenta'?-5.6:-4.3,k=='quarenta'?11.2:8.9,-40);LU.rotation.y=2;
  PL_.forEach((g,j)=>{g.visible=!(k=='vul'&&j!=1)&&!(is('nada','ecl')&&j==0);g.rotation.z=(j==1?.06:-.09)+.03*Math.sin(t*1.6+j)+(jup?-.05:0);g.userData.t.rotation.set(-.12,.1*Math.sin(t+j),.06*Math.sin(t*2.1+j))});GU.visible=is('abre','sobe','quarenta','fim');GU.position.set(k=='quarenta'?1.5:1.25,WY+.02+.06*Math.sin(t*2.2),-1.9);GU.rotation.set(.25*Math.sin(t*1.3),t*.3,.75+.15*Math.sin(t*1.7));
  FL_.forEach(q=>q.material.blending=k=='vul'?T.NormalBlending:T.AdditiveBlending);VU.visible=k=='vul'&&tv>-.45;VU.position.y=mix(-5,-.1,ss(-.45,.35,tv));if(VU.visible&&tv>0){fogo(0,60,-2.0,4.2,-8.2,1.5,3.0,t*1.1,ss(0,.3,tv)*1.5);fumo(-2.0,5.4,-8.3,t*.8,.55*ss(.1,.5,tv),5);FOG.color.set(0xff7a30);FOG.distance=14;FOG.position.set(-1.6,3.2,-2.5);FOG.intensity=26*ss(0,.2,tv)}
  if(is('abre','puxa','boia')||t2>0||(k=='sobe'&&u>.4)){SP_.visible=true;const w=k=='puxa'?3:1.1;for(let j=0;j<90;j++){const v=(h2(j,1)+t*(.55+.4*h2(j,2)))%1,x=(h2(j,3)-.5)*2*(k=='puxa'?2.6:1.5);pin(SP_,j,Math.abs(x)<.55&&k!='puxa'?x+(x<0?-.5:.5):x,WY+1.5*v*(1.25-v)*w*.9,-.4-1.4*h2(j,4)-(k=='puxa'?5*h2(j,6):0),(.018+.04*h2(j,5)**2)*(1-v))}SP_.instanceMatrix.needsUpdate=true}}
 /* ze */
 Z.visible=!!s.p;N.visible=!s.nN&&!cover;if(N.visible){N.position.set(...s.N.slice(0,3));N.scale.setScalar(s.N[3])}
 Z.scale.setScalar(1);Z.position.set(0,0,0);Z.rotation.set(0,0,0);skin.color.copy(sk0);BOI.visible=!!s.bo;let floats=0;
 if(sc=='pra'&&s.bo){Z.position.y=WY-.72+.07*Math.sin(t*2.4);Z.rotation.set(0,.12*Math.sin(t*.9),.09*Math.sin(t*1.8));floats=1}
 if(k=='puxa')Z.position.x=-.35;
 if(k=='sobe')Z.position.y=.06*ss(.6,1,u);
 if(sc=='pra'&&WY>.3){ESP.visible=true;const y=WY-Z.position.y,r=s.bo?.78:y>1.15?.4:y>.35?.45:.42;ESP.position.set(Z.position.x,WY+.05,0);ESP.scale.set(r*2.1,r*2.0,1).multiplyScalar(1+.05*Math.sin(t*5));ESP.material.opacity=no?.35:.8}
 /* io */
 VI.forEach(v=>v.visible=k!='cem');MO.visible=is('cem','enjoo');RU.visible=PD.visible=k=='cem';
 if(k=='cem'){const h=1.38+1.2*Math.sin(a*2.7-1.45);MO.scale.set(.95+.12*h,h,.95);MO.position.set(0,0,.3);Z.scale.setScalar(.42);Z.position.set(0,h-.03,.3);Z.rotation.z=.08*Math.sin(a*5)}
 if(k=='enjoo'){const h=.3+.28*Math.sin(t*3);MO.scale.set(2.6,.5+h,2.2);MO.position.set(0,-.35,0);Z.position.y=h+.1;Z.rotation.z=.07*Math.sin(t*2.2);skin.color.lerp(new T.Color(0x8ac04a),.6*ss(0,.7,a))}
 if(k=='vulcoes'){VI.forEach((v,j)=>{const p=v.position,h=v.userData.h,q=ss(j*.35,j*.35+.4,a);fogo(j*30,30,p.x,h-.05,p.z+.3,1.1+.25*j,3.0+j*.7,t*(1+.1*j),q*1.25)});fumo(-1.9,4.4,-6,t*.8,.4*ss(.5,1,a),3);Z.position.y=.16*Math.abs(Math.sin(t*9));Z.position.x=-.2;FOG.color.set(0xff7a30);FOG.distance=12;FOG.position.set(0,2.5,-2.5);FOG.intensity=16*ss(.1,.5,a)}
 /* espaco */
 if(sc=='esp'){const W_=is('lua','volta');JE.visible=true;JE.position.set(0,2,0);JE.scale.set(1.55,1.46,1.55);JE.rotation.set(.1,.15+t*.12,.05);OR.visible=W_;OR.scale.setScalar(2.05);TH.material.color.set(0x5ab4ff);TE.visible=TH.visible=k!='rad';TF.visible=k!='moro';CT.visible=k=='rad';TF.userData.ey.forEach(q=>q.scale.y=(t*.5)%1<.05?.1:1);
  if(W_){const an=k=='lua'?mix(2.2,3.3,u):1.2+6.283*ss(.03,.97,u),v=V(Math.cos(an)*2.05,0,Math.sin(an)*2.05).applyEuler(OR.rotation);TE.position.copy(OR.position).add(v);TE.scale.setScalar(.34);TE.rotation.set(0,0,0);if(k=='lua'){TE.scale.setScalar(mix(.5,.34,ee))}TH.position.copy(TE.position);TH.scale.setScalar(TE.scale.x*3.4)}
  if(k=='moro'){JE.position.set(2.2,6.4,-20);JE.scale.set(7,6.6,7);TE.position.set(0,-1.28,0);TE.scale.setScalar(1.42);TE.rotation.set(t*.25,.4,0);TH.position.copy(TE.position);TH.position.z=-1.6;TH.scale.setScalar(5.6);Z.position.y=.08;Z.position.y+=.0}
  if(k=='rad'){JE.position.set(.2,2.1,-3);JE.scale.set(1.9,1.8,1.9);CT.position.copy(JE.position);CT.scale.setScalar(1.12);JU_.visible=true;JU_.position.set(.05+.05*Math.sin(t*17)*u,1.75+.06*Math.sin(t*2),2.4);JU_.rotation.set(.55,.35+.25*Math.sin(t*.8),.12*Math.sin(t*1.4));JU_.scale.setScalar(1.0);EL.visible=true;for(let j=0;j<260;j++){const v=(h2(j,1)+t*(.7+.6*h2(j,2)))%1;pin(EL,j,mix(-4.5,4.5,v),2+(h2(j,3)-.5)*5.4,2.4+(h2(j,4)-.5)*3.5,.012+.014*h2(j,5),6)}EL.instanceMatrix.needsUpdate=true;if(a>.9){TH.visible=true;TH.material.color.set(0xffb060);TH.position.set(.1,1.75,3.0);TH.scale.setScalar((h2(f,3)>.45?1.5:.4))}}}
 /* europa */
 if(sc=='eur'){const q=Math.sin(t*3.2);EG.scale.set(1+.02*q,1-.03*q,1);EG.position.y=.05*q;Z.scale.setScalar(.42);Z.position.set(k=='dobro'?.55:-.55,2.82-.02*q,.35);BU.visible=true;for(let j=0;j<70;j++){const b=j%3,x=[-1.15,.25,1.25][b],h=[.55,.25,.7][b],v=(h2(j,1)+t*.35)%1;pin(BU,j,x+.16*Math.sin(j+t*3)*v+.1*(h2(j,2)-.5),mix(h,2.0,v),-.15+.2*h2(j,3),(.022+.03*h2(j,4))*Math.sin(v*3.14))}BU.instanceMatrix.needsUpdate=true;
  duck.visible=k=='dobro';duck.position.set(-.62,1.55+.06*Math.sin(t*1.6),.0);duck.rotation.set(0,.2,.25*Math.sin(t*1.3));duck.scale.setScalar(.85);
  if(k=='dobro'){CLI.visible=true;CLI.position.set(mix(-2.6,1.7,ss(.35,1,u)),3.85,-1);CLI.rotation.set(.9,.25,.12);CLI.scale.setScalar(.62)}}
 /* objetos na mao */
 if(is('abre','quarenta','fim')){RC.visible=true}
 if(k=='cel'){CEL.visible=true;const q=a-.98;CEL.position.set(.02,1.2,.88);CEL.rotation.set(.12,q>0?.04*Math.sin(t*50):0,.05*Math.sin(t*2));if(q>0){fogo(0,14,.02,1.32,1.02,.32,.5,t*1.6,ss(0,.15,q)*Math.max(.35,1-q*.3));fumo(.5,1.35,.6,t,.4*ss(.1,.4,q),.8);FOG.color.set(0xffa050);FOG.distance=5;FOG.position.set(0,1.5,1.4);FOG.intensity=3}}
 if(k=='praia'){Z.position.y=.02+.08*Math.abs(Math.sin(t*6))}
 if(Z.visible){let x=E_[s.x||'flat'],p=P[s.p||'idle'];if(k=='sobe'&&u>.5){x=E_.shock;p=P.fall}if(k=='vul'&&tv>0){x=E_.shock;p=P.panic}if(k=='boia'&&u<.4)x=E_.shock;if(k=='moro'&&u>.55)x=E_.smug;if(k=='cel'&&a>1)x=E_.shock;if(k=='poe'&&u>.6)x=E_.worry;
  if(k=='fim'){if(tc>0){x=E_.happy;p=P.ctrl}if(a>3.2)p=P.you;if(t2>0){p=P.ctrl;x=E_.shock}}
  const en=ss(0,.16,a);p=p.map((q,j)=>Array.isArray(q)?q.map((v,m)=>mix(P.idle[j][m],v,i==0?1:.35+.65*en)):q);
  arms(p,t,is('abre','escuro','vulcoes')||(k=='vul'&&tv>0));
  if(RC.visible){const h=AR[1].h.position;RC.position.set(h.x,h.y+.16,h.z+.1);RC.rotation.set(-.25,-.2,.12)}
  const b_=Math.sin(t*2.4)*.012;body.scale.set(1-b_*.5,1+b_,1);HD.position.y=1.72+b_*1.5+(talkZ?env*.03:0);
  const lk={abre:[.35*Math.sin(t*5),.3],quarenta:[.5,.6],sobe:u>.5?[.2*Math.sin(t*5),-.9]:[.4,.3],puxa:[.6,.7],boia:u<.4?[.6,.4]:[0,-.6],cem:[.3*Math.sin(t*4),-.6],enjoo:[.5*Math.sin(t*2),-.3],vulcoes:[Math.sin(t*3),.2],vul:tv>0?[-.9,.5]:[0,.05],moro:u<.5?[.2,-.7]:[.5,.2],poe:[.7,.7],escuro:[Math.sin(t*4),.3],ecl:[.3,.9],cel:[0,-.6],nada:[.6,.7],europa:[-.2,-.8],praia:[.1,.1],dobro:[-.4,.8],fim:t2>0?[.35*Math.sin(t*5),.3]:tc>0?[0,.05]:[.7,.6]}[k]||[0,0];
  HD.rotation.set(-lk[1]*.2+(talkZ?Math.sin(t*6)*.025:0),lk[0]*.4+Math.sin(t*1.1)*.03,Math.sin(t*1.7)*.03);
  LG.forEach(l=>{const w=is('escuro')||(k=='vul'&&tv>0)?Math.sin(t*15+(l.s>0?0:3.14)):0,b=floats?.2*Math.sin(t*3+l.s):0;l.b.position.set(l.s*.21,.09+Math.max(0,w)*.18,.07+w*.16+b);link(l.a,V(l.s*.18,.55,0),V(l.b.position.x,l.b.position.y+.07,l.b.position.z-.05),.145);l.b.rotation.x=0});
  const bl=(t*.37+.13)%1<.045||(t*.61+.4)%1<.03?.1:1;eyes.forEach(([g,q])=>{g.scale.y=x.e*(i==0&&a<.3?1:bl);g.scale.x=mix(1,x.e,.5);q.position.set(lk[0]*.045,cl(lk[1],-1,1)*.045,0)});brows.forEach((q,j)=>{const m=j?1:-1;q.position.y=.215+x.b+(talkZ?env*.012:0);q.rotation.z=Math.PI/2+m*x.r});
  mouth(x.w*(talkZ?1-env*.18:1),x.s,talkZ?.012+env*.12:x==E_.shock?.07:x==E_.happy?.05:0);cheek.forEach(q=>q.visible=k=='enjoo')}
 if(k=='enjoo')ckM.color.set(0x9ac85a);else ckM.color.set(0xe0805a);
 if(N.visible){nl.intensity=.4;N.position.y+=Math.sin(t*2.3)*.045;N.lookAt(cam.position.x*.6,cam.position.y,cam.position.z);N.rotation.z+=Math.sin(t*1.9)*.07;nb.forEach((q,j)=>{const v=talkN?.02+env*.075*(.5+.5*Math.sin(t*31+j*1.7)):.012;q.scale.set(.02,v,.012)});const q=(t*.43)%1<.04?.15:1;ne.forEach(m=>m.scale.y=.045*q)}else nl.intensity=0;nl.position.set(0,0,.5);
 R.render(S,cam);o.drawImage(R.domElement,0,0,W,H);
 if(k=='rad'&&a>.9){for(let j=0;j<46;j++){const s_=f*3+j;o.fillStyle=h2(s_,1)>.5?'rgba(255,255,255,.55)':'rgba(190,120,255,.5)';o.fillRect(h2(s_,2)*W,h2(s_,3)*H,4+h2(s_,4)*50,4)}if(h2(f,9)>.72)o.drawImage(R.domElement,0,H*RS*.3,W*RS,H*RS*.12,28,H*.3,W,H*.12)}
 const vg=o.createRadialGradient(W/2,H*.45,H*.3,W/2,H*.5,H*.72);vg.addColorStop(0,'rgba(5,3,25,0)');vg.addColorStop(1,'rgba(5,3,25,.3)');o.fillStyle=vg;o.fillRect(0,0,W,H);
 if(cover){txt(cover[0],W/2,270,`900 ${cover[2]||140}px Poppins`,'#fff',30);txt(cover[1],W/2,440,`900 ${cover[3]||150}px Poppins`,'#ffd23d',32);return}
 if(t<3.5)qbox(t,t<.3?mix(.92,1,ss(0,.3,t)):1-ss(3.3,3.5,t)*.999);
 if(k=='quarenta'){if(t>3.5)pill('40 VEZES MAIS LARGO',270,pop(t-3.55),'#ff3d5a',66);lab('LUA',-5.6,11.2,-40,pop(a-1.0),'#fff',-34)}
 if(k=='puxa'){big(`${Math.floor(25000*ss(.2,.75,u)).toLocaleString('pt-BR')}x`,300,pop(a-.4),'#ffd23d',150);txt('MAIS FORÇA NO MAR',W/2,385,'800 50px Poppins','#fff',14)}
 if(k=='cem')pill('IO, LUA DE JÚPITER',230,pop(a-1.3),'#c8641a',62);
 if(k=='enjoo')pill('E O PIOR VEM AGORA...',270,pop(a-.2),'#8a3ad0',58);
 if(k=='vulcoes')pill('CENTENAS DE VULCÕES',270,pop(a-1.9),'#e0401a',64);
 if(k=='lua'){pill('A TERRA VIRA LUA!',270,pop(a-2.0),'#2a5ad8',72)}
 if(k=='volta'){big(`${Math.floor(37*ss(.05,.95,u))} h`,310,pop(a-.1),'#ffd23d',150);txt('PRA DAR UMA VOLTA',W/2,395,'800 50px Poppins','#fff',14)}
 if(k=='ecl'){const n=a<2.0;if(n)pill('NORMAL: MENOS DE 8 MIN',270,pop(a-.7),'#5a4a9a',56);else{big('~2 HORAS',310,pop(a-2.0),'#ff9a4a',150);txt('DE ECLIPSE',W/2,395,'800 50px Poppins','#fff',14)}}
 if(k=='rad')pill('ACONTECEU COM A NAVE JUNO',270,pop(a-1.5),'#8a3ad0',52);
 if(k=='europa')pill('EUROPA, LUA DE JÚPITER',230,pop(a-.6),'#2a6ad8',58);
 if(k=='dobro')pill(a<2.2?'2x A ÁGUA DA TERRA':'CHEGA EM 2030',230,a<2.2?pop(a-.3):pop(a-2.2),a<2.2?'#2a6ad8':'#ff3d5a',66);
 if(k=='fim'){if(a>1.35&&a<3.1)pill('SEGUE O ZÉ',270,pop(a-1.4)*(1+.03*Math.sin(t*7)),'#ff3d5a',78);if(a>=3.2&&t2<0)pill('CONTA NOS COMENTÁRIOS',270,pop(a-3.2),'#ff3d5a',54)}
 captions(i,t)};
window.shots=st;draw(0);window.ready=true;
