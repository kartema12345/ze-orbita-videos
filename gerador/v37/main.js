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
function qbox(a,k){o.save();o.translate(W/2,205);o.scale(k,k);o.shadowColor='rgba(5,3,25,.45)';o.shadowBlur=26;o.shadowOffsetY=8;o.fillStyle='#fff';o.beginPath();o.roundRect(-405,-84,810,206,42);o.fill();o.shadowColor='transparent';o.fillStyle='#ff3d5a';o.beginPath();o.roundRect(-215,-122,430,72,36);o.fill();o.textAlign='center';o.fillStyle='#fff';o.font='800 38px Poppins';o.fillText('PERGUNTA DO DIA',0,-72);o.fillStyle='#1c1440';o.font='900 52px Poppins';o.fillText('E se a gravidade sumisse',0,22,750);o.fillText('na hora do café?',0,90,750);o.restore()}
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
/* V37: e se a gravidade sumisse na hora do cafe */
Object.assign(P,{cafe:[[-.6,.86,.22],[-.68,1.06,.5],[.6,.84,.28],[.62,1.0,.64],0,0],puxao:[[-.6,.86,.22],[-.7,1.08,.46],[.62,.86,.26],[.66,1.06,.6],0,0],voa:[[-.7,1.12,.0],[-.98,1.32,.12],[.7,1.05,.05],[.94,1.16,.3],0,0],estatela:[[-.7,1.12,-.08],[-1.0,1.32,-.05],[.7,1.12,-.08],[1.0,1.32,-.05],0,0],pao:[[-.6,.95,.3],[-.58,1.26,.6],[.7,1.05,-.05],[.98,1.12,.0],0,0],molha:[[-.6,.9,.32],[-.12,1.02,.72],[.7,1.05,-.05],[.98,1.12,.0],0,0],agar:[[-.7,1.1,0],[-.96,1.28,.05],[.55,.82,.35],[.2,.86,.66],0,0],bate:[[-.7,1.1,0],[-.96,1.28,.05],[.7,1.2,-.05],[.92,1.5,-.12],0,0],aponta:[[-.62,.88,.2],[-.8,1.0,.42],[.62,1.2,.1],[.6,1.62,.25],0,1],voce:[[-.62,.88,.2],[-.8,1.0,.42],[.56,.92,.34],[.42,1.0,.72],0,2]});
/* pijama coral de bolinhas, pantufa branca, sem capacete nem mochila */
const pj=canv(512,512,g=>{g.fillStyle='#f2495f';g.fillRect(0,0,512,512);for(let i=0;i<32;i++){const x=(i%4)*128+((i/4|0)%2)*64+32,y=(i/4|0)*64+32;g.fillStyle='#fff3dc';g.beginPath();g.arc(x,y,15,0,7);g.fill()}});pj.repeat.set(1.6,1);
suit.color.set(0xffffff);suit.map=pj;suit.roughness=.85;navy.color.set(0xb32440);HG.visible=false;
body.children.slice(3).forEach(q=>q.visible=false);{const c=M(0xfff3dc,.8);for(let i=0;i<3;i++)el(M(0xfff3dc,.4),0,1.02-i*.15,.335+i*.026,.03,.03,.02,body);for(const s of[-1,1])el(c,s*.13,1.17,.27,.13,.045,.06,body).rotation.z=-s*.4}
{const nk=cy(skin,Z);nk.scale.set(.14,.22,.14);nk.position.y=1.24}
AR.forEach(A=>{for(const q of[A.h,A.f,A.ft,A.th])q.material=skin});
LG.forEach(l=>{l.b.scale.set(.18,.15,.27);for(const s of[-1,1]){const e=el(whi,s*.32,1.25,-.1,.2,.75,.12,l.b);e.rotation.z=-s*.2;el(pu,s*.35,.45,.8,.12,.14,.08,l.b)}el(M(0xff5a8a,.5),0,.15,1.0,.14,.12,.08,l.b)});
/* cafe com leite: liquido grosso que treme */
const CM=[],cafM=(amp=.05)=>{const m=new T.MeshStandardMaterial({color:0xd9a66c,roughness:.1,emissive:0x7a4a20,emissiveIntensity:.3}),u={t:{value:0},a:{value:amp}};m.userData.u=u;m.onBeforeCompile=s=>{s.uniforms.wt=u.t;s.uniforms.wa=u.a;s.vertexShader='uniform float wt,wa;\n'+s.vertexShader.replace('#include <beginnormal_vertex>','vec3 objectNormal=normalize(normal-wa*1.2*vec3(cos(position.x*3.+wt*2.6),cos(position.y*3.7-wt*2.1),cos(position.z*3.3+wt*3.1)));').replace('#include <begin_vertex>','vec3 transformed=position*(1.+wa*.6*(sin(position.x*3.+wt*2.6)+sin(position.y*3.7-wt*2.1)+sin(position.z*3.3+wt*3.1)));')};CM.push(u);return m};
const BSG=new T.SphereGeometry(1,56,40),caf=(p,amp)=>{const q=new T.Mesh(BSG,cafM(amp));q.castShadow=q.receiveShadow=true;p.add(q);return q};
const BAR=new T.Group();Z.add(BAR);const BA=[[0,.86,.24,.3,.27,.19],[-.17,.72,.22,.19,.17,.17],[.19,.99,.2,.17,.17,.15],[.2,.7,.2,.15,.18,.16],[-.17,1.0,.19,.14,.14,.14]].map((v,i)=>{const q=caf(BAR,.07);q.userData.v=v;return q});
const MG_=[...Array(5)].map((_,j)=>{const q=new T.Mesh(j<2?CG:BSG,cafM(j<2?0:.05));q.castShadow=true;Z.add(q);return q}),JA=new T.Mesh(new T.BufferGeometry(),cafM(0));JA.castShadow=true;JA.frustumCulled=false;Z.add(JA);
const BO=caf(S,.06),GO=new T.InstancedMesh(new T.SphereGeometry(1,20,14),cafM(0),90);GO.frustumCulled=false;GO.castShadow=true;S.add(GO);
const fio=(A,B,t,r,bar=.2)=>{const q=[];for(let j=0;j<=10;j++){const v=j/10,w=Math.sin(v*3.1416);q.push(A.clone().lerp(B,v).add(V(.02*w*Math.sin(t*4+j),(-bar+.05*Math.sin(t*3))*w+.04*w*Math.sin(v*10-t*7),.07*w)))}JA.geometry.dispose();JA.geometry=new T.TubeGeometry(new T.CatmullRomCurve3(q),50,r,12);JA.visible=true};
/* caneca, pao frances, colher, acucar, laranja */
const CN=new T.Group();S.add(CN);{const m=M(0x12b08c,.3),q=new T.Mesh(new T.CylinderGeometry(.17,.15,.3,36,1,true),new T.MeshStandardMaterial({color:0x12b08c,roughness:.3,side:2}));q.castShadow=true;CN.add(q);const b=cy(m,CN);b.scale.set(.15,.02,.15);b.position.y=-.14;const h=new T.Mesh(new T.TorusGeometry(.09,.028,10,28),m);h.position.x=.2;h.castShadow=true;CN.add(h);const r=new T.Mesh(new T.TorusGeometry(.17,.016,8,36),m);r.rotation.x=Math.PI/2;r.position.y=.15;CN.add(r)}
const PF=new T.Group();S.add(PF);{const c=M(0xd98f3a,.6),l=M(0xffe2a8,.8);el(c,0,0,0,.3,.13,.14,PF);const q=el(l,0,.075,.055,.2,.05,.06,PF);q.rotation.z=.12;PF.userData.m=el(new T.MeshStandardMaterial({color:0xb87a40,roughness:.2}),.2,-.005,0,.115,.112,.122,PF)}
const COL=new T.Group();S.add(COL);{el(met,0,.17,0,.075,.1,.03,COL);link(cy(met,COL),V(0,.08,0),V(0,-.26,0),.016)}
const AC=[0,1,2].map(()=>rb(M(0xffffff,.55),.12,.12,.12,.02,0,0,0,S)),LJ=new T.Group();S.add(LJ);{el(M(0xff9a1f,.6),0,0,0,.15,.15,.15,LJ);el(M(0x3aa04a,.6),.05,.16,0,.07,.02,.04,LJ)}
/* cozinha azul */
const CE=3.5,Co=mk('coz'),pis=new T.Group();Co.add(pis);
{const az=canv(512,512,g=>{for(let y=0;y<8;y++)for(let x=0;x<8;x++){g.fillStyle=['#4a9cec','#5aa9f4','#4293e2'][(x*5+y*3)%3];g.fillRect(x*64,y*64,64,64);g.strokeStyle='#cfe8ff';g.lineWidth=4;g.strokeRect(x*64,y*64,64,64)}});az.repeat.set(2.2,1.0);
 const w=new T.Mesh(new T.PlaneGeometry(8.4,CE),new T.MeshStandardMaterial({map:az,roughness:.45}));w.position.set(0,CE/2,-2.75);w.receiveShadow=true;Co.add(w);
 const pt=canv(256,256,g=>{for(let y=0;y<2;y++)for(let x=0;x<2;x++){g.fillStyle=(x+y)%2?'#fff8ea':'#ffce6a';g.fillRect(x*128,y*128,128,128)}});pt.repeat.set(9,9);const f=new T.Mesh(new T.PlaneGeometry(9,9),new T.MeshStandardMaterial({map:pt,roughness:.5}));f.rotation.x=-Math.PI/2;f.position.z=1.5;f.receiveShadow=true;pis.add(f);
 /* teto de tabuas claras com luminaria */
 const tt=canv(512,512,g=>{for(let i=0;i<4;i++){g.fillStyle=['#7fb4ea','#8cbef0','#78aee6','#86baee'][i];g.fillRect(i*128,0,128,512);g.fillStyle='#5a90cc';g.fillRect(i*128,0,5,512)}});tt.repeat.set(3.4,1);
 const c=new T.Mesh(new T.PlaneGeometry(9,9),new T.MeshStandardMaterial({map:tt,emissiveMap:tt,roughness:.8,emissive:0xffffff,emissiveIntensity:.3}));c.rotation.x=Math.PI/2;c.position.set(0,CE,1.7);c.receiveShadow=true;Co.add(c);
 rb(M(0xffffff,.5),8.4,.16,.12,.03,0,CE-.08,-2.68,Co).castShadow=false;
 /* bancada, fogao, pia */
 const br=M(0xffffff,.4),am=M(0xffc23d,.45);rb(br,6,.86,.72,.04,0,.45,-2.34,Co);rb(M(0x2f5fa8,.4),6.1,.09,.82,.03,0,.92,-2.32,Co);for(let i=0;i<7;i++){rb(am,.72,.68,.04,.04,-2.4+i*.8,.44,-1.97,Co);rb(met,.2,.035,.05,.012,-2.4+i*.8,.7,-1.94,Co)}
 /* janela da manha */
 const jn=canv(256,256,g=>{const a=g.createLinearGradient(0,0,0,256);a.addColorStop(0,'#8fd6ff');a.addColorStop(1,'#ffe9b8');g.fillStyle=a;g.fillRect(0,0,256,256);g.fillStyle='#fff6c8';g.beginPath();g.arc(180,120,34,0,7);g.fill();g.fillStyle='#6cc070';g.beginPath();g.ellipse(60,270,130,60,0,0,7);g.fill();g.beginPath();g.ellipse(220,275,110,46,0,0,7);g.fill()});
 rb(br,1.36,1.2,.1,.05,-.98,2.3,-2.7,Co);const j=new T.Mesh(new T.PlaneGeometry(1.16,1.0),bas(0xffffff,{map:jn}));j.position.set(-.98,2.3,-2.64);Co.add(j);rb(br,.06,1.05,.05,.02,-.98,2.3,-2.62,Co);rb(br,1.2,.06,.05,.02,-.98,2.3,-2.62,Co);
 /* prateleira com potes e relogio */
 rb(wood,1.3,.09,.36,.03,1.1,1.75,-2.52,Co);[0xff5a7a,0x3ac08a,0xff9a3d].forEach((q,i)=>{const p=cy(M(q,.4),Co);p.scale.set(.13,.28,.13);p.position.set(.68+i*.4,1.94,-2.5);const t=cy(whi,Co);t.scale.set(.1,.06,.1);t.position.set(.68+i*.4,2.11,-2.5)});
 const rl=cy(redM,Co);rl.rotation.x=Math.PI/2;rl.scale.set(.32,.08,.32);rl.position.set(1.12,2.72,-2.68);const rf=cy(whi,Co);rf.rotation.x=Math.PI/2;rf.scale.set(.26,.09,.26);rf.position.set(1.12,2.72,-2.67);link(cy(dk,Co),V(1.12,2.72,-2.61),V(.96,2.82,-2.61),.016);link(cy(dk,Co),V(1.12,2.72,-2.61),V(1.0,2.7,-2.61),.02);
 /* chaleira e geladeira presas */
 el(M(0xe0405a,.3),-1.25,1.16,-2.3,.24,.2,.22,Co);el(dk,-1.25,1.38,-2.3,.05,.05,.05,Co);link(cy(M(0xe0405a,.3),Co),V(-1.05,1.15,-2.3),V(-.9,1.32,-2.3),.045);
 /* luminaria no teto */
 const lu=cy(am,Co);lu.scale.set(.34,.07,.34);lu.position.set(-1.0,CE-.04,-1.55);const lz=el(bas(0xfff6d8),-1.0,CE-.09,-1.55,.27,.1,.27,Co);lz.castShadow=false}
