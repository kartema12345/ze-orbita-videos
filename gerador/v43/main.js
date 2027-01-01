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
function qbox(a,k){o.save();o.translate(W/2,205);o.scale(k,k);o.shadowColor='rgba(5,3,25,.45)';o.shadowBlur=26;o.shadowOffsetY=8;o.fillStyle='#fff';o.beginPath();o.roundRect(-405,-84,810,206,42);o.fill();o.shadowColor='transparent';o.fillStyle='#ff3d5a';o.beginPath();o.roundRect(-215,-122,430,72,36);o.fill();o.textAlign='center';o.fillStyle='#fff';o.font='800 38px Poppins';o.fillText('PERGUNTA DO DIA',0,-72);o.fillStyle='#1c1440';o.font='900 52px Poppins';o.fillText('O que dá para ver',0,22,750);o.fillText('DO BRASIL no céu em 2027?',0,90,750);o.restore()}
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
/* V43: o ceu de 2027 visto do Brasil. Tudo num bloco, para nao brigar com nomes da base */
{const GEO=await(await fetch('geo.json')).json();
Object.assign(P,{
susto:[[-.66,1.08,.14],[-.82,1.42,.4],[.66,1.12,.12],[.62,1.66,.34],0,0],
cabeca:[[-.64,1.3,.16],[-.48,1.86,.34],[.64,1.3,.16],[.48,1.86,.34],0,0],
aponta:[[-.66,1.02,.16],[-.84,1.34,.4],[.7,.86,-.02],[.42,.66,.2],1,0],
sobeE:[[-.66,1.16,.12],[-.76,1.72,.3],[.7,.86,-.02],[.42,.66,.2],1,0],
segura:[[-.62,.86,.22],[-.74,.92,.45],[.7,.86,-.02],[.42,.66,.2],0,0],
cadaS:[[-.7,.86,-.02],[-.42,.66,.2],[.62,.82,.12],[.92,1.02,.34],0,0],
maoR:[[-.7,.86,-.02],[-.42,.66,.2],[.62,.95,.3],[.62,1.38,.42],0,0],
fesR:[[-.7,.86,-.02],[-.42,.66,.2],[.7,1.16,.1],[.9,1.72,.22],0,0],
oculos:[[-.6,1.2,.3],[-.44,1.68,.5],[.6,1.2,.3],[.44,1.68,.5],0,0],
festa:[[-.68,1.16,.1],[-.84,1.72,.22],[.7,1.16,.1],[.88,1.72,.22],0,0],
coxa:[[-.66,.84,.1],[-.5,.58,.3],[.66,.84,.1],[.5,.58,.3],0,0],
vocev:[[-.62,.92,.2],[-.6,1.12,.52],[.56,.92,.34],[.42,1.0,.72],0,2]});
{const nk=cy(skin,Z);nk.scale.set(.15,.22,.15);nk.position.y=1.26}
el(hair,0,.335,.17,.33,.105,.25,HD);
/* gola de Sol da fantasia */
const GO=new T.Group();Z.add(GO);{const cs=[M(0xffd02a,.5),M(0xff5a8a,.5)];for(let i=0;i<16;i++){const a=i/16*6.283,q=new T.Mesh(new T.ConeGeometry(.1,.34,4),cs[i%2]);q.scale.z=.45;const d=V(Math.cos(a),-.28,Math.sin(a)).normalize();q.position.set(Math.cos(a)*.37,1.17,Math.sin(a)*.37);q.quaternion.setFromUnitVectors(UP,d);q.castShadow=true;GO.add(q)}const t=new T.Mesh(new T.TorusGeometry(.26,.06,12,36),M(0x22b8a8,.5));t.rotation.x=Math.PI/2;t.position.y=1.21;GO.add(t)}
const tex=(w,h,f,rx=1,ry=1)=>{const t=canv(w,h,f);t.repeat.set(rx,ry);return t};
const ZX=.56,rr=(g,x,y,w,h,r,c)=>{g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()};
/* ---------- rua de Carnaval ---------- */
const Ru=mk('rua');const winM=new T.MeshStandardMaterial({color:0x8fd0f0,roughness:.25,emissive:0xffc860,emissiveIntensity:0});
{const f=new T.Mesh(new T.PlaneGeometry(26,30),new T.MeshStandardMaterial({roughness:.95,map:tex(256,256,g=>{g.fillStyle='#d8b48c';g.fillRect(0,0,256,256);for(let j=0;j<8;j++)for(let i=0;i<8;i++){const v=h2(i+3,j+7);g.fillStyle=`hsl(${26+10*v},${38+10*v}%,${64+12*v}%)`;g.beginPath();g.roundRect(i*32+(j%2)*16-15,j*32+2,28,27,9);g.fill()}},9,10)}));f.rotation.x=-Math.PI/2;f.position.z=-8;f.receiveShadow=true;Ru.add(f);
 const casa=(x,z,w,h,c,c2,tl,nj)=>{const g=new T.Group();g.position.set(x,0,z);Ru.add(g);rb(M(c,.9),w,h,1.6,.03,0,h/2,0,g);rb(M(c2,.9),w+.04,.4,1.66,.02,0,.2,0,g);rb(M(tl,.85),w+.3,.16,2.0,.04,0,h+.06,0,g);rb(M(0xfff6e6,.7),w+.06,.08,1.68,.02,0,h-.12,0,g);
  for(let i=0;i<nj;i++)for(const y of[1.75,h-.62]){if(y<1.7)continue;const X=(i-(nj-1)/2)*.95;rb(M(0xfff6e6,.6),.62,.74,.1,.03,X,y,.82,g);rb(winM,.48,.6,.1,.02,X,y,.85,g);rb(M(0xfff6e6,.6),.04,.6,.04,.01,X,y,.92,g);rb(M(0xfff6e6,.6),.7,.07,.2,.02,X,y-.38,.9,g)}
  rb(M(0x2a7a9a,.6),.62,1.15,.1,.03,0,.58,.82,g);return g};
 casa(-2.55,-5.2,2.3,3.3,0x2f9ac8,0x1f6e9a,0xc8502e,2);casa(2.35,-5.4,2.5,3.0,0x38a860,0x1f7a44,0xc8502e,2);casa(-3.3,-9,2.6,3.6,0xff9a5a,0xd87030,0xb8482a,2);casa(3.5,-9.4,2.6,3.5,0xff8a6a,0xd85a40,0xb8482a,2);casa(-3.6,-13,2.6,3.2,0xf0a0c0,0xc86a90,0xb8482a,2);casa(3.9,-13.4,2.6,3.3,0xffe08a,0xd8a840,0xb8482a,2);
 const mo=M(0x4aa860,.95);for(let i=0;i<5;i++)el(mo,-9+i*4.4,-.4,-26,3.6,2.0+.5*h2(i,3),2,Ru).castShadow=false;
 /* bandeirinhas */
 const cs=[0xff3d5a,0xffd23d,0x2a8af0,0x2ac87a,0xff7ad0],bl=[];for(const[z,y0,sg]of[[-4.1,3.1,.5],[-7.6,3.35,.5],[-11,3.3,.45]]){const pts=[];for(let i=0;i<=22;i++){const u=i/22*2-1;pts.push(V(u*2.3,y0-sg*(1-u*u),z));if(i<22)bl.push([(u+.045)*2.3,y0-sg*(1-(u+.045)**2)-.13,z,.085,.13,.02,0,0,Math.PI,cs[i%5]])}const m=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),40,.012,6),M(0xffffff,.7));Ru.add(m)}inst(new T.ConeGeometry(1,2,3),M(0xffffff,.7),bl,Ru);
 const cf=[];for(let i=0;i<260;i++){const x=(h2(i,1)-.5)*7,z=1.6-h2(i,2)*9;cf.push([x,.012+.004*h2(i,9),z,.045,.006,.045,0,h2(i,3)*6,0,cs[i%5]])}inst(BG,M(0xffffff,.8),cf,Ru)}
