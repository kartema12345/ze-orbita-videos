import * as T from 'three';
import {RoomEnvironment} from '/node_modules/three/examples/jsm/environments/RoomEnvironment.js';
const D=await (await fetch('t'+(new URLSearchParams(location.search).get('v')||'')+'.json')).json(),L=D.lines;
const W=1080,H=1920,Q=new URLSearchParams(location.search),RS=+(Q.get('s')||.75);
const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(W*RS,H*RS,false);R.toneMapping=T.ACESFilmicToneMapping;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;
const S=new T.Scene(),cam=new T.PerspectiveCamera(32,W/H,.1,4000);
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
function mouth(w,sm,op){const c=-.235+(sm<0?-.02:0);const top=u=>c+sm*u*u,bot=u=>top(u)-(.016+op)*Math.pow(1-u*u*.98,.55);setS(mo,u=>[w*u,top(u),bot(u)],.016);const th=sm<0?0:Math.min(.036,op*.4);setS(te,u=>{const v=u*.93,h=Math.min(th,(top(v)-bot(v))*.62);return[w*v,top(v)-.001,top(v)-.001-h]},.021);setS(to,u=>{const x=u*.55,b=bot(x)+.006,h=Math.max(0,op*.36)*Math.sqrt(1-u*u);return[w*x,b+h,b]},.020)}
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
function captions(i,t){const g=caps[i];let c=g.find((c,j)=>t<(j<g.length-1?g[j+1][0].a:st[i+1])&&t>=c[0].a-.12);if(!c)return;const fs=82;o.font=`900 ${fs}px Poppins`;const ls=[[]];let w=0;c.forEach(q=>{const m=o.measureText(q.x+' ').width;if(w+m>900&&ls.at(-1).length){ls.push([]);w=0}ls.at(-1).push([q,m]);w+=m});const k=pop(t-c[0].a+.12);o.save();o.translate(W/2,1470);o.scale(k,k);ls.forEach((l,j)=>{let x=-(l.reduce((s,q)=>s+q[1],0)-o.measureText(' ').width)/2;l.forEach(([q,m])=>{txt(q.x,x,j*98,`900 ${fs}px Poppins`,t>=q.a-.03&&t<q.b+.03?({z:'#ffd23d',v:'#ff9a3d',s:'#8f9cc8',n:'#5cf2ff'}[L[i].w]):'#fff',18,'left');x+=m})});o.restore()}
const pv=new T.Vector3();function lab(s,x,y,z,k,c='#fff',dy=-46){if(k<=0)return;pv.set(x,y,z).project(cam);o.save();o.translate((pv.x+1)*W/2,(1-pv.y)*H/2+dy);o.scale(k,k);txt(s,0,0,'800 44px Poppins',c,12);o.restore()}
function qbox(a,k){o.save();o.translate(W/2,205);o.scale(k,k);o.shadowColor='rgba(5,3,25,.45)';o.shadowBlur=26;o.shadowOffsetY=8;o.fillStyle='#fff';o.beginPath();o.roundRect(-405,-84,810,206,42);o.fill();o.shadowColor='transparent';o.fillStyle='#ff3d5a';o.beginPath();o.roundRect(-215,-122,430,72,36);o.fill();o.textAlign='center';o.fillStyle='#fff';o.font='800 38px Poppins';o.fillText('PERGUNTA DO DIA',0,-72);o.fillStyle='#1c1440';o.font='900 52px Poppins';o.fillText('E se você tivesse',0,22,750);o.fillText('que pousar em Marte?',0,90,750);o.restore()}
const canv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;return t};
const inst=(g,m,l,p)=>{const q=new T.InstancedMesh(g,m,l.length),d=new T.Object3D();l.forEach((e,i)=>{d.position.set(e[0],e[1],e[2]);d.scale.set(e[3],e[4]??e[3],e[5]??e[3]);d.rotation.set(e[6]||0,e[7]||0,e[8]||0);d.updateMatrix();q.setMatrixAt(i,d.matrix);if(e[9]!==undefined)q.setColorAt(i,new T.Color(e[9]))});q.castShadow=q.receiveShadow=true;q.frustumCulled=false;p.add(q);return q};

/* pecas reaproveitadas */
const bas=(c,o={})=>new T.MeshBasicMaterial({color:c,toneMapped:false,...o});
const whi=M(0xf6f7ff,.4),dk=M(0x2b2f42,.5),yel=M(0xffc81f,.5),redM=M(0xf0324a,.4),pink=M(0xff9fc0,.7),wood=M(0xa8683a,.8),met=M(0xb9c2d6,.32,{metalness:.55});
const sgn=(t,bg,w=512,h=128,fs=78,c='#fff')=>canv(w,h,g=>{g.fillStyle=bg;g.beginPath();g.roundRect(4,4,w-8,h-8,26);g.fill();g.fillStyle=c;g.font=`900 ${fs}px Poppins`;g.textAlign='center';t.split('|').forEach((q,i,a)=>g.fillText(q,w/2,h/2+fs*.35+(i-(a.length-1)/2)*fs*1.1))});
const plate=(t,bg,w,p,x,y,z,ww=512,hh=128,fs=78,c)=>{const m=new T.Mesh(new T.PlaneGeometry(w,w*hh/ww),new T.MeshBasicMaterial({map:sgn(t,bg,ww,hh,fs,c),transparent:true,toneMapped:false}));m.position.set(x,y,z);p.add(m);return m};
const mts=(p,cols,n,seed,hh=5)=>{for(let i=0;i<n;i++){const g=new T.ConeGeometry(3+h2(i,seed)*4,hh*(.5+h2(i,seed+1)),9,6),a=g.attributes.position;for(let j=0;j<a.count;j++){const k=.8+.45*fb(a.getX(j)*.5+i*7,a.getY(j)*.6,a.getZ(j)*.5);a.setX(j,a.getX(j)*k);a.setZ(j,a.getZ(j)*k)}g.computeVertexNormals();const q=new T.Mesh(g,M(cols[i%cols.length],.95,{flatShading:true}));q.position.set((i/(n-1)-.5)*46,.6,-24-h2(i,seed+3)*7);p.add(q)}};
const Ve=mk('ven');gnd(Ve,0xd06a28,1.1,3,22);rocks(Ve,0x8a3a18,14,44);{const m=M(0x9a3f18,.95,{flatShading:true});for(const[x,z,h,r]of[[-6,-17,6,4.6],[5.5,-20,8,6]]){const q=new T.Mesh(new T.CylinderGeometry(r*.28,r,h,14,4),m);q.position.set(x,h/2-.4,z);Ve.add(q);const l=new T.Mesh(new T.CylinderGeometry(r*.24,r*.24,.2,16),bas(0xffb030));l.position.set(x,h-.38,z);Ve.add(l);glow(0xff7a20,5,Ve,x,h,z+1,.8)}}
const Ju=mk('jup');const jT=ptex((x,y,z)=>{const w=fb(x*2.2+1,y*5,z*2.2)*.5,v=Math.sin(y*17+w*7)*.5+.5;return lm(lm([226,190,150],[176,104,66],v),[250,232,206],fb(x*3,y*11,z*3)*.9)},1024,512);const cm=[M(0xf2d4ac,1),M(0xd99a68,1),M(0xfbe8cc,1),M(0xc27a50,1)];const puffs=[...Array(30)].map((_,i)=>{const g=new T.Group();Ju.add(g);for(let k=0;k<5;k++)el(cm[i%4],(k-2)*.6,(h2(i,k)-.5)*.4,(h2(i,k+9)-.5)*.6,(.5+.5*h2(i,k+3))*1.2,.5+.25*h2(i,k+4),.7,g).castShadow=false;const row=i/30|0;g.userData={x:(h2(i,20)-.5)*20,y:-1.9-h2(i,21)*1.8+(i<8?0:0),z:2-h2(i,22)*16,v:.3+h2(i,23)*.5};return g});
const JB=pl(jT,Ju,{fog:false});JB.scale.setScalar(13);JB.position.set(3,-17.5,-22);JB.material.fog=false;
const Ne=mk('net');const nT=ptex((x,y,z)=>{const v=fb(x*2+3,y*7,z*2+1);let k=lm([26,70,190],[86,160,255],v*1.3);const d=Math.hypot(x-.75,(y+.3)*1.6,z-.55);if(d<.32)k=lm([16,34,120],k,d/.32);if(fb(x*4+8,y*16,z*4)>.63)k=lm(k,[235,245,255],.7);return k},1024,512);const NB=pl(nT,Ne,{fog:false});NB.scale.setScalar(13);NB.position.set(-3,-16.8,-22);const nc=[M(0x4a86ea,1),M(0x7ab4ff,1),M(0xd8ecff,1)];const npf=[...Array(20)].map((_,i)=>{const g=new T.Group();Ne.add(g);for(let k=0;k<4;k++)el(nc[i%3],(k-1.5)*.7,(h2(i,k)-.5)*.3,(h2(i,k+9)-.5)*.6,.9+.6*h2(i,k+3),.3+.2*h2(i,k+4),.6,g).castShadow=false;g.userData={x:(h2(i,20)-.5)*20,y:-1.6-h2(i,21)*1.4,z:1-h2(i,22)*14,v:1.2+h2(i,23)*1.4};return g});
const duck=new T.Group();S.add(duck);{const y=M(0xffd21f,.35,{emissive:0x7a5a00,emissiveIntensity:.35}),r=M(0xff7a1a,.4);el(y,0,.1,0,.2,.13,.14,duck);el(y,.12,.29,0,.1,.1,.095,duck);el(r,.23,.28,0,.055,.025,.05,duck);el(pu,.17,.33,.075,.016,.016,.01,duck);const q=new T.Mesh(new T.ConeGeometry(.07,.16,12),y);q.position.set(-.19,.17,0);q.rotation.z=.9;duck.add(q)}
const E_={happy:{b:.012,r:.0,w:.16,s:.055,e:1},smug:{b:-.01,r:.12,w:.14,s:.05,e:.86},shock:{b:.05,r:.1,w:.1,s:-.01,e:1.13},worry:{b:.03,r:-.38,w:.12,s:-.05,e:1.05},flat:{b:-.025,r:0,w:.1,s:-.004,e:.72},angry:{b:-.03,r:.42,w:.13,s:-.02,e:.92},sleep:{b:-.01,r:-.1,w:.09,s:.02,e:.62}};
const earN=(x,y,z)=>fb(x*1.9+4,y*1.9+2,z*1.9+7,6);
const earT=ptex((x,y,z)=>{const n=earN(x,y,z),cw=fb(x*3+9,y*6,z*3+1,5);let c=n>.5?lm([92,178,82],[206,184,112],(n-.5)*7):lm([18,70,170],[46,140,220],(n-.32)*5);if(Math.abs(y)>.86)c=[242,248,255];return lm(c,[255,255,255],(cw-.5)*5)},1024,512);
const big=(s,y,k,c='#ffd23d',fs=84,x=W/2)=>{if(k<=0)return;o.save();o.translate(x,y);o.scale(k,k);txt(s,0,0,`900 ${fs}px Poppins`,c,20);o.restore()};
/* pecas reaproveitadas */
const face=(p,r,dkc=0x0a0a20)=>{const g=new T.Group();p.add(g);const ey=[-1,1].map(s=>{const e=new T.Group();e.position.set(s*.3*r,.12*r,.93*r);e.rotation.y=s*.3;g.add(e);el(ew,0,0,0,.17*r,.21*r,.07*r,e);el(pu,-s*.02*r,0,.05*r,.09*r,.12*r,.04*r,e);el(hi,.04*r,.06*r,.09*r,.035*r,.035*r,.02*r,e);return e});const mt=new T.Mesh(new T.TorusGeometry(.22*r,.035*r,10,30,Math.PI),bas(dkc));mt.rotation.z=Math.PI;mt.position.set(0,-.14*r,.97*r);g.add(mt);for(const s of[-1,1])el(M(0xff8ab0,.7,{transparent:true,opacity:.75}),s*.5*r,-.12*r,.84*r,.11*r,.07*r,.04*r,g);g.userData.ey=ey;return g};
const FM=[...Array(26)].map((_,i)=>{const q=new T.Sprite(new T.SpriteMaterial({map:glowT,color:0x2a2024,transparent:true,depthWrite:false,opacity:.5}));S.add(q);return q});
const fumo=(x,y,z,t,o_=.6,w=1)=>FM.forEach((q,i)=>{const v=(i/26+t*.45)%1;q.visible=true;q.position.set(x+Math.sin(i*2.4+t*1.5)*.22*v*w+(h2(i,3)-.5)*.35*w,y+v*1.35,z+.05*Math.cos(i));q.scale.setScalar(.25+.75*v);q.material.opacity=o_*Math.sin(v*3.14)});
const FOG=new T.PointLight(0xffb060,0,7);S.add(FOG);
/* fogo */
const flaT=(()=>{const c=document.createElement('canvas');c.width=128;c.height=192;const g=c.getContext('2d');for(let i=0;i<26;i++){const v=i/25,r=52*(1-v*.86);const y=138-v*18;g.globalAlpha=.075;g.fillStyle='#fff';g.beginPath();g.moveTo(64,y-150*(1-v*.62)+8);g.bezierCurveTo(64+r*.5,y-70*(1-v*.5),64+r*1.25,y-10,64,y+r*.85);g.bezierCurveTo(64-r*1.25,y-10,64-r*.5,y-70*(1-v*.5),64,y-150*(1-v*.62)+8);g.fill()}return new T.CanvasTexture(c)})();
const FL_=[...Array(90)].map(()=>{const q=new T.Sprite(new T.SpriteMaterial({map:flaT,color:0xffa030,transparent:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false}));S.add(q);return q});
const fc=[new T.Color(0xffe08a),new T.Color(0xff8a1c),new T.Color(0xe02a08)];
let is0=false;const fogo=(i0,n,x,y,z,w,h,t,k=1)=>{for(let j=0;j<n;j++){const q=FL_[i0+j],v=(j/n+t*1.35+h2(j,i0)*.3)%1;q.visible=k>.01;q.position.set(x+(h2(j,i0+5)-.5)*w*(1-.55*v)+Math.sin(t*9+j*2)*.05*w,y+v*h*.75,z+(h2(j,i0+9)-.5)*w*.5);const s=w*(.95-.65*v)*k;q.scale.set(s*.8,s*1.5,1);q.material.color.copy(v<.45?fc[0]:fc[1]).lerp(v<.45?fc[1]:fc[2],v<.45?v/.45:(v-.45)/.55);q.material.opacity=Math.min(1,v*8)*(1-v)*(is0?.6:1.1)*Math.min(1,k)}};

