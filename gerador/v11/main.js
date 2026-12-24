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
function qbox(a,k){o.save();o.translate(W/2,262);o.scale(k,k);o.shadowColor='rgba(5,3,25,.45)';o.shadowBlur=30;o.shadowOffsetY=10;o.fillStyle='#fff';o.beginPath();o.roundRect(-450,-118,900,300,48);o.fill();o.shadowColor='transparent';o.fillStyle='#ff3d5a';o.beginPath();o.roundRect(-255,-165,510,88,44);o.fill();o.textAlign='center';o.fillStyle='#fff';o.font='800 46px Poppins';o.fillText('PERGUNTA DO DIA',0,-104);o.fillStyle='#1c1440';o.font='900 78px Poppins';o.fillText('Quanto dura um dia',0,30);o.fillText('em cada planeta?',0,134);o.restore()}
const canv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;return t};
const inst=(g,m,l,p)=>{const q=new T.InstancedMesh(g,m,l.length),d=new T.Object3D();l.forEach((e,i)=>{d.position.set(e[0],e[1],e[2]);d.scale.set(e[3],e[4]??e[3],e[5]??e[3]);d.rotation.set(e[6]||0,e[7]||0,e[8]||0);d.updateMatrix();q.setMatrixAt(i,d.matrix);if(e[9]!==undefined)q.setColorAt(i,new T.Color(e[9]))});q.castShadow=q.receiveShadow=true;q.frustumCulled=false;p.add(q);return q};
/* V11: quanto dura um dia em cada planeta */
Object.assign(P,{bolos:[[-.7,.9,.2],[-.78,.86,.6],[.7,.9,.2],[.78,.86,.6],0,0],band:[[-.62,.84,.2],[-.5,.8,.66],[.62,.84,.2],[.5,.8,.66],0,0],relo:[[-.7,1.1,.1],[-.92,1.6,.22],[.66,.9,.25],[.72,1.0,.6],0,0],run:[[-.62,.86,-.15],[-.5,1.12,.35],[.62,.86,-.15],[.5,1.12,.35],0,0],lant:[[-.62,.95,.3],[-.62,1.38,.42],[.6,.86,.25],[.55,1.0,.62],0,0]});
const redM=M(0xf0324a,.4),whi=M(0xf6f7ff,.4),dk=M(0x2b2f42,.5),yel=M(0xffc81f,.5),wood=M(0xa8683a,.8);
const poly=q=>{q.computeVertexNormals();return q};
const puff=(p,n,cols)=>[...Array(n)].map((_,i)=>{const g=new T.Group();p.add(g);g.userData.m=M(cols[i%cols.length],1);for(let k=0;k<5;k++){const s=.35+.5*h2(i,k+20);el(g.userData.m,(k-2)*.5,(h2(i,k+30)-.5)*.3,(h2(i,k+40)-.5)*.5,s*1.1,s*.72,s*.8,g).castShadow=false}return g});
const mts=(p,cols,n,seed,hh=5)=>{for(let i=0;i<n;i++){const g=new T.ConeGeometry(3+h2(i,seed)*4,hh*(.5+h2(i,seed+1)),9,6),a=g.attributes.position;for(let j=0;j<a.count;j++){const k=.8+.45*fb(a.getX(j)*.5+i*7,a.getY(j)*.6,a.getZ(j)*.5);a.setX(j,a.getX(j)*k);a.setZ(j,a.getZ(j)*k)}g.computeVertexNormals();const q=new T.Mesh(g,M(cols[i%cols.length],.95,{flatShading:true}));q.position.set((i/(n-1)-.5)*46,.6,-27-h2(i,seed+3)*9);p.add(q)}};
const wrap=(x,w)=>((x+w/2)%w+w)%w-w/2,md=(x,w)=>((x%w)+w)%w;
const BD=new T.Group();S.add(BD);{rb(wood,1.9,1.5,.14,.06,0,.75,-1.0,BD);rb(wood,1.9,.55,2.3,.06,0,.28,.1,BD);rb(wood,1.9,.75,.12,.05,0,.38,1.25,BD);rb(whi,1.7,.3,2.1,.1,0,.6,.1,BD);rb(M(0xeaf2ff,.8),1.2,.75,.3,.13,0,1.15,-.8,BD);const b=canv(256,256,g=>{for(let y=0;y<4;y++)for(let x=0;x<4;x++){g.fillStyle=['#5a4fd0','#ffb02e','#ff5a7a','#2fb8a0'][(x+y*3)%4];g.fillRect(x*64,y*64,64,64);g.fillStyle='rgba(255,255,255,.5)';g.beginPath();g.arc(x*64+32,y*64+32,9,0,7);g.fill()}});const q=new T.Mesh(new RB(1.86,.55,1.55,6,.16),new T.MeshStandardMaterial({map:b,roughness:.9}));q.position.set(0,.78,.42);q.castShadow=q.receiveShadow=true;BD.add(q)}
const CAP=new T.Group();HD.add(CAP);{const m=M(0x5a4fd0,.8);let p=V(0,.5,-.05);const pts=[p,V(.12,.85,-.05),V(.4,.98,-.02),V(.68,.8,.05)];for(let i=0;i<14;i++){const a=new T.CatmullRomCurve3(pts).getPoint(i/13);el(i%4<2?m:yel,a.x,a.y,a.z,.33*(1-i/17),.2*(1-i/22),.33*(1-i/17),CAP)}el(whi,.72,.7,.07,.12,.12,.12,CAP);const r=new T.Mesh(new T.TorusGeometry(.4,.085,12,40),whi);r.rotation.x=Math.PI/2;r.position.set(0,.44,-.03);CAP.add(r)}
const SOL=new T.Group();S.add(SOL);{const q=new T.Mesh(SG,new T.MeshBasicMaterial({color:0xfff0b0,toneMapped:false,fog:false}));q.scale.setScalar(2.0);SOL.add(q);glow(0xffc060,12,SOL,0,0,-1,.7).material.fog=false}
const solM=SOL.children[0].material,solG=SOL.children[1].material;SOL.children[0].geometry=new T.SphereGeometry(1,96,64);
/* barba que cresce: sai por baixo do vidro */
const BB=new T.Group();HD.add(BB);const bA=M(0x3a2014,.75),bB=M(0x24120c,.8),bC=M(0x5a3420,.75),BC=11,BR_=12,bb=[];
for(let r=0;r<BR_;r++)for(let c=0;c<BC;c++){bb.push([el([bA,bB,bA,bC][(c*7+(r>8?1:0))%4],0,0,0,.1,.1,.1,BB),r,c])}
for(let i=0;i<15;i++){const a=(i/14-.5)*2.7;el(i%2?bA:bB,.4*Math.sin(a),-.1-.36*Math.cos(a),.2+.24*Math.cos(a),.085,.1,.075,BB)}
for(const s of[-1,1]){const q=el(bB,s*.1,-.185,.475,.105,.034,.035,BB);q.rotation.z=-s*.22}
const beard=(len,t,wd=1)=>{BB.visible=len>0;bb.forEach(([q,r,c])=>{const u=r/(BR_-1),x=(c/(BC-1)-.5)*2,w=(.33*Math.pow(1-u*u*.93,.8)+.02)*wd,l=len*(1-.42*x*x+.07*Math.sin(c*7.3));const sw=Math.sin(t*2.6+u*2.6+c*.5)*.05*u*len;q.position.set(x*w+sw,-.42-u*l,.5+.09*Math.sin(u*3)-.10*x*x+(c%2)*.035);const ry=l/(BR_-1)*1.9+.04;q.position.y-=ry*.62*(1-u);q.scale.set(w/BC*1.75+.012,ry,.075);q.rotation.z=sw*.8-x*.1})};
/* casinha na barba */
const CS=new T.Group();HD.add(CS);{rb(M(0xfff0d8,.8),.34,.26,.2,.02,0,0,0,CS);const f=new T.Mesh(new T.ConeGeometry(.29,.2,4),redM);f.rotation.y=Math.PI/4;f.scale.z=.8;f.position.y=.22;f.castShadow=true;CS.add(f);rb(wood,.08,.15,.02,.01,.07,-.05,.105,CS);rb(M(0xffd86a,.4,{emissive:0xffb020,emissiveIntensity:.9}),.09,.09,.02,.01,-.08,.02,.105,CS);const s=canv(256,128,g=>{g.fillStyle='#1f58c8';g.fillRect(0,0,256,128);g.fillStyle='#fff';g.font='900 92px Poppins';g.textAlign='center';g.fillText('CEP',128,97)});const q=new T.Mesh(new T.PlaneGeometry(.34,.17),new T.MeshBasicMaterial({map:s}));q.position.set(.42,.02,.12);CS.add(q);link(cy(wood,CS),V(.42,-.25,.1),V(.42,0,.1),.015)}
/* despertador */
const CK=new T.Group();S.add(CK);{const b=cy(M(0xff3d5a,.35),CK);b.rotation.x=Math.PI/2;b.scale.set(.42,.24,.42);const f=canv(256,256,g=>{g.fillStyle='#fffaf0';g.beginPath();g.arc(128,128,127,0,7);g.fill();g.fillStyle='#1c1440';for(let i=0;i<12;i++){g.save();g.translate(128,128);g.rotate(i*Math.PI/6);g.fillRect(-6,-116,12,i%3?18:32);g.restore()}});const q=new T.Mesh(new T.CircleGeometry(.36,40),new T.MeshStandardMaterial({map:f,roughness:.4}));q.position.z=.125;CK.add(q);for(const s of[-1,1]){el(M(0xffc81f,.25,{metalness:.5}),s*.26,.42,0,.17,.13,.15,CK);link(cy(dk,CK),V(s*.2,-.32,0),V(s*.32,-.52,0),.04)}link(cy(dk,CK),V(0,.4,0),V(0,.6,0),.025);el(dk,0,.6,0,.06,.05,.05,CK)}
const hnd=(l,w)=>{const g=new T.Group();g.position.z=.15;const q=new T.Mesh(BG,new T.MeshBasicMaterial({color:0x1c1440}));q.scale.set(w,l,.02);q.position.y=l/2;g.add(q);CK.add(g);return g},hH=hnd(.18,.05),hM=hnd(.29,.032);
/* bolos */
const cake=(c1,c2,n)=>{const g=new T.Group();Z.add(g);const a=cy(M(0xf0e4d4,.4),g);a.scale.set(.36,.03,.36);const b=cy(M(c1,.7),g);b.scale.set(.29,.22,.29);b.position.y=.12;const c=cy(M(c2,.5),g);c.scale.set(.3,.07,.3);c.position.y=.25;for(let i=0;i<10;i++)el(M(c2,.5),Math.cos(i*.628)*.28,.2,Math.sin(i*.628)*.28,.05,.07,.05,g);for(let i=0;i<n;i++){const x=(i-(n-1)/2)*.17;const v=cy(M(0x5cf2ff,.5),g);v.scale.set(.026,.2,.026);v.position.set(x,.38,0);const f=el(new T.MeshBasicMaterial({color:0xffd23d}),x,.53,0,.035,.06,.035,g);f.castShadow=false;glow(0xff9a30,.4,g,x,.53,.02,.7)}return g};
const K1=cake(0xf5b0c0,0xfff4f8,1),K2=cake(0x8a5030,0xffd9e4,2);
/* bandeja */
const TR=new T.Group();Z.add(TR);{const a=cy(M(0xb8c0d0,.25,{metalness:.6}),TR);a.scale.set(.72,.035,.36);const x=cy(M(0xffffff,.3),TR);x.scale.set(.12,.2,.12);x.position.set(-.45,.12,0);const h=new T.Mesh(new T.TorusGeometry(.07,.02,8,20),whi);h.position.set(-.59,.12,0);TR.add(h);const cf=cy(M(0x4a2814,.3),TR);cf.scale.set(.1,.01,.1);cf.position.set(-.45,.222,0);const p=cy(whi,TR);p.scale.set(.24,.03,.24);p.position.set(0,.04,.02);el(M(0xf8f4ea,.7),-.09,.08,.06,.11,.06,.1,TR);el(M(0x5a2818,.6),.08,.08,.06,.1,.055,.1,TR);el(M(0x4fae4a,.7),0,.09,-.09,.12,.06,.07,TR);const b=new T.Mesh(new T.SphereGeometry(.2,28,16,0,6.283,Math.PI/2,Math.PI/2),M(0x2f9fe0,.35,{side:2}));b.position.set(.45,.21,0);TR.add(b);const s=cy(M(0xf08a30,.3),TR);s.scale.set(.185,.01,.185);s.position.set(.45,.18,0)}
/* lanterna */
const FLN=new T.Group();S.add(FLN);{const c=cy(M(0xffc81f,.4),FLN);c.scale.set(.075,.4,.075);const d=cy(dk,FLN);d.scale.set(.12,.12,.12);d.position.y=.25}const beamM=new T.MeshBasicMaterial({color:0xffd878,fog:false,transparent:true,opacity:.2,depthWrite:false,blending:T.AdditiveBlending,side:2});{const g=new T.ConeGeometry(1.6,5.6,48,1,true);g.rotateX(Math.PI);const q=new T.Mesh(g,beamM);q.position.y=3.1;FLN.add(q);const l=el(new T.MeshBasicMaterial({color:0xfff6d0}),0,.32,0,.1,.03,.1,FLN);FLN.userData.l=l}
/* Mercurio */
const Me=mk('merc');gnd(Me,0x9a8878,1.0,16,61);rocks(Me,0x6a5a50,14,19);mts(Me,[0x8a7868,0x6f6054,0xa08c78],9,37,4);
const mcT=ptex((x,y,z)=>{let v=.55+.5*(fb(x*3+2,y*3,z*3)-.4);for(let i=0;i<34;i++){const a=h2(i,71)*6.283,b=Math.acos(2*h2(i,72)-1),d=Math.hypot(x-Math.sin(b)*Math.cos(a),y-Math.cos(b),z-Math.sin(b)*Math.sin(a)),r=.06+.16*h2(i,73)**2;if(d<r)v-=.14*(1-(d/r)**4);else if(d<r*1.22)v+=.13}return[225*v,200*v,178*v]});
const Mb=mk('mbola'),MB=pl(mcT,Mb,{roughness:.95});MB.scale.setScalar(2.3);
/* orbita */
const Or=mk('orb');const oS=new T.Mesh(SG,new T.MeshBasicMaterial({color:0xffe39a,toneMapped:false}));oS.scale.setScalar(.42);Or.add(oS);glow(0xffa830,2.6,Or,0,0,0,.85);{const q=new T.Mesh(new T.TorusGeometry(1.28,.012,8,140),new T.MeshBasicMaterial({color:0x8a94d8}));q.rotation.x=Math.PI/2;Or.add(q)}const oM=pl(mcT,Or,{emissive:0x2a2420});oM.scale.setScalar(.24);const oT=[...Array(46)].map(()=>{const q=new T.Mesh(SG,new T.MeshBasicMaterial({color:0xffd23d,transparent:true}));Or.add(q);return q});const oL=new T.PointLight(0xfff0d0,14,8);Or.add(oL);
/* Venus */
const Vn=mk('venus'),vc=puff(Vn,60,[0xffe29a,0xf2bc5c,0xe8a848,0xfff0c0]);const PO=new T.Group();Vn.add(PO);link(cy(wood,PO),V(0,-.8,0),V(0,2.0,0),.05);[['OESTE',-.42,1.75,0xf0324a,-1],['LESTE',.16,1.32,0x2f6fe0,1]].forEach(([n,x,y,c,s])=>{const tx=canv(512,160,g=>{g.fillStyle='#'+c.toString(16).padStart(6,'0');g.fillRect(0,0,512,160);g.fillStyle='#fff';g.font='900 108px Poppins';g.textAlign='center';g.fillText(n,256,120)});const m=new T.MeshStandardMaterial({map:tx,roughness:.6}),q=new T.Mesh(new T.BoxGeometry(.98,.31,.06),m);q.position.set(x*.9,y,.07);q.castShadow=true;PO.add(q);const a=new T.Mesh(new T.ConeGeometry(.2,.26,3),M(c,.6));a.scale.z=.16;a.rotation.z=-s*Math.PI/2;a.position.set(x*.9+s*.61,y,.07);PO.add(a)});
/* Marte: jipinho com gorro */
const Ma=mk('marte');gnd(Ma,0xc8562c,.8,7,12);rocks(Ma,0x8a3a20,12,22);mts(Ma,[0xb04a28,0xd07040,0x8f3a22],9,31,5);const RV=new T.Group();Ma.add(RV);{rb(whi,1.1,.32,.75,.06,0,.62,0,RV);rb(M(0x24305c,.3),1.2,.05,.85,.02,0,.82,0,RV);for(const x of[-.5,0,.5])for(const z of[-.45,.45]){const w=cy(dk,RV);w.rotation.x=Math.PI/2;w.scale.set(.2,.16,.2);w.position.set(x,.2,z);link(cy(M(0xa0a8b8,.4),RV),V(x,.2,z*.9),V(x*.6,.55,z*.7),.03)}link(cy(whi,RV),V(-.3,.8,.1),V(-.3,1.4,.1),.045);rb(whi,.5,.28,.26,.07,-.3,1.5,.1,RV);for(const s of[-1,1]){el(ew,-.3+s*.12,1.51,.235,.09,.09,.03,RV);el(pu,-.3+s*.12,1.49,.262,.04,.04,.015,RV)}for(let i=0;i<7;i++)el(i%2?yel:M(0x5a4fd0,.8),-.3+i*.055,1.68+.05*i-.008*i*i,.1,.2*(1-i/8),.08,.16*(1-i/8),RV);el(whi,.1,1.72,.1,.06,.06,.06,RV)}
/* Jupiter */
const Ju=mk('jup'),jc=puff(Ju,54,[0xfff0d8,0xe8a468,0xc8683c,0xf8d2a0]);
/* Saturno */
const Sa=mk('sat');const saP=pl(ptex((x,y,z)=>{const b=n3(3,y*9+fb(x*2,y*2,z*2)*.5,5);return lm([206,158,96],[252,226,170],b*1.2)}),Sa);const rgW=180,rgH=46,rgG=new T.RingGeometry(1.28,2.15,rgW,rgH);{const a=rgG.attributes.position,C=[];for(let i=0;i<a.count;i++){const r=Math.hypot(a.getX(i),a.getY(i)),k=n3(r*17,2,1),gap=r>1.78&&r<1.84?.12:1;C.push(...lm([.42,.32,.22],[1,.88,.68],k*1.3).map(v=>v*gap))}rgG.setAttribute('color',new T.Float32BufferAttribute(C,3))}const saR=new T.Mesh(rgG,M(0xffffff,.6,{vertexColors:true,side:2,emissive:0x3a2c1c}));saR.receiveShadow=true;const saG=new T.Group();Sa.add(saG);saG.add(saP,saR);saR.rotation.x=-Math.PI/2;saG.rotation.set(.42,0,-.2);const saB=rgG.attributes.position.array.slice();
/* Urano */
const Ur=mk('ura'),uc=puff(Ur,50,[0x5ac8d0,0x3a98b0,0x8ae0e0,0x2a7898]);
const Ug=mk('urag');const ugG=new T.Group();Ug.add(ugG);const ugP=pl(ptex((x,y,z)=>lm([110,205,215],[185,240,240],.5+.5*Math.sin(y*7+fb(x*2,y*2,z*2)))),ugG);{const q=new T.Mesh(new T.CylinderGeometry(.018,.018,3.5,10),new T.MeshBasicMaterial({color:0xffd23d}));ugG.add(q);const r=new T.Mesh(new T.TorusGeometry(1.75,.009,6,120),new T.MeshBasicMaterial({color:0x9ad8e8}));r.rotation.x=Math.PI/2;ugG.add(r)}ugP.scale.setScalar(1.15);ugG.rotation.z=-Math.PI/2+.1;
/* Netuno: torres de dias */
const Ne=mk('net'),nc=puff(Ne,40,[0x2f6fe0,0x4a9af0,0x1f4ab8,0x9ad8ff]);const pgT=canv(64,256,g=>{for(let i=0;i<32;i++){g.fillStyle=i%2?'#ffffff':'#c4cfe8';g.fillRect(0,i*8,64,8)}});const TW=[[176,0xb0a090],[117,0xf0b850],[1.03,0xd06038],[.41,0xe8a468],[.44,0xf0d898],[.72,0x7adce0],[.67,0x3f7ff0]].map(([d,c],i)=>{const g=new T.Group(),h=Math.max(.05,d*.0165),x=i<2?[-.98,-.3][i]:.2+(i-2)*.245,w=i<2?.46:.2;const t=pgT.clone();t.repeat.set(1,Math.max(.12,h*.55));t.needsUpdate=true;const q=new T.Mesh(new T.BoxGeometry(w,1,w),new T.MeshStandardMaterial({map:t,roughness:.8}));q.castShadow=true;g.add(q);const b=el(M(c,.6),0,0,0,i<2?.23:.1,undefined,undefined,g);g.position.set(x,.1,.2);Ne.add(g);return{g,q,b,h,w,i}});{const q=rb(M(0x1c2a6a,.5),2.7,.14,1.0,.05,0,.02,.2,Ne)}
/* Terra: quintal */
const Te=mk('terra');gnd(Te,0x6aa84c,.4,0,9);mts(Te,[0x5f9a68,0x7fb088,0x4f8a60],9,44,4);{const h=new T.Group();h.position.set(-1.5,0,-4.6);h.rotation.y=.25;h.scale.setScalar(1.15);Te.add(h);rb(M(0xffd9a0,.85),2.4,1.8,1.7,.05,0,.9,0,h);const f=new T.Mesh(new T.ConeGeometry(1.9,1.1,4),M(0xe0563a,.7));f.rotation.y=Math.PI/4;f.scale.z=.85;f.position.y=2.35;f.castShadow=true;h.add(f);rb(wood,.5,1.0,.06,.02,.3,.5,.87,h);rb(M(0x8fd4ff,.2,{emissive:0xffc860,emissiveIntensity:.35}),.5,.5,.06,.02,-.6,1.0,.87,h);for(let i=0;i<8;i++){const g=new T.Group(),s=.8+.7*h2(i,3),t=cy(wood,g);t.scale.set(s*.13,s*1.5,s*.13);t.position.y=s*.75;for(let k=0;k<6;k++){const a=k*2.4,r=k?.42*s:0,q=new T.Mesh(new T.IcosahedronGeometry(1,1),M([0x3f9a3c,0x5db84a,0x2f7d3a,0x7bc94f][(i+k)%4],.85,{flatShading:true}));q.position.set(Math.cos(a)*r,s*(1.75+.12*(k%3)+(k?0:.4)),Math.sin(a)*r);q.scale.set(s*.62,s*.52,s*.6);q.castShadow=true;g.add(q)}g.position.set((i%2?1:-1)*(2.0+h2(i,5)*3)+(i%2?0:-1.4),0,-3-h2(i,6)*6);Te.add(g)}for(let i=0;i<40;i++){const x=(h2(i,81)-.5)*7,z=1.5-h2(i,82)*5;link(cy(M(0x4f9a3c,.8),Te),V(x,0,z),V(x,.18,z),.012);el(M([0xff5a7a,0xffd23d,0xffffff,0xb07af0][i%4],.6),x,.2,z,.05,.035,.05,Te)}}
const duck=new T.Group();S.add(duck);{const y=M(0xffd21f,.35,{emissive:0x7a5a00,emissiveIntensity:.35}),r=M(0xff7a1a,.4);el(y,0,.1,0,.2,.13,.14,duck);el(y,.12,.29,0,.1,.1,.095,duck);el(r,.23,.28,0,.055,.025,.05,duck);el(pu,.17,.33,.075,.016,.016,.01,duck);const q=new T.Mesh(new T.ConeGeometry(.07,.16,12),y);q.position.set(-.19,.17,0);q.rotation.z=.9;duck.add(q)}
const CF={me:[0x05040c,0x1a1420,2.0,.5,0xfff2d8,4.2,3.4,4.6,3.0,0xc8b8b0,0x7a5a48,.75,.2,[0x2a2028,18,70]],
mb:[0x03031a,0x0a0c30,2.2,.9,0xffecc8,4.6,8,1.3,2.2,0x5a68b0,0x1a1840,.42,.1,[0x03031a,60,200]],
esp:[0x03031a,0x101440,2.0,1.1,0xfff0d8,2.2,-3.6,4,5,0xa8b8ff,0x3a3a80,.7,.2,[0x03031a,60,200]],
vn:[0xe88a28,0xffe09a,0,0,0xffe8b0,3.0,-4.2,4.2,4.4,0xfff0b0,0xd07828,1.1,.26,[0xf8c868,10,36]],
ma:[0xb8785a,0xf4cba0,0,0,0xfff0dc,2.9,-3.2,6,5,0xffe4c8,0x9a4a2c,1.0,.26,[0xe8b48c,14,48]],
ju:[0x5a9ad0,0xffe4b8,0,0,0xfff0d0,3.0,-3.2,7,5,0xfff0dc,0xd08050,1.15,.3,[0xf6cfa0,10,34]],
jn:[0x08061e,0x3a1c40,2.4,.8,0x9a90ff,1.2,-3.2,7,5,0x7a68c0,0x40203a,.75,.14,[0x34203e,10,34]],
sa:[0x05041a,0x1c1238,2.0,1.0,0xfff0d0,3.3,-4,3.6,5,0xc8b8ff,0x3a2a50,.65,.18,[0x05041a,60,200]],
ur:[0x01060e,0x06222e,1.2,.2,0x7ad0e8,.6,-3.4,6,5,0x3a90a8,0x06202a,.55,.1,[0x052430,6,26]],
ug:[0x03031a,0x0a1840,2.0,.9,0xf4ffff,4.4,-8,.5,1.6,0x5a90b0,0x102040,.3,.07,[0x03031a,60,200]],
ne:[0x103a9a,0x58b0f4,0,0,0xe8f6ff,2.8,-3.4,6,5,0xb8e0ff,0x1a3a98,1.05,.34,[0x3f8ae0,9,32]],
te:[0x4a98e0,0xffe0c0,0,0,0xfff0cc,3.2,-3.2,6.5,5,0xf4ffe8,0x6a9a50,1.0,.28,[0xf0e4d0,18,60]]};
const E_={happy:{b:.012,r:.0,w:.16,s:.055,e:1},smug:{b:-.01,r:.12,w:.14,s:.05,e:.86},shock:{b:.05,r:.1,w:.1,s:-.01,e:1.13},worry:{b:.03,r:-.38,w:.12,s:-.05,e:1.05},flat:{b:-.025,r:0,w:.1,s:-.004,e:.72},angry:{b:-.03,r:.42,w:.13,s:-.02,e:.92}};
/* b = tamanho da barba */
const SH=[
{s:'merc',m:'me',k:'sol',c:[-.5,1.5,7.6,.1,2.0,0],d:[-.2,1.4,6.8,.1,2.05,0],p:'panic',x:'shock',nN:1,b:.75,zx:-.1},
{s:'merc',m:'me',k:'rel',c:[.5,1.9,9.2,0,1.95,0],d:[.2,1.8,8.4,0,1.95,0],p:'cheeks',x:'worry',N:[.92,2.7,.3,.85],b:.75,zx:-.45,look:[.6,.6]},
{s:'merc',m:'me',k:'foge',c:[-.6,1.7,9.0,0,1.8,0],d:[0,1.6,8.4,0,1.8,0],p:'run',x:'happy',nN:1,b:.8},
{s:'mbola',m:'mb',k:'bola',c:[0,2.4,12.4,0,2.15,0],d:[0,2.2,11.6,0,2.1,0],p:'run',x:'smug',N:[-1.1,3.3,.6,.62],b:.8},
{s:'merc',m:'me',k:'bolos',c:[.3,2.1,7.4,0,1.7,0],d:[.1,2.0,6.7,0,1.7,0],p:'bolos',x:'shock',nN:1,b:.95,look:[0,-.6]},
{s:'orb',m:'esp',k:'orb',c:[0,4.6,9.4,0,.1,0],d:[0,4.0,8.8,0,.1,0],N:[-.95,1.75,1.2,.62]},
{s:'venus',m:'vn',k:'oeste',c:[.5,1.8,9.0,-.05,1.85,0],d:[.2,1.7,8.3,-.05,1.85,0],p:'pointL',x:'shock',nN:1,b:1.05,zx:.55,look:[-.8,.5]},
{s:'venus',m:'vn',k:'oeste',c:[-.4,1.8,10.2,-.05,2.0,0],d:[0,1.7,9.6,-.05,2.0,0],p:'shrug',x:'worry',N:[.98,2.95,.3,.8],b:1.1,zx:.72,look:[-.6,.5]},
{s:'venus',m:'vn',k:'cep',c:[.6,1.7,6.6,.02,1.35,0],d:[.25,1.6,5.8,.02,1.4,0],p:'hips',x:'smug',nN:1,b:1.3,look:[.2,-.7]},
{s:'marte',m:'ma',k:'cama',c:[-.7,2.5,10.2,.05,1.7,0],d:[-.2,2.3,9.4,.05,1.7,0],p:'held',x:'smug',N:[.95,2.75,.4,.85],b:1.0,look:[.5,.4]},
{s:'marte',m:'ma',k:'cama',c:[.6,2.2,7.2,-.05,1.65,0],d:[.2,2.1,6.3,-.05,1.7,0],p:'held',x:'happy',nN:1,b:1.0},
{s:'jup',m:'ju',k:'vira',c:[-.5,1.8,8.6,0,1.9,0],d:[-.1,1.7,7.8,0,1.9,0],p:'panic',x:'happy',nN:1,b:1.15,look:[.3,.6]},
{s:'jup',m:'ju',k:'gira',c:[.4,1.7,10.0,0,2.1,0],d:[0,1.6,9.4,0,2.1,0],p:'shrug',x:'worry',N:[-.95,1.5,.5,.85],b:1.15,zx:.3,look:[0,.9]},
{s:'jup',m:'ju',k:'band',c:[.4,2.1,7.2,0,1.6,0],d:[.1,2.0,6.4,0,1.65,0],p:'band',x:'shock',nN:1,b:.42,look:[0,-.5]},
{s:'sat',m:'sa',k:'anel',c:[0,1.5,13.6,0,.05,0],d:[0,2.1,12.4,0,.05,0],N:[-1.0,1.62,1.4,.7]},
{s:'ura',m:'ur',k:'luz',c:[-.3,1.8,7.8,0,1.8,0],d:[0,1.7,7.0,0,1.8,0],p:'lant',x:'worry',nN:1,b:1.2,lp:1,look:[.5,.2]},
{s:'urag',m:'ug',k:'polo',c:[0,.5,11.6,.1,.1,0],d:[0,.35,10.8,.1,.1,0],p:'hug',x:'worry',N:[-1.0,1.55,1.0,.66],b:1.0,lp:1},
{s:'ura',m:'ur',k:'pilha',c:[.3,1.8,6.8,0,1.75,0],d:[.1,1.8,5.8,0,1.8,0],p:'lant',x:'shock',nN:1,b:1.2,lp:1,look:[.3,-.4]},
{s:'net',m:'ne',k:'torres',c:[.3,1.9,11.0,0,1.25,0],d:[0,1.7,10.4,0,1.25,0],N:[.85,2.75,.4,.9]},
{s:'terra',m:'te',k:'casa',c:[-.4,1.7,8.0,.02,1.65,0],d:[0,1.6,6.9,.02,1.7,0],p:'cheeks',x:'worry',nN:1,b:1.42},
{s:'terra',m:'te',k:'fim',c:[.4,1.8,7.4,0,1.75,0],d:[0,1.8,6.5,0,1.8,0],p:'you',x:'smug',N:[-.8,2.0,.3,.7],b:1.42}];
const st=L.map((l,i)=>i?l.t-.12:0);st.push(D.frames/D.fps);
const big=(s,y,k,c='#ffd23d',fs=84,x=W/2)=>{if(k<=0)return;o.save();o.translate(x,y);o.scale(k,k);txt(s,0,0,`900 ${fs}px Poppins`,c,20);o.restore()};
const mc=(A,B,k)=>A.map((v,j)=>[0,1,4,9,10].includes(j)?cc(v,B[j],k):j==13?[cc(v[0],B[13][0],k),mix(v[1],B[13][1],k),mix(v[2],B[13][2],k)]:mix(v,B[j],k));
const nuv=(arr,t,vx,lo=0)=>arr.forEach((g,j)=>{const z=.6-h2(j,3)*15,w=20;g.position.set(wrap((h2(j,1)-.5)*w+t*vx*(1+.5*h2(j,5)),w),lo-h2(j,2)*(1.6-z*.10)-(z>-1.5?.5:0),z);g.scale.setScalar(.8+1.2*h2(j,4))});
window.draw=(f,cover)=>{const t=f/D.fps;let i=0;while(i<SH.length-1&&t>=st[i+1])i++;const s=SH[i],a=t-st[i],du=st[i+1]-st[i],u=cl(a/du),k=s.k,sc=s.s,env=(D.env[f]||0)*.6+(D.env[f+1]||0)*.4,e=u*(1.6-.6*u);
 for(const n in sets)sets[n].visible=n==sc;const talkZ=L[i].w=='z'&&t>=L[i].t-.03&&t<L[i].t+L[i].d,talkN=L[i].w=='n'&&t>=L[i].t-.03&&t<L[i].t+L[i].d;
 const cp=s.c.map((v,j)=>mix(v,s.d[j],e)),po=V(cp[0],cp[1],cp[2]),lo=V(cp[3],cp[4],cp[5]);po.sub(lo).multiplyScalar(1.16).add(lo);po.lerp(lo,.14*Math.exp(-a*7));
 const sk=(i==0?.05*Math.exp(-a*3):0);po.x+=Math.sin(t*61)*sk+Math.sin(t*.9)*.02;po.y+=Math.cos(t*53)*sk;cam.position.copy(po);cam.lookAt(lo);cam.updateMatrixWorld();sky.position.copy(cam.position);
 /* noite de Jupiter: h = hora do dia, 0 a 1 claro */
 let hr=.25,ng=0;if(sc=='jup'){hr=k=='vira'?mix(.3,.78,ss(.28,.66,u)):k=='gira'?.2+a/3.2:.45+a/2.4;hr%=1;ng=ss(.44,.54,hr)*(1-ss(.94,1,hr))}
 let c=CF[s.m];if(ng>0)c=mc(CF.ju,CF.jn,ng);
 U.a.value.set(c[0]);U.b.value.set(c[1]);U.s.value=c[2];U.n.value=c[3];U.t.value=t;U.be.value=0;key.color.set(c[4]);key.intensity=c[5];key.position.set(c[6],c[7],c[8]);key.target.position.set(0,1,0);hemi.color.set(c[9]);hemi.groundColor.set(c[10]);hemi.intensity=c[11];S.environmentIntensity=c[12];S.fog=new T.Fog(c[13][0],c[13][1],c[13][2]);rim.color.set(sc=='merc'?0xffc070:c[1]);rim.intensity=sc=='merc'?2.4:1.6;lamp.intensity=.35+(s.lp?.8:0)+ng*.5;nl.distance=3;
 /* sol */
 SOL.visible=['merc','venus','jup'].includes(sc);solM.color.set(sc=='venus'?0xfff4d0:sc=='merc'?0xffc93a:0xffe08a);solG.color.set(sc=='jup'?0xffb060:sc=='merc'?0xff8a20:0xffc060);solG.opacity=sc=='merc'?1:.7;SOL.children[1].scale.setScalar(sc=='merc'?15:12);
 if(sc=='merc'){const lo_=k=='foge';SOL.position.set(lo_?4.4:k=='rel'?-3.2:3.4,lo_?2.6:9.4,-22);SOL.scale.setScalar((k=='sol'?1.25:1)*(1+.03*Math.sin(t*5)))}
 if(sc=='venus'){SOL.position.set(-3.6,(i==6?mix(2.2,6.0,ss(0,.7,u)):6.6),-20);SOL.scale.setScalar(.85)}
 if(sc=='jup'){const an=Math.PI*(hr/.5);SOL.position.set(-Math.cos(an)*4.6,1.0+Math.sin(an)*6.6,-20);SOL.visible=hr<.55;SOL.scale.setScalar(.62)}
 if(sc=='venus')nuv(vc,t,.25,.25);if(sc=='jup')nuv(jc,t,1.6,.2);if(sc=='ura')nuv(uc,t,.3,.2);if(sc=='net')nuv(nc,t,.7,-.5);
 PO.visible=k=='oeste';PO.position.set(-.62,.12,.35);PO.scale.setScalar(.82);PO.rotation.y=.06*Math.sin(t);
 Me.position.x=k=='foge'?t*1.5%1+a*1.4-2:0;
 if(sc=='mbola'){MB.rotation.set(0,0,0);MB.rotateOnAxis(V(0,0,1),-a*.13)}
 if(sc=='orb'){const an=.6-ss(.02,.8,u)*4*Math.PI,X=q=>V(Math.cos(q)*1.28,0,-Math.sin(q)*1.28);oM.position.copy(X(-an));oM.rotation.y=an*.5;oT.forEach((q,j)=>{const b=an+j*.055;q.visible=b<.6;q.position.copy(X(-b));q.scale.setScalar(.045*(1-j/46));q.material.opacity=1-j/46})}
 if(sc=='marte'){RV.position.set(i==9?-1.55:1.75,0,-2.6);RV.rotation.y=i==9?.5:-.45;RV.scale.setScalar(1.0);RV.position.y=.02*Math.abs(Math.sin(t*3))}
 BD.visible=k=='cama';if(BD.visible)BD.position.set(-.1,0,0);
 if(sc=='sat'){saP.rotation.y=t*1.3;const p=rgG.attributes.position;for(let j=0;j<p.count;j++){const x=saB[j*3],y=saB[j*3+1],r=Math.hypot(x,y),th=Math.atan2(y,x);p.setZ(j,.055*Math.sin(r*22-th*2-t*5)*ss(.3,.6,u))}p.needsUpdate=true;rgG.computeVertexNormals()}
 if(sc=='urag'){ugP.rotation.y=t*.9}
 if(sc=='net')TW.forEach(w=>{const g=w.i<2?ss(.02+w.i*.12,.42+w.i*.12,u):ss(.42+w.i*.02,.5+w.i*.02,u),h=Math.max(.001,w.h*g);w.q.scale.y=h;w.q.position.y=h/2;w.b.position.y=h+(w.i<2?.2:.1);w.g.visible=g>.01});
 duck.visible=k=='anel';if(duck.visible){const an=-1.95+a*.24,v=V(Math.cos(an)*1.72,.03+.05*Math.sin(t*4),-Math.sin(an)*1.72);v.applyEuler(saG.rotation);duck.position.copy(v);duck.rotation.set(.3,an+1.57,-.1);duck.scale.setScalar(.85)}
 /* ze */
 Z.visible=!!s.p;N.visible=!s.nN;if(N.visible){N.position.set(s.N[0],s.N[1],s.N[2]);N.scale.setScalar(s.N[3])}
 Z.scale.setScalar(1);Z.rotation.set(0,0,0);Z.position.set(s.zx||0,.02,0);
 const air=['venus','jup','ura'].includes(sc),walk=k=='foge'||k=='bola',bed=k=='cama';if(air){Z.position.y=.04+Math.sin(t*2.2)*.05;Z.rotation.z=Math.sin(t*1.6)*.03}
 if(k=='foge'){Z.rotation.y=-.75;Z.position.y+=Math.abs(Math.sin(t*7))*.06}
 if(k=='bola'){Z.scale.setScalar(.72);Z.position.set(-.12,2.27+Math.abs(Math.sin(t*7))*.04,0);Z.rotation.y=-.7}
 if(k=='polo'){Z.scale.setScalar(.42);Z.position.set(1.1,.1-.09,.1);Z.rotation.z=-Math.PI/2+.1+Math.PI*0;Z.rotation.y=0}
 if(bed)Z.position.set(-.1,.34,-.42);
 {let x=E_[s.x||'flat'],p=P[s.p||'idle'];
  if(k=='vira'&&u>.5){x=E_.shock}if(k=='vira'&&u<.4)p=P.shrug;if(k=='fim'&&u<.22)p=P.hips;if(k=='fim'&&u>.8)x=E_.happy;if(k=='casa'&&a>2.0){x=E_.happy;p=P.shrug}if(k=='casa'&&a>3.0)p=P.point;if(k=='bolos'&&u>.45)x=E_.happy;if(k=='band'&&u>.6)x=E_.worry;if(k=='cama'&&i==9&&u<.3)x=E_.happy;
  const en=i?ss(0,.16,a):1;p=p.map((q,j)=>Array.isArray(q)?q.map((v,m)=>mix(P.idle[j][m],v,.35+.65*en)):q);
  if(walk){const w=Math.sin(t*7)*.28;p=p.map((q,j)=>j==1?[q[0],q[1]+w*.4,q[2]+w]:j==3?[q[0],q[1]-w*.4,q[2]-w]:q)}
  arms(p,t,k=='sol'||k=='band');const br=Math.sin(t*2.4)*.012;body.scale.set(1-br*.5,1+br,1);HD.position.y=1.72+br*1.5+(talkZ?env*.03:0);
  let lk=s.look||[0,0];if(k=='vira'&&u>.5)lk=[0,.8];if(k=='cama'&&i==9)lk=[.5,.5];if(k=='cep'&&u>.6)lk=[0,.05];if(k=='gira')lk=[-Math.cos(Math.PI*hr*2)*.6,.8];
  HD.rotation.set(-lk[1]*.2+(talkZ?Math.sin(t*6)*.025:0),lk[0]*.4+Math.sin(t*1.1)*.03,Math.sin(t*1.7)*.03);
  LG.forEach(l=>{const w=walk?Math.sin(t*7+l.s*1.57)*.3:air?Math.sin(t*3+l.s*1.57)*.06:0,q=walk?Math.max(0,Math.cos(t*7+l.s*1.57))*.16:0;link(l.a,V(l.s*.18,.5,0),V(l.s*.2,.16+q,.02+w),.145);l.b.position.set(l.s*.21,.09+q,.07+w)});
  const bl=i==0?1:(t*.37+.13)%1<.045||(t*.61+.4)%1<.03?.1:1;eyes.forEach(([g,q])=>{g.scale.y=x.e*bl;g.scale.x=mix(1,x.e,.5);q.position.set(lk[0]*.045,lk[1]*.045,0)});brows.forEach((q,j)=>{const m=j?1:-1;q.position.y=.215+x.b+(talkZ?env*.012:0);q.rotation.z=Math.PI/2+m*x.r});
  mouth(x.w*(talkZ?1-env*.18:1),x.s,talkZ?.012+env*.11:x==E_.shock?.06:x==E_.happy?.045:0);ball.scale.setScalar(.055*(1+.12*Math.sin(t*8)));cheek.forEach(q=>q.visible=false);scf.visible=false;CAP.visible=bed;HG.visible=!bed;hel.visible=gl.visible=!bed;
  if(s.b)beard(s.b*(k=='cep'?mix(.85,1,pop(a*1.5)):1),t,bed?.9:1.06);else BB.visible=false;
  CS.visible=k=='cep';if(CS.visible){CS.position.set(-.02,-1.02,.72);CS.scale.setScalar(1.25*pop(a-.15));CS.rotation.z=.04*Math.sin(t*3)}
  K1.visible=K2.visible=k=='bolos';K1.position.set(-.78,1.0,.66);K2.position.set(.78,1.0,.66);K1.scale.setScalar(pop(a+.1));K2.scale.setScalar(1.05*pop(a-.3));
  TR.visible=k=='band';TR.position.set(0,.95,.86);TR.rotation.z=Math.sin(t*9)*.05;TR.scale.setScalar(1.05);
  nl.position.set(0,0,.5)}
 /* relogio */
 CK.visible=['sol','rel','vira','cama','casa'].includes(k);if(CK.visible){const pp={sol:[.95,.52,.7,1.05],rel:[.6,.55,.9,1.0],vira:[.92,1.35,.5,.8],cama:[i==9?1.15:-1.05,i==9?.5:.55,i==9?.7:.9,.95],casa:[-.86,.5,.5,.8]}[k];CK.position.set(...pp.slice(0,3));CK.scale.setScalar(pp[3]);const rg=k=='sol'||k=='casa'||k=='cama'&&i==10&&u>.7;CK.rotation.set(-.06,pp[0]>0?-.25:.25,rg?Math.sin(t*46)*.07:0);if(k=='vira')CK.position.y+=Math.sin(t*3)*.06;const sp=k=='vira'?-14:k=='sol'?-9:-2.2;hM.rotation.z=t*sp;hH.rotation.z=t*sp/12-1}
 /* lanterna */
 const pwr=k=='pilha'?(u<.5?1:u<.66?(Math.sin(t*50)>0?.8:.1):0):k=='luz'?(a<.25?0:a<.45?(Math.sin(t*60)>0?1:0):1):0;FLN.visible=sc=='ura';if(FLN.visible){FLN.position.set(.55+(s.zx||0),1.02,.72);FLN.rotation.set(0,0,-.28+Math.sin(t*1.8)*.1);beamM.opacity=.3*pwr;FLN.userData.l.material.color.set(pwr>.2?0xfff6d0:0x4a4636);lamp.intensity=.5+1.6*pwr}
 if(N.visible){nl.intensity=.4;N.position.y+=Math.sin(t*2.3)*.045;N.lookAt(cam.position.x*.6,cam.position.y,cam.position.z);N.rotation.z+=Math.sin(t*1.9)*.07;nb.forEach((q,j)=>{const v=talkN?.02+env*.075*(.5+.5*Math.sin(t*31+j*1.7)):.012;q.scale.set(.02,v,.012)});const q=(t*.43)%1<.04?.15:1;ne.forEach(m=>m.scale.y=.045*q)}else nl.intensity=0;
 R.render(S,cam);o.drawImage(R.domElement,0,0,W,H);
 const vg=o.createRadialGradient(W/2,H*.45,H*.3,W/2,H*.5,H*.72);vg.addColorStop(0,'rgba(5,3,25,0)');vg.addColorStop(1,'rgba(5,3,25,.34)');o.fillStyle=vg;o.fillRect(0,0,W,H);
 if(cover){txt(cover[0],W/2,1420,`900 ${cover[2]||140}px Poppins`,'#fff',30);txt(cover[1],W/2,1612,`900 ${cover[3]||150}px Poppins`,'#ffd23d',32);return}
 if(t<3.7)qbox(t,t<.3?mix(.9,1,ss(0,.3,t)):1-ss(3.5,3.7,t)*.999);
 const PL={1:['MERCÚRIO','#8a6a58',3.75-st[1]],3:['FUGINDO DO AMANHECER','#8a6a58',.1],5:['1 DIA = 2 ANOS','#8a6a58',.1],6:['VÊNUS','#c4622a',.1],9:['MARTE','#b04a28',.1],11:['JÚPITER','#a8603a',.1],14:['SATURNO','#a07a30',.1],15:['URANO','#1f7f98',.1],16:['POLO DE URANO','#1f7f98',.1],18:['NETUNO E A CONTA FINAL','#1f4ab8',.1],19:['SEGUE O ZÉ','#ff3d5a',2.0],20:['CONTA NOS COMENTÁRIOS','#ff3d5a',1.2]}[i];
 if(PL)pill(PL[0],270,pop(a-PL[2])*(i==19?1+.03*Math.sin(t*7):1),PL[1],PL[0].length>17?52:PL[0].length>10?62:78);
 if(i==1)big(Math.round(176*ss(.18,.75,u))+' dias',475,pop(a-.6),'#ffd23d',130);
 if(i==3)big('menos de 4 km/h',420,pop(a-1.5),'#ffd23d',92);
 if(i==5)big('volta '+(u<.42?1:2),465,pop(a-.3),'#ffd23d',110);
 if(i==7){big('117 dias',300,pop(a-1.9),'#ffd23d',130);big('de um amanhecer ao outro',385,pop(a-2.2),'#fff',54)}
 if(i==9)big('24 h 40 min',465,pop(a-1.3),'#ffd23d',112);
 if(i==12)big('9 h 55 min',330,pop(a-.6),'#ffd23d',120);
 if(i==14)big('10 h 33 min',465,pop(a-.9),'#ffd23d',112);
 if(i==16)big('+ de 20 anos no escuro',430,pop(a-1.0),'#5cf2ff',72);
 if(i==18){lab('176',-.98,3.0,.2,pop(a-du*.42),'#ffd23d',-105);lab('117',-.3,2.03,.2,pop(a-du*.52),'#ffd23d',-105);lab('os outros 5',.7,.25,.3,pop(a-du*.6),'#5cf2ff',-52)}
 captions(i,t)};
window.shots=st;draw(0);window.ready=true;
