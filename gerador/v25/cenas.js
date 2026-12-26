/* V25: e se a Terra tivesse o dobro do tamanho */
Object.assign(P,{perna:[[-.72,.8,.1],[-.8,.5,.35],[.7,1.0,.25],[.74,1.5,.5],0,0],cai2:[[-.8,.95,0],[-1.0,.55,.2],[.8,.95,0],[1.0,.55,.2],0,0],costas:[[-.72,.9,-.1],[-.4,.72,-.3],[.6,.85,.2],[.45,.62,.5],0,0],ferro:[[-.68,1.05,.1],[-.66,1.55,.35],[.68,1.05,.1],[.66,1.55,.35],0,0],sent:[[-.6,.8,.2],[-.45,.6,.5],[.6,.8,.2],[.45,.6,.5],0,0]});
/* quintal */
const Qi=mk('qui');gnd(Qi,0x5fb548,.35,0,5);{const m=[M(0x3f9a4a,1),M(0x4fae52,1),M(0x2f8a58,1)];for(let i=0;i<7;i++)el(m[i%3],(i-3)*5.2,-1.4,-19-h2(i,4)*4,4.2,3.2+h2(i,2)*2,3,Qi).castShadow=false;
 const f=M(0xfff3e0,.7);for(let i=0;i<23;i++){const x=(i-11)*.55;const q=rb(f,.3,.95,.07,.03,x,.45,-5.2,Qi);const c=new T.Mesh(new T.ConeGeometry(.17,.2,4),f);c.rotation.y=.785;c.scale.z=.3;c.position.set(x,1.0,-5.2);Qi.add(c)}for(const y of[.28,.68])rb(f,13,.1,.05,.02,0,y,-5.27,Qi);
 const pa=M(0xffd9a0,.8),te=M(0xe0553a,.7);rb(pa,4.4,2.6,2.4,.06,-4.4,1.3,-9.5,Qi);const r=new T.Mesh(new T.CylinderGeometry(.05,2.05,1.5,4,1),te);r.rotation.y=.785;r.scale.set(1.75,1,1.05);r.position.set(-4.4,3.3,-9.5);r.castShadow=true;Qi.add(r);rb(M(0x3a86c8,.3),.8,.8,.1,.03,-3.4,1.6,-8.28,Qi);rb(whi,.94,.1,.14,.02,-3.4,1.18,-8.26,Qi);
 for(let i=0;i<40;i++){const x=(h2(i,1)-.5)*9,z=1-h2(i,2)*6;if(Math.abs(x)<1&&z>-1.5)continue;el([M(0xffe14d,.6),M(0xff7aa8,.6),whi][i%3],x,.1,z,.06,.05,.06,Qi);el(M(0x3f9a3a,.9),x,.04,z,.02,.07,.02,Qi)}}
/* mesa do almoco */
const ME=new T.Group();Qi.add(ME);{rb(M(0xc8783a,.6),1.5,.09,.9,.03,0,.98,0,ME);for(const x of[-.62,.62])for(const z of[-.34,.34])link(cy(wood,ME),V(x*1.08,0,z*1.1),V(x,.95,z),.05);const p=new T.Mesh(new T.CylinderGeometry(.3,.2,.05,32),whi);p.position.set(-.12,1.05,.12);ME.add(p);el(M(0x7a3a1c,.8),-.2,1.1,.14,.13,.08,.12,ME);el(whi,0,1.1,.12,.12,.07,.12,ME);el(M(0x4fb04a,.8),-.1,1.1,.27,.09,.05,.06,ME);el(M(0xff5a3a,.5),-.03,1.12,.02,.05,.05,.05,ME);const c=cy(M(0xff8a2a,.2),ME);link(c,V(.42,1.02,.1),V(.42,1.3,.1),.08);ME.position.set(1.75,0,-1.5);ME.rotation.y=-.25}
/* cadeira em pecas: k=0 inteira, k=1 quebrada */
const CA=new T.Group();S.add(CA);const cR=M(0xd8362f,.5),cP=[];{const ad=(w,h,d,A,B)=>{const q=rb(cR,w,h,d,.02,0,0,0,CA);cP.push([q,A,B])};
 ad(.95,.09,.8,[0,.58,0,0,0,0],[-.1,.12,-.1,.12,.2,.12]);
 for(const[x,z,b]of[[-.4,.33,[-.95,.06,.75,1.57,0,.9]],[.4,.33,[.72,1.62,.52,.2,0,-.25]],[-.4,-.33,[-1.05,.06,-.35,1.57,0,-.5]],[.4,-.33,[1.0,.07,.35,1.57,0,-1.0]]])ad(.09,.58,.09,[x,.29,z,0,0,0],b);
 for(const x of[-.4,.4])ad(.09,1.0,.09,[x,1.08,-.36,0,0,0],x<0?[-.75,.45,-.62,-.5,0,.5]:[.6,.4,-.75,-.7,0,-.5]);
 for(const y of[1.05,1.35])ad(.86,.17,.06,[0,y,-.36,0,0,0],y<1.2?[-.2,.35,-.75,-.8,.2,.2]:[1.25,.06,-.45,1.5,0,.6])}
