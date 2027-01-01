/* V43: o ceu de 2027 visto do Brasil. Tudo num bloco, para nao brigar com nomes da base */
{const GEO=await(await fetch('geo.json')).json();
Object.assign(P,{
susto:[[-.66,1.08,.14],[-.82,1.42,.4],[.66,1.12,.12],[.62,1.66,.34],0,0],
cabeca:[[-.64,1.3,.16],[-.48,1.86,.34],[.64,1.3,.16],[.48,1.86,.34],0,0],
aponta:[[-.66,1.02,.16],[-.84,1.34,.4],[.7,.86,-.02],[.42,.66,.2],1,0],
sobeE:[[-.66,1.16,.12],[-.76,1.72,.3],[.7,.86,-.02],[.42,.66,.2],1,0],
segura:[[-.62,.86,.22],[-.74,.92,.45],[.7,.86,-.02],[.42,.66,.2],0,0],
cadaS:[[-.7,.86,-.02],[-.42,.66,.2],[.62,.82,.12],[.92,1.02,.34],0,0],
maoR:[[-.7,.86,-.02],[-.42,.66,.2],[.62,.95,.3],[.62,1.38,.42],0,0],
fesR:[[-.7,.86,-.02],[-.42,.66,.2],[.7,1.16,.1],[.9,1.72,.22],0,0],
oculos:[[-.6,1.2,.3],[-.44,1.68,.5],[.6,1.2,.3],[.44,1.68,.5],0,0],
festa:[[-.68,1.16,.1],[-.84,1.72,.22],[.7,1.16,.1],[.88,1.72,.22],0,0],
coxa:[[-.66,.84,.1],[-.5,.58,.3],[.66,.84,.1],[.5,.58,.3],0,0],
vocev:[[-.62,.92,.2],[-.6,1.12,.52],[.56,.92,.34],[.42,1.0,.72],0,2]});
{const nk=cy(skin,Z);nk.scale.set(.15,.22,.15);nk.position.y=1.26}
el(hair,0,.335,.17,.33,.105,.25,HD);
/* gola de Sol da fantasia */
const GO=new T.Group();Z.add(GO);{const cs=[M(0xffd02a,.5),M(0xff5a8a,.5)];for(let i=0;i<16;i++){const a=i/16*6.283,q=new T.Mesh(new T.ConeGeometry(.1,.34,4),cs[i%2]);q.scale.z=.45;const d=V(Math.cos(a),-.28,Math.sin(a)).normalize();q.position.set(Math.cos(a)*.37,1.17,Math.sin(a)*.37);q.quaternion.setFromUnitVectors(UP,d);q.castShadow=true;GO.add(q)}const t=new T.Mesh(new T.TorusGeometry(.26,.06,12,36),M(0x22b8a8,.5));t.rotation.x=Math.PI/2;t.position.y=1.21;GO.add(t)}
const tex=(w,h,f,rx=1,ry=1)=>{const t=canv(w,h,f);t.repeat.set(rx,ry);return t};
const ZX=.56,rr=(g,x,y,w,h,r,c)=>{g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()};
/* ---------- rua de Carnaval ---------- */
const Ru=mk('rua');const winM=new T.MeshStandardMaterial({color:0x8fd0f0,roughness:.25,emissive:0xffc860,emissiveIntensity:0});
{const f=new T.Mesh(new T.PlaneGeometry(26,30),new T.MeshStandardMaterial({roughness:.95,map:tex(256,256,g=>{g.fillStyle='#d8b48c';g.fillRect(0,0,256,256);for(let j=0;j<8;j++)for(let i=0;i<8;i++){const v=h2(i+3,j+7);g.fillStyle=`hsl(${26+10*v},${38+10*v}%,${64+12*v}%)`;g.beginPath();g.roundRect(i*32+(j%2)*16-15,j*32+2,28,27,9);g.fill()}},9,10)}));f.rotation.x=-Math.PI/2;f.position.z=-8;f.receiveShadow=true;Ru.add(f);
 const casa=(x,z,w,h,c,c2,tl,nj)=>{const g=new T.Group();g.position.set(x,0,z);Ru.add(g);rb(M(c,.9),w,h,1.6,.03,0,h/2,0,g);rb(M(c2,.9),w+.04,.4,1.66,.02,0,.2,0,g);rb(M(tl,.85),w+.3,.16,2.0,.04,0,h+.06,0,g);rb(M(0xfff6e6,.7),w+.06,.08,1.68,.02,0,h-.12,0,g);
  for(let i=0;i<nj;i++)for(const y of[1.75,h-.62]){if(y<1.7)continue;const X=(i-(nj-1)/2)*.95;rb(M(0xfff6e6,.6),.62,.74,.1,.03,X,y,.82,g);rb(winM,.48,.6,.1,.02,X,y,.85,g);rb(M(0xfff6e6,.6),.04,.6,.04,.01,X,y,.92,g);rb(M(0xfff6e6,.6),.7,.07,.2,.02,X,y-.38,.9,g)}
  rb(M(0x2a7a9a,.6),.62,1.15,.1,.03,0,.58,.82,g);return g};
 casa(-2.55,-5.2,2.3,3.3,0x2f9ac8,0x1f6e9a,0xc8502e,2);casa(2.35,-5.4,2.5,3.0,0x38a860,0x1f7a44,0xc8502e,2);casa(-3.3,-9,2.6,3.6,0xff9a5a,0xd87030,0xb8482a,2);casa(3.5,-9.4,2.6,3.5,0xff8a6a,0xd85a40,0xb8482a,2);casa(-3.6,-13,2.6,3.2,0xf0a0c0,0xc86a90,0xb8482a,2);casa(3.9,-13.4,2.6,3.3,0xffe08a,0xd8a840,0xb8482a,2);
 const mo=M(0x4aa860,.95);for(let i=0;i<5;i++)el(mo,-9+i*4.4,-.4,-26,3.6,2.0+.5*h2(i,3),2,Ru).castShadow=false;
 /* bandeirinhas */
 const cs=[0xff3d5a,0xffd23d,0x2a8af0,0x2ac87a,0xff7ad0],bl=[];for(const[z,y0,sg]of[[-4.1,3.1,.5],[-7.6,3.35,.5],[-11,3.3,.45]]){const pts=[];for(let i=0;i<=22;i++){const u=i/22*2-1;pts.push(V(u*2.3,y0-sg*(1-u*u),z));if(i<22)bl.push([(u+.045)*2.3,y0-sg*(1-(u+.045)**2)-.13,z,.085,.13,.02,0,0,Math.PI,cs[i%5]])}const m=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),40,.012,6),M(0xffffff,.7));Ru.add(m)}inst(new T.ConeGeometry(1,2,3),M(0xffffff,.7),bl,Ru);
 const cf=[];for(let i=0;i<260;i++){const x=(h2(i,1)-.5)*7,z=1.6-h2(i,2)*9;cf.push([x,.012+.004*h2(i,9),z,.045,.006,.045,0,h2(i,3)*6,0,cs[i%5]])}inst(BG,M(0xffffff,.8),cf,Ru)}
