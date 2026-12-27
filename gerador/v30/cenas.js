/* V30: e se voce pulasse corda em cada planeta */
const CUR=!!Q.get('v');
Object.assign(P,{corda:[[-.6,.8,-.08],[-.85,.84,.12],[.6,.8,-.08],[.85,.84,.12],0,0],preso:[[-.56,.78,.02],[-.5,.5,.2],[.56,.78,.02],[.5,.5,.2],0,0],puxa:[[-.66,1.0,.18],[-.78,1.3,.42],[.62,.84,.0],[.78,.6,.2],0,0]});
/* corda listrada refeita a cada quadro, com dois cabos */
const rpM=new T.MeshStandardMaterial({map:canv(64,16,g=>{g.fillStyle='#fff';g.fillRect(0,0,64,16);g.fillStyle='#ff2d6a';g.fillRect(0,0,32,16)}),roughness:.6,emissive:0x402030,emissiveIntensity:.5});rpM.map.repeat.set(18,1);
const RP=new T.Mesh(new T.BufferGeometry(),rpM);RP.castShadow=true;RP.frustumCulled=false;S.add(RP);
const rope=(ps,r=.036,n=110)=>{RP.geometry.dispose();RP.geometry=new T.TubeGeometry(new T.CatmullRomCurve3(ps,false,'centripetal'),n,r,8);RP.visible=true};
const HN=[0,1].map(()=>{const g=new T.Group();S.add(g);link(cy(M(0xffc81f,.4),g),V(0,-.15,0),V(0,.13,0),.055);link(cy(M(0x2f6af0,.4),g),V(0,.1,0),V(0,.16,0),.06);return g});
const cabo=(i,p,d)=>{HN[i].visible=true;HN[i].position.copy(p);HN[i].quaternion.setFromUnitVectors(UP,d.clone().normalize())};
/* volta da corda em volta de um corpo: fi=0 embaixo dos pes, PI/2 na frente, PI em cima */
const gira=(ob,hx,hy,hz,fi,{rd=1,ru=2.15,rz=1.4,lag=0,inc=.35,r=.036}={})=>{const ps=[];for(let j=0;j<=26;j++){const s=j/26,c=-Math.cos(Math.PI*s),q=Math.sin(Math.PI*s),a=Math.pow(Math.max(q,0),.55),f=fi+lag*q;const cs=-Math.cos(f);ps.push(ob.localToWorld(V(hx*c*(1+inc*q),hy+cs*(cs<0?rd:ru)*a,hz*(1-a)+Math.sin(f)*rz*a)))}rope(ps,r);
 const d=ob.localToWorld(V(-hx*1.2,hy,hz)).sub(ob.localToWorld(V(-hx,hy,hz)));cabo(0,ob.localToWorld(V(-hx,hy,hz)),d);cabo(1,ob.localToWorld(V(hx,hy,hz)),d.multiplyScalar(-1))};
