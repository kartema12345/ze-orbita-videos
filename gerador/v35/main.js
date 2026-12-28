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
function qbox(a,k){o.save();o.translate(W/2,205);o.scale(k,k);o.shadowColor='rgba(5,3,25,.45)';o.shadowBlur=26;o.shadowOffsetY=8;o.fillStyle='#fff';o.beginPath();o.roundRect(-405,-84,810,206,42);o.fill();o.shadowColor='transparent';o.fillStyle='#ff3d5a';o.beginPath();o.roundRect(-215,-122,430,72,36);o.fill();o.textAlign='center';o.fillStyle='#fff';o.font='800 38px Poppins';o.fillText('PERGUNTA DO DIA',0,-72);o.fillStyle='#1c1440';o.font='900 52px Poppins';o.fillText('E se você tentasse se',0,22,750);o.fillText('bronzear em cada planeta?',0,90,750);o.restore()}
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
/* V35: e se voce tentasse se bronzear em cada planeta */
Object.assign(P,{puxa:[[-.6,.95,.3],[-.35,1.05,.66],[.62,.95,.3],[.5,1.1,.68],0,0],abre:[[-.72,1.05,.05],[-1.0,1.25,.2],[.72,1.05,.05],[1.0,1.25,.2],0,0],frio:[[-.56,.8,.3],[-.16,.98,.56],[.56,.8,.3],[.16,.9,.58],0,0],venta:[[-.66,1.0,.25],[-.82,1.2,.55],[.6,.8,.1],[.6,.5,.25],0,0],pao:[[-.56,.8,.32],[-.17,.84,.62],[.56,.8,.32],[.17,.84,.62],0,0],tubo:[[-.62,.84,.25],[-.52,1.02,.6],[.58,.78,.06],[.55,.5,.24],0,0]});
const tex=(cs,n=8)=>canv(256,64,g=>{for(let i=0;i<n;i++){g.fillStyle=cs[i%cs.length];g.fillRect(i*256/n,0,256/n+1,64)}});
/* cadeira de praia de plastico, presa nas costas do Ze; pernas esticam como queijo */
const plM_=new T.MeshStandardMaterial({color:0xff2f86,roughness:.22}),teM=new T.MeshStandardMaterial({map:tex(['#ffd21f','#ffffff'],10),roughness:.6,side:2});
const CH=new T.Group();S.add(CH);
{const a=new T.Mesh(new T.PlaneGeometry(1.2,1.3,1,8),teM),p=a.geometry.attributes.position;for(let i=0;i<p.count;i++){const v=p.getY(i)/1.3+.5;p.setZ(i,-.1*Math.sin(v*3.14))}a.geometry.computeVertexNormals();a.position.set(0,1.12,-.8);a.rotation.x=-.2;a.castShadow=a.receiveShadow=true;CH.add(a);
 const b=new T.Mesh(new T.PlaneGeometry(1.2,.56),teM);b.rotation.x=-Math.PI/2;b.position.set(0,.4,-.4);b.castShadow=true;CH.add(b);
 for(const s of[-1,1]){link(cy(plM_,CH),V(s*.63,.4,-.68),V(s*.63,1.78,-.95),.05);link(cy(plM_,CH),V(s*.63,.4,-.7),V(s*.63,.4,-.1),.05);el(plM_,s*.63,1.78,-.95,.065,null,null,CH);el(plM_,s*.63,.4,-.1,.06,null,null,CH);el(plM_,s*.63,.4,-.69,.06,null,null,CH)}
 link(cy(plM_,CH),V(-.63,1.78,-.95),V(.63,1.78,-.95),.05);link(cy(plM_,CH),V(-.63,.4,-.1),V(.63,.4,-.1),.045)}