/* confete no ar */
const NF=150,CFo=new T.InstancedMesh(BG,M(0xffffff,.7),NF);CFo.frustumCulled=false;{const cs=[0xff3d5a,0xffd23d,0x2a8af0,0x2ac87a,0xff7ad0];for(let i=0;i<NF;i++)CFo.setColorAt(i,new T.Color(cs[i%5]))}S.add(CFo);
const confete=(t,T0)=>{const b=t-T0;CFo.visible=b>0&&b<4;if(!CFo.visible)return;for(let i=0;i<NF;i++){const an=h2(i,1)*6.28,v=.5+1.5*h2(i,2),vy=2.2+2.2*h2(i,3),tt=Math.min(b,8),yy=.1+vy*(1-Math.exp(-tt*2.2))/1.6-.75*Math.max(0,tt-.25)*(.7+.5*h2(i,6));const y=Math.max(.02,yy);sety(CFo,i,-.6+Math.cos(an)*v*(1-Math.exp(-tt*2)),y,-1.3+Math.sin(an)*v*.8*(1-Math.exp(-tt*2)),.05,.05,.008,y>.03?t*5+i:1.57,y>.03?t*4*h2(i,7):0,i)}CFo.instanceMatrix.needsUpdate=true};
/* ---------- painel do Sol e Lua de papel ---------- */
const SP=new T.Group();Ru.add(SP);const DR=.62,DY=1.42,SX=-.58,SZ=-.5;
const sunT=tex(512,512,g=>{g.fillStyle='#ffc21a';g.fillRect(0,0,512,512);g.fillStyle='#ffdc55';g.beginPath();g.arc(256,256,205,0,7);g.fill();for(const x of[215,350]){g.fillStyle='#fff';g.beginPath();g.ellipse(x,275,33,42,0,0,7);g.fill();g.fillStyle='#3a1a08';g.beginPath();g.ellipse(x-6,268,17,23,0,0,7);g.fill();g.strokeStyle='#8a4a08';g.lineWidth=12;g.lineCap='round';g.beginPath();const s=x<280?-1:1;g.moveTo(x-s*30,212);g.lineTo(x+s*28,232);g.stroke()}g.strokeStyle='#8a3a08';g.lineWidth=13;g.beginPath();g.arc(285,400,46,Math.PI*1.15,Math.PI*1.85);g.stroke();g.fillStyle='rgba(255,90,70,.45)';for(const x of[150,408]){g.beginPath();g.arc(x,340,30,0,7);g.fill()}});
const dG=new T.RingGeometry(.001,DR,64,26),dP=dG.attributes.position.array.slice();const DI=new T.Mesh(dG,new T.MeshStandardMaterial({map:sunT,roughness:.8,side:2}));DI.position.set(0,DY,0);DI.castShadow=true;SP.add(DI);
rb(M(0xa8683a,.8),.09,1.0,.07,.01,0,.45,-.07,SP);rb(M(0xa8683a,.8),.7,.08,.35,.02,0,.04,-.05,SP);
const RY=[];for(let i=0;i<12;i++){const a=i/12*6.283+.26,s=new T.Shape();s.moveTo(-.11,0);s.lineTo(.11,0);s.lineTo(0,.27);const q=new T.Mesh(new T.ExtrudeGeometry(s,{depth:.025,bevelEnabled:false}),M(i%2?0xff8a1a:0xffb01a,.8));q.castShadow=true;q.userData.a=a;RY.push(q);if(i==4||i==7)Ru.add(q);else SP.add(q)}
const luT=ptex((x,y,z)=>{const n=fb(x*3+4,y*3,z*3);let k=lm([196,198,214],[240,240,248],n*1.3);for(const[a,b,c,r]of[[.3,.4,.86,.3],[-.5,.1,.86,.24],[.15,-.45,.88,.26],[-.25,.65,.7,.2],[.75,-.1,.65,.24],[-.7,-.45,.55,.2],[0,0,1,.14],[-.1,.3,-.95,.3],[.5,-.5,-.7,.28]]){const d=Math.hypot(x-a,y-b,z-c);if(d<r)k=lm([140,142,168],[184,186,206],d/r);else if(d<r*1.22)k=[250,250,255]}return k},768,384);
const SHR=[...Array(18)].map((_,i)=>{const s=new T.Shape(),w=.07+.03*h2(i,3);s.moveTo(-w,0);s.lineTo(w,0);s.lineTo((h2(i,5)-.5)*.06,.13+.09*h2(i,7));const q=new T.Mesh(new T.ShapeGeometry(s),new T.MeshStandardMaterial({color:i%3?0xd89a4a:0xffe08a,roughness:.9,side:2}));q.castShadow=true;SP.add(q);return q});
const LU=pl(luT,Ru,{roughness:.95});LU.castShadow=true;const LR=.43;LU.scale.setScalar(LR);
const painel=(t,TQ)=>{const T1=TQ+.62,f=t<TQ?.0+.035*Math.sin(t*9)*ss(1.5,TQ,t)+.10*ss(TQ-.8,TQ,t):t<T1?mix(.10,1.50,((t-TQ)/.62)**2):1.50-.10*Math.abs(Math.sin((t-T1)*9))*Math.exp(-(t-T1)*5);
 SP.position.set(SX,0,SZ);SP.rotation.x=-f;const k=Math.min(t,TQ),ro=ss(1.5,TQ,k),mx=mix(-.20,-.02,.25*k/TQ+.75*ro),my=mix(.27,.06,.25*k/TQ+.75*ro),dz=mix(.16,.04,.6*ss(-.3,1.8,k)+.4*ro);SHR.forEach((q,i)=>{const A=i/18*6.283+.1*h2(i,1),x=mx+Math.cos(A)*LR*.97,y=my+Math.sin(A)*LR*.97;q.visible=Math.hypot(x,y)<DR-.03;q.position.set(x,DY+y,.03);q.rotation.set(0,0,A-1.5708);q.rotateX(.75+.35*h2(i,9)+.1*Math.sin(t*14+i)*(t<TQ?1:0))});
 const a=dG.attributes.position;for(let i=0;i<a.count;i++){const x=dP[i*3],y=dP[i*3+1],d=Math.hypot(x-mx,y-my),q=LR+.05;let z=d<q?Math.min(0,dz-Math.sqrt(q*q-d*d)):0;z-=.05*Math.max(0,1-Math.abs(d-q)/.2)*(.5+Math.sin(Math.atan2(y-my,x-mx)*9)*.5);a.setXYZ(i,x*(1-.05*ss(0,TQ,k)),y,z)}a.needsUpdate=true;dG.computeVertexNormals();
 RY.forEach((q,i)=>{const A=q.userData.a;if(i==4||i==7){q.position.set(i==4?-1.02:-.18,.03,i==4?.45:.55);let hop=0;if(t>T1){const b=t-T1;hop=.5*Math.max(0,Math.sin(Math.min(1,b/.5)*3.14))}q.position.y+=hop;q.rotation.set(-1.5+hop*3,0,i==4?.8:-.6);return}const bd=i==3||i==5?-.7:0;q.position.set(Math.cos(A)*DR*.96,DY+Math.sin(A)*DR*.96,-.01);q.rotation.set(0,0,A-1.5708);q.rotateX(bd)});
 if(t<TQ){LU.position.set(SX+mx,DY+my+.0,SZ+dz+.02);LU.position.applyAxisAngle(V(0,0,0),0);LU.rotation.set(.5+ro*1.4,.2,-ro*1.1)}
 else{const b=t-TQ,v=cl(b/.75),e=Math.max(0,b-.75);LU.position.set(mix(SX-.02,-1.02,v),Math.max(LR,mix(DY+.06,LR,v*v)+.25*v*(1-v)+.22*Math.abs(Math.sin(e*7))*Math.exp(-e*4)),mix(SZ+.12,-1.25,v));LU.rotation.set(1.9-v*2,.2,-1.1+v*2.2+.25*(1-Math.exp(-e*2)))}};
