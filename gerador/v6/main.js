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
function qbox(a,k){o.save();o.translate(W/2,262);o.scale(k,k);o.shadowColor='rgba(5,3,25,.45)';o.shadowBlur=30;o.shadowOffsetY=10;o.fillStyle='#fff';o.beginPath();o.roundRect(-450,-118,900,300,48);o.fill();o.shadowColor='transparent';o.fillStyle='#ff3d5a';o.beginPath();o.roundRect(-255,-165,510,88,44);o.fill();o.textAlign='center';o.fillStyle='#fff';o.font='800 46px Poppins';o.fillText('PERGUNTA DO DIA',0,-104);o.fillStyle='#1c1440';o.font='900 64px Poppins';o.fillText('E se você caísse num',0,28);o.fillText('buraco até o outro lado?',0,122);o.restore()}
/* V6: buraco que atravessa a Terra */
Object.assign(P,{lounge:[[-.72,1.3,-.05],[-.42,1.55,-.28],[.72,1.3,-.05],[.42,1.55,-.28],0,0],butt:[[-.62,.72,-.12],[-.34,.58,-.34],[.62,.72,-.12],[.34,.58,-.34],0,0],swim:[[-.7,1.0,.3],[-.72,1.2,.68],[.7,1.0,.3],[.72,1.2,.68],0,0],rim:[[-.78,1.25,.12],[-.86,1.68,.42],[.78,1.25,.12],[.86,1.68,.42],0,0],jump:[[-.62,1.25,.1],[-.62,1.72,.2],[.62,1.25,.1],[.62,1.72,.2],0,0]});
const canv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;return t};
const inst=(g,m,l,p)=>{const q=new T.InstancedMesh(g,m,l.length),d=new T.Object3D();l.forEach((e,i)=>{d.position.set(e[0],e[1],e[2]);d.scale.set(e[3],e[4]??e[3],e[5]??e[3]);d.rotation.set(e[6]||0,e[7]||0,e[8]||0);d.updateMatrix();q.setMatrixAt(i,d.matrix);if(e[9]!==undefined)q.setColorAt(i,new T.Color(e[9]))});q.castShadow=q.receiveShadow=true;q.frustumCulled=false;p.add(q);return q};
/* poço: anel de rocha periódico em y, repetido */
const PH=9,R0=2.3,NC2=7;const per=(f,v)=>{const k=ss(.75,1,v);return mix(f(v),f(v-1),k)};
const veinT=canv(512,512,(g,w,h)=>{const d=g.createImageData(w,h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const a=x/w*6.283,n=per(v=>fb(Math.cos(a)*2.6+5,v*9,Math.sin(a)*2.6+5,4),y/h),e=Math.exp(-Math.pow((n-.47)/.012,2))*255,i=(y*w+x)*4;d.data[i]=d.data[i+1]=d.data[i+2]=e;d.data[i+3]=255}g.putImageData(d,0,0)});
const WL={soil:{c:[0x7a4a2a,0x9c6438,0x5c3620,0x8a7048],v:0,e:0},crust:{c:[0x6f6a7c,0x8d8698,0x565064,0x9a8f86],v:0,e:0},hot:{c:[0x7a4a48,0x96604e,0x5a3238,0x8a5a44],v:0xff5a10,e:.7},mantle:{c:[0xa04420,0xc05c28,0x7a2c18,0xb04a2c],v:0xffa020,e:2.2},core:{c:[0xf0a030,0xffc850,0xe07818,0xffb440],v:0xfff4b0,e:3},ice:{c:[0xbfe4f8,0xe8f8ff,0x92c8ea,0xd4eefc],v:0x60c8ff,e:.35}};
const Tu=mk('tun');const wells={};
for(const n in WL){const w=WL[n],G=new T.Group();Tu.add(G);const g=new T.CylinderGeometry(R0,R0,PH,110,60,true),p=g.attributes.position,C=[],K=w.c.map(c=>new T.Color(c));for(let i=0;i<p.count;i++){const y=p.getY(i),a=Math.atan2(p.getZ(i),p.getX(i)),v=(y/PH+.5),ca=Math.cos(a),sa=Math.sin(a);
 const n1=per(q=>fb(ca*1.8+3,q*7,sa*1.8+3,5),v)-.48,n2=per(q=>fb(ca*7+3,q*26,sa*7+3,3),v)-.45,st_=Math.sin(v*6.283*4+n1*5);const r=R0*(1-n1*.42-n2*.14-.035*Math.sign(st_)*Math.abs(st_)**.4);p.setX(i,ca*r);p.setZ(i,sa*r);
 const b=((v*8+n1*3.2)%4+4)%4,j=Math.floor(b),c=K[j].clone().lerp(K[(j+1)%4],ss(.8,1,b-j));c.multiplyScalar(.82+n2*1.1);C.push(c.r,c.g,c.b)}
 g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.computeVertexNormals();
 {const nn=g.attributes.normal;for(let x=0;x<=110;x++){const a=x,b=60*111+x;for(const f of['setX','setY','setZ']){const get='get'+f.slice(3),m=(nn[get](a)+nn[get](b))/2;nn[f](a,m);nn[f](b,m)}}}
 const m=new T.MeshStandardMaterial({vertexColors:true,roughness:n=='ice'?.25:.92,side:T.BackSide,emissive:w.v||0,emissiveMap:veinT,emissiveIntensity:w.e});
 for(let k=0;k<NC2;k++){const q=new T.Mesh(g,m);q.position.y=(k-NC2+2)*PH;q.receiveShadow=true;q.frustumCulled=false;G.add(q)}
 // coisas presas na parede
 const D_=new T.Group();G.add(D_);const at=(i,s)=>{const a=-.35-h2(i,s)*2.45,y=(h2(i,s+1)-.5)*PH;return[Math.cos(a)*R0*1.0,y,Math.sin(a)*R0*1.0,a]};
 for(let k=0;k<4;k++){const H=new T.Group();H.position.y=(k-1.5)*PH;D_.add(H);
  if(n=='soil'){const bn=M(0xf3e9d2,.7),rt=M(0x4a2c18,.95);for(let i=0;i<5;i++){const[x,y,z,a]=at(i,3),b=new T.Group();b.position.set(x*.9,y,z*.9);b.rotation.set(0,-a-1.57,h2(i,9)*3);H.add(b);const q=cy(bn,b);q.scale.set(.055,.6,.055);q.castShadow=false;for(const s of[-1,1])for(const e of[-1,1])el(bn,e*.06,s*.31,0,.085,.085,.08,b).castShadow=false}for(let i=0;i<9;i++){const[x,y,z]=at(i,23);const c=new T.CatmullRomCurve3([V(x*1.05,y,z*1.05),V(x*.88,y-.2,z*.88),V(x*.8+(h2(i,2)-.5)*.3,y-.7,z*.8),V(x*.84,y-1.2,z*.84)]);H.add(new T.Mesh(new T.TubeGeometry(c,14,.035,6),rt))}}
  if(n=='crust'||n=='hot'){const gc=[0x3df0ff,0xff5ad0,0x7dff6a,0xffd23d,0xa67bff];for(let i=0;i<12;i++){const[x,y,z,a]=at(i,41);for(let j=0;j<3;j++){const c=gc[i%5],q=new T.Mesh(new T.ConeGeometry(.07+.04*j%2,.34+.12*j,5),M(c,.12,{emissive:c,emissiveIntensity:.35,flatShading:true}));q.position.set(x*.9+(j-1)*.09,y+(j-1)*.07,z*.9);q.quaternion.setFromUnitVectors(UP,V(-Math.cos(a)+(j-1)*.35,(j-1)*.3,-Math.sin(a)).normalize());H.add(q)}}}
  if(n=='ice'){for(let i=0;i<14;i++){const[x,y,z]=at(i,61),q=new T.Mesh(new T.ConeGeometry(.09,.7,7),M(0xeafaff,.1,{transparent:true,opacity:.85}));q.rotation.x=Math.PI;q.position.set(x*.88,y,z*.88);H.add(q)}}
 }
 G.userData={D_,m};G.visible=false;wells[n]=G}