/* confete no ar */
const NF=150,CFo=new T.InstancedMesh(BG,M(0xffffff,.7),NF);CFo.frustumCulled=false;{const cs=[0xff3d5a,0xffd23d,0x2a8af0,0x2ac87a,0xff7ad0];for(let i=0;i<NF;i++)CFo.setColorAt(i,new T.Color(cs[i%5]))}S.add(CFo);
const confete=(t,T0)=>{const b=t-T0;CFo.visible=b>0&&b<4;if(!CFo.visible)return;for(let i=0;i<NF;i++){const an=h2(i,1)*6.28,v=.5+1.5*h2(i,2),vy=2.2+2.2*h2(i,3),tt=Math.min(b,8),yy=.1+vy*(1-Math.exp(-tt*2.2))/1.6-.75*Math.max(0,tt-.25)*(.7+.5*h2(i,6));const y=Math.max(.02,yy);sety(CFo,i,-.6+Math.cos(an)*v*(1-Math.exp(-tt*2)),y,-1.3+Math.sin(an)*v*.8*(1-Math.exp(-tt*2)),.05,.05,.008,y>.03?t*5+i:1.57,y>.03?t*4*h2(i,7):0,i)}CFo.instanceMatrix.needsUpdate=true};
/* ---------- painel do Sol e Lua de papel ---------- */
const SP=new T.Group();Ru.add(SP);const DR=.62,DY=1.42,SX=-.58,SZ=-.5;
const sunT=tex(512,512,g=>{g.fillStyle='#ffc21a';g.fillRect(0,0,512,512);g.fillStyle='#ffdc55';g.beginPath();g.arc(256,256,205,0,7);g.fill();for(const x of[215,350]){g.fillStyle='#fff';g.beginPath();g.ellipse(x,275,33,42,0,0,7);g.fill();g.fillStyle='#3a1a08';g.beginPath();g.ellipse(x-6,268,17,23,0,0,7);g.fill();g.strokeStyle='#8a4a08';g.lineWidth=12;g.lineCap='round';g.beginPath();const s=x<280?-1:1;g.moveTo(x-s*30,212);g.lineTo(x+s*28,232);g.stroke()}g.strokeStyle='#8a3a08';g.lineWidth=13;g.beginPath();g.arc(285,400,46,Math.PI*1.15,Math.PI*1.85);g.stroke();g.fillStyle='rgba(255,90,70,.45)';for(const x of[150,408]){g.beginPath();g.arc(x,340,30,0,7);g.fill()}});
const dG=new T.RingGeometry(.001,DR,64,26),dP=dG.attributes.position.array.slice();const DI=new T.Mesh(dG,new T.MeshStandardMaterial({map:sunT,roughness:.8,side:2}));DI.position.set(0,DY,0);DI.castShadow=true;SP.add(DI);
rb(M(0xa8683a,.8),.09,1.0,.07,.01,0,.45,-.07,SP);rb(M(0xa8683a,.8),.7,.08,.35,.02,0,.04,-.05,SP);
const RY=[];for(let i=0;i<12;i++){const a=i/12*6.283+.26,s=new T.Shape();s.moveTo(-.11,0);s.lineTo(.11,0);s.lineTo(0,.27);const q=new T.Mesh(new T.ExtrudeGeometry(s,{depth:.025,bevelEnabled:false}),M(i%2?0xff8a1a:0xffb01a,.8));q.castShadow=true;q.userData.a=a;RY.push(q);if(i==4||i==7)Ru.add(q);else SP.add(q)}
const luT=ptex((x,y,z)=>{const n=fb(x*3+4,y*3,z*3);let k=lm([196,198,214],[240,240,248],n*1.3);for(const[a,b,c,r]of[[.3,.4,.86,.3],[-.5,.1,.86,.24],[.15,-.45,.88,.26],[-.25,.65,.7,.2],[.75,-.1,.65,.24],[-.7,-.45,.55,.2],[0,0,1,.14],[-.1,.3,-.95,.3],[.5,-.5,-.7,.28]]){const d=Math.hypot(x-a,y-b,z-c);if(d<r)k=lm([140,142,168],[184,186,206],d/r);else if(d<r*1.22)k=[250,250,255]}return k},768,384);
const SHR=[...Array(18)].map((_,i)=>{const s=new T.Shape(),w=.07+.03*h2(i,3);s.moveTo(-w,0);s.lineTo(w,0);s.lineTo((h2(i,5)-.5)*.06,.13+.09*h2(i,7));const q=new T.Mesh(new T.ShapeGeometry(s),new T.MeshStandardMaterial({color:i%3?0xd89a4a:0xffe08a,roughness:.9,side:2}));q.castShadow=true;SP.add(q);return q});
const LU=pl(luT,Ru,{roughness:.95});LU.castShadow=true;const LR=.43;LU.scale.setScalar(LR);
const painel=(t,TQ)=>{const T1=TQ+.62,f=t<TQ?.0+.035*Math.sin(t*9)*ss(1.5,TQ,t)+.10*ss(TQ-.8,TQ,t):t<T1?mix(.10,1.50,((t-TQ)/.62)**2):1.50-.10*Math.abs(Math.sin((t-T1)*9))*Math.exp(-(t-T1)*5);
 SP.position.set(SX,0,SZ);SP.rotation.x=-f;const k=Math.min(t,TQ),ro=ss(1.5,TQ,k),mx=mix(-.20,-.02,.25*k/TQ+.75*ro),my=mix(.27,.06,.25*k/TQ+.75*ro),dz=mix(.16,.04,.6*ss(-.3,1.8,k)+.4*ro);SHR.forEach((q,i)=>{const A=i/18*6.283+.1*h2(i,1),x=mx+Math.cos(A)*LR*.97,y=my+Math.sin(A)*LR*.97;q.visible=Math.hypot(x,y)<DR-.03;q.position.set(x,DY+y,.03);q.rotation.set(0,0,A-1.5708);q.rotateX(.75+.35*h2(i,9)+.1*Math.sin(t*14+i)*(t<TQ?1:0))});
 const a=dG.attributes.position;for(let i=0;i<a.count;i++){const x=dP[i*3],y=dP[i*3+1],d=Math.hypot(x-mx,y-my),q=LR+.05;let z=d<q?Math.min(0,dz-Math.sqrt(q*q-d*d)):0;z-=.05*Math.max(0,1-Math.abs(d-q)/.2)*(.5+Math.sin(Math.atan2(y-my,x-mx)*9)*.5);a.setXYZ(i,x*(1-.05*ss(0,TQ,k)),y,z)}a.needsUpdate=true;dG.computeVertexNormals();
 RY.forEach((q,i)=>{const A=q.userData.a;if(i==4||i==7){q.position.set(i==4?-1.02:-.18,.03,i==4?.45:.55);let hop=0;if(t>T1){const b=t-T1;hop=.5*Math.max(0,Math.sin(Math.min(1,b/.5)*3.14))}q.position.y+=hop;q.rotation.set(-1.5+hop*3,0,i==4?.8:-.6);return}const bd=i==3||i==5?-.7:0;q.position.set(Math.cos(A)*DR*.96,DY+Math.sin(A)*DR*.96,-.01);q.rotation.set(0,0,A-1.5708);q.rotateX(bd)});
 if(t<TQ){LU.position.set(SX+mx,DY+my+.0,SZ+dz+.02);LU.position.applyAxisAngle(V(0,0,0),0);LU.rotation.set(.5+ro*1.4,.2,-ro*1.1)}
 else{const b=t-TQ,v=cl(b/.75),e=Math.max(0,b-.75);LU.position.set(mix(SX-.02,-1.02,v),Math.max(LR,mix(DY+.06,LR,v*v)+.25*v*(1-v)+.22*Math.abs(Math.sin(e*7))*Math.exp(-e*4)),mix(SZ+.12,-1.25,v));LU.rotation.set(1.9-v*2,.2,-1.1+v*2.2+.25*(1-Math.exp(-e*2)))}};
