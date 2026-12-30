/* V42: fogos em cada planeta */
Object.assign(P,{
susto:[[-.66,1.08,.14],[-.82,1.42,.4],[.66,1.12,.12],[.62,1.66,.34],0,0],
cabeca:[[-.62,1.3,.16],[-.44,1.86,.34],[.62,1.3,.16],[.44,1.86,.34],0,0],
aponta:[[-.66,1.02,.16],[-.86,1.34,.4],[.6,.84,.2],[.46,.72,.42],1,0],
sobeE:[[-.66,1.16,.12],[-.8,1.72,.3],[.6,.84,.2],[.46,.72,.42],1,0],
bot:[[-.62,.86,.22],[-.74,1.0,.45],[.7,.86,-.02],[.42,.66,.2],0,0],
ouve:[[-.7,1.16,.16],[-.74,1.66,.2],[.7,.86,-.02],[.42,.66,.2],0,0],
festa:[[-.7,1.16,.1],[-.9,1.74,.22],[.7,1.16,.1],[.9,1.74,.22],0,0],
chama:[[-.62,.9,.24],[-.6,.96,.62],[.6,.84,.2],[.46,.72,.42],0,0],
vocev:[[-.62,.92,.2],[-.6,1.12,.52],[.56,.92,.34],[.42,1.0,.72],0,2]});
{const nk=cy(skin,Z);nk.scale.set(.15,.22,.15);nk.position.y=1.26}
const tex=(w,h,f,rx=1,ry=1)=>{const t=canv(w,h,f);t.repeat.set(rx,ry);return t};
/* ---------- terraco coberto coral e amarelo ---------- */
const Te=mk('ter');const WX0=-1.3,WX1=1.35,WY0=1.12,WY1=3.05,WZ=-1.75;
{const flT=tex(256,256,g=>{for(let i=0;i<2;i++)for(let j=0;j<2;j++){g.fillStyle=(i+j)%2?'#ffe2a8':'#ff9a78';g.fillRect(i*128,j*128,128,128);g.strokeStyle='#fff3d8';g.lineWidth=6;g.strokeRect(i*128,j*128,128,128)}},6,6);
 const f=new T.Mesh(new T.PlaneGeometry(9,9),new T.MeshStandardMaterial({map:flT,roughness:.6}));f.rotation.x=-Math.PI/2;f.position.z=1.2;f.receiveShadow=true;Te.add(f);
 const co=M(0xff7f62,.9),am=M(0xffc93a,.85),wh=M(0xfff4e4,.6);const w=(m,x0,x1,y0,y1,z=WZ,d=.12)=>{const q=new T.Mesh(BG,m);q.scale.set(x1-x0,y1-y0,d);q.position.set((x0+x1)/2,(y0+y1)/2,z);q.receiveShadow=true;Te.add(q);return q};
 w(co,-4.5,WX0,.75,4.6);w(co,WX1,4.5,.75,4.6);w(co,WX0,WX1,WY1,4.6);w(co,WX0,WX1,.75,WY0);w(am,-4.5,4.5,0,.75,WZ,.18);w(wh,-4.5,4.5,.73,.79,WZ,.24);
 for(const x of[WX0,(WX0+WX1)/2,WX1])rb(wh,.09,WY1-WY0+.1,.16,.02,x,(WY0+WY1)/2,WZ,Te);for(const y of[WY0,WY1])rb(wh,WX1-WX0+.2,.1,.2,.02,(WX0+WX1)/2,y,WZ,Te);
 const gl_=new T.Mesh(new T.PlaneGeometry(WX1-WX0,WY1-WY0),new T.MeshBasicMaterial({color:0x9fd0ff,transparent:true,opacity:.07,depthWrite:false}));gl_.position.set((WX0+WX1)/2,(WY0+WY1)/2,WZ+.02);Te.add(gl_);
 /* cidade */
 const wT=tex(128,256,g=>{g.fillStyle='#1b1f52';g.fillRect(0,0,128,256);for(let i=0;i<5;i++)for(let j=0;j<11;j++){g.fillStyle=h2(i+1,j+3)>.45?'#ffd98a':'#2a3070';g.fillRect(12+i*23,12+j*22,13,12)}});
 for(let i=0;i<11;i++){const h=1.2+2.0*h2(i,4),q=new T.Mesh(BG,bas(0xffffff,{map:wT}));q.scale.set(1.0,h,.6);q.position.set(-5+i*1.02,h/2-.3,-9-h2(i,2)*2);Te.add(q)}
 /* vasos */
 for(const[x,c]of[[1.42,0xff5a7a]]){const v=new T.Mesh(new T.CylinderGeometry(.2,.14,.32,18),M(0x2aa8a0,.6));v.position.set(x,.16,-1.2);Te.add(v);for(let i=0;i<11;i++)el(i%3?M(0x3fae5a,.8):M(c,.6),x+(h2(i,9)-.5)*.4,.42+.5*h2(i,4),-1.2+(h2(i,3)-.5)*.25,.1,.1,.09,Te)}}
