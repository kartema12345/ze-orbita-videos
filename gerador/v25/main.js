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
function qbox(a,k){o.save();o.translate(W/2,205);o.scale(k,k);o.shadowColor='rgba(5,3,25,.45)';o.shadowBlur=26;o.shadowOffsetY=8;o.fillStyle='#fff';o.beginPath();o.roundRect(-405,-84,810,206,42);o.fill();o.shadowColor='transparent';o.fillStyle='#ff3d5a';o.beginPath();o.roundRect(-215,-122,430,72,36);o.fill();o.textAlign='center';o.fillStyle='#fff';o.font='800 38px Poppins';o.fillText('PERGUNTA DO DIA',0,-72);o.fillStyle='#1c1440';o.font='900 52px Poppins';o.fillText('E se a Terra tivesse',0,22,750);o.fillText('o dobro do tamanho?',0,90,750);o.restore()}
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

const EA=pl(earT,S,{fog:false}),AT=new T.Mesh(new T.SphereGeometry(1,64,48),new T.ShaderMaterial({transparent:true,depthWrite:false,side:1,blending:T.AdditiveBlending,vertexShader:'varying vec3 n,v;void main(){vec4 w=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-w.xyz);gl_Position=projectionMatrix*w;}',fragmentShader:'varying vec3 n,v;void main(){float f=pow(clamp(-dot(n,v)*3.2,0.,1.),1.6);gl_FragColor=vec4(vec3(.25,.6,1.)*f*.9,f);}'}));S.add(AT);EA.castShadow=EA.receiveShadow=false;
const terra=(x,y,z,s,r=0,rx=.3)=>{EA.visible=AT.visible=true;EA.position.set(x,y,z);EA.scale.setScalar(s);EA.rotation.set(rx,r,0);AT.position.copy(EA.position);AT.scale.setScalar(s*1.06)};
const FO=new T.Group();S.add(FO);{const pf=[[0,-1.0],[.42,-1.0],[.52,-.6],[.55,0],[.48,.55],[.28,1.0],[0,1.32]].map(q=>new T.Vector2(...q)),b=new T.Mesh(new T.LatheGeometry(new T.SplineCurve(pf).getPoints(40).map(q=>new T.Vector2(Math.max(0,q.x),q.y)),40),M(0xf6f7ff,.35));b.castShadow=true;FO.add(b);const n=new T.Mesh(new T.ConeGeometry(.3,.46,32),redM);n.position.y=1.17;FO.add(n);for(let i=0;i<3;i++){const g=new T.Group();g.rotation.y=i*2.094+.5;FO.add(g);const f=rb(redM,.42,.62,.07,.03,.6,-.88,0,g);f.rotation.z=.35}const w=new T.Mesh(new T.TorusGeometry(.33,.06,14,40),met);w.position.set(0,.15,.54);FO.add(w);const v=new T.Mesh(new T.CircleGeometry(.33,40),M(0x14204a,.2));v.position.set(0,.15,.575);FO.add(v)}
function opc(a,b,k,sel=-1,ca='#e0701a',cb='#c8321a'){if(k<=0)return;o.save();o.translate(W/2,285);o.scale(k,k);[[a,-1,ca],[b,1,cb]].forEach(([s,d,c],i)=>{const on=sel==i,z=sel<0||on?1:.86;o.save();o.translate(d*232,0);o.scale(z*(on?1.1:1),z*(on?1.1:1));o.globalAlpha=sel<0||on?1:.55;o.fillStyle=c;o.strokeStyle='#fff';o.lineWidth=on?12:7;o.beginPath();o.roundRect(-186,-62,372,124,36);o.fill();o.stroke();o.fillStyle='#fff';o.textAlign='center';o.font='900 62px Poppins';o.fillText(s,0,22);o.restore()});txt('ou',0,16,'900 50px Poppins','#ffd23d',14);o.restore()}
const vul=(p,x,z,h,r,c)=>{const g=new T.Group();g.position.set(x,0,z);p.add(g);const q=new T.Mesh(new T.CylinderGeometry(r*.24,r,h,22,8),M(c,.95,{flatShading:true})),a=q.geometry.attributes.position;for(let j=0;j<a.count;j++){const k=.9+.25*fb(a.getX(j)*1.2+x,a.getY(j)*1.3,a.getZ(j)*1.2);a.setX(j,a.getX(j)*k);a.setZ(j,a.getZ(j)*k)}q.geometry.computeVertexNormals();q.position.y=h/2;q.castShadow=true;g.add(q);const l=new T.Mesh(new T.CylinderGeometry(r*.23,r*.23,.1,20),bas(0xffc040));l.position.y=h;g.add(l);for(let i=0;i<4;i++){const an=i*1.5+.5,P0=[0,.3,.6,.9].map(v=>V(Math.cos(an+.2*Math.sin(v*6))*r*(.24+.76*v)*1.06,h*(1-v)+.04,Math.sin(an+.2*Math.sin(v*6))*r*(.24+.76*v)*1.06));g.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(P0),20,.07*r*.6,8),bas(0xff6a1a)))}glow(0xff7a20,r*2.6,g,0,h,.4,.8);g.userData.h=h;return g};
/* V25: e se a Terra tivesse o dobro do tamanho */
Object.assign(P,{perna:[[-.72,.8,.1],[-.8,.5,.35],[.7,1.0,.25],[.74,1.5,.5],0,0],cai2:[[-.8,.95,0],[-1.0,.55,.2],[.8,.95,0],[1.0,.55,.2],0,0],costas:[[-.72,.9,-.1],[-.4,.72,-.3],[.6,.85,.2],[.45,.62,.5],0,0],ferro:[[-.68,1.05,.1],[-.66,1.55,.35],[.68,1.05,.1],[.66,1.55,.35],0,0],sent:[[-.6,.8,.2],[-.45,.6,.5],[.6,.8,.2],[.45,.6,.5],0,0]});
/* quintal */
const Qi=mk('qui');gnd(Qi,0x5fb548,.35,0,5);{const m=[M(0x3f9a4a,1),M(0x4fae52,1),M(0x2f8a58,1)];for(let i=0;i<7;i++)el(m[i%3],(i-3)*5.2,-1.4,-19-h2(i,4)*4,4.2,3.2+h2(i,2)*2,3,Qi).castShadow=false;
 const f=M(0xfff3e0,.7);for(let i=0;i<23;i++){const x=(i-11)*.55;const q=rb(f,.3,.95,.07,.03,x,.45,-5.2,Qi);const c=new T.Mesh(new T.ConeGeometry(.17,.2,4),f);c.rotation.y=.785;c.scale.z=.3;c.position.set(x,1.0,-5.2);Qi.add(c)}for(const y of[.28,.68])rb(f,13,.1,.05,.02,0,y,-5.27,Qi);
 const pa=M(0xffd9a0,.8),te=M(0xe0553a,.7);rb(pa,4.4,2.6,2.4,.06,-4.4,1.3,-9.5,Qi);const r=new T.Mesh(new T.CylinderGeometry(.05,2.05,1.5,4,1),te);r.rotation.y=.785;r.scale.set(1.75,1,1.05);r.position.set(-4.4,3.3,-9.5);r.castShadow=true;Qi.add(r);rb(M(0x3a86c8,.3),.8,.8,.1,.03,-3.4,1.6,-8.28,Qi);rb(whi,.94,.1,.14,.02,-3.4,1.18,-8.26,Qi);
 for(let i=0;i<40;i++){const x=(h2(i,1)-.5)*9,z=1-h2(i,2)*6;if(Math.abs(x)<1&&z>-1.5)continue;el([M(0xffe14d,.6),M(0xff7aa8,.6),whi][i%3],x,.1,z,.06,.05,.06,Qi);el(M(0x3f9a3a,.9),x,.04,z,.02,.07,.02,Qi)}}
