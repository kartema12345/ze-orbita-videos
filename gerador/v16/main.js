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
function qbox(a,k){o.save();o.translate(W/2,215);o.scale(k,k);o.shadowColor='rgba(5,3,25,.45)';o.shadowBlur=26;o.shadowOffsetY=8;o.fillStyle='#fff';o.beginPath();o.roundRect(-405,-84,810,226,42);o.fill();o.shadowColor='transparent';o.fillStyle='#ff3d5a';o.beginPath();o.roundRect(-215,-122,430,72,36);o.fill();o.textAlign='center';o.fillStyle='#fff';o.font='800 38px Poppins';o.fillText('PERGUNTA DO DIA',0,-72);o.fillStyle='#1c1440';o.font='900 58px Poppins';o.fillText('E se você caísse',0,30,750);o.fillText('num buraco negro?',0,106);o.restore()}
const canv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;return t};
const inst=(g,m,l,p)=>{const q=new T.InstancedMesh(g,m,l.length),d=new T.Object3D();l.forEach((e,i)=>{d.position.set(e[0],e[1],e[2]);d.scale.set(e[3],e[4]??e[3],e[5]??e[3]);d.rotation.set(e[6]||0,e[7]||0,e[8]||0);d.updateMatrix();q.setMatrixAt(i,d.matrix);if(e[9]!==undefined)q.setColorAt(i,new T.Color(e[9]))});q.castShadow=q.receiveShadow=true;q.frustumCulled=false;p.add(q);return q};

/* V16: e se voce caisse num buraco negro */
const bas=(c,o={})=>new T.MeshBasicMaterial({color:c,toneMapped:false,...o});
const whi=M(0xf6f7ff,.4),dk=M(0x2b2f42,.5),yel=M(0xffc81f,.5),redM=M(0xf0324a,.4),wood=M(0xa8683a,.8),met=M(0xb9c2d6,.32,{metalness:.55});
const sgn=(t,bg,w=512,h=128,fs=78,c='#fff')=>canv(w,h,g=>{g.fillStyle=bg;g.beginPath();g.roundRect(4,4,w-8,h-8,26);g.fill();g.fillStyle=c;g.font=`900 ${fs}px Poppins`;g.textAlign='center';t.split('|').forEach((q,i,a)=>g.fillText(q,w/2,h/2+fs*.35+(i-(a.length-1)/2)*fs*1.1))});
const plate=(t,bg,w,p,x,y,z,ww=512,hh=128,fs=78,c)=>{const m=new T.Mesh(new T.PlaneGeometry(w,w*hh/ww),new T.MeshBasicMaterial({map:sgn(t,bg,ww,hh,fs,c),transparent:true,toneMapped:false}));m.position.set(x,y,z);p.add(m);return m};
const tube=(m,p,a,b,r)=>{const q=cy(m,p);link(q,a,b,r);return q};
const E_={happy:{b:.012,r:.0,w:.16,s:.055,e:1},smug:{b:-.01,r:.12,w:.14,s:.05,e:.86},shock:{b:.05,r:.1,w:.1,s:-.01,e:1.13},worry:{b:.03,r:-.38,w:.12,s:-.05,e:1.05},flat:{b:-.025,r:0,w:.1,s:-.004,e:.72},angry:{b:-.03,r:.42,w:.13,s:-.02,e:.92}};
const TB=new T.Group();HD.add(TB);{const c=M(0x9adcff,.85);const q=new T.Mesh(new T.SphereGeometry(.67,44,28,0,6.283,0,1.9),c);q.rotation.x=-Math.PI/2+.05;q.castShadow=true;TB.add(q);for(let i=0;i<26;i++){const a=i/26*6.283;el(whi,Math.cos(a)*.6,Math.sin(a)*.58,.22,.095,.095,.07,TB)}for(const s of[-1,1])el(M(0xff8ab0,.6),s*.16,-.64,.38,.15,.09,.06,TB).rotation.z=s*.3;el(M(0xff5a9a,.6),0,-.64,.42,.055,.055,.05,TB)}
const Ga=mk('gal');const GL=new T.Group();Ga.add(GL);{const n=15000,p=new Float32Array(n*3),c=new Float32Array(n*3),k=new T.Color();for(let i=0;i<n;i++){const r=Math.pow(h2(i,1),.62)*3.2,arm=(i%4)*1.5708,sp=(h2(i,2)+h2(i,3)+h2(i,4)-1.5)*(.62-.08*r),a=arm+r*1.35+sp*1.3,b=r<.55?1:0;p.set([Math.cos(a)*r,(h2(i,5)-.5)*(.1+.42*Math.exp(-r*2.2)),Math.sin(a)*r],i*3);k.setHSL(b?.1:h2(i,6)>.86?.93:.6+.1*h2(i,7),.75,.38+.3*h2(i,8));const e=.35+.65*h2(i,9);c.set([k.r*e,k.g*e,k.b*e],i*3)}const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('color',new T.BufferAttribute(c,3));GL.add(new T.Points(g,new T.PointsMaterial({size:.075,map:glowT,vertexColors:true,transparent:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false})));glow(0xffd8a0,1.9,GL,0,0,0,.95)}
const earN=(x,y,z)=>fb(x*1.9+4,y*1.9+2,z*1.9+7,6);
const earT=ptex((x,y,z)=>{const n=earN(x,y,z),cw=fb(x*3+9,y*6,z*3+1,5);let c=n>.5?lm([92,178,82],[206,184,112],(n-.5)*7):lm([18,70,170],[46,140,220],(n-.32)*5);if(Math.abs(y)>.86)c=[242,248,255];return lm(c,[255,255,255],(cw-.5)*5)},1024,512);
const big=(s,y,k,c='#ffd23d',fs=84,x=W/2)=>{if(k<=0)return;o.save();o.translate(x,y);o.scale(k,k);txt(s,0,0,`900 ${fs}px Poppins`,c,20);o.restore()};
Object.assign(P,{viva:[[-.66,1.25,.05],[-.72,1.75,.2],[.66,1.25,.05],[.72,1.75,.2],0,0],fatia:[[-.7,1.1,.1],[-.92,1.6,.22],[.62,1.12,.25],[.72,1.5,.45],0,0],relo:[[-.62,.95,.3],[-.2,1.12,.62],[.62,.82,.12],[.8,.6,.3],0,0],lant:[[-.6,.82,.1],[-.6,.55,.25],[.62,.98,.25],[.62,1.2,.6],0,0],pizza:[[-.62,.86,.25],[-.4,.98,.6],[.62,.86,.25],[.4,.98,.6],0,0],cima:[[-.6,.8,.08],[-.55,.52,.25],[.66,1.2,.08],[.7,1.72,.18],0,1]});
/* buraco negro: raios de luz calculados uma vez (metrica de Schwarzschild), disco animado no shader */
const bhLUT=(n,inc)=>{const d=new Float32Array(n*n*4),cp=new Uint8Array(n*n*4),E=9,ci=Math.cos(inc),si=Math.sin(inc);for(let j=0;j<n;j++)for(let i=0;i<n;i++){const u=((i+.5)/n*2-1)*E,v=((j+.5)/n*2-1)*E,b2=u*u+v*v,q=(j*n+i)*4;let x=u,y=v*ci+14*si,z=-v*si+14*ci,vx=0,vy=-si,vz=-ci,h=0;d[q]=d[q+2]=99;let cap=0;const cxx=y*vz-z*vy,cyy=z*vx-x*vz,czz=x*vy-y*vx,h2_=cxx*cxx+cyy*cyy+czz*czz;for(let k=0;k<400;k++){const r2=x*x+y*y+z*z,r=Math.sqrt(r2);if(r<1.01){cap=1;break}if(r>17&&k>20)break;const dt=Math.min(.4,.07*r)*(r<3?.6:1),a=-1.5*h2_/(r2*r2*r);vx+=a*x*dt;vy+=a*y*dt;vz+=a*z*dt;const ny=y+vy*dt;if(ny*y<0){const w=y/(y-ny),hx=x+vx*dt*w,hz=z+vz*dt*w,rr=Math.hypot(hx,hz);if(rr>2.6&&rr<8.2&&h<2){d[q+h*2]=hx;d[q+h*2+1]=hz;h++}}x+=vx*dt;y=ny;z+=vz*dt}cp[q]=cap*255;cp[q+3]=255}
 const t=new T.DataTexture(d,n,n,T.RGBAFormat,T.FloatType);t.needsUpdate=true;const c=new T.DataTexture(cp,n,n);c.minFilter=c.magFilter=T.LinearFilter;c.needsUpdate=true;return[t,c]};