const enrola=(ob,k,t)=>{const ps=[];for(let j=0;j<=70;j++){const s=j/70,an=s*4.6*6.283*k+.6;ps.push(ob.localToWorld(V(Math.sin(an)*(.75+.02*Math.sin(j*3)),.34+.66*s,Math.cos(an)*(.57+.02*Math.cos(j*5)))))}const e=ps.at(-1);ps.push(e.clone().add(V(.25,.02,.1)),e.clone().add(V(.42,-.2+.05*Math.sin(t*5),.15)));rope(ps,.04,260);cabo(1,e.clone().add(V(.45,-.33+.05*Math.sin(t*5),.16)),V(-.15,1,0));cabo(0,ob.localToWorld(V(-.62,.24,.5)),V(.5,1,.2))};
const laco=(ob,t,w=1)=>{const ps=[];for(let j=0;j<=20;j++){const s=j/20,an=-2.6+s*5.2;ps.push(ob.localToWorld(V(Math.sin(an)*1.13*w,.55+.2*Math.sin(t*1.6+j*.9),.1+Math.cos(an)*.95)))}rope(ps)};
/* nave da Lua com antena que entorta */
const NV=new T.Group();S.add(NV);NV.add(FO);FO.position.set(0,1.5,0);FO.scale.setScalar(1.25);FO.rotation.y=-.25;
const mst=new T.Mesh(new T.BufferGeometry(),M(0xffc81f,.4));mst.castShadow=true;mst.frustumCulled=false;S.add(mst);
const DI=new T.Group();S.add(DI);{const q=new T.Mesh(new T.SphereGeometry(.34,32,14,0,6.2832,0,1.15),new T.MeshStandardMaterial({color:0x2fc4f0,roughness:.4,side:2}));q.rotation.x=Math.PI;q.position.y=.36;q.castShadow=true;DI.add(q);link(cy(met,DI),V(0,.02,0),V(0,.32,0),.022);el(redM,0,.34,0,.055,null,null,DI);const r=new T.Mesh(new T.TorusGeometry(.31,.025,8,40),M(0xff5a3a,.4));r.rotation.x=Math.PI/2;r.position.y=.222;DI.add(r)}
const nave=(rz,tip,quebrou)=>{NV.visible=true;NV.position.set(1.0,.62*Math.sin(Math.min(1.571,rz)),-2.2);NV.rotation.set(0,0,rz);NV.updateMatrixWorld(true);const b=NV.localToWorld(V(-.2,2.1,.52)),m=NV.localToWorld(V(-.4,3.0,1.0));mst.visible=true;const e=quebrou?NV.localToWorld(V(-.3,2.45,.75)):tip;const c=quebrou?NV.localToWorld(V(-.25,2.3,.62)):m;mst.geometry.dispose();mst.geometry=new T.TubeGeometry(new T.QuadraticBezierCurve3(b,c,e),30,.06,8);return e.clone().sub(c).normalize()};
const natTip=rz=>{NV.position.set(1.0,.62*Math.sin(Math.min(1.571,rz)),-2.2);NV.rotation.set(0,0,rz);NV.updateMatrixWorld(true);return NV.localToWorld(V(-.5,3.35,1.2))};
/* cenarios */
const Lu=mk('lua');gnd(Lu,0xa4a6b2,.7,16,31);rocks(Lu,0x868894,14,52);mts(Lu,[0x9a9ca8,0x82848f],9,22,3.6);
const Ma=mk('mar');gnd(Ma,0xc8552a,.8,6,12);rocks(Ma,0x8f3517,16,73);mts(Ma,[0xb04a22,0x8f3818],9,41,4.6);
const Pl=mk('plu');gnd(Pl,0xe2cdb0,.6,9,57);rocks(Pl,0xf0f4ff,10,19);mts(Pl,[0xf4f7ff,0xd8c0a0,0xe8eeff],11,63,4.2);
const Ch=pl(ptex((x,y,z)=>{const v=fb(x*3+1,y*3+4,z*3);let k=lm([150,146,150],[196,190,190],(v-.35)*4);return y>.72?lm(k,[150,84,66],(y-.72)*6):k},512,256),Pl,{fog:false,emissive:0x404050,emissiveIntensity:.5});Ch.position.set(-4.6,8.6,-24);Ch.scale.setScalar(2.4);Ch.castShadow=false;glow(0xfff4d8,2.2,Pl,3.9,10.8,-24,1);
const Es=sala('est',[0x4fc3b0,0x2f9f96,0xf4e8c8,0x7ad8c4],0x1c4a4a);jan(Es,-.1,2.55,-3.95,.95,M(0xf4f7ff,.4));plate('MÓDULO DA CORDA','#ff7a2a',1.5,Es,-.1,1.12,-3.93,512,110,54);
const C1=boneco(0x2f6fd0,0x4a2a18,0xe0a884);
const poe=(t,x,y,z,k,c=0xc8cad6,n=18)=>{for(let j=0;j<n;j++){const q=FM[j%26],an=j*2.4,r=(.3+1.0*k)*(.6+.6*h2(j,4));q.visible=k>0&&k<1;q.material.color.set(c);q.position.set(x+Math.cos(an)*r,y+.12+.35*k*h2(j,6),z+Math.sin(an)*r*.6);q.scale.setScalar(.3+.7*k);q.material.opacity=.55*(1-k)}};
const pts=(t,v,cor,z0=.02)=>{PT.visible=true;for(let j=0;j<64;j++){const q=(h2(j,1)+t*v)%1;sety(PT,j,mix(-3,3,h2(j,3)),mix(-.5,4.5,q),-2.5+2.8*h2(j,4),z0,z0*2.4,z0);PT.setColorAt(j,new T.Color(cor))}PT.instanceMatrix.needsUpdate=true;PT.instanceColor.needsUpdate=true};
const CF={lua:[0x04051c,0x141c50,1.1,.5,0xfff2dc,3.4,-4,6,6,0xbcd0ff,0x3a4a8a,.95,.34],mar:[0xb86a4a,0xf2c08c,0,0,0xffe8c8,3.3,-4,6,6,0xffdcc0,0x8a3a1a,1.0,.32],ven:[0xc86a10,0xffc040,0,0,0xffd890,3.0,3,7,5,0xffd890,0x9a4a10,1.15,.32],jup:[0x8a5a3a,0xf4d0a0,0,0,0xfff0d8,3.2,-3,6,6,0xffe4c4,0xa06a40,1.1,.34],plu:[0x070824,0x3a3a78,1.4,.35,0xe8f0ff,3.0,4,6,6,0xc8d0ff,0x7a6a5a,.95,.34],est:[0x070a2c,0x24307a,1,0,0xfff8ec,2.3,-1.6,3.6,6.5,0xf0fffb,0x3a8a80,1.35,.42]};
const LC_=[0,1.75,8.9,.0,1.1,0],LD=[.05,1.65,8.2,.0,1.05,0];
const DEF={
abre:{s:'lua',c:LC_,d:[0,1.75,8.75,0,1.1,0],p:'puxa',x:'shock'},
puxa:{s:'lua',c:[-.1,1.7,8.0,.02,1.08,0],d:LD,p:'puxa',x:'worry',N:[-.98,2.3,.5,.4]},
tomba:{s:'lua',c:LD,d:[.1,1.6,7.8,.0,1.05,0],p:'puxa',x:'shock'},
quebra:{s:'lua',c:[.2,1.75,8.7,0,1.1,0],d:[.1,1.65,8.0,0,1.05,0],p:'panic',x:'shock',N:[-.98,2.45,.5,.4]},
escolha:{s:'lua',c:[-.3,1.6,7.9,-.3,1.15,0],d:[-.2,1.55,7.4,-.35,1.25,0],p:'preso',x:'worry'},
pula:{s:'lua',c:[-.2,1.7,8.2,-.35,1.45,0],d:[-.2,1.7,7.9,-.35,1.45,0],p:'preso',x:'happy'},
bate:{s:'lua',c:[-.2,1.8,5.6,0,1.7,0],d:[0,1.8,5.2,0,1.7,0],N:[0,1.8,.2,1.15]},
marte:{s:'mar',c:[-.3,1.6,8.9,0,1.4,0],d:[.25,1.6,8.4,0,1.4,0],p:'corda',x:'happy',N:[-1.0,2.5,-.6,.38]},
marte2:{s:'mar',c:[.6,1.1,8.4,0,1.35,0],d:[.3,1.1,8.0,0,1.35,0],p:'corda',x:'happy'},
venus:{s:'ven',c:[-.2,1.7,8.2,0,1.1,0],d:[.2,1.6,7.5,0,1.1,0],p:'corda',x:'worry',N:[-1.0,2.6,-.5,.38]},
venus2:{s:'ven',c:[.9,1.6,7.2,0,1.1,0],d:[.6,1.5,6.7,0,1.15,0],p:'corda',x:'angry'},
jup:{s:'jup',c:[0,1.9,7.8,0,1.2,0],d:[0,1.8,7.4,0,1.2,0],p:'corda',x:'worry',N:[-.98,2.4,.2,.4]},
jup2:{s:'jup',c:[.2,2.1,7.6,0,1.2,0],d:[0,2.6,8.0,0,1.2,0],p:'fall',x:'shock'},
plutao:{s:'plu',c:[-.2,1.5,9.0,0,1.5,0],d:[.1,1.5,8.7,0,1.5,0],p:'corda',x:'happy',N:[-1.05,2.2,-.4,.38]},
conta:{s:'plu',c:[.3,1.3,8.8,0,1.4,0],d:[0,1.3,8.4,0,1.4,0],p:'corda',x:'happy'},
espaco:{s:'est',c:[-.1,1.6,7.0,0,1.25,0],d:[.05,1.55,6.3,0,1.3,0],p:'shrug',x:'worry'},
est:{s:'est',c:[.2,1.7,6.8,0,1.5,0],d:[-.1,1.6,6.4,0,1.55,0],N:[-.92,2.5,.3,.36]},
gira:{s:'est',c:[-.2,1.6,6.9,0,1.5,0],d:[.2,1.6,6.5,0,1.5,0],N:[-.95,2.75,-.3,.34]},
gira2:{s:'est',c:[.1,1.6,7.0,0,1.35,0],d:[0,1.6,6.5,0,1.35,0],p:'corda',x:'happy'},
parede:{s:'est',c:[0,1.6,7.0,.05,1.35,0],d:[.7,1.6,6.9,.95,1.35,0],p:'corda',x:'shock',N:[.05,2.85,-.4,.36]},
fim:{s:'est',c:[.6,1.5,7.0,.85,1.4,0],d:[.6,1.5,6.6,.82,1.45,0],p:'preso',x:'worry'}};
const SH=L.map(l=>({k:l.k,...DEF[l.k]}));
const st=L.map((l,i)=>i?l.t-.12:0);st.push(D.frames/D.fps);
const iq=L.findIndex(l=>l.k=='quebra'),TF=CUR?3.7:st[iq]-.15,TI=TF+1.05,TB=.76;
const ic=L.findIndex(l=>l.k=='conta'),ON=[];if(ic>=0){const f0=Math.floor(L[ic].t*24),f1=Math.ceil((L[ic].t+L[ic].d)*24);let q=9;for(let f=f0-1;f<f1;f++){const v=D.env[f]||0;if(v>.12){if(q>=3)ON.push((f-.3)/24);q=0}else if(v<.06)q++}console.warn('contagem',ON.length,ON.join(' '));
 caps[ic].flat().forEach((w,j)=>{if(ON[j]){w.a=ON[j];w.b=(ON[j+1]||f1/24)-.05}})}
