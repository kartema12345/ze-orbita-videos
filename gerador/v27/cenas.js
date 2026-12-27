/* V27: e se a Terra fosse lisa como bola de bilhar */
Object.assign(P,{ferro:[[-.72,1.3,.42],[-.98,1.74,.74],[.7,1.1,.1],[.92,1.6,.22],0,0],remo:[[-.7,.95,.3],[-.45,.95,.62],[.7,.95,.3],[.45,.95,.62],0,0],prato:[[-.6,.9,.3],[-.34,.98,.66],[.66,1.0,.2],[.56,1.4,.5],0,0],bravo:[[-.7,.86,-.02],[-.42,.66,.2],[.68,1.15,.05],[.88,1.6,.0],0,1],olha:[[-.58,.78,.06],[-.5,.6,.24],[.72,1.35,.25],[.42,1.86,.55],0,0]});
const AG=new T.Mesh((()=>{const g=new T.PlaneGeometry(80,60,200,160);g.rotateX(-Math.PI/2);g.translate(0,0,-22);return g})(),agM);AG.renderOrder=3;S.add(AG);
/* tabua de passar */
const TA=new T.Group();S.add(TA);{const cv=canv(512,256,(g,w,h)=>{g.fillStyle='#ff5a86';g.fillRect(0,0,w,h);for(let i=0;i<8;i++)for(let j=0;j<4;j++){g.fillStyle='#fff';g.beginPath();g.arc(i*64+(j%2)*32+16,j*64+32,13,0,7);g.fill()}});const sh=new T.Shape();sh.moveTo(-1.0,-.32);sh.lineTo(.55,-.32);sh.quadraticCurveTo(1.15,-.2,1.2,0);sh.quadraticCurveTo(1.15,.2,.55,.32);sh.lineTo(-1.0,.32);sh.quadraticCurveTo(-1.12,0,-1.0,-.32);const g=new T.ExtrudeGeometry(sh,{depth:.09,bevelEnabled:true,bevelSize:.03,bevelThickness:.03,bevelSegments:3});g.rotateX(Math.PI/2);cv.repeat.set(.8,1.6);const q=new T.Mesh(g,new T.MeshStandardMaterial({map:cv,roughness:.8}));q.position.y=.66;q.castShadow=q.receiveShadow=true;TA.add(q);for(const s of[-1,1])for(const z of[-.18,.18])link(cy(met,TA),V(s*.6,0,z),V(-s*.5,.58,z),.03)}
/* Terra na tabua */
const GT=new T.Group();S.add(GT);const gb=pl(earT,GT,{roughness:.6,emissive:0x0a1a40});gb.castShadow=true;gb.scale.setScalar(.44);
const seaT=ptex((x,y,z)=>{const w=fb(x*3+9,y*6,z*3+1,5),n=fb(x*5+2,y*5,z*5);return lm(lm([20,96,200],[44,150,230],n*1.4-.2),[255,255,255],(w-.53)*5)},1024,512);
const MT=[...Array(16)].map((_,i)=>{const g=new T.Group(),a=-.2+h2(i,1)*2.6,b=(h2(i,2)-.45)*1.7,d=V(Math.cos(b)*Math.cos(a),Math.sin(b),Math.cos(b)*Math.sin(a));g.position.copy(d).multiplyScalar(.42);g.quaternion.setFromUnitVectors(UP,d);const h=.12+.1*h2(i,3),c=new T.Mesh(new T.ConeGeometry(.075,h,7),M(0x8a6a4a,.9,{flatShading:true}));c.position.y=h/2;c.castShadow=true;g.add(c);const n=new T.Mesh(new T.ConeGeometry(.032,h*.4,7),whi);n.position.y=h*.83;g.add(n);GT.add(g);return g});
/* ferro */
const IR=new T.Group();S.add(IR);{const sh=new T.Shape();sh.moveTo(-.34,-.2);sh.lineTo(.02,-.2);sh.quadraticCurveTo(.3,-.14,.42,0);sh.quadraticCurveTo(.3,.14,.02,.2);sh.lineTo(-.34,.2);const mk_=(m,k,d,y)=>{const g=new T.ExtrudeGeometry(sh,{depth:d,bevelEnabled:true,bevelSize:.012,bevelThickness:.012,bevelSegments:2});g.rotateX(Math.PI/2);const q=new T.Mesh(g,m);q.scale.set(k,1,k);q.position.y=y;q.castShadow=true;IR.add(q)};mk_(met,1,.05,.05);mk_(M(0x7a3cf0,.3),.9,.13,.19);mk_(M(0xa77bff,.3),.68,.08,.27);const h=new T.Mesh(new T.TorusGeometry(.17,.045,12,30,Math.PI),dk);h.scale.set(1.15,1.05,1);h.position.set(-.06,.26,0);h.castShadow=true;IR.add(h);el(M(0xff2040,.3,{emissive:0xff2040,emissiveIntensity:1}),.2,.29,0,.035,.02,.035,IR)}
/* jatos de agua */
const jM=M(0x1a9cf5,.08,{emissive:0x0a5ac0,emissiveIntensity:.45});const JT=[[.36,.05,.3,.95,.75,.38,.62,.0],[-.36,.12,.2,-1.0,1.0,.3,-1.5,-.7],[.1,-.1,.44,.35,.35,1.0,.75,-.9],[-.2,-.12,.42,-.5,.4,1.0,-.85,-.95]].map(([x,y,z,a,b,c,d,e],i)=>{const k=new T.QuadraticBezierCurve3(V(x,y,z),V(x+(d-x)*.5,Math.max(y,e)+(i?.45:.2),c),V(d+(i==0?.03:0),i==0?.36:e,i==0?.25:c));const g=new T.TubeGeometry(k,30,.065,10);const q=new T.Mesh(g,jM);q.castShadow=true;GT.add(q);return[q,k]});
const POC=[...Array(16)].map((_,i)=>el(jM,0,0,0,.06,.06,.06,S));
/* barco */
const BA=new T.Group();S.add(BA);{const hu=(m,k)=>{const q=new T.Mesh(new T.SphereGeometry(1,48,20,0,6.2832,Math.PI/2,Math.PI/2),m);q.scale.set(1.42*k,.72*k,.82*k);q.castShadow=q.receiveShadow=true;BA.add(q)};hu(M(0xc8622a,.7,{side:2}),1);hu(M(0x8a4a24,.9,{side:2}),.94);const r=new T.Mesh(new T.TorusGeometry(1,.05,10,60),whi);r.rotation.x=Math.PI/2;r.scale.set(1.42,.82,1);r.castShadow=true;BA.add(r);link(cy(wood,BA),V(-.92,-.4,-.25),V(-.92,2.55,-.25),.045);const sh=new T.Shape();sh.moveTo(0,0);sh.lineTo(0,1.5);sh.quadraticCurveTo(-.35,.9,-.95,.1);const v=new T.Mesh(new T.ShapeGeometry(sh,12),M(0xfff0d8,.8,{side:2}));v.position.set(-.95,.85,-.25);v.scale.x=.55;BA.add(v);const f=new T.Mesh(new T.PlaneGeometry(.4,.24),M(0xff3d5a,.7,{side:2}));f.position.set(-.71,2.42,-.25);BA.add(f)}
/* submarino bolha */
const SU=new T.Group();S.add(SU);const suG=new T.Mesh(new T.SphereGeometry(1.16,48,32),new T.MeshStandardMaterial({color:0xbff0ff,roughness:.05,transparent:true,opacity:.16,depthWrite:false}));const hel_=new T.Group();{const m=M(0x12b89a,.35),m2=M(0xffc21f,.4);const q=new T.Mesh(new T.SphereGeometry(1,48,24,0,6.2832,1.35,1.8),m);q.scale.set(1.45,.95,1.2);q.position.y=.62;q.castShadow=true;SU.add(q);const r=new T.Mesh(new T.TorusGeometry(1.13,.085,12,60),m2);r.rotation.x=Math.PI/2;r.position.y=.86;r.scale.set(1.18,1,1);SU.add(r);suG.position.y=1.5;suG.renderOrder=5;SU.add(suG);const s=new T.Mesh(new T.TorusGeometry(.95,.02,8,30,1.1),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.7}));s.position.set(0,1.5,.68);s.rotation.z=1.9;SU.add(s);for(const x of[-1,1]){const c=new T.Mesh(new T.CylinderGeometry(.19,.19,.5,20),m2);c.rotation.z=Math.PI/2;c.position.set(x*1.45,.4,0);SU.add(c)}for(let i=-1;i<=1;i++){el(whi,i*.55,.38,i?.98:1.1,.15,.15,.07,SU);el(M(0x123a5a,.1),i*.55,.38,i?1.03:1.15,.11,.11,.06,SU)}hel_.position.set(1.78,.4,0);SU.add(hel_);for(let i=0;i<3;i++){const p=rb(whi,.05,.36,.12,.02,0,.2,0,(()=>{const g=new T.Group();g.rotation.x=i*2.094;hel_.add(g);return g})())}link(cy(m2,SU),V(-.5,2.4,-.4),V(-.5,3.05,-.4),.06);rb(m2,.3,.16,.2,.04,-.42,3.05,-.4,SU)}
/* corte do mar */
const Co=mk('cor');const oT=canv(64,512,g=>{const r=g.createLinearGradient(0,0,0,512);r.addColorStop(0,'#46d6ff');r.addColorStop(.25,'#1c84e4');r.addColorStop(.7,'#0f3a9a');r.addColorStop(1,'#081454');g.fillStyle=r;g.fillRect(0,0,64,512)});
{const q=new T.Mesh(new T.PlaneGeometry(26,3.9),bas(0xffffff,{map:oT}));q.position.set(0,.75,-1.3);Co.add(q);const f=M(0xc99a5a,.95),f2=M(0x7a4a3a,.95);rb(f,26,.3,3.4,.05,0,-1.3,-.2,Co);rb(f2,26,3,3.2,.05,0,-2.9,-.2,Co)}
const ON=[...Array(26)].map((_,i)=>el(M(0xbff2ff,.2,{emissive:0x2a9ae0,emissiveIntensity:.4}),(i-12.5)*.42,2.68,-1.1,.24,.09,.35,Co));
const RG=new T.Group();Co.add(RG);{const m=bas(0xffd23d);link(new T.Mesh(CG,m),V(0,0,0),V(0,1,0),.01);const a=new T.Mesh(CG,m);link(a,V(0,-.95,0),V(0,2.45,0),.028);RG.add(a);for(const[y,r]of[[-.98,Math.PI],[2.5,0]]){const c=new T.Mesh(new T.ConeGeometry(.12,.24,16),m);c.position.y=y;c.rotation.x=r;RG.add(c)}RG.position.set(1.05,0,.2)}
/* terra com rio, poeira e plancton */
const LD=new T.Group();Co.add(LD);{const q=new T.Mesh(new T.CylinderGeometry(1.15,2.0,4.3,9,6),M(0xa8703c,.95,{flatShading:true})),a=q.geometry.attributes.position;for(let j=0;j<a.count;j++){const k=.9+.25*fb(a.getX(j)*1.4+3,a.getY(j),a.getZ(j)*1.4);a.setX(j,a.getX(j)*k);a.setZ(j,a.getZ(j)*k)}q.geometry.computeVertexNormals();q.position.set(-2.1,1,-.5);q.castShadow=true;LD.add(q);el(M(0x5fb548,.9),-2.1,3.1,-.5,1.22,.24,.9,LD);const cu=new T.CatmullRomCurve3([V(-2.0,3.36,-.3),V(-1.6,3.36,.1),V(-1.2,3.2,.35),V(-.98,2.7,.42),V(-.92,2.5,.4)]);LD.add(new T.Mesh(new T.TubeGeometry(cu,30,.11,10),jM));for(const[x,z]of[[-1.75,-.7],[-2.4,.1]]){link(cy(wood,LD),V(x,3.2,z),V(x,3.7,z),.05);el(M(0x2f9a48,.9),x,3.95,z,.32,.38,.32,LD)}}
const PK=new T.InstancedMesh(new T.SphereGeometry(1,8,6),bas(0x7dff6a),120);PK.frustumCulled=false;S.add(PK);
/* vulcoes do corte */
const V1=vul(Co,0,-.35,4.6,1.7,0x4a3a44),V2=vul(Co,-.85,-.35,4.4,1.75,0x4a3a44),V3=vul(Co,1.05,-.2,2.35,.95,0x5a3a3a);for(const v of[V1,V2])v.traverse(q=>{if(q.isSprite){q.material.opacity=.3;q.scale.multiplyScalar(.6)}});const PV=palm(Co,-1.35,.35,1.0,.5);PV.position.y=2.62;PV.scale.setScalar(.75);el(M(0x4fae52,.9),-.95,2.72,-.2,.85,.2,.6,(()=>{const g=new T.Group();V2.userData.v=g;Co.add(g);return g})());
/* espaco */
const Es=mk('esp');const TE=pl(earT,Es,{emissive:0x0a1a40}),TS=pl(seaT,Es,{emissive:0x0a2a50,transparent:true});const TH=glow(0x5ab4ff,1,Es,0,0,0,.35),TF=face(Es,1);
const OA=[...Array(3)].map(()=>{const g=new T.Group();Es.add(g);[[1.035,0,.062,0xffffff,.62],[1.012,-.09,.085,0x8fe6ff,.7],[1.0,-.2,.07,0x3aa8f0,.62]].forEach(([r,o_,w,c,am])=>{const n=36,g2=new T.BufferGeometry(),ps=[],ix=[];for(let j=0;j<=n;j++){const q=j/n*2-1,la=q*am,lo_=o_-.42*q*q,wd=w*(1-q*q)*1.5+.004;for(const e of[-1,0,1]){const l=lo_+e*wd,rr=r*(1+(e==0?.055:0)*(1-q*q));ps.push(rr*Math.cos(la)*Math.sin(l),rr*Math.sin(la),rr*Math.cos(la)*Math.cos(l))}if(j<n){const k=j*3;for(const m of[0,1])ix.push(k+m,k+m+1,k+m+3,k+m+1,k+m+4,k+m+3)}}g2.setAttribute('position',new T.Float32BufferAttribute(ps,3));g2.setIndex(ix);g2.computeVertexNormals();g.add(new T.Mesh(g2,M(c,.4,{side:2,emissive:c,emissiveIntensity:.3})))});return g});
/* mar: predio de 8 andares */
const PD=new T.Group();S.add(PD);{rb(M(0xff8a5a,.6),1.3,4.2,.9,.05,0,2.1,0,PD);rb(whi,1.42,.14,1.0,.04,0,4.24,0,PD);const l=[];for(let i=0;i<8;i++)for(let j=0;j<4;j++)l.push([-.45+j*.3,.36+i*.5,.46,.18,.26,.03,0,0,0,h2(i,j)>.4?0xffe9a0:0x3a5a9a]);inst(BG,bas(0xffffff),l,PD);for(let i=0;i<8;i++)rb(whi,1.36,.05,.94,.02,0,.1+i*.5,0,PD)}
/* fundo escuro */
const Fu=mk('fun');gnd(Fu,0x2a3a6a,.25,0,3);const CO=new T.Mesh(new T.ConeGeometry(2.1,7,40,1,true),new T.MeshBasicMaterial({color:0xfff2b0,transparent:true,opacity:.13,blending:T.AdditiveBlending,depthWrite:false,side:2}));Fu.add(CO);
const PX=new T.Group();Fu.add(PX);const pxL=(()=>{const m=M(0x5a3a9a,.6);el(m,0,0,0,.5,.42,.36,PX);const c=new T.Mesh(new T.ConeGeometry(.28,.45,4),m);c.rotation.z=-Math.PI/2;c.scale.z=.35;c.position.x=.62;PX.add(c);const g=new T.Group();PX.add(g);g.rotation.y=-.4;for(const s of[-1,1]){el(ew,s*.16,.12,.32,.11,.13,.07,g);el(pu,s*.15,.11,.385,.055,.07,.03,g)}const t=new T.Mesh(new T.TorusGeometry(.15,.03,8,24,Math.PI),bas(0x14082a));t.position.set(0,-.18,.36);g.add(t);for(let i=-1;i<=1;i++){const d=new T.Mesh(new T.ConeGeometry(.03,.08,6),whi);d.position.set(i*.09,-.06,.375);d.rotation.x=Math.PI;g.add(d)}const cu=new T.CatmullRomCurve3([V(-.1,.4,.05),V(-.3,.75,.15),V(-.62,.62,.3)]);PX.add(new T.Mesh(new T.TubeGeometry(cu,20,.025,8),m));el(bas(0xfff6a0),-.64,.58,.3,.075,null,null,PX);return glow(0xffe860,1.2,PX,-.64,.58,.32,.95)})();
/* prato e garfo */
const PR=new T.Group();S.add(PR);{const q=new T.Mesh(new T.CylinderGeometry(.34,.22,.06,40),whi);PR.add(q);const r=new T.Mesh(new T.TorusGeometry(.33,.02,8,40),M(0x2a7ae0,.4));r.rotation.x=Math.PI/2;r.position.y=.03;PR.add(r)}
const GA_=new T.Group();S.add(GA_);{link(cy(met,GA_),V(0,-.3,0),V(0,.12,0),.022);rb(met,.16,.05,.03,.01,0,.14,0,GA_);for(let i=0;i<3;i++)rb(met,.025,.2,.025,.008,(i-1)*.06,.24,0,GA_)}
/* ilha de vulcao */
const Il=new T.Group();S.add(Il);{const q=new T.Mesh(new T.SphereGeometry(1,40,24),M(0x3a2c30,.95,{flatShading:true})),a=q.geometry.attributes.position;for(let j=0;j<a.count;j++){const k=.92+.2*fb(a.getX(j)*3+3,a.getY(j)*3,a.getZ(j)*3);a.setXYZ(j,a.getX(j)*k,a.getY(j)*k,a.getZ(j)*k)}q.geometry.computeVertexNormals();q.scale.set(1.9,.75,1.6);q.receiveShadow=true;Il.add(q);for(let i=0;i<7;i++){const an=i/7*6.283+.3;Il.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3([.25,.55,.85,1.0].map((r,j)=>V(Math.cos(an+.15*j)*1.85*r,.78*Math.sqrt(Math.max(0,1.02-r*r))+.02,Math.sin(an+.15*j)*1.56*r))),20,.045,8),bas(0xff6a1a)))}}const VF=vul(S,1.5,-7,4.2,2.3,0x43343a);
VF.traverse(q=>{if(q.isSprite){q.material.opacity=.25;q.scale.multiplyScalar(.5)}});
/* bilhar */
const Bi=mk('bil');{const f=new T.Mesh(new T.PlaneGeometry(9,14),M(0x0f8a56,1));f.rotation.x=-Math.PI/2;f.position.z=-3;f.receiveShadow=true;Bi.add(f);const w=M(0x7a3e1c,.5);rb(w,9.4,.5,.6,.1,0,.2,-6.2,Bi);for(const s of[-1,1])rb(w,.6,.5,14,.1,s*3.4,.2,-3,Bi);for(const s of[-1,1])el(bas(0x04120c),s*2.9,.02,-5.7,.42,.03,.42,Bi);
 [[-1.35,-1.4,0xffc21f,'1'],[1.4,-2.2,0xe0283c,'3'],[.2,-3.4,0x2a5ae0,'2'],[-1.6,-3.9,0x8a3ad0,'4'],[1.75,-4.4,0xff7a1a,'5'],[-.35,-5,0x141420,'8']].forEach(([x,z,c,n])=>{const q=el(M(c,.12),x,.55,z,.55,null,null,Bi);const p=new T.Mesh(new T.CircleGeometry(.2,30),new T.MeshBasicMaterial({map:canv(128,128,g=>{g.fillStyle='#fff';g.fillRect(0,0,128,128);g.fillStyle='#111';g.font='900 92px Poppins';g.textAlign='center';g.fillText(n,64,97)}),toneMapped:false}));p.position.set(x*.9,.68,z+.56);p.rotation.x=-.22;p.rotation.y=-x*.12;Bi.add(p)})}
