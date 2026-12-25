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
function qbox(a,k){o.save();o.translate(W/2,205);o.scale(k,k);o.shadowColor='rgba(5,3,25,.45)';o.shadowBlur=26;o.shadowOffsetY=8;o.fillStyle='#fff';o.beginPath();o.roundRect(-405,-84,810,206,42);o.fill();o.shadowColor='transparent';o.fillStyle='#ff3d5a';o.beginPath();o.roundRect(-215,-122,430,72,36);o.fill();o.textAlign='center';o.fillStyle='#fff';o.font='800 38px Poppins';o.fillText('PERGUNTA DO DIA',0,-72);o.fillStyle='#1c1440';o.font='900 52px Poppins';o.fillText('E se você pegasse uma colher',0,22,750);o.fillText('de estrela de nêutrons?',0,90,750);o.restore()}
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
/* foguete com porta e tela */
const RK=new T.Group();S.add(RK);const RKb=new T.Group();RK.add(RKb);const lat=(pts,m)=>{const q=new T.Mesh(new T.LatheGeometry(pts.map(([x,y])=>new T.Vector2(x,y)),56),m);q.castShadow=q.receiveShadow=true;RKb.add(q);return q};
const rkW=M(0xf4f6ff,.3,{side:2}),rkR=M(0xf0324a,.32,{side:2});lat([[.0,.34],[.4,.34],[.52,.5],[.62,.85],[.67,1.25],[.65,1.7],[.58,2.1]],rkW);lat([[.585,2.08],[.5,2.38],[.36,2.68],[.18,2.93],[.0,3.05]],rkR);lat([[.0,.1],[.34,.1],[.28,.36],[.0,.36]],dk);
{const q=new T.Mesh(new T.TorusGeometry(.585,.035,10,56),met);q.rotation.x=Math.PI/2;q.position.y=2.1;RKb.add(q);const s=new T.Shape();s.moveTo(0,.9);s.quadraticCurveTo(.5,.65,.52,-.12);s.lineTo(.36,-.12);s.quadraticCurveTo(.26,.14,0,.16);const g=new T.ExtrudeGeometry(s,{depth:.09,bevelEnabled:true,bevelSize:.02,bevelThickness:.02,bevelSegments:2});for(let i=0;i<4;i++){const h=new T.Group();h.rotation.y=i*Math.PI/2+Math.PI/4;const f=new T.Mesh(g,rkR);f.position.set(.5,.12,-.045);f.castShadow=true;h.add(f);RKb.add(h)}
 rb(met,.62,.92,.12,.12,0,.98,.6,RKb);rb(M(0x20243c,.9),.52,.82,.06,.09,0,.98,.65,RKb)}
