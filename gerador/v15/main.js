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
function qbox(a,k){o.save();o.translate(W/2,215);o.scale(k,k);o.shadowColor='rgba(5,3,25,.45)';o.shadowBlur=26;o.shadowOffsetY=8;o.fillStyle='#fff';o.beginPath();o.roundRect(-405,-84,810,226,42);o.fill();o.shadowColor='transparent';o.fillStyle='#ff3d5a';o.beginPath();o.roundRect(-215,-122,430,72,36);o.fill();o.textAlign='center';o.fillStyle='#fff';o.font='800 38px Poppins';o.fillText('PERGUNTA DO DIA',0,-72);o.fillStyle='#1c1440';o.font='900 58px Poppins';o.fillText('E se você jogasse bola',0,30,750);o.fillText('em cada planeta?',0,106);o.restore()}
const canv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;return t};
const inst=(g,m,l,p)=>{const q=new T.InstancedMesh(g,m,l.length),d=new T.Object3D();l.forEach((e,i)=>{d.position.set(e[0],e[1],e[2]);d.scale.set(e[3],e[4]??e[3],e[5]??e[3]);d.rotation.set(e[6]||0,e[7]||0,e[8]||0);d.updateMatrix();q.setMatrixAt(i,d.matrix);if(e[9]!==undefined)q.setColorAt(i,new T.Color(e[9]))});q.castShadow=q.receiveShadow=true;q.frustumCulled=false;p.add(q);return q};

/* V15: e se voce jogasse bola em cada planeta */
Object.assign(P,{viva:[[-.66,1.25,.05],[-.72,1.75,.2],[.66,1.25,.05],[.72,1.75,.2],0,0],chuta:[[-.72,1.0,.1],[-1.0,1.25,.3],[.7,.95,-.15],[.92,.85,-.4],0,0],bola:[[-.62,.86,.25],[-.36,.98,.62],[.62,.86,.25],[.36,.98,.62],0,0],trave:[[-.5,1.4,.1],[-.2,1.95,.2],[.5,1.4,.1],[.2,2.05,.2],0,0]});
const bas=(c,o={})=>new T.MeshBasicMaterial({color:c,toneMapped:false,...o});
const whi=M(0xf6f7ff,.4),dk=M(0x2b2f42,.5),yel=M(0xffc81f,.5),redM=M(0xf0324a,.4),wood=M(0xa8683a,.8),met=M(0xb9c2d6,.32,{metalness:.55});
const sgn=(t,bg,w=512,h=128,fs=78,c='#fff')=>canv(w,h,g=>{g.fillStyle=bg;g.beginPath();g.roundRect(4,4,w-8,h-8,26);g.fill();g.fillStyle=c;g.font=`900 ${fs}px Poppins`;g.textAlign='center';t.split('|').forEach((q,i,a)=>g.fillText(q,w/2,h/2+fs*.35+(i-(a.length-1)/2)*fs*1.1))});
const plate=(t,bg,w,p,x,y,z,ww=512,hh=128,fs=78,c)=>{const m=new T.Mesh(new T.PlaneGeometry(w,w*hh/ww),new T.MeshBasicMaterial({map:sgn(t,bg,ww,hh,fs,c),transparent:true,toneMapped:false}));m.position.set(x,y,z);p.add(m);return m};
const tube=(m,p,a,b,r)=>{const q=cy(m,p);link(q,a,b,r);return q};
/* bola: 12 gomos escuros (icosaedro) e costuras */
const IC=[];{const f=(1+Math.sqrt(5))/2,n=Math.hypot(1,f);for(const a of[-1,1])for(const b of[-f,f]){IC.push([0,a/n,b/n],[a/n,b/n,0],[b/n,0,a/n])}}
const DO=[];for(let i=0;i<12;i++)for(let j=i+1;j<12;j++)for(let k=j+1;k<12;k++){const d=(a,b)=>IC[a][0]*IC[b][0]+IC[a][1]*IC[b][1]+IC[a][2]*IC[b][2];if(d(i,j)>.4&&d(j,k)>.4&&d(i,k)>.4){const v=[0,1,2].map(q=>IC[i][q]+IC[j][q]+IC[k][q]),l=Math.hypot(...v);DO.push(v.map(x=>x/l))}}
const bT=ptex((x,y,z)=>{let m=-1;for(const v of IC)m=Math.max(m,v[0]*x+v[1]*y+v[2]*z);if(m>.94)return m>.95?[34,40,92]:[20,24,60];let a=-1,b=-1;for(const v of DO){const d=v[0]*x+v[1]*y+v[2]*z;if(d>a){b=a;a=d}else if(d>b)b=d}return a-b<.022?[150,156,180]:[250,250,252]},768,384);
const BM=new T.MeshStandardMaterial({map:bT,roughness:.42});
const bGeo=new T.SphereGeometry(1,48,36),bBase=bGeo.attributes.position.array.slice();
const BO=new T.Mesh(bGeo,BM);BO.castShadow=BO.receiveShadow=true;BO.frustumCulled=false;S.add(BO);
let bSt='';const deform=(mo,k)=>{const key=mo+k.toFixed(3);if(key==bSt)return;bSt=key;const a=bGeo.attributes.position;for(let i=0;i<a.count;i++){let x=bBase[i*3],y=bBase[i*3+1],z=bBase[i*3+2];if(mo=='murcha'){const n=fb(x*2.1+3,y*2.1,z*2.1+1,3),c=1-k*(.22+1.15*Math.max(0,n-.33));x*=c;y*=c*(1-.18*k);z*=c}else if(mo=='derrete'){const az=Math.atan2(z,x),g=Math.pow(Math.max(0,Math.sin(az*3+.6)),2)*(.75+.5*Math.sin(az*2+1))+.55*Math.pow(Math.max(0,Math.sin(az*5+2.2)),3),q=ss(.25,-.75,y),s=1+k*.34*(1-Math.abs(y))-k*.12*q;x*=s;z*=s;y=y*(1-.52*k)-k*q*(.12+1.75*g)*(.35+.65*Math.hypot(x,z))}a.setXYZ(i,x,y,z)}a.needsUpdate=true;bGeo.computeVertexNormals()};
/* trave com rede */
const goal=(p,w=2.5,h=1.75,d=.8,m=whi,r=.05)=>{const g=new T.Group();p.add(g);const A=V(-w/2,0,0),B=V(w/2,0,0),C=V(-w/2,h,0),E=V(w/2,h,0),F=V(-w/2,0,-d),G=V(w/2,0,-d),I=V(-w/2,h,-d*.45),J=V(w/2,h,-d*.45);tube(m,g,A,C.clone().add(V(0,r*.6,0)),r);tube(m,g,B,E.clone().add(V(0,r*.6,0)),r);tube(m,g,C,E,r);for(const[a,b]of[[C,I],[E,J],[I,F],[J,G],[F,G],[A,F],[B,G]])tube(met,g,a,b,r*.4);
 const q=[],ln=(a,b)=>q.push(a.x,a.y,a.z,b.x,b.y,b.z),gr=(a,b,c,e,n,k)=>{const L_=(u,v)=>a.clone().lerp(b,u).lerp(c.clone().lerp(e,u),v);for(let i=0;i<=n;i++)for(let j=0;j<k;j++)ln(L_(i/n,j/k),L_(i/n,(j+1)/k));for(let j=0;j<=k;j++)ln(L_(0,j/k),L_(1,j/k))};gr(F,G,I,J,16,11);gr(I,J,C,E,16,3);gr(A,F,C,I,5,11);gr(B,G,E,J,5,11);const bg=new T.BufferGeometry();bg.setAttribute('position',new T.Float32BufferAttribute(q,3));g.add(new T.LineSegments(bg,new T.LineBasicMaterial({color:0xffffff,transparent:true,opacity:.6})));return g};