/* ---------- campinho ---------- */
const Ca=mk('cam');{gnd(Ca,0x3c8a48,.25,0,8);const w=M(0xf4f6ff,.5,{emissive:0x8a90b0,emissiveIntensity:.25});const g=new T.Group();g.position.set(-.9,0,-6.5);Ca.add(g);for(const x of[-1.5,1.5])link(cy(w,g),V(x,0,0),V(x,1.55,0),.06);link(cy(w,g),V(-1.5,1.55,0),V(1.5,1.55,0),.06);const nm=new T.MeshBasicMaterial({color:0xc8d0f0,transparent:true,opacity:.35});for(let i=0;i<=10;i++)link(cy(nm,g),V(-1.5+i*.3,1.55,0),V(-1.5+i*.3,0,-.9),.008);for(let j=1;j<6;j++)link(cy(nm,g),V(-1.5,1.55-j*.28,-j*.16),V(1.5,1.55-j*.28,-j*.16),.008);
 const wl=M(0xb86a58,.9);rb(wl,24,1.1,.3,.02,0,.45,-10.5,Ca);rb(M(0xf0e0c8,.9),24,.1,.4,.02,0,1.03,-10.5,Ca);for(let i=0;i<9;i++){const x=-9+i*2.2;el(M(i%2?0x1f5a3c:0x2a6a44,.95),x,1.7+.5*h2(i,2),-12.5,1.2,.9+.4*h2(i,4),.8,Ca).castShadow=false}
 const b=el(whi,-.95,.17,-.6,.17,.17,.17,Ca);for(let i=0;i<6;i++){const a=i*1.9,q=el(pu,-.95+.155*Math.cos(a)*Math.cos(i*.9),.17+.155*Math.sin(i*.9),-.6+.155*Math.abs(Math.sin(a)*Math.cos(i*.9)),.045,.045,.045,Ca)}}
/* ---------- pontos de luz: meteoros e brilhos ---------- */
const NW=900,FW=new T.InstancedMesh(new T.SphereGeometry(1,7,5),bas(0xffffff),NW);FW.frustumCulled=false;for(let i=0;i<NW;i++)FW.setColorAt(i,new T.Color(1,1,1));S.add(FW);let fi=0,fg=0;const fcC=new T.Color(),FGs=[...Array(8)].map(()=>glow(0xffffff,1,S));
const pt=(x,y,z,s,c)=>{if(fi>=NW||s<=0)return;sety(FW,fi,x,y,z,s,s,s);FW.setColorAt(fi,fcC.set(c));fi++};
const flash=(x,y,z,s,c,o_)=>{const q=FGs[fg++%8];q.visible=o_>.01;q.position.set(x,y,z);q.scale.setScalar(s);q.material.color.set(c);q.material.opacity=cl(o_)};
const met_=(x0,y0,z,dx,dy,L_,v,s,c=0xbfe6ff)=>{if(v<=0||v>=1)return;const h=Math.sin(v*3.14)**.6,x=x0+dx*v,y=y0+dy*v,l=Math.hypot(dx,dy),n=34;for(let j=0;j<n;j++){const q=j/n*L_*Math.min(1,v*3);pt(x-dx/l*q,y-dy/l*q,z,s*h*(1-j/n)**1.2,j<4?0xffffff:c)}flash(x,y,z+.05,s*13,c,.75*h)};
/* ---------- oculos ---------- */
const star=(r,q)=>{const s=new T.Shape();for(let i=0;i<10;i++){const a=i*.6283+1.5708,k=i%2?r*q:r;s[i?'lineTo':'moveTo'](Math.cos(a)*k,Math.sin(a)*k)}s.closePath();return s};
const mkF=p=>{const g=new T.Group();p.add(g);for(const s of[-1,1]){const a=new T.Mesh(new T.ExtrudeGeometry(star(.235,.62),{depth:.03,bevelEnabled:true,bevelSize:.012,bevelThickness:.012}),M(0xff3d9a,.35));a.position.x=s*.185;g.add(a);const b=new T.Mesh(new T.ExtrudeGeometry(star(.165,.64),{depth:.012,bevelEnabled:false}),M(0x1a1030,.12));b.position.set(s*.185,0,.045);g.add(b);const h=el(hi,s*.185-.045,.045,.06,.022,.022,.006,g);rb(M(0xff3d9a,.35),.03,.05,.34,.01,s*.42,.05,-.14,g)}rb(M(0xff3d9a,.35),.1,.05,.03,.01,0,.02,.02,g);return g};
const mkE=p=>{const g=new T.Group();p.add(g);const c=M(0xf6f1e2,.8);rb(c,.84,.36,.022,.01,0,.045,0,g);plate('ECLIPSE','#ff8a1a',.5,g,0,.158,.016,512,128,92);for(const s of[-1,1]){rb(M(0x14141c,.1,{metalness:.5}),.3,.17,.02,.008,s*.2,0,.012,g);el(M(0x50505e,.1),s*.2-.08,.04,.024,.04,.02,.004,g);rb(c,.02,.16,.34,.006,s*.42,0,-.16,g)}return g};
const OF=mkF(HD),OFs=mkF(S),OE=mkE(S);OF.position.set(0,.035,.5);
/* ---------- despertador ---------- */
const DS=new T.Group();S.add(DS);{const r=M(0xf0324a,.35);const c=cy(r,DS);link(c,V(0,0,-.1),V(0,0,.1),.3);const f=cy(whi,DS);link(f,V(0,0,.1),V(0,0,.115),.25);for(let i=0;i<12;i++){const a=i*.5236;rb(dk,.02,.045,.01,.003,Math.sin(a)*.2,Math.cos(a)*.2,.12,DS).rotation.z=-a}link(cy(dk,DS),V(0,0,.13),V(.1,-.02,.13),.016);link(cy(dk,DS),V(0,0,.13),V(0,.17,.13),.012);for(const s of[-1,1]){el(M(0xffc81f,.25,{metalness:.5}),s*.17,.31,0,.13,.1,.13,DS);link(cy(dk,DS),V(s*.15,-.24,0),V(s*.22,-.36,0),.025)}DS.userData.m=el(dk,0,.36,0,.045,.045,.045,DS)}
/* ---------- cadeira de praia ---------- */
const CD=new T.Group();S.add(CD);const cT=tex(256,64,g=>{['#ff4a6a','#fff4e0','#2aa8c8','#fff4e0'].forEach((q,i)=>{g.fillStyle=q;g.fillRect(i*64,0,64,64)})},2,1),cM=new T.MeshStandardMaterial({map:cT,roughness:.85,side:2}),cW=new T.Mesh(new T.PlaneGeometry(1,1,1,14),cM);cW.castShadow=true;cW.frustumCulled=false;CD.add(cW);const cB=[...Array(7)].map(()=>cy(M(0xf4f6ff,.35,{metalness:.2}),CD));
const cadeira=k=>{const th=mix(.07,.62,k),c=Math.cos(th),s=Math.sin(th),Y=.37*c,w=.34,A=u=>V(0,Y+c*u,-s*u),B=u=>V(0,Y+c*u,s*u),X=(v,x)=>v.clone().setX(x);let n=0;for(const x of[-w,w]){link(cB[n++],X(A(-.37),x),X(A(.82),x),.026);link(cB[n++],X(B(-.37),x*.9),X(B(.3),x*.9),.026)}link(cB[n++],X(A(.82),-w),X(A(.82),w),.026);link(cB[n++],X(B(.3),-w),X(B(.3),w),.026);link(cB[n++],X(A(-.3),-w),X(A(-.3),w),.02);
 const a=cW.geometry.attributes.position,p0=A(.82),p1=B(.3);for(let j=0;j<=14;j++){const v=j/14,p=p0.clone().lerp(p1,v);p.y-=.34*k*Math.sin(Math.PI*Math.pow(v,1.35));p.z-=.06*k*Math.sin(Math.PI*v);for(let i=0;i<2;i++)a.setXYZ(j*2+i,(i-.5)*2*w*.94,p.y,p.z+.02)}a.needsUpdate=true;cW.geometry.computeVertexNormals()};