/* mesa do almoco */
const ME=new T.Group();Qi.add(ME);{rb(M(0xc8783a,.6),1.5,.09,.9,.03,0,.98,0,ME);for(const x of[-.62,.62])for(const z of[-.34,.34])link(cy(wood,ME),V(x*1.08,0,z*1.1),V(x,.95,z),.05);const p=new T.Mesh(new T.CylinderGeometry(.3,.2,.05,32),whi);p.position.set(-.12,1.05,.12);ME.add(p);el(M(0x7a3a1c,.8),-.2,1.1,.14,.13,.08,.12,ME);el(whi,0,1.1,.12,.12,.07,.12,ME);el(M(0x4fb04a,.8),-.1,1.1,.27,.09,.05,.06,ME);el(M(0xff5a3a,.5),-.03,1.12,.02,.05,.05,.05,ME);const c=cy(M(0xff8a2a,.2),ME);link(c,V(.42,1.02,.1),V(.42,1.3,.1),.08);ME.position.set(1.75,0,-1.5);ME.rotation.y=-.25}
/* cadeira em pecas: k=0 inteira, k=1 quebrada */
const CA=new T.Group();S.add(CA);const cR=M(0xd8362f,.5),cP=[];{const ad=(w,h,d,A,B)=>{const q=rb(cR,w,h,d,.02,0,0,0,CA);cP.push([q,A,B])};
 ad(.95,.09,.8,[0,.58,0,0,0,0],[-.1,.12,-.1,.12,.2,.12]);
 for(const[x,z,b]of[[-.4,.33,[-.95,.06,.75,1.57,0,.9]],[.4,.33,[.72,1.62,.52,.2,0,-.25]],[-.4,-.33,[-1.05,.06,-.35,1.57,0,-.5]],[.4,-.33,[1.0,.07,.35,1.57,0,-1.0]]])ad(.09,.58,.09,[x,.29,z,0,0,0],b);
 for(const x of[-.4,.4])ad(.09,1.0,.09,[x,1.08,-.36,0,0,0],x<0?[-.75,.45,-.62,-.5,0,.5]:[.6,.4,-.75,-.7,0,-.5]);
 for(const y of[1.05,1.35])ad(.86,.17,.06,[0,y,-.36,0,0,0],y<1.2?[-.2,.35,-.75,-.8,.2,.2]:[1.25,.06,-.45,1.5,0,.6])}