/* linhas do campo que seguem o relevo */
const hy=(g,x,z)=>{const a=g.geometry.attributes.position,u=cl((x+23)/46)*170,v=cl((z+9+20)/40)*150,i=Math.min(169,u|0),j=Math.min(149,v|0),f=u-i,k=v-j,h=(p,q)=>a.getY(q*171+p);return mix(mix(h(i,j),h(i+1,j),f),mix(h(i,j+1),h(i+1,j+1),f),k)};
const risco=(p,g,pts,w=.09,c=0xffffff)=>{const v=[],ix=[];let n=0;const P_=[];for(let i=0;i<pts.length-1;i++){const[a,b]=pts[i],[d,e]=pts[i+1],s=Math.max(1,Math.ceil(Math.hypot(d-a,e-b)/.18));for(let j=0;j<s;j++)P_.push([mix(a,d,j/s),mix(b,e,j/s)])}P_.push(pts.at(-1));P_.forEach(([x,z],i)=>{const q=P_[Math.min(i+1,P_.length-1)],r=P_[Math.max(i-1,0)],l=Math.hypot(q[0]-r[0],q[1]-r[1])||1,nx=-(q[1]-r[1])/l*w/2,nz=(q[0]-r[0])/l*w/2;for(const s of[-1,1])v.push(x+nx*s,Math.max(hy(g,x+nx*s,z+nz*s),hy(g,x,z))+.022,z+nz*s);if(i)ix.push(n-2,n-1,n,n-1,n+1,n);n+=2});const b=new T.BufferGeometry();b.setAttribute('position',new T.Float32BufferAttribute(v,3));b.setIndex(ix);b.computeVertexNormals();const m=new T.Mesh(b,new T.MeshStandardMaterial({color:c,roughness:.9,side:2,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));m.receiveShadow=true;p.add(m)};
const arco=(cx,cz,r,a,b)=>[...Array(33)].map((_,i)=>{const t=mix(a,b,i/32);return[cx+Math.cos(t)*r,cz+Math.sin(t)*r]});
const band=(p,x,y,z,c)=>{const g=new T.Group();g.position.set(x,y,z);p.add(g);tube(whi,g,V(0,-.1,0),V(0,1.15,0),.025);const q=new T.Mesh(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute([0,1.15,0,0,.75,0,.5,.95,0],3)),new T.MeshBasicMaterial({color:c,side:2,toneMapped:false}));g.add(q);return g};
const mts=(p,cols,n,seed,hh=5)=>{for(let i=0;i<n;i++){const g=new T.ConeGeometry(3+h2(i,seed)*4,hh*(.5+h2(i,seed+1)),9,6),a=g.attributes.position;for(let j=0;j<a.count;j++){const k=.8+.45*fb(a.getX(j)*.5+i*7,a.getY(j)*.6,a.getZ(j)*.5);a.setX(j,a.getX(j)*k);a.setZ(j,a.getZ(j)*k)}g.computeVertexNormals();const q=new T.Mesh(g,M(cols[i%cols.length],.95,{flatShading:true}));q.position.set((i/(n-1)-.5)*46,.6,-24-h2(i,seed+3)*7);p.add(q)}};
/* Venus: trave derretida */
const Ve=mk('ven'),gVe=gnd(Ve,0xb08a28,.9,3,24);mts(Ve,[0x8a6a1c,0x6e4e18,0xa07a24],9,41,5);{const m=M(0x7a4a18,.95,{flatShading:true});for(const[x,z,h,r]of[[-5.5,-18,7,4.6]]){const q=new T.Mesh(new T.CylinderGeometry(r*.28,r,h,14,4),m);q.position.set(x,h/2-.4,z);Ve.add(q);const l=new T.Mesh(new T.CylinderGeometry(r*.24,r*.24,.2,16),bas(0xffb030));l.position.set(x,h-.38,z);Ve.add(l);glow(0xff7a20,5,Ve,x,h,z+1,.8)}}
risco(Ve,gVe,[[-7,-2.6],[7,-2.6]]);risco(Ve,gVe,[[-3,-2.6],[-3,1.6],[3,1.6],[3,-2.6]]);
{const g=goal(Ve,2.7,2.1,.8,M(0xffe9b0,.4),.06);g.position.set(0,0,-2.6);g.traverse(q=>{if(q.isMesh){q.geometry=q.geometry.clone()}});Ve.userData.g=g;for(let i=0;i<9;i++)el(M(0xffe9b0,.35),(i/8-.5)*2.6,2.0-.12*h2(i,4),0,.06,.1+.16*h2(i,5),.06,g)}
/* poca e pingos da bola */
const POC=new T.Group();S.add(POC);const pA=M(0xf4f5fb,.25),pB=M(0x22285c,.3),drips=[...Array(8)].map((_,i)=>el(i%3?pA:pB,0,0,0,.05,.1,.05,POC)),pud=[...Array(8)].map((_,i)=>el(i%3?pA:pB,.38+(h2(i,1)-.5)*.62,.035,.7+(h2(i,2)-.5)*.45,.2,.03,.15,POC));
const FM=[...Array(9)].map((_,i)=>{const q=new T.Sprite(new T.SpriteMaterial({map:glowT,color:0xffffff,transparent:true,depthWrite:false}));S.add(q);return q});
/* setas da pressao */
const ST=new T.Group();S.add(ST);for(let i=0;i<8;i++){const g=new T.Group();ST.add(g);const a=i/8*6.283,m=bas(0xff4a2a);const c=new T.Mesh(new T.ConeGeometry(.085,.18,14),m);c.rotation.z=a+Math.PI/2;const d=V(Math.cos(a),Math.sin(a),0);c.position.set(0,0,0);g.add(c);tube(m,g,d.clone().multiplyScalar(.08),d.clone().multiplyScalar(.26),.034);g.userData.d=d}
/* Mercurio: campo comprido */
const Me=mk('merc'),gMe=gnd(Me,0x9a94a4,.55,0,61);mts(Me,[0x7c7890,0x625e76,0x9894aa],9,37,4);risco(Me,gMe,[[-14,-1.4],[14,-1.4]]);risco(Me,gMe,[[-14,1.5],[14,1.5]]);for(let i=-6;i<=6;i++)risco(Me,gMe,[[i*2,-1.4],[i*2,1.5]],.05,0xdfe4ff);
{const g=goal(Me,2.4,1.7,.8);g.position.set(9.6,0,0);g.rotation.y=-Math.PI/2+.5;const s=new T.Group();s.position.set(-5.04,0,-.75);Me.add(s);tube(wood,s,V(0,-.1,0),V(0,.9,0),.045);plate('NA TERRA:|46 m','#2f8fe0',2.3,s,0,1.45,.05,512,300,96);const e=glow(0xfff2c0,9,Me,-9,14,-40,1);e.material.fog=false;const su=new T.Mesh(SG,bas(0xfffbe8));su.scale.setScalar(1.5);su.position.set(-9,14,-41);Me.add(su)}
/* Marte: barreira de pedras com olhos */
const Ma=mk('mar'),gMa=gnd(Ma,0xc4623a,.9,5,33);rocks(Ma,0x8c3a20,10,52);mts(Ma,[0xa8503a,0x8a3c30,0xc06a4c],9,12,4.5);{const g=goal(Ma,2.7,1.9,.8);g.position.set(0,0,-5.2);risco(Ma,gMa,[[-7,-5.2],[7,-5.2]]);risco(Ma,gMa,[[-3,-5.2],[-3,-.6],[3,-.6],[3,-5.2]]);risco(Ma,gMa,arco(0,-.6,1.2,0,Math.PI))}
const BAR=[-.62,0,.62].map((x,i)=>{const g=new T.Group();g.position.set(x+.15,0,-2.3);Ma.add(g);const ge=new T.IcosahedronGeometry(1,3),a=ge.attributes.position;for(let j=0;j<a.count;j++){const k=.82+.4*fb(a.getX(j)*1.4+i*5,a.getY(j)*1.4,a.getZ(j)*1.4,3);a.setXYZ(j,a.getX(j)*k,a.getY(j)*k,a.getZ(j)*k)}ge.computeVertexNormals();const q=new T.Mesh(ge,M([0x9a4a30,0xb0603c,0x84402c][i],.95));q.scale.set(.31,.58+.06*(i%2),.28);q.position.y=.52;q.castShadow=true;g.add(q);for(const s of[-1,1]){el(ew,s*.1,.78,.2,.075,.09,.05,g);el(pu,s*.1,.78,.245,.034,.04,.02,g)}for(const s of[-1,1])link(cy(q.material,g),V(s*.24,.55,.1),V(s*.04,.32,.3),.05);return g});
const PT1=[...Array(26)].map(()=>{const q=new T.Mesh(SG,bas(0xffd23d));q.scale.setScalar(.045);Ma.add(q);return q}),PT2=[...Array(26)].map(()=>{const q=new T.Mesh(SG,bas(0xffffff));q.scale.setScalar(.045);Ma.add(q);return q});
const CT=new T.Group();S.add(CT);{const q=rb(bas(0xffc400),.42,.6,.03,.02,0,.32,0,CT)}
/* Jupiter e Netuno */
const Ju=mk('jup');const jT=ptex((x,y,z)=>{const w=fb(x*2.2+1,y*5,z*2.2)*.5,v=Math.sin(y*17+w*7)*.5+.5;return lm(lm([226,190,150],[176,104,66],v),[250,232,206],fb(x*3,y*11,z*3)*.9)},1024,512);const cm=[M(0xf2d4ac,1),M(0xd99a68,1),M(0xfbe8cc,1),M(0xc27a50,1)];const puffs=[...Array(34)].map((_,i)=>{const g=new T.Group();Ju.add(g);for(let k=0;k<5;k++)el(cm[i%4],(k-2)*.6,(h2(i,k)-.5)*.4,(h2(i,k+9)-.5)*.6,(.5+.5*h2(i,k+3))*1.2,.5+.25*h2(i,k+4),.7,g).castShadow=false;g.userData={x:(h2(i,20)-.5)*20,y:-1.9-h2(i,21)*1.8,z:2-h2(i,22)*16,v:.3+h2(i,23)*.5,r:h2(i,24)};return g});
const JB=pl(jT,Ju,{fog:false});JB.scale.setScalar(13);JB.position.set(3,-17.5,-22);const gJ=goal(S,2.5,1.7,.8);
const Ne=mk('net');const nT=ptex((x,y,z)=>{const v=fb(x*2+3,y*7,z*2+1);let k=lm([26,70,190],[86,160,255],v*1.3);const d=Math.hypot(x-.75,(y+.3)*1.6,z-.55);if(d<.32)k=lm([16,34,120],k,d/.32);if(fb(x*4+8,y*16,z*4)>.63)k=lm(k,[235,245,255],.7);return k},1024,512);const NB=pl(nT,Ne,{fog:false});NB.scale.setScalar(13);NB.position.set(-3,-16.8,-22);const nc=[M(0x3aa0d8,1),M(0x7ad0f0,1),M(0xd8f4ff,1)];const npf=[...Array(20)].map((_,i)=>{const g=new T.Group();Ne.add(g);for(let k=0;k<4;k++)el(nc[i%3],(k-1.5)*.7,(h2(i,k)-.5)*.3,(h2(i,k+9)-.5)*.6,.9+.6*h2(i,k+3),.3+.2*h2(i,k+4),.6,g).castShadow=false;g.userData={x:(h2(i,20)-.5)*20,y:-1.6-h2(i,21)*1.4,z:1-h2(i,22)*14,v:4+h2(i,23)*3};return g});
const gN=goal(Ne,2.6,2.35,.8,redM,.06);
const VT=[...Array(46)].map((_,i)=>{const q=new T.Mesh(BG,bas(0xd8f6ff,{transparent:true,opacity:.5}));Ne.add(q);return q});
/* Deimos */
const De=mk('dei');const dT=ptex((x,y,z)=>{let v=.6+.6*(fb(x*4+2,y*4,z*4)-.45);for(let i=0;i<22;i++){const a=h2(i,71)*6.283,b=Math.acos(2*h2(i,72)-1),d=Math.hypot(x-Math.sin(b)*Math.cos(a),y-Math.cos(b),z-Math.sin(b)*Math.sin(a)),r=.05+.13*h2(i,73)**2;if(d<r)v-=.16*(1-(d/r)**4);else if(d<r*1.2)v+=.1}return[196*v,172*v,150*v]});
const DB=(()=>{const g=new T.SphereGeometry(1,120,80),a=g.attributes.position;for(let i=0;i<a.count;i++){const x=a.getX(i),y=a.getY(i),z=a.getZ(i),w=ss(.0,.5,Math.acos(cl(y,-1,1))),k=1+w*((fb(x*1.5+4,y*1.5,z*1.5,4)-.52)*.7+(fb(x*6,y*6,z*6,3)-.45)*.07);a.setXYZ(i,x*k,y*k,z*k)}g.computeVertexNormals();const q=new T.Mesh(g,new T.MeshStandardMaterial({map:dT,roughness:.95}));q.receiveShadow=q.castShadow=true;De.add(q);return q})();
const mT=ptex((x,y,z)=>{const v=fb(x*2.3+5,y*2.3,z*2.3);let k=lm([206,106,62],[128,56,40],(v-.35)*3);if(Math.abs(y)>.9)k=lm(k,[245,240,236],(Math.abs(y)-.9)*14);return k});const MB=pl(mT,De,{fog:false});const gD=goal(De,2.5,1.75,.8);
const RAS=[...Array(24)].map(()=>{const q=glow(0xbfe8ff,.3,De);return q});
const N10=plate('10','rgba(0,0,0,0)',.52,Z,0,1.0,-.565,256,256,210,'#ffd23d');N10.rotation.y=Math.PI;
/* estacao espacial */
const Is=mk('iss');{const w=M(0xdfe5ee,.7),w2=M(0xc4ccda,.7),bl=M(0x3a6ad0,.6);for(let i=0;i<8;i++){const z=2.5-i*1.05;for(const s of[-1,1]){for(let j=0;j<4;j++){rb((i+j)%3?w:w2,.12,1.06,.98,.05,s*1.75,.45+j*1.12,z,Is);if((i*3+j)%4==0)rb([bl,redM,yel][(i+j)%3],.06,.2,.34,.03,s*1.67,.6+j*1.12,z,Is);if((i+j*2)%5==1)rb(dk,.06,.36,.5,.03,s*1.68,.4+j*1.12,z,Is)}}rb(w2,3.5,.1,.98,.04,0,-.15,z,Is);rb(w,3.5,.1,.98,.04,0,4.45,z,Is);rb(bas(0xf4fbff),.5,.03,.7,.01,-.7,4.38,z,Is);rb(bas(0xf4fbff),.5,.03,.7,.01,.7,4.38,z,Is)}
 rb(w,3.6,4.8,.12,.05,0,2.15,-5.6,Is);const h=new T.Mesh(new T.CircleGeometry(1.0,48),bas(0x0a1640));h.position.set(0,2.3,-5.5);Is.add(h);const e=new T.Mesh(new T.CircleGeometry(.9,48),new T.MeshBasicMaterial({map:canv(256,256,g=>{const q=g.createLinearGradient(0,0,0,256);q.addColorStop(0,'#050a24');q.addColorStop(.42,'#0c2a6a');q.addColorStop(.5,'#8fd8ff');q.addColorStop(.55,'#2f8fe0');q.addColorStop(1,'#1c5fb0');g.fillStyle=q;g.fillRect(0,0,256,256);g.fillStyle='rgba(255,255,255,.7)';for(let i=0;i<16;i++){g.beginPath();g.ellipse(h2(i,1)*256,150+h2(i,2)*100,16+20*h2(i,3),4+5*h2(i,4),0,0,7);g.fill()}}),toneMapped:false}));e.position.set(0,2.3,-5.48);Is.add(e);const r=new T.Mesh(new T.TorusGeometry(1.0,.1,14,60),met);r.position.set(0,2.3,-5.46);Is.add(r);
 for(const s of[-1,1])for(let i=0;i<4;i++)link(cy(yel,Is),V(s*1.52,1.3+i*.02,1.6-i*2),V(s*1.52,1.3+i*.02,.8-i*2),.03)}