const cadeira=(x,z,k,mao)=>{CA.visible=true;CA.position.set(x,0,z);cP.forEach(([q,A,B],i)=>{const p=A.map((v,j)=>mix(v,B[j],k));p[1]+=.55*Math.sin(k*3.14)*(h2(i,3)+.2);q.position.set(p[0],p[1],p[2]);q.rotation.set(p[3],p[4],p[5]);if(i==2)q.visible=k<.5||mao})};
const PCH=cP[2][0];
/* poeira do tombo */
const DUS=[...Array(18)].map(()=>{const q=new T.Sprite(new T.SpriteMaterial({map:glowT,color:0xe8dcc0,transparent:true,depthWrite:false,opacity:.5}));S.add(q);return q});
const poe=(a,x,z,s=1,y=.15)=>{if(a<0||a>1.6)return;DUS.forEach((q,j)=>{const g=j/18*6.283,r=(.35+1.5*(1-Math.exp(-a*3)))*s;q.visible=true;q.position.set(x+Math.cos(g)*r,y+.3*h2(j,1)*s+a*.2,z+Math.sin(g)*r*.6);q.scale.setScalar((.6+a*.8)*s);q.material.opacity=.6*Math.exp(-a*2.2)})};
/* balanca */
const BA=new T.Group();S.add(BA);rb(M(0x2fb8c8,.4),1.15,.14,.95,.05,0,.05,.12,BA);rb(whi,.5,.03,.2,.01,0,.13,.48,BA);
/* setas para baixo */
const SE=[0,1,2,3].map(i=>{const g=new T.Group();S.add(g);const m=bas(0xff4a5a);const c=new T.Mesh(new T.CylinderGeometry(.05,.05,.34,14),m);c.position.y=.28;g.add(c);const k=new T.Mesh(new T.ConeGeometry(.14,.22,18),m);k.rotation.x=Math.PI;g.add(k);return g});
/* arvore gigante */
const AV=new T.Group();S.add(AV);{const c=new T.Mesh(new T.CylinderGeometry(.24,.42,6.4,14),M(0x8a5430,.9));c.position.y=3.1;c.castShadow=true;AV.add(c);const g=[M(0x2f9a4c,.9),M(0x46b257,.9),M(0x25864a,.9)];for(let i=0;i<14;i++)el(g[i%3],(h2(i,1)-.5)*2.4,5.0+h2(i,2)*2.4,(h2(i,3)-.5)*1.8,.8+.35*h2(i,4),.7+.3*h2(i,5),.8,AV)}
const TO=new T.Group();S.add(TO);{const c=new T.Mesh(new T.CylinderGeometry(.42,.5,.4,14),M(0x8a5430,.9));c.position.y=.15;TO.add(c);for(let i=0;i<8;i++){const q=new T.Mesh(new T.ConeGeometry(.08,.3+.2*h2(i,1),5),M(0xe8c088,.9));q.position.set(Math.cos(i*.785)*.26,.42,Math.sin(i*.785)*.26);TO.add(q)}}
/* girafa: pernas finas que viram de elefante */
const GI=new T.Group();S.add(GI);const gA=M(0xffc244,.7),gB=M(0xa85a1c,.8),gC=M(0x8a8c9c,.8),GL=[];const GH=new T.Group();{el(gA,0,1.5,0,.72,.42,.4,GI);const nk=cy(gA,GI);link(nk,V(.5,1.65,0),V(.86,2.95,.05),.16);el(gA,.5,1.65,0,.27,.3,.26,GI);GI.add(GH);GH.position.set(.9,3.05,.08);el(gA,0,0,0,.2,.19,.18,GH);el(M(0xffe0a0,.7),.2,-.07,.04,.17,.11,.13,GH);for(const s of[-1,1]){link(cy(gB,GH),V(-.05,.15,s*.08),V(-.07,.36,s*.1),.022);el(gB,-.07,.37,s*.1,.045,null,null,GH);const e=el(gA,-.16,.1,s*.2,.12,.05,.05,GH);e.rotation.y=s*.6}
 el(ew,.09,.07,.14,.07,.08,.05,GH);el(pu,.1,.07,.185,.035,.045,.02,GH);el(dk,.32,-.04,.13,.02,.02,.02,GH);
 for(let i=0;i<16;i++){const x=(h2(i,1)-.5)*1.1,y=(h2(i,2)-.5)*.42,z=.39*Math.sqrt(Math.max(0,1-(x/.74)**2-(y/.44)**2));el(gB,x,1.5+y,z,.07+.04*h2(i,3),.06+.04*h2(i,4),.03,GI)}for(let i=0;i<5;i++)el(gB,.54+i*.075,1.95+i*.22,.17,.055,.075,.02,GI);
 link(cy(gA,GI),V(-.7,1.6,0),V(-.92,1.15,0),.03);el(gB,-.93,1.1,0,.06,.1,.06,GI);
 for(const x of[-.46,.42])for(const z of[-.2,.22]){const l=cy(gA,GI),e=cy(gC.clone(),GI),u=[-1,0,1].map(i=>el(whi,0,0,0,.05,.05,.03,GI));GL.push({x,z,l,e,u})}}