const [lA,lB]=bhLUT(1280,.17);
const bhM=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,uniforms:{A:{value:lA},B:{value:lB},t:{value:0},g:{value:1},dq:{value:1},c1:{value:new T.Color()},c2:{value:new T.Color()},c3:{value:new T.Color()}},vertexShader:'varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec2 q;uniform sampler2D A,B;uniform float t,g,dq;uniform vec3 c1,c2,c3;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 p,float w){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float a=mod(i.y,w),b=mod(i.y+1.,w);return mix(mix(h(vec2(i.x,a)),h(vec2(i.x+1.,a)),f.x),mix(h(vec2(i.x,b)),h(vec2(i.x+1.,b)),f.x),f.y);}
vec4 dk(vec2 p){float r=length(p);if(r>50.)return vec4(0.);float a=atan(p.y,p.x)/6.28318+.5,sp=t*.09;float s=n(vec2(r*5.,(a+sp+r*.10)*24.),24.)*.5+n(vec2(r*12.,(a+sp*1.3+r*.07)*40.),40.)*.3+n(vec2(r*26.,(a+sp)*16.),16.)*.2;float e=smoothstep(2.6,3.05,r)*(1.-smoothstep(5.2,8.1,r));float k=clamp((r-2.7)/4.6,0.,1.);vec3 c=mix(c1,c2,smoothstep(0.,.35,k));c=mix(c,c3,smoothstep(.3,1.,k));float dop=1.-.38*p.x/r;float al=e*smoothstep(.18,.62,s+.28*(1.-k));return vec4(c*(.45+1.1*s)*dop*dop*(1.55-k)*al,al);}
vec2 bl(vec2 a,vec2 b,vec2 c,vec2 d,vec2 f,vec2 n0){float m=max(max(length(a-b),length(c-d)),max(length(a-c),length(b-d)));return m<.6?mix(mix(a,b,f.x),mix(c,d,f.x),f.y):n0;}
vec4 lut(){vec2 p=q*1280.-.5,i=floor(p),f=p-i;vec4 a=texture2D(A,(i+.5)/1280.),b=texture2D(A,(i+vec2(1.5,.5))/1280.),c=texture2D(A,(i+vec2(.5,1.5))/1280.),d=texture2D(A,(i+1.5)/1280.),e=texture2D(A,q);return vec4(bl(a.xy,b.xy,c.xy,d.xy,f,e.xy),bl(a.zw,b.zw,c.zw,d.zw,f,e.zw));}
void main(){vec4 a=lut();float cp=texture2D(B,q).r;vec4 f=dk(a.xy)*dq,b=dk(a.zw)*dq;vec4 u=b+vec4(0.,0.,0.,cp)*(1.-b.a);vec4 o=f+u*(1.-f.a);gl_FragColor=vec4(o.rgb*g,o.a);
#include <colorspace_fragment>
}`});
const BH=new T.Mesh(new T.PlaneGeometry(18,18),bhM);S.add(BH);const bhG=glow(0xff9040,1,S);
function hole(x,y,z,Rr,roll,pal,g=1){BH.visible=true;BH.position.set(x,y,z);BH.scale.setScalar(Rr);BH.quaternion.copy(cam.quaternion);BH.rotateZ(roll);const d=BH.position.clone().sub(cam.position),l=d.length();U.bd.value.copy(d.normalize());U.be.value=Math.min(1.2,4.1*Rr/l);U.rc.value.set(0);bhM.uniforms.g.value=g;const p=[[0xfff2c8,0xff9a2a,0xc22a08],[0xfffaf0,0xffb45a,0xc0307a]][pal];['c1','c2','c3'].forEach((c,j)=>bhM.uniforms[c].value.set(p[j]));bhG.visible=true;bhG.position.set(x,y,z-.4);bhG.scale.setScalar(Rr*24);bhG.material.color.set(pal?0xc04a8a:0xff7a28);bhG.material.opacity=.32*g}
/* fatia de pizza que estica */
const pzT=(c)=>canv(256,512,g=>{g.fillStyle='#ffc53a';g.fillRect(0,0,256,512);for(let i=0;i<60;i++){g.fillStyle=i%2?'rgba(255,232,140,.55)':'rgba(240,140,30,.35)';g.beginPath();g.ellipse(h2(i,1)*256,h2(i,2)*512,10+22*h2(i,3),6+12*h2(i,4),i,0,7);g.fill()}for(const[x,y,r]of[[70,410,40],[180,440,42],[128,300,40],[120,170,26],[205,340,26]]){g.fillStyle='#8e1a16';g.beginPath();g.arc(x,y,r+4,0,7);g.fill();g.fillStyle='#d23a2a';g.beginPath();g.arc(x,y,r-3,0,7);g.fill()}for(let i=0;i<14;i++){g.fillStyle='#3a9a3a';g.save();g.translate(h2(i,7)*256,h2(i,8)*512);g.rotate(i);g.fillRect(-12,-4,24,8);g.restore()}});
const FA=new T.Group();S.add(FA);const faG=new T.BoxGeometry(2,1,1,10,44,1),faB=faG.attributes.position.array.slice();const faM=new T.Mesh(faG,new T.MeshStandardMaterial({map:pzT(),roughness:.45}));faM.castShadow=true;faM.frustumCulled=false;FA.add(faM);const crM=M(0xc9843a,.75),cro=new T.Mesh(new T.CapsuleGeometry(.1,.72,8,16),crM);cro.rotation.z=Math.PI/2;cro.castShadow=true;FA.add(cro);
function estica(k,t){const a=faG.attributes.position;for(let i=0;i<a.count;i++){const s=.5-faB[i*3+1],w=faB[i*3],th=faB[i*3+2],le=s*.95*(1+2.3*k*s*s),wd=.42*(1-s)*(1-.35*k*s)+.028*(.4+k)*(s>.02?1:0);a.setXYZ(i,w*wd+Math.sin(t*7+s*9)*.05*k*s+Math.sin(s*5)*.12*k*s,-le,th*.07)}a.needsUpdate=true;faG.computeVertexNormals()}
/* fios de macarrao */
const mkF=(m,n,p)=>[...Array(n)].map(()=>{const q=cy(m,p);q.castShadow=false;return q});
const fio=(F,fn,r)=>{let a=fn(0);F.forEach((q,i)=>{const b=fn((i+1)/F.length);link(q,a,b,typeof r=='function'?r((i+.5)/F.length):r);q.visible=true;a=b})};
const chM=M(0xffd45a,.4),FI=[...Array(5)].map(()=>mkF(chM,16,S));const NL=[0,1].map(()=>mkF(suit,26,Z)),NJ=[0,1].map(()=>[...Array(25)].map(()=>{const q=el(suit,0,0,0,.1,.1,.1,Z);q.castShadow=false;return q}));
/* pizza inteira, relogio, lanterna, chupeta */
const PZ=new T.Group();S.add(PZ);{const f=canv(512,512,g=>{g.fillStyle='#c9843a';g.beginPath();g.arc(256,256,256,0,7);g.fill();g.fillStyle='#ffc53a';g.beginPath();g.arc(256,256,216,0,7);g.fill();for(let i=0;i<13;i++){const a=i*2.4,r=48*Math.sqrt(i);g.fillStyle='#8e1a16';g.beginPath();g.arc(256+Math.cos(a)*r,256+Math.sin(a)*r,34,0,7);g.fill();g.fillStyle='#d23a2a';g.beginPath();g.arc(256+Math.cos(a)*r,256+Math.sin(a)*r,28,0,7);g.fill()}g.strokeStyle='#d08a20';g.lineWidth=5;for(let i=0;i<4;i++){const a=i*Math.PI/4;g.beginPath();g.moveTo(256-Math.cos(a)*216,256-Math.sin(a)*216);g.lineTo(256+Math.cos(a)*216,256+Math.sin(a)*216);g.stroke()}});const q=new T.Mesh(new T.CircleGeometry(.56,48,.5,5.5),new T.MeshStandardMaterial({map:f,roughness:.5,side:2}));q.position.z=.05;PZ.add(q);const r=new T.Mesh(new T.TorusGeometry(.53,.06,12,60,5.5),crM);r.rotation.z=.5;r.position.z=.03;PZ.add(r)}
const mkR=c=>{const g=new T.Group();S.add(g);const b=cy(M(c,.35),g);b.rotation.x=Math.PI/2;b.scale.set(.62,.22,.62);const f=canv(256,256,g=>{g.fillStyle='#fffaf0';g.beginPath();g.arc(128,128,127,0,7);g.fill();g.fillStyle='#1c1440';for(let i=0;i<12;i++){g.save();g.translate(128,128);g.rotate(i*Math.PI/6);g.fillRect(-6,-116,12,i%3?18:32);g.restore()}});const q=new T.Mesh(new T.CircleGeometry(.54,48),new T.MeshBasicMaterial({map:f,toneMapped:false}));q.position.z=.12;g.add(q);const H=[bas(0x1c1440),bas(0xff3d5a)].map((m,i)=>{const p=new T.Group();p.position.z=.14+i*.01;g.add(p);const e=new T.Mesh(BG,m);e.scale.set(i?.04:.055,i?.44:.3,.01);e.position.y=i?.2:.13;p.add(e);return p});el(dk,0,0,.15,.045,.045,.02,g);g.userData.set=h=>{H[0].rotation.z=-h*Math.PI/6;H[1].rotation.z=-h*Math.PI*2};return g};
const R1=mkR(0xff8a2a),R2=mkR(0x2fa8ff);
const LT=new T.Group();Z.add(LT);{const c=cy(yel,LT);link(c,V(.62,1.12,.6),V(.62,1.42,.72),.07);const e=cy(dk,LT);link(e,V(.62,1.42,.72),V(.62,1.52,.76),.1);el(bas(0xffffd8),.62,1.53,.765,.085,.04,.085,LT)}
const FO=[...Array(60)].map(()=>el(bas(0xffee90),0,0,0,.04,.04,.04,S));
const CH=new T.Group();HD.add(CH);{const q=new T.Mesh(new T.TorusGeometry(.075,.02,10,30),M(0xff5a9a,.4));q.position.set(0,-.29,.56);CH.add(q);el(M(0x9adcff,.4),0,-.24,.5,.13,.09,.035,CH)}
/* moldura da Nina quando ela fala de longe */
const TE=new T.Group();S.add(TE);{const s=new T.Shape();const w=.5,h=.5,r=.12;s.moveTo(-w+r,-h);s.lineTo(w-r,-h);s.quadraticCurveTo(w,-h,w,-h+r);s.lineTo(w,h-r);s.quadraticCurveTo(w,h,w-r,h);s.lineTo(-w+r,h);s.quadraticCurveTo(-w,h,-w,h-r);s.lineTo(-w,-h+r);s.quadraticCurveTo(-w,-h,-w+r,-h);const q=new T.Mesh(new T.ShapeGeometry(s),bas(0x4df3ff));q.position.z=-.36;TE.add(q);const b=new T.Mesh(new T.ShapeGeometry(s),bas(0x16306a));b.scale.setScalar(.92);b.position.z=-.35;TE.add(b)}
/* riscos de queda e linha da borda */
const VT=[...Array(60)].map((_,i)=>{const q=new T.Mesh(BG,bas([0xffd8a0,0xffffff,0xd0a0ff][i%3],{transparent:true,opacity:.55}));S.add(q);return q});
const BD=new T.Group();S.add(BD);for(let i=0;i<15;i++)rb(bas(0xff3d5a),.26,.07,.05,.02,(i-7)*.42,0,0,BD);
/* galaxia */
/* nave da Nina */
const Na=mk('nave');{const m=M(0x8f98c8,.6),s=new T.Shape();s.moveTo(-6,-6);s.lineTo(6,-6);s.lineTo(6,9);s.lineTo(-6,9);const hl=new T.Path();hl.absarc(.1,2.15,1.42,0,6.2832,true);s.holes.push(hl);const q=new T.Mesh(new T.ShapeGeometry(s,64),m);q.receiveShadow=true;Na.add(q);const r=new T.Mesh(new T.TorusGeometry(1.42,.12,16,80),met);r.position.set(.1,2.15,.03);Na.add(r);for(let i=0;i<14;i++){const a=i/14*6.283;el(yel,.1+Math.cos(a)*1.42,2.15+Math.sin(a)*1.42,.15,.045,.045,.03,Na)}rb(M(0x5a6296,.5),4.4,.12,.7,.04,0,.52,.35,Na);rb(M(0x3a4070,.5),4.4,1.6,.3,.04,0,-.35,.3,Na);for(let i=0;i<9;i++)el(bas([0xff3d5a,0xffd23d,0x5dff9a][i%3]),-1.1+i*.27,.25,.47,.045,.045,.03,Na)}
const TL=new T.Group();Na.add(TL);link(cy(redM,TL),V(0,0,.0),V(.38,.32,-.5),.1);link(cy(yel,TL),V(-.12,-.1,.16),V(0,0,0),.075);for(const x of[-.2,.2])link(cy(dk,TL),V(0,0,0),V(x,-.72,.1),.022);
const duck=new T.Group();Na.add(duck);{const y=M(0xffd21f,.35,{emissive:0x7a5a00,emissiveIntensity:.35}),r=M(0xff7a1a,.4);el(y,0,.1,0,.2,.13,.14,duck);el(y,.12,.29,0,.1,.1,.095,duck);el(r,.23,.28,0,.055,.025,.05,duck);el(pu,.17,.33,.075,.016,.016,.01,duck);const q=new T.Mesh(new T.ConeGeometry(.07,.16,12),y);q.position.set(-.19,.17,0);q.rotation.z=.9;duck.add(q)}
/* foguete do passeio */
const FG=new T.Group();S.add(FG);{link(cy(whi,FG),V(-.3,0,0),V(.25,0,0),.15);const c=new T.Mesh(new T.ConeGeometry(.15,.3,24),redM);c.rotation.z=-Math.PI/2;c.position.x=.4;FG.add(c);el(M(0x2fa8ff,.2),.08,.02,.13,.075,.075,.04,FG);for(const s of[-1,1]){const w=rb(redM,.2,.2,.04,.01,-.25,s*.17,0,FG);w.rotation.z=s*.5}el(bas(0xffc040),-.42,0,0,.14,.075,.075,FG)}
const RAS=[...Array(40)].map(()=>glow(0x9fe8ff,.2,S));
/* pizzaria num asteroide */
const Pi=mk('piz');gnd(Pi,0x7a5a9a,.7,6,19);{const br=M(0xb8503a,.9),bc=M(0xd87a50,.9);rb(M(0x9a5a30,.7),3.1,.95,.7,.05,.1,.47,-1.9,Pi);rb(M(0xf0dcb8,.5),3.3,.1,.85,.03,.1,.98,-1.9,Pi);
 for(let r=0;r<6;r++)for(let i=0;i<8;i++)rb((i+r)%3?br:bc,.36,.2,.2,.03,-1.35+(i+.5*(r%2))*.38,1.12+r*.215,-3.0,Pi);el(br,.1,1.6,-3.0,1.0,.95,.5,Pi);el(bas(0x2a0d08),.1,1.5,-2.62,.55,.48,.2,Pi);Pi.userData.fg=[...Array(6)].map((_,i)=>el(bas([0xff6a1a,0xffc040,0xff9a2a][i%3]),-.2+i*.12,1.35,-2.45,.1,.2,.08,Pi));glow(0xff7a28,2.6,Pi,.1,1.5,-2.3,.6);
 for(const s of[-1,1])link(cy(whi,Pi),V(s*1.7+.1,0,-1.5),V(s*1.7+.1,3.0,-1.5),.05);for(let i=0;i<9;i++){const q=rb(i%2?whi:redM,.4,.06,1.3,.02,-1.5+i*.4,3.0,-1.5,Pi);q.rotation.x=.35;el(i%2?whi:redM,-1.5+i*.4,2.78,-.88,.2,.13,.05,Pi)}
 for(let i=0;i<7;i++){const q=rb(M(i%2?0xf4e2c0:0xe8c894,.8),.72,.1,.62,.02,1.15+.04*Math.sin(i*2),1.09+i*.105,-1.8,Pi);q.rotation.y=.1*Math.sin(i*3)}
 plate('PIZZA','#c8301f',.6,Pi,1.17,1.4,-1.47,512,200,130);plate('PIZZARIA ÓRBITA','#c8301f',2.35,Pi,.1,3.38,-1.0,1024,230,112)}
const MALA=new T.Group();S.add(MALA);rb(M(0x8a4a2a,.6),.36,.26,.14,.04,0,0,0,MALA);rb(dk,.14,.04,.04,.01,0,.16,0,MALA);
/* o que cai no fim */
const LX=new T.Group();S.add(LX);const LI=[(()=>{const g=new T.Group();rb(M(0x2fa8ff,.6),.3,.08,.72,.04,0,0,0,g);for(const s of[-1,1])link(cy(yel,g),V(s*.13,.04,.02),V(0,.12,-.2),.028);g.rotation.x=1.1;return g})(),(()=>{const g=new T.Group();const q=new T.Mesh(new T.PlaneGeometry(.62,.8),new T.MeshBasicMaterial({side:2,toneMapped:false,map:canv(256,330,c=>{c.fillStyle='#fff';c.fillRect(0,0,256,330);c.fillStyle='#ff3d5a';c.font='900 56px Poppins';c.textAlign='center';c.fillText('BOLETO',128,76);c.fillStyle='#9aa0b8';for(let i=0;i<4;i++)c.fillRect(28,110+i*28,200-i*24,12);c.fillStyle='#111';for(let i=0;i<34;i++)if(h2(i,3)>.4)c.fillRect(26+i*6,240,4+(i%3),66)})}));g.add(q);return g})(),(()=>{const g=new T.Group();const c=M(0xff8ad0,.8),w=M(0xfff0fa,.8);link(cy(c,g),V(0,.3,0),V(0,-.1,0),.12);el(c,.1,-.16,0,.22,.12,.12,g);const r=cy(w,g);link(r,V(0,.34,0),V(0,.24,0),.135);return g})()];LI.forEach(q=>LX.add(q));
/* mapa */
const Mp=mk('mapa');const ear=pl(earT,Mp);const CPA=new T.Group();Mp.add(CPA);el(bas(0xffe08a),0,0,0,.2,.2,.2,CPA);glow(0xffc050,1.5,CPA);const PT=[...Array(34)].map(()=>{const q=new T.Mesh(SG,bas(0xffd23d));Mp.add(q);return q});
mk('esp');mk('gig');
const CF={esp:[0x080620,0x2a1454,2.4,.9,0xffe2c0,3.3,3.4,5,5,0xd0c0ff,0x8a4020,.95,.3],
gig:[0x12041e,0x4a1040,1.6,.8,0xffd0b0,3.0,-3,5,5,0xffc0e0,0x7a2a50,.95,.3],
gal:[0x02020e,0x0c0a34,1.6,.7,0xffffff,2.2,-3,5,5,0xa0b0ff,0x302060,.8,.25],
nave:[0x030312,0x1a0c34,1.8,.7,0xf4f0ff,2.6,-2.5,6,6,0xe0e6ff,0x505a90,.95,.3],
rel:[0x04142e,0x0f4a6a,1.8,.8,0xfff0dc,3.0,2,5,6,0xd0f0ff,0x305070,1.1,.35],
bebe:[0x123a5a,0x58b8c8,1.0,.5,0xfff4e4,3.0,3,5,5,0xe0faff,0x4a80a0,1.1,.35],
mapa:[0x02041a,0x10205a,2.2,.8,0xffffff,3.0,-4,3,5,0xb0c8ff,0x202850,.5,.2],
piz:[0x141048,0x9a4a8a,1.6,.8,0xffe6c4,3.3,3,6,5,0xffd8f0,0x7a4a7a,1.05,.3]};mk('rel');mk('bebe');
/* tinta do Ze (some avermelhando) */
const ZM=[];{const s=new Set();Z.traverse(q=>{if(q.isMesh&&q.material.color&&!s.has(q.material)&&![dk,yel,whi,redM].includes(q.material)){s.add(q.material);ZM.push([q.material,q.material.color.clone()])}})}
let tk='';const tinta=(v,l)=>{const k=v.toFixed(3)+l.toFixed(3);if(k==tk)return;tk=k;const r=new T.Color(1.3,.13,.06);ZM.forEach(([m,c])=>{const y=.3*c.r+.5*c.g+.2*c.b+.12;m.color.setRGB(mix(c.r,r.r*y,v)*l,mix(c.g,r.g*y,v)*l,mix(c.b,r.b*y,v)*l)})};
const SH=[
{s:'esp',k:'pizza',c:[.1,1.4,7.4,.12,1.35,0],d:[.2,1.4,6.7,.18,1.38,0],p:'fatia',x:'shock',nN:1,B:[1.45,2.85,-8,.3,-.35,0]},
{s:'esp',k:'solta',c:[-.6,1.6,8.8,.1,1.6,0],d:[-.3,1.6,8.2,.1,1.6,0],p:'fatia',x:'worry',N:[-1.0,2.75,.2,.85],B:[1.3,3.4,-8,.36,-.35,0]},
{s:'esp',k:'pe',c:[.2,2.0,8.4,.25,1.15,0],d:[.4,1.9,7.9,.3,1.1,0],p:'panic',x:'shock',nN:1,B:[1.75,.35,-7,.34,.3,0]},
{s:'esp',k:'espag',c:[-.3,1.6,9.6,.1,1.25,0],d:[.1,1.6,9.0,.1,1.2,0],p:'viva',x:'worry',N:[.86,2.75,.2,.85],B:[.2,-1.0,-7,.5,0,0]},
{s:'esp',k:'para',c:[.3,1.9,6.2,0,1.5,0],d:[.1,1.9,5.6,0,1.5,0],p:'shrug',x:'flat',nN:1,B:[-1.3,2.9,-9,.3,.3,0]},
{s:'esp',k:'borda',c:[0,1.5,9.4,0,1.5,0],d:[.2,1.6,8.7,.05,1.5,0],p:'fall',x:'shock',N:[-.85,2.6,.2,.75],B:[.85,2.2,-3,.33,-.25,0]},
{s:'esp',k:'maior',c:[-.3,1.6,6.4,0,1.55,0],d:[-.1,1.6,5.9,0,1.55,0],p:'cima',x:'smug',nN:1,B:[-1.4,2.75,-8,.16,.3,0]},
{s:'gal',k:'gal',c:[0,3.6,7.6,0,.25,0],d:[0,2.7,6.2,0,.1,0],N:[-.62,1.75,1.4,.62]},
{s:'gig',k:'passei',c:[.2,1.9,8.0,0,1.5,0],d:[0,1.8,7.2,0,1.5,0],p:'shrug',x:'smug',nN:1,B:[0,-1.6,-14,1.0,.12,1]},
{s:'gig',k:'luz',c:[-.4,1.7,8.8,.1,1.6,0],d:[-.1,1.7,8.2,.1,1.6,0],p:'lant',x:'worry',N:[-.8,2.85,0,.72],B:[.2,-2.2,-14,1.15,-.12,1],T:1},
{s:'gig',k:'tempo',c:[.4,1.8,6.0,0,1.5,0],d:[.1,1.8,5.4,0,1.5,0],p:'relo',x:'worry',nN:1,B:[1,-1.6,-14,1.25,.2,1]},
{s:'gig',k:'conta',c:[0,2.1,9.6,0,1.5,0],d:[0,2.0,9.0,0,1.45,0],p:'fall',x:'shock',N:[-.88,2.2,.4,.72],B:[0,-2.0,-14,1.35,0,1],T:1},
{s:'gig',k:'doze',c:[-.3,1.6,6.8,0,1.4,0],d:[0,1.6,6.1,0,1.4,0],p:'pizza',x:'shock',nN:1,B:[-.8,-1.6,-14,1.4,-.2,1]},
{s:'nave',k:'longe',c:[-.2,1.9,7.4,0,1.75,0],d:[0,1.9,6.9,.02,1.75,0],p:'viva',x:'happy',N:[-.62,1.35,.95,.85],B:[.35,2.45,-9,.42,-.2,1]},
{s:'gig',k:'caindo',c:[.3,2.0,7.6,0,1.55,0],d:[-.3,2.0,7.0,0,1.55,0],p:'panic',x:'shock',nN:1,B:[0,-1.2,-14,1.55,.1,1]},
{s:'rel',k:'rel',c:[0,1.7,8.6,0,1.6,0],d:[0,1.65,8.0,0,1.6,0],N:[-.72,1.75,.5,.8],B:[1.2,.55,-7,.36,.2,0]},
{s:'bebe',k:'bebe',c:[-.3,1.8,5.4,0,1.6,0],d:[0,1.8,4.8,0,1.62,0],p:'viva',x:'happy',nN:1},
{s:'esp',k:'volta',c:[0,2.2,9.6,0,1.55,0],d:[.1,2.0,9.0,0,1.55,0],N:[-.88,2.95,.6,.8],B:[0,1.35,-2,.24,-.12,1]},
{s:'piz',k:'so',c:[.4,1.95,8.0,.05,1.75,0],d:[.1,1.9,7.4,0,1.75,0],p:'hips',x:'angry',nN:1},
{s:'mapa',k:'mapa',c:[0,1.6,9.0,0,1.6,0],d:[0,1.6,8.4,0,1.6,0],N:[-.78,2.35,.8,.8],B:[1.35,4.2,-9,.17,-.3,0]},
{s:'piz',k:'segue',c:[-.3,1.85,8.4,0,1.85,0],d:[0,1.85,7.8,0,1.85,0],p:'cheeks',x:'happy',N:[.82,2.3,.4,.7]},
{s:'piz',k:'fim',c:[.2,1.8,8.8,0,1.85,0],d:[0,1.75,8.2,0,1.85,0],p:'you',x:'happy',nN:1,B:[.55,5.6,-7,.26,-.3,0]}];
const st=L.map((l,i)=>i?l.t-.12:0);st.push(D.frames/D.fps);
/* FRAME */
window.draw=(f,cover)=>{const t=f/D.fps;let i=0;while(i<SH.length-1&&t>=st[i+1])i++;const s=SH[i],a=t-st[i],du=st[i+1]-st[i],u=cl(a/du),k=s.k,sc=s.s,env=(D.env[f]||0)*.6+(D.env[f+1]||0)*.4,e=u*(1.6-.6*u),is=(...l)=>l.includes(k);
 for(const n in sets)sets[n].visible=n==sc;const talkZ=L[i].w=='z'&&t>=L[i].t-.03&&t<L[i].t+L[i].d,talkN=L[i].w=='n'&&t>=L[i].t-.03&&t<L[i].t+L[i].d;
 const cp=s.c.map((v,j)=>mix(v,s.d[j],e)),po=V(cp[0],cp[1],cp[2]),lo=V(cp[3],cp[4],cp[5]);if(cover){po.y+=.5;lo.y+=.5;lo.x-=.08}po.sub(lo).multiplyScalar(1.12).add(lo);po.lerp(lo,.12*Math.exp(-a*7)*(i?1:0));
 let sk={pizza:.014,solta:.01,pe:.014,borda:.012,conta:.008+.02*u,doze:.01,caindo:.028}[k]||0;po.x+=Math.sin(t*61)*sk+Math.sin(t*.9)*.03;po.y+=Math.cos(t*53)*sk+Math.sin(t*.7)*.02;cam.position.copy(po);cam.up.set(is('caindo')?Math.sin(t*2.3)*.16:is('conta','tempo')?Math.sin(t*1.1)*.07:0,1,0);cam.lookAt(lo);cam.updateMatrixWorld();sky.position.copy(cam.position);
 const c=CF[sc];U.a.value.set(c[0]);U.b.value.set(c[1]);U.s.value=c[2];U.n.value=c[3];U.t.value=t;U.be.value=0;key.color.set(c[4]);key.intensity=c[5];key.position.set(c[6],c[7],c[8]);key.target.position.set(0,1,0);hemi.color.set(c[9]);hemi.groundColor.set(c[10]);hemi.intensity=c[11];S.environmentIntensity=c[12];S.fog=null;rim.color.set(sc=='gig'?0xff6ab0:sc=='esp'?0xff9a50:0x88a0ff);rim.intensity=2.6;lamp.intensity=.25;nl.distance=3;
 BH.visible=bhG.visible=false;bhM.uniforms.t.value=t*(is('caindo')?2:1);if(s.B){const b=[...s.B];if(k=='conta')b[3]*=1+.35*u;hole(...b);bhM.uniforms.dq.value=sc=='mapa'?0:1;if(sc=='mapa'){U.rc.value.set(0x8fb8ff);bhG.visible=false}}
 /* ze */
 Z.visible=!!s.p;N.visible=!s.nN&&!cover;if(N.visible){N.position.set(...s.N.slice(0,3));N.scale.setScalar(s.N[3])}
 Z.position.set(0,0,0);Z.rotation.set(0,0,0);Z.scale.setScalar(1);let F_=[null,null],wav=[0,0];const fl=Math.sin(t*1.7)*.06;
 if(k=='pizza'){Z.position.set(-.32,.1+fl*.5,0);Z.rotation.z=-.1+Math.sin(t*9)*.015}
 if(k=='solta'){Z.position.set(-.28+.1*u,.05+fl*.5,0);Z.rotation.z=-.2+Math.sin(t*9)*.02}
 if(k=='pe'){Z.position.set(-.3,.95+fl*.4,0);Z.rotation.z=.12;const q=ss(.0,.45,u);F_[1]=[mix(.3,1.5,q),mix(.1,-.55,q)+Math.sin(t*5)*.03,-.1,-.5];wav[1]=.09*q;F_[0]=[-.2,.12,.1,.2]}
 if(k=='espag'){const q=ss(0,.5,u);Z.position.set(-.05,1.0+.05*q+fl*.4,0);Z.scale.set(.84-.1*q,.84+.09*q,.84-.1*q);F_[0]=[-.16,mix(.09,-1.3,q),0,.35];F_[1]=[.2,mix(.09,-1.45,q),0,.35];wav=[.07*q,-.07*q]}
 if(k=='para'){Z.position.set(0,.5+fl,0);F_[0]=[-.75,-.35,.35,.1];F_[1]=[.8,-.25,.35,.1];wav=[.16,-.16]}
 if(k=='borda'){const q=ss(.05,.85,u);Z.position.set(mix(-.4,-.12,q),mix(.8,1.36,q),0);Z.scale.set(mix(.5,.24,q),mix(.5,.57,q),mix(.5,.24,q));Z.rotation.z=mix(.4,2.05,ss(.0,.35,u))-.1*Math.sin(t*4);F_[0]=[-.14,mix(.1,-.7,q),0,.3];F_[1]=[.16,mix(.1,-.85,q),0,.3];wav=[.1*q,-.1*q]}
 if(k=='maior'){Z.position.set(0,.12+fl,0)}
 if(k=='passei'){Z.position.set(0,.35+fl,0);Z.rotation.z=Math.sin(t*1.3)*.07}
 if(k=='luz'){Z.position.set(-.25,.45+fl,0);Z.scale.setScalar(.9)}
 if(k=='tempo'){Z.position.set(0,.25+fl,0);Z.rotation.z=-.1}
 if(k=='conta'){const q=ss(.45,1,u);Z.position.set(.3,.85-.1*q+fl,0);Z.rotation.set(0,0,Math.sin(t*2.2)*.12);Z.scale.set(.82*(1-.22*q),.82*(1+.1*q),.82*(1-.22*q));F_[0]=[-.18,mix(.09,-.95,q),0,.35];F_[1]=[.2,mix(.09,-1.1,q),0,.35];wav=[.06*q,-.06*q]}
 if(k=='doze'){Z.position.set(0,.22+fl,0);Z.rotation.z=Math.sin(t*8)*.04}
 if(k=='longe'){Z.scale.setScalar(.95);Z.position.set(.5+Math.min(1,a/2)*.1,1.75-.12*(1-Math.exp(-a*1.2)),-8.0);const w=Math.exp(-a*.7);Z.rotation.z=.15+Math.sin(4*(1-w)*3)*.12*w}
 if(k=='caindo'){Z.position.set(Math.sin(t*2.7)*.16,.45+Math.sin(t*3.3)*.12,0);Z.rotation.set(.1,Math.sin(t*2)*.5,Math.sin(t*2.9)*.45)}
 if(k=='bebe'){Z.position.set(0,.1+Math.abs(Math.sin(t*5))*.08,0)}
 if(k=='so'){Z.position.set(-.1,.02,0)}if(k=='segue'){Z.position.set(-.2,.02+(a>2.9?Math.abs(Math.sin(a*6))*.1:0),0)}if(k=='fim')Z.position.set(-.1,.02,0);
 tinta(k=='longe'?ss(.32,.62,u):0,k=='longe'?1-.97*ss(.66,.97,u):1);
 /* pizza */
 FA.visible=is('pizza','solta');FI.forEach(F=>F.forEach(q=>q.visible=false));if(FA.visible){Z.updateMatrixWorld(true);const hp=V(...P.fatia[3]).add(V(.02,.08,.12)).applyMatrix4(Z.matrixWorld),tg=k=='pizza'?V(1.18,2.75,-1.6):V(1.05,3.15,-1.6),dir=tg.clone().sub(hp).normalize(),kk=k=='pizza'?.8+.25*u:1.1+.15*u;FA.position.copy(hp);const y=dir.clone().negate(),z=cam.position.clone().sub(hp).normalize(),x=y.clone().cross(z).normalize();z.crossVectors(x,y).normalize();FA.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,z));FA.scale.setScalar(.95);estica(kk,t);const bh=V(s.B[0],s.B[1],s.B[2]);FI.forEach((F,j)=>{const w0=(j-2)*.09,s0=hp.clone().addScaledVector(dir,.95*(.55+.12*j)).addScaledVector(x,w0);fio(F,v=>s0.clone().lerp(bh,v*.32).addScaledVector(x,Math.sin(v*9-t*7+j*1.3)*.09*v+w0*.6*(1-v)).addScaledVector(z,.06),v=>.026*(1-.45*v))})}
 PZ.visible=k=='doze';if(PZ.visible){PZ.position.set(0,1.0+Z.position.y+Math.sin(t*9)*.015,.8);PZ.rotation.set(-.55,0,t*.5);PZ.scale.setScalar(.92)}
 R1.visible=R2.visible=k=='rel';if(k=='rel'){R1.position.set(.52,1.02,.2);R2.position.set(.42,2.6,0);R1.rotation.set(0,-.12,Math.sin(t*3)*.03);R2.rotation.set(0,-.1,Math.sin(t*22)*.03);R1.scale.setScalar(.95);R2.scale.setScalar(.95);R1.userData.set(2+a*.035);R2.userData.set(2+a*.9)}
 LT.visible=k=='luz';FO.forEach((q,j)=>{q.visible=k=='luz';if(!q.visible)return;const v=(j/60+t*.42)%1,w=(j%5-2)*.1,b=Z.position;q.position.set(b.x+.56+v*(.55+w)*1.05,b.y+1.42+v*(3.0)-v*v*(5.6+w),.75+w*.4);q.scale.setScalar(.035+.02*Math.sin(v*3.14));q.material.color.setHSL(mix(.15,.0,v),1,mix(.75,.5,v))});
 CH.visible=TB.visible=k=='bebe';
 TE.visible=!!s.T;if(s.T){TE.position.copy(N.position);TE.scale.setScalar(s.N[3]*1.02);TE.quaternion.copy(cam.quaternion)}
 VT.forEach((q,j)=>{const m={passei:.5,tempo:.7,conta:.8,doze:.9,caindo:2.4}[k]||0;q.visible=m>0;if(!m)return;const v=5*m+3*h2(j,2);q.position.set((h2(j,1)-.5)*5,-2+((h2(j,3)*8+t*v)%8),-3.5+3*h2(j,4));q.scale.set(.014,.3+.5*m*h2(j,5),.014);q.material.opacity=.18+.2*Math.min(1,m*.6)});
 BD.visible=k=='passei'&&a<1.75;BD.position.set(0,-1.2+a*2.6,.9);
 /* cenarios */
 if(sc=='gal')GL.rotation.set(.12,t*.05,.18);
 if(sc=='nave'){TL.position.set(-.2,1.32,.75);duck.position.set(1.02,.58,.4);duck.rotation.y=.5;duck.scale.setScalar(.75)}
 FG.visible=k=='volta';RAS.forEach((q,j)=>{q.visible=k=='volta'});if(k=='volta'){const O=(n)=>{const v=V(Math.cos(n)*1.2,0,Math.sin(n)*2.0);return V(v.x,1.35+v.x*.12-v.z*.3,-2+v.z)},n=3.0-a*1.5;const p=O(n),q=O(n-.05);FG.position.copy(p);FG.quaternion.setFromUnitVectors(V(1,0,0),q.clone().sub(p).normalize());FG.scale.setScalar(.8);RAS.forEach((r,j)=>{r.position.copy(O(n+.14+j*.045));r.material.opacity=.75*(1-j/40);r.scale.setScalar(.24*(1-j/60))})}
 if(sc=='piz'){Pi.userData.fg.forEach((q,j)=>{q.scale.y=.16+.1*Math.abs(Math.sin(t*7+j*1.9));q.position.y=1.28+q.scale.y*.5})}
 MALA.visible=k=='segue'&&a>1.9;if(k=='segue'){const w=ss(1.9,5.6,a);N.position.x+=.16*w;N.position.y+=.3*w;MALA.position.copy(N.position).add(V(-.02,-.42,.05))}
 if(sc=='mapa'){ear.position.set(-.55,.95,0);ear.scale.setScalar(.5);ear.rotation.set(.3,t*.25,.3);CPA.position.set(1.35+Math.cos(t*.7)*1.15,4.2+Math.sin(t*.7)*.25,-9);const A=V(-.2,1.38,0),B=V(1.0,3.35,-6);PT.forEach((q,j)=>{const v=j/33;q.position.lerpVectors(A,B,v);q.scale.setScalar(.034*(1+v*.4));q.visible=u*1.5>v})}
 LX.visible=k=='fim';if(LX.visible)LI.forEach((q,j)=>{const v=((t*.26+j/3)%1),b=V(.55,5.6,-7),an=2.4+v*5+j*2.1,r=(1-v)*1.5+.1,A=V([.95,-.95,.85][j],[1.0,1.55,2.0][j],.3),w=v*v;q.position.lerpVectors(A,b,w).add(V(Math.cos(an)*r*.28*Math.sin(v*3.14),Math.sin(an)*r*.2*Math.sin(v*3.14),0));q.scale.set(1-.6*w,1+1.4*w,1-.6*w).multiplyScalar(ss(0,.08,v)*1.0);q.rotation.z=v*3+j;q.rotation.y=Math.sin(t+j)*.4});
 if(Z.visible){let x=E_[s.x||'flat'],p=P[s.p||'idle'];if(k=='solta')x=u>.5?E_.shock:E_.worry;if(k=='pe'&&u<.12)p=P.idle;if(k=='passei'){if(a<.45){x=E_.shock;p=P.panic}}if(k=='tempo'&&u>.6)x=E_.shock;if(k=='doze'&&u>.55)x=E_.worry;if(k=='so'&&u>.45)p=P.shrug;if(k=='maior'&&u<.12)p=P.hips;if(k=='bebe'&&u<.3){x=E_.shock;p=P.cheeks}if(k=='segue'){if(a>.95){p=P.viva}if(a>2.9){p=P.you}if(a>4.1){x=E_.worry;p=P.point}}if(k=='fim')p=u<.25?P.you:u<.72?P.cima:P.you;
  const en=ss(0,.16,a);p=p.map((q,j)=>Array.isArray(q)?q.map((v,m)=>mix(P.idle[j][m],v,i==0||k=='solta'?1:.35+.65*en)):q);if(is('pe','conta','caindo','longe','borda')){const m=k=='longe'?Math.exp(-a*.7):1,w=Math.sin((k=='longe'?0:t*13))*.09*m;p=p.map((q,j)=>j==1?[q[0],q[1]+w,q[2]]:j==3?[q[0],q[1]-w,q[2]]:q)}
  arms(p,k=='longe'?0:t,is('pe','borda','caindo'));AR.forEach(A=>{A.sh.position.x=A.s*.34});
  const b_=Math.sin(t*2.4)*.012;body.scale.set(1-b_*.5,1+b_,1);HD.position.y=1.72+b_*1.5+(talkZ?env*.03:0);
  let lk=s.look||[0,0];if(k=='pizza')lk=[.6,.5];if(k=='solta')lk=[Math.sin(t*4)*.4+.3,.5];if(k=='pe')lk=[.7,-.8];if(k=='espag')lk=[0,-.7];if(k=='maior')lk=u>.4?[.4,.7]:[0,.1];if(k=='passei')lk=a<.9?[0,-.7]:[Math.sin(t*2)*.4,.1];if(k=='luz')lk=[.6,.6];if(k=='tempo')lk=u<.5?[-.2,-.8]:[0,.1];if(k=='doze')lk=u>.4?[0,-.8]:[0,.1];if(k=='caindo')lk=[Math.sin(t*5)*.5,-.4];if(k=='so')lk=u>.5?[.6,.2]:[0,.1];if(k=='segue')lk=a>3.9?[.7,.5]:[0,.1];if(k=='fim')lk=u>.3&&u<.65?[.5,.8]:[0,0];
  HD.rotation.set(-lk[1]*.2+(talkZ?Math.sin(t*6)*.025:0),lk[0]*.4+Math.sin(t*1.1)*.03,Math.sin(t*1.7)*.03);
  const FL=sc!='piz'&&k!='bebe';
  LG.forEach((l,j)=>{const w=FL&&k!='longe'?Math.sin(t*2.6+l.s*1.5)*.12:0,g=F_[j],hp=V(l.s*.18,.55,0);NL[j].forEach(q=>q.visible=false);NJ[j].forEach(q=>q.visible=false);l.a.visible=true;l.b.scale.set(.17,.15,.25);if(g){const ft=V(g[0],g[1]+.07,g[2]-.05),len=ft.distanceTo(hp);if(len>.75){l.a.visible=false;const d=ft.clone().sub(hp),sd_=V(-d.y,d.x,0).normalize(),fn=v=>hp.clone().addScaledVector(d,v).addScaledVector(sd_,Math.sin(v*15-t*6)*wav[j]*Math.sin(v*3.14)),r=v=>.055+.09*Math.pow(1-v,2.2)+.03*Math.max(0,v-.8)*5*.5;fio(NL[j],fn,r);NJ[j].forEach((q,m)=>{const v=(m+1)/26;q.visible=true;q.position.copy(fn(v));q.scale.setScalar(r(v)*1.0)})}else link(l.a,hp,ft,.145);l.b.position.set(g[0],g[1],g[2]);l.b.rotation.x=g[3]}else{link(l.a,hp,V(l.s*.21,.16,.02+w),.145);l.b.position.set(l.s*.21,.09,.07+w);l.b.rotation.x=FL?w*1.2+.25:0}});
  const bl=(t*.37+.13)%1<.045||(t*.61+.4)%1<.03?.1:1;eyes.forEach(([g,q])=>{g.scale.y=x.e*bl;g.scale.x=mix(1,x.e,.5);q.position.set(lk[0]*.045,lk[1]*.045,0)});brows.forEach((q,j)=>{const m=j?1:-1;q.position.y=.215+x.b+(talkZ?env*.012:0);q.rotation.z=Math.PI/2+m*x.r});
  mouth(x.w*(talkZ?1-env*.18:1),x.s,talkZ?.012+env*.12:x==E_.shock?.07:x==E_.happy?.05:0);cheek.forEach(q=>q.visible=false);scf.visible=false}
 if(N.visible){nl.intensity=.4;N.position.y+=Math.sin(t*2.3)*.045;N.lookAt(cam.position.x*.6,cam.position.y,cam.position.z);if(k=='longe')N.rotation.y+=u<.35?.0:.25;if(k=='segue')N.rotation.y+=2.6*ss(1.9,2.6,a);N.rotation.z+=Math.sin(t*1.9)*.07;nb.forEach((q,j)=>{const v=talkN?.02+env*.075*(.5+.5*Math.sin(t*31+j*1.7)):.012;q.scale.set(.02,v,.012)});const q=(t*.43)%1<.04?.15:1;ne.forEach(m=>m.scale.y=.045*q)}else nl.intensity=0;nl.position.set(0,0,.5);
 R.render(S,cam);o.drawImage(R.domElement,0,0,W,H);
 const vg=o.createRadialGradient(W/2,H*.45,H*.3,W/2,H*.5,H*.72);vg.addColorStop(0,'rgba(5,3,25,0)');vg.addColorStop(1,'rgba(5,3,25,.34)');o.fillStyle=vg;o.fillRect(0,0,W,H);
 if(cover){txt(cover[0],W/2,330,`900 ${cover[2]||140}px Poppins`,'#fff',30);txt(cover[1],W/2,495,`900 ${cover[3]||150}px Poppins`,'#ffd23d',32);return}
 if(t<3.5)qbox(t,t<.3?mix(.92,1,ss(0,.3,t)):1-ss(3.3,3.5,t)*.999);
 const seta=(x,y,h,kk,c,tx)=>{if(kk<=0)return;pv.set(x,y,.3).project(cam);o.save();o.translate((pv.x+1)*W/2,(1-pv.y)*H/2);o.scale(kk,kk);o.fillStyle=c;o.strokeStyle='#0a0722';o.lineWidth=14;o.lineJoin='round';const w=h*.16+14;o.beginPath();o.moveTo(-w,0);o.lineTo(w,0);o.lineTo(w,h*.6);o.lineTo(w*2,h*.6);o.lineTo(0,h);o.lineTo(-w*2,h*.6);o.lineTo(-w,h*.6);o.closePath();o.stroke();o.fill();o.restore()};
 if(i==3){pill(a>2.55?'ESPAGUETIFICAÇÃO':'PUXÃO DESIGUAL',235,pop(a>2.55?a-2.55:a-.2),'#c8481f',a>2.55?70:64);seta(-1.05,2.85,90+8*Math.sin(t*6),pop(a-.5),'#ffd23d');seta(-1.05,1.15,250+22*Math.sin(t*6),pop(a-1.0),'#ff5a3a')}
 if(i==5){pill('BURACO NEGRO PEQUENO',235,pop(a-.3),'#c8481f',60);const b=V(.85,2.2,-3),p=b.clone().project(cam),rr=Math.abs(b.clone().add(V(0,2.75*.33,0)).project(cam).y-p.y)*H/2;o.save();o.translate((p.x+1)*W/2,(1-p.y)*H/2);o.globalAlpha=cl((a-.8)*4);o.setLineDash([22,16]);o.lineDashOffset=-t*40;o.lineWidth=9;o.strokeStyle='#ff3d5a';o.beginPath();o.arc(0,0,rr,0,7);o.stroke();o.setLineDash([]);o.restore();lab('BORDA',.85,2.2+2.75*.33,-3,pop(a-.9),'#ff8a9a',-24)}
 if(i==7){pill('CENTRO DA GALÁXIA',235,pop(a-.1),'#6a3ac8',66);pv.set(0,0,0).project(cam);const x=(pv.x+1)*W/2,y=(1-pv.y)*H/2;o.save();o.translate(x,y);o.scale(pop(a-.5),pop(a-.5));o.lineWidth=9;o.strokeStyle='#ffd23d';o.beginPath();o.arc(0,0,74+8*Math.sin(t*6),0,7);o.stroke();o.restore();if(a>1.7){big('4 MILHÕES',1215,pop(a-1.7),'#ffd23d',118);big('de sóis de massa',1310,pop(a-1.9),'#fff',62)}}
 if(i==8){lab('BORDA',0,BD.position.y,.9,a<1.7?1:0,'#ff8a9a',-34);pill('PASSOU INTEIRO!',235,pop(a-.95),'#a02a78',66)}
 if(i==9)pill('NEM A LUZ VOLTA',235,pop(a-2.1),'#a02a78',68);
 if(i==11){const v=Math.max(0,12.8-Math.max(0,a-1.35)*1.0);o.save();o.translate(W/2,250);const kk=pop(a-.35);o.scale(kk,kk);if(kk>0){o.fillStyle='#1a0820';o.beginPath();o.roundRect(-300,-130,600,250,40);o.fill();o.lineWidth=9;o.strokeStyle='#ff3d5a';o.stroke();o.textAlign='center';o.fillStyle='#ffd23d';o.font='900 150px Poppins';o.fillText(v.toFixed(1).replace('.',','),0,40);o.fillStyle='#fff';o.font='800 40px Poppins';o.fillText('SEGUNDOS • CONTA DA NASA',0,94,560)}o.restore()}
 if(i==12)big('12 s',300,pop(a-.05),'#ff5a6a',140);
 if(i==13)pill(u<.62?'VISTO DE LONGE: QUASE PARADO':'AVERMELHOU... SUMIU',235,pop(u<.62?a-.6:a-du*.62),'#3a4aa8',u<.62?50:62);
 if(i==15){pill('O TEMPO PASSA DIFERENTE',235,pop(a-.2),'#1a7aa8',58);lab('LONGE',.42,3.2,0,pop(a-.5),'#9fe0ff',-14);lab('PERTO',.52,1.62,.2,pop(a-.9),'#ffc080',-14)}
 if(i==17){pill('SEM CAIR: SÓ DANDO A VOLTA',235,pop(a-.2),'#a02a78',54);if(a>3.1){big('36 MINUTOS',1275,pop(a-3.1),'#ffd23d',110);big('mais novo',1362,pop(a-3.35),'#fff',62)}}
 if(i==19){lab('TERRA',-.62,1.5,0,pop(a-.2),'#fff',-22);lab('GAIA BH1',1.35,4.2,-9,pop(a-1.3),'#ffc080',-118);if(a>2.4){big('1.560',1150,pop(a-2.4),'#ffd23d',130,745);big('anos-luz daqui',1245,pop(a-2.6),'#fff',60,745)}}
 if(i==20)pill('SEGUE O ZÉ',235,pop(a-3.0)*(1+.03*Math.sin(t*7)),'#ff3d5a',78);if(i==21)pill('CONTA NOS COMENTÁRIOS',150,pop(a-1.2),'#ff3d5a',54);
 captions(i,t)};
window.shots=st;draw(0);window.ready=true;
