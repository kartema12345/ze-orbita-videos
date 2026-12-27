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
function qbox(a,k){o.save();o.translate(W/2,205);o.scale(k,k);o.shadowColor='rgba(5,3,25,.45)';o.shadowBlur=26;o.shadowOffsetY=8;o.fillStyle='#fff';o.beginPath();o.roundRect(-405,-84,810,206,42);o.fill();o.shadowColor='transparent';o.fillStyle='#ff3d5a';o.beginPath();o.roundRect(-215,-122,430,72,36);o.fill();o.textAlign='center';o.fillStyle='#fff';o.font='800 38px Poppins';o.fillText('PERGUNTA DO DIA',0,-72);o.fillStyle='#1c1440';o.font='900 52px Poppins';o.fillText('Quantos Plutões cabem no',0,22,750);o.fillText('maior buraco negro?',0,90,750);o.restore()}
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

const BB=new T.Group();HD.add(BB);const bA=M(0x3a2014,.75),bB=M(0x24120c,.8),bC=M(0x5a3420,.75),BC=11,BR_=12,bb=[];
for(let r=0;r<BR_;r++)for(let c=0;c<BC;c++){bb.push([el([bA,bB,bA,bC][(c*7+(r>8?1:0))%4],0,0,0,.1,.1,.1,BB),r,c])}
for(let i=0;i<15;i++){const a=(i/14-.5)*2.7;el(i%2?bA:bB,.4*Math.sin(a),-.1-.36*Math.cos(a),.2+.24*Math.cos(a),.085,.1,.075,BB)}
for(const s of[-1,1]){const q=el(bB,s*.1,-.185,.475,.105,.034,.035,BB);q.rotation.z=-s*.22}
const beard=(len,t,wd=1)=>{BB.visible=len>0;bb.forEach(([q,r,c])=>{const u=r/(BR_-1),x=(c/(BC-1)-.5)*2,w=(.33*Math.pow(1-u*u*.93,.8)+.02)*wd,l=len*(1-.42*x*x+.07*Math.sin(c*7.3));const sw=Math.sin(t*2.6+u*2.6+c*.5)*.05*u*len;q.position.set(x*w+sw,-.42-u*l,.5+.09*Math.sin(u*3)-.10*x*x+(c%2)*.035);const ry=l/(BR_-1)*1.9+.04;q.position.y-=ry*.62*(1-u);q.scale.set(w/BC*1.75+.012,ry,.075);q.rotation.z=sw*.8-x*.1})};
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
function opc(a,b,k,sel=-1,ca='#e0701a',cb='#c8321a'){if(k<=0)return;o.save();o.translate(W/2,285);o.scale(k,k);[[a,-1,ca],[b,1,cb]].forEach(([s,d,c],i)=>{const on=sel==i,z=sel<0||on?1:.86;o.save();o.translate(d*232,0);o.scale(z*(on?1.1:1),z*(on?1.1:1));o.globalAlpha=sel<0||on?1:.55;o.fillStyle=c;o.strokeStyle='#fff';o.lineWidth=on?12:7;o.beginPath();o.roundRect(-186,-62,372,124,36);o.fill();o.stroke();o.fillStyle='#fff';o.textAlign='center';o.font='900 62px Poppins';o.fillText(s,0,22);o.restore()});txt('ou',0,16,'900 50px Poppins','#ffd23d',14);o.restore()}
const d3_=new T.Object3D(),sety=(m,i,x,y,z,sx=1,sy=1,sz=1,rx=0,ry=0,rz=0)=>{d3_.position.set(x,y,z);d3_.scale.set(sx,sy,sz);d3_.rotation.set(rx,ry,rz);d3_.updateMatrix();m.setMatrixAt(i,d3_.matrix)};
const PT=new T.InstancedMesh(new T.SphereGeometry(1,12,10),bas(0xffffff),64);PT.frustumCulled=false;for(let i=0;i<64;i++)PT.setColorAt(i,new T.Color(0xffffff));S.add(PT);
/* V29: quantos Plutoes cabem no maior buraco negro */
Object.assign(P,{jogaA:[[-.6,.88,.2],[-.5,.7,.5],[.72,1.25,-.1],[.8,1.72,-.1],0,0],jogaB:[[-.6,.88,.2],[-.6,.8,.45],[.7,1.25,.2],[.98,1.55,.55],0,0],mede:[[-.72,1.1,.15],[-1.05,1.3,.35],[.72,1.1,.15],[1.05,1.3,.35],0,0],doisA:[[-.6,.95,.25],[-.62,1.2,.6],[.6,.95,.25],[.62,1.2,.6],0,0],calc:[[-.58,.78,.06],[-.5,.52,.26],[.62,.95,.3],[.52,1.25,.66],0,0],vira:[[-.68,1.2,.15],[-.55,1.75,.4],[.68,1.2,.15],[.62,1.8,.4],0,0],esc:[[-.58,.78,.06],[-.5,.52,.26],[.66,.95,.28],[.6,1.2,.62],0,0]});
/* Plutao com a mancha em forma de coracao */
const plT=ptex((x,y,z)=>{const n=fb(x*2.6+3,y*2.6+1,z*2.6,5);let c=lm([150,104,72],[232,200,160],(n-.28)*2.6);{const h=Math.hypot(x,z)+1e-6,ca=(-.2*x+.98*z)/h;c=lm(c,[92,54,40],.75*ss(.34,.14,Math.abs(y+.12)+(n-.5)*.5)*ss(.8,.35,ca))}if(z>0){const X=(x+.2)/.46,Y=(y+.2)/.46,q=X*X+Y*Y-1;if(q*q*q-X*X*Y*Y*Y<0)c=lm([255,246,228],[246,226,200],n)}return c},768,384);
const plM=new T.MeshStandardMaterial({map:plT,roughness:.85,emissive:0x3a2a20,emissiveIntensity:.35});
const LPG=new T.SphereGeometry(1,20,14);
const PI_=new T.InstancedMesh(LPG,plM,90);PI_.frustumCulled=false;S.add(PI_);
const TL=new T.InstancedMesh(new T.SphereGeometry(1,8,8),bas(0xffe6c0,{transparent:true,opacity:.34,depthWrite:false}),90);TL.frustumCulled=false;S.add(TL);
const qA=new T.Quaternion(),mA=new T.Matrix4(),sA=V(1,1,1);
/* fluxo: cada Plutao sai de A, vai para B, encolhe e some inteiro na borda; o rastro fica atras */
const fluxo=(n,A,B,t,v0,sz,sp=.9,ini=1e9)=>{PI_.visible=TL.visible=true;PI_.count=TL.count=n;const pos=(j,v)=>{const e=v**1.55,b=Math.sin(Math.PI*v)*sp;return V(mix(A.x,B.x,e)+(h2(j,1)-.5)*b*2.2,mix(A.y,B.y,e)+(h2(j,2)-.4)*b*1.6,mix(A.z,B.z,e)+(h2(j,3)-.5)*b*.8)};
 for(let j=0;j<n;j++){const u=j/n+t*v0*(1+.0*j),v=u%1,ok=Math.floor(u)>=0&&t*v0+j/n<ini,k=sz*(.8+.45*h2(j,4))*ss(0,.05,v)*(1-ss(.86,.99,v))*(ok?1:0);const p=pos(j,v),q=pos(j,Math.max(0,v-.075));d3_.position.copy(p);d3_.rotation.set(.35*Math.sin(j+t*2),.5*Math.sin(j*2+t*1.5),.5*Math.sin(j*3+t*1.8));d3_.scale.setScalar(Math.max(k,1e-4));d3_.updateMatrix();PI_.setMatrixAt(j,d3_.matrix);
  const d=p.clone().sub(q),l=d.length()||1e-3;qA.setFromUnitVectors(UP,d.clone().normalize());sA.set(Math.max(k*.62,1e-4),Math.max(l*.5,1e-4)*(k>.001?1:.001),Math.max(k*.62,1e-4));mA.compose(p.clone().add(q).multiplyScalar(.5),qA,sA);TL.setMatrixAt(j,mA)}PI_.instanceMatrix.needsUpdate=TL.instanceMatrix.needsUpdate=true};
