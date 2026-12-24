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
function qbox(a,k){o.save();o.translate(W/2,262);o.scale(k,k);o.shadowColor='rgba(5,3,25,.45)';o.shadowBlur=30;o.shadowOffsetY=10;o.fillStyle='#fff';o.beginPath();o.roundRect(-450,-118,900,300,48);o.fill();o.shadowColor='transparent';o.fillStyle='#ff3d5a';o.beginPath();o.roundRect(-255,-165,510,88,44);o.fill();o.textAlign='center';o.fillStyle='#fff';o.font='800 46px Poppins';o.fillText('PERGUNTA DO DIA',0,-104);o.fillStyle='#1c1440';o.font='900 70px Poppins';o.fillText('Quantos anos você teria',0,36,840);o.fillText('em cada planeta?',0,130);o.restore()}
const canv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;return t};
const inst=(g,m,l,p)=>{const q=new T.InstancedMesh(g,m,l.length),d=new T.Object3D();l.forEach((e,i)=>{d.position.set(e[0],e[1],e[2]);d.scale.set(e[3],e[4]??e[3],e[5]??e[3]);d.rotation.set(e[6]||0,e[7]||0,e[8]||0);d.updateMatrix();q.setMatrixAt(i,d.matrix);if(e[9]!==undefined)q.setColorAt(i,new T.Color(e[9]))});q.castShadow=q.receiveShadow=true;q.frustumCulled=false;p.add(q);return q};

/* V14: quantos anos voce teria em cada planeta */
Object.assign(P,{bolo:[[-.66,.8,.25],[-.6,.8,.66],[.66,.8,.25],[.6,.8,.66],0,0],beng:[[-.66,1.0,.2],[-.45,1.42,.5],[.62,.82,.2],[.62,.86,.6],0,0],mochi:[[-.62,.9,.22],[-.3,1.02,.42],[.62,.9,.22],[.3,1.02,.42],0,0],cad:[[-.62,.95,.3],[-.55,1.12,.72],[.62,.95,.3],[.55,1.12,.72],0,0],prato:[[-.6,.8,.25],[-.34,.84,.7],[.6,.8,.25],[.34,.84,.7],0,0],barr:[[-.72,.82,.2],[-.44,.74,.56],[.72,.82,.2],[.44,.74,.56],0,0],viva:[[-.66,1.25,.05],[-.72,1.75,.2],[.66,1.25,.05],[.72,1.75,.2],0,0]});
const bas=(c,o={})=>new T.MeshBasicMaterial({color:c,toneMapped:false,...o});
const whi=M(0xf6f7ff,.4),dk=M(0x2b2f42,.5),yel=M(0xffc81f,.5),redM=M(0xf0324a,.4),pink=M(0xff9fc0,.7),wood=M(0xa8683a,.8),met=M(0xb9c2d6,.32,{metalness:.55});
const sgn=(t,bg,w=512,h=128,fs=78,c='#fff')=>canv(w,h,g=>{g.fillStyle=bg;g.beginPath();g.roundRect(4,4,w-8,h-8,26);g.fill();g.fillStyle=c;g.font=`900 ${fs}px Poppins`;g.textAlign='center';t.split('|').forEach((q,i,a)=>g.fillText(q,w/2,h/2+fs*.35+(i-(a.length-1)/2)*fs*1.1))});
const plate=(t,bg,w,p,x,y,z,ww=512,hh=128,fs=78,c)=>{const m=new T.Mesh(new T.PlaneGeometry(w,w*hh/ww),new T.MeshBasicMaterial({map:sgn(t,bg,ww,hh,fs,c),transparent:true,toneMapped:false}));m.position.set(x,y,z);p.add(m);return m};
/* chapeu de festa */
const HAT=new T.Group();HD.add(HAT);{const t=canv(1024,1024,g=>{g.scale(4,4);g.fillStyle='#fff';g.fillRect(0,0,256,256);for(let i=0;i<8;i++){g.fillStyle=['#ff3d8a','#ffd23d','#2fc8e8','#8a5cff'][i%4];g.save();g.translate(i*64-128,0);g.beginPath();g.moveTo(0,0);g.lineTo(34,0);g.lineTo(162,256);g.lineTo(128,256);g.fill();g.restore()}});const q=new T.Mesh(new T.ConeGeometry(.27,.62,32,1),new T.MeshStandardMaterial({map:t,roughness:.6}));q.castShadow=true;HAT.add(q);for(let i=0;i<9;i++){const a=i/9*6.283;el(i%2?whi:yel,Math.cos(a)*.08,.3+.03*(i%3),Math.sin(a)*.08,.055,.055,.055,HAT)}}
const hatTo=(p,x,y,z,rz,s)=>{p.add(HAT);HAT.position.set(x,y,z);HAT.rotation.set(0,0,rz);HAT.scale.setScalar(s)};
/* barba branca que sai por baixo do vidro */
const BB=new T.Group();HD.add(BB);const bA=M(0xf4f4fa,.8),bB=M(0xd8dae6,.85),bC=M(0xffffff,.75),BC=11,BR_=11,bb=[];
for(let r=0;r<BR_;r++)for(let c=0;c<BC;c++)bb.push([el([bA,bB,bA,bC][(c*7+(r>8?1:0))%4],0,0,0,.1,.1,.1,BB),r,c]);
for(let i=0;i<15;i++){const a=(i/14-.5)*2.7;el(i%2?bA:bB,.4*Math.sin(a),-.1-.36*Math.cos(a),.2+.24*Math.cos(a),.085,.1,.075,BB)}
const beard=(len,t,wd=1)=>{BB.visible=len>.02;bb.forEach(([q,r,c])=>{const u=r/(BR_-1),x=(c/(BC-1)-.5)*2,w=(.33*Math.pow(1-u*u*.93,.8)+.02)*wd,l=len*(1-.42*x*x+.07*Math.sin(c*7.3)),sw=Math.sin(t*2.6+u*2.6+c*.5)*.05*u*len;q.position.set(x*w+sw,-.42-u*l,.5+.09*Math.sin(u*3)-.10*x*x+(c%2)*.035);const ry=l/(BR_-1)*1.9+.04;q.position.y-=ry*.62*(1-u);q.scale.set(w/BC*1.75+.012,ry,.075);q.rotation.z=sw*.8-x*.1})};
const mus=[-1,1].map(s=>{const q=el(bB,s*.1,-.185,.475,.115,.04,.035,HD);q.rotation.z=-s*.25;return q});
/* bengala */
const BG_=new T.Group();S.add(BG_);link(cy(wood,BG_),V(0,-.86,0),V(0,.12,0),.035);{const q=new T.Mesh(new T.TorusGeometry(.11,.035,10,24,Math.PI),wood);q.position.set(-.11,.12,0);q.castShadow=true;BG_.add(q)}
/* bolos */
function cake(p,{r=.45,h=.24,c1=0xf5b0c0,c2=0xfff4f8,n=1,vs=1,plateR=1.2,top=0}={}){const g=new T.Group();p.add(g);const a=cy(M(0xe8ecf6,.3),g);a.scale.set(r*plateR,.03,r*plateR);const b=cy(M(c1,.7),g);b.scale.set(r,h,r);b.position.y=.015+h/2;const m2=M(c2,.45),c=cy(m2,g);c.scale.set(r*1.03,h*.3,r*1.03);c.position.y=h;for(let i=0;i<14;i++){const an=i*.4488;el(m2,Math.cos(an)*r*.98,h*(.8-.18*(i%3)),Math.sin(an)*r*.98,r*.13,h*(.22+.1*(i%3)),r*.13,g)}
 for(let i=0;i<8;i++){const an=i*.785+.3;el(M([0xff3d5a,0xffd23d,0x2fc8e8][i%3],.4),Math.cos(an)*r*.86,h*1.2,Math.sin(an)*r*.86,r*.09,r*.09,r*.09,g)}
 const tp=[];for(let i=0;i<n;i++){const q=n==1?0:n<4?.32*r:r*.78*Math.sqrt((i+.5)/n),an=n<4?i*6.283/n+(n==2?0:.5):i*2.39996;tp.push([Math.cos(an)*q,h*1.15,Math.sin(an)*q])}
 const cs=[0x5cf2ff,0xff7ab0,0xffe066,0x9a8cff,0x7af0a0];inst(CG,M(0xffffff,.5),tp.map((v,i)=>[v[0],v[1]+.09*vs,v[2],.017*vs,.18*vs,.017*vs,0,0,0,cs[i%5]]),g);const tips=tp.map(v=>V(v[0],v[1]+.22*vs,v[2]));const f=inst(SG,bas(0xffd860),tips.map(v=>[v.x,v.y,v.z,.02*vs,.036*vs,.02*vs]),g);f.castShadow=false;g.userData.tips=tips;return g}
