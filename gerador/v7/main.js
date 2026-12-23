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
function qbox(a,k){o.save();o.translate(W/2,262);o.scale(k,k);o.shadowColor='rgba(5,3,25,.45)';o.shadowBlur=30;o.shadowOffsetY=10;o.fillStyle='#fff';o.beginPath();o.roundRect(-450,-118,900,300,48);o.fill();o.shadowColor='transparent';o.fillStyle='#ff3d5a';o.beginPath();o.roundRect(-255,-165,510,88,44);o.fill();o.textAlign='center';o.fillStyle='#fff';o.font='800 46px Poppins';o.fillText('PERGUNTA DO DIA',0,-104);o.fillStyle='#1c1440';o.font='900 64px Poppins';o.fillText('Dá pra voar de avião',0,28);o.fillText('em outros planetas?',0,122);o.restore()}
const canv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;return t};
const inst=(g,m,l,p)=>{const q=new T.InstancedMesh(g,m,l.length),d=new T.Object3D();l.forEach((e,i)=>{d.position.set(e[0],e[1],e[2]);d.scale.set(e[3],e[4]??e[3],e[5]??e[3]);d.rotation.set(e[6]||0,e[7]||0,e[8]||0);d.updateMatrix();q.setMatrixAt(i,d.matrix);if(e[9]!==undefined)q.setColorAt(i,new T.Color(e[9]))});q.castShadow=q.receiveShadow=true;q.frustumCulled=false;p.add(q);return q};
/* V7: aviao em outros planetas */
Object.assign(P,{stick:[[-.62,.92,.2],[-.26,.98,.52],[.62,.92,.2],[.26,.98,.52],0,0],up:[[-.72,1.35,0],[-.8,1.85,.1],[.72,1.35,0],[.8,1.85,.1],0,0],wing:[[-.74,1.05,0],[-1.08,1.05,0],[.74,1.05,0],[1.08,1.05,0],0,0]});
/* aviao */
const AV=new T.Group();S.add(AV);const PM=new T.Group();AV.add(PM);AV.add(Z);
const teal=M(0x12b5c9,.32),yel=M(0xffc62b,.38),redM=M(0xf0324a,.35),dk=M(0x2b2f52,.5),whi=M(0xf6f7ff,.35);
const prop=new T.Group(),disc=new T.Mesh(new T.CircleGeometry(.95,48),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.2,side:2,depthWrite:false}));
{const pf=[[.06,-2.15],[.2,-1.9],[.34,-1.3],[.52,-.6],[.6,0],[.6,.6],[.55,1.0],[.42,1.32],[.3,1.42],[0,1.42]].map(p=>new T.Vector2(...p));const g=new T.LatheGeometry(new T.SplineCurve(pf).getPoints(40),48);g.rotateX(Math.PI/2);const q=new T.Mesh(g,M(0x12b5c9,.32,{side:2}));q.position.y=.6;q.castShadow=q.receiveShadow=true;PM.add(q);
 for(const[z,r,m]of[[.98,.56,whi],[-.95,.43,whi],[-1.12,.39,redM]]){const t=new T.Mesh(new T.TorusGeometry(r,.05,12,48),m);t.position.set(0,.6,z);PM.add(t)}
 const ck=new T.Mesh(new T.TorusGeometry(.46,.075,14,48),dk);ck.rotation.x=Math.PI/2;ck.position.set(0,1.13,0);ck.castShadow=true;PM.add(ck);
 const ho=new T.Mesh(new T.CircleGeometry(.46,40),new T.MeshBasicMaterial({color:0x14162c}));ho.rotation.x=-Math.PI/2;ho.position.set(0,1.125,0);PM.add(ho);
 const ws=rb(new T.MeshStandardMaterial({color:0xbfe8ff,roughness:.05,transparent:true,opacity:.35}),.7,.3,.03,.012,0,1.3,.62,PM);ws.rotation.x=-.4;
 rb(yel,3.5,.1,.8,.045,0,.42,.2,PM);for(const x of[-1,1]){rb(redM,.34,.115,.82,.05,x*1.6,.42,.2,PM);const s=new T.Shape();for(let i=0;i<10;i++){const a=i/10*6.283+Math.PI/2,r=i%2?.11:.25;s[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}const t=new T.Mesh(new T.ShapeGeometry(s),whi);t.rotation.x=-Math.PI/2;t.position.set(x*1.12,.476,.2);PM.add(t)}
 rb(yel,1.5,.07,.42,.03,0,.72,-1.85,PM);rb(redM,.08,.8,.5,.035,0,1.1,-1.85,PM);
 for(const x of[-1,1]){link(cy(dk,PM),V(x*.3,.25,.65),V(x*.55,-.12,.75),.05);const w=cy(dk,PM);w.scale.set(.24,.16,.24);w.rotation.z=Math.PI/2;w.position.set(x*.58,-.18,.75);const c=cy(whi,PM);c.scale.set(.1,.18,.1);c.rotation.z=Math.PI/2;c.position.copy(w.position)}
 for(const x of[-1,1])for(let k=0;k<3;k++){const e=cy(M(0x8a90a8,.3,{metalness:.7}),PM);e.scale.set(.05,.16,.05);e.position.set(x*.52,.72,.85+k*.14);e.rotation.z=x*-1.1}
 prop.position.set(0,.6,1.55);PM.add(prop);for(const a of[0,Math.PI/2]){const b=rb(dk,.15,1.85,.045,.02,0,0,0,prop);b.rotation.z=a}prop.add(disc);const cn=new T.Mesh(new T.ConeGeometry(.17,.34,24),redM);cn.rotation.x=Math.PI/2;cn.position.z=.14;prop.add(cn)}
/* asas de braco */
const fm=[M(0xffffff,.6),M(0xffd23d,.6),M(0x3fd6e8,.6)];const WG=[-1,1].map(s=>{const g=new T.Group();Z.add(g);const f=[...Array(20)].map((_,j)=>{const q=el(fm[j<10?(j%2?0:2):1],0,0,0,.13,.42,.035,g);return q});return{s,g,f,b:cy(M(0xc98a4a,.7),g)}});
function wings(k){WG.forEach((w,i)=>{w.g.visible=k>0;if(k<=0)return;const A=AR[i],a=A.sh.position,h=A.h.position,d=h.clone().sub(a),tip=a.clone().addScaledVector(d,1+.62*k);link(w.b,a,tip,.035);w.f.forEach((q,j)=>{const r=j<10?0:1,u=(j%10+.5)/10,p=a.clone().lerp(tip,.08+u*.95);const L_=(r?.24:.3+.2*Math.sin(u*2.6))*k,dr=V(w.s*(.12+u*.75),-1,-.18).normalize();q.scale.set(.095,L_,.03);q.position.copy(p).addScaledVector(dr,L_*.82);q.position.z-=.07-r*.06;q.quaternion.setFromUnitVectors(UP,dr)})})}
/* terreno que rola sem fim */
const LZ=36;function road(p,fn,colf,rough=.95,o={}){const g=new T.PlaneGeometry(44,LZ,110,90);g.rotateX(-Math.PI/2);const a=g.attributes.position,C=[],n=a.count,H=new Float32Array(n);for(let i=0;i<n;i++){const x=a.getX(i),z=a.getZ(i),an=z/LZ*6.283,c=Math.cos(an)*5.7,s=Math.sin(an)*5.7;H[i]=fn(x,z,(f,o2=4,e=0)=>fb(x*f+31+e,c*f+17,s*f+9+e,o2));a.setY(i,H[i]);const k=colf(x,H[i],(f)=>fb(x*f+3,c*f+1,s*f+5,3));C.push(k.r,k.g,k.b)}g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.computeVertexNormals();
 const nn=g.attributes.normal;for(let x=0;x<=110;x++){const u=x,v=90*111+x;for(const ax of['X','Y','Z']){const m=(nn['get'+ax](u)+nn['get'+ax](v))/2;nn['set'+ax](u,m);nn['set'+ax](v,m)}}
 const m=new T.MeshStandardMaterial({vertexColors:true,roughness:rough,...o}),G=new T.Group();p.add(G);const T_=[];for(let k=-2;k<=1;k++){const h=new T.Group();h.position.z=k*LZ;const q=new T.Mesh(g,m);q.receiveShadow=true;q.frustumCulled=false;h.add(q);G.add(h);T_.push(h)}G.userData.T=T_;return G}
const pedras=(G,cols,n,seed,mn=2.6)=>{const l=[];for(let i=0;i<n;i++){const s=.12+.55*h2(i,seed)**2.5;l.push([(i%2?1:-1)*(mn+h2(i,seed+1)*9),s*.3,(h2(i,seed+2)-.5)*LZ,s*1.2,s*.85,s,i,i*2,i*3,cols[i%cols.length]])}const g=new T.DodecahedronGeometry(1,1),a=g.attributes.position;for(let j=0;j<a.count;j++){const k=.72+.55*fb(a.getX(j)*1.5+4,a.getY(j)*1.5,a.getZ(j)*1.5);a.setXYZ(j,a.getX(j)*k,a.getY(j)*k,a.getZ(j)*k)}g.computeVertexNormals();G.userData.T.forEach(h=>inst(g,M(0xffffff,.95),l,h))};
const pista=(G,c,w=3.6)=>G.userData.T.forEach(h=>{const q=new T.Mesh(new T.PlaneGeometry(w,LZ),M(c,.9));q.rotation.x=-Math.PI/2;q.position.y=.03;q.receiveShadow=true;h.add(q);const l=[];for(let i=0;i<12;i++)l.push([0,.045,(i-5.5)*3,.22,.02,1.4]);for(let i=0;i<36;i++)for(const s of[-1,1])l.push([s*(w/2-.12),.045,(i-17.5),.12,.02,.55]);inst(BG,M(0xfff3d8,.8),l,h)});
const mts=(p,cols,n,seed,hh=5,sn)=>{for(let i=0;i<n;i++){const g=new T.ConeGeometry(3+h2(i,seed)*4,hh*(.5+h2(i,seed+1)),9,6),a=g.attributes.position;for(let j=0;j<a.count;j++){const k=.8+.45*fb(a.getX(j)*.5+i*7,a.getY(j)*.6,a.getZ(j)*.5);a.setX(j,a.getX(j)*k);a.setZ(j,a.getZ(j)*k)}g.computeVertexNormals();const q=new T.Mesh(g,M(cols[i%cols.length],.95,{flatShading:true}));q.position.set((i/(n-1)-.5)*46,.6,-27-h2(i,seed+3)*9);p.add(q)}};
const C3=(...c)=>c.map(x=>new T.Color(x)),lc=(K,v)=>{v=cl(v,0,.999)*(K.length-1);const j=Math.floor(v);return K[j].clone().lerp(K[j+1],v-j)};
/* Marte */
const Ma=mk('mars');const mk1=C3(0x7a2f1c,0xb34a26,0xd46a38,0xe89058);const mR=road(Ma,(x,z,n)=>{const f=ss(1.9,5,Math.abs(x));return (n(.35)-.45)*3.2*f+(n(1.6,3,5)-.45)*.35*f},(x,y,n)=>lc(mk1,.42+y*.22+(n(1.2)-.45)*1.3));pista(mR,0x8a4a38);pedras(mR,[0x8a3a22,0xb5552e,0x6a2a1c],70,3);mts(Ma,[0xa8482a,0xc05c34,0x8e3a24],9,5,7);
/* penhasco */
const Pe=mk('penh');{const G=new T.Group();Pe.add(G);const g=new T.PlaneGeometry(44,40,130,110);g.rotateX(-Math.PI/2);const a=g.attributes.position,C=[];for(let i=0;i<a.count;i++){const x=a.getX(i),z=a.getZ(i)-20,f=ss(1.9,5,Math.abs(x));let y=((fb(x*.35+3,z*.35+7,2)-.45)*3+(fb(x*1.6,z*1.6,5,3)-.45)*.35)*f*ss(0,-2.5,z);a.setY(i,y);a.setZ(i,z+(z>-.5?(fb(x*.9+4,1,1)-.5)*.9:0));const k=lc(mk1,.45+y*.22+(fb(x*1.2,z*1.2,3,3)-.45)*1.3);C.push(k.r,k.g,k.b)}g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.computeVertexNormals();const q=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.95}));q.receiveShadow=true;G.add(q);
 const w=new T.PlaneGeometry(44,14,160,70),b=w.attributes.position,D2=[];for(let i=0;i<b.count;i++){const x=b.getX(i),y=b.getY(i)-7,e=(fb(x*.9+4,1,1)-.5)*.9,n=fb(x*.8,y*.35,3,5)-.45;b.setY(i,y);b.setZ(i,e+n*2.2*ss(0,-1.2,y)-.0);const k=lc(mk1,.35+.4*Math.sin(y*2.6+n*4)*.6+n);D2.push(k.r,k.g,k.b)}w.setAttribute('color',new T.Float32BufferAttribute(D2,3));w.computeVertexNormals();const r=new T.Mesh(w,new T.MeshStandardMaterial({vertexColors:true,roughness:.95,side:2}));r.receiveShadow=true;G.add(r);
 const rn=new T.Mesh(new T.PlaneGeometry(3.6,30),M(0x8a4a38,.9));rn.rotation.x=-Math.PI/2;rn.position.set(0,.03,-15.3);rn.receiveShadow=true;G.add(rn);const l=[];for(let i=0;i<9;i++)l.push([0,.045,-1.6-i*3,.22,.02,1.4]);inst(BG,M(0xfff3d8,.8),l,G);mts(Pe,[0xa8482a,0xc05c34,0x8e3a24],9,5,7);
 const pg=new T.Group();pg.visible=false;G.add(pg);link(cy(whi,pg),V(0,0,0),V(0,1.2,0),.05);const sg=rb(yel,.95,.6,.06,.03,0,1.35,.03,pg);sg.rotation.z=.12;const ar=rb(dk,.1,.32,.02,.008,0,1.42,.075,pg);ar.rotation.z=.12;el(dk,.025,1.17,.075,.06,.06,.02,pg)}
