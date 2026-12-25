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
function qbox(a,k){o.save();o.translate(W/2,205);o.scale(k,k);o.shadowColor='rgba(5,3,25,.45)';o.shadowBlur=26;o.shadowOffsetY=8;o.fillStyle='#fff';o.beginPath();o.roundRect(-405,-84,810,206,42);o.fill();o.shadowColor='transparent';o.fillStyle='#ff3d5a';o.beginPath();o.roundRect(-215,-122,430,72,36);o.fill();o.textAlign='center';o.fillStyle='#fff';o.font='800 38px Poppins';o.fillText('PERGUNTA DO DIA',0,-72);o.fillStyle='#1c1440';o.font='900 50px Poppins';o.fillText('E se você entregasse TODOS',0,22,750);o.fillText('os presentes em 1 noite?',0,88,750);o.restore()}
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
/* pecas do v17 */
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
const TC=arv(S,5,2.5);
const FM=[...Array(26)].map((_,i)=>{const q=new T.Sprite(new T.SpriteMaterial({map:glowT,color:0x2a2024,transparent:true,depthWrite:false,opacity:.5}));S.add(q);return q});
const fumo=(x,y,z,t,o_=.6,w=1)=>FM.forEach((q,i)=>{const v=(i/26+t*.45)%1;q.visible=true;q.position.set(x+Math.sin(i*2.4+t*1.5)*.22*v*w+(h2(i,3)-.5)*.35*w,y+v*1.35,z+.05*Math.cos(i));q.scale.setScalar(.25+.75*v);q.material.opacity=o_*Math.sin(v*3.14)});
/* presentes */
function pres(p,w,h,d,c1,c2){const g=new T.Group();p.add(g);rb(M(c1,.45),w,h,d,.03,0,h/2,0,g);const m=M(c2,.35);rb(m,w*.18,h*1.02,d*1.03,.01,0,h/2,0,g);rb(m,w*1.03,h*1.02,d*.18,.01,0,h/2,0,g);for(const s of[-1,1]){const q=new T.Mesh(new T.TorusGeometry(w*.17,w*.05,8,20),m);q.position.set(s*w*.17,h+w*.1,0);q.rotation.z=s*.5;q.castShadow=true;g.add(q)}el(m,0,h+w*.06,0,w*.08,w*.08,w*.08,g);return g}
const GF=[[.5,.4,.4,0xff3d5a,0xffffff],[.38,.5,.38,0x2f9ae8,0xffd23d],[.44,.32,.4,0x2fb85a,0xff3d5a],[.34,.34,.34,0xffc531,0x8a4ae0]].map(a=>pres(S,...a));
const NEV=new T.InstancedMesh(BG,M(0xffffff,.4,{emissive:0xaaccff,emissiveIntensity:.35}),240),PO_=new T.InstancedMesh(SG,bas(0xffffff),420);for(const q of[NEV,PO_]){q.frustumCulled=false;S.add(q)}
const cai=(m,n,t,v,s,w)=>{m.visible=true;for(let i=0;i<n;i++){const z=2.6-h2(i,4)*9;d3.position.set((h2(i,1)-.5)*8+Math.sin(t*w+i)*.12,5.4-((h2(i,2)*5.6+t*v*(.7+.6*h2(i,3)))%5.6),z);d3.scale.setScalar(s*(.6+.8*h2(i,5)));d3.rotation.set(t*(1+h2(i,6))+i,t*.8+i,i);d3.updateMatrix();m.setMatrixAt(i,d3.matrix)}m.instanceMatrix.needsUpdate=true};
/* 1965: capsula, treno e instrumentos */
const Or=mk('orb');const ear=pl(earT,Or,{emissive:0x061430});ear.scale.setScalar(9);ear.position.set(0,-10.2,-9);{const at=new T.Mesh(SG,new T.ShaderMaterial({transparent:true,side:1,depthWrite:false,blending:T.AdditiveBlending,vertexShader:'varying vec3 n,v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}',fragmentShader:'varying vec3 n,v;void main(){float f=pow(clamp(dot(-n,v)*2.2,0.,1.),2.);gl_FragColor=vec4(vec3(.25,.6,1.)*f*.9,f);}'}));at.scale.setScalar(9.45);at.position.copy(ear.position);Or.add(at)}
const CAP=new T.Group();S.add(CAP);{const k=M(0x2a2c36,.5,{metalness:.3}),w=M(0xeef0f6,.45);const a=new T.Mesh(new T.CylinderGeometry(.22,.56,.95,32),k);a.position.y=.5;a.castShadow=true;CAP.add(a);const b=new T.Mesh(new T.CylinderGeometry(.56,.72,.6,32),w);b.position.y=-.28;CAP.add(b);const c=new T.Mesh(new T.CylinderGeometry(.2,.22,.3,24),k);c.position.y=1.12;CAP.add(c);for(let i=0;i<10;i++){const q=rb(M(0x181a22,.5),.02,.8,.02,.005,0,0,0,CAP);const n=i*.6283;q.position.set(Math.sin(n)*.4,.5,Math.cos(n)*.4);q.rotation.set(-.35*Math.cos(n),0,.35*Math.sin(n))}for(const s of[-1,1]){const q=new T.Mesh(new T.CircleGeometry(.1,24),bas(0xffe6a0));q.position.set(s*.16,.55,.4);q.rotation.x=-.34;CAP.add(q);const r=new T.Mesh(new T.TorusGeometry(.1,.02,8,24),w);r.position.copy(q.position);r.rotation.x=-.34;CAP.add(r)}}
const TRE=new T.Group();S.add(TRE);{const r=M(0xe0203a,.4,{emissive:0x601018,emissiveIntensity:.8}),g=M(0xffd23d,.3,{emissive:0x7a5a00,emissiveIntensity:.6}),bw=M(0x9a6236,.7,{emissive:0x3a2010,emissiveIntensity:.8});rb(r,.7,.26,.4,.08,0,.2,0,TRE);rb(r,.14,.42,.4,.06,-.32,.36,0,TRE);for(const s of[-1,1]){link(cy(g,TRE),V(-.42,0,s*.18),V(.46,0,s*.18),.022);link(cy(g,TRE),V(.46,0,s*.18),V(.56,.16,s*.18),.022)}el(r,.0,.45,0,.17,.2,.16,TRE);el(skin,.02,.7,0,.1,.1,.1,TRE);el(whi,.07,.64,0,.09,.09,.09,TRE);const h=gorro(TRE,.2);h.position.set(.01,.77,0);h.rotation.y=3.14;el(M(0x7a4a28,.8),-.2,.52,0,.15,.2,.16,TRE);
 for(let i=0;i<4;i++)for(const s of[-1,1]){const q=new T.Group();TRE.add(q);q.position.set(.95+i*.5,.22,s*.15);el(bw,0,.1,0,.16,.08,.07,q);el(bw,.17,.24,0,.075,.055,.05,q);link(cy(bw,q),V(.1,.12,0),V(.16,.24,0),.035);for(const [a,b] of[[-.1,-.2],[.1,.22]])link(cy(bw,q),V(a,.08,0),V(b,-.1,0),.017);for(const z of[-1,1])link(cy(g,q),V(.15,.28,z*.02),V(.1,.42,z*.08),.012);if(i==3&&s>0)el(bas(0xff3040),.25,.24,0,.03,.03,.03,q)}link(cy(g,TRE),V(.4,.25,0),V(2.5,.3,0),.008)}
