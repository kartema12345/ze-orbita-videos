/* V13: e se voce saisse da nave sem traje */
Object.assign(P,{nada:[[-.74,1.12,.12],[-1.02,1.42,.2],[.74,1.12,.12],[1.02,1.42,.2],0,0],boca:[[-.6,.95,.34],[-.2,1.3,.62],[.6,.95,.34],[.2,1.3,.62],0,0],sol_:[[-.62,1.35,-.1],[-.4,1.66,-.3],[.62,1.35,-.1],[.4,1.66,-.3],0,0],aperto:[[-.5,.78,.28],[-.1,.6,.5],[.5,.78,.28],[.1,.6,.5],0,0],conta:[[-.6,.8,.2],[-.45,1.05,.6],[.66,1.0,.2],[.75,1.42,.45],0,1]});
const bas=(c,o={})=>new T.MeshBasicMaterial({color:c,toneMapped:false,...o}),poly=q=>{q.computeVertexNormals();return q};
const redM=M(0xf0324a,.4),whi=M(0xf6f7ff,.4),dk=M(0x2b2f42,.5),yel=M(0xffc81f,.5),pink=M(0xff9fc0,.7),met=M(0xb9c2d6,.32,{metalness:.55}),met2=M(0x7f8bab,.4,{metalness:.4});
/* pijama: tecido de luas, sem capacete nem mochila */
const pj=canv(512,512,g=>{g.fillStyle='#58c6bd';g.fillRect(0,0,512,512);for(let i=0;i<26;i++){const x=(i%5)*102+((i/5|0)%2)*51+26,y=(i/5|0)*102+50;g.fillStyle='#fff3b0';if(i%2){g.beginPath();g.arc(x,y,20,0,7);g.fill();g.fillStyle='#58c6bd';g.beginPath();g.arc(x+10,y-6,17,0,7);g.fill()}else{g.beginPath();for(let k=0;k<10;k++){const r=k%2?9:21,a=k*Math.PI/5-1.57;g.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r)}g.fill()}}});pj.repeat.set(1.6,1);
suit.color.set(0xffffff);suit.map=pj;suit.roughness=.85;navy.color.set(0x2f7f8a);HG.visible=false;HD.children.forEach(q=>{if(q.material===hair&&q.position.y>.28)q.visible=false});
body.children.slice(3).forEach(q=>q.visible=false);{const c=M(0x2f7f8a,.8);for(let i=0;i<3;i++)el(M(0xfff3b0,.4),0,1.02-i*.15,.335+i*.026,.03,.03,.02,body);for(const s of[-1,1])el(c,s*.13,1.17,.27,.13,.045,.06,body).rotation.z=-s*.4}
const nk=cy(skin,Z);nk.scale.set(.14,.22,.14);nk.position.y=1.24;
AR.forEach(A=>{for(const q of[A.h,A.f,A.ft,A.th])q.material=skin});
const pant=[];LG.forEach(l=>{l.b.material=pink;l.b.scale.set(.18,.15,.27);for(const s of[-1,1]){const e=el(pink,s*.32,1.25,-.1,.2,.75,.12,l.b);e.rotation.z=-s*.2}for(const s of[-1,1])el(pu,s*.35,.45,.8,.12,.14,.08,l.b);el(M(0xff5a8a,.5),0,.15,1.0,.14,.12,.08,l.b)});
/* touca de dormir */
const TC=new T.Group();HD.add(TC);{const c=M(0x7a5cff,.85);const pts=[];let p=V(0,.28,0);const cone=new T.Mesh(new T.ConeGeometry(.4,.62,28,1),c);cone.position.set(.06,.56,-.04);cone.rotation.set(-.15,0,-.22);cone.castShadow=true;TC.add(cone);const r=new T.Mesh(new T.TorusGeometry(.385,.075,12,36),whi);r.rotation.x=Math.PI/2-.12;r.position.set(0,.29,-.02);r.castShadow=true;TC.add(r);TC.userData.p=el(whi,.22,.86,-.1,.095,.095,.095,TC)}
const red0=new T.Color(0xc17a49);
TC.position.set(0,.05,-.07);TC.rotation.x=-.2;
/* terra */
const land=(x,y,z)=>fb(x*1.7+4,y*1.7+2,z*1.7+6);
const eaT=ptex((x,y,z)=>{const n=land(x,y,z);let k=n>.5?lm([58,150,66],[186,160,96],(n-.5)*7):lm([16,70,165],[36,132,205],n*1.6);if(Math.abs(y)>.965)k=[240,246,255];return k},1024,512);
const clT=ptex((x,y,z)=>{const c=cl((fb(x*3.2+9,y*8+1,z*3.2+2)-.5)*5);return[255*c,255*c,255*c]},1024,512);clT.colorSpace=T.NoColorSpace;clT.wrapS=T.RepeatWrapping;
const GX=new T.Group();S.add(GX);const Ge=pl(eaT,GX),Gc=pl(null,GX,{color:0xffffff,alphaMap:clT,transparent:true,depthWrite:false});Gc.scale.setScalar(1.015);Ge.material.fog=Gc.material.fog=false;Ge.receiveShadow=Gc.receiveShadow=false;
const atm=new T.Mesh(new T.SphereGeometry(1.06,64,48),new T.ShaderMaterial({transparent:true,side:1,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false,vertexShader:'varying vec3 n,e;void main(){n=normalize(normalMatrix*normal);vec4 p=modelViewMatrix*vec4(position,1.);e=normalize(p.xyz);gl_Position=projectionMatrix*p;}',fragmentShader:'varying vec3 n,e;void main(){float a=pow(clamp(dot(n,e)*2.4,0.,1.),2.);gl_FragColor=vec4(vec3(.25,.6,1.)*a,a);}'}));GX.add(atm);
/* sol */
const SUN=new T.Group();S.add(SUN);{const q=new T.Mesh(SG,bas(0xfff6d8,{fog:false}));SUN.add(q);glow(0xffc860,7,SUN,0,0,-1,.8).material.fog=false;glow(0xfff0c0,3.4,SUN,0,0,.2,.8).material.fog=false}
/* nave por fora, com a porta aberta */
const Na=mk('nave');const sgn=(t,bg,w=512,h=128,fs=78)=>canv(w,h,g=>{g.fillStyle=bg;g.beginPath();g.roundRect(4,4,w-8,h-8,26);g.fill();g.fillStyle='#fff';g.font=`900 ${fs}px Poppins`;g.textAlign='center';g.fillText(t,w/2,h/2+fs*.35)});
const plate=(t,bg,w,p,x,y,z,ww,hh,fs)=>{const m=new T.Mesh(new T.PlaneGeometry(w,w*(hh||128)/(ww||512)),new T.MeshBasicMaterial({map:sgn(t,bg,ww,hh,fs),transparent:true,toneMapped:false}));m.position.set(x,y,z);p.add(m);return m};
const NV=new T.Group();Na.add(NV);let PT_;{
 const hull=canv(1024,512,g=>{g.fillStyle='#e6ebf6';g.fillRect(0,0,1024,512);g.strokeStyle='#a9b4cc';g.lineWidth=4;for(let i=0;i<=8;i++){g.beginPath();g.moveTo(i*128,0);g.lineTo(i*128,512);g.stroke()}for(let j=0;j<=4;j++){g.beginPath();g.moveTo(0,j*128);g.lineTo(1024,j*128);g.stroke()}for(let i=0;i<8;i++)for(let j=0;j<4;j++){if(h2(i,j)>.72){g.fillStyle='#cfd7e8';g.fillRect(i*128+4,j*128+4,120,120)}g.fillStyle='#8f9bb8';for(const a of[14,114])for(const b of[14,114]){g.beginPath();g.arc(i*128+a,j*128+b,4,0,7);g.fill()}}g.fillStyle='#ff7a3c';g.fillRect(0,300,1024,34)});hull.repeat.set(2,1.4);
 const q=new T.Mesh(new T.CylinderGeometry(2.6,2.6,16,64,1),new T.MeshStandardMaterial({map:hull,roughness:.4,metalness:.25}));q.rotation.z=Math.PI/2;q.castShadow=q.receiveShadow=true;NV.add(q);
 const inn=new T.Mesh(new T.CircleGeometry(1.02,48),new T.MeshBasicMaterial({map:canv(512,512,g=>{const G=g.createRadialGradient(256,230,20,256,256,260);G.addColorStop(0,'#fff0c0');G.addColorStop(.6,'#ffb860');G.addColorStop(1,'#b0602a');g.fillStyle=G;g.fillRect(0,0,512,512);g.fillStyle='rgba(120,60,20,.5)';g.fillRect(0,400,512,112);g.fillStyle='#8a4a24';g.fillRect(100,170,110,230);g.fillStyle='#ffe7b0';g.fillRect(118,190,74,60);g.fillStyle='#5a3050';g.fillRect(300,250,130,150);g.fillStyle='#d85a7a';g.fillRect(292,300,146,60)}),toneMapped:false}));inn.position.z=2.72;NV.add(inn);
 const r=new T.Mesh(new T.TorusGeometry(1.1,.16,16,56),M(0xff7a3c,.4));r.position.z=2.72;r.castShadow=true;NV.add(r);for(let i=0;i<12;i++)el(met2,Math.cos(i*.5236)*1.1,Math.sin(i*.5236)*1.1,2.87,.045,.045,.03,NV);
 const D_=new T.Group();D_.position.set(-1.2,0,2.8);NV.add(D_);const d=cy(met,D_);d.scale.set(1.05,.16,1.05);d.rotation.x=Math.PI/2;d.position.x=-1.0;const w=new T.Mesh(new T.TorusGeometry(.4,.05,10,36),redM);w.position.set(-1.0,0,.17);D_.add(w);for(let i=0;i<3;i++){const a=i*2.094;link(cy(redM,D_),V(-1,0,.17),V(-1+Math.cos(a)*.4,Math.sin(a)*.4,.17),.03)}D_.rotation.y=.55;PT_=D_;
 plate('SAÍDA PRO ESPAÇO','#d8203a',1.9,NV,0,1.52,2.66,768,128,72).rotation.x=-.5;
 for(const s of[-1,1]){const p=new T.MeshStandardMaterial({roughness:.3,metalness:.3,map:canv(512,128,g=>{g.fillStyle='#1c3a9a';g.fillRect(0,0,512,128);g.strokeStyle='#8ab8ff';g.lineWidth=3;for(let i=0;i<16;i++)for(let j=0;j<4;j++)g.strokeRect(i*32,j*32,32,32)})});for(let k=0;k<2;k++){const b=new T.Mesh(BG,p);b.scale.set(1.5,.05,5);b.position.set(s*(2.7+k*1.8),3.4,-1);b.rotation.x=.5;NV.add(b)}}link(cy(met2,NV),V(-6,3.1,-1),V(6,3.1,-1),.09);link(cy(met2,NV),V(0,2.4,-1),V(0,3.3,-1),.12)}
