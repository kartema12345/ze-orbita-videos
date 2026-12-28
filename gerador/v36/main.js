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
function qbox(a,k){o.save();o.translate(W/2,205);o.scale(k,k);o.shadowColor='rgba(5,3,25,.45)';o.shadowBlur=26;o.shadowOffsetY=8;o.fillStyle='#fff';o.beginPath();o.roundRect(-405,-84,810,206,42);o.fill();o.shadowColor='transparent';o.fillStyle='#ff3d5a';o.beginPath();o.roundRect(-215,-122,430,72,36);o.fill();o.textAlign='center';o.fillStyle='#fff';o.font='800 38px Poppins';o.fillText('PERGUNTA DO DIA',0,-72);o.fillStyle='#1c1440';o.font='900 52px Poppins';o.fillText('E se a Terra',0,22,750);o.fillText('tivesse duas Luas?',0,90,750);o.restore()}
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

const agM=new T.ShaderMaterial({transparent:true,uniforms:{t:{value:0},bh:{value:0},c1:{value:new T.Color()},c2:{value:new T.Color()},rf:{value:new T.Color()},rx:{value:0},fo:{value:1}},vertexShader:`varying vec3 w;varying float h;uniform float t,bh;void main(){vec3 p=position;float a=.055*sin(p.x*1.5+t*2.2)+.045*sin(p.z*2.1-t*1.9+p.x*.6)+.03*sin(p.x*3.7-p.z*2.9+t*3.1);float g=exp(-pow(p.x-1.,2.)/70.-pow(p.z+17.,2.)/26.);h=a;p.y+=a*(1.+smoothstep(4.,24.,-p.z)*2.)+bh*g*(1.+.05*sin(p.x*2.+t*4.));w=vec3(p.x,g*bh,p.z);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:`varying vec3 w;varying float h;uniform float t,rx,fo;uniform vec3 c1,c2,rf;void main(){float d=smoothstep(2.,26.,-w.z);vec3 c=mix(c1,c2,d*.75);float r=sin(w.x*4.+sin(w.z*2.6+t*1.7)*1.5)+sin(w.z*7.-t*3.+w.x*1.3);c+=.05*r*(1.-d);float s=smoothstep(.55,1.,sin(w.z*(5.-3.*d)+t*2.5+sin(w.x*1.4+t)*1.3))*exp(-pow((w.x-rx*(-w.z/40.))/(1.2+.16*-w.z),2.));c=mix(c,rf,s*.6);float f=smoothstep(.93,1.,sin(w.x*2.2+sin(w.z*1.7+t)*2.)*.5+.5)*smoothstep(.02,.1,h);c=mix(c,vec3(1.),f*.7*fo);float fg=smoothstep(.55,.95,sin(w.z*3.+w.x*.7*sin(w.x*.5)+t*5.)*.5+.5)*smoothstep(.6,3.,w.y);c=mix(c,vec3(1.),fg*.45*fo);gl_FragColor=vec4(c,.94);
#include <colorspace_fragment>
}`});
/* V36: e se a Terra tivesse duas Luas */
/* a mao direita fica sempre no cabo do remo nas cenas do barco */
const rE=[.64,.88,.2],rH=[.76,1.04,.5];
Object.assign(P,{seg:[[-.62,.84,.2],[-.62,.66,.46],rE,rH,0,0],alto:[[-.7,1.12,.1],[-.9,1.6,.22],rE,rH,0,0],ombro:[[-.62,.82,.12],[-.92,1.04,.34],rE,rH,0,0],cab:[[-.72,1.12,.2],[-.6,1.5,.42],rE,rH,0,0],apL:[[-.66,1.05,.08],[-.84,1.5,.16],rE,rH,1,0],voce:[[-.56,.9,.34],[-.36,1.0,.72],rE,rH,2,0],tchau:[[-.68,1.2,.05],[-.86,1.72,.12],rE,rH,0,0]});
const tela=(x,y,d)=>{const q=V(x/W*2-1,1-y/H*2,.5).unproject(cam).sub(cam.position).normalize();const f=cam.getWorldDirection(V(0,0,0));return cam.position.clone().addScaledVector(q,d/q.dot(f))};
const pxr=(px,d)=>px/(H/2)*d*Math.tan(16*Math.PI/180);
/* Luas com fase propria; de dia o lado escuro deixa ver o ceu */
const CRT=[...Array(26)].map((_,i)=>{const a=h2(i,1)*6.283,b=Math.acos(2*h2(i,2)-1);return[Math.sin(b)*Math.cos(a),Math.cos(b),Math.sin(b)*Math.sin(a),.07+.17*h2(i,3)**2]});
const luT=ptex((x,y,z)=>{const m=fb(x*1.5+5,y*1.5+2,z*1.5+8,4);let k=lm([238,238,240],[150,154,172],(m-.46)*6);for(const[a,b,c,s]of CRT){const d=Math.hypot(x-a,y-b,z-c)/s;if(d<1.2)k=d<.85?lm(k,[150,152,168],.5):lm(k,[255,255,255],.7*(1-(d-.85)/.35))}return k},768,384);
const mkL=()=>{const g=new T.Group();S.add(g);const u={m:{value:luT},ld:{value:V(-1,.15,.2).normalize()},dy:{value:0},br:{value:1}};const q=new T.Mesh(new T.SphereGeometry(1,56,40),new T.ShaderMaterial({transparent:true,uniforms:u,vertexShader:'varying vec2 u;varying vec3 n;void main(){u=uv;n=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`uniform sampler2D m;uniform vec3 ld;uniform float dy,br;varying vec2 u;varying vec3 n;void main(){float l=smoothstep(-.06,.3,dot(normalize(n),ld));vec3 c=texture2D(m,u).rgb;gl_FragColor=vec4(c*mix(mix(.09,1.,dy),1.12,l)*br,mix(1.,.06+.94*l,dy));
#include <colorspace_fragment>
}`}));g.add(q);const f=face(g,1,0x3a1a30);const h=glow(0xc4d4ff,5,S,0,0,0,.5);h.material.fog=false;return{g,q,u,f,h}};
const LA=mkL(),LB=mkL(); /* LA: a nossa. LB: a gemea */
/* porto: lama, casas, peixaria, estacas */
const Po=mk('porto');const mud=gnd(Po,0x9a7450,.32,0,31);mud.material.roughness=.5;
const MRa=M(0x6d4a30,.35);[[-1.7,-.9,.5],[1.9,-.2,.6],[-3.2,-4,1.2],[3.4,-3.6,1.1],[.6,1.5,.5]].forEach(([x,z,s])=>{const q=el(MRa,x,.015,z,s,.045,s*.42,Po);q.castShadow=false});
const BL_=(()=>{const g=new T.Group();g.position.set(.25,0,-2.95);Po.add(g);rb(M(0x2fb6c4,.7),3.5,2.0,2.3,.05,0,1.0,0,g);rb(M(0xd8482e,.7),3.75,.2,2.5,.06,0,2.1,0,g);for(let i=0;i<10;i++)rb(M(i%2?0xb8381f:0xe45a3a,.75),.36,.05,2.5,.02,-1.69+i*.375,2.2,0,g);plate('PEIXARIA','#ffffff',1.7,g,-.13,1.72,1.17,700,170,118,'#d8482e');for(const x of[-1.15])rb(bas(0xffe9a0),.5,.55,.03,.02,x,1.3,1.16,g);rb(M(0x7a4a2a,.8),.62,1.2,.05,.02,.7,.62,1.16,g);const fs=el(M(0xff9a3a,.5),-1.15,1.33,1.19,.17,.09,.03,g);const c=new T.Mesh(new T.ConeGeometry(.08,.14,4),fs.material);c.rotation.z=-Math.PI/2;c.position.set(-1.36,1.33,1.19);g.add(c);return g})();
const winM=bas(0xffffff);{const cs=[0xf2c14e,0xe87a5a,0x7ab87a,0xf4efe2,0x6a9ad8,0xd87aa0];for(let i=0;i<13;i++){const s=i%2?1:-1,x=s*(2.7+.9*((i/2)|0)*.9+h2(i,1)*.5)-(i%2?0:1.5),z=-6.5-h2(i,2)*7-((i/2)|0)*.7,h=2.6+2.0*h2(i,3),w=1.5+.5*h2(i,4);rb(M(cs[i%6],.8),w,h,1.5,.04,x,h/2,z,Po);const r=new T.Mesh(new T.ConeGeometry(w*.86,.8,4),M(0xb0482e,.8));r.rotation.y=Math.PI/4;r.position.set(x,h+.4,z);r.castShadow=true;Po.add(r);for(const a of[-.3,.3])rb(winM,.3,.42,.03,.01,x+a,h-.65,z+.76,Po)}
 for(const[x,z,h]of[[-1.95,-1.5,1.7],[2.15,-1.3,3.1]]){const c=cy(wood,Po);link(c,V(x,-.2,z),V(x,h,z),.085);const w=cy(whi,Po);link(w,V(x,h-.35,z),V(x,h-.1,z),.09)}
 const b=el(redM,1.35,.17,-.75,.21,.21,.21,Po);b.userData.b=1;Po.userData.boia=b;const w=new T.Mesh(new T.TorusGeometry(.205,.03,8,30),whi);w.rotation.x=1.4;b.add(w);w.scale.setScalar(4.9);w.material=whi}
/* mar */
const AG=new T.Mesh((()=>{const g=new T.PlaneGeometry(80,60,200,160);g.rotateX(-Math.PI/2);g.translate(0,0,-22);return g})(),agM);AG.renderOrder=3;S.add(AG);
/* barquinho e remo */
const BA=new T.Group();S.add(BA);{const hu=(m,k)=>{const q=new T.Mesh(new T.SphereGeometry(1,48,20,0,6.2832,Math.PI/2,Math.PI/2),m);q.scale.set(1.12*k,.58*k,.7*k);q.castShadow=q.receiveShadow=true;BA.add(q)};hu(M(0xffc21f,.5,{side:2}),1);hu(M(0x9a5a2a,.9,{side:2}),.93);const r=new T.Mesh(new T.TorusGeometry(1,.055,10,60),whi);r.rotation.x=Math.PI/2;r.scale.set(1.12,.7,1);r.castShadow=true;BA.add(r);const f=new T.Mesh(new T.TorusGeometry(1,.035,10,60),redM);f.rotation.x=Math.PI/2;f.scale.set(1.09,.68,1);f.position.y=-.16;BA.add(f)}
const RE=new T.Group();S.add(RE);{link(cy(wood,RE),V(0,-.95,0),V(0,.2,0),.035);const p=rb(M(0xff3d5a,.5),.24,.5,.05,.022,0,-1.12,0,RE);rb(whi,.245,.09,.055,.02,0,-.98,0,RE)}
/* peixe */
const PX=new T.Group();S.add(PX);{const m=M(0xff8a2a,.4);el(m,0,0,0,.2,.12,.08,PX);const c=new T.Mesh(new T.ConeGeometry(.11,.18,4),m);c.rotation.z=-Math.PI/2;c.position.x=-.25;c.scale.z=.4;PX.add(c);for(const s of[-1,1]){el(ew,.1,.03,s*.065,.035,.035,.02,PX);el(pu,.115,.03,s*.08,.018,.018,.012,PX)}}
const GO=new T.InstancedMesh(new T.SphereGeometry(1,10,8),M(0xd4f4ff,.1,{emissive:0x4ab4e0,emissiveIntensity:.5}),70);GO.frustumCulled=false;S.add(GO);
/* espaco: trilhas, mare, setas */
const Es=mk('esp');const orb_=(r,c)=>{const p=[];for(let i=0;i<=120;i++){const a=i/120*6.2832;p.push(V(...oP(r,a)))}const q=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(p),160,.014,6),bas(c,{transparent:true,opacity:.6}));S.add(q);return q};
function oP(r,a){return[r*Math.cos(a),1.15+r*Math.sin(a)*.8,-r*Math.sin(a)*.6]}
const O1=orb_(1.72,0xc8d0ff),O2=orb_(.86,0xffd23d);
const TD=new T.Mesh(SG,new T.MeshBasicMaterial({color:0x3ab8ff,transparent:true,opacity:.42,depthWrite:false}));S.add(TD);TD.renderOrder=4;
const seta=(c)=>{const g=new T.Group();S.add(g);const m=bas(c),a=new T.Mesh(CG,m),b=new T.Mesh(new T.ConeGeometry(1,1,24),m);g.add(a,b);g.userData.set=(A,d,l,r)=>{const D_=d.clone().normalize(),B=A.clone().addScaledVector(D_,l);link(a,A,B,r);b.position.copy(B).addScaledVector(D_,r*1.3);b.scale.set(r*2.3,r*3.2,r*2.3);b.quaternion.setFromUnitVectors(UP,D_)};return g};
const S1=seta(0xc8d0ff),S8=seta(0xffd23d);
const DEF={
abre:{s:'porto',c:[0,.75,9.1,0,.72],d:[.03,.72,8.9,0,.72],p:'alto',x:'shock'},
seco:{s:'porto',c:[.03,.72,8.9,0,.72],d:[0,.75,8.3,0,.74],p:'alto',x:'worry',N:[-1.08,1.42,.1,.46]},
tomba:{s:'porto',c:[-.05,.8,7.9,-.05,.8],d:[-.05,.78,7.5,-.08,.8],p:'seg',x:'shock'},
volta:{s:'porto',c:[0,.9,8.6,0,.75],d:[0,.95,8.9,0,.75],p:'seg',x:'worry',N:[-1.1,1.45,.1,.46]},
sobe:{s:'porto',c:[0,1.0,8.8,0,.72],d:[0,1.05,9.0,0,.7],p:'alto',x:'shock'},
telha:{s:'porto',c:[0,1.1,9.2,0,.62],d:[0,1.05,8.8,0,.62],p:'alto',x:'shock'},
escolha:{s:'porto',c:[0,1.0,8.2,0,.86],d:[0,1.0,7.9,0,.88],p:'voce',x:'worry'},
atras:{s:'porto',c:[0,1.0,7.6,0,.95],d:[0,1.0,7.3,0,.96],p:'ombro',x:'happy'},
cedo:{s:'porto',c:[0,1.0,8.4,-.05,.9],d:[0,1.0,8.1,-.05,.92],p:'ombro',x:'angry',N:[-1.0,1.5,.25,.5]},
gemea:{s:'porto',c:[0,.6,8.6,0,1.0],d:[0,.55,8.3,0,1.05],p:'cab',x:'shock'},
supo:{s:'esp',c:[0,.5,12.6,0,.5,0],d:[0,.5,12.3,0,.5,0],N:[-1.25,-.35,1,.62]},
larga:{s:'porto',c:[0,.6,8.8,0,1.1],d:[0,.55,8.6,0,1.15],p:'cab',x:'worry'},
oito:{s:'esp',c:[0,.5,12.6,0,.5,0],d:[0,.5,12.3,0,.5,0],N:[-1.2,-.8,1,.58]},
peixe:{s:'porto',c:[0,1.0,8.8,-.06,.72],d:[0,1.0,8.5,-.06,.74],p:'alto',x:'shock'},
dez:{s:'esp',c:[0,.5,12.6,0,.5,0],d:[.2,.6,12.4,0,.5,0],N:[1.15,-.85,1,.58]},
cinco:{s:'porto',c:[0,.6,9.0,0,1.05],d:[0,.6,8.7,0,1.08],p:'cab',x:'happy',N:[-1.02,1.35,.2,.48]},
dormir:{s:'porto',c:[0,1.0,7.7,0,.92],d:[0,1.0,7.3,0,.95],p:'ombro',x:'sleep'},
testes:{s:'esp',c:[0,.5,12.6,0,.5,0],d:[-.2,.6,12.4,0,.5,0],N:[-1.15,-.85,1,.58]},
fuga:{s:'esp',c:[0,.5,12.6,0,.5,0],d:[0,.5,12.5,0,.5,0]},
tchau:{s:'porto',c:[0,.7,8.7,0,1.0],d:[0,.65,8.4,0,1.02],p:'tchau',x:'shock'},
tarde:{s:'porto',c:[0,.8,8.4,-.05,.98],d:[0,.8,8.1,-.05,.98],p:'cab',x:'worry',N:[-1.02,1.5,.2,.5]},
fim:{s:'porto',c:[0,1.0,8.0,0,.9],d:[0,1.0,7.6,0,.92],p:'voce',x:'happy'}};
const SH=L.map(l=>({k:l.k,...DEF[l.k]}));
const st=L.map((l,i)=>i?l.t-.12:0);st.push(D.frames/D.fps);const at=k=>st[L.findIndex(l=>l.k==k)],fe=k=>st[L.findIndex(l=>l.k==k)+1];
/* tudo que e agua, barco e hora do dia vem do tempo total */
const T0=at('volta')+.25,T1=at('telha')-.1,TL=at('telha')+.62,TN=at('escolha')-.8,TF_=at('fuga');
const agua=t=>t<T0?-.35:t<T1?mix(-.35,2.72,ss(T0,T1+.25,t)):mix(mix(-.35,2.72,ss(T0,T1+.25,t)),1.35,ss(TL,TL+16,t)*.45+.55*ss(TL-.35,TL+.75,t));
const RT=2.81;
const barco=t=>{const wy=agua(t),v=ss(TL-.75,TL-.05,t),fl=wy+.2+.06*Math.sin(t*4);let y=Math.max(.56,fl);const z=-2.75*v,x=.12*v;if(t>TL-.1)y=Math.max(RT,mix(y,RT,ss(TL-.1,TL+.08,t)));y+=t>TL?.1*Math.abs(Math.sin((t-TL)*11))*Math.exp(-(t-TL)*5):0;
 const seco=mix(.12,.62,ss(-.3,T0+.1,t))+.035*Math.sin(t*7)*ss(0,.3,t),boi=.09*Math.sin(t*4.4)+.05*Math.sin(t*7.1),lev=ss(T0+.35,T0+1.3,t);let r=mix(seco,boi,lev);if(t>TL-.1)r=mix(r,-.17,ss(TL-.1,TL+.12,t))+.1*Math.sin((t-TL)*13)*Math.exp(-(Math.max(0,t-TL))*3.5)*(t>TL?1:0);return{x,y,z,r,wy}};
const YB=.95,EX=V(Math.cos(YB),0,-Math.sin(YB)),qr=new T.Quaternion(),qy=new T.Quaternion(),q2=new T.Quaternion();
const lerpC=(A,B,k)=>new T.Color(A).lerp(new T.Color(B),k);
window.draw=(f,cover)=>{const t=f/D.fps;let i=0;while(i<SH.length-1&&t>=st[i+1])i++;const s=SH[i],a=t-st[i],du=st[i+1]-st[i];
 const u=cl(a/du),k=s.k,sc=s.s,env=(D.env[f]||0)*.6+(D.env[f+1]||0)*.4,e=u*(1.6-.6*u),is=(...l)=>l.includes(k);
 for(const n in sets)sets[n].visible=n==sc;const wz=L[i].w!='n',on=t>=L[i].t-.03&&t<L[i].t+L[i].d,talkZ=wz&&on,talkN=!wz&&on;
 for(const q of[...FL_,...FM,duck,EA,AT,PT,IS,LAN,AG,BA,RE,PX,GO,LA.g,LB.g,LA.h,LB.h,LA.f,LB.f,O1,O2,TD,S1,S8])q.visible=false;FOG.intensity=0;scf.visible=false;HG.visible=true;lamp.intensity=.5;
 const po_=sc=='porto',B=barco(t),dk=ss(TN-.6,TN+2.6,t);
 Z.visible=po_;N.visible=!!s.N&&!cover;if(N.visible){N.position.set(...s.N.slice(0,3));if(po_)N.position.add(V(B.x,B.y,B.z));N.scale.setScalar(s.N[3])}
 Z.scale.setScalar(1);let x=E_[s.x||'flat'],p=P[s.p||'idle'],shk=0,lk=[0,.05];
 if(po_){
  AG.visible=B.wy>-.3;AG.position.set(0,B.wy,0);AG.scale.y=.5;agM.uniforms.t.value=t*(1);agM.uniforms.rx.value=3;agM.uniforms.bh.value=0;agM.uniforms.c1.value.copy(lerpC(0x24b8cc,0x1c4a8a,dk));agM.uniforms.c2.value.copy(lerpC(0x1476c4,0x10265c,dk));agM.uniforms.rf.value.copy(lerpC(0xffffff,0x9ab4ec,dk));agM.uniforms.fo.value=1-.75*dk;
  winM.color.copy(lerpC(0x5a7a94,0xffd870,dk));const bo=Po.userData.boia;bo.position.set(1.62,Math.max(.17,B.wy+.05+.05*Math.sin(t*3)),-.55);bo.rotation.z=B.wy>.1?.2*Math.sin(t*2.6):.5;
  qr.setFromAxisAngle(EX,-B.r);qy.setFromAxisAngle(UP,YB);BA.visible=true;BA.position.set(B.x,B.y,B.z);BA.quaternion.copy(qr).multiply(qy);
  q2.setFromAxisAngle(EX,-B.r*.62);Z.quaternion.copy(q2);Z.position.copy(V(0,-.47,0).applyQuaternion(qr)).add(BA.position);if(t<T0)Z.position.x+=.1;
  if(k=='abre'){lk=[.55*Math.sin(t*4.5),-.1];shk=.004}if(k=='seco')lk=[.5,.7];if(k=='tomba'){lk=[.3,-.6];shk=.006}
  if(k=='volta')lk=[-.7,.4];if(k=='sobe'){lk=[.4*Math.sin(t*6),-.5]}if(k=='telha'){lk=a<.62?[.2,-.6]:[.1,-.7];shk=t>TL&&t<TL+.35?.03:0;x=t<TL+.8?E_.shock:E_.worry}
  if(k=='escolha')lk=a<.9?[-.2,-.5]:[0,.05];if(k=='atras')lk=[0,0];if(k=='cedo')lk=[-.8,.15];
  if(k=='gemea'||k=='larga')lk=[.25+.3*Math.sin(t*2.4),.95];if(k=='peixe')lk=a<.5?[0,.1]:[-.65,-.5];if(k=='cinco')lk=[.35*Math.sin(t*1.6),.95];if(k=='dormir'){lk=[-.1,-.1];x=a<1.1?E_.shock:E_.sleep}
  if(k=='tchau'){lk=[-.45,.95];const w=.2*Math.sin(t*13);p=p.map((v,j)=>j==1?[v[0]+w,v[1],v[2]]:v)}if(k=='tarde')lk=a<du*.5?[-.4,.9]:[-.7,.1];
  if(k=='fim'){lk=a<du-1.75?[.1,-.45]:[0,.05];x=a<du-1.75?E_.worry:E_.happy}
  if(k=='peixe'){PX.visible=true;const v=cl((a-.35)/.75),A=V(B.x-1.75,B.wy-.2,B.z+.6),C=V(B.x-.6,B.y-.02,B.z+.78),b2=Math.max(0,a-1.1);PX.position.copy(A).lerp(C,v);PX.position.y+=1.25*Math.sin(v*3.14)+(b2>0?.16*Math.abs(Math.sin(b2*9)):0);PX.rotation.set(0,0,v<1?mix(1.1,-1.0,v):.5*Math.sin(b2*18));PX.scale.setScalar(1.25);
   duck.visible=true;duck.position.set(1.12,B.wy+.0+.04*Math.sin(t*3),-.9);duck.rotation.set(0,2.7,.1*Math.sin(t*4));duck.scale.setScalar(.85)}
  /* respingos: a agua chegando e a batida no telhado */
  const g1=t>T0+.2&&t<TL?1:0,g2=t>TL&&t<TL+.8;if(g1||g2||(k=='peixe'&&a<.9)){GO.visible=true;for(let j=0;j<70;j++){let v,X,Y,Z_,r;if(g2){v=(t-TL)/.8;const an=h2(j,1)*6.28,R_=1.0+1.1*v*h2(j,2);X=B.x+Math.cos(an)*R_;Z_=B.z+Math.abs(Math.sin(an))*R_*.8;Y=RT-.5+1.6*v*h2(j,3)-2*v*v;r=(.03+.04*h2(j,4))*(1-v)}else if(g1){v=(h2(j,1)+t*1.3)%1;const s_=j%2?1:-1;X=B.x+s_*(.95+.6*h2(j,2)*v+.2*h2(j,5));Z_=B.z+.2-1.0*h2(j,3);Y=B.wy+.7*v*(1-v)*2*h2(j,4);r=(.02+.035*h2(j,6))*(1-v)}else{v=cl(a/.9);X=B.x-1.75+(h2(j,1)-.5)*.6*v;Z_=B.z+.6;Y=B.wy+1.2*v*(1-v)*h2(j,2)*2;r=j<24?.03*(1-v):0}sety(GO,j,X,Y,Z_,r,r,r)}GO.instanceMatrix.needsUpdate=true}
 }
 if(cover){p=P.alto;x=E_.shock;lk=[.2,0]}
 const cp=s.c.map((v,j)=>mix(v,s.d[j],e)),po=V(cp[0],cp[1],cp[2]),lo=V(cp[3],cp[4],cp[5]||0);if(po_){po.sub(lo).multiplyScalar(1.07).add(lo);po.y-=.2;lo.y-=.2;po.add(V(B.x,B.y,B.z));lo.add(V(B.x,B.y,B.z))}if(cover){po.set(0,1.5,8.3);lo.set(0,1.45,0)}if(i&&!is('seco','sobe'))po.lerp(lo,.08*Math.exp(-a*7));
 po.x+=Math.sin(t*61)*shk+Math.sin(t*.9)*.03;po.y+=Math.cos(t*53)*shk+Math.sin(t*.7)*.02;cam.position.copy(po);cam.up.set(0,1,0);cam.lookAt(lo);cam.updateMatrixWorld();sky.position.copy(cam.position);
 /* Luas no ceu do porto, em pontos certos da tela */
 const poe=(Q_,X,Y,r,o_=1,lx=-1,lz=.2)=>{if(r<=0)return;Q_.g.visible=true;const d=60;Q_.g.position.copy(tela(X,Y,d));Q_.g.scale.setScalar(pxr(r,d));Q_.g.lookAt(cam.position);Q_.q.rotation.y=2.4;Q_.u.ld.value.set(lx,.18,lz).normalize();Q_.u.dy.value=1-dk;Q_.u.br.value=1.02;Q_.h.visible=dk>.2;Q_.h.position.copy(tela(X,Y,d+3));Q_.h.scale.setScalar(pxr(r,d+3)*5.2);Q_.h.material.opacity=.42*dk*o_};
 if(po_){const n=dk,ch=k=='cinco'?ss(.1,1.0,a):is('dormir','peixe')?(k=='dormir'?1:0):0,lz=mix(.2,2.6,ch),lx=mix(-1,-.35,ch);
  const pg={abre:[912,462,122],seco:[912,462,122],tomba:[912,462,122],volta:[912,462,122],sobe:[912,462,122],telha:[912,462,122],escolha:[925,470,90],atras:[925,465,90],cedo:[925,465,90],gemea:[830,400,145],larga:[800,405,160],peixe:[890,430,105],cinco:[800,425,140],dormir:[915,440,100],tchau:[830,430,140],tarde:[840,430,135],fim:[920,470,90]}[k];
  const pa={abre:[170,450,61],seco:[170,450,61],tomba:[170,450,61],volta:[170,450,61],sobe:[170,450,61],telha:[170,450,61],escolha:[160,455,45],atras:[160,450,45],cedo:[165,425,45],gemea:[330,370,72],larga:[260,440,80],peixe:[190,440,52],cinco:[300,400,70],dormir:[165,440,50]}[k];
  if(cover){pg.splice(0,3,905,560,125);pa.splice(0,3,150,570,62)}poe(LB,...pg,1,lx,lz);if(pa)poe(LA,...pa,.8,lx,lz);
  if(k=='tchau'){const v=ss(0,1,u);poe(LA,mix(300,70,v),mix(400,220,v),mix(75,22,v),.8)}if(k=='tarde'){const v=ss(0,.6,u);poe(LA,mix(70,40,v),mix(220,150,v),mix(22,0,v),.5)}
  const sus=is('cedo','gemea','larga')?0:0}
 if(!po_){const pos=(Q_,v,r,o_=.35,fc=true)=>{Q_.g.visible=true;Q_.g.position.copy(v);Q_.g.scale.setScalar(r);Q_.g.rotation.set(0,0,0);Q_.q.rotation.y=2.4;Q_.u.ld.value.set(-.5,.45,1).normalize();Q_.u.dy.value=0;Q_.u.br.value=1;Q_.f.visible=fc;Q_.f.children[2].rotation.z=is('testes','fuga')?0:Math.PI;Q_.f.children[2].position.y=is('testes','fuga')?-.38:-.14;Q_.h.visible=true;Q_.h.position.copy(v).add(V(0,0,-.4));Q_.h.scale.setScalar(r*4.4);Q_.h.material.opacity=o_};
  if(k=='supo'){terra(0,-.62,0,.5,t*.5);const v=ss(du*.18,du*.32,a),w=ss(du*.5,du*.66,a);pos(LA,V(-.0-.42*v*(1-w),2.95,0),.3);if(v>0)pos(LB,V(mix(-0,.42,v)*(1-w),mix(2.95,1.165,w),.02),.3*mix(.6,1,v));LA.f.rotation.y=.4*v}
  if(k=='oito'){const g=ss(.3,1.3,a),dg=V(1.15,2.35,0),dl=V(-1.15,3.0,0),pe_=1+.03*Math.sin(t*5);terra(.1,-.05,0,.72,t*.5);TD.visible=true;TD.position.set(.1,-.05,0);const dr=dg.clone().sub(TD.position).normalize();TD.quaternion.setFromUnitVectors(UP,dr);TD.scale.set(.76,mix(.78,1.18,g)*pe_,.76);pos(LB,dg,.42);pos(LA,dl,.3);S1.visible=S8.visible=true;const dq=dl.clone().sub(TD.position).normalize();S1.userData.set(TD.position.clone().addScaledVector(dq,.95).add(V(0,0,.3)),dq,.22*pop(a-.5)+.01,.035);S8.userData.set(TD.position.clone().addScaledVector(dr,1.24).add(V(0,0,.3)),dr,.52*pop(a-1.0)*pe_+.01,.12);if(a<1)S8.visible=false;if(a<.5)S1.visible=false}
  if(is('dez','testes','fuga')){O1.visible=O2.visible=true;O1.material.opacity=O2.material.opacity=.6;terra(0,1.15,0,.3,t*.8);
   if(k=='dez'){const d=9.65*cl((a-.15)/(du*.62))+27.3*0+ (a>du*.62+.15?(a-du*.62-.15)*4:0);pos(LB,V(...oP(.86,.5+d/9.65*6.2832)),.2);pos(LA,V(...oP(1.72,2.2+d/27.3*6.2832)),.2)}
   if(k=='testes'){const w=ss(du*.35,du,a),n1=.17*w*Math.sin(t*5.1),n2=.13*w*Math.sin(t*6.3+1);O1.material.opacity=O2.material.opacity=.6-.42*w;pos(LB,V(...oP(.86+n2,1.6+t*1.9)),.2);pos(LA,V(...oP(1.72+n1,2.2+t*.75)),.2)}
   if(k=='fuga'){const h=du*.5;O1.material.opacity=O2.material.opacity=.18;if(a<h){const v=(a/h);pos(LB,V(...oP(.86,1+t*1.9)),.2);const q=V(...oP(1.72,2.6)).lerp(V(2.9,3.6,.5),v*v*.6+v*.4);pos(LA,q.setX(mix(-1.4,2.8,v)).setY(1.9+1.5*v),.24)}
    else{const v=cl((a-h)/(du*.26)),M_=V(.0,2.35,.3),w=a-h-du*.26;const q=v*v;pos(LA,V(mix(-1.8,-.27,q),mix(2.8,2.35,q),.3),.28);pos(LB,V(mix(1.8,.27,q),mix(1.9,2.35,q),.3),.28);if(w>0){const j=.03*Math.sin(t*50)*Math.exp(-w*5);LA.g.position.x+=j-.09*ss(0,.25,w);LB.g.position.x-=j-.09*ss(0,.25,w);GO.visible=false;PT.visible=true;for(let m=0;m<64;m++){const an=h2(m,1)*6.28,R_=(.2+1.1*h2(m,2))*ss(0,.6,w),r=.045*(1-cl(w/.8))*(.5+h2(m,3));sety(PT,m,M_.x+Math.cos(an)*R_,M_.y+Math.sin(an)*R_,.7,r,r,r)}PT.instanceMatrix.needsUpdate=true}}}}
 }
 const nt=lerpC(0x2a8ae0,0x0c1440,dk),nb_=lerpC(0xb4e0ff,0x3a4a94,dk),mid=1-Math.abs(dk*2-1);if(po_){U.a.value.copy(nt).lerp(new T.Color(0x6a58b0),mid*.6);U.b.value.copy(nb_).lerp(new T.Color(0xffb080),mid*.75);U.s.value=dk*.9;U.n.value=.1*dk}else{U.a.value.set(0x05041a);U.b.value.set(0x120c30);U.s.value=1;U.n.value=.5}U.t.value=t;U.be.value=0;
 const ex=is('cinco','dormir')?1:0,ne_=po_?dk:0;key.color.copy(po_?lerpC(0xfff0d0,0xb8ccff,dk):new T.Color(0xfff4e4));key.intensity=po_?mix(2.9,1.7,dk)+.7*(k=='cinco'?ss(.1,1,a):ex):2.8;key.position.set(-3.5,6.5,5.5).add(po_?V(B.x,B.y,B.z):V(0,0,0));key.target.position.set(0,1,0).add(po_?V(B.x,B.y-.5,B.z):V(0,0,0));hemi.color.copy(po_?lerpC(0xffffff,0x9ab0ff,dk):new T.Color(0xffffff));hemi.groundColor.set(po_?0x8a7a64:0x445);hemi.intensity=po_?mix(1.2,.95,dk)+.35*(k=='cinco'?ss(.1,1,a):ex):.8;S.environmentIntensity=.35;S.fog=null;rim.color.set(0xa8c0ff);rim.intensity=1.2;nl.distance=3;
 /* bracos: mistura com a pose anterior, para nao cair no corte */
 const en=ss(0,.2,a),pp=i&&SH[i-1].p?P[SH[i-1].p]:p;p=p.map((q,j)=>Array.isArray(q)?q.map((v,m)=>mix(pp[j][m],v,en)):q);if(po_)arms(p,t,shk>.015);
 const b_=Math.sin(t*2.4)*.012;body.scale.set(1-b_*.5,1+b_,1);HD.position.y=1.72+b_*1.5+(talkZ?env*.03:0);
 HD.rotation.set(-lk[1]*.2+(talkZ?Math.sin(t*6)*.025:0),lk[0]*.42+Math.sin(t*1.1)*.03,Math.sin(t*1.7)*.03);
 LG.forEach(l=>{l.b.position.set(l.s*.2,.09,.07);l.b.rotation.x=0;link(l.a,V(l.s*.18,.56,0),V(l.b.position.x,.15,.04),.145);l.a.visible=l.b.visible=false});
 const bl=(t*.37+.13)%1<.045||(t*.61+.4)%1<.03?.1:1;eyes.forEach(([g,q])=>{g.scale.y=x.e*(i==0&&a<.3?1:bl);g.scale.x=mix(1,x.e,.5);q.position.set(lk[0]*.045,cl(lk[1],-1,1)*.045,0)});brows.forEach((q,j)=>{const m=j?1:-1;q.position.y=.215+x.b+(talkZ?env*.012:0);q.rotation.z=Math.PI/2+m*x.r});
 mouth(x.w*(talkZ?1-env*.18:1),x.s,talkZ?.012+env*.12:x==E_.shock?.07:x==E_.happy?.05:0);cheek.forEach(q=>q.visible=false);
 Z.updateMatrixWorld(true);
 if(po_){RE.visible=true;const h=Z.localToWorld(V(...rH)),g=V(B.x+1.18,B.y-.5,B.z+.72);RE.position.copy(h);RE.quaternion.setFromUnitVectors(V(0,-1,0),g.sub(h).normalize());const esc=.34*ss(.2,at('tomba')+.8,t)*(1-ss(T0+.4,T0+1.4,t));RE.translateY(-.02-esc+.2)}
 if(N.visible){nl.intensity=.4;N.position.y+=Math.sin(t*2.3)*.04;N.lookAt(mix(N.position.x,cam.position.x,.8),cam.position.y,cam.position.z);N.rotation.z+=Math.sin(t*1.9)*.07;nb.forEach((q,j)=>{const v=talkN?.02+env*.075*(.5+.5*Math.sin(t*31+j*1.7)):.012;q.scale.set(.02,v,.012)});const q=(t*.43)%1<.04?.15:1;ne.forEach(m=>m.scale.y=.045*q)}else nl.intensity=0;nl.position.set(0,0,.5);
 R.render(S,cam);o.drawImage(R.domElement,0,0,W,H);
 const vg=o.createRadialGradient(W/2,H*.45,H*.3,W/2,H*.5,H*.72);vg.addColorStop(0,'rgba(5,3,25,0)');vg.addColorStop(1,'rgba(5,3,25,.22)');o.fillStyle=vg;o.fillRect(0,0,W,H);
 if(cover){txt(cover[0],W/2,230,`900 ${cover[2]||140}px Poppins`,'#fff',30);txt(cover[1],W/2,415,`900 ${cover[3]||150}px Poppins`,'#ffd23d',32);return}
 if(t<3.4)qbox(t,t<.3?mix(.92,1,ss(0,.3,t)):1-ss(3.2,3.4,t)*.999);
 const op=(kk,sel)=>opc('CEDO','ATRASADO',kk,sel,'#0f9a78','#d8482e');
 if(t>=T0-.2&&t<T1+.1){const h=400*ss(T0,T1-.3,t),H_=(h/60)|0,m=((h%60)/10|0)*10;pill(`+${H_} h ${m?(m<10?'0':'')+m:'00'}`,215,pop(t-T0+.2),'#1a4ad0',84)}
 if(k=='escolha')op(pop(a-.95),-1);if(k=='atras')op(1,1);if(k=='cedo')op(1,0);
 if(k=='supo'){if(a>.2)lab('NOSSA LUA',LA.g.position.x,2.95,0,pop(a-.2),'#fff',-105);const w=du*.66;if(a>w){o.save();o.setLineDash([16,16]);o.lineDashOffset=-t*60;o.strokeStyle='#ffd23d';o.lineWidth=8;const ln=(y0,y1)=>{pv.set(0,y0,0).project(cam);const A=[(pv.x+1)*W/2,(1-pv.y)*H/2];pv.set(0,y1,0).project(cam);o.beginPath();o.moveTo(...A);o.lineTo((pv.x+1)*W/2,(1-pv.y)*H/2);o.stroke()};ln(-.1,.83);ln(1.5,2.6);o.restore();big('METADE',1010,pop(a-w),'#ffd23d',70,760);big('METADE',560,pop(a-w-.15),'#ffd23d',70,760)}if(a>du*.32)lab('GÊMEA',LB.g.position.x+.62,LB.g.position.y,0,pop(a-du*.32),'#ffd23d',16)}
 if(k=='larga'){const br=(X,Y,r,s_,g,c)=>{if(g<=0)return;const q=Y-r-26;o.save();o.strokeStyle=c;o.lineWidth=9;o.lineCap='round';o.beginPath();o.moveTo(X-r*g,q);o.lineTo(X+r*g,q);o.moveTo(X-r*g,q-16);o.lineTo(X-r*g,q+16);o.moveTo(X+r*g,q-16);o.lineTo(X+r*g,q+16);o.stroke();o.restore();txt(s_,X,q-34,`900 ${66*g}px Poppins`,c,16)};br(260,440,80,'1',pop(a-.3),'#fff');br(800,405,160,'2 VEZES',pop(a-.9),'#ffd23d')}
 if(k=='oito'){if(a>.5)lab('PUXA 1',-1.15,3.0,0,pop(a-.5),'#fff',130);if(a>1.0)lab('PUXA 8!',1.15,2.35,0,pop(a-1.0)*1.5,'#ffd23d',-135)}
 if(k=='dez'){const d=9.65*cl((a-.15)/(du*.62)),v=a>du*.62+.1;v?pill('GÊMEA: MENOS DE 10 DIAS',235,pop(a-du*.62-.1),'#d88a10',56):pill(`DIA ${1+(d|0)}`,235,pop(a),'#1a4ad0',84);if(v)pill('NOSSA LUA: 27 DIAS',345,pop(a-du*.62-.35),'#5a64b0',56)}
 if(k=='cinco'&&a>du*.42)pill('5 VEZES MAIS CLARA',205,pop(a-du*.42),'#1a4ad0',66);
 if(k=='testes'&&a>.2)pill('TESTE NO COMPUTADOR',205,pop(a-.2),'#5a4ab0',58);
 if(k=='fuga'){a<du*.5?pill('UMA FOGE...',205,pop(a),'#5a4ab0',66):pill('...OU BATEM!',205,pop(a-du*.5),'#ff3d5a',72)}
 if(k=='fim'){const f0=du-1.75;if(a>.35&&a<f0-.1)pill('SEGUE O ZÉ',270,pop(a-.4)*(1+.03*Math.sin(t*7)),'#ff3d5a',78);if(a>=f0)op(pop(a-f0),1)}
 captions(i,t)};
window.shots=st;draw(0);window.ready=true;