/* ---------- Lua nascendo, Venus e Marte ---------- */
const LN_=new T.Mesh(new T.SphereGeometry(1,48,32),new T.MeshBasicMaterial({map:luT,toneMapped:false,color:0xfff2d2,fog:false}));S.add(LN_);
/* ---------- tela da Nina ---------- */
const TW=660,TH=720,tc=document.createElement('canvas');tc.width=TW;tc.height=TH;const tg=tc.getContext('2d'),tt=new T.CanvasTexture(tc);tt.colorSpace=T.SRGBColorSpace;const TE=new T.Mesh(new T.PlaneGeometry(1.14,1.14*TH/TW),new T.MeshBasicMaterial({map:tt,transparent:true,toneMapped:false}));S.add(TE);const FX=new T.Mesh(new T.ConeGeometry(.5,1,4,1,true),new T.MeshBasicMaterial({color:0x4df3ff,transparent:true,opacity:.16,depthWrite:false,side:2}));S.add(FX);
const BX=l=>(l+74.6)*13.9+32,BY=l=>(5.9-l)*13.9+62;
const brasil=(g,fill)=>{g.beginPath();GEO.br.forEach(p=>{p.forEach(([a,b],i)=>g[i?'lineTo':'moveTo'](BX(a),BY(b)));g.closePath()});if(fill){g.fillStyle=fill;g.fill()}};
const esc=(g,s,x,y,f,c='#fff',sw=10,al='center')=>{g.font=f;g.textAlign=al;g.lineJoin='round';g.strokeStyle='#06122e';g.lineWidth=sw;g.strokeText(s,x,y);g.fillStyle=c;g.fillText(s,x,y)};
const sol2=(g,x,y,r,k,anel)=>{for(let i=0;i<2;i++){const q=g.createRadialGradient(x,y,r*.6,x,y,r*1.75);q.addColorStop(0,'rgba(255,190,40,.55)');q.addColorStop(1,'rgba(255,170,20,0)');g.fillStyle=q;g.beginPath();g.arc(x,y,r*1.75,0,7);g.fill()}g.fillStyle='#ffcf2e';g.beginPath();g.arc(x,y,r,0,7);g.fill();if(k!==null){g.fillStyle='#0b1b46';g.beginPath();g.arc(x+k[0]*r,y+k[1]*r,r*(anel||.97),0,7);g.fill()}};
const globo=(g,a,du)=>{const cx=330,cy_=352,R_=268,l0=-14,p0=12,q=Math.PI/180;g.fillStyle='#1d6fd0';g.beginPath();g.arc(cx,cy_,R_,0,7);g.fill();g.save();g.clip();
 const pr=([lo,la])=>{const l=(lo-l0)*q,p=la*q,s0=Math.sin(p0*q),c0=Math.cos(p0*q),c=s0*Math.sin(p)+c0*Math.cos(p)*Math.cos(l);let x=Math.cos(p)*Math.sin(l),y=c0*Math.sin(p)-s0*Math.cos(p)*Math.cos(l);if(c<0){const h=Math.hypot(x,y)||1;x/=h;y/=h}return[cx+x*R_,cy_-y*R_,c]};
 const pol=(ps,c)=>{g.fillStyle=c;ps.forEach(p=>{const u=p.map(pr);if(u.every(v=>v[2]<0))return;g.beginPath();u.forEach((v,i)=>g[i?'lineTo':'moveTo'](v[0],v[1]));g.fill()})};pol(GEO.la,'#8cc86a');pol(GEO.br,'#ffd23d');
 const PA=[[-30,35],[-20,36.5],[-10,36.6],[-5,36],[3,35.5],[10,34.3],[18,31.5],[25,29],[32,26],[38,22.5],[44,17.5],[50,11]],k=ss(.35,du-.6,a)*(PA.length-1);g.strokeStyle='rgba(20,10,50,.55)';g.lineWidth=20;g.lineCap='round';g.beginPath();let e=pr(PA[0]);g.moveTo(e[0],e[1]);for(let i=1;i<PA.length;i++){const f=cl(k-i+1);if(f<=0)break;const A=pr(PA[i-1]),B=pr(PA[i]);e=[mix(A[0],B[0],f),mix(A[1],B[1],f)];g.lineTo(e[0],e[1])}g.stroke();const s=g.createRadialGradient(e[0],e[1],6,e[0],e[1],96);s.addColorStop(0,'rgba(10,5,35,.95)');s.addColorStop(.25,'rgba(10,5,35,.6)');s.addColorStop(1,'rgba(10,5,35,0)');g.fillStyle=s;g.beginPath();g.arc(e[0],e[1],96,0,7);g.fill();
 const sh=g.createRadialGradient(cx-90,cy_-100,60,cx,cy_,R_);sh.addColorStop(0,'rgba(255,255,255,.16)');sh.addColorStop(.6,'rgba(0,0,0,0)');sh.addColorStop(1,'rgba(0,10,50,.5)');g.fillStyle=sh;g.fillRect(0,0,TW,TH);g.restore();
 const b=pr([-52,-11]);if(a>.9){esc(g,'BRASIL',b[0]+18,b[1]+128,'900 50px Poppins','#ffd23d',12);g.strokeStyle='#ff2d4d';g.lineWidth=20;g.lineCap='round';const z=46*pop(a-.95);g.beginPath();g.moveTo(b[0]-z,b[1]-z);g.lineTo(b[0]+z,b[1]+z);g.moveTo(b[0]+z,b[1]-z);g.lineTo(b[0]-z,b[1]+z);g.stroke()}
 esc(g,'SOMBRA',Math.min(500,e[0]-30),e[1]-62,'900 46px Poppins','#fff',12)};