/* Plutao com olhos (o que sobra) e Plutao gigante */
const PF=new T.Group();S.add(PF);const pfB=new T.Mesh(new T.SphereGeometry(1,48,36),plM.clone());pfB.castShadow=true;PF.add(pfB);const pfE=[-1,1].map(s=>{const g=new T.Group();g.position.set(s*.3,.3,.9);PF.add(g);el(ew,0,0,0,.2,.25,.1,g);el(pu,0,0,.07,.11,.14,.06,g);el(hi,.04,.06,.12,.04,.04,.03,g);return g});
const pfM=el(bas(0x4a1a18),0,-.12,.985,.1,.07,.03,PF);
const GP=new T.Mesh(new T.SphereGeometry(1,72,54),plM.clone());S.add(GP);
/* olhos e boca do buraco negro */
const OL=new T.Group();S.add(OL);const olE=[-1,1].map(s=>{const g=new T.Group();g.position.set(s*.38,.42,0);OL.add(g);el(bas(0xfff3d8),0,0,0,.27,.33,.06,g);const p=new T.Group();g.add(p);el(bas(0x1a0505),0,0,.06,.14,.18,.03,p);el(bas(0xffffff),.05,.07,.1,.05,.05,.02,p);const b=rb(bas(0xff8a2a),.5,.09,.05,.02,0,.42,.08,g);b.rotation.z=-s*.3;b.castShadow=false;return{g,p,b}});
const olB=new T.Group();OL.add(olB);olB.position.set(0,-.32,.12);el(bas(0x5a0a12),0,0,0,.42,.24,.03,olB);el(bas(0xff5a7a),0,-.1,.04,.24,.1,.02,olB);for(const s of[-1,0,1]){const q=new T.Mesh(new T.ConeGeometry(.07,.13,4),bas(0xffffff));q.rotation.x=Math.PI;q.position.set(s*.2,.16,.05);olB.add(q)}OL.traverse(q=>{q.castShadow=q.receiveShadow=false});
let HP=null;const olhos=(open,lx,ly,t)=>{const[x,y,z,r]=HP;OL.visible=true;OL.quaternion.copy(cam.quaternion);const d=cam.position.clone().sub(V(x,y,z)).normalize().multiplyScalar(.4);OL.position.set(x,y,z).add(d);OL.scale.setScalar(r*2.45);const bl=(t*.31)%1<.04?.1:1;olE.forEach(e=>{e.g.scale.y=bl;e.p.position.set(lx*.1,ly*.12,0)});olB.scale.set(1,.12+open,1)};
/* saco rasgado */
const SC=new T.Group();S.add(SC);const cl_=new T.MeshStandardMaterial({map:canv(512,256,g=>{g.fillStyle='#c0463a';g.fillRect(0,0,512,256);for(let i=0;i<70;i++){g.fillStyle=i%2?'rgba(255,160,120,.10)':'rgba(70,0,20,.12)';g.fillRect(0,i*4,512,2)}g.fillStyle='#fff';g.font='900 50px Poppins';g.textAlign='center';for(const x of[128,384])g.fillText('PLUTÕES',x,158)}),roughness:.9,side:2});
{const p=[[.02,-.5],[.3,-.48],[.45,-.3],[.48,-.05],[.4,.2],[.22,.38],[.12,.45],[.16,.56],[.24,.64]].map(v=>new T.Vector2(...v));const q=new T.Mesh(new T.LatheGeometry(new T.SplineCurve(p).getPoints(40),48),cl_);q.castShadow=true;q.rotation.y=Math.PI*.5;SC.add(q);const r=new T.Mesh(new T.TorusGeometry(.13,.035,10,28),yel);r.rotation.x=Math.PI/2;r.position.y=.45;SC.add(r)}
const RG=new T.Group();SC.add(RG);RG.position.set(.34,.05,.3);RG.rotation.set(-.1,.85,0);el(bas(0x2a0510),0,0,0,.17,.3,.03,RG);const rgF=[...Array(10)].map((_,i)=>{const a=i/10*6.283,q=new T.Mesh(new T.ConeGeometry(.06,.17,4),M(0xe06a50,.9,{side:2}));q.position.set(Math.cos(a)*.17,Math.sin(a)*.3,.03);q.rotation.z=a-Math.PI/2;q.rotation.x=.5;RG.add(q);return q});
/* conves da nave */
const Nv=mk('nav');{const top=canv(512,512,(g)=>{g.fillStyle='#1c8f96';g.fillRect(0,0,512,512);for(let i=0;i<4;i++)for(let j=0;j<4;j++){g.fillStyle=(i+j)%2?'#23a3a8':'#1a858d';g.fillRect(i*128+3,j*128+3,122,122);g.fillStyle='rgba(255,255,255,.25)';for(const[a,b]of[[14,14],[114,14],[14,114],[114,114]]){g.beginPath();g.arc(i*128+a,j*128+b,4,0,7);g.fill()}}});top.repeat.set(1.6,1);
 const f=new T.Mesh(new RB(5.2,.3,3.4,4,.1),[...Array(6)].map(()=>new T.MeshStandardMaterial({map:top,roughness:.55,metalness:.2})));f.position.set(0,-.17,.1);f.receiveShadow=true;Nv.add(f);for(let i=0;i<13;i++)rb(i%2?M(0xffd23d,.5):dk,.4,.12,.05,.01,-2.4+i*.4,-.1,1.82,Nv)}
