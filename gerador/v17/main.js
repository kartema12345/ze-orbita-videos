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
function qbox(a,k){o.save();o.translate(W/2,205);o.scale(k,k);o.shadowColor='rgba(5,3,25,.45)';o.shadowBlur=26;o.shadowOffsetY=8;o.fillStyle='#fff';o.beginPath();o.roundRect(-405,-84,810,216,42);o.fill();o.shadowColor='transparent';o.fillStyle='#ff3d5a';o.beginPath();o.roundRect(-215,-122,430,72,36);o.fill();o.textAlign='center';o.fillStyle='#fff';o.font='800 38px Poppins';o.fillText('PERGUNTA DO DIA',0,-72);o.fillStyle='#1c1440';o.font='900 56px Poppins';o.fillText('Como seria o Natal',0,26,750);o.fillText('em cada planeta?',0,100);o.restore()}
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
/* V17: como seria o Natal em cada planeta */
Object.assign(P,{viva:[[-.66,1.25,.05],[-.72,1.75,.2],[.66,1.25,.05],[.72,1.75,.2],0,0],band:[[-.6,.8,.25],[-.32,.86,.68],[.6,.8,.25],[.32,.86,.68],0,0],cabeca:[[-.72,1.2,.1],[-.56,1.75,.25],[.72,1.2,.1],[.56,1.75,.25],0,0],carinho:[[-.58,.78,.06],[-.55,.5,.24],[.7,.95,.2],[.95,1.15,.4],0,0]});
const d3=new T.Object3D(),RED=[0xff3d5a,0xffd23d,0x35b8ff,0xff8a3a,0xc77bff];
/* gorro de Natal */
function gorro(p,s=1){const g=new T.Group();p.add(g);const r=M(0xe0203a,.75);const q=new T.Mesh(new T.TorusGeometry(.5,.1,14,44),M(0xffffff,.95));q.rotation.x=Math.PI/2;q.castShadow=true;g.add(q);const b=[];for(let i=0;i<9;i++){const v=i/8;b.push(el(r,.62*v*v,.14+.62*Math.sin(v*1.75),0,.47*(1-v*.8),.27*(1-v*.55),.47*(1-v*.8),g))}const pm=el(whi,.72,.52,0,.14,.14,.14,g);g.scale.setScalar(s);g.userData={b,pm};return g}
const GO=gorro(HD);GO.position.set(0,.34,-.03);GO.rotation.z=-.08;const GN=gorro(N,.46);GN.position.set(0,.2,0);
/* arvore de Natal: galhos por andar; mole(k) entorta e escorre */
function arv(p,n=4,h=2.1){const g=new T.Group();p.add(g);const gm=M(0x1f9a48,.7,{flatShading:true}),g2=M(0x2fb85a,.7,{flatShading:true}),tk=M(0x7a4a28,.9);const po=new T.Mesh(new T.CylinderGeometry(.26,.2,.32,24),M(0xd8283f,.5));po.position.y=.16;po.castShadow=true;g.add(po);const fx=new T.Mesh(new T.TorusGeometry(.25,.035,10,30),M(0xffd23d,.35));fx.rotation.x=Math.PI/2;fx.position.y=.3;g.add(fx);const tr_=cy(tk,g);const A=[],lz=[];
 for(let i=0;i<n;i++){const v=i/(n-1),r=mix(.66,.27,v)*h/2.1,hh=mix(.72,.56,v)*h/2.1,t=new T.Group();g.add(t);const cg=new T.ConeGeometry(r,hh,22,3),a=cg.attributes.position;for(let j=0;j<a.count;j++){const y=a.getY(j),q=(hh/2-y)/hh,an=Math.atan2(a.getX(j),a.getZ(j)),z=1+(Math.round(an/6.2832*22)%2?-.16:.1)*q;a.setX(j,a.getX(j)*z);a.setZ(j,a.getZ(j)*z);if(q>.95&&Math.round(an/6.2832*22)%2==0)a.setY(j,y-.07)}cg.computeVertexNormals();const c=new T.Mesh(cg,i%2?g2:gm);c.castShadow=c.receiveShadow=true;t.add(c);
  const m=8-i;for(let j=0;j<m;j++){const an=j/m*6.283+i*.5;el(M(RED[(j+i)%5],.18,{metalness:.25}),Math.sin(an)*r*.93,-hh*.42,Math.cos(an)*r*.93,.065,.065,.065,t);const l=el(bas([0xfff2a0,0xff8a8a,0x9affc0,0x9ad8ff][(j+i)%4]),Math.sin(an+.4)*r*.62,-hh*.1,Math.cos(an+.4)*r*.62,.03,.03,.03,t);l.castShadow=false;lz.push(l)}A.push([t,h*(.36+.155*i*4/n),hh])}
 const st_=new T.Group();g.add(st_);{const sh=new T.Shape();for(let i=0;i<10;i++){const a=i*.6283+1.5708,r=i%2?.075:.17;sh[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}const q=new T.Mesh(new T.ExtrudeGeometry(sh,{depth:.05,bevelEnabled:true,bevelSize:.012,bevelThickness:.012,bevelSegments:2}),M(0xffd23d,.3,{emissive:0xffa000,emissiveIntensity:.5}));q.position.z=-.025;q.castShadow=true;st_.add(q)}
 const gc=[new T.Color(0x1f9a48),new T.Color(0x2fb85a)],br=new T.Color(0x4a3a1c);
 g.userData.mole=(k,t)=>{const bx=y=>k*.42*(y/h)*(y/h)*h*.62,by=y=>y*(1-.30*k*(y/h));A.forEach(([q,y,hh],i)=>{q.position.set(bx(y),by(y),0);q.rotation.z=-k*(.12+.26*i);q.scale.set(1+.1*k,1+.28*k,1+.1*k)});link(tr_,V(0,.25,0),V(bx(h*.5),by(h*.5),0),.06);const T_=h*1.0;st_.position.set(bx(T_)+.12*k,by(T_)+.05-.18*k,.03);st_.rotation.z=-k*1.25;gm.color.copy(gc[0]).lerp(br,k*.55);g2.color.copy(gc[1]).lerp(br,k*.5);lz.forEach((l,j)=>l.visible=k<.15?(Math.sin(t*5+j*2.1)>-.35):(Math.sin(t*23+j*5)>.6))};g.userData.mole(0,0);return g}
const TV=arv(S),TC=arv(S,5,2.5);
/* pingos e poca verde */
const PIN=[...Array(14)].map((_,i)=>el(M(i%3?0x2a9a4a:RED[i%5],.18),0,0,0,.04,.07,.04,S)),PO=[...Array(7)].map((_,i)=>el(M(i%3?0x2a8a44:0xd8283f,.15),0,0,0,.2,.03,.15,S));
/* peru e fumaca */
const PE=new T.Group();S.add(PE);const peM=M(0xc9782c,.35);{const pt=cy(whi,PE);pt.scale.set(.56,.03,.42);el(peM,0,.22,0,.36,.25,.28,PE);el(peM,-.2,.27,0,.2,.2,.24,PE);for(const s of[-1,1]){const l=el(peM,.27,.2,s*.2,.2,.12,.11,PE);l.rotation.z=.5;const b=cy(M(0xfff0d8,.6),PE);link(b,V(.38,.28,s*.21),V(.56,.4,s*.23),.03);el(M(0xfff0d8,.6),.58,.42,s*.23,.05,.05,.05,PE);el(peM,-.05,.25,s*.27,.17,.1,.07,PE)}for(let i=0;i<9;i++){const a=i*.7;el(M(i%2?0x3aa040:0xd8283f,.6),Math.cos(a)*.46,.06,Math.sin(a)*.34,.06,.05,.06,PE)}}
const FM=[...Array(26)].map((_,i)=>{const q=new T.Sprite(new T.SpriteMaterial({map:glowT,color:0x2a2024,transparent:true,depthWrite:false,opacity:.5}));S.add(q);return q});
const fumo=(x,y,z,t,o_=.6,w=1)=>FM.forEach((q,i)=>{const v=(i/26+t*.45)%1;q.visible=true;q.position.set(x+Math.sin(i*2.4+t*1.5)*.22*v*w+(h2(i,3)-.5)*.35*w,y+v*1.35,z+.05*Math.cos(i));q.scale.setScalar(.25+.75*v);q.material.opacity=o_*Math.sin(v*3.14)});
/* presentes */
function pres(p,w,h,d,c1,c2){const g=new T.Group();p.add(g);rb(M(c1,.45),w,h,d,.03,0,h/2,0,g);const m=M(c2,.35);rb(m,w*.18,h*1.02,d*1.03,.01,0,h/2,0,g);rb(m,w*1.03,h*1.02,d*.18,.01,0,h/2,0,g);for(const s of[-1,1]){const q=new T.Mesh(new T.TorusGeometry(w*.17,w*.05,8,20),m);q.position.set(s*w*.17,h+w*.1,0);q.rotation.z=s*.5;q.castShadow=true;g.add(q)}el(m,0,h+w*.06,0,w*.08,w*.08,w*.08,g);return g}
const GF=[[.5,.4,.4,0xff3d5a,0xffffff],[.38,.5,.38,0x2f9ae8,0xffd23d],[.44,.32,.4,0x2fb85a,0xff3d5a],[.34,.34,.34,0xffc531,0x8a4ae0]].map(a=>pres(S,...a));
/* Marte */
const Ma=mk('mar');gnd(Ma,0xc8562c,1.0,7,33);rocks(Ma,0x8c3a20,12,52);mts(Ma,[0xb85a34,0x9a4526,0xd07a4a],9,12,4.5);{const l=[];for(let i=0;i<34;i++){const a=(h2(i,81)-.5)*11,z=1.2-h2(i,82)*12;l.push([a,.0,z,.5+1.1*h2(i,83),.07+.07*h2(i,84),.35+.7*h2(i,85)])}inst(SG,M(0xf6fbff,.8),l,Ma)}
const PDR=new T.Mesh(new T.DodecahedronGeometry(1,0),M(0x8c3a20,.95,{flatShading:true}));PDR.position.set(1.62,.3,-2.4);PDR.scale.set(.42,.6,.4);PDR.castShadow=true;Ma.add(PDR);
/* boneco de neve quadrado */
const BO=new T.Group();S.add(BO);{const w=M(0xf4faff,.7),k=M(0x1a1a28,.5);rb(w,.86,.7,.8,.05,0,.35,0,BO);rb(w,.66,.56,.62,.045,.02,.98,0,BO);rb(w,.52,.48,.5,.04,-.01,1.5,0,BO);for(const s of[-1,1]){rb(k,.075,.09,.04,.01,s*.12,1.56,.25,BO);link(cy(wood,BO),V(s*.33,1.05,0),V(s*.78,1.32,.08),.025);link(cy(wood,BO),V(s*.66,1.25,.05),V(s*.78,1.12,.08),.018)}const c=new T.Mesh(new T.ConeGeometry(.055,.28,4),M(0xff8a2a,.6));c.rotation.x=Math.PI/2;c.position.set(0,1.47,.38);BO.add(c);for(let i=0;i<5;i++)rb(k,.04,.04,.03,.008,(i-2)*.07,1.36+Math.abs(i-2)*.018,.255,BO);for(let i=0;i<3;i++)rb(M(RED[i],.4),.07,.07,.04,.01,.02,1.14-i*.15,.32,BO);rb(M(0x18a0d8,.8),.6,.12,.58,.04,0,1.25,0,BO);rb(M(0x18a0d8,.8),.14,.34,.07,.03,.2,1.08,.33,BO)}
const bg_=gorro(BO,.6);bg_.position.set(-.01,1.76,0);
const NEV=new T.InstancedMesh(BG,M(0xffffff,.4,{emissive:0xaaccff,emissiveIntensity:.35}),240),PO_=new T.InstancedMesh(SG,bas(0xffffff),420);for(const q of[NEV,PO_]){q.frustumCulled=false;S.add(q)}
const cai=(m,n,t,v,s,w)=>{m.visible=true;for(let i=0;i<n;i++){const z=2.6-h2(i,4)*9;d3.position.set((h2(i,1)-.5)*8+Math.sin(t*w+i)*.12,5.4-((h2(i,2)*5.6+t*v*(.7+.6*h2(i,3)))%5.6),z);d3.scale.setScalar(s*(.6+.8*h2(i,5)));d3.rotation.set(t*(1+h2(i,6))+i,t*.8+i,i);d3.updateMatrix();m.setMatrixAt(i,d3.matrix)}m.instanceMatrix.needsUpdate=true};
/* floco ampliado: um cubinho e um fio de cabelo */
const FLO_=new T.Group();S.add(FLO_);{const q=rb(new T.MeshPhysicalMaterial({color:0x9fd8ff,roughness:.12,metalness:0,clearcoat:1,emissive:0x5aa8e8,emissiveIntensity:.25}),.62,.62,.62,.03,0,0,0,FLO_);q.name='c';}
const FIO=new T.Mesh(new T.CylinderGeometry(.44,.44,6,24),M(0x5a321c,.55));S.add(FIO);
/* Encelado */
const En=mk('enc');gnd(En,0xe9f4ff,1.25,0,91);{const w=M(0xf6fbff,.85);for(let i=0;i<12;i++)el(w,(h2(i,1)-.5)*15,-.1,-3-h2(i,2)*10,1+1.6*h2(i,3),.35+.5*h2(i,4),1,En)}
const sT=ptex((x,y,z)=>{const v=.5+.5*Math.sin(y*15+fb(x*2,y*4,z*2)*1.5);return lm([238,206,146],[206,158,98],v)});const SB=new T.Group();En.add(SB);const sB=pl(sT,SB,{fog:false});sB.scale.set(3.2,2.95,3.2);{const r=rings(SB,[[3.9,4.7,0xcaa878,.75],[4.75,5.9,0xf0d8a8,.95],[6.0,6.6,0xb8946a,.85],[6.65,7.2,0xe8d0a4,.7]]);r.rotation.x=Math.PI/2}SB.position.set(2.6,7.6,-24);SB.rotation.set(.22,0,.3);
const GE=[[-5.2,-15,1.2],[-2.6,-18,1.5],[6.2,-17,1.1]].map(([x,z,s],k)=>[...Array(16)].map((_,i)=>{const q=glow(0xcfeaff,1,En,x,0,z,.3);q.userData={x,z,s,i,k};return q}));
const MON=[...Array(9)].map((_,i)=>el(M(0xf8fcff,.9),0,0,0,.3,.2,.3,S));
/* Netuno: placa e panetone */
const PAN=new T.Group();S.add(PAN);{const a=cy(M(0xd8283f,.6),PAN);a.scale.set(.3,.3,.3);a.position.y=.15;for(let i=0;i<16;i++){const b=cy(M(0xffd23d,.5),PAN);b.scale.set(.014,.3,.014);b.position.set(Math.cos(i*.3927)*.3,.15,Math.sin(i*.3927)*.3)}el(M(0xb5682c,.6),0,.34,0,.36,.24,.36,PAN);el(M(0xfff6e8,.4),0,.47,0,.27,.13,.27,PAN);for(let i=0;i<9;i++)el(M([0xff3d5a,0x3aa040,0xffb020][i%3],.4),Math.cos(i*2.4)*.05*(i%4+1),.58-.012*(i%4+1)**1.5,Math.sin(i*2.4)*.05*(i%4+1),.032,.028,.032,PAN)}
const PLC=new T.Group();S.add(PLC);link(cy(wood,PLC),V(0,-3.8,0),V(0,0,0),.07);rb(wood,1.62,1.0,.09,.05,0,.3,0,PLC);plate('PRÓXIMO NATAL:|EM 165 ANOS','#fff4d8',1.5,PLC,0,.3,.06,640,384,72,'#c0203a');
/* 1965: capsula, treno e instrumentos */
const Or=mk('orb');const ear=pl(earT,Or,{emissive:0x061430});ear.scale.setScalar(9);ear.position.set(0,-10.2,-9);{const at=new T.Mesh(SG,new T.ShaderMaterial({transparent:true,side:1,depthWrite:false,blending:T.AdditiveBlending,vertexShader:'varying vec3 n,v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}',fragmentShader:'varying vec3 n,v;void main(){float f=pow(clamp(dot(-n,v)*2.2,0.,1.),2.);gl_FragColor=vec4(vec3(.25,.6,1.)*f*.9,f);}'}));at.scale.setScalar(9.45);at.position.copy(ear.position);Or.add(at)}
const CAP=new T.Group();S.add(CAP);{const k=M(0x2a2c36,.5,{metalness:.3}),w=M(0xeef0f6,.45);const a=new T.Mesh(new T.CylinderGeometry(.22,.56,.95,32),k);a.position.y=.5;a.castShadow=true;CAP.add(a);const b=new T.Mesh(new T.CylinderGeometry(.56,.72,.6,32),w);b.position.y=-.28;CAP.add(b);const c=new T.Mesh(new T.CylinderGeometry(.2,.22,.3,24),k);c.position.y=1.12;CAP.add(c);for(let i=0;i<10;i++){const q=rb(M(0x181a22,.5),.02,.8,.02,.005,0,0,0,CAP);const n=i*.6283;q.position.set(Math.sin(n)*.4,.5,Math.cos(n)*.4);q.rotation.set(-.35*Math.cos(n),0,.35*Math.sin(n))}for(const s of[-1,1]){const q=new T.Mesh(new T.CircleGeometry(.1,24),bas(0xffe6a0));q.position.set(s*.16,.55,.4);q.rotation.x=-.34;CAP.add(q);const r=new T.Mesh(new T.TorusGeometry(.1,.02,8,24),w);r.position.copy(q.position);r.rotation.x=-.34;CAP.add(r)}}
const TRE=new T.Group();S.add(TRE);{const r=M(0xe0203a,.4,{emissive:0x601018,emissiveIntensity:.8}),g=M(0xffd23d,.3,{emissive:0x7a5a00,emissiveIntensity:.6}),bw=M(0x9a6236,.7,{emissive:0x3a2010,emissiveIntensity:.8});rb(r,.7,.26,.4,.08,0,.2,0,TRE);rb(r,.14,.42,.4,.06,-.32,.36,0,TRE);for(const s of[-1,1]){link(cy(g,TRE),V(-.42,0,s*.18),V(.46,0,s*.18),.022);link(cy(g,TRE),V(.46,0,s*.18),V(.56,.16,s*.18),.022)}el(r,.0,.45,0,.17,.2,.16,TRE);el(skin,.02,.7,0,.1,.1,.1,TRE);el(whi,.07,.64,0,.09,.09,.09,TRE);const h=gorro(TRE,.2);h.position.set(.01,.77,0);h.rotation.y=3.14;el(M(0x7a4a28,.8),-.2,.52,0,.15,.2,.16,TRE);
 for(let i=0;i<4;i++)for(const s of[-1,1]){const q=new T.Group();TRE.add(q);q.position.set(.95+i*.5,.22,s*.15);el(bw,0,.1,0,.16,.08,.07,q);el(bw,.17,.24,0,.075,.055,.05,q);link(cy(bw,q),V(.1,.12,0),V(.16,.24,0),.035);for(const [a,b] of[[-.1,-.2],[.1,.22]])link(cy(bw,q),V(a,.08,0),V(b,-.1,0),.017);for(const z of[-1,1])link(cy(g,q),V(.15,.28,z*.02),V(.1,.42,z*.08),.012);if(i==3&&s>0)el(bas(0xff3040),.25,.24,0,.03,.03,.03,q)}link(cy(g,TRE),V(.4,.25,0),V(2.5,.3,0),.008)}
const RAS=[...Array(46)].map((_,i)=>glow([0xffe08a,0xffffff,0xffb050][i%3],.2,S));
const GAI=new T.Group();S.add(GAI);{rb(met,1.05,.3,.24,.05,0,0,0,GAI);rb(M(0xd8283f,.4),1.0,.12,.2,.03,0,0,.035,GAI);for(let i=0;i<8;i++)rb(dk,.07,.075,.03,.008,-.39+i*.111,0,.13,GAI)}
const SIN=new T.Group();S.add(SIN);{const q=new T.Mesh(new T.TorusGeometry(.26,.045,10,36),M(0x8a4a28,.8));SIN.add(q);for(let i=0;i<8;i++){const a=i*.7854;el(M(0xffc531,.2,{metalness:.6}),Math.cos(a)*.28,Math.sin(a)*.28,.06,.085,.085,.085,SIN);rb(dk,.1,.014,.02,.005,Math.cos(a)*.28,Math.sin(a)*.28-.02,.14,SIN)}}
/* so a Terra tem arvore */
const So=mk('so');const eB=new T.Group();So.add(eB);const eM=pl(earT,eB,{emissive:0x0a1a30});{const l1=[],l2=[];for(let i=0;i<620;i++){const a=i*2.39996,b=Math.acos(1-2*(i+.5)/620),x=Math.sin(b)*Math.cos(a),y=Math.cos(b),z=Math.sin(b)*Math.sin(a);if(earN(x,y,z)<.5||Math.abs(y)>.86)continue;const e=new T.Euler().setFromQuaternion(new T.Quaternion().setFromUnitVectors(UP,V(x,y,z)));l1.push([x*1.045,y*1.045,z*1.045,.042,.09+.03*h2(i,4),.042,e.x,e.y,e.z,i%2?0x1f9a48:0x3ac060])}inst(new T.ConeGeometry(1,1,8),M(0xffffff,.7),l1,eB)}
const mcT=ptex((x,y,z)=>{const v=.6+.6*(fb(x*3+2,y*3,z*3)-.4);return[200*v,186*v,182*v]}),mrT=ptex((x,y,z)=>{const v=fb(x*3,y*3+4,z*3);return Math.abs(y)>.9?[240,240,245]:lm([190,84,44],[120,48,30],(v-.35)*3)}),veT=ptex((x,y,z)=>lm([240,200,120],[206,130,60],fb(x*2,y*6,z*2)));
const MU=[[veT,-.9,3.4,-.4,.3,'VÊNUS'],[mrT,.9,3.4,-.4,.25,'MARTE'],[jT,-.98,1.42,-.2,.4,'JÚPITER'],[nT,1.0,1.4,-.2,.32,'NETUNO']].map(([m,x,y,z,r,n])=>{const q=pl(m,So);q.position.set(x,y,z);q.scale.setScalar(r);return[q,x,y,z,r,n]});
/* sala de Natal */
const Ca=mk('casa');{const wl=canv(512,512,g=>{g.fillStyle='#2f4f8a';g.fillRect(0,0,512,512);for(let i=0;i<8;i+=2){g.fillStyle='#365998';g.fillRect(i*64,0,64,512)}});wl.repeat.set(3,1);const w=new T.Mesh(new T.PlaneGeometry(14,7),new T.MeshStandardMaterial({map:wl,roughness:.9}));w.position.set(0,3,-1.9);w.receiveShadow=true;Ca.add(w);const f=new T.Mesh(new T.PlaneGeometry(14,10),M(0xa8683a,.8));f.rotation.x=-Math.PI/2;f.position.z=2.6;f.receiveShadow=true;Ca.add(f);rb(whi,14,.22,.1,.03,0,.11,-1.84,Ca);const tp=cy(M(0xb8283f,.95),Ca);tp.scale.set(1.9,.02,1.2);tp.position.set(0,.01,.3);const tq=cy(M(0xffe8c8,.95),Ca);tq.scale.set(1.6,.022,.98);tq.position.set(0,.012,.3);
 const wn=new T.Mesh(new T.PlaneGeometry(1.15,1.3),bas(0x0c1250));wn.position.set(-.72,2.75,-1.87);Ca.add(wn);for(let i=0;i<16;i++)el(bas(0xffffff),-.72+(h2(i,1)-.5)*1.05,2.75+(h2(i,2)-.5)*1.2,-1.85,.013,.013,.004,Ca);for(const [x,y,a,b] of[[-1.3,2.75,.09,1.45],[-.14,2.75,.09,1.45],[-.72,3.42,1.25,.09],[-.72,2.08,1.35,.12],[-.72,2.75,.05,1.35]])rb(whi,a,b,.1,.02,x,y,-1.82,Ca)}
const PSC=[...Array(24)].map((_,i)=>{const u=i/23,x=-2.0+u*4,y=4.35-.42*Math.abs(Math.sin(u*Math.PI*3));const q=el(bas(RED[i%5]),x,y,-1.7,.05,.065,.05,Ca);q.castShadow=false;const g=glow(RED[i%5],.45,Ca,x,y,-1.65,.7);return[q,g]});
const FOG=new T.PointLight(0xffb060,0,7);S.add(FOG);
/* paletas */
const CF={ven:[0xf09a30,0xffcf6a,0,0,0xffe0a0,3.0,-3,6,4.5,0xffd890,0xc05a20,1.2,.3],
mar:[0x8a7aa8,0xf0b088,0,0,0xffe8d0,3.0,-3.4,6,5,0xffe0d0,0xb0603a,.9,.28],
jup:[0x7a4a6a,0xf2b888,.3,.2,0xffecd0,3.2,3.2,6,5,0xffe4c8,0xb06a40,1.05,.3],
enc:[0x03061c,0x1c2c62,2.0,.7,0xfff4e4,2.5,-3.6,4.6,5,0xb8d0ff,0x7088c0,.75,.2],
net:[0x041038,0x1f5ac8,1.4,.4,0xe4f2ff,3.0,3.2,5.5,5,0xc0dcff,0x2a50b8,1.0,.3],
orb:[0x02030f,0x081030,2.0,.6,0xfff4e4,3.2,-3.5,4,5,0xa8c4ff,0x2a50a0,.8,.25],
so:[0x07062a,0x241a5c,1.9,1.0,0xfff0d8,3.2,-3,4,6,0xb0b8ff,0x403070,.8,.25],
casa:[0x2f4f8a,0x2f4f8a,0,0,0xffe4c0,2.5,-2.6,6,6,0xffe8d0,0x805040,.9,.28]};
const SH=[
{s:'ven',k:'arv',c:[.1,1.75,7.7,.06,1.62,0],d:[.2,1.7,7.1,.08,1.6,0],p:'panic',x:'shock',nN:1},
{s:'ven',k:'arv2',c:[-.8,2.1,9.2,.05,1.72,0],d:[-.3,2.0,8.5,.08,1.7,0],p:'cabeca',x:'worry',N:[-.98,2.95,.2,.85],look:[.6,.1]},
{s:'ven',k:'peru',c:[.3,2.1,5.9,0,1.55,0],d:[.1,2.0,5.2,0,1.52,0],p:'band',x:'shock',nN:1},
{s:'ven',k:'topo',c:[.2,2.4,9.6,1.25,2.5,-2],d:[.1,2.5,8.6,1.4,2.75,-2],p:'point',x:'happy',N:[.28,3.45,.1,.75],look:[.6,.7]},
{s:'ven',k:'vou',c:[.3,1.8,6.0,0,1.65,0],d:[.1,1.75,5.5,0,1.65,0],p:'shrug',x:'angry',nN:1},
{s:'mar',k:'bon',c:[-.5,1.8,8.0,.1,1.5,0],d:[-.1,1.75,7.2,.08,1.5,0],p:'carinho',x:'happy',nN:1},
{s:'mar',k:'cubo',c:[.4,2.0,8.2,0,1.85,0],d:[.1,1.95,7.4,0,1.85,0],N:[-.85,3.1,.2,.85],nZ:1},
{s:'jup',k:'chao',c:[.4,2.3,8.6,0,1.45,0],d:[.1,2.1,7.8,0,1.35,0],p:'band',x:'happy',nN:1},
{s:'jup',k:'cai',c:[0,3.6,6.4,0,1.3,-1],d:[0,4.4,6.6,0,.6,-1],N:[.72,2.75,.5,.7],nZ:1},
{s:'jup',k:'gorro',c:[-.3,1.9,5.9,0,1.75,0],d:[-.1,1.85,5.2,0,1.72,0],p:'cabeca',x:'worry',nN:1},
{s:'jup',k:'pesa',c:[.5,2.1,8.8,0,1.55,0],d:[.1,2.0,8.0,0,1.55,0],p:'cheeks',x:'flat',N:[-.92,2.8,.2,.85],look:[-.4,.4]},
{s:'jup',k:'chega',c:[-.2,1.7,6.8,0,1.7,0],d:[0,1.7,6.2,0,1.7,0],p:'viva',x:'angry',nN:1,look:[0,.5]},
{s:'enc',k:'enc',c:[-.6,2.0,10.4,.1,2.35,0],d:[-.1,2.0,9.5,.1,2.3,0],p:'viva',x:'happy',N:[.92,2.55,.2,.85],look:[-.3,.7]},
{s:'enc',k:'afunda',c:[.3,1.9,7.2,0,1.45,0],d:[.1,1.6,6.2,0,.62,0],p:'viva',x:'happy',nN:1},
{s:'enc',k:'cem',c:[-.4,1.7,7.6,0,.95,0],d:[-.1,1.6,6.9,0,.75,0],p:'viva',x:'shock',N:[.62,2.0,.3,.9],look:[.5,.6]},
{s:'net',k:'perdi',c:[.3,2.1,6.6,0,1.7,0],d:[.1,2.0,5.9,0,1.7,0],p:'shrug',x:'worry',nN:1},
{s:'net',k:'placa',c:[-.5,1.9,9.6,0,1.75,0],d:[-.1,1.8,8.9,0,1.75,0],p:'cheeks',x:'shock',N:[-1.0,3.05,.2,.85],look:[.6,.1]},
{s:'orb',k:'gem',c:[0,2.0,9.4,0,1.9,0],d:[0,1.9,8.6,0,1.9,0],N:[-.8,1.0,1.2,.72],nZ:1},
{s:'orb',k:'noel',c:[.1,1.85,5.0,0,1.78,0],d:[0,1.82,4.6,0,1.78,0],p:'cheeks',x:'shock',nN:1},
{s:'orb',k:'gaita',c:[.2,2.0,8.4,0,1.9,0],d:[0,1.9,7.8,0,1.9,0],N:[.95,3.2,.3,.72],nZ:1},
{s:'so',k:'so',c:[0,2.3,9.6,0,1.85,0],d:[0,2.1,8.6,0,1.85,0],N:[.0,3.35,.6,.55],nZ:1},
{s:'casa',k:'casa',c:[.3,1.95,8.6,.1,1.85,0],d:[.05,1.85,7.4,.05,1.75,0],p:'viva',x:'happy',N:[-1.0,2.75,.2,.72]}];
const st=L.map((l,i)=>i?l.t-.12:0);st.push(D.frames/D.fps);
const nota=(x,y,s,c,r=0)=>{o.save();o.translate(x,y);o.rotate(r);o.scale(s,s);o.fillStyle=c;o.strokeStyle='#0a0722';o.lineWidth=12;o.lineJoin='round';o.beginPath();o.ellipse(0,0,20,15,-.4,0,7);o.rect(13,-78,8,78);o.moveTo(21,-78);o.quadraticCurveTo(52,-58,40,-26);o.quadraticCurveTo(42,-48,21,-50);o.closePath();o.stroke();o.fill();o.restore()};
/* FRAME */
window.draw=(f,cover)=>{const t=f/D.fps;let i=0;while(i<SH.length-1&&t>=st[i+1])i++;const s=SH[i],a=t-st[i],du=st[i+1]-st[i],u=cl(a/du),k=s.k,sc=s.s,env=(D.env[f]||0)*.6+(D.env[f+1]||0)*.4,e=u*(1.6-.6*u),is=(...l)=>l.includes(k);
 for(const n in sets)sets[n].visible=n==sc;const talkZ=L[i].w=='z'&&t>=L[i].t-.03&&t<L[i].t+L[i].d,talkN=L[i].w=='n'&&t>=L[i].t-.03&&t<L[i].t+L[i].d;
 const cp=s.c.map((v,j)=>mix(v,s.d[j],e)),po=V(cp[0],cp[1],cp[2]),lo=V(cp[3],cp[4],cp[5]);if(cover){po.y+=.42;lo.y+=.42}po.sub(lo).multiplyScalar(1.12).add(lo);po.lerp(lo,.12*Math.exp(-a*7)*(i?1:0));
 let sk={arv:.012,peru:.014,noel:.012,chao:a>1.9?.02:0}[k]||0;if(k=='pesa')for(const q of[.5,1.2,1.9])if(a>q)sk+=.05*Math.exp(-(a-q)*9);po.x+=Math.sin(t*61)*sk+Math.sin(t*.9)*.03;po.y+=Math.cos(t*53)*sk+Math.sin(t*.7)*.02;cam.position.copy(po);cam.up.set(sc=='net'||is('noel','gaita')?Math.sin(t*.7)*.05:0,1,0);cam.lookAt(lo);cam.updateMatrixWorld();sky.position.copy(cam.position);
 const c=CF[sc];U.a.value.set(c[0]);U.b.value.set(c[1]);U.s.value=c[2];U.n.value=c[3];U.t.value=t;U.be.value=0;key.color.set(c[4]);key.intensity=c[5];key.position.set(c[6],c[7],c[8]);key.target.position.set(0,1,0);hemi.color.set(c[9]);hemi.groundColor.set(c[10]);hemi.intensity=c[11];S.environmentIntensity=c[12];S.fog=sc=='ven'?new T.Fog(0xffc060,9,46):sc=='mar'?new T.Fog(0xeeb08c,14,58):sc=='enc'?new T.Fog(0x2c3c74,16,60):null;rim.color.set(sc=='net'||sc=='orb'?0x9fd0ff:0x88a0ff);rim.intensity=2;lamp.intensity=.25;nl.distance=3;
 /* nuvens */
 if(sc=='jup'){const up=k=='cai'?a*2.6:0;puffs.forEach(g=>{const q=g.userData;g.position.set(((q.x+t*q.v+10)%20+20)%20-10,k=='cai'?((q.y+up*1.2+6)%9+9)%9-6.5:q.y+Math.sin(t*.8+q.x)*.08,k=='cai'?q.z-3:q.z)})}if(sc=='net')npf.forEach(g=>{const q=g.userData;g.position.set(((q.x+t*q.v+10)%20+20)%20-10,q.y,q.z)});JB.rotation.set(.25,t*.03,.1);NB.rotation.set(.2,2+t*.04,.15);sB.rotation.y=t*.08;
 if(sc=='enc')GE.forEach(G=>G.forEach(q=>{const w=q.userData,v=(w.i/16+t*.16)%1;q.position.set(w.x+(h2(w.i,w.k)-.5)*2.6*v*w.s,.1+v*7*w.s,w.z);q.scale.setScalar((.7+3.2*v)*w.s);q.material.opacity=.75*(1-v)*ss(0,.1,v)}));
 Ve.userData.neve||(Ve.userData.neve=[...Array(26)].map((_,j)=>{const an=j*2.4,r=.2+1.7*Math.sqrt(j/26);return el(M(0xeef2ff,.35,{fog:false,emissive:0x9aa4c8,emissiveIntensity:.45}),5.5+Math.cos(an)*r*1.05,7.75-r*.95+.35,-20+Math.sin(an)*r+1.0,.55,.3,.5,Ve)}));
 /* ze */
 Z.visible=!!s.p;N.visible=!s.nN&&!cover;if(N.visible){N.position.set(...s.N.slice(0,3));N.scale.setScalar(s.N[3])}
 Z.position.set(0,.02,0);Z.rotation.set(0,0,0);Z.scale.setScalar(1);const FL=['jup','net','orb'].includes(sc);
 if(FL){Z.position.y=.1+Math.sin(t*1.3)*.06;Z.rotation.set(Math.sin(t*.9)*.05,Math.sin(t*.6)*.1,Math.sin(t*.8)*.05)}
 if(is('arv','arv2'))Z.position.x=-.46;if(k=='topo')Z.position.set(.42,.02,0);if(k=='bon')Z.position.set(-.52,.02,0);
 if(k=='chao'){Z.position.x=0;if(a>1.95)Z.rotation.z+=Math.sin(t*11)*.06}
 let peso=1;if(k=='gorro')peso=mix(1,.55,ss(.2,1.2,a)+.06*Math.sin(t*14)*Math.exp(-a));if(is('pesa','chega'))peso=.55;if(k=='pesa'){let q=0;for(const w of[.5,1.2,1.9])if(a>w)q+=1;Z.scale.set(1+.05*q,1-.065*q,1+.05*q);Z.position.y-=.05*q}
 if(k=='chega')Z.scale.set(1.08,.9,1.08);
 const fun=k=='afunda'?1.5*ss(.72,1.25,a):k=='cem'?1.5+.05*Math.sin(t*3):0;if(sc=='enc')Z.position.y=.02-fun+(k=='enc'?Math.abs(Math.sin(a*6))*.22:k=='afunda'&&a<.6?Math.abs(Math.sin(a*6))*.2:0);if(k=='enc')Z.position.x=-.35;if(k=='cem')Z.position.x=-.35;
 if(k=='placa')Z.position.x=-.58;if(k=='noel')Z.position.y-=.42;if(sc=='casa')Z.position.set(-.38,.02+(a<1.5?Math.abs(Math.sin(a*7))*.12:0),.25);
 GO.visible=!(k=='cem')||true;GO.scale.set(1+.16*(1-peso),peso,1+.16*(1-peso));GO.position.y=.34-.1*(1-peso);GO.rotation.z=-.08+Math.sin(t*2.3)*.03;GN.visible=true;
 /* arvores, pingos, peru */
 TV.visible=is('arv','arv2','topo');let mk_=k=='arv'?mix(.85,1.2,u):k=='arv2'?mix(1.2,1.5,u):1.5;if(TV.visible){TV.position.set(k=='topo'?-.7:.42,.02,k=='topo'?-1.2:.05);TV.scale.setScalar(k=='topo'?.7:1);TV.userData.mole(mk_,t)}
 const pg_=is('arv','arv2');PIN.forEach((q,j)=>{q.visible=pg_;if(!pg_)return;const v=(h2(j,2)+t*(.7+.5*h2(j,3)))%1,x=.38+(h2(j,4)-.5)*.9+mk_*.42*h2(j,5),y0=.6+1.0*h2(j,5);q.position.set(x,Math.max(.03,y0-v*v*y0*1.1),.05+.5*h2(j,6));q.scale.set(.032,.05+.05*v,.032)});PO.forEach((q,j)=>{q.visible=pg_;const g=.55+.6*mk_*h2(j,7);q.position.set(.4+(h2(j,8)-.4)*1.0,.03,.25+(h2(j,9)-.4)*.6);q.scale.set(.24*g,.02,.17*g)});
 FM.forEach(q=>q.visible=false);PE.visible=k=='peru';if(PE.visible){PE.position.set(0,.9,.86);PE.rotation.set(.12,.25,Math.sin(t*3)*.02);const q=k=='peru'?ss(.0,.6,a):1;peM.color.set(0xc9782c).lerp(new T.Color(0x17110f),q);peM.roughness=mix(.35,.95,q);if(k=='vou'){PE.position.set(.9,.05,.5);PE.scale.setScalar(.8)}else PE.scale.setScalar(1);fumo(.62,1.3,.5,t,.42*Math.max(.3,q),.8)}else if(k=='arv'||k=='arv2')fumo(.75,1.5,.1,t,.28);
 /* presentes */
 GF.forEach((g,j)=>{g.visible=false;g.rotation.set(0,0,0);g.scale.setScalar(1)});
 if(k=='chao'){GF.forEach((g,j)=>{g.visible=true;const q=a-1.75-j*.06,y0=[.82,.82,1.16,1.24][j]+Z.position.y-.1;const b=[-.2,.2,-.18,.2][j];g.scale.setScalar(.8);g.position.set(b,y0,.95);g.position.y-=q>0?4.2*q*q:0;g.position.x+=q>0?(j-1.5)*.3*q:0;g.rotation.set(q>0?q*3*(j%2?1:-1):0,j*.5,q>0?q*2:Math.sin(t*5+j)*.02)})}
 if(k=='cai'){GF.forEach((g,j)=>{g.visible=true;const am=ss(du*.5,du*.8,a);g.position.set([-.5,.45,-.35,.4][j]+Math.sin(t*2+j)*.1,[1.9,1.5,.75,.35][j]-.5*a*.4,-.6-j*.35);g.rotation.set(t*1.6+j,t*1.2+j*2,t+j);const w=1-.4*am;g.scale.set(1+.5*am,1-.55*am,1+.3*am).multiplyScalar(w*1.35)})}
 if(sc=='casa'){[[.28,.62],[1.2,.7],[.72,1.05],[1.5,.2]].forEach(([x,z],j)=>{GF[j].visible=true;GF[j].position.set(x,.03,z);GF[j].rotation.y=j*.6;GF[j].scale.setScalar(.85)})}
 /* Marte */
 BO.visible=k=='bon';if(BO.visible){BO.position.set(.62,.02,.1);BO.rotation.set(0,-.22,Math.sin(t*2)*.012)}NEV.visible=PO_.visible=false;if(sc=='mar')cai(NEV,240,t,.55,k=='cubo'?.04:.055,1.1);if(sc=='enc')cai(PO_,420,t,.28,.014,.8);
 FLO_.visible=FIO.visible=k=='cubo';if(k=='cubo'){FLO_.position.set(-.1,1.62,.6);FLO_.scale.setScalar(1.15*pop(a-.15)||.001);FLO_.rotation.set(.5+t*.5,t*.8,0);FIO.position.set(.85,1.7,-.2);FIO.rotation.z=.12;FIO.visible=a>1.5;FIO.scale.set(pop(a-1.5)||.001,1,pop(a-1.5)||.001)}
 MON.forEach((q,j)=>{q.visible=fun>.3;const an=j*.698,r=.72+.1*Math.sin(j*3);q.position.set(Z.position.x+Math.cos(an)*r,.03,Math.sin(an)*r*.8);q.scale.set(.3,.13+.07*h2(j,3),.27).multiplyScalar(ss(.3,1.4,fun))});
 /* Netuno */
 PAN.visible=sc=='casa';if(sc=='casa'){PAN.position.copy(V(-1.12,.03,.75));PAN.scale.setScalar(1.05)}
 PE.visible=PE.visible||k=='perdi';if(k=='perdi'){const q=1-Math.exp(-a*1.1);PE.position.set(.3+1.0*q,1.0+2.0*q,.9-2.6*q);PE.rotation.set(t*.9,t*1.2,t);PE.scale.setScalar(1);peM.color.set(0x17110f)}
 PLC.visible=k=='placa';if(PLC.visible){PLC.position.set(.74,2.25+Math.sin(t*1.1)*.05,.35);PLC.rotation.set(0,-.12,.03*Math.sin(t*1.4));PLC.scale.setScalar(.86*pop(a-.25)||.001)}
 /* 1965 */
 if(sc=='orb')ear.rotation.set(1.25,.3,t*.04);CAP.visible=is('gem','gaita');if(CAP.visible){const g=k=='gem';CAP.position.set(g?.32:-.5,g?1.25+Math.sin(t)*.04:2.2,g?.3:-1.6);CAP.scale.setScalar(g?.95:.9);CAP.rotation.set(.12,.2,-.9+Math.sin(t*.8)*.04)}
 TRE.visible=is('gem','noel');RAS.forEach(q=>q.visible=TRE.visible);if(TRE.visible){const w=k=='gem'?ss(.15,1,u):0,O=v=>k=='gem'?V(mix(-3.6,.05,v),2.9+.45*Math.sin(v*2.6),-1.6):V(-2.4+v*2.4,3.55+.1*Math.sin(v*4),-3.2),v=k=='gem'?w:.35+a*.4,p=O(v),q=O(v+.03);TRE.position.copy(p);TRE.scale.setScalar(k=='gem'?.6:.62);TRE.rotation.set(0,.15,Math.atan2(q.y-p.y,q.x-p.x)+Math.sin(t*5)*.03);RAS.forEach((r,j)=>{const b=O(v-.012*j-.05);r.position.set(b.x-.1+(h2(j,2)-.5)*.12,b.y+(h2(j,1)-.5)*.26-j*.004,b.z);r.scale.setScalar(.26*(1-j/50)*(.6+.4*Math.sin(t*17+j*3)));r.material.opacity=1-j/46})}
 GAI.visible=SIN.visible=k=='gaita';if(k=='gaita'){GAI.position.set(-.18,1.75+Math.sin(t*2)*.05,.8);GAI.rotation.set(.2,.35*Math.sin(t*1.3),.18+Math.sin(t*6)*.05);GAI.scale.setScalar(1.05*pop(a-.35)||.001);SIN.position.set(.42,1.12+Math.sin(t*2.4)*.05,.9);SIN.rotation.set(0,-.2,Math.sin(t*19)*.14);SIN.scale.setScalar(.95*pop(a-1.0)||.001)}
 if(sc=='so'){eB.position.set(0,2.2,0);eB.scale.setScalar(.86);eB.rotation.set(.25,-.6+t*.35,.12);MU.forEach(([q])=>q.rotation.y=t*.3)}
 TC.visible=sc=='casa';FOG.intensity=0;if(TC.visible){TC.position.set(.78,.02,-.55);TC.userData.mole(0,t);PSC.forEach(([q,g],j)=>{const w=Math.sin(t*4+j*2.1)>-.2?1:.25;g.material.opacity=.7*w});FOG.intensity=5;FOG.position.set(.7,2.0,1.2)}
 /* patinho: em cima da pedra, ao lado do boneco de neve */
 duck.visible=PDR.visible=k=='bon';if(duck.visible){duck.position.set(1.62,.86,-2.3);duck.rotation.set(0,3.6,0);duck.scale.setScalar(1.05)}
 if(Z.visible){let x=E_[s.x||'flat'],p=P[s.p||'idle'];if(k=='bon'&&u>.4)x=E_.worry;if(k=='vou'&&u>.55)p=P.point;if(k=='chao'){if(a>1.95){x=E_.shock;p=P.panic}}if(k=='topo'){p=P.cima||P.point}if(k=='afunda'&&a>.75){x=E_.shock}if(k=='perdi'&&u<.4)p=P.panic;if(sc=='casa'){if(a>1.5)p=P.hips;if(a>1.7&&a<3.7)p=P.point;if(a>3.9){p=P.you;if(a>5.2)p=P.shrug}}
  const en=ss(0,.16,a);p=p.map((q,j)=>Array.isArray(q)?q.map((v,m)=>mix(P.idle[j][m],v,i==0?1:.35+.65*en)):q);if(is('arv','chega','cem','afunda','perdi')){const w=Math.sin(t*12)*.08;p=p.map((q,j)=>j==1?[q[0],q[1]+w,q[2]]:j==3?[q[0],q[1]-w,q[2]]:q)}
  arms(p,t,is('arv','peru'));AR.forEach(A=>{A.sh.position.x=A.s*.34});
  const b_=Math.sin(t*2.4)*.012;body.scale.set(1-b_*.5,1+b_,1);HD.position.y=1.72+b_*1.5+(talkZ?env*.03:0)-.05*(1-peso);
  let lk=s.look||[0,0];if(k=='arv')lk=[.7,.1+Math.sin(t*4)*.1];if(k=='peru')lk=[0,-.8];if(k=='vou')lk=u>.55?[.6,.6]:[0,.1];if(k=='bon')lk=[.7,-.1];if(k=='chao')lk=a<1.4?[0,-.2]:[Math.sin(t*5)*.4,-.9];if(k=='gorro')lk=[0,.8];if(k=='afunda')lk=a<.7?[0,.3]:[Math.sin(t*6)*.5,.6];if(k=='perdi')lk=u<.5?[.6,.7]:[0,.1];if(k=='noel')lk=[-.3,.8];if(sc=='casa')lk=a<1.5?[.5,.3]:a>5?[.4,.5]:[0,0];
  HD.rotation.set(-lk[1]*.2+(talkZ?Math.sin(t*6)*.025:0),lk[0]*.4+Math.sin(t*1.1)*.03,Math.sin(t*1.7)*.03+(is('gorro','pesa')?Math.sin(t*3)*.08:0));
  LG.forEach(l=>{const w=FL?Math.sin(t*2.6+l.s*1.5)*.12:0;link(l.a,V(l.s*.18,.55,0),V(l.s*.21,.16,.02+w),.145);l.b.position.set(l.s*.21,.09,.07+w);l.b.rotation.x=FL?w*1.2+.25:0});
  const bl=(t*.37+.13)%1<.045||(t*.61+.4)%1<.03?.1:1;eyes.forEach(([g,q])=>{g.scale.y=x.e*bl;g.scale.x=mix(1,x.e,.5);q.position.set(lk[0]*.045,lk[1]*.045,0)});brows.forEach((q,j)=>{const m=j?1:-1;q.position.y=.215+x.b+(talkZ?env*.012:0);q.rotation.z=Math.PI/2+m*x.r});
  mouth(x.w*(talkZ?1-env*.18:1),x.s,talkZ?.012+env*.12:x==E_.shock?.07:x==E_.happy?.05:0);cheek.forEach(q=>q.visible=false);scf.visible=is('bon','enc','afunda','cem')}
 if(N.visible){nl.intensity=.4;N.position.y+=Math.sin(t*2.3)*.045;N.lookAt(cam.position.x*.6,cam.position.y,cam.position.z);N.rotation.z+=Math.sin(t*1.9)*.07;nb.forEach((q,j)=>{const v=talkN?.02+env*.075*(.5+.5*Math.sin(t*31+j*1.7)):.012;q.scale.set(.02,v,.012)});const q=(t*.43)%1<.04?.15:1;ne.forEach(m=>m.scale.y=.045*q)}else nl.intensity=0;nl.position.set(0,0,.5);
 R.render(S,cam);o.drawImage(R.domElement,0,0,W,H);
 const vg=o.createRadialGradient(W/2,H*.45,H*.3,W/2,H*.5,H*.72);vg.addColorStop(0,'rgba(5,3,25,0)');vg.addColorStop(1,'rgba(5,3,25,.34)');o.fillStyle=vg;o.fillRect(0,0,W,H);
 if(cover){txt(cover[0],W/2,300,`900 ${cover[2]||140}px Poppins`,'#fff',30);txt(cover[1],W/2,465,`900 ${cover[3]||150}px Poppins`,'#ffd23d',32);return}
 if(t<3.5)qbox(t,t<.3?mix(.92,1,ss(0,.3,t)):1-ss(3.3,3.5,t)*.999);
 const cnt=(x0,x1,d0=.2,d1=.9)=>Math.round(mix(x0,x1,ss(d0,d1,a)));
 if(i==1)pill('VÊNUS: '+cnt(20,464,1.1,2.4)+' °C',270,pop(t-3.55),'#d8301a',78);
 if(i==3){pill('NEVE DE METAL?',270,pop(a-.9),'#5a6a8a',74);lab('geada metálica',5.5,5.9,-17,pop(a-1.5),'#fff',0)}
 if(i==5)pill('MARTE',270,pop(a-.1),'#c8481f',84);
 if(i==6){pill('GELO SECO: -123 °C',270,pop(a-.1),'#2458d0',72);big('1 floco',1290,pop(a-.5)*(a<1.5?1:0),'#5cf2ff',84);big('1 fio de cabelo',1290,pop(a-1.6),'#ffd23d',76)}
 if(i==7)pill('JÚPITER',270,pop(a-.1),'#b8683a',84);if(i==8)pill('SEM CHÃO!',270,pop(a-.15),'#b8683a',84);
 if(i==10)pill('QUASE 2,5x O PESO',270,pop(a-.3),'#b8683a',72);
 if(i==12)pill('ENCÉLADO, LUA DE SATURNO',270,pop(a-.3),'#2458d0',50);
 if(i==14)big(cnt(0,100,.6,2.4)+' m de neve',330,pop(a-.4),'#fff',104);
 if(i==16)pill('NETUNO: 1 ANO = 165 ANOS',270,pop(a-.3),'#2458d0',52);
 if(i==17){pill('ACONTECEU EM 1965',270,pop(a-.3),'#ff3d5a',66);lab('Gemini 6',.62,2.15,.3,pop(a-.7),'#ffd23d',70)}
 if(i==19){pill('16/12/1965',270,pop(a-.1),'#ff3d5a',78);if(a>.8)for(let j=0;j<7;j++){const v=(a*.42+j/7)%1;nota(W*(.28+.5*h2(j,1))+Math.sin(v*7+j)*40,1130-v*760,(.8+.5*h2(j,2))*Math.sin(v*3.14),'#'+RED[j%5].toString(16),Math.sin(t*4+j)*.25)}}
 if(i==20){MU.forEach(([q,x,y,z,r,n],j)=>lab(n+': 0',x,y-r,z,pop(a-.4-j*.22),'#fff',62));if(a>2.9)pill('TERRA: ~3 TRILHÕES DE ÁRVORES',215,pop(a-3.0),'#1f9a48',46)}
 if(i==21){if(a>1.45&&a<4.0)pill('SEGUE O ZÉ',270,pop(a-1.5)*(1+.03*Math.sin(t*7)),'#ff3d5a',78);if(a>=4.0)pill('CONTA NOS COMENTÁRIOS',270,pop(a-4.0),'#ff3d5a',54)}
 captions(i,t)};
window.shots=st;draw(0);window.ready=true;