/* carimbo de cafe no teto */
const CAR=new T.Mesh(new T.PlaneGeometry(2.9,3.7),new T.MeshStandardMaterial({transparent:true,depthWrite:false,roughness:.25,emissive:0xa8713c,emissiveIntensity:.45,color:0xd49f64,map:null,alphaMap:(()=>{const t=canv(725,925,g=>{g.fillStyle='#000';g.fillRect(0,0,725,925);g.fillStyle=g.strokeStyle='#fff';g.lineCap='round';const X=x=>362+x*250,Y=y=>462-y*250,c=(x,y,r)=>{g.beginPath();g.arc(X(x),Y(y),r*250,0,7);g.fill()},l=(a,b,c_,d,w)=>{g.lineWidth=w*250;g.beginPath();g.moveTo(X(a),Y(b));g.lineTo(X(c_),Y(d));g.stroke()};
 c(0,.86,.6);c(0,.08,.54);c(0,-.2,.5);for(const s of[-1,1]){l(s*.3,.2,s*.98,.5,.42);c(s*1.0,.52,.25);l(s*.2,-.3,s*.3,-.95,.42);c(s*.3,-1.0,.27)}for(let i=0;i<60;i++){const a=h2(i,1)*6.283,r=1+.45*h2(i,2);c(Math.cos(a)*r*.95,Math.sin(a)*r*1.18,.03+.09*h2(i,3)**2)}for(let i=0;i<36;i++){const a=i/36*6.283;c(Math.cos(a)*(.6+.05*h2(i,5)),.86+Math.sin(a)*(.6+.05*h2(i,5)),.06*h2(i,6)+.03)}});t.colorSpace=T.NoColorSpace;return t})()}));CAR.rotation.x=Math.PI/2;CAR.position.set(0,CE-.012,0);CAR.receiveShadow=true;Co.add(CAR);
