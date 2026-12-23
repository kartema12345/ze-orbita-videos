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
function qbox(a,k){o.save();o.translate(W/2,262);o.scale(k,k);o.shadowColor='rgba(5,3,25,.45)';o.shadowBlur=30;o.shadowOffsetY=10;o.fillStyle='#fff';o.beginPath();o.roundRect(-450,-118,900,300,48);o.fill();o.shadowColor='transparent';o.fillStyle='#ff3d5a';o.beginPath();o.roundRect(-255,-165,510,88,44);o.fill();o.textAlign='center';o.fillStyle='#fff';o.font='800 46px Poppins';o.fillText('PERGUNTA DO DIA',0,-104);o.fillStyle='#1c1440';o.font='900 84px Poppins';o.fillText('E se a Lua',0,36);o.fillText('sumisse?',0,136);o.restore()}
const canv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;return t};
const inst=(g,m,l,p)=>{const q=new T.InstancedMesh(g,m,l.length),d=new T.Object3D();l.forEach((e,i)=>{d.position.set(e[0],e[1],e[2]);d.scale.set(e[3],e[4]??e[3],e[5]??e[3]);d.rotation.set(e[6]||0,e[7]||0,e[8]||0);d.updateMatrix();q.setMatrixAt(i,d.matrix);if(e[9]!==undefined)q.setColorAt(i,new T.Color(e[9]))});q.castShadow=q.receiveShadow=true;q.frustumCulled=false;p.add(q);return q};
/* V8: e se a Lua sumisse */
Object.assign(P,{rem:[[-.58,.78,.06],[-.5,.52,.26],[.62,.95,.24],[.5,1.3,.5],0,0],press:[[-.55,.95,.32],[.18,1.3,.74],[.62,.95,.24],[.42,1.22,.56],0,0],up:[[-.72,1.35,0],[-.8,1.85,.1],[.72,1.35,0],[.8,1.85,.1],0,0],grope:[[-.5,1.05,.4],[-.42,1.12,.82],[.5,1.0,.4],[.42,1.02,.86],0,0],oar:[[-.6,.88,.25],[-.3,.95,.55],[.6,.88,.25],[.42,1.2,.5],0,0],laco:[[-.62,.82,.12],[-.8,.8,.34],[.66,1.4,.05],[.6,1.95,.1],0,0],hang:[[-.42,1.45,.1],[-.16,2.02,.2],[.42,1.45,.1],[.16,2.2,.2],0,0]});
const dk=M(0x2b2f52,.5),redM=M(0xf0324a,.35),whi=M(0xf6f7ff,.35);
const poly=(q)=>{q.computeVertexNormals();return q};
/* praia */
const Pr=mk('praia');const sandM=M(0xffffff,.95,{vertexColors:true});
const gy=(x,z)=>-1.3*ss(-2.4,-11,z+.5*Math.sin(x*.6))+(fb(x*.5+3,z*.5+7,2)-.47)*.45*(.25+ss(1.2,4,Math.hypot(x,z)))+(fb(x*3.2,z*3.2,5,3)-.45)*.05+1.1*ss(3.2,9,Math.abs(x))*ss(-9,-3,z);
{const g=new T.PlaneGeometry(40,30,200,150);g.rotateX(-Math.PI/2);const a=g.attributes.position,C=[];for(let i=0;i<a.count;i++){const x=a.getX(i),z=a.getZ(i)-7;a.setZ(i,z);const y=gy(x,z);a.setY(i,y);const w=ss(-.12,-.34,y)*.42,n=.86+.28*fb(x*2,z*2,3,3);C.push(n*(1-w),n*(1-w*1.05),n*(1-w*.95))}g.setAttribute('color',new T.Float32BufferAttribute(C,3));poly(g);const q=new T.Mesh(g,sandM);q.receiveShadow=true;Pr.add(q)}
const seaG=new T.PlaneGeometry(80,60,90,80);seaG.rotateX(-Math.PI/2);seaG.translate(0,0,-33);const seaM=M(0x1a5f9a,.22,{metalness:.25}),sea=new T.Mesh(seaG,seaM);sea.receiveShadow=true;Pr.add(sea);
const foam=inst(SG,new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.8}),[...Array(90)].map((_,i)=>{const x=(i/89-.5)*20;return[x,0,0,.16,.02,.09+.06*h2(i,3)]}),Pr);foam.castShadow=false;
const leafM=M(0x2f9e4f,.7,{side:2}),trkM=M(0x8a5a34,.9),coM=M(0x5a3418,.8);
const frond=(()=>{const g=new T.PlaneGeometry(1.9,.5,14,4),a=g.attributes.position;for(let i=0;i<a.count;i++){const u=(a.getX(i)+.95)/1.9,v=a.getY(i)/.25;const w=Math.sin(Math.PI*Math.min(1,u*.93+.08))*.25*(.8+.2*Math.sin(u*70));a.setXYZ(i,u*1.75,.55*u-1.35*u*u-Math.abs(v)*w*.45,v*w)}return poly(g)})();
const palms=[[-2.7,-2.6,3.7,.5],[3.7,-4.6,4.3,-.6],[-4.6,-6.0,4.6,.9]].map(([x,z,h,b],n)=>{const g=new T.Group();g.position.set(x,gy(x,z)-.1,z);Pr.add(g);let p=V(0,0,0);for(let i=0;i<12;i++){const u=(i+1)/12,q=V(b*u*u*1.3,h*u,0);link(cy(trkM,g),p,q,.15-.06*u);const r=cy(coM,g);r.scale.set(.165-.06*u,.03,.165-.06*u);r.position.copy(q);p=q}
 const c=new T.Group();c.position.copy(p);g.add(c);for(let i=0;i<10;i++){const f=new T.Mesh(frond,leafM);f.castShadow=true;f.rotation.set(0,i/10*6.283+n,0);f.rotation.z=(i%2)*.22;c.add(f)}for(let i=0;i<4;i++)el(coM,Math.cos(i*1.6)*.16,-.14,Math.sin(i*1.6)*.16,.13,.14,.13,c);return c});
