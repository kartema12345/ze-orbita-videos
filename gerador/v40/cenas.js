/* V40: e se a sua nave furasse */
Object.assign(P,{
susto:[[-.72,1.12,.12],[-.5,1.34,.5],[.66,1.12,.12],[.68,1.6,.36],0,0],
mostra:[[-.66,1.0,.16],[-.9,1.3,.36],[.6,.84,.2],[.46,.72,.42],1,0],
cobre:[[-.6,1.3,.2],[-.32,1.78,.42],[.62,1.3,.2],[.42,1.86,.42],0,0],
pega:[[-.5,.72,.34],[-.4,.38,.62],[.5,.72,.34],[.36,.36,.66],0,0],
boca:[[-.62,1.12,.3],[-.44,1.5,.62],[.62,1.12,.3],[.44,1.5,.62],0,0],
procura:[[-.56,.8,.34],[-.5,.5,.66],[.66,1.3,.2],[.52,1.93,.36],0,0],
pegaT:[[-.7,.98,.14],[-1.02,1.06,.12],[.6,.84,.2],[.5,.66,.4],0,0],
corre1:[[-.52,.8,-.24],[-.42,1.0,.2],[.52,.84,.3],[.34,1.22,.56],0,0],
corre2:[[-.52,.84,.3],[-.34,1.22,.56],[.52,.8,-.24],[.42,1.0,.2],0,0],
puxa:[[-.5,.9,.34],[-.22,1.12,.62],[.66,1.06,.02],[.72,1.34,-.3],0,0],
ouve:[[-.62,1.18,.18],[-.52,1.6,.2],[.62,1.18,.18],[.52,1.6,.2],0,0],
tubo:[[-.62,.92,.28],[-.42,1.16,.62],[.58,.84,.2],[.44,.74,.44],0,0],
fimv:[[-.62,.92,.28],[-.42,1.16,.62],[.56,.92,.34],[.42,1.0,.72],0,2]});
/* macacao turquesa, sem capacete nem mochila */
suit.color.set(0x12a6a0);navy.color.set(0x0c5f74);HG.visible=false;
body.children.slice(3).forEach((q,j)=>{if(q.geometry.type!='TorusGeometry')q.visible=false});
{const c=M(0xffe9c8,.6);const nk=cy(skin,Z);nk.scale.set(.15,.22,.15);nk.position.y=1.26;rb(c,.2,.13,.05,.02,-.16,.98,.33,body).rotation.y=-.35;rb(M(0xffc81f,.4),.12,.05,.03,.012,.17,1.0,.345,body).rotation.y=.35;const z=cy(M(0xdfe6f2,.3),body);link(z,V(0,.6,.345),V(0,1.12,.30),.014)}
AR.forEach(A=>{for(const q of[A.h,A.f,A.ft,A.th])q.material=skin});
const tex=(w,h,f,rx=1,ry=1)=>{const t=canv(w,h,f);t.repeat.set(rx,ry);return t};
/* ---------- cabine coral pousada na Lua ---------- */
const Ca=mk('cab');const WZ=-1.6,HX=-.56,HY=1.62;
{const l=[],cs=[0xff9478,0xffb49a,0xfff0dc,0xff8468];for(let i=-5;i<9;i++)for(let j=0;j<6;j++)l.push([i*.84,.42+j*.84,WZ-.1,.8,.8,.2,0,0,0,i<1&&i>-3&&j<3?[0xff8468,0xf57a60][(i+j+8)%2]:cs[(i*2+j*3+30)%4]]);inst(new RB(1,1,1,3,.07),M(0xffffff,.55),l,Ca);
 const f=new T.Mesh(new T.PlaneGeometry(16,9),new T.MeshStandardMaterial({roughness:.7,map:tex(256,256,g=>{g.fillStyle='#8a5a6a';g.fillRect(0,0,256,256);g.fillStyle='#a87080';g.fillRect(6,6,244,244);g.fillStyle='#b98292';for(let i=0;i<4;i++)for(let j=0;j<4;j++){g.beginPath();g.arc(32+i*64,32+j*64,9,0,7);g.fill()}},10,6)}));f.rotation.x=-Math.PI/2;f.position.set(0,0,1);f.receiveShadow=true;Ca.add(f);
 rb(M(0x0c5f74,.5),16,.14,.1,.03,0,.07,WZ+.06,Ca);for(const x of[-.2,1.9,4])rb(bas(0xfffbe8),1.3,.09,.12,.03,x,4.02,WZ+.1,Ca)}
