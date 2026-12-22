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
function qbox(a,k){o.save();o.translate(W/2,262);o.scale(k,k);o.shadowColor='rgba(5,3,25,.45)';o.shadowBlur=30;o.shadowOffsetY=10;o.fillStyle='#fff';o.beginPath();o.roundRect(-450,-118,900,300,48);o.fill();o.shadowColor='transparent';o.fillStyle='#ff3d5a';o.beginPath();o.roundRect(-255,-165,510,88,44);o.fill();o.textAlign='center';o.fillStyle='#fff';o.font='800 46px Poppins';o.fillText('PERGUNTA DO DIA',0,-104);o.fillStyle='#1c1440';o.font='900 68px Poppins';o.fillText('E se todos os humanos',0,28);o.fillText('sumissem hoje?',0,122);o.restore()}
/* V5: mundo sem humanos */
Object.assign(P,{pan:[[-.66,.95,.12],[-.62,.92,.56],[.66,.92,.2],[.56,.98,.62],0,0],ring:[[-.72,1.0,.2],[-.66,.86,.5],[.72,1.0,.2],[.66,.86,.5],0,0],down:[[-.6,.84,.1],[-.72,.62,.3],[.62,.84,.22],[.5,.56,.6],0,1],run:[[-.62,.86,-.15],[-.5,1.12,.35],[.62,.86,-.15],[.5,1.12,.35],0,0]});
const canv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;return t};
const inst=(g,m,l,p)=>{const q=new T.InstancedMesh(g,m,l.length),d=new T.Object3D();l.forEach((e,i)=>{d.position.set(e[0],e[1],e[2]);d.scale.set(e[3],e[4]??e[3],e[5]??e[3]);d.rotation.set(e[6]||0,e[7]||0,e[8]||0);d.updateMatrix();q.setMatrixAt(i,d.matrix);if(e[9]!==undefined)q.setColorAt(i,new T.Color(e[9]))});q.castShadow=q.receiveShadow=true;q.frustumCulled=false;p.add(q);return q};
/* cidade */
const Ci=mk('city');
const fac=[0,1,2].map(v=>{const wn=[];for(let y=0;y<4;y++)for(let x=0;x<4;x++)wn.push([x,y,h2(x+v*7,y+3)]);const R_=v==1?[10,22,44,24]:v==2?[14,10,36,46]:[14,14,36,38];return[canv(256,256,(g)=>{g.fillStyle='#fff';g.fillRect(0,0,256,256);g.fillStyle='rgba(60,50,80,.22)';g.fillRect(0,58,256,6);g.fillRect(0,122,256,6);g.fillRect(0,186,256,6);g.fillRect(0,250,256,6);wn.forEach(([x,y,r])=>{g.fillStyle=r>.5?'#3d5e86':'#2f4a70';g.fillRect(x*64+R_[0],y*64+R_[1],R_[2],R_[3]);g.fillStyle='rgba(255,255,255,.25)';g.fillRect(x*64+R_[0],y*64+R_[1],R_[2]*.35,R_[3])})}),canv(256,256,(g)=>{g.fillStyle='#000';g.fillRect(0,0,256,256);wn.forEach(([x,y,r])=>{if(r<.3)return;g.fillStyle=r>.8?'#9fd0ff':'#ffc870';g.fillRect(x*64+R_[0],y*64+R_[1],R_[2],R_[3])})})]});
const BM=[],BI=[];const wall=[0xf2b48a,0x9fb8d8,0xe08a7a,0xf0dca8,0x8fb8a8,0xc9a6cf,0xd8c4b0,0x7f9fc8];
for(const sd_ of[-1,1])for(let i=0;i<9;i++){const w=3.6,d=3.3+h2(i,sd_+9),hh=i==0?5+sd_:5+h2(i,sd_*3+20)*8,z=1.2-i*4.0,x=sd_*(3.75+w/2);const v=(i*2+(sd_>0?1:0))%3,g=new T.BoxGeometry(w,hh,d),u=g.attributes.uv;for(let q=0;q<u.count;q++)u.setXY(q,u.getX(q)*(w/3.4),u.getY(q)*Math.round(hh/3.0));const m=new T.MeshStandardMaterial({color:wall[(i*3+(sd_>0?4:0))%8],map:fac[v][0],emissive:0xffffff,emissiveMap:fac[v][1],emissiveIntensity:0,roughness:.85});m.userData={c:m.color.clone(),r:h2(i,sd_+40)};BM.push(m);const b=new T.Mesh(g,m);b.position.set(x,hh/2,z);b.castShadow=b.receiveShadow=true;Ci.add(b);const top=rb(M(0x5a5470,.8),w+.2,.22,d+.2,.05,x,hh+.08,z,Ci);BI.push({x,z,w,hh,d,s:sd_,b,top});
 const aw=rb(M([0xff3d5a,0x18c49a,0x3d7bff,0xffb516][(i+(sd_>0?2:0))%4],.6),.7,.12,d*.7,.04,x-sd_*(w/2+.3),1.75,z,Ci);aw.rotation.z=sd_*.28;const dr=rb(M(0x3a2c3c,.5),.08,1.35,.8,.03,x-sd_*(w/2+.01),.7,z,Ci)}
