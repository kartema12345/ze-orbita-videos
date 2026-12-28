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
function qbox(a,k){o.save();o.translate(W/2,205);o.scale(k,k);o.shadowColor='rgba(5,3,25,.45)';o.shadowBlur=26;o.shadowOffsetY=8;o.fillStyle='#fff';o.beginPath();o.roundRect(-405,-84,810,206,42);o.fill();o.shadowColor='transparent';o.fillStyle='#ff3d5a';o.beginPath();o.roundRect(-215,-122,430,72,36);o.fill();o.textAlign='center';o.fillStyle='#fff';o.font='800 38px Poppins';o.fillText('PERGUNTA DO DIA',0,-72);o.fillStyle='#1c1440';o.font='900 52px Poppins';o.fillText('E se você abrisse um',0,22,750);o.fillText('refrigerante no espaço?',0,90,750);o.restore()}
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
/* V34: e se voce abrisse um refrigerante no espaco */
Object.assign(P,{luva:[[-.62,.86,.25],[-.52,1.06,.56],[.68,.84,.25],[.62,.98,.6],0,0],ambas:[[-.62,.8,.3],[-.24,.86,.68],[.62,.8,.3],[.24,.86,.68],0,0],solto:[[-.72,1.05,.05],[-.98,1.28,.2],[.72,1.05,.05],[.98,1.28,.2],0,0],parede:[[-.6,1.05,.35],[-.22,1.2,.72],[.6,1.05,.35],[.22,1.2,.72],0,0],arr:[[-.62,.84,.22],[-.3,.78,.5],[.62,.95,.3],[.95,1.2,.42],0,0]});
{const c=cy(skin,body);c.scale.set(.16,.2,.16);c.position.y=1.27}
/* guardanapo xadrez no pescoco */
{const g=new T.Shape();g.moveTo(-.27,.0);g.quadraticCurveTo(0,.07,.27,0);g.lineTo(.0,-.3);g.closePath();const q=new T.Mesh(new T.ShapeGeometry(g,12),new T.MeshStandardMaterial({side:2,roughness:.9,map:canv(128,128,c=>{c.fillStyle='#fff';c.fillRect(0,0,128,128);c.fillStyle='rgba(40,150,220,.55)';for(let i=0;i<4;i++){c.fillRect(i*32,0,16,128);c.fillRect(0,i*32,128,16)}})}));q.material.map.repeat.set(2.6,2.6);q.position.set(0,1.17,.375);q.rotation.x=-.2;q.castShadow=true;body.add(q)}
/* refrigerante que flutua: marrom, borda ambar e bolhinhas presas na superficie */
const refM=(cb=4.2)=>new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:{value:0},amp:{value:.05},sd:{value:0},cb:{value:cb},al:{value:1}},vertexShader:`varying vec3 n,v,o;uniform float t,amp,sd;void main(){vec3 p=position,m=normal;o=position;float q=sd;
#ifdef USE_INSTANCING
q+=instanceMatrix[3][0]*7.;
#endif
float a=p.x*3.+t*2.6+q,b=p.y*3.7-t*2.1+q*2.,d=p.z*3.3+t*3.1;p*=1.+amp*(sin(a)+sin(b)+sin(d))*.6;m-=amp*1.3*vec3(cos(a),cos(b),cos(d));
#ifdef USE_INSTANCING
p=(instanceMatrix*vec4(p,1.)).xyz;
#endif
vec4 w=modelViewMatrix*vec4(p,1.);n=normalize(normalMatrix*m);v=normalize(-w.xyz);gl_Position=projectionMatrix*w;}`,fragmentShader:`varying vec3 n,v,o;uniform float al,cb,t;float h(vec3 q){return fract(sin(dot(q,vec3(127.1,311.7,74.7)))*43758.5);}
void main(){vec3 q=normalize(n);float f=pow(1.-clamp(dot(q,v),0.,1.),1.8);float s=pow(max(dot(q,normalize(vec3(-.5,.75,.6))),0.),60.)*1.2+pow(max(dot(q,normalize(vec3(.55,-.6,.6))),0.),12.)*.18;
vec3 k=mix(vec3(.13,.030,.006),vec3(.62,.24,.05),f);float bb=0.;
for(int e=0;e<2;e++){float sc=cb*(e==0?1.:1.9);vec3 g=o*sc+float(e)*7.3,i=floor(g);vec3 c=i+.5+(vec3(h(i),h(i+3.1),h(i+5.7))-.5)*.4;float r=.16+.24*h(i+9.);if(h(i+1.7)>.42){float d=length(g-c)/r;bb+=smoothstep(1.,.82,d)*(.18+.75*smoothstep(.45,.95,d));}}
k+=vec3(.95,.70,.42)*min(bb,1.)*.62+s;gl_FragColor=vec4(k,min(1.,.66+f*.34+s+bb*.2)*al);
#include <colorspace_fragment>
}`});
const BSG=new T.SphereGeometry(1,64,48),RM=[];const refri=(p,cb)=>{const m=refM(cb),q=new T.Mesh(BSG,m);q.renderOrder=6;p.add(q);RM.push(m);return q};
const BL=refri(Z,3.6),BS=refri(S,3.6),GO=new T.InstancedMesh(new T.SphereGeometry(1,20,14),refM(2.2),90);BS.material.uniforms.sd.value=3;GO.frustumCulled=false;GO.renderOrder=5;S.add(GO);RM.push(GO.material);
const liq=new T.MeshStandardMaterial({color:0x5a230a,roughness:.12,transparent:true,opacity:.96});
const JA=new T.Mesh(new T.BufferGeometry(),liq);JA.castShadow=true;JA.frustumCulled=false;Z.add(JA);
/* latinha propria */
const lata=(p,c1,c2,t_)=>{const g=new T.Group();p.add(g);const q=new T.Mesh(new T.CylinderGeometry(.15,.15,.42,36,1,true),new T.MeshStandardMaterial({roughness:.3,metalness:.25,map:canv(512,256,g=>{g.fillStyle=c1;g.fillRect(0,0,512,256);g.fillStyle=c2;for(let i=0;i<26;i++){g.globalAlpha=.55;g.beginPath();g.arc(h2(i,1)*512,h2(i,2)*256,5+11*h2(i,3),0,7);g.fill()}g.globalAlpha=1;g.fillStyle='#fff';g.font='900 74px Poppins';g.textAlign='center';g.fillText(t_,128,150);g.fillText(t_,384,150)})}));q.castShadow=true;g.add(q);for(const s of[-1,1]){const e=new T.Mesh(new T.CylinderGeometry(s>0?.115:.15,s>0?.15:.115,.05,36),met);e.position.y=s*.232;e.castShadow=true;g.add(e)}const h=new T.Mesh(new T.CircleGeometry(.05,20),bas(0x1a0a06));h.rotation.x=-Math.PI/2;h.scale.y=1.3;h.position.set(0,.259,.04);g.add(h);q.rotation.y=-Math.PI*.5+Math.PI;return g};
const CN=lata(S,'#7a34d8','#ffd23d','REFRI'),L1=lata(S,'#e8ecf6','#2a9ad8','A'),L2=lata(S,'#2f3a7a','#ff8ab8','B');for(const l of[L1,L2]){const c=new T.Mesh(new T.CylinderGeometry(.05,.1,.16,24),dk);c.position.y=.32;l.add(c);link(cy(redM,l),V(0,.4,0),V(.13,.4,0),.03)}
const CB_=[0,1,2].map(()=>{const g=new T.Group();S.add(g);const q=new T.Mesh(new T.CylinderGeometry(.15,.15,.46,36),new T.MeshStandardMaterial({color:0xffffff,transparent:true,opacity:.5,roughness:.1,depthWrite:false}));q.renderOrder=7;g.add(q);for(const s of[-1,1]){const t=new T.Mesh(new T.TorusGeometry(.15,.022,10,40),M(0x7a34d8,.4));t.rotation.x=Math.PI/2;t.position.y=s*.23;g.add(t)}return g});
/* canudo, espuma, bolinhas claras */
const CA=cy(new T.MeshStandardMaterial({map:canv(32,128,g=>{for(let i=0;i<8;i++){g.fillStyle=i%2?'#fff':'#ff3d6a';g.fillRect(0,i*16,32,16)}}),roughness:.5}),Z);
const esM=M(0xffe6bf,.6,{emissive:0x7a5a30,emissiveIntensity:.22}),espu=(p,n,R_,r,sy=1)=>{const g=new T.Group();p.add(g);for(let i=0;i<n;i++){const a=i*2.4,q=R_*Math.sqrt(i/n);el(esM,Math.cos(a)*q,(.04+.05*h2(i,4))*sy,Math.sin(a)*q,r*(.7+.6*h2(i,1)),null,null,g)}return g};
const EF=espu(S,46,.27,.075),EG=new T.Group();S.add(EG);for(let i=0;i<60;i++){const y=1-1.15*(i+.5)/60,a=i*2.4,q=Math.sqrt(Math.max(0,1-y*y));el(esM,Math.cos(a)*q*.44,y*.44,Math.sin(a)*q*.44,.06+.05*h2(i,2),null,null,EG)}
const bub=new T.InstancedMesh(new T.SphereGeometry(1,16,12),new T.MeshStandardMaterial({color:0xfff2dc,roughness:.15,emissive:0xc89a60,emissiveIntensity:.45}),80);bub.frustumCulled=false;bub.renderOrder=8;S.add(bub);
/* copa amarela da nave */
const Co=sala('copa',[0xffd45a,0xfff1c4,0xffc23a,0xffe58e],0x9a6a1a);jan(Co,-1.15,3.15,-3.95,.62,M(0x2aa0c8,.4));
{rb(whi,1.5,1.05,.4,.06,.95,2.75,-3.85,Co);for(const[x,t,c]of[[.6,'SOPA','#1f9a8a'],[1.3,'DOCE','#e0508a']]){rb(M(0xfff8e4,.5),.64,.86,.05,.04,x,2.75,-3.64,Co);plate(t,c,.5,Co,x,2.85,-3.6,300,120,84);rb(met,.2,.04,.05,.015,x,2.48,-3.58,Co)}
 rb(M(0x2aa0c8,.4),1.0,.72,.45,.07,.95,1.72,-3.8,Co);rb(dk,.62,.46,.04,.03,.83,1.74,-3.56,Co);for(let i=0;i<3;i++)el(M([0xff4a6a,0xffd23d,0x3ad07a][i],.3,{emissive:[0xff4a6a,0xffd23d,0x3ad07a][i],emissiveIntensity:.6}),1.32,1.92-i*.18,-3.55,.05,.05,.03,Co);
 for(let i=0;i<3;i++){rb(M([0xff7a3a,0x3ac08a,0xe0508a][i],.6),.36,.46,.09,.05,-1.5+i*.44,1.75,-3.92,Co);rb(whi,.24,.13,.02,.02,-1.5+i*.44,1.8,-3.86,Co)}
 rb(M(0x2aa0c8,.5),1.35,.09,.8,.04,0,-.12,.08,Co);for(const s of[-1,1]){const t=new T.Mesh(new T.TorusGeometry(.17,.03,10,30,Math.PI),M(0xff5a3a,.5));t.position.set(s*.22,-.08,.16);t.scale.y=1.25;Co.add(t)}}