/* ---------- campinho ---------- */
const Ca=mk('cam');{gnd(Ca,0x3c8a48,.25,0,8);const w=M(0xf4f6ff,.5,{emissive:0x8a90b0,emissiveIntensity:.25});const g=new T.Group();g.position.set(-.9,0,-6.5);Ca.add(g);for(const x of[-1.5,1.5])link(cy(w,g),V(x,0,0),V(x,1.55,0),.06);link(cy(w,g),V(-1.5,1.55,0),V(1.5,1.55,0),.06);const nm=new T.MeshBasicMaterial({color:0xc8d0f0,transparent:true,opacity:.35});for(let i=0;i<=10;i++)link(cy(nm,g),V(-1.5+i*.3,1.55,0),V(-1.5+i*.3,0,-.9),.008);for(let j=1;j<6;j++)link(cy(nm,g),V(-1.5,1.55-j*.28,-j*.16),V(1.5,1.55-j*.28,-j*.16),.008);
 const wl=M(0xb86a58,.9);rb(wl,24,1.1,.3,.02,0,.45,-10.5,Ca);rb(M(0xf0e0c8,.9),24,.1,.4,.02,0,1.03,-10.5,Ca);for(let i=0;i<9;i++){const x=-9+i*2.2;el(M(i%2?0x1f5a3c:0x2a6a44,.95),x,1.7+.5*h2(i,2),-12.5,1.2,.9+.4*h2(i,4),.8,Ca).castShadow=false}
 const b=el(whi,-.95,.17,-.6,.17,.17,.17,Ca);for(let i=0;i<6;i++){const a=i*1.9,q=el(pu,-.95+.155*Math.cos(a)*Math.cos(i*.9),.17+.155*Math.sin(i*.9),-.6+.155*Math.abs(Math.sin(a)*Math.cos(i*.9)),.045,.045,.045,Ca)}}
/* ---------- pontos de luz: meteoros e brilhos ---------- */
const NW=900,FW=new T.InstancedMesh(new T.SphereGeometry(1,7,5),bas(0xffffff),NW);FW.frustumCulled=false;for(let i=0;i<NW;i++)FW.setColorAt(i,new T.Color(1,1,1));S.add(FW);let fi=0,fg=0;const fcC=new T.Color(),FGs=[...Array(8)].map(()=>glow(0xffffff,1,S));
const pt=(x,y,z,s,c)=>{if(fi>=NW||s<=0)return;sety(FW,fi,x,y,z,s,s,s);FW.setColorAt(fi,fcC.set(c));fi++};
const flash=(x,y,z,s,c,o_)=>{const q=FGs[fg++%8];q.visible=o_>.01;q.position.set(x,y,z);q.scale.setScalar(s);q.material.color.set(c);q.material.opacity=cl(o_)};
const met_=(x0,y0,z,dx,dy,L_,v,s,c=0xbfe6ff)=>{if(v<=0||v>=1)return;const h=Math.sin(v*3.14)**.6,x=x0+dx*v,y=y0+dy*v,l=Math.hypot(dx,dy),n=34;for(let j=0;j<n;j++){const q=j/n*L_*Math.min(1,v*3);pt(x-dx/l*q,y-dy/l*q,z,s*h*(1-j/n)**1.2,j<4?0xffffff:c)}flash(x,y,z+.05,s*13,c,.75*h)};
/* ---------- oculos ---------- */
const star=(r,q)=>{const s=new T.Shape();for(let i=0;i<10;i++){const a=i*.6283+1.5708,k=i%2?r*q:r;s[i?'lineTo':'moveTo'](Math.cos(a)*k,Math.sin(a)*k)}s.closePath();return s};
const mkF=p=>{const g=new T.Group();p.add(g);for(const s of[-1,1]){const a=new T.Mesh(new T.ExtrudeGeometry(star(.235,.62),{depth:.03,bevelEnabled:true,bevelSize:.012,bevelThickness:.012}),M(0xff3d9a,.35));a.position.x=s*.185;g.add(a);const b=new T.Mesh(new T.ExtrudeGeometry(star(.165,.64),{depth:.012,bevelEnabled:false}),M(0x1a1030,.12));b.position.set(s*.185,0,.045);g.add(b);const h=el(hi,s*.185-.045,.045,.06,.022,.022,.006,g);rb(M(0xff3d9a,.35),.03,.05,.34,.01,s*.42,.05,-.14,g)}rb(M(0xff3d9a,.35),.1,.05,.03,.01,0,.02,.02,g);return g};
const mkE=p=>{const g=new T.Group();p.add(g);const c=M(0xf6f1e2,.8);rb(c,.84,.36,.022,.01,0,.045,0,g);plate('ECLIPSE','#ff8a1a',.5,g,0,.158,.016,512,128,92);for(const s of[-1,1]){rb(M(0x14141c,.1,{metalness:.5}),.3,.17,.02,.008,s*.2,0,.012,g);el(M(0x50505e,.1),s*.2-.08,.04,.024,.04,.02,.004,g);rb(c,.02,.16,.34,.006,s*.42,0,-.16,g)}return g};
const OF=mkF(HD),OFs=mkF(S),OE=mkE(S);OF.position.set(0,.035,.5);
/* ---------- despertador ---------- */
const DS=new T.Group();S.add(DS);{const r=M(0xf0324a,.35);const c=cy(r,DS);link(c,V(0,0,-.1),V(0,0,.1),.3);const f=cy(whi,DS);link(f,V(0,0,.1),V(0,0,.115),.25);for(let i=0;i<12;i++){const a=i*.5236;rb(dk,.02,.045,.01,.003,Math.sin(a)*.2,Math.cos(a)*.2,.12,DS).rotation.z=-a}link(cy(dk,DS),V(0,0,.13),V(.1,-.02,.13),.016);link(cy(dk,DS),V(0,0,.13),V(0,.17,.13),.012);for(const s of[-1,1]){el(M(0xffc81f,.25,{metalness:.5}),s*.17,.31,0,.13,.1,.13,DS);link(cy(dk,DS),V(s*.15,-.24,0),V(s*.22,-.36,0),.025)}DS.userData.m=el(dk,0,.36,0,.045,.045,.045,DS)}
/* ---------- cadeira de praia ---------- */
const CD=new T.Group();S.add(CD);const cT=tex(256,64,g=>{['#ff4a6a','#fff4e0','#2aa8c8','#fff4e0'].forEach((q,i)=>{g.fillStyle=q;g.fillRect(i*64,0,64,64)})},2,1),cM=new T.MeshStandardMaterial({map:cT,roughness:.85,side:2}),cW=new T.Mesh(new T.PlaneGeometry(1,1,1,14),cM);cW.castShadow=true;cW.frustumCulled=false;CD.add(cW);const cB=[...Array(7)].map(()=>cy(M(0xf4f6ff,.35,{metalness:.2}),CD));
const cadeira=k=>{const th=mix(.07,.62,k),c=Math.cos(th),s=Math.sin(th),Y=.37*c,w=.34,A=u=>V(0,Y+c*u,-s*u),B=u=>V(0,Y+c*u,s*u),X=(v,x)=>v.clone().setX(x);let n=0;for(const x of[-w,w]){link(cB[n++],X(A(-.37),x),X(A(.82),x),.026);link(cB[n++],X(B(-.37),x*.9),X(B(.3),x*.9),.026)}link(cB[n++],X(A(.82),-w),X(A(.82),w),.026);link(cB[n++],X(B(.3),-w),X(B(.3),w),.026);link(cB[n++],X(A(-.3),-w),X(A(-.3),w),.02);
 const a=cW.geometry.attributes.position,p0=A(.82),p1=B(.3);for(let j=0;j<=14;j++){const v=j/14,p=p0.clone().lerp(p1,v);p.y-=.34*k*Math.sin(Math.PI*Math.pow(v,1.35));p.z-=.06*k*Math.sin(Math.PI*v);for(let i=0;i<2;i++)a.setXYZ(j*2+i,(i-.5)*2*w*.94,p.y,p.z+.02)}a.needsUpdate=true;cW.geometry.computeVertexNormals()};