const vol=t=>{let j=0;while(j<ON.length-1&&t>=ON[j+1])j++;const b=ON[j+1]??ON[j]+.7;return t<ON[0]?(t-ON[0])/.7:j+(t-ON[j])/(b-ON[j])};
/* FRAME */
window.draw=(f,cover)=>{const t=f/D.fps;let i=0;while(i<SH.length-1&&t>=st[i+1])i++;let s=SH[i],a=t-st[i],du=st[i+1]-st[i];
 if(CUR&&s.k=='venus'&&a>2.45){s={...DEF.jup2,k:'jup2',N:DEF.jup.N};a-=2.45;du-=2.45}
 if(CUR&&s.k=='fim'&&a<TB){s={...DEF.gira2,k:'gira2',c:DEF.fim.c,d:DEF.fim.c};}
 const u=cl(a/du),k=s.k,sc=s.s,env=(D.env[f]||0)*.6+(D.env[f+1]||0)*.4,e=u*(1.6-.6*u),is=(...l)=>l.includes(k);
 for(const n in sets)sets[n].visible=n==sc||(n=='bon'&&is('est','gira'));const wz=L[i].w!='n',on=t>=L[i].t-.03&&t<L[i].t+L[i].d,talkZ=wz&&on,talkN=!wz&&on;
 for(const q of[...FL_,...FM,duck,EA,AT,PT,RP,...HN,NV,mst,DI,...EST])q.visible=false;FOG.intensity=0;scf.visible=false;
 Z.visible=!!s.p;N.visible=!!s.N&&!cover;if(N.visible){N.position.set(...s.N.slice(0,3));N.scale.setScalar(s.N[3])}
 Z.scale.setScalar(1);Z.position.set(0,0,0);Z.rotation.set(0,0,0);let x=E_[s.x||'flat'],p=P[s.p||'idle'],sq=0,tk=0,air=0,shk=0,lk=[0,0],ap=null,camY=0;
 /* pulo em ciclo: devolve altura, agachamento e giro */
 const pulo=(tt,T_,ar,h,dbl)=>{const q=((tt%T_)+T_)%T_/T_,v=q/ar;let fi;if(dbl){const n=q<.25?(q-.25)/.75:q<.5?(q-.25)/.25:1+(q-.5)/.75;fi=-6.283*n}else fi=-6.283*(q-ar/2);if(v<1){air=1;Z.position.y=h*4*v*(1-v);sq=0;tk=.16*Math.sin(Math.PI*v)}else{const w=(v-1)/(1/ar-1);sq=.17*Math.sin(Math.PI*w)}return[fi,q]};
 const HX=.85,HY=.84,HZ=.12;
 if(sc=='lua'){terra(-1.5,7.0,-26,1.5,t*.1+2);Z.position.x=-.55;const fall=t<.7;const y=.55*(1-Math.min(1,t/.7)**2);
  if(is('abre','puxa','tomba','quebra')){const wr=ss(TI+.05,TI+.65,t);Z.position.y=y;air=y>.02?1:0;tk=.1*cl(y*3);sq=.2*(t>.7?Math.exp(-(t-.7)*4)*cl((t-.7)*12):0);
   const pu=t>.95&&t<TI?Math.abs(Math.sin((t-.95)*5.2)):0;if(pu&&t<TF){Z.position.x-=.10*pu;Z.rotation.z=.09*pu;sq+=.07*pu}
   const rz=t<TF?.02+.05*ss(.6,.9,t)+.05*ss(1,TF,t)*(1+pu)+.10*ss(TF-2.2,TF,t):mix(.24,1.53,cl((t-TF)/1.05)**2.2)-(t>TI?.06*Math.abs(Math.sin((t-TI)*9))*Math.exp(-(t-TI)*4):0);
   const nt=natTip(rz),brk=t>=TI,boot=V(Z.position.x+.2,Z.position.y+sq+.08,.3);const bend=.52+.16*ss(.3,.8,t)+.07*pu+.1*ss(1,TF,t);let tip=nt.lerp(boot.clone().add(V(.75,.55,-.15)),t<TF?bend:mix(bend,.72,cl((t-TF)/1.05)));
   const d=nave(rz,tip,brk);
   if(!brk){DI.visible=true;DI.position.copy(tip);DI.quaternion.setFromUnitVectors(UP,d);DI.scale.setScalar(1.25);
    Z.rotation.z||0;Z.updateMatrixWorld(true);const Lh=Z.localToWorld(V(...p[1])),bL=V(Z.position.x-.23,boot.y,.32),bR=V(Z.position.x+.23,boot.y,.32);
    const ps=[Lh,Lh.clone().lerp(bL,.5).add(V(-.12,-.1,.1)),bL.clone().add(V(-.19,.02,-.05))];for(let j=0;j<=22;j++){const an=-1.57+j/22*6.283*2.25;ps.push(V(Z.position.x+Math.sin(an)*.44,boot.y+.02+.1*j/22,.09+Math.cos(an)*.37))}ps.push(tip.clone().lerp(bR,.5).add(V(0,-.05+.03*Math.sin(t*40)*pu,.1)),tip);rope(ps,.036,240);cabo(0,Lh,V(-.4,1,.2));cabo(1,tip.clone().add(V(.03,-.2,.08)),V(0,1,0))}
   else{shk=.07*Math.exp(-(t-TI)*5);const w=wr;DI.visible=true;const q=cl((t-TI)/1.0);DI.position.set(mix(-.3,.75,q),.12+1.5*4*q*(1-q)*.55,mix(-.8,.55,q));DI.rotation.set(q*5.2+.55,0,q*7-.4);if(q>=1)DI.rotation.set(.5,0,6.6);
    poe(t,-.7,0,-1.9,cl((t-TI)/1.3));if(w>.02){Z.rotation.z=.12*Math.sin(t*16)*(1-w);p=P.preso;Z.updateMatrixWorld(true);ap=()=>enrola(Z,w,t)}}
   lk=t<TF?(k=='abre'?[.55,.25]:[.6,-.5]):t<TI?[.7,.5]:[-.2,-.8];if(k=='abre'&&t>1.6)lk=[.6,-.6]}
  else if(k!='bate'){nave(1.53,V(0,0,0),true);DI.visible=true;DI.position.set(.75,.12,.55);DI.rotation.set(.5,0,6.6);
   if(k=='escolha'){Z.rotation.z=.07*Math.sin(t*9)*Math.exp(-a*.7);lk=a<1.5?[.3,-.9]:[0,.05]}else{const v=cl(a/.8);Z.position.y=.5*4*v*(1-v);air=1;tk=.1}
   ap=()=>enrola(Z,1,t)}
  else nave(1.53,V(0,0,0),true)}
 if(sc=='mar'){if(k=='marte'){const T_=1.12,g=pulo(t-st[i]+.15,T_,.76,.52);ap=()=>gira(Z,HX,HY,HZ,g[0],{rd:.84+Z.position.y*.5});poe(t,0,0,.1,g[1]>.76?(g[1]-.76)/.24*.5:.5+g[1]*.8,0xe08a5a,12);lk=[0,.1]}
  else{const g=pulo(t-st[i]+.05,1.0,.75,.5,1);ap=()=>gira(Z,HX,HY,HZ,g[0],{rd:.84+Math.max(.0,Z.position.y*.5)});poe(t,0,0,.1,g[1]>.75?(g[1]-.75)/.25*.5:.5+g[1]*.8,0xe08a5a,12);lk=[0,.1]}}
 if(sc=='ven'){const fi=k=='venus'?mix(2.75,1.75,ss(.0,1,u)):1.02-.14*u+.05*Math.sin(t*9),lag=k=='venus'?.35+.3*u:.12+.05*Math.sin(t*7);sq=k=='venus2'?.06+.05*Math.abs(Math.sin(t*6)):.0;if(k=='venus2'){Z.rotation.x=.10+.03*Math.sin(t*6);Z.rotation.y=-.45}p=p.map((q,j)=>j==1||j==3?[q[0],.88,.38]:q);ap=()=>gira(Z,HX,.88,.38,fi,{lag,rz:1.35,ru:2.0});lk=k=='venus2'?[.1,.0]:[.2,.35];pts(t,.05,0xffe8a0,.022)}
 if(sc=='jup'){for(const[j,g]of puffs.entries()){if(k=='jup'){g.position.set((j%7-3)*1.0,-.62-.5*h2(j,3)-(j%3)*.25+.04*Math.sin(t+j),1-(j/7|0)*1.4);g.scale.setScalar(1)}else{const v=(h2(j,1)+t*.85)%1;const X=(h2(j,2)-.5)*9;g.position.set(X,mix(-6,8,v),-3-6*h2(j,3));g.scale.setScalar(.8)}}JB.visible=k=='jup';
  if(k=='jup'){const d=ss(.55,1,u);Z.position.y=-.45*d;ap=()=>gira(Z,HX,HY,HZ,3.0-.4*Math.sin(t*3),{});lk=[0,-.9]}else{Z.position.set(.05*Math.sin(t*9),.1,0);Z.rotation.set(0,.2*Math.sin(t*2),.22*Math.sin(t*3.1));shk=.015;tk=.12+.05*Math.sin(t*12);ap=()=>{const l=Z.localToWorld(AR[0].h.position.clone()),r=Z.localToWorld(AR[1].h.position.clone()),ps=[];for(let j=0;j<=16;j++){const s_=j/16,q=Math.sin(Math.PI*s_);ps.push(l.clone().lerp(r,s_).add(V(.18*Math.sin(t*14+j*.9)*q,1.35*Math.pow(q,.6),-.15*q)))}rope(ps);cabo(0,l,V(0,1,0));cabo(1,r,V(0,1,0))};lk=[.2,-.8];pts(t,1.1,0xfff4dc,.03)}}
 if(sc=='plu'){duck.visible=true;duck.position.set(1.02,.33,-1.1);duck.rotation.set(0,-2.6,0);duck.scale.setScalar(1.25);
  if(k=='plutao'){const v=cl((a-.25)/3.2);Z.position.y=1.15*4*v*(1-v);air=v>0&&v<1?1:0;tk=.14*Math.sin(Math.PI*v);sq=a<.25?.18*Math.sin(Math.PI*a/.25):0;ap=()=>gira(Z,HX,HY,HZ,2.4+6.283-(6.283*1.5+2.4-3.1416+.0)*0-v*6.283*2-.0,{rd:.84+Math.min(.4,Z.position.y*.5)})}
  else{const n=.71,v=cl((a-.06)/(Math.min(du,4.35)-.12));Z.position.y=1.25*4*v*(1-v);air=1;tk=.15;ap=()=>gira(Z,HX,HY,HZ,-6.283*vol(t-.12),{rd:.84+Math.min(.4,Z.position.y*.5)})}camY=Z.position.y*.6;lk=[0,.1]}
 if(sc=='est'){const fl=.05*Math.sin(t*1.7);
  if(CUR&&k=='gira'){duck.visible=true;duck.position.set(.98,2.75+.05*Math.sin(t*2),-.6);duck.rotation.set(.3,-2.6,.3*Math.sin(t*1.4));duck.scale.setScalar(1.05)}
  if(k=='espaco'){Z.position.set(0,.2+fl,0);Z.rotation.z=.1*Math.sin(t*1.3);tk=.1+.06*Math.sin(t*2);ap=()=>laco(Z,t);lk=[.1,-.5]}
  if(k=='est'){C1.position.set(.12,.2+fl,0);C1.scale.setScalar(1.45);C1.rotation.set(.05,.15*Math.sin(t*.9),.1*Math.sin(t*1.2));const w=.08*Math.sin(t*2);C1.userData.set([[[-.2,.75,0],[-.42,.65,.15],[-.55,.85+w,.25]],[[.2,.75,0],[.42,.65,.15],[.55,.85-w,.25]],[[-.12,.25,0],[-.16,-.02,.12],[-.18,-.3,.02+w]],[[.12,.25,0],[.16,-.02,.12],[.18,-.3,.02-w]]]);ap=()=>{const ps=[];for(let j=0;j<=18;j++){const q=j/18;ps.push(C1.localToWorld(V(mix(-.55,.55,q),.85-1.0*Math.sin(Math.PI*q)+.07*Math.sin(t*2.2+j*.8)+w*(1-2*q),.25+.32*Math.sin(Math.PI*q)+.08*Math.sin(j+t*1.7))))}rope(ps);cabo(0,ps[0],V(0,1,.2));cabo(1,ps[18],V(0,1,.2))}}
  if(k=='gira'){C1.position.set(.05,.2+fl,0);C1.scale.setScalar(1.45);const g=ss(.32,.45,u);C1.rotation.set(-.08,.12*Math.sin(t),mix(.12*Math.sin(t*3),.1*Math.sin(t),g));const kk=a<1.0?.18*Math.abs(Math.sin(a*9)):0;C1.userData.set([[[-.2,.75,0],[-.42,.62,.02],[-.6,.55,.1]],[[.2,.75,0],[.42,.62,.02],[.6,.55,.1]],[[-.12,.25,0],[-.17,mix(-.02,.28,g)+kk,mix(.12,.34,g)],[-.16,mix(-.3,.02,g)+kk,mix(.02,.3,g)]],[[.12,.25,0],[.17,mix(-.02,.28,g)+kk,mix(.12,.34,g)],[.16,mix(-.3,.02,g)+kk,mix(.02,.3,g)]]]);const A=Math.max(0,a-du*.36);ap=()=>gira(C1,.6,.55,.1,g<.5?.0+.5*Math.sin(a*8):.0-A*7.5,{rd:.95,ru:1.25,rz:.95,inc:.25,r:.032})}
  if(is('gira2','parede')){const px=k=='parede'?mix(0,1.12,ss(.1,1,u)):0;Z.position.set(px,.35+fl,0);Z.rotation.z=(k=='parede'?-.3*u:.1*Math.sin(t*2));tk=.42;const A=k=='parede'?st[i]-st[i-1]+a:a;ap=()=>gira(Z,HX,HY,HZ,-A*(11)-.6,{rd:1.02,ru:2.0,rz:1.25,inc:.2});shk=.006;lk=k=='parede'?[1,.1]:[0,.1];if(CUR){Z.position.x=mix(.3,1.12,cl(a/TB));Z.rotation.z=-.3*cl(a/TB)}}
  if(k=='fim'){const aa=CUR?a-TB:a;Z.position.set(1.0-.14*ss(0,.8,aa),.3+fl,.1);Z.rotation.z=-.22+.05*Math.sin(t*2);shk=.09*Math.exp(-aa*6);tk=.12;ap=()=>enrola(Z,1,t);EST.forEach((q,j)=>{q.visible=true;const an=t*3.2+j*1.2566;const h=V(Math.cos(an)*.78,2.5+.06*Math.sin(an*2),Math.sin(an)*.6);q.position.copy(Z.localToWorld(h));q.scale.setScalar(1.3);q.rotation.set(0,t*2,0)});lk=aa<.9?[.6*Math.sin(t*9),.6*Math.cos(t*9)]:[-.2,.05];if(aa<.5)x=E_.shock}}
 const cp=s.c.map((v,j)=>mix(v,s.d[j],e)),po=V(cp[0],cp[1]+camY,cp[2]),lo=V(cp[3],cp[4]+camY,cp[5]);if(cover){po.set(.1,2.0,8.9);lo.set(.05,1.75,0)}po.sub(lo).multiplyScalar(1.08).add(lo);if(!is('gira2','puxa','fim'))po.lerp(lo,.1*Math.exp(-a*7)*(i?1:0));if(sc=='est')po.z=Math.min(po.z,7.3);
 po.x+=Math.sin(t*61)*shk+Math.sin(t*.9)*.03;po.y+=Math.cos(t*53)*shk+Math.sin(t*.7)*.02;cam.position.copy(po);cam.up.set(Math.sin(t*.8)*.02,1,0);cam.lookAt(lo);cam.updateMatrixWorld();sky.position.copy(cam.position);
 const c=CF[sc];U.a.value.set(c[0]);U.b.value.set(c[1]);U.s.value=c[2];U.n.value=c[3];U.t.value=t;U.be.value=0;key.color.set(c[4]);key.intensity=c[5];key.position.set(c[6],c[7],c[8]);key.target.position.set(0,1,0);hemi.color.set(c[9]);hemi.groundColor.set(c[10]);hemi.intensity=c[11];S.environmentIntensity=c[12];S.fog=sc=='mar'?new T.Fog(0xf2c08c,16,60):sc=='ven'?new T.Fog(0xffb848,11,44):sc=='jup'?new T.Fog(0xf4d0a0,14,50):null;rim.color.set(0xa8c0ff);rim.intensity=1.5;lamp.intensity=.4;nl.distance=3;
 if(k=='fim'&&a>du-1.35){}
 const en=ss(0,.16,a);p=p.map((q,j)=>Array.isArray(q)?q.map((v,m)=>mix(P.idle[j][m],v,i==0||s.p=='corda'||s.p=='preso'?1:.35+.65*en)):q);arms(p,t,shk>.03);
 if(Z.visible){const b_=Math.sin(t*2.4)*.012;Z.position.y-=sq;body.scale.set(1-b_*.5,1+b_,1);HD.position.y=1.72+b_*1.5+(talkZ?env*.03:0);
  HD.rotation.set(-lk[1]*.2+(talkZ?Math.sin(t*6)*.025:0),lk[0]*.42+cam.position.x*.1+Math.sin(t*1.1)*.03,Math.sin(t*1.7)*.03);
  LG.forEach(l=>{l.b.position.set(l.s*.21,.09+sq+tk,.07+tk*.5);l.b.rotation.x=air?.25:0;const kn=V(l.s*(.2+sq*.5),.34+sq*.5+tk*.6,.1+sq*1.1+tk*.7);link(l.a,V(l.s*.18,.56,0),V(l.b.position.x,l.b.position.y+.06,l.b.position.z-.03).lerp(kn,sq||tk?.25:0),.145)});
  const bl=(t*.37+.13)%1<.045||(t*.61+.4)%1<.03?.1:1;eyes.forEach(([g,q])=>{g.scale.y=x.e*(i==0&&a<.3?1:bl);g.scale.x=mix(1,x.e,.5);q.position.set(lk[0]*.045,cl(lk[1],-1,1)*.045,0)});brows.forEach((q,j)=>{const m=j?1:-1;q.position.y=.215+x.b+(talkZ?env*.012:0);q.rotation.z=Math.PI/2+m*x.r});
  mouth(x.w*(talkZ?1-env*.18:1),x.s,talkZ?.012+env*.12:x==E_.shock?.07:x==E_.happy?.05:0);cheek.forEach(q=>q.visible=false)}
 Z.updateMatrixWorld(true);C1.updateMatrixWorld(true);C1.visible=is('est','gira');if(ap)ap();
 if(N.visible){nl.intensity=.4;N.position.y+=Math.sin(t*2.3)*.045;N.lookAt(mix(N.position.x,cam.position.x,.8),cam.position.y,cam.position.z);N.rotation.z+=Math.sin(t*1.9)*.07;nb.forEach((q,j)=>{const v=talkN?.02+env*.075*(.5+.5*Math.sin(t*31+j*1.7)):.012;q.scale.set(.02,v,.012)});const q=(t*.43)%1<.04?.15:1;ne.forEach(m=>m.scale.y=.045*q)}else nl.intensity=0;nl.position.set(0,0,.5);
 R.render(S,cam);o.drawImage(R.domElement,0,0,W,H);
 const vg=o.createRadialGradient(W/2,H*.45,H*.3,W/2,H*.5,H*.72);vg.addColorStop(0,'rgba(5,3,25,0)');vg.addColorStop(1,'rgba(5,3,25,.25)');o.fillStyle=vg;o.fillRect(0,0,W,H);
 if(cover){txt(cover[0],W/2,290,`900 ${cover[2]||140}px Poppins`,'#fff',30);txt(cover[1],W/2,460,`900 ${cover[3]||150}px Poppins`,'#ffd23d',32);return}
 if(t<3.4)qbox(t,t<.3?mix(.92,1,ss(0,.3,t)):1-ss(3.2,3.4,t)*.999);
 const sub=(s,y=400)=>txt(s,W/2,y,'800 50px Poppins','#fff',14),A_='#e0701a',B_='#2a5ad8';
 const barras=k0=>{if(k0<=0)return;o.save();o.translate(W/2,290);[['TERRA',-170,54,'#5ac0ff'],['MARTE',170,143,'#ff7a3d']].forEach(([n,X,h,co],j)=>{const g=h*ss(j*.35,.4+j*.35,k0);o.fillStyle=co;o.strokeStyle='#0a0722';o.lineWidth=12;o.beginPath();o.roundRect(X-62,-g,124,g,18);o.stroke();o.fill();txt(n,X,62,'900 52px Poppins','#fff',14)});o.restore()};
 if(k=='puxa'&&CUR&&a>1.0||k=='quebra'){big('6x MENOS',300,pop(a-1.25),'#ffd23d',150);if(a>1.35)sub('GRAVIDADE QUE NA TERRA',385)}
 if(k=='escolha')opc('PULA','SÓ BATE',pop(a-1.35),-1,A_,B_);if(k=='pula')opc('PULA','SÓ BATE',1,0,A_,B_);if(k=='bate')opc('PULA','SÓ BATE',1,1,A_,B_);
 if(k=='marte'){if(a<2.0)pill('LUA: AQUECIMENTO',270,pop(a-.3),'#6a6f8a',62);else barras(a-2.2)}
 if(k=='marte2')big(`${a<.27?0:a<.52||(a<1.2)?(a<.52?1:2):a<1.27?0:a<1.45?1:2}`,290,1,'#ffd23d',210);
 if(k=='venus')CUR?pill('VÊNUS',270,pop(a-.1),'#d8661a',84):(a<1.5?pill('VÊNUS',270,pop(a-.1),'#d8661a',84):(big('50x',310,pop(a-1.6),'#ffd23d',180),sub('MAIS AR NO CAMINHO',400)));
 if(k=='jup'||k=='jup2'&&CUR)pill('SEM CHÃO!',270,pop(a-.25),'#ff3d5a',84);
 if(k=='plutao'){const v=cl((a-.25)/3.2);pill('PLUTÃO',210,pop(a-.1),'#7a5ad0',70);if(a>.25)big(`${(v*3.2).toFixed(1).replace('.',',')} s`,420,1,'#ffd23d',150)}
 if(k=='conta'){const q=vol(t),n=Math.floor(q)+1;if(n>0&&n<7)big(String(n),300,pop(t-ON[n-1]+.06),'#ffd23d',230)}
 if(k=='est'){big('2002',310,pop(a-1.05),'#ffd23d',180);if(a>1.15)sub('ACONTECEU DE VERDADE')}
 if(k=='gira'){a<du*.3?pill('PULAR: NÃO DEU',270,pop(a-(CUR?.8:.15)),'#ff3d5a',70):pill('GIRAR: DEU!',270,pop(a-du*.42),'#1f9a5a',78)}
 if(k=='fim'){const m=CUR?1.25:du-1.45;if(a>.55&&a<m&&!CUR)pill('SEGUE O ZÉ',270,pop(a-.55)*(1+.03*Math.sin(t*7)),'#ff3d5a',78);if(a>=m)opc('PULA','SÓ BATE',pop(a-m),CUR&&a>m+.8?-1:0,A_,B_)}
 captions(i,t)};
window.shots=st;draw(0);window.ready=true;
