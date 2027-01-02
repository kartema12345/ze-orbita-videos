/* V45: Terra mais perto do Sol. Quintal com picole que derrete, Sol que cresce, alavanca, piscina que seca e guarda-sol que murcha */
{Object.assign(P,{
morta:[[-.6,.86,.16],[-.5,.66,.4],[.64,1.0,.26],[.67,1.42,.54],0,0],
longeM:[[-.6,.95,.2],[-.56,1.3,.5],[.64,.98,.24],[.68,1.34,.52],0,0],
chora:[[-.6,.95,.3],[-.42,1.42,.48],[.62,1.0,.28],[.58,1.44,.52],0,0],
cima:[[-.66,1.1,.16],[-.72,1.66,.4],[.64,.96,.24],[.66,1.3,.5],1,0],
olha:[[-.62,.88,.14],[-.5,.64,.36],[.64,.94,.24],[.66,1.24,.5],0,0],
cabeca:[[-.62,1.3,.16],[-.4,1.84,.34],[.64,1.0,.22],[.7,1.36,.48],0,0],
festa:[[-.68,1.16,.1],[-.84,1.72,.22],[.7,1.1,.14],[.84,1.56,.34],0,0],
ombro:[[-.62,.82,.12],[-.92,1.02,.34],[.62,.86,.16],[.86,1.12,.42],0,0],
vocev:[[-.56,.92,.34],[-.42,1.0,.72],[.64,.98,.24],[.66,1.36,.5],2,0]});
/* ---------- roupa de praia, sem capacete ---------- */
HG.visible=false;suit.color.set(0x12aaa0);navy.color.set(0x0c7f78);
body.children.slice(2).forEach(q=>q.visible=false);
const hv=canv(512,256,g=>{g.fillStyle='#12aaa0';g.fillRect(0,0,512,256);for(let i=0;i<26;i++){const x=h2(i,1)*512,y=h2(i,2)*256,r=13+9*h2(i,3);g.fillStyle=i%2?'#ffe14d':'#fff8e6';for(let k=0;k<5;k++){g.beginPath();g.arc(x+Math.cos(k*1.257)*r,y+Math.sin(k*1.257)*r,r*.72,0,7);g.fill()}g.fillStyle='#ff7a2a';g.beginPath();g.arc(x,y,r*.5,0,7);g.fill()}});
const shM=new T.MeshStandardMaterial({map:hv,roughness:.75});body.children[0].material=shM;body.children[1].material=M(0x27408f,.7);
{const nk=cy(skin,Z);nk.scale.set(.15,.22,.15);nk.position.y=1.26;const c=new T.Mesh(new T.TorusGeometry(.2,.05,12,36),M(0x0c7f78,.6));c.rotation.x=Math.PI/2;c.position.y=1.2;body.add(c);el(hair,0,.335,.17,.33,.105,.25,HD)}
AR.forEach(A=>{for(const q of[A.h,A.f,A.ft,A.th,A.b,A.e])q.material=skin;A.a.material=shM;A.sh.material=shM});LG.forEach(l=>{l.a.material=skin;l.b.material=skin;const so=rb(M(0xff7a1c,.6),.34,.07,.54,.03,l.s*.21,.02,.09,Z);l.so=so});
/* ---------- quintal ---------- */
const Q_=mk('q45');const gM=M(0x69c95a,.95),tuM=M(0xffffff,.9);{const g=new T.Mesh(new T.PlaneGeometry(60,40),gM);g.rotation.x=-Math.PI/2;g.receiveShadow=true;Q_.add(g);
 const l=[];for(let i=0;i<120;i++){const x=(h2(i,1)-.5)*10,z=-.85-h2(i,2)*2.5;l.push([x,.05,z,.04,.12+.08*h2(i,3),.04,(h2(i,4)-.5)*.5,0,(h2(i,5)-.5)*.5,[0x5fb850,0x92dc78,0x4fa845][i%3]])}inst(new T.ConeGeometry(1,1,5),tuM,l,Q_);
 const pa=canv(256,256,g=>{g.fillStyle='#f6d9b0';g.fillRect(0,0,256,256);g.strokeStyle='#dcae78';g.lineWidth=8;g.strokeRect(0,0,128,128);g.strokeRect(128,0,128,128);g.strokeRect(0,128,128,128);g.strokeRect(128,128,128,128)});pa.repeat.set(4,2);const p=new T.Mesh(new T.PlaneGeometry(5.6,2.5),new T.MeshStandardMaterial({map:pa,roughness:.9}));p.rotation.x=-Math.PI/2;p.position.set(0,.012,.55);p.receiveShadow=true;Q_.add(p);
 /* cerca */
 const f=[];for(let i=0;i<30;i++)f.push([-5.8+i*.4,.62,-3.4,.15,.62,.035]);const fm=M(0xfff6e4,.7);const fi=inst(new T.BoxGeometry(2,2,2),fm,f.map(q=>[q[0],q[1],q[2],q[3],q[4],q[5]]),Q_);inst(new T.CylinderGeometry(0,1.414,1,4).rotateY(.785),fm,f.map(q=>[q[0],1.34,-3.4,.15,.2,.035]),Q_);for(const y of[.35,.95])rb(M(0xf2dfbe,.7),12.4,.14,.06,.02,0,y,-3.46,Q_);
 /* arbustos */
 for(let i=0;i<16;i++){const x=-5+i*.66,y=.35+.25*h2(i,4);el(M([0x3f9a4a,0x57b35a,0x348a44][i%3],.9),x,y,-4.3,.62,.95+.5*h2(i,2),.5,Q_);}}
/* alavanca */
const LV=new T.Group();S.add(LV);const LX=-1.16,LY=.98,LZ=.22,LLn=.44;{rb(M(0xf2f4ff,.45),.3,.9,.26,.06,LX,.46,LZ-.02,LV);rb(M(0x5b4fd0,.45),.46,.14,.34,.05,LX,.93,LZ-.02,LV);el(M(0x3a3070,.5),LX,LY,LZ,.12,.1,.12,LV);rb(M(0xffffff,.5),.4,.12,.34,.04,LX,.05,LZ-.02,LV);plate('LONGE','#2a8ae0',.3,LV,LX-.005,.72,LZ+.13,256,96,62);plate('PERTO','#ff4a2a',.3,LV,LX-.005,.56,LZ+.13,256,96,62)}
const LH=cy(met,LV),LB=el(M(0xff2f4a,.3),0,0,0,.085,.085,.085,LV);
/* piscina */
const PO=new T.Group();S.add(PO);const PX=.92,PZ=-.72;PO.position.set(PX,0,PZ);{const c=[0xff5a8a,0xffd23d,0x2f8af0];c.forEach((q,i)=>{const t=new T.Mesh(new T.TorusGeometry(.62,.095,14,48),M(q,.35));t.rotation.x=Math.PI/2;t.position.y=.09+i*.15;t.castShadow=t.receiveShadow=true;PO.add(t)});const b=new T.Mesh(new T.CircleGeometry(.6,40),M(0xbfeeff,.5));b.rotation.x=-Math.PI/2;b.position.y=.03;PO.add(b)}
const WA=new T.Mesh(new T.CircleGeometry(.58,40),M(0x2fb8f0,.12,{emissive:0x0a5a90,emissiveIntensity:.35}));WA.rotation.x=-Math.PI/2;PO.add(WA);
/* guarda-sol */
const GS=new T.Group();S.add(GS);GS.position.set(1.28,0,-1.75);link(cy(whi,GS),V(0,0,0),V(0,2.72,0),.035);el(redM,0,2.78,0,.06,.07,.06,GS);
const gsT=canv(512,64,g=>{for(let i=0;i<12;i++){g.fillStyle=i%2?'#ff4a5a':'#fff6e6';g.fillRect(i*42.67,0,43,64)}});const gsG=new T.SphereGeometry(1.25,48,14,0,Math.PI*2,0,1.15),gsP=gsG.attributes.position.array.slice();const GC=new T.Mesh(gsG,new T.MeshStandardMaterial({map:gsT,side:2,roughness:.85}));GC.castShadow=true;GS.add(GC);
const murcha=(k,t)=>{const a=gsG.attributes.position;for(let j=0;j<a.count;j++){const X=gsP[j*3],Y=gsP[j*3+1],Z_=gsP[j*3+2],r=Math.hypot(X,Z_)/1.14,an=Math.atan2(Z_,X),y0=2.72-.62*(1.25-Y),sag=k*(r*r)*(1.0+.34*Math.sin(an*6+.5)+.12*Math.sin(an*13)),pr=1-k*.62*r*(1+.16*Math.sin(an*6));a.setXYZ(j,X*pr,y0-sag*1.12+.012*Math.sin(t*3+an*3)*r,Z_*pr)}a.needsUpdate=true;gsG.computeVertexNormals()};
/* pingos do pano */
/* ---------- picole ---------- */
const piM=M(0xff2f7e,.22),piA=M(0xffb52e,.25),woP=M(0xe8c48a,.8);
const PI_=new T.Group();Z.add(PI_);const stk=rb(woP,.07,.34,.03,.012,0,-.02,0,PI_);const piB=new T.Group();PI_.add(piB);const pi1=rb(piM,.3,.3,.17,.075,0,.27,0,piB),pi2=rb(piA,.285,.24,.16,.075,0,.46,0,piB);el(M(0xffd0e4,.2),-.08,.44,.085,.022,.07,.012,piB);
/* capa de melado na mao e fios que descem pelo braco */
const go1=el(piM,0,0,0,.165,.12,.165,Z),go2=el(piM,0,0,0,.1,.1,.1,Z);
const ST=[...Array(5)].map((_,i)=>({a:cy(i%3==2?piA:piM,Z),b:el(i%3==2?piA:piM,0,0,0,.04,.05,.04,Z)}));
const PG=[...Array(7)].map((_,i)=>{const m=i%3==1?piA:piM;return{a:cy(m,piB),c:el(m,0,0,0,.03,.03,.03,piB),b:el(m,0,0,0,.03,.04,.03,piB),x:[-.115,-.07,.015,.09,.12,-.1,.06][i],y:[.33,.2,.17,.2,.36,.4,.4][i],z:[.045,.07,.072,.068,.03,.062,.064][i],l:[.2,.12,.1,.13,.22,.17,.24][i],r:[.032,.036,.04,.034,.03,.026,.028][i]}});
const DR=[...Array(10)].map((_,i)=>el(i%3==2?piA:piM,0,0,0,.03,.042,.03,S));
const TO_=new T.Group();S.add(TO_);rb(piA,.285,.26,.16,.075,0,0,0,TO_);el(piM,0,-.13,0,.15,.05,.09,TO_);
const SPL=new T.Group();Z.add(SPL);{el(piA,.21,.2,.17,.2,.09,.2,SPL);el(piA,.3,.15,.3,.11,.07,.1,SPL);el(piM,.14,.17,.28,.1,.07,.1,SPL);el(piA,.4,.035,.26,.13,.025,.1,SPL);el(piM,.1,.03,.42,.12,.02,.07,SPL);rb(piA,.17,.14,.13,.05,.22,.3,.14,SPL).rotation.z=.35}
/* suor */
const SW=[...Array(6)].map(()=>el(new T.MeshStandardMaterial({color:0x9fe4ff,roughness:.05,transparent:true,opacity:.9}),0,0,0,.02,.032,.014,HD));
/* ---------- Sol ---------- */
const SOL=new T.Group();S.add(SOL);const soB=new T.Mesh(SG,bas(0xfff0a0,{fog:false})),hal=[glow(0xffc040,3.6,SOL,0,0,-.1,.75),glow(0xff8a20,5.4,SOL,0,0,-.2,.5)];SOL.add(soB);soB.scale.setScalar(1);const soO=new T.Mesh(SG,bas(0xffb31a,{fog:false}));soO.scale.set(1.09,1.09,.3);soO.position.z=-.5;SOL.add(soO);const RY=[...Array(14)].map((_,i)=>{const q=new T.Mesh(new T.ConeGeometry(.13,.42,4),bas(0xffc21a,{fog:false}));SOL.add(q);return q});
/* ---------- tela da Nina ---------- */
const TW=960,TH=640,tc=document.createElement('canvas');tc.width=TW;tc.height=TH;const tg=tc.getContext('2d'),tt=new T.CanvasTexture(tc);tt.colorSpace=T.SRGBColorSpace;const TE=new T.Mesh(new T.PlaneGeometry(2.1,1.4),new T.MeshBasicMaterial({map:tt,transparent:true,toneMapped:false,fog:false}));S.add(TE);
const esc=(g,s,x,y,f,c='#fff',sw=12,al='center')=>{g.font=f;g.textAlign=al;g.lineJoin='round';g.strokeStyle='#06122e';g.lineWidth=sw;g.strokeText(s,x,y);g.fillStyle=c;g.fillText(s,x,y)};
const bola=(g,x,y,r,a,b)=>{const q=g.createRadialGradient(x-r*.35,y-r*.35,r*.1,x,y,r);q.addColorStop(0,a);q.addColorStop(1,b);g.fillStyle=q;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
const solzao=(g,x,y,r,t)=>{const q=g.createRadialGradient(x,y,r*.6,x,y,r*1.9);q.addColorStop(0,'rgba(255,190,40,.9)');q.addColorStop(1,'rgba(255,120,20,0)');g.fillStyle=q;g.beginPath();g.arc(x,y,r*(1.85+.05*Math.sin(t*5)),0,7);g.fill();bola(g,x,y,r,'#fff6b8','#ffb01a')};
const terra2=(g,x,y,r,seco=0,rot=0)=>{g.save();bola(g,x,y,r,'#5ab8ff','#124a9a');if(seco>0){g.globalAlpha=seco;bola(g,x,y,r,'#f0b070','#8a3c14');g.globalAlpha=1}g.beginPath();g.arc(x,y,r,0,7);g.clip();g.translate(x,y);g.rotate(rot);g.fillStyle=seco>.5?'#b8642c':'#58c070';for(const[X,Y,a,b]of[[-.3,-.3,.36,.24],[.2,.3,.27,.4],[.42,-.42,.2,.14]]){g.beginPath();g.ellipse(X*r,Y*r,a*r,b*r,.4,0,7);g.fill()}if(seco>.4){g.globalAlpha=(seco-.4)*1.6;g.strokeStyle='#5a2208';g.lineWidth=r*.05;for(let i=0;i<5;i++){g.beginPath();let X=-r,Y=(i-2)*r*.42;g.moveTo(X,Y);for(let j=0;j<7;j++){X+=r*.32;Y+=(h2(i,j)-.5)*r*.4;g.lineTo(X,Y)}g.stroke()}}g.restore()};
const px=d=>110+d*660;
const tela=(k,a,du,t)=>{const g=tg;g.clearRect(0,0,TW,TH);g.save();g.beginPath();g.roundRect(10,10,TW-20,TH-20,60);g.clip();const q=g.createLinearGradient(0,0,0,TH);q.addColorStop(0,'#0b1446');q.addColorStop(1,'#33246e');g.fillStyle=q;g.fillRect(0,0,TW,TH);for(let i=0;i<60;i++){g.fillStyle='#fff';g.globalAlpha=.25+.6*h2(i,2)*(.7+.3*Math.sin(t*3+i));g.fillRect(h2(i,1)*TW,h2(i,3)*TH,4,4)}g.globalAlpha=1;
 const F=(n,w=900)=>`${w} ${n}px Poppins`;
 if(k=='venus'||k=='merc'||k=='cinco'){const Y=330;solzao(g,20,Y,92,t);
  g.setLineDash([5,18]);g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=5;for(const d of[.39,.72,1]){g.beginPath();g.arc(20,Y,px(d)-20,-.62,.62);g.stroke()}g.setLineDash([]);
  if(k!='cinco'){bola(g,px(.39),Y+112,20,'#d8d0c8','#7a7068');esc(g,'MERCÚRIO',px(.39),Y+178,F(36),'#e8dcd0',9);bola(g,px(.72),Y+112,34,'#ffe0a0','#c8862a');esc(g,'VÊNUS',px(.72),Y+190,F(38),'#ffe0a0',9)}
  const d=k=='venus'?mix(1,.72,ss(.3,1.3,a)):k=='merc'?mix(.72,.39,ss(.1,1.0,a)):mix(1,.95,ss(1.5,2.3,a)),se=k=='cinco'?ss(2.7,4.3,a):0;terra2(g,px(d),Y-20,k=='cinco'?74:58,se,t*.4);
  if(k=='cinco'){esc(g,'5% MAIS PERTO',480,104,F(72),'#ffd23d',16);g.strokeStyle='#ff5a4a';g.lineWidth=10;const x0=px(1)+92;g.beginPath();g.moveTo(x0+52,Y-20);g.lineTo(x0+6,Y-20);g.lineTo(x0+22,Y-38);g.moveTo(x0+6,Y-20);g.lineTo(x0+22,Y-2);g.stroke();if(se>.3)esc(g,'SEM MAR',px(.95)-40,Y+130,F(54),'#ffb070',13);esc(g,'SEGUNDO UM CÁLCULO DE 2013',480,586,F(40,800),'#cfe4ff',10)}
  else{esc(g,'TERRA',px(d),Y-102,F(42),'#9ad8ff',10);const k2=pop(a-(k=='venus'?1.25:1.55));if(k2>0){g.save();g.translate(480,98);g.scale(k2,k2);esc(g,k=='venus'?'QUASE 2 VEZES A LUZ':'QUASE 7 VEZES A LUZ',0,0,F(64),'#ffd23d',16);g.restore()}}}
 if(k=='ano'){solzao(g,330,330,84,t);g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=6;g.setLineDash([6,16]);g.beginPath();g.arc(330,330,205,0,7);g.stroke();g.setLineDash([]);const v=cl((a-.1)/(du-.5)),an=-1.57-v*6.283*1;terra2(g,330+Math.cos(an)*205,330+Math.sin(an)*205,48,.9,t);esc(g,'1 ANO',735,215,F(70),'#fff',14);esc(g,String(Math.round(88*v)),735,370,F(160),'#ffd23d',20);esc(g,'DIAS',735,460,F(70),'#fff',14)}
 if(k=='bolo'||k=='volta'){const me=k=='bolo'?.55*ss(1.9,du,a):mix(.55,1,ss(0,1.2,a)),in_=k=='bolo'?pop(a-1.65):1;
  if(k=='bolo'&&a<1.65){esc(g,'ANIVERSÁRIO',480,130,F(76),'#ffd23d',16);['MARÇO','JUNHO','SETEMBRO'].forEach((s,i)=>{const z=pop(a-.25-i*.35);if(z<=0)return;g.save();g.translate(180+i*300,350);g.scale(z,z);g.fillStyle='#fff';g.beginPath();g.roundRect(-128,-120,256,250,26);g.fill();g.fillStyle=['#ff4a6a','#2aa8e0','#8a5af0'][i];g.beginPath();g.roundRect(-128,-120,256,76,26);g.fill();g.fillStyle='#fff';g.font=F(s.length>6?40:50);g.textAlign='center';g.fillText(s,0,-66);g.fillStyle='#ff9a3a';g.fillRect(-62,40,124,56);g.fillStyle='#ff6a9a';g.fillRect(-62,18,124,26);g.fillStyle='#4a90e0';g.fillRect(-7,-20,14,38);g.fillStyle='#ffb01a';g.beginPath();g.ellipse(0,-30,9,14,0,0,7);g.fill();g.restore()})}
  else{g.save();g.translate(480,520);g.scale(in_,in_);const h=300*(1-.62*me),w=210*(1+.5*me);g.fillStyle='#e8ecff';g.beginPath();g.ellipse(0,8,330,38,0,0,7);g.fill();g.fillStyle='#ff6a9a';g.beginPath();g.ellipse(0,0,w*1.12*me+w*(1-me)*.9,30+12*me,0,0,7);g.fill();
   g.fillStyle='#f0a24a';g.beginPath();g.moveTo(-w,0);g.quadraticCurveTo(-w*(1-.1*me),-h*.6,-w*(.96-.3*me),-h);g.lineTo(w*(.96-.18*me),-h*(1-.16*me));g.quadraticCurveTo(w*(1-.05*me),-h*.5,w,0);g.closePath();g.fill();g.fillStyle='#fff0c8';g.fillRect(-w*.94,-h*.5,w*1.88,16);
   g.fillStyle='#ff6a9a';g.beginPath();g.moveTo(-w*(1-.3*me),-h);for(let i=0;i<=12;i++){const u=i/12,x=mix(-w,w,u),y=-h+40+(i%2?1:.35)*(60+h*.55*me*(.6+.6*h2(i,3)));g.lineTo(x,Math.min(-4,y))}g.lineTo(w*(1-.18*me),-h*(1-.16*me));g.quadraticCurveTo(0,-h-50*(1-me),-w*(1-.3*me),-h);g.fill();
   for(let i=0;i<3;i++){g.save();g.translate((i-1)*100,-h*(1-.06*i*me)+6);g.rotate((i-1)*.3*me+me*[-.7,.5,1.0][i]);g.fillStyle=['#4ad0e0','#ffe04a','#8a6af0'][i];g.fillRect(-11,-92*(1-.35*me),22,96*(1-.35*me));if(me<.9){const y=-112*(1-.35*me);bola(g,0,y,20+3*Math.sin(t*14+i),'#fff6b0','#ff8a1a')}g.restore()}g.restore();esc(g,k=='bolo'?'OBA!':'EITA!',480,110,F(84),'#ffd23d',16)}}
 if(k=='hoje'){const X=480,Y=345;g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=6;g.setLineDash([6,16]);g.beginPath();g.ellipse(X,Y,330,150,0,0,7);g.stroke();g.setLineDash([]);const sx=X-95;solzao(g,sx,Y,62,t);const v=ss(.6,2.0,a),an=mix(0,Math.PI,v),ex=X+Math.cos(an)*330,ey=Y+Math.sin(an)*150;terra2(g,X+330,Y,26,0,0);terra2(g,ex,ey,44,0,t);g.strokeStyle='#ffd23d';g.lineWidth=7;if(v>.98){g.beginPath();g.moveTo(X-280,Y);g.lineTo(sx-74,Y);g.stroke()}
  const z=pop(a-2.0);if(z>0){esc(g,'HOJE À NOITE',40,100,F(56),'#ffd23d',14,'left');esc(g,'147 milhões de km',40,164,F(44,800),'#fff',11,'left')}esc(g,'JULHO',920,516,F(54),'#9ad8ff',13,'right');esc(g,'152 milhões de km',920,576,F(44,800),'#fff',11,'right');esc(g,'órbita exagerada',40,590,F(32,800),'#b8c4f0',8,'left')}
 if(k=='incl'){solzao(g,90,320,96,t);const X=610,Y=330,r=165;for(let i=0;i<5;i++){const y=Y-130+i*65,o_=(t*90+i*20)%50;g.strokeStyle='#ffd23d';g.lineWidth=9;g.setLineDash([30,20]);g.lineDashOffset=-o_;g.beginPath();g.moveTo(220,y);g.lineTo(X-Math.sqrt(Math.max(0,r*r-(y-Y)**2))-14,y);g.stroke()}g.setLineDash([]);g.save();g.translate(X,Y);g.rotate(.41);terra2(g,0,0,r,0,-.2);g.strokeStyle='#fff';g.lineWidth=10;g.beginPath();g.moveTo(0,-r-46);g.lineTo(0,-r);g.moveTo(0,r);g.lineTo(0,r+46);g.stroke();g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=6;g.beginPath();g.ellipse(0,0,r,26,0,0,3.1416);g.stroke();g.restore();const q_=g.createLinearGradient(X-10,0,X+70,0);q_.addColorStop(0,'rgba(5,8,40,0)');q_.addColorStop(1,'rgba(5,8,40,.72)');g.fillStyle=q_;g.beginPath();g.arc(X,Y,r+1,0,7);g.fill();
  if(a>.5)esc(g,'NORTE: INVERNO',500,88,F(54),'#9ad8ff',13);if(a>1.7)esc(g,'AQUI: VERÃO',420,590,F(60),'#ffd23d',14)}
 g.restore();g.lineWidth=14;g.strokeStyle='#4df3ff';g.beginPath();g.roundRect(10,10,TW-20,TH-20,60);g.stroke();tt.needsUpdate=true};
/* ---------- tempo ---------- */
const st=L.map((l,i)=>i?l.t-.12:0);st.push(D.frames/D.fps);window.st=st;const ix=k=>L.findIndex(l=>l.k==k),at=k=>st[ix(k)],LT=k=>L[ix(k)];
const TP_=LT('pe').t+1.0,TE_=LT('erra').t+1.14,TG=LT('guarda').t-.05,TU=LT('ufa').t+.18,TQ=at('lambe')+1.1,FF=LT('fim').t+2.35;
/* tamanho do Sol, calor, agua, pano */
const solk=t=>mix(mix(mix(1.15,1.45,ss(0,8,t)),2.75,ss(TE_,TE_+1.0,t)),.72,ss(TU,TU+.8,t));
const heat=t=>mix(mix(.34,1,ss(TE_,TE_+1.2,t)),0,ss(TU,TU+1.2,t));
const agua_=t=>1-ss(TQ-.5,at('agua')+.9,t);
const mur=t=>.18*ss(TE_+.6,TG,t)+.82*ss(TG,TG+.9,t);
const lev=t=>mix(mix(.12,.72,ss(TE_-.3,TE_,t)),-.72,ss(TU-.12,TU+.12,t));
const tipL=t=>V(LX+Math.sin(lev(t))*LLn,LY+Math.cos(lev(t))*LLn,LZ+.06);
/* picole: quanto sobra (1 inteiro, 0 palito) */
const ZX=-.34;
const DEF={
treme:{c:[.16,1.86,4.9,.05,1.66,0],d:[.16,1.84,4.65,.05,1.64,0]},
braco:{c:[.3,1.72,4.75,.07,1.52,0],d:[.3,1.66,4.6,.09,1.44,0]},
pe:{c:[.25,1.7,7.3,.0,1.12,0],d:[.25,1.7,7.1,.0,1.1,0]},
sol:{c:[.0,1.25,8.2,-.02,2.0,0],d:[.0,1.25,8.0,-.02,2.1,0]},
puxou:{c:[-.1,1.9,8.3,-.18,1.5,0],d:[-.14,1.9,8.0,-.22,1.5,0]},
perg:{c:[.05,1.9,6.6,-.12,1.75,0],d:[.05,1.9,6.3,-.12,1.75,0]},
lambe:{c:[.2,2.3,8.6,.12,1.35,0],d:[.3,2.3,8.2,.2,1.3,0]},
agua:{c:[.35,2.5,7.2,.3,1.12,0],d:[.35,2.5,6.9,.3,1.1,0]},
venus:{c:[.0,2.1,10.3,-.0,1.98,0],d:[.0,2.1,9.9,-.0,1.98,0],p:1},
erra:{c:[-.1,1.6,8.5,-.2,1.85,0],d:[-.1,1.5,9.4,-.12,2.15,0]},
merc:{c:[.0,2.1,10.2,.0,1.98,0],d:[.0,2.1,9.9,.0,1.98,0],p:1},
guarda:{c:[.25,2.1,8.3,.22,1.6,0],d:[.3,2.1,8.0,.26,1.58,0]},
cinco:{c:[.0,2.1,10.2,.0,1.98,0],d:[.0,2.1,9.7,.0,1.98,0],p:1},
so:{c:[.02,1.8,6.6,-.0,1.68,0],d:[.02,1.8,6.3,-.0,1.68,0]},
ano:{c:[.0,2.1,10.2,.0,1.98,0],d:[.0,2.1,9.9,.0,1.98,0],p:1},
bolo:{c:[.0,2.1,9.9,.0,1.98,0],d:[.0,2.1,9.7,.0,1.98,0],p:1},
volta:{c:[.0,2.1,9.7,.0,1.98,0],d:[.0,2.1,9.6,.0,1.98,0],p:1},
ufa:{c:[-.16,1.7,8.8,-.24,1.9,0],d:[-.14,1.7,8.4,-.2,1.8,0]},
hoje:{c:[.0,2.1,10.2,.0,1.98,0],d:[.0,2.1,9.7,.0,1.98,0],p:1},
ah:{c:[-.02,1.8,6.7,-.04,1.68,0],d:[-.02,1.8,6.4,-.04,1.68,0]},
incl:{c:[.0,2.1,10.2,.0,1.98,0],d:[.0,2.1,9.8,.0,1.98,0],p:1},
fim:{c:[.1,1.8,6.9,.0,1.55,0],d:[.1,1.8,6.5,.0,1.58,0]}};
const SH=L.map(l=>({k:l.k,...DEF[l.k]}));
const mP=(A,B,k)=>A.map((q,j)=>Array.isArray(q)?q.map((v,m)=>mix(v,B[j][m],k)):(k>.6?B[j]:q));
/* mao esquerda na alavanca */
const pega=(p,t)=>{const h=tipL(t).sub(V(ZX,0,0));return[[(h.x-.34)*.5-.08,(h.y+1.03)*.5-.14,h.z*.5],[h.x,h.y,h.z],p[2],p[3],0,p[5]]};
function cen(k,a,t,du){let p=P.olha,lk=[0,.05],x=E_.flat;const on=(u,v)=>ss(u,v,a),w=Math.sin(t*13)*.022,tr_=q=>q.map((v,m)=>m==3?[v[0]+w,v[1]+w*.6,v[2]]:v);
 if(k=='treme'){p=tr_(mP(P.longeM,P.chora,on(.9,1.3)));lk=[mix(.75,.1,on(1.15,1.4)),mix(-.28,.05,on(1.15,1.4))];x=E_.shock}
 if(k=='braco'){p=tr_(mP(P.chora,P.morta,on(1.0,1.4)));lk=[mix(.1,.75,on(.1,.4)),mix(.05,-.6,on(.1,.4))];x=E_.worry}
 if(k=='pe'){const h=ss(TP_-.05,TP_+.18,t);p=mP(tr_(P.morta),P.cabeca,h);lk=[mix(.6,.35,h),mix(-.3,-.95,ss(TP_-.1,TP_+.1,t))];x=E_.shock}
 if(k=='sol'){p=mP(P.cabeca,P.cima,on(.15,.5));lk=[mix(.35,-.35,on(0,.35)),mix(-.95,.95,on(0,.35))];x=E_.shock}
 if(k=='puxou'){p=mP(P.cima,P.ombro,on(1.1,1.5));const h=on(.1,.4),h2_=on(1.2,1.5);lk=[mix(mix(-.35,.7,h),-.8,h2_),mix(mix(.95,.1,h),-.3,h2_)];x=a<1.3?E_.worry:E_.smug}
 if(k=='perg'){p=mP(P.ombro,P.olha,on(.9,1.2));const h=ss(2.6,2.8,a);p=mP(p,P.chora,h);lk=[mix(.6*(1-on(.9,1.1)),.3,h),.05];x=a<1?E_.worry:E_.happy}
 if(k=='lambe'){p=mP(P.chora,P.olha,on(.2,.6));const h=on(1.1,1.5);lk=[mix(.6,.75,h),mix(.1,-.55,h)];x=a<1.3?E_.flat:E_.worry}
 if(k=='agua'){p=mP(P.olha,P.cabeca,on(.05,.35));lk=[.75,-.6];x=E_.shock}
 if(k=='venus'){p=mP(P.cabeca,P.olha,on(.3,.7));const h=on(.3,.6);lk=[mix(.75,.15,h),mix(-.6,.85,h)];x=E_.worry}
 if(k=='erra'){p=mP(P.olha,pega(P.olha,t),on(.05,.4));const h=ss(TE_+.05,TE_+.35,t);lk=[mix(mix(.15,-.8,on(0,.25)),-.25,h),mix(mix(.85,-.15,on(0,.25)),.95,h)];x=t<TE_?E_.flat:E_.shock}
 if(k=='merc'){p=mP(pega(P.olha,t),P.cabeca,on(.2,.6));const h=on(.3,.6);lk=[mix(-.25,.1,h),mix(.95,.85,h)];x=E_.shock}
 if(k=='guarda'){p=mP(P.cabeca,P.ombro,on(.5,.9));lk=[mix(.1,.85,on(.0,.3)),mix(.85,.3,on(0,.3))];x=E_.worry}
 if(k=='cinco'){p=mP(P.ombro,P.olha,on(.3,.7));const h=on(.5,.9);lk=[mix(.85,.1,h),mix(.3,.85,h)];x=a<2.6?E_.flat:E_.shock}
 if(k=='so'){p=mP(P.olha,P.ombro,on(.1,.4));lk=[mix(.1,.45,on(0,.3)),mix(.85,.08,on(0,.3))];x=a<.8?E_.shock:E_.worry}
 if(k=='ano'){p=mP(P.ombro,P.olha,on(.2,.6));const h=on(.2,.5);lk=[mix(.45,.1,h),mix(.08,.85,h)];x=E_.flat}
 if(k=='bolo'){const h=on(1.65,1.9);p=mP(mP(P.olha,P.ombro,on(.1,.4)),P.festa,h);lk=[.05,mix(mix(.85,.1,on(.0,.3)),.85,h)];x=h<.5?E_.shock:E_.happy}
 if(k=='volta'){p=mP(P.festa,P.cabeca,on(.1,.5));lk=[.05,.85];x=E_.worry}
 if(k=='ufa'){const h=ss(TU+.5,TU+.85,t);p=mP(mP(P.cabeca,pega(P.olha,t),on(0,.14)),P.olha,h);lk=[mix(-.75*on(0,.14),0,h),mix(mix(.85,-.1,on(0,.14)),.1,h)];x=t<TU?E_.angry:E_.happy}
 if(k=='hoje'){p=mP(P.olha,P.ombro,on(2.0,2.4));const h=on(.7,1.0);lk=[mix(.6,.08,h),mix(.1,.85,h)];x=a<2?E_.flat:E_.shock}
 if(k=='ah'){p=mP(P.ombro,P.cima,on(.2,.5));lk=[mix(.08,0,on(0,.3)),mix(.85,.05,on(0,.3))];x=E_.smug}
 if(k=='incl'){p=mP(P.cima,P.olha,on(.2,.6));const h=on(.4,.7);lk=[mix(.0,.1,h),mix(.05,.85,h)];x=a<.6?E_.flat:E_.worry}
 if(k=='fim'){const h=ss(FF+.75,FF+1.0,t);p=mP(mP(P.olha,P.chora,ss(FF-.1,FF+.15,t)),P.vocev,h);lk=[mix(.1,0,on(0,.3)),mix(.85,.05,on(0,.3))];x=t<FF+.7?E_.happy:E_.smug}
 return{p,lk,x}}
function op2(k,sel,y=300){if(k<=0)return;o.save();o.translate(W/2,y);o.scale(k,k);[['MORDE',-1,'#e0304e'],['LAMBE',1,'#1a8ad0']].forEach(([s,d,c],i)=>{const on=sel==i;o.save();o.translate(d*242,0);const z=on?1.04:sel<0?1:.88;o.scale(z,z);o.globalAlpha=sel<0||on?1:.6;o.fillStyle=c;o.strokeStyle='#fff';o.lineWidth=on?12:7;o.beginPath();o.roundRect(-196,-62,392,124,36);o.fill();o.stroke();o.fillStyle='#fff';o.textAlign='center';o.font='900 64px Poppins';o.fillText(s,0,22);o.restore()});txt('ou',0,16,'900 48px Poppins','#ffd23d',14);o.restore()}
const sk0=new T.Color(0xc17a49),sk1=new T.Color(0xd9603c),ho=V(0,0,0);
window.draw=(f,cover)=>{const t=cover?f/24:f/D.fps;let i=0;while(i<SH.length-1&&t>=st[i+1])i++;const s=SH[i],a=t-st[i],du=st[i+1]-st[i];
 const u=cl(a/du),k=s.k,env=(D.env[f]||0)*.6+(D.env[f+1]||0)*.4,e=u*(1.6-.6*u),fim=k=='fim',H_=heat(t);
 for(const n in sets)sets[n].visible=false;Q_.visible=true;const wz=L[i].w!='n',on=t>=L[i].t-.03&&t<L[i].t+L[i].d,talkZ=wz&&on,talkN=!wz&&on;
 for(const q of[...FL_,...FM,duck,EA,AT,PT,IS,TE])q.visible=false;FOG.intensity=0;scf.visible=false;HG.visible=false;lamp.intensity=0;
 const cp=s.c.map((v,j)=>mix(v,s.d[j],e)),po=V(cp[0],cp[1],cp[2]),lo=V(cp[3],cp[4],cp[5]);let shk=.004;if(t>TE_&&t<TE_+1)shk=.03*(1-(t-TE_));if(t>TP_+.3&&t<TP_+.5)shk=.02;
 if(cover){po.set(.16,1.86,5.5);lo.set(.05,1.95,0)}else if(i)po.lerp(lo,.045*Math.exp(-a*7));
 cam.up.set(0,1,0);po.x+=Math.sin(t*61)*shk+Math.sin(t*.9)*.015;po.y+=Math.cos(t*53)*shk+Math.sin(t*.7)*.012;cam.position.copy(po);cam.lookAt(lo);cam.updateMatrixWorld();sky.position.copy(cam.position);
 Z.position.set(ZX,0,0);Z.scale.setScalar(1);Z.visible=N.visible=true;Z.rotation.set(0,0,.012*Math.sin(t*1.7));
 const C=cen(k,a,t,du);let p=C.p,lk=C.lk,x=C.x;const en=ss(0,.22,a);if(i&&en<1){const B=cen(SH[i-1].k,st[i]-st[i-1],st[i],st[i]-st[i-1]);p=mP(B.p,p,en);lk=lk.map((v,j)=>mix(B.lk[j],v,en))}
 arms(p,t,false);const b_=Math.sin(t*2.6)*.014;body.scale.set(1-b_*.5,1+b_,1);HD.position.y=1.72+b_*1.5+(talkZ?env*.03:0);
 HD.rotation.set(-lk[1]*.3+(talkZ?Math.sin(t*6)*.025:0),lk[0]*.42+Math.sin(t*1.1)*.03,Math.sin(t*1.7)*.03);
 const hop=k=='pe'?.16*Math.abs(Math.sin((t-TP_-.3)*9))*ss(TP_+.3,TP_+.36,t)*Math.exp(-(t-TP_-.3)*1.6):0;
 LG.forEach(l=>{const y=l.s>0?hop:0;l.b.scale.set(.15,.12,.22);l.b.position.set(l.s*.21,.1+y,.07);l.so.position.y=.025+y;link(l.a,V(l.s*.18,.56,0),V(l.s*.21,.15+y,.04),.12)});SPL.position.y=hop;
 const bl=(t*.37+.13)%1<.045||(t*.61+.4)%1<.03?.1:1;eyes.forEach(([g,q])=>{g.scale.y=x.e*(a<.25?1:bl);g.scale.x=mix(1,x.e,.5);q.position.set(lk[0]*.045,cl(lk[1],-1,1)*.045,0)});brows.forEach((q,j)=>{const m=j?1:-1;q.position.y=.215+x.b+(talkZ?env*.012:0);q.rotation.z=Math.PI/2+m*x.r});
 mouth(x.w*(talkZ?1-env*.18:1),x.s,talkZ?.012+env*.12:x==E_.shock?.07:x==E_.happy?.05:0);cheek.forEach(q=>q.visible=false);skin.color.copy(sk0).lerp(sk1,.75*H_);nose.material.color.set(cc(0xb06838,0xe0482e,H_));
 SW.forEach((q,j)=>{const v=(t*(.35+.1*(j%3))+h2(j,3))%1,X=[-.3,-.2,.24,.33,-.35,.12][j],Y=.27-.5*v;q.visible=H_>.15&&j<2+4*H_;q.position.set(X,Y-.02,fz(X,Y)+.05);q.scale.setScalar(0).add(V(.018,.03,.012).multiplyScalar(Math.sin(v*3.14)*1.1))});
 /* picole na mao direita (direita da tela) */
 const A=AR[1],hp=A.h.position,eb=A.e.position,left=t<TP_?mix(1,.5,ss(0,TP_,t)):mix(.38,0,ss(TP_,TP_+6,t));
 PI_.position.copy(hp).add(V(.0,.1,.07));PI_.rotation.set(.1,0,-.1+.05*Math.sin(t*2.2)+.1*ss(0,TP_,t));
 const m0=ss(0,TP_,t);piB.visible=left>.03;pi2.visible=t<TP_;pi1.scale.set(1-.22*m0-.5*(1-left)*(t>TP_?1:0),t<TP_?1-.16*m0:left*2.1+.02,1-.1*m0);pi1.position.y=t<TP_?.27-.02*m0:.12+.33*left;pi2.scale.set(1-.12*m0,1-.3*m0,1);pi2.position.y=.46-.09*m0;pi2.position.x=.05*ss(TP_*.5,TP_,t);pi2.rotation.z=-.3*ss(TP_*.5,TP_,t);piB.children[2].visible=t<TP_;
 PG.forEach((q,j)=>{const g=ss(-.9+j*.3,TP_-.6,t),y1=q.y-q.l*(.3+.85*g),v=t<TP_;q.c.visible=v;q.c.position.set(q.x,q.y,q.z);q.c.scale.setScalar(q.r);q.a.visible=q.b.visible=v;link(q.a,V(q.x,q.y,q.z),V(q.x,y1,q.z+.012),q.r);q.b.position.set(q.x,y1,q.z+.012);q.b.scale.set(q.r*1.15,q.r*1.35,q.r*1.15)});const gk=mix(.72,1,m0);go1.position.copy(hp).add(V(0,.05,.0));go1.scale.set(.168*gk+.004,.125*gk,.168*gk);go2.position.copy(hp).add(V(.02,.1,.1));go2.scale.set(.12,.07,.09);
 const ax=eb.clone().sub(hp),al=ax.length();ax.normalize();const sid=V(0,0,1).cross(ax).normalize(),fr=ax.clone().cross(sid).normalize();if(fr.z<0)fr.negate();
 ST.forEach((q,j)=>{const an=(j-2)*.46,d=sid.clone().multiplyScalar(Math.sin(an)).addScaledVector(fr,Math.cos(an)),ln=cl((.42+.75*ss(.1+j*.25,TP_+.3+j*.4,t))*[.72,1,.82,.95,.6][j],.05,1)*al*.98,P0=hp.clone().addScaledVector(d,.118),P1=P0.clone().addScaledVector(ax,ln);link(q.a,P0,P1,.03+.008*(j%2));q.b.position.copy(P1);q.b.scale.setScalar(.044+.01*(j%2))});
 Z.updateMatrixWorld(true);
 const dk_=t<TP_+2||fim?1:.45;DR.forEach((q,j)=>{const v=(t*1.25+j/10)%1,o0=ST[j%5].b.position,w=ho.copy(o0);Z.localToWorld(w);q.visible=(j/10<dk_);q.position.set(w.x,w.y-.02-1.5*v*v,w.z+.03);q.scale.set(.026*(1-.2*v),.042*(1+.6*v),.026)});
 {const b=t-TP_;TO_.visible=b>=0&&b<.34;if(TO_.visible){const w0=Z.localToWorld(hp.clone().add(V(.05,.48,.1))),v=cl(b/.34);TO_.position.set(mix(ZX+.62,ZX+.22,v),mix(1.75,.3,v*v),mix(.6,.2,v));TO_.rotation.z=-.3-1.4*v}SPL.visible=b>=.34;const z=.6+.4*ss(.34,.5,b);SPL.scale.set(z,1,z);SPL.position.x=.21*(1-z);SPL.position.z=.17*(1-z)}
 /* alavanca */
 {const T_=tipL(t);link(LH,V(LX,LY,LZ+.02),T_,.03);LB.position.copy(T_)}
 /* piscina */
 {const w=agua_(t);WA.visible=w>.02;WA.position.y=.06+.33*w+.006*Math.sin(t*5);WA.scale.setScalar(.97+.02*w);if(t>at('puxou')&&t<at('agua')+1.6||w>0&&t<TP_)fumo(PX,.42,PZ+.1,t,(t<TQ-.5?.28:.85)*(t>at('agua')+1?1-ss(1,1.6,t-at('agua')):1),2.1);FM.forEach(q=>q.material.color.set(0xffffff))}
 murcha(mur(t),t);
 /* patinho na cerca */
 S.add(duck);duck.visible=true;duck.position.set(-1.72,1.44,-3.4);duck.scale.setScalar(.95);duck.rotation.set(0,-.35,.08*Math.sin(t*2.2));
 /* Sol */
 {const q=solk(t),near=k=='treme'||k=='braco';SOL.position.set(mix(-1.55,-.5,ss(1.5,2.75,q)),mix(5.2,5.0,ss(1.5,2.75,q)),-13);if(near||cover)SOL.position.set(-1.75,3.05,-9);SOL.scale.setScalar(q*(near?.8:cover?1.0:.95)*(1+.012*Math.sin(t*6)));SOL.rotation.z=0;RY.forEach((r_,j)=>{const an=j/14*6.283+t*.25;r_.position.set(Math.cos(an)*1.36,Math.sin(an)*1.36,-.4);r_.rotation.z=an-1.5708;r_.scale.y=1+.25*Math.sin(t*6+j*2.4)});hal[0].material.opacity=.55+.25*H_;hal[1].material.opacity=.35+.3*H_}
 /* Nina */
 {const Y=2.02,X=s.p?.62:k=='lambe'||k=='agua'?.42:k=='so'||k=='ah'?.5:.6;N.position.set(X,k=='agua'?2.35:Y,.15);N.scale.setScalar(.92);N.rotation.set(0,0,0);if(k=='treme')N.position.set(2.2,2.0,-1.3);if(k=='braco')N.position.set(mix(1.7,.66,ss(0,.3,a)),mix(2.0,2.14,ss(0,.3,a)),mix(-1.3,-.7,ss(0,.3,a)))}
 /* tela */
 if(s.p){const pk=i&&SH[i-1].p?1:Math.max(.01,pop(a+.02));TE.visible=true;TE.position.set(.0,3.42+.015*Math.sin(t*2),.3);TE.scale.setScalar(pk*1.06);tela(k,a,du,t)}
 /* luz e ceu */
 {const g=cl(H_/.34),q=cl((H_-.34)/.66);U.a.value.set(cc(cc(0x2f95ee,0x4fb2f2,g),0xf0702a,q));U.b.value.set(cc(cc(0xbfeaff,0xfff0c0,g),0xffdc90,q))}U.s.value=0;U.n.value=0;U.t.value=t;U.be.value=0;S.fog=null;
 gM.color.set(cc(0x69c95a,0xc9a04a,t>TU?ss(TE_,TE_+1.6,t)*.55:H_>.34?(H_-.34)/.66:0));tuM.color.set(cc(0xffffff,0xffb060,t>TU?.5:H_>.34?(H_-.34)/.66:0));
 key.color.set(cc(0xfff2d8,0xffc070,H_));key.intensity=2.5+.9*H_;key.position.set(-2.6,6.2,5.6);key.target.position.set(0,1,0);hemi.color.set(cc(0xffffff,0xffd0a0,H_));hemi.groundColor.set(cc(0x9ab87a,0xd08a4a,H_));hemi.intensity=1.0;S.environmentIntensity=.34;rim.color.set(cc(0xbfe4ff,0xffa050,H_));rim.intensity=1.0;nl.distance=3;
 nl.intensity=.3;N.position.y+=Math.sin(t*2.3)*.025;{const wp=N.getWorldPosition(V(0,0,0));N.lookAt(mix(wp.x,cam.position.x,.7),mix(wp.y,cam.position.y,.6),cam.position.z)}N.rotateZ(Math.sin(t*1.9)*.07);nb.forEach((q,j)=>{const v=talkN?.02+env*.075*(.5+.5*Math.sin(t*31+j*1.7)):.012;q.scale.set(.02,v,.012)});{const q=(t*.43)%1<.04?.15:1;ne.forEach(m=>m.scale.y=.045*q)}nl.position.set(0,0,.5);
 R.render(S,cam);o.drawImage(R.domElement,0,0,W,H);
 const vg=o.createRadialGradient(W/2,H*.45,H*.3,W/2,H*.5,H*.72);vg.addColorStop(0,'rgba(60,20,5,0)');vg.addColorStop(1,`rgba(70,20,5,${.1+.1*H_})`);o.fillStyle=vg;o.fillRect(0,0,W,H);
 if(cover){txt(cover[0],W/2,265,`900 ${cover[2]||140}px Poppins`,'#fff',30);txt(cover[1],W/2,440,`900 ${cover[3]||150}px Poppins`,'#ffd23d',32);return}
 if(t<3.4)qbox(t,t<.3?mix(.92,1,ss(0,.3,t)):1-ss(3.2,3.4,t)*.999);
 if(k=='perg'&&a>1.15){const h=a>2.55?0:-1;txt('PICOLÉ:',W/2,182,'900 56px Poppins','#fff',16);op2(pop(a-1.15),h,272)}
 if(k=='lambe'&&a<1.0){txt('PICOLÉ:',W/2,182,'900 56px Poppins','#fff',16);op2(1-ss(.85,1.0,a)*.999,1,272)}
 if(fim){const f0=FF-st[i];if(a>.3&&a<f0-.06)pill('SEGUE O ZÉ',250,pop(a-.35)*(1+.03*Math.sin(t*7)),'#ff3d5a',78);if(a>=f0){txt('PICOLÉ:',W/2,182,'900 56px Poppins','#fff',16);op2(pop(a-f0),0,272)}}
 captions(i,t)};
window.shots=st;draw(0);window.ready=true}