/* mesa */
const TX0=-1.06,TX1=.12,TY=1.0;{const w=M(0xb9763c,.6),w2=M(0x95582a,.7);rb(w,TX1-TX0,.07,.9,.03,(TX0+TX1)/2,TY-.035,-.5,Te);for(const x of[TX0+.06,TX1-.06])for(const z of[-.88,-.12])rb(w2,.075,TY-.05,.075,.02,x,(TY-.05)/2,z,Te)}
/* persiana e projetor (fim) */
const PSI=new T.Group();Te.add(PSI);const psM=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshStandardMaterial({color:0x4a3a9a,roughness:.95,emissive:0x2a2070,emissiveIntensity:.5}));PSI.add(psM);const psB=rb(M(0xfff4e4,.6),WX1-WX0-.08,.07,.07,.02,0,0,0,PSI);
const PRJ=new T.Group();Te.add(PRJ);{rb(M(0x2fc8b8,.4),.34,.2,.26,.05,0,.1,0,PRJ);const c=cy(M(0xffffff,.3),PRJ);link(c,V(.04,.11,-.1),V(.04,.11,-.2),.07);el(bas(0xfff2a0),.04,.11,-.2,.055,.055,.02,PRJ);rb(M(0xffd23d,.5),.06,.03,.06,.01,-.08,.21,.02,PRJ);PRJ.position.set(-.5,TY,-.55)}
/* toalha */
const toT=tex(256,256,g=>{g.fillStyle='#fff';g.fillRect(0,0,256,256);g.fillStyle='rgba(46,120,230,.75)';for(let i=0;i<8;i+=2){g.fillRect(i*32,0,32,256);g.fillRect(0,i*32,256,32)}},1,1);
const NU_=44,NV_=18,LE=new T.Mesh(new T.PlaneGeometry(1,1,NU_,NV_),new T.MeshStandardMaterial({map:toT,roughness:.85,side:2}));LE.castShadow=LE.receiveShadow=true;LE.frustumCulled=false;Te.add(LE);
const TOp=(s,v,t)=>{const z=-.96+v*.98,A=TX1-TX0;if(s<A)return V(TX1-s,TY+.012+.012*Math.max(0,Math.sin(s*16+v*3)),z);const h=s-A;if(h<TY-.05)return V(TX0-.03-.05*Math.sin(Math.min(1,h*5)*1.57)-.03*Math.sin(v*15+t*.6)*h,TY-h+.0,z+.05*Math.sin(h*4)*h);const q=h-(TY-.05);return V(TX0-.07+.14*Math.sin(q*13)*Math.min(1,q*4)-.03*Math.sin(v*15),.035+.07*Math.abs(Math.sin(q*9+v*4))*Math.min(1,q*5),z+.25*q+.04)};
const toalha=t=>{const off=t<4.2?mix(.28,2.25,.45*(t/4.2)+.55*Math.pow(t/4.2,2.6)):2.25,a=LE.geometry.attributes.position,u=LE.geometry.attributes.uv;for(let i=0;i<a.count;i++){const p=TOp(off+u.getX(i)*1.65,1-u.getY(i),Math.min(t,4.2));a.setXYZ(i,p.x,p.y,p.z)}a.needsUpdate=true;LE.geometry.computeVertexNormals()};
/* copos */
const cpG=new T.CylinderGeometry(.082,.058,.2,22,1,true),cpB=new T.CircleGeometry(.058,20),CP=[0xff3d5a,0x2ac8a0,0xffd23d,0x3a8af0,0xff8a3a,0xa06af0].map(c=>{const g=new T.Group(),m=M(c,.35,{side:2});Te.add(g);const q=new T.Mesh(cpG,m);q.castShadow=true;g.add(q);const b=new T.Mesh(cpB,m);b.position.y=-.1;b.rotation.x=Math.PI/2;g.add(b);const r=new T.Mesh(new T.TorusGeometry(.082,.009,8,24),M(0xffffff,.4));r.rotation.x=Math.PI/2;r.position.y=.1;g.add(r);return g});
const C0=[[-.3,0],[-.125,0],[.05,0],[-.212,1],[-.037,1],[-.125,2]],CF=[[-.72,.5,1.9],[-.42,.66,.5],[.02,.6,2.6],[-.16,.34,1.2],[-.9,.76,2.2],[-.3,.95,.2]];
const copos=(t,TQ)=>CP.forEach((g,j)=>{const[x,r]=C0[j],y=TY+.1+r*.2,tl=(.05+.2*ss(.2,TQ,t))+.02*Math.sin(t*7)*ss(.5,TQ,t);const px=TX1-.0,ry=y-TY,X=x+Math.sin(tl)*ry*(r?1:.15)*1.2,Y=y-(1-Math.cos(tl))*ry*.4;const q=t-TQ-.05*(2-r)-.03*j;if(q<=0){g.position.set(X,Y,-.42);g.rotation.set(0,0,-tl*(r?1:.35));return}
 const[fx_,fz_,ro]=CF[j],T1=.62+.05*r,v=Math.min(1,q/T1),b=Math.max(0,q-T1);let yy=v<1?mix(Y,.085,v*v)+.32*v*(1-v):.085+Math.abs(Math.sin(b*9))*.2*Math.exp(-b*4);g.position.set(mix(X,fx_,v),yy,mix(-.42,fz_,Math.min(1,v*1.0+0)));const w=ss(0,1,cl(q/(T1+.35)));g.rotation.set(0,ro*w,mix(-tl,1.57+(v<1?6.28:6.28)*1,w))});
const GU=[0xffffff,0xff9ab8,0xfff0a0,0xffffff,0x9ae0ff].map(c=>{const q=rb(M(c,.9,{side:2}),.2,.008,.2,.003,0,0,0,Te);return q});
const guard=t=>GU.forEach((q,j)=>{const[x,z,r]=[[-.55,.28,.4],[-.12,.42,1.1],[.16,.95,.2],[-.85,.35,.9],[-.62,.9,1.7]][j],v=cl((t-[-9,-9,.5,1.3,2.3][j])/1.1);q.position.set(x+.13*Math.sin(v*9)*(1-v),.02+(TY-.02)*(1-v)**1.2+.004*j,mix(-.02,z,v));q.rotation.set(.5*Math.sin(v*8)*(1-v),r+v,.6*Math.cos(v*9)*(1-v))});
/* ---------- cachorro caramelo ---------- */
const DG=new T.Group();S.add(DG);const caM=M(0xd48a42,.8),caE=M(0xa8622a,.85),caC=M(0xf7d9a8,.8),dHd=new T.Group(),dT=new T.Group(),dEar=[],dE=[],dB=[];let dTo,dLg;
{el(caM,0,.34,-.3,.24,.25,.4,DG);el(caC,0,.33,-.02,.17,.2,.16,DG);el(caM,0,.26,-.55,.25,.24,.2,DG);dLg=[-1,1].map(s=>{const l=cy(caM,DG);link(l,V(s*.12,.34,.04),V(s*.13,.06,.1),.062);el(caC,s*.13,.05,.15,.075,.05,.11,DG);el(caM,s*.25,.08,-.42,.08,.08,.18,DG);return l});
 dT.position.set(0,.38,-.66);DG.add(dT);const tl=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3([V(0,0,0),V(0,.12,-.1),V(0,.28,-.1),V(0,.38,-.0)]),18,.045,10),caM);tl.castShadow=true;dT.add(tl);el(caC,0,.39,.0,.048,.055,.05,dT);
 const cl_=new T.Mesh(new T.TorusGeometry(.17,.03,10,30),M(0xf0324a,.5));cl_.rotation.x=1.25;cl_.position.set(0,.47,.0);DG.add(cl_);el(M(0xffd23d,.3,{metalness:.4}),0,.4,.17,.035,.035,.015,DG);
 DG.add(dHd);el(caM,0,0,0,.235,.215,.21,dHd);el(caC,0,-.075,.15,.125,.095,.125,dHd);el(caC,0,.09,.165,.05,.1,.05,dHd);el(M(0x1a1210,.25),0,-.035,.27,.045,.035,.03,dHd);
 for(const s of[-1,1]){const e=new T.Group();e.position.set(s*.1,.045,.17);dHd.add(e);el(ew,0,0,0,.062,.072,.04,e);const p=new T.Group();e.add(p);el(M(0x4a2412,.3),0,0,.027,.044,.05,.018,p);el(pu,0,0,.034,.028,.034,.016,p);el(hi,.014,.02,.046,.013,.013,.008,p);dE.push([e,p]);const b=el(caE,s*.1,.14,.17,.05,.014,.02,dHd);dB.push([b,s]);const r=new T.Group();r.position.set(s*.17,.13,-.02);dHd.add(r);el(caE,s*.05,-.12,.02,.075,.15,.05,r);dEar.push([r,s])}
 dTo=el(M(0xff6a80,.5),0,-.15,.2,.045,.07,.02,dHd);const m=new T.Mesh(new T.TorusGeometry(.05,.01,6,16,Math.PI),bas(0x5a2a18));m.position.set(0,-.115,.262);dHd.add(m);m.name='b';dHd.userData.m=m}
/* m: medo 0..1, w: rabo abanando */
const dog=(x,y,z,s,ry,m,w,t,p=DG.parent)=>{DG.visible=true;DG.position.set(x+m*.006*Math.sin(t*47),y,z);DG.scale.set(s,s*mix(1,.86,m),s);DG.rotation.set(0,ry+w*.06*Math.sin(t*13),0);dHd.position.set(0,mix(.68,.55,m)+.01*Math.sin(t*3),.06);dHd.rotation.set(mix(-.05,.22,m),.1*Math.sin(t*1.7),w*.1*Math.sin(t*4));dT.rotation.set(mix(0,1.9,m),0,w*.75*Math.sin(t*15));dT.position.y=mix(.42,.3,m);
 dEar.forEach(([r,q])=>r.rotation.set(0,0,q*mix(.75+.12*w*Math.sin(t*15),.1,m)));const bl=(t*.41+.3)%1<.05?.12:1;dE.forEach(([e,q])=>{e.scale.y=bl*mix(1,1.12,m);q.position.set(m*.012*Math.sin(t*1.9),m*.014,0)});dB.forEach(([b,q])=>{b.rotation.z=-q*mix(-.1,.55,m);b.position.y=mix(.135,.155,m)});dTo.visible=w>.3;dHd.userData.m.rotation.z=w>.3?Math.PI:0;dHd.userData.m.position.y=w>.3?-.1:-.125};
