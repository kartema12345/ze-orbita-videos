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
function qbox(a,k){o.save();o.translate(W/2,205);o.scale(k,k);o.shadowColor='rgba(5,3,25,.45)';o.shadowBlur=26;o.shadowOffsetY=8;o.fillStyle='#fff';o.beginPath();o.roundRect(-405,-84,810,206,42);o.fill();o.shadowColor='transparent';o.fillStyle='#ff3d5a';o.beginPath();o.roundRect(-215,-122,430,72,36);o.fill();o.textAlign='center';o.fillStyle='#fff';o.font='800 38px Poppins';o.fillText('PERGUNTA DO DIA',0,-72);o.fillStyle='#1c1440';o.font='900 52px Poppins';o.fillText('E se você tomasse',0,22,750);o.fillText('banho no espaço?',0,90,750);o.restore()}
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
/* V21: e se voce tomasse banho no espaco */
Object.assign(P,{rosto:[[-.66,1.05,.28],[-.5,1.42,.5],[.66,1.05,.28],[.5,1.42,.5],0,0],mang:[[-.6,.95,.3],[-.72,1.35,.55],[.6,.95,.3],[.45,1.12,.72],0,0],puxaB:[[-.6,1.05,.4],[-.36,1.42,.86],[.6,1.05,.4],[.36,1.42,.86],0,0],cabo:[[-.6,1.35,.25],[-.45,1.78,.5],[.62,1.35,.25],[.5,1.78,.5],0,0],pano:[[-.62,.95,.3],[-.75,.85,.62],[.5,.9,.42],[-.35,.98,.72],0,0],orelha:[[-.62,.82,.12],[-.85,1.0,.34],[.78,1.2,.2],[.72,1.62,.25],0,0],aspira:[[-.55,.85,.35],[-.1,.98,.72],[.62,.98,.3],[.55,1.15,.75],0,0],bebe:[[-.58,.78,.06],[-.45,.62,.3],[.6,1.02,.35],[.34,1.3,.8],0,0],gelo:[[-.55,.9,.4],[-.24,1.02,.8],[.55,.9,.4],[.24,1.02,.8],0,0]});
/* agua que flutua: bolha que treme, com borda clara e brilho */
const aguaM=(c=0x55ccff)=>new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:{value:0},amp:{value:.07},sd:{value:0},c:{value:new T.Color(c)},al:{value:1}},vertexShader:`varying vec3 n,v;uniform float t,amp,sd;void main(){vec3 p=position,m=normal;float q=sd;
#ifdef USE_INSTANCING
q+=instanceMatrix[3][0]*7.;
#endif
float a=p.x*3.+t*2.6+q,b=p.y*3.7-t*2.1+q*2.,d=p.z*3.3+t*3.1;p*=1.+amp*(sin(a)+sin(b)+sin(d))*.6;m-=amp*1.3*vec3(cos(a),cos(b),cos(d));
#ifdef USE_INSTANCING
p=(instanceMatrix*vec4(p,1.)).xyz;
#endif
vec4 w=modelViewMatrix*vec4(p,1.);n=normalize(normalMatrix*m);v=normalize(-w.xyz);gl_Position=projectionMatrix*w;}`,fragmentShader:`varying vec3 n,v;uniform vec3 c;uniform float al;void main(){vec3 q=normalize(n);float f=pow(1.-clamp(dot(q,v),0.,1.),1.7);float s=pow(max(dot(q,normalize(vec3(-.5,.75,.6))),0.),70.)*1.3+pow(max(dot(q,normalize(vec3(.55,-.6,.6))),0.),14.)*.35;vec3 k=mix(c,vec3(.86,.97,1.),f*.8)+s;gl_FragColor=vec4(k,min(1.,.34+f*.66+s)*al);
#include <colorspace_fragment>
}`});
const BSG=new T.SphereGeometry(1,64,48);const bolha=(p,c)=>{const q=new T.Mesh(BSG,aguaM(c));q.renderOrder=6;p.add(q);return q};
const BF=bolha(HD),B1=bolha(S),B2=bolha(S),LA=bolha(HD,0x4ab4ff);B1.material.uniforms.sd.value=2;B2.material.uniforms.sd.value=5;
const GO=new T.InstancedMesh(new T.SphereGeometry(1,20,14),aguaM(),120);GO.frustumCulled=false;GO.renderOrder=5;S.add(GO);
const GA=new T.InstancedMesh(new T.SphereGeometry(1,16,12),aguaM(0xffc41a),60);GA.frustumCulled=false;GA.renderOrder=5;S.add(GA);
const d3_=new T.Object3D();const gota=(m,i,x,y,z,s)=>{d3_.position.set(x,y,z);d3_.rotation.set(0,0,0);d3_.scale.setScalar(Math.max(s,.0001));d3_.updateMatrix();m.setMatrixAt(i,d3_.matrix)};
const solta=(t,n,w=1.7,z0=-1.4,z1=.9,sc=1,r0=.75)=>{GO.visible=true;for(let i=0;i<120;i++){let x=(h2(i,1)-.5)*2*w+.12*Math.sin(t*.7+i),y=.3+3*h2(i,2)+.1*Math.sin(t*.9+i*2);const z=mix(z0,z1,h2(i,3));if(Math.abs(x)<r0&&z>-.6)x=(x<0?-1:1)*(r0+.35*h2(i,6));gota(GO,i,x,y,z,i<n?(.025+.085*h2(i,4)**2.2)*sc:0)}GO.instanceMatrix.needsUpdate=true};
/* maio listrado, touca de bolinhas */
const RO=body.children.slice(0,10),MA=new T.Group();body.add(MA);
{const m=new T.MeshStandardMaterial({map:canv(64,512,g=>{for(let i=0;i<8;i++){g.fillStyle=i%2?'#ffffff':'#ff3d6a';g.fillRect(0,i*64,64,64)}}),roughness:.8});const pf=[[.0,.3],[.2,.31],[.31,.38],[.375,.5],[.395,.64],[.4,.8],[.385,.94],[.345,1.06],[.28,1.16],[.2,1.22]].map(([x,y])=>new T.Vector2(x,y));const q=new T.Mesh(new T.LatheGeometry(pf,40),m);q.scale.z=.87;q.castShadow=q.receiveShadow=true;MA.add(q);el(skin,0,1.22,0,.23,.1,.2,MA);const c=cy(skin,MA);c.scale.set(.15,.2,.15);c.position.y=1.29;for(const s of[-1,1])link(cy(M(0xff3d6a,.8),MA),V(s*.2,1.12,.2),V(s*.2,1.2,-.12),.045)}
const TO=new T.Group();HD.add(TO);{const m=new T.MeshStandardMaterial({map:canv(512,256,g=>{g.fillStyle='#ffd02e';g.fillRect(0,0,512,256);g.fillStyle='#ffffff';for(let y=0;y<4;y++)for(let x=0;x<8;x++){g.beginPath();g.arc(x*64+(y%2?32:0)+16,y*62+30,15,0,7);g.fill()}}),roughness:.45});const q=new T.Mesh(new T.SphereGeometry(1,48,24,0,6.2832,0,1.42),m);q.scale.set(.515,.47,.5);q.castShadow=true;TO.add(q);const e=new T.Mesh(new T.TorusGeometry(.5,.035,10,60),M(0xffa81a,.6));e.rotation.x=Math.PI/2;e.scale.y=.97;e.position.y=.06;TO.add(e);for(let i=0;i<22;i++){const a=i/22*6.283;el(M(0xffd02e,.6),Math.cos(a)*.52,.04,Math.sin(a)*.505,.055,.045,.055,TO)}TO.position.set(0,.13,.0);TO.rotation.x=-.33}
const su0=suit.color.clone(),wh0=wht.color.clone(),sk0=skin.color.clone();
const roupa=m=>{RO.forEach(q=>q.visible=!m);MA.visible=TO.visible=m;HG.visible=!m;suit.color.copy(m?sk0:su0);wht.color.copy(m?sk0:wh0)};
/* espuma */
const esM=M(0xffffff,.55,{emissive:0x8a9ac0,emissiveIntensity:.25}),EC=new T.Group(),EB=new T.Group();HD.add(EC);body.add(EB);
for(let i=0;i<26;i++){const a=i*2.4,r=.42*Math.sqrt(i/26);el(esM,Math.cos(a)*r,.6-.34*(r/.42)**2+.05*h2(i,1),Math.sin(a)*r*.9-.08,.1+.06*h2(i,2),null,null,EC)}
for(let i=0;i<30;i++){const a=(h2(i,3)-.5)*3.4,y=.55+.55*h2(i,4);el(esM,Math.sin(a)*.4,y,Math.cos(a)*.34,.06+.06*h2(i,5),null,null,EB)}for(const s of[-1,1])for(let i=0;i<6;i++)el(esM,s*(.33+.08*h2(i,s)),1.1+.09*h2(i,7),(h2(i,8)-.5)*.25,.085,null,null,EB);
/* sala da estacao: paineis em volta, janela redonda, corrimao */
const jaT=canv(512,512,g=>{g.fillStyle='#070626';g.fillRect(0,0,512,512);for(let i=0;i<70;i++){g.fillStyle='#fff';g.globalAlpha=.3+.7*h2(i,2);g.fillRect(h2(i,1)*512,h2(i,3)*300,3,3)}g.globalAlpha=1;const a=g.createRadialGradient(256,760,440,256,760,520);a.addColorStop(0,'#2a8af0');a.addColorStop(.8,'#5ac0ff');a.addColorStop(1,'rgba(120,200,255,0)');g.fillStyle=a;g.beginPath();g.arc(256,760,520,0,7);g.fill();g.fillStyle='#58b060';g.beginPath();g.ellipse(170,400,90,38,.3,0,7);g.fill();g.beginPath();g.ellipse(380,440,70,30,-.3,0,7);g.fill();g.fillStyle='rgba(255,255,255,.85)';for(let i=0;i<9;i++){g.beginPath();g.ellipse(60+i*50,350+60*h2(i,5)+Math.abs(i-4)*9,34,9,.1,0,7);g.fill()}});
const jan=(p,x,y,z,r,m)=>{const q=new T.Mesh(new T.CircleGeometry(r,48),bas(0xffffff,{map:jaT}));q.position.set(x,y,z);p.add(q);const t=new T.Mesh(new T.TorusGeometry(r,.1,14,50),m);t.position.set(x,y,z+.03);p.add(t);for(let i=0;i<10;i++){const a=i*.6283;el(met,x+Math.cos(a)*r*1.0,y+Math.sin(a)*r,z+.13,.035,.035,.02,p)}};
const sala=(n,cs,tr)=>{const G=mk(n),l=[],f=[];for(let k=0;k<12;k++){const z=-3.6+k*1.05;for(let j=0;j<5;j++){const y=-.55+j*1.05;for(const s of[-1,1])l.push([s*2.25,y,z,.16,.97,.97,0,0,0,cs[(k*2+j*3+(s>0?1:0))%cs.length]])}for(let i=0;i<4;i++){const x=-1.58+i*1.05;for(const y of[-1.1,4.2])l.push([x,y,z,.97,.16,.97,0,0,0,cs[(k+i*2)%cs.length]])}}for(let i=0;i<4;i++)for(let j=0;j<5;j++)l.push([-1.58+i*1.05,-.55+j*1.05,-4.15,.97,.97,.16,0,0,0,cs[(i*3+j*2)%cs.length]]);
 inst(new RB(1,1,1,3,.06),M(0xffffff,.6),l,G).castShadow=false;const b=new T.Mesh(new T.BoxGeometry(4.7,5.6,14),M(tr,.9,{side:1}));b.position.set(0,1.55,2);G.add(b);
 for(const s of[-1,1])for(const y of[.35,3.0]){link(cy(M(0x2f6af0,.4),G),V(s*2.02,y,-3.4),V(s*2.02,y,6),.035);for(let z=-3;z<4;z+=1.4)link(cy(met,G),V(s*2.18,y,z),V(s*2.02,y,z),.025)}for(const x of[-.8,.8]){const q=rb(bas(0xffffff),.18,.05,8,.02,x,4.08,.5,G);q.castShadow=false}return G};