/* janela com a Lua la fora */
const JX=-.5,JY=2.62,JR=.5;{const t=canv(512,512,(g)=>{g.fillStyle='#05051a';g.fillRect(0,0,512,512);for(let i=0;i<90;i++){g.fillStyle='#fff';g.globalAlpha=.3+.7*h2(i,2);const r=1+2*h2(i,4);g.fillRect(h2(i,1)*512,h2(i,3)*330,r,r)}g.globalAlpha=1;g.fillStyle='#2f86e8';g.beginPath();g.arc(395,130,46,0,7);g.fill();g.fillStyle='#5fc070';g.beginPath();g.ellipse(385,120,20,13,.5,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.ellipse(405,150,26,7,.2,0,7);g.fill();g.fillStyle='#9a9ca8';g.beginPath();g.moveTo(0,370);for(let i=0;i<=16;i++)g.lineTo(i*32,356+22*Math.sin(i*1.3)+10*Math.sin(i*3.1));g.lineTo(512,512);g.lineTo(0,512);g.fill();g.fillStyle='#7c7e8c';for(const[x,y,r]of[[110,420,34],[300,440,48],[430,410,22],[210,400,16]]){g.beginPath();g.ellipse(x,y,r,r*.34,0,0,7);g.fill()}});
 const q=new T.Mesh(new T.CircleGeometry(JR,56),bas(0xffffff,{map:t}));q.position.set(JX,JY,WZ+.03);Ca.add(q);const r=new T.Mesh(new T.TorusGeometry(JR,.085,14,56),M(0x0c5f74,.4));r.position.set(JX,JY,WZ+.08);r.castShadow=true;Ca.add(r);for(let i=0;i<10;i++){const a=i*.6283;el(met,JX+Math.cos(a)*JR,JY+Math.sin(a)*JR,WZ+.17,.028,.028,.02,Ca)}}
/* furo com borda amassada */
const furo=(p,x,y,z,s)=>{const g=new T.Group();p.add(g);g.position.set(x,y,z);g.scale.setScalar(s);const h=new T.Mesh(new T.CircleGeometry(.1,30),bas(0x04040f));h.position.z=.012;g.add(h);const r=new T.Mesh(new T.TorusGeometry(.105,.022,10,30),M(0x5a2018,.6));r.position.z=.014;g.add(r);for(let i=0;i<9;i++){const a=i*.698,c=new T.Mesh(new T.ConeGeometry(.03,.12,4),M(0xc85a40,.6));c.position.set(Math.cos(a)*.15,Math.sin(a)*.15,.02);c.rotation.z=a-Math.PI/2;g.add(c)}for(let i=0;i<5;i++){const a=i*1.256+.3,l=cy(bas(0x7a2c1c),g);link(l,V(Math.cos(a)*.14,Math.sin(a)*.14,.012),V(Math.cos(a+.2)*(.19+.05*h2(i,3)),Math.sin(a+.2)*(.19+.05*h2(i,3)),.012),.009)}return g};
const FU=furo(Ca,HX,HY,WZ+.02,1);
/* suporte com o rolo */
const RX=-.8,RY=1.08,RZ=.02;const SUP=new T.Group();Ca.add(SUP);SUP.position.set(RX,0,RZ);SUP.rotation.y=.62;{link(cy(met,SUP),V(0,0,0),V(0,.78,0),.035);const b=cy(met,SUP);b.scale.set(.17,.04,.17);b.position.y=.02;for(const s of[-1,1])rb(met,.035,.42,.07,.015,s*.2,.94,0,SUP);rb(met,.44,.05,.07,.02,0,.76,0,SUP);link(cy(met,SUP),V(-.2,RY,0),V(.2,RY,0),.02)}
const paM=new T.MeshStandardMaterial({color:0xffffff,roughness:.9,emissive:0x8a8a90,emissiveIntensity:.25}),caM=new T.MeshStandardMaterial({roughness:.9,map:tex(128,64,g=>{g.fillStyle='#b98a5a';g.fillRect(0,0,128,64);g.strokeStyle='#7a5230';g.lineWidth=9;for(let i=-1;i<5;i++){g.beginPath();g.moveTo(i*42,64);g.lineTo(i*42+42,0);g.stroke()}})});
const mkTb=(p)=>{const g=new T.Group();p.add(g);const q=new T.Mesh(new T.CylinderGeometry(.075,.075,.34,28,1,true),caM);caM.side=2;q.rotation.z=Math.PI/2;q.castShadow=true;g.add(q);return g};
const TB=mkTb(S);const RO=new T.Mesh(new T.CylinderGeometry(1,1,.3,40),paM);RO.castShadow=true;S.add(RO);const ROf=[-1,1].map(s=>{const q=new T.Mesh(new T.RingGeometry(.25,1,40),new T.MeshStandardMaterial({color:0xeceaf2,roughness:.9,side:2,map:tex(256,256,g=>{g.fillStyle='#fff';g.fillRect(0,0,256,256);g.strokeStyle='#c9c6d6';g.lineWidth=3;for(let r=34;r<128;r+=11){g.beginPath();g.arc(128,128,r,0,7);g.stroke()}})}));RO.add(q);q.rotation.x=-s*Math.PI/2;q.position.y=s*.502;return q});
/* fita de papel */
const NS=70,fiT=tex(64,64,g=>{g.fillStyle='#fff';g.fillRect(0,0,64,64);g.fillStyle='#c4c6d8';for(let i=0;i<8;i++)g.fillRect(i*8,28,5,5);g.fillStyle='#dfe8ff';for(let i=0;i<3;i++){g.beginPath();g.arc(12+i*20,50,4,0,7);g.fill();g.beginPath();g.arc(22+i*18,12,4,0,7);g.fill()}});
const mkR=(p,m)=>{const g=new T.BufferGeometry(),ix=[],uv=[];for(let i=0;i<=NS;i++){uv.push(0,i/NS,1,i/NS);if(i<NS)ix.push(i*2,i*2+1,i*2+2,i*2+1,i*2+3,i*2+2)}g.setAttribute('position',new T.BufferAttribute(new Float32Array((NS+1)*6),3));g.setAttribute('uv',new T.BufferAttribute(new Float32Array(uv),2));g.setIndex(ix);const q=new T.Mesh(g,m);q.frustumCulled=false;q.castShadow=true;p.add(q);return q};
const setR=(q,f)=>{const a=q.geometry.attributes.position;for(let i=0;i<=NS;i++){const[p,w]=f(i/NS);a.setXYZ(i*2,p.x-w.x,p.y-w.y,p.z-w.z);a.setXYZ(i*2+1,p.x+w.x,p.y+w.y,p.z+w.z)}a.needsUpdate=true;q.geometry.computeVertexNormals();q.visible=true};
const fM=new T.MeshStandardMaterial({map:fiT,side:2,roughness:.9,emissive:0x9a9aa4,emissiveIntensity:.35});fiT.repeat.set(1,9);const FI=mkR(S,fM),fiO=fiT.clone();fiO.repeat.set(1,6);const FO=mkR(S,new T.MeshBasicMaterial({map:fiO,side:2,toneMapped:false}));
/* vaso, placa WC, painel */
{const w=M(0xfdfcff,.25);const g=new T.Group();Ca.add(g);g.position.set(-1.05,0,-.95);g.scale.setScalar(.95);const b=new T.Mesh(new T.CylinderGeometry(.27,.17,.42,32),w);b.position.y=.24;b.scale.z=1.2;b.castShadow=true;g.add(b);const s=new T.Mesh(new T.TorusGeometry(.22,.055,12,36),M(0x0c8f96,.4));s.rotation.x=Math.PI/2;s.position.y=.47;s.scale.y=1.2;g.add(s);const t=new T.Mesh(new T.CircleGeometry(.2,30),bas(0x5ac8e8));t.rotation.x=-Math.PI/2;t.position.y=.455;g.add(t);rb(w,.56,.5,.22,.06,0,.74,-.36,g);rb(met,.12,.05,.03,.01,.14,.86,-.24,g)}
plate('BANHEIRO','#0c5f74',.62,Ca,-1.16,2.12,WZ+.03,420,120,66);
{const g=new T.Group();Ca.add(g);g.position.set(1.02,1.35,WZ+.06);rb(M(0x0c5f74,.5),.66,.78,.1,.05,0,0,0,g);for(let i=0;i<12;i++){const c=[0xff4a6a,0xffd23d,0x5affc0,0x5ac8ff][(i*5)%4];rb(M(c,.3,{emissive:c,emissiveIntensity:.5}),.1,.1,.05,.02,-.21+(i%4)*.14,.24-(i/4|0)*.17,.06,g)}rb(whi,.46,.14,.04,.02,0,-.27,.06,g)}
/* prateleira com coisas */
const SHX=.98,SHY=2.42;const PR_=new T.Group();S.add(PR_);rb(M(0xffe2b8,.6),1.1,.07,.42,.02,0,0,0,PR_);for(const s of[-1,1])rb(met,.05,.2,.3,.01,s*.38,-.12,-.05,PR_);
const cx=(c,w,h,t)=>{const g=new T.Group();S.add(g);rb(M(c,.6),w,h,.26,.03,0,h/2,0,g);if(t)plate(t,'#ffffff',w*.8,g,0,h/2,.135,256,110,64,'#1c1440');return g};
const IT=[cx(0x19b8a6,.3,.3,'SOPA'),cx(0xffc81f,.24,.42,'CHÁ'),cx(0x8a5ae0,.28,.22,'')];
/* fita de reparo prateada */
const FT=new T.Group();S.add(FT);{const a=new T.Mesh(new T.TorusGeometry(.125,.062,16,44),M(0x9aa4b8,.3,{metalness:.55}));a.scale.z=1.7;a.castShadow=true;FT.add(a);const b=new T.Mesh(new T.CylinderGeometry(.078,.078,.2,32,1,true),new T.MeshStandardMaterial({color:0xff5a3a,side:2,roughness:.7}));b.rotation.x=Math.PI/2;FT.add(b);rb(M(0xff3d5a,.5),.09,.02,.2,.005,0,.187,0,FT)}
/* papeizinhos que voam para o furo */
const PAP=new T.InstancedMesh(new T.PlaneGeometry(1,1),new T.MeshStandardMaterial({side:2,roughness:.9,emissive:0x555555,emissiveIntensity:.4}),44);PAP.frustumCulled=false;for(let i=0;i<44;i++)PAP.setColorAt(i,new T.Color([0xffffff,0xffd23d,0x7af0e0,0xff8ab0][i%4]));S.add(PAP);
/* ar visivel: risquinhos que correm para o furo */
const AIR=new T.InstancedMesh(new T.SphereGeometry(1,8,6),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.72,depthWrite:false,toneMapped:false}),40);AIR.frustumCulled=false;S.add(AIR);
const aO=new T.Object3D();const ar=(t,hx,hy,hz,k=1,n=40,z1=1.0)=>{AIR.visible=true;for(let j=0;j<40;j++){const v=(h2(j,1)+t*(.55+.3*h2(j,2)))%1,q=v*v,an=h2(j,3)*6.283,R_=.5+1.3*h2(j,4),x=mix(hx+Math.cos(an)*R_,hx,q),y=mix(hy+Math.sin(an)*R_*.8,hy,q),z=mix(hz+.25+z1*h2(j,5),hz+.05,q);const s=j<n?Math.sin(v*3.14)*k:0;aO.position.set(x,y,z);aO.scale.set(.008*s,.008*s,(.05+.13*v)*s+1e-5);aO.lookAt(hx,hy,hz);aO.updateMatrix();AIR.setMatrixAt(j,aO.matrix)}AIR.instanceMatrix.needsUpdate=true};
/* ---------- corte da parede: ar empurra ---------- */
const Do=mk('dois');{const m=M(0xff9478,.5),e=M(0xfff0dc,.5);for(const s of[-1,1]){rb(m,.34,1.5,1.0,.05,0,1.62+s*.98,0,Do);rb(e,.36,.16,1.02,.03,0,1.62+s*.3,0,Do)}}
const BA=new T.InstancedMesh(new T.SphereGeometry(1,20,14),M(0x4ab8ff,.25,{emissive:0x1a6ac0,emissiveIntensity:.35}),90),BO=new T.InstancedMesh(new T.SphereGeometry(1,8,6),bas(0x0a1030),180);for(const q of[BA,BO]){q.frustumCulled=false;S.add(q)}
{const q=new T.Mesh(new T.PlaneGeometry(6,9),bas(0xffd2bd));q.position.set(-3.0,1.6,-1);Do.add(q)}const SE_=new T.Group();Do.add(SE_);{const m=bas(0xffd23d);const b=new T.Mesh(new T.BoxGeometry(.5,.13,.08),m);SE_.add(b);const c=new T.Mesh(new T.ConeGeometry(.16,.28,4),m);c.rotation.z=-Math.PI/2;c.position.x=.38;SE_.add(c)}
/* ---------- Estacao: remendo e abrigo ---------- */
const Es=mk('est');{const l=[],cs=[0xc9d6ee,0xe8effa,0xa9bce0,0xdfe8f8];for(let i=-3;i<4;i++)for(let j=-1;j<6;j++)l.push([i*.84,.42+j*.84,WZ-.1,.8,.8,.2,0,0,0,cs[(i*2+j*3+30)%4]]);inst(new RB(1,1,1,3,.07),M(0xffffff,.5),l,Es)}
const FE=furo(Es,0,1.5,WZ+.02,2.3);
const RE=new T.Group();Es.add(RE);{const a=new T.Mesh(new T.CylinderGeometry(.42,.42,.06,44),M(0xff8a1c,.45));a.rotation.x=Math.PI/2;a.castShadow=true;RE.add(a);const b=new T.Mesh(new T.CylinderGeometry(.33,.36,.05,44),M(0xffc060,.4));b.rotation.x=Math.PI/2;b.position.z=.05;RE.add(b);const c=new T.Mesh(new T.TorusGeometry(.42,.035,10,48),dk);c.position.z=.0;RE.add(c);for(let i=0;i<6;i++){const q=i*1.047;el(met,Math.cos(q)*.35,Math.sin(q)*.35,.06,.035,.035,.03,RE)}}
const Ab=mk('abr');const mkW=(p,c,R_,x0,y0,z)=>{const s=new T.Shape();s.moveTo(-6,-3);s.lineTo(6,-3);s.lineTo(6,7);s.lineTo(-6,7);s.closePath();const h=new T.Path();h.absarc(x0,y0,R_,0,6.2832,true);s.holes.push(h);const q=new T.Mesh(new T.ShapeGeometry(s,48),M(c,.7));q.position.z=z;q.receiveShadow=true;p.add(q);const r=new T.Mesh(new T.TorusGeometry(R_+.04,.09,14,60),M(0xffb02a,.4));r.position.set(x0,y0,z+.04);r.castShadow=true;p.add(r);return q};
mkW(Ab,0x5a7ac8,.82,.0,1.62,-1.3);{const l=[];for(let i=-3;i<4;i++)for(let j=0;j<5;j++)l.push([i*.7,j*.7,-3.2,.66,.66,.1,0,0,0,[0x2ac08a,0x54d8a8][(i+j+8)%2]]);inst(new RB(1,1,1,2,.05),M(0xffffff,.6),l,Ab);for(const s of[-1,1])for(const y of[.0,3.3]){link(cy(M(0xffd23d,.4),Ab),V(-3,y,-1.15),V(3,y,-1.15),.04)}}
const mkD=(p,x,y,z,R_,c)=>{const g=new T.Group();p.add(g);g.position.set(x+R_,y,z);const d=new T.Mesh(new T.CylinderGeometry(R_,R_,.12,56),M(c,.45));d.rotation.x=Math.PI/2;d.position.x=-R_;d.castShadow=true;g.add(d);const r=new T.Mesh(new T.TorusGeometry(R_*.72,.035,10,48),whi);r.position.set(-R_,0,.07);g.add(r);const w=new T.Mesh(new T.TorusGeometry(R_*.28,.045,10,30),M(0xff3d5a,.4));w.position.set(-R_,0,.14);g.add(w);for(let i=0;i<3;i++){const a=i*2.094,l=cy(M(0xff3d5a,.4),g);link(l,V(-R_,0,.13),V(-R_+Math.cos(a)*R_*.28,Math.sin(a)*R_*.28,.14),.025)}g.userData.w=w;return g};
const D1=mkD(Ab,0,1.62,-1.22,.84,0xe8f0ff);
const B1=boneco(0xe8623a,0x3a2014,0xd8a07a),B2=boneco(0x2ac0a0,0x1c1420,0x8a5a3c),B3=boneco(0xffc83a,0x6a3a1c,0xf0c0a0);
/* ---------- capsula indigo ---------- */
const Cp=mk('cap');mkW(Cp,0x4a3fa8,.86,.55,1.6,-1.5);{const l=[];for(let i=-4;i<6;i++)for(let j=0;j<5;j++)l.push([i*.84,.42+j*.84,-3.6,.8,.8,.1,0,0,0,[0xff9478,0xffb49a,0xfff0dc,0xff8468][(i*2+j*3+30)%4]]);inst(new RB(1,1,1,2,.07),M(0xffffff,.6,{emissive:0x6a3020,emissiveIntensity:.3}),l,Cp);
 const f=new T.Mesh(new T.PlaneGeometry(12,6),M(0x2a2470,.8));f.rotation.x=-Math.PI/2;f.receiveShadow=true;Cp.add(f);for(let i=0;i<4;i++)rb(M(0x5e52c8,.6),.62,.5,.06,.05,-1.05,.55+i*.62,-1.46,Cp);for(let i=0;i<3;i++){const c=[0xffb02a,0x5affc0,0xff6a8a][i];el(M(c,.3,{emissive:c,emissiveIntensity:.8}),-1.2+i*.16,2.99,-1.42,.04,.04,.03,Cp)}
 link(cy(M(0xffb02a,.4),Cp),V(-1.6,3.28,-1.42),V(-.2,3.28,-1.42),.035);
 for(const[x,c]of[[-1.02,0xff7a4a]]){const g=new T.Group();Cp.add(g);g.position.set(x,0,-.75);rb(M(c,.7),.66,.18,.6,.07,0,.55,0,g);rb(M(c,.7),.66,1.0,.18,.07,0,1.08,-.28,g);rb(whi,.4,.2,.1,.05,0,1.5,-.16,g);rb(dk,.3,.5,.3,.05,0,.26,0,g)}}