const tela=(k,a,du,t)=>{const g=tg;g.clearRect(0,0,TW,TH);g.save();g.beginPath();g.roundRect(10,10,TW-20,TH-20,60);g.clip();const q=g.createLinearGradient(0,0,0,TH);const dia=k=='morde';q.addColorStop(0,dia?'#1f6fd8':'#0b1e56');q.addColorStop(1,dia?'#8fd4ff':'#1f4a9a');g.fillStyle=q;g.fillRect(0,0,TW,TH);
 if(k=='morde'){const v=ss(.5,du-.9,a);sol2(g,330,350,190,[mix(1.95,.42,v),mix(1.2,.34,v)])}
 if(k=='dabr'||k=='mapa'){brasil(g,'#5ad06a');if(k=='mapa'){g.save();brasil(g);g.clip();const fr=mix(-36,8,ss(.15,1.35,a));GEO.ob.forEach((r,j)=>{const la=6-j,w=ss(la-3,la+3,fr);r.forEach((v,i)=>{if(v<=0||w<=0)return;g.fillStyle=`rgba(14,6,48,${(.22+.72*v)*w})`;g.fillRect(BX(-75+i)-7.2,BY(la)-7.2,14.4,14.4)})});g.restore()}brasil(g);g.strokeStyle='#fff';g.lineWidth=5;g.stroke();
  if(k=='mapa'&&a>1.35){const z=pop(a-1.35),x=BX(-53.4),y=BY(-33.4);g.lineWidth=13;g.strokeStyle='#ffb01a';g.beginPath();g.arc(x,y,27*z,0,7);g.stroke();esc(g,'ANEL',x+112,y+18,'900 58px Poppins','#ffd23d',13)}if(k=='mapa'&&a>.9){esc(g,'AQUI NÃO',20+12,BY(-15.6),'900 42px Poppins','#b8ffc0',11,'left');g.strokeStyle='#b8ffc0';g.lineWidth=6;g.beginPath();g.moveTo(BX(-71.6),BY(-13.4));g.lineTo(BX(-70.6),BY(-7.8));g.stroke()}}
 if(k=='grao'){const v=ss(0,du*.95,a);for(let i=0;i<40;i++){g.fillStyle='#fff';g.globalAlpha=.3+.6*h2(i,2);g.fillRect(h2(i,1)*TW,h2(i,3)*520,4,4)}g.globalAlpha=1;const x=mix(210,350,v),y=mix(180,330,v);for(let i=26;i>0;i--){const u=i/26;g.globalAlpha=.16;g.fillStyle=u<.35?'#fff3b0':u<.7?'#ffb030':'#ff5a20';g.beginPath();g.arc(x-u*210,y-u*225,mix(70,10,u)+5*Math.sin(t*30+i),0,7);g.fill()}g.globalAlpha=1;const r=mix(44,26,v);g.fillStyle='#8a6a58';g.beginPath();for(let i=0;i<9;i++){const an=i*.698+t*3,rr_=r*(.82+.3*h2(i,5));g[i?'lineTo':'moveTo'](x+Math.cos(an)*rr_,y+Math.sin(an)*rr_)}g.fill();g.fillStyle='#e8c89a';g.beginPath();g.ellipse(330,790,420,140,0,0,7);g.fill();g.fillStyle='#3aa85a';g.beginPath();g.ellipse(330,800,420,130,0,0,7);g.fill();esc(g,'GRÃOZINHO',330,520,'900 62px Poppins','#ffd23d',14);esc(g,'AMPLIADO',330,580,'800 42px Poppins','#fff',12)}
 if(k=='nada')globo(g,a,du);
 if(k=='anel'){brasil(g,'#5ad06a');g.strokeStyle='#fff';g.lineWidth=5;g.stroke();const x=BX(-60),y=BY(-3.1);if(a>1.0){const z=pop(a-1.0);g.fillStyle='rgba(10,10,50,.55)';g.beginPath();g.arc(x,y,120*z,0,7);g.fill();sol2(g,x,y,86*z,[0,0],.86)}esc(g,'MANAUS',x+30,y+178,'900 56px Poppins','#ffd23d',13)}
 g.restore();g.lineWidth=14;g.strokeStyle='#4df3ff';g.beginPath();g.roundRect(10,10,TW-20,TH-20,60);g.stroke();tt.needsUpdate=true};