const boneco=(c,h_,sk)=>{const g=new T.Group();Is.add(g);const m=M(c,.7),s=M(sk,.6),h=M(h_,.7);el(m,0,.55,0,.27,.4,.2,g);el(s,0,1.18,0,.25,.28,.25,g);el(h,0,1.3,-.05,.265,.22,.25,g);for(const q of[-1,1]){el(ew,q*.09,1.2,.225,.055,.07,.03,g);el(pu,q*.09,1.2,.25,.026,.032,.015,g);el(s,q*.25,1.17,0,.045,.07,.04,g)}const mt=new T.Mesh(new T.TorusGeometry(.07,.018,8,20,Math.PI),bas(0x5a1a20));mt.rotation.z=Math.PI;mt.position.set(0,1.09,.235);g.add(mt);rb(whi,.2,.09,.03,.01,0,.72,.2,g);const lim=[...Array(4)].map(()=>[cy(m,g),cy(m,g),el(s,0,0,0,.085,.085,.085,g)]);g.userData.set=(a)=>a.forEach(([p,q,r],i)=>{link(lim[i][0],V(...p),V(...q),.085);link(lim[i][1],V(...q),V(...r),.075);lim[i][2].position.set(...r);if(i>1){lim[i][2].material=whi;lim[i][2].scale.set(.09,.08,.14)}});return g};
const C1=boneco(0x2f6fd0,0x4a2a18,0xe0a884),C2=boneco(0xd0483a,0x1c1614,0xc89070);
/* estadio */
const Es=mk('est');{const f=new T.Mesh(new T.PlaneGeometry(30,24),new T.MeshStandardMaterial({roughness:.95,map:canv(1024,1024,g=>{for(let i=0;i<16;i++){g.fillStyle=i%2?'#2f9a46':'#27863c';g.fillRect(0,i*64,1024,64)}for(let i=0;i<9000;i++){g.fillStyle=i%2?'rgba(255,255,255,.05)':'rgba(0,30,0,.09)';g.fillRect(h2(i,1)*1024,h2(i,2)*1024,2,6)}})}));f.rotation.x=-Math.PI/2;f.position.z=-3;f.receiveShadow=true;Es.add(f);const ln=(x,z,w,d)=>{const q=new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshStandardMaterial({color:0xffffff,roughness:.9}));q.rotation.x=-Math.PI/2;q.position.set(x,.012,z);q.receiveShadow=true;Es.add(q)};ln(0,-2.6,24,.1);ln(0,1.7,7,.1);ln(-3.4,-.45,.1,4.3);ln(3.4,-.45,.1,4.3);const pt=new T.Mesh(new T.CircleGeometry(.09,24),new T.MeshStandardMaterial({color:0xffffff}));pt.rotation.x=-Math.PI/2;pt.position.set(.45,.014,.75);Es.add(pt);
 const g=goal(Es,2.75,2.35,1.0,whi,.06);g.position.z=-2.6;rb(M(0x1c2450,.7),30,.95,.2,.04,0,.48,-6.2,Es);const pn=plate('ZÉ ÓRBITA F.C.','#ff6d10',3.4,Es,0,.52,-6.08,1024,220,128);
 const l=[],c=[0xff6d10,0xffd23d,0x4df3ff,0xffffff,0x8a5cff,0xff3d5a];for(let r=0;r<13;r++)for(let i=0;i<44;i++)l.push([(i-21.5)*.36+(r%2)*.18,1.15+r*.36,-6.8-r*.5,.13,.16,.13,0,0,0,c[(h2(i,r)*6)|0]]);Es.userData.cr=inst(SG,M(0xffffff,.8),l,Es);Es.userData.l=l;for(let r=0;r<13;r++)rb(M(0x2a3266,.9),17,.36,.5,.02,0,.8+r*.36,-6.85-r*.5,Es);
 for(const s of[-1,1]){tube(met,Es,V(s*2.7,0,-13.6),V(s*2.7,8.3,-13.6),.09);for(let i=0;i<6;i++){const x=s*2.7+(i%3-1)*.42,y=8.2+(i/3|0)*.42;el(bas(0xfffbe8),x,y,-13.4,.16,.16,.1,Es)}glow(0xeaf4ff,5.5,Es,s*2.7,8.4,-13.2,.85)}}