const D2=mkD(Cp,.55,1.6,-1.42,.88,0xffe2b8);
/* ---------- cidade na montanha ---------- */
const Mo=mk('mon');const verd=[0x4aa860,0x6ac070,0x3a9058];{const f=new T.Mesh(new T.CircleGeometry(30,60),M(0x7acb78,.95));f.rotation.x=-Math.PI/2;f.receiveShadow=true;Mo.add(f);mts(Mo,[0x7aa8c8,0x8ab8d4,0x6a98bc],9,31,8);
 const g=new T.ConeGeometry(2.3,2.7,40,14),a=g.attributes.position;for(let j=0;j<a.count;j++){const y=a.getY(j);if(y>.72){a.setY(j,.72+.02*h2(j,3))}const k=.92+.2*fb(a.getX(j)*1.4+3,y*1.3,a.getZ(j)*1.4);a.setX(j,a.getX(j)*k);a.setZ(j,a.getZ(j)*k)}g.computeVertexNormals();const q=new T.Mesh(g,M(0x58b468,.95,{flatShading:true}));q.position.set(.1,1.35,-.8);q.castShadow=q.receiveShadow=true;Mo.add(q);
 const cas=[0xffd23d,0xff7a5a,0xf6f0ff,0x7ad0ff,0xff9ac0];for(let i=0;i<9;i++){const x=.1+(-.52+(i%4)*.34+(i>7?.2:0)),z=-.42-(i/4|0)*.32,h=.2+.12*h2(i,4),y=2.07;rb(M(cas[i%5],.7),.25,h,.22,.02,x,y+h/2,z,Mo);const r=new T.Mesh(new T.ConeGeometry(.21,.16,4),M(0xc8503a,.7));r.rotation.y=Math.PI/4;r.position.set(x,y+h+.08,z);r.castShadow=true;Mo.add(r);rb(M(0x4a2a1a,.6),.06,.1,.02,.008,x,y+.06,z+.115,Mo)}
 for(let i=0;i<16;i++){const an=.2+i*.17,rr=1.35+.35*h2(i,2),y=1.35+1.35-(rr/2.3)*2.7;const t=new T.Mesh(new T.ConeGeometry(.1,.3,8),M(verd[i%3],.9));t.position.set(.1+Math.cos(an)*rr,y+.14,-.8+Math.sin(an)*rr);t.castShadow=true;Mo.add(t)}}
