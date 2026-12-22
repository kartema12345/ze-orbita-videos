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
const pl=(m,p,o={})=>{const q=new T.Mesh(new T.SphereGeometry(1,64,48),new T.MeshStandardMaterial({map:m,roughness:.85,...o}));p.add(q);return q};
const cc=(a,b,k)=>new T.Color(a).lerp(new T.Color(b),k);
const o=document.getElementById('o').getContext('2d');await Promise.all([800,900].map(w=>document.fonts.load(w+' 80px Poppins')));
const caps=L.map(l=>{const w=l.x.split(' '),tot=w.reduce((a,x)=>a+x.length+1.5+(/[.?!,]$/.test(x)?3:0),0);let a=0;const r=w.map(x=>{const n=x.length+1.5+(/[.?!,]$/.test(x)?3:0),q={x,a:l.t+a/tot*l.d,b:l.t+(a+n)/tot*l.d};a+=n;return q});const g=[];let c=[];r.forEach((q,i)=>{c.push(q);const n=c.reduce((s,y)=>s+y.x.length+1,0);if(n>=15||c.length==4||/[.?!]$/.test(q.x)||i==r.length-1){g.push(c);c=[]}});return g});
function txt(s,x,y,f,fill,sw=16,al='center'){o.font=f;o.textAlign=al;o.lineJoin='round';o.strokeStyle='#0a0722';o.lineWidth=sw;o.strokeText(s,x,y);o.fillStyle=fill;o.fillText(s,x,y)}
function pill(s,y,k=1,bg='#ff3d5a',fs=58){o.save();o.font=`800 ${fs}px Poppins`;const w=o.measureText(s).width+70;o.translate(W/2,y);o.scale(k,k);o.fillStyle=bg;o.beginPath();o.roundRect(-w/2,-fs*.85,w,fs*1.7,fs*.42);o.fill();o.fillStyle='#fff';o.textAlign='center';o.fillText(s,0,fs*.35);o.restore()}
const pop=x=>x<=0?0:x<.18?1.12*ss(0,.18,x):mix(1.12,1,ss(.18,.3,x));
function captions(i,t){const g=caps[i];let c=g.find((c,j)=>t<(j<g.length-1?g[j+1][0].a:st[i+1])&&t>=c[0].a-.12);if(!c)return;const fs=82;o.font=`900 ${fs}px Poppins`;const ls=[[]];let w=0;c.forEach(q=>{const m=o.measureText(q.x+' ').width;if(w+m>900&&ls.at(-1).length){ls.push([]);w=0}ls.at(-1).push([q,m]);w+=m});const k=pop(t-c[0].a+.12);o.save();o.translate(W/2,1470);o.scale(k,k);ls.forEach((l,j)=>{let x=-(l.reduce((s,q)=>s+q[1],0)-o.measureText(' ').width)/2;l.forEach(([q,m])=>{txt(q.x,x,j*98,`900 ${fs}px Poppins`,t>=q.a-.03&&t<q.b+.03?(L[i].w=='z'?'#ffd23d':'#5cf2ff'):'#fff',18,'left');x+=m})});o.restore()}
const pv=new T.Vector3();function lab(s,x,y,z,k,c='#fff',dy=-46){if(k<=0)return;pv.set(x,y,z).project(cam);o.save();o.translate((pv.x+1)*W/2,(1-pv.y)*H/2+dy);o.scale(k,k);txt(s,0,0,'800 44px Poppins',c,12);o.restore()}
function qbox(a,k){o.save();o.translate(W/2,262);o.scale(k,k);o.shadowColor='rgba(5,3,25,.45)';o.shadowBlur=30;o.shadowOffsetY=10;o.fillStyle='#fff';o.beginPath();o.roundRect(-450,-118,900,300,48);o.fill();o.shadowColor='transparent';o.fillStyle='#ff3d5a';o.beginPath();o.roundRect(-255,-165,510,88,44);o.fill();o.textAlign='center';o.fillStyle='#fff';o.font='800 46px Poppins';o.fillText('PERGUNTA DO DIA',0,-104);o.fillStyle='#1c1440';o.font='900 68px Poppins';o.fillText('E se você fritasse um',0,28);o.fillText('ovo em cada planeta?',0,122);o.restore()}
/* V4: cozinha */
Object.assign(P,{pan:[[-.66,.95,.12],[-.62,.92,.56],[.66,.92,.2],[.56,.98,.62],0,0],pop:[[-.7,.86,-.02],[-.42,.66,.2],[.66,.98,.3],[.5,1.22,.66],0,0],panL:[[-.7,1.1,.1],[-.9,1.55,.24],[.66,.92,.2],[.56,.98,.62],0,0],grab:[[-.5,.95,.35],[-.35,.86,.72],[.5,.95,.35],[.35,.86,.72],0,0]});
/* chapéu de cozinheiro */
const Hat=new T.Group();HD.add(Hat);const htM=M(0xffffff,.75);{const b=cy(htM,Hat);b.scale.set(.36,.26,.36);b.position.y=.1;for(let i=0;i<7;i++){const a=i/7*6.283;el(htM,Math.cos(a)*.26,.34,Math.sin(a)*.26,.22,.2,.22,Hat)}el(htM,0,.42,0,.34,.22,.34,Hat);const r=new T.Mesh(new T.TorusGeometry(.365,.025,10,40),M(0xff3d5a,.5));r.rotation.x=Math.PI/2;r.position.y=.02;Hat.add(r)}
/* ovo e frigideira */
function mkEgg(p){const g=new T.Group();p.add(g);const w=M(0xffffff,.35),y=M(0xffb516,.25);const geo=new T.SphereGeometry(1,48,20),a=geo.attributes.position;for(let i=0;i<a.count;i++){const x=a.getX(i),z=a.getZ(i),n=Math.atan2(z,x),k=1+.1*Math.sin(n*3+1)+.07*Math.sin(n*5+2);a.setX(i,x*k);a.setZ(i,z*k)}geo.computeVertexNormals();const m=new T.Mesh(geo,w);m.scale.set(.33,.05,.31);m.castShadow=m.receiveShadow=true;g.add(m);const q=el(y,.03,.05,.02,.13,.095,.13,g);return{g,w,y,m,q}}
const Pan=new T.Group();Z.add(Pan);{const d=M(0x2c2f3e,.45,{metalness:.35}),c=cy(d,Pan);c.scale.set(.44,.05,.44);c.receiveShadow=true;const r=new T.Mesh(new T.TorusGeometry(.455,.035,12,56),M(0x474c63,.4,{metalness:.3}));r.rotation.x=Math.PI/2;r.position.y=.05;r.castShadow=true;Pan.add(r);link(cy(M(0xff3d5a,.4),Pan),V(.45,.05,-.12),V(.98,.09,-.4),.045)}
const Eg=mkEgg(Pan);Eg.g.position.y=.055;const E2=mkEgg(S);
const iceM=M(0xaee6ff,.08,{transparent:true,opacity:.5,emissive:0x2f8fd8,emissiveIntensity:.18});const IceB=rb(iceM,.66,.3,.6,.05,0,.17,0,Pan);IceB.receiveShadow=false;
const bub=[...Array(16)].map((_,i)=>el(M(0xffffff,.1,{transparent:true,opacity:.8}),(h2(i,1)-.5)*.5,.1,(h2(i,2)-.5)*.46,.03,.03,.03,Pan));
const SM=[...Array(26)].map(()=>{const q=new T.Sprite(new T.SpriteMaterial({map:glowT,transparent:true,depthWrite:false}));S.add(q);return q});
/* picolé */
const Pop=new T.Group();Z.add(Pop);{rb(M(0xd9a566,.8),.08,.4,.04,.015,0,-.12,0,Pop);const e=mkEgg(Pop);e.g.rotation.x=Math.PI/2;e.g.position.set(0,.36,.02);const b=rb(iceM,.62,.66,.2,.06,0,.36,0,Pop);b.receiveShadow=false}
const EG={raw:[0xffffff,0xffb516],char:[0x1c1614,0x2c1a12],dry:[0x9a6a34,0x7a3f14],ice:[0xdff4ff,0xffd36a],cook:[0xffffff,0xff9f12]};
const eggSet=(a,b,k)=>{Eg.w.color.set(EG[a][0]).lerp(new T.Color(EG[b][0]),k);Eg.y.color.set(EG[a][1]).lerp(new T.Color(EG[b][1]),k)};
/* Vênus embaixo */
const Ve=mk('venus');gnd(Ve,0x7c3a1c,1.2,0,61);rocks(Ve,0x4a2012,16,33);{for(const[x,z,s]of[[-4.4,-13,1.9],[4.8,-17,2.5]]){const g=new T.CylinderGeometry(.45*s,2.6*s,2.4*s,40,14,true),p=g.attributes.position;for(let i=0;i<p.count;i++){const k=.85+.35*fb(p.getX(i)*1.1+x,p.getY(i)*1.2,p.getZ(i)*1.1);p.setX(i,p.getX(i)*k);p.setZ(i,p.getZ(i)*k)}g.computeVertexNormals();const q=new T.Mesh(g,M(0x59240f,.95,{side:2}));q.position.set(x,1.0*s,z);Ve.add(q);glow(0xff5a10,3*s,Ve,x,2.3*s,z+.6*s,.95)}
 for(let i=0;i<12;i++){const s=.5+h2(i,81);const q=rb(M(0x5e2a14,.95),1.5*s,.09,1.1*s,.03,(i%2?1:-1)*(1.1+h2(i,82)*3),.08+.05*(i%3),.4-h2(i,83)*7,Ve);q.rotation.y=i*1.3}}
