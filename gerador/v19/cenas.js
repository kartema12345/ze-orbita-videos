/* V19: e se voce desse um grito em cada planeta */
Object.assign(P,{mega:[[-.62,.95,.1],[-.72,1.45,.3],[.5,1.0,.42],[.2,1.3,.88],0,0],viva:[[-.66,1.25,.05],[-.72,1.75,.2],[.66,1.25,.05],[.72,1.75,.2],0,0],garg:[[-.55,.9,.3],[-.16,1.2,.55],[.55,.9,.3],[.16,1.2,.55],0,0],radio:[[-.58,.78,.06],[-.55,.5,.24],[.62,.95,.35],[.42,1.18,.72],0,0],pendura:[[-.62,.8,.1],[-.9,.7,.3],[.66,1.2,.12],[.98,1.42,.1],0,0],bate:[[-.5,1.15,.35],[-.34,1.5,.72],[.5,1.15,.35],[.34,1.5,.72],0,0]});
/* letras de blocos */
const FT={V:'10001100011000110001100010101000100',O:'01110100011000110001100011000101110',L:'10000100001000010000100001000011111',T:'11111001000010000100001000010000100',A:'01110100011000111111100011000110001',B:'11110100011000111110100011000111110',R:'11110100011000111110101001001010001',E:'11111100001000011110100001000011111',M:'10001110111010110101100011000110001','!':'00100001000010000100001000000000100'};
const cubo=new RB(.115,.115,.2,2,.022);
function pal(w,c,p=S){const g=new T.Group();p.add(g);const m=M(c,.35,{emissive:c,emissiveIntensity:.28});[...w].forEach(ch=>{const l=[];[...FT[ch]].forEach((v,i)=>{if(v=='1')l.push([(i%5-2)*.108,(3-(i/5|0))*.108,0])});const q=new T.InstancedMesh(cubo,m,l.length),d=new T.Object3D();l.forEach((e,i)=>{d.position.set(...e);d.updateMatrix();q.setMatrixAt(i,d.matrix)});q.castShadow=true;q.frustumCulled=false;g.add(q)});return g}
const W1=pal('VOLTA!',0xffc21f),W2=pal('ABRE!',0x9a2412),W3=pal('VEM!',0x5ce0ff),W4=pal('VOLTA!',0xffc21f);
/* ondas de som */
const OD=[...Array(9)].map(()=>{const q=new T.Mesh(new T.TorusGeometry(1,.035,8,48),bas(0xffffff,{transparent:true,opacity:.6,depthWrite:false}));S.add(q);return q});
const onda=(o_,d_,t,c,n=6,r0=.15,r1=.9,v=.9,op=.7)=>{for(let j=0;j<n;j++){const u=(j/n+t*v)%1,q=OD[j];q.visible=true;q.position.copy(o_).addScaledVector(d_,u);q.quaternion.setFromUnitVectors(V(0,0,1),d_.clone().normalize());q.scale.setScalar(mix(r0,r1,u));q.material.color.set(c);q.material.opacity=op*Math.sin(3.14*Math.min(1,u*1.05))}};
/* megafone, preso ao Ze, apontado para a frente dele */
const MG=new T.Group();Z.add(MG);const mgR=M(0xe8243c,.35,{side:2}),mgG=new T.LatheGeometry([[.07,0],[.09,.12],[.13,.28],[.22,.48],[.34,.62],[.35,.65]].map(([x,y])=>new T.Vector2(x,y)),36);{mgG.rotateX(Math.PI/2);const q=new T.Mesh(mgG,M(0xf6f7ff,.35,{side:2}));q.castShadow=true;MG.add(q);const r=new T.Mesh(new T.TorusGeometry(.35,.028,10,40),mgR);r.position.z=.65;r.castShadow=true;MG.add(r);const c=cy(mgR,MG);c.rotation.x=Math.PI/2;c.scale.set(.1,.14,.1);c.position.z=.02;rb(dk,.07,.26,.09,.03,0,-.2,.2,MG)}
const mg0=mgG.attributes.position.array.slice();const mole=(q,k)=>{const a=mgG.attributes.position;for(let i=0;i<a.count;i++){const x=mg0[i*3],y=mg0[i*3+1],z=mg0[i*3+2],v=z/.65;a.setXYZ(i,x*(1+.25*k*v),y-k*.62*v*v-(y<0?k*.16*v:0),z*(1-.3*k*v))}a.needsUpdate=true;MG.children[1].position.set(0,-k*.64,.65-.2*k);MG.children[1].rotation.x=k*.95};
/* radio */
const RA=new T.Group();S.add(RA);{rb(M(0x2a9d5c,.45),.3,.5,.16,.05,0,0,0,RA);rb(dk,.22,.14,.02,.02,0,-.1,.09,RA);for(let i=0;i<3;i++)rb(met,.18,.016,.02,.005,0,-.06-i*.035,.105,RA);rb(bas(0xc8ff9a),.2,.11,.02,.015,0,.12,.085,RA);link(cy(dk,RA),V(.1,.22,0),V(.1,.62,0),.022);el(redM,.1,.64,0,.04,.04,.04,RA);const c=cy(yel,RA);c.scale.set(.035,.05,.035);c.position.set(-.08,.27,0)}
/* foguete com porta e tela */
const RK=new T.Group();S.add(RK);const RKb=new T.Group();RK.add(RKb);const lat=(pts,m)=>{const q=new T.Mesh(new T.LatheGeometry(pts.map(([x,y])=>new T.Vector2(x,y)),56),m);q.castShadow=q.receiveShadow=true;RKb.add(q);return q};
const rkW=M(0xf4f6ff,.3,{side:2}),rkR=M(0xf0324a,.32,{side:2});lat([[.0,.34],[.4,.34],[.52,.5],[.62,.85],[.67,1.25],[.65,1.7],[.58,2.1]],rkW);lat([[.585,2.08],[.5,2.38],[.36,2.68],[.18,2.93],[.0,3.05]],rkR);lat([[.0,.1],[.34,.1],[.28,.36],[.0,.36]],dk);
{const q=new T.Mesh(new T.TorusGeometry(.585,.035,10,56),met);q.rotation.x=Math.PI/2;q.position.y=2.1;RKb.add(q);const s=new T.Shape();s.moveTo(0,.9);s.quadraticCurveTo(.5,.65,.52,-.12);s.lineTo(.36,-.12);s.quadraticCurveTo(.26,.14,0,.16);const g=new T.ExtrudeGeometry(s,{depth:.09,bevelEnabled:true,bevelSize:.02,bevelThickness:.02,bevelSegments:2});for(let i=0;i<4;i++){const h=new T.Group();h.rotation.y=i*Math.PI/2+Math.PI/4;const f=new T.Mesh(g,rkR);f.position.set(.5,.12,-.045);f.castShadow=true;h.add(f);RKb.add(h)}
 rb(met,.62,.92,.12,.12,0,.98,.6,RKb);rb(M(0x20243c,.9),.52,.82,.06,.09,0,.98,.65,RKb)}