/* ---------- fogos ---------- */
const NW=2400,FW=new T.InstancedMesh(new T.SphereGeometry(1,7,5),bas(0xffffff),NW);FW.frustumCulled=false;for(let i=0;i<NW;i++)FW.setColorAt(i,new T.Color(1,1,1));S.add(FW);let fi=0,fg=0;const fcC=new T.Color();
const FGs=[...Array(8)].map(()=>{const q=glow(0xffffff,1,S);return q});
const pt=(x,y,z,s,c)=>{if(fi>=NW||s<=0)return;sety(FW,fi,x,y,z,s,s,s);FW.setColorAt(fi,fcC.set(c));fi++};
const flash=(x,y,z,s,c,o_)=>{const q=FGs[fg++%8];q.visible=o_>.01;q.position.set(x,y,z);q.scale.setScalar(s);q.material.color.set(c);q.material.opacity=cl(o_)};
/* b: idade em s; o.g queda; o.d duracao; o.sz tamanho do ponto; o.fl achata no plano */
const burst=(x,y,z,R_,b,cs,o={})=>{const d=o.d||1.7;if(b<=0||b>d)return;const n=o.n||64,k=1-b/d,g=o.g??.25;for(let j=0;j<n;j++){const v=1-2*(j+.5)/n,an=j*2.39996,q=Math.sqrt(1-v*v);let dx=Math.cos(an)*q,dy=v,dz=Math.sin(an)*q;if(o.fl){const l=Math.hypot(dx,dy)||1,r_=.35+.65*((j%3)+1)/3;dx=dx/l*r_;dy=dy/l*r_;dz=0}
 for(let m=0;m<4;m++){const bb=b-m*.07;if(bb<=0)continue;const r=R_*(1-Math.exp(-bb*3.4))*(1+.04*bb)*(.93+.12*h2(j,7));const f=k<.45?(.45+.55*Math.sin(t_*30+j*2.1)**2):1;pt(x+dx*r,y+dy*r-g*bb*bb*R_,z+dz*r,(o.sz||.03)*R_*(1-m*.23)*Math.min(1,k*2.2)*f,m==0&&k>.82?0xffffff:cs[j%cs.length])}}
 flash(x,y,z+.05,R_*3.2*(1-.4*ss(0,.5,b)),cs[0],(o.fg??.7)*Math.exp(-b*2.6))};
const rastro=(x,y,z,s,t,dx=0,len=.9,c=0xffd070)=>{for(let j=0;j<26;j++){const v=(h2(j,3)+t*2.2)%1;pt(x-dx*v*len+(h2(j,1)-.5)*.16*s*v*2,y-v*len*s,z+(h2(j,2)-.5)*.1*s,.035*s*(1-v),v<.4?0xfff2b0:c)}flash(x,y-.05*s,z,.9*s,0xffb050,.7)};
let t_=0;
const RO=new T.Group();S.add(RO);{const m=M(0xf0324a,.4),c=cy(m,RO);link(c,V(0,-.2,0),V(0,.2,0),.085);const w=cy(whi,RO);link(w,V(0,-.03,0),V(0,.06,0),.09);const k=new T.Mesh(new T.ConeGeometry(.12,.2,20),yel);k.position.y=.3;RO.add(k);link(cy(wood,RO),V(.08,-.55,0),V(.08,.1,0),.014)}
const foguete=(x,y,z,s,rz=0)=>{RO.visible=true;RO.position.set(x,y,z);RO.scale.setScalar(s);RO.rotation.set(0,0,rz)};
/* tubo, mesinha do botao */
const TU_=new T.Group();S.add(TU_);{const m=M(0x3a4060,.45,{metalness:.3}),c=new T.Mesh(new T.CylinderGeometry(.17,.17,.7,24,1,true),new T.MeshStandardMaterial({color:0x3a4060,roughness:.45,side:2}));c.position.y=.38;c.castShadow=true;TU_.add(c);const r=new T.Mesh(new T.TorusGeometry(.17,.03,8,28),yel);r.rotation.x=Math.PI/2;r.position.y=.73;TU_.add(r);rb(m,.7,.08,.5,.02,0,.04,0,TU_)}
const BT=new T.Group();S.add(BT);const btM=M(0x2a78e8,.45);let btN,btP;{btP=cy(met,BT);link(btP,V(0,0,0),V(0,.8,0),.045);rb(btM,.42,.12,.32,.04,0,.84,0,BT);rb(yel,.3,.03,.24,.01,0,.905,0,BT);btN=cy(M(0xff2a3d,.3,{emissive:0xff1020,emissiveIntensity:.5}),BT);btN.scale.set(.085,.07,.085)}
/* cesto do balao e plataforma */
const CB_g=new T.Group();S.add(CB_g);{const m=new T.MeshStandardMaterial({roughness:.8,side:2,map:tex(256,128,g=>{g.fillStyle='#d99a4a';g.fillRect(0,0,256,128);for(let i=0;i<16;i++)for(let j=0;j<8;j++){g.fillStyle=(i+j)%2?'#b8742e':'#f0c070';g.fillRect(i*16+1,j*16+2,14,12)}},3,1)});const c=new T.Mesh(new T.CylinderGeometry(.66,.56,.8,44,1,true),m);c.position.y=.36;c.castShadow=true;CB_g.add(c);const r=new T.Mesh(new T.TorusGeometry(.66,.05,12,48),M(0x9a5a24,.7));r.rotation.x=Math.PI/2;r.position.y=.76;CB_g.add(r);for(const a of[.7,2.44,3.84,5.58]){const q=cy(M(0xfff0d0,.8),CB_g);link(q,V(Math.cos(a)*.66,.76,Math.sin(a)*.66),V(Math.cos(a)*.8,3.3,Math.sin(a)*.8),.016)}
 const bT=tex(512,64,g=>{['#ff4a6a','#fff2d8','#3ac8d0','#fff2d8'].forEach((q,i)=>{g.fillStyle=q;g.fillRect(i*128,0,128,64)})},4,1);const b=new T.Mesh(new T.SphereGeometry(2.1,48,30),new T.MeshStandardMaterial({map:bT,roughness:.7}));b.position.y=5.15;b.scale.y=1.05;CB_g.add(b);rb(met,.5,.05,.08,.02,-.66,.84,.3,CB_g)}