const BT=pl(earT,Bi,{roughness:.14,emissive:0x0a1a40});BT.castShadow=true;const BF=face(Bi,1);
const cs=(a,b,c,d,e,f,g,h)=>[a,b,c,d,0,e,f,-3.5,6,6,g,h,1.05,.4];
const CF={qui:[0x2f9be8,0xc8f0ff,0,0,0,0xfff0cc,3.5,-4,7,6,0xe8f6ff,0x6a9a50,1.15,.42],mar:[0x2a86e0,0xc4ecff,0,0,0,0xfff0d4,3.2,-3.5,6,6,0xeaf6ff,0x3a8ab0,1.1,.4],tem:[0x34466e,0x9ab0c8,0,0,0,0xe8f0ff,2.3,-3.5,6,6,0xc8d8f0,0x2a5a80,1.0,.38],cor:[0x3a9ae8,0xd8f4ff,0,0,0,0xfff4dc,3.2,-3,7,7,0xe8f6ff,0x6a8ab0,1.1,.4],esp:[0x040216,0x120a3a,1.8,1.0,0,0xfff4e4,3.2,-5,4,6,0xb0b8ff,0x2a2a6a,.6,.24],fun:[0x01040f,0x04123a,0,0,0,0x8ac8ff,.7,-2,6,5,0x3a6ac8,0x0a1a4a,.7,.16],bil:[0x1a0f2a,0x4a2a3a,0,0,0,0xfff0d0,3.3,-3,7,4,0xffe8d8,0x1a6a48,.9,.4]};
const DEF={
abre:{s:'qui',c:[-.25,2.0,7.0,.02,1.5,0],d:[-.15,1.85,6.0,.02,1.46,0],p:'ferro',x:'shock',nN:1,w:[-.12,.1]},
alisou:{s:'qui',c:[-.8,2.3,7.4,.0,1.7,0],d:[-.6,2.1,6.7,.0,1.65,0],p:'ferro',x:'worry',N:[-.72,2.75,.2,.48],w:[.1,.62]},
casa:{s:'qui',c:[.3,2.6,8.6,-.2,2.2,0],d:[.1,2.5,7.9,-.2,2.2,0],p:'panic',x:'shock',nN:1,w:[1.1,2.1]},
fundo:{s:'cor',c:[-.3,2.0,11.0,0,1.75,0],d:[.2,1.9,10.4,0,2.05,0],p:'fall',x:'worry',N:[-.85,1.2,.9,.5]},
escolha:{s:'mar',c:[.3,2.5,7.6,0,1.95,0],d:[0,2.4,7.0,0,1.95,0],p:'shrug',x:'smug',nN:1,w:[.3,.3]},
sub:{s:'mar',c:[-.2,2.4,8.6,.0,1.75,0],d:[0,2.3,8.0,.0,1.75,0],p:'idle',x:'flat',N:[.42,1.75,.6,1.0],w:[.3,.3]},
praia:{s:'mar',c:[-.5,2.3,6.6,0,2.0,0],d:[-.2,2.2,6.0,0,2.0,0],p:'olha',x:'worry',nN:1,w:[.3,.3]},
zero:{s:'esp',c:[-.3,2.0,8.4,0,2.0,0],d:[.2,2.0,7.6,0,2.0,0],N:[-.95,3.2,.7,.45]},
sombra:{s:'tem',c:[.2,2.2,6.8,0,2.1,0],d:[0,2.0,7.6,0,2.4,0],p:'idle',x:'worry',nN:1,w:[.3,.3]},
onda:{s:'tem',c:[-.6,2.3,11.6,.1,3.2,0],d:[.3,2.2,10.6,.1,3.2,0],p:'panic',x:'shock',N:[1.0,3.0,1.0,.6],w:[.3,.3]},
predio:{s:'tem',c:[-.3,2.2,9.6,.0,2.7,0],d:[.1,2.1,8.8,.0,2.7,0],p:'panic',x:'shock',nN:1,w:[.3,.3]},
volta:{s:'esp',c:[-.4,2.6,8.6,0,2.0,0],d:[.3,2.4,8.0,0,2.0,0],N:[-.95,3.25,.7,.45]},
mergulha:{s:'mar',c:[.2,2.4,7.6,0,1.9,0],d:[0,2.1,7.0,0,1.8,0],p:'panic',x:'angry',nN:1,w:[.45,2.9]},
breu:{s:'fun',c:[-.4,2.2,9.6,.1,2.0,0],d:[.2,2.1,8.8,.1,2.0,0],p:'cheeks',x:'worry',N:[-1.0,2.95,.8,.42]},
almoco:{s:'fun',c:[.3,2.1,6.6,0,1.95,0],d:[.1,2.0,6.0,0,1.95,0],p:'prato',x:'happy',nN:1},
fome:{s:'cor',c:[-.1,2.2,11.2,-.3,2.1,0],d:[.1,2.1,10.4,-.25,2.1,0],N:[.95,3.95,.4,.5]},
desfaz:{s:'fun',c:[-.2,2.1,6.6,0,1.95,0],d:[0,2.0,5.9,0,1.95,0],p:'bravo',x:'angry',nN:1},
vulcao:{s:'cor',c:[.3,2.1,11.0,0,2.1,0],d:[-.1,2.0,10.2,0,2.1,0],N:[-1.0,3.95,.5,.5]},
havai:{s:'cor',c:[-.2,2.1,10.6,.0,1.9,0],d:[.3,2.0,9.8,.05,1.85,0],N:[.95,3.25,.5,.45]},
ilha:{s:'mar',c:[.5,2.7,7.4,0,2.05,0],d:[.2,2.5,6.7,0,2.05,0],p:'sobe',x:'happy',nN:1,w:[.3,.3]},
bilhar:{s:'bil',c:[-.7,2.4,8.6,0,1.35,0],d:[.4,1.9,6.6,0,1.35,0],N:[-.82,2.12,.4,.45]},
fim:{s:'qui',c:[.3,2.1,7.2,.03,1.6,0],d:[-.1,1.95,6.3,.03,1.55,0],p:'ferro',x:'flat',nN:1,w:[-.12,-.12]}};
P.sobe=P.sobe||[[-.72,1.25,.1],[-.8,1.7,.3],[.72,1.25,.1],[.8,1.7,.3],0,0];
const SH=L.map(l=>({k:l.k,...DEF[l.k]}));
const st=L.map((l,i)=>i?l.t-.12:0);st.push(D.frames/D.fps);
const TX=earT;
/* FRAME */
window.draw=(f,cover)=>{const t=f/D.fps;let i=0;while(i<SH.length-1&&t>=st[i+1])i++;const s=SH[i],a=t-st[i],du=st[i+1]-st[i];
 const u=cl(a/du),k=s.k,sc=s.s=='tem'?'mar':s.s,env=(D.env[f]||0)*.6+(D.env[f+1]||0)*.4,e=u*(1.6-.6*u),is=(...l)=>l.includes(k);
 for(const n in sets)sets[n].visible=n==sc;const wz=L[i].w!='n',on=t>=L[i].t-.03&&t<L[i].t+L[i].d,talkZ=wz&&on,talkN=!wz&&on;
 const cp=s.c.map((v,j)=>mix(v,s.d[j],e)),po=V(cp[0],cp[1],cp[2]),lo=V(cp[3],cp[4],cp[5]);if(cover){po.set(-.35,2.35,6.9);lo.set(0,1.75,0)}po.sub(lo).multiplyScalar(1.08).add(lo);po.lerp(lo,.12*Math.exp(-a*7)*(i?1:0));
 const tq=a-1.42; /* ilha: queima */ const sk={abre:.012,casa:.02,onda:.03,predio:.03,mergulha:.02,vulcao:.05*ss(.45,.8,u),ilha:tq>0?.05*Math.exp(-tq*4):0}[k]||0;
 po.x+=Math.sin(t*61)*sk+Math.sin(t*.9)*.03;po.y+=Math.cos(t*53)*sk+Math.sin(t*.7)*.02;cam.position.copy(po);cam.up.set(is('casa','escolha','praia','sombra')?Math.sin(t*1.5)*.025:0,1,0);cam.lookAt(lo);cam.updateMatrixWorld();sky.position.copy(cam.position);
 const c=CF[s.s];U.a.value.set(c[0]);U.b.value.set(c[1]);U.s.value=c[2];U.n.value=c[3];U.t.value=t;U.be.value=0;key.color.set(c[5]);key.intensity=c[6];key.position.set(c[7],c[8],c[9]);key.target.position.set(0,1,0);hemi.color.set(c[10]);hemi.groundColor.set(c[11]);hemi.intensity=c[12];S.environmentIntensity=c[13];S.fog=null;rim.color.set(0xa8c0ff);rim.intensity=1.5;lamp.intensity=sc=='fun'?1.4:.3;nl.distance=3;
 for(const q of[...FL_,...FM,...DUS,...POC,duck,TA,GT,IR,BA,SU,PK,PD,BU,SP_,ESP,PR,GA_,Il,VF,AG])q.visible=false;FOG.intensity=0;scf.visible=false;FM.forEach(q=>q.material.color.set(0x2a2024));
 Z.visible=!!s.p;N.visible=!s.nN&&!cover;if(N.visible){N.position.set(...s.N.slice(0,3));N.scale.setScalar(s.N[3])}
 Z.scale.setScalar(1);Z.position.set(0,0,0);Z.rotation.set(0,0,0);let x=E_[s.x||'flat'],p=P[s.p||'idle'];
 const WY=s.w?mix(s.w[0],s.w[1],k=='mergulha'?ss(.4,1,u):u):0;
 if(sc=='qui'||sc=='mar'){AG.visible=!!s.w&&k!='fim';AG.position.set(0,WY,0);agM.uniforms.t.value=t;agM.uniforms.rx.value=3;const te_=s.s=='tem';agM.uniforms.bh.value=k=='sombra'?mix(.4,6.5,ss(.05,1,u)):is('onda','predio')?7.2:0;agM.uniforms.c1.value.set(te_?0x1a7a9a:0x18b4c8);agM.uniforms.c2.value.set(te_?0x0c3a6a:0x0f6ec0);agM.uniforms.rf.value.set(0xffffff);agM.uniforms.fo.value=1}
 const mar_=Math.sin(t*1.9)*.07,rol=.06*Math.sin(t*1.5);
 const barco=(x0,y0,z0,sc_)=>{BA.visible=true;BA.scale.setScalar(sc_);BA.position.set(x0,y0+.42*sc_+mar_*sc_,z0);BA.rotation.set(.03*Math.sin(t*2.1),-.12,rol);Z.scale.setScalar(sc_);Z.position.set(x0+.1*sc_,y0+(.42-.74)*sc_+mar_*sc_,z0-.05*sc_);Z.rotation.z=rol*.8};
 const subm=(x0,y0,z0,sc_,ze)=>{SU.visible=true;SU.scale.setScalar(sc_);SU.position.set(x0,y0,z0);suG.material.opacity=sc=='mar'?.34:.16;SU.rotation.set(.03*Math.sin(t*1.4),-.1,.04*Math.sin(t*1.2));hel_.rotation.x=t*14;if(ze){Z.scale.setScalar(sc_*.82);Z.position.set(x0,y0+.12*sc_,z0-.05);Z.rotation.z=.03*Math.sin(t*1.2)}};
 const casaI=sc=='qui';
 if(k=='abre'||k=='alisou'||k=='fim'){const fim=k=='fim';TA.visible=GT.visible=IR.visible=true;TA.position.set(-.12,0,.42);GT.position.set(-.52,1.13,.42);GT.rotation.set(.12,0,.05*Math.sin(t*13)*(fim?.2:1));gb.material.map=k=='alisou'&&a>2.2?seaT:earT;gb.rotation.y=2.4+.2*t;Z.position.set(.42,0,-.32);
  const sw=Math.sin(t*(fim?3:7))*.16;IR.position.set(-.52+sw,1.13+.455-.28*sw*sw,.44);IR.rotation.set(.0,-.35,-sw*2.0);const hx=-.52+sw-.42-.05,hy=1.13+.455+.4;p=p.map((q,j)=>j==1?[hx,hy-.0,.76]:j==0?[-.78,1.42,.44]:q);
  const al=k=='abre'?.35*ss(.4,3,a):k=='alisou'?.35+.65*ss(0,2.0,a):0;MT.forEach((g,j)=>g.scale.set(1,Math.max(.02,fim?1:1-cl(al*2.2-h2(j,8)*1.2)),1));
  JT.forEach(([q],j)=>{q.visible=!fim;q.scale.setScalar(1+.05*Math.sin(t*23+j*2))});fumo(-.5+sw,1.75,.35,t,k=='abre'?.6:.32,.7);FM.forEach(q=>q.material.color.set(0xffffff));
  if(!fim){SP_.visible=true;for(let j=0;j<90;j++){const v=(h2(j,1)+t*(1.1+.6*h2(j,2)))%1,n=j%4,g=JT[n][1].getPoint(Math.min(1,.55+.45*v)),r=.05+.4*Math.max(0,v-.5);const w=V(g.x,g.y,g.z);GT.localToWorld(w);const s_=n==0?1:.8;pin(SP_,j,w.x+(h2(j,3)-.5)*r*2.4,w.y+(h2(j,4)-.4)*r*2*s_-(v>.8?(v-.8)*1.4:0),w.z+(h2(j,5)-.3)*r*1.6,(.022+.045*h2(j,6)**2)*(1.15-v))}SP_.instanceMatrix.needsUpdate=true;
   const fc_=[[.0,.1],[.22,-.02],[-.2,-.05],[.05,-.2]];for(let j=0;j<10;j++){const q=POC[j],v=(t*2.2+j/10)%1;q.visible=true;const an=j*2.4;q.position.set(.13+Math.cos(an)*(.05+.26*v),1.47+Math.sin(an)*(.04+.2*v)-.25*v*v,.42+.12*(1-v));q.scale.setScalar(.06*(1-v)+.012)}}
  if(cover)AG.visible=true}
 if(k=='casa'){barco(.0,WY,.6,.78);p=P.panic;SP_.visible=true;for(let j=0;j<90;j++){const v=(h2(j,1)+t*(.55+.4*h2(j,2)))%1,x0=(h2(j,3)-.5)*4.4;pin(SP_,j,x0,WY+1.3*v*(1.2-v),-.9-3*h2(j,4),(.02+.04*h2(j,5)**2)*(1-v))}SP_.instanceMatrix.needsUpdate=true}
 if(sc=='cor'){FL_.forEach(q=>q.material.blending=T.NormalBlending);ON.forEach((q,j)=>q.position.y=2.66+.05*Math.sin(t*2.6+j*1.1));RG.visible=k=='fundo'&&a>1.7;LD.visible=k=='fome';V1.visible=k=='vulcao';V2.visible=V3.visible=PV.visible=k=='havai';V2.userData.v.visible=k=='havai';PK.visible=k=='fome';
  if(k=='fundo'){barco(-.1,2.6,-.1,.42);BA.rotation.z=.08*Math.sin(t*2)}
  if(k=='fome'){const g=ss(.83,1.0,u);LD.position.y=-4.6*g;LD.position.x=.55;DUS.forEach((q,j)=>{const v=(h2(j,1)+t*.42)%1;q.visible=g<.9;q.material.color.set(0xd8a060);q.position.set(mix(-1.1,1.7,v),3.5+.5*h2(j,2)-1.1*v*v,.3);q.scale.setScalar(.45+.4*v);q.material.opacity=.55*Math.sin(v*3.14)*(1-g)});const vi=1-.82*ss(.86,1,u);for(let j=0;j<120;j++){pin(PK,j,mix(-.35,1.75,h2(j,1))+.08*Math.sin(t*1.2+j),2.35-1.15*h2(j,2)**1.3+.05*Math.sin(t*1.7+j*2),-.6+.8*h2(j,3),(.024+.026*h2(j,4))*(h2(j,7)<vi?1:0))}PK.instanceMatrix.needsUpdate=true}
  if(k=='vulcao'){const g=ss(.38,.9,u);V1.position.y=mix(-5.2,-1.15,g);BU.visible=true;for(let j=0;j<70;j++){const v=(h2(j,1)+t*.6)%1,y0=V1.position.y+4.5;const y=mix(Math.max(-1.1,Math.min(y0,2.4)),2.6,v);pin(BU,j,(h2(j,2)-.5)*.9+.12*Math.sin(j+t*3),y,.1+.3*h2(j,3),(.025+.04*h2(j,4))*Math.sin(v*3.14)*(y0<2.7?ss(.2,.4,u):0))}BU.instanceMatrix.needsUpdate=true;if(V1.position.y>-1.95){const q=ss(-1.95,-1.3,V1.position.y);fogo(0,60,0,V1.position.y+4.55,-.2,.7,1.4,t*1.2,q*1.1);fumo(0,V1.position.y+5.1,-.3,t*.8,.5*q,2.2);FOG.color.set(0xff7a30);FOG.position.set(0,4,1);FOG.intensity=14*q}}
  if(k=='havai'){V2.position.y=-1.2;V3.position.y=-1.15;fumo(-.85,3.3,-.35,t*.7,.4,1);FM.forEach(q=>q.material.color.set(0xd8d8e0));BU.visible=true;for(let j=0;j<70;j++){const v=(h2(j,1)+t*.5)%1;pin(BU,j,1.05+(h2(j,2)-.5)*.35+.1*Math.sin(j+t*3)*v,mix(1.25,2.55,v),.1,(.022+.035*h2(j,4))*Math.sin(v*3.14))}BU.instanceMatrix.needsUpdate=true}}
 if(sc=='mar'){if(is('escolha','praia','sombra'))barco(0,WY,0,1);if(k=='praia'){duck.visible=false}
  if(k=='sub'){barco(-.85,WY,-3.4,.75);subm(.42,WY-.12+.05*Math.sin(t*2),.6,.66,false);N.position.y=SU.position.y+1.0}
  if(k=='sombra'){const d=ss(.1,.9,u);key.intensity*=1-.5*d;x=u>.5?E_.shock:E_.worry}
  if(k=='onda'){const h=.8+.9*ss(0,1,u);barco(-.35,WY+h*.5,-1.2,.62);BA.rotation.z=.2*Math.sin(t*2.2);Z.rotation.z=BA.rotation.z}
  if(k=='predio'){PD.visible=true;PD.position.set(.95,WY-.05,-3.0);PD.scale.setScalar(1.05);PD.rotation.y=-.22;barco(-.75,WY+.1,-.6,.72);duck.visible=true;duck.position.set(.78,WY+4.52,-2.58);duck.scale.setScalar(1.35);duck.rotation.set(0,-.6,.1*Math.sin(t*5))}
  if(k=='mergulha'){subm(0,.05+.06*Math.sin(t*2),0,1,true);p=u<.5?P.bravo:P.sobe;BU.visible=false;SP_.visible=true;for(let j=0;j<90;j++){const v=(h2(j,1)+t*.8)%1,an=h2(j,2)*6.283;pin(SP_,j,Math.cos(an)*(1.35+.4*v),WY+.9*v*(1.1-v),Math.sin(an)*(1.2+.3*v)+.2,(.02+.05*h2(j,3)**2)*(1-v))}SP_.instanceMatrix.needsUpdate=true}
  if(k=='ilha'){FL_.forEach(q=>q.material.blending=T.NormalBlending);Il.visible=VF.visible=true;Il.position.set(0,WY-.1,-.1);VF.position.set(1.5,WY-.6,-7);fumo(1.5,WY+3.9,-7,t*.7,.5,3);fogo(0,24,1.5,WY+3.5,-6.8,.9,1.5,t,1);Z.position.y=WY+.58;if(tq>0){const h=.42*Math.abs(Math.sin(tq*8));Z.position.y+=h;Z.position.x=.1*Math.sin(tq*8);x=E_.shock;p=P.panic;FM.forEach((q,j)=>{if(j%2){const v=(t*1.4+j/26)%1;q.visible=true;q.material.color.set(0xffffff);q.position.set((j%4<2?-1:1)*(.2+.2*v),WY+.7+.8*v,.35);q.scale.setScalar(.25+.5*v);q.material.opacity=.7*(1-v)}})}FOG.color.set(0xff6a20);FOG.position.set(0,WY+.9,1);FOG.intensity=3}
  if(is('escolha','sub','praia','sombra')){ESP.visible=true;ESP.position.set(BA.position.x,WY+.06,BA.position.z);ESP.scale.set(2.65*BA.scale.x,1.65*BA.scale.x,1);ESP.material.opacity=.7}}
 if(sc=='esp'){const z0=k=='zero'?ss(.52,.72,u):1;TE.position.set(0,1.85,0);TS.position.copy(TE.position);TE.scale.setScalar(1.12);TS.scale.setScalar(1.125);TE.rotation.set(.15,2.2+t*.25,0);TS.rotation.copy(TE.rotation);TS.material.opacity=z0;TE.visible=z0<1;TS.visible=z0>0;TH.position.set(0,1.85,-1);TH.scale.setScalar(4.4);TF.position.copy(TE.position);TF.scale.setScalar(1.12);TF.rotation.y=.1*Math.sin(t);TF.userData.ey.forEach(q=>q.scale.y=(t*.5)%1<.05?.1:1);
  OA.forEach((g,j)=>{g.visible=k=='volta';g.position.copy(TE.position);g.scale.setScalar(1.12*(1+.012*Math.sin(t*5+j)));g.rotation.set(.1,-1.0+a*1.0+j*2.094,0)});
  if(k=='volta'){TF.visible=false;BA.visible=true;const an=-.72+a*1.0;BA.scale.setScalar(.24);BA.position.set(Math.sin(an)*1.3,1.9,Math.cos(an)*1.3);BA.rotation.set(0,an+3.14,.16*Math.sin(t*6));Z.visible=false}else TF.visible=true}
 if(sc=='fun'){const sy_=.62+.07*Math.sin(t*1.3);subm(k=='breu'?.15:0,sy_,0,k=='breu'?.85:1,true);CO.position.set(-2.2,sy_-.3,1.4);CO.visible=false;CO.rotation.set(0,0,-1.95+.05*Math.sin(t));CO.position.set(-2.6,sy_+.9,.3);FOG.color.set(0xbfe8ff);FOG.position.set(0,2.6,2.6);FOG.intensity=10;BU.visible=true;for(let j=0;j<70;j++){const v=(h2(j,1)-t*.04+9)%1;pin(BU,j,(h2(j,2)-.5)*7+.1*Math.sin(t+j),mix(-.2,5,v),-3+4*h2(j,3),.008+.014*h2(j,4))}BU.instanceMatrix.needsUpdate=true;
  PX.visible=k=='breu'||k=='almoco';const q=k=='breu'?ss(.2,.7,u):1;PX.position.set(k=='breu'?mix(3.2,.95,q):.72,(k=='breu'?2.72:3.62)+.06*Math.sin(t*2),k=='breu'?.9:-.8);PX.scale.setScalar(k=='breu'?.6:.5);PX.rotation.set(0,-.1,.05*Math.sin(t*3));pxL.material.opacity=.8+.2*Math.sin(t*9);
  if(k=='almoco'){PR.visible=GA_.visible=true}}
 if(sc=='bil'){BT.position.set(.05,.92,.2);BT.scale.setScalar(.92);BT.rotation.set(.1,2.3+t*.35,0);BF.position.copy(BT.position);BF.scale.setScalar(.92);BF.rotation.y=.1*Math.sin(t);BF.userData.ey.forEach(q=>q.scale.y=(t*.5)%1<.05?.1:1)}
 if(casaI)Qi.position.y=0;
 if(k=='fim'){x=a<1.0?E_.flat:E_.happy;if(a>du-1.5)p=[p[0],p[1],...P.you.slice(2)]}
 if(k=='almoco'&&u>.7)x=E_.worry;
 const en=ss(0,.16,a);p=p.map((q,j)=>Array.isArray(q)?q.map((v,m)=>mix(P.idle[j][m],v,i==0?1:.35+.65*en)):q);
 arms(p,t,is('abre','casa','onda','predio')||(k=='ilha'&&tq>0));
 if(Z.visible){const b_=Math.sin(t*2.4)*.012;body.scale.set(1-b_*.5,1+b_,1);HD.position.y=1.72+b_*1.5+(talkZ?env*.03:0);
  const lk={abre:[-.5+.2*Math.sin(t*4),-.35],alisou:[-.7,a<2?-.4:.4],casa:[.3*Math.sin(t*4),.1],fundo:[.2,-.8],escolha:[0,.05],sub:[.8,-.1],praia:[Math.sin(t*2),.1],sombra:u<.55?[.5,.3]:[.1,.8],onda:[.3*Math.sin(t*5),.4],predio:[.7,.5],mergulha:[0,.1],breu:[.7,-.2],almoco:[0,.05],desfaz:[-.1,.2],ilha:tq>0?[0,-.7]:[.4,.1],fim:a<1?[-.6,-.4]:[0,.05]}[k]||[0,0];
  HD.rotation.set(-lk[1]*.2+(talkZ?Math.sin(t*6)*.025:0),lk[0]*.4+cam.position.x*.1+Math.sin(t*1.1)*.03,Math.sin(t*1.7)*.03);
  LG.forEach(l=>{const w=k=='ilha'&&tq>0?Math.max(0,Math.sin(tq*8+(l.s>0?0:3.14))):0;l.b.position.set(l.s*.21,.09+.2*w,.07+.1*w);l.b.rotation.x=0;link(l.a,V(l.s*.18,.55,0),V(l.b.position.x,l.b.position.y+.07,l.b.position.z-.05),.145)});
  const bl=(t*.37+.13)%1<.045||(t*.61+.4)%1<.03?.1:1;eyes.forEach(([g,q])=>{g.scale.y=x.e*(i==0&&a<.3?1:bl);g.scale.x=mix(1,x.e,.5);q.position.set(lk[0]*.045,cl(lk[1],-1,1)*.045,0)});brows.forEach((q,j)=>{const m=j?1:-1;q.position.y=.215+x.b+(talkZ?env*.012:0);q.rotation.z=Math.PI/2+m*x.r});
  mouth(x.w*(talkZ?1-env*.18:1),x.s,talkZ?.012+env*.12:x==E_.shock?.07:x==E_.happy?.05:0);cheek.forEach(q=>q.visible=false)}
 Z.updateMatrixWorld(true);if(PR.visible){const h=Z.localToWorld(AR[0].h.position.clone());PR.position.copy(h).add(V(.02,.16,.1));PR.rotation.set(.45,0,-.1);const g=Z.localToWorld(AR[1].h.position.clone());GA_.position.copy(g).add(V(0,.12,.08));GA_.rotation.set(.1,0,.15*Math.sin(t*5))}
 if(N.visible){nl.intensity=.4;N.position.y+=Math.sin(t*2.3)*.045;N.lookAt(mix(N.position.x,cam.position.x,.8),cam.position.y,cam.position.z);N.rotation.z+=Math.sin(t*1.9)*.07;nb.forEach((q,j)=>{const v=talkN?.02+env*.075*(.5+.5*Math.sin(t*31+j*1.7)):.012;q.scale.set(.02,v,.012)});const q=(t*.43)%1<.04?.15:1;ne.forEach(m=>m.scale.y=.045*q)}else nl.intensity=0;nl.position.set(0,0,.5);
 glow_.visible=casaI;glow_.material.opacity=k=='casa'?.35:.7;
 R.render(S,cam);o.drawImage(R.domElement,0,0,W,H);
 const vg=o.createRadialGradient(W/2,H*.45,H*.3,W/2,H*.5,H*.72);vg.addColorStop(0,'rgba(5,3,25,0)');vg.addColorStop(1,'rgba(5,3,25,.25)');o.fillStyle=vg;o.fillRect(0,0,W,H);
 if(cover){txt(cover[0],W/2,270,`900 ${cover[2]||140}px Poppins`,'#fff',30);txt(cover[1],W/2,440,`900 ${cover[3]||150}px Poppins`,'#ffd23d',32);return}
 if(t<3.4)qbox(t,t<.3?mix(.92,1,ss(0,.3,t)):1-ss(3.2,3.4,t)*.999);
 const sub=(s,y=400)=>txt(s,W/2,y,'800 50px Poppins','#fff',14),A_='#e0701a',B_='#0f9a84';
 if(k=='alisou')pill('SEM MORRO, SEM BURACO',270,pop(a-1.7),'#ff3d5a',62);
 if(k=='fundo'){big('2,5 km',310,pop(a-1.75),'#ffd23d',180);if(a>1.8)sub('DE FUNDO, NO PLANETA TODO',410)}
 if(k=='escolha')opc('BARCO','SUBMARINO',pop(a-.15),a>2.05?0:-1,A_,B_);
 if(k=='sub')opc('BARCO','SUBMARINO',1,1,A_,B_);
 if(k=='zero'){const z0=u>.6;big(z0?'0%':'29%',300,pop(z0?a-du*.6:a-.9),z0?'#ff5a6a':'#7dff8a',190);if(a>.95)sub('DE TERRA FIRME',400)}
 if(k=='onda'){big('+23 metros',310,pop(a-3.7),'#ffd23d',150);if(a>3.75)sub('ONDA MEDIDA EM 2018',405)}
 if(k=='predio')pill('8 ANDARES!',180,pop(a-.5),'#ff3d5a',84);
 if(k=='volta')pill('SEM NADA NO CAMINHO',230,pop(a-.6),'#1f86d0',62);
 if(k=='breu'){big('200 m',300,pop(a-1.6),'#ffd23d',180);if(a>1.65)sub('DAQUI PRA BAIXO, QUASE SEM LUZ',400)}
 if(k=='fome'){lab('PLÂNCTON',.75,1.0,.2,pop(a-1.1)*(1-ss(.85,.95,u)*.999),'#b8ff9a',0);pill(u>.84?'SEM TERRA, MENOS COMIDA':'COMIDA QUE VEM DA TERRA',230,u>.84?pop(a-du*.84):pop(a-1.4),u>.84?'#ff3d5a':'#c8782a',56)}
 if(k=='vulcao')pill('ILHA NOVA!',230,pop(a-du*.75),'#e0401a',88);
 if(k=='havai'){lab('HAVAÍ',-.85,4.25,-.2,pop(a-.3)*(1-ss(2.7,3,a)*.999),'#ffd23d',-40);if(a>1.6)lab('CRESCENDO AGORA',.72,-.5,.9,pop(a-1.6),'#fff',0);if(a>3){big('1.000 m',300,pop(a-3),'#ffd23d',150);sub('ATÉ A SUPERFÍCIE',390)}}
 if(k=='bilhar'){big('0,04 mm',310,pop(a-3.35),'#ffd23d',170);if(a>3.4)sub('ALTURA DO EVEREST NESSA BOLA',405)}
 if(k=='fim'){const m=du-1.5;if(a>1.1&&a<m)pill('SEGUE O ZÉ',270,pop(a-1.1)*(1+.03*Math.sin(t*7)),'#ff3d5a',78);if(a>=m)opc('BARCO','SUBMARINO',pop(a-m),a<m+.6?0:-1,A_,B_)}
 captions(i,t)};
const glow_=glow(0xfff2b0,7,S,-3.2,7.4,-14,.9);
window.shots=st;draw(0);window.ready=true;
