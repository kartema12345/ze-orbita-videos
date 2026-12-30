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
function qbox(a,k){o.save();o.translate(W/2,205);o.scale(k,k);o.shadowColor='rgba(5,3,25,.45)';o.shadowBlur=26;o.shadowOffsetY=8;o.fillStyle='#fff';o.beginPath();o.roundRect(-405,-84,810,206,42);o.fill();o.shadowColor='transparent';o.fillStyle='#ff3d5a';o.beginPath();o.roundRect(-215,-122,430,72,36);o.fill();o.textAlign='center';o.fillStyle='#fff';o.font='800 38px Poppins';o.fillText('PERGUNTA DO DIA',0,-72);o.fillStyle='#1c1440';o.font='900 52px Poppins';o.fillText('E se o sistema solar',0,22,750);o.fillText('nunca tivesse existido?',0,90,750);o.restore()}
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
/* V41: e se o sistema solar nunca tivesse existido */
Object.assign(P,{
susto:[[-.66,1.08,.14],[-.5,1.42,.5],[.66,1.12,.12],[.62,1.66,.34],0,0],
cabeca:[[-.62,1.3,.16],[-.4,1.84,.34],[.62,1.3,.16],[.42,1.86,.34],0,0],
aponta:[[-.66,1.02,.16],[-.86,1.34,.4],[.6,.84,.2],[.46,.72,.42],1,0],
olha:[[-.6,.8,.12],[-.52,.56,.34],[.62,1.26,.2],[.36,1.62,.52],0,0],
duas:[[-.62,.86,.22],[-.74,1.06,.56],[.62,.86,.22],[.74,1.06,.56],0,0],
pano:[[-.6,.88,.28],[-.36,1.02,.66],[.6,.88,.28],[.36,1.02,.66],0,0],
panob:[[-.6,.8,.26],[-.36,.84,.64],[.6,.8,.26],[.36,.84,.64],0,0],
terraM:[[-.58,.84,.3],[-.26,1.0,.64],[.58,.84,.3],[.26,1.0,.64],0,0],
abana:[[-.6,.84,.2],[-.5,.6,.4],[.7,1.14,.14],[.86,1.5,.4],0,0],
vocev:[[-.62,.92,.2],[-.6,1.12,.52],[.56,.92,.34],[.42,1.0,.72],0,2]});
/* roupa de lavar: camiseta azul, avental amarelo, chinelo coral; sem capacete nem mochila */
suit.color.set(0x2a68e0);navy.color.set(0x173a94);HG.visible=false;
body.children.slice(3).forEach((q,j)=>{if(q.geometry.type!='TorusGeometry')q.visible=false});
{const nk=cy(skin,Z);nk.scale.set(.15,.22,.15);nk.position.y=1.26;const a=M(0xffc93a,.7);el(a,0,.78,.05,.37,.36,.335,body);el(a,0,1.0,.1,.2,.14,.24,body);rb(M(0xff7a4a,.6),.3,.2,.06,.03,0,.72,.375,body);for(const[x,c]of[[-.08,0x38c8a0],[.02,0xff4a6a],[.1,0xffffff]])rb(M(c,.5),.035,.13,.03,.008,x,.85,.385,body)}
AR.forEach(A=>{for(const q of[A.h,A.f,A.ft,A.th,A.b])q.material=skin});LG.forEach(l=>{l.b.material=M(0xff6a4a,.5)});
const tex=(w,h,f,rx=1,ry=1)=>{const t=canv(w,h,f);t.repeat.set(rx,ry);return t};
/* ---------- quintal claro ---------- */
const Q_=mk('qtl');{const g=new T.Mesh(new T.PlaneGeometry(40,30),M(0x7fd06a,.95));g.rotation.x=-Math.PI/2;g.receiveShadow=true;Q_.add(g);
 const l=[];for(let i=0;i<90;i++){const x=(h2(i,1)-.5)*9,z=1.8-h2(i,2)*5.4;l.push([x,.05,z,.04,.13+.08*h2(i,3),.04,(h2(i,4)-.5)*.5,0,(h2(i,5)-.5)*.5,[0x5fb850,0x92dc78,0x4fa845][i%3]])}inst(new T.ConeGeometry(1,1,5),M(0xffffff,.9),l,Q_);
 rb(M(0xfff2de,.8),14,2.1,.2,.03,0,1.05,-3.6,Q_);rb(M(0xe8744a,.7),14.2,.16,.36,.05,0,2.16,-3.6,Q_);
 for(const[x,c]of[[1.35,0xff7aa8],[.7,0xffd23d],[-.2,0xff8a5a]]){const v=new T.Mesh(new T.CylinderGeometry(.17,.12,.26,18),M(0xd8623a,.7));v.position.set(x,1.35,-3.36);Q_.add(v);for(let i=0;i<7;i++)el(i%2?M(0x3f9a4a,.9):M(c,.6),x+(h2(i,x*9)-.5)*.34,1.56+.16*h2(i,4),-3.3,.08,.08,.07,Q_)}}