/* ---------- Lua nascendo, Venus e Marte ---------- */
const LN_=new T.Mesh(new T.SphereGeometry(1,48,32),new T.MeshBasicMaterial({map:luT,toneMapped:false,color:0xfff2d2,fog:false}));S.add(LN_);
/* ---------- tela da Nina ---------- */
const TW=660,TH=720,tc=document.createElement('canvas');tc.width=TW;tc.height=TH;const tg=tc.getContext('2d'),tt=new T.CanvasTexture(tc);tt.colorSpace=T.SRGBColorSpace;const TE=new T.Mesh(new T.PlaneGeometry(1.14,1.14*TH/TW),new T.MeshBasicMaterial({map:tt,transparent:true,toneMapped:false}));S.add(TE);const FX=new T.Mesh(new T.ConeGeometry(.5,1,4,1,true),new T.MeshBasicMaterial({color:0x4df3ff,transparent:true,opacity:.16,depthWrite:false,side:2}));S.add(FX);
const BX=l=>(l+74.6)*13.9+32,BY=l=>(5.9-l)*13.9+62;
const brasil=(g,fill)=>{g.beginPath();GEO.br.forEach(p=>{p.forEach(([a,b],i)=>g[i?'lineTo':'moveTo'](BX(a),BY(b)));g.closePath()});if(fill){g.fillStyle=fill;g.fill()}};
const esc=(g,s,x,y,f,c='#fff',sw=10,al='center')=>{g.font=f;g.textAlign=al;g.lineJoin='round';g.strokeStyle='#06122e';g.lineWidth=sw;g.strokeText(s,x,y);g.fillStyle=c;g.fillText(s,x,y)};
const sol2=(g,x,y,r,k,anel)=>{for(let i=0;i<2;i++){const q=g.createRadialGradient(x,y,r*.6,x,y,r*1.75);q.addColorStop(0,'rgba(255,190,40,.55)');q.addColorStop(1,'rgba(255,170,20,0)');g.fillStyle=q;g.beginPath();g.arc(x,y,r*1.75,0,7);g.fill()}g.fillStyle='#ffcf2e';g.beginPath();g.arc(x,y,r,0,7);g.fill();if(k!==null){g.fillStyle='#0b1b46';g.beginPath();g.arc(x+k[0]*r,y+k[1]*r,r*(anel||.97),0,7);g.fill()}};
const globo=(g,a,du)=>{const cx=330,cy_=352,R_=268,l0=-14,p0=12,q=Math.PI/180;g.fillStyle='#1d6fd0';g.beginPath();g.arc(cx,cy_,R_,0,7);g.fill();g.save();g.clip();
 const pr=([lo,la])=>{const l=(lo-l0)*q,p=la*q,s0=Math.sin(p0*q),c0=Math.cos(p0*q),c=s0*Math.sin(p)+c0*Math.cos(p)*Math.cos(l);let x=Math.cos(p)*Math.sin(l),y=c0*Math.sin(p)-s0*Math.cos(p)*Math.cos(l);if(c<0){const h=Math.hypot(x,y)||1;x/=h;y/=h}return[cx+x*R_,cy_-y*R_,c]};
 const pol=(ps,c)=>{g.fillStyle=c;ps.forEach(p=>{const u=p.map(pr);if(u.every(v=>v[2]<0))return;g.beginPath();u.forEach((v,i)=>g[i?'lineTo':'moveTo'](v[0],v[1]));g.fill()})};pol(GEO.la,'#8cc86a');pol(GEO.br,'#ffd23d');
 const PA=[[-30,35],[-20,36.5],[-10,36.6],[-5,36],[3,35.5],[10,34.3],[18,31.5],[25,29],[32,26],[38,22.5],[44,17.5],[50,11]],k=ss(.35,du-.6,a)*(PA.length-1);g.strokeStyle='rgba(20,10,50,.55)';g.lineWidth=20;g.lineCap='round';g.beginPath();let e=pr(PA[0]);g.moveTo(e[0],e[1]);for(let i=1;i<PA.length;i++){const f=cl(k-i+1);if(f<=0)break;const A=pr(PA[i-1]),B=pr(PA[i]);e=[mix(A[0],B[0],f),mix(A[1],B[1],f)];g.lineTo(e[0],e[1])}g.stroke();const s=g.createRadialGradient(e[0],e[1],6,e[0],e[1],96);s.addColorStop(0,'rgba(10,5,35,.95)');s.addColorStop(.25,'rgba(10,5,35,.6)');s.addColorStop(1,'rgba(10,5,35,0)');g.fillStyle=s;g.beginPath();g.arc(e[0],e[1],96,0,7);g.fill();
 const sh=g.createRadialGradient(cx-90,cy_-100,60,cx,cy_,R_);sh.addColorStop(0,'rgba(255,255,255,.16)');sh.addColorStop(.6,'rgba(0,0,0,0)');sh.addColorStop(1,'rgba(0,10,50,.5)');g.fillStyle=sh;g.fillRect(0,0,TW,TH);g.restore();
 const b=pr([-52,-11]);if(a>.9){esc(g,'BRASIL',b[0]+18,b[1]+128,'900 50px Poppins','#ffd23d',12);g.strokeStyle='#ff2d4d';g.lineWidth=20;g.lineCap='round';const z=46*pop(a-.95);g.beginPath();g.moveTo(b[0]-z,b[1]-z);g.lineTo(b[0]+z,b[1]+z);g.moveTo(b[0]+z,b[1]-z);g.lineTo(b[0]-z,b[1]+z);g.stroke()}
 esc(g,'SOMBRA',Math.min(500,e[0]-30),e[1]-62,'900 46px Poppins','#fff',12)};