/* fundo liso das explicacoes */
const Do=mk('dois');{const f=new T.Mesh(new T.CircleGeometry(14,50),M(0xffffff,.9));f.rotation.x=-Math.PI/2;f.receiveShadow=true;Do.add(f);Do.userData.f=f}
const TX=rb(M(0xf4f8ff,.7),3.4,.22,2.2,.04,.0,3.62,-.3,Do);
const RG=new T.Group();Do.add(RG);{const m=canv(64,512,g=>{g.fillStyle='#ffd23d';g.fillRect(0,0,64,512);g.fillStyle='#2b2f42';for(let i=0;i<=14;i++)g.fillRect(0,i*36.5-3,i%5?26:46,6)});const q=new T.Mesh(new T.BoxGeometry(.16,2.35,.05),new T.MeshStandardMaterial({map:m,roughness:.6}));q.castShadow=true;RG.add(q)}
/* estacao: astronauta com saquinho */
const Es=sala('est',[0xb8a4f0,0xf0ebff,0x9a80e4,0xd8ccff],0x3a2a70);jan(Es,-.98,2.95,-3.95,.72,M(0xffb03a,.4));rb(dk,1.1,.9,.3,.06,1.0,2.6,-3.9,Es);for(let i=0;i<20;i++)rb(M([0xff5a3a,0xffd23d,0x9ae05a,0x5ac8ff][i%4],.3,{emissive:[0xff5a3a,0xffd23d,0x9ae05a,0x5ac8ff][i%4],emissiveIntensity:.6}),.11,.11,.05,.02,.62+(i%5)*.19,2.9-(i/5|0)*.2,-3.72,Es);
const B1=boneco(0x2a7ad8,0x2a1810,0xc98a60),SQ=new T.Group();S.add(SQ);{rb(M(0xd4dcea,.28,{metalness:.5}),.42,.56,.14,.06,0,0,0,SQ);rb(M(0xaab6cc,.3,{metalness:.5}),.44,.07,.06,.02,0,.29,0,SQ);plate('CAFÉ','#8a4a1c',.34,SQ,0,-.02,.078,300,150,96)}
const CA=cy(new T.MeshStandardMaterial({map:canv(32,128,g=>{for(let i=0;i<8;i++){g.fillStyle=i%2?'#fff':'#ff3d6a';g.fillRect(0,i*16,32,16)}}),roughness:.5}),S);
/* copo espacial: boca em gota, com vinco */
const NH=26,NP_=72,copo=(mat,esc,topo)=>{const g=new T.BufferGeometry(),n=(NH+1)*(NP_+1)+(topo?NP_+2:0),ps=new Float32Array(n*3),ix=[];for(let i=0;i<NH;i++)for(let j=0;j<NP_;j++){const a=i*(NP_+1)+j,b=a+NP_+1;ix.push(a,b,a+1,a+1,b,b+1)}if(topo){const c=(NH+1)*(NP_+1);for(let j=0;j<NP_;j++)ix.push(c,c+1+j+1>c+NP_+1?c+1:c+1+j+1,c+1+j)}g.setAttribute('position',new T.BufferAttribute(ps,3));g.setIndex(ix);const q=new T.Mesh(g,mat);q.frustumCulled=false;q.castShadow=!topo?false:true;q.userData={esc,topo};S.add(q);return q};
const cpS=(h,ph)=>{const r=.36+.26*Math.pow(h,.8),pt=Math.pow(Math.max(0,Math.cos(ph)),7);return[r*Math.cos(ph)+pt*(.1+.42*h),h*1.15+pt*.24*h,r*Math.sin(ph)*(1-.35*pt)]};
const setC=(q,nivel,sobe)=>{const p=q.geometry.attributes.position,{esc,topo}=q.userData;let c=0;const lv=ph=>topo?nivel+sobe*Math.pow(Math.max(0,Math.cos(ph)),9)*(1-nivel):1;for(let i=0;i<=NH;i++)for(let j=0;j<=NP_;j++){const ph=j/NP_*6.2832,h=i/NH*lv(ph),[x,y,z]=cpS(h,ph);p.setXYZ(c++,x*esc,y+(topo?.02:0),z*esc)}if(topo){const m=[0,nivel*1.15+.02,0];p.setXYZ(c++,...m);for(let j=0;j<=NP_;j++){const ph=j/NP_*6.2832,[x,y,z]=cpS(lv(ph),ph);p.setXYZ(c++,x*esc,y+.02,z*esc)}}p.needsUpdate=true;q.geometry.computeVertexNormals()};
const CPl=copo(new T.MeshStandardMaterial({color:0xd9a66c,roughness:.15,side:2,emissive:0x7a4a20,emissiveIntensity:.3}),.93,true),CPv=copo(new T.MeshStandardMaterial({color:0xe6f4ff,transparent:true,opacity:.34,side:2,roughness:.05,depthWrite:false}),1,false);CPv.renderOrder=9;setC(CPv,1,0);
const SET=new T.Group();S.add(SET);{link(cy(bas(0xffffff),SET),V(0,-.42,0),V(0,.2,0),.035);const c=new T.Mesh(new T.ConeGeometry(.11,.24,18),bas(0xffffff));c.position.y=.3;SET.add(c)}
/* casa em corte em cima da Terra */
const CS=new T.Group();S.add(CS);{const m=M(0xffe08a,.7);rb(M(0x8a5a34,.8),.86,.06,.5,.02,0,.03,0,CS);for(const s of[-1,1])rb(m,.06,.62,.5,.02,s*.4,.35,0,CS);rb(M(0x5aa9f4,.7),.8,.62,.04,.01,0,.35,-.23,CS);rb(M(0xf4f8ff,.6),.86,.06,.5,.02,0,.68,0,CS);const g=new T.Shape();g.moveTo(-.55,0);g.lineTo(.55,0);g.lineTo(0,.4);g.closePath();const q=new T.Mesh(new T.ExtrudeGeometry(g,{depth:.5,bevelEnabled:false}),M(0xe8404e,.6));q.position.set(0,.7,-.25);q.castShadow=true;CS.add(q)}
const st=L.map((l,i)=>i?l.t-.12:0);st.push(D.frames/D.fps);const at=k=>st[L.findIndex(l=>l.k==k)];
const TB=at('teto')+.2,TD=at('liga')+.75,TF=at('desce')+.45,TH=78*Math.PI/180;
/* corpo do Ze pelo tempo total: sobe como na conta (t ao quadrado), vira, bate no teto, desce devagar */
const corpo=t=>{const r=t<TB?(t/TB)**2:t<TD?1:1-ss(TD,TF,t),th=TH*(t<TB?ss(4.6,TB,t):1-ss(TD+.1,TD+(TF-TD)*.85,t));const bq=t>TB&&t<TB+1.2?.1*Math.abs(Math.sin((t-TB)*8))*Math.exp(-(t-TB)*4.5):0;return{r,th,y:mix(.93,CE-.70,r)-bq-(t>TF?.03:0)}};
const solto=(y0,t)=>{const r=t<TB?(t/TB)**2*1.93:t<TD?9:9;const up=Math.min(CE-.14,y0+(t<TB?r:1.93*(t/TB)**2));return t<TD?up:mix(up,y0,ss(TD,TF,t))};
const DEF={
abre:{s:'coz',c:[7.4,.0,.5],d:[7.0,.02,.46],p:'cafe',x:'shock'},
puxa:{s:'coz',c:[7.3,.02,.5],d:[7.0,.02,.5],p:'puxao',x:'worry',N:[-.8,1.42,.42]},
manga:{s:'coz',c:[6.7,.1,.42],d:[6.4,.1,.42],p:'puxao',x:'shock'},
sobe:{s:'coz',c:[7.4,0,.2],d:[7.8,0,.1],p:'voa',x:'shock'},
alto:{s:'coz',c:[7.6,0,.3],d:[7.3,0,.3],p:'voa',x:'worry',N:[.86,1.15,.42]},
teto:{s:'coz',c:[7.4,0,.25],d:[7.0,0,.2],p:'estatela',x:'shock'},
escolha:{s:'coz',c:[7.1,0,.36],d:[6.7,0,.36],p:'pao',x:'happy'},
molho:{s:'coz',c:[6.6,0,.4],d:[6.4,0,.4],p:'molha',x:'smug'},
seco:{s:'coz',c:[7.0,.06,.42],d:[6.8,.06,.42],p:'estatela',x:'flat',N:[.72,.92,.62]},
gruda:{s:'coz',c:[6.3,.05,.2],d:[6.0,.05,.2],p:'agar',x:'worry'},
tensao:{s:'dois',c:[0,1.85,7.0,0,1.55,0],d:[.15,1.8,6.7,0,1.55,0],N:[-.72,2.62,0,.42]},
saco:{s:'est',c:[-.2,1.75,7.0,0,1.5,0],d:[.1,1.7,6.4,0,1.5,0],N:[.78,2.42,-.2,.4]},
triste:{s:'coz',c:[6.6,0,.25],d:[6.0,0,.3],p:'estatela',x:'worry'},
copo:{s:'dois',c:[-.3,2.1,7.0,0,1.5,0],d:[.25,2.0,6.4,.05,1.5,0],N:[-.72,2.62,0,.42]},
quero:{s:'coz',c:[6.6,0,.25],d:[6.2,0,.28],p:'estatela',x:'happy'},
preso:{s:'coz',c:[7.0,0,.2],d:[6.6,0,.2],p:'bate',x:'worry'},
curva:{s:'ceu',c:[0,1.55,8.6,0,1.45,0],d:[0,1.5,8.2,0,1.45,0],N:[-.84,3.12,0,.36]},
dez:{s:'dois',c:[-.1,1.9,8.8,.1,1.9,0],d:[.1,1.85,8.5,.1,1.9,0],p:'cafe',x:'happy'},
elev:{s:'coz',c:[6.8,0,.25],d:[6.2,0,.28],p:'estatela',x:'shock'},
liga:{s:'coz',c:[7.1,0,.3],d:[7.6,0,.25],p:'voa',x:'worry',N:[.82,1.2,.42]},
desce:{s:'coz',c:[7.6,0,.62],d:[7.9,0,.95],p:'aponta',x:'worry'},
fim:{s:'coz',c:[7.2,0,.72],d:[6.8,0,.66],p:'voce',x:'happy',N:[-.8,1.3,.42]}};
mk('ceu');
const SH=L.map(l=>({k:l.k,...DEF[l.k]}));
const FC={tensao:[0x1fa8b8,0xc0f4ee,0x64cfd0],copo:[0x7a4ae0,0xe2d4ff,0xa88af0],dez:[0xf08a4a,0xffe6cc,0xf8b880]};
window.draw=(f,cover)=>{const t=f/D.fps;let i=0;while(i<SH.length-1&&t>=st[i+1])i++;const s=SH[i],a=t-st[i],du=st[i+1]-st[i];
 const u=cl(a/du),k=s.k,sc=s.s,env=(D.env[f]||0)*.6+(D.env[f+1]||0)*.4,e=u*(1.6-.6*u),is=(...l)=>l.includes(k),cz=sc=='coz';
 for(const n in sets)sets[n].visible=n==sc||(n=='bon'&&k=='saco');const wz=L[i].w!='n',on=t>=L[i].t-.03&&t<L[i].t+L[i].d,talkZ=wz&&on,talkN=!wz&&on;
 for(const q of[...FL_,...FM,duck,EA,AT,PT,IS,LAN,BO,GO,CN,PF,COL,...AC,LJ,JA,...MG_,B1,SQ,CA,CPl,CPv,SET,CS,TX,RG])q.visible=false;FOG.intensity=0;scf.visible=false;HG.visible=false;lamp.intensity=0;CM.forEach(m=>m.t.value=t);
 const B=corpo(t),ab=t>TB,th=cz?B.th:0,C=V(0,B.y,0),q01=th/TH;
 Z.visible=!!s.p;N.visible=!!s.N&&!cover;Z.scale.setScalar(1);let x=E_[s.x||'flat'],p=P[s.p||'idle'],shk=0,lk=[0,.05],post=null;
 const wob=cz&&t<TF?1:0;Z.rotation.set(th,0,cz?(.05*Math.sin(t*1.5)*wob+(t<TB?.16*Math.sin(cl((t-5)/6)*3.14):0)):0);
 Z.position.copy(V(0,-.9,0).applyEuler(Z.rotation)).add(C);if(!cz)Z.position.set(0,0,0);
 /* camera da cozinha: gira junto com o Ze, de frente ate por baixo */
 const Ee=mix(-3,52,q01)*Math.PI/180,dr=V(0,Math.sin(Ee),-Math.cos(Ee)),up_=V(0,Math.cos(Ee),Math.sin(Ee));
 const cp=s.c.map((v,j)=>mix(v,s.d[j],e));let po,lo;
 if(cz){let[ds,dx,dy]=cp;if(cover){ds=7.2;dx=.0;dy=.62}if(i&&!is('puxa','alto','desce'))ds*=1-.03*Math.exp(-a*7);lo=C.clone().addScaledVector(up_,dy).add(V(dx,0,0));po=lo.clone().addScaledVector(dr,-ds)}
 else{po=V(cp[0],cp[1],cp[2]);lo=V(cp[3],cp[4],cp[5]);po.sub(lo).multiplyScalar(1.06).add(lo);po.lerp(lo,.06*Math.exp(-a*7))}
 pis.visible=po.y>.15;
 const NP=(X,Y,s_)=>{N.position.copy(C).addScaledVector(up_,Y).addScaledVector(dr,-.35).add(V(X,0,0));N.scale.setScalar(s_)};
 if(N.visible){if(cz)NP(...s.N);else{N.position.set(...s.N.slice(0,3));N.scale.setScalar(s.N[3])}}
 const gota=(j,X,Y,Z_,r)=>sety(GO,j,X,Y,Z_,r,r,r),noP=(o_,g,rot=[0,0,0],sc_=1)=>{o_.visible=true;const h=V(...g);post2.push(()=>{o_.position.copy(Z.localToWorld(h.clone()));o_.quaternion.copy(Z.quaternion).multiply(new T.Quaternion().setFromEuler(new T.Euler(...rot)));o_.scale.setScalar(sc_)})},post2=[];
 BAR.visible=cz;MG_.forEach(q=>q.visible=false);
 if(cover){x=E_.shock}
 if(cz){
  /* mancha na barriga: cresce sem parar ate o teto */
  const g=mix(.74,1.12,ss(-1,TB-.6,t));BA.forEach((q,j)=>{const v=q.userData.v,w=j?g*cl(.55+(t-j*.7)*.18,.45,1.05):g;q.position.set(v[0]*(.8+.3*g),.86+(v[1]-.86)*(.8+.3*g),v[2]);q.scale.set(v[3]*w,v[4]*w,v[5]*(.75+.3*g))});
  if(k=='abre'){const w=.05*Math.sin(t*13);p=p.map((v,j)=>j==3?[v[0]+w,v[1]+w*.5,v[2]]:v);lk=[.35,-.75];shk=.006}
  if(k=='puxa'){const w=.12*Math.sin(a*9)*ss(0,.3,a);p=p.map((v,j)=>j==3?[v[0]+w,v[1]+.4*w,v[2]]:j==2?[v[0]+w*.4,v[1],v[2]]:v);lk=a<1.6?[-.5,.4]:[.5,-.6];shk=.006}
  if(cover)lk=[.3,-.5];if(k=='manga'){const w=.07*Math.sin(t*17);p=p.map((v,j)=>j==3?[v[0]+w,v[1]+w,v[2]]:v);lk=[.75,-.5];shk=.008}
  if(k=='sobe'){lk=[.3*Math.sin(t*5),-.95];const w=.1*Math.sin(t*9);p=p.map((v,j)=>j==1||j==3?[v[0],v[1]+(j==1?w:-w),v[2]]:v)}
  if(k=='alto'){lk=[.35*Math.sin(t*3),.7];const w=.09*Math.sin(t*8);p=p.map((v,j)=>j==1||j==3?[v[0],v[1]+(j==1?w:-w),v[2]]:v)}
  if(k=='teto'){lk=a<.2?[0,.95]:[.5*Math.sin(t*5),.1];shk=ab&&t<TB+.4?.04*(1-(t-TB)/.4):0;if(!ab)p=P.voa}
  if(k=='escolha')lk=a<1.1?[-.55,-.1]:[0,.05];if(k=='molho'){lk=a<.5?[-.1,-.6]:[0,.05]}if(k=='seco')lk=[.65,.35];
  if(k=='gruda'){const w=.5+.5*Math.sin(a*7-1.4);p=p.map((v,j)=>j==3?[mix(.12,.42,w),mix(.88,.98,w),mix(.52,.86,w)]:j==2?[mix(.55,.66,w),mix(.8,.9,w),v[2]]:v);lk=[.2,-.75]}
  if(k=='triste')lk=[0,-.2+.1*Math.sin(t*2)];if(k=='quero'){lk=[0,.1];if(a>.75)p=P.voa}if(k=='preso'){const w=.12*Math.abs(Math.sin(t*9));p=p.map((v,j)=>j==3?[v[0],v[1],v[2]+w]:v);lk=[.5,.7*Math.sin(t*2.4)]}
  if(k=='elev')lk=[.1,.05];if(k=='liga'){lk=a<.75?[.5,.2]:[.2*Math.sin(t*4),-.9];x=a>.8?E_.shock:x}
  if(k=='desce'){lk=a<.7?[0,-.6]:[.15,.95];x=a<.7?E_.happy:E_.worry;if(t<TF)p=P.voa;shk=t>TF&&t<TF+.15?.012:0}
  if(k=='fim')lk=a<.6?[.1,.7]:[0,.05];
  /* mancha na manga, a partir de "manga" */
  const T1=at('manga')-.15;if(t>T1){const g2=ss(T1,T1+1.3,t),E1=V(...p[2]),H1=V(...p[3]),S1=V(.36,1.0,.08);const L1=H1.clone().lerp(E1,.12),L2=H1.clone().lerp(E1,mix(.14,1,cl(g2*1.8))),L3=E1.clone().lerp(S1,mix(.02,.55,cl(g2*1.8-.8)));const R1=.15+.004*Math.sin(t*5);MG_.forEach(q=>q.visible=true);link(MG_[0],L1,L2,R1);MG_[1].visible=g2>.45;link(MG_[1],E1,L3,R1);[[2,L1],[3,L2],[4,L3]].forEach(([j,v])=>{MG_[j].position.copy(v);MG_[j].scale.setScalar(R1*(j==2?1.04:1.0))});MG_[4].visible=g2>.45}
  /* fio entre a barriga e a caneca; depois do teto a caneca fica solta */
  if(t<TB){const H=p[3];noP(CN,[H[0]+.02,H[1]+.12,H[2]+.14],[.35,.4,-.35+.1*Math.sin(t*5)]);fio(V(.16,.9,.42),V(H[0]-.0,H[1]+.2,H[2]+.17),t,mix(.07,.05,ss(0,3,t)),-.24)}
  else if(k=='gruda'){const H=p[3];fio(V(.05,.86,.4),V(H[0],H[1],H[2]+.1),t,.06,.02)}
  /* pao na mao esquerda */
  {const H=p[1],d=ss(at('molho')+.12,at('molho')+.42,t),md=t>at('molho')+.45;noP(PF,[H[0]+(k=='molho'?.14:-.02),H[1]+.1,H[2]+.12],[.2,-.2,k=='molho'?.1:.35]);PF.userData.m.visible=md}
  /* bola de cafe para molhar o pao */
  if(t>TB&&t<TD){BO.visible=true;const m=k=='molho';const g=m?V(.34,1.0,.98):null;if(m)post2.push(()=>BO.position.copy(Z.localToWorld(g.clone())));else BO.position.set(-1.02,CE-.62+.03*Math.sin(t*1.3),.75);BO.scale.setScalar(m?.2+.015*Math.sin(t*9):.15);if(is('seco','gruda'))BO.visible=true}
  /* soltos: todos no mesmo ritmo */
  const PZ=[[-1.0,1.05,-1.2],[1.08,.98,-1.35],[.92,.72,-1.0]];AC.forEach((q,j)=>{const z=PZ[j];q.visible=true;q.position.set(z[0],solto(z[1],t),z[2]);q.rotation.set(t*.4*wob+j,t*.3*wob,j)});
  COL.visible=true;COL.position.set(-1.12,solto(.98,t),-.75);COL.rotation.set(.3,.4,.6+t*.25*wob);LJ.visible=true;LJ.position.set(1.2,solto(1.1,t),-1.9);LJ.rotation.set(0,0,t*.3*wob);
  if(t>=TB){CN.visible=true;const v=ss(TB,TB+1.0,t);CN.position.set(mix(.95,1.1,v),t<TD?CE-.3+.02*Math.sin(t):mix(CE-.3,1.13,ss(TD,TF,t)),mix(.3,-.9,v));CN.rotation.set(.5*(1-ss(TD,TF,t)),.4,t<TD?.6+t*.12:(.6+TD*.12)*(1-ss(TD,TF,t)));CN.scale.setScalar(1)}
  /* carimbo e gotas no teto */
  CAR.visible=ab;if(ab){const v=ss(TB,TB+.35,t);CAR.scale.setScalar(.55+.45*v)}
  if(ab){GO.visible=true;for(let j=0;j<90;j++){const an=h2(j,1)*6.283,R_=(1.02+.5*h2(j,2)),v=ss(TB+.02*h2(j,7),TB+.3+.35*h2(j,3),t),r=j<44?(.025+.05*h2(j,4)**2):0,X=Math.cos(an)*R_*v*.98,Zz=Math.sin(an)*R_*1.2*v,arc=Math.sin(v*3.14)*.25*h2(j,5);sety(GO,j,X,CE-.02-arc,Zz,r*1.15,r*(.6+.5*(1-v)),r*1.15)}GO.instanceMatrix.needsUpdate=true}
 }
 if(!cz&&s.p){BAR.visible=false}
 if(k=='tensao'){BO.visible=true;const h=du*.53,v=ss(.2,1.7,a),w=ss(h,h+.45,a),z=ss(h+.35,h+1.25,a);const am=mix(.28,.03,v)+.1*Math.exp(-Math.abs(a-h-.45)*4);BO.material.userData.u.a.value=am;const wb=(1-v)*.35;BO.position.set(mix(0,.0,z),1.5+.04*Math.sin(t*1.7),0);BO.scale.set(.52*(1+wb*Math.sin(a*6))+.2*z,.52*(1-wb*Math.sin(a*6))-.16*z,.5-.06*z);
  if(a>h-.5){PF.visible=true;PF.userData.m.visible=false;PF.position.set(mix(2.4,.55-.12*z,ss(h-.5,h+.35,a)),1.52+.03*Math.sin(t*2),.12);PF.rotation.set(.3,-.2,.08);PF.scale.setScalar(2.1)}
  if(a>.9&&a<h-.1){PT.visible=false}}else BO.material.userData.u.a.value=.06;
 if(k=='saco'){B1.visible=true;B1.position.set(-.1,.75+.05*Math.sin(t*1.5),0);B1.scale.setScalar(1.3);B1.rotation.set(0,.12,.04*Math.sin(t*1.1));const w=.03*Math.sin(t*2);B1.userData.set([[[-.2,.75,0],[-.42,.66,.2],[-.14,.62+w,.46]],[[.2,.75,0],[.42,.66,.2],[.16,.62+w,.46]],[[-.12,.25,0],[-.16,-.02,.12],[-.18,-.3,.02+w]],[[.12,.25,0],[.16,-.02,.12],[.18,-.3,.02-w]]]);B1.updateMatrixWorld(true);SQ.visible=CA.visible=true;SQ.position.copy(B1.localToWorld(V(0,.6+w,.5)));SQ.rotation.set(-.1,.12,0);SQ.scale.setScalar(1.05);link(CA,B1.localToWorld(V(.03,.8+w,.5)),B1.localToWorld(V(.0,1.075,.28)),.022);
  duck.visible=true;duck.position.set(.92,1.12+.05*Math.sin(t*1.5),-1.3);duck.rotation.set(.1,2.6,.3*Math.sin(t));duck.scale.setScalar(1.0);
  GO.visible=true;for(let j=0;j<90;j++){const r=j<5?.03+.035*h2(j,4):0;gota(j,-.95+.25*h2(j,1)+.03*Math.sin(t+j),1.3+.7*h2(j,2)+.04*Math.sin(t*1.2+j*2),-.5,r)}GO.instanceMatrix.needsUpdate=true}
 if(k=='copo'){CPl.visible=CPv.visible=true;const v=ss(du*.42,du*.8,a),ry=-.45+.25*Math.sin(t*.8);setC(CPl,.46,v*1.0);for(const q of[CPl,CPv]){q.position.set(-.24,.95+.05*Math.sin(t*1.5),0);q.rotation.set(.18,ry,.06*Math.sin(t*1.2));q.scale.setScalar(1.05)}SET.visible=a>du*.42;if(SET.visible){CPv.updateMatrixWorld(true);const g=ss(du*.42,du*.55,a);SET.position.copy(CPv.localToWorld(V(1.12,.72+.12*Math.sin(t*5),.15)));SET.rotation.set(0,0,-.32);SET.scale.setScalar(1.05*g+.01)}}
 if(k=='curva'){const R_=2.35,cy_=-1.05,f0=-.34,T0=.9,w0=.6/(du-1.6),v=Math.min(a-T0,du-1.5),fi=f0+w0*(v<0?v*.3:v);terra(0,cy_,0,R_,.9+(a)*w0,.12);EA.rotation.set(0,0,-w0*(a-T0));CS.visible=true;CS.position.set(Math.sin(fi)*R_,cy_+Math.cos(fi)*R_,0);CS.rotation.set(0,0,-fi);BO.visible=true;const hh=.2,P0=V(Math.sin(f0)*(R_+hh),cy_+Math.cos(f0)*(R_+hh),.12),Td=V(Math.cos(f0),-Math.sin(f0),0);let rr=Math.max(0,v)*w0*(R_+hh);let q=P0.clone().addScaledVector(Td,rr);if(v<0){q=V(Math.sin(fi)*(R_+hh),cy_+Math.cos(fi)*(R_+hh),.12)}else{const lim=R_+.52,d=V(q.x,q.y-cy_,0).length();if(d>lim){q.x*=lim/d;q.y=cy_+(q.y-cy_)*lim/d}}BO.position.copy(q);BO.scale.setScalar(.125);s._=[P0,Td,rr,R_,cy_,f0,fi,v]}
 if(k=='dez'){TX.visible=RG.visible=true;Z.position.set(-.42,0,0);Z.rotation.y=.12;const H=p[3];noP(CN,[H[0]+.02,H[1]+.12,H[2]+.14],[0,.3,0]);PF.visible=false;const Tz=.5,tt=cl((a-Tz)/(du-1.15)),y0=1.42,y1=3.4;BO.visible=true;post2.push(()=>{const b=Z.localToWorld(V(H[0]+.02,1.42,H[2]+.14));BO.position.set(b.x,mix(y0,3.37,tt*tt),b.z)});BO.scale.set(.15,.15*(tt>=1?.6:1),.15);RG.position.set(1.0,2.32,-.1);lk=[.45,mix(-.2,.95,tt)];s._=tt}
 cam.up.set(0,1,0);po.x+=Math.sin(t*61)*shk+Math.sin(t*.9)*.03;po.y+=Math.cos(t*53)*shk+Math.sin(t*.7)*.02;cam.position.copy(po);cam.lookAt(lo);cam.updateMatrixWorld();sky.position.copy(cam.position);
 const ce=sc=='ceu';const c=FC[k]||(ce?[0x0a0a30,0x2a2060,0]:cz?[0x5aa9f4,0xbfe2ff,0]:[0x2a1c58,0x6a50b0,0]);U.a.value.set(c[0]);U.b.value.set(c[1]);if(sc=='dois')Do.userData.f.material.color.set(c[2]);U.s.value=ce?1:0;U.n.value=ce?.5:0;U.t.value=t;U.be.value=0;
 key.color.set(0xfff2dc);key.intensity=ce?2.7:cz?mix(2.5,2.0,q01):2.5;const kp=V(-2.6,6,5.5).lerp(V(-2.2,-4.2,3.4),q01);key.position.copy(kp).add(cz?V(0,q01*CE,0):V(0,0,0));key.target.position.set(0,cz?C.y:1.2,0);hemi.color.set(0xf4f8ff);hemi.groundColor.set(cz?cc(0x9aa0b8,0xd8e4f8,q01).getHex():0x8a88a0);hemi.intensity=1.1;S.environmentIntensity=.35;S.fog=null;rim.color.set(0xa8c0ff);rim.intensity=1;nl.distance=3;
 /* bracos: mistura com a pose da cena anterior */
 const en=ss(0,.2,a),pp=i&&SH[i-1].p&&SH[i-1].s==sc?P[SH[i-1].p]:p;p=p.map((q,j)=>Array.isArray(q)?q.map((v,m)=>mix(pp[j][m],v,en)):q);if(Z.visible){arms(p,t,shk>.015);
 const b_=Math.sin(t*2.4)*.012;body.scale.set(1-b_*.5,1+b_,1);HD.position.y=1.72+b_*1.5+(talkZ?env*.03:0);
 HD.rotation.set(-lk[1]*.2-q01*.22+(talkZ?Math.sin(t*6)*.025:0),lk[0]*.42+Math.sin(t*1.1)*.03,Math.sin(t*1.7)*.03);
 const fl_=cz&&t<TF?ss(0,1.5,t)*(1-ss(TF-.4,TF,t)):0;LG.forEach(l=>{const b=.12*Math.sin(t*2.1+l.s*1.4)*fl_;l.b.position.set(l.s*(.21+.07*q01),.09,.07+b-.05*q01);l.b.rotation.x=.35*fl_;link(l.a,V(l.s*.18,.56,0),V(l.b.position.x,.15,l.b.position.z-.03),.145)});
 const bl=(t*.37+.13)%1<.045||(t*.61+.4)%1<.03?.1:1;eyes.forEach(([g,q])=>{g.scale.y=x.e*(i==0&&a<.3?1:bl);g.scale.x=mix(1,x.e,.5);q.position.set(lk[0]*.045,cl(lk[1],-1,1)*.045,0)});brows.forEach((q,j)=>{const m=j?1:-1;q.position.y=.215+x.b+(talkZ?env*.012:0);q.rotation.z=Math.PI/2+m*x.r});
 mouth(x.w*(talkZ?1-env*.18:1),x.s,talkZ?.012+env*.12:x==E_.shock?.07:x==E_.happy?.05:0);cheek.forEach(q=>q.visible=false)}
 Z.updateMatrixWorld(true);post2.forEach(q=>q());
 if(N.visible){nl.intensity=.4;N.position.y+=Math.sin(t*2.3)*.04;N.up.copy(cz?up_:UP);N.lookAt(mix(N.position.x,cam.position.x,.8),cam.position.y,cam.position.z);N.rotateZ(Math.sin(t*1.9)*.07);nb.forEach((q,j)=>{const v=talkN?.02+env*.075*(.5+.5*Math.sin(t*31+j*1.7)):.012;q.scale.set(.02,v,.012)});const q=(t*.43)%1<.04?.15:1;ne.forEach(m=>m.scale.y=.045*q)}else nl.intensity=0;nl.position.set(0,0,.5);
 R.render(S,cam);o.drawImage(R.domElement,0,0,W,H);
 const vg=o.createRadialGradient(W/2,H*.45,H*.3,W/2,H*.5,H*.72);vg.addColorStop(0,'rgba(5,3,25,0)');vg.addColorStop(1,'rgba(5,3,25,.2)');o.fillStyle=vg;o.fillRect(0,0,W,H);
 if(cover){txt(cover[0],W/2,265,`900 ${cover[2]||140}px Poppins`,'#fff',30);txt(cover[1],W/2,440,`900 ${cover[3]||150}px Poppins`,'#ffd23d',32);return}
 if(t<3.4)qbox(t,t<.3?mix(.92,1,ss(0,.3,t)):1-ss(3.2,3.4,t)*.999);
 const op=(kk,sel)=>{opc('MOLHA','SECO',kk,sel,'#a0561c','#e0922a');if(kk>.9)txt('O PÃO?',W/2,412,'800 50px Poppins','#fff',14)};
 const tr_=(A,B_,c_,w_=9)=>{o.save();o.setLineDash([22,18]);o.strokeStyle=c_;o.lineWidth=w_;o.lineCap='round';o.beginPath();A.forEach((q,j)=>{pv.copy(q).project(cam);o[j?'lineTo':'moveTo']((pv.x+1)*W/2,(1-pv.y)*H/2)});o.stroke();o.restore()};
 if(k=='escolha')op(pop(a-1.15),-1);if(k=='molho')op(1,0);if(k=='seco')op(1,1);
 if(k=='tensao'&&a>.9)pill('TENSÃO SUPERFICIAL',a<2.2?230:230,pop(a-2.2),'#0f7a8a',62);
 if(k=='saco')pill('NA ESTAÇÃO ESPACIAL',230,pop(a-.5),'#5a3ad8',60);
 if(k=='copo'){pill('COPO ESPACIAL',230,pop(a-.6),'#4a22b8',66);if(a>du*.42)lab('VINCO',.6,2.62,0,pop(a-du*.42)*1.5,'#ffd23d',0)}
 if(k=='curva'){const[P0,Td,rr,R_,cy_,f0,fi,v]=s._;if(v>0){tr_([P0,P0.clone().addScaledVector(Td,2.75)],0,'#ffd23d');const A=[];for(let j=0;j<=20;j++){const q=mix(f0,f0+1.05,j/20);A.push(V(Math.sin(q)*(R_+.2),cy_+Math.cos(q)*(R_+.2),.3))}tr_(A,0,'#fff');lab('CASA: FAZ A CURVA',0,.66,.3,pop(a-du*.42)*1.25,'#fff',0);lab('SOLTO: SEGUE RETO',.0,2.56,.3,pop(a-du*.7)*1.25,'#ffd23d',0)}pill('A TERRA GIRA',230,pop(a-1.1)*(a<du*.42?1:1),'#1a5ad0',62)}
 if(k=='dez'){const v=s._;big(`${Math.round(v*10)} s`,250,pop(a-.4),'#ffd23d',150,300);lab('1,4 m',.98,.98,-.1,pop(a-.9)*1.2,'#fff',0);if(a>1.2)txt('EM SÃO PAULO',300,322,'800 46px Poppins','#fff',13)}
 if(k=='liga'){const g=ss(TD,st[i+1],t);o.save();o.translate(W/2,240);const kk=pop(a-.3);o.scale(kk,kk);o.fillStyle='#1c1440';o.beginPath();o.roundRect(-330,-70,660,130,40);o.fill();o.fillStyle='#fff';o.font='800 42px Poppins';o.textAlign='center';o.fillText('GRAVIDADE',0,-18);o.fillStyle='#4a4080';o.beginPath();o.roundRect(-280,6,560,30,15);o.fill();o.fillStyle='#3ad07a';o.beginPath();o.roundRect(-280,6,30+530*g,30,15);o.fill();o.restore()}
 if(k=='fim'){const f0=du-1.55;if(a>.35&&a<f0-.1)pill('SEGUE O ZÉ',270,pop(a-.4)*(1+.03*Math.sin(t*7)),'#ff3d5a',78);if(a>=f0)op(pop(a-f0),0)}
 captions(i,t)};
window.shots=st;draw(0);window.ready=true;