const CON=[...Array(70)].map((_,i)=>{const q=new T.Mesh(new T.PlaneGeometry(.07,.045),new T.MeshBasicMaterial({color:[0xff3d5a,0xffd23d,0x8a5cff,0x5cf2ff,0xffffff][i%5],side:2}));S.add(q);return q});
const duck=new T.Group();Ma.add(duck);{const y=M(0xffd21f,.35,{emissive:0x7a5a00,emissiveIntensity:.35}),r=M(0xff7a1a,.4);el(y,0,.1,0,.2,.13,.14,duck);el(y,.12,.29,0,.1,.1,.095,duck);el(r,.23,.28,0,.055,.025,.05,duck);el(pu,.17,.33,.075,.016,.016,.01,duck);const q=new T.Mesh(new T.ConeGeometry(.07,.16,12),y);q.position.set(-.19,.17,0);q.rotation.z=.9;duck.add(q)}
/* paletas */
const CF={ven:[0xb89a28,0xffe27a,0,0,0xfff0a8,3.0,-3,6,4.5,0xfff0a0,0x9a6a18,1.15,.3],
merc:[0x030410,0x1c2248,2.0,.6,0xfff8ea,3.9,-3.6,5.5,4.5,0xdfe4ff,0x6a6880,.75,.24],
mar:[0x5a6a9a,0xf0a890,0,0,0xffe4d0,3.3,3.4,6,5,0xffe0dc,0xa85a40,1.0,.3],
jup:[0x7a4a6a,0xf2b888,.3,.2,0xffecd0,3.2,3.2,6,5,0xffe4c8,0xb06a40,1.05,.3],
net:[0x06204a,0x1f8ac0,1.2,.4,0xe4fbff,3.0,3.2,5.5,5,0xc0f0ff,0x2a70a8,1.0,.3],
dei:[0x04030c,0x1c1230,2.2,.9,0xfff0dc,3.6,-3.6,5,5,0xd8c8ff,0x6a4030,.6,.22],
iss:[0xdfe5ee,0xdfe5ee,0,0,0xffffff,2.0,-2,6,5,0xf4faff,0xa0b0d0,1.3,.4],
est:[0x070a2c,0x24307a,1.2,.5,0xf4f8ff,3.4,2.8,7,5.5,0xdfe8ff,0x3a7a4a,1.0,.3]};
const E_={happy:{b:.012,r:.0,w:.16,s:.055,e:1},smug:{b:-.01,r:.12,w:.14,s:.05,e:.86},shock:{b:.05,r:.1,w:.1,s:-.01,e:1.13},worry:{b:.03,r:-.38,w:.12,s:-.05,e:1.05},flat:{b:-.025,r:0,w:.1,s:-.004,e:.72},angry:{b:-.03,r:.42,w:.13,s:-.02,e:.92}};
const SH=[
{s:'ven',k:'pe',c:[.5,1.5,7.6,.12,1.1,0],d:[.3,1.45,6.9,.12,1.05,0],p:'panic',x:'shock',nN:1},
{s:'ven',k:'calor',c:[-.5,1.8,9.2,.05,1.25,0],d:[-.2,1.7,8.5,.05,1.25,0],p:'panic',x:'worry',N:[-1.0,2.5,.2,.85],look:[.2,-.7]},
{s:'ven',k:'murcha',c:[-.4,1.7,5.6,0,1.6,0],d:[-.1,1.7,5.0,0,1.55,0],p:'bola',x:'worry',nN:1,look:[0,-.7]},
{s:'ven',k:'aperta',c:[.7,2.0,8.4,0,1.65,0],d:[.2,1.9,7.6,0,1.6,0],p:'bola',x:'shock',N:[.95,2.5,.1,.85],look:[0,-.6]},
{s:'merc',k:'chute',c:[.9,1.2,8.4,.1,.95,0],d:[.7,1.15,7.9,.2,.95,0],p:'chuta',x:'smug',nN:1},
{s:'merc',k:'voo',c:[0,1,9,0,1,0],d:[0,1,9,0,1,0],N:[-.7,1,0,.8]},
{s:'mar',k:'falta',c:[-.5,1.3,7.6,0,1.0,.5],d:[-.1,1.2,6.9,0,.95,.5],p:'hips',x:'smug',nN:1},
{s:'mar',k:'reta',c:[.9,2.7,8.6,0,.8,-2],d:[.6,2.5,8.0,.05,.8,-2],p:'chuta',x:'smug',N:[.12,1.55,-4.7,.95]},
{s:'mar',k:'cara',c:[.3,1.9,2.2,0,1.5,-4.4],d:[.1,1.8,1.7,0,1.5,-4.4],p:'cheeks',x:'worry',N:[-.42,2.0,-3.6,1.0]},
{s:'mar',k:'cartao',c:[-.3,1.9,2.6,0,1.65,-4.4],d:[0,1.8,1.9,0,1.65,-4.4],p:'panic',x:'worry',N:[-.42,1.55,-3.0,1.0],look:[-.5,-.2]},
{s:'jup',k:'cade',c:[.4,2.1,8.0,0,1.6,0],d:[.1,2.0,7.2,0,1.6,0],p:'shrug',x:'shock',nN:1},
{s:'jup',k:'cai',c:[-.8,2.6,9.2,0,1.7,0],d:[.2,2.4,8.6,0,1.6,0],p:'fall',x:'shock',N:[-.92,2.6,.3,.82]},
{s:'net',k:'gol',c:[.4,1.4,8.8,0,1.05,0],d:[.1,1.35,8.4,0,1.05,0],p:'chuta',x:'happy',nN:1},
{s:'net',k:'vento',c:[-.4,1.9,9.4,0,1.75,0],d:[0,1.8,8.8,0,1.75,0],p:'trave',x:'shock',N:[.75,2.9,.2,.82]},
{s:'net',k:'quero',c:[.2,1.8,6.6,0,1.6,0],d:[0,1.8,5.9,0,1.6,0],p:'trave',x:'worry',nN:1},
{s:'dei',k:'lua',c:[-.9,2.6,9.6,0,1.35,0],d:[-.2,2.3,9.0,0,1.35,0],p:'idle',x:'happy',N:[.86,2.95,.9,.8]},
{s:'dei',k:'dez',c:[.3,1.6,7.6,0,1.05,0],d:[.1,1.5,7.1,0,1.05,0],p:'hips',x:'smug',nN:1},
{s:'dei',k:'foi',c:[-.4,.9,8.8,0,2.0,0],d:[0,.7,8.4,0,2.15,0],p:'panic',x:'shock',N:[.95,1.3,.6,.85],look:[.35,1]},
{s:'dei',k:'real',c:[.4,2.0,7.0,0,1.9,0],d:[0,1.9,6.3,0,1.9,0],p:'shrug',x:'worry',nN:1},
{s:'iss',k:'iss',c:[.3,2.2,7.4,0,2.1,-1],d:[0,2.1,6.6,0,2.1,-1],N:[-.0,3.3,-.4,.7]},
{s:'est',k:'segue',c:[.3,1.7,8.0,0,1.8,0],d:[0,1.65,7.2,0,1.78,0],p:'panic',x:'shock',nN:1},
{s:'est',k:'fim',c:[-.3,1.6,8.0,0,1.25,0],d:[0,1.6,7.3,0,1.2,0],p:'you',x:'happy',N:[.8,2.75,-1.6,.85]}];
const st=L.map((l,i)=>i?l.t-.12:0);st.push(D.frames/D.fps);
const big=(s,y,k,c='#ffd23d',fs=84,x=W/2)=>{if(k<=0)return;o.save();o.translate(x,y);o.scale(k,k);txt(s,0,0,`900 ${fs}px Poppins`,c,20);o.restore()};
/* placar de campo */
function placar(a,b,k,bg){if(k<=0)return;o.save();o.translate(W/2,280);o.scale(k,k);o.fillStyle='#10143a';o.beginPath();o.roundRect(-330,-112,660,232,34);o.fill();o.lineWidth=8;o.strokeStyle='#fff';o.stroke();o.fillStyle=bg;o.beginPath();o.roundRect(-290,-150,580,76,30);o.fill();o.textAlign='center';o.fillStyle='#fff';o.font='800 42px Poppins';o.fillText(a,0,-97);o.fillStyle='#ffd23d';o.font='900 132px Poppins';o.fillText(b,0,76);o.restore()}
const NO=['voo','iss'];
/* FRAME */
window.draw=(f,cover)=>{const t=f/D.fps;let i=0;while(i<SH.length-1&&t>=st[i+1])i++;const s=SH[i],a=t-st[i],du=st[i+1]-st[i],u=cl(a/du),k=s.k,sc=s.s,env=(D.env[f]||0)*.6+(D.env[f+1]||0)*.4,e=u*(1.6-.6*u),is=(...l)=>l.includes(k);
 for(const n in sets)sets[n].visible=n==sc;const talkZ=L[i].w=='z'&&t>=L[i].t-.03&&t<L[i].t+L[i].d,talkN=L[i].w=='n'&&t>=L[i].t-.03&&t<L[i].t+L[i].d;
 /* bola: posicao por cena */
 let bp=V(0,.17,.6),br=.17,bv=true,bd=['',0],bq=[t,0,0];const R3=(x,y,z)=>bp.set(x,y,z);
 const vu=cl((a-.1)/(du-.75)),vx=mix(-9,9,vu),vy=.17+4*4.5*vu*(1-vu);
 const cp=s.c.map((v,j)=>mix(v,s.d[j],e)),po=V(cp[0],cp[1],cp[2]),lo=V(cp[3],cp[4],cp[5]);
 if(k=='voo'){lo.set(vx+.1,vy*.66+.7,0);po.set(vx-.7,vy*.5+1.6,12.2-1.4*u)}
 po.sub(lo).multiplyScalar(1.12).add(lo);po.lerp(lo,.12*Math.exp(-a*7)*(i?1:0));
 let sk=k=='pe'?.03*Math.exp(-a*1.5)+.008:0;const KT={chute:1.55,gol:1.0,dez:1.62}[k];if(KT&&a>KT)sk+=.07*Math.exp(-(a-KT)*8);if(k=='cara')sk+=.09*Math.exp(-a*8);if(k=='gol'&&a>1.85)sk+=.05*Math.exp(-(a-1.85)*8);if(is('vento','quero'))sk+=.012;
 po.x+=Math.sin(t*61)*sk+Math.sin(t*.9)*.03;po.y+=Math.cos(t*53)*sk+Math.sin(t*.7)*.02;if(cover){lo.y=1.62;lo.x=.18;po.x=.4}cam.position.copy(po);cam.up.set(is('cai')?Math.sin(t*.9)*.09:is('vento')?.05:0,1,0);cam.lookAt(lo);cam.updateMatrixWorld();sky.position.copy(cam.position);
 const c=CF[sc],dkn=k=='cai'?ss(.25,1,u):0;U.a.value.set(c[0]).lerp(new T.Color(0x1a0808),dkn*.8);U.b.value.set(c[1]).lerp(new T.Color(0x5a2a18),dkn*.8);U.s.value=c[2];U.n.value=c[3];U.t.value=t;U.be.value=0;key.color.set(c[4]);key.intensity=c[5]*(1-.5*dkn);const kx=k=='voo'?vx:0,kz=is('cara','cartao','reta')?-3:0;key.position.set(c[6]+kx,c[7],c[8]+kz);key.target.position.set(kx,1,kz);hemi.color.set(c[9]);hemi.groundColor.set(c[10]);hemi.intensity=c[11]*(1-.3*dkn);S.environmentIntensity=c[12];S.fog=sc=='ven'?new T.Fog(0xf0d060,9,40):sc=='mar'?new T.Fog(0xe8a088,16,60):null;rim.color.set(sc=='dei'?0xff8a5a:sc=='net'?0x9fe8ff:0x88a0ff);rim.intensity=2;lamp.intensity=.25;nl.distance=3;
 /* nuvens */
 if(sc=='jup'){const v=k=='cai'?a*(5+a*1.6):Math.max(0,a-.9)**2*3;puffs.forEach(g=>{const q=g.userData;if(k=='cai')g.position.set(q.x*.55+(q.x>0?1.6:-1.6),((q.r*13+v)%13)-5.5,Math.min(-1.2,q.z-1));else g.position.set(((q.x+t*q.v+10)%20+20)%20-10,q.y+v+Math.sin(t*.8+q.x)*.08,q.z)});JB.visible=k!='cai';JB.position.y=-17.5+v*.5}
 if(sc=='net'){npf.forEach(g=>{const q=g.userData;g.position.set(10-((q.x+t*q.v+10)%20+20)%20,q.y,q.z)});VT.forEach((q,j)=>{const v=9+8*h2(j,2);q.position.set(6-((h2(j,1)*12+t*v)%12),-.6+5.2*h2(j,3),2.2-5*h2(j,4));q.scale.set(.5+.9*h2(j,5),.012,.012);q.material.opacity=(k=='gol'?.25+.3*ss(1,1.5,a):.6)})}
 JB.rotation.set(.25,t*.03,.1);NB.rotation.set(.2,2+t*.04,.15);MB.rotation.set(.1,1+t*.02,.3);
 /* ze */
 Z.visible=!NO.includes(k);N.visible=!s.nN&&!cover;if(N.visible){N.position.set(...s.N.slice(0,3));N.scale.setScalar(s.N[3]);if(k=='voo'){N.position.set(vx-.9,vy+.42,.3);N.scale.setScalar(1.05)};if(k=='cartao')N.position.y+=0;if(k=='cai')N.position.y+=Math.sin(t*3)*.1}
 Z.position.set(0,.02,0);Z.rotation.set(0,0,0);Z.scale.setScalar(1);let F_=[null,null];const kick=(T0,w=1)=>{const q=a-T0;return q<-.45?0:q<-.12?-ss(-.45,-.12,q)*.55*w:q<.06?mix(-.55*w,1,ss(-.12,.06,q)):1-ss(.12,.55,q)};
 const pern=q=>{F_[1]=[.21,.09+(q>0?.62*q:.32*-q),.07+.72*q,q>0?-.9*q:.7*-q]};
 const swing=(T0)=>pern(kick(T0));
 if(is('pe','calor')){F_[1]=[.62,.98+Math.sin(t*7)*.03,.5,-.5];Z.position.x=-.3;Z.rotation.z=.1+Math.sin(t*5)*.03;Z.position.y+=k=='pe'?Math.abs(Math.sin(t*6))*.07:0}
 if(k=='calor'){F_[1]=[.62,.92+Math.sin(t*6)*.02,.5,-.5]}
 if(k=='chute'){Z.position.set(-.3-.28*(1-ss(.5,1.45,a)),.02+Math.abs(Math.sin(cl((a-.5)/.95)*9.4))*.07*(a>.5&&a<1.45?1:0),0);Z.rotation.y=.85;swing(1.55)}
 if(k=='falta'){F_[1]=[.2,.44,.55,.0]}
 if(k=='reta'){Z.position.set(-.58,.02,1.5);Z.rotation.y=Math.PI-.25;swing(du-.42)}
 if(k=='cara'){Z.position.set(.62,.02,-4.9+.15)}if(k=='cartao'){Z.position.set(.55,.02,-4.9);}
 if(k=='cade'){Z.position.y=.1+Math.sin(t*1.8)*.05-Math.max(0,a-1.05)**2*4}
 if(k=='cai'){Z.position.set(.42+Math.sin(t*1.7)*.1,.75+Math.sin(t*2.3)*.12,0);Z.scale.setScalar(.85);Z.rotation.set(-.15,Math.sin(t*1.1)*.4,.35+Math.sin(t*1.9)*.25)}
 if(k=='gol'){Z.position.y=.1+Math.sin(t*1.3)*.05;swing(1.0)}
 if(is('vento','quero')){const w=Math.sin(t*9)*.05+Math.sin(t*5.3)*.05;Z.scale.setScalar(.86);Z.rotation.z=(k=='vento'?1.2:1.02)+w;Z.position.set(k=='vento'?.78:.72,(k=='vento'?1.05:.72)+w*.5,.25)}
 if(k=='lua'){Z.scale.setScalar(.36);Z.position.set(-.1,1.6,0)}
 if(k=='dez'){Z.rotation.y=Math.PI*(1-ss(.62,.95,a))+.45*ss(.62,.95,a);swing(1.62)}
 if(k=='foi'){Z.position.set(-.42,.02+.12*a*a*.35,0);Z.rotation.y=.25;Z.rotation.z=.04*a}
 if(k=='real'){Z.scale.setScalar(.88);Z.position.set(-.22,.75+Math.sin(t*1.1)*.08,0);Z.rotation.set(Math.sin(t*.8)*.08,Math.sin(t*.6)*.15,-.18+Math.sin(t*.9)*.08)}
 if(k=='segue'){Z.position.set(0,.02+(a>2.6?Math.abs(Math.sin(a*6))*.12:0),0)}
 if(k=='fim'){Z.position.x=-.22;F_[1]=[.42,.43,.5,-.05]}
 N10.visible=sc=='dei';
 /* bola */
 if(k=='pe'){br=.36;R3(.36,Z.position.y+.98+Math.sin(t*7)*.03,.62);bd=['derrete',.8+.2*u];bq=[.1,.4,-.05]}
 if(k=='calor'){br=.36;R3(.36,Z.position.y+.92+Math.sin(t*6)*.02,.62);bd=['derrete',1.12];bq=[.1,.4,-.05];}
 if(is('murcha','aperta')){const m=k=='murcha'?ss(.15,1,u)*.8:.8+.2*Math.sin(t*5)*.4+.12*u;br=mix(.31,.2,ss(0,1,m));R3(0,1.12,.68);bd=['murcha',m];bq=[.4,.5+Math.sin(t*2)*.1,.2]}
 if(k=='chute'){const q=a-1.55,x0=.32,z0=.5;if(q<0)R3(x0,.19,z0);else R3(x0+q*7,.2+q*6,z0+q*1.5);bq=[q>0?-q*20:.3,.4,0]}
 if(k=='voo'){R3(vx,vy,0);if(vu>=1){const q=a-(du-.65);R3(9+Math.min(.6,q*1.4),.17+Math.abs(Math.sin(q*9))*.25*Math.exp(-q*4),0)}bq=[0,0,-t*9*(vu<1?1:.2)]}
 if(k=='falta'){R3(.2,.2,.62);br=.2;bq=[.3,.5,0]}
 const KR=du-.42;if(k=='reta'){if(a<KR)R3(-.3,.19,.95);else{const q=(a-KR)/.55;R3(mix(-.3,.12,q),mix(.19,1.65,q)+.3*Math.sin(q*3),mix(.95,-4.4,q))}bq=[-t*(a>KR?16:0),.4,0]}
 if(k=='cara'){R3(-.42,2.0+Math.sin(t*2.3)*.045,-3.6+.34);br=.21;if(a>.75){const q=a-.75;R3(-.42-.1*q,2.0-q*q*3.7,-3.2+q*.5)}else bd=['murcha',.0];bq=[.3,.4,a>.75?a*3:0]}
 if(k=='cartao'){R3(.15,.19,-3.9)}
 if(k=='cade'){R3(.45,.12-Math.max(0,a-.45)**2*5+.1,.7)}
 if(k=='cai'){br=mix(.3,.13,ss(.35,.95,u));R3(-.42+Math.sin(t*2)*.05,1.0+Math.sin(t*2.7)*.1,.7);bd=['murcha',ss(.35,.95,u)];bq=[t*3,t*2,0]}
 if(k=='gol'){const q=a-1.0;if(q<0)R3(.22,.2+Z.position.y,.62);else if(q<.42){const w=q/.42;R3(.22+.45*w,.3+1.35*w,.62+2.7*Math.sin(w*1.57))}else{const w=cl((q-.42)/.43),y=1.65+.75*Math.sin(w*3.14)*.4-.35*w;R3(mix(.67,-.62,w),w<1?y:Math.max(.35,1.3-(q-.85)**2*4),mix(3.32,-2.05,w))}bq=[t*12,0,t*9]}
 if(is('vento','quero'))bv=false;
 if(k=='lua'){br=.07;R3(.12,1.67,.2)}
 if(k=='dez'){const q=a-1.62;if(q<0)R3(.42,.19,.62);else R3(.42+q*2.2,.25+q*8,.62-q*3);bq=[q>0?-q*20:.2,.3,0]}
 if(k=='foi'){const q=a+.25;R3(.5+q*.28,1.6+q*1.9,-1-q*q*2.4);br=.22;bq=[t*6,t*3,0]}
 if(k=='real'){bv=false}
 if(k=='iss'){const T1=1.15,h=t/T1,n=Math.floor(h),w=h-n,A=V(-.3,1.14,.4),B=V(.36,2.42,.12);const p=(n%2?B.clone().lerp(A,w):A.clone().lerp(B,w));bp.copy(p);bp.z+=Math.sin(w*3.14)*.3;br=.17;bq=[t*4,t*3,0]}
 if(k=='segue')bv=false;if(k=='fim'){R3(.24,.2,.62);br=.2;bq=[.2,.6,0]}
 BO.visible=bv;BO.position.copy(bp);BO.scale.setScalar(br);BO.rotation.set(...bq);deform(...bd);
 /* pingos, poca e fumaca */
 POC.visible=is('pe','calor');if(POC.visible){const m=k=='pe'?.7+.3*u:1;drips.forEach((q,j)=>{const an=.2+j*.39,v=(h2(j,2)+t*(.7+.5*h2(j,3)))%1,x=bp.x+Math.cos(an*1.0)*.3,z=bp.z+Math.sin(an)*.24,y0=bp.y-.5;q.position.set(x,v<.55?y0-.12*v:y0-.07-(v-.55)**2*4.6,z);q.scale.set(.036,v<.55?.05+.22*v:.07,.036);q.visible=q.position.y>.04});pud.forEach((q,j)=>{const g=ss(.05+.07*j,.75+.03*j,m);q.scale.set(.24*g+.01,.03,.17*g+.01)})}
 FM.forEach((q,j)=>{q.visible=is('pe','calor');if(!q.visible)return;const v=(h2(j,4)+t*.55)%1;q.position.set(bp.x+(h2(j,5)-.5)*.5+Math.sin(t*2+j)*.05,bp.y+.2+v*1.1,bp.z-.1);q.scale.setScalar(.25+.5*v);q.material.opacity=.5*(1-v)*ss(0,.15,v)});
 ST.visible=k=='aperta';if(ST.visible){ST.position.set(0,1.12,1.0);ST.children.forEach(g=>g.position.copy(g.userData.d).multiplyScalar(.34+.1*Math.abs(Math.sin(t*5))))}
 /* Marte */
 if(sc=='mar'){const v=is('reta');BAR.forEach((g,j)=>{g.visible=k!='cara'&&k!='cartao';g.rotation.y=Math.PI*0+(v?0:0);g.position.y=k=='falta'?0:v&&a>KR?Math.abs(Math.sin((a-KR)*9+j))*.18:0;});
  const A=V(-.3,.3,.95),B=V(.35,1.55,-5.0);PT1.forEach((q,j)=>{const w=j/25;q.visible=v&&a>.55+w*.8;q.position.set(mix(A.x,B.x,w)+1.25*Math.sin(w*3.14159),mix(A.y,B.y,w)+.55*Math.sin(w*3.14),mix(A.z,B.z,w))});PT2.forEach((q,j)=>{const w=j/25;q.visible=v&&a>1.7+w*.6;q.position.set(mix(A.x,.12,w),mix(A.y,B.y,w)+.3*Math.sin(w*3.14),mix(A.z,B.z,w))});duck.visible=v;duck.position.set(.77,1.06,-2.3);duck.rotation.set(0,-.5,0);duck.scale.setScalar(.95)}
 CT.visible=k=='cartao';if(CT.visible){CT.position.set(-.66,1.6+.25*ss(.05,.3,a),-2.75);CT.rotation.set(0,-.1,-.12+Math.sin(t*3)*.04)}
 gJ.visible=sc=='jup';if(gJ.visible){if(k=='cade'){gJ.position.set(-.1,.45+Math.sin(t)*.05-Math.max(0,a-.8)**2*3,-2.2);gJ.rotation.set(.05,.1,.08);gJ.scale.setScalar(1)}else{gJ.position.set(-.1,.3+Math.sin(t*1.4)*.2,-3);gJ.rotation.set(t*.7,.4,t*.9);gJ.scale.set(1-.35*u,1-.45*u,1-.3*u)}}
 if(sc=='net'){if(k=='gol'){gN.position.set(0,.1,-1.7);gN.rotation.set(0,0,0)}else{gN.position.set(k=='vento'?.62:.55,.1,-.05);gN.rotation.set(0,0,Math.sin(t*8)*.02+.05)}}
 /* Deimos */
 if(sc=='dei'){const l=k=='lua';DB.scale.setScalar(l?1.55:k=='real'?2.2:7);DB.position.set(0,l?.05:k=='real'?-3.0:-7+.02,k=='real'?-1.5:0);DB.rotation.y=.8;MB.scale.setScalar(k=='foi'?4:9);if(k=='foi')MB.position.set(-6,1,-40);else MB.position.set(l?4.5:-5.5,l?-2:6.5,-34);gD.visible=!['real','foi'].includes(k);gD.scale.setScalar(l?.34:1);gD.position.set(l?.5:.1,l?1.5:-.12,l?-.35:-2.1);gD.rotation.set(0,l?-.3:0,l?-.26:0);RAS.forEach((q,j)=>{q.visible=k=='foi'&&a>j*.03;const w=a+.25-j*.045;q.position.set(.5+w*.28,1.6+w*1.9,-1-w*w*2.4);q.material.opacity=.5*(1-j/24);q.scale.setScalar(.34*(1-j/30))})}
 if(k=='iss'){const h=t/1.15,n=Math.floor(h),w=h-n,ca=n%2?1-w:w,ka=Math.exp(-Math.pow(ca/.16,2)),kb=Math.exp(-Math.pow((1-ca)/.16,2));C1.position.set(-.72,.55+Math.sin(t*1.3)*.05,-.2);C1.rotation.set(0,.55,-.12);C1.scale.setScalar(1.05);C1.userData.set([[[-.24,.8,0],[-.48,.7,.1],[-.55,.98,.2]],[[.24,.8,0],[.42,.62,.12],[.5,.9,.2]],[[-.12,.25,0],[-.16,-.05,.12],[-.18,-.36,.02]],[[.12,.25,0],[.2,.05+.12*ka,.28],[.24+.08*ka,.1+.42*ka,.36+.28*ka]]]);
  C2.position.set(.75,3.75+Math.sin(t*1.1+1)*.05,-.35);C2.rotation.set(0,-.55,Math.PI-.15);C2.scale.setScalar(1.0);C2.userData.set([[[-.24,.8,0],[-.5,.85,.1],[-.6,1.12,.2]],[[.24,.8,0],[.46,.9,.12],[.56,1.15,.2]],[[-.12,.25,0],[-.18,.05+.1*kb,.26],[-.2-.05*kb,.12+.3*kb,.34+.26*kb]],[[.12,.25,0],[.15,-.05,.12],[.18,-.36,.02]]])}
 if(sc=='est'){const m=new T.Matrix4(),q=Es.userData.cr;Es.userData.l.forEach((e,j)=>{m.makeScale(e[3],e[4],e[5]);m.setPosition(e[0],e[1]+Math.abs(Math.sin(t*5+h2(j,3)*6))*.12,e[2]);q.setMatrixAt(j,m)});q.instanceMatrix.needsUpdate=true}
 CON.forEach((q,j)=>{q.visible=sc=='est'&&(k=='fim'||a>2.4);if(!q.visible)return;const v=(h2(j,2)+t*(.16+.1*h2(j,3)))%1;q.position.set((h2(j,1)-.5)*3.4+Math.sin(t*2+j)*.08,4.4*(1-v),-1+2.2*h2(j,4));q.rotation.set(t*3+j,t*2+j,j)});
 {let x=E_[s.x||'flat'],p=P[s.p||'idle'];if(k=='chute'&&a>1.6)x=E_.happy;if(k=='falta'&&u>.6)p=P.point;if(k=='gol'&&a>1.6){x=E_.shock;p=P.cheeks}if(k=='dez'){if(a>1.3)p=P.chuta}if(k=='cade'&&u>.6)p=P.panic;if(k=='foi'&&u>.5){p=P.cheeks;x=E_.worry}if(k=='segue'){if(a>.7)x=E_.worry;if(a>.75)p=P.pointL;if(a>2.35){x=E_.happy;p=P.viva}if(a>4)p=P.you}if(k=='fim')p=u<.25?P.you:u<.72?P.shrug:P.you;if(k=='cara'&&u<.4)x=E_.shock;
  const en=ss(0,.16,a);p=p.map((q,j)=>Array.isArray(q)?q.map((v,m)=>mix(P.idle[j][m],v,i==0?1:.35+.65*en)):q);if(is('pe','cai')){const w=Math.sin(t*13)*.09;p=p.map((q,j)=>j==1?[q[0],q[1]+w,q[2]]:j==3?[q[0],q[1]-w,q[2]]:q)}
  arms(p,t,is('pe','vento','quero'));AR.forEach(A=>{A.sh.position.x=A.s*.34});
  const b_=Math.sin(t*2.4)*.012;body.scale.set(1-b_*.5,1+b_,1);HD.position.y=1.72+b_*1.5+(talkZ?env*.03:0);
  let lk=s.look||[0,0];if(k=='pe')lk=[Math.sin(t*5)*.2+.1,-.55];if(k=='chute')lk=a<1.5?[.2,-.5]:[.4,.7];if(k=='falta')lk=u<.5?[0,.1]:[.3,-.3];if(k=='cade')lk=[Math.sin(t*4)*.4,-.8];if(k=='cai')lk=[Math.sin(t*3)*.4,-.5];if(k=='gol')lk=a<1.0?[.1,-.4]:a<1.5?[.2,.5]:[-.6,.1];if(is('vento','quero'))lk=[0,.1];if(k=='dez')lk=a<1.5?[.1,.1]:[.3,.8];if(k=='real')lk=[.2,.2];if(k=='segue')lk=a<.9?[0,.1]:a<2.3?[-.5,.8]:[0,.1];if(k=='fim')lk=u>.3&&u<.6?[.5,.3]:[0,0];
  HD.rotation.set(-lk[1]*.2+(talkZ?Math.sin(t*6)*.025:0),lk[0]*.4+Math.sin(t*1.1)*.03,Math.sin(t*1.7)*.03-(is('vento','quero')?.35:0));
  const FL=sc=='jup'||sc=='net'||k=='real'||k=='foi';
  LG.forEach((l,j)=>{const w=FL?Math.sin(t*(is('vento','quero')?11:2.6)+l.s*1.5)*(is('vento','quero')?.2:.12):0,g=F_[j];if(g){link(l.a,V(l.s*.18,.55,0),V(g[0],g[1]+.07,g[2]-.05),.145);l.b.position.set(g[0],g[1],g[2]);l.b.rotation.x=g[3]}else{link(l.a,V(l.s*.18,.55,0),V(l.s*.21,.16,.02+w),.145);l.b.position.set(l.s*.21,.09,.07+w);l.b.rotation.x=FL?w*1.2+.25:0}});
  const bl=(t*.37+.13)%1<.045||(t*.61+.4)%1<.03?.1:1;eyes.forEach(([g,q])=>{g.scale.y=x.e*bl;g.scale.x=mix(1,x.e,.5);q.position.set(lk[0]*.045,lk[1]*.045,0)});brows.forEach((q,j)=>{const m=j?1:-1;q.position.y=.215+x.b+(talkZ?env*.012:0);q.rotation.z=Math.PI/2+m*x.r});
  mouth(x.w*(talkZ?1-env*.18:1),x.s,talkZ?.012+env*.12:x==E_.shock?.07:x==E_.happy?.05:0);cheek.forEach(q=>q.visible=false);scf.visible=false}
 if(N.visible){nl.intensity=.4;N.position.y+=Math.sin(t*2.3)*.045;N.lookAt(cam.position.x*(k=='voo'?1:.6),cam.position.y,cam.position.z);N.rotation.z+=Math.sin(t*1.9)*.07+(k=='vento'?.35+Math.sin(t*11)*.08:0)+(k=='cara'&&a>.7?Math.sin(t*9)*.25:0);nb.forEach((q,j)=>{const v=talkN?.02+env*.075*(.5+.5*Math.sin(t*31+j*1.7)):.012;q.scale.set(.02,v,.012)});const q=(t*.43)%1<.04||k=='cara'?.15:1;ne.forEach(m=>m.scale.y=.045*q)}else nl.intensity=0;nl.position.set(0,0,.5);
 R.render(S,cam);o.drawImage(R.domElement,0,0,W,H);
 const vg=o.createRadialGradient(W/2,H*.45,H*.3,W/2,H*.5,H*.72);vg.addColorStop(0,'rgba(5,3,25,0)');vg.addColorStop(1,'rgba(5,3,25,.34)');o.fillStyle=vg;o.fillRect(0,0,W,H);
 if(cover){txt(cover[0],W/2,400,`900 ${cover[2]||140}px Poppins`,'#fff',30);txt(cover[1],W/2,575,`900 ${cover[3]||150}px Poppins`,'#ffd23d',32);return}
 if(t<3.5)qbox(t,t<.3?mix(.92,1,ss(0,.3,t)):1-ss(3.3,3.5,t)*.999);
 if(i==1)pill('VÊNUS: 464 °C',235,pop(a-1.6),'#d8301a',78);
 if(i==2)pill('BOLA NOVINHA',235,pop(a-.1)*(1-ss(1.0,1.1,a)),'#2f8fe0',62);if(i==3)pill('PRESSÃO: 92 VEZES A DA TERRA',235,pop(a-.5),'#c85a10',48);
 if(i==4){pill('MERCÚRIO',235,pop(a-.05),'#5a5a8a',78);if(a>1.55)big('100 km/h',1330,pop(a-1.55),'#ffd23d',110)}
 if(i==5){placar('CHUTE DE 100 km/h',Math.round(209*vu)+' m',1,'#5a5a8a');if(vu>=1)big('GOOOL!',1330,pop(a-(du-.62)),'#5dff9a',130)}
 if(i==6)pill('MARTE',235,pop(a-.05),'#c8481f',78);
 if(i==7){pill('POUCO AR = POUCA CURVA',235,pop(a-.4),'#c8481f',56);lab('NA TERRA',1.05,1.85,-1.6,pop(a-1.1),'#ffd23d',-20);lab('EM MARTE',-.45,1.25,-2,pop(a-2.1),'#fff',0)}
 if(i==8&&a<.7)big('POFT!',470,pop(a+.05),'#ffd23d',150);if(i==9)big('CARTÃO AMARELO!',330,pop(a-.1),'#ffd23d',92);
 if(i==10)pill('JÚPITER',235,pop(a-.05),'#b8683a',78);if(i==11)pill('SEM CHÃO PRA PISAR',235,pop(a-.2),'#b8683a',64);
 if(i==12){pill('NETUNO',235,pop(a-.05)*(a<1.8?1:0),'#1f78c0',78);if(a>1.85)big('GOL CONTRA!',270,pop(a-1.85),'#ff5a6a',112)}if(i==13)pill('VENTO: ATÉ 2.000 km/h',235,pop(a-.9),'#1f78c0',62);
 if(i==15){pill('DEIMOS',235,pop(a-.2),'#8a5a3a',78);big('só uns 12 km de largura',1330,pop(a-1.0),'#fff',60)}
 if(i==17){pill('PASSOU DE 20 km/h? TCHAU!',235,pop(a-.5),'#8a5a3a',54)}
 if(i==19){pill('ESTAÇÃO ESPACIAL, 2018',235,pop(a-.6),'#2f6fd0',58);if(a>3.0)big('ESTA FOI PRA COPA!',1330,pop(a-3.0),'#ffd23d',76)}
 if(i==20)pill('SEGUE O ZÉ',235,pop(a-2.4)*(1+.03*Math.sin(t*7)),'#ff3d5a',78);if(i==21)pill('CONTA NOS COMENTÁRIOS',235,pop(a-1.2),'#ff3d5a',54);
 captions(i,t)};
window.shots=st;draw(0);window.ready=true;