const CK1=cake(S,{r:.56,h:.26,n:124,c1:0x8a4a2c,c2:0xfff0f5}),CKV=cake(S,{r:.42,h:.3,n:0,c1:0xf2a0b8,c2:0xfff6e8}),CK2=cake(S,{r:.2,h:.13,n:2,c1:0x7ad0f0,c2:0xffffff}),CKS=cake(S,{r:.34,h:.2,n:1,vs:1.15,c1:0xffd98a,c2:0xff9fc8}),CKF=cake(S,{r:.4,h:.26,n:3,vs:1.4,c1:0xb07aff,c2:0xfff4c8});
const CX=[0xf5b0c0,0x8a4a2c,0x7ad0f0,0xffc05a,0x9ae08a].map((c,i)=>cake(S,{r:.38,h:.24,n:1,vs:1.5,c1:c,c2:[0xffffff,0xffd0e0,0xfff0a0,0xff7a8a,0xfff6ff][i]}));
/* poca de cobertura */
const POC=new T.Group();S.add(POC);const pcM=M(0xfff6e8,.2),pcR=M(0xf2a0b8,.25);const drips=[...Array(9)].map((_,i)=>el(i%3?pcM:pcR,0,0,0,.05,.1,.05,POC));const pud=[...Array(8)].map((_,i)=>el(i%3?pcM:pcR,(h2(i,1)-.5)*.7,.03,.75+(h2(i,2)-.5)*.5,.26,.035,.2,POC));
/* faiscas */
const NS=900,sg=new T.BufferGeometry(),sp_=new Float32Array(NS*3),sc_=new Float32Array(NS*3);sg.setAttribute('position',new T.BufferAttribute(sp_,3));sg.setAttribute('color',new T.BufferAttribute(sc_,3));const SPK=new T.Points(sg,new T.PointsMaterial({size:.14,map:glowT,vertexColors:true,transparent:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false}));SPK.frustumCulled=false;S.add(SPK);
const sparks=(g,t,pw)=>{const tp=g.userData.tips;SPK.visible=true;g.updateMatrixWorld(true);const v=V(0,0,0);for(let i=0;i<NS;i++){const q=(h2(i,3)+t*(1.3+h2(i,4)))%1,cyc=Math.floor(h2(i,3)+t*(1.3+h2(i,4))),an=h2(i+cyc*7,5)*6.283,e=h2(i,6+cyc%9);v.copy(tp[i%tp.length]);g.localToWorld(v);const R_=pw*(.15+.85*e)*q;v.x+=Math.cos(an)*R_*.8;v.z+=Math.sin(an)*R_*.6+.05;v.y+=R_*.95-1.0*pw*q*q*.7;sp_.set([v.x,v.y,v.z],i*3);const b=(1-q)*1.6;sc_.set([b,b*(.55+.4*e),b*(.15+.4*e*e)],i*3)}sg.attributes.position.needsUpdate=sg.attributes.color.needsUpdate=true};
const fl_=new T.PointLight(0xffb050,0,6);S.add(fl_);
/* mochila e bone da escola */
const SC=new T.Group();Z.add(SC);for(const s of[-1,1]){const q=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3([V(s*.3,1.2,-.2),V(s*.3,1.2,.18),V(s*.3,.95,.36),V(s*.34,.66,.3)]),24,.05,8),yel);q.castShadow=true;SC.add(q)}rb(M(0x2f7fe0,.5),.8,.86,.34,.12,0,1.02,-.46,SC);{const q=cy(yel,SC);q.scale.set(.04,.5,.04);q.position.set(-.3,1.62,-.45);el(pink,-.3,1.88,-.45,.045,.05,.045,SC)}
const BN=new T.Group();HD.add(BN);{const q=new T.Mesh(new T.SphereGeometry(.655,40,20,0,6.283,0,1.15),redM);q.castShadow=true;BN.add(q);const v=el(redM,-.42,.36,.33,.34,.04,.3,BN);v.rotation.set(.35,0,.45);el(whi,0,.66,0,.06,.035,.06,BN);BN.rotation.z=.12}
/* babador e chupeta */
const BIB=new T.Group();Z.add(BIB);el(M(0xfdfdff,.8),0,.9,.33,.3,.27,.1,BIB);{const q=new T.Mesh(new T.TorusGeometry(.28,.03,8,40),M(0xff8ab0,.7));q.position.set(0,.9,.36);q.scale.y=.9;BIB.add(q);plate('2','rgba(0,0,0,0)',.3,BIB,0,.9,.44,128,128,120,'#ff3d8a')}
const CH=new T.Group();S.add(CH);{const q=el(M(0x5cd0ff,.3),0,0,0,.1,.07,.03,CH);el(M(0xffe0b0,.4),0,0,-.06,.04,.04,.06,CH);const r=new T.Mesh(new T.TorusGeometry(.065,.016,8,24),M(0xff5a9a,.3));r.position.set(0,-.05,.06);CH.add(r)}
/* touca de bebe */
const TB=new T.Group();HD.add(TB);{const c=M(0x9adcff,.85);const q=new T.Mesh(new T.SphereGeometry(.67,44,28,0,6.283,0,1.9),c);q.rotation.x=-Math.PI/2+.05;q.castShadow=true;TB.add(q);for(let i=0;i<26;i++){const a=i/26*6.283;el(whi,Math.cos(a)*.6,Math.sin(a)*.58,.22,.095,.095,.07,TB)}for(const s of[-1,1])el(M(0xff8ab0,.6),s*.16,-.64,.38,.15,.09,.06,TB).rotation.z=s*.3;el(M(0xff5a9a,.6),0,-.64,.42,.055,.055,.05,TB)}
/* cadeirao flutuando em Jupiter */
const KD=new T.Group();S.add(KD);{const w=M(0xfff2e0,.5),c=M(0x5cc8b8,.7);for(const s of[-1,1])for(const z of[-.45,.45])link(cy(w,KD),V(s*.68,-1.0,z*1.5),V(s*.5,.42,z),.05);link(cy(w,KD),V(-.64,-.6,.6),V(.64,-.6,.6),.035);rb(c,1.15,.16,.95,.06,0,.42,0,KD);rb(c,1.15,1.35,.16,.08,0,1.12,-.55,KD);for(const s of[-1,1])rb(w,.1,.5,.9,.04,s*.62,.72,.1,KD);const t=rb(whi,1.55,.07,.62,.03,0,.72,.72,KD);const b=new T.Mesh(new T.SphereGeometry(.15,24,14,0,6.283,1.57,1.57),M(0xff8a5a,.4,{side:2}));b.position.set(.52,.9,.75);KD.add(b);el(M(0xffe08a,.6),.52,.89,.75,.13,.04,.13,KD)}
/* prato vazio */
const PV=new T.Group();S.add(PV);{const a=cy(whi,PV);a.scale.set(.52,.03,.52);const r=new T.Mesh(new T.TorusGeometry(.5,.035,10,50),M(0x4a7aff,.4));r.rotation.x=Math.PI/2;r.position.y=.02;PV.add(r);for(let i=0;i<14;i++)el(M(i%2?0xc88a58:0xf5b0c0,.8),(h2(i,1)-.5)*.6,.035,(h2(i,2)-.5)*.5,.025+.02*h2(i,3),.02,.025,PV);const v=cy(M(0x5cf2ff,.5),PV);v.scale.set(.02,.2,.02);v.rotation.z=1.57;v.position.set(.05,.04,.1)}
/* conjuntos de cenario */
const mts=(p,cols,n,seed,hh=5)=>{for(let i=0;i<n;i++){const g=new T.ConeGeometry(3+h2(i,seed)*4,hh*(.5+h2(i,seed+1)),9,6),a=g.attributes.position;for(let j=0;j<a.count;j++){const k=.8+.45*fb(a.getX(j)*.5+i*7,a.getY(j)*.6,a.getZ(j)*.5);a.setX(j,a.getX(j)*k);a.setZ(j,a.getZ(j)*k)}g.computeVertexNormals();const q=new T.Mesh(g,M(cols[i%cols.length],.95,{flatShading:true}));q.position.set((i/(n-1)-.5)*46,.6,-24-h2(i,seed+3)*7);p.add(q)}};
const Me=mk('merc');gnd(Me,0xa08c98,1.0,16,61);rocks(Me,0x75607a,14,19);mts(Me,[0x8a7488,0x6f5a70,0xa08a9c],9,37,4);
const Ve=mk('ven');gnd(Ve,0xd06a28,1.1,3,22);rocks(Ve,0x8a3a18,14,44);{const m=M(0x9a3f18,.95,{flatShading:true});for(const[x,z,h,r]of[[-6,-17,6,4.6],[5.5,-20,8,6]]){const q=new T.Mesh(new T.CylinderGeometry(r*.28,r,h,14,4),m);q.position.set(x,h/2-.4,z);Ve.add(q);const l=new T.Mesh(new T.CylinderGeometry(r*.24,r*.24,.2,16),bas(0xffb030));l.position.set(x,h-.38,z);Ve.add(l);glow(0xff7a20,5,Ve,x,h,z+1,.8)}}
const Ma=mk('mar');gnd(Ma,0xc8562c,1.0,7,33);rocks(Ma,0x8c3a20,12,52);mts(Ma,[0xb85a34,0x9a4526,0xd07a4a],9,12,4.5);{const g=new T.Group();g.position.set(0,0,-1.7);Ma.add(g);Ma.userData.b=g;rb(wood,3.3,1.75,.1,.05,0,2.35,0,g);const q=new T.Mesh(new T.PlaneGeometry(3.06,1.5),new T.MeshStandardMaterial({roughness:.95,map:canv(1024,512,c=>{c.fillStyle='#1f5a48';c.fillRect(0,0,1024,512);c.fillStyle='rgba(255,255,255,.05)';for(let i=0;i<14;i++)c.fillRect(h2(i,1)*900,h2(i,2)*480,260,22);c.fillStyle='#f4fff4';c.textAlign='center';c.font='800 78px Poppins';c.fillText('1 volta de Marte',512,105);c.fillStyle='#ffd86a';c.font='900 120px Poppins';c.fillText('687 dias',512,238)})}));q.position.set(0,2.35,.06);g.add(q);for(const s of[-1,1])link(cy(wood,g),V(s*1.4,-.1,0),V(s*1.4,1.6,0),.06)}
const Ju=mk('jup');const jT=ptex((x,y,z)=>{const w=fb(x*2.2+1,y*5,z*2.2)*.5,v=Math.sin(y*17+w*7)*.5+.5;return lm(lm([226,190,150],[176,104,66],v),[250,232,206],fb(x*3,y*11,z*3)*.9)},1024,512);const cm=[M(0xf2d4ac,1),M(0xd99a68,1),M(0xfbe8cc,1),M(0xc27a50,1)];const puffs=[...Array(30)].map((_,i)=>{const g=new T.Group();Ju.add(g);for(let k=0;k<5;k++)el(cm[i%4],(k-2)*.6,(h2(i,k)-.5)*.4,(h2(i,k+9)-.5)*.6,(.5+.5*h2(i,k+3))*1.2,.5+.25*h2(i,k+4),.7,g).castShadow=false;const row=i/30|0;g.userData={x:(h2(i,20)-.5)*20,y:-1.9-h2(i,21)*1.8+(i<8?0:0),z:2-h2(i,22)*16,v:.3+h2(i,23)*.5};return g});
const JB=pl(jT,Ju,{fog:false});JB.scale.setScalar(13);JB.position.set(3,-17.5,-22);JB.material.fog=false;
const Sa=mk('sat');const sT=ptex((x,y,z)=>{const v=.5+.5*Math.sin(y*15+fb(x*2,y*4,z*2)*1.5);return lm([238,206,146],[206,158,98],v)});const SB=new T.Group();Sa.add(SB);const sB=pl(sT,SB);sB.scale.set(3,2.75,3);const rg=rings(SB,[[3.7,4.5,0xcaa878,.75],[4.55,5.6,0xf0d8a8,.95],[5.7,6.3,0xb8946a,.85],[6.35,6.9,0xe8d0a4,.7]]);rg.rotation.x=Math.PI/2;SB.position.set(1.5,3.3,-15);SB.rotation.set(.32,0,.32);
{const l=[];for(let i=0;i<620;i++){const a=(h2(i,1)-.5)*30,z=3.2-h2(i,2)*15;l.push([a,-.12-.16*h2(i,3)-(i%9==0?.02:0),z,.08+.3*h2(i,4)**2,.07+.12*h2(i,5),.08+.26*h2(i,6)**2,i,i*2,0,['#f4ead8','#d8c4a4','#ffffff','#bfae96'][i%4]])}inst(new T.IcosahedronGeometry(1,0),M(0xffffff,.55,{flatShading:true}),l,Sa)}
const Ne=mk('net');const nT=ptex((x,y,z)=>{const v=fb(x*2+3,y*7,z*2+1);let k=lm([26,70,190],[86,160,255],v*1.3);const d=Math.hypot(x-.75,(y+.3)*1.6,z-.55);if(d<.32)k=lm([16,34,120],k,d/.32);if(fb(x*4+8,y*16,z*4)>.63)k=lm(k,[235,245,255],.7);return k},1024,512);const NB=pl(nT,Ne,{fog:false});NB.scale.setScalar(13);NB.position.set(-3,-16.8,-22);const nc=[M(0x4a86ea,1),M(0x7ab4ff,1),M(0xd8ecff,1)];const npf=[...Array(20)].map((_,i)=>{const g=new T.Group();Ne.add(g);for(let k=0;k<4;k++)el(nc[i%3],(k-1.5)*.7,(h2(i,k)-.5)*.3,(h2(i,k+9)-.5)*.6,.9+.6*h2(i,k+3),.3+.2*h2(i,k+4),.6,g).castShadow=false;g.userData={x:(h2(i,20)-.5)*20,y:-1.6-h2(i,21)*1.4,z:1-h2(i,22)*14,v:1.2+h2(i,23)*1.4};return g});
const PLC=new T.Group();S.add(PLC);{link(cy(wood,PLC),V(0,-3.8,0),V(0,.0,0),.07);rb(wood,1.62,1.0,.09,.05,0,.3,0,PLC);plate('PRÓXIMO BOLO:|EM 135 ANOS','#fff4d8',1.5,PLC,0,.3,.06,640,384,72,'#c0203a')}
/* planetas com rosto */
const face=(p,r,dkc=0x0a0a20)=>{const g=new T.Group();p.add(g);const ey=[-1,1].map(s=>{const e=new T.Group();e.position.set(s*.3*r,.12*r,.93*r);e.rotation.y=s*.3;g.add(e);el(ew,0,0,0,.17*r,.21*r,.07*r,e);el(pu,-s*.02*r,0,.05*r,.09*r,.12*r,.04*r,e);el(hi,.04*r,.06*r,.09*r,.035*r,.035*r,.02*r,e);return e});const mt=new T.Mesh(new T.TorusGeometry(.22*r,.035*r,10,30,Math.PI),bas(dkc));mt.rotation.z=Math.PI;mt.position.set(0,-.14*r,.97*r);g.add(mt);for(const s of[-1,1])el(M(0xff8ab0,.7,{transparent:true,opacity:.75}),s*.5*r,-.12*r,.84*r,.11*r,.07*r,.04*r,g);g.userData.ey=ey;return g};
const NF=new T.Group();S.add(NF);const nfB=pl(nT,NF,{fog:false});nfB.rotation.y=2.2;const nfF=face(NF,1);
const SF=new T.Group();S.add(SF);{const q=new T.Mesh(SG,bas(0xffc83a,{fog:false}));SF.add(q);glow(0xffb040,4.2,SF,0,0,-.6,.75);for(let i=0;i<14;i++){const a=i/14*6.283,c=new T.Mesh(new T.ConeGeometry(.17,.42,4),bas(i%2?0xff9a2a:0xffb83a));c.position.set(Math.cos(a)*1.22,Math.sin(a)*1.22,-.15);c.rotation.z=a-Math.PI/2;SF.add(c)}}const sfF=face(SF,1,0x8a2a10);
/* diagrama de orbita */
const Or=mk('orb');const oS=new T.Mesh(SG,bas(0xffe39a));Or.add(oS);const oG=glow(0xffa830,3.2,Or,0,0,0,.85);const oR=new T.Mesh(new T.TorusGeometry(1,.009,8,160),bas(0x8a94d8));oR.rotation.x=Math.PI/2;Or.add(oR);
const mcT=ptex((x,y,z)=>{let v=.55+.5*(fb(x*3+2,y*3,z*3)-.4);for(let i=0;i<34;i++){const a=h2(i,71)*6.283,b=Math.acos(2*h2(i,72)-1),d=Math.hypot(x-Math.sin(b)*Math.cos(a),y-Math.cos(b),z-Math.sin(b)*Math.sin(a)),r=.06+.16*h2(i,73)**2;if(d<r)v-=.14*(1-(d/r)**4);else if(d<r*1.22)v+=.13}return[225*v,205*v,200*v]});
const oM=pl(mcT,Or,{emissive:0x2a2420}),oN=pl(nT,Or,{emissive:0x0a1a50});const oT=[...Array(60)].map(()=>{const q=new T.Mesh(SG,bas(0xffd23d,{transparent:true}));Or.add(q);return q});Or.add(new T.PointLight(0xfff0d0,14,12));
/* mundo do ano curtinho: estrela ana vermelha enorme */
const Ex=mk('exo');gnd(Ex,0x7a2a3a,1.0,5,71);rocks(Ex,0x4a1626,12,62);mts(Ex,[0x6a2234,0x52182a,0x88304a],9,58,3.6);const rT=ptex((x,y,z)=>{const v=fb(x*5,y*5,z*5);return lm([255,96,40],[255,190,96],(v-.3)*2.4)});const RS_=new T.Mesh(new T.SphereGeometry(1,64,48),new T.MeshBasicMaterial({map:rT,toneMapped:false,fog:false}));RS_.scale.setScalar(8);RS_.position.set(-4,11,-42);Ex.add(RS_);{const q=glow(0xff5a20,34,Ex,-4,11,-43,.7);q.material.fog=false}
/* galaxia */
const Ga=mk('gal');const GL=new T.Group();Ga.add(GL);{const n=15000,p=new Float32Array(n*3),c=new Float32Array(n*3),k=new T.Color();for(let i=0;i<n;i++){const r=Math.pow(h2(i,1),.62)*3.2,arm=(i%4)*1.5708,sp=(h2(i,2)+h2(i,3)+h2(i,4)-1.5)*(.62-.08*r),a=arm+r*1.35+sp*1.3,b=r<.55?1:0;p.set([Math.cos(a)*r,(h2(i,5)-.5)*(.1+.42*Math.exp(-r*2.2)),Math.sin(a)*r],i*3);k.setHSL(b?.1:h2(i,6)>.86?.93:.6+.1*h2(i,7),.75,.38+.3*h2(i,8));const e=.35+.65*h2(i,9);c.set([k.r*e,k.g*e,k.b*e],i*3)}const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('color',new T.BufferAttribute(c,3));GL.add(new T.Points(g,new T.PointsMaterial({size:.075,map:glowT,vertexColors:true,transparent:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false})));glow(0xffd8a0,1.9,GL,0,0,0,.95)}
const gR=new T.Mesh(new T.TorusGeometry(1.6,.012,8,140),bas(0xffd23d,{transparent:true,opacity:.8}));gR.rotation.x=Math.PI/2;GL.add(gR);const gS=new T.Group();GL.add(gS);gS.add(new T.Mesh(SG,bas(0xfff2b0)));gS.children[0].scale.setScalar(.085);glow(0xffc040,.8,gS,0,0,0,1);
/* sala da festa */
const Fe=mk('festa');{const wl=canv(512,512,g=>{g.fillStyle='#3fb6b0';g.fillRect(0,0,512,512);for(let i=0;i<8;i+=2){g.fillStyle='#4cc4bd';g.fillRect(i*64,0,64,512)}});wl.repeat.set(3,1);const w=new T.Mesh(new T.PlaneGeometry(14,7),new T.MeshStandardMaterial({map:wl,roughness:.85}));w.position.set(0,3,-1.9);w.receiveShadow=true;Fe.add(w);const f=new T.Mesh(new T.PlaneGeometry(14,10),M(0xd88a52,.8));f.rotation.x=-Math.PI/2;f.position.z=2.6;f.receiveShadow=true;Fe.add(f);rb(whi,14,.22,.1,.03,0,.11,-1.84,Fe);
 const cl_=[0xff3d5a,0xffd23d,0x8a5cff,0xffffff,0xff8a3a];for(let j=0;j<2;j++)for(let i=0;i<13;i++){const u=(i-6)/6,x=u*3.1,y=(j?3.75:4.3)-.5*(1-u*u)*(j?1:.8);const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array([-.19,0,0,.19,0,0,0,-.38,0]),3));g.computeVertexNormals();const q=new T.Mesh(g,new T.MeshStandardMaterial({color:cl_[(i+j*2)%5],side:2,roughness:.8}));q.position.set(x,y,-1.7+j*.06);q.rotation.z=u*.18;Fe.add(q)}
 const wn=new T.Mesh(new T.CircleGeometry(.62,48),bas(0x0c1250));wn.position.set(-.82,2.85,-1.86);Fe.add(wn);for(let i=0;i<12;i++)el(bas(0xffffff),-.82+(h2(i,1)-.5)*.95,2.85+(h2(i,2)-.5)*.95,-1.85,.012,.012,.004,Fe);const wr=new T.Mesh(new T.TorusGeometry(.65,.075,12,50),M(0xfff0d8,.4));wr.position.set(-.82,2.85,-1.84);wr.castShadow=true;Fe.add(wr);
 const tb=cy(M(0xff7a9a,.8),Fe);tb.scale.set(.62,.7,.62);tb.position.set(1.05,.35,.05);const tp=cy(M(0xfff4f8,.8),Fe);tp.scale.set(.68,.05,.68);tp.position.set(1.05,.72,.05)}
