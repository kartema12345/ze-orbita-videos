/* V20: e se voce pegasse uma colher de estrela de neutrons */
Object.assign(P,{puxa:[[-.5,.85,.42],[.1,.8,.68],[.62,.86,.34],[.32,.86,.68],0,0],xic:[[-.58,.78,.06],[-.55,.5,.24],[.62,.95,.35],[.36,1.12,.74],0,0],medal:[[-.58,.86,.3],[-.25,.7,.58],[.58,.86,.3],[.25,.7,.58],0,0],ergue:[[-.66,1.25,.2],[-.42,1.05,.7],[.66,1.0,.2],[.42,1.05,.7],0,0],espeto:[[-.58,.78,.06],[-.5,.52,.26],[.66,1.0,.2],[.72,1.2,.55],0,0],agarra:[[-.7,1.15,.05],[-.98,1.42,.1],[.6,1.2,.2],[.5,1.6,.4],0,0],aperta:[[-.44,.95,.36],[-.2,1.05,.55],[.44,.95,.36],[.2,1.05,.55],0,0]});
const ouro=M(0xffc531,.25,{metalness:.45,emissive:0x6a4400,emissiveIntensity:.5});
/* medalha do Ze */
const MD=new T.Group();body.add(MD);{for(const s of[-1,1])link(cy(ouro,MD),V(s*.27,1.13,.2),V(s*.03,.8,.44),.017);const q=cy(ouro,MD);q.rotation.x=Math.PI/2;q.scale.set(.125,.035,.125);q.position.set(0,.7,.445);const s=new T.Shape();for(let i=0;i<10;i++){const a=i*Math.PI/5+Math.PI/2,r=i%2?.036:.085;s[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}const m=new T.Mesh(new T.ExtrudeGeometry(s,{depth:.012,bevelEnabled:false}),M(0xfff2b0,.3,{emissive:0xffd040,emissiveIntensity:.35}));m.position.set(0,.7,.465);MD.add(m)}
/* estrela de neutrons */
const nsT=ptex((x,y,z)=>{const v=fb(x*3+2,y*3,z*3,5),w=fb(x*9,y*9+4,z*9,3);return lm([96,150,255],[236,248,255],(v-.3)*2.4+(w-.45)*.7)});
const astro=(p,gs=1)=>{const g=new T.Group();p.add(g);const b=new T.Mesh(SG,bas(0xffffff,{map:nsT}));g.add(b);g.userData.b=b;g.userData.f=face(g,1);const m=bas(0x14206a);g.userData.br=[-1,1].map(s=>{const q=el(m,s*.3,.42,.9,.16,.035,.04,g);q.rotation.z=s*.45;q.castShadow=false;return q});g.userData.g=[glow(0x4a8aff,4.2*gs,g,0,0,-.5,.85),glow(0xbfe0ff,2.9*gs,g,0,0,-.3,.6)];return g};
/* colher com o graozinho */
const chr=M(0xd4dcec,.2,{metalness:.7}),CO=new T.Group();S.add(CO);{el(chr,0,0,0,.2,.28,.07,CO);el(M(0x8a96b0,.3,{metalness:.6}),0,.01,.035,.155,.225,.055,CO);link(cy(chr,CO),V(0,.24,0),V(0,.98,0),.032);el(chr,0,1.0,0,.07,.11,.035,CO)}
const GR=astro(S,.8),CPO=new T.Mesh(SG,new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:{value:0},k:{value:1},c:{value:new T.Color(0x4df3ff)}},vertexShader:'varying vec3 n,v,p;void main(){p=position;vec4 q=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-q.xyz);gl_Position=projectionMatrix*q;}',fragmentShader:'varying vec3 n,v,p;uniform float t,k;uniform vec3 c;void main(){float f=pow(1.-abs(dot(n,v)),2.);float a=atan(p.x,p.z)*7.,b=p.y*9.;float g=smoothstep(.9,1.,max(abs(sin(a)),abs(sin(b+t*2.))));gl_FragColor=vec4(c*1.3,(f*.95+g*.28+.07)*k);}'}));S.add(CPO);
/* cozinha */
const Co=mk('coz');const paT=canv(1024,1024,g=>{for(let y=0;y<16;y++)for(let x=0;x<16;x++){g.fillStyle=['#6fd3c0','#7fdcca','#66c9b6'][(x*7+y*3)%3];g.fillRect(x*64,y*64,64,64);g.strokeStyle='#d8fff6';g.lineWidth=4;g.strokeRect(x*64,y*64,64,64)}});
{const w=new T.Mesh(new T.PlaneGeometry(9,7),new T.MeshStandardMaterial({map:paT,roughness:.5}));w.position.set(0,3.4,-2.75);w.receiveShadow=true;Co.add(w)}
const raT=canv(1024,1024,g=>{g.clearRect(0,0,1024,1024);g.strokeStyle='#14403c';g.lineCap='round';const r=(x,y,a,n,w)=>{for(let i=0;i<n;i++){const l=30+50*h2(i,a*9+w),b=a+(h2(i,x*.01+w)-.5)*1.5;g.lineWidth=w*(1-i/n)+2;g.beginPath();g.moveTo(x,y);x+=Math.cos(b)*l;y+=Math.sin(b)*l;g.lineTo(x,y);g.stroke();if(h2(i,w+3)>.62&&n>4)r(x,y,a+(h2(i,7)-.5)*2.4,n>>1,w*.6)}};r(620,1024,-1.7,11,15);r(300,1024,-1.35,9,13);r(840,1024,-1.8,8,12);r(480,1024,-1.4,6,9)});
const RC=new T.Mesh(new T.PlaneGeometry(6,5),new T.MeshBasicMaterial({map:raT,transparent:true,depthWrite:false}));RC.position.set(0,2.4,-2.73);Co.add(RC);
{rb(whi,1.5,1.35,.12,.05,-.75,3.35,-2.7,Co);const c=new T.Mesh(new T.PlaneGeometry(1.28,1.13),bas(0x8ed4ff));c.position.set(-.75,3.35,-2.63);Co.add(c);rb(whi,.07,1.2,.08,.02,-.75,3.35,-2.62,Co);rb(whi,1.3,.07,.08,.02,-.75,3.35,-2.62,Co);rb(wood,1.5,.1,.4,.03,1.05,2.75,-2.5,Co);[0xff5a7a,0xffd23d,0x5a7aff].forEach((q,i)=>{const p=cy(M(q,.4),Co);p.scale.set(.14,.3,.14);p.position.set(.6+i*.42,2.95,-2.5);const t=cy(whi,Co);t.scale.set(.1,.07,.1);t.position.set(.6+i*.42,3.13,-2.5)})}
const TI=[];{for(let z=0;z<17;z++)for(let x=0;x<17;x++)TI.push([(x-8)*.43,-2.55+z*.43])}
const TJ=new T.InstancedMesh(new RB(.415,.13,.415,2,.025),M(0xffffff,.45),TI.length);TJ.castShadow=TJ.receiveShadow=true;TJ.frustumCulled=false;Co.add(TJ);TI.forEach((q,i)=>TJ.setColorAt(i,new T.Color((i%17+(i/17|0))%2?0xfff0d8:0xff9a5a)));
const POC=new T.Mesh(new T.CylinderGeometry(1,.8,5,30,6,true),M(0x7a4020,.95,{side:1,flatShading:true}));Co.add(POC);const POg=glow(0xff7a20,3.4,Co,0,-3,0,.9),FUR=el(bas(0x2a0e06),0,.005,0,.2,.012,.2,Co);
const d3_=new T.Object3D();
const piso=(hx,hz,h,R,tq)=>{TI.forEach(([x,z],i)=>{const dx=x-hx,dz=z-hz,d=Math.hypot(dx,dz);let y=-.065,rx=0,rz=0;const w=Math.exp(-((d/.42)**2))*h,b=Math.exp(-(((d-.72)/.3)**2))*h;y+=-.5*w+.07*b*(.4+h2(i,1));rx=(-dz*1.1*w+(h2(i,2)-.5)*.4*b);rz=(dx*1.1*w+(h2(i,3)-.5)*.4*b);if(tq>0&&d<R*(.85+.3*h2(i,4))){const v=Math.max(0,tq-d*.22-.1*h2(i,5));y-=4.2*v*v;rx+=v*4*(h2(i,6)-.5);rz+=v*4*(h2(i,7)-.5)}d3_.position.set(x,y,z);d3_.rotation.set(rx,0,rz);const s=y<-7?0:1;d3_.scale.setScalar(s);d3_.updateMatrix();TJ.setMatrixAt(i,d3_.matrix)});TJ.instanceMatrix.needsUpdate=true;POC.visible=POg.visible=tq>0;POC.position.set(hx,-2.62,hz);POC.scale.set(R*1.12,1,R*1.12);POg.position.set(hx,-1.9,hz-.2);FUR.visible=h>0&&!(tq>.1);FUR.position.set(hx,-.4*h,hz)};
/* moveis */
const GE_=new T.Group();Co.add(GE_);{const m=M(0xf2465a,.3);rb(m,1.05,2.35,.8,.12,0,1.2,0,GE_);rb(M(0x9a2030,.6),1.06,.03,.82,.01,0,1.62,.0,GE_);rb(met,.06,.4,.07,.03,-.38,2.0,.43,GE_);rb(met,.06,.6,.07,.03,-.38,1.15,.43,GE_);rb(yel,.16,.16,.02,.02,.12,2.02,.41,GE_);rb(whi,.24,.3,.02,.01,.18,1.2,.41,GE_)}
const FO=new T.Group();Co.add(FO);{rb(whi,1.15,1.1,.8,.06,0,.56,0,FO);rb(dk,.8,.46,.04,.04,0,.5,.4,FO);rb(met,.8,.05,.07,.02,0,.82,.43,FO);for(let i=0;i<4;i++)el(redM,-.36+i*.24,.98,.41,.05,.05,.04,FO);rb(dk,1.1,.05,.76,.02,0,1.12,0,FO);const p=cy(M(0x3a7ad8,.35),FO);p.scale.set(.28,.32,.28);p.position.set(.2,1.3,0);const t=cy(met,FO);t.scale.set(.3,.04,.3);t.position.set(.2,1.48,0);el(redM,.2,1.54,0,.06,.05,.06,FO);rb(dk,.24,.05,.06,.02,.56,1.36,0,FO)}
const ME=[-1,1].map(s=>{const g=new T.Group();Co.add(g);rb(wood,.72,.09,.8,.03,s*.36,.92,0,g);for(const z of[-.3,.3])rb(wood,.09,.88,.09,.03,s*.62,.45,z,g);return g});
const PU=new T.Group();Co.add(PU);{const a=cy(whi,PU);a.scale.set(.27,.03,.27);const m=M(0xffcf5a,.3),q=new T.Mesh(new T.CylinderGeometry(.15,.2,.2,24),m);q.position.y=.11;q.castShadow=true;PU.add(q);const c=cy(M(0x8a3a10,.2),PU);c.scale.set(.155,.03,.155);c.position.y=.215}
const XI=new T.Group();S.add(XI);{const m=M(0xffffff,.25);const q=new T.Mesh(new T.CylinderGeometry(.15,.12,.25,28),m);q.castShadow=true;XI.add(q);const t=new T.Mesh(new T.TorusGeometry(.075,.022,8,20),m);t.position.x=.17;XI.add(t);const c=cy(M(0x4a2410,.2),XI);c.scale.set(.13,.01,.13);c.position.y=.125;el(redM,0,0,.13,.05,.05,.02,XI)}
/* balanca com o Everest */
const Ba=mk('bal');gnd(Ba,0x7ac86a,.5,0,61);mts(Ba,[0x6a9ad8,0x86b2ea,0x5a88c8],9,14,5);
const BAp=[-1,1].map(()=>new T.Group());const TVb=new T.Group();Ba.add(TVb);{const q=new T.Mesh(new T.ConeGeometry(.42,1.0,4),redM);q.position.set(0,.5,-.3);q.rotation.y=.78;q.castShadow=true;Ba.add(q);TVb.position.set(0,1.02,-.3);rb(yel,2.7,.1,.5,.04,0,0,0,TVb);BAp.forEach((g,i)=>{TVb.add(g);g.position.set((i?1:-1)*.88,.05,0)})}
{const g=new T.ConeGeometry(.62,1.5,40,22),a=g.attributes.position,C=[];for(let i=0;i<a.count;i++){const x=a.getX(i),y=a.getY(i),z=a.getZ(i),k=.7+.65*fb(x*3+3,y*2.2,z*3,5);a.setX(i,x*k);a.setZ(i,z*k);const n=(y+.75)/1.5+(fb(x*7,y*3,z*7,3)-.45)*.6,c=new T.Color(n>.52?0xffffff:0x6a7090);C.push(c.r,c.g,c.b)}g.setAttribute('color',new T.BufferAttribute(new Float32Array(C),3));const n=g.toNonIndexed();n.computeVertexNormals();const q=new T.Mesh(n,new T.MeshStandardMaterial({vertexColors:true,roughness:.85,flatShading:true}));q.position.y=.78;q.castShadow=true;BAp[1].add(q);link(cy(dk,BAp[1]),V(0,1.45,0),V(0,1.8,0),.012);rb(redM,.24,.15,.02,.01,.12,1.72,0,BAp[1])}
/* cubinho de acucar */
const Cu=mk('cub');const chaoR=new T.Mesh(new T.CircleGeometry(9,50),M(0xff9ec4,.8));chaoR.rotation.x=-Math.PI/2;chaoR.receiveShadow=true;Cu.add(chaoR);const PIR=cy(M(0xffffff,.4),Cu);PIR.scale.set(.55,.95,.55);PIR.position.set(0,.475,0);
const acT=canv(256,256,g=>{g.fillStyle='#fdfdff';g.fillRect(0,0,256,256);for(let i=0;i<2600;i++){const v=205+50*h2(i,3)|0;g.fillStyle=`rgb(${v},${v},${Math.min(255,v+10)})`;g.fillRect(h2(i,1)*256,h2(i,2)*256,4,4)}});const ACm=new T.MeshStandardMaterial({map:acT,roughness:.55,transparent:true}),AC=new T.Mesh(new RB(1,1,1,4,.06),ACm);AC.castShadow=true;S.add(AC);
const NG=340,cap_=new T.CapsuleGeometry(.075,.13,4,12);const cG=[0xff3d5a,0xffd23d,0x35b8ff,0x3ad070,0xc77bff,0xff8a3a,0xffffff,0x2a5ad8],cS=[0xf2c39a,0xc17a49,0x7a4a2a,0x4a2a18,0xe0a878];const GC=new T.InstancedMesh(cap_,M(0xffffff,.6),NG),GH=new T.InstancedMesh(new T.SphereGeometry(.07,14,10),M(0xffffff,.6),NG);for(const q of[GC,GH]){q.castShadow=true;q.frustumCulled=false;S.add(q)}for(let i=0;i<NG;i++){GC.setColorAt(i,new T.Color(cG[i%8]));GH.setColorAt(i,new T.Color(cS[(i*7)%5]))}
const gen=(i,x,y,z,s,r=0)=>{d3_.position.set(x,y,z);d3_.rotation.set(0,0,r);d3_.scale.setScalar(Math.max(s,.0001));d3_.updateMatrix();GC.setMatrixAt(i,d3_.matrix);d3_.position.set(x-Math.sin(r)*.2*s,y+Math.cos(r)*.2*s,z);d3_.updateMatrix();GH.setMatrixAt(i,d3_.matrix)};
/* Terra que leva a mordida */
const Es=mk('esp');const TE=new T.Group();Es.add(TE);pl(earT,TE,{emissive:0x061430});const FF=el(bas(0xffe9a0),0,0,0,1,1,1,TE);FF.castShadow=false;const F2=el(bas(0xff6a1a,{transparent:true,opacity:.8}),0,0,0,1,1,1,TE);F2.castShadow=false;const FG=glow(0xffa040,1,TE,0,0,0,1);
const PT=new T.InstancedMesh(new T.DodecahedronGeometry(1,0),M(0xffffff,.6,{emissive:0xff6a20,emissiveIntensity:.35}),150);PT.frustumCulled=false;S.add(PT);for(let i=0;i<150;i++)PT.setColorAt(i,new T.Color([0x8a5a3a,0x5a8a4a,0x3a6aa8,0xffa040][i%4]));
const PO2=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),ouro,150);PO2.frustumCulled=false;S.add(PO2);
/* cidade */
const Ci=mk('cid');{const w=[],j=[];for(let r=0;r<11;r++)for(let k=0;k<17;k++){const i=r*17+k,x=(k-8)*.62+(h2(i,1)-.5)*.15,z=1.2-r*.85,h=(.35+1.25*h2(i,2)**2)*(1+.03*r),b=.4+.1*h2(i,3);w.push([x,h/2,z,b,h,b,0,0,0,[0x3a4a8a,0x4a3a7a,0x2f5a8a,0x5a3f74][i%4]]);for(let y=.14;y<h-.08;y+=.14)for(const q of[-1,0,1])if(h2(i*7+q,y*31)>.4)j.push([x+q*b*.28,y,z+b/2+.004,.055,.07,.01,0,0,0,h2(i,y*9)>.3?0xffd880:0x9ae8ff])}inst(BG,M(0xffffff,.7),w,Ci);inst(BG,bas(0xffffff),j,Ci).castShadow=false;const g=new T.Mesh(new T.PlaneGeometry(60,40),M(0x1c2048,.9));g.rotation.x=-Math.PI/2;g.position.z=-12;g.receiveShadow=true;Ci.add(g)}
rb(M(0x5a3f94,.7),.42,.42,.4,.03,.95,.21,2.3,Ci);const SE=new T.Group();Ci.add(SE);link(cy(bas(0xffffff),SE),V(-1.3,1.9,1.1),V(1.3,1.9,1.1),.025);for(const s of[-1,1]){const c=new T.Mesh(new T.ConeGeometry(.08,.2,14),bas(0xffffff));c.position.set(s*1.36,1.9,1.1);c.rotation.z=-s*Math.PI/2;SE.add(c)}
const NS=astro(S),NS2=astro(S);
/* marshmallow no espeto */
const ES=new T.Group();S.add(ES);link(cy(wood,ES),V(0,-.45,0),V(0,.75,0),.022);const MM=new T.Group();S.add(MM);{const q=new T.Mesh(new RB(.27,.24,.27,4,.09),M(0xfff6f4,.75));q.castShadow=true;MM.add(q);el(pu,-.05,.03,.137,.018,.024,.01,MM);el(pu,.05,.03,.137,.018,.024,.01,MM);el(pink,-.09,-.02,.132,.024,.016,.01,MM);el(pink,.09,-.02,.132,.024,.016,.01,MM)}
const RV=new T.InstancedMesh(BG,bas(0xffffff,{transparent:true,opacity:.7}),110);RV.frustumCulled=false;S.add(RV);
/* riscos que apontam para a estrela */
const puxo=(c,t,v,r0,r1)=>{RV.visible=true;for(let i=0;i<110;i++){const a=h2(i,1)*6.283,b=(h2(i,2)-.35)*1.6,u=1-((h2(i,3)+t*v)%1),r=mix(r0,r1,u*u);const n=V(Math.cos(a)*Math.cos(b),Math.sin(b),Math.sin(a)*Math.cos(b)*.6);d3_.position.copy(c).addScaledVector(n,r);d3_.quaternion.setFromUnitVectors(UP,n);d3_.scale.set(.014,.12+.4*(1-u),.014);d3_.updateMatrix();RV.setMatrixAt(i,d3_.matrix)}RV.instanceMatrix.needsUpdate=true};
/* paletas */
const CF={coz:[0x3a2418,0x3a1c10,0,0,0xfff0d8,3.0,-2.6,6,5,0xfff4e4,0xb08a6a,1.1,.35],bal:[0x4aa8f0,0xd8f2ff,0,0,0xfff0d0,3.2,-3,6,5,0xe8f4ff,0x7ab070,1.15,.35],cub:[0xc77bff,0xffb8dc,0,0,0xfff4ec,2.9,-3,6,5,0xffe8f4,0xe080b0,1.15,.35],esp:[0x060418,0x1c1048,2.0,.9,0xfff4e4,3.0,-3.5,4,5,0xb0b8ff,0x30286a,.9,.28],cid:[0x0c0c34,0x5a2a78,1.6,.5,0xbcd8ff,3.0,0,7,3,0x9ab0ff,0x3a2a6a,1.0,.3],est:[0x04061c,0x102a5c,2.0,.8,0xd0e4ff,2.7,2.5,1.5,5,0xa8c4ff,0x3a5ac0,1.0,.3]};
const SH=[
{s:'coz',k:'furo',c:[.35,2.5,8.3,.08,1.2,0],d:[.2,2.3,7.2,.12,1.08,0],p:'puxa',x:'shock',nN:1},
{s:'coz',k:'larga',c:[1.0,2.8,7.2,.12,.98,.2],d:[.7,2.6,6.6,.12,.92,.2],p:'puxa',x:'worry',N:[.88,2.1,.4,.68]},
{s:'coz',k:'cai',c:[.1,2.6,7.0,.05,.95,0],d:[0,2.9,8.8,.05,1.0,0],p:'puxa',x:'worry',nN:1},
{s:'bal',k:'everest',c:[-.4,2.1,8.2,0,1.55,0],d:[0,2.0,7.8,0,1.55,0],N:[0,2.75,.4,.75]},
{s:'coz',k:'cafe',c:[-.3,1.95,5.2,-.05,1.55,0],d:[0,1.9,4.7,-.02,1.55,0],p:'xic',x:'flat',nN:1},
{s:'cub',k:'cubo',c:[-.6,2.6,8.6,0,1.35,0],d:[.3,2.2,7.2,0,1.3,0],N:[.8,2.45,.2,.66]},
{s:'cub',k:'pe',c:[0,1.75,6.4,0,1.45,0],d:[0,1.7,5.8,0,1.4,0],p:'aperta',x:'shock',nN:1},
{s:'coz',k:'campo',c:[-.3,1.95,6.6,.05,1.5,0],d:[.1,1.85,5.6,.1,1.45,0],p:'cheeks',x:'worry',N:[.62,2.28,.4,.62]},
{s:'coz',k:'falha',c:[-.1,1.9,4.9,.1,1.6,0],d:[0,1.85,4.4,.1,1.6,0],p:'cheeks',x:'shock',nN:1},
{s:'esp',k:'boom',c:[.3,1.9,8.6,0,1.75,0],d:[0,1.8,9.6,0,1.75,0],N:[-.85,3.0,.6,.6]},
{s:'esp',k:'devolve',c:[-.2,1.75,6.4,0,1.45,0],d:[.1,1.7,5.6,0,1.45,0],p:'ergue',x:'shock',nN:1},
{s:'cid',k:'cidade',c:[-.5,3.4,12.0,0,2.35,0],d:[.3,3.0,10.8,0,2.35,0],N:[-1.3,2.85,1.6,.6]},
{s:'est',k:'fofa',c:[.1,1.9,7.8,.05,1.6,0],d:[0,1.85,7.2,.05,1.6,0],p:'espeto',x:'happy',nN:1},
{s:'est',k:'grav',c:[-.2,1.9,8.8,0,1.55,0],d:[.1,1.85,8.2,0,1.5,0],p:'espeto',x:'shock',N:[-.85,2.75,.4,.72]},
{s:'est',k:'caiu',c:[.2,1.7,7.0,0,1.5,0],d:[0,1.5,7.6,.05,1.1,0],p:'espeto',x:'shock',nN:1},
{s:'est',k:'corre',c:[0,1.8,8.4,0,1.5,0],d:[0,1.9,9.6,0,1.5,0],p:'agarra',x:'shock',N:[-1.15,.8,.4,.55]},
{s:'esp',k:'fuligem',c:[-.1,1.8,5.0,0,1.65,0],d:[0,1.78,4.5,0,1.65,0],p:'espeto',x:'flat',nN:1},
{s:'esp',k:'ouro',c:[.1,1.4,4.0,0,1.0,0],d:[0,1.3,3.3,0,.95,0],p:'medal',x:'worry',nN:1},
{s:'esp',k:'pescoco',c:[.1,1.6,5.6,0,1.25,0],d:[0,1.5,5.0,0,1.25,0],p:'medal',x:'shock',nN:1},
{s:'coz',k:'anda',c:[.2,2.1,7.6,0,1.45,0],d:[0,2.0,7.0,0,1.45,0],p:'medal',x:'worry',N:[.75,2.6,.2,.75]},
{s:'coz',k:'fim',c:[.2,2.2,7.6,0,1.45,0],d:[0,2.1,6.7,.05,1.35,0],p:'hips',x:'happy',N:[.8,2.65,.2,.7]}];
const st=L.map((l,i)=>i?l.t-.12:0);st.push(D.frames/D.fps);
const pele=new T.Color(0xc17a49),nz0=new T.Color(0xb06838),ck0=new T.Color(0xe0805a),preto=new T.Color(0x2a2022),su0=suit.color.clone(),wh0=wht.color.clone();
/* FRAME */
window.draw=(f,cover)=>{const t=f/D.fps;let i=0;while(i<SH.length-1&&t>=st[i+1])i++;const s=SH[i],a=t-st[i],du=st[i+1]-st[i],u=cl(a/du),k=s.k,sc=s.s,env=(D.env[f]||0)*.6+(D.env[f+1]||0)*.4,e=u*(1.6-.6*u),is=(...l)=>l.includes(k);
 for(const n in sets)sets[n].visible=n==sc;const wz=L[i].w!='n',on=t>=L[i].t-.03&&t<L[i].t+L[i].d,talkZ=wz&&on,talkN=!wz&&on;
 const TC=1.12,ou=k=='ouro'&&a>1.35,oa=a-1.35,bat=du-.62;
 const cp=s.c.map((v,j)=>mix(v,s.d[j],e));if(ou){[0,1.9,7.4-.2*oa,0,1.7,0].forEach((v,j)=>cp[j]=v)}const po=V(cp[0],cp[1],cp[2]),lo=V(cp[3],cp[4],cp[5]);if(cover){po.y+=.38;lo.y+=.38}po.sub(lo).multiplyScalar(1.1).add(lo);po.lerp(lo,.12*Math.exp(-(ou?oa:a)*7)*(i?1:0));
 const t2=k=='fim'?ss(du-1.35,du,a):0;let sk={furo:.026,larga:.02,campo:.012,falha:.02,grav:.02}[k]||0;if(k=='cai')sk=a>TC?.09*Math.exp(-(a-TC)*1.6)+.01:.012;if(k=='boom')sk=.09*Math.exp(-Math.max(0,a-.45)*1.6)*(a>.45?1:0);if(k=='corre')sk=a>bat?.13*Math.exp(-(a-bat)*2):.02;if(ou)sk=oa>1.75?.1*Math.exp(-(oa-1.75)*2.5):0;if(k=='fim')sk=.03*t2;
 po.x+=Math.sin(t*61)*sk+Math.sin(t*.9)*.03;po.y+=Math.cos(t*53)*sk+Math.sin(t*.7)*.02;cam.position.copy(po);cam.up.set(sc=='esp'?Math.sin(t*.8)*.05:0,1,0);cam.lookAt(lo);cam.updateMatrixWorld();sky.position.copy(cam.position);
 const c=CF[sc];U.a.value.set(c[0]);U.b.value.set(c[1]);U.s.value=c[2];U.n.value=c[3];U.t.value=t;U.be.value=0;key.color.set(c[4]);key.intensity=c[5];key.position.set(c[6],c[7],c[8]);key.target.position.set(0,1,0);hemi.color.set(c[9]);hemi.groundColor.set(c[10]);hemi.intensity=c[11];S.environmentIntensity=c[12];S.fog=sc=='bal'?new T.Fog(0xcfeaff,14,60):null;rim.color.set(sc=='est'?0x5a9aff:0x9ab0ff);rim.intensity=sc=='est'?3.5:2;lamp.intensity=.3;nl.distance=3;
 for(const q of[...FL_,...FM,CO,GR,CPO,XI,AC,GC,GH,PT,PO2,NS,NS2,ES,MM,RV,RK,duck])q.visible=false;FOG.intensity=0;FOG.distance=7;is0=k=='furo';scf.visible=false;TE.visible=k=='boom';PO.rotation.y=0;
 /* ze */
 Z.visible=!!s.p&&!ou;N.visible=!s.nN&&!cover;if(N.visible){N.position.set(...s.N.slice(0,3));N.scale.setScalar(s.N[3])}
 Z.position.set(0,.02,0);Z.rotation.set(0,0,0);Z.scale.setScalar(1);let ry=0;
 /* cozinha: buraco, moveis */
 if(sc=='coz'){let hx=.18,hz=.78,h=0,R=1.35,tq=0;
  if(k=='furo'){h=.62+.3*u;Z.position.set(-.18,.02+.02*Math.sin(t*33),.0);Z.rotation.x=.1+.05*Math.sin(t*9);Z.rotation.z=.05*Math.sin(t*11)}
  if(k=='larga'){h=.92+.25*u;Z.position.set(-.18,-.05-.1*u,.02);Z.rotation.x=.2+.1*u+.04*Math.sin(t*10)}
  if(k=='cai'){h=1.2;tq=Math.max(0,a-TC);Z.position.set(-.18,.0,0);if(tq>0){const q=Math.min(1,tq/.5);Z.position.set(-.18-.5*q,.02+1.1*Math.sin(q*3.14)*.7,-.9*q);Z.rotation.x=0}else Z.rotation.x=.2}
  if(is('cafe','campo','falha','anda','fim')){h=1;tq=30;hx=.62;hz=1.0;R=k=='cai'?1.35:.95;Z.position.set(-.35,.02,-.35);if(k=='cafe')Z.position.x=-.05;if(is('campo'))Z.position.set(-.55,.02,-.7);if(k=='falha')Z.position.set(-.2,.02,-.6);if(k=='anda'){const q=Math.max(0,a-.15);Z.position.set(-.35,.02+(q<1.5?Math.abs(Math.sin(q*6.3))*.28:0),-.2)}if(k=='fim')Z.position.set(-.35,.02,-.1)}
  if(t2>0){hx=.02;hz=.62;h=t2*.9;R=.95;tq=0}
  piso(hx,hz,h,R,tq);if(t2>0)POg.visible=false;const r_=k=='cai'?ss(0,.7,tq):tq>0||t2>0?1:0,m0=is('furo')?.0:r_;
  RC.visible=r_>0||k=='larga';RC.material.opacity=k=='larga'?.5:r_;
  GE_.position.set(1.42,-.75*r_,-1.95);GE_.rotation.set(.12*r_,0,.32*r_+(k=='furo'||k=='larga'?.015*Math.sin(t*40):0));FO.position.set(-1.35,-.3*r_,-2.1);FO.rotation.set(0,0,-.2*r_+(k=='furo'||k=='larga'?.012*Math.sin(t*37):0));
  const mq=k=='cai'?tq:0;ME.forEach((g,j)=>{const s_=j?1:-1;g.visible=is('furo','larga','cai');g.position.set(.2+s_*(.08+.3*mq),-.0-5*mq*mq,-1.1);g.rotation.z=-s_*(.42+1.5*mq)});PU.visible=is('furo','larga','cai');PU.position.set(.95-.25*(k=='furo'?u:1),.83-.14*(k=='furo'?u:1)-5*mq*mq+.35*mq,-.95);PU.rotation.z=.42;
  if(k=='cai'&&tq>0)FM.forEach(q=>q.material.color.set(0xd8a878)),fumo(.1,.0,.8,t,.75*Math.min(1,tq*3),4.5);if(tq>0){FOG.color.set(0xff7a30);FOG.position.set(hx,.1,hz);FOG.intensity=3}
  if(is('furo','larga','cai')&&tq<.6){CO.visible=GR.visible=true;const dn=(k=='furo'?.1*u:k=='larga'?.12+.18*u:.32)+tq*tq*9;const w=V(.2,.0-dn,.82);CO.position.copy(w);CO.rotation.set(-.12,.0,.05+.03*Math.sin(t*31));GR.position.set(w.x-.0,w.y+.06,w.z+.13);GR.scale.setScalar(.155*(1+.06*Math.sin(t*17)));FOG.color.set(0x6aa8ff);FOG.position.set(w.x,.45,w.z+.5);FOG.distance=3;FOG.intensity=4}
  if(k=='cafe'){XI.visible=true;const h_=V(.36,1.22,.86).add(Z.position);XI.position.copy(h_);XI.rotation.set(0,0,-.12+.05*Math.sin(t*5));fumo(h_.x,h_.y+.1,h_.z,t,.0,.2)}
  if(is('campo','falha')){const p=k=='campo'?V(.5,1.28,.75):V(.78,1.0,.75),b=.3+.05*Math.sin(t*8)+.05*Math.max(0,Math.sin(t*3.1))**6,q=k=='falha'?.5+.5*Math.sign(Math.sin(t*37)+.3):1;GR.visible=CPO.visible=true;GR.position.copy(p).add(V(.02*Math.sin(t*43),.02*Math.cos(t*39),0));GR.scale.set(b*(1+.1*Math.sin(t*21)),b*(1+.1*Math.cos(t*19)),b);GR.rotation.set(0,-.12,.08*Math.sin(t*13));CPO.position.copy(p);CPO.scale.setScalar(.56+.012*Math.sin(t*30));CPO.material.uniforms.t.value=t;CPO.material.uniforms.k.value=q;CPO.material.uniforms.c.value.set(k=='falha'&&q<.6?0xff4a6a:0x4df3ff);FOG.color.set(0x8ab8ff);FOG.position.copy(p).add(V(0,0,.8));FOG.intensity=3.5;FOG.distance=4}
  if(t2>0){CO.visible=GR.visible=true;const w=V(.02+Z.position.x+.35,.0+.55*(1-t2)-.08*t2,.72);CO.position.copy(w);CO.rotation.set(-.12,0,.05);GR.position.set(w.x,w.y+.06,w.z+.13);GR.scale.setScalar(.155)}
 }
 /* balanca */
 if(k=='everest'){const q=.13*Math.exp(-a*1.3)*Math.cos(a*6);TVb.rotation.z=-q-.0;CO.visible=GR.visible=true;const p=V(-.88,.05,0).applyAxisAngle(V(0,0,1),TVb.rotation.z).add(TVb.position);CO.position.set(p.x-.12,p.y+.12,.12);CO.rotation.set(-1.25,.0,-.45);CO.scale.setScalar(.95);GR.position.set(p.x-.1,p.y+.26,.18);GR.scale.setScalar(.17+.01*Math.sin(t*9));FOG.color.set(0x7ab0ff);FOG.position.set(p.x,p.y+.7,.8);FOG.intensity=2;FOG.distance=3}else CO.scale.setScalar(1);
 /* humanidade no cubinho */
 if(k=='cubo'){GC.visible=GH.visible=AC.visible=true;ACm.opacity=1;const g=1+.08*Math.sin(t*14)*(u<.95?1:0);AC.position.set(0,1.28,0);AC.scale.setScalar(.62*g);AC.rotation.set(0,.5+.05*Math.sin(t*3),0);for(let j=0;j<NG;j++){const v=cl((a*1.05-.15-3.1*h2(j,1))/1.35),an=h2(j,2)*6.283+v*3.2,r0=1.0+2.6*h2(j,3),r=mix(r0,0,v*v),y=mix(.17,.95,Math.sin(v*2.2))*1;gen(j,Math.cos(an)*r,v>0?.17+1.3*Math.sin(v*3.14)*(.6+.5*h2(j,5))+1.1*v:.17+.05*Math.abs(Math.sin(t*9+j)),Math.sin(an)*r*.8-.1,(1-.75*v)*(v>=1?0:1),v*6)}}
 if(k=='pe'){GC.visible=GH.visible=AC.visible=true;AC.position.set(0,1.5,-1.15);AC.scale.set(3.4,3.6,.5);AC.rotation.set(0,0,0);ACm.opacity=1;Z.scale.setScalar(.86*(1-.02*Math.sin(t*12)));Z.position.set(0,.18,.1);const sq=.07*Math.sin(t*6);for(let j=0;j<NG;j++){const z=j<210?-.55-.12*(j%3):.75+.1*(j%2);let x,y;if(j<210){x=((j%15)-7)*.21+(h2(j,1)-.5)*.1;y=.15+(j/15|0)*.24+(h2(j,2)-.5)*.1}else{const m=j-210;x=(m%2?1:-1)*(.62+.5*h2(j,3));y=.1+(m/130)*2.9;}const big_=j<210?1.35:2.0;gen(j,x*(1-sq*.3)+.03*Math.sin(t*15+j),y+.02*Math.sin(t*17+j*2),z,(y>2.85&&j>=210)?0:big_,(h2(j,4)-.5)*.9)}for(let m=0;m<3;m++)gen(337+m,-.42+m*.36,.34+.05*Math.abs(Math.sin(t*12+m)),.78,2.1,.15*(m-1))}
 if(GC.visible)GC.instanceMatrix.needsUpdate=GH.instanceMatrix.needsUpdate=true;
 /* Terra */
 if(k=='boom'){const q=ss(.42,1.5,a),r=.05+.72*q+.05*Math.sin(t*20)*q,p=V(.38,.34,.86).normalize().multiplyScalar(.98);TE.position.set(0,1.75,0);TE.scale.setScalar(1.3);TE.rotation.set(0,.12*a,0);FF.position.copy(p);F2.position.copy(p);FG.position.copy(p).multiplyScalar(1.3);FF.scale.setScalar(r*.72);F2.scale.setScalar(r*.95);{const w=TE.localToWorld(p.clone().multiplyScalar(1.05));fogo(0,22,w.x,w.y-.25*q,w.z+.75*q,1.7*q,1.1*q,t,q)};F2.material.opacity=.42;FG.scale.setScalar(.4+3.3*q);PT.visible=a>.45;const g=TE.localToWorld(p.clone());for(let j=0;j<150;j++){const v=Math.max(0,a-.45)*(.35+.9*h2(j,1)),n=V(p.x+(h2(j,2)-.5)*1.7,p.y+(h2(j,3)-.5)*1.7,p.z+(h2(j,4)-.5)*1.2).normalize();d3_.position.copy(g).addScaledVector(n,.5+v*1.2);d3_.rotation.set(t*3+j,t*2+j,0);d3_.scale.setScalar((.025+.07*h2(j,6)**2)*Math.min(1,v*5));d3_.updateMatrix();PT.setMatrixAt(j,d3_.matrix)}PT.instanceMatrix.needsUpdate=true}
 if(k=='devolve'){Z.position.set(.03*Math.sin(t*14),.12+.06*Math.sin(t*3),0);Z.rotation.z=.1*Math.sin(t*5);const p=V(0,1.02,.95).add(Z.position);GR.visible=CPO.visible=true;GR.position.copy(p);GR.scale.setScalar(.17+.02*Math.sin(t*19));CPO.position.copy(p);CPO.scale.setScalar(.31);CPO.material.uniforms.t.value=t;CPO.material.uniforms.k.value=1;CPO.material.uniforms.c.value.set(0x4df3ff);FOG.color.set(0x8ab8ff);FOG.position.copy(p).add(V(0,.1,.6));FOG.intensity=2.5}
 /* estrela sobre a cidade */
 if(k=='cidade'){NS.visible=true;NS.position.set(0,mix(6,3.45,ss(0,.7,a)),0);NS.scale.setScalar(1.36);NS.rotation.set(0,.12*Math.sin(t),0);NS.userData.b.rotation.y=t*.8;SE.visible=a>.9;FOG.color.set(0x7ab0ff);FOG.position.set(0,2.0,2.2);FOG.intensity=9;duck.visible=true;duck.position.set(.95,.42,2.3);duck.rotation.set(0,-.7,0);duck.scale.setScalar(.8)}
 /* perto da estrela */
 const nsP=V(.35,-1.15,-1.2);let mm=null;
 if(sc=='est'){NS.visible=true;const hi_=k=='corre'?-1.5-.9*u:-1.15;NS.position.set(k=='caiu'?.45:.35,k=='caiu'?-1.0:hi_,-1.3);NS.scale.setScalar(1.75);NS.rotation.set(-.42,-.1,0);NS.userData.b.rotation.y=t*1.2;FOG.color.set(0x6aa8ff);FOG.position.set(.2,.35,1.6);FOG.intensity=6;
  if(k=='fofa')Z.position.set(-.32,.62+.05*Math.sin(t*2.2),.3);
  if(k=='grav'){const q=ss(.5,2.4,a);Z.position.set(-.3+.02*Math.sin(t*50),.62-.18*q+.02*Math.sin(t*47),.3);Z.rotation.z=.12*Math.sin(t*5);puxo(NS.position,t,1.1,1.8,5.2)}
  if(k=='caiu')Z.position.set(-.42,.72+.04*Math.sin(t*2),.2);
  if(is('fofa','grav','caiu')){ES.visible=true;const h_=V(.72,1.2,.6).applyEuler(Z.rotation).add(Z.position);ES.position.copy(h_);ES.rotation.set(.1,0,-.5+.03*Math.sin(t*4));mm=h_.clone().add(V(.38,.68,.06));if(k=='caiu'&&a>.12){const v=a-.12;mm.y-=1.5*v*v;mm.x+=.12*v;mm.z-=.5*v}}
  if(k=='corre'){const q=u*u;const x=mix(.3,.42,u),y=mix(.75,1.15,u);RK.visible=true;RK.scale.setScalar(.72);RK.position.set(x,y+.03*Math.sin(t*30),-.2);RK.rotation.set(0,0,-.12);PO.rotation.y=-1.9;TP.material.map=TL.vou;if(a<bat+.05)fogo(0,34,x-.06,y+.05,-.15,.52,-1.3,t,1);Z.scale.setScalar(.8);Z.position.set(x-.92,y+.0+.05*Math.sin(t*9),.35);Z.rotation.z=.25+.12*Math.sin(t*8);mm=V(.95,mix(.7,-.1,cl(a/bat)),.4);if(a>bat){mm=null;fogo(40,40,.75,-.2,.4,2.0*ss(0,.2,a-bat),2.2,t,1);PT.visible=true;for(let j=0;j<150;j++){const v=(a-bat)*(2+3*h2(j,1)),an=h2(j,2)*6.283;d3_.position.set(.75+Math.cos(an)*v*.7,-.2+Math.abs(Math.sin(an))*v,.4+(h2(j,3)-.5)*v);d3_.scale.setScalar(.03+.05*h2(j,4));d3_.updateMatrix();PT.setMatrixAt(j,d3_.matrix)}PT.instanceMatrix.needsUpdate=true}}
 }
 if(mm){MM.visible=true;MM.position.copy(mm);MM.scale.setScalar(k=='corre'?mix(.9,.5,u):1.05);MM.rotation.set(k=='caiu'||k=='corre'?a*2.5:0,0,k=='caiu'||k=='corre'?a*3:-.3)}
 if(k=='fuligem'){Z.position.y=.05*Math.sin(t*2);ES.visible=true;ES.position.set(.72,1.2+Z.position.y,.6);ES.rotation.set(.1,0,-.35);fogo(0,7,1.0,1.92+Z.position.y,.62,.12,.25,t,1);FM.forEach(q=>q.material.color.set(0x9a94b8)),fumo(0,2.15,-.1,t,.6,1.5)}
 /* ouro */
 if(ou){NS.visible=NS2.visible=oa<1.78;const w=oa*3.2+oa*oa*2.2,r=mix(1.05,.36,ss(0,1.7,oa));for(const[q,s_]of[[NS,1],[NS2,-1]]){q.position.set(Math.cos(w)*r*s_,1.9+Math.sin(w)*r*.45*s_,Math.sin(w)*r*.8*s_);q.scale.setScalar(.52);q.rotation.set(0,0,0);q.userData.b.rotation.y=t*3}
  if(oa>1.75){const v=oa-1.75;PO2.visible=true;FM[0].visible=false;for(let j=0;j<150;j++){const an=h2(j,1)*6.283,b=Math.acos(2*h2(j,2)-1),r_=(.35+2.6*h2(j,3))*(1-Math.exp(-v*1.7));d3_.position.set(Math.sin(b)*Math.cos(an)*r_,1.9+Math.cos(b)*r_*1.1-.05*v*v,Math.sin(b)*Math.sin(an)*r_);d3_.rotation.set(t*2+j,t*3+j,0);d3_.scale.setScalar(.03+.085*h2(j,4)**1.5);d3_.updateMatrix();PO2.setMatrixAt(j,d3_.matrix)}PO2.instanceMatrix.needsUpdate=true;fogo(0,30,0,1.75,0,1.7*Math.exp(-v*.9),.7,t,1);FOG.color.set(0xffc860);FOG.position.set(0,1.9,1.5);FOG.intensity=14*Math.exp(-v*.8)+3}}
 if(is('ouro','pescoco')&&!ou){Z.position.y=.05*Math.sin(t*2.2);Z.rotation.z=.04*Math.sin(t*1.3)}
 if(k=='pescoco'){PO2.visible=true;for(let j=0;j<150;j++){const v=(h2(j,1)+t*.12)%1;d3_.position.set((h2(j,2)-.5)*5,3.8-v*4.6,-1-3*h2(j,3));d3_.rotation.set(t+j,t*2+j,0);d3_.scale.setScalar(.02+.05*h2(j,4)**2);d3_.updateMatrix();PO2.setMatrixAt(j,d3_.matrix)}PO2.instanceMatrix.needsUpdate=true}
 Z.rotation.y=ry;
 for(const q of[NS,NS2,GR]){const bravo=q==GR&&is('campo','falha','devolve');q.userData.br.forEach((b,j)=>{b.visible=bravo});q.userData.f.children[2].rotation.z=bravo?0:Math.PI;q.userData.f.children[2].position.y=bravo?-.36:-.14;q.userData.g.forEach((g,j)=>g.material.opacity=(q==GR?[.7,.5]:[.8,.5])[j]);if(q==GR){q.userData.f.visible=q.scale.x>.13&&!is('furo','larga','cai')}}
 if(Z.visible){const q=k=='fuligem'?.82:0;suit.color.copy(su0).lerp(preto,q*.75);wht.color.copy(wh0).lerp(preto,q*.65);
  let x=E_[s.x||'flat'],p=P[s.p||'idle'];if(k=='cai'){if(a>TC){p=P.panic;x=E_.shock}}if(k=='larga'&&u>.5)x=E_.shock;if(k=='caiu'&&a>.2){x=E_.shock}if(k=='grav'&&u>.3)p=P.espeto;if(k=='anda'&&u>.65)x=E_.happy;if(k=='pescoco'&&u>.6)x=E_.happy;if(k=='fim'){if(a>2.9)p=P.you;if(t2>0){p=P.puxa;x=E_.shock}else if(a>.5)x=E_.smug}
  const en=ss(0,.16,a);p=p.map((q,j)=>Array.isArray(q)?q.map((v,m)=>mix(P.idle[j][m],v,i==0?1:.35+.65*en)):q);
  arms(p,t,is('furo','larga','devolve','falha'));AR.forEach(A=>{A.sh.position.x=A.s*.34});
  const b_=Math.sin(t*2.4)*.012;body.scale.set(1-b_*.5,1+b_,1);HD.position.y=1.72+b_*1.5+(talkZ?env*.03:0);
  const lk={furo:[.35,-.5],larga:[.6,-.6],cai:a<TC?[.3,-.6]:[.4,-.4],cafe:[.4,-.5],pe:a>1.05?[.1,-.9]:[.5*Math.sin(t*4),.2],campo:[.8,-.2],falha:[.8,-.4],devolve:[Math.sin(t*6)*.8,.0],fofa:[.5,-.6],grav:[.4,-.7],caiu:[.7,.2-1.3*u],corre:[.8,-.7],fuligem:[0,.1],ouro:[0,-.9],pescoco:u<.4?[0,-.8]:[0,.1],anda:u<.6?[0,-.8]:[.6,.4],fim:t2>0?[.3,-.6]:a<.6?[.2,-.6]:[0,.05]}[k]||[0,0];
  HD.rotation.set(-lk[1]*.2+(talkZ?Math.sin(t*6)*.025:0),lk[0]*.4+Math.sin(t*1.1)*.03,Math.sin(t*1.7)*.03);
  const solto=(sc=='esp'||sc=='est')||(k=='cai'&&a>TC&&a<TC+.5),puxa=k=='grav'?ss(.4,2.4,a):0;LG.forEach(l=>{const w=k=='devolve'||(k=='cai'&&a>TC)?Math.sin(t*15+(l.s>0?0:3.14)):0,b=solto?.1*Math.sin(t*2.1+l.s):0;l.b.position.set(l.s*(.21+(solto?.05:0))+puxa*.18,.09+Math.max(0,w)*.18-(solto?.04:0)-puxa*.62,.07+w*.16+b);link(l.a,V(l.s*.18,.55,0),V(l.b.position.x,l.b.position.y+.07,l.b.position.z-.05),mix(.145,.09,puxa));l.b.rotation.x=solto?.35:-w*.4});
  const bl=(t*.37+.13)%1<.045||(t*.61+.4)%1<.03?.1:1;eyes.forEach(([g,q])=>{g.scale.y=x.e*(i==0&&a<.3?1:bl);g.scale.x=mix(1,x.e,.5);q.position.set(lk[0]*.045,cl(lk[1],-1,1)*.045,0)});brows.forEach((q,j)=>{const m=j?1:-1;q.position.y=.215+x.b+(talkZ?env*.012:0);q.rotation.z=Math.PI/2+m*x.r});
  mouth(x.w*(talkZ?1-env*.18:1),x.s,talkZ?.012+env*.12:x==E_.shock?.07:x==E_.happy?.05:0);cheek.forEach(q=>q.visible=false)}
 if(N.visible){nl.intensity=.4;N.position.y+=Math.sin(t*2.3)*.045;N.lookAt(cam.position.x*.6,cam.position.y,cam.position.z);N.rotation.z+=Math.sin(t*1.9)*.07;cyan.color.set(0x4df3ff);nb.forEach((q,j)=>{const v=talkN?.02+env*.075*(.5+.5*Math.sin(t*31+j*1.7)):.012;q.scale.set(.02,v,.012)});const q=(t*.43)%1<.04?.15:1;ne.forEach(m=>m.scale.y=.045*q)}else nl.intensity=0;nl.position.set(0,0,.5);
 R.render(S,cam);o.drawImage(R.domElement,0,0,W,H);
 const fla=k=='corre'&&a>bat?Math.exp(-(a-bat)*7)*.9:ou&&oa>1.75?Math.exp(-(oa-1.75)*6)*.85:0;if(fla>.01){o.fillStyle=`rgba(255,246,220,${fla})`;o.fillRect(0,0,W,H)}
 const vg=o.createRadialGradient(W/2,H*.45,H*.3,W/2,H*.5,H*.72);vg.addColorStop(0,'rgba(5,3,25,0)');vg.addColorStop(1,'rgba(5,3,25,.3)');o.fillStyle=vg;o.fillRect(0,0,W,H);
 if(cover){txt(cover[0],W/2,280,`900 ${cover[2]||140}px Poppins`,'#fff',30);txt(cover[1],W/2,490,`900 ${cover[3]||150}px Poppins`,'#ffd23d',32);return}
 if(t<3.5)qbox(t,t<.3?mix(.92,1,ss(0,.3,t)):1-ss(3.3,3.5,t)*.999);
 if(k=='larga'&&t>3.5)pill('+ DE 1 BILHÃO DE TONELADAS',270,pop(t-3.5),'#ff3d5a',56);
 if(k=='everest'){pill('1 COLHERINHA = 1 EVEREST',270,pop(a-1.5),'#ff3d5a',58)}
 if(k=='cubo')pill('8 BILHÕES DE PESSOAS',270,pop(a-1.5),'#8a3ad0',64);
 if(k=='campo')pill(a<1.5?'E ISSO NEM É O PIOR...':'CAMPO DE FORÇA DA NINA',270,a<1.5?pop(a-.1):pop(a-1.5),a<1.5?'#ff3d5a':'#0f8a9a',58);
 if(k=='boom')pill('SEM O CAMPO DE FORÇA',270,pop(a-.3),'#ff3d5a',60);
 if(k=='cidade'){pill('ESTRELA DE NÊUTRONS',190,pop(a-.2),'#2f5ad8',60);big('~20 KM',1215,pop(a-1),'#fff',84)}
 if(k=='grav'){pill('GRAVIDADE',190,pop(a-.7),'#2f5ad8',60);big('~100.000.000.000 x',335,pop(a-1.3),'#ffd23d',92)}
 if(k=='corre'&&a<bat)pill('= 1.000 BOMBAS DE HIDROGÊNIO',270,pop(a-1.4),'#ff3d5a',52);
 if(ou)pill(oa<1.75?'DUAS ESTRELAS DE NÊUTRONS':'OURO!',270,oa<1.75?pop(oa-.15):pop(oa-1.8),oa<1.75?'#2f5ad8':'#d89a10',oa<1.75?56:96);
 if(k=='fim'){if(a>.45&&a<2.75)pill('SEGUE O ZÉ',270,pop(a-.5)*(1+.03*Math.sin(t*7)),'#ff3d5a',78);if(a>=2.85)pill('CONTA NOS COMENTÁRIOS',270,pop(a-2.85),'#ff3d5a',54)}
 captions(i,t)};
window.shots=st;draw(0);window.ready=true;