/* Mercúrio */
const Me=mk('merc');gnd(Me,0x9a938f,1.0,40,71);rocks(Me,0x6f6863,14,44);const sunM=new T.MeshBasicMaterial({color:0xfffbe8,toneMapped:false}),sunB=new T.Mesh(SG,sunM);Me.add(sunB);const sunGl=glow(0xffe2a0,20,Me);
/* Marte */
const Ma=mk('mars');gnd(Ma,0xb9542a,2.0,7,77);rocks(Ma,0x8a3d1d,14,55);for(const[x,z,w,h]of[[-6,-20,5,3.6],[5,-23,6,4.6],[12,-19,4,2.8]]){const g=new T.CylinderGeometry(w*.42,w*.62,h,26,8),p=g.attributes.position;for(let i=0;i<p.count;i++){const k=.86+.3*fb(p.getX(i)+x,p.getY(i)*.4,p.getZ(i)+w);p.setX(i,p.getX(i)*k);p.setZ(i,p.getZ(i)*k)}g.computeVertexNormals();const q=new T.Mesh(g,M(0xa0482a,.95));q.position.set(x,h/2-.4,z);Ma.add(q)}
const duck=new T.Group();Ma.add(duck);{const y=M(0xffd21f,.35,{emissive:0x7a5a00,emissiveIntensity:.35}),r=M(0xff7a1a,.4);el(y,0,.1,0,.2,.13,.14,duck);el(y,.12,.29,0,.1,.1,.095,duck);el(r,.23,.28,0,.055,.025,.05,duck);el(pu,.17,.33,.075,.016,.016,.01,duck);const q=new T.Mesh(new T.ConeGeometry(.07,.16,12),y);q.position.set(-.19,.17,0);q.rotation.z=.9;duck.add(q);const b=new T.Mesh(new T.DodecahedronGeometry(.45,1),M(0x8a3d1d,.95));b.position.set(1.42,.3,-4);b.scale.set(1.2,1,1);b.castShadow=true;Ma.add(b);duck.position.set(1.42,.74,-4);duck.rotation.y=-2.5;duck.scale.setScalar(1.15)}
const dust=(()=>{const n=240,g=new T.BufferGeometry(),b=[];for(let i=0;i<n;i++)b.push(rnd()*9-4.5,rnd()*5,rnd()*7-4);g.setAttribute('position',new T.BufferAttribute(new Float32Array(b),3));const q=new T.Points(g,new T.PointsMaterial({color:0xffd0a8,size:.055,map:glowT,transparent:true,opacity:.6,depthWrite:false}));q.frustumCulled=false;Ma.add(q);return{q,b,n}})();
/* Júpiter visto de fora */
const Js=mk('jup');const jup=pl(jupT,Js);jup.position.set(.4,1.2,-13);jup.scale.setScalar(5.2);
/* céu de nuvens */
const Cl=mk('cloud');const puM=[0,1,2].map(()=>new T.MeshStandardMaterial({color:0xffffff,roughness:1}));const puffs=[...Array(44)].map((_,i)=>{const g=new T.Group();Cl.add(g);for(let k=0;k<5;k++){const s=.35+.5*h2(i,k+20);el(puM[i%3],(k-2)*.5,(h2(i,k+30)-.5)*.3,(h2(i,k+40)-.5)*.5,s*1.1,s*.72,s*.8,g).castShadow=false}return g});
const strk=[...Array(70)].map(()=>{const q=new T.Mesh(BG,new T.MeshBasicMaterial({color:0xe6f3ff,transparent:true,opacity:.5}));Cl.add(q);return q});
const acid=[...Array(60)].map(()=>{const q=el(M(0xd8f23a,.15,{emissive:0x8fae00,emissiveIntensity:.5}),0,0,0,.022,.06,.022,Cl);return q});
/* balão-cozinha */
const Bl=new T.Group();Cl.add(Bl);{const wd=M(0xb9793f,.7),wd2=M(0x8f5628,.75),red=M(0xff3d5a,.5),wh=M(0xfff6ea,.6),mt=M(0xd9dde8,.3,{metalness:.5});const d=cy(wd,Bl);d.scale.set(1.75,.16,1.75);d.position.y=-.08;d.receiveShadow=true;const tr=(m,r,k,y)=>{const q=new T.Mesh(new T.TorusGeometry(r,k,10,64),m);q.rotation.x=Math.PI/2;q.position.y=y;q.castShadow=true;Bl.add(q)};tr(wd2,1.75,.09,-.08);tr(wd2,1.7,.035,.72);
 for(let i=0;i<14;i++){const a=i/14*6.283+.22;if(Math.sin(a)>.55)continue;link(cy(wd2,Bl),V(Math.cos(a)*1.7,0,Math.sin(a)*1.7),V(Math.cos(a)*1.7,.72,Math.sin(a)*1.7),.03)}
 for(const a of[.35,2.79,3.9,5.5])link(cy(wd2,Bl),V(Math.cos(a)*1.7,0,Math.sin(a)*1.7),V(Math.cos(a)*1.15,4.7,Math.sin(a)*1.15),.022);
 for(let i=0;i<12;i++){const g=new T.SphereGeometry(2.5,8,28,i*Math.PI/6,Math.PI/6),q=new T.Mesh(g,i%2?wh:red);q.position.y=6.6;q.scale.y=1.08;Bl.add(q)}tr(wd2,1.15,.06,4.6);
 const st=new T.Group();st.position.set(-1.02,0,-.72);st.rotation.y=.45;Bl.add(st);rb(red,.8,.86,.6,.05,0,.43,0,st);rb(M(0x2b2f42,.3),.5,.36,.04,.04,0,.4,.31,st);rb(mt,.84,.05,.64,.02,0,.88,0,st);for(const x of[-.2,.2]){const b=cy(M(0x23263a,.4),st);b.scale.set(.14,.03,.14);b.position.set(x,.92,0);el(wh,x,.7,.31,.045,.045,.03,st)}const pt=cy(mt,st);pt.scale.set(.17,.24,.17);pt.position.set(-.2,1.05,0)}
{const c=document.createElement('canvas');c.width=1024;c.height=230;const g=c.getContext('2d');g.fillStyle='#fff6ea';g.beginPath();g.roundRect(8,8,1008,214,50);g.fill();g.strokeStyle='#ff3d5a';g.lineWidth=16;g.stroke();g.fillStyle='#1c1440';g.font='900 112px Poppins';g.textAlign='center';g.fillText('COZINHA DO ZÉ',512,155);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;const q=new T.Mesh(new T.PlaneGeometry(1.7,.38),new T.MeshStandardMaterial({map:t,transparent:true,roughness:.8}));q.position.set(0,-.12,1.86);Bl.add(q)}
/* céu a,b, estrelas, nebulosa, luz, int, pos, hemi c, g, int, env, fog */
const CF={venus:[0x8e2f10,0xf08a2a,0,0,0xffc080,2.3,-2.5,6,5,0xff9a50,0x7a2a10,1.0,.18,[0xd8701f,6,30]],
merc:[0x020207,0x0b0a14,1.6,.15,0xfff3da,4.0,3.2,6.5,4.5,0xaab0d0,0x6b625c,.5,.14,null],
mercn:[0x01020a,0x07102a,2.2,.7,0x8fb4ff,1.1,-3,6,4,0x40559a,0x0c1430,.8,.1,null],
mars:[0x8a5a4a,0xf2b98a,0,0,0xffe2c0,2.7,-3.2,6,4.5,0xffd0b0,0x8a3d1d,.9,.22,[0xe6a478,9,42]],
jup:[0x04031a,0x140c30,1.8,1.2,0xfff0dc,3.4,-4,4,5,0x8899ff,0x221a44,.5,.12,null],
jfall:[0xb0683a,0xf6dcb4,0,0,0xfff0d8,2.8,-3,6,5,0xffe4c4,0xb06a40,1.0,.28,[0xe9c090,6,26]],
ura:[0x2f9fb4,0xc4f4f2,0,0,0xf0ffff,2.4,-3,6,5,0xd6ffff,0x4aa8b4,.9,.3,[0xaee8ea,8,30]],
nep:[0x0a1a78,0x3f7df0,.3,.2,0xd6e4ff,2.2,3,6,5,0x8fb0ff,0x14257a,.9,.22,[0x3460d8,7,26]],
vlow:[0xa8431a,0xf4a040,0,0,0xffd09a,2.4,-3,6,5,0xffb070,0x8a3a14,1.0,.2,[0xe08430,5,24]],
vhigh:[0x5fb0e0,0xffe6a8,0,0,0xfff0cc,2.8,-3.2,6,4.5,0xfff0d0,0xe0a850,.9,.3,[0xffe2a0,12,48]],
vacid:[0xb89a30,0xf7e58a,0,0,0xfff2b0,2.3,-3,6,5,0xfff0a0,0x9a8a20,.9,.25,[0xe6d068,7,28]],
vset:[0x5a4ab8,0xffb48a,.3,0,0xffd8b8,2.7,3.2,5,4.5,0xffd0d8,0xb0708a,.9,.28,[0xf8b89a,12,48]]};
const PC={jfall:[0xf6e2c2,0xd99a62,0xfff4e2],ura:[0xe6ffff,0xb8f0f0,0xd0fafa],nep:[0x7fa8ff,0x4f7cf0,0xbcd2ff],vlow:[0xe89a4a,0xd07a30,0xf4b868],vhigh:[0xfff2cc,0xffe0a0,0xffffff],vacid:[0xf4e48a,0xe0cc60,0xfff4b0],vset:[0xffd8c8,0xf8b0a8,0xfff0e4]};
const E_={happy:{b:.012,r:.0,w:.16,s:.055,e:1},smug:{b:-.01,r:.12,w:.14,s:.05,e:.86},shock:{b:.05,r:.1,w:.1,s:-.01,e:1.13},worry:{b:.03,r:-.38,w:.12,s:-.05,e:1.05},flat:{b:-.025,r:0,w:.1,s:-.004,e:.72},angry:{b:-.03,r:.42,w:.13,s:-.02,e:.92}};
const SH=[
{s:'venus',c:[.2,1.75,4.6,0,1.5,0],d:[.1,1.85,3.8,0,1.45,0],p:'panL',x:'shock',nN:1,eg:['char','char'],fx:'smoke',hot:.6},
{s:'venus',c:[-.7,1.2,6.4,0,1.7,0],d:[-.3,1.3,5.7,0,1.65,0],p:'pan',x:'worry',N:[.74,2.3,.1,1.0],eg:['char','char'],fx:'smoke',hot:.8,look:[.5,.3]},
{s:'merc',c:[.6,1.0,5.6,0,1.7,0],d:[.3,1.1,5.0,0,1.7,0],p:'pan',x:'smug',nN:1,eg:['raw','raw'],sun:[-3.6,13.6,3.2]},
{s:'merc',k:'nina',c:[.2,1.8,5.2,0,1.75,.4],d:[0,1.8,4.7,0,1.75,.4],p:'pan',x:'worry',N:[-.12,2.0,1.3,.95],zp:[.78,0,-1.6],eg:['raw','raw'],sun:[3.2,14,3.2],hot:.5,look:[-.4,.1]},
{s:'merc',k:'close',c:[-.1,2.6,2.75,-.1,1.12,.75],d:[-.1,2.45,2.4,-.1,1.12,.8],p:'pan',x:'shock',nN:1,eg:['raw','dry'],fx:'boil',sun:[-3.6,13.6,3.2],look:[0,-.9]},
{s:'merc',k:'set',c:[-.3,1.4,5.2,0,1.6,0],d:[-.1,1.4,4.8,0,1.6,0],p:'pan',x:'worry',nN:1,eg:['dry','dry'],sun:[3.4,9,3.2],look:[.6,.3]},
{s:'merc',g:'mercn',c:[.3,1.5,5.4,0,1.65,0],d:[.1,1.5,4.8,0,1.65,0],p:'pan',x:'flat',scarf:1,cold:.7,N:[.8,2.35,-.2,1],eg:['raw','ice'],fx:'ice'},
{s:'merc',g:'mercn',c:[.3,1.65,4.4,.2,1.5,0],d:[.25,1.65,4.0,.2,1.5,0],p:'pop',x:'happy',scarf:1,cold:.45,nN:1,k:'pop'},
{s:'mars',c:[.5,1.3,6.4,.1,1.65,0],d:[.2,1.4,5.7,.1,1.65,0],p:'pan',x:'worry',N:[-.66,2.3,.1,1],eg:['raw','raw'],fx:'boil',look:[-.4,.2]},
{s:'mars',c:[0,2.2,3.6,0,1.45,.3],d:[0,2.15,3.2,0,1.45,.3],p:'pan',x:'angry',nN:1,eg:['raw','ice'],fx:'both',look:[0,-.8]},
{s:'jup',c:[-.4,1.2,6.0,0,1.5,0],d:[-.1,1.3,5.3,0,1.5,0],p:'pan',x:'happy',nN:1,eg:['raw','raw'],float:1},
{s:'cloud',g:'jfall',k:'fall',c:[.2,2.5,6.6,0,1.7,0],d:[0,2.9,6.0,0,1.7,0],p:'fall',x:'shock',N:[.85,2.45,.2,.95],eg:['raw','raw']},
{s:'cloud',g:'jfall',k:'fall',c:[0,1.9,4.3,0,1.55,0],d:[.1,1.9,3.9,0,1.55,0],p:'fall',x:'angry',nN:1,eg:['raw','raw']},
{s:'cloud',g:'ura',c:[.6,1.5,5.8,0,1.55,0],d:[.3,1.6,5.0,0,1.55,0],p:'pan',x:'flat',scarf:1,cold:.75,N:[.74,2.3,0,.95],eg:['ice','ice'],fx:'ice',bl:1,look:[0,-.7]},
{s:'cloud',g:'nep',k:'wind',c:[.2,1.3,6.4,-.1,1.7,0],d:[0,1.3,5.8,-.1,1.7,0],p:'pan',x:'shock',nN:1,eg:['raw','raw'],bl:1,hatfly:1},
{s:'cloud',g:'nep',k:'wind',c:[0,1.7,4.6,-.1,1.6,0],d:[0,1.7,4.2,-.1,1.6,0],p:'pan',x:'worry',nN:1,eg:0,bl:1,nohat:1,eggfly:1,look:[-.7,.5]},
{s:'cloud',g:'vhigh',k:'rise',c:[0,1.2,12,0,3.0,0],d:[0,1.6,11,0,3.0,0],p:'pan',x:'happy',N:[.75,2.2,.3,.95],eg:['raw','raw'],bl:1},
{s:'cloud',g:'vhigh',c:[-.12,2.5,3.3,-.1,1.3,.6],d:[-.12,2.35,2.8,-.1,1.3,.65],p:'pan',x:'happy',nN:1,eg:['raw','cook'],fx:'steam',bl:1,look:[0,-.7]},
{s:'cloud',g:'vhigh',c:[.5,1.4,5.2,0,1.6,0],d:[.2,1.5,4.6,0,1.6,0],p:'pan',x:'happy',nN:1,eg:['cook','cook'],fx:'steam',bl:1,k:'toss'},
{s:'cloud',g:'vacid',k:'acid',c:[-.4,1.5,6.0,0,1.7,0],d:[-.2,1.5,5.3,0,1.7,0],p:'panL',x:'shock',N:[.76,2.3,.1,1],eg:['cook','cook'],bl:1},
{s:'cloud',g:'vset',c:[.5,1.6,5.0,0,1.55,0],d:[.2,1.6,4.3,0,1.55,0],p:'you',x:'happy',N:[-.68,2.3,-.2,.95],bl:1,burnt:1},
{s:'cloud',g:'vset',c:[0,1.5,5.2,0,1.6,0],d:[-.4,.8,14,0,3.3,0],p:'shrug',x:'happy',N:[.85,2.25,.1,1],bl:1,burnt:1}];
const st=L.map((l,i)=>i?l.t-.12:0);st.push(D.frames/D.fps);
function thermo(v,k){if(k<=0)return;o.save();o.translate(135,840);o.scale(k,k);const hot=v>0,f=cl((v+260)/760),h=430,c=v>200?'#ff3d2a':v>0?'#ff9a1f':'#39b6ff';o.fillStyle='#fff';o.strokeStyle='#0a0722';o.lineWidth=12;o.beginPath();o.roundRect(-38,-h/2-38,76,h+76,38);o.stroke();o.fill();o.beginPath();o.arc(0,h/2+40,62,0,7);o.stroke();o.fill();o.fillRect(-38,h/2-40,76,60);o.fillStyle='#dcdcea';o.beginPath();o.roundRect(-18,-h/2-16,36,h+20,18);o.fill();o.fillStyle=c;o.beginPath();o.arc(0,h/2+40,44,0,7);o.fill();o.beginPath();o.roundRect(-18,h/2-h*f,36,h*f+40,18);o.fill();o.restore();o.save();o.translate(150,1200);o.scale(k,k);txt((v<0?'−':'')+Math.abs(Math.round(v))+' °C',0,0,'900 62px Poppins','#fff',18);o.restore()}
/* FRAME */
window.draw=(f,cover)=>{const t=f/D.fps;let i=0;while(i<SH.length-1&&t>=st[i+1])i++;const s=SH[i],a=t-st[i],du=st[i+1]-st[i],u=cl(a/du),k=s.k,env=(D.env[f]||0)*.6+(D.env[f+1]||0)*.4;const e=i==21?ss(.25,1,u):u*(1.6-.6*u);
 const sc=s.s,g=s.g||sc;for(const n in sets)sets[n].visible=n==sc;const talkZ=L[i].w=='z'&&t>=L[i].t-.03&&t<L[i].t+L[i].d,talkN=L[i].w=='n'&&t>=L[i].t-.03&&t<L[i].t+L[i].d;
 const punch=.16*Math.exp(-a*7);const cp=s.c.map((v,j)=>mix(v,s.d[j],e));const po=V(cp[0],cp[1],cp[2]),lo=V(cp[3],cp[4],cp[5]);po.sub(lo).multiplyScalar(1.24).add(lo);const hw=po.distanceTo(lo)*.1613;po.lerp(lo,punch);
 const sk=(i==0?.02:0)+(k=='fall'?.02:0)+(k=='wind'?.018:0);po.x+=Math.sin(t*61)*sk+Math.sin(t*.9)*.02;po.y+=Math.cos(t*53)*sk;cam.position.copy(po);cam.lookAt(lo);cam.updateMatrixWorld();sky.position.copy(cam.position);
 let c=CF[g].slice();const bl2=(A,B,m)=>A.map((v,j)=>[0,1,4,9,10].includes(j)?cc(v,B[j],m):j==13?(v&&B[13]?[cc(v[0],B[13][0],m),mix(v[1],B[13][1],m),mix(v[2],B[13][2],m)]:v||B[13]):mix(v,B[j],m));
 const rise=k=='rise'?ss(.05,.8,u):0;if(k=='rise')c=bl2(CF.vlow,CF.vhigh,rise);if(k=='set')c=bl2(CF.merc,CF.mercn,ss(.35,1,u));
 U.a.value.set(c[0]);U.b.value.set(c[1]);U.s.value=c[2];U.n.value=c[3];U.t.value=t;U.be.value=0;key.color.set(c[4]);key.intensity=c[5];key.position.set(c[6],c[7],c[8]);key.target.position.set(0,1,0);hemi.color.set(c[9]);hemi.groundColor.set(c[10]);hemi.intensity=c[11];S.environmentIntensity=c[12];S.fog=c[13]?new T.Fog(c[13][0],c[13][1],c[13][2]):null;rim.color.set(c[1]);rim.intensity=1.5;lamp.intensity=g=='mercn'||k=='set'?.8:0;nl.intensity=0;
 Z.visible=true;Z.position.set(...(s.zp||[0,0,0]));Z.rotation.set(0,0,0);N.visible=!s.nN;N.scale.setScalar(1);
 if(N.visible){N.position.set(s.N[0],s.N[1],s.N[2]);N.scale.setScalar(s.N[3])}
 if(sc=='merc'){const q=s.sun;sunB.visible=sunGl.visible=!!q;if(q){const y=k=='set'?mix(q[1],-1.5,ss(.05,.95,u)):q[1];sunB.position.set(q[0],y,-40);sunB.scale.setScalar(q[2]);sunGl.position.set(q[0],y,-39)}}
 if(sc=='mars'){const p=dust.q.geometry.attributes.position;for(let j=0;j<dust.n;j++){p.array[j*3]=((dust.b[j*3]+4.5+t*1.6)%9)-4.5;p.array[j*3+1]=dust.b[j*3+1]+Math.sin(t*1.4+j)*.1}p.needsUpdate=true}
 if(sc=='jup'){jup.rotation.set(.1,t*.12+3.9,.08);Z.position.y=Math.sin(t*1.6)*.07;Z.rotation.set(0,Math.sin(t*.8)*.15,Math.sin(t*1.1)*.08)}
 if(sc=='cloud'){const pc=PC[g];puM.forEach((m,j)=>{m.color.set(pc[j]);if(k=='rise')m.color.set(PC.vlow[j]).lerp(new T.Color(pc[j]),rise)});const wd_=k=='wind',fl=k=='fall',sea=g[0]=='v';
  puffs.forEach((q,j)=>{let z=-2.4-h2(j,3)*10,w=10,x=(h2(j,1)-.5)*w,y=(h2(j,2)-.5)*11+1.5,sz=.7+h2(j,4)*.8;if(fl)y=((h2(j,2)*11+t*8)%11)-4;if(wd_){w=15;x=((h2(j,1)*w-t*12)%w+w)%w-w/2}
   if(g=='ura'){y=j%2?-1.2-h2(j,2)*2:4.5+h2(j,2)*3;x+=Math.sin(t*.5+j)*.2}
   if(sea){z=1.5-h2(j,3)*30;x=(h2(j,1)-.5)*(9-z*.8);y=-2.6-h2(j,2)*1.2;sz=1.1+h2(j,4)*1.3+(-z)*.05;x+=Math.sin(t*.3+j)*.25;if(k=='rise'){const v=((h2(j,2)+a*.32)%1);y=mix(mix(10,-7,v),y,ss(.45,.95,u));if(z>-2)z-=5}}
   q.position.set(x,y,z);q.scale.set(sz*(wd_?1.8:1),sz*(wd_?.55:1),sz)});
  strk.forEach((q,j)=>{q.visible=wd_||fl;if(wd_){q.position.set((((h2(j,5)*14-t*26)%14)+14)%14-7,(h2(j,6)-.3)*6+.8,1.8-h2(j,7)*5);q.scale.set(1.4,.018,.018)}else if(fl){q.position.set((h2(j,5)-.5)*7,((h2(j,6)*9+t*17)%9)-3,1.4-h2(j,7)*5);q.scale.set(.016,1.1,.016)}});
  acid.forEach((q,j)=>{q.visible=k=='acid';const v=(h2(j,3)+t*1.1)%1;q.position.set((h2(j,1)-.5)*4.6,mix(4.2,0,v),1.5-h2(j,2)*3.2)});
  Bl.visible=!!s.bl;Bl.position.set(0,0,0);Bl.rotation.set(0,0,0)}
 if(s.bl){const sw=k=='wind'?.13:0;Bl.rotation.z=sw+Math.sin(t*(k=='wind'?5:.9))*(k=='wind'?.03:.018);Z.rotation.z=Bl.rotation.z;if(k=='rise'){const y=mix(-.5,0,rise);Bl.position.y=y;Z.position.y=y;N.position.y+=y}}
 if(k=='fall'){Z.rotation.set(-.12,Math.sin(t*1.7)*.35,i==12?.42+Math.sin(t*2.4)*.12:Math.sin(t*2)*.28);Z.position.set(i==12?.2:0,Math.sin(t*2.6)*.1,0)}
 // ze
 {const cold=s.cold?s.cold*(i==7?1:ss(0,.7,a)):0,hot=s.hot||0,sh=cold>0||k=='wind';let x=E_[k=='close'?'worry':s.x],p=P[s.p];
  if(i==15&&u>.6)x=E_.flat;if(i==20&&a<.85)x=E_.worry;
  const en=ss(0,.16,a);p=p.map((q,j)=>Array.isArray(q)?q.map((v,m)=>mix(P.idle[j][m],v,.35+.65*en)):q);if(s.p=='panL')p=p.map((q,j)=>j==1?[q[0],q[1]+Math.sin(t*15)*.07,q[2]]:q);
  arms(p,t,sh);const br=Math.sin(t*2.4)*.008;body.scale.set(1-br*.5,1+br,1);HD.position.y=1.72+br*1.5+(talkZ?env*.03:0);const lk=i==20&&a<.85?[.2,.9]:s.look||[0,0];HD.rotation.set(-lk[1]*.22+(talkZ?Math.sin(t*6)*.025:0),lk[0]*.45+Math.sin(t*1.1)*.03,Math.sin(t*1.7)*.03+(sh?Math.sin(t*47)*.012:0));
  const fr=k=='fall'||s.float;LG.forEach(l=>{const w=fr?.12:0;link(l.a,V(l.s*.18,.5,0),V(l.s*(.2+w),.16,.02),.145);l.b.position.x=l.s*(.21+w);l.b.rotation.x=fr?Math.sin(t*(k=='fall'?9:3)+l.s)*.35:0});
  const bl=(t*.37+.13)%1<.045||(t*.61+.4)%1<.03?.1:1;eyes.forEach(([g,q])=>{g.scale.y=x.e*bl;g.scale.x=mix(1,x.e,.5);q.position.set(lk[0]*.045,lk[1]*.045,0)});brows.forEach((q,j)=>{const m=j?1:-1;q.position.y=.215+x.b+(talkZ?env*.012:0);q.rotation.z=Math.PI/2+m*x.r});
  mouth(x.w*(talkZ?1-env*.18:1),x.s,talkZ?.012+env*.12:x==E_.shock?.07:x==E_.happy?.05:0);ball.scale.setScalar(.055*(1+.12*Math.sin(t*8)));cheek.forEach(q=>q.visible=false);
  const tint=q=>new T.Color(q).lerp(new T.Color(0xe8402a),hot*.62).lerp(new T.Color(0x5b9fe0),cold*.6);skin.color.copy(tint(0xc17a49));nose.material.color.copy(tint(0xb06838));scf.visible=!!s.scarf;
  // chapéu
  Hat.visible=!s.nohat;Hat.position.set(-.04,.56,-.04);Hat.rotation.set(-.08,0,.1);htM.color.set(s.burnt?0xb89a6a:0xffffff);if(k=='acid')htM.color.set(0xffffff).lerp(new T.Color(0xa88a50),ss(.4,1,u));if(k=='fall')Hat.position.y=.82+Math.sin(t*7)*.06;if(s.hatfly){const w=ss(.35,.95,u);Hat.position.set(-.04-w*5.5,.56+Math.sin(w*3)*1.0,-w*1.5);Hat.rotation.z=.1+w*9}
  // frigideira
  Pop.visible=k=='pop';Pan.visible=!!P[s.p]&&(s.p=='pan'||s.p=='panL'||s.p=='fall');Pop.position.set(.5,1.38,.72);Pop.rotation.set(0,-.12,-.12+Math.sin(t*3)*.05);
  Pan.position.set(-.13,1.0+Math.sin(t*2.2)*.012,.86);Pan.rotation.set(.34,0,0);if(k=='fall'){Pan.position.set(.72+Math.sin(t*2)*.05,2.3,.25);if(i==11)Pan.position.set(.38,2.95+Math.sin(t*2.4)*.1,.2);Pan.rotation.set(.5+Math.sin(t*3)*.3,t*1.3,Math.sin(t*2.3)*.4)}
  Eg.g.visible=!!s.eg;Eg.g.position.set(0,.055,0);Eg.g.rotation.set(0,0,0);if(s.eg)eggSet(s.eg[0],s.eg[1],i==6?ss(0,.5,u):ss(.15,.85,u));const dr=k=='close'?ss(.35,.95,u):i==5?1:0;Eg.m.scale.set(.33*(1-.22*dr),.05*(1-.5*dr),.31*(1-.22*dr));Eg.q.scale.set(.13*(1-.2*dr),.095*(1-.6*dr),.13*(1-.2*dr));
  if(k=='fall')Eg.g.position.y=.32+Math.sin(t*5)*.08;if(k=='toss'){const w=(a*1.1)%1;Eg.g.position.y=.055+Math.sin(w*Math.PI)*.5;Eg.g.rotation.x=w*6.283}
  IceB.visible=s.fx=='ice'||s.fx=='both';if(IceB.visible){const w=s.fx=='both'?.5:i==6?ss(.1,.5,u):1;IceB.scale.set(s.fx=='both'?.5:1,Math.max(.01,s.fx=='both'?1:w),1);IceB.position.set(s.fx=='both'?-.17:0,.03+.14*IceB.scale.y,0)}
  bub.forEach((q,j)=>{q.visible=s.fx=='boil'||s.fx=='both';const v=(h2(j,4)+t*(1.4+h2(j,5)))%1,m=k=='close'?1-ss(.55,.9,u):1;q.scale.setScalar(Math.max(.001,(.018+.05*v)*m));q.position.y=.09+v*.07;q.position.x=(h2(j,1)-.5)*.5;if(s.fx=='both')q.position.x=.05+h2(j,1)*.24})}
 E2.g.visible=!!s.eggfly;if(s.eggfly){const w=ss(.02,.75,u);E2.g.position.set(-.13-w*5,1.15+Math.sin(w*2.6)*1.6,.86-w*6);E2.g.rotation.set(w*9,w*4,w*7);E2.g.scale.setScalar(1.25)}
 // fumaça
 S.updateMatrixWorld();const pw=Pan.getWorldPosition(V(0,0,0)),fx=s.fx;SM.forEach((q,j)=>{const on=(fx=='smoke'||fx=='steam'||fx=='boil'||fx=='both');q.visible=on;if(!on)return;const sm=fx=='smoke',v=(h2(j,8)+t*(sm?.5:.42))%1,fade=k=='close'?1-ss(.7,1,u):1;q.position.set(pw.x-(sm?.32+v*.35:0)+(h2(j,9)-.5)*.5+Math.sin(v*5+j)*.12*(1+v)+(fx=='both'?.15:0),pw.y+.12+v*(sm?1.7:1.0),pw.z-(sm?.1:.0)-v*.35);q.scale.setScalar((sm?.35:.2)+v*(sm?.75:.45));q.material.color.set(sm?0x2a211e:0xffffff);q.material.opacity=(sm?.6:.32)*Math.sin(Math.PI*Math.min(1,v*1.05))*fade});
 if(N.visible){nl.intensity=.5;N.position.y+=Math.sin(t*2.3)*.045;N.lookAt(cam.position.x*.6,cam.position.y,cam.position.z);N.rotation.z+=Math.sin(t*1.9)*.07;nb.forEach((q,j)=>{const v=talkN?.02+env*.075*(.5+.5*Math.sin(t*31+j*1.7)):.012;q.scale.set(.02,v,.012)});const q=(t*.43)%1<.04?.15:1;ne.forEach(m=>m.scale.y=.045*q)}
 R.render(S,cam);o.drawImage(R.domElement,0,0,W,H);
 const vg=o.createRadialGradient(W/2,H*.45,H*.3,W/2,H*.5,H*.72);vg.addColorStop(0,'rgba(5,3,25,0)');vg.addColorStop(1,'rgba(5,3,25,.42)');o.fillStyle=vg;o.fillRect(0,0,W,H);
 if(cover){txt(cover[0],W/2,1420,`900 ${cover[2]||140}px Poppins`,'#fff',30);txt(cover[1],W/2,1612,`900 ${cover[3]||150}px Poppins`,'#ffd23d',32);return}
 if(t<3.7)qbox(t,t<.3?mix(.9,1,ss(0,.3,t)):1-ss(3.5,3.7,t)*.999);
 const PL={1:['VÊNUS','#c9480f',3.8-st[1]],2:['MERCÚRIO','#6f6863',.4],6:['NOITE EM MERCÚRIO','#2b3f9a',.1],8:['MARTE','#b8431c',.2],10:['JÚPITER','#b06a38',.2],11:['SEM CHÃO!','#d81e3f',.6],13:['URANO','#1593a8',.1],14:['NETUNO','#1f45c8',.2],19:['ÁCIDO SULFÚRICO','#8a8a0a',1.4],20:['SEGUE O ZÉ','#ff3d5a',1.0],21:['CONTA NOS COMENTÁRIOS','#ff3d5a',2.0]}[i];
 if(PL)pill(PL[0],270,pop(a-PL[2])*(i==20?1+.03*Math.sin(t*7):1),PL[1],PL[0].length>16?54:PL[0].length>10?62:78);
 if(i==14){const q=pop(a-1.7);if(q>0){o.save();o.translate(W/2,430);o.scale(q,q);txt('+ de 2.000 km/h',0,0,'900 84px Poppins','#ffd23d',18);o.restore()}}
 if(k=='rise')pill(Math.round(50*rise)+' km DE ALTURA',270,pop(a-.4),'#c9720f',66);
 const TH={1:[20,460,1.2],3:[20,430,.3],6:[430,-180,.1],13:[0,-224,.5],17:[20,75,.2]}[i];if(TH)thermo(mix(TH[0],TH[1],ss(TH[2]+.2,TH[2]+1.5,a)),pop(a-TH[2]));
 captions(i,t)};
window.shots=st;window.frames=D.frames;window.ready=true;