const deep=glow(0xffa040,5,Tu,0,-38,0,1),deep2=glow(0xfff0c0,2,Tu,0,-37,0,1);
const strk=[...Array(60)].map(()=>{const q=new T.Mesh(BG,new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.5}));Tu.add(q);return q});
const soup=[...Array(40)].map(()=>{const q=new T.Sprite(new T.SpriteMaterial({map:glowT,transparent:true,depthWrite:false,color:0xffb070}));Tu.add(q);return q});
const pebG=new T.DodecahedronGeometry(1,0),peb=[...Array(16)].map((_,i)=>{const q=new T.Mesh(pebG,M([0x7a5a48,0x9a8878,0x5c4438][i%3],.9));q.castShadow=true;S.add(q);return q});
/* patinho */
const duck=new T.Group();Tu.add(duck);{const y=M(0xffd21f,.35,{emissive:0x7a5a00,emissiveIntensity:.35}),r=M(0xff7a1a,.4);el(y,0,.1,0,.2,.13,.14,duck);el(y,.12,.29,0,.1,.1,.095,duck);el(r,.23,.28,0,.055,.025,.05,duck);el(pu,.17,.33,.075,.016,.016,.01,duck);const q=new T.Mesh(new T.ConeGeometry(.07,.16,12),y);q.position.set(-.19,.17,0);q.rotation.z=.9;duck.add(q)}
/* fumaça e estrelas de batida */
const SM=[...Array(26)].map(()=>{const q=new T.Sprite(new T.SpriteMaterial({map:glowT,transparent:true,depthWrite:false}));S.add(q);return q});
const starG=(()=>{const s=new T.Shape();for(let i=0;i<10;i++){const a=i/10*6.283+Math.PI/2,r=i%2?.45:1;s[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}return new T.ExtrudeGeometry(s,{depth:.25,bevelEnabled:false})})();const stars=[...Array(6)].map((_,i)=>{const q=new T.Mesh(starG,new T.MeshBasicMaterial({color:i%2?0xffffff:0xffd23d}));S.add(q);return q});
/* chão com furo */
const HR=1.25;function holeG(p,col,rim,bump,seed){const g=new T.RingGeometry(HR,26,96,60),a=g.attributes.position;for(let i=0;i<a.count;i++){let x=a.getX(i),y=a.getY(i),r=Math.hypot(x,y);const k=Math.max(0,(r-HR)/(26-HR)),r2=HR+Math.pow(k,2.2)*(26-HR);x*=r2/r;y*=r2/r;const w=1+(r2<HR+.4?(fb(x*2.4+seed,y*2.4,seed)-.5)*.28*(1-(r2-HR)/.4):0);a.setXYZ(i,x*w,(fb(x*.5+seed,y*.5+3,seed)-.5)*bump*ss(1.5,6,r2)+(fb(x*3,y*3,seed,3)-.45)*.05*ss(HR,HR+.5,r2),y*w)}
 g.index.array.reverse&&0;g.computeVertexNormals();const q=new T.Mesh(g,M(col,.95,{side:2}));q.receiveShadow=true;p.add(q);
 const s=new T.CylinderGeometry(HR,HR*.96,7,72,30,true),b=s.attributes.position,C=[];for(let i=0;i<b.count;i++){const y=b.getY(i),an=Math.atan2(b.getZ(i),b.getX(i)),n=fb(Math.cos(an)*2.5+seed,y*1.4,Math.sin(an)*2.5+3)-.48,k=1-n*.3*ss(3.5,3.0,y)+(y>3.3?(fb(Math.cos(an)*HR*2.4+seed,Math.sin(an)*HR*2.4,seed)-.5)*.28:0);b.setX(i,b.getX(i)*k);b.setZ(i,b.getZ(i)*k);const c=new T.Color(rim[Math.floor(cl((3.5-y)*1.1+n*3,0,rim.length-1))]).multiplyScalar(.85+n);C.push(c.r,c.g,c.b)}s.setAttribute('color',new T.Float32BufferAttribute(C,3));s.computeVertexNormals();const t=new T.Mesh(s,new T.MeshStandardMaterial({vertexColors:true,roughness:.95,side:T.BackSide}));t.position.y=-3.5;t.receiveShadow=true;p.add(t);const bl=new T.Mesh(new T.CircleGeometry(HR*1.1,40),new T.MeshBasicMaterial({color:0x140806}));bl.rotation.x=-Math.PI/2;bl.position.y=-6.9;p.add(bl);glow(0xff7a20,2.6,p,0,-6.5,0,.8);return q}
/* quintal */
const Qu=mk('quint');holeG(Qu,0x62b84a,[0x4f9a3a,0x8a5a34,0x6a4226,0x7a5236,0x5a3a2a],.5,4);
{const l=[],gr=[0x4fa83c,0x7bd055,0x3f9434,0x8ee060];for(let j=0;j<900;j++){const a=h2(j,3)*6.283,r=1.42+Math.pow(h2(j,4),1.5)*11,h=.13+.22*h2(j,5);l.push([Math.cos(a)*r,h/2,Math.sin(a)*r,1,h,1,(h2(j,6)-.5)*.5,j,(h2(j,7)-.5)*.6,gr[j%4]])}inst(new T.ConeGeometry(.035,1,4),M(0xffffff,.9),l,Qu);
 const f=[];for(let j=0;j<60;j++){const a=h2(j,13)*6.283,r=1.7+h2(j,14)*7;f.push([Math.cos(a)*r,.2,Math.sin(a)*r,.06,.05,.06,0,0,0,[0xff5a8a,0xffd23d,0xffffff,0xb58aff][j%4]])}inst(new T.IcosahedronGeometry(1,1),M(0xffffff,.7),f,Qu);
 const wd=M(0xfff6ea,.7);for(let i=0;i<34;i++){const x=(i-17)*.62;rb(wd,.42,1.5,.09,.04,x,.72,-7.2,Qu);const c=new T.Mesh(new T.ConeGeometry(.3,.28,4),wd);c.rotation.y=Math.PI/4;c.scale.z=.25;c.position.set(x,1.58,-7.2);Qu.add(c)}rb(wd,22,.12,.06,.02,0,1.05,-7.28,Qu);rb(wd,22,.12,.06,.02,0,.45,-7.28,Qu);
 const h=new T.Group();h.position.set(-3.4,0,-11);h.rotation.y=.25;Qu.add(h);rb(M(0xffb94a,.8),4.4,3.2,3,.08,0,1.6,0,h);{const g=new T.CylinderGeometry(.01,3.35,1.9,4,1),q=new T.Mesh(g,M(0xe0453a,.8));q.rotation.y=Math.PI/4;q.scale.z=.85;q.position.y=4.1;q.castShadow=true;h.add(q)}rb(M(0x7a3f2a,.6),.9,1.9,.1,.04,.9,.95,1.5,h);rb(M(0x8fd8ff,.1),1.2,1.0,.1,.04,-1.0,1.9,1.5,h);rb(wd,1.4,.1,.14,.03,-1.0,1.36,1.52,h);
 const lf=M(0x3f9a3c,.85,{flatShading:true}),lf2=M(0x5cba4c,.85,{flatShading:true});for(const[x,z,s]of[[3.6,-9.5,1.5],[6.5,-11,1.9],[-8,-10,1.8]]){const t=cy(M(0x7a4d2c,.9),Qu);t.scale.set(.18*s,2.4*s,.18*s);t.position.set(x,1.2*s,z);for(let k=0;k<6;k++){const a=k*2.4,q=new T.Mesh(new T.IcosahedronGeometry(.8*s,1),k%2?lf:lf2);q.position.set(x+Math.cos(a)*.6*s*(k?1:0),(2.5+.3*(k%3))*s,z+Math.sin(a)*.5*s);q.castShadow=true;Qu.add(q)}}}
const lid=new T.Mesh(new T.CylinderGeometry(HR*1.08,HR*.95,.28,40),M(0x66bc4d,.95));lid.receiveShadow=true;Qu.add(lid);
/* polos */
const snowF=p=>{const n=300,g=new T.BufferGeometry(),b=[];for(let i=0;i<n;i++)b.push(rnd()*8-4,rnd()*6,rnd()*9-5);g.setAttribute('position',new T.BufferAttribute(new Float32Array(b),3));const q=new T.Points(g,new T.PointsMaterial({color:0xffffff,size:.075,map:glowT,transparent:true,opacity:.95,depthWrite:false}));q.frustumCulled=false;p.add(q);return{q,b,n}};
const ps=mk('sul');holeG(ps,0xf2f8ff,[0xf4faff,0xd4ecfb,0xa8d6f2,0x86c0e8,0x6aa8dc],.9,9);const flk=snowF(ps);
{const pg=new T.Group();pg.position.set(1.95,0,-1.7);ps.add(pg);for(let i=0;i<8;i++){const q=cy(M(i%2?0xffffff:0xff3d5a,.4),pg);q.scale.set(.09,.2,.09);q.position.y=.1+i*.2}el(M(0xdfe8f4,.05,{metalness:.95}),0,1.86,0,.27,.27,.27,pg);const c=[0xff3d5a,0x3d8bff,0xffc52a,0x1fb36b,0x9b7bff,0xff8a3d];for(let i=0;i<6;i++){const x=(i-2.5)*2.0,z=-6.5-Math.abs(i-2.5)*-.35;link(cy(M(0xe4e8f0,.4),ps),V(x,0,z),V(x,2.3,z),.035);const f=rb(M(c[i],.7,{side:2}),.85,.5,.03,.01,x+.44,2.02,z,ps);f.rotation.y=.15*(i%2?1:-1)}
 for(let i=0;i<9;i++){const q=el(M(0xf4faff,.9),(h2(i,3)-.5)*26,-.1,-9-h2(i,4)*9,1.6+h2(i,5)*2,.7+h2(i,6)*1.1,1.5,ps)}}
const pn=mk('norte');holeG(pn,0xdcefff,[0xf4faff,0xc4e6fa,0x8cc8f0,0x5aa0e0,0x2f70c0],.35,17);const flk2=snowF(pn);
{const ic=M(0xbfe6ff,.15,{flatShading:true}),sn=M(0xf4faff,.8,{flatShading:true});for(let i=0;i<16;i++){const g=new T.ConeGeometry(.5+h2(i,1)*.9,1.2+h2(i,2)*2.6,5+i%3);const q=new T.Mesh(g,i%2?ic:sn);const x=(i%2?1:-1)*(2.4+h2(i,3)*7);q.position.set(x,.4,-4.5-h2(i,4)*11);q.rotation.set((h2(i,5)-.5)*.4,i,(h2(i,6)-.5)*.5);q.castShadow=true;pn.add(q)}}
const auT=canv(512,256,(g,w,h)=>{const d=g.createImageData(w,h);for(let x=0;x<w;x++){const n=fb(x*.03,1,2,4),n2=fb(x*.11,5,2,3);for(let y=0;y<h;y++){const v=1-y/h,b=ss(0,.12,v)*Math.pow(1-v,1.3)*(.35+n2*1.1)*ss(0,.08,x/w)*ss(1,.92,x/w),i=(y*w+x)*4;const k=cl(v*1.5);d.data[i]=mix(60,190,k)*b;d.data[i+1]=mix(255,80,k)*b;d.data[i+2]=mix(150,255,k)*b;d.data[i+3]=255}}g.putImageData(d,0,0)});
const auro=[0,1,2].map(j=>{const g=new T.PlaneGeometry(44,9,80,1),p=g.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,Math.sin(p.getX(i)*.35+j*2)*1.8);const q=new T.Mesh(g,new T.MeshBasicMaterial({map:auT,transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:2,opacity:.8,fog:false}));q.position.set(j*3-3,8.5+j*2.2,-24-j*3);pn.add(q);return q});
/* globo cortado */
const Gl=mk('globo');const GG=new T.Group();Gl.add(GG);
const eaT=ptex((x,y,z)=>{const n=fb(x*1.7+4,y*1.7+2,z*1.7+6),c=fb(x*3+9,y*6+1,z*3+2);let k=n>.52?lm([64,140,62],[176,150,92],(n-.52)*7):lm([18,64,150],[36,120,196],n*1.6);if(Math.abs(y)>.88)k=[240,246,255];return lm(k,[255,255,255],(c-.5)*3.0)});
{const q=new T.Mesh(new T.SphereGeometry(2,72,48,Math.PI,Math.PI),new T.MeshStandardMaterial({map:eaT,roughness:.8}));q.castShadow=true;GG.add(q);
 const lay=[[2.0,0x9a6a48],[1.93,0xc2502a],[1.55,0xd86a2a],[1.09,0xffa028],[.38,0xfff0a8]];lay.forEach(([r,c],i)=>{const t=canv(256,256,(g)=>{const C=new T.Color(c);for(let y=0;y<256;y+=2)for(let x=0;x<256;x+=2){const n=.86+.28*fb(x*.035+i*9,y*.035,i,4);const f=C.clone().multiplyScalar(n);g.fillStyle='#'+f.getHexString();g.fillRect(x,y,2,2)}});const m=new T.Mesh(new T.CircleGeometry(r,90),new T.MeshStandardMaterial({map:t,roughness:.9,emissive:c,emissiveIntensity:[0,.08,.15,.45,.9][i]}));m.position.z=.004+i*.02;m.receiveShadow=true;GG.add(m)});glow(0xffc040,2.4,GG,0,0,.1,.32).material.depthTest=false}