const RAS=[...Array(46)].map((_,i)=>glow([0xffe08a,0xffffff,0xffb050][i%3],.2,S));
/* sala de Natal */
const Ca=mk('casa');{const wl=canv(512,512,g=>{g.fillStyle='#2f4f8a';g.fillRect(0,0,512,512);for(let i=0;i<8;i+=2){g.fillStyle='#365998';g.fillRect(i*64,0,64,512)}});wl.repeat.set(3,1);const w=new T.Mesh(new T.PlaneGeometry(14,7),new T.MeshStandardMaterial({map:wl,roughness:.9}));w.position.set(0,3,-1.9);w.receiveShadow=true;Ca.add(w);const f=new T.Mesh(new T.PlaneGeometry(14,10),M(0xa8683a,.8));f.rotation.x=-Math.PI/2;f.position.z=2.6;f.receiveShadow=true;Ca.add(f);rb(whi,14,.22,.1,.03,0,.11,-1.84,Ca);const tp=cy(M(0xb8283f,.95),Ca);tp.scale.set(1.9,.02,1.2);tp.position.set(0,.01,.3);const tq=cy(M(0xffe8c8,.95),Ca);tq.scale.set(1.6,.022,.98);tq.position.set(0,.012,.3);
 const wn=new T.Mesh(new T.PlaneGeometry(1.15,1.3),bas(0x0c1250));wn.position.set(-.72,2.75,-1.87);Ca.add(wn);for(let i=0;i<16;i++)el(bas(0xffffff),-.72+(h2(i,1)-.5)*1.05,2.75+(h2(i,2)-.5)*1.2,-1.85,.013,.013,.004,Ca);for(const [x,y,a,b] of[[-1.3,2.75,.09,1.45],[-.14,2.75,.09,1.45],[-.72,3.42,1.25,.09],[-.72,2.08,1.35,.12],[-.72,2.75,.05,1.35]])rb(whi,a,b,.1,.02,x,y,-1.82,Ca)}
const PSC=[...Array(24)].map((_,i)=>{const u=i/23,x=-2.0+u*4,y=4.35-.42*Math.abs(Math.sin(u*Math.PI*3));const q=el(bas(RED[i%5]),x,y,-1.7,.05,.065,.05,Ca);q.castShadow=false;const g=glow(RED[i%5],.45,Ca,x,y,-1.65,.7);return[q,g]});
const FOG=new T.PointLight(0xffb060,0,7);S.add(FOG);
const TZE=new T.Group();S.add(TZE);{const r=M(0xe0203a,.4,{emissive:0x601018,emissiveIntensity:.8}),g=M(0xffd23d,.3,{emissive:0x7a5a00,emissiveIntensity:.6}),bw=M(0x9a6236,.7,{emissive:0x3a2010,emissiveIntensity:.8});rb(r,.7,.26,.4,.08,0,.2,0,TZE);rb(r,.14,.42,.4,.06,-.32,.36,0,TZE);for(const s of[-1,1]){link(cy(g,TZE),V(-.42,0,s*.18),V(.46,0,s*.18),.022);link(cy(g,TZE),V(.46,0,s*.18),V(.56,.16,s*.18),.022)}el(suit,.0,.45,0,.17,.2,.16,TZE);el(wht,.02,.76,0,.19,.19,.19,TZE);el(M(0x20305a,.1),.09,.76,0,.14,.13,.15,TZE);const h=gorro(TZE,.28);h.position.set(-.01,.9,0);h.rotation.y=3.14;el(M(0x7a4a28,.8),-.2,.52,0,.15,.2,.16,TZE);}
/* V18: e se voce entregasse todos os presentes do Natal em uma noite */
Object.assign(P,{vol:[[-.62,.98,.32],[-.27,1.02,.68],[.62,.98,.32],[.27,1.02,.68],0,0],segura:[[-.58,.88,.32],[-.3,.98,.66],[.58,.88,.32],[.3,.98,.66],0,0],empurra:[[-.6,1.05,-.2],[-.45,1.15,-.5],[.6,1.05,-.2],[.45,1.15,-.5],0,0]});
const gold=M(0xffc531,.28,{metalness:.35,emissive:0x5a3a00,emissiveIntensity:.4}),vrm=M(0xd81f3a,.35),vrd=M(0x1d8a52,.8),neve=M(0xe8f1ff,.85);
/* fogo */
const flaT=(()=>{const c=document.createElement('canvas');c.width=128;c.height=192;const g=c.getContext('2d');for(let i=0;i<26;i++){const v=i/25,r=52*(1-v*.86);const y=138-v*18;g.globalAlpha=.075;g.fillStyle='#fff';g.beginPath();g.moveTo(64,y-150*(1-v*.62)+8);g.bezierCurveTo(64+r*.5,y-70*(1-v*.5),64+r*1.25,y-10,64,y+r*.85);g.bezierCurveTo(64-r*1.25,y-10,64-r*.5,y-70*(1-v*.5),64,y-150*(1-v*.62)+8);g.fill()}return new T.CanvasTexture(c)})();
const FL_=[...Array(90)].map(()=>{const q=new T.Sprite(new T.SpriteMaterial({map:flaT,color:0xffa030,transparent:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false}));S.add(q);return q});
const fc=[new T.Color(0xffe08a),new T.Color(0xff8a1c),new T.Color(0xe02a08)];
let is0=false;const fogo=(i0,n,x,y,z,w,h,t,k=1)=>{for(let j=0;j<n;j++){const q=FL_[i0+j],v=(j/n+t*1.35+h2(j,i0)*.3)%1;q.visible=k>.01;q.position.set(x+(h2(j,i0+5)-.5)*w*(1-.55*v)+Math.sin(t*9+j*2)*.05*w,y+v*h*.75,z+(h2(j,i0+9)-.5)*w*.5);const s=w*(.95-.65*v)*k;q.scale.set(s*.8,s*1.5,1);q.material.color.copy(v<.45?fc[0]:fc[1]).lerp(v<.45?fc[1]:fc[2],v<.45?v/.45:(v-.45)/.55);q.material.opacity=Math.min(1,v*8)*(1-v)*(is0?.6:1.1)*Math.min(1,k)}};
/* saco de presentes */
function saco(p){const g=new T.Group();p.add(g);const pr=[[0,0],[.5,.02],[.68,.2],[.72,.45],[.64,.75],[.46,1.0],[.3,1.14],[.27,1.2],[.36,1.32],[.42,1.38]].map(a=>new T.Vector2(...a)),ge=new T.LatheGeometry(pr,40),a=ge.attributes.position;for(let i=0;i<a.count;i++){const an=Math.atan2(a.getX(i),a.getZ(i)),y=a.getY(i),k=1+.035*Math.sin(an*9+y*4)+(y>1.1?.09*Math.sin(an*11):0);a.setX(i,a.getX(i)*k);a.setZ(i,a.getZ(i)*k)}ge.computeVertexNormals();const q=new T.Mesh(ge,M(0x1d8a52,.85,{side:2}));q.castShadow=q.receiveShadow=true;g.add(q);const c=new T.Mesh(new T.TorusGeometry(.29,.045,10,36),gold);c.rotation.x=Math.PI/2;c.position.y=1.17;g.add(c);
 for(const [w,h,x,y,z,r,A,B] of[[.3,.3,-.13,1.25,.05,.3,0xff3d5a,0xffffff],[.26,.34,.16,1.24,0,-.25,0x2f9ae8,0xffd23d],[.24,.24,.02,1.42,-.08,.1,0xffc531,0x8a4ae0]]){const b=pres(g,w,h,w,A,B);b.position.set(x,y,z);b.rotation.set(0,r*2,r)}return g}
