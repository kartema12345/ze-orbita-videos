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
function qbox(a,k){o.save();o.translate(W/2,262);o.scale(k,k);o.shadowColor='rgba(5,3,25,.45)';o.shadowBlur=30;o.shadowOffsetY=10;o.fillStyle='#fff';o.beginPath();o.roundRect(-450,-118,900,300,48);o.fill();o.shadowColor='transparent';o.fillStyle='#ff3d5a';o.beginPath();o.roundRect(-255,-165,510,88,44);o.fill();o.textAlign='center';o.fillStyle='#fff';o.font='800 46px Poppins';o.fillText('PERGUNTA DO DIA',0,-104);o.fillStyle='#1c1440';o.font='900 80px Poppins';o.fillText('E se a Terra',0,36);o.fillText('parasse de girar?',0,134);o.restore()}
const canv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;return t};
const inst=(g,m,l,p)=>{const q=new T.InstancedMesh(g,m,l.length),d=new T.Object3D();l.forEach((e,i)=>{d.position.set(e[0],e[1],e[2]);d.scale.set(e[3],e[4]??e[3],e[5]??e[3]);d.rotation.set(e[6]||0,e[7]||0,e[8]||0);d.updateMatrix();q.setMatrixAt(i,d.matrix);if(e[9]!==undefined)q.setColorAt(i,new T.Color(e[9]))});q.castShadow=q.receiveShadow=true;q.frustumCulled=false;p.add(q);return q};
/* V9: e se a Terra parasse de girar */
Object.assign(P,{voa:[[-.62,1.35,.05],[-.75,1.85,.12],[.62,1.35,.05],[.75,1.85,.12],0,0],nada:[[-.62,1.3,.12],[-.45,1.9,.25],[.62,.86,.12],[.8,.5,.25],0,0],segura:[[-.42,1.55,.18],[-.13,2.3,.3],[.42,1.55,.18],[.13,2.12,.3],0,0],barriga:[[-.62,.86,.22],[-.3,.78,.5],[.62,.86,.22],[.3,.78,.5],0,0],run:[[-.62,.86,-.15],[-.5,1.12,.35],[.62,.86,-.15],[.5,1.12,.35],0,0],boia:[[-.7,1.02,.15],[-.66,.95,.5],[.7,1.02,.15],[.66,.95,.5],0,0],pensa:[[-.52,.78,.28],[.1,.92,.5],[.6,.9,.3],[.24,1.3,.66],0,0]});
const redM=M(0xf0324a,.4),whi=M(0xf6f7ff,.4),dk=M(0x2b2f42,.5),yel=M(0xffc81f,.5),wood=M(0xa8683a,.8),pink=M(0xf5a0a8,.6),stone=M(0xb9b4ae,.9);
const leafG=new T.IcosahedronGeometry(1,1),lfM=M(0xffffff,.85,{flatShading:true}),grn=[0x3f9a3c,0x5db84a,0x2f7d3a,0x7bc94f,0x4aa65a],poly=q=>{q.computeVertexNormals();return q};
/* praca do Equador: anda para o lado quando o Ze voa */
const Pr=mk('praca');const wrap=(x,w)=>((x+w/2)%w+w)%w-w/2;
const grass=canv(512,512,g=>{g.fillStyle='#7dbb4e';g.fillRect(0,0,512,512);for(let i=0;i<2600;i++){const k=h2(i,1);g.fillStyle=k<.4?'rgba(60,130,50,.35)':k<.8?'rgba(170,215,100,.32)':'rgba(230,225,130,.3)';const s=2+7*h2(i,2);g.fillRect(h2(i,3)*512,h2(i,4)*512,s,s*1.8)}});grass.repeat.set(16,10);
const grM=new T.MeshStandardMaterial({map:grass,roughness:.95});{const q=new T.Mesh(new T.PlaneGeometry(80,50),grM);q.rotation.x=-Math.PI/2;q.position.z=-19;q.receiveShadow=true;Pr.add(q)}
const lin=canv(1024,160,g=>{g.fillStyle='#ffc81f';g.fillRect(0,0,1024,160);g.fillStyle='#fff';g.fillRect(0,0,1024,14);g.fillRect(0,146,1024,14);g.fillStyle='#3a2408';g.font='900 112px Poppins';g.textAlign='center';g.fillText('EQUADOR 0°',512,120)});lin.repeat.set(12,1);{const q=new T.Mesh(new T.PlaneGeometry(72,1.0),new T.MeshStandardMaterial({map:lin,roughness:.7}));q.rotation.x=-Math.PI/2;q.position.set(0,.015,.95);q.receiveShadow=true;Pr.add(q)}
const SC=[];const tree=(s)=>{const g=new T.Group();const t=cy(wood,g);t.scale.set(s*.13,s*1.5,s*.13);t.position.y=s*.75;for(let k=0;k<6;k++){const a=k*2.4,r=k?.42*s:0,q=new T.Mesh(leafG,M(grn[k%5],.85,{flatShading:true}));q.position.set(Math.cos(a)*r,s*(1.75+.12*(k%3)+(k?0:.4)),Math.sin(a)*r);q.scale.set(s*.62,s*.52,s*.6);q.castShadow=true;g.add(q)}return g};
const house=(c,r)=>{const g=new T.Group();rb(M(c,.85),2.2,1.5,1.7,.05,0,.75,0,g);const f=new T.Mesh(new T.ConeGeometry(1.75,.95,4),M(r,.7));f.rotation.y=Math.PI/4;f.scale.set(1.08,1,.88);f.position.y=1.97;f.castShadow=true;g.add(f);rb(wood,.45,.9,.06,.02,0,.45,.86,g);for(const x of[-.7,.7]){rb(whi,.48,.48,.05,.02,x,.9,.86,g);rb(M(0x3f7fb0,.2),.38,.38,.06,.02,x,.9,.865,g)}g.userData.r=f;return g};
for(let i=0;i<13;i++){const g=tree(1.0+.7*h2(i,3));SC.push([g,-20+i*3.1+h2(i,5),-2.6-(i%3)*2.4-h2(i,6),i]);Pr.add(g)}
[[0xfff0d8,0xe0563a],[0x9fd4e8,0x7a4ab0],[0xffd08a,0x2f8f80],[0xf5a8b0,0x4a5ab8],[0xe8f0c0,0xe0803a]].forEach(([c,r],i)=>{const g=house(c,r);SC.push([g,-17+i*8,-4.6-(i%2)*1.6,20+i]);Pr.add(g)});
for(let i=0;i<10;i++){const g=new T.Group();for(let k=0;k<10;k++){const p=cy(whi,g);p.scale.set(.035,.55,.035);p.position.set(k*.42,.27,0)}rb(whi,4.1,.07,.04,.01,1.9,.38,0,g);SC.push([g,-20+i*4,-1.75,40+i]);Pr.add(g)}
{const mt=(c,z,h,s)=>{const g=new T.PlaneGeometry(90,h,90,10),a=g.attributes.position;for(let i=0;i<a.count;i++){const x=a.getX(i),v=(a.getY(i)+h/2)/h;a.setY(i,v*h*(.35+1.1*fb(x*.13+s,1.3,s,4)));a.setZ(i,-v*3)}poly(g);const q=new T.Mesh(g,M(c,.95,{flatShading:true}));q.position.set(0,-.2,z);Pr.add(q)};mt(0x4f9a68,-19,5.5,3);mt(0x6f9fb8,-30,10.5,9)}
/* marco de pedra */
const OB=new T.Group();Pr.add(OB);{rb(stone,.95,.3,.95,.05,0,.15,0,OB);rb(stone,.72,.25,.72,.05,0,.4,0,OB);const q=new T.Mesh(new T.CylinderGeometry(.2,.32,2.5,4),stone);q.rotation.y=Math.PI/4;q.position.y=1.7;q.castShadow=q.receiveShadow=true;OB.add(q);el(M(0x3f8fd0,.35),0,3.2,0,.3,.3,.3,OB);const r=new T.Mesh(new T.TorusGeometry(.31,.03,8,40),yel);r.rotation.x=Math.PI/2;r.position.y=3.2;OB.add(r)}
/* vaca, guarda-sol, cadeira, chapeu, folhas */
const VC=new T.Group();S.add(VC);const vL=[];{const b=M(0xfaf6f0,.7),k=M(0x2a2530,.7);el(b,0,.95,0,.72,.42,.4,VC);for(const[x,y,z,a,c]of[[-.3,1.15,.24,.24,.2],[.25,.95,.33,.2,.18],[.1,1.3,.05,.24,.12],[-.45,.85,.27,.14,.13]])el(k,x,y,z,a,c,.15,VC);el(b,.78,1.3,0,.28,.27,.25,VC);el(k,.72,1.42,.14,.14,.13,.12,VC);el(pink,1.02,1.2,0,.14,.15,.19,VC);for(const s of[-1,1]){el(ew,.93,1.4,s*.14,.075,.095,.07,VC);el(pu,.985,1.4,s*.15,.035,.045,.035,VC);el(k,.68,1.46,s*.3,.08,.05,.13,VC);el(M(0xe8d8a8,.5),.74,1.6,s*.13,.035,.1,.035,VC);el(pu,1.13,1.23,s*.07,.02,.03,.025,VC);for(const x of[-.42,.42]){const l=cy(b,VC);vL.push([l,x,s*.2,el(k,0,0,0,.1,.08,.1,VC)])}}el(pink,-.1,.55,0,.18,.12,.16,VC);link(cy(b,VC),V(-.7,1.1,0),V(-1.05,.7,.05),.03);el(k,-1.07,.62,.05,.06,.11,.06,VC)}
const vRing=new T.Group();VC.add(vRing);for(let i=0;i<10;i++){const q=new T.Mesh(new T.TorusGeometry(.72,.19,14,10,Math.PI/5),M(i%2?0xffffff:0x2f9fe0,.35));q.rotation.set(Math.PI/2,0,i*Math.PI/5);q.castShadow=true;vRing.add(q)}vRing.position.set(-.05,.85,0);vRing.scale.set(1.15,1,.85);
const GS=new T.Group();S.add(GS);{for(let i=0;i<8;i++){const g=new T.ConeGeometry(.85,.42,3,1,true,i*Math.PI/4,Math.PI/4),q=new T.Mesh(g,M(i%2?0xffffff:0xff5a3a,.6,{side:2}));q.position.y=1.0;GS.add(q)}link(cy(whi,GS),V(0,-.4,0),V(0,1.15,0),.03)}
const CD=new T.Group();S.add(CD);{const m=M(0x2fb8a0,.6);rb(m,.6,.07,.6,.02,0,.45,0,CD);const b=rb(m,.6,.7,.07,.02,0,.8,-.3,CD);b.rotation.x=-.2;for(const x of[-.25,.25])for(const z of[-.25,.25])link(cy(whi,CD),V(x,0,z),V(x,.45,z),.03)}
const TL=new T.Mesh(new T.ConeGeometry(1.4,.8,4),M(0xe0563a,.7));S.add(TL);TL.castShadow=true;
const FL=[...Array(46)].map((_,i)=>{const q=new T.Mesh(new T.PlaneGeometry(.16,.1),M(i%5==0?0xfdfbf2:grn[i%5],.8,{side:2}));S.add(q);return q});
const RS_=[...Array(34)].map((_,i)=>{const q=new T.Mesh(BG,new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.35,depthWrite:false}));S.add(q);return q});
/* onda gigante */
const WV=new T.Group();Pr.add(WV);const wvG=new T.PlaneGeometry(1,1,110,40);{const cu=new T.CatmullRomCurve3([[0,7],[.25,4.2],[1.2,2.2],[3.0,1.1],[4.9,.9],[6.4,1.7],[7.0,3.0],[6.6,3.9]].map(([y,z])=>V(0,y,z))),a=wvG.attributes.position,C=[],p0=lm([14,70,120],[14,70,120],0);for(let i=0;i<a.count;i++){const x=a.getX(i)*60,u=a.getY(i)+.5,p=cu.getPoint(u),n=fb(x*.5,u*5,2)-.5;a.setXYZ(i,x+n*.5,p.y*(1+.12*Math.sin(x*.5))+n*.5,p.z+n*.9+Math.sin(x*.35)*.6);const st_=.5+.5*Math.sin(u*46+n*9);let c=lm([.03,.2,.42],[.1,.62,.68],u*1.15+n*.3);c=lm(c,[1,1,1],ss(.8,.97,u+n*.25)+.22*st_*ss(.15,.6,u));C.push(...c)}wvG.setAttribute('color',new T.Float32BufferAttribute(C,3));poly(wvG);const q=new T.Mesh(wvG,M(0xffffff,.25,{vertexColors:true,side:2}));WV.add(q);const m=M(0xffffff,.9);inst(SG,m,[...Array(420)].map((_,i)=>{const x=(i/419-.5)*44;return[x,6.4*(1+.12*Math.sin(x*.5))+.6*h2(i,3),3.3+Math.sin(x*.35)*.6+1.0*h2(i,4),.12+.24*h2(i,5)]}),WV).castShadow=false}
/* globo */
const Gb=mk('globo');const land=(x,y,z)=>fb(x*1.7+4,y*1.7+2,z*1.7+6);
const eaT=ptex((x,y,z)=>{const n=land(x,y,z);let k=n>.5?lm([58,150,66],[186,160,96],(n-.5)*7):lm([16,70,165],[36,132,205],n*1.6);if(Math.abs(y)>.93)k=[240,246,255];return k});
const seT=ptex((x,y,z)=>{const n=land(x,y,z),c=fb(x*7,y*7,z*7),w=Math.abs(y)+(fb(x*3+5,y*3,z*3)-.5)*.3;if(w>.56)return Math.abs(y)>.95?[240,246,255]:lm([24,96,190],[12,52,140],(w-.56)*3);return n>.5?lm([110,160,70],[190,160,96],(n-.5)*7):lm([214,176,112],[150,104,66],c*1.5-.2+(.5-n)*1.5)});
const clT=ptex((x,y,z)=>{const c=cl((fb(x*2.2+9,y*6+1,z*2.2+2)-.5)*5);return[255*c,255*c,255*c]});clT.colorSpace=T.NoColorSpace;
const GX=new T.Group();Gb.add(GX);const GB=new T.Group();GX.add(GB);const Ge=pl(eaT,GB),Gs=pl(seT,GB,{transparent:true}),Gc=pl(null,GB,{color:0xffffff,alphaMap:clT,transparent:true,depthWrite:false});Ge.scale.setScalar(1);Gs.scale.setScalar(1.004);Gc.scale.setScalar(1.045);Gc.castShadow=false;
const Gg=glow(0x5aa8ff,6.9,Gb,0,0,-1.6,.5);const eqR=new T.Mesh(new T.TorusGeometry(1.012,.011,8,120),new T.MeshBasicMaterial({color:0xffd23d}));eqR.rotation.x=Math.PI/2;GB.add(eqR);
const seta=(c)=>{const g=new T.Group(),m=new T.MeshBasicMaterial({color:c});const t=cy(m,g);t.castShadow=false;t.scale.set(.05,.7,.05);t.position.y=.35;const q=new T.Mesh(new T.ConeGeometry(.15,.3,20),m);q.position.y=.82;g.add(q);Gb.add(g);return g};const SE=[seta(0x5cf2ff),seta(0x5cf2ff),seta(0x5cf2ff),seta(0x5cf2ff)];
const LU=new T.Mesh(new T.SphereGeometry(1,48,36),new T.MeshStandardMaterial({roughness:.95,map:ptex((x,y,z)=>{let v=.9-.35*ss(.5,.62,fb(x*1.5+3,y*1.5+1,z*1.5+2))+.12*(fb(x*8,y*8,z*8)-.5);return[245*v,242*v,232*v]},512,256)}));Gb.add(LU);const orb=[...Array(40)].map(()=>{const q=new T.Mesh(SG,new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.6}));q.scale.setScalar(.025);Gb.add(q);return q});
/* fundo do mar seco */
const Fu=mk('fundo');gnd(Fu,0xe2b878,.75,9,17);rocks(Fu,0xb07a5a,11,33);
{const co=[0xff6a5a,0xff9ac0,0xffb23a,0x9a6ae0,0x4ad0b8];for(let i=0;i<15;i++){const g=new T.Group(),m=M(co[i%5],.8),x=(i%2?1:-1)*(1.15+h2(i,3)*3.2),z=.2-h2(i,4)*6.5,s=.5+.6*h2(i,5);g.position.set(x,-.05,z);g.scale.setScalar(s);Fu.add(g);if(i%3==0){for(let k=0;k<7;k++)el(m,Math.cos(k*.9)*.2*(k?1:0),.2+.06*(k%3),Math.sin(k*.9)*.2,.2,.2,.2,g)}else for(let k=0;k<7;k++){const a=k*.9,b=V(Math.cos(a)*.35,.55+.4*h2(k,i),Math.sin(a)*.25);link(cy(m,g),V(0,0,0),b,.065);el(m,b.x,b.y,b.z,.085,.085,.085,g);const c=b.clone().multiplyScalar(.6).add(V(.18*(k%2?1:-1),.25,0));link(cy(m,g),b.clone().multiplyScalar(.6),c,.045);el(m,c.x,c.y,c.z,.06,.06,.06,g)}}
 for(let i=0;i<6;i++){const g=new T.Group(),m=M([0xff7a3a,0xf0486a,0xffc23a][i%3],.7);for(let k=0;k<5;k++){const a=k*1.2566;link(cy(m,g),V(0,.04,0),V(Math.cos(a)*.22,.03,Math.sin(a)*.22),.055);el(m,Math.cos(a)*.22,.03,Math.sin(a)*.22,.05,.05,.05,g)}g.position.set([-.75,.95,-1.4,1.7,.4,-.3][i],.05,[.9,1.0,-.4,-.7,1.35,1.6][i]);Fu.add(g)}
 const sh=new T.Group();sh.position.set(1.3,.35,-7.5);sh.rotation.set(.05,.5,-.24);Fu.add(sh);const h=M(0xc23a34,.6,{side:2}),w=M(0xf2eee4,.6),d=M(0x2b3350,.6);const g=new T.SphereGeometry(1,36,18,0,6.283,Math.PI/2,Math.PI/2),q=new T.Mesh(g,h);q.scale.set(3.4,1.7,1.15);q.position.y=1.6;q.castShadow=true;sh.add(q);const e=cy(w,sh);e.scale.set(3.42,.12,1.17);e.position.y=1.62;rb(w,2.4,.9,1.3,.08,-.6,2.1,0,sh);rb(w,1.4,.8,1.1,.08,-.8,2.95,0,sh);for(let i=0;i<4;i++)el(d,-1.5+i*.6,2.15,.66,.14,.14,.04,sh);rb(d,1.1,.3,.05,.02,-.8,3.05,.56,sh);const c=cy(redM,sh);c.scale.set(.28,1.0,.28);c.position.set(-.9,3.8,0);const c2=cy(w,sh);c2.scale.set(.29,.25,.29);c2.position.set(-.9,3.9,0);link(cy(wood,sh),V(1.6,1.6,0),V(1.6,4.6,0),.06)}