const TG=new T.Group();GG.add(TG);{const d=new T.Mesh(new T.PlaneGeometry(.34,4.06),new T.MeshBasicMaterial({color:0x1a0a10}));d.position.z=.13;TG.add(d);for(const s of[-1,1]){const e=new T.Mesh(new T.PlaneGeometry(.035,4.06),new T.MeshBasicMaterial({color:0xffffff}));e.position.set(s*.185,0,.15);TG.add(e)}}
const mZ=new T.Vector3();
/* céu a,b, estrelas, nebulosa, luz, int, pos, hemi c, g, int, env, fog */
const CF={quint:[0x2f8fe8,0xd0f0ff,0,0,0xfff0d0,3.0,-3.4,7,5,0xffffff,0x7a9a60,1.0,.3,[0xcdeafa,16,52]],
soil:[0x2a1608,0x2a1608,0,0,0xffe2b8,2.6,-1.6,5,5.5,0xffe0b8,0x6a3a1c,1.1,.2,[0x2a1408,9,34]],
crust:[0x14121f,0x14121f,0,0,0xe8e4ff,2.5,1.8,5,5.5,0xc8c4ff,0x4a3a50,1.0,.2,[0x14101e,9,34]],
hot:[0x2a0e10,0x2a0e10,0,0,0xffc8a0,2.4,-1.8,4,5.5,0xffb898,0xa03818,1.1,.18,[0x3a120c,8,32]],
mantle:[0x5a1c0a,0x5a1c0a,0,0,0xffc890,2.3,-1.6,4,5.5,0xffb070,0xd04a14,1.2,.18,[0x7a2a0e,7,28]],
core:[0xffb040,0xffb040,0,0,0xfff4d0,2.6,1.6,4,5.5,0xffe8a0,0xff9a20,1.5,.25,[0xffb84a,7,30]],
ice:[0x0c3a68,0x0c3a68,0,0,0xf0faff,2.5,-1.6,5,5.5,0xc8ecff,0x2a78b8,1.1,.3,[0x1a5890,9,34]],
sul:[0x3f8ad8,0xd8f0ff,0,0,0xfff6e4,2.5,-3.4,6,5,0xe4f2ff,0x9ab8dc,.85,.26,[0xc8e4f8,12,44]],
norte:[0x050a2c,0x163a6a,2.2,.5,0xa8c4ff,1.8,3,6,5,0x7ae0c8,0x2a4a7a,1.0,.18,[0x123058,12,46]],
globo:[0x03031a,0x170c38,2.0,1.3,0xfff4e0,2.6,-3,3.5,6,0xa8a8ff,0x3a2a60,.9,.25,null]};
const E_={happy:{b:.012,r:.0,w:.16,s:.055,e:1},smug:{b:-.01,r:.12,w:.14,s:.05,e:.86},shock:{b:.05,r:.1,w:.1,s:-.01,e:1.13},worry:{b:.03,r:-.38,w:.12,s:-.05,e:1.05},flat:{b:-.025,r:0,w:.1,s:-.004,e:.72},angry:{b:-.03,r:.42,w:.13,s:-.02,e:.92}};
/* w poço, rs raio, v velocidade */
const SH=[
{s:'quint',k:'some',c:[.3,3.6,6.4,0,1.2,0],d:[.2,3.9,5.6,0,.9,0],p:'panic',x:'shock',nN:1},
{s:'tun',w:'soil',rs:.8,v:9,c:[-.4,2.0,6.4,0,1.75,0],d:[.1,1.9,5.7,0,1.75,0],p:'fall',x:'shock',N:[.74,2.45,.1,.95]},
{s:'tun',w:'soil',rs:.95,v:11,k:'top',c:[.4,5.4,2.6,0,1.35,-.1],d:[.1,4.9,2.4,0,1.35,-.1],p:'panic',x:'shock',nN:1},
{s:'globo',k:'diam',c:[.3,.3,8.3,0,.1,0],d:[0,.2,7.5,0,.1,0],nN:1},
{s:'tun',w:'crust',rs:.85,v:10,k:'lounge',c:[.6,1.6,5.4,0,1.2,0],d:[.2,1.6,4.7,0,1.2,0],p:'lounge',x:'smug',nN:1},
{s:'tun',w:'crust',w2:'hot',rs:.8,v:10,c:[.3,1.5,7.0,-.12,1.7,0],d:[-.1,1.7,6.2,-.12,1.7,0],p:'fall',x:'worry',N:[.74,2.45,.1,.95],look:[.4,.2],hot:.35},
{s:'tun',w:'hot',rs:.85,v:10,k:'butt',c:[-.4,1.5,5.0,0,1.4,0],d:[-.2,1.5,4.5,0,1.4,0],p:'butt',x:'shock',nN:1,hot:.75},
{s:'tun',w:'mantle',rs:.85,v:.7,k:'sopa',c:[.3,2.1,6.3,0,1.6,0],d:[0,1.9,5.3,0,1.6,0],p:'swim',x:'worry',N:[.78,2.5,.0,.95],hot:.5},
{s:'tun',w:'mantle',rs:.85,v:.7,k:'sopa',c:[-.2,1.8,5.3,0,1.55,0],d:[-.1,1.8,4.7,0,1.55,0],p:'swim',x:'angry',nN:1,hot:.5},
{s:'tun',w:'mantle',rs:.58,v:20,k:'bate',c:[0,1.9,7.4,0,1.6,0],d:[0,1.9,6.6,0,1.6,0],p:'fall',x:'shock',N:[0,3.05,-.4,.9],hot:.2},
{s:'tun',w:'mantle',rs:.58,v:22,k:'bate',c:[.2,1.6,6.9,0,1.55,0],d:[0,1.6,6.3,0,1.55,0],p:'cheeks',x:'angry',nN:1,hot:.2},
{s:'globo',k:'gira',c:[-.3,.3,8.3,0,.1,0],d:[0,.2,7.6,0,.1,0],nN:1},
{s:'sul',c:[.7,1.9,7.4,.15,1.4,0],d:[.3,1.9,6.6,.1,1.4,0],p:'hug',x:'worry',nN:1,scarf:1,cold:.6,zp:[-.1,.03,1.62]},
{s:'sul',k:'pula',c:[-.4,2.9,7.6,0,1.35,.5],d:[0,3.3,6.8,0,1.2,.3],p:'jump',x:'happy',N:[.95,2.35,.6,1],scarf:1,cold:.35,zp:[-.35,.03,1.55]},
{s:'tun',w:'core',rs:.8,v:26,k:'cent',c:[.4,1.4,6.4,0,1.7,0],d:[-.1,2.0,5.4,0,1.65,0],p:'fall',x:'worry',N:[.76,2.5,.1,.95],hot:.35},
{s:'tun',w:'core',rs:.8,v:28,k:'top',c:[-.3,4.9,2.6,0,1.35,-.1],d:[-.1,4.4,2.3,0,1.35,-.1],p:'panic',x:'shock',nN:1,hot:.35},
{s:'globo',k:'viaja',c:[.3,.3,8.2,0,.1,0],d:[0,.2,7.6,0,.1,0],nN:1},
{s:'norte',k:'sai',c:[.3,1.8,6.9,0,1.75,0],d:[.1,2.0,6.0,0,1.6,0],p:'jump',x:'happy',nN:1,scarf:1},
{s:'globo',k:'vaivem',c:[-.3,.3,8.3,0,.1,0],d:[0,.2,7.6,0,.1,0],nN:1},
{s:'tun',w:'ice',rs:.85,v:13,c:[.4,2.6,5.4,0,1.55,0],d:[0,2.2,4.3,0,1.55,0],p:'fall',x:'shock',nN:1,scarf:1,conv:1},
{s:'quint',k:'borda',c:[.5,2.4,5.4,0,.2,.2],d:[0,3.9,8.6,0,.55,0],p:'rim',x:'happy',N:[.85,1.55,-.2,.9]}];
const st=L.map((l,i)=>i?l.t-.12:0);st.push(D.frames/D.fps);
function thermo(v,k){if(k<=0)return;o.save();o.translate(125,840);o.scale(k,k);const f=cl(v/260+.12),h=430;o.fillStyle='#fff';o.strokeStyle='#0a0722';o.lineWidth=12;o.beginPath();o.roundRect(-38,-h/2-38,76,h+76,38);o.stroke();o.fill();o.beginPath();o.arc(0,h/2+40,62,0,7);o.stroke();o.fill();o.fillRect(-38,h/2-40,76,60);o.fillStyle='#dcdcea';o.beginPath();o.roundRect(-18,-h/2-16,36,h+20,18);o.fill();o.fillStyle=v>110?'#ff3d2a':'#ff9a1f';o.beginPath();o.arc(0,h/2+40,44,0,7);o.fill();o.beginPath();o.roundRect(-18,h/2-h*f,36,h*f+40,18);o.fill();o.restore();o.save();o.translate(150,1200);o.scale(k,k);txt(Math.round(v)+' °C',0,0,'900 62px Poppins','#fff',18);o.restore()}
const big=(s,y,k,c='#ffd23d',fs=84,x=W/2)=>{if(k<=0)return;o.save();o.translate(x,y);o.scale(k,k);txt(s,0,0,`900 ${fs}px Poppins`,c,20);o.restore()};
const dots=n=>String(n).replace(/\B(?=(\d{3})+$)/g,'.');
const tri=x=>{x=((x%2)+2)%2;return x<1?x*2-1:3-x*2};
/* FRAME */
window.draw=(f,cover)=>{const t=f/D.fps;let i=0;while(i<SH.length-1&&t>=st[i+1])i++;const s=SH[i],a=t-st[i],du=st[i+1]-st[i],u=cl(a/du),k=s.k,env=(D.env[f]||0)*.6+(D.env[f+1]||0)*.4;const e=k=='borda'?ss(.2,1,u):u*(1.6-.6*u);
 const sc=s.s,tun=sc=='tun',glb=sc=='globo';for(const n in sets)sets[n].visible=n==sc;const talkZ=L[i].w=='z'&&t>=L[i].t-.03&&t<L[i].t+L[i].d,talkN=L[i].w=='n'&&t>=L[i].t-.03&&t<L[i].t+L[i].d;
 const punch=.16*Math.exp(-a*7);const cp=s.c.map((v,j)=>mix(v,s.d[j],e));const po=V(cp[0],cp[1],cp[2]),lo=V(cp[3],cp[4],cp[5]);po.sub(lo).multiplyScalar(1.24).add(lo);po.lerp(lo,punch);
 const hx=k=='bate'?tri(t*1.55):0,hit=k=='bate'?Math.exp(-(((t*1.55)%1+1)%1)*7):0,sk=(tun&&s.v>5?.012:0)+(k=='cent'||i==15?.012:0)+hit*.05+(k=='some'?ss(.1,.2,a)*Math.exp(-Math.max(0,a-.5)*4)*.05:0);po.x+=Math.sin(t*61)*sk+Math.sin(t*.9)*.02;po.y+=Math.cos(t*53)*sk;cam.position.copy(po);cam.lookAt(lo);cam.updateMatrixWorld();sky.position.copy(cam.position);
 let c=CF[tun?s.w:sc].slice();const bl2=(A,B,m)=>A.map((v,j)=>[0,1,4,9,10].includes(j)?cc(v,B[j],m):j==13?(v&&B[13]?[cc(v[0],B[13][0],m),mix(v[1],B[13][1],m),mix(v[2],B[13][2],m)]:v||B[13]):mix(v,B[j],m));
 const w2=s.w2?ss(.42,.75,u):0;if(s.w2)c=bl2(c,CF[s.w2],w2);
 U.a.value.set(c[0]);U.b.value.set(c[1]);U.s.value=c[2];U.n.value=c[3];U.t.value=t;U.be.value=0;key.color.set(c[4]);key.intensity=c[5];key.position.set(c[6],c[7],c[8]);key.target.position.set(0,1,0);hemi.color.set(c[9]);hemi.groundColor.set(c[10]);hemi.intensity=c[11];S.environmentIntensity=c[12];S.fog=c[13]?new T.Fog(c[13][0],c[13][1],c[13][2]):null;rim.color.set(tun?c[10]:c[1]);rim.intensity=1.6;lamp.intensity=sc=='norte'?.7:tun?.5:0;nl.intensity=0;
 Z.visible=true;Z.scale.setScalar(1);Z.position.set(...(s.zp||[0,0,0]));Z.rotation.set(0,0,0);N.visible=!s.nN;N.scale.setScalar(1);
 if(N.visible){N.position.set(s.N[0],s.N[1],s.N[2]);N.scale.setScalar(s.N[3])}
 peb.forEach(q=>q.visible=false);stars.forEach(q=>q.visible=false);
 if(tun){const wn=s.w2&&w2>.5?s.w2:s.w;for(const n in wells){const G=wells[n];G.visible=n==wn;if(!G.visible)continue;const y=(t*s.v)%PH;G.position.y=y;G.scale.set(s.rs,1,s.rs);G.rotation.y=k=='bate'?t*.7:i*1.3;G.userData.D_.rotation.y=-G.rotation.y;G.userData.m.emissiveIntensity=WL[n].e*(1+.2*Math.sin(t*5))*(s.w2?w2*1.4:1)}
  deep.visible=deep2.visible=k=='top';deep.material.color.set(i==15?0xffffff:0xff9a40);deep.scale.setScalar(i==15?16:9);deep2.scale.setScalar(i==15?8:4);
  strk.forEach((q,j)=>{q.visible=s.v>5;const an=h2(j,1)*6.283,r=(.95+h2(j,2)*.7)*s.rs*1.15;q.position.set(Math.cos(an)*r,((h2(j,3)*14+t*s.v*1.9)%14)-(k=='top'?12:4),Math.sin(an)*r*(k=='top'?1:.9));q.scale.set(.014,.35+s.v*.05,.014);q.material.opacity=k=='top'?.35:.42;if(k!='top'&&q.position.z>.7&&Math.abs(q.position.x)<.7)q.visible=false});
  soup.forEach((q,j)=>{q.visible=k=='sopa';if(!q.visible)return;const v=(h2(j,4)+t*.05)%1;q.position.set((h2(j,1)-.5)*3.6+Math.sin(t*.7+j)*.3,-1.2+v*6,1.3-h2(j,2)*2.8);q.scale.setScalar(.9+h2(j,5)*1.5);q.material.color.set(j%3?0xff9a50:0xffd090);q.material.opacity=.36*Math.sin(Math.PI*v)});
  if(s.w=='soil'||s.w=='crust')peb.forEach((q,j)=>{q.visible=j<9&&k!='top';const x=(j%2?1:-1)*(.75+h2(j,1)*.5),y=((h2(j,2)*7+t*(.8+h2(j,3)))%7)-1.5;q.position.set(x,y,-.5+h2(j,4)*.8);q.scale.setScalar(.04+.08*h2(j,5));q.rotation.set(t*2+j,t*3+j,0)});
  duck.visible=i==4;if(i==4){duck.position.set(mix(.92,.72,u),mix(3.0,.7,u),-.5);duck.rotation.set(t*1.2,-.6+t*.8,Math.sin(t*3)*.5);duck.scale.setScalar(1.0)}
  // quedas
  if(k=='lounge'){Z.rotation.set(-.95,.25+Math.sin(t*.8)*.12,.12);Z.position.set(-.05,.75+Math.sin(t*2)*.06,0)}
  else if(k=='butt'){Z.rotation.set(.15,-1.1+Math.sin(t*3)*.12,Math.sin(t*21)*.05);Z.position.y=Math.abs(Math.sin(t*10))*.12}
  else if(k=='sopa'){Z.rotation.set(.35,Math.sin(t*.9)*.2,Math.sin(t*.8)*.18);Z.position.y=Math.sin(t*1.1)*.12-.1}
  else if(k=='bate'){Z.position.set(hx*(.42),Math.sin(t*2)*.05,0);Z.rotation.set(0,hx*.3,-hx*.3+hit*Math.sin(t*40)*.08);const side=Math.round(tri(Math.floor(t*1.55)))||1,hs=Math.floor(t*1.55)%2?1:-1,ht=(t*1.55)%1;stars.forEach((q,j)=>{q.visible=ht<.5;const an=j/6*6.283;q.position.set(hs*(.98)+Math.cos(an)*ht*.9*(1),1.75+Math.sin(an)*ht*1.3,.55);q.scale.setScalar(.13*(1-ht*1.6)+.001);q.rotation.z=t*5+j})}
  else if(k=='top'){Z.rotation.set(-.85+Math.sin(t*1.6)*.06,Math.sin(t*1.1)*.18,Math.sin(t*2)*.12);Z.position.y=.35}
  else{Z.rotation.set(-.12,Math.sin(t*1.7)*.28,Math.sin(t*2.1)*.16);Z.position.y=Math.sin(t*2.6)*.08}
 }
 lid.visible=false;if(sc=='quint'){if(k=='some'){const w=a-.16;lid.visible=w<1.2;const y=w>0?-4.9*w*w*1.6:0;lid.position.y=-.13+y;lid.rotation.set(w>0?w*.5:0,0,w>0?w*.3:0);peb.forEach((q,j)=>{const v=a-.16,an=j/16*6.283,r=.7+h2(j,1)*.6;q.visible=v>0&&v<1.6;q.position.set(Math.cos(an)*r*(1+v*.4),.05+(1.2+h2(j,2)*1.6)*v-4.9*v*v,Math.sin(an)*r*(1+v*.4));q.scale.setScalar(.05+.1*h2(j,3));q.rotation.set(v*6+j,v*4,0)});const fl=a-1.12;Z.position.y=.05+(fl>0?-4.9*fl*fl*1.5:Math.sin(a*9)*.03);if(a<.16)Z.position.y=.02}
  if(k=='borda'){Z.position.set(0,-1.18+Math.sin(t*2.2)*.03,.72);N.position.y+=0}}
 if(sc=='sul'||sc=='norte'){const F=sc=='sul'?flk:flk2,p=F.q.geometry.attributes.position;for(let j=0;j<F.n;j++){p.array[j*3]=F.b[j*3]+Math.sin(t*1.2+j)*.25;p.array[j*3+1]=((F.b[j*3+1]-t*.9)%6+6)%6}p.needsUpdate=true}
 let air=0;if(k=='pula'){const w=a-(du-.98);if(w>0){air=1;const q=cl(w/.42);Z.position.set(mix(-.35,0,q),.03+3.6*w-4.9*w*w*1.75,mix(1.55,0,q));Z.rotation.y=q*.3}}
 if(k=='sai'){const g_=6.2,v0=5.4,w=a-.05,T1=1.75;let y=-3.2+v0*2.05*w-g_*.5*w*w*1.0;const top_=.55;if(w<.75)y=mix(-3.4,top_,1-(1-cl(w/.75))**2);else if(w<2.75)y=top_+Math.sin((w-.75)*3)*.05;else y=top_-4.9*(w-2.75)**2*1.5;Z.position.set(0,y,0);Z.rotation.y=w<.75?(1-w/.75)*1.1:Math.sin(t*2)*.1;auro.forEach((q,j)=>{q.position.x=j*3-3+Math.sin(t*.4+j)*1.2;q.material.opacity=.75+.2*Math.sin(t*1.1+j*2)});air=1}
 // globo
 let gz=0,ta=0;if(glb){const tilt=.85;ta=k=='diam'?tilt:k=='gira'?tilt*(1-ss(.3,.62,u)):0;TG.rotation.z=ta;GG.rotation.set(.05,-.6+Math.sin(t*.5)*.05,0);GG.position.set(0,.5,0);GG.scale.setScalar(.72);
  gz=k=='diam'?mix(2.0,1.35,ss(.2,1,u)):k=='gira'?-2.0:k=='viaja'?-2.0*Math.cos(Math.PI*ss(.25,.92,u)):2.0*Math.cos(Math.PI*a/1.05);
  Gl.updateMatrixWorld(true);mZ.set(0,gz,.3);TG.localToWorld(mZ);Z.scale.setScalar(.27);const up=k=='diam'?0:k=='gira'?Math.PI:0;Z.rotation.set(0,0,k=='diam'?ta+Math.sin(t*4)*.2:up?Math.PI-0+ta:Math.sin(t*5)*.2);const off=V(0,-.27*1.1,0).applyEuler(Z.rotation);Z.position.copy(mZ).add(off)}
 // ze
 {const cold=s.cold?s.cold*(i==13?1:ss(0,.7,a)):0,hot=(s.hot||0)*(i==5?ss(.4,.8,u):1),sh=cold>.4;let x=E_[s.x||'shock'],p=P[s.p||'fall'];
  if(k=='some'&&a<.3)x=E_.happy;if(k=='sai'&&a>1.85)x=E_.worry;if(k=='pula'&&!air)x=E_.worry;if(s.conv&&a>1.15)x=E_.happy;if(k=='diam'||k=='gira')x=E_.worry;
  if(k=='some')p=a<.45?P.idle:P.panic;if(k=='pula'&&!air)p=P.shrug;if(k=='sai'&&a>1.85)p=a>2.7?P.panic:P.shrug;if(s.conv&&a>1.2&&a<2.5)p=P.you;
  const en=ss(0,.16,a);p=p.map((q,j)=>Array.isArray(q)?q.map((v,m)=>mix(P.idle[j][m],v,.35+.65*en)):q);
  if(s.p=='swim'){const w=Math.sin(t*3.2);p=p.map((q,j)=>j==1||j==3?[q[0]*(1+.35*w),q[1]+.12*w,q[2]-.25*w]:q)}
  if((s.p=='fall'||glb)&&!(s.conv&&a>1.2&&a<2.5)){const w=Math.sin(t*13)*.1;p=p.map((q,j)=>j==1?[q[0],q[1]+w,q[2]]:j==3?[q[0],q[1]-w,q[2]]:q)}
  arms(p,t,sh);const br=Math.sin(t*2.4)*.008;body.scale.set(1-br*.5,1+br,1);HD.position.y=1.72+br*1.5+(talkZ?env*.03:0);let lk=s.look||[0,0];if(k=='some')lk=a>.3&&a<1.0?[0,-1]:a>1.1?[0,.5]:[0,0];if(i==2)lk=[0,.6];if(k=='sai'&&a>1.85)lk=a<2.3?[0,-1]:[0,.3];if(i==12)lk=[Math.sin(a*3.4)*.9,.1];if(k=='pula'&&!air)lk=[.4,-.5];if(k=='borda')lk=[0,.35];HD.rotation.set(-lk[1]*.22+(talkZ?Math.sin(t*6)*.025:0),lk[0]*.45+Math.sin(t*1.1)*.03,Math.sin(t*1.7)*.03+(sh?Math.sin(t*47)*.012:0));
  const fr=tun||glb||air||k=='borda'||(k=='some'&&a>.3),fs=k=='sopa'?2.6:k=='lounge'?1.6:9;LG.forEach(l=>{const wd=fr?.1:0,z=fr?Math.sin(t*fs+l.s*1.57)*(k=='sopa'?.2:.13):0;link(l.a,V(l.s*.18,.5,0),V(l.s*(.2+wd),.16,.02+z),.145);l.b.position.set(l.s*(.21+wd),.09,.07+z);l.b.rotation.x=fr?z*1.6:0});
  const bl=(t*.37+.13)%1<.045||(t*.61+.4)%1<.03?.1:1;eyes.forEach(([g,q])=>{g.scale.y=x.e*bl;g.scale.x=mix(1,x.e,.5);q.position.set(lk[0]*.045,lk[1]*.045,0)});brows.forEach((q,j)=>{const m=j?1:-1;q.position.y=.215+x.b+(talkZ?env*.012:0);q.rotation.z=Math.PI/2+m*x.r});
  mouth(x.w*(talkZ?1-env*.18:1),x.s,talkZ?.012+env*.12:x==E_.shock?.07:x==E_.happy?.05:0);ball.scale.setScalar(.055*(1+.12*Math.sin(t*8)));cheek.forEach(q=>q.visible=false);
  const tint=q=>new T.Color(q).lerp(new T.Color(0xe8402a),hot*.62).lerp(new T.Color(0x5b9fe0),cold*.6);skin.color.copy(tint(0xc17a49));nose.material.color.copy(tint(0xb06838));scf.visible=!!s.scarf}
 // fumaça do bumbum
 S.updateMatrixWorld();const bw=body.localToWorld(V(0,.4,-.5));SM.forEach((q,j)=>{q.visible=k=='butt';if(!q.visible)return;const v=(h2(j,8)+t*.9)%1;q.position.set(bw.x+.12+(h2(j,9)-.5)*.3+.4*v,bw.y+v*2.0,bw.z+.5+(h2(j,3)-.5)*.2);q.scale.setScalar(.38+v*.95);q.material.color.set(v<.22?0xffa020:0xe0d4d0);q.material.opacity=.95*Math.sin(Math.PI*Math.min(1,v+.1))});
 if(N.visible){nl.intensity=tun?1:.5;N.position.y+=Math.sin(t*2.3)*.045;N.lookAt(cam.position.x*.6,cam.position.y,cam.position.z);N.rotation.z+=Math.sin(t*1.9)*.07;nb.forEach((q,j)=>{const v=talkN?.02+env*.075*(.5+.5*Math.sin(t*31+j*1.7)):.012;q.scale.set(.02,v,.012)});const q=(t*.43)%1<.04?.15:1;ne.forEach(m=>m.scale.y=.045*q)}
 R.render(S,cam);o.drawImage(R.domElement,0,0,W,H);
 const vg=o.createRadialGradient(W/2,H*.45,H*.3,W/2,H*.5,H*.72);vg.addColorStop(0,'rgba(5,3,25,0)');vg.addColorStop(1,'rgba(5,3,25,.42)');o.fillStyle=vg;o.fillRect(0,0,W,H);
 if(cover){txt(cover[0],W/2,1420,`900 ${cover[2]||140}px Poppins`,'#fff',30);txt(cover[1],W/2,1612,`900 ${cover[3]||150}px Poppins`,'#ffd23d',32);return}
 if(t<3.7)qbox(t,t<.3?mix(.9,1,ss(0,.3,t)):1-ss(3.5,3.7,t)*.999);
 const PL={3:['A TERRA POR DENTRO','#c9502a',.1],5:['12 KM DE FUNDO','#5a5470',1.0],7:['AR GROSSO FEITO SOPA','#c9720f',1.2],9:['SEM AR','#d81e3f',.2],11:['DE POLO A POLO','#2f6fb8',1.2],12:['POLO SUL','#2f7de0',.1],14:['CENTRO DA TERRA','#c9720f',.1],17:['POLO NORTE','#1f8a6a',.7],19:['SEGUE O ZÉ','#ff3d5a',1.1],20:['CONTA NOS COMENTÁRIOS','#ff3d5a',2.4]}[i];
 if(PL)pill(PL[0],270,pop(a-PL[2])*(s.conv?1+.03*Math.sin(t*7):1),PL[1],PL[0].length>17?54:PL[0].length>10?62:78);
 if(i==3)big(dots(Math.round(12742*ss(.9,2.6,a)))+' km',430,pop(a-.9));
 if(i==5)thermo(mix(15,180,ss(2.4,4.8,a)),pop(a-2.2));
 if(i==14){if(a<2.0)big('6.000 °C',430,pop(a-.6));else big('+ de '+dots(Math.round(28000*ss(2.0,4.2,a)))+' km/h',430,pop(a-2.0))}
 if(i==16){const m=Math.floor(38*ss(.25,.92,u));big(m+' min',900,pop(a-.3),'#fff',110,W/2+270)}
 if(glb&&i!=3){const pA=V(0,1.44,0).applyEuler(GG.rotation).add(GG.position),pB=V(0,-1.44,0).applyEuler(GG.rotation).add(GG.position);const kk=k=='gira'?pop(a-1.5):1;lab('POLO NORTE',pA.x+1.0,pA.y-.2,pA.z,kk,'#fff',0);lab('POLO SUL',pB.x+1.0,pB.y+.08,pB.z,kk,'#fff',20)}
 captions(i,t)};
window.shots=st;window.frames=D.frames;window.ready=true;