const PF=new T.Group();S.add(PF);{rb(M(0x34c0a0,.5),1.15,.12,.8,.04,0,0,0,PF);rb(M(0xffffff,.5),1.17,.04,.82,.01,0,-.03,0,PF);for(const s of[-1,1]){const q=cy(M(0xfff0d0,.8),PF);link(q,V(s*.5,.05,0),V(s*.62,1.0,0),.012);PF.userData['c'+s]=q;const b=el(M(s<0?0xffd23d:0xff5a8a,.35),s*.62,1.25,0,.26,.31,.26,PF);PF.userData['b'+s]=b}}
/* ---------- Marte e Mercurio ---------- */
const Ma=mk('mar');gnd(Ma,0xc4602e,1.0,4,12);rocks(Ma,0x8f3f1e,12,31);mts(Ma,[0xa8502a,0x9a4424,0xb8603a],9,5,6);{const q=new T.Mesh(new T.DodecahedronGeometry(.3,1),M(0x9a4a26,.95));q.position.set(-.92,.12,-.5);q.scale.set(1.15,.8,1);q.castShadow=true;Ma.add(q)}
const Me=mk('mer');gnd(Me,0x9a948e,.9,14,41);rocks(Me,0x6e6862,14,53);{const q=el(bas(0xffec9a),6.5,12.5,-40,2.3,2.3,2.3,Me);q.castShadow=false;glow(0xfff0c0,13,Me,6.5,12.5,-39,.8)}
/* regua Terra x Marte */
const COe=[[0x2f8af0,0x8fd0ff],[0xf0682a,0xffb080]].map(([a,b])=>{const t=tex(32,64,g=>{g.fillStyle='#'+a.toString(16).padStart(6,'0');g.fillRect(0,0,32,64);g.fillStyle='#'+b.toString(16).padStart(6,'0');g.fillRect(0,0,32,32)});const q=new T.Mesh(BG,new T.MeshStandardMaterial({map:t,roughness:.6}));q.castShadow=true;S.add(q);q.userData.t=t;return q});
/* setas de pressao */
const AS_=[...Array(6)].map(()=>{const g=new T.Group();S.add(g);const m=bas(0xffffff);const b=new T.Mesh(new T.BoxGeometry(.24,.1,.04),m);b.position.x=-.12;g.add(b);const c=new T.Mesh(new T.ConeGeometry(.13,.2,4),m);c.rotation.z=-Math.PI/2;c.position.x=.08;g.add(c);return g});
/* ondas de som */
const OND=[...Array(6)].map(()=>{const q=new T.Mesh(new T.TorusGeometry(1,.02,8,40,1.3),bas(0xffffff,{transparent:true,depthWrite:false}));S.add(q);return q});
/* foguete em corte */
const CW=new T.Group();S.add(CW);{const sh=new T.MeshStandardMaterial({color:0xf0324a,roughness:.4,side:2}),y2=new T.MeshStandardMaterial({color:0xffc81f,roughness:.5,side:2});const c=new T.Mesh(new T.CylinderGeometry(.4,.4,1.15,40,1,true,Math.PI/2,Math.PI),sh);c.castShadow=true;CW.add(c);const k=new T.Mesh(new T.ConeGeometry(.52,.6,40,1,true,Math.PI/2,Math.PI),y2);k.position.y=.87;CW.add(k);for(const x of[-.4,.4]){const l=cy(whi,CW);link(l,V(x,-.575,0),V(x,.575,0),.028)}rb(whi,.86,.06,.42,.02,0,-.6,-.2,CW);const p=cy(wood,CW);link(p,V(.3,-1.05,-.25),V(.3,-.3,-.25),.035);
 const oT=tex(128,64,g=>{g.fillStyle='#1f8af0';g.fillRect(0,0,128,64);g.fillStyle='#fff';g.font='900 44px Poppins';g.textAlign='center';g.fillText('O',32,48);g.fillText('O',96,48)});CW.userData.f=[];CW.userData.o=[];for(let i=0;i<44;i++){const r=Math.sqrt(h2(i,1))*.3,x=-.3+.6*((i%5)+.5*(((i/5)|0)%2))/4.5,y=-.48+.122*((i/5)|0);if(y>.52)continue;const o_=(i*7)%3==0||(i*5)%4==1;const q=el(o_?M(0xffffff,.3,{map:oT}):M(0x6a5a50,.8),x,y,.0+.03*h2(i,3),.068,.068,.068,CW);if(o_){q.rotation.y=Math.PI*.0-1.57+Math.PI/2*0;q.userData.o=1;CW.userData.o.push(q)}else CW.userData.f.push(q);q.userData.p=q.position.clone()}
 for(let i=0;i<5;i++)el(bas([0xff5a8a,0x5af0a0,0xffe04a,0x6ab8ff,0xff9a3a][i]),(i-2)*.13,.68+.09*(i%2),.0,.065,.065,.065,CW)}