/* Venus */
const Ve=mk('venus');const vk=C3(0x2a1a14,0x4a2c1c,0x6e4422,0x93602c);const vR=road(Ve,(x,z,n)=>{const f=ss(1.9,4.5,Math.abs(x));return (n(.4)-.47)*2.4*f+(n(1.8,3,5)-.45)*.3*f},(x,y,n)=>{const c=lc(vk,.45+y*.3+(n(1.3)-.45)*1.2),e=Math.exp(-Math.pow((n(.55)-.45)/.016,2))*ss(2.1,3.2,Math.abs(x));return c.lerp(new T.Color(6,1.7,.12),e)},.8);pista(vR,0x3a2620);pedras(vR,[0x4a2c1c,0x6e4422,0x2a1a14],60,13);
const vul=[[-7,-21,5.2],[8,-26,6.5],[1.5,-33,5]].map(([x,z,h])=>{const g=new T.LatheGeometry([[h*1.15,0],[h*.6,h*.4],[h*.27,h*.85],[h*.2,h],[h*.13,h*.93],[0,h*.9]].map(p=>new T.Vector2(...p)),40),a=g.attributes.position;for(let j=0;j<a.count;j++){const k=.86+.3*fb(a.getX(j)*.7+x,a.getY(j)*.7,a.getZ(j)*.7);a.setX(j,a.getX(j)*k);a.setZ(j,a.getZ(j)*k)}g.computeVertexNormals();const q=new T.Mesh(g,M(0x5a3218,.95,{side:2}));q.position.set(x,-.3,z);Ve.add(q);return glow(0xff7a20,h*1.3,Ve,x,h*.95,z+.5,.95)});
const puff=(p,n,cols)=>[...Array(n)].map((_,i)=>{const g=new T.Group();p.add(g);g.userData.m=M(cols[i%cols.length],1);for(let k=0;k<5;k++){const s=.35+.5*h2(i,k+20);el(g.userData.m,(k-2)*.5,(h2(i,k+30)-.5)*.3,(h2(i,k+40)-.5)*.5,s*1.1,s*.72,s*.8,g).castShadow=false}return g});
const vc=puff(Ve,14,[0xffdf90,0xf2bc58,0xffe9b4]);
/* Jupiter */
const Ju=mk('jup');const jc=puff(Ju,46,[0xfff0d8,0xe8a468,0xc8683c,0xf8d2a0]);
const strk=[...Array(50)].map(()=>{const q=new T.Mesh(BG,new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.5}));Ju.add(q);return q});
const son=new T.Group();Ju.add(son);{const gd=M(0xd9a441,.3,{metalness:.6}),sv=M(0xc8ccd8,.3,{metalness:.5});el(sv,0,0,0,.42,.34,.42,son);tor(gd,.42,.06,0,son);const c=new T.Mesh(new T.ConeGeometry(.44,.4,32),gd);c.rotation.x=Math.PI;c.position.y=-.24;son.add(c);const g=new T.SphereGeometry(1.0,24,12,0,6.283,0,1.35);const col=[],p=g.attributes.position;for(let i=0;i<p.count;i++){const a=Math.atan2(p.getZ(i),p.getX(i)),k=Math.floor((a+3.1416)/6.283*12+.01)%2?new T.Color(0xff5a48):new T.Color(0xffffff);col.push(k.r,k.g,k.b)}g.setAttribute('color',new T.Float32BufferAttribute(col,3));const q=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,side:2,roughness:.8}));q.scale.y=.75;q.position.y=1.35;son.add(q);for(let i=0;i<8;i++){const a=i/8*6.283;link(cy(whi,son),V(Math.cos(a)*.3,.2,Math.sin(a)*.3),V(Math.cos(a)*.97,1.5,Math.sin(a)*.97),.012)}}
/* Tita */
const Ti=mk('tita');const tk_=C3(0x33233f,0x5c3a50,0x8a5a62,0xc09a86);const tR=road(Ti,(x,z,n)=>{const x0=1.6*Math.sin(z/LZ*6.283),f=ss(1.5,4,Math.abs(x-x0));return .14+f*((n(.33)-.53)*4.2)+(n(1.7,3,5)-.45)*.16},(x,y,n)=>lc(tk_,.38+y*.35+(n(1.4)-.45)*.9));pedras(tR,[0xe8d8c8,0xc8a890,0xf4ece4],46,33,2.2);
{const q=new T.Mesh(new T.PlaneGeometry(60,130),M(0x2f6f86,.1,{metalness:.35,emissive:0x123a4a,emissiveIntensity:.5}));q.rotation.x=-Math.PI/2;q.position.set(0,.0,-40);q.receiveShadow=true;Ti.add(q)}mts(Ti,[0x5c3a56,0x74485e,0x4a2e50],9,25,6);
const tc=puff(Ti,10,[0xffc890,0xf0a070]);
const duck=new T.Group();S.add(duck);{const y=M(0xffd21f,.35,{emissive:0x7a5a00,emissiveIntensity:.35}),r=M(0xff7a1a,.4);el(y,0,.1,0,.2,.13,.14,duck);el(y,.12,.29,0,.1,.1,.095,duck);el(r,.23,.28,0,.055,.025,.05,duck);el(pu,.17,.33,.075,.016,.016,.01,duck);const q=new T.Mesh(new T.ConeGeometry(.07,.16,12),y);q.position.set(-.19,.17,0);q.rotation.z=.9;duck.add(q)}
const SM=[...Array(30)].map(()=>{const q=new T.Sprite(new T.SpriteMaterial({map:glowT,transparent:true,depthWrite:false}));S.add(q);return q});
const pen=[...Array(14)].map((_,j)=>{const q=el(fm[j%3],0,0,0,.05,.17,.015,S);return q});
const CF={mars:[0xc98660,0xf6cfa6,0,0,0xffe8c8,3.0,-3.4,6.5,5,0xffe0c0,0x9a4a2a,.95,.28,[0xecbd92,16,44]],
venus:[0xd88a1c,0xffd45c,0,0,0xffe6a0,2.6,3.4,6,5,0xffe08a,0xb0481a,1.05,.22,[0xf6bd48,12,40]],
jup:[0x9a5a48,0xffe2b8,0,0,0xfff0d8,2.9,-3.2,7,5,0xfff0dc,0xd08050,1.15,.3,[0xf6cfa0,10,34]],
fundo:[0x2a1026,0x7a3028,0,0,0xffb880,2.2,-3.2,6,5,0xf0a080,0x5a1c24,.95,.2,[0x5a2426,7,24]],
tita:[0x5a3a86,0xffb878,0,0,0xffe2b0,2.8,-3.6,5.5,5,0xffd0a8,0x5a4a7a,1.0,.3,[0xe8a07c,14,46]]};
CF.penh=CF.mars;
const E_={happy:{b:.012,r:.0,w:.16,s:.055,e:1},smug:{b:-.01,r:.12,w:.14,s:.05,e:.86},shock:{b:.05,r:.1,w:.1,s:-.01,e:1.13},worry:{b:.03,r:-.38,w:.12,s:-.05,e:1.05},flat:{b:-.025,r:0,w:.1,s:-.004,e:.72},angry:{b:-.03,r:.42,w:.13,s:-.02,e:.92}};