const rail=(p,m,r=.05)=>{const a=[...Array(22)].map(()=>{const q=cy(m,p);q.receiveShadow=true;return q}),b=[...Array(21)].map(()=>el(m,0,0,0,r,r,r,p)),c=[...Array(5)].map(()=>cy(m,p));return{a,b,c}};
const rlM=M(0xffd23d,.35,{metalness:.2}),RF_=rail(S,rlM,.055),RB_=rail(Nv,M(0xf4f7ff,.4),.04);
const setR=(R_,y0,z0,k,r)=>{const f=x=>{const g=Math.exp(-((x+.45)**2)/.35)*k;return V(x+.5*g,y0+.55*g,z0-.35*g)};for(let i=0;i<22;i++){const a=f(-2.4+i*.218),b=f(-2.4+(i+1)*.218);link(R_.a[i],a,b,r);if(i<21)R_.b[i].position.copy(b)}R_.c.forEach((q,i)=>{const x=[-2.2,-1.35,-.45,.5,1.5][i],p=f(x);link(q,V(x,-.05,z0),p,r*.8)});return f(-.52)};
setR(RB_,.82,-1.45,0,.04);
/* brigadeiro em duas metades */
const BR=new T.Group();S.add(BR);const brM=M(0x4a2412,.6),brH=[-1,1].map(s=>{const g=new T.Group();BR.add(g);const q=new T.Mesh(new T.SphereGeometry(1,30,24,0,Math.PI),brM);q.rotation.y=s*Math.PI/2;q.castShadow=true;g.add(q);const f=new T.Mesh(new T.CircleGeometry(.98,30),M(0x6a3a1c,.7,{side:2}));f.rotation.y=-s*Math.PI/2;g.add(f);for(let i=0;i<46;i++){const y=1-2*(i+.5)/46,a=i*2.4,r=Math.sqrt(1-y*y),x=Math.abs(Math.cos(a)*r)*s,z=Math.sin(a)*r;const c=rb(M([0x2a1208,0x7a4426,0x3a1a0c][i%3],.5),.09,.26,.09,.02,x*1.02,y*1.02,z*1.02,g);c.rotation.set(i,i*2,i*3)}const p=new T.Mesh(new T.CylinderGeometry(1.08,.75,.75,26,1,true,s>0?0:Math.PI,Math.PI),M(0xff4a8a,.7,{side:2,flatShading:true}));p.position.y=-.78;g.add(p);return g});
const brig=(x,y,z,s,g=0,r=0)=>{BR.visible=true;BR.position.set(x,y,z);BR.scale.setScalar(s);BR.rotation.set(.15,r,0);brH[0].position.x=-g;brH[1].position.x=g;brH[0].rotation.z=g*.18;brH[1].rotation.z=-g*.18};
/* balanca */
const Ba=mk('bal');{link(cy(met,Ba),V(0,-.3,0),V(0,1.55,0),.07);rb(M(0x5a34c8,.5),1.1,.2,.6,.06,0,-.25,0,Ba);el(yel,0,1.6,0,.12,null,null,Ba)}
const BE=new T.Group();BE.position.y=1.6;Ba.add(BE);link(cy(rlM,BE),V(-.75,0,0),V(.75,0,0),.05);
const PRT=[-1,1].map(s=>{const g=new T.Group();Ba.add(g);const q=new T.Mesh(new T.CylinderGeometry(.44,.3,.1,40),rlM);g.add(q);for(const d of[-1,1])link(cy(whi,g),V(d*.38,.05,0),V(0,.62,0),.014);return g});
const SOIS=new T.InstancedMesh(new T.SphereGeometry(1,14,10),bas(0xffffff),120);SOIS.frustumCulled=false;S.add(SOIS);
/* bola cheia de Plutoes */
const NB_=[];for(let k=-7;k<=7;k++)for(let j=-7;j<=7;j++)for(let i=-7;i<=7;i++){const x=(i+(j&1)*.5+(k&1)*.5)*.2,z=(j*.866+(k&1)*.289)*.2,y=k*.163,r=Math.hypot(x,y,z);if(r<1.04&&(r>.62||y>.0)&&z>-.75)NB_.push([x,y,z])}NB_.sort((a,b)=>a[1]-b[1]+.05*(h2(a[0],a[2])-h2(b[0],b[2])));
const EN=new T.InstancedMesh(new T.SphereGeometry(1,14,10),plM,NB_.length);EN.frustumCulled=false;S.add(EN);
const CAS=new T.Mesh(new T.SphereGeometry(1.2,64,48),new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,vertexShader:'varying vec3 n,v;void main(){vec4 w=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-w.xyz);gl_Position=projectionMatrix*w;}',fragmentShader:'varying vec3 n,v;void main(){float f=pow(1.-clamp(dot(n,v),0.,1.),2.4);gl_FragColor=vec4(vec3(1.,.55,.2)*f*1.6,f);}'}));S.add(CAS);
/* 7 e 23 zeros */
const ZR=[...Array(23)].map(()=>{const q=new T.Mesh(new T.TorusGeometry(.105,.042,14,34),rlM);q.castShadow=true;S.add(q);return q});
const G7=new T.Group();S.add(G7);{const m=M(0xff4a6a,.4);link(cy(m,G7),V(-.13,.17,0),V(.12,.17,0),.045);link(cy(m,G7),V(.12,.17,0),V(-.03,-.19,0),.045);for(const[x,y]of[[-.13,.17],[.12,.17],[-.03,-.19]])el(m,x,y,0,.045,null,null,G7)}
/* calculadora com erro e marmita */
const CA=new T.Group();S.add(CA);rb(M(0x6a4af0,.4),.52,.74,.09,.04,0,0,0,CA);{const m=new T.Mesh(new T.PlaneGeometry(.42,.19),bas(0xffffff,{map:canv(256,116,(g)=>{g.fillStyle='#c8f0c0';g.fillRect(0,0,256,116);g.fillStyle='#103018';g.font='900 72px Poppins';g.textAlign='center';g.fillText('ERRO',128,84)})}));m.position.set(0,.22,.05);CA.add(m);for(let i=0;i<12;i++)rb([whi,whi,yel][i%3],.1,.075,.03,.01,-.14+(i%3)*.14,.05-(i/3|0)*.105,.05,CA)}
const LAN=new T.Group();S.add(LAN);{const p=M(0xf0c078,.8),g=M(0x5ac83a,.7),t_=M(0xe83a2a,.6);rb(p,.5,.13,.36,.05,0,.12,0,LAN);rb(g,.54,.05,.4,.02,0,.04,0,LAN);rb(t_,.48,.05,.34,.02,0,-.01,0,LAN);rb(p,.5,.12,.36,.05,0,-.09,0,LAN)}
mk('vaz');
const A_='#2a5ad8',B_='#d8901a';
const CF={nav:[0x03202e,0x0a5a68,2.0,.55,0xfff0dc,3.0,-3.5,5,5.5,0xb8e8f0,0x2a5a6a,1.05,.36],bal:[0x2c0e5a,0xb8447e,.7,.5,0xfff4e4,3.0,-3.5,5,5,0xf0c8ff,0x6a3a8a,1.1,.38],vaz:[0x1c0a48,0x6a2a8a,1.4,.6,0xfff4e4,3.1,-3.5,4,6,0xe0c8ff,0x4a2a7a,1.0,.34]};
const DEF={
abre:{s:'nav',c:[-.15,1.95,8.3,.1,1.62,0],d:[-.1,1.9,7.6,.08,1.6,0],p:'toca',x:'shock',nN:1,B:[1.15,3.05,-8,.36,-.3,0]},
rasga:{s:'nav',c:[-.1,1.9,7.6,.08,1.6,0],d:[.1,1.9,7.0,.1,1.6,0],p:'toca',x:'shock',N:[-.78,2.45,.1,.72],B:[1.15,3.05,-8,.38,-.3,0]},
entorta:{s:'nav',c:[-.4,1.6,7.4,.2,1.55,0],d:[-.2,1.6,6.9,.24,1.58,0],p:'toca',x:'shock',nN:1,B:[1.5,3.3,-8,.4,-.3,0]},
passa:{s:'nav',c:[.2,1.7,8.4,.05,1.75,0],d:[.0,1.75,8.0,.05,1.8,0],p:'cheeks',x:'shock',N:[-.88,1.35,.5,.62],B:[1.25,3.3,-8,.4,-.3,0]},
escolha:{s:'nav',c:[-.3,1.9,6.6,0,1.65,0],d:[-.1,1.85,5.9,0,1.62,0],p:'esc',x:'happy',nN:1,B:[-1.3,3.4,-9,.2,.3,0]},
zesc:{s:'nav',c:[.25,1.8,5.6,.05,1.62,0],d:[.2,1.8,5.2,.05,1.62,0],p:'esc',x:'smug',nN:1,B:[-1.5,3.3,-9,.2,.3,0]},
ndiv:{s:'nav',c:[-.3,1.9,5.7,0,1.7,0],d:[-.1,1.9,5.3,0,1.7,0],N:[-.42,1.8,.2,1.0],B:[1.4,3.2,-9,.22,-.3,0]},
peso:{s:'bal',c:[-.4,1.9,8.3,0,1.55,0],d:[.25,1.8,7.6,0,1.55,0],N:[.05,2.62,.2,.72],B:[-.75,1.62,.05,.135,-.12,0]},
cabem:{s:'nav',c:[.3,1.8,7.2,0,1.75,0],d:[.1,1.8,6.7,0,1.78,0],p:'mede',x:'shock',nN:1,B:[0,3.35,-8,.38,.2,0]},
fila:{s:'vaz',c:[-.3,2.0,8.6,0,1.85,0],d:[.2,2.0,8.1,0,1.85,0],N:[-.8,3.05,.4,.5],B:[0,1.95,-4,.5,-.05,0]},
encher:{s:'vaz',c:[.5,2.5,8.8,0,1.8,0],d:[-.4,2.3,8.3,0,1.8,0],N:[-.98,3.0,.4,.5]},
inventou:{s:'nav',c:[-.2,1.85,5.9,.03,1.62,0],d:[0,1.8,5.4,.05,1.62,0],p:'calc',x:'flat',nN:1,B:[-1.5,3.3,-9,.2,.3,0]},
zeros:{s:'bal',c:[-.4,2.0,7.7,0,1.75,0],d:[.3,1.95,7.3,0,1.75,0],N:[0,1.06,.3,.5]},
segundo:{s:'nav',c:[-.35,1.9,7.6,.1,1.75,0],d:[-.2,1.9,7.1,.1,1.78,0],p:'jogaA',x:'happy',nN:1,B:[1.2,3.2,-8,.32,-.3,0]},
anos:{s:'nav',c:[.2,1.8,7.0,0,1.62,0],d:[0,1.75,6.4,0,1.6,0],p:'calc',x:'flat',N:[-.8,2.42,.1,.6],B:[1.3,3.4,-8,.32,-.3,0]},
macarrao:{s:'nav',c:[.2,1.8,5.8,0,1.55,0],d:[0,1.8,5.4,0,1.55,0],p:'doisA',x:'worry',nN:1,B:[-1.5,3.4,-9,.2,.3,0]},
inteiro:{s:'vaz',c:[-.3,1.9,8.2,0,1.85,0],d:[.2,1.9,7.7,0,1.85,0],N:[-.78,2.75,.4,.62],B:[0,-1.0,-14,1.35,.08,0]},
enche:{s:'nav',c:[-.2,1.85,7.2,.1,1.75,0],d:[0,1.85,6.7,.1,1.78,0],p:'vira',x:'smug',nN:1,B:[1.25,3.3,-8,.34,-.3,0]},
cresce:{s:'vaz',c:[-.2,1.95,8.4,0,1.85,0],d:[.15,1.95,8.0,0,1.85,0],N:[-.82,2.95,.4,.55],B:[.12,1.85,-4,.3,-.06,0]},
enorme:{s:'vaz',c:[.2,1.9,8.4,0,1.8,0],d:[-.1,1.9,8.2,0,1.8,0],p:'panic',x:'shock',nN:1,B:[0,2.15,-6,.12,-.06,0]},
bicho:{s:'nav',c:[0,1.75,7.0,0,1.8,0],d:[0,1.75,6.5,0,1.85,0],p:'cheeks',x:'shock',nN:1,B:[0,3.55,-6,.5,.04,0]},
fim:{s:'nav',c:[-.15,1.9,7.4,.08,1.66,0],d:[-.05,1.9,7.0,.08,1.66,0],p:'esc',x:'worry',nN:1,B:[-1.0,3.15,-8,.36,.2,0]}};
const SH=L.map(l=>({k:l.k,...DEF[l.k]}));
const st=L.map((l,i)=>i?l.t-.12:0);st.push(D.frames/D.fps);
/* contador da Nina girando: de proposito, sem numero que de para ler */
const roda=(y,k,t)=>{if(k<=0)return;o.save();o.translate(W/2,y);o.scale(k,k);o.fillStyle='#0b1a3a';o.strokeStyle='#4df3ff';o.lineWidth=8;o.beginPath();o.roundRect(-330,-70,660,140,34);o.fill();o.stroke();o.save();o.beginPath();o.roundRect(-310,-56,620,112,24);o.clip();o.font='900 92px Poppins';o.textAlign='center';for(let j=0;j<7;j++){const v=t*(5+j*4.5);for(let g=0;g<4;g++){const q=(v+g/4*2.2)%2.2;o.globalAlpha=.42;o.fillStyle='#4df3ff';o.fillText(String(Math.floor(h2(j+g*7,Math.floor(v))*10)),-252+j*84,mix(-90,150,q/2.2))}}o.restore();o.restore();txt('PLUTÕES PERDIDOS',W/2,y-92*k,'800 40px Poppins','#fff',12)};
/* FRAME */
window.draw=(f,cover)=>{const t=f/D.fps;let i=0;while(i<SH.length-1&&t>=st[i+1])i++;const s=SH[i],a=t-st[i],du=st[i+1]-st[i];
 const u=cl(a/du),k=s.k,sc=s.s,env=(D.env[f]||0)*.6+(D.env[f+1]||0)*.4,e=u*(1.6-.6*u),is=(...l)=>l.includes(k);
 for(const n in sets)sets[n].visible=n==sc;const wz=L[i].w!='n',on=t>=L[i].t-.03&&t<L[i].t+L[i].d,talkZ=wz&&on,talkN=!wz&&on;
 const cp=s.c.map((v,j)=>mix(v,s.d[j],e)),po=V(cp[0],cp[1],cp[2]),lo=V(cp[3],cp[4],cp[5]);if(cover){po.set(-.1,2.0,8.0);lo.set(.1,1.95,0)}po.sub(lo).multiplyScalar(1.06).add(lo);if(k!='rasga')po.lerp(lo,.12*Math.exp(-a*7)*(i?1:0));
 const sk={abre:.014,rasga:.02,entorta:.03,passa:.07*Math.exp(-((u-.45)**2)*18),enorme:.02}[k]||0;
 po.x+=Math.sin(t*61)*sk+Math.sin(t*.9)*.03;po.y+=Math.cos(t*53)*sk+Math.sin(t*.7)*.02;cam.position.copy(po);cam.up.set(is('abre','rasga','entorta')?-.07+Math.sin(t*1.5)*.02:Math.sin(t*.8)*.015,1,0);cam.lookAt(lo);cam.updateMatrixWorld();sky.position.copy(cam.position);
 const c=CF[sc];U.a.value.set(c[0]);U.b.value.set(c[1]);U.s.value=c[2];U.n.value=c[3];U.t.value=t;U.be.value=0;key.color.set(c[4]);key.intensity=c[5];key.position.set(c[6],c[7],c[8]);key.target.position.set(0,1,0);hemi.color.set(c[9]);hemi.groundColor.set(c[10]);hemi.intensity=c[11];S.environmentIntensity=c[12];S.fog=null;rim.color.set(0xffa860);rim.intensity=2.4;rim.position.set(3,3,-4);lamp.intensity=.4;nl.distance=3;
 for(const q of[...FL_,...FM,duck,PT,PI_,TL,PF,GP,OL,SC,BR,SOIS,EN,CAS,G7,CA,LAN,...ZR,...RF_.a,...RF_.b,...RF_.c])q.visible=false;FOG.intensity=0;scf.visible=false;beard(0,t);
 const fr_=is('abre','rasga','entorta','passa');RB_.a[0].parent.children;[...RB_.a,...RB_.b,...RB_.c].forEach(q=>q.visible=!fr_);
 Z.visible=!!s.p;N.visible=!!s.N&&!cover;if(N.visible){N.position.set(...s.N.slice(0,3));N.scale.setScalar(s.N[3])}
 const fl=.06*Math.sin(t*1.7);let voa=0;Z.scale.setScalar(1);Z.position.set(0,0,0);Z.rotation.set(0,0,0);let x=E_[s.x||'flat'],p=P[s.p||'idle'];
 /* buraco negro */
 BH.visible=bhG.visible=false;bhM.uniforms.t.value=t*1.4;bhM.uniforms.dq.value=1;HP=null;if(s.B){const b=[...s.B];if(k=='cresce'){const n=5,g=Math.floor(u*n),q=u*n-g;b[3]=.3+.028*g+.05*Math.sin(Math.PI*cl((q-.72)/.28))+.028*ss(.72,1,q)}if(k=='enorme')b[3]=.12+1.15*ss(.12,.95,u)**1.5;if(k=='bicho')b[3]*=1+.03*Math.sin(t*7);HP=b;hole(...b)}
 const HB_=HP?V(HP[0],HP[1],HP[2]+.5):null;
 if(is('abre','rasga','entorta')||k=='passa'){const bk=k=='abre'?.0+.12*u:k=='rasga'?mix(.12,.35,u):k=='entorta'?mix(.35,1,ss(0,.8,u)):1;const h=setR(RF_,.86,k=='passa'?-.75:.72,bk+.02*Math.sin(t*23),.055);[...RF_.a,...RF_.b,...RF_.c].forEach(q=>q.visible=true);
  if(k!='passa'){voa=1;const an=k=='abre'?-.34:k=='rasga'?mix(-.34,-.5,u):mix(-.5,-.85,u);Z.rotation.set(0,.12,an+.03*Math.sin(t*9));Z.position.set(-.38+(k=='entorta'?-.12:0),.16+.03*Math.sin(t*7)+(k=='entorta'?.28*u:0),0);Z.updateMatrixWorld(true);const lh=Z.worldToLocal(h.clone().add(V(0,.04,.0)));const el_=V(-.62,.98,.3).lerp(lh,.35);
   p=[[el_.x-.1,el_.y,el_.z],[lh.x,lh.y,lh.z],[.7,1.12,.15],[.86,1.45,.4],0,0];
   if(k!='entorta'){const hw=Z.localToWorld(V(.86,1.45,.4));SC.visible=true;const tear=k=='abre'?mix(.75,1,u):mix(1,1.45,ss(0,.5,u));SC.position.copy(hw).add(V(.03,-.5,.12));SC.rotation.set(.1,-.35,-.25+.08*Math.sin(t*11));SC.scale.set(.92*(k=='rasga'?1-.22*u:1),.95,.9*(k=='rasga'?1-.3*u:1));RG.scale.setScalar(tear);rgF.forEach((q,j)=>q.rotation.x=.5+.5*Math.sin(t*19+j));const m=SC.localToWorld(V(.42,.08,.38));fluxo(k=='abre'?26:42,m,HB_,t+3,k=='abre'?.42:.5,.15,.9)}
   else{fluxo(18,V(.75,1.9,.5),HB_,t+3,.5,.15,.9,(.5*(st[i]+3))+1.1);SC.visible=true;const q=ss(0,.75,u);SC.position.set(mix(.75,1.4,q),mix(1.45,3.2,q),mix(.4,-7,q));SC.rotation.set(t*3,t*2,t*4);SC.scale.setScalar(.8*(1-ss(.8,1,q)*.999))}}
  else{Z.position.set(-.1,-.34*ss(0,.12,u)*(1-ss(.8,1,u)),0);const v=u;GP.visible=true;GP.position.set(mix(-5.2,HB_.x,ss(0,.92,v)),mix(3.0,HB_.y,v),mix(.6,HB_.z,ss(.1,.95,v)));GP.scale.setScalar(1.75*(1-ss(.78,.96,v)*.9995));GP.rotation.set(.1,mix(-.9,.35,u),.15);x=u<.75?E_.shock:E_.worry}}
 if(is('escolha','zesc')){if(k=='escolha'){PF.visible=a<1.55;if(a>1.3){const z=pop(a-1.35)||.001;brig(.64,1.5,.75,.23*z,0,t*.6);x=a<1.7?E_.happy:E_.flat}}else{const q=ss(.35,.9,a);brig(mix(.64,.1,q),mix(1.5,1.56,q),mix(.75,.95,q),.23*(1-ss(.75,1,q)*.999),0,0);p=[p[0],p[1],mix3(p[2],[.55,.95,.35],q),mix3(p[3],[.14,1.42,.7],q),0,0];x=q>.8?E_.smug:E_.happy}}
 if(k=='ndiv'){const g=.45*ss(.15,.5,a);brig(.46,1.66+.03*Math.sin(t*3),.4,.23,g+.001,-.3)}
 Ba.visible=k=='peso';if(k=='peso'){const w=.06*Math.sin(t*2.2)*Math.exp(-a*.5);BE.rotation.z=w;PRT.forEach((g,j)=>{const d=j?1:-1;g.position.set(d*.75*Math.cos(w),1.6+d*.75*Math.sin(w)-.62,0)});SOIS.visible=true;let n=0;for(let l=0;l<9;l++){const r=.40*(1-l/9.5);const c_=Math.max(1,Math.round(24*(1-l/9)**1.3));for(let j=0;j<c_&&n<120;j++,n++){const an=j*2.4+l,rr=r*Math.sqrt((j+.5)/c_),z=.072*ss(0,.25,a-.02*n+.3);sety(SOIS,n,PRT[1].position.x+Math.cos(an)*rr,PRT[1].position.y+.12+l*.095+Math.max(0,.6*(1-ss(0,.25,a-.02*n+.3))),Math.sin(an)*rr,z+1e-4,z+1e-4,z+1e-4);SOIS.setColorAt(n,cc(0xfff0a0,0xffa020,h2(n,2)))}}SOIS.count=n;SOIS.instanceMatrix.needsUpdate=true;SOIS.instanceColor.needsUpdate=true;FOG.color.set(0xffc040);FOG.position.set(.75,1.8,1);FOG.intensity=4}
 if(k=='cabem'){Z.position.y=.0;p=p.map((q,j)=>j==1||j==3?[q[0],q[1]+.05*Math.sin(t*9),q[2]]:q)}
 if(k=='fila'){PI_.visible=true;PI_.count=11;const R0=1.045;for(let j=0;j<11;j++){const z=.105*pop(a-.15-j*.13)+1e-4,X=mix(-R0,R0,j/10);if(j==7){duck.visible=true;duck.position.set(X,1.87,-2.55);duck.scale.setScalar(z*4.6);duck.rotation.set(0,-.3,0)}const q=j==7?1e-4:z;sety(PI_,j,X,1.97+.015*Math.sin(t*4+j),-2.6,q,q,q,0,.35*Math.sin(t+j),.1*Math.sin(t*2+j))}PI_.instanceMatrix.needsUpdate=true}
 if(k=='encher'){EN.visible=CAS.visible=true;CAS.position.set(0,1.88,0);const n=NB_.length;for(let j=0;j<n;j++){const q=NB_[j],d=cl((a-.1-j/n*1.9)/.22),z=.103*(d>0?1:0)+1e-4;sety(EN,j,q[0],1.88+q[1]+(1-d)*(1-d)*1.3,q[2],z,z,z,h2(j,1)-.5,(h2(j,2)-.5)*1.4,h2(j,3)-.5)}EN.instanceMatrix.needsUpdate=true}
 if(k=='inventou'){CA.visible=true}
 if(k=='zeros'){for(let j=0;j<24;j++){const X=-.88+(j%6)*.352,Y=2.72-(j/6|0)*.42,z=j?pop(a-1.0-j*.055):pop(a-.55);const q=j?ZR[j-1]:G7;q.visible=z>0;q.position.set(X,Y+.02*Math.sin(t*4+j),0);q.scale.set(z*(j?.92:1.05),z*(j?1.25:1.05),z);q.rotation.y=.25*Math.sin(t*2+j*.5)}}
 if(k=='segundo'){const T0=.95,n=Math.floor(a/T0),q=a/T0-n,w=ss(.1,.42,q)*(1-ss(.75,1,q));p=p.map((v,j)=>Array.isArray(v)?v.map((z,m)=>mix(z,P.jogaB[j][m],w)):v);PF.visible=q<.34;if(!PF.visible){const v=ss(.3,1,q),A=V(.95,1.6,.6);GP.visible=true;GP.position.set(mix(A.x,HB_.x,v),mix(A.y,HB_.y,v)+.9*Math.sin(Math.PI*v),mix(A.z,HB_.z,v));GP.scale.setScalar(.2*(1-ss(.82,.98,v)*.9995));GP.rotation.set(0,-t*4,0)}Z.rotation.z=-.06*w}
 if(k=='anos'){beard(mix(.15,1.15,ss(0,.7,u)),t,1);LAN.visible=true}
 if(k=='macarrao'){PF.visible=true;const q=.5+.5*Math.sin(a*5-1.2);p=[p[0],[-.5-.28*q,1.06,.64],p[2],[.5+.28*q,1.06,.64],0,0]}
 if(k=='inteiro'){const v=ss(.05,.95,u);GP.visible=true;GP.position.set(mix(.35,.05,v),mix(2.35,1.25,v),mix(0,-10,v));GP.scale.setScalar(mix(.62,.5,v)*(1-ss(.9,1,v)*.9995));GP.rotation.set(.1,.3*Math.sin(t),.1);GP.material.color.setRGB(1,1-.75*ss(.6,.95,v),1-.85*ss(.6,.95,v))}else GP.material.color.set(0xffffff);
 if(k=='enche'){SC.visible=true;const y=2.62;SC.position.set(.1,y,.45);SC.rotation.set(.2,0,-2.0+.08*Math.sin(t*9));SC.scale.setScalar(.8);RG.scale.setScalar(.6);fluxo(30,V(.62,2.35,.5),HB_,t+3,.55,.14,.7)}
 if(k=='cresce'){const n=5,g=Math.floor(u*n),q=u*n-g,v=ss(0,.8,q);GP.visible=true;GP.position.set(mix(g%2?1.9:-1.9,HP[0],v),mix(3.4,HP[1]-.32*HP[3]*2.4,v),mix(-1,HP[2]+.7,v));GP.scale.setScalar(.2*(1-ss(.78,.98,v)*.9995));GP.rotation.set(0,t*2,0);olhos(q>.25&&q<.8?1.1:.25,g%2?1-v:v-1,.7*(1-v),t)}
 if(k=='enorme'){voa=1;const v=ss(.1,1,u);Z.scale.setScalar(mix(.62,.34,v));Z.position.set(.25*Math.sin(t*2),mix(.75,.95,v),mix(.5,1.2,v));Z.rotation.set(0,.3*Math.sin(t*3),.35*Math.sin(t*4));olhos(.5+.6*v,Math.sin(t*2)*.4,-1,t)}
 if(k=='bicho'){olhos(.55+.35*Math.sin(t*8),0,-1,t)}
 if(k=='fim'){setR(RF_,.7,-1.45,.0,.04);PF.visible=true;olhos(.45+.3*Math.sin(t*6),1,-.9,t);if(a>1.75)x=a<2.7?E_.smug:E_.happy}
 const en=ss(0,.16,a);p=p.map((q,j)=>Array.isArray(q)&&!voa&&i?q.map((v,m)=>mix(P.idle[j][m],v,.35+.65*en)):q);
 arms(p,t,is('abre','rasga','entorta'));
 if(Z.visible){const b_=Math.sin(t*2.4)*.012;body.scale.set(1-b_*.5,1+b_,1);HD.position.y=1.72+b_*1.5+(talkZ?env*.03:0);
  const lk={abre:[.8+.1*Math.sin(t*6),-.05],rasga:[a<1.2?.8:.55,.2],entorta:[-.75,-.6],passa:[mix(-.9,.9,u),.9],escolha:a<1.45?[.6,-.3]:[.5*Math.sin(t*2.4),-.05],zesc:[.55*Math.sin(t*6),0],cabem:[.1,.9],inventou:a<1.3?[.5,-.7]:[-.1,.05],segundo:[.8,.4],anos:[0,-.1],macarrao:[0,-.6],enche:[.7,.35],enorme:[0,1],bicho:[a<.7?0:.1,a<.7?.1:1],fim:a<1.7?[-.75,.5]:[.0,0]}[k]||[0,0];
  HD.rotation.set(-lk[1]*.2+(talkZ?Math.sin(t*6)*.025:0),lk[0]*.42+cam.position.x*.1+Math.sin(t*1.1)*.03,Math.sin(t*1.7)*.03);
  LG.forEach(l=>{const w=Math.sin(t*(voa?9:1.6)+(l.s>0?0:2))*(voa?.12:0);l.b.position.set(l.s*(voa?.2:.23),voa?.08+w*.6:.13,voa?w:.05);l.b.rotation.x=voa?.5:0;link(l.a,V(l.s*.18,.55,0),V(l.b.position.x,l.b.position.y+.07,l.b.position.z-.05),.145)});
  const bl=(t*.37+.13)%1<.045||(t*.61+.4)%1<.03?.1:1;eyes.forEach(([g,q])=>{g.scale.y=x.e*(i==0&&a<.3?1:bl);g.scale.x=mix(1,x.e,.5);q.position.set(lk[0]*.045,cl(lk[1],-1,1)*.045,0)});brows.forEach((q,j)=>{const m=j?1:-1;q.position.y=.215+x.b+(talkZ?env*.012:0);q.rotation.z=Math.PI/2+m*x.r});
  mouth(x.w*(talkZ?1-env*.18:1),x.s,talkZ?.012+env*.12:x==E_.shock?.07:x==E_.happy?.05:0);cheek.forEach(q=>q.visible=k=='zesc'&&a>.85)}
 Z.updateMatrixWorld(true);const hd=j=>Z.localToWorld(AR[j].h.position.clone());
 if(PF.visible){const h=hd(1);let sx=1;if(k=='macarrao'){const g=hd(0);PF.position.copy(g).add(h).multiplyScalar(.5).add(V(0,.05,.1));sx=g.distanceTo(h)/.72;PF.scale.set(.31*sx,.31/Math.sqrt(sx),.31/Math.sqrt(sx))}else{PF.position.copy(h).add(V(.03,.27,.08));PF.scale.setScalar(k=='segundo'?.2:.23)}PF.rotation.set(0,.25*Math.sin(t*3)-.1,.08*Math.sin(t*5));pfE.forEach(g=>g.scale.y=(t*.5)%1<.06?.1:1);pfM.scale.y=.05+.03*Math.sin(t*9)}
 if(CA.visible){CA.position.copy(hd(1)).add(V(-.0,.36,.12));CA.rotation.set(-.1,-.15,.08)}
 if(LAN.visible){LAN.position.copy(hd(1)).add(V(0,.2,.12));LAN.rotation.set(.35,.3,.1)}
 if(N.visible){nl.intensity=.4;N.position.y+=Math.sin(t*2.3)*.045;N.lookAt(mix(N.position.x,cam.position.x,.8),cam.position.y,cam.position.z);N.rotation.z+=Math.sin(t*1.9)*.07;nb.forEach((q,j)=>{const v=talkN?.02+env*.075*(.5+.5*Math.sin(t*31+j*1.7)):.012;q.scale.set(.02,v,.012)});const q=(t*.43)%1<.04?.15:1;ne.forEach(m=>m.scale.y=.045*q)}else nl.intensity=0;nl.position.set(0,0,.5);
 R.render(S,cam);o.drawImage(R.domElement,0,0,W,H);
 const vg=o.createRadialGradient(W/2,H*.45,H*.3,W/2,H*.5,H*.72);vg.addColorStop(0,'rgba(5,3,25,0)');vg.addColorStop(1,'rgba(5,3,25,.25)');o.fillStyle=vg;o.fillRect(0,0,W,H);
 if(cover){txt(cover[0],W/2,290,`900 ${cover[2]||140}px Poppins`,'#fff',30);txt(cover[1],W/2,460,`900 ${cover[3]||150}px Poppins`,'#ffd23d',32);return}
 if(t<3.4)qbox(t,t<.3?mix(.92,1,ss(0,.3,t)):1-ss(3.2,3.4,t)*.999);
 const sub=(s,y=400)=>txt(s,W/2,y,'800 50px Poppins','#fff',14);
 if(k=='rasga')roda(236,pop(t-3.7),t);if(k=='entorta')roda(236,1,t);
 if(k=='passa')pill('PLUTÃO DE VERDADE',270,pop(a-.9),'#7a3cf0',68);
 if(k=='escolha'){if(a<1.35)pill('SOBROU 1!',270,pop(a-.1),'#ff3d5a',78);else opc('DIVIDE','ESCONDE',pop(a-1.5),-1,A_,B_)}
 if(k=='zesc')opc('DIVIDE','ESCONDE',1,1,A_,B_);if(k=='ndiv')opc('DIVIDE','ESCONDE',1,0,A_,B_);
 if(k=='peso'){big('36 BILHÕES',300,pop(a-1.9),'#ffd23d',138);if(a>1.95)sub('DE SÓIS',385)}
 if(k=='fila'){big('90 MILHÕES',300,pop(a-1.6),'#ffd23d',138);if(a>1.65)sub('LADO A LADO',385)}
 if(k=='encher'){big('700 SEXTILHÕES',290,pop(a-1.5),'#ffd23d',112);if(a>1.55)sub('SEM CONTAR OS VÃOS',375)}
 if(k=='segundo'){const n=Math.min(2,Math.floor(a/.95)+1);big(`${n}`,330,pop(a-(n-1)*.95),'#ffd23d',210)}
 if(k=='anos'){big('+20 QUATRILHÕES',290,pop(a-1.6),'#ffd23d',104);if(a>1.65)sub('DE ANOS',375)}
 if(k=='inteiro')pill('ENTRA INTEIRO!',270,pop(a-2.4),'#e0501a',76);
 if(k=='cresce'){if(a<1.1)big('NUNCA!',310,pop(a-.05),'#ff5a6a',170);else pill('ELE CRESCE!',270,pop(a-1.1),'#e0501a',80)}
 if(k=='enorme'){big('130 MIL VEZES',290,pop(a-1.4),'#ffd23d',122);if(a>1.45)sub('MAIOR (CONTA NOSSA)',375)}
 if(k=='fim'){const m=1.72;if(a>.15&&a<m)pill('SEGUE O ZÉ',270,pop(a-.15)*(1+.03*Math.sin(t*7)),'#ff3d5a',78);if(a>=m)opc('DIVIDE','ESCONDE',pop(a-m),a<m+.35?-1:1,A_,B_)}
 captions(i,t)};
const mix3=(a,b,k)=>a.map((v,j)=>mix(v,b[j],k));
window.shots=st;draw(0);window.ready=true;
