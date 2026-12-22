import * as T from 'three';
import {RoomEnvironment} from '/node_modules/three/examples/jsm/environments/RoomEnvironment.js';
const D=await (await fetch('t.json')).json(),L=D.lines;
const W=1080,H=1920,Q=new URLSearchParams(location.search),RS=+(Q.get('s')||.75);
const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(W*RS,H*RS,false);R.toneMapping=T.ACESFilmicToneMapping;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;
const S=new T.Scene(),cam=new T.PerspectiveCamera(32,W/H,.05,300);
S.environment=new T.PMREMGenerator(R).fromScene(new RoomEnvironment(),.04).texture;
let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
const M=(c,r=.5,o={})=>new T.MeshStandardMaterial({color:c,roughness:r,...o});
const V=(x,y,z)=>new T.Vector3(x,y,z),cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k;
const SG=new T.SphereGeometry(1,40,28),CG=new T.CylinderGeometry(1,1,1,24),BG=new T.BoxGeometry(1,1,1);
function el(m,x,y,z,a,b,c,p){const q=new T.Mesh(SG,m);q.position.set(x,y,z);q.scale.set(a,b??a,c??a);q.castShadow=q.receiveShadow=true;p.add(q);return q}
function cy(m,p){const q=new T.Mesh(CG,m);q.castShadow=true;p.add(q);return q}
const UP=V(0,1,0);function link(q,a,b,r){const d=b.clone().sub(a),l=d.length();q.position.copy(a).addScaledVector(d,.5);q.scale.set(r,l,r);q.quaternion.setFromUnitVectors(UP,d.normalize())}
const key=new T.DirectionalLight(0xfff0d8,3);key.castShadow=true;key.shadow.mapSize.set(1024,1024);Object.assign(key.shadow.camera,{left:-4,right:4,top:5,bottom:-3,near:.1,far:30});key.shadow.bias=-.0006;key.shadow.normalBias=.02;S.add(key,key.target);
const hemi=new T.HemisphereLight(0xffffff,0x887766,1),rim=new T.DirectionalLight(0x88aaff,1);rim.position.set(-3,3,-4);S.add(hemi,rim);

/* ZE */
const suit=M(0xff6d10,.48),wht=M(0xf3f4ff,.35),navy=M(0x4a4f94,.4),skin=M(0xc17a49,.6),hair=M(0x24120c,.6);
const Z=new T.Group();S.add(Z);
const body=new T.Group();Z.add(body);
el(suit,0,.86,0,.4,.42,.34,body);el(suit,0,.64,0,.39,.31,.33,body);
const tor=(m,r,k,y,p,sx=1)=>{const q=new T.Mesh(new T.TorusGeometry(r,k,14,48),m);q.rotation.x=Math.PI/2;q.position.y=y;q.scale.x=sx;q.castShadow=true;p.add(q)};
tor(navy,.27,.055,1.17,body);tor(wht,.355,.042,.62,body,1.08);
import {RoundedBoxGeometry as RB} from '/node_modules/three/examples/jsm/geometries/RoundedBoxGeometry.js';
const rb=(m,w,h,d,r,x,y,z,p)=>{const q=new T.Mesh(new RB(w,h,d,4,r),m);q.position.set(x,y,z);q.castShadow=q.receiveShadow=true;p.add(q);return q};
rb(wht,.4,.26,.1,.045,0,.93,.33,body);[[0xff2d4d,-.11],[0xffc61f,0],[0x1fd39b,.11]].forEach(([c,x])=>el(M(c,.25,{emissive:c,emissiveIntensity:.25}),x,.975,.385,.034,.034,.034,body));rb(M(0x5b57c9),.26,.04,.03,.012,0,.88,.38,body);rb(navy,.66,.72,.3,.1,0,.98,-.4,body);
const HD=new T.Group();HD.position.y=1.72;Z.add(HD);
const clip=(m,inv)=>{m.onBeforeCompile=s=>{s.vertexShader='varying vec3 vL;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvL=position;');s.fragmentShader='varying vec3 vL;\n'+s.fragmentShader.replace('#include <clipping_planes_fragment>',`float ee=length(vec2(vL.x/.42,(vL.y+.02)/.355));if(${inv?'!':''}(ee<1.&&vL.z>0.))discard;`)};m.customProgramCacheKey=()=>'c'+inv;return m};
const hel=new T.Mesh(new T.SphereGeometry(.62,64,48),clip(M(0xf3f4ff,.3,{side:T.DoubleSide}),false));hel.receiveShadow=true;HD.add(hel);
const shc=el(new T.MeshBasicMaterial({colorWrite:false,depthWrite:false}),0,0,-.1,.55,.6,.45,HD);shc.receiveShadow=false;
const gl=new T.Mesh(new T.SphereGeometry(.605,48,36),clip(new T.MeshStandardMaterial({color:0x9fc4ff,roughness:.06,metalness:.1,transparent:true,opacity:.13,depthWrite:false}),true));HD.add(gl);
const gm=new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.55,depthWrite:false});
{const c=[];for(let i=0;i<=40;i++){const a=i/40*Math.PI*2,x=.42*Math.cos(a),y=-.02+.355*Math.sin(a);c.push(V(x,y,Math.sqrt(.385-x*x-y*y)))}const q=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(c.slice(0,40),true),90,.042,12,true),navy);q.castShadow=true;HD.add(q);
const g=[];for(let i=0;i<=12;i++){const a=2.05+i/12*.8,x=.345*Math.cos(a),y=-.02+.285*Math.sin(a);g.push(V(x,y,Math.sqrt(.38-x*x-y*y)))}HD.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(g),24,.013,8),gm))}
for(const s of[-1,1])rb(suit,.14,.26,.26,.06,s*.63,-.02,0,HD);
const an=cy(navy,HD);link(an,V(.68,.05,-.05),V(.74,.55,-.05),.018);const ball=el(M(0xff3350,.3,{emissive:0xff2040,emissiveIntensity:.6}),.74,.58,-.05,.055,.055,.055,HD);
el(skin,0,-.05,.06,.43,.45,.4,HD);
{const g=new T.SphereGeometry(1,48,24,0,Math.PI*2,0,1.1),q=new T.Mesh(g,hair);q.position.set(0,-.045,.035);q.scale.set(.446,.468,.42);q.rotation.x=-.28;HD.add(q);el(hair,-.1,.3,.3,.2,.075,.11,HD);el(hair,.1,.31,.29,.17,.06,.1,HD)}
const nose=el(M(0xb06838,.6),0,-.09,.475,.055,.042,.045,HD);
const eyes=[],brows=[];const ew=M(0xffffff,.15),ir=M(0x4a2412,.3),pu=new T.MeshBasicMaterial({color:0x080404}),hi=new T.MeshBasicMaterial({color:0xffffff});
for(const s of[-1,1]){const g=new T.Group();g.position.set(s*.155,.035,.395);HD.add(g);el(ew,0,0,0,.128,.15,.075,g);const p=new T.Group();g.add(p);el(ir,0,0,.062,.066,.066,.02,p);el(pu,0,0,.072,.04,.04,.018,p);el(hi,.024,.03,.082,.018,.018,.014,p);eyes.push([g,p]);
 const b=new T.Mesh(new T.CapsuleGeometry(.021,.15,6,12),hair);b.position.set(s*.155,.225,.455);HD.add(b);brows.push(b)}
