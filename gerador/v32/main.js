import * as T from 'three';
import {RoomEnvironment} from '/node_modules/three/examples/jsm/environments/RoomEnvironment.js';
const D=await (await fetch('t'+(new URLSearchParams(location.search).get('v')||'')+'.json')).json(),L=D.lines;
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
function qbox(a,k){o.save();o.translate(W/2,205);o.scale(k,k);o.shadowColor='rgba(5,3,25,.45)';o.shadowBlur=26;o.shadowOffsetY=8;o.fillStyle='#fff';o.beginPath();o.roundRect(-405,-84,810,206,42);o.fill();o.shadowColor='transparent';o.fillStyle='#ff3d5a';o.beginPath();o.roundRect(-215,-122,430,72,36);o.fill();o.textAlign='center';o.fillStyle='#fff';o.font='800 38px Poppins';o.fillText('PERGUNTA DO DIA',0,-72);o.fillStyle='#1c1440';o.font='900 52px Poppins';o.fillText('Qual planeta',0,22,750);o.fillText('você apagaria?',0,90,750);o.restore()}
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

function opc(a,b,k,sel=-1,ca='#e0701a',cb='#c8321a'){if(k<=0)return;o.save();o.translate(W/2,285);o.scale(k,k);[[a,-1,ca],[b,1,cb]].forEach(([s,d,c],i)=>{const on=sel==i,z=sel<0||on?1:.86;o.save();o.translate(d*238,0);o.scale(z*(on?1.04:1),z*(on?1.04:1));o.globalAlpha=sel<0||on?1:.55;o.fillStyle=c;o.strokeStyle='#fff';o.lineWidth=on?12:7;o.beginPath();o.roundRect(-186,-62,372,124,36);o.fill();o.stroke();o.fillStyle='#fff';o.textAlign='center';o.font='900 54px Poppins';o.fillText(s,0,19);o.restore()});txt('ou',0,16,'900 50px Poppins','#ffd23d',14);o.restore()}
const d3_=new T.Object3D(),sety=(m,i,x,y,z,sx=1,sy=1,sz=1,rx=0,ry=0,rz=0)=>{d3_.position.set(x,y,z);d3_.scale.set(sx,sy,sz);d3_.rotation.set(rx,ry,rz);d3_.updateMatrix();m.setMatrixAt(i,d3_.matrix)};
const EA=pl(earT,S,{fog:false}),AT=new T.Mesh(new T.SphereGeometry(1,64,48),new T.ShaderMaterial({transparent:true,depthWrite:false,side:1,blending:T.AdditiveBlending,vertexShader:'varying vec3 n,v;void main(){vec4 w=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-w.xyz);gl_Position=projectionMatrix*w;}',fragmentShader:'varying vec3 n,v;void main(){float f=pow(clamp(-dot(n,v)*3.2,0.,1.),1.6);gl_FragColor=vec4(vec3(.25,.6,1.)*f*.9,f);}'}));S.add(AT);EA.castShadow=EA.receiveShadow=false;
const terra=(x,y,z,s,r=0,rx=.3)=>{EA.visible=AT.visible=true;EA.position.set(x,y,z);EA.scale.setScalar(s);EA.rotation.set(rx,r,0);AT.position.copy(EA.position);AT.scale.setScalar(s*1.06)};
const PT=new T.InstancedMesh(new T.SphereGeometry(1,12,10),bas(0xffffff),64);PT.frustumCulled=false;for(let i=0;i<64;i++)PT.setColorAt(i,new T.Color(0xffffff));S.add(PT);
const EST=[0,1,2,3,4].map(i=>{const s=new T.Shape();for(let j=0;j<10;j++){const a=j*.6283+1.5708,r=j%2?.045:.11;s[j?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}const q=new T.Mesh(new T.ShapeGeometry(s),bas(0xffd23d,{side:2}));S.add(q);return q});
/* V32: qual planeta voce apagaria */
Object.assign(P,{apaga:[[-.6,.8,.2],[-.5,.6,.5],[.64,1.10,.36],[.74,1.42,.66],0,0],alcanca:[[-.72,1.0,.1],[-.95,1.3,.3],[.62,1.32,.2],[.62,1.78,.45],0,0],segura:[[-.62,.86,.34],[-.36,.92,.78],[.62,.86,.34],[.36,.92,.78],0,0],escudo:[[-.62,.86,.30],[-.42,.90,.70],[.62,.86,.30],[.42,.90,.70],0,0],lapis:[[-.6,.8,.2],[-.45,.62,.5],[.70,1.02,.30],[.66,1.36,.60],0,0],mostra:[[-.62,.86,.2],[-.45,.7,.5],[.70,1.05,.1],[.95,1.45,.3],0,0]});
/* texturas */
const crM=[...Array(40)].map((_,i)=>{const a=h2(i,1)*6.283,y=h2(i,2)*2-1,r=Math.sqrt(1-y*y);return[r*Math.cos(a),y,r*Math.sin(a),.05+.15*h2(i,3)**2]});
const maT=ptex((x,y,z)=>{const n=fb(x*2+3,y*2.4,z*2+1),m=fb(x*5+9,y*5,z*5);let k=lm([232,96,44],[150,50,28],(n-.48)*6);k=lm(k,[255,164,96],(m-.52)*4);for(const[a,b,c,r]of crM){const d=Math.hypot(x-a,y-b,z-c)/r;if(d<1.2)k=d<.85?lm(k,[140,48,30],.45):lm(k,[255,176,120],.5)}if(y>.86+.08*(m-.5)||y<-.92)k=[255,246,240];return k},1024,512);
const juT=ptex((x,y,z)=>{const w=fb(x*2.6+3,y*7,z*2.6+1)-.5,q=y+w*.10,B_=[[-.95,[150,120,104]],[-.72,[196,160,130]],[-.55,[236,214,184]],[-.42,[176,112,74]],[-.24,[168,92,56]],[-.13,[246,232,208]],[.05,[250,240,220]],[.14,[186,104,62]],[.30,[158,84,52]],[.38,[240,220,190]],[.58,[206,166,130]],[.75,[176,140,118]],[.95,[140,114,104]]];let i=0;while(i<B_.length-2&&q>B_[i+1][0])i++;let k=lm(B_[i][1],B_[i+1][1],ss(B_[i][0],B_[i+1][0],q));k=lm(k,[255,246,228],Math.max(0,fb(x*5+2,y*22,z*5)-.52)*1.7);const d=Math.hypot(x-.55,(y+.36)*2.1,z-.78);if(d<.34)k=lm([206,70,40],k,ss(.2,.34,d));return k},1024,512);
const saT=ptex((x,y,z)=>{const v=.5+.5*Math.sin(y*21+Math.sin(y*7)*2.2);return lm([246,214,150],[206,150,86],v*.85)},256,128);
const urT=ptex((x,y,z)=>lm([150,232,236],[196,248,246],fb(x*2,y*4,z*2)),256,128),veT=ptex((x,y,z)=>lm([250,214,140],[216,150,70],fb(x*2+4,y*5,z*2+fb(x*3,y*3,z*3))*1.2),256,128),meT=ptex((x,y,z)=>{const v=.5+.6*(fb(x*5,y*5,z*5)-.4);return[v*230,v*210,v*196]},256,128);
const plT=ptex((x,y,z)=>{let k=lm([196,140,104],[120,74,54],(fb(x*3+2,y*3,z*3)-.45)*5);const a=x*.98-.05,b=y*1.05+.18;const hx=Math.abs(a)*1.25,hy=b*1.2;if(z>0&&hx*hx+Math.pow(hy-Math.sqrt(hx)*.62,2)<.16)k=[255,238,214];return k},512,256);
/* planeta que se apaga: et 1.4 inteiro, -1.4 sumido; ed = lado que some primeiro (no mundo) */
const plan=(map,em=.3)=>{const u={ed:{value:V(-.8,.25,.5).normalize()},et:{value:1.4}},m=new T.MeshStandardMaterial({map,roughness:.9,side:2,emissive:0xffffff,emissiveMap:map,emissiveIntensity:em,fog:false});
 m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);s.vertexShader='varying vec3 vW,vO;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvO=position;vW=normalize(mat3(modelMatrix)*position);');s.fragmentShader='varying vec3 vW,vO;uniform vec3 ed;uniform float et;float eQ;\n'+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
 vec3 q_=normalize(vW);float nn=sin(q_.x*15.+sin(q_.y*12.)*2.)*.05+sin(q_.y*27.+q_.z*23.)*.035+sin(q_.z*51.+q_.x*41.)*.02;eQ=dot(q_,ed)+nn-et;if(eQ>0.)discard;if(eQ>-.06&&et<1.2)diffuseColor.rgb=vec3(1.);if(!gl_FrontFacing)diffuseColor.rgb=mix(vec3(.60,.50,.72),vec3(.80,.72,.90),step(.5,fract((q_.x+q_.y)*7.)));`).replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
 if(!gl_FrontFacing)totalEmissiveRadiance=vec3(.12,.08,.2);`)};m.customProgramCacheKey=()=>'era';
 const q=new T.Mesh(new T.SphereGeometry(1,72,48),m);S.add(q);
 const c=new T.Mesh(new T.PlaneGeometry(2.16,2.16),new T.MeshBasicMaterial({map:olT,transparent:true,depthWrite:false,toneMapped:false}));S.add(c);q.userData={u,c};return q};
