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
function qbox(a,k){o.save();o.translate(W/2,205);o.scale(k,k);o.shadowColor='rgba(5,3,25,.45)';o.shadowBlur=26;o.shadowOffsetY=8;o.fillStyle='#fff';o.beginPath();o.roundRect(-405,-84,810,206,42);o.fill();o.shadowColor='transparent';o.fillStyle='#ff3d5a';o.beginPath();o.roundRect(-215,-122,430,72,36);o.fill();o.textAlign='center';o.fillStyle='#fff';o.font='800 38px Poppins';o.fillText('PERGUNTA DO DIA',0,-72);o.fillStyle='#1c1440';o.font='900 52px Poppins';o.fillText('E se uma colher de estrela de',0,22,750);o.fillText('nêutrons caísse no mar?',0,90,750);o.restore()}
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
const nsT=ptex((x,y,z)=>{const v=fb(x*3+2,y*3,z*3,5),w=fb(x*9,y*9+4,z*9,3);return lm([96,150,255],[236,248,255],(v-.3)*2.4+(w-.45)*.7)});
const astro=(p,gs=1)=>{const g=new T.Group();p.add(g);const b=new T.Mesh(SG,bas(0xffffff,{map:nsT}));g.add(b);g.userData.b=b;g.userData.f=face(g,1);const m=bas(0x14206a);g.userData.br=[-1,1].map(s=>{const q=el(m,s*.3,.42,.9,.16,.035,.04,g);q.rotation.z=s*.45;q.castShadow=false;return q});g.userData.g=[glow(0x4a8aff,4.2*gs,g,0,0,-.5,.85),glow(0xbfe0ff,2.9*gs,g,0,0,-.3,.6)];return g};
const chr=M(0xd4dcec,.2,{metalness:.7}),CO=new T.Group();S.add(CO);{el(chr,0,0,0,.2,.28,.07,CO);el(M(0x8a96b0,.3,{metalness:.6}),0,.01,.035,.155,.225,.055,CO);link(cy(chr,CO),V(0,.24,0),V(0,.98,0),.032);el(chr,0,1.0,0,.07,.11,.035,CO)}
const GR=astro(S,.8),CPO=new T.Mesh(SG,new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:{value:0},k:{value:1},c:{value:new T.Color(0x4df3ff)}},vertexShader:'varying vec3 n,v,p;void main(){p=position;vec4 q=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-q.xyz);gl_Position=projectionMatrix*q;}',fragmentShader:'varying vec3 n,v,p;uniform float t,k;uniform vec3 c;void main(){float f=pow(1.-abs(dot(n,v)),2.);float a=atan(p.x,p.z)*7.,b=p.y*9.;float g=smoothstep(.9,1.,max(abs(sin(a)),abs(sin(b+t*2.))));gl_FragColor=vec4(c*1.3,(f*.95+g*.28+.07)*k);}'}));S.add(CPO);
/* V38: e se uma colher de estrela de neutrons caisse no mar */
Object.assign(P,{vara:[[-.42,.86,.42],[-.02,.92,.66],[.66,1.0,.2],[.56,1.22,.5],0,0],solta:[[-.7,1.2,.1],[-.95,1.65,.2],[.7,1.2,.1],[.95,1.62,.15],0,0],quer:[[-.62,.88,.2],[-.8,1.0,.42],[.66,1.12,.1],[.84,1.58,.2],0,1],olha:[[-.62,.88,.2],[-.8,1.0,.42],[.7,1.08,-.02],[1.02,1.3,-.1],0,1],tigela:[[-.5,.82,.36],[-.2,.86,.66],[.5,.82,.36],[.2,.86,.66],0,0],voce:[[-.62,.88,.2],[-.8,1.0,.42],[.56,.92,.34],[.42,1.0,.72],0,2],pensa:[[-.55,.82,.3],[-.1,.8,.5],[.62,.95,.34],[.3,1.34,.62],0,0]});
/* colete salva-vidas */
{const v=M(0xffe14a,.75),c=M(0xffffff,.6);for(const s of[-1,1]){rb(v,.3,.52,.2,.08,s*.19,.92,.3,body);rb(v,.26,.24,.62,.09,s*.27,1.13,.0,body)}rb(v,.7,.5,.16,.07,0,.93,-.58,body);rb(c,.72,.07,.24,.03,0,.82,.31,body);rb(dk,.12,.1,.05,.02,0,.82,.44,body)}
/* mar com morro puxado pela colher: altura A/raiz(r2+b2), como na conta (energia igual na superficie) */
const SX=1.15,SZ=-4.5,LV=-2.2,BB=1.2;
const Ma=mk('mar'),agM=new T.ShaderMaterial({transparent:true,uniforms:{t:{value:0},h:{value:4.3},lv:{value:LV},sp:{value:V(SX,2.6,SZ)},gl:{value:1},wv:{value:1},rg:{value:V(0,0,0)}},vertexShader:`varying vec3 w;uniform float t,h,lv,wv;uniform vec3 rg;
float H(vec2 p){float r=length(p-vec2(${SX},${SZ}));float a=.05*sin(p.x*1.5+t*2.2)+.045*sin(p.y*2.1-t*1.9+p.x*.6)+.028*sin(p.x*3.7-p.y*2.9+t*3.1);return lv+a*wv+h*${BB}/sqrt(r*r+${(BB*BB).toFixed(3)})+rg.x*exp(-pow((r-rg.y)/.7,2.));}
void main(){vec4 q=modelMatrix*vec4(position,1.);q.y=H(q.xz);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}`,fragmentShader:`varying vec3 w;uniform float t,h,lv,gl,wv;uniform vec3 sp,rg;
float H(vec2 p){float r=length(p-vec2(${SX},${SZ}));float a=.05*sin(p.x*1.5+t*2.2)+.045*sin(p.y*2.1-t*1.9+p.x*.6)+.028*sin(p.x*3.7-p.y*2.9+t*3.1);return lv+a*wv+h*${BB}/sqrt(r*r+${(BB*BB).toFixed(3)})+rg.x*exp(-pow((r-rg.y)/.7,2.))+.012*sin(p.x*9.+p.y*5.+t*4.)+.01*sin(p.x*-6.+p.y*11.-t*5.);}
void main(){vec2 p=w.xz;float e=.03;float a=H(p);vec3 n=normalize(vec3(a-H(p+vec2(e,0.)),e,a-H(p+vec2(0.,e))));vec3 v=normalize(cameraPosition-w);vec3 l=normalize(vec3(-.45,.75,.5));float d=length(w-cameraPosition),r=length(p-vec2(${SX},${SZ}));
float di=.55+.5*max(0.,dot(n,l));float fr=pow(1.-max(0.,dot(n,v)),3.);float up=clamp((w.y-lv)/5.,0.,1.);
vec3 c=mix(vec3(.005,.16,.36),vec3(.01,.42,.55),up*1.1)*di*1.35;c=mix(c,vec3(.45,.75,.95),fr*.5);c+=vec3(1.)*pow(max(0.,dot(reflect(-l,n),v)),60.)*.8;
float an=atan(p.y-(${SZ}),p.x-(${SX}));float k=smoothstep(.62,1.,sin(an*13.+sin(r*2.6+t*3.)*1.2)*.5+.5)*smoothstep(.35,.95,sin(w.y*5.-t*7.+an*3.)*.5+.5);c=mix(c,vec3(.85,.98,1.),k*.55*smoothstep(.12,.45,up)*smoothstep(3.6,1.2,r));
float fo=smoothstep(.93,1.,sin(p.x*2.2+sin(p.y*1.7+t)*2.)*.5+.5)*smoothstep(.0,.1,a-lv-h*${BB}/sqrt(r*r+${(BB*BB).toFixed(3)}));c=mix(c,vec3(1.),fo*.5*(1.-smoothstep(10.,30.,d)));c=mix(c,vec3(1.),smoothstep(.15,.8,rg.x)*exp(-pow((r-rg.y)/.35,2.))*.7);
vec3 q=sp-cameraPosition;float m=length(q-(-v)*dot(q,-v));float g=exp(-m*m/.75)*gl;c+=vec3(.12,.5,.95)*g*.75;
c=mix(c,vec3(.55,.82,.96),smoothstep(25.,120.,d)*.85);gl_FragColor=vec4(c,mix(.96,.5,g*step(0.,dot(q,-v))));
#include <colorspace_fragment>
}`});
{const g=new T.RingGeometry(.0001,1,150,130),a=g.attributes.position;for(let i=0;i<a.count;i++){const x=a.getX(i),y=a.getY(i),r=Math.hypot(x,y),k=r>0?170*Math.pow(r,2.6)/r:0;a.setXYZ(i,x*k,0,y*k)}const id=g.index.array;for(let i=0;i<id.length;i+=3){const q=id[i];id[i]=id[i+1];id[i+1]=q}var AG=new T.Mesh(g,agM);agM.side=2;AG.position.set(SX,0,SZ);AG.frustumCulled=false;AG.renderOrder=3;Ma.add(AG)}
/* nuvens */
{const m=bas(0xffffff,{fog:false});[[-16,17,-90,6],[13,22,-95,7],[24,13,-100,5],[-30,12,-100,5]].forEach(([x,y,z,s],i)=>{for(let k=0;k<5;k++)el(m,x+(k-2)*s*.55,y+(h2(i,k)-.3)*s*.25,z,s*(.4+.25*h2(i,k+4)),s*.26,s*.2,Ma).castShadow=false})}
/* plataforma: tabuas em fileiras; as 3 do fundo se soltam */
const DK=new T.Group();Ma.add(DK);const TBm=[M(0xd9955a,.8),M(0xc98048,.8)],ROW=[...Array(9)].map((_,i)=>{const q=rb(TBm[i%2],3.7,.13,.3,.03,0,-.07,.95-i*.32,DK);for(const s of[-1,1])el(met,s*1.6,.0,.95-i*.32,.03,.02,.03,DK).userData.i=i;return q});
{const b=M(0x8a5530,.85);for(const s of[-1,1]){rb(b,.16,.2,1.95,.03,s*1.45,-.24,.12,DK);for(const z of[.8,-.45]){const f=cy(M(0xff5a3a,.5),DK);f.scale.set(.27,.6,.27);f.position.set(s*1.45,-.62,z);const w=cy(whi,DK);w.scale.set(.275,.16,.275);w.position.set(s*1.45,-.6,z)}}}
/* cadeira listrada de dobrar, balde */
const lsT=canv(256,256,g=>{for(let i=0;i<8;i++){g.fillStyle=i%2?'#ffffff':'#ff3d6a';g.fillRect(i*32,0,32,256)}});
const CD=new T.Group();S.add(CD);{const w=M(0xf5d08a,.6),f=new T.MeshStandardMaterial({map:lsT,roughness:.8,side:2});for(const s of[-1,1]){link(cy(w,CD),V(s*.42,0,.42),V(s*.42,1.25,-.32),.035);link(cy(w,CD),V(s*.42,0,-.4),V(s*.42,.62,.44),.035);link(cy(w,CD),V(s*.42,.6,.42),V(s*.42,.62,-.02),.03)}link(cy(w,CD),V(-.42,1.25,-.32),V(.42,1.25,-.32),.035);link(cy(w,CD),V(-.42,.62,.44),V(.42,.62,.44),.035);const g=new T.PlaneGeometry(.78,1,1,16),a=g.attributes.position;for(let i=0;i<a.count;i++){const v=.5-a.getY(i),z=mix(.44,-.32,1-v),y=mix(1.24,.6,v)-.42*Math.sin(v*3.14);a.setXYZ(i,a.getX(i),y,z)}g.computeVertexNormals();const q=new T.Mesh(g,f);q.castShadow=true;CD.add(q)}
const BL=new T.Group();S.add(BL);{const m=new T.MeshStandardMaterial({color:0x2ad06a,roughness:.4,side:2}),q=new T.Mesh(new T.CylinderGeometry(.24,.17,.42,28,1,true),m);q.castShadow=true;BL.add(q);const b=cy(m,BL);b.scale.set(.17,.02,.17);b.position.y=-.2;const r=new T.Mesh(new T.TorusGeometry(.24,.022,8,30),whi);r.rotation.x=1.57;r.position.y=.21;BL.add(r);const h=new T.Mesh(new T.TorusGeometry(.23,.014,8,24,3.14),met);h.position.y=.21;BL.add(h)}
/* vara */
const VA=new T.Mesh(new T.BufferGeometry(),M(0xf0c23a,.45));VA.castShadow=true;VA.frustumCulled=false;S.add(VA);const vara=pts=>{VA.visible=true;VA.geometry.dispose();VA.geometry=new T.TubeGeometry(new T.CatmullRomCurve3(pts),40,.034,10)};
/* peixes assustados */
const FI=[0xff9a2a,0xff5aa0,0xffd23d,0x7ae05a,0xff6a4a].map((c,i)=>{const g=new T.Group();S.add(g);const m=M(c,.45);el(m,0,0,0,.24,.15,.1,g);const t=new T.Mesh(new T.ConeGeometry(.13,.2,4),m);t.rotation.z=-1.57;t.position.x=-.28;t.scale.z=.35;g.add(t);el(M(0xffffff,.7),.0,-.05,0,.16,.09,.085,g);for(const s of[-1,1]){el(ew,.13,.05,s*.07,.065,.07,.045,g);el(pu,.15,.05,s*.105,.032,.036,.016,g)}el(bas(0x4a1018),.225,-.03,0,.022,.035,.03,g);g.userData.t=t;return g});
/* gotas */
const GO=new T.InstancedMesh(new T.SphereGeometry(1,12,8),new T.MeshStandardMaterial({color:0x9fe0ff,roughness:.08,emissive:0x1a6aa0,emissiveIntensity:.45}),110);GO.frustumCulled=false;S.add(GO);const zG=()=>{for(let j=0;j<110;j++)sety(GO,j,0,-99,0,.0001,.0001,.0001)};
const POC=[0,1].map(()=>{const q=new T.Mesh(new T.CircleGeometry(1,40),new T.MeshStandardMaterial({color:0x6ab8e0,roughness:.05,transparent:true,opacity:.6}));q.rotation.x=-1.57;S.add(q);return q});
/* tigela de sopa */
const TG=new T.Group();S.add(TG);{const q=new T.Mesh(new T.SphereGeometry(.3,30,16,0,6.283,1.57,1.57),new T.MeshStandardMaterial({color:0x4a7af0,roughness:.35,side:2}));q.scale.y=.8;q.castShadow=true;TG.add(q);const s=cy(M(0xff8a2a,.3),TG);s.scale.set(.285,.02,.285);s.position.y=-.03;for(let i=0;i<5;i++)el(M([0x5ac83a,0xffe07a][i%2],.6),.15*Math.cos(i*1.4),-.0,.15*Math.sin(i*1.4),.045,.025,.045,TG)}
/* raio da Nina */
const RY=new T.Mesh(CG,new T.MeshBasicMaterial({color:0x4df3ff,transparent:true,opacity:.4,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false}));S.add(RY);RY.renderOrder=6;
/* fundo do mar */
const Fu=mk('fun');gnd(Fu,0xd8c48a,.8,0,17);rocks(Fu,0x5a7a8a,8,31);{const cs=[0xff5a8a,0xff9a3a,0xb06af0,0xffd84a];for(let i=0;i<14;i++){const x=(i%2?1:-1)*(.75+h2(i,3)*2.2),z=-.4-h2(i,5)*4,m=M(cs[i%4],.7);for(let k=0;k<4;k++){const a=(k-1.5)*.35;link(cy(m,Fu),V(x,0,z),V(x+Math.sin(a)*.55,.5+.25*h2(i,k),z+.1*k-.15),.055);el(m,x+Math.sin(a)*.55,.5+.25*h2(i,k),z+.1*k-.15,.09,.09,.09,Fu)}}for(let i=0;i<4;i++){const q=new T.Mesh(new T.PlaneGeometry(.8,12),bas(0x9fe8ff,{transparent:true,opacity:.1,blending:T.AdditiveBlending,depthWrite:false,side:2}));q.position.set(-2+i*1.4,5,-3-i*.4);q.rotation.z=.25;Fu.add(q)}}
/* fundo liso das explicacoes */
const Do=mk('dois');{const f=new T.Mesh(new T.CircleGeometry(14,50),M(0xffffff,.9));f.rotation.x=-1.5708;f.receiveShadow=true;Do.add(f);Do.userData.f=f}
const BR=[0x3a8af0,0xff5a3a].map((c,i)=>{const q=rb(M(c,.45),1,1,1,.04,0,0,0,Do);q.castShadow=true;return q});
const SE=[...Array(6)].map((_,i)=>{const g=new T.Group();Do.add(g);const m=M(0xffffff,.4,{emissive:0x9fc0ff,emissiveIntensity:.3});link(cy(m,g),V(0,.55,0),V(0,.2,0),.06);const c=new T.Mesh(new T.ConeGeometry(.16,.26,18),m);c.rotation.x=3.1416;c.position.y=.1;c.castShadow=true;g.add(c);return g});
const NU=new T.Group();Do.add(NU);{const b=el(M(0xb8c0d8,.4),0,0,0,.72,.72,.72,NU);NU.userData.f=face(NU,.72)}
const sinal=(c,s,r)=>{const g=new T.Group();Do.add(g);el(M(c,.35),0,0,0,r,r,r,g);rb(whi,r*.95,r*.24,.05,.02,0,0,r*1.0,g);if(s)rb(whi,r*.24,r*.95,.05,.02,0,0,r*1.0,g);return g};
const PO=sinal(0xf0324a,1,.55),EL=sinal(0x2a8af0,0,.3);
const RGm=new T.Group();Ma.add(RGm);{const m=canv(64,512,g=>{g.fillStyle='#ffffff';g.fillRect(0,0,64,512);for(let i=0;i<=20;i++){g.fillStyle=i%2?'#ff3d5a':'#ffffff';g.fillRect(0,i*25.6,64,25.6)}});const q=new T.Mesh(new T.BoxGeometry(.13,1.6,.05),new T.MeshStandardMaterial({map:m,roughness:.6}));RGm.add(q)}
const st=L.map((l,i)=>i?l.t-.12:0);st.push(D.frames/D.fps);const at=k=>st[L.findIndex(l=>l.k==k)];
const TC=at('cai')+.12,TP=at('pega'),TE_=at('escolha'),TV=at('volta')-.55,TS=at('sobe')+.75,TF=at('fim');
/* altura da colher e do morro pelo tempo total */
const colh=t=>{if(t<TC)return 2.2+.04*Math.sin(t*2);if(t<TP)return 2.2-5.2*(t-TC)**2;if(t<TS)return 2.15+.05*Math.sin(t*1.6);return 2.15+4.2*(t-TS)**2};
const morro=t=>{if(t<TC)return mix(4.1,5.35,cl(t/3.6))+.5*cl((t-3.6)/6);if(t<TP)return Math.max(1.2,5.85-5.0*ss(.25,1.3,t-TC));if(t<TS)return 5.0+.08*Math.sin(t*1.3);return 5.0*(1-ss(.1,1.15,t-TS))};
const anel=t=>t>TC+.75&&t<TP?[1.1*Math.exp(-(t-TC-.75)*.8),(t-TC-.75)*3.2]:t>TS+.5?[1.0*Math.exp(-(t-TS-.5)*1.1),(t-TS-.5)*3.4]:[0,0];
const nivel=(x,z,t)=>LV+morro(t)*BB/Math.sqrt((x-SX)**2+(z-SZ)**2+BB*BB);
/* objetos soltos: presos ao caminho deque -> morro -> deque, pelo tempo total */
const voo=(t,t0,d,A,B)=>{const v=cl((t-t0)/d),k=v*v*(3-2*v)*.4+v*v*.6;return[A.clone().lerp(B,k).add(V(0,Math.sin(v*3.1416)*.9,0)),v]};
const orb=(j,t)=>{const a=t*.5+j*1.57,y=colh(t<TP?Math.min(t,TC+1):t);return V(SX+.95*Math.cos(a),y-1.0-.35*(j%2)+.1*Math.sin(t*1.4+j),SZ+.55*Math.sin(a)+.25)};
const DEF={
abre:{s:'mar',c:[.35,2.2,11.2,.25,1.3,-1],d:[.35,2.15,10.7,.3,1.32,-1],p:'vara',x:'shock'},
segura:{s:'mar',c:[.3,2.15,10.6,.28,1.32,-1],d:[.25,2.1,10.2,.25,1.35,-1],p:'vara',x:'worry',N:[-1.0,2.72,.3,.42]},
balde:{s:'mar',c:[.1,2.3,10.4,.22,1.42,-1],d:[.3,2.3,10.6,.32,1.45,-1],p:'vara',x:'shock'},
tabua:{s:'mar',c:[.45,3.6,11.2,.15,1.05,-1.2],d:[.6,3.8,11.2,.2,1.05,-1.2],p:'vara',x:'shock'},
cai:{s:'mar',c:[.1,2.8,11.8,.15,.95,-1.4],d:[.1,2.7,11.4,.15,.8,-1.4],p:'solta',x:'shock'},
pega:{s:'fun',c:[-.2,2.0,8.6,.0,1.85,0],d:[.1,1.9,7.9,.0,1.8,0],N:[-.95,2.85,.3,.44]},
escolha:{s:'mar',c:[-.1,2.0,9.2,.05,1.45,-1],d:[-.05,1.95,8.8,.0,1.45,-1],p:'quer',x:'happy'},
mar:{s:'mar',c:[-.25,1.9,7.9,-.15,1.4,-1],d:[-.25,1.9,7.6,-.15,1.4,-1],p:'solta',x:'happy'},
areia:{s:'mar',c:[0,2.0,8.6,.12,1.5,-1],d:[0,2.0,8.3,.12,1.5,-1],p:'idle',x:'flat',N:[.72,1.3,.8,.5]},
como:{s:'mar',c:[.1,2.3,9.8,.32,1.7,-1],d:[.2,2.3,9.3,.38,1.75,-1],p:'pensa',x:'worry'},
pesa:{s:'dois',c:[-.1,1.9,7.6,0,1.7,0],d:[.15,1.85,6.9,0,1.75,0],N:[-.85,2.85,.2,.4]},
um:{s:'dois',c:[-.2,1.7,9.6,0,1.6,0],d:[.1,1.7,9.3,0,1.6,0],N:[-.72,2.75,.2,.55]},
volta:{s:'mar',c:[.35,2.6,10.4,.2,1.25,-1],d:[.3,2.4,9.8,.2,1.2,-1],p:'olha',x:'shock'},
campo:{s:'mar',c:[.9,3.1,6.3,.85,1.9,-4],d:[.95,3.0,5.6,.9,2.0,-4],N:[-.35,3.35,-3.2,.48]},
mundo:{s:'mar',c:[-.35,1.9,8.2,-.25,1.45,-1],d:[-.4,1.9,7.6,-.3,1.45,-1],p:'solta',x:'shock'},
nada:{s:'mar',c:[17,-1.25,42,3.2,.3,-4],d:[16.6,-1.3,41.2,3.2,.4,-4],p:'idle',x:'flat',N:[0,0,0,.42]},
desliga:{s:'mar',c:[.0,2.1,9.0,.1,1.55,-1],d:[.05,2.1,8.6,.15,1.55,-1],p:'olha',x:'smug'},
explode:{s:'dois',c:[-.1,1.9,8.8,0,1.8,0],d:[.1,1.85,8.4,0,1.8,0]},
neutron:{s:'dois',c:[-.1,1.9,8.4,0,1.75,0],d:[.1,1.85,8.0,0,1.75,0],N:[-.9,2.95,.2,.38]},
sopa:{s:'mar',c:[-.35,1.9,7.8,-.3,1.4,-1],d:[-.4,1.85,7.3,-.35,1.4,-1],p:'tigela',x:'shock'},
sobe:{s:'mar',c:[.35,2.8,11.4,.3,1.35,-1.4],d:[.35,2.6,11.0,.3,1.2,-1.4],p:'olha',x:'happy',N:[-1.05,2.8,.2,.42]},
fim:{s:'mar',c:[.1,2.1,9.4,.1,1.35,-.6],d:[.1,2.0,8.8,.08,1.3,-.6],p:'voce',x:'happy'}};
const SH=L.map(l=>({k:l.k,...DEF[l.k]}));
const FC={pesa:[0x3a2aa8,0xb8b0ff,0x8478e0],um:[0x12a06a,0xd0ffe4,0x58cf98],explode:[0xe0523a,0xffe0b8,0xf59a62],neutron:[0x1f8ac8,0xd0f2ff,0x62bce4]};
window.draw=(f,cover)=>{const t=f/D.fps;let i=0;while(i<SH.length-1&&t>=st[i+1])i++;const s=SH[i],a=t-st[i],du=st[i+1]-st[i];
 const u=cl(a/du),k=s.k,sc=s.s,env=(D.env[f]||0)*.6+(D.env[f+1]||0)*.4,e=u*(1.6-.6*u),is=(...l)=>l.includes(k),mr=sc=='mar';
 for(const n in sets)sets[n].visible=n==sc;const wz=L[i].w!='n',on=t>=L[i].t-.03&&t<L[i].t+L[i].d,talkZ=wz&&on,talkN=!wz&&on;
 for(const q of[...FL_,...FM,duck,EA,AT,PT,IS,LAN,CO,GR,CPO,CD,BL,VA,...FI,GO,...POC,TG,RY,...BR,...SE,NU,PO,EL,RGm])q.visible=false;FOG.intensity=0;scf.visible=false;HG.visible=true;lamp.intensity=.25;zG();
 Z.visible=!!s.p;N.visible=!!s.N&&!cover;Z.scale.setScalar(1);let x=E_[s.x||'flat'],p=P[s.p||'idle'],shk=0,lk=[0,.05];
 const cp=s.c.map((v,j)=>mix(v,s.d[j],e)),po=V(cp[0],cp[1],cp[2]),lo=V(cp[3],cp[4],cp[5]);if(i&&!is('segura','cai'))po.lerp(lo,.03*Math.exp(-a*7));
 if(N.visible){N.position.set(...s.N.slice(0,3));N.scale.setScalar(s.N[3])}
 let ZX=-.55,zr=0,zrx=0,zy=0;const drop=(j,X,Y,Zz,r)=>sety(GO,j,X,Y,Zz,r*.85,r*1.15,r*.85);
 const YC=colh(t);
 const bolha_=(X,Y,Zz,sc_,g=1)=>{CO.visible=GR.visible=CPO.visible=true;CO.position.set(X,Y,Zz);CO.rotation.set(0,0,.1*Math.sin(t*1.7));CO.scale.setScalar(sc_);GR.position.set(X,Y+.02*sc_,Zz+.12*sc_);GR.scale.setScalar(.125*sc_*g);GR.rotation.set(0,.1*Math.sin(t*2),0);CPO.position.set(X,Y+.1*sc_,Zz);CPO.scale.setScalar(.62*sc_);CPO.material.uniforms.t.value=t;CPO.material.uniforms.k.value=1};
 if(mr){agM.uniforms.t.value=t;agM.uniforms.h.value=morro(t);const[r1,r2]=anel(t);agM.uniforms.rg.value.set(r1,r2,0);agM.uniforms.sp.value.set(SX,YC,SZ);agM.uniforms.gl.value=t>TS+1.2?0:1;agM.uniforms.wv.value=k=='nada'?.3:1;
  if(t<TP||(t>=TE_&&t<TS+1.6))bolha_(SX,YC,SZ,1.3);
  /* tabuas do fundo: 8, 7 e 6 */
  ROW.forEach((q,j)=>{const z0=.95-j*.32,t0=at('tabua')-.15+(8-j)*.42;q.visible=true;if(j<6||t<t0){const w=j>5?ss(t0-1.6,t0,t):0;q.position.set(0,-.07+.05*w*Math.abs(Math.sin(t*17+j)),z0);q.rotation.set(-.12*w*Math.abs(Math.sin(t*17+j)),0,0);q.scale.setScalar(1)}else{const[v,g]=voo(t,t0,1.0,V(0,-.07,z0),V(SX-.2+(j-7)*.5,Math.min(YC,2.6)-1.35,SZ+.2));if(g>=1){const b=t>TP;q.position.copy(V(SX+(j-7)*.75,nivel(SX+(j-7)*.75,SZ+2.1,t)+.02+(b?0:0),SZ+2.1+.2*(j%2)));q.rotation.set(.75,.5*(j-7)+.1*Math.sin(t*1.3+j),.1*Math.sin(t+j));q.scale.set(.5,1,1)}else{q.position.copy(v);q.rotation.set(-g*3,g*1.2,g*(j-6.5)*2);q.scale.set(1-.5*g,1,1)}}});
  DK.children.forEach(q=>{if(q.userData.i!==undefined){const w=q.userData.i;q.visible=w<6||t<at('tabua')-.15+(8-w)*.42-.9}});
  /* balde: escorrega, voa, fica no morro, volta */
  const tb=3.7,B0=V(-1.15,.22,.35);BL.visible=true;{if(t<tb){const w=ss(2.6,tb,t);BL.position.set(-1.15+.1*w,.22,.45-.4*w);BL.rotation.set(-.25*w*Math.abs(Math.sin(t*14)),0,.1*Math.sin(t*14)*w)}else if(t<TV){const[v,g]=voo(t,tb,2.3,V(-1.05,.22,.05),orb(0,t));BL.position.copy(v);if(t<tb+2.3)BL.position.y+=1.5*Math.sin(g*3.1416);BL.rotation.set(-g*5+t*.0,t*.4,g*4)}else{const v=ss(TV+.15,TV+1.0,t);BL.position.lerpVectors(orb(0,t),V(-1.18,.22,.5),v);BL.position.y+=1.7*Math.sin(v*3.1416);BL.rotation.set(-5*(1-v),0,4*(1-v))}}
  /* cadeira */
  const tc=at('tabua')+1.0,C0=V(.95,0,-.55);CD.visible=true;CD.scale.setScalar(1);{if(t<tc){const w=ss(tc-1.3,tc,t);CD.position.set(.95,.05*w*Math.abs(Math.sin(t*15)),-.55-.25*w);CD.rotation.set(-.18*w*Math.abs(Math.sin(t*15)),-.35,.04*w*Math.sin(t*15))}else if(t<TV){const[v,g]=voo(t,tc,1.15,V(.95,0,-.8),orb(2,t));CD.position.copy(v);CD.rotation.set(-g*2.6+.3*Math.sin(t*.8)*g,-.35+g*.8,g*.9);CD.scale.setScalar(1-.25*g)}else{const v=ss(TV,TV+.85,t);CD.position.lerpVectors(orb(2,t),V(.95,0,-.2),v);CD.position.y+=1.5*Math.sin(v*3.1416)+(v>=1?.08*Math.abs(Math.sin((t-TV-.85)*9))*Math.exp(-(t-TV-.85)*5):0);CD.rotation.set(-2.6*(1-v),-.35+.8*(1-v),.9*(1-v));CD.scale.setScalar(.75+.25*v)}}
  if(t>TV+.8){POC.forEach((q,j)=>{q.visible=true;q.position.set(j?-1.18:.95,.004+j*.002,j?.5:-.1);const g=ss(TV+.8,TV+4,t);q.scale.setScalar((j?.34:.62)*(.4+.6*g))});}
  GO.visible=true;if(t>TV+.5)for(let j=0;j<26;j++){const c=j<18,v=(h2(j,1)+t*1.1)%1,X=c?.95+(h2(j,2)-.5)*.85:-1.18+(h2(j,2)-.5)*.45,Z0=c?-.2+(h2(j,3)-.5)*.6:.5+(h2(j,3)-.5)*.3,y0=c?.35+.75*h2(j,4):.4;if(t<TV+.95){drop(j,CD.position.x+(h2(j,2)-.5),CD.position.y+h2(j,4)-.5*v,CD.position.z,.035)}else drop(j,X,y0*(1-v*v),Z0,.03*(1-.4*v))}
  /* agua voando para a bolha */
  if(t<TC)for(let j=26;j<70;j++){const v=(h2(j,1)+t*(.5+.4*h2(j,2)))%1,an=h2(j,3)*6.283,r=mix(2.6,.55,v);const X=SX+Math.cos(an)*r,Zz=SZ+Math.abs(Math.sin(an))*r*.8+.3;drop(j,X,nivel(X,Zz,t)+.12+.55*Math.sin(v*3.14)*h2(j,5),Zz,.025+.045*h2(j,6)**2)}
  if(r1>.05)for(let j=70;j<110;j++){const v=(t-(t>TS?TS+.5:TC+.75))*1.1,an=h2(j,3)*6.283,r=v*(1.2+1.8*h2(j,4));drop(j,SX+Math.cos(an)*r,LV+1+(t<TP?1.2:0)+v*(3.2+2*h2(j,5))-3.6*v*v,SZ+Math.sin(an)*r,.05+.07*h2(j,6))}
  /* peixes na beira do morro; quando ele desce, voltam a nadar */
  FI.forEach((q,j)=>{q.visible=true;const an=.35+j*.56+.16*Math.sin(t*.9+j*2),r=2.15+.35*(j%2)+.1*Math.sin(t*1.7+j),X=SX+Math.cos(an)*r*(j<2?1:1),Zz=SZ+Math.sin(an)*r;const y=nivel(X,Zz,t);q.position.set(X,y+.1+(t>TS+.5?.5*Math.max(0,Math.sin(t*4+j*1.7)):.05*Math.sin(t*7+j)),Zz);const sd=X>SX?1:-1;q.rotation.set(0,sd>0?-.35:3.14+.35,.35+.15*Math.sin(t*9+j));q.scale.setScalar(1.25);q.userData.t.rotation.y=.6*Math.sin(t*18+j)});
  /* um peixe no balde, no fim */
  if(t>TV+1.05){const q=FI[4];q.position.set(-1.18,.5+.13*Math.max(0,Math.sin(t*2.6)),.5);q.rotation.set(0,-.4,1.0+.15*Math.sin(t*8));q.scale.setScalar(.95)}
  /* Ze e vara */
  if(t<TC){const w=.05*Math.sin(t*15);const pull=ss(0,9.4,t);ZX=-.6+.14*pull;zr=-.1-.07*pull+.015*Math.sin(t*13);zrx=-.05*pull;p=p.map((v,j)=>j==1||j==3?[v[0]+w*.4,v[1]+w,v[2]]:v);shk=.006}
  else ZX=t<TP?-.46:-.6;
  Z.position.set(ZX,zy,0);Z.rotation.set(zrx,mr&&t<TC?.12:0,zr);
  if(t<TC){Z.updateMatrixWorld(true);const A=Z.localToWorld(V(-.3,.72,.72)),B=Z.localToWorld(V(-.02,.92,.68)),C_=Z.localToWorld(V(.56,1.24,.52)),E1=V(SX,YC+1.3,SZ);const w=.06*Math.sin(t*15);vara([A,B,C_,V(.52,2.75+w,-.35),V(.72,3.75+w,-1.5),V(.95,4.1+w*.5,-3.0),E1])}
  else if(t<TP){const v=t-TC;const E1=V(SX,YC+1.3,SZ);vara([E1.clone().add(V(-.8,2.0-1.0*v,3.4-2*cl(v))),E1.clone().add(V(-.2,1.5,1.8)),E1.clone().add(V(0,.7,.6)),E1])}
  else if(t<TS+1.6){const E1=V(SX,YC+1.3,SZ);vara([E1,E1.clone().add(V(.1,.5,0)),E1.clone().add(V(.5,1.3,.1)),E1.clone().add(V(1.2,1.9,.2))])}
  if(k=='abre')lk=[.55,-.05];if(k=='segura')lk=[.5+.1*Math.sin(t*4),.1];if(k=='balde'){lk=[mix(-.3,.8,ss(0,.7,a)),.55]}if(k=='tabua'){lk=[.7,-.35+.5*ss(1.2,2,a)]}
  if(k=='cai'){const v=t-TC;lk=[.65,-.55];if(v>0){zy=.0;Z.position.y=.22*Math.max(0,Math.sin(Math.min(1,v/.4)*3.14));Z.rotation.z=.12*Math.exp(-v*2)*Math.sin(v*9);shk=v>.75&&v<1.1?.02:0}else p=P.vara}
  if(k=='escolha')lk=a<1?[.4,.1]:[0,.05];if(k=='mar'){const j_=Math.abs(Math.sin(a*6));Z.position.y=.16*j_;lk=[.05,.05]}if(k=='areia')lk=[.7,.25];if(k=='como'){lk=[.75,.35];const w=.03*Math.sin(t*6);p=p.map((v,j)=>j==3?[v[0]+w,v[1],v[2]]:v)}
  if(k=='volta'){lk=[.7,mix(.7,-.45,ss(0,.6,a))];x=a<1?E_.shock:E_.worry}if(k=='mundo'){lk=[.4*Math.sin(t*5),.1]}
  if(k=='desliga'){lk=a<1?[.75,.4]:[.1,.05]}if(k=='sopa'){lk=a<.8?[.1,-.75]:[0,.05];shk=.0;TG.visible=true}
  if(k=='sobe'){lk=[.6,cl(.3+.7*ss(.6,1.4,a)-1.2*ss(1.6,2.2,a),-1,1)]}if(k=='fim')lk=a<1.2?[.6,-.4]:[0,.05];
  if(k=='fim'){const g=ss(1.5,1.78,a),A_=P.olha.map((v,j)=>j==3?[.95,1.0,.1]:v);p=p.map((q,j)=>Array.isArray(q)?q.map((v,m)=>mix(A_[j][m],v,g)):g>.5?q:A_[j])}
  if(k=='campo')CD.visible=BL.visible=POC[0].visible=POC[1].visible=false;if(k=='campo'||k=='sobe'&&t<TS+1.1){RY.visible=true;link(RY,N.position.clone(),V(SX,YC+.1,SZ),.09+.02*Math.sin(t*20))}
  if(k=='nada'){const F=lo.clone().sub(po).normalize(),Rr=V(-F.z,0,F.x).normalize(),g=V(...[0,0,0]).copy(po).addScaledVector(F,9.0);const wl=LV+.0+morro(t)*BB/50;po.y+=0;RGm.visible=true;RGm.position.copy(g).addScaledVector(Rr,.8);const sobe_=ss(.7,1.6,a);RGm.position.y=wl+.5;RGm.lookAt(po.x,RGm.position.y,po.z);N.position.copy(g).addScaledVector(Rr,.78);N.position.y=.55;duck.visible=true;duck.position.copy(po).addScaledVector(F,13).addScaledVector(Rr,-1.55);duck.position.y=LV+.18+.03*Math.sin(t*3);duck.rotation.set(0,1.2,.1*Math.sin(t*2));duck.scale.setScalar(1.1);s._=[RGm.position.clone(),wl,sobe_]}
  if(TG.visible){Z.updateMatrixWorld(true);TG.position.copy(Z.localToWorld(V(0,.98,.72)));TG.rotation.set(.25,0,.05*Math.sin(t*9))}
 }
 if(k=='pega'){const v=ss(0,.75,a),Y=mix(5.6,1.75,1-(1-v)**2)+.05*Math.sin(t*3);bolha_(.15,Y,0,1.15);RY.visible=a>.45;if(RY.visible)link(RY,N.position.clone().add(V(.1,-.1,0)),V(.15,Y+.1,0),.1+.025*Math.sin(t*20));CD.visible=BL.visible=true;CD.scale.setScalar(.8);CD.position.set(1.05,Y+.75,-1.2);CD.rotation.set(.5*Math.sin(t),.5,.7);BL.position.set(-.95,Y-.35+.1*Math.sin(t*2),-.7);BL.rotation.set(.4,0,2.2);
  FI.forEach((q,j)=>{q.visible=true;const sd=j%2?1:-1;q.position.set(sd*(1.05+.25*j*.5),.75+j*.42+.06*Math.sin(t*3+j),-.9-.4*j);q.rotation.set(0,sd>0?3.14+.4:-.4,.12*Math.sin(t*5+j));q.scale.setScalar(1.25);q.userData.t.rotation.y=.6*Math.sin(t*16+j)});
  GO.visible=true;for(let j=0;j<60;j++){const v_=(h2(j,1)+t*.45)%1;drop(j,(h2(j,2)-.5)*3+.06*Math.sin(t*4+j),mix(.2,4.6,v_),-1.2+h2(j,3)*1.6-.6,.02+.05*h2(j,4)**2)}vara([V(.15,Y+1.25,0),V(.2,Y+1.9,-.1),V(.6,Y+2.7,-.3),V(1.3,Y+3.3,-.5)])}
 if(k=='pesa'){bolha_(.1,1.45+.05*Math.sin(t*2),0,1.75,1.25+.12*Math.sin(t*5));GO.visible=true;for(let j=0;j<90;j++){const v=(h2(j,1)+a*(.28+.2*h2(j,2)))%1,an=h2(j,3)*6.283+v*5,r=mix(2.9,1.15,v);drop(j,.1+Math.cos(an)*r,1.6+Math.sin(an)*r*.95,-.4+.8*h2(j,4),(.03+.06*h2(j,5)**2)*Math.min(1,(1-v)*6)*Math.min(1,v*6))}}
 if(k=='um'){const g=ss(.35,1.5,a),h1=.3,h2_=.3*mix(1,6.8,g);BR[0].visible=BR[1].visible=true;BR[0].scale.set(.8,h1,.8);BR[0].position.set(-.75,h1/2,0);BR[1].scale.set(.8,h2_,.8);BR[1].position.set(.75,h2_/2,0);terra(-.75,h1+.52,0,.48,t*.6,.3);bolha_(.75,h2_+.5+.03*Math.sin(t*3),0,.72);s._=[h1,h2_]}
 if(k=='explode'){const te=du*.58,g=ss(te,te+1.1,a),bm=ss(te+1.05,te+1.35,a);GR.visible=true;const w=a>te?.06*Math.sin(t*40)*(1-bm):.015*Math.sin(t*8);const R_=.62*(1+1.25*g)*(1+w)*(1-bm);GR.position.set(0,1.75,0);GR.scale.setScalar(Math.max(.001,R_));GR.rotation.set(0,.1*Math.sin(t*2),0);SE.forEach((q,j)=>{const an=j*1.0472+.52,out=a>te?6*(a-te)**2:0,r=.78+.09*Math.sin(t*9)+out;q.visible=out<4;q.position.set(Math.cos(an)*r,1.75+Math.sin(an)*r,.25);q.rotation.set(0,0,an-1.5708)});if(bm>0){PT.visible=true;for(let j=0;j<64;j++){const v=a-te-1.05,an=h2(j,1)*6.283,z=h2(j,2)*2-1,q=Math.sqrt(1-z*z),r=.7+v*(2+3*h2(j,3));sety(PT,j,Math.cos(an)*q*r,1.75+Math.sin(an)*q*r,z*r*.6,.12*(1+h2(j,4)));PT.setColorAt(j,new T.Color([0xffffff,0x7ac0ff,0xffe07a,0x3a7aff][j%4]));const s_=.06+.12*h2(j,4);sety(PT,j,Math.cos(an)*q*r,1.75+Math.sin(an)*q*r,z*r*.6,s_,s_,s_)}PT.instanceMatrix.needsUpdate=true;PT.instanceColor.needsUpdate=true}shk=a>te?.012+.03*bm*Math.exp(-(a-te-1.05)*3):0}
 if(k=='neutron'){const tq=du*.44,v=ss(tq,tq+.5,a);NU.visible=a<tq+.08;NU.position.set(0,1.7+.04*Math.sin(t*3),0);const w=ss(tq-.8,tq,a);NU.scale.setScalar(1+.08*w*Math.sin(t*38));NU.rotation.y=.12*Math.sin(t*2);PO.visible=EL.visible=a>=tq+.08;const jn=ss(du*.72,du*.84,a),an=t*3.2;PO.position.set(mix(-.75*v,0,jn),1.6,0);PO.rotation.set(0,0,0);EL.position.set(mix(.8*v,1.15*Math.cos(an),jn),mix(1.6,1.6+.5*Math.sin(an),jn),mix(.1,1.0*Math.sin(an),jn));s._=[tq,v,jn]}
 if(cover){}
 GO.instanceMatrix.needsUpdate=true;
 cam.up.set(0,1,0);po.x+=Math.sin(t*61)*shk+Math.sin(t*.9)*.03;po.y+=Math.cos(t*53)*shk+Math.sin(t*.7)*.02;cam.position.copy(po);cam.lookAt(lo);cam.updateMatrixWorld();sky.position.copy(cam.position);
 const c=FC[k]||(sc=='fun'?[0x1a9ad0,0x06406e,0]:[0x2f8ef0,0xcdefff,0]);U.a.value.set(c[0]);U.b.value.set(c[1]);if(sc=='dois')Do.userData.f.material.color.set(c[2]);U.s.value=0;U.n.value=0;U.t.value=t;U.be.value=0;
 key.color.set(sc=='fun'?0xa8e8ff:0xfff2dc);key.intensity=sc=='fun'?1.9:2.6;key.position.set(-2.8,6.5,5.5);key.target.position.set(0,1,mr?-1:0);hemi.color.set(sc=='fun'?0x8ad8ff:0xf4f8ff);hemi.groundColor.set(sc=='fun'?0x2a6a8a:0x8aa0b0);hemi.intensity=1.1;S.environmentIntensity=.35;S.fog=null;rim.color.set(0xa8d0ff);rim.intensity=1;nl.distance=3;
 const en=ss(0,.2,k=='cai'?t-TC:a),pk=i&&SH[i-1].p?SH[i-1].p:null,pp=pk&&SH[i-1].s==sc?P[pk]:p;p=p.map((q,j)=>Array.isArray(q)?q.map((v,m)=>mix(pp[j][m],v,en)):q);
 if(Z.visible){arms(p,t,shk>.015);const b_=Math.sin(t*2.4)*.012;body.scale.set(1-b_*.5,1+b_,1);HD.position.y=1.72+b_*1.5+(talkZ?env*.03:0);
 HD.rotation.set(-lk[1]*.2+(talkZ?Math.sin(t*6)*.025:0),lk[0]*.42+Math.sin(t*1.1)*.03,Math.sin(t*1.7)*.03);
 const jy=Z.position.y;LG.forEach(l=>{l.b.position.set(l.s*(mr&&t<TC?.3:.21),.09-jy*.35,.07);l.b.rotation.x=jy*.8;link(l.a,V(l.s*.18,.56,0),V(l.b.position.x,.15-jy*.3,l.b.position.z-.03),.145)});
 const bl=(t*.37+.13)%1<.045||(t*.61+.4)%1<.03?.1:1;eyes.forEach(([g,q])=>{g.scale.y=x.e*(i==0&&a<.3?1:bl);g.scale.x=mix(1,x.e,.5);q.position.set(lk[0]*.045,cl(lk[1],-1,1)*.045,0)});brows.forEach((q,j)=>{const m=j?1:-1;q.position.y=.215+x.b+(talkZ?env*.012:0);q.rotation.z=Math.PI/2+m*x.r});
 mouth(x.w*(talkZ?1-env*.18:1),x.s,talkZ?.012+env*.12:x==E_.shock?.07:x==E_.happy?.05:0);cheek.forEach(q=>q.visible=false)}
 if(N.visible){nl.intensity=.4;N.position.y+=Math.sin(t*2.3)*.04;N.up.copy(UP);N.lookAt(mix(N.position.x,cam.position.x,.8),cam.position.y,cam.position.z);N.rotateZ(Math.sin(t*1.9)*.07);nb.forEach((q,j)=>{const v=talkN?.02+env*.075*(.5+.5*Math.sin(t*31+j*1.7)):.012;q.scale.set(.02,v,.012)});const q=(t*.43)%1<.04?.15:1;ne.forEach(m=>m.scale.y=.045*q)}else nl.intensity=0;nl.position.set(0,0,.5);
 R.render(S,cam);o.drawImage(R.domElement,0,0,W,H);
 const vg=o.createRadialGradient(W/2,H*.45,H*.3,W/2,H*.5,H*.72);vg.addColorStop(0,'rgba(5,3,25,0)');vg.addColorStop(1,'rgba(5,3,25,.2)');o.fillStyle=vg;o.fillRect(0,0,W,H);
 if(cover){txt(cover[0],W/2,265,`900 ${cover[2]||140}px Poppins`,'#fff',30);txt(cover[1],W/2,440,`900 ${cover[3]||150}px Poppins`,'#ffd23d',32);return}
 if(t<3.4)qbox(t,t<.3?mix(.92,1,ss(0,.3,t)):1-ss(3.2,3.4,t)*.999);
 const op=(kk,sel)=>{opc('MAR','AREIA',kk,sel,'#1a7ae0','#e0922a');if(kk>.9)txt('NA PRAIA?',W/2,412,'800 50px Poppins','#fff',14)};
 if(k=='escolha')op(pop(a-1.35),-1);if(k=='mar')op(1,0);if(k=='areia')op(1,1);
 if(k=='pesa')pill('+ DE 1 BILHÃO DE TONELADAS',250,pop(a-2.4),'#2a1a90',52);
 if(k=='um'){const[h1,h_]=s._;pill('A 1 METRO DA COLHER',235,pop(a-.3),'#0a7a4a',58);lab('TERRA: 1 x',-.75,h1+1.25,0,pop(a-.5)*1.15,'#fff',0);lab('COLHER: 6,8 x',.75,h_*.5-.2,.45,pop(a-1.4)*1.15,'#ffd23d',0)}
 if(k=='nada'){const[q,wl,v]=s._;pill('A 50 METROS DA COLHER',250,pop(a-.4),'#0f5ac0',56);pv.set(q.x,wl+.14,q.z).project(cam);const X=(pv.x+1)*W/2,Y=(1-pv.y)*H/2;pv.set(q.x,wl,q.z).project(cam);const Y0=(1-pv.y)*H/2;if(v>0){o.save();o.globalAlpha=v;o.strokeStyle='#ffd23d';o.lineWidth=8;for(const y of[Y,Y0]){o.beginPath();o.moveTo(X-70,y);o.lineTo(X+70,y);o.stroke()}txt('+14 cm',X-10,Y-60,'900 76px Poppins','#ffd23d',18);o.restore()}}
 if(k=='explode'&&a<du*.56)pill('O APERTO DA ESTRELA',250,pop(a-.9),'#a8301a',58);
 if(k=='neutron'){const[tq,v,jn]=s._;if(a<tq+.1){pill('NÊUTRON SOLTO',250,pop(a-.2),'#1a5a9a',62);const g=cl((a-.4)/(tq-.4));big(`${Math.round(15*g)} min`,420,pop(a-.5),'#ffd23d',110)}else{lab('PRÓTON',PO.position.x,2.2,0,pop(a-tq-.25)*(1-jn)*1.15,'#ff8a9a',0);lab('ELÉTRON',.8,1.98,0,pop(a-tq-.45)*(1-jn)*1.15,'#fff',0);pill('PEÇAS DO HIDROGÊNIO',250,pop(a-du*.74),'#1a5a9a',58)}}
 if(k=='fim'){const f0=du-1.6;if(a>.35&&a<f0-.1)pill('SEGUE O ZÉ',270,pop(a-.4)*(1+.03*Math.sin(t*7)),'#ff3d5a',78);if(a>=f0)op(pop(a-f0),0)}
 captions(i,t)};
window.shots=st;draw(0);window.ready=true;