/* lampada de ideia */
const LP=new T.Group();S.add(LP);{el(bas(0xffe45a),0,0,0,.24,.26,.24,LP);const c=cy(met,LP);link(c,V(0,-.4,0),V(0,-.2,0),.12);glow(0xffd23d,1.5,LP,0,0,-.1,.8);LP.userData.r=[...Array(8)].map((_,i)=>{const q=new T.Mesh(new T.CapsuleGeometry(.028,.13,4,8),bas([0xff5a8a,0x5af0ff,0xffe04a,0x8aff8a][i%4]));LP.add(q);return q})}
/* janelinha da Nina */
const PIP=new T.Group();S.add(PIP);const PR=.17;{const t=tex(256,256,g=>{g.fillStyle='#ff8f70';g.fillRect(0,0,256,256);g.fillStyle='#ffd45a';g.fillRect(0,176,256,80);g.fillStyle='#fff';g.fillRect(120,38,104,92);g.fillStyle='#1d2468';g.fillRect(128,46,88,76);g.fillStyle='#fff';g.fillRect(169,46,6,76)});PIP.add(new T.Mesh(new T.CircleGeometry(PR,56),bas(0xffffff,{map:t})));const r=new T.Mesh(new T.TorusGeometry(PR,.0085,10,64),bas(0x4df3ff));PIP.add(r)}
/* ---------- tempo ---------- */
const st=L.map((l,i)=>i?l.t-.12:0);st.push(D.frames/D.fps);const at=k=>st[L.findIndex(l=>l.k==k)],LD_=k=>L.find(l=>l.k==k).d;
const TQ=at('vizi')+.3,TV=at('venus')+.62,TM=at('marte')+.1,TMb=at('longe')+.25,TJ=at('chao')+.75,TF=at('caiu')-.15,TK=at('merc')+1.15,TE_=at('estoura')+.02,TS=at('silen')+.15,TSa=at('saiu')+.85;
const FFc=at('fim')+LD_('fim')-1.2;
const DEF={
dog:{s:'ter',c:[0,1.42,8.1,0,1.12,0],d:[-.03,1.3,7.4,-.03,1.05,0]},
vizi:{s:'ter',c:[.0,1.4,7.8,.0,1.12,0],d:[.0,1.38,7.5,.0,1.08,0],N:[-.5,1.78,.35,.7]},
acho:{s:'ter',c:[.06,1.5,7.6,.08,1.16,0],d:[.1,1.5,7.0,.14,1.16,0]},
botao:{s:'ven',c:[.02,1.5,7.6,.02,1.26,0],d:[.02,1.5,7.2,.02,1.26,0],p:1},
venus:{s:'ven',c:[.0,1.5,7.3,.0,1.26,0],d:[-.02,1.5,7.0,-.02,1.26,0]},
ar:{s:'ven',c:[.02,1.5,7.2,.02,1.3,0],d:[-.0,1.5,6.8,-.0,1.3,0],p:1},
marte:{s:'mar',c:[.0,1.45,7.6,.0,1.32,0],d:[.0,1.45,7.2,.0,1.34,0]},
sofa:{s:'mar',c:[.0,1.4,7.4,.0,1.4,0],d:[.0,1.35,7.2,.0,1.55,0],p:1},
longe:{s:'mar',c:[.1,.95,7.4,.0,2.1,0],d:[.1,.95,7.6,.0,2.2,0]},
quatro:{s:'mar',c:[.04,1.5,8.0,.02,1.7,0],d:[.04,1.5,7.8,.02,1.7,0],p:1},
som:{s:'mar',c:[.12,1.3,6.9,.1,1.62,0],d:[.2,1.4,6.2,.2,1.5,0]},
jup:{s:'jup',c:[.08,1.7,7.6,.08,1.3,0],d:[.06,1.75,7.2,.06,1.26,0]},
chao:{s:'jup',c:[.04,1.6,7.7,.04,1.34,0],d:[.02,1.6,7.4,.02,1.34,0],p:1},
caiu:{s:'jup',c:[-.02,1.8,7.5,-.02,1.2,0],d:[-.02,1.85,7.1,-.02,1.14,0]},
merc:{s:'mer',c:[.02,1.5,7.5,.02,1.32,0],d:[.04,1.5,7.0,.04,1.34,0]},
estoura:{s:'mer',c:[.08,.95,7.6,.0,2.15,0],d:[.08,.95,8.0,.0,2.25,0],p:1},
semar:{s:'mer',c:[.24,1.6,6.6,.24,1.42,0],d:[.28,1.6,6.1,.3,1.44,0]},
dentro:{s:'mer',c:[.02,1.55,7.4,.02,1.36,0],d:[.0,1.55,6.9,.0,1.36,0]},
silen:{s:'mer',c:[.06,1.2,7.6,.04,1.75,0],d:[.06,1.2,7.3,.04,1.72,0]},
ideia:{s:'mer',c:[.06,1.55,7.3,.06,1.5,0],d:[.06,1.55,6.9,.06,1.52,0],p:1},
saiu:{s:'ter',c:[-.1,1.45,7.7,-.1,1.14,0],d:[-.1,1.4,7.3,-.1,1.08,0]},
fim:{s:'ter',c:[-.04,1.45,7.6,-.04,1.14,0],d:[-.02,1.45,7.2,-.02,1.14,0],N:[-.62,2.18,-.1,.5]}};
const SH=L.map(l=>({k:l.k,...DEF[l.k]})),ZX=.5;
const mP=(A,B,k)=>A.map((q,j)=>Array.isArray(q)?q.map((v,m)=>mix(v,B[j][m],k)):(k>.6?B[j]:q));
function cen(k,a,t,du){let p=P.idle,lk=[0,.05],x=E_.flat;const on=(u,v)=>ss(u,v,a),w=Math.sin(t*12)*.04,wv=(q,j,dx,dy)=>q.map((v,m)=>m==j?[v[0]+dx,v[1]+dy,v[2]]:v);const aperta=T_=>{const b=t-T_,h=b>-.22&&b<.2?-.13*Math.sin((b+.22)/.42*3.14):0;return wv(P.bot,1,0,h)};
 if(k=='dog'){p=mP(wv(wv(P.susto,1,w,w),3,-w,w),P.aponta,on(1.95,2.3));lk=[mix(-.85,-.6,on(1.9,2.3)),mix(-.75,mix(-.5,.0,on(2.8,3.1)),on(1.9,2.3))];x=on(1.9,2.2)>.5?E_.shock:E_.worry}
 if(k=='vizi'){p=mP(P.aponta,P.cabeca,on(.2,.5));lk=[mix(-.6,-.5,on(.3,.6)),mix(0,-.7,on(.3,.7))];x=a<1.4?E_.shock:E_.worry}
 if(k=='acho'){p=mP(P.cabeca,P.vocev,on(.1,.45));p=mP(p,P.hips,on(1.2,1.6));lk=[0,.05];x=E_.angry}
 if(k=='botao'){p=aperta(1e9);lk=[mix(-.5,0,on(1.2,1.5)),mix(.35,-.25,on(.5,.8)*(1-on(1.2,1.5)))];x=E_.smug}
 if(k=='venus'){p=mP(aperta(TV),P.shrug,ss(TV+.55,TV+.85,t));const h=ss(TV+.1,TV+.4,t);lk=[mix(-.45,-.75,h),mix(-.5,-.05,h)];x=t<TV+.5?E_.happy:E_.flat}
 if(k=='ar'){p=mP(P.shrug,P.hips,on(.1,.5));lk=[-.7,mix(.0,.1,on(.2,.5))];x=a<2.2?E_.flat:E_.worry}
 if(k=='marte'){const h=on(2.85,3.1);p=mP(aperta(TM+.0),P.shrug,on(.45,.8));p=mP(p,P.festa,h);if(h>.5)p=wv(wv(p,1,w,w),3,-w,w);lk=[mix(-.5,0,on(.4,.7)),mix(-.3,.05,on(.4,.7))];x=h>.5||a<.8?E_.happy:E_.flat}
 if(k=='sofa'){p=mP(P.festa,P.hips,on(.05,.4));lk=[-.55,.3];x=E_.flat}
 if(k=='longe'){p=mP(P.hips,P.sobeE,on(.05,.35));lk=[-.45,.95];x=E_.shock}
 if(k=='quatro'){p=mP(P.sobeE,P.hips,on(.5,.9));lk=[-.65,mix(-.2,.85,on(1.8,3.6))];x=a<2.6?E_.flat:E_.shock}
 if(k=='som'){p=mP(P.hips,P.ouve,on(.05,.35));p=mP(p,P.vocev,on(1.4,1.7));lk=[mix(-.5,0,on(1.3,1.6)),mix(.45,.05,on(1.3,1.6))];x=a<1.4?E_.flat:E_.worry}
 if(k=='jup'){p=mP(P.ouve,P.shrug,on(.6,.9));lk=[mix(0,-.4,on(.7,1)),mix(.05,-.85,on(.7,1))];x=a<.7?E_.happy:E_.shock}
 if(k=='chao'){p=mP(P.shrug,aperta(TJ),on(.1,.45));p=mP(p,P.cheeks,ss(TJ+.9,TJ+1.2,t));lk=[mix(-.5,-.75,ss(TJ,TJ+.3,t)),mix(-.4,.0,ss(TJ,TJ+.3,t))];x=t<TJ+.9?E_.flat:E_.worry}
 if(k=='caiu'){p=mP(P.cheeks,P.susto,on(0,.2));p=wv(p,3,-w,w);lk=[-.7,mix(-.1,-.9,on(.1,.9))];x=E_.shock}
 if(k=='merc'){p=aperta(TK);p=mP(p,P.shrug,ss(TK+.5,TK+.8,t));lk=[mix(-.0,-.5,on(.5,.8)),mix(.05,-.6,on(.5,.8))];const b=ss(TK+.75,TK+1,t);lk=[mix(lk[0],0,b),mix(lk[1],.05,b)];x=t<TK+.5?E_.happy:E_.worry}
 if(k=='estoura'){p=mP(P.shrug,P.cabeca,on(.2,.55));lk=[mix(0,-.35,on(.15,.4)),mix(.05,.95,on(.15,.4))];x=E_.shock}
 if(k=='semar'){p=mP(P.cabeca,P.shrug,on(.05,.35));lk=[0,.05];x=E_.worry}
 if(k=='dentro'){p=mP(P.shrug,P.hips,on(.2,.5));lk=[-.65,-.1];x=a<1.2?E_.flat:E_.happy}
 if(k=='silen'){const h=on(1.0,1.3);p=mP(mP(P.hips,P.festa,on(.05,.35)),P.chama,h);lk=[0,mix(.4,.05,h)];x=E_.happy}
 if(k=='ideia'){const h=on(du-1.3,du-1.0);p=mP(mP(P.chama,P.hips,on(.05,.4)),P.sobeE,h);lk=[mix(-.55,-.1,h),mix(.3,.85,h)];x=h>.5?E_.happy:E_.flat}
 if(k=='saiu'){const h=ss(TSa-.1,TSa+.2,t);p=mP(P.ouve,P.aponta,h);lk=[mix(-.2,-.6,h),mix(.3,-.55,h)];x=h>.5?E_.happy:E_.flat}
 if(k=='fim'){const h=ss(FFc-.1,FFc+.12,t);p=mP(mP(P.aponta,P.vocev,on(.1,.4)),P.festa,0);p=mP(p,P.festa,on(1.3,1.6));p=mP(p,P.vocev,h);lk=[0,.05];x=t<FFc?E_.happy:E_.smug}
 return{p,lk,x}}