rocks(Pr,0x8a8494,7,61);
/* castelo de areia, estrela, cadeira */
{const sm=M(0xe8bf86,.95),g=new T.Group();g.position.set(1.45,gy(1.45,-1.5),-1.5);Pr.add(g);rb(sm,.8,.34,.6,.04,0,.17,0,g);for(const[x,z]of[[-.4,.3],[.4,.3],[-.4,-.3],[.4,-.3]]){const t=cy(sm,g);t.scale.set(.13,.55,.13);t.position.set(x,.27,z);const c=new T.Mesh(new T.ConeGeometry(.16,.24,20),sm);c.position.set(x,.66,z);c.castShadow=true;g.add(c)}link(cy(whi,g),V(0,.3,0),V(0,.85,0),.012);const f=new T.Mesh(new T.PlaneGeometry(.24,.15),M(0xff3d5a,.6,{side:2}));f.position.set(.12,.77,0);g.add(f)}
/* lua */
const cr=[...Array(26)].map((_,i)=>{const a=h2(i,5)*6.283,b=Math.acos(1-2*h2(i,7));return[Math.sin(b)*Math.cos(a),Math.cos(b),Math.sin(b)*Math.sin(a),.08+.2*h2(i,9)**2]});
const luaT=ptex((x,y,z)=>{let v=.93-.38*ss(.5,.62,fb(x*1.5+3,y*1.5+1,z*1.5+2))+.12*(fb(x*8,y*8,z*8)-.5);for(const[a,b,c,r]of cr){const d=Math.hypot(x-a,y-b,z-c)/r;if(d<1.2)v+=d<.85?-.13:.12*(1-Math.abs(d-1)/.2)}return[250*v,246*v,232*v]});
const luaM=new T.MeshBasicMaterial({map:luaT,toneMapped:false,fog:false});const MO=new T.Group();Pr.add(MO);const mb=new T.Mesh(new T.SphereGeometry(1,64,48),luaM);MO.add(mb);const mg=glow(0xbcd4ff,5.4,MO,0,0,-1.2,.6);
const mlo=new T.Mesh(new T.TorusGeometry(1.03,.035,10,80),M(0xe0a050,.8,{fog:false,emissive:0x8a5a20,emissiveIntensity:.8}));mlo.rotation.x=1.35;MO.add(mlo);
const MP=V(3.2,10.6,-38),ring=new T.Mesh(new T.RingGeometry(.86,1,64),new T.MeshBasicMaterial({color:0xffffff,transparent:true,side:2,fog:false,depthWrite:false}));Pr.add(ring);
const bst=[...Array(12)].map(()=>{const q=new T.Mesh(BG,new T.MeshBasicMaterial({color:0xfff2b0,fog:false}));Pr.add(q);return q});
const venus=glow(0xfff6d8,2.1,Pr,-4.2,9.2,-37,1);venus.material.fog=false;const vcore=glow(0xffffff,.7,Pr,-4.2,9.2,-36.8,1);vcore.material.fog=false;mg.material.fog=false;
const gli=[...Array(60)].map((_,i)=>{const q=new T.Mesh(BG,new T.MeshBasicMaterial({color:0xe8f0ff,transparent:true}));Pr.add(q);return q});
const SOL=new T.Group();Pr.add(SOL);{const q=new T.Mesh(SG,new T.MeshBasicMaterial({color:0xfff0b0,toneMapped:false,fog:false}));q.scale.setScalar(2.1);SOL.add(q);glow(0xffc060,13,SOL,0,0,-1,.75).material.fog=false}
/* tartarugas */
const tuM=M(0x3f8a5a,.6),tsM=M(0x7a5a34,.6),tlM=M(0x9ad08a,.6);const tart=[...Array(9)].map((_,i)=>{const g=new T.Group();Pr.add(g);el(tsM,0,.16,0,.2,.13,.25,g);for(const[x,z]of[[0,0],[-.09,.08],[.09,.08],[-.08,-.1],[.08,-.1]])el(tuM,x,.255-Math.hypot(x,z)*.4,z,.05,.03,.055,g);el(tlM,0,.17,.32,.09,.085,.1,g);for(const s of[-1,1]){el(pu,s*.05,.2,.4,.022,.026,.018,g);el(hi,s*.052,.21,.415,.008,.008,.006,g)}g.userData.f=[[-1,.16],[1,.16],[-1,-.17],[1,-.17]].map(([s,z])=>el(tlM,s*.23,.09,z,z>0?.15:.09,.03,.07,g));return g});
/* barco e regua da mare */
const BO=new T.Group();Pr.add(BO);{const hm=M(0xf0453a,.4,{side:2}),im=M(0xc88a50,.7,{side:2});const g=new T.SphereGeometry(1,40,20,0,6.283,Math.PI/2,Math.PI/2);const q=new T.Mesh(g,hm);q.scale.set(1.0,.72,1.5);q.castShadow=q.receiveShadow=true;BO.add(q);const n=new T.Mesh(g,im);n.scale.set(.95,.66,1.44);BO.add(n);const r=new T.Mesh(new T.TorusGeometry(1,.055,12,64),whi);r.rotation.x=Math.PI/2;r.scale.set(1.0,1.5,1);BO.add(r);const w=new T.Mesh(new T.SphereGeometry(1.012,40,8,0,6.283,Math.PI/2+.12,.22),whi);w.scale.set(1.0,.72,1.5);BO.add(w)}
const oar=new T.Group();{const m=M(0xd8a060,.7);const s=cy(m,oar);s.scale.set(.035,2.0,.035);rb(m,.24,.55,.05,.02,0,-1.15,0,oar)}Z.add(oar);
const TP=new T.Group();TP.position.set(1.42,-.1,-.5);Pr.add(TP);{for(let i=0;i<8;i++){const c=cy(i%2?whi:redM,TP);c.scale.set(.07,.3,.07);c.position.y=.15+i*.3}}
const tA=rb(M(0xffd23d,.4),.44,.07,.2,.02,0,2.1,0,TP),tB=rb(M(0x4df3ff,.4),.44,.07,.2,.02,0,.7,0,TP);
/* globo com eixo */
const Gb=mk('globo');const eaT=ptex((x,y,z)=>{const n=fb(x*1.7+4,y*1.7+2,z*1.7+6),c=fb(x*3+9,y*6+1,z*3+2);let k=n>.52?lm([64,140,62],[176,150,92],(n-.52)*7):lm([18,64,150],[36,120,196],n*1.6);if(Math.abs(y)>.88)k=[240,246,255];return lm(k,[255,255,255],(c-.5)*3.0)});
const GX=new T.Group();GX.position.y=-1.75;Gb.add(GX);const Ge=pl(eaT,GX);Ge.scale.setScalar(1.75);{const a=cy(M(0xffd23d,.4,{emissive:0x8a6a00,emissiveIntensity:.5}),GX);a.scale.set(.05,5.2,.05);el(redM,0,2.6,0,.13,.13,.13,GX);el(whi,0,-2.6,0,.13,.13,.13,GX);const r=new T.Mesh(new T.TorusGeometry(1.78,.02,8,90),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.6}));r.rotation.x=Math.PI/2;GX.add(r)}
/* Terra e Lua */
const El=mk('dupla');const E2=pl(eaT,El);E2.scale.setScalar(1.15);const L2=new T.Mesh(new T.SphereGeometry(.42,48,36),new T.MeshStandardMaterial({map:luaT,roughness:.95}));El.add(L2);const E2g=glow(0x5aa8ff,4.2,El,0,0,-1.2,.5);const dash=[...Array(16)].map(()=>{const q=new T.Mesh(SG,new T.MeshBasicMaterial({color:0xffd23d}));q.scale.setScalar(.035);El.add(q);return q});
const bulb=new T.PointLight(0xffe0b0,0,9);S.add(bulb);
/* controle, corda, neve, pato */
const RC=new T.Group();Z.add(RC);rb(whi,.24,.46,.09,.035,0,0,0,RC);const btn=cy(M(0xff2038,.3,{emissive:0xff1030,emissiveIntensity:.7}),RC);btn.rotation.x=Math.PI/2;btn.position.set(0,.09,.05);btn.scale.set(.085,.07,.085);for(const x of[-.045,.045])el(dk,x,-.1,.045,.02,.02,.012,RC);link(cy(dk,RC),V(0,.2,0),V(0,.36,0),.01);
const rpM=M(0xe0a050,.85,{emissive:0x6a4010,emissiveIntensity:.5});const RP=[...Array(26)].map(()=>{const q=cy(rpM,S);q.castShadow=false;return q});const LO=new T.Mesh(new T.TorusGeometry(.62,.035,10,60),rpM);S.add(LO);
function rope(a,b,sag,r){let p=a.clone();RP.forEach((q,j)=>{const u=(j+1)/RP.length,n=a.clone().lerp(b,u*u);n.y-=Math.sin(Math.PI*u)*sag;link(q,p,n,r*(1+u*5*(b.z<-20?1:0)));p=n})}
const NV=[...Array(70)].map(()=>{const q=new T.Sprite(new T.SpriteMaterial({map:glowT,color:0xffffff,transparent:true,depthWrite:false,fog:false}));S.add(q);return q});
const duck=new T.Group();S.add(duck);{const y=M(0xffd21f,.35,{emissive:0x7a5a00,emissiveIntensity:.35}),r=M(0xff7a1a,.4);el(y,0,.1,0,.2,.13,.14,duck);el(y,.12,.29,0,.1,.1,.095,duck);el(r,.23,.28,0,.055,.025,.05,duck);el(pu,.17,.33,.075,.016,.016,.01,duck);const q=new T.Mesh(new T.ConeGeometry(.07,.16,12),y);q.position.set(-.19,.17,0);q.rotation.z=.9;duck.add(q)}
/* paletas: topo,horizonte,estrelas,nebulosa,luz,forca,x,y,z,hemi,chao,forca,env,nevoa,areia,mar,folha */
const CF={luar:[0x0c1650,0x3f74c0,1.3,.5,0xd4e2ff,2.6,3.6,5.5,4.5,0x7f9cff,0x3a3560,.8,.16,[0x3060a8,18,75],0xd8c4b4,0x1c4f9a,0x2f8a5a],
breu:[0x02030f,0x0a1030,2.8,.55,0x8a9aff,.32,3.6,5.5,4.5,0x4a5aa8,0x14122a,.32,.045,[0x070b22,9,42],0xb8a498,0x0a1c48,0x1f5a40],
manha:[0x3f8fe0,0xffd0a0,0,0,0xffe2b0,3.2,-3.6,5,4.5,0xcfe4ff,0xc89060,.95,.26,[0xffcfa4,22,85],0xf6d6a0,0x1f8fb8,0x2f9e4f],
neve:[0x7f9fcc,0xe4eefa,0,0,0xe8f2ff,2.4,-3.6,5,4.5,0xdcecff,0x8aa0c0,1.0,.3,[0xdce8f6,8,34],0xffffff,0x9cc8e4,0xd0e4f0],
seca:[0xd8641c,0xffd070,0,0,0xffd890,3.6,-3.6,6,4.5,0xffc070,0xa04a18,1.05,.22,[0xffc468,10,40],0xe89a4c,0x8a5a30,0xa87a34],
esp:[0x03031a,0x170c38,2.0,1.3,0xfff4e0,3.0,-3.4,3.6,6,0xa8a8ff,0x3a2a60,.7,.2,[0x03031a,60,200],0xffffff,0,0]};
const E_={happy:{b:.012,r:.0,w:.16,s:.055,e:1},smug:{b:-.01,r:.12,w:.14,s:.05,e:.86},shock:{b:.05,r:.1,w:.1,s:-.01,e:1.13},worry:{b:.03,r:-.38,w:.12,s:-.05,e:1.05},flat:{b:-.025,r:0,w:.1,s:-.004,e:.72},angry:{b:-.03,r:.42,w:.13,s:-.02,e:.92}};
const SH=[
{s:'praia',m:'luar',k:'some',c:[.3,1.5,8.2,.35,2.35,0],d:[.1,1.6,7.4,.3,2.35,0],p:'press',x:'shock',nN:1,rc:1,zx:-.35},
{s:'praia',m:'breu',c:[-.8,2.1,6.4,.12,1.75,0],d:[-.5,2.0,5.8,.12,1.75,0],p:'rem',x:'worry',N:[.95,2.35,.2,1],rc:1,zx:-.2,look:[.8,.3],lp:1.1},
{s:'praia',m:'breu',c:[.5,2.0,5.0,.05,1.6,0],d:[.3,1.9,4.3,.1,1.6,0],p:'rem',x:'happy',nN:1,rc:1,lp:1.2},
{s:'praia',m:'breu',k:'venus',c:[.4,1.4,8.6,-.1,2.55,0],d:[-.1,1.3,7.8,-.35,2.6,0],p:'point',x:'worry',N:[.95,2.2,.2,.95],zx:.1,look:[-.8,.9],lp:1.0},
{s:'praia',m:'breu',k:'tromba',c:[1.1,2.1,6.0,0,1.5,0],d:[.6,1.9,5.2,0,1.5,0],p:'grope',x:'worry',nN:1,lp:.5},
{s:'praia',m:'breu',k:'tart',c:[-.9,3.3,7.6,0,1.0,.4],d:[-.4,2.9,6.9,0,1.05,.4],p:'shrug',x:'worry',N:[.95,2.45,.2,.95],lp:2.4,look:[-.1,-1]},
{s:'praia',m:'breu',k:'tart',c:[.9,2.2,6.0,0,1.1,.3],d:[.5,2.3,5.4,0,1.15,.3],p:'pointL',x:'shock',nN:1,lp:2.4},
{s:'praia',m:'manha',k:'barco',c:[1.6,2.4,8.4,.1,1.55,0],d:[1.0,2.2,7.5,.1,1.6,0],p:'oar',x:'worry',nN:1},
{s:'praia',m:'manha',k:'barco',c:[-.8,2.2,8.6,.3,1.65,0],d:[-.3,2.1,7.9,.32,1.65,0],p:'oar',x:'flat',N:[-.95,3.05,.1,.9],look:[.9,-.1],tp:1},
{s:'praia',m:'manha',k:'barco',c:[.4,2.6,5.8,0,1.95,0],d:[.1,2.5,5.0,0,1.95,0],p:'shrug',x:'smug',nN:1},
{s:'globo',m:'esp',k:'eixo',c:[.2,.5,12.2,0,-.35,0],d:[0,.3,11.2,0,-.35,0],p:'idle',x:'worry',N:[1.45,2.0,.4,.95],look:[.5,.4]},
{s:'globo',m:'esp',k:'cai',c:[0,.9,10.2,.2,-.2,0],d:[.2,.6,9.4,.35,-.35,0],p:'up',x:'shock',nN:1},
{s:'praia',m:'manha',k:'clima',c:[-.6,3.2,9.6,0,1.9,0],d:[.4,2.6,8.4,0,1.85,0],p:'idle',x:'worry',N:[1.0,2.7,.2,.95],look:[.2,.5]},
{s:'praia',m:'neve',k:'duplo',c:[.5,1.9,5.6,0,1.55,0],d:[.1,1.8,4.7,0,1.55,0],p:'hug',x:'worry',nN:1},
{s:'praia',m:'breu',k:'volta',c:[.4,1.5,8.2,.35,2.35,0],d:[.1,1.6,7.2,.3,2.4,0],p:'press',x:'angry',nN:1,rc:1,zx:-.35,lp:1.1},
{s:'praia',m:'luar',c:[-.6,1.5,8.4,.3,2.4,0],d:[-.2,1.4,8.0,.35,2.5,0],p:'rem',x:'happy',N:[-1.0,2.9,.2,.9],rc:1,zx:-.1,look:[.6,.9],k:'foge'},
{s:'praia',m:'luar',c:[.4,2.0,5.0,0,1.65,0],d:[.1,1.95,4.0,0,1.68,0],p:'cheeks',x:'shock',nN:1},
{s:'dupla',m:'esp',k:'dupla',c:[0,.2,9.2,0,.1,0],d:[0,.1,8.8,0,.1,0],nN:1},
{s:'praia',m:'luar',k:'laco',c:[-.6,1.5,8.2,.25,2.35,0],d:[-.2,1.5,7.6,.3,2.4,0],p:'laco',x:'angry',nN:1,zx:-.3},
{s:'praia',m:'luar',k:'puxa',c:[.7,2.0,8.6,.2,2.3,0],d:[.2,1.6,7.8,.2,2.75,0],p:'hang',x:'shock',nN:1,zx:-.1},
{s:'praia',m:'luar',k:'fim',c:[.4,1.9,6.4,.15,1.75,0],d:[.1,1.85,5.8,.12,1.75,0],p:'rem',x:'smug',N:[.95,2.35,.1,1],rc:1,zx:-.25}];
const st=L.map((l,i)=>i?l.t-.12:0);st.push(D.frames/D.fps);
const big=(s,y,k,c='#ffd23d',fs=84,x=W/2)=>{if(k<=0)return;o.save();o.translate(x,y);o.scale(k,k);txt(s,0,0,`900 ${fs}px Poppins`,c,20);o.restore()};
const mc=(A,B,k)=>A.map((v,j)=>[0,1,4,9,10,14,15,16].includes(j)?cc(v,B[j],k):j==13?[cc(v[0],B[13][0],k),mix(v[1],B[13][1],k),mix(v[2],B[13][2],k)]:mix(v,B[j],k));
/* FRAME */
window.draw=(f,cover)=>{const t=f/D.fps;let i=0;while(i<SH.length-1&&t>=st[i+1])i++;const s=SH[i],a=t-st[i],du=st[i+1]-st[i],u=cl(a/du),k=s.k,sc=s.s,env=(D.env[f]||0)*.6+(D.env[f+1]||0)*.4,e=u*(1.6-.6*u),pra=sc=='praia';
 for(const n in sets)sets[n].visible=n==sc;const talkZ=L[i].w=='z'&&t>=L[i].t-.03&&t<L[i].t+L[i].d,talkN=L[i].w=='n'&&t>=L[i].t-.03&&t<L[i].t+L[i].d;
 const T0=.62,TV=.95;/* pop da Lua */
 let mv=0;if(s.m=='luar')mv=1;if(k=='some')mv=a<T0?1:0;if(k=='volta')mv=a<TV?0:1;const pa=k=='some'?a-T0:k=='volta'?a-TV:-1;
 const hot2=k=='duplo'?ss(.46,.54,u):0;
 const cp=s.c.map((v,j)=>mix(v,s.d[j],e)),po=V(cp[0],cp[1],cp[2]),lo=V(cp[3],cp[4],cp[5]);po.sub(lo).multiplyScalar(1.2).add(lo);po.lerp(lo,.14*Math.exp(-a*7));
 const sk=(pa>0?.07*Math.exp(-pa*6):0)+(k=='cai'?.02:0)+(k=='tromba'&&a>.85?.07*Math.exp(-(a-.85)*7):0);po.x+=Math.sin(t*61)*sk+Math.sin(t*.9)*.02;po.y+=Math.cos(t*53)*sk;cam.position.copy(po);cam.lookAt(lo);cam.updateMatrixWorld();sky.position.copy(cam.position);
 let c=CF[s.m];if(k=='some')c=mc(CF.luar,CF.breu,ss(T0,T0+.25,a));if(k=='volta')c=mc(CF.breu,CF.luar,ss(TV,TV+.2,a));if(k=='clima')c=u<.5?mc(CF.manha,CF.seca,ss(.12,.42,u)):mc(CF.seca,CF.neve,ss(.55,.9,u));if(k=='duplo')c=mc(CF.neve,CF.seca,hot2);
 U.a.value.set(c[0]);U.b.value.set(c[1]);U.s.value=c[2];U.n.value=c[3];U.t.value=t;U.be.value=0;key.color.set(c[4]);key.intensity=c[5];key.position.set(c[6],c[7],c[8]);key.target.position.set(0,1,0);hemi.color.set(c[9]);hemi.groundColor.set(c[10]);hemi.intensity=c[11];S.environmentIntensity=c[12];S.fog=new T.Fog(c[13][0],c[13][1],c[13][2]);rim.color.set(s.m=='breu'?0x6a80ff:c[1]);rim.intensity=s.m=='breu'?.9:1.6;lamp.intensity=s.m=='breu'?.9:.35;nl.intensity=0;nl.distance=3;
 sandM.color.set(c[14]);seaM.color.set(c[15]);leafM.color.set(c[16]);
 const snow=k=='clima'?ss(.62,.9,u):k=='duplo'?1-hot2:0;
 if(pra){const lv=k=='barco'?-.62:-.3,ice=k=='clima'?ss(.6,.85,u):k=='duplo'?1-hot2:0,p=seaG.attributes.position;for(let j=0;j<p.count;j++){const x=p.getX(j),z=p.getZ(j);p.setY(j,(Math.sin(x*.8+t*1.4+z*.35)*.05+Math.sin(z*1.1+t*1.9)*.07+Math.sin(x*.33-t*.8)*.05)*(1-ice))}p.needsUpdate=true;seaG.computeVertexNormals();sea.position.y=lv+.04*Math.sin(t*1.1);
  const m4=new T.Matrix4(),zz=k=='barco'?-6.1:-4.2;for(let j=0;j<90;j++){const x=(j/89-.5)*20;let z=zz;for(let q=0;q<5;q++){const y=gy(x,z);z-=(y-(sea.position.y+.0))*2.2}m4.makeScale(.17,.02,.09+.06*h2(j,3));m4.setPosition(x,sea.position.y+.04,z+Math.sin(t*1.1+x*.4)*.12);foam.setMatrixAt(j,m4)}foam.instanceMatrix.needsUpdate=true;foam.material.opacity=(s.m=='breu'?.22:s.m=='luar'?.55:.8);
  let ms=2.7;MO.position.copy(MP);if(k=='foge'){ms=2.7-.45*ss(.35,1,u);MO.position.x+=.9*ss(.35,1,u);MO.position.y+=.9*ss(.35,1,u)}if(k=='volta')ms*=pop(a-TV);if(k=='some'&&a>T0-.16)ms*=1+.35*ss(T0-.16,T0,a);if(k=='puxa'){MO.position.x-=.9;MO.position.y+=.5+.3*Math.sin(t*2)}if(k=='fim'){MO.position.set(-4.6,9.0,-38)}if(i==16)MO.position.set(-4.4,8.2,-38);
  MO.visible=mv>0;MO.scale.setScalar(Math.max(.01,ms));mb.rotation.y=-1.2+t*.03;mg.material.opacity=.62;mlo.visible=k=='puxa'||k=='fim';
  ring.visible=pa>0&&pa<.7;if(ring.visible){ring.position.copy(MP);ring.position.z+=3;ring.scale.setScalar(2.5+pa*9);ring.material.opacity=1-pa/.7}bst.forEach((q,j)=>{q.visible=pa>0&&pa<.6;const an=j/12*6.283,r=2.7+pa*7;q.position.set(MP.x+Math.cos(an)*r,MP.y+Math.sin(an)*r,MP.z+3);q.rotation.z=an;const g=1-pa/.6;q.scale.set(1.5*g,.2*g,.2)});
  venus.visible=vcore.visible=s.m=='breu'||k=='some'||k=='volta';const vk=k=='venus'?1+.5*pop(a-2.7):.6;venus.position.set(k=='venus'?-2.7:-4.6,k=='venus'?8.6:9.6,-37);vcore.position.copy(venus.position);vcore.position.z+=.2;venus.scale.setScalar(2.1*vk*(1+.1*Math.sin(t*5)));vcore.scale.setScalar(.8*vk);
  gli.forEach((q,j)=>{q.visible=mv>0;if(!mv)return;const z=-6.5-h2(j,1)*26,w=.4+(-z)*.05,x=MO.position.x*(-z/38)+(h2(j,2)-.5)*2*w;q.position.set(x,sea.position.y+.12,z);const b=.5+.5*Math.sin(t*(2+h2(j,3)*3)+j*2);q.scale.set((.15+.5*h2(j,4))*(.6-z*.03)*b+.01,.02,.05-z*.003);q.material.opacity=.85*b});
  SOL.visible=k=='barco'||k=='clima'||k=='duplo';SOL.position.set(k=='barco'?-5.0:4.4,k=='barco'?7.6:9.4,-38);SOL.scale.setScalar(k=='clima'?mix(1+.5*ss(.1,.42,u),.7,ss(.55,.9,u)):k=='duplo'?mix(.7,1.5,hot2):1);
  tart.forEach((g,j)=>{g.visible=k=='tart'&&j<8;if(!g.visible)return;const T_=t-st[5],r=j>>2,x=[-1.3,-.68,.68,1.3][j%4]*(1-r*.06),z0=-2.3-r*1.0-(j%2)*.35,ze=1.45-r*.85-(j%2)*.3,z=Math.min(z0+T_*.6,ze),m=z<ze?1:.25;g.position.set(x,Math.max(gy(x,z),-.3),z);g.rotation.set(0,Math.sin(t*3+j)*.12-x*.12,Math.sin(t*9+j)*.07*m);g.userData.f.forEach((q,n)=>{q.rotation.y=Math.sin(t*9+j+(n==1||n==2?3.14:0))*.5*m})});
  BO.visible=k=='barco';BO.position.set(0,.66,0);BO.rotation.set(0,.5,.13+(i==7?Math.sin(t*6)*.02:0));TP.visible=!!s.tp;if(s.tp){tA.visible=true;tB.position.y=mix(2.1,.7,ss(.5,1.6,a));tB.visible=a>.45}
  palms.forEach((g,j)=>g.rotation.set(Math.sin(t*1.3+j)*.04,0,Math.sin(t*1.7+j*2)*.05))}
 if(sc=='globo'){let an=23.4;if(k=='eixo'){const w=ss(.62,.72,u);an=23.4+w*(30*Math.sin((a-du*.62)*1.5))}else an=23.4+44*ss(.1,1,u);an=-an*Math.PI/180;GX.rotation.set(0,0,an);Ge.rotation.y=t*.35}
 if(sc=='dupla'){const sp=1.55+.85*ss(.05,.95,u);E2.position.set(-1.0,-.75,0);E2.rotation.set(.3,t*.4,.35);E2g.position.set(-1.0,-.75,-1.4);const d=V(.62,.78,0).normalize();L2.position.copy(E2.position).addScaledVector(d,1.15+sp*.98);L2.rotation.y=t*.1-1;dash.forEach((q,j)=>q.position.copy(E2.position).addScaledVector(d,1.22+(sp*.98-.5)*(j/15)))}
 duck.visible=k=='tart';if(duck.visible){const T_=t-st[5],z=Math.min(-3.4+T_*.42,-.9);duck.position.set(-1.3,Math.max(gy(-1.3,z),-.3)+Math.abs(Math.sin(t*7))*.05,z);duck.rotation.set(0,-1.2,Math.sin(t*7)*.14);duck.scale.setScalar(.8)}
 /* ze */
 Z.visible=sc!='dupla';N.visible=!s.nN;if(k=='fim'){const g=a-(du-.62);if(g>0)N.visible=false}
 if(N.visible){N.position.set(s.N[0],s.N[1],s.N[2]);N.scale.setScalar(s.N[3])}
 Z.scale.setScalar(sc=='globo'?.78:1);Z.rotation.set(0,0,0);Z.position.set(s.zx||0,0,0);
 if(k=='barco'){Z.position.set(0,.1,0);Z.rotation.z=.08+(i==7?Math.sin(t*6)*.03:0)}
 if(sc=='globo'){const th=k=='cai'?-.05-.5*ss(.12,.95,u):k=='eixo'?-(GX.rotation.z+23.4*Math.PI/180)*-.45:0;Z.position.set(-Math.sin(th)*1.73,-1.75+Math.cos(th)*1.73,.25);Z.rotation.z=th+(k=='cai'?Math.sin(t*16)*.1:0)}
 if(k=='tromba'){Z.position.x=mix(-.5,.25,ss(0,.85,a));if(a>.85)Z.rotation.x=-.16*Math.exp(-(a-.85)*3)*Math.cos((a-.85)*12)}
 if(k=='puxa'){const h=ss(.02,.3,u)*1.15+.15*Math.sin(t*3);Z.position.y=Math.max(0,h);Z.rotation.z=Math.sin(t*3.6)*.13}
 if(pra&&k!='barco')Z.position.y+=gy(Z.position.x,0)*.6+.03;
 {const hot=hot2,cold=k=='duplo'?1-hot2:0;let x=E_[s.x||'flat'],p=P[s.p||'idle'];
  if(k=='some'){if(a<T0-.12){x=E_.smug}else if(a>T0+.25)p=P.up}
  if(k=='volta'){if(a>TV+.15){x=E_.happy;p=P.up}}
  if(k=='barco'&&i==7){p=p.map((q,j)=>j<4?[q[0],q[1]+Math.sin(t*6)*.08,q[2]+Math.cos(t*6)*.1]:q)}
  if(k=='tromba'&&a>.85){x=E_.shock;p=P.panic}if(k=='duplo'&&hot2>.5){p=P.up;x=E_.shock}if(k=='clima')p=u>.62?P.hug:u>.25?P.hips:P.idle;if(i==15&&u>.7){x=E_.worry}
  if(k=='puxa'&&a>1.6){x=E_.happy}if(k=='fim'){p=a>.6&&a<du*.62?P.rem:a<=.6?P.you:P.press;if(a>du-.62)x=E_.shock}
  const en=ss(0,.16,a);p=p.map((q,j)=>Array.isArray(q)?q.map((v,m)=>mix(P.idle[j][m],v,.35+.65*en)):q);
  if(s.p=='press'||k=='fim'){const w=k=='volta'&&a<TV?Math.abs(Math.sin(t*14))*.07:k=='some'&&a<T0?.12*(1-ss(.3,T0,a)):0;if(p[4]==0)p=p.map((q,j)=>j==1?[q[0],q[1],q[2]+w]:q)}
  if(s.p=='laco'){const w=t*9;p=p.map((q,j)=>j==3?[q[0]+Math.cos(w)*.08,q[1],q[2]+Math.sin(w)*.08]:q)}
  if(p===P.up||(k=='cai')||(k=='some'&&a>T0+.25)||(k=='duplo'&&hot2>.5)){const w=Math.sin(t*13)*.09;p=p.map((q,j)=>j==1?[q[0],q[1]+w,q[2]]:j==3?[q[0],q[1]-w,q[2]]:q)}
  arms(p,t,cold>.5||k=='puxa');const br=Math.sin(t*2.4)*.008;body.scale.set(1-br*.5,1+br,1);HD.position.y=1.72+br*1.5+(talkZ?env*.03:0);
  let lk=s.look||[0,0];if(k=='some')lk=a<T0?[.3,-.7]:[.6,.9];if(k=='volta')lk=a<TV?[.3,-.6]:[.7,.9];if(k=='tromba')lk=a<.85?[Math.sin(t*5)*.8,-.2]:[0,-.9];if(k=='tart'&&i==6)lk=[-.7,-.5];if(k=='cai')lk=[Math.sin(t*8)*.6,-.8];if(k=='clima')lk=u<.5?[.6,.8]:[-.4,.6];if(k=='laco')lk=[.6,.8];if(k=='puxa')lk=a<1.5?[.3,1]:[0,-.2];if(i==9)lk=[0,.1];if(k=='fim'&&a>du-.62)lk=[.9,.3];
  HD.rotation.set(-lk[1]*.2+(talkZ?Math.sin(t*6)*.025:0),lk[0]*.4+Math.sin(t*1.1)*.03,Math.sin(t*1.7)*.03+(cold>.5?Math.sin(t*50)*.02:0));
  LG.forEach(l=>{const w=k=='puxa'?Math.sin(t*7+l.s*1.57)*.2:0,q=k=='puxa'?-.12:0;link(l.a,V(l.s*.18,.5,0),V(l.s*.2,.16+q,.02+w),.145);l.b.position.set(l.s*.21,.09+q,.07+w)});
  const bl=k=='some'||k=='volta'?1:(t*.37+.13)%1<.045||(t*.61+.4)%1<.03?.1:1;eyes.forEach(([g,q])=>{g.scale.y=x.e*bl;g.scale.x=mix(1,x.e,.5);q.position.set(lk[0]*.045,lk[1]*.045,0)});brows.forEach((q,j)=>{const m=j?1:-1;q.position.y=.215+x.b+(talkZ?env*.012:0);q.rotation.z=Math.PI/2+m*x.r});
  mouth(x.w*(talkZ?1-env*.18:1),x.s,talkZ?.012+env*.12:x==E_.shock?.07:x==E_.happy?.05:0);ball.scale.setScalar(.055*(1+.12*Math.sin(t*8)));cheek.forEach(q=>q.visible=false);
  const tint=q=>new T.Color(q).lerp(new T.Color(0xe8402a),hot*.6).lerp(new T.Color(0x5a9ae0),cold*.55);skin.color.copy(tint(0xc17a49));nose.material.color.copy(tint(0xb06838));scf.visible=cold>.5;oar.visible=k=='barco'&&i<9;if(oar.visible){oar.position.copy(AR[1].h.position).lerp(AR[0].h.position,.4);oar.rotation.set(.15,0,.5)}
  RC.visible=!!s.rc&&!(k=='some'&&a>T0+.25);if(RC.visible){RC.position.copy(AR[1].h.position).add(V(0,.25,.09));RC.rotation.set(-.12,-.2,-.06)}
  const lpk=(s.lp||0)*(k=='some'?ss(T0,T0+.3,a):k=='volta'?1-ss(TV,TV+.2,a):1);nl.position.set(0,0,.5);if(lpk){lamp.intensity=1.0}
  bulb.intensity=lpk*14;bulb.position.set(Z.position.x*.6+.2,2.6,2.6)}
 /* corda */
 S.updateMatrixWorld();const hr=Z.localToWorld(AR[1].h.position.clone());const rv=k=='laco'||k=='puxa'||k=='fim';RP.forEach(q=>q.visible=rv);LO.visible=k=='laco';
 if(k=='laco'){const th=ss(.72,1,u),w=t*9;const c0=V(hr.x+Math.cos(w)*.25,hr.y+.62,hr.z+Math.sin(w)*.25).lerp(V(MP.x*.5,6.5,-12),th*th);LO.position.copy(c0);LO.rotation.set(Math.PI/2+Math.sin(w)*.25,Math.cos(w)*.25,0);LO.scale.setScalar(1+th*2.5);rope(hr,c0.clone().add(V(-.6*(1-th),0,0)),-.1,.03)}
 if(k=='puxa')rope(hr,MO.position.clone().add(V(-.4,-1.6,2.4)),Math.max(0,1.2-a*3)*.6,.03);
 if(k=='fim'){const g=Pr.localToWorld(V(-2.35,2.3,-2.6));rope(g,MO.position.clone().add(V(.3,-1.6,2.4)),.1,.03)}
 NV.forEach((q,j)=>{q.visible=snow>.05;if(!q.visible)return;const v=(h2(j,2)+t*(.22+.12*h2(j,3)))%1;q.position.set((h2(j,1)-.5)*7+Math.sin(t+j)*.3,5.4-v*6,2.2-h2(j,4)*6);q.scale.setScalar(.07+.09*h2(j,5));q.material.opacity=snow});
 if(N.visible){nl.intensity=s.m=='breu'?1.4:.4;N.position.y+=Math.sin(t*2.3)*.045;N.lookAt(cam.position.x*.6,cam.position.y,cam.position.z);N.rotation.z+=Math.sin(t*1.9)*.07;nb.forEach((q,j)=>{const v=talkN?.02+env*.075*(.5+.5*Math.sin(t*31+j*1.7)):.012;q.scale.set(.02,v,.012)});const q=(t*.43)%1<.04?.15:1;ne.forEach(m=>m.scale.y=.045*q)}
 R.render(S,cam);o.drawImage(R.domElement,0,0,W,H);
 const vg=o.createRadialGradient(W/2,H*.45,H*.3,W/2,H*.5,H*.72);vg.addColorStop(0,'rgba(5,3,25,0)');vg.addColorStop(1,'rgba(5,3,25,.36)');o.fillStyle=vg;o.fillRect(0,0,W,H);
 if(cover){txt(cover[0],W/2,1420,`900 ${cover[2]||140}px Poppins`,'#fff',30);txt(cover[1],W/2,1612,`900 ${cover[3]||150}px Poppins`,'#ffd23d',32);return}
 if(t<3.7)qbox(t,t<.3?mix(.9,1,ss(0,.3,t)):1-ss(3.5,3.7,t)*.999);
 const PL={3:['NOITE SEM LUA','#3a4ab8',.1],5:['TARTARUGAS PERDIDAS','#2f8a5a',.1],7:['MARÉ FRACA','#1f7fa8',.1],10:['O EIXO DA TERRA','#7a4ad0',.1],12:['O CLIMA MUDA','#c4622a',.1],15:['A LUA SE AFASTA','#3a4ab8',1.0],17:['+3,8 cm POR ANO','#c97a10',.3],19:['SEGUE O ZÉ','#ff3d5a',1.0],20:['CONTA NOS COMENTÁRIOS','#ff3d5a',1.6]}[i];
 if(PL)pill(PL[0],270,pop(a-PL[2])*(i==19?1+.03*Math.sin(t*7):1),PL[1],PL[0].length>17?54:PL[0].length>10?62:78);
 if(i==3){pv.copy(venus.position).project(cam);txt('Vênus',(pv.x+1)*W/2,(1-pv.y)*H/2-70,`800 ${Math.max(1,Math.round(52*pop(a-3)))}px Poppins`,'#fff',14);if(a>1.4)big('quase 2.000× Vênus',430,pop(a-1.4),'#ffd23d',84)}
 if(i==8){lab('antes',1.3,2.0,-.5,1.45*pop(a-.3),'#ffd23d',-34);lab('agora',1.3,tB.position.y-.1,-.5,1.45*pop(a-1.2),'#5cf2ff',-30)}
 if(i==10){if(a<du*.6)big('hoje: 23°',1290,pop(a-1.2),'#ffd23d',92);else big('sem a Lua: ???',1290,pop(a-du*.62),'#5cf2ff',92)}

 captions(i,t)};
window.shots=st;window.frames=D.frames;window.ready=true;