/* av: x,y,z,ry  v: velocidade  hl: olhar */
const SH=[
{s:'mars',k:'corre',v:16,c:[1.2,2.5,9.0,.1,1.85,0],d:[.8,2.1,7.6,.1,1.85,0],p:'stick',x:'shock',ry:-.42,nN:1,g:1},
{s:'mars',v:16,c:[-1.0,2.9,7.4,.25,2.4,0],d:[-.6,2.8,6.9,.25,2.4,0],p:'stick',x:'worry',ry:.35,N:[1.2,2.6,.3,.9],g:1,look:[.6,.1]},
{s:'mars',v:18,c:[.4,3.3,4.6,0,2.0,0],d:[.1,3.0,3.8,0,2.05,0],p:'up',x:'shock',ry:-.15,nN:1,g:1},
{s:'mars',k:'velo',v:30,c:[3.0,1.5,8.8,-.35,1.95,0],d:[2.0,1.4,7.9,-.35,1.95,0],p:'stick',x:'angry',ry:-.5,nN:1,g:1},
{s:'penh',k:'cai',c:[1.6,.7,9.6,0,1.0,.4],d:[1.2,1.0,8.8,0,.8,.6],p:'up',x:'shock',ry:0,nN:1},
{s:'venus',k:'parte',v:9,c:[-1.8,1.7,8.8,-.2,1.9,0],d:[-1.1,1.4,8.0,-.2,2.2,0],p:'stick',x:'worry',ry:.45,N:[.98,3.3,.1,.9],g:1},
{s:'venus',k:'voa',v:9,c:[.8,2.0,8.0,0,2.9,0],d:[.2,2.3,7.0,0,2.9,0],p:'up',x:'happy',ry:-.35,nN:1,y:1.5},
{s:'venus',k:'quente',v:9,c:[-1.2,5.0,8.2,.1,2.75,0],d:[-.6,4.8,7.4,.1,2.85,0],p:'stick',x:'worry',ry:.3,N:[1.15,3.9,.1,.9],y:1.0,hot:.55,look:[-.3,-.8]},
{s:'venus',k:'fuma',v:9,c:[.5,3.5,5.4,0,3.05,0],d:[.2,3.4,4.6,0,3.1,0],p:'cheeks',x:'shock',ry:-.2,nN:1,y:1.0,hot:.85},
{s:'venus',k:'apaga',v:6,c:[1.8,2.0,8.0,.15,2.3,.2],d:[1.0,1.9,6.6,.1,2.1,.2],p:'stick',x:'worry',ry:-.38,N:[1.15,3.6,.1,.9],y:1.0,hot:.6,look:[0,-.7]},
{s:'venus',k:'apaga',v:6,c:[-.5,2.9,5.6,0,2.5,0],d:[-.2,2.7,4.8,0,2.4,0],p:'up',x:'angry',ry:.2,nN:1,y:.7,hot:.7},
{s:'jup',k:'chega',v:6,c:[-1.4,2.6,8.2,0,1.7,0],d:[-.7,2.4,7.2,0,1.75,0],p:'stick',x:'happy',ry:.35,nN:1},
{s:'jup',k:'vento',v:20,c:[.9,2.0,8.6,0,1.75,0],d:[.3,2.1,7.2,0,1.8,0],p:'up',x:'shock',ry:-.3,N:[1.0,2.8,0,.85]},
{s:'jup',k:'aperta',v:7,c:[-.4,2.6,6.0,0,1.8,0],d:[0,2.4,5.0,0,1.75,0],p:'cheeks',x:'shock',ry:.15,nN:1,q:[0,.55]},
{s:'jup',k:'sonda',v:7,c:[.8,2.0,8.6,0,1.9,0],d:[.3,2.2,7.8,0,1.9,0],p:'stick',x:'worry',ry:-.3,nN:1,q:[.55,.8],look:[.7,.5]},
{s:'jup',k:'aperta',v:7,c:[.3,2.4,4.9,0,1.75,0],d:[.1,2.3,4.2,0,1.75,0],p:'up',x:'angry',ry:.1,nN:1,q:[.8,1]},
{s:'tita',k:'veste',v:0,c:[-1.2,2.0,8.0,.1,1.5,0],d:[-.5,1.8,6.8,.1,1.45,0],p:'wing',x:'smug',np:1,N:[.98,2.6,.2,.95],w:1},
{s:'tita',k:'plana',v:7,c:[.9,1.5,8.2,0,2.5,0],d:[.3,2.0,7.0,0,2.5,0],p:'wing',x:'happy',np:1,nN:1,w:1,y:1.35},
{s:'tita',k:'plana',v:8,c:[-2.2,4.6,7.6,.1,2.3,0],d:[-1.2,4.0,7.2,.1,2.3,0],p:'wing',x:'happy',np:1,w:1,y:1.35,nN:1},
{s:'tita',k:'doido',v:11,c:[.3,2.3,7.8,0,2.2,0],d:[0,2.2,6.6,0,2.2,0],p:'wing',x:'shock',np:1,nN:1,w:1,y:1.1},
{s:'tita',k:'fim',v:0,c:[.5,2.4,6.2,.05,1.5,0],d:[0,2.0,7.2,.05,1.55,0],p:'wing',x:'happy',np:1,w:1,N:[.98,2.5,.1,.9]}];
const st=L.map((l,i)=>i?l.t-.12:0);st.push(D.frames/D.fps);
function thermo(v,k){if(k<=0)return;o.save();o.translate(125,840);o.scale(k,k);const f=cl(v/260+.12),h=430;o.fillStyle='#fff';o.strokeStyle='#0a0722';o.lineWidth=12;o.beginPath();o.roundRect(-38,-h/2-38,76,h+76,38);o.stroke();o.fill();o.beginPath();o.arc(0,h/2+40,62,0,7);o.stroke();o.fill();o.fillRect(-38,h/2-40,76,60);o.fillStyle='#dcdcea';o.beginPath();o.roundRect(-18,-h/2-16,36,h+20,18);o.fill();o.fillStyle=v>110?'#ff3d2a':'#ff9a1f';o.beginPath();o.arc(0,h/2+40,44,0,7);o.fill();o.beginPath();o.roundRect(-18,h/2-h*f,36,h*f+40,18);o.fill();o.restore();o.save();o.translate(150,1200);o.scale(k,k);txt(Math.round(v)+' °C',0,0,'900 62px Poppins','#fff',18);o.restore()}
const big=(s,y,k,c='#ffd23d',fs=84,x=W/2)=>{if(k<=0)return;o.save();o.translate(x,y);o.scale(k,k);txt(s,0,0,`900 ${fs}px Poppins`,c,20);o.restore()};
const dots=n=>String(n).replace(/\B(?=(\d{3})+$)/g,'.');