/* coisas que escapam pela porta */
const TR=[];const tr=(x,y,z,f)=>{const g=new T.Group();S.add(g);f(g);g.userData={x,y,z};TR.push(g);return g};
tr(-.95,.55,.9,g=>{const q=cy(whi,g);q.scale.set(.17,.24,.17);const i=cy(M(0xc8a070,.8),g);i.scale.set(.06,.245,.06);for(let k=0;k<12;k++){const b=rb(whi,.2,.012,.14,.005,.16+k*.12,-.02+.07*Math.sin(k*.9),.12,g);b.rotation.z=Math.cos(k*.9)*.5}});
tr(1.0,.75,.5,g=>{link(cy(M(0x3da5ff,.3),g),V(0,-.24,0),V(0,.12,0),.025);rb(whi,.05,.14,.07,.01,0,.2,.03,g)});
tr(1.02,2.75,-.4,g=>{const q=new T.Mesh(new T.PlaneGeometry(.62,.44,14,8),new T.MeshStandardMaterial({color:0xffb0c8,side:2,roughness:.95}));const a=q.geometry.attributes.position;for(let i=0;i<a.count;i++)a.setZ(i,.07*Math.sin(a.getX(i)*13)+.05*Math.cos(a.getY(i)*11));poly(q.geometry);g.add(q)});
tr(-1.05,2.9,-.7,g=>{rb(M(0xfff0b8,.6),.3,.18,.18,.05,0,0,0,g);for(let i=0;i<5;i++)el(new T.MeshStandardMaterial({color:0xe8f8ff,roughness:.1,transparent:true,opacity:.6}),.1+.14*Math.cos(i*2),.16+.09*i,.1*Math.sin(i*3),.05+.02*(i%3),.05+.02*(i%3),.05+.02*(i%3),g)});
/* interior */
const In=mk('dentro');let DB;{const wl=canv(512,512,g=>{g.fillStyle='#f0a868';g.fillRect(0,0,512,512);g.strokeStyle='#d8884a';g.lineWidth=6;for(let i=0;i<4;i++){g.strokeRect(i*128+6,6,116,240);g.strokeRect(i*128+6,262,116,240)}g.fillStyle='#fff0d8';for(let i=0;i<4;i++)g.fillRect(i*128+40,30,48,10)});wl.repeat.set(2.4,1.3);const w=new T.Mesh(new T.PlaneGeometry(12,6.5),new T.MeshStandardMaterial({map:wl,roughness:.7}));w.position.set(0,2.6,-1.6);w.receiveShadow=true;In.add(w);const f=new T.Mesh(new T.PlaneGeometry(14,10),M(0x6a4a7a,.8));f.rotation.x=-Math.PI/2;f.position.z=2;f.receiveShadow=true;In.add(f);const tp=rb(M(0xfff4e0,.5),12,.3,1.2,.08,0,4.6,-1.2,In);
 for(let i=0;i<3;i++){const b=new T.Mesh(BG,bas(0xfff2cc));b.scale.set(1.1,.07,.3);b.position.set((i-1)*1.9,4.4,-.7);In.add(b)}
 const door=(x,c,t,bg)=>{const g=new T.Group();g.position.set(x,0,-1.5);In.add(g);rb(M(c,.45),1.12,2.5,.14,.08,0,1.3,.05,g);rb(met,1.3,2.68,.1,.1,0,1.32,-.02,g);el(met2,.4,1.2,.17,.06,.06,.06,g);plate(t,bg,1.16,g,0,2.98,.1,512,128,76);return g};DB=door(1.02,0x38b0c8,'BANHEIRO','#1f7f98');door(-1.05,0xe0503c,'ESPAÇO','#c0203a');
 const win=new T.Mesh(new T.CircleGeometry(.36,40),bas(0x0a0c3a));win.position.set(-1.05,1.75,-1.36);In.add(win);for(let i=0;i<9;i++)el(bas(0xffffff),-1.05+(h2(i,1)-.5)*.5,1.75+(h2(i,2)-.5)*.5,-1.355,.012,.012,.004,In);const wr=new T.Mesh(new T.TorusGeometry(.38,.05,10,40),met);wr.position.set(-1.05,1.75,-1.35);In.add(wr);
 plate('OCUPADO','#e02040',.72,DB,0,1.9,.14,512,128,84)}
