/* V31: e se Saturno ficasse no lugar da Lua */
Object.assign(P,{trav:[[-.62,.86,.34],[-.24,1.02,.90],[.62,.86,.34],[.24,.94,.90],0,0],olha:[[-.6,.8,.2],[-.45,.62,.5],[.7,1.05,.05],[.9,1.55,.1],0,1],olhaL:[[-.7,1.05,.05],[-.9,1.55,.1],[.6,.8,.2],[.45,.62,.5],1,0],agarra:[[-.68,.95,.05],[-.92,1.12,.25],[.68,.95,.05],[.92,1.12,.25],0,0],luz:[[-.7,.95,.15],[-.8,1.32,.45],[.6,.8,.2],[.42,.62,.5],0,0],copo:[[-.58,.86,.3],[-.62,1.12,.62],[.66,1.0,.2],[.86,1.4,.4],0,1],abaixa:[[-.88,1.5,.0],[-.50,2.36,.0],[.88,1.5,.0],[.50,2.36,.0],0,0]});
/* Saturno com luz propria (fases) e sombra do globo nos aneis */
const saT=ptex((x,y,z)=>{const w=fb(x*2+3,y*6,z*2+1)-.5,q=y+w*.05,v=.5+.5*Math.sin(q*21+Math.sin(q*7)*2.2);let k=lm([246,214,150],[206,150,86],v*.85);k=lm(k,[255,240,204],cl(1-Math.abs(q)*4.2)*.75);k=lm(k,[168,128,92],ss(.72,1,Math.abs(y))*.8);return lm(k,[255,246,220],Math.max(0,fb(x*4,y*24,z*4)-.5)*1.4)},1024,512);
const LD=V(.4,.35,.85).normalize(),AMB={value:.2};
const saM=new T.ShaderMaterial({uniforms:{m:{value:saT},ld:{value:LD},am:AMB},vertexShader:'varying vec2 u;varying vec3 n;void main(){u=uv;n=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`uniform sampler2D m;uniform vec3 ld;uniform float am;varying vec2 u;varying vec3 n;void main(){float d=dot(normalize(n),ld);vec3 c=texture2D(m,u).rgb*(am+(1.12-am)*smoothstep(-.12,.75,d));gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`});
const anM=new T.ShaderMaterial({side:2,transparent:true,depthWrite:false,uniforms:{ld:{value:LD},ct:{value:V(0,0,0)},r:{value:1},br:{value:1}},vertexShader:'varying vec2 p;varying vec3 w;void main(){p=position.xy;w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec2 p;varying vec3 w;uniform vec3 ld,ct;uniform float r,br;float h(float x){return fract(sin(x*91.7)*437.5);}float ns(float x){float i=floor(x),f=fract(x);return mix(h(i),h(i+1.),f*f*(3.-2.*f));}void main(){float q=length(p);float t=ns(q*26.)*.5+ns(q*70.)*.3+ns(q*160.)*.2;float a=0.;vec3 c=vec3(.93,.80,.58);if(q<1.526){a=.32*smoothstep(1.236,1.3,q)*(.5+t);c=vec3(.62,.50,.36);}else if(q<1.951){a=.80+.2*t;c=mix(vec3(.80,.62,.40),vec3(1.,.91,.70),t);}else if(q<2.025){a=.07;}else{a=.70+.2*t;c=mix(vec3(.70,.56,.40),vec3(.90,.79,.60),t);if(q>2.205&&q<2.222)a=.1;}a*=smoothstep(1.236,1.25,q)*(1.-smoothstep(2.255,2.27,q));vec3 v=w-ct;float g=dot(v,ld);float s=length(v-ld*g);float sh=g<0.?smoothstep(r*.97,r*1.03,s):1.;gl_FragColor=vec4(c*br*mix(.12,1.,sh),a);
#include <colorspace_fragment>
}`});
const SA=new T.Group();S.add(SA);const SAg=new T.Mesh(new T.SphereGeometry(1,96,64),saM);SAg.scale.set(1,.91,1);SA.add(SAg);const SAr=new T.Mesh(new T.RingGeometry(1.23,2.28,160,4),anM);SAr.rotation.x=Math.PI/2;SAr.renderOrder=2;SA.add(SAr);
const SAh=glow(0xffdc9a,1,S,0,0,0,.35);
const sat=(p,r,rx,rz,h=.3)=>{SA.visible=true;SA.position.copy(p);SA.scale.setScalar(r);SA.rotation.set(rx,0,rz);anM.uniforms.ct.value.copy(p);anM.uniforms.r.value=r;SAh.visible=h>0;SAh.position.copy(p).add(V(0,0,-r*1.3));SAh.scale.setScalar(r*7);SAh.material.opacity=h};
/* ponto do ceu em coordenada de tela (px) */
const tela=(x,y,d)=>{const q=V(x/W*2-1,1-y/H*2,.5).unproject(cam).sub(cam.position).normalize();const f=cam.getWorldDirection(V(0,0,0));return cam.position.clone().addScaledVector(q,d/q.dot(f))};
const pxr=(px,d)=>px/(H/2)*d*Math.tan(16*Math.PI/180);
/* varanda */
const Va=mk('var');{const m=[M(0xc07a42,.75),M(0xa9652f,.75),M(0xd08a50,.75)];for(let i=0;i<15;i++)rb(m[i%3],.44,.12,11,.02,(i-7)*.46,-.06,2.3,Va);
 {const q=rb(M(0x5a3418,1),7,.06,11,.02,0,-.16,2.3,Va);q.castShadow=false}const f=M(0xfff1dc,.6);rb(f,7,.1,.12,.03,0,1.0,-3.1,Va);rb(f,7,.08,.08,.03,0,.2,-3.1,Va);for(let i=0;i<19;i++)rb(f,.09,.8,.06,.02,(i-9)*.36,.6,-3.1,Va);
 const hm=[M(0x24507a,1),M(0x2c6a72,1),M(0x1f3f70,1)];for(let i=0;i<8;i++)el(hm[i%3],(i-3.5)*6,-3.2,-26-h2(i,4)*6,5.6,4.4+h2(i,2)*2.4,3,Va).castShadow=false;
 const l=[],j=[];for(let i=0;i<16;i++){const x=(i-7.5)*1.35+h2(i,1),h=.9+1.3*h2(i,2),z=-15-3*h2(i,3);l.push([x,-.7+h/2,z,1.05,h,1,0,0,0,[0xe8785a,0x5a8ad0,0xf0b860,0x9a78d0][i%4]]);for(let k=0;k<2;k++)j.push([x-.22+k*.44,-.7+h*.68,z+.51,.2,.24,.04])}inst(BG,M(0xffffff,.8),l,Va);inst(BG,bas(0xffe08a),j,Va);
 const pot=new T.Mesh(new T.CylinderGeometry(.2,.14,.32,20),M(0xe0553a,.7));pot.position.set(-1.62,.16,-1.7);Va.add(pot);const lf=[M(0x2f9a4c,.8),M(0x46b257,.8)];for(let i=0;i<9;i++){const q=el(lf[i%2],-1.62+.2*Math.cos(i*.7),.55+.12*(i%3),-1.7+.18*Math.sin(i*.7),.08,.26,.05,Va);q.rotation.z=-Math.cos(i*.7)*.7}}
const poM=M(0x7a4a2a,.8),PE=new T.Mesh(new T.CylinderGeometry(.085,.1,2.75,18),poM);PE.position.set(-1.5,1.375,-.3);PE.castShadow=true;Va.add(PE);el(M(0xffc81f,.4),-1.5,2.8,-.3,.13,null,null,Va);
const PD=new T.Mesh(new T.BufferGeometry(),poM);PD.castShadow=true;PD.frustumCulled=false;Va.add(PD);const PDr=V(0,0,0);
/* poste direito que dobra: devolve o topo e o gancho */
const poste=k=>{const a=V(1.5,0,-.3),b=V(1.5+.10*k,1.5,-.3),c=V(1.5-.62*k,2.72-.2*k*k,-.3+.08*k),cv=new T.QuadraticBezierCurve3(a,b,c);PD.geometry.dispose();PD.geometry=new T.TubeGeometry(cv,30,.092,12);PDr.copy(cv.getTangent(1));return{top:c,gan:cv.getPoint(.66)}};
/* telhadinho do poste */
const TL=new T.Group();Va.add(TL);{const r=[M(0xe8452f,.6),M(0xc83420,.6)];for(const s of[-1,1])for(let i=0;i<3;i++)for(let j=0;j<4;j++){const q=rb(r[(i+j)%2],.155,.05,.19,.02,s*(.07+i*.125),.32-i*.095,(j-1.5)*.16,TL);q.rotation.z=-s*.62}rb(yel,.62,.05,.62,.02,0,.06,0,TL);rb(M(0xffd86a,.4,{emissive:0xffb030,emissiveIntensity:1.2}),.2,.16,.2,.04,0,.14,0,TL)}
/* rede listrada: rasgo cresce, arrebenta e cada metade cai do seu lado */
const NU=64,NV_=16,reG=new T.PlaneGeometry(1,1,NU,NV_),rgU={rp:{value:0},ab:{value:0}},SPL=.60;
const reM=new T.MeshStandardMaterial({side:2,roughness:.85,map:canv(512,64,g=>{const c=['#ff3d5a','#fff4e0','#ffb81f','#fff4e0','#1fb5a8','#fff4e0'];for(let i=0;i<30;i++){g.fillStyle=c[i%6];g.fillRect(i*17.1,0,17.2,64)}g.fillStyle='rgba(60,20,40,.13)';for(let i=0;i<64;i+=4)g.fillRect(0,i,512,1.6)})});
reM.onBeforeCompile=s=>{Object.assign(s.uniforms,rgU);s.fragmentShader='uniform float rp,ab;\n'+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
 float vv=vMapUv.y,uu=vMapUv.x*2.-1.;float zz=.018*sin(vv*47.)+.012*sin(vv*111.+1.);float wd=ab>.5?.03:.24*rp*smoothstep(0.,.5,rp*1.3-vv);float dd=abs(uu-${SPL}-zz);if(dd<wd)discard;if(rp>.02&&dd<wd+.022*step(.004,wd))diffuseColor.rgb=vec3(1.,.97,.88);`)};
const RE=new T.Mesh(reG,reM);RE.castShadow=RE.receiveShadow=true;RE.frustumCulled=false;S.add(RE);const CO=[0,1].map(()=>cy(M(0xffe9c4,.8),S));
const PF=[[.36,.50],[.16,.36],[-.18,.34],[-.52,.46],[-.70,.98]];const prf=v=>{const q=cl(v)*4,i=Math.min(3,Math.floor(q)),f=q-i,s=f*f*(3-2*f);return[mix(PF[i][0],PF[i+1][0],mix(f,s,.4)),mix(PF[i][1],PF[i+1][1],mix(f,s,.4))]};
const rede=(A,B,yc,k,t)=>{RE.visible=true;const a=reG.attributes.position;for(let j=0;j<=NV_;j++)for(let i=0;i<=NU;i++){const u=i/NU*2-1,v=1-j/NV_,e=Math.pow(Math.abs(u),2.1),[pz,py]=prf(1-v),E0=u<0?A:B;let x=mix(0,E0.x,Math.abs(u)),y=mix(py+yc,E0.y,e)+.02*Math.sin(u*9+t*3)*(1-e),z=mix(pz,E0.z,e*.96);
  if(k>0){const L_=u<SPL,s=(L_?u+1:1-u)*1.42,ds=L_?-1:1,hy=E0.y-s,ov=Math.max(0,.05-hy),hx=E0.x+ds*(.0)+.05*Math.sin(s*4+t*4)*(1-k*.5)-ds*ov*.7,hz=E0.z+(v-.5)*.55*ss(0,.5,s)+.05*Math.sin(v*14)*ss(0,.4,s)+ov*.3;x=mix(x,hx,k);y=mix(y,Math.max(.05+.03*(1+Math.sin(v*17+u*6)),hy),k);z=mix(z,hz,k)}
  a.setXYZ(j*(NU+1)+i,x,y,z)}a.needsUpdate=true;reG.computeVertexNormals()};
/* o Ze sentado: canelas e joelhos */
const LK=[-1,1].map(s=>({s,c:cy(suit,Z),j:el(suit,0,0,0,.15,.15,.15,Z)}));
/* galo no corrimao */
const GA=new T.Group();Va.add(GA);const GAc=new T.Group(),bic=new T.Group();{const w=M(0xfffaf0,.7),r=M(0xf0324a,.5),y=M(0xffb81f,.4);el(w,0,.34,0,.26,.23,.2,GA);[[0x1f8a7a,.9],[0x2a5ad8,.6],[0xe0701a,.3]].forEach(([c,a])=>{const q=el(M(c,.6),-.28-.06*a,.5+.1*a,0,.07,.24,.05,GA);q.rotation.z=.5+a*.5});GA.add(GAc);GAc.position.set(.18,.5,0);link(cy(w,GAc),V(-.04,-.12,0),V(.05,.2,0),.1);el(w,.06,.24,0,.13,.13,.12,GAc);for(let i=0;i<3;i++)el(r,-.02+i*.07,.37+.03*(i%2),0,.05,.075,.03,GAc);el(r,.14,.1,0,.035,.07,.03,GAc);el(pu,.11,.27,.1,.022,.028,.015,GAc);const c=(s)=>{const q=new T.Mesh(new T.ConeGeometry(.045,.16,10),y);q.rotation.z=-Math.PI/2;q.position.set(.24,.22+s*.018,0);return q};GAc.add(c(1));bic.add(c(-1));GAc.add(bic);for(const s of[-1,1])link(cy(y,GA),V(.02,.14,s*.07),V(.03,-.02,s*.08),.018);GA.position.set(-1.38,1.07,-3.05);GA.scale.setScalar(1.15)}
/* travesseiro, luminaria, copo */
const TR=new T.Group();Z.add(TR);{const q=rb(M(0xf4f7ff,.8),.66,.42,.2,.09,0,0,0,TR);for(let i=0;i<3;i++)rb(M(0x7ab4ff,.8),.03,.40,.205,.01,-.18+i*.18,0,0,TR)}
const LP=new T.Group();S.add(LP);{const b=new T.Mesh(new T.CylinderGeometry(.13,.16,.06,24),M(0x2a5ad8,.4));b.position.y=.03;LP.add(b);link(cy(met,LP),V(0,.05,0),V(0,.36,0),.022);const c=new T.Mesh(new T.CylinderGeometry(.11,.22,.26,28,1,true),M(0xffd86a,.6,{side:2,emissive:0xffb030,emissiveIntensity:.6}));c.position.y=.45;LP.add(c);el(bas(0xfff6d0),0,.42,0,.07,null,null,LP)}const LPg=glow(0xffc860,1.7,LP,0,.45,.1,.6);
const CP=new T.Group();Z.add(CP);{const v=new T.Mesh(new T.CylinderGeometry(.13,.105,.34,28,1,true),M(0xdff2ff,.08,{transparent:true,opacity:.38,side:2,depthWrite:false}));CP.add(v);const s=new T.Mesh(new T.CylinderGeometry(.118,.1,.22,28),M(0xff8a1a,.25,{emissive:0xff6a00,emissiveIntensity:.35}));s.position.y=-.055;CP.add(s);link(cy(redM,CP),V(.02,-.1,0),V(.1,.36,-.02),.016)}const CPi=[0,1,2,3].map(i=>rb(M(0xd8f4ff,.12,{emissive:0x6ac0ff,emissiveIntensity:.35}),.09,.09,.09,.02,0,0,0,CP));
/* luas em fila */
const luT=ptex((x,y,z)=>{let v=.62+.5*(fb(x*3,y*3,z*3)-.5);if(fb(x*1.6+5,y*1.6,z*1.6+2)>.52)v*=.72;return[v*250,v*246,v*238]},512,256);
const LF=new T.InstancedMesh(new T.SphereGeometry(1,20,14),new T.MeshStandardMaterial({map:luT,roughness:1,emissive:0xffffff,emissiveMap:luT,emissiveIntensity:.75}),79);LF.frustumCulled=false;S.add(LF);
/* Dione */
const dC=[...Array(46)].map((_,i)=>{const a=h2(i,1)*6.283,y=h2(i,2)*2-1,q=Math.sqrt(1-y*y);return[q*Math.cos(a),y,q*Math.sin(a),.07+.2*h2(i,3)**2]});
const dT=ptex((x,y,z)=>{let v=.66+.42*(fb(x*2.4+4,y*2.4,z*2.4+9)-.5);for(const[a,b,c,r]of dC){const d=Math.hypot(x-a,y-b,z-c)/r;if(d<1.15)v*=d<.85?.78:1.22}const w=Math.abs(Math.sin(x*5+fb(x*3,y*3,z*3)*5));if(w<.10&&x<0)v+=.22;return[v*238,v*240,v*255]},1024,512);
const DN=pl(dT,S,{fog:false,emissive:0xffffff,emissiveMap:dT,emissiveIntensity:.16});const DF=new T.Group();S.add(DF);const DFf=face(DF,1);const dbr=[-1,1].map(s=>{const q=rb(dk,.36,.07,.06,.02,s*.3,.43,.93,DF);q.rotation.z=s*.42;return q});
const PLA=new T.Group();S.add(PLA);{rb(M(0xe0324a,.5),1.5,.62,.07,.05,0,0,0,PLA);plate('VAGA|OCUPADA!','#e0324a',1.42,PLA,0,0,.045,640,264,112);link(cy(wood,PLA),V(0,-.3,-.02),V(0,-1.05,-.02),.05)}
const orb=new T.Mesh(new T.TorusGeometry(1,.008,8,160),bas(0x9ad8ff,{transparent:true,opacity:.8}));S.add(orb);
/* gelo dos aneis */
mk('esp');const An=mk('anel');const icG=new T.DodecahedronGeometry(1,1);{const a=icG.attributes.position;for(let j=0;j<a.count;j++){const k=.74+.5*n3(a.getX(j)*1.7+3,a.getY(j)*1.7+1,a.getZ(j)*1.7+5);a.setXYZ(j,a.getX(j)*k,a.getY(j)*k,a.getZ(j)*k)}icG.computeVertexNormals()}
const icM=M(0xd4ecff,.3,{emissive:0x3a7ac0,emissiveIntensity:.3,flatShading:true}),IC=new T.InstancedMesh(icG,icM,420);IC.frustumCulled=false;IC.castShadow=IC.receiveShadow=true;An.add(IC);
const BL=new T.Mesh(icG,icM);BL.castShadow=true;An.add(BL);const CS=new T.Group();An.add(CS);{rb(M(0xffd9a0,.8),1,.8,.8,.03,0,.4,0,CS);const r=new T.Mesh(new T.CylinderGeometry(.04,.86,.6,4,1),M(0xe0553a,.7));r.rotation.y=.785;r.position.y=1.08;CS.add(r);rb(M(0x7a4a2a,.7),.24,.46,.05,.02,-.2,.23,.41,CS);rb(M(0x5ac0ff,.3,{emissive:0x5ac0ff,emissiveIntensity:.4}),.26,.24,.05,.02,.24,.48,.41,CS)}
/* limite e curativo */
const LI=new T.Mesh(new T.TorusGeometry(1,.035,10,90),bas(0xff3d5a));S.add(LI);const SG5=[0,1,2,3,4].map(i=>{const q=cy(bas(i%2?0xffffff:0xffd23d),S);return q});
const RCH=new T.Group();S.add(RCH);{const m=bas(0x2a0d10);for(let j=0;j<5;j++){const ps=[];for(let i=0;i<=9;i++){const a=.32+i*.12,b=1.57+(j-2)*.5+(h2(i,j+3)-.5)*.17;ps.push(V(Math.sin(a)*Math.cos(b)*1.005,Math.cos(a)*1.005,Math.sin(a)*Math.sin(b)*1.005))}RCH.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(ps),30,.013,6),m))}for(const[a,b,r]of[[.62,1.35,.5],[.85,1.95,-.6]]){const g=new T.Group();g.position.set(Math.sin(a)*Math.cos(b)*1.01,Math.cos(a)*1.01,Math.sin(a)*Math.sin(b)*1.01);g.lookAt(g.position.clone().multiplyScalar(3));RCH.add(g);rb(M(0xf0b48a,.7),.46,.13,.03,.05,0,0,0,g).rotation.z=r}}
/* poeira do tombo */
const DUS=[...Array(18)].map(()=>{const q=new T.Sprite(new T.SpriteMaterial({map:glowT,color:0xe8dcc0,transparent:true,depthWrite:false,opacity:.5}));S.add(q);return q});
const poe=(a,x,z,s=1)=>{if(a<0||a>1.4)return;DUS.forEach((q,j)=>{const g=j/18*6.283,r=(.3+1.1*(1-Math.exp(-a*3)))*s;q.visible=true;q.position.set(x+Math.cos(g)*r,.12+.25*h2(j,1)*s+a*.2,z+Math.sin(g)*r*.6);q.scale.setScalar((.5+a*.7)*s);q.material.opacity=.55*Math.exp(-a*2.2)})};
/* luzes: noite, noite clara de Saturno cheio, espaco */
const NO=[0x0b0a34,0x4a3a8a,1.2,.5,0xffe0b0,2.1,3.5,6,5,0xa8b0ff,0x6a4a50,1.05,.32],CLR=[0x2f4ab0,0xf0a880,.35,.1,0xffe8bc,3.0,2.5,7,5,0xf0e0e0,0xa07a68,1.1,.38],ESP=[0x050318,0x1c1048,1.5,.9,0xfff4e0,3.2,-4,5,6,0xc8d0ff,0x3a3a7a,.95,.34],BRE=[0x010108,0x04041a,.5,0,0x6a7aff,.15,0,5,5,0x3a4aa0,0x101030,.25,.04];
const c_=new T.Color();const DEF={
abre:{s:'var',c:[-.1,1.9,10.3,0,1.8,0],d:[0,1.85,9.9,0,1.76,0],p:'olha',x:'shock',h:1},
rasga:{s:'var',c:[.1,1.85,9.8,.04,1.75,0],d:[.25,1.6,8.6,.2,1.42,0],p:'agarra',x:'worry',h:1,N:[-1.0,2.35,.5,.52]},
poste:{s:'var',c:[0,1.8,9.7,.05,1.75,0],d:[.1,1.8,9.4,.1,1.75,0],p:'agarra',x:'shock',h:1},
telha:{s:'var',c:[.15,1.8,9.6,.1,1.72,0],d:[.1,1.7,9.0,.08,1.55,0],p:'panic',x:'shock',h:1,N:[-1.0,2.3,.5,.52]},
cai:{s:'var',c:[.05,1.6,9.0,.05,1.38,0],d:[0,1.55,8.4,0,1.3,0],p:'shrug',x:'shock',f:1},
cheio:{s:'var',c:[-.2,1.6,9.6,0,1.7,0],d:[.1,1.6,9.2,0,1.7,0],p:'cheeks',x:'worry',f:1,N:[.95,1.95,.5,.5]},
escolha:{s:'var',c:[.1,1.4,7.4,0,1.2,0],d:[0,1.35,6.6,0,1.12,0],p:'trav',x:'worry',f:1,tr:1},
acesa:{s:'var',c:[-.1,1.3,6.4,-.08,1.12,0],d:[0,1.3,6.0,-.08,1.12,0],p:'luz',x:'happy',f:1,lp:1},
breu:{s:'breu',c:[0,1.6,4.6,0,1.55,0],d:[0,1.6,4.2,0,1.55,0],N:[0,1.6,0,1.0]},
luas:{s:'esp',c:[0,2.35,9.4,0,2.3,0],d:[0,2.6,20.5,0,2.5,0],N:[-.92,3.5,1.5,.5]},
anel:{s:'var',c:[-.1,1.7,8.4,0,1.85,0],d:[.05,1.7,8.0,0,1.85,0],p:'olha',x:'smug'},
gelo:{s:'anel',c:[-.3,1.9,9.0,0,1.75,0],d:[.25,1.8,8.2,0,1.72,0],p:'panic',x:'happy',N:[-.95,2.85,.8,.4]},
suco:{s:'anel',c:[0,1.8,6.1,-.14,1.5,0],d:[-.12,1.75,5.6,-.16,1.5,0],p:'copo',x:'happy'},
toda:{s:'var',c:[0,1.45,7.4,0,1.25,0],d:[.05,1.4,7.0,0,1.2,0],p:'trav',x:'flat',f:1,tr:1},
fases:{s:'esp',c:[0,2.2,12.6,0,1.9,0],d:[0,2.2,12.0,0,1.9,0],N:[.95,.75,1.5,.5]},
quebra:{s:'esp',c:[.2,1.8,7.6,0,1.5,0],d:[-.1,1.7,6.9,0,1.5,0],p:'cheeks',x:'worry'},
limite:{s:'esp',c:[-.2,3.2,10.2,0,1.9,0],d:[.15,3.0,9.8,0,1.9,0],N:[.72,1.0,1.0,.5]},
dona:{s:'esp',c:[-.2,2.0,9.6,0,1.85,0],d:[.1,2.0,8.9,0,1.8,0],N:[1.0,3.2,.6,.5]},
vem:{s:'var',c:[.1,1.55,7.9,0,1.75,0],d:[0,1.5,7.4,0,1.75,0],p:'olhaL',x:'shock'},
raspa:{s:'var',c:[0,1.6,9.0,0,1.75,0],d:[.1,1.6,8.6,0,1.75,0],p:'abaixa',x:'shock',N:[1.12,.92,.6,.5]},
fim:{s:'var',c:[0,1.4,7.4,0,1.35,0],d:[0,1.35,6.8,0,1.25,0],p:'trav',x:'worry',f:1,tr:1,lp:2}};
const SH=L.map(l=>({k:l.k,...DEF[l.k]}));mk('breu');
const st=L.map((l,i)=>i?l.t-.12:0);st.push(D.frames/D.fps);
const T0=k=>st[L.findIndex(l=>l.k==k)],TT=T0('telha')+.55,TQ=T0('cai')+.02;
const pal=(k,w)=>{for(const g of caps[L.findIndex(l=>l.k==k)])for(const q of g)if(q.x.startsWith(w))return q.a;return 1e9};
const T35=pal('luas','35'),T70=pal('luas','70')-.45;
/* FRAME */
window.draw=(f,cover)=>{const t=f/D.fps;let i=0;while(i<SH.length-1&&t>=st[i+1])i++;const s=SH[i],a=t-st[i],du=st[i+1]-st[i];
 const u=cl(a/du),k=s.k,sc=s.s,env=(D.env[f]||0)*.6+(D.env[f+1]||0)*.4,e=u*(1.6-.6*u),is=(...l)=>l.includes(k);
 for(const n in sets)sets[n].visible=n==sc;const wz=L[i].w!='n',on=t>=L[i].t-.03&&t<L[i].t+L[i].d,talkZ=wz&&on,talkN=!wz&&on;
 for(const q of[...FL_,...FM,...DUS,...EST,...SG5,...CO,duck,EA,AT,PT,SA,SAh,RE,LF,DN,DF,PLA,orb,LI,RCH,LP,TR,CP])q.visible=false;FOG.intensity=0;scf.visible=false;
 Z.visible=!!s.p;N.visible=!!s.N&&!cover;if(N.visible){N.position.set(...s.N.slice(0,3));N.scale.setScalar(s.N[3])}
 Z.scale.setScalar(1);Z.position.set(0,0,0);Z.rotation.set(0,0,0);let x=E_[s.x||'flat'],p=P[s.p||'idle'],sit=0,shk=0,lk=[0,0],leg=0;
 /* camera */
 let ee=e;if(k=='luas')ee=ss(T70-1.0,T70+.35,t);
 const cp=s.c.map((v,j)=>mix(v,s.d[j],ee)),po=V(cp[0],cp[1],cp[2]),lo=V(cp[3],cp[4],cp[5]);if(cover){po.set(0,1.95,10.2);lo.set(0,2.0,0)}
 if(sc=='var'){const dt=t-TT-.32;if(dt>0)shk+=.09*Math.exp(-dt*5);if(t<TT+.3)shk+=.008+.012*ss(4.6,TT,t);const d2=t-TQ-.2;if(d2>0)shk+=.10*Math.exp(-d2*6)}if(k=='raspa')shk=.045*Math.sin(Math.PI*u);if(k=='quebra')shk=.018;
 if(!is('poste','telha','cai','rasga','fim','luas'))po.lerp(lo,.1*Math.exp(-a*7)*(i?1:0));
 po.x+=Math.sin(t*61)*shk+Math.sin(t*.9)*.03;po.y+=Math.cos(t*53)*shk+Math.sin(t*.7)*.02;cam.position.copy(po);cam.up.set(Math.sin(t*.8)*.012,1,0);cam.lookAt(lo);cam.updateMatrixWorld();cam.updateProjectionMatrix();sky.position.copy(cam.position);
 /* clarao da noite */
 let dk_=0;if(sc=='var')dk_=s.k&&s.f&&k!='cai'?1:0;if(k=='cai')dk_=ss(.55,1.35,a);if(k=='anel')dk_=.55;if(is('escolha','toda','cheio','acesa','fim'))dk_=1;if(is('vem','raspa'))dk_=.25;
 const A=sc=='var'?NO:sc=='breu'?BRE:ESP,c=A.map((v,j)=>[0,1,4,9,10].includes(j)?c_.set(v).lerp(new T.Color(CLR[j]),dk_).clone():mix(v,CLR[j],dk_));
 U.a.value.copy(c[0]);U.b.value.copy(c[1]);U.s.value=c[2];U.n.value=c[3];U.t.value=t;U.be.value=0;key.color.copy(c[4]);key.intensity=c[5];key.position.set(c[6],c[7],c[8]);key.target.position.set(0,1,0);hemi.color.copy(c[9]);hemi.groundColor.copy(c[10]);hemi.intensity=c[11];S.environmentIntensity=c[12];S.fog=null;rim.color.set(0xffd8a0);rim.intensity=sc=='breu'?.2:2.0;lamp.intensity=sc=='esp'?.5:.55;nl.distance=3;
 LD.set(.35,.3,.88).normalize();AMB.value=.2;anM.uniforms.br.value=1;
 /* varanda */
 if(sc=='var'){const caiu=t>=TQ,kb=t<2.4?.14+.18*ss(.4,2.4,t):t<TT?mix(.32,.92,ss(T0('poste')-.1,TT-.1,t)):.80+.12*Math.exp(-(t-TT-.0)*2)*Math.cos((t-TT)*14),pk=caiu?.42+.35*Math.exp(-(t-TQ)*4)*Math.cos((t-TQ)*18):kb;
  const q=poste(pk+(caiu?0:.012*Math.sin(t*23)));const fl=cl((t-TT)/.42);
  if(t<TT){TL.position.copy(q.top).add(V(0,.02,0));TL.rotation.set(0,.35,Math.atan2(-PDr.x,PDr.y)+.05*Math.sin(t*21)*ss(T0('poste'),TT,t));TL.scale.setScalar(1.0)}
  else{const bo=t-TT>.42?.16*Math.exp(-(t-TT-.42)*5)*Math.abs(Math.sin((t-TT-.42)*11)):0;TL.position.set(mix(q.top.x+.12,1.08,fl)+.28*Math.sin(3.14*fl),mix(2.55,.12,fl*fl)+bo,mix(-.2,.75,fl));TL.rotation.set(.35*fl,.35+.5*fl,.55-.95*fl);TL.scale.setScalar(1.0)}
  poe(t-TT-.40,1.08,.8,.6);poe(t-TQ-.2,0,.2,.9);
  /* Saturno no ceu */
  const px={abre:[540,565,196],rasga:[520,520,196],poste:[535,545,196],telha:[530,520,190],cai:[540,430,200],cheio:[540,560,236],escolha:[540,455,165],acesa:[600,450,150],anel:[540,560,250],toda:[540,400,215],vem:[700,560,190],raspa:[540,560,190],fim:[540,520,205]}[k];
  const zo=k=='rasga'?1+.1*e:1,d=60;sat(tela(px[0],px[1]-(k=='rasga'?40*e:0),d),pxr(px[2]*zo,d),.43+.02*Math.sin(t*.4),.13,dk_>.6?.16:.2);SAg.rotation.y=t*.12;if(cover){sat(tela(540,650,d),pxr(200,d),.43,.13,.3)}
  LD.set(.25,.25,.93).normalize();AMB.value=.25+.2*dk_;
  /* rede e Ze */
  const rp=caiu?1:.46+.22*ss(.2,2.3,t)+.2*ss(2.4,TT,t)+.12*ss(TT,TQ,t),yc=-.10*rp+.02*Math.sin(t*2.1),kk=caiu?ss(0,.38,t-TQ)*(1+.0):0;
  const AA=V(-1.42,1.92,-.28),BB=q.gan.clone().add(V(-.09,0,.02));rgU.rp.value=rp;rgU.ab.value=caiu?1:0;rede(AA,BB,yc+.06,kk,t);
  link(CO[0],AA,V(-1.5,2.0,-.3),.03);link(CO[1],BB,q.gan,.03);CO.forEach(o_=>o_.visible=true);
  if(s.h){sit=1;Z.position.set(-.04+.03*Math.sin(t*1.7),yc+.06,0);Z.rotation.z=-.05*rp+.025*Math.sin(t*1.7)-.05*ss(T0('poste'),TQ,t);if(is('poste','telha'))Z.position.y+=.015*Math.sin(t*31)}
  if(k=='cai'){sit=2;const v=cl((t-TQ)/.2);Z.position.y=mix(-.04,-.33,v*v)+(v>=1?.09*Math.exp(-(t-TQ-.2)*6)*Math.abs(Math.sin((t-TQ-.2)*12)):0);x=a<.75?E_.shock:E_.worry;p=a<.6?P.panic:P.shrug;lk=a<.7?[0,-.1]:[.7*Math.sin((a-.7)*5),.5]}
  else if(s.f){sit=2;Z.position.y=-.33}
  if(k=='abre')lk=[.1,.95];if(k=='rasga')lk=u<.45?[.1,.5]:[.9,-.6];if(k=='poste')lk=[.95,.7];if(k=='telha')lk=t<TT?[.8,.9]:[.9,-.6];if(k=='cheio')lk=[0,.8];if(k=='acesa')lk=[-.3,.1];if(k=='anel')lk=[.35,.95];if(k=='vem')lk=[-.8,.8];if(k=='toda')lk=[.25,.5];if(k=='fim'){lk=a<1.9?[.5*Math.sin(t*2.2),.3]:[0,.05];if(a>1.95)x=E_.happy}
  if(k=='escolha'&&a>1.35){lk=[0,.05]}
  GA.visible=t>TQ+.55&&!is('vem','raspa')&&!cover;GAc.rotation.z=0;bic.rotation.z=0;{const g=t-TQ-.75,h=k=='fim'?a-du+.95:g;if(h>0&&h<1){GAc.rotation.z=.55*Math.sin(h*3.14);bic.rotation.z=-.22*Math.sin(h*3.14);bic.position.y=-.02}}GA.position.y=1.07+.25*(1-ss(TQ+.55,TQ+.75,t))*-1;
  if(s.tr){TR.visible=true;TR.position.set(0,1.0,.74);TR.rotation.set(-.12,0,.05*Math.sin(t*2))}
  if(s.lp){LP.visible=true;LP.scale.setScalar(1.1);if(s.lp==1){LP.position.set(-.80,.86,.5)}else LP.position.set(-.98,0,.35);const fk=k=='acesa'?pop(a-.1):1;LPg.material.opacity=.4*cl(fk);FOG.color.set(0xffc060);FOG.distance=5;FOG.position.set(-.9,1.4,1.2);FOG.intensity=1.5*fk}
  if(is('vem','raspa')){DN.visible=true;const v=k=='vem'?e:u;let X,Y_,r;if(k=='vem'){X=mix(110,265,v);Y_=mix(470,560,v);r=mix(60,170,v*v)}else{const w=cl(v/.70),g=ss(.72,1,v);if(v<.71){X=mix(-330,1400,ss(.02,1,w));Y_=mix(640,470,Math.sin(w*3.14));r=mix(250,350,Math.sin(w*3.14))}else{X=mix(1380,800,g);Y_=mix(560,520,g);r=mix(230,430,g*g)}}const D_=k=='vem'?40:7.6+cam.position.z*.0;const dd=k=='vem'?40:cam.position.z+4.5;DN.position.copy(tela(X,Y_,dd));DN.scale.setScalar(pxr(r,dd));DN.rotation.set(.2,t*.9,.1);if(k=='raspa'){leg=.22;Z.position.y=-.1;Z.rotation.z=-.07*Math.sin(v*3.14);lk=v<.71?[mix(-.9,.9,v/.7),.8]:[.6,.8];PT.visible=true;for(let j=0;j<64;j++){const q=(h2(j,1)+t*1.5)%1;d3_.position.set(mix(-3,3,q),.3+2.6*h2(j,2),-1.5+2.6*h2(j,3));d3_.scale.set(.16,.008,.008);d3_.rotation.set(0,0,0);d3_.updateMatrix();PT.setMatrixAt(j,d3_.matrix);PT.setColorAt(j,new T.Color(0xe8f0ff))}PT.instanceMatrix.needsUpdate=true;PT.instanceColor.needsUpdate=true}}}
 else{TL.visible=true}
 if(sc=='breu'){N.rotation.set(0,0,0)}
 if(sc=='esp'){
  if(k=='luas'){const c0=V(0,2.35,0),r=1.32;sat(c0,r,.40,0,.25);SAg.rotation.y=t*.12;LF.visible=true;const zf=1.62,m=cam.position.z,sq=(m-zf)/m,n1=35*ss(T35-1.1,T35+.25,t),n2=ss(T70-.55,T70+.35,t);for(let j=0;j<79;j++){const o_=j-39,ab=Math.abs(o_),lim=17.5*n1/35+22*n2,vis=ab<=17?((o_+17)<n1?1:0):(ab<=lim?1:0);const R_=r/35*sq;d3_.position.set(o_*2*R_*.995,2.35+.13*sq,zf);d3_.scale.setScalar(vis?R_:.0001);d3_.rotation.set(0,-1.2,0);d3_.updateMatrix();LF.setMatrixAt(j,d3_.matrix)}LF.instanceMatrix.needsUpdate=true}
  if(k=='fases'){const an=mix(0,6.283,ss(.05,.97,u));LD.set(Math.sin(an),.12,Math.cos(an)).normalize();AMB.value=.05;sat(V(0,2.35,0),.82,.36,.12,.12);SAg.rotation.y=t*.2;anM.uniforms.br.value=.85;}
  if(k=='quebra'){sat(V(.75,5.2,-14),1.75,.42,.14,.3);EA.visible=AT.visible=true;const y=-.98;terra(0,y,0,1.35,2.4,.35);TB_(y,t);Z.scale.setScalar(.78);Z.position.set(0,y+1.31,.12);lk=[.5*Math.sin(t*3),-.7]}
  if(k=='limite'){const R0=.34,c0=V(-1.02,2.15,0);sat(c0,R0,.42,.0,.25);LI.visible=true;LI.position.copy(c0);LI.rotation.x=Math.PI/2+.42*1;LI.scale.setScalar(R0*1.22*1.0);const xe=c0.x+R0*6.38;terra(xe,2.15,0,.2,t*.5,.3);const x0=c0.x+R0*1.22;SG5.forEach((q,j)=>{const v0=x0+(xe-.24-x0)*j/5,v1=x0+(xe-.24-x0)*(j+1)/5;q.visible=a>.55+j*.17;link(q,V(v0+.015,1.6,.0),V(v1-.015,1.6,.0),.045)})}
  if(k=='dona'){const c0=V(.1,2.75,-6);sat(c0,1.15,.40,.12,.3);orb.visible=true;orb.position.set(.1,2.2,-3);orb.rotation.set(Math.PI/2+.32,0,0);orb.scale.set(2.6,2.6,1);terra(.72,1.45,.6,.52,t*.35,.3);DF.visible=true;const v=ss(.24,.42,u),pz=V(mix(-2.6,-.72,v),mix(1.9,1.5,v)+.03*Math.sin(t*3),.7);DN.visible=true;DN.position.copy(pz);DN.scale.setScalar(.46);DN.rotation.set(.1,.7+.1*Math.sin(t),0);DF.position.copy(pz);DF.scale.setScalar(.462);DF.rotation.set(0,.35+.08*Math.sin(t*2),.06*Math.sin(t*5)*v);const w=ss(.34,.44,u);PLA.visible=w>.01;PLA.position.set(pz.x+.05,mix(1.4,2.62,w),.55);PLA.scale.setScalar(.62);PLA.rotation.z=.07*Math.sin(t*6)*w}}
 if(sc=='anel'){sat(V(1.1,5.4,-26),4.2,.10,.12,.35);SAr.visible=false;const g=k=='gelo';for(let j=0;j<420;j++){const q=(h2(j,1)+t*.012*(1+h2(j,6)))%1,z=2.2-17*h2(j,2)**.8,w=(3.2+(2.2-z)*.55);let X=mix(-w,w,q),y=.55+1.1*(h2(j,3)-.5)*(1+(2-z)*.05)-.25*ss(-3,2,z);const r=.018+.17*h2(j,4)**5+.02*h2(j,5);if(z>-1.2&&Math.abs(X)<1.25&&y>.2)y-=.95;d3_.position.set(X,y,z);d3_.scale.setScalar(r*(z>.8?.45:1));d3_.rotation.set(j+t*.4*h2(j,7),j*2+t*.3,j);d3_.updateMatrix();IC.setMatrixAt(j,d3_.matrix)}IC.instanceMatrix.needsUpdate=true;
  BL.visible=CS.visible=g;if(g){BL.position.set(.62,2.35+.04*Math.sin(t),-2.6);BL.scale.set(1.0,.95,.9);BL.rotation.set(.3,t*.12,.2);CS.position.set(-.95,1.75+.03*Math.sin(t+1),-2.5);CS.scale.setScalar(.95);CS.rotation.set(0,.35,.05*Math.sin(t));Z.scale.setScalar(.62);Z.position.set(-.12,.42+.05*Math.sin(t*1.6),.5);Z.rotation.z=.12*Math.sin(t*1.2);lk=[.4,.7];leg=.12;duck.visible=true;duck.position.set(.82,.98+.03*Math.sin(t*2),.5);duck.rotation.set(0,-2.7,.12*Math.sin(t*1.4));duck.scale.setScalar(1.0)}
  else{Z.position.set(0,.05+.05*Math.sin(t*1.6),0);Z.rotation.z=.06*Math.sin(t*1.5);leg=.1;CP.visible=true;lk=a<1.1?[-.4,-.3]:[0,.05]}}
 SAr.visible=sc!='anel';
 const en=ss(0,.16,a);p=p.map((q,j)=>Array.isArray(q)?q.map((v,m)=>mix(P.idle[j][m],v,i==0||s.p=='trav'?1:.35+.65*en)):q);arms(p,t,is('telha','raspa','quebra'));
 if(CP.visible){const h=AR[0].h.position;CP.position.set(h.x-.0,h.y+.16,h.z+.12);CP.rotation.z=.05*Math.sin(t*3);CPi.forEach((q,j)=>{const v=cl((a-.15-j*.22)/.4),q0=V(-.10-.05*j,1.15+.2*j,.25),q1=V((j%2-.5)*.09,.08+.05*(j>>1),(j%2-.5)*.06);q.position.copy(q0.lerp(q1,v*v*(3-2*v))).add(V(0,.35*Math.sin(v*3.14),0));q.rotation.set(t+j,t*.7+j,0);if(v>=1)q.rotation.set(j,.5*j,.3)})}
 LK.forEach(q=>q.c.visible=q.j.visible=!!sit);
 if(Z.visible){const b_=Math.sin(t*2.4)*.012;body.scale.set(1-b_*.5,1+b_,1);HD.position.y=1.72+b_*1.5+(talkZ?env*.03:0);
  HD.rotation.set(-lk[1]*.2+(talkZ?Math.sin(t*6)*.025:0),lk[0]*.42+cam.position.x*.05+Math.sin(t*1.1)*.03,Math.sin(t*1.7)*.03);
  LG.forEach((l,j)=>{const w=Math.sin(t*(is('poste','telha')?13:2.2)+(l.s>0?0:3.14));let hip=V(l.s*.18,.55,.02),kn,ft;if(sit==1){hip=V(l.s*.19,.56,.12);kn=V(l.s*.25,.60,.60);ft=V(l.s*.25,.18,.68+.07*w)}else if(sit==2){hip=V(l.s*.19,.54,.12);kn=V(l.s*.33,.76,.50);ft=V(l.s*.30,.44,.80)}
   if(sit){l.b.position.copy(ft);l.b.rotation.x=sit==1?-.1:0;link(l.a,hip,kn,.145);link(LK[j].c,kn,ft.clone().add(V(0,.05,-.05)),.135);LK[j].j.position.copy(kn)}
   else{l.b.position.set(l.s*(.21+(leg>.2?.07:0)),.09+(leg&&sc=='anel'?.05*w:0)+(leg>.2?.10:0),.07);l.b.rotation.x=sc=='anel'?.25:0;link(l.a,hip,V(l.b.position.x,l.b.position.y+.06,l.b.position.z-.03),.145)}});
  const bl=(t*.37+.13)%1<.045||(t*.61+.4)%1<.03?.1:1;eyes.forEach(([g,q])=>{g.scale.y=x.e*(i==0&&a<.3?1:bl);g.scale.x=mix(1,x.e,.5);q.position.set(lk[0]*.045,cl(lk[1],-1,1)*.045,0)});brows.forEach((q,j)=>{const m=j?1:-1;q.position.y=.215+x.b+(talkZ?env*.012:0);q.rotation.z=Math.PI/2+m*x.r});
  mouth(x.w*(talkZ?1-env*.18:1),x.s,talkZ?.012+env*.12:x==E_.shock?.07:x==E_.happy?.05:0);cheek.forEach(q=>q.visible=false)}
 if(N.visible){nl.intensity=k=='breu'?.9:.4;N.position.y+=Math.sin(t*2.3)*.045;N.lookAt(mix(N.position.x,cam.position.x,.8),cam.position.y,cam.position.z);N.rotation.z+=Math.sin(t*1.9)*.07;nb.forEach((q,j)=>{const v=talkN?.02+env*.075*(.5+.5*Math.sin(t*31+j*1.7)):.012;q.scale.set(.02,v,.012)});const q=(t*.43)%1<.04?.15:1;ne.forEach(m=>m.scale.y=.045*q)}else nl.intensity=0;nl.position.set(0,0,.5);
 R.render(S,cam);o.drawImage(R.domElement,0,0,W,H);
 const vg=o.createRadialGradient(W/2,H*.45,H*.3,W/2,H*.5,H*.72);vg.addColorStop(0,'rgba(5,3,25,0)');vg.addColorStop(1,'rgba(5,3,25,.25)');o.fillStyle=vg;o.fillRect(0,0,W,H);
 if(cover){txt(cover[0],W/2,235,`900 ${cover[2]||140}px Poppins`,'#fff',30);txt(cover[1],W/2,395,`900 ${cover[3]||150}px Poppins`,'#ffd23d',32);return}
 if(t<3.4)qbox(t,t<.3?mix(.92,1,ss(0,.3,t)):1-ss(3.2,3.4,t)*.999);
 const sub=(s,y=400)=>txt(s,W/2,y,'800 50px Poppins','#fff',14),A_='#e0901a',B_='#3a2a9a';
 if(k=='telha')pill('MARÉ GIGANTE!',235,pop(a-.9),'#ff3d5a',72);
 if(k=='cheio')pill('SATURNO CHEIO',235,pop(a-.35),'#e0901a',72);
 if(k=='escolha')opc('LUZ ACESA','NO BREU',pop(t-pal('escolha','Você')),-1,A_,B_);if(k=='acesa')opc('LUZ ACESA','NO BREU',1,0,A_,B_);if(k=='breu')opc('LUZ ACESA','NO BREU',1,1,A_,B_);
 if(k=='luas'){if(t<T70-.6){big('35 LUAS',330,pop(t-T35),'#ffd23d',160)}else{big('+70 LUAS',330,pop(t-T70),'#ffd23d',160);if(t>T70+.1)sub('CONTANDO OS ANÉIS',420)}}
 if(k=='gelo')pill(a<2?'ANÉIS DE GELO':'DE GRÃO ATÉ CASA',235,pop(a<2?a-.3:a-2),a<2?'#2a8ad8':'#ff3d5a',70);
 if(k=='fases'){big(`${(2.8*ss(.05,.97,u)).toFixed(1).replace('.',',')} ${2.8*ss(.05,.97,u)<1.95?'DIA':'DIAS'}`,320,pop(a-.2),'#ffd23d',150);sub('PRA PASSAR TODAS AS FASES',405)}
 if(k=='limite'){big('5x',330,pop(a-1.0),'#ffd23d',190);if(a>1.1)sub('MAIS LONGE QUE O LIMITE',425);lab('LIMITE',-1.02,2.15,0,pop(a-.2),'#ff8a9a',-150);lab('TERRA',1.15,2.15,0,pop(a-.5),'#8ae0ff',-85)}
 if(k=='dona'){lab('DIONE',DN.position.x,DN.position.y,.7,pop(t-pal('dona','Dione')+.1),'#fff',185);lab('TERRA',.72,1.45,.6,pop(a-.4),'#8ae0ff',205)}
 if(k=='raspa')pill('SE OS CAMINHOS SE CRUZASSEM',235,pop(a-.15),'#5a4ad0',54);
 if(k=='fim'){const m=du-1.62;if(a>.3&&a<m)pill('SEGUE O ZÉ',235,pop(a-.3)*(1+.03*Math.sin(t*7)),'#ff3d5a',78);if(a>=m)opc('LUZ ACESA','NO BREU',pop(a-m),a>m+.35&&a<m+1.05?0:-1,A_,B_)}
 captions(i,t)};
function TB_(y,t){RCH.visible=true;RCH.position.set(0,y,0);RCH.scale.setScalar(1.35);RCH.rotation.set(.25,0,0)}
window.shots=st;draw(0);window.ready=true;