const ring=new T.Group();Z.add(ring);for(let i=0;i<10;i++){const q=new T.Mesh(new T.TorusGeometry(.56,.155,16,12,Math.PI/5),M(i%2?0xffffff:0xff3d5a,.35));q.rotation.set(Math.PI/2,0,i*Math.PI/5);q.castShadow=true;ring.add(q)}ring.position.y=.72;
/* cidade alagada */
const Al=mk('alaga');const wG=new T.PlaneGeometry(70,60,90,80);wG.rotateX(-Math.PI/2);wG.translate(0,0,-24);const wS=new T.Mesh(wG,M(0x1f6f9a,.15,{metalness:.2}));wS.receiveShadow=true;Al.add(wS);
{const cs=[0xf2c8a0,0xb8d0e0,0xe8a890,0xf0e0b0,0xa8c8b8],rs=[0xb84a3a,0x5a6a9a,0x8a4a5a,0x3f7a70];for(let i=0;i<13;i++){const x=(i%2?1:-1)*(1.7+h2(i,3)*4.2),z=-2.4-i*1.35,h=.3+1.1*h2(i,4),g=new T.Group();g.position.set(x,h-1.6,z);g.rotation.y=(h2(i,6)-.5)*.6;rb(M(cs[i%5],.85),1.7,3.2,1.7,.04,0,0,0,g);const f=new T.Mesh(new T.ConeGeometry(1.42,1.2,4),M(rs[i%4],.7));f.rotation.y=Math.PI/4;f.position.y=2.2;f.castShadow=true;g.add(f);rb(M(0x6a4a40,.8),.24,.6,.24,.02,.45,2.4,.2,g);for(const wx of[-.45,.45]){rb(whi,.44,.5,.05,.02,wx,1.2,.86,g);rb(M(0x355a80,.2),.34,.4,.06,.02,wx,1.2,.865,g)}Al.add(g)}
 const t=new T.Group();t.position.set(-1.1,-1,-9);Al.add(t);rb(M(0xe8dcc0,.85),1.5,7,1.5,.05,0,2.6,0,t);const f=new T.Mesh(new T.ConeGeometry(1.2,2.6,4),M(0x3f8f80,.6));f.rotation.y=Math.PI/4;f.position.y=7.4;t.add(f);const c=cy(whi,t);c.rotation.x=Math.PI/2;c.scale.set(.55,.06,.55);c.position.set(0,5,.78);link(cy(dk,t),V(0,5,.84),V(0,5.4,.84),.035);link(cy(dk,t),V(0,5,.84),V(.28,5.05,.84),.035)}
