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
function qbox(a,k){o.save();o.translate(W/2,205);o.scale(k,k);o.shadowColor='rgba(5,3,25,.45)';o.shadowBlur=26;o.shadowOffsetY=8;o.fillStyle='#fff';o.beginPath();o.roundRect(-405,-84,810,206,42);o.fill();o.shadowColor='transparent';o.fillStyle='#ff3d5a';o.beginPath();o.roundRect(-215,-122,430,72,36);o.fill();o.textAlign='center';o.fillStyle='#fff';o.font='800 38px Poppins';o.fillText('PERGUNTA DO DIA',0,-72);o.fillStyle='#1c1440';o.font='900 52px Poppins';o.fillText('E se você descesse um',0,22,750);o.fillText('tobogã em cada planeta?',0,90,750);o.restore()}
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

function opc(a,b,k,sel=-1,ca='#e0701a',cb='#c8321a'){if(k<=0)return;o.save();o.translate(W/2,285);o.scale(k,k);[[a,-1,ca],[b,1,cb]].forEach(([s,d,c],i)=>{const on=sel==i,z=sel<0||on?1:.86;o.save();o.translate(d*232,0);o.scale(z*(on?1.1:1),z*(on?1.1:1));o.globalAlpha=sel<0||on?1:.55;o.fillStyle=c;o.strokeStyle='#fff';o.lineWidth=on?12:7;o.beginPath();o.roundRect(-186,-62,372,124,36);o.fill();o.stroke();o.fillStyle='#fff';o.textAlign='center';o.font='900 62px Poppins';o.fillText(s,0,22);o.restore()});txt('ou',0,16,'900 50px Poppins','#ffd23d',14);o.restore()}
/* quintal */
const Qi=mk('qui');gnd(Qi,0x5fb548,.35,0,5);{const m=[M(0x3f9a4a,1),M(0x4fae52,1),M(0x2f8a58,1)];for(let i=0;i<7;i++)el(m[i%3],(i-3)*5.2,-1.4,-19-h2(i,4)*4,4.2,3.2+h2(i,2)*2,3,Qi).castShadow=false;
 const f=M(0xfff3e0,.7);for(let i=0;i<23;i++){const x=(i-11)*.55;const q=rb(f,.3,.95,.07,.03,x,.45,-5.2,Qi);const c=new T.Mesh(new T.ConeGeometry(.17,.2,4),f);c.rotation.y=.785;c.scale.z=.3;c.position.set(x,1.0,-5.2);Qi.add(c)}for(const y of[.28,.68])rb(f,13,.1,.05,.02,0,y,-5.27,Qi);
 const pa=M(0xffd9a0,.8),te=M(0xe0553a,.7);rb(pa,4.4,2.6,2.4,.06,-4.4,1.3,-9.5,Qi);const r=new T.Mesh(new T.CylinderGeometry(.05,2.05,1.5,4,1),te);r.rotation.y=.785;r.scale.set(1.75,1,1.05);r.position.set(-4.4,3.3,-9.5);r.castShadow=true;Qi.add(r);rb(M(0x3a86c8,.3),.8,.8,.1,.03,-3.4,1.6,-8.28,Qi);rb(whi,.94,.1,.14,.02,-3.4,1.18,-8.26,Qi);
 for(let i=0;i<40;i++){const x=(h2(i,1)-.5)*9,z=1-h2(i,2)*6;if(Math.abs(x)<1&&z>-1.5)continue;el([M(0xffe14d,.6),M(0xff7aa8,.6),whi][i%3],x,.1,z,.06,.05,.06,Qi);el(M(0x3f9a3a,.9),x,.04,z,.02,.07,.02,Qi)}}
const DUS=[...Array(18)].map(()=>{const q=new T.Sprite(new T.SpriteMaterial({map:glowT,color:0xe8dcc0,transparent:true,depthWrite:false,opacity:.5}));S.add(q);return q});
const poe=(a,x,z,s=1,y=.15)=>{if(a<0||a>1.6)return;DUS.forEach((q,j)=>{const g=j/18*6.283,r=(.35+1.5*(1-Math.exp(-a*3)))*s;q.visible=true;q.position.set(x+Math.cos(g)*r,y+.3*h2(j,1)*s+a*.2,z+Math.sin(g)*r*.6);q.scale.setScalar((.6+a*.8)*s);q.material.opacity=.6*Math.exp(-a*2.2)})};
const Ma=mk('mar');gnd(Ma,0xc8562a,.8,8,17);rocks(Ma,0x8a3a1c,14,33);mts(Ma,[0xb04a24,0x963c1c],9,12,4);
/* V26: e se voce descesse um toboga em cada planeta */
Object.assign(P,{sobe:[[-.72,1.25,.1],[-.8,1.7,.3],[.72,1.25,.1],[.8,1.7,.3],0,0],apoio:[[-.62,.8,.1],[-.72,.45,.25],[.62,.8,.1],[.72,.45,.25],0,0],rema:[[-.66,.85,.1],[-.85,.5,.2],[.66,.85,.1],[.85,.5,.2],0,0],surf:[[-.75,1.05,0],[-1.15,1.2,.1],[.75,1.1,0],[1.15,1.35,.1],0,0],lanche:[[-.72,1.2,0],[-.95,1.55,.1],[.62,.92,.3],[.52,1.14,.66],0,0]});
Z.rotation.order='YXZ';
/* toboga: calha em U que segue um caminho no plano yz */
const strT=canv(64,256,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);g.fillStyle='#ffd9d9';g.fillRect(0,0,w,h/2)});
const mkTob=(mat,N_=70)=>{const cs=[],I=15;for(let i=0;i<=I;i++){const f=(i/I*2-1)*1.75;cs.push([.6*Math.sin(f),.46*(1-Math.cos(f))])}for(let i=I;i>=0;i--){const f=(i/I*2-1)*1.75;cs.push([.69*Math.sin(f),.46-.55*Math.cos(f)])}const M_=cs.length,g=new T.BufferGeometry(),n=(N_+1)*(M_+1);g.setAttribute('position',new T.BufferAttribute(new Float32Array(n*3),3));const uv=new Float32Array(n*2),ix=[];for(let i=0;i<=N_;i++)for(let j=0;j<=M_;j++){const k=i*(M_+1)+j;uv[k*2]=j/M_;uv[k*2+1]=i/N_*8;if(i<N_&&j<M_)ix.push(k,k+M_+1,k+1,k+1,k+M_+1,k+M_+2)}g.setAttribute('uv',new T.BufferAttribute(uv,2));g.setIndex(ix);
 const q=new T.Mesh(g,mat);q.castShadow=q.receiveShadow=true;q.frustumCulled=false;S.add(q);
 q.userData.set=(fn)=>{const p=g.attributes.position;for(let i=0;i<=N_;i++){const v=i/N_,a=fn(Math.max(0,v-.005)),b=fn(Math.min(1,v+.005)),c=fn(v);let ty=b[0]-a[0],tz=b[1]-a[1],l=Math.hypot(ty,tz)||1;ty/=l;tz/=l;const w=c[2]||1,h=c[3]??1;for(let j=0;j<=M_;j++){const[x,y]=cs[j%M_];p.setXYZ(i*(M_+1)+j,x*w,c[0]+y*h*tz,c[1]-y*h*ty)}}p.needsUpdate=true;g.computeVertexNormals()};return q};