/* ---------- tempo ---------- */
const st=L.map((l,i)=>i?l.t-.12:0);st.push(D.frames/D.fps);const at=k=>st[L.findIndex(l=>l.k==k)],END=st.at(-1);
const TK0=3.2,TP=5.0,TS_=at('prat')+.62,TFT=at('fita')+.5,TC=at('fecha')+1.02,TPG=at('trinta')+1.0;
const clk=t=>Math.max(0,70-Math.max(0,Math.min(t,TC)-TK0));
const DEF={
furo:{s:'cab',c:[-.05,1.62,7.3,-.02,1.5,0],d:[-.12,1.68,6.7,-.1,1.62,0],p:'susto',x:'shock'},
prazo:{s:'cab',c:[.2,1.62,7.5,.16,1.55,0],d:[.18,1.62,7.2,.14,1.55,0],p:'mostra',x:'shock',N:[1.12,2.12,.3,.62]},
prat:{s:'cab',c:[.1,1.66,7.5,.1,1.55,0],d:[.14,1.62,7.2,.14,1.42,0],p:'cobre',x:'shock'},
ralo:{s:'cab',c:[.2,1.62,7.1,.16,1.52,0],d:[.2,1.62,6.7,.16,1.52,0],p:'cheeks',x:'worry',N:[1.0,2.42,.3,.68]},
fita:{s:'cab',c:[.05,1.5,8.0,0,1.0,0],d:[-.05,1.45,7.7,-.06,.95,0],p:'pega',x:'worry'},
escolha:{s:'cab',c:[.2,1.62,7.1,.18,1.42,0],d:[.2,1.62,6.7,.18,1.42,0],p:'shrug',x:'worry'},
grita:{s:'cab',c:[.12,1.6,6.1,.1,1.5,0],d:[.12,1.6,5.5,.14,1.54,0],p:'boca',x:'shock'},
vira:{s:'cab',c:[.12,1.62,6.8,.1,1.45,0],d:[.14,1.62,6.4,.12,1.45,0],p:'hips',x:'flat',N:[-.52,2.12,.5,.9]},
suga:{s:'cab',c:[.1,1.62,7.6,.06,1.5,0],d:[.06,1.62,7.2,.04,1.5,0],p:'fall',x:'shock'},
empurra:{s:'dois',c:[.2,1.9,8.2,0,1.62,0],d:[-.2,1.8,7.7,0,1.62,0],N:[.86,.92,.4,.62]},
tapa:{s:'cab',c:[.0,1.62,6.6,.0,1.55,0],d:[-.03,1.62,6.1,-.03,1.58,0],p:'mostra',x:'angry'},
remendo:{s:'est',c:[.3,1.6,6.4,0,1.5,-1.6],d:[-.1,1.55,5.6,0,1.5,-1.6],N:[-.74,2.42,-.6,.62]},
sumiu:{s:'cab',c:[.0,1.45,7.9,-.05,1.05,0],d:[-.1,1.4,7.5,-.12,1.0,0],p:'procura',x:'worry'},
para:{s:'abr',c:[0,1.7,7.6,0,1.5,0],d:[0,1.7,7.1,0,1.52,0],N:[0,2.95,.4,.72]},
trinta:{s:'cab',c:[.02,1.62,7.1,.02,1.5,0],d:[.0,1.62,6.7,-.02,1.5,0],p:'panic',x:'shock'},
corre:{s:'cab',c:[.3,1.6,7.4,.3,1.4,0],d:[2.4,1.6,7.2,2.5,1.4,0],p:'corre1',x:'worry',N:[.9,2.5,.3,.6]},
fecha:{s:'cap',c:[.1,1.66,7.3,.08,1.5,0],d:[.14,1.64,6.9,.12,1.5,0],p:'puxa',x:'shock',N:[-.72,2.72,-.2,.55]},
ouvido:{s:'cap',c:[-.1,1.62,6.0,-.1,1.56,0],d:[-.12,1.62,5.5,-.12,1.58,0],p:'ouve',x:'worry'},
pista:{s:'cap',c:[.0,1.62,6.7,-.0,1.5,0],d:[.04,1.62,6.4,.02,1.5,0],p:'ouve',x:'flat',N:[.72,2.1,.45,.9]},
cidade:{s:'mon',c:[.6,2.2,8.6,0,1.75,-.6],d:[-.4,2.5,7.9,0,1.85,-.6]},
ufa:{s:'cap',c:[-.1,1.62,6.1,-.1,1.42,0],d:[-.1,1.62,5.7,-.1,1.4,0],p:'tubo',x:'worry'},
fim:{s:'cap',c:[-.02,1.62,6.6,-.02,1.45,0],d:[-.05,1.62,6.1,-.05,1.45,0],p:'tubo',x:'happy',N:[.7,2.12,.2,.56]}};
const SH=L.map(l=>({k:l.k,...DEF[l.k]}));
window.draw=(f,cover)=>{const t=f/D.fps;let i=0;while(i<SH.length-1&&t>=st[i+1])i++;const s=SH[i],a=t-st[i],du=st[i+1]-st[i];
 const u=cl(a/du),k=s.k,sc=s.s,env=(D.env[f]||0)*.6+(D.env[f+1]||0)*.4,e=u*(1.6-.6*u),is=(...l)=>l.includes(k),cz=sc=='cab',cp_=sc=='cap';
 for(const n in sets)sets[n].visible=n==sc||(n=='bon'&&k=='para');const wz=L[i].w!='n',on=t>=L[i].t-.03&&t<L[i].t+L[i].d,talkZ=wz&&on,talkN=!wz&&on;
 for(const q of[...FL_,...FM,duck,EA,AT,PT,IS,LAN,TB,RO,FI,FO,PR_,...IT,FT,PAP,AIR,BA,BO,B1,B2,B3])q.visible=false;FOG.intensity=0;scf.visible=false;HG.visible=false;lamp.intensity=0;
 Z.visible=!!s.p;N.visible=!!s.N&&!cover;Z.scale.setScalar(1);let x=E_[s.x||'flat'],p=P[s.p||'idle'],shk=0,lk=[0,.05],run=0;
 const wv=(j,dx,dy,dz=0)=>{p=p.map((v,m)=>m==j?[v[0]+dx,v[1]+dy,v[2]+dz]:v)};
 const zx=cz?.37:-.32;Z.position.set(zx,0,0);Z.rotation.set(0,0,.02*Math.sin(t*1.3));
 if(N.visible){N.position.set(...s.N.slice(0,3));N.scale.setScalar(s.N[3])}
 /* bracos: mistura com a pose da cena anterior */
 const en=ss(0,.22,a),pv_=i?SH[i-1]:null,pp=pv_&&pv_.p&&pv_.s==sc?P[pv_.p=='corre1'?'corre1':pv_.p]:null;
 if(k=='furo'){const w=.05*Math.sin(t*13);wv(1,w,w);wv(3,-w,w);lk=t<1.5?[-.95,-.35]:[-.8,.2];shk=.004}
 if(k=='prazo'){lk=[mix(-.8,.75,ss(.0,.35,a)*(1-ss(1.0,1.3,a))),mix(.1,.45,ss(0,.3,a))];x=a<.3?E_.shock:E_.worry}
 if(k=='prat'){const b=ss(TS_-.1,TS_+.15,t);x=t<TS_?E_.worry:E_.shock;lk=[mix(0,.85,b),mix(.05,.5,b)-ss(TS_+.2,TS_+.9,t)*1.1];p=P.cheeks.map((q,j)=>Array.isArray(q)?q.map((v,m)=>mix(v,P.cobre[j][m],b)):q);shk=t>TS_+.75&&t<TS_+1.15?.02:0;if(t>TS_)Z.position.x=zx-.1*b}
 if(k!='prat'&&cz&&t>TS_)Z.position.x=zx-.1;
 if(k=='ralo'){lk=[mix(.8,.5,u),.3]}
 if(k=='fita'){const v=ss(TFT,TFT+1.2,t);lk=[mix(.7,-1,v),-.9];Z.rotation.x=.16;const w=.06*Math.sin(t*12);wv(1,w,0);wv(3,w,0);x=t<TFT+.1?E_.worry:E_.shock}
 if(k=='escolha'){lk=[0,.05]}
 if(k=='grita'){lk=[-.1,.4];x=E_.shock;if(a>1.05){lk=[-.6,.4]}shk=a<.9?.008:0}
 if(k=='vira'){lk=[-.65,.35]}
 if(k=='suga'){const w=.07*Math.sin(t*9);wv(1,w,w);wv(3,w,-w);lk=[-.7+.3*Math.sin(t*5),.3];Z.rotation.z=.07+.03*Math.sin(t*6);shk=.005}
 if(k=='tapa'){lk=a<.9?[-.75,.15]:[0,.05]}
 if(k=='sumiu'){lk=[Math.sin(t*3.2)*.95,-.4+.35*Math.sin(t*2)];Z.rotation.x=.1}
 if(k=='trinta'){lk=a<.8?[0,.5]:[-.6,.1]}
 let hold=ss(TPG,TPG+.3,t);
 if(k=='trinta'){const g=ss(TPG-.3,TPG,t);p=P.panic.map((q,j)=>Array.isArray(q)?q.map((v,m)=>mix(v,P.pegaT[j][m],g)):q)}
 const go=k=='corre'?Math.pow(cl((a-.35)/(du-.35)),1.5):0;
 if(k=='corre'){const g=.5+.5*Math.sin(t*15),w0=ss(.1,.4,a);p=P.corre1.map((q,j)=>Array.isArray(q)?q.map((v,m)=>mix(v,P.corre2[j][m],g)):q);run=w0;Z.position.x=.2+go*3.1;Z.position.y=.07*Math.abs(Math.sin(t*15))*w0;Z.rotation.y=.55*w0;Z.rotation.z=-.12*w0;lk=[.5,.1]}
 if(k=='fecha'){const v=ss(TC-.5,TC,t);lk=v<1?[.9,.1]:[0,.05];x=v<1?E_.shock:E_.happy;const w=.05*Math.sin(t*16)*(1-v);wv(3,w,w);shk=t>TC&&t<TC+.28?.02:0;Z.rotation.y=.3*(1-v)}
 if(k=='ouvido'){lk=[.15*Math.sin(t*3),.1];x=a<.5?E_.shock:E_.worry;shk=a<.25?.012:0}if(k=='pista')lk=[.7,.25];
 if(k=='ufa'){lk=a<1.1?[0,.05]:[-.3,-.7];x=a<.8?E_.happy:E_.worry}
 const f0=k=='fim'?L[i].d-1.12:0;if(k=='fim'){const g=ss(f0-.08,f0+.14,a);p=P.tubo.map((q,j)=>Array.isArray(q)?q.map((v,m)=>mix(v,P.fimv[j][m],g)):(g>.6?P.fimv[j]:0));x=a<f0?E_.happy:E_.shock;lk=[0,.05]}
 if(cover){lk=[-.95,-.3];Z.position.x=.34}
 if(pp&&en<1&&!is('prat','trinta','fim'))p=p.map((q,j)=>Array.isArray(q)?q.map((v,m)=>mix(pp[j][m],v,en)):q);
 /* olhos nao pulam no corte */
 const cp=s.c.map((v,j)=>mix(v,s.d[j],k=='corre'?ss(.35,du,a):e)),po=V(cp[0],cp[1],cp[2]),lo=V(cp[3],cp[4],cp[5]);if(cover){po.set(-.02,1.7,7.2);lo.set(-.04,1.72,0)}else if(i&&k!='corre')po.lerp(lo,.05*Math.exp(-a*7));
 if(k=='furo'&&!cover){const g=ss(1.5,2.0,t);po.lerp(V(-.3,1.8,5.7),g*.8);lo.lerp(V(-.28,1.72,0),g*.8)}
 if(Z.visible){arms(p,t,shk>.015);const b_=Math.sin(t*2.6)*.014;body.scale.set(1-b_*.5,1+b_,1);HD.position.y=1.72+b_*1.5+(talkZ?env*.03:0);
  HD.rotation.set(-lk[1]*.2+(talkZ?Math.sin(t*6)*.025:0),lk[0]*.42+Math.sin(t*1.1)*.03,Math.sin(t*1.7)*.03);
  LG.forEach(l=>{const w=run*Math.sin(t*15+(l.s>0?0:Math.PI)),y=.09+run*.26*Math.max(0,Math.cos(t*15+(l.s>0?0:Math.PI)));l.b.position.set(l.s*(.21-.06*run),y-Z.position.y*(run?.0:1),.07+w*.5);l.b.rotation.x=run*(.3-w*.7);link(l.a,V(l.s*.18,.56,0),V(l.b.position.x,l.b.position.y+.06,l.b.position.z-.03),.145)});
  const bl=(t*.37+.13)%1<.045||(t*.61+.4)%1<.03?.1:1;eyes.forEach(([g,q])=>{g.scale.y=x.e*(i==0&&a<.3?1:bl);g.scale.x=mix(1,x.e,.5);q.position.set(lk[0]*.045,cl(lk[1],-1,1)*.045,0)});brows.forEach((q,j)=>{const m=j?1:-1;q.position.y=.215+x.b+(talkZ?env*.012:0);q.rotation.z=Math.PI/2+m*x.r});
  const gr=k=='grita'&&a<.95;mouth(gr?.13:x.w*(talkZ?1-env*.18:1),gr?0:x.s,gr?.06+env*.2:talkZ?.012+env*.12:x==E_.shock?.07:x==E_.happy?.05:0);cheek.forEach(q=>q.visible=false)}
 Z.updateMatrixWorld(true);const HA=j=>Z.localToWorld(V(...p[j]));
 /* rolo, tubo, fita de papel: tudo pelo tempo total */
 const ax=V(Math.cos(.62),0,-Math.sin(.62)),rr=t<TP?Math.sqrt(mix(.078*.078,.215*.215,1-cl(t/TP))):.07,sp=t<TP?t*9:TP*9+(t-TP)*3+4*(1-Math.exp(-(t-TP)*1.5));
 if(cz){TB.visible=true;const T_=V(RX,RY,RZ);TB.rotation.set(0,.62,0);TB.position.copy(T_);TB.children[0].rotation.set(sp,0,Math.PI/2,'ZXY');TB.children[0].rotation.set(0,0,Math.PI/2);TB.children[0].rotateY(sp);
  if(hold>0&&!cover){const h=HA(1).add(V(-.02,.05,.12));TB.position.lerp(h,hold);TB.rotation.y=mix(.62,.2,hold)}
  if(t<TP){RO.visible=true;RO.position.copy(T_);RO.scale.set(rr,1,rr);RO.rotation.set(0,.62,0);RO.rotateZ(Math.PI/2);RO.rotateY(sp)}
  const tl=cl((t-TP)/.3),h=V(HX,HY,WZ+.05);if(tl<1){const A=T_.clone().add(V(.0,rr*.75,-rr*.65)),m1=V(-.86,1.78,-.35),m2=V(-.5,1.78,-1.1),C=new T.CubicBezierCurve3(A,m1,m2,h);fiT.offset.y=-t*4;
   setR(FI,v0=>{const v=mix(tl,1,v0),q=C.getPoint(v),w=Math.sin(v*3.14);q.y+=.06*w*Math.sin(v*15-t*22);q.x+=.05*w*Math.sin(v*10-t*17);const hw=mix(.15,.035,ss(.55,1,v)),tw=.35*w*Math.sin(v*8-t*12);return[q,ax.clone().applyAxisAngle(V(0,0,1),tw).multiplyScalar(hw)]})}
  /* do lado de fora: aparece na janela e depois vai embora */
  {const g=ss(TP+.25,TP+1.5,t);if(g<1){fiO.offset.y=-t*2.5;const A=V(JX+.02,JY-JR*.93,WZ+.045);setR(FO,v0=>{const v=mix(g,1,v0),q=V(A.x-.12*v+.1*Math.sin(v*9-t*7)*v,A.y+.62*v+.03*Math.sin(v*7-t*5),WZ+.045+.004*v);q.x+=.22*Math.sin(v*4.2);return[q,V(.05*(1-.35*v)*Math.cos(v*6-t*4)+.012,.02*Math.sin(v*7-t*6),0)]})}}
  /* prateleira */
  {const q=t-TS_,pd=ss(-.5,0,q)*.12+(q>0?Math.min(1,q*2.4)*.55:0),fy=q>.3?Math.max(.14,SHY-1.9*(q-.3)**2*1.6):SHY;PR_.visible=true;const ld=fy<=.15,rb_=ld?.0:0;PR_.position.set(SHX,fy,WZ+.42+(q>.3?.25*Math.min(1,(q-.3)):0));PR_.rotation.set(0,0,ld?mix(-pd,.0,ss(1.1,1.3,q)):-pd);PR_.position.x+=q>0?.05:0;
   const X0=[-.07,.23,.42];IT.forEach((g,j)=>{g.visible=true;const q1=q-.12-j*.1*0-(2-j)*.1;if(q1<0){const ox=X0[j],c=Math.cos(-pd),n=Math.sin(-pd);g.position.set(SHX+ox*c-.035*n,SHY+ox*n+.035*c,WZ+.42);g.rotation.set(0,0,-pd)}else{const y=Math.max(0,1-q1*q1*.9/.9),yy=SHY+.0-3.1*q1*q1,fl=[.0,.0,.0][j],ex=[.72,1.12,.92][j],T2=Math.sqrt((SHY-.02)/3.1),v=cl(q1/T2);const b=q1>T2?.12*Math.exp(-(q1-T2)*5)*Math.abs(Math.sin((q1-T2)*13)):0;g.position.set(mix(SHX+X0[j],ex,v),Math.max(0,yy)+b+[.13,.12,0][j]*v,mix(WZ+.42,-.72+j*.1,v));g.rotation.set(0,.4*v*(j-1),mix(-.5,[1.57,-1.57,-3.14*0][j],v))}})}
  /* fita de reparo: na prateleira, cai junto e depois rola para longe */
  {FT.visible=true;const q=t-TS_-.18,R_=.187;if(q<0){FT.position.set(SHX-.4,SHY+.035+R_,WZ+.55);FT.rotation.set(0,0,0)}else{const T2=Math.sqrt((SHY-R_)/3.1),v=cl(q/T2),b=q>T2?.3*Math.exp(-(q-T2)*3)*Math.abs(Math.sin((q-T2)*7)):0;const y=Math.max(R_,SHY+R_-3.1*q*q)+b;const rl=t>TFT?Math.min(3.6,1.2*(t-TFT)+.55*(t-TFT)**2):0;FT.position.set(mix(SHX-.4,.88,v)-rl,y,mix(WZ+.55,-.5,v)+1.15*ss(0,.75,rl));FT.rotation.set(0,mix(0,.25,v),(q<T2?-4*q:-4*T2)+rl/R_)}}
  /* papeizinhos */
  if(t>at('suga')-.05&&!is('trinta','corre')||k=='trinta'||k=='corre'){PAP.visible=true;for(let j=0;j<44;j++){const v=(h2(j,1)+(t-at('suga'))*(.34+.2*h2(j,2)))%1,g0=ss(0,.5,t-at('suga')),q=Math.pow(v,1.7),x0=1.5-1.1*h2(j,3),y0=.5+2.4*h2(j,4),z0=-1.15+.0*h2(j,5),n=j<(k=='suga'?44:16)?1:0;const s_=(.05+.05*h2(j,6))*n*g0*Math.min(1,v*8)*(1-.75*ss(.8,1,v));sety(PAP,j,mix(x0,HX,q)+.05*Math.sin(t*5+j),mix(y0,HY,q)+.12*Math.sin(v*9+j)*(1-q),mix(z0,WZ+.08,q),s_*1.3,s_,1,t*5+j,t*4+j*2,j)}PAP.instanceMatrix.needsUpdate=true}
  ar(t,HX,HY,WZ,1,40)}
 if(cp_&&!cover){TB.visible=true;const h=HA(1).add(V(.02,.06,.13));if(h){TB.position.copy(h);TB.rotation.set(0,.25,.0);TB.children[0].rotation.set(0,0,Math.PI/2);TB.children[0].rotateY(.6*Math.sin(t*2))}else{const h=k=='fecha'?HA(1).add(V(.02,.06,.13)):V(-1.02,.72,-.62);TB.position.copy(h);TB.rotation.set(0,.4,0)}
  D2.rotation.y=mix(-1.75,0,ss(TC-.5,TC,t));D2.userData.w.rotation.z=ss(TC,TC+.6,t)*4;if(t<TC-.1)ar(t,1.3,2.0,-3.4,1,30,2.2)}
 if(k=='empurra'){BA.visible=BO.visible=true;SE_.position.set(-.66+.12*Math.sin(t*6),1.62,.62);SE_.scale.setScalar(.9*pop(a-1.4)+.001);for(let j=0;j<90;j++){let X,Y,Zz,r=.085;if(j<64){X=-.28-1.15*h2(j,1)+.05*Math.sin(t*3+j);Y=.35+2.6*h2(j,2)+.05*Math.sin(t*3.4+j*2);Zz=.3*(h2(j,3)-.5)+.1}else{const v=(j/26+t*.55)%1,Q_=v<.5?v*2:(v-.5)*2,f_=(h2(j,5)-.5);if(v<.5){X=mix(-1.0,0,Q_*Q_);Y=mix(1.62+f_*1.4,1.62+f_*.24,Math.sqrt(Q_));Zz=.2}else{X=1.6*Q_;Y=1.62+f_*(.24+2.0*Q_);Zz=.2}r=.085*(v<.5?Math.min(1,v*8):1-ss(.75,1,v)*.98)}sety(BA,j,X,Y,Zz,r,r,r);for(const g of[0,1])sety(BO,j*2+g,X+(g?.32:-.32)*r+.12*r,Y+.15*r,Zz+.93*r,.15*r,.2*r,.1*r)}BA.instanceMatrix.needsUpdate=BO.instanceMatrix.needsUpdate=true}
 const rmT=du*.7;if(k=='remendo'){const v=ss(rmT,rmT+.55,a),w=a>rmT+.55?.05*Math.exp(-(a-rmT-.55)*6)*Math.sin((a-rmT)*30):0;RE.position.set(mix(1.5,0,v),mix(.6,1.5,v),mix(.6,WZ+.07,v*v));RE.rotation.set(0,0,mix(1.4,0,v)+w);RE.scale.setScalar(1);if(v<.98)ar(t,0,1.5,WZ,1.3*(1-ss(.8,1,v)),40)}
 if(k=='para'){const T0=.35*du;[B1,B2,B3].forEach((B,j)=>{const q=a-T0-j*.42,v=ss(0,1.15,q);B.visible=v<.999||t<0;if(v>=.999){B.visible=true}const X=mix([-.8,.8,-.12][j],[-.28,.3,.0][j],v),Y=mix([.75,.8,.35][j],[.95,1.0,1.05][j],v)+.05*Math.sin(t*2+j),Zz=mix(.5,-2.3+j*.25,v);B.position.set(X,Y,Zz);B.scale.setScalar(.92);const look=q<0;B.rotation.set(q>0&&v<.9?.5:0,q<0?[.6,-.6,0][j]:Math.PI*ss(0,.35,q)*(1-ss(.85,1,v)),.08*Math.sin(t*2+j*2));const w=.05*Math.sin(t*6+j);B.userData.set([[[-.2,.75,0],[-.38,.8,.15],[-.42,1.0+w,.35]],[[.2,.75,0],[.38,.8,.15],[.42,1.0-w,.35]],[[-.12,.25,0],[-.15,.0,-.08],[-.17,-.24,-.16+w]],[[.12,.25,0],[.15,.0,-.08],[.17,-.24,-.16-w]]])});D1.rotation.y=mix(-1.8,0,ss(du-.95,du-.35,a));D1.userData.w.rotation.z=ss(du-.35,du,a)*3}
 if(k=='cidade'){duck.visible=true;duck.position.set(-.86,1.98,-.25);duck.position.set(-.62,1.93,.02);duck.rotation.set(0,-.4,0);duck.scale.setScalar(.55)}
 cam.up.set(0,1,0);po.x+=Math.sin(t*61)*shk+Math.sin(t*.9)*.03;po.y+=Math.cos(t*53)*shk+Math.sin(t*.7)*.02;cam.position.copy(po);cam.lookAt(lo);cam.updateMatrixWorld();sky.position.copy(cam.position);
 const dd=sc=='dois',mo_=sc=='mon';const c=dd?[0x0a0a28,0x1c1a4a]:mo_?[0x3a9af0,0xd8f2ff]:[0xffd8c4,0xffd8c4];U.a.value.set(c[0]);U.b.value.set(c[1]);U.s.value=dd?1:0;U.n.value=dd?.4:0;U.t.value=t;U.be.value=0;
 const al=cz?.5+.5*Math.sin(t*6.5):0;key.color.set(cp_?0xffe2b4:0xfff4e4);key.intensity=cp_?2.5:mo_?3:2.5;key.position.set(-2.4,6,5.5);key.target.position.set(0,1.2,0);hemi.color.set(cz?cc(0xffffff,0xff9a8a,.5*al*ss(1,2,t)):0xf4f8ff);hemi.groundColor.set(cz?0xd8a090:cp_?0x6a58c0:0x8a90b0);hemi.intensity=cp_?1.25:1.15;S.environmentIntensity=.38;S.fog=null;rim.color.set(0xa8c0ff);rim.intensity=1;nl.distance=3;
 if(N.visible){nl.intensity=.5;N.position.y+=Math.sin(t*2.3)*.04;N.lookAt(mix(N.position.x,cam.position.x,.8),cam.position.y,cam.position.z);N.rotateZ(Math.sin(t*1.9)*.07);if(k=='corre')N.position.x+=go*2.6;nb.forEach((q,j)=>{const v=talkN?.02+env*.075*(.5+.5*Math.sin(t*31+j*1.7)):.012;q.scale.set(.02,v,.012)});const q=(t*.43)%1<.04?.15:1;ne.forEach(m=>m.scale.y=.045*q)}else nl.intensity=0;nl.position.set(0,0,.5);
 R.render(S,cam);o.drawImage(R.domElement,0,0,W,H);
 const vg=o.createRadialGradient(W/2,H*.45,H*.3,W/2,H*.5,H*.72);vg.addColorStop(0,'rgba(5,3,25,0)');vg.addColorStop(1,'rgba(5,3,25,.2)');o.fillStyle=vg;o.fillRect(0,0,W,H);
 if(cover){txt(cover[0],W/2,265,`900 ${cover[2]||140}px Poppins`,'#fff',30);txt(cover[1],W/2,440,`900 ${cover[3]||150}px Poppins`,'#ffd23d',32);return}
 if(t<3.2)qbox(t,t<.3?mix(.92,1,ss(0,.3,t)):1-ss(3.0,3.2,t)*.999);
 /* cronometro do perigo */
 const crono=(X,Y,kk)=>{if(kk<=0)return;const r=clk(t),m=Math.floor(Math.ceil(r)/60),s_=Math.ceil(r)%60,ok=t>=TC,lo_=r<=31&&!ok;o.save();o.translate(X,Y);const pu_=ok?1:1+.05*Math.max(0,1-((TK0+100-t)%1<0?0:(1-((t-TK0)%1+1)%1<.8?1:0))-.0)*0+.04*Math.exp(-(((t-TK0)%1+1)%1)*7);o.scale(kk*pu_,kk*pu_);o.fillStyle='#14101f';o.strokeStyle=ok?'#4ae08a':'#ff3d5a';o.lineWidth=10;o.beginPath();o.roundRect(-165,-66,330,132,34);o.fill();o.stroke();o.fillStyle=ok?'#5affa0':lo_?'#ff5a5a':'#ffd23d';o.textAlign='center';o.font='900 104px Poppins';o.fillText(`${m}:${String(s_).padStart(2,'0')}`,0,37);o.restore()};
 if(cz&&t>=TK0)crono(W/2,146,pop(t-TK0)*(k=='trinta'?1+.35*ss(.7,1.0,a):1));if(k=='fecha')crono(W/2,146,1);if(k=='ouvido')crono(W/2,146,1-ss(.7,.95,a)*.999);
 const A_='#e0701a',B_='#6a3ad8',Qy=145;const op=(kk,sel)=>{if(kk<=0)return;o.save();o.translate(0,Qy-110);opc('GRITA','SE VIRA',kk,sel,A_,B_);o.restore()};
 if(k=='escolha'){op(pop(a-.95),-1);if(a>.3)txt('ACABOU O PAPEL?',W/2,475,'800 50px Poppins','#fff',14)}if(k=='grita')op(1,0);if(k=='vira')op(1,1);
 if(k=='empurra'){const par=(s_,X,Y,kk,c_,fs)=>{if(kk<=0)return;o.save();o.translate(X-W/2,0);pill(s_,Y,kk,c_,fs);o.restore()};par('AQUI: MUITO AR',285,250,pop(a-1.0),'#1a7ad8',46);par('LÁ: QUASE NADA',800,250,pop(a-(L[i].d-1.35)),'#5a3ad8',46)}
 if(k=='remendo'){if(a<L[i].d*.3)pill('FURO DE 2 CM',250,pop(a-.15),'#d8402a',72);else pill('NA ESTAÇÃO ESPACIAL',250,pop(a-L[i].d*.3),'#2a5ac8',62);if(a>rmT+.6){o.save();o.translate(820,560);const kk=pop(a-rmT-.6);o.scale(kk,kk);o.strokeStyle='#0a0722';o.lineWidth=58;o.lineCap=o.lineJoin='round';o.beginPath();o.moveTo(-70,0);o.lineTo(-15,58);o.lineTo(85,-70);o.stroke();o.strokeStyle='#4ae08a';o.lineWidth=34;o.stroke();o.restore()}}
 if(k=='para'){if(a>1.1)pill('10 MINUTOS OU MENOS',455,pop(a-1.1),'#d8402a',62);if(a>du*.66)pill('TODO MUNDO SE ABRIGA!',1240,pop(a-du*.66),'#1a8a5a',60)}
 if(k=='pista')pill('PRESSÃO CAINDO',250,pop(a-.3),'#d8402a',66);
 if(k=='cidade'){pill('MAIS OU MENOS 2 MIL METROS',250,pop(a-1.3),'#1a7a4a',54);const kk=ss(.4,1.5,a);if(kk>0){const Y0=1290,Y1=mix(Y0,760,kk),X=965;for(const[w,c_]of[[30,'#0a0722'],[14,'#ffd23d']]){o.strokeStyle=c_;o.lineWidth=w;o.lineCap='round';o.beginPath();o.moveTo(X,Y0);o.lineTo(X,Y1);o.moveTo(X-30,Y0);o.lineTo(X+30,Y0);o.moveTo(X-34,Y1+36);o.lineTo(X,Y1);o.lineTo(X+34,Y1+36);o.stroke()}}}
 if(k=='fim'){if(a>.35&&a<f0-.06)pill('SEGUE O ZÉ',250,pop(a-.4)*(1+.03*Math.sin(t*7)),'#ff3d5a',78);if(a>=f0)op(pop(a-f0),0)}
 captions(i,t)};
window.shots=st;draw(0);window.ready=true;