/* cama */
const BD=new T.Group();Pr.add(BD);{rb(wood,1.9,1.5,.14,.06,0,.75,-1.0,BD);rb(wood,1.9,.55,2.3,.06,0,.28,.1,BD);rb(wood,1.9,.75,.12,.05,0,.38,1.25,BD);rb(whi,1.7,.3,2.1,.1,0,.6,.1,BD);rb(M(0xeaf2ff,.8),1.2,.75,.3,.13,0,1.15,-.8,BD);const b=canv(256,256,g=>{for(let y=0;y<4;y++)for(let x=0;x<4;x++){g.fillStyle=['#5a4fd0','#ffb02e','#ff5a7a','#2fb8a0'][(x+y*3)%4];g.fillRect(x*64,y*64,64,64);g.fillStyle='rgba(255,255,255,.5)';g.beginPath();g.arc(x*64+32,y*64+32,9,0,7);g.fill()}});const q=new T.Mesh(new RB(1.86,.55,1.55,6,.16),new T.MeshStandardMaterial({map:b,roughness:.9}));q.position.set(0,.78,.42);q.castShadow=q.receiveShadow=true;BD.add(q)}
const CAP=new T.Group();HD.add(CAP);{const m=M(0x5a4fd0,.8);let p=V(0,.5,-.05);const pts=[p,V(.12,.85,-.05),V(.4,.98,-.02),V(.68,.8,.05)];for(let i=0;i<14;i++){const a=new T.CatmullRomCurve3(pts).getPoint(i/13);el(i%4<2?m:yel,a.x,a.y,a.z,.33*(1-i/17),.2*(1-i/22),.33*(1-i/17),CAP)}el(whi,.72,.7,.07,.12,.12,.12,CAP);const r=new T.Mesh(new T.TorusGeometry(.4,.085,12,40),whi);r.rotation.x=Math.PI/2;r.position.set(0,.44,-.03);CAP.add(r)}
const SOL=new T.Group();S.add(SOL);{const q=new T.Mesh(SG,new T.MeshBasicMaterial({color:0xfff0b0,toneMapped:false,fog:false}));q.scale.setScalar(2.0);SOL.add(q);glow(0xffc060,12,SOL,0,0,-1,.7).material.fog=false}
/* dinossauro */
const Di=mk('dino');gnd(Di,0x6f9a3e,.6,0,23);rocks(Di,0x7a6a58,6,71);{const vo=new T.Mesh(new T.ConeGeometry(7,8,9,1,true),M(0x7a5a68,.95,{flatShading:true}));vo.position.set(6.5,3.0,-26);Di.add(vo);
 const fm=M(0x3a9a48,.8,{side:2}),fr=(()=>{const g=new T.PlaneGeometry(1.5,.36,10,2),a=g.attributes.position;for(let i=0;i<a.count;i++){const u=(a.getX(i)+.75)/1.5,v=a.getY(i)/.18,w=Math.sin(Math.PI*Math.min(1,u*.9+.1))*.2;a.setXYZ(i,u*1.4,.9*u-1.15*u*u-Math.abs(v)*w*.3,v*w)}return poly(g)})();for(let i=0;i<16;i++){const g=new T.Group(),x=(i%2?1:-1)*(1.4+h2(i,3)*4),z=.5-h2(i,4)*11,s=.6+.7*h2(i,5),tl=i%4==0?2.6+h2(i,6):0;g.position.set(x*(tl?1.35:1),0,tl?z-3:z);if(tl){const t=cy(wood,g);t.scale.set(.14,tl,.14);t.position.y=tl/2}for(let k=0;k<9;k++){const q=new T.Mesh(fr,fm);q.rotation.set(0,k*.698,.25);q.position.y=tl;q.scale.setScalar(s*(tl?1.3:.9));q.castShadow=true;g.add(q)}Di.add(g)}}