/* camara de vacuo dos anos 60, sem pessoa: so o traje de teste */
const La=mk('lab');let MG,VZ;{const f=new T.Mesh(new T.PlaneGeometry(20,14),M(0x8a7a60,.9));f.rotation.x=-Math.PI/2;f.receiveShadow=true;La.add(f);const w=new T.Mesh(new T.PlaneGeometry(20,10),new T.MeshStandardMaterial({roughness:.9,map:canv(256,256,g=>{g.fillStyle='#7f9a8c';g.fillRect(0,0,256,256);g.fillStyle='#6a8478';g.fillRect(0,150,256,106);g.fillStyle='#d8d0a8';g.fillRect(0,144,256,8)})}));w.position.set(0,5,-3.4);La.add(w);
 const c=new T.Mesh(new T.CylinderGeometry(1.42,1.42,3.3,48,1,true,.95,4.38),M(0x9fb2a8,.4,{metalness:.4,side:2}));c.position.set(0,1.75,-.5);c.receiveShadow=true;La.add(c);for(const y of[.12,3.4]){const r=new T.Mesh(new T.TorusGeometry(1.44,.1,12,60),M(0x5a7068,.4,{metalness:.4}));r.rotation.x=Math.PI/2;r.position.set(0,y,-.5);r.castShadow=true;La.add(r)}const tp=el(M(0x9fb2a8,.4,{metalness:.4}),0,3.45,-.5,1.42,.5,1.42,La);const fl=cy(M(0x4a5a56,.8),La);fl.scale.set(1.4,.1,1.4);fl.position.set(0,.06,-.5);fl.receiveShadow=true;
 const s=new T.Group();s.position.set(0,.12,-.5);La.add(s);VZ=s;const sm=M(0xc8ccd4,.35,{metalness:.5}),sd=M(0x5a6070,.5);el(sm,0,1.15,0,.42,.5,.3,s);el(sm,0,.78,0,.38,.3,.29,s);const he=el(M(0xf0f2f6,.3),0,1.92,0,.36,.38,.36,s);el(M(0x101a30,.08,{metalness:.6}),0,1.92,.12,.28,.24,.28,s);const nr=new T.Mesh(new T.TorusGeometry(.25,.05,10,36),M(0xb8382a,.4));nr.rotation.x=Math.PI/2;nr.position.y=1.58;s.add(nr);for(const k of[-1,1]){link(cy(sm,s),V(k*.36,1.42,0),V(k*.62,1.0,.12),.115);link(cy(sm,s),V(k*.62,1.0,.12),V(k*.55,.68,.34),.1);el(sd,k*.54,.6,.38,.11,.12,.11,s);link(cy(sm,s),V(k*.18,.68,0),V(k*.2,.16,0),.15);el(sd,k*.2,.1,.07,.16,.12,.24,s)}for(let i=0;i<4;i++){const r=new T.Mesh(new T.TorusGeometry(.4-.02*i,.018,8,36),sd);r.rotation.x=Math.PI/2;r.position.y=1.3-i*.16;r.scale.y=.74;s.add(r)}
 el(M(0xb8382a,.4),.2,1.12,.29,.07,.07,.05,s);
 const hs=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3([V(1.28,2.9,-.7),V(1.0,2.2,.1),V(.85,1.5,.5),V(.62,1.42,.35),V(.52,1.62,.12)]),50,.045,10),M(0xb8382a,.5));hs.castShadow=true;La.add(hs);
 const gq=new T.Group();gq.position.set(-1.02,3.05,1.0);La.add(gq);const gb=cy(M(0x3a403c,.4),gq);gb.scale.set(.4,.12,.4);gb.rotation.x=Math.PI/2;const gf=new T.Mesh(new T.CircleGeometry(.36,40),new T.MeshBasicMaterial({map:canv(256,256,g=>{g.fillStyle='#f4eed4';g.fillRect(0,0,256,256);g.strokeStyle='#222';g.lineWidth=6;for(let i=0;i<11;i++){const a=2.4+i*.44;g.beginPath();g.moveTo(128+Math.cos(a)*92,128+Math.sin(a)*92);g.lineTo(128+Math.cos(a)*112,128+Math.sin(a)*112);g.stroke()}g.strokeStyle='#d02030';g.lineWidth=14;g.beginPath();g.arc(128,128,100,2.3,3.1);g.stroke();g.fillStyle='#222';g.font='900 34px Poppins';g.textAlign='center';g.fillText('AR',128,196)}),toneMapped:false}));gf.position.z=.07;gq.add(gf);MG=new T.Group();MG.position.z=.09;gq.add(MG);const n=rb(redM,.03,.28,.015,.005,0,.12,0,MG);el(dk,0,0,0,.04,.04,.02,MG)}
