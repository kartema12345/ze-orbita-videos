/* V33: e se voce escovasse os dentes no espaco */
const CUR=!!Q.get('v');
Object.assign(P,{escova:[[-.62,.86,.22],[-.26,.8,.5],[.68,1.08,.34],[.42,1.41,.7],0,0],escova2:[[-.6,.8,.05],[-.62,.52,.28],[.68,1.08,.34],[.42,1.46,.7],0,0],pega:[[-.62,.95,.25],[-.6,1.35,.5],[.74,1.12,.3],[1.02,1.4,.62],0,0],solto:[[-.72,1.1,.05],[-.98,1.36,.2],[.72,1.1,.05],[.98,1.36,.2],0,0],mostra:[[-.6,.8,.05],[-.6,.52,.28],[.62,1.0,.4],[.6,1.42,.72],0,0]});
/* pescoco (sem capacete) */
{const c=cy(skin,body);c.scale.set(.16,.2,.16);c.position.y=1.27}
/* pasta em cobra, listrada */
const pkM=new T.MeshStandardMaterial({map:canv(64,64,g=>{['#ffffff','#19c79a','#ffffff','#ff3d5a'].forEach((c,i)=>{g.fillStyle=c;g.fillRect(0,i*16,64,16)})}),roughness:.35,emissive:0x203830,emissiveIntensity:.35});
const CO=new T.Mesh(new T.BufferGeometry(),pkM);CO.castShadow=true;CO.frustumCulled=false;S.add(CO);const CP=el(pkM,0,0,0,.1,.1,.1,S);
const cobra=(ps,k,r,t)=>{const c=new T.CatmullRomCurve3(ps.map((p,j)=>p.clone().add(j?V(.035*Math.sin(t*2.6+j*1.3),.035*Math.cos(t*2.2+j),.02*Math.sin(t*3+j)):V(0,0,0))),false,'centripetal'),q=[],n=60;for(let j=0;j<=n;j++)q.push(c.getPoint(j/n*k));CO.geometry.dispose();CO.geometry=new T.TubeGeometry(new T.CatmullRomCurve3(q),220,r,12);CO.visible=CP.visible=true;CP.position.copy(q[n]);CP.scale.setScalar(r*1.12)};
/* tubo de pasta */
const TB=new T.Group();S.add(TB);{const m=M(0x2f6af0,.35);const g=new T.Mesh(new T.CylinderGeometry(.13,.13,.5,28),m);g.castShadow=true;TB.add(g);const f=rb(m,.36,.1,.05,.02,0,-.3,0,TB);const n=new T.Mesh(new T.CylinderGeometry(.06,.13,.1,24),whi);n.position.y=.3;TB.add(n);link(cy(redM,TB),V(0,.33,0),V(0,.4,0),.055);const l=new T.Mesh(new T.CylinderGeometry(.134,.134,.3,40,1,true),new T.MeshStandardMaterial({map:sgn('PASTA|PASTA','#ffffff',1024,256,130,'#2f6af0'),roughness:.4}));{const q=canv(1024,256,g=>{g.fillStyle='#fff';g.fillRect(0,0,1024,256);g.fillStyle='#19c79a';g.fillRect(0,0,1024,40);g.fillStyle='#ff3d5a';g.fillRect(0,216,1024,40);g.fillStyle='#2f6af0';g.font='900 120px Poppins';g.textAlign='center';for(let i=0;i<2;i++)g.fillText('PASTA',256+i*512,170)});l.material.map=q}TB.add(l)}
/* escova */
const esc=(c,velha)=>{const g=new T.Group();S.add(g);const m=M(c,.35);link(cy(m,g),V(0,-.42,0),V(0,.1,0),.04);link(cy(m,g),V(0,.1,0),V(0,.42,0),.028);rb(m,.1,.26,.05,.02,0,.44,0,g);const w=M(0xffffff,.6),b=M(velha?0xd8c89a:0x7ad8ff,.6);for(let i=0;i<4;i++)for(const x of[-1,1]){const q=cy(i%2?b:w,g);link(q,V(x*.025,.35+i*.055,.02),velha?V(x*(.11+.04*h2(i,x+3)),.33+i*.07+.05*(h2(i,x)-.5),.12):V(x*.025,.35+i*.055,.13),.024)}return g};
const EV=esc(0xffb81f),EB_=esc(0xb08a4a,true),E8=[0xff4a6a,0x2f9af0,0x3ad07a,0xffb81f,0xa45aff,0xff7a2a,0x19c7c7,0xff6ab8].map(c=>esc(c));
/* espuma: grupos de bolinhas */
const esM=M(0xffffff,.5,{emissive:0x9ab0d8,emissiveIntensity:.28});const espu=(p,n,r,s,f=1,sd_=1)=>{const g=new T.Group();p.add(g);for(let i=0;i<n;i++){const y=1-2*(i+.5)/n,a=i*2.4,q=Math.sqrt(1-y*y);el(esM,Math.cos(a)*q*r,y*r,Math.sin(a)*q*r*f,s*(.7+.6*h2(i,sd_)),null,null,g)}el(esM,0,0,0,r,r,r*f,g);return g};
const FB=espu(S,26,.15,.09),FH=espu(S,16,.11,.07,1,4),FX=[0,1,2,3,4,5].map(i=>espu(S,9,.06,.045,1,i+6));
const QX=new T.Group();HD.add(QX);for(let i=0;i<9;i++){const a=-1.15+2.3*i/8;el(esM,Math.sin(a)*.27,-.33-.07*Math.cos(a),.33*Math.cos(a)+.09,.05+.028*h2(i,2),null,null,QX)}
const GO=new T.InstancedMesh(new T.SphereGeometry(1,14,10),esM,120);GO.frustumCulled=false;S.add(GO);
/* cafe em saquinho */
const CF_=new T.Group();S.add(CF_);{rb(M(0x7a4a2a,.45),.42,.55,.12,.06,0,0,0,CF_);plate('CAFÉ','#fff3d8',.36,CF_,0,.03,.065,256,130,82,'#6a3a1a');link(cy(redM,CF_),V(.08,.26,0),V(.14,.52,.02),.022)}
/* tablet com espuma */
const TA=new T.Group();S.add(TA);{rb(dk,.86,.62,.05,.04,0,0,0,TA);const q=new T.Mesh(new T.PlaneGeometry(.76,.52),bas(0xffffff,{map:canv(380,260,g=>{g.fillStyle='#0f6a9a';g.fillRect(0,0,380,260);g.fillStyle='#fff';g.font='900 42px Poppins';g.textAlign='center';g.fillText('MISSÃO',190,60);g.fillText('SORRISO',190,108);g.fillStyle='#ffd23d';g.fillRect(50,150,280,26);g.fillStyle='#7affc8';g.fillRect(50,196,180,26)})}));q.position.z=.03;TA.add(q)}
const TF_=new T.Group();TA.add(TF_);for(let i=0;i<34;i++){const a=i*2.4,r=.3*Math.sqrt(i/34);el(esM,Math.cos(a)*r*1.1,Math.sin(a)*r*.8,.06,.05+.045*h2(i,3),null,.05,TF_)}for(const[x,y]of[[.33,.2],[-.34,-.2],[.36,-.16]])el(esM,x,y,.05,.05,.05,.03,TF_);
/* salas */
const Hi=sala('hig',[0xff9fba,0xf6e6ee,0xf07a9c,0xffcfdc],0x7a2a4a),Cb=sala('cab',[0x5a86e8,0x7aa6f4,0xe6eeff,0x3f63c4],0x1a2a6a);jan(Cb,0,2.75,-3.95,.95,M(0xffc81f,.4));
{rb(M(0x19b48c,.4),1.24,1.62,.1,.08,.86,1.95,-1.6,Hi);const m=new T.Mesh(new T.PlaneGeometry(1.04,1.42),new T.MeshBasicMaterial({toneMapped:false,map:canv(260,360,g=>{const a=g.createLinearGradient(0,0,260,360);a.addColorStop(0,'#dff6ff');a.addColorStop(.5,'#a8dcf4');a.addColorStop(1,'#7ab8e0');g.fillStyle=a;g.fillRect(0,0,260,360);g.fillStyle='rgba(255,255,255,.6)';for(const x of[20,70]){g.beginPath();g.moveTo(x+90,0);g.lineTo(x+120,0);g.lineTo(x-60,360);g.lineTo(x-90,360);g.fill()}})}));m.position.set(.86,1.95,-1.54);Hi.add(m);for(const y of[.75,3.0])link(cy(met,Hi),V(.86,y+(y<1?.35:-.2),-1.65),V(.86,y,-4),.04)}
const SP_=new T.Group();Hi.add(SP_);SP_.position.set(.86,1.86,-1.5);{const ps=[];for(let i=0;i<=90;i++){const a=i*.21,r=.05+.0034*i;ps.push(V(Math.cos(a)*r,Math.sin(a)*r,.05+.05*(1-i/90)))}const q=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(ps),260,.062,10),pkM);q.castShadow=true;SP_.add(q);for(const[x,y,s]of[[-.34,.42,.08],[.36,.36,.06],[.38,-.4,.09],[-.3,-.44,.06]])el(pkM,x,y,.02,s,s,.05,SP_)}
/* banheiro de casa, com pia */
const Ca=mk('casa');{const tl=canv(512,512,g=>{g.fillStyle='#fff6d8';g.fillRect(0,0,512,512);for(let y=0;y<4;y++)for(let x=0;x<4;x++){g.fillStyle=(x+y)%2?'#ffd86a':'#ffe9a6';g.beginPath();g.roundRect(x*128+5,y*128+5,118,118,10);g.fill()}});tl.repeat.set(3,2.4);const w=new T.Mesh(new T.PlaneGeometry(9,7),new T.MeshStandardMaterial({map:tl,roughness:.4}));w.position.set(0,2.6,-1.9);w.receiveShadow=true;Ca.add(w);const f=new T.Mesh(new T.PlaneGeometry(9,8),M(0x4ab8c8,.5));f.rotation.x=-Math.PI/2;f.position.z=1.6;f.receiveShadow=true;Ca.add(f)}
const mkPia=(p,m,mt)=>{const g=new T.Group();p.add(g);const b=new T.Mesh(new T.SphereGeometry(.52,40,20,0,6.2832,1.5708,1.45),m);b.scale.set(1,.62,.8);b.position.y=1.06;g.add(b);const r=new T.Mesh(new T.TorusGeometry(.52,.06,12,48),m);r.rotation.x=Math.PI/2;r.scale.y=.8;r.position.y=1.06;g.add(r);const c=new T.Mesh(new T.CylinderGeometry(.13,.2,.85,24),m);c.position.y=.4;g.add(c);const a=(u,v)=>link(cy(mt,g),u,v,.045);a(V(0,1.08,-.42),V(0,1.42,-.42));a(V(0,1.42,-.42),V(0,1.44,-.1));a(V(0,1.44,-.1),V(0,1.36,-.08));return g};
const wm=M(0xffffff,.2,{side:2}),PI=mkPia(Ca,wm,met);PI.position.set(.55,0,.35);const gm_=new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.5,depthWrite:false,side:2}),PG=mkPia(S,gm_,gm_);PG.traverse(q=>q.castShadow=false);
const AG=cy(M(0x6ac8ff,.1,{transparent:true,opacity:.75}),Ca);{rb(M(0x2f8af0,.4),1.0,1.2,.08,.05,.55,2.45,-1.84,Ca);const m=new T.Mesh(new T.PlaneGeometry(.86,1.05),bas(0xcdeeff));m.position.set(.55,2.45,-1.79);Ca.add(m);rb(M(0xff6a8a,.9),.55,.9,.08,.04,-1.15,1.7,-1.82,Ca)}
/* bonecos */
const B1=boneco(0x2fb48a,0x3a2014,0xd8a07a),B2=boneco(0xe85a7a,0x1c1420,0x8a5a3c);
const TW=new T.Mesh(new T.PlaneGeometry(.62,.62,16,16),new T.MeshStandardMaterial({color:0xffffff,map:canv(128,128,g=>{for(let i=0;i<8;i++){g.fillStyle=i%2?'#fff':'#ffb81f';g.fillRect(0,i*16,128,16)}}),side:2,roughness:.95}));S.add(TW);
const HAT=new T.Mesh(new T.ConeGeometry(.1,.26,24),new T.MeshStandardMaterial({map:canv(64,64,g=>{for(let i=0;i<4;i++){g.fillStyle=i%2?'#ff3d8a':'#ffd23d';g.fillRect(0,i*16,64,16)}}),roughness:.6}));S.add(HAT);
const Fo=mk('fora');
const CFP={hig:[0x3a1430,0x7a2a4a,0,0,0xfff6ee,2.5,-2.0,5.5,6.5,0xfff0f6,0xb06a88,1.25,.4],cab:[0x0a1440,0x1a2a6a,0,0,0xfff6e8,2.5,-2,5.5,6.5,0xeef4ff,0x4a64b0,1.25,.4],casa:[0xffe9a6,0xfff6d8,0,0,0xfff4e0,2.7,-2.6,5.5,6,0xffffff,0xc8a860,1.15,.36],fora:[0x030212,0x0c0a34,2.2,.9,0xfff4e4,3.1,-3.5,4,5,0xb0c0ff,0x2a3a8a,.85,.28]};
const H1=[0,1.65,7.2,.02,1.3,0],H2=[.05,1.6,6.7,.05,1.3,0];
const DEF={
abre:{s:'hig',c:H1,d:H2,p:'escova',x:'shock'},
cobra:{s:'hig',c:[.05,1.6,6.6,.08,1.34,0],d:[.12,1.62,6.3,.14,1.38,0],p:'escova',x:'worry',N:[-.78,2.42,.2,.36]},
espelho:{s:'hig',c:[.2,1.7,7.0,.1,1.4,0],d:[.25,1.7,6.5,.14,1.42,0],p:'panic',x:'shock'},
pia:{s:'hig',c:[-.1,1.7,7.0,0,1.35,0],d:[.1,1.65,6.7,0,1.35,0],p:'shrug',x:'worry',N:[-.82,2.55,.2,.4]},
cospe:{s:'hig',c:[0,1.7,6.8,-.08,1.4,0],d:[-.1,1.7,6.4,-.12,1.42,0],p:'hips',x:'smug',N:[-.8,2.5,.1,.4]},
tablet:{s:'hig',c:[-.2,1.9,5.6,-.1,1.72,0],d:[-.05,1.85,4.7,-.02,1.7,0],N:[0,2.4,.2,.9]},
escolha:{s:'hig',c:[.05,1.7,6.6,0,1.4,0],d:[0,1.65,6.1,0,1.42,0],p:'escova2',x:'worry'},
depois:{s:'hig',c:[0,1.65,5.6,0,1.5,0],d:[0,1.65,5.3,0,1.5,0],p:'mostra',x:'smug'},
antes:{s:'hig',c:[-.2,1.9,5.3,0,1.72,0],d:[.05,1.85,4.9,0,1.72,0],N:[0,2.35,.2,.9]},
toalha:{s:'cab',c:[-.2,1.7,7.0,0,1.35,0],d:[.15,1.65,6.5,0,1.35,0],N:[0,3.0,-.8,.34]},
eca:{s:'cab',c:[.1,1.75,5.9,0,1.5,0],d:[0,1.75,5.4,0,1.55,0],p:'cheeks',x:'shock'},
casa:{s:'casa',c:[-.3,1.8,7.0,.02,1.3,0],d:[.1,1.75,6.4,.05,1.3,0],p:'escova2',x:'happy',N:[-.85,2.62,-.3,.38]},
viagem:{s:'fora',c:[-.3,1.9,8.0,0,1.5,0],d:[.3,1.7,7.2,0,1.5,0]},
mapa:{s:'cab',c:[.1,1.7,6.9,0,1.5,0],d:[0,1.7,6.4,0,1.5,0],p:'escova2',x:'happy'},
escovas:{s:'cab',c:[-.2,1.7,7.0,0,1.35,0],d:[.2,1.7,6.6,0,1.35,0],N:[0,1.35,-.2,.6]},
velha:{s:'cab',c:[.2,1.7,5.6,.1,1.45,0],d:[.1,1.7,5.0,.12,1.48,0],p:'mostra',x:'smug'},
foguete:{s:'hig',c:[-.1,1.65,7.4,0,1.4,0],d:[.05,1.65,7.0,.0,1.4,0],p:'solto',x:'shock',N:[-.02,2.62,-.5,.34]},
virei:{s:'hig',c:[.1,1.7,6.4,0,1.42,0],d:[0,1.65,5.6,0,1.45,0],p:'fall',x:'shock'},
lento:{s:'hig',c:[0,1.65,7.4,0,1.5,0],d:[.05,1.65,7.1,0,1.5,0],p:'solto',x:'flat',N:[-.82,1.95,.2,.36]},
cafe:{s:'cab',c:[.1,1.7,6.8,.05,1.4,0],d:[.2,1.7,6.3,.12,1.42,0],p:'pega',x:'worry'},
fim:{s:'hig',c:[.05,1.7,6.8,.02,1.4,0],d:[.1,1.65,6.2,.05,1.42,0],p:'mostra',x:'happy',N:[-.76,2.5,.1,.38]}};
const SH=L.map(l=>({k:l.k,...DEF[l.k]}));
const st=L.map((l,i)=>i?l.t-.12:0);st.push(D.frames/D.fps);
const TM=2.75; /* a pasta chega ao espelho */
/* caminho da pasta: da volta no braco, passa pela frente e vai ao espelho (sempre a direita do rosto) */
const PS=[[.62,2.02,.44],[.82,2.1,.5],[.86,2.28,.24],[.66,2.3,.0],[.52,2.12,.14],[.68,1.9,.5],[.98,1.72,.62],[1.02,1.4,.6],[.78,1.18,.66],[.74,.96,.5],[.98,.84,.3],[1.14,1.08,.0],[1.08,1.45,-.35],[.92,1.7,-.85],[.86,1.84,-1.38]].map(q=>V(...q));
const EX=+(Q.get('ex')||-1.15),EY=+(Q.get('ey')||.5);
window.draw=(f,cover)=>{const t=f/D.fps;let i=0;while(i<SH.length-1&&t>=st[i+1])i++;let s=SH[i],a=t-st[i],du=st[i+1]-st[i];
 if(CUR&&s.k=='toalha'){if(a<1.22){s={...DEF.tablet,k:'tablet'};du=1.22}else{a-=1.22;du-=1.22}}
 const u=cl(a/du),k=s.k,sc=s.s,env=(D.env[f]||0)*.6+(D.env[f+1]||0)*.4,e=u*(1.6-.6*u),is=(...l)=>l.includes(k);
 for(const n in sets)sets[n].visible=n==sc||(n=='bon'&&k=='toalha');const wz=L[i].w!='n',on=t>=L[i].t-.03&&t<L[i].t+L[i].d,talkZ=wz&&on,talkN=!wz&&on;
 for(const q of[...FL_,...FM,duck,EA,AT,PT,IS,CO,CP,TB,EV,EB_,...E8,FB,FH,...FX,GO,CF_,TA,PG,TW,HAT])q.visible=false;FOG.intensity=0;scf.visible=false;HG.visible=false;lamp.intensity=0;
 Z.visible=!!s.p;N.visible=!!s.N&&!cover;if(N.visible){N.position.set(...s.N.slice(0,3));N.scale.setScalar(s.N[3])}
 const fl=.05*Math.sin(t*1.7);Z.scale.setScalar(1);Z.position.set(0,.05+fl,0);Z.rotation.set(0,0,.04*Math.sin(t*1.3));
 let x=E_[s.x||'flat'],p=P[s.p||'idle'],shk=0,lk=[0,.05],esv=0,foam=0,pf=0,post=null;QX.visible=!is('foguete')||a<.0;SP_.visible=t>TM;SP_.scale.setScalar(ss(TM,TM+.35,t)*(.72+.5*ss(TM,st[3]+1.2,t)));TF_.visible=false;
 const tubo=(x_,y,z,rz,ry=0,ap=0)=>{TB.visible=true;TB.position.set(x_,y,z);TB.rotation.set(0,ry,rz);TB.scale.set(1.15,1.15,1.15*(1-.35*ap))};
 const pasta=(kk)=>cobra(PS,kk,.062,t);
 const cr=ss(0,1,cl((t+.15)/TM))*.35+.65*cl((t+.15)/TM);const kp=t<TM?mix(.42,1,cr):1;
 if(is('abre','cobra')){Z.position.set(-.12+.03*Math.sin(t*2),2.82+fl,0);Z.rotation.z=Math.PI+.1*Math.sin(t*2.2)+(k=='cobra'?.12*Math.sin(t*7)*Math.exp(-a*.6):0);Z.rotation.y=0;shk=.01;tubo(.5,1.99,.36,-1.25+.05*Math.sin(t*20),0,.5+.5*Math.sin(t*9));pasta(kp);esv=1;foam=1;lk=k=='abre'?[-.75,-.55]:[-.8,.0+.4*Math.sin(t*4)]}
 if(is('espelho','pia','cospe')){Z.position.x=k=='espelho'?-.45:k=='pia'?-.28:.27;tubo(.5,2.02+fl,.34,-1.25+.1*Math.sin(t*1.5));if(k!='cospe')pasta(1);else{TB.visible=false}lk=k=='espelho'?[.9,.2]:k=='pia'?[Math.sin(a*6)*.95,-.75]:[-.5,-.2];
  foam=1;if(k!='cospe'){EV.visible=true;EV.position.set(-1.08,1.35+.07*Math.sin(t*2),.4);EV.rotation.set(.3,.4,.5+.5*Math.sin(t*.9))}
  if(k=='espelho'){Z.rotation.y=.35;p=P.cheeks}}
 if(k=='pia'){const q=pop(a-.15),fo=1-ss(du*.62,du*.85,a);PG.visible=fo>.01;PG.position.set(-.28,.12,.95);PG.scale.setScalar(.82*q+.001);gm_.opacity=.8*fo;lk=[0,-.9];p=P.panic;TB.visible=CO.visible=CP.visible=true}
 const tab=(x_,y,z,rz,sj,fk)=>{TA.visible=true;TA.position.set(x_,y,z);TA.rotation.set(-.05,.1,rz);TA.scale.setScalar(sj);TF_.visible=fk>0;TF_.scale.set(fk,fk,1)};
 if(k=='cospe'){pf=a<.95?ss(.1,.8,a):0;const T0=1.0,v=cl((a-T0)/.36);Z.rotation.y=-.45;tab(-.66,1.72+.03*Math.sin(t*2),.35,.08,.78,ss(T0+.3,T0+.55,a));foam=1;
  post=()=>{const m=HD.localToWorld(V(0,-.24,.52)),g=TA.position.clone().add(V(0,0,.08));if(a>T0&&v<1){GO.visible=true;for(let j=0;j<120;j++){const w=cl(v*1.7-.7*h2(j,1));const q=m.clone().lerp(g,w).add(V((h2(j,2)-.5)*.3*w,(h2(j,3)-.5)*.34*w,.18*Math.sin(w*3.14)));sety(GO,j,q.x,q.y,q.z,(.03+.045*h2(j,4))*(w>0&&w<1?1:0),(.03+.045*h2(j,4))*(w>0&&w<1?1:0),(.03+.045*h2(j,4))*(w>0&&w<1?1:0))}GO.instanceMatrix.needsUpdate=true}};if(a>T0)x=E_.shock}
 if(k=='tablet'){tab(0,1.62,.35,.05*Math.sin(t*2),1.35,1);shk=.03*Math.exp(-a*4)}
 if(k=='antes'){tab(.0,1.55,.3,.05*Math.sin(t*2),1.15,1)}
 if(is('escolha')){foam=1;esv=a>1.0?1:0;if(!esv){p=P.cheeks;x=E_.worry}lk=a<1?[-.6,.3]:[0,.05]}
 if(k=='depois'){foam=1;CF_.visible=true}
 if(k=='toalha'){for(const[j,B]of[[0,B1],[1,B2]]){B.visible=true;const d=j?1:-1;B.position.set(d*.62,.75+.05*Math.sin(t*1.6+j*2),0);B.scale.setScalar(1.12);B.rotation.set(0,-d*.22,.06*Math.sin(t*1.1+j));const w=.05*Math.sin(t*2+j);const lg=[[[-.12,.25,0],[-.16,-.02,.12],[-.18,-.3,.02+w]],[[.12,.25,0],[.16,-.02,.12],[.18,-.3,.02-w]]];
   B.userData.set(j?[[[-.2,.75,0],[-.42,.65,.15],[-.5,.45+w,.3]],[[.2,.75,0],[.44,.72,.22],[.34,1.02+.02*Math.sin(t*16),.42]],...lg]:[[[-.2,.75,0],[-.42,.78,.2],[-.3,.98+.02*Math.sin(t*9),.42]],[[.2,.75,0],[.42,.78,.2],[.3,.98+.02*Math.sin(t*9),.42]],...lg]);B.updateMatrixWorld(true)}
  TW.visible=true;const g=TW.geometry.attributes.position;for(let j=0;j<g.count;j++){const X=g.getX(j),Y=g.getY(j);g.setZ(j,.05*Math.sin(X*9+t*3)+.04*Math.sin(Y*8+t*2.4))}g.needsUpdate=true;TW.geometry.computeVertexNormals();TW.position.copy(B1.localToWorld(V(0,.82,.5)));TW.rotation.set(-.1,.2,0);TW.scale.setScalar(1.05);
  FX.slice(0,4).forEach((q,j)=>{const v=ss(.5+j*.22,.8+j*.22,a);q.visible=v>0;q.position.copy(B1.localToWorld(V(-.12+j*.09,.86+.05*(j%2),.6)));q.scale.setScalar(v*.95)});
  const g0=du*.56,v=ss(g0,g0+.55,a),q=FX[4];q.visible=v<1;q.position.copy(B2.localToWorld(V(0,1.03,mix(.56,.24,v))));q.scale.setScalar(1.05*(1-.8*v));EV.visible=true;EV.position.copy(B2.localToWorld(V(.36,.99,.46)));EV.rotation.set(0,0,1.42);EV.scale.setScalar(.8)}else{EV.scale.setScalar(1);B1.visible=B2.visible=false}
 if(k=='eca'){foam=1;FB.visible=true;FB.position.set(.63+.04*Math.sin(t*2),2.05+.05*Math.cos(t*2),.1);FB.scale.setScalar(.62+.05*Math.sin(t*9));lk=[.8,.4]}
 if(sc=='casa'){Z.position.set(-.42,0,0);Z.rotation.set(0,.42,0);duck.visible=true;duck.position.set(1.02,1.12,.42);duck.rotation.set(0,-2.4,0);duck.scale.setScalar(.62);link(AG,V(.55,.78,.27),V(.55,1.36,.27),.035*(1+.1*Math.sin(t*30)));AG.visible=true;const T0=du*(CUR?.3:.55);foam=a<T0+.5?1:0;QX.visible=!!foam;pf=ss(T0-.7,T0-.1,a)*(a<T0?1:0);
  post=()=>{const m=HD.localToWorld(V(0,-.24,.52));GO.visible=a>T0;for(let j=0;j<120;j++){const w=(a-T0-.5*h2(j,1))/.42,on_=w>0&&w<1&&j<70,r=(.025+.04*h2(j,4))*(on_?1:0);sety(GO,j,mix(m.x,.55,w)+(h2(j,2)-.5)*.1,mix(m.y,.9,w*w),mix(m.z,.42,w)+(h2(j,3)-.5)*.1,r,r,r)}GO.instanceMatrix.needsUpdate=true;if(a>T0+.1){FX[0].visible=true;FX[0].position.set(.52,.95,.4);FX[0].scale.setScalar(1.9*ss(T0+.3,T0+.9,a))}};if(a<T0-.8)esv=1;else{p=P.hips;Z.rotation.x=.16*ss(T0-.8,T0,a)*(1-ss(T0+.5,T0+.9,a))}lk=a<T0+.6?[.5,-.7]:[.1,.05]}
 if(k=='viagem'){terra(0,-7.6,-9,8.2,.5*u+EY,EX);IS.visible=true;IS.position.set(mix(-.45,.42,u),1.75+.25*Math.sin(u*3.14),0);IS.rotation.set(.5,-.35+.2*u,-.12+.24*u);IS.scale.setScalar(.56)}else IS.scale.setScalar(1);
 if(k=='mapa'){foam=1;esv=1;pf=.0;Z.position.y=-.25+fl;lk=[.3*Math.sin(t*3),.7]}
 if(k=='escovas'){E8.forEach((q,j)=>{const v=pop(a-du*.42-j*.16);const an=-1.25+2.5*j/7;q.visible=v>0;q.position.set(Math.sin(an)*.82,1.18+Math.cos(an)*.74+.03*Math.sin(t*2+j),.1);q.rotation.set(0,0,-an*.9);q.scale.setScalar(.72*v+.001)})}
 if(k=='velha'){lk=[.6,.0]}
 const arma=(aa,x0)=>{};
 if(is('foguete','virei','lento')){const T0=k=='foguete'?du*.5:0,q=k=='foguete'?Math.max(0,a-T0):9;const dr=k=='foguete'?.55*(1-Math.exp(-q*1.1)):.0;Z.rotation.y=k=='virei'?0:-.95;Z.position.x=k=='foguete'?+.12+dr:k=='lento'?.12+.16*u:0;Z.rotation.z=k=='foguete'?-.22*ss(0,1.5,q):k=='virei'?.25*Math.sin(t*2.4):-.2;
  if(k=='foguete'){pf=a<T0?ss(T0-1.0,T0-.15,a):0;foam=1;QX.visible=true;p=P.hips;if(a<T0)x=E_.smug;else p=P.idle;lk=[-.3,.1];post=()=>{const m=V(-.22,1.5,.5);GO.visible=q>0&&a>T0;for(let j=0;j<120;j++){const w=q*(.28+.42*h2(j,1)),r=(.035+.06*h2(j,4));sety(GO,j,m.x-w*.8,m.y+(h2(j,2)-.5)*.9*Math.min(1,w),m.z+(h2(j,3)-.5)*.4*Math.min(1,w),r,r,r)}GO.instanceMatrix.needsUpdate=true}}
  if(k=='virei'){foam=1;shk=.012;PT.visible=true;for(let j=0;j<64;j++){const w=(h2(j,1)+t*1.1)%1;sety(PT,j,mix(-2.6,2.6,h2(j,3)),mix(4.2,-1,w),-2.2-1.2*h2(j,4),.012,.16,.012);PT.setColorAt(j,new T.Color(0xffffff))}PT.instanceMatrix.needsUpdate=true;PT.instanceColor.needsUpdate=true}
  if(k=='lento'){foam=1;p=P.hips;Z.position.y=-.2+fl;lk=[-.2,.5]}}
 if(k=='cafe'){foam=1;Z.position.x=-.5;Z.rotation.z=-.16;CF_.visible=true;CF_.scale.setScalar(.75);CF_.position.set(.86,1.8+.05*Math.sin(t*1.8),.3);CF_.rotation.set(0,-.25,.12*Math.sin(t*1.4));p=p.map((q,j)=>j==3?[q[0]+.05*Math.sin(t*13),q[1]+.04*Math.sin(t*11),q[2]]:q);lk=[.8,.3]}
 const f0=k=='fim'?Math.max(0,du-1.7):0;
 if(k=='fim'){foam=1;Z.position.x=-.2;tab(-.76,1.95,-.35,.06,.6,1);lk=a<f0*.9?[.8,.1]:[0,.05];x=a<f0*.9?E_.worry:E_.happy;if(a<f0*.9)p=P.cheeks;TW.visible=true;TW.position.set(1.0,1.0+.05*Math.sin(t*2),.4);TW.rotation.set(0,-.3,.3+.2*Math.sin(t*1.3));TW.scale.setScalar(.8)}
 const cp=s.c.map((v,j)=>mix(v,s.d[j],e)),po=V(cp[0],cp[1],cp[2]),lo=V(cp[3],cp[4],cp[5]);if(cover){po.set(.05,1.95,7.0);lo.set(.05,1.72,0)}po.sub(lo).multiplyScalar(1.08).add(lo);if(!is('cobra','virei'))po.lerp(lo,.1*Math.exp(-a*7)*(i?1:0));
 po.x+=Math.sin(t*61)*shk+Math.sin(t*.9)*.03;po.y+=Math.cos(t*53)*shk+Math.sin(t*.7)*.02;cam.position.copy(po);cam.up.set(sc=='casa'?0:Math.sin(t*.8)*.035,1,0);cam.lookAt(lo);cam.updateMatrixWorld();sky.position.copy(cam.position);
 const c=CFP[sc];U.a.value.set(c[0]);U.b.value.set(c[1]);U.s.value=c[2];U.n.value=c[3];U.t.value=t;U.be.value=0;key.color.set(c[4]);key.intensity=c[5];key.position.set(c[6],c[7],c[8]);key.target.position.set(0,1,0);hemi.color.set(c[9]);hemi.groundColor.set(c[10]);hemi.intensity=c[11];S.environmentIntensity=c[12];S.fog=null;rim.color.set(0xa8c0ff);rim.intensity=1.3;nl.distance=3;
 if(!foam)QX.visible=false;else QX.visible=true;
 const en=ss(0,.16,a);p=p.map((q,j)=>Array.isArray(q)?q.map((v,m)=>mix(P.idle[j][m],v,i==0||s.p=='escova'||s.p=='escova2'?1:.35+.65*en)):q);
 if(esv){const w=.045*Math.sin(t*22);p=p.map((q,j)=>j==3?[q[0]+w,q[1],q[2]]:j==2?[q[0]+w*.4,q[1],q[2]]:q)}arms(p,t,shk>.03);
 if(Z.visible){const b_=Math.sin(t*2.4)*.012;body.scale.set(1-b_*.5,1+b_,1);HD.position.y=1.72+b_*1.5+(talkZ?env*.03:0);
  const uy=is('abre','cobra')?.0:lk[0]*.42;HD.rotation.set(-lk[1]*.2+(talkZ?Math.sin(t*6)*.025:0),uy+Math.sin(t*1.1)*.03,Math.sin(t*1.7)*.03);
  LG.forEach(l=>{const g=sc!='casa',b=g?.13*Math.sin(t*2.1+l.s):0;l.b.position.set(l.s*(g?.25:.21),.09,.07+b);l.b.rotation.x=g?.35:0;link(l.a,V(l.s*.18,.56,0),V(l.b.position.x,l.b.position.y+.06,l.b.position.z-.03),.145)});
  const bl=(t*.37+.13)%1<.045||(t*.61+.4)%1<.03?.1:1;eyes.forEach(([g,q])=>{g.scale.y=x.e*(i==0&&a<.3?1:bl);g.scale.x=mix(1,x.e,.5);q.position.set(lk[0]*.045,cl(lk[1],-1,1)*.045,0)});brows.forEach((q,j)=>{const m=j?1:-1;q.position.y=.215+x.b+(talkZ?env*.012:0);q.rotation.z=Math.PI/2+m*x.r});
  const pk=pf>.02;mouth(pk?.06:x.w*(talkZ?1-env*.18:1),pk?0:x.s,pk?.02:talkZ?.012+env*.12:x==E_.shock?.07:x==E_.happy?.05:0);cheek.forEach(q=>{q.visible=pk;q.scale.set(.16*(.7+.5*pf),.14*(.7+.5*pf),.14*(.7+.4*pf))})}
 Z.updateMatrixWorld(true);
 if(Z.visible&&(esv||is('depois','fim')&&p!=P.cheeks)){const h=V(...p[3]);if(esv){const hw=Z.localToWorld(h.clone().add(V(0,.03,.06))),to_=Z.localToWorld(V(-.34+.045*Math.sin(t*22),1.425,.62));EV.visible=true;EV.position.copy(hw);const d=to_.clone().sub(hw).normalize();EV.quaternion.setFromUnitVectors(UP,d);const z_=V(0,0,1).applyQuaternion(EV.quaternion),want=Z.localToWorld(V(0,0,-1)).sub(Z.localToWorld(V(0,0,0)));const an=Math.atan2(d.dot(z_.clone().cross(want)),z_.dot(want));EV.rotateY(an);
   if(is('abre','cobra')){FB.visible=FH.visible=true;const g=.6+.22*ss(0,5,t);FB.position.copy(Z.localToWorld(h.clone().add(V(.02,.16,.12))));FB.scale.setScalar(g);FH.position.copy(Z.localToWorld(h.clone().add(V(.15,-.06,.08))));FH.scale.setScalar(g)}}
  else{EV.visible=true;EV.position.copy(Z.localToWorld(h.clone().add(V(0,.05,.1))));EV.rotation.set(0,-.3,-.2+.1*Math.sin(t*3));if(k=='depois'){CF_.position.set(-.66,1.9+.05*Math.sin(t*2),.1);CF_.scale.setScalar(.72);CF_.rotation.set(0,.3,.15*Math.sin(t*1.5))}}}
 if(k=='velha'){EB_.visible=HAT.visible=true;const h=Z.localToWorld(V(...p[3]).add(V(0,.05,.1)));EB_.position.copy(h);EB_.rotation.set(0,-.35,-.12+.08*Math.sin(t*4));EB_.updateMatrixWorld(true);EB_.scale.setScalar(1.15);HAT.position.copy(EB_.localToWorld(V(0,.7,0)));HAT.quaternion.copy(EB_.quaternion)}
 if(post)post();
 if(N.visible){nl.intensity=.4;N.position.y+=Math.sin(t*2.3)*.04;N.lookAt(mix(N.position.x,cam.position.x,.8),cam.position.y,cam.position.z);N.rotation.z+=Math.sin(t*1.9)*.07;cyan.color.set(k=='tablet'?0xff6a5a:0x4df3ff);nb.forEach((q,j)=>{const v=talkN?.02+env*.075*(.5+.5*Math.sin(t*31+j*1.7)):.012;q.scale.set(.02,v,.012)});const q=(t*.43)%1<.04?.15:1;ne.forEach(m=>m.scale.y=.045*q)}else nl.intensity=0;nl.position.set(0,0,.5);
 R.render(S,cam);o.drawImage(R.domElement,0,0,W,H);
 const vg=o.createRadialGradient(W/2,H*.45,H*.3,W/2,H*.5,H*.72);vg.addColorStop(0,'rgba(5,3,25,0)');vg.addColorStop(1,'rgba(5,3,25,.25)');o.fillStyle=vg;o.fillRect(0,0,W,H);
 if(cover){txt(cover[0],W/2,290,`900 ${cover[2]||140}px Poppins`,'#fff',30);txt(cover[1],W/2,460,`900 ${cover[3]||150}px Poppins`,'#ffd23d',32);return}
 if(t<3.4)qbox(t,t<.3?mix(.92,1,ss(0,.3,t)):1-ss(3.2,3.4,t)*.999);
 const sub=(s,y=400)=>txt(s,W/2,y,'800 50px Poppins','#fff',14),A_='#e0701a',B_='#2a5ad8';
 if(k=='pia')pill('SEM PIA!',270,pop(a-.75),'#ff3d5a',92);
 if(k=='escolha'){opc('ANTES','DEPOIS',pop(a-1.15),-1,A_,B_);if(a>1.3)sub('DO CAFÉ?')}
 if(k=='depois'){opc('ANTES','DEPOIS',1,1,A_,B_);sub('DO CAFÉ?')}if(k=='antes'){opc('ANTES','DEPOIS',1,0,A_,B_);sub('DO CAFÉ?')}
 if(k=='toalha'){const g=(s,X,kk,c)=>{if(kk<=0)return;o.save();o.translate(X-W/2,0);pill(s,310,kk,c,56);o.restore()};g('TOALHA',290,pop(a-.9),'#e0701a');g('ENGOLE',790,pop(a-du*.6),'#c8325a')}
 if(k=='casa')pill('EM CASA, CUSPA NA PIA!',250,pop(a-(CUR?.2:du*.45)),'#1f9a5a',60);
 if(k=='viagem'){const v=ss(du*.18,du*.92,a);big(`${Math.round(930*v)} km`,330,pop(a-du*.12),'#ffd23d',170);const m=Math.round(120*v);txt(`${m/60|0}:${String(m%60).padStart(2,'0')} ESCOVANDO`,W/2,425,'800 54px Poppins','#fff',14)}
 if(k=='mapa'){const v=ss(.3,du*.85,a);o.save();o.lineCap='round';const X=q=>mix(200,880,q),Y=q=>400-130*Math.sin(q*3.1416);for(const[c,w,m]of[['#0a0722',30,1],['#ffffff',10,1],['#ffd23d',16,v]]){o.strokeStyle=c;o.lineWidth=w;o.beginPath();for(let j=0;j<=40;j++)o[j?'lineTo':'moveTo'](X(j/40*m),Y(j/40*m));o.stroke()}for(const q of[0,1]){o.fillStyle=q?'#1f9a5a':'#ff3d5a';o.strokeStyle='#0a0722';o.lineWidth=10;o.beginPath();o.arc(X(q),Y(q),30,0,7);o.fill();o.stroke()}o.fillStyle='#ffd23d';o.strokeStyle='#0a0722';o.beginPath();o.arc(X(v),Y(v),24,0,7);o.fill();o.stroke();o.restore();txt('SÃO PAULO',245,490,'900 52px Poppins','#fff',14);txt('BRASÍLIA',845,490,'900 52px Poppins','#fff',14);txt('uns 900 km',W/2,210,'900 64px Poppins','#ffd23d',16)}
 if(k=='escovas'){if(a<du*.4){big('21 dias',330,pop(a-.75),'#ffd23d',160);if(a>.9)sub('CADA ESCOVA',420)}else{const n=Math.min(8,Math.max(0,1+Math.floor((a-du*.42)/.16)));big(`${n}`,350,1,'#ffd23d',230);sub('EM 6 MESES',440)}}
 const seta=(X,d,c,s,k0)=>{if(k0<=0)return;o.save();o.translate(X,300);o.scale(d*k0,k0);o.fillStyle=c;o.strokeStyle='#0a0722';o.lineWidth=12;o.lineJoin='round';o.beginPath();[[-130,-34],[40,-34],[40,-80],[150,0],[40,80],[40,34],[-130,34]].forEach((q,j)=>o[j?'lineTo':'moveTo'](...q));o.closePath();o.stroke();o.fill();o.restore();o.save();o.translate(X,440);o.scale(k0,k0);txt(s,0,0,'900 60px Poppins','#fff',16);o.restore()};
 if(k=='foguete'){const T0=du*.5;seta(280,-1,'#2f9af0','ESPUMA',pop(a-T0-.25));seta(800,1,'#ff7a2a','VOCÊ',pop(a-T0-1.2))}
 if(k=='lento'&&!CUR){const v=ss(du*.4,du*.97,a),X0=170,X1=910;pill('EM TEORIA',190,pop(a-du*.32),'#8a3ad0',50);o.save();o.fillStyle='#ffd23d';o.strokeStyle='#0a0722';o.lineWidth=12;o.beginPath();o.roundRect(X0-30,330,X1-X0+60,110,18);o.stroke();o.fill();o.fillStyle='#0a0722';o.font='800 36px Poppins';o.textAlign='center';for(let j=0;j<=15;j++){const x_=mix(X0,X1,j/15);o.fillRect(x_-3,330,6,j%5?30:50);if(j%5==0)o.fillText(j+(j==15?' cm':''),x_-(j==15?18:0),420)}o.fillStyle='#ff3d5a';o.lineWidth=8;const x_=mix(X0,X1,v);o.beginPath();o.moveTo(x_-30,280);o.lineTo(x_+30,280);o.lineTo(x_,330);o.closePath();o.stroke();o.fill();o.restore();txt(`${Math.round(10*v)} min`,W/2,520,'900 76px Poppins','#fff',18)}
 if(k=='lento'&&CUR)pill('EM TEORIA: BEM LENTO!',270,pop(a-.1),'#8a3ad0',60);
 if(k=='fim'){if(a>.35&&a<f0-.1&&!CUR)pill('SEGUE O ZÉ',270,pop(a-.4)*(1+.03*Math.sin(t*7)),'#ff3d5a',78);if(a>=f0){opc('ANTES','DEPOIS',pop(a-f0),1,A_,B_);if(a>f0+.15)sub('DO CAFÉ?')}}
 captions(i,t)};
window.shots=st;draw(0);window.ready=true;