const DN=new T.Group();Di.add(DN);const dg=M(0x4ab0a0,.65),dl=M(0xc8ecc0,.7),ds=M(0x2f7f88,.7);el(dg,0,2.1,0,1.75,1.15,1.05,DN);el(dl,.1,1.65,.12,1.4,.85,.98,DN);for(const x of[-.95,.95])for(const z of[-.5,.5]){const l=cy(dg,DN);l.scale.set(.33,1.7,.33);l.position.set(x,.8,z);el(ds,x+.08,.12,z,.4,.16,.4,DN)}for(let i=0;i<9;i++){const u=i/8;el(dg,-1.4-u*2.4,2.0-u*1.2+u*u*.7,0,.75*(1-u*.88),.62*(1-u*.88),.6*(1-u*.88),DN)}for(let i=0;i<7;i++)el(ds,-1.1+i*.33,3.12-Math.abs(i-3)*.09,.35*(i%2?1:-.4),.13,.08,.13,DN);
const NK=[...Array(13)].map((_,i)=>el(dg,0,0,0,.5-.02*i,.5-.02*i,.5-.02*i,DN)),DH=new T.Group();DN.add(DH);el(dg,0,0,0,.42,.38,.4,DH);el(dg,.1,-.1,.36,.33,.26,.34,DH);for(const s of[-1,1]){el(ew,s*.24,.2,.28,.14,.17,.1,DH);el(pu,s*.25,.2,.37,.065,.085,.03,DH);el(hi,s*.25+.02,.235,.395,.022,.022,.014,DH);el(ds,s*.1+.1,-.02,.68,.03,.025,.02,DH);el(M(0xff9a8a,.7),s*.3,-.06,.32,.08,.06,.05,DH)}{const q=new T.Mesh(new T.TorusGeometry(.17,.022,8,20,Math.PI),dk);q.position.set(.1,-.13,.66);q.rotation.z=Math.PI;DH.add(q)}
const RL=new T.Group();DN.add(RL);{const q=new T.Mesh(new T.TorusGeometry(.5,.13,12,40),M(0xe0403a,.5));q.scale.z=1.6;RL.add(q);q.rotation.x=Math.PI/2;const f=cy(M(0xffc81f,.3,{metalness:.4}),RL);f.rotation.x=Math.PI/2;f.scale.set(.52,.14,.52);f.position.z=.56;const wt=canv(256,256,g=>{g.fillStyle='#10162e';g.beginPath();g.arc(128,128,126,0,7);g.fill();g.fillStyle='#7dffb0';g.font='900 78px Poppins';g.textAlign='center';g.fillText('23:30',128,155)});const w=new T.Mesh(new T.CircleGeometry(.45,40),new T.MeshBasicMaterial({map:wt}));w.position.z=.64;RL.add(w)}
const bulb=new T.PointLight(0xffe0b0,0,9);S.add(bulb);
const ZZ=[...Array(24)].map(()=>{const q=new T.Sprite(new T.SpriteMaterial({map:glowT,transparent:true,depthWrite:false,color:0xf0f8ff}));S.add(q);return q});
const duck=new T.Group();S.add(duck);{const y=M(0xffd21f,.35,{emissive:0x7a5a00,emissiveIntensity:.35}),r=M(0xff7a1a,.4);el(y,0,.1,0,.2,.13,.14,duck);el(y,.12,.29,0,.1,.1,.095,duck);el(r,.23,.28,0,.055,.025,.05,duck);el(pu,.17,.33,.075,.016,.016,.01,duck);const q=new T.Mesh(new T.ConeGeometry(.07,.16,12),y);q.position.set(-.19,.17,0);q.rotation.z=.9;duck.add(q)}
/* paletas */
const CF={dia:[0x1f8fd8,0xc8f0e8,0,0,0xfff0cc,3.1,-3.2,6.5,5,0xf4ffe8,0x6a9a50,1.0,.28,[0xc8f0e8,18,60]],
po:[0xb87a3a,0xf4d8a0,0,0,0xffe0a8,2.4,-3.2,6,5,0xffe8c0,0x9a7a48,1.0,.24,[0xecc88c,8,34]],
onda:[0x2a5a78,0xb8dcd8,0,0,0xe8f8ff,2.2,-3.2,6,5,0xd0f0f4,0x4a7a70,1.0,.24,[0xa8d0d0,18,60]],
esp:[0x03031a,0x101440,2.0,1.2,0xfff4e0,3.0,-3.6,3.2,6,0xa8b8ff,0x3a2a60,.7,.2,[0x03031a,60,200]],
seco:[0x4ab0d8,0xffe0b8,0,0,0xffe8c0,3.4,-3.4,6,4.6,0xfff0d8,0xc08a58,.95,.24,[0xffdcb0,14,52]],
norte:[0x5a7a9a,0xd8e8ee,0,0,0xf0f6ff,2.3,-3.4,6,5,0xe0eefa,0x3a6a80,1.0,.3,[0xc8dce6,10,36]],
sol:[0xf08a20,0xffe890,0,0,0xfff0b8,3.9,3.2,6.5,4.6,0xffe8b0,0xb08a40,1.1,.26,[0xffe098,14,50]],
noite:[0x050824,0x2a2a78,2.8,1.0,0x9ab0ff,1.3,3.2,6,4.6,0x6a78d0,0x1c2048,.75,.13,[0x1c2058,12,48]],
jura:[0x58b0a0,0xffecb0,0,0,0xffecb8,3.0,-3.4,6.5,5,0xf4ffd8,0x5a7a40,1.0,.26,[0xf0ecb8,13,48]]};
const E_={happy:{b:.012,r:.0,w:.16,s:.055,e:1},smug:{b:-.01,r:.12,w:.14,s:.05,e:.86},shock:{b:.05,r:.1,w:.1,s:-.01,e:1.13},worry:{b:.03,r:-.38,w:.12,s:-.05,e:1.05},flat:{b:-.025,r:0,w:.1,s:-.004,e:.72},angry:{b:-.03,r:.42,w:.13,s:-.02,e:.92}};
const SH=[
{s:'praca',m:'dia',k:'freia',c:[.2,1.7,9.4,.1,1.95,0],d:[.1,1.6,8.8,.1,2.1,0],p:'voa',x:'shock',nN:1},
{s:'praca',m:'dia',k:'voa',c:[1.2,2.5,8.6,.1,1.95,0],d:[.6,2.3,8.0,.1,1.95,0],p:'voa',x:'worry',N:[-1.0,2.72,.2,.8]},
{s:'praca',m:'dia',k:'voa',c:[1.4,1.9,6.5,.2,1.9,0],d:[1.0,2.0,5.9,.25,1.9,0],p:'nada',x:'shock',nN:1},
{s:'globo',m:'esp',k:'orbita',c:[0,1.5,11.2,0,-.15,0],d:[0,1.0,10.6,0,-.15,0],p:'voa',x:'shock',nN:1},
{s:'praca',m:'dia',k:'vaca',c:[.6,2.1,9.2,.05,1.95,0],d:[.3,2.0,8.4,.05,2.0,0],p:'voa',x:'shock',nN:1},
{s:'praca',m:'po',k:'varre',c:[-.6,2.4,11.6,0,2.2,0],d:[.2,2.1,10.4,0,2.2,0],N:[.75,1.6,1.4,.95]},
{s:'praca',m:'po',k:'poste',c:[.5,2.0,9.4,0,1.9,0],d:[.2,1.9,8.8,0,1.85,0],p:'segura',x:'angry',nN:1},
{s:'praca',m:'onda',k:'onda',c:[-.4,1.4,8.8,0,2.45,0],d:[0,1.2,9.6,0,3.0,0],p:'hips',x:'happy',N:[.95,2.75,.3,.95],look:[.7,.6]},
{s:'globo',m:'esp',k:'bojo',c:[0,1.0,11.0,0,-.1,0],d:[0,.7,10.2,0,-.1,0],N:[-.98,1.42,.6,.8]},
{s:'globo',m:'esp',k:'pança',c:[.4,.6,8.8,0,.35,0],d:[.1,.5,7.9,0,.35,0],p:'barriga',x:'shock',nN:1},
{s:'globo',m:'esp',k:'escorre',c:[0,.8,11.0,0,-.1,0],d:[0,1.2,10.4,0,-.1,0],N:[-.98,1.42,.6,.8]},
{s:'fundo',m:'seco',c:[.9,2.1,8.8,.1,1.75,0],d:[.3,1.9,7.8,.1,1.7,0],p:'shrug',x:'worry',nN:1},
{s:'alaga',m:'norte',k:'alaga',c:[-.8,2.6,10.4,0,1.65,0],d:[0,2.2,9.4,0,1.5,0],N:[.75,3.0,.2,.9]},
{s:'praca',m:'sol',k:'cama',c:[.8,2.5,8.2,0,1.75,0],d:[.3,2.3,7.4,0,1.75,0],p:'held',x:'smug',nN:1},
{s:'praca',m:'sol',k:'meses',c:[-.8,2.4,8.8,0,2.1,0],d:[-.3,2.2,8.2,0,2.1,0],p:'cheeks',x:'flat',N:[-.98,2.75,0,.85]},
{s:'praca',m:'noite',k:'pijama',c:[.3,2.3,6.0,0,1.95,0],d:[.1,2.2,5.2,0,1.95,0],p:'panic',x:'shock',nN:1,lp:.7},
{s:'globo',m:'esp',k:'lua',c:[0,.9,11.6,0,.1,0],d:[0,.6,11.0,0,.1,0],N:[-.98,1.5,.4,.8]},
{s:'dino',m:'jura',k:'pensa',c:[-.5,1.9,8.6,.05,1.95,0],d:[-.1,1.9,7.8,.05,2.1,0],p:'pensa',x:'worry',nN:1},
{s:'dino',m:'jura',k:'relogio',c:[.6,2.0,11.0,.1,2.55,0],d:[.2,2.1,9.8,.1,2.7,0],p:'pointL',x:'happy',N:[-1.0,1.35,1.2,.8],look:[-.7,.8]},
{s:'globo',m:'esp',k:'corre',c:[.9,1.1,9.4,0,.5,0],d:[.3,.9,8.8,0,.5,0],p:'run',x:'happy',nN:1},
{s:'globo',m:'esp',k:'fim',c:[-.3,1.0,8.6,0,.65,0],d:[0,.95,8.0,0,.7,0],p:'you',x:'smug',N:[.95,2.1,.4,.9]}];
const st=L.map((l,i)=>i?l.t-.12:0);st.push(D.frames/D.fps);
const big=(s,y,k,c='#ffd23d',fs=84,x=W/2)=>{if(k<=0)return;o.save();o.translate(x,y);o.scale(k,k);txt(s,0,0,`900 ${fs}px Poppins`,c,20);o.restore()};
const mc=(A,B,k)=>A.map((v,j)=>[0,1,4,9,10].includes(j)?cc(v,B[j],k):j==13?[cc(v[0],B[13][0],k),mix(v[1],B[13][1],k),mix(v[2],B[13][2],k)]:mix(v,B[j],k));
Z.rotation.order='XYZ';
/* FRAME */
window.draw=(f,cover)=>{const t=f/D.fps;let i=0;while(i<SH.length-1&&t>=st[i+1])i++;const s=SH[i],a=t-st[i],du=st[i+1]-st[i],u=cl(a/du),k=s.k,sc=s.s,env=(D.env[f]||0)*.6+(D.env[f+1]||0)*.4,e=u*(1.6-.6*u),praca=sc=='praca',globo=sc=='globo';
 for(const n in sets)sets[n].visible=n==sc;const talkZ=L[i].w=='z'&&t>=L[i].t-.03&&t<L[i].t+L[i].d,talkN=L[i].w=='n'&&t>=L[i].t-.03&&t<L[i].t+L[i].d;
 const TF=.32,fly=['freia','voa','vaca'].includes(k)||(praca&&i<5),flk=k=='freia'?ss(TF,TF+.45,a):1,drop=k=='poste'?ss(.62,.72,u):0,wind=k=='varre'?ss(0,.12,u):k=='poste'?1-ss(.5,.62,u):0,ng=k=='meses'?ss(.43,.52,u):0,stop=k=='fim'&&a>du-.6?a-(du-.6):0;
 const cp=s.c.map((v,j)=>mix(v,s.d[j],e)),po=V(cp[0],cp[1],cp[2]),lo=V(cp[3],cp[4],cp[5]);po.sub(lo).multiplyScalar(1.16).add(lo);po.lerp(lo,.14*Math.exp(-a*7));
 const sk=(k=='freia'&&a>TF?.12*Math.exp(-(a-TF)*3):0)+(fly?.012:0)+wind*.03+(k=='onda'?.03*ss(.45,1,u):0)+(stop?.08*Math.exp(-stop*5):0);po.x+=Math.sin(t*61)*sk+Math.sin(t*.9)*.02;po.y+=Math.cos(t*53)*sk;cam.position.copy(po);cam.lookAt(lo);cam.updateMatrixWorld();sky.position.copy(cam.position);
 let c=CF[s.m];if(k=='poste')c=mc(CF.po,CF.onda,ss(.5,.75,u));if(k=='meses')c=mc(CF.sol,CF.noite,ng);
 U.a.value.set(c[0]);U.b.value.set(c[1]);U.s.value=c[2];U.n.value=c[3];U.t.value=t;U.be.value=0;key.color.set(c[4]);key.intensity=c[5];key.position.set(c[6],c[7],c[8]);key.target.position.set(0,1,0);hemi.color.set(c[9]);hemi.groundColor.set(c[10]);hemi.intensity=c[11];S.environmentIntensity=c[12];S.fog=new T.Fog(c[13][0],c[13][1],c[13][2]);rim.color.set(c[1]);rim.intensity=1.6;lamp.intensity=s.m=='noite'?1:.35;nl.distance=3;
 /* praca */
 if(praca){const scr=i>4?0:9.5*Math.max(0,t-TF)*(t<TF+.5?ss(TF-.1,TF+.5,t):1);grass.offset.x=(scr/5)%1;lin.offset.x=(scr/6)%1;const cama=['cama','meses','pijama'].includes(k);
  SC.forEach(([g,x,z,n])=>{const nx=wrap(x-scr,40);g.position.set(nx,0,z);g.rotation.set(0,0,0);g.visible=true;const id=n;
   if(id>=40)g.visible=i<5;if(k=='varre'||k=='poste'||k=='onda'||cama){if(k=='varre'){const T0=(.1+(n>=20?.28:.5)*h2(n,8))*du,b=a-T0;g.rotation.z=-.35*wind-.04*Math.sin(t*20+n);if(n>=20&&n<40){g.rotation.z=-.02*Math.sin(t*30);g.userData.r.position.set(b>0?b*b*16:0,1.97+(b>0?b*4:0),0);g.userData.r.rotation.z=b>0?-b*5:0;const w=b-.45;if(w>0){g.position.x+=w*w*20;g.position.y=w*3.5;g.rotation.z=-w*4;if(w>1.3)g.visible=false}}else if(b>0){g.position.x+=b*b*22;g.position.y=b*5;g.rotation.z-=b*6}if(b>1.2&&n<20)g.visible=false}else g.visible=false}else if(n>=20&&n<40){g.userData.r.position.set(0,1.97,0);g.userData.r.rotation.z=0}});
  OB.visible=k=='varre'||k=='poste'||k=='onda';OB.position.set(k=='onda'?-1.25:k=='poste'?-1.12:-.55,0,k=='onda'?-1.2:0);
  WV.visible=k=='onda';if(WV.visible){const g=ss(.0,1,u);WV.position.set(0,mix(-3.2,.0,g),mix(-24,-8.5,g));WV.scale.setScalar(mix(.75,1.15,g))}
  BD.visible=cama}
 SOL.visible=k=='cama'||(k=='meses'&&ng<.6);SOL.position.set(k=='meses'?-3.4:3.8,k=='meses'?mix(12.0,1.5,ss(.28,.5,u)):11.6,-40);SOL.scale.setScalar(1+.04*Math.sin(t*5));
 /* detritos */
 const co=(q,on)=>{q.visible=on};const deb=fly&&praca&&flk>0;
 co(GS,deb||k=='varre');if(GS.visible){if(k=='varre'){GS.position.set(-6+a*11%14,3.4+Math.sin(t*4)*.3,-1);GS.rotation.set(t*3,0,t*5)}else{GS.position.set(mix(1.1,-.95,flk)+Math.sin(t*1.3)*.25,mix(.4,2.95,flk)+Math.sin(t*2.1)*.2,-1.0);GS.rotation.set(Math.sin(t*2)*.4,t*1.2,-1.1*flk+Math.sin(t*1.7)*.3)}}
 co(CD,deb||k=='varre');if(CD.visible){if(k=='varre'){CD.position.set(-9+a*10%16,1.2+Math.sin(t*5)*.5,.6);CD.rotation.set(t*4,t*2,t*6)}else{CD.position.set(mix(-1.1,.95,flk)+Math.sin(t*1.1+2)*.2,mix(0,.55,flk)+Math.sin(t*1.8+1)*.15,-.7);CD.rotation.set(flk*t*1.1,flk*t*.7,flk*(t*1.5))}}
 co(TL,k=='varre'||k=='poste'&&wind>.1);if(TL.visible){TL.position.set(-7+(a*13)%15,2.9+Math.sin(t*3)*.6,-2.2);TL.rotation.set(t*3,t*2,t*4)}
 FL.forEach((q,j)=>{q.visible=(deb||wind>.05);if(!q.visible)return;const v=wind>.05?10+6*h2(j,3):1.4*(h2(j,3)-.35);q.position.set(wrap((h2(j,1)-.5)*9+v*t,9),.4+h2(j,2)*4.2+Math.sin(t*3+j)*.2,1.6-h2(j,4)*4.5);q.rotation.set(t*4+j,t*3+j*2,j)});
 RS_.forEach((q,j)=>{q.visible=(deb&&flk>.5)||wind>.05;if(!q.visible)return;const v=wind>.05?26:-22,l=wind>.05?1.6:1.3;q.position.set(wrap((h2(j,11)-.5)*12+v*t,12),.2+h2(j,12)*5.0,1.2-h2(j,14)*6);q.scale.set(l*(.5+h2(j,15)),.018,.018);q.material.color.set(wind>.05?0xfff0d0:0xffffff);q.material.opacity=wind>.05?.55*wind:.4});
 VC.visible=k=='vaca'||k=='alaga'||k=='orbita'||(k=='varre'&&u>.45&&u<.95);vRing.visible=k=='alaga';if(VC.visible){VC.scale.setScalar(1);if(k=='vaca'){VC.position.set(3.2*(.75*(2*cl(a/1.9)-1)**3+.25*(2*cl(a/1.9)-1)),2.5+Math.sin(t*3)*.12,.9);VC.rotation.set(Math.sin(t*3)*.15,-.35,.12*Math.sin(t*4)+.1)}else if(k=='varre'){VC.position.set(mix(-5,6,(u-.45)/.5),1.5+Math.sin(t*4)*.2,-.8);VC.rotation.set(t*2,0,-t*3)}else if(k=='alaga'){VC.position.set(-.1,-.62+Math.sin(t*1.6)*.07,1.0);VC.rotation.set(Math.sin(t*1.3)*.06,-.55,Math.sin(t*1.6)*.06);VC.scale.setScalar(1.05)}
  const w=k=='alaga'?0:1;vL.forEach(([l,x,z,h],n)=>{const q=Math.sin(t*9+n*1.6)*.28*w,b=V(x+q,.2+Math.abs(q)*.2,z);link(l,V(x,.75,z),b,.085);h.position.copy(b)})}
 /* globo */
 if(globo){const top=k=='corre'||k=='fim',R0=top?1.75:k=='pança'?1.75:k=='lua'?1.0:k=='orbita'?1.0:1.38;const esc=k=='escorre'?ss(.12,.62,u):0,bj=k=='bojo'?.17*ss(.02,.3,u):k=='escorre'?.17*(1-esc):0;
  GX.position.set(0,top?-1.45:k=='pança'?.9:k=='lua'?-.55:k=='orbita'?-.1:-.4,k=='pança'?-5:0);GX.scale.setScalar(R0);GX.rotation.set(0,0,top?Math.PI/2:-.25);GB.scale.set(1+bj,1-bj*.25,1+bj);
  let sp=t*.9;if(k=='orbita')sp=1.2;if(k=='escorre')sp=2.2;if(k=='lua')sp=t*1.1;if(k=='corre')sp=t*2.2;if(k=='fim')sp=Math.min(t,st[21]-.6)*1.0;Ge.rotation.y=Gs.rotation.y=sp;Gs.material.opacity=esc;Gs.visible=esc>0;Gc.rotation.y=k=='orbita'?t*2.6:sp*1.05;Gc.material.opacity=k=='orbita'?1:.85*(1-esc);eqR.visible=k!='corre'&&k!='fim'&&k!='lua';
  Gg.position.set(GX.position.x,GX.position.y,GX.position.z-1.6);Gg.scale.setScalar(R0*3.9);
  SE.forEach((g,j)=>{g.visible=(k=='escorre'&&u>.08&&u<.72);if(!g.visible)return;const sx=j%2?1:-1;if(k=='bojo'){g.position.set(sx*(1.38*1.17+.62),-.4+sx*-.25,.3);g.rotation.z=sx*Math.PI/2;g.scale.setScalar(.62*pop(a-du*.3))}else{const sy=j<2?1:-1,m=(t*1.1)%1;g.position.set(sx*(1.72-.35*m),-.4+sy*(.35+.55*m),.8);g.rotation.z=sy>0?-sx*-.3:Math.PI-sx*.3;g.scale.setScalar(.7)}});
  LU.visible=k=='lua';orb.forEach(q=>q.visible=k=='lua');if(LU.visible){const an=-.5+t*.32,p=n=>V(Math.sin(n)*1.36,-.5-Math.cos(n)*.42,Math.cos(n)*1.36);LU.position.copy(p(t*.55-26.4));LU.scale.setScalar(.27);LU.rotation.y=t*.5;orb.forEach((q,j)=>q.position.copy(p(j/40*6.283)))}}
 if(sc=='alaga'){const p=wG.attributes.position;for(let j=0;j<p.count;j++){const x=p.getX(j),z=p.getZ(j);p.setY(j,Math.sin(x*.8+t*1.4+z*.35)*.05+Math.sin(z*1.1+t*1.9)*.06+Math.sin(x*.33-t*.8)*.05)}p.needsUpdate=true;wG.computeVertexNormals()}
 if(sc=='dino'){const rel=k=='relogio';DN.position.set(rel?-1.05:-2.3,0,rel?-2.6:-3.2);DN.rotation.y=rel?-.25:-.1;DN.scale.setScalar(rel?.8:1);const b=V(1.2,2.6,.1),h=rel?V(1.5,4.3+Math.sin(t*2)*.08,.9):V(3.0,3.35+Math.sin(t*1.6)*.1,1.6),m=rel?V(2.2,3.6,.3):V(2.0,4.4,.4),cu=new T.CatmullRomCurve3([b,m,h]);NK.forEach((q,j)=>q.position.copy(cu.getPoint(j/12)));DH.position.copy(h);DH.rotation.set(rel?.12:.2,rel?.15:-.35,Math.sin(t*1.5)*.05);DH.scale.setScalar(1.25);const pp=cu.getPoint(rel?.6:.52),tg=cu.getTangent(rel?.6:.52);RL.visible=true;RL.position.copy(pp);RL.quaternion.setFromUnitVectors(UP,tg);RL.scale.setScalar(rel?1.05+.05*Math.sin(t*6)*ss(.3,.5,u):.95)}
 duck.visible=sc=='fundo';if(duck.visible){duck.position.set(-1.2,.12,-1.7);duck.rotation.set(0,-.4,0);duck.scale.setScalar(.85)}
 ZZ.forEach((q,j)=>{q.visible=k=='onda';if(!q.visible)return;const v=(h2(j,2)+t*.5)%1;q.position.set((h2(j,1)-.5)*7,.3+4*v*h2(j,6),-1-h2(j,4)*5);q.scale.setScalar(.2+.3*h2(j,5));q.material.opacity=.5*(1-v)*ss(.3,.8,u)});
 /* ze */
 Z.visible=!['varre','bojo','escorre','alaga','lua'].includes(k);N.visible=!s.nN&&!stop;if(N.visible){N.position.set(s.N[0],s.N[1],s.N[2]);N.scale.setScalar(s.N[3]);if(k=='voa'||k=='varre'){N.position.x+=Math.sin(t*7)*.04;N.position.y+=Math.sin(t*9)*.04}}
 Z.scale.setScalar(1);Z.rotation.set(0,0,0);Z.position.set(s.zx||0,0,0);
 if(fly&&praca){const w=Math.sin(t*2.6)*.1;Z.position.set(mix(0,-1.0,flk),mix(0,1.55,flk)+Math.sin(t*2.2)*.12*flk,0);Z.rotation.set(0,0,-1.18*flk+w*flk);if(k=='vaca'){Z.position.y-=.75;Z.position.x-=.05}if(i==1){Z.position.y-=.42}}
 if(k=='orbita'){const an=t*2.6-24.6,r=1.3;const pl_=(q,n,y,sc_)=>{q.position.set(Math.sin(n)*r,y-Math.sin(n)*.5,Math.cos(n)*r);q.scale.setScalar(sc_)};pl_(Z,an,-.0,.42);Z.rotation.set(0,an,-1.35);pl_(VC,an-1.35,-.3,.38);VC.rotation.set(0,an-1.15,0)}
 if(k=='poste'){const g=drop;Z.position.set(mix(1.12,-.1,g),mix(1.55,0,g*g)+(1-g)*Math.sin(t*9)*.06,mix(.32,.3,g));Z.rotation.z=mix(1.33,0,g)+(1-g)*Math.sin(t*11)*.05}
 if(k=='onda')Z.position.set(-.1,0,.3);
 if(k=='pança'){Z.position.set(0,-1.0,0)}
 if(['cama','meses','pijama'].includes(k))Z.position.set(0,.34+(k=='pijama'?.06*Math.abs(Math.sin(t*9))*Math.exp(-a*2):0),-.42);
 if(sc=='dino')Z.position.set(k=='relogio'?.75:-.1,.02,k=='relogio'?.6:.4),Z.scale.setScalar(k=='relogio'?.95:1);
 if(k=='corre'||k=='fim'){Z.position.set(0,.31+(k=='corre'?Math.abs(Math.sin(t*11))*.07:0),0);Z.scale.setScalar(.86);if(stop){const g=ss(0,.55,stop);Z.position.x=g*2.1;Z.position.y+=g*.7;Z.rotation.z=-1.3*ss(0,.3,stop)}}
 {let x=E_[s.x||'flat'],p=P[s.p||'idle'];
  if(k=='freia'&&a<TF){x=E_.happy;p=P.idle}if(k=='poste'&&drop>.4){x=E_.worry;p=P.hug}if(k=='onda'&&u>.62){x=E_.shock;p=P.panic}if(k=='meses'&&ng>.5){x=E_.worry;p=P.held}if(stop){x=E_.shock;p=P.voa}if(k=='fim'&&a>1.1&&!stop)p=u<.62?P.shrug:P.you;
  const en=k=='freia'?ss(TF,TF+.2,a):ss(0,.16,a);p=p.map((q,j)=>Array.isArray(q)?q.map((v,m)=>mix(P.idle[j][m],v,.35+.65*en)):q);
  if(p.length&&(s.p=='voa'||s.p=='nada'||stop)&&!(k=='freia'&&a<TF)){const w=Math.sin(t*12)*.12;p=p.map((q,j)=>j==1?[q[0],q[1]+w,q[2]]:j==3?[q[0],q[1]-w,q[2]]:q)}
  if(k=='corre'){const w=Math.sin(t*11);p=p.map((q,j)=>j==1?[q[0],q[1]+w*.12,q[2]+w*.3]:j==3?[q[0],q[1]-w*.12,q[2]-w*.3]:q)}
  if(k=='pança'){const w=Math.abs(Math.sin(t*8))*.05;p=p.map((q,j)=>j==1||j==3?[q[0],q[1],q[2]+w]:q)}
  arms(p,t,k=='poste'&&drop<.5);const br=Math.sin(t*(k=='fim'?6:2.4))*.012;body.scale.set(1-br*.5,1+br,1);HD.position.y=1.72+br*1.5+(talkZ?env*.03:0);
  let lk=s.look||[0,0];if(fly)lk=[Math.sin(t*3)*.5,.2];if(k=='vaca')lk=[mix(-.8,.9,cl(a/1.75)),.8];if(k=='poste')lk=drop>.5?[Math.sin(t*4)*.8,0]:[0,.5];if(k=='onda')lk=u<.62?[.7,.5]:[-.2,.9];if(k=='pança')lk=[0,-1];if(sc=='fundo')lk=[Math.sin(t*3.2)*.9,-.1];if(k=='meses')lk=ng<.5?[-.5,.8]:[.3,.3];if(k=='pensa')lk=[.6,.8];if(k=='corre')lk=[0,-.1];
  HD.rotation.set(-lk[1]*.2+(talkZ?Math.sin(t*6)*.025:0),lk[0]*.4+Math.sin(t*1.1)*.03,Math.sin(t*1.7)*.03+(fly&&flk>.5?.35:0)+(k=='poste'?-.3*(1-drop):0));
  LG.forEach(l=>{const fl_=(fly&&flk>.4)||(k=='poste'&&drop<.5)||k=='orbita'||stop,w=fl_?Math.sin(t*13+l.s*1.57)*.24:k=='corre'?Math.sin(t*11+l.s*1.57)*.34:0,q=k=='corre'?Math.max(0,Math.cos(t*11+l.s*1.57))*.2:0;link(l.a,V(l.s*.18,.5,0),V(l.s*.2,.16+q,.02+w),.145);l.b.position.set(l.s*.21,.09+q,.07+w)});
  const bl=k=='freia'?1:(t*.37+.13)%1<.045||(t*.61+.4)%1<.03?.1:1;const slp=k=='cama'&&u>.72?.12:1;eyes.forEach(([g,q])=>{g.scale.y=x.e*bl*slp;g.scale.x=mix(1,x.e,.5);q.position.set(lk[0]*.045,lk[1]*.045,0)});brows.forEach((q,j)=>{const m=j?1:-1;q.position.y=.215+x.b+(talkZ?env*.012:0);q.rotation.z=Math.PI/2+m*x.r});
  mouth(x.w*(talkZ?1-env*.18:1),x.s,talkZ?.012+env*.12:x==E_.shock?.07:x==E_.happy?.05:0);ball.scale.setScalar(.055*(1+.12*Math.sin(t*8)));cheek.forEach(q=>q.visible=false);scf.visible=false;
  ring.visible=sc=='fundo';CAP.visible=['cama','meses','pijama'].includes(k);bulb.intensity=(s.lp||0)*14+ng*8;bulb.position.set(.2,2.6,2.6);nl.position.set(0,0,.5)}
 if(N.visible){nl.intensity=.4;N.position.y+=Math.sin(t*2.3)*.045;N.lookAt(cam.position.x*.6,cam.position.y,cam.position.z);N.rotation.z+=Math.sin(t*1.9)*.07+(k=='voa'?-.3:0);nb.forEach((q,j)=>{const v=talkN?.02+env*.075*(.5+.5*Math.sin(t*31+j*1.7)):.012;q.scale.set(.02,v,.012)});const q=(t*.43)%1<.04?.15:1;ne.forEach(m=>m.scale.y=.045*q)}else nl.intensity=0;
 R.render(S,cam);o.drawImage(R.domElement,0,0,W,H);
 const vg=o.createRadialGradient(W/2,H*.45,H*.3,W/2,H*.5,H*.72);vg.addColorStop(0,'rgba(5,3,25,0)');vg.addColorStop(1,'rgba(5,3,25,.34)');o.fillStyle=vg;o.fillRect(0,0,W,H);
 if(cover){txt(cover[0],W/2,1420,`900 ${cover[2]||140}px Poppins`,'#fff',30);txt(cover[1],W/2,1612,`900 ${cover[3]||150}px Poppins`,'#ffd23d',32);return}
 if(t<3.7)qbox(t,t<.3?mix(.9,1,ss(0,.3,t)):1-ss(3.5,3.7,t)*.999);
 const PL={3:['SÓ O CHÃO PAROU','#7a4ad0',.1],5:['VENTO VARRENDO TUDO','#c4622a',.1],7:['LÁ VEM O MAR','#1f7fa8',.1],8:['BARRIGA DE ÁGUA','#1f7fa8',.1],10:['SEM O GIRO','#c4622a',.1],11:['FUNDO DO MAR','#c4622a',.1],12:['CIDADES ALAGADAS','#2f6a9a',.1],14:[ng<.5?'6 MESES DE SOL':'6 MESES DE NOITE',ng<.5?'#e07a10':'#4a48b8',.1],16:['A LUA FREIA A TERRA','#3a4ab8',.1],18:['HÁ 70 MILHÕES DE ANOS','#2f8a5a',.1],19:['SEGUE O ZÉ','#ff3d5a',1.0],20:['CONTA NOS COMENTÁRIOS','#ff3d5a',1.6]}[i];
 if(PL)pill(PL[0],270,pop(a-PL[2])*(i==19?1+.03*Math.sin(t*7):1),PL[1],PL[0].length>17?54:PL[0].length>10?62:78);
 if(i==1&&t>3.75){big('1.667 km/h',300,pop(t-3.75),'#ffd23d',120);big('no Equador',390,pop(t-3.95),'#fff',60)}
 if(i==8){big('≈ 8 km',1265,pop(a-3.0),'#ffd23d',104);txt('(desenho exagerado)',W/2,1335,'800 40px Poppins','#fff',10)}
 if(i==14){const n=ng<.5?Math.min(182,1+Math.floor(181*cl(a/(du*.44)))):Math.min(182,1+Math.floor(181*cl((a-du*.5)/(du*.45))));big('dia '+n,420,pop(a-.15),ng<.5?'#ffd23d':'#5cf2ff',96)}
 if(i==16){big('+ 1,7 milésimo de segundo',1270,pop(a-3.6),'#ffd23d',64);big('por século',1350,pop(a-3.9),'#fff',60)}
 if(i==18)big('1 dia = 23h30',420,pop(a-1.9),'#ffd23d',96);
 captions(i,t)};
window.shots=st;window.frames=D.frames;window.ready=true;