const girafa=k=>GL.forEach(g=>{const r=mix(.07,.25,k);link(g.l,V(g.x,mix(.05,.55,k),g.z),V(g.x,1.4,g.z),mix(.07,.2,k));g.e.visible=k>.05;link(g.e,V(g.x,0,g.z),V(g.x,.95,g.z),r);g.u.forEach((q,i)=>{q.visible=k>.5;q.position.set(g.x+(i-1)*.12,.05,g.z+r*.95)})});
/* oito Terras */
const T8=[...Array(8)].map(()=>{const q=pl(earT,S,{fog:false,emissive:0x203a60,emissiveIntensity:.3});return q});
/* calendario */
const CL=new T.Group();S.add(CL);{rb(whi,1.45,1.5,.08,.04,0,0,0,CL);plate('SEGUNDA','#e0324a',1.4,CL,0,.52,.05,512,150,84);plate('32|DIAS','#ffffff',1.1,CL,0,-.22,.05,400,380,160,'#1c1440');for(const x of[-.4,.4]){const r=new T.Mesh(new T.TorusGeometry(.09,.025,8,20),met);r.position.set(x,.78,0);r.rotation.y=1.2;CL.add(r)}}
/* vulcoes no quintal */
const VU=[[-3.4,-11,3.6,2.3],[3.2,-10.5,4.2,2.5],[-.3,-15,5.6,3.4],[6.8,-15,4.6,3],[-7.4,-15,4.6,3]].map(q=>vul(S,...q,0x6a3a34));
/* halter */
const HL=new T.Group();S.add(HL);{link(cy(met,HL),V(-1.25,0,0),V(1.25,0,0),.035);for(const s of[-1,1])for(const[x,r]of[[.98,.4],[1.1,.33]]){const c=cy(r>.35?M(0xff4a5a,.4):M(0x2a5ad8,.4),HL);link(c,V(s*(x-.045),0,0),V(s*(x+.045),0,0),r)}}
const TE_=new T.Mesh(new T.TorusGeometry(.62,.045,10,40),M(0xff3d5a,.7));HD.add(TE_);TE_.position.y=.3;TE_.rotation.x=Math.PI/2-.1;TE_.scale.setScalar(.92);
/* planetas da comparacao */
const suT=ptex((x,y,z)=>{const n=fb(x*2.1+11,y*2.1+4,z*2.1+2,6),c=fb(x*3+2,y*7,z*3+5,5);let k=n>.5?lm([240,150,90],[250,205,120],(n-.5)*7):lm([60,30,140],[130,80,220],(n-.3)*5);return lm(k,[255,240,250],(c-.52)*5)},1024,512);
const SU=pl(suT,S,{fog:false,emissive:0x402050,emissiveIntensity:.25}),NE=pl(nT,S,{fog:false}),SF=new T.Group();S.add(SF);const SFf=face(SF,1,0x2a1040);
/* Marte */
const Ma=mk('mar');gnd(Ma,0xc8562a,.8,8,17);rocks(Ma,0x8a3a1c,14,33);mts(Ma,[0xb04a24,0x963c1c],9,12,4);
const MA_=new T.Group();S.add(MA_);{rb(M(0x8a5ae0,.5),.62,.46,.24,.05,0,0,0,MA_);for(const x of[-.17,.17])rb(yel,.05,.47,.25,.01,x,0,0,MA_);const h=new T.Mesh(new T.TorusGeometry(.1,.022,8,20,Math.PI),dk);h.position.y=.23;MA_.add(h)}
/* planeta do ET e o ET */
const Et=mk('et');gnd(Et,0x7a4ac0,1.0,6,41);rocks(Et,0x4a2a8a,16,63);mts(Et,[0x5a34a8,0xe07a5a],9,52,4.5);
const AL=new T.Group();S.add(AL);{const g=M(0x7ae04a,.5),g2=M(0x4fb83a,.6);el(g,0,.42,0,.4,.42,.34,AL);el(M(0xd8ffb0,.6),0,.36,.2,.25,.27,.17,AL);el(g,0,1.0,0,.52,.42,.4,AL);el(ew,0,1.08,.28,.24,.25,.17,AL);AL.userData.p=el(pu,0,1.08,.44,.1,.12,.03,AL);el(hi,.04,1.14,.465,.03,.03,.015,AL);const m=new T.Mesh(new T.TorusGeometry(.11,.022,8,20,Math.PI),bas(0x1a3a10));m.position.set(0,.74,.36);AL.add(m);for(const s of[-1,0,1]){link(cy(g2,AL),V(s*.22,1.32,0),V(s*.34,1.66-.05*s*s,0),.028);el(M(0xff7ad0,.4,{emissive:0xff3aa0,emissiveIntensity:.4}),s*.34,1.68-.05*s*s,0,.07,null,null,AL)}for(const s of[-1,1]){el(g2,s*.2,.06,.1,.17,.09,.22,AL)}AL.userData.a=[-1,1].map(s=>({s,a:cy(g,AL),h:el(g2,0,0,0,.09,null,null,AL)}))}
mk('esp');
const EST=[0,1,2,3,4].map(i=>{const s=new T.Shape();for(let j=0;j<10;j++){const a=j*.6283+1.5708,r=j%2?.045:.11;s[j?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}const q=new T.Mesh(new T.ShapeGeometry(s),bas(0xffd23d,{side:2}));S.add(q);return q});
const FL9=whi.clone();
const CF={qui:[0x2f9be8,0xc8f0ff,0,0,0,0xfff0cc,3.5,-4,7,6,0xe8f6ff,0x6a9a50,1.15,.42],lava:[0x3a1030,0xff7a3a,0,.3,0,0xffb070,3.0,-4,6,6,0xffb090,0x8a3a20,1.0,.35],esp:[0x070326,0x2a1060,1,.9,0,0xfff2dc,3.3,-4,5,7,0xd0c8ff,0x3a2a8a,1.05,.42],mar:[0xb86a3a,0xffd0a0,0,0,0,0xffe8c8,3.3,-4,7,6,0xffd8b8,0x9a4a28,1.1,.4],et:[0x180a4a,0xe86a9a,.8,.8,0,0xffe0f0,3.2,-4,6,6,0xf0c0ff,0x5a2a9a,1.1,.42]};
const DEF={
abre:{s:'qui',c:[.12,1.75,5.9,.08,1.42,0],d:[.15,1.65,5.2,.1,1.4,0],p:'perna',x:'shock',nN:1},
peso:{s:'qui',c:[.12,1.75,5.7,.02,1.5,0],d:[.05,2.0,6.9,0,1.55,0],p:'perna',x:'worry',N:[-.56,2.62,.4,.5]},
balanca:{s:'qui',c:[-.3,2.0,7.6,0,1.75,0],d:[.1,1.85,6.6,0,1.75,0],p:'cheeks',x:'shock',nN:1},
escolha:{s:'qui',c:[.1,1.85,6.6,0,1.6,0],d:[0,1.8,5.8,0,1.62,0],p:'shrug',x:'worry',nN:1},
marte:{s:'mar',c:[-.2,1.9,7.4,.1,1.75,0],d:[.2,1.8,6.8,.1,1.75,0],p:'fall',x:'happy',N:[-.35,1.95,1.6,.95]},
porque:{s:'qui',c:[.2,2.4,5.6,0,1.5,0],d:[0,2.6,4.9,0,1.55,0],p:'cai2',x:'angry',nN:1},
oito:{s:'esp',c:[-.1,2.1,8.6,0,2.0,0],d:[.1,2.0,8.0,0,2.0,0],p:'cai2',x:'worry',N:[-.92,3.1,.4,.5]},
barulho:{s:'qui',c:[.1,1.9,6.6,.05,1.65,0],d:[0,1.85,6.0,.05,1.65,0],p:'cai2',x:'shock',nN:1},
arvore:{s:'qui',c:[-.4,2.0,9.6,0,2.0,0],d:[.1,1.95,9.0,0,1.95,0],p:'panic',x:'shock',N:[-1.0,1.25,1.0,.5]},
girafa:{s:'qui',c:[-.3,2.0,8.4,.15,1.95,0],d:[.2,1.95,7.8,.15,1.9,0],p:'shrug',x:'happy',N:[-.78,3.2,.4,.5]},
dia:{s:'esp',c:[.1,2.1,8.6,0,2.0,0],d:[-.1,2.0,8.0,0,2.0,0],p:'cai2',x:'worry',N:[-.9,2.75,.4,.5]},
segunda:{s:'qui',c:[-.2,2.0,8.0,.1,1.75,0],d:[.15,1.9,7.2,.1,1.75,0],p:'panic',x:'shock',nN:1},
foguete:{s:'qui',c:[-.2,1.9,8.8,0,1.95,0],d:[.1,1.8,8.4,0,1.95,0],p:'hips',x:'happy',N:[-1.0,2.6,.7,.55]},
voltei:{s:'qui',c:[.15,1.8,6.6,.1,1.5,0],d:[.1,1.75,6.2,.1,1.5,0],p:'sent',x:'flat',nN:1},
vulcoes:{s:'qui',c:[-.1,2.1,8.4,0,2.0,0],d:[.1,1.9,7.6,0,1.95,0],p:'panic',x:'shock',N:[-.95,2.75,.6,.55]},
costas:{s:'qui',c:[.1,1.8,6.2,0,1.5,0],d:[0,1.75,5.6,0,1.5,0],p:'costas',x:'worry',nN:1},
forte:{s:'qui',c:[-.3,2.0,8.4,0,1.7,0],d:[.3,1.9,7.6,0,1.7,0],p:'ferro',x:'angry',N:[-.86,2.85,.4,.5]},
super:{s:'esp',c:[-.15,2.1,8.8,0,2.0,0],d:[.15,2.0,8.2,0,2.0,0],p:'idle',x:'happy',N:[-.98,1.75,.9,.5]},
et:{s:'et',c:[.2,1.9,8.0,0,1.7,0],d:[-.1,1.8,7.2,0,1.65,0],p:'cheeks',x:'shock',nN:1},
fim:{s:'qui',c:[.0,1.85,6.6,.02,1.65,0],d:[.12,1.75,5.9,.08,1.42,0],p:'sent',x:'happy',nN:1}};
const SH=L.map(l=>({k:l.k,...DEF[l.k]}));
const st=L.map((l,i)=>i?l.t-.12:0);st.push(D.frames/D.fps);
/* FRAME */
window.draw=(f,cover)=>{const t=f/D.fps;let i=0;while(i<SH.length-1&&t>=st[i+1])i++;const s=SH[i],a=t-st[i],du=st[i+1]-st[i];
 const u=cl(a/du),k=s.k,sc=s.s,env=(D.env[f]||0)*.6+(D.env[f+1]||0)*.4,e=u*(1.6-.6*u),is=(...l)=>l.includes(k);
 for(const n in sets)sets[n].visible=n==sc;const wz=L[i].w!='n',on=t>=L[i].t-.03&&t<L[i].t+L[i].d,talkZ=wz&&on,talkN=!wz&&on;
 const tq=a-1.18; /* fim: a cadeira quebra */ const tT=a-du*.42; /* arvore bate no chao */
 const cp=s.c.map((v,j)=>mix(v,s.d[j],k=='fim'?ss(1.06,1.5,a):e)),po=V(cp[0],cp[1],cp[2]),lo=V(cp[3],cp[4],cp[5]);if(cover){po.y+=.35;lo.y+=.5;po.z+=1.1}po.sub(lo).multiplyScalar(1.08).add(lo);po.lerp(lo,.12*Math.exp(-a*7)*(i?1:0));
 let sk={abre:.01+.07*Math.exp(-a*4),foguete:.02,voltei:.1*Math.exp(-a*5),vulcoes:.03,costas:.012}[k]||0;if(k=='fim'&&tq>0)sk=.09*Math.exp(-tq*5);if(k=='arvore'&&tT>0)sk=.12*Math.exp(-tT*4);if(k=='barulho')sk=.012;
 po.x+=Math.sin(t*61)*sk+Math.sin(t*.9)*.03;po.y+=Math.cos(t*53)*sk+Math.sin(t*.7)*.02;cam.position.copy(po);cam.up.set(0,1,0);cam.lookAt(lo);cam.updateMatrixWorld();sky.position.copy(cam.position);
 const lava=is('vulcoes','costas'),lk_=k=='vulcoes'?ss(0,.5,u):1,c=lava?CF.qui.map((v,j)=>[0,1,5,10,11].includes(j)?cc(v,CF.lava[j],lk_):mix(v,CF.lava[j],lk_)):CF[sc];U.a.value.set(c[0]);U.b.value.set(c[1]);U.s.value=c[2];U.n.value=c[3];U.t.value=t;U.be.value=0;key.color.set(c[5]);key.intensity=c[6];key.position.set(c[7],c[8],c[9]);key.target.position.set(0,1,0);hemi.color.set(c[10]);hemi.groundColor.set(c[11]);hemi.intensity=c[12];S.environmentIntensity=c[13];S.fog=null;rim.color.set(0xa8c0ff);rim.intensity=1.5;lamp.intensity=.3;
 for(const q of[...FL_,...FM,...DUS,...EST,...T8,...SE,...VU,duck,EA,AT,FO,CA,BA,AV,TO,GI,CL,HL,SU,NE,SF,MA_,AL,TE_])q.visible=false;FOG.intensity=0;scf.visible=false;
 FM.forEach(q=>q.material.color.set(lava?0x3a2024:0xb8b4b0));ME.visible=!is('vulcoes','costas','foguete','girafa','arvore','barulho','segunda','forte');
 /* nina e ze */
 Z.visible=k!='super';N.visible=!s.nN&&!cover;if(N.visible){N.position.set(...s.N.slice(0,3));N.scale.setScalar(s.N[3])}
 const pes=!is('marte','et');let sx=pes?1.07:1,sy=pes?.93:1,zs=1;Z.position.set(0,0,0);Z.rotation.set(0,0,0);let sit=is('abre','peso','voltei')||(k=='fim'&&tq>.12),seat=k=='fim'&&!sit,walk=0,kick_=0;
 if(sit){Z.position.y=-.3;const q=k=='fim'?tq-.12:a;if(k!='peso'){sy*=1-.16*Math.exp(-q*7)*Math.cos(q*22);sx*=1+.1*Math.exp(-q*7)*Math.cos(q*22)}}
 if(seat){Z.position.y=.31;if(tq>0)Z.position.y=mix(.31,-.3,(tq/.12)**2)}
 if(k=='balanca'){Z.position.y=.13;sy*=1-.05*ss(.1,.9,a)}
 if(k=='marte'){const j=(a*.62)%1;zs=.62;Z.position.set(.78,.1+1.5*4*j*(1-j),-1.3);kick_=1}
 if(is('oito','dia')){zs=.42}
 if(k=='arvore')Z.position.set(-.35,0,.6);
 if(k=='girafa')Z.position.set(-.8,0,.5),zs=.85;
 if(k=='segunda')Z.position.x=-.45;
 if(k=='foguete'){const q=a/du,h=q<.55?ss(.12,.5,q)*.95:.95*(1-((q-.55)/.36)**2);Z.position.y=Math.max(0,h);kick_=h>.05?1:0;zs=.85}
 if(k=='voltei')Z.position.x=-.3;
 if(k=='costas')Z.rotation.x=.2+.03*Math.sin(t*3);
 if(k=='forte'){walk=1;sy=1;sx=1.08}
 if(k=='vulcoes')zs=.85;
 if(k=='et'){Z.position.set(-.85,0,.2);zs=.8;Z.rotation.y=.35}
 if(k=='abre'||k=='peso'||k=='fim')Z.position.x=.0;
 Z.scale.set(zs*sx,zs*sy,zs*sx);
 /* globo com o Ze em cima */
 if(k=='oito'){const g=ss(.18,.42,u),R0=mix(.6,1.12,g);terra(0,1.42,-.6,R0,t*.35+2);const j=ss(.02,.12,u)*(1-ss(.18,.42,u));T8.forEach((q,n)=>{const w=n*.7854+t*.5,r=mix(.1,1.3,ss(.0,.14,u))*(1-ss(.2,.42,u));q.visible=u<.42;q.position.set(Math.cos(w)*r,1.42+Math.sin(w)*r,.3);q.scale.setScalar(.36*Math.min(1,.2+j*1.2)+.001);q.rotation.set(.3,t+n,0)});Z.position.set(0,1.42+R0-.04,-.6+.1);if(u>.6)SE.forEach((q,n)=>{q.visible=true;q.position.set([-.78,-.45,.45,.78][n],2.85-.32*((t*1.6+n*.13)%1),.3)})}
 if(k=='dia'){const w=ss(.25,.62,u);const rot=a<du*.25?a*5:du*1.25+(a-du*.25)*mix(4,.35,w);terra(0,1.3,-.6,1.06,rot,.3);Z.position.set(0,2.32,-.5)}
 let x=E_[s.x],p=P[s.p];
 if(k=='abre'&&a>1.35)x=E_.angry;if(k=='escolha'&&a>1.95){x=E_.happy;p=P.point}if(k=='balanca'&&a>1.4)x=E_.worry;
 if(k=='dia'){x=u>.55?E_.sleep:E_.worry}if(k=='segunda'&&a>1.75){x=E_.smug;p=P.point}if(k=='foguete'&&a/du>.55){x=E_.shock;p=P.fall}if(k=='fim'){if(tq>0){x=E_.shock;p=P.perna}if(a>1.95)x=E_.happy;if(a>du-1.35)p=P.you}
 if(k=='costas'&&a>1.3){p=P.shrug;x=E_.shock}if(k=='arvore'&&tT>.5)x=E_.worry;
 const en=ss(0,.16,a);p=p.map((q,j)=>Array.isArray(q)?q.map((v,m)=>mix(P.idle[j][m],v,i==0?1:.35+.65*en)):q);
 arms(p,t,is('abre','foguete','vulcoes','forte'));AR.forEach(A=>{const m=k=='forte'?1.45:1;A.e.scale.setScalar(.12*m);A.sh.scale.setScalar(.135*(m>1?1.3:1))});
 if(Z.visible){const b_=Math.sin(t*2.4)*.012;body.scale.set(1-b_*.5,1+b_,1);HD.position.y=1.72+b_*1.5+(talkZ?env*.03:0);if(walk)Z.position.y+=.05*Math.abs(Math.sin(t*6));
  const lk={abre:a<1.35?[.6,.2]:[0,.05],peso:[-.6,.6],balanca:[0,-.8],escolha:[0,.05],marte:[-.2,.1],porque:[0,.8],oito:[Math.sin(t*3)*.3,-.5],barulho:[.9,.6],arvore:tT<0?[.7,.8]:[0,-.1],girafa:[.8,.7],dia:[0,-.1],segunda:a<1.75?[.7,.4]:[.4,.8],foguete:[0,.3],voltei:[0,.05],vulcoes:[Math.sin(t*4)*.9,.3],costas:[0,.05],forte:[0,.3],et:[.8,.0],fim:a<1.18?[0,.05]:a<1.95?[.6,.2]:[0,.05]}[k]||[0,0];
  HD.rotation.set(-lk[1]*.2+(talkZ?Math.sin(t*6)*.025:0),lk[0]*.4+Math.sin(t*1.1)*.03,Math.sin(t*1.7)*.03);
  LG.forEach(l=>{const w=walk?Math.sin(t*6+(l.s>0?0:3.14)):0,b=kick_?.22*Math.sin(t*9+l.s*1.6):0;l.b.position.set(l.s*.21,.09+Math.max(0,w)*.2,.07+w*.2+b);l.b.rotation.x=0;if(sit){l.b.position.set(l.s*.34,.47,.72);l.b.rotation.x=-.7}if(seat){l.b.position.set(l.s*.24,-.1+.05*Math.sin(t*5+l.s),.55)}link(l.a,V(l.s*.18,.55,0),V(l.b.position.x,l.b.position.y+.07,l.b.position.z-.05),.145)});
  const bl=(t*.37+.13)%1<.045||(t*.61+.4)%1<.03?.1:1;eyes.forEach(([g,q])=>{g.scale.y=x.e*(i==0&&a<.3?1:bl);g.scale.x=mix(1,x.e,.5);q.position.set(lk[0]*.045,cl(lk[1],-1,1)*.045,0)});brows.forEach((q,j)=>{const m=j?1:-1;q.position.y=.215+x.b+(talkZ?env*.012:0);q.rotation.z=Math.PI/2+m*x.r});
  mouth(x.w*(talkZ?1-env*.18:1),x.s,talkZ?.012+env*.12:x==E_.shock?.07:x==E_.happy?.05:0);cheek.forEach(q=>q.visible=false)}
 /* objetos */
 Z.updateMatrixWorld(true);const hR=Z.localToWorld(AR[1].h.position.clone());
 if(is('abre','peso')||k=='fim'){const kk=k=='fim'?ss(0,.16,tq):1;cadeira(0,0,kk,true);if(kk>=1&&!(k=='fim'&&a>du-1.35)){CA.updateMatrixWorld();PCH.position.copy(CA.worldToLocal(hR.clone().add(V(.03,.22,.06))));PCH.rotation.set(.1,0,-.22+.12*Math.sin(t*11)*(a<1.35?1:.3))}else if(kk>=1)PCH.position.set(.95,.07,.8);if(k!='peso')poe(k=='fim'?tq-.1:a+.12,0,.1,1)}
 if(k=='balanca')BA.visible=true;
 if(k=='marte'){MA_.visible=true;MA_.position.set(-.35,1.28+.05*Math.sin(t*2.3+1),1.55);MA_.rotation.z=.08*Math.sin(t*3)}
 if(is('porque')){SE.forEach((q,n)=>{q.visible=true;q.position.set([-1.0,-.72,.72,1.0][n],1.95-.7*((t*1.3+n*.27)%1),.3)})}
 if(k=='barulho'){AV.visible=true;AV.position.set(2.3,0,-3.2);AV.rotation.z=.03*Math.sin(t*23)+.10*u*u}
 if(k=='arvore'){AV.visible=TO.visible=true;TO.position.set(2.3,0,-3.2);const q=cl(a/(du*.42));AV.position.set(2.3,.35*q,-3.2);AV.rotation.z=.1+1.42*q**3+(tT>0?-.07*Math.abs(Math.sin(tT*12))*Math.exp(-tT*4):0);poe(tT,-2.2,-2.6,1.9,.4)}
 if(k=='girafa'){GI.visible=AV.visible=true;AV.position.set(3.2,.5,-4.4);AV.rotation.z=1.52;const q=ss(.42,.66,u);girafa(q);GI.position.set(.2,.02*Math.abs(Math.sin(t*(q>0&&q<1?30:3))),-.9);GI.rotation.set(0,.12,q<.4?.05*Math.sin(t*9)*(1-q):0);GH.rotation.z=-.1+.08*Math.sin(t*2.4);duck.visible=true;duck.position.set(1.62,1.0,-3.9);duck.rotation.set(0,-.4,0);duck.scale.setScalar(.95)}
 if(k=='segunda'){CL.visible=true;const q=pop(a-.1);CL.position.set(.75,2.35,-.5);CL.scale.setScalar(.92*q+.001);CL.rotation.set(0,-.18,.05*Math.sin(t*3));if(a>1.75){FO.visible=true;FO.rotation.set(0,0,0);FO.scale.setScalar(.8);const w=ss(1.75,2.25,a);CL.position.x=mix(.75,3.2,w);FO.position.set(mix(3,.75,w),1.15,-.4)}}
 if(k=='foguete'){FO.visible=true;FO.scale.setScalar(1.05);FO.rotation.set(0,0,0);FO.position.set(0,Z.position.y+1.65,-.72);const fk=a/du<.55?1:.25*(.5+.5*Math.sin(t*40));FL_.forEach(q=>q.material.blending=T.NormalBlending);fogo(0,60,0,Z.position.y+.62,-.6,1.5,-1.5,t,fk);FL_.forEach((q,j)=>{if(j<60)q.scale.y*=-1});poe((a*.9)%1.2,0,-.7,1.1,.1);FOG.color.set(0xffa040);FOG.position.set(0,.4,.6);FOG.distance=7;FOG.intensity=8*fk}
 if(k=='voltei'){FO.visible=true;FO.scale.setScalar(.95);FO.position.set(.95,.62,-.7);FO.rotation.set(.15,0,Math.PI-.3);fumo(.9,1.55,-.7,t,.55,1);poe(a,.2,0,1.3);EST.forEach((q,j)=>{q.visible=true;const w=t*4+j*1.2566;q.position.set(-.3+Math.cos(w)*.62,2.15+.06*Math.sin(w*2),Math.sin(w)*.5);q.scale.setScalar(1.3)})}
 if(lava){FL_.forEach(q=>q.material.blending=T.AdditiveBlending);VU.forEach((g,j)=>{const w=k=='costas'?1:ss(.02+j*.1,.22+j*.1,u);g.visible=w>0;g.position.y=mix(-g.userData.h-.3,-.1,w);if(w>.8&&j<3)fogo(j*30,30,g.position.x,g.position.y+g.userData.h,g.position.z+.2,1.0,2.1,t*1.1+j*.3,(w-.8)*7)});FOG.color.set(0xff6a30);FOG.position.set(1.5,3,-2.5);FOG.distance=12;FOG.intensity=14*lk_}
 if(k=='forte'){HL.visible=TE_.visible=true;HL.position.set(0,hR.y,hR.z+.12);HL.rotation.z=.03*Math.sin(t*6)}
 if(k=='super'){const q=ss(0,.14,u),q2=ss(.1,.24,u),q3=ss(.3,.42,u);terra(-.72,3.2,-.4,.3*q+.001,t*.4+2);SU.visible=SF.visible=true;SU.position.set(.45,2.72,-.4);SU.scale.setScalar(.6*q2+.001);SU.rotation.y=t*.3;SF.position.copy(SU.position);SF.scale.setScalar(.6*q2+.001);SF.rotation.y=-.12+.1*Math.sin(t*2);NE.visible=true;NE.position.set(.1,.72,-.8);NE.scale.setScalar(1.17*q3+.001);NE.rotation.y=t*.15}
 if(k=='et'){AL.visible=FO.visible=true;const h=Math.abs(Math.sin(t*5))*.1;AL.position.set(.62,h,.1);AL.scale.setScalar(1.05);AL.rotation.y=-.2;AL.userData.p.position.x=-.07;AL.userData.a.forEach(q=>{const b=V(q.s*.68,.85+.2*Math.sin(t*9+q.s),.15);link(q.a,V(q.s*.33,.5,0),b,.055);q.h.position.copy(b)});FO.scale.setScalar(1.35);FO.position.set(-.1,1.55,-4);FO.rotation.set(0,0,-.4);fumo(.6,2.9,-4,t,.45,1.2)}
 if(N.visible){nl.intensity=.4;N.position.y+=Math.sin(t*2.3)*.045;N.lookAt(cam.position.x*.6,cam.position.y,cam.position.z);N.rotation.z+=Math.sin(t*1.9)*.07;nb.forEach((q,j)=>{const v=talkN?.02+env*.075*(.5+.5*Math.sin(t*31+j*1.7)):.012;q.scale.set(.02,v,.012)});const q=(t*.43)%1<.04?.15:1;ne.forEach(m=>m.scale.y=.045*q)}else nl.intensity=0;nl.position.set(0,0,.5);
 R.render(S,cam);o.drawImage(R.domElement,0,0,W,H);
 const vg=o.createRadialGradient(W/2,H*.45,H*.3,W/2,H*.5,H*.72);vg.addColorStop(0,'rgba(5,3,25,0)');vg.addColorStop(1,'rgba(5,3,25,.25)');o.fillStyle=vg;o.fillRect(0,0,W,H);
 if(cover){txt(cover[0],W/2,270,`900 ${cover[2]||140}px Poppins`,'#fff',30);txt(cover[1],W/2,440,`900 ${cover[3]||150}px Poppins`,'#ffd23d',32);return}
 if(t<3.6)qbox(t,t<.3?mix(.92,1,ss(0,.3,t)):1-ss(3.4,3.6,t)*.999);
 const sub=(s,y=395)=>txt(s,W/2,y,'800 50px Poppins','#fff',14),nf=v=>Math.round(v).toLocaleString('pt-BR');
 if(k=='peso'&&t>3.7){big('PESO: 2x',300,pop(t-3.7),'#ffd23d',150)}
 if(k=='balanca'){if(a<1.5){big(`${nf(mix(70,140,ss(.15,.9,a)))} kg`,310,pop(a-.05),'#ffd23d',180);sub('HOJE',410)}else{big('70 kg',310,pop(a-1.5),'#5cf2ff',180);sub('ONTEM',410)}}
 if(k=='escolha')opc('PESAR 2x','MARTE',pop(a-.15),a>1.95?0:-1,'#2a8a3a','#d8501a');
 if(k=='marte'){if(a<1.15)opc('PESAR 2x','MARTE',1,a>.2?1:-1,'#2a8a3a','#d8501a');else{big('26 kg',310,pop(a-1.15),'#ffd23d',170);sub('QUEM TINHA 70 kg NA TERRA',410)}}
 if(k=='oito'){if(u<.55){big('8 TERRAS',300,pop(a-.6),'#ffd23d',150);sub('DENTRO DA NOVA')}else pill('PUXÃO: 2x',270,pop(a-du*.6),'#ff3d5a',90)}
 if(k=='arvore'&&tT>.1)pill('GRANDE DEMAIS',270,pop(tT-.1),'#2a8a3a',76);
 if(k=='dia'){const v=1+31*ss(.3,.75,u);big(`${nf(v)} ${v<1.5?'dia':'dias'}`,300,pop(a-.6),'#ffd23d',160);sub('PRA DAR UMA VOLTA SÓ')}
 if(k=='foguete')pill('VELOCIDADE PRA FUGIR: 2x',270,pop(a-.7),'#2a5ad8',58);
 if(k=='vulcoes')pill('PODERIA ACONTECER',270,pop(a-1.2),'#d8421a',64);
 if(k=='forte'){big('3x',310,pop(a-1.3),'#ffd23d',200);if(a>1.3)sub('SÓ COM MUITO TREINO',410)}
 if(k=='super'){if(u<.62){lab('TERRA',-.72,3.62,-.4,pop(a-.3),'#fff',0);if(u>.12)lab('ESTE AQUI!',.5,3.47,-.4,pop(a-du*.14),'#ffd23d',0);if(u>.36)lab('NETUNO',.15,1.55,.3,pop(a-du*.38),'#fff',0)}else pill('NENHUM NO SISTEMA SOLAR',235,pop(a-du*.62),'#8a3ad0',58)}
 if(k=='fim'){const m=du-1.35;if(a>1.6&&a<m)pill('SEGUE O ZÉ',270,pop(a-1.6)*(1+.03*Math.sin(t*7)),'#ff3d5a',78);if(a>=m)opc('PESAR 2x','MARTE',pop(a-m),a<m+.65?0:-1,'#2a8a3a','#d8501a')}
 captions(i,t)};
window.shots=st;draw(0);window.ready=true;