const PO=new T.Group();RKb.add(PO);PO.position.set(-.27,.98,.68);{rb(rkR,.52,.82,.06,.09,.26,0,.02,PO);el(M(0x9fd8ff,.05),.26,.17,.05,.13,.13,.03,PO);el(met,.43,-.08,.07,.035,.035,.03,PO)}
const tela=(l,c,f='#0c1030',fs=92)=>canv(512,256,g=>{g.fillStyle=f;g.beginPath();g.roundRect(0,0,512,256,46);g.fill();g.strokeStyle=c;g.lineWidth=14;g.beginPath();g.roundRect(12,12,488,232,38);g.stroke();g.fillStyle=c;g.textAlign='center';l.split('|').forEach((q,i,a)=>{g.font=`900 ${fs}px Poppins`;g.fillText(q,256,128+fs*.36+(i-(a.length-1)/2)*fs*1.05,450)})});
const TL={fui:tela('TCHAU!','#5cf2ff'),ouv:tela('DIGA|A SENHA','#5cf2ff','#0c1030',80),nao:tela('QUEM É|VOCÊ?','#ff5a6a','#2a0812',84),sim:tela('OI, ZÉ!','#8aff9a','#062414',104),vou:tela('INDO!!!','#8aff9a','#062414',96),nada:tela('. . .','#5cf2ff')};
rb(met,.92,.5,.1,.06,0,1.7,.63,RKb);const TP=new T.Mesh(new T.PlaneGeometry(.84,.42),new T.MeshBasicMaterial({map:TL.fui,transparent:true,toneMapped:false}));TP.position.set(0,1.7,.695);RKb.add(TP);
/* V20: e se voce pegasse uma colher de estrela de neutrons */
Object.assign(P,{puxa:[[-.5,.85,.42],[.1,.8,.68],[.62,.86,.34],[.32,.86,.68],0,0],xic:[[-.58,.78,.06],[-.55,.5,.24],[.62,.95,.35],[.36,1.12,.74],0,0],medal:[[-.58,.86,.3],[-.25,.7,.58],[.58,.86,.3],[.25,.7,.58],0,0],ergue:[[-.66,1.25,.2],[-.42,1.05,.7],[.66,1.0,.2],[.42,1.05,.7],0,0],espeto:[[-.58,.78,.06],[-.5,.52,.26],[.66,1.0,.2],[.72,1.2,.55],0,0],agarra:[[-.7,1.15,.05],[-.98,1.42,.1],[.6,1.2,.2],[.5,1.6,.4],0,0],aperta:[[-.44,.95,.36],[-.2,1.05,.55],[.44,.95,.36],[.2,1.05,.55],0,0]});
const ouro=M(0xffc531,.25,{metalness:.45,emissive:0x6a4400,emissiveIntensity:.5});
/* medalha do Ze */
const MD=new T.Group();body.add(MD);{for(const s of[-1,1])link(cy(ouro,MD),V(s*.27,1.13,.2),V(s*.03,.8,.44),.017);const q=cy(ouro,MD);q.rotation.x=Math.PI/2;q.scale.set(.125,.035,.125);q.position.set(0,.7,.445);const s=new T.Shape();for(let i=0;i<10;i++){const a=i*Math.PI/5+Math.PI/2,r=i%2?.036:.085;s[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}const m=new T.Mesh(new T.ExtrudeGeometry(s,{depth:.012,bevelEnabled:false}),M(0xfff2b0,.3,{emissive:0xffd040,emissiveIntensity:.35}));m.position.set(0,.7,.465);MD.add(m)}
/* estrela de neutrons */
const nsT=ptex((x,y,z)=>{const v=fb(x*3+2,y*3,z*3,5),w=fb(x*9,y*9+4,z*9,3);return lm([96,150,255],[236,248,255],(v-.3)*2.4+(w-.45)*.7)});
const astro=(p,gs=1)=>{const g=new T.Group();p.add(g);const b=new T.Mesh(SG,bas(0xffffff,{map:nsT}));g.add(b);g.userData.b=b;g.userData.f=face(g,1);const m=bas(0x14206a);g.userData.br=[-1,1].map(s=>{const q=el(m,s*.3,.42,.9,.16,.035,.04,g);q.rotation.z=s*.45;q.castShadow=false;return q});g.userData.g=[glow(0x4a8aff,4.2*gs,g,0,0,-.5,.85),glow(0xbfe0ff,2.9*gs,g,0,0,-.3,.6)];return g};
/* colher com o graozinho */
const chr=M(0xd4dcec,.2,{metalness:.7}),CO=new T.Group();S.add(CO);{el(chr,0,0,0,.2,.28,.07,CO);el(M(0x8a96b0,.3,{metalness:.6}),0,.01,.035,.155,.225,.055,CO);link(cy(chr,CO),V(0,.24,0),V(0,.98,0),.032);el(chr,0,1.0,0,.07,.11,.035,CO)}
const GR=astro(S,.8),CPO=new T.Mesh(SG,new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:{value:0},k:{value:1},c:{value:new T.Color(0x4df3ff)}},vertexShader:'varying vec3 n,v,p;void main(){p=position;vec4 q=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-q.xyz);gl_Position=projectionMatrix*q;}',fragmentShader:'varying vec3 n,v,p;uniform float t,k;uniform vec3 c;void main(){float f=pow(1.-abs(dot(n,v)),2.);float a=atan(p.x,p.z)*7.,b=p.y*9.;float g=smoothstep(.9,1.,max(abs(sin(a)),abs(sin(b+t*2.))));gl_FragColor=vec4(c*1.3,(f*.95+g*.28+.07)*k);}'}));S.add(CPO);
/* cozinha */
const Co=mk('coz');const paT=canv(1024,1024,g=>{for(let y=0;y<16;y++)for(let x=0;x<16;x++){g.fillStyle=['#6fd3c0','#7fdcca','#66c9b6'][(x*7+y*3)%3];g.fillRect(x*64,y*64,64,64);g.strokeStyle='#d8fff6';g.lineWidth=4;g.strokeRect(x*64,y*64,64,64)}});
{const w=new T.Mesh(new T.PlaneGeometry(9,7),new T.MeshStandardMaterial({map:paT,roughness:.5}));w.position.set(0,3.4,-2.75);w.receiveShadow=true;Co.add(w)}
const raT=canv(1024,1024,g=>{g.clearRect(0,0,1024,1024);g.strokeStyle='#14403c';g.lineCap='round';const r=(x,y,a,n,w)=>{for(let i=0;i<n;i++){const l=30+50*h2(i,a*9+w),b=a+(h2(i,x*.01+w)-.5)*1.5;g.lineWidth=w*(1-i/n)+2;g.beginPath();g.moveTo(x,y);x+=Math.cos(b)*l;y+=Math.sin(b)*l;g.lineTo(x,y);g.stroke();if(h2(i,w+3)>.62&&n>4)r(x,y,a+(h2(i,7)-.5)*2.4,n>>1,w*.6)}};r(620,1024,-1.7,11,15);r(300,1024,-1.35,9,13);r(840,1024,-1.8,8,12);r(480,1024,-1.4,6,9)});
const RC=new T.Mesh(new T.PlaneGeometry(6,5),new T.MeshBasicMaterial({map:raT,transparent:true,depthWrite:false}));RC.position.set(0,2.4,-2.73);Co.add(RC);
{rb(whi,1.5,1.35,.12,.05,-.75,3.35,-2.7,Co);const c=new T.Mesh(new T.PlaneGeometry(1.28,1.13),bas(0x8ed4ff));c.position.set(-.75,3.35,-2.63);Co.add(c);rb(whi,.07,1.2,.08,.02,-.75,3.35,-2.62,Co);rb(whi,1.3,.07,.08,.02,-.75,3.35,-2.62,Co);rb(wood,1.5,.1,.4,.03,1.05,2.75,-2.5,Co);[0xff5a7a,0xffd23d,0x5a7aff].forEach((q,i)=>{const p=cy(M(q,.4),Co);p.scale.set(.14,.3,.14);p.position.set(.6+i*.42,2.95,-2.5);const t=cy(whi,Co);t.scale.set(.1,.07,.1);t.position.set(.6+i*.42,3.13,-2.5)})}
const TI=[];{for(let z=0;z<17;z++)for(let x=0;x<17;x++)TI.push([(x-8)*.43,-2.55+z*.43])}
const TJ=new T.InstancedMesh(new RB(.415,.13,.415,2,.025),M(0xffffff,.45),TI.length);TJ.castShadow=TJ.receiveShadow=true;TJ.frustumCulled=false;Co.add(TJ);TI.forEach((q,i)=>TJ.setColorAt(i,new T.Color((i%17+(i/17|0))%2?0xfff0d8:0xff9a5a)));
const POC=new T.Mesh(new T.CylinderGeometry(1,.8,5,30,6,true),M(0x7a4020,.95,{side:1,flatShading:true}));Co.add(POC);const POg=glow(0xff7a20,3.4,Co,0,-3,0,.9),FUR=el(bas(0x2a0e06),0,.005,0,.2,.012,.2,Co);
const d3_=new T.Object3D();
const piso=(hx,hz,h,R,tq)=>{TI.forEach(([x,z],i)=>{const dx=x-hx,dz=z-hz,d=Math.hypot(dx,dz);let y=-.065,rx=0,rz=0;const w=Math.exp(-((d/.42)**2))*h,b=Math.exp(-(((d-.72)/.3)**2))*h;y+=-.5*w+.07*b*(.4+h2(i,1));rx=(-dz*1.1*w+(h2(i,2)-.5)*.4*b);rz=(dx*1.1*w+(h2(i,3)-.5)*.4*b);if(tq>0&&d<R*(.85+.3*h2(i,4))){const v=Math.max(0,tq-d*.22-.1*h2(i,5));y-=4.2*v*v;rx+=v*4*(h2(i,6)-.5);rz+=v*4*(h2(i,7)-.5)}d3_.position.set(x,y,z);d3_.rotation.set(rx,0,rz);const s=y<-7?0:1;d3_.scale.setScalar(s);d3_.updateMatrix();TJ.setMatrixAt(i,d3_.matrix)});TJ.instanceMatrix.needsUpdate=true;POC.visible=POg.visible=tq>0;POC.position.set(hx,-2.62,hz);POC.scale.set(R*1.12,1,R*1.12);POg.position.set(hx,-1.9,hz-.2);FUR.visible=h>0&&!(tq>.1);FUR.position.set(hx,-.4*h,hz)};
/* moveis */
const GE_=new T.Group();Co.add(GE_);{const m=M(0xf2465a,.3);rb(m,1.05,2.35,.8,.12,0,1.2,0,GE_);rb(M(0x9a2030,.6),1.06,.03,.82,.01,0,1.62,.0,GE_);rb(met,.06,.4,.07,.03,-.38,2.0,.43,GE_);rb(met,.06,.6,.07,.03,-.38,1.15,.43,GE_);rb(yel,.16,.16,.02,.02,.12,2.02,.41,GE_);rb(whi,.24,.3,.02,.01,.18,1.2,.41,GE_)}
const FO=new T.Group();Co.add(FO);{rb(whi,1.15,1.1,.8,.06,0,.56,0,FO);rb(dk,.8,.46,.04,.04,0,.5,.4,FO);rb(met,.8,.05,.07,.02,0,.82,.43,FO);for(let i=0;i<4;i++)el(redM,-.36+i*.24,.98,.41,.05,.05,.04,FO);rb(dk,1.1,.05,.76,.02,0,1.12,0,FO);const p=cy(M(0x3a7ad8,.35),FO);p.scale.set(.28,.32,.28);p.position.set(.2,1.3,0);const t=cy(met,FO);t.scale.set(.3,.04,.3);t.position.set(.2,1.48,0);el(redM,.2,1.54,0,.06,.05,.06,FO);rb(dk,.24,.05,.06,.02,.56,1.36,0,FO)}
const ME=[-1,1].map(s=>{const g=new T.Group();Co.add(g);rb(wood,.72,.09,.8,.03,s*.36,.92,0,g);for(const z of[-.3,.3])rb(wood,.09,.88,.09,.03,s*.62,.45,z,g);return g});
const PU=new T.Group();Co.add(PU);{const a=cy(whi,PU);a.scale.set(.27,.03,.27);const m=M(0xffcf5a,.3),q=new T.Mesh(new T.CylinderGeometry(.15,.2,.2,24),m);q.position.y=.11;q.castShadow=true;PU.add(q);const c=cy(M(0x8a3a10,.2),PU);c.scale.set(.155,.03,.155);c.position.y=.215}
const XI=new T.Group();S.add(XI);{const m=M(0xffffff,.25);const q=new T.Mesh(new T.CylinderGeometry(.15,.12,.25,28),m);q.castShadow=true;XI.add(q);const t=new T.Mesh(new T.TorusGeometry(.075,.022,8,20),m);t.position.x=.17;XI.add(t);const c=cy(M(0x4a2410,.2),XI);c.scale.set(.13,.01,.13);c.position.y=.125;el(redM,0,0,.13,.05,.05,.02,XI)}
/* balanca com o Everest */
const Ba=mk('bal');gnd(Ba,0x7ac86a,.5,0,61);mts(Ba,[0x6a9ad8,0x86b2ea,0x5a88c8],9,14,5);
const BAp=[-1,1].map(()=>new T.Group());const TVb=new T.Group();Ba.add(TVb);{const q=new T.Mesh(new T.ConeGeometry(.42,1.0,4),redM);q.position.set(0,.5,-.3);q.rotation.y=.78;q.castShadow=true;Ba.add(q);TVb.position.set(0,1.02,-.3);rb(yel,2.7,.1,.5,.04,0,0,0,TVb);BAp.forEach((g,i)=>{TVb.add(g);g.position.set((i?1:-1)*.88,.05,0)})}
{const g=new T.ConeGeometry(.62,1.5,40,22),a=g.attributes.position,C=[];for(let i=0;i<a.count;i++){const x=a.getX(i),y=a.getY(i),z=a.getZ(i),k=.7+.65*fb(x*3+3,y*2.2,z*3,5);a.setX(i,x*k);a.setZ(i,z*k);const n=(y+.75)/1.5+(fb(x*7,y*3,z*7,3)-.45)*.6,c=new T.Color(n>.52?0xffffff:0x6a7090);C.push(c.r,c.g,c.b)}g.setAttribute('color',new T.BufferAttribute(new Float32Array(C),3));const n=g.toNonIndexed();n.computeVertexNormals();const q=new T.Mesh(n,new T.MeshStandardMaterial({vertexColors:true,roughness:.85,flatShading:true}));q.position.y=.78;q.castShadow=true;BAp[1].add(q);link(cy(dk,BAp[1]),V(0,1.45,0),V(0,1.8,0),.012);rb(redM,.24,.15,.02,.01,.12,1.72,0,BAp[1])}
/* cubinho de acucar */
const Cu=mk('cub');const chaoR=new T.Mesh(new T.CircleGeometry(9,50),M(0xff9ec4,.8));chaoR.rotation.x=-Math.PI/2;chaoR.receiveShadow=true;Cu.add(chaoR);const PIR=cy(M(0xffffff,.4),Cu);PIR.scale.set(.55,.95,.55);PIR.position.set(0,.475,0);
const acT=canv(256,256,g=>{g.fillStyle='#fdfdff';g.fillRect(0,0,256,256);for(let i=0;i<2600;i++){const v=205+50*h2(i,3)|0;g.fillStyle=`rgb(${v},${v},${Math.min(255,v+10)})`;g.fillRect(h2(i,1)*256,h2(i,2)*256,4,4)}});const ACm=new T.MeshStandardMaterial({map:acT,roughness:.55,transparent:true}),AC=new T.Mesh(new RB(1,1,1,4,.06),ACm);AC.castShadow=true;S.add(AC);
const NG=340,cap_=new T.CapsuleGeometry(.075,.13,4,12);const cG=[0xff3d5a,0xffd23d,0x35b8ff,0x3ad070,0xc77bff,0xff8a3a,0xffffff,0x2a5ad8],cS=[0xf2c39a,0xc17a49,0x7a4a2a,0x4a2a18,0xe0a878];const GC=new T.InstancedMesh(cap_,M(0xffffff,.6),NG),GH=new T.InstancedMesh(new T.SphereGeometry(.07,14,10),M(0xffffff,.6),NG);for(const q of[GC,GH]){q.castShadow=true;q.frustumCulled=false;S.add(q)}for(let i=0;i<NG;i++){GC.setColorAt(i,new T.Color(cG[i%8]));GH.setColorAt(i,new T.Color(cS[(i*7)%5]))}
const gen=(i,x,y,z,s,r=0)=>{d3_.position.set(x,y,z);d3_.rotation.set(0,0,r);d3_.scale.setScalar(Math.max(s,.0001));d3_.updateMatrix();GC.setMatrixAt(i,d3_.matrix);d3_.position.set(x-Math.sin(r)*.2*s,y+Math.cos(r)*.2*s,z);d3_.updateMatrix();GH.setMatrixAt(i,d3_.matrix)};
/* Terra que leva a mordida */
const Es=mk('esp');const TE=new T.Group();Es.add(TE);pl(earT,TE,{emissive:0x061430});const FF=el(bas(0xffe9a0),0,0,0,1,1,1,TE);FF.castShadow=false;const F2=el(bas(0xff6a1a,{transparent:true,opacity:.8}),0,0,0,1,1,1,TE);F2.castShadow=false;const FG=glow(0xffa040,1,TE,0,0,0,1);
const PT=new T.InstancedMesh(new T.DodecahedronGeometry(1,0),M(0xffffff,.6,{emissive:0xff6a20,emissiveIntensity:.35}),150);PT.frustumCulled=false;S.add(PT);for(let i=0;i<150;i++)PT.setColorAt(i,new T.Color([0x8a5a3a,0x5a8a4a,0x3a6aa8,0xffa040][i%4]));
const PO2=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),ouro,150);PO2.frustumCulled=false;S.add(PO2);
/* cidade */
const Ci=mk('cid');{const w=[],j=[];for(let r=0;r<11;r++)for(let k=0;k<17;k++){const i=r*17+k,x=(k-8)*.62+(h2(i,1)-.5)*.15,z=1.2-r*.85,h=(.35+1.25*h2(i,2)**2)*(1+.03*r),b=.4+.1*h2(i,3);w.push([x,h/2,z,b,h,b,0,0,0,[0x3a4a8a,0x4a3a7a,0x2f5a8a,0x5a3f74][i%4]]);for(let y=.14;y<h-.08;y+=.14)for(const q of[-1,0,1])if(h2(i*7+q,y*31)>.4)j.push([x+q*b*.28,y,z+b/2+.004,.055,.07,.01,0,0,0,h2(i,y*9)>.3?0xffd880:0x9ae8ff])}inst(BG,M(0xffffff,.7),w,Ci);inst(BG,bas(0xffffff),j,Ci).castShadow=false;const g=new T.Mesh(new T.PlaneGeometry(60,40),M(0x1c2048,.9));g.rotation.x=-Math.PI/2;g.position.z=-12;g.receiveShadow=true;Ci.add(g)}
rb(M(0x5a3f94,.7),.42,.42,.4,.03,.95,.21,2.3,Ci);const SE=new T.Group();Ci.add(SE);link(cy(bas(0xffffff),SE),V(-1.3,1.9,1.1),V(1.3,1.9,1.1),.025);for(const s of[-1,1]){const c=new T.Mesh(new T.ConeGeometry(.08,.2,14),bas(0xffffff));c.position.set(s*1.36,1.9,1.1);c.rotation.z=-s*Math.PI/2;SE.add(c)}
const NS=astro(S),NS2=astro(S);
/* marshmallow no espeto */
const ES=new T.Group();S.add(ES);link(cy(wood,ES),V(0,-.45,0),V(0,.75,0),.022);const MM=new T.Group();S.add(MM);{const q=new T.Mesh(new RB(.27,.24,.27,4,.09),M(0xfff6f4,.75));q.castShadow=true;MM.add(q);el(pu,-.05,.03,.137,.018,.024,.01,MM);el(pu,.05,.03,.137,.018,.024,.01,MM);el(pink,-.09,-.02,.132,.024,.016,.01,MM);el(pink,.09,-.02,.132,.024,.016,.01,MM)}
const RV=new T.InstancedMesh(BG,bas(0xffffff,{transparent:true,opacity:.7}),110);RV.frustumCulled=false;S.add(RV);
/* riscos que apontam para a estrela */
const puxo=(c,t,v,r0,r1)=>{RV.visible=true;for(let i=0;i<110;i++){const a=h2(i,1)*6.283,b=(h2(i,2)-.35)*1.6,u=1-((h2(i,3)+t*v)%1),r=mix(r0,r1,u*u);const n=V(Math.cos(a)*Math.cos(b),Math.sin(b),Math.sin(a)*Math.cos(b)*.6);d3_.position.copy(c).addScaledVector(n,r);d3_.quaternion.setFromUnitVectors(UP,n);d3_.scale.set(.014,.12+.4*(1-u),.014);d3_.updateMatrix();RV.setMatrixAt(i,d3_.matrix)}RV.instanceMatrix.needsUpdate=true};
/* paletas */
const CF={coz:[0x3a2418,0x3a1c10,0,0,0xfff0d8,3.0,-2.6,6,5,0xfff4e4,0xb08a6a,1.1,.35],bal:[0x4aa8f0,0xd8f2ff,0,0,0xfff0d0,3.2,-3,6,5,0xe8f4ff,0x7ab070,1.15,.35],cub:[0xc77bff,0xffb8dc,0,0,0xfff4ec,2.9,-3,6,5,0xffe8f4,0xe080b0,1.15,.35],esp:[0x060418,0x1c1048,2.0,.9,0xfff4e4,3.0,-3.5,4,5,0xb0b8ff,0x30286a,.9,.28],cid:[0x0c0c34,0x5a2a78,1.6,.5,0xbcd8ff,3.0,0,7,3,0x9ab0ff,0x3a2a6a,1.0,.3],est:[0x04061c,0x102a5c,2.0,.8,0xd0e4ff,2.7,2.5,1.5,5,0xa8c4ff,0x3a5ac0,1.0,.3]};
const SH=[
{s:'coz',k:'furo',c:[.35,2.5,8.3,.08,1.2,0],d:[.2,2.3,7.2,.12,1.08,0],p:'puxa',x:'shock',nN:1},
{s:'coz',k:'larga',c:[1.0,2.8,7.2,.12,.98,.2],d:[.7,2.6,6.6,.12,.92,.2],p:'puxa',x:'worry',N:[.88,2.1,.4,.68]},
{s:'coz',k:'cai',c:[.1,2.6,7.0,.05,.95,0],d:[0,2.9,8.8,.05,1.0,0],p:'puxa',x:'worry',nN:1},
{s:'bal',k:'everest',c:[-.4,2.1,8.2,0,1.55,0],d:[0,2.0,7.8,0,1.55,0],N:[0,2.75,.4,.75]},
{s:'coz',k:'cafe',c:[-.3,1.95,5.2,-.05,1.55,0],d:[0,1.9,4.7,-.02,1.55,0],p:'xic',x:'flat',nN:1},
{s:'cub',k:'cubo',c:[-.6,2.6,8.6,0,1.35,0],d:[.3,2.2,7.2,0,1.3,0],N:[.8,2.45,.2,.66]},
{s:'cub',k:'pe',c:[0,1.75,6.4,0,1.45,0],d:[0,1.7,5.8,0,1.4,0],p:'aperta',x:'shock',nN:1},
{s:'coz',k:'campo',c:[-.3,1.95,6.6,.05,1.5,0],d:[.1,1.85,5.6,.1,1.45,0],p:'cheeks',x:'worry',N:[.62,2.28,.4,.62]},
{s:'coz',k:'falha',c:[-.1,1.9,4.9,.1,1.6,0],d:[0,1.85,4.4,.1,1.6,0],p:'cheeks',x:'shock',nN:1},
{s:'esp',k:'boom',c:[.3,1.9,8.6,0,1.75,0],d:[0,1.8,9.6,0,1.75,0],N:[-.85,3.0,.6,.6]},
{s:'esp',k:'devolve',c:[-.2,1.75,6.4,0,1.45,0],d:[.1,1.7,5.6,0,1.45,0],p:'ergue',x:'shock',nN:1},
{s:'cid',k:'cidade',c:[-.5,3.4,12.0,0,2.35,0],d:[.3,3.0,10.8,0,2.35,0],N:[-1.3,2.85,1.6,.6]},
{s:'est',k:'fofa',c:[.1,1.9,7.8,.05,1.6,0],d:[0,1.85,7.2,.05,1.6,0],p:'espeto',x:'happy',nN:1},
{s:'est',k:'grav',c:[-.2,1.9,8.8,0,1.55,0],d:[.1,1.85,8.2,0,1.5,0],p:'espeto',x:'shock',N:[-.85,2.75,.4,.72]},
{s:'est',k:'caiu',c:[.2,1.7,7.0,0,1.5,0],d:[0,1.5,7.6,.05,1.1,0],p:'espeto',x:'shock',nN:1},
{s:'est',k:'corre',c:[0,1.8,8.4,0,1.5,0],d:[0,1.9,9.6,0,1.5,0],p:'agarra',x:'shock',N:[-1.15,.8,.4,.55]},
{s:'esp',k:'fuligem',c:[-.1,1.8,5.0,0,1.65,0],d:[0,1.78,4.5,0,1.65,0],p:'espeto',x:'flat',nN:1},
{s:'esp',k:'ouro',c:[.1,1.4,4.0,0,1.0,0],d:[0,1.3,3.3,0,.95,0],p:'medal',x:'worry',nN:1},
{s:'esp',k:'pescoco',c:[.1,1.6,5.6,0,1.25,0],d:[0,1.5,5.0,0,1.25,0],p:'medal',x:'shock',nN:1},
{s:'coz',k:'anda',c:[.2,2.1,7.6,0,1.45,0],d:[0,2.0,7.0,0,1.45,0],p:'medal',x:'worry',N:[.75,2.6,.2,.75]},
{s:'coz',k:'fim',c:[.2,2.2,7.6,0,1.45,0],d:[0,2.1,6.7,.05,1.35,0],p:'hips',x:'happy',N:[.8,2.65,.2,.7]}];
const st=L.map((l,i)=>i?l.t-.12:0);st.push(D.frames/D.fps);
const pele=new T.Color(0xc17a49),nz0=new T.Color(0xb06838),ck0=new T.Color(0xe0805a),preto=new T.Color(0x2a2022),su0=suit.color.clone(),wh0=wht.color.clone();
/* FRAME */
window.draw=(f,cover)=>{const t=f/D.fps;let i=0;while(i<SH.length-1&&t>=st[i+1])i++;const s=SH[i],a=t-st[i],du=st[i+1]-st[i],u=cl(a/du),k=s.k,sc=s.s,env=(D.env[f]||0)*.6+(D.env[f+1]||0)*.4,e=u*(1.6-.6*u),is=(...l)=>l.includes(k);
 for(const n in sets)sets[n].visible=n==sc;const wz=L[i].w!='n',on=t>=L[i].t-.03&&t<L[i].t+L[i].d,talkZ=wz&&on,talkN=!wz&&on;
 const TC=1.12,ou=k=='ouro'&&a>1.35,oa=a-1.35,bat=du-.62;
 const cp=s.c.map((v,j)=>mix(v,s.d[j],e));if(ou){[0,1.9,7.4-.2*oa,0,1.7,0].forEach((v,j)=>cp[j]=v)}const po=V(cp[0],cp[1],cp[2]),lo=V(cp[3],cp[4],cp[5]);if(cover){po.y+=.38;lo.y+=.38}po.sub(lo).multiplyScalar(1.1).add(lo);po.lerp(lo,.12*Math.exp(-(ou?oa:a)*7)*(i?1:0));
 const t2=k=='fim'?ss(du-1.35,du,a):0;let sk={furo:.026,larga:.02,campo:.012,falha:.02,grav:.02}[k]||0;if(k=='cai')sk=a>TC?.09*Math.exp(-(a-TC)*1.6)+.01:.012;if(k=='boom')sk=.09*Math.exp(-Math.max(0,a-.45)*1.6)*(a>.45?1:0);if(k=='corre')sk=a>bat?.13*Math.exp(-(a-bat)*2):.02;if(ou)sk=oa>1.75?.1*Math.exp(-(oa-1.75)*2.5):0;if(k=='fim')sk=.03*t2;
 po.x+=Math.sin(t*61)*sk+Math.sin(t*.9)*.03;po.y+=Math.cos(t*53)*sk+Math.sin(t*.7)*.02;cam.position.copy(po);cam.up.set(sc=='esp'?Math.sin(t*.8)*.05:0,1,0);cam.lookAt(lo);cam.updateMatrixWorld();sky.position.copy(cam.position);
 const c=CF[sc];U.a.value.set(c[0]);U.b.value.set(c[1]);U.s.value=c[2];U.n.value=c[3];U.t.value=t;U.be.value=0;key.color.set(c[4]);key.intensity=c[5];key.position.set(c[6],c[7],c[8]);key.target.position.set(0,1,0);hemi.color.set(c[9]);hemi.groundColor.set(c[10]);hemi.intensity=c[11];S.environmentIntensity=c[12];S.fog=sc=='bal'?new T.Fog(0xcfeaff,14,60):null;rim.color.set(sc=='est'?0x5a9aff:0x9ab0ff);rim.intensity=sc=='est'?3.5:2;lamp.intensity=.3;nl.distance=3;
 for(const q of[...FL_,...FM,CO,GR,CPO,XI,AC,GC,GH,PT,PO2,NS,NS2,ES,MM,RV,RK,duck])q.visible=false;FOG.intensity=0;FOG.distance=7;is0=k=='furo';scf.visible=false;TE.visible=k=='boom';PO.rotation.y=0;
 /* ze */
 Z.visible=!!s.p&&!ou;N.visible=!s.nN&&!cover;if(N.visible){N.position.set(...s.N.slice(0,3));N.scale.setScalar(s.N[3])}
 Z.position.set(0,.02,0);Z.rotation.set(0,0,0);Z.scale.setScalar(1);let ry=0;
 /* cozinha: buraco, moveis */
 if(sc=='coz'){let hx=.18,hz=.78,h=0,R=1.35,tq=0;
  if(k=='furo'){h=.62+.3*u;Z.position.set(-.18,.02+.02*Math.sin(t*33),.0);Z.rotation.x=.1+.05*Math.sin(t*9);Z.rotation.z=.05*Math.sin(t*11)}
  if(k=='larga'){h=.92+.25*u;Z.position.set(-.18,-.05-.1*u,.02);Z.rotation.x=.2+.1*u+.04*Math.sin(t*10)}
  if(k=='cai'){h=1.2;tq=Math.max(0,a-TC);Z.position.set(-.18,.0,0);if(tq>0){const q=Math.min(1,tq/.5);Z.position.set(-.18-.5*q,.02+1.1*Math.sin(q*3.14)*.7,-.9*q);Z.rotation.x=0}else Z.rotation.x=.2}
  if(is('cafe','campo','falha','anda','fim')){h=1;tq=30;hx=.62;hz=1.0;R=k=='cai'?1.35:.95;Z.position.set(-.35,.02,-.35);if(k=='cafe')Z.position.x=-.05;if(is('campo'))Z.position.set(-.55,.02,-.7);if(k=='falha')Z.position.set(-.2,.02,-.6);if(k=='anda'){const q=Math.max(0,a-.15);Z.position.set(-.35,.02+(q<1.5?Math.abs(Math.sin(q*6.3))*.28:0),-.2)}if(k=='fim')Z.position.set(-.35,.02,-.1)}
  if(t2>0){hx=.02;hz=.62;h=t2*.9;R=.95;tq=0}
  piso(hx,hz,h,R,tq);if(t2>0)POg.visible=false;const r_=k=='cai'?ss(0,.7,tq):tq>0||t2>0?1:0,m0=is('furo')?.0:r_;
  RC.visible=r_>0||k=='larga';RC.material.opacity=k=='larga'?.5:r_;
  GE_.position.set(1.42,-.75*r_,-1.95);GE_.rotation.set(.12*r_,0,.32*r_+(k=='furo'||k=='larga'?.015*Math.sin(t*40):0));FO.position.set(-1.35,-.3*r_,-2.1);FO.rotation.set(0,0,-.2*r_+(k=='furo'||k=='larga'?.012*Math.sin(t*37):0));
  const mq=k=='cai'?tq:0;ME.forEach((g,j)=>{const s_=j?1:-1;g.visible=is('furo','larga','cai');g.position.set(.2+s_*(.08+.3*mq),-.0-5*mq*mq,-1.1);g.rotation.z=-s_*(.42+1.5*mq)});PU.visible=is('furo','larga','cai');PU.position.set(.95-.25*(k=='furo'?u:1),.83-.14*(k=='furo'?u:1)-5*mq*mq+.35*mq,-.95);PU.rotation.z=.42;
  if(k=='cai'&&tq>0)FM.forEach(q=>q.material.color.set(0xd8a878)),fumo(.1,.0,.8,t,.75*Math.min(1,tq*3),4.5);if(tq>0){FOG.color.set(0xff7a30);FOG.position.set(hx,.1,hz);FOG.intensity=3}
  if(is('furo','larga','cai')&&tq<.6){CO.visible=GR.visible=true;const dn=(k=='furo'?.1*u:k=='larga'?.12+.18*u:.32)+tq*tq*9;const w=V(.2,.0-dn,.82);CO.position.copy(w);CO.rotation.set(-.12,.0,.05+.03*Math.sin(t*31));GR.position.set(w.x-.0,w.y+.06,w.z+.13);GR.scale.setScalar(.155*(1+.06*Math.sin(t*17)));FOG.color.set(0x6aa8ff);FOG.position.set(w.x,.45,w.z+.5);FOG.distance=3;FOG.intensity=4}
  if(k=='cafe'){XI.visible=true;const h_=V(.36,1.22,.86).add(Z.position);XI.position.copy(h_);XI.rotation.set(0,0,-.12+.05*Math.sin(t*5));fumo(h_.x,h_.y+.1,h_.z,t,.0,.2)}
  if(is('campo','falha')){const p=k=='campo'?V(.5,1.28,.75):V(.78,1.0,.75),b=.3+.05*Math.sin(t*8)+.05*Math.max(0,Math.sin(t*3.1))**6,q=k=='falha'?.5+.5*Math.sign(Math.sin(t*37)+.3):1;GR.visible=CPO.visible=true;GR.position.copy(p).add(V(.02*Math.sin(t*43),.02*Math.cos(t*39),0));GR.scale.set(b*(1+.1*Math.sin(t*21)),b*(1+.1*Math.cos(t*19)),b);GR.rotation.set(0,-.12,.08*Math.sin(t*13));CPO.position.copy(p);CPO.scale.setScalar(.56+.012*Math.sin(t*30));CPO.material.uniforms.t.value=t;CPO.material.uniforms.k.value=q;CPO.material.uniforms.c.value.set(k=='falha'&&q<.6?0xff4a6a:0x4df3ff);FOG.color.set(0x8ab8ff);FOG.position.copy(p).add(V(0,0,.8));FOG.intensity=3.5;FOG.distance=4}
  if(t2>0){CO.visible=GR.visible=true;const w=V(.02+Z.position.x+.35,.0+.55*(1-t2)-.08*t2,.72);CO.position.copy(w);CO.rotation.set(-.12,0,.05);GR.position.set(w.x,w.y+.06,w.z+.13);GR.scale.setScalar(.155)}
 }
 /* balanca */
 if(k=='everest'){const q=.13*Math.exp(-a*1.3)*Math.cos(a*6);TVb.rotation.z=-q-.0;CO.visible=GR.visible=true;const p=V(-.88,.05,0).applyAxisAngle(V(0,0,1),TVb.rotation.z).add(TVb.position);CO.position.set(p.x-.12,p.y+.12,.12);CO.rotation.set(-1.25,.0,-.45);CO.scale.setScalar(.95);GR.position.set(p.x-.1,p.y+.26,.18);GR.scale.setScalar(.17+.01*Math.sin(t*9));FOG.color.set(0x7ab0ff);FOG.position.set(p.x,p.y+.7,.8);FOG.intensity=2;FOG.distance=3}else CO.scale.setScalar(1);
 /* humanidade no cubinho */
 if(k=='cubo'){GC.visible=GH.visible=AC.visible=true;ACm.opacity=1;const g=1+.08*Math.sin(t*14)*(u<.95?1:0);AC.position.set(0,1.28,0);AC.scale.setScalar(.62*g);AC.rotation.set(0,.5+.05*Math.sin(t*3),0);for(let j=0;j<NG;j++){const v=cl((a*1.05-.15-3.1*h2(j,1))/1.35),an=h2(j,2)*6.283+v*3.2,r0=1.0+2.6*h2(j,3),r=mix(r0,0,v*v),y=mix(.17,.95,Math.sin(v*2.2))*1;gen(j,Math.cos(an)*r,v>0?.17+1.3*Math.sin(v*3.14)*(.6+.5*h2(j,5))+1.1*v:.17+.05*Math.abs(Math.sin(t*9+j)),Math.sin(an)*r*.8-.1,(1-.75*v)*(v>=1?0:1),v*6)}}
 if(k=='pe'){GC.visible=GH.visible=AC.visible=true;AC.position.set(0,1.5,-1.15);AC.scale.set(3.4,3.6,.5);AC.rotation.set(0,0,0);ACm.opacity=1;Z.scale.setScalar(.86*(1-.02*Math.sin(t*12)));Z.position.set(0,.18,.1);const sq=.07*Math.sin(t*6);for(let j=0;j<NG;j++){const z=j<210?-.55-.12*(j%3):.75+.1*(j%2);let x,y;if(j<210){x=((j%15)-7)*.21+(h2(j,1)-.5)*.1;y=.15+(j/15|0)*.24+(h2(j,2)-.5)*.1}else{const m=j-210;x=(m%2?1:-1)*(.62+.5*h2(j,3));y=.1+(m/130)*2.9;}const big_=j<210?1.35:2.0;gen(j,x*(1-sq*.3)+.03*Math.sin(t*15+j),y+.02*Math.sin(t*17+j*2),z,(y>2.85&&j>=210)?0:big_,(h2(j,4)-.5)*.9)}for(let m=0;m<3;m++)gen(337+m,-.42+m*.36,.34+.05*Math.abs(Math.sin(t*12+m)),.78,2.1,.15*(m-1))}
 if(GC.visible)GC.instanceMatrix.needsUpdate=GH.instanceMatrix.needsUpdate=true;
 /* Terra */
 if(k=='boom'){const q=ss(.42,1.5,a),r=.05+.72*q+.05*Math.sin(t*20)*q,p=V(.38,.34,.86).normalize().multiplyScalar(.98);TE.position.set(0,1.75,0);TE.scale.setScalar(1.3);TE.rotation.set(0,.12*a,0);FF.position.copy(p);F2.position.copy(p);FG.position.copy(p).multiplyScalar(1.3);FF.scale.setScalar(r*.72);F2.scale.setScalar(r*.95);{const w=TE.localToWorld(p.clone().multiplyScalar(1.05));fogo(0,22,w.x,w.y-.25*q,w.z+.75*q,1.7*q,1.1*q,t,q)};F2.material.opacity=.42;FG.scale.setScalar(.4+3.3*q);PT.visible=a>.45;const g=TE.localToWorld(p.clone());for(let j=0;j<150;j++){const v=Math.max(0,a-.45)*(.35+.9*h2(j,1)),n=V(p.x+(h2(j,2)-.5)*1.7,p.y+(h2(j,3)-.5)*1.7,p.z+(h2(j,4)-.5)*1.2).normalize();d3_.position.copy(g).addScaledVector(n,.5+v*1.2);d3_.rotation.set(t*3+j,t*2+j,0);d3_.scale.setScalar((.025+.07*h2(j,6)**2)*Math.min(1,v*5));d3_.updateMatrix();PT.setMatrixAt(j,d3_.matrix)}PT.instanceMatrix.needsUpdate=true}
 if(k=='devolve'){Z.position.set(.03*Math.sin(t*14),.12+.06*Math.sin(t*3),0);Z.rotation.z=.1*Math.sin(t*5);const p=V(0,1.02,.95).add(Z.position);GR.visible=CPO.visible=true;GR.position.copy(p);GR.scale.setScalar(.17+.02*Math.sin(t*19));CPO.position.copy(p);CPO.scale.setScalar(.31);CPO.material.uniforms.t.value=t;CPO.material.uniforms.k.value=1;CPO.material.uniforms.c.value.set(0x4df3ff);FOG.color.set(0x8ab8ff);FOG.position.copy(p).add(V(0,.1,.6));FOG.intensity=2.5}
 /* estrela sobre a cidade */
 if(k=='cidade'){NS.visible=true;NS.position.set(0,mix(6,3.45,ss(0,.7,a)),0);NS.scale.setScalar(1.36);NS.rotation.set(0,.12*Math.sin(t),0);NS.userData.b.rotation.y=t*.8;SE.visible=a>.9;FOG.color.set(0x7ab0ff);FOG.position.set(0,2.0,2.2);FOG.intensity=9;duck.visible=true;duck.position.set(.95,.42,2.3);duck.rotation.set(0,-.7,0);duck.scale.setScalar(.8)}
 /* perto da estrela */
 const nsP=V(.35,-1.15,-1.2);let mm=null;
 if(sc=='est'){NS.visible=true;const hi_=k=='corre'?-1.5-.9*u:-1.15;NS.position.set(k=='caiu'?.45:.35,k=='caiu'?-1.0:hi_,-1.3);NS.scale.setScalar(1.75);NS.rotation.set(-.42,-.1,0);NS.userData.b.rotation.y=t*1.2;FOG.color.set(0x6aa8ff);FOG.position.set(.2,.35,1.6);FOG.intensity=6;
  if(k=='fofa')Z.position.set(-.32,.62+.05*Math.sin(t*2.2),.3);
  if(k=='grav'){const q=ss(.5,2.4,a);Z.position.set(-.3+.02*Math.sin(t*50),.62-.18*q+.02*Math.sin(t*47),.3);Z.rotation.z=.12*Math.sin(t*5);puxo(NS.position,t,1.1,1.8,5.2)}
  if(k=='caiu')Z.position.set(-.42,.72+.04*Math.sin(t*2),.2);
  if(is('fofa','grav','caiu')){ES.visible=true;const h_=V(.72,1.2,.6).applyEuler(Z.rotation).add(Z.position);ES.position.copy(h_);ES.rotation.set(.1,0,-.5+.03*Math.sin(t*4));mm=h_.clone().add(V(.38,.68,.06));if(k=='caiu'&&a>.12){const v=a-.12;mm.y-=1.5*v*v;mm.x+=.12*v;mm.z-=.5*v}}
  if(k=='corre'){const q=u*u;const x=mix(.3,.42,u),y=mix(.75,1.15,u);RK.visible=true;RK.scale.setScalar(.72);RK.position.set(x,y+.03*Math.sin(t*30),-.2);RK.rotation.set(0,0,-.12);PO.rotation.y=-1.9;TP.material.map=TL.vou;if(a<bat+.05)fogo(0,34,x-.06,y+.05,-.15,.52,-1.3,t,1);Z.scale.setScalar(.8);Z.position.set(x-.92,y+.0+.05*Math.sin(t*9),.35);Z.rotation.z=.25+.12*Math.sin(t*8);mm=V(.95,mix(.7,-.1,cl(a/bat)),.4);if(a>bat){mm=null;fogo(40,40,.75,-.2,.4,2.0*ss(0,.2,a-bat),2.2,t,1);PT.visible=true;for(let j=0;j<150;j++){const v=(a-bat)*(2+3*h2(j,1)),an=h2(j,2)*6.283;d3_.position.set(.75+Math.cos(an)*v*.7,-.2+Math.abs(Math.sin(an))*v,.4+(h2(j,3)-.5)*v);d3_.scale.setScalar(.03+.05*h2(j,4));d3_.updateMatrix();PT.setMatrixAt(j,d3_.matrix)}PT.instanceMatrix.needsUpdate=true}}
 }
 if(mm){MM.visible=true;MM.position.copy(mm);MM.scale.setScalar(k=='corre'?mix(.9,.5,u):1.05);MM.rotation.set(k=='caiu'||k=='corre'?a*2.5:0,0,k=='caiu'||k=='corre'?a*3:-.3)}
 if(k=='fuligem'){Z.position.y=.05*Math.sin(t*2);ES.visible=true;ES.position.set(.72,1.2+Z.position.y,.6);ES.rotation.set(.1,0,-.35);fogo(0,7,1.0,1.92+Z.position.y,.62,.12,.25,t,1);FM.forEach(q=>q.material.color.set(0x9a94b8)),fumo(0,2.15,-.1,t,.6,1.5)}
 /* ouro */
 if(ou){NS.visible=NS2.visible=oa<1.78;const w=oa*3.2+oa*oa*2.2,r=mix(1.05,.36,ss(0,1.7,oa));for(const[q,s_]of[[NS,1],[NS2,-1]]){q.position.set(Math.cos(w)*r*s_,1.9+Math.sin(w)*r*.45*s_,Math.sin(w)*r*.8*s_);q.scale.setScalar(.52);q.rotation.set(0,0,0);q.userData.b.rotation.y=t*3}
  if(oa>1.75){const v=oa-1.75;PO2.visible=true;FM[0].visible=false;for(let j=0;j<150;j++){const an=h2(j,1)*6.283,b=Math.acos(2*h2(j,2)-1),r_=(.35+2.6*h2(j,3))*(1-Math.exp(-v*1.7));d3_.position.set(Math.sin(b)*Math.cos(an)*r_,1.9+Math.cos(b)*r_*1.1-.05*v*v,Math.sin(b)*Math.sin(an)*r_);d3_.rotation.set(t*2+j,t*3+j,0);d3_.scale.setScalar(.03+.085*h2(j,4)**1.5);d3_.updateMatrix();PO2.setMatrixAt(j,d3_.matrix)}PO2.instanceMatrix.needsUpdate=true;fogo(0,30,0,1.75,0,1.7*Math.exp(-v*.9),.7,t,1);FOG.color.set(0xffc860);FOG.position.set(0,1.9,1.5);FOG.intensity=14*Math.exp(-v*.8)+3}}
 if(is('ouro','pescoco')&&!ou){Z.position.y=.05*Math.sin(t*2.2);Z.rotation.z=.04*Math.sin(t*1.3)}
 if(k=='pescoco'){PO2.visible=true;for(let j=0;j<150;j++){const v=(h2(j,1)+t*.12)%1;d3_.position.set((h2(j,2)-.5)*5,3.8-v*4.6,-1-3*h2(j,3));d3_.rotation.set(t+j,t*2+j,0);d3_.scale.setScalar(.02+.05*h2(j,4)**2);d3_.updateMatrix();PO2.setMatrixAt(j,d3_.matrix)}PO2.instanceMatrix.needsUpdate=true}
 Z.rotation.y=ry;
 for(const q of[NS,NS2,GR]){const bravo=q==GR&&is('campo','falha','devolve');q.userData.br.forEach((b,j)=>{b.visible=bravo});q.userData.f.children[2].rotation.z=bravo?0:Math.PI;q.userData.f.children[2].position.y=bravo?-.36:-.14;q.userData.g.forEach((g,j)=>g.material.opacity=(q==GR?[.7,.5]:[.8,.5])[j]);if(q==GR){q.userData.f.visible=q.scale.x>.13&&!is('furo','larga','cai')}}
 if(Z.visible){const q=k=='fuligem'?.82:0;suit.color.copy(su0).lerp(preto,q*.75);wht.color.copy(wh0).lerp(preto,q*.65);
  let x=E_[s.x||'flat'],p=P[s.p||'idle'];if(k=='cai'){if(a>TC){p=P.panic;x=E_.shock}}if(k=='larga'&&u>.5)x=E_.shock;if(k=='caiu'&&a>.2){x=E_.shock}if(k=='grav'&&u>.3)p=P.espeto;if(k=='anda'&&u>.65)x=E_.happy;if(k=='pescoco'&&u>.6)x=E_.happy;if(k=='fim'){if(a>2.9)p=P.you;if(t2>0){p=P.puxa;x=E_.shock}else if(a>.5)x=E_.smug}
  const en=ss(0,.16,a);p=p.map((q,j)=>Array.isArray(q)?q.map((v,m)=>mix(P.idle[j][m],v,i==0?1:.35+.65*en)):q);
  arms(p,t,is('furo','larga','devolve','falha'));AR.forEach(A=>{A.sh.position.x=A.s*.34});
  const b_=Math.sin(t*2.4)*.012;body.scale.set(1-b_*.5,1+b_,1);HD.position.y=1.72+b_*1.5+(talkZ?env*.03:0);
  const lk={furo:[.35,-.5],larga:[.6,-.6],cai:a<TC?[.3,-.6]:[.4,-.4],cafe:[.4,-.5],pe:a>1.05?[.1,-.9]:[.5*Math.sin(t*4),.2],campo:[.8,-.2],falha:[.8,-.4],devolve:[Math.sin(t*6)*.8,.0],fofa:[.5,-.6],grav:[.4,-.7],caiu:[.7,.2-1.3*u],corre:[.8,-.7],fuligem:[0,.1],ouro:[0,-.9],pescoco:u<.4?[0,-.8]:[0,.1],anda:u<.6?[0,-.8]:[.6,.4],fim:t2>0?[.3,-.6]:a<.6?[.2,-.6]:[0,.05]}[k]||[0,0];
  HD.rotation.set(-lk[1]*.2+(talkZ?Math.sin(t*6)*.025:0),lk[0]*.4+Math.sin(t*1.1)*.03,Math.sin(t*1.7)*.03);
  const solto=(sc=='esp'||sc=='est')||(k=='cai'&&a>TC&&a<TC+.5),puxa=k=='grav'?ss(.4,2.4,a):0;LG.forEach(l=>{const w=k=='devolve'||(k=='cai'&&a>TC)?Math.sin(t*15+(l.s>0?0:3.14)):0,b=solto?.1*Math.sin(t*2.1+l.s):0;l.b.position.set(l.s*(.21+(solto?.05:0))+puxa*.18,.09+Math.max(0,w)*.18-(solto?.04:0)-puxa*.62,.07+w*.16+b);link(l.a,V(l.s*.18,.55,0),V(l.b.position.x,l.b.position.y+.07,l.b.position.z-.05),mix(.145,.09,puxa));l.b.rotation.x=solto?.35:-w*.4});
  const bl=(t*.37+.13)%1<.045||(t*.61+.4)%1<.03?.1:1;eyes.forEach(([g,q])=>{g.scale.y=x.e*(i==0&&a<.3?1:bl);g.scale.x=mix(1,x.e,.5);q.position.set(lk[0]*.045,cl(lk[1],-1,1)*.045,0)});brows.forEach((q,j)=>{const m=j?1:-1;q.position.y=.215+x.b+(talkZ?env*.012:0);q.rotation.z=Math.PI/2+m*x.r});
  mouth(x.w*(talkZ?1-env*.18:1),x.s,talkZ?.012+env*.12:x==E_.shock?.07:x==E_.happy?.05:0);cheek.forEach(q=>q.visible=false)}
 if(N.visible){nl.intensity=.4;N.position.y+=Math.sin(t*2.3)*.045;N.lookAt(cam.position.x*.6,cam.position.y,cam.position.z);N.rotation.z+=Math.sin(t*1.9)*.07;cyan.color.set(0x4df3ff);nb.forEach((q,j)=>{const v=talkN?.02+env*.075*(.5+.5*Math.sin(t*31+j*1.7)):.012;q.scale.set(.02,v,.012)});const q=(t*.43)%1<.04?.15:1;ne.forEach(m=>m.scale.y=.045*q)}else nl.intensity=0;nl.position.set(0,0,.5);
 R.render(S,cam);o.drawImage(R.domElement,0,0,W,H);
 const fla=k=='corre'&&a>bat?Math.exp(-(a-bat)*7)*.9:ou&&oa>1.75?Math.exp(-(oa-1.75)*6)*.85:0;if(fla>.01){o.fillStyle=`rgba(255,246,220,${fla})`;o.fillRect(0,0,W,H)}
 const vg=o.createRadialGradient(W/2,H*.45,H*.3,W/2,H*.5,H*.72);vg.addColorStop(0,'rgba(5,3,25,0)');vg.addColorStop(1,'rgba(5,3,25,.3)');o.fillStyle=vg;o.fillRect(0,0,W,H);
 if(cover){txt(cover[0],W/2,280,`900 ${cover[2]||140}px Poppins`,'#fff',30);txt(cover[1],W/2,490,`900 ${cover[3]||150}px Poppins`,'#ffd23d',32);return}
 if(t<3.5)qbox(t,t<.3?mix(.92,1,ss(0,.3,t)):1-ss(3.3,3.5,t)*.999);
 if(k=='larga'&&t>3.5)pill('+ DE 1 BILHÃO DE TONELADAS',270,pop(t-3.5),'#ff3d5a',56);
 if(k=='everest'){pill('1 COLHERINHA = 1 EVEREST',270,pop(a-1.5),'#ff3d5a',58)}
 if(k=='cubo')pill('8 BILHÕES DE PESSOAS',270,pop(a-1.5),'#8a3ad0',64);
 if(k=='campo')pill(a<1.5?'E ISSO NEM É O PIOR...':'CAMPO DE FORÇA DA NINA',270,a<1.5?pop(a-.1):pop(a-1.5),a<1.5?'#ff3d5a':'#0f8a9a',58);
 if(k=='boom')pill('SEM O CAMPO DE FORÇA',270,pop(a-.3),'#ff3d5a',60);
 if(k=='cidade'){pill('ESTRELA DE NÊUTRONS',190,pop(a-.2),'#2f5ad8',60);big('~20 KM',1215,pop(a-1),'#fff',84)}
 if(k=='grav'){pill('GRAVIDADE',190,pop(a-.7),'#2f5ad8',60);big('~100.000.000.000 x',335,pop(a-1.3),'#ffd23d',92)}
 if(k=='corre'&&a<bat)pill('= 1.000 BOMBAS DE HIDROGÊNIO',270,pop(a-1.4),'#ff3d5a',52);
 if(ou)pill(oa<1.75?'DUAS ESTRELAS DE NÊUTRONS':'OURO!',270,oa<1.75?pop(oa-.15):pop(oa-1.8),oa<1.75?'#2f5ad8':'#d89a10',oa<1.75?56:96);
 if(k=='fim'){if(a>.45&&a<2.75)pill('SEGUE O ZÉ',270,pop(a-.5)*(1+.03*Math.sin(t*7)),'#ff3d5a',78);if(a>=2.85)pill('CONTA NOS COMENTÁRIOS',270,pop(a-2.85),'#ff3d5a',54)}
 captions(i,t)};
window.shots=st;draw(0);window.ready=true;