const tela=(k,a,du,t)=>{const g=tg;g.clearRect(0,0,TW,TH);g.save();g.beginPath();g.roundRect(10,10,TW-20,TH-20,60);g.clip();const q=g.createLinearGradient(0,0,0,TH);const dia=k=='morde';q.addColorStop(0,dia?'#1f6fd8':'#0b1e56');q.addColorStop(1,dia?'#8fd4ff':'#1f4a9a');g.fillStyle=q;g.fillRect(0,0,TW,TH);
 if(k=='morde'){const v=ss(.5,du-.9,a);sol2(g,330,350,190,[mix(1.95,.42,v),mix(1.2,.34,v)])}
 if(k=='dabr'||k=='mapa'){brasil(g,'#5ad06a');if(k=='mapa'){g.save();brasil(g);g.clip();const fr=mix(-36,8,ss(.15,1.35,a));GEO.ob.forEach((r,j)=>{const la=6-j,w=ss(la-3,la+3,fr);r.forEach((v,i)=>{if(v<=0||w<=0)return;g.fillStyle=`rgba(14,6,48,${(.22+.72*v)*w})`;g.fillRect(BX(-75+i)-7.2,BY(la)-7.2,14.4,14.4)})});g.restore()}brasil(g);g.strokeStyle='#fff';g.lineWidth=5;g.stroke();
  if(k=='mapa'&&a>1.35){const z=pop(a-1.35),x=BX(-53.4),y=BY(-33.4);g.lineWidth=13;g.strokeStyle='#ffb01a';g.beginPath();g.arc(x,y,27*z,0,7);g.stroke();esc(g,'ANEL',x+112,y+18,'900 58px Poppins','#ffd23d',13)}if(k=='mapa'&&a>.9){esc(g,'AQUI NÃO',20+12,BY(-15.6),'900 42px Poppins','#b8ffc0',11,'left');g.strokeStyle='#b8ffc0';g.lineWidth=6;g.beginPath();g.moveTo(BX(-71.6),BY(-13.4));g.lineTo(BX(-70.6),BY(-7.8));g.stroke()}}
 if(k=='grao'){const v=ss(0,du*.95,a);for(let i=0;i<40;i++){g.fillStyle='#fff';g.globalAlpha=.3+.6*h2(i,2);g.fillRect(h2(i,1)*TW,h2(i,3)*520,4,4)}g.globalAlpha=1;const x=mix(210,350,v),y=mix(180,330,v);for(let i=26;i>0;i--){const u=i/26;g.globalAlpha=.16;g.fillStyle=u<.35?'#fff3b0':u<.7?'#ffb030':'#ff5a20';g.beginPath();g.arc(x-u*210,y-u*225,mix(70,10,u)+5*Math.sin(t*30+i),0,7);g.fill()}g.globalAlpha=1;const r=mix(44,26,v);g.fillStyle='#8a6a58';g.beginPath();for(let i=0;i<9;i++){const an=i*.698+t*3,rr_=r*(.82+.3*h2(i,5));g[i?'lineTo':'moveTo'](x+Math.cos(an)*rr_,y+Math.sin(an)*rr_)}g.fill();g.fillStyle='#e8c89a';g.beginPath();g.ellipse(330,790,420,140,0,0,7);g.fill();g.fillStyle='#3aa85a';g.beginPath();g.ellipse(330,800,420,130,0,0,7);g.fill();esc(g,'GRÃOZINHO',330,520,'900 62px Poppins','#ffd23d',14);esc(g,'AMPLIADO',330,580,'800 42px Poppins','#fff',12)}
 if(k=='nada')globo(g,a,du);
 if(k=='anel'){brasil(g,'#5ad06a');g.strokeStyle='#fff';g.lineWidth=5;g.stroke();const x=BX(-60),y=BY(-3.1);if(a>1.0){const z=pop(a-1.0);g.fillStyle='rgba(10,10,50,.55)';g.beginPath();g.arc(x,y,120*z,0,7);g.fill();sol2(g,x,y,86*z,[0,0],.86)}esc(g,'MANAUS',x+30,y+178,'900 56px Poppins','#ffd23d',13)}
 g.restore();g.lineWidth=14;g.strokeStyle='#4df3ff';g.beginPath();g.roundRect(10,10,TW-20,TH-20,60);g.stroke();tt.needsUpdate=true};