const BL=[[-1.15,1.0,-.9,0xff3d5a],[-1.45,1.7,-1.2,0xffd23d],[1.35,2.75,-1.1,0x8a5cff],[.88,3.15,-1.2,0xff8a3a],[1.5,2.1,-1.3,0x5cd0ff]].map(([x,y,z,c])=>{const g=new T.Group();Fe.add(g);el(M(c,.18),0,0,0,.27,.33,.27,g);const k=new T.Mesh(new T.ConeGeometry(.05,.07,10),M(c,.3));k.position.y=-.35;g.add(k);link(cy(whi,g),V(0,-.38,0),V(.04,-1.0,0),.007);g.userData={x,y,z};return g});
const CON=[...Array(70)].map((_,i)=>{const q=new T.Mesh(new T.PlaneGeometry(.07,.045),new T.MeshBasicMaterial({color:[0xff3d5a,0xffd23d,0x8a5cff,0x5cf2ff,0xffffff][i%5],side:2}));S.add(q);return q});
/* cobertura na cara */
const LAM=new T.Group();HD.add(LAM);for(const[x,y,s]of[[-.17,-.2,.05],[.19,-.17,.045],[.05,-.33,.055],[-.08,-.12,.03],[.26,-.05,.03]])el(M([0xffffff,0xff9fc8][s>.048?0:1],.4),x,y,fz(x,y)-.0,s*1.2,s,s*.5,LAM);
const duck=new T.Group();S.add(duck);{const y=M(0xffd21f,.35,{emissive:0x7a5a00,emissiveIntensity:.35}),r=M(0xff7a1a,.4);el(y,0,.1,0,.2,.13,.14,duck);el(y,.12,.29,0,.1,.1,.095,duck);el(r,.23,.28,0,.055,.025,.05,duck);el(pu,.17,.33,.075,.016,.016,.01,duck);const q=new T.Mesh(new T.ConeGeometry(.07,.16,12),y);q.position.set(-.19,.17,0);q.rotation.z=.9;duck.add(q)}
/* paletas */
const CF={merc:[0x05040f,0x2a1a4a,2.0,.7,0xfff4e0,3.9,3.4,5.5,4.5,0xe8d8ff,0x8a6a70,.75,.24],
ven:[0xf09a30,0xffcf6a,0,0,0xffe0a0,3.0,-3,6,4.5,0xffd890,0xc05a20,1.2,.3],
mar:[0x8a7aa8,0xf0b088,0,0,0xffe8d0,3.3,-3.4,6,5,0xffe0d0,0xb0603a,1.0,.3],
jup:[0x7a4a6a,0xf2b888,.3,.2,0xffecd0,3.2,3.2,6,5,0xffe4c8,0xb06a40,1.05,.3],
sat:[0x120c34,0x5a3a72,1.9,.9,0xfff0d8,3.5,-3.4,5.5,5,0xf0e0ff,0x907058,.95,.28],
net:[0x041038,0x1f5ac8,1.4,.4,0xe4f2ff,3.0,3.2,5.5,5,0xc0dcff,0x2a50b8,1.0,.3],
orb:[0x07062a,0x241a5c,1.9,1.0,0xfff0d8,2.0,-3,5,5,0xb0b8ff,0x403070,.6,.22],
exo:[0x1a0414,0x8a2430,1.1,.4,0xffc8a0,3.3,-3.4,5.5,4.5,0xffb8a8,0x702038,1.0,.28],
gal:[0x02020e,0x0c0a34,1.6,.7,0xffffff,1.5,-3,5,5,0xa0b0ff,0x302060,.6,.2],
festa:[0x3fb6b0,0x3fb6b0,0,0,0xfff0d8,2.8,-2.6,6,6,0xfff4e4,0xb08060,1.05,.32]};
const E_={happy:{b:.012,r:.0,w:.16,s:.055,e:1},smug:{b:-.01,r:.12,w:.14,s:.05,e:.86},shock:{b:.05,r:.1,w:.1,s:-.01,e:1.13},worry:{b:.03,r:-.38,w:.12,s:-.05,e:1.05},flat:{b:-.025,r:0,w:.1,s:-.004,e:.72},angry:{b:-.03,r:.42,w:.13,s:-.02,e:.92},sleep:{b:-.01,r:-.1,w:.09,s:.02,e:.62}};
const SH=[
{s:'merc',k:'fogo',c:[.25,2.0,6.6,0,1.72,0],d:[0,1.9,5.8,0,1.72,0],p:'bolo',x:'shock',nN:1},
{s:'merc',k:'velas',c:[-.8,2.4,8.6,0,1.75,0],d:[-.4,2.2,7.8,0,1.75,0],p:'bolo',x:'shock',N:[.98,2.55,.1,.85],look:[0,-.5]},
{s:'merc',k:'barba',c:[.4,1.7,5.6,0,1.5,0],d:[.1,1.65,5.0,0,1.5,0],p:'beng',x:'shock',nN:1},
{s:'orb',k:'volta',c:[0,3.4,7.2,0,.15,0],d:[0,2.9,6.6,0,.1,0],N:[-.5,1.5,1.4,.62]},
{s:'ven',k:'venus',c:[-.4,2.0,6.8,0,1.65,0],d:[-.1,1.9,6.1,0,1.62,0],p:'bolo',x:'happy',nN:1},
{s:'ven',k:'derrete',c:[.7,2.1,9.0,0,1.65,0],d:[.3,1.9,8.2,0,1.6,0],p:'bolo',x:'worry',N:[-.95,2.6,.2,.85],look:[0,-.7]},
{s:'mar',k:'escola',c:[.5,1.9,6.6,0,1.8,0],d:[.2,1.8,6.0,0,1.8,0],p:'mochi',x:'worry',nN:1},
{s:'mar',k:'lousa',c:[-.4,2.0,9.4,0,1.95,0],d:[-.1,1.95,8.7,0,1.9,0],p:'shrug',x:'happy',N:[1.05,1.5,.5,.85],look:[.5,.0]},
{s:'jup',k:'bab',c:[.4,2.0,6.0,0,1.72,0],d:[.1,1.9,5.3,0,1.72,0],p:'cad',x:'flat',nN:1},
{s:'jup',k:'cadeirao',c:[-1.4,2.2,9.6,0,1.5,0],d:[-.6,2.0,8.9,0,1.5,0],p:'cad',x:'worry',N:[.98,2.75,.2,.85],look:[.5,.4]},
{s:'sat',k:'touca',c:[-.4,1.8,6.0,0,1.75,0],d:[-.1,1.8,5.3,0,1.75,0],p:'prato',x:'worry',nN:1},
{s:'sat',k:'um',c:[.7,2.0,9.6,0,1.75,0],d:[.2,1.9,8.7,0,1.75,0],p:'prato',x:'happy',N:[-.98,2.5,.2,.85],look:[-.4,.4]},
{s:'net',k:'vazio',c:[.3,2.2,6.5,0,1.65,0],d:[.1,2.1,5.8,0,1.65,0],p:'prato',x:'shock',nN:1},
{s:'net',k:'placa',c:[-.5,1.9,9.6,0,1.7,0],d:[-.1,1.8,9.0,0,1.7,0],p:'hug',x:'worry',N:[-1.0,2.95,.2,.85],look:[.6,.1]},
{s:'net',k:'cara',c:[.2,1.8,8.6,0,1.9,0],d:[0,1.8,7.8,0,1.95,0],p:'pointL',x:'happy',nN:1,look:[-.5,.6]},
{s:'orb',k:'neto',c:[0,3.4,7.2,0,.15,0],d:[0,2.9,6.6,0,.1,0],N:[.5,1.5,1.4,.62]},
{s:'exo',k:'quero',c:[.4,1.6,7.4,0,1.85,0],d:[.1,1.6,6.6,0,1.85,0],p:'viva',x:'happy',nN:1},
{s:'exo',k:'chuva',c:[-.5,1.9,9.8,0,1.85,0],d:[-.1,1.8,9.2,0,1.85,0],p:'panic',x:'shock',N:[1.0,3.2,-.2,.8],look:[0,.8]},
{s:'exo',k:'chega',c:[.3,1.7,6.8,0,1.6,0],d:[.1,1.7,6.2,0,1.6,0],p:'barr',x:'sleep',nN:1},
{s:'gal',k:'gal',c:[0,3.6,7.6,0,.2,0],d:[0,2.9,6.9,0,.1,0],N:[-.5,1.62,1.4,.62]},
{s:'festa',k:'segue',c:[.3,1.9,7.4,0,1.85,0],d:[0,1.85,6.7,0,1.82,0],p:'pointL',x:'shock',nN:1,look:[-.6,.5]},
{s:'festa',k:'fim',c:[-.3,1.8,7.2,0,1.78,0],d:[0,1.78,6.4,0,1.76,0],p:'you',x:'happy',N:[.86,2.6,.1,.75]}];
const st=L.map((l,i)=>i?l.t-.12:0);st.push(D.frames/D.fps);
const big=(s,y,k,c='#ffd23d',fs=84,x=W/2)=>{if(k<=0)return;o.save();o.translate(x,y);o.scale(k,k);txt(s,0,0,`900 ${fs}px Poppins`,c,20);o.restore()};
/* placar da idade */
function idade(pn,n,k,bg){if(k<=0)return;o.save();o.translate(W/2,292);o.scale(k,k);o.shadowColor='rgba(5,3,25,.45)';o.shadowBlur=26;o.shadowOffsetY=8;o.fillStyle='#fff';o.beginPath();o.roundRect(-300,-118,600,250,46);o.fill();o.shadowColor='transparent';o.fillStyle=bg;o.beginPath();o.roundRect(-210,-160,420,84,42);o.fill();o.textAlign='center';o.fillStyle='#fff';o.font='800 46px Poppins';o.fillText(pn,0,-101);o.fillStyle='#1c1440';o.font='900 128px Poppins';const s=''+n,w=o.measureText(s).width;o.font='800 56px Poppins';const v=n==1?'ano':'anos',w2=o.measureText(v).width,x=-(w+w2+22)/2;o.textAlign='left';o.font='900 128px Poppins';o.fillText(s,x,74);o.font='800 56px Poppins';o.fillStyle=bg;o.fillText(v,x+w+22,74);o.restore()}
const NO=['volta','neto','gal'],FLO=k=>['bab','cadeirao','vazio','placa','cara'].includes(k);
/* FRAME */
window.draw=(f,cover)=>{const t=f/D.fps;let i=0;while(i<SH.length-1&&t>=st[i+1])i++;const s=SH[i],a=t-st[i],du=st[i+1]-st[i],u=cl(a/du),k=s.k,sc=s.s,env=(D.env[f]||0)*.6+(D.env[f+1]||0)*.4,e=u*(1.6-.6*u),is=(...l)=>l.includes(k);
 for(const n in sets)sets[n].visible=n==sc;const talkZ=L[i].w=='z'&&t>=L[i].t-.03&&t<L[i].t+L[i].d,talkN=L[i].w=='n'&&t>=L[i].t-.03&&t<L[i].t+L[i].d;
 const cp=s.c.map((v,j)=>mix(v,s.d[j],e)),po=V(cp[0],cp[1],cp[2]),lo=V(cp[3],cp[4],cp[5]);po.sub(lo).multiplyScalar(1.12).add(lo);po.lerp(lo,.12*Math.exp(-a*7));
 let sk=k=='fogo'?.05*Math.exp(-a*1.2)+.012:0;if(k=='chuva')for(let j=0;j<5;j++){const q=a-(.5+j*.62)-.32;if(q>0)sk+=.05*Math.exp(-q*9)}po.x+=Math.sin(t*61)*sk+Math.sin(t*.9)*.03;po.y+=Math.cos(t*53)*sk+Math.sin(t*.7)*.02;if(cover){lo.y=1.42;po.lerp(lo,.24)}cam.position.copy(po);cam.up.set(FLO(k)?Math.sin(t*.55)*.03:0,1,0);cam.lookAt(lo);cam.updateMatrixWorld();sky.position.copy(cam.position);
 const c=CF[sc];U.a.value.set(c[0]);U.b.value.set(c[1]);U.s.value=c[2];U.n.value=c[3];U.t.value=t;U.be.value=0;key.color.set(c[4]);key.intensity=c[5];key.position.set(c[6],c[7],c[8]);key.target.position.set(0,1,0);hemi.color.set(c[9]);hemi.groundColor.set(c[10]);hemi.intensity=c[11];S.environmentIntensity=c[12];S.fog=sc=='ven'?new T.Fog(0xffc060,9,42):sc=='mar'?new T.Fog(0xeeb08c,16,60):null;rim.color.set(sc=='exo'?0xff7a50:sc=='net'?0x9fd0ff:0x88a0ff);rim.intensity=2;lamp.intensity=.25;nl.distance=3;
 /* nuvens */
 if(sc=='jup')puffs.forEach(g=>{const q=g.userData;g.position.set(((q.x+t*q.v+10)%20+20)%20-10,q.y+Math.sin(t*.8+q.x)*.08,q.z)});if(sc=='net')npf.forEach(g=>{const q=g.userData;g.position.set(((q.x+t*q.v+10)%20+20)%20-10,q.y,q.z)});JB.rotation.set(.25,t*.03,.1);NB.rotation.set(.2,2+t*.04,.15);sB.rotation.y=t*.08;
 /* orbitas */
 if(sc=='orb'){const mer=k=='volta',R_=mer?1.12:1.08,q=mer?6.283*cl(a/(du*.86)):mix(0,6.283,ss(.05,.62,u)),an=(mer?-1.2:.9)+q;oR.scale.set(R_,R_,1);oM.visible=mer;oN.visible=!mer;oS.scale.setScalar(mer?.4:.2);oG.scale.setScalar(mer?2.6:1.5);const b=mer?oM:oN;b.scale.setScalar(mer?.22:.23);b.position.set(Math.cos(an)*R_,0,-Math.sin(an)*R_);b.rotation.y=t;oT.forEach((m,j)=>{const w=an-(j+3)*.045;m.visible=(j+3)*.045<q;m.position.set(Math.cos(w)*R_,0,-Math.sin(w)*R_);m.scale.setScalar(.05*(1-j/60));m.material.opacity=1-j/60})}
 if(sc=='gal'){GL.rotation.set(.12,t*.05,.18);const an=a*3.4;gS.position.set(Math.cos(an)*1.6,.02,-Math.sin(an)*1.6)}
 if(sc=='mar')Ma.userData.b.position.y=k=='lousa'?.5:0;
 if(sc=='exo')RS_.rotation.y=t*.05;
 /* ze */
 Z.visible=!NO.includes(k);N.visible=!s.nN&&!cover;if(N.visible){N.position.set(...s.N.slice(0,3));N.scale.setScalar(s.N[3])}
 const fat=k=='chega'?.75:0,sit=is('bab','cadeirao');Z.position.set(0,.02,0);Z.rotation.set(0,0,0);Z.scale.setScalar(1);
 if(sit){Z.position.set(0,.1+Math.sin(t*1.2)*.05,0);Z.rotation.z=Math.sin(t*.9)*.03;KD.position.set(0,Z.position.y-.02,0);KD.rotation.z=Z.rotation.z}KD.visible=sit;
 if(is('vazio','placa','cara')){Z.position.y=.1+Math.sin(t*1.3)*.06;Z.rotation.set(Math.sin(t*.9)*.05,Math.sin(t*.6)*.1,Math.sin(t*.8)*.06)}
 if(k=='placa')Z.position.x=-.38;if(k=='cara')Z.position.set(.55,-.25+Math.sin(t*1.3)*.05,.2);if(k=='quero')Z.position.y+=Math.abs(Math.sin(a*6.5))*.16;if(k=='chega')Z.rotation.z=Math.sin(t*2.4)*.07;if(sc=='festa')Z.position.x=k=='segue'?-.05:-.22;if(k=='segue'&&a>1.1&&a<2.5)Z.position.y+=Math.abs(Math.sin(a*7))*.1;
 /* figurino */
 const old=sc=='merc',ven=sc=='ven';beard(old?(k=='fogo'?0:k=='velas'?.62*ss(.25,1,u):.62+.12*pop(a*1.5)):0,t,1.05);mus.forEach(q=>q.visible=ven||old&&k!='fogo');hair.color.set(old&&k!='fogo'?new T.Color(0x24120c).lerp(new T.Color(0xeeeef4),k=='velas'?ss(.2,.9,u):1):ven?0x8a8078:0x24120c);if(ven)mus.forEach(q=>q.material=bB);
 BG_.visible=k=='barba';if(BG_.visible){BG_.position.set(.62,.9,.62);BG_.rotation.z=Math.sin(t*3)*.03}
 SC.visible=BN.visible=sc=='mar';BIB.visible=sit;TB.visible=sc=='sat';CH.visible=k=='bab'||k=='cadeirao';if(CH.visible){CH.position.set(.55,Z.position.y+1.2,.92);CH.rotation.set(0,-.2,.3+Math.sin(t*5)*.15)}LAM.visible=k=='chega';
 HAT.visible=['merc','net','exo','festa','ven'].includes(sc)&&!(k=='chuva')&&k!='chega'&&k!='placa';if(k=='cara')hatTo(NF,.12,1.22,0,-.12,1.5);else if(k=='segue')hatTo(HD,-.05,.86,0,.1,1);else if(ven)hatTo(HD,.1,.84,0,-.35-.25*(k=='derrete'?u:0),1);else hatTo(HD,-.05,.86,0,.1,1);
 /* bolos */
 for(const q of[CK1,CKV,CK2,CKS,CKF])q.visible=false;SPK.visible=false;fl_.intensity=0;POC.visible=false;
 if(is('fogo','velas')){CK1.visible=true;CK1.position.set(Math.sin(t*23)*.012,.72+Math.sin(t*17)*.012,.78);CK1.rotation.z=Math.sin(t*9)*.03;sparks(CK1,t,k=='fogo'?1.5+.9*Math.exp(-a*1.5):.85);fl_.intensity=5+2*Math.sin(t*31);fl_.position.set(0,1.5,1.3)}
 if(ven){CKV.visible=true;const m=k=='venus'?.35*u:mix(.35,1,ss(0,.75,u));CKV.position.set(0,.76,.78);CKV.scale.set(1+.18*m,1-.78*m,1+.18*m);POC.visible=true;drips.forEach((q,j)=>{const an=.3+j*.33,x=Math.cos(an)*.52,z=Math.sin(an)*.42,v=((h2(j,2)+t*(.5+.4*h2(j,3)))%1),on=m>.1+.05*j;q.visible=on;const ln=.1+.26*m*v;q.position.set(x,.76-ln*.8-(v>.8?(v-.8)*3:0),.78+z*.6);q.scale.set(.045,ln*(v>.8?.4:1),.045)});pud.forEach((q,j)=>{const g=ss(.3+.06*j,1,m);q.visible=g>0;q.scale.set(.3*g,.035,.22*g)})}
 if(sit){CK2.visible=true;CK2.position.set(-.38,Z.position.y+.76,.78);fl_.intensity=0}
 if(sc=='sat'){CKS.visible=true;CKS.position.set(0,.74,.8);CKS.rotation.z=Math.sin(t*2)*.02;sparks(CKS,t,.22)}
 if(sc=='festa'){CKF.visible=true;CKF.position.set(1.05,.76,.05);sparks(CKF,t,.25)}
 PV.visible=k=='vazio';if(PV.visible){PV.position.set(0,.86+Z.position.y,.78);PV.rotation.set(.25,t*.3,0)}
 PLC.visible=k=='placa';if(PLC.visible){PLC.position.set(.5,2.3+Math.sin(t*1.1)*.05,-.35);PLC.rotation.set(0,-.12,.03*Math.sin(t*1.4));PLC.scale.setScalar(pop(a-.7)||.001)}
 const T0=[[-.86,0,.1],[.86,0,.1],[-.86,.42,.1],[.86,.42,.1],[0,2.42,0]];CX.forEach((q,j)=>{q.visible=is('chuva','chega');if(!q.visible)return;const h=k=='chega'?9:a-(.5+j*.62),g=T0[j],y=h<0?9:mix(5.5,g[1],Math.min(1,(h/.32)**2));q.visible=h>0;const b=h>.32?Math.exp(-(h-.32)*7)*Math.sin((h-.32)*26)*.14:0;q.position.set(g[0],y+.02+(j==4&&h>.32?HD.position.y-1.72:0),g[2]);q.scale.set(1-b,1+b,1-b);if(j==4&&k=='chega')q.visible=false});
 if(k=='chuva'&&a>3.1){fl_.intensity=0}
 /* rostos */
 NF.visible=k=='cara';if(NF.visible){NF.position.set(-.5,2.55+Math.sin(t*1.4)*.05,-1.6);NF.scale.setScalar(.95);NF.rotation.set(0,.15,Math.sin(t*1.7)*.06)}
 SF.visible=sc=='festa';if(SF.visible){SF.position.set(-.82,2.83+Math.sin(t*1.5)*.03,-1.35);SF.scale.setScalar(k=='segue'?.36*pop(a+.02):.36);SF.rotation.z=Math.sin(t*2)*.08}
 for(const g of[nfF,sfF])g.userData.ey.forEach(q=>q.scale.y=(t*.53)%1<.05?.1:1);
 BL.forEach((g,j)=>{const q=g.userData;g.position.set(q.x+Math.sin(t*.9+j)*.04,q.y+Math.sin(t*1.2+j*2)*.05,q.z)});
 CON.forEach((q,j)=>{q.visible=sc=='festa'||k=='quero'&&false;if(!q.visible)return;const v=(h2(j,2)+t*(.16+.1*h2(j,3)))%1;q.position.set((h2(j,1)-.5)*3.4+Math.sin(t*2+j)*.08,4.4*(1-v),-1+2.2*h2(j,4));q.rotation.set(t*3+j,t*2+j,j)});
 /* patinho: enfeite do segundo bolo da esquerda */
 duck.visible=is('chuva','chega')&&CX[2].visible;if(duck.visible){duck.position.copy(CX[2].position);duck.position.y+=.27;duck.position.x+=-.16;duck.position.z+=.14;duck.rotation.set(0,-.2,0);duck.scale.setScalar(.72)}
 {let x=E_[s.x||'flat'],p=P[s.p||'idle'];if(k=='venus'&&u>.5)x=E_.shock;if(k=='derrete'&&u>.6)x=E_.shock;if(k=='escola'&&u<.3)x=E_.happy;if(k=='lousa'&&u>.55){p=P.hug;x=E_.worry}if(k=='vazio'&&u<.3)x=E_.happy;if(k=='segue'){if(a>.9)x=E_.happy;if(a>1.0)p=P.viva;if(a>2.6)p=P.pointL;if(a>4)p=P.you}if(k=='fim')p=u<.25?P.you:u<.72?P.shrug:P.you;
  const en=ss(0,.16,a);p=p.map((q,j)=>Array.isArray(q)?q.map((v,m)=>mix(P.idle[j][m],v,(i==0?1:.35+.65*en))*(m==0?1+.35*fat:1)):q);if(is('chuva','quero')){const w=Math.sin(t*10)*.08;p=p.map((q,j)=>j==1?[q[0],q[1]+w,q[2]]:j==3?[q[0],q[1]-w,q[2]]:q)}
  arms(p,t,k=='fogo');AR.forEach(A=>{for(const q of[A.a,A.b]){q.scale.x*=1+.4*fat;q.scale.z*=1+.4*fat}A.sh.position.x=A.s*(.34+.16*fat)});
  const b_=Math.sin(t*2.4)*.012;body.scale.set((1+.7*fat)*(1-b_*.5),1+b_,1+.65*fat);HD.position.y=1.72+b_*1.5+(talkZ?env*.03:0);
  let lk=s.look||[0,0];if(k=='fogo')lk=[Math.sin(t*6)*.25,-.55];if(k=='barba')lk=[Math.sin(t*2)*.3,-.8];if(k=='venus')lk=u<.5?[0,.1]:[0,-.8];if(k=='escola')lk=[Math.sin(t*2)*.4,.1];if(k=='bab')lk=u<.45?[0,.2]:[0,-.8];if(k=='touca')lk=[.3,.3];if(k=='vazio')lk=u<.3?[0,.1]:[Math.sin(t*4)*.5,-.6];if(k=='quero')lk=[0,.5];if(k=='chega')lk=[-.3,.4];if(k=='segue')lk=a<1?[-.6,.5]:[0,.1];if(k=='fim')lk=u>.3&&u<.6?[.5,.3]:[0,0];if(k=='derrete')lk=u<.55?[0,-.7]:[-.5,.4];
  HD.rotation.set(-lk[1]*.2+(talkZ?Math.sin(t*6)*.025:0),lk[0]*.4+Math.sin(t*1.1)*.03,Math.sin(t*1.7)*.03);
  LG.forEach(l=>{const w=FLO(k)?Math.sin(t*2.6+l.s*1.5)*.12:0,q=sit?1:0,X=l.s*(.21+.08*fat);link(l.a,V(l.s*(.18+.05*fat),.55,0),V(X,.16+q*.32,.02+w+q*.55),.145*(1+.3*fat));l.b.position.set(X,.09+q*.34,.07+w+q*.68);l.b.rotation.x=FLO(k)&&!q?w*1.2+.25:q?-1.1:0});
  const bl=(t*.37+.13)%1<.045||(t*.61+.4)%1<.03?.1:1;eyes.forEach(([g,q])=>{g.scale.y=x.e*bl;g.scale.x=mix(1,x.e,.5);q.position.set(lk[0]*.045,lk[1]*.045,0)});brows.forEach((q,j)=>{const m=j?1:-1;q.position.y=.215+x.b+(talkZ?env*.012:0);q.rotation.z=Math.PI/2+m*x.r});
  mouth(x.w*(talkZ?1-env*.18:1),x.s,talkZ?.012+env*.12:x==E_.shock?.07:x==E_.happy?.05:0);
  cheek.forEach(q=>q.visible=false);if(k=='chega'){cheek.forEach(q=>{q.visible=true;q.scale.set(.13,.12,.12);q.position.z=.33})}scf.visible=false}
 if(N.visible){nl.intensity=.4;N.position.y+=Math.sin(t*2.3)*.045;N.lookAt(cam.position.x*.6,cam.position.y,cam.position.z);N.rotation.z+=Math.sin(t*1.9)*.07;nb.forEach((q,j)=>{const v=talkN?.02+env*.075*(.5+.5*Math.sin(t*31+j*1.7)):.012;q.scale.set(.02,v,.012)});const q=(t*.43)%1<.04?.15:1;ne.forEach(m=>m.scale.y=.045*q)}else nl.intensity=0;nl.position.set(0,0,.5);
 R.render(S,cam);o.drawImage(R.domElement,0,0,W,H);
 if(k=='fogo'&&a<.5){o.fillStyle=`rgba(255,236,190,${.22*Math.exp(-a*9)})`;o.fillRect(0,0,W,H)}
 const vg=o.createRadialGradient(W/2,H*.45,H*.3,W/2,H*.5,H*.72);vg.addColorStop(0,'rgba(5,3,25,0)');vg.addColorStop(1,'rgba(5,3,25,.34)');o.fillStyle=vg;o.fillRect(0,0,W,H);
 if(cover){txt(cover[0],W/2,1420,`900 ${cover[2]||140}px Poppins`,'#fff',30);txt(cover[1],W/2,1612,`900 ${cover[3]||150}px Poppins`,'#ffd23d',32);return}
 if(t<3.7)qbox(t,t<.3?mix(.9,1,ss(0,.3,t)):1-ss(3.5,3.7,t)*.999);
 const cnt=(x0,x1,d0=.2,d1=.9)=>Math.round(mix(x0,x1,ss(d0,d1,a)));
 if(i==1&&t>3.7)idade('MERCÚRIO',Math.round(mix(30,124,ss(3.8,5.0,t))),pop(t-3.75),'#7a5a8a');if(i==2)idade('MERCÚRIO',124,1,'#7a5a8a');
 if(i==4||i==5)idade('VÊNUS',i==4?cnt(124,48):48,i==4?pop(a-.1):1-ss(1.4,1.55,a),'#e0701a');if(i==5)pill('464 °C',270,pop(a-1.6),'#d8301a',84);
 if(i==6)idade('MARTE',cnt(48,15),pop(a-.1),'#c8481f');if(i==7)pill('MESMO CORPO, OUTRA CONTA',270,pop(a-.3),'#c8481f',50);
 if(i==8||i==9)idade('JÚPITER',2,i==8?pop(a-.1):1,'#b8683a');if(i==9)big('1 volta = quase 12 anos',1330,pop(a-2.0),'#fff',58);
 if(i==10||i==11)idade('SATURNO',1,i==10?pop(a-.45):1-ss(1.0,1.15,a),'#c08a30');if(i==11)pill('1º BOLO: AOS 29 E MEIO',270,pop(a-1.2),'#c08a30',56);
 if(i==12)idade('NETUNO',0,pop(a-.1),'#2458d0');if(i==13)pill('URANO TAMBÉM: ZERO',270,pop(a-.3),'#2458d0',62);
 if(i==3){pill('1 VOLTA = 1 ANO',270,pop(a-.15),'#4a3ab8',70);big('Dia '+Math.max(1,Math.round(88*cl(a/(du*.86)))),1290,pop(a-.5),'#ffd23d',110);big('MERCÚRIO: 88 DIAS',430,pop(a-3.4),'#5cf2ff',72)}
 if(i==15){pill('NETUNO: 1ª VOLTA',270,pop(a-.1),'#2458d0',70);big(''+Math.round(mix(1846,2011,ss(.05,.62,u))),1290,pop(a-.1),u>.62?'#5dff9a':'#ffd23d',140*(1+.08*Math.max(0,Math.sin(cl((u-.62)*8)*3.14))));big('descoberto em 1846',430,pop(a-.25),'#fff',58)}
 if(i==17){const n=[0,1,2,3,4].filter(j=>a>.5+j*.62+.3).length;pill('K2-137 b: ANO DE 4,3 HORAS',270,pop(a-.15),'#b8283a',50);if(n)big(n+(n==1?' bolo':' bolos'),1330,pop(a-(.8+(n-1)*.62)),'#ffd23d',104)}
 if(i==19){pill('1 VOLTA: 230 MILHÕES DE ANOS',270,pop(a-.15),'#5a3ab8',46);big('~'+Math.max(1,cnt(1,20,.3,du*.75))+' voltas',1300,pop(a-.3),'#ffd23d',104)}
 if(i==20)pill('SEGUE O ZÉ',270,pop(a-2.4)*(1+.03*Math.sin(t*7)),'#ff3d5a',78);if(i==21)pill('CONTA NOS COMENTÁRIOS',270,pop(a-1.2),'#ff3d5a',54);
 captions(i,t)};
window.shots=st;draw(0);window.ready=true;
