/* V17: como seria o Natal em cada planeta */
Object.assign(P,{viva:[[-.66,1.25,.05],[-.72,1.75,.2],[.66,1.25,.05],[.72,1.75,.2],0,0],band:[[-.6,.8,.25],[-.32,.86,.68],[.6,.8,.25],[.32,.86,.68],0,0],cabeca:[[-.72,1.2,.1],[-.56,1.75,.25],[.72,1.2,.1],[.56,1.75,.25],0,0],carinho:[[-.58,.78,.06],[-.55,.5,.24],[.7,.95,.2],[.95,1.15,.4],0,0]});
const d3=new T.Object3D(),RED=[0xff3d5a,0xffd23d,0x35b8ff,0xff8a3a,0xc77bff];
/* gorro de Natal */
function gorro(p,s=1){const g=new T.Group();p.add(g);const r=M(0xe0203a,.75);const q=new T.Mesh(new T.TorusGeometry(.5,.1,14,44),M(0xffffff,.95));q.rotation.x=Math.PI/2;q.castShadow=true;g.add(q);const b=[];for(let i=0;i<9;i++){const v=i/8;b.push(el(r,.62*v*v,.14+.62*Math.sin(v*1.75),0,.47*(1-v*.8),.27*(1-v*.55),.47*(1-v*.8),g))}const pm=el(whi,.72,.52,0,.14,.14,.14,g);g.scale.setScalar(s);g.userData={b,pm};return g}
const GO=gorro(HD);GO.position.set(0,.34,-.03);GO.rotation.z=-.08;const GN=gorro(N,.46);GN.position.set(0,.2,0);
/* arvore de Natal: galhos por andar; mole(k) entorta e escorre */
function arv(p,n=4,h=2.1){const g=new T.Group();p.add(g);const gm=M(0x1f9a48,.7,{flatShading:true}),g2=M(0x2fb85a,.7,{flatShading:true}),tk=M(0x7a4a28,.9);const po=new T.Mesh(new T.CylinderGeometry(.26,.2,.32,24),M(0xd8283f,.5));po.position.y=.16;po.castShadow=true;g.add(po);const fx=new T.Mesh(new T.TorusGeometry(.25,.035,10,30),M(0xffd23d,.35));fx.rotation.x=Math.PI/2;fx.position.y=.3;g.add(fx);const tr_=cy(tk,g);const A=[],lz=[];
 for(let i=0;i<n;i++){const v=i/(n-1),r=mix(.66,.27,v)*h/2.1,hh=mix(.72,.56,v)*h/2.1,t=new T.Group();g.add(t);const cg=new T.ConeGeometry(r,hh,22,3),a=cg.attributes.position;for(let j=0;j<a.count;j++){const y=a.getY(j),q=(hh/2-y)/hh,an=Math.atan2(a.getX(j),a.getZ(j)),z=1+(Math.round(an/6.2832*22)%2?-.16:.1)*q;a.setX(j,a.getX(j)*z);a.setZ(j,a.getZ(j)*z);if(q>.95&&Math.round(an/6.2832*22)%2==0)a.setY(j,y-.07)}cg.computeVertexNormals();const c=new T.Mesh(cg,i%2?g2:gm);c.castShadow=c.receiveShadow=true;t.add(c);
  const m=8-i;for(let j=0;j<m;j++){const an=j/m*6.283+i*.5;el(M(RED[(j+i)%5],.18,{metalness:.25}),Math.sin(an)*r*.93,-hh*.42,Math.cos(an)*r*.93,.065,.065,.065,t);const l=el(bas([0xfff2a0,0xff8a8a,0x9affc0,0x9ad8ff][(j+i)%4]),Math.sin(an+.4)*r*.62,-hh*.1,Math.cos(an+.4)*r*.62,.03,.03,.03,t);l.castShadow=false;lz.push(l)}A.push([t,h*(.36+.155*i*4/n),hh])}
 const st_=new T.Group();g.add(st_);{const sh=new T.Shape();for(let i=0;i<10;i++){const a=i*.6283+1.5708,r=i%2?.075:.17;sh[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}const q=new T.Mesh(new T.ExtrudeGeometry(sh,{depth:.05,bevelEnabled:true,bevelSize:.012,bevelThickness:.012,bevelSegments:2}),M(0xffd23d,.3,{emissive:0xffa000,emissiveIntensity:.5}));q.position.z=-.025;q.castShadow=true;st_.add(q)}
 const gc=[new T.Color(0x1f9a48),new T.Color(0x2fb85a)],br=new T.Color(0x4a3a1c);
 g.userData.mole=(k,t)=>{const bx=y=>k*.42*(y/h)*(y/h)*h*.62,by=y=>y*(1-.30*k*(y/h));A.forEach(([q,y,hh],i)=>{q.position.set(bx(y),by(y),0);q.rotation.z=-k*(.12+.26*i);q.scale.set(1+.1*k,1+.28*k,1+.1*k)});link(tr_,V(0,.25,0),V(bx(h*.5),by(h*.5),0),.06);const T_=h*1.0;st_.position.set(bx(T_)+.12*k,by(T_)+.05-.18*k,.03);st_.rotation.z=-k*1.25;gm.color.copy(gc[0]).lerp(br,k*.55);g2.color.copy(gc[1]).lerp(br,k*.5);lz.forEach((l,j)=>l.visible=k<.15?(Math.sin(t*5+j*2.1)>-.35):(Math.sin(t*23+j*5)>.6))};g.userData.mole(0,0);return g}
const TV=arv(S),TC=arv(S,5,2.5);
/* pingos e poca verde */
const PIN=[...Array(14)].map((_,i)=>el(M(i%3?0x2a9a4a:RED[i%5],.18),0,0,0,.04,.07,.04,S)),PO=[...Array(7)].map((_,i)=>el(M(i%3?0x2a8a44:0xd8283f,.15),0,0,0,.2,.03,.15,S));
/* peru e fumaca */
const PE=new T.Group();S.add(PE);const peM=M(0xc9782c,.35);{const pt=cy(whi,PE);pt.scale.set(.56,.03,.42);el(peM,0,.22,0,.36,.25,.28,PE);el(peM,-.2,.27,0,.2,.2,.24,PE);for(const s of[-1,1]){const l=el(peM,.27,.2,s*.2,.2,.12,.11,PE);l.rotation.z=.5;const b=cy(M(0xfff0d8,.6),PE);link(b,V(.38,.28,s*.21),V(.56,.4,s*.23),.03);el(M(0xfff0d8,.6),.58,.42,s*.23,.05,.05,.05,PE);el(peM,-.05,.25,s*.27,.17,.1,.07,PE)}for(let i=0;i<9;i++){const a=i*.7;el(M(i%2?0x3aa040:0xd8283f,.6),Math.cos(a)*.46,.06,Math.sin(a)*.34,.06,.05,.06,PE)}}
const FM=[...Array(26)].map((_,i)=>{const q=new T.Sprite(new T.SpriteMaterial({map:glowT,color:0x2a2024,transparent:true,depthWrite:false,opacity:.5}));S.add(q);return q});
const fumo=(x,y,z,t,o_=.6,w=1)=>FM.forEach((q,i)=>{const v=(i/26+t*.45)%1;q.visible=true;q.position.set(x+Math.sin(i*2.4+t*1.5)*.22*v*w+(h2(i,3)-.5)*.35*w,y+v*1.35,z+.05*Math.cos(i));q.scale.setScalar(.25+.75*v);q.material.opacity=o_*Math.sin(v*3.14)});
/* presentes */
function pres(p,w,h,d,c1,c2){const g=new T.Group();p.add(g);rb(M(c1,.45),w,h,d,.03,0,h/2,0,g);const m=M(c2,.35);rb(m,w*.18,h*1.02,d*1.03,.01,0,h/2,0,g);rb(m,w*1.03,h*1.02,d*.18,.01,0,h/2,0,g);for(const s of[-1,1]){const q=new T.Mesh(new T.TorusGeometry(w*.17,w*.05,8,20),m);q.position.set(s*w*.17,h+w*.1,0);q.rotation.z=s*.5;q.castShadow=true;g.add(q)}el(m,0,h+w*.06,0,w*.08,w*.08,w*.08,g);return g}
const GF=[[.5,.4,.4,0xff3d5a,0xffffff],[.38,.5,.38,0x2f9ae8,0xffd23d],[.44,.32,.4,0x2fb85a,0xff3d5a],[.34,.34,.34,0xffc531,0x8a4ae0]].map(a=>pres(S,...a));
/* Marte */
const Ma=mk('mar');gnd(Ma,0xc8562c,1.0,7,33);rocks(Ma,0x8c3a20,12,52);mts(Ma,[0xb85a34,0x9a4526,0xd07a4a],9,12,4.5);{const l=[];for(let i=0;i<34;i++){const a=(h2(i,81)-.5)*11,z=1.2-h2(i,82)*12;l.push([a,.0,z,.5+1.1*h2(i,83),.07+.07*h2(i,84),.35+.7*h2(i,85)])}inst(SG,M(0xf6fbff,.8),l,Ma)}
const PDR=new T.Mesh(new T.DodecahedronGeometry(1,0),M(0x8c3a20,.95,{flatShading:true}));PDR.position.set(1.62,.3,-2.4);PDR.scale.set(.42,.6,.4);PDR.castShadow=true;Ma.add(PDR);
/* boneco de neve quadrado */
const BO=new T.Group();S.add(BO);{const w=M(0xf4faff,.7),k=M(0x1a1a28,.5);rb(w,.86,.7,.8,.05,0,.35,0,BO);rb(w,.66,.56,.62,.045,.02,.98,0,BO);rb(w,.52,.48,.5,.04,-.01,1.5,0,BO);for(const s of[-1,1]){rb(k,.075,.09,.04,.01,s*.12,1.56,.25,BO);link(cy(wood,BO),V(s*.33,1.05,0),V(s*.78,1.32,.08),.025);link(cy(wood,BO),V(s*.66,1.25,.05),V(s*.78,1.12,.08),.018)}const c=new T.Mesh(new T.ConeGeometry(.055,.28,4),M(0xff8a2a,.6));c.rotation.x=Math.PI/2;c.position.set(0,1.47,.38);BO.add(c);for(let i=0;i<5;i++)rb(k,.04,.04,.03,.008,(i-2)*.07,1.36+Math.abs(i-2)*.018,.255,BO);for(let i=0;i<3;i++)rb(M(RED[i],.4),.07,.07,.04,.01,.02,1.14-i*.15,.32,BO);rb(M(0x18a0d8,.8),.6,.12,.58,.04,0,1.25,0,BO);rb(M(0x18a0d8,.8),.14,.34,.07,.03,.2,1.08,.33,BO)}
const bg_=gorro(BO,.6);bg_.position.set(-.01,1.76,0);
const NEV=new T.InstancedMesh(BG,M(0xffffff,.4,{emissive:0xaaccff,emissiveIntensity:.35}),240),PO_=new T.InstancedMesh(SG,bas(0xffffff),420);for(const q of[NEV,PO_]){q.frustumCulled=false;S.add(q)}
const cai=(m,n,t,v,s,w)=>{m.visible=true;for(let i=0;i<n;i++){const z=2.6-h2(i,4)*9;d3.position.set((h2(i,1)-.5)*8+Math.sin(t*w+i)*.12,5.4-((h2(i,2)*5.6+t*v*(.7+.6*h2(i,3)))%5.6),z);d3.scale.setScalar(s*(.6+.8*h2(i,5)));d3.rotation.set(t*(1+h2(i,6))+i,t*.8+i,i);d3.updateMatrix();m.setMatrixAt(i,d3.matrix)}m.instanceMatrix.needsUpdate=true};
/* floco ampliado: um cubinho e um fio de cabelo */
const FLO_=new T.Group();S.add(FLO_);{const q=rb(new T.MeshPhysicalMaterial({color:0x9fd8ff,roughness:.12,metalness:0,clearcoat:1,emissive:0x5aa8e8,emissiveIntensity:.25}),.62,.62,.62,.03,0,0,0,FLO_);q.name='c';}
const FIO=new T.Mesh(new T.CylinderGeometry(.44,.44,6,24),M(0x5a321c,.55));S.add(FIO);
/* Encelado */
const En=mk('enc');gnd(En,0xe9f4ff,1.25,0,91);{const w=M(0xf6fbff,.85);for(let i=0;i<12;i++)el(w,(h2(i,1)-.5)*15,-.1,-3-h2(i,2)*10,1+1.6*h2(i,3),.35+.5*h2(i,4),1,En)}
const sT=ptex((x,y,z)=>{const v=.5+.5*Math.sin(y*15+fb(x*2,y*4,z*2)*1.5);return lm([238,206,146],[206,158,98],v)});const SB=new T.Group();En.add(SB);const sB=pl(sT,SB,{fog:false});sB.scale.set(3.2,2.95,3.2);{const r=rings(SB,[[3.9,4.7,0xcaa878,.75],[4.75,5.9,0xf0d8a8,.95],[6.0,6.6,0xb8946a,.85],[6.65,7.2,0xe8d0a4,.7]]);r.rotation.x=Math.PI/2}SB.position.set(2.6,7.6,-24);SB.rotation.set(.22,0,.3);
const GE=[[-5.2,-15,1.2],[-2.6,-18,1.5],[6.2,-17,1.1]].map(([x,z,s],k)=>[...Array(16)].map((_,i)=>{const q=glow(0xcfeaff,1,En,x,0,z,.3);q.userData={x,z,s,i,k};return q}));
const MON=[...Array(9)].map((_,i)=>el(M(0xf8fcff,.9),0,0,0,.3,.2,.3,S));
/* Netuno: placa e panetone */
const PAN=new T.Group();S.add(PAN);{const a=cy(M(0xd8283f,.6),PAN);a.scale.set(.3,.3,.3);a.position.y=.15;for(let i=0;i<16;i++){const b=cy(M(0xffd23d,.5),PAN);b.scale.set(.014,.3,.014);b.position.set(Math.cos(i*.3927)*.3,.15,Math.sin(i*.3927)*.3)}el(M(0xb5682c,.6),0,.34,0,.36,.24,.36,PAN);el(M(0xfff6e8,.4),0,.47,0,.27,.13,.27,PAN);for(let i=0;i<9;i++)el(M([0xff3d5a,0x3aa040,0xffb020][i%3],.4),Math.cos(i*2.4)*.05*(i%4+1),.58-.012*(i%4+1)**1.5,Math.sin(i*2.4)*.05*(i%4+1),.032,.028,.032,PAN)}
const PLC=new T.Group();S.add(PLC);link(cy(wood,PLC),V(0,-3.8,0),V(0,0,0),.07);rb(wood,1.62,1.0,.09,.05,0,.3,0,PLC);plate('PRÓXIMO NATAL:|EM 165 ANOS','#fff4d8',1.5,PLC,0,.3,.06,640,384,72,'#c0203a');
/* 1965: capsula, treno e instrumentos */
const Or=mk('orb');const ear=pl(earT,Or,{emissive:0x061430});ear.scale.setScalar(9);ear.position.set(0,-10.2,-9);{const at=new T.Mesh(SG,new T.ShaderMaterial({transparent:true,side:1,depthWrite:false,blending:T.AdditiveBlending,vertexShader:'varying vec3 n,v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}',fragmentShader:'varying vec3 n,v;void main(){float f=pow(clamp(dot(-n,v)*2.2,0.,1.),2.);gl_FragColor=vec4(vec3(.25,.6,1.)*f*.9,f);}'}));at.scale.setScalar(9.45);at.position.copy(ear.position);Or.add(at)}
const CAP=new T.Group();S.add(CAP);{const k=M(0x2a2c36,.5,{metalness:.3}),w=M(0xeef0f6,.45);const a=new T.Mesh(new T.CylinderGeometry(.22,.56,.95,32),k);a.position.y=.5;a.castShadow=true;CAP.add(a);const b=new T.Mesh(new T.CylinderGeometry(.56,.72,.6,32),w);b.position.y=-.28;CAP.add(b);const c=new T.Mesh(new T.CylinderGeometry(.2,.22,.3,24),k);c.position.y=1.12;CAP.add(c);for(let i=0;i<10;i++){const q=rb(M(0x181a22,.5),.02,.8,.02,.005,0,0,0,CAP);const n=i*.6283;q.position.set(Math.sin(n)*.4,.5,Math.cos(n)*.4);q.rotation.set(-.35*Math.cos(n),0,.35*Math.sin(n))}for(const s of[-1,1]){const q=new T.Mesh(new T.CircleGeometry(.1,24),bas(0xffe6a0));q.position.set(s*.16,.55,.4);q.rotation.x=-.34;CAP.add(q);const r=new T.Mesh(new T.TorusGeometry(.1,.02,8,24),w);r.position.copy(q.position);r.rotation.x=-.34;CAP.add(r)}}
const TRE=new T.Group();S.add(TRE);{const r=M(0xe0203a,.4,{emissive:0x601018,emissiveIntensity:.8}),g=M(0xffd23d,.3,{emissive:0x7a5a00,emissiveIntensity:.6}),bw=M(0x9a6236,.7,{emissive:0x3a2010,emissiveIntensity:.8});rb(r,.7,.26,.4,.08,0,.2,0,TRE);rb(r,.14,.42,.4,.06,-.32,.36,0,TRE);for(const s of[-1,1]){link(cy(g,TRE),V(-.42,0,s*.18),V(.46,0,s*.18),.022);link(cy(g,TRE),V(.46,0,s*.18),V(.56,.16,s*.18),.022)}el(r,.0,.45,0,.17,.2,.16,TRE);el(skin,.02,.7,0,.1,.1,.1,TRE);el(whi,.07,.64,0,.09,.09,.09,TRE);const h=gorro(TRE,.2);h.position.set(.01,.77,0);h.rotation.y=3.14;el(M(0x7a4a28,.8),-.2,.52,0,.15,.2,.16,TRE);
 for(let i=0;i<4;i++)for(const s of[-1,1]){const q=new T.Group();TRE.add(q);q.position.set(.95+i*.5,.22,s*.15);el(bw,0,.1,0,.16,.08,.07,q);el(bw,.17,.24,0,.075,.055,.05,q);link(cy(bw,q),V(.1,.12,0),V(.16,.24,0),.035);for(const [a,b] of[[-.1,-.2],[.1,.22]])link(cy(bw,q),V(a,.08,0),V(b,-.1,0),.017);for(const z of[-1,1])link(cy(g,q),V(.15,.28,z*.02),V(.1,.42,z*.08),.012);if(i==3&&s>0)el(bas(0xff3040),.25,.24,0,.03,.03,.03,q)}link(cy(g,TRE),V(.4,.25,0),V(2.5,.3,0),.008)}
const RAS=[...Array(46)].map((_,i)=>glow([0xffe08a,0xffffff,0xffb050][i%3],.2,S));
const GAI=new T.Group();S.add(GAI);{rb(met,1.05,.3,.24,.05,0,0,0,GAI);rb(M(0xd8283f,.4),1.0,.12,.2,.03,0,0,.035,GAI);for(let i=0;i<8;i++)rb(dk,.07,.075,.03,.008,-.39+i*.111,0,.13,GAI)}
const SIN=new T.Group();S.add(SIN);{const q=new T.Mesh(new T.TorusGeometry(.26,.045,10,36),M(0x8a4a28,.8));SIN.add(q);for(let i=0;i<8;i++){const a=i*.7854;el(M(0xffc531,.2,{metalness:.6}),Math.cos(a)*.28,Math.sin(a)*.28,.06,.085,.085,.085,SIN);rb(dk,.1,.014,.02,.005,Math.cos(a)*.28,Math.sin(a)*.28-.02,.14,SIN)}}
/* so a Terra tem arvore */
const So=mk('so');const eB=new T.Group();So.add(eB);const eM=pl(earT,eB,{emissive:0x0a1a30});{const l1=[],l2=[];for(let i=0;i<620;i++){const a=i*2.39996,b=Math.acos(1-2*(i+.5)/620),x=Math.sin(b)*Math.cos(a),y=Math.cos(b),z=Math.sin(b)*Math.sin(a);if(earN(x,y,z)<.5||Math.abs(y)>.86)continue;const e=new T.Euler().setFromQuaternion(new T.Quaternion().setFromUnitVectors(UP,V(x,y,z)));l1.push([x*1.045,y*1.045,z*1.045,.042,.09+.03*h2(i,4),.042,e.x,e.y,e.z,i%2?0x1f9a48:0x3ac060])}inst(new T.ConeGeometry(1,1,8),M(0xffffff,.7),l1,eB)}
const mcT=ptex((x,y,z)=>{const v=.6+.6*(fb(x*3+2,y*3,z*3)-.4);return[200*v,186*v,182*v]}),mrT=ptex((x,y,z)=>{const v=fb(x*3,y*3+4,z*3);return Math.abs(y)>.9?[240,240,245]:lm([190,84,44],[120,48,30],(v-.35)*3)}),veT=ptex((x,y,z)=>lm([240,200,120],[206,130,60],fb(x*2,y*6,z*2)));
const MU=[[veT,-.9,3.4,-.4,.3,'VÊNUS'],[mrT,.9,3.4,-.4,.25,'MARTE'],[jT,-.98,1.42,-.2,.4,'JÚPITER'],[nT,1.0,1.4,-.2,.32,'NETUNO']].map(([m,x,y,z,r,n])=>{const q=pl(m,So);q.position.set(x,y,z);q.scale.setScalar(r);return[q,x,y,z,r,n]});
/* sala de Natal */
const Ca=mk('casa');{const wl=canv(512,512,g=>{g.fillStyle='#2f4f8a';g.fillRect(0,0,512,512);for(let i=0;i<8;i+=2){g.fillStyle='#365998';g.fillRect(i*64,0,64,512)}});wl.repeat.set(3,1);const w=new T.Mesh(new T.PlaneGeometry(14,7),new T.MeshStandardMaterial({map:wl,roughness:.9}));w.position.set(0,3,-1.9);w.receiveShadow=true;Ca.add(w);const f=new T.Mesh(new T.PlaneGeometry(14,10),M(0xa8683a,.8));f.rotation.x=-Math.PI/2;f.position.z=2.6;f.receiveShadow=true;Ca.add(f);rb(whi,14,.22,.1,.03,0,.11,-1.84,Ca);const tp=cy(M(0xb8283f,.95),Ca);tp.scale.set(1.9,.02,1.2);tp.position.set(0,.01,.3);const tq=cy(M(0xffe8c8,.95),Ca);tq.scale.set(1.6,.022,.98);tq.position.set(0,.012,.3);
 const wn=new T.Mesh(new T.PlaneGeometry(1.15,1.3),bas(0x0c1250));wn.position.set(-.72,2.75,-1.87);Ca.add(wn);for(let i=0;i<16;i++)el(bas(0xffffff),-.72+(h2(i,1)-.5)*1.05,2.75+(h2(i,2)-.5)*1.2,-1.85,.013,.013,.004,Ca);for(const [x,y,a,b] of[[-1.3,2.75,.09,1.45],[-.14,2.75,.09,1.45],[-.72,3.42,1.25,.09],[-.72,2.08,1.35,.12],[-.72,2.75,.05,1.35]])rb(whi,a,b,.1,.02,x,y,-1.82,Ca)}
const PSC=[...Array(24)].map((_,i)=>{const u=i/23,x=-2.0+u*4,y=4.35-.42*Math.abs(Math.sin(u*Math.PI*3));const q=el(bas(RED[i%5]),x,y,-1.7,.05,.065,.05,Ca);q.castShadow=false;const g=glow(RED[i%5],.45,Ca,x,y,-1.65,.7);return[q,g]});
const FOG=new T.PointLight(0xffb060,0,7);S.add(FOG);
/* paletas */
const CF={ven:[0xf09a30,0xffcf6a,0,0,0xffe0a0,3.0,-3,6,4.5,0xffd890,0xc05a20,1.2,.3],
mar:[0x8a7aa8,0xf0b088,0,0,0xffe8d0,3.0,-3.4,6,5,0xffe0d0,0xb0603a,.9,.28],
jup:[0x7a4a6a,0xf2b888,.3,.2,0xffecd0,3.2,3.2,6,5,0xffe4c8,0xb06a40,1.05,.3],
enc:[0x03061c,0x1c2c62,2.0,.7,0xfff4e4,2.5,-3.6,4.6,5,0xb8d0ff,0x7088c0,.75,.2],
net:[0x041038,0x1f5ac8,1.4,.4,0xe4f2ff,3.0,3.2,5.5,5,0xc0dcff,0x2a50b8,1.0,.3],
orb:[0x02030f,0x081030,2.0,.6,0xfff4e4,3.2,-3.5,4,5,0xa8c4ff,0x2a50a0,.8,.25],
so:[0x07062a,0x241a5c,1.9,1.0,0xfff0d8,3.2,-3,4,6,0xb0b8ff,0x403070,.8,.25],
casa:[0x2f4f8a,0x2f4f8a,0,0,0xffe4c0,2.5,-2.6,6,6,0xffe8d0,0x805040,.9,.28]};
const SH=[
{s:'ven',k:'arv',c:[.1,1.75,7.7,.06,1.62,0],d:[.2,1.7,7.1,.08,1.6,0],p:'panic',x:'shock',nN:1},
{s:'ven',k:'arv2',c:[-.8,2.1,9.2,.05,1.72,0],d:[-.3,2.0,8.5,.08,1.7,0],p:'cabeca',x:'worry',N:[-.98,2.95,.2,.85],look:[.6,.1]},
{s:'ven',k:'peru',c:[.3,2.1,5.9,0,1.55,0],d:[.1,2.0,5.2,0,1.52,0],p:'band',x:'shock',nN:1},
{s:'ven',k:'topo',c:[.2,2.4,9.6,1.25,2.5,-2],d:[.1,2.5,8.6,1.4,2.75,-2],p:'point',x:'happy',N:[.28,3.45,.1,.75],look:[.6,.7]},
{s:'ven',k:'vou',c:[.3,1.8,6.0,0,1.65,0],d:[.1,1.75,5.5,0,1.65,0],p:'shrug',x:'angry',nN:1},
{s:'mar',k:'bon',c:[-.5,1.8,8.0,.1,1.5,0],d:[-.1,1.75,7.2,.08,1.5,0],p:'carinho',x:'happy',nN:1},
{s:'mar',k:'cubo',c:[.4,2.0,8.2,0,1.85,0],d:[.1,1.95,7.4,0,1.85,0],N:[-.85,3.1,.2,.85],nZ:1},
{s:'jup',k:'chao',c:[.4,2.3,8.6,0,1.45,0],d:[.1,2.1,7.8,0,1.35,0],p:'band',x:'happy',nN:1},
{s:'jup',k:'cai',c:[0,3.6,6.4,0,1.3,-1],d:[0,4.4,6.6,0,.6,-1],N:[.72,2.75,.5,.7],nZ:1},
{s:'jup',k:'gorro',c:[-.3,1.9,5.9,0,1.75,0],d:[-.1,1.85,5.2,0,1.72,0],p:'cabeca',x:'worry',nN:1},
{s:'jup',k:'pesa',c:[.5,2.1,8.8,0,1.55,0],d:[.1,2.0,8.0,0,1.55,0],p:'cheeks',x:'flat',N:[-.92,2.8,.2,.85],look:[-.4,.4]},
{s:'jup',k:'chega',c:[-.2,1.7,6.8,0,1.7,0],d:[0,1.7,6.2,0,1.7,0],p:'viva',x:'angry',nN:1,look:[0,.5]},
{s:'enc',k:'enc',c:[-.6,2.0,10.4,.1,2.35,0],d:[-.1,2.0,9.5,.1,2.3,0],p:'viva',x:'happy',N:[.92,2.55,.2,.85],look:[-.3,.7]},
{s:'enc',k:'afunda',c:[.3,1.9,7.2,0,1.45,0],d:[.1,1.6,6.2,0,.62,0],p:'viva',x:'happy',nN:1},
{s:'enc',k:'cem',c:[-.4,1.7,7.6,0,.95,0],d:[-.1,1.6,6.9,0,.75,0],p:'viva',x:'shock',N:[.62,2.0,.3,.9],look:[.5,.6]},
{s:'net',k:'perdi',c:[.3,2.1,6.6,0,1.7,0],d:[.1,2.0,5.9,0,1.7,0],p:'shrug',x:'worry',nN:1},
{s:'net',k:'placa',c:[-.5,1.9,9.6,0,1.75,0],d:[-.1,1.8,8.9,0,1.75,0],p:'cheeks',x:'shock',N:[-1.0,3.05,.2,.85],look:[.6,.1]},
{s:'orb',k:'gem',c:[0,2.0,9.4,0,1.9,0],d:[0,1.9,8.6,0,1.9,0],N:[-.8,1.0,1.2,.72],nZ:1},
{s:'orb',k:'noel',c:[.1,1.85,5.0,0,1.78,0],d:[0,1.82,4.6,0,1.78,0],p:'cheeks',x:'shock',nN:1},
{s:'orb',k:'gaita',c:[.2,2.0,8.4,0,1.9,0],d:[0,1.9,7.8,0,1.9,0],N:[.95,3.2,.3,.72],nZ:1},
{s:'so',k:'so',c:[0,2.3,9.6,0,1.85,0],d:[0,2.1,8.6,0,1.85,0],N:[.0,3.35,.6,.55],nZ:1},
{s:'casa',k:'casa',c:[.3,1.95,8.6,.1,1.85,0],d:[.05,1.85,7.4,.05,1.75,0],p:'viva',x:'happy',N:[-1.0,2.75,.2,.72]}];
const st=L.map((l,i)=>i?l.t-.12:0);st.push(D.frames/D.fps);
const nota=(x,y,s,c,r=0)=>{o.save();o.translate(x,y);o.rotate(r);o.scale(s,s);o.fillStyle=c;o.strokeStyle='#0a0722';o.lineWidth=12;o.lineJoin='round';o.beginPath();o.ellipse(0,0,20,15,-.4,0,7);o.rect(13,-78,8,78);o.moveTo(21,-78);o.quadraticCurveTo(52,-58,40,-26);o.quadraticCurveTo(42,-48,21,-50);o.closePath();o.stroke();o.fill();o.restore()};
/* FRAME */
window.draw=(f,cover)=>{const t=f/D.fps;let i=0;while(i<SH.length-1&&t>=st[i+1])i++;const s=SH[i],a=t-st[i],du=st[i+1]-st[i],u=cl(a/du),k=s.k,sc=s.s,env=(D.env[f]||0)*.6+(D.env[f+1]||0)*.4,e=u*(1.6-.6*u),is=(...l)=>l.includes(k);
 for(const n in sets)sets[n].visible=n==sc;const talkZ=L[i].w=='z'&&t>=L[i].t-.03&&t<L[i].t+L[i].d,talkN=L[i].w=='n'&&t>=L[i].t-.03&&t<L[i].t+L[i].d;
 const cp=s.c.map((v,j)=>mix(v,s.d[j],e)),po=V(cp[0],cp[1],cp[2]),lo=V(cp[3],cp[4],cp[5]);if(cover){po.y+=.42;lo.y+=.42}po.sub(lo).multiplyScalar(1.12).add(lo);po.lerp(lo,.12*Math.exp(-a*7)*(i?1:0));
 let sk={arv:.012,peru:.014,noel:.012,chao:a>1.9?.02:0}[k]||0;if(k=='pesa')for(const q of[.5,1.2,1.9])if(a>q)sk+=.05*Math.exp(-(a-q)*9);po.x+=Math.sin(t*61)*sk+Math.sin(t*.9)*.03;po.y+=Math.cos(t*53)*sk+Math.sin(t*.7)*.02;cam.position.copy(po);cam.up.set(sc=='net'||is('noel','gaita')?Math.sin(t*.7)*.05:0,1,0);cam.lookAt(lo);cam.updateMatrixWorld();sky.position.copy(cam.position);
 const c=CF[sc];U.a.value.set(c[0]);U.b.value.set(c[1]);U.s.value=c[2];U.n.value=c[3];U.t.value=t;U.be.value=0;key.color.set(c[4]);key.intensity=c[5];key.position.set(c[6],c[7],c[8]);key.target.position.set(0,1,0);hemi.color.set(c[9]);hemi.groundColor.set(c[10]);hemi.intensity=c[11];S.environmentIntensity=c[12];S.fog=sc=='ven'?new T.Fog(0xffc060,9,46):sc=='mar'?new T.Fog(0xeeb08c,14,58):sc=='enc'?new T.Fog(0x2c3c74,16,60):null;rim.color.set(sc=='net'||sc=='orb'?0x9fd0ff:0x88a0ff);rim.intensity=2;lamp.intensity=.25;nl.distance=3;
 /* nuvens */
 if(sc=='jup'){const up=k=='cai'?a*2.6:0;puffs.forEach(g=>{const q=g.userData;g.position.set(((q.x+t*q.v+10)%20+20)%20-10,k=='cai'?((q.y+up*1.2+6)%9+9)%9-6.5:q.y+Math.sin(t*.8+q.x)*.08,k=='cai'?q.z-3:q.z)})}if(sc=='net')npf.forEach(g=>{const q=g.userData;g.position.set(((q.x+t*q.v+10)%20+20)%20-10,q.y,q.z)});JB.rotation.set(.25,t*.03,.1);NB.rotation.set(.2,2+t*.04,.15);sB.rotation.y=t*.08;
 if(sc=='enc')GE.forEach(G=>G.forEach(q=>{const w=q.userData,v=(w.i/16+t*.16)%1;q.position.set(w.x+(h2(w.i,w.k)-.5)*2.6*v*w.s,.1+v*7*w.s,w.z);q.scale.setScalar((.7+3.2*v)*w.s);q.material.opacity=.75*(1-v)*ss(0,.1,v)}));
 Ve.userData.neve||(Ve.userData.neve=[...Array(26)].map((_,j)=>{const an=j*2.4,r=.2+1.7*Math.sqrt(j/26);return el(M(0xeef2ff,.35,{fog:false,emissive:0x9aa4c8,emissiveIntensity:.45}),5.5+Math.cos(an)*r*1.05,7.75-r*.95+.35,-20+Math.sin(an)*r+1.0,.55,.3,.5,Ve)}));
 /* ze */
 Z.visible=!!s.p;N.visible=!s.nN&&!cover;if(N.visible){N.position.set(...s.N.slice(0,3));N.scale.setScalar(s.N[3])}
 Z.position.set(0,.02,0);Z.rotation.set(0,0,0);Z.scale.setScalar(1);const FL=['jup','net','orb'].includes(sc);
 if(FL){Z.position.y=.1+Math.sin(t*1.3)*.06;Z.rotation.set(Math.sin(t*.9)*.05,Math.sin(t*.6)*.1,Math.sin(t*.8)*.05)}
 if(is('arv','arv2'))Z.position.x=-.46;if(k=='topo')Z.position.set(.42,.02,0);if(k=='bon')Z.position.set(-.52,.02,0);
 if(k=='chao'){Z.position.x=0;if(a>1.95)Z.rotation.z+=Math.sin(t*11)*.06}
 let peso=1;if(k=='gorro')peso=mix(1,.55,ss(.2,1.2,a)+.06*Math.sin(t*14)*Math.exp(-a));if(is('pesa','chega'))peso=.55;if(k=='pesa'){let q=0;for(const w of[.5,1.2,1.9])if(a>w)q+=1;Z.scale.set(1+.05*q,1-.065*q,1+.05*q);Z.position.y-=.05*q}
 if(k=='chega')Z.scale.set(1.08,.9,1.08);
 const fun=k=='afunda'?1.5*ss(.72,1.25,a):k=='cem'?1.5+.05*Math.sin(t*3):0;if(sc=='enc')Z.position.y=.02-fun+(k=='enc'?Math.abs(Math.sin(a*6))*.22:k=='afunda'&&a<.6?Math.abs(Math.sin(a*6))*.2:0);if(k=='enc')Z.position.x=-.35;if(k=='cem')Z.position.x=-.35;
 if(k=='placa')Z.position.x=-.58;if(k=='noel')Z.position.y-=.42;if(sc=='casa')Z.position.set(-.38,.02+(a<1.5?Math.abs(Math.sin(a*7))*.12:0),.25);
 GO.visible=!(k=='cem')||true;GO.scale.set(1+.16*(1-peso),peso,1+.16*(1-peso));GO.position.y=.34-.1*(1-peso);GO.rotation.z=-.08+Math.sin(t*2.3)*.03;GN.visible=true;
 /* arvores, pingos, peru */
 TV.visible=is('arv','arv2','topo');let mk_=k=='arv'?mix(.85,1.2,u):k=='arv2'?mix(1.2,1.5,u):1.5;if(TV.visible){TV.position.set(k=='topo'?-.7:.42,.02,k=='topo'?-1.2:.05);TV.scale.setScalar(k=='topo'?.7:1);TV.userData.mole(mk_,t)}
 const pg_=is('arv','arv2');PIN.forEach((q,j)=>{q.visible=pg_;if(!pg_)return;const v=(h2(j,2)+t*(.7+.5*h2(j,3)))%1,x=.38+(h2(j,4)-.5)*.9+mk_*.42*h2(j,5),y0=.6+1.0*h2(j,5);q.position.set(x,Math.max(.03,y0-v*v*y0*1.1),.05+.5*h2(j,6));q.scale.set(.032,.05+.05*v,.032)});PO.forEach((q,j)=>{q.visible=pg_;const g=.55+.6*mk_*h2(j,7);q.position.set(.4+(h2(j,8)-.4)*1.0,.03,.25+(h2(j,9)-.4)*.6);q.scale.set(.24*g,.02,.17*g)});
 FM.forEach(q=>q.visible=false);PE.visible=k=='peru';if(PE.visible){PE.position.set(0,.9,.86);PE.rotation.set(.12,.25,Math.sin(t*3)*.02);const q=k=='peru'?ss(.0,.6,a):1;peM.color.set(0xc9782c).lerp(new T.Color(0x17110f),q);peM.roughness=mix(.35,.95,q);if(k=='vou'){PE.position.set(.9,.05,.5);PE.scale.setScalar(.8)}else PE.scale.setScalar(1);fumo(.62,1.3,.5,t,.42*Math.max(.3,q),.8)}else if(k=='arv'||k=='arv2')fumo(.75,1.5,.1,t,.28);
 /* presentes */
 GF.forEach((g,j)=>{g.visible=false;g.rotation.set(0,0,0);g.scale.setScalar(1)});
 if(k=='chao'){GF.forEach((g,j)=>{g.visible=true;const q=a-1.75-j*.06,y0=[.82,.82,1.16,1.24][j]+Z.position.y-.1;const b=[-.2,.2,-.18,.2][j];g.scale.setScalar(.8);g.position.set(b,y0,.95);g.position.y-=q>0?4.2*q*q:0;g.position.x+=q>0?(j-1.5)*.3*q:0;g.rotation.set(q>0?q*3*(j%2?1:-1):0,j*.5,q>0?q*2:Math.sin(t*5+j)*.02)})}
 if(k=='cai'){GF.forEach((g,j)=>{g.visible=true;const am=ss(du*.5,du*.8,a);g.position.set([-.5,.45,-.35,.4][j]+Math.sin(t*2+j)*.1,[1.9,1.5,.75,.35][j]-.5*a*.4,-.6-j*.35);g.rotation.set(t*1.6+j,t*1.2+j*2,t+j);const w=1-.4*am;g.scale.set(1+.5*am,1-.55*am,1+.3*am).multiplyScalar(w*1.35)})}
 if(sc=='casa'){[[.28,.62],[1.2,.7],[.72,1.05],[1.5,.2]].forEach(([x,z],j)=>{GF[j].visible=true;GF[j].position.set(x,.03,z);GF[j].rotation.y=j*.6;GF[j].scale.setScalar(.85)})}
 /* Marte */
 BO.visible=k=='bon';if(BO.visible){BO.position.set(.62,.02,.1);BO.rotation.set(0,-.22,Math.sin(t*2)*.012)}NEV.visible=PO_.visible=false;if(sc=='mar')cai(NEV,240,t,.55,k=='cubo'?.04:.055,1.1);if(sc=='enc')cai(PO_,420,t,.28,.014,.8);
 FLO_.visible=FIO.visible=k=='cubo';if(k=='cubo'){FLO_.position.set(-.1,1.62,.6);FLO_.scale.setScalar(1.15*pop(a-.15)||.001);FLO_.rotation.set(.5+t*.5,t*.8,0);FIO.position.set(.85,1.7,-.2);FIO.rotation.z=.12;FIO.visible=a>1.5;FIO.scale.set(pop(a-1.5)||.001,1,pop(a-1.5)||.001)}
 MON.forEach((q,j)=>{q.visible=fun>.3;const an=j*.698,r=.72+.1*Math.sin(j*3);q.position.set(Z.position.x+Math.cos(an)*r,.03,Math.sin(an)*r*.8);q.scale.set(.3,.13+.07*h2(j,3),.27).multiplyScalar(ss(.3,1.4,fun))});
 /* Netuno */
 PAN.visible=sc=='casa';if(sc=='casa'){PAN.position.copy(V(-1.12,.03,.75));PAN.scale.setScalar(1.05)}
 PE.visible=PE.visible||k=='perdi';if(k=='perdi'){const q=1-Math.exp(-a*1.1);PE.position.set(.3+1.0*q,1.0+2.0*q,.9-2.6*q);PE.rotation.set(t*.9,t*1.2,t);PE.scale.setScalar(1);peM.color.set(0x17110f)}
 PLC.visible=k=='placa';if(PLC.visible){PLC.position.set(.74,2.25+Math.sin(t*1.1)*.05,.35);PLC.rotation.set(0,-.12,.03*Math.sin(t*1.4));PLC.scale.setScalar(.86*pop(a-.25)||.001)}
 /* 1965 */
 if(sc=='orb')ear.rotation.set(1.25,.3,t*.04);CAP.visible=is('gem','gaita');if(CAP.visible){const g=k=='gem';CAP.position.set(g?.32:-.5,g?1.25+Math.sin(t)*.04:2.2,g?.3:-1.6);CAP.scale.setScalar(g?.95:.9);CAP.rotation.set(.12,.2,-.9+Math.sin(t*.8)*.04)}
 TRE.visible=is('gem','noel');RAS.forEach(q=>q.visible=TRE.visible);if(TRE.visible){const w=k=='gem'?ss(.15,1,u):0,O=v=>k=='gem'?V(mix(-3.6,.05,v),2.9+.45*Math.sin(v*2.6),-1.6):V(-2.4+v*2.4,3.55+.1*Math.sin(v*4),-3.2),v=k=='gem'?w:.35+a*.4,p=O(v),q=O(v+.03);TRE.position.copy(p);TRE.scale.setScalar(k=='gem'?.6:.62);TRE.rotation.set(0,.15,Math.atan2(q.y-p.y,q.x-p.x)+Math.sin(t*5)*.03);RAS.forEach((r,j)=>{const b=O(v-.012*j-.05);r.position.set(b.x-.1+(h2(j,2)-.5)*.12,b.y+(h2(j,1)-.5)*.26-j*.004,b.z);r.scale.setScalar(.26*(1-j/50)*(.6+.4*Math.sin(t*17+j*3)));r.material.opacity=1-j/46})}
 GAI.visible=SIN.visible=k=='gaita';if(k=='gaita'){GAI.position.set(-.18,1.75+Math.sin(t*2)*.05,.8);GAI.rotation.set(.2,.35*Math.sin(t*1.3),.18+Math.sin(t*6)*.05);GAI.scale.setScalar(1.05*pop(a-.35)||.001);SIN.position.set(.42,1.12+Math.sin(t*2.4)*.05,.9);SIN.rotation.set(0,-.2,Math.sin(t*19)*.14);SIN.scale.setScalar(.95*pop(a-1.0)||.001)}
 if(sc=='so'){eB.position.set(0,2.2,0);eB.scale.setScalar(.86);eB.rotation.set(.25,-.6+t*.35,.12);MU.forEach(([q])=>q.rotation.y=t*.3)}
 TC.visible=sc=='casa';FOG.intensity=0;if(TC.visible){TC.position.set(.78,.02,-.55);TC.userData.mole(0,t);PSC.forEach(([q,g],j)=>{const w=Math.sin(t*4+j*2.1)>-.2?1:.25;g.material.opacity=.7*w});FOG.intensity=5;FOG.position.set(.7,2.0,1.2)}
 /* patinho: em cima da pedra, ao lado do boneco de neve */
 duck.visible=PDR.visible=k=='bon';if(duck.visible){duck.position.set(1.62,.86,-2.3);duck.rotation.set(0,3.6,0);duck.scale.setScalar(1.05)}
 if(Z.visible){let x=E_[s.x||'flat'],p=P[s.p||'idle'];if(k=='bon'&&u>.4)x=E_.worry;if(k=='vou'&&u>.55)p=P.point;if(k=='chao'){if(a>1.95){x=E_.shock;p=P.panic}}if(k=='topo'){p=P.cima||P.point}if(k=='afunda'&&a>.75){x=E_.shock}if(k=='perdi'&&u<.4)p=P.panic;if(sc=='casa'){if(a>1.5)p=P.hips;if(a>1.7&&a<3.7)p=P.point;if(a>3.9){p=P.you;if(a>5.2)p=P.shrug}}
  const en=ss(0,.16,a);p=p.map((q,j)=>Array.isArray(q)?q.map((v,m)=>mix(P.idle[j][m],v,i==0?1:.35+.65*en)):q);if(is('arv','chega','cem','afunda','perdi')){const w=Math.sin(t*12)*.08;p=p.map((q,j)=>j==1?[q[0],q[1]+w,q[2]]:j==3?[q[0],q[1]-w,q[2]]:q)}
  arms(p,t,is('arv','peru'));AR.forEach(A=>{A.sh.position.x=A.s*.34});
  const b_=Math.sin(t*2.4)*.012;body.scale.set(1-b_*.5,1+b_,1);HD.position.y=1.72+b_*1.5+(talkZ?env*.03:0)-.05*(1-peso);
  let lk=s.look||[0,0];if(k=='arv')lk=[.7,.1+Math.sin(t*4)*.1];if(k=='peru')lk=[0,-.8];if(k=='vou')lk=u>.55?[.6,.6]:[0,.1];if(k=='bon')lk=[.7,-.1];if(k=='chao')lk=a<1.4?[0,-.2]:[Math.sin(t*5)*.4,-.9];if(k=='gorro')lk=[0,.8];if(k=='afunda')lk=a<.7?[0,.3]:[Math.sin(t*6)*.5,.6];if(k=='perdi')lk=u<.5?[.6,.7]:[0,.1];if(k=='noel')lk=[-.3,.8];if(sc=='casa')lk=a<1.5?[.5,.3]:a>5?[.4,.5]:[0,0];
  HD.rotation.set(-lk[1]*.2+(talkZ?Math.sin(t*6)*.025:0),lk[0]*.4+Math.sin(t*1.1)*.03,Math.sin(t*1.7)*.03+(is('gorro','pesa')?Math.sin(t*3)*.08:0));
  LG.forEach(l=>{const w=FL?Math.sin(t*2.6+l.s*1.5)*.12:0;link(l.a,V(l.s*.18,.55,0),V(l.s*.21,.16,.02+w),.145);l.b.position.set(l.s*.21,.09,.07+w);l.b.rotation.x=FL?w*1.2+.25:0});
  const bl=(t*.37+.13)%1<.045||(t*.61+.4)%1<.03?.1:1;eyes.forEach(([g,q])=>{g.scale.y=x.e*bl;g.scale.x=mix(1,x.e,.5);q.position.set(lk[0]*.045,lk[1]*.045,0)});brows.forEach((q,j)=>{const m=j?1:-1;q.position.y=.215+x.b+(talkZ?env*.012:0);q.rotation.z=Math.PI/2+m*x.r});
  mouth(x.w*(talkZ?1-env*.18:1),x.s,talkZ?.012+env*.12:x==E_.shock?.07:x==E_.happy?.05:0);cheek.forEach(q=>q.visible=false);scf.visible=is('bon','enc','afunda','cem')}
 if(N.visible){nl.intensity=.4;N.position.y+=Math.sin(t*2.3)*.045;N.lookAt(cam.position.x*.6,cam.position.y,cam.position.z);N.rotation.z+=Math.sin(t*1.9)*.07;nb.forEach((q,j)=>{const v=talkN?.02+env*.075*(.5+.5*Math.sin(t*31+j*1.7)):.012;q.scale.set(.02,v,.012)});const q=(t*.43)%1<.04?.15:1;ne.forEach(m=>m.scale.y=.045*q)}else nl.intensity=0;nl.position.set(0,0,.5);
 R.render(S,cam);o.drawImage(R.domElement,0,0,W,H);
 const vg=o.createRadialGradient(W/2,H*.45,H*.3,W/2,H*.5,H*.72);vg.addColorStop(0,'rgba(5,3,25,0)');vg.addColorStop(1,'rgba(5,3,25,.34)');o.fillStyle=vg;o.fillRect(0,0,W,H);
 if(cover){txt(cover[0],W/2,300,`900 ${cover[2]||140}px Poppins`,'#fff',30);txt(cover[1],W/2,465,`900 ${cover[3]||150}px Poppins`,'#ffd23d',32);return}
 if(t<3.5)qbox(t,t<.3?mix(.92,1,ss(0,.3,t)):1-ss(3.3,3.5,t)*.999);
 const cnt=(x0,x1,d0=.2,d1=.9)=>Math.round(mix(x0,x1,ss(d0,d1,a)));
 if(i==1)pill('VÊNUS: '+cnt(20,464,1.1,2.4)+' °C',270,pop(t-3.55),'#d8301a',78);
 if(i==3){pill('NEVE DE METAL?',270,pop(a-.9),'#5a6a8a',74);lab('geada metálica',5.5,5.9,-17,pop(a-1.5),'#fff',0)}
 if(i==5)pill('MARTE',270,pop(a-.1),'#c8481f',84);
 if(i==6){pill('GELO SECO: -123 °C',270,pop(a-.1),'#2458d0',72);big('1 floco',1290,pop(a-.5)*(a<1.5?1:0),'#5cf2ff',84);big('1 fio de cabelo',1290,pop(a-1.6),'#ffd23d',76)}
 if(i==7)pill('JÚPITER',270,pop(a-.1),'#b8683a',84);if(i==8)pill('SEM CHÃO!',270,pop(a-.15),'#b8683a',84);
 if(i==10)pill('QUASE 2,5x O PESO',270,pop(a-.3),'#b8683a',72);
 if(i==12)pill('ENCÉLADO, LUA DE SATURNO',270,pop(a-.3),'#2458d0',50);
 if(i==14)big(cnt(0,100,.6,2.4)+' m de neve',330,pop(a-.4),'#fff',104);
 if(i==16)pill('NETUNO: 1 ANO = 165 ANOS',270,pop(a-.3),'#2458d0',52);
 if(i==17){pill('ACONTECEU EM 1965',270,pop(a-.3),'#ff3d5a',66);lab('Gemini 6',.62,2.15,.3,pop(a-.7),'#ffd23d',70)}
 if(i==19){pill('16/12/1965',270,pop(a-.1),'#ff3d5a',78);if(a>.8)for(let j=0;j<7;j++){const v=(a*.42+j/7)%1;nota(W*(.28+.5*h2(j,1))+Math.sin(v*7+j)*40,1130-v*760,(.8+.5*h2(j,2))*Math.sin(v*3.14),'#'+RED[j%5].toString(16),Math.sin(t*4+j)*.25)}}
 if(i==20){MU.forEach(([q,x,y,z,r,n],j)=>lab(n+': 0',x,y-r,z,pop(a-.4-j*.22),'#fff',62));if(a>2.9)pill('TERRA: ~3 TRILHÕES DE ÁRVORES',215,pop(a-3.0),'#1f9a48',46)}
 if(i==21){if(a>1.45&&a<4.0)pill('SEGUE O ZÉ',270,pop(a-1.5)*(1+.03*Math.sin(t*7)),'#ff3d5a',78);if(a>=4.0)pill('CONTA NOS COMENTÁRIOS',270,pop(a-4.0),'#ff3d5a',54)}
 captions(i,t)};
window.shots=st;draw(0);window.ready=true;
