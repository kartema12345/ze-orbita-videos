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
function qbox(a,k){o.save();o.translate(W/2,205);o.scale(k,k);o.shadowColor='rgba(5,3,25,.45)';o.shadowBlur=26;o.shadowOffsetY=8;o.fillStyle='#fff';o.beginPath();o.roundRect(-405,-84,810,206,42);o.fill();o.shadowColor='transparent';o.fillStyle='#ff3d5a';o.beginPath();o.roundRect(-215,-122,430,72,36);o.fill();o.textAlign='center';o.fillStyle='#fff';o.font='800 38px Poppins';o.fillText('PERGUNTA DO DIA',0,-72);o.fillStyle='#1c1440';o.font='900 52px Poppins';o.fillText('E se você pulasse corda',0,22,750);o.fillText('em cada planeta?',0,90,750);o.restore()}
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
const PT=new T.InstancedMesh(new T.SphereGeometry(1,12,10),bas(0xffffff),64);PT.frustumCulled=false;for(let i=0;i<64;i++)PT.setColorAt(i,new T.Color(0xffffff));S.add(PT);
const FO=new T.Group();S.add(FO);{const pf=[[0,-1.0],[.42,-1.0],[.52,-.6],[.55,0],[.48,.55],[.28,1.0],[0,1.32]].map(q=>new T.Vector2(...q)),b=new T.Mesh(new T.LatheGeometry(new T.SplineCurve(pf).getPoints(40).map(q=>new T.Vector2(Math.max(0,q.x),q.y)),40),M(0xf6f7ff,.35));b.castShadow=true;FO.add(b);const n=new T.Mesh(new T.ConeGeometry(.3,.46,32),redM);n.position.y=1.17;FO.add(n);for(let i=0;i<3;i++){const g=new T.Group();g.rotation.y=i*2.094+.5;FO.add(g);const f=rb(redM,.42,.62,.07,.03,.6,-.88,0,g);f.rotation.z=.35}const w=new T.Mesh(new T.TorusGeometry(.33,.06,14,40),met);w.position.set(0,.15,.5);FO.add(w);const v=new T.Mesh(new T.CircleGeometry(.33,40),M(0x14204a,.2));v.position.set(0,.15,.51);FO.add(v)}
const EST=[0,1,2,3,4].map(i=>{const s=new T.Shape();for(let j=0;j<10;j++){const a=j*.6283+1.5708,r=j%2?.045:.11;s[j?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}const q=new T.Mesh(new T.ShapeGeometry(s),bas(0xffd23d,{side:2}));S.add(q);return q});
const jaT=canv(512,512,g=>{g.fillStyle='#070626';g.fillRect(0,0,512,512);for(let i=0;i<70;i++){g.fillStyle='#fff';g.globalAlpha=.3+.7*h2(i,2);g.fillRect(h2(i,1)*512,h2(i,3)*300,3,3)}g.globalAlpha=1;const a=g.createRadialGradient(256,760,440,256,760,520);a.addColorStop(0,'#2a8af0');a.addColorStop(.8,'#5ac0ff');a.addColorStop(1,'rgba(120,200,255,0)');g.fillStyle=a;g.beginPath();g.arc(256,760,520,0,7);g.fill();g.fillStyle='#58b060';g.beginPath();g.ellipse(170,400,90,38,.3,0,7);g.fill();g.beginPath();g.ellipse(380,440,70,30,-.3,0,7);g.fill();g.fillStyle='rgba(255,255,255,.85)';for(let i=0;i<9;i++){g.beginPath();g.ellipse(60+i*50,350+60*h2(i,5)+Math.abs(i-4)*9,34,9,.1,0,7);g.fill()}});
const jan=(p,x,y,z,r,m)=>{const q=new T.Mesh(new T.CircleGeometry(r,48),bas(0xffffff,{map:jaT}));q.position.set(x,y,z);p.add(q);const t=new T.Mesh(new T.TorusGeometry(r,.1,14,50),m);t.position.set(x,y,z+.03);p.add(t);for(let i=0;i<10;i++){const a=i*.6283;el(met,x+Math.cos(a)*r*1.0,y+Math.sin(a)*r,z+.13,.035,.035,.02,p)}};
const sala=(n,cs,tr)=>{const G=mk(n),l=[],f=[];for(let k=0;k<12;k++){const z=-3.6+k*1.05;for(let j=0;j<5;j++){const y=-.55+j*1.05;for(const s of[-1,1])l.push([s*2.25,y,z,.16,.97,.97,0,0,0,cs[(k*2+j*3+(s>0?1:0))%cs.length]])}for(let i=0;i<4;i++){const x=-1.58+i*1.05;for(const y of[-1.1,4.2])l.push([x,y,z,.97,.16,.97,0,0,0,cs[(k+i*2)%cs.length]])}}for(let i=0;i<4;i++)for(let j=0;j<5;j++)l.push([-1.58+i*1.05,-.55+j*1.05,-4.15,.97,.97,.16,0,0,0,cs[(i*3+j*2)%cs.length]]);
 inst(new RB(1,1,1,3,.06),M(0xffffff,.6),l,G).castShadow=false;const b=new T.Mesh(new T.BoxGeometry(4.7,5.6,14),M(tr,.9,{side:1}));b.position.set(0,1.55,2);G.add(b);
 for(const s of[-1,1])for(const y of[.35,3.0]){link(cy(M(0x2f6af0,.4),G),V(s*2.02,y,-3.4),V(s*2.02,y,6),.035);for(let z=-3;z<4;z+=1.4)link(cy(met,G),V(s*2.18,y,z),V(s*2.02,y,z),.025)}for(const x of[-.8,.8]){const q=rb(bas(0xffffff),.18,.05,8,.02,x,4.08,.5,G);q.castShadow=false}return G};
const Is=mk('bon');
const boneco=(c,h_,sk)=>{const g=new T.Group();Is.add(g);const m=M(c,.7),s=M(sk,.6),h=M(h_,.7);el(m,0,.55,0,.27,.4,.2,g);el(s,0,1.18,0,.25,.28,.25,g);el(h,0,1.3,-.05,.265,.22,.25,g);for(const q of[-1,1]){el(ew,q*.09,1.2,.225,.055,.07,.03,g);el(pu,q*.09,1.2,.25,.026,.032,.015,g);el(s,q*.25,1.17,0,.045,.07,.04,g)}const mt=new T.Mesh(new T.TorusGeometry(.07,.018,8,20,Math.PI),bas(0x5a1a20));mt.rotation.z=Math.PI;mt.position.set(0,1.09,.235);g.add(mt);rb(whi,.2,.09,.03,.01,0,.72,.2,g);const lim=[...Array(4)].map(()=>[cy(m,g),cy(m,g),el(s,0,0,0,.085,.085,.085,g)]);g.userData.set=(a)=>a.forEach(([p,q,r],i)=>{link(lim[i][0],V(...p),V(...q),.085);link(lim[i][1],V(...q),V(...r),.075);lim[i][2].position.set(...r);if(i>1){lim[i][2].material=whi;lim[i][2].scale.set(.09,.08,.14)}});return g};
/* V30: e se voce pulasse corda em cada planeta */
const CUR=!!Q.get('v');
Object.assign(P,{corda:[[-.6,.8,-.08],[-.85,.84,.12],[.6,.8,-.08],[.85,.84,.12],0,0],preso:[[-.56,.78,.02],[-.5,.5,.2],[.56,.78,.02],[.5,.5,.2],0,0],puxa:[[-.66,1.0,.18],[-.78,1.3,.42],[.62,.84,.0],[.78,.6,.2],0,0]});
/* corda listrada refeita a cada quadro, com dois cabos */
const rpM=new T.MeshStandardMaterial({map:canv(64,16,g=>{g.fillStyle='#fff';g.fillRect(0,0,64,16);g.fillStyle='#ff2d6a';g.fillRect(0,0,32,16)}),roughness:.6,emissive:0x402030,emissiveIntensity:.5});rpM.map.repeat.set(18,1);
const RP=new T.Mesh(new T.BufferGeometry(),rpM);RP.castShadow=true;RP.frustumCulled=false;S.add(RP);
const rope=(ps,r=.036,n=110)=>{RP.geometry.dispose();RP.geometry=new T.TubeGeometry(new T.CatmullRomCurve3(ps,false,'centripetal'),n,r,8);RP.visible=true};
const HN=[0,1].map(()=>{const g=new T.Group();S.add(g);link(cy(M(0xffc81f,.4),g),V(0,-.15,0),V(0,.13,0),.055);link(cy(M(0x2f6af0,.4),g),V(0,.1,0),V(0,.16,0),.06);return g});
const cabo=(i,p,d)=>{HN[i].visible=true;HN[i].position.copy(p);HN[i].quaternion.setFromUnitVectors(UP,d.clone().normalize())};
/* volta da corda em volta de um corpo: fi=0 embaixo dos pes, PI/2 na frente, PI em cima */
const gira=(ob,hx,hy,hz,fi,{rd=1,ru=2.15,rz=1.4,lag=0,inc=.35,r=.036}={})=>{const ps=[];for(let j=0;j<=26;j++){const s=j/26,c=-Math.cos(Math.PI*s),q=Math.sin(Math.PI*s),a=Math.pow(Math.max(q,0),.55),f=fi+lag*q;const cs=-Math.cos(f);ps.push(ob.localToWorld(V(hx*c*(1+inc*q),hy+cs*(cs<0?rd:ru)*a,hz*(1-a)+Math.sin(f)*rz*a)))}rope(ps,r);
 const d=ob.localToWorld(V(-hx*1.2,hy,hz)).sub(ob.localToWorld(V(-hx,hy,hz)));cabo(0,ob.localToWorld(V(-hx,hy,hz)),d);cabo(1,ob.localToWorld(V(hx,hy,hz)),d.multiplyScalar(-1))};
const enrola=(ob,k,t)=>{const ps=[];for(let j=0;j<=70;j++){const s=j/70,an=s*4.6*6.283*k+.6;ps.push(ob.localToWorld(V(Math.sin(an)*(.75+.02*Math.sin(j*3)),.34+.66*s,Math.cos(an)*(.57+.02*Math.cos(j*5)))))}const e=ps.at(-1);ps.push(e.clone().add(V(.25,.02,.1)),e.clone().add(V(.42,-.2+.05*Math.sin(t*5),.15)));rope(ps,.04,260);cabo(1,e.clone().add(V(.45,-.33+.05*Math.sin(t*5),.16)),V(-.15,1,0));cabo(0,ob.localToWorld(V(-.62,.24,.5)),V(.5,1,.2))};
const laco=(ob,t,w=1)=>{const ps=[];for(let j=0;j<=20;j++){const s=j/20,an=-2.6+s*5.2;ps.push(ob.localToWorld(V(Math.sin(an)*1.13*w,.55+.2*Math.sin(t*1.6+j*.9),.1+Math.cos(an)*.95)))}rope(ps)};
/* nave da Lua com antena que entorta */
const NV=new T.Group();S.add(NV);NV.add(FO);FO.position.set(0,1.5,0);FO.scale.setScalar(1.25);FO.rotation.y=-.25;
const mst=new T.Mesh(new T.BufferGeometry(),M(0xffc81f,.4));mst.castShadow=true;mst.frustumCulled=false;S.add(mst);
const DI=new T.Group();S.add(DI);{const q=new T.Mesh(new T.SphereGeometry(.34,32,14,0,6.2832,0,1.15),new T.MeshStandardMaterial({color:0x2fc4f0,roughness:.4,side:2}));q.rotation.x=Math.PI;q.position.y=.36;q.castShadow=true;DI.add(q);link(cy(met,DI),V(0,.02,0),V(0,.32,0),.022);el(redM,0,.34,0,.055,null,null,DI);const r=new T.Mesh(new T.TorusGeometry(.31,.025,8,40),M(0xff5a3a,.4));r.rotation.x=Math.PI/2;r.position.y=.222;DI.add(r)}
const nave=(rz,tip,quebrou)=>{NV.visible=true;NV.position.set(1.0,.62*Math.sin(Math.min(1.571,rz)),-2.2);NV.rotation.set(0,0,rz);NV.updateMatrixWorld(true);const b=NV.localToWorld(V(-.2,2.1,.52)),m=NV.localToWorld(V(-.4,3.0,1.0));mst.visible=true;const e=quebrou?NV.localToWorld(V(-.3,2.45,.75)):tip;const c=quebrou?NV.localToWorld(V(-.25,2.3,.62)):m;mst.geometry.dispose();mst.geometry=new T.TubeGeometry(new T.QuadraticBezierCurve3(b,c,e),30,.06,8);return e.clone().sub(c).normalize()};
const natTip=rz=>{NV.position.set(1.0,.62*Math.sin(Math.min(1.571,rz)),-2.2);NV.rotation.set(0,0,rz);NV.updateMatrixWorld(true);return NV.localToWorld(V(-.5,3.35,1.2))};
/* cenarios */
const Lu=mk('lua');gnd(Lu,0xa4a6b2,.7,16,31);rocks(Lu,0x868894,14,52);mts(Lu,[0x9a9ca8,0x82848f],9,22,3.6);
const Ma=mk('mar');gnd(Ma,0xc8552a,.8,6,12);rocks(Ma,0x8f3517,16,73);mts(Ma,[0xb04a22,0x8f3818],9,41,4.6);
const Pl=mk('plu');gnd(Pl,0xe2cdb0,.6,9,57);rocks(Pl,0xf0f4ff,10,19);mts(Pl,[0xf4f7ff,0xd8c0a0,0xe8eeff],11,63,4.2);
const Ch=pl(ptex((x,y,z)=>{const v=fb(x*3+1,y*3+4,z*3);let k=lm([150,146,150],[196,190,190],(v-.35)*4);return y>.72?lm(k,[150,84,66],(y-.72)*6):k},512,256),Pl,{fog:false,emissive:0x404050,emissiveIntensity:.5});Ch.position.set(-4.6,8.6,-24);Ch.scale.setScalar(2.4);Ch.castShadow=false;glow(0xfff4d8,2.2,Pl,3.9,10.8,-24,1);
const Es=sala('est',[0x4fc3b0,0x2f9f96,0xf4e8c8,0x7ad8c4],0x1c4a4a);jan(Es,-.1,2.55,-3.95,.95,M(0xf4f7ff,.4));plate('MÓDULO DA CORDA','#ff7a2a',1.5,Es,-.1,1.12,-3.93,512,110,54);
const C1=boneco(0x2f6fd0,0x4a2a18,0xe0a884);
const poe=(t,x,y,z,k,c=0xc8cad6,n=18)=>{for(let j=0;j<n;j++){const q=FM[j%26],an=j*2.4,r=(.3+1.0*k)*(.6+.6*h2(j,4));q.visible=k>0&&k<1;q.material.color.set(c);q.position.set(x+Math.cos(an)*r,y+.12+.35*k*h2(j,6),z+Math.sin(an)*r*.6);q.scale.setScalar(.3+.7*k);q.material.opacity=.55*(1-k)}};
const pts=(t,v,cor,z0=.02)=>{PT.visible=true;for(let j=0;j<64;j++){const q=(h2(j,1)+t*v)%1;sety(PT,j,mix(-3,3,h2(j,3)),mix(-.5,4.5,q),-2.5+2.8*h2(j,4),z0,z0*2.4,z0);PT.setColorAt(j,new T.Color(cor))}PT.instanceMatrix.needsUpdate=true;PT.instanceColor.needsUpdate=true};
const CF={lua:[0x04051c,0x141c50,1.1,.5,0xfff2dc,3.4,-4,6,6,0xbcd0ff,0x3a4a8a,.95,.34],mar:[0xb86a4a,0xf2c08c,0,0,0xffe8c8,3.3,-4,6,6,0xffdcc0,0x8a3a1a,1.0,.32],ven:[0xc86a10,0xffc040,0,0,0xffd890,3.0,3,7,5,0xffd890,0x9a4a10,1.15,.32],jup:[0x8a5a3a,0xf4d0a0,0,0,0xfff0d8,3.2,-3,6,6,0xffe4c4,0xa06a40,1.1,.34],plu:[0x070824,0x3a3a78,1.4,.35,0xe8f0ff,3.0,4,6,6,0xc8d0ff,0x7a6a5a,.95,.34],est:[0x070a2c,0x24307a,1,0,0xfff8ec,2.3,-1.6,3.6,6.5,0xf0fffb,0x3a8a80,1.35,.42]};
const LC_=[0,1.75,8.9,.0,1.1,0],LD=[.05,1.65,8.2,.0,1.05,0];
const DEF={
abre:{s:'lua',c:LC_,d:[0,1.75,8.75,0,1.1,0],p:'puxa',x:'shock'},
puxa:{s:'lua',c:[-.1,1.7,8.0,.02,1.08,0],d:LD,p:'puxa',x:'worry',N:[-.98,2.3,.5,.4]},
tomba:{s:'lua',c:LD,d:[.1,1.6,7.8,.0,1.05,0],p:'puxa',x:'shock'},
quebra:{s:'lua',c:[.2,1.75,8.7,0,1.1,0],d:[.1,1.65,8.0,0,1.05,0],p:'panic',x:'shock',N:[-.98,2.45,.5,.4]},
escolha:{s:'lua',c:[-.3,1.6,7.9,-.3,1.15,0],d:[-.2,1.55,7.4,-.35,1.25,0],p:'preso',x:'worry'},
pula:{s:'lua',c:[-.2,1.7,8.2,-.35,1.45,0],d:[-.2,1.7,7.9,-.35,1.45,0],p:'preso',x:'happy'},
bate:{s:'lua',c:[-.2,1.8,5.6,0,1.7,0],d:[0,1.8,5.2,0,1.7,0],N:[0,1.8,.2,1.15]},
marte:{s:'mar',c:[-.3,1.6,8.9,0,1.4,0],d:[.25,1.6,8.4,0,1.4,0],p:'corda',x:'happy',N:[-1.0,2.5,-.6,.38]},
marte2:{s:'mar',c:[.6,1.1,8.4,0,1.35,0],d:[.3,1.1,8.0,0,1.35,0],p:'corda',x:'happy'},
venus:{s:'ven',c:[-.2,1.7,8.2,0,1.1,0],d:[.2,1.6,7.5,0,1.1,0],p:'corda',x:'worry',N:[-1.0,2.6,-.5,.38]},
venus2:{s:'ven',c:[.9,1.6,7.2,0,1.1,0],d:[.6,1.5,6.7,0,1.15,0],p:'corda',x:'angry'},
jup:{s:'jup',c:[0,1.9,7.8,0,1.2,0],d:[0,1.8,7.4,0,1.2,0],p:'corda',x:'worry',N:[-.98,2.4,.2,.4]},
jup2:{s:'jup',c:[.2,2.1,7.6,0,1.2,0],d:[0,2.6,8.0,0,1.2,0],p:'fall',x:'shock'},
plutao:{s:'plu',c:[-.2,1.5,9.0,0,1.5,0],d:[.1,1.5,8.7,0,1.5,0],p:'corda',x:'happy',N:[-1.05,2.2,-.4,.38]},
conta:{s:'plu',c:[.3,1.3,8.8,0,1.4,0],d:[0,1.3,8.4,0,1.4,0],p:'corda',x:'happy'},
espaco:{s:'est',c:[-.1,1.6,7.0,0,1.25,0],d:[.05,1.55,6.3,0,1.3,0],p:'shrug',x:'worry'},
est:{s:'est',c:[.2,1.7,6.8,0,1.5,0],d:[-.1,1.6,6.4,0,1.55,0],N:[-.92,2.5,.3,.36]},
gira:{s:'est',c:[-.2,1.6,6.9,0,1.5,0],d:[.2,1.6,6.5,0,1.5,0],N:[-.95,2.75,-.3,.34]},
gira2:{s:'est',c:[.1,1.6,7.0,0,1.35,0],d:[0,1.6,6.5,0,1.35,0],p:'corda',x:'happy'},
parede:{s:'est',c:[0,1.6,7.0,.05,1.35,0],d:[.7,1.6,6.9,.95,1.35,0],p:'corda',x:'shock',N:[.05,2.85,-.4,.36]},
fim:{s:'est',c:[.6,1.5,7.0,.85,1.4,0],d:[.6,1.5,6.6,.82,1.45,0],p:'preso',x:'worry'}};
const SH=L.map(l=>({k:l.k,...DEF[l.k]}));
const st=L.map((l,i)=>i?l.t-.12:0);st.push(D.frames/D.fps);
const iq=L.findIndex(l=>l.k=='quebra'),TF=CUR?3.7:st[iq]-.15,TI=TF+1.05,TB=.76;
const ic=L.findIndex(l=>l.k=='conta'),ON=[];if(ic>=0){const f0=Math.floor(L[ic].t*24),f1=Math.ceil((L[ic].t+L[ic].d)*24);let q=9;for(let f=f0-1;f<f1;f++){const v=D.env[f]||0;if(v>.12){if(q>=3)ON.push((f-.3)/24);q=0}else if(v<.06)q++}console.warn('contagem',ON.length,ON.join(' '));
 caps[ic].flat().forEach((w,j)=>{if(ON[j]){w.a=ON[j];w.b=(ON[j+1]||f1/24)-.05}})}
const vol=t=>{let j=0;while(j<ON.length-1&&t>=ON[j+1])j++;const b=ON[j+1]??ON[j]+.7;return t<ON[0]?(t-ON[0])/.7:j+(t-ON[j])/(b-ON[j])};
/* FRAME */
window.draw=(f,cover)=>{const t=f/D.fps;let i=0;while(i<SH.length-1&&t>=st[i+1])i++;let s=SH[i],a=t-st[i],du=st[i+1]-st[i];
 if(CUR&&s.k=='venus'&&a>2.45){s={...DEF.jup2,k:'jup2',N:DEF.jup.N};a-=2.45;du-=2.45}
 if(CUR&&s.k=='fim'&&a<TB){s={...DEF.gira2,k:'gira2',c:DEF.fim.c,d:DEF.fim.c};}
 const u=cl(a/du),k=s.k,sc=s.s,env=(D.env[f]||0)*.6+(D.env[f+1]||0)*.4,e=u*(1.6-.6*u),is=(...l)=>l.includes(k);
 for(const n in sets)sets[n].visible=n==sc||(n=='bon'&&is('est','gira'));const wz=L[i].w!='n',on=t>=L[i].t-.03&&t<L[i].t+L[i].d,talkZ=wz&&on,talkN=!wz&&on;
 for(const q of[...FL_,...FM,duck,EA,AT,PT,RP,...HN,NV,mst,DI,...EST])q.visible=false;FOG.intensity=0;scf.visible=false;
 Z.visible=!!s.p;N.visible=!!s.N&&!cover;if(N.visible){N.position.set(...s.N.slice(0,3));N.scale.setScalar(s.N[3])}
 Z.scale.setScalar(1);Z.position.set(0,0,0);Z.rotation.set(0,0,0);let x=E_[s.x||'flat'],p=P[s.p||'idle'],sq=0,tk=0,air=0,shk=0,lk=[0,0],ap=null,camY=0;
 /* pulo em ciclo: devolve altura, agachamento e giro */
 const pulo=(tt,T_,ar,h,dbl)=>{const q=((tt%T_)+T_)%T_/T_,v=q/ar;let fi;if(dbl){const n=q<.25?(q-.25)/.75:q<.5?(q-.25)/.25:1+(q-.5)/.75;fi=-6.283*n}else fi=-6.283*(q-ar/2);if(v<1){air=1;Z.position.y=h*4*v*(1-v);sq=0;tk=.16*Math.sin(Math.PI*v)}else{const w=(v-1)/(1/ar-1);sq=.17*Math.sin(Math.PI*w)}return[fi,q]};
 const HX=.85,HY=.84,HZ=.12;
 if(sc=='lua'){terra(-1.5,7.0,-26,1.5,t*.1+2);Z.position.x=-.55;const fall=t<.7;const y=.55*(1-Math.min(1,t/.7)**2);
  if(is('abre','puxa','tomba','quebra')){const wr=ss(TI+.05,TI+.65,t);Z.position.y=y;air=y>.02?1:0;tk=.1*cl(y*3);sq=.2*(t>.7?Math.exp(-(t-.7)*4)*cl((t-.7)*12):0);
   const pu=t>.95&&t<TI?Math.abs(Math.sin((t-.95)*5.2)):0;if(pu&&t<TF){Z.position.x-=.10*pu;Z.rotation.z=.09*pu;sq+=.07*pu}
   const rz=t<TF?.02+.05*ss(.6,.9,t)+.05*ss(1,TF,t)*(1+pu)+.10*ss(TF-2.2,TF,t):mix(.24,1.53,cl((t-TF)/1.05)**2.2)-(t>TI?.06*Math.abs(Math.sin((t-TI)*9))*Math.exp(-(t-TI)*4):0);
   const nt=natTip(rz),brk=t>=TI,boot=V(Z.position.x+.2,Z.position.y+sq+.08,.3);const bend=.52+.16*ss(.3,.8,t)+.07*pu+.1*ss(1,TF,t);let tip=nt.lerp(boot.clone().add(V(.75,.55,-.15)),t<TF?bend:mix(bend,.72,cl((t-TF)/1.05)));
   const d=nave(rz,tip,brk);
   if(!brk){DI.visible=true;DI.position.copy(tip);DI.quaternion.setFromUnitVectors(UP,d);DI.scale.setScalar(1.25);
    Z.rotation.z||0;Z.updateMatrixWorld(true);const Lh=Z.localToWorld(V(...p[1])),bL=V(Z.position.x-.23,boot.y,.32),bR=V(Z.position.x+.23,boot.y,.32);
    const ps=[Lh,Lh.clone().lerp(bL,.5).add(V(-.12,-.1,.1)),bL.clone().add(V(-.19,.02,-.05))];for(let j=0;j<=22;j++){const an=-1.57+j/22*6.283*2.25;ps.push(V(Z.position.x+Math.sin(an)*.44,boot.y+.02+.1*j/22,.09+Math.cos(an)*.37))}ps.push(tip.clone().lerp(bR,.5).add(V(0,-.05+.03*Math.sin(t*40)*pu,.1)),tip);rope(ps,.036,240);cabo(0,Lh,V(-.4,1,.2));cabo(1,tip.clone().add(V(.03,-.2,.08)),V(0,1,0))}
   else{shk=.07*Math.exp(-(t-TI)*5);const w=wr;DI.visible=true;const q=cl((t-TI)/1.0);DI.position.set(mix(-.3,.75,q),.12+1.5*4*q*(1-q)*.55,mix(-.8,.55,q));DI.rotation.set(q*5.2+.55,0,q*7-.4);if(q>=1)DI.rotation.set(.5,0,6.6);
    poe(t,-.7,0,-1.9,cl((t-TI)/1.3));if(w>.02){Z.rotation.z=.12*Math.sin(t*16)*(1-w);p=P.preso;Z.updateMatrixWorld(true);ap=()=>enrola(Z,w,t)}}
   lk=t<TF?(k=='abre'?[.55,.25]:[.6,-.5]):t<TI?[.7,.5]:[-.2,-.8];if(k=='abre'&&t>1.6)lk=[.6,-.6]}
  else if(k!='bate'){nave(1.53,V(0,0,0),true);DI.visible=true;DI.position.set(.75,.12,.55);DI.rotation.set(.5,0,6.6);
   if(k=='escolha'){Z.rotation.z=.07*Math.sin(t*9)*Math.exp(-a*.7);lk=a<1.5?[.3,-.9]:[0,.05]}else{const v=cl(a/.8);Z.position.y=.5*4*v*(1-v);air=1;tk=.1}
   ap=()=>enrola(Z,1,t)}
  else nave(1.53,V(0,0,0),true)}
 if(sc=='mar'){if(k=='marte'){const T_=1.12,g=pulo(t-st[i]+.15,T_,.76,.52);ap=()=>gira(Z,HX,HY,HZ,g[0],{rd:.84+Z.position.y*.5});poe(t,0,0,.1,g[1]>.76?(g[1]-.76)/.24*.5:.5+g[1]*.8,0xe08a5a,12);lk=[0,.1]}
  else{const g=pulo(t-st[i]+.05,1.0,.75,.5,1);ap=()=>gira(Z,HX,HY,HZ,g[0],{rd:.84+Math.max(.0,Z.position.y*.5)});poe(t,0,0,.1,g[1]>.75?(g[1]-.75)/.25*.5:.5+g[1]*.8,0xe08a5a,12);lk=[0,.1]}}
 if(sc=='ven'){const fi=k=='venus'?mix(2.75,1.75,ss(.0,1,u)):1.02-.14*u+.05*Math.sin(t*9),lag=k=='venus'?.35+.3*u:.12+.05*Math.sin(t*7);sq=k=='venus2'?.06+.05*Math.abs(Math.sin(t*6)):.0;if(k=='venus2'){Z.rotation.x=.10+.03*Math.sin(t*6);Z.rotation.y=-.45}p=p.map((q,j)=>j==1||j==3?[q[0],.88,.38]:q);ap=()=>gira(Z,HX,.88,.38,fi,{lag,rz:1.35,ru:2.0});lk=k=='venus2'?[.1,.0]:[.2,.35];pts(t,.05,0xffe8a0,.022)}
 if(sc=='jup'){for(const[j,g]of puffs.entries()){if(k=='jup'){g.position.set((j%7-3)*1.0,-.62-.5*h2(j,3)-(j%3)*.25+.04*Math.sin(t+j),1-(j/7|0)*1.4);g.scale.setScalar(1)}else{const v=(h2(j,1)+t*.85)%1;const X=(h2(j,2)-.5)*9;g.position.set(X,mix(-6,8,v),-3-6*h2(j,3));g.scale.setScalar(.8)}}JB.visible=k=='jup';
  if(k=='jup'){const d=ss(.55,1,u);Z.position.y=-.45*d;ap=()=>gira(Z,HX,HY,HZ,3.0-.4*Math.sin(t*3),{});lk=[0,-.9]}else{Z.position.set(.05*Math.sin(t*9),.1,0);Z.rotation.set(0,.2*Math.sin(t*2),.22*Math.sin(t*3.1));shk=.015;tk=.12+.05*Math.sin(t*12);ap=()=>{const l=Z.localToWorld(AR[0].h.position.clone()),r=Z.localToWorld(AR[1].h.position.clone()),ps=[];for(let j=0;j<=16;j++){const s_=j/16,q=Math.sin(Math.PI*s_);ps.push(l.clone().lerp(r,s_).add(V(.18*Math.sin(t*14+j*.9)*q,1.35*Math.pow(q,.6),-.15*q)))}rope(ps);cabo(0,l,V(0,1,0));cabo(1,r,V(0,1,0))};lk=[.2,-.8];pts(t,1.1,0xfff4dc,.03)}}
 if(sc=='plu'){duck.visible=true;duck.position.set(1.02,.33,-1.1);duck.rotation.set(0,-2.6,0);duck.scale.setScalar(1.25);
  if(k=='plutao'){const v=cl((a-.25)/3.2);Z.position.y=1.15*4*v*(1-v);air=v>0&&v<1?1:0;tk=.14*Math.sin(Math.PI*v);sq=a<.25?.18*Math.sin(Math.PI*a/.25):0;ap=()=>gira(Z,HX,HY,HZ,2.4+6.283-(6.283*1.5+2.4-3.1416+.0)*0-v*6.283*2-.0,{rd:.84+Math.min(.4,Z.position.y*.5)})}
  else{const n=.71,v=cl((a-.06)/(Math.min(du,4.35)-.12));Z.position.y=1.25*4*v*(1-v);air=1;tk=.15;ap=()=>gira(Z,HX,HY,HZ,-6.283*vol(t-.12),{rd:.84+Math.min(.4,Z.position.y*.5)})}camY=Z.position.y*.6;lk=[0,.1]}
 if(sc=='est'){const fl=.05*Math.sin(t*1.7);
  if(CUR&&k=='gira'){duck.visible=true;duck.position.set(.98,2.75+.05*Math.sin(t*2),-.6);duck.rotation.set(.3,-2.6,.3*Math.sin(t*1.4));duck.scale.setScalar(1.05)}
  if(k=='espaco'){Z.position.set(0,.2+fl,0);Z.rotation.z=.1*Math.sin(t*1.3);tk=.1+.06*Math.sin(t*2);ap=()=>laco(Z,t);lk=[.1,-.5]}
  if(k=='est'){C1.position.set(.12,.2+fl,0);C1.scale.setScalar(1.45);C1.rotation.set(.05,.15*Math.sin(t*.9),.1*Math.sin(t*1.2));const w=.08*Math.sin(t*2);C1.userData.set([[[-.2,.75,0],[-.42,.65,.15],[-.55,.85+w,.25]],[[.2,.75,0],[.42,.65,.15],[.55,.85-w,.25]],[[-.12,.25,0],[-.16,-.02,.12],[-.18,-.3,.02+w]],[[.12,.25,0],[.16,-.02,.12],[.18,-.3,.02-w]]]);ap=()=>{const ps=[];for(let j=0;j<=18;j++){const q=j/18;ps.push(C1.localToWorld(V(mix(-.55,.55,q),.85-1.0*Math.sin(Math.PI*q)+.07*Math.sin(t*2.2+j*.8)+w*(1-2*q),.25+.32*Math.sin(Math.PI*q)+.08*Math.sin(j+t*1.7))))}rope(ps);cabo(0,ps[0],V(0,1,.2));cabo(1,ps[18],V(0,1,.2))}}
  if(k=='gira'){C1.position.set(.05,.2+fl,0);C1.scale.setScalar(1.45);const g=ss(.32,.45,u);C1.rotation.set(-.08,.12*Math.sin(t),mix(.12*Math.sin(t*3),.1*Math.sin(t),g));const kk=a<1.0?.18*Math.abs(Math.sin(a*9)):0;C1.userData.set([[[-.2,.75,0],[-.42,.62,.02],[-.6,.55,.1]],[[.2,.75,0],[.42,.62,.02],[.6,.55,.1]],[[-.12,.25,0],[-.17,mix(-.02,.28,g)+kk,mix(.12,.34,g)],[-.16,mix(-.3,.02,g)+kk,mix(.02,.3,g)]],[[.12,.25,0],[.17,mix(-.02,.28,g)+kk,mix(.12,.34,g)],[.16,mix(-.3,.02,g)+kk,mix(.02,.3,g)]]]);const A=Math.max(0,a-du*.36);ap=()=>gira(C1,.6,.55,.1,g<.5?.0+.5*Math.sin(a*8):.0-A*7.5,{rd:.95,ru:1.25,rz:.95,inc:.25,r:.032})}
  if(is('gira2','parede')){const px=k=='parede'?mix(0,1.12,ss(.1,1,u)):0;Z.position.set(px,.35+fl,0);Z.rotation.z=(k=='parede'?-.3*u:.1*Math.sin(t*2));tk=.42;const A=k=='parede'?st[i]-st[i-1]+a:a;ap=()=>gira(Z,HX,HY,HZ,-A*(11)-.6,{rd:1.02,ru:2.0,rz:1.25,inc:.2});shk=.006;lk=k=='parede'?[1,.1]:[0,.1];if(CUR){Z.position.x=mix(.3,1.12,cl(a/TB));Z.rotation.z=-.3*cl(a/TB)}}
  if(k=='fim'){const aa=CUR?a-TB:a;Z.position.set(1.0-.14*ss(0,.8,aa),.3+fl,.1);Z.rotation.z=-.22+.05*Math.sin(t*2);shk=.09*Math.exp(-aa*6);tk=.12;ap=()=>enrola(Z,1,t);EST.forEach((q,j)=>{q.visible=true;const an=t*3.2+j*1.2566;const h=V(Math.cos(an)*.78,2.5+.06*Math.sin(an*2),Math.sin(an)*.6);q.position.copy(Z.localToWorld(h));q.scale.setScalar(1.3);q.rotation.set(0,t*2,0)});lk=aa<.9?[.6*Math.sin(t*9),.6*Math.cos(t*9)]:[-.2,.05];if(aa<.5)x=E_.shock}}
 const cp=s.c.map((v,j)=>mix(v,s.d[j],e)),po=V(cp[0],cp[1]+camY,cp[2]),lo=V(cp[3],cp[4]+camY,cp[5]);if(cover){po.set(.1,2.0,8.9);lo.set(.05,1.75,0)}po.sub(lo).multiplyScalar(1.08).add(lo);if(!is('gira2','puxa','fim'))po.lerp(lo,.1*Math.exp(-a*7)*(i?1:0));if(sc=='est')po.z=Math.min(po.z,7.3);
 po.x+=Math.sin(t*61)*shk+Math.sin(t*.9)*.03;po.y+=Math.cos(t*53)*shk+Math.sin(t*.7)*.02;cam.position.copy(po);cam.up.set(Math.sin(t*.8)*.02,1,0);cam.lookAt(lo);cam.updateMatrixWorld();sky.position.copy(cam.position);
 const c=CF[sc];U.a.value.set(c[0]);U.b.value.set(c[1]);U.s.value=c[2];U.n.value=c[3];U.t.value=t;U.be.value=0;key.color.set(c[4]);key.intensity=c[5];key.position.set(c[6],c[7],c[8]);key.target.position.set(0,1,0);hemi.color.set(c[9]);hemi.groundColor.set(c[10]);hemi.intensity=c[11];S.environmentIntensity=c[12];S.fog=sc=='mar'?new T.Fog(0xf2c08c,16,60):sc=='ven'?new T.Fog(0xffb848,11,44):sc=='jup'?new T.Fog(0xf4d0a0,14,50):null;rim.color.set(0xa8c0ff);rim.intensity=1.5;lamp.intensity=.4;nl.distance=3;
 if(k=='fim'&&a>du-1.35){}
 const en=ss(0,.16,a);p=p.map((q,j)=>Array.isArray(q)?q.map((v,m)=>mix(P.idle[j][m],v,i==0||s.p=='corda'||s.p=='preso'?1:.35+.65*en)):q);arms(p,t,shk>.03);
 if(Z.visible){const b_=Math.sin(t*2.4)*.012;Z.position.y-=sq;body.scale.set(1-b_*.5,1+b_,1);HD.position.y=1.72+b_*1.5+(talkZ?env*.03:0);
  HD.rotation.set(-lk[1]*.2+(talkZ?Math.sin(t*6)*.025:0),lk[0]*.42+cam.position.x*.1+Math.sin(t*1.1)*.03,Math.sin(t*1.7)*.03);
  LG.forEach(l=>{l.b.position.set(l.s*.21,.09+sq+tk,.07+tk*.5);l.b.rotation.x=air?.25:0;const kn=V(l.s*(.2+sq*.5),.34+sq*.5+tk*.6,.1+sq*1.1+tk*.7);link(l.a,V(l.s*.18,.56,0),V(l.b.position.x,l.b.position.y+.06,l.b.position.z-.03).lerp(kn,sq||tk?.25:0),.145)});
  const bl=(t*.37+.13)%1<.045||(t*.61+.4)%1<.03?.1:1;eyes.forEach(([g,q])=>{g.scale.y=x.e*(i==0&&a<.3?1:bl);g.scale.x=mix(1,x.e,.5);q.position.set(lk[0]*.045,cl(lk[1],-1,1)*.045,0)});brows.forEach((q,j)=>{const m=j?1:-1;q.position.y=.215+x.b+(talkZ?env*.012:0);q.rotation.z=Math.PI/2+m*x.r});
  mouth(x.w*(talkZ?1-env*.18:1),x.s,talkZ?.012+env*.12:x==E_.shock?.07:x==E_.happy?.05:0);cheek.forEach(q=>q.visible=false)}
 Z.updateMatrixWorld(true);C1.updateMatrixWorld(true);C1.visible=is('est','gira');if(ap)ap();
 if(N.visible){nl.intensity=.4;N.position.y+=Math.sin(t*2.3)*.045;N.lookAt(mix(N.position.x,cam.position.x,.8),cam.position.y,cam.position.z);N.rotation.z+=Math.sin(t*1.9)*.07;nb.forEach((q,j)=>{const v=talkN?.02+env*.075*(.5+.5*Math.sin(t*31+j*1.7)):.012;q.scale.set(.02,v,.012)});const q=(t*.43)%1<.04?.15:1;ne.forEach(m=>m.scale.y=.045*q)}else nl.intensity=0;nl.position.set(0,0,.5);
 R.render(S,cam);o.drawImage(R.domElement,0,0,W,H);
 const vg=o.createRadialGradient(W/2,H*.45,H*.3,W/2,H*.5,H*.72);vg.addColorStop(0,'rgba(5,3,25,0)');vg.addColorStop(1,'rgba(5,3,25,.25)');o.fillStyle=vg;o.fillRect(0,0,W,H);
 if(cover){txt(cover[0],W/2,290,`900 ${cover[2]||140}px Poppins`,'#fff',30);txt(cover[1],W/2,460,`900 ${cover[3]||150}px Poppins`,'#ffd23d',32);return}
 if(t<3.4)qbox(t,t<.3?mix(.92,1,ss(0,.3,t)):1-ss(3.2,3.4,t)*.999);
 const sub=(s,y=400)=>txt(s,W/2,y,'800 50px Poppins','#fff',14),A_='#e0701a',B_='#2a5ad8';
 const barras=k0=>{if(k0<=0)return;o.save();o.translate(W/2,290);[['TERRA',-170,54,'#5ac0ff'],['MARTE',170,143,'#ff7a3d']].forEach(([n,X,h,co],j)=>{const g=h*ss(j*.35,.4+j*.35,k0);o.fillStyle=co;o.strokeStyle='#0a0722';o.lineWidth=12;o.beginPath();o.roundRect(X-62,-g,124,g,18);o.stroke();o.fill();txt(n,X,62,'900 52px Poppins','#fff',14)});o.restore()};
 if(k=='puxa'&&CUR&&a>1.0||k=='quebra'){big('6x MENOS',300,pop(a-1.25),'#ffd23d',150);if(a>1.35)sub('GRAVIDADE QUE NA TERRA',385)}
 if(k=='escolha')opc('PULA','SÓ BATE',pop(a-1.35),-1,A_,B_);if(k=='pula')opc('PULA','SÓ BATE',1,0,A_,B_);if(k=='bate')opc('PULA','SÓ BATE',1,1,A_,B_);
 if(k=='marte'){if(a<2.0)pill('LUA: AQUECIMENTO',270,pop(a-.3),'#6a6f8a',62);else barras(a-2.2)}
 if(k=='marte2')big(`${a<.27?0:a<.52||(a<1.2)?(a<.52?1:2):a<1.27?0:a<1.45?1:2}`,290,1,'#ffd23d',210);
 if(k=='venus')CUR?pill('VÊNUS',270,pop(a-.1),'#d8661a',84):(a<1.5?pill('VÊNUS',270,pop(a-.1),'#d8661a',84):(big('50x',310,pop(a-1.6),'#ffd23d',180),sub('MAIS AR NO CAMINHO',400)));
 if(k=='jup'||k=='jup2'&&CUR)pill('SEM CHÃO!',270,pop(a-.25),'#ff3d5a',84);
 if(k=='plutao'){const v=cl((a-.25)/3.2);pill('PLUTÃO',210,pop(a-.1),'#7a5ad0',70);if(a>.25)big(`${(v*3.2).toFixed(1).replace('.',',')} s`,420,1,'#ffd23d',150)}
 if(k=='conta'){const q=vol(t),n=Math.floor(q)+1;if(n>0&&n<7)big(String(n),300,pop(t-ON[n-1]+.06),'#ffd23d',230)}
 if(k=='est'){big('2002',310,pop(a-1.05),'#ffd23d',180);if(a>1.15)sub('ACONTECEU DE VERDADE')}
 if(k=='gira'){a<du*.3?pill('PULAR: NÃO DEU',270,pop(a-(CUR?.8:.15)),'#ff3d5a',70):pill('GIRAR: DEU!',270,pop(a-du*.42),'#1f9a5a',78)}
 if(k=='fim'){const m=CUR?1.25:du-1.45;if(a>.55&&a<m&&!CUR)pill('SEGUE O ZÉ',270,pop(a-.55)*(1+.03*Math.sin(t*7)),'#ff3d5a',78);if(a>=m)opc('PULA','SÓ BATE',pop(a-m),CUR&&a>m+.8?-1:0,A_,B_)}
 captions(i,t)};
window.shots=st;draw(0);window.ready=true;