const icM=M(0xe4f7ff,.12,{emissive:0x5a9ac0,emissiveIntensity:.35}),ICE=new T.Group();CH.add(ICE);for(let i=0;i<13;i++){const h=.12+.2*h2(i,3),q=new T.Mesh(new T.ConeGeometry(.045,h,10),icM);q.rotation.x=Math.PI;q.position.set(-.6+i*.1,.36-h/2,i%2?-.1:-.68);ICE.add(q);if(i<9)el(icM,-.6+i*.15,1.82,-.95,.09,.05,.08,ICE)}
const QJ=[...Array(7)].map(()=>{const q=new T.Mesh(new T.BufferGeometry(),plM_);q.castShadow=true;q.frustumCulled=false;S.add(q);return q}),QP=[...Array(7)].map(()=>el(plM_,0,-5,0,.1,.03,.1,S)),QG=[...Array(7)].map(()=>el(plM_,0,-5,0,.05,.07,.05,S));
const fioQ=(j,A,B,r0,r1,sag,mid=.35)=>{const q=[];for(let i=0;i<=8;i++){const v=i/8,w=Math.sin(v*Math.PI);q.push(A.clone().lerp(B,v).add(V(0,-sag*w,0)))}const N_=28,K=10,c=new T.CatmullRomCurve3(q),g=new T.TubeGeometry(c,N_,1,K),p=g.attributes.position;for(let i=0;i<=N_;i++){const v=i/N_,r=mix(r0,r1,v)*(1-(1-mid)*Math.sin(v*Math.PI))*Math.sqrt(Math.min(1,v*16)),o_=c.getPointAt(v);for(let m=0;m<=K;m++){const n=i*(K+1)+m;p.setXYZ(n,o_.x+(p.getX(n)-o_.x)*r,o_.y+(p.getY(n)-o_.y)*r,o_.z+(p.getZ(n)-o_.z)*r)}}QJ[j].geometry.dispose();QJ[j].geometry=g;QJ[j].visible=true};
/* de onde sai cada fio (na cadeira) e onde gruda no chao */
const QA=[[-.63,.4,-.68],[.63,.4,-.68],[-.63,.4,-.1],[.63,.4,-.1],[-.63,1.78,-.95],[-.63,.78,-.75],[-.63,1.3,-.86]],QB=[[-1.0,.02,.1],[-.75,.02,-1.5],[-.55,.02,.3],[-.1,.02,.25],[-1.75,.02,-.6],[-1.3,.02,.05],[-1.55,.02,-.25]],QL=[.34,.4,.24,.3,.5,.26,.34];
/* guarda-sol que murcha */
const GS=new T.Group();S.add(GS);const gsG=new T.SphereGeometry(1,48,14,0,6.2832,0,1.2),gs0=gsG.attributes.position.array.slice(),gsC=new T.Mesh(gsG,new T.MeshStandardMaterial({map:tex(['#12b8c8','#ffffff'],12),roughness:.6,side:2}));gsC.castShadow=true;GS.add(gsC);const gsP=new T.Mesh(new T.BufferGeometry(),whi);gsP.castShadow=true;GS.add(gsP);const gsT=el(redM,0,0,0,.06,null,null,GS);
const sol_=(x,y,z,k,t=0,h=2.25)=>{GS.visible=true;GS.position.set(x,y,z);const tip=V(.75*k,h-1.05*k,0),c=new T.CatmullRomCurve3([V(0,0,0),V(0,h*.45,0),V(.12*k,h*.78-.12*k,0),tip]);gsP.geometry.dispose();gsP.geometry=new T.TubeGeometry(c,30,.04,10);const p=gsG.attributes.position;for(let i=0;i<p.count;i++){const X=gs0[i*3],Y=gs0[i*3+1],Z_=gs0[i*3+2],r=Math.hypot(X,Z_),an=Math.atan2(Z_,X),q=1-.58*k*r;p.setXYZ(i,X*q,(Y-1)*.62-k*r*r*(.62+.2*Math.sin(an*6+t*2)),Z_*q)}p.needsUpdate=true;gsG.computeVertexNormals();gsC.position.copy(tip);gsC.rotation.z=-1.1*k;gsT.position.copy(tip).add(V(.05*k,.05-.03*k,0))};
/* protetor, caixa termica, mancha, jato */
const PRo=new T.Group();S.add(PRo);{const m=M(0xffa51f,.35);const b=new T.Mesh(new RB(.34,.5,.2,5,.08),m);b.castShadow=true;PRo.add(b);const c=cy(whi,PRo);link(c,V(0,.24,0),V(0,.36,0),.07);plate('PROTETOR','#ffffff',.3,PRo,0,.04,.104,300,120,56,'#e0601a')}
const CXt=new T.Group();S.add(CXt);rb(M(0x2a7ae8,.5),.62,.4,.46,.06,0,.22,0,CXt);rb(whi,.66,.1,.5,.04,0,.46,0,CXt);
const crM=M(0xfffaf0,.35,{emissive:0x8a8070,emissiveIntensity:.25}),MN=new T.Group();body.add(MN);[[0,.98,.37,.17,.13],[-.13,.9,.37,.12,.12],[.14,.92,.37,.13,.11],[.05,.8,.37,.13,.1],[-.08,.76,.36,.08,.13],[.17,.77,.34,.06,.14],[-.02,1.09,.32,.1,.06],[.02,.66,.35,.05,.1]].forEach(([x,y,z,a,b])=>el(crM,x,y,z,a,b,.075,MN));
const JT=new T.Mesh(new T.BufferGeometry(),crM);JT.castShadow=true;JT.frustumCulled=false;S.add(JT);
const GT=new T.InstancedMesh(new T.SphereGeometry(1,14,10),crM,40);GT.frustumCulled=false;S.add(GT);
/* ventilador e ar-condicionado */
const VN=new T.Group();S.add(VN);const VP=new T.Group();{const m=M(0x18c49a,.4);const b=new T.Mesh(new T.CylinderGeometry(.24,.3,.08,40),m);b.position.y=.05;b.castShadow=true;VN.add(b);link(cy(whi,VN),V(0,.08,0),V(0,.92,-.06),.04);el(m,0,1.05,-.1,.14,.14,.16,VN);for(const r of[.42,.3,.17])for(const z of[.03,.17]){const q=new T.Mesh(new T.TorusGeometry(r,r>.4?.026:.01,8,44),r>.4?m:whi);q.position.set(0,1.05,z);VN.add(q)}for(let i=0;i<10;i++){const a=i*.628;link(cy(whi,VN),V(Math.cos(a)*.06,1.05+Math.sin(a)*.06,.19),V(Math.cos(a)*.42,1.05+Math.sin(a)*.42,.16),.007)}VP.position.set(0,1.05,.09);VN.add(VP);for(let i=0;i<4;i++){const g=new T.Group();g.rotation.z=i*1.5708;VP.add(g);const e=el(yel,.2,0,0,.18,.1,.02,g);e.rotation.x=.4}el(redM,0,0,.05,.06,.06,.05,VP)}
const AC=new T.Group();S.add(AC);rb(M(0xf7faff,.4),1.0,.34,.26,.07,0,0,0,AC);rb(dk,.84,.045,.02,.01,0,-.1,.128,AC);rb(M(0x4df3ff,.3,{emissive:0x22ccee,emissiveIntensity:1}),.12,.04,.02,.01,.34,.08,.13,AC);for(let i=0;i<3;i++)rb(M(0xc8d2e6,.5),.84,.012,.02,.004,0,.12-i*.05,.13,AC);
/* Sol enorme de Mercurio */
const SOL=V(-7,8.6,-60),Me=mk('merc');gnd(Me,0x9a8f94,.8,18,61);rocks(Me,0x6e6268,12,19);mts(Me,[0x7d6f78,0x63565f,0x958690],9,37,3.4);
const soT=ptex((x,y,z)=>{const v=fb(x*5,y*5,z*5);return lm([255,190,60],[255,250,214],(v-.25)*2.2)}),SO=new T.Mesh(new T.SphereGeometry(1,64,48),bas(0xffffff,{map:soT,fog:false}));SO.position.copy(SOL);SO.scale.setScalar(5);Me.add(SO);glow(0xffb040,22,Me,SOL.x,SOL.y,SOL.z-2,.75);const GL2=glow(0xffe0a0,15,Me,SOL.x,SOL.y,SOL.z-1,.6);
/* Venus nublado: dez raios, um passa */
const Vn=mk('vn');gnd(Vn,0xb8742c,1.0,3,22);rocks(Vn,0x7a451c,14,44);mts(Vn,[0xa8682a,0x8c5220,0xc08038],9,18,5);
const nuM=[M(0xf4d48c,1),M(0xe8bc68,1),M(0xfbe6b4,1)],NU=[...Array(44)].map((_,i)=>{const q=el(nuM[i%3],0,0,0,.55+.35*h2(i,1),.26+.14*h2(i,2),.5,Vn);q.castShadow=false;q.userData=[(h2(i,3)-.5)*7,3.22+(h2(i,4)-.5)*.42,-2.2+2.4*h2(i,5)];return q});
const RA=[...Array(10)].map((_,j)=>{const m=bas(0xfff4b0,{transparent:true,opacity:.85,depthWrite:false,blending:T.AdditiveBlending}),g=new T.Group();Vn.add(g);const a=cy(m,g);a.castShadow=false;const pk=[...Array(4)].map(()=>{const e=el(bas(0xffffff),0,0,0,.05,.12,.05,g);e.castShadow=false;return e});return{g,a,pk,x:-1.42+j*.315}});
/* Urano: plataforma nas nuvens */
const Ur=mk('ur');const uM=[M(0x7fe0e4,1),M(0xb4f4f0,1),M(0x58c4d4,1)];const UP_=[...Array(34)].map((_,i)=>{const g=new T.Group();Ur.add(g);for(let k=0;k<4;k++)el(uM[i%3],(k-1.5)*.7,(h2(i,k)-.5)*.3,(h2(i,k+9)-.5)*.6,.8+.6*h2(i,k+3),.34+.2*h2(i,k+4),.6,g).castShadow=false;g.userData={x:(h2(i,20)-.5)*20,y:-1.5-h2(i,21)*1.8,z:.5-h2(i,22)*18,v:.4+h2(i,23)*.8};return g});
{const p=new T.Mesh(new T.CylinderGeometry(1.5,1.6,.16,60),M(0xe8ecf6,.5));p.position.y=-.06;p.receiveShadow=true;Ur.add(p);const r=new T.Mesh(new T.TorusGeometry(1.52,.06,10,70),M(0xff8a2a,.4));r.rotation.x=Math.PI/2;Ur.add(r);const t=new T.Mesh(new T.PlaneGeometry(1.5,1.8),new T.MeshStandardMaterial({map:tex(['#ff5a8a','#ffe0ec'],8),roughness:.9}));t.rotation.x=-Math.PI/2;t.position.set(0,.03,.1);t.receiveShadow=true;Ur.add(t);for(let i=0;i<4;i++){const q=new T.Mesh(new T.TorusGeometry(26+i*1.1,.05,6,120),bas(0xe8ffff,{transparent:true,opacity:.4,fog:false}));q.position.set(16,4,-60);q.rotation.y=1.25;Ur.add(q)}glow(0xffffff,2.6,Ur,-6,13,-40,1);glow(0xfff4d0,1.1,Ur,-6,13,-39.5,1)}
/* Plutao, planeta anao */
const Pl=mk('plu');gnd(Pl,0xdcc8b0,.6,8,57);rocks(Pl,0xf0f4ff,10,19);mts(Pl,[0xeef3ff,0xcdb59c,0xe2e8fa],11,63,4);const CR=pl(ptex((x,y,z)=>{const v=fb(x*3,y*3,z*3);return lm([110,108,116],[186,180,178],v*1.3)}),Pl,{fog:false});CR.position.set(8.4,11.5,-46);CR.scale.setScalar(2.7);glow(0xffffff,2.4,Pl,-6.5,10.2,-45,1);glow(0xfff0c8,.9,Pl,-6.5,10.2,-44,1);
/* Marte com raios UV */
const Ma=mk('ma');gnd(Ma,0xc4552c,.8,6,12);rocks(Ma,0x8a3a1e,14,73);mts(Ma,[0xaa4826,0x8c381c,0xc26238],9,41,4.4);glow(0xffffff,4.2,Ma,-6.5,13.2,-45,1);{const t=new T.Mesh(new T.PlaneGeometry(1.5,1.9),new T.MeshStandardMaterial({map:tex(['#2aa8e0','#e8f8ff'],8),roughness:.9}));t.rotation.x=-Math.PI/2;t.position.set(0,.06,.1);t.receiveShadow=true;Ma.add(t)}
const uvM=bas(0xa030ff),uvG=(()=>{const q=[];for(let i=0;i<=24;i++){const v=i/24;q.push(V(.075*Math.sin(v*Math.PI*5)*Math.min(1,6*(1-v)),.5-v,0))}return new T.TubeGeometry(new T.CatmullRomCurve3(q),60,.024,8)})(),UV=[...Array(20)].map(()=>{const g=new T.Group();S.add(g);g.add(new T.Mesh(uvG,uvM));const c=new T.Mesh(new T.ConeGeometry(.07,.16,12),uvM);c.rotation.x=Math.PI;c.position.y=-.55;g.add(c);return g});
const CFP={merc:[0x040310,0x0c0a1c,1,.15,0xfff1d8,2.9,-3.2,5.5,6,0xffffff,0x8a7468,.95,.35],vn:[0xe0a040,0xfbe09a,0,0,0xfff0c4,1.9,-1,7,5,0xfff0c0,0xb07a34,1.35,.4],ur:[0x1278a4,0xb2f4f0,.15,0,0xf2ffff,2.2,-3,6,5.5,0xe4ffff,0x4aa8b8,1.15,.4],plu:[0x070b20,0x2c3860,1,.25,0xf0f4ff,2.0,-3.5,5.5,5.5,0xc4d4ff,0x86786c,.95,.35],ma:[0xb87a4c,0xf4cfa0,0,0,0xfff0dc,2.6,-3,6,5.5,0xffeedd,0x9a5a3a,1.1,.4]};
const DEF={
abre:{s:'merc',c:[-.05,1.4,7.2,-.12,1.05,0],d:[0,1.4,6.9,-.08,1.05,0],p:'puxa',x:'shock'},
puxa:{s:'merc',c:[-.05,1.5,7.6,-.05,1.12,0],d:[.05,1.45,7.0,.0,1.1,0],p:'puxa',x:'worry',N:[-.72,2.1,.2,.52]},
levanta:{s:'merc',c:[0,1.45,7.2,.05,1.1,0],d:[.05,1.4,6.8,.08,1.12,0],p:'puxa',x:'shock'},
murcha:{s:'merc',c:[.2,1.5,7.9,.34,1.18,0],d:[.28,1.5,7.5,.36,1.16,0],p:'panic',x:'worry',N:[-.6,2.1,.2,.52]},
espirra:{s:'merc',c:[-.1,1.45,7.1,-.02,1.1,0],d:[-.05,1.4,6.3,.02,1.12,0],p:'abre',x:'shock'},
escolha:{s:'merc',c:[.1,1.5,7.6,.12,1.2,0],d:[.12,1.45,7.2,.14,1.2,0],p:'hips',x:'worry'},
vent:{s:'merc',c:[.2,1.45,6.9,.24,1.2,0],d:[.24,1.45,6.6,.26,1.22,0],p:'venta',x:'smug'},
ar:{s:'merc',c:[.1,1.5,7.7,.12,1.2,0],d:[.12,1.5,7.4,.12,1.22,0],p:'shrug',x:'worry',N:[.86,1.5,.35,.52]},
sol:{s:'merc',c:[0,1.25,8.2,-.34,1.38,0],d:[-.06,1.3,8.0,-.36,1.42,0],p:'hips',x:'flat',N:[.5,2.85,-.2,.46]},
venus:{s:'vn',c:[-.1,1.4,7.4,0,1.25,0],d:[0,1.4,6.8,0,1.22,0],p:'panic',x:'happy'},
nuvem:{s:'vn',c:[.3,1.5,9.2,0,1.72,0],d:[-.1,1.4,8.9,0,1.72,0],p:'shrug',x:'worry',N:[-.9,1.75,.3,.55]},
praia:{s:'vn',c:[.05,1.55,5.9,0,1.42,0],d:[0,1.55,5.4,0,1.45,0],p:'shrug',x:'angry'},
urano:{s:'ur',c:[-.2,1.7,8.0,.0,1.45,0],d:[.1,1.65,7.6,0,1.45,0],p:'abre',x:'flat',N:[-.82,2.0,.2,.5]},
lanche:{s:'ur',c:[.1,1.6,6.6,0,1.28,0],d:[0,1.55,6.1,0,1.28,0],p:'pao',x:'worry'},
plutao:{s:'plu',c:[.2,1.6,7.9,0,1.4,0],d:[-.05,1.55,7.5,0,1.38,0],p:'frio',x:'worry',N:[.84,1.9,.1,.5]},
solta:{s:'plu',c:[-.1,1.6,7.4,-.05,1.2,0],d:[0,1.5,7.0,-.05,1.12,0],p:'abre',x:'shock'},
marte:{s:'ma',c:[.1,1.5,7.2,0,1.22,0],d:[0,1.45,6.6,0,1.24,0],p:'hips',x:'smug'},
uv:{s:'ma',c:[-.1,1.5,8.2,0,1.42,0],d:[.1,1.45,7.7,0,1.4,0],p:'panic',x:'shock',N:[.84,2.15,.1,.5]},
frio:{s:'ma',c:[.05,1.55,6.0,0,1.38,0],d:[0,1.55,5.6,0,1.4,0],p:'frio',x:'shock'},
escudo:{s:'ma',c:[.1,1.6,8.4,0,1.55,0],d:[0,1.55,8.0,0,1.55,0],p:'hips',x:'happy',N:[.98,1.7,.35,.52]},
fim:{s:'ma',c:[.05,1.55,7.4,0,1.38,0],d:[0,1.55,6.9,0,1.38,0],p:'tubo',x:'happy',N:[.98,1.7,.35,.52]}};
const SH=L.map(l=>({k:l.k,...DEF[l.k]}));
const st=L.map((l,i)=>i?l.t-.12:0);st.push(D.frames/D.fps);const at=k=>st[L.findIndex(l=>l.k==k)];
const TS=at('levanta')+.42,TE=at('espirra')+.38,TV=at('escolha')+.95,TX=at('solta')+1.12;
window.draw=(f,cover)=>{const t=f/D.fps;let i=0;while(i<SH.length-1&&t>=st[i+1])i++;const s=SH[i],a=t-st[i],du=st[i+1]-st[i];
 const u=cl(a/du),k=s.k,sc=s.s,env=(D.env[f]||0)*.6+(D.env[f+1]||0)*.4,e=u*(1.6-.6*u),is=(...l)=>l.includes(k);
 for(const n in sets)sets[n].visible=n==sc;const wz=L[i].w!='n',on=t>=L[i].t-.03&&t<L[i].t+L[i].d,talkZ=wz&&on,talkN=!wz&&on;
 for(const q of[...FL_,...FM,duck,EA,AT,PT,IS,CH,...QJ,...QP,...QG,GS,PRo,CXt,JT,GT,VN,AC,LAN,...UV])q.visible=false;FOG.intensity=0;scf.visible=false;HG.visible=true;lamp.intensity=.5;
 Z.visible=!!s.p;N.visible=!!s.N&&!cover;if(N.visible){N.position.set(...s.N.slice(0,3));N.scale.setScalar(s.N[3])}
 Z.scale.setScalar(1);Z.position.set(0,0,0);Z.rotation.set(0,0,0);
 let x=E_[s.x||'flat'],p=P[s.p||'idle'],shk=0,lk=[0,.05],pe=0,gel=0;
 MN.visible=t>TE+.08;{const g=ss(TE+.08,TE+.5,t);MN.scale.set(1,mix(.5,1,g),1);MN.position.y=.44*(1-g)}
 const gruda=t<TX; /* cadeira nas costas ate Plutao */
 if(sc=='merc'){
  SO.rotation.y=t*.06;GL2.scale.setScalar(15+1.2*Math.sin(t*2.3));
  const pu_=ss(0,TS,t),solt=ss(TS,TS+.35,t),X=mix(.06,.34,pu_)-.1*solt;pe=1-solt;Z.position.set(X+(pe>.5?.03*Math.sin(t*15):0),mix(-.2,-.06,pu_)*pe+.16*Math.sin(cl((t-TS)/.4)*3.14),mix(0,.1,pu_));
  const ry=is('abre','puxa')?mix(.95,1.05,u):k=='levanta'?mix(1.05,.5,ss(.5,1.2,a)):k=='murcha'?mix(.5,.35,u):k=='espirra'?mix(.35,.12,ss(0,.3,a)):is('escolha')?.1:k=='vent'?-.5:k=='sol'?-.3:-.05;Z.rotation.y=ry;Z.rotation.x=.12*pe;Z.rotation.z=-.05*pe+.02*Math.sin(t*9)*pe;
  if(is('abre','puxa')){shk=.006;lk=[-.6+.2*Math.sin(t*3),-.15]}if(k=='levanta'){lk=a<.5?[.2,.2]:[-.8,.1];p=a>.5?P.abre:p}if(k=='murcha'){lk=[.75,.55]}
  sol_(1.02,0,-1.0,cl(.12*ss(1,at('murcha'),t)+.88*ss(at('murcha')+.05,at('murcha')+1.2,t)),t);
  CXt.visible=PRo.visible=true;CXt.position.set(1.0,0,.4);CXt.rotation.y=-.3;const inc=ss(2,TE,t)*(1-ss(TE,TE+.35,t)),tr_=t>TE-.7&&t<TE+.5?1:0;PRo.position.set(1.0+.012*Math.sin(t*50)*tr_,.77,.4);PRo.rotation.set(0,-.3,1.0*ss(TE-.3,TE,t)*(1-ss(TE+.9,TE+1.3,t)));PRo.scale.set(1+.5*inc-.3*ss(TE,TE+.6,t),1+.12*inc,1+.9*inc-.45*ss(TE,TE+.6,t));
  if(t>TE&&t<TE+.75){Z.updateMatrixWorld(true);PRo.updateMatrixWorld(true);const A=PRo.localToWorld(V(0,.36,0)),B=Z.localToWorld(V(.05,.95,.42)),v0=ss(.45,.75,t-TE),v1=ss(0,.12,t-TE),q=[];for(let j=0;j<=8;j++){const v=mix(v0,v1,j/8)+.0001*j;q.push(A.clone().lerp(B,v).add(V(0,.13*Math.sin(v*3.14)+.02*Math.sin(v*14-t*30),.16*Math.sin(v*3.14))))}JT.visible=v1-v0>.05;JT.geometry.dispose();JT.geometry=new T.TubeGeometry(new T.CatmullRomCurve3(q),40,.065*(1-.5*v0),10);
   GT.visible=true;for(let j=0;j<40;j++){const v=(t-TE-.1)/.75,an=-2.2+3.2*h2(j,1),r=v>0?(.02+.03*h2(j,2))*(1-v):0;sety(GT,j,B.x+Math.cos(an)*(.2+.5*h2(j,3))*v,B.y-.12+Math.sin(an)*.35*v-.5*v*v,B.z-.05-.35*v,r,r,r)}GT.instanceMatrix.needsUpdate=true}
  if(k=='espirra'){lk=[.4,-.5];shk=a>.38&&a<.8?.02:0;p=a<.38?P.panic:P.abre;Z.position.x-=.05*ss(.38,.55,a)}
  if(t>TV){VN.visible=true;const g=pop(t-TV);VN.position.set(-.94,0,.5);VN.scale.setScalar(g+.001);VN.rotation.y=.75;VP.rotation.z=t*17}
  if(k=='escolha'){lk=a<1?[0,-.3]:[-.7,-.1];Z.position.x+=.04*ss(.7,1.2,a)}
  if(is('vent','ar','sol'))Z.position.x+=.04;
  if(k=='vent'){lk=a<1.2?[-.7,-.1]:[-.55+.25*Math.sin(t*8),.1];x=a<1.25?E_.smug:E_.shock}
  if(k=='ar'){AC.visible=true;AC.position.set(.82,2.0+.02*Math.sin(t*2),.2);AC.scale.setScalar(pop(a-.05)*.85+.001);Z.position.x-=.42;lk=[.6,.2];x=E_.angry}
  if(k=='sol'){lk=[.5,.35];Z.position.x+=.08;CXt.visible=PRo.visible=false}}
 if(sc=='vn'){NU.forEach((q,j)=>{const[X,Y,Z_]=q.userData;q.position.set(((X+t*.35+3.5+70)%7)-3.5,Y+.05*Math.sin(t+j),Z_)});RA.forEach((r,j)=>{r.g.visible=k=='nuvem';if(!r.g.visible)return;const ok=j==6,y1=ok?mix(2.9,.12,ss(du*.45,du*.62,a)):3.35;link(r.a,V(r.x,4.7,-.75),V(r.x,y1,-.75),ok?.045:.035);r.pk.forEach((e_,m)=>{const v=(m/4+t*.7+j*.13)%1;e_.position.set(r.x,mix(4.7,y1,v),-.7)})});
  if(k=='venus'){const q=cl(a/.42);Z.position.y=2.2*(1-q*q)+(q>=1?.1*Math.sin(cl((a-.42)/.25)*3.14):0);shk=a>.42&&a<.65?.03:0;p=q<1?P.fall:P.abre;Z.rotation.y=.35}
  if(k=='nuvem'){Z.position.x=.0;Z.rotation.y=.3;lk=[.2,.9]}if(k=='praia'){Z.rotation.y=.28+.06*Math.sin(t*5);lk=[0,.05]}}
 if(sc=='ur'){UP_.forEach(g=>{const d=g.userData;g.position.set(((d.x+t*d.v+10+80)%20)-10,d.y,d.z)});Z.rotation.y=k=='urano'?.4:-.25;Z.position.y=.03;if(k=='urano'){lk=[-.4+.2*Math.sin(t),.5]}if(k=='lanche'){lk=[0,-.7]}}
 if(sc=='plu'){CR.rotation.y=t*.05;duck.visible=true;duck.position.set(-.98,.08,-.1);duck.rotation.set(0,.25,0);duck.scale.setScalar(.95);gel=ss(at('plutao')+.6,at('plutao')+2.4,t);Z.rotation.y=k=='plutao'?.42:mix(.42,.0,ss(1.2,1.6,a));if(k=='plutao'){shk=.0;Z.position.x=.012*Math.sin(t*55);lk=[.3,.2]}else{Z.position.x=(t<TX?.02*Math.sin(t*60):0)+.2*ss(1.1,1.5,a);lk=t<TX+.15?[-.5,.1]:[-.7,-.2];x=t<TX+.6?E_.shock:E_.happy;Z.position.y=.12*Math.sin(cl((t-TX)/.5)*3.14)}}
 if(sc=='ma'){const uvo=is('uv','frio','escudo','fim');Z.rotation.y=k=='marte'?.12*Math.sin(t*1.4):0;
  if(uvo)UV.forEach((g,j)=>{const v=(h2(j,1)+t*.85)%1,sd_=j%2?1:-1,cob=is('escudo','fim');const X0=cob?-1.7+j*.18:sd_*(.72+.95*h2(j,2)),Z_=cob?-.95-1.2*h2(j,3):-.5-1.4*h2(j,3);let Y=mix(4.3,.5,v);if(k=='uv'&&a<du*.42)return;g.visible=true;g.position.set(X0+(1-v)*-.5,Y,Z_);g.rotation.z=.13;g.scale.setScalar(1);if(cob){const lim=3.0-.55*Math.max(0,(X0-.0)**2);if(Math.abs(X0)<1.25&&Y<lim+.45){const w=(lim+.45-Y);g.position.set(X0+Math.sign(X0||1)*w*1.1,lim+.45+w*.55,Z_);g.rotation.z=Math.sign(X0||1)*2.2;g.scale.setScalar(Math.max(.01,1-w*.8))}}});
  if(k=='marte'){lk=[.3*Math.sin(t*1.2),.05]}
  if(k=='uv'){const q=a>du*.42;x=q?E_.shock:E_.smug;p=q?P.panic:P.hips;lk=q?[.7*Math.sin(t*5),.4]:[.4,.3];if(q){Z.position.x=.09*Math.sin(t*6);Z.position.y=.05*Math.abs(Math.sin(t*9));shk=.004}}
  if(k=='frio')lk=[.3*Math.sin(t*4),-.1];
  if(is('escudo','fim')){const q=k=='escudo'?ss(0,.45,a):1;sol_(.72,mix(2.6,0,q),-.35,0,t,2.98);GS.scale.set(1.45,1,1.45);GS.position.x=.72;gsP.scale.set(.7,1,.7);gsC.position.x=-.42;gsT.position.x=-.42;PRo.visible=true;if(k=='escudo'){PRo.position.set(-.98,.62+.04*Math.sin(t*3),.35);PRo.rotation.set(0,.2,.08*Math.sin(t*4));PRo.scale.setScalar(1.7*pop(a-du*.6)+.001);lk=[-.2,.3]}else{const w=.06*Math.sin(t*16)*(a<du-1.7?1:0);p=p.map((v,j)=>j==1?[v[0],v[1]+w,v[2]]:v);const h=Z.localToWorld(V(-.52,1.2+w,.66));PRo.position.copy(h);PRo.rotation.set(0,.15,Math.PI-.25);PRo.scale.set(.8,1,.45);lk=a<du-1.75?[-.5,-.3]:[0,.05];x=a<du-1.75?E_.worry:E_.happy;if(a>=du-1.75)p=p.map((v,j)=>j==2?P.you[2]:j==3?P.you[3]:j==5?2:v)}}}
 if(!is('escudo','fim')){GS.scale.set(1,1,1);gsP.scale.set(1,1,1)}
 if(cover){p=P.panic;x=E_.shock;Z.position.set(.25,0,.1);Z.rotation.y=.55;lk=[-.4,.1]}
 const cp=s.c.map((v,j)=>mix(v,s.d[j],e)),po=V(cp[0],cp[1],cp[2]),lo=V(cp[3],cp[4],cp[5]);if(cover){po.set(0,1.6,7.6);lo.set(-.02,1.42,0)}if(i&&!is('sol'))po.lerp(lo,.1*Math.exp(-a*7));
 po.x+=Math.sin(t*61)*shk+Math.sin(t*.9)*.03;po.y+=Math.cos(t*53)*shk+Math.sin(t*.7)*.02;cam.position.copy(po);cam.up.set(0,1,0);cam.lookAt(lo);cam.updateMatrixWorld();sky.position.copy(cam.position);
 const c=CFP[sc];U.a.value.set(c[0]);U.b.value.set(c[1]);U.s.value=c[2];U.n.value=c[3];U.t.value=t;U.be.value=0;key.color.set(c[4]);key.intensity=c[5];key.position.set(c[6],c[7],c[8]);key.target.position.set(0,1,0);hemi.color.set(c[9]);hemi.groundColor.set(c[10]);hemi.intensity=c[11];S.environmentIntensity=c[12];S.fog=sc=='vn'?FV:sc=='ma'?FMa:null;rim.color.set(sc=='merc'?0xffc070:0xa8c0ff);rim.intensity=sc=='merc'?3.2:1.2;nl.distance=3;
 const en=ss(0,.16,a);p=p.map((q,j)=>Array.isArray(q)?q.map((v,m)=>mix(P.idle[j][m],v,i?.35+.65*en:1)):q);arms(p,t,shk>.015);
 const b_=Math.sin(t*2.4)*.012;body.scale.set(1-b_*.5,1+b_,1);AR.forEach(A=>{A.sh.position.x=A.s*.34});HD.position.y=1.72+b_*1.5+(talkZ?env*.03:0);
 HD.rotation.set(-lk[1]*.2+(talkZ?Math.sin(t*6)*.025:0),lk[0]*.42+Math.sin(t*1.1)*.03,Math.sin(t*1.7)*.03);if(is('abre','puxa'))HD.rotation.y=-Z.rotation.y*.62+.1*Math.sin(t*3);if(k=='levanta')HD.rotation.y=mix(-Z.rotation.y*.62,HD.rotation.y,ss(.7,1.2,a));
 LG.forEach(l=>{const fal=k=='venus'&&a<.42,no=Z.position.y>0?0:-Z.position.y;l.b.position.set(l.s*(.22+.1*pe),.09+no,.07+.1*pe*l.s);l.b.rotation.x=fal?.4:0;link(l.a,V(l.s*.18,.56,0),V(l.b.position.x,l.b.position.y+.06,l.b.position.z-.03),.145)});
 const bl=(t*.37+.13)%1<.045||(t*.61+.4)%1<.03?.1:1;eyes.forEach(([g,q])=>{g.scale.y=x.e*(i==0&&a<.3?1:bl);g.scale.x=mix(1,x.e,.5);q.position.set(lk[0]*.045,cl(lk[1],-1,1)*.045,0)});brows.forEach((q,j)=>{const m=j?1:-1;q.position.y=.215+x.b+(talkZ?env*.012:0);q.rotation.z=Math.PI/2+m*x.r});
 mouth(x.w*(talkZ?1-env*.18:1),x.s,talkZ?.012+env*.12:x==E_.shock?.07:x==E_.happy?.05:0);cheek.forEach(q=>q.visible=false);
 Z.updateMatrixWorld(true);
 /* cadeira e fios */
 plM_.color.set(0xff2f86).lerp(new T.Color(0x9fdcff),gel*.8);teM.color.set(0xffffff).lerp(new T.Color(0xbfe4ff),gel*.7);ICE.visible=gel>.02;ICE.scale.set(1,1,1);ICE.children.forEach(q=>{if(q.geometry.type=='ConeGeometry')q.scale.setScalar(gel+.001)});
 if(sc!='ma'){CH.visible=true;CH.scale.setScalar(1);if(gruda){CH.position.copy(Z.position);CH.quaternion.copy(Z.quaternion);const bal=sc=='merc'&&t>TS?.05*Math.exp(-(t-TS)*2)*Math.sin((t-TS)*18):0;CH.rotateX(bal)}
  else{const q=cl((t-TX)/.62),b2=t-TX-.62;CH.position.set(mix(0,-.5,q),mix(0,-.06,q)+.16*Math.sin(q*3.14)+(b2>0?.09*Math.abs(Math.sin(b2*9))*Math.exp(-b2*4):0)+.0,mix(0,-.55,q));CH.rotation.set(.0,mix(.42,.55,q),b2>0?.05*Math.sin(b2*22)*Math.exp(-b2*4):-.1*Math.sin(q*3.14));}
  CH.updateMatrixWorld(true);
  QA.forEach((v,j)=>{const A=CH.localToWorld(V(...v)),br=TS+(j%4)*.07;if(sc=='merc'&&t<br){const B=V(...QB[j]);fioQ(j,A,B,.075,.1,.05+.22*A.distanceTo(B)*(1-.6*ss(0,TS,t))*(.6+.4*h2(j,8)),mix(.7,.3,ss(0,TS,t)));QP[j].visible=true;QP[j].position.copy(B);QP[j].scale.set(.2,.035,.16)}
   else{const w=t<TX&&gel<.5?1:0,l_=QL[j]*(sc=='merc'?ss(br,br+.25,t)*.3+.7:1),B=A.clone().add(V((.05*Math.sin(t*3+j)+(sc=='venus'?.0:0))*w,-l_,.02));const cai=!gruda?Math.max(0,.05-B.y):0;B.y+=cai;fioQ(j,A,B,.05,.04,0,.62);QG[j].visible=true;QG[j].position.copy(B);if(sc=='merc'){QP[j].visible=true;QP[j].position.set(...QB[j]);QP[j].scale.set(.2,.04,.16);const g=j;/* resto grudado no chao */}}})}
 if(k=='lanche'){LAN.visible=true;LAN.position.copy(Z.localToWorld(V(0,.92,.72)));LAN.rotation.set(.35,-.25,.04*Math.sin(t*5));LAN.scale.setScalar(.78)}
 if(N.visible){nl.intensity=.4;N.position.y+=Math.sin(t*2.3)*.04;N.lookAt(mix(N.position.x,cam.position.x,.8),cam.position.y,cam.position.z);N.rotation.z+=Math.sin(t*1.9)*.07;nb.forEach((q,j)=>{const v=talkN?.02+env*.075*(.5+.5*Math.sin(t*31+j*1.7)):.012;q.scale.set(.02,v,.012)});const q=(t*.43)%1<.04?.15:1;ne.forEach(m=>m.scale.y=.045*q)}else nl.intensity=0;nl.position.set(0,0,.5);
 R.render(S,cam);o.drawImage(R.domElement,0,0,W,H);
 const vg=o.createRadialGradient(W/2,H*.45,H*.3,W/2,H*.5,H*.72);vg.addColorStop(0,'rgba(5,3,25,0)');vg.addColorStop(1,'rgba(5,3,25,.22)');o.fillStyle=vg;o.fillRect(0,0,W,H);
 if(cover){txt(cover[0],W/2,290,`900 ${cover[2]||140}px Poppins`,'#fff',30);txt(cover[1],W/2,460,`900 ${cover[3]||150}px Poppins`,'#ffd23d',32);return}
 if(t<3.4)qbox(t,t<.3?mix(.92,1,ss(0,.3,t)):1-ss(3.2,3.4,t)*.999);
 const A_='#0f9a78',B_='#2a6ae0',op=(kk,sel)=>opv(kk,sel,A_,B_);
 if(k=='escolha')op(pop(t-TV),-1);if(k=='vent')op(1,0);if(k=='ar')op(1,1);
 if(k=='vent'&&a>1.3)pill('VENTO: ZERO',455,pop(a-1.3),'#ff3d5a',50);if(k=='ar'&&a<1.7)pill('SEM AR, SEM VENTO',455,pop(a-.3)*(1-ss(1.6,1.7,a)*.999),'#ff3d5a',50);
 if(k=='sol'){pv.copy(SOL).project(cam);const X=(pv.x+1)*W/2,Y=(1-pv.y)*H/2;pv.copy(SOL).add(V(0,5,0)).project(cam);const r=Y-(1-pv.y)*H/2,g=pop(a-.5);if(g>0){o.save();o.translate(X,Y);o.scale(g,g);o.fillStyle='rgba(200,70,10,.88)';o.beginPath();o.arc(0,0,r/2.58,0,7);o.fill();o.rotate(t*.6);o.strokeStyle='#fff';o.lineWidth=8;o.setLineDash([26,18]);o.beginPath();o.arc(0,0,r/2.58,0,7);o.stroke();o.restore();txt('NA TERRA',X,Y+14,`900 ${36*g}px Poppins`,'#fff',9)}if(a>1.4)txt('EM MERCÚRIO',X+20,Y-r-34,`900 ${54*pop(a-1.4)}px Poppins`,'#ffd23d',16);if(a>2.0)pill('2,5 VEZES MAIS LARGO',275,pop(a-2.0),'#d8501a',58)}
 if(k=='nuvem'){if(a>du*.5)pill('SÓ 10% DA LUZ',650,pop(a-du*.5),'#8a4a10',62)}
 if(k=='urano'){const T1=du*.42;if(a>T1){pill('1 MINUTO DA NOSSA LUZ',250,pop(a-T1),'#0f6a8a',58);if(a>T1+.75)pill('LEVA 6 HORAS',365,pop(a-T1-.75),'#ff3d5a',70)}rel(845,640,120,a>T1?(a-T1)*2.4:0,pop(a-T1+.2))}
 if(k=='plutao'){pill('PLANETA-ANÃO',250,pop(a-.75),'#5a4a9a',54);if(a>du*.62)pill('MAIS DE 1 DIA!',370,pop(a-du*.62),'#ff3d5a',72)}
 if(k=='uv'){const T1=du*.42;if(a<T1)pill('LUZ: MENOS DA METADE',270,pop(a-.9),'#c87a1a',58);else{big('ATÉ 7x MAIS',310,pop(a-T1-.05),'#ffd23d',128);if(a>T1+.6)txt('RAIOS UV MAIS PERIGOSOS',W/2,400,'800 50px Poppins','#fff',14)}}
 if(k=='escudo'&&a>du*.6)pill('PROTETOR, SEMPRE!',250,pop(a-du*.6),'#e0601a',66);
 if(k=='fim'){const f0=du-1.75;if(a>.35&&a<f0-.1)pill('SEGUE O ZÉ',270,pop(a-.4)*(1+.03*Math.sin(t*7)),'#ff3d5a',78);if(a>=f0)op(pop(a-f0),0)}
 captions(i,t)};