/* ---------- tempo ---------- */
const st=L.map((l,i)=>i?l.t-.12:0);st.push(D.frames/D.fps);window.st=st;const at=k=>st[L.findIndex(l=>l.k==k)],LD_=k=>L.find(l=>l.k==k).d;
const TQ=at('cai')+.95,T2=1.62,FF=at('fim')+LD_('fim')-1.28;
const DEF={
sol:{s:'rua',c:[.0,1.42,8.0,-.0,1.24,0],d:[.0,1.42,7.9,-.0,1.24,0]},
cai:{s:'rua',c:[.0,1.5,8.0,.0,1.26,0],d:[.0,1.5,7.7,.0,1.22,0],N:[-.1,2.28,.2,.7]},
enf:{s:'rua',c:[.0,1.7,7.6,.0,1.12,0],d:[.0,1.7,7.1,.0,1.08,0]},
morde:{s:'rua',c:[.0,1.5,7.6,.0,1.36,0],d:[.0,1.5,7.2,.0,1.36,0],p:1},
perg:{s:'rua',c:[.0,1.3,7.7,.0,1.3,0],d:[.0,1.3,7.3,.0,1.3,0]},
madr:{s:'rua',c:[.0,1.4,7.5,.0,1.34,0],d:[.0,1.4,7.2,.0,1.34,0],N:[-.62,1.72,.3,1.05]},
dabr:{s:'rua',c:[.04,1.5,7.5,.0,1.36,0],d:[.04,1.5,7.3,.0,1.36,0],p:1},
mapa:{s:'rua',c:[.0,1.5,7.3,-.02,1.36,0],d:[-.06,1.5,6.9,-.08,1.38,0],p:1},
ocul:{s:'rua',c:[.16,1.55,6.9,.18,1.4,0],d:[.24,1.55,6.3,.26,1.46,0]},
nunca:{s:'rua',c:[.0,1.5,7.6,.0,1.36,0],d:[.0,1.5,7.3,.0,1.36,0],N:[-.82,2.3,.3,.62]},
lua:{s:'rua',h:'fim',c:[-.0,1.3,7.8,-.0,1.5,0],d:[-.0,1.3,7.5,-.0,1.5,0],N:[-.84,1.02,.5,.62]},
nasce:{s:'rua',h:'fim',c:[.06,1.2,7.4,.0,1.5,0],d:[.06,1.2,7.0,.0,1.52,0]},
chuva:{s:'cam',h:'mad',c:[.0,1.1,7.9,.0,1.68,0],d:[.0,1.1,7.6,.0,1.7,0],N:[-.84,1.25,.4,.62]},
risco:{s:'cam',h:'mad',c:[.05,1.3,7.3,.0,1.4,0],d:[.05,1.3,7.1,.0,1.4,0]},
grao:{s:'cam',h:'mad',c:[.0,1.45,7.5,.0,1.36,0],d:[.0,1.45,7.2,.0,1.36,0],p:1},
venus:{s:'rua',h:'noi',c:[.0,1.2,7.8,.0,1.56,0],d:[.0,1.2,7.3,-.02,1.6,0],N:[-.84,1.02,.5,.62]},
cade:{s:'rua',c:[.0,1.5,7.6,.0,1.22,0],d:[.0,1.5,7.3,.0,1.18,0]},
nada:{s:'rua',c:[.0,1.5,7.8,.0,1.4,0],d:[.0,1.5,7.5,.0,1.4,0],p:1},
fecha:{s:'rua',c:[.0,1.5,7.5,.0,1.2,0],d:[.0,1.5,7.2,.0,1.16,0]},
anel:{s:'rua',c:[.0,1.5,7.6,.0,1.36,0],d:[.0,1.5,7.2,.0,1.36,0],p:1},
fim:{s:'rua',c:[.0,1.5,7.7,.0,1.3,0],d:[.0,1.5,7.2,.0,1.3,0],N:[-.62,1.75,.1,.85]}};
const SH=L.map(l=>({k:l.k,...DEF[l.k]}));
const mP=(A,B,k)=>A.map((q,j)=>Array.isArray(q)?q.map((v,m)=>mix(v,B[j][m],k)):(k>.6?B[j]:q));
const TSn=.45;
function cen(k,a,t,du){let p=P.hips,lk=[0,.05],x=E_.flat;const on=(u,v)=>ss(u,v,a),w=Math.sin(t*12)*.04,wv=(q,j,dx,dy)=>q.map((v,m)=>m==j?[v[0]+dx,v[1]+dy,v[2]]:v);
 if(k=='sol'){p=mP(wv(wv(P.cabeca,1,w*.5,w*.5),3,-w*.5,w*.5),P.aponta,on(T2-.1,T2+.25));lk=[-.7,mix(-.1,-.15,on(1.5,1.8))];x=E_.shock}
 if(k=='cai'){const h=ss(TQ,TQ+.25,t);p=mP(P.aponta,wv(wv(P.susto,1,w,w),3,-w,w),h);lk=[mix(-.35,-.75,on(.5,.9)),mix(.5,mix(-.1,-.75,ss(TQ,TQ+.6,t)),on(.5,.9))];x=E_.shock}
 if(k=='enf'){p=mP(P.susto,P.shrug,on(.35,.7));const h=on(.8,1.05);lk=[mix(-.75,0,h),mix(-.75,.05,h)];x=a<.8?E_.worry:E_.flat}
 if(k=='morde'){p=mP(P.shrug,P.hips,on(.1,.5));p=mP(p,P.maoR,on(2.7,3.05));lk=[-.65,mix(.05,-.02,on(1,2))];x=a<2.7?E_.flat:E_.shock}
 if(k=='perg'){const h=on(.75,1.05),f=on(du-1.25,du-.95);p=mP(mP(P.maoR,P.vocev,h),P.festa,f);lk=[mix(-.55,0,h),mix(-.8,.05,h)];x=a<.75?E_.shock:f>.5?E_.smug:E_.happy}
 if(k=='madr'){p=mP(P.festa,P.hips,on(.05,.4));lk=[-.65,.15];x=E_.flat}
 if(k=='dabr'){p=mP(P.hips,P.cadaS,on(.15,.5));lk=[mix(0,-.55,on(.9,1.15)),.05];x=E_.worry}
 if(k=='mapa'){p=mP(P.cadaS,P.hips,on(.1,.5));lk=[-.65,mix(.05,-.2,on(1.1,1.6))];x=a<1.4?E_.flat:E_.happy}
 if(k=='ocul'){p=mP(mP(P.hips,P.oculos,on(.05,.35)),P.hips,on(1.3,1.65));lk=[0,.05];x=E_.smug}
 if(k=='nunca'){p=mP(P.hips,P.shrug,on(.25,.55));p=mP(p,P.hips,on(1.6,2.0));lk=[mix(-.55,-.6,on(1,1.4)),mix(.35,.0,on(1,1.4))];x=a<1.5?E_.shock:E_.flat}
 if(k=='lua'){p=P.hips;lk=[mix(-.55,-.5,on(1,1.5)),mix(-.2,.55,on(1,1.5))];x=a<1.6?E_.flat:E_.happy}
 if(k=='nasce'){p=mP(P.hips,P.sobeE,on(.05,.4));const h=on(1.0,1.25);lk=[mix(-.5,0,h),mix(.6,.05,h)];x=E_.happy}
 if(k=='chuva'){p=mP(P.sobeE,P.hips,on(.1,.5));lk=[-.35,mix(.4,.8,on(.8,1.3))];x=a<1.5?E_.flat:E_.happy}
 if(k=='risco'){p=mP(P.hips,wv(wv(P.cabeca,1,w,w),3,-w,w),on(.02,.25));lk=[mix(-.3,0,on(.3,.6)),mix(.7,.05,on(.3,.6))];x=E_.shock}
 if(k=='grao'){p=mP(P.cabeca,P.hips,on(.3,.7));lk=[-.65,.05];x=a<.8?E_.worry:E_.happy}
 if(k=='venus'){p=mP(P.hips,P.sobeE,on(2.6,3.0));lk=[-.4,mix(.1,.75,on(.9,1.4))];x=a<2.4?E_.flat:E_.happy}
 if(k=='cade'){p=mP(P.sobeE,P.hips,on(0,.3));const h=on(1.3,1.6)*(1-on(2.0,2.3));p=mP(p,P.segura,h);p=mP(p,P.festa,on(2.05,2.35));lk=[mix(0,-.6,on(1.2,1.5))*(1-on(2.0,2.3)),mix(.05,-.5,on(1.2,1.5))*(1-on(2.0,2.3))];x=E_.happy}
 if(k=='nada'){p=mP(P.festa,P.coxa,on(.3,.8));lk=[-.6,.35];x=a<.9?E_.flat:E_.worry}
 if(k=='fecha'){p=mP(P.coxa,wv(wv(P.susto,1,w,w),3,-w,w),on(TSn-.05,TSn+.15));lk=[mix(0,-.6,on(TSn,TSn+.15)),mix(.05,-.5,on(TSn,TSn+.15))];x=a<TSn?E_.worry:E_.shock}
 if(k=='anel'){p=mP(P.susto,P.hips,on(.2,.6));p=mP(p,P.fesR,on(3.2,3.5));lk=[-.62,.05];x=a<1.6?E_.flat:E_.happy}
 if(k=='fim'){const h=ss(FF-.1,FF+.15,t);p=mP(mP(P.fesR,P.hips,on(.1,.4)),P.vocev,h);lk=[0,.05];x=t<FF?E_.happy:E_.smug}
 return{p,lk,x}}
