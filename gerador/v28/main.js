import * as T from 'three';
import {RoomEnvironment} from '/node_modules/three/examples/jsm/environments/RoomEnvironment.js';
const D=await (await fetch('t'+(new URLSearchParams(location.search).get('v')||'')+'.json')).json(),L=D.lines;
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
function qbox(a,k){o.save();o.translate(W/2,205);o.scale(k,k);o.shadowColor='rgba(5,3,25,.45)';o.shadowBlur=26;o.shadowOffsetY=8;o.fillStyle='#fff';o.beginPath();o.roundRect(-405,-84,810,206,42);o.fill();o.shadowColor='transparent';o.fillStyle='#ff3d5a';o.beginPath();o.roundRect(-215,-122,430,72,36);o.fill();o.textAlign='center';o.fillStyle='#fff';o.font='800 38px Poppins';o.fillText('PERGUNTA DO DIA',0,-72);o.fillStyle='#1c1440';o.font='900 52px Poppins';o.fillText('E se você largasse uma bola',0,22,750);o.fillText('de boliche do espaço?',0,90,750);o.restore()}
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
const d3_=new T.Object3D(),sety=(m,i,x,y,z,sx=1,sy=1,sz=1,rx=0,ry=0,rz=0)=>{d3_.position.set(x,y,z);d3_.scale.set(sx,sy,sz);d3_.rotation.set(rx,ry,rz);d3_.updateMatrix();m.setMatrixAt(i,d3_.matrix)};
const EA=pl(earT,S,{fog:false}),AT=new T.Mesh(new T.SphereGeometry(1,64,48),new T.ShaderMaterial({transparent:true,depthWrite:false,side:1,blending:T.AdditiveBlending,vertexShader:'varying vec3 n,v;void main(){vec4 w=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-w.xyz);gl_Position=projectionMatrix*w;}',fragmentShader:'varying vec3 n,v;void main(){float f=pow(clamp(-dot(n,v)*3.2,0.,1.),1.6);gl_FragColor=vec4(vec3(.25,.6,1.)*f*.9,f);}'}));S.add(AT);EA.castShadow=EA.receiveShadow=false;
const terra=(x,y,z,s,r=0,rx=.3)=>{EA.visible=AT.visible=true;EA.position.set(x,y,z);EA.scale.setScalar(s);EA.rotation.set(rx,r,0);AT.position.copy(EA.position);AT.scale.setScalar(s*1.06)};
const AS=new T.Group();S.add(AS);{el(whi,0,.62,0,.27,.27,.26,AS);el(M(0xffb03a,.1,{metalness:.7}),0,.62,.09,.2,.18,.2,AS);el(whi,0,.12,0,.24,.32,.2,AS);rb(met,.36,.4,.16,.05,0,.16,-.22,AS);AS.userData=[-1,1].map(s=>{const a=cy(whi,AS),h=el(M(0xff5a3a,.5),0,0,0,.08,null,null,AS),l=cy(whi,AS),b=el(whi,0,0,0,.1,.08,.14,AS);return{s,a,h,l,b}})}
const astro=t=>AS.userData.forEach(q=>{const h=V(q.s*.55,.3+.2*Math.sin(t*2.4+q.s),.1);link(q.a,V(q.s*.2,.28,0),h,.075);q.h.position.copy(h);const f=V(q.s*.2,-.52+.05*Math.sin(t*2+q.s),.08*Math.sin(t*1.7+q.s*2));link(q.l,V(q.s*.12,-.1,0),f,.09);q.b.position.copy(f)});
const PT=new T.InstancedMesh(new T.SphereGeometry(1,12,10),bas(0xffffff),64);PT.frustumCulled=false;for(let i=0;i<64;i++)PT.setColorAt(i,new T.Color(0xffffff));S.add(PT);
/* V28: e se voce largasse uma bola de boliche do espaco */
const CUR=!!Q.get('v');
Object.assign(P,{toca:[[-.62,1.2,.3],[-.5,1.42,.62],[.7,1.1,.1],[.92,1.6,.22],0,0],pega:[[-.6,.9,.2],[-.7,.75,.4],[.7,1.2,.3],[.92,1.5,.62],0,0],solta:[[-.6,.88,.2],[-.55,.72,.45],[.62,1.0,.35],[.62,1.18,.72],0,0],aceno:[[-.58,.78,.06],[-.45,.62,.35],[.72,1.2,.1],[.85,1.72,.2],0,0],voa:[[-.7,1.15,.2],[-.95,1.45,.35],[.66,1.0,.3],[.6,1.2,.65],0,0],mostra:[[-.58,.78,.06],[-.5,.6,.24],[.66,1.0,.3],[.62,1.42,.62],0,0],cesta:[[-.55,.85,.3],[-.28,.85,.62],[.66,1.0,.2],[.5,1.42,.55],0,0]});
/* Terra com mais detalhe para ficar de perto */
EA.material.map=ptex((x,y,z)=>{const n=earN(x*1.6,y*1.6,z*1.6),cw=fb(x*7+9,y*12,z*7+1,6);let c=n>.5?lm([92,168,82],[206,184,112],(n-.5)*7):lm([16,64,165],[46,140,220],(n-.32)*5);if(Math.abs(y)>.9)c=[242,248,255];return lm(c,[255,255,255],(cw-.47)*5)},1536,768);EA.material.emissive=new T.Color(0x0a1a40);
/* bola de boliche em duas metades, com brasa por dentro */
const bT=ptex((x,y,z)=>{const v=fb(x*3+2,y*3+5,z*3,5),w=Math.abs(Math.sin((x+y*1.4+v*3)*4));return lm(lm([38,18,120],[126,52,220],v*1.4),[90,200,255],Math.pow(1-w,6)*.9)},512,256);
const BL=new T.Group();S.add(BL);const bM=new T.MeshStandardMaterial({map:bT,roughness:.14,emissive:0xff3a08,emissiveIntensity:0,side:2});
const bH=[-1,1].map(s=>{const g=new T.Group();BL.add(g);const q=new T.Mesh(new T.SphereGeometry(1,40,36,0,Math.PI),bM);q.rotation.y=s*Math.PI/2;q.castShadow=true;g.add(q);return g});
const bI=el(bas(0xffa028),0,0,0,.9,null,null,BL);bI.castShadow=false;
for(const[x,y]of[[-.36,.5],[-.1,.52],[-.2,.18]]){const d=V(x,y,Math.sqrt(1-x*x-y*y)),q=new T.Mesh(new T.CylinderGeometry(.105,.105,.05,28),bas(0x07040f));q.position.copy(d).multiplyScalar(.985);q.quaternion.setFromUnitVectors(UP,d);bH[0].add(q);const r=new T.Mesh(new T.TorusGeometry(.108,.014,8,28),M(0xd8c8ff,.3));r.position.copy(d);r.quaternion.setFromUnitVectors(V(0,0,1),d);bH[0].add(r)}
const crM=bas(0xffc040,{transparent:true});[[-1,-.2,-.35],[-1,-.55,.1],[1,.45,.15],[1,-.1,.5],[1,-.6,-.2]].forEach(([s,y0,dy],i)=>{const ps=[];for(let j=0;j<7;j++){const an=s*(.04+j*.17),y=y0+dy*j/6+(j%2?.07:-.05),r=Math.sqrt(1-y*y);ps.push(V(Math.sin(an)*r,y,Math.cos(an)*r).multiplyScalar(1.004))}bH[s<0?0:1].add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(ps,false,'catmullrom',.05),40,.022,6),crM))});
const bola=(x,y,z,s,o_={})=>{const{h=0,g=0,c=0,rx=0,ry=.1,rz=.2}=o_;BL.visible=true;BL.position.set(x,y,z);BL.scale.setScalar(s);BL.rotation.set(rx,ry,rz);bM.emissiveIntensity=h*.6;bM.color.setRGB(1,1-.72*h,1-.95*h);bH[0].position.x=-g;bH[1].position.x=g;bH[0].rotation.z=g*.5;bH[1].rotation.z=-g*.5;bI.visible=g>.01;crM.opacity=c;crM.visible=c>.02};
/* riscos de vento, arco do ar espremido */
const RI=new T.InstancedMesh(BG,bas(0xbfe4ff,{transparent:true,opacity:.6}),40);RI.frustumCulled=false;S.add(RI);
const risco=(t,v)=>{RI.visible=true;for(let j=0;j<40;j++){const q=(h2(j,1)+t*v*(.7+.6*h2(j,2)))%1;sety(RI,j,mix(4.5,-4.5,q),-.6+5.4*h2(j,3),-3+3.6*h2(j,4),.5+1.1*h2(j,5),.014,.014)}RI.instanceMatrix.needsUpdate=true};
const ARc=[0,1,2].map(i=>{const q=new T.Mesh(new T.SphereGeometry(1,48,20,0,6.2832,Math.PI*.5,Math.PI*.5),new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{c:{value:new T.Color([0xffe0a0,0xffa040,0xff5a18][i])},op:{value:.4}},vertexShader:'varying vec3 n;void main(){n=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 n;uniform vec3 c;uniform float op;void main(){float f=pow(clamp(-n.y,0.,1.),1.8);gl_FragColor=vec4(c*f*op,f*op);}'}));S.add(q);return q});
/* estacao espacial por fora */
const Or=mk('orb'),Gl=mk('glo');
const HB=new T.Group();Or.add(HB);{const c=(x0,x1,r,m)=>{const q=new T.Mesh(new T.CylinderGeometry(r,r,x1-x0,48),m);q.rotation.z=Math.PI/2;q.position.x=(x0+x1)/2;q.castShadow=q.receiveShadow=true;HB.add(q)};c(-6,.9,1.2,M(0xe6e9f4,.45));c(.9,1.15,1.0,met);c(1.15,1.5,.72,M(0xf0a030,.5));for(const x of[-3.6,-2.2,-.75,.75])c(x,x+.1,1.23,M(0x9aa4c0,.4));for(const x of[-2.9,.1]){const w=el(M(0x0d2a5a,.1),x,.35,1.1,.26,.26,.08,HB);const r=new T.Mesh(new T.TorusGeometry(.28,.05,10,40),met);r.position.set(x,.35,1.13);r.rotation.x=-.28;HB.add(r)}
 rb(M(0xff5a3a,.5),1.2,.12,.05,.02,-1.5,-.35,1.18,HB);}