function opc(a,b,k,sel=-1,ca='#e0701a',cb='#c8321a'){if(k<=0)return;o.save();o.translate(W/2,285);o.scale(k,k);[[a,-1,ca],[b,1,cb]].forEach(([s,d,c],i)=>{const on=sel==i,z=sel<0||on?1:.86;o.save();o.translate(d*238,0);o.scale(z*(on?1.04:1),z*(on?1.04:1));o.globalAlpha=sel<0||on?1:.55;o.fillStyle=c;o.strokeStyle='#fff';o.lineWidth=on?12:7;o.beginPath();o.roundRect(-186,-62,372,124,36);o.fill();o.stroke();o.fillStyle='#fff';o.textAlign='center';o.font='900 58px Poppins';o.fillText(s,0,20);o.restore()});txt('ou',0,16,'900 50px Poppins','#ffd23d',14);o.restore()}
const d3_=new T.Object3D(),sety=(m,i,x,y,z,sx=1,sy=1,sz=1,rx=0,ry=0,rz=0)=>{d3_.position.set(x,y,z);d3_.scale.set(sx,sy,sz);d3_.rotation.set(rx,ry,rz);d3_.updateMatrix();m.setMatrixAt(i,d3_.matrix)};
const EA=pl(earT,S,{fog:false}),AT=new T.Mesh(new T.SphereGeometry(1,64,48),new T.ShaderMaterial({transparent:true,depthWrite:false,side:1,blending:T.AdditiveBlending,vertexShader:'varying vec3 n,v;void main(){vec4 w=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-w.xyz);gl_Position=projectionMatrix*w;}',fragmentShader:'varying vec3 n,v;void main(){float f=pow(clamp(-dot(n,v)*3.2,0.,1.),1.6);gl_FragColor=vec4(vec3(.25,.6,1.)*f*.9,f);}'}));S.add(AT);EA.castShadow=EA.receiveShadow=false;
const terra=(x,y,z,s,r=0,rx=.3)=>{EA.visible=AT.visible=true;EA.position.set(x,y,z);EA.scale.setScalar(s);EA.rotation.set(rx,r,0);AT.position.copy(EA.position);AT.scale.setScalar(s*1.06)};
const PT=new T.InstancedMesh(new T.SphereGeometry(1,12,10),bas(0xffffff),64);PT.frustumCulled=false;for(let i=0;i<64;i++)PT.setColorAt(i,new T.Color(0xffffff));S.add(PT);
const IS=new T.Group();S.add(IS);{link(cy(met,IS),V(-1.5,0,0),V(1.5,0,0),.05);for(const s of[-1,1])for(const x of[.85,1.35])for(const y of[-1,1]){rb(M(0xd88a1c,.35,{metalness:.4,emissive:0x8a4a00,emissiveIntensity:.35}),.34,.95,.02,.008,s*x,y*.58,0,IS);for(let i=0;i<4;i++)rb(dk,.34,.012,.026,.004,s*x,y*(.25+i*.22),0,IS)}for(const[x,l]of[[0,.5],[-.34,.3],[.34,.3]]){const c=cy(whi,IS);link(c,V(x,-l,.12),V(x,l,.12),.15);el(whi,x,l,.12,.15,.1,.15,IS);el(whi,x,-l,.12,.15,.1,.15,IS)}const c=cy(met,IS);link(c,V(-.45,0,.14),V(.45,0,.14),.13)}
const jaT=canv(512,512,g=>{g.fillStyle='#070626';g.fillRect(0,0,512,512);for(let i=0;i<70;i++){g.fillStyle='#fff';g.globalAlpha=.3+.7*h2(i,2);g.fillRect(h2(i,1)*512,h2(i,3)*300,3,3)}g.globalAlpha=1;const a=g.createRadialGradient(256,760,440,256,760,520);a.addColorStop(0,'#2a8af0');a.addColorStop(.8,'#5ac0ff');a.addColorStop(1,'rgba(120,200,255,0)');g.fillStyle=a;g.beginPath();g.arc(256,760,520,0,7);g.fill();g.fillStyle='#58b060';g.beginPath();g.ellipse(170,400,90,38,.3,0,7);g.fill();g.beginPath();g.ellipse(380,440,70,30,-.3,0,7);g.fill();g.fillStyle='rgba(255,255,255,.85)';for(let i=0;i<9;i++){g.beginPath();g.ellipse(60+i*50,350+60*h2(i,5)+Math.abs(i-4)*9,34,9,.1,0,7);g.fill()}});
const jan=(p,x,y,z,r,m)=>{const q=new T.Mesh(new T.CircleGeometry(r,48),bas(0xffffff,{map:jaT}));q.position.set(x,y,z);p.add(q);const t=new T.Mesh(new T.TorusGeometry(r,.1,14,50),m);t.position.set(x,y,z+.03);p.add(t);for(let i=0;i<10;i++){const a=i*.6283;el(met,x+Math.cos(a)*r*1.0,y+Math.sin(a)*r,z+.13,.035,.035,.02,p)}};
const sala=(n,cs,tr)=>{const G=mk(n),l=[],f=[];for(let k=0;k<12;k++){const z=-3.6+k*1.05;for(let j=0;j<5;j++){const y=-.55+j*1.05;for(const s of[-1,1])l.push([s*2.25,y,z,.16,.97,.97,0,0,0,cs[(k*2+j*3+(s>0?1:0))%cs.length]])}for(let i=0;i<4;i++){const x=-1.58+i*1.05;for(const y of[-1.1,4.2])l.push([x,y,z,.97,.16,.97,0,0,0,cs[(k+i*2)%cs.length]])}}for(let i=0;i<4;i++)for(let j=0;j<5;j++)l.push([-1.58+i*1.05,-.55+j*1.05,-4.15,.97,.97,.16,0,0,0,cs[(i*3+j*2)%cs.length]]);
 inst(new RB(1,1,1,3,.06),M(0xffffff,.6),l,G).castShadow=false;const b=new T.Mesh(new T.BoxGeometry(4.7,5.6,14),M(tr,.9,{side:1}));b.position.set(0,1.55,2);G.add(b);
 for(const s of[-1,1])for(const y of[.35,3.0]){link(cy(M(0x2f6af0,.4),G),V(s*2.02,y,-3.4),V(s*2.02,y,6),.035);for(let z=-3;z<4;z+=1.4)link(cy(met,G),V(s*2.18,y,z),V(s*2.02,y,z),.025)}for(const x of[-.8,.8]){const q=rb(bas(0xffffff),.18,.05,8,.02,x,4.08,.5,G);q.castShadow=false}return G};