const FV=new T.Fog(0xf6d488,9,44),FMa=new T.Fog(0xf0c898,14,60);
function opv(k,sel,ca,cb){if(k<=0)return;o.save();o.translate(W/2,285);o.scale(k,k);[[['VENTILADOR'],-1,ca],[['AR-','CONDICIONADO'],1,cb]].forEach(([l,d,c],i)=>{const on=sel==i,z=sel<0||on?1:.86;o.save();o.translate(d*244,0);o.scale(z*(on?1.04:1),z*(on?1.04:1));o.globalAlpha=sel<0||on?1:.55;o.fillStyle=c;o.strokeStyle='#fff';o.lineWidth=on?12:7;o.beginPath();o.roundRect(-200,-66,400,132,36);o.fill();o.stroke();o.fillStyle='#fff';o.textAlign='center';if(l.length==1){o.font='900 52px Poppins';o.fillText(l[0],0,18,360)}else{o.font='900 44px Poppins';o.fillText(l[0],0,-6,360);o.fillText(l[1],0,42,360)}o.restore()});txt('ou',0,16,'900 46px Poppins','#ffd23d',14);o.restore()}
function rel(x,y,r,h,k){if(k<=0)return;o.save();o.translate(x,y);o.scale(k,k);o.fillStyle='#fff';o.strokeStyle='#0a0722';o.lineWidth=14;o.beginPath();o.arc(0,0,r,0,7);o.fill();o.stroke();o.fillStyle='#0a0722';for(let i=0;i<12;i++){o.save();o.rotate(i*Math.PI/6);o.fillRect(-4,-r+12,8,18);o.restore()}h=Math.min(6,h);for(const[a,l,w,c]of[[h*Math.PI/6,.5,16,'#0a0722'],[h*Math.PI*2,.76,10,'#ff3d5a']]){o.save();o.rotate(a);o.strokeStyle=c;o.lineCap='round';o.lineWidth=w;o.beginPath();o.moveTo(0,0);o.lineTo(0,-r*l);o.stroke();o.restore()}o.restore()}
window.shots=st;draw(0);window.ready=true;