const road=new T.Mesh(new T.PlaneGeometry(5.2,60),M(0x4a4c5e,.95));road.rotation.x=-Math.PI/2;road.position.set(0,0,-20);road.receiveShadow=true;Ci.add(road);
const side=[-1,1].map(s=>rb(M(0xb9b4bd,.9),1.4,.14,60,.03,s*3.1,.05,-20,Ci));
const dash=[...Array(14)].map((_,i)=>{const q=new T.Mesh(new T.PlaneGeometry(.16,1.3),M(0xffe08a,.8));q.rotation.x=-Math.PI/2;q.position.set(0,.012,-2-i*3);q.receiveShadow=true;Ci.add(q);return q});
for(let i=0;i<7;i++){const q=new T.Mesh(new T.PlaneGeometry(.42,1.6),M(0xf2f2f6,.8));q.rotation.x=-Math.PI/2;q.position.set(-2.1+i*.7,.014,.1);q.receiveShadow=true;Ci.add(q)}
const lmM=new T.MeshBasicMaterial({color:0xfff0c0}),lampG=[];for(const s of[-1,1])for(let i=0;i<5;i++){const z=-2.2-i*6,m=M(0x3a3f5c,.5);link(cy(m,Ci),V(s*2.65,0,z),V(s*2.65,3.5,z),.045);link(cy(m,Ci),V(s*2.65,3.5,z),V(s*2.05,3.65,z),.035);el(lmM,s*2.0,3.6,z,.15,.09,.12,Ci);lampG.push(glow(0xffc870,2.4,Ci,s*2.0,3.6,z,.8))}
function car(p,c){const g=new T.Group();p.add(g);const m=M(c,.3,{metalness:.2}),k=M(0x20253a,.15);rb(m,1.15,.42,2.3,.14,0,.45,0,g);rb(k,1.0,.4,1.2,.13,0,.8,-.12,g);rb(m,.98,.08,1.0,.04,0,1.0,-.14,g);for(const x of[-.55,.55])for(const z of[-.72,.72]){const w=cy(M(0x17171f,.8),g);w.scale.set(.24,.18,.24);w.rotation.z=Math.PI/2;w.position.set(x,.24,z);el(M(0xd8dae6,.3),x*1.17,.24,z,.03,.12,.12,g)}const hl=[-.38,.38].map(x=>el(new T.MeshBasicMaterial({color:0xfff6d0}),x,.5,1.15,.11,.08,.04,g));const gl=[-.38,.38].map(x=>glow(0xfff0b0,.9,g,x,.5,1.22,.8));g.userData={gl,m};return g}
const cars=[car(Ci,0xff4a5e),car(Ci,0x3d8bff),car(Ci,0xffc52a),car(Ci,0x9b7bff)];
const hyd=new T.Group();Ci.add(hyd);{const m=M(0xffcf2e,.4);const b=cy(m,hyd);b.scale.set(.13,.55,.13);b.position.y=.3;el(m,0,.6,0,.15,.12,.15,hyd);el(m,-.15,.38,0,.07,.06,.06,hyd);el(m,.15,.38,0,.07,.06,.06,hyd);hyd.position.set(1.75,.0,-2.0)}
const drops=[...Array(70)].map(()=>{const q=el(M(0xbfe8ff,.05,{transparent:true,opacity:.85}),0,0,0,.05,.05,.05,Ci);q.castShadow=false;return q});
const papers=[...Array(9)].map((_,i)=>{const q=new T.Mesh(new T.PlaneGeometry(.26,.34),M(0xfdfbf2,.9,{side:2}));Ci.add(q);return q});
/* neve */
const Sn=new T.Group();Ci.add(Sn);{const m=M(0xf4f9ff,.9);const g=gnd(Sn,0xf0f7ff,.25,0,31);g.position.y=.12;BI.forEach(b=>rb(m,b.w+.3,.4,b.d+.3,.15,b.x,b.hh+.35,b.z,Sn));for(let i=0;i<14;i++)el(m,(i%2?1:-1)*(2.3+h2(i,3)),.1,-i*1.4,.7+h2(i,4)*.4,.3+h2(i,5)*.3,.7,Sn)}
const flk=(()=>{const n=360,g=new T.BufferGeometry(),b=[];for(let i=0;i<n;i++)b.push(rnd()*8-4,rnd()*6,rnd()*9-5);g.setAttribute('position',new T.BufferAttribute(new Float32Array(b),3));const q=new T.Points(g,new T.PointsMaterial({color:0xffffff,size:.075,map:glowT,transparent:true,opacity:.95,depthWrite:false}));q.frustumCulled=false;Sn.add(q);return{q,b,n}})();
/* barata */
const Bar=new T.Group();S.add(Bar);const Br=new T.Group();Bar.add(Br);const brL=[];{const b=M(0x8a4320,.3),d=M(0x5f2a14,.4);el(b,0,.62,0,.34,.52,.24,Br);el(M(0xb5683a,.4),0,.55,.13,.24,.4,.15,Br);for(let i=0;i<3;i++){const q=new T.Mesh(new T.TorusGeometry(.2,.012,6,24,Math.PI),d);q.position.set(0,.4+i*.14,.2);q.rotation.z=Math.PI;Br.add(q)}el(b,0,1.17,.03,.27,.24,.22,Br);for(const s of[-1,1]){el(ew,s*.11,1.22,.2,.1,.12,.06,Br);el(pu,s*.1,1.2,.255,.045,.05,.02,Br);const c=new T.CatmullRomCurve3([V(s*.1,1.38,0),V(s*.2,1.68,.05),V(s*.42,1.8,.12)]);Br.add(new T.Mesh(new T.TubeGeometry(c,16,.016,6),d));for(let k=0;k<3;k++){const l=cy(d,Br);brL.push([l,s,k])}}const mq=new T.Mesh(new T.TorusGeometry(.06,.014,6,16,Math.PI),d);mq.position.set(0,1.02,.245);Br.add(mq)}
const iceM=M(0x6cc4ff,.08,{transparent:true,opacity:.5,emissive:0x1470e0,emissiveIntensity:.4});const BIc=rb(iceM,1.15,2.0,.8,.1,0,1.0,0,Bar);BIc.receiveShadow=false;BIc.castShadow=false;
/* mato */
const Vg=new T.Group();Ci.add(Vg);const Fo=new T.Group();Ci.add(Fo);const leafG=new T.IcosahedronGeometry(1,1);const grn=[0x3f9a3c,0x5db84a,0x2f7d3a,0x7bc94f,0x4aa65a];const lfM=M(0xffffff,.85,{flatShading:true});
{const mkv=(den,yk,seed)=>{const l=[];BI.forEach((b,i)=>{const n=Math.round(den*(i%9<5?1:.55));for(let j=0;j<n;j++){const z=b.z+(h2(j,i+seed)-.5)*b.d*1.05,col=Math.floor(h2(Math.round(z*1.6),i)*5),y=Math.pow(h2(j,i+seed+50),1.5)*b.hh*yk*(.45+.55*h2(col,i+3)),s=.16+.24*h2(j,i+90);l.push([b.x-b.s*(b.w/2+.04),y,z,s*.7,s,s,h2(j,1)*6,h2(j,2)*6,0,grn[(j+i)%5]])}
 for(let j=0;j<n*.35;j++){const s=.2+.3*h2(j,i+7);l.push([b.x+(h2(j,i+11)-.5)*b.w,h2(j,i+12)**1.4*b.hh*yk,b.z+b.d/2+.03,s,s,s*.6,j,j*2,0,grn[(j*3+i)%5]])}
 for(let j=0;j<n*.2;j++){const s=.25+.3*h2(j,i+17);l.push([b.x+(h2(j,i+21)-.5)*b.w,b.hh+.2,b.z+(h2(j,i+22)-.5)*b.d,s,s*.9,s,j,j,0,grn[(j+i)%5]])}});return l};
 inst(leafG,lfM,mkv(70,.75,1),Vg);inst(leafG,lfM,mkv(170,1.05,5),Fo);
 const cone=new T.ConeGeometry(.05,1,4),tf=(n,seed,f)=>{const l=[];for(let j=0;j<n;j++){const x=(h2(j,seed)-.5)*7,z=2.2-h2(j,seed+1)*22;if(Math.hypot(x,z)<.75)continue;for(let k=0;k<4;k++){const h=.2+.35*h2(j,k+seed);l.push([x+(k-1.5)*.06,h/2,z+(h2(j,k)-.5)*.1,1,h,1,0,k,(k-1.5)*.22,grn[(j+k)%5]])}}return l};inst(cone,M(0xffffff,.9),tf(230,3),Vg);inst(cone,M(0xffffff,.9),tf(420,8),Fo);
 const tree=(l,t,x,z,s,i)=>{t.push([x,s*1.1,z,s*.13,s*2.2,s*.13]);for(let k=0;k<7;k++){const a=k*2.4+i,r=k?.55*s:0;l.push([x+Math.cos(a)*r,s*(2.2+.35*((k*37)%5)/4+(k?0:.6)),z+Math.sin(a)*r,s*(.75-.03*k),s*.6,s*.7,k,a,0,grn[(i+k)%5]])}};
 const l1=[],t1=[];[[-2.3,-5,.75],[2.2,-7.5,.9],[-1.8,-12,1.1],[1.6,-15,1.2],[-2.5,-.9,.42]].forEach(([x,z,s],i)=>tree(l1,t1,x,z,s,i));inst(leafG,lfM,l1,Vg);inst(CG,M(0x7a4d2c,.9),t1,Vg);
 const l2=[],t2=[];for(let i=0;i<26;i++){const z=-3.6-i*1.05,x=(i%2?1:-1)*(1.7+h2(i,61)*1.5)*(i>12?h2(i,62)*1.1:1);tree(l2,t2,x,z,.9+h2(i,63)*1.0,i)}inst(leafG,lfM,l2,Fo);inst(CG,M(0x7a4d2c,.9),t2,Fo);const g=gnd(Fo,0x4f9a45,.35,0,12);g.position.y=.05;
 const fl=[];for(let j=0;j<70;j++){const x=(h2(j,71)-.5)*5.5,z=1.8-h2(j,72)*9;if(Math.hypot(x,z)<.8)continue;fl.push([x,.2,z,.055,.05,.055,0,0,0,[0xff5a8a,0xffd23d,0xffffff,0xb58aff][j%4]])}inst(leafG,M(0xffffff,.7),fl,Fo)}
