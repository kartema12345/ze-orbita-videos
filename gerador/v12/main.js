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
function qbox(a,k){o.save();o.translate(W/2,262);o.scale(k,k);o.shadowColor='rgba(5,3,25,.45)';o.shadowBlur=30;o.shadowOffsetY=10;o.fillStyle='#fff';o.beginPath();o.roundRect(-450,-118,900,300,48);o.fill();o.shadowColor='transparent';o.fillStyle='#ff3d5a';o.beginPath();o.roundRect(-255,-165,510,88,44);o.fill();o.textAlign='center';o.fillStyle='#fff';o.font='800 46px Poppins';o.fillText('PERGUNTA DO DIA',0,-104);o.fillStyle='#1c1440';o.font='900 72px Poppins';o.fillText('E se o asteroide dos',0,36);o.fillText('dinos caísse hoje?',0,130);o.restore()}
const canv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;return t};
const inst=(g,m,l,p)=>{const q=new T.InstancedMesh(g,m,l.length),d=new T.Object3D();l.forEach((e,i)=>{d.position.set(e[0],e[1],e[2]);d.scale.set(e[3],e[4]??e[3],e[5]??e[3]);d.rotation.set(e[6]||0,e[7]||0,e[8]||0);d.updateMatrix();q.setMatrixAt(i,d.matrix);if(e[9]!==undefined)q.setColorAt(i,new T.Color(e[9]))});q.castShadow=q.receiveShadow=true;q.frustumCulled=false;p.add(q);return q};