const Is=mk('bon');
const boneco=(c,h_,sk)=>{const g=new T.Group();Is.add(g);const m=M(c,.7),s=M(sk,.6),h=M(h_,.7);el(m,0,.55,0,.27,.4,.2,g);el(s,0,1.18,0,.25,.28,.25,g);el(h,0,1.3,-.05,.265,.22,.25,g);for(const q of[-1,1]){el(ew,q*.09,1.2,.225,.055,.07,.03,g);el(pu,q*.09,1.2,.25,.026,.032,.015,g);el(s,q*.25,1.17,0,.045,.07,.04,g)}const mt=new T.Mesh(new T.TorusGeometry(.07,.018,8,20,Math.PI),bas(0x5a1a20));mt.rotation.z=Math.PI;mt.position.set(0,1.09,.235);g.add(mt);rb(whi,.2,.09,.03,.01,0,.72,.2,g);const lim=[...Array(4)].map(()=>[cy(m,g),cy(m,g),el(s,0,0,0,.085,.085,.085,g)]);g.userData.set=(a)=>a.forEach(([p,q,r],i)=>{link(lim[i][0],V(...p),V(...q),.085);link(lim[i][1],V(...q),V(...r),.075);lim[i][2].position.set(...r);if(i>1){lim[i][2].material=whi;lim[i][2].scale.set(.09,.08,.14)}});return g};
const LAN=new T.Group();S.add(LAN);{const p=M(0xf0c078,.8),g=M(0x5ac83a,.7),t_=M(0xe83a2a,.6);rb(p,.5,.13,.36,.05,0,.12,0,LAN);rb(g,.54,.05,.4,.02,0,.04,0,LAN);rb(t_,.48,.05,.34,.02,0,-.01,0,LAN);rb(p,.5,.12,.36,.05,0,-.09,0,LAN)}
/* V44: pouso em Marte. Capsula com janelao, bloco de foguetes, paraquedas, bicicleta e chao que sobe. Tudo num bloco */
{Object.assign(P,{
vidro:[[-.62,1.02,.3],[-.62,1.36,.56],[.62,1.02,.3],[.62,1.36,.56],0,0],
olhos:[[-.62,1.25,.35],[-.2,1.7,.6],[.62,1.25,.35],[.2,1.7,.6],0,0],
cima:[[-.66,1.02,.16],[-.7,1.36,.4],[.66,1.1,.2],[.66,1.62,.42],0,1],
volante:[[-.58,.92,.3],[-.3,1.16,.62],[.58,.92,.3],[.3,1.16,.62],0,0],
ergue:[[-.6,1.0,.35],[-.34,1.3,.66],[.6,1.0,.35],[.3,1.3,.66],0,0],
cabeca:[[-.64,1.3,.16],[-.48,1.86,.34],[.64,1.3,.16],[.48,1.86,.34],0,0],
guidao:[[-.64,.98,.2],[-.84,1.16,.36],[.7,.86,-.02],[.42,.66,.2],0,0],
vocev:[[-.64,.98,.2],[-.84,1.16,.36],[.56,.92,.34],[.42,1.0,.72],0,2],
festa:[[-.68,1.16,.1],[-.84,1.72,.22],[.7,1.16,.1],[.88,1.72,.22],0,0]});
{const nk=cy(skin,Z);nk.scale.set(.15,.22,.15);nk.position.y=1.26}
el(hair,0,.335,.17,.33,.105,.25,HD);
sky.renderOrder=-10;
const SKA=0xcf8f58,SKB=0xf2cf9e,CX=-.48,CY=1.52;
/* ---------- cinto do Ze ---------- */
const CIN=new T.Group();Z.add(CIN);{const m=M(0x1aa6a6,.7);for(const s of[-1,1]){const q=rb(m,.085,.62,.05,.02,s*.17,.93,.37,CIN);q.rotation.z=s*.3;q.rotation.x=-.06}el(M(0xffd23d,.3,{metalness:.5}),0,.68,.4,.08,.08,.04,CIN)}
/* ---------- chao de Marte: um plano, tres escalas da mesma textura ---------- */
const GR=new T.Group();S.add(GR);
const gT=canv(1024,1024,(g,w,h)=>{g.fillStyle='#b4b4b4';g.fillRect(0,0,w,h);const W_=(x,y,r,f)=>{for(const a of[-w,0,w])for(const b of[-h,0,h])if(x+a+r>0&&x+a-r<w&&y+b+r>0&&y+b-r<h)f(x+a,y+b)};
 for(let i=0;i<420;i++){const x=h2(i,1)*w,y=h2(i,2)*h,r=30+110*h2(i,3),c=h2(i,4)>.5?'255,255,255':'70,70,70';W_(x,y,r,(X,Y)=>{const q=g.createRadialGradient(X,Y,0,X,Y,r);q.addColorStop(0,`rgba(${c},.13)`);q.addColorStop(1,`rgba(${c},0)`);g.fillStyle=q;g.fillRect(X-r,Y-r,2*r,2*r)})}
 for(let i=0;i<70;i++){const x=h2(i,11)*w,y=h2(i,12)*h,r=7+62*h2(i,13)**3.2;W_(x,y,r*1.6,(X,Y)=>{let q=g.createRadialGradient(X,Y,r*.8,X,Y,r*1.55);q.addColorStop(0,'rgba(255,255,255,.55)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.beginPath();g.arc(X,Y,r*1.55,0,7);g.fill();q=g.createLinearGradient(X,Y-r,X,Y+r);q.addColorStop(0,'rgb(78,78,84)');q.addColorStop(.55,'rgb(138,138,138)');q.addColorStop(1,'rgb(214,214,208)');g.fillStyle=q;g.beginPath();g.arc(X,Y,r,0,7);g.fill()})}});
const DT={value:new T.Vector2(.5,.4)};gT.repeat.set(90,90);gT.anisotropy=16;
{const m=new T.MeshStandardMaterial({color:0xc65a2c,roughness:1,map:gT});m.onBeforeCompile=s=>{s.uniforms.dt=DT;s.fragmentShader='uniform vec2 dt;\n'+s.fragmentShader.replace('#include <map_fragment>','vec3 q1=texture2D(map,vMapUv).rgb/.45,q2=texture2D(map,vMapUv*5.3+.31).rgb/.45,q3=texture2D(map,vMapUv*27.7+.17).rgb/.45;diffuseColor.rgb*=q1*mix(vec3(1.),q2,dt.x)*mix(vec3(1.),q3,dt.y);')};
 const f=new T.Mesh(new T.PlaneGeometry(6000,6000),m);f.rotation.x=-Math.PI/2;f.receiveShadow=true;GR.add(f)}
rocks(GR,0x9a4020,16,71);mts(GR,[0xb4582e,0xbc6236,0xa85028],11,31,5);GR.children.slice(-11).forEach((q,i)=>{q.scale.set(2.1+h2(i,5),.34+.2*h2(i,8),1.5);q.position.z-=14+8*h2(i,9);q.position.y=.2;q.position.x*=1.25});
/* ---------- capsula ---------- */
const K=new T.Group();S.add(K);const RC=1.15,T0=.98;K.add(Z,N);
{const ye=M(0xffc21f,.42),cr=M(0xfff0d2,.8,{side:1});const mk_=(r,m)=>{const g=new T.SphereGeometry(r,64,40,0,Math.PI*2,T0,Math.PI-T0);g.rotateX(Math.PI/2);const q=new T.Mesh(g,m);q.castShadow=q.receiveShadow=true;K.add(q);return q};mk_(RC,ye);mk_(RC-.05,cr).castShadow=false;
 const rr_=RC*Math.sin(T0),zz=RC*Math.cos(T0);const t=new T.Mesh(new T.TorusGeometry(rr_,.075,16,64),M(0x1aa6a6,.4));t.position.z=zz;t.castShadow=true;K.add(t);for(let i=0;i<16;i++){const a=i/16*6.283;el(met,Math.cos(a)*rr_,Math.sin(a)*rr_,zz+.07,.028,.028,.02,K)}
 /* brilho do vidro */
 for(const[a0,a1,r]of[[2.1,2.75,.84],[2.86,3.02,.84]]){const g=[];for(let i=0;i<=10;i++){const a=mix(a0,a1,i/10);g.push(V(Math.cos(a)*r,Math.sin(a)*r,zz+.03))}K.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(g),16,.018,8),gm))}
 /* painel, botoes, bancos */
 const na=M(0x2f3f8a,.5);rb(na,1.34,.34,.3,.06,0,-.68,.62,K);const cs=[0xff3d5a,0xffd23d,0x2ac87a,0x4df3ff,0xff8a1a];for(let i=0;i<7;i++)el(M(cs[i%5],.3,{emissive:cs[i%5],emissiveIntensity:.5}),-.15+i*.11,-.6,.78,.036,.036,.03,K);
 for(const x of[-.34,.48])rb(M(0xe0504a,.8),.56,.9,.14,.07,x,.0,-.5,K);
 for(let i=0;i<9;i++){const a=.5+i*.27;el(M(0xd8b88a,.7),Math.cos(a)*.86,Math.sin(a)*.86,-.45,.04,.04,.03,K)}
 /* faixa, pes */
 for(let i=0;i<3;i++){const a=i*2.094+1.57,x=Math.cos(a)*.78,z=Math.sin(a)*.78;link(cy(met,K),V(x*.8,-.85,z*.8),V(x,-CY+.08,z),.045);const d=cy(dk,K);d.scale.set(.15,.07,.15);d.position.set(x,-CY+.05,z)}
 plate('ZÉ 1','#ff3d5a',.42,K,-.78,-.84,.5,256,128,84).rotation.set(.5,-.75,-.35)}
/* volante de brinquedo */
const VO=new T.Group();K.add(VO);{const t=new T.Mesh(new T.TorusGeometry(.17,.034,12,36),M(0xff3d9a,.4));t.castShadow=true;VO.add(t);for(let i=0;i<3;i++)link(cy(M(0xff3d9a,.4),VO),V(0,0,0),V(Math.cos(i*2.094+1.57)*.17,Math.sin(i*2.094+1.57)*.17,0),.02);el(yel,0,0,.02,.055,.055,.035,VO)}
/* ---------- bloco dos foguetes ---------- */
const BL=new T.Group();S.add(BL);const FLa=[];{const tq=M(0x1aa6a6,.45);const c=cy(tq,BL);c.scale.set(.62,.2,.62);const c2=cy(whi,BL);c2.scale.set(.44,.1,.44);c2.position.y=.13;for(let i=0;i<4;i++){const a=i*1.5708+.7854,x=Math.cos(a),z=Math.sin(a);link(cy(met,BL),V(x*.5,0,z*.5),V(x*1.5,.0,z*1.05),.06);el(M(0xf0e4c8,.5),x*.75,.13,z*.62,.17,.17,.17,BL);const n=new T.Mesh(new T.ConeGeometry(.17,.3,20,1,true),M(0x50566e,.4,{metalness:.5,side:2}));const g=new T.Group();g.position.set(x*1.5,-.08,z*1.05);g.rotation.z=x>0?.3:-.3;BL.add(g);n.position.y=-.1;n.castShadow=true;g.add(n);
 const f1=new T.Mesh(new T.ConeGeometry(.15,1,16,1,true),bas(0xff7a1c,{transparent:true,opacity:.75,depthWrite:false,side:2})),f2=new T.Mesh(new T.ConeGeometry(.085,1,16),bas(0xfff0a8,{transparent:true,opacity:.95,depthWrite:false}));for(const f of[f1,f2]){f.geometry.translate(0,.5,0);f.scale.y=-1;f.rotation.x=0;g.add(f)}f1.geometry.rotateX(0);FLa.push([f1,f2,glow(0xffa040,.9,g,0,-.35,0,.7)])}}
/* ---------- paraquedas ---------- */
const PQ=new T.Group();S.add(PQ);const pqT=canv(512,64,g=>{for(let i=0;i<16;i++){g.fillStyle=i%2?'#12b0b0':'#fff6e6';g.fillRect(i*32,0,32,64)}});const pqG=new T.SphereGeometry(1.45,64,16,0,Math.PI*2,0,1.32),pqP=pqG.attributes.position.array.slice();{const m=new T.Mesh(pqG,new T.MeshStandardMaterial({map:pqT,side:2,roughness:.9}));m.castShadow=true;PQ.add(m)}
const LP_=[...Array(12)].map(()=>cy(M(0xfff6e6,.8),PQ));
/* ---------- bicicleta ---------- */
const mkR=(p,r=.28)=>{const g=new T.Group();p.add(g);const a=new T.Mesh(new T.TorusGeometry(r,.036,12,40),M(0x1c1a26,.7));a.castShadow=true;g.add(a);g.add(new T.Mesh(new T.TorusGeometry(r-.04,.014,8,40),met));for(let i=0;i<10;i++)link(cy(met,g),V(0,0,0),V(Math.cos(i*.6283)*(r-.03),Math.sin(i*.6283)*(r-.03),0),.007);el(met,0,0,0,.035,.035,.04,g);return g};
const BK=new T.Group();S.add(BK);const rM=M(0xf02038,.3);const RT=mkR(BK);RT.position.set(-.4,0,0);const GUI=new T.Group();BK.add(GUI);{const p=(a,b,r=.03,m=rM)=>link(cy(m,BK),V(...a),V(...b),r);p([-.4,0,0],[-.04,0,0]);p([-.04,0,0],[-.16,.4,0]);p([-.4,0,0],[-.14,.34,0],.022);p([-.14,.34,0],[.28,.4,0]);p([-.04,0,0],[.28,.36,0]);p([.27,.44,0],[.4,0,.05],.02);p([.27,.44,0],[.4,0,-.05],.02);el(dk,-.17,.44,0,.13,.04,.06,BK);const c=cy(met,BK);link(c,V(-.04,0,.05),V(-.04,0,.07),.075);p([-.04,0,.07],[.03,-.12,.07],.014,met);rb(dk,.07,.02,.07,.005,.03,-.13,.1,BK);
 GUI.position.set(.26,.44,0);link(cy(met,GUI),V(0,0,0),V(-.02,.13,0),.018);link(cy(met,GUI),V(-.02,.13,-.2),V(-.02,.13,.2),.018);for(const s of[-1,1])link(cy(M(0xffd23d,.6),GUI),V(-.02,.13,s*.16),V(-.05,.14,s*.27),.028)}
const FW_=mkR(S);/* roda da frente, solta */
const TPA=new T.Group();S.add(TPA);{const g=new T.CylinderGeometry(.34,.34,.34,20,1,true,0,1.5);const q=new T.Mesh(g,M(0x1aa6a6,.4,{side:2}));q.castShadow=true;q.position.z=-.28;TPA.add(q)}
const FI=[...Array(12)].map(()=>cy(M(0xff8a1a,.8),S));/* fios da cinta: 6 fios, 2 pedacos cada */
const CAB=[...Array(3)].map(()=>cy(M(0x3a3550,.5),S));
/* riscos de vento */
const NR=46,RI=new T.InstancedMesh(BG,bas(0xfff2dc,{transparent:true,opacity:.55,depthWrite:false}),NR);RI.frustumCulled=false;S.add(RI);
const puff=(x,y,z,b,sz,c=0xa04a26,rise=.5)=>{if(b<=0)return;FM.forEach((q,i)=>{const an=h2(i,1)*6.28,v=(1-Math.exp(-b*2.6)),r=sz*(.35+.75*h2(i,2))*v;q.visible=true;q.position.set(x+Math.cos(an)*r,y+sz*(.12+rise*h2(i,3))*v+.05,z+Math.sin(an)*r*.5);q.scale.setScalar(sz*(.35+.85*v)*(.7+.6*h2(i,4)));q.material.color.set(i%3?c:0xe09a68);q.material.opacity=.85*ss(0,.06,b)*(1-.72*ss(1.2,5,b))})};
/* ---------- tela da Nina ---------- */
const TW=960,TH=640,tc=document.createElement('canvas');tc.width=TW;tc.height=TH;const tg=tc.getContext('2d'),tt=new T.CanvasTexture(tc);tt.colorSpace=T.SRGBColorSpace;const TE=new T.Mesh(new T.PlaneGeometry(1.95,1.3),new T.MeshBasicMaterial({map:tt,transparent:true,toneMapped:false,fog:false}));S.add(TE);
const esc=(g,s,x,y,f,c='#fff',sw=10,al='center')=>{g.font=f;g.textAlign=al;g.lineJoin='round';g.strokeStyle='#06122e';g.lineWidth=sw;g.strokeText(s,x,y);g.fillStyle=c;g.fillText(s,x,y)};
const bola=(g,x,y,r,a,b)=>{const q=g.createRadialGradient(x-r*.35,y-r*.35,r*.1,x,y,r);q.addColorStop(0,a);q.addColorStop(1,b);g.fillStyle=q;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
const tela=(k,a,du,t)=>{const g=tg;g.clearRect(0,0,TW,TH);g.save();g.beginPath();g.roundRect(10,10,TW-20,TH-20,60);g.clip();const q=g.createLinearGradient(0,0,0,TH);q.addColorStop(0,'#0b1446');q.addColorStop(1,'#24307e');g.fillStyle=q;g.fillRect(0,0,TW,TH);for(let i=0;i<60;i++){g.fillStyle='#fff';g.globalAlpha=.25+.6*h2(i,2)*(.7+.3*Math.sin(t*3+i));g.fillRect(h2(i,1)*TW,h2(i,3)*TH,4,4)}g.globalAlpha=1;
 if(k=='liga'||k=='sinal'||k=='quanto'){const X0=190,X1=790,Y=300;bola(g,X0,Y,104,'#f08a50','#a03c18');g.fillStyle='rgba(120,40,14,.5)';for(const[x,y,r]of[[-30,20,22],[34,-30,15],[24,44,12]]){g.beginPath();g.arc(X0+x,Y+y,r,0,7);g.fill()}
  bola(g,X1,Y,112,'#5ab8ff','#124a9a');g.fillStyle='#58c070';for(const[x,y,r,s]of[[-30,-28,38,26],[24,30,30,42],[46,-46,20,14]]){g.beginPath();g.ellipse(X1+x,Y+y,r,s,.4,0,7);g.fill()}
  esc(g,'MARTE',X0,Y+172,'900 52px Poppins','#ffb080');esc(g,'TERRA',X1,Y+176,'900 52px Poppins','#9ad8ff');
  const T0_=st[L.findIndex(l=>l.k=='liga')]+.9,b=t-T0_,v=cl(b/26);if(b>0){const x=mix(X0+120,X1-125,v);g.setLineDash([6,20]);g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=7;g.beginPath();g.moveTo(x,Y);g.lineTo(X1-120,Y);g.stroke();g.setLineDash([]);g.strokeStyle='#ffd23d';g.lineWidth=12;g.beginPath();g.moveTo(X0+112,Y);g.lineTo(x,Y);g.stroke();const z=26+5*Math.sin(t*9),r_=g.createRadialGradient(x,Y,4,x,Y,z*2.2);r_.addColorStop(0,'#fff');r_.addColorStop(.35,'#ffe060');r_.addColorStop(1,'rgba(255,210,60,0)');g.fillStyle=r_;g.beginPath();g.arc(x,Y,z*2.2,0,7);g.fill();esc(g,'“SOCORRO!”',Math.max(x,X0+290),Y-72,'900 46px Poppins','#ffd23d')}
  if(k!='liga')esc(g,k=='sinal'&&a<1.9?'SINAL DE RÁDIO':'7,5 MINUTOS DE VIAGEM',480,104,'900 60px Poppins','#fff',14);else esc(g,'PEDIDO DE AJUDA',480,104,'900 60px Poppins','#fff',14)}
 if(k=='sete'){const v=a/(du-.5)*7.9;[['POUSO',7,'#ff5a3d',190],['SINAL ATÉ A TERRA',7.5,'#ffd23d',420]].forEach(([s,m,c,y])=>{const f=cl(v/m),w=m/7.5*800;esc(g,s,80,y-34,'900 50px Poppins','#fff',12,'left');g.fillStyle='rgba(255,255,255,.18)';g.beginPath();g.roundRect(80,y-8,w,84,26);g.fill();g.fillStyle=c;g.beginPath();g.roundRect(80,y-8,Math.max(52,w*f),84,26);g.fill();esc(g,(f<1?(m*f).toFixed(1).replace('.',','):String(m).replace('.',','))+' MIN',80+w-16,y+54,'900 54px Poppins','#fff',12,'right');if(f>=1&&m==7)esc(g,'ACABOU!',880,y-34,'900 54px Poppins','#7affa0',12,'right')});esc(g,'EM 1º/01/2027',480,584,'800 44px Poppins','#9ad8ff',10)}
 if(k=='robo'){g.fillStyle='#b8522a';g.beginPath();g.ellipse(480,690,700,220,0,0,7);g.fill();g.save();g.translate(480+6*Math.sin(t*2),330);g.lineCap='round';g.strokeStyle='#8a90a8';g.lineWidth=14;g.beginPath();g.moveTo(-210,130);g.lineTo(-90,60);g.lineTo(0,130);g.moveTo(-90,60);g.lineTo(90,50);g.lineTo(210,130);g.stroke();g.fillStyle='#f2f2f6';g.beginPath();g.roundRect(-190,-20,380,90,22);g.fill();g.fillStyle='#c8ccd8';g.fillRect(-190,40,380,16);g.fillStyle='#5a5f74';g.beginPath();g.moveTo(-190,-10);g.lineTo(-290,-70);g.lineTo(-270,-96);g.lineTo(-170,-30);g.fill();g.strokeStyle='#d8dce8';g.lineWidth=18;g.beginPath();g.moveTo(110,-20);g.lineTo(110,-130);g.stroke();g.fillStyle='#f2f2f6';g.beginPath();g.roundRect(60,-186,112,62,16);g.fill();g.fillStyle='#1c2444';for(const x of[92,140]){g.beginPath();g.arc(x,-155,17,0,7);g.fill()}g.fillStyle='#4df3ff';for(const x of[97,145]){g.beginPath();g.arc(x,-160,6,0,7);g.fill()}for(const x of[-210,0,210]){g.fillStyle='#2c3044';g.beginPath();g.arc(x,140,52,0,7);g.fill();g.fillStyle='#9aa0b8';g.beginPath();g.arc(x,140,24,0,7);g.fill()}g.restore();esc(g,'PERSEVERANCE, 2021',480,92,'900 62px Poppins','#ffd23d',14);esc(g,'POUSO AUTOMÁTICO',480,590,'900 50px Poppins','#fff',12)}
 g.restore();g.lineWidth=14;g.strokeStyle='#4df3ff';g.beginPath();g.roundRect(10,10,TW-20,TH-20,60);g.stroke();tt.needsUpdate=true};
/* ---------- tempo ---------- */
const st=L.map((l,i)=>i?l.t-.12:0);st.push(D.frames/D.fps);window.st=st;const ix=k=>L.findIndex(l=>l.k==k),at=k=>st[ix(k)],LT=k=>L[ix(k)];
const TZ=LT('tres').t+2.91,TK0=TZ-24,TS=LT('solta').t+.62,TL=LT('larga').t+1.42,TF=LT('fogo').t+.3,TP=at('passa'),TT=LT('cabos').t+2.0,TC=LT('pouso').t+.72,TV=LT('quem').t+.55,TB=at('longe')+1.1,FF=LT('fim').t+LT('fim').d-1.3;
/* altura do chao: 0 = pousado */
const HT=[[0,76],[TK0,72],[TL,23],[TF+.4,19],[TZ,7.2],[at('sinal'),6.2],[at('pend'),3.6],[TT,0],[999,0]];
const alt=t=>{let i=0;while(i<HT.length-2&&t>=HT[i+1][0])i++;const[a,b]=HT[i],[c,d]=HT[i+1];let k=cl((t-a)/(c-a));if(i==4)k=1-(1-k)**1.7;if(i==HT.length-3)k=ss(0,1,k);return mix(b,d,k)};
const cab=t=>1.75*ss(at('pend')-.1,at('pend')+1.0,t);
const swa=t=>{const a=t<TL?.075:t<TF?.05:t<at('pend')?.022:t<TT?.05:0;return a*Math.sin(t*(t<TL?3.1:2.2))+(t>TL&&t<TF+.5?.06*Math.sin((t-TL)*9)*Math.exp(-(t-TL)*2):0)};
/* bicicleta: posicao no mundo */
const B0=V(1.0,1.5,.8),BI=V(3.2,0,-25);
const bike=t=>{const p=B0.clone();let rz=-1.5,ry=.5;if(t<TS){p.y+=.05*Math.sin(t*9);p.x+=.03*Math.sin(t*7);rz+=.07*Math.sin(t*6.3)-.12*ss(0,TS,t)}
 else if(t<TP+.25){const b=t-TS;p.x+=.14*ss(0,3,b);p.y+=-.18*Math.sin(cl(b/.6)*3.14)+.34*ss(.5,6,b)+.1*Math.sin(b*1.3)*ss(0,2,b)+.5*ss(TL,TL+.8,t)-.45*ss(TF,TP+.25,t);p.z+=.25*ss(0,2,b);rz+=-.12-.32*b;ry+=.15*b}
 else if(t<at('tres')){const a=bike(TP+.24),b=t-TP-.25;p.copy(a.p);p.y-=1.15*b+2.2*b*b;rz=a.rz-1.3*b;ry=a.ry}
 else{const v=cl((t-at('tres'))/(TZ-at('tres'))),e=v**1.15;p.set(mix(1.2,BI.x,e),mix(-.9,-alt(TZ)+.35,e),mix(-1.5,BI.z,e));rz=-4-5*v;ry=.9}
 return{p,rz,ry}};
const DEF={
treme:{c:[.06,4.1,10.9,.05,1.95,0],d:[.06,4.1,10.7,.05,1.95,0]},
prazo:{c:[.3,3.4,10.0,.1,1.9,0],d:[.4,3.3,9.6,.14,1.85,0]},
solta:{c:[.1,3.8,10.4,.06,1.85,0],d:[.1,3.8,10.2,.08,1.8,0]},
ar:{c:[.0,4.6,13.4,.0,2.75,0],d:[.0,4.5,12.9,.0,2.75,0]},
perg:{c:[-.15,3.3,8.6,-.24,1.85,0],d:[-.15,3.3,8.2,-.24,1.85,0]},
jan:{c:[-.4,2.9,7.6,-.46,1.72,0],d:[-.4,2.9,7.3,-.46,1.72,0]},
corr:{c:[-.15,3.1,8.3,-.24,1.8,0],d:[-.15,3.1,7.9,-.24,1.8,0]},
larga:{c:[.0,4.1,11.4,.0,2.15,0],d:[.0,4.3,12.4,.0,2.4,0]},
fogo:{c:[.0,4.0,12.0,.0,1.75,0],d:[.0,4.0,11.6,.0,1.7,0]},
passa:{c:[.2,4.0,12.4,.14,1.5,0],d:[.2,4.0,12.2,.14,1.3,0]},
tres:{c:[.15,3.3,10.9,.18,.95,0],d:[.15,3.3,10.6,.18,.9,0]},
zero:{c:[.12,3.3,10.4,.16,.95,0],d:[.12,3.3,10.1,.14,.95,0]},
ali:{c:[-.1,3.0,9.8,-.1,1.4,0],d:[-.1,3.0,9.4,-.1,1.4,0]},
rap:{c:[-.42,2.3,7.8,-.46,1.72,0],d:[-.42,2.3,7.4,-.46,1.72,0]},
vel:{c:[-.1,2.8,10.2,-.14,1.95,0],d:[-.1,2.8,9.8,-.14,1.95,0]},
liga:{c:[-.42,2.9,10.4,-.45,2.45,0],d:[-.42,2.9,10.2,-.45,2.45,0],p:1},
sinal:{c:[-.42,2.9,10.2,-.45,2.45,0],d:[-.42,2.9,9.8,-.45,2.42,0],p:1},
quanto:{c:[-.42,2.9,9.8,-.45,2.42,0],d:[-.42,2.9,9.7,-.45,2.42,0],p:1},
sete:{c:[-.42,2.9,10.2,-.45,2.45,0],d:[-.42,2.9,9.7,-.45,2.42,0],p:1},
quem:{c:[-.44,2.2,7.2,-.5,1.72,0],d:[-.44,2.2,6.8,-.5,1.72,0]},
robo:{c:[-.42,2.9,10.2,-.45,2.45,0],d:[-.42,2.9,9.9,-.45,2.42,0],p:1},
pend:{c:[.2,4.1,14.0,-.1,2.95,0],d:[.0,3.9,13.2,-.1,2.8,0]},
cabos:{c:[.1,3.0,13.0,-.1,2.45,0],d:[.1,2.8,12.0,-.1,2.3,0]},
pouso:{c:[.0,2.3,11.6,-.1,2.25,0],d:[.0,2.3,11.9,-.1,2.35,0]},
longe:{c:[.05,2.5,10.8,.1,1.75,0],d:[.05,2.5,10.4,.1,1.7,0]},
fim:{c:[-.06,1.7,8.1,-.06,1.34,0],d:[-.06,1.7,7.7,-.06,1.34,0]}};
const SH=L.map(l=>({k:l.k,...DEF[l.k]}));
const mP=(A,B,k)=>A.map((q,j)=>Array.isArray(q)?q.map((v,m)=>mix(v,B[j][m],k)):(k>.6?B[j]:q));
/* olhar: x<0 = esquerda da tela; Nina fica a direita do Ze */
function cen(k,a,t,du){let p=P.vidro,lk=[0,.05],x=E_.flat;const on=(u,v)=>ss(u,v,a),w=Math.sin(t*12)*.03,wv=(q,j,dx,dy)=>q.map((v,m)=>m==j?[v[0]+dx,v[1]+dy,v[2]]:v),tr_=q=>wv(wv(q,1,w,w),3,-w,w);
 if(k=='treme'){p=tr_(P.vidro);lk=[mix(.55,.35,on(.8,1.3)),mix(.0,.1,on(.8,1.3))];x=E_.shock}
 if(k=='prazo'){p=tr_(P.vidro);lk=[mix(.35,.7,on(0,.3)),mix(.1,.05,on(0,.3))*(1-on(1.2,1.5))-.7*on(1.2,1.5)];x=E_.shock}
 if(k=='solta'){const h=ss(TS-.1,TS+.2,t);p=mP(tr_(P.vidro),tr_(P.cabeca),h);lk=[mix(.3,.9,h),mix(.0,-.1,h)];x=E_.shock}
 if(k=='ar'){p=mP(P.cabeca,P.vidro,on(.1,.5));const h=on(.5,.9)*(1-on(2.1,2.5));lk=[mix(.7,.1,h),mix(.1,.95,h)];x=E_.worry}
 if(k=='perg'){const h=on(1.05,1.35);p=mP(mP(P.vidro,P.olhos,on(.05,.25)),P.hips,h);lk=[0,mix(-.2,.05,h)];x=h<.5?E_.worry:E_.happy}
 if(k=='jan'){p=mP(P.hips,P.cima,on(.05,.35));lk=[0,.05];x=E_.smug}
 if(k=='corr'){p=mP(P.cima,P.hips,on(.05,.4));lk=[mix(0,.7,on(0,.25)),.05];x=a<1.3?E_.flat:E_.worry}
 if(k=='larga'){const h=ss(TL-.1,TL+.15,t);p=mP(mP(P.hips,P.shrug,on(.05,.3)),tr_(P.cabeca),h);lk=[mix(.6,.0,h),mix(.05,.95,h)];x=E_.shock}
 if(k=='fogo'){p=mP(P.cabeca,tr_(P.vidro),on(.1,.4));lk=[mix(0,.5,on(.1,.4)),mix(.9,-.1,on(.1,.4))];x=E_.worry}
 if(k=='passa'){const v=ss(.1,1.4,a);p=mP(P.vidro,P.cabeca,on(1.0,1.3));lk=[.85,mix(.5,-.95,v)];x=E_.shock}
 if(k=='tres'){p=P.cabeca;lk=[.5,-.8];x=E_.shock}
 if(k=='zero'){p=mP(P.cabeca,P.cheeks,on(.05,.35));lk=[.5,-.75];x=E_.worry}
 if(k=='ali'){p=mP(P.cheeks,P.vidro,on(.2,.6));lk=[mix(.5,.7,on(.3,.6)),mix(-.75,.05,on(.3,.6))];x=a<1.2?E_.worry:E_.shock}
 if(k=='rap'){p=mP(P.vidro,P.hips,on(.2,.6));lk=[.5,.05];x=E_.worry}
 if(k=='vel'){p=mP(P.hips,P.cabeca,on(1.3,1.6));lk=[mix(.7,0,on(1.3,1.6)),.05];x=a<1.3?E_.flat:E_.shock}
 if(k=='liga'){p=mP(P.cabeca,P.cima,on(.1,.45));lk=[mix(0,.0,on(.8,1.1)),mix(.05,.85,on(.8,1.1))];x=E_.worry}
 if(k=='sinal'){p=mP(P.cima,P.vidro,on(.3,.7));const h=on(.7,1.0);lk=[mix(.6,.1,h),mix(.1,.85,h)];x=a<2?E_.worry:E_.shock}
 if(k=='quanto'){p=mP(P.vidro,P.shrug,on(.1,.4));lk=[.6*on(.0,.3),mix(.85,.05,on(0,.3))];x=E_.worry}
 if(k=='sete'){p=mP(P.shrug,P.vidro,on(.2,.6));const h=on(.4,.7);lk=[mix(.6,.05,h),mix(.05,.85,h)];x=a<2.6?E_.flat:E_.shock}
 if(k=='quem'){p=mP(mP(P.vidro,P.volante,on(.0,.3)),tr_(P.ergue),ss(TV,TV+.25,t));const h=ss(TV,TV+.25,t);lk=[mix(0,-.0,h),mix(-.5,-.25,h)];x=h>.3?E_.shock:E_.worry}
 if(k=='robo'){p=mP(P.ergue,P.volante,on(.3,.8));const h=on(.5,.9);lk=[.05,mix(-.2,.85,h)];x=a<.5?E_.shock:E_.happy}
 if(k=='pend'){p=mP(P.volante,P.vidro,on(.1,.4));lk=[0,mix(.4,.95,on(.1,.4))];x=E_.worry}
 if(k=='cabos'){const h=ss(TT,TT+.2,t);p=mP(P.vidro,P.festa,h);lk=[mix(.0,0,h),mix(.9,.05,h)];x=h>.5?E_.happy:E_.worry}
 if(k=='pouso'){const h=ss(TC,TC+.25,t);p=mP(P.festa,P.cabeca,h);lk=[.5*ss(TC+.3,TC+1,t),mix(.05,.95,h)];x=h<.5?E_.happy:E_.shock}
 if(k=='longe'){p=mP(P.cabeca,P.vidro,on(.2,.6));lk=[.85,mix(.8,.15,on(.1,.9))];x=t<TB?E_.worry:E_.happy}
 if(k=='fim'){const h=ss(FF-.1,FF+.15,t);p=mP(P.guidao,P.vocev,h);lk=[mix(-.3,0,on(.4,.7)),.05];x=t<FF?E_.happy:E_.smug}
 return{p,lk,x}}
function op2(k,sel,y=300){if(k<=0)return;o.save();o.translate(W/2,y);o.scale(k,k);[['JANELA',-1,'#1a8ad0'],['CORREDOR',1,'#e0304e']].forEach(([s,d,c],i)=>{const on=sel==i;o.save();o.translate(d*242,0);const z=on?1.04:sel<0?1:.88;o.scale(z,z);o.globalAlpha=sel<0||on?1:.6;o.fillStyle=c;o.strokeStyle='#fff';o.lineWidth=on?12:7;o.beginPath();o.roundRect(-196,-62,392,124,36);o.fill();o.stroke();o.fillStyle='#fff';o.textAlign='center';o.font=`900 ${d>0?54:62}px Poppins`;o.fillText(s,0,d>0?19:22);o.restore()});txt('ou',0,16,'900 48px Poppins','#ffd23d',14);o.restore()}
const crono=(Y,kk,t)=>{if(kk<=0)return;const r=Math.max(0,TZ-t),n=Math.ceil(r),ok=r<=0,q=((r%1)+1)%1;o.save();o.translate(W/2,Y);const z=kk*(1+.07*Math.exp(-(1-q)*7));o.scale(z,z);o.fillStyle='#14101f';o.strokeStyle='#ff3d5a';o.lineWidth=10;o.beginPath();o.roundRect(-165,-68,330,136,36);o.fill();o.stroke();o.fillStyle=n<=5?'#ff5a5a':'#ffd23d';o.textAlign='center';o.font='900 108px Poppins';o.fillText('0:'+String(n).padStart(2,'0'),0,39);o.restore();if(kk>.5)txt(t<TL?'SE NINGUÉM FREAR':ok?'BICICLETA NO CHÃO':'BICICLETA NO CHÃO EM',W/2,Y+122,'900 42px Poppins','#fff',13)};
window.draw=(f,cover)=>{const t=cover?2.2:f/D.fps;let i=0;while(i<SH.length-1&&t>=st[i+1])i++;const s=SH[i],a=t-st[i],du=st[i+1]-st[i];
 const u=cl(a/du),k=s.k,env=(D.env[f]||0)*.6+(D.env[f+1]||0)*.4,e=u*(1.6-.6*u),fim=k=='fim';
 for(const n in sets)sets[n].visible=false;const wz=L[i].w!='n',on=t>=L[i].t-.03&&t<L[i].t+L[i].d,talkZ=wz&&on,talkN=!wz&&on;
 for(const q of[...FL_,...FM,duck,EA,AT,PT,IS,LAN,TE])q.visible=false;FOG.intensity=0;scf.visible=false;HG.visible=true;lamp.intensity=.5;
 const h=alt(t),cb=cab(t),land=t>=TT;
 /* camera */
 const cp=s.c.map((v,j)=>mix(v,s.d[j],e)),po=V(cp[0],cp[1],cp[2]),lo=V(cp[3],cp[4],cp[5]);
 let shk=t<TL?.008:t<TF?.022:t<at('tres')?.012:t<TT?.004:0;if(t>TS&&t<TS+.25)shk=.03;if(t>TL&&t<TL+.3)shk=.05;if(t>TZ&&t<TZ+.3)shk=.03;if(t>TT&&t<TT+.25)shk=.03;
 if(cover){po.set(.05,2.9,10.4);lo.set(.04,2.15,0)}else if(i)po.lerp(lo,.045*Math.exp(-a*7));
 cam.up.set(0,1,0);po.x+=Math.sin(t*61)*shk+Math.sin(t*.9)*.02;po.y+=Math.cos(t*53)*shk+Math.sin(t*.7)*.015;cam.position.copy(po);cam.lookAt(lo);cam.updateMatrixWorld();sky.position.copy(cam.position);
 /* capsula */
 const sw=fim?0:swa(t);K.position.set(fim?1.15:CX,fim?CY:CY+(t>TL&&t<TF?-.12*ss(TL,TF,t):t<at('tres')?-.12*(1-ss(TF,TF+.8,t))*(t>=TF?1:0):0),fim?-5.2:0);K.rotation.set(0,fim?-.25:0,sw);
 const host=fim?S:K;if(Z.parent!==host){host.add(Z);host.add(N)}CIN.visible=!fim;
 if(fim){Z.position.set(.46,0,0);Z.scale.setScalar(1);N.position.set(-.74,2.06,.1);N.scale.setScalar(.78)}else{Z.position.set(-.36,-1.04,.0);Z.scale.setScalar(.72);N.position.set(.5,.2,.3);N.scale.setScalar(.84)}
 Z.visible=N.visible=true;Z.rotation.set(0,0,.02*Math.sin(t*1.3)-sw*.6);N.rotation.set(0,0,0);
 const C=cen(k,a,t,du);let p=C.p,lk=C.lk,x=C.x;const en=ss(0,.22,a);if(i&&en<1&&!fim){const B=cen(SH[i-1].k,st[i]-st[i-1],st[i],st[i]-st[i-1]);p=mP(B.p,p,en);lk=lk.map((v,j)=>mix(B.lk[j],v,en))}
 arms(p,t,t<TL);const b_=Math.sin(t*2.6)*.014;body.scale.set(1-b_*.5,1+b_,1);HD.position.y=1.72+b_*1.5+(talkZ?env*.03:0);
 HD.rotation.set(-lk[1]*.3+(talkZ?Math.sin(t*6)*.025:0),lk[0]*.42+Math.sin(t*1.1)*.03,Math.sin(t*1.7)*.03);
 LG.forEach(l=>{l.b.position.set(l.s*.21,.09,.07);link(l.a,V(l.s*.18,.56,0),V(l.s*.21,.15,.04),.145)});
 const bl=(t*.37+.13)%1<.045||(t*.61+.4)%1<.03?.1:1;eyes.forEach(([g,q])=>{g.scale.y=x.e*(a<.25?1:bl);g.scale.x=mix(1,x.e,.5);q.position.set(lk[0]*.045,cl(lk[1],-1,1)*.045,0)});brows.forEach((q,j)=>{const m=j?1:-1;q.position.y=.215+x.b+(talkZ?env*.012:0);q.rotation.z=Math.PI/2+m*x.r});
 mouth(x.w*(talkZ?1-env*.18:1),x.s,talkZ?.012+env*.12:x==E_.shock?.07:x==E_.happy?.05:0);cheek.forEach(q=>q.visible=false);
 /* volante */
 {const v=ss(TV,TV+.25,t),q=ss(at('robo')+.3,at('robo')+.8,t);VO.visible=!fim;VO.position.set(-.36,mix(mix(-.3,-.11,v),-.22,q)+.02*v*Math.sin(t*14)*(1-q),mix(.6,.56,v));VO.rotation.set(-.35,0,v*(1-q)*.5+.1*Math.sin(t*2))}
 K.updateMatrixWorld(true);S.updateMatrixWorld();
 /* patinho no painel */
 if(!fim&&t<at('jan')+1){K.add(duck);duck.visible=true;duck.position.set(.56,-.5,.7);duck.scale.setScalar(.8);duck.rotation.set(0,Math.PI+.35,.12*Math.sin(t*6))}
 /* chao */
 GR.position.set(0,-h,0);DT.value.set(.55*(1-ss(10,45,h)),.45*(1-ss(2,14,h)));const near=h<16;GR.children.forEach((q,j)=>{if(j)q.visible=j<17?h<8:t>=at('rap')});
 /* bloco, cabos, foguetes */
 const TB0=at('longe');BL.visible=!fim;BL.scale.setScalar(1);BL.rotation.set(0,.0,sw*.4);
 if(t<TC)BL.position.set(CX+(t>=at('pend')?.05*Math.sin(t*1.6):0),K.position.y+1.24+cb,0);
 else if(t<TB0){const b=t-TC;BL.position.set(CX+.5*b*b,K.position.y+1.24+cb+.9*b*b,-.4*b*b);BL.rotation.z=-.18*ss(0,.5,b)}
 else{const v=cl(a/1.1);BL.scale.setScalar(2.6);BL.position.set(mix(3.4,5.2,v),mix(13,.5,v*v),-44);BL.rotation.z=-.4-1.3*v;BL.visible=t<TB+.1}
 const gas=t<TF?0:t<TC+1.6?1:0;FLa.forEach(([f1,f2,g],j)=>{const z=gas*ss(TF,TF+.18,t)*(t<at('tres')?1.25:t<at('pend')?.85:.6)*(.85+.2*Math.sin(t*47+j*2)+.1*Math.sin(t*83+j));f1.visible=f2.visible=g.visible=z>.02;f1.scale.y=-z*.95;f2.scale.y=-z*.55;f1.scale.x=f1.scale.z=f2.scale.x=f2.scale.z=.9+.15*Math.sin(t*61+j);g.scale.setScalar(.9+.25*z)});
 FOG.intensity=gas*1.2;FOG.position.set(CX,CY+1,1.6);
 CAB.forEach((q,j)=>{q.visible=!fim&&cb>.03&&t<TC+1.2;if(!q.visible)return;const an=j*2.094+.5,A=K.localToWorld(V(Math.cos(an)*.5,Math.sqrt(RC*RC-.25)-.03,Math.sin(an)*.5*0+.0+Math.sin(an)*.3)),B=BL.localToWorld(V(Math.cos(an)*.45,-.08,Math.sin(an)*.3));if(t>TC){const b=t-TC;link(q,B.clone().add(V(.15*Math.sin(t*9+j),-.9+.2*Math.sin(t*7+j),0)),B,.022)}else link(q,A,B,.022)});
 /* paraquedas: sobe e some depois de solto */
 {const b=Math.max(0,t-TL);PQ.visible=t<TL+1.6;const y0=3.72+1.1*b+5*b*b;PQ.position.set(CX+.12*Math.sin(t*1.9)+.5*b*b,y0,-.2);PQ.rotation.z=.1*Math.sin(t*2.3)+.25*b;const a_=pqG.attributes.position;for(let j=0;j<a_.count;j++){const X=pqP[j*3],Y=pqP[j*3+1],Z_=pqP[j*3+2],an=Math.atan2(Z_,X),r=Math.hypot(X,Z_)/1.45,w=1+.035*Math.sin(an*8+t*17)*r+.05*Math.cos(an*16)*r;a_.setXYZ(j,X*w,Y*.72-.06*r*Math.abs(Math.cos(an*8)),Z_*w)}a_.needsUpdate=true;pqG.computeVertexNormals();PQ.updateMatrixWorld();
  LP_.forEach((q,j)=>{const an=j/12*6.283,A=V(Math.cos(an)*1.42,.22,Math.sin(an)*1.42);let B;if(b<=0)B=PQ.worldToLocal(BL.localToWorld(V(Math.cos(an)*.2,.18,Math.sin(an)*.2)));else B=V(Math.cos(an)*.25+.1*Math.sin(t*9+j),-.9,Math.sin(an)*.2);link(q,A,B,.011)})}
 /* bicicleta */
 {let q;if(fim){BK.position.set(-.62,.42,.15);BK.scale.setScalar(1.55);BK.rotation.set(.06,-.35,.1);GUI.rotation.set(.5,.9,.45);RT.scale.set(1,.62,1);RT.position.y=-.1;BK.visible=true}else{q=bike(t);BK.visible=t<TZ+.03;BK.position.copy(q.p);BK.scale.setScalar(k=='tres'?1.18+1.1*ss(st[i],TZ,t):1.18);BK.rotation.set(0,q.ry,q.rz);GUI.rotation.set(0,.5,0);RT.scale.set(1,1,1);RT.position.y=0}RT.rotation.z=fim?.3:t*5;BK.updateMatrixWorld();
  FW_.visible=t<TS+2.3;FW_.position.set(1.22+.2*ss(TS,TS+2,t),2.95+.16*Math.sin(t*3)+1.6*ss(TS,TS+2.3,t)**2,.8);FW_.scale.setScalar(1.05);FW_.rotation.set(.3*Math.sin(t*2),.6+.3*Math.sin(t*1.7),t*7);
  if(t<TS){K.add(TPA);TPA.position.set(.86,-.1,.66);TPA.rotation.set(0,.75,.06*Math.sin(t*11))}else{S.add(TPA);const b=t-TS,w=bike(t).p;TPA.position.set(1.05+.18*b,1.35+.5*b+.5*b*b,1.3);TPA.rotation.set(b*2,.8+b*1.5,b*2.2)}TPA.visible=false;
  const A=K.localToWorld(V(.84,.42,.62)),B=BK.localToWorld(V(.02,.28,0)),G=K.localToWorld(V(.84,.42,.62));for(let j=0;j<6;j++){const tj=j==5?TS:mix(.35,TS-.35,j/4.4),of=(j-2.5)*.035,a0=A.clone().add(V(0,of,0)),b0=B.clone().add(V(0,of*.6,.03)),q0=FI[j*2],q1=FI[j*2+1];if(fim||t>at('ar')){q0.visible=q1.visible=!fim&&t<TZ&&false;continue}q0.visible=true;if(t<tj){link(q0,a0,b0,.017);q1.visible=false}else{const d=b0.clone().sub(a0).multiplyScalar(.36);link(q0,a0,a0.clone().add(d).add(V(.04*Math.sin(t*19+j),.13+.05*Math.sin(t*15+j),0)),.015);q1.visible=true;link(q1,b0,b0.clone().sub(d.clone().multiplyScalar(.8)).add(V(.04*Math.sin(t*17+j),.12,0)),.013)}}}
 /* poeira */
 if(t>=TZ-.02&&t<at('rap'))puff(BI.x,-h+.2,BI.z,t-TZ,4.6);else if(k=='longe')puff(5.2,.1,-44,t-TB,5.5);else if(t>TT-1.6&&t<TC+1.5)FM.forEach((q,j)=>{const v=(j/26+t*.55)%1,an=h2(j,1)*6.28,z=ss(TT-1.6,TT-.6,t)*(1-ss(TC+.3,TC+1.4,t));q.visible=true;q.position.set(CX+Math.cos(an)*(.9+2.6*v),-h+.12+.25*v,Math.sin(an)*(.9+1.6*v)-.3);q.scale.setScalar(.5+1.1*v);q.material.color.set(0xe0a078);q.material.opacity=.5*z*Math.sin(v*3.14)});
 /* vento */
 {const v=t<TL?1:t<TF?1.35:mix(1,.0,ss(TF,at('tres'),t));for(let j=0;j<NR;j++){const X=(h2(j,1)-.5)*7,Z_=-5+h2(j,2)*6.2,sp=9+6*h2(j,3),y=((h2(j,4)*12+t*sp)%12)-4,hid=v<.03||Math.abs(X-CX)<1.5&&Z_>-1.6;sety(RI,j,X,y,Z_,.012,hid?0:(.35+.5*h2(j,5))*v,.012)}RI.instanceMatrix.needsUpdate=true;RI.visible=v>.03}
 /* tela */
 if(s.p){const pk=i&&SH[i-1].p?1:Math.max(.01,pop(a+.02));TE.visible=true;const Y=3.98;TE.position.set(CX+.02,Y+.02*Math.sin(t*2),.5);TE.scale.setScalar(pk);tela(k,a,du,t)}
 /* luz e ceu */
 U.a.value.set(cc(SKA,SKA,0));U.b.value.set(cc(SKB,SKB,0));U.s.value=0;U.n.value=0;U.t.value=t;U.be.value=0;S.fog=FOGm;
 key.color.set(0xffe6c4);key.intensity=2.5;key.position.set(2.6,6.4,6.4);key.target.position.set(0,1,0);hemi.color.set(0xffe8cc);hemi.groundColor.set(0xc06a3a);hemi.intensity=1.0;S.environmentIntensity=.32;rim.color.set(0xffd0a0);rim.intensity=1.0;nl.distance=3;
 nl.intensity=.35;N.position.y+=Math.sin(t*2.3)*.025;{const wp=N.getWorldPosition(V(0,0,0));N.lookAt(mix(wp.x,cam.position.x,.8),mix(wp.y,cam.position.y,.6),cam.position.z)}N.rotateZ(Math.sin(t*1.9)*.07);nb.forEach((q,j)=>{const v=talkN?.02+env*.075*(.5+.5*Math.sin(t*31+j*1.7)):.012;q.scale.set(.02,v,.012)});{const q=(t*.43)%1<.04?.15:1;ne.forEach(m=>m.scale.y=.045*q)}nl.position.set(0,0,.5);
 R.render(S,cam);o.drawImage(R.domElement,0,0,W,H);
 const vg=o.createRadialGradient(W/2,H*.45,H*.3,W/2,H*.5,H*.72);vg.addColorStop(0,'rgba(40,10,5,0)');vg.addColorStop(1,'rgba(40,10,5,.16)');o.fillStyle=vg;o.fillRect(0,0,W,H);
 if(cover){txt(cover[0],W/2,265,`900 ${cover[2]||140}px Poppins`,'#fff',30);txt(cover[1],W/2,440,`900 ${cover[3]||150}px Poppins`,'#ffd23d',32);return}
 if(t<3.4)qbox(t,t<.3?mix(.92,1,ss(0,.3,t)):1-ss(3.2,3.4,t)*.999);
 if(t>TK0&&t<at('ali'))crono(mix(432,140,ss(3.25,3.5,t)),pop(t-TK0),t);
 if(k=='perg'){if(a>1.1){txt('VIAGEM:',W/2,372,'900 56px Poppins','#fff',16);op2(pop(a-1.1),-1,462)}}
 if(k=='jan')op2(1,0,462);if(k=='corr'&&a<1.45)op2(1-ss(1.3,1.45,a)*.999,1,462);
 if(k=='vel')pill2('320 KM/H','COM O PARAQUEDAS ABERTO',pop(a-.35),'#e0304e');
 if(fim){const f0=FF-st[i];if(a>.3&&a<f0-.06)pill('SEGUE O ZÉ',250,pop(a-.35)*(1+.03*Math.sin(t*7)),'#ff3d5a',78);if(a>=f0){txt('VIAGEM:',W/2,190,'900 56px Poppins','#fff',16);op2(pop(a-f0),0,290)}}
 captions(i,t)};
const FOGm=new T.Fog(SKB,60,1100);
const pill2=(a_,b_,k,bg,fs=96)=>{if(k<=0)return;pill(a_,200,k,bg,fs);if(b_)txt(b_,W/2,200+fs*.85+62,'900 46px Poppins','#fff',14)};
window.shots=st;draw(0);window.ready=true}
