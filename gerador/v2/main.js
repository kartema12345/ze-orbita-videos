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
const sky=new T.Mesh(new T.SphereGeometry(150,32,24),new T.ShaderMaterial({side:1,depthWrite:false,toneMapped:false,uniforms:{a:{value:new T.Color()},b:{value:new T.Color()},s:{value:0},n:{value:0},t:{value:0}},vertexShader:'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec3 p;uniform vec3 a,b;uniform float s,n,t;float h(vec3 q){return fract(sin(dot(q,vec3(127.1,311.7,74.7)))*43758.5);}
float ns(vec3 q){vec3 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
void main(){vec3 d=normalize(p);vec3 c=mix(b,a,smoothstep(-.05,.55,d.y));float q=ns(d*3.+2.)*.5+ns(d*6.5)*.3+ns(d*13.)*.2;c+=n*(vec3(.30,.07,.42)*pow(q,3.)*1.6+vec3(.02,.14,.3)*pow(ns(d*4.+9.),3.));vec3 g=d*62.,i=floor(g);float r=h(i);if(r>.955){vec3 o=fract(g)-.5;c+=s*exp(-dot(o,o)*(26.+90.*h(i+3.)))*(.35+h(i+1.))*(.8+.2*sin(t*3.+r*900.));}gl_FragColor=vec4(c,1.);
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
const ice=new T.Mesh(new RB(1.86,2.62,1.5,5,.14),new T.MeshStandardMaterial({color:0x6cc4ff,transparent:true,opacity:.42,roughness:.15,emissive:0x1f8fe8,emissiveIntensity:.8,depthWrite:false}));{const e=new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(1.79,2.55,1.43)),new T.LineBasicMaterial({color:0xeafaff,transparent:true,opacity:.85}));ice.add(e)}ice.position.set(0,1.29,.05);Z.add(ice);
const icic=[];for(let i=0;i<8;i++){const q=new T.Mesh(new T.ConeGeometry(.026,.11+.1*h2(i,3),8),M(0xe8faff,.1,{emissive:0x9fd8ff,emissiveIntensity:.35}));q.geometry.rotateX(Math.PI);q.geometry.translate(0,-.05,0);const a=Math.PI*(1.14+i/7*.72),x=.43*Math.cos(a),y=-.02+.37*Math.sin(a);q.position.set(x,y,Math.sqrt(Math.max(.02,.385-x*x-y*y))+.035);HD.add(q);icic.push(q)}
/* texturas */
const satT=ptex((x,y,z)=>{const w=fb(x*3,y*8,z*3)-.5,b=Math.sin((y+w*.04)*17)*.5+.5;return lm([238,214,160],[196,160,104],b*.8)});
const uraT=ptex((x,y,z)=>lm([150,226,232],[186,244,242],fb(x*2,y*7,z*2)*1.4-.3));
const titT=ptex((x,y,z)=>lm([232,150,48],[250,188,88],fb(x*2,y*5,z*2)*1.5-.35));
const pl=(m,p)=>{const q=new T.Mesh(new T.SphereGeometry(1,64,48),new T.MeshStandardMaterial({map:m,roughness:.9}));p.add(q);return q};
const rings=(p,l)=>{const g=new T.Group();p.add(g);l.forEach(([a,b,c,o])=>{const q=new T.Mesh(new T.RingGeometry(a,b,96),new T.MeshBasicMaterial({color:c,side:2,transparent:true,opacity:o}));g.add(q)});return g};
/* chão */
function gnd(p,c,bump,cr=0,seed=1,o={}){const g=new T.PlaneGeometry(46,40,170,150);g.rotateX(-Math.PI/2);const a=g.attributes.position,C=[];for(let i=0;i<cr;i++){let x=(h2(i,seed)-.5)*24,z=-1.6-h2(i,seed+2)*15;C.push([x,z,.35+1.5*h2(i,seed+5)**2])}
 for(let i=0;i<a.count;i++){const x=a.getX(i),z=a.getZ(i)-9,r=Math.hypot(x,z),fl=ss(1,4,r);let y=(fb(x*.45+seed*3,z*.45+7,seed)-.5)*bump*(.2+fl)+(fb(x*3,z*3,seed,3)-.45)*.07;for(const[k,l,s]of C){const d=Math.hypot(x-k,z-l)/s;if(d<1.5)y+=d<1?(d*d-1)*.28*s+.1*s:.1*s*(1-(d-1)/.5)**2}a.setY(i,y)}
 g.computeVertexNormals();const m=M(c,.95,o),q=new T.Mesh(g,m);q.position.z=-9;q.receiveShadow=true;p.add(q);return q}
const rocks=(p,c,n,seed)=>{const m=M(c,.95);for(let i=0;i<n;i++){const q=new T.Mesh(new T.DodecahedronGeometry(1,1),m),a=q.geometry.attributes.position;for(let j=0;j<a.count;j++){const k=.75+.5*fb(a.getX(j)*1.3+i,a.getY(j)*1.3,a.getZ(j)*1.3);a.setXYZ(j,a.getX(j)*k,a.getY(j)*k,a.getZ(j)*k)}q.geometry.computeVertexNormals();const s=.1+.5*h2(i,seed)**2,x=(i%2?1:-1)*(1.0+h2(i,seed+1)*4.5);q.position.set(x,s*.25,.2-h2(i,seed+2)*8);q.scale.set(s*1.2,s,s);q.rotation.y=i;q.castShadow=q.receiveShadow=true;p.add(q)}};
// mercurio
const Me=mk('merc');gnd(Me,0x8d8580,1.1,34,3);rocks(Me,0x7a726d,12,4);{const q=new T.Mesh(SG,new T.MeshBasicMaterial({color:0xfffbe8,toneMapped:false}));q.position.set(-5.2,12.6,-40);q.scale.setScalar(2.6);Me.add(q);glow(0xffe7a8,17,Me,-5.2,12.6,-40)}
// venus
const Ve=mk('venus');gnd(Ve,0x8a4a22,1.3,0,8);rocks(Ve,0x5e3018,14,12);
const lavT=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d'),d=g.createImageData(256,256);for(let i=0;i<65536;i++){const x=i%256,y=i>>8,v=Math.abs(fb(x*.03,y*.03,3)-.48)*22,k=cl(1-v);d.data.set([255,120+90*k,30,255*k],i*4)}g.putImageData(d,0,0);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t})();
const lavP=[[-2.1,-1.6,2.4],[2.3,-2.6,3],[-.4,-5.5,4.5]].map(([x,z,s],i)=>{const q=new T.Mesh(new T.PlaneGeometry(s,s*.8),new T.MeshBasicMaterial({map:lavT,transparent:true,depthWrite:false,toneMapped:false}));q.rotation.set(-Math.PI/2,0,i*2);q.position.set(x,.2,z);Ve.add(q);return q});
const volc=(x,z,s)=>{const g=new T.CylinderGeometry(.5*s,2.3*s,2.7*s,40,16,true),p=g.attributes.position;for(let i=0;i<p.count;i++){const k=.85+.35*fb(p.getX(i)*1.2+x,p.getY(i)*1.2,p.getZ(i)*1.2);p.setX(i,p.getX(i)*k);p.setZ(i,p.getZ(i)*k)}g.computeVertexNormals();const q=new T.Mesh(g,M(0x6a3418,.95,{side:2}));q.position.set(x,1.1*s,z);Ve.add(q);glow(0xff6a10,2.6*s,Ve,x,2.55*s,z+.6*s,.95);return[x,2.5*s,z,s]};const vo=[volc(-3.4,-11,1.35),volc(4.2,-14,1.8)];
const smv=[...Array(24)].map((_,i)=>{const q=new T.Mesh(SG,new T.MeshStandardMaterial({color:0xc98a45,transparent:true,opacity:.5,roughness:1}));Ve.add(q);return q});
// marte
const Ma=mk('mars');gnd(Ma,0xc2592c,1.7,5,15);rocks(Ma,0x9a4522,18,21);
{const g=new T.Group();g.position.set(1.35,.16,-3.6);g.rotation.y=-.6;Ma.add(g);const m=M(0xe9e6df,.4),d=M(0x3b3f4a,.6);rb(m,1.1,.26,.7,.05,0,.52,0,g);rb(M(0x274a86,.25,{metalness:.4}),1.25,.03,.85,.01,0,.72,0,g);for(const x of[-.45,0,.45])for(const z of[-.42,.42]){const w=new T.Mesh(new T.CylinderGeometry(.17,.17,.13,20),d);w.rotation.x=Math.PI/2;w.position.set(x,.17,z);w.castShadow=true;g.add(w)}link(cy(m,g),V(.4,.7,.1),V(.4,1.3,.1),.03);rb(m,.26,.16,.16,.03,.4,1.36,.1,g);el(pu,.46,1.36,.19,.045,.045,.02,g)}
const dust=(()=>{const n=260,g=new T.BufferGeometry(),b=[];for(let i=0;i<n;i++)b.push(rnd()*9-4.5,rnd()*5,rnd()*7-4);g.setAttribute('position',new T.BufferAttribute(new Float32Array(b),3));const q=new T.Points(g,new T.PointsMaterial({color:0xffc79a,size:.06,map:glowT,transparent:true,opacity:.7,depthWrite:false}));q.frustumCulled=false;S.add(q);return{q,b,n}})();
// nuvens (gigantes)
const Cl=mk('cloud');const puM=[0,1,2].map(()=>new T.MeshStandardMaterial({color:0xffffff,roughness:1}));const puffs=[...Array(26)].map((_,i)=>{const g=new T.Group();Cl.add(g);for(let k=0;k<5;k++){const s=.35+.5*h2(i,k+20);el(puM[i%3],(k-2)*.5,(h2(i,k+30)-.5)*.3,(h2(i,k+40)-.5)*.5,s*1.1,s*.72,s*.8,g).castShadow=false}return g});
const strk=[...Array(60)].map((_,i)=>{const q=new T.Mesh(BG,new T.MeshBasicMaterial({color:0xe6f3ff,transparent:true,opacity:.5}));Cl.add(q);return q});
const stink=[...Array(18)].map(()=>{const q=new T.Sprite(new T.SpriteMaterial({map:glowT,color:0x9ad63a,transparent:true,opacity:.5,depthWrite:false}));S.add(q);return q});
// espaço
const X=mk('space');const jup=pl(jupT,X),sat=pl(satT,X),ura=pl(uraT,X),tit=pl(titT,X);const satR=rings(sat,[[1.25,1.5,0xb79a6a,.55],[1.52,1.92,0xe9d3a0,.9],[1.98,2.25,0xcdb283,.75]]);satR.rotation.x=Math.PI/2;const uraR=rings(ura,[[1.62,1.65,0xcfeef2,.6],[1.85,1.9,0xcfeef2,.8]]);uraR.rotation.x=Math.PI/2;const titG=glow(0xffa030,2.7,tit,0,0,0,.4);
// titã
const Ti=mk('titan');gnd(Ti,0x8a5524,1.3,0,31);{const m=M(0xb98a55,.55);for(let i=0;i<34;i++){const s=.07+.2*h2(i,51);const x=(i%2?1:-1)*(.75+h2(i,52)*4);el(m,x,s*.3,.7-h2(i,53)*6,s*1.35,s*.7,s,Ti)}}
const lake=new T.Mesh(new T.CircleGeometry(1,64),new T.MeshStandardMaterial({color:0x2a1608,roughness:.06,metalness:.5}));lake.rotation.x=-Math.PI/2;lake.scale.set(6.5,2.5,1);lake.position.set(-1.2,.22,-6.2);Ti.add(lake);
for(const[x,z,s]of[[-5,-15,3.4],[3.5,-17,4.2],[8,-13,2.6]]){const q=new T.Mesh(new T.ConeGeometry(s*1.5,s,40,10),M(0x7a4a20,1));const p=q.geometry.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,p.getY(i)+(fb(p.getX(i),p.getZ(i),s)-.5)*1.2);q.geometry.computeVertexNormals();q.position.set(x,s*.4,z);Ti.add(q)}
const duck=new T.Group();Ti.add(duck);{const y=M(0xffd21f,.35),r=M(0xff7a1a,.4);el(y,0,.1,0,.2,.13,.14,duck);el(y,.12,.29,0,.1,.1,.095,duck);el(r,.23,.28,0,.055,.025,.05,duck);el(pu,.17,.33,.075,.016,.016,.01,duck);const q=new T.Mesh(new T.ConeGeometry(.07,.16,12),y);q.position.set(-.19,.17,0);q.rotation.z=.9;duck.add(q)}
// terra
const Te=mk('earth');gnd(Te,0x5fb84a,1.5,0,41);{const tr=M(0x7a4f2c,.9),l1=M(0x3f9d46,.85),l2=M(0x56b552,.85);[[-2.7,-3.4,1.1],[3.0,-4.4,1.3],[-4.6,-8,1.6],[5.2,-9,1.7]].forEach(([x,z,s],i)=>{link(cy(tr,Te),V(x,-.2,z),V(x,1.5*s,z),.16*s);[[0,2.1,.85],[-.5,1.7,.6],[.52,1.75,.62],[.1,1.6,.6]].forEach(([a,b,r],k)=>el(k%2?l1:l2,x+a*s,b*s,z+(k-1)*.12,r*s,r*s*.9,r*s,Te))});
 for(let i=0;i<46;i++){const x=(i%2?1:-1)*(.7+h2(i,61)*3.4),z=.9-h2(i,62)*4,y=.03,c=[0xffffff,0xff6f91,0xffd23d,0x9b7bff][i%4];link(cy(l1,Te),V(x,y-.1,z),V(x,y+.2,z),.012);const m=M(c,.6);for(let k=0;k<5;k++){const a=k*1.257;el(m,x+Math.cos(a)*.05,y+.22+Math.sin(a)*.05,z,.034,.034,.02,Te)}el(M(0xffb020),x,y+.22,z+.012,.028,.028,.02,Te)}
 const cm=new T.MeshStandardMaterial({color:0xffffff,roughness:1,emissive:0xffffff,emissiveIntensity:.25});[[-6,13,-34,1.6],[6,15.5,-38,1.9],[1,10.6,-42,1.3]].forEach(([x,y,z,s])=>{for(let k=0;k<5;k++)el(cm,x+(k-2)*1.05*s,y+(k%2)*.35*s,z,s*(1.1-.14*Math.abs(k-2)),s*.7,s*.7,Te).castShadow=false})}
/* config por cenário: céu a,b, estrelas, nebulosa, luz, hemi, env, fog */
const CF={merc:[0x020207,0x0c0b12,1.5,.12,0xfff3da,4.3,-4,6.5,4.5,0xaab0d0,0x6b625c,.5,.14,null],
venus:[0xd87a1e,0xf7b84e,0,0,0xffd08a,2.3,-2,7,4,0xffc070,0x9a4a18,1.0,.2,[0xeda040,6,30]],
mars:[0xc98a5c,0xf3c79a,0,0,0xffe6cc,2.7,-4,6,4.5,0xffd9b8,0xa84c24,.9,.25,[0xe9b48a,10,48]],
titan:[0xb06410,0xe89a34,0,0,0xffc070,1.9,-3,6,4,0xffb050,0x6a3a12,.95,.18,[0xd98a2c,5.5,25]],
earth:[0x2f8fea,0xc6ecff,0,0,0xfff2d8,2.3,-3.2,6,4.5,0xd4ecff,0x9fcf7a,.65,.3,[0xc6ecff,22,80]],
space:[0x05041c,0x0b0a2c,1.6,.9,0xfff3e0,3.5,-5,3,5,0x8899ff,0x221a44,.18,.06,null],
jup:[0xb06a38,0xf2cf9c,0,0,0xffe8c4,2.4,-3,6,4,0xffe2ba,0xa05a30,1,.25,[0xe2ac74,6,22]],
ura:[0x3fa9b8,0xb6f0ea,0,0,0xf2fff8,2.2,-3,6,4,0xd0fff4,0x3c9a90,1,.25,[0x9fe2dc,6,22]],
nep:[0x0c2a9c,0x3f7bea,0,0,0xd4e6ff,2.4,-3,6,4,0xa8c8ff,0x1a3aa0,1,.22,[0x2c5fd2,6,22]]};
const PC={jup:[0xf6dcb4,0xd9965e,0xffeed2],ura:[0xcaf6f0,0x8fdcd6,0xe6fffa],nep:[0x3f74ea,0x7fb0ff,0x2850c4]};
/* CENAS */
const E_={happy:{b:.012,r:.0,w:.16,s:.055,e:1},smug:{b:-.01,r:.12,w:.14,s:.05,e:.86},shock:{b:.05,r:.1,w:.1,s:-.01,e:1.13},worry:{b:.03,r:-.38,w:.12,s:-.05,e:1.05},flat:{b:-.025,r:0,w:.1,s:-.004,e:.72},angry:{b:-.03,r:.42,w:.13,s:-.02,e:.92},puff:{b:.045,r:-.2,w:.035,s:0,e:1.16},shy:{b:.02,r:-.25,w:.12,s:.035,e:.92}};
const SH=[
{s:'merc',c:[.1,1.6,3.6,0,1.36,0],d:[.25,1.5,4.9,0,1.42,0],p:'held',x:'shock',off:1,nN:1},
{s:'merc',c:[-.3,1.5,6.0,.05,1.4,0],d:[-.2,1.45,5.3,.05,1.4,0],p:'cheeks',x:'shock',off:1,hp:1,N:[.62,2.2,.5,1.1],look:[.5,.4]},
{s:'merc',c:[.5,1.75,3.6,0,1.5,0],d:[.3,1.75,3.1,0,1.55,0],p:'hips',x:'smug',off:1,hp:1,nN:1},
{s:'merc',k:'puff',c:[-.2,1.8,4.7,.12,1.72,0],d:[-.1,1.85,4.2,.12,1.76,0],p:'cheeks',x:'puff',off:1,hp:1,N:[.7,2.44,-.3,.85],look:[.5,.3]},
{s:'venus',k:'drop',c:[-.7,1.0,5.6,0,1.6,0],d:[-.5,1.1,5.0,0,1.6,0],p:'point',x:'happy',nN:1},
{s:'venus',c:[.4,1.7,5.9,0,1.5,0],d:[.1,1.6,5.0,0,1.5,0],p:'hug',x:'worry',look:[.6,.4],red:.35,N:[.52,2.28,.4,1.1]},
{s:'venus',k:'press',c:[0,1.5,5.3,0,1.3,0],d:[0,1.3,4.7,0,1.15,0],p:'cheeks',x:'worry',red:.6,N:[.66,2.16,-.3,.9]},
{s:'venus',k:'steam',c:[.3,1.7,3.7,0,1.42,0],d:[.1,1.7,4.1,0,1.45,0],p:'held',x:'shock',off:1,red:1,nN:1},
{s:'mars',k:'drop',c:[.6,1.1,5.9,.25,1.5,0],d:[.5,1.2,5.2,.2,1.5,0],p:'shrug',x:'happy',nN:1},
{s:'mars',k:'air',c:[0,1.7,6.4,0,1.95,0],d:[0,1.65,5.9,0,1.95,0],N:[0,1.5,1.2,1.3]},
{s:'cloud',g:'jup',k:'fall',c:[0,2.4,5.4,0,1.45,0],d:[.2,2.7,5.0,0,1.4,0],p:'fall',x:'shock',nN:1},
{s:'space',k:'giants',c:[0,0,10.5,0,0,0],d:[0,0,9.6,0,0,0]},
{s:'space',k:'ura',c:[0,0,7.4,0,-.1,0],d:[.2,0,6.4,0,-.1,0]},
{s:'cloud',g:'ura',k:'stink',c:[.2,1.65,4.4,.12,1.5,0],d:[.1,1.7,3.8,.1,1.52,0],p:'held',x:'shy',off:1,green:1,N:[.95,2.55,-1.6,.8],look:[.6,.2]},
{s:'cloud',g:'nep',k:'wind',c:[0,1.5,6.2,0,1.4,0],d:[.2,1.5,5.5,0,1.4,0],p:'fall',x:'shock',nN:0},
{s:'cloud',g:'nep',k:'wind',c:[.1,1.6,4.6,0,1.45,0],d:[0,1.6,4.1,0,1.5,0],p:'shrug',x:'angry',nN:1},
{s:'space',k:'titan',c:[0,0,9.5,0,0,0],d:[-.2,0,8.0,0,-.4,0]},
{s:'titan',c:[-.5,1.5,5.9,.05,1.45,0],d:[-.2,1.5,5.1,.05,1.5,0],p:'hips',x:'happy',N:[.82,2.32,-.3,.95],look:[.4,.3]},
{s:'titan',c:[.4,1.7,3.9,0,1.42,0],d:[.2,1.7,3.5,0,1.46,0],p:'hug',x:'smug',scarf:1,nN:1},
{s:'titan',c:[-.6,1.7,7.2,-.1,1.4,0],d:[-.3,1.6,5.6,-.05,1.4,0],p:'hug',x:'worry',scarf:1,cold:1,look:[.5,.3]},
{s:'titan',k:'ice',c:[.5,1.6,5.2,0,1.38,0],d:[.1,1.6,4.5,0,1.42,0],p:'hug',x:'worry',scarf:1,cold:2,nN:1,look:[0,0]},
{s:'earth',c:[.1,1.6,5.0,0,1.4,0],d:[0,1.65,4.1,0,1.45,0],p:'held',x:'happy',off:1,nN:1,look:[0,0]}];
const st=L.map((l,i)=>i?l.t-.12:0);st.push(D.frames/D.fps);
const cc=(a,b,k)=>new T.Color(a).lerp(new T.Color(b),k);
/* legendas */
const o=document.getElementById('o').getContext('2d');await Promise.all([800,900].map(w=>document.fonts.load(w+' 80px Poppins')));
const caps=L.map(l=>{const w=l.x.split(' '),tot=w.reduce((a,x)=>a+x.length+1.5+(/[.?!,]$/.test(x)?3:0),0);let a=0;const r=w.map(x=>{const n=x.length+1.5+(/[.?!,]$/.test(x)?3:0),q={x,a:l.t+a/tot*l.d,b:l.t+(a+n)/tot*l.d};a+=n;return q});const g=[];let c=[];r.forEach((q,i)=>{c.push(q);const n=c.reduce((s,y)=>s+y.x.length+1,0);if(n>=15||c.length==4||/[.?!]$/.test(q.x)||i==r.length-1){g.push(c);c=[]}});return g});
function txt(s,x,y,f,fill,sw=16,al='center'){o.font=f;o.textAlign=al;o.lineJoin='round';o.strokeStyle='#0a0722';o.lineWidth=sw;o.strokeText(s,x,y);o.fillStyle=fill;o.fillText(s,x,y)}
function pill(s,y,k=1,bg='#ff3d5a',fs=58){o.save();o.font=`800 ${fs}px Poppins`;const w=o.measureText(s).width+70;o.translate(W/2,y);o.scale(k,k);o.fillStyle=bg;o.beginPath();o.roundRect(-w/2,-fs*.85,w,fs*1.7,fs*.42);o.fill();o.fillStyle='#fff';o.textAlign='center';o.fillText(s,0,fs*.35);o.restore()}
const pop=x=>x<=0?0:x<.18?1.12*ss(0,.18,x):mix(1.12,1,ss(.18,.3,x));
function captions(i,t){const g=caps[i];let c=g.find((c,j)=>t<(j<g.length-1?g[j+1][0].a:st[i+1])&&t>=c[0].a-.12);if(!c)return;const fs=82;o.font=`900 ${fs}px Poppins`;const ls=[[]];let w=0;c.forEach(q=>{const m=o.measureText(q.x+' ').width;if(w+m>900&&ls.at(-1).length){ls.push([]);w=0}ls.at(-1).push([q,m]);w+=m});const k=pop(t-c[0].a+.12);o.save();o.translate(W/2,1390);o.scale(k,k);ls.forEach((l,j)=>{let x=-(l.reduce((s,q)=>s+q[1],0)-o.measureText(' ').width)/2;l.forEach(([q,m])=>{txt(q.x,x,j*98,`900 ${fs}px Poppins`,t>=q.a-.03&&t<q.b+.03?(L[i].w=='z'?'#ffd23d':'#5cf2ff'):'#fff',18,'left');x+=m})});o.restore()}
function airPanels(a){const k=pop(a-.15);[[290,'AR DA TERRA',100,'#2f8fea'],[790,'AR DE MARTE',1,'#c2592c']].forEach(([x,s,n,c],j)=>{const kk=pop(a-.15-j*.55);if(kk<=0)return;o.save();o.translate(x,610);o.scale(kk,kk);o.fillStyle='#fffaf2';o.beginPath();o.roundRect(-222,-262,444,524,44);o.fill();o.fillStyle=c;o.beginPath();o.roundRect(-196,-146,392,382,30);o.fill();o.font='800 50px Poppins';o.textAlign='center';o.fillStyle='#231a3a';o.fillText(s,0,-182);o.fillStyle='#fff';for(let i=0;i<n;i++){const X=n==1?Math.sin(a*1.3)*110:-166+(i%10)*37+Math.sin(a*3+i*2.1)*8,Y=n==1?45+Math.cos(a*1.7)*100:-116+Math.floor(i/10)*36+Math.cos(a*3.4+i*1.3)*8;o.beginPath();o.arc(X,Y,n==1?14:11,0,7);o.fill()}o.restore()})}
function qbox(a,k){o.save();o.translate(W/2,262);o.scale(k,k);o.shadowColor='rgba(5,3,25,.45)';o.shadowBlur=30;o.shadowOffsetY=10;o.fillStyle='#fff';o.beginPath();o.roundRect(-450,-118,900,300,48);o.fill();o.shadowColor='transparent';o.fillStyle='#ff3d5a';o.beginPath();o.roundRect(-255,-165,510,88,44);o.fill();o.textAlign='center';o.fillStyle='#fff';o.font='800 46px Poppins';o.fillText('PERGUNTA DO DIA',0,-104);o.fillStyle='#1c1440';o.font='900 74px Poppins';o.fillText('E se você respirasse',0,28);o.fillText('em cada planeta?',0,124);o.restore()}
/* FRAME */
const C0={skin:0xc17a49,nose:0xb06838,ck:0xe0805a};
window.draw=(f,cover)=>{const t=f/D.fps;let i=0;while(i<SH.length-1&&t>=st[i+1])i++;const s=SH[i],a=t-st[i],du=st[i+1]-st[i],u=cl(a/du),k=s.k,e=u*(1.6-.6*u),env=(D.env[f]||0)*.6+(D.env[f+1]||0)*.4;
 for(const n in sets)sets[n].visible=n==s.s;const talkZ=L[i].w=='z'&&t>=L[i].t-.03&&t<L[i].t+L[i].d,talkN=L[i].w=='n'&&t>=L[i].t-.03&&t<L[i].t+L[i].d;
 const far=s.s=='space'?1:1.24,punch=.16*Math.exp(-a*7);const cp=s.c.map((v,j)=>mix(v,s.d[j],e));const po=V(cp[0],cp[1],cp[2]),lo=V(cp[3],cp[4],cp[5]);po.sub(lo).multiplyScalar(far).add(lo);const hw=po.distanceTo(lo)*.1613;po.lerp(lo,punch);
 const land=k=='drop'?.12*Math.exp(-Math.max(0,a-.32)*7)*(a>.32?1:0):0,sk=(i==0?.02:0)*Math.exp(-a*1.5)+land+(k=='press'?.012*u:0)+(k=='fall'?.02:0)+(k=='wind'?.018:0);po.x+=Math.sin(t*61)*sk+Math.sin(t*.9)*.02;po.y+=Math.cos(t*53)*sk;cam.position.copy(po);cam.lookAt(lo);
 const c=CF[s.g||s.s];U.a.value.set(c[0]);U.b.value.set(c[1]);U.s.value=c[2];U.n.value=c[3];U.t.value=t;key.color.set(c[4]);key.intensity=c[5];key.position.set(c[6],c[7],c[8]);key.target.position.set(0,1,0);hemi.color.set(c[9]);hemi.groundColor.set(c[10]);hemi.intensity=c[11];S.environmentIntensity=c[12];S.fog=c[13]?new T.Fog(c[13][0],c[13][1],c[13][2]):null;rim.color.set(s.s=='merc'?0x9fb0ff:c[1]);rim.intensity=1.3;lamp.intensity=0;nl.intensity=0;
 Z.visible=!!s.p;Z.position.set(0,0,0);Z.rotation.set(0,0,0);Z.scale.setScalar(1);HD.scale.setScalar(1);N.visible=!s.nN&&s.s!='space';N.scale.setScalar(1);stink.forEach(q=>q.visible=false);dust.q.visible=s.s=='mars'||s.s=='titan';
 if(N.visible){if(s.N){N.position.set(s.N[0],s.N[1],s.N[2]);N.scale.setScalar(s.N[3])}else N.position.set(lo.x+hw*.98-.42,2.5,-.3)}
 if(dust.q.visible){const p=dust.q.geometry.attributes.position,ti=s.s=='titan';dust.q.material.color.set(ti?0xffd9a0:0xffc79a);for(let j=0;j<dust.n;j++){p.array[j*3]=((dust.b[j*3]+4.5+t*(ti?.15:1.4))%9)-4.5;p.array[j*3+1]=ti?((dust.b[j*3+1]-t*.45)%5+5)%5:dust.b[j*3+1]*.8+Math.sin(t+j)*.15}p.needsUpdate=true}
 if(k=='drop'){const v=cl(a/.32);Z.position.y=(1-v*v)*3.2;const q=a>.32?.28*Math.exp(-(a-.32)*6)*Math.cos((a-.32)*17):0;Z.scale.set(1+q*.7,1-q,1+q*.7)}
 if(s.s=='venus'){smv.forEach((q,j)=>{const w=vo[j%2],v=(h2(j,3)+t*.12)%1;q.position.set(w[0]+v*v*2.2+Math.sin(v*5+j)*.3,w[1]+v*5,w[2]);q.scale.setScalar((.35+v*1.3)*w[3]);q.material.opacity=.55*(1-v)*ss(0,.1,v)});lavP.forEach((q,j)=>q.material.opacity=.8+.2*Math.sin(t*3+j))}
 if(k=='press'){const v=ss(.15,.75,u)*.34+Math.sin(t*30)*.006;Z.scale.set(1+v*.75,1-v,1+v*.6)}
 if(k=='steam'){Z.scale.set(1.08,.93,1.05);stink.forEach((q,j)=>{const v=(h2(j,2)+t*1.3)%1,sd=j%2?1:-1;q.visible=true;q.material.color.set(0xffffff);q.material.opacity=.75*(1-v);q.position.set(sd*(.46+v*.75),1.6+v*.55+h2(j,5)*.1,.05);q.scale.setScalar(.18+v*.6)})}
 if(s.s=='cloud'){puM.forEach((m,j)=>m.color.set(PC[s.g][j]));const nep=s.g=='nep',fl=k=='fall';puffs.forEach((g,j)=>{const z=-2.2-h2(j,3)*9,wd=nep?14:9;let x=(h2(j,1)-.5)*wd,y=(h2(j,2)-.5)*11+1.5;if(fl)y=((h2(j,2)*11+t*7)%11)-4;if(nep)x=((h2(j,1)*wd-t*11)%wd+wd)%wd-wd/2;if(k=='stink'){y=j%2?-.6-h2(j,2)*2.2:3.2+h2(j,2)*3;x+=Math.sin(t*.5+j)*.2}g.position.set(x,y,z);const q=.7+h2(j,4)*.8;g.scale.set(q*(nep?1.7:1),q*(nep?.6:1),q)});
  strk.forEach((q,j)=>{q.visible=nep||fl;const v=h2(j,2);if(nep){q.position.set(((h2(j,1)*12-t*26)%12+12)%12-6,v*7-1.5,-1.5+h2(j,3)*3);q.scale.set(.8+h2(j,4)*1.6,.014,.014)}else{q.position.set((h2(j,1)-.5)*7,((v*10+t*16)%10)-3.5,-2+h2(j,3)*3);q.scale.set(.014,.7+h2(j,4),.014)}});
  if(fl){Z.position.y=.05+Math.sin(t*5)*.06;Z.rotation.set(-.15,Math.sin(t*2)*.25,Math.sin(t*4)*.16)}
  if(nep){const m=i==14?1:.45;Z.rotation.set(0,.35*m,.62*m+Math.sin(t*9)*.07);Z.position.set((i==14?.35:.1)+Math.sin(t*6)*.05,.12+Math.sin(t*7)*.05,0);if(i==14)N.position.set(-.78,2.42+Math.sin(t*8)*.08,-.2)}
  if(k=='stink'){Z.position.y=Math.sin(t*1.6)*.04;stink.forEach((q,j)=>{const v=(h2(j,2)+t*.5)%1;q.visible=true;q.material.color.set(0x8fcf2e);q.material.opacity=.62*(1-v)*ss(0,.1,v);q.position.set(-.35-v*.75+Math.sin(v*6+j)*.2,.55+v*2.1,-.5+h2(j,5)*.3);q.scale.setScalar(.35+v*1.0)})}}
 if(s.s=='space'){[jup,sat,ura,tit].forEach(q=>q.visible=false);if(k=='giants'){jup.visible=sat.visible=true;jup.position.set(-.35,1.0,0);jup.scale.setScalar(1.2);jup.rotation.set(.08,t*.3+4,.06);sat.position.set(.2,-1.45,0);sat.scale.setScalar(.66);sat.rotation.set(.42,t*.2,-.22)}
  if(k=='ura'){ura.visible=true;ura.position.set(0,.15,0);ura.scale.setScalar(.72);ura.rotation.set(.35,0,1.45);stink.forEach((q,j)=>{const v=(h2(j,2)+t*.35)%1,an=j*2.4;q.visible=a>.7;q.material.color.set(0x8fcf2e);q.material.opacity=.55*(1-v)*ss(0,.12,v)*ss(.7,1.3,a);q.position.set(Math.cos(an)*(.45+v*.75),.15+Math.sin(an)*(.45+v*.75)+v*.3,.8);q.scale.setScalar(.35+v*.7)})}
  if(k=='titan'){const w=ss(.42,.75,u);sat.visible=tit.visible=true;sat.position.set(.15-w*.5,1.0+w*.35,-3);sat.scale.setScalar(1.05);sat.rotation.set(.38,t*.2,-.3);tit.position.set(mix(1.0,0,w),mix(-1.0,-.75,w),mix(-1,1.5,w));tit.scale.setScalar(mix(.24,.8,w));tit.rotation.y=t*.15}}
 if(s.s=='titan'){duck.position.set(-1.55+Math.sin(t*.5)*.08,.2+Math.sin(t*1.6)*.012,-4.9);duck.rotation.y=.35+Math.sin(t*.6)*.25;lamp.intensity=.5;nl.intensity=.5}
 // ze
 if(Z.visible){const cold=s.cold==1?ss(.1,.8,u):s.cold==2?1:0,sh=cold>0&&s.cold==1||s.p=='hug';let x=E_[s.x];if(k=='fall'&&a<.95)x=E_.happy;let p=P[s.p];
  if(s.p=='fall'){const w=Math.sin(t*15)*.09;p=p.map((q,j)=>j==1||j==3?[q[0]+(j==1?w:-w),q[1]+Math.abs(w),q[2]]:q)}
  const en=ss(0,.16,a);p=p.map((q,j)=>Array.isArray(q)?q.map((v,m)=>mix(P.idle[j][m],v,.35+.65*en)):q);
  arms(p,t,sh&&s.cold!=2);const br=Math.sin(t*2.4)*.008;body.scale.set(1-br*.5,1+br,1);const bob=talkZ?env*.03:0;HD.position.y=1.72+br*1.5+bob;const lk=s.look||[0,0],fz_=s.cold==2?.15:1;HD.rotation.set(-lk[1]*.22+(talkZ?Math.sin(t*6)*.025*fz_:0),lk[0]*.45+Math.sin(t*1.1)*.03*fz_,Math.sin(t*1.7)*.03*fz_+(sh&&s.cold!=2?Math.sin(t*47)*.012:0));
  LG.forEach(l=>{link(l.a,V(l.s*.18,.5,0),V(l.s*.2,.16,.02),.145);l.b.rotation.x=s.s=='cloud'?Math.sin(t*8+l.s)*.35:0});
  const bl=(t*.37+.13)%1<.045||(t*.61+.4)%1<.03?.1:1;eyes.forEach(([g,q])=>{g.scale.y=x.e*bl;g.scale.x=mix(1,x.e,.5);q.position.set(lk[0]*.045,lk[1]*.045,0)});brows.forEach((b,j)=>{const m=j?1:-1;b.position.y=.215+x.b+(talkZ?env*.012:0);b.rotation.z=Math.PI/2+m*x.r});
  mouth(x.w*(talkZ?1-env*.18:1),x.s,talkZ?.012+env*.12:s.x=='shock'?.07:s.x=='happy'?.05:0);ball.scale.setScalar(.055*(1+.12*Math.sin(t*8)));
  const pf=k=='puff';cheek.forEach((q,j)=>{q.visible=pf;const v=1+.12*Math.sin(t*12);q.scale.set(.17*v,.15*v,.15*v)});if(pf)HD.scale.setScalar(1+.05*ss(0,.8,u));
  const red=pf?ss(.1,.9,u)*.75:(s.red||0),gr=s.green?ss(0,.5,u)*.6:0;const tint=q=>new T.Color(q).lerp(new T.Color(0xe02a18),red*.62).lerp(new T.Color(0x79b83a),gr).lerp(new T.Color(0x5b9fe0),cold*.6);skin.color.copy(tint(C0.skin));nose.material.color.copy(tint(C0.nose));ckM.color.copy(tint(C0.ck));
  if(s.off){if(s.hp){Z.updateMatrixWorld();HG.position.copy(HD.worldToLocal(V(-1.05,.5,.35)));HG.scale.setScalar(.8);HG.rotation.set(-.2,.5,.12)}else{HG.position.set(0,.72-HD.position.y+.06,.66);HG.scale.setScalar(.62);HG.rotation.set(-.1,0,Math.sin(t*3)*.05);HG.position.applyEuler(new T.Euler(-HD.rotation.x,-HD.rotation.y,-HD.rotation.z))}if(i==0&&a<.28){const v=ss(0,.28,a);HG.position.multiplyScalar(v);HG.position.y+=Math.sin(v*Math.PI)*.95;HG.scale.setScalar(mix(1,.62,v))}}else{HG.position.set(0,0,0);HG.scale.setScalar(1);HG.rotation.set(0,0,0)}
  scf.visible=!!s.scarf;ice.visible=s.cold==2;icic.forEach((q,j)=>{q.visible=cold>.1;q.scale.setScalar(cold)})}
 if(N.visible){N.position.y+=Math.sin(t*2.3)*.045;N.lookAt(cam.position.x*.6,cam.position.y,cam.position.z);N.rotation.z+=Math.sin(t*1.9)*.07;nb.forEach((q,j)=>{const v=talkN?.02+env*.075*(.5+.5*Math.sin(t*31+j*1.7)):.012;q.scale.set(.02,v,.012)});const b=(t*.43)%1<.04?.15:1;ne.forEach(q=>q.scale.y=.045*b)}
 R.render(S,cam);o.drawImage(R.domElement,0,0,W,H);
 const vg=o.createRadialGradient(W/2,H*.45,H*.3,W/2,H*.5,H*.72);vg.addColorStop(0,'rgba(5,3,25,0)');vg.addColorStop(1,'rgba(5,3,25,.42)');o.fillStyle=vg;o.fillRect(0,0,W,H);
 if(cover){txt(cover[0],W/2,1420,`900 ${cover[2]||140}px Poppins`,'#fff',30);txt(cover[1],W/2,1580,`900 ${cover[3]||150}px Poppins`,'#ffd23d',32);return}
 if(t<3.7)qbox(t,t<.3?mix(.9,1,ss(0,.3,t)):1-ss(3.5,3.7,t)*.999);
 const PL=[,,,,'VÊNUS',,,,'MARTE',,'JÚPITER'];
 if(i==1&&t>3.75){const v=Math.ceil(15*(1-cl((t-3.75)/(st[2]-.25-3.75))));pill(`DESMAIO EM ${v} s`,270,1+.05*Math.exp(-((t*4)%1)*6),v>5?'#ff7a1a':'#d81e3f',64)}
 if(i==2)pill('MERCÚRIO',270,pop(a-.05),'#6d6680',60);
 if(i==3)pill('NÃO FUNCIONA!',270,pop(a-.1),'#d81e3f',64);
 if(i==4)pill('VÊNUS',270,pop(a-.3),'#d9741a',68);
 if(i==5){a<2.3?pill('QUASE TUDO CO₂',270,pop(a-.4),'#8a4a22',60):pill(`+${Math.round(460*ss(2.3,3.6,a))} °C`,270,pop(a-2.3),'#d81e3f',76)}
 if(i==6)pill(`PRESSÃO  ${Math.max(1,Math.round(90*ss(.2,.7,u)))}×`,270,pop(a-.1),'#d81e3f',72);
 if(i==8)pill('MARTE',270,pop(a-.3),'#b8431c',68);
 if(i==9)airPanels(a);
 if(i==10)pill('JÚPITER',270,pop(a-.05),'#b06a38',68);
 if(i==11)pill('SEM CHÃO',270,pop(a-.2),'#b06a38',66);
 if(i==12)pill('URANO',270,pop(a-.3),'#1f9aa0',68);
 if(i==14)pill('NETUNO  2.000 km/h',270,pop(a-.5),'#1c3fc0',62);
 if(i==16&&a>1.5)pill('TITÃ, LUA DE SATURNO',270,pop(a-1.5),'#c9720f',58);
 if(i==17)pill('SEM TRAJE PRESSURIZADO',270,pop(a-.9),'#c9720f',52);
 if(i==19)pill(`−${Math.round(179*ss(.1,1.9,a))} °C`,270,pop(a-.05),'#1f8fe0',80);
 if(i==20)pill('SEGUE O ZÉ',270,pop(a-.1)*(1+.03*Math.sin(t*7)),'#ff3d5a',78);
 if(i==21)pill('COMENTA AQUI EMBAIXO',270,pop(a-1.6),'#ff3d5a',54);
 captions(i,t)};
window.shots=st;window.frames=D.frames;window.ready=true;