const SA=saco(S);
/* cidade nevada vista do telhado */
const Te=mk('tel');const tijo=canv(256,256,g=>{g.fillStyle='#7a3a30';g.fillRect(0,0,256,256);for(let y=0;y<8;y++)for(let x=-1;x<4;x++){g.fillStyle=['#b0503c','#a24634','#bd5c44'][(x+y*2+3)%3];g.fillRect(x*72+(y%2)*36+3,y*32+3,66,26)}});
const priG=(()=>{const s=new T.Shape();s.moveTo(-.5,0);s.lineTo(.5,0);s.lineTo(0,1);const g=new T.ExtrudeGeometry(s,{depth:1,bevelEnabled:false});g.translate(0,0,-.5);return g})();
const CASA=[];{const wl=[],ro=[],jn=[],ch=[],cn=[];const co=[0x6a5a9a,0x8a4a5a,0x4a6a9a,0x9a7a4a,0x5a8a7a,0x7a4a8a];for(let r=0;r<9;r++)for(let k=0;k<9;k++){const i=r*9+k,z=-5.5-r*3.6-h2(i,1)*.9,x=(k-4)*(2.5+r*.08)+(r%2)*1.25+(h2(i,2)-.5)*.5,w=1.6+.5*h2(i,3),h=2.0+1.5*h2(i,4),d=1.7,y=-4.6;CASA.push([x,z,y+h+1.0]);wl.push([x,y+h/2,z,w,h,d,0,0,0,co[(i*7+r)%6]]);ro.push([x,y+h-.02,z,w*1.18,1.05,d*1.15,0,0,0]);for(const a of[-1,1])for(const b of[0,1])if(h2(i,20+a+b*3)>.22)jn.push([x+a*w*.23,y+h*.35+b*.85,z+d/2+.01,.3,.42,.03,0,0,0,h2(i,30+a+b)>.4?0xffd070:0xffa850]);ch.push([x+w*.27,y+h+.75,z+.1,.24,.8,.24]);cn.push([x+w*.27,y+h+1.17,z+.1,.32,.09,.32])}
 inst(BG,M(0xffffff,.85),wl,Te);inst(priG,neve,ro,Te);inst(BG,bas(0xffffff),jn,Te).castShadow=false;inst(BG,M(0x9a4a3a,.9),ch,Te);inst(BG,neve,cn,Te);const g=new T.Mesh(new T.PlaneGeometry(120,90),M(0xb8c8ec,.95));g.rotation.x=-Math.PI/2;g.position.set(0,-4.6,-34);Te.add(g)}
const RF=new T.Group();Te.add(RF);{rb(neve,7,.34,2.7,.15,0,-.15,-.2,RF);const tl=M(0x9a3a34,.8);for(let i=0;i<16;i++)rb(tl,.42,.5,.2,.08,(i-7.5)*.44,-.5,1.12,RF);rb(M(0x5a3a6a,.9),6.8,3,2.2,.05,0,-1.95,-.2,RF);for(let i=0;i<9;i++)el(neve,(h2(i,1)-.5)*5.5,.0,-.7+(h2(i,2)-.5)*.8,.5+.4*h2(i,3),.1,.35,RF);
 const cm_=new T.MeshStandardMaterial({map:tijo,roughness:.9});const c=rb(cm_,.72,1.25,.6,.02,1.42,.55,-1.0,RF);rb(M(0x8a3e32,.9),.86,.16,.74,.03,1.42,1.2,-1.0,RF);rb(neve,.88,.12,.76,.05,1.42,1.33,-1.0,RF);for(let i=0;i<12;i++){const q=new T.Mesh(new T.ConeGeometry(.028,.1+.16*h2(i,5),8),new T.MeshStandardMaterial({color:0xcfe8ff,roughness:.1,emissive:0x5a90d0,emissiveIntensity:.4}));q.rotation.x=Math.PI;q.position.set((i-5.5)*.5+.1,-.36,1.28);RF.add(q)}
 for(let i=0;i<15;i++){const q=el(bas(RED[i%5]),(i-7)*.36,-.12-.07*Math.abs(Math.sin(i*1.1)),1.27,.045,.06,.045,RF);q.castShadow=false;glow(RED[i%5],.34,RF,q.position.x,q.position.y,1.32,.6)}}
const mooT=ptex((x,y,z)=>{const n=fb(x*2.4+3,y*2.4,z*2.4,5),m=fb(x*9,y*9,z*9,3);let v=.92+.25*(m-.45);if(n<.46)v*=mix(1,.7,cl((.46-n)*12));return[228*v,226*v,220*v]},1024,512);
const LT=pl(mooT,Te,{fog:false,emissive:0xffffff,emissiveMap:mooT,emissiveIntensity:.55});LT.scale.setScalar(3.1);LT.position.set(5.0,8.4,-52);const LTg=glow(0xbcd0ff,15,Te,5.0,8.4,-53,.45);LTg.material.fog=false;
/* chuva de presentes */
const CP=new T.InstancedMesh(new RB(1,1,1,2,.08),M(0xffffff,.4,{emissive:0xffffff,emissiveIntensity:.0}),320);CP.frustumCulled=false;S.add(CP);for(let i=0;i<320;i++)CP.setColorAt(i,new T.Color([0xff3d5a,0xffd23d,0x35b8ff,0x3ad070,0xc77bff,0xff8a3a][i%6]));
/* treno-foguete do Ze */
const TR2=new T.Group();S.add(TR2);const chr=M(0xc8d0e0,.25,{metalness:.7});{rb(vrm,1.42,.62,.16,.08,0,.42,.78,TR2);rb(gold,1.5,.08,.22,.04,0,.76,.78,TR2);rb(gold,1.46,.06,.2,.03,0,.14,.79,TR2);for(const s of[-1,1]){rb(vrm,.14,.6,1.5,.06,s*.7,.42,.05,TR2);rb(gold,.18,.07,1.54,.03,s*.7,.76,.05,TR2);const pts=[V(s*.6,-.12,-.9),V(s*.6,-.14,0),V(s*.6,-.12,.8),V(s*.6,.02,1.1),V(s*.6,.28,1.18),V(s*.6,.38,1.02)];const q=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),40,.045,10),gold);q.castShadow=true;TR2.add(q);link(cy(gold,TR2),V(s*.6,-.12,.5),V(s*.62,.16,.6),.03);el(bas(0xfff0b0),s*.46,.46,.87,.12,.12,.05,TR2);const a=new T.Mesh(new T.TorusGeometry(.13,.028,10,28),gold);a.position.set(s*.46,.46,.87);TR2.add(a);
  const f=new T.Group();TR2.add(f);f.position.set(s*.98,.45,-.25);const c=cy(chr,f);c.rotation.x=Math.PI/2;c.scale.set(.17,.8,.17);const n=new T.Mesh(new T.ConeGeometry(.17,.34,24),vrm);n.rotation.x=Math.PI/2;n.position.z=.57;n.castShadow=true;f.add(n);const b=new T.Mesh(new T.CylinderGeometry(.13,.2,.2,24),dk);b.rotation.x=Math.PI/2;b.position.z=-.5;f.add(b)}
 rb(vrm,1.42,1.15,.16,.12,0,.75,-.66,TR2);rb(gold,1.5,.09,.2,.04,0,1.34,-.66,TR2)}