const PO=new T.Group();RKb.add(PO);PO.position.set(-.27,.98,.68);{rb(rkR,.52,.82,.06,.09,.26,0,.02,PO);el(M(0x9fd8ff,.05),.26,.17,.05,.13,.13,.03,PO);el(met,.43,-.08,.07,.035,.035,.03,PO)}
const tela=(l,c,f='#0c1030',fs=92)=>canv(512,256,g=>{g.fillStyle=f;g.beginPath();g.roundRect(0,0,512,256,46);g.fill();g.strokeStyle=c;g.lineWidth=14;g.beginPath();g.roundRect(12,12,488,232,38);g.stroke();g.fillStyle=c;g.textAlign='center';l.split('|').forEach((q,i,a)=>{g.font=`900 ${fs}px Poppins`;g.fillText(q,256,128+fs*.36+(i-(a.length-1)/2)*fs*1.05,450)})});
const TL={fui:tela('TCHAU!','#5cf2ff'),ouv:tela('DIGA|A SENHA','#5cf2ff','#0c1030',80),nao:tela('QUEM É|VOCÊ?','#ff5a6a','#2a0812',84),sim:tela('OI, ZÉ!','#8aff9a','#062414',104),vou:tela('INDO!!!','#8aff9a','#062414',96),nada:tela('. . .','#5cf2ff')};
rb(met,.92,.5,.1,.06,0,1.7,.63,RKb);const TP=new T.Mesh(new T.PlaneGeometry(.84,.42),new T.MeshBasicMaterial({map:TL.fui,transparent:true,toneMapped:false}));TP.position.set(0,1.7,.695);RKb.add(TP);
/* mala aberta e roupas */
const MA=new T.Group();S.add(MA);{const m=M(0x3a7ad8,.5);rb(m,.8,.2,.5,.06,0,.1,0,MA);const t=rb(m,.8,.5,.14,.05,0,.42,-.28,MA);t.rotation.x=-.25;for(const s of[-1,1])rb(yel,.07,.52,.16,.02,s*.24,.42,-.275,MA).rotation.x=-.25;for(const s of[-1,1])rb(yel,.07,.21,.52,.02,s*.24,.1,0,MA)}
const RO=[0xff5a7a,0xffd23d,0x5ce0a0,0xffffff,0xc77bff,0xff8a3a].map((c,i)=>{const g=new T.Group();S.add(g);const m=M(c,.85);if(i%3==0){rb(m,.36,.16,.05,.03,0,.04,0,g);for(const s of[-1,1])rb(m,.13,.15,.05,.03,s*.11,-.07,0,g)}else if(i%3==1){rb(m,.13,.34,.08,.04,0,0,0,g);rb(m,.24,.12,.08,.04,.06,-.17,0,g)}else{rb(m,.3,.34,.05,.03,0,0,0,g);for(const s of[-1,1]){const q=rb(m,.18,.12,.05,.03,s*.2,.1,0,g);q.rotation.z=s*-.5}}return g});
/* Marte: regua do som */
const Ma=mk('mar');gnd(Ma,0xc8562c,1.0,7,33);rocks(Ma,0x8c3a20,10,52);mts(Ma,[0xb85a34,0x9a4526,0xd07a4a],9,12,4.5);const RG=new T.Group();Ma.add(RG);[0,2,4,6,8].forEach((n,i)=>{const x=-1.0+i*.5,y=.1;link(cy(whi,RG),V(x,0,.55),V(x,.42,.55),.018);plate(n+' m',n==8?'#ff3d5a':'#2f5ad8',.4,RG,x,.5,.56,256,150,96)});
const PEm=M(0xd8885a,1,{transparent:true,opacity:.8});const PE=[...Array(24)].map((_,i)=>el(PEm,0,0,0,.1,.1,.1,S));PE.forEach(q=>q.castShadow=false);
/* Tita: lago */
const Ti=mk('tita');gnd(Ti,0x8a5638,.7,0,29);rocks(Ti,0xd8b89a,16,77);mts(Ti,[0x7a4a38,0x94603f,0x643a30],9,25,6);{const q=new T.Mesh(new T.CircleGeometry(1,60),M(0x2c3a4c,.06,{metalness:.5}));q.rotation.x=-Math.PI/2;q.scale.set(3.6,2.1,1);q.position.set(-.6,.3,-4.6);Ti.add(q);const b=new T.Mesh(new T.RingGeometry(1,1.12,60),M(0x5f3a28,.9));b.rotation.x=-Math.PI/2;b.scale.set(3.6,2.1,1);b.position.set(-.6,.29,-4.6);Ti.add(b)}
const CRA=new T.Mesh(new T.TorusGeometry(.62,.2,12,40),M(0x6a3e28,.95));CRA.rotation.x=Math.PI/2;S.add(CRA);
/* espaco: Saturno ao fundo */
const Es=mk('esp');const sT=ptex((x,y,z)=>{const v=.5+.5*Math.sin(y*15+fb(x*2,y*4,z*2)*1.5);return lm([238,206,146],[206,158,98],v)});const SB=new T.Group();Es.add(SB);pl(sT,SB,{fog:false}).scale.set(3,2.75,3);rings(SB,[[3.7,4.5,0xcaa878,.7],[4.6,5.9,0xf0dcae,.85],[6.05,6.7,0xd0b080,.6]]).rotation.x=Math.PI/2;SB.position.set(-4.2,5.2,-24);SB.rotation.set(.42,0,.32);
/* Sol que berra e Terra de abafador */
const So=mk('sol');const soT=ptex((x,y,z)=>{const v=fb(x*3+2,y*3,z*3,5);return lm([255,110,20],[255,225,110],(v-.28)*2.3)});const SO=new T.Group();So.add(SO);const sb=new T.Mesh(new T.SphereGeometry(1.15,64,48),bas(0xffffff,{map:soT}));SO.add(sb);glow(0xff8a20,5.4,SO,0,0,-1.3,.9);const sEy=[-1,1].map(s=>{const g=new T.Group();SO.add(g);g.position.set(s*.4,.32,1.0);el(bas(0x2a0a04),0,0,0,.17,.05,.05,g);g.rotation.z=s*.45;return g});const sMo=el(bas(0x4a0a08),0,-.32,.98,.4,.34,.2,SO),sLi=el(bas(0xff7a6a),0,-.5,1.06,.24,.12,.13,SO);
const TE=new T.Group();So.add(TE);pl(earT,TE,{emissive:0x061430}).scale.setScalar(.52);{const h=new T.Mesh(new T.TorusGeometry(.6,.055,12,40,Math.PI),redM);TE.add(h);for(const s of[-1,1]){el(redM,s*.57,-.03,0,.13,.21,.21,TE);el(dk,s*.5,-.03,0,.1,.19,.19,TE)}}const TF=face(TE,.5);
const PED=rb(M(0x8a3a18,.95,{flatShading:true}),.95,2.4,.8,.2,-.25,-.14,0,S);
/* paletas */
const CF={mar:[0x8a7aa8,0xf0b088,0,0,0xffe8d0,3.3,-3.4,6,5,0xffe0d0,0xb0603a,1.0,.3],ven:[0xf09a30,0xffcf6a,0,0,0xffe0a0,3.0,-3,6,4.5,0xffd890,0xc05a20,1.2,.3],tita:[0x5a3a86,0xffb878,0,0,0xffe2b0,2.9,-3.6,5.5,5,0xffd0a8,0x5a4a7a,1.05,.3],esp:[0x04030f,0x18103e,2.0,.9,0xfff4e4,3.1,-3.5,4,5,0xa8b4ff,0x30286a,.9,.28],sol:[0x080414,0x2a0e2a,2.0,.7,0xffd0a0,3.0,0,4.5,4,0xffc8a0,0x40204a,.9,.3]};
const SH=[
{s:'mar',k:'fuga',c:[.1,1.7,8.9,0,1.95,0],d:[0,1.75,8.0,0,2.05,0],p:'panic',x:'shock',nN:1},
{s:'mar',k:'grita',c:[-.5,1.95,7.4,.05,1.7,0],d:[-.2,1.9,6.6,.05,1.7,0],p:'mega',x:'worry',N:[-.72,2.45,.3,.8]},
{s:'mar',k:'volta',c:[-.4,1.7,8.4,.1,1.75,0],d:[.1,1.7,7.8,.1,1.75,0],p:'mega',x:'angry',nN:1},
{s:'mar',k:'oito',c:[.4,2.0,8.8,0,1.05,0],d:[.1,1.9,8.2,0,1.05,0],p:'mega',x:'worry',N:[.55,2.5,.2,.72]},
{s:'mar',k:'longe',c:[.5,.9,5.8,.05,2.15,0],d:[.3,.85,5.4,.05,2.25,0],p:'cheeks',x:'shock',nN:1},
{s:'mar',k:'rouca',c:[-.4,1.9,7.6,0,1.65,0],d:[0,1.85,7.0,0,1.65,0],p:'mega',x:'worry',N:[.75,2.75,.3,.72]},
{s:'ven',k:'pousou',c:[-.3,1.9,9.0,.05,1.75,0],d:[.1,1.85,8.4,.05,1.75,0],p:'viva',x:'happy',nN:1},
{s:'ven',k:'abre',c:[.3,1.75,8.8,.05,1.6,0],d:[0,1.7,8.2,.05,1.6,0],p:'mega',x:'happy',nN:1},
{s:'ven',k:'ogro',c:[.2,1.75,5.2,0,1.62,0],d:[0,1.72,4.5,0,1.62,0],p:'garg',x:'shock',nN:1},
{s:'ven',k:'cordas',c:[.3,1.9,8.2,0,1.9,0],d:[0,1.85,7.8,0,1.9,0],p:'garg',x:'worry',N:[.72,1.75,.5,.78]},
{s:'ven',k:'trancou',c:[-.5,1.7,7.6,.05,1.45,0],d:[-.1,1.65,6.8,.05,1.45,0],p:'shrug',x:'worry',nN:1},
{s:'tita',k:'corre',c:[.3,1.9,8.0,0,1.65,0],d:[0,1.85,7.2,0,1.65,0],p:'band2',x:'angry',N:[-.72,2.75,.2,.75]},
{s:'tita',k:'vem',c:[-.3,1.8,8.4,0,1.75,0],d:[0,1.75,7.8,0,1.75,0],p:'mega',x:'happy',nN:1},
{s:'tita',k:'demais',c:[.5,2.1,9.2,0,1.65,0],d:[.1,2.0,8.6,0,1.65,0],p:'panic',x:'shock',N:[-.72,2.9,.3,.75]},
{s:'esp',k:'quase',c:[-.4,1.7,8.4,0,1.8,0],d:[0,1.7,7.8,0,1.8,0],p:'pendura',x:'worry',nN:1},
{s:'esp',k:'mudo',c:[.2,1.8,6.6,0,1.7,0],d:[0,1.8,8.8,0,1.7,0],p:'panic',x:'shock',nN:1},
{s:'esp',k:'nada',c:[.4,1.9,8.2,0,1.7,0],d:[0,1.85,7.6,0,1.7,0],p:'mega',x:'worry',N:[.72,2.85,.3,.75]},
{s:'esp',k:'ue',c:[-.1,1.8,5.2,0,1.72,0],d:[0,1.78,4.7,0,1.72,0],p:'shrug',x:'flat',nN:1},
{s:'esp',k:'radio',c:[.2,1.85,8.0,0,1.75,0],d:[0,1.8,7.4,0,1.75,0],p:'radio',x:'flat',N:[-.72,2.75,.3,.75]},
{s:'esp',k:'tempo',c:[.1,1.8,5.8,.05,1.72,0],d:[0,1.78,5.0,.05,1.72,0],p:'radio',x:'shock',nN:1},
{s:'sol',k:'sol',c:[-.2,2.0,9.4,0,1.85,0],d:[.1,1.95,8.8,0,1.85,0],N:[.8,.95,.6,.62]},
{s:'esp',k:'fim',c:[.3,1.85,8.2,0,1.75,0],d:[0,1.8,7.2,0,1.75,0],p:'radio',x:'smug',N:[-.78,2.6,.2,.68]}];
P.band2=[[-.62,.85,.3],[-.35,1.1,.6],[.62,.85,-.2],[.72,.6,-.35],0,0];
const st=L.map((l,i)=>i?l.t-.12:0);st.push(D.frames/D.fps);
const painel=(y,k,tit,f,am,c,t)=>{if(k<=0)return;o.save();o.translate(W/2,y);o.scale(k,k);o.fillStyle='rgba(13,10,44,.92)';o.strokeStyle=c;o.lineWidth=7;o.beginPath();o.roundRect(-430,-78,860,156,34);o.fill();o.stroke();o.textAlign='left';o.fillStyle=c;o.font='900 50px Poppins';o.fillText(tit,-400,18);o.beginPath();o.lineWidth=11;o.lineCap='round';for(let x=0;x<=440;x+=4){const yy=Math.sin(x*f-t*(f*260))*am*Math.sin(Math.PI*x/440)**.4;o[x?'lineTo':'moveTo'](-40+x,yy)}o.strokeStyle='#fff';o.stroke();o.restore()};
/* FRAME */
const verde=new T.Color(0x7ab84a),pele=new T.Color(0xc17a49),nz0=new T.Color(0xb06838),ck0=new T.Color(0xe0805a);
window.draw=(f,cover)=>{const t=f/D.fps;let i=0;while(i<SH.length-1&&t>=st[i+1])i++;const s=SH[i],a=t-st[i],du=st[i+1]-st[i],u=cl(a/du),k=s.k,sc=s.s,env=(D.env[f]||0)*.6+(D.env[f+1]||0)*.4,e=u*(1.6-.6*u),is=(...l)=>l.includes(k);
 for(const n in sets)sets[n].visible=n==sc;const wz=L[i].w!='n',on=t>=L[i].t-.03&&t<L[i].t+L[i].d,talkZ=wz&&on,talkN=!wz&&on;
 const cp=s.c.map((v,j)=>mix(v,s.d[j],e)),po=V(cp[0],cp[1],cp[2]),lo=V(cp[3],cp[4],cp[5]);if(cover){po.y+=.42;lo.y+=.42}po.sub(lo).multiplyScalar(1.1).add(lo);po.lerp(lo,.12*Math.exp(-a*7)*(i?1:0));if(k=='cordas'){const q=ss(3.9,4.8,a)*.4;lo.y-=q*1.1;po.y-=q;po.lerp(lo,q*.8)}
 let sk={fuga:.022,volta:.02*env,abre:.03*env,sol:.028}[k]||0;const bat=1.62;if(k=='vem')sk=a>1.1?.02+.03*ss(1.1,2.6,a):0;if(k=='demais')sk=.11*Math.exp(-a*5);if(k=='trancou')sk=a>2.2?.03:0;if(k=='oito')sk=.05*Math.exp(-Math.max(0,a-.85)*6)*(a>.85?1:0);
 po.x+=Math.sin(t*61)*sk+Math.sin(t*.9)*.03;po.y+=Math.cos(t*53)*sk+Math.sin(t*.7)*.02;cam.position.copy(po);cam.up.set(sc=='esp'?Math.sin(t*.8)*.06:0,1,0);cam.lookAt(lo);cam.updateMatrixWorld();sky.position.copy(cam.position);
 const c=CF[sc];U.a.value.set(c[0]);U.b.value.set(c[1]);U.s.value=c[2];U.n.value=c[3];U.t.value=t;U.be.value=0;key.color.set(c[4]);key.intensity=c[5];key.position.set(c[6],c[7],c[8]);key.target.position.set(0,1,0);hemi.color.set(c[9]);hemi.groundColor.set(c[10]);hemi.intensity=c[11];S.environmentIntensity=c[12];S.fog=sc=='ven'?new T.Fog(0xffc060,9,46):sc=='mar'?new T.Fog(0xeeb08c,16,60):sc=='tita'?new T.Fog(0xe8a07c,14,46):null;rim.color.set(sc=='ven'?0xffc070:0x9ab0ff);rim.intensity=2;lamp.intensity=.3;nl.distance=3;
 for(const q of[...FL_,...FM,...OD,...RO,...PE,W1,W2,W3,W4,RK,MA,RA,CRA,duck,PED])q.visible=false;FOG.intensity=0;RG.visible=is('oito');is0=k=='fuga';scf.visible=is('grita');
 /* ze */
 Z.visible=!!s.p;N.visible=!s.nN&&!cover;if(N.visible){N.position.set(...s.N.slice(0,3));N.scale.setScalar(s.N[3])}
 Z.position.set(0,.02,0);Z.rotation.set(0,0,0);Z.scale.setScalar(1);let ry=0;
 if(k=='fuga'){Z.position.set(-.5,.02+Math.abs(Math.sin(a*9))*.08,.3)}
 if(is('grita','volta','rouca','nada'))ry=.95;if(k=='grita')Z.position.x=.0;if(k=='volta')Z.position.set(-.62,.02,0);if(k=='rouca')Z.position.x=-.55;
 if(k=='oito'){Z.position.set(-1.05,.02,-.4);Z.scale.setScalar(.82);ry=1.1}
 if(k=='longe')Z.position.set(-.25,.02,0);
 if(k=='pousou')Z.position.set(-.6,.02+Math.abs(Math.sin(a*8))*.16,.5);if(k=='abre'){Z.position.set(-.72,.02,.55);ry=.95}
 if(k=='cordas'){const q=ss(3.75,4.15,a);Z.position.set(-.25,mix(.37,1.06,q),0);PED.visible=q>0;PED.position.y=-.14-1.1*(1-q);Z.scale.setScalar(mix(.82,.34,q))}
 if(k=='trancou'){Z.position.set(-.62,.02,.9);Z.scale.setScalar(.92);ry=a>1.2&&a<2.25?.75:0}
 if(k=='corre'){Z.position.set(.12,.02+Math.abs(Math.sin(t*11))*.13,0);Z.rotation.z=Math.sin(t*11)*.05}
 if(k=='vem'){const q=ss(1.35,1.6,a);Z.position.set(-.45,.02+q*Math.abs(Math.sin(t*13))*.12,.6);ry=.9*(1-q)}
 if(k=='demais'){Z.position.set(-.62,.02,.75)}
 if(k=='quase'){Z.position.set(-.5,.62+.05*Math.sin(t*3),.35);Z.rotation.z=.22+.12*Math.sin(t*4);if(a>1.6){const q=(a-1.6)/.5;Z.position.x-=q*.5;Z.position.y-=q*.35;Z.rotation.z-=q*.5}}
 if(k=='mudo'){Z.position.set(-.1,.75-.1*u,mix(1.4,-.8,u));Z.rotation.z=-.5+a*1.0}
 if(k=='nada'){Z.position.set(-.42,.12+.07*Math.sin(t*1.7),0);Z.rotation.z=.1*Math.sin(t*1.1)}
 if(is('ue','radio','tempo','fim')){Z.position.y=.06+.06*Math.sin(t*1.8);Z.rotation.z=.06*Math.sin(t*1.2);if(k=='radio')Z.position.x=.05;if(k=='fim')Z.position.x=-.3}
 Z.rotation.y=ry;const dir=V(Math.sin(ry),0,Math.cos(ry)),boca=V(0,1.62,.9).multiplyScalar(Z.scale.x).applyAxisAngle(UP,ry).add(Z.position);
 /* foguete */
 let fl=0;const rk=(x,y,z,sz,rx=0,rz=0,yy=0)=>{RK.visible=true;RK.position.set(x,y,z);RK.scale.setScalar(sz);RK.rotation.set(rx,yy,rz)};PO.rotation.y=0;
 if(k=='fuga'){const y=1.15+a*.28+a*a*.22;rk(.72,y,-1.2,.82,0,-.12+.03*Math.sin(t*13));PO.rotation.y=-1.9+.3*Math.sin(t*9);TP.material.map=TL.fui;fogo(0,40,.7,y+.02,-1.15,.62,-1.3,t,1);fogo(40,22,.72,y+.08,-1.0,.34,-.6,t+.3,1);fumo(.55,.05,-1.3,t,.7,2.6);FOG.position.set(.5,y-.5,.2);FOG.color.set(0xff8a30);FOG.intensity=7+2*Math.sin(t*23)}
 if(k=='longe'){rk(1.05+.1*u,4.9+.7*u,-6,.42*(1-.3*u),0,-.2);TP.material.map=TL.fui;fogo(0,20,1.0,4.72+.7*u,-6,.32,-1.1,t,1);fumo(.95,2.9+.6*u,-6.2,t,.35,.9)}
 if(sc=='ven'&&!is('ogro','cordas')){let y=.0,x=.62,z=-.5;TP.material.map=k=='trancou'?TL.nao:TL.ouv;if(k=='trancou'){z=-.35;if(a>2.2){y=(a-2.2)**2*2.6;fogo(0,30,x,y-.05,z+.5,.55,-.6,t,1);fumo(x,.1,z+.3,t,.6,2.2)}}rk(x,y,z,.95,0,(k=='abre'?.02*env*Math.sin(t*40):0))}
 if(k=='vem'&&a>1.25){const q=cl((a-1.25)/(du-1.25)),v=Math.pow(q,1.45);TP.material.map=TL.vou;const x=mix(.95,.35,v),y=mix(4.3,2.0,v),z=mix(-30,2.2,v);rk(x,y,z,.95,1.25,.0,0);RK.rotation.z=Math.sin(t*6)*.1;fogo(0,30,x+.02,y+.5,z-2.4,.9,1.0,t,1)}
 if(k=='demais'){rk(.62,2.72+.05*Math.exp(-a*3)*Math.sin(a*40),-.4,.95,Math.PI-.0,.13,0);RK.rotation.set(0,0,Math.PI-.16+.06*Math.exp(-a*2.5)*Math.sin(a*22));TP.material.map=TL.sim;PO.rotation.y=-1.2;CRA.visible=true;CRA.position.set(.55,.06,-.3);fumo(1.0,2.75,-.5,t,.5,1);if(a<.9)PE.forEach((q,j)=>{const v=a/.9,n=j*.2618;q.visible=true;q.position.set(.55+Math.cos(n)*(.4+1.3*v),.1+Math.sin(v*3.1)*(.5+h2(j,1)),-.1+Math.sin(n)*(.3+.9*v));q.scale.setScalar((.12+.12*h2(j,2))*(1-v))})}
 if(k=='quase'){rk(.62,.85,-.45,.92,0,-.1+.03*Math.sin(t*3));TP.material.map=TL.sim;PO.rotation.y=-1.9;fogo(0,30,.6,.95,-.45,.6,-1.0,t,1)}
 if(k=='mudo'){rk(mix(.8,1.0,u),mix(1.9,3.2,u),mix(-3,-9,u),.8,0,-.5);TP.material.map=TL.nada;}
 if(k=='radio'){rk(.75,1.75+.05*Math.sin(t*2),-3.2,.72,0,-.12);TP.material.map=a>1.2?TL.sim:TL.nada}
 if(is('tempo','fim')){const q=k=='tempo'?ss(0,.9,a):1;rk(k=='fim'?.7:mix(1.8,.85,q),.35+.05*Math.sin(t*2),-1.6,.92,0,-.06);TP.material.map=TL.sim;PO.rotation.y=-1.9*ss(.3,.9,k=='fim'?1:a)}
 /* mala e roupas */
 if(k=='fuga'){MA.visible=true;MA.position.set(.42,.02,.75);MA.rotation.y=-.3;RO.forEach((q,j)=>{const v=(j/6+t*.42)%1;q.visible=true;q.position.set(.55+Math.sin(j*2.4)*(.25+.5*v),.45+v*2.0,.45-.7*v+.15*Math.cos(j));q.rotation.set(t*2+j,t*1.4+j*2,t+j);q.scale.setScalar(Math.min(1,v*6)*Math.min(1,(1-v)*6))})}
 /* megafone e letras */
 MG.visible=is('grita','volta','oito','rouca','abre','ogro','nada')||(k=='vem'&&a<1.45);MG.position.set(0,1.6,.52);MG.rotation.set(-.12,0,0);MG.scale.setScalar(1);let ml=k=='abre'?.15+.75*u:k=='ogro'?1:0;if(k=='ogro'){MG.position.set(.62,.95,.55);MG.rotation.set(.1,.6,-.3)}mole(0,ml);
 if(k=='volta'){W1.visible=true;W1.children.forEach((q,j)=>{const v=cl((a-.42-j*.075)/.55),y=boca.y+.02+.95*Math.sin(j*.55+.2)*v;q.visible=v>0;q.position.set(mix(boca.x+.35,(j-2.5)*.4,v),mix(boca.y,3.0-.05*(j-2.5)**2,v)+.03*Math.sin(t*20+j),mix(.45,.3,v));q.rotation.set(0,-.12,Math.sin(t*14+j)*.08);q.scale.setScalar((.25+.45*v)*(.95+.14*env))});onda(boca.clone().addScaledVector(dir,.3),dir.clone().multiplyScalar(1.6).add(V(0,.7,0)),t,0xffe9a0,7,.2,1.0,1.4,.75*(on?1:.3))}
 if(k=='oito'){W1.visible=true;W1.children.forEach((q,j)=>{const x1=-.32+j*.27,t0=.12+j*.13,v=cl((a-t0)/.5),g_=cl((a-t0-.45)/.42),y=mix(1.55,2.15-.05*j,v);q.visible=v>0;const yb=.3;q.position.set(mix(-.55,x1,v),mix(y,yb,g_*g_),.95+.05*(j%2));q.rotation.set(-g_*1.15,0,(j%2?1:-1)*g_*.5);q.scale.setScalar(.62*(1-.12*g_));if(g_>=1){const w=cl((a-t0-.87)/.5);for(let m=0;m<4;m++){const p=PE[j*4+m];p.visible=w<1;p.position.set(x1+(m-1.5)*.12*(1+2*w),.12+.25*Math.sin(w*3),1.05);p.scale.setScalar(.09*(1-w))}}})}
 if(k=='rouca'){W1.visible=true;W1.children.forEach((q,j)=>{const v=((a*.7+j/6)%1);q.position.set(boca.x+.42+.5*v,boca.y-.05-1.25*v*v,boca.z-.1+.2*v);q.rotation.set(0,0,-v*4+j);q.scale.setScalar(.26*(1-.4*v));q.visible=on})}
 if(k=='abre'){W2.visible=true;W2.children.forEach((q,j)=>{const v=cl((a-.55-j*.1)/.6);q.visible=v>0;q.position.set(mix(boca.x+.35,(j-2)*.45,v),mix(boca.y,3.0-.04*(j-2)**2,v)+.03*Math.sin(t*9+j),mix(.95,.6,v));q.rotation.set(0,0,Math.sin(t*7+j)*.1);q.scale.set(.68*v+.1,(.8*v+.1)*(1+.12*env),1.4)});onda(boca.clone().addScaledVector(dir,.3),dir.clone().multiplyScalar(1.3),t,0xff7a30,5,.2,.75,.7,.8*(on?1:.3))}
 if(k=='vem'){W3.visible=a<2.0;W3.children.forEach((q,j)=>{const v=cl((a-.3-j*.09)/.5),z=cl((a-1.0)/.9);q.visible=v>0;q.position.set(mix(boca.x+.3,(j-1.5)*.5,v)*(1-.3*z),mix(boca.y,2.85,v)+z*.8,mix(1.1,.8,v)-z*14);q.rotation.z=Math.sin(t*9+j)*.12;q.scale.setScalar(.2+.75*v)});if(a<1.4)onda(boca.clone().addScaledVector(dir,.3),dir.clone().multiplyScalar(2.4).add(V(0,.5,-1)),t,0x9af0ff,7,.2,1.3,1.1,.8)}
 if(k=='demais')onda(V(-.62,1.65,.4),V(.0,.6,-9),t,0xbff4ff,8,.2,2.6,.45,.5);
 if(k=='nada'){W4.visible=true;W4.children.forEach((q,j)=>{const v=ss(.1+j*.05,.4+j*.05,a);q.position.set(boca.x+.28+.13*(j%2)+.03*Math.sin(t*31+j*2),boca.y+.42-j*.17+.02*Math.cos(t*37+j),.75+.05*j);q.rotation.set(0,-.3,Math.sin(j*4)*.7+Math.sin(t*33+j)*.05);q.scale.setScalar(.42*v+.001)})}
 /* radio */
 if(is('radio','tempo','fim')){RA.visible=true;const h=V(.42,1.38,.82).applyEuler(Z.rotation).add(Z.position);RA.position.copy(h);RA.rotation.set(0,-.2,Z.rotation.z-.08+.05*Math.sin(t*5));RA.scale.setScalar(k=='radio'?1.0*(pop(a-.05)||.01):.95);if(k=='radio'||k=='fim')onda(h.clone().add(V(.1,.6,0)),k=='fim'?V(.35,.7,-1.6):V(.35,1.6,-3.4),t,0x9aff9a,6,.06,.55,.9,k=='fim'?.45:.8)}
 /* Sol */
 if(sc=='sol'){const b=.55+.45*env,q=ss(1.0,1.5,a);SO.position.set(Math.sin(t*47)*.012,2.75,0);SO.scale.setScalar(.98+.05*env);sb.rotation.y=t*.12;sMo.scale.set(.36+.06*b,.1+.3*q*b,.2);sLi.scale.set(.24,.03+.09*q*b,.13);sLi.position.y=-.34-.2*q*b;TE.position.set(-.5+Math.sin(t*41)*.02*q,.98+Math.cos(t*37)*.015*q,.7);TE.rotation.set(0,.12,.08*Math.sin(t*5));if(q>0)onda(V(-.05,2.3,1.1),V(-.45,-1.2,1.3),t,0xfff0b0,7,.25,.8,1.0,.75*q);FOG.position.set(0,1.9,2);FOG.color.set(0xff9a40);FOG.intensity=5}
 /* patinho: no lago de Tita */
 if(is('corre')){duck.visible=true;duck.position.set(-1.35+.02*Math.sin(t),.42+.02*Math.sin(t*3),-3.6);duck.rotation.set(0,-.5,.05*Math.sin(t*2));duck.scale.setScalar(1.05)}
 if(Z.visible){const vz=sc=='ven'?(k=='pousou'?0:k=='abre'?ss(.5,1.4,a):1):0;skin.color.copy(pele).lerp(verde,vz*.8);nose.material.color.copy(nz0).lerp(verde,vz*.7);ckM.color.copy(ck0).lerp(verde,vz*.6);
  let x=E_[s.x||'flat'],p=P[s.p||'idle'];if(k=='volta'&&!on)x=E_.worry;if(k=='longe'&&u>.55)p=P.panic;if(k=='trancou'){if(a>1.2){p=P.bate;x=E_.angry}if(a>2.25){p=P.panic;x=E_.shock}}if(k=='vem'&&a>1.45){p=P.panic;x=E_.shock}if(k=='quase'&&a>1.6){p=P.panic;x=E_.shock}if(k=='radio'&&a>1.6)x=E_.angry;if(k=='tempo'&&u>.6)x=E_.angry;if(k=='fim'){if(a>1.1)x=E_.happy;if(a>4.2)p=P.radio}if(k=='nada'&&u>.5)x=E_.flat;
  const en=ss(0,.16,a);p=p.map((q,j)=>Array.isArray(q)?q.map((v,m)=>mix(P.idle[j][m],v,i==0?1:.35+.65*en)):q);if(k=='trancou'&&a>1.2&&a<2.25)p=p.map((q,j)=>j==1||j==3?[q[0],q[1],q[2]+.12*Math.sin(t*26+j)]:q);
  arms(p,t,is('fuga','vem'));AR.forEach(A=>{A.sh.position.x=A.s*.34});
  const b_=Math.sin(t*2.4)*.012;body.scale.set(1-b_*.5,1+b_,1);HD.position.y=1.72+b_*1.5+(talkZ?env*.03:0);
  const lk={fuga:[.7,.75],grita:[-.6,.35],volta:[.2,.3],oito:[.3,-.2],longe:[.9,1.3],rouca:[.2,-.5],pousou:[.8,.15],abre:[.2,.3],ogro:[0,-.3],cordas:[.6,.3],trancou:a<1.2?[.0,-.1]:[.4,.4],corre:[Math.sin(t*5)*.2,.1],vem:a>1.45?[.6,.4]:[.1,.4],demais:[.8,.5],quase:[.8,.7],mudo:[.2,.2],nada:[.2,-.1],ue:[Math.sin(a*2.2)*.8,.25],radio:a>1.0?[.4,-.5]:[-.6,.5],tempo:u<.5?[.4,-.5]:[0,.1],fim:a<1.1?[-.9,.5]:[0,.05]}[k]||[0,0];
  HD.rotation.set(-lk[1]*.2+(talkZ?Math.sin(t*6)*.025:0),lk[0]*.4+Math.sin(t*1.1)*.03,Math.sin(t*1.7)*.03);
  const solto=sc=='esp',cor=k=='corre'||(k=='vem'&&a>1.45);LG.forEach(l=>{const w=cor?Math.sin(t*13+(l.s>0?0:3.14)):0,b=solto?.1*Math.sin(t*2.1+l.s):0;l.b.position.set(l.s*(.21+(solto?.05:0)),.09+Math.max(0,w)*.22-(solto?.04:0),.07+w*.16+b);link(l.a,V(l.s*.18,.55,0),V(l.b.position.x,l.b.position.y+.07,l.b.position.z-.05),.145);l.b.rotation.x=solto?.35:-w*.4});
  const bl=(t*.37+.13)%1<.045||(t*.61+.4)%1<.03?.1:1;eyes.forEach(([g,q])=>{g.scale.y=x.e*(i==0&&a<.3?1:bl);g.scale.x=mix(1,x.e,.5);q.position.set(lk[0]*.045,cl(lk[1],-1,1)*.045,0)});brows.forEach((q,j)=>{const m=j?1:-1;q.position.y=.215+x.b+(talkZ?env*.012:0);q.rotation.z=Math.PI/2+m*x.r});
  const gr=(k=='mudo')?1.35:1;mouth(x.w*(talkZ?1-env*.18:1)*gr,k=='mudo'?-.01:x.s,talkZ?(.012+env*.12)*gr+(k=='mudo'?.07:0):x==E_.shock?.07:x==E_.happy?.05:0);cheek.forEach(q=>q.visible=false)}
 if(N.visible){nl.intensity=.4;N.position.y+=Math.sin(t*2.3)*.045;N.lookAt(cam.position.x*.6,cam.position.y,cam.position.z);N.rotation.z+=Math.sin(t*1.9)*.07+(k=='fim'&&a<1.2?.25*Math.sin(t*24):0);cyan.color.set(k=='fim'&&a<1.6?0xff4a5a:0x4df3ff);nb.forEach((q,j)=>{const v=talkN?.02+env*.075*(.5+.5*Math.sin(t*31+j*1.7)):.012;q.scale.set(.02,v,.012)});const q=(t*.43)%1<.04?.15:1;ne.forEach(m=>m.scale.y=.045*q)}else nl.intensity=0;nl.position.set(0,0,.5);
 R.render(S,cam);o.drawImage(R.domElement,0,0,W,H);
 const vg=o.createRadialGradient(W/2,H*.45,H*.3,W/2,H*.5,H*.72);vg.addColorStop(0,'rgba(5,3,25,0)');vg.addColorStop(1,'rgba(5,3,25,.34)');o.fillStyle=vg;o.fillRect(0,0,W,H);
 if(cover){txt(cover[0],W/2,300,`900 ${cover[2]||140}px Poppins`,'#fff',30);txt(cover[1],W/2,465,`900 ${cover[3]||150}px Poppins`,'#ffd23d',32);return}
 if(t<3.5)qbox(t,t<.3?mix(.92,1,ss(0,.3,t)):1-ss(3.3,3.5,t)*.999);
 const cnt=(x0,x1,d0=.2,d1=.9)=>Math.round(mix(x0,x1,ss(d0,d1,a)));
 if(k=='oito')pill('SOM: FALHA EM UNS 8 m',270,pop(a-1.3),'#ff3d5a',64);
 if(k=='rouca')pill('MARTE: VOZ BAIXINHA',270,pop(a-.4),'#c8502a',66);
 if(k=='cordas'){if(a<3.75){painel(270,pop(a-.25),'NA TERRA',.115,40,'#5cf2ff',t);painel(450,pop(a-.9),'EM VÊNUS',.062,48,'#ffb03d',t)}else pill('VOZ GROSSA, ZÉ MINI',270,pop(a-3.8),'#d8701a',66)}
 if(k=='corre')pill('TITÃ, LUA DE SATURNO',270,pop(a-.3),'#5a3ad0',62);
 if(k=='demais')pill('EM TITÃ, O SOM VAI LONGE',270,pop(a-.5),'#5a3ad0',56);
 if(k=='mudo')pill('SOM: ZERO',270,pop(a-.02),'#2a2f55',84);
 if(k=='nada')pill('SEM AR, SEM SOM',270,pop(a-.4),'#2a2f55',72);
 if(k=='radio')pill('RÁDIO NÃO PRECISA DE AR',270,pop(a-.4),'#1f9a48',56);
 if(k=='sol'&&a>1.6){pill('SE O SOM VIAJASSE NO ESPAÇO',190,pop(a-1.6),'#2a2f55',48);big('~'+cnt(0,100,2.6,4.2)+' dB',345,pop(a-2.4),'#ffd23d',128)}
 if(k=='fim'){if(a>1.0&&a<3.75)pill('SEGUE O ZÉ',270,pop(a-1.05)*(1+.03*Math.sin(t*7)),'#ff3d5a',78);if(a>=3.85)pill('CONTA NOS COMENTÁRIOS',270,pop(a-3.85),'#ff3d5a',54)}
 captions(i,t)};
window.shots=st;draw(0);window.ready=true;