function gauge(v,need,k,x=205,y=530){if(k<=0)return;const r=150,a=q=>Math.PI*(.8+1.4*cl(q));o.save();o.translate(x,y);o.scale(k,k);o.fillStyle='#fff';o.strokeStyle='#0a0722';o.lineWidth=14;o.beginPath();o.arc(0,0,r,0,7);o.fill();o.stroke();o.lineWidth=24;o.strokeStyle='#dcdcea';o.beginPath();o.arc(0,0,r-32,a(0),a(1));o.stroke();o.strokeStyle='#1fc07a';o.beginPath();o.arc(0,0,r-32,a(need/1400),a(1));o.stroke();const q=a(v/1400);o.strokeStyle='#ff3d5a';o.lineWidth=14;o.lineCap='round';o.beginPath();o.moveTo(0,0);o.lineTo(Math.cos(q)*(r-38),Math.sin(q)*(r-38));o.stroke();o.fillStyle='#0a0722';o.beginPath();o.arc(0,0,18,0,7);o.fill();txt(dots(Math.round(v)),0,r+72,'900 72px Poppins','#fff',18);txt('km/h',0,r+126,'800 46px Poppins','#fff',14);o.restore()}
/* FRAME */
window.draw=(f,cover)=>{const t=f/D.fps;let i=0;while(i<SH.length-1&&t>=st[i+1])i++;const s=SH[i],a=t-st[i],du=st[i+1]-st[i],u=cl(a/du),k=s.k,sc=s.s,env=(D.env[f]||0)*.6+(D.env[f+1]||0)*.4,e=u*(1.6-.6*u);
 for(const n in sets)sets[n].visible=n==sc;const talkZ=L[i].w=='z'&&t>=L[i].t-.03&&t<L[i].t+L[i].d,talkN=L[i].w=='n'&&t>=L[i].t-.03&&t<L[i].t+L[i].d;
 const cp=s.c.map((v,j)=>mix(v,s.d[j],e)),po=V(cp[0],cp[1],cp[2]),lo=V(cp[3],cp[4],cp[5]);po.sub(lo).multiplyScalar(1.2).add(lo);po.lerp(lo,.14*Math.exp(-a*7));
 const sk=(s.g&&sc=='mars'?.018:0)+(k=='velo'?.02:0)+(k=='vento'?.03:0)+(k=='aperta'?.015:0)+(k=='doido'?.012:0)+(k=='cai'&&a>1.15?.02:0)+(k=='fim'?.09*Math.exp(-a*5):0);po.x+=Math.sin(t*61)*sk+Math.sin(t*.9)*.02;po.y+=Math.cos(t*53)*sk;cam.position.copy(po);cam.lookAt(lo);cam.updateMatrixWorld();sky.position.copy(cam.position);
 let c=CF[sc].slice();const dp=k=='sonda'?.35+.4*u:i==15?.85:i==13?.3*u:0;if(dp){const B=CF.fundo;c=c.map((v,j)=>[0,1,4,9,10].includes(j)?cc(v,B[j],dp):j==13?[cc(v[0],B[13][0],dp),mix(v[1],B[13][1],dp),mix(v[2],B[13][2],dp)]:mix(v,B[j],dp))}
 U.a.value.set(c[0]);U.b.value.set(c[1]);U.s.value=c[2];U.n.value=c[3];U.t.value=t;U.be.value=0;key.color.set(c[4]);key.intensity=c[5];key.position.set(c[6],c[7]+(s.y||0),c[8]);key.target.position.set(0,1+(s.y||0),0);hemi.color.set(c[9]);hemi.groundColor.set(c[10]);hemi.intensity=c[11];S.environmentIntensity=c[12];S.fog=new T.Fog(c[13][0],c[13][1],c[13][2]);rim.color.set(c[1]);rim.intensity=1.5;lamp.intensity=.35;nl.intensity=0;
 const of=q=>q-Math.floor(q/LZ)*LZ;const tt=k=='parte'?a*a*1.4:t*(s.v||0);for(const[n,R_]of[['mars',mR],['venus',vR],['tita',tR]])if(n==sc)R_.position.z=(s.v?-of(tt):0);
 vul.forEach((q,j)=>q.material.opacity=.7+.25*Math.sin(t*3+j*2));
 vc.forEach((g,j)=>{const w=26,x=((h2(j,1)*w+t*.7)%w)-w/2;g.position.set(x,7.2+h2(j,2)*3.4,-9-h2(j,3)*12);g.scale.setScalar(1.9+h2(j,4)*1.6)});
 tc.forEach((g,j)=>{const w=30,x=((h2(j,1)*w+t*.4)%w)-w/2;g.position.set(x,8+h2(j,2)*4,-14-h2(j,3)*10);g.scale.set(2.6,1.0,1.6)});
 const wd=k=='vento';if(sc=='jup'){jc.forEach((g,j)=>{const lay=j%5;let x=(h2(j,1)-.5)*26,y=lay<3?-1.6-h2(j,2)*2.6:4.4+h2(j,2)*4,z=-2-h2(j,3)*20;if(wd){x=((h2(j,1)*26+t*24)%26)-13;}else z=((h2(j,3)*24-t*s.v)%24+24)%24-22;if(k!='chega'&&!wd){y=((h2(j,2)*14+t*3.2)%14)-6;if(Math.abs(x)<6)z=Math.min(z,-3.5-(j%4))}if(lay<3&&z>-1.5)y=Math.min(y,-2.4);if(lay>=3&&z>-3)y+=3;g.position.set(x,y,z);const q=1.1+h2(j,4)*1.5;g.scale.set(q*(wd?2:1.25),q*(wd?.55:.85),q)});
  strk.forEach((q,j)=>{q.visible=wd||k!='chega';if(wd){q.scale.set(1.6+h2(j,5),.018,.018);q.position.set(((h2(j,1)*16+t*30)%16)-8,-1+h2(j,2)*6.5,1.5-h2(j,3)*4)}else{q.scale.set(.015,.9,.015);q.position.set((h2(j,1)-.5)*7,((h2(j,2)*9+t*7)%9)-2.5,.8-h2(j,3)*4)}q.material.opacity=.45});
  son.visible=k=='sonda';if(son.visible){son.position.set(1.05+Math.sin(t*1.3)*.08,mix(3.3,2.6,u),-.9);son.rotation.z=Math.sin(t*1.7)*.12}}
 duck.visible=k=='chega';if(duck.visible){duck.position.set(-1.15,2.75+Math.sin(t*3)*.05,-.9);duck.rotation.set(0,-.5,Math.sin(t*2)*.1);jc[1].position.set(-1.35,2.5,-1.1);jc[1].scale.set(.6,.42,.6);duck.scale.setScalar(.95)}
 /* aviao */
 const np=!!s.np;PM.visible=!np;AV.position.set(0,np?0:.42,0);AV.rotation.set(0,s.ry||0,0);AV.scale.setScalar(1);PM.scale.setScalar(1);Z.scale.setScalar(1);Z.position.set(0,np?0:.42,0);Z.rotation.set(0,0,0);
 const bmp=Math.abs(Math.sin(t*17))*.05;if(s.g)AV.position.y+=bmp;
 const off=k=='apaga'?(i==9?ss(.1,.8,a):1):0;prop.rotation.z=off>=1?.5:(k=='parte'?a*a*9:t*47);if(i==9&&off<1)prop.rotation.z=t*47*(1-off)+.5*off;disc.visible=off<.5;
 if(k=='corre'){AV.position.z=mix(-1.2,0,e);AV.rotation.x=-.05-Math.max(0,Math.sin(t*5))*.1}
 if(k=='velo'){AV.rotation.x=-.07;AV.rotation.z=Math.sin(t*23)*.015}
 if(k=='cai'){const h=cl(a/.5);AV.position.z=mix(-9,1.15,h*(2-h));if(a>1.05){const w=a-1.05;AV.position.y=.42-4.9*w*w*1.6;AV.rotation.x=w*1.0}else if(a>.5)AV.position.y=.42+Math.sin(a*30)*.02}
 if(k=='parte'){const lf=ss(.55,.95,u);AV.position.y+=lf*1.3-bmp*lf;AV.rotation.x=-.22*ss(.5,.7,u);}
 if(sc=='venus'&&k!='parte'){AV.position.y=.42+s.y+Math.sin(t*2)*.08;AV.rotation.z=Math.sin(t*1.5)*.07;if(k=='voa')AV.rotation.z=Math.sin(t*4)*.18;if(k=='apaga'){AV.position.y-=i==9?u*.5:0;AV.rotation.x=.1+.1*Math.sin(t*3);AV.rotation.z=Math.sin(t*3.4)*.14}}
 if(sc=='jup'){AV.position.y=.3+Math.sin(t*2)*.1;AV.rotation.z=Math.sin(t*1.6)*.08;if(wd){AV.rotation.z=.28+Math.sin(t*9)*.12;AV.rotation.y=s.ry+Math.sin(t*5)*.2;AV.position.x=Math.sin(t*6)*.15}if(s.q){const q=mix(s.q[0],s.q[1],ss(.1,.8,u)),j=Math.sin(t*40)*.012*q;PM.scale.set(1-.42*q+j,1-.2*q-j,1-.45*q+j);Z.position.y=.42-.1*q;Z.scale.set(1-.05*q,1-.04*q,1)}}
 const fly=sc=='tita'&&s.y;const fw=Math.sin(t*(k=='doido'?15:6.2));
 if(sc=='tita'){const g0=.16;AV.position.y=g0;if(fly){AV.position.y=s.y+fw*-.1+.1;AV.rotation.x=.42;AV.rotation.z=Math.sin(t*1.7)*.12;if(k=='doido'){AV.position.x=Math.sin(t*4)*.28;AV.position.y=s.y+Math.sin(t*5.3)*.25-ss(.85,1,u)*1.6;AV.rotation.z=Math.sin(t*4.4)*.42;AV.rotation.x=.3+Math.sin(t*3.1)*.2}}else if(k=='veste'){const w=a-du*.66;if(w>0)AV.position.y+=Math.max(0,Math.sin(w*5))*.25}}
 const wk=k=='veste'?pop((a-du*.66)*.7):s.w||0;
 N.visible=!s.nN;if(N.visible){N.position.set(s.N[0],s.N[1],s.N[2]);N.scale.setScalar(s.N[3])}
 /* ze */
 {const hot=(s.hot||0)*(k=='quente'?ss(.2,.8,u):1);let x=E_[s.x],p=P[s.p];
  if(k=='cai')x=a<.5?E_.angry:E_.shock;if(k=='cai'&&a<.5)p=P.stick;if(k=='chega'&&a>.9){x=E_.worry;p=P.shrug}if(k=='parte'&&u>.6)x=E_.shock;if(k=='veste'){if(wk<=0){p=u<.3?P.hips:P.idle;x=E_.worry}else x=E_.happy}if(k=='fim'&&a<.75)p=P.cheeks;if(i==19&&a>1.6)x=E_.happy;if(i==0&&a<.25)x=E_.angry;
  const en=ss(0,.16,a);p=p.map((q,j)=>Array.isArray(q)?q.map((v,m)=>mix(P.idle[j][m],v,.35+.65*en)):q);
  if(s.p=='wing'&&(wk>0)){const w=fly?fw:Math.sin(t*9)*.7;p=p.map((q,j)=>j==0||j==2?[q[0]*(1-.05*Math.abs(w)),q[1]+.2*w+.05,q[2]]:j==1||j==3?[q[0]*(1-.13*Math.abs(w)),q[1]+.52*w+.1,q[2]]:q)}
  if(s.p=='up'){const w=Math.sin(t*13)*.09;p=p.map((q,j)=>j==1?[q[0],q[1]+w,q[2]]:j==3?[q[0],q[1]-w,q[2]]:q)}
  arms(p,t,false);wings(wk);const br=Math.sin(t*2.4)*.008;body.scale.set(1-br*.5,1+br,1);HD.position.y=1.72+br*1.5+(talkZ?env*.03:0);
  let lk=s.look||[0,0];if(k=='cai')lk=a>.5&&a<1.05?[0,-1]:[0,.4];if(k=='chega')lk=[Math.sin(a*4)*.9,-.6];if(k=='veste')lk=wk>0?[Math.sin(t*5)*.8,0]:[.7,.3];if(k=='doido')lk=a>1?[0,0]:[Math.sin(t*9),-.5];if(i==18)lk=[.6,.2];
  HD.rotation.set(-lk[1]*.22+(talkZ?Math.sin(t*6)*.025:0)-(fly?.34:0),lk[0]*.42+Math.sin(t*1.1)*.03,Math.sin(t*1.7)*.03+(k=='fim'&&a<1?Math.sin(t*14)*.1*(1-a):0));
  LG.forEach(l=>{l.a.visible=l.b.visible=np;const z=fly?Math.sin(t*7+l.s*1.57)*.14-.1:0,w=fly?.05:0;link(l.a,V(l.s*.18,.5,0),V(l.s*(.2+w),.16,.02+z),.145);l.b.position.set(l.s*(.21+w),.09,.07+z);l.b.rotation.x=fly?.5+z:0});
  const bl=(t*.37+.13)%1<.045||(t*.61+.4)%1<.03?.1:1;eyes.forEach(([g,q])=>{g.scale.y=x.e*bl;g.scale.x=mix(1,x.e,.5);q.position.set(lk[0]*.045,lk[1]*.045,0)});brows.forEach((q,j)=>{const m=j?1:-1;q.position.y=.215+x.b+(talkZ?env*.012:0);q.rotation.z=Math.PI/2+m*x.r});
  mouth(x.w*(talkZ?1-env*.18:1),x.s,talkZ?.012+env*.12:x==E_.shock?.07:x==E_.happy?.05:0);ball.scale.setScalar(.055*(1+.12*Math.sin(t*8)));cheek.forEach(q=>q.visible=false);
  const tint=q=>new T.Color(q).lerp(new T.Color(0xe8402a),hot*.62);skin.color.copy(tint(0xc17a49));nose.material.color.copy(tint(0xb06838));scf.visible=!np}
 /* fumaca */
 S.updateMatrixWorld();const sm=k=='fuma'?1:k=='corre'||k=='velo'||i==2?2:k=='apaga'?3:0;SM.forEach((q,j)=>{q.visible=!!sm;if(!sm)return;const v=(h2(j,8)+t*(sm==2?1.5:.8))%1;const b=sm==1?HD.localToWorld(V((h2(j,9)-.5)*.9,.35,-.1)):PM.localToWorld(V((h2(j,9)-.5)*.4,sm==2?.0:.95,sm==2?-.4:1.15));
  if(sm==2)q.position.set(b.x+(h2(j,3)-.5)*1.4*v,b.y-.15+v*.7,b.z-v*4.2);else q.position.set(b.x+(h2(j,3)-.5)*.5*v,b.y+v*1.7,b.z-v*(sm==3?1.4:.3));q.scale.setScalar((sm==2?.5:.3)+v*(sm==2?1.5:1));q.material.color.set(sm==2?0xe0a070:sm==3?0x4a3c40:0xf4ece8);q.material.opacity=(sm==2?.6:.75)*Math.sin(Math.PI*Math.min(1,v+.08))});
 pen.forEach((q,j)=>{q.visible=k=='fim'||k=='doido';if(!q.visible)return;const v=k=='fim'?a*.55+h2(j,2)*.7:((t*.7+h2(j,2))%1)*3;q.position.set((h2(j,1)-.5)*2.6+Math.sin(t*2+j)*.2,Math.max(.22,3.3-v*(.9+h2(j,3))),-.4+h2(j,4)*1.2);q.rotation.set(t*1.3+j,j,Math.sin(t*2.5+j)*1.0)});
 if(N.visible){nl.intensity=.4;N.position.y+=Math.sin(t*2.3)*.045;N.lookAt(cam.position.x*.6,cam.position.y,cam.position.z);N.rotation.z+=Math.sin(t*1.9)*.07;nb.forEach((q,j)=>{const v=talkN?.02+env*.075*(.5+.5*Math.sin(t*31+j*1.7)):.012;q.scale.set(.02,v,.012)});const q=(t*.43)%1<.04?.15:1;ne.forEach(m=>m.scale.y=.045*q)}
 R.render(S,cam);o.drawImage(R.domElement,0,0,W,H);
 const vg=o.createRadialGradient(W/2,H*.45,H*.3,W/2,H*.5,H*.72);vg.addColorStop(0,'rgba(5,3,25,0)');vg.addColorStop(1,'rgba(5,3,25,.36)');o.fillStyle=vg;o.fillRect(0,0,W,H);
 if(cover){txt(cover[0],W/2,1420,`900 ${cover[2]||140}px Poppins`,'#fff',30);txt(cover[1],W/2,1612,`900 ${cover[3]||150}px Poppins`,'#ffd23d',32);return}
 if(t<3.7)qbox(t,t<.3?mix(.9,1,ss(0,.3,t)):1-ss(3.5,3.7,t)*.999);
 const PL={3:['MARTE: AR FININHO','#c4472a',.1],5:['VÊNUS: AR GROSSO','#c97a10',.3],7:['CHÃO DE VÊNUS','#b8401c',.1],9:['SEM OXIGÊNIO','#4a3c58',.4],11:['JÚPITER','#b0562e',.1],12:['NÃO TEM CHÃO','#b0562e',.6],14:['SONDA GALILEO','#7a3a6a',.4],16:['TITÃ, LUA DE SATURNO','#a04a5a',.8],18:['VOAR COM OS BRAÇOS','#a04a5a',.1],19:['SEGUE O ZÉ','#ff3d5a',1.2],20:['CONTA NOS COMENTÁRIOS','#ff3d5a',1.6]}[i];
 if(PL)pill(PL[0],270,pop(a-PL[2])*(i==19?1+.03*Math.sin(t*7):1),PL[1],PL[0].length>17?54:PL[0].length>10?62:78);
 if(i==3){const v=a<3.0?300*ss(.5,2.0,a):mix(300,1224,ss(3.2,4.8,a));gauge(v,a<2.9?292:1224,pop(a-.4))}
 if(i==5)gauge(36*ss(1.2,3.2,a),36,pop(a-1.0));
 if(i==7)big(Math.round(465*ss(.5,2.2,a))+' °C',430,pop(a-.4),'#ffd23d',110);
 if(i==12)big('+ de '+dots(Math.round(600*ss(3.0,4.0,a)))+' km/h',430,pop(a-3.0),'#ffd23d',96);
 if(i==14)big(Math.round(58*ss(.9,2.6,a))+' min',430,pop(a-.9),'#ffd23d',110);
 if(i==18){big('ar 4× mais denso',430,pop(a-.3),'#ffd23d',88);big('1/7 da gravidade',550,pop(a-2.3),'#5cf2ff',80)}
 captions(i,t)};
window.shots=st;window.frames=D.frames;window.ready=true;