/* ---------- tempo ---------- */
const st=L.map((l,i)=>i?l.t-.12:0);st.push(D.frames/D.fps);window.st=st;const at=k=>st[L.findIndex(l=>l.k==k)],LD_=k=>L.find(l=>l.k==k).d;
const TQ=at('cai')+.95,T2=1.62,FF=at('fim')+LD_('fim')-1.28;
const DEF={
sol:{s:'rua',c:[.0,1.42,8.0,-.0,1.24,0],d:[.0,1.42,7.9,-.0,1.24,0]},
cai:{s:'rua',c:[.0,1.5,8.0,.0,1.26,0],d:[.0,1.5,7.7,.0,1.22,0],N:[-.1,2.28,.2,.7]},
enf:{s:'rua',c:[.0,1.7,7.6,.0,1.12,0],d:[.0,1.7,7.1,.0,1.08,0]},
morde:{s:'rua',c:[.0,1.5,7.6,.0,1.36,0],d:[.0,1.5,7.2,.0,1.36,0],p:1},
perg:{s:'rua',c:[.0,1.3,7.7,.0,1.3,0],d:[.0,1.3,7.3,.0,1.3,0]},
madr:{s:'rua',c:[.0,1.4,7.5,.0,1.34,0],d:[.0,1.4,7.2,.0,1.34,0],N:[-.62,1.72,.3,1.05]},
dabr:{s:'rua',c:[.04,1.5,7.5,.0,1.36,0],d:[.04,1.5,7.3,.0,1.36,0],p:1},
mapa:{s:'rua',c:[.0,1.5,7.3,-.02,1.36,0],d:[-.06,1.5,6.9,-.08,1.38,0],p:1},
ocul:{s:'rua',c:[.16,1.55,6.9,.18,1.4,0],d:[.24,1.55,6.3,.26,1.46,0]},
nunca:{s:'rua',c:[.0,1.5,7.6,.0,1.36,0],d:[.0,1.5,7.3,.0,1.36,0],N:[-.82,2.3,.3,.62]},
lua:{s:'rua',h:'fim',c:[-.0,1.3,7.8,-.0,1.5,0],d:[-.0,1.3,7.5,-.0,1.5,0],N:[-.84,1.02,.5,.62]},
nasce:{s:'rua',h:'fim',c:[.06,1.2,7.4,.0,1.5,0],d:[.06,1.2,7.0,.0,1.52,0]},
chuva:{s:'cam',h:'mad',c:[.0,1.1,7.9,.0,1.68,0],d:[.0,1.1,7.6,.0,1.7,0],N:[-.84,1.25,.4,.62]},
risco:{s:'cam',h:'mad',c:[.05,1.3,7.3,.0,1.4,0],d:[.05,1.3,7.1,.0,1.4,0]},
grao:{s:'cam',h:'mad',c:[.0,1.45,7.5,.0,1.36,0],d:[.0,1.45,7.2,.0,1.36,0],p:1},
venus:{s:'rua',h:'noi',c:[.0,1.2,7.8,.0,1.56,0],d:[.0,1.2,7.3,-.02,1.6,0],N:[-.84,1.02,.5,.62]},
cade:{s:'rua',c:[.0,1.5,7.6,.0,1.22,0],d:[.0,1.5,7.3,.0,1.18,0]},
nada:{s:'rua',c:[.0,1.5,7.8,.0,1.4,0],d:[.0,1.5,7.5,.0,1.4,0],p:1},
fecha:{s:'rua',c:[.0,1.5,7.5,.0,1.2,0],d:[.0,1.5,7.2,.0,1.16,0]},
anel:{s:'rua',c:[.0,1.5,7.6,.0,1.36,0],d:[.0,1.5,7.2,.0,1.36,0],p:1},
fim:{s:'rua',c:[.0,1.5,7.7,.0,1.3,0],d:[.0,1.5,7.2,.0,1.3,0],N:[-.62,1.75,.1,.85]}};
const SH=L.map(l=>({k:l.k,...DEF[l.k]}));
const mP=(A,B,k)=>A.map((q,j)=>Array.isArray(q)?q.map((v,m)=>mix(v,B[j][m],k)):(k>.6?B[j]:q));
const TSn=.45;
function cen(k,a,t,du){let p=P.hips,lk=[0,.05],x=E_.flat;const on=(u,v)=>ss(u,v,a),w=Math.sin(t*12)*.04,wv=(q,j,dx,dy)=>q.map((v,m)=>m==j?[v[0]+dx,v[1]+dy,v[2]]:v);
 if(k=='sol'){p=mP(wv(wv(P.cabeca,1,w*.5,w*.5),3,-w*.5,w*.5),P.aponta,on(T2-.1,T2+.25));lk=[-.7,mix(-.1,-.15,on(1.5,1.8))];x=E_.shock}
 if(k=='cai'){const h=ss(TQ,TQ+.25,t);p=mP(P.aponta,wv(wv(P.susto,1,w,w),3,-w,w),h);lk=[mix(-.35,-.75,on(.5,.9)),mix(.5,mix(-.1,-.75,ss(TQ,TQ+.6,t)),on(.5,.9))];x=E_.shock}
 if(k=='enf'){p=mP(P.susto,P.shrug,on(.35,.7));const h=on(.8,1.05);lk=[mix(-.75,0,h),mix(-.75,.05,h)];x=a<.8?E_.worry:E_.flat}
 if(k=='morde'){p=mP(P.shrug,P.hips,on(.1,.5));p=mP(p,P.maoR,on(2.7,3.05));lk=[-.65,mix(.05,-.02,on(1,2))];x=a<2.7?E_.flat:E_.shock}
 if(k=='perg'){const h=on(.75,1.05),f=on(du-1.25,du-.95);p=mP(mP(P.maoR,P.vocev,h),P.festa,f);lk=[mix(-.55,0,h),mix(-.8,.05,h)];x=a<.75?E_.shock:f>.5?E_.smug:E_.happy}
 if(k=='madr'){p=mP(P.festa,P.hips,on(.05,.4));lk=[-.65,.15];x=E_.flat}
 if(k=='dabr'){p=mP(P.hips,P.cadaS,on(.15,.5));lk=[mix(0,-.55,on(.9,1.15)),.05];x=E_.worry}
 if(k=='mapa'){p=mP(P.cadaS,P.hips,on(.1,.5));lk=[-.65,mix(.05,-.2,on(1.1,1.6))];x=a<1.4?E_.flat:E_.happy}
 if(k=='ocul'){p=mP(mP(P.hips,P.oculos,on(.05,.35)),P.hips,on(1.3,1.65));lk=[0,.05];x=E_.smug}
 if(k=='nunca'){p=mP(P.hips,P.shrug,on(.25,.55));p=mP(p,P.hips,on(1.6,2.0));lk=[mix(-.55,-.6,on(1,1.4)),mix(.35,.0,on(1,1.4))];x=a<1.5?E_.shock:E_.flat}
 if(k=='lua'){p=P.hips;lk=[mix(-.55,-.5,on(1,1.5)),mix(-.2,.55,on(1,1.5))];x=a<1.6?E_.flat:E_.happy}
 if(k=='nasce'){p=mP(P.hips,P.sobeE,on(.05,.4));const h=on(1.0,1.25);lk=[mix(-.5,0,h),mix(.6,.05,h)];x=E_.happy}
 if(k=='chuva'){p=mP(P.sobeE,P.hips,on(.1,.5));lk=[-.35,mix(.4,.8,on(.8,1.3))];x=a<1.5?E_.flat:E_.happy}
 if(k=='risco'){p=mP(P.hips,wv(wv(P.cabeca,1,w,w),3,-w,w),on(.02,.25));lk=[mix(-.3,0,on(.3,.6)),mix(.7,.05,on(.3,.6))];x=E_.shock}
 if(k=='grao'){p=mP(P.cabeca,P.hips,on(.3,.7));lk=[-.65,.05];x=a<.8?E_.worry:E_.happy}
 if(k=='venus'){p=mP(P.hips,P.sobeE,on(2.6,3.0));lk=[-.4,mix(.1,.75,on(.9,1.4))];x=a<2.4?E_.flat:E_.happy}
 if(k=='cade'){p=mP(P.sobeE,P.hips,on(0,.3));const h=on(1.3,1.6)*(1-on(2.0,2.3));p=mP(p,P.segura,h);p=mP(p,P.festa,on(2.05,2.35));lk=[mix(0,-.6,on(1.2,1.5))*(1-on(2.0,2.3)),mix(.05,-.5,on(1.2,1.5))*(1-on(2.0,2.3))];x=E_.happy}
 if(k=='nada'){p=mP(P.festa,P.coxa,on(.3,.8));lk=[-.6,.35];x=a<.9?E_.flat:E_.worry}
 if(k=='fecha'){p=mP(P.coxa,wv(wv(P.susto,1,w,w),3,-w,w),on(TSn-.05,TSn+.15));lk=[mix(0,-.6,on(TSn,TSn+.15)),mix(.05,-.5,on(TSn,TSn+.15))];x=a<TSn?E_.worry:E_.shock}
 if(k=='anel'){p=mP(P.susto,P.hips,on(.2,.6));p=mP(p,P.fesR,on(3.2,3.5));lk=[-.62,.05];x=a<1.6?E_.flat:E_.happy}
 if(k=='fim'){const h=ss(FF-.1,FF+.15,t);p=mP(mP(P.fesR,P.hips,on(.1,.4)),P.vocev,h);lk=[0,.05];x=t<FF?E_.happy:E_.smug}
 return{p,lk,x}}