const VO=new T.Group();TR2.add(VO);VO.position.set(0,1.02,.62);{const q=new T.Mesh(new T.TorusGeometry(.26,.035,10,36),dk);VO.add(q);link(cy(dk,VO),V(-.25,0,0),V(.25,0,0),.025);el(gold,0,0,.02,.07,.07,.04,VO)}
/* riscos de velocidade */
const RV=new T.InstancedMesh(BG,bas(0xffffff,{transparent:true,opacity:.75}),130);RV.frustumCulled=false;S.add(RV);
const risco=(t,c,v=26)=>{RV.visible=true;RV.material.color.set(c);for(let i=0;i<130;i++){const an=h2(i,1)*6.283,r=1.7+3.6*h2(i,2),z=((h2(i,3)*34+t*v*(.8+.5*h2(i,4)))%34)-26;d3.position.set(Math.cos(an)*r,1.7+Math.sin(an)*r*1.1,z);d3.rotation.set(0,0,0);d3.scale.set(.014+.016*h2(i,5),.014+.016*h2(i,5),1.6+2.4*h2(i,6));d3.updateMatrix();RV.setMatrixAt(i,d3.matrix)}RV.instanceMatrix.needsUpdate=true};
/* globo: noite que foge do amanhecer */
const Gl=mk('glo');const luzT=ptex((x,y,z)=>{if(earN(x,y,z)<.52||Math.abs(y)>.8)return[0,0,0];const v=fb(x*26,y*26,z*26,3),k=cl((v-.55)*9);return[255*k,190*k,90*k]},1024,512);
const GB=new T.Group();Gl.add(GB);const gb=pl(earT,GB,{emissive:0xffffff,emissiveMap:luzT,emissiveIntensity:.9});GB.scale.setScalar(1.18);GB.position.set(0,1.95,0);
{const at=new T.Mesh(SG,new T.ShaderMaterial({transparent:true,side:1,depthWrite:false,blending:T.AdditiveBlending,vertexShader:'varying vec3 n,v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}',fragmentShader:'varying vec3 n,v;void main(){float f=pow(clamp(dot(-n,v)*2.2,0.,1.),2.);gl_FragColor=vec4(vec3(.25,.6,1.)*f*.8,f);}'}));at.scale.setScalar(1.27);at.position.copy(GB.position);Gl.add(at)}
const PT=(()=>{const l=[];for(let i=0;i<1500;i++){const a=i*2.39996,b=Math.acos(1-2*(i+.5)/1500),x=Math.sin(b)*Math.cos(a),y=Math.cos(b),z=Math.sin(b)*Math.sin(a);if(earN(x,y,z)<.5||Math.abs(y)>.84)continue;l.push([x*1.03,y*1.03,z*1.03,.026,.026,.026,0,i,0,RED[i%5]])}l.sort((a,b)=>h2(a[0]*9,a[1]*7)-h2(b[0]*9,b[1]*7));const q=inst(BG,bas(0xffffff),l,GB);q.castShadow=false;q.userData.n=l.length;return q})();
/* espaco: Lua e Terra */
const Es=mk('esp');const LU=pl(mooT,Es,{bumpMap:mooT,bumpScale:3});const TE=pl(earT,Es,{emissive:0x061430});
/* nave voltando da Lua */
const Ar=mk('ar');const NA=new T.Group();Ar.add(NA);{const a=new T.Mesh(new T.CylinderGeometry(.26,.72,.78,40),M(0xdfe4ee,.45));a.position.y=.45;NA.add(a);const b=new T.Mesh(new T.SphereGeometry(1.05,40,20,0,6.2832,0,.76),M(0x3a2a24,.9,{emissive:0xff5a10,emissiveIntensity:1.3}));b.rotation.x=Math.PI;b.position.y=.8;NA.add(b);const c=cy(M(0x8a90a0,.5),NA);c.scale.set(.27,.1,.27);c.position.y=.88;for(const x of[-.26,.26]){const w=rb(M(0x1a2440,.1),.16,.14,.05,.03,x*.8,.55,.5,NA);w.rotation.x=-.5}for(let i=0;i<14;i++){const n=i*.4488,q=rb(M(0x9aa2b4,.6),.015,.76,.015,.004,Math.sin(n)*.49,.45,Math.cos(n)*.49,NA);q.rotation.set(-.53*Math.cos(n),0,.53*Math.sin(n))}}
const PLm=[...Array(34)].map((_,i)=>glow([0xffb050,0xff7020,0xffe0a0][i%3],1,S));
const nuvG=[...Array(16)].map((_,i)=>{const g=new T.Group();Ar.add(g);const m=M(0x6a5aa0,1,{transparent:true,opacity:.9});for(let k=0;k<4;k++)el(m,(k-1.5)*.7,(h2(i,k)-.5)*.3,0,.7+.5*h2(i,k+3),.32,.5,g).castShadow=false;return g});
/* balanca e elefantes */
const Nv=mk('nev');gnd(Nv,0xd8e6ff,1.2,0,61);{const pm=M(0x1a6a48,.85,{flatShading:true});for(let i=0;i<15;i++){const x=(i-7)*1.55+(h2(i,1)-.5),z=-6-h2(i,2)*7,s=.9+.7*h2(i,3);for(let k=0;k<3;k++){const c=new T.Mesh(new T.ConeGeometry((1-.25*k)*s*.75,s*1.15,9),k==2?neve:pm);c.position.set(x,s*(.8+k*.68),z);c.castShadow=true;Nv.add(c)}}}
const BL=new T.Group();Nv.add(BL);{const w=M(0x8a5a34,.7);link(cy(w,BL),V(0,0,-.35),V(0,2.75,-.35),.09);const b=cy(w,BL);b.scale.set(.7,.14,.5);b.position.set(0,.09,-.35);el(gold,0,2.8,-.35,.14,.14,.14,BL)}
const TV_=new T.Group();BL.add(TV_);TV_.position.set(0,2.62,-.2);rb(gold,2.1,.1,.1,.04,0,0,0,TV_);const PR=[-1,1].map(s=>{const g=new T.Group();BL.add(g);const p=cy(gold,g);p.scale.set(.62,.05,.5);for(const x of[-.55,.55])link(cy(chr,g),V(x,.02,0),V(0,1.12,0),.014);return g});
const cz=M(0x8f9ab4,.75),cz2=M(0xc89ab0,.8);function elef(p){const g=new T.Group();p.add(g);el(cz,0,.46,0,.42,.32,.3,g);el(cz,.42,.62,0,.22,.23,.2,g);for(const s of[-1,1]){const e=el(cz,.32,.64,s*.25,.07,.22,.18,g);e.rotation.y=s*.5;el(cz2,.35,.63,s*.265,.05,.16,.13,g).rotation.y=s*.5;el(pu,.6,.68,s*.11,.026,.032,.022,g);el(whi,.62,.46,s*.09,.09,.022,.022,g).rotation.z=-.3;for(const x of[-.24,.22]){const l=cy(cz,g);l.scale.set(.1,.34,.1);l.position.set(x,.17,s*.15)}}for(let i=0;i<7;i++)el(cz,.62+.05*Math.sin(i*.6)+i*.018,.58-i*.07,0,.085-.006*i,.07,.085-.006*i,g);link(cy(cz,g),V(-.4,.5,0),V(-.5,.28,0),.014);return g}
const EL=[];[[3,0],[2,1]].forEach(([n,r])=>{for(let i=0;i<n;i++){const e=elef(PR[1]);e.position.set((i-(n-1)/2)*.4,.03+r*.42,r*.02+(i%2)*.06);e.scale.setScalar(.54);e.rotation.y=-.95+(i%2)*.25;EL.push(e)}});
/* extintor */
const EX=new T.Group();S.add(EX);{const r=M(0xe8182e,.25);const c=cy(r,EX);c.scale.set(.17,.5,.17);c.position.y=.3;el(r,0,.55,0,.17,.1,.17,EX);el(dk,0,.05,0,.175,.05,.175,EX);const n=cy(dk,EX);n.scale.set(.05,.12,.05);n.position.y=.68;rb(dk,.26,.045,.07,.015,.06,.76,0,EX);rb(dk,.22,.04,.06,.012,.07,.7,0,EX);const q=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3([V(-.04,.7,0),V(-.24,.66,.05),V(-.27,.4,.1),V(-.2,.2,.16)]),24,.026,8),dk);EX.add(q);rb(whi,.2,.2,.02,.01,0,.33,.165,EX);el(bas(0xff7a1a),0,.32,.18,.05,.07,.01,EX)}
const ESP=[...Array(30)].map((_,i)=>el(M(0xffffff,.9,{emissive:0xffffff,emissiveIntensity:.25}),0,0,0,.1,.1,.1,S));
const CXA=new T.Group();S.add(CXA);{rb(M(0x2f9ae8,.45),.8,.5,.55,.03,0,.25,0,CXA);rb(M(0xffd23d,.35),.14,.51,.57,.01,0,.25,0,CXA)}const TMP=new T.Group();S.add(TMP);{rb(M(0x2f9ae8,.45),.86,.12,.6,.03,0,0,0,TMP);const m=M(0xffd23d,.35);rb(m,.14,.13,.62,.01,0,0,0,TMP);for(const s of[-1,1]){const q=new T.Mesh(new T.TorusGeometry(.12,.035,8,20),m);q.position.set(s*.12,.14,0);q.rotation.z=s*.5;TMP.add(q)}}
/* paletas */
const nite=[0x0a0c34,0x3a3a86,1.8,.5,0xcfdcff,1.9,3.6,6,4.5,0x9aa8ff,0x4a4078,1.0,.3];
const CF={tel:nite,glo:[0x04041c,0x120c3c,2.0,.7,0xfff4e0,3.4,-2,3,6,0x8090ff,0x201840,.6,.2],
esp:[0x03020f,0x140a34,2.0,.9,0xfff4e4,3.0,-3.5,4,5,0xa8b4ff,0x30286a,.8,.25],
ar:[0x0a0730,0xc0482a,.8,.3,0xffd0a0,2.6,-2.5,3,5,0xffc0a0,0xc04020,.9,.25],
nev:[0x23307e,0x8a86d8,1.2,.4,0xffe8d0,2.7,-3.4,6,5,0xc0ccff,0x6a70b0,1.0,.3],
casa:[0x2f4f8a,0x2f4f8a,0,0,0xffe4c0,2.5,-2.6,6,6,0xffe8d0,0x805040,.9,.28]};
const SH=[
{s:'tel',k:'mao',c:[.1,1.85,6.2,0,1.62,0],d:[0,1.8,5.5,0,1.58,0],p:'segura',x:'shock',nN:1},
{s:'tel',k:'nina',c:[-.6,2.1,9.0,.05,1.75,0],d:[-.2,2.0,8.2,.05,1.75,0],p:'segura',x:'worry',N:[-.95,2.9,.2,.85],look:[-.5,.6]},
{s:'tel',k:'sacof',c:[.7,2.0,8.2,.1,1.5,0],d:[.2,1.9,7.2,.12,1.5,0],p:'cabeca',x:'shock',nN:1,look:[.9,-.1]},
{s:'tel',k:'promete',c:[-.3,1.75,5.9,0,1.7,0],d:[0,1.75,5.3,0,1.7,0],p:'cheeks',x:'worry',nN:1},
{s:'glo',k:'kids',c:[0,2.1,9.6,0,1.95,0],d:[0,2.0,8.4,0,1.95,0],N:[.98,3.02,.4,.5],nZ:1},
{s:'tel',k:'uma',c:[.3,1.8,5.6,0,1.72,0],d:[.1,1.8,5.0,0,1.72,0],p:'panic',x:'shock',nN:1},
{s:'glo',k:'foge',c:[.2,2.3,9.4,0,1.95,0],d:[-.2,2.1,8.6,0,1.95,0],N:[.98,3.0,.4,.5],nZ:1},
{s:'tel',k:'mole',c:[.5,1.9,8.8,0,1.35,0],d:[.1,1.85,8.0,0,1.4,0],p:'hips',x:'smug',nN:1},
{s:'tel',k:'seis',c:[0,5.4,6.5,0,-2.2,-12],d:[0,4.6,4.5,0,-2.6,-12],N:[.55,3.72,.9,.42],nZ:1},
{s:'tel',k:'pisa',c:[-.4,1.7,8.0,0,1.4,0],d:[-.1,1.55,6.6,0,1.45,0],p:'vol',x:'angry',nN:1},
{s:'ar',k:'dez',c:[.3,2.0,9.2,0,1.8,0],d:[.1,1.85,8.4,0,1.85,0],p:'vol',x:'shock',N:[-.98,2.85,-.2,.7],look:[0,.1]},
{s:'esp',k:'lua',c:[-.2,1.9,8.2,0,1.6,0],d:[0,1.8,7.6,0,1.6,0],p:'vol',x:'shock',nN:1},
{s:'esp',k:'dois',c:[0,2.0,9.4,0,1.9,0],d:[0,2.0,9.0,0,1.9,0],N:[.85,1.05,.6,.62],nZ:1},
{s:'ar',k:'quente',c:[.3,1.85,7.0,0,1.6,0],d:[0,1.8,6.2,0,1.6,0],p:'vol',x:'worry',nN:1},
{s:'ar',k:'nave',c:[0,1.9,8.8,0,1.8,0],d:[0,1.9,8.0,0,1.8,0],N:[.88,3.1,.3,.6],nZ:1},
{s:'tel',k:'pesa',c:[.4,2.1,9.6,0,1.75,0],d:[.1,2.0,8.8,0,1.75,0],p:'empurra',x:'angry',nN:1},
{s:'nev',k:'bal',c:[-.4,2.2,9.8,0,1.85,0],d:[0,2.1,8.8,0,1.85,0],N:[-.92,3.15,.4,.5],nZ:1},
{s:'tel',k:'desisto',c:[.2,1.6,6.6,0,1.15,0],d:[0,1.55,5.8,0,1.1,0],p:'shrug',x:'worry',nN:1},
{s:'tel',k:'noel',c:[0,2.4,9.5,0,3.0,-3],d:[0,2.6,8.8,0,3.1,-3],N:[-.8,2.1,.5,.72],nZ:1},
{s:'casa',k:'olha',c:[.4,2.0,8.4,.05,1.85,0],d:[.1,1.9,7.4,.05,1.8,0],p:'viva',x:'happy',nN:1},
{s:'casa',k:'fim',c:[.2,1.9,7.4,.05,1.75,0],d:[.05,1.85,6.6,.05,1.7,0],p:'segura',x:'flat',nN:1}];
const st=L.map((l,i)=>i?l.t-.12:0);st.push(D.frames/D.fps);
const relo=(x,y,k,n,h,c)=>{if(k<=0)return;o.save();o.translate(x,y);o.scale(k,k);o.fillStyle='#0d0a2c';o.strokeStyle=c;o.lineWidth=8;o.beginPath();o.roundRect(-232,-92,464,184,36);o.fill();o.stroke();o.textAlign='center';o.fillStyle=c;o.font='800 40px Poppins';o.fillText(n,0,-36);o.fillStyle='#fff';o.font='900 88px Poppins';o.fillText(h,0,54);o.restore()};
const NF=n=>n.toString().replace(/\B(?=(\d{3})+(?!\d))/g,'.');
/* FRAME */
PO_.count=260;FM.forEach(q=>q.material.color.set(0x77728c));
window.draw=(f,cover)=>{const t=f/D.fps;let i=0;while(i<SH.length-1&&t>=st[i+1])i++;const s=SH[i],a=t-st[i],du=st[i+1]-st[i],u=cl(a/du),k=s.k,sc=s.s,env=(D.env[f]||0)*.6+(D.env[f+1]||0)*.4,e=u*(1.6-.6*u),is=(...l)=>l.includes(k);
 for(const n in sets)sets[n].visible=n==sc;Or.visible=false;CAP.visible=false;const talkZ=L[i].w=='z'&&t>=L[i].t-.03&&t<L[i].t+L[i].d,talkN=L[i].w=='n'&&t>=L[i].t-.03&&t<L[i].t+L[i].d;
 const cp=s.c.map((v,j)=>mix(v,s.d[j],e)),po=V(cp[0],cp[1],cp[2]),lo=V(cp[3],cp[4],cp[5]);if(cover){po.y+=.36;lo.y+=.36}po.sub(lo).multiplyScalar(1.1).add(lo);po.lerp(lo,.12*Math.exp(-a*7)*(i?1:0));
 const voa=is('dez','lua','quente');let sk={mao:.012,sacof:.016,uma:.01,dez:.05,lua:.02,quente:.035,nave:.02}[k]||0;if(k=='pisa')sk=.05*ss(du*.45,du,a);if(k=='bal')sk=.07*Math.exp(-Math.max(0,a-.7)*7)*(a>.7?1:0);po.x+=Math.sin(t*61)*sk+Math.sin(t*.9)*.03;po.y+=Math.cos(t*53)*sk+Math.sin(t*.7)*.02;cam.position.copy(po);cam.up.set(voa?Math.sin(t*1.3)*.09:0,1,0);cam.lookAt(lo);cam.updateMatrixWorld();sky.position.copy(cam.position);
 const c=CF[sc];U.a.value.set(c[0]);U.b.value.set(c[1]);U.s.value=c[2];U.n.value=c[3];U.t.value=t;U.be.value=0;key.color.set(c[4]);key.intensity=c[5];key.position.set(c[6],c[7],c[8]);key.target.position.set(0,1,0);hemi.color.set(c[9]);hemi.groundColor.set(c[10]);hemi.intensity=c[11];S.environmentIntensity=c[12];S.fog=sc=='tel'?new T.Fog(0x34367e,16,62):sc=='nev'?new T.Fog(0x7a78cc,14,50):null;rim.color.set(0x9ab0ff);rim.intensity=2;lamp.intensity=.3;nl.distance=3;
 if(k=='foge'){key.position.set(6.5,1.6,-.6);key.target.position.set(0,1.95,0);key.intensity=4.2;hemi.intensity=.22;S.environmentIntensity=.06;rim.intensity=0}if(k=='kids'){hemi.intensity=.7}
 FL_.forEach(q=>q.visible=false);FM.forEach(q=>q.visible=false);PLm.forEach(q=>q.visible=false);RV.visible=NEV.visible=PO_.visible=CP.visible=false;FOG.intensity=0;
 /* ze */
 Z.visible=!!s.p;N.visible=!s.nN&&!cover;if(N.visible){N.position.set(...s.N.slice(0,3));N.scale.setScalar(s.N[3])}
 Z.position.set(0,.02,0);Z.rotation.set(0,0,0);Z.scale.setScalar(1);let peso=1;
 if(k=='nina')Z.position.x=.1;if(k=='sacof')Z.position.x=-.42;if(sc=='casa')Z.position.set(k=='fim'?-.12:-.42,.02+(k=='olha'?Math.abs(Math.sin(a*7))*.12:0),.25);
 if(k=='desisto'){Z.position.y=.02-.42*ss(0,.35,a);Z.rotation.x=-.06;peso=.78}
 if(k=='pesa'){Z.position.set(-.1+Math.sin(t*22)*.012,.02,.55);Z.rotation.x=.2+.04*Math.sin(t*9)}
 TR2.visible=is('mole','pisa')||voa;if(TR2.visible){let y=.2,rz=0,rx=0,z=0;if(voa){y=.35+Math.sin(t*2.1)*.07;rz=Math.sin(t*1.7)*.05;rx=-.05}if(k=='pisa'){const q=ss(du*.55,du,a);y=.2+.25*q;rx=-.22*q;z=1.6*q*q}TR2.position.set(0,y,z);TR2.rotation.set(rx,0,rz);Z.position.set(0,y+.12,z+.02);Z.rotation.set(rx,0,rz);VO.rotation.z=Math.sin(t*(voa?9:2))*.18;const pw=k=='mole'?.0:k=='pisa'?ss(du*.3,du*.7,a):1;if(pw>0)for(const s_ of[-1,1])fogo(s_<0?0:14,14,s_*.98,y+.4,z-.95,.42,.5,t,pw)}
 LG.forEach(l=>l.a.visible=l.b.visible=!TR2.visible);
 GO.scale.set(1+.16*(1-peso),peso,1+.16*(1-peso));GO.position.y=.34-.1*(1-peso);GO.rotation.z=(voa?.25:-.08)+Math.sin(t*(voa?17:2.3))*(voa?.07:.03);GO.rotation.x=voa?-.18:0;
 /* presente na mao, saco e fogo */
 GF.forEach(g=>{g.visible=false;g.rotation.set(0,0,0);g.scale.setScalar(1)});SA.visible=false;SA.rotation.set(0,0,0);
 is0=is('mao','nina')||cover;if(is0){const g=GF[0];g.visible=true;const x=Z.position.x,sh=Math.sin(t*31)*.012;g.position.set(x+sh,.84,.78);g.scale.setScalar(1.12);g.rotation.set(.1,.25,sh*2);fogo(0,34,x,1.17,.8,.72,.85,t,1);fogo(34,16,x-.02,.98,1.02,.34,.35,t+.3,.8);FOG.position.set(x,1.35,1.5);FOG.color.set(0xff8a30);FOG.intensity=4.5+1.5*Math.sin(t*23)+1*Math.sin(t*37)}
 if(k=='nina'){SA.visible=true;SA.position.set(1.02,.02,-.35);SA.scale.setScalar(.95)}
 if(k=='sacof'){SA.visible=true;SA.position.set(.72,.02,.1);SA.scale.setScalar(1.15);const q=ss(0,.45,a);fogo(0,46,.72,1.15,.35,.85*(.5+.5*q),1.35,t,.55+.35*q);fogo(46,30,.72,.3,.85,1.0,.8,t+.4,.62*q);FOG.position.set(.7,1.5,1.6);FOG.color.set(0xff8a30);FOG.intensity=5+2*Math.sin(t*23);fumo(.75,2.3,-.1,t,.5,1.4)}
 if(k=='promete'||k=='desisto')fumo(.35,k=='desisto'?1.75:2.3,-.1,t,.42,.5);
 if(k=='desisto')GF.forEach((g,j)=>{g.visible=true;g.position.set([-1.0,.95,-.78,1.1][j],.02,[.2,.1,-.6,-.45][j]);g.rotation.set(0,j,[.2,-.3,.1,.2][j])});
 if(is('mole','pisa')){SA.visible=true;SA.position.set(1.55,.02,-.35);SA.scale.setScalar(.9);SA.visible=k=='mole'?false:false}
 if(voa){SA.visible=true;SA.position.set(0,TR2.position.y+.55,-1.25);SA.scale.setScalar(1.25);SA.rotation.z=TR2.rotation.z}
 if(k=='pesa'){SA.visible=true;const q=1+.05*Math.sin(t*8);SA.position.set(.1,.0,-1.05);SA.scale.set(2.05/q,1.95*q,1.6)}
 /* cidade */
 if(sc=='tel'){LT.rotation.y=2.2;cai(PO_,k=='seis'?0:260,t,.35,.016,.8);RF.visible=k!='seis'}
 if(k=='seis'){CP.visible=true;for(let j=0;j<320;j++){const q=CASA[(j*7)%81],v=(h2(j,1)+t*(1.1+.5*h2(j,2)))%1;d3.position.set(q[0]+.4*(1-v)*(h2(j,4)-.5),q[2]+(1-v)*9-.2,q[1]);d3.rotation.set(t*3+j,t*2+j,j);d3.scale.setScalar((.34+.14*h2(j,3))*Math.min(1,(1-v)*9));d3.updateMatrix();CP.setMatrixAt(j,d3.matrix)}CP.instanceMatrix.needsUpdate=true}
 /* globo */
 if(sc=='glo'){GB.rotation.set(.32,k=='foge'?-1.0+a*.55:-.7+t*.32,0);PT.visible=k=='kids';PT.count=Math.floor(PT.userData.n*ss(.1,du*.75,a));gb.material.emissiveIntensity=k=='foge'?1.6:.25}
 TZE.visible=is('foge','dois')||(k=='nave'&&a>3.75);TRE.visible=is('noel','olha');RAS.forEach(q=>q.visible=TRE.visible||TZE.visible);
 const rast=(O,v,w,sz)=>RAS.forEach((r,j)=>{const b=O(v-w*j);r.position.set(b.x+(h2(j,2)-.5)*sz*.4,b.y+(h2(j,1)-.5)*sz*.6,b.z-.02);r.scale.setScalar(sz*(1-j/50)*(.6+.4*Math.sin(t*17+j*3)));r.material.opacity=1-j/46});
 if(k=='foge'){const an=-.35+.03*Math.sin(t*2),y=2.35+.08*Math.sin(t*1.7);TZE.position.set(-.32,y,1.42);TZE.scale.setScalar(.62);TZE.rotation.set(0,Math.PI-.25,-.05+Math.sin(t*5)*.04);rast(v=>V(-.1+v,y+.1+.02*Math.sin(v*20),1.35),.1,-.022,.2)}
 if(k=='dois'){const O=v=>V(mix(-.95,.72,v),mix(1.15,3.0,v)+.35*Math.sin(v*3.14),.4),v=ss(.1,du*.95,a)*.9+.02,p=O(v),q=O(v+.03);TZE.position.copy(p);TZE.scale.setScalar(.5);TZE.rotation.set(0,0,Math.atan2(q.y-p.y,q.x-p.x));rast(O,v-.03,.014,.2)}
 if(k=='nave'&&TZE.visible){const v=cl((a-3.75)/.9),O=v=>V(mix(2.2,-2.4,v),mix(3.4,1.0,v),1.1),p=O(v);TZE.position.copy(p);TZE.scale.setScalar(.85);TZE.rotation.set(0,Math.PI,.48);rast(O,v-.05,.018,.55)}
 if(k=='noel'){const v=-.05+a*.19,O=v=>V(mix(-2.3,2.4,v),3.55+.55*Math.sin(v*2.8),-3.2),p=O(v),q=O(v+.03);TRE.position.copy(p);TRE.scale.setScalar(.72);TRE.rotation.set(0,.12,Math.atan2(q.y-p.y,q.x-p.x)+Math.sin(t*5)*.03);rast(O,v-.03,.012,.26)}
 if(k=='olha'){const O=v=>V(mix(-1.5,.2,v),2.7+.2*Math.sin(v*3),-1.845),v=u,p=O(v);TRE.position.copy(p);TRE.position.z=-1.93;TRE.scale.set(.2,.2,.02);TRE.rotation.set(0,0,.1);TRE.position.z=-1.84;TRE.visible=p.x>-1.22&&p.x+.5<-.12;RAS.forEach(q=>q.visible=false)}
 /* espaco */
 if(sc=='esp'){if(k=='lua'){TE.visible=false;const v=ss(0,1,u);LU.scale.setScalar(mix(1.0,3.2,v));LU.position.set(mix(1.1,4.6,v*v),mix(3.6,3.3,v),mix(-9,2.2,v));LU.rotation.y=2+t*.1}else{TE.visible=true;TE.scale.setScalar(.95);TE.position.set(-1.15,.95,-.4);TE.rotation.set(.3,t*.2,0);LU.scale.setScalar(.27);LU.position.set(.95,3.28,0);LU.rotation.y=2.4}}
 if(voa)risco(t,k=='quente'?0xffc080:k=='dez'?0xfff0e0:0xcfe0ff,k=='lua'?34:30);
 if(sc=='ar'){nuvG.forEach((g,j)=>{const v=(h2(j,1)+t*(k=='nave'?.55:.9))%1;if(k=='nave'){g.visible=true;g.position.set((h2(j,2)-.5)*13,-6+v*14,-7-5*h2(j,3));g.scale.setScalar(1.1)}else{const s_=j%2?1:-1;g.visible=true;g.position.set(s_*(2.0+3*h2(j,2)),-1.6+5*h2(j,3),-28+v*34);g.scale.setScalar(.9)}})}
 if(k=='quente'||k=='dez'){const q=k=='quente'?.75+.25*u:.22;PLm.forEach((p,j)=>{p.visible=true;const an=j*2.4,r=.25+1.05*Math.sqrt(j/34);p.position.set(Math.cos(an)*r,TR2.position.y+.15+Math.sin(an)*r*.42,1.35-r*.35);p.scale.setScalar((.75+.35*Math.sin(t*19+j*2))*1.0);p.material.opacity=.3*q});if(k=='quente'){fogo(30,26,-.95,.45,.6,.7,1.0,t,.9);fogo(56,26,.95,.45,.6,.7,1.0,t+.3,.9);FOG.color.set(0xff6a20);FOG.position.set(0,.6,2.0);FOG.intensity=12+3*Math.sin(t*21)}}
 NA.visible=k=='nave';if(k=='nave'){NA.position.set(-.1+Math.sin(t*9)*.015,1.75,0);NA.rotation.set(.22,t*.2,.2);NA.scale.setScalar(1.05);PLm.forEach((p,j)=>{p.visible=true;const v=(j/34+t*1.7)%1,b=j%2?1:-1;p.position.set(-.1+.22+b*(.62+.25*v)*Math.min(1,.25+v*2.2)+.35*v,1.5-.05+v*2.7,.15*b);p.scale.setScalar(.85*(1-v*.55));p.material.opacity=.55*(1-v)});fogo(0,30,.2,1.22,.55,1.45,.4,t,.75);FOG.color.set(0xff7a30);FOG.position.set(.2,.9,1.6);FOG.intensity=9}
 /* balanca */
 if(sc=='nev'){const q=a<.7?0:1-Math.exp(-(a-.7)*4)*Math.cos((a-.7)*9),an=.27*q;TV_.rotation.z=an;[-1,1].forEach((s_,j)=>{const x=s_*1.0*Math.cos(an),y=2.62+s_*1.0*Math.sin(an);PR[j].position.set(x*.93,y-1.12,-.02)});SA.visible=true;SA.position.set(PR[0].position.x,PR[0].position.y+.03+Math.max(0,.7-a)*3,0);SA.scale.setScalar(.72);cai(PO_,260,t,.35,.016,.8);EL.forEach((e,j)=>{e.rotation.z=.05*Math.sin(t*6+j)})}
 /* sala */
 TC.visible=sc=='casa';if(TC.visible){TC.position.set(.86,.02,-.7);TC.userData.mole(0,t);PSC.forEach(([q,g],j)=>{g.material.opacity=.7*(Math.sin(t*4+j*2.1)>-.2?1:.25)});FOG.intensity=5;FOG.color.set(0xffb060);FOG.position.set(.7,2.0,1.2);[[1.25,.35],[1.45,-.1],[.85,.1],[1.05,.75]].forEach(([x,z],j)=>{GF[j].visible=true;GF[j].position.set(x,.03,z);GF[j].rotation.y=j*.6;GF[j].scale.setScalar(.85)})}
 CXA.visible=TMP.visible=sc=='casa';if(sc=='casa'){const g=k=='fim';CXA.position.set(g?-.98:.28,.03,g?.55:.95);CXA.scale.setScalar(.85);TMP.scale.setScalar(.85);if(g){const v=cl(a/.7);TMP.position.set(-.98-.25*v,.5+1.1*Math.sin(v*2.6)-(v>=1?.0:0),.55-.5*v);TMP.rotation.z=v*2.2;if(v>=1){TMP.position.set(-1.3,.28,.05);TMP.rotation.z=1.2}}else{TMP.position.set(.28,.48,.95);TMP.rotation.z=0}}
 EX.visible=k=='fim';ESP.forEach(q=>q.visible=false);if(EX.visible){const y=ss(0,.3,a);EX.position.set(Z.position.x+.02,.38+.12*y,1.0);EX.rotation.set(0,-.25+Math.sin(t*2)*.08,.06*Math.sin(t*3));EX.scale.setScalar(.98*pop(a+.05)||.001);if(a<4.35)fumo(.28,2.42,.1,t,.45*(1-ss(4.0,4.35,a)),.45);const q=a-4.1;if(q>0)ESP.forEach((m,j)=>{const v=cl((q-j*.018)/.4);m.visible=v>0;const x0=Z.position.x-.2,x1=Z.position.x+(h2(j,1)-.5)*1.0,y1=2.12+.32*h2(j,2);m.position.set(mix(x0,x1,v),mix(.95,y1,v)+.4*Math.sin(v*3.14),mix(1.25,.15+.3*h2(j,3),v));m.scale.setScalar((.05+.09*h2(j,4))*(.5+.5*v))})}
 /* patinho: no alto da balanca */
 duck.visible=k=='bal';if(duck.visible){duck.position.set(0,2.93,-.35);duck.rotation.set(0,-.4,0);duck.scale.setScalar(.8)}
 if(Z.visible){let x=E_[s.x||'flat'],p=P[s.p||'idle'];if(k=='sacof'&&u>.55)p=P.panic;if(k=='promete'&&u>.5)p=P.shrug;if(k=='pisa'&&u>.55)x=E_.happy;if(k=='mole'&&u>.55)x=E_.happy;if(k=='desisto'&&u<.4)p=P.cheeks;if(k=='olha'){if(u>.45)p=P.point;}if(k=='fim'){if(a>1.2)x=E_.happy;if(a>4.1)x=a<4.8?E_.shock:E_.happy}
  const en=ss(0,.16,a);p=p.map((q,j)=>Array.isArray(q)?q.map((v,m)=>mix(P.idle[j][m],v,i==0||voa?1:.35+.65*en)):q);
  arms(p,t,is('mao','nina','sacof','quente','pesa'));AR.forEach(A=>{A.sh.position.x=A.s*.34});
  const b_=Math.sin(t*2.4)*.012;body.scale.set(1-b_*.5,1+b_,1);HD.position.y=1.72+b_*1.5+(talkZ?env*.03:0)-.05*(1-peso);
  let lk=s.look||[0,0];if(k=='mao')lk=a<1.1?[0,.15]:[0,-.6];if(k=='nina'&&u>.5)lk=[0,-.6];if(k=='promete')lk=[-.2,.4];if(k=='uma')lk=[Math.sin(t*5)*.4,.2];if(k=='mole')lk=[-.3,.3];if(k=='pisa')lk=[0,.1];if(k=='lua')lk=[mix(.3,1,u),.5];if(k=='quente')lk=[Math.sin(t*4)*.7,-.3];if(k=='pesa')lk=[.3,.5];if(k=='desisto')lk=[-.4,.9];if(k=='olha')lk=u<.45?[-.5,.6]:[.6,-.2];if(k=='fim')lk=a<1.1?[0,-.7]:a>5?[.3,.1]:[0,.05];
  HD.rotation.set(-lk[1]*.2+(talkZ?Math.sin(t*6)*.025:0),lk[0]*.4+Math.sin(t*1.1)*.03,Math.sin(t*1.7)*.03);
  LG.forEach(l=>{const q=k=='desisto'?1:0,fz_=q?.62:.0;link(l.a,V(l.s*.18,.55,0),V(l.s*(.21+.12*q),mix(.16,.56,q),.02+fz_),.145);l.b.position.set(l.s*(.21+.14*q),mix(.09,.58,q),.07+fz_);l.b.rotation.x=q?-1.2:0});
  const bl=(t*.37+.13)%1<.045||(t*.61+.4)%1<.03?.1:1;eyes.forEach(([g,q])=>{g.scale.y=x.e*(i==0&&a<.3?1:bl);g.scale.x=mix(1,x.e,.5);q.position.set(lk[0]*.045,lk[1]*.045,0)});brows.forEach((q,j)=>{const m=j?1:-1;q.position.y=.215+x.b+(talkZ?env*.012:0);q.rotation.z=Math.PI/2+m*x.r});
  mouth(x.w*(talkZ?1-env*.18:1),x.s,talkZ?.012+env*.12:x==E_.shock?.07:x==E_.happy?.05:0);cheek.forEach(q=>{q.visible=k=='dez';q.scale.setScalar(.14+.025*Math.sin(t*38))});scf.visible=voa||k=='pisa'||k=='mole'}
 if(N.visible){nl.intensity=.4;N.position.y+=Math.sin(t*2.3)*.045;N.lookAt(cam.position.x*.6,cam.position.y,cam.position.z);N.rotation.z+=k=='dez'?.5+Math.sin(t*21)*.12:Math.sin(t*1.9)*.07;nb.forEach((q,j)=>{const v=talkN?.02+env*.075*(.5+.5*Math.sin(t*31+j*1.7)):.012;q.scale.set(.02,v,.012)});const q=(t*.43)%1<.04?.15:1;ne.forEach(m=>m.scale.y=.045*q)}else nl.intensity=0;nl.position.set(0,0,.5);
 R.render(S,cam);o.drawImage(R.domElement,0,0,W,H);
 const vg=o.createRadialGradient(W/2,H*.45,H*.3,W/2,H*.5,H*.72);vg.addColorStop(0,'rgba(5,3,25,0)');vg.addColorStop(1,'rgba(5,3,25,.34)');o.fillStyle=vg;o.fillRect(0,0,W,H);
 if(cover){txt(cover[0],W/2,300,`900 ${cover[2]||140}px Poppins`,'#fff',30);txt(cover[1],W/2,465,`900 ${cover[3]||150}px Poppins`,'#ffd23d',32);return}
 if(t<3.5)qbox(t,t<.3?mix(.92,1,ss(0,.3,t)):1-ss(3.3,3.5,t)*.999);
 const cnt=(x0,x1,d0=.2,d1=.9)=>Math.round(mix(x0,x1,ss(d0,d1,a)));
 if(k=='kids'){big(NF(cnt(0,700,.1,1.9)*1e6),300,pop(a-.05),'#ffd23d',112);big('de crianças',395,pop(a-.4),'#fff',72)}
 if(k=='foge'){pill('NOITE: '+cnt(0,31,2.2,4.3)+' HORAS',270,pop(a-1.9),'#5a3ad0',84);lab('noite',-.75,1.2,.9,pop(a-.6),'#a8b8ff',0);lab('dia',1.02,1.25,.5,pop(a-.9),'#ffe08a',0)}
 if(k=='seis'){big('+ de '+NF(cnt(0,60,.4,1.8)*100),300,pop(a-.3),'#ffd23d',128);big('por segundo',400,pop(a-.6),'#fff',78)}
 if(k=='dez'){big(NF(cnt(0,100,.2,1.7)*1e5),300,pop(a-.1),'#ffd23d',120);big('km/h',405,pop(a-.3),'#fff',92)}
 if(k=='dois'){pill('ATÉ A LUA: 2 min 18 s',270,pop(a-.7),'#5a3ad0',70)}
 if(k=='nave'){if(a<3.7)pill('NAVE: '+NF(cnt(0,276,.9,3.0)*10)+' °C',270,pop(a-.5),'#d8301a',84);else pill('ZÉ: 250x MAIS RÁPIDO',270,pop(a-3.75),'#ff3d5a',70)}
 if(k=='bal'){pill('+ DE 100 MIL ELEFANTES',270,pop(a-1.0),'#5a3ad0',62);big('cada um vale 20 mil',1310,pop(a-1.4),'#fff',56)}
 if(k=='noel'&&a>1.7){relo(280,300,pop(a-1.75),'NA TERRA','31:00:00','#5cf2ff');relo(800,300,pop(a-2.1),'NO TRENÓ',a>3.4?'30:59:55':'31:00:00','#ffd23d');if(a>3.7)pill('UNS 5 s MAIS NOVO',500,pop(a-3.7),'#1f9a48',58)}
 if(k=='fim'){if(a>1.15&&a<3.5)pill('SEGUE O ZÉ',270,pop(a-1.2)*(1+.03*Math.sin(t*7)),'#ff3d5a',78);if(a>=3.6)pill('CONTA NOS COMENTÁRIOS',270,pop(a-3.6),'#ff3d5a',54)}
 captions(i,t)};
window.shots=st;draw(0);window.ready=true;