const olT=canv(512,512,g=>{g.strokeStyle='#fff';g.lineWidth=13;g.lineCap='round';for(let i=0;i<22;i++){const a=i/22*6.283;g.beginPath();g.arc(256,256,238+3*Math.sin(i*2.3),a,a+.17);g.stroke()}});
const PLN={mer:plan(meT),ven:plan(veT),ter:plan(earT,.35),mar:plan(maT,.28),jup:plan(juT,.3),sat:plan(saT,.35),ura:plan(urT,.3),net:plan(nT,.5),plu:plan(plT,.32)};
rings(PLN.sat,[[1.3,1.62,0xb89868,.6],[1.66,2.05,0xf4dca0,.95],[2.1,2.35,0xd0ac78,.85]]).rotation.x=1.25;
const FC={};for(const k of['plu','mar','jup','ter']){FC[k]=face(S,1);FC[k].userData.br=[-1,1].map(s=>{const q=rb(dk,.34,.07,.06,.02,s*.3,.45,.94,FC[k]);return q})}
/* poe planeta: et apagado, ol contorno, ry giro */
const po_=(k,x,y,z,r,{et=1.4,ed=null,ry=.3,ol=1,rx=.15,f=0,sad=0,sx=1,sy=1,rz=0}={})=>{const q=PLN[k],u=q.userData.u,c=q.userData.c;q.visible=et>-1.3;q.position.set(x,y,z);q.scale.set(r*sx,r*sy,r);q.rotation.set(rx,ry,rz);u.et.value=et;if(ed)u.ed.value.copy(ed).normalize();else u.ed.value.set(-.8,.25,.5).normalize();c.visible=!!ol&&et<1.1;c.position.set(x,y,z);c.scale.setScalar(r);c.quaternion.copy(cam.quaternion);if(FC[k])FC[k].visible=false;if(f){const F=FC[k];F.visible=true;F.position.set(x,y,z);F.scale.setScalar(r*1.005);F.rotation.set(0,f===1?0:f,rz);F.children[2].rotation.z=sad?0:Math.PI;F.children[2].position.y=sad?-.36:-.14;F.userData.br.forEach((b,j)=>b.rotation.z=(j?1:-1)*(sad?-.38:.32))}};
const SOL=pl(ptex((x,y,z)=>lm([255,196,50],[255,120,20],(fb(x*4,y*4,z*4)-.4)*4),256,128),S,{fog:false,emissive:0xffa020,emissiveIntensity:.9});SOL.castShadow=SOL.receiveShadow=false;const SOh=glow(0xffb040,1,S,0,0,0,.8);
const sol=(x,y,z,r,t)=>{SOL.visible=SOh.visible=true;SOL.position.set(x,y,z);SOL.scale.setScalar(r);SOL.rotation.y=t*.2;SOh.position.set(x,y,z);SOh.scale.setScalar(r*5.5)};
/* posicoes do modelo vivo */
const SY={mer:[-.42,2.42,-2.6,.10],ven:[-.2,3.36,-2.7,.15],ter:[-1.5,2.5,-1.5,.21],mar:[.80,1.93,.15,.68],jup:[.82,3.28,-1.0,.56],sat:[-1.62,1.62,-1.5,.23],ura:[-1.5,.98,-1.0,.17],net:[-.70,3.02,-.4,.42],plu:[-1.36,3.36,-.2,.15]};
const sist=(t,o_={},off=[0,0,0],sc=1,hid=[])=>{sol(off[0]+.1*sc,off[1]+2.85*sc,off[2]-3.4*sc,.34*sc,t);for(const k in SY){if(hid.includes(k))continue;const[x,y,z,r]=SY[k];po_(k,off[0]+x*sc,off[1]+y*sc+.03*Math.sin(t*1.6+x*9)*sc,off[2]+z*sc,r*sc,{ry:t*.35+x*3,...o_[k]})}};
/* borracha de duas cores com cinta */
const BO=new T.Group();S.add(BO);{rb(M(0xff5f8f,.6),.52,.40,.30,.075,-.26,0,0,BO);rb(M(0x2f8cff,.6),.52,.40,.30,.075,.26,0,0,BO);rb(M(0xfff6e0,.7),.44,.425,.325,.02,.05,0,0,BO);plate('APAGA','#fff6e0',.40,BO,.05,0,.166,320,150,82,'#ff3d5a')}
/* lapis gigante */
const LAP=new T.Group();S.add(LAP);{const c=(m,r0,r1,h,y)=>{const q=new T.Mesh(new T.CylinderGeometry(r1,r0,h,6),m);q.position.y=y;q.castShadow=true;LAP.add(q)};c(M(0xffc81f,.45,{flatShading:true}),.075,.075,.95,0);c(M(0xf0c890,.8),.012+.02,.075,.2,-.575);c(M(0x2b2f42,.5),.002,.032,.07,-.71);c(met,.08,.08,.09,.52);c(M(0xff7fa0,.7),.078,.07,.12,.62)}
/* plataforma */
const La=mk('lab');{const f=M(0xe8f4ff,.55),f2=M(0xb9d6f2,.6);const d=new T.Mesh(new T.CylinderGeometry(5.4,5.2,.3,8),f2);d.position.set(0,-.15,-1.2);d.rotation.y=.39;d.receiveShadow=true;La.add(d);const l=[];for(let i=-6;i<=6;i++)for(let j=-5;j<=3;j++){if(Math.hypot(i*.74,j*.74-0)<4.6)l.push([i*.74,.005,j*.74-1.2,.69,.03,.69,0,0,0,(i+j)%2?0xf2f8ff:0xcfe4fa])}inst(BG,M(0xffffff,.6),l,La);
 const tb=(r,y,m,a=.03)=>{const q=new T.Mesh(new T.TorusGeometry(r,a,10,80,Math.PI*1.16),m);q.rotation.x=-Math.PI/2;q.rotation.z=-.25;q.position.set(0,y,-1.0);La.add(q)};tb(3.5,1.0,M(0xffc81f,.4),.05);tb(3.5,.55,met);for(let i=0;i<17;i++){const a=-.25+i/16*Math.PI*1.16;link(cy(met,La),V(3.5*Math.cos(a),0,-1-3.5*Math.sin(a)),V(3.5*Math.cos(a),1,-1-3.5*Math.sin(a)),.03)}}