const hole=new T.Mesh(new T.CircleGeometry(1,40),M(0x140d14,1));hole.rotation.x=-Math.PI/2;hole.scale.set(1.15,.95,1);hole.position.set(1.25,.02,-2.9);Vg.add(hole);{const l=[];for(let i=0;i<16;i++){const a=i/16*6.283;l.push([1.25+Math.cos(a)*1.2,.06,-2.9+Math.sin(a)*1.0,.24,.12,.2,h2(i,3),a,.3,i%2?0x5a5c6e:0x6d6f80])}inst(new T.DodecahedronGeometry(1,0),M(0xffffff,.95),l,Vg);for(let i=0;i<9;i++){const q=rb(M(0x2a2836,1),.05,.02,.7+h2(i,5)*.6,.008,(h2(i,6)-.5)*3.6,.014,1.4-i*1.5,Vg);q.rotation.y=h2(i,7)*3}}
/* capivaras e pássaros */
const capy=[...Array(4)].map((_,i)=>{const g=new T.Group();Fo.add(g);const m=M(0x9a6236,.85),d=M(0x5e3819,.8);el(m,0,.5,0,.3,.29,.5,g);el(m,0,.72,.5,.19,.19,.26,g);el(d,0,.68,.72,.15,.13,.09,g);for(const s of[-1,1]){el(d,s*.13,.9,.38,.05,.06,.03,g);el(pu,s*.165,.78,.58,.025,.03,.03,g);el(hi,s*.18,.79,.595,.009,.009,.009,g)}const lg=[];for(const s of[-1,1])for(const z of[-.3,.3]){const q=cy(d,g);q.scale.set(.075,.34,.075);q.position.set(s*.16,.17,z);lg.push(q)}g.userData=lg;return g});
const birds=[...Array(7)].map((_,i)=>{const g=new T.Group();Fo.add(g);const m=M([0xff4a4a,0x2f8fff,0xffc52a][i%3],.6);el(m,0,0,0,.07,.07,.17,g);const w=[-1,1].map(s=>{const q=rb(m,.42,.02,.16,.008,s*.24,0,0,g);return q});g.userData=w;return g});
/* metrô */
const Su=mk('sub');const tile=canv(256,256,g=>{g.fillStyle='#e9f3f2';g.fillRect(0,0,256,256);g.strokeStyle='#a9c2c4';g.lineWidth=5;for(let y=0;y<4;y++){g.strokeRect(-10,y*64,276,64);for(let x=0;x<3;x++){g.beginPath();const X=x*128+(y%2)*64;g.moveTo(X,y*64);g.lineTo(X,y*64+64);g.stroke()}}});tile.repeat.set(7,3);
{const w=new T.Mesh(new T.PlaneGeometry(14,6),new T.MeshStandardMaterial({map:tile,roughness:.35}));w.position.set(0,3,-4.6);w.receiveShadow=true;Su.add(w);const c=rb(M(0x59657a,.8),14,.3,12,.05,0,4.9,0,Su);const f=rb(M(0x7d8596,.8),14,.3,12,.05,0,-.15,0,Su);rb(M(0xffc52a,.6),14,.03,.3,.01,0,.01,-1.55,Su);
 const tr=new T.Group();tr.position.set(1.2,0,-3.2);Su.add(tr);const b=M(0xdfe5ee,.25,{metalness:.35}),rd=M(0x18a08a,.4),k=M(0x12182a,.12);rb(b,11,2.7,1.8,.2,0,1.75,0,tr);rb(rd,11.02,.3,1.83,.04,0,1.0,0,tr);for(let i=0;i<6;i++){rb(k,1.0,.85,.06,.06,-4.6+i*1.75,2.05,.9,tr);if(i%2){rb(M(0xb9c4d2,.3,{metalness:.3}),.85,1.95,.05,.03,-4.6+i*1.75+.88,1.6,.91,tr);rb(k,.55,.8,.05,.04,-4.6+i*1.75+.88,2.05,.93,tr)}}
 const sg=canv(1024,200,g=>{g.fillStyle='#14306e';g.fillRect(0,0,1024,200);g.fillStyle='#fff';g.font='900 130px Poppins';g.textAlign='center';g.fillText('METRÔ',512,147)});const q=new T.Mesh(new T.BoxGeometry(2.6,.52,.08),new T.MeshStandardMaterial({map:sg,roughness:.5}));q.position.set(-.75,4.0,-1.6);Su.add(q);for(const x of[-1.7,.2])link(cy(M(0x333a50,.6),Su),V(x,4.25,-1.6),V(x,4.8,-1.6),.02)}
