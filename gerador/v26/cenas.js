/* V26: e se voce descesse um toboga em cada planeta */
Object.assign(P,{sobe:[[-.72,1.25,.1],[-.8,1.7,.3],[.72,1.25,.1],[.8,1.7,.3],0,0],apoio:[[-.62,.8,.1],[-.72,.45,.25],[.62,.8,.1],[.72,.45,.25],0,0],rema:[[-.66,.85,.1],[-.85,.5,.2],[.66,.85,.1],[.85,.5,.2],0,0],surf:[[-.75,1.05,0],[-1.15,1.2,.1],[.75,1.1,0],[1.15,1.35,.1],0,0],lanche:[[-.72,1.2,0],[-.95,1.55,.1],[.62,.92,.3],[.52,1.14,.66],0,0]});
Z.rotation.order='YXZ';
/* toboga: calha em U que segue um caminho no plano yz */
const strT=canv(64,256,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);g.fillStyle='#ffd9d9';g.fillRect(0,0,w,h/2)});
const mkTob=(mat,N_=70)=>{const cs=[],I=15;for(let i=0;i<=I;i++){const f=(i/I*2-1)*1.75;cs.push([.6*Math.sin(f),.46*(1-Math.cos(f))])}for(let i=I;i>=0;i--){const f=(i/I*2-1)*1.75;cs.push([.69*Math.sin(f),.46-.55*Math.cos(f)])}const M_=cs.length,g=new T.BufferGeometry(),n=(N_+1)*(M_+1);g.setAttribute('position',new T.BufferAttribute(new Float32Array(n*3),3));const uv=new Float32Array(n*2),ix=[];for(let i=0;i<=N_;i++)for(let j=0;j<=M_;j++){const k=i*(M_+1)+j;uv[k*2]=j/M_;uv[k*2+1]=i/N_*8;if(i<N_&&j<M_)ix.push(k,k+M_+1,k+1,k+1,k+M_+1,k+M_+2)}g.setAttribute('uv',new T.BufferAttribute(uv,2));g.setIndex(ix);
 const q=new T.Mesh(g,mat);q.castShadow=q.receiveShadow=true;q.frustumCulled=false;S.add(q);
 q.userData.set=(fn)=>{const p=g.attributes.position;for(let i=0;i<=N_;i++){const v=i/N_,a=fn(Math.max(0,v-.005)),b=fn(Math.min(1,v+.005)),c=fn(v);let ty=b[0]-a[0],tz=b[1]-a[1],l=Math.hypot(ty,tz)||1;ty/=l;tz/=l;const w=c[2]||1,h=c[3]??1;for(let j=0;j<=M_;j++){const[x,y]=cs[j%M_];p.setXYZ(i*(M_+1)+j,x*w,c[0]+y*h*tz,c[1]-y*h*ty)}}p.needsUpdate=true;g.computeVertexNormals()};return q};