const Ban=sala('ban',[0xb9aef0,0x9f92e6,0xc9c2f6,0x86c8e6],0x4a3a86),Lab=sala('lab',[0xe8862a,0xb8551c,0xf2b23c,0xd86a24],0x5a2a14);
jan(Ban,-.95,2.95,-3.98,.68,M(0x6a5ac8,.4));
{rb(whi,.95,1.25,.35,.06,1.15,2.4,-3.9,Ban);rb(M(0x4ac8b0,.4),.75,.5,.05,.03,1.15,2.65,-3.71,Ban);for(let i=0;i<6;i++)el(M([0xff4a6a,0xffd23d,0x3ad07a][i%3],.3,{emissive:[0xff4a6a,0xffd23d,0x3ad07a][i%3],emissiveIntensity:.5}),.88+(i%3)*.26,2.2-(i/3|0)*.2,-3.7,.05,.05,.03,Ban);const t=rb(M(0xff8ab8,.95),.62,.95,.05,.03,-1.35,1.1,-3.9,Ban);for(let i=0;i<3;i++)rb(whi,.63,.07,.06,.01,-1.35,.85+i*.2,-3.89,Ban)}
{plate('SKYLAB','#3a1a0c',1.5,Lab,1.0,3.35,-3.98,512,128,84,'#ffd23d');for(let i=0;i<5;i++){const c=new T.Mesh(new T.CircleGeometry(.42-.08*i,40),bas([0x8a3a14,0xffc23a,0xf07a24,0xfff0c8,0x8a3a14][i]));c.position.set(1.15,1.9,-4.02+.01*i+.06);Lab.add(c)}rb(M(0x7a4a2a,.6),.8,1.1,.4,.06,-1.45,2.7,-3.9,Lab);for(let i=0;i<9;i++)el(M([0xff5a3a,0xffd23d,0x9ae05a][i%3],.3,{emissive:[0xff5a3a,0xffd23d,0x9ae05a][i%3],emissiveIntensity:.6}),-1.67+(i%3)*.22,3.0-(i/3|0)*.25,-3.68,.05,.05,.03,Lab)}
/* tubo do chuveiro dos anos 70 */
const TU=new T.Group();Lab.add(TU);{const q=new T.Mesh(new T.CylinderGeometry(.86,.86,4.4,48,1,true),new T.MeshStandardMaterial({color:0xf4fbff,transparent:true,opacity:.24,side:2,depthWrite:false,roughness:.3}));q.position.y=1.6;q.renderOrder=7;TU.add(q);for(let i=0;i<6;i++){if(i==3||i==4)continue;const y=-.55+i*.86,e=i==0||i==5,t=new T.Mesh(new T.TorusGeometry(.86,e?.08:.022,10,50),e?met:whi);t.rotation.x=Math.PI/2;t.position.y=y;TU.add(t)}for(const a of[.6,2.5,3.9,5.5])link(cy(whi,TU),V(Math.cos(a)*.86,-.5,Math.sin(a)*.86),V(Math.cos(a)*.86,3.75,Math.sin(a)*.86),.012)}
/* chuveirinho com mangueira */
const CH=new T.Group();S.add(CH);{link(cy(met,CH),V(0,-.34,0),V(0,.02,0),.045);const c=new T.Mesh(new T.CylinderGeometry(.17,.07,.13,28),met);c.position.set(0,.08,.05);c.rotation.x=.9;c.castShadow=true;CH.add(c);const d=new T.Mesh(new T.CylinderGeometry(.15,.15,.02,28),dk);d.position.set(0,.125,.105);d.rotation.x=.9;CH.add(d);const p=[];for(let i=0;i<=30;i++){const v=i/30;p.push(V(.1*Math.sin(v*9)+v*1.6,-.34-.55*v+.1*Math.cos(v*9),-.25*v))}const h=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(p),70,.028,8),met);h.castShadow=true;CH.add(h)}
/* pano, xampu, garrafas, aspirador, canudo, gelo */
const PA=new T.Group();S.add(PA);{const q=new T.Mesh(new RB(.42,.05,.32,4,.02),M(0x5ae0c8,.95));q.castShadow=true;PA.add(q);rb(whi,.43,.052,.05,.01,0,0,.09,PA)}
const XA=new T.Group();S.add(XA);{rb(M(0xc05aff,.35),.42,.58,.14,.06,0,0,0,XA);plate('XAMPU','#ffffff',.36,XA,0,.05,.075,512,200,120,'#8a2ad8');rb(whi,.12,.12,.09,.03,0,.34,0,XA)}
const GF=[0,1,2].map(()=>{const g=new T.Group();S.add(g);const c=new T.Mesh(new T.CylinderGeometry(.16,.16,.5,28),M(0x7accff,.15,{transparent:true,opacity:.75}));c.castShadow=true;g.add(c);const n=new T.Mesh(new T.CylinderGeometry(.06,.15,.13,24),M(0xa8e0ff,.15,{transparent:true,opacity:.75}));n.position.y=.31;g.add(n);const t=cy(M(0x2a5ad8,.4),g);t.scale.set(.07,.08,.07);t.position.y=.41;plate('1 L','#ffffff',.27,g,0,0,.165,256,160,110,'#2a5ad8');return g});
const AS=new T.Group();S.add(AS);{const m=M(0xffc81f,.4);link(cy(m,AS),V(0,0,-.35),V(0,0,.12),.075);const c=new T.Mesh(new T.CylinderGeometry(.2,.08,.22,28,1,true),M(0x2b2f42,.5,{side:2}));c.rotation.x=Math.PI/2;c.position.z=.22;AS.add(c);const p=[];for(let i=0;i<=20;i++){const v=i/20;p.push(V(.5*v*v*2,-.8*Math.sin(v*2.2),-.35-.9*v))}AS.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(p),60,.06,10),dk))}
const CA=cy(redM,S),IC=new T.Group();S.add(IC);{const m=new T.MeshStandardMaterial({color:0xbfeaff,roughness:.12,flatShading:true,emissive:0x2a6a9a,emissiveIntensity:.35});for(let i=0;i<9;i++){const q=new T.Mesh(new T.IcosahedronGeometry(1,0),m);const a=i*2.4;q.position.set(i?Math.cos(a)*.2:0,i?(h2(i,1)-.5)*.36:0,i?Math.sin(a)*.2:0);q.scale.setScalar(i?.1+.08*h2(i,2):.24);q.rotation.set(i,i*2,0);q.castShadow=true;IC.add(q)}}
const PT=new T.InstancedMesh(new T.OctahedronGeometry(1,0),new T.MeshStandardMaterial({color:0xffffff,roughness:.15,flatShading:true,emissive:0x4a9ae0,emissiveIntensity:.4}),200);PT.frustumCulled=false;S.add(PT);
/* escotilha */
const ESC=new T.Group();Ban.add(ESC);{const q=new T.Mesh(new T.CylinderGeometry(1.0,1.0,.16,44),M(0xff8a3a,.45));q.rotation.x=Math.PI/2;q.castShadow=true;ESC.add(q);const r=new T.Mesh(new T.TorusGeometry(1.0,.1,14,50),met);r.position.z=.06;ESC.add(r);const v=new T.Mesh(new T.TorusGeometry(.3,.05,12,36),redM);v.position.set(0,-.35,.25);ESC.add(v);link(cy(redM,ESC),V(-.3,-.35,.25),V(.3,-.35,.25),.035);link(cy(redM,ESC),V(0,-.65,.25),V(0,-.05,.25),.035);plate('SAÍDA','#d81a3a',1.15,ESC,0,.42,.1,512,150,110)}
/* la fora */
const Fo=mk('fora');const FT=pl(earT,Fo,{emissive:0x06143a});FT.scale.setScalar(7);FT.position.set(1.0,-8.0,-7);const CB=new T.Group();Fo.add(CB);{link(cy(met,CB),V(-7,2.02,.42),V(7,2.02,.42),.035);for(let i=0;i<4;i++){const g=new T.Group();Fo.add(g);g.position.set(-3.6+i*1.75,4.9,-6);g.rotation.set(.3,.25,.12);rb(M(0x1f3fa8,.35,{metalness:.3}),1.5,2.4,.05,.02,0,0,0,g);for(let k=0;k<5;k++)rb(whi,1.5,.03,.06,.01,0,-1+k*.5,0,g);rb(whi,.03,2.4,.06,.01,0,0,0,g)}link(cy(whi,Fo),V(-6,3.5,-6),V(4,4.6,-6),.12)}
/* maquina que recicla */
const Mq=mk('maq');{const g=new T.Mesh(new T.CircleGeometry(12,50),M(0x3ab89a,.85));g.rotation.x=-Math.PI/2;g.receiveShadow=true;Mq.add(g)}
const MB=new T.Group();Mq.add(MB);{rb(M(0x8a5af0,.4),2.5,1.35,1.0,.16,0,1.0,0,MB);rb(M(0x6a3ad0,.5),2.6,.16,1.1,.06,0,.32,0,MB);for(const s of[-1,1])for(const z of[-.3,.3])rb(dk,.2,.26,.2,.05,s*1.05,.13,z,MB);[['SUOR',0x35b8ff],['BAFO',0x3ad070],['XIXI',0xffb01a]].forEach(([n,c],i)=>{const x=-.8+i*.8,q=new T.Mesh(new T.CylinderGeometry(.33,.12,.36,28,1,true),M(c,.4,{side:2}));q.position.set(x,1.85,0);q.castShadow=true;MB.add(q);plate(n,'#'+c.toString(16).padStart(6,'0'),.62,MB,x,2.22,.36,320,130,96)});link(cy(met,MB),V(1.2,.95,.15),V(1.5,.95,.15),.09);link(cy(met,MB),V(1.5,.95,.15),V(1.5,.78,.15),.09)}
const MF=face(MB,.62);MF.position.set(-.1,1.0,-.06);const CP=new T.Mesh(new T.CylinderGeometry(.24,.18,.5,30,1,true),new T.MeshStandardMaterial({color:0xe8f8ff,transparent:true,opacity:.4,side:2,roughness:.1,depthWrite:false}));CP.renderOrder=8;Mq.add(CP);CP.position.set(1.5,.27,.15);const CW=cy(M(0x4ab8ff,.1,{emissive:0x1a5a9a,emissiveIntensity:.4}),Mq);
/* paletas */
const CF={ban:[0x1a1440,0x3a2a70,0,0,0xfff2e6,2.3,-2.2,6.5,6,0xf4f0ff,0x8a78c8,1.0,.32],lab:[0x3a1a0c,0x5a2a14,0,0,0xffe8c8,2.6,-2.2,6.5,6,0xfff0d8,0xa85a28,1.15,.35],fora:[0x030212,0x0c0a34,2.2,.9,0xfff4e4,3.1,-3.5,4,5,0xb0c0ff,0x2a3a8a,.85,.28],maq:[0x18b8d8,0xc8fff0,0,0,0xfff4e4,2.9,-3,6,5,0xf0ffff,0x4ab8a0,1.15,.35]};
const SH=[
{s:'ban',k:'gruda',c:[.15,1.85,5.2,.05,1.5,0],d:[0,1.8,4.5,.03,1.55,0],p:'rosto',x:'shock',nN:1},
{s:'ban',k:'naocai',c:[-.5,2.0,7.6,.05,1.6,0],d:[.1,1.9,6.8,.05,1.6,0],p:'mang',x:'worry',N:[.95,2.75,.2,.72]},
{s:'ban',k:'balanca',c:[0,1.75,5.4,0,1.55,0],d:[0,1.75,4.6,0,1.6,0],p:'fall',x:'angry',nN:1},
{s:'fora',k:'capa',c:[-.4,1.9,6.6,0,1.6,0],d:[.1,1.85,4.9,0,1.65,0],p:'cabo',x:'worry',N:[-.72,2.85,.1,.5]},
{s:'ban',k:'encheu',c:[.2,1.8,4.6,0,1.55,0],d:[0,1.8,4.2,0,1.55,0],p:'puxaB',x:'shock',nN:1},
{s:'fora',k:'cabo',c:[-1.0,2.1,7.2,0,1.65,0],d:[.8,1.9,6.6,0,1.65,0],p:'cabo',x:'shock',N:[.85,2.9,.1,.6]},
{s:'ban',k:'cade',c:[.3,1.9,6.2,0,1.5,0],d:[.1,1.85,5.6,0,1.5,0],p:'shrug',x:'flat',nN:1},
{s:'ban',k:'pano',c:[-.4,1.85,6.6,0,1.5,0],d:[.1,1.8,5.8,.05,1.5,0],p:'pano',x:'flat',N:[.74,2.68,.2,.6]},
{s:'ban',k:'nunca',c:[.1,1.8,4.4,0,1.6,0],d:[0,1.8,4.0,0,1.62,0],p:'hips',x:'worry',nN:1},
{s:'lab',k:'tubo',c:[-.6,2.0,8.4,.1,1.55,0],d:[.2,1.95,7.4,.1,1.55,0],p:'dig',x:'happy',N:[.95,2.55,.95,.5]},
{s:'lab',k:'orelha',c:[.1,1.8,5.4,.1,1.6,0],d:[0,1.8,4.8,.1,1.6,0],p:'orelha',x:'shock',nN:1},
{s:'lab',k:'aspira',c:[.4,2.0,7.4,.05,1.55,0],d:[-.1,1.9,6.6,.05,1.55,0],p:'aspira',x:'worry',N:[.8,2.85,.3,.56]},
{s:'ban',k:'chorar',c:[.1,1.8,4.3,0,1.62,0],d:[0,1.8,3.7,0,1.68,0],p:'idle',x:'worry',nN:1},
{s:'ban',k:'lagrima',c:[.15,1.85,3.7,.02,1.72,0],d:[0,1.82,3.2,.02,1.7,0],p:'idle',x:'worry',N:[.47,2.42,-.1,.34]},
{s:'ban',k:'sair',c:[.2,1.9,6.6,.15,1.55,0],d:[.1,1.85,6.0,.2,1.55,0],p:'point',x:'smug',nN:1},
{s:'fora',k:'ferve',c:[-.3,1.95,6.8,0,1.75,0],d:[.2,1.9,6.0,0,1.75,0],N:[-.78,2.95,.2,.58]},
{s:'ban',k:'decide',c:[-.1,1.8,5.2,0,1.5,0],d:[0,1.8,4.6,0,1.5,0],p:'gelo',x:'angry',nN:1},
{s:'ban',k:'xixi',c:[.4,1.8,5.4,.1,1.6,0],d:[.1,1.8,4.4,.08,1.6,0],p:'bebe',x:'happy',N:[-.5,2.6,-.2,.46]},
{s:'ban',k:'dequem',c:[.05,1.75,4.4,0,1.6,0],d:[0,1.75,4.0,0,1.62,0],p:'panic',x:'shock',nN:1},
{s:'maq',k:'maq',c:[-.6,2.1,11.2,.3,1.62,0],d:[.5,1.95,10.0,.3,1.62,0],N:[-1.0,3.2,.3,.7]},
{s:'ban',k:'fim',c:[.2,1.85,6.0,0,1.5,0],d:[0,1.8,5.2,.03,1.5,0],p:'hips',x:'happy',N:[.7,2.42,.0,.42]}];
const st=L.map((l,i)=>i?l.t-.12:0);st.push(D.frames/D.fps);
/* FRAME */
window.draw=(f,cover)=>{const t=f/D.fps;let i=0;while(i<SH.length-1&&t>=st[i+1])i++;const s=SH[i],a=t-st[i],du=st[i+1]-st[i],u=cl(a/du),k=s.k,sc=s.s,env=(D.env[f]||0)*.6+(D.env[f+1]||0)*.4,e=u*(1.6-.6*u),is=(...l)=>l.includes(k);
 for(const n in sets)sets[n].visible=n==sc;const wz=L[i].w!='n',on=t>=L[i].t-.03&&t<L[i].t+L[i].d,talkZ=wz&&on,talkN=!wz&&on;
 const TB=1.5,tb=a-TB;const cp=s.c.map((v,j)=>mix(v,s.d[j],e)),po=V(cp[0],cp[1],cp[2]),lo=V(cp[3],cp[4],cp[5]);if(cover){po.y+=.3;lo.y+=.3}po.sub(lo).multiplyScalar(1.08).add(lo);po.lerp(lo,.12*Math.exp(-a*7)*(i?1:0));
 const t2=k=='fim'?ss(du-.95,du-.35,a):0;let sk={gruda:.012,cabo:.01}[k]||0;if(k=='balanca')sk=tb>0?.05*Math.exp(-tb*3):.02;if(k=='ferve')sk=a<1.5?.02:.03*Math.exp(-(a-1.5)*3);if(k=='dequem')sk=.04*Math.exp(-a*3);
 po.x+=Math.sin(t*61)*sk+Math.sin(t*.9)*.03;po.y+=Math.cos(t*53)*sk+Math.sin(t*.7)*.02;cam.position.copy(po);cam.up.set(sc=='maq'?0:Math.sin(t*.7)*.045,1,0);cam.lookAt(lo);cam.updateMatrixWorld();sky.position.copy(cam.position);
 const c=CF[sc];U.a.value.set(c[0]);U.b.value.set(c[1]);U.s.value=c[2];U.n.value=c[3];U.t.value=t;U.be.value=0;key.color.set(c[4]);key.intensity=c[5];key.position.set(c[6],c[7],c[8]);key.target.position.set(0,1,0);hemi.color.set(c[9]);hemi.groundColor.set(c[10]);hemi.intensity=c[11];S.environmentIntensity=c[12];S.fog=null;rim.color.set(0x9ab0ff);rim.intensity=2;lamp.intensity=.3;nl.distance=3;
 for(const q of[...FL_,...FM,BF,B1,B2,LA,GO,GA,CH,PA,XA,...GF,AS,CA,IC,PT,duck,EC,EB])q.visible=false;FOG.intensity=0;scf.visible=false;TU.visible=sc=='lab';TU.position.set(0,0,0);ESC.visible=k=='sair';ESC.position.set(.85,2.0,-2.0);CB.visible=k=='cabo'||k=='capa';
 [BF,B1,B2,LA,GO,GA].forEach(q=>{q.material.uniforms.t.value=t;q.material.uniforms.al.value=1});BF.material.uniforms.c.value.set(0x55ccff);B1.material.uniforms.c.value.set(0x55ccff);BF.material.uniforms.amp.value=.09;B1.material.uniforms.amp.value=.08;GO.material.uniforms.amp.value=.06;
 /* ze */
 Z.visible=!!s.p;N.visible=!s.nN&&!cover;if(N.visible){N.position.set(...s.N.slice(0,3));N.scale.setScalar(s.N[3])}
 const mai=sc!='fora';roupa(mai);Z.scale.setScalar(1);Z.position.set(.03*Math.sin(t*1.1),.05*Math.sin(t*1.7),0);Z.rotation.set(0,0,.05*Math.sin(t*1.3));let HX=0,HY=0,HZ=0;
 const naCara=(k_,am=.09)=>{BF.visible=true;BF.position.set(.02*Math.sin(t*5),mix(-.1,.02,k_),mix(.42,.1,k_));BF.scale.set(mix(.36,.68,k_),mix(.27,.66,k_),mix(.25,.62,k_));BF.material.uniforms.amp.value=am};
 if(k=='gruda'){naCara(.08*u,.11);solta(t,60);CH.visible=true;CH.position.set(1.0,1.25+.05*Math.sin(t*2),.2);CH.rotation.set(0,-.5,.5+.1*Math.sin(t*2.4))}
 if(k=='naocai'){naCara(0,.08);CH.visible=true;const h_=V(-.72,1.45,.6).add(Z.position);CH.position.copy(h_);CH.rotation.set(.2,-1.2,.35);CH.scale.setScalar(.95);GO.visible=true;for(let j=0;j<120;j++){const v=(j/120+t*.16)%1,w=1-(j%3)*.0;gota(GO,j,h_.x-.12-v*1.0+.14*Math.sin(j*3+t)*v,h_.y+.2+v*1.5+.18*Math.cos(j*5)*v,h_.z+.15+.5*v*(h2(j,2)-.3),j%4==0?.035+.15*v*h2(j,3):.02+.03*h2(j,4)*(1-v))}GO.instanceMatrix.needsUpdate=true;Z.position.x+=.12}else CH.scale.setScalar(1);
 if(k=='balanca'){if(tb<0){HY=Math.sin(a*26)*.55;Z.rotation.z=.1*Math.sin(a*13);naCara(.05,.16);BF.position.x=-.1*Math.sin(a*26-.7);solta(t,70)}else{naCara(ss(0,.3,tb),.05+.16*Math.exp(-tb*3));solta(t,110,1.7,-1.2,1.0,1.25,.85)}}
 if(k=='encheu'){naCara(0,.1);BF.position.z=.62+.05*Math.sin(t*6);BF.position.y=-.2;BF.scale.set(.42,.3,.36);solta(t,60)}
 if(sc=='fora')FT.rotation.set(1.25,0,t*.03+2.2);
 if(k=='capa'){const q=ss(1.7,3.9,a);Z.position.set(.05*Math.sin(t),-.05+.05*Math.sin(t*1.6),0);BF.visible=q>.01;BF.position.set(0,mix(-.42,-.1,q),.12);BF.scale.set(.5,mix(.06,.38,q),.44);BF.material.uniforms.amp.value=.05}
 if(k=='cabo'){Z.position.set(-.1+.03*Math.sin(t*4),-.05,0);Z.rotation.z=-.12+.06*Math.sin(t*4.2);BF.visible=true;BF.position.set(0,-.04,.13);BF.scale.set(.5,.43,.44);BF.material.uniforms.amp.value=.06;CB.position.x=-((a*.9)%1.4)}else CB.position.x=0;
 if(k=='cade'){solta(t,34);B1.visible=true;B1.position.set(-.95,2.35+.08*Math.sin(t),.1);B1.scale.setScalar(.2)}
 if(k=='pano'){const w=Math.sin(t*9);PA.visible=XA.visible=true;PA.position.set(-.5+.07*w,1.02+.1*w,.8).add(Z.position);PA.rotation.set(1.1,.3,.5+.2*w);XA.position.set(.78,1.72+.06*Math.sin(t*1.8),.45);XA.rotation.set(.15*Math.sin(t),-.25+.3*Math.sin(t*.9),.2*Math.sin(t*1.2));EC.visible=a>1.9;EC.scale.setScalar(Math.max(.01,ss(1.9,2.5,a)));solta(t,22)}
 if(k=='nunca')solta(t,26);
 if(k=='tubo'){Z.position.set(0,.25+.04*Math.sin(t*2),0);GF.forEach((g,j)=>{const q=pop(a-2.4-j*.22);g.visible=q>0;g.position.set(-1.32,2.55-j*.78+.04*Math.sin(t*2+j),1.0);g.rotation.set(0,.25*Math.sin(t+j),.12*Math.sin(t*1.4+j));g.scale.setScalar(q*1.05+.001)});GO.visible=true;for(let j=0;j<120;j++){const an=h2(j,1)*6.283+t*.4,r=.5+.25*h2(j,2);gota(GO,j,Math.cos(an)*r,.1+2.9*h2(j,3)+.05*Math.sin(t*2+j),Math.sin(an)*r,j<80?.02+.07*h2(j,4)**2:0)}GO.instanceMatrix.needsUpdate=true}
 if(k=='orelha'){TU.position.z=-1.6;B1.visible=true;B1.position.set(.5,1.7,.05).add(Z.position);B1.scale.set(.22,.27,.24);if(a>1.0){PA.visible=true;PA.position.set(.75+.06*Math.sin(t*12),1.72+.05*Math.cos(t*12),.32).add(Z.position);PA.rotation.set(1.2,0,1.2)}solta(t,30,1.6)}
 if(k=='aspira'){TU.position.set(-.55,0,-2.2);AS.visible=true;const h_=V(.55,1.17,.8).add(Z.position);AS.position.copy(h_);AS.rotation.set(-.55,-.95,0);const tip=h_.clone().add(V(-.24,.18,.12));GO.visible=true;for(let j=0;j<120;j++){const v=(h2(j,1)+t*.32)%1,x0=-1.35+.9*h2(j,2),y0=.9+2.1*h2(j,3),z0=.3+.9*h2(j,5),q=v*v*v;gota(GO,j,mix(x0,tip.x,q)+.05*Math.sin(t*3+j),mix(y0,tip.y,q),mix(z0,tip.z,q),j<70?(.03+.09*h2(j,4)**2)*(1-.75*q)*Math.min(1,v*8):0)}GO.instanceMatrix.needsUpdate=true;duck.visible=true;duck.position.set(-.86,2.5+.05*Math.sin(t*1.5),-.2);duck.rotation.set(.2,-.3,.35+.2*Math.sin(t));duck.scale.setScalar(.8)}
 if(k=='chorar'){LA.visible=true;const q=ss(.35,1.3,a);LA.position.set(-.165,-.06,.47);LA.scale.setScalar(.02+.07*q);LA.material.uniforms.amp.value=.06}
 if(k=='lagrima'){LA.visible=true;const g=ss(1.0,2.4,a),m1=ss(2.6,3.5,a),m2=ss(3.7,4.5,a),x=mix(mix(-.165,0,m1),.165,m2),y=mix(mix(-.05,-.08,m1),.02,m2),z=mix(mix(.47,.54,m1),.48,m2);LA.position.set(x+.006*Math.sin(t*9),y,z);const r=mix(.09,.17,g);LA.scale.set(r*(1+.3*Math.sin(m1*3.14)+.25*Math.sin(m2*3.14)),r,r*.8);LA.material.uniforms.amp.value=.07}
 if(k=='sair'){Z.position.x-=.35;PA.visible=true;PA.position.set(-.55,1.0,.32).add(Z.position);PA.rotation.set(1.4,0,.1);PA.scale.setScalar(1.3)}else PA.scale.setScalar(1);
 if(k=='ferve'){const q=a-1.62,fz_=ss(0,.5,q),b=ss(.05,1.2,a);B1.visible=q<.5;B1.position.set(.05,1.85,0);B1.scale.setScalar(.72*(1-.75*fz_)*(1+.05*Math.sin(t*40)*b));B1.material.uniforms.amp.value=.06+.2*b;B1.material.uniforms.t.value=t*(1+b);GO.visible=q<.6;for(let j=0;j<120;j++){const v=(h2(j,1)+t*1.3)%1,an=h2(j,2)*6.283,ph=Math.acos(2*h2(j,3)-1),r=(j<60?.55*v:.6+1.5*v);gota(GO,j,.05+Math.sin(ph)*Math.cos(an)*r,1.85+Math.cos(ph)*r,Math.sin(ph)*Math.sin(an)*r,(j<60?.03+.08*h2(j,4):(.02+.07*h2(j,5))*(1-v))*b*(1-fz_))}GO.instanceMatrix.needsUpdate=true;FM.forEach(q_=>q_.material.color.set(0xdff2ff));fumo(.05,1.7,.3,t*1.6,.5*b*(1-.6*fz_),5);if(q>0){PT.visible=true;for(let j=0;j<200;j++){const an=h2(j,1)*6.283,ph=Math.acos(2*h2(j,2)-1),r=(.25+1.75*h2(j,3))*(1-Math.exp(-q*2.4));d3_.position.set(.05+Math.sin(ph)*Math.cos(an)*r,1.85+Math.cos(ph)*r*1.15,Math.sin(ph)*Math.sin(an)*r);d3_.rotation.set(t*2+j,t*1.4+j,0);d3_.scale.setScalar((.025+.07*h2(j,4)**2)*Math.min(1,q*4));d3_.updateMatrix();PT.setMatrixAt(j,d3_.matrix)}PT.instanceMatrix.needsUpdate=true;IC.visible=true;IC.position.set(.05,1.85,.0);IC.scale.setScalar(1.25*fz_+.01);IC.rotation.set(t*.4,t*.7,0)}FOG.color.set(0x9ad8ff);FOG.position.set(0,1.9,1.6);FOG.intensity=3}
 if(k=='decide'){IC.visible=true;IC.position.set(0,1.05+.02*Math.sin(t*30),.98).add(Z.position);IC.scale.setScalar(.95);IC.rotation.set(.3,t*.5,0);FM.forEach(q=>q.material.color.set(0xeaf8ff));fumo(0,1.15,1.1,t*.7,.28,.7);solta(t,16)}
 if(k=='xixi'){const y=ss(2.35,2.9,a),q=1-.35*u;B1.visible=true;const w=V(.42,1.42,1.0).add(Z.position);B1.position.copy(w);B1.scale.setScalar(.33*q);B1.material.uniforms.c.value.set(0x55ccff).lerp(new T.Color(0xffc21a),y);CA.visible=true;link(CA,V(.03,1.5,.48).add(Z.position),w.clone().add(V(-.06,.0,-.02)),.022);solta(t,14)}
 if(k=='dequem'){GA.visible=true;for(let j=0;j<60;j++){const v=a*(1.1+1.6*h2(j,1)),an=(h2(j,2)-.5)*1.9,b=(h2(j,3)-.45)*1.3;gota(GA,j,Math.sin(an)*v,1.5+Math.sin(b)*v,.5+Math.cos(an)*v*.8,(.03+.05*h2(j,4))*(v>4?0:1))}GA.instanceMatrix.needsUpdate=true}
 if(k=='maq'){MB.scale.set(1+.012*Math.sin(t*26),1-.014*Math.sin(t*26),1);GO.visible=GA.visible=true;for(let j=0;j<120;j++){const tr=j%2,v=(h2(j,1)+t*.75)%1,x=-.8+tr*.8+(h2(j,2)-.5)*.35*(1-v);if(j<50){if(tr)gota(GO,j,x+.12*Math.sin(t*3+j)*(1-v),3.4-v*1.45,.05,.05+.05*h2(j,3));else gota(GO,j,x,3.5-v*1.6,.05,.045+.03*h2(j,3))}else if(j<62){const w=((j-50)/12+t*1.6)%1;gota(GO,j,1.5,.76-w*.42*(1-.55*u),.15,.05)}else gota(GO,j,0,0,0,0)}for(let j=0;j<60;j++){const v=(h2(j,1)+t*.8)%1;gota(GA,j,.8+(h2(j,2)-.5)*.35*(1-v),3.5-v*1.6,.05,j<22?.045+.03*h2(j,3):0)}GO.instanceMatrix.needsUpdate=GA.instanceMatrix.needsUpdate=true;const h=.04+.4*u;CW.scale.set(.2,h,.2);CW.position.set(1.5,.03+h/2,.15);MF.userData.ey.forEach(q=>q.scale.y=(t*.5)%1<.05?.1:1)}
 if(k=='fim'){EC.visible=EB.visible=true;EC.scale.setScalar(1);solta(t,34);if(t2>0){BF.visible=true;const q=1-t2;BF.position.set(-1.3*q,-.1+.5*q,.42+1.1*q);BF.scale.set(.36,.27,.25);BF.material.uniforms.amp.value=.1+.1*Math.sin(t2*3)}}
 if(cover){EC.visible=false}
 if(Z.visible){let x=E_[s.x||'flat'],p=P[s.p||'idle'];if(k=='balanca'&&tb>0){x=E_.shock;p=P.panic}if(k=='orelha'&&a>1)x=E_.happy;if(k=='xixi'&&a>2.4)x=E_.shock;if(k=='sair'&&u>.6)x=E_.happy;if(k=='nunca'&&u>.6)x=E_.shock;if(k=='capa'&&a>2.6)x=E_.shock;if(k=='fim'){if(a>3.1)p=P.you;if(t2>.7){p=P.rosto;x=E_.shock}else if(a>.5)x=E_.smug}
  const en=ss(0,.16,a);p=p.map((q,j)=>Array.isArray(q)?q.map((v,m)=>mix(P.idle[j][m],v,i==0?1:.35+.65*en)):q);if(k=='cabo'){const w=Math.sin(t*5)*.16;p[1]=[p[1][0]+w,2.04,.44];p[3]=[p[3][0]-w,2.04,.44]}if(k=='capa'){p[1]=[-.55,2.04,.44];p[3]=[.55,2.04,.44]}
  arms(p,t,is('gruda','dequem')||(k=='balanca'));AR.forEach(A=>{A.sh.position.x=A.s*.34});
  const b_=Math.sin(t*2.4)*.012;body.scale.set(1-b_*.5,1+b_,1);HD.position.y=1.72+b_*1.5+(talkZ?env*.03:0);
  const lk={gruda:[.25*Math.sin(t*7),-.75],naocai:[-.8,.4],balanca:tb>0?[.4*Math.sin(t*6),.0]:[0,0],capa:[.1*Math.sin(t*2),-.6],encheu:[0,-.5],cabo:[.7,.4],cade:[Math.sin(t*2.6)*.9,.2],pano:[-.6,-.7],nunca:[.6,.35],tubo:[Math.sin(t*2)*.4,.3],orelha:a>1?[.8,.1]:[-.7,.3],aspira:[-.5,.2],chorar:[.2,.35],lagrima:[mix(-.8,.8,ss(2.4,4.4,a)),-.35],sair:[.8,.2],decide:[0,-.9],xixi:a<2.3?[.5,-.4]:[0,.05],dequem:[.3*Math.sin(t*9),.1],fim:t2>0?[-.6,.1]:a<.5?[0,.4]:[0,.05]}[k]||[0,0];
  HD.rotation.set(HX-lk[1]*.2+(talkZ?Math.sin(t*6)*.025:0),HY+lk[0]*.4+Math.sin(t*1.1)*.03,HZ+Math.sin(t*1.7)*.03);if(k=='lagrima'){HD.rotation.set(.02,.03*Math.sin(t),.03*Math.sin(t*1.7))}
  LG.forEach(l=>{const w=is('dequem')||(k=='balanca')?Math.sin(t*15+(l.s>0?0:3.14)):0,b=.13*Math.sin(t*2.1+l.s);l.b.position.set(l.s*.27,.05+Math.max(0,w)*.18,.07+w*.16+b);link(l.a,V(l.s*.18,.55,0),V(l.b.position.x,l.b.position.y+.07,l.b.position.z-.05),.145);l.b.rotation.x=.35});
  const bl=(t*.37+.13)%1<.045||(t*.61+.4)%1<.03?.1:1,fe=k=='cabo'?.25+.2*Math.abs(Math.sin(t*4)):1;eyes.forEach(([g,q])=>{g.scale.y=x.e*fe*(i==0&&a<.3?1:bl);g.scale.x=mix(1,x.e,.5);q.position.set(lk[0]*.045,cl(lk[1],-1,1)*.045,0)});brows.forEach((q,j)=>{const m=j?1:-1;q.position.y=.215+x.b+(talkZ?env*.012:0);q.rotation.z=Math.PI/2+m*x.r});
  const suga=k=='xixi'&&a<2.35;mouth(suga?.05:x.w*(talkZ?1-env*.18:1),suga?0:x.s,suga?.03:talkZ?.012+env*.12:x==E_.shock?.07:x==E_.happy?.05:0);cheek.forEach(q=>q.visible=false)}
 if(N.visible){nl.intensity=.4;N.position.y+=Math.sin(t*2.3)*.045;N.lookAt(cam.position.x*.6,cam.position.y,cam.position.z);N.rotation.z+=Math.sin(t*1.9)*.07;cyan.color.set(0x4df3ff);nb.forEach((q,j)=>{const v=talkN?.02+env*.075*(.5+.5*Math.sin(t*31+j*1.7)):.012;q.scale.set(.02,v,.012)});const q=(t*.43)%1<.04?.15:1;ne.forEach(m=>m.scale.y=.045*q)}else nl.intensity=0;nl.position.set(0,0,.5);
 R.render(S,cam);o.drawImage(R.domElement,0,0,W,H);
 const vg=o.createRadialGradient(W/2,H*.45,H*.3,W/2,H*.5,H*.72);vg.addColorStop(0,'rgba(5,3,25,0)');vg.addColorStop(1,'rgba(5,3,25,.3)');o.fillStyle=vg;o.fillRect(0,0,W,H);
 if(cover){txt(cover[0],W/2,280,`900 ${cover[2]||140}px Poppins`,'#fff',30);txt(cover[1],W/2,460,`900 ${cover[3]||150}px Poppins`,'#ffd23d',32);return}
 if(t<3.5)qbox(t,t<.3?mix(.92,1,ss(0,.3,t)):1-ss(3.3,3.5,t)*.999);
 if(k=='capa')pill('ACONTECEU EM 2013',270,pop(a-1.4),'#ff3d5a',66);
 if(k=='cabo')pill('1,5 LITRO NO CAPACETE',270,pop(a-.2),'#ff3d5a',62);
 if(k=='cade')pill('E O PIOR VEM NO FINAL...',270,pop(a-.2),'#8a3ad0',58);
 if(k=='pano')pill('SEM CHUVEIRO, SEM ENXAGUAR',270,pop(a-.9),'#0f8a9a',52);
 if(k=='tubo')pill(a<2.3?'ANOS 70: ESTAÇÃO SKYLAB':'SÓ ~3 LITROS',270,a<2.3?pop(a-.3):pop(a-2.4),a<2.3?'#8a3a14':'#2a5ad8',a<2.3?56:84);
 if(k=='aspira'){const m=Math.floor(133*ss(.1,1.9,a));pill('TEMPO DE BANHO',190,pop(a-.05),'#8a3a14',52);big(`${m/60|0}h${String(m%60).padStart(2,'0')}`,350,pop(a-.1),m>=120?'#ff5a6a':'#ffd23d',130)}
 if(k=='lagrima')pill('A LÁGRIMA NÃO CAI!',270,pop(a-.9),'#2a5ad8',66);
 if(k=='ferve')pill(a<1.62?'NO VÁCUO: FERVE!':'...E CONGELA!',270,a<1.62?pop(a-.2):pop(a-1.62),a<1.62?'#ff3d5a':'#2a8ad8',76);
 if(k=='xixi'&&a>2.35)pill('XIXI!',270,pop(a-2.35),'#d89a10',110);
 if(k=='maq'){big('98%',300,pop(a-1.4),'#ffd23d',170);if(a>1.5)txt('DA ÁGUA É RECICLADA',W/2,385,'800 50px Poppins','#fff',14)}
 if(k=='fim'){if(a>.45&&a<2.9)pill('SEGUE O ZÉ',270,pop(a-.5)*(1+.03*Math.sin(t*7)),'#ff3d5a',78);if(a>=3.0)pill('CONTA NOS COMENTÁRIOS',270,pop(a-3.0),'#ff3d5a',54)}
 captions(i,t)};
window.shots=st;draw(0);window.ready=true;