const cadeira=(x,z,k,mao)=>{CA.visible=true;CA.position.set(x,0,z);cP.forEach(([q,A,B],i)=>{const p=A.map((v,j)=>mix(v,B[j],k));p[1]+=.55*Math.sin(k*3.14)*(h2(i,3)+.2);q.position.set(p[0],p[1],p[2]);q.rotation.set(p[3],p[4],p[5]);if(i==2)q.visible=k<.5||mao})};
const PCH=cP[2][0];
/* poeira do tombo */
const DUS=[...Array(18)].map(()=>{const q=new T.Sprite(new T.SpriteMaterial({map:glowT,color:0xe8dcc0,transparent:true,depthWrite:false,opacity:.5}));S.add(q);return q});
const poe=(a,x,z,s=1,y=.15)=>{if(a<0||a>1.6)return;DUS.forEach((q,j)=>{const g=j/18*6.283,r=(.35+1.5*(1-Math.exp(-a*3)))*s;q.visible=true;q.position.set(x+Math.cos(g)*r,y+.3*h2(j,1)*s+a*.2,z+Math.sin(g)*r*.6);q.scale.setScalar((.6+a*.8)*s);q.material.opacity=.6*Math.exp(-a*2.2)})};
/* balanca */
const BA=new T.Group();S.add(BA);rb(M(0x2fb8c8,.4),1.15,.14,.95,.05,0,.05,.12,BA);rb(whi,.5,.03,.2,.01,0,.13,.48,BA);
/* setas para baixo */
const SE=[0,1,2,3].map(i=>{const g=new T.Group();S.add(g);const m=bas(0xff4a5a);const c=new T.Mesh(new T.CylinderGeometry(.05,.05,.34,14),m);c.position.y=.28;g.add(c);const k=new T.Mesh(new T.ConeGeometry(.14,.22,18),m);k.rotation.x=Math.PI;g.add(k);return g});
/* arvore gigante */
const AV=new T.Group();S.add(AV);{const c=new T.Mesh(new T.CylinderGeometry(.24,.42,6.4,14),M(0x8a5430,.9));c.position.y=3.1;c.castShadow=true;AV.add(c);const g=[M(0x2f9a4c,.9),M(0x46b257,.9),M(0x25864a,.9)];for(let i=0;i<14;i++)el(g[i%3],(h2(i,1)-.5)*2.4,5.0+h2(i,2)*2.4,(h2(i,3)-.5)*1.8,.8+.35*h2(i,4),.7+.3*h2(i,5),.8,AV)}
const TO=new T.Group();S.add(TO);{const c=new T.Mesh(new T.CylinderGeometry(.42,.5,.4,14),M(0x8a5430,.9));c.position.y=.15;TO.add(c);for(let i=0;i<8;i++){const q=new T.Mesh(new T.ConeGeometry(.08,.3+.2*h2(i,1),5),M(0xe8c088,.9));q.position.set(Math.cos(i*.785)*.26,.42,Math.sin(i*.785)*.26);TO.add(q)}}
/* girafa: pernas finas que viram de elefante */
const GI=new T.Group();S.add(GI);const gA=M(0xffc244,.7),gB=M(0xa85a1c,.8),gC=M(0x8a8c9c,.8),GL=[];const GH=new T.Group();{el(gA,0,1.5,0,.72,.42,.4,GI);const nk=cy(gA,GI);link(nk,V(.5,1.65,0),V(.86,2.95,.05),.16);el(gA,.5,1.65,0,.27,.3,.26,GI);GI.add(GH);GH.position.set(.9,3.05,.08);el(gA,0,0,0,.2,.19,.18,GH);el(M(0xffe0a0,.7),.2,-.07,.04,.17,.11,.13,GH);for(const s of[-1,1]){link(cy(gB,GH),V(-.05,.15,s*.08),V(-.07,.36,s*.1),.022);el(gB,-.07,.37,s*.1,.045,null,null,GH);const e=el(gA,-.16,.1,s*.2,.12,.05,.05,GH);e.rotation.y=s*.6}
 el(ew,.09,.07,.14,.07,.08,.05,GH);el(pu,.1,.07,.185,.035,.045,.02,GH);el(dk,.32,-.04,.13,.02,.02,.02,GH);
 for(let i=0;i<16;i++){const x=(h2(i,1)-.5)*1.1,y=(h2(i,2)-.5)*.42,z=.39*Math.sqrt(Math.max(0,1-(x/.74)**2-(y/.44)**2));el(gB,x,1.5+y,z,.07+.04*h2(i,3),.06+.04*h2(i,4),.03,GI)}for(let i=0;i<5;i++)el(gB,.54+i*.075,1.95+i*.22,.17,.055,.075,.02,GI);
 link(cy(gA,GI),V(-.7,1.6,0),V(-.92,1.15,0),.03);el(gB,-.93,1.1,0,.06,.1,.06,GI);
 for(const x of[-.46,.42])for(const z of[-.2,.22]){const l=cy(gA,GI),e=cy(gC.clone(),GI),u=[-1,0,1].map(i=>el(whi,0,0,0,.05,.05,.03,GI));GL.push({x,z,l,e,u})}}