const ME_=new T.Group();S.add(ME_);{const m=M(0x5b57c9,.4);const a=new T.Mesh(new T.CylinderGeometry(.34,.5,.5,32),m);a.position.y=.25;ME_.add(a);const b=new T.Mesh(new T.CylinderGeometry(.66,.6,.12,48),M(0x7a6cf0,.35));b.position.y=.56;b.castShadow=b.receiveShadow=true;ME_.add(b);const c=new T.Mesh(new T.TorusGeometry(.58,.03,10,60),bas(0x5cf2ff));c.rotation.x=Math.PI/2;c.position.y=.63;ME_.add(c);const d=new T.Mesh(new T.CylinderGeometry(.62,.5,.75,40,1,true),bas(0x5cf2ff,{transparent:true,opacity:.10,side:2,depthWrite:false,blending:T.AdditiveBlending}));d.position.y=1.0;ME_.add(d)}
/* calendario: a folha se apaga em riscos */
const CAc=document.createElement('canvas');CAc.width=CAc.height=512;const CAt=new T.CanvasTexture(CAc);CAt.colorSpace=T.SRGBColorSpace;const CA=new T.Group();S.add(CA);{rb(M(0xf6f7ff,.6),1.16,1.2,.07,.05,0,0,0,CA);const q=new T.Mesh(new T.PlaneGeometry(1.1,1.1),new T.MeshBasicMaterial({map:CAt,toneMapped:false}));q.position.z=.042;CA.add(q);for(const s of[-.3,0,.3]){const r=new T.Mesh(new T.TorusGeometry(.06,.016,8,20),met);r.position.set(s,.6,.02);r.rotation.y=1.2;CA.add(r)}}
const cale=(a,b,bg,k)=>{const g=CAc.getContext('2d');g.fillStyle='#fffdf4';g.fillRect(0,0,512,512);g.fillStyle=bg;g.fillRect(0,0,512,130);g.fillStyle='#fff';g.textAlign='center';g.font='900 74px Poppins';g.fillText(a,256,92);g.fillStyle='#1c1440';g.font='900 200px Poppins';g.fillText(b,256,390);if(k>0){g.strokeStyle='#fffdf4';g.lineWidth=74;g.lineJoin='round';g.lineCap='round';g.beginPath();g.moveTo(20,30);const n=Math.floor(k*9);for(let i=0;i<=Math.min(8,n);i++){const f=i<n?1:k*9-n,y0=30+i*56,x1=i%2?20:492,x0=i%2?492:20;g.lineTo(x0+(x1-x0)*f,y0+44*f)}g.stroke()}CAt.needsUpdate=true};
/* marte desenhado pelo Ze */
const MZ=new T.Mesh(new T.PlaneGeometry(2.7,2.7),new T.MeshBasicMaterial({transparent:true,toneMapped:false,side:2,map:canv(768,768,g=>{g.translate(384,384);const R_=a=>230+34*Math.sin(a*2+.6)+22*Math.sin(a*3+2)+14*Math.sin(a*5);g.beginPath();for(let i=0;i<=80;i++){const a=i/80*6.283;g.lineTo(R_(a)*Math.cos(a),R_(a)*Math.sin(a))}g.save();g.clip();g.fillStyle='#ff8a4a';g.fillRect(-384,-384,768,768);g.strokeStyle='#e0401c';g.lineWidth=17;g.lineCap='round';g.beginPath();for(let i=0;i<34;i++){g.lineTo(-330+i*21,i%2?-300+i*4:300-i*3)}g.stroke();g.restore();g.strokeStyle='#8a1c10';g.lineWidth=20;g.lineJoin='round';g.beginPath();for(let i=0;i<=80;i++){const a=i/80*6.283;g.lineTo(R_(a)*Math.cos(a),R_(a)*Math.sin(a))}g.stroke();g.beginPath();for(let i=0;i<=84;i++){const a=i/80*6.283,r=R_(a)+6*Math.sin(i*.9);g.lineTo(r*Math.cos(a)+4,r*Math.sin(a)-3)}g.stroke();g.fillStyle='#fff';for(const[x,y,r]of[[-88,-60,60],[84,-84,44]]){g.beginPath();g.arc(x,y,r,0,7);g.fill();g.lineWidth=11;g.stroke();g.fillStyle='#1a0a10';g.beginPath();g.arc(x+12,y+10,r*.42,0,7);g.fill();g.fillStyle='#fff'}g.lineWidth=18;g.beginPath();g.moveTo(-110,62);g.quadraticCurveTo(0,190,130,34);g.stroke();g.fillStyle='#fff';g.fillRect(-12,102,44,38);g.lineWidth=9;g.strokeRect(-12,102,44,38)})}));S.add(MZ);
/* pedras, cometa, orbitas */
const rkG=new T.DodecahedronGeometry(1,1);{const a=rkG.attributes.position;for(let j=0;j<a.count;j++){const k=.72+.5*n3(a.getX(j)*1.7+3,a.getY(j)*1.7+1,a.getZ(j)*1.7+5);a.setXYZ(j,a.getX(j)*k,a.getY(j)*k,a.getZ(j)*k)}rkG.computeVertexNormals()}
const RKm=M(0xa88a74,.9,{flatShading:true,emissive:0x3a2418,emissiveIntensity:.5}),RK=new T.InstancedMesh(rkG,RKm,30);RK.frustumCulled=false;RK.castShadow=true;S.add(RK);const pdr=(i,x,y,z,s,r)=>sety(RK,i,x,y,z,s,s,s,r,r*1.3,i);
const TA_=[...Array(30)].map(()=>{const q=new T.Sprite(new T.SpriteMaterial({map:glowT,color:0xffa050,transparent:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false}));S.add(q);return q});
const luz=(i,x,y,z,s,c,o_)=>{const q=TA_[i];q.visible=true;q.position.set(x,y,z);q.scale.setScalar(s);q.material.color.set(c);q.material.opacity=o_};
const linha=(pts,c)=>{const q=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts,true),160,.014,6,true),bas(c,{transparent:true,opacity:.75}));S.add(q);return q};
const AU=.0268,oN=a=>V(30*AU*Math.cos(a),0,-30*AU*Math.sin(a)),oP=m=>{let E=m;for(let i=0;i<6;i++)E=E-(E-.249*Math.sin(E)-m)/(1-.249*Math.cos(E));const x=39.5*(Math.cos(E)-.249)*AU,z=39.5*.9685*Math.sin(E)*AU;return V(x*Math.cos(.30),x*Math.sin(.30),-z)};
const OG=new T.Group();S.add(OG);const L1=linha([...Array(48)].map((_,i)=>oN(i/48*6.283)),0x6aa8ff),L2=linha([...Array(48)].map((_,i)=>oP(i/48*6.283)),0xffc890);OG.add(L1,L2);
/* farelo de borracha */
const farelo=(x,y,z,t,n=40,w=.5,c=[0xff9ab8,0xffffff,0xf08050])=>{PT.visible=true;for(let j=0;j<64;j++){const v=(h2(j,1)+t*(.7+.5*h2(j,2)))%1,s=j<n?.012+.026*h2(j,3):.0001;sety(PT,j,x+(h2(j,4)-.5)*w+(h2(j,5)-.5)*.5*v,y+(h2(j,7)-.5)*w*.8+.15*v-1.5*v*v,z+.12*h2(j,6),s*1.6,s*.8,s,j+t*5,j*2,t*4);PT.setColorAt(j,new T.Color(c[j%c.length]))}PT.instanceMatrix.needsUpdate=true;PT.instanceColor.needsUpdate=true};
mk('esp');
const LA_=[0x0c2a66,0x7a3aa8,1.3,.85,0xfff2dc,3.0,3,6,6,0xd8e6ff,0x6a5a90,1.15,.42],ESP=[0x04061e,0x14305a,1.5,.8,0xfff4e0,3.0,-3,5,6,0xc8d0ff,0x3a3a7a,1.0,.36],VIO=[0x14062e,0x4a1a6a,1.4,.9,0xfff4e0,3.0,3,5,6,0xe0c8ff,0x4a3a7a,1.0,.36],VER=[0x2a0a1a,0x7a2a1a,1.2,.6,0xffe8d0,3.0,-3,5,6,0xffd8c8,0x5a3a4a,1.0,.36];
const c_=new T.Color();const DEF={
abre:{s:'lab',c:[-.1,1.95,10.5,.02,1.85,0],d:[0,1.9,9.9,.04,1.85,0],p:'apaga',x:'shock',h:1},
larga:{s:'lab',c:[.1,1.95,10.3,.03,1.9,0],d:[-.05,1.9,9.8,.02,1.88,0],p:'apaga',x:'worry',h:1,N:[.03,2.72,.9,.44]},
conserta:{s:'lab',c:[.05,1.85,9.5,.04,1.82,0],d:[.1,1.85,8.9,.05,1.8,0],p:'apaga',x:'happy',h:1},
fuga:{s:'lab',c:[0,2.0,10.6,-.02,2.0,0],d:[-.1,2.05,10.0,-.08,2.05,0],p:'alcanca',x:'shock',h:1},
raspa:{s:'lab',c:[.1,2.1,10.2,.05,2.05,0],d:[.2,2.2,9.2,.16,2.15,0],p:'panic',x:'shock',h:1,N:[-.1,3.35,.7,.46]},
escolha:{s:'lab',c:[.1,1.7,7.9,0,1.55,0],d:[0,1.65,7.0,0,1.5,0],p:'segura',x:'smug',bo:1},
seg:{s:'lab',c:[-.1,1.7,9.7,.04,1.72,0],d:[0,1.7,9.2,.04,1.7,0],p:'apaga',x:'happy',h:2},
dom:{s:'esp',B:VIO,c:[0,1.7,8.6,0,1.75,0],d:[0,1.7,8.1,0,1.75,0],N:[-.62,1.8,.3,.95]},
falta:{s:'lab',c:[.1,1.75,9.8,.02,1.75,0],d:[.05,1.7,9.2,.04,1.72,0],p:'point',x:'smug',h:3},
clima:{s:'esp',c:[0,2.0,9.4,0,1.9,0],d:[0,2.0,9.0,0,1.9,0],N:[-1.0,1.1,1.2,.46]},
solo:{s:'esp',B:VIO,c:[.1,1.75,9.8,0,1.8,0],d:[0,1.75,9.3,0,1.8,0],p:'pointL',x:'worry'},
danca:{s:'esp',c:[0,8.9,5.3,0,1.75,0],d:[.2,8.8,5.1,0,1.75,0],N:[-.95,1.9,1.75,.36]},
raspei:{s:'lab',c:[0,1.8,10.0,.03,1.8,0],d:[.1,1.8,9.5,.05,1.78,0],p:'point',x:'smug',h:4},
chuva:{s:'esp',B:VER,c:[-.2,1.9,9.4,0,1.85,0],d:[.2,1.9,9.0,0,1.85,0]},
escudo:{s:'lab',c:[-.2,1.8,8.4,0,1.55,0],d:[.1,1.7,7.6,0,1.5,0],p:'escudo',x:'happy',esc:1},
mais:{s:'esp',c:[0,2.0,9.4,0,1.95,0],d:[0,2.0,9.0,0,1.95,0],N:[-1.12,.98,1.0,.42]},
pedra:{s:'lab',c:[.2,1.8,8.8,0,1.62,0],d:[0,1.8,8.2,0,1.62,0],p:'panic',x:'shock'},
pronto:{s:'lab',c:[0,1.95,10.6,.02,1.95,0],d:[.1,1.95,10.0,.04,1.95,0],N:[-.1,2.2,1.0,.56]},
lindo:{s:'lab',c:[.1,1.75,9.8,.05,1.75,0],d:[0,1.7,9.1,.05,1.72,0],p:'hips',x:'happy',h:5},
nenhum:{s:'lab',c:[-.1,1.95,10.4,.02,1.92,0],d:[0,1.9,9.8,.03,1.9,0],p:'shrug',x:'worry',h:6},
fim:{s:'lab',c:[0,1.75,8.2,0,1.6,0],d:[0,1.7,7.4,0,1.56,0],p:'lapis',x:'happy',la:1}};
const SH=L.map(l=>({k:l.k,...DEF[l.k]}));
const st=L.map((l,i)=>i?l.t-.12:0);st.push(D.frames/D.fps);
const pal=(k,w)=>{for(const g of caps[L.findIndex(l=>l.k==k)])for(const q of g)if(q.x.startsWith(w))return q.a;return 1e9};
const E1=V(-.9,.25,.32),E2=V(.35,-.35,.87),E3=V(-.75,-.5,.35);
/* FRAME */
window.draw=(f,cover)=>{const t=f/D.fps;let i=0;while(i<SH.length-1&&t>=st[i+1])i++;const s=SH[i],a=t-st[i],du=st[i+1]-st[i];
 const u=cl(a/du),k=s.k,sc=s.s,env=(D.env[f]||0)*.6+(D.env[f+1]||0)*.4,e=u*(1.6-.6*u),is=(...l)=>l.includes(k);
 for(const n in sets)sets[n].visible=n==sc;const wz=L[i].w!='n',on=t>=L[i].t-.03&&t<L[i].t+L[i].d,talkZ=wz&&on,talkN=!wz&&on;
 for(const q of[...FL_,...FM,...EST,...TA_,duck,EA,AT,PT,BO,LAP,ME_,CA,MZ,RK,SOL,SOh,OG])q.visible=false;for(const q in PLN){PLN[q].visible=PLN[q].userData.c.visible=false;if(FC[q])FC[q].visible=false}FOG.intensity=0;scf.visible=false;
 Z.visible=!!s.p;N.visible=!!s.N&&!cover;if(N.visible){N.position.set(...s.N.slice(0,3));N.scale.setScalar(s.N[3])}
 Z.scale.setScalar(1);Z.position.set(0,0,0);Z.rotation.set(0,0,0);let x=E_[s.x||'flat'],p=P[s.p||'idle'],shk=0,lk=[0,0],leg=0;
 const cp=s.c.map((v,j)=>mix(v,s.d[j],e)),po=V(cp[0],cp[1],cp[2]),lo=V(cp[3],cp[4],cp[5]);if(cover){po.set(0,2.15,10.7);lo.set(0,2.2,0)}
 if(k=='fuga'){for(const h of[.36,1.18])if(a>h)shk+=.07*Math.exp(-(a-h)*7)}if(k=='raspa')shk=.012;if(k=='pedra')shk=.02;
 if(!is('abre','larga','fuga','raspa'))po.lerp(lo,.1*Math.exp(-a*7));
 po.x+=Math.sin(t*61)*shk+Math.sin(t*.9)*.03;po.y+=Math.cos(t*53)*shk+Math.sin(t*.7)*.02;cam.position.copy(po);cam.up.set(Math.sin(t*.8)*.01,1,0);cam.lookAt(lo);cam.updateMatrixWorld();cam.updateProjectionMatrix();sky.position.copy(cam.position);
 const c=s.B||(sc=='lab'?LA_:ESP);
 U.a.value.set(c[0]);U.b.value.set(c[1]);U.s.value=c[2];U.n.value=c[3];U.t.value=t;U.be.value=0;key.color.set(c[4]);key.intensity=c[5];key.position.set(c[6],c[7],c[8]);key.target.position.set(0,1,0);hemi.color.set(c[9]);hemi.groundColor.set(c[10]);hemi.intensity=c[11];S.environmentIntensity=c[12];S.fog=null;rim.color.set(0xa8c8ff);rim.intensity=2.0;lamp.intensity=.55;nl.distance=3;
 let bo=null,la=null; /* bo: [x,y,z,rx,ry,rz,escala] da borracha no mundo */
 const M0={et:.18,ed:E1},M1={et:-.42,ed:E1},N1={et:-1.4},J1={et:.42,ed:E3};
 const zx=-.74;
 if(sc=='lab'&&s.h&&s.h!=2){Z.position.x=zx}
 if(is('abre','larga','conserta','fuga','raspa')||cover){ME_.visible=true;ME_.position.set(.80,0,.1);
  let me=k=='abre'?mix(.24,.12,e):k=='larga'?.12:k=='conserta'?mix(.12,-.42,ss(1.0,2.05,a)):-.42;
  const nk=k=='fuga'?mix(1.4,-1.4,ss(1.18,1.75,a)):k=='raspa'?-1.4:1.4,jk=k=='raspa'?mix(1.05,.36,ss(.05,1.7,a)):1.4;
  sist(t,{mar:{et:me,ed:E1},net:{et:nk,ed:V(.7,-.3,.6)},jup:{et:jk,ed:E3},plu:{f:1,sad:1}},[0,0,0],1);
  if(k=='abre'||k=='larga'||(k=='conserta')){const rb_=k=='larga'?.25:1,q=t*15;bo=[zx+.98+.05*Math.cos(q)*rb_,1.62+.10*Math.sin(q)*rb_,.98,0,-.35,.55+.08*Math.sin(q)*rb_,.92];if(k!='larga'){farelo(.30,1.68,.75,t,44,.5)}
   if(k=='conserta'){const w=ss(1.0,2.05,a);bo[0]+=.16*w;bo[1]+=.08*w}}
  if(k=='abre')lk=u<.55?[.8,.15]:[0,0];if(k=='larga')lk=[.75,.9];if(k=='conserta'){lk=[.85,.1];if(a>1.2)x=E_.shock}
  if(k=='fuga'){lk=a<.5?[.7,-.5]:a<1.0?[.3,.7]:[-.1,1];
   if(a<.36){const v=a/.36;bo=[mix(.42,.72,v),mix(1.68,.80,v*v),mix(.98,.95,v),v*2,-.35,.55+v*3,.92]}
   else if(a<1.18){const v=(a-.36)/.82,b=(p0,p1,p2)=>(1-v)*(1-v)*p0+2*v*(1-v)*p1+v*v*p2;bo=[b(.72,.75,-.42),b(.80,3.9,2.98),b(.95,1.4,.25),2+v*8,-.35,3.55+v*7,.92]}
   else{const v=ss(1.18,1.75,a),q=t*17;const w=ss(1.8,du,a);bo=[mix(mix(-.42,-.98,v),.35,w),mix(3.0+.12*Math.sin(q)*(1-w),3.75,w),mix(.3,-.1,w),0,.2,10.5+.3*Math.sin(q),.92];farelo(-.7,3.0,.15,t,46,.6,[0x6aa0ff,0xffffff,0xff9ab8])}
   if(a<.42)farelo(.72,.8,.9,t,20,.4)}
  if(k=='raspa'){const v=ss(.05,1.7,a),q=t*17;bo=[mix(.35,.66,v)+.05*Math.sin(q),mix(3.30,2.86,v)+.05*Math.cos(q),-.32,.2,.2,.4+.25*Math.sin(q),.80];farelo(.5,2.95,-.25,t,50,.55,[0xf0c890,0xffffff,0xc87a50]);lk=[.5,.9];const w=ss(0,.6,a);N.position.x=mix(-1.3,-.05,w);N.position.y=mix(2.6,3.35,w);la=[N.position.x+.32,N.position.y-.30,.95,.2,0,-.75+.1*Math.sin(t*20),.62]}
 }
 else if(is('escolha','seg','falta','escudo','pedra','lindo','fim','nenhum','pronto','raspei')){
  const bg=[0,-.15,-4.2];
  if(k=='escolha'){sist(t,{mar:M1,net:N1,jup:J1},bg,1.3);bo=1;lk=[.3*Math.sin(t*1.7),.1];if(a>1.4)lk=[0,.05]}
  if(k=='seg'){sist(t,{mar:M1,net:N1,jup:J1},bg,1.3,['mar']);Z.position.x=-.66;CA.visible=true;CA.position.set(.78,1.72,-.05);CA.rotation.set(0,-.18,.04*Math.sin(t*9));CA.scale.setScalar(1.05);const kk=ss(.25,1.35,a);cale('AGENDA','SEG','#ff3d5a',kk);const n=kk*9,f_=n%1,j=Math.floor(n)%2;bo=[.78+(j?-1:1)*(f_-.5)*.72-.1,2.12-kk*.78,.42,0,-.1,.5,.8];lk=[.8,.1];farelo(.7,1.7,.3,t,34,.7,[0xff9ab8,0xffffff,0x1c1440])}
  if(k=='falta'){sist(t,{net:N1,jup:J1},bg,1.3,['mar','sat','ura']);ME_.visible=true;ME_.position.set(.80,0,.1);po_('mar',.80,1.62+.04*Math.sin(t*2),.15,.60,{...M1,ry:t*.3});lk=u<.5?[.8,-.1]:[0,0]}
  if(k=='raspei'){sist(t,{net:N1},[0,.1,-5],1.3,['mar','jup','sat','ura']);po_('jup',.86,1.72+.03*Math.sin(t*2),-.1,.80,{et:mix(.06,.0,u),ed:E3,ry:t*.3});lk=[.75,.1];if(a>1.1){lk=[0,.05]}}
  if(k=='escudo'){sist(t,{mar:M1,net:N1},bg,1.3,['jup']);po_('jup',0,.80,.98,.56,{ry:t*.3+.6});lk=[.5*Math.sin(t*3),.2];RK.visible=true;for(let j=0;j<30;j++){if(j>7){pdr(j,0,-9,0,.001,0);continue}const q=(t*1.15+j*.37)%1.6,sd=j%2?1:-1,q0=V(sd*1.9,1.5+.5*h2(j,1),3.2),q1=V(sd*.42,.78+.3*h2(j,2),1.40),q2=V(sd*2.3,.9+1.2*h2(j,3),2.6);const v=q<.7?q0.lerp(q1,q/.7):q1.lerp(q2,(q-.7)/.7);pdr(j,v.x,v.y,v.z,.05+.035*h2(j,4),t*6+j)}RK.instanceMatrix.needsUpdate=true;duck.visible=true;duck.position.set(-1.25,1.06,-2.9);duck.rotation.set(0,-.4,.06*Math.sin(t*3));duck.scale.setScalar(1.15)}
  if(k=='pedra'){sist(t,{mar:M1,net:N1,jup:J1},bg,1.3);RK.visible=true;for(let j=0;j<30;j++){const q=(t*.9+h2(j,1))%1,sd=j%2?1:-1;pdr(j,sd*(.98+.9*h2(j,2)),4.6-5.2*q,-.9-1.6*h2(j,3),.05+.09*h2(j,4),t*4+j)}RK.instanceMatrix.needsUpdate=true;lk=[.7*Math.sin(t*6),.7]}
  if(k=='pronto'){const r=(d)=>mix(-1.4,1.4,ss(d,d+.45,a));ME_.visible=true;ME_.position.set(.80,0,.1);const el_=pal('pronto','Ué')-st[i];sist(t,{net:{et:r(.1),ed:V(.7,-.3,.6)},jup:{et:mix(.36,1.4,ss(.55,1.1,a)),ed:E3},plu:{f:1}},[0,0,0],1,['mar']);
    const an=a*9;la=a<el_?[N.position.x+.62*Math.cos(an)*.6+.1,N.position.y+.55+.3*Math.sin(an),1.0,.2,0,-.5+.2*Math.sin(an),.7]:[N.position.x-.42,N.position.y-.15,1.0,.2,0,.5,.7];
    const m=pop(a-.9);MZ.visible=m>0;MZ.position.set(.80,1.86+.03*Math.sin(t*2),.15);MZ.scale.setScalar(.62*m);MZ.rotation.z=-.12+.05*Math.sin(t*3);const w=ss(el_-.1,el_+.15,a);N.position.x=mix(-.25,-.32,w);N.position.y=mix(2.35,1.75,w)}
  if(k=='lindo'){sist(t,{},bg,1.3,['mar','sat','ura']);Z.position.x=-.66;MZ.visible=true;MZ.position.set(.80,1.72+.05*Math.sin(t*3),.1);MZ.scale.setScalar(.66);MZ.rotation.z=.10*Math.sin(t*5);ME_.visible=true;ME_.position.set(.8,0,.05);lk=u<.45?[.8,.1]:[0,.05]}
  if(k=='nenhum'){ME_.visible=true;ME_.position.set(.80,0,.1);sist(t,{plu:{f:1}},[0,0,0],1,['mar']);MZ.visible=true;MZ.position.set(.80,1.86+.03*Math.sin(t*2),.15);MZ.scale.setScalar(.62);MZ.rotation.z=-.1+.05*Math.sin(t*3);lk=u<.4?[0,.05]:[.5,.6]}
  if(k=='fim'){sist(t,{plu:{f:1}},bg,1.3,['mar']);MZ.visible=true;MZ.position.set(.98,2.42+.04*Math.sin(t*2),-1.6);MZ.scale.setScalar(.52);MZ.rotation.z=-.1+.06*Math.sin(t*4);la=2;lk=a<1.7?[.45,.35]:[0,.05]}
 }
 else if(k=='dom'){CA.visible=true;CA.position.set(.56,1.68+.03*Math.sin(t*2),.2);CA.rotation.set(0,-.12,.05*Math.sin(t*3));CA.scale.setScalar(.92);cale('22 HORAS','DOM','#5a4ad0',ss(.55,1.3,a));}
 else if(k=='clima'){po_('ter',.15,1.42,0,.86,{ry:t*.25,rx:.4+.06*Math.sin(t)});const w=ss(1.2,2.0,a);po_('mar',1.12,2.62,-.4,.30,{et:mix(1.4,-1.4,w),ed:V(-.6,.5,.6),ry:t*.4});if(w>.02&&w<.98)farelo(1.05,2.6,0,t,34,.35)}
 else if(k=='solo'){Z.position.x=.72;lk=[-.7,.2];po_('plu',-.82,1.98+.05*Math.sin(t*2),.2,.56,{f:.12*Math.sin(t*2.6)+.001,sad:1,ry:-.2,rx:.05});po_('net',-1.0,3.0,-3.2,.85,N1)}
 else if(k=='danca'){OG.visible=true;OG.position.set(.26,1.95,0);const m=12.566*ss(.06,.80,u),n=oN(1.5*m-1.5708+3.1416*0).add(OG.position),q=oP(m).add(OG.position);sol(OG.position.x,OG.position.y,0,.16,t);po_('net',n.x,n.y,n.z,.21,{ry:t});po_('plu',q.x,q.y,q.z,.115,{ry:0,f:0});for(let j=1;j<12;j++){const m2=Math.max(0,m-j*.09),n2=oN(1.5*m2-1.5708).add(OG.position),q2=oP(m2).add(OG.position);luz(j,n2.x,n2.y,n2.z,.24*(1-j/13),0x4a90ff,.5*(1-j/12));luz(j+12,q2.x,q2.y,q2.z,.16*(1-j/13),0xffb070,.6*(1-j/12))}}
 else if(k=='chuva'){po_('ter',.05,1.32,0,.78,{ry:t*.25,rx:.35,f:.02*Math.sin(t*9)+.001,sad:1});po_('jup',-1.02,3.0,-.8,.42,{et:.0,ed:V(-.75,.45,.35),ry:t*.4});RK.visible=true;const dn=ss(.35,.55,u);for(let j=0;j<30;j++){const sp=.55+.35*h2(j,1),q=(t*sp+h2(j,2))%1,act=j<(dn>.5?26:13),an=mix(.15,3.0,h2(j,3)),d=mix(3.6,.80,q),X=.05+Math.cos(an)*d,Y=1.32+Math.sin(an)*d,zz=.35;if(!act||(h2(j,2)+t*sp)<0){pdr(j,0,-9,0,.001,0);continue}pdr(j,X,Y,zz,.045+.05*h2(j,4),t*4+j);const o_=ss(.35,.9,q);luz(j,X+Math.cos(an)*.10,Y+Math.sin(an)*.10,zz-.02,.28+.35*ss(.93,1,q),0xff8a30,.75*o_)}RK.instanceMatrix.needsUpdate=true;shk=.01}
 else if(k=='mais'){po_('jup',-.05,2.55,-.2,.74,{ry:t*.3+.4,f:.18*Math.sin(t*1.4)+.001});po_('ter',.95,1.18,.2,.34,{ry:t*.3});const tv=pal('mais','também')-st[i]-.15;
   {const v=cl((a-.7)/(tv-1.0)),b=(p0,p1,p2)=>(1-v)*(1-v)*p0+2*v*(1-v)*p1+v*v*p2,X=b(-1.65,-.62,-1.5),Y=b(1.35,2.55,3.95);if(v>0&&v<1){RK.visible=true;for(let j=0;j<30;j++)pdr(j,0,-9,0,.001,0);pdr(0,X,Y,.5,.13,t*3);RK.instanceMatrix.needsUpdate=true;for(let j=0;j<12;j++){const w=Math.max(0,v-j*.014),b2=(p0,p1,p2)=>(1-w)*(1-w)*p0+2*w*(1-w)*p1+w*w*p2;luz(j,b2(-1.65,-.62,-1.5),b2(1.35,2.55,3.95),  .45,.75-.045*j,0x8ae0ff,.75*(1-j/13))}lk=[0,0];s._l=['COMETA',Math.max(X+.25,-1.0),Y-.62]}else s._l=null}
   if(a>tv){RK.visible=true;const v=cl((a-tv)/1.15),g=3.1416*(1.15-1.62*Math.min(1,v/.62)),R_=1.02;let X,Y;if(v<.62){X=-.05+R_*Math.cos(g+1.2);Y=2.55+R_*Math.sin(g+1.2)}const g1=3.1416*(1.15-1.62)+1.2,ax=-.05+R_*Math.cos(g1),ay=2.55+R_*Math.sin(g1);if(v>=.62){const w=(v-.62)/.38;X=mix(ax,.92,w);Y=mix(ay,1.50,w)}for(let j=0;j<30;j++)pdr(j,0,-9,0,.001,0);if(v<1){pdr(0,X,Y,.55,.11,t*5);luz(20,X,Y,.5,.4,0xff8a30,.6)}else luz(21,.92,1.44,.6,.9*Math.exp(-(a-tv-1.15)*5),0xffc060,.9);RK.instanceMatrix.needsUpdate=true;s._l=v<1?['ASTEROIDE',X,Y+.0]:null}}
 const en=ss(0,.16,a);p=p.map((q,j)=>Array.isArray(q)?q.map((v,m)=>mix(P.idle[j][m],v,i==0||is('larga','conserta','fuga')?1:.35+.65*en)):q);arms(p,t,is('pedra','raspa'));
 Z.updateMatrixWorld();
 if(bo){BO.visible=true;if(bo===1){const h=AR[0].h.position,g=AR[1].h.position;const m=h.clone().add(g).multiplyScalar(.5).add(V(0,.03,.12));Z.localToWorld(m);BO.position.copy(m);BO.rotation.set(.05,0,.06*Math.sin(t*2.4));BO.scale.setScalar(.95)}else{BO.position.set(bo[0],bo[1],bo[2]);BO.rotation.set(bo[3],bo[4],bo[5]);BO.scale.setScalar(bo[6]);
   if(Z.visible&&s.p=='apaga'){const h=Z.worldToLocal(BO.position.clone()).add(V(-.17,-.13,-.08)),sh=V(.34,1.03,0),d=h.clone().sub(sh);if(d.length()>1.02)h.copy(sh).addScaledVector(d.normalize(),1.02);const A=AR[1],el_=sh.clone().lerp(h,.5).add(V(.10,-.16,.02));link(A.a,sh,el_,.125);link(A.b,el_,h,.112);A.e.position.copy(el_);A.h.position.copy(h);A.th.position.copy(h).add(V(-.02,.11,.08))}}}
 if(la){LAP.visible=true;if(la===2){const h=AR[1].h.position.clone().add(V(.02,.04,.05));Z.localToWorld(h);LAP.position.copy(h);LAP.rotation.set(.15,0,2.62+.10*Math.sin(t*5));LAP.scale.setScalar(.85)}else{LAP.position.set(la[0],la[1],la[2]);LAP.rotation.set(la[3],la[4],la[5]);LAP.scale.setScalar(la[6])}}
 if(Z.visible){const b_=Math.sin(t*2.4)*.012;body.scale.set(1-b_*.5,1+b_,1);HD.position.y=1.72+b_*1.5+(talkZ?env*.03:0);
  HD.rotation.set(-lk[1]*.2+(talkZ?Math.sin(t*6)*.025:0),lk[0]*.42+cam.position.x*.05+Math.sin(t*1.1)*.03,Math.sin(t*1.7)*.03);
  LG.forEach((l,j)=>{const hop=is('fuga')?.05*Math.max(0,Math.sin(t*12+(l.s>0?0:3.14))):0;l.b.position.set(l.s*.21,.09+hop+(sc=='esp'?.03*Math.sin(t*2+l.s):0),.07);l.b.rotation.x=sc=='esp'?.25:0;link(l.a,V(l.s*.18,.55,.02),V(l.b.position.x,l.b.position.y+.06,l.b.position.z-.03),.145)});
  const bl=(t*.37+.13)%1<.045||(t*.61+.4)%1<.03?.1:1;eyes.forEach(([g,q])=>{g.scale.y=x.e*(i==0&&a<.3?1:bl);g.scale.x=mix(1,x.e,.5);q.position.set(lk[0]*.045,cl(lk[1],-1,1)*.045,0)});brows.forEach((q,j)=>{const m=j?1:-1;q.position.y=.215+x.b+(talkZ?env*.012:0);q.rotation.z=Math.PI/2+m*x.r});
  mouth(x.w*(talkZ?1-env*.18:1),x.s,talkZ?.012+env*.12:x==E_.shock?.07:x==E_.happy?.05:0);cheek.forEach(q=>q.visible=false)}
 if(N.visible){nl.intensity=.4;N.position.y+=Math.sin(t*2.3)*.03;N.lookAt(mix(N.position.x,cam.position.x,.8),cam.position.y,cam.position.z);N.rotation.z+=Math.sin(t*1.9)*.07;nb.forEach((q,j)=>{const v=talkN?.02+env*.075*(.5+.5*Math.sin(t*31+j*1.7)):.012;q.scale.set(.02,v,.012)});const q=(t*.43)%1<.04?.15:1;ne.forEach(m=>m.scale.y=.045*q)}else nl.intensity=0;nl.position.set(0,0,.5);
 R.render(S,cam);o.drawImage(R.domElement,0,0,W,H);
 const vg=o.createRadialGradient(W/2,H*.45,H*.3,W/2,H*.5,H*.72);vg.addColorStop(0,'rgba(5,3,25,0)');vg.addColorStop(1,'rgba(5,3,25,.25)');o.fillStyle=vg;o.fillRect(0,0,W,H);
 if(cover){txt(cover[0],W/2,235,`900 ${cover[2]||140}px Poppins`,'#fff',30);txt(cover[1],W/2,410,`900 ${cover[3]||150}px Poppins`,'#ffd23d',32);return}
 if(t<3.4)qbox(t,t<.3?mix(.92,1,ss(0,.3,t)):1-ss(3.2,3.4,t)*.999);
 const sub=(s,y=400)=>txt(s,W/2,y,'800 50px Poppins','#fff',14),A_='#e0324a',B_='#5a4ad0',OP=['SEGUNDA','DOMINGO|À NOITE'];
 if(k=='escolha')opd(OP,pop(t-pal('escolha','segunda')),-1,A_,B_);if(k=='seg')opd(OP,1,0,A_,B_);if(k=='dom')opd(OP,1,1,A_,B_);
 if(k=='clima'){const w=ss(1.2,2.0,a),y0=640;o.save();o.globalAlpha=cl(a*4);o.fillStyle='rgba(8,6,40,.62)';o.strokeStyle='#8ae0ff';o.lineWidth=6;o.beginPath();o.roundRect(70,430,690,330,36);o.fill();o.stroke();o.restore();txt('RITMO DO CLIMA',415,492,'800 44px Poppins','#8ae0ff',10);o.save();o.beginPath();o.rect(86,500,658,250);o.clip();o.strokeStyle='#ffd23d';o.lineWidth=11;o.lineJoin='round';o.beginPath();for(let q=0;q<=658;q+=6){const f_=q/658,big_=70*Math.sin((f_*2+t*.18)*6.283)*(1-w),sm=13*Math.sin((f_*9+t*.8)*6.283);o.lineTo(86+q,y0-big_-sm)}o.stroke();o.restore();if(w>.5)pill('SEM MARTE',300,pop(a-1.6),'#ff3d5a',72);const m=t-pal('clima','2');if(m>0){big('2,4 MILHÕES',870,pop(m),'#ffd23d',104);big('DE ANOS',965,pop(m-.12),'#fff',72)}}
 if(k=='danca'){const g=ss(.06,.80,u);txt('NETUNO',300,300,'900 56px Poppins','#7ab4ff',14);txt('PLUTÃO',780,300,'900 56px Poppins','#ffc890',14);const m=(v,n)=>Math.min(n,Math.floor(v*n+1e-4)),a1=m(g,3),b1=m(g,2);o.save();txt(a1+(a1==1?' VOLTA':' VOLTAS'),300,385,'900 74px Poppins','#fff',16);txt(b1+(b1==1?' VOLTA':' VOLTAS'),780,385,'900 74px Poppins','#fff',16);o.restore()}
 if(k=='chuva'){if(u<.46)pill('JÚPITER 5x MAIS LEVE',235,pop(a-.9),'#e0701a',62);else pill('QUASE O DOBRO!',235,pop(a-du*.46),'#ff3d5a',80)}
 if(k=='mais'&&s._l)lab(s._l[0],s._l[1],s._l[2],.5,1,s._l[0]=='COMETA'?'#8ae0ff':'#ffb060',-52);
 if(k=='escudo')pill('ESCUDO?',235,pop(a-.9),'#2a8ad8',78);
 if(k=='fim'){const m=du-1.75;if(a>.3&&a<m)pill('SEGUE O ZÉ',235,pop(a-.3)*(1+.03*Math.sin(t*7)),'#ff3d5a',78);if(a>=m)opd(OP,pop(a-m),a>m+.35&&a<m+1.05?0:-1,A_,B_)}
 captions(i,t)};
function opd(l,k,sel,ca,cb){if(k<=0)return;o.save();o.translate(W/2,285);o.scale(k,k);[[l[0],-1,ca],[l[1],1,cb]].forEach(([s,d,c],i)=>{const on=sel==i,z=sel<0||on?1:.86;o.save();o.translate(d*238,0);o.scale(z*(on?1.04:1),z*(on?1.04:1));o.globalAlpha=sel<0||on?1:.55;o.fillStyle=c;o.strokeStyle='#fff';o.lineWidth=on?12:7;o.beginPath();o.roundRect(-186,-70,372,140,36);o.fill();o.stroke();o.fillStyle='#fff';o.textAlign='center';const p=s.split('|');o.font=`900 ${p.length>1?52:58}px Poppins`;p.forEach((q,j)=>o.fillText(q,0,p.length>1?-6+j*56:20));o.restore()});txt('ou',0,16,'900 50px Poppins','#ffd23d',14);o.restore()}
window.shots=st;draw(0);window.ready=true;