const TB=mkTob(M(0xf0283e,.35,{side:2})),TI=mkTob(M(0x8fd4ff,.12,{side:2,transparent:true,opacity:.82,emissive:0x2a6aa8,emissiveIntensity:.35})),TJ=mkTob(M(0xffffff,.4,{side:2,map:strT}));TJ.material.color.set(0x8a5cff);
const base=v=>[.34+2.55*Math.pow(1-v,1.45),mix(-3.3,1.35,v),1,1];
/* derretendo: afunda no meio, alarga e ondula */
const mole=(k,c,t)=>v=>{const b=base(v),w=Math.sin(v*3.14);let y=b[0]-k*1.0*w*w*(b[0]*.75)-k*.12*Math.sin(v*19+t*1.2)*w;y=mix(y,.07+.05*Math.sin(v*23)+.0*b[0],c);return[Math.max(.05,y),b[1]+k*.12*Math.sin(v*11),1+k*.32*w+c*.5+.06*k*Math.sin(v*31+t*2),1-k*.35*w-c*.62]};
/* escada e pes do toboga */
const ES=new T.Group();S.add(ES);const eM=M(0xffc21f,.45),pes=[];{for(const s of[-1,1])pes.push([cy(eM,ES),s*.5,0,-3.9,s*.5,3.3,-3.35,.05],[cy(eM,ES),s*.55,0,-2.6,s*.55,2.55,-3.0,.05],[cy(eM,ES),s*.5,0,-.7,s*.5,1.1,-.9,.045]);for(let i=0;i<7;i++){const h=.35+i*.42;pes.push([cy(eM,ES),-.5,h,-3.9+h*.167,.5,h,-3.9+h*.167,.035])}}
const escada=(k,c)=>pes.forEach(([q,a,b,d,e,f,g,r],i)=>{const m=1-c*.93,o_=k*.3*Math.sin(i*1.7);link(q,V(a,b*m,d),V(e+o_,f*m-(i%7==4||i%7==5||f<1.3?k*.55*f*.6:0)+.001,g+o_*.5),r)});
/* pingos e pocas */
const gM=M(0xf0283e,.2),PI_=[...Array(18)].map((_,i)=>el(gM,0,0,0,.06,.09,.06,S)),PC=[...Array(7)].map((_,i)=>el(gM,0,0,0,.4,.05,.3,S)),FI=[...Array(7)].map(()=>cy(gM,S));
/* Europa */
const Eu=mk('eur');gnd(Eu,0xc4dff4,.55,0,12);{const m=M(0xa85a3a,.9);for(let i=0;i<13;i++){const q=new T.Mesh(new T.BoxGeometry(.05+.08*h2(i,1),.02,7+6*h2(i,2)),m);q.position.set((h2(i,3)-.5)*14,.05,-5-h2(i,4)*6);q.rotation.y=(h2(i,5)-.5)*2.4;q.receiveShadow=true;Eu.add(q)}const c=M(0xdcf0ff,.35,{flatShading:true});for(let i=0;i<16;i++){const q=new T.Mesh(new T.ConeGeometry(.3+.6*h2(i,6),1+2*h2(i,7),5),c);q.position.set((i%2?1:-1)*(2.6+5*h2(i,8)),.3,-3-h2(i,9)*9);q.rotation.z=(h2(i,1)-.5)*.5;q.castShadow=true;Eu.add(q)}}
const JE=pl(jT,Eu,{fog:false,emissive:0x5a3a20,emissiveIntensity:.35});JE.position.set(-4.2,9.2,-32);JE.scale.setScalar(5);
/* riscos de velocidade */
const RI=[...Array(22)].map((_,i)=>{const q=new T.Mesh(BG,bas(0xffffff,{transparent:true,opacity:.55}));S.add(q);return q});
const risco=(t,vy,o_=.5,vz=0)=>RI.forEach((q,i)=>{const w=((t*(1.1+.7*h2(i,1))+h2(i,2))%1);q.visible=true;q.material.opacity=o_;q.scale.set(.018,.9,.018);const s=i%2?1:-1;q.position.set(s*(.95+1.4*h2(i,3)),mix(-1.5,4.8,vy>0?w:1-w),mix(-3,1.4,h2(i,4)));q.rotation.x=vz});
/* Olimpo e Everest */
const OL=new T.Group();Ma.add(OL);{const p=[[0,0],[9.6,0],[9.0,.75],[7.6,1.6],[5.6,2.7],[3.6,3.6],[1.9,4.15],[1.45,4.2],[1.2,3.85],[0,3.8]].reverse().map(q=>new T.Vector2(Math.max(.001,q[0]),q[1]));const g=new T.LatheGeometry(p,64),a=g.attributes.position;for(let j=0;j<a.count;j++){const x=a.getX(j),z=a.getZ(j);a.setY(j,a.getY(j)+(fb(x*.7+3,z*.7,4)-.5)*.35)}g.computeVertexNormals();const q=new T.Mesh(g,M(0xa8431f,1,{side:2}));q.scale.setScalar(1.25);q.position.set(0,-.2,-20);OL.add(q);const e=new T.ConeGeometry(1.35,1.75,7,5),b=e.attributes.position;for(let j=0;j<b.count;j++){const k=.8+.45*fb(b.getX(j)*1.5+3,b.getY(j)*1.5,b.getZ(j)*1.5);b.setX(j,b.getX(j)*k);b.setZ(j,b.getZ(j)*k)}e.computeVertexNormals();const m=new T.Mesh(e,M(0x7f8cab,.9,{flatShading:true}));m.position.set(-1.75,.75,-7.2);m.scale.setScalar(.7);OL.add(m);const n=new T.Mesh(new T.ConeGeometry(.42,.5,7),whi);n.position.set(-1.75,1.2,-7.2);n.scale.setScalar(.75);OL.add(n)}
/* duna de Marte com gelo seco */
const Du=mk('dun'),dG=new T.Group();Du.add(dG);const saT=canv(512,512,(g,w,h)=>{g.fillStyle='#e08a55';g.fillRect(0,0,w,h);for(let j=0;j<8;j++)for(let x=0;x<w;x+=2){const y=j*64+32+11*Math.sin(x/w*6.283*2+j*.785)+5*Math.sin(x/w*6.283*5+j*1.571),q=.55+.45*Math.sin(x/w*6.283*3+j*2.356);for(const yy of[y,y-h,y+h]){g.fillStyle=`rgba(130,55,25,${.42*q})`;g.fillRect(x,yy,2,9);g.fillStyle=`rgba(255,200,150,${.5*q})`;g.fillRect(x,yy-9,2,8)}}});saT.repeat.set(9,9);{const q=new T.Mesh(new T.PlaneGeometry(50,50),new T.MeshStandardMaterial({map:saT,color:0xe89a78,roughness:1}));q.rotation.x=-Math.PI/2;q.position.z=-14;q.receiveShadow=true;dG.add(q)}
dG.rotation.x=.3;const trT=canv(64,256,(g,w,h)=>{const r=g.createLinearGradient(0,0,w,0);r.addColorStop(0,'rgba(255,190,140,0)');r.addColorStop(.1,'rgba(255,190,140,.7)');r.addColorStop(.2,'rgba(120,45,20,.75)');r.addColorStop(.8,'rgba(120,45,20,.6)');r.addColorStop(.9,'rgba(255,190,140,.7)');r.addColorStop(1,'rgba(255,190,140,0)');g.fillStyle=r;g.fillRect(0,0,w,h)});
const mkBl=(s=1)=>{const g=new T.Group();dG.add(g);rb(M(0xeaf6ff,.25,{emissive:0x9ac8ff,emissiveIntensity:.25}),1.25*s,.34*s,1.0*s,.07*s,0,.27*s,0,g);return g};const BL=[mkBl(1),mkBl(.8),mkBl(.7),mkBl(.75)];const TR_=BL.map((_,i)=>{const q=new T.Mesh(new T.PlaneGeometry(1.2*(i?.78:1),18),new T.MeshBasicMaterial({map:trT,transparent:true,depthWrite:false}));q.rotation.x=-Math.PI/2;dG.add(q);return q});
/* Miranda: paredao que se repete */
const Mi=mk('mir');const mH=12;const WL_=[0,1,2].map(i=>{const g=new T.BoxGeometry(7,mH,5,26,60,14),a=g.attributes.position;for(let j=0;j<a.count;j++){const x=a.getX(j),y=a.getY(j),z=a.getZ(j),w=y/mH*6.283,cy_=Math.cos(w)*1.9,sy_=Math.sin(w)*1.9;const n=fb(x*.55+cy_+5,sy_+5,z*.55+9,5)-.5,n2=n3(x*1.7+cy_*2+9,sy_*2+9,z*1.7+4)-.5,ed=Math.abs(y)>mH/2-.01&&Math.abs(x)<3.4&&Math.abs(z)<2.4?0:1;a.setX(j,x+(x>2?1:.3)*(n*2.1+n2*.35)*ed);a.setZ(j,z+(z>1?1:.3)*(n*2.0+n2*.4)*ed)}g.computeVertexNormals();const q=new T.Mesh(g,M(0xb4bccb,.95,{flatShading:true}));q.castShadow=q.receiveShadow=true;Mi.add(q);return q});
const urT=ptex((x,y,z)=>lm([120,214,224],[190,244,244],.5+.5*Math.sin(y*5)+.2*fb(x*2,y*4,z*2)),256,128),UR=pl(urT,Mi,{fog:false,emissive:0x2a7a88,emissiveIntensity:.35});UR.position.set(4.6,8.4,-30);UR.scale.setScalar(4.2);
const urA=new T.Mesh(new T.RingGeometry(1.6,1.63,96),bas(0xbfeef2,{side:2,transparent:true,opacity:.6}));urA.position.copy(UR.position);urA.scale.setScalar(4.2);urA.rotation.set(.1,1.15,.2);Mi.add(urA);
const SE=[0,1,2].map(()=>{const g=new T.Group();S.add(g);const m=bas(0xffd23d);const c=new T.Mesh(new T.CylinderGeometry(.045,.045,.5,14),m);c.position.y=.36;g.add(c);const k=new T.Mesh(new T.ConeGeometry(.13,.22,18),m);k.rotation.x=Math.PI;g.add(k);return g});
/* lanche */
const SA=new T.Group();S.add(SA);{const p=M(0xe0a050,.7);el(p,0,.1,0,.24,.11,.2,SA);el(p,0,-.09,0,.24,.07,.2,SA);el(M(0x5ac04a,.8),0,.02,0,.27,.03,.22,SA);el(M(0xff4a3a,.6),0,-.02,0,.25,.03,.21,SA);el(yel,0,.045,0,.25,.02,.21,SA);for(let i=0;i<9;i++)el(whi,(h2(i,1)-.5)*.3,.2-.05*h2(i,3),(h2(i,2)-.5)*.22,.016,.01,.016,SA)}
/* airbag gigante */
const AI=new T.Group();S.add(AI);{const g=new T.SphereGeometry(1,48,32),n=12,c=canv(768,16,(x,w,h)=>{for(let i=0;i<n;i++){x.fillStyle=i%2?'#ff4a5e':'#fff6e8';x.fillRect(i*w/n,0,w/n+1,h)}});const q=new T.Mesh(g,new T.MeshStandardMaterial({map:c,roughness:.55}));q.scale.set(2.1,.85,1.7);q.castShadow=q.receiveShadow=true;AI.add(q)}
const CF={ven:[0xb8541a,0xffc468,0,0,0,0xffe0b0,3.1,-4,7,6,0xffd0a0,0x8a3a10,1.05,.35],eur:[0x040818,0x142a5a,1,.5,0,0xf2f6ff,3.4,-4,6,6,0xc8dcff,0x4a6a9a,1.0,.45],jup:[0xa86a48,0xffe0b8,0,0,0,0xffe8c8,3.0,-4,7,6,0xffe8d0,0xa86a4a,1.1,.4],mar:[0xb86a3a,0xffd0a0,0,0,0,0xffe8c8,3.3,-4,7,6,0xffd8b8,0x9a4a28,1.1,.4],dun:[0x8a5a4a,0xffc890,0,0,0,0xffe8c8,3.4,-5,6,5,0xffd8b8,0x9a4a28,1.05,.4],mir:[0x050618,0x16204a,1,.7,0,0xf0f8ff,3.5,4,6,6,0xb8d8f0,0x3a4a6a,.95,.42],qui:[0x2f9be8,0xc8f0ff,0,0,0,0xfff0cc,3.5,-4,7,6,0xe8f6ff,0x6a9a50,1.15,.42]};
const DEF={
abre:{s:'ven',c:[1.7,2.5,6.6,.0,1.5,-.4],d:[1.4,2.3,5.7,.0,1.5,-.3],p:'panic',x:'shock',nN:1},
venus:{s:'ven',c:[-1.2,2.3,7.2,0,1.5,-.4],d:[-1.6,2.2,6.8,0,1.45,-.3],p:'apoio',x:'worry',N:[-.95,1.55,1.3,.5]},
grudou:{s:'ven',c:[.6,1.9,6.0,0,1.15,0],d:[.4,1.8,5.3,0,1.1,0],p:'rema',x:'shock',nN:1},
escolha:{s:'ven',c:[-.2,1.9,6.6,0,1.35,0],d:[0,1.8,6.0,0,1.35,0],p:'shrug',x:'worry',nN:1},
europa:{s:'eur',c:[-1.5,3.2,10.4,-.1,2.65,-1],d:[-.9,3.0,9.6,-.1,2.6,-1],p:'sobe',x:'happy',N:[-1.05,2.3,1.0,.55]},
parado:{s:'eur',c:[1.5,2.6,7.0,0,1.9,-.6],d:[1.3,2.4,6.1,0,1.9,-.6],p:'apoio',x:'happy',nN:1},
frio:{s:'eur',c:[-1.0,2.5,8.4,0,2.2,-.5],d:[-.6,2.4,7.8,0,2.2,-.4],p:'rema',x:'angry',N:[-1.0,1.35,1.2,.5]},
jupiter:{s:'jup',c:[1.5,2.5,8.0,0,1.8,0],d:[1.1,2.4,7.4,0,1.8,0],p:'sobe',x:'shock',N:[-.92,2.9,.5,.5]},
cade:{s:'jup',c:[-1.6,3.6,7.8,0,1.6,0],d:[-1.4,3.9,7.4,0,1.6,0],p:'apoio',x:'worry',nN:1},
semchao:{s:'jup',c:[.3,2.4,8.6,0,1.9,0],d:[-.2,2.2,8.0,0,1.8,0],p:'fall',x:'shock',N:[-.95,1.2,.8,.5]},
olimpo:{s:'mar',c:[-.3,1.6,7.8,0,1.75,0],d:[.2,1.5,7.2,0,1.8,0],p:'pointL',x:'happy',nN:1},
reto:{s:'mar',c:[1.2,1.8,6.8,0,1.3,0],d:[.9,1.7,6.2,0,1.3,0],p:'rema',x:'flat',nN:1},
largo:{s:'mar',c:[-3.4,1.7,7.2,0,1.35,-.3],d:[-3.8,1.6,6.8,0,1.35,-.3],p:'rema',x:'worry',N:[-1.15,2.25,-.75,.5]},
seco:{s:'dun',c:[-.5,3.0,9.4,0,1.6,-1],d:[.4,2.8,8.8,0,1.6,-1],p:'cheeks',x:'happy',N:[.95,2.75,.4,.5]},
surfe:{s:'dun',c:[1.3,2.2,7.2,0,1.5,0],d:[-1.0,1.9,6.2,0,1.5,0],p:'surf',x:'happy',nN:1},
miranda:{s:'mir',c:[.5,2.9,10.2,0,2.1,0],d:[-.1,2.8,9.2,0,2.1,0],p:'idle',x:'worry',N:[.55,3.0,.6,.5]},
cai:{s:'mir',c:[.6,3.0,7.6,0,1.7,0],d:[.2,2.6,7.0,0,1.7,0],p:'fall',x:'shock',nN:1},
doze:{s:'mir',c:[-.4,1.4,8.0,0,1.8,0],d:[.1,1.6,7.4,0,1.8,0],p:'shrug',x:'worry',N:[-.85,2.75,.7,.5]},
lanche:{s:'mir',c:[.3,1.9,5.9,.05,1.6,0],d:[.1,1.8,5.3,.05,1.6,0],p:'lanche',x:'happy',nN:1},
airbag:{s:'mir',c:[.3,2.6,8.4,0,1.6,0],d:[0,2.3,7.8,0,1.6,0],p:'panic',x:'shock',N:[-1.0,2.95,.4,.45]},
fim:{s:'qui',c:[1.7,2.5,7.4,.0,1.65,-.4],d:[1.0,2.1,6.0,.0,1.5,.0],p:'sobe',x:'happy',nN:1}};
const SH=L.map(l=>({k:l.k,...DEF[l.k]}));
const st=L.map((l,i)=>i?l.t-.12:0);st.push(D.frames/D.fps);
/* senta o Ze no caminho */
const senta=(fn,v,le=.55,zs=1)=>{const a=fn(Math.max(0,v-.04)),b=fn(Math.min(1,v+.04)),c=fn(v),an_=Math.atan2(a[0]-b[0],b[1]-a[1]);Z.rotation.x=an_*le;Z.position.set(0,c[0]-.28*zs*Math.cos(an_*le)+.02,c[1]-.28*zs*Math.sin(an_*le));return an_};
/* FRAME */
window.draw=(f,cover)=>{const t=f/D.fps;let i=0;while(i<SH.length-1&&t>=st[i+1])i++;const s=SH[i],a=t-st[i],du=st[i+1]-st[i];
 const u=cl(a/du),k=s.k,sc=s.s,env=(D.env[f]||0)*.6+(D.env[f+1]||0)*.4,e=u*(1.6-.6*u),is=(...l)=>l.includes(k);
 for(const n in sets)sets[n].visible=n==sc;const wz=L[i].w!='n',on=t>=L[i].t-.03&&t<L[i].t+L[i].d,talkZ=wz&&on,talkN=!wz&&on;
 const tB=a-du*.72; /* airbag */ const tS=a-1.15; /* fim: chegou embaixo */
 const cp=s.c.map((v,j)=>mix(v,s.d[j],k=='fim'?ss(.3,1.3,a):e)),po=V(cp[0],cp[1],cp[2]),lo=V(cp[3],cp[4],cp[5]);if(cover){po.set(1.2,2.75,7.0);lo.set(0,1.85,-.3)}po.sub(lo).multiplyScalar(1.08).add(lo);po.lerp(lo,.12*Math.exp(-a*7)*(i?1:0));
 let sk={abre:.008,grudou:.08*Math.exp(-a*5),jupiter:.03,surfe:.02,semchao:.02}[k]||0;if(k=='airbag')sk=tB>0?.1*Math.exp(-tB*4):.03*u;if(k=='fim'&&tS>0)sk=.05*Math.exp(-tS*6);
 po.x+=Math.sin(t*61)*sk+Math.sin(t*.9)*.03;po.y+=Math.cos(t*53)*sk+Math.sin(t*.7)*.02;cam.position.copy(po);cam.up.set(0,1,0);cam.lookAt(lo);cam.updateMatrixWorld();sky.position.copy(cam.position);
 const c=CF[sc];U.a.value.set(c[0]);U.b.value.set(c[1]);U.s.value=c[2];U.n.value=c[3];U.t.value=t;U.be.value=0;key.color.set(c[5]);key.intensity=c[6];key.position.set(c[7],c[8],c[9]);key.target.position.set(0,1,0);hemi.color.set(c[10]);hemi.groundColor.set(c[11]);hemi.intensity=c[12];S.environmentIntensity=c[13];S.fog=null;rim.color.set(0xa8c0ff);rim.intensity=1.5;lamp.intensity=.3;
 for(const q of[...FL_,...FM,...DUS,...RI,...PI_,...PC,...FI,...SE,duck,TB,TI,TJ,ES,SA,AI])q.visible=false;FOG.intensity=0;scf.visible=is('europa','parado','frio');OL.visible=k=='olimpo';
 Z.visible=true;N.visible=!s.nN&&!cover;if(N.visible){N.position.set(...s.N.slice(0,3));N.scale.setScalar(s.N[3])}
 let sx=1,sy=1,zs=1,sit=false,kick_=0;Z.position.set(0,0,0);Z.rotation.set(0,0,0);let x=E_[s.x],p=P[s.p];
 /* toboga e corpo por cena */
 if(sc=='ven'){const k0=k=='abre'?.42+.3*u:k=='venus'?.72+.28*u:1,c0=k=='grudou'?ss(0,.22,a):k=='escolha'?1:0,fn=mole(k0,c0,t);TB.visible=ES.visible=true;TB.userData.set(fn);escada(k0,c0);sit=true;
  if(c0>0){Z.position.set(0,mix(.75,-.24,c0),.25);sy*=1-.18*Math.exp(-a*7)*Math.cos(a*20)*(k=='grudou'?1:0);if(k=='grudou'&&a>.45){const h=Math.abs(Math.sin((a-.45)*7))*.2;Z.position.y+=h;FI.forEach((q,j)=>{q.visible=true;const g=(j-3)*.13;link(q,V(g*1.5,.1,.35-.1*Math.abs(j-3)*.3),V(g,.24+h*.9,.3),.035+.02*h2(j,2))})}}
  else senta(fn,mix(.56,.63,k=='abre'?u*.5:.5+.5*u),.5);
  PI_.forEach((q,j)=>{const w=(t*(.9+.5*h2(j,1))+h2(j,2))%1,v=.12+.8*h2(j,3),b=fn(v),y0=b[0]-.05,y=y0-w*w*2.4;q.visible=y>0&&c0<.5;q.position.set((j%2?1:-1)*(.5+.2*h2(j,4)),y,b[1]);q.scale.set(.055,.07+.09*w,.055)});
  PC.forEach((q,j)=>{q.visible=true;const g=(.35+.65*k0)*(1+c0*.5);q.position.set((h2(j,5)-.5)*1.9,.04,-2.3+j*.6);q.scale.set((.3+.35*h2(j,6))*g,.05,(.25+.25*h2(j,7))*g)});fumo(0,.3,-1.4,t,.22,3)}
 if(sc=='eur'){TI.visible=true;TI.userData.set(base);const sh=k=='frio'?.012*Math.sin(t*55):0;if(k=='europa'){Z.position.set(.15,2.62-.0,-3.35);Z.position.y=2.8+.12*Math.abs(Math.sin(t*5));zs=.8}else{sit=true;const pu_=k=='parado'?(a>1.25?.03*Math.sin(t*16):-.02*Math.sin(t*5)):.02*Math.sin(t*14);senta(base,.42+pu_*.5,.5);Z.position.x=sh;if(k=='parado'){if(a>1.35){p=P.rema;x=E_.worry}}if(k=='frio'&&u>.6)x=E_.worry,p=P.hug}}
 if(sc=='jup'){JB.rotation.y=t*.05;puffs.forEach(g=>{const q=g.userData;const v=k=='semchao'?3.2:0;g.position.set(q.x+Math.sin(t*q.v+q.x)*.4,v?((q.y+t*v+20)%9)-4:q.y,q.z-(v?2.5:0))});TJ.visible=true;strT.offset.y=k=='cade'?-t*.6:-t*2.6;const lin=v=>[mix(5.6,-2.2,v),mix(-6.4,3.2,v),1,1];
  if(k=='semchao'){const up=a*2.2;const r=v=>[mix(7.5,3.2,v)+up,mix(-6,-.5,v),1,1];TJ.userData.set(r);strT.offset.y=0;Z.position.set(.08*Math.sin(t*3),.75-.15*u,.2);Z.rotation.z=.25*Math.sin(t*2.6);kick_=1;risco(t*1.6,1,.45)}
  else{TJ.userData.set(lin);sit=true;senta(lin,.5,.5);if(k=='jupiter'){sy=.93;sx=1.07;Z.position.y+=.02*Math.sin(t*40);risco(t*2,1,.5,-.68)}}}
 if(sc=='mar'){if(k=='olimpo'){Z.position.set(.25,0,0);zs=.8}else{const r=v=>[.62-.17*v,mix(-3.3,1.6,v),1,1];TB.visible=true;TB.userData.set(r);sit=true;const m=(k=='reto'?a:a+1.4);senta(r,.42+.012*m+.012*Math.max(0,Math.sin(m*6)),.5)}}
 if(sc=='dun'){const V_=k=='seco'?1.6:6.5;saT.offset.y=k=='seco'?0:t*V_*.18;
  const xs=k=='seco'?[-.62,.55,-1.7,1.75]:[0,-2.3,2.5,9],z0=k=='seco'?[-7.5,-10,-6,-8.5]:[0,-4,-6,-9];BL.forEach((g,j)=>{const z=k=='seco'?z0[j]+a*(1.55+.15*j):z0[j]+Math.sin(t+j)*.6;g.position.set(xs[j]+.05*Math.sin(t*4+j),.05+.02*Math.sin(t*9+j),z);g.rotation.y=.12*Math.sin(t*1.7+j);TR_[j].position.set(xs[j],.02+j*.004,z-9)});dG.updateMatrixWorld(true);
  const gz=(j,x0,n0)=>{const w=V();for(let m=0;m<n0;m++){const q=FM[(j*7+m)%26],g=BL[j],v=(t*1.8+m/n0)%1,sd_=m%2?1:-1;w.set(g.position.x+sd_*(.45+.5*v),.12+.25*v,g.position.z-.3+.5*h2(m,j)-v*.8);dG.localToWorld(w);q.visible=true;q.position.copy(w);q.scale.setScalar(.5+.8*v);q.material.color.set(0xffffff);q.material.opacity=.95*(1-v)}};
  if(k=='seco'){Z.visible=false;gz(0,0,7);gz(1,0,7);gz(2,0,6);gz(3,0,6);duck.visible=true;const w=V(BL[2].position.x,.33,BL[2].position.z);dG.localToWorld(w);duck.position.copy(w);duck.rotation.set(0,-.6,.3);duck.scale.setScalar(.8)}
  else{gz(0,0,14);const w=V(0,.47,0).add(BL[0].position);dG.localToWorld(w);Z.position.copy(w);Z.rotation.set(.1,.5+.1*Math.sin(t*2),.1*Math.sin(t*3.3));risco(t*2.2,1,.45,-1.1)}}
 if(sc=='mir'){let sp=0;if(k=='miranda'){WL_.forEach((q,j)=>q.position.set(-3.75,2.55-mH/2-j*mH,-1.2));zs=.42;Z.position.set(-.95,2.5,.2);SE.forEach((q,j)=>{q.visible=true;const w=(t*.7+j/3)%1;q.position.set(.55,2.1-2.9*w,.8);q.scale.setScalar(Math.sin(w*3.14)*1.1+.001)})}
  else{const T0=st[SH.findIndex(q=>q.k=='cai')],q_=t-T0,off=k=='airbag'?(st[i]-T0)*.9+a*1.2+a*a*2.2:q_*.9;const h=k=='airbag'&&tB>0?((st[i]-T0)*.9+du*.72*1.2+(du*.72)**2*2.2):off;WL_.forEach((q,j)=>q.position.set(-4.7,((h%mH)+mH)%mH+(j-1)*mH-2,-3.2));
   Z.position.set(.12*Math.sin(t*1.3),.7+.1*Math.sin(t*1.7),0);Z.rotation.z=.16*Math.sin(t*1.5);kick_=1;if(k=='cai'){Z.position.y=mix(2.4,.7,ss(0,.7,a));Z.rotation.x=.35*Math.sin(a*2)}
   if(k=='lanche'){Z.rotation.x=-.12;SA.visible=true}
   if(k=='airbag'){if(tB<0)risco(t*(1+u*1.6),1,.25+.3*u);const g=ss(-.45,-.1,tB),b=tB>0?Math.exp(-tB*3.2)*Math.cos(tB*11):0;AI.visible=g>0;AI.position.set(0,-.35-.12*b,-.1);AI.scale.set(g*(1+.1*b)+.001,g*(1-.24*b)+.001,g+.001);if(tB>0){kick_=0;Z.rotation.set(0,0,0);sit=true;Z.position.set(0,.08-.32*b+.0,.1);sy=1-.16*b;sx=1+.08*b;x=tB>.35?E_.happy:E_.shock;p=P.sobe}}}}
 if(sc=='qui'){TB.visible=ES.visible=true;TB.userData.set(base);escada(0,0);sit=true;const v=mix(.2,.66,cl(a/1.15)**1.7);senta(base,v,.5);if(tS>0){const h=.42*Math.abs(Math.sin(cl(tS/.55)*3.14));Z.position.y+=h;fumo(.0,Z.position.y+.1,Z.position.z-.45,t,.6*(tS<2.6?1:.6),1.3);x=tS<.75?E_.shock:E_.happy;p=tS<.75?P.panic:P.apoio;if(a>du-1.35)p=P.you}glow_.visible=true}else glow_.visible=false;
 Z.scale.set(zs*sx,zs*sy,zs*sx);
 const en=ss(0,.16,a);p=p.map((q,j)=>Array.isArray(q)?q.map((v,m)=>mix(P.idle[j][m],v,i==0?1:.35+.65*en)):q);
 if(is('reto','largo','frio')||(k=='parado'&&a>1.35)||k=='grudou'){const w=Math.sin(t*(k=='grudou'?14:7));p=p.map((q,j)=>Array.isArray(q)?[q[0],q[1]+(j%2?.12*w:.05*w),q[2]+(j%2?.22*Math.cos(t*7):0)]:q)}
 arms(p,t,is('abre','frio','grudou'));
 {const b_=Math.sin(t*2.4)*.012;body.scale.set(1-b_*.5,1+b_,1);HD.position.y=1.72+b_*1.5+(talkZ?env*.03:0);
  const cx=cam.position.x*.12;const lk={abre:a<1.5?[.3,-.5]:[.25,.1],venus:[-.5,.1],grudou:[.2,-.7],escolha:[0,.05],europa:[-.3,-.2],parado:a<1.3?[.1,-.2]:[.2,-.6],frio:[-.4,-.1],jupiter:[.2,-.2],cade:[-.1,-.7],semchao:[0,-.6],olimpo:[-.5,.4],reto:[.25,.05],largo:[-.6,.1],surfe:[0,0],miranda:[.4,-.7],cai:[.1,-.5],doze:[-.4,.5],lanche:a<.7?[.3,-.2]:[0,.05],airbag:tB<0?[0,-.8]:[0,.1],fim:[.1,.05]}[k]||[0,0];
  HD.rotation.set(-lk[1]*.2+(talkZ?Math.sin(t*6)*.025:0)-Z.rotation.x*.6,lk[0]*.4+cx*.9+Math.sin(t*1.1)*.03,Math.sin(t*1.7)*.03);
  LG.forEach(l=>{const b=kick_?.22*Math.sin(t*9+l.s*1.6):0;l.b.position.set(l.s*.21,.09,.07+b);l.b.rotation.x=0;if(k=='surfe'){l.b.position.set(l.s*.36,.09,.05)}if(sit){const q=is('reto','largo','frio')||(k=='parado'&&a>1.35)?.1*Math.sin(t*8+l.s*1.6):0;l.b.position.set(l.s*.25,.47+q,.72);l.b.rotation.x=-.7}link(l.a,V(l.s*.18,.55,0),V(l.b.position.x,l.b.position.y+.07,l.b.position.z-.05),.145)});
  const bl=(t*.37+.13)%1<.045||(t*.61+.4)%1<.03?.1:1;eyes.forEach(([g,q])=>{g.scale.y=x.e*(i==0&&a<.3?1:bl);g.scale.x=mix(1,x.e,.5);q.position.set(lk[0]*.045,cl(lk[1],-1,1)*.045,0)});brows.forEach((q,j)=>{const m=j?1:-1;q.position.y=.215+x.b+(talkZ?env*.012:0);q.rotation.z=Math.PI/2+m*x.r});
  mouth(x.w*(talkZ?1-env*.18:1),x.s,talkZ?.012+env*.12:x==E_.shock?.07:x==E_.happy?.05:0);cheek.forEach(q=>q.visible=k=='lanche'&&a>du-.45)}
 Z.updateMatrixWorld(true);if(SA.visible){const h=Z.localToWorld(AR[1].h.position.clone());SA.position.copy(h).add(V(-.05,.2,.08));SA.rotation.set(.35,0,.2);SA.scale.setScalar(1.15)}
 if(N.visible){nl.intensity=.4;N.position.y+=Math.sin(t*2.3)*.045;N.lookAt(mix(N.position.x,cam.position.x,.8),cam.position.y,cam.position.z);N.rotation.z+=Math.sin(t*1.9)*.07;nb.forEach((q,j)=>{const v=talkN?.02+env*.075*(.5+.5*Math.sin(t*31+j*1.7)):.012;q.scale.set(.02,v,.012)});const q=(t*.43)%1<.04?.15:1;ne.forEach(m=>m.scale.y=.045*q)}else nl.intensity=0;nl.position.set(0,0,.5);
 R.render(S,cam);o.drawImage(R.domElement,0,0,W,H);
 const vg=o.createRadialGradient(W/2,H*.45,H*.3,W/2,H*.5,H*.72);vg.addColorStop(0,'rgba(5,3,25,0)');vg.addColorStop(1,'rgba(5,3,25,.25)');o.fillStyle=vg;o.fillRect(0,0,W,H);
 if(cover){txt(cover[0],W/2,270,`900 ${cover[2]||140}px Poppins`,'#fff',30);txt(cover[1],W/2,440,`900 ${cover[3]||150}px Poppins`,'#ffd23d',32);return}
 if(t<3.6)qbox(t,t<.3?mix(.92,1,ss(0,.3,t)):1-ss(3.4,3.6,t)*.999);
 const sub=(s,y=400)=>txt(s,W/2,y,'800 50px Poppins','#fff',14),A_='#d8501a',B_='#1f86d0';
 if(k=='venus'&&t>3.8){big('460 °C',310,pop(t-3.8),'#ffd23d',180);sub('EM VÊNUS',410)}
 if(k=='escolha')opc('PELANDO','GELADO',pop(a-.15),a>1.75?1:-1,A_,B_);
 if(k=='europa'){if(a<1.2)opc('PELANDO','GELADO',1,a>.3?0:-1,A_,B_);else pill('EUROPA, LUA DE JÚPITER',270,pop(a-1.4),B_,62)}
 if(k=='frio'){if(a<3.05){big('-100 °C',310,pop(a-.9),'#5cf2ff',170);if(a>.95)sub('GELO JÁ NÃO ESCORREGA',410)}else{big('-160 °C',310,pop(a-3.05),'#5cf2ff',180);sub('EM EUROPA',410)}}
 if(k=='jupiter')pill('PESO: 2,5x',270,pop(a-2.2),'#ff3d5a',90);
 if(k=='semchao')pill('SEM CHÃO',270,pop(a-.7),'#ff3d5a',90);
 if(k=='olimpo'){lab('MONTE OLIMPO',.1,5.3,-20,pop(a-.4),'#ffd23d',-30);lab('EVEREST',-1.75,1.42,-7.2,pop(a-1.1),'#fff',-24)}
 if(k=='largo')pill('MAL DÁ PRA NOTAR',270,pop(a-1.4),'#d8421a',70);
 if(k=='seco'){pill('GELO SECO',250,pop(a-1.9),B_,84);if(a>4.2)sub('FLUTUANDO NO GÁS',385)}
 if(k=='miranda'){big('20 km',330,pop(a-2.9),'#ffd23d',190);if(a>2.95)sub('DE ALTURA',440)}
 if(k=='doze')big('12 MIN',310,pop(a-.3),'#ffd23d',180);
 if(k=='airbag'&&tB<0)big('200 km/h',310,pop(a-.5),'#ffd23d',170);
 if(k=='fim'){const m=du-1.35;if(a>1.7&&a<m)pill('SEGUE O ZÉ',270,pop(a-1.7)*(1+.03*Math.sin(t*7)),'#ff3d5a',78);if(a>=m)opc('PELANDO','GELADO',pop(a-m),a<m+.75?1:-1,A_,B_)}
 captions(i,t)};
const glow_=glow(0xfff2b0,7,S,-3.2,7.4,-14,.9);
window.shots=st;draw(0);window.ready=true;