const TB=mkTob(M(0xf0283e,.35,{side:2})),TI=mkTob(M(0x8fd4ff,.12,{side:2,transparent:true,opacity:.82,emissive:0x2a6aa8,emissiveIntensity:.35})),TJ=mkTob(M(0xffffff,.4,{side:2,map:strT}));TJ.material.color.set(0x8a5cff);
const base=v=>[.34+2.55*Math.pow(1-v,1.45),mix(-3.3,1.35,v),1,1];
/* derretendo: afunda no meio, alarga e ondula */
const mole=(k,c,t)=>v=>{const b=base(v),w=Math.sin(v*3.14);let y=b[0]-k*1.0*w*w*(b[0]*.75)-k*.12*Math.sin(v*19+t*1.2)*w;y=mix(y,.07+.05*Math.sin(v*23)+.0*b[0],c);return[Math.max(.05,y),b[1]+k*.12*Math.sin(v*11),1+k*.32*w+c*.5+.06*k*Math.sin(v*31+t*2),1-k*.35*w-c*.62]};
/* escada e pes do toboga */
const ES=new T.Group();S.add(ES);const eM=M(0xffc21f,.45),pes=[];{for(const s of[-1,1])pes.push([cy(eM,ES),s*.5,0,-3.9,s*.5,3.3,-3.35,.05],[cy(eM,ES),s*.55,0,-2.6,s*.55,2.55,-3.0,.05],[cy(eM,ES),s*.5,0,-.7,s*.5,1.1,-.9,.045]);for(let i=0;i<7;i++){const h=.35+i*.42;pes.push([cy(eM,ES),-.5,h,-3.9+h*.167,.5,h,-3.9+h*.167,.035])}}
const escada=(k,c)=>pes.forEach(([q,a,b,d,e,f,g,r],i)=>{const m=1-c*.93,o_=k*.3*Math.sin(i*1.7);link(q,V(a,b*m,d),V(e+o_,f*m-(i%7==4||i%7==5||f<1.3?k*.55*f*.6:0)+.001,g+o_*.5),r)});
/* pingos e pocas */
const gM=M(0xf0283e,.2),PI_=[...Array(18)].map((_,i)=>el(gM,0,0,0,.06,.09,.06,S)),PC=[...Array(7)].map((_,i)=>el(gM,0,0,0,.4,.05,.3,S)),FI=[...Array(7)].map(()=>cy(gM,S));
/* Europa */
const Eu=mk('eur');gnd(Eu,0xc4dff4,.55,0,12);{const m=M(0xa85a3a,.9);for(let i=0;i<13;i++){const q=new T.Mesh(new T.BoxGeometry(.05+.08*h2(i,1),.02,7+6*h2(i,2)),m);q.position.set((h2(i,3)-.5)*14,.05,-5-h2(i,4)*6);q.rotation.y=(h2(i,5)-.5)*2.4;q.receiveShadow=true;Eu.add(q)}const c=M(0xdcf0ff,.35,{flatShading:true});for(let i=0;i<16;i++){const q=new T.Mesh(new T.ConeGeometry(.3+.6*h2(i,6),1+2*h2(i,7),5),c);q.position.set((i%2?1:-1)*(2.6+5*h2(i,8)),.3,-3-h2(i,9)*9);q.rotation.z=(h2(i,1)-.5)*.5;q.castShadow=true;Eu.add(q)}}
const JE=pl(jT,Eu,{fog:false,emissive:0x5a3a20,emissiveIntensity:.35});JE.position.set(-4.2,9.2,-32);JE.scale.setScalar(5);
/* riscos de velocidade */
const RI=[...Array(22)].map((_,i)=>{const q=new T.Mesh(BG,bas(0xffffff,{transparent:true,opacity:.55}));S.add(q);return q});
const risco=(t,vy,o_=.5,vz=0)=>RI.forEach((q,i)=>{const w=((t*(1.1+.7*h2(i,1))+h2(i,2))%1);q.visible=true;q.material.opacity=o_;q.scale.set(.018,.9,.018);const s=i%2?1:-1;q.position.set(s*(.95+1.4*h2(i,3)),mix(-1.5,4.8,vy>0?w:1-w),mix(-3,1.4,h2(i,4)));q.rotation.x=vz});
/* Olimpo e Everest */
const OL=new T.Group();Ma.add(OL);{const p=[[0,0],[9.6,0],[9.0,.75],[7.6,1.6],[5.6,2.7],[3.6,3.6],[1.9,4.15],[1.45,4.2],[1.2,3.85],[0,3.8]].reverse().map(q=>new T.Vector2(Math.max(.001,q[0]),q[1]));const g=new T.LatheGeometry(p,64),a=g.attributes.position;for(let j=0;j<a.count;j++){const x=a.getX(j),z=a.getZ(j);a.setY(j,a.getY(j)+(fb(x*.7+3,z*.7,4)-.5)*.35)}g.computeVertexNormals();const q=new T.Mesh(g,M(0xa8431f,1,{side:2}));q.scale.setScalar(1.25);q.position.set(0,-.2,-20);OL.add(q);const e=new T.ConeGeometry(1.35,1.75,7,5),b=e.attributes.position;for(let j=0;j<b.count;j++){const k=.8+.45*fb(b.getX(j)*1.5+3,b.getY(j)*1.5,b.getZ(j)*1.5);b.setX(j,b.getX(j)*k);b.setZ(j,b.getZ(j)*k)}e.computeVertexNormals();const m=new T.Mesh(e,M(0x7f8cab,.9,{flatShading:true}));m.position.set(-1.75,.75,-7.2);m.scale.setScalar(.7);OL.add(m);const n=new T.Mesh(new T.ConeGeometry(.42,.5,7),whi);n.position.set(-1.75,1.2,-7.2);n.scale.setScalar(.75);OL.add(n)}
/* duna de Marte com gelo seco */
const Du=mk('dun'),dG=new T.Group();Du.add(dG);const saT=canv(512,512,(g,w,h)=>{g.fillStyle='#e08a55';g.fillRect(0,0,w,h);for(let j=0;j<8;j++)for(let x=0;x<w;x+=2){const y=j*64+32+11*Math.sin(x/w*6.283*2+j*.785)+5*Math.sin(x/w*6.283*5+j*1.571),q=.55+.45*Math.sin(x/w*6.283*3+j*2.356);for(const yy of[y,y-h,y+h]){g.fillStyle=`rgba(130,55,25,${.42*q})`;g.fillRect(x,yy,2,9);g.fillStyle=`rgba(255,200,150,${.5*q})`;g.fillRect(x,yy-9,2,8)}}});saT.repeat.set(9,9);{const q=new T.Mesh(new T.PlaneGeometry(50,50),new T.MeshStandardMaterial({map:saT,color:0xe89a78,roughness:1}));q.rotation.x=-Math.PI/2;q.position.z=-14;q.receiveShadow=true;dG.add(q)}
dG.rotation.x=.3;const trT=canv(64,256,(g,w,h)=>{const r=g.createLinearGradient(0,0,w,0);r.addColorStop(0,'rgba(255,190,140,0)');r.addColorStop(.1,'rgba(255,190,140,.7)');r.addColorStop(.2,'rgba(120,45,20,.75)');r.addColorStop(.8,'rgba(120,45,20,.6)');r.addColorStop(.9,'rgba(255,190,140,.7)');r.addColorStop(1,'rgba(255,190,140,0)');g.fillStyle=r;g.fillRect(0,0,w,h)});
const mkBl=(s=1)=>{const g=new T.Group();dG.add(g);rb(M(0xeaf6ff,.25,{emissive:0x9ac8ff,emissiveIntensity:.25}),1.25*s,.34*s,1.0*s,.07*s,0,.27*s,0,g);return g};const BL=[mkBl(1),mkBl(.8),mkBl(.7),mkBl(.75)];const TR_=BL.map((_,i)=>{const q=new T.Mesh(new T.PlaneGeometry(1.2*(i?.78:1),18),new T.MeshBasicMaterial({map:trT,transparent:true,depthWrite:false}));q.rotation.x=-Math.PI/2;dG.add(q);return q});
/* Miranda: paredao que se repete */
const Mi=mk('mir');const mH=12;const WL_=[0,1,2].map(i=>{const g=new T.BoxGeometry(7,mH,5,26,60,14),a=g.attributes.position;for(let j=0;j<a.count;j++){const x=a.getX(j),y=a.getY(j),z=a.getZ(j),w=y/mH*6.283,cy_=Math.cos(w)*1.9,sy_=Math.sin(w)*1.9;const n=fb(x*.55+cy_+5,sy_+5,z*.55+9,5)-.5,n2=n3(x*1.7+cy_*2+9,sy_*2+9,z*1.7+4)-.5,ed=Math.abs(y)>mH/2-.01&&Math.abs(x)<3.4&&Math.abs(z)<2.4?0:1;a.setX(j,x+(x>2?1:.3)*(n*2.1+n2*.35)*ed);a.setZ(j,z+(z>1?1:.3)*(n*2.0+n2*.4)*ed)}g.computeVertexNormals();const q=new T.Mesh(g,M(0xb4bccb,.95,{flatShading:true}));q.castShadow=q.receiveShadow=true;Mi.add(q);return q});
const urT=ptex((x,y,z)=>lm([120,214,224],[190,244,244],.5+.5*Math.sin(y*5)+.2*fb(x*2,y*4,z*2)),256,128),UR=pl(urT,Mi,{fog:false,emissive:0x2a7a88,emissiveIntensity:.35});UR.position.set(4.6,8.4,-30);UR.scale.setScalar(4.2);
const urA=new T.Mesh(new T.RingGeometry(1.6,1.63,96),bas(0xbfeef2,{side:2,transparent:true,opacity:.6}));urA.position.copy(UR.position);urA.scale.setScalar(4.2);urA.rotation.set(.1,1.15,.2);Mi.add(urA);
const SE=[0,1,2].map(()=>{const g=new T.Group();S.add(g);const m=bas(0xffd23d);const c=new T.Mesh(new T.CylinderGeometry(.045,.045,.5,14),m);c.position.y=.36;g.add(c);const k=new T.Mesh(new T.ConeGeometry(.13,.22,18),m);k.rotation.x=Math.PI;g.add(k);return g});
/* lanche */
const SA=new T.Group();S.add(SA);{const p=M(0xe0a050,.7);el(p,0,.1,0,.24,.11,.2,SA);el(p,0,-.09,0,.24,.07,.2,SA);el(M(0x5ac04a,.8),0,.02,0,.27,.03,.22,SA);el(M(0xff4a3a,.6),0,-.02,0,.25,.03,.21,SA);el(yel,0,.045,0,.25,.02,.21,SA);for(let i=0;i<9;i++)el(whi,(h2(i,1)-.5)*.3,.2-.05*h2(i,3),(h2(i,2)-.5)*.22,.016,.01,.016,SA)}
/* airbag gigante */
const AI=new T.Group();S.add(AI);{const g=new T.SphereGeometry(1,48,32),n=12,c=canv(768,16,(x,w,h)=>{for(let i=0;i<n;i++){x.fillStyle=i%2?'#ff4a5e':'#fff6e8';x.fillRect(i*w/n,0,w/n+1,h)}});const q=new T.Mesh(g,new T.MeshStandardMaterial({map:c,roughness:.55}));q.scale.set(2.1,.85,1.7);q.castShadow=q.receiveShadow=true;AI.add(q)}
const CF={ven:[0xb8541a,0xffc468,0,0,0,0xffe0b0,3.1,-4,7,6,0xffd0a0,0x8a3a10,1.05,.35],eur:[0x040818,0x142a5a,1,.5,0,0xf2f6ff,3.4,-4,6,6,0xc8dcff,0x4a6a9a,1.0,.45],jup:[0xa86a48,0xffe0b8,0,0,0,0xffe8c8,3.0,-4,7,6,0xffe8d0,0xa86a4a,1.1,.4],mar:[0xb86a3a,0xffd0a0,0,0,0,0xffe8c8,3.3,-4,7,6,0xffd8b8,0x9a4a28,1.1,.4],dun:[0x8a5a4a,0xffc890,0,0,0,0xffe8c8,3.4,-5,6,5,0xffd8b8,0x9a4a28,1.05,.4],mir:[0x050618,0x16204a,1,.7,0,0xf0f8ff,3.5,4,6,6,0xb8d8f0,0x3a4a6a,.95,.42],qui:[0x2f9be8,0xc8f0ff,0,0,0,0xfff0cc,3.5,-4,7,6,0xe8f6ff,0x6a9a50,1.15,.42]};
const DEF={
abre:{s:'ven',c:[1.7,2.5,6.6,.0,1.5,-.4],d:[1.4,2.3,5.7,.0,1.5,-.3],p:'panic',x:'shock',nN:1},
venus:{s:'ven',c:[-1.2,2.3,7.2,0,1.5,-.4],d:[-1.6,2.2,6.8,0,1.45,-.3],p:'apoio',x:'worry',N:[-.95,1.55,1.3,.5]},
grudou:{s:'ven',c:[.6,1.9,6.0,0,1.15,0],d:[.4,1.8,5.3,0,1.1,0],p:'rema',x:'shock',nN:1},
escolha:{s:'ven',c:[-.2,1.9,6.6,0,1.35,0],d:[0,1.8,6.0,0,1.35,0],p:'shrug',x:'worry',nN:1},
europa:{s:'eur',c:[-1.5,3.2,10.4,-.1,2.65,-1],d:[-.9,3.0,9.6,-.1,2.6,-1],p:'sobe',x:'happy',N:[-1.05,2.3,1.0,.55]},
parado:{s:'eur',c:[1.5,2.6,7.0,0,1.9,-.6],d:[1.3,2.4,6.1,0,1.9,-.6],p:'apoio',x:'happy',nN:1},
frio:{s:'eur',c:[-1.0,2.5,8.4,0,2.2,-.5],d:[-.6,2.4,7.8,0,2.2,-.4],p:'rema',x:'angry',N:[-1.0,1.35,1.2,.5]},
jupiter:{s:'jup',c:[1.5,2.5,8.0,0,1.8,0],d:[1.1,2.4,7.4,0,1.8,0],p:'sobe',x:'shock',N:[-.92,2.9,.5,.5]},
cade:{s:'jup',c:[-1.6,3.6,7.8,0,1.6,0],d:[-1.4,3.9,7.4,0,1.6,0],p:'apoio',x:'worry',nN:1},
semchao:{s:'jup',c:[.3,2.4,8.6,0,1.9,0],d:[-.2,2.2,8.0,0,1.8,0],p:'fall',x:'shock',N:[-.95,1.2,.8,.5]},
olimpo:{s:'mar',c:[-.3,1.6,7.8,0,1.75,0],d:[.2,1.5,7.2,0,1.8,0],p:'pointL',x:'happy',nN:1},
reto:{s:'mar',c:[1.2,1.8,6.8,0,1.3,0],d:[.9,1.7,6.2,0,1.3,0],p:'rema',x:'flat',nN:1},
largo:{s:'mar',c:[-3.4,1.7,7.2,0,1.35,-.3],d:[-3.8,1.6,6.8,0,1.35,-.3],p:'rema',x:'worry',N:[-1.15,2.25,-.75,.5]},
seco:{s:'dun',c:[-.5,3.0,9.4,0,1.6,-1],d:[.4,2.8,8.8,0,1.6,-1],p:'cheeks',x:'happy',N:[.95,2.75,.4,.5]},
surfe:{s:'dun',c:[1.3,2.2,7.2,0,1.5,0],d:[-1.0,1.9,6.2,0,1.5,0],p:'surf',x:'happy',nN:1},
miranda:{s:'mir',c:[.5,2.9,10.2,0,2.1,0],d:[-.1,2.8,9.2,0,2.1,0],p:'idle',x:'worry',N:[.55,3.0,.6,.5]},
cai:{s:'mir',c:[.6,3.0,7.6,0,1.7,0],d:[.2,2.6,7.0,0,1.7,0],p:'fall',x:'shock',nN:1},
doze:{s:'mir',c:[-.4,1.4,8.0,0,1.8,0],d:[.1,1.6,7.4,0,1.8,0],p:'shrug',x:'worry',N:[-.85,2.75,.7,.5]},
lanche:{s:'mir',c:[.3,1.9,5.9,.05,1.6,0],d:[.1,1.8,5.3,.05,1.6,0],p:'lanche',x:'happy',nN:1},
airbag:{s:'mir',c:[.3,2.6,8.4,0,1.6,0],d:[0,2.3,7.8,0,1.6,0],p:'panic',x:'shock',N:[-1.0,2.95,.4,.45]},
fim:{s:'qui',c:[1.7,2.5,7.4,.0,1.65,-.4],d:[1.0,2.1,6.0,.0,1.5,.0],p:'sobe',x:'happy',nN:1}};
const SH=L.map(l=>({k:l.k,...DEF[l.k]}));
const st=L.map((l,i)=>i?l.t-.12:0);st.push(D.frames/D.fps);
/* senta o Ze no caminho */
const senta=(fn,v,le=.55,zs=1)=>{const a=fn(Math.max(0,v-.04)),b=fn(Math.min(1,v+.04)),c=fn(v),an_=Math.atan2(a[0]-b[0],b[1]-a[1]);Z.rotation.x=an_*le;Z.position.set(0,c[0]-.28*zs*Math.cos(an_*le)+.02,c[1]-.28*zs*Math.sin(an_*le));return an_};
/* FRAME */
window.draw=(f,cover)=>{const t=f/D.fps;let i=0;while(i<SH.length-1&&t>=st[i+1])i++;const s=SH[i],a=t-st[i],du=st[i+1]-st[i];
 const u=cl(a/du),k=s.k,sc=s.s,env=(D.env[f]||0)*.6+(D.env[f+1]||0)*.4,e=u*(1.6-.6*u),is=(...l)=>l.includes(k);
 for(const n in sets)sets[n].visible=n==sc;const wz=L[i].w!='n',on=t>=L[i].t-.03&&t<L[i].t+L[i].d,talkZ=wz&&on,talkN=!wz&&on;
 const tB=a-du*.72; /* airbag */ const tS=a-1.15; /* fim: chegou embaixo */
 const cp=s.c.map((v,j)=>mix(v,s.d[j],k=='fim'?ss(.3,1.3,a):e)),po=V(cp[0],cp[1],cp[2]),lo=V(cp[3],cp[4],cp[5]);if(cover){po.set(1.2,2.75,7.0);lo.set(0,1.85,-.3)}po.sub(lo).multiplyScalar(1.08).add(lo);po.lerp(lo,.12*Math.exp(-a*7)*(i?1:0));
 let sk={abre:.008,grudou:.08*Math.exp(-a*5),jupiter:.03,surfe:.02,semchao:.02}[k]||0;if(k=='airbag')sk=tB>0?.1*Math.exp(-tB*4):.03*u;if(k=='fim'&&tS>0)sk=.05*Math.exp(-tS*6);
 po.x+=Math.sin(t*61)*sk+Math.sin(t*.9)*.03;po.y+=Math.cos(t*53)*sk+Math.sin(t*.7)*.02;cam.position.copy(po);cam.up.set(0,1,0);cam.lookAt(lo);cam.updateMatrixWorld();sky.position.copy(cam.position);
 const c=CF[sc];U.a.value.set(c[0]);U.b.value.set(c[1]);U.s.value=c[2];U.n.value=c[3];U.t.value=t;U.be.value=0;key.color.set(c[5]);key.intensity=c[6];key.position.set(c[7],c[8],c[9]);key.target.position.set(0,1,0);hemi.color.set(c[10]);hemi.groundColor.set(c[11]);hemi.intensity=c[12];S.environmentIntensity=c[13];S.fog=null;rim.color.set(0xa8c0ff);rim.intensity=1.5;lamp.intensity=.3;
 for(const q of[...FL_,...FM,...DUS,...RI,...PI_,...PC,...FI,...SE,duck,TB,TI,TJ,ES,SA,AI])q.visible=false;FOG.intensity=0;scf.visible=is('europa','parado','frio');OL.visible=k=='olimpo';
 Z.visible=true;N.visible=!s.nN&&!cover;if(N.visible){N.position.set(...s.N.slice(0,3));N.scale.setScalar(s.N[3])}
 let sx=1,sy=1,zs=1,sit=false,kick_=0;Z.position.set(0,0,0);Z.rotation.set(0,0,0);let x=E_[s.x],p=P[s.p];
 /* toboga e corpo por cena */
 if(sc=='ven'){const k0=k=='abre'?.42+.3*u:k=='venus'?.72+.28*u:1,c0=k=='grudou'?ss(0,.22,a):k=='escolha'?1:0,fn=mole(k0,c0,t);TB.visible=ES.visible=true;TB.userData.set(fn);escada(k0,c0);sit=true;
  if(c0>0){Z.position.set(0,mix(.75,-.24,c0),.25);sy*=1-.18*Math.exp(-a*7)*Math.cos(a*20)*(k=='grudou'?1:0);if(k=='grudou'&&a>.45){const h=Math.abs(Math.sin((a-.45)*7))*.2;Z.position.y+=h;FI.forEach((q,j)=>{q.visible=true;const g=(j-3)*.13;link(q,V(g*1.5,.1,.35-.1*Math.abs(j-3)*.3),V(g,.24+h*.9,.3),.035+.02*h2(j,2))})}}
  else senta(fn,mix(.56,.63,k=='abre'?u*.5:.5+.5*u),.5);
  PI_.forEach((q,j)=>{const w=(t*(.9+.5*h2(j,1))+h2(j,2))%1,v=.12+.8*h2(j,3),b=fn(v),y0=b[0]-.05,y=y0-w*w*2.4;q.visible=y>0&&c0<.5;q.position.set((j%2?1:-1)*(.5+.2*h2(j,4)),y,b[1]);q.scale.set(.055,.07+.09*w,.055)});
  PC.forEach((q,j)=>{q.visible=true;const g=(.35+.65*k0)*(1+c0*.5);q.position.set((h2(j,5)-.5)*1.9,.04,-2.3+j*.6);q.scale.set((.3+.35*h2(j,6))*g,.05,(.25+.25*h2(j,7))*g)});fumo(0,.3,-1.4,t,.22,3)}
 if(sc=='eur'){TI.visible=true;TI.userData.set(base);const sh=k=='frio'?.012*Math.sin(t*55):0;if(k=='europa'){Z.position.set(.15,2.62-.0,-3.35);Z.position.y=2.8+.12*Math.abs(Math.sin(t*5));zs=.8}else{sit=true;const pu_=k=='parado'?(a>1.25?.03*Math.sin(t*16):-.02*Math.sin(t*5)):.02*Math.sin(t*14);senta(base,.42+pu_*.5,.5);Z.position.x=sh;if(k=='parado'){if(a>1.35){p=P.rema;x=E_.worry}}if(k=='frio'&&u>.6)x=E_.worry,p=P.hug}}
 if(sc=='jup'){JB.rotation.y=t*.05;puffs.forEach(g=>{const q=g.userData;const v=k=='semchao'?3.2:0;g.position.set(q.x+Math.sin(t*q.v+q.x)*.4,v?((q.y+t*v+20)%9)-4:q.y,q.z-(v?2.5:0))});TJ.visible=true;strT.offset.y=k=='cade'?-t*.6:-t*2.6;const lin=v=>[mix(5.6,-2.2,v),mix(-6.4,3.2,v),1,1];
  if(k=='semchao'){const up=a*2.2;const r=v=>[mix(7.5,3.2,v)+up,mix(-6,-.5,v),1,1];TJ.userData.set(r);strT.offset.y=0;Z.position.set(.08*Math.sin(t*3),.75-.15*u,.2);Z.rotation.z=.25*Math.sin(t*2.6);kick_=1;risco(t*1.6,1,.45)}
  else{TJ.userData.set(lin);sit=true;senta(lin,.5,.5);if(k=='jupiter'){sy=.93;sx=1.07;Z.position.y+=.02*Math.sin(t*40);risco(t*2,1,.5,-.68)}}}
 if(sc=='mar'){if(k=='olimpo'){Z.position.set(.25,0,0);zs=.8}else{const r=v=>[.62-.17*v,mix(-3.3,1.6,v),1,1];TB.visible=true;TB.userData.set(r);sit=true;const m=(k=='reto'?a:a+1.4);senta(r,.42+.012*m+.012*Math.max(0,Math.sin(m*6)),.5)}}
 if(sc=='dun'){const V_=k=='seco'?1.6:6.5;saT.offset.y=k=='seco'?0:t*V_*.18;
  const xs=k=='seco'?[-.62,.55,-1.7,1.75]:[0,-2.3,2.5,9],z0=k=='seco'?[-7.5,-10,-6,-8.5]:[0,-4,-6,-9];BL.forEach((g,j)=>{const z=k=='seco'?z0[j]+a*(1.55+.15*j):z0[j]+Math.sin(t+j)*.6;g.position.set(xs[j]+.05*Math.sin(t*4+j),.05+.02*Math.sin(t*9+j),z);g.rotation.y=.12*Math.sin(t*1.7+j);TR_[j].position.set(xs[j],.02+j*.004,z-9)});dG.updateMatrixWorld(true);
  const gz=(j,x0,n0)=>{const w=V();for(let m=0;m<n0;m++){const q=FM[(j*7+m)%26],g=BL[j],v=(t*1.8+m/n0)%1,sd_=m%2?1:-1;w.set(g.position.x+sd_*(.45+.5*v),.12+.25*v,g.position.z-.3+.5*h2(m,j)-v*.8);dG.localToWorld(w);q.visible=true;q.position.copy(w);q.scale.setScalar(.5+.8*v);q.material.color.set(0xffffff);q.material.opacity=.95*(1-v)}};
  if(k=='seco'){Z.visible=false;gz(0,0,7);gz(1,0,7);gz(2,0,6);gz(3,0,6);duck.visible=true;const w=V(BL[2].position.x,.33,BL[2].position.z);dG.localToWorld(w);duck.position.copy(w);duck.rotation.set(0,-.6,.3);duck.scale.setScalar(.8)}
  else{gz(0,0,14);const w=V(0,.47,0).add(BL[0].position);dG.localToWorld(w);Z.position.copy(w);Z.rotation.set(.1,.5+.1*Math.sin(t*2),.1*Math.sin(t*3.3));risco(t*2.2,1,.45,-1.1)}}
 if(sc=='mir'){let sp=0;if(k=='miranda'){WL_.forEach((q,j)=>q.position.set(-3.75,2.55-mH/2-j*mH,-1.2));zs=.42;Z.position.set(-.95,2.5,.2);SE.forEach((q,j)=>{q.visible=true;const w=(t*.7+j/3)%1;q.position.set(.55,2.1-2.9*w,.8);q.scale.setScalar(Math.sin(w*3.14)*1.1+.001)})}
  else{const T0=st[SH.findIndex(q=>q.k=='cai')],q_=t-T0,off=k=='airbag'?(st[i]-T0)*.9+a*1.2+a*a*2.2:q_*.9;const h=k=='airbag'&&tB>0?((st[i]-T0)*.9+du*.72*1.2+(du*.72)**2*2.2):off;WL_.forEach((q,j)=>q.position.set(-4.7,((h%mH)+mH)%mH+(j-1)*mH-2,-3.2));
   Z.position.set(.12*Math.sin(t*1.3),.7+.1*Math.sin(t*1.7),0);Z.rotation.z=.16*Math.sin(t*1.5);kick_=1;if(k=='cai'){Z.position.y=mix(2.4,.7,ss(0,.7,a));Z.rotation.x=.35*Math.sin(a*2)}
   if(k=='lanche'){Z.rotation.x=-.12;SA.visible=true}
   if(k=='airbag'){if(tB<0)risco(t*(1+u*1.6),1,.25+.3*u);const g=ss(-.45,-.1,tB),b=tB>0?Math.exp(-tB*3.2)*Math.cos(tB*11):0;AI.visible=g>0;AI.position.set(0,-.35-.12*b,-.1);AI.scale.set(g*(1+.1*b)+.001,g*(1-.24*b)+.001,g+.001);if(tB>0){kick_=0;Z.rotation.set(0,0,0);sit=true;Z.position.set(0,.08-.32*b+.0,.1);sy=1-.16*b;sx=1+.08*b;x=tB>.35?E_.happy:E_.shock;p=P.sobe}}}}
 if(sc=='qui'){TB.visible=ES.visible=true;TB.userData.set(base);escada(0,0);sit=true;const v=mix(.2,.66,cl(a/1.15)**1.7);senta(base,v,.5);if(tS>0){const h=.42*Math.abs(Math.sin(cl(tS/.55)*3.14));Z.position.y+=h;fumo(.0,Z.position.y+.1,Z.position.z-.45,t,.6*(tS<2.6?1:.6),1.3);x=tS<.75?E_.shock:E_.happy;p=tS<.75?P.panic:P.apoio;if(a>du-1.35)p=P.you}glow_.visible=true}else glow_.visible=false;
 Z.scale.set(zs*sx,zs*sy,zs*sx);
 const en=ss(0,.16,a);p=p.map((q,j)=>Array.isArray(q)?q.map((v,m)=>mix(P.idle[j][m],v,i==0?1:.35+.65*en)):q);
 if(is('reto','largo','frio')||(k=='parado'&&a>1.35)||k=='grudou'){const w=Math.sin(t*(k=='grudou'?14:7));p=p.map((q,j)=>Array.isArray(q)?[q[0],q[1]+(j%2?.12*w:.05*w),q[2]+(j%2?.22*Math.cos(t*7):0)]:q)}
 arms(p,t,is('abre','frio','grudou'));
 {const b_=Math.sin(t*2.4)*.012;body.scale.set(1-b_*.5,1+b_,1);HD.position.y=1.72+b_*1.5+(talkZ?env*.03:0);
  const cx=cam.position.x*.12;const lk={abre:a<1.5?[.3,-.5]:[.25,.1],venus:[-.5,.1],grudou:[.2,-.7],escolha:[0,.05],europa:[-.3,-.2],parado:a<1.3?[.1,-.2]:[.2,-.6],frio:[-.4,-.1],jupiter:[.2,-.2],cade:[-.1,-.7],semchao:[0,-.6],olimpo:[-.5,.4],reto:[.25,.05],largo:[-.6,.1],surfe:[0,0],miranda:[.4,-.7],cai:[.1,-.5],doze:[-.4,.5],lanche:a<.7?[.3,-.2]:[0,.05],airbag:tB<0?[0,-.8]:[0,.1],fim:[.1,.05]}[k]||[0,0];
  HD.rotation.set(-lk[1]*.2+(talkZ?Math.sin(t*6)*.025:0)-Z.rotation.x*.6,lk[0]*.4+cx*.9+Math.sin(t*1.1)*.03,Math.sin(t*1.7)*.03);
  LG.forEach(l=>{const b=kick_?.22*Math.sin(t*9+l.s*1.6):0;l.b.position.set(l.s*.21,.09,.07+b);l.b.rotation.x=0;if(k=='surfe'){l.b.position.set(l.s*.36,.09,.05)}if(sit){const q=is('reto','largo','frio')||(k=='parado'&&a>1.35)?.1*Math.sin(t*8+l.s*1.6):0;l.b.position.set(l.s*.25,.47+q,.72);l.b.rotation.x=-.7}link(l.a,V(l.s*.18,.55,0),V(l.b.position.x,l.b.position.y+.07,l.b.position.z-.05),.145)});
  const bl=(t*.37+.13)%1<.045||(t*.61+.4)%1<.03?.1:1;eyes.forEach(([g,q])=>{g.scale.y=x.e*(i==0&&a<.3?1:bl);g.scale.x=mix(1,x.e,.5);q.position.set(lk[0]*.045,cl(lk[1],-1,1)*.045,0)});brows.forEach((q,j)=>{const m=j?1:-1;q.position.y=.215+x.b+(talkZ?env*.012:0);q.rotation.z=Math.PI/2+m*x.r});
  mouth(x.w*(talkZ?1-env*.18:1),x.s,talkZ?.012+env*.12:x==E_.shock?.07:x==E_.happy?.05:0);cheek.forEach(q=>q.visible=k=='lanche'&&a>du-.45)}
 Z.updateMatrixWorld(true);if(SA.visible){const h=Z.localToWorld(AR[1].h.position.clone());SA.position.copy(h).add(V(-.05,.2,.08));SA.rotation.set(.35,0,.2);SA.scale.setScalar(1.15)}
 if(N.visible){nl.intensity=.4;N.position.y+=Math.sin(t*2.3)*.045;N.lookAt(mix(N.position.x,cam.position.x,.8),cam.position.y,cam.position.z);N.rotation.z+=Math.sin(t*1.9)*.07;nb.forEach((q,j)=>{const v=talkN?.02+env*.075*(.5+.5*Math.sin(t*31+j*1.7)):.012;q.scale.set(.02,v,.012)});const q=(t*.43)%1<.04?.15:1;ne.forEach(m=>m.scale.y=.045*q)}else nl.intensity=0;nl.position.set(0,0,.5);
 R.render(S,cam);o.drawImage(R.domElement,0,0,W,H);
 const vg=o.createRadialGradient(W/2,H*.45,H*.3,W/2,H*.5,H*.72);vg.addColorStop(0,'rgba(5,3,25,0)');vg.addColorStop(1,'rgba(5,3,25,.25)');o.fillStyle=vg;o.fillRect(0,0,W,H);
 if(cover){txt(cover[0],W/2,270,`900 ${cover[2]||140}px Poppins`,'#fff',30);txt(cover[1],W/2,440,`900 ${cover[3]||150}px Poppins`,'#ffd23d',32);return}
 if(t<3.6)qbox(t,t<.3?mix(.92,1,ss(0,.3,t)):1-ss(3.4,3.6,t)*.999);
 const sub=(s,y=400)=>txt(s,W/2,y,'800 50px Poppins','#fff',14),A_='#d8501a',B_='#1f86d0';
 if(k=='venus'&&t>3.8){big('460 °C',310,pop(t-3.8),'#ffd23d',180);sub('EM VÊNUS',410)}
 if(k=='escolha')opc('PELANDO','GELADO',pop(a-.15),a>1.75?1:-1,A_,B_);
 if(k=='europa'){if(a<1.2)opc('PELANDO','GELADO',1,a>.3?0:-1,A_,B_);else pill('EUROPA, LUA DE JÚPITER',270,pop(a-1.4),B_,62)}
 if(k=='frio'){if(a<3.05){big('-100 °C',310,pop(a-.9),'#5cf2ff',170);if(a>.95)sub('GELO JÁ NÃO ESCORREGA',410)}else{big('-160 °C',310,pop(a-3.05),'#5cf2ff',180);sub('EM EUROPA',410)}}
 if(k=='jupiter')pill('PESO: 2,5x',270,pop(a-2.2),'#ff3d5a',90);
 if(k=='semchao')pill('SEM CHÃO',270,pop(a-.7),'#ff3d5a',90);
 if(k=='olimpo'){lab('MONTE OLIMPO',.1,5.3,-20,pop(a-.4),'#ffd23d',-30);lab('EVEREST',-1.75,1.42,-7.2,pop(a-1.1),'#fff',-24)}
 if(k=='largo')pill('MAL DÁ PRA NOTAR',270,pop(a-1.4),'#d8421a',70);
 if(k=='seco'){pill('GELO SECO',250,pop(a-1.9),B_,84);if(a>4.2)sub('FLUTUANDO NO GÁS',385)}
 if(k=='miranda'){big('20 km',330,pop(a-2.9),'#ffd23d',190);if(a>2.95)sub('DE ALTURA',440)}
 if(k=='doze')big('12 MIN',310,pop(a-.3),'#ffd23d',180);
 if(k=='airbag'&&tB<0)big('200 km/h',310,pop(a-.5),'#ffd23d',170);
 if(k=='fim'){const m=du-1.35;if(a>1.7&&a<m)pill('SEGUE O ZÉ',270,pop(a-1.7)*(1+.03*Math.sin(t*7)),'#ff3d5a',78);if(a>=m)opc('PELANDO','GELADO',pop(a-m),a<m+.75?1:-1,A_,B_)}
 captions(i,t)};
const glow_=glow(0xfff2b0,7,S,-3.2,7.4,-14,.9);
window.shots=st;draw(0);window.ready=true;