/* mesa */
{const w=M(0xe8b070,.7),w2=M(0xc98a4c,.7);rb(w,1.55,.08,.95,.03,-.78,.82,-.52,Q_);for(const x of[-1.45,-.12])for(const z of[-.92,-.14])rb(w2,.08,.8,.08,.02,x,.4,z,Q_);rb(w2,1.4,.06,.06,.02,-.78,.66,-.1,Q_)}
/* postes do varal */
const poM=M(0x9ad8f0,.5);const POS=[-1.78,1.12].map(x=>{const g=new T.Group();Q_.add(g);g.position.set(x,0,-.78);const c=cy(poM,g);link(c,V(0,0,0),V(0,2.78,0),.05);el(poM,0,2.8,0,.075,null,null,g);return g});
/* ---------- nuvem de poeira em volta ---------- */
const pfG=(()=>{const g=new T.SphereGeometry(1,40,28),a=g.attributes.position;for(let j=0;j<a.count;j++){const x=a.getX(j),y=a.getY(j),z=a.getZ(j),k=.86+.5*Math.pow(fb(x*2.6+3,y*2.6+5,z*2.6+7,3),1.3);a.setXYZ(j,x*k,y*k,z*k)}g.computeVertexNormals();return g})();
/* fumaca fofa: a borda some aos poucos */
const fofo=m=>{m.transparent=true;m.depthWrite=false;m.onBeforeCompile=q=>{q.fragmentShader=q.fragmentShader.replace('#include <opaque_fragment>',`#include <opaque_fragment>
gl_FragColor.a*=smoothstep(.12,.8,abs(dot(normalize(vNormal),normalize(vViewPosition))));`)};return m};
const NP=230,PF_=new T.InstancedMesh(pfG,fofo(M(0xffffff,1,{emissive:0x9a6a44,emissiveIntensity:.35})),NP);PF_.frustumCulled=false;PF_.castShadow=PF_.receiveShadow=false;S.add(PF_);
const pfD=[...Array(NP)].map((_,i)=>{const x=-2.7+5.3*((i*.618034)%1),y=.1+5.4*h2(i,2)**1.1,z=-2.85+1.35*i/NP;PF_.setColorAt(i,new T.Color([0xb07a50,0xc99466,0x9a6440,0xdcae80,0xa8704a][i%5]));const r=.44+.46*h2(i,4);return{x,y,z:Math.min(z,-1.02-r*1.38),r,o:h2(i,5)}});
/* frente da nuvem (x) e quanto ela rareia no fim */
const puD_=new T.Object3D();
const nuvem=(t,X,raro=0)=>{PF_.visible=true;for(let i=0;i<NP;i++){const p=pfD[i],k=ss(-.35,.75,X-p.x-.5*p.o+.25*Math.sin(p.y*1.7+t*.8))*(1-raro*(p.o>.28?1:0))*(1-raro*.35);puD_.position.set(p.x+.07*Math.sin(t*1.3+i),p.y+.08*Math.sin(t*1.1+i*2.3),p.z);puD_.scale.setScalar(p.r*k*(1+.05*Math.sin(t*2.1+i*1.7))+1e-5);puD_.rotation.set(t*.25+i,t*.3*(i%2?1:-1)+i,i);puD_.updateMatrix();PF_.setMatrixAt(i,puD_.matrix)}PF_.instanceMatrix.needsUpdate=true};
/* graos soltos, sempre atras do Ze */
const GR=new T.InstancedMesh(new T.SphereGeometry(1,8,6),bas(0xffffff),70);GR.frustumCulled=false;for(let i=0;i<70;i++)GR.setColorAt(i,new T.Color([0xa06a40,0xc89058,0x7d4e2c][i%3]));S.add(GR);
const graos=(t,X,k)=>{GR.visible=true;for(let i=0;i<70;i++){const v=(h2(i,1)+t*(.1+.12*h2(i,2)))%1,x=X-.5+1.5*v,y=.5+2.9*h2(i,3)+.12*Math.sin(t*2+i),s=(.012+.018*h2(i,4))*Math.sin(v*3.14)*k;sety(GR,i,x,y,-1.15+.35*h2(i,5),s,s,s)}GR.instanceMatrix.needsUpdate=true};
/* ---------- lencol ---------- */
const LU={uD:{value:0}},leM=new T.MeshStandardMaterial({color:0xffffff,roughness:.85,side:2});
leM.onBeforeCompile=s=>{s.uniforms.uD=LU.uD;s.vertexShader='varying vec2 vQ;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvQ=uv;');s.fragmentShader=`varying vec2 vQ;uniform float uD;float hq(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float nq(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hq(i),hq(i+vec2(1,0)),f.x),mix(hq(i+vec2(0,1)),hq(i+vec2(1,1)),f.x),f.y);}\n`+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
float hem=smoothstep(.93,.935,1.-vQ.y)*(1.-smoothstep(.965,.97,1.-vQ.y));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.25,.55,.95),hem);
float n_=nq(vQ*5.)*.6+nq(vQ*13.)*.4;float e_=uD+(n_-.5)*.34;float d_=1.-smoothstep(e_-.05,e_+.02,vQ.x);diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.16,.07,.025),vec3(.36,.18,.08),n_),d_*.95);`)};
const NU_=30,NV_=26,LE=new T.Mesh(new T.PlaneGeometry(1,1,NU_,NV_),leM);LE.castShadow=true;LE.receiveShadow=true;LE.frustumCulled=false;S.add(LE);
const setL=f=>{const a=LE.geometry.attributes.position,u=LE.geometry.attributes.uv;for(let i=0;i<a.count;i++){const p=f(u.getX(i),1-u.getY(i));a.setXYZ(i,p.x,p.y,p.z)}a.needsUpdate=true;LE.geometry.computeVertexNormals();LE.visible=true};
/* corda em gomos */
const coM=M(0xff5a5a,.7),CO=[...Array(36)].map(()=>{const q=cy(coM,S);q.userData.j=el(coM,0,0,0,.02,.02,.02,S);return q});
const corda=(i0,pts)=>{for(let j=0;j<pts.length-1;j++){const q=CO[i0+j];q.visible=true;link(q,pts[j],pts[j+1],.02);q.userData.j.visible=true;q.userData.j.position.copy(pts[j+1])}};
const PRE=[0x38c8a0,0xffd23d,0xff4a6a,0x8a6af0].map(c=>rb(M(c,.5),.05,.16,.06,.012,0,0,0,S));
/* cesto e roupas */
const CEg=new T.Group();S.add(CEg);{const m=new T.MeshStandardMaterial({roughness:.8,side:2,map:tex(256,128,g=>{g.fillStyle='#f0c27a';g.fillRect(0,0,256,128);for(let i=0;i<16;i++)for(let j=0;j<8;j++){g.fillStyle=(i+j)%2?'#d99a4a':'#ffdc9a';g.fillRect(i*16+1,j*16+2,14,12)}},2,1)});const c=new T.Mesh(new T.CylinderGeometry(.3,.23,.42,36,1,true),m);c.position.y=.21;c.castShadow=true;CEg.add(c);const b=new T.Mesh(new T.CircleGeometry(.23,30),m);b.rotation.x=-Math.PI/2;b.position.y=.01;CEg.add(b);const r=new T.Mesh(new T.TorusGeometry(.3,.03,10,40),M(0xc97a30,.7));r.rotation.x=Math.PI/2;r.position.y=.42;CEg.add(r);for(const s of[-1,1]){const h=new T.Mesh(new T.TorusGeometry(.09,.024,8,20,Math.PI),M(0xc97a30,.7));h.position.set(s*.3,.42,0);h.rotation.y=Math.PI/2;CEg.add(h)}}
const RCs=[0xff5a7a,0x3ac8b0,0xffd23d,0x8a6af0,0xff8a3a],ROU=RCs.map((c,i)=>{const g=new T.Group();S.add(g);const m=M(c,.8);g.userData={m,c:new T.Color(c)};rb(m,.3,.1,.24,.045,0,0,0,g);rb(m,.22,.08,.2,.035,.03,.07,-.01,g);for(const s of[-1,1])rb(m,.12,.08,.14,.03,s*.17,.01,.03,g).rotation.z=s*-.5;return g});
/* pano torcido */
const twT=tex(128,64,g=>{g.fillStyle='#f4efe6';g.fillRect(0,0,128,64);g.strokeStyle='#7a4a28';g.lineWidth=20;for(let i=-1;i<4;i++){g.beginPath();g.moveTo(i*42,70);g.lineTo(i*42+46,-6);g.stroke()}g.strokeStyle='#a87444';g.lineWidth=7;for(let i=-1;i<4;i++){g.beginPath();g.moveTo(i*42+20,70);g.lineTo(i*42+66,-6);g.stroke()}}),twM=new T.MeshStandardMaterial({map:twT,roughness:.9});
const TW=new T.Group();S.add(TW);const tw0=new T.Mesh((()=>{const g=new T.CylinderGeometry(1,1,1,28,24,true),a=g.attributes.position;for(let j=0;j<a.count;j++){const y=a.getY(j),an=Math.atan2(a.getZ(j),a.getX(j)),k=1+.16*Math.sin(an*3+y*16)-.18*Math.cos(y*6.283);a.setX(j,a.getX(j)*k);a.setZ(j,a.getZ(j)*k)}g.computeVertexNormals();return g})(),twM);tw0.castShadow=true;TW.add(tw0);twT.repeat.set(2,3);
const twE=[-1,1].map(s=>{const q=new T.Mesh(new T.ConeGeometry(1,1,18,1),new T.MeshStandardMaterial({color:0xb98a62,roughness:.9}));q.castShadow=true;TW.add(q);return q});
const torcido=(A,B,r,tw)=>{TW.visible=true;link(tw0,A,B,r);tw0.scale.set(r,A.distanceTo(B),r);twT.offset.x=tw;const d=B.clone().sub(A).normalize();[[A,-1],[B,1]].forEach(([p,s],i)=>{const q=twE[i];const D=d.clone().multiplyScalar(s).add(V(0,-.9,0)).normalize();q.position.copy(p).addScaledVector(D,.09);q.scale.set(r*1.15,.26,r*1.15);q.quaternion.setFromUnitVectors(V(0,-1,0),D);q.rotateX(Math.PI)})};
/* gotas de lama */
const GT=new T.InstancedMesh(new T.SphereGeometry(1,10,8),M(0x7a4a28,.4),26);GT.frustumCulled=false;S.add(GT);
/* ---------- janela de projecao da Nina ---------- */
const HOx=.02,HOy=3.02,HOr=1.1,HO=new T.Group();S.add(HO);HO.position.set(HOx,HOy,-.35);{const t=tex(512,512,g=>{const a=g.createRadialGradient(256,256,20,256,256,256);a.addColorStop(0,'#2b2470');a.addColorStop(1,'#0d0a34');g.fillStyle=a;g.fillRect(0,0,512,512);for(let i=0;i<110;i++){g.fillStyle='#fff';g.globalAlpha=.25+.7*h2(i,2);const r=1+2.2*h2(i,4);g.beginPath();g.arc(512*h2(i,1),512*h2(i,3),r,0,7);g.fill()}});const c=new T.Mesh(new T.CircleGeometry(HOr,72),bas(0xffffff,{map:t}));HO.add(c);const r=new T.Mesh(new T.TorusGeometry(HOr,.045,12,80),bas(0x4df3ff));HO.add(r);const r2=new T.Mesh(new T.TorusGeometry(HOr+.075,.014,8,80),bas(0xffffff));HO.add(r2)}
const hp=(x,y,z=.1)=>V(HOx+x,HOy+y,-.35+z);
/* mini nuvem */
const NM=110,MN_=new T.InstancedMesh(pfG,fofo(M(0xffffff,.9,{emissive:0x9a4a18,emissiveIntensity:.7})),NM);MN_.frustumCulled=false;for(let i=0;i<NM;i++)MN_.setColorAt(i,new T.Color([0xd8945a,0xf0b878,0xb8703e,0xffd6a0][i%4]));S.add(MN_);
const neb=(cx,cy_,R_,flat,t,s0=.17,dir=0)=>{MN_.visible=true;for(let i=0;i<NM;i++){const u=h2(i,11)*2-1,an=h2(i,12)*6.283+t*(.25+flat*1.4/(.35+h2(i,13))),q=Math.cbrt(.05+.95*h2(i,13)),c=Math.sqrt(1-u*u);let x=Math.cos(an)*mix(c,1,flat)*q*R_,z=Math.sin(an)*mix(c,1,flat)*q*R_,y=u*q*R_*(1-flat);const Y=y+z*.42*flat;const s=s0*(.6+.7*h2(i,14))*(1-.45*flat);x+=dir*Math.exp(-q*2)*0;const p=hp(cx+x,cy_+Y,.32+z*.22);puD_.position.copy(p);puD_.scale.setScalar(s);puD_.rotation.set(t*.4+i,i,t*.3);puD_.updateMatrix();MN_.setMatrixAt(i,puD_.matrix)}MN_.instanceMatrix.needsUpdate=true};
/* sol, estrela que explode, terra */
const soT=ptex((x,y,z)=>lm([255,168,40],[255,226,110],fb(x*4,y*4,z*4)*1.25),512,256),SO=new T.Group();S.add(SO);{const m=new T.Mesh(new T.SphereGeometry(1,40,28),bas(0xffffff,{map:soT}));SO.add(m);SO.userData.f=face(SO,1,0x7a2a10);SO.userData.g=glow(0xffb040,4.2,SO,0,0,-.2,.85)}
const XS=new T.Group();S.add(XS);{XS.add(new T.Mesh(new T.SphereGeometry(1,32,24),bas(0x9fd4ff)));XS.userData.f=face(XS,1,0x14305a);XS.userData.g=glow(0x6ab8ff,4,XS,0,0,-.2,.8)}
const BR=glow(0xffffff,1,S);BR.renderOrder=3;
const anel=[0,1,2].map(i=>{const q=new T.Mesh(new T.TorusGeometry(1,.03,8,70),bas([0x9fe8ff,0xffffff,0xffd23d][i],{transparent:true,depthWrite:false}));S.add(q);return q});
const arco=[0,1,2].map(i=>{const q=new T.Mesh(new T.TorusGeometry(1,.035,8,50,1.22),bas([0x9fe8ff,0xffffff,0xffd23d][i],{transparent:true,depthWrite:false}));q.rotation.z=-1.04;S.add(q);return q});
const FA=new T.InstancedMesh(new T.SphereGeometry(1,8,6),bas(0xffffff),60);FA.frustumCulled=false;for(let i=0;i<60;i++)FA.setColorAt(i,new T.Color([0xffe08a,0xffffff,0x9fe8ff,0xffb060][i%4]));S.add(FA);
/* atomos: H e He */
const atT=(s,c)=>canv(256,128,g=>{g.fillStyle=c;g.fillRect(0,0,256,128);g.fillStyle='#fff';g.font='900 74px Poppins';g.textAlign='center';g.fillText(s,64,90)});
const AH=[0,1,2,3].map(()=>{const q=new T.Mesh(SG,M(0xffffff,.35,{map:atT('H','#e0384e')}));S.add(q);return q}),AHe=new T.Mesh(SG,M(0xffffff,.3,{map:atT('He','#c24a00')}));S.add(AHe);
const AS_=[0,1,2,3].map(()=>{const g=new T.Group();S.add(g);const m=bas(0x4df3ff);const b=new T.Mesh(new T.BoxGeometry(.2,.07,.03),m);g.add(b);const c=new T.Mesh(new T.ConeGeometry(.09,.15,4),m);c.rotation.z=-Math.PI/2;c.position.x=.16;g.add(c);return g});
/* planetas que se juntam */
const PLc=[0xb8a498,0xf0c070,0x3a90e8,0xe0603a,0xe8b888,0xf4dca0,0x8ae0e8,0x4a70f0],PL=PLc.map(c=>el(M(c,.6,{emissive:c,emissiveIntensity:.25}),0,0,0,.1,.1,.1,S));
const anS=rings(S,[[1.35,1.9,0xe8c890,.9]]);
/* cem nuvenzinhas */
const HM=new T.InstancedMesh(pfG,M(0xffffff,.9,{emissive:0x7a3a18,emissiveIntensity:.5}),100);HM.frustumCulled=false;for(let i=0;i<100;i++)HM.setColorAt(i,new T.Color([0xd8945a,0xf0b878,0xb8703e][i%3]));S.add(HM);
const hmP=i=>{const r=.96*Math.sqrt((i+.5)/100),a=i*2.39996;return[Math.cos(a)*r,Math.sin(a)*r]};
const ESg=(()=>{const s=new T.Shape();for(let j=0;j<10;j++){const a=j*.6283+1.5708,r=j%2?.5:1;s[j?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}return new T.ExtrudeGeometry(s,{depth:.3,bevelEnabled:true,bevelSize:.1,bevelThickness:.1,bevelSegments:2})})(),ES3=[0,1,2].map(()=>{const q=new T.Mesh(ESg,bas(0xffe04a));S.add(q);return q});
/* cubo de 1 km e o graozinho */
const CB=new T.Group();S.add(CB);{const m=bas(0x9ff4ff),c=[-.5,.5];for(const a of c)for(const b of c){link(cy(m,CB),V(-.5,a,b),V(.5,a,b),.014);link(cy(m,CB),V(a,-.5,b),V(a,.5,b),.014);link(cy(m,CB),V(a,b,-.5),V(a,b,.5),.014)}const g=new T.Mesh(new T.BoxGeometry(1,1,1),new T.MeshBasicMaterial({color:0x6ad8ff,transparent:true,opacity:.13,depthWrite:false}));CB.add(g);for(let i=0;i<22;i++)el(bas(0xffc890),(h2(i,1)-.5)*.9,(h2(i,2)-.5)*.9,(h2(i,3)-.5)*.9,.012,.012,.012,CB)}
const GZ=new T.Mesh(pfG,M(0xffcf70,.5,{emissive:0x9a5a10,emissiveIntensity:.5}));S.add(GZ);
/* ossos desenhados por cima do Ze */
const osM=new T.MeshBasicMaterial({color:0xfffbe8,depthTest:false,depthWrite:false,transparent:true,toneMapped:false}),osK=new T.MeshBasicMaterial({color:0x5a3a18,depthTest:false,depthWrite:false,transparent:true,toneMapped:false});
const mkO=()=>{const g=[];for(const[m,x,ro]of[[osK,.02,20],[osM,0,21]]){const c=cy(m,S);c.castShadow=false;c.renderOrder=ro;const b=[0,1,2,3].map(()=>{const q=el(m,0,0,0,.1,.1,.1,S);q.castShadow=false;q.renderOrder=ro;return q});g.push([c,b,x])}return g};
const OS=[...Array(6)].map(mkO),CT_=[0,1,2,3].map(i=>[[osK,.05,20],[osM,.028,21]].map(([m,r,ro])=>{const q=new T.Mesh(new T.TorusGeometry(1,r/.25,8,26,Math.PI*1.1),m);q.renderOrder=ro;S.add(q);return q})),COL=[[osK,.05,20],[osM,.03,21]].map(([m,r,ro])=>{const q=cy(m,S);q.castShadow=false;q.renderOrder=ro;q.userData.r=r;return q});
const osso=(O,A,B,r,k)=>{const d=B.clone().sub(A).normalize(),n=V(-d.y,d.x,0).normalize();O.forEach(([c,b,x])=>{c.visible=true;const e=(r+x)*k;link(c,A,B,e*.8);b.forEach((q,j)=>{q.visible=true;q.position.copy(j<2?A:B).addScaledVector(n,(j%2?1:-1)*r*.95*k);q.scale.setScalar(e*1.15)})})};
/* ---------- tempo ---------- */
const st=L.map((l,i)=>i?l.t-.12:0);st.push(D.frames/D.fps);const at=k=>st[L.findIndex(l=>l.k==k)],END=st.at(-1),LD_=k=>L.find(l=>l.k==k).d;
const TC=at('corda')+.92,TB_=at('cesto')+.55,TT=at('torce'),TRa=at('grao')+LD_('grao')-1.35;
const Hc=[.12,2.2,8.3,.12,2.2,0],Hd=[.1,2.22,7.9,.1,2.22,0],HN=[-.62,1.62,.55,.62];
const DEF={
rou:{s:'qtl',c:[-.12,1.62,7.9,-.14,1.58,0],d:[-.12,1.62,7.6,-.14,1.58,0]},
nuvem:{s:'qtl',c:[-.14,1.7,7.3,-.18,1.66,0],d:[-.2,1.7,7.0,-.22,1.66,0],N:[.0,2.5,-.1,.5]},
corda:{s:'qtl',c:[-.14,1.66,7.8,-.16,1.6,0],d:[-.14,1.6,7.5,-.16,1.5,0]},
idade:{s:'qtl',c:[-.1,1.66,7.3,-.1,1.56,0],d:[-.08,1.66,6.9,-.08,1.58,0],N:[-.62,2.25,.3,.66]},
cesto:{s:'qtl',c:[-.14,1.6,7.4,-.16,1.4,0],d:[-.16,1.5,7.0,-.18,1.32,0]},
escolha:{s:'qtl',c:[.04,1.66,6.9,.04,1.56,0],d:[.08,1.66,6.4,.08,1.58,0]},
guarda:{s:'qtl',c:[-.04,1.66,7.0,-.04,1.55,0],d:[-.02,1.66,6.6,-.02,1.56,0],N:[-.6,2.0,.5,.92]},
manda:{s:'qtl',c:[.1,1.62,6.9,.12,1.58,0],d:[.14,1.62,6.4,.16,1.6,0]},
nada:{s:'qtl',c:Hc,d:Hd,N:HN,h:1},
quem:{s:'qtl',c:[.2,1.66,6.4,.22,1.6,0],d:[.22,1.66,5.9,.24,1.62,0]},
empurrao:{s:'qtl',c:Hc,d:Hd,N:HN,h:1},
torce:{s:'qtl',c:[.24,1.5,6.3,.3,1.42,0],d:[.28,1.5,5.7,.34,1.42,0]},
sol:{s:'qtl',c:Hc,d:Hd,N:HN,h:1},
planeta:{s:'qtl',c:Hc,d:[.08,2.3,7.4,.08,2.36,0],N:HN,h:1},
sobra:{s:'qtl',c:[.26,1.55,6.2,.3,1.5,0],d:[.28,1.55,5.6,.34,1.5,0]},
tres:{s:'qtl',c:Hc,d:Hd,N:HN,h:1},
tanta:{s:'qtl',c:[.3,1.7,7.3,.3,1.62,0],d:[.34,1.7,6.9,.34,1.62,0]},
grao:{s:'qtl',c:Hc,d:Hd,N:HN,h:1},
eu:{s:'qtl',c:[.2,1.66,6.6,.24,1.58,0],d:[.24,1.66,5.9,.28,1.6,0]},
ossos:{s:'qtl',c:[.2,1.72,7.8,.2,1.64,0],d:[.24,1.72,7.4,.24,1.62,0],N:[-.5,1.8,.5,.62]},
lencol:{s:'qtl',c:[.2,1.6,6.6,.26,1.5,0],d:[.26,1.6,6.0,.34,1.5,0]},
fim:{s:'qtl',c:[.1,1.62,7.0,.14,1.5,0],d:[.12,1.62,6.6,.16,1.5,0],N:[-.62,2.05,.4,.58]}};
const SH=L.map(l=>({k:l.k,...DEF[l.k]})),ZX=.5;
const mP=(A,B,k)=>A.map((q,j)=>Array.isArray(q)?q.map((v,m)=>mix(v,B[j][m],k)):(k>.6?B[j]:q));
/* pose, olhar e rosto: so dependem da cena e do tempo, para misturar no corte sem salto */
const FFc=st[L.findIndex(l=>l.k=='fim')]+LD_('fim')-1.2;
function cen(k,a,t,du){let p=P.idle,lk=[0,.05],x=E_.flat;const on=(u,v)=>ss(u,v,a),w=Math.sin(t*12)*.04;const wv=(q,j,dx,dy)=>q.map((v,m)=>m==j?[v[0]+dx,v[1]+dy,v[2]]:v);
 if(k=='rou'){p=wv(wv(P.susto,1,w,w),3,-w,w);lk=[mix(-.95,-.8,on(.5,1)),mix(.15,.3,on(.5,1))];x=E_.shock}
 if(k=='nuvem'){p=mP(P.susto,P.cheeks,on(.5,.9));lk=[mix(-.8,-.5,on(.15,.45)*(1-on(1.9,2.2))),mix(.3,.6,on(.2,.5)*(1-on(1.9,2.2)))];x=a<1.9?E_.worry:E_.shock}
 if(k=='corda'){const h=ss(TC-.05,TC+.18,t);p=mP(P.shrug,P.cabeca,h);lk=[mix(.0,-.75,on(.5,.75)),mix(.1,mix(.55,-.45,ss(TC+.12,TC+.55,t)),on(.5,.75))];x=E_.shock}
 if(k=='idade'){p=mP(P.cabeca,P.hips,on(.5,.9));lk=[mix(-.75,-.55,on(0,.3)),mix(-.45,.35,on(0,.3))];x=E_.flat}
 if(k=='cesto'){const h=ss(TB_-.1,TB_+.2,t);p=mP(P.hips,P.cabeca,h);lk=[-.75,mix(-.1,-.55,h)];x=a<.4?E_.worry:E_.shock}
 if(k=='escolha'){const h=on(du-1.35,du-1.1);p=mP(P.shrug,P.vocev,0);p=mP(P.shrug,P.hips,h);lk=[0,.05];x=h>.5?E_.smug:E_.worry}
 if(k=='guarda'){p=P.hips;lk=[-.6,.2];x=E_.flat}
 if(k=='manda'){p=mP(P.hips,P.aponta,on(.2,.5));lk=[mix(0,-.55,on(.3,.6)),mix(.05,.35,on(.3,.6))];x=E_.worry}
 if(k=='nada'){p=mP(P.idle,P.cheeks,on(1.2,1.6));lk=[-.3,mix(.6,.85,on(.2,.6))];x=a<1.4?E_.flat:E_.worry}
 if(k=='quem'){p=mP(P.cheeks,P.shrug,on(.8,1.1));lk=[0,.05];x=a<.8?E_.shock:E_.worry}
 if(k=='empurrao'){const h=on(1.35,1.6);p=mP(P.olha,P.cabeca,h);lk=[mix(-.55,-.25,h),.8];x=h>.5?E_.shock:E_.flat}
 if(k=='torce'){const c=.5+.5*Math.sin(t*9);p=mP(P.pano,P.pano,0);p=wv(wv(p,1,0,.09*c),3,0,-.09*c);lk=[.05*Math.sin(t*4),mix(-.6,0,on(.9,1.2))];x=E_.angry}
 if(k=='sol'){const h=on(du-1.25,du-.95);p=mP(P.hips,P.cheeks,h);lk=[-.3,.8];x=h>.5?E_.shock:E_.flat}
 if(k=='planeta'){p=mP(P.cheeks,P.idle,on(.1,.5));lk=[-.35+.35*Math.sin(t*1.6),.75];x=E_.happy}
 if(k=='sobra'){p=P.terraM;lk=[mix(-.1,0,on(.7,1)),mix(-.6,.0,on(.8,1.1))];x=a<.8?E_.worry:E_.shock}
 if(k=='tres'){p=mP(P.hips,P.olha,on(2.5,2.9));lk=[-.3+.15*Math.sin(t*1.3),.8];x=E_.flat}
 if(k=='tanta'){const c=Math.sin(t*11)*.12;p=wv(P.abana,3,c,.02);lk=[mix(-.5,.6,on(.5,1.1)),.35];x=E_.shock}
 if(k=='grao'){const h=on(du-1.4,du-1.1);p=mP(P.idle,P.shrug,h);lk=[-.25,mix(.75,.55,h)];x=h>.5?E_.happy:E_.flat}
 if(k=='eu'){p=mP(P.idle,P.cheeks,on(.3,.7));lk=[0,.05];x=E_.worry}
 if(k=='ossos'){const h=on(.95,1.3);p=mP(P.cheeks,P.duas,h);lk=[mix(-.6,mix(0,-.55,on(2.6,2.9)),h),mix(.3,mix(-.6,.45,on(2.6,2.9)),h)];x=h>.5?E_.shock:E_.worry}
 if(k=='lencol'){p=P.pano;lk=[0,mix(-.65,.05,on(.85,1.1))];x=a<.6?E_.flat:E_.shock}
 if(k=='fim'){const h=ss(FFc-.1,FFc+.12,t);p=mP(P.panob,P.vocev,h);lk=[0,.05];x=t<FFc?E_.happy:E_.smug}
 return{p,lk,x}}
/* posicao do lencol: pendurado, escorrendo e caido na mesa */
const LX=-1.3,LW=1.02,LH=1.36,SZ=-.74,Y0=2.74;
const sag=t=>.07+.36*ss(2.4,TC,t)+.012*Math.sin(t*6),cY=(x,t)=>{const u=cl((x+1.78)/2.9);return Y0-sag(t)*Math.sin(Math.pow(u,.8)*3.1416)};
const pend=(u,v,t)=>{const x=LX+u*LW;return V(x+.02*Math.sin(v*5+t*2.4),cY(x,t)-v*LH,SZ+.055*Math.sin(u*13+t*1.6)*(.35+v)+.08*v*Math.sin(t*1.9+u*3))};
const caido=(u,v)=>{const x=-1.42+u*.62+.05*Math.sin(v*9),s=v*LH*.86,f=.035*Math.sin(u*19+v*3)+.03*Math.sin(v*17+u*5);if(s<.6)return V(x,.93+f+.05*Math.sin(s*5),-.72+s);const q=s-.6;return V(x+.03*Math.sin(q*9),.93-q*.92+.02,-.06+.05*Math.sin(u*17)+.03)};
window.draw=(f,cover)=>{const t=f/D.fps;let i=0;while(i<SH.length-1&&t>=st[i+1])i++;const s=SH[i],a=t-st[i],du=st[i+1]-st[i];
 const u=cl(a/du),k=s.k,env=(D.env[f]||0)*.6+(D.env[f+1]||0)*.4,e=u*(1.6-.6*u);
 for(const n in sets)sets[n].visible=n=='qtl';const wz=L[i].w!='n',on=t>=L[i].t-.03&&t<L[i].t+L[i].d,talkZ=wz&&on,talkN=!wz&&on;
 for(const q of[...FL_,...FM,duck,EA,AT,PT,IS,LAN,GR,LE,...CO,...CO.map(c=>c.userData.j),...PRE,TW,GT,HO,MN_,SO,XS,BR,...anel,...arco,FA,...AH,AHe,...AS_,...PL,anS,HM,...ES3,CB,GZ,...COL,...CT_.flat(),...OS.flat().flatMap(([c,b])=>[c,...b])])q.visible=false;FOG.intensity=0;scf.visible=false;HG.visible=false;lamp.intensity=0;
 Z.visible=true;N.visible=!!s.N&&!cover;Z.scale.setScalar(1);Z.position.set(ZX,0,0);Z.rotation.set(0,0,.02*Math.sin(t*1.3));
 if(N.visible){N.position.set(...s.N.slice(0,3));N.scale.setScalar(s.N[3])}
 const C=cen(k,a,t,du);let p=C.p,lk=C.lk,x=C.x,shk=0;const en=ss(0,.22,a);if(i&&en<1){const B=cen(SH[i-1].k,st[i]-st[i-1],st[i],st[i]-st[i-1]);p=mP(B.p,p,en);lk=lk.map((v,j)=>mix(B.lk[j],v,en))}
 if(t>TC&&t<TC+.3)shk=.022;if(t>TB_+.42&&t<TB_+.7)shk=.02;
 const cp=s.c.map((v,j)=>mix(v,s.d[j],e)),po=V(cp[0],cp[1],cp[2]),lo=V(cp[3],cp[4],cp[5]);if(cover){po.set(-.2,1.86,7.2);lo.set(-.2,1.86,0)}else if(i)po.lerp(lo,.05*Math.exp(-a*7));
 {arms(p,t,shk>.015);const b_=Math.sin(t*2.6)*.014;body.scale.set(1-b_*.5,1+b_,1);HD.position.y=1.72+b_*1.5+(talkZ?env*.03:0);
  HD.rotation.set(-lk[1]*.2+(talkZ?Math.sin(t*6)*.025:0),lk[0]*.42+Math.sin(t*1.1)*.03,Math.sin(t*1.7)*.03);
  LG.forEach(l=>{l.b.position.set(l.s*.21,.09,.07);link(l.a,V(l.s*.18,.56,0),V(l.s*.21,.15,.04),.145)});
  const bl=(t*.37+.13)%1<.045||(t*.61+.4)%1<.03?.1:1;eyes.forEach(([g,q])=>{g.scale.y=x.e*(a<.25?1:bl);g.scale.x=mix(1,x.e,.5);q.position.set(lk[0]*.045,cl(lk[1],-1,1)*.045,0)});brows.forEach((q,j)=>{const m=j?1:-1;q.position.y=.215+x.b+(talkZ?env*.012:0);q.rotation.z=Math.PI/2+m*x.r});
  mouth(x.w*(talkZ?1-env*.18:1),x.s,talkZ?.012+env*.12:x==E_.shock?.07:x==E_.happy?.05:0);cheek.forEach(q=>q.visible=false)}
 Z.updateMatrixWorld(true);const HA=j=>Z.localToWorld(V(...p[j]));
 /* nuvem, corda, lencol, cesto e roupas: tudo pelo tempo total */
 const raro=ss(TRa,TRa+1.1,t),X=cover?.3:mix(-.75,3.6,Math.pow(ss(-1.5,12.5,t),1.15));nuvem(t,X,raro);if(t<14)graos(t,X,1);
 {const q=t-TC,n=.02*Math.sin(t*2);POS[1].rotation.z=q<0?.05*ss(2.4,TC,t):.05*Math.exp(-q*4)*Math.cos(q*16);
  if(q<0||cover){const l=[];for(let j=0;j<=26;j++){const xx=mix(-1.78,1.12,j/26);l.push(V(xx,cY(xx,cover?1.2:t),SZ))}corda(0,l)}
  else{const g=ss(0,.5,q),sw=Math.exp(-q*1.6)*Math.sin(q*9)*.5;const R_=[];for(let j=0;j<=12;j++){const v=j/12,xx=mix(1.12,-.2,v);R_.push(V(mix(xx,1.12-.05-sw*v*v*.9-.04*Math.sin(v*6),g),mix(cY(xx,TC),2.76-v*1.32,g)+.25*Math.sin(v*3.14)*Math.sin(g*3.14),SZ+.03))}corda(0,R_);const L_=[];for(let j=0;j<=10;j++){const v=j/10;L_.push(V(mix(mix(-1.78,-.2,v),-1.72+sw*v*v*.4,g),mix(cY(mix(-1.78,-.2,v),TC),2.76-v*1.3,g),SZ))}corda(14,L_)}
  LU.uD.value=cover?.62:.5+.9*ss(-.6,9.4,t)*ss(-.6,9.4,t)+.12*ss(0,5,t);
  if(t<TT||cover){const g=cover?0:cl(q/.62),gg=g*g,w=Math.sin(g*3.14),tt=cover?1.2:Math.min(t,TC);setL((U_,v)=>{const A=pend(U_,v,tt);if(gg<=0)return A;const B=caido(U_,v),h=cl(gg*1.25-.25*v);const Q=A.lerp(B,h);Q.z+=.16*w*Math.sin(U_*9+t*14);Q.y+=.05*w*Math.sin(v*8+t*11);return Q});if(q>.62&&!cover){const o_=.05*Math.exp(-(q-.62)*7)*Math.sin((q-.62)*24);LE.position.y=Math.max(0,o_)}else LE.position.y=0;
   PRE.forEach((c,j)=>{const uu=.06+j*.293;if(q<0||cover){c.visible=true;const xx=LX+uu*LW;c.position.set(xx,cY(xx,tt)+.0,SZ+.03);c.rotation.set(0,0,0)}else if(q<.75){c.visible=true;const xx=LX+uu*LW;c.position.set(xx-(.3+.25*h2(j,2))*q,cY(xx,TC)+1.7*q-5.4*q*q,SZ+.1+.5*q);c.rotation.set(q*9,0,q*(j%2?13:-11))}})}
 }
 {const q=cover?-1:t-TB_,g=q<0?.05*ss(TC+.55,TC+.7,t)*Math.exp(-Math.max(0,t-TC-.7)*3)*Math.sin(t*22):0,v=cl(q/.42),r=1.5*v*v+(q>.42?.1*Math.exp(-(q-.42)*7)*Math.sin((q-.42)*26):0);CEg.visible=true;const pz=-.12-.36*v,h=.23;CEg.position.set(-.5,.865,0);CEg.position.y=.865+h*Math.sin(r);CEg.position.z=pz-h*Math.cos(r)+0;CEg.rotation.set(r+g,0,0);
  const FI_=[[-.76,.93,-.16,.2,.3,.1],[-.52,.92,-.12,.1,-.4,0],[-.36,.93,-.26,.1,.2,-.1],[-.62,1.06,-.24,.1,.8,.1],[-.42,1.05,-.3,-.1,-.9,-.1]],I0=[[-.11,.36,.08],[.11,.36,.06],[0,.42,-.08],[-.1,.45,-.08],[.1,.47,.02]];
  CEg.updateMatrixWorld(true);ROU.forEach((G,j)=>{G.visible=true;const A=CEg.localToWorld(V(...I0[j])),w=cl((q-.16-.05*j)/.5),B=V(...FI_[j]),Q=A.lerp(B,ss(0,1,w));Q.y+=.16*Math.sin(w*3.14);G.position.copy(Q);G.rotation.set(mix(CEg.rotation.x,FI_[j][3],w),FI_[j][4]*w,FI_[j][5]*w);G.scale.setScalar(.92);G.userData.m.color.copy(G.userData.c).lerp(new T.Color(0x9a6a44),.62*ss(TB_+.3,TB_+1.5,t)*(cover?0:1)+.12)})}
 if(cover){const h=0}
 /* pano torcido: na mao ou na mesa */
 if(t>=TT&&!cover){if(k=='torce'||k=='lencol'||k=='fim'){let A=HA(1).add(V(-.0,0,.06)),B=HA(3).add(V(0,0,.06));if(k=='fim'){const h=ss(FFc-.12,FFc+.12,t);B=mix_(B,A.clone().add(V(.06,-.52,.02)),h);A=A.clone().add(V(0,.05*h,0))}const v=k=='torce'?.5+.5*Math.sin(t*9):0;torcido(A,B,k=='torce'?.135-.03*v:.13,k=='torce'?v*.5:0);if(k=='torce'){GT.visible=true;for(let j=0;j<26;j++){const q=(h2(j,1)+t*1.5)%1,xx=mix(A.x,B.x,.12+.76*h2(j,2)),y0=mix(A.y,B.y,.5)-.12;const s_=.026*(.5+.7*h2(j,3))*(1-.3*q)*ss(.15,.4,a);sety(GT,j,xx,y0-1.05*q*q,A.z+.05,s_*.8,s_*(1+q),s_*.8)}GT.instanceMatrix.needsUpdate=true}}
  else torcido(V(-1.32,.99,-.26),V(-.7,.99,-.12),.12,0)}
 /* ---------- projecao ---------- */
 const H_=s.h&&!cover;if(H_){HO.visible=true;const kk=a<.3?pop(a+.02):1;HO.scale.setScalar(Math.max(.01,kk))}
 const face_=(g,X_=0)=>g.userData.f.userData.ey.forEach(q=>{q.children[1].position.x=X_});
 if(k=='nada'){const w=(q)=>caps[i].flat().find(c=>c.x.startsWith(q)).a-st[i],T_=[w('Sol'),w('Terra'),w('varal')];const z=(j)=>pop(a-.12-j*.08)*(1-ss(T_[j]+.12,T_[j]+.36,a));const r0=z(0),r1=z(1),r2=z(2);
  if(r0>.01){SO.visible=true;SO.position.copy(hp(-.5,.36,.3));SO.scale.setScalar(.33*r0);SO.rotation.set(0,.15*Math.sin(t*2),0)}
  if(r1>.01){const q=hp(.5,.36,.3);terra(q.x,q.y,q.z,.31*r1,t*.6);EA.scale.setScalar(.31*r1)}
  if(r2>.01){AS_[0].visible=false;const A=hp(-.42,-.28,.3),B=hp(.42,-.28,.3);[[A,COL_[0]],[B,COL_[1]]].forEach(([q,c])=>{c.visible=true;link(c,q.clone().add(V(0,-.42*r2,0)),q.clone().add(V(0,.12*r2,0)),.028*r2)});COL_[2].visible=true;link(COL_[2],A.clone().add(V(0,.08*r2,0)),B.clone().add(V(0,.08*r2,0)),.013);MV.forEach((q,j)=>{q.visible=true;q.position.copy(hp((-.24+j*.24),-.28+.08*r2-.13*r2,.32));q.scale.setScalar(r2);q.rotation.z=.08*Math.sin(t*4+j)})}else COL_.concat(MV).forEach(q=>q.visible=false);
  T_.forEach((q,j)=>{const c=[hp(-.5,.36,.4),hp(.5,.36,.4),hp(0,-.35,.4)][j],b=a-q-.14;if(b>0&&b<.5){PT.visible=true}});if(PT.visible){for(let m=0;m<64;m++){const j=m%3,b=a-T_[j]-.14,c=[hp(-.5,.36,.4),hp(.5,.36,.4),hp(0,-.35,.4)][j],an=m*2.4,rr=.12+1.0*b*(.4+.6*h2(m,3));const s_=b>0&&b<.5?.028*(1-b/.5):1e-5;sety(PT,m,c.x+Math.cos(an)*rr*.8,c.y+Math.sin(an)*rr*.8,c.z,s_,s_,s_)}PT.instanceMatrix.needsUpdate=true}}
 else COL_.concat(MV).forEach(q=>q.visible=false);
 if(k=='empurrao'){const TX=1.5,b=a-TX;const press=ss(TX+.45,du-.15,a);neb(mix(.28,.34,press),mix(-.04,0,press),mix(.72,.3,press),0,t,mix(.19,.12,press));
  if(b<0){XS.visible=true;const g=1+.1*Math.sin(t*(12+10*a))*ss(.7,TX,a)+.25*ss(TX-.25,TX,a);XS.position.copy(hp(-.72,.42,.45)).add(V(.012*Math.sin(t*60)*ss(.8,TX,a),0,0));XS.scale.setScalar(.2*g*pop(a-.15)+.001);face_(XS)}
  else{BR.visible=true;BR.position.copy(hp(-.72,.42,.5));BR.material.color.set(0xd8f0ff);BR.scale.setScalar(2.6*Math.exp(-b*3)+.3);BR.material.opacity=cl(1.2-b*1.3);arco.forEach((q,j)=>{const r=(b-j*.16)*1.05;if(r<=0||r>1.5)return;q.visible=true;q.position.copy(hp(-.72,.42,.55));q.scale.setScalar(Math.max(.01,r));q.material.opacity=.95*(1-r/1.5)});FA.visible=true;for(let j=0;j<60;j++){const an=j*2.4,rr=(1-Math.exp(-b*2.2))*(.35+1.0*h2(j,3)),qx=-.72+Math.cos(an)*rr,qy=.42+Math.sin(an)*rr,o_=Math.hypot(qx,qy)<1.02?1:0;const s_=(.014+.02*h2(j,5))*o_*cl(1.5-b*.7);const Q=hp(qx,qy,.6);sety(FA,j,Q.x,Q.y,Q.z,s_,s_,s_)}FA.instanceMatrix.needsUpdate=true}}
 if(k=='sol'){const T1=du-1.28,q=ss(.0,T1,a);if(a<T1){neb(0,0,.98,.35*q,t,.14,0);MN_.scale.setScalar(1);const d=mix(.62,.17,Math.pow(ss(.25,T1-.12,a),1.4));AH.forEach((m,j)=>{m.visible=true;const an=j*1.5708+.785+t*.9*(1+q);m.position.copy(hp(Math.cos(an)*d,Math.sin(an)*d,.72));m.scale.setScalar(.17*pop(a-.1));m.rotation.set(0,.1*Math.sin(t*3+j),.1*Math.sin(t*20)*q)});AS_.forEach((m,j)=>{m.visible=a>.35;const an=j*1.5708,r=mix(.98,.62,q)+.05*Math.sin(t*9);m.position.copy(hp(Math.cos(an)*r,Math.sin(an)*r,.78));m.rotation.z=an+Math.PI})}
  else{const b=a-T1;neb(0,0,1.05,1,t,.13);SO.visible=true;SO.position.copy(hp(0,0,.5));SO.scale.setScalar(mix(.12,.44,pop(b*1.1)));SO.rotation.set(0,.2*Math.sin(t*2),0);BR.visible=b<.6;BR.position.copy(hp(0,0,.9));BR.material.color.set(0xfff0c0);BR.scale.setScalar(3.2);BR.material.opacity=cl(1-b*2.2);anel.forEach((m,j)=>{const r=(b-j*.12)*1.7;if(r<=0||r>1.05)return;m.visible=true;m.position.copy(hp(0,0,.6));m.scale.setScalar(r);m.material.opacity=1-r/1.05});if(b<.75){AHe.visible=true;AHe.position.copy(hp(.0,.0,.98)).add(V(0,.62*ss(0,.35,b),0));AHe.scale.setScalar(.19*pop(b+.1)*(1-ss(.55,.75,b)));AHe.rotation.set(0,0,0)}}}
 if(k=='planeta'){const q=ss(.3,du-.6,a);neb(0,0,1.02,1,t,.13*(1-.96*q));SO.visible=true;SO.position.copy(hp(0,0,.42));SO.scale.setScalar(.25);SO.rotation.set(0,.2*Math.sin(t*2),0);PL.forEach((m,j)=>{const r=.36+.09*j,an=j*2.3+t*(1.5-.14*j),z=Math.sin(an)*r,R_=[.045,.062,.07,.052,.125,.11,.085,.085][j]*(.15+.85*ss(.15+j*.05,.95,q))*(1+.12*Math.sin(t*16+j)*(1-q));m.visible=true;m.position.copy(hp(Math.cos(an)*r,z*.42,.42+z*.35));m.scale.setScalar(R_);if(j==5){anS.visible=true;anS.position.copy(m.position);anS.scale.setScalar(R_);anS.rotation.set(-1.15,.2,0)}})}
 if(k=='sobra'){const c=HA(1).add(HA(3)).multiplyScalar(.5).add(V(0,.2,.06));terra(c.x,c.y,c.z,.3*(1+.03*Math.sin(t*9)),t*.7);AT.visible=false;for(let j=0;j<6;j++){const m=PL[j];m.visible=true;const an=j*1.047+t*1.3,r=.44+.03*Math.sin(t*3+j);m.position.set(c.x+Math.cos(an)*r,c.y+Math.sin(an)*r*.5,c.z+.12*Math.sin(an));m.material=RKm;m.scale.set(.035,.028,.032)}}else PL.forEach((m,j)=>m.material=PLm[j]);
 if(k=='tres'){const T3=2.55;HM.visible=true;const pick=[7,41,68];for(let j=0;j<100;j++){const[xx,yy]=hmP(j),kk=pop(a-.1-j*.012),pi=pick.indexOf(j),sh=a>T3+.1?(pi>=0?0:1-.28*ss(T3,T3+1,a)):1;const Q=hp(xx,yy,.2);const r=.068*kk*sh*(j==83?0:1)*(1+.08*Math.sin(t*4+j));puD_.position.copy(Q);puD_.scale.setScalar(r+1e-5);puD_.rotation.set(t*.5+j,j,0);puD_.updateMatrix();HM.setMatrixAt(j,puD_.matrix)}HM.instanceMatrix.needsUpdate=true;
  {const[xx,yy]=hmP(83);duck.visible=a>1.1;const Q=hp(xx,yy-.05,.22);duck.position.copy(Q);duck.scale.setScalar(.3*pop(a-1.1)+.001);duck.rotation.set(0,-.4,.08*Math.sin(t*3))}
  pick.forEach((j,m)=>{const b=a-T3-m*.38;if(b<=0)return;const[xx,yy]=hmP(j);const q=ES3[m];q.visible=true;q.position.copy(hp(xx,yy,.4));q.scale.setScalar(.15*pop(b)*(1+.08*Math.sin(t*8+m)));q.rotation.set(0,.5*Math.sin(t*2.4+m),0)})}
 if(k=='grao'){const T1=2.55,v=ss(T1,T1+.5,a);CB.visible=true;CB.position.copy(hp(mix(0,-.42,v),mix(.0,.08,v),.55));CB.scale.setScalar(mix(1.0,.62,v)*pop(a-.35)+.001);CB.rotation.set(.35,t*.5,0);if(a>T1+.55){GZ.visible=true;const b=a-T1-.55;GZ.position.copy(hp(.55,.04,.5));GZ.scale.setScalar(.085*pop(b));GZ.rotation.set(t,t*.7,0);BR.visible=true;BR.position.copy(hp(.55,.04,.4));BR.material.color.set(0xffd880);BR.scale.setScalar(.75*pop(b));BR.material.opacity=.6}}
 if(k=='ossos'){const TO=1.05,kk=pop(a-TO)*(1),T2=2.75;if(kk>0){const J=(v)=>Z.localToWorld(V(v[0],v[1],v[2])),pu_=1+.08*Math.sin(t*7);
   [[ [-.34,1.03,0],p[0]],[p[0],p[1]],[[.34,1.03,0],p[2]],[p[2],p[3]]].forEach(([A,B],j)=>{const a_=J(A),b_=J(B);osso(OS[j],a_.clone().lerp(b_,.16),b_.clone().lerp(a_,.2),.04,kk*pu_)});for(const j of[0,1]){const q=j?1:-1;osso(OS[4+j],J([q*.18,.5,.1]),J([q*.21,.2,.12]),.045,kk*pu_)}
   COL.forEach(c=>{c.visible=true;link(c,J([0,.56,.4]),J([0,1.12,.4]),c.userData.r*kk)});CT_.forEach((R2,j)=>R2.forEach(q=>{q.visible=true;q.position.copy(J([0,1.05-j*.13,.4]));const w=[.2,.24,.24,.19][j]*kk;q.scale.set(w,w*.42,w*.3);q.rotation.set(0,0,-.157)}))}
  /* poeirinha dourada de estrela antiga entra nos ossos */
  if(a>T2-.9){FA.visible=true;const SX=V(-.62,2.72,-.2);for(let j=0;j<60;j++){const v=(h2(j,1)+t*.75)%1,B=Z.localToWorld(V((h2(j,2)-.5)*1.1,.5+.8*h2(j,4),.45)),Q=SX.clone().lerp(B,v*v*(3-2*v));Q.y+=.35*Math.sin(v*3.14);const s_=.026*Math.sin(v*3.14)*ss(T2-.9,T2-.2,a)*(.6+.6*h2(j,5));sety(FA,j,Q.x,Q.y,mix(-.75,.62,ss(.8,.97,v)),s_,s_,s_)}FA.instanceMatrix.needsUpdate=true}
  if(a>T2-1.1){XS.visible=true;XS.position.set(-.62,2.72,-.2);XS.scale.setScalar(.27*pop(a-T2+1.1)*(1+.04*Math.sin(t*8)))}}
 cam.up.set(0,1,0);po.x+=Math.sin(t*61)*shk+Math.sin(t*.9)*.03;po.y+=Math.cos(t*53)*shk+Math.sin(t*.7)*.02;cam.position.copy(po);cam.lookAt(lo);cam.updateMatrixWorld();sky.position.copy(cam.position);
 const dz=cover?.25:ss(0,11,t)*(1-raro*.75);U.a.value.set(cc(0x4ab4f8,0xc99a70,dz));U.b.value.set(cc(0xdff4ff,0xe8c8a0,dz));U.s.value=0;U.n.value=0;U.t.value=t;U.be.value=0;
 key.color.set(cc(0xfff4dc,0xffe0b0,dz));key.intensity=mix(3.1,2.6,dz);key.position.set(-1.6,6.2,5.8);key.target.position.set(0,1.2,0);hemi.color.set(cc(0xf4faff,0xffe8cc,dz));hemi.groundColor.set(cc(0x9ac880,0xb08a60,dz));hemi.intensity=1.2;S.environmentIntensity=.38;S.fog=null;rim.color.set(0xbfd8ff);rim.intensity=1;nl.distance=3;
 if(N.visible){nl.intensity=.5;N.position.y+=Math.sin(t*2.3)*.04;N.lookAt(mix(N.position.x,cam.position.x,.8),cam.position.y,cam.position.z);N.rotateZ(Math.sin(t*1.9)*.07);nb.forEach((q,j)=>{const v=talkN?.02+env*.075*(.5+.5*Math.sin(t*31+j*1.7)):.012;q.scale.set(.02,v,.012)});const q=(t*.43)%1<.04?.15:1;ne.forEach(m=>m.scale.y=.045*q)}else nl.intensity=0;nl.position.set(0,0,.5);
 R.render(S,cam);o.drawImage(R.domElement,0,0,W,H);
 const vg=o.createRadialGradient(W/2,H*.45,H*.3,W/2,H*.5,H*.72);vg.addColorStop(0,'rgba(5,3,25,0)');vg.addColorStop(1,'rgba(5,3,25,.18)');o.fillStyle=vg;o.fillRect(0,0,W,H);
 if(cover){txt(cover[0],W/2,265,`900 ${cover[2]||140}px Poppins`,'#fff',30);txt(cover[1],W/2,440,`900 ${cover[3]||150}px Poppins`,'#ffd23d',32);return}
 if(t<3.4)qbox(t,t<.3?mix(.92,1,ss(0,.3,t)):1-ss(3.2,3.4,t)*.999);
 const op=(kk,sel)=>{if(kk<=0)return;o.save();o.translate(0,35);opc('GUARDA','CADEIRA',kk,sel,'#1a8a6a','#e0701a');o.restore()};
 const pl_=(s_,X_,Y_,kk,c_,fs)=>{if(kk<=0)return;o.save();o.translate(X_-W/2,0);pill(s_,Y_,kk,c_,fs);o.restore()};
 if(k=='idade')pill('4,6 BILHÕES DE ANOS',215,pop(a-.75),'#6a3ad8',68);
 if(k=='escolha'){const h=a>du-1.35;op(pop(a-1.15),h?1:-1);if(a>.15)txt('ROUPA LIMPA:',W/2,205,'900 60px Poppins','#fff',16)}
 if(k=='guarda'){op(1,0);txt('ROUPA LIMPA:',W/2,205,'900 60px Poppins','#fff',16)}
 if(k=='empurrao')pill('TALVEZ',165,pop(a-.15),'#6a3ad8',62);
 if(k=='sol'){const T1=du-1.28;if(a<T1)pill('HIDROGÊNIO',165,pop(a-1.5),'#e0384e',62);else pill('NASCEU O SOL!',165,pop(a-T1),'#e08a10',66)}
 if(k=='tres'){if(a<2.55)pill('GALÁXIA NGC 300',165,pop(a-1.0),'#2a5ac8',56);else pill('SÓ 2 OU 3 EM CADA 100',165,pop(a-2.6),'#d8402a',60)}
 if(k=='grao'){const T1=2.55;if(a<TRa-st[i]){if(a<T1)pill('1 KM DE CADA LADO',165,pop(a-.7),'#1a7ab8',58);else pill('1 GRÃOZINHO DE AREIA',165,pop(a-T1-.6),'#c87a10',58);if(a>T1+.6)big('=',760,pop(a-T1-.6),'#fff',110,W/2+30)}}
 if(k=='ossos')pill('MAIS VELHAS QUE O SOL',215,pop(a-3.0),'#2a5ac8',62);
 if(k=='fim'){const f0=FFc-st[i];if(a>.35&&a<f0-.06)pill('SEGUE O ZÉ',250,pop(a-.4)*(1+.03*Math.sin(t*7)),'#ff3d5a',78);if(a>=f0)op(pop(a-f0),1)}
 captions(i,t)};
const mix_=(A,B,k)=>A.clone().lerp(B,k);
const COL_=[0,1,2].map(j=>cy(bas([0x9ad8f0,0x9ad8f0,0xff5a5a][j]),S)),MV=[0xffffff,0xffd23d,0xff7aa8].map(c=>rb(bas(c),.17,.24,.03,.02,0,0,0,S));
const PLm=PL.map(m=>m.material),RKm=M(0xb98a62,.95,{flatShading:true});
window.shots=st;draw(0);window.ready=true;
