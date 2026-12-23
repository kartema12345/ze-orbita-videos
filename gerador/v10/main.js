import * as T from 'three';
import {RoomEnvironment} from '/node_modules/three/examples/jsm/environments/RoomEnvironment.js';
const D=await (await fetch('t.json')).json(),L=D.lines;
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
function mouth(w,sm,op){const c=-.235+(sm<0?-.02:0);const top=u=>c+sm*u*u,bot=u=>top(u)-(.016+op)*Math.pow(1-u*u*.98,.55);setS(mo,u=>[w*u,top(u),bot(u)],.006);const th=sm<0?0:Math.min(.036,op*.4);setS(te,u=>{const v=u*.93,h=Math.min(th,(top(v)-bot(v))*.62);return[w*v,top(v)-.001,top(v)-.001-h]},.011);setS(to,u=>{const x=u*.55,b=bot(x)+.006,h=Math.max(0,op*.36)*Math.sqrt(1-u*u);return[w*x,b+h,b]},.010)}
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
function captions(i,t){const g=caps[i];let c=g.find((c,j)=>t<(j<g.length-1?g[j+1][0].a:st[i+1])&&t>=c[0].a-.12);if(!c)return;const fs=82;o.font=`900 ${fs}px Poppins`;const ls=[[]];let w=0;c.forEach(q=>{const m=o.measureText(q.x+' ').width;if(w+m>900&&ls.at(-1).length){ls.push([]);w=0}ls.at(-1).push([q,m]);w+=m});const k=pop(t-c[0].a+.12);o.save();o.translate(W/2,1470);o.scale(k,k);ls.forEach((l,j)=>{let x=-(l.reduce((s,q)=>s+q[1],0)-o.measureText(' ').width)/2;l.forEach(([q,m])=>{txt(q.x,x,j*98,`900 ${fs}px Poppins`,t>=q.a-.03&&t<q.b+.03?(L[i].w=='z'?'#ffd23d':'#5cf2ff'):'#fff',18,'left');x+=m})});o.restore()}
const pv=new T.Vector3();function lab(s,x,y,z,k,c='#fff',dy=-46){if(k<=0)return;pv.set(x,y,z).project(cam);o.save();o.translate((pv.x+1)*W/2,(1-pv.y)*H/2+dy);o.scale(k,k);txt(s,0,0,'800 44px Poppins',c,12);o.restore()}
function qbox(a,k){o.save();o.translate(W/2,262);o.scale(k,k);o.shadowColor='rgba(5,3,25,.45)';o.shadowBlur=30;o.shadowOffsetY=10;o.fillStyle='#fff';o.beginPath();o.roundRect(-450,-118,900,300,48);o.fill();o.shadowColor='transparent';o.fillStyle='#ff3d5a';o.beginPath();o.roundRect(-255,-165,510,88,44);o.fill();o.textAlign='center';o.fillStyle='#fff';o.font='800 46px Poppins';o.fillText('PERGUNTA DO DIA',0,-104);o.fillStyle='#1c1440';o.font='900 80px Poppins';o.fillText('Como chove em',0,36);o.fillText('cada planeta?',0,134);o.restore()}
const canv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;return t};
const inst=(g,m,l,p)=>{const q=new T.InstancedMesh(g,m,l.length),d=new T.Object3D();l.forEach((e,i)=>{d.position.set(e[0],e[1],e[2]);d.scale.set(e[3],e[4]??e[3],e[5]??e[3]);d.rotation.set(e[6]||0,e[7]||0,e[8]||0);d.updateMatrix();q.setMatrixAt(i,d.matrix);if(e[9]!==undefined)q.setColorAt(i,new T.Color(e[9]))});q.castShadow=q.receiveShadow=true;q.frustumCulled=false;p.add(q);return q};
/* V10: como chove em cada planeta */
Object.assign(P,{guarda:[[-.6,.8,.1],[-.72,.62,.3],[.6,.86,.25],[.42,1.2,.5],0,0],guardaP:[[-.72,1.1,.1],[-.95,1.6,.22],[.6,.86,.25],[.42,1.2,.5],0,0],duas:[[-.4,.86,.36],[.26,1.02,.58],[.6,.9,.25],[.42,1.32,.5],0,0],cone:[[-.68,.82,.2],[-.66,.95,.56],[.62,.86,.1],[.72,.62,.3],0,0],balde:[[-.6,.84,.2],[-.44,.8,.62],[.6,.84,.2],[.44,.8,.62],0,0],cima:[[-.56,1.4,.15],[-.42,2.35,.35],[.56,1.4,.15],[.42,2.35,.35],0,0],nada:[[-.62,1.3,.12],[-.45,1.9,.25],[.62,.86,.12],[.8,.5,.25],0,0]});
const redM=M(0xf0324a,.4),whi=M(0xf6f7ff,.4),dk=M(0x2b2f42,.5),wood=M(0xa8683a,.8);
const puff=(p,n,cols)=>[...Array(n)].map((_,i)=>{const g=new T.Group();p.add(g);g.userData.m=M(cols[i%cols.length],1);for(let k=0;k<5;k++){const s=.35+.5*h2(i,k+20);el(g.userData.m,(k-2)*.5,(h2(i,k+30)-.5)*.3,(h2(i,k+40)-.5)*.5,s*1.1,s*.72,s*.8,g).castShadow=false}return g});
const mts=(p,cols,n,seed,hh=5,sn)=>{for(let i=0;i<n;i++){const g=new T.ConeGeometry(3+h2(i,seed)*4,hh*(.5+h2(i,seed+1)),9,6),a=g.attributes.position;for(let j=0;j<a.count;j++){const k=.8+.45*fb(a.getX(j)*.5+i*7,a.getY(j)*.6,a.getZ(j)*.5);a.setX(j,a.getX(j)*k);a.setZ(j,a.getZ(j)*k)}g.computeVertexNormals();const q=new T.Mesh(g,M(cols[i%cols.length],.95,{flatShading:true}));q.position.set((i/(n-1)-.5)*46,.6,-27-h2(i,seed+3)*9);p.add(q)}};
const dO=new T.Object3D(),wrap=(x,w)=>((x+w/2)%w+w)%w-w/2,md=(x,w)=>((x%w)+w)%w;
const drops=(g,m,n,p)=>{const q=new T.InstancedMesh(g,m,n);q.frustumCulled=false;p.add(q);return q};
const setD=(q,f)=>{for(let i=0;i<q.count;i++){dO.rotation.set(0,0,0);dO.scale.setScalar(1);f(dO,i);dO.updateMatrix();q.setMatrixAt(i,dO.matrix)}q.instanceMatrix.needsUpdate=true};
/* guarda-chuva que a chuva come */
const furo=canv(256,256,(g,w,h)=>{const d=g.createImageData(w,h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const v=255*cl((fb(x/38,y/38,3,3)-.18)*1.75),i=(y*w+x)*4;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}g.putImageData(d,0,0)});furo.colorSpace=T.NoColorSpace;
const Um=new T.Group(),umM=[0xff3d5a,0xfff4e8].map(c=>M(c,.6,{side:2,alphaMap:furo,alphaTest:.02}));Z.add(Um);
for(let i=0;i<8;i++){const q=new T.Mesh(new T.SphereGeometry(1.12,14,14,i*Math.PI/4,Math.PI/4,0,1.15),umM[i%2]);q.scale.y=.62;q.castShadow=true;Um.add(q);for(let k=0;k<4;k++){const f=n=>{const b=n/4*1.15,a=i*Math.PI/4;return V(-Math.cos(a)*Math.sin(b)*1.11,Math.cos(b)*.688,Math.sin(a)*Math.sin(b)*1.11)};link(cy(navy,Um),f(k),f(k+1),.016)}}
link(cy(navy,Um),V(0,-1.0,0),V(0,.8,0),.026);{const q=new T.Mesh(new T.TorusGeometry(.09,.026,8,20,Math.PI),navy);q.position.set(.09,-1.0,0);q.rotation.z=Math.PI;Um.add(q)}
const uni=(p,x,y,z,s)=>{const g=new T.Group();g.position.set(x,y,z);g.scale.setScalar(s);p.add(g);for(let i=0;i<8;i++){const q=new T.Mesh(new T.SphereGeometry(1.12,14,10,i*Math.PI/4,Math.PI/4,0,1.15),M(i%2?0x5cf2ff:0x7a4ad0,.5,{side:2}));q.scale.y=.62;g.add(q)}link(cy(navy,g),V(0,-.4,0),V(0,.75,0),.03);return g};
const uN=uni(N,0,.62,0,.42);
/* balde, raspadinha, cubo */
const BA=new T.Group();Z.add(BA);{const g=new T.CylinderGeometry(.4,.29,.55,36,1,true),q=new T.Mesh(g,M(0x2f9fe0,.35,{side:2}));q.castShadow=true;BA.add(q);const b=new T.Mesh(new T.CircleGeometry(.29,30),M(0x2378b0,.5,{side:2}));b.rotation.x=Math.PI/2;b.position.y=-.27;BA.add(b);tor(whi,.4,.03,.275,BA);const h=new T.Mesh(new T.TorusGeometry(.4,.018,8,30,Math.PI),dk);h.position.y=.27;h.rotation.x=.9;BA.add(h)}
const bAg=new T.Mesh(new T.CircleGeometry(.375,36),M(0x6fd0ff,.08,{metalness:.2}));bAg.rotation.x=-Math.PI/2;bAg.position.y=.16;BA.add(bAg);
const RA=new T.Group();Z.add(RA);{const q=new T.Mesh(new T.ConeGeometry(.2,.5,28,1,true),M(0xfff0d0,.7,{side:2}));q.rotation.x=Math.PI;RA.add(q);el(M(0xd8f4ee,.55),0,.33,0,.25,.23,.25,RA);for(let i=0;i<26;i++){const a=i*2.4,b=.15+i/26*1.3;el(M(i%3?0xeafcff:0xa8e4c8,.4),Math.cos(a)*Math.sin(b)*.24,.33+Math.cos(b)*.22,Math.sin(a)*Math.sin(b)*.24,.05,.05,.05,RA)}el(M(0xf2c23a,.4),-.1,.5,.13,.1,.05,.08,RA)}
const iceM=M(0xeaf6ff,.18,{emissive:0x7fb8e8,emissiveIntensity:.18}),CB=new T.Group();Z.add(CB);{const q=rb(iceM,.62,.62,.62,.05,0,0,0,CB);for(const x of[-1,1])rb(M(0xbfe0ff,.2),.36,.36,.04,.02,0,0,x*.31,CB)}
/* Venus: nuvens */
const Vn=mk('vnuv'),vc=puff(Vn,44,[0xffdf8a,0xf0b850,0xe09a3a,0xfff0b8]);const acM=new T.MeshStandardMaterial({color:0xd8ff3a,emissive:0x9acc10,emissiveIntensity:.8,roughness:.2});const ac=drops(SG,acM,130,Vn);
/* Venus: chao */
const Vc=mk('vch');gnd(Vc,0x7a3e22,1.0,5,41);rocks(Vc,0x4a2a1c,14,52);mts(Vc,[0x6a3420,0x8a4628,0x54281a],9,14,7);const vt=puff(Vc,16,[0xffdf8a,0xf0b850,0xfff0b8]),ac2=drops(SG,acM,150,Vc);
const lava=[];for(let i=0;i<9;i++){const q=new T.Mesh(new T.CircleGeometry(1,24),new T.MeshBasicMaterial({color:0xff7a1a,transparent:true,opacity:.75}));q.rotation.x=-Math.PI/2;q.position.set((h2(i,61)-.5)*7,.05,-1.8-h2(i,62)*6);q.scale.set(.25+.5*h2(i,63),.12+.2*h2(i,64),1);Vc.add(q);lava.push(q)}
const PB=new T.Group();Vc.add(PB);const pbM=M(0x9aa2b4,.28,{metalness:.85}),pbB=new T.Mesh(new RB(1,1,1,6,.1),pbM);pbB.castShadow=true;PB.add(pbB);const pbP=el(pbM,0,.02,0,.1,.05,.1,PB);
/* Marte */
const Ma=mk('marte');gnd(Ma,0xc8562c,.9,8,12);rocks(Ma,0x8a3a20,14,22);mts(Ma,[0xb04a28,0xd07040,0x8f3a22],9,31,5);{const l=[];for(let i=0;i<340;i++){const r=.05+.09*h2(i,3);l.push([(h2(i,1)-.5)*9,.04+r*.4,1.6-h2(i,2)*9,r,r,r,i,i*2,i*3])}inst(BG,iceM,l,Ma)}
const nv_=drops(BG,iceM,150,Ma);
const CBL=new T.Group();S.add(CBL);{const c=new T.CatmullRomCurve3([V(-.5,-1.3,0),V(-.1,-.5,.05),V(-.25,.3,0),V(.2,1.3,.05)]);CBL.add(new T.Mesh(new T.TubeGeometry(c,60,.17,18),M(0x5a3018,.35)));const q=rb(M(0x8fe4ff,.15,{emissive:0x3fb8f0,emissiveIntensity:.5}),.24,.24,.24,.02,.5,-.1,.2,CBL);q.rotation.set(.5,.6,.2)}
/* Jupiter */
const Ju=mk('jup'),jc=puff(Ju,46,[0xfff0d8,0xe8a468,0xc8683c,0xf8d2a0]);const slM=M(0xe4fbf4,.35,{emissive:0x5fae98,emissiveIntensity:.15}),ha=drops(new T.IcosahedronGeometry(1,2),slM,90,Ju);
/* planeta do vidro */
const Hd=mk('hd'),hc=puff(Hd,40,[0x2a58d8,0x3f86f0,0x1f3aa8,0x8ac4ff]);const shG=new T.TetrahedronGeometry(1,0),shM=M(0xc8f4ff,.05,{metalness:.25,transparent:true,opacity:.82,emissive:0x4fa8ff,emissiveIntensity:.35,flatShading:true}),vi=drops(shG,shM,120,Hd);
const Hg=mk('hdg'),hgT=ptex((x,y,z)=>{const b=fb(x*1.2+2,y*7+fb(x*3,y*3,z*3)*1.6,z*1.2),k=cl((b-.25)*2);return lm([14,40,150],[120,200,255],k)}),hgP=pl(hgT,Hg);glow(0x3f8aff,7.4,Hg,0,0,-1.6,.55);const vg_=drops(shG,shM,170,Hg);const sol=new T.Mesh(SG,new T.MeshBasicMaterial({color:0xffe2a8,toneMapped:false}));sol.position.set(-3.6,4.4,-12);sol.scale.setScalar(.9);Hg.add(sol);glow(0xffb050,6,Hg,-3.6,4.4,-13,.8);
/* Tita */
const Ti=mk('tita');gnd(Ti,0x8a5638,.7,0,29);rocks(Ti,0xd8b89a,16,77);mts(Ti,[0x7a4a38,0x94603f,0x643a30],9,25,6);{const q=new T.Mesh(new T.CircleGeometry(1,60),M(0x2c3a4c,.06,{metalness:.5}));q.rotation.x=-Math.PI/2;q.scale.set(3.6,2.1,1);q.position.set(-.6,.3,-4.6);Ti.add(q);const b=new T.Mesh(new T.RingGeometry(1,1.12,60),M(0x5f3a28,.9));b.rotation.x=-Math.PI/2;b.scale.set(3.6,2.1,1);b.position.set(-.6,.29,-4.6);Ti.add(b)}
const meM=new T.MeshPhysicalMaterial({color:0x4fb4f0,roughness:.03,metalness:.1,transparent:true,opacity:.72,emissive:0x1f7fd0,emissiveIntensity:.45,clearcoat:1}),me=drops(SG,meM,46,Ti);const cmp=[el(meM,-.55,0,0,.24,.21,.24,S),el(meM,.45,0,0,.42,.37,.42,S)];
/* Netuno */
const Ne=mk('net'),nc=puff(Ne,42,[0x2f6fe0,0x4a9af0,0x1f4ab8,0x9ad8ff]);const diG=(()=>{const g=new T.CylinderGeometry(.55,1,.45,8,1);g.translate(0,.42,0);const h=new T.ConeGeometry(1,1.2,8,1);h.rotateX(Math.PI);h.translate(0,-.4,0);const a=g.toNonIndexed(),b=h.toNonIndexed(),q=new T.BufferGeometry();for(const n of['position','normal','uv'])q.setAttribute(n,new T.Float32BufferAttribute([...a.attributes[n].array,...b.attributes[n].array],n=='uv'?2:3));return q})();const diM=M(0xe8fbff,.04,{metalness:.35,flatShading:true,emissive:0x6fd0ff,emissiveIntensity:.35}),di=drops(diG,diM,90,Ne);
const DB=new T.Mesh(diG,diM);Ne.add(DB);
/* Terra */
const Te=mk('terra');gnd(Te,0x5f9a48,.5,0,9);mts(Te,[0x4f8a58,0x6fa078,0x3f7a50],9,44,5);const lfM=M(0xffffff,.85,{flatShading:true});for(let i=0;i<14;i++){const g=new T.Group(),s=.9+.8*h2(i,3);const t=cy(wood,g);t.scale.set(s*.13,s*1.5,s*.13);t.position.y=s*.75;for(let k=0;k<6;k++){const a=k*2.4,r=k?.42*s:0,q=new T.Mesh(new T.IcosahedronGeometry(1,1),M([0x3f9a3c,0x5db84a,0x2f7d3a,0x7bc94f][(i+k)%4],.85,{flatShading:true}));q.position.set(Math.cos(a)*r,s*(1.75+.12*(k%3)+(k?0:.4)),Math.sin(a)*r);q.scale.set(s*.62,s*.52,s*.6);q.castShadow=true;g.add(q)}g.position.set((i%2?1:-1)*(1.7+h2(i,5)*4),0,-2-h2(i,6)*8);Te.add(g)}
const poM=M(0x7fb4d0,.05,{metalness:.4}),poc=[[-1.0,.9,.55],[1.05,.6,.5],[.1,1.7,.7],[-1.7,-1,.9],[1.9,-1.6,1.0]].map(([x,z,s])=>{const q=new T.Mesh(new T.CircleGeometry(1,40),poM);q.rotation.x=-Math.PI/2;q.position.set(x,.07,z);q.scale.set(s,s*.5,1);Te.add(q);return q});const agM=new T.MeshBasicMaterial({color:0xd8f0ff,transparent:true,opacity:.7}),ag=drops(SG,agM,190,Te),tn=puff(Te,14,[0xb8c4d4,0x9aa8bc,0xd0dae6]);
const ZZ=[...Array(24)].map(()=>{const q=new T.Sprite(new T.SpriteMaterial({map:glowT,transparent:true,depthWrite:false,color:0xf0f8ff}));S.add(q);return q});
const duck=new T.Group();S.add(duck);{const y=M(0xffd21f,.35,{emissive:0x7a5a00,emissiveIntensity:.35}),r=M(0xff7a1a,.4);el(y,0,.1,0,.2,.13,.14,duck);el(y,.12,.29,0,.1,.1,.095,duck);el(r,.23,.28,0,.055,.025,.05,duck);el(pu,.17,.33,.075,.016,.016,.01,duck);const q=new T.Mesh(new T.ConeGeometry(.07,.16,12),y);q.position.set(-.19,.17,0);q.rotation.z=.9;duck.add(q)}
const CF={vn:[0xe8a030,0xffe08a,0,0,0xfff0c0,2.8,-3.2,7,5,0xfff0b0,0xd08030,1.15,.28,[0xf8cc68,9,32]],
vc:[0xd87818,0xffc258,0,0,0xffdc98,2.5,3.4,6,5,0xffd888,0xa03a14,1.0,.2,[0xf0a848,14,46]],
ma:[0xb8785a,0xf4cba0,0,0,0xfff0dc,2.9,-3.2,6,5,0xffe4c8,0x9a4a2c,1.0,.26,[0xe8b48c,14,48]],
ju:[0x9a5a48,0xffe2b8,0,0,0xfff0d8,2.9,-3.2,7,5,0xfff0dc,0xd08050,1.15,.3,[0xf6cfa0,10,34]],
hd:[0x0a1a78,0x3f8af8,0,0,0xe0f0ff,2.8,-3.4,5,5,0xa8d0ff,0x1a2a90,1.0,.3,[0x2f70e0,9,34]],
esp:[0x03031a,0x0c1650,2.0,1.0,0xfff0d8,3.0,-3.6,4,5,0xa8b8ff,0x2a2a70,.7,.2,[0x03031a,60,200]],
ti:[0xb8681c,0xf4b458,0,0,0xffdca0,2.5,-3.2,6,5,0xffdca0,0x7a4a30,1.05,.28,[0xe0983f,11,42]],
ne:[0x103a9a,0x58b0f4,0,0,0xe8f6ff,2.8,-3.4,6,5,0xb8e0ff,0x1a3a98,1.05,.34,[0x3f8ae0,9,32]],
fu:[0x01051c,0x0a2060,0,0,0x9ac8ff,1.8,-3.4,6,5,0x5a8ae0,0x0a1448,.7,.2,[0x061440,6,24]],
te:[0x6f88a8,0xc8d8e4,0,0,0xf0f4ff,2.2,-3.2,6,5,0xe4eefa,0x5a7a50,1.05,.3,[0xb4c6d4,14,48]]};
const E_={happy:{b:.012,r:.0,w:.16,s:.055,e:1},smug:{b:-.01,r:.12,w:.14,s:.05,e:.86},shock:{b:.05,r:.1,w:.1,s:-.01,e:1.13},worry:{b:.03,r:-.38,w:.12,s:-.05,e:1.05},flat:{b:-.025,r:0,w:.1,s:-.004,e:.72},angry:{b:-.03,r:.42,w:.13,s:-.02,e:.92}};
E_.nojo={b:-.02,r:.3,w:.12,s:-.045,e:.7};
const SH=[
{s:'vnuv',m:'vn',k:'come',c:[-.5,1.7,7.4,.05,2.05,0],d:[-.2,1.6,6.6,.1,2.1,0],p:'guardaP',x:'shock',nN:1,um:[.40,.56],look:[.3,.9]},
{s:'vnuv',m:'vn',k:'come',c:[.7,1.9,8.8,0,2.0,0],d:[.3,2.0,8.1,0,2.0,0],p:'guarda',x:'worry',um:[.56,.72],N:[-.95,2.75,.2,.85],look:[-.6,.5]},
{s:'vnuv',m:'vn',k:'mergulha',c:[-.6,3.0,8.0,0,1.7,0],d:[-.2,2.6,7.6,0,1.6,0],p:'nada',x:'happy',nN:1},
{s:'vch',m:'vc',k:'seca',c:[-.3,1.5,10.8,0,2.65,0],d:[0,1.4,10.2,0,2.7,0],p:'hips',x:'happy',N:[.75,1.7,.6,.85],zx:-.4,look:[.2,.9]},
{s:'vch',m:'vc',k:'pe',c:[.7,2.0,8.0,0,1.75,0],d:[.2,1.9,7.0,.05,1.8,0],p:'guarda',x:'smug',um:[.8,.8],nN:1},
{s:'vch',m:'vc',k:'chumbo',c:[-.4,2.2,8.6,.1,1.2,0],d:[-.1,2.1,7.9,.1,1.1,0],p:'panic',x:'worry',N:[.85,2.45,.2,.9],zx:-.75,look:[.7,-.6]},
{s:'vch',m:'vc',k:'quente',c:[.3,2.1,6.0,.05,1.9,0],d:[.1,2.0,5.0,.05,1.9,0],p:'panic',x:'shock',nN:1},
{s:'marte',m:'ma',k:'neva',c:[.6,1.9,9.2,0,1.95,0],d:[.2,1.8,8.5,0,1.95,0],p:'hug',x:'worry',N:[-.95,2.95,.2,.8],zx:-.55,look:[.6,.6]},
{s:'marte',m:'ma',k:'cubo',c:[-.6,1.9,7.4,0,1.75,0],d:[-.2,1.8,6.5,0,1.75,0],p:'balde',x:'flat',nN:1,look:[0,-.8]},
{s:'jup',m:'ju',k:'granizo',c:[-.8,2.2,8.8,0,1.95,0],d:[-.3,2.0,8.2,0,1.95,0],p:'guarda',x:'worry',um:[.8,.8],N:[-.95,2.75,.2,.85],look:[-.3,.9]},
{s:'jup',m:'ju',k:'rasp',c:[.4,1.9,7.6,-.12,1.65,0],d:[.1,1.8,6.7,-.14,1.65,0],p:'cone',x:'nojo',nN:1,look:[-.7,-.4]},
{s:'hdg',m:'esp',k:'globo',c:[0,.6,10.6,0,.2,0],d:[0,.4,9.4,0,.2,0],N:[-.98,2.0,.6,.85]},
{s:'hd',m:'hd',k:'lado',c:[.4,1.9,8.4,0,1.85,0],d:[.1,1.8,7.6,0,1.85,0],p:'duas',x:'shock',um:[.8,.8],nN:1,look:[-.8,.3]},
{s:'hd',m:'hd',k:'voa',c:[-.4,2.0,9.4,0,2.0,0],d:[0,2.0,8.8,0,2.0,0],p:'fall',x:'shock',N:[-.85,1.15,.6,.85]},
{s:'hd',m:'hd',k:'boa',c:[.3,1.9,6.2,0,1.75,0],d:[.1,1.8,5.3,0,1.75,0],p:'cheeks',x:'worry',nN:1,look:[0,.3]},
{s:'tita',m:'ti',k:'gota',c:[.7,2.0,9.4,0,2.0,0],d:[.1,1.9,8.6,0,2.0,0],p:'shrug',x:'happy',N:[.98,1.55,.4,.85],zx:-.5,look:[.5,.9]},
{s:'tita',m:'ti',k:'desvia',c:[-.3,1.8,8.2,0,1.8,0],d:[0,1.8,7.4,0,1.8,0],p:'hips',x:'smug',nN:1},
{s:'net',m:'ne',k:'dia',c:[-.5,1.8,9.4,0,2.0,0],d:[-.1,1.8,8.6,0,2.0,0],p:'shrug',x:'shock',N:[-.95,1.4,.6,.85],zx:.1,look:[-.3,.9]},
{s:'net',m:'ne',k:'balde',c:[.5,1.6,7.8,0,2.1,0],d:[.2,1.4,7.0,0,2.1,0],p:'cima',x:'happy',nN:1,look:[0,1]},
{s:'net',m:'fu',k:'fundo',c:[-.3,2.0,8.8,0,1.7,0],d:[0,1.8,8.2,0,1.5,0],p:'balde',x:'shock',N:[-.95,2.6,.3,.85],lp:1},
{s:'terra',m:'te',k:'chove',c:[.4,1.9,7.4,0,1.75,0],d:[.1,1.8,6.5,0,1.75,0],p:'balde',x:'worry',nN:1,look:[0,-.5]},
{s:'terra',m:'te',k:'fim',c:[-.4,1.9,7.6,0,1.8,0],d:[0,1.85,6.7,0,1.85,0],p:'you',x:'smug',N:[-.82,1.6,.5,.85]}];
const st=L.map((l,i)=>i?l.t-.12:0);st.push(D.frames/D.fps);
const big=(s,y,k,c='#ffd23d',fs=84,x=W/2)=>{if(k<=0)return;o.save();o.translate(x,y);o.scale(k,k);txt(s,0,0,`900 ${fs}px Poppins`,c,20);o.restore()};
const mc=(A,B,k)=>A.map((v,j)=>[0,1,4,9,10].includes(j)?cc(v,B[j],k):j==13?[cc(v[0],B[13][0],k),mix(v[1],B[13][1],k),mix(v[2],B[13][2],k)]:mix(v,B[j],k));
/* nuvens: queda (y sobe) ou vento (x corre) */
const nuv=(arr,t,vy,vx,hh=0)=>arr.forEach((g,j)=>{const z=-1.8-h2(j,3)*16,s=.8+1.5*h2(j,4);let x=(h2(j,1)-.5)*(10-z*.9),y=(h2(j,2)-.5)*(9-z*.5)+2;const w=22,h=17;if(vx)x=wrap(x+t*vx*(1-.02*z*-1*.5),w);if(vy)y=md(y+t*vy+4,h)-5;if(hh&&!vx&&!vy)y=y>2?y+2.4:y-2.6;g.position.set(x,y,z);g.scale.setScalar(s*(vx>12?1.1:1));if(vx>12)g.scale.x*=2.4});
/* FRAME */
window.draw=(f,cover)=>{const t=f/D.fps;let i=0;while(i<SH.length-1&&t>=st[i+1])i++;const s=SH[i],a=t-st[i],du=st[i+1]-st[i],u=cl(a/du),k=s.k,sc=s.s,env=(D.env[f]||0)*.6+(D.env[f+1]||0)*.4,e=u*(1.6-.6*u);
 for(const n in sets)sets[n].visible=n==sc;const talkZ=L[i].w=='z'&&t>=L[i].t-.03&&t<L[i].t+L[i].d,talkN=L[i].w=='n'&&t>=L[i].t-.03&&t<L[i].t+L[i].d;
 const hot=k=='pe'?ss(.52,.58,u):k=='chumbo'||k=='quente'?1:0,wind=sc=='hd',crush=k=='fundo'?ss(.42,.9,u):0;
 const cp=s.c.map((v,j)=>mix(v,s.d[j],e)),po=V(cp[0],cp[1],cp[2]),lo=V(cp[3],cp[4],cp[5]);po.sub(lo).multiplyScalar(1.16).add(lo);po.lerp(lo,.14*Math.exp(-a*7));
 const sk=(wind?.022:0)+(k=='mergulha'?.02:0)+(i==0?.05*Math.exp(-a*3):0)+crush*.012+(k=='pe'&&hot?.02:0);po.x+=Math.sin(t*61)*sk+Math.sin(t*.9)*.02;po.y+=Math.cos(t*53)*sk;cam.position.copy(po);cam.lookAt(lo);cam.updateMatrixWorld();sky.position.copy(cam.position);
 let c=CF[s.m];if(k=='fundo')c=mc(CF.ne,CF.fu,ss(.05,.7,u));
 U.a.value.set(c[0]);U.b.value.set(c[1]);U.s.value=c[2];U.n.value=c[3];U.t.value=t;U.be.value=0;key.color.set(c[4]);key.intensity=c[5];key.position.set(c[6],c[7],c[8]);key.target.position.set(0,1,0);hemi.color.set(c[9]);hemi.groundColor.set(c[10]);hemi.intensity=c[11];S.environmentIntensity=c[12];S.fog=new T.Fog(c[13][0],c[13][1],c[13][2]);rim.color.set(c[1]);rim.intensity=1.6;lamp.intensity=.35+crush*.8;nl.distance=3;
 /* chuvas */
 if(sc=='vnuv'){const v=k=='mergulha'?15:1.2;nuv(vc,t,v,0);setD(ac,(d,j)=>{const y=md(h2(j,2)*9-(k=='mergulha'?-t*3:t*7.5)*(.8+.4*h2(j,5)),9)-1.8;d.position.set((h2(j,1)-.5)*6.5,y,1.5-h2(j,3)*5);const r=.028+.025*h2(j,4);d.scale.set(r,r*(k=='mergulha'?2:5),r);if(Math.hypot(d.position.x-(s.p=='guarda'||1?.42:0),d.position.z-.45)<1.1&&y<2.6&&y>-.2&&i<2&&u*0+h2(j,6)>.35)d.scale.setScalar(0)})}
 if(sc=='vch'){vt.forEach((g,j)=>{g.visible=k=='seca';g.position.set(wrap((h2(j,1)-.5)*9+t*.15,9),5.35+h2(j,2)*.7,-.6-h2(j,3)*3);g.scale.setScalar(.8+.5*h2(j,4))});ac2.visible=k=='seca';if(ac2.visible)setD(ac2,(d,j)=>{const q=md(h2(j,2)+t*(.55+.3*h2(j,5)),1),y=5.0-q*2.0,r=(.03+.02*h2(j,4))*(1-ss(.45,1,q));d.position.set((h2(j,1)-.5)*4.6,y,.4-h2(j,3)*3);d.scale.set(r,r*4.5,r)});lava.forEach((q,j)=>q.material.opacity=.55+.3*Math.sin(t*3+j));
  PB.visible=k=='chumbo';if(PB.visible){const m=ss(.12,.75,u);PB.position.set(.55,.06,.6);pbB.scale.set(.62*(1+m*.35),Math.max(.05,.62*(1-m*.93)),.62*(1+m*.35));pbB.position.y=pbB.scale.y/2;pbP.scale.set(.3+m*.62,.05,.25+m*.45)}}
 if(sc=='marte')setD(nv_,(d,j)=>{const y=md(h2(j,2)*7-t*(.55+.35*h2(j,5)),7)-.1;d.position.set((h2(j,1)-.5)*7+Math.sin(t+j)*.15,y,1.7-h2(j,3)*6);d.scale.setScalar(.05+.07*h2(j,4));d.rotation.set(t*1.2+j,t+j*2,j)});
 CBL.visible=k=='neva'&&u>.42;if(CBL.visible){CBL.position.set(.72,1.85,1.3);CBL.scale.setScalar(.72*pop(a-du*.42));CBL.rotation.set(0,Math.sin(t*1.2)*.12,Math.sin(t)*.04)}
 if(sc=='jup'){nuv(jc,t,2.2,0);setD(ha,(d,j)=>{const y=md(h2(j,2)*9-t*(5+2*h2(j,5)),9)-1.8,r=.07+.13*h2(j,4)**2;d.position.set((h2(j,1)-.5)*6.5,y,(k=='rasp'?-.8:1.2)-h2(j,3)*5);d.scale.set(r,r*.86,r);d.rotation.set(t*3+j,t*2+j,j)})}
 if(sc=='hdg'){hgP.position.set(0,.1,0);hgP.scale.setScalar(1.5);hgP.rotation.set(.1,t*1.1,.12);setD(vg_,(d,j)=>{const an=h2(j,1)*6.283+t*(1.7+1.1*h2(j,5)),la=(h2(j,2)-.5)*2.2,r=1.62+.28*h2(j,3);d.position.set(Math.sin(an)*Math.cos(la)*r,.1+Math.sin(la)*r,Math.cos(an)*Math.cos(la)*r);d.rotation.set(j,an,j*2);d.scale.set(.075,.02,.03)})}
 if(wind){nuv(hc,t,0,k=='boa'?13:26);setD(vi,(d,j)=>{const v=k=='boa'?14:24;d.position.set(wrap((h2(j,1)-.5)*11+t*v*(.8+.4*h2(j,5)),11),-.6+h2(j,2)*5.4,(k=='boa'?-.8:1.5)-h2(j,3)*5);const r=.05+.09*h2(j,4);d.scale.set(r*3.2,r*.7,r);d.rotation.set(t*6+j,0,(h2(j,6)-.5)*.3)})}
 if(sc=='tita'){setD(me,(d,j)=>{const y=md(h2(j,2)*6.4-t*(.55+.15*h2(j,5)),6.4)+.05,r=.11+.09*h2(j,4);let x=(h2(j,1)-.5)*6.6,z=1.6-h2(j,3)*6;if(k=='desvia'&&Math.abs(x)<.95&&z>-.9)x+=x<0?-1:1;if(k=='gota'&&z>-.9&&x>-1.1&&x<1.4&&y>1.9&&y<4)z-=2.4;d.position.set(x,y,z);const w=Math.sin(t*5+j)*.05;d.scale.set(r*(1.06+w),r*(.92-w),r*1.06)})}
 cmp.forEach((q,j)=>{const g=k=='gota'?pop(a-du*.52-j*.35)*(1-ss(.8,.84,u)):0;q.visible=g>0;if(g>0){const b=j?.42:.23;q.scale.set(b*g,b*.88*g,b*g);q.position.set(j?.62:-.42,3.05,.9)}});
 if(sc=='net'){nuv(nc,t,k=='fundo'?mix(6,2,u):2.4,0);setD(di,(d,j)=>{const y=md(h2(j,2)*9-t*(k=='fundo'?1.2:3.2)*(.8+.4*h2(j,5)),9)-1.8,r=.06+.11*h2(j,4);let x=(h2(j,1)-.5)*6.8;const z=1.1-h2(j,3)*5;if(Math.abs(x)<1.0&&z>-1)x+=x<0?-1.1:1.1;d.position.set(x,y,z);d.scale.setScalar(k=='fundo'?r*ss(.1,.6,u):r);d.rotation.set(.3*Math.sin(t*2+j),t*2+j,.4*Math.cos(t+j))});DB.visible=k=='dia';DB.position.set(.95,2.95,.6);DB.rotation.set(.25,t*1.4,.2);DB.scale.setScalar(.36*pop(a-du*.62))}
 if(sc=='terra'){tn.forEach((g,j)=>{g.position.set(wrap((h2(j,1)-.5)*16+t*.2,16),6.6+h2(j,2)*1.6,-7-h2(j,3)*6);g.scale.setScalar(1.8+h2(j,4))});setD(ag,(d,j)=>{const y=md(h2(j,2)*8-t*(9+2*h2(j,5)),8);d.position.set((h2(j,1)-.5)*7,y,2.2-h2(j,3)*7);d.scale.set(.011,.12,.011)});poc.forEach((q,j)=>{const w=1+.03*Math.sin(t*9+j*2);q.scale.x=[.55,.5,.7,.9,1][j]*w})}
 duck.visible=k=='gota'||k=='desvia';if(duck.visible){duck.position.set(.85+Math.sin(t*.6)*.08,.33+Math.sin(t*1.7)*.02,-3.3);duck.rotation.set(0,2.8,Math.sin(t*1.5)*.06);duck.scale.setScalar(1.05)}
 /* fumaca, vapor, respingo */
 const fum=i<2?'acido':hot?'pe':k=='seca'?'vapor':sc=='terra'?'resp':'';
 ZZ.forEach((q,j)=>{q.visible=!!fum;if(!fum)return;const v=(h2(j,2)+t*(fum=='resp'?2.2:.75))%1;if(fum=='acido'){const an=h2(j,1)*6.283;q.position.set(Z.position.x+.42+Math.cos(an)*.95*h2(j,4),2.6+v*.9,.45+Math.sin(an)*.8);q.scale.setScalar(.16+.38*v);q.material.color.set(0xe8f0a0);q.material.opacity=.6*(1-v)}else if(fum=='pe'){q.position.set((s.zx||0)+(j%2?.22:-.22)+(h2(j,1)-.5)*.3,.05+v*.9,.25+h2(j,4)*.3);q.scale.setScalar(.14+.4*v);q.material.color.set(0xfff0e0);q.material.opacity=.65*(1-v)*hot}else if(fum=='vapor'){q.position.set((h2(j,1)-.5)*4.4,3.0+v*.5,.4-h2(j,4)*2);q.scale.setScalar(.3+.6*v);q.material.color.set(0xffffff);q.material.opacity=.35*Math.sin(v*3.14)}else{q.position.set((h2(j,1)-.5)*4,.08+v*.12,1.8-h2(j,4)*3);q.scale.setScalar(.05+.14*v);q.material.color.set(0xffffff);q.material.opacity=.6*(1-v)}});
 /* ze */
 Z.visible=!!s.p;N.visible=!s.nN;uN.visible=k=='fim';if(N.visible){N.position.set(s.N[0],s.N[1],s.N[2]);N.scale.setScalar(s.N[3]);if(wind){N.position.x+=Math.sin(t*23)*.03;N.position.y+=Math.sin(t*19)*.03}}
 Z.scale.setScalar(1);Z.rotation.set(0,0,0);Z.position.set(s.zx||0,.02,0);
 const air=sc=='vnuv'||sc=='jup'||wind||sc=='net';if(air){Z.position.y=Math.sin(t*2.2)*.08;if(sc=='vnuv')Z.position.x=-.22;Z.rotation.z=Math.sin(t*1.6)*.06}
 if(k=='mergulha'){Z.position.set(-.1,1.0,0);Z.rotation.set(.35,0,2.35+Math.sin(t*5)*.08);Z.position.y=2.7;Z.position.x=.9;Z.scale.setScalar(.92)}
 if(hot){Z.position.y+=Math.abs(Math.sin(t*10))*.2*hot;Z.rotation.z=Math.sin(t*10)*.07*hot}
 if(k=='lado'){Z.rotation.z=.3+Math.sin(t*13)*.07;Z.position.x=.35+Math.sin(t*9)*.05}
 if(k=='voa'){Z.rotation.z=-1.35+Math.sin(t*8)*.12;Z.position.set(mix(-1.5,-.7,u)+Math.sin(t*5)*.1,2.15+Math.sin(t*6)*.12,0);Z.rotation.x=Math.sin(t*4)*.2}
 if(k=='boa')Z.rotation.z=-.12+Math.sin(t*14)*.03;
 if(k=='desvia'){Z.position.x=Math.sin(t*4.2)*.42;Z.rotation.z=-Math.cos(t*4.2)*.16}
 if(k=='fundo'){const g=crush;Z.scale.set(1+.42*g,1-.52*g,1+.3*g);Z.position.x=Math.sin(t*33)*.02*g+.1;Z.position.y+=.35*g}
 {let x=E_[s.x||'flat'],p=P[s.p||'idle'];
  if(k=='pe'&&hot>.4){x=E_.shock;p=P.panic}if(k=='seca'&&u>.6)x=E_.smug;if(k=='chove'&&a>1.9){x=E_.happy}if(k=='cubo'&&u>.5)x=E_.smug;if(k=='fim'&&u<.24)p=P.hips;if(k=='fim'&&u>.8)x=E_.happy;if(k=='fundo'&&u<.3)x=E_.happy;if(k=='balde'&&u<.42)x=E_.shock;
  const en=i?ss(0,.16,a):1;p=p.map((q,j)=>Array.isArray(q)?q.map((v,m)=>mix(P.idle[j][m],v,.35+.65*en)):q);
  if(['voa','mergulha'].includes(k)||hot&&s.p!='guarda'||k=='pe'&&hot){const w=Math.sin(t*12)*.12;p=p.map((q,j)=>j==1?[q[0],q[1]+w,q[2]]:j==3?[q[0],q[1]-w,q[2]]:q)}
  arms(p,t,wind||crush>.3);const br=Math.sin(t*2.4)*.012;body.scale.set(1-br*.5,1+br,1);HD.position.y=1.72+br*1.5+(talkZ?env*.03:0);
  let lk=s.look||[0,0];if(k=='pe')lk=hot?[0,-1]:[0,.9*(1-ss(.2,.4,u))];if(k=='voa')lk=[Math.sin(t*3)*.5,.3];if(k=='desvia')lk=[Math.sin(t*4.2)*.5,.7];if(k=='chove'&&a>1.9)lk=[0,.05];if(k=='mergulha')lk=[0,.6];if(k=='fundo')lk=[-.5*(1-crush),.5*(1-crush)];
  HD.rotation.set(-lk[1]*.2+(talkZ?Math.sin(t*6)*.025:0),lk[0]*.4+Math.sin(t*1.1)*.03,Math.sin(t*1.7)*.03);
  LG.forEach(l=>{const w=air?Math.sin(t*(wind||k=='mergulha'?13:3)+l.s*1.57)*(wind||k=='mergulha'?.24:.1):0,q=hot?Math.max(0,Math.sin(t*10+l.s*1.57))*.22:0;link(l.a,V(l.s*.18,.5,0),V(l.s*.2,.16+q,.02+w),.145);l.b.position.set(l.s*.21,.09+q,.07+w)});
  const bl=i==0?1:(t*.37+.13)%1<.045||(t*.61+.4)%1<.03?.1:1;eyes.forEach(([g,q])=>{g.scale.y=x.e*bl;g.scale.x=mix(1,x.e,.5);q.position.set(lk[0]*.045,lk[1]*.045,0)});brows.forEach((q,j)=>{const m=j?1:-1;q.position.y=.215+x.b+(talkZ?env*.012:0);q.rotation.z=Math.PI/2+m*x.r});
  mouth(x.w*(talkZ?1-env*.18:1),x.s,talkZ?.012+env*.12:x==E_.shock?.07:x==E_.happy?.05:0);ball.scale.setScalar(.055*(1+.12*Math.sin(t*8)));cheek.forEach(q=>q.visible=crush>.3);scf.visible=k=='neva'||k=='cubo'||sc=='tita';
  Um.visible=!!s.um&&!(k=='pe'&&hot>.4);if(Um.visible){umM.forEach(m=>m.alphaTest=mix(s.um[0],s.um[1],u));Um.position.set(.42,k=='lado'?2.24:2.14,.5);Um.rotation.set(0,0,k=='lado'?.75+Math.sin(t*17)*.08:-.06+Math.sin(t*2)*.03);if(k=='mergulha'){Um.position.set(.95,.45,.3);Um.rotation.z=2.4}}
  BA.visible=['balde','fundo','chove'].includes(k);BA.position.set(0,k=='balde'?2.62:.78,k=='balde'?.3:.62);BA.rotation.set(k=='balde'?0:.32,0,k=='chove'?Math.sin(t*3)*.05:0);bAg.visible=k=='chove';
  RA.visible=k=='rasp';RA.position.set(-.66,1.13,.64);RA.rotation.z=.1;CB.visible=k=='cubo';CB.position.set(0,.86,.72);CB.rotation.set(.12,.5+Math.sin(t*1.3)*.25,0);
  nl.position.set(0,0,.5)}
 if(N.visible){nl.intensity=.4;N.position.y+=Math.sin(t*2.3)*.045;N.lookAt(cam.position.x*.6,cam.position.y,cam.position.z);N.rotation.z+=Math.sin(t*1.9)*.07+(wind?-.25:0);nb.forEach((q,j)=>{const v=talkN?.02+env*.075*(.5+.5*Math.sin(t*31+j*1.7)):.012;q.scale.set(.02,v,.012)});const q=(t*.43)%1<.04?.15:1;ne.forEach(m=>m.scale.y=.045*q)}else nl.intensity=0;
 R.render(S,cam);o.drawImage(R.domElement,0,0,W,H);
 const vg=o.createRadialGradient(W/2,H*.45,H*.3,W/2,H*.5,H*.72);vg.addColorStop(0,'rgba(5,3,25,0)');vg.addColorStop(1,'rgba(5,3,25,.34)');o.fillStyle=vg;o.fillRect(0,0,W,H);
 if(cover){txt(cover[0],W/2,1420,`900 ${cover[2]||140}px Poppins`,'#fff',30);txt(cover[1],W/2,1612,`900 ${cover[3]||150}px Poppins`,'#ffd23d',32);return}
 if(t<3.7)qbox(t,t<.3?mix(.9,1,ss(0,.3,t)):1-ss(3.5,3.7,t)*.999);
 const PL={1:['VÊNUS: CHUVA DE ÁCIDO','#b87a10',st[1]<3.75?3.75-st[1]:.1],3:['VÊNUS','#c4622a',.1],5:['CHÃO DE VÊNUS','#c4321a',.1],7:['MARTE: NEVE DE GELO SECO','#b04a28',.1],9:['JÚPITER: GRANIZO','#a8603a',.1],11:['CHUVA DE VIDRO?','#2a58d8',.1],13:['VENTO DE LADO','#2a58d8',.1],15:['TITÃ: CHUVA DE METANO','#b8681c',.1],17:['NETUNO: DIAMANTES?','#1f4ab8',.1],20:['SEGUE O ZÉ','#ff3d5a',1.7],21:['CONTA NOS COMENTÁRIOS','#ff3d5a',1.3]}[i];
 if(PL)pill(PL[0],270,pop(a-PL[2])*(i==20?1+.03*Math.sin(t*7):1),PL[1],PL[0].length>17?52:PL[0].length>10?62:78);
 if(k=='seca'){const g=pop(a-du*.42);if(g>0){o.save();o.strokeStyle='#fff';o.lineWidth=7;o.setLineDash([26,18]);pv.set(0,3.05,0).project(cam);const y=(1-pv.y)*H/2;o.beginPath();o.moveTo(W/2-460*g,y);o.lineTo(W/2+460*g,y);o.stroke();o.restore();big('evapora a 30 km',y+78,g,'#ffd23d',68)}}
 if(k=='chumbo'){big('467 °C',425,pop(a-.5),'#ffd23d',110);lab('chumbo',.55,.12+pbB.scale.y,.6,pop(a-.25),'#fff',-30)}
 if(k=='neva'){lab('fio de cabelo',.72,2.95,1.3,CBL.visible?pop(a-du*.45):0,'#fff',0);lab('floco',1.08,1.62,1.45,CBL.visible?pop(a-du*.5):0,'#5cf2ff',75)}
 if(i==11){big('HD 189733 b',400,pop(a-.7),'#fff',64)}
 if(k=='voa')big('+ de 7.000 km/h',425,pop(a-1.1),'#ffd23d',96);
 if(k=='gota'&&u<.84){lab('Terra: 6 mm',-.42,3.05,.9,pop(a-du*.54),'#fff',-120);lab('Titã: 1 cm',.62,3.05,.9,pop(a-du*.54-.35),'#5cf2ff',-150)}
 if(k=='fundo')big((n=>n>999?(n/1000).toFixed(1).replace('.','.')+'00':n+'')(Math.round(80*ss(.02,.6,u))*100)+' km',400,pop(a-.1),'#5cf2ff',110);
 captions(i,t)};
window.shots=st;draw(0);window.ready=true;