function op2(k,sel){if(k<=0)return;o.save();o.translate(W/2,300);o.scale(k,k);[['MADRUGADA',-1,'#3a4ae0'],['FOTO',1,'#e0304e']].forEach(([s,d,c],i)=>{const on=sel==i;o.save();o.translate(d*242,0);o.scale(on?1.04:sel<0?1:.88,on?1.04:sel<0?1:.88);o.globalAlpha=sel<0||on?1:.6;o.fillStyle=c;o.strokeStyle='#fff';o.lineWidth=on?12:7;o.beginPath();o.roundRect(-196,-62,392,124,36);o.fill();o.stroke();o.fillStyle='#fff';o.textAlign='center';o.font=`900 ${d<0?50:62}px Poppins`;o.fillText(s,0,d<0?18:22);o.restore()});txt('ou',0,16,'900 48px Poppins','#ffd23d',14);o.restore()}
const pil2=(a_,b_,k,bg,fs=66)=>{if(k<=0)return;pill(a_,178,k,bg,fs);if(b_)txt(b_,W/2,178+fs*.85+58,'900 44px Poppins','#fff',14)};
window.draw=(f,cover)=>{const t=f/D.fps;let i=0;while(i<SH.length-1&&t>=st[i+1])i++;const s=SH[i],a=t-st[i],du=st[i+1]-st[i];
 const u=cl(a/du),k=s.k,env=(D.env[f]||0)*.6+(D.env[f+1]||0)*.4,e=u*(1.6-.6*u),hz=s.h||'dia',dia=hz=='dia';
 for(const n in sets)sets[n].visible=n==s.s;const wz=L[i].w!='n',on=t>=L[i].t-.03&&t<L[i].t+L[i].d,talkZ=wz&&on,talkN=!wz&&on;
 for(const q of[...FL_,...FM,duck,EA,AT,PT,IS,LAN,DS,CD,OF,OFs,OE,TE,FX,LN_,CFo,...FGs])q.visible=false;FOG.intensity=0;scf.visible=false;HG.visible=false;lamp.intensity=0;fi=0;fg=0;
 Z.visible=true;N.visible=!!(s.N||s.p)&&!cover;Z.scale.setScalar(1);Z.position.set(ZX,0,0);Z.rotation.set(0,0,.02*Math.sin(t*1.3));N.rotation.set(0,0,0);
 const n_=s.N||[-.84,2.36,.25,.55];N.position.set(n_[0],n_[1],n_[2]);N.scale.setScalar(n_[3]*(i&&(SH[i-1].N||SH[i-1].p)&&SH[i-1].s==s.s?1:Math.max(.02,pop(a+.05))));
 const C=cen(k,a,t,du);let p=C.p,lk=C.lk,x=C.x,shk=0;const en=ss(0,.22,a);if(i&&en<1){const B=cen(SH[i-1].k,st[i]-st[i-1],st[i],st[i]-st[i-1]);p=mP(B.p,p,en);lk=lk.map((v,j)=>mix(B.lk[j],v,en))}
 if(cover){p=P.cabeca;lk=[-.6,0];x=E_.shock}
 if(t>TQ+.6&&t<TQ+.85)shk=.02;if(k=='fecha'&&a>TSn+.08&&a<TSn+.25)shk=.014;
 const cp=s.c.map((v,j)=>mix(v,s.d[j],e)),po=V(cp[0],cp[1],cp[2]),lo=V(cp[3],cp[4],cp[5]);if(k=='sol'){const z=ss(T2,T2+.35,a);po.lerp(V(-.1,1.45,6.9),z);lo.lerp(V(-.08,1.3,0),z)}if(cover){po.set(0,1.42,8);lo.set(0,1.5,0)}else if(i)po.lerp(lo,.05*Math.exp(-a*7));
 if(k=='risco'){const d=ss(.1,.25,a)*(1-ss(.8,1.1,a));Z.scale.set(1+.1*d,1-.22*d,1)}if(k=='fecha'){const b=a-TSn;if(b>0&&b<.35)Z.position.y=.22*Math.sin(b/.35*3.14)}
 {arms(p,t,shk>.015);const b_=Math.sin(t*2.6)*.014;body.scale.set(1-b_*.5,1+b_,1);HD.position.y=1.72+b_*1.5+(talkZ?env*.03:0);
  HD.rotation.set(-lk[1]*.3+(talkZ?Math.sin(t*6)*.025:0),lk[0]*.42+Math.sin(t*1.1)*.03,Math.sin(t*1.7)*.03);
  LG.forEach(l=>{l.b.position.set(l.s*.21,.09,.07);link(l.a,V(l.s*.18,.56,0),V(l.s*.21,.15,.04),.145)});
  const bl=(t*.37+.13)%1<.045||(t*.61+.4)%1<.03?.1:1;eyes.forEach(([g,q])=>{g.scale.y=x.e*(a<.25?1:bl);g.scale.x=mix(1,x.e,.5);q.position.set(lk[0]*.045,cl(lk[1],-1,1)*.045,0)});brows.forEach((q,j)=>{const m=j?1:-1;q.position.y=.215+x.b+(talkZ?env*.012:0);q.rotation.z=Math.PI/2+m*x.r});
  mouth(x.w*(talkZ?1-env*.18:1),x.s,talkZ?.012+env*.12:x==E_.shock?.07:x==E_.happy?.05:0);cheek.forEach(q=>q.visible=false)}
 Z.updateMatrixWorld(true);
 cam.up.set(0,1,0);po.x+=Math.sin(t*61)*shk+Math.sin(t*.9)*.02;po.y+=Math.cos(t*53)*shk+Math.sin(t*.7)*.015;cam.position.copy(po);cam.lookAt(lo);cam.updateMatrixWorld();sky.position.copy(cam.position);
 if(s.s=='rua'){painel(cover?1.0:t,TQ);confete(t,TQ+.55);if(t<at('perg')){duck.visible=true;duck.position.set(-1.82,1.44,-4.12);duck.scale.setScalar(.95);duck.rotation.set(0,-.3,.05*Math.sin(t*3))}}
 /* tela da Nina */
 if(s.p&&!cover){const al=k=='nada',Y=al?1.66:1.4,pk=i&&SH[i-1].p?1:Math.max(.01,pop(a+.02));TE.visible=true;TE.position.set(-.6,Y,.02);TE.scale.setScalar(pk*(al?.94:1));tela(k,a,du,t);if(al)N.position.set(-.84,2.58,.25);FX.visible=true;const A=N.position.clone().add(V(0,-.14,0)),B=V(-.6,Y+.5,.0);FX.position.copy(A).lerp(B,.5);FX.scale.set(.5,A.distanceTo(B),.1);FX.quaternion.setFromUnitVectors(UP,A.clone().sub(B).normalize())}
 if(k=='perg'){const v=cl(a/.42),b=Math.max(0,a-.42),rg=a>.42&&a<du-1.2;DS.visible=true;DS.position.set(mix(.02,-.62,v),mix(.95,.37,v*v)+.3*v*(1-v)+.14*Math.abs(Math.sin(b*9))*Math.exp(-b*3),mix(.5,.3,v));DS.rotation.set(0,.25,(1-v)*3+(rg?.13*Math.sin(t*55):0));DS.userData.m.position.x=rg?.07*Math.sin(t*70):0;if(rg)for(let j=0;j<6;j++){const s_=j<3?-1:1,an=.5+.35*(j%3),r=.5+.08*Math.sin(t*26+j);for(let q=0;q<5;q++)pt(-.62+s_*Math.cos(an)*(r+q*.035),.52+Math.sin(an)*(r+q*.035),.35,.016,0xffd23d)}}
 if(k=='ocul'){const v=ss(.15,.5,a);OF.visible=true;OF.position.set(0,mix(.75,.035,v),.5);OF.scale.setScalar(1)}
 if(k=='nunca'){const v=ss(.05,.45,a),w=pop(a-1.55),q=1-ss(1.35,1.6,a);if(q>0){OFs.visible=true;OFs.position.set(mix(ZX,-.56,v),mix(1.75,1.5,v)+.25*Math.sin(v*3.14),.6);OFs.scale.setScalar(mix(1,1.35,v)*q);OFs.rotation.set(0,.15*Math.sin(t*2),mix(0,-.12,v))}if(w>0){OE.visible=true;OE.position.set(-.56,1.48+.03*Math.sin(t*2.4),.5);OE.scale.setScalar(1.28*w);OE.rotation.set(.08,.2*Math.sin(t*1.6),.06*Math.sin(t*2))}}
 if(k=='lua'||k=='nasce'){const q=k=='lua'?.62*ss(-.3,du,a):mix(.62,1,ss(0,du,a));LN_.visible=true;LN_.position.set(-2.5,mix(.9,7.3,q),-36);LN_.scale.setScalar(2.15);LN_.rotation.set(0,-1.5,.2);flash(-2.5,LN_.position.y,-36.5,12,0xfff0c8,.45)}
 if(k=='chuva'||k=='risco'||k=='grao'){const b=t-at('chuva');for(let j=0;j<11;j++){const v=(b*.62-j*.28+.35);met_([-3.4,-1.2,-2.6,.2,-3.8,-.6][j%6],[7.6,8.4,6.4,8.8,7.0,7.2][j%6]-.3*h2(j,2),-13,2.3+h2(j,1),-2.0,1.5,v*1.1,.035)}}
 if(k=='risco'){const v=a/.55;met_(-1.9,3.1,.2,2.9,-1.1,1.3,v,.045,0xffe08a)}
 if(k=='venus'){const q=ss(0,du*.8,a),X=-1.5,Y=5.6;const mx=X+mix(1.9,.62,q),my=Y+mix(-.7,-.16,q);flash(X,Y,-16,2.3,0xfff8e0,1);flash(X,Y,-16,.9,0xffffff,1);pt(X,Y,-16,.14,0xffffff);flash(mx,my,-16,1.0,0xff7a40,.85);pt(mx,my,-16,.075,0xffa070)}
 if(k=='cade'||k=='nada'||k=='fecha'||k=='anel'||k=='fim'){const q=k=='cade'?ss(1.35,1.75,a):k=='nada'?1:k=='fecha'?1-ss(TSn,TSn+.1,a):0;if(k!='cade'||a>.5){const b=k=='fecha'?a-TSn:9,h=b>0&&b<.9?.2*Math.abs(Math.sin(b*8))*Math.exp(-b*3):0,pa=k=='anel'||k=='fim';CD.visible=!pa;cadeira(q);CD.position.set(-.62,(k=='cade'?.5*(1-ss(.5,.9,a)):0)+h,.25);CD.rotation.set(0,.75,k=='fecha'&&b>0?.1*Math.sin(b*22)*Math.exp(-b*4):0);CD.scale.setScalar(k=='nada'?.72:.98)}}
 for(let j=fi;j<NW;j++)sety(FW,j,0,-50,0,0,0,0);FW.instanceMatrix.needsUpdate=true;FW.instanceColor.needsUpdate=true;
 /* luz e ceu */
 const SK={dia:[0x1f86d8,0x8fdcff,0,0],fim:[0x2a2a7a,0xff9a70,.5,0],noi:[0x0c1448,0x5a4a9a,.75,.2],mad:[0x060a2c,0x22387a,1,.4]}[hz],LZ={dia:[0xfff0d0,2.35,0xe8f4ff,0xc89868,.8],fim:[0xffb890,1.7,0xc8b8ff,0x8a6a80,1.0],noi:[0xa8b8ff,1.5,0xa8b0ff,0x6a5a80,.95],mad:[0xb8ccff,1.9,0x98b0f0,0x4a6a60,.95]}[hz];
 winM.emissiveIntensity=dia?0:1.1;U.a.value.set(cc(SK[0],SK[0],0));U.b.value.set(cc(SK[1],SK[1],0));U.s.value=SK[2];U.n.value=SK[3];U.t.value=t;U.be.value=0;
 key.color.set(LZ[0]);key.intensity=LZ[1];key.position.set(2.2,5.6,6.2);key.target.position.set(0,1,0);hemi.color.set(LZ[2]);hemi.groundColor.set(LZ[3]);hemi.intensity=LZ[4];S.environmentIntensity=dia?.28:.3;S.fog=null;rim.color.set(dia?0xfff0d0:0xa8c0ff);rim.intensity=1.1;nl.distance=3;
 if(N.visible){nl.intensity=.4;N.position.y+=Math.sin(t*2.3)*.03;N.lookAt(mix(N.position.x,cam.position.x,.8),cam.position.y,cam.position.z);N.rotateZ(Math.sin(t*1.9)*.07);nb.forEach((q,j)=>{const v=talkN?.02+env*.075*(.5+.5*Math.sin(t*31+j*1.7)):.012;q.scale.set(.02,v,.012)});const q=(t*.43)%1<.04?.15:1;ne.forEach(m=>m.scale.y=.045*q)}else nl.intensity=0;nl.position.set(0,0,.5);
 R.render(S,cam);o.drawImage(R.domElement,0,0,W,H);
 const vg=o.createRadialGradient(W/2,H*.45,H*.3,W/2,H*.5,H*.72);vg.addColorStop(0,'rgba(5,3,25,0)');vg.addColorStop(1,'rgba(5,3,25,.16)');o.fillStyle=vg;o.fillRect(0,0,W,H);
 if(cover){txt(cover[0],W/2,265,`900 ${cover[2]||140}px Poppins`,'#fff',30);txt(cover[1],W/2,440,`900 ${cover[3]||150}px Poppins`,'#ffd23d',32);return}
 if(t<3.4)qbox(t,t<.3?mix(.92,1,ss(0,.3,t)):1-ss(3.2,3.4,t)*.999);
 if(k=='morde')pil2('06/02, SÁBADO','ECLIPSE DO SOL',pop(a-1.5),'#e0304e');
 if(k=='perg'){const h=a>du-1.25;if(a>.9){txt('CÉU BONITO:',W/2,200,'900 58px Poppins','#fff',16);op2(pop(a-.9),h?1:-1)}}
 if(k=='madr'){txt('CÉU BONITO:',W/2,200,'900 58px Poppins','#fff',16);op2(1,0)}
 if(k=='mapa')pil2('AUGE: DAS 12h45 ÀS 14h20','HORA DE BRASÍLIA',pop(a-.5),'#e0304e',54);
 if(k=='nunca'){if(a>.5&&a<1.5){const z=pop(a-.5);pv.set(-.56,1.48,.6).project(cam);o.save();o.translate((pv.x+1)*W/2,(1-pv.y)*H/2);o.scale(z,z);for(const[c,w_]of[['#fff',58],['#ff2d4d',38]]){o.strokeStyle=c;o.lineWidth=w_;o.lineCap='round';o.beginPath();o.moveTo(-150,-130);o.lineTo(150,130);o.moveTo(150,-130);o.lineTo(-150,130);o.stroke()}o.restore()}if(a>1.5){pil2('SÓ COM ÓCULOS DE ECLIPSE','ISO 12312-2',pop(a-1.5),'#1f9a5a',52)}}
 if(k=='lua'||k=='nasce')pil2('22/01, AO ANOITECER',k=='lua'&&a>1.9||k=='nasce'?'OLHE PARA O LESTE':'',k=='nasce'?1:pop(a-.5),'#5a4ad0');
 if(k=='chuva')pil2('06/05, DAS 3h ÀS 5h','SP, RIO E BRASÍLIA',pop(a-.15),'#2a6ae0');
 if(k=='venus'){pil2('24/11, AO ESCURECER',a>1.9?'OLHE PARA O OESTE':'',pop(a-.3),'#8a3ad0');if(a>3.0){lab('VÊNUS',-1.5,5.6,-16,pop(a-3.0),'#fff6c8',-58);lab('MARTE',-.88,5.44,-16,pop(a-3.3),'#ffb090',78)}}
 if(k=='nada')pil2('02/08: NÃO DÁ PRA VER DAQUI','',pop(a-.9),'#e0304e',50);
 if(k=='anel')pil2('26/01/2028','ECLIPSE EM ANEL',pop(a-1.0),'#e0701a',72);
 if(k=='fim'){const f0=FF-st[i];if(a>.3&&a<f0-.06)pill('SEGUE O ZÉ',250,pop(a-.35)*(1+.03*Math.sin(t*7)),'#ff3d5a',78);if(a>=f0)op2(pop(a-f0),1)}
 captions(i,t)};
window.shots=st;draw(0);window.ready=true}