const PL=rb(M(0x4a8af0,.8),.22,2.7,1.9,.09,-1.12,1.3,0,Co),PR=rb(M(0xff7a4a,.8),.22,2.7,1.9,.09,1.12,1.3,0,Co);for(const q of[PL,PR])for(let i=0;i<3;i++)el(dk,(q==PL?1:-1)*.11,-.8+i*.8,.5,.015,.05,.05,q);
/* cena de comparacao: mesa, copo, barrigas */
const Do=mk('dois');{const f=new T.Mesh(new T.CircleGeometry(14,50),M(0xffffff,.9));f.rotation.x=-Math.PI/2;f.receiveShadow=true;Do.add(f);Do.userData.f=f}
const ME=new T.Group();Do.add(ME);{const m=M(0xc07a3a,.7);const t=new T.Mesh(new T.CylinderGeometry(.46,.46,.07,48),m);t.position.y=.78;t.castShadow=t.receiveShadow=true;ME.add(t);link(cy(m,ME),V(0,0,0),V(0,.76,0),.06);const b=new T.Mesh(new T.CylinderGeometry(.24,.28,.06,40),m);b.position.y=.03;ME.add(b)}
const CPO=new T.Group();ME.add(CPO);{const q=new T.Mesh(new T.CylinderGeometry(.34,.27,.92,44,1,true),new T.MeshStandardMaterial({color:0xe8f8ff,transparent:true,opacity:.3,side:2,roughness:.08,depthWrite:false}));q.position.y=1.28;q.renderOrder=9;CPO.add(q);const r=new T.Mesh(new T.TorusGeometry(.34,.016,10,50),whi);r.rotation.x=Math.PI/2;r.position.y=1.74;CPO.add(r);const l=new T.Mesh(new T.CylinderGeometry(.305,.265,.7,44),liq);l.position.y=1.18;l.castShadow=true;CPO.add(l)}
const BG_=[-1,1].map(s=>{const g=new T.Group();Do.add(g);g.position.set(s*.55,1.42,0);const m=new T.MeshStandardMaterial({color:0xffb09a,transparent:true,opacity:.3,roughness:.2,depthWrite:false,side:2});const q=new T.Mesh(BSG,m);q.scale.setScalar(.47);q.renderOrder=9;g.add(q);const t=new T.Mesh(new T.TorusGeometry(.47,.045,14,60),M(0xff7a6a,.5));g.add(t);link(cy(M(0xff7a6a,.5),g),V(.0,.47,0),V(.04,.8,0),.085);return g});
{const h=new T.Mesh(new T.SphereGeometry(.43,48,24,0,6.2832,Math.PI*.54,Math.PI*.46),liq);BG_[0].add(h);const d=new T.Mesh(new T.CircleGeometry(.427,48),M(0x9a4a1a,.15));d.rotation.x=-Math.PI/2;d.position.y=-.054;BG_[0].add(d)}
const BB=refri(BG_[1],2.6);BB.scale.setScalar(.43);
/* onibus espacial de 1985 e modulo do truque */
const R8=sala('r85',[0xb8c4dc,0xdfe6f2,0x8fa2c8,0xf2d8b0],0x3a4468),Cb=sala('cab',[0x4ac08a,0xd8f6e2,0x2f9a70,0x8ae0b4],0x145038);jan(R8,.95,3.0,-3.95,.7,M(0xe8602a,.4));{rb(dk,1.2,1.0,.3,.06,-.95,2.8,-3.9,R8);for(let i=0;i<24;i++)rb(M([0xff5a3a,0xffd23d,0x9ae05a,0x5ac8ff][i%4],.3,{emissive:[0xff5a3a,0xffd23d,0x9ae05a,0x5ac8ff][i%4],emissiveIntensity:.6}),.11,.11,.05,.02,-1.4+(i%6)*.18,3.1-(i/6|0)*.2,-3.72,R8)}
const PC=rb(M(0xffb81f,.8),.24,3.0,1.8,.09,-1.1,1.5,0,Cb);
const B1=boneco(0xe8602a,0x3a2014,0xd8a07a),B2=boneco(0x2a6ad0,0x1c1420,0x8a5a3c);
const solta=(n,t,k=1)=>{GO.visible=true;for(let j=0;j<90;j++){const s=j%2?1:-1,x=s*(.8+.75*h2(j,1))+.05*Math.sin(t*.7+j),y=.45+2.35*h2(j,2)+.06*Math.sin(t*.9+j*2),z=-1.9+2.1*h2(j,3),r=j<n?(.035+.075*h2(j,4)**1.6)*k:0;sety(GO,j,x,y,z,r,r,r)}GO.instanceMatrix.needsUpdate=true};
const CFP={copa:[0xffe08a,0xfff3cf,0,0,0xfff6e4,2.4,-2.2,5.5,6.5,0xfffaf0,0xc89a40,1.15,.4],dois:[0x2ac0c8,0xc8fff4,0,0,0xfff4e4,2.7,-3,6,5,0xf4ffff,0x4a9a98,1.15,.4],r85:[0x2a3458,0x4a5a88,0,0,0xfff2dc,2.4,-2.2,5.5,6.5,0xf4f6ff,0x6a78a8,1.15,.4],cab:[0x145038,0x2f9a70,0,0,0xfff6e8,2.4,-2.2,5.5,6.5,0xf0fff6,0x4a9a78,1.15,.4]};
const FC={copo:[0x20b0c0,0xb8f6f0,0x5ad0d0],espuma:[0xe85a9a,0xffd6e6,0xf08ab8],gas:[0x3a6af0,0xcfe0ff,0x7a9af8],mistura:[0xf09a2a,0xffecc8,0xf8c068]};
const DEF={
abre:{s:'copa',c:[0,1.68,6.5,.03,1.27,0],d:[.05,1.62,6.0,.06,1.23,0],p:'luva',x:'shock'},
sacode:{s:'copa',c:[.1,1.66,6.5,.06,1.29,0],d:[.18,1.62,6.1,.1,1.29,0],p:'luva',x:'worry',N:[-.74,2.4,.1,.38]},
duas:{s:'copa',c:[-.1,1.62,6.1,0,1.25,0],d:[0,1.6,5.7,0,1.23,0],p:'ambas',x:'shock'},
sanduba:{s:'copa',c:[-.1,1.7,6.5,-.06,1.29,0],d:[0,1.66,6.1,0,1.27,0],p:'ambas',x:'worry',N:[.76,2.42,.1,.38]},
bolas:{s:'copa',c:[.1,1.75,7.2,0,1.32,0],d:[0,1.7,6.6,0,1.29,0],p:'ambas',x:'shock'},
escolha:{s:'copa',c:[0,1.68,6.6,0,1.31,0],d:[0,1.64,6.1,0,1.31,0],p:'ambas',x:'worry'},
solto:{s:'copa',c:[0,1.65,5.7,0,1.37,0],d:[0,1.65,5.4,0,1.37,0],p:'ambas',x:'smug'},
seguro:{s:'copa',c:[-.2,1.9,5.3,0,1.72,0],d:[.05,1.85,4.9,0,1.72,0],N:[0,2.0,.2,.95]},
copo:{s:'dois',c:[-.3,1.9,7.3,0,1.5,0],d:[.2,1.8,6.8,0,1.5,0],N:[0,2.35,.0,.5]},
nemeu:{s:'copa',c:[.1,1.65,6.7,0,1.35,0],d:[0,1.6,6.3,0,1.35,0],p:'ambas',x:'worry'},
espuma:{s:'dois',c:[.3,1.95,6.8,0,1.55,0],d:[-.1,1.85,6.4,0,1.55,0],N:[0,2.4,.0,.5]},
lata:{s:'r85',c:[-.2,1.7,7.0,0,1.38,0],d:[.15,1.65,6.5,0,1.38,0],N:[0,2.75,-.6,.34]},
maldade:{s:'copa',c:[.1,1.7,5.8,0,1.37,0],d:[0,1.7,5.2,0,1.42,0],p:'ambas',x:'shock'},
gas:{s:'dois',c:[-.25,1.75,7.0,0,1.5,0],d:[.1,1.7,6.7,0,1.5,0],N:[0,2.2,-.1,.5]},
barriga:{s:'copa',c:[.1,1.65,7.0,0,1.22,0],d:[0,1.6,6.5,0,1.22,0],p:'solto',x:'worry'},
mistura:{s:'dois',c:[-.2,1.7,7.2,0,1.5,0],d:[.1,1.65,6.8,0,1.5,0],N:[0,2.55,-.1,.5]},
eca:{s:'copa',c:[0,1.7,6.4,0,1.45,0],d:[0,1.7,6.0,0,1.48,0],p:'solto',x:'shock'},
truque:{s:'cab',c:[0,1.7,7.1,0,1.45,0],d:[.1,1.66,6.8,0,1.45,0],N:[-.42,2.4,-.3,.36]},
vai:{s:'copa',c:[0,1.68,7.0,0,1.45,0],d:[.05,1.66,6.7,0,1.45,0],p:'parede',x:'smug'},
atraso:{s:'copa',c:[.15,1.7,6.5,.15,1.45,0],d:[.12,1.68,6.0,.15,1.48,0],p:'arr',x:'worry',N:[-.62,2.35,.1,.4]},
fim:{s:'copa',c:[.05,1.7,6.8,0,1.42,0],d:[0,1.65,6.2,0,1.42,0],p:'arr',x:'happy',N:[.78,2.36,.1,.38]}};
const SH=L.map(l=>({k:l.k,...DEF[l.k]}));
const st=L.map((l,i)=>i?l.t-.12:0);st.push(D.frames/D.fps);
const T4=L.findIndex(l=>l.k=='bolas'),LV=L[18].t+L[18].d; /* LV: fim da contagem, hora do empurrao */
window.draw=(f,cover)=>{const t=f/D.fps;let i=0;while(i<SH.length-1&&t>=st[i+1])i++;const s=SH[i],a=t-st[i],du=st[i+1]-st[i];
 const u=cl(a/du),k=s.k,sc=s.s,env=(D.env[f]||0)*.6+(D.env[f+1]||0)*.4,e=u*(1.6-.6*u),is=(...l)=>l.includes(k);
 for(const n in sets)sets[n].visible=n==sc||(n=='bon'&&is('lata','truque'));const wz=L[i].w!='n',on=t>=L[i].t-.03&&t<L[i].t+L[i].d,talkZ=wz&&on,talkN=!wz&&on;
 for(const q of[...FL_,...FM,duck,EA,AT,PT,IS,BL,BS,GO,JA,CN,L1,L2,...CB_,CA,EF,EG,bub,LAN,ME,...BG_,B1,B2,PL,PR])q.visible=false;FOG.intensity=0;scf.visible=false;HG.visible=false;lamp.intensity=0;RM.forEach(m=>m.uniforms.t.value=t);
 Z.visible=!!s.p;N.visible=!!s.N&&!cover;if(N.visible){N.position.set(...s.N.slice(0,3));N.scale.setScalar(s.N[3])}
 Z.scale.setScalar(1);Z.position.set(0,.02+.012*Math.sin(t*1.7),0);Z.rotation.set(0,0,.03*Math.sin(t*1.3));
 let x=E_[s.x||'flat'],p=P[s.p||'idle'],shk=0,lk=[0,.05],fat=0,post=null,livre=false,ab=0;
 const gota=(j,X,Y,Z_,r)=>sety(GO,j,X,Y,Z_,r,r,r),bola=(X,Y,Z_,r,am=.05)=>{BL.visible=true;BL.position.set(X,Y,Z_);BL.scale.setScalar(r);BL.material.uniforms.amp.value=am};
 const lat=(X,Y,Z_,rz,sc_=1)=>{CN.visible=true;CN.position.set(X,Y,Z_);CN.rotation.set(.25,0,rz);CN.scale.setScalar(sc_)};
 const pao=(X,Y,Z_,r,sc_)=>{LAN.visible=true;LAN.position.set(X,Y,Z_);LAN.rotation.set(.25,r,.12);LAN.scale.setScalar(sc_)};
 const gr=mix(.25,.43,ss(-.4,5.4,t)),dentro=t>=st[3]+.9; /* a bola cresce o tempo todo de 0 a 5,4 s */
 /* bola do lanche solta a vista na cena "eca" e fica boiando a esquerda */
 const boia=(X,Y,Z_)=>{BS.visible=true;BS.position.set(X,Y+.04*Math.sin(t*1.4),Z_);BS.scale.setScalar(.34);BS.material.uniforms.amp.value=.06;pao(X,Y+.04*Math.sin(t*1.4),Z_,t*.3,.72)};
 if(is('abre','sacode')){const w=k=='sacode'?1:.45,dx=.1*w*Math.sin(t*15),dy=.07*w*Math.sin(t*17+1);p=p.map((q,j)=>j==3?[q[0]+dx,q[1]+dy,q[2]]:j==2?[q[0]+dx*.4,q[1]+dy*.4,q[2]]:q);ab=1;
  const c=[.66+dx,.95+dy,.66];bola(c[0],c[1]-.02,c[2],gr,.05+.05*w);lk=k=='abre'?[.7,-.6]:[.75,-.5+.3*Math.sin(t*3)];shk=k=='abre'?.008:.012;
  const h=Z.position;lat(h.x-.52,1.28+h.y,.62,-.55);JA.visible=true;{const A=V(-.395,1.45,.7),B=V(c[0]-gr*.75,c[1]+gr*.2,.72),q=[];for(let j=0;j<=10;j++){const v=j/10,w=Math.sin(v*3.1416);q.push(A.clone().lerp(B,v).add(V(.03*w*Math.sin(t*4+j),(-.2+.07*Math.sin(t*3))*w+.05*w*Math.sin(v*11-t*7),.06*w)))}JA.geometry.dispose();JA.geometry=new T.TubeGeometry(new T.CatmullRomCurve3(q),60,.042,12)}
  pao(-.92+.03*Math.sin(t),1.86+.05*Math.sin(t*1.3),-.15,.4,.8);
  GO.visible=true;for(let j=0;j<90;j++){const v=(h2(j,1)+t*.8)%1,an=-1.3+2.9*h2(j,2);gota(j,.7+dx+(gr+.75*v)*Math.cos(an)*.9,.95+(gr+.9*v)*Math.sin(an),.1-.5*h2(j,3),j<34&&an>-.9?(.02+.035*h2(j,4))*(1-v)*2*Math.min(1,v*6):0)}GO.instanceMatrix.needsUpdate=true}
 if(is('duas','sanduba','bolas','escolha','solto','nemeu','maldade')){ab=1;let r=mix(.42,.47,ss(st[2],st[3]+1,t)),am=.05;
  if(k=='duas'){const q=ss(0,.34,a);p=p.map((v,j)=>Array.isArray(v)?v.map((w,m)=>mix(P.luva[j][m],w,q)):v);const w=.07*Math.sin(t*19)*ss(.4,.6,a);p=p.map((v,j)=>j==1||j==3?[v[0]*(1+.25*Math.sin(t*9)*ss(.4,.7,a)),v[1]+w,v[2]]:v);bola(mix(.62,0,q),mix(.95,.84,q)+w*.6,.74,r,.1);lat(mix(-.52,-.86,ss(0,1.2,a)),mix(1.28,1.62,ss(0,1.4,a)),.2,-.55-a*.9);pao(-.92,2.05-.1*a,-.45,.4+a*.3,.8);lk=[.1*Math.sin(t*6),-.8];shk=.01}
  else{lat(1.0+.04*Math.sin(t),1.9+.05*Math.sin(t*1.2),-.8,t*.4);
   if(k=='sanduba'){const q=ss(.25,.95,a);am=.05+.13*Math.exp(-Math.abs(a-1.0)*4);r+=.06*Math.exp(-Math.abs(a-1.05)*5);bola(0,.84,.76,r,am);pao(mix(-.95,-.02,q*q),mix(1.75,.84,Math.sqrt(q)),mix(.05,.74,q),.4+a*2,mix(.85,.8,q));lk=q<.6?[-.7,.1]:[0,-.8];CN.visible=true}
   else{const w=k=='bolas'?.05*Math.sin(t*18):.02*Math.sin(t*2);p=p.map((v,j)=>j==1||j==3?[v[0]+w,v[1],v[2]]:v);bola(w,.84,.76,r,k=='bolas'?.11:.05);const g=V(w,.86,.76);LAN.visible=true;post=()=>{LAN.position.copy(Z.localToWorld(g.clone()));LAN.rotation.set(.3,t*.35,.15+Z.rotation.z);LAN.scale.setScalar(.8)}}}
  if(k=='bolas'){const q=a;GO.visible=true;for(let j=0;j<90;j++){const s_=j%2?1:-1,X=s_*(.8+.75*h2(j,1)),Y=.45+2.35*h2(j,2),Z_=-1.9+2.1*h2(j,3),v=ss(h2(j,5)*1.2,h2(j,5)*1.2+.7,q),r_=j<54?(.035+.075*h2(j,4)**1.6)*Math.min(1,v*5):0;gota(j,mix(s_*.5,X,v)+.05*Math.sin(t*.7+j),mix(.8,Y,v)+.06*Math.sin(t*.9+j*2),mix(-.45,Z_,v),r_)}GO.instanceMatrix.needsUpdate=true;lk=[.8*Math.sin(t*4),.35];shk=.01}
  else if(i>T4)solta(54,t);
  if(k=='escolha')lk=a<1.2?[0,-.7]:[0,.05];if(k=='solto')lk=[0,.05];if(k=='nemeu'){livre=true;Z.rotation.z=Math.PI+.12*Math.sin(t*3);Z.position.set(0,2.72+.05*Math.sin(t*2),0);lk=[.5*Math.sin(t*7),.4]}if(k=='maldade'){lk=[0,.1];Z.rotation.x=.05}}
 if(k=='seguro')solta(54,t);
 if(k=='copo'||k=='espuma'){ME.visible=true;ME.position.set(-.56,0,0);BS.visible=true;BS.position.set(.56,1.3+.05*Math.sin(t*1.6),0);BS.scale.setScalar(.44);BS.material.uniforms.amp.value=.035;
  bub.visible=true;for(let j=0;j<80;j++){if(j<44){const v=(h2(j,1)+t*.55)%1,an=-1.1+2.2*h2(j,2),R_=mix(.27,.31,v);const r=j<(k=='copo'?44:20)?(.012+.02*h2(j,4))*(.6+.6*v):0;sety(bub,j,-.56+Math.sin(an)*R_,.86+.68*v,Math.cos(an)*R_,r,r,r)}else if(j<66&&k=='copo'){const y=.8*(h2(j,1)*2-1),an=(h2(j,2)-.5)*2.2+.08*Math.sin(t+j),q=Math.sqrt(1-y*y)*.44,r=.025+.035*h2(j,4);sety(bub,j,.56+Math.sin(an)*q,BS.position.y+y*.44+.012*Math.sin(t*2+j),Math.cos(an)*q,r,r,r)}else sety(bub,j,0,-9,0,0,0,0)}bub.instanceMatrix.needsUpdate=true;
  if(k=='espuma'){const q=1-ss(.5,2.2,a);EF.visible=q>.02;EF.position.set(-.56,1.53,0);EF.scale.set(1,.15+1.9*q,1);EF.scale.x=EF.scale.z=.55+.45*q;EG.visible=true;EG.position.copy(BS.position);EG.scale.setScalar(1+.012*Math.sin(t*2))}}
 if(k=='lata'){for(const[j,B,l]of[[0,B1,L1],[1,B2,L2]]){B.visible=true;const d=j?1:-1,w=.04*Math.sin(t*2+j);B.position.set(d*.6,.7+.04*Math.sin(t*1.6+j*2),0);B.scale.setScalar(1.12);B.rotation.set(0,-d*.2,.05*Math.sin(t*1.1+j));B.userData.set([[[-.2,.75,0],[-.42,.68,.18],[-.17,.5+w,.42]],[[.2,.75,0],[.42,.68,.18],[.17,.5+w,.42]],[[-.12,.25,0],[-.16,-.02,.12],[-.18,-.3,.02+w]],[[.12,.25,0],[.16,-.02,.12],[.18,-.3,.02-w]]]);B.updateMatrixWorld(true);l.visible=true;l.position.copy(B.localToWorld(V(-d*.0+(d<0?-.0:.0),.56+w,.47)));l.rotation.set(.1,0,-d*.12);l.scale.setScalar(.95)}
  const T0=du*.55,q=a-T0;duck.visible=true;duck.position.set(.02,2.02+.05*Math.sin(t*1.5),-1.6);duck.rotation.set(.1,-.3,.3*Math.sin(t));duck.scale.setScalar(.95);
  GO.visible=bub.visible=q>0;for(let j=0;j<90;j++){const B=j%2?L2:L1,v=ss(h2(j,1)*.9,h2(j,1)*.9+1.1,q),d=j%2?1:-1,h=B.position;const an=.35+2.4*h2(j,2),R_=.25+.62*h2(j,5);const X=h.x+Math.cos(an)*R_*v,Y=h.y+.5+Math.sin(an)*.5*R_*v+.35*v*(h2(j,6)-.3),r=j<40?(.03+.06*h2(j,4))*Math.min(1,v*4):0;gota(j,X,Y,-.35-.3*h2(j,3),r);if(j<80){const e_=r*.9;sety(bub,j,X+.05,Y+r,-.33-.3*h2(j,3),j%3?0:e_,j%3?0:e_,j%3?0:e_)}}GO.instanceMatrix.needsUpdate=bub.instanceMatrix.needsUpdate=true}
 if(k=='gas'){lat(-.78,1.3+.03*Math.sin(t*2),0,-.05+.03*Math.sin(t*3),1.4);const T0=du*.52;CB_.forEach((g,j)=>{const v=pop(a-T0-j*.24);g.visible=v>0;g.position.set(-.16+j*.47,1.3+.04*Math.sin(t*2+j),0);g.scale.setScalar(1.4*v+.001)});bub.visible=true;for(let j=0;j<80;j++){let r=0,X=0,Y=-9,Zz=0;if(j<60&&a>T0+(j%3)*.24+.1){const g=CB_[j%3].position,v=(h2(j,1)+t*.35)%1,an=h2(j,2)*6.28;X=g.x+Math.cos(an)*.13;Zz=Math.sin(an)*.13;Y=g.y-.28+.56*v;r=.018+.022*h2(j,4)}else if(j>=60&&a<T0+.8){const v=(h2(j,1)+t*.8)%1;X=-.76+.8*v;Y=1.68+.35*Math.sin(v*3.14)+.1*(h2(j,3)-.5);r=(.025+.03*h2(j,4))*Math.min(1,v*5)*(1-v)*1.6}sety(bub,j,X,Y,Zz,r,r,r)}bub.instanceMatrix.needsUpdate=true}
 if(k=='barriga'){ab=1;fat=.15+.75*ss(.1,1.5,a)+.03*Math.sin(t*12)*ss(1.2,1.5,a);p=P.ambas.map((q,j)=>Array.isArray(q)?[q[0]*(1+.55*fat),q[1]-.0,q[2]+.42*fat]:q);const zz=.8+.42*fat,Y=.9;p[1][1]=p[3][1]=.9;bola(0,Y,zz,mix(.44,.33,ss(0,1.4,a)),.06);solta(54,t);lat(1.0,1.95,-.8,t*.4);CA.visible=true;link(CA,V(.06,Y+.1,zz+.02),V(.02,1.5+.03*Math.sin(t*9),.56),.026);const g=V(0,Y,zz);post=()=>{LAN.visible=true;LAN.position.copy(Z.localToWorld(g.clone()));LAN.rotation.set(.3,t*.35,.15);LAN.scale.setScalar(.66)};lk=[0,-.55]}
 if(k=='mistura'){BG_.forEach(q=>q.visible=true);bub.visible=true;BB.material.uniforms.amp.value=.02;for(let j=0;j<80;j++){let X=0,Y=-9,Zz=0,r=0;if(j<34){const v=(h2(j,1)+t*.45)%1,an=(h2(j,2)-.5)*2,y=mix(-.36,.0,v),q=Math.sqrt(Math.max(.01,.185-y*y));X=-.55+Math.sin(an)*q;Y=1.42+y;Zz=Math.cos(an)*q;r=(.015+.02*h2(j,4))*Math.min(1,(1-v)*8)}else if(j<62){const y=.78*(h2(j,1)*2-1),an=(h2(j,2)-.5)*2.4+.25*Math.sin(t*.8+j),q=Math.sqrt(1-y*y)*.43;X=.55+Math.sin(an)*q;Y=1.42+y*.43+.03*Math.sin(t*1.3+j);Zz=Math.cos(an)*q;r=.03+.045*h2(j,4)}sety(bub,j,X,Y,Zz,r,r,r)}bub.instanceMatrix.needsUpdate=true}
 if(k=='eca'){const q=ss(.12,.55,a);fat=.55;p=p.map((v,j)=>Array.isArray(v)?v.map((w,m)=>mix(P.ambas[j][m],w,q)):v);boia(mix(0,-.93,ss(.15,1.1,a)),mix(.9,2.02,ss(.15,1.2,a)),mix(.98,-.5,ss(.1,.6,a)));solta(54,t);lat(1.0,1.95,-.8,t*.4);lk=[-.6,.2];x=E_.shock}
 if(k=='truque'){B1.visible=true;const c=1.95,a0=a-.75,v=((a0%c)+c)%c,q=a0<0?0:v;const go=q<.35?0:1-Math.exp(-(q-.35)*2.1),X=mix(-.52,.72,go);const pr=q<.35;B1.position.set(X,.66+.03*Math.sin(t*2),0);B1.scale.setScalar(1.25);B1.rotation.set(0,-.95,pr?.12*ss(0,.35,q):-.16);const w=.05*Math.sin(t*3);const ar=pr?[[-.3,.8,.3],[-.14,.86,mix(.4,.3,q*2)]]:[[-.38,.75,.12],[-.4,.55,.25]];
  B1.userData.set([[[-.2,.75,0],ar[0],ar[1]],[[.2,.75,0],[-ar[0][0],ar[0][1],ar[0][2]],[-ar[1][0],ar[1][1],ar[1][2]]],[[-.12,.25,0],[-.16,.0,.14],[-.17,-.28,.0+w]],[[.12,.25,0],[.16,.0,.14],[.17,-.28,.0-w]]]);B1.updateMatrixWorld(true);B1.rotation.y=pr?-.95:-.35;B1.updateMatrixWorld(true);
  const m=B1.localToWorld(V(0,1.09,.3));bub.visible=q>.4;for(let j=0;j<80;j++){const z=(q-.42-.35*h2(j,1))*1.5,on_=j<26&&z>0&&z<1;sety(bub,j,m.x+.5+z*(.35+.3*h2(j,2)),m.y-.02+(h2(j,3)-.35)*.55*z,m.z-.1,...(on_?[1,1,1].map(()=>(.02+.03*h2(j,4))*(1-z)*1.5):[0,0,0]))}bub.instanceMatrix.needsUpdate=true;s._q=q}
 if(is('vai','atraso','fim')){solta(54,t);PL.visible=k=='vai';PR.visible=is('vai','atraso');}
 if(k=='vai'){livre=true;boia(-.6,2.72,-1.9);const T0=LV-st[i],q=a-T0;const go=q<0?0:ss(0,.42,q);fat=.55-.35*ss(.75,1.3,q);const bq=q>.42?.09*Math.exp(-(q-.42)*5)*Math.sin((q-.42)*22):0;Z.position.set(mix(-.42,.4,go)+bq,.18+.03*Math.sin(t*2)+.1*Math.sin(go*3.14),0);Z.rotation.y=mix(-1.0,.0,ss(.3,.6,q));Z.rotation.z=q<0?.12*ss(T0-.9,T0,a):mix(.12,-.3,ss(0,.15,q))+.32*ss(.42,.7,q);if(q>0){p=q<.42?P.solto:P.arr;x=q>.62?E_.shock:E_.happy}lk=q<0?[0,.05]:[.2,.1];shk=q>.42&&q<.75?.035*(1-(q-.42)/.33):q>.75&&q<1.4?.018:0;
  post=()=>{const m=HD.localToWorld(V(0,-.24,.5)),z0=q-.72;bub.visible=z0>0;for(let j=0;j<80;j++){const z=(z0-.55*h2(j,1))/1.0,o_=j<46&&z>0&&z<1,an=-1.15+1.5*h2(j,2),r=o_?(.02+.04*h2(j,4))*Math.min(1,z*8)*(1-z*.5):0;sety(bub,j,m.x-.06-.15*z-(.9*Math.cos(an))*z*.9,m.y+Math.sin(an)*.75*z+.1*z,m.z+.35*z,r,r,r)}bub.instanceMatrix.needsUpdate=true};if(q>.72&&q<1.45)ab=2}
 if(k=='atraso'){fat=.2;boia(-.98,1.35,-.9);Z.position.x=.36;lk=[-.55,.15];Z.rotation.y=-.12}
 const f0=k=='fim'?Math.max(0,du-1.55):0;
 if(k=='fim'){fat=.1;boia(-.86,1.5,-.35);CN.visible=true;p=a<f0?P.arr:P.you;const h=1;lat(1.0,1.45+.05*Math.sin(t*1.2),-.3,.2*Math.sin(t));lk=[0,.05];x=a<f0*.9?E_.smug:E_.happy}
 const cp=s.c.map((v,j)=>mix(v,s.d[j],e)),po=V(cp[0],cp[1],cp[2]),lo=V(cp[3],cp[4],cp[5]);if(cover){po.set(.05,1.95,6.9);lo.set(.05,1.74,0)}po.sub(lo).multiplyScalar(1.08).add(lo);if(!is('sacode','atraso'))po.lerp(lo,.1*Math.exp(-a*7)*(i?1:0));
 po.x+=Math.sin(t*61)*shk+Math.sin(t*.9)*.03;po.y+=Math.cos(t*53)*shk+Math.sin(t*.7)*.02;cam.position.copy(po);cam.up.set(sc=='dois'?0:Math.sin(t*.8)*.025,1,0);cam.lookAt(lo);cam.updateMatrixWorld();sky.position.copy(cam.position);
 const c=[...CFP[sc]];if(FC[k]){c[0]=FC[k][0];c[1]=FC[k][1];Do.userData.f.material.color.set(FC[k][2])}U.a.value.set(c[0]);U.b.value.set(c[1]);U.s.value=c[2];U.n.value=c[3];U.t.value=t;U.be.value=0;key.color.set(c[4]);key.intensity=c[5];key.position.set(c[6],c[7],c[8]);key.target.position.set(0,1,0);hemi.color.set(c[9]);hemi.groundColor.set(c[10]);hemi.intensity=c[11];S.environmentIntensity=c[12];S.fog=null;rim.color.set(0xa8c0ff);rim.intensity=1.2;nl.distance=3;
 const en=ss(0,.16,a);if(!ab)p=p.map((q,j)=>Array.isArray(q)?q.map((v,m)=>mix(P.idle[j][m],v,.35+.65*en)):q);arms(p,t,shk>.03);
 if(Z.visible){const b_=Math.sin(t*2.4)*.012;body.scale.set(1-b_*.5+.42*fat,1+b_+.04*fat,1+.55*fat);AR.forEach(A=>{A.sh.position.x=A.s*(.34+.1*fat)});HD.position.y=1.72+b_*1.5+(talkZ?env*.03:0)+.03*fat;
  HD.rotation.set(-lk[1]*.2+(talkZ?Math.sin(t*6)*.025:0),lk[0]*.42+Math.sin(t*1.1)*.03,Math.sin(t*1.7)*.03);
  LG.forEach(l=>{const g=livre,b=g?.13*Math.sin(t*2.1+l.s):0;l.b.position.set(l.s*(g?.25:.22),.09-(g?0:Z.position.y-.0),.07+b);l.b.rotation.x=g?.35:0;link(l.a,V(l.s*.18,.56,0),V(l.b.position.x,l.b.position.y+.06,l.b.position.z-.03),.145)});
  const bl=(t*.37+.13)%1<.045||(t*.61+.4)%1<.03?.1:1;eyes.forEach(([g,q])=>{g.scale.y=x.e*(i==0&&a<.3?1:bl);g.scale.x=mix(1,x.e,.5);q.position.set(lk[0]*.045,cl(lk[1],-1,1)*.045,0)});brows.forEach((q,j)=>{const m=j?1:-1;q.position.y=.215+x.b+(talkZ?env*.012:0);q.rotation.z=Math.PI/2+m*x.r});
  const su=k=='barriga'&&!talkZ,bp_=ab==2;mouth(su?.05:bp_?.13:x.w*(talkZ?1-env*.18:1),bp_?.0:x.s,su?.02:bp_?.12+.03*Math.sin(t*40):talkZ?.012+env*.12:x==E_.shock?.07:x==E_.happy?.05:0);cheek.forEach(q=>q.visible=false)}
 Z.updateMatrixWorld(true);if(post)post();
 if(N.visible){nl.intensity=.4;N.position.y+=Math.sin(t*2.3)*.04;N.lookAt(mix(N.position.x,cam.position.x,.8),cam.position.y,cam.position.z);N.rotation.z+=Math.sin(t*1.9)*.07;cyan.color.set(0x4df3ff);nb.forEach((q,j)=>{const v=talkN?.02+env*.075*(.5+.5*Math.sin(t*31+j*1.7)):.012;q.scale.set(.02,v,.012)});const q=(t*.43)%1<.04?.15:1;ne.forEach(m=>m.scale.y=.045*q)}else nl.intensity=0;nl.position.set(0,0,.5);
 R.render(S,cam);o.drawImage(R.domElement,0,0,W,H);
 const vg=o.createRadialGradient(W/2,H*.45,H*.3,W/2,H*.5,H*.72);vg.addColorStop(0,'rgba(5,3,25,0)');vg.addColorStop(1,'rgba(5,3,25,.22)');o.fillStyle=vg;o.fillRect(0,0,W,H);
 if(cover){txt(cover[0],W/2,290,`900 ${cover[2]||140}px Poppins`,'#fff',30);txt(cover[1],W/2,460,`900 ${cover[3]||150}px Poppins`,'#ffd23d',32);return}
 if(t<3.4)qbox(t,t<.3?mix(.92,1,ss(0,.3,t)):1-ss(3.2,3.4,t)*.999);
 const sub=(s_,y=400)=>txt(s_,W/2,y,'800 50px Poppins','#fff',14),A_='#1f8a9a',B_='#d8501a';
 const par=(s_,X,Y,kk,c_,fs=48)=>{if(kk<=0)return;o.save();o.translate(X-W/2,0);pill(s_,Y,kk,c_,fs);o.restore()};
 if(k=='escolha'){const T0=L[i].d*.47;opc('SEGURA','SOLTA',pop(a-T0),-1,A_,B_);if(a>T0+.1)sub('O ARROTO?')}
 if(k=='solto'){opc('SEGURA','SOLTA',1,1,A_,B_);sub('O ARROTO?')}if(k=='seguro'){opc('SEGURA','SOLTA',1,0,A_,B_);sub('O ARROTO?')}
 if(k=='copo'){par('NA TERRA',280,300,pop(a-.15),'#e0701a');par('NO ESPAÇO',800,300,pop(a-du*.52),'#5a3ad8')}
 if(k=='espuma'){par('NA TERRA: SOME',290,300,pop(a-.7),'#e0701a',42);par('NO ESPAÇO: DURA',790,300,pop(a-1.3),'#5a3ad8',42)}
 if(k=='lata'){big('1985',330,pop(a-.25),'#ffd23d',170);if(a>du*.55)pill('MORNA E ESPUMANDO!',430,pop(a-du*.58),'#d8501a',50)}
 if(k=='gas'){const T0=du*.52;if(a<T0)pill('SE TODO O GÁS SAÍSSE...',300,pop(a-.6),'#5a3ad8',56);else{big('3 LATINHAS',300,pop(a-T0-.5),'#ffd23d',124);if(a>T0+.6)sub('SÓ DE GÁS!',390)}}
 if(k=='mistura'){const q1=du*.2,q2=du*.36;par('NA TERRA',280,300,pop(a-q1),'#2a8ad8');par('NO ESPAÇO',800,300,pop(a-q2),'#5a3ad8');if(a>q1+.2){const kk=pop(a-q1-.2);lab('GÁS',-.55,1.62,.4,kk,'#fff',14);lab('LÍQUIDO',-.55,1.2,.4,kk,'#ffd23d',14)}if(a>q2+.3)lab('TUDO JUNTO',.55,.86,.3,pop(a-q2-.3),'#ffd23d',14)}
 if(k=='truque'){const q=s._q;if(a>.75){if(q<.4)pill('1. EMPURRA A PAREDE',250,pop(q+.05),'#2a8ad8',62);else pill('2. ARROTA ACELERANDO!',250,pop(q-.38),'#d8501a',58)}}
 if(k=='vai'){const T0=LV-st[i],n0=T0-1.02,q=a-T0;const n_=q>-.05?0:a>n0+.72?1:a>n0+.36?2:a>n0?3:0;if(n_)big(`${n_}`,360,pop((a-n0)-(3-n_)*.36+.02),'#ffd23d',240);if(q>.72&&q<1.62){o.save();o.translate(W/2,330);o.rotate(-.06+.02*Math.sin(t*40));const kk=pop(q-.7);o.scale(kk,kk);txt('BUUURP!',0,0,'900 200px Poppins','#ffd23d',36);o.restore()}}
 if(k=='fim'){if(a>.35&&a<f0-.1)pill('SEGUE O ZÉ',270,pop(a-.4)*(1+.03*Math.sin(t*7)),'#ff3d5a',78);if(a>=f0){opc('SEGURA','SOLTA',pop(a-f0),1,A_,B_);if(a>f0+.15)sub('O ARROTO?')}}
 if(!(k=='vai'&&a>LV-st[i]+.15))captions(i,t)};
window.shots=st;draw(0);window.ready=true;