/* V12: e se o asteroide dos dinossauros caisse hoje */
Object.assign(P,{ergue:[[-.6,.86,.1],[-.42,.66,.24],[.74,1.2,.12],[.9,1.72,.24],0,0],olhaL:[[-.58,.78,.06],[-.5,.52,.26],[.66,.92,.3],[.62,1.12,.62],0,0],surf:[[-.72,1.1,.05],[-1.05,1.22,.12],[.72,1.1,.05],[1.05,1.3,.12],0,0],aperta:[[-.5,.8,.3],[-.2,1.0,.56],[.5,.8,.3],[.2,1.0,.56],0,0],aponta2:[[-.62,1.3,.1],[-.8,1.82,.2],[.62,1.3,.1],[.8,1.82,.2],1,1]});
const redM=M(0xf0324a,.4),whi=M(0xf6f7ff,.4),dk=M(0x2b2f42,.5),yel=M(0xffc81f,.5),wood=M(0x9a5f38,.8),pink=M(0xf5a0a8,.6),couro=M(0xa4552a,.6),couro2=M(0x7a3a1c,.6);
const poly=q=>{q.computeVertexNormals();return q},bas=(c,o={})=>new T.MeshBasicMaterial({color:c,toneMapped:false,...o});
/* luva */
const GLV=new T.Group();S.add(GLV);{el(couro,0,.02,0,.27,.27,.13,GLV);for(let i=0;i<4;i++){const q=new T.Mesh(new T.CapsuleGeometry(.062,.2,6,12),couro);q.position.set(-.05+i*.095,.29-Math.abs(i-1.2)*.025,.01);q.rotation.z=.12-i*.12;q.castShadow=true;GLV.add(q)}const t=new T.Mesh(new T.CapsuleGeometry(.07,.17,6,12),couro);t.position.set(-.27,.16,.03);t.rotation.z=.55;t.castShadow=true;GLV.add(t);el(couro2,.02,.03,.075,.18,.18,.075,GLV);for(let i=0;i<3;i++)link(cy(couro2,GLV),V(-.24,.18+i*.07,.05),V(-.07,.18+i*.08,.05),.015)}
/* asteroide */
const rockG=(d,n,se,am)=>{const g=new T.IcosahedronGeometry(1,d),a=g.attributes.position,C=[],K=[...Array(n)].map((_,i)=>{const u=h2(i,se)*2-1,h=h2(i,se+1)*6.283,r=Math.sqrt(1-u*u);return[V(r*Math.cos(h),u,r*Math.sin(h)),.16+.3*h2(i,se+2)**2]});const p=V(0,0,0);for(let i=0;i<a.count;i++){p.fromBufferAttribute(a,i).normalize();let r=1+(fb(p.x*1.3+se,p.y*1.3+3,p.z*1.3+7,5)-.5)*am,s=.75+.5*(fb(p.x*5+se,p.y*5,p.z*5+2,3)-.5);for(const[k,w]of K){const q=p.distanceTo(k)/w;if(q<1.4){r+=q<1?(q*q-1)*.32*w+.07*w:.07*w*(1-(q-1)/.4);if(q<1)s*=.72+.28*q}}a.setXYZ(i,p.x*r*1.12,p.y*r*.92,p.z*r);C.push(s,s,s)}g.setAttribute('color',new T.Float32BufferAttribute(C,3));return poly(g)};
const aG=rockG(28,16,5,.62),AST=new T.Group();S.add(AST);const aM=M(0x8a6656,.95,{fog:false,vertexColors:true,emissive:0xff4a10,emissiveIntensity:0});const aMesh=new T.Mesh(aG,aM);aMesh.castShadow=aMesh.receiveShadow=true;AST.add(aMesh);
const AT=[...Array(16)].map((_,i)=>glow(i<5?0xffd890:0xff7a28,1,S));AT.forEach(q=>q.material.fog=false);
/* mirante */
const Mi=mk('mir');const mG=gnd(Mi,0xd89a4a,.55,0,31);
const tuf=inst(new T.ConeGeometry(.5,1,5),M(0xffffff,.9),[...Array(330)].map((_,i)=>{const z=1.2-h2(i,2)*15,x=(h2(i,1)-.5)*(7+Math.abs(z)*1.4),s=.1+.16*h2(i,3);return[x,s*.7+(Math.hypot(x,z)<3.2?0:.05),z,s*.34,s*2.1,s*.34,(h2(i,4)-.5)*.5,0,(h2(i,5)-.5)*.6,[0xf2c84a,0xe8a838,0xd8d060,0xc88a3a][i%4]]}),Mi);
const rkM=[];{const f=(z,h,s,c,w)=>{const g=new T.PlaneGeometry(100,h,120,12),a=g.attributes.position;for(let i=0;i<a.count;i++){const x=a.getX(i),v=(a.getY(i)+h/2)/h,n=fb(x*w+s,2.1,s,4),pk=Math.pow(ss(.4,.58,n),1.2);a.setY(i,v*h*(.22+.95*pk+.06*n));a.setZ(i,-v*1.5+fb(x*.8,v*4,s,3)*1.6)}const m=M(c,.95,{flatShading:true}),q=new T.Mesh(poly(g),m);q.position.set(0,-.3,z);Mi.add(q);rkM.push(m)};f(-20,4.4,3.3,0xc0563a,.16);f(-33,6,8.1,0x9a5a88,.1)}
const wnM=new T.MeshStandardMaterial({color:0xffffff,roughness:.6,map:canv(64,128,g=>{g.fillStyle='#6a6f9a';g.fillRect(0,0,64,128);for(let y=0;y<10;y++)for(let x=0;x<5;x++){g.fillStyle=h2(x,y)>.45?'#ffe7a0':'#4a4f7a';g.fillRect(5+x*12,6+y*12,7,7)}})});
const CI=new T.Group();Mi.add(CI);for(let i=0;i<11;i++){const w=.55+.4*h2(i,2),h=.9+2.0*h2(i,3),q=new T.Mesh(BG,wnM);q.scale.set(w,h,w);q.position.set(-3.4+i*.72,h/2-.1,-14-h2(i,4)*1.5);CI.add(q)}
/* churrasqueira */
const GR=new T.Group();Mi.add(GR);const carM=M(0xb0402a,.55);{const q=new T.Mesh(new T.CylinderGeometry(.4,.4,.95,28,1,false,Math.PI/2,Math.PI),M(0xd8303a,.35,{side:2}));q.rotation.z=Math.PI/2;q.rotation.x=0;q.position.y=.82;q.castShadow=true;GR.add(q);rb(dk,1.0,.05,.78,.02,0,.83,0,GR);for(let i=0;i<9;i++)link(cy(M(0xb8bcc8,.3,{metalness:.7}),GR),V(-.44+i*.11,.87,-.36),V(-.44+i*.11,.87,.36),.012);for(const x of[-.36,.36])for(const z of[-.24,.24])link(cy(dk,GR),V(x*1.25,0,z*1.25),V(x,.6,z),.03);for(let i=0;i<3;i++){const c=new T.Mesh(new T.CapsuleGeometry(.075,.3,8,14),carM);c.rotation.x=Math.PI/2;c.position.set(-.28+i*.28,.96,0);c.castShadow=true;GR.add(c)}}const brs=glow(0xff6a20,1.3,GR,0,.9,.2,.5);
const SUN=new T.Group();S.add(SUN);{const q=new T.Mesh(SG,bas(0xfff2c0,{fog:false}));SUN.add(q);glow(0xffd080,5,SUN,0,0,-1,.75).material.fog=false}
const DOM=new T.Group();S.add(DOM);const d1=glow(0xffb050,1,DOM,0,0,0,1),d2=glow(0xfff0d0,.5,DOM,0,0,.5,1),d3=new T.Mesh(SG,bas(0xffd890,{fog:false}));d1.material.fog=d2.material.fog=false;DOM.add(d3);
/* particulas */
const PT=[...Array(130)].map(()=>{const q=new T.Sprite(new T.SpriteMaterial({map:glowT,transparent:true,depthWrite:false,toneMapped:false}));S.add(q);return q});
const SK=[...Array(34)].map(()=>{const g=new T.Group();S.add(g);const a=new T.Mesh(new T.ConeGeometry(.045,1.5,8),bas(0xffa040,{transparent:true,opacity:.75,blending:T.AdditiveBlending,depthWrite:false,fog:false}));a.position.y=.75;g.add(a);const b=new T.Mesh(new T.DodecahedronGeometry(.075,0),bas(0xffe0a0,{fog:false}));g.add(b);return g});
const SM=[...Array(26)].map(()=>{const q=new T.Sprite(new T.SpriteMaterial({map:glowT,transparent:true,depthWrite:false,color:0x2a2226}));S.add(q);return q});
/* comparacao com o Everest */
const Mo=mk('monte');gnd(Mo,0x7ab06a,.35,0,44);const everest=(()=>{const g=new T.ConeGeometry(2.5,3.1,64,40,true),a=g.attributes.position,C=[];for(let i=0;i<a.count;i++){const x=a.getX(i),y=a.getY(i)+1.55,z=a.getZ(i),v=y/3.1,an=Math.atan2(z,x),rd=.72+.55*fb(Math.cos(an)*2.2+4,Math.sin(an)*2.2+4,v*2.2,5),n=fb(x*2.2,y*2.2,z*2.2,4);a.setXYZ(i,x*rd,y,z*rd);C.push(...(v+(n-.5)*.8>.56?[.93,.96,1]:lm([.2,.2,.3],[.36,.32,.38],n*1.4)))}g.setAttribute('color',new T.Float32BufferAttribute(C,3));const q=new T.Mesh(poly(g),M(0xffffff,.9,{vertexColors:true,flatShading:true}));q.castShadow=q.receiveShadow=true;Mo.add(q);return q})();everest.position.set(-1.35,0,-3.2);everest.scale.set(.62,.76,.62);
/* globo */
const Gb=mk('globo');const land=(x,y,z)=>fb(x*1.7+4,y*1.7+2,z*1.7+6);
const eaT=ptex((x,y,z)=>{const n=land(x,y,z);let k=n>.5?lm([58,150,66],[186,160,96],(n-.5)*7):lm([16,70,165],[36,132,205],n*1.6);if(Math.abs(y)>.93)k=[240,246,255];return k});
const clT=ptex((x,y,z)=>{const c=cl((fb(x*2.2+9,y*6+1,z*2.2+2)-.5)*5);return[255*c,255*c,255*c]});clT.colorSpace=T.NoColorSpace;clT.wrapS=T.RepeatWrapping;
const GX=new T.Group();Gb.add(GX);const Ge=pl(eaT,GX),Gc=pl(null,GX,{color:0xffffff,alphaMap:clT,transparent:true,depthWrite:false});Gc.scale.setScalar(1.045);const Gg=glow(0x5aa8ff,5.4,Gb,0,0,-1.6,.5);
const ID=V(.42,.4,.82).normalize();
const FU=new T.Mesh(new T.SphereGeometry(1.065,80,60),new T.ShaderMaterial({transparent:true,depthWrite:false,toneMapped:false,uniforms:{th:{value:0},d:{value:ID},m:{value:clT},t:{value:0},op:{value:1},ho:{value:1},hc:{value:1}},vertexShader:'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec3 p;uniform vec3 d;uniform float th,t,op,ho,hc;uniform sampler2D m;void main(){float a=acos(clamp(dot(normalize(p),d),-1.,1.));vec2 uv=vec2(atan(p.z,p.x)/6.2832,asin(p.y)/3.1416+.5);float n=texture2D(m,uv*vec2(1.,1.)+vec2(t*.02,0.)).r;float e=th-a+(n-.4)*.35;float al=smoothstep(0.,.25,e);float hot=exp(-pow(e/.16,2.))*ho+exp(-a*a*7.)*hc;vec3 c=mix((vec3(.05,.04,.045)+n*.16)*(.35+1.1*max(0.,dot(normalize(p),normalize(vec3(.6,.6,.7))))),vec3(1.,.42,.08),clamp(hot,0.,1.));c+=vec3(1.,.9,.6)*exp(-a*a*40.)*hc;gl_FragColor=vec4(c,max(al*.96,clamp(hot,0.,1.)*step(.001,th))*op);
#include <colorspace_fragment>
}`}));GX.add(FU);
const RG=new T.Mesh(new T.TorusGeometry(1,.014,8,90),bas(0xfff0c0,{transparent:true,blending:T.AdditiveBlending}));Gb.add(RG);
const chk=(c,s)=>{const t=canv(128,128,g=>{g.strokeStyle=c;g.lineWidth=9;g.beginPath();g.arc(64,64,52,0,7);g.stroke();if(s){g.fillStyle=c;g.font='900 54px Poppins';g.textAlign='center';g.fillText(s,100,42)}});return new T.SpriteMaterial({map:t,transparent:true,depthTest:false,toneMapped:false})},cOk=chk('#5dff9a'),cQ=chk('#ffd23d','?');
const MP=[];{let i=0,j=0;while(MP.length<40){const x=(h2(j,3)-.5)*3.7,y=-2.0+h2(j,5)*3.75;j++;if(Math.hypot(x,y+.1)<1.45||MP.some(m=>Math.hypot(m.x-x,m.y-y)<.27))continue;const g=new T.Group(),q=new T.Mesh(aG,M(0xb09a88,.9,{vertexColors:true}));q.scale.setScalar(.085+.05*h2(j,7));g.add(q);const s=new T.Sprite(i%20==7?cQ:cOk);s.scale.setScalar(.34);g.add(s);g.userData={q,s};Gb.add(g);MP.push({x,y,g});i++}}
/* mar e onda */
const Ma=mk('mar');const wG=new T.PlaneGeometry(70,60,90,80);wG.rotateX(-Math.PI/2);wG.translate(0,0,-14);const wS=new T.Mesh(wG,M(0x0f5a6a,.28,{metalness:.1}));wS.receiveShadow=true;Ma.add(wS);
const WV=new T.Group();Ma.add(WV);{const wvG=new T.PlaneGeometry(1,1,120,44),cu=new T.CatmullRomCurve3([[0,7],[.25,4.2],[1.2,2.2],[3.0,1.1],[4.9,.9],[6.4,1.7],[7.0,3.0],[6.6,3.9]].map(([y,z])=>V(0,y,z))),a=wvG.attributes.position,C=[];for(let i=0;i<a.count;i++){const x=a.getX(i)*60,u=a.getY(i)+.5,p=cu.getPoint(u),n=fb(x*.5,u*5,2)-.5;a.setXYZ(i,x+n*.5,p.y*(1+.1*Math.sin(x*.45))+n*.5,p.z+n*.9+Math.sin(x*.35)*.6);const s=.5+.5*Math.sin(u*52+n*10);let c=lm([.02,.13,.2],[.08,.5,.46],u*1.1+n*.3);c=lm(c,[1,.95,.88],ss(.8,.97,u+n*.25)+.2*s*ss(.15,.6,u));C.push(...c)}wvG.setAttribute('color',new T.Float32BufferAttribute(C,3));WV.add(new T.Mesh(poly(wvG),M(0xffffff,.25,{vertexColors:true,side:2})));inst(SG,M(0xfff6ea,.9),[...Array(420)].map((_,i)=>{const x=(i/419-.5)*44;return[x,6.4*(1+.1*Math.sin(x*.45))+.6*h2(i,3),3.3+Math.sin(x*.35)*.6+1.0*h2(i,4),.12+.24*h2(i,5)]}),WV).castShadow=false}
const CT=new T.Group();Ma.add(CT);{const q=new T.Mesh(new T.CylinderGeometry(2.4,2.7,.24,40),M(0xe0bc80,.9));q.position.y=.05;q.scale.z=.45;q.receiveShadow=true;CT.add(q);for(let i=0;i<17;i++){const h=.22+.62*h2(i,3)**1.5,w=.15+.1*h2(i,4),b=new T.Mesh(BG,wnM);b.scale.set(w,h,w);b.position.set(-1.45+i*.18,h/2+.16,(h2(i,6)-.5)*.7);b.castShadow=true;CT.add(b)}for(let i=0;i<12;i++)el(M(0x4a9a4a,.9),-1.6+i*.29,.21,.62+.15*h2(i,2),.08,.09,.08,CT)}
const BO=new T.Group();S.add(BO);{const g=new T.SphereGeometry(1,40,20),q=new T.Mesh(g,M(0xff5a8a,.3));q.scale.set(.95,.07,.3);q.castShadow=true;BO.add(q);const r=new T.Mesh(g,M(0xfff0c0,.3));r.scale.set(.9,.074,.07);BO.add(r)}
/* toca */
const To=mk('toca');{const tx=canv(1024,1024,g=>{const G=g.createLinearGradient(0,0,0,1024);G.addColorStop(0,'#7a4a30');G.addColorStop(.35,'#9a5f3a');G.addColorStop(1,'#5a3428');g.fillStyle=G;g.fillRect(0,0,1024,1024);for(let i=0;i<1500;i++){const s=2+9*h2(i,3)**3;g.fillStyle=h2(i,5)>.5?'rgba(40,20,14,.35)':'rgba(230,170,110,.28)';g.beginPath();g.ellipse(h2(i,1)*1024,h2(i,2)*1024,s*1.5,s,h2(i,4)*3,0,7);g.fill()}});tx.repeat.set(.1,.1);
 const s=new T.Shape();s.moveTo(-8,-6);s.lineTo(8,-6);for(let i=0;i<=40;i++){const x=8-i*.4;s.lineTo(x,3.95+.12*Math.sin(x*1.7)+.08*Math.sin(x*4.1))}s.closePath();const h=new T.Path();for(let i=0;i<=70;i++){const a=-i/70*6.2832,r=1+.035*Math.sin(a*5)+.025*Math.sin(a*9+1),x=Math.cos(a)*1.66*r,y=1.2+Math.sin(a)*1.5*r;i?h.lineTo(x,Math.max(-.02,y)):h.moveTo(x,y)}s.holes.push(h);
 const g=new T.ExtrudeGeometry(s,{depth:1.0,bevelEnabled:true,bevelSize:.07,bevelThickness:.08,bevelSegments:4});const q=new T.Mesh(g,new T.MeshStandardMaterial({map:tx,roughness:.95}));q.position.z=.1;q.castShadow=q.receiveShadow=true;To.add(q);
 const b=new T.Mesh(new T.SphereGeometry(1,48,32),M(0x6a3e28,1,{side:1}));b.scale.set(2.5,2.0,2.2);b.position.set(0,1.25,.1);b.receiveShadow=true;To.add(b);const fl=cy(M(0x8a5636,.95),To);fl.scale.set(2.4,.1,2.2);fl.position.set(0,-.05,.1);fl.receiveShadow=true;
 for(let i=0;i<46;i++)el(M(0xeaf4ff,.9),-4.6+i*.2,3.98+.12*Math.sin((-4.6+i*.2)*1.7),.75,.24,.12,.55,To);
 const bo=M(0xf2e8d0,.6);for(const[x,y,r]of[[-1.35,3.3,.5],[1.3,-.75,-.4]]){const w=new T.Group();w.position.set(x,y,1.2);w.rotation.z=r;To.add(w);link(cy(bo,w),V(-.25,0,0),V(.25,0,0),.05);for(const s of[-1,1])for(const u of[-1,1])el(bo,s*.28,u*.06,0,.075,.075,.06,w)}
 for(let i=0;i<9;i++){const x=-2+i*.5+h2(i,2)*.2;let p=V(x,3.8,1.2);const m=M(0x4a2c1e,.9);for(let k=0;k<4;k++){const n=p.clone().add(V((h2(i,k)-.5)*.25,-.14-.05*k,0));link(cy(m,To),p,n,.03-.006*k);p=n}}
 for(let i=0;i<9;i++)el(M([0xb0a090,0x8a7a78,0xc8a888][i%3],.9),(i%2?1:-1)*(1.0+h2(i,7)*.9),i<5?2.95+h2(i,8)*.5:-.4-h2(i,8)*1.1,1.18,.1+.08*h2(i,9),.08,.06,To)}
/* bichinho */
const bicho=(c,c2,vo)=>{const g=new T.Group(),f=M(c,.95),l=M(c2,.95);To.add(g);el(f,0,.4,0,.36,.42,.34,g);el(l,0,.36,.16,.25,.32,.22,g);const h=new T.Group();h.position.set(0,.95,.05);g.add(h);el(f,0,0,0,.36,.32,.32,h);el(l,0,-.1,.2,.2,.14,.2,h);el(l,0,-.08,.34,.1,.08,.12,h);for(const s of[-1,1]){el(f,s*.28,.28,-.03,.15,.16,.06,h);el(pink,s*.28,.28,.015,.1,.11,.04,h);el(l,s*.18,.42*1,.26,.11,.1,.08,g);for(let k=0;k<3;k++)link(cy(whi,h),V(s*.12,-.07+k*.02,.34),V(s*.42,-.14+k*.08,.3),.006);el(f,s*.2,.05,.14,.14,.07,.2,g)}el(vo?M(0xb06838,.6):pink,0,-.05,.47,vo?.075:.05,vo?.06:.04,vo?.06:.04,h);
 const ey=[-1,1].map(s=>{const e=new T.Group();e.position.set(s*.14,.07,.26);h.add(e);el(ew,0,0,0,.085,.1,.06,e);el(pu,0,0,.045,.045,.055,.025,e);el(hi,.02,.025,.065,.016,.016,.01,e);return e});const t=[];for(let i=0;i<8;i++)el(M(0xe8a098,.7),.25+i*.09,.12+.03*i*i*.4,-.2,.05-.003*i,.05-.003*i,.05,g);
 if(vo){const gr=M(0xeceaf2,.9);el(gr,0,.33,-.04,.27,.14,.24,h);el(gr,0,.5,-.06,.15,.14,.14,h);for(const s of[-1,1]){const r=new T.Mesh(new T.TorusGeometry(.125,.016,8,32),yel);r.position.set(s*.145,.06,.335);h.add(r)}link(cy(yel,h),V(-.03,.07,.35),V(.03,.07,.35),.013);const x=new T.Mesh(new T.TorusGeometry(.27,.11,12,36),M(0x9a5ad0,.9));x.rotation.x=Math.PI/2;x.position.y=.68;x.scale.z=1.1;g.add(x);for(let i=0;i<9;i++)el(M(0xffd0f0,.9),Math.sin(-1.3+i*.33)*.36,.6,Math.cos(-1.3+i*.33)*.36,.035,.05,.03,g)}return{g,h,ey}};
const VO=bicho(0x9a6a4a,0xe8c8a0,1),B2=bicho(0x7a5a58,0xd8b8a8,0),B3=bicho(0xb0804a,0xf0d8a8,0);
const EY=[[-.75,1.0,-.7],[.95,.75,-.5],[.45,2.35,-1.0]].map(p=>{const g=new T.Group();g.position.set(...p);To.add(g);for(const s of[-1,1])el(bas(0xfff4b0),s*.1,0,0,.075,.09,.03,g),el(pu,s*.1,0,.03,.03,.042,.015,g);return g});
/* defesa */
const De=mk('defesa');const A1=new T.Mesh(aG,M(0xb8a090,.95,{vertexColors:true}));De.add(A1);const A2=new T.Mesh(rockG(16,9,12,.5),M(0xd8c0a8,.95,{vertexColors:true}));De.add(A2);
const NV=new T.Group();De.add(NV);{rb(M(0xe8c050,.35,{metalness:.5}),.36,.36,.4,.04,0,0,0,NV);const p=new T.MeshStandardMaterial({roughness:.3,metalness:.3,map:canv(256,64,g=>{g.fillStyle='#1c3a9a';g.fillRect(0,0,256,64);g.strokeStyle='#8ab8ff';g.lineWidth=3;for(let i=0;i<=8;i++){g.strokeRect(i*32,0,32,32);g.strokeRect(i*32,32,32,32)}})});for(const s of[-1,1]){const q=new T.Mesh(BG,p);q.scale.set(.95,.3,.02);q.position.set(s*.72,0,0);NV.add(q)}const d=new T.Mesh(new T.SphereGeometry(.17,24,12,0,6.283,0,1.1),whi);d.rotation.x=-Math.PI/2;d.position.z=-.12;NV.add(d);el(cyan,0,0,.21,.06,.06,.02,NV)}
const orbt=(c,r,n,s)=>[...Array(n)].map((_,j)=>{const q=new T.Mesh(SG,bas(c,{transparent:true,opacity:.8}));q.scale.setScalar(s);const a=j/n*6.283;q.position.set(Math.sin(a)*r,-Math.cos(a)*r*.32,Math.cos(a)*r);De.add(q);return q}),O1=orbt(0xffffff,1.62,48,.02),O2=orbt(0x5dff9a,1.36,60,.028);
const bulb=new T.PointLight(0xffd0a0,0,9);S.add(bulb);
const PED=new T.Mesh(new T.DodecahedronGeometry(.09,0),M(0x6a5a58,.9,{emissive:0xff5a10,emissiveIntensity:.8}));S.add(PED);
const duck=new T.Group();S.add(duck);{const y=M(0xffd21f,.35,{emissive:0x7a5a00,emissiveIntensity:.35}),r=M(0xff7a1a,.4);el(y,0,.1,0,.2,.13,.14,duck);el(y,.12,.29,0,.1,.1,.095,duck);el(r,.23,.28,0,.055,.025,.05,duck);el(pu,.17,.33,.075,.016,.016,.01,duck);const q=new T.Mesh(new T.ConeGeometry(.07,.16,12),y);q.position.set(-.19,.17,0);q.rotation.z=.9;duck.add(q)}
/* paletas */
const CF={tarde:[0x5a50d0,0xffc49a,0,0,0xffe0b0,3.1,-3.2,6.0,5,0xffe8f0,0xb87848,.95,.26,[0xffc8a0,16,58]],
fogo:[0x4a0c1c,0xff7a30,0,0,0xffb070,2.6,3.0,6,4.6,0xffa880,0x8a2a18,.8,.18,[0xe0602c,9,40]],
esc:[0x05060e,0x141a2a,.5,0,0xa8c0f0,1.15,-3,6,5,0x7088b8,0x1c2434,.62,.1,[0x10162a,8,34]],
gelo:[0x0e1828,0x3c506a,0,0,0xc0d8ff,1.7,3,6,5,0xa0b8d8,0x3a4a60,.8,.16,[0x34465e,8,34]],
dia:[0x2f8fe0,0xffe2c8,0,0,0xfff0d0,3.2,-3.2,6.4,5,0xf0f6ff,0xc08a50,1.0,.28,[0xffe0c8,18,60]],
monte:[0x3a78d8,0xd8f0ff,0,0,0xfff2dc,3.2,-3.6,6,5,0xeaf6ff,0x5a8a50,1.0,.28,[0xd0e8f8,18,60]],
esp:[0x03031a,0x101440,2.0,1.0,0xfff4e0,3.1,3.6,3.2,6,0xa8b8ff,0x3a2a60,.6,.2,[0x03031a,60,200]],
mar:[0x33204a,0xf0a070,0,0,0xffd8b0,2.5,-3.2,6,5,0xffd8c0,0x2a6a68,.95,.24,[0xd8a088,18,58]],
toca:[0x0a1020,0x26344c,1.2,0,0xffd8a8,1.9,-2.2,3.6,6.5,0xffc890,0x5a3420,.75,.16,[0x26344c,30,80]]};
const E_={happy:{b:.012,r:.0,w:.16,s:.055,e:1},smug:{b:-.01,r:.12,w:.14,s:.05,e:.86},shock:{b:.05,r:.1,w:.1,s:-.01,e:1.13},worry:{b:.03,r:-.38,w:.12,s:-.05,e:1.05},flat:{b:-.025,r:0,w:.1,s:-.004,e:.72},angry:{b:-.03,r:.42,w:.13,s:-.02,e:.92}};
const SH=[
{s:'mir',m:'tarde',k:'dois',c:[.2,1.4,8.6,0,2.2,0],d:[.1,1.3,8.0,0,2.3,0],p:'aponta2',x:'shock',nN:1,look:[.25,.9]},
{s:'mir',m:'tarde',k:'vem',c:[-.6,1.7,9.2,.0,2.3,0],d:[-.2,1.5,8.5,.0,2.4,0],p:'cheeks',x:'worry',N:[-.98,2.75,.2,.85],look:[.6,.8]},
{s:'mir',m:'tarde',k:'luva',c:[.6,1.9,6.6,.3,1.75,0],d:[.4,1.9,5.8,.3,1.75,0],p:'ergue',x:'smug',nN:1,g:1,look:[.2,.1]},
{s:'monte',m:'monte',k:'comp',c:[0,1.8,11.2,0,1.75,0],d:[0,1.6,10.4,0,1.85,0],p:'ergue',x:'shock',N:[-.85,.75,2.3,.62],g:1},
{s:'mir',m:'tarde',k:'cabe',c:[.3,1.75,6.4,.22,1.85,0],d:[.3,1.7,5.9,.22,1.95,0],p:'olhaL',x:'worry',nN:1,g:1},
{s:'globo',m:'esp',k:'bate',c:[0,.6,11.0,0,.1,0],d:[0,.5,10.2,0,.1,0],N:[-1.0,1.32,.7,.72]},
{s:'mir',m:'tarde',k:'longe',c:[-.5,1.8,9.0,.05,1.95,0],d:[-.2,1.7,8.2,.05,1.95,0],p:'ergue',x:'happy',nN:1,g:1},
{s:'mir',m:'fogo',k:'pedra',c:[.4,1.6,9.8,.0,2.2,0],d:[.1,1.5,9.0,.0,2.3,0],p:'cheeks',x:'shock',N:[-.95,2.75,.2,.85],look:[.3,.9]},
{s:'mir',m:'fogo',k:'brasa',c:[-.6,2.0,8.2,-.05,1.7,0],d:[-.3,1.9,7.4,-.05,1.7,0],p:'panic',x:'shock',nN:1},
{s:'mar',m:'mar',k:'onda',c:[0,1.1,10.8,0,1.9,0],d:[0,.9,10.0,0,2.3,0],N:[-.95,1.55,1.4,.7]},
{s:'mar',m:'mar',k:'surf',c:[.4,1.7,8.6,0,2.0,0],d:[.1,1.4,8.8,0,2.3,0],p:'surf',x:'worry',nN:1},
{s:'globo',m:'esp',k:'fuli',c:[0,.6,10.8,0,.1,0],d:[0,.5,10.2,0,.1,0],N:[-1.0,1.32,.7,.72]},
{s:'mir',m:'esc',k:'esc',c:[.4,1.9,7.4,.0,1.8,0],d:[.1,1.8,6.6,.0,1.8,0],p:'hug',x:'worry',nN:1,lp:.35,sn:1},
{s:'mir',m:'gelo',k:'frio',c:[-.4,1.9,9.4,.0,1.95,0],d:[-.1,1.8,8.8,.0,2.0,0],p:'hug',x:'flat',N:[-.98,2.35,.2,.85],sn:1},
{s:'toca',m:'toca',k:'olhos',c:[.3,1.6,8.4,0,1.5,0],d:[.1,1.5,7.4,0,1.45,0],p:'aperta',x:'worry',nN:1,lp:.1},
{s:'toca',m:'toca',k:'quem',c:[-.4,1.9,9.6,0,1.7,0],d:[-.1,1.7,8.6,0,1.6,0],p:'aperta',x:'shock',N:[.0,3.05,1.75,.62],lp:.7,look:[.7,-.3]},
{s:'toca',m:'toca',k:'vovo',c:[.4,1.5,6.3,.2,1.38,0],d:[.3,1.45,5.8,.21,1.35,0],p:'cheeks',x:'shock',nN:1,lp:.8,look:[.8,-.4]},
{s:'defesa',m:'esp',k:'nave',c:[0,1.0,10.4,0,.1,0],d:[0,.8,9.8,0,.1,0],N:[-1.0,1.45,.6,.72]},
{s:'mir',m:'dia',k:'guarda',c:[.5,1.8,7.0,.28,1.8,0],d:[.4,1.8,6.4,.28,1.8,0],p:'olhaL',x:'worry',nN:1,g:1},
{s:'globo',m:'esp',k:'mapa',c:[0,.4,11.4,0,.1,0],d:[0,.3,10.8,0,.1,0],N:[.0,-.05,1.75,.8]},
{s:'mir',m:'dia',k:'pega',c:[-.4,1.7,8.4,.05,2.0,0],d:[.1,1.7,6.8,.1,1.9,0],p:'ergue',x:'happy',nN:1,g:1},
{s:'toca',m:'toca',k:'fim',c:[-.3,1.6,7.4,0,1.45,0],d:[0,1.5,6.6,0,1.45,0],p:'you',x:'happy',N:[.0,2.42,2.0,.5],lp:.8}];
const st=L.map((l,i)=>i?l.t-.12:0);st.push(D.frames/D.fps);
const big=(s,y,k,c='#ffd23d',fs=84,x=W/2)=>{if(k<=0)return;o.save();o.translate(x,y);o.scale(k,k);txt(s,0,0,`900 ${fs}px Poppins`,c,20);o.restore()};
const pata=(x,y,s,c,k,X)=>{if(k<=0)return;o.save();o.translate(x,y);o.scale(s*k,s*k);o.fillStyle=c;o.strokeStyle='#0a0722';o.lineWidth=10;for(const[a,b,r,q]of[[0,22,34,28],[-38,-14,14,19],[-13,-36,14,20],[13,-36,14,20],[38,-14,14,19]]){o.beginPath();o.ellipse(a,b,r,q,0,0,7);o.stroke();o.fill()}if(X>0){o.strokeStyle='#ff3d5a';o.lineWidth=17;o.lineCap='round';o.beginPath();o.moveTo(-52,-52);o.lineTo(-52+104*Math.min(1,X*2),-52+104*Math.min(1,X*2));if(X>.5){o.moveTo(52,-52);o.lineTo(52-104*(X*2-1),-52+104*(X*2-1))}o.stroke()}o.restore()};
/* FRAME */
window.draw=(f,cover)=>{const t=f/D.fps;let i=0;while(i<SH.length-1&&t>=st[i+1])i++;const s=SH[i],a=t-st[i],du=st[i+1]-st[i],u=cl(a/du),k=s.k,sc=s.s,env=(D.env[f]||0)*.6+(D.env[f+1]||0)*.4,e=u*(1.6-.6*u);
 for(const n in sets)sets[n].visible=n==sc;const talkZ=L[i].w=='z'&&t>=L[i].t-.03&&t<L[i].t+L[i].d,talkN=L[i].w=='n'&&t>=L[i].t-.03&&t<L[i].t+L[i].d;
 const HIT=du*.8,hit=k=='bate'?a-HIT:-1,NB=3.1,nb_=k=='nave'?a-NB:-1,CA=.62,cat=k=='pega'?a-CA:-1,hop=k=='brasa'?Math.abs(Math.sin(a*8.5)):0;
 const cp=s.c.map((v,j)=>mix(v,s.d[j],e)),po=V(cp[0],cp[1],cp[2]),lo=V(cp[3],cp[4],cp[5]);po.sub(lo).multiplyScalar(1.16).add(lo);po.lerp(lo,.14*Math.exp(-a*7));
 const sk=(hit>0?.16*Math.exp(-hit*4):0)+(nb_>0?.12*Math.exp(-nb_*4):0)+(cat>0?.09*Math.exp(-cat*7):0)+(k=='pedra'?.02:0)+(k=='longe'?.05*Math.exp(-Math.max(0,a-.1)*2):0)+(k=='onda'||k=='surf'?.02*u:0);po.x+=Math.sin(t*61)*sk+Math.sin(t*.9)*.02;po.y+=Math.cos(t*53)*sk;cam.position.copy(po);cam.lookAt(lo);cam.updateMatrixWorld();sky.position.copy(cam.position);
 const c=CF[s.m];U.a.value.set(c[0]);U.b.value.set(c[1]);U.s.value=c[2];U.n.value=c[3];U.t.value=t;U.be.value=0;key.color.set(c[4]);key.intensity=c[5];key.position.set(c[6],c[7],c[8]);key.target.position.set(0,1,0);hemi.color.set(c[9]);hemi.groundColor.set(c[10]);hemi.intensity=c[11];S.environmentIntensity=c[12];S.fog=new T.Fog(c[13][0],c[13][1],c[13][2]);rim.color.set(c[1]);rim.intensity=1.6;lamp.intensity=s.m=='esc'?1.2:.35;nl.distance=3;
 /* mirante */
 const mir=sc=='mir';if(mir){const sn=s.sn,fg=s.m=='fogo';mG.material.color.set(sn?0xc8d8ec:fg?0x8a4a30:0xd89a4a);tuf.visible=!sn;tuf.material.color.set(fg?0x6a4030:0xffffff);rkM[0].color.set(sn?0x7a90b0:fg?0x7a2a20:0xc0563a);rkM[1].color.set(sn?0x5a7090:fg?0x8a3428:0x9a5a88);wnM.color.set(sn?0x3a4458:fg?0x8a5040:0xffffff);GR.position.set(k=='brasa'?-1.12:-1.18,0,k=='brasa'?.1:-.5);GR.rotation.y=.3;GR.visible=!['luva','cabe','guarda'].includes(k);carM.color.set(k=='brasa'||sn?0x120c0c:0xb0402a);brs.material.opacity=sn?0:.45+.15*Math.sin(t*9);brs.scale.setScalar(k=='brasa'?2.4+.3*Math.sin(t*13):1.3)}else wnM.color.set(0xffffff);
 SUN.visible=mir&&(s.m=='tarde'||s.m=='dia')&&k!='longe';if(SUN.visible){SUN.position.set(k=='dois'?-4.3:-4.6,k=='dois'?8.0:k=='vem'?6.6:8.6,-42);SUN.scale.setScalar(1.35)}
 /* asteroide */
 let tail=null;AST.visible=['dois','vem','luva','cabe','comp','bate'].includes(k)&&hit<0;aM.emissiveIntensity=0;AST.rotation.set(t*.5,t*.7,0);
 if(['dois','vem','luva','cabe'].includes(k)){const g=k=='dois'?1.2+.35*u:k=='vem'?mix(1.7,2.7,u):k=='luva'?2.9:mix(3.6,4.4,u);AST.position.set(k=='dois'?3.7:k=='vem'?3.4:k=='luva'?-4.4:-3.2,k=='dois'?8.0:k=='vem'?mix(9.2,8.4,u):k=='luva'?10.2:10.4,-40);AST.scale.setScalar(g*.8);aM.emissiveIntensity=.38;tail=[g*3.6,(k=='luva'||k=='cabe')?-1:1]}
 if(k=='comp'){AST.position.set(.95,1.42,-3.2);AST.scale.setScalar(1.42*pop(a-.12));AST.rotation.set(.3,t*.35,.1)}
 if(k=='bate'&&hit<0){const q=cl(a/HIT),p=ID.clone().multiplyScalar(1.38).add(V(0,-.35,0)),f0_=V(1.75,3.0,3.6);AST.position.copy(f0_.lerp(p,Math.pow(q,2.1)));AST.scale.setScalar(mix(.3,.13,q));aM.emissiveIntensity=.5*ss(.7,1,q);tail=[mix(.7,.75,q),2]}
 AT.forEach((q,j)=>{q.visible=!!tail;if(!tail)return;const d=tail[1],w=tail[0],z=j/15,b=d==2?V(1.75,3.0,3.6).sub(ID.clone().multiplyScalar(1.38).add(V(0,-.35,0))).normalize():V(d*.62,.78,-.1);q.position.copy(AST.position).addScaledVector(b,z*w*(d==2?1.7:1.15)).add(V(0,0,d==2?.0:1.2));q.position.x+=Math.sin(t*17+j*2)*.02*w;q.scale.setScalar(w*(1.0-.75*z)*(1+.07*Math.sin(t*23+j)));q.material.opacity=(d==2?.4:.32)*(1-z*.8)});
 /* clarao no horizonte */
 DOM.visible=mir&&(k=='longe'||s.m=='fogo');if(DOM.visible){const g=k=='longe'?ss(0,.9,a)*.8+.3*u:1.1;DOM.position.set(3.4,1.0,-31);d3.scale.setScalar(3.6*g);d1.scale.setScalar(21*g*(1+.02*Math.sin(t*20)));d2.scale.setScalar(12*g);d1.material.opacity=.95;d2.material.opacity=k=='longe'?.95:.5;d3.material.color.set(k=='longe'?0xffe6b0:0xff9a50)}
 /* particulas: brasa, neve, espuma */
 const md=k=='pedra'||k=='brasa'?1:s.sn?2:(k=='onda'||k=='surf')?3:hit>0||nb_>0?4:cat>0?5:sc=='toca'?6:0;
 PT.forEach((q,j)=>{q.visible=md>0;if(!md)return;const r1=h2(j,1),r2=h2(j,2),r3=h2(j,3),r4=h2(j,4);q.material.blending=md==2||md==3?T.NormalBlending:T.AdditiveBlending;
  if(md==1){const v=(r2+t*(.5+.5*r3)*.9)%1;q.position.set((r1-.5)*7-v*1.4,5.6-6*v,1.8-r4*7);q.scale.setScalar(.06+.12*r3);q.material.color.set(r3>.5?0xffc060:0xff6a20);q.material.opacity=.9}
  if(md==2){const v=(r2+t*(.1+.1*r3))%1;q.position.set(wrap((r1-.5)*8+Math.sin(t+j)*.3+t*.5,8),5.4-5.6*v,2.2-r4*8);q.scale.setScalar(.05+.08*r3);q.material.color.set(j%4==0?0x6a7080:0xf0f6ff);q.material.opacity=.85}
  if(md==3){const v=(r2+t*.5)%1;q.position.set((r1-.5)*8,.1+4.5*v*r4,-1-r4*5);q.scale.setScalar(.15+.3*r3);q.material.color.set(0xfff4e8);q.material.opacity=.42*(1-v)*ss(.2,.8,u)}
  if(md==4){const T0=hit>0?hit:nb_,b=hit>0?ID.clone():V(-.75,.35,.4),p=hit>0?ID.clone().multiplyScalar(1.4).add(V(0,-.35,0)):NVp.clone();const d=V(r1-.5,r2-.5,r3-.5).multiplyScalar(hit>0?1.7:1.3).add(b).normalize();q.position.copy(p).addScaledVector(d,(hit>0?2.6:1.5)*(1-Math.exp(-T0*(1.2+2*r4))));q.scale.setScalar((hit>0?.13:.1)*(.4+r3)*Math.exp(-T0*.8));q.material.color.set(r3>.5?0xffe0a0:hit>0?0xff7a28:0xd8c8b8);q.material.opacity=Math.exp(-T0*.7)}
  if(md==5){q.visible=j<34&&cat<.8;const d=V(r1-.5,r2-.3,r3-.2).normalize();q.position.copy(GLV.position).addScaledVector(d,.9*(1-Math.exp(-cat*5)));q.scale.setScalar(.14*Math.exp(-cat*3));q.material.color.set(j%2?0xffd23d:0xffffff);q.material.opacity=1}
  if(md==6){q.visible=j<26;q.position.set((r1-.5)*2.8,.3+2.2*((r2+t*.03)%1),.6*r3+.4);q.scale.setScalar(.025+.02*r4);q.material.color.set(0xffd8a0);q.material.opacity=.35}});
 SK.forEach((g,j)=>{g.visible=k=='pedra'||k=='brasa';if(!g.visible)return;const v=(h2(j,2)+t*(.75+.4*h2(j,3)))%1,z=1.0-h2(j,4)*15,w=2.4+(1-z)*.33;g.position.set((h2(j,1)-.35)*2*w-v*2.2,7.4+(1-z)*.25-(7.6+(1-z)*.25)*v,z);g.rotation.z=-.27;g.scale.setScalar(k=='pedra'?1.25:.8)});
 SM.forEach((q,j)=>{const on=k=='brasa'&&j<15||k=='pedra'&&j<20||k=='frio'&&j<0;q.visible=on;if(!on)return;const v=(j/15+t*.55)%1;if(k=='brasa'){q.position.set(GR.position.x+Math.sin(j*3+t)*.15*v+.25*v,1.05+2.6*v,GR.position.z+.1);q.scale.setScalar(.35+1.1*v);q.material.opacity=.6*(1-v)}else{const w=(j/20+t*.05)%1;q.position.set((j/20-.5)*30,8+h2(j,3)*7+w,-28);q.scale.setScalar(9+4*h2(j,4));q.material.opacity=.55}q.material.color.set(0x241a1e)});
 /* globo */
 if(sc=='globo'){const R0=k=='mapa'?1.0:1.38;GX.position.set(0,k=='mapa'?-.1:-.35,0);GX.scale.setScalar(R0);GX.rotation.set(0,0,0);Ge.rotation.y=(k=='mapa'?t*.35:2.2+t*.05);Gc.rotation.y=k=='mapa'?t*.42:.6+t*.08;Gg.position.set(0,GX.position.y,-1.6);Gg.scale.setScalar(R0*3.9);Gg.material.opacity=k=='fuli'?.5*(1-ss(.2,.7,u)):.5;const F=FU.material.uniforms;F.t.value=t;FU.visible=hit>0||k=='fuli';F.th.value=hit>0?.12+hit*.6:mix(.55,3.6,ss(.0,.95,u));F.ho.value=k=='fuli'?1-ss(.45,.95,u):1;F.op.value=1;F.hc.value=k=='fuli'?0:1;if(k=='fuli'){key.intensity=mix(3.1,1.0,ss(.3,.9,u))}
  RG.visible=hit>0;if(hit>0){const th=.1+hit*1.5,r=1.38*1.06;RG.position.copy(ID).multiplyScalar(r*Math.cos(th)).add(V(0,-.35,0));RG.scale.setScalar(r*Math.sin(th));RG.quaternion.setFromUnitVectors(V(0,0,1),ID);RG.material.opacity=Math.exp(-hit*1.2)}
  MP.forEach(({x,y,g},j)=>{g.visible=k=='mapa';if(!g.visible)return;g.position.set(x+Math.sin(t*.7+j)*.04,y+Math.cos(t*.8+j*2)*.04,.2);g.userData.q.rotation.set(t*.6+j,t*.4+j,0);g.userData.s.scale.setScalar(.34*pop(a-.7-j*.055))})}
 duck.visible=k=='mapa';if(duck.visible){duck.position.set(1.32+Math.sin(t)*.05,-1.42,1.0);duck.rotation.set(0,-.35,.25*Math.sin(t*.8));duck.scale.setScalar(.75)}
 /* mar */
 if(sc=='mar'){const p=wG.attributes.position;for(let j=0;j<p.count;j++){const x=p.getX(j),z=p.getZ(j);p.setY(j,Math.sin(x*.8+t*1.6+z*.35)*.07+Math.sin(z*1.1+t*2.1)*.07+Math.sin(x*.33-t*.8)*.06)}p.needsUpdate=true;wG.computeVertexNormals();const g=ss(-.1,1,u);CT.visible=k=='onda';CT.position.set(0,.02,1.1);WV.position.set(0,k=='onda'?mix(-2.4,-.1,g):mix(-1.4,.3,g),k=='onda'?mix(-15,-7.4,g):mix(-12,-7.2,g));WV.scale.setScalar(k=='onda'?mix(.65,.92,g):mix(.95,1.15,g))}
 BO.visible=k=='surf';if(BO.visible){BO.position.set(0,.16+Math.sin(t*3)*.07,.3);BO.rotation.set(0,-.25,Math.sin(t*3+.6)*.09)}
 /* toca */
 if(sc=='toca'){EY.forEach((g,j)=>{g.visible=k=='olhos'&&a>.35+j*.22;const b=(t*.7+j*.31)%1<.07?.1:1;g.scale.set(1.15,1.15*b,1)});const see=k!='olhos';for(const[b,x,y,z,sc_,ph]of[[VO,k=='vovo'?.92:.98,0,.35,k=='vovo'?1.08:.95,0],[B2,-1.05,0,-.25,.72,1.3],[B3,-1.12,.0,.35,.55,2.4]]){b.g.visible=see;const j_=Math.abs(Math.sin(t*5+ph))*.03;b.g.position.set(x,y+j_,z);b.g.scale.setScalar(sc_);b.g.rotation.y=b==VO?-.32:.35;b.h.rotation.set(Math.sin(t*2+ph)*.05,b==VO&&k=='vovo'?-.35:Math.sin(t*1.3+ph)*.2,Math.sin(t*2.3+ph)*.09);b.ey.forEach(q=>q.scale.y=(t*.53+ph)%1<.05?.1:1)}}
 /* defesa */
 if(sc=='defesa'){A1.position.set(0,.0,0);A1.scale.setScalar(.72);A1.rotation.set(.2,t*.35,0);const r=nb_>0?mix(1.62,1.36,ss(0,1.3,nb_)):1.62,an=nb_>0?.6+nb_*.75:.6-(NB-a)*.13;A2.position.set(Math.sin(an)*r,-Math.cos(an)*r*.32,Math.cos(an)*r);A2.scale.setScalar(.27);A2.rotation.set(t*.6,t*.5,0);const P2=V(Math.sin(.6)*1.62,-Math.cos(.6)*1.62*.32,Math.cos(.6)*1.62);NVp.copy(P2);NV.visible=nb_<0;const q=cl(a/NB);NV.position.set(mix(1.9,P2.x+.2,q),mix(-2.0,P2.y,q),mix(5.4,P2.z+.25,q));NV.lookAt(P2);NV.rotateY(Math.PI);NV.rotateZ(.5+Math.sin(t*3)*.05);NV.scale.setScalar(.62);O1.forEach(q=>q.material.opacity=nb_>0?.3:.8);O2.forEach((q,j)=>{q.visible=nb_>.3&&j/60<(nb_-.3)*1.4})}
 /* pedrinha */
 PED.visible=k=='pega';
 /* ze */
 Z.visible=!['bate','onda','fuli','nave','mapa'].includes(k);N.visible=!s.nN;if(N.visible){N.position.set(s.N[0],s.N[1],s.N[2]);N.scale.setScalar(s.N[3])}
 Z.scale.setScalar(1);Z.rotation.set(0,0,0);Z.position.set(0,.02,0);if(k=='comp'){Z.scale.setScalar(.42);Z.position.set(.25,.02,2.3)}if(k=='dois'||k=='vem')Z.position.x=.15;if(k=='brasa'){Z.position.set(.12+Math.sin(a*4.2)*.14,.02+hop*.28,.1);Z.rotation.z=Math.sin(a*8.5)*.09}if(k=='longe')Z.position.y=.02+Math.abs(Math.sin(a*7))*.16*(a>.35);if(k=='surf'){Z.position.set(0,.2+Math.sin(t*3)*.07,.3);Z.rotation.set(0,-.25,Math.sin(t*3+.3)*.13)}if(sc=='toca'){Z.position.set(k=='vovo'?-.32:k=='olhos'?0:-.08,.02,k=='vovo'?.1:-.1);Z.scale.setScalar(k=='vovo'?1:.98)}if(k=='pega'){Z.position.y=.02+(cat>0?-.05*Math.exp(-cat*6)+Math.abs(Math.sin(cat*7))*.14*Math.exp(-cat*.9):0)}
 {let x=E_[s.x||'flat'],p=P[s.p||'idle'];if(k=='cabe'&&u>.55)x=E_.shock;if(k=='pega'&&cat<0){x=E_.worry}if(k=='pega'&&a>3.0)p=P.olhaL;if(k=='fim'){p=u<.3?P.you:u<.62?P.shrug:P.you}if(k=='guarda'&&u>.5)p=P.ergue;
  const en=ss(0,.16,a);p=p.map((q,j)=>Array.isArray(q)?q.map((v,m)=>mix(P.idle[j][m],v,.35+.65*en)):q);
  if(k=='brasa'||k=='surf'||k=='dois'){const w=Math.sin(t*(k=='surf'?6:13))*.1;p=p.map((q,j)=>j==1?[q[0],q[1]+w,q[2]]:j==3?[q[0],q[1]-w,q[2]]:q)}if(k=='luva'||k=='longe'){const w=Math.sin(t*9)*.05;p=p.map((q,j)=>j==3?[q[0]+w,q[1]+w*.5,q[2]]:q)}if(cat>0&&cat<.5)p=p.map((q,j)=>j==3?[q[0],q[1]-.22*Math.exp(-cat*7),q[2]]:q);
  arms(p,t,s.sn);const br=Math.sin(t*2.4)*.012;body.scale.set(1-br*.5,1+br,1);HD.position.y=1.72+br*1.5+(talkZ?env*.03:0);
  let lk=s.look||[0,0];if(k=='comp')lk=[.3,.9];if(k=='cabe')lk=u<.5?[.8,-.5]:[-.5,.9];if(k=='longe')lk=[.1,.15];if(k=='brasa')lk=[Math.sin(t*7)*.6,.4];if(k=='surf')lk=[Math.sin(t*2)*.4,.5];if(k=='esc')lk=[Math.sin(t*2.4)*.8,.4];if(k=='frio')lk=[-.7,.3];if(k=='olhos')lk=[Math.sin(t*3.6)*.95,.1];if(k=='guarda')lk=[.7,-.3];if(k=='pega')lk=cat<0?[.6,.9]:a<1.5?[.8,.3]:[0,0];if(k=='fim')lk=u<.62&&u>.3?[.6,-.2]:[0,0];
  HD.rotation.set(-lk[1]*.2+(talkZ?Math.sin(t*6)*.025:0),lk[0]*.4+Math.sin(t*1.1)*.03,Math.sin(t*1.7)*.03+(s.sn?Math.sin(t*45)*.008:0));
  LG.forEach(l=>{const q=k=='brasa'?Math.max(0,Math.sin(a*8.5+l.s*1.57))*.22:0,w=k=='surf'?.06*l.s:0;link(l.a,V(l.s*.18,.5,0),V(l.s*.2,.16+q,.02+w),.145);l.b.position.set(l.s*.21,.09+q,.07+w)});
  const bl=(t*.37+.13)%1<.045||(t*.61+.4)%1<.03?.1:1;eyes.forEach(([g,q])=>{g.scale.y=x.e*bl;g.scale.x=mix(1,x.e,.5);q.position.set(lk[0]*.045,lk[1]*.045,0)});brows.forEach((q,j)=>{const m=j?1:-1;q.position.y=.215+x.b+(talkZ?env*.012:0);q.rotation.z=Math.PI/2+m*x.r});
  mouth(x.w*(talkZ?1-env*.18:1),x.s,talkZ?.012+env*.12:x==E_.shock?.07:x==E_.happy?.05:0);ball.scale.setScalar(.055*(1+.12*Math.sin(t*8)));cheek.forEach(q=>q.visible=false);scf.visible=!!s.sn;
  bulb.intensity=(s.lp||0)*(sc=='toca'?9:3);bulb.position.set(.2,2.3,sc=='toca'?1.6:2.6);if(sc=='toca'&&k=='olhos'){key.intensity=.7;hemi.intensity=.4}
  Z.updateMatrixWorld(true);GLV.visible=!!s.g;if(s.g){GLV.position.copy(Z.localToWorld(AR[1].h.position.clone().add(V(0,.08,.06))));GLV.scale.setScalar(1.18*Z.scale.x);GLV.rotation.set(-.05,0,-.12+(k=='luva'?Math.sin(t*9)*.12:0))}
  if(k=='pega'){const q=cl(a/CA),g=GLV.position.clone().add(V(.03,.06,.16));PED.position.copy(V(3.4,7.6,-2).lerp(g,q*q*.3+q*.7));PED.rotation.set(t*9*(1-q),t*7*(1-q),0);PED.scale.setScalar(1.25);if(q<1){AT.forEach((s_,j)=>{if(j>8)return;s_.visible=true;s_.position.copy(PED.position).addScaledVector(V(.37,.88,-.25),j*.12);s_.scale.setScalar(.42*(1-j/10));s_.material.opacity=.5})}}}
 if(N.visible){nl.intensity=.4;N.position.y+=Math.sin(t*2.3)*.045;N.lookAt(cam.position.x*.6,cam.position.y,cam.position.z);N.rotation.z+=Math.sin(t*1.9)*.07;nb.forEach((q,j)=>{const v=talkN?.02+env*.075*(.5+.5*Math.sin(t*31+j*1.7)):.012;q.scale.set(.02,v,.012)});const q=(t*.43)%1<.04?.15:1;ne.forEach(m=>m.scale.y=.045*q)}else nl.intensity=0;
 nl.position.set(0,0,.5);
 R.render(S,cam);o.drawImage(R.domElement,0,0,W,H);
 const fl=hit>=0?Math.exp(-hit*6):nb_>=0?.7*Math.exp(-nb_*8):k=='longe'?.85*Math.exp(-a*5):0;if(fl>.01){o.fillStyle=`rgba(255,246,220,${fl})`;o.fillRect(0,0,W,H)}
 const vg=o.createRadialGradient(W/2,H*.45,H*.3,W/2,H*.5,H*.72);vg.addColorStop(0,'rgba(5,3,25,0)');vg.addColorStop(1,'rgba(5,3,25,.34)');o.fillStyle=vg;o.fillRect(0,0,W,H);
 if(cover){txt(cover[0],W/2,1420,`900 ${cover[2]||140}px Poppins`,'#fff',30);txt(cover[1],W/2,1612,`900 ${cover[3]||150}px Poppins`,'#ffd23d',32);return}
 if(t<3.7)qbox(t,t<.3?mix(.9,1,ss(0,.3,t)):1-ss(3.5,3.7,t)*.999);
 const PL={3:['QUEM É MAIOR?','#3a68c8',.1],5:['VISTO DO ESPAÇO','#3a4ab8',.1],7:['8 MINUTOS DEPOIS','#d8401a',.1],9:['10 MINUTOS DEPOIS','#1f7f88',.1],11:['FULIGEM NO MUNDO TODO','#4a4048',.1],13:['UM FRIO DE LASCAR','#3a68a8',.1],15:['OS SOBREVIVENTES','#a8602a',.1],17:['MISSÃO DART, 2022','#3a4ab8',.1],19:['HOJE A GENTE VIGIA','#2f8a5a',.1],20:['SEGUE O ZÉ','#ff3d5a',2.9],21:['CONTA NOS COMENTÁRIOS','#ff3d5a',1.6]}[i];
 if(PL)pill(PL[0],270,pop(a-PL[2])*(i==20?1+.03*Math.sin(t*7):1),PL[1],PL[0].length>17?54:PL[0].length>10?62:78);
 if(i==3){lab('EVEREST',-1.35,2.4,-3.2,pop(a-.3),'#fff',-60);lab('8,8 km',-1.35,2.4,-3.2,pop(a-.4),'#ffd23d',-8);lab('ASTEROIDE',.95,2.75,-3.2,pop(a-.5),'#fff',-84);lab('+ de 10 km',.95,2.75,-3.2,pop(a-.6),'#ffd23d',-32)}
 if(i==5&&hit<0){big('64.000 km/h',455,pop(a-.75),'#ffd23d',112)}
 if(i==9){big('+ de 1 km',455,pop(a-1.7),'#ffd23d',112)}
 if(i==11)big('quase 2 anos',455,pop(a-2.5),'#ffd23d',96);
 if(i==13){big('28 °C a menos',455,pop(a-.7)*(a<2.55?1:1-ss(2.55,2.7,a)),'#5cf2ff',100);for(let j=0;j<4;j++)pata(W/2+(j-1.5)*165,465,1.15,j<3&&a>3.2+j*.22?'#8a90a0':'#ffd23d',pop(a-2.7-j*.07),j<3?cl((a-3.15-j*.22)/.25):0)}
 if(i==17){lab('DIMORPHOS',A2.position.x,A2.position.y-.45,A2.position.z,pop(a-.3)*(nb_<0?1:0),'#fff',30);if(nb_>.5)big('órbita nova!',455,pop(nb_-.6),'#5dff9a',92)}
 if(i==19){big('95% já achados',455,pop(a-1.6)*(a<4.0?1:1-ss(4.0,4.15,a)),'#5dff9a',92);big('próximos 100 anos: nenhum',455,pop(a-4.2),'#5dff9a',62)}
 captions(i,t)};
const NVp=V(0,0,0),wrap=(x,w)=>((x+w/2)%w+w)%w-w/2;
window.shots=st;draw(0);window.ready=true;
