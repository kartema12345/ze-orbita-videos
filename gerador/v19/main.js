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
function captions(i,t){const g=caps[i];let c=g.find((c,j)=>t<(j<g.length-1?g[j+1][0].a:st[i+1])&&t>=c[0].a-.12);if(!c)return;const fs=82;o.font=`900 ${fs}px Poppins`;const ls=[[]];let w=0;c.forEach(q=>{const m=o.measureText(q.x+' ').width;if(w+m>900&&ls.at(-1).length){ls.push([]);w=0}ls.at(-1).push([q,m]);w+=m});const k=pop(t-c[0].a+.12);o.save();o.translate(W/2,1470);o.scale(k,k);ls.forEach((l,j)=>{let x=-(l.reduce((s,q)=>s+q[1],0)-o.measureText(' ').width)/2;l.forEach(([q,m])=>{txt(q.x,x,j*98,`900 ${fs}px Poppins`,t>=q.a-.03&&t<q.b+.03?({z:'#ffd23d',v:'#ff9a3d',s:'#8f9cc8',n:'#5cf2ff'}[L[i].w]):'#fff',18,'left');x+=m})});o.restore()}
const pv=new T.Vector3();function lab(s,x,y,z,k,c='#fff',dy=-46){if(k<=0)return;pv.set(x,y,z).project(cam);o.save();o.translate((pv.x+1)*W/2,(1-pv.y)*H/2+dy);o.scale(k,k);txt(s,0,0,'800 44px Poppins',c,12);o.restore()}
function qbox(a,k){o.save();o.translate(W/2,205);o.scale(k,k);o.shadowColor='rgba(5,3,25,.45)';o.shadowBlur=26;o.shadowOffsetY=8;o.fillStyle='#fff';o.beginPath();o.roundRect(-405,-84,810,206,42);o.fill();o.shadowColor='transparent';o.fillStyle='#ff3d5a';o.beginPath();o.roundRect(-215,-122,430,72,36);o.fill();o.textAlign='center';o.fillStyle='#fff';o.font='800 38px Poppins';o.fillText('PERGUNTA DO DIA',0,-72);o.fillStyle='#1c1440';o.font='900 52px Poppins';o.fillText('E se você desse um grito',0,22,750);o.fillText('em cada planeta?',0,90,750);o.restore()}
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
/* V19: e se voce desse um grito em cada planeta */
Object.assign(P,{mega:[[-.62,.95,.1],[-.72,1.45,.3],[.5,1.0,.42],[.2,1.3,.88],0,0],viva:[[-.66,1.25,.05],[-.72,1.75,.2],[.66,1.25,.05],[.72,1.75,.2],0,0],garg:[[-.55,.9,.3],[-.16,1.2,.55],[.55,.9,.3],[.16,1.2,.55],0,0],radio:[[-.58,.78,.06],[-.55,.5,.24],[.62,.95,.35],[.42,1.18,.72],0,0],pendura:[[-.62,.8,.1],[-.9,.7,.3],[.66,1.2,.12],[.98,1.42,.1],0,0],bate:[[-.5,1.15,.35],[-.34,1.5,.72],[.5,1.15,.35],[.34,1.5,.72],0,0]});
/* letras de blocos */
const FT={V:'10001100011000110001100010101000100',O:'01110100011000110001100011000101110',L:'10000100001000010000100001000011111',T:'11111001000010000100001000010000100',A:'01110100011000111111100011000110001',B:'11110100011000111110100011000111110',R:'11110100011000111110101001001010001',E:'11111100001000011110100001000011111',M:'10001110111010110101100011000110001','!':'00100001000010000100001000000000100'};
const cubo=new RB(.115,.115,.2,2,.022);
function pal(w,c,p=S){const g=new T.Group();p.add(g);const m=M(c,.35,{emissive:c,emissiveIntensity:.28});[...w].forEach(ch=>{const l=[];[...FT[ch]].forEach((v,i)=>{if(v=='1')l.push([(i%5-2)*.108,(3-(i/5|0))*.108,0])});const q=new T.InstancedMesh(cubo,m,l.length),d=new T.Object3D();l.forEach((e,i)=>{d.position.set(...e);d.updateMatrix();q.setMatrixAt(i,d.matrix)});q.castShadow=true;q.frustumCulled=false;g.add(q)});return g}
const W1=pal('VOLTA!',0xffc21f),W2=pal('ABRE!',0x9a2412),W3=pal('VEM!',0x5ce0ff),W4=pal('VOLTA!',0xffc21f);
/* ondas de som */
const OD=[...Array(9)].map(()=>{const q=new T.Mesh(new T.TorusGeometry(1,.035,8,48),bas(0xffffff,{transparent:true,opacity:.6,depthWrite:false}));S.add(q);return q});
const onda=(o_,d_,t,c,n=6,r0=.15,r1=.9,v=.9,op=.7)=>{for(let j=0;j<n;j++){const u=(j/n+t*v)%1,q=OD[j];q.visible=true;q.position.copy(o_).addScaledVector(d_,u);q.quaternion.setFromUnitVectors(V(0,0,1),d_.clone().normalize());q.scale.setScalar(mix(r0,r1,u));q.material.color.set(c);q.material.opacity=op*Math.sin(3.14*Math.min(1,u*1.05))}};
/* megafone, preso ao Ze, apontado para a frente dele */
const MG=new T.Group();Z.add(MG);const mgR=M(0xe8243c,.35,{side:2}),mgG=new T.LatheGeometry([[.07,0],[.09,.12],[.13,.28],[.22,.48],[.34,.62],[.35,.65]].map(([x,y])=>new T.Vector2(x,y)),36);{mgG.rotateX(Math.PI/2);const q=new T.Mesh(mgG,M(0xf6f7ff,.35,{side:2}));q.castShadow=true;MG.add(q);const r=new T.Mesh(new T.TorusGeometry(.35,.028,10,40),mgR);r.position.z=.65;r.castShadow=true;MG.add(r);const c=cy(mgR,MG);c.rotation.x=Math.PI/2;c.scale.set(.1,.14,.1);c.position.z=.02;rb(dk,.07,.26,.09,.03,0,-.2,.2,MG)}
const mg0=mgG.attributes.position.array.slice();const mole=(q,k)=>{const a=mgG.attributes.position;for(let i=0;i<a.count;i++){const x=mg0[i*3],y=mg0[i*3+1],z=mg0[i*3+2],v=z/.65;a.setXYZ(i,x*(1+.25*k*v),y-k*.62*v*v-(y<0?k*.16*v:0),z*(1-.3*k*v))}a.needsUpdate=true;MG.children[1].position.set(0,-k*.64,.65-.2*k);MG.children[1].rotation.x=k*.95};
/* radio */
const RA=new T.Group();S.add(RA);{rb(M(0x2a9d5c,.45),.3,.5,.16,.05,0,0,0,RA);rb(dk,.22,.14,.02,.02,0,-.1,.09,RA);for(let i=0;i<3;i++)rb(met,.18,.016,.02,.005,0,-.06-i*.035,.105,RA);rb(bas(0xc8ff9a),.2,.11,.02,.015,0,.12,.085,RA);link(cy(dk,RA),V(.1,.22,0),V(.1,.62,0),.022);el(redM,.1,.64,0,.04,.04,.04,RA);const c=cy(yel,RA);c.scale.set(.035,.05,.035);c.position.set(-.08,.27,0)}
/* foguete com porta e tela */
const RK=new T.Group();S.add(RK);const RKb=new T.Group();RK.add(RKb);const lat=(pts,m)=>{const q=new T.Mesh(new T.LatheGeometry(pts.map(([x,y])=>new T.Vector2(x,y)),56),m);q.castShadow=q.receiveShadow=true;RKb.add(q);return q};
const rkW=M(0xf4f6ff,.3,{side:2}),rkR=M(0xf0324a,.32,{side:2});lat([[.0,.34],[.4,.34],[.52,.5],[.62,.85],[.67,1.25],[.65,1.7],[.58,2.1]],rkW);lat([[.585,2.08],[.5,2.38],[.36,2.68],[.18,2.93],[.0,3.05]],rkR);lat([[.0,.1],[.34,.1],[.28,.36],[.0,.36]],dk);
{const q=new T.Mesh(new T.TorusGeometry(.585,.035,10,56),met);q.rotation.x=Math.PI/2;q.position.y=2.1;RKb.add(q);const s=new T.Shape();s.moveTo(0,.9);s.quadraticCurveTo(.5,.65,.52,-.12);s.lineTo(.36,-.12);s.quadraticCurveTo(.26,.14,0,.16);const g=new T.ExtrudeGeometry(s,{depth:.09,bevelEnabled:true,bevelSize:.02,bevelThickness:.02,bevelSegments:2});for(let i=0;i<4;i++){const h=new T.Group();h.rotation.y=i*Math.PI/2+Math.PI/4;const f=new T.Mesh(g,rkR);f.position.set(.5,.12,-.045);f.castShadow=true;h.add(f);RKb.add(h)}
 rb(met,.62,.92,.12,.12,0,.98,.6,RKb);rb(M(0x20243c,.9),.52,.82,.06,.09,0,.98,.65,RKb)}