const NC=22;function strip(m){const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array((NC+1)*2*3),3));const ix=[];for(let i=0;i<NC;i++)ix.push(i*2,i*2+1,i*2+2,i*2+1,i*2+3,i*2+2);g.setIndex(ix);const q=new T.Mesh(g,m);q.frustumCulled=false;HD.add(q);return q}
const mo=strip(new T.MeshBasicMaterial({color:0x4a0d18,side:2})),te=strip(new T.MeshBasicMaterial({color:0xf4f1ea,side:2})),to=strip(new T.MeshBasicMaterial({color:0xd8505c,side:2}));
const fz=(x,y)=>.06+.4*Math.sqrt(Math.max(.05,1-(x/.43)**2-((y+.05)/.45)**2));
function setS(q,f,o){const p=q.geometry.attributes.position;for(let i=0;i<=NC;i++){const u=i/NC*2-1,[x,a,b]=f(u);p.setXYZ(i*2,x,a,fz(x,a)+o);p.setXYZ(i*2+1,x,b,fz(x,b)+o)}p.needsUpdate=true}
function mouth(w,sm,op){const c=-.235+(sm<0?-.02:0);const top=u=>c+sm*u*u,bot=u=>top(u)-(.016+op)*Math.pow(1-u*u*.98,.55);setS(mo,u=>[w*u,top(u),bot(u)],.006);const th=sm<0?0:Math.min(.036,op*.4);setS(te,u=>{const v=u*.93,h=Math.min(th,(top(v)-bot(v))*.62);return[w*v,top(v)-.001,top(v)-.001-h]},.011);setS(to,u=>{const x=u*.55,b=bot(x)+.006,h=Math.max(0,op*.36)*Math.sqrt(1-u*u);return[w*x,b+h,b]},.010)}
const AR=[-1,1].map(s=>({s,a:cy(suit,Z),b:cy(suit,Z),e:el(suit,0,0,0,.12,.12,.12,Z),sh:el(suit,0,0,0,.135,.135,.135,Z),h:el(wht,0,0,0,.142,.142,.142,Z),f:cy(wht,Z),ft:el(wht,0,0,0,.05,.05,.05,Z),th:el(wht,0,0,0,.055,.055,.055,Z)}));
const LG=[-1,1].map(s=>({a:cy(suit,Z),b:el(wht,s*.21,.09,.07,.17,.15,.25,Z),s}));
// pose: [elbowL,handL,elbowR,handR,fingerL,fingerR]
const P={idle:[[-.58,.78,.06],[-.55,.5,.24],[.58,.78,.06],[.55,.5,.24],0,0],point:[[-.58,.78,.06],[-.5,.52,.26],[.68,1.0,.08],[.86,1.44,.16],0,1],panic:[[-.7,1.1,.1],[-.92,1.6,.22],[.7,1.1,.1],[.92,1.6,.22],0,0],cheeks:[[-.62,.95,.3],[-.62,1.38,.42],[.62,.95,.3],[.62,1.38,.42],0,0],hug:[[-.52,.78,.28],[-.1,.86,.52],[.52,.78,.28],[.12,.74,.54],0,0],shrug:[[-.62,.82,.12],[-.92,1.02,.34],[.62,.82,.12],[.92,1.02,.34],0,0],pointL:[[-.68,1.0,.08],[-.88,1.46,.16],[.58,.78,.06],[.5,.52,.26],1,0],hips:[[-.7,.86,-.02],[-.42,.66,.2],[.7,.86,-.02],[.42,.66,.2],0,0],dig:[[-.5,.78,.3],[-.05,.62,.56],[.58,.86,.26],[.36,.98,.5],0,0],you:[[-.58,.78,.06],[-.52,.52,.26],[.56,.92,.34],[.42,1.0,.72],0,2]};
function arms(p,t,sh){AR.forEach((A,i)=>{const o=i*2,s=V(A.s*.34,1.03,0),j=sh?Math.sin(t*50+i*2)*.012:0,w=Math.sin(t*2.2+i)*.012,e=V(...p[o]).add(V(j,w,0)),h=V(...p[o+1]).add(V(j*1.5,w*1.6,j));A.sh.position.copy(s);link(A.a,s,e,.125);link(A.b,e,h,.112);A.e.position.copy(e);A.h.position.copy(h);const f=p[4+i];A.f.visible=A.ft.visible=!!f;const d=f==2?V(0,.02,1):V(A.s*.08,1,.05).normalize();if(f){const tip=h.clone().addScaledVector(d,.31);link(A.f,h,tip,.05);A.ft.position.copy(tip)}A.th.position.copy(h).add(V(-A.s*.1,.06,.08))})}
const lamp=new T.PointLight(0xffe2b8,0,2.2);lamp.position.set(0,.18,.95);HD.add(lamp);

/* NINA */
const N=new T.Group();S.add(N);el(M(0xeef4ff,.25),0,0,0,.3,.27,.28,N);const nv=el(M(0x07122e,.12),0,.0,.06,.25,.19,.24,N);const cyan=new T.MeshBasicMaterial({color:0x4df3ff});const ne=[-1,1].map(s=>el(cyan,s*.085,.045,.285,.034,.045,.02,N));const nb=[-2,-1,0,1,2].map(i=>{const q=new T.Mesh(BG,cyan);q.position.set(i*.03,-.065,.292-Math.abs(i)*.006);N.add(q);return q});tor(M(0x4df3ff,.3,{emissive:0x22ccee,emissiveIntensity:1}),.29,.018,0,N);for(const s of[-1,1])el(M(0x8a7cff,.35),s*.31,0,0,.06,.1,.1,N);link(cy(navy,N),V(0,.24,0),V(0,.38,0),.012);el(cyan,0,.4,0,.03,.03,.03,N);
const nl=new T.PointLight(0x4df3ff,0,3);nl.position.set(0,0,.5);N.add(nl);

