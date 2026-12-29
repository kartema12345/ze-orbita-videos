/* V39: e se voce fosse dormir no espaco */
Object.assign(P,{
tira:[[-.68,.98,.12],[-.86,1.3,.34],[.66,1.0,.25],[.72,1.34,.56],0,0],
amar:[[-.62,.9,.3],[-.34,1.0,.66],[.62,.9,.3],[.3,1.06,.68],0,0],
voa:[[-.7,1.14,.0],[-1.0,1.36,.12],[.7,1.1,.05],[1.0,1.28,.2],0,0],
tapa:[[-.66,1.14,.24],[-.4,1.52,.66],[.7,1.05,.05],[.98,1.16,.2],0,0],
puxa:[[-.72,1.2,.0],[-1.02,1.52,-.08],[.7,1.05,.05],[.96,1.16,.25],0,0],
frio:[[-.56,.84,.3],[.1,.98,.6],[.56,.84,.3],[-.08,.88,.62],0,0],
aponta:[[-.62,.88,.2],[-.8,1.0,.42],[.66,.86,.2],[.84,.62,.5],0,1],
puxaS:[[-.56,.82,.3],[-.28,.98,.52],[.56,.82,.3],[.28,.98,.52],0,0],
sono:[[-.58,.84,.24],[-.2,.86,.56],[.58,.84,.24],[.2,.8,.58],0,0],
olho:[[-.62,.95,.3],[-.62,1.38,.46],[.62,.95,.3],[.62,1.38,.46],0,0],
dedo:[[-.62,.86,.2],[-.6,.9,.42],[.62,1.2,.12],[.62,1.6,.3],0,1],
voce:[[-.62,.88,.2],[-.8,1.0,.42],[.56,.92,.34],[.42,1.0,.72],0,2]});
/* pijama azul listrado, sem capacete nem mochila */
const pj=canv(256,256,g=>{g.fillStyle='#2f6fe0';g.fillRect(0,0,256,256);g.fillStyle='#e8f2ff';for(let i=0;i<4;i++)g.fillRect(i*64+22,0,13,256)});pj.repeat.set(3,1);
suit.color.set(0xffffff);suit.map=pj;suit.roughness=.85;navy.color.set(0x1d47a8);HG.visible=false;
body.children.slice(3).forEach(q=>q.visible=false);{const c=M(0xe8f2ff,.8);for(let i=0;i<2;i++)el(M(0xffd23d,.4),0,1.06-i*.12,.33+i*.026,.03,.03,.02,body);for(const s of[-1,1])el(c,s*.13,1.17,.27,.13,.045,.06,body).rotation.z=-s*.4}
{const nk=cy(skin,Z);nk.scale.set(.14,.22,.14);nk.position.y=1.24}
AR.forEach(A=>{for(const q of[A.h,A.f,A.ft,A.th])q.material=skin});LG.forEach(l=>{l.a.visible=l.b.visible=false});
/* touca de dormir */
const TO=new T.Group();HD.add(TO);{const m=M(0xffb400,.85),w=M(0xffffff,.95);const g=new T.Mesh(new T.SphereGeometry(1,40,20,0,6.2832,0,1.25),m);g.scale.set(.47,.46,.45);g.position.set(0,.08,.0);g.rotation.x=-.3;TO.add(g);const r=new T.Mesh(new T.TorusGeometry(.43,.065,12,48),w);r.position.set(0,.215,-.03);r.rotation.x=Math.PI/2-.3;r.scale.y=.97;TO.add(r);TO.userData.c=[0,1,2,3].map(i=>el(m,0,0,0,.24-.05*i,.2-.04*i,.2-.04*i,TO));TO.userData.p=el(w,0,0,0,.105,.105,.105,TO)}
/* saco de dormir laranja: torneado e acolchoado; fundo rasga */
const SM=new T.Group();Z.add(SM);
const sT=canv(512,512,g=>{g.fillStyle='#ff7a1c';g.fillRect(0,0,512,512);for(let i=0;i<7;i++){g.fillStyle='rgba(150,48,0,.55)';g.fillRect(0,i*73+30,512,7);g.fillStyle='rgba(255,210,150,.4)';g.fillRect(0,i*73+38,512,9)}});
const SB=(()=>{const pr=[[0,-.14],[.2,-.13],[.34,-.07],[.42,.04],[.46,.2],[.475,.36],[.485,.52],[.49,.68],[.485,.84],[.475,.93]],pts=new T.SplineCurve(pr.map(q=>new T.Vector2(...q))).getPoints(70).map((q,i)=>{const w=Math.abs(Math.sin((q.y+.14)/1.07*Math.PI*7));return new T.Vector2(Math.max(.0001,q.x*(.955+.055*w)),q.y)});const m=new T.MeshStandardMaterial({map:sT,roughness:.75,side:2,emissive:0x6a2000,emissiveIntensity:.18});const q=new T.Mesh(new T.LatheGeometry(pts,64),m);q.scale.z=.94;q.castShadow=q.receiveShadow=true;SM.add(q);
 const b=new T.Mesh(new T.TorusGeometry(.475,.05,12,60),M(0xffe0b0,.8));b.rotation.x=Math.PI/2;b.scale.y=.94;b.position.y=.93;b.castShadow=true;SM.add(b);
 rb(M(0xfff1d8,.5),.035,.86,.03,.01,0,.46,.455,SM);el(met,0,.86,.49,.035,.05,.02,SM);
 for(const s of[-1,1])rb(M(0x7a2a08,.7),.09,.12,.1,.02,s*.47,.8,0,SM);return q})();
/* rasgo e pe */
const RSG=new T.Group();SM.add(RSG);RSG.position.set(.24,.0,.33);{const n=22,a=[],ix=[];a.push(0,0,.05);for(let i=0;i<n;i++){const t=i/n*6.2832,r=(i%2?.17:.27)*(1+.2*h2(i,3));a.push(Math.cos(t)*r*1.05,Math.sin(t)*r*.8,.02-.12*r)}for(let i=0;i<n;i++)ix.push(0,i+1,(i+1)%n+1);const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(a),3));g.setIndex(ix);g.computeVertexNormals();const q=new T.Mesh(g,M(0x4a1604,.95,{side:2}));RSG.add(q);const f=M(0xfff6e6,1);for(let i=0;i<11;i++){const t=i/11*6.2832+.2,r=.21+.05*h2(i,8);el(f,Math.cos(t)*r*1.05,Math.sin(t)*r*.8,.035,.055,.05,.045,RSG)}}
const PE=new T.Group();SM.add(PE);PE.position.set(.24,.0,.26);{const l=cy(suit,PE);link(l,V(0,0,-.05),V(0,0,.3),.125);const c=cy(M(0xe8f2ff,.8),PE);link(c,V(0,0,.26),V(0,0,.33),.14);const f=new T.Group();f.position.set(0,.02,.38);PE.add(f);PE.userData.f=f;el(skin,0,.1,.02,.125,.22,.1,f);el(skin,0,-.05,.0,.105,.1,.1,f);[[-.095,.3,.055],[-.035,.33,.042],[.015,.325,.038],[.06,.305,.034],[.1,.27,.03]].forEach(([x,y,r],i)=>{const d=el(skin,x,y,.02,r,r*1.15,r,f);d.userData.i=i})}
/* flocos do forro */
const GO=new T.InstancedMesh(new T.SphereGeometry(1,12,9),M(0xffffff,.95,{emissive:0x8a90b0,emissiveIntensity:.35}),60);GO.frustumCulled=false;S.add(GO);
/* cabine lilas: parede acolchoada, janela com cortina, armario e saida de ar */
const WZ=-.82,Ca=mk('cab');
{const l=[],cs=[0xe2d6ff,0xf4eeff,0xd2c2fa,0xeae0ff];for(let i=0;i<7;i++)for(let j=0;j<9;j++){const x=-1.95+i*.65,y=-.95+j*.65;if(Math.hypot(x+.65,y-2.3)<.3)continue;l.push([x,y,WZ-.09,.625,.625,.18,0,0,0,cs[(i*2+j*3)%4]])}inst(new RB(1,1,1,4,.12),M(0xffffff,.75),l,Ca);
 const bk=new T.Mesh(new T.PlaneGeometry(7,8),M(0xa892e0,.9));bk.position.set(0,1.5,WZ-.17);Ca.add(bk)}