const PO=new T.Group();RKb.add(PO);PO.position.set(-.27,.98,.68);{rb(rkR,.52,.82,.06,.09,.26,0,.02,PO);el(M(0x9fd8ff,.05),.26,.17,.05,.13,.13,.03,PO);el(met,.43,-.08,.07,.035,.035,.03,PO)}
const tela=(l,c,f='#0c1030',fs=92)=>canv(512,256,g=>{g.fillStyle=f;g.beginPath();g.roundRect(0,0,512,256,46);g.fill();g.strokeStyle=c;g.lineWidth=14;g.beginPath();g.roundRect(12,12,488,232,38);g.stroke();g.fillStyle=c;g.textAlign='center';l.split('|').forEach((q,i,a)=>{g.font=`900 ${fs}px Poppins`;g.fillText(q,256,128+fs*.36+(i-(a.length-1)/2)*fs*1.05,450)})});
const TL={fui:tela('TCHAU!','#5cf2ff'),ouv:tela('DIGA|A SENHA','#5cf2ff','#0c1030',80),nao:tela('QUEM É|VOCÊ?','#ff5a6a','#2a0812',84),sim:tela('OI, ZÉ!','#8aff9a','#062414',104),vou:tela('INDO!!!','#8aff9a','#062414',96),nada:tela('. . .','#5cf2ff')};
rb(met,.92,.5,.1,.06,0,1.7,.63,RKb);const TP=new T.Mesh(new T.PlaneGeometry(.84,.42),new T.MeshBasicMaterial({map:TL.fui,transparent:true,toneMapped:false}));TP.position.set(0,1.7,.695);RKb.add(TP);
/* mala aberta e roupas */
const MA=new T.Group();S.add(MA);{const m=M(0x3a7ad8,.5);rb(m,.8,.2,.5,.06,0,.1,0,MA);const t=rb(m,.8,.5,.14,.05,0,.42,-.28,MA);t.rotation.x=-.25;for(const s of[-1,1])rb(yel,.07,.52,.16,.02,s*.24,.42,-.275,MA).rotation.x=-.25;for(const s of[-1,1])rb(yel,.07,.21,.52,.02,s*.24,.1,0,MA)}
const RO=[0xff5a7a,0xffd23d,0x5ce0a0,0xffffff,0xc77bff,0xff8a3a].map((c,i)=>{const g=new T.Group();S.add(g);const m=M(c,.85);if(i%3==0){rb(m,.36,.16,.05,.03,0,.04,0,g);for(const s of[-1,1])rb(m,.13,.15,.05,.03,s*.11,-.07,0,g)}else if(i%3==1){rb(m,.13,.34,.08,.04,0,0,0,g);rb(m,.24,.12,.08,.04,.06,-.17,0,g)}else{rb(m,.3,.34,.05,.03,0,0,0,g);for(const s of[-1,1]){const q=rb(m,.18,.12,.05,.03,s*.2,.1,0,g);q.rotation.z=s*-.5}}return g});
/* Marte: regua do som */
const Ma=mk('mar');gnd(Ma,0xc8562c,1.0,7,33);rocks(Ma,0x8c3a20,10,52);mts(Ma,[0xb85a34,0x9a4526,0xd07a4a],9,12,4.5);const RG=new T.Group();Ma.add(RG);[0,2,4,6,8].forEach((n,i)=>{const x=-1.0+i*.5,y=.1;link(cy(whi,RG),V(x,0,.55),V(x,.42,.55),.018);plate(n+' m',n==8?'#ff3d5a':'#2f5ad8',.4,RG,x,.5,.56,256,150,96)});
const PEm=M(0xd8885a,1,{transparent:true,opacity:.8});const PE=[...Array(24)].map((_,i)=>el(PEm,0,0,0,.1,.1,.1,S));PE.forEach(q=>q.castShadow=false);
/* Tita: lago */
const Ti=mk('tita');gnd(Ti,0x8a5638,.7,0,29);rocks(Ti,0xd8b89a,16,77);mts(Ti,[0x7a4a38,0x94603f,0x643a30],9,25,6);{const q=new T.Mesh(new T.CircleGeometry(1,60),M(0x2c3a4c,.06,{metalness:.5}));q.rotation.x=-Math.PI/2;q.scale.set(3.6,2.1,1);q.position.set(-.6,.3,-4.6);Ti.add(q);const b=new T.Mesh(new T.RingGeometry(1,1.12,60),M(0x5f3a28,.9));b.rotation.x=-Math.PI/2;b.scale.set(3.6,2.1,1);b.position.set(-.6,.29,-4.6);Ti.add(b)}
const CRA=new T.Mesh(new T.TorusGeometry(.62,.2,12,40),M(0x6a3e28,.95));CRA.rotation.x=Math.PI/2;S.add(CRA);
/* espaco: Saturno ao fundo */
const Es=mk('esp');const sT=ptex((x,y,z)=>{const v=.5+.5*Math.sin(y*15+fb(x*2,y*4,z*2)*1.5);return lm([238,206,146],[206,158,98],v)});const SB=new T.Group();Es.add(SB);pl(sT,SB,{fog:false}).scale.set(3,2.75,3);rings(SB,[[3.7,4.5,0xcaa878,.7],[4.6,5.9,0xf0dcae,.85],[6.05,6.7,0xd0b080,.6]]).rotation.x=Math.PI/2;SB.position.set(-4.2,5.2,-24);SB.rotation.set(.42,0,.32);
/* Sol que berra e Terra de abafador */
const So=mk('sol');const soT=ptex((x,y,z)=>{const v=fb(x*3+2,y*3,z*3,5);return lm([255,110,20],[255,225,110],(v-.28)*2.3)});const SO=new T.Group();So.add(SO);const sb=new T.Mesh(new T.SphereGeometry(1.15,64,48),bas(0xffffff,{map:soT}));SO.add(sb);glow(0xff8a20,5.4,SO,0,0,-1.3,.9);const sEy=[-1,1].map(s=>{const g=new T.Group();SO.add(g);g.position.set(s*.4,.32,1.0);el(bas(0x2a0a04),0,0,0,.17,.05,.05,g);g.rotation.z=s*.45;return g});const sMo=el(bas(0x4a0a08),0,-.32,.98,.4,.34,.2,SO),sLi=el(bas(0xff7a6a),0,-.5,1.06,.24,.12,.13,SO);
const TE=new T.Group();So.add(TE);pl(earT,TE,{emissive:0x061430}).scale.setScalar(.52);{const h=new T.Mesh(new T.TorusGeometry(.6,.055,12,40,Math.PI),redM);TE.add(h);for(const s of[-1,1]){el(redM,s*.57,-.03,0,.13,.21,.21,TE);el(dk,s*.5,-.03,0,.1,.19,.19,TE)}}const TF=face(TE,.5);
const PED=rb(M(0x8a3a18,.95,{flatShading:true}),.95,2.4,.8,.2,-.25,-.14,0,S);
/* paletas */
const CF={mar:[0x8a7aa8,0xf0b088,0,0,0xffe8d0,3.3,-3.4,6,5,0xffe0d0,0xb0603a,1.0,.3],ven:[0xf09a30,0xffcf6a,0,0,0xffe0a0,3.0,-3,6,4.5,0xffd890,0xc05a20,1.2,.3],tita:[0x5a3a86,0xffb878,0,0,0xffe2b0,2.9,-3.6,5.5,5,0xffd0a8,0x5a4a7a,1.05,.3],esp:[0x04030f,0x18103e,2.0,.9,0xfff4e4,3.1,-3.5,4,5,0xa8b4ff,0x30286a,.9,.28],sol:[0x080414,0x2a0e2a,2.0,.7,0xffd0a0,3.0,0,4.5,4,0xffc8a0,0x40204a,.9,.3]};
const SH=[
{s:'mar',k:'fuga',c:[.1,1.7,8.9,0,1.95,0],d:[0,1.75,8.0,0,2.05,0],p:'panic',x:'shock',nN:1},
{s:'mar',k:'grita',c:[-.5,1.95,7.4,.05,1.7,0],d:[-.2,1.9,6.6,.05,1.7,0],p:'mega',x:'worry',N:[-.72,2.45,.3,.8]},
{s:'mar',k:'volta',c:[-.4,1.7,8.4,.1,1.75,0],d:[.1,1.7,7.8,.1,1.75,0],p:'mega',x:'angry',nN:1},
{s:'mar',k:'oito',c:[.4,2.0,8.8,0,1.05,0],d:[.1,1.9,8.2,0,1.05,0],p:'mega',x:'worry',N:[.55,2.5,.2,.72]},
{s:'mar',k:'longe',c:[.5,.9,5.8,.05,2.15,0],d:[.3,.85,5.4,.05,2.25,0],p:'cheeks',x:'shock',nN:1},
{s:'mar',k:'rouca',c:[-.4,1.9,7.6,0,1.65,0],d:[0,1.85,7.0,0,1.65,0],p:'mega',x:'worry',N:[.75,2.75,.3,.72]},
{s:'ven',k:'pousou',c:[-.3,1.9,9.0,.05,1.75,0],d:[.1,1.85,8.4,.05,1.75,0],p:'viva',x:'happy',nN:1},
{s:'ven',k:'abre',c:[.3,1.75,8.8,.05,1.6,0],d:[0,1.7,8.2,.05,1.6,0],p:'mega',x:'happy',nN:1},
{s:'ven',k:'ogro',c:[.2,1.75,5.2,0,1.62,0],d:[0,1.72,4.5,0,1.62,0],p:'garg',x:'shock',nN:1},
{s:'ven',k:'cordas',c:[.3,1.9,8.2,0,1.9,0],d:[0,1.85,7.8,0,1.9,0],p:'garg',x:'worry',N:[.72,1.75,.5,.78]},
{s:'ven',k:'trancou',c:[-.5,1.7,7.6,.05,1.45,0],d:[-.1,1.65,6.8,.05,1.45,0],p:'shrug',x:'worry',nN:1},
{s:'tita',k:'corre',c:[.3,1.9,8.0,0,1.65,0],d:[0,1.85,7.2,0,1.65,0],p:'band2',x:'angry',N:[-.72,2.75,.2,.75]},
{s:'tita',k:'vem',c:[-.3,1.8,8.4,0,1.75,0],d:[0,1.75,7.8,0,1.75,0],p:'mega',x:'happy',nN:1},
{s:'tita',k:'demais',c:[.5,2.1,9.2,0,1.65,0],d:[.1,2.0,8.6,0,1.65,0],p:'panic',x:'shock',N:[-.72,2.9,.3,.75]},
{s:'esp',k:'quase',c:[-.4,1.7,8.4,0,1.8,0],d:[0,1.7,7.8,0,1.8,0],p:'pendura',x:'worry',nN:1},
{s:'esp',k:'mudo',c:[.2,1.8,6.6,0,1.7,0],d:[0,1.8,8.8,0,1.7,0],p:'panic',x:'shock',nN:1},
{s:'esp',k:'nada',c:[.4,1.9,8.2,0,1.7,0],d:[0,1.85,7.6,0,1.7,0],p:'mega',x:'worry',N:[.72,2.85,.3,.75]},
{s:'esp',k:'ue',c:[-.1,1.8,5.2,0,1.72,0],d:[0,1.78,4.7,0,1.72,0],p:'shrug',x:'flat',nN:1},
{s:'esp',k:'radio',c:[.2,1.85,8.0,0,1.75,0],d:[0,1.8,7.4,0,1.75,0],p:'radio',x:'flat',N:[-.72,2.75,.3,.75]},
{s:'esp',k:'tempo',c:[.1,1.8,5.8,.05,1.72,0],d:[0,1.78,5.0,.05,1.72,0],p:'radio',x:'shock',nN:1},
{s:'sol',k:'sol',c:[-.2,2.0,9.4,0,1.85,0],d:[.1,1.95,8.8,0,1.85,0],N:[.8,.95,.6,.62]},
{s:'esp',k:'fim',c:[.3,1.85,8.2,0,1.75,0],d:[0,1.8,7.2,0,1.75,0],p:'radio',x:'smug',N:[-.78,2.6,.2,.68]}];
P.band2=[[-.62,.85,.3],[-.35,1.1,.6],[.62,.85,-.2],[.72,.6,-.35],0,0];
const st=L.map((l,i)=>i?l.t-.12:0);st.push(D.frames/D.fps);
const painel=(y,k,tit,f,am,c,t)=>{if(k<=0)return;o.save();o.translate(W/2,y);o.scale(k,k);o.fillStyle='rgba(13,10,44,.92)';o.strokeStyle=c;o.lineWidth=7;o.beginPath();o.roundRect(-430,-78,860,156,34);o.fill();o.stroke();o.textAlign='left';o.fillStyle=c;o.font='900 50px Poppins';o.fillText(tit,-400,18);o.beginPath();o.lineWidth=11;o.lineCap='round';for(let x=0;x<=440;x+=4){const yy=Math.sin(x*f-t*(f*260))*am*Math.sin(Math.PI*x/440)**.4;o[x?'lineTo':'moveTo'](-40+x,yy)}o.strokeStyle='#fff';o.stroke();o.restore()};
/* FRAME */
const verde=new T.Color(0x7ab84a),pele=new T.Color(0xc17a49),nz0=new T.Color(0xb06838),ck0=new T.Color(0xe0805a);
window.draw=(f,cover)=>{const t=f/D.fps;let i=0;while(i<SH.length-1&&t>=st[i+1])i++;const s=SH[i],a=t-st[i],du=st[i+1]-st[i],u=cl(a/du),k=s.k,sc=s.s,env=(D.env[f]||0)*.6+(D.env[f+1]||0)*.4,e=u*(1.6-.6*u),is=(...l)=>l.includes(k);
 for(const n in sets)sets[n].visible=n==sc;const wz=L[i].w!='n',on=t>=L[i].t-.03&&t<L[i].t+L[i].d,talkZ=wz&&on,talkN=!wz&&on;
 const cp=s.c.map((v,j)=>mix(v,s.d[j],e)),po=V(cp[0],cp[1],cp[2]),lo=V(cp[3],cp[4],cp[5]);if(cover){po.y+=.42;lo.y+=.42}po.sub(lo).multiplyScalar(1.1).add(lo);po.lerp(lo,.12*Math.exp(-a*7)*(i?1:0));if(k=='cordas'){const q=ss(3.9,4.8,a)*.4;lo.y-=q*1.1;po.y-=q;po.lerp(lo,q*.8)}
 let sk={fuga:.022,volta:.02*env,abre:.03*env,sol:.028}[k]||0;const bat=1.62;if(k=='vem')sk=a>1.1?.02+.03*ss(1.1,2.6,a):0;if(k=='demais')sk=.11*Math.exp(-a*5);if(k=='trancou')sk=a>2.2?.03:0;if(k=='oito')sk=.05*Math.exp(-Math.max(0,a-.85)*6)*(a>.85?1:0);
 po.x+=Math.sin(t*61)*sk+Math.sin(t*.9)*.03;po.y+=Math.cos(t*53)*sk+Math.sin(t*.7)*.02;cam.position.copy(po);cam.up.set(sc=='esp'?Math.sin(t*.8)*.06:0,1,0);cam.lookAt(lo);cam.updateMatrixWorld();sky.position.copy(cam.position);
 const c=CF[sc];U.a.value.set(c[0]);U.b.value.set(c[1]);U.s.value=c[2];U.n.value=c[3];U.t.value=t;U.be.value=0;key.color.set(c[4]);key.intensity=c[5];key.position.set(c[6],c[7],c[8]);key.target.position.set(0,1,0);hemi.color.set(c[9]);hemi.groundColor.set(c[10]);hemi.intensity=c[11];S.environmentIntensity=c[12];S.fog=sc=='ven'?new T.Fog(0xffc060,9,46):sc=='mar'?new T.Fog(0xeeb08c,16,60):sc=='tita'?new T.Fog(0xe8a07c,14,46):null;rim.color.set(sc=='ven'?0xffc070:0x9ab0ff);rim.intensity=2;lamp.intensity=.3;nl.distance=3;
 for(const q of[...FL_,...FM,...OD,...RO,...PE,W1,W2,W3,W4,RK,MA,RA,CRA,duck,PED])q.visible=false;FOG.intensity=0;RG.visible=is('oito');is0=k=='fuga';scf.visible=is('grita');
 /* ze */
 Z.visible=!!s.p;N.visible=!s.nN&&!cover;if(N.visible){N.position.set(...s.N.slice(0,3));N.scale.setScalar(s.N[3])}
 Z.position.set(0,.02,0);Z.rotation.set(0,0,0);Z.scale.setScalar(1);let ry=0;
 if(k=='fuga'){Z.position.set(-.5,.02+Math.abs(Math.sin(a*9))*.08,.3)}
 if(is('grita','volta','rouca','nada'))ry=.95;if(k=='grita')Z.position.x=.0;if(k=='volta')Z.position.set(-.62,.02,0);if(k=='rouca')Z.position.x=-.55;
 if(k=='oito'){Z.position.set(-1.05,.02,-.4);Z.scale.setScalar(.82);ry=1.1}
 if(k=='longe')Z.position.set(-.25,.02,0);
 if(k=='pousou')Z.position.set(-.6,.02+Math.abs(Math.sin(a*8))*.16,.5);if(k=='abre'){Z.position.set(-.72,.02,.55);ry=.95}
 if(k=='cordas'){const q=ss(3.75,4.15,a);Z.position.set(-.25,mix(.37,1.06,q),0);PED.visible=q>0;PED.position.y=-.14-1.1*(1-q);Z.scale.setScalar(mix(.82,.34,q))}
 if(k=='trancou'){Z.position.set(-.62,.02,.9);Z.scale.setScalar(.92);ry=a>1.2&&a<2.25?.75:0}
 if(k=='corre'){Z.position.set(.12,.02+Math.abs(Math.sin(t*11))*.13,0);Z.rotation.z=Math.sin(t*11)*.05}
 if(k=='vem'){const q=ss(1.35,1.6,a);Z.position.set(-.45,.02+q*Math.abs(Math.sin(t*13))*.12,.6);ry=.9*(1-q)}
 if(k=='demais'){Z.position.set(-.62,.02,.75)}
 if(k=='quase'){Z.position.set(-.5,.62+.05*Math.sin(t*3),.35);Z.rotation.z=.22+.12*Math.sin(t*4);if(a>1.6){const q=(a-1.6)/.5;Z.position.x-=q*.5;Z.position.y-=q*.35;Z.rotation.z-=q*.5}}
 if(k=='mudo'){Z.position.set(-.1,.75-.1*u,mix(1.4,-.8,u));Z.rotation.z=-.5+a*1.0}
 if(k=='nada'){Z.position.set(-.42,.12+.07*Math.sin(t*1.7),0);Z.rotation.z=.1*Math.sin(t*1.1)}
 if(is('ue','radio','tempo','fim')){Z.position.y=.06+.06*Math.sin(t*1.8);Z.rotation.z=.06*Math.sin(t*1.2);if(k=='radio')Z.position.x=.05;if(k=='fim')Z.position.x=-.3}
 Z.rotation.y=ry;const dir=V(Math.sin(ry),0,Math.cos(ry)),boca=V(0,1.62,.9).multiplyScalar(Z.scale.x).applyAxisAngle(UP,ry).add(Z.position);
 /* foguete */
 let fl=0;const rk=(x,y,z,sz,rx=0,rz=0,yy=0)=>{RK.visible=true;RK.position.set(x,y,z);RK.scale.setScalar(sz);RK.rotation.set(rx,yy,rz)};PO.rotation.y=0;
 if(k=='fuga'){const y=1.15+a*.28+a*a*.22;rk(.72,y,-1.2,.82,0,-.12+.03*Math.sin(t*13));PO.rotation.y=-1.9+.3*Math.sin(t*9);TP.material.map=TL.fui;fogo(0,40,.7,y+.02,-1.15,.62,-1.3,t,1);fogo(40,22,.72,y+.08,-1.0,.34,-.6,t+.3,1);fumo(.55,.05,-1.3,t,.7,2.6);FOG.position.set(.5,y-.5,.2);FOG.color.set(0xff8a30);FOG.intensity=7+2*Math.sin(t*23)}
 if(k=='longe'){rk(1.05+.1*u,4.9+.7*u,-6,.42*(1-.3*u),0,-.2);TP.material.map=TL.fui;fogo(0,20,1.0,4.72+.7*u,-6,.32,-1.1,t,1);fumo(.95,2.9+.6*u,-6.2,t,.35,.9)}
 if(sc=='ven'&&!is('ogro','cordas')){let y=.0,x=.62,z=-.5;TP.material.map=k=='trancou'?TL.nao:TL.ouv;if(k=='trancou'){z=-.35;if(a>2.2){y=(a-2.2)**2*2.6;fogo(0,30,x,y-.05,z+.5,.55,-.6,t,1);fumo(x,.1,z+.3,t,.6,2.2)}}rk(x,y,z,.95,0,(k=='abre'?.02*env*Math.sin(t*40):0))}
 if(k=='vem'&&a>1.25){const q=cl((a-1.25)/(du-1.25)),v=Math.pow(q,1.45);TP.material.map=TL.vou;const x=mix(.95,.35,v),y=mix(4.3,2.0,v),z=mix(-30,2.2,v);rk(x,y,z,.95,1.25,.0,0);RK.rotation.z=Math.sin(t*6)*.1;fogo(0,30,x+.02,y+.5,z-2.4,.9,1.0,t,1)}
 if(k=='demais'){rk(.62,2.72+.05*Math.exp(-a*3)*Math.sin(a*40),-.4,.95,Math.PI-.0,.13,0);RK.rotation.set(0,0,Math.PI-.16+.06*Math.exp(-a*2.5)*Math.sin(a*22));TP.material.map=TL.sim;PO.rotation.y=-1.2;CRA.visible=true;CRA.position.set(.55,.06,-.3);fumo(1.0,2.75,-.5,t,.5,1);if(a<.9)PE.forEach((q,j)=>{const v=a/.9,n=j*.2618;q.visible=true;q.position.set(.55+Math.cos(n)*(.4+1.3*v),.1+Math.sin(v*3.1)*(.5+h2(j,1)),-.1+Math.sin(n)*(.3+.9*v));q.scale.setScalar((.12+.12*h2(j,2))*(1-v))})}
 if(k=='quase'){rk(.62,.85,-.45,.92,0,-.1+.03*Math.sin(t*3));TP.material.map=TL.sim;PO.rotation.y=-1.9;fogo(0,30,.6,.95,-.45,.6,-1.0,t,1)}
 if(k=='mudo'){rk(mix(.8,1.0,u),mix(1.9,3.2,u),mix(-3,-9,u),.8,0,-.5);TP.material.map=TL.nada;}
 if(k=='radio'){rk(.75,1.75+.05*Math.sin(t*2),-3.2,.72,0,-.12);TP.material.map=a>1.2?TL.sim:TL.nada}
 if(is('tempo','fim')){const q=k=='tempo'?ss(0,.9,a):1;rk(k=='fim'?.7:mix(1.8,.85,q),.35+.05*Math.sin(t*2),-1.6,.92,0,-.06);TP.material.map=TL.sim;PO.rotation.y=-1.9*ss(.3,.9,k=='fim'?1:a)}
 /* mala e roupas */
 if(k=='fuga'){MA.visible=true;MA.position.set(.42,.02,.75);MA.rotation.y=-.3;RO.forEach((q,j)=>{const v=(j/6+t*.42)%1;q.visible=true;q.position.set(.55+Math.sin(j*2.4)*(.25+.5*v),.45+v*2.0,.45-.7*v+.15*Math.cos(j));q.rotation.set(t*2+j,t*1.4+j*2,t+j);q.scale.setScalar(Math.min(1,v*6)*Math.min(1,(1-v)*6))})}
 /* megafone e letras */
 MG.visible=is('grita','volta','oito','rouca','abre','ogro','nada')||(k=='vem'&&a<1.45);MG.position.set(0,1.6,.52);MG.rotation.set(-.12,0,0);MG.scale.setScalar(1);let ml=k=='abre'?.15+.75*u:k=='ogro'?1:0;if(k=='ogro'){MG.position.set(.62,.95,.55);MG.rotation.set(.1,.6,-.3)}mole(0,ml);
 if(k=='volta'){W1.visible=true;W1.children.forEach((q,j)=>{const v=cl((a-.42-j*.075)/.55),y=boca.y+.02+.95*Math.sin(j*.55+.2)*v;q.visible=v>0;q.position.set(mix(boca.x+.35,(j-2.5)*.4,v),mix(boca.y,3.0-.05*(j-2.5)**2,v)+.03*Math.sin(t*20+j),mix(.45,.3,v));q.rotation.set(0,-.12,Math.sin(t*14+j)*.08);q.scale.setScalar((.25+.45*v)*(.95+.14*env))});onda(boca.clone().addScaledVector(dir,.3),dir.clone().multiplyScalar(1.6).add(V(0,.7,0)),t,0xffe9a0,7,.2,1.0,1.4,.75*(on?1:.3))}
 if(k=='oito'){W1.visible=true;W1.children.forEach((q,j)=>{const x1=-.32+j*.27,t0=.12+j*.13,v=cl((a-t0)/.5),g_=cl((a-t0-.45)/.42),y=mix(1.55,2.15-.05*j,v);q.visible=v>0;const yb=.3;q.position.set(mix(-.55,x1,v),mix(y,yb,g_*g_),.95+.05*(j%2));q.rotation.set(-g_*1.15,0,(j%2?1:-1)*g_*.5);q.scale.setScalar(.62*(1-.12*g_));if(g_>=1){const w=cl((a-t0-.87)/.5);for(let m=0;m<4;m++){const p=PE[j*4+m];p.visible=w<1;p.position.set(x1+(m-1.5)*.12*(1+2*w),.12+.25*Math.sin(w*3),1.05);p.scale.setScalar(.09*(1-w))}}})}
 if(k=='rouca'){W1.visible=true;W1.children.forEach((q,j)=>{const v=((a*.7+j/6)%1);q.position.set(boca.x+.42+.5*v,boca.y-.05-1.25*v*v,boca.z-.1+.2*v);q.rotation.set(0,0,-v*4+j);q.scale.setScalar(.26*(1-.4*v));q.visible=on})}
 if(k=='abre'){W2.visible=true;W2.children.forEach((q,j)=>{const v=cl((a-.55-j*.1)/.6);q.visible=v>0;q.position.set(mix(boca.x+.35,(j-2)*.45,v),mix(boca.y,3.0-.04*(j-2)**2,v)+.03*Math.sin(t*9+j),mix(.95,.6,v));q.rotation.set(0,0,Math.sin(t*7+j)*.1);q.scale.set(.68*v+.1,(.8*v+.1)*(1+.12*env),1.4)});onda(boca.clone().addScaledVector(dir,.3),dir.clone().multiplyScalar(1.3),t,0xff7a30,5,.2,.75,.7,.8*(on?1:.3))}
 if(k=='vem'){W3.visible=a<2.0;W3.children.forEach((q,j)=>{const v=cl((a-.3-j*.09)/.5),z=cl((a-1.0)/.9);q.visible=v>0;q.position.set(mix(boca.x+.3,(j-1.5)*.5,v)*(1-.3*z),mix(boca.y,2.85,v)+z*.8,mix(1.1,.8,v)-z*14);q.rotation.z=Math.sin(t*9+j)*.12;q.scale.setScalar(.2+.75*v)});if(a<1.4)onda(boca.clone().addScaledVector(dir,.3),dir.clone().multiplyScalar(2.4).add(V(0,.5,-1)),t,0x9af0ff,7,.2,1.3,1.1,.8)}
 if(k=='demais')onda(V(-.62,1.65,.4),V(.0,.6,-9),t,0xbff4ff,8,.2,2.6,.45,.5);
 if(k=='nada'){W4.visible=true;W4.children.forEach((q,j)=>{const v=ss(.1+j*.05,.4+j*.05,a);q.position.set(boca.x+.28+.13*(j%2)+.03*Math.sin(t*31+j*2),boca.y+.42-j*.17+.02*Math.cos(t*37+j),.75+.05*j);q.rotation.set(0,-.3,Math.sin(j*4)*.7+Math.sin(t*33+j)*.05);q.scale.setScalar(.42*v+.001)})}
 /* radio */
 if(is('radio','tempo','fim')){RA.visible=true;const h=V(.42,1.38,.82).applyEuler(Z.rotation).add(Z.position);RA.position.copy(h);RA.rotation.set(0,-.2,Z.rotation.z-.08+.05*Math.sin(t*5));RA.scale.setScalar(k=='radio'?1.0*(pop(a-.05)||.01):.95);if(k=='radio'||k=='fim')onda(h.clone().add(V(.1,.6,0)),k=='fim'?V(.35,.7,-1.6):V(.35,1.6,-3.4),t,0x9aff9a,6,.06,.55,.9,k=='fim'?.45:.8)}
 /* Sol */
 if(sc=='sol'){const b=.55+.45*env,q=ss(1.0,1.5,a);SO.position.set(Math.sin(t*47)*.012,2.75,0);SO.scale.setScalar(.98+.05*env);sb.rotation.y=t*.12;sMo.scale.set(.36+.06*b,.1+.3*q*b,.2);sLi.scale.set(.24,.03+.09*q*b,.13);sLi.position.y=-.34-.2*q*b;TE.position.set(-.5+Math.sin(t*41)*.02*q,.98+Math.cos(t*37)*.015*q,.7);TE.rotation.set(0,.12,.08*Math.sin(t*5));if(q>0)onda(V(-.05,2.3,1.1),V(-.45,-1.2,1.3),t,0xfff0b0,7,.25,.8,1.0,.75*q);FOG.position.set(0,1.9,2);FOG.color.set(0xff9a40);FOG.intensity=5}
 /* patinho: no lago de Tita */
 if(is('corre')){duck.visible=true;duck.position.set(-1.35+.02*Math.sin(t),.42+.02*Math.sin(t*3),-3.6);duck.rotation.set(0,-.5,.05*Math.sin(t*2));duck.scale.setScalar(1.05)}
 if(Z.visible){const vz=sc=='ven'?(k=='pousou'?0:k=='abre'?ss(.5,1.4,a):1):0;skin.color.copy(pele).lerp(verde,vz*.8);nose.material.color.copy(nz0).lerp(verde,vz*.7);ckM.color.copy(ck0).lerp(verde,vz*.6);
  let x=E_[s.x||'flat'],p=P[s.p||'idle'];if(k=='volta'&&!on)x=E_.worry;if(k=='longe'&&u>.55)p=P.panic;if(k=='trancou'){if(a>1.2){p=P.bate;x=E_.angry}if(a>2.25){p=P.panic;x=E_.shock}}if(k=='vem'&&a>1.45){p=P.panic;x=E_.shock}if(k=='quase'&&a>1.6){p=P.panic;x=E_.shock}if(k=='radio'&&a>1.6)x=E_.angry;if(k=='tempo'&&u>.6)x=E_.angry;if(k=='fim'){if(a>1.1)x=E_.happy;if(a>4.2)p=P.radio}if(k=='nada'&&u>.5)x=E_.flat;
  const en=ss(0,.16,a);p=p.map((q,j)=>Array.isArray(q)?q.map((v,m)=>mix(P.idle[j][m],v,i==0?1:.35+.65*en)):q);if(k=='trancou'&&a>1.2&&a<2.25)p=p.map((q,j)=>j==1||j==3?[q[0],q[1],q[2]+.12*Math.sin(t*26+j)]:q);
  arms(p,t,is('fuga','vem'));AR.forEach(A=>{A.sh.position.x=A.s*.34});
  const b_=Math.sin(t*2.4)*.012;body.scale.set(1-b_*.5,1+b_,1);HD.position.y=1.72+b_*1.5+(talkZ?env*.03:0);
  const lk={fuga:[.7,.75],grita:[-.6,.35],volta:[.2,.3],oito:[.3,-.2],longe:[.9,1.3],rouca:[.2,-.5],pousou:[.8,.15],abre:[.2,.3],ogro:[0,-.3],cordas:[.6,.3],trancou:a<1.2?[.0,-.1]:[.4,.4],corre:[Math.sin(t*5)*.2,.1],vem:a>1.45?[.6,.4]:[.1,.4],demais:[.8,.5],quase:[.8,.7],mudo:[.2,.2],nada:[.2,-.1],ue:[Math.sin(a*2.2)*.8,.25],radio:a>1.0?[.4,-.5]:[-.6,.5],tempo:u<.5?[.4,-.5]:[0,.1],fim:a<1.1?[-.9,.5]:[0,.05]}[k]||[0,0];
  HD.rotation.set(-lk[1]*.2+(talkZ?Math.sin(t*6)*.025:0),lk[0]*.4+Math.sin(t*1.1)*.03,Math.sin(t*1.7)*.03);
  const solto=sc=='esp',cor=k=='corre'||(k=='vem'&&a>1.45);LG.forEach(l=>{const w=cor?Math.sin(t*13+(l.s>0?0:3.14)):0,b=solto?.1*Math.sin(t*2.1+l.s):0;l.b.position.set(l.s*(.21+(solto?.05:0)),.09+Math.max(0,w)*.22-(solto?.04:0),.07+w*.16+b);link(l.a,V(l.s*.18,.55,0),V(l.b.position.x,l.b.position.y+.07,l.b.position.z-.05),.145);l.b.rotation.x=solto?.35:-w*.4});
  const bl=(t*.37+.13)%1<.045||(t*.61+.4)%1<.03?.1:1;eyes.forEach(([g,q])=>{g.scale.y=x.e*(i==0&&a<.3?1:bl);g.scale.x=mix(1,x.e,.5);q.position.set(lk[0]*.045,cl(lk[1],-1,1)*.045,0)});brows.forEach((q,j)=>{const m=j?1:-1;q.position.y=.215+x.b+(talkZ?env*.012:0);q.rotation.z=Math.PI/2+m*x.r});
  const gr=(k=='mudo')?1.35:1;mouth(x.w*(talkZ?1-env*.18:1)*gr,k=='mudo'?-.01:x.s,talkZ?(.012+env*.12)*gr+(k=='mudo'?.07:0):x==E_.shock?.07:x==E_.happy?.05:0);cheek.forEach(q=>q.visible=false)}
 if(N.visible){nl.intensity=.4;N.position.y+=Math.sin(t*2.3)*.045;N.lookAt(cam.position.x*.6,cam.position.y,cam.position.z);N.rotation.z+=Math.sin(t*1.9)*.07+(k=='fim'&&a<1.2?.25*Math.sin(t*24):0);cyan.color.set(k=='fim'&&a<1.6?0xff4a5a:0x4df3ff);nb.forEach((q,j)=>{const v=talkN?.02+env*.075*(.5+.5*Math.sin(t*31+j*1.7)):.012;q.scale.set(.02,v,.012)});const q=(t*.43)%1<.04?.15:1;ne.forEach(m=>m.scale.y=.045*q)}else nl.intensity=0;nl.position.set(0,0,.5);
 R.render(S,cam);o.drawImage(R.domElement,0,0,W,H);
 const vg=o.createRadialGradient(W/2,H*.45,H*.3,W/2,H*.5,H*.72);vg.addColorStop(0,'rgba(5,3,25,0)');vg.addColorStop(1,'rgba(5,3,25,.34)');o.fillStyle=vg;o.fillRect(0,0,W,H);
 if(cover){txt(cover[0],W/2,300,`900 ${cover[2]||140}px Poppins`,'#fff',30);txt(cover[1],W/2,465,`900 ${cover[3]||150}px Poppins`,'#ffd23d',32);return}
 if(t<3.5)qbox(t,t<.3?mix(.92,1,ss(0,.3,t)):1-ss(3.3,3.5,t)*.999);
 const cnt=(x0,x1,d0=.2,d1=.9)=>Math.round(mix(x0,x1,ss(d0,d1,a)));
 if(k=='oito')pill('SOM: FALHA EM UNS 8 m',270,pop(a-1.3),'#ff3d5a',64);
 if(k=='rouca')pill('MARTE: VOZ BAIXINHA',270,pop(a-.4),'#c8502a',66);
 if(k=='cordas'){if(a<3.75){painel(270,pop(a-.25),'NA TERRA',.115,40,'#5cf2ff',t);painel(450,pop(a-.9),'EM VÊNUS',.062,48,'#ffb03d',t)}else pill('VOZ GROSSA, ZÉ MINI',270,pop(a-3.8),'#d8701a',66)}
 if(k=='corre')pill('TITÃ, LUA DE SATURNO',270,pop(a-.3),'#5a3ad0',62);
 if(k=='demais')pill('EM TITÃ, O SOM VAI LONGE',270,pop(a-.5),'#5a3ad0',56);
 if(k=='mudo')pill('SOM: ZERO',270,pop(a-.02),'#2a2f55',84);
 if(k=='nada')pill('SEM AR, SEM SOM',270,pop(a-.4),'#2a2f55',72);
 if(k=='radio')pill('RÁDIO NÃO PRECISA DE AR',270,pop(a-.4),'#1f9a48',56);
 if(k=='sol'&&a>1.6){pill('SE O SOM VIAJASSE NO ESPAÇO',190,pop(a-1.6),'#2a2f55',48);big('~'+cnt(0,100,2.6,4.2)+' dB',345,pop(a-2.4),'#ffd23d',128)}
 if(k=='fim'){if(a>1.0&&a<3.75)pill('SEGUE O ZÉ',270,pop(a-1.05)*(1+.03*Math.sin(t*7)),'#ff3d5a',78);if(a>=3.85)pill('CONTA NOS COMENTÁRIOS',270,pop(a-3.85),'#ff3d5a',54)}
 captions(i,t)};
window.shots=st;draw(0);window.ready=true;