const girafa=k=>GL.forEach(g=>{const r=mix(.07,.25,k);link(g.l,V(g.x,mix(.05,.55,k),g.z),V(g.x,1.4,g.z),mix(.07,.2,k));g.e.visible=k>.05;link(g.e,V(g.x,0,g.z),V(g.x,.95,g.z),r);g.u.forEach((q,i)=>{q.visible=k>.5;q.position.set(g.x+(i-1)*.12,.05,g.z+r*.95)})});
/* oito Terras */
const T8=[...Array(8)].map(()=>{const q=pl(earT,S,{fog:false,emissive:0x203a60,emissiveIntensity:.3});return q});
/* calendario */
const CL=new T.Group();S.add(CL);{rb(whi,1.45,1.5,.08,.04,0,0,0,CL);plate('SEGUNDA','#e0324a',1.4,CL,0,.52,.05,512,150,84);plate('32|DIAS','#ffffff',1.1,CL,0,-.22,.05,400,380,160,'#1c1440');for(const x of[-.4,.4]){const r=new T.Mesh(new T.TorusGeometry(.09,.025,8,20),met);r.position.set(x,.78,0);r.rotation.y=1.2;CL.add(r)}}
/* vulcoes no quintal */
const VU=[[-3.4,-11,3.6,2.3],[3.2,-10.5,4.2,2.5],[-.3,-15,5.6,3.4],[6.8,-15,4.6,3],[-7.4,-15,4.6,3]].map(q=>vul(S,...q,0x6a3a34));
/* halter */
const HL=new T.Group();S.add(HL);{link(cy(met,HL),V(-1.25,0,0),V(1.25,0,0),.035);for(const s of[-1,1])for(const[x,r]of[[.98,.4],[1.1,.33]]){const c=cy(r>.35?M(0xff4a5a,.4):M(0x2a5ad8,.4),HL);link(c,V(s*(x-.045),0,0),V(s*(x+.045),0,0),r)}}
const TE_=new T.Mesh(new T.TorusGeometry(.62,.045,10,40),M(0xff3d5a,.7));HD.add(TE_);TE_.position.y=.3;TE_.rotation.x=Math.PI/2-.1;TE_.scale.setScalar(.92);
/* planetas da comparacao */
const suT=ptex((x,y,z)=>{const n=fb(x*2.1+11,y*2.1+4,z*2.1+2,6),c=fb(x*3+2,y*7,z*3+5,5);let k=n>.5?lm([240,150,90],[250,205,120],(n-.5)*7):lm([60,30,140],[130,80,220],(n-.3)*5);return lm(k,[255,240,250],(c-.52)*5)},1024,512);
const SU=pl(suT,S,{fog:false,emissive:0x402050,emissiveIntensity:.25}),NE=pl(nT,S,{fog:false}),SF=new T.Group();S.add(SF);const SFf=face(SF,1,0x2a1040);
/* Marte */
const Ma=mk('mar');gnd(Ma,0xc8562a,.8,8,17);rocks(Ma,0x8a3a1c,14,33);mts(Ma,[0xb04a24,0x963c1c],9,12,4);
const MA_=new T.Group();S.add(MA_);{rb(M(0x8a5ae0,.5),.62,.46,.24,.05,0,0,0,MA_);for(const x of[-.17,.17])rb(yel,.05,.47,.25,.01,x,0,0,MA_);const h=new T.Mesh(new T.TorusGeometry(.1,.022,8,20,Math.PI),dk);h.position.y=.23;MA_.add(h)}
/* planeta do ET e o ET */
const Et=mk('et');gnd(Et,0x7a4ac0,1.0,6,41);rocks(Et,0x4a2a8a,16,63);mts(Et,[0x5a34a8,0xe07a5a],9,52,4.5);
const AL=new T.Group();S.add(AL);{const g=M(0x7ae04a,.5),g2=M(0x4fb83a,.6);el(g,0,.42,0,.4,.42,.34,AL);el(M(0xd8ffb0,.6),0,.36,.2,.25,.27,.17,AL);el(g,0,1.0,0,.52,.42,.4,AL);el(ew,0,1.08,.28,.24,.25,.17,AL);AL.userData.p=el(pu,0,1.08,.44,.1,.12,.03,AL);el(hi,.04,1.14,.465,.03,.03,.015,AL);const m=new T.Mesh(new T.TorusGeometry(.11,.022,8,20,Math.PI),bas(0x1a3a10));m.position.set(0,.74,.36);AL.add(m);for(const s of[-1,0,1]){link(cy(g2,AL),V(s*.22,1.32,0),V(s*.34,1.66-.05*s*s,0),.028);el(M(0xff7ad0,.4,{emissive:0xff3aa0,emissiveIntensity:.4}),s*.34,1.68-.05*s*s,0,.07,null,null,AL)}for(const s of[-1,1]){el(g2,s*.2,.06,.1,.17,.09,.22,AL)}AL.userData.a=[-1,1].map(s=>({s,a:cy(g,AL),h:el(g2,0,0,0,.09,null,null,AL)}))}
mk('esp');
const EST=[0,1,2,3,4].map(i=>{const s=new T.Shape();for(let j=0;j<10;j++){const a=j*.6283+1.5708,r=j%2?.045:.11;s[j?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}const q=new T.Mesh(new T.ShapeGeometry(s),bas(0xffd23d,{side:2}));S.add(q);return q});
const FL9=whi.clone();
const CF={qui:[0x2f9be8,0xc8f0ff,0,0,0,0xfff0cc,3.5,-4,7,6,0xe8f6ff,0x6a9a50,1.15,.42],lava:[0x3a1030,0xff7a3a,0,.3,0,0xffb070,3.0,-4,6,6,0xffb090,0x8a3a20,1.0,.35],esp:[0x070326,0x2a1060,1,.9,0,0xfff2dc,3.3,-4,5,7,0xd0c8ff,0x3a2a8a,1.05,.42],mar:[0xb86a3a,0xffd0a0,0,0,0,0xffe8c8,3.3,-4,7,6,0xffd8b8,0x9a4a28,1.1,.4],et:[0x180a4a,0xe86a9a,.8,.8,0,0xffe0f0,3.2,-4,6,6,0xf0c0ff,0x5a2a9a,1.1,.42]};
const DEF={
abre:{s:'qui',c:[.12,1.75,5.9,.08,1.42,0],d:[.15,1.65,5.2,.1,1.4,0],p:'perna',x:'shock',nN:1},
peso:{s:'qui',c:[.12,1.75,5.7,.02,1.5,0],d:[.05,2.0,6.9,0,1.55,0],p:'perna',x:'worry',N:[-.56,2.62,.4,.5]},
balanca:{s:'qui',c:[-.3,2.0,7.6,0,1.75,0],d:[.1,1.85,6.6,0,1.75,0],p:'cheeks',x:'shock',nN:1},
escolha:{s:'qui',c:[.1,1.85,6.6,0,1.6,0],d:[0,1.8,5.8,0,1.62,0],p:'shrug',x:'worry',nN:1},
marte:{s:'mar',c:[-.2,1.9,7.4,.1,1.75,0],d:[.2,1.8,6.8,.1,1.75,0],p:'fall',x:'happy',N:[-.35,1.95,1.6,.95]},
porque:{s:'qui',c:[.2,2.4,5.6,0,1.5,0],d:[0,2.6,4.9,0,1.55,0],p:'cai2',x:'angry',nN:1},
oito:{s:'esp',c:[-.1,2.1,8.6,0,2.0,0],d:[.1,2.0,8.0,0,2.0,0],p:'cai2',x:'worry',N:[-.92,3.1,.4,.5]},
barulho:{s:'qui',c:[.1,1.9,6.6,.05,1.65,0],d:[0,1.85,6.0,.05,1.65,0],p:'cai2',x:'shock',nN:1},
arvore:{s:'qui',c:[-.4,2.0,9.6,0,2.0,0],d:[.1,1.95,9.0,0,1.95,0],p:'panic',x:'shock',N:[-1.0,1.25,1.0,.5]},
girafa:{s:'qui',c:[-.3,2.0,8.4,.15,1.95,0],d:[.2,1.95,7.8,.15,1.9,0],p:'shrug',x:'happy',N:[-.78,3.2,.4,.5]},
dia:{s:'esp',c:[.1,2.1,8.6,0,2.0,0],d:[-.1,2.0,8.0,0,2.0,0],p:'cai2',x:'worry',N:[-.9,2.75,.4,.5]},
segunda:{s:'qui',c:[-.2,2.0,8.0,.1,1.75,0],d:[.15,1.9,7.2,.1,1.75,0],p:'panic',x:'shock',nN:1},
foguete:{s:'qui',c:[-.2,1.9,8.8,0,1.95,0],d:[.1,1.8,8.4,0,1.95,0],p:'hips',x:'happy',N:[-1.0,2.6,.7,.55]},
voltei:{s:'qui',c:[.15,1.8,6.6,.1,1.5,0],d:[.1,1.75,6.2,.1,1.5,0],p:'sent',x:'flat',nN:1},
vulcoes:{s:'qui',c:[-.1,2.1,8.4,0,2.0,0],d:[.1,1.9,7.6,0,1.95,0],p:'panic',x:'shock',N:[-.95,2.75,.6,.55]},
costas:{s:'qui',c:[.1,1.8,6.2,0,1.5,0],d:[0,1.75,5.6,0,1.5,0],p:'costas',x:'worry',nN:1},
forte:{s:'qui',c:[-.3,2.0,8.4,0,1.7,0],d:[.3,1.9,7.6,0,1.7,0],p:'ferro',x:'angry',N:[-.86,2.85,.4,.5]},
super:{s:'esp',c:[-.15,2.1,8.8,0,2.0,0],d:[.15,2.0,8.2,0,2.0,0],p:'idle',x:'happy',N:[-.98,1.75,.9,.5]},
et:{s:'et',c:[.2,1.9,8.0,0,1.7,0],d:[-.1,1.8,7.2,0,1.65,0],p:'cheeks',x:'shock',nN:1},
fim:{s:'qui',c:[.0,1.85,6.6,.02,1.65,0],d:[.12,1.75,5.9,.08,1.42,0],p:'sent',x:'happy',nN:1}};
const SH=L.map(l=>({k:l.k,...DEF[l.k]}));
const st=L.map((l,i)=>i?l.t-.12:0);st.push(D.frames/D.fps);
/* FRAME */
window.draw=(f,cover)=>{const t=f/D.fps;let i=0;while(i<SH.length-1&&t>=st[i+1])i++;const s=SH[i],a=t-st[i],du=st[i+1]-st[i];
 const u=cl(a/du),k=s.k,sc=s.s,env=(D.env[f]||0)*.6+(D.env[f+1]||0)*.4,e=u*(1.6-.6*u),is=(...l)=>l.includes(k);
 for(const n in sets)sets[n].visible=n==sc;const wz=L[i].w!='n',on=t>=L[i].t-.03&&t<L[i].t+L[i].d,talkZ=wz&&on,talkN=!wz&&on;
 const tq=a-1.18; /* fim: a cadeira quebra */ const tT=a-du*.42; /* arvore bate no chao */
 const cp=s.c.map((v,j)=>mix(v,s.d[j],k=='fim'?ss(1.06,1.5,a):e)),po=V(cp[0],cp[1],cp[2]),lo=V(cp[3],cp[4],cp[5]);if(cover){po.y+=.35;lo.y+=.5;po.z+=1.1}po.sub(lo).multiplyScalar(1.08).add(lo);po.lerp(lo,.12*Math.exp(-a*7)*(i?1:0));
 let sk={abre:.01+.07*Math.exp(-a*4),foguete:.02,voltei:.1*Math.exp(-a*5),vulcoes:.03,costas:.012}[k]||0;if(k=='fim'&&tq>0)sk=.09*Math.exp(-tq*5);if(k=='arvore'&&tT>0)sk=.12*Math.exp(-tT*4);if(k=='barulho')sk=.012;
 po.x+=Math.sin(t*61)*sk+Math.sin(t*.9)*.03;po.y+=Math.cos(t*53)*sk+Math.sin(t*.7)*.02;cam.position.copy(po);cam.up.set(0,1,0);cam.lookAt(lo);cam.updateMatrixWorld();sky.position.copy(cam.position);
 const lava=is('vulcoes','costas'),lk_=k=='vulcoes'?ss(0,.5,u):1,c=lava?CF.qui.map((v,j)=>[0,1,5,10,11].includes(j)?cc(v,CF.lava[j],lk_):mix(v,CF.lava[j],lk_)):CF[sc];U.a.value.set(c[0]);U.b.value.set(c[1]);U.s.value=c[2];U.n.value=c[3];U.t.value=t;U.be.value=0;key.color.set(c[5]);key.intensity=c[6];key.position.set(c[7],c[8],c[9]);key.target.position.set(0,1,0);hemi.color.set(c[10]);hemi.groundColor.set(c[11]);hemi.intensity=c[12];S.environmentIntensity=c[13];S.fog=null;rim.color.set(0xa8c0ff);rim.intensity=1.5;lamp.intensity=.3;
 for(const q of[...FL_,...FM,...DUS,...EST,...T8,...SE,...VU,duck,EA,AT,FO,CA,BA,AV,TO,GI,CL,HL,SU,NE,SF,MA_,AL,TE_])q.visible=false;FOG.intensity=0;scf.visible=false;
 FM.forEach(q=>q.material.color.set(lava?0x3a2024:0xb8b4b0));ME.visible=!is('vulcoes','costas','foguete','girafa','arvore','barulho','segunda','forte');
 /* nina e ze */
 Z.visible=k!='super';N.visible=!s.nN&&!cover;if(N.visible){N.position.set(...s.N.slice(0,3));N.scale.setScalar(s.N[3])}
 const pes=!is('marte','et');let sx=pes?1.07:1,sy=pes?.93:1,zs=1;Z.position.set(0,0,0);Z.rotation.set(0,0,0);let sit=is('abre','peso','voltei')||(k=='fim'&&tq>.12),seat=k=='fim'&&!sit,walk=0,kick_=0;
 if(sit){Z.position.y=-.3;const q=k=='fim'?tq-.12:a;if(k!='peso'){sy*=1-.16*Math.exp(-q*7)*Math.cos(q*22);sx*=1+.1*Math.exp(-q*7)*Math.cos(q*22)}}
 if(seat){Z.position.y=.31;if(tq>0)Z.position.y=mix(.31,-.3,(tq/.12)**2)}
 if(k=='balanca'){Z.position.y=.13;sy*=1-.05*ss(.1,.9,a)}
 if(k=='marte'){const j=(a*.62)%1;zs=.62;Z.position.set(.78,.1+1.5*4*j*(1-j),-1.3);kick_=1}
 if(is('oito','dia')){zs=.42}
 if(k=='arvore')Z.position.set(-.35,0,.6);
 if(k=='girafa')Z.position.set(-.8,0,.5),zs=.85;
 if(k=='segunda')Z.position.x=-.45;
 if(k=='foguete'){const q=a/du,h=q<.55?ss(.12,.5,q)*.95:.95*(1-((q-.55)/.36)**2);Z.position.y=Math.max(0,h);kick_=h>.05?1:0;zs=.85}
 if(k=='voltei')Z.position.x=-.3;
 if(k=='costas')Z.rotation.x=.2+.03*Math.sin(t*3);
 if(k=='forte'){walk=1;sy=1;sx=1.08}
 if(k=='vulcoes')zs=.85;
 if(k=='et'){Z.position.set(-.85,0,.2);zs=.8;Z.rotation.y=.35}
 if(k=='abre'||k=='peso'||k=='fim')Z.position.x=.0;
 Z.scale.set(zs*sx,zs*sy,zs*sx);
 /* globo com o Ze em cima */
 if(k=='oito'){const g=ss(.18,.42,u),R0=mix(.6,1.12,g);terra(0,1.42,-.6,R0,t*.35+2);const j=ss(.02,.12,u)*(1-ss(.18,.42,u));T8.forEach((q,n)=>{const w=n*.7854+t*.5,r=mix(.1,1.3,ss(.0,.14,u))*(1-ss(.2,.42,u));q.visible=u<.42;q.position.set(Math.cos(w)*r,1.42+Math.sin(w)*r,.3);q.scale.setScalar(.36*Math.min(1,.2+j*1.2)+.001);q.rotation.set(.3,t+n,0)});Z.position.set(0,1.42+R0-.04,-.6+.1);if(u>.6)SE.forEach((q,n)=>{q.visible=true;q.position.set([-.78,-.45,.45,.78][n],2.85-.32*((t*1.6+n*.13)%1),.3)})}
 if(k=='dia'){const w=ss(.25,.62,u);const rot=a<du*.25?a*5:du*1.25+(a-du*.25)*mix(4,.35,w);terra(0,1.3,-.6,1.06,rot,.3);Z.position.set(0,2.32,-.5)}
 let x=E_[s.x],p=P[s.p];
 if(k=='abre'&&a>1.35)x=E_.angry;if(k=='escolha'&&a>1.95){x=E_.happy;p=P.point}if(k=='balanca'&&a>1.4)x=E_.worry;
 if(k=='dia'){x=u>.55?E_.sleep:E_.worry}if(k=='segunda'&&a>1.75){x=E_.smug;p=P.point}if(k=='foguete'&&a/du>.55){x=E_.shock;p=P.fall}if(k=='fim'){if(tq>0){x=E_.shock;p=P.perna}if(a>1.95)x=E_.happy;if(a>du-1.35)p=P.you}
 if(k=='costas'&&a>1.3){p=P.shrug;x=E_.shock}if(k=='arvore'&&tT>.5)x=E_.worry;
 const en=ss(0,.16,a);p=p.map((q,j)=>Array.isArray(q)?q.map((v,m)=>mix(P.idle[j][m],v,i==0?1:.35+.65*en)):q);
 arms(p,t,is('abre','foguete','vulcoes','forte'));AR.forEach(A=>{const m=k=='forte'?1.45:1;A.e.scale.setScalar(.12*m);A.sh.scale.setScalar(.135*(m>1?1.3:1))});
 if(Z.visible){const b_=Math.sin(t*2.4)*.012;body.scale.set(1-b_*.5,1+b_,1);HD.position.y=1.72+b_*1.5+(talkZ?env*.03:0);if(walk)Z.position.y+=.05*Math.abs(Math.sin(t*6));
  const lk={abre:a<1.35?[.6,.2]:[0,.05],peso:[-.6,.6],balanca:[0,-.8],escolha:[0,.05],marte:[-.2,.1],porque:[0,.8],oito:[Math.sin(t*3)*.3,-.5],barulho:[.9,.6],arvore:tT<0?[.7,.8]:[0,-.1],girafa:[.8,.7],dia:[0,-.1],segunda:a<1.75?[.7,.4]:[.4,.8],foguete:[0,.3],voltei:[0,.05],vulcoes:[Math.sin(t*4)*.9,.3],costas:[0,.05],forte:[0,.3],et:[.8,.0],fim:a<1.18?[0,.05]:a<1.95?[.6,.2]:[0,.05]}[k]||[0,0];
  HD.rotation.set(-lk[1]*.2+(talkZ?Math.sin(t*6)*.025:0),lk[0]*.4+Math.sin(t*1.1)*.03,Math.sin(t*1.7)*.03);
  LG.forEach(l=>{const w=walk?Math.sin(t*6+(l.s>0?0:3.14)):0,b=kick_?.22*Math.sin(t*9+l.s*1.6):0;l.b.position.set(l.s*.21,.09+Math.max(0,w)*.2,.07+w*.2+b);l.b.rotation.x=0;if(sit){l.b.position.set(l.s*.34,.47,.72);l.b.rotation.x=-.7}if(seat){l.b.position.set(l.s*.24,-.1+.05*Math.sin(t*5+l.s),.55)}link(l.a,V(l.s*.18,.55,0),V(l.b.position.x,l.b.position.y+.07,l.b.position.z-.05),.145)});
  const bl=(t*.37+.13)%1<.045||(t*.61+.4)%1<.03?.1:1;eyes.forEach(([g,q])=>{g.scale.y=x.e*(i==0&&a<.3?1:bl);g.scale.x=mix(1,x.e,.5);q.position.set(lk[0]*.045,cl(lk[1],-1,1)*.045,0)});brows.forEach((q,j)=>{const m=j?1:-1;q.position.y=.215+x.b+(talkZ?env*.012:0);q.rotation.z=Math.PI/2+m*x.r});
  mouth(x.w*(talkZ?1-env*.18:1),x.s,talkZ?.012+env*.12:x==E_.shock?.07:x==E_.happy?.05:0);cheek.forEach(q=>q.visible=false)}
 /* objetos */
 Z.updateMatrixWorld(true);const hR=Z.localToWorld(AR[1].h.position.clone());
 if(is('abre','peso')||k=='fim'){const kk=k=='fim'?ss(0,.16,tq):1;cadeira(0,0,kk,true);if(kk>=1&&!(k=='fim'&&a>du-1.35)){CA.updateMatrixWorld();PCH.position.copy(CA.worldToLocal(hR.clone().add(V(.03,.22,.06))));PCH.rotation.set(.1,0,-.22+.12*Math.sin(t*11)*(a<1.35?1:.3))}else if(kk>=1)PCH.position.set(.95,.07,.8);if(k!='peso')poe(k=='fim'?tq-.1:a+.12,0,.1,1)}
 if(k=='balanca')BA.visible=true;
 if(k=='marte'){MA_.visible=true;MA_.position.set(-.35,1.28+.05*Math.sin(t*2.3+1),1.55);MA_.rotation.z=.08*Math.sin(t*3)}
 if(is('porque')){SE.forEach((q,n)=>{q.visible=true;q.position.set([-1.0,-.72,.72,1.0][n],1.95-.7*((t*1.3+n*.27)%1),.3)})}
 if(k=='barulho'){AV.visible=true;AV.position.set(2.3,0,-3.2);AV.rotation.z=.03*Math.sin(t*23)+.10*u*u}
 if(k=='arvore'){AV.visible=TO.visible=true;TO.position.set(2.3,0,-3.2);const q=cl(a/(du*.42));AV.position.set(2.3,.35*q,-3.2);AV.rotation.z=.1+1.42*q**3+(tT>0?-.07*Math.abs(Math.sin(tT*12))*Math.exp(-tT*4):0);poe(tT,-2.2,-2.6,1.9,.4)}
 if(k=='girafa'){GI.visible=AV.visible=true;AV.position.set(3.2,.5,-4.4);AV.rotation.z=1.52;const q=ss(.42,.66,u);girafa(q);GI.position.set(.2,.02*Math.abs(Math.sin(t*(q>0&&q<1?30:3))),-.9);GI.rotation.set(0,.12,q<.4?.05*Math.sin(t*9)*(1-q):0);GH.rotation.z=-.1+.08*Math.sin(t*2.4);duck.visible=true;duck.position.set(1.62,1.0,-3.9);duck.rotation.set(0,-.4,0);duck.scale.setScalar(.95)}
 if(k=='segunda'){CL.visible=true;const q=pop(a-.1);CL.position.set(.75,2.35,-.5);CL.scale.setScalar(.92*q+.001);CL.rotation.set(0,-.18,.05*Math.sin(t*3));if(a>1.75){FO.visible=true;FO.rotation.set(0,0,0);FO.scale.setScalar(.8);const w=ss(1.75,2.25,a);CL.position.x=mix(.75,3.2,w);FO.position.set(mix(3,.75,w),1.15,-.4)}}
 if(k=='foguete'){FO.visible=true;FO.scale.setScalar(1.05);FO.rotation.set(0,0,0);FO.position.set(0,Z.position.y+1.65,-.72);const fk=a/du<.55?1:.25*(.5+.5*Math.sin(t*40));FL_.forEach(q=>q.material.blending=T.NormalBlending);fogo(0,60,0,Z.position.y+.62,-.6,1.5,-1.5,t,fk);FL_.forEach((q,j)=>{if(j<60)q.scale.y*=-1});poe((a*.9)%1.2,0,-.7,1.1,.1);FOG.color.set(0xffa040);FOG.position.set(0,.4,.6);FOG.distance=7;FOG.intensity=8*fk}
 if(k=='voltei'){FO.visible=true;FO.scale.setScalar(.95);FO.position.set(.95,.62,-.7);FO.rotation.set(.15,0,Math.PI-.3);fumo(.9,1.55,-.7,t,.55,1);poe(a,.2,0,1.3);EST.forEach((q,j)=>{q.visible=true;const w=t*4+j*1.2566;q.position.set(-.3+Math.cos(w)*.62,2.15+.06*Math.sin(w*2),Math.sin(w)*.5);q.scale.setScalar(1.3)})}
 if(lava){FL_.forEach(q=>q.material.blending=T.AdditiveBlending);VU.forEach((g,j)=>{const w=k=='costas'?1:ss(.02+j*.1,.22+j*.1,u);g.visible=w>0;g.position.y=mix(-g.userData.h-.3,-.1,w);if(w>.8&&j<3)fogo(j*30,30,g.position.x,g.position.y+g.userData.h,g.position.z+.2,1.0,2.1,t*1.1+j*.3,(w-.8)*7)});FOG.color.set(0xff6a30);FOG.position.set(1.5,3,-2.5);FOG.distance=12;FOG.intensity=14*lk_}
 if(k=='forte'){HL.visible=TE_.visible=true;HL.position.set(0,hR.y,hR.z+.12);HL.rotation.z=.03*Math.sin(t*6)}
 if(k=='super'){const q=ss(0,.14,u),q2=ss(.1,.24,u),q3=ss(.3,.42,u);terra(-.72,3.2,-.4,.3*q+.001,t*.4+2);SU.visible=SF.visible=true;SU.position.set(.45,2.72,-.4);SU.scale.setScalar(.6*q2+.001);SU.rotation.y=t*.3;SF.position.copy(SU.position);SF.scale.setScalar(.6*q2+.001);SF.rotation.y=-.12+.1*Math.sin(t*2);NE.visible=true;NE.position.set(.1,.72,-.8);NE.scale.setScalar(1.17*q3+.001);NE.rotation.y=t*.15}
 if(k=='et'){AL.visible=FO.visible=true;const h=Math.abs(Math.sin(t*5))*.1;AL.position.set(.62,h,.1);AL.scale.setScalar(1.05);AL.rotation.y=-.2;AL.userData.p.position.x=-.07;AL.userData.a.forEach(q=>{const b=V(q.s*.68,.85+.2*Math.sin(t*9+q.s),.15);link(q.a,V(q.s*.33,.5,0),b,.055);q.h.position.copy(b)});FO.scale.setScalar(1.35);FO.position.set(-.1,1.55,-4);FO.rotation.set(0,0,-.4);fumo(.6,2.9,-4,t,.45,1.2)}
 if(N.visible){nl.intensity=.4;N.position.y+=Math.sin(t*2.3)*.045;N.lookAt(cam.position.x*.6,cam.position.y,cam.position.z);N.rotation.z+=Math.sin(t*1.9)*.07;nb.forEach((q,j)=>{const v=talkN?.02+env*.075*(.5+.5*Math.sin(t*31+j*1.7)):.012;q.scale.set(.02,v,.012)});const q=(t*.43)%1<.04?.15:1;ne.forEach(m=>m.scale.y=.045*q)}else nl.intensity=0;nl.position.set(0,0,.5);
 R.render(S,cam);o.drawImage(R.domElement,0,0,W,H);
 const vg=o.createRadialGradient(W/2,H*.45,H*.3,W/2,H*.5,H*.72);vg.addColorStop(0,'rgba(5,3,25,0)');vg.addColorStop(1,'rgba(5,3,25,.25)');o.fillStyle=vg;o.fillRect(0,0,W,H);
 if(cover){txt(cover[0],W/2,270,`900 ${cover[2]||140}px Poppins`,'#fff',30);txt(cover[1],W/2,440,`900 ${cover[3]||150}px Poppins`,'#ffd23d',32);return}
 if(t<3.6)qbox(t,t<.3?mix(.92,1,ss(0,.3,t)):1-ss(3.4,3.6,t)*.999);
 const sub=(s,y=395)=>txt(s,W/2,y,'800 50px Poppins','#fff',14),nf=v=>Math.round(v).toLocaleString('pt-BR');
 if(k=='peso'&&t>3.7){big('PESO: 2x',300,pop(t-3.7),'#ffd23d',150)}
 if(k=='balanca'){if(a<1.5){big(`${nf(mix(70,140,ss(.15,.9,a)))} kg`,310,pop(a-.05),'#ffd23d',180);sub('HOJE',410)}else{big('70 kg',310,pop(a-1.5),'#5cf2ff',180);sub('ONTEM',410)}}
 if(k=='escolha')opc('PESAR 2x','MARTE',pop(a-.15),a>1.95?0:-1,'#2a8a3a','#d8501a');
 if(k=='marte'){if(a<1.15)opc('PESAR 2x','MARTE',1,a>.2?1:-1,'#2a8a3a','#d8501a');else{big('26 kg',310,pop(a-1.15),'#ffd23d',170);sub('QUEM TINHA 70 kg NA TERRA',410)}}
 if(k=='oito'){if(u<.55){big('8 TERRAS',300,pop(a-.6),'#ffd23d',150);sub('DENTRO DA NOVA')}else pill('PUXÃO: 2x',270,pop(a-du*.6),'#ff3d5a',90)}
 if(k=='arvore'&&tT>.1)pill('GRANDE DEMAIS',270,pop(tT-.1),'#2a8a3a',76);
 if(k=='dia'){const v=1+31*ss(.3,.75,u);big(`${nf(v)} ${v<1.5?'dia':'dias'}`,300,pop(a-.6),'#ffd23d',160);sub('PRA DAR UMA VOLTA SÓ')}
 if(k=='foguete')pill('VELOCIDADE PRA FUGIR: 2x',270,pop(a-.7),'#2a5ad8',58);
 if(k=='vulcoes')pill('PODERIA ACONTECER',270,pop(a-1.2),'#d8421a',64);
 if(k=='forte'){big('3x',310,pop(a-1.3),'#ffd23d',200);if(a>1.3)sub('SÓ COM MUITO TREINO',410)}
 if(k=='super'){if(u<.62){lab('TERRA',-.72,3.62,-.4,pop(a-.3),'#fff',0);if(u>.12)lab('ESTE AQUI!',.5,3.47,-.4,pop(a-du*.14),'#ffd23d',0);if(u>.36)lab('NETUNO',.15,1.55,.3,pop(a-du*.38),'#fff',0)}else pill('NENHUM NO SISTEMA SOLAR',235,pop(a-du*.62),'#8a3ad0',58)}
 if(k=='fim'){const m=du-1.35;if(a>1.6&&a<m)pill('SEGUE O ZÉ',270,pop(a-1.6)*(1+.03*Math.sin(t*7)),'#ff3d5a',78);if(a>=m)opc('PESAR 2x','MARTE',pop(a-m),a<m+.65?0:-1,'#2a8a3a','#d8501a')}
 captions(i,t)};
window.shots=st;draw(0);window.ready=true;