const WX=-.65,WY=2.3,WR=.4,jm=canv(512,512,g=>{g.fillStyle='#fff';g.fillRect(0,0,512,512)});
const JN=new T.Mesh(new T.CircleGeometry(WR,56),new T.ShaderMaterial({toneMapped:false,uniforms:{d:{value:0},s:{value:0},t:{value:0}},vertexShader:'varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec2 u;uniform float d,s,t;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){vec3 c=vec3(.01,.012,.05);vec2 g=u*16.,i=floor(g);if(h(i)>.86){vec2 o=fract(g)-.5;c+=exp(-dot(o,o)*40.)*(1.-d*.9);}vec2 e=u-vec2(.1,-2.55);float r=length(e);float k=smoothstep(2.32,2.29,r);vec2 q=vec2(atan(e.x,e.y)*7.+t*.35,r*5.);float n=ns(q*1.3)*.6+ns(q*3.)*.4;vec3 day=mix(vec3(.08,.36,.85),vec3(.95,.98,1.),smoothstep(.5,.7,n));vec3 nt=vec3(.012,.02,.07)+vec3(1.,.7,.3)*step(.93,h(floor(q*9.)))*step(.5,n)*.5;c=mix(c,mix(nt,day,d),k);c+=vec3(.3,.65,1.)*exp(-pow((r-2.31)/.05,2.))*mix(.16,.9,d);
vec2 sp=vec2(.12,mix(-.6,.34,s));float sd=length(u-sp);c+=vec3(1.,.9,.62)*(smoothstep(.17,.13,sd)*2.+.32*exp(-sd*3.2))*smoothstep(0.,.25,s);gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`}));JN.position.set(WX,WY,WZ+.03);Ca.add(JN);
{const m=M(0xff8a3a,.4),t=new T.Mesh(new T.TorusGeometry(WR+.03,.075,16,60),m);t.position.set(WX,WY,WZ+.05);t.castShadow=true;Ca.add(t);for(let i=0;i<10;i++){const a=i*.6283;el(met,WX+Math.cos(a)*(WR+.03),WY+Math.sin(a)*(WR+.03),WZ+.125,.022,.022,.014,Ca)}}
const RAI=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false,color:0xffd98a,map:canv(128,256,g=>{const a=g.createLinearGradient(0,0,0,256);a.addColorStop(0,'rgba(255,255,255,.75)');a.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=a;g.beginPath();g.moveTo(44,0);g.lineTo(84,0);g.lineTo(128,256);g.lineTo(0,256);g.fill()})}));RAI.scale.set(1.5,2.5,1);RAI.position.set(.02,1.38,-.45);RAI.rotation.z=.62;Ca.add(RAI);const SOL=glow(0xffe0a0,1.5,Ca,WX+.04,WY+.13,WZ+.14,.8);
/* cortina: varao, pano de cima que fica e pano de baixo que rasga */
link(cy(met,Ca),V(WX-.62,WY+.56,WZ+.16),V(WX+.62,WY+.56,WZ+.16),.025);for(const s of[-1,1])el(M(0xffd23d,.4),WX+s*.62,WY+.56,WZ+.16,.05,.05,.05,Ca);
const cT=canv(256,256,g=>{g.fillStyle='#19b8a6';g.fillRect(0,0,256,256);g.fillStyle='#fff3c8';for(let i=0;i<16;i++){const x=(i%4)*64+32*((i/4|0)%2)+16,y=(i/4|0)*64+32;g.beginPath();for(let k=0;k<10;k++){const a=k*.6283-1.57,r=k%2?6:15;g[k?'lineTo':'moveTo'](x+Math.cos(a)*r,y+Math.sin(a)*r)}g.fill()}});
const cM=new T.MeshStandardMaterial({map:cT,side:2,roughness:.9,emissive:0x0a4a44,emissiveIntensity:.35}),CX=26,CY=16;
const pano=()=>{const g=new T.PlaneGeometry(1,1,CX,CY),q=new T.Mesh(g,cM);q.frustumCulled=false;q.castShadow=true;S.add(q);return q},CU=pano(),CL=pano();
const jag=u=>.055*Math.sin(u*23)+.05*Math.sin(u*41+1)+.03*Math.sin(u*77);
/* f(u,v): u 0..1 ao longo do varao, v 0 em cima, 1 embaixo */
const setP=(q,f)=>{const p=q.geometry.attributes.position;let c=0;for(let j=0;j<=CY;j++)for(let i=0;i<=CX;i++){const r=f(i/CX,j/CY);p.setXYZ(c++,r.x,r.y,r.z)}p.needsUpdate=true;q.geometry.computeVertexNormals()};
/* armario com puxador */
const AX=1.02,AY=.52;{rb(M(0x8a6cf0,.5),.62,.66,.34,.06,AX+.12,AY-.02,WZ+.12,Ca);rb(M(0xa68cff,.5),.5,.54,.04,.04,AX+.12,AY-.02,WZ+.3,Ca);plate('MEIAS','#ffd23d',.36,Ca,AX+.12,AY+.12,WZ+.326,300,110,70,'#3a2480')}
const PUX=new T.Mesh(new T.TorusGeometry(.085,.026,10,24,Math.PI),met);PUX.position.set(AX-.12,AY-.1,WZ+.34);PUX.rotation.z=Math.PI/2;Ca.add(PUX);
/* saida de ar */
const VX=.92,VY=2.16;{rb(M(0xffffff,.4),.5,.5,.12,.05,VX,VY,WZ+.05,Ca);for(let i=0;i<5;i++)rb(M(0x5a48a8,.6),.38,.035,.06,.01,VX,VY-.16+i*.08,WZ+.11,Ca)}
const FT=[0,1,2].map(i=>{const q=new T.Mesh(new T.BufferGeometry(),M([0xff4a7a,0xffd23d,0x19b8a6][i],.7));q.castShadow=true;q.frustumCulled=false;S.add(q);return q});
/* tiras: t[0] arrebentada (na mao), t[1] ainda presa na parede; ganchos */
const tiM=new T.MeshStandardMaterial({color:0x5a2ad0,roughness:.6}),TI=[0,1,2,3].map(()=>{const q=new T.Mesh(new T.BufferGeometry(),tiM);q.castShadow=true;q.frustumCulled=false;S.add(q);return q});
const tira=(q,ps,r=.034)=>{q.geometry.dispose();q.geometry=new T.TubeGeometry(new T.CatmullRomCurve3(ps),36,r,8);q.visible=true};
const FI=[0,1,2,3].map(()=>[-1,0,1].map(()=>cy(tiM,S)));const desf=(i,p,d,s=1)=>FI[i].forEach((q,j)=>{q.visible=true;link(q,p,p.clone().addScaledVector(d,.09*s).add(V((j-1)*.05*Math.abs(d.y)+.0001,(j-1)*.05*Math.abs(d.x),(j-1)*.02)),.013)});
const G0=V(.98,2.62,WZ+.1),G1=V(1.02,1.12,WZ+.1);for(const g of[G0,G1]){rb(met,.16,.16,.08,.03,g.x,g.y,g.z-.02,Ca);const a=new T.Mesh(new T.TorusGeometry(.06,.02,8,20),met);a.position.copy(g).add(V(0,-.05,.05));Ca.add(a)}
const PRE=[-1,1].map(s=>{const g=new T.Group();S.add(g);rb(M(0x19c49a,.4),.14,.2,.16,.04,0,0,0,g);rb(whi,.05,.12,.17,.02,0,0,0,g);return g});
/* olho gigante e raios */
const OL=new T.Group();S.add(OL);{el(M(0xffffff,.25),0,0,0,1,1,1,OL);const t=canv(256,256,g=>{const a=g.createRadialGradient(128,128,20,128,128,128);a.addColorStop(0,'#3a1c08');a.addColorStop(.5,'#a8622a');a.addColorStop(.92,'#6a3812');a.addColorStop(1,'#2a1406');g.fillStyle=a;g.fillRect(0,0,256,256);g.strokeStyle='rgba(255,210,140,.35)';g.lineWidth=3;for(let i=0;i<40;i++){const b=i*.157;g.beginPath();g.moveTo(128+Math.cos(b)*50,128+Math.sin(b)*50);g.lineTo(128+Math.cos(b)*118,128+Math.sin(b)*118);g.stroke()}g.fillStyle='#080404';g.beginPath();g.arc(128,128,50,0,7);g.fill()});const c=new T.Mesh(new T.SphereGeometry(1.012,40,20,0,6.2832,0,.47),new T.MeshStandardMaterial({map:null,color:0x8a4a1c,roughness:.12}));c.rotation.x=Math.PI/2;OL.add(c);const i=new T.Mesh(new T.CircleGeometry(.45,48),new T.MeshBasicMaterial({map:t,toneMapped:false}));i.position.z=1.018;OL.add(i);el(hi,.17,.2,1.02,.09,.09,.03,OL)}
const PAL=[0,1].map(i=>{const q=new T.Mesh(new T.SphereGeometry(1.07,48,24,0,6.2832,0,Math.PI/2),new T.MeshStandardMaterial({color:0xc17a49,roughness:.6,side:2}));q.castShadow=true;OL.add(q);return q});
{const b=new T.Mesh(new T.CapsuleGeometry(.11,1.1,8,16),hair);b.rotation.z=Math.PI/2+.12;b.position.set(0,1.3,.55);OL.add(b);for(let i=0;i<7;i++){const an=-.9+i*.3;link(cy(hair,PAL[0]),V(Math.sin(an)*1.06,.0,Math.cos(an)*1.06),V(Math.sin(an)*1.3,.16,Math.cos(an)*1.3),.03)}}
const RC=[...Array(6)].map(()=>{const g=new T.Group();S.add(g);const c=new T.Mesh(new T.CylinderGeometry(.03,.002,1,10),bas(0x8af4ff,{transparent:true,opacity:.9}));c.position.y=-.5;g.add(c);glow(0x8af4ff,.42,g,0,0,0,1);el(bas(0xffffff),0,0,0,.05,.05,.05,g);return g});
const FAI=glow(0xffffff,.6,S,0,0,0,1);
/* astronauta de mascara e Lua */
const Es=sala('est',[0x2c4a8a,0x3a5ca8,0x26407a,0x4a70c0],0x101c40);jan(Es,1.35,1.75,-3.95,.6,M(0xffb03a,.4));
const B1=boneco(0xe8623a,0x3a2014,0xd8a07a);const MK=rb(M(0x5a2ad0,.8),.44,.15,.08,.05,0,1.2,.245,B1);const SK=new T.Group();B1.add(SK);{const m=M(0x3ac48a,.8);el(m,0,.28,0,.36,.56,.28,SK);const r=new T.Mesh(new T.TorusGeometry(.3,.04,8,30),M(0xe8fff4,.8));r.rotation.x=Math.PI/2;r.position.y=.66;r.scale.y=.8;SK.add(r)}
const luT=ptex((x,y,z)=>{let v=fb(x*2+3,y*2+5,z*2+1);let k=v<.47?118:176;k+=(fb(x*9,y*9,z*9)-.5)*70;for(let i=0;i<34;i++){const a=h2(i,1)*6.283,b=Math.acos(2*h2(i,2)-1),d=Math.hypot(x-Math.sin(b)*Math.cos(a),y-Math.cos(b),z-Math.sin(b)*Math.sin(a)),r=.05+.13*h2(i,3);if(d<r)k+=d>r*.8?34:-24}return[k,k,k*1.03]});
const LUA=pl(luT,S);
const AP=new T.Group();S.add(AP);{const c=new T.Mesh(new T.ConeGeometry(.42,.6,32,1,false),M(0xdfe6f2,.3,{metalness:.4}));c.position.y=.62;c.castShadow=true;AP.add(c);const b=cy(whi,AP);b.scale.set(.42,.9,.42);b.position.y=-.14;for(const y of[.28,-.56]){const r=cy(dk,AP);r.scale.set(.43,.05,.43);r.position.y=y}const n=new T.Mesh(new T.CylinderGeometry(.13,.3,.42,24,1,true),M(0x6a7088,.4,{side:2,metalness:.4}));n.position.y=-.8;AP.add(n);el(bas(0xffe9a0),0,.55,.21,.09,.1,.05,AP)}
mk('ceu');const Do=mk('dois');
const st=L.map((l,i)=>i?l.t-.12:0);st.push(D.frames/D.fps);const at=k=>st[L.findIndex(l=>l.k==k)],END=st.at(-1);
/* linha do tempo unica: nada volta limpo */
const TS=at('gira')+.12,TSOL=at('gira')+1.2,TG=at('sol')+1.25,TR=at('rasga')+1.0,TE=at('pe')+.55,TN=at('noite')+.95,TPR=at('vento')+1.0,TF=at('fim')+.6;
const KP=[[0,.0,1.12,.42],[1.4,-.03,1.16,.56],[TS,-.06,1.22,.78],[TS+.95,.0,1.84,3.1],[at('sol')+.15,.1,1.4,6.0],[at('sol')+.9,.12,1.4,6.62],[TG+.1,.13,1.4,6.72],[TR,.17,1.42,6.55],[at('pe')+.1,.14,1.46,6.7],[TE,.08,1.5,6.98],[TE+.5,.0,1.52,7.06],[at('escolha')+1.5,-.02,1.52,6.98],[at('coberto')+.4,-.02,1.5,6.93],[at('porque'),-.02,1.5,6.86],[at('cafe'),.04,1.52,6.6],[at('vento')+.2,.03,1.48,6.5],[TPR+.6,.0,1.4,6.1],[TPR+2,.0,1.38,6.02],[TF,.0,1.38,6.02],[TF+.9,-.02,1.46,5.7],[TF+2,.0,1.5,5.55],[END,.05,1.52,5.72]];
const kf=t=>{let i=0;while(i<KP.length-2&&t>=KP[i+1][0])i++;const a=KP[Math.max(0,i-1)],b=KP[i],c=KP[i+1],d=KP[Math.min(KP.length-1,i+2)],h=c[0]-b[0],u=cl((t-b[0])/h),r=[];for(let j=1;j<4;j++){const s=(c[j]-b[j])/h,s0=i?(b[j]-a[j])/(b[0]-a[0]):s,s1=d!==c?(d[j]-c[j])/(d[0]-c[0]):s;const m=(p,q)=>p*q<=0?0:2*p*q/(p+q);const m0=(i?m(s0,s):0)*h,m1=(d!==c?m(s,s1):0)*h,u2=u*u,u3=u2*u;r.push((2*u3-3*u2+1)*b[j]+(u3-2*u2+u)*m0+(-2*u3+3*u2)*c[j]+(u3-u2)*m1)}return r};
const DEF={
abre:{s:'cab',c:[7.0,.02,.12],d:[6.6,.02,.14],p:'tira',x:'shock'},
amarra:{s:'cab',c:[7.2,.05,.2],d:[7.0,.02,.2],p:'amar',x:'worry',N:[.4,2.46,.35,.6]},
gira:{s:'cab',c:[7.2,.0,.1],d:[7.4,.0,.1],p:'voa',x:'shock'},
sol:{s:'cab',c:[7.1,-.05,.05],d:[6.7,-.08,.1],p:'tapa',x:'worry'},
rasga:{s:'cab',c:[6.5,-.1,.1],d:[6.3,-.1,.1],p:'puxa',x:'worry'},
pe:{s:'cab',c:[7.2,.04,-.02],d:[7.1,.04,.02],p:'voa',x:'shock'},
escolha:{s:'cab',c:[7.2,.04,.1],d:[7.0,.04,.12],p:'frio',x:'worry'},
coberto:{s:'cab',c:[6.9,.04,.12],d:[6.7,.04,.12],p:'puxaS',x:'smug'},
fora:{s:'cab',c:[7.1,.04,.1],d:[6.9,.04,.1],p:'sono',x:'flat',N:[.78,2.05,.45,.68]},
porque:{s:'cab',c:[6.8,-.04,.04],d:[6.4,-.06,.08],p:'voa',x:'worry'},
volta:{s:'ceu',c:[0,2.0,9.6,0,1.5,0],d:[0,1.8,9.2,0,1.5,0],N:[-.92,2.86,.6,.62]},
cinco:{s:'ceu',c:[0,1.8,9.0,0,1.5,0],d:[0,1.7,8.8,0,1.5,0]},
cafe:{s:'cab',c:[6.4,.02,.1],d:[5.9,.0,.18],p:'sono',x:'worry'},
vento:{s:'cab',c:[7.0,.08,.08],d:[6.5,.1,.14],p:'sono',x:'happy',N:[-.74,1.02,.5,.6]},
noite:{s:'cab',c:[6.9,.05,.16],d:[6.6,.04,.34],p:'sono',x:'happy'},
risco:{s:'cab',c:[6.1,.05,.42],d:[5.7,.05,.5],p:'sono',x:'sleep'},
raios:{s:'dois',c:[0,1.5,7.6,0,1.45,0],d:[.3,1.5,7.1,0,1.45,0],N:[-.86,2.5,.2,.6]},
susto:{s:'cab',c:[5.8,.04,.34],d:[5.3,.04,.4],p:'olho',x:'shock'},
conta:{s:'est',c:[-.2,1.75,7.2,0,1.5,0],d:[.1,1.7,6.7,0,1.5,0],N:[-.82,2.3,.1,.62]},
lua:{s:'ceu',c:[.2,1.6,8.4,0,1.5,0],d:[-.2,1.6,7.9,0,1.5,0]},
fim:{s:'cab',c:[6.6,.04,.08],d:[6.3,.02,.06],p:'dedo',x:'shock',N:[-.74,1.12,.5,.6]}};
const SH=L.map(l=>({k:l.k,...DEF[l.k]}));
/* risquinhos vistos de olho fechado */
const FLS=[[at('noite')+1.75,.62,.3,.6],[at('risco')+.45,.3,.42,.5],[at('risco')+1.35,.68,.6,-.4],[at('risco')+2.4,.42,.55,.9],[at('fim')+.05,.6,.4,.5]];
window.draw=(f,cover)=>{const t=f/D.fps;let i=0;while(i<SH.length-1&&t>=st[i+1])i++;const s=SH[i],a=t-st[i],du=st[i+1]-st[i];
 const u=cl(a/du),k=s.k,sc=s.s,env=(D.env[f]||0)*.6+(D.env[f+1]||0)*.4,e=u*(1.6-.6*u),is=(...l)=>l.includes(k),cz=sc=='cab';
 for(const n in sets)sets[n].visible=n==sc||(n=='bon'&&k=='conta');const wz=L[i].w!='n',on=t>=L[i].t-.03&&t<L[i].t+L[i].d,talkZ=wz&&on,talkN=!wz&&on;
 for(const q of[...FL_,...FM,duck,EA,AT,PT,IS,LAN,GO,CU,CL,...FT,...TI,...FI.flat(),...PRE,OL,...RC,FAI,B1,LUA,AP])q.visible=false;FOG.intensity=0;scf.visible=false;HG.visible=false;lamp.intensity=0;
 const[bx,by,bz]=kf(t),C=V(bx+.02*Math.sin(t*1.3),by+.03*Math.sin(t*1.7),.12);const dk_=ss(TN-.7,TN+.5,t),day=1-dk_,sol=ss(TSOL,TSOL+1.1,t);
 Z.visible=!!s.p;N.visible=!!s.N&&!cover;Z.scale.setScalar(1);let x=E_[s.x||'flat'],p=P[s.p||'idle'],shk=0,lk=[0,.05];
 const wv=(j,dx,dy,dz=0)=>{p=p.map((v,m)=>m==j?[v[0]+dx,v[1]+dy,v[2]+dz]:v)};
 const cp=s.c.map((v,j)=>mix(v,s.d[j],e));let po,lo;
 if(cz){let[ds,dx,dy]=cp;if(cover){ds=7.4;dx=0;dy=.42}if(i&&!is('gira','rasga'))ds*=1-.03*Math.exp(-a*7);lo=V(dx,1.42+dy,0);if(is('risco','susto'))lo.x+=.06;po=lo.clone().add(V(.1*Math.sin(t*.5),.12,ds))}
 else{po=V(cp[0],cp[1],cp[2]);lo=V(cp[3],cp[4],cp[5]);po.lerp(lo,.06*Math.exp(-a*7))}
 if(N.visible){N.position.set(...s.N.slice(0,3));N.scale.setScalar(s.N[3])}
 if(k=='abre'){const w=.05*Math.sin(t*11);wv(3,w,w*.6);wv(1,-.04*Math.sin(t*8),.05*Math.sin(t*9));lk=t<1.3?[.7,.35]:[.1,-.2];shk=.004}
 if(k=='amarra'){const w=.07*Math.sin(a*8);wv(3,w,w*.5);wv(1,-w*.6,w*.4);lk=a<1.3?[.4,-.5]:[.7,.5];shk=.004}
 if(k=='gira'){const w=.12*Math.sin(t*10);wv(1,0,w);wv(3,0,-w);lk=[.5*Math.sin(t*6),.3];shk=a>.1&&a<.35?.02:0}
 if(k=='sol'){lk=a<.4?[0,.3]:[.35,-.3];if(a<.35)p=P.voa}
 if(k=='rasga'){lk=t<TR?[-.8,.5]:[-.6,.1];x=t<TR?E_.angry:E_.shock;const g=t<TR?.05*Math.sin(t*20)*ss(TR-.7,TR,t):0;wv(1,g,g*.6);shk=t>TR&&t<TR+.2?.014:0}
 if(k=='pe'){lk=t<TE?[.3,-.6]:[.45,-.85];const w=.08*Math.sin(t*12);wv(1,0,w);wv(3,0,-w);shk=t>TE&&t<TE+.25?.018:0}
 if(k=='escolha'){lk=a<1.0?[.4,-.8]:[0,.05];const w=.02*Math.sin(t*38);wv(1,w,0);wv(3,-w,0);if(a<1.1)shk=.005}
 if(k=='coberto'){lk=[0,.05];const w=.06*ss(0,.4,a);wv(1,0,w);wv(3,0,w)}if(k=='fora')lk=[.75,.3];
 if(k=='porque'){lk=[-.6*ss(.1,.5,a),.35]}if(k=='cafe'){lk=[0,-.15+.12*Math.sin(t*2)]}
 if(k=='vento'){lk=a<1.6?[-.5,.1]:[.45,.35];x=a<1.4?E_.flat:E_.happy}
 if(k=='noite'){lk=a<.9?[.3,.3]:[0,-.1];if(t>TN+.25)x=E_.sleep}
 if(k=='risco'){lk=[.1*Math.sin(t*1.4),-.05]}if(k=='susto'){lk=[.25*Math.sin(t*4),.3*Math.sin(t*3)];const w=.02*Math.sin(t*14);wv(1,w,w);wv(3,-w,w)}
 if(k=='fim'){const f0=du-1.55;if(a<.55)x=E_.sleep;else x=a<1.3?E_.shock:E_.happy;lk=a<1.1?[.2,.5]:[0,.05];if(a>f0)p=P.voce}
 if(cover)lk=[.5,.2];
 const cl_=x==E_.sleep;
 Z.rotation.set(0,cz?.10*Math.sin(t*.8):0,bz);Z.position.copy(C).sub(V(0,.98,0).applyEuler(Z.rotation));
 /* bracos: mistura com a pose da cena anterior antes de prender qualquer objeto */
 const en=ss(0,.22,a),pp=i&&SH[i-1].p&&SH[i-1].s==sc?P[SH[i-1].p]:null;if(pp&&en<1)p=p.map((q,j)=>Array.isArray(q)?q.map((v,m)=>mix(pp[j][m],v,en)):q);
 if(k=='fim'){const f0=du-1.55,g=ss(f0-.1,f0+.12,a);p=P.dedo.map((q,j)=>Array.isArray(q)?q.map((v,m)=>mix(mix(P.sono[j][m],v,ss(.5,.75,a)),P.voce[j][m],g)):(g>.6?P.voce[j]:a>.65?q:0))}
 if(k=='sol'){const g=ss(.3,.6,a);p=P.tapa.map((q,j)=>Array.isArray(q)?q.map((v,m)=>mix(P.voa[j][m],v,g)):q)}
 if(Z.visible){arms(p,t,shk>.015);
 const b_=Math.sin(t*(cl_?1.6:2.4))*.014;body.scale.set(1-b_*.5,1+b_,1);HD.position.y=1.72+b_*1.5+(talkZ?env*.03:0);
 HD.rotation.set(-lk[1]*.2+(talkZ?Math.sin(t*6)*.025:0),lk[0]*.42+Math.sin(t*1.1)*.03,Math.sin(t*1.7)*.03);
 const bl=(t*.37+.13)%1<.045||(t*.61+.4)%1<.03?.1:1;eyes.forEach(([g,q])=>{g.scale.y=cl_?.09:x.e*(i==0&&a<.3?1:bl);g.scale.x=mix(1,x.e,.5);q.position.set(lk[0]*.045,cl(lk[1],-1,1)*.045,0)});brows.forEach((q,j)=>{const m=j?1:-1;q.position.y=.215+x.b+(talkZ?env*.012:0);q.rotation.z=Math.PI/2+m*x.r});
 mouth(x.w*(talkZ?1-env*.18:1),x.s,talkZ?.012+env*.12:x==E_.shock?.07:x==E_.happy?.05:0);cheek.forEach(q=>q.visible=false);
 /* touca balanca com o giro */
 const[,,b0]=kf(Math.max(0,t-.12)),wb=cl((bz-b0)*1.3,-1,1)+.12*Math.sin(t*1.9);let q0=V(0,.4,-.1);TO.userData.c.forEach((q,j)=>{const an=.35+j*.42-wb*(j+1)*.35;q.position.copy(q0);q0=q0.clone().add(V(Math.sin(an)*.155,Math.cos(an)*.155,-.02))});TO.userData.p.position.copy(q0);
 /* rasgo e pe pelo tempo total */
 const g=ss(TE,TE+.16,t);RSG.visible=PE.visible=t>TE;RSG.scale.setScalar(.2+.8*g+.0001);PE.scale.set(1,1,.05+.95*ss(TE+.04,TE+.3,t));const fr=ss(TE+.2,TE+.5,t);PE.userData.f.rotation.set(.12*Math.sin(t*5)*fr,0,.22*Math.sin(t*3.3)*fr);PE.userData.f.children.forEach(q=>{if(q.userData.i!==undefined)q.position.y=[.3,.33,.325,.305,.27][q.userData.i]+.014*Math.sin(t*9+q.userData.i)*fr})}
 Z.updateMatrixWorld(true);const W_=(x_,y_,z_)=>Z.localToWorld(V(x_,y_,z_)),HA=j=>Z.localToWorld(V(...p[j]));
 if(cz){
  JN.material.uniforms.d.value=day*sol;JN.material.uniforms.s.value=sol*day;JN.material.uniforms.t.value=t;RAI.material.opacity=.42*sol*day;RAI.visible=sol*day>.01;SOL.material.opacity=.75*sol*day;
  /* tira 1: arrebentada, na mao direita ate a cena do giro; depois boia presa no saco */
  const A0=W_(.47,.86,.02);{const h=HA(3).add(V(0,0,.13)),fr=A0.clone().add(V(.34+.05*Math.sin(t*2.1),.2+.06*Math.sin(t*1.7),.12)),g=ss(TS-.1,TS+.35,t),pE=h.lerp(fr,g),md=A0.clone().lerp(pE,.5).add(V(.12,-.12+.05*Math.sin(t*3),.12)),dr=V(.35+.1*Math.sin(t*6),.9,.1).normalize(),tp=pE.clone().addScaledVector(dr,.2);tira(TI[0],[A0,md,pE,tp]);desf(0,tp,dr)}
  /* resto da tira 1 no gancho de cima */
  {const w=.1*Math.sin(t*2.3),q=G0.clone().add(V(-.02,-.08,.08)),tp=q.clone().add(V(-.12+w,-.2,.1));tira(TI[2],[q,q.clone().add(V(-.02,-.1,.07)),tp]);desf(1,tp,V(-.4+w,-.9,.1).normalize())}
  /* tira 2: esticada na parede; arrebenta em TS */
  {const B0=W_(.47,.3,.05),q=G1.clone().add(V(-.02,-.06,.08));if(t<TS){const md=B0.clone().lerp(q,.5).add(V(0,-.04+.015*Math.sin(t*30)*ss(1,TS,t),.03));tira(TI[1],[B0,md,q])}else{const v=ss(TS,TS+.25,t),w=.12*Math.sin(t*2.7+1),tp=q.clone().add(V(-.16+w,-.17+.1*Math.sin(t*2),.13));tira(TI[1],[q,q.clone().add(V(-.05,-.08,.08)),tp]);desf(2,tp,V(-.7,-.6+w,.2).normalize());const o_=W_(.62+.03*Math.sin(t*3),.22,.12),o2=W_(.76,.32+.05*Math.sin(t*2.4),.2);tira(TI[3],[B0,o_,o2]);desf(3,o2,V(Math.cos(bz),Math.sin(bz),.2).normalize())}}
  /* cortina: aberta e franzida a esquerda; puxada; o pano de baixo rasga e boia ate o canto */
  const X0=WX-.56,op=mix(.26,.9,ss(TG-.15,TR-.1,t)),yT=WY+.54,LEN=.98,CUT=.46,zc=WZ+.17;
  const base=(U_,v)=>V(X0+U_*op,yT-v*LEN,zc+.045*Math.sin(U_*26)*(1.25-op)+.012*Math.sin(t*2+U_*9)*v);
  const pull=ss(TG-.15,TG+.1,t)*(t<TR?1:0),H=HA(1).add(V(0,.02,.1));
  CU.visible=CL.visible=true;const fl=ss(TR,TR+.5,t);
  const torn=t>TR,strain=ss(TG,TR,t);
  const defo=(U_,v)=>{const q=base(U_,v),w=Math.pow(cl(v),1.6)*Math.pow(1-Math.abs(U_-.35),2);return q.lerp(H,pull*w*.92)};
  setP(CU,(U_,v)=>{const v2=v*(CUT+jag(U_));const q=torn?base(U_,v2):defo(U_,v2);if(torn)q.z+=.05*v*Math.sin(t*5+U_*8)*(1.6-fl);return q});
  if(!torn)setP(CL,(U_,v)=>{const y0=CUT+jag(U_);return defo(U_,y0+v*(1-y0))});
  else{const hp=ss(TR+.55,TR+1.7,t),h0=H.clone(),dst=V(-.93+.03*Math.sin(t*.9),.66+.04*Math.sin(t*1.1),-.25),c=h0.lerp(dst,hp),rz=mix(-.2,.55,hp)+.12*Math.sin(t*1.2),wv_=t*2.2;setP(CL,(U_,v)=>{const y0=jag(U_),X=(U_-.35)*mix(.8,.62,hp),Y=.06-y0*.8*(1-v)-v*.46;return V(X*Math.cos(rz)-Y*Math.sin(rz),X*Math.sin(rz)+Y*Math.cos(rz),.05*Math.sin(X*11+wv_)+.04*Math.sin(Y*9-wv_)).add(c)})}
  /* fitas na saida de ar */
  FT.forEach((q,j)=>{const g=1+.0*t,ps=[];for(let m=0;m<=6;m++)ps.push(V(VX-.13+j*.13-m*.052*g,VY-.17-.0*m-.03*m+.035*Math.sin(t*9-m*1.1+j)*m/3,WZ+.16+.05*m));q.geometry.dispose();q.geometry=new T.TubeGeometry(new T.CatmullRomCurve3(ps),20,.018,6);q.visible=true});
  /* presilhas verdes: prendem em TPR, soltam em TF */
  PRE.forEach((q,j)=>{const s_=j?1:-1,v=ss(TPR+j*.35,TPR+.4+j*.35,t),o_=ss(TF-.05,TF+.8,t);if(v<=0)return;const w=W_(s_*.5,.55,-.12);q.visible=true;const src=V(-.82,1.2,.4),far=V(s_*1.02,.9+j*1.0,-.1);q.position.copy(src).lerp(w,v).lerp(far,o_);q.rotation.set(0,0,bz+o_*3);q.scale.setScalar(v*(.9)+.05)});
  /* forro que escapa do rasgo e fica boiando */
  if(t>TE){GO.visible=true;const o_=W_(.24,.02,.4);for(let j=0;j<60;j++){const v=1-Math.exp(-(t-TE)*(.8+h2(j,4))),an=h2(j,1)*6.283,R_=.16+.5*h2(j,2);const s_=j<26?.022+.028*h2(j,3):0;const X=mix(.62,.86+Math.cos(an)*R_*.75,v),Y=mix(.7,.72+Math.sin(an)*R_*.6,v);sety(GO,j,X,Y+.02*Math.sin(t+j),mix(.4,.55+.2*h2(j,6),v),s_,s_*.85,s_)}GO.instanceMatrix.needsUpdate=true}
  duck.visible=t>at('vento')-.01;if(duck.visible){duck.position.set(AX+.16,AY+.31,WZ+.22);duck.rotation.set(0,-2.7,0);duck.scale.setScalar(.85)}
  if(k=='vento'){const hd=W_(-.02,1.52,.5);FM.forEach((q,j)=>{if(j>=14)return;const v=(t*.5+j/14)%1;q.visible=true;q.material.color.set(0x7fd4f4);q.position.set(hd.x-.12-1.05*v,hd.y+.1*Math.sin(v*5+j*2)+.16*(h2(j,2)-.5)*v,hd.z+.12);q.scale.setScalar(.16+.4*v);q.material.opacity=.75*Math.sin(v*3.14)})}
 }
 if(is('volta','cinco')){const T0=at('volta'),A_=t-T0;const R_=1.08,cy_=1.36;terra(0,cy_,0,R_,2.6+A_*.12,.25);const n=k=='volta'?mix(0,3.2,ss(.1,du,a)):3.2+a*.55,an=-n*6.283+2.2;IS.visible=true;const rr=R_*1.3;IS.position.set(Math.cos(an)*rr*.9,cy_+Math.sin(an)*rr*.97,.5);IS.rotation.set(.3,.2,an);IS.scale.setScalar(.25);s._=[cy_,rr,an,n]}
 if(k=='raios'){OL.visible=true;OL.position.set(.08,1.35,0);OL.scale.setScalar(.92);const cm_=ss(.0,.35,a);OL.rotation.set(0,.25*Math.sin(t*.9),0);{const pk=(t*.43)%1<.04?1:0;PAL[0].rotation.set(mix(-.62,.1,pk),0,0);PAL[1].rotation.set(Math.PI+.72,0,0)}RC.forEach((q,j)=>{const T_=.75+j*.42,v=(a-T_)/.75;q.visible=v>0&&v<1;const an=[.5,2.5,.9,2.2,.2,2.8][j],d=V(-Math.cos(an),-Math.abs(Math.sin(an))*.8,-.25).normalize(),c=V(.1*(j%3-1),1.36+.12*(j%2),.95);q.position.copy(c).addScaledVector(d,mix(-2.6,2.6,cl(v)));q.quaternion.setFromUnitVectors(UP,d);if(v>.42&&v<.72){FAI.visible=true;FAI.position.copy(c).add(V(0,0,.25));FAI.scale.setScalar(1.1*(1-Math.abs(v-.55)/.17)+.05)}})}
 if(k=='conta'){B1.visible=true;B1.position.set(.12,.66+.05*Math.sin(t*1.5),0);B1.scale.setScalar(1.25);B1.rotation.set(0,-.1,.1+.05*Math.sin(t*1.1));B1.userData.set([[[-.2,.75,0],[-.4,.55,.24],[-.1,.5,.4]],[[.2,.75,0],[.4,.55,.24],[.1,.46,.42]],[[-.1,.2,0],[-.1,0,.0],[-.1,-.1,0]],[[.1,.2,0],[.1,0,.0],[.1,-.1,0]]])}
 if(k=='lua'){LUA.visible=true;LUA.position.set(.75,2.55,-2.2);LUA.scale.setScalar(1.35);LUA.rotation.set(.2,-1.2+t*.05,0);AP.visible=true;AP.position.set(mix(-.75,-.35,u),mix(.85,1.1,u)+.03*Math.sin(t*2),.4);AP.rotation.set(.15,.5+.2*Math.sin(t*.8),-.85);AP.scale.setScalar(.95);RC.forEach((q,j)=>{const v=((a*.75+j*.37)%1.5);q.visible=j<4&&v<1;const d=V(-.75,-.6,-.1).normalize();q.position.set(1.9-j*.5,3.1+(j%2)*.3,.6).addScaledVector(d,mix(-.4,4.4,v));q.quaternion.setFromUnitVectors(UP,d)})}
 cam.up.set(0,1,0);po.x+=Math.sin(t*61)*shk+Math.sin(t*.9)*.03;po.y+=Math.cos(t*53)*shk+Math.sin(t*.7)*.02;cam.position.copy(po);cam.lookAt(lo);cam.updateMatrixWorld();sky.position.copy(cam.position);
 const ce=sc=='ceu',dd=sc=='dois',es=sc=='est',nt=cz?dk_:0;const c=ce?[0x070722,0x1a1850]:dd?[0x160c40,0x3a2490]:es?[0x0a1228,0x182448]:[0xe2d6ff,0xe2d6ff];U.a.value.set(c[0]);U.b.value.set(c[1]);U.s.value=ce||dd?1:0;U.n.value=ce?.5:dd?.7:0;U.t.value=t;U.be.value=0;
 key.color.set(cz?cc(cc(0xfff6ee,0xffe2b0,sol*.7),0xb8c2ff,nt):0xfff2dc);key.intensity=cz?mix(mix(2.3,2.9,sol),1.35,nt):ce?3.0:es?1.5:2.5;key.position.set(...(ce&&k!='lua'?[-6,1.6,.5]:cz?[mix(1.8,-2.8,sol),5.6,5]:[-2.6,6,5.5]));key.target.position.set(0,1.3,0);
 hemi.color.set(cz?cc(0xffffff,0x9296e4,nt):es?0x8aa0ff:0xf4f8ff);hemi.groundColor.set(cz?cc(0xc8b8ee,0x2a2460,nt):ce?0x141430:0x6a60a0);hemi.intensity=cz?mix(1.25,1.05,nt):ce?(k=='lua'?.35:.1):es?.8:1.1;S.environmentIntensity=cz?mix(.42,.22,nt):ce?(k=='lua'?.12:.03):.32;S.fog=null;rim.color.set(cz&&nt>.5?0x7a8cff:0xa8c0ff);rim.intensity=cz?mix(.8,1.1,nt):1;nl.distance=3;
 if(N.visible){nl.intensity=nt>.4||es?.7:.4;N.position.y+=Math.sin(t*2.3)*.04;N.lookAt(mix(N.position.x,cam.position.x,.8),cam.position.y,cam.position.z);N.rotateZ(Math.sin(t*1.9)*.07);nb.forEach((q,j)=>{const v=talkN?.02+env*.075*(.5+.5*Math.sin(t*31+j*1.7)):.012;q.scale.set(.02,v,.012)});const q=(t*.43)%1<.04?.15:1;ne.forEach(m=>m.scale.y=.045*q)}else nl.intensity=0;nl.position.set(0,0,.5);
 R.render(S,cam);o.drawImage(R.domElement,0,0,W,H);
 const vg=o.createRadialGradient(W/2,H*.45,H*.3,W/2,H*.5,H*.72);vg.addColorStop(0,'rgba(5,3,25,0)');vg.addColorStop(1,'rgba(5,3,25,.2)');o.fillStyle=vg;o.fillRect(0,0,W,H);
 if(cover){txt(cover[0],W/2,265,`900 ${cover[2]||140}px Poppins`,'#fff',30);txt(cover[1],W/2,440,`900 ${cover[3]||150}px Poppins`,'#ffd23d',32);return}
 if(t<3.4)qbox(t,t<.3?mix(.92,1,ss(0,.3,t)):1-ss(3.2,3.4,t)*.999);
 const op=(kk,sel)=>opc('PÉ FORA','COBERTO',kk,sel,'#7a3ae0','#e8621a');
 if(k=='escolha')op(pop(a-1.15),-1);if(k=='coberto')op(1,1);if(k=='fora')op(1,0);
 const sun=(X,Y,r,kk)=>{if(kk<=0)return;o.save();o.translate(X,Y);o.scale(kk,kk);o.strokeStyle='#0a0722';o.lineWidth=8;o.fillStyle='#ffb81f';o.beginPath();for(let j=0;j<20;j++){const q=j*.314+t*.4,z=j%2?r*1.02:r*1.42;o[j?'lineTo':'moveTo'](Math.cos(q)*z,Math.sin(q)*z)}o.closePath();o.stroke();o.fill();o.fillStyle='#ffe27a';o.beginPath();o.arc(0,0,r*.86,0,7);o.fill();o.restore()};
 if(is('volta','cinco')){const[cy_,rr,an]=s._;o.save();o.setLineDash([20,18]);o.strokeStyle='rgba(255,255,255,.75)';o.lineWidth=7;o.lineCap='round';o.beginPath();let pen=false;for(let j=0;j<=60;j++){const q=an+.25+j/60*4.6;pv.set(Math.cos(q)*rr*.9,cy_+Math.sin(q)*rr*.97,.5).project(cam);const X=(pv.x+1)*W/2,Y=(1-pv.y)*H/2;o[pen?'lineTo':'moveTo'](X,Y);pen=true}o.stroke();o.restore()}
 if(k=='volta'){const n=Math.min(16,Math.floor(ss(du*.5,du*.93,a)*16.01));if(a<du*.5)pill('1 VOLTA = 1 HORA E MEIA',262,pop(a-.9),'#5a2ad0',58);else{for(let j=0;j<16;j++)sun(120+(j%8)*120,205+(j/8|0)*115,30,j<n?1:.0);if(n<16)for(let j=n;j<16;j++){o.globalAlpha=.3;o.fillStyle='#fff';o.beginPath();o.arc(120+(j%8)*120,205+(j/8|0)*115,14,0,7);o.fill();o.globalAlpha=1}}}
 if(k=='cinco'){const x0=130,x1=950,y0=300;o.save();o.lineCap='round';o.strokeStyle='#0a0722';o.lineWidth=34;o.beginPath();o.moveTo(x0,y0);o.lineTo(x1,y0);o.stroke();o.strokeStyle='#6a7cff';o.lineWidth=20;o.stroke();const v=ss(.15,du*.85,a);o.strokeStyle='#ffd23d';o.beginPath();o.moveTo(x0,y0);o.lineTo(mix(x0,x1,v),y0);o.stroke();o.restore();for(let j=0;j<5;j++){const q=(j+.7)/5.33;sun(mix(x0,x1,q),y0,42,pop((v-q)*du*.9+.02))}txt('22h',x0,y0-82,'900 56px Poppins','#fff',14);txt('6h',x1,y0-82,'900 56px Poppins','#fff',14)}
 if(k=='vento'&&a>2.0)pill('PERTO DO VENTINHO',262,pop(a-2.0),'#12957c',62);
 /* risquinhos: pequenos, um por vez */
 const risq=(X,Y,an,g,z=1)=>{if(g<=0)return;o.save();o.translate(X,Y);o.rotate(an);o.scale(z,z);o.globalAlpha=g;const q=o.createLinearGradient(-60,0,60,0);q.addColorStop(0,'rgba(190,240,255,0)');q.addColorStop(.6,'#dff8ff');q.addColorStop(1,'#fff');o.strokeStyle=q;o.lineCap='round';o.lineWidth=11;o.shadowColor='#8af0ff';o.shadowBlur=26;o.beginPath();o.moveTo(-60,0);o.lineTo(-14,0);o.stroke();o.beginPath();o.moveTo(8,0);o.lineTo(60,0);o.stroke();o.restore()};
 const env_=(q,d=.55)=>q<0||q>d?0:Math.sin(Math.min(1,q/.12)*1.57)*(1-ss(.2,d,q));
 const visao=kk=>{if(kk<=0)return;o.save();o.translate(W/2,305);o.scale(kk,kk);o.fillStyle='#fff';o.beginPath();o.roundRect(-392,-172,784,344,120);o.fill();o.fillStyle='#120a30';o.beginPath();o.roundRect(-376,-156,752,312,106);o.fill();for(let j=0;j<2;j++){o.fillStyle='#fff';o.beginPath();o.arc(40+j*34,196+j*44,18-j*6,0,7);o.fill()}FLS.forEach(([T_,X,Y,an])=>risq(-376+X*752,-156+Y*312,an,env_(t-T_),1.15));o.restore();txt('O QUE ELE VÊ',W/2,118,'800 46px Poppins','#ffd23d',14)};
 if(k=='noite')visao(pop(t-TN-.45));if(k=='risco')visao(1);if(k=='fim'&&a<.75)visao(1-ss(.55,.75,a)*.999);
 if(k=='raios')pill('RAIOS CÓSMICOS',262,pop(a-1.1),'#1a86b8',70);
 if(k=='conta'){const X=W/2,Y=275,r=112,v=ss(.5,du*.8,a);o.save();o.translate(X,Y);o.fillStyle='#fff';o.strokeStyle='#0a0722';o.lineWidth=14;o.beginPath();o.arc(0,0,r,0,7);o.stroke();o.fill();o.fillStyle='#ffd23d';o.beginPath();o.moveTo(0,0);o.arc(0,0,r*.9,-1.571,-1.571+v*1.047);o.fill();o.strokeStyle='#1c1440';o.lineCap='round';o.lineWidth=7;for(let j=0;j<12;j++){const q=j*.5236;o.beginPath();o.moveTo(Math.cos(q)*r*.78,Math.sin(q)*r*.78);o.lineTo(Math.cos(q)*r*.9,Math.sin(q)*r*.9);o.stroke()}o.lineWidth=12;o.beginPath();o.moveTo(0,0);const q=-1.571+v*1.047;o.lineTo(Math.cos(q)*r*.74,Math.sin(q)*r*.74);o.stroke();o.fillStyle='#ff3d5a';o.beginPath();o.arc(0,0,13,0,7);o.fill();o.restore();txt('10 MIN',235,300,'900 74px Poppins','#fff',18);txt('1 ou 2',845,300,'900 74px Poppins','#8af0ff',18);
  pv.set(.12,2.2,.4).project(cam);const hx=(pv.x+1)*W/2,hy=(1-pv.y)*H/2;[[.9,250,-20,.5],[2.35,-250,70,-.5]].forEach(([T_,dx,dy,an])=>risq(hx+dx,hy+dy,an,env_(a-T_,.8),1.5))}
 if(k=='lua')pill('ANOS 60 E 70',262,pop(a-.4),'#5a2ad0',66);
 if(k=='fim'){const f0=du-1.55;if(a>.95&&a<f0-.1)pill('SEGUE O ZÉ',262,pop(a-1.0)*(1+.03*Math.sin(t*7)),'#ff3d5a',78);if(a>=f0)op(pop(a-f0),1)}
 captions(i,t)};
window.shots=st;draw(0);window.ready=true;