const wtM=M(0x1d8fb4,.06,{transparent:true,opacity:.78,metalness:.1});const wt=(()=>{const g=new T.PlaneGeometry(14,11,70,60);g.rotateX(-Math.PI/2);const q=new T.Mesh(g,wtM);q.position.set(0,0,1.0);q.receiveShadow=true;Su.add(q);return q})();
const fallW=[...Array(3)].map((_,i)=>{const q=new T.Mesh(new T.CylinderGeometry(.16,.3,4.6,14,1,true),M(0xa8e6ff,.05,{transparent:true,opacity:.6,side:2}));q.position.set([-1.9,2.2,-.9][i],2.4,[-2.0,-.7,-2.1][i]);Su.add(q);return q});
const duck=new T.Group();Su.add(duck);{const y=M(0xffd21f,.35,{emissive:0x7a5a00,emissiveIntensity:.35}),r=M(0xff7a1a,.4);el(y,0,.1,0,.2,.13,.14,duck);el(y,.12,.29,0,.1,.1,.095,duck);el(r,.23,.28,0,.055,.025,.05,duck);el(pu,.17,.33,.075,.016,.016,.01,duck);const q=new T.Mesh(new T.ConeGeometry(.07,.16,12),y);q.position.set(-.19,.17,0);q.rotation.z=.9;duck.add(q)}
const Ring=new T.Group();Z.add(Ring);for(let i=0;i<10;i++){const q=new T.Mesh(new T.TorusGeometry(.56,.155,16,12,Math.PI/5),M(i%2?0xffffff:0xff3d5a,.35));q.rotation.set(Math.PI/2,0,i*Math.PI/5);q.castShadow=true;Ring.add(q)}Ring.position.y=.72;
/* usina */
const Nu=mk('nuke');gnd(Nu,0x7f8a4e,.7,0,41);rocks(Nu,0x6d6a58,8,14);const cT=[];for(const[x,z,s]of[[-3.6,-15,1.25],[3.9,-19,1.5]]){const pts=[];for(let i=0;i<=20;i++){const y=i/20,r=1.75-1.0*Math.sin(Math.min(1,y*1.25)*Math.PI/2)*.72+Math.max(0,y-.75)*.7;pts.push(new T.Vector2(r,y*4.6))}const q=new T.Mesh(new T.LatheGeometry(pts,48),M(0xe4dcd4,.85,{side:2}));q.position.set(x,0,z);q.scale.setScalar(s);q.castShadow=true;Nu.add(q);const r=new T.Mesh(new T.TorusGeometry(1.24,.05,8,48),M(0xff3d5a,.6));cT.push([x,4.6*s,z,s])}
const domM=M(0xd3dae6,.5,{emissive:0xff4a08,emissiveIntensity:0});{const b=cy(domM,Nu);b.scale.set(1.5,2.0,1.5);b.position.set(.3,1.0,-11.5);const g=new T.Mesh(new T.SphereGeometry(1.5,40,20,0,6.283,0,1.571),domM);g.position.set(.3,2.0,-11.5);Nu.add(g);rb(M(0xb9c0d0,.7),3.6,1.2,1.6,.08,-1.9,.6,-10.6,Nu);rb(M(0x59607a,.7),1.8,.9,1.4,.08,2.6,.45,-10.2,Nu)}
const domG=glow(0xff5a10,8,Nu,.3,2.2,-9.8,0),bea=[[-1.9,1.35,-9.8],[2.6,1.05,-9.4],[.3,3.6,-11]].map(p=>[el(new T.MeshBasicMaterial({color:0xff2030}),...p,.1,.1,.1,Nu),glow(0xff2030,1.6,Nu,...p,.9)]);
const SM=[...Array(40)].map(()=>{const q=new T.Sprite(new T.SpriteMaterial({map:glowT,transparent:true,depthWrite:false}));S.add(q);return q});
/* ponte */
const Po=mk('ponte');const segs=[],rust=M(0xb0523a,.7),asp=M(0x565869,.95),con=M(0xa9a7b0,.9);const cabY=z=>{const a=[-9,-29];let k=z>a[0]?(z-a[0])/14:z>a[1]?Math.abs((z-(a[0]+a[1])/2)/10):(a[1]-z)/10;return z>a[0]?mix(6.4,1.2,cl(k)):z>a[1]?1.5+4.9*k*k:mix(6.4,1.4,cl(k))};
for(let i=0;i<17;i++){const g=new T.Group(),z=1.9-i*2.3;g.position.z=z;Po.add(g);rb(asp,4.6,.18,2.26,.03,0,-.1,0,g);rb(con,4.9,.3,2.2,.04,0,-.32,0,g);rb(M(0xffe08a,.8),.13,.01,1.2,.004,0,0,0,g);for(const s of[-1,1]){rb(rust,.08,.06,2.28,.02,s*2.3,.62,0,g);for(const q of[-.8,0,.8])rb(rust,.06,.62,.06,.015,s*2.3,.3,q,g);if(Math.abs(z+9)>1&&Math.abs(z+29)>1){link(cy(M(0xcfd3e0,.5),g),V(s*2.38,0,0),V(s*2.38,cabY(z),0),.022)}}for(let k=0;k<5;k++)el(M(grn[(i+k)%5],.9),(k%2?1:-1)*(1.5+h2(i,k)*.8),.02,(h2(i,k+5)-.5)*2,.12+.12*h2(i,k+9),.09,.14,g);g.userData={z,r:h2(i,55)-.5};segs.push(g)}
for(const z of[-9,-29]){for(const s of[-1,1])rb(rust,.42,16,.5,.06,s*2.62,-1.3,z,Po);for(const y of[3.4,6.1])rb(rust,5.6,.38,.42,.06,0,y,z,Po)}for(const s of[-1,1]){const p=[];for(let i=0;i<=70;i++){const z=5-i*.62;p.push(V(s*2.5,cabY(z),z))}Po.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(p),140,.065,8),rust))}
{const w=new T.Mesh(new T.PlaneGeometry(160,160),M(0x2f86a8,.12));w.rotation.x=-Math.PI/2;w.position.y=-9;Po.add(w);const l=[];for(let i=0;i<70;i++){const a=h2(i,33),z=-34-a*16,x=(h2(i,34)-.5)*46;l.push([x,-8+h2(i,35)*4-(Math.abs(x)<7?3:0),z,3+3*h2(i,36),2.5+3*h2(i,37),3,0,i,0,grn[i%5]])}inst(leafG,lfM,l,Po)}
/* lua */
const Lu=mk('lua');gnd(Lu,0xa9a7ad,.5,26,3);rocks(Lu,0x7d7b85,8,24);const lh=(x,z)=>{const r=Math.hypot(x,z),fl=ss(1,4,r);return(fb(x*.45+9,z*.45+7,3)-.5)*.5*(.2+fl)+(fb(x*3,z*3,3,3)-.45)*.07};
const ptT=canv(128,224,g=>{g.clearRect(0,0,128,224);g.fillStyle='rgba(45,43,58,.92)';g.beginPath();g.ellipse(64,72,50,66,0,0,7);g.fill();g.beginPath();g.ellipse(64,176,40,42,0,0,7);g.fill();g.fillRect(28,90,72,80);g.fillStyle='rgba(150,148,160,.95)';for(let i=0;i<11;i++){g.fillRect(24+Math.max(0,3-i)*8,20+i*17,80-Math.max(0,3-i)*16,7)}});
{const m=new T.MeshStandardMaterial({map:ptT,transparent:true,roughness:1,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4});for(let i=0;i<13;i++){const z=.55+i*.36,cx=.35+Math.sin(i*.24)*.55,s=i%2?1:-1,a=.25*Math.cos(i*.24),g=new T.PlaneGeometry(.3,.52,6,10);g.rotateX(-Math.PI/2);g.rotateY(a+Math.PI*0);const p=g.attributes.position;const ox=cx+s*.17;for(let q=0;q<p.count;q++){const x=p.getX(q)+ox,y=p.getZ(q)+z;p.setXYZ(q,x,lh(x,y)+.035,y)}g.computeVertexNormals();const q=new T.Mesh(g,m);q.receiveShadow=true;Lu.add(q)}}
const eaT=ptex((x,y,z)=>{const n=fb(x*1.7+4,y*1.7+2,z*1.7+6),c=fb(x*3+9,y*6+1,z*3+2);let k=n>.52?lm([64,140,62],[176,150,92],(n-.52)*7):lm([18,64,150],[36,120,196],n*1.6);if(Math.abs(y)>.86)k=[240,246,255];return lm(k,[255,255,255],(c-.5)*3.2)});
const Ea=pl(eaT,Lu);Ea.position.set(-1.9,6.6,-24);Ea.scale.setScalar(2.6);const EaG=glow(0x5aa8ff,8.4,Lu,-1.9,6.6,-25.5,.55);
/* pizza */
const Pan=new T.Group();Z.add(Pan);{const c=cy(M(0xd9954a,.7),Pan);c.scale.set(.5,.07,.5);const r=new T.Mesh(new T.TorusGeometry(.46,.06,12,48),M(0xc67c34,.7));r.rotation.x=Math.PI/2;r.position.y=.05;r.castShadow=true;Pan.add(r);const q=cy(M(0xffcf4a,.45),Pan);q.scale.set(.43,.05,.43);q.position.y=.045;for(const[x,z]of[[0,0],[.22,.14],[-.24,.1],[.1,-.25],[-.15,-.2],[.02,.29],[.3,-.1]]){const p=cy(M(0xc8302a,.5),Pan);p.scale.set(.085,.03,.085);p.position.set(x,.08,z)}for(let i=0;i<7;i++)el(M(0x3f9a3c,.7),(h2(i,1)-.5)*.6,.085,(h2(i,2)-.5)*.6,.035,.012,.022,Pan)}
/* céu a,b, estrelas, nebulosa, luz, int, pos, hemi c, g, int, env, fog */
const CF={day:[0x2f86e0,0xc8ecff,0,0,0xfff0d0,3.0,-3.4,7,5,0xffffff,0x9a9088,1.0,.3,[0xc4e4f8,16,52]],
eve:[0x1a1250,0xc05a8a,.7,.3,0xffb890,1.3,-3,5,5,0x8a7ad8,0x3a2c50,1.1,.18,[0x6a3f78,14,50]],
night:[0x01020c,0x0a1030,3.0,1.6,0x86a4ff,.95,3,6,5,0x44569a,0x0c1230,.9,.1,[0x0a1030,14,50]],
snow:[0x4f7fb8,0xbfd8ee,0,0,0xf4f8ff,2.0,-3,7,5,0xd4e6ff,0x7f9cc4,.85,.24,[0xb4cfe8,9,36]],
veg:[0x3aa0c8,0xfff0b8,0,0,0xffeec0,3.0,-3.4,7,5,0xf4ffd8,0x6a8a50,1.0,.28,[0xe8f0c0,14,48]],
forest:[0x3f9ae8,0xffe2b0,0,0,0xffe6b0,3.2,3.6,6.5,5,0xf0ffd8,0x5a8a48,1.0,.3,[0xf0e8c0,12,44]],
sub:[0x0a1a24,0x0a1a24,0,0,0xcfeaff,1.7,-1.6,4.4,4.5,0x7fc8e0,0x1c5a74,1.0,.24,[0x0c2a38,8,20]],
nuke:[0xb8683a,0xffd890,0,0,0xffd8a0,2.7,-3.4,6,5,0xffe0b8,0x8a7a4a,.9,.25,[0xf0c088,14,50]],
melt:[0x3a0a14,0xf05a20,.2,0,0xff9a60,2.3,-3.4,6,5,0xff8a60,0x5a2018,.9,.16,[0xc04420,14,46]],
ponte:[0x4a78b8,0xffd9c0,0,0,0xffe8cc,2.8,-3.6,6.5,5,0xffffff,0x6a8aa8,1.0,.28,[0xf0d8cc,16,58]],
lua:[0x010106,0x05060f,2.4,.5,0xfff6e6,3.6,-4.2,4.2,3.2,0x8a9ad0,0x5a5860,.45,.12,null]};
const E_={happy:{b:.012,r:.0,w:.16,s:.055,e:1},smug:{b:-.01,r:.12,w:.14,s:.05,e:.86},shock:{b:.05,r:.1,w:.1,s:-.01,e:1.13},worry:{b:.03,r:-.38,w:.12,s:-.05,e:1.05},flat:{b:-.025,r:0,w:.1,s:-.004,e:.72},angry:{b:-.03,r:.42,w:.13,s:-.02,e:.92}};
const SH=[
{s:'city',g:'day',c:[.1,1.7,6.2,.1,1.65,0],d:[.1,1.75,4.9,.1,1.6,0],p:'panic',x:'shock',nN:1,k:'crash'},
{s:'city',g:'day',c:[-.8,2.4,8.6,0,1.9,0],d:[-.3,2.1,7.2,0,1.9,0],p:'shrug',x:'worry',N:[.82,2.5,.2,1],k:'crash',look:[.5,.3]},
{s:'city',g:'day',c:[.3,1.8,4.9,0,1.5,0],d:[.1,1.8,4.3,0,1.5,0],p:'pan',x:'happy',nN:1,pz:1},
{s:'city',g:'eve',k:'out',c:[.5,1.5,7.4,0,2.1,0],d:[.1,1.5,6.6,0,2.1,0],p:'pan',x:'smug',N:[-.84,2.55,.1,1],pz:1},
{s:'city',g:'night',c:[0,1.8,4.5,0,1.6,0],d:[0,1.8,4.1,0,1.6,0],p:'panic',x:'shock',nN:1,dark:1},
{s:'city',g:'night',c:[.1,2.2,4.4,0,2.0,1],d:[0,2.2,3.9,0,2.0,1],p:'idle',x:'worry',N:[-.05,2.0,1.4,1.05],zp:[.72,0,-1.4],dark:1,look:[-.4,.2]},
{s:'sub',c:[.5,2.5,6.2,0,1.6,0],d:[.2,2.3,5.5,0,1.6,0],p:'hips',x:'worry',N:[.8,2.55,.1,1],k:'agua',look:[0,-.7]},
{s:'sub',c:[-.3,2.5,5.2,0,1.5,0],d:[0,2.5,4.7,0,1.5,0],p:'ring',x:'angry',nN:1,k:'boia'},
{s:'nuke',c:[.4,1.5,7.2,0,2.1,0],d:[.1,1.6,6.5,0,2.1,0],p:'pointL',x:'worry',N:[.84,2.5,.1,1],look:[-.5,.2]},
{s:'nuke',g:'melt',c:[-.2,1.7,6.6,0,2.0,0],d:[-.1,1.7,5.6,0,1.9,0],p:'cheeks',x:'shock',N:[-.86,2.45,.2,1]},
{s:'nuke',g:'melt',k:'run',c:[0,1.5,6.2,0,1.6,0],d:[0,1.5,5.8,0,1.6,0],p:'run',x:'shock',nN:1},
{s:'city',g:'snow',k:'bar',c:[.4,1.7,6.7,0,1.75,0],d:[.1,1.7,5.9,0,1.75,0],p:'hug',x:'flat',scarf:1,cold:.7,N:[.1,2.75,-.2,.9],zp:[-.62,0,0],br:[.72,0,.35],look:[.6,-.1]},
{s:'city',g:'snow',k:'bar',c:[.3,1.6,4.9,.05,1.35,.2],d:[.2,1.6,4.4,.05,1.35,.2],p:'point',x:'happy',scarf:1,cold:.35,nN:1,zp:[-.42,0,0],br:[.78,0,.2],look:[.35,0]},
{s:'city',g:'veg',c:[-.6,2.7,8.4,0,1.9,0],d:[-.2,2.3,7.2,0,1.9,0],p:'shrug',x:'worry',N:[-.84,2.5,.2,1],zp:[-.1,0,0],look:[.4,.1]},
{s:'city',g:'veg',c:[.2,1.7,4.8,0,1.55,0],d:[.1,1.7,4.2,0,1.55,0],p:'cheeks',x:'shock',nN:1,leaf:1},
{s:'ponte',k:'cai',c:[.8,3.0,8.0,0,1.7,0],d:[.3,2.6,7.0,0,1.8,0],p:'idle',x:'flat',N:[.84,2.5,.1,1]},
{s:'ponte',k:'cai2',c:[.2,2.1,5.6,0,1.4,0],d:[0,2.3,5.4,0,1.3,0],p:'panic',x:'shock',nN:1,look:[0,-.5]},
{s:'city',g:'forest',c:[-.9,2.8,9.2,0,2.1,0],d:[-.2,2.2,7.4,0,2.0,0],p:'shrug',x:'happy',N:[.84,2.5,.2,1],look:[-.4,.4]},
{s:'city',g:'forest',c:[.3,1.7,4.9,0,1.55,0],d:[.1,1.7,4.3,0,1.55,0],p:'hug',x:'worry',nN:1},
{s:'lua',c:[.9,3.9,6.9,.3,1.2,.6],d:[.5,3.5,6.2,.3,1.3,.5],p:'point',x:'smug',N:[-.62,2.0,.3,.9],zp:[.42,0,-.4],look:[0,-.4]},
{s:'lua',c:[.4,1.9,5.6,.1,1.45,0],d:[.1,1.9,4.7,.1,1.5,0],p:'down',x:'happy',N:[-.54,2.55,-.1,.85],zp:[.2,0,-.2]},
{s:'lua',c:[0,1.7,5.2,0,1.6,0],d:[.3,3.4,12.5,0,3.0,0],p:'you',x:'happy',N:[.85,2.3,.1,1],zp:[0,0,-.2]}];
const st=L.map((l,i)=>i?l.t-.12:0);st.push(D.frames/D.fps);
const fuel=(v,k)=>{if(k<=0)return;o.save();o.translate(W/2,425);o.scale(k,k);o.fillStyle='#fff';o.strokeStyle='#0a0722';o.lineWidth=12;o.beginPath();o.roundRect(-300,-46,600,92,30);o.stroke();o.fill();o.fillStyle='#dcdcea';o.beginPath();o.roundRect(-284,-30,568,60,18);o.fill();o.fillStyle=v>.5?'#1fb36b':v>.22?'#ff9a1f':'#ff3d2a';if(v>.03){o.beginPath();o.roundRect(-284,-30,568*v,60,18);o.fill()}txt('DIESEL '+Math.round(v*100)+'%',0,17,'900 48px Poppins','#fff',12);o.restore()};
/* FRAME */
window.draw=(f,cover)=>{const t=f/D.fps;let i=0;while(i<SH.length-1&&t>=st[i+1])i++;const s=SH[i],a=t-st[i],du=st[i+1]-st[i],u=cl(a/du),k=s.k,env=(D.env[f]||0)*.6+(D.env[f+1]||0)*.4;const e=i==21?ss(.2,1,u):u*(1.6-.6*u);
 const sc=s.s,g=s.g||sc;for(const n in sets)sets[n].visible=n==sc;const talkZ=L[i].w=='z'&&t>=L[i].t-.03&&t<L[i].t+L[i].d,talkN=L[i].w=='n'&&t>=L[i].t-.03&&t<L[i].t+L[i].d;
 const punch=.16*Math.exp(-a*7);const cp=s.c.map((v,j)=>mix(v,s.d[j],e));const po=V(cp[0],cp[1],cp[2]),lo=V(cp[3],cp[4],cp[5]);po.sub(lo).multiplyScalar(1.24).add(lo);po.lerp(lo,punch);
 const cr=i==0?ss(.5,.56,a)*Math.exp(-Math.max(0,a-.55)*3)*.09:0,sk=cr+(k=='run'?.03:0)+(k=='cai'?.018*ss(.3,.5,u):0)+(k=='cai2'?.03:0)+(i==9?.014:0);po.x+=Math.sin(t*61)*sk+Math.sin(t*.9)*.02;po.y+=Math.cos(t*53)*sk+(k=='run'?Math.abs(Math.sin(t*11))*.05:0);cam.position.copy(po);cam.lookAt(lo);cam.updateMatrixWorld();sky.position.copy(cam.position);
 let c=CF[g].slice();const bl2=(A,B,m)=>A.map((v,j)=>[0,1,4,9,10].includes(j)?cc(v,B[j],m):j==13?(v&&B[13]?[cc(v[0],B[13][0],m),mix(v[1],B[13][1],m),mix(v[2],B[13][2],m)]:v||B[13]):mix(v,B[j],m));
 const off=k=='out'?ss(.62,.98,u):s.dark?1:0;if(k=='out')c=bl2(CF.eve,CF.night,ss(.3,1,u));if(i==9)c=bl2(CF.nuke,CF.melt,ss(.0,.6,u));
 U.a.value.set(c[0]);U.b.value.set(c[1]);U.s.value=c[2];U.n.value=c[3];U.t.value=t;U.be.value=0;key.color.set(c[4]);key.intensity=c[5];key.position.set(c[6],c[7],c[8]);key.target.position.set(0,1,0);hemi.color.set(c[9]);hemi.groundColor.set(c[10]);hemi.intensity=c[11];S.environmentIntensity=c[12];S.fog=c[13]?new T.Fog(c[13][0],c[13][1],c[13][2]):null;rim.color.set(c[1]);rim.intensity=1.5;lamp.intensity=s.dark?.9:k=='out'?.5:0;nl.intensity=0;
 Z.visible=true;Z.position.set(...(s.zp||[0,0,0]));Z.rotation.set(0,0,0);N.visible=!s.nN;N.scale.setScalar(1);
 if(N.visible){N.position.set(s.N[0],s.N[1],s.N[2]);N.scale.setScalar(s.N[3])}
 if(sc=='city'){const veg=g=='veg',fo=g=='forest',sn=g=='snow',old=veg||fo,cityN=!old&&!sn;Sn.visible=sn;Vg.visible=veg;Fo.visible=fo;road.visible=!fo;dash.forEach((q,j)=>q.visible=!fo&&!sn&&!(veg&&j%3));side.forEach(q=>q.visible=!fo);
  BM.forEach((m,j)=>{const lit=(k=='out'||cityN&&g=='day'&&0)?(m.userData.r>off*1.02?1:0)*(off>0&&off<1&&Math.abs(m.userData.r-off)<.12?(Math.sin(t*50)>0?1:.2):1):0;m.emissiveIntensity=lit*1.25;m.color.copy(m.userData.c).lerp(new T.Color(fo?0x5f7a4e:0x9a9a80),fo?.62:veg?.35:0)});
  const lt=k=='out'&&off<.55?1:0;lmM.color.set(lt?0xffe9b0:0x55586a);lampG.forEach(q=>q.visible=!!lt);
  const CP=[[k=='crash'?1.5:1.6,-3.2,.12,0],[-1.6,-5.4,3.2,0],[1.3,-9.5,.05,0],[-1.5,-13,3.1,0]];cars.forEach((q,j)=>{q.visible=!fo&&!(sn&&j<1);q.position.set(CP[j][0],sn?-.04:0,CP[j][1]);q.rotation.set(0,CP[j][2],0);q.userData.gl.forEach(w=>w.visible=k=='out'&&off<.2&&j<3)});
  if(i==0){const w=cl(a/.55);cars[0].position.set(mix(-.9,1.5,w*w),0,mix(-19,-3.25,w));cars[0].rotation.y=mix(.05,.35,w)}else if(k=='crash'||g=='day')cars[0].rotation.set(-.06,.35,0),cars[0].position.set(1.5,.05,-3.25);if(veg){cars[0].position.set(1.25,-.25,-2.9);cars[0].rotation.set(-.75,.5,.15)}
  hyd.visible=!fo&&!veg;hyd.rotation.set(0,0,cityN&&(i>0||a>.55)?-.55:0);const wat=cityN&&g=='day'&&(i>0||a>.55);drops.forEach((q,j)=>{q.visible=wat;if(!wat)return;const v=(h2(j,3)+t*1.15)%1,an=h2(j,1)*6.283,r=.25+h2(j,2)*.8;q.position.set(1.75+Math.cos(an)*r*v,.3+v*5.2-v*v*5.2,-2.0+Math.sin(an)*r*v);q.scale.setScalar(.05+.05*h2(j,6))});
  papers.forEach((q,j)=>{q.visible=cityN&&g=='day';const v=(h2(j,4)+t*.16)%1;q.position.set(-4+v*8,.3+Math.abs(Math.sin(v*9+j))*1.6,-1-h2(j,5)*6);q.rotation.set(t*2+j,t*1.4+j*2,j)});
  if(sn){const p=flk.q.geometry.attributes.position;for(let j=0;j<flk.n;j++){p.array[j*3]=flk.b[j*3]+Math.sin(t*1.2+j)*.25;p.array[j*3+1]=((flk.b[j*3+1]-t*1.1)%6+6)%6}p.needsUpdate=true}
  if(fo){capy.forEach((q,j)=>{const sz=j?.62:1;q.scale.setScalar(sz*.95);const x=-1.0+(t-st[17])*.6-j*.72;q.position.set(x,.1,-.95-(j%2)*.3);if(i==18)q.position.set([-.98,-1.25,1.05,1.35][j],.1,[-.7,-1.7,-.8,-1.8][j]);q.rotation.y=i==18?(q.position.x<0?.6:-.6):Math.PI/2;q.userData.forEach((l,m)=>l.rotation.x=i==18?0:Math.sin(t*7+m*1.6+j)*.35)});birds.forEach((q,j)=>{const v=(h2(j,9)+t*.09)%1;q.position.set(-6+v*12,4.6+h2(j,8)*2.6+Math.sin(t*2+j)*.15,-5-h2(j,7)*7);q.rotation.y=Math.PI/2;q.userData.forEach((w,m)=>w.rotation.z=(m?1:-1)*Math.sin(t*11+j)*.7)})}}
 Bar.visible=!!s.br;if(s.br){Bar.position.set(...s.br);Bar.position.y=.12;Bar.rotation.y=-.18;const fz_=i==11?ss(.45,.62,u):1;BIc.visible=fz_>0;BIc.scale.set(1,Math.max(.01,fz_),1);BIc.position.y=1.0*fz_;const sh=fz_<1?Math.sin(t*55)*.022:0;Br.position.set(sh,0,0);Br.children.forEach(q=>0);brL.forEach(([l,m,j])=>{const y=.42+j*.17,w=fz_<1?Math.sin(t*40+j)*.03:0;link(l,V(m*.26,y,.05),V(m*(.5),y+(j==2?.22:-.12)+w,.16),.022)})}
 let wy=0;if(sc=='sub'){wy=k=='agua'?mix(.02,.92,ss(.12,1,u)):1.15;const p=wt.geometry.attributes.position;for(let j=0;j<p.count;j++){const x=p.getX(j),z=p.getZ(j);p.setY(j,wy+Math.sin(x*1.7+t*2.6)*.035+Math.sin(z*2.3-t*2.1+x)*.03)}p.needsUpdate=true;wt.geometry.computeVertexNormals();fallW.forEach((q,j)=>{q.scale.x=q.scale.z=1+.12*Math.sin(t*19+j*2);q.rotation.y=t*5});duck.visible=true;const dw=k=='boia'?[.98,-.1]:[-1.15+u*.3,-.9];duck.position.set(dw[0],wy-.03+Math.sin(t*2.4)*.03,dw[1]);duck.rotation.set(Math.sin(t*2)*.1,k=='boia'?-2.5+Math.sin(t)*.3:-.5,Math.sin(t*2.6)*.1);duck.scale.setScalar(k=='boia'?1.1:1);if(k=='boia'){Z.position.y=wy-.70+Math.sin(t*2.6)*.05;Z.rotation.z=Math.sin(t*2.1)*.07}const fk=Math.sin(t*37)>.75?.6:1;key.intensity*=fk}
 if(sc=='nuke'){const m=i==8?0:i==9?ss(.1,.8,u):1;domM.emissiveIntensity=m*(1.5+.3*Math.sin(t*9));domG.material.opacity=m*.9;const bk=Math.sin(t*9)>0?1:.12;bea.forEach(([q,w])=>{q.material.color.set(bk>.5?0xff2030:0x5a1018);w.material.opacity=bk*.9})}
 if(sc=='ponte'){segs.forEach((q,j)=>{const n=segs.length;let y=0,r=0;if(k=='cai'){const t0=du*.22+(n-1-j)/(n-3)*du*.68,w=a-t0;if(j>1&&w>0){y=-4.9*w*w*1.1;r=w*q.userData.r*2.4}}else if(j>1)y=-60;else{const w=a-1.0-(j?0:.0);r=j?-.0:0;if(w>0)y=-4.9*w*w*1.3;else y=Math.sin(t*50)*.012}q.visible=y>-14;q.position.y=y;q.rotation.set(r*.6,0,r);});if(k=='cai2'){const w=a-1.0;if(w>0){Z.position.y=-4.9*Math.max(0,w-.12)**2*1.3}}}
 if(sc=='lua'){Ea.rotation.set(.3,t*.12+1.2,.2)}
 // ze
 {const cold=s.cold?s.cold*(i==12?1:ss(0,.7,a)):0,sh=cold>.4;let x=E_[s.x],p=P[s.p];
  if(i==4&&a<.12)x=E_.smug;if(k=='out'&&off>.5)x=E_.worry;if(i==20&&a<1.0)x=E_.shock;
  const en=ss(0,.16,a);let pp=p;if(i==20&&a>1.25)pp=P.you;p=pp.map((q,j)=>Array.isArray(q)?q.map((v,m)=>mix(P.idle[j][m],v,.35+.65*en)):q);if(k=='run'){const w=Math.sin(t*22)*.22;p=p.map((q,j)=>j==1?[q[0],q[1]+w,q[2]+w]:j==3?[q[0],q[1]-w,q[2]-w]:q)}
  arms(p,t,sh);const br=Math.sin(t*2.4)*.008;body.scale.set(1-br*.5,1+br,1);HD.position.y=1.72+br*1.5+(talkZ?env*.03:0);let lk=s.look||[0,0];if(i==20)lk=a<1.1?[-.1,-1]:[0,0];if(i==16)lk=a<.9?[0,-1]:[0,.2];HD.rotation.set(-lk[1]*.22+(talkZ?Math.sin(t*6)*.025:0),lk[0]*.45+Math.sin(t*1.1)*.03,Math.sin(t*1.7)*.03+(sh?Math.sin(t*47)*.012:0));
  if(k=='run'){Z.position.set(Math.sin(t*3)*.15,Math.abs(Math.sin(t*11))*.09,mix(-4.5,.4,u));Z.rotation.z=Math.sin(t*11)*.06}
  LG.forEach(l=>{const rn=k=='run'?Math.sin(t*11+(l.s>0?Math.PI:0)):0,fl=k=='boia'||(k=='cai2'&&a>1.1)?Math.sin(t*9+l.s)*.12:0;link(l.a,V(l.s*.18,.5,0),V(l.s*.2,.16+Math.max(0,rn)*.2,.02+rn*.25+fl),.145);l.b.position.set(l.s*.21,.09+Math.max(0,rn)*.24,.07+rn*.28+fl);l.b.rotation.x=rn*.4+(i==20&&l.s>0&&a<1.15?-.35:0);if(i==20&&l.s>0&&a<1.15){l.b.position.set(.27,.3,.34);link(l.a,V(.18,.5,0),V(.25,.34,.2),.145)}});
  const bl=(t*.37+.13)%1<.045||(t*.61+.4)%1<.03?.1:1;eyes.forEach(([g,q])=>{g.scale.y=x.e*bl;g.scale.x=mix(1,x.e,.5);q.position.set(lk[0]*.045,lk[1]*.045,0)});brows.forEach((q,j)=>{const m=j?1:-1;q.position.y=.215+x.b+(talkZ?env*.012:0);q.rotation.z=Math.PI/2+m*x.r});
  mouth(x.w*(talkZ?1-env*.18:1),x.s,talkZ?.012+env*.12:x==E_.shock?.07:x==E_.happy?.05:0);ball.scale.setScalar(.055*(1+.12*Math.sin(t*8)));cheek.forEach(q=>q.visible=false);
  const tint=q=>new T.Color(q).lerp(new T.Color(0x5b9fe0),cold*.6);skin.color.copy(tint(0xc17a49));nose.material.color.copy(tint(0xb06838));scf.visible=!!s.scarf;Ring.visible=k=='boia';
  Pan.visible=!!s.pz;Pan.position.set(-.05,1.0+Math.sin(t*2.2)*.012,.86);Pan.rotation.set(.42,t*.25,0)}
 // fumaça das torres
 SM.forEach((q,j)=>{q.visible=sc=='nuke';if(!q.visible)return;const m=i>=9&&j%3==0,v=(h2(j,8)+t*(m?.35:.13))%1;if(m){q.position.set(.3+(h2(j,9)-.5)*1.6+v*.8,2.6+v*4.5,-10.6);q.scale.setScalar(1.2+v*2.4);q.material.color.set(0x2a1a1c);q.material.opacity=.6*Math.sin(Math.PI*v)*(i==9?ss(.2,.7,u):1)}else{const c_=cT[j%2];q.position.set(c_[0]+(h2(j,9)-.5)*.9+v*1.6,c_[1]-.2+v*4.2,c_[2]);q.scale.setScalar(2+v*3.4);q.material.color.set(i>=9?0xffb890:0xffffff);q.material.opacity=.5*Math.sin(Math.PI*Math.min(1,v+.08))}});
 if(N.visible){nl.intensity=s.dark?1.6:.5;N.position.y+=Math.sin(t*2.3)*.045;N.lookAt(cam.position.x*.6,cam.position.y,cam.position.z);N.rotation.z+=Math.sin(t*1.9)*.07;nb.forEach((q,j)=>{const v=talkN?.02+env*.075*(.5+.5*Math.sin(t*31+j*1.7)):.012;q.scale.set(.02,v,.012)});const q=(t*.43)%1<.04?.15:1;ne.forEach(m=>m.scale.y=.045*q)}
 R.render(S,cam);o.drawImage(R.domElement,0,0,W,H);
 const vg=o.createRadialGradient(W/2,H*.45,H*.3,W/2,H*.5,H*.72);vg.addColorStop(0,'rgba(5,3,25,0)');vg.addColorStop(1,'rgba(5,3,25,.42)');o.fillStyle=vg;o.fillRect(0,0,W,H);
 if(cover){txt(cover[0],W/2,1420,`900 ${cover[2]||140}px Poppins`,'#fff',30);txt(cover[1],W/2,1612,`900 ${cover[3]||150}px Poppins`,'#ffd23d',32);return}
 if(t<3.7)qbox(t,t<.3?mix(.9,1,ss(0,.3,t)):1-ss(3.5,3.7,t)*.999);
 const PL={2:['DIA 1','#2f7de0',.1],3:['ALGUNS DIAS DEPOIS','#6a3fb0',.5],6:['2 DIAS SEM LUZ','#0f7f9e',1.5],8:['1 SEMANA DEPOIS','#c9720f',.1],11:['1 ANO DEPOIS','#2f6fb8',.1],13:['20 ANOS DEPOIS','#2f8a3a',.1],15:['300 ANOS DEPOIS','#a8482f',.1],17:['500 ANOS DEPOIS','#1f8a4a',.3],19:['MILHARES DE ANOS','#4a4f94',1.7],20:['SEGUE O ZÉ','#ff3d5a',1.3],21:['CONTA NOS COMENTÁRIOS','#ff3d5a',2.0]}[i];
 if(PL)pill(PL[0],270,pop(a-PL[2])*(i==20?1+.03*Math.sin(t*7):1),PL[1],PL[0].length>17?54:PL[0].length>10?62:78);
 if(i==8)fuel(1-ss(.18,.95,u),pop(a-.5));
 captions(i,t)};
window.shots=st;window.frames=D.frames;window.ready=true;