const SPN=new T.Group();Or.add(SPN);for(let i=0;i<3;i++){const g=new T.Group();g.position.set(i*1.75,0,0);SPN.add(g);rb(M(0xd88a1c,.35,{metalness:.35,emissive:0x8a4a00,emissiveIntensity:.35}),1.5,3.2,.05,.02,0,0,0,g);for(let k=0;k<7;k++)rb(dk,1.5,.03,.07,.01,0,-1.4+k*.466,0,g);rb(whi,.05,3.3,.08,.01,0,0,0,g)}link(cy(met,SPN),V(-2.6,0,-.05),V(4.6,0,-.05),.07);
/* porta trancada */
const PO=new T.Group();S.add(PO);{const q=new T.Mesh(new T.CylinderGeometry(1.18,1.18,.3,60),M(0xdfe4f2,.45));q.rotation.x=Math.PI/2;q.castShadow=q.receiveShadow=true;PO.add(q);const r=new T.Mesh(new T.TorusGeometry(1.12,.11,14,60),M(0xff8a2a,.4));r.position.z=.14;PO.add(r);for(let i=0;i<12;i++){const a=i/12*6.283;el(met,Math.cos(a)*1.12,Math.sin(a)*1.12,.25,.05,.05,.04,PO)}const d=new T.Mesh(new T.CylinderGeometry(.96,.96,.12,60),M(0xf4f6ff,.4));d.rotation.x=Math.PI/2;d.position.z=.18;d.receiveShadow=true;PO.add(d);const w=new T.Mesh(new T.TorusGeometry(.26,.04,10,40),redM);w.position.set(-.45,-.1,.38);PO.add(w);for(let i=0;i<3;i++){const a=i*2.094;link(cy(redM,PO),V(-.45,-.1,.38),V(-.45+.26*Math.cos(a),-.1+.26*Math.sin(a),.38),.025)}plate('TRANCADO','#ff3d5a',.98,PO,0,.6,.27,512,128,80)}
/* chave, celular, maleta e bolsa */
const gold=M(0xffc428,.25,{metalness:.55,emissive:0x7a4a00,emissiveIntensity:.35});
const KY=new T.Group();S.add(KY);{const r=new T.Mesh(new T.TorusGeometry(.17,.055,14,40),gold);r.position.y=.32;KY.add(r);link(cy(gold,KY),V(0,.16,0),V(0,-.4,0),.045);rb(gold,.16,.07,.06,.01,.1,-.34,0,KY);rb(gold,.12,.07,.06,.01,.08,-.2,0,KY);const l=new T.Mesh(new T.TorusGeometry(.07,.015,8,24),met);l.position.y=.52;KY.add(l);const c=rb(M(0xff3d6a,.4),.24,.2,.06,.02,.0,.72,0,KY);const f=new T.Mesh(new T.ConeGeometry(.19,.14,4),M(0x3ad0ff,.4));f.rotation.y=.785;f.scale.z=.35;f.position.set(0,.88,0);KY.add(f);rb(whi,.07,.1,.02,.005,0,.67,.035,KY)}
const CE=new T.Group();S.add(CE);rb(M(0x1a1d30,.25),.62,1.16,.08,.05,0,0,0,CE);{const m=new T.Mesh(new T.PlaneGeometry(.54,1.02),bas(0xffffff,{map:canv(270,510,(g,w,h)=>{const r=g.createLinearGradient(0,0,w,h);r.addColorStop(0,'#5a3aff');r.addColorStop(1,'#ff5aa0');g.fillStyle=r;g.fillRect(0,0,w,h);g.fillStyle='#fff';g.textAlign='center';g.font='900 74px Poppins';g.fillText('12:45',w/2,130);const cs=['#ffd23d','#3ad0a0','#ff7a3a','#4aa8ff','#fff','#ff4a6a'];cs.forEach((c,i)=>{g.fillStyle=c;g.beginPath();g.roundRect(30+(i%3)*76,300+(i/3|0)*86,58,58,14);g.fill()})})}));m.position.z=.045;CE.add(m)}
const FER=[];const MA=new T.Group();S.add(MA);const maT=new T.Group();{const r=M(0xe8283c,.4);rb(r,1.0,.34,.5,.04,0,-.17,0,MA);MA.add(maT);maT.position.set(0,0,-.25);rb(r,1.0,.2,.5,.04,0,.1,.25,maT);const h=new T.Mesh(new T.TorusGeometry(.13,.03,10,24,Math.PI),dk);h.position.set(0,.2,.25);maT.add(h);for(const s of[-1,1])rb(yel,.1,.12,.04,.01,s*.28,-.03,.265,MA)}
for(let i=0;i<5;i++){const g=new T.Group();S.add(g);if(i%3==0){link(cy(met,g),V(0,-.25,0),V(0,.12,0),.035);const q=new T.Mesh(new T.TorusGeometry(.08,.035,8,20,4.6),met);q.position.y=.2;q.rotation.z=2.4;g.add(q)}else if(i%3==1){link(cy(M(0xffb81c,.4),g),V(0,-.05,0),V(0,.22,0),.06);link(cy(met,g),V(0,-.3,0),V(0,-.05,0),.02)}else{link(cy(wood,g),V(0,-.28,0),V(0,.14,0),.035);rb(dk,.3,.12,.12,.02,0,.18,0,g)}FER.push(g)}
const BG_=new T.Group();S.add(BG_);{const m=M(0xf2efe4,.8);rb(m,.8,.5,.42,.1,0,0,0,BG_);rb(M(0x5a78c8,.7),.82,.1,.44,.03,0,.06,0,BG_);const h=new T.Mesh(new T.TorusGeometry(.2,.03,8,24,Math.PI),M(0x5a78c8,.7));h.position.y=.25;BG_.add(h);for(const[x,z]of[[-.25,.05],[.24,-.02]]){link(cy(met,BG_),V(x,.2,z),V(x*1.2,.5,z),.03);el(yel,x*1.22,.52,z,.06,null,null,BG_)}}
/* cadeira de praia, pinos, balde de pipoca */
const CH=new T.Group();S.add(CH);{const st_=canv(256,256,g=>{for(let i=0;i<8;i++){g.fillStyle=i%2?'#fff':'#12b8c8';g.fillRect(i*32,0,32,256)}});const m=new T.MeshStandardMaterial({map:st_,roughness:.8,side:2});const a=new T.Mesh(new T.PlaneGeometry(1.2,1.5),m);a.position.set(0,1.1,-.52);a.rotation.x=-.25;a.castShadow=a.receiveShadow=true;CH.add(a);const b=new T.Mesh(new T.PlaneGeometry(1.2,.85),m);b.rotation.x=-Math.PI/2+.08;b.position.set(0,.36,.05);b.receiveShadow=true;CH.add(b);for(const s of[-1,1]){link(cy(whi,CH),V(s*.63,.3,-.34),V(s*.63,1.86,-.73),.035);link(cy(whi,CH),V(s*.63,.36,.5),V(s*.63,.34,-.4),.035);link(cy(whi,CH),V(s*.63,.36,.45),V(s*.63,-.12,-.35),.03);link(cy(whi,CH),V(s*.63,.36,-.3),V(s*.63,-.12,.5),.03)}}
const PN=[...Array(4)].map(()=>{const g=new T.Group();S.add(g);const p=[[0,-.5],[.13,-.5],[.2,-.2],[.17,.0],[.075,.22],[.07,.3],[.11,.42],[.08,.53],[0,.56]].map(v=>new T.Vector2(v[0],v[1]));const q=new T.Mesh(new T.LatheGeometry(new T.SplineCurve(p).getPoints(36),30),whi);q.castShadow=true;g.add(q);for(const y of[.2,.28]){const r=new T.Mesh(new T.TorusGeometry(.075,.014,8,28),redM);r.rotation.x=Math.PI/2;r.position.y=y;g.add(r)}return g});
const BD=new T.Group();S.add(BD);{const q=new T.Mesh(new T.CylinderGeometry(.34,.24,.55,40,1,true),new T.MeshStandardMaterial({map:canv(512,64,g=>{for(let i=0;i<16;i++){g.fillStyle=i%2?'#fff':'#f0324a';g.fillRect(i*32,0,32,64)}}),roughness:.7,side:2}));q.castShadow=true;BD.add(q)}
const PP=new T.InstancedMesh(new T.IcosahedronGeometry(1,1),M(0xfff3c8,.9,{emissive:0x4a3a10,emissiveIntensity:.4}),90);PP.frustumCulled=false;S.add(PP);
const OB=new T.Mesh(new T.TorusGeometry(1,.007,8,120),bas(0xffffff,{transparent:true,opacity:.35}));S.add(OB);
const SE_=new T.Group();S.add(SE_);{const m=bas(0xff3d5a);const c=cy(m,SE_);link(c,V(0,0,0),V(0,-.3,0),.028);const q=new T.Mesh(new T.ConeGeometry(.075,.14,18),m);q.position.y=-.36;q.rotation.x=Math.PI;SE_.add(q)}
const FR=new T.Mesh(new T.PlaneGeometry(1,1),bas(0xffffff));FR.visible=false;S.add(FR);
const trail=(w,R0,sc,dw=.085,f=null)=>{PT.visible=true;for(let j=0;j<64;j++){const v=w+.1+j*dw,r=f?f(j):R0,z=j<44?sc*(1-j/46):0;sety(PT,j,Math.cos(v)*r,1.95+Math.sin(v)*r,.0,z,z,z*.7);PT.setColorAt(j,cc(0xffd23d,0xff5a3d,j/44))}PT.instanceMatrix.needsUpdate=true;PT.instanceColor.needsUpdate=true};
const CF={orb:[0x030212,0x0c0a34,2.2,.9,0xfff4e4,3.1,-3.5,5,5.5,0xb0c0ff,0x2a4a9a,.95,.32],glo:[0x040216,0x120a3a,1.8,1.0,0xfff4e4,3.2,-5,4,6,0xb0b8ff,0x2a2a6a,.6,.24]};
const DEF={
abre:{s:'orb',c:[-.2,2.0,7.0,-.1,1.62,0],d:[-.25,1.85,6.2,-.14,1.55,0],p:'toca',x:'shock',nN:1},
racha:{s:'orb',c:[-.4,1.85,5.9,-.2,1.62,0],d:[-.5,1.8,5.4,-.24,1.62,0],p:'panic',x:'shock',N:[.62,2.95,.1,.42]},
solta:{s:'orb',c:[.35,2.0,7.0,.08,1.65,0],d:[.15,1.9,6.2,.1,1.6,0],p:'solta',x:'worry',nN:1},
corre:{s:'orb',c:[-.7,2.1,7.8,.05,1.8,0],d:[.3,1.9,7.0,.05,1.8,0],p:'voa',x:'shock',N:[-.78,2.85,.2,.44]},
escolha:{s:'orb',c:[.1,2.1,7.2,.05,1.85,0],d:[0,1.95,6.2,0,1.75,0],p:'pega',x:'shock',nN:1},
chave:{s:'orb',c:[.35,1.9,6.0,.1,1.7,0],d:[.25,1.85,5.6,.1,1.7,0],p:'mostra',x:'happy',nN:1},
celular:{s:'orb',c:[-.3,1.9,5.6,0,1.75,0],d:[-.1,1.9,5.2,0,1.75,0],N:[-.42,1.8,.2,1.15]},
bolsa:{s:'orb',c:[-.5,2.1,7.6,0,1.9,0],d:[.3,1.95,6.9,.05,1.85,0]},
cabeca:{s:'orb',c:[.2,1.9,7.0,0,1.95,0],d:[.05,1.85,6.4,0,1.95,0],p:'cheeks',x:'worry',nN:1},
meses:{s:'glo',c:[-.3,2.3,8.8,0,1.95,0],d:[.3,2.1,8.0,0,1.95,0],N:[-.92,3.0,.5,.4]},
espera:{s:'orb',c:[-.5,2.0,7.3,0,1.5,0],d:[-.2,1.9,6.4,0,1.45,0],p:'hips',x:'smug',nN:1,sit:1},
volta:{s:'glo',c:[.3,2.4,8.8,0,1.95,0],d:[-.2,2.1,8.1,0,1.95,0],N:[.92,3.0,.5,.4]},
tchau:{s:'orb',c:[0,2.0,7.6,0,1.75,0],d:[.1,1.95,7.0,0,1.75,0],p:'aceno',x:'happy',nN:1,sit:1},
curva:{s:'glo',c:[-.2,1.9,8.6,0,1.95,0],d:[.2,2.1,7.9,0,1.95,0],N:[-.92,3.0,.5,.4]},
para:{s:'orb',c:[-.3,2.0,6.6,0,1.6,0],d:[-.1,1.9,5.8,0,1.55,0],p:'held',x:'smug',nN:1},
reto:{s:'orb',c:[-.5,2.6,8.2,.15,1.3,0],d:[-.2,2.5,7.6,.15,1.2,0],p:'hips',x:'worry',N:[.95,2.35,.1,.4]},
pipoca:{s:'orb',c:[.3,2.0,6.4,.0,1.65,0],d:[.1,1.9,5.7,0,1.6,0],p:'cesta',x:'happy',nN:1},
freio:{s:'glo',c:[.2,2.2,8.7,0,1.95,0],d:[-.2,2.0,7.9,0,1.95,0],N:[.92,3.0,.5,.4]},
brasa:{s:'glo',c:[-.4,1.7,7.4,0,1.95,0],d:[.3,1.9,6.6,0,1.95,0],N:[-.88,3.12,.3,.4]},
some:{s:'orb',c:[.3,2.0,7.2,.1,1.75,0],d:[.1,1.95,6.4,.1,1.75,0],p:'pega',x:'shock',nN:1},
fim:{s:'orb',c:[-.2,2.0,6.6,0,1.65,0],d:[.05,1.95,6.1,0,1.65,0],p:'shrug',x:'worry',nN:1}};
const SH=L.map(l=>({k:l.k,...DEF[l.k]}));
const st=L.map((l,i)=>i?l.t-.12:0);st.push(D.frames/D.fps);
/* FRAME */
window.draw=(f,cover)=>{const t=f/D.fps;let i=0;while(i<SH.length-1&&t>=st[i+1])i++;const s=SH[i],a=t-st[i],du=st[i+1]-st[i];
 const u=cl(a/du),k=s.k,sc=s.s,env=(D.env[f]||0)*.6+(D.env[f+1]||0)*.4,e=u*(1.6-.6*u),is=(...l)=>l.includes(k);
 for(const n in sets)sets[n].visible=n==sc;const wz=L[i].w!='n',on=t>=L[i].t-.03&&t<L[i].t+L[i].d,talkZ=wz&&on,talkN=!wz&&on;
 const cp=s.c.map((v,j)=>mix(v,s.d[j],e)),po=V(cp[0],cp[1],cp[2]),lo=V(cp[3],cp[4],cp[5]);if(cover){po.set(-.2,2.0,6.7);lo.set(-.05,1.95,0)}po.sub(lo).multiplyScalar(1.08).add(lo);if(k!='racha')po.lerp(lo,.12*Math.exp(-a*7)*(i?1:0));
 const sk={abre:.016,racha:.03+.05*Math.exp(-a*4),corre:.012,brasa:.03}[k]||0;
 po.x+=Math.sin(t*61)*sk+Math.sin(t*.9)*.03;po.y+=Math.cos(t*53)*sk+Math.sin(t*.7)*.02;cam.position.copy(po);cam.up.set(is('abre','racha')?.06+Math.sin(t*1.5)*.03:Math.sin(t*.8)*.02,1,0);cam.lookAt(lo);cam.updateMatrixWorld();sky.position.copy(cam.position);
 const c=CF[sc];U.a.value.set(c[0]);U.b.value.set(c[1]);U.s.value=c[2];U.n.value=c[3];U.t.value=t;U.be.value=0;key.color.set(c[4]);key.intensity=c[5];key.position.set(c[6],c[7],c[8]);key.target.position.set(0,1,0);hemi.color.set(c[9]);hemi.groundColor.set(c[10]);hemi.intensity=c[11];S.environmentIntensity=c[12];S.fog=null;rim.color.set(0xa8c0ff);rim.intensity=1.6;lamp.intensity=.4;nl.distance=3;
 for(const q of[...FL_,...FM,duck,EA,AT,AS,PT,BL,RI,...ARc,PO,KY,CE,MA,...FER,BG_,CH,...PN,BD,PP,OB,SE_])q.visible=false;FOG.intensity=0;scf.visible=false;FM.forEach(q=>q.material.color.set(0x8a8494));
 Z.visible=!!s.p;N.visible=!!s.N&&!cover;if(N.visible){N.position.set(...s.N.slice(0,3));N.scale.setScalar(s.N[3])}
 const fl=.06*Math.sin(t*1.7);Z.scale.setScalar(1);Z.position.set(0,.05+fl,0);Z.rotation.set(0,0,.05*Math.sin(t*1.1));let x=E_[s.x||'flat'],p=P[s.p||'idle'];
 HB.visible=SPN.visible=!is('abre','racha','some','fim','reto');HB.position.set(-1.7,3.0,-4.4);HB.rotation.set(0,.25,.08);SPN.position.set(.6,4.9,-8);SPN.rotation.set(.25,-.2,.12);
 if(sc=='orb'){const v=is('abre','racha')?.03:k=='corre'?.16:.022;terra(2.2,-20.6,-18,19,t*v+2,-1.15)}
 const spin=t*.5;let q0=null;
 if(is('abre','racha')){const g=k=='racha'?.05+.13*ss(.1,1.6,a):.0,cr=k=='abre'?.25+.75*ss(1.0,2.4,a):1;Z.position.set(.5,-.1+fl,-.25);const bx=(k=='racha'?-.6:-.62)+Math.sin(t*37)*.012,by=1.62+Math.cos(t*41)*.012;bola(bx,by,.42,k=='abre'?.45:.47,{h:.55+.25*Math.sin(t*13),g,c:cr,ry:.12+.05*Math.sin(t*3),rz:.1+.05*Math.sin(t*2.3)});
  is0=f==0;fogo(0,56,bx,by-.12,.1,1.15,2.5,t,1);fogo(56,16,bx,by-.42,.72,.95,.8,t*1.1,.55);is0=false;FOG.color.set(0xff8a30);FOG.position.set(bx,by,1.4);FOG.intensity=11+3*Math.sin(t*19);
  RI.visible=true;for(let j=0;j<40;j++){const q=(h2(j,1)+t*(1.6+h2(j,2)))%1;sety(RI,j,(h2(j,3)-.5)*6,mix(-2,5.5,q),-3+2.4*h2(j,4),.012,.4+.8*h2(j,5),.012)}RI.instanceMatrix.needsUpdate=true;
  if(k=='abre')fumo(-.08,1.5,.75,t,.38,.6);else fumo(bx,2.6,-.1,t,.6,1.3);
  if(k=='racha')PT.visible=true;if(PT.visible){for(let j=0;j<64;j++){const v=(h2(j,1)+t*1.3)%1,an=h2(j,2)*6.283,r=.3+1.2*v;const z=.045*(1-v)*ss(0,.3,a);sety(PT,j,bx+Math.cos(an)*r,by+Math.sin(an)*r*.7+v*.9,.5+.3*h2(j,4),z,z,z);PT.setColorAt(j,cc(0xffe08a,0xff5a1a,v))}PT.instanceMatrix.needsUpdate=true;PT.instanceColor.needsUpdate=true}
  if(k=='abre')p=p.map((q,j)=>j==1?[-.57+.02*Math.sin(t*40),1.5,.98]:j==0?[-.66,1.05,.5]:q)}
 if(k=='solta'){const rw=1-ss(.1,.85,a),d=ss(1.25,du,a);bola(mix(.62,.98,d),1.42+.05*Math.sin(t*2)+.12*d,mix(.85,.5,d),.36,{h:.7*rw,c:rw,g:.12*rw,rz:.2+a*.25,rx:a*.15});if(rw>.05){fogo(0,40,.62,1.35,.6,.8,1.6,-t+20,rw);risco(9-t,1.2)}if(a>1.3){p=[p[0],p[1],[.68,1.05,.3],[.86,1.02,.55],0,0];x=E_.worry}}
 if(k=='corre'){risco(t,1.5);Z.position.set(-.38,.1+fl,0);Z.rotation.z=-.16+.04*Math.sin(t*5);bola(.78,1.75+.05*Math.sin(t*3.1),.4,.4,{rz:t*.6,rx:.2});SPN.position.x=1.4;HB.position.y=3.55}
 if(k=='escolha'){const d=ss(0,3.2,a);Z.position.x=-.3;MA.visible=true;MA.position.set(mix(.72,1.25,d),mix(1.35,3.2,d),mix(.7,-3.2,d));MA.rotation.set(.3+a*.35,-.4+a*.3,.25+a*.25);maT.rotation.x=-1.4*ss(.1,.7,a);FER.forEach((g,j)=>{const q=Math.max(0,a-.25-j*.1);g.visible=q>0;g.position.set(MA.position.x+(j-2)*.28*Math.min(1.6,q),MA.position.y+.2+(.25+.2*h2(j,3))*q,MA.position.z+.1*q);g.rotation.set(q*1.1+j,q*.8,q*1.4+j*2);g.scale.setScalar(1.15)});if(a>1.45){x=E_.flat;p=P.shrug}if(a>1.45){KY.visible=CE.visible=true;const z=pop(a-1.6)||.001;KY.position.set(.8,1.62,.7);KY.scale.setScalar(.55*z);KY.rotation.set(0,.4*Math.sin(t*2),-.3);CE.position.set(-.82,1.55,.7);CE.scale.setScalar(.5*z);CE.rotation.set(0,.3,.15);Z.position.x=mix(-.3,-.02,ss(1.4,1.8,a));MA.visible=a<2.2}}
 if(k=='chave'){Z.position.x=-.12;KY.visible=true;x=E_.happy}
 if(k=='celular'){CE.visible=true;CE.position.set(.58,1.6+.04*Math.sin(t*2),.4);CE.rotation.set(0,-.35,-.12+.06*Math.sin(t*3));CE.scale.setScalar(.95)}
 if(k=='bolsa'){AS.visible=BG_.visible=true;AS.position.set(-.36,1.55+fl,0);AS.scale.setScalar(1.45);AS.rotation.set(.1,.35,-.15+.1*Math.sin(t*1.3));astro(t*1.6);const d=ss(.2,1,u);BG_.position.set(mix(.25,1.05,d),mix(1.5,2.75,d),mix(.4,-1.6,d));BG_.rotation.set(a*.5,a*.7,.2+a*.4);BG_.scale.setScalar(.95)}
 if(k=='cabeca'){BG_.visible=true;BG_.position.set(.05+.06*Math.sin(t*4),mix(3.6,2.95,ss(0,1.4,a)),.2);BG_.rotation.set(.3,a*1.4,.2*Math.sin(t*3));BG_.scale.setScalar(.85)}
 if(sc=='glo'&&k!='brasa'){const cu=k=='curva';terra(0,1.95,-.1,.8,t*.2+2);AT.scale.setScalar(.86);OB.visible=true;OB.position.set(0,1.95,0);OB.scale.setScalar(1.15);
  const w=1.2-(a*(k=='meses'?3.4:k=='volta'?2.1:k=='curva'?1.0:3.6));let R0=1.15;
  if(k=='meses'){const q=ss(.62,.94,u);R0=mix(1.15,.8,q);BG_.visible=u<.95;BG_.position.set(Math.cos(w)*R0,1.95+Math.sin(w)*R0,.12);BG_.scale.setScalar(.34*(1-.5*q));BG_.rotation.set(t,t*1.4,0);trail(w,R0,.03,.05);if(q>.15)fogo(0,30,BG_.position.x,BG_.position.y-.05,.2,.42,.7,t,q*(u<.95?1:Math.max(0,1-(u-.95)*18)))}
  else{if(k=='freio'){R0=mix(1.25,.93,u);OB.visible=false;trail(w,R0,.026,.16,j=>R0+.0065*j)}else trail(w,R0,.03);bola(Math.cos(w)*R0,1.95+Math.sin(w)*R0,.12,cu?.16:.14,{rz:t,h:k=='freio'?.5*ss(.7,1,u):0})}
  if(cu){SE_.visible=true;SE_.position.set(Math.cos(w)*(R0-.14),1.95+Math.sin(w)*(R0-.14),.3);SE_.rotation.z=w-Math.PI/2;SE_.scale.setScalar(.75+.15*Math.sin(t*9));}
  if(k=='volta'){const h=ss(0,1,u);key.position.set(-5*Math.cos(h*2),4,6)}}
 if(s.sit){CH.visible=true;CH.position.set(0,.1+fl,0);Z.position.set(0,.08+fl,-.06);Z.rotation.z=0;PN.forEach((g,j)=>{g.visible=k=='espera'||j<2;g.position.set([.95,1.25,-1.0,1.0][j],[.75,1.35,1.15,2.1][j]+.06*Math.sin(t*1.5+j),[.2,-.6,-.3,-.9][j]);g.rotation.set(.2*Math.sin(t+j),0,.25*Math.sin(t*.9+j*2));g.scale.setScalar(.85)});duck.visible=k=='espera';duck.position.set(-.85,2.5+.05*Math.sin(t*2),-.2);duck.rotation.set(0,-.3,.2*Math.sin(t*1.6));duck.scale.setScalar(1.15);
  if(k=='tchau'){const T0=.98,n=Math.min(2,Math.floor(a/T0)),q=(a-n*T0)/(n==2?du-2*T0:T0);if(n==1)bola(mix(-2.3,-.1,ss(0,1,q)),mix(3.4,2.75,q),mix(-5,.2,q),.36,{rz:-t*2});else bola(mix(-.1,2.4,ss(0,1,q)),mix(2.75,3.5,q),mix(.2,-5,q),.36,{rz:-t*2});x=n==1?E_.shock:E_.happy;const w=Math.sin(t*13)*.16;p=[p[0],p[1],p[2],[p[3][0]+w,p[3][1],p[3][2]],0,0]}}
 if(k=='para'){HB.position.x=-1.7+a*1.6;SPN.position.x=.6+a*1.6;bola(0,1.12+fl,.78,.42,{rz:.2,ry:.1})}
 if(k=='reto'){HB.visible=false;SPN.visible=true;Z.position.set(-.45,.3+fl,-.3);const d=ss(.15,1,u)**1.6;const y0=V(.5,1.7,.3),y1=V(1.5,-2.6,-13);bola(mix(y0.x,y1.x,d),mix(y0.y,y1.y,d),mix(y0.z,y1.z,d),.36,{rz:t*.4});PT.visible=true;for(let j=0;j<64;j++){const q=d*j/64,z=.022+.05*q;sety(PT,j,mix(y0.x,y1.x,q),mix(y0.y,y1.y,q),mix(y0.z,y1.z,q),z,z,z);PT.setColorAt(j,cc(0xffffff,0xffd23d,q))}PT.instanceMatrix.needsUpdate=true;PT.instanceColor.needsUpdate=true}
 if(k=='pipoca'){BD.visible=PP.visible=true;BD.position.set(-.3,1.02+fl,.78);BD.rotation.set(.12,0,.05);for(let j=0;j<90;j++){if(j<45){const an=j*2.4,r=.3*Math.sqrt(j/45);sety(PP,j,-.3+Math.cos(an)*r,1.3+fl+.05*h2(j,2),.78+Math.sin(an)*r,.075,.065,.075,j,j,0)}else{const v=(h2(j,1)+t*.28)%1,an=h2(j,2)*6.283;sety(PP,j,-.35+Math.cos(an)*(.1+.8*v)-.75*v,1.35+2.1*v,.75+Math.sin(an)*(.1+.8*v)-v*.6,.075*ss(0,.1,v)*(1-ss(.85,1,v)*.99),.065*ss(0,.1,v),.07*ss(0,.1,v),j+t,j,t*2)}}PP.instanceMatrix.needsUpdate=true}
 if(k=='brasa'){const h=ss(0,.35,u),g=.17*ss(.62,.95,u);bola(Math.sin(t*37)*.015,2.0,0,.72,{h:.75*h,g,c:ss(.45,.65,u),rz:.12+.06*Math.sin(t*3),ry:.1});ARc.forEach((q,j)=>{q.visible=true;q.position.set(0,2.05,0);q.scale.set(.98+.09*j,.98+.11*j+.02*Math.sin(t*20+j),.98+.09*j);q.material.uniforms.op.value=(.75-.15*j)*(.3+.7*h)});fogo(0,60,0,2.0,-.35,1.5,3.0,t,.3+.7*h);fogo(60,14,0,1.5,.8,1.2,.9,t,.4*h);RI.visible=true;for(let j=0;j<40;j++){const q=(h2(j,1)+t*(1.8+h2(j,2)))%1,X=(h2(j,3)-.5)*4;sety(RI,j,X,mix(-1.5,5.5,q),-2+1.4*h2(j,4),.014,.5+.8*h2(j,5),.014)}RI.instanceMatrix.needsUpdate=true;FOG.color.set(0xff8a30);FOG.position.set(0,1.4,2.0);FOG.intensity=10*h;U.a.value.set(0x0a1440);U.b.value.set(0x2a4a9a);U.s.value=.6;terra(0,-20.9,-12,19,t*.1+2,-1.15)}
 if(is('some','fim')){PO.visible=true;PO.position.set(-.5,2.12,-1.35);PO.scale.setScalar(1.12);PO.rotation.set(0,.18,0);KY.visible=true;const q=k=='some'?ss(0,1,a/Math.max(2.6,du)):1;Z.position.x=k=='some'?-.35:-.05;
  if(k=='some'){KY.position.set(mix(.72,CUR?1.02:1.2,q),mix(1.75,2.6,q),mix(.7,-1.2,q));KY.scale.setScalar(.8);KY.rotation.set(.2,a*.7,.4+a*.6)}else{KY.position.set(1.15+.1*u,2.75+.25*u,-1.6-2*u);KY.scale.setScalar(.95);KY.rotation.set(.2,a*.7,1.2+a*.6)}
  if(k=='fim'&&a>du-1.35){p=[p[0],p[1],...P.you.slice(2)];x=E_.worry}if(k=='some'&&CUR&&a>2.1){p=[P.idle[0],P.idle[1],...P.you.slice(2)];x=E_.worry}}
 const en=ss(0,.16,a);p=p.map((q,j)=>Array.isArray(q)?q.map((v,m)=>mix(P.idle[j][m],v,i==0?1:.35+.65*en)):q);
 arms(p,t,is('abre','racha')||k=='corre');
 if(Z.visible){const b_=Math.sin(t*2.4)*.012;body.scale.set(1-b_*.5,1+b_,1);HD.position.y=1.72+b_*1.5+(talkZ?env*.03:0);
  const lk={abre:[-.85+.1*Math.sin(t*6),-.05],racha:[-.9,0],solta:a<.9?[.5,-.1]:[.9,-.05],corre:[.75,0],escolha:a<1.45?[.8,.6]:[.8*Math.sin(t*3),-.05],chave:[.7,-.2],cabeca:[.1,1],espera:[0,.05],tchau:a<.98||a>1.96?[.7,.8]:[-.6,.8],para:[0,-.7],reto:[.8,-.8],pipoca:[.2,-.3],some:a<2.1||!CUR?[.85,.45]:[0,.05],fim:a<1.1?[.7,.6]:[0,.05]}[k]||[0,0];
  HD.rotation.set(-lk[1]*.2+(talkZ?Math.sin(t*6)*.025:0),lk[0]*.42+cam.position.x*.1+Math.sin(t*1.1)*.03,Math.sin(t*1.7)*.03);
  LG.forEach(l=>{const w=Math.sin(t*1.6+(l.s>0?0:2))*.07;if(s.sit){l.b.position.set(l.s*.23,.3+w*.5,.78);l.b.rotation.x=-.5;link(l.a,V(l.s*.18,.5,.1),V(l.b.position.x,l.b.position.y+.05,.66),.145)}else{l.b.position.set(l.s*.23,.06+w,.0+w);l.b.rotation.x=.35;link(l.a,V(l.s*.18,.55,0),V(l.b.position.x,l.b.position.y+.07,l.b.position.z-.05),.145)}});
  const bl=(t*.37+.13)%1<.045||(t*.61+.4)%1<.03?.1:1;eyes.forEach(([g,q])=>{g.scale.y=x.e*(i==0&&a<.3?1:bl);g.scale.x=mix(1,x.e,.5);q.position.set(lk[0]*.045,cl(lk[1],-1,1)*.045,0)});brows.forEach((q,j)=>{const m=j?1:-1;q.position.y=.215+x.b+(talkZ?env*.012:0);q.rotation.z=Math.PI/2+m*x.r});
  mouth(x.w*(talkZ?1-env*.18:1),x.s,talkZ?.012+env*.12:x==E_.shock?.07:x==E_.happy?.05:0);cheek.forEach(q=>q.visible=false)}
 Z.updateMatrixWorld(true);if(k=='chave'){const h=Z.localToWorld(AR[1].h.position.clone());KY.position.copy(h).add(V(.06,.32,.12));KY.rotation.set(0,.25*Math.sin(t*4),-.15);KY.scale.setScalar(.85)}
 if(N.visible){nl.intensity=.4;N.position.y+=Math.sin(t*2.3)*.045;N.lookAt(mix(N.position.x,cam.position.x,.8),cam.position.y,cam.position.z);N.rotation.z+=Math.sin(t*1.9)*.07;nb.forEach((q,j)=>{const v=talkN?.02+env*.075*(.5+.5*Math.sin(t*31+j*1.7)):.012;q.scale.set(.02,v,.012)});const q=(t*.43)%1<.04?.15:1;ne.forEach(m=>m.scale.y=.045*q)}else nl.intensity=0;nl.position.set(0,0,.5);
 R.render(S,cam);o.drawImage(R.domElement,0,0,W,H);
 const vg=o.createRadialGradient(W/2,H*.45,H*.3,W/2,H*.5,H*.72);vg.addColorStop(0,'rgba(5,3,25,0)');vg.addColorStop(1,'rgba(5,3,25,.25)');o.fillStyle=vg;o.fillRect(0,0,W,H);
 if(cover){txt(cover[0],W/2,290,`900 ${cover[2]||140}px Poppins`,'#fff',30);txt(cover[1],W/2,460,`900 ${cover[3]||150}px Poppins`,'#ffd23d',32);return}
 if(t<3.4)qbox(t,t<.3?mix(.92,1,ss(0,.3,t)):1-ss(3.2,3.4,t)*.999);
 const sub=(s,y=400)=>txt(s,W/2,y,'800 50px Poppins','#fff',14),A_='#2a5ad8',B_='#d8901a';
 if(k=='solta'&&a<1.05){o.save();o.globalAlpha=.5*(1-ss(.8,1.05,a));for(let j=0;j<7;j++){const y=((j*311+f*97)%H);o.fillStyle=j%2?'#fff':'#5cf2ff';o.fillRect(0,y,W,5+j*2)}o.restore();pill('◀◀ VOLTA A FITA',270,pop(a-.05),'#7a3cf0',68)}
 if(k=='corre'){big('28.000 km/h',310,pop(a-(CUR?1.0:1.5)),'#ffd23d',150)}
 if(k=='escolha'){if(a<1.4)pill('TCHAU, MALETA!',270,pop(a-.2),'#ff3d5a',66);else opc('CELULAR','CHAVE',pop(a-1.5),-1,A_,B_)}
 if(k=='chave')opc('CELULAR','CHAVE',1,1,A_,B_);if(k=='celular')opc('CELULAR','CHAVE',1,0,A_,B_);
 if(k=='bolsa'){big('2008',310,pop(a-(CUR?.2:1.0)),'#ffd23d',180);if(a>1.05)sub('ACONTECEU DE VERDADE')}
 if(k=='meses'){big(`${Math.max(1,Math.min(8,Math.ceil(8*ss(.05,.5,u))))}${u>.5?'+':''} meses`,300,pop(a-.4),'#ffd23d',150);if(a>.45)sub('DANDO VOLTAS',390)}
 if(k=='volta'){big('1h30',300,pop(a-1.1),'#ffd23d',180);if(a>1.15)sub('PRA DAR UMA VOLTA',395)}
 if(k=='tchau'){const n=Math.min(2,Math.floor(a/.98));big(`VOLTA ${n+1}`,300,pop(a-n*.98),'#ffd23d',130)}
 if(k=='curva'){pill('CAINDO SEM PARAR',250,pop(a-.4),'#ff3d5a',70)}
 if(k=='para')pill('PARADA: 0 km/h',270,pop(a-.6),'#1f86d0',74);
 if(k=='reto'){big('menos de 10 min',300,pop(a-1.7),'#ffd23d',118);if(a>1.75)sub('ATÉ O CHÃO (CONTA NOSSA)',385)}
 if(k=='freio'){big(a<1.95?'MESES...':'OU ANOS?',300,a<1.95?pop(a-.9):pop(a-1.95),'#ffd23d',150)}
 if(k=='brasa'){if(CUR&&a<2.2)big('MESES, TALVEZ ANOS',280,pop(a-.4),'#ffd23d',86);else pill('AR ESPREMIDO',270,pop(a-(CUR?2.2:1.2)),'#e0501a',74)}
 if(k=='fim'){const m=du-1.35;if(a>.15&&a<m)pill('SEGUE O ZÉ',270,pop(a-.15)*(1+.03*Math.sin(t*7)),'#ff3d5a',78);if(a>=m)opc('CELULAR','CHAVE',pop(a-m),a<m+.35?-1:1,A_,B_)}
 if(k=='some'&&CUR){if(a<1.95)pill('SEGUE O ZÉ',270,pop(a-.15),'#ff3d5a',78);else opc('CELULAR','CHAVE',pop(a-2.1),-1,A_,B_)}
 captions(i,t)};
window.shots=st;draw(0);window.ready=true;
