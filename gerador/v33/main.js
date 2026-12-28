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
function qbox(a,k){o.save();o.translate(W/2,205);o.scale(k,k);o.shadowColor='rgba(5,3,25,.45)';o.shadowBlur=26;o.shadowOffsetY=8;o.fillStyle='#fff';o.beginPath();o.roundRect(-405,-84,810,206,42);o.fill();o.shadowColor='transparent';o.fillStyle='#ff3d5a';o.beginPath();o.roundRect(-215,-122,430,72,36);o.fill();o.textAlign='center';o.fillStyle='#fff';o.font='800 38px Poppins';o.fillText('PERGUNTA DO DIA',0,-72);o.fillStyle='#1c1440';o.font='900 52px Poppins';o.fillText('E se você escovasse',0,22,750);o.fillText('os dentes no espaço?',0,90,750);o.restore()}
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
/* V33: e se voce escovasse os dentes no espaco */
const CUR=!!Q.get('v');
Object.assign(P,{escova:[[-.62,.86,.22],[-.26,.8,.5],[.68,1.08,.34],[.42,1.41,.7],0,0],escova2:[[-.6,.8,.05],[-.62,.52,.28],[.68,1.08,.34],[.42,1.46,.7],0,0],pega:[[-.62,.95,.25],[-.6,1.35,.5],[.74,1.12,.3],[1.02,1.4,.62],0,0],solto:[[-.72,1.1,.05],[-.98,1.36,.2],[.72,1.1,.05],[.98,1.36,.2],0,0],mostra:[[-.6,.8,.05],[-.6,.52,.28],[.62,1.0,.4],[.6,1.42,.72],0,0]});
/* pescoco (sem capacete) */
{const c=cy(skin,body);c.scale.set(.16,.2,.16);c.position.y=1.27}
/* pasta em cobra, listrada */
const pkM=new T.MeshStandardMaterial({map:canv(64,64,g=>{['#ffffff','#19c79a','#ffffff','#ff3d5a'].forEach((c,i)=>{g.fillStyle=c;g.fillRect(0,i*16,64,16)})}),roughness:.35,emissive:0x203830,emissiveIntensity:.35});
const CO=new T.Mesh(new T.BufferGeometry(),pkM);CO.castShadow=true;CO.frustumCulled=false;S.add(CO);const CP=el(pkM,0,0,0,.1,.1,.1,S);
const cobra=(ps,k,r,t)=>{const c=new T.CatmullRomCurve3(ps.map((p,j)=>p.clone().add(j?V(.035*Math.sin(t*2.6+j*1.3),.035*Math.cos(t*2.2+j),.02*Math.sin(t*3+j)):V(0,0,0))),false,'centripetal'),q=[],n=60;for(let j=0;j<=n;j++)q.push(c.getPoint(j/n*k));CO.geometry.dispose();CO.geometry=new T.TubeGeometry(new T.CatmullRomCurve3(q),220,r,12);CO.visible=CP.visible=true;CP.position.copy(q[n]);CP.scale.setScalar(r*1.12)};
/* tubo de pasta */
const TB=new T.Group();S.add(TB);{const m=M(0x2f6af0,.35);const g=new T.Mesh(new T.CylinderGeometry(.13,.13,.5,28),m);g.castShadow=true;TB.add(g);const f=rb(m,.36,.1,.05,.02,0,-.3,0,TB);const n=new T.Mesh(new T.CylinderGeometry(.06,.13,.1,24),whi);n.position.y=.3;TB.add(n);link(cy(redM,TB),V(0,.33,0),V(0,.4,0),.055);const l=new T.Mesh(new T.CylinderGeometry(.134,.134,.3,40,1,true),new T.MeshStandardMaterial({map:sgn('PASTA|PASTA','#ffffff',1024,256,130,'#2f6af0'),roughness:.4}));{const q=canv(1024,256,g=>{g.fillStyle='#fff';g.fillRect(0,0,1024,256);g.fillStyle='#19c79a';g.fillRect(0,0,1024,40);g.fillStyle='#ff3d5a';g.fillRect(0,216,1024,40);g.fillStyle='#2f6af0';g.font='900 120px Poppins';g.textAlign='center';for(let i=0;i<2;i++)g.fillText('PASTA',256+i*512,170)});l.material.map=q}TB.add(l)}
/* escova */
const esc=(c,velha)=>{const g=new T.Group();S.add(g);const m=M(c,.35);link(cy(m,g),V(0,-.42,0),V(0,.1,0),.04);link(cy(m,g),V(0,.1,0),V(0,.42,0),.028);rb(m,.1,.26,.05,.02,0,.44,0,g);const w=M(0xffffff,.6),b=M(velha?0xd8c89a:0x7ad8ff,.6);for(let i=0;i<4;i++)for(const x of[-1,1]){const q=cy(i%2?b:w,g);link(q,V(x*.025,.35+i*.055,.02),velha?V(x*(.11+.04*h2(i,x+3)),.33+i*.07+.05*(h2(i,x)-.5),.12):V(x*.025,.35+i*.055,.13),.024)}return g};
const EV=esc(0xffb81f),EB_=esc(0xb08a4a,true),E8=[0xff4a6a,0x2f9af0,0x3ad07a,0xffb81f,0xa45aff,0xff7a2a,0x19c7c7,0xff6ab8].map(c=>esc(c));
/* espuma: grupos de bolinhas */
const esM=M(0xffffff,.5,{emissive:0x9ab0d8,emissiveIntensity:.28});const espu=(p,n,r,s,f=1,sd_=1)=>{const g=new T.Group();p.add(g);for(let i=0;i<n;i++){const y=1-2*(i+.5)/n,a=i*2.4,q=Math.sqrt(1-y*y);el(esM,Math.cos(a)*q*r,y*r,Math.sin(a)*q*r*f,s*(.7+.6*h2(i,sd_)),null,null,g)}el(esM,0,0,0,r,r,r*f,g);return g};
const FB=espu(S,26,.15,.09),FH=espu(S,16,.11,.07,1,4),FX=[0,1,2,3,4,5].map(i=>espu(S,9,.06,.045,1,i+6));
const QX=new T.Group();HD.add(QX);for(let i=0;i<9;i++){const a=-1.15+2.3*i/8;el(esM,Math.sin(a)*.27,-.33-.07*Math.cos(a),.33*Math.cos(a)+.09,.05+.028*h2(i,2),null,null,QX)}
const GO=new T.InstancedMesh(new T.SphereGeometry(1,14,10),esM,120);GO.frustumCulled=false;S.add(GO);
/* cafe em saquinho */
const CF_=new T.Group();S.add(CF_);{rb(M(0x7a4a2a,.45),.42,.55,.12,.06,0,0,0,CF_);plate('CAFÉ','#fff3d8',.36,CF_,0,.03,.065,256,130,82,'#6a3a1a');link(cy(redM,CF_),V(.08,.26,0),V(.14,.52,.02),.022)}
/* tablet com espuma */
const TA=new T.Group();S.add(TA);{rb(dk,.86,.62,.05,.04,0,0,0,TA);const q=new T.Mesh(new T.PlaneGeometry(.76,.52),bas(0xffffff,{map:canv(380,260,g=>{g.fillStyle='#0f6a9a';g.fillRect(0,0,380,260);g.fillStyle='#fff';g.font='900 42px Poppins';g.textAlign='center';g.fillText('MISSÃO',190,60);g.fillText('SORRISO',190,108);g.fillStyle='#ffd23d';g.fillRect(50,150,280,26);g.fillStyle='#7affc8';g.fillRect(50,196,180,26)})}));q.position.z=.03;TA.add(q)}
const TF_=new T.Group();TA.add(TF_);for(let i=0;i<34;i++){const a=i*2.4,r=.3*Math.sqrt(i/34);el(esM,Math.cos(a)*r*1.1,Math.sin(a)*r*.8,.06,.05+.045*h2(i,3),null,.05,TF_)}for(const[x,y]of[[.33,.2],[-.34,-.2],[.36,-.16]])el(esM,x,y,.05,.05,.05,.03,TF_);
/* salas */
const Hi=sala('hig',[0xff9fba,0xf6e6ee,0xf07a9c,0xffcfdc],0x7a2a4a),Cb=sala('cab',[0x5a86e8,0x7aa6f4,0xe6eeff,0x3f63c4],0x1a2a6a);jan(Cb,0,2.75,-3.95,.95,M(0xffc81f,.4));
{rb(M(0x19b48c,.4),1.24,1.62,.1,.08,.86,1.95,-1.6,Hi);const m=new T.Mesh(new T.PlaneGeometry(1.04,1.42),new T.MeshBasicMaterial({toneMapped:false,map:canv(260,360,g=>{const a=g.createLinearGradient(0,0,260,360);a.addColorStop(0,'#dff6ff');a.addColorStop(.5,'#a8dcf4');a.addColorStop(1,'#7ab8e0');g.fillStyle=a;g.fillRect(0,0,260,360);g.fillStyle='rgba(255,255,255,.6)';for(const x of[20,70]){g.beginPath();g.moveTo(x+90,0);g.lineTo(x+120,0);g.lineTo(x-60,360);g.lineTo(x-90,360);g.fill()}})}));m.position.set(.86,1.95,-1.54);Hi.add(m);for(const y of[.75,3.0])link(cy(met,Hi),V(.86,y+(y<1?.35:-.2),-1.65),V(.86,y,-4),.04)}
const SP_=new T.Group();Hi.add(SP_);SP_.position.set(.86,1.86,-1.5);{const ps=[];for(let i=0;i<=90;i++){const a=i*.21,r=.05+.0034*i;ps.push(V(Math.cos(a)*r,Math.sin(a)*r,.05+.05*(1-i/90)))}const q=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(ps),260,.062,10),pkM);q.castShadow=true;SP_.add(q);for(const[x,y,s]of[[-.34,.42,.08],[.36,.36,.06],[.38,-.4,.09],[-.3,-.44,.06]])el(pkM,x,y,.02,s,s,.05,SP_)}
/* banheiro de casa, com pia */
const Ca=mk('casa');{const tl=canv(512,512,g=>{g.fillStyle='#fff6d8';g.fillRect(0,0,512,512);for(let y=0;y<4;y++)for(let x=0;x<4;x++){g.fillStyle=(x+y)%2?'#ffd86a':'#ffe9a6';g.beginPath();g.roundRect(x*128+5,y*128+5,118,118,10);g.fill()}});tl.repeat.set(3,2.4);const w=new T.Mesh(new T.PlaneGeometry(9,7),new T.MeshStandardMaterial({map:tl,roughness:.4}));w.position.set(0,2.6,-1.9);w.receiveShadow=true;Ca.add(w);const f=new T.Mesh(new T.PlaneGeometry(9,8),M(0x4ab8c8,.5));f.rotation.x=-Math.PI/2;f.position.z=1.6;f.receiveShadow=true;Ca.add(f)}
const mkPia=(p,m,mt)=>{const g=new T.Group();p.add(g);const b=new T.Mesh(new T.SphereGeometry(.52,40,20,0,6.2832,1.5708,1.45),m);b.scale.set(1,.62,.8);b.position.y=1.06;g.add(b);const r=new T.Mesh(new T.TorusGeometry(.52,.06,12,48),m);r.rotation.x=Math.PI/2;r.scale.y=.8;r.position.y=1.06;g.add(r);const c=new T.Mesh(new T.CylinderGeometry(.13,.2,.85,24),m);c.position.y=.4;g.add(c);const a=(u,v)=>link(cy(mt,g),u,v,.045);a(V(0,1.08,-.42),V(0,1.42,-.42));a(V(0,1.42,-.42),V(0,1.44,-.1));a(V(0,1.44,-.1),V(0,1.36,-.08));return g};
const wm=M(0xffffff,.2,{side:2}),PI=mkPia(Ca,wm,met);PI.position.set(.55,0,.35);const gm_=new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.5,depthWrite:false,side:2}),PG=mkPia(S,gm_,gm_);PG.traverse(q=>q.castShadow=false);
const AG=cy(M(0x6ac8ff,.1,{transparent:true,opacity:.75}),Ca);{rb(M(0x2f8af0,.4),1.0,1.2,.08,.05,.55,2.45,-1.84,Ca);const m=new T.Mesh(new T.PlaneGeometry(.86,1.05),bas(0xcdeeff));m.position.set(.55,2.45,-1.79);Ca.add(m);rb(M(0xff6a8a,.9),.55,.9,.08,.04,-1.15,1.7,-1.82,Ca)}
/* bonecos */
const B1=boneco(0x2fb48a,0x3a2014,0xd8a07a),B2=boneco(0xe85a7a,0x1c1420,0x8a5a3c);
const TW=new T.Mesh(new T.PlaneGeometry(.62,.62,16,16),new T.MeshStandardMaterial({color:0xffffff,map:canv(128,128,g=>{for(let i=0;i<8;i++){g.fillStyle=i%2?'#fff':'#ffb81f';g.fillRect(0,i*16,128,16)}}),side:2,roughness:.95}));S.add(TW);
const HAT=new T.Mesh(new T.ConeGeometry(.1,.26,24),new T.MeshStandardMaterial({map:canv(64,64,g=>{for(let i=0;i<4;i++){g.fillStyle=i%2?'#ff3d8a':'#ffd23d';g.fillRect(0,i*16,64,16)}}),roughness:.6}));S.add(HAT);
const Fo=mk('fora');
const CFP={hig:[0x3a1430,0x7a2a4a,0,0,0xfff6ee,2.5,-2.0,5.5,6.5,0xfff0f6,0xb06a88,1.25,.4],cab:[0x0a1440,0x1a2a6a,0,0,0xfff6e8,2.5,-2,5.5,6.5,0xeef4ff,0x4a64b0,1.25,.4],casa:[0xffe9a6,0xfff6d8,0,0,0xfff4e0,2.7,-2.6,5.5,6,0xffffff,0xc8a860,1.15,.36],fora:[0x030212,0x0c0a34,2.2,.9,0xfff4e4,3.1,-3.5,4,5,0xb0c0ff,0x2a3a8a,.85,.28]};
const H1=[0,1.65,7.2,.02,1.3,0],H2=[.05,1.6,6.7,.05,1.3,0];
const DEF={
abre:{s:'hig',c:H1,d:H2,p:'escova',x:'shock'},
cobra:{s:'hig',c:[.05,1.6,6.6,.08,1.34,0],d:[.12,1.62,6.3,.14,1.38,0],p:'escova',x:'worry',N:[-.78,2.42,.2,.36]},
espelho:{s:'hig',c:[.2,1.7,7.0,.1,1.4,0],d:[.25,1.7,6.5,.14,1.42,0],p:'panic',x:'shock'},
pia:{s:'hig',c:[-.1,1.7,7.0,0,1.35,0],d:[.1,1.65,6.7,0,1.35,0],p:'shrug',x:'worry',N:[-.82,2.55,.2,.4]},
cospe:{s:'hig',c:[0,1.7,6.8,-.08,1.4,0],d:[-.1,1.7,6.4,-.12,1.42,0],p:'hips',x:'smug',N:[-.8,2.5,.1,.4]},
tablet:{s:'hig',c:[-.2,1.9,5.6,-.1,1.72,0],d:[-.05,1.85,4.7,-.02,1.7,0],N:[0,2.4,.2,.9]},
escolha:{s:'hig',c:[.05,1.7,6.6,0,1.4,0],d:[0,1.65,6.1,0,1.42,0],p:'escova2',x:'worry'},
depois:{s:'hig',c:[0,1.65,5.6,0,1.5,0],d:[0,1.65,5.3,0,1.5,0],p:'mostra',x:'smug'},
antes:{s:'hig',c:[-.2,1.9,5.3,0,1.72,0],d:[.05,1.85,4.9,0,1.72,0],N:[0,2.35,.2,.9]},
toalha:{s:'cab',c:[-.2,1.7,7.0,0,1.35,0],d:[.15,1.65,6.5,0,1.35,0],N:[0,3.0,-.8,.34]},
eca:{s:'cab',c:[.1,1.75,5.9,0,1.5,0],d:[0,1.75,5.4,0,1.55,0],p:'cheeks',x:'shock'},
casa:{s:'casa',c:[-.3,1.8,7.0,.02,1.3,0],d:[.1,1.75,6.4,.05,1.3,0],p:'escova2',x:'happy',N:[-.85,2.62,-.3,.38]},
viagem:{s:'fora',c:[-.3,1.9,8.0,0,1.5,0],d:[.3,1.7,7.2,0,1.5,0]},
mapa:{s:'cab',c:[.1,1.7,6.9,0,1.5,0],d:[0,1.7,6.4,0,1.5,0],p:'escova2',x:'happy'},
escovas:{s:'cab',c:[-.2,1.7,7.0,0,1.35,0],d:[.2,1.7,6.6,0,1.35,0],N:[0,1.35,-.2,.6]},
velha:{s:'cab',c:[.2,1.7,5.6,.1,1.45,0],d:[.1,1.7,5.0,.12,1.48,0],p:'mostra',x:'smug'},
foguete:{s:'hig',c:[-.1,1.65,7.4,0,1.4,0],d:[.05,1.65,7.0,.0,1.4,0],p:'solto',x:'shock',N:[-.02,2.62,-.5,.34]},
virei:{s:'hig',c:[.1,1.7,6.4,0,1.42,0],d:[0,1.65,5.6,0,1.45,0],p:'fall',x:'shock'},
lento:{s:'hig',c:[0,1.65,7.4,0,1.5,0],d:[.05,1.65,7.1,0,1.5,0],p:'solto',x:'flat',N:[-.82,1.95,.2,.36]},
cafe:{s:'cab',c:[.1,1.7,6.8,.05,1.4,0],d:[.2,1.7,6.3,.12,1.42,0],p:'pega',x:'worry'},
fim:{s:'hig',c:[.05,1.7,6.8,.02,1.4,0],d:[.1,1.65,6.2,.05,1.42,0],p:'mostra',x:'happy',N:[-.76,2.5,.1,.38]}};
const SH=L.map(l=>({k:l.k,...DEF[l.k]}));
const st=L.map((l,i)=>i?l.t-.12:0);st.push(D.frames/D.fps);
const TM=2.75; /* a pasta chega ao espelho */
/* caminho da pasta: da volta no braco, passa pela frente e vai ao espelho (sempre a direita do rosto) */
const PS=[[.62,2.02,.44],[.82,2.1,.5],[.86,2.28,.24],[.66,2.3,.0],[.52,2.12,.14],[.68,1.9,.5],[.98,1.72,.62],[1.02,1.4,.6],[.78,1.18,.66],[.74,.96,.5],[.98,.84,.3],[1.14,1.08,.0],[1.08,1.45,-.35],[.92,1.7,-.85],[.86,1.84,-1.38]].map(q=>V(...q));
const EX=+(Q.get('ex')||-1.15),EY=+(Q.get('ey')||.5);
window.draw=(f,cover)=>{const t=f/D.fps;let i=0;while(i<SH.length-1&&t>=st[i+1])i++;let s=SH[i],a=t-st[i],du=st[i+1]-st[i];
 if(CUR&&s.k=='toalha'){if(a<1.22){s={...DEF.tablet,k:'tablet'};du=1.22}else{a-=1.22;du-=1.22}}
 const u=cl(a/du),k=s.k,sc=s.s,env=(D.env[f]||0)*.6+(D.env[f+1]||0)*.4,e=u*(1.6-.6*u),is=(...l)=>l.includes(k);
 for(const n in sets)sets[n].visible=n==sc||(n=='bon'&&k=='toalha');const wz=L[i].w!='n',on=t>=L[i].t-.03&&t<L[i].t+L[i].d,talkZ=wz&&on,talkN=!wz&&on;
 for(const q of[...FL_,...FM,duck,EA,AT,PT,IS,CO,CP,TB,EV,EB_,...E8,FB,FH,...FX,GO,CF_,TA,PG,TW,HAT])q.visible=false;FOG.intensity=0;scf.visible=false;HG.visible=false;lamp.intensity=0;
 Z.visible=!!s.p;N.visible=!!s.N&&!cover;if(N.visible){N.position.set(...s.N.slice(0,3));N.scale.setScalar(s.N[3])}
 const fl=.05*Math.sin(t*1.7);Z.scale.setScalar(1);Z.position.set(0,.05+fl,0);Z.rotation.set(0,0,.04*Math.sin(t*1.3));
 let x=E_[s.x||'flat'],p=P[s.p||'idle'],shk=0,lk=[0,.05],esv=0,foam=0,pf=0,post=null;QX.visible=!is('foguete')||a<.0;SP_.visible=t>TM;SP_.scale.setScalar(ss(TM,TM+.35,t)*(.72+.5*ss(TM,st[3]+1.2,t)));TF_.visible=false;
 const tubo=(x_,y,z,rz,ry=0,ap=0)=>{TB.visible=true;TB.position.set(x_,y,z);TB.rotation.set(0,ry,rz);TB.scale.set(1.15,1.15,1.15*(1-.35*ap))};
 const pasta=(kk)=>cobra(PS,kk,.062,t);
 const cr=ss(0,1,cl((t+.15)/TM))*.35+.65*cl((t+.15)/TM);const kp=t<TM?mix(.42,1,cr):1;
 if(is('abre','cobra')){Z.position.set(-.12+.03*Math.sin(t*2),2.82+fl,0);Z.rotation.z=Math.PI+.1*Math.sin(t*2.2)+(k=='cobra'?.12*Math.sin(t*7)*Math.exp(-a*.6):0);Z.rotation.y=0;shk=.01;tubo(.5,1.99,.36,-1.25+.05*Math.sin(t*20),0,.5+.5*Math.sin(t*9));pasta(kp);esv=1;foam=1;lk=k=='abre'?[-.75,-.55]:[-.8,.0+.4*Math.sin(t*4)]}
 if(is('espelho','pia','cospe')){Z.position.x=k=='espelho'?-.45:k=='pia'?-.28:.27;tubo(.5,2.02+fl,.34,-1.25+.1*Math.sin(t*1.5));if(k!='cospe')pasta(1);else{TB.visible=false}lk=k=='espelho'?[.9,.2]:k=='pia'?[Math.sin(a*6)*.95,-.75]:[-.5,-.2];
  foam=1;if(k!='cospe'){EV.visible=true;EV.position.set(-1.08,1.35+.07*Math.sin(t*2),.4);EV.rotation.set(.3,.4,.5+.5*Math.sin(t*.9))}
  if(k=='espelho'){Z.rotation.y=.35;p=P.cheeks}}
 if(k=='pia'){const q=pop(a-.15),fo=1-ss(du*.62,du*.85,a);PG.visible=fo>.01;PG.position.set(-.28,.12,.95);PG.scale.setScalar(.82*q+.001);gm_.opacity=.8*fo;lk=[0,-.9];p=P.panic;TB.visible=CO.visible=CP.visible=true}
 const tab=(x_,y,z,rz,sj,fk)=>{TA.visible=true;TA.position.set(x_,y,z);TA.rotation.set(-.05,.1,rz);TA.scale.setScalar(sj);TF_.visible=fk>0;TF_.scale.set(fk,fk,1)};
 if(k=='cospe'){pf=a<.95?ss(.1,.8,a):0;const T0=1.0,v=cl((a-T0)/.36);Z.rotation.y=-.45;tab(-.66,1.72+.03*Math.sin(t*2),.35,.08,.78,ss(T0+.3,T0+.55,a));foam=1;
  post=()=>{const m=HD.localToWorld(V(0,-.24,.52)),g=TA.position.clone().add(V(0,0,.08));if(a>T0&&v<1){GO.visible=true;for(let j=0;j<120;j++){const w=cl(v*1.7-.7*h2(j,1));const q=m.clone().lerp(g,w).add(V((h2(j,2)-.5)*.3*w,(h2(j,3)-.5)*.34*w,.18*Math.sin(w*3.14)));sety(GO,j,q.x,q.y,q.z,(.03+.045*h2(j,4))*(w>0&&w<1?1:0),(.03+.045*h2(j,4))*(w>0&&w<1?1:0),(.03+.045*h2(j,4))*(w>0&&w<1?1:0))}GO.instanceMatrix.needsUpdate=true}};if(a>T0)x=E_.shock}
 if(k=='tablet'){tab(0,1.62,.35,.05*Math.sin(t*2),1.35,1);shk=.03*Math.exp(-a*4)}
 if(k=='antes'){tab(.0,1.55,.3,.05*Math.sin(t*2),1.15,1)}
 if(is('escolha')){foam=1;esv=a>1.0?1:0;if(!esv){p=P.cheeks;x=E_.worry}lk=a<1?[-.6,.3]:[0,.05]}
 if(k=='depois'){foam=1;CF_.visible=true}
 if(k=='toalha'){for(const[j,B]of[[0,B1],[1,B2]]){B.visible=true;const d=j?1:-1;B.position.set(d*.62,.75+.05*Math.sin(t*1.6+j*2),0);B.scale.setScalar(1.12);B.rotation.set(0,-d*.22,.06*Math.sin(t*1.1+j));const w=.05*Math.sin(t*2+j);const lg=[[[-.12,.25,0],[-.16,-.02,.12],[-.18,-.3,.02+w]],[[.12,.25,0],[.16,-.02,.12],[.18,-.3,.02-w]]];
   B.userData.set(j?[[[-.2,.75,0],[-.42,.65,.15],[-.5,.45+w,.3]],[[.2,.75,0],[.44,.72,.22],[.34,1.02+.02*Math.sin(t*16),.42]],...lg]:[[[-.2,.75,0],[-.42,.78,.2],[-.3,.98+.02*Math.sin(t*9),.42]],[[.2,.75,0],[.42,.78,.2],[.3,.98+.02*Math.sin(t*9),.42]],...lg]);B.updateMatrixWorld(true)}
  TW.visible=true;const g=TW.geometry.attributes.position;for(let j=0;j<g.count;j++){const X=g.getX(j),Y=g.getY(j);g.setZ(j,.05*Math.sin(X*9+t*3)+.04*Math.sin(Y*8+t*2.4))}g.needsUpdate=true;TW.geometry.computeVertexNormals();TW.position.copy(B1.localToWorld(V(0,.82,.5)));TW.rotation.set(-.1,.2,0);TW.scale.setScalar(1.05);
  FX.slice(0,4).forEach((q,j)=>{const v=ss(.5+j*.22,.8+j*.22,a);q.visible=v>0;q.position.copy(B1.localToWorld(V(-.12+j*.09,.86+.05*(j%2),.6)));q.scale.setScalar(v*.95)});
  const g0=du*.56,v=ss(g0,g0+.55,a),q=FX[4];q.visible=v<1;q.position.copy(B2.localToWorld(V(0,1.03,mix(.56,.24,v))));q.scale.setScalar(1.05*(1-.8*v));EV.visible=true;EV.position.copy(B2.localToWorld(V(.36,.99,.46)));EV.rotation.set(0,0,1.42);EV.scale.setScalar(.8)}else{EV.scale.setScalar(1);B1.visible=B2.visible=false}
 if(k=='eca'){foam=1;FB.visible=true;FB.position.set(.63+.04*Math.sin(t*2),2.05+.05*Math.cos(t*2),.1);FB.scale.setScalar(.62+.05*Math.sin(t*9));lk=[.8,.4]}
 if(sc=='casa'){Z.position.set(-.42,0,0);Z.rotation.set(0,.42,0);duck.visible=true;duck.position.set(1.02,1.12,.42);duck.rotation.set(0,-2.4,0);duck.scale.setScalar(.62);link(AG,V(.55,.78,.27),V(.55,1.36,.27),.035*(1+.1*Math.sin(t*30)));AG.visible=true;const T0=du*(CUR?.3:.55);foam=a<T0+.5?1:0;QX.visible=!!foam;pf=ss(T0-.7,T0-.1,a)*(a<T0?1:0);
  post=()=>{const m=HD.localToWorld(V(0,-.24,.52));GO.visible=a>T0;for(let j=0;j<120;j++){const w=(a-T0-.5*h2(j,1))/.42,on_=w>0&&w<1&&j<70,r=(.025+.04*h2(j,4))*(on_?1:0);sety(GO,j,mix(m.x,.55,w)+(h2(j,2)-.5)*.1,mix(m.y,.9,w*w),mix(m.z,.42,w)+(h2(j,3)-.5)*.1,r,r,r)}GO.instanceMatrix.needsUpdate=true;if(a>T0+.1){FX[0].visible=true;FX[0].position.set(.52,.95,.4);FX[0].scale.setScalar(1.9*ss(T0+.3,T0+.9,a))}};if(a<T0-.8)esv=1;else{p=P.hips;Z.rotation.x=.16*ss(T0-.8,T0,a)*(1-ss(T0+.5,T0+.9,a))}lk=a<T0+.6?[.5,-.7]:[.1,.05]}
 if(k=='viagem'){terra(0,-7.6,-9,8.2,.5*u+EY,EX);IS.visible=true;IS.position.set(mix(-.45,.42,u),1.75+.25*Math.sin(u*3.14),0);IS.rotation.set(.5,-.35+.2*u,-.12+.24*u);IS.scale.setScalar(.56)}else IS.scale.setScalar(1);
 if(k=='mapa'){foam=1;esv=1;pf=.0;Z.position.y=-.25+fl;lk=[.3*Math.sin(t*3),.7]}
 if(k=='escovas'){E8.forEach((q,j)=>{const v=pop(a-du*.42-j*.16);const an=-1.25+2.5*j/7;q.visible=v>0;q.position.set(Math.sin(an)*.82,1.18+Math.cos(an)*.74+.03*Math.sin(t*2+j),.1);q.rotation.set(0,0,-an*.9);q.scale.setScalar(.72*v+.001)})}
 if(k=='velha'){lk=[.6,.0]}
 const arma=(aa,x0)=>{};
 if(is('foguete','virei','lento')){const T0=k=='foguete'?du*.5:0,q=k=='foguete'?Math.max(0,a-T0):9;const dr=k=='foguete'?.55*(1-Math.exp(-q*1.1)):.0;Z.rotation.y=k=='virei'?0:-.95;Z.position.x=k=='foguete'?+.12+dr:k=='lento'?.12+.16*u:0;Z.rotation.z=k=='foguete'?-.22*ss(0,1.5,q):k=='virei'?.25*Math.sin(t*2.4):-.2;
  if(k=='foguete'){pf=a<T0?ss(T0-1.0,T0-.15,a):0;foam=1;QX.visible=true;p=P.hips;if(a<T0)x=E_.smug;else p=P.idle;lk=[-.3,.1];post=()=>{const m=V(-.22,1.5,.5);GO.visible=q>0&&a>T0;for(let j=0;j<120;j++){const w=q*(.28+.42*h2(j,1)),r=(.035+.06*h2(j,4));sety(GO,j,m.x-w*.8,m.y+(h2(j,2)-.5)*.9*Math.min(1,w),m.z+(h2(j,3)-.5)*.4*Math.min(1,w),r,r,r)}GO.instanceMatrix.needsUpdate=true}}
  if(k=='virei'){foam=1;shk=.012;PT.visible=true;for(let j=0;j<64;j++){const w=(h2(j,1)+t*1.1)%1;sety(PT,j,mix(-2.6,2.6,h2(j,3)),mix(4.2,-1,w),-2.2-1.2*h2(j,4),.012,.16,.012);PT.setColorAt(j,new T.Color(0xffffff))}PT.instanceMatrix.needsUpdate=true;PT.instanceColor.needsUpdate=true}
  if(k=='lento'){foam=1;p=P.hips;Z.position.y=-.2+fl;lk=[-.2,.5]}}
 if(k=='cafe'){foam=1;Z.position.x=-.5;Z.rotation.z=-.16;CF_.visible=true;CF_.scale.setScalar(.75);CF_.position.set(.86,1.8+.05*Math.sin(t*1.8),.3);CF_.rotation.set(0,-.25,.12*Math.sin(t*1.4));p=p.map((q,j)=>j==3?[q[0]+.05*Math.sin(t*13),q[1]+.04*Math.sin(t*11),q[2]]:q);lk=[.8,.3]}
 const f0=k=='fim'?Math.max(0,du-1.7):0;
 if(k=='fim'){foam=1;Z.position.x=-.2;tab(-.76,1.95,-.35,.06,.6,1);lk=a<f0*.9?[.8,.1]:[0,.05];x=a<f0*.9?E_.worry:E_.happy;if(a<f0*.9)p=P.cheeks;TW.visible=true;TW.position.set(1.0,1.0+.05*Math.sin(t*2),.4);TW.rotation.set(0,-.3,.3+.2*Math.sin(t*1.3));TW.scale.setScalar(.8)}
 const cp=s.c.map((v,j)=>mix(v,s.d[j],e)),po=V(cp[0],cp[1],cp[2]),lo=V(cp[3],cp[4],cp[5]);if(cover){po.set(.05,1.95,7.0);lo.set(.05,1.72,0)}po.sub(lo).multiplyScalar(1.08).add(lo);if(!is('cobra','virei'))po.lerp(lo,.1*Math.exp(-a*7)*(i?1:0));
 po.x+=Math.sin(t*61)*shk+Math.sin(t*.9)*.03;po.y+=Math.cos(t*53)*shk+Math.sin(t*.7)*.02;cam.position.copy(po);cam.up.set(sc=='casa'?0:Math.sin(t*.8)*.035,1,0);cam.lookAt(lo);cam.updateMatrixWorld();sky.position.copy(cam.position);
 const c=CFP[sc];U.a.value.set(c[0]);U.b.value.set(c[1]);U.s.value=c[2];U.n.value=c[3];U.t.value=t;U.be.value=0;key.color.set(c[4]);key.intensity=c[5];key.position.set(c[6],c[7],c[8]);key.target.position.set(0,1,0);hemi.color.set(c[9]);hemi.groundColor.set(c[10]);hemi.intensity=c[11];S.environmentIntensity=c[12];S.fog=null;rim.color.set(0xa8c0ff);rim.intensity=1.3;nl.distance=3;
 if(!foam)QX.visible=false;else QX.visible=true;
 const en=ss(0,.16,a);p=p.map((q,j)=>Array.isArray(q)?q.map((v,m)=>mix(P.idle[j][m],v,i==0||s.p=='escova'||s.p=='escova2'?1:.35+.65*en)):q);
 if(esv){const w=.045*Math.sin(t*22);p=p.map((q,j)=>j==3?[q[0]+w,q[1],q[2]]:j==2?[q[0]+w*.4,q[1],q[2]]:q)}arms(p,t,shk>.03);
 if(Z.visible){const b_=Math.sin(t*2.4)*.012;body.scale.set(1-b_*.5,1+b_,1);HD.position.y=1.72+b_*1.5+(talkZ?env*.03:0);
  const uy=is('abre','cobra')?.0:lk[0]*.42;HD.rotation.set(-lk[1]*.2+(talkZ?Math.sin(t*6)*.025:0),uy+Math.sin(t*1.1)*.03,Math.sin(t*1.7)*.03);
  LG.forEach(l=>{const g=sc!='casa',b=g?.13*Math.sin(t*2.1+l.s):0;l.b.position.set(l.s*(g?.25:.21),.09,.07+b);l.b.rotation.x=g?.35:0;link(l.a,V(l.s*.18,.56,0),V(l.b.position.x,l.b.position.y+.06,l.b.position.z-.03),.145)});
  const bl=(t*.37+.13)%1<.045||(t*.61+.4)%1<.03?.1:1;eyes.forEach(([g,q])=>{g.scale.y=x.e*(i==0&&a<.3?1:bl);g.scale.x=mix(1,x.e,.5);q.position.set(lk[0]*.045,cl(lk[1],-1,1)*.045,0)});brows.forEach((q,j)=>{const m=j?1:-1;q.position.y=.215+x.b+(talkZ?env*.012:0);q.rotation.z=Math.PI/2+m*x.r});
  const pk=pf>.02;mouth(pk?.06:x.w*(talkZ?1-env*.18:1),pk?0:x.s,pk?.02:talkZ?.012+env*.12:x==E_.shock?.07:x==E_.happy?.05:0);cheek.forEach(q=>{q.visible=pk;q.scale.set(.16*(.7+.5*pf),.14*(.7+.5*pf),.14*(.7+.4*pf))})}
 Z.updateMatrixWorld(true);
 if(Z.visible&&(esv||is('depois','fim')&&p!=P.cheeks)){const h=V(...p[3]);if(esv){const hw=Z.localToWorld(h.clone().add(V(0,.03,.06))),to_=Z.localToWorld(V(-.34+.045*Math.sin(t*22),1.425,.62));EV.visible=true;EV.position.copy(hw);const d=to_.clone().sub(hw).normalize();EV.quaternion.setFromUnitVectors(UP,d);const z_=V(0,0,1).applyQuaternion(EV.quaternion),want=Z.localToWorld(V(0,0,-1)).sub(Z.localToWorld(V(0,0,0)));const an=Math.atan2(d.dot(z_.clone().cross(want)),z_.dot(want));EV.rotateY(an);
   if(is('abre','cobra')){FB.visible=FH.visible=true;const g=.6+.22*ss(0,5,t);FB.position.copy(Z.localToWorld(h.clone().add(V(.02,.16,.12))));FB.scale.setScalar(g);FH.position.copy(Z.localToWorld(h.clone().add(V(.15,-.06,.08))));FH.scale.setScalar(g)}}
  else{EV.visible=true;EV.position.copy(Z.localToWorld(h.clone().add(V(0,.05,.1))));EV.rotation.set(0,-.3,-.2+.1*Math.sin(t*3));if(k=='depois'){CF_.position.set(-.66,1.9+.05*Math.sin(t*2),.1);CF_.scale.setScalar(.72);CF_.rotation.set(0,.3,.15*Math.sin(t*1.5))}}}
 if(k=='velha'){EB_.visible=HAT.visible=true;const h=Z.localToWorld(V(...p[3]).add(V(0,.05,.1)));EB_.position.copy(h);EB_.rotation.set(0,-.35,-.12+.08*Math.sin(t*4));EB_.updateMatrixWorld(true);EB_.scale.setScalar(1.15);HAT.position.copy(EB_.localToWorld(V(0,.7,0)));HAT.quaternion.copy(EB_.quaternion)}
 if(post)post();
 if(N.visible){nl.intensity=.4;N.position.y+=Math.sin(t*2.3)*.04;N.lookAt(mix(N.position.x,cam.position.x,.8),cam.position.y,cam.position.z);N.rotation.z+=Math.sin(t*1.9)*.07;cyan.color.set(k=='tablet'?0xff6a5a:0x4df3ff);nb.forEach((q,j)=>{const v=talkN?.02+env*.075*(.5+.5*Math.sin(t*31+j*1.7)):.012;q.scale.set(.02,v,.012)});const q=(t*.43)%1<.04?.15:1;ne.forEach(m=>m.scale.y=.045*q)}else nl.intensity=0;nl.position.set(0,0,.5);
 R.render(S,cam);o.drawImage(R.domElement,0,0,W,H);
 const vg=o.createRadialGradient(W/2,H*.45,H*.3,W/2,H*.5,H*.72);vg.addColorStop(0,'rgba(5,3,25,0)');vg.addColorStop(1,'rgba(5,3,25,.25)');o.fillStyle=vg;o.fillRect(0,0,W,H);
 if(cover){txt(cover[0],W/2,290,`900 ${cover[2]||140}px Poppins`,'#fff',30);txt(cover[1],W/2,460,`900 ${cover[3]||150}px Poppins`,'#ffd23d',32);return}
 if(t<3.4)qbox(t,t<.3?mix(.92,1,ss(0,.3,t)):1-ss(3.2,3.4,t)*.999);
 const sub=(s,y=400)=>txt(s,W/2,y,'800 50px Poppins','#fff',14),A_='#e0701a',B_='#2a5ad8';
 if(k=='pia')pill('SEM PIA!',270,pop(a-.75),'#ff3d5a',92);
 if(k=='escolha'){opc('ANTES','DEPOIS',pop(a-1.15),-1,A_,B_);if(a>1.3)sub('DO CAFÉ?')}
 if(k=='depois'){opc('ANTES','DEPOIS',1,1,A_,B_);sub('DO CAFÉ?')}if(k=='antes'){opc('ANTES','DEPOIS',1,0,A_,B_);sub('DO CAFÉ?')}
 if(k=='toalha'){const g=(s,X,kk,c)=>{if(kk<=0)return;o.save();o.translate(X-W/2,0);pill(s,310,kk,c,56);o.restore()};g('TOALHA',290,pop(a-.9),'#e0701a');g('ENGOLE',790,pop(a-du*.6),'#c8325a')}
 if(k=='casa')pill('EM CASA, CUSPA NA PIA!',250,pop(a-(CUR?.2:du*.45)),'#1f9a5a',60);
 if(k=='viagem'){const v=ss(du*.18,du*.92,a);big(`${Math.round(930*v)} km`,330,pop(a-du*.12),'#ffd23d',170);const m=Math.round(120*v);txt(`${m/60|0}:${String(m%60).padStart(2,'0')} ESCOVANDO`,W/2,425,'800 54px Poppins','#fff',14)}
 if(k=='mapa'){const v=ss(.3,du*.85,a);o.save();o.lineCap='round';const X=q=>mix(200,880,q),Y=q=>400-130*Math.sin(q*3.1416);for(const[c,w,m]of[['#0a0722',30,1],['#ffffff',10,1],['#ffd23d',16,v]]){o.strokeStyle=c;o.lineWidth=w;o.beginPath();for(let j=0;j<=40;j++)o[j?'lineTo':'moveTo'](X(j/40*m),Y(j/40*m));o.stroke()}for(const q of[0,1]){o.fillStyle=q?'#1f9a5a':'#ff3d5a';o.strokeStyle='#0a0722';o.lineWidth=10;o.beginPath();o.arc(X(q),Y(q),30,0,7);o.fill();o.stroke()}o.fillStyle='#ffd23d';o.strokeStyle='#0a0722';o.beginPath();o.arc(X(v),Y(v),24,0,7);o.fill();o.stroke();o.restore();txt('SÃO PAULO',245,490,'900 52px Poppins','#fff',14);txt('BRASÍLIA',845,490,'900 52px Poppins','#fff',14);txt('uns 900 km',W/2,210,'900 64px Poppins','#ffd23d',16)}
 if(k=='escovas'){if(a<du*.4){big('21 dias',330,pop(a-.75),'#ffd23d',160);if(a>.9)sub('CADA ESCOVA',420)}else{const n=Math.min(8,Math.max(0,1+Math.floor((a-du*.42)/.16)));big(`${n}`,350,1,'#ffd23d',230);sub('EM 6 MESES',440)}}
 const seta=(X,d,c,s,k0)=>{if(k0<=0)return;o.save();o.translate(X,300);o.scale(d*k0,k0);o.fillStyle=c;o.strokeStyle='#0a0722';o.lineWidth=12;o.lineJoin='round';o.beginPath();[[-130,-34],[40,-34],[40,-80],[150,0],[40,80],[40,34],[-130,34]].forEach((q,j)=>o[j?'lineTo':'moveTo'](...q));o.closePath();o.stroke();o.fill();o.restore();o.save();o.translate(X,440);o.scale(k0,k0);txt(s,0,0,'900 60px Poppins','#fff',16);o.restore()};
 if(k=='foguete'){const T0=du*.5;seta(280,-1,'#2f9af0','ESPUMA',pop(a-T0-.25));seta(800,1,'#ff7a2a','VOCÊ',pop(a-T0-1.2))}
 if(k=='lento'&&!CUR){const v=ss(du*.4,du*.97,a),X0=170,X1=910;pill('EM TEORIA',190,pop(a-du*.32),'#8a3ad0',50);o.save();o.fillStyle='#ffd23d';o.strokeStyle='#0a0722';o.lineWidth=12;o.beginPath();o.roundRect(X0-30,330,X1-X0+60,110,18);o.stroke();o.fill();o.fillStyle='#0a0722';o.font='800 36px Poppins';o.textAlign='center';for(let j=0;j<=15;j++){const x_=mix(X0,X1,j/15);o.fillRect(x_-3,330,6,j%5?30:50);if(j%5==0)o.fillText(j+(j==15?' cm':''),x_-(j==15?18:0),420)}o.fillStyle='#ff3d5a';o.lineWidth=8;const x_=mix(X0,X1,v);o.beginPath();o.moveTo(x_-30,280);o.lineTo(x_+30,280);o.lineTo(x_,330);o.closePath();o.stroke();o.fill();o.restore();txt(`${Math.round(10*v)} min`,W/2,520,'900 76px Poppins','#fff',18)}
 if(k=='lento'&&CUR)pill('EM TEORIA: BEM LENTO!',270,pop(a-.1),'#8a3ad0',60);
 if(k=='fim'){if(a>.35&&a<f0-.1&&!CUR)pill('SEGUE O ZÉ',270,pop(a-.4)*(1+.03*Math.sin(t*7)),'#ff3d5a',78);if(a>=f0){opc('ANTES','DEPOIS',pop(a-f0),1,A_,B_);if(a>f0+.15)sub('DO CAFÉ?')}}
 captions(i,t)};
window.shots=st;draw(0);window.ready=true;