const CC=[[0x5aff8a,0xb8ffb0],[0xffd23d,0xfff0a0],[0xff5a8a,0xffb0c8],[0x5ad0ff,0xb0ecff]];
window.draw=(f,cover)=>{const t=f/D.fps;t_=t;let i=0;while(i<SH.length-1&&t>=st[i+1])i++;const s=SH[i],a=t-st[i],du=st[i+1]-st[i];
 const u=cl(a/du),k=s.k,env=(D.env[f]||0)*.6+(D.env[f+1]||0)*.4,e=u*(1.6-.6*u),ter=s.s=='ter',fim=k=='saiu'||k=='fim';
 for(const n in sets)sets[n].visible=n==s.s;const wz=L[i].w!='n',on=t>=L[i].t-.03&&t<L[i].t+L[i].d,talkZ=wz&&on,talkN=!wz&&on;
 for(const q of[...FL_,...FM,duck,EA,AT,PT,IS,LAN,DG,RO,TU_,BT,CB_g,PF,...COe,...AS_,...OND,CW,LP,PIP,...FGs])q.visible=false;FOG.intensity=0;scf.visible=false;HG.visible=!ter;lamp.intensity=0;fi=0;fg=0;
 Z.visible=true;N.visible=!!(s.N||s.p)&&!cover;Z.scale.setScalar(1);Z.position.set(ZX,0,0);Z.rotation.set(0,0,.02*Math.sin(t*1.3));N.rotation.set(0,0,0);
 if(s.N){N.position.set(...s.N.slice(0,3));N.scale.setScalar(s.N[3])}
 const C=cen(k,a,t,du);let p=C.p,lk=C.lk,x=C.x,shk=0;const en=ss(0,.22,a);if(i&&en<1){const B=cen(SH[i-1].k,st[i]-st[i-1],st[i],st[i]-st[i-1]);p=mP(B.p,p,en);lk=lk.map((v,j)=>mix(B.lk[j],v,en))}
 if(cover){p=P.susto;lk=[-.75,-.4];x=E_.shock}
 if(t>TQ+.6&&t<TQ+.85)shk=.018;
 if(s.s=='jup'){const o_=.05*Math.sin(t*1.5);Z.position.y=o_;Z.rotation.z=.03*Math.sin(t*1.2)}
 const cp=s.c.map((v,j)=>mix(v,s.d[j],e)),po=V(cp[0],cp[1],cp[2]),lo=V(cp[3],cp[4],cp[5]);if(cover){po.set(-.16,1.5,7.6);lo.set(-.16,1.35,0)}else if(i)po.lerp(lo,.05*Math.exp(-a*7));
 {arms(p,t,shk>.015);const b_=Math.sin(t*2.6)*.014;body.scale.set(1-b_*.5,1+b_,1);HD.position.y=1.72+b_*1.5+(talkZ?env*.03:0);
  HD.rotation.set(-lk[1]*.3+(talkZ?Math.sin(t*6)*.025:0),lk[0]*.42+Math.sin(t*1.1)*.03,Math.sin(t*1.7)*.03);
  LG.forEach(l=>{l.b.position.set(l.s*.21,.09,.07);link(l.a,V(l.s*.18,.56,0),V(l.s*.21,.15,.04),.145)});
  const bl=(t*.37+.13)%1<.045||(t*.61+.4)%1<.03?.1:1;eyes.forEach(([g,q])=>{g.scale.y=x.e*(a<.25?1:bl);g.scale.x=mix(1,x.e,.5);q.position.set(lk[0]*.045,cl(lk[1],-1,1)*.045,0)});brows.forEach((q,j)=>{const m=j?1:-1;q.position.y=.215+x.b+(talkZ?env*.012:0);q.rotation.z=Math.PI/2+m*x.r});
  mouth(x.w*(talkZ?1-env*.18:1),x.s,talkZ?.012+env*.12:x==E_.shock?.07:x==E_.happy?.05:0);cheek.forEach(q=>q.visible=false)}
 Z.updateMatrixWorld(true);
 cam.up.set(0,1,0);po.x+=Math.sin(t*61)*shk+Math.sin(t*.9)*.03;po.y+=Math.cos(t*53)*shk+Math.sin(t*.7)*.02;cam.position.copy(po);cam.lookAt(lo);cam.updateMatrixWorld();sky.position.copy(cam.position);
 const botao=(T_,c,y0=0,post=true)=>{BT.visible=true;BT.position.set(ZX-.78,y0,.46);btP.visible=post;btM.color.set(c);const b=t-T_;btN.position.y=.945-(b>-.03&&b<.25?.045:0)};
 /* ---------- terraco ---------- */
 if(ter){toalha(cover?.6:t);copos(cover?1.6:t,TQ);guard(cover?1.4:t);PRJ.visible=fim;const pb=fim?ss(TSa+.75,TSa+1.35,t):0;PSI.visible=pb>0;if(pb>0){const h=(WY1-WY0-.04)*pb;psM.scale.set(WX1-WX0-.1,h,1);psM.position.set((WX0+WX1)/2,WY1-h/2,WZ+.1);psB.position.set((WX0+WX1)/2,WY1-h,WZ+.13)}
  if(!fim){const q=cover?1.55:t;/* fogos do vizinho */for(let j=-1;j<9;j++){const tb=j*.95-.55,b=q-tb,m=((j%4)+4)%4,X=[-1.1,.35,-1.75,-.45][m],Y=[4.3,4.9,3.5,5.1][m];burst(X,Y-.9,-6.5,[1.15,.95,1.0,.9][m],b,CC[m%2?1:0],{g:.12,sz:.034,fg:.8,n:54});if(b>-.55&&b<=0)rastro(X,mix(1.2,Y-.9,ss(-.55,0,b)),-6.5,.8,t)}
   dog(-.47,0,-.32,1.18,0,1,0,q)}
  else{const g=ss(TSa-.35,TSa+.75,t),wv_=ss(TSa+.1,TSa+.6,t);/* fumacinha do fim dos fogos */if(pb<1&&k=='saiu')for(let j=0;j<3;j++){const v=cl((a+.6)/2.6);flash([-1.1,.3,-1.7][j],3.5+[0,.7,-.4][j]+.3*v,-6.4,1.7+v,0x8a90b8,.22*(1-v))}
   const hop=g>0&&g<1?.05*Math.abs(Math.sin(g*12)):0;dog(mix(-.47,-.42,g),hop,mix(-.32,.42,g),1.18,mix(0,.28,g),1-wv_,wv_,t);
   if(pb>=.9){const T0=TSa+1.3;for(let j=0;j<7;j++){const b=t-T0-j*.62,m=j%4;burst([-.75,.15,-.3,-.95,.05,-.6,.2][j],[2.45,2.6,2.0,1.75,2.1,2.6,1.7][j],WZ+.15,.42,b,CC[(m+2)%4],{g:.06,fl:1,n:42,sz:.05,d:1.6,fg:.35})}const l=.6+.2*Math.sin(t*5);flash(-.46,TY+.11,-.72,.5,0xfff2a0,l)}}}
 /* ---------- Venus ---------- */
 if(s.s=='ven'){if(k!='ar'){TU_.visible=true;TU_.position.set(-.95,-.1,-5);TU_.scale.setScalar(1.5);botao(TV,0x2a78e8)}const b=t-TV-.12;
  if(k!='ar'){if(b<0){foguete(-.95,1.05,-5,1.3)}else{const T1=.85,v=cl(b/T1),y=1.0+1.0*(1-(1-v)**2);if(b<T1){foguete(-.95+.03*Math.sin(t*50),y,-5,1.3,.1*Math.sin(t*20));rastro(-.95,y-.35,-5,1.1,t)}else burst(-.95,y,-5,.62,b-T1,CC[1],{g:.35,sz:.05,d:1.2,n:44})}}
  else{const h=ss(.1,.6,a),y=1.02+.16*Math.sin(a*2.2)*ss(0,.8,a)-.25*ss(du-.8,du-.1,a);foguete(-.52+.012*Math.sin(t*55),y,-1.4,1.25,.08*Math.sin(t*16)-1.1*ss(du-.75,du-.15,a));if(a<du-.8)rastro(-.52,y-.33,-1.4,.8,t,0,.45);AS_.forEach((g,j)=>{const an=[0,Math.PI,Math.PI/2+.5,Math.PI/2-.5,-.5,Math.PI+.5][j],r=.72+.09*Math.sin(t*8)+.8*(1-h);g.visible=h>.02;g.position.set(-.52+Math.cos(an)*r*.72,y+.05+Math.sin(an)*r*.86,-1.35);g.rotation.z=an+Math.PI;g.scale.setScalar(.85*h)})}}
 /* ---------- Marte ---------- */
 if(s.s=='mar'){duck.visible=k!='longe';duck.position.set(-.92,.33,-.48);duck.scale.setScalar(.72);duck.rotation.set(0,-.25,.04*Math.sin(t*3));if(k!='quatro'){TU_.visible=true;TU_.position.set(-.3,-.1,-9);TU_.scale.setScalar(1.8)}if(k!='quatro'&&k!='som')botao(TM,0x8a4af0);
  if(k=='marte'||k=='sofa'||k=='longe'){const b=t-TM-.1,q=cl(b/(TMb-TM-.1)),y=mix(1.1,4.8,q),rx=-.3+.35*Math.sin(q*3)-.95*q**4;if(b<0)foguete(-.3,1.15,-9,1.6);else if(q<1){foguete(rx,y,-9,1.6*(1-.2*q));rastro(rx,y-.45,-9,1.5,t,0,1.0)}else burst(-1.2,y+.1,-9,2.3,t-TMb,CC[2].concat(CC[1]),{g:.07,sz:.032,d:2.3,n:90});burst(1.3,5.2,-9.5,1.5,t-TMb-.55,CC[0],{g:.07,sz:.036,d:2,n:60});burst(-2.0,5.6,-9.5,1.3,t-TMb-1.0,CC[3],{g:.07,sz:.036,d:2,n:56})}
  if(k=='quatro'){const h1=ss(.15,.9,a),h2_=ss(1.6,4.0,a),HE=.78,HM_=HE*4;[[COe[0],-1.02,HE*h1],[COe[1],-.2,HM_*h2_]].forEach(([q,X,h],j)=>{q.visible=h>.01;q.position.set(X,h/2+.05,-2.5);q.scale.set(.3,h,.3);q.userData.t.repeat.set(1,h/.39)});const y1=.05+HE*h1,y2=.05+HM_*h2_;if(h1<1&&a>.15){foguete(-1.02,y1+.3,-2.5,.8)}if(a>.9)burst(-1.02,y1+.32,-2.4,.42,(a-.9)%1.9,CC[3],{g:.2,sz:.055,n:40});if(a>1.6&&h2_<1){foguete(-.2,y2+.35,-2.5,.9);rastro(-.2,y2+.1,-2.3,.55,t,0,.5)}if(a>4.0)burst(-.2,y2+.3,-2.4,.8,a-4.0,CC[2].concat(CC[1]),{g:.08,sz:.045,n:64})}
  if(k=='som'){burst(-1.5,4.0,-9,1.4,a+.1,CC[2],{g:.07,sz:.028,d:2.4,n:64,fg:.5});OND.forEach((q,j)=>{const v=(a*.75-j*.16);if(v<=0||v>1)return;q.visible=true;q.position.set(-1.5,4.0,-8.6);q.scale.setScalar(.5+4.2*v);q.rotation.z=-1.35;q.material.opacity=.95*(1-v)**1.4})}}
 /* ---------- Jupiter ---------- */
 if(s.s=='jup'){puffs.forEach(g=>{const d=g.userData;g.position.set(((d.x+d.v*t*1.3+10)%20+20)%20-10,d.y+.1*Math.sin(t+d.x),d.z-3)});CB_g.visible=true;CB_g.position.set(ZX,Z.position.y,0);CB_g.rotation.z=Z.rotation.z;botao(TJ,0xff8a1a,Z.position.y,false);
  const q=t-TF,yy=.55+.05*Math.sin(t*1.8)-(q>0?2.6*q*q:0),X=-.72,ZZ=-1.6;PF.visible=true;PF.position.set(X,yy,ZZ);PF.rotation.z=q>0?-1.1*q:.04*Math.sin(t*1.7);for(const s_ of[-1,1]){const c=PF.userData['b'+s_];c.visible=!(q>0&&s_<0);PF.userData['c'+s_].visible=c.visible}if(q>0&&q<.5)burst(X-.62,1.8,ZZ,.4,q,[0xffd23d],{d:.5,n:20,sz:.07,fg:.5});TU_.visible=true;TU_.position.copy(PF.position).add(V(0,.06,0).applyAxisAngle(V(0,0,1),PF.rotation.z));TU_.rotation.z=PF.rotation.z;TU_.scale.setScalar(.8);
  const b=t-TJ-.1;if(b>=0&&b<3){const v=cl(b/.7),px=X-.0+.42*v,py=1.2+.62*Math.sin(v*1.9);if(b<.7){foguete(px,py,ZZ,.8,-1.5*v);rastro(px-.1*v,py-.15,ZZ,.7,t,.5,.4)}else burst(px,py,ZZ+.1,.55,b-.7,CC[2],{g:.8,sz:.055,d:1.2,n:48})}
  if(k=='chao'&&a>1.9)AS_.slice(0,3).forEach((g,j)=>{const v=(t*1.3+j*.33)%1;g.visible=true;g.position.set(-.95+j*.3,.62-.5*v,.3);g.rotation.z=-Math.PI/2;g.scale.setScalar(.8*Math.sin(v*3.14))})}else TU_.rotation.z=0;
 /* ---------- Mercurio ---------- */
 if(s.s=='mer'){if(k!='dentro'){TU_.visible=true;TU_.position.set(-.55,-.1,-7);TU_.scale.setScalar(1.6)}if(k=='merc'||k=='estoura'||k=='silen')botao(k=='silen'?TS-.05:TK,0x2ac87a);
  if(k=='merc'||k=='estoura'){const b=t-TK-.08,q=cl(b/(TE_-TK-.08)),y=mix(1.05,5.6,q);if(b<0)foguete(-.55,1.1,-7,1.45);else if(q<1){foguete(-.55+.2*q,y,-7,1.4);rastro(-.55+.2*q,y-.4,-7,1.3,t,0,1.0)}else burst(-.35,y-.2,-7,2.1,t-TE_,CC[3].concat(CC[2],CC[1]),{g:0,sz:.031,d:3.2,n:130,fg:.8})}
  if(k=='silen'){burst(-.75,3.6,-7,1.2,a,CC[0],{g:0,sz:.034,d:2.1,n:64});burst(.9,4.1,-7.5,.9,a-.4,CC[2],{g:0,sz:.036,d:1.7,n:54})}
  if(k=='dentro'){const z_=pop(a+.05);CW.visible=true;CW.position.set(-.52,1.42,.05);CW.scale.setScalar(.95*Math.max(.01,z_));CW.rotation.set(0,.12*Math.sin(t*1.4),.03*Math.sin(t*2));const h=ss(.9,1.3,a);CW.userData.o.forEach((q,j)=>{q.scale.setScalar(.068*(1+.35*h*(.5+.5*Math.sin(t*9+j))));q.rotation.y=-1.57+.2*Math.sin(t*2+j)});if(a>1.5){const c=V(-.52,.72,.25);for(let j=0;j<30;j++){const v=(h2(j,1)+t*1.9)%1,an=h2(j,2)*6.28;pt(c.x+Math.cos(an)*v*.35,c.y-v*.32+Math.sin(an)*.08,c.z+.1,.028*(1-v),j%2?0xffe08a:0xff8a3a)}flash(c.x,c.y,c.z,.8,0xffb050,.8)}}
  if(k=='ideia'){const b=a-(du-1.45);if(b>0){LP.visible=true;LP.position.set(.02,2.72,.1);LP.scale.setScalar(.72*pop(b));LP.userData.r.forEach((q,j)=>{const an=j*.785+t*1.4;q.position.set(Math.cos(an)*.44,Math.sin(an)*.44,0);q.rotation.z=an-1.5708;q.scale.setScalar(1+.2*Math.sin(t*9+j))})}}}
 for(let j=fi;j<NW;j++)sety(FW,j,0,-50,0,0,0,0);FW.instanceMatrix.needsUpdate=true;FW.instanceColor.needsUpdate=true;
 /* janelinha */
 if(s.p&&!cover){const g=(x,y,z)=>cam.localToWorld(V(x,y,z)),X=-.285,Y=.36,pk=Math.max(.01,i&&SH[i-1].p?1:pop(a+.04));PIP.visible=true;PIP.position.copy(g(X,Y,-3.2));PIP.quaternion.copy(cam.quaternion);PIP.scale.setScalar(pk);N.position.copy(g(X-.055,Y+.045+.006*Math.sin(t*2.3),-3.08));N.scale.setScalar(.2*pk);dog(0,0,0,.2*pk,.15,.25,k=='sofa'?1:.4,t);DG.position.copy(g(X+.055,Y-.155,-3.08));DG.rotation.set(0,.0,0);DG.rotateX(0)}
 /* luz e ceu por lugar */
 const SK={ter:[0x0c1040,0x3a3a90,.8,.3],ven:[0xc8701c,0xffc860,0,0],mar:[0xb87850,0xf0c090,0,0],jup:[0xd89a68,0xffe8c8,0,0],mer:[0x020208,0x07070f,1,.1]}[s.s],LZ={ter:[0xffe8c8,2.6,0xfff0dc,0xc08a60,1.25],ven:[0xffd898,2.7,0xffd8a0,0xa05a20,1.1],mar:[0xffe8d0,2.8,0xffe0c8,0x9a5030,1.0],jup:[0xfff0d8,2.8,0xfff4e4,0xc89060,1.15],mer:[0xffffff,3.4,0xb8c0e0,0x6a6660,.7]}[s.s];
 U.a.value.set(cc(SK[0],SK[0],0));U.b.value.set(cc(SK[1],SK[1],0));U.s.value=SK[2];U.n.value=SK[3];U.t.value=t;U.be.value=0;
 key.color.set(LZ[0]);key.intensity=LZ[1];key.position.set(ter?-1.2:1.8,ter?5.2:6,6.2);key.target.position.set(0,1,0);hemi.color.set(LZ[2]);hemi.groundColor.set(LZ[3]);hemi.intensity=LZ[4];S.environmentIntensity=.36;S.fog=s.s=='ven'?FGv:s.s=='mar'?FGm:null;rim.color.set(0xbfd8ff);rim.intensity=1;nl.distance=3;
 if(N.visible){nl.intensity=s.p?.05:.5;if(!s.p){N.position.y+=Math.sin(t*2.3)*.04;N.lookAt(mix(N.position.x,cam.position.x,.8),cam.position.y,cam.position.z)}else N.quaternion.copy(cam.quaternion);N.rotateZ(Math.sin(t*1.9)*.07);nb.forEach((q,j)=>{const v=talkN?.02+env*.075*(.5+.5*Math.sin(t*31+j*1.7)):.012;q.scale.set(.02,v,.012)});const q=(t*.43)%1<.04?.15:1;ne.forEach(m=>m.scale.y=.045*q)}else nl.intensity=0;nl.position.set(0,0,.5);
 R.render(S,cam);o.drawImage(R.domElement,0,0,W,H);
 const vg=o.createRadialGradient(W/2,H*.45,H*.3,W/2,H*.5,H*.72);vg.addColorStop(0,'rgba(5,3,25,0)');vg.addColorStop(1,'rgba(5,3,25,.18)');o.fillStyle=vg;o.fillRect(0,0,W,H);
 if(cover){txt(cover[0],W/2,265,`900 ${cover[2]||140}px Poppins`,'#fff',30);txt(cover[1],W/2,440,`900 ${cover[3]||150}px Poppins`,'#ffd23d',32);return}
 if(t<3.4)qbox(t,t<.3?mix(.92,1,ss(0,.3,t)):1-ss(3.2,3.4,t)*.999);
 const op=(kk,sel)=>{if(kk<=0)return;o.save();o.translate(0,35);opc('FESTA','SOFÁ',kk,sel,'#e0304e','#2a6ae0');o.restore()};
 const loc={botao:'VÊNUS',marte:'MARTE',jup:'JÚPITER',merc:'MERCÚRIO'}[k];
 if(loc&&k!='marte')pill(loc,190,pop(a-.08),{botao:'#d8641a',jup:'#b86a34',merc:'#5a6078'}[k],72);
 if(k=='marte'){if(a<1.0)pill('MARTE',190,pop(a-.05),'#c8481e',72);const h=a>2.75;op(pop(a-1.35),h?-0:-1);if(a>=1.0)txt('A VIRADA:',W/2,205,'900 60px Poppins','#fff',16)}
 if(k=='sofa'){op(1,1);txt('A VIRADA:',W/2,205,'900 60px Poppins','#fff',16)}
 if(k=='ar')pill('UMAS 90 VEZES MAIS PRESSÃO',190,pop(a-.9),'#d8641a',54);
 if(k=='quatro'){if(a>.5)lab('TERRA',-1.02,1.85,-2.2,pop(a-.5),'#8fd0ff',0);if(a>1.7)lab('MARTE',-.2,1.2,-2.2,pop(a-2.3),'#ffd0a8',0);pill('UMAS 4 VEZES MAIS ALTO',190,pop(a-3.7),'#c8481e',58)}
 if(k=='chao')pill('MAIS DE 2 VEZES A NOSSA GRAVIDADE',190,pop(a-1.7),'#b86a34',46);
 if(k=='estoura')pill('SEM BARULHO',190,pop(a-1.5),'#2a5ac8',64);
 if(k=='dentro'){pill('OXIGÊNIO NA MISTURA',190,pop(a-1.0),'#1f8af0',62)}
 if(k=='fim'){const f0=FFc-st[i];if(a>.35&&a<f0-.06)pill('SEGUE O ZÉ',250,pop(a-.4)*(1+.03*Math.sin(t*7)),'#ff3d5a',78);if(a>=f0)op(pop(a-f0),0)}
 captions(i,t)};
const FGv=new T.Fog(0xe89a48,10,40),FGm=new T.Fog(0xdca078,14,52);
window.shots=st;draw(0);window.ready=true;