/* SKY */
const sky=new T.Mesh(new T.SphereGeometry(150,32,24),new T.ShaderMaterial({side:1,depthWrite:false,toneMapped:false,uniforms:{a:{value:new T.Color()},b:{value:new T.Color()},s:{value:0},n:{value:0},t:{value:0},bd:{value:new T.Vector3(0,1,0)},be:{value:0},rc:{value:new T.Color(0xffd9a0)}},vertexShader:'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec3 p;uniform vec3 a,b;uniform float s,n,t,be;uniform vec3 bd,rc;float h(vec3 q){return fract(sin(dot(q,vec3(127.1,311.7,74.7)))*43758.5);}
float ns(vec3 q){vec3 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
void main(){vec3 d=normalize(p);float th=9.,sh=1.,rg=0.;if(be>0.){float cs=clamp(dot(d,bd),-1.,1.);th=acos(cs);vec3 ax=normalize(d-bd*cs+1e-6);float t2=th-be*be/max(th,.0005);d=bd*cos(t2)+ax*sin(t2);sh=smoothstep(be*.60,be*.66,th);float an=atan(ax.y,ax.x);rg=exp(-pow((th-be*.70)/(be*.055),2.))*1.5+exp(-pow((th-be)/(be*.16),2.))*(.38+.22*sin(an*3.+t*.9))+exp(-max(0.,th-be*.7)/(be*.5))*.22;}vec3 c=mix(b,a,smoothstep(-.05,.55,d.y));float q=ns(d*3.+2.)*.5+ns(d*6.5)*.3+ns(d*13.)*.2;c+=n*(vec3(.30,.07,.42)*pow(q,3.)*1.6+vec3(.02,.14,.3)*pow(ns(d*4.+9.),3.));vec3 g=d*62.,i=floor(g);float r=h(i);if(r>.925){vec3 o=fract(g)-.5;c+=s*exp(-dot(o,o)*(20.+80.*h(i+3.)))*(.35+h(i+1.))*(.8+.2*sin(t*3.+r*900.));}c=c*sh+rc*rg*sh;gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`}));S.add(sky);const U=sky.material.uniforms;
const glowT=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d'),r=g.createRadialGradient(128,128,0,128,128,128);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.18,'rgba(255,255,255,.75)');r.addColorStop(.45,'rgba(255,255,255,.18)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,256,256);return new T.CanvasTexture(c)})();
const glow=(c,s,p,x=0,y=0,z=0,o=1)=>{const q=new T.Sprite(new T.SpriteMaterial({map:glowT,color:c,blending:T.AdditiveBlending,depthWrite:false,transparent:true,opacity:o,toneMapped:false}));q.scale.setScalar(s);q.position.set(x,y,z);p.add(q);return q};
/* noise tex */
const h2=(x,y)=>{const v=Math.sin(x*127.1+y*311.7)*43758.5453;return v-Math.floor(v)};
const n3=(x,y,z)=>{const i=Math.floor(x),j=Math.floor(y),k=Math.floor(z),f=x-i,g=y-j,h=z-k,s=t=>t*t*(3-2*t),q=(a,b,c)=>h2(a+c*57.3,b+c*113.9);const u=s(f),v=s(g),w=s(h);return mix(mix(mix(q(i,j,k),q(i+1,j,k),u),mix(q(i,j+1,k),q(i+1,j+1,k),u),v),mix(mix(q(i,j,k+1),q(i+1,j,k+1),u),mix(q(i,j+1,k+1),q(i+1,j+1,k+1),u),v),w)};
const fb=(x,y,z,o=5)=>{let a=.5,s=0;for(let i=0;i<o;i++){s+=a*n3(x,y,z);x=x*2.03+3.1;y=y*2.03+1.7;z=z*2.03+5.3;a*=.5}return s};
function ptex(fn,w=768,h=384){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d'),d=g.createImageData(w,h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const a=x/w*Math.PI*2,b=y/h*Math.PI,r=fn(Math.sin(b)*Math.cos(a),Math.cos(b),Math.sin(b)*Math.sin(a)),i=(y*w+x)*4;d.data[i]=r[0];d.data[i+1]=r[1];d.data[i+2]=r[2];d.data[i+3]=255}g.putImageData(d,0,0);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t}
const lm=(a,b,k)=>a.map((v,i)=>mix(v,b[i],cl(k)));
const jupT=ptex((x,y,z)=>{const w=fb(x*3,y*9,z*3)-.5,b=Math.sin((y+w*.09)*21)*.5+.5;let c=lm([226,196,158],[166,104,66],b*.9);c=lm(c,[245,232,210],fb(x*4,y*22,z*4)*1.2-.35);const e=((y+.33)/.12)**2+((Math.atan2(z,x)-1.35)/.26)**2;return e<1?lm([196,78,44],c,e*e*.8):c});
const sets={};const mk=n=>(sets[n]=new T.Group(),S.add(sets[n]),sets[n]);
/* capacete solto, orelhas, bochechas */
const HG=new T.Group();HD.children.slice(0,9).forEach(q=>HG.add(q));HD.add(HG);shc.castShadow=false;
for(const s of[-1,1]){el(skin,s*.425,-.05,.05,.07,.1,.06,HD)}
const ckM=M(0xe0805a,.6),cheek=[-1,1].map(s=>el(ckM,s*.25,-.2,.32,.16,.14,.14,HD));
Object.assign(P,{held:[[-.6,.88,.25],[-.5,.72,.62],[.6,.88,.25],[.5,.72,.62],0,0],fall:[[-.72,1.3,0],[-.95,1.75,.1],[.72,1.3,0],[.95,1.75,.1],0,0]});
/* cachecol e gelo */
const scf=new T.Group();Z.add(scf);const scM=M(0x18c49a,.85),scW=M(0xf4fff9,.85);{const q=new T.Mesh(new T.TorusGeometry(.34,.095,14,40),scM);q.rotation.x=Math.PI/2;q.position.y=1.19;q.castShadow=true;scf.add(q);for(let i=0;i<5;i++){const b=rb(i%2?scW:scM,.17,.125,.07,.02,.2,1.08-i*.118,.4+i*.004,scf);b.rotation.z=.06}}
/* texturas */
const rings=(p,l)=>{const g=new T.Group();p.add(g);l.forEach(([a,b,c,o])=>{const q=new T.Mesh(new T.RingGeometry(a,b,96),new T.MeshBasicMaterial({color:c,side:2,transparent:true,opacity:o}));g.add(q)});return g};
/* chão */
function gnd(p,c,bump,cr=0,seed=1,o={}){const g=new T.PlaneGeometry(46,40,170,150);g.rotateX(-Math.PI/2);const a=g.attributes.position,C=[];for(let i=0;i<cr;i++){let x=(h2(i,seed)-.5)*24,z=-1.6-h2(i,seed+2)*15;C.push([x,z,.35+1.5*h2(i,seed+5)**2])}
 for(let i=0;i<a.count;i++){const x=a.getX(i),z=a.getZ(i)-9,r=Math.hypot(x,z),fl=ss(1,4,r);let y=(fb(x*.45+seed*3,z*.45+7,seed)-.5)*bump*(.2+fl)+(fb(x*3,z*3,seed,3)-.45)*.07;for(const[k,l,s]of C){const d=Math.hypot(x-k,z-l)/s;if(d<1.5)y+=d<1?(d*d-1)*.28*s+.1*s:.1*s*(1-(d-1)/.5)**2}a.setY(i,y)}
 g.computeVertexNormals();const m=M(c,.95,o),q=new T.Mesh(g,m);q.position.z=-9;q.receiveShadow=true;p.add(q);return q}
const rocks=(p,c,n,seed)=>{const m=M(c,.95);for(let i=0;i<n;i++){const q=new T.Mesh(new T.DodecahedronGeometry(1,1),m),a=q.geometry.attributes.position;for(let j=0;j<a.count;j++){const k=.75+.5*fb(a.getX(j)*1.3+i,a.getY(j)*1.3,a.getZ(j)*1.3);a.setXYZ(j,a.getX(j)*k,a.getY(j)*k,a.getZ(j)*k)}q.geometry.computeVertexNormals();const s=.1+.5*h2(i,seed)**2,x=(i%2?1:-1)*(1.0+h2(i,seed+1)*4.5);q.position.set(x,s*.25,.2-h2(i,seed+2)*8);q.scale.set(s*1.2,s,s);q.rotation.y=i;q.castShadow=q.receiveShadow=true;p.add(q)}};
/* V3: buraco negro */
Object.assign(P,{measure:[[-.62,.95,.3],[-.62,1.22,.55],[.62,.95,.3],[.62,1.22,.55],0,0],umb:[[-.62,.85,.1],[-.5,.62,.34],[.62,.95,.3],[.5,1.22,.5],0,0],float:[[-.72,1.15,.1],[-1.0,1.35,.2],[.72,1.0,.1],[1.0,.85,.25],0,0]});
/* buraco negro: esfera preta + céu entortado */
const BH=new T.Mesh(new T.SphereGeometry(1,64,48),new T.MeshBasicMaterial({color:0,fog:false}));S.add(BH);
function hole(x,y,z,e){BH.visible=true;BH.position.set(x,y,z);const d=BH.position.clone().sub(cam.position),l=d.length();U.bd.value.copy(d.normalize());U.be.value=e/l;BH.scale.setScalar(Math.sin(Math.min(1.4,e/l*.63))*l)}
const satT=ptex((x,y,z)=>{const w=fb(x*3,y*8,z*3)-.5,q=Math.sin((y+w*.04)*17)*.5+.5;return lm([238,214,160],[196,160,104],q*.8)});
const earN=(x,y,z)=>fb(x*1.9+4,y*1.9+2,z*1.9+7,6);
const earT=ptex((x,y,z)=>{const n=earN(x,y,z),cw=fb(x*3+9,y*6,z*3+1,5);let c=n>.5?lm([92,178,82],[206,184,112],(n-.5)*7):lm([18,70,170],[46,140,220],(n-.32)*5);if(Math.abs(y)>.86)c=[242,248,255];return lm(c,[255,255,255],(cw-.5)*5)},1024,512);
const lavaE=ptex((x,y,z)=>{const k=cl(1-Math.abs(fb(x*3.2,y*3.2,z*3.2+3)-.48)*16);return [255*k,(95+100*k)*k,30*k*k]});
const rockT=ptex((x,y,z)=>lm([96,52,34],[40,22,22],fb(x*4,y*4,z*4)*1.6-.3));
const marT=ptex((x,y,z)=>lm([206,96,48],[140,58,34],fb(x*3,y*3,z*3)*1.8-.4));
const pl=(m,p,o={})=>{const q=new T.Mesh(new T.SphereGeometry(1,64,48),new T.MeshStandardMaterial({map:m,roughness:.85,...o}));p.add(q);return q};
/* morro com telescópio */
const Hi=mk('hill');const hg=gnd(Hi,0x4a7a58,1.5,0,41);rocks(Hi,0x6a6f8a,8,5);
{const tr=M(0x5a3b2c,.9),l1=M(0x2f7a58,.85),l2=M(0x3d946a,.85);[[-3.0,-4.6,1.0],[3.4,-5.6,1.2],[-5.0,-9,1.5],[5.6,-10,1.7]].forEach(([x,z,s])=>{link(cy(tr,Hi),V(x,-.3,z),V(x,.8*s,z),.13*s);for(let k=0;k<4;k++){const q=new T.Mesh(new T.ConeGeometry((.95-.19*k)*s,1.0*s,18),k%2?l1:l2);q.position.set(x,(.95+.58*k)*s,z);q.castShadow=true;Hi.add(q)}})}
const Tl=new T.Group();Hi.add(Tl);Tl.position.set(-1.02,0,-.75);{const w=M(0xf2f0ff,.35),d=M(0x3a3570,.45),g=M(0xffb52e,.35);for(let i=0;i<3;i++){const a=i*2.09+.5;link(cy(d,Tl),V(0,.95,0),V(Math.cos(a)*.4,-.05,Math.sin(a)*.4),.028)}const t=new T.Group();t.position.set(0,1.05,0);t.rotation.set(0,.3,.62);Tl.add(t);const c=(m,r,h,x)=>{const q=cy(m,t);q.scale.set(r,h,r);q.rotation.z=Math.PI/2;q.position.x=x;return q};c(w,.13,1.0,.15);c(g,.15,.1,.66);c(d,.15,.08,-.3);c(d,.05,.25,-.46);el(M(0x0a1030,.05),.71,0,0,.02,.12,.12,t)}
/* cometas do céu do morro */
const comet=(p,s,c=0xbfe8ff)=>{const g=new T.Group();p.add(g);const n=new T.Mesh(new T.DodecahedronGeometry(1,1),M(0xdfefff,.7,{emissive:0x8fd0ff,emissiveIntensity:.6}));n.scale.setScalar(.3*s);g.add(n);glow(c,1.6*s,g,0,0,0,.9);for(let k=1;k<11;k++)glow(c,(1.25-.08*k)*s,g,0,k*.42*s,0,.5*(1-k/11));return g};
const hc=[0,1,2,3,4].map(i=>comet(Hi,.8));
/* guarda-chuva */
const Um=new T.Group();Z.add(Um);{const cs=[0xff3d5a,0xfff4e8];for(let i=0;i<8;i++){const g=new T.SphereGeometry(1.12,10,12,i*Math.PI/4,Math.PI/4,0,1.15),q=new T.Mesh(g,M(cs[i%2],.6,{side:2}));q.scale.y=.62;q.castShadow=true;Um.add(q)}link(cy(navy,Um),V(0,-.95,0),V(0,.75,0),.022)}Um.position.set(.42,2.1,.45);
/* congela / frita */
const Ic=mk('ice');gnd(Ic,0xd6ecff,1.6,0,23);for(let i=0;i<16;i++){const s=.35+h2(i,71)*1.1,q=new T.Mesh(new T.ConeGeometry(.22*s,1.5*s,6),M(0x9fd8ff,.12,{emissive:0x3f9fe8,emissiveIntensity:.3}));q.position.set((i%2?1:-1)*(1.1+h2(i,72)*3),.45*s,.2-h2(i,73)*6);q.rotation.set((h2(i,74)-.5)*.5,i,(h2(i,75)-.5)*.6);q.castShadow=true;Ic.add(q)}
const snow=(()=>{const n=300,g=new T.BufferGeometry(),b=[];for(let i=0;i<n;i++)b.push(rnd()*8-4,rnd()*5,rnd()*6-3);g.setAttribute('position',new T.BufferAttribute(new Float32Array(b),3));const q=new T.Points(g,new T.PointsMaterial({color:0xffffff,size:.075,map:glowT,transparent:true,depthWrite:false}));q.frustumCulled=false;Ic.add(q);return{q,b,n}})();
const Fr=mk('fry');gnd(Fr,0xd9853f,1.2,0,37);rocks(Fr,0xa85a2a,14,9);{const sm=new T.Mesh(SG,new T.MeshBasicMaterial({color:0xfff6d0,toneMapped:false,fog:false}));sm.position.set(3.4,12.5,-40);sm.scale.setScalar(4);Fr.add(sm);const q=glow(0xffc050,24,Fr,3.4,12.5,-39);q.material.fog=false;for(const[x,z,s]of[[-1.35,-1.4,.9],[1.7,-3,1.3]]){const c=M(0x7d8a3a,.8);const m=new T.Mesh(new T.CapsuleGeometry(.16*s,1.0*s,6,14),c);m.position.set(x,.6*s,z);m.castShadow=true;Fr.add(m);for(const k of[-1,1]){link(cy(c,Fr),V(x,.6*s,z),V(x+k*.38*s,.62*s,z),.08*s);link(cy(c,Fr),V(x+k*.38*s,.6*s,z),V(x+k*.38*s,.95*s,z),.08*s);el(c,x+k*.38*s,.95*s,z,.08*s,.08*s,.08*s,Fr)}}}
/* magma */
const Mg=mk('magma');gnd(Mg,0x3a2024,1.7,0,8);rocks(Mg,0x2a1518,16,12);
const lavT=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d'),d=g.createImageData(256,256);for(let i=0;i<65536;i++){const x=i%256,y=i>>8,v=Math.abs(fb(x*.03,y*.03,3)-.48)*17,k=cl(1-v)*cl((1-Math.hypot(x/128-1,y/128-1))*4);d.data.set([255,110+110*k,30,255*k],i*4)}g.putImageData(d,0,0);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t})();
const lavP=[[-1.9,-1.0,3],[2.1,-1.8,3.2],[.2,-4.6,5],[-.1,1.0,2.6]].map(([x,z,s],i)=>{const q=new T.Mesh(new T.PlaneGeometry(s,s*.8),new T.MeshBasicMaterial({map:lavT,transparent:true,depthWrite:false,toneMapped:false}));q.rotation.set(-Math.PI/2,0,i*2);q.position.set(x,.2,z);Mg.add(q);return q});
const jets=[...Array(48)].map((_,i)=>glow(i%3?0xff6a10:0xffc040,.5,Mg));
/* palco do aspirador */
const Pa=mk('stage');{const f=new T.Mesh(new T.CircleGeometry(14,48),M(0x8f7bff,.8));f.rotation.x=-Math.PI/2;f.receiveShadow=true;Pa.add(f);const p=cy(M(0xffffff,.5),Pa);p.scale.set(1.25,.24,1.25);p.position.y=.12;p.receiveShadow=true}
const Va=new T.Group();Pa.add(Va);Va.position.set(0,.24,0);{const r=M(0xff3d5a,.3),d=M(0x2b2750,.45),w=M(0xf6f4ff,.35);el(r,0,.42,0,.62,.4,.46,Va);rb(w,.7,.09,.5,.04,0,.62,0,Va);for(const s of[-1,1]){const q=new T.Mesh(new T.CylinderGeometry(.24,.24,.12,24),d);q.rotation.x=Math.PI/2;q.position.set(-.28,.22,s*.44);q.castShadow=true;Va.add(q);el(w,-.28,.22,s*.5,.09,.09,.03,Va)}const c=new T.CatmullRomCurve3([V(.5,.5,0),V(.85,.95,.1),V(.6,1.5,.15),V(.95,1.75,.2)]);const h=new T.Mesh(new T.TubeGeometry(c,50,.075,12),d);h.castShadow=true;Va.add(h);link(cy(w,Va),V(.95,1.75,.2),V(1.0,.35,.75),.05);rb(r,.5,.1,.2,.04,1.0,.1,.82,Va);for(const s of[-1,1]){el(M(0xffffff,.2),s*.15-.05,.52,.42,.1,.12,.06,Va);el(pu,s*.15-.05,.52,.475,.045,.055,.02,Va)}}
/* dia: quintal */
const Dy=mk('day');gnd(Dy,0x68bf4e,1.3,0,52);{const tr=M(0x7a4f2c,.9),l1=M(0x3f9d46,.85),l2=M(0x62bf55,.85);[[-2.9,-3.8,1.15],[3.2,-5,1.4],[5.8,-10,1.8]].forEach(([x,z,s])=>{link(cy(tr,Dy),V(x,-.2,z),V(x,1.5*s,z),.16*s);[[0,2.1,.85],[-.5,1.7,.6],[.52,1.75,.62],[.1,1.6,.6]].forEach(([a,c,r],k)=>el(k%2?l1:l2,x+a*s,c*s,z+(k-1)*.12,r*s,r*s*.9,r*s,Dy))});const wm=M(0xfff3e2,.7),rm=M(0xe8553f,.7);rb(wm,1.9,1.5,1.5,.04,-3.3,.75,-8,Dy);const rf=new T.Mesh(new T.ConeGeometry(1.7,1.0,4),rm);rf.rotation.y=Math.PI/4;rf.position.set(-3.3,2.0,-8);Dy.add(rf);rb(M(0x4a4f94),.42,.8,.05,.02,-3.3,.45,-7.24,Dy);for(let i=0;i<9;i++){rb(wm,.13,.72,.06,.03,1.2+i*.32,.36,-2.4-i*.12,Dy)}const cm=new T.MeshStandardMaterial({color:0xffffff,roughness:1,emissive:0xffffff,emissiveIntensity:.25});[[6,14,-36,1.8],[-5,11.2,-42,1.4]].forEach(([x,y,z,s])=>{for(let k=0;k<5;k++)el(cm,x+(k-2)*1.05*s,y+(k%2)*.35*s,z,s*(1.1-.14*Math.abs(k-2)),s*.7,s*.7,Dy).castShadow=false})}
/* espaço */
const X=mk('space');const ear=pl(earT,X,{emissiveMap:lavaE,emissive:0xffffff,emissiveIntensity:0});const atm=glow(0x4aa0ff,2.75,ear,0,0,0,.35);const jup=pl(jupT,X),sat=pl(satT,X),mar=pl(marT,X),ura=el(M(0x8fe6e8,.6),0,0,0,1,1,1,X),nep=el(M(0x3f6ef0,.6),0,0,0,1,1,1,X),plu=el(M(0xd9b99a,.8),0,0,0,1,1,1,X);
const ringG=new T.Group();sat.add(ringG);[[1.25,1.5,0xb79a6a,.55],[1.52,1.92,0xe9d3a0,.9],[1.98,2.25,0xcdb283,.75]].forEach(([a,c,k,q])=>ringG.add(new T.Mesh(new T.RingGeometry(a,c,96),new T.MeshBasicMaterial({color:k,side:2,transparent:true,opacity:q}))));ringG.rotation.x=Math.PI/2;
const sun=new T.Mesh(SG,new T.MeshBasicMaterial({color:0xffe9a0,toneMapped:false}));X.add(sun);const sunG=glow(0xffb030,1,X);
const suns=[...Array(10)].map(()=>{const g=new T.Group();X.add(g);const q=new T.Mesh(SG,new T.MeshBasicMaterial({color:0xffdc80,toneMapped:false}));q.scale.setScalar(.2);g.add(q);glow(0xffa020,1.15,g,0,0,0,.8);return g});
const orb=[...Array(6)].map(()=>{const q=new T.Mesh(new T.TorusGeometry(1,.006,8,160),new T.MeshBasicMaterial({color:0x9fb0ff,transparent:true,opacity:.6}));q.rotation.x=Math.PI/2;X.add(q);return q});
const hab=new T.Mesh(new T.RingGeometry(.82,1.18,96),new T.MeshBasicMaterial({color:0x35e07a,transparent:true,opacity:.38,side:2,depthWrite:false}));hab.rotation.x=-Math.PI/2;X.add(hab);
const xc=[0,1,2,3,4,5].map(()=>comet(X,.5));
const deb=[...Array(150)].map((_,i)=>{const q=new T.Mesh(new T.DodecahedronGeometry(1,0),M([0x9a8a90,0x7c7f9a,0xb99a7a][i%3],.9));X.add(q);return q});
const duck=new T.Group();X.add(duck);{const y=M(0xffd21f,.35,{emissive:0x7a5a00,emissiveIntensity:.5}),r=M(0xff7a1a,.4);el(y,0,.1,0,.2,.13,.14,duck);el(y,.12,.29,0,.1,.1,.095,duck);el(r,.23,.28,0,.055,.025,.05,duck);el(pu,.17,.33,.075,.016,.016,.01,duck);const q=new T.Mesh(new T.ConeGeometry(.07,.16,12),y);q.position.set(-.19,.17,0);q.rotation.z=.9;duck.add(q)}
/* céu a,b, estrelas, nebulosa, luz, int, pos, hemi c, g, int, env, fog */
const CF={hill:[0x120a3a,0x5a2f86,1.5,1.0,0xc9b8ff,2.6,-3.5,6,5,0x9a8cff,0x2c4a4a,1.0,.2,[0x4a2f7a,9,40]],
dark:[0x01020a,0x060a1e,1.3,.3,0x9fb8ff,.8,-3,6,4,0x3a4a90,0x0a1020,.6,.07,[0x050818,6,26]],
ice:[0x2f66c8,0xbfe2ff,.2,0,0xe6f4ff,2.4,-3,6,5,0xcfe8ff,0x7fa8e0,.8,.3,[0xb4d8fa,6,28]],
fry:[0xf08a2c,0xffd98a,0,0,0xffe2a0,3.4,3,7,4,0xffd9a0,0xb85a20,1.0,.25,[0xf6b860,7,32]],
magma:[0x140410,0x8a1f14,.7,.3,0xffa070,1.8,-3,5,5,0xff7a40,0xff4a10,1.1,.12,[0x5a140e,6,24]],
stage:[0x4a35c8,0xb79bff,0,0,0xfff2e0,2.8,-3,6,5,0xe6dcff,0x7a66e0,.8,.35,null],
day:[0x2f8fea,0xc6ecff,0,0,0xfff2d8,2.3,-3.2,6,4.5,0xd4ecff,0x9fcf7a,.65,.3,[0xc6ecff,22,80]],
space:[0x04031a,0x0d0828,1.7,1.5,0xfff3e0,3.3,-4,4,5,0x8899ff,0x221a44,.25,.07,null]};
const E_={happy:{b:.012,r:.0,w:.16,s:.055,e:1},smug:{b:-.01,r:.12,w:.14,s:.05,e:.86},shock:{b:.05,r:.1,w:.1,s:-.01,e:1.13},worry:{b:.03,r:-.38,w:.12,s:-.05,e:1.05},flat:{b:-.025,r:0,w:.1,s:-.004,e:.72},angry:{b:-.03,r:.42,w:.13,s:-.02,e:.92}};
/* CENAS: c início, d fim, B buraco [x,y,z,einstein] início e fim */
const SH=[
{s:'hill',c:[.3,.9,6.6,0,1.95,0],d:[.2,.95,6.1,0,1.95,0],p:'panic',x:'shock',nN:1,B:[.6,12,-36,3.4],Be:[-.2,11.4,-36,4.4]},
{s:'space',k:'suns',c:[0,0,9,0,-.35,0],d:[0,0,8.2,0,-.35,0],B:[0,.3,0,.85]},
{s:'hill',c:[-.4,1.6,4.6,0,1.5,0],d:[-.2,1.6,4.0,0,1.5,0],p:'measure',x:'happy',nN:1,B:[5.0,9.8,-36,1.7]},
{s:'space',k:'nina',c:[0,0,6.2,0,-.2,0],d:[.1,0,5.6,0,-.2,0],B:[.55,.75,-4,.9],Be:[-.35,.75,-4,1.0],N:[0,-.15,1,1.5]},
{s:'hill',c:[.7,1.3,6.0,-.15,1.6,0],d:[.5,1.3,5.5,-.1,1.6,0],p:'pointL',x:'worry',N:[.72,2.35,-.2,1],look:[-.5,.5],B:[-8,11,-36,1.6]},
{s:'space',k:'outer',c:[0,9.4,8,0,0,.75],d:[0,9.0,7.4,0,0,.65],B:[1.6,0,-2.3,.38],Be:[1.2,0,-1.95,.46]},
{s:'space',k:'comets',c:[0,.2,8.2,0,0,0],d:[.2,.3,7.6,0,0,0],B:[.75,1.35,-9,1.0]},
{s:'hill',k:'umb',c:[-.4,1.2,6.9,.14,1.85,0],d:[-.2,1.3,6.2,.14,1.8,0],p:'umb',x:'smug',nN:1,B:[-2.6,13.2,-36,1.6]},
{s:'space',k:'saturn',c:[0,.2,8.6,0,0,0],d:[-.3,.2,7.8,0,0,0],B:[2.6,2.0,-4,.9],Be:[-.2,1.45,-4,1.05]},
{s:'space',k:'hab',c:[0,6.6,5.6,0,0,.55],d:[0,6.4,5.3,0,0,.55],B:[1.35,0,-1.85,.32],Be:[1.05,0,-1.55,.4]},
{s:'ice',k:'split',c:[.2,1.6,5.2,0,1.5,0],d:[0,1.6,4.6,0,1.5,0],p:'hug',x:'worry',nN:1},
{s:'space',k:'orbit',c:[0,3.4,8.2,0,-.2,0],d:[0,2.9,7.8,0,-.2,0],B:[0,.35,0,.95]},
{s:'space',k:'drain',c:[0,1.7,6.0,0,1.55,0],d:[.1,1.7,5.4,0,1.55,0],p:'float',x:'shock',nN:1,B:[.1,3.5,-8,1.6]},
{s:'space',k:'melt',c:[0,0,7.6,0,-.25,0],d:[.1,0,6.7,0,-.25,0],B:[-1.7,2.6,-7,1.1],Be:[-1.1,2.3,-7,1.4]},
{s:'magma',c:[.4,1.4,5.6,0,1.6,0],d:[.2,1.5,4.7,0,1.6,0],p:'panic',x:'shock',nN:1,B:[1.4,12,-36,4.2]},
{s:'stage',k:'vac',c:[.5,1.7,5.8,.1,1.3,0],d:[.2,1.6,5.4,.1,1.3,0],N:[-.42,2.2,.1,1.1]},
{s:'space',k:'swap',c:[0,6.0,6.4,0,0,.55],d:[0,5.6,6.0,0,0,.5]},
{s:'hill',g:'dark',k:'cold',c:[.3,1.6,4.8,0,1.5,0],d:[.1,1.6,4.1,0,1.5,0],p:'hug',x:'flat',scarf:1,nN:1,B:[-3.2,10.1,-36,1.3]},
{s:'space',k:'far',c:[0,0,9,0,0,0],d:[0,0,8.4,0,0,0]},
{s:'day',c:[.5,1.5,5.8,.05,1.5,0],d:[.2,1.6,5.0,.05,1.5,0],p:'you',x:'happy',N:[-.62,2.42,-.4,1]},
{s:'day',c:[-.2,1.6,5.0,0,1.45,0],d:[0,1.65,4.2,0,1.48,0],p:'shrug',x:'happy',nN:1}];
const st=L.map((l,i)=>i?l.t-.12:0);st.push(D.frames/D.fps);

const cc=(a,b,k)=>new T.Color(a).lerp(new T.Color(b),k);
const o=document.getElementById('o').getContext('2d');await Promise.all([800,900].map(w=>document.fonts.load(w+' 80px Poppins')));
const caps=L.map(l=>{const w=l.x.split(' '),tot=w.reduce((a,x)=>a+x.length+1.5+(/[.?!,]$/.test(x)?3:0),0);let a=0;const r=w.map(x=>{const n=x.length+1.5+(/[.?!,]$/.test(x)?3:0),q={x,a:l.t+a/tot*l.d,b:l.t+(a+n)/tot*l.d};a+=n;return q});const g=[];let c=[];r.forEach((q,i)=>{c.push(q);const n=c.reduce((s,y)=>s+y.x.length+1,0);if(n>=15||c.length==4||/[.?!]$/.test(q.x)||i==r.length-1){g.push(c);c=[]}});return g});
function txt(s,x,y,f,fill,sw=16,al='center'){o.font=f;o.textAlign=al;o.lineJoin='round';o.strokeStyle='#0a0722';o.lineWidth=sw;o.strokeText(s,x,y);o.fillStyle=fill;o.fillText(s,x,y)}
function pill(s,y,k=1,bg='#ff3d5a',fs=58){o.save();o.font=`800 ${fs}px Poppins`;const w=o.measureText(s).width+70;o.translate(W/2,y);o.scale(k,k);o.fillStyle=bg;o.beginPath();o.roundRect(-w/2,-fs*.85,w,fs*1.7,fs*.42);o.fill();o.fillStyle='#fff';o.textAlign='center';o.fillText(s,0,fs*.35);o.restore()}
const pop=x=>x<=0?0:x<.18?1.12*ss(0,.18,x):mix(1.12,1,ss(.18,.3,x));
function captions(i,t){const g=caps[i];let c=g.find((c,j)=>t<(j<g.length-1?g[j+1][0].a:st[i+1])&&t>=c[0].a-.12);if(!c)return;const fs=82;o.font=`900 ${fs}px Poppins`;const ls=[[]];let w=0;c.forEach(q=>{const m=o.measureText(q.x+' ').width;if(w+m>900&&ls.at(-1).length){ls.push([]);w=0}ls.at(-1).push([q,m]);w+=m});const k=pop(t-c[0].a+.12);o.save();o.translate(W/2,1390);o.scale(k,k);ls.forEach((l,j)=>{let x=-(l.reduce((s,q)=>s+q[1],0)-o.measureText(' ').width)/2;l.forEach(([q,m])=>{txt(q.x,x,j*98,`900 ${fs}px Poppins`,t>=q.a-.03&&t<q.b+.03?(L[i].w=='z'?'#ffd23d':'#5cf2ff'):'#fff',18,'left');x+=m})});o.restore()}
function qbox(a,k){o.save();o.translate(W/2,262);o.scale(k,k);o.shadowColor='rgba(5,3,25,.45)';o.shadowBlur=30;o.shadowOffsetY=10;o.fillStyle='#fff';o.beginPath();o.roundRect(-450,-118,900,300,48);o.fill();o.shadowColor='transparent';o.fillStyle='#ff3d5a';o.beginPath();o.roundRect(-255,-165,510,88,44);o.fill();o.textAlign='center';o.fillStyle='#fff';o.font='800 46px Poppins';o.fillText('PERGUNTA DO DIA',0,-104);o.fillStyle='#1c1440';o.font='900 72px Poppins';o.fillText('E se um buraco negro',0,28);o.fillText('passasse aqui perto?',0,124);o.restore()}
const pv=new T.Vector3();function lab(s,x,y,z,k,c='#fff',dy=-46){if(k<=0)return;pv.set(x,y,z).project(cam);o.save();o.translate((pv.x+1)*W/2,(1-pv.y)*H/2+dy);o.scale(k,k);txt(s,0,0,'800 44px Poppins',c,12);o.restore()}
/* FRAME */
window.draw=(f,cover)=>{const t=f/D.fps;let i=0;while(i<SH.length-1&&t>=st[i+1])i++;const s=SH[i],a=t-st[i],du=st[i+1]-st[i],u=cl(a/du),k=s.k,e=u*(1.6-.6*u),env=(D.env[f]||0)*.6+(D.env[f+1]||0)*.4;const LB=[];
 const fry=k=='split'&&a>1.12,sc=fry?'fry':s.s;for(const n in sets)sets[n].visible=n==sc;const talkZ=L[i].w=='z'&&t>=L[i].t-.03&&t<L[i].t+L[i].d,talkN=L[i].w=='n'&&t>=L[i].t-.03&&t<L[i].t+L[i].d;
 const far=s.s=='space'?1:1.24,punch=.16*Math.exp(-(fry?a-1.12:a)*7);const cp=s.c.map((v,j)=>mix(v,s.d[j],e));const po=V(cp[0],cp[1],cp[2]),lo=V(cp[3],cp[4],cp[5]);po.sub(lo).multiplyScalar(far).add(lo);const hw=po.distanceTo(lo)*.1613;po.lerp(lo,punch);
 const sk=(i==0?.025:0)+(i==8?.012:0)+(k=='melt'?.02*u:0)+(s.s=='magma'?.022:0);po.x+=Math.sin(t*61)*sk+Math.sin(t*.9)*.02;po.y+=Math.cos(t*53)*sk;cam.position.copy(po);cam.lookAt(lo);cam.updateMatrixWorld();sky.position.copy(cam.position);
 const c=CF[s.g||sc];U.a.value.set(c[0]);U.b.value.set(c[1]);U.s.value=c[2];U.n.value=c[3];U.t.value=t;U.rc.value.set(s.g=='dark'?0x6f86d8:0xffcf98);key.color.set(c[4]);key.intensity=c[5];key.position.set(c[6],c[7],c[8]);key.target.position.set(0,1,0);hemi.color.set(c[9]);hemi.groundColor.set(c[10]);hemi.intensity=c[11];S.environmentIntensity=c[12];S.fog=c[13]?new T.Fog(c[13][0],c[13][1],c[13][2]):null;rim.color.set(s.s=='hill'?0xffb070:c[1]);rim.intensity=1.5;lamp.intensity=0;nl.intensity=0;
 BH.visible=false;U.be.value=0;if(s.B){const q=s.B.map((v,j)=>s.Be?mix(v,s.Be[j],e):v);hole(...q)}
 Z.visible=!!s.p;Z.position.set(0,0,0);Z.rotation.set(0,0,0);Z.scale.setScalar(1);N.visible=!!s.N||(!s.nN&&s.s!='space');N.scale.setScalar(1);Um.visible=k=='umb';Tl.visible=i!=7;
 if(N.visible){if(s.N){N.position.set(s.N[0],s.N[1],s.N[2]);N.scale.setScalar(s.N[3])}else N.position.set(lo.x+hw*.98-.42,2.5,-.3)}
 if(s.s=='hill'){hg.material.color.set(s.g=='dark'?0x39495e:0x4a7a58);hc.forEach((g,j)=>{g.visible=k=='umb';const v=(h2(j,3)+t*.55)%1;g.position.set(mix(-1.6,2.2,j/4)+(1-v)*3-1.2,9.5-v*8.5,-7-j*1.3);g.rotation.z=-.44})}
 if(sc=='ice'){const p=snow.q.geometry.attributes.position;for(let j=0;j<snow.n;j++){p.array[j*3]=((snow.b[j*3]+4+t*2.2)%8)-4;p.array[j*3+1]=((snow.b[j*3+1]-t*1.6)%5+5)%5}p.needsUpdate=true}
 if(s.s=='magma'){lavP.forEach((q,j)=>q.material.opacity=.8+.2*Math.sin(t*4+j));jets.forEach((q,j)=>{const w=[[-2.2,-3],[2.3,-4],[.3,-8]][j%3],v=(h2(j,3)+t*.75)%1,an=h2(j,6)*6.28;q.position.set(w[0]+Math.cos(an)*v*1.1,.2+v*6.4-v*v*6.2,w[1]+Math.sin(an)*v*.6);q.scale.setScalar(.65*(1-v*.6));q.material.opacity=1-v*.6})}
 if(k=='vac')Va.rotation.set(0,-.3+Math.sin(t*.8)*.12,Math.sin(t*24)*.008);
 if(s.s=='space'){[ear,jup,sat,mar,ura,nep,plu,sun,sunG,hab,duck,...suns,...orb,...xc,...deb].forEach(q=>q.visible=false);ear.scale.setScalar(1);ear.rotation.set(.3,t*.25+2.2,.2);ear.material.emissiveIntensity=0;ear.material.map=earT;atm.material.color.set(0x4aa0ff);
  const setSun=(x,y,z,r)=>{sun.visible=sunG.visible=r>.01;sun.position.set(x,y,z);sun.scale.setScalar(Math.max(r,.001));sunG.position.copy(sun.position);sunG.scale.setScalar(r*7)};
  const O=(j,r,cx=0,cz=0)=>{orb[j].visible=true;orb[j].position.set(cx,0,cz);orb[j].scale.set(r,r,1)};const put=(q,x,y,z,r)=>{q.visible=true;q.position.set(x,y,z);q.scale.setScalar(r)};
  if(k=='suns'){const v=ss(.12,.42,u);suns.forEach((g,j)=>{const n=j/10*6.283+t*.55+v*2.2,r=mix(1.12,.2,v);g.visible=v<.98;g.position.set(Math.cos(n)*r,.3+Math.sin(n)*r,.35);g.scale.setScalar(mix(1,.15,v))})}
  if(k=='outer'){setSun(0,0,0,.13);[.45,.75,1.1,1.42,1.75].forEach((r,j)=>O(j,r));const w=ss(.35,1,u),pu_=(q,r,n,sz,m,nm)=>{const n2=n+t*.1;let x=Math.cos(n2)*r,z=Math.sin(n2)*r;const dx=BH.position.x-x,dz=BH.position.z-z;x+=dx*m*w;z+=dz*m*w;put(q,x,0,z,sz);LB.push([nm,x,0,z,pop(a-(nm=='PLUTÃO'?.3:2.2)),nm=='PLUTÃO'?'#ffe0c0':'#9ff0ff',-50])};put(jup,Math.cos(2.4+t*.3)*.45,0,Math.sin(2.4+t*.3)*.45,.09);put(sat,Math.cos(.6+t*.2)*.75,0,Math.sin(.6+t*.2)*.75,.07);pu_(plu,1.75,-4.1,.045,.1,'PLUTÃO');pu_(ura,1.1,-2.95,.085,.24,'URANO');pu_(nep,1.42,-2.0,.085,.28,'NETUNO')}
  if(k=='comets'){put(ear,-.25,-.75,0,.62);xc.forEach((g,j)=>{const v=((h2(j,5)+a*.42)%1.0);g.visible=true;const x=mix(1.2+(h2(j,1)-.5)*2.4,-.2+(h2(j,2)-.5)*3.2,v),y=mix(2.6,-1.8,v);g.position.set(x,y,mix(-6,2.2+h2(j,4)*.8,v)*(j%2?1:.7)-(j%2?0:1.4));g.scale.setScalar(mix(.35,.9,v));g.rotation.z=-.42})}
  if(k=='saturn'){put(sat,mix(.1,.3,e),-.55,0,.62);sat.rotation.set(.42,t*.4,-.25-.35*ss(.3,1,u));deb.slice(0,60).forEach((q,j)=>{const v=(h2(j,2)+t*.22)%1;q.visible=true;const n=h2(j,1)*6.28;q.position.set(.3+Math.cos(n)*1.25,mix(-.55+Math.sin(n)*.4,1.5,v*v*.7),Math.sin(n)*.5-v*2);q.scale.setScalar((.012+.022*h2(j,3))*(1-v*.5));q.rotation.set(t+j,t,0)})}
  if(k=='hab'){setSun(0,0,0,.2);hab.visible=true;hab.scale.setScalar(1);hab.material.opacity=.4;O(0,1);const w=ss(.3,.95,u),n=2.75-u*1.35;const r=mix(1,1.55,w),x=Math.cos(n)*r,z=Math.sin(n)*r*.95;put(ear,x,.05,z,.15);LB.push(['TERRA',x,.05,z,pop(a-.2),w>.45?'#ff9a8a':'#fff',-70])}
  if(k=='orbit'){setSun(-1.05,2.35,-6,.42);const n=1.0+t*1.5,r=1.02;put(ear,Math.cos(n)*r,.35+Math.sin(n)*.0,Math.sin(n)*r,.3);O(0,r);orb[0].position.y=.35;put(jup,1.15,-2.15,-3,.55);jup.rotation.set(.1,t*.3+4,.1)}
  if(k=='drain'){deb.forEach((q,j)=>{q.visible=true;const v=(h2(j,1)+t*.1)%1,r=mix(3.6,.9,v),n=h2(j,2)*6.28+t*(.5+1.3/r);q.position.set(.1+Math.cos(n)*r,3.5+Math.sin(n)*r*.85,-8+Math.sin(n)*r*.4);q.scale.setScalar(.02+.07*h2(j,3));q.rotation.set(t+j,t*.7,0)});const n=2.55-a*.2;duck.visible=true;duck.position.set(.1+Math.cos(n)*2.05,2.75+Math.sin(n)*1.3,-6.2);duck.scale.setScalar(1.05);duck.rotation.set(0,-.3,.5+a*.9)}
  if(k=='melt'){const w=ss(.05,.5,u),m=ss(.45,.85,u);put(ear,.1,-.1,0,.92);const an=.62;ear.rotation.set(0,0,an);ear.scale.set(.92*(1-.1*w),.92*(1+.27*w),.92*(1-.1*w));ear.material.emissiveIntensity=2.4*m;ear.material.map=m>.55?rockT:earT;atm.material.color.set(m>.4?0xff5a20:0x4aa0ff);put(mar,1.62,1.2,-3.5,.36);mar.rotation.y=t*.4}
  if(k=='swap'){const w=ss(.3,.42,u);setSun(0,0,0,.34*(1-w));if(w>.4){hole(0,0,0,.34*ss(.4,1,w))}O(0,1.08);const n=2.6-t*.85;put(ear,Math.cos(n)*1.08,.03,Math.sin(n)*1.08,.16);key.intensity=mix(3.3,.9,w);LB.push(['TERRA',ear.position.x,.03,ear.position.z,pop(a-.3),'#fff',-74])}
  if(k=='far'){put(ear,0,-1.05,1,.62);hole(.35,1.55,-6,.36);setSun(-.55,1.75,-6,.12);deb.slice(0,34).forEach((q,j)=>{q.visible=false})}
  if(k=='drain'){Z.position.set(Math.sin(t*1.3)*.06,-.15+Math.sin(t*1.1)*.06,0);Z.rotation.set(0,Math.sin(t)*.2,.2+Math.sin(t*.9)*.15)}}
 // ze
 if(Z.visible){const cold=s.scarf?.55:sc=='ice'?ss(0,.6,a)*.8:0,hot=sc=='fry'?.75:s.s=='magma'?.3:0,sh=cold>0;let x=E_[fry?'shock':s.x],p=P[fry?'cheeks':s.p];if(s.p=='panic')p=p.map((q,j)=>j==1||j==3?[q[0],q[1]+Math.sin(t*15+j)*.05,q[2]]:q);
  if(s.p=='measure'){const w=.62-.42*ss(0,1.4,a);p=p.map((q,j)=>j==1?[-w,q[1],q[2]]:j==3?[w,q[1],q[2]]:q)}
  const en=ss(0,.16,a);p=p.map((q,j)=>Array.isArray(q)?q.map((v,m)=>mix(P.idle[j][m],v,.35+.65*en)):q);
  arms(p,t,sh);const br=Math.sin(t*2.4)*.008;body.scale.set(1-br*.5,1+br,1);HD.position.y=1.72+br*1.5+(talkZ?env*.03:0);const lk=s.look||[0,0];HD.rotation.set(-lk[1]*.22+(talkZ?Math.sin(t*6)*.025:0),lk[0]*.45+Math.sin(t*1.1)*.03,Math.sin(t*1.7)*.03+(sh?Math.sin(t*47)*.012:0));
  LG.forEach(l=>{const w=k=='drain'?.12:0;link(l.a,V(l.s*.18,.5,0),V(l.s*(.2+w),.16,.02),.145);l.b.position.x=l.s*(.21+w);l.b.rotation.x=k=='drain'?Math.sin(t*3+l.s)*.35:0});
  const bl=(t*.37+.13)%1<.045||(t*.61+.4)%1<.03?.1:1;eyes.forEach(([g,q])=>{g.scale.y=x.e*bl;g.scale.x=mix(1,x.e,.5);q.position.set(lk[0]*.045,lk[1]*.045,0)});brows.forEach((q,j)=>{const m=j?1:-1;q.position.y=.215+x.b+(talkZ?env*.012:0);q.rotation.z=Math.PI/2+m*x.r});
  mouth(x.w*(talkZ?1-env*.18:1),x.s,talkZ?.012+env*.12:x==E_.shock?.07:x==E_.happy?.05:0);ball.scale.setScalar(.055*(1+.12*Math.sin(t*8)));cheek.forEach(q=>q.visible=false);
  const tint=q=>new T.Color(q).lerp(new T.Color(0xe8402a),hot*.62).lerp(new T.Color(0x5b9fe0),cold*.6);skin.color.copy(tint(0xc17a49));nose.material.color.copy(tint(0xb06838));scf.visible=!!s.scarf;if(s.scarf)lamp.intensity=1.6;if(s.s=='hill')lamp.intensity=Math.max(lamp.intensity,.5)}
 if(N.visible){nl.intensity=.5;N.position.y+=Math.sin(t*2.3)*.045;N.lookAt(cam.position.x*.6,cam.position.y,cam.position.z);N.rotation.z+=Math.sin(t*1.9)*.07;nb.forEach((q,j)=>{const v=talkN?.02+env*.075*(.5+.5*Math.sin(t*31+j*1.7)):.012;q.scale.set(.02,v,.012)});const q=(t*.43)%1<.04?.15:1;ne.forEach(m=>m.scale.y=.045*q)}
 R.render(S,cam);o.drawImage(R.domElement,0,0,W,H);
 const vg=o.createRadialGradient(W/2,H*.45,H*.3,W/2,H*.5,H*.72);vg.addColorStop(0,'rgba(5,3,25,0)');vg.addColorStop(1,'rgba(5,3,25,.42)');o.fillStyle=vg;o.fillRect(0,0,W,H);
 if(cover){txt(cover[0],W/2,1420,`900 ${cover[2]||140}px Poppins`,'#fff',30);txt(cover[1],W/2,1580,`900 ${cover[3]||150}px Poppins`,'#ffd23d',32);return}
 LB.forEach(q=>lab(...q));
 if(i==1&&a>2.3){const kk=ss(2.3,2.7,a),R0=205;o.save();o.strokeStyle='#ffd23d';o.lineWidth=10;o.lineCap='round';o.beginPath();o.moveTo(W/2-R0*kk,1120);o.lineTo(W/2+R0*kk,1120);for(const m of[-1,1]){o.moveTo(W/2+m*R0*kk,1090);o.lineTo(W/2+m*R0*kk,1150)}o.stroke();o.restore();const q=pop(a-2.6);if(q>0){o.save();o.translate(W/2,1225);o.scale(q,q);txt('~60 km',0,0,'900 84px Poppins','#ffd23d',18);o.restore()}}
 if(k=='vac'){const q=pop(a-1.0);if(q>0){o.save();o.translate(W/2+25,960);o.scale(q,q);o.lineCap='round';for(const[cw,w]of[['#fff',74],['#ff2440',50]]){o.strokeStyle=cw;o.lineWidth=w;o.beginPath();o.moveTo(-235,-235);o.lineTo(235,235);o.moveTo(235,-235);o.lineTo(-235,235);o.stroke()}o.restore()}}
 if(t<3.7)qbox(t,t<.3?mix(.9,1,ss(0,.3,t)):1-ss(3.5,3.7,t)*.999);
 if(i==1&&t>3.75)pill('MASSA DE 10 SÓIS',270,pop(t-3.8),'#d9741a',62);
 if(i==3)pill('NÃO EMITE LUZ',270,pop(a-.2),'#4a35c8',64);
 if(i==5)pill('ALÉM DE PLUTÃO',270,pop(a-.2),'#4a35c8',62);
 if(i==6)pill('COMETAS À VISTA',270,pop(a-.3),'#1f7fd0',62);
 if(i==8)pill('ÓRBITA DE SATURNO',270,pop(a-.8),'#c9720f',60);
 if(i==9){const w=ss(.3,.95,u)>.45;w?pill('FORA DA ZONA HABITÁVEL',270,1,'#d81e3f',52):pill('ZONA HABITÁVEL',270,pop(a-.4),'#1fa55a',60)}
 if(k=='split')fry?pill('OU FRITA?!',270,pop(a-1.12),'#e0481a',76):pill('CONGELA...',270,pop(a-.05),'#1f7fd0',76);
 if(i==11)pill('ÓRBITA DE JÚPITER',270,pop(a-.3),'#b06a38',60);
 if(i==13)a<2.9?pill('PERTO DE MARTE',270,pop(a-.1),'#b8431c',62):pill('CHÃO DE MAGMA',270,pop(a-2.9),'#d81e3f',66);
 if(i==15)pill('MITO!',270,pop(a-1.0),'#ff2440',88);
 if(i==16)pill('MESMA MASSA, MESMA ÓRBITA',270,pop(a-1.6),'#1fa55a',48);
 if(i==18)pill(`${Math.round(1500*ss(.9,2.9,a)).toLocaleString('pt-BR')} ANOS-LUZ`,270,pop(a-.5),'#4a35c8',70);
 if(i==19)pill('SEGUE O ZÉ',270,pop(a-.6)*(1+.03*Math.sin(t*7)),'#ff3d5a',78);
 if(i==20)pill('COMENTA AQUI EMBAIXO',270,pop(a-1.6),'#ff3d5a',54);
 captions(i,t)};
window.shots=st;window.frames=D.frames;window.ready=true;