function op2(k,sel){if(k<=0)return;o.save();o.translate(W/2,300);o.scale(k,k);[['MADRUGADA',-1,'#3a4ae0'],['FOTO',1,'#e0304e']].forEach(([s,d,c],i)=>{const on=sel==i;o.save();o.translate(d*242,0);o.scale(on?1.04:sel<0?1:.88,on?1.04:sel<0?1:.88);o.globalAlpha=sel<0||on?1:.6;o.fillStyle=c;o.strokeStyle='#fff';o.lineWidth=on?12:7;o.beginPath();o.roundRect(-196,-62,392,124,36);o.fill();o.stroke();o.fillStyle='#fff';o.textAlign='center';o.font=`900 ${d<0?50:62}px Poppins`;o.fillText(s,0,d<0?18:22);o.restore()});txt('ou',0,16,'900 48px Poppins','#ffd23d',14);o.restore()}
const pil2=(a_,b_,k,bg,fs=66)=>{if(k<=0)return;pill(a_,178,k,bg,fs);if(b_)txt(b_,W/2,178+fs*.85+58,'900 44px Poppins','#fff',14)};
window.draw=(f,cover)=>{const t=f/D.fps;let i=0;while(i<SH.length-1&&t>=st[i+1])i++;const s=SH[i],a=t-st[i],du=st[i+1]-st[i];
 const u=cl(a/du),k=s.k,env=(D.env[f]||0)*.6+(D.env[f+1]||0)*.4,e=u*(1.6-.6*u),hz=s.h||'dia',dia=hz=='dia';
 for(const n in sets)sets[n].visible=n==s.s;const wz=L[i].w!='n',on=t>=L[i].t-.03&&t<L[i].t+L[i].d,talkZ=wz&&on,talkN=!wz&&on;
 for(const q of[...FL_,...FM,duck,EA,AT,PT,IS,LAN,DS,CD,OF,OFs,OE,TE,FX,LN_,CFo,...FGs])q.visible=false;FOG.intensity=0;scf.visible=false;HG.visible=false;lamp.intensity=0;fi=0;fg=0;
 Z.visible=true;N.visible=!!(s.N||s.p)&&!cover;Z.scale.setScalar(1);Z.position.set(ZX,0,0);Z.rotation.set(0,0,.02*Math.sin(t*1.3));N.rotation.set(0,0,0);
 const n_=s.N||[-.84,2.36,.25,.55];N.position.set(n_[0],n_[1],n_[2]);N.scale.setScalar(n_[3]*(i&&(SH[i-1].N||SH[i-1].p)&&SH[i-1].s==s.s?1:Math.max(.02,pop(a+.05))));
 const C=cen(k,a,t,du);let p=C.p,lk=C.lk,x=C.x,shk=0;const en=ss(0,.22,a);if(i&&en<1){const B=cen(SH[i-1].k,st[i]-st[i-1],st[i],st[i]-st[i-1]);p=mP(B.p,p,en);lk=lk.map((v,j)=>mix(B.lk[j],v,en))}
 if(cover){p=P.cabeca;lk=[-.6,0];x=E_.shock}
 if(t>TQ+.6&&t<TQ+.85)shk=.02;if(k=='fecha'&&a>TSn+.08&&a<TSn+.25)shk=.014;
 const cp=s.c.map((v,j)=>mix(v,s.d[j],e)),po=V(cp[0],cp[1],cp[2]),lo=V(cp[3],cp[4],cp[5]);if(k=='sol'){const z=ss(T2,T2+.35,a);po.lerp(V(-.1,1.45,6.9),z);lo.lerp(V(-.08,1.3,0),z)}if(cover){po.set(0,1.42,8);lo.set(0,1.5,0)}else if(i)po.lerp(lo,.05*Math.exp(-a*7));
 if(k=='risco'){const d=ss(.1,.25,a)*(1-ss(.8,1.1,a));Z.scale.set(1+.1*d,1-.22*d,1)}if(k=='fecha'){const b=a-TSn;if(b>0&&b<.35)Z.position.y=.22*Math.sin(b/.35*3.14)}
 {arms(p,t,shk>.015);const b_=Math.sin(t*2.6)*.014;body.scale.set(1-b_*.5,1+b_,1);HD.position.y=1.72+b_*1.5+(talkZ?env*.03:0);
  HD.rotation.set(-lk[1]*.3+(talkZ?Math.sin(t*6)*.025:0),lk[0]*.42+Math.sin(t*1.1)*.03,Math.sin(t*1.7)*.03);
  LG.forEach(l=>{l.b.position.set(l.s*.21,.09,.07);link(l.a,V(l.s*.18,.56,0),V(l.s*.21,.15,.04),.145)});
  const bl=(t*.37+.13)%1<.045||(t*.61+.4)%1<.03?.1:1;eyes.forEach(([g,q])=>{g.scale.y=x.e*(a<.25?1:bl);g.scale.x=mix(1,x.e,.5);q.position.set(lk[0]*.045,cl(lk[1],-1,1)*.045,0)});brows.forEach((q,j)=>{const m=j?1:-1;q.position.y=.215+x.b+(talkZ?env*.012:0);q.rotation.z=Math.PI/2+m*x.r});
  mouth(x.w*(talkZ?1-env*.18:1),x.s,talkZ?.012+env*.12:x==E_.shock?.07:x==E_.happy?.05:0);cheek.forEach(q=>q.visible=false)}
 Z.updateMatrixWorld(true);
 cam.up.set(0,1,0);po.x+=Math.sin(t*61)*shk+Math.sin(t*.9)*.02;po.y+=Math.cos(t*53)*shk+Math.sin(t*.7)*.015;cam.position.copy(po);cam.lookAt(lo);cam.updateMatrixWorld();sky.position.copy(cam.position);
 if(s.s=='rua'){painel(cover?1.0:t,TQ);confete(t,TQ+.55);if(t<at('perg')){duck.visible=true;duck.position.set(-1.82,1.44,-4.12);duck.scale.setScalar(.95);duck.rotation.set(0,-.3,.05*Math.sin(t*3))}}
 /* tela da Nina */
 if(s.p&&!cover){const al=k=='nada',Y=al?1.66:1.4,pk=i&&SH[i-1].p?1:Math.max(.01,pop(a+.02));TE.visible=true;TE.position.set(-.6,Y,.02);TE.scale.setScalar(pk*(al?.94:1));tela(k,a,du,t);if(al)N.position.set(-.84,2.58,.25);FX.visible=true;const A=N.position.clone().add(V(0,-.14,0)),B=V(-.6,Y+.5,.0);FX.position.copy(A).lerp(B,.5);FX.scale.set(.5,A.distanceTo(B),.1);FX.quaternion.setFromUnitVectors(UP,A.clone().sub(B).normalize())}
 if(k=='perg'){const v=cl(a/.42),b=Math.max(0,a-.42),rg=a>.42&&a<du-1.2;DS.visible=true;DS.position.set(mix(.02,-.62,v),mix(.95,.37,v*v)+.3*v*(1-v)+.14*Math.abs(Math.sin(b*9))*Math.exp(-b*3),mix(.5,.3,v));DS.rotation.set(0,.25,(1-v)*3+(rg?.13*Math.sin(t*55):0));DS.userData.m.position.x=rg?.07*Math.sin(t*70):0;if(rg)for(let j=0;j<6;j++){const s_=j<3?-1:1,an=.5+.35*(j%3),r=.5+.08*Math.sin(t*26+j);for(let q=0;q<5;q++)pt(-.62+s_*Math.cos(an)*(r+q*.035),.52+Math.sin(an)*(r+q*.035),.35,.016,0xffd23d)}}
 if(k=='ocul'){const v=ss(.15,.5,a);OF.visible=true;OF.position.set(0,mix(.75,.035,v),.5);OF.scale.setScalar(1)}
 if(k=='nunca'){const v=ss(.05,.45,a),w=pop(a-1.55),q=1-ss(1.35,1.6,a);if(q>0){OFs.visible=true;OFs.position.set(mix(ZX,-.56,v),mix(1.75,1.5,v)+.25*Math.sin(v*3.14),.6);OFs.scale.setScalar(mix(1,1.35,v)*q);OFs.rotation.set(0,.15*Math.sin(t*2),mix(0,-.12,v))}if(w>0){OE.visible=true;OE.position.set(-.56,1.48+.03*Math.sin(t*2.4),.5);OE.scale.setScalar(1.28*w);OE.rotation.set(.08,.2*Math.sin(t*1.6),.06*Math.sin(t*2))}}
 if(k=='lua'||k=='nasce'){const q=k=='lua'?.62*ss(-.3,du,a):mix(.62,1,ss(0,du,a));LN_.visible=true;LN_.position.set(-2.5,mix(.9,7.3,q),-36);LN_.scale.setScalar(2.15);LN_.rotation.set(0,-1.5,.2);flash(-2.5,LN_.position.y,-36.5,12,0xfff0c8,.45)}
 if(k=='chuva'||k=='risco'||k=='grao'){const b=t-at('chuva');for(let j=0;j<11;j++){const v=(b*.62-j*.28+.35);met_([-3.4,-1.2,-2.6,.2,-3.8,-.6][j%6],[7.6,8.4,6.4,8.8,7.0,7.2][j%6]-.3*h2(j,2),-13,2.3+h2(j,1),-2.0,1.5,v*1.1,.035)}}
 if(k=='risco'){const v=a/.55;met_(-1.9,3.1,.2,2.9,-1.1,1.3,v,.045,0xffe08a)}
 if(k=='venus'){const q=ss(0,du*.8,a),X=-1.5,Y=5.6;const mx=X+mix(1.9,.62,q),my=Y+mix(-.7,-.16,q);flash(X,Y,-16,2.3,0xfff8e0,1);flash(X,Y,-16,.9,0xffffff,1);pt(X,Y,-16,.14,0xffffff);flash(mx,my,-16,1.0,0xff7a40,.85);pt(mx,my,-16,.075,0xffa070)}
 if(k=='cade'||k=='nada'||k=='fecha'||k=='anel'||k=='fim'){const q=k=='cade'?ss(1.35,1.75,a):k=='nada'?1:k=='fecha'?1-ss(TSn,TSn+.1,a):0;if(k!='cade'||a>.5){const b=k=='fecha'?a-TSn:9,h=b>0&&b<.9?.2*Math.abs(Math.sin(b*8))*Math.exp(-b*3):0,pa=k=='anel'||k=='fim';CD.visible=!pa;cadeira(q);CD.position.set(-.62,(k=='cade'?.5*(1-ss(.5,.9,a)):0)+h,.25);CD.rotation.set(0,.75,k=='fecha'&&b>0?.1*Math.sin(b*22)*Math.exp(-b*4):0);CD.scale.setScalar(k=='nada'?.72:.98)}}
 for(let j=fi;j<NW;j++)sety(FW,j,0,-50,0,0,0,0);FW.instanceMatrix.needsUpdate=true;FW.instanceColor.needsUpdate=true;
 /* luz e ceu */
 const SK={dia:[0x1f86d8,0x8fdcff,0,0],fim:[0x2a2a7a,0xff9a70,.5,0],noi:[0x0c1448,0x5a4a9a,.75,.2],mad:[0x060a2c,0x22387a,1,.4]}[hz],LZ={dia:[0xfff0d0,2.35,0xe8f4ff,0xc89868,.8],fim:[0xffb890,1.7,0xc8b8ff,0x8a6a80,1.0],noi:[0xa8b8ff,1.5,0xa8b0ff,0x6a5a80,.95],mad:[0xb8ccff,1.9,0x98b0f0,0x4a6a60,.95]}[hz];
 winM.emissiveIntensity=dia?0:1.1;U.a.value.set(cc(SK[0],SK[0],0));U.b.value.set(cc(SK[1],SK[1],0));U.s.value=SK[2];U.n.value=SK[3];U.t.value=t;U.be.value=0;
 key.color.set(LZ[0]);key.intensity=LZ[1];key.position.set(2.2,5.6,6.2);key.target.position.set(0,1,0);hemi.color.set(LZ[2]);hemi.groundColor.set(LZ[3]);hemi.intensity=LZ[4];S.environmentIntensity=dia?.28:.3;S.fog=null;rim.color.set(dia?0xfff0d0:0xa8c0ff);rim.intensity=1.1;nl.distance=3;
 if(N.visible){nl.intensity=.4;N.position.y+=Math.sin(t*2.3)*.03;N.lookAt(mix(N.position.x,cam.position.x,.8),cam.position.y,cam.position.z);N.rotateZ(Math.sin(t*1.9)*.07);nb.forEach((q,j)=>{const v=talkN?.02+env*.075*(.5+.5*Math.sin(t*31+j*1.7)):.012;q.scale.set(.02,v,.012)});const q=(t*.43)%1<.04?.15:1;ne.forEach(m=>m.scale.y=.045*q)}else nl.intensity=0;nl.position.set(0,0,.5);
 R.render(S,cam);o.drawImage(R.domElement,0,0,W,H);
 const vg=o.createRadialGradient(W/2,H*.45,H*.3,W/2,H*.5,H*.72);vg.addColorStop(0,'rgba(5,3,25,0)');vg.addColorStop(1,'rgba(5,3,25,.16)');o.fillStyle=vg;o.fillRect(0,0,W,H);
 if(cover){txt(cover[0],W/2,265,`900 ${cover[2]||140}px Poppins`,'#fff',30);txt(cover[1],W/2,440,`900 ${cover[3]||150}px Poppins`,'#ffd23d',32);return}
 if(t<3.4)qbox(t,t<.3?mix(.92,1,ss(0,.3,t)):1-ss(3.2,3.4,t)*.999);
 if(k=='morde')pil2('06/02, SÁBADO','ECLIPSE DO SOL',pop(a-1.5),'#e0304e');
 if(k=='perg'){const h=a>du-1.25;if(a>.9){txt('CÉU BONITO:',W/2,200,'900 58px Poppins','#fff',16);op2(pop(a-.9),h?1:-1)}}
 if(k=='madr'){txt('CÉU BONITO:',W/2,200,'900 58px Poppins','#fff',16);op2(1,0)}
 if(k=='mapa')pil2('AUGE: DAS 12h45 ÀS 14h20','HORA DE BRASÍLIA',pop(a-.5),'#e0304e',54);
 if(k=='nunca'){if(a>.5&&a<1.5){const z=pop(a-.5);pv.set(-.56,1.48,.6).project(cam);o.save();o.translate((pv.x+1)*W/2,(1-pv.y)*H/2);o.scale(z,z);for(const[c,w_]of[['#fff',58],['#ff2d4d',38]]){o.strokeStyle=c;o.lineWidth=w_;o.lineCap='round';o.beginPath();o.moveTo(-150,-130);o.lineTo(150,130);o.moveTo(150,-130);o.lineTo(-150,130);o.stroke()}o.restore()}if(a>1.5){pil2('SÓ COM ÓCULOS DE ECLIPSE','ISO 12312-2',pop(a-1.5),'#1f9a5a',52)}}
 if(k=='lua'||k=='nasce')pil2('22/01, AO ANOITECER',k=='lua'&&a>1.9||k=='nasce'?'OLHE PARA O LESTE':'',k=='nasce'?1:pop(a-.5),'#5a4ad0');
 if(k=='chuva')pil2('06/05, DAS 3h ÀS 5h','SP, RIO E BRASÍLIA',pop(a-.15),'#2a6ae0');
 if(k=='venus'){pil2('24/11, AO ESCURECER',a>1.9?'OLHE PARA O OESTE':'',pop(a-.3),'#8a3ad0');if(a>3.0){lab('VÊNUS',-1.5,5.6,-16,pop(a-3.0),'#fff6c8',-58);lab('MARTE',-.88,5.44,-16,pop(a-3.3),'#ffb090',78)}}
 if(k=='nada')pil2('02/08: NÃO DÁ PRA VER DAQUI','',pop(a-.9),'#e0304e',50);
 if(k=='anel')pil2('26/01/2028','ECLIPSE EM ANEL',pop(a-1.0),'#e0701a',72);
 if(k=='fim'){const f0=FF-st[i];if(a>.3&&a<f0-.06)pill('SEGUE O ZÉ',250,pop(a-.35)*(1+.03*Math.sin(t*7)),'#ff3d5a',78);if(a>=f0)op2(pop(a-f0),1)}
 captions(i,t)};
window.shots=st;draw(0);window.ready=true}