/* garrafa termica gigante */
const Te=mk('termo');const GT=new T.Group();Te.add(GT);{const sh=(r0,r1,m)=>{const pr=[[.0,-.05],[r0,-.05],[r0+.04,.1],[r0+.04,2.35],[r0-.22,2.85],[r0-.22,3.05]].map(([x,y])=>new T.Vector2(x,y));const g=new T.LatheGeometry(pr,64,.95,4.38);return new T.Mesh(g,m)};const o1=sh(1.32,0,M(0xe0383f,.3,{side:2,metalness:.2}));o1.castShadow=true;GT.add(o1);const i1=sh(1.08,0,M(0xe8eef8,.12,{side:2,metalness:.85}));i1.receiveShadow=true;GT.add(i1);const cp=cy(whi,GT);cp.scale.set(1.0,.55,1.0);cp.position.set(1.15,3.75,-.6);cp.rotation.z=-.6;for(const s of[-1,1]){}for(let i=0;i<3;i++){const r=new T.Mesh(new T.TorusGeometry(1.375,.03,8,70,4.38),M(0xffd23d,.4));r.rotation.set(Math.PI/2,0,0);r.rotation.z=2.52;r.position.y=.35+i*.12;GT.add(r)}}
const HT=[...Array(7)].map((_,i)=>{const g=new T.Group();S.add(g);const m=bas(0xff8a30,{transparent:true});const cv=new T.CatmullRomCurve3([0,1,2,3,4].map(k=>V(k*.1,Math.sin(k*1.57)*.07,0)));g.add(new T.Mesh(new T.TubeGeometry(cv,20,.026,8),m));const c=new T.Mesh(new T.ConeGeometry(.07,.14,12),m);c.rotation.z=-Math.PI/2;c.position.x=.46;g.add(c);g.userData.m=m;return g});
/* cadeira de praia, oculos, guarda-sol */
const PR=new T.Group();S.add(PR);{const w=M(0xb87a45,.7);for(const s of[-1,1]){link(cy(w,PR),V(s*.5,.35,.75),V(s*.5,.42,-.25),.04);link(cy(w,PR),V(s*.5,.42,-.25),V(s*.5,1.75,-.75),.04);link(cy(w,PR),V(s*.5,-.1,.5),V(s*.5,.9,-.45),.035)}const c=canv(256,256,g=>{for(let i=0;i<8;i++){g.fillStyle=i%2?'#fff':'#ff5a5a';g.fillRect(i*32,0,32,256)}});const m=new T.MeshStandardMaterial({map:c,side:2,roughness:.9});const a=new T.Mesh(new T.PlaneGeometry(.95,1.45),m);a.position.set(0,1.08,-.5);a.rotation.x=-.36;PR.add(a);const b=new T.Mesh(new T.PlaneGeometry(.95,1.0),m);b.position.set(0,.39,.25);b.rotation.x=-1.5;PR.add(b)}
const OC=new T.Group();HD.add(OC);for(const s of[-1,1]){const q=el(M(0x101018,.06,{metalness:.5}),s*.16,.04,.47,.15,.12,.04,OC)}link(cy(M(0xff3d8a,.3),OC),V(-.05,.07,.5),V(.05,.07,.5),.02);for(const s of[-1,1])link(cy(M(0xff3d8a,.3),OC),V(s*.3,.07,.45),V(s*.44,.07,.05),.018);
/* braco robotico e boia de resgate */
const BR=new T.Group();S.add(BR);const br1=cy(met,BR),br2=cy(met,BR),bj=el(M(0xff7a3c,.4),0,0,0,.17,.17,.17,BR),BI=new T.Group();BR.add(BI);{const q=new T.Mesh(new T.TorusGeometry(.62,.15,18,56),new T.MeshStandardMaterial({roughness:.5,map:canv(512,32,g=>{for(let i=0;i<8;i++){g.fillStyle=i%2?'#ffffff':'#ff4a3c';g.fillRect(i*64,0,64,32)}})}));q.rotation.x=Math.PI/2;q.castShadow=true;BI.add(q)}
/* tardigrado */
const mkT=()=>{const g=new T.Group();S.add(g);const f=M(0xd8a878,.75),l=M(0xf0d0a4,.75),n=M(0x5a3a28,.4);const B_=[];for(let i=0;i<5;i++){const r=[.4,.5,.54,.5,.38][i];const q=el(i%2?f:l,0,0,-(i-1)*.36,r,r*.96,.33,g);B_.push(q)}const h=new T.Group();h.position.set(0,.06,.62);g.add(h);el(l,0,0,0,.36,.34,.32,h);const sn=cy(f,h);sn.rotation.x=Math.PI/2;sn.scale.set(.13,.2,.13);sn.position.set(0,-.05,.33);const r=new T.Mesh(new T.TorusGeometry(.115,.045,10,28),M(0xb87850,.6));r.position.set(0,-.05,.43);h.add(r);el(bas(0x3a1a14),0,-.05,.42,.085,.085,.02,h);const ey=[-1,1].map(s=>{const e=new T.Group();e.position.set(s*.2,.12,.22);h.add(e);el(ew,0,0,0,.095,.11,.07,e);el(pu,0,0,.05,.05,.06,.03,e);el(hi,.02,.025,.075,.018,.018,.01,e);return e});const lg=[];for(let i=0;i<4;i++)for(const s of[-1,1]){const p=new T.Group();p.position.set(s*.38,-.26,.38-i*.38);g.add(p);const a=el(f,s*.08,-.14,.02,.14,.23,.14,p);for(let k=0;k<3;k++){const c=new T.Mesh(new T.ConeGeometry(.022,.12,8),n);c.position.set(s*.08+(k-1)*.055,-.37,.08);c.rotation.x=2.7;p.add(c)}lg.push(p)}return{g,h,ey,lg}};
const TD=mkT(),T2=mkT();
const hel2=new T.Mesh(new T.SphereGeometry(.7,40,30),new T.MeshStandardMaterial({color:0xbfe0ff,roughness:.05,transparent:true,opacity:.2,depthWrite:false}));
/* bolhas e particulas */
const PT=[...Array(120)].map(()=>{const q=new T.Sprite(new T.SpriteMaterial({map:glowT,transparent:true,depthWrite:false,toneMapped:false}));S.add(q);return q});
const bbT=canv(128,128,g=>{const r=g.createRadialGradient(50,46,6,64,64,60);r.addColorStop(0,'rgba(255,255,255,.95)');r.addColorStop(.25,'rgba(200,240,255,.25)');r.addColorStop(.8,'rgba(150,220,255,.25)');r.addColorStop(.95,'rgba(255,255,255,.95)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,128,128)});
const BB=[...Array(30)].map(()=>{const q=new T.Sprite(new T.SpriteMaterial({map:bbT,transparent:true,depthWrite:false,toneMapped:false}));S.add(q);return q});
const lin=el(M(0xf06a80,.35),0,-.33,.47,.1,.13,.05,HD);
const ICE=new T.Group();S.add(ICE);{const m=new T.MeshStandardMaterial({color:0x9fe4ff,roughness:.08,transparent:true,opacity:.42,depthWrite:false});const q=new T.Mesh(new RB(1.9,2.75,1.35,5,.32),m);q.position.y=1.3;ICE.add(q);const p=cy(M(0xe0b070,.8),ICE);p.scale.set(.15,.9,.07);p.position.y=-.5}
const duck=new T.Group();S.add(duck);{const y=M(0xffd21f,.35,{emissive:0x7a5a00,emissiveIntensity:.35}),r=M(0xff7a1a,.4);el(y,0,.1,0,.2,.13,.14,duck);el(y,.12,.29,0,.1,.1,.095,duck);el(r,.23,.28,0,.055,.025,.05,duck);el(pu,.17,.33,.075,.016,.016,.01,duck);const q=new T.Mesh(new T.ConeGeometry(.07,.16,12),y);q.position.set(-.19,.17,0);q.rotation.z=.9;duck.add(q)}
const bulb=new T.PointLight(0xffd0a0,0,9);S.add(bulb);
/* paletas: ceu a, ceu b, estrelas, nebulosa, luz, forca, posicao, hemi ceu, hemi chao, forca, ambiente */
const CF={orb:[0x050a2c,0x123a6a,2.0,.8,0xfff2dc,3.2,-3.6,5,5.5,0x9fc8ff,0x2f6fb0,.85,.26],
med:[0x12062e,0x3a1a66,1.8,1.5,0xffe6f0,3.0,3.4,5,5.5,0xd0b0ff,0x4a2f88,.85,.26],
sol:[0x1c0a24,0xa83a1c,1.0,.4,0xffe2a8,4.4,3.2,5,4.5,0xffd8a0,0xb04a20,1.0,.3],
esc:[0x010208,0x050a1c,1.6,.2,0x9fb8ff,.9,-3,5,4,0x5070b0,0x101838,.45,.1],
gel:[0x06204a,0x2a7ab8,1.6,.5,0xe8f8ff,3.0,-3.2,5,5.5,0xc8f0ff,0x3a80c0,.95,.3],
den:[0xf0a868,0xf0a868,0,0,0xfff0d8,2.7,-2.6,6,6,0xfff0e0,0xa07060,1.0,.3],
lab:[0x7f9a8c,0x7f9a8c,0,0,0xfff0cc,2.6,-3,6,6,0xf0f4e0,0x807058,.95,.28],
tar:[0x04203a,0x0f6a70,1.8,1.0,0xfff4d8,3.2,-3.4,5,5.5,0xc0fff0,0x207070,.9,.28]};
const E_={happy:{b:.012,r:.0,w:.16,s:.055,e:1},smug:{b:-.01,r:.12,w:.14,s:.05,e:.86},shock:{b:.05,r:.1,w:.1,s:-.01,e:1.13},worry:{b:.03,r:-.38,w:.12,s:-.05,e:1.05},flat:{b:-.025,r:0,w:.1,s:-.004,e:.72},angry:{b:-.03,r:.42,w:.13,s:-.02,e:.92},sleep:{b:-.01,r:-.1,w:.09,s:.02,e:.62}};
const SH=[
{s:'nave',m:'orb',k:'sai',c:[.3,1.3,8.4,.0,1.75,0],d:[.1,1.5,8.8,0,1.75,0],p:'panic',x:'shock',nN:1},
{s:'nave',m:'orb',k:'porta',c:[.7,2.0,9.6,0,1.85,0],d:[.4,1.9,8.9,0,1.8,0],p:'nada',x:'shock',N:[-.62,2.95,.2,.85],look:[-.5,.7]},
{m:'orb',k:'pra',c:[-.5,1.9,5.8,0,1.75,0],d:[-.3,1.8,5.3,0,1.78,0],p:'shrug',x:'shock',nN:1},
{m:'orb',k:'conta',c:[.4,1.7,9.0,0,1.7,0],d:[.2,1.6,8.2,0,1.7,0],p:'nada',x:'worry',N:[.95,2.75,.2,.85],look:[.6,.7]},
{m:'med',k:'prende',c:[.3,1.7,5.4,0,1.72,0],d:[.1,1.75,4.7,0,1.75,0],p:'cheeks',x:'smug',nN:1},
{m:'med',k:'solta',c:[-.5,1.7,8.0,.1,1.75,0],d:[-.2,1.6,7.4,.1,1.75,0],p:'panic',x:'shock',N:[-.95,2.6,.3,.85],look:[-.5,.5]},
{m:'med',k:'cresce',c:[0,1.6,7.0,0,1.6,0],d:[0,1.6,7.8,0,1.65,0],p:'nada',x:'shock',nN:1},
{m:'med',k:'vapor',c:[.5,1.8,10.4,0,1.8,0],d:[.2,1.7,9.6,0,1.8,0],p:'nada',x:'worry',N:[.98,3.2,.6,.85],look:[.5,.7]},
{m:'med',k:'explo',c:[-.3,1.6,7.0,0,1.8,0],d:[-.1,1.7,6.2,0,1.85,0],p:'cheeks',x:'worry',nN:1},
{m:'med',k:'pele',c:[.4,1.6,9.6,0,1.75,0],d:[.1,1.6,9.0,0,1.75,0],p:'nada',x:'happy',N:[-.98,3.15,.6,.85],look:[-.5,.6]},
{m:'tar',k:'lingua',c:[.2,1.8,4.8,0,1.72,0],d:[.1,1.76,4.1,0,1.68,0],p:'cheeks',x:'worry',nN:1},
{s:'lab',m:'lab',k:'teste',c:[.8,2.2,10.4,0,2.0,-.2],d:[.2,2.0,9.4,0,2.0,-.2],N:[-1.05,1.75,1.6,.8]},
{m:'gel',k:'gelo',c:[-.4,1.5,8.0,0,1.5,0],d:[-.1,1.5,7.2,0,1.6,0],p:'hug',x:'flat',nN:1},
{s:'termo',m:'gel',k:'termo',c:[.6,2.0,11.0,0,1.85,0],d:[.2,1.8,10.2,0,1.85,0],p:'aperto',x:'happy',N:[-1.12,3.75,.8,.85],look:[.2,.1]},
{m:'sol',k:'praia',c:[-.8,1.6,8.2,.05,1.7,0],d:[-.4,1.6,7.4,.05,1.75,0],p:'sol_',x:'smug',nN:1},
{s:'nave',m:'sol',k:'queima',c:[.6,1.8,9.6,0,1.85,0],d:[.2,1.7,8.8,0,1.85,0],p:'panic',x:'shock',N:[-.95,2.95,.3,.85]},
{m:'esc',k:'apaga',c:[.1,1.6,5.6,0,1.7,0],d:[0,1.6,6.8,0,1.65,0],p:'nada',x:'sleep',nN:1},
{s:'nave',m:'orb',k:'pega',c:[-.5,1.8,9.8,0,1.9,0],d:[-.1,1.7,9.0,0,1.9,0],p:'panic',x:'sleep',N:[.62,3.1,.4,.85]},
{s:'dentro',m:'den',k:'ufa',c:[-.5,1.8,7.4,0,1.72,0],d:[-.2,1.75,6.6,0,1.75,0],p:'hips',x:'happy',nN:1},
{m:'tar',k:'tardi',c:[1.0,1.7,9.6,0,1.55,0],d:[-.2,1.6,8.6,0,1.55,0],N:[-.9,3.15,.2,.85]},
{s:'dentro',m:'den',k:'fila',c:[-.3,1.9,8.8,.05,1.85,0],d:[.1,1.85,7.6,.05,1.75,0],p:'aperto',x:'worry',nN:1},
{s:'dentro',m:'den',k:'fim',c:[-.3,1.8,7.2,0,1.75,0],d:[0,1.75,6.4,0,1.72,0],p:'you',x:'happy',N:[-.88,2.75,.0,.75]}];
const st=L.map((l,i)=>i?l.t-.12:0);st.push(D.frames/D.fps);
const big=(s,y,k,c='#ffd23d',fs=84,x=W/2)=>{if(k<=0)return;o.save();o.translate(x,y);o.scale(k,k);txt(s,0,0,`900 ${fs}px Poppins`,c,20);o.restore()};
/* cronometro: barra de consciencia */
function crono(v,mx,k,y=440,c='#5cf2ff'){if(k<=0)return;o.save();o.translate(W/2,y);o.scale(k,k);o.fillStyle='#0a0722';o.beginPath();o.roundRect(-330,-62,660,124,62);o.fill();const q=cl(v/mx);o.strokeStyle='rgba(255,255,255,.18)';o.lineWidth=14;o.beginPath();o.arc(-262,0,40,0,7);o.stroke();o.strokeStyle=c;o.lineCap='round';o.beginPath();o.arc(-262,0,40,-1.57,-1.57+6.283*Math.max(.001,q));o.stroke();o.fillStyle='rgba(255,255,255,.18)';o.beginPath();o.roundRect(-196,20,330,18,9);o.fill();o.fillStyle=c;o.beginPath();o.roundRect(-196,20,Math.max(18,330*(1-q)),18,9);o.fill();o.fillStyle='#fff';o.font='800 40px Poppins';o.textAlign='left';o.fillText('ACORDADO',-196,2);o.font='900 72px Poppins';o.fillStyle=c;o.textAlign='right';o.fillText(Math.floor(v)+' s',300,26);o.restore()}
/* FRAME */
const NO=['teste','tardi'],SPC=k=>!['ufa','fila','fim','teste'].includes(k);
window.draw=(f,cover)=>{const t=f/D.fps;let i=0;while(i<SH.length-1&&t>=st[i+1])i++;const s=SH[i],a=t-st[i],du=st[i+1]-st[i],u=cl(a/du),k=s.k,sc=s.s||'',env=(D.env[f]||0)*.6+(D.env[f+1]||0)*.4,e=u*(1.6-.6*u);
 for(const n in sets)sets[n].visible=n==sc;const talkZ=L[i].w=='z'&&t>=L[i].t-.03&&t<L[i].t+L[i].d,talkN=L[i].w=='n'&&t>=L[i].t-.03&&t<L[i].t+L[i].d;
 const CA=.16,cat=k=='pega'?a-CA:-1,OUT=1.75,sol=k=='solta'?a-OUT:-1;
 const cp=s.c.map((v,j)=>mix(v,s.d[j],e)),po=V(cp[0],cp[1],cp[2]),lo=V(cp[3],cp[4],cp[5]);po.sub(lo).multiplyScalar(1.12).add(lo);po.lerp(lo,.12*Math.exp(-a*7));
 const sk=(k=='sai'?.09*Math.exp(-a*2.5):0)+(sol>0&&sol<1?.05*(1-sol):0)+(cat>0?.1*Math.exp(-cat*5):0)+(k=='explo'?.02*u:0)+(k=='queima'?.015:0);po.x+=Math.sin(t*61)*sk+Math.sin(t*.9)*.03;po.y+=Math.cos(t*53)*sk+Math.sin(t*.7)*.02;cam.position.copy(po);cam.up.set(SPC(k)?Math.sin(t*.55)*.035:0,1,0);cam.lookAt(lo);cam.updateMatrixWorld();sky.position.copy(cam.position);
 const c=CF[s.m];U.a.value.set(c[0]);U.b.value.set(c[1]);U.s.value=c[2];U.n.value=c[3];U.t.value=t;U.be.value=0;key.color.set(c[4]);key.intensity=c[5];key.position.set(c[6],c[7],c[8]);key.target.position.set(0,1,0);hemi.color.set(c[9]);hemi.groundColor.set(c[10]);hemi.intensity=c[11];S.environmentIntensity=c[12];S.fog=null;rim.color.set(s.m=='sol'?0xffa050:0x88c0ff);rim.intensity=2;lamp.intensity=k=='apaga'?1.1:.2;nl.distance=3;
 /* terra e sol */
 const sp=SPC(k);GX.visible=sp&&k!='praia';if(GX.visible){const g={sai:[4.5,-19,-26,15],porta:[4.5,-19,-26,15],pra:[-5,-13,-24,11],conta:[-3,-15.5,-24,13],prende:[6,-12,-26,10],solta:[5,-13,-26,10],cresce:[-6,9.5,-34,4.2],vapor:[-6,10.5,-34,4.2],explo:[-6,10,-34,4.2],pele:[5,11.5,-34,4.0],lingua:[4,-12,-24,10],gelo:[-4,-15,-24,12],termo:[5,-15.5,-24,12],queima:[-4,-19,-26,15],apaga:[0,-14.5,-24,12],pega:[-4,-19,-26,15],tardi:[4,-15,-24,12]}[k];GX.position.set(g[0],g[1],g[2]);GX.scale.setScalar(g[3]);GX.rotation.set(.1,.6+t*.012,g[3]<5?.35:1.35);Gc.rotation.y=t*.01;atm.visible=true}
 SUN.visible=['praia','queima'].includes(k);if(SUN.visible){SUN.position.set(k=='praia'?4.4:5.8,k=='praia'?9.2:12.6,-32);SUN.scale.setScalar((k=='praia'?2.7:2.3)*(1+.02*Math.sin(t*7)))}
 /* nave */
 if(sc=='nave'){const z=k=='sai'?mix(-3.4,-6.2,ss(0,1,u)):k=='porta'?mix(-6.2,-8.5,u):k=='pega'?-7.2:-11;NV.position.set(k=='queima'?-1.0:k=='pega'?.1:0,k=='sai'?1.95:k=='pega'?2.0:2.3,z-1.5);NV.rotation.set(0,0,k=='sai'?-.05:.06*Math.sin(t*.3)-.06)}
 /* tralhas soltas */
 TR.forEach((g,j)=>{g.visible=['sai','porta','pra','conta'].includes(k);if(!g.visible)return;const q=g.userData,o_=k=='sai'?ss(0,.7,a):1,h=k=='sai'?mix(.15,1,o_):1.0+(t-2.3)*.02;g.position.set(q.x*h+(k=='pra'?0:0)+Math.sin(t*.8+j)*.05,mix(1.8,q.y,Math.min(1,h))+Math.cos(t*.7+j*2)*.05,mix(-3,q.z,Math.min(1,h)));g.rotation.set(t*(.4+.1*j)+j,t*.5+j*2,t*.3);g.scale.setScalar(k=='pra'?.0001:1.1)});
 /* laboratorio */
 if(sc=='lab'){const v=ss(.3,1.8,a);MG.rotation.z=mix(-2.2,2.1,v)+Math.sin(t*40)*.03*(v<1);VZ.rotation.z=Math.sin(t*9)*.012+(a>.8?.05*Math.sin(t*3):0)}
 GT.rotation.y=Math.sin(t*.6)*.06;GT.position.set(0,-.1+Math.sin(t*1.1)*.04,0);
 HT.forEach((g,j)=>{g.visible=k=='termo'&&a>.5;if(!g.visible)return;const v=(a*.75+j/7)%1,sd=j%2?1:-1,b=v<.6?v/.6:1-(v-.6)/.4;g.position.set(sd*mix(.5,.92,b),.45+j*.33,.95);g.rotation.z=sd>0?(v<.6?0:Math.PI):(v<.6?Math.PI:0);g.scale.setScalar(.62);g.userData.m.opacity=Math.min(1,Math.sin(v*Math.PI)*2)});
 PR.visible=k=='praia';OC.visible=k=='praia'||k=='queima'&&a<.0;
 /* resgate */
 BR.visible=k=='pega';if(BR.visible){const q=ss(0,CA,a),b=V(0,mix(2.6,.86,q),.0),A0=V(1.9,3.2,-4.4),J=V(1.75,2.0,-1.6);link(br1,A0,J,.1);link(br2,J,b.clone().add(V(.62,.0,-.1)),.085);bj.position.copy(J);BI.position.copy(b);BI.scale.setScalar(1);BI.rotation.set(.12,0,Math.sin(t*2)*.05)}
 /* tardigrados */
 for(const[b,on]of[[TD,k=='tardi'],[T2,k=='fila'||k=='fim']]){b.g.visible=on;if(!on)continue;if(b==TD){b.g.position.set(0,1.55+Math.sin(t*1.4)*.08,0);b.g.rotation.set(.08+Math.sin(t*1.1)*.08,mix(.95,.35,ss(0,1,u)),Math.sin(t*.9)*.1);b.g.scale.setScalar(1.28*mix(.5,1,ss(0,.35,a)))}else{b.g.position.set(.98,.56+Math.abs(Math.sin(t*5))*.03,-.55);b.g.scale.setScalar(.78);b.g.rotation.set(k=='fim'?0:-.02,k=='fim'?-.35:-.5,0)}b.h.rotation.set(Math.sin(t*2)*.06,Math.sin(t*1.3)*.18,Math.sin(t*2.3)*.09);b.lg.forEach((p,j)=>{p.rotation.x=Math.sin(t*(b==TD?4:6)+j*1.4)*(b==TD?.4:.14)});b.ey.forEach(q=>q.scale.y=(t*.53)%1<.05?.1:1)}
 /* patinho escondido: atras do vapor, na cena da pele */
 duck.visible=k=='conta';if(duck.visible){duck.position.set(-1.38+.12*u,1.9+Math.sin(t)*.04,-1.6);duck.rotation.set(0,.3,t*.5);duck.scale.setScalar(.85)}
 /* bolhas: ar saindo, vapor, saliva */
 const md=sol>0?1:['cresce','vapor'].includes(k)?2:k=='lingua'?3:k=='queima'?4:cat>0?5:k=='sai'?6:k=='teste'?7:k=='tardi'?8:0;
 PT.forEach((q,j)=>{q.visible=md>0&&md!=3;if(!q.visible)return;const r1=h2(j,1),r2=h2(j,2),r3=h2(j,3),r4=h2(j,4);q.material.blending=T.AdditiveBlending;
  if(md==1){const v=(r2+t*1.7)%1,on=sol<1.15;q.visible=on&&j<90;const w=v*2.6;q.position.set(Z.position.x+(r1-.5)*.9*v,1.5+(r3-.5)*.8*v-.2*v,.55+w);q.scale.setScalar(.1+.42*v);q.material.color.set(0xb8e0ff);q.material.opacity=.13*(1-v)}
  if(md==2){const v=(r2+t*.35)%1,an=r1*6.283;q.position.set(Math.cos(an)*(.55+1.2*v),.4+1.9*r3+.5*v,Math.sin(an)*.5+.2);q.scale.setScalar(.12+.4*v);q.material.color.set(0xc8b8ff);q.material.opacity=.3*Math.sin(v*3.14)}
  if(md==4){const v=(r2+t*.9)%1;q.visible=j<50;q.position.set((r1-.5)*1.1,1.0+r3*1.3+v*.9,.5);q.scale.setScalar(.1+.35*v);q.material.color.set(r4>.5?0xffb060:0xd8c8c0);q.material.opacity=.4*(1-v)}
  if(md==5){q.visible=j<50&&cat<1;const d=V(r1-.5,r2-.5,r3-.1).normalize();q.position.set(0,.9,.4).addScaledVector(d,1.5*(1-Math.exp(-cat*4)));q.scale.setScalar(.16*Math.exp(-cat*2.5));q.material.color.set(j%2?0xffd23d:0xffffff);q.material.opacity=1}
  if(md==6){const v=(r2+a*1.4)%1;q.position.set((r1-.5)*2.4*(.4+v),1.9+(r3-.5)*2.2*(.4+v),-3+v*5);q.scale.setScalar(.1+.5*v);q.material.color.set(0xffe2b8);q.material.opacity=.28*Math.exp(-a*.8)*(1-v)}
  if(md==7){q.visible=j<46&&a>.5;const v=(r2+t*1.3)%1;q.position.set(.52+.7*v+(r1-.5)*.3*v,1.72+.35*v+(r3-.5)*.3*v,-.1+.4*v);q.scale.setScalar(.08+.35*v);q.material.color.set(0xffffff);q.material.opacity=.45*(1-v)}
  if(md==8){q.visible=j<60;q.position.set((r1-.5)*4,3.4*r2,-1+2*r3);q.scale.setScalar(.03+.03*r4);q.material.color.set(0x9fffe8);q.material.opacity=.5+.5*Math.sin(t*3+j)}});
 /* ze: cor, tamanho, posicao */
 Z.visible=!NO.includes(k);N.visible=!s.nN;if(N.visible){N.position.set(s.N[0],s.N[1],s.N[2]);N.scale.setScalar(s.N[3])}
 const fat=k=='cresce'?ss(.15,1,u):['vapor','explo','pele'].includes(k)?1+(k=='explo'?.12*Math.sin(t*16)*u:.03*Math.sin(t*5)):k=='lingua'?.35:k=='gelo'||k=='termo'?.12:0,pf=k=='prende'?ss(.1,.5,u):k=='solta'?(sol<0?1:Math.max(0,1-sol*3)):0;
 Z.scale.setScalar(1);Z.rotation.set(0,0,0);Z.position.set(0,.02,0);TC.userData.p.position.y=.86;
 if(sp){Z.position.y=.12+Math.sin(t*1.3)*.07;Z.rotation.set(Math.sin(t*.9)*.08,Math.sin(t*.6)*.16,Math.sin(t*.8)*.12)}
 if(k=='sai'){const q=mix(.3,1,ss(0,.7,a)),rz=mix(-1.9,.1,q)+Math.sin(t*3)*.06;Z.rotation.set(mix(.5,.05,q),0,rz);Z.position.set(Math.sin(rz)*1.25,mix(.75,.15,q)+1.25*(1-Math.cos(rz))*.9,mix(-3.4,0,q))}
 if(k=='solta'&&sol>0){const q=ss(0,1.3,sol);Z.position.z=-1.5*q;Z.position.x=.25*Math.sin(sol*8)*q;Z.rotation.z=Math.sin(sol*7)*.5*q;Z.rotation.x=-.25*q}
 if(k=='praia'){Z.position.set(0,.08+Math.sin(t*1.2)*.05,.05);Z.rotation.set(-.2,0,0);PR.position.set(0,.05+Math.sin(t*1.2)*.05,.0)}
 if(k=='termo'){Z.position.set(0,.12+Math.sin(t*1.1)*.04,.0);Z.rotation.set(0,Math.sin(t*.8)*.1,0);Z.scale.setScalar(.93)}
 if(k=='apaga'){Z.rotation.set(-.15-.3*u,.1,.15+.5*u);Z.position.z=-2.2*u}
 if(k=='pega'){Z.position.set(0,.05+(cat>0?Math.sin(t*2)*.03:0),0);Z.rotation.set(0,0,cat>0?.22*Math.exp(-cat*2.5)*Math.sin(cat*12):.3)}
 if(k=='fila'||k=='fim'){Z.position.x=k=='fila'?-.42:-.28}if(k=='fila'){Z.position.y=.02+Math.abs(Math.sin(t*9))*.05}
 if(k=='ufa')Z.position.x=-.0;
 ICE.visible=k=='gelo';if(ICE.visible){ICE.position.copy(Z.position);ICE.rotation.copy(Z.rotation);ICE.scale.setScalar(1.0*pop(a-.05)*(1-.0*u))}
 const col=k=='queima'?ss(.05,.5,u):k=='pega'?.45:k=='ufa'||k=='fila'||k=='fim'?.22:0,cold=k=='gelo'?.55:0,pr=pf*.45;skin.color.copy(red0).lerp(new T.Color(0xf0281c),Math.min(.8,col*.8+pr)).lerp(new T.Color(0x6ab0e8),cold);ckM.color.copy(new T.Color(0xe0805a)).lerp(new T.Color(0xf02a1c),col+pr);nose.material.color.copy(new T.Color(0xb06838)).lerp(new T.Color(0xe02010),col);
 cheek.forEach(q=>{const v=Math.max(pf*1.15,fat>.3?.85*fat:0);q.visible=v>.1;q.scale.set(.17*v,.16*v,.15*v);q.position.z=.32});HD.scale.setScalar(1+.07*fat+.05*pf);
 {let x=E_[s.x||'flat'],p=P[s.p||'idle'];if(k=='pra'&&u>.5)x=E_.worry;if(k=='solta'&&sol>1.2)x=E_.worry;if(k=='pega'&&a>1.0){x=E_.happy;p=P.nada}if(k=='pele'&&u>.5)p=P.shrug;if(k=='fila'){if(u<.17){p=P.panic;x=E_.shock}else if(u>.42){p=P.conta;x=E_.happy}}if(k=='fim')p=u<.3?P.you:u<.62?P.shrug:P.you;
  const en=ss(0,.16,a);p=p.map((q,j)=>Array.isArray(q)?q.map((v,m)=>mix(P.idle[j][m],v,.35+.65*en)*(m==0?1+.42*fat:1)):q);
  if(['sai','porta','solta','queima','vapor','cresce'].includes(k)){const w=Math.sin(t*(k=='queima'?14:k=='sai'?11:4.5))*.1;p=p.map((q,j)=>j==1?[q[0],q[1]+w,q[2]]:j==3?[q[0],q[1]-w,q[2]]:q)}
  arms(p,t,k=='gelo');AR.forEach(A=>{for(const q of[A.a,A.b]){q.scale.x*=1+.75*fat;q.scale.z*=1+.75*fat}A.sh.position.x=A.s*(.34+.22*fat);A.sh.scale.setScalar(.135*(1+.9*fat));A.e.scale.setScalar(.12*(1+.75*fat));A.h.scale.setScalar(.13*(1+.45*fat));A.th.scale.setScalar(.055*(1+.5*fat))});
  const b_=Math.sin(t*2.4)*.012;body.scale.set((1+.8*fat+.12*pf)*(1-b_*.5),1+b_+.06*fat,1+.75*fat+.12*pf);nk.scale.set(.14*(1+fat),.22,.14*(1+fat));HD.position.y=1.72+b_*1.5+(talkZ?env*.03:0)+.05*fat;
  let lk=s.look||[0,0];if(k=='sai')lk=[Math.sin(t*5)*.5,.2];if(k=='pra')lk=[Math.sin(t*2.2)*.6,.3];if(k=='prende')lk=[0,.3];if(k=='cresce')lk=[Math.sin(t*4)*.8,-.8];if(k=='explo')lk=[Math.sin(t*5)*.6,-.3];if(k=='lingua')lk=[0,-.9];if(k=='gelo')lk=[Math.sin(t*3)*.6,.1];if(k=='praia')lk=[.2,.3];if(k=='queima')lk=[.7,.8];if(k=='pega')lk=a>1?[.5,.6]:[0,0];if(k=='ufa')lk=[Math.sin(t*1.6)*.3,.3];if(k=='fila')lk=u<.17?[0,.1]:u<.42?[.7,-.1]:[0,0];if(k=='fim')lk=u<.62&&u>.3?[.6,-.2]:[0,0];
  HD.rotation.set(-lk[1]*.2+(talkZ?Math.sin(t*6)*.025:0)+(k=='apaga'?.35*u:k=='pega'&&a<1?.35*(1-a):0),lk[0]*.4+Math.sin(t*1.1)*.03,Math.sin(t*1.7)*.03+(k=='gelo'?Math.sin(t*45)*.01:0)+(k=='apaga'?.25*u:0));
  LG.forEach(l=>{const w=sp?Math.sin(t*2.6+l.s*1.5)*.13:k=='fila'&&u>.17?0:0,q=k=='praia'?.62:0,tight=k=='fila'&&u<.42?.06:0,X=l.s*(.21-tight+.12*fat);link(l.a,V(l.s*(.18+.07*fat),.5,0),V(X,.16+q*.35,.02+w+q),.145*(1+.75*fat));l.b.position.set(X,.09+q*.35,.07+w+q);l.b.rotation.x=sp?w*1.2+.25-q*1.2:0;l.b.scale.set(.18*(1+.2*fat),.15*(1+.2*fat),.27*(1+.2*fat))});
  const cl_=k=='apaga'?mix(.7,.08,ss(.2,.9,u)):k=='pega'&&a<.9?.08:1,bl=cl_<1?cl_:(t*.37+.13)%1<.045||(t*.61+.4)%1<.03?.1:1;eyes.forEach(([g,q])=>{g.visible=!OC.visible;g.scale.y=x.e*bl*(k=='prende'?1.12:1);g.scale.x=mix(1,x.e,.5);q.position.set(lk[0]*.045,lk[1]*.045,0)});brows.forEach((q,j)=>{const m=j?1:-1;q.position.y=.215+x.b+(talkZ?env*.012:0)+(OC.visible?.02:0);q.rotation.z=Math.PI/2+m*x.r});
  const held=k=='prende'&&!talkZ||k=='solta'&&sol<0;const blow=sol>0&&sol<1.15;mouth(held?.045:blow?.07:x.w*(talkZ?1-env*.18:1),held?-.01:x.s,held?0:blow?.12:k=='lingua'?.13+env*.05:talkZ?.012+env*.12:x==E_.shock?.07:x==E_.happy?.05:0);
  lin.visible=k=='lingua';if(lin.visible){lin.position.set(0,-.36+Math.sin(t*20)*.004,.44);lin.scale.set(.085,.115,.05);lin.rotation.x=.25}
  scf.visible=false;Z.updateMatrixWorld(true);
  BB.forEach((q,j)=>{q.visible=k=='lingua'||k=='pele'&&j<0;if(!q.visible)return;const v=(h2(j,2)+t*(.6+.5*h2(j,3)))%1,p=HD.localToWorld(V((h2(j,1)-.5)*.17*(1+3*v*(j%2)),-.36+.0+v*(j%2?1.0:.09),.52+.25*v*h2(j,4)));q.position.copy(p);q.scale.setScalar((j%2?.05+.11*v:.045+.04*Math.sin(v*3.14))*(1-ss(.9,1,v)));q.material.opacity=1});
  bulb.intensity=sc=='dentro'?3:0;bulb.position.set(0,3.4,1.5)}
 if(N.visible){nl.intensity=.4;N.position.y+=Math.sin(t*2.3)*.045;N.lookAt(cam.position.x*.6,cam.position.y,cam.position.z);N.rotation.z+=Math.sin(t*1.9)*.07;nb.forEach((q,j)=>{const v=talkN?.02+env*.075*(.5+.5*Math.sin(t*31+j*1.7)):.012;q.scale.set(.02,v,.012)});const q=(t*.43)%1<.04?.15:1;ne.forEach(m=>m.scale.y=.045*q)}else nl.intensity=0;
 nl.position.set(0,0,.5);
 R.render(S,cam);o.drawImage(R.domElement,0,0,W,H);
 const fl=k=='sai'?.7*Math.exp(-a*14):cat>=0?.6*Math.exp(-cat*8):0;if(fl>.01){o.fillStyle=`rgba(255,246,220,${fl})`;o.fillRect(0,0,W,H)}
 if(k=='apaga'){const r=mix(1100,210,ss(.1,1,u)),g=o.createRadialGradient(W/2,H*.42,r*.6,W/2,H*.42,r*1.5);g.addColorStop(0,'rgba(0,0,6,0)');g.addColorStop(1,'rgba(0,0,6,.96)');o.fillStyle=g;o.fillRect(0,0,W,H)}
 if(k=='teste'){o.fillStyle='rgba(190,140,60,.16)';o.fillRect(0,0,W,H);o.fillStyle='rgba(255,250,220,.35)';for(let j=0;j<3;j++)o.fillRect(h2(f/3|0,j)*W,0,2,H);for(let j=0;j<8;j++){o.beginPath();o.arc(h2(f/2|0,j+9)*W,h2(f/2|0,j+30)*H,2+3*h2(j,f),0,7);o.fill()}}
 const vg=o.createRadialGradient(W/2,H*.45,H*.3,W/2,H*.5,H*.72);vg.addColorStop(0,'rgba(5,3,25,0)');vg.addColorStop(1,'rgba(5,3,25,.34)');o.fillStyle=vg;o.fillRect(0,0,W,H);
 if(cover){txt(cover[0],W/2,1420,`900 ${cover[2]||140}px Poppins`,'#fff',30);txt(cover[1],W/2,1612,`900 ${cover[3]||150}px Poppins`,'#ffd23d',32);return}
 if(t<3.7)qbox(t,t<.3?mix(.9,1,ss(0,.3,t)):1-ss(3.5,3.7,t)*.999);
 const PL={3:['SEM AR','#3a4ab8',.1],5:['NUNCA PRENDA O AR','#d8203a',.1],7:['ATÉ 2X O VOLUME','#7a3ac8',.1],9:['MITO: VOCÊ NÃO EXPLODE','#2f8a5a',.1],11:['TESTE DA NASA, 1966','#8a6a2a',.1],13:['VOCÊ NÃO CONGELA NA HORA','#1f7fb8',.1],15:['ATÉ 120 °C NO SOL','#d8501a',.1],17:['OS TESTES INDICAM: ATÉ 90 s','#2f8a5a',.35],19:['MISSÃO FOTON-M3, 2007','#1f7f78',.1],20:['SEGUE O ZÉ','#ff3d5a',2.75],21:['CONTA NOS COMENTÁRIOS','#ff3d5a',1.6]}[i];
 if(PL)pill(PL[0],270,pop(a-PL[2])*(i==20?1+.03*Math.sin(t*7):1),PL[1],PL[0].length>21?48:PL[0].length>17?54:PL[0].length>10?62:78);
 if(i==3)crono(15*ss(0,1,a/(du*.86)),15,pop(a-.35),440,a>du*.6?'#ff5a5a':a>du*.35?'#ffd23d':'#5cf2ff');
 if(i==19){lab('TARDÍGRADO',0,2.3,0,pop(a-.45),'#fff',-40);lab('cabe em 1 mm',0,2.3,0,pop(a-.6),'#ffd23d',12);big(Math.max(1,Math.round(10*ss(1.6,2.9,a)))+(a<1.75?' dia':' dias'),1330,pop(a-1.6),'#5dff9a',100)}
 captions(i,t)};
window.shots=st;draw(0);window.ready=true;
