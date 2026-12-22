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
{const g=new T.SphereGeometry(1,48,24,0,Math.PI*2,0,1.1),q=new T.Mesh(g,hair);q.position.set(0,.0,.02);q.scale.set(.452,.44,.43);q.rotation.x=-.28;HD.add(q);el(hair,-.1,.3,.3,.2,.075,.11,HD);el(hair,.1,.31,.29,.17,.06,.1,HD)}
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
const sky=new T.Mesh(new T.SphereGeometry(150,32,24),new T.ShaderMaterial({side:1,depthWrite:false,toneMapped:false,uniforms:{a:{value:new T.Color()},b:{value:new T.Color()},s:{value:0},n:{value:0},t:{value:0}},vertexShader:'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec3 p;uniform vec3 a,b;uniform float s,n,t;float h(vec3 q){return fract(sin(dot(q,vec3(127.1,311.7,74.7)))*43758.5);}
float ns(vec3 q){vec3 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
void main(){vec3 d=normalize(p);vec3 c=mix(b,a,smoothstep(-.05,.55,d.y));float q=ns(d*3.+2.)*.5+ns(d*6.5)*.3+ns(d*13.)*.2;c+=n*(vec3(.30,.07,.42)*pow(q,3.)*1.6+vec3(.02,.14,.3)*pow(ns(d*4.+9.),3.));vec3 g=d*62.,i=floor(g);float r=h(i);if(r>.955){vec3 o=fract(g)-.5;c+=s*exp(-dot(o,o)*(26.+90.*h(i+3.)))*(.35+h(i+1.))*(.8+.2*sin(t*3.+r*900.));}gl_FragColor=vec4(c,1.);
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
const earthT=ptex((x,y,z)=>{const f=fb(x*1.7+4,y*1.7+2,z*1.7+7),d=fb(x*6,y*6,z*6+3);let c=lm([14,62,150],[36,128,205],d*1.5-.2);if(f>.5)c=lm([64,142,62],[190,160,92],(d-.35)*3);else if(f>.482)c=[86,180,200];if(Math.abs(y)>.94)c=[240,246,255];const q=fb(x*2.6+20,y*5+3,z*2.6+9);return lm(c,[255,255,255],(q-.5)*7)});
const iceT=ptex((x,y,z)=>{const d=fb(x*5,y*5,z*5);return lm([170,205,235],[250,252,255],d*1.8-.4)});
const moonT=ptex((x,y,z)=>{let v=150+90*(fb(x*3+2,y*3,z*3+1)-.5)*1.6+40*(fb(x*14,y*14,z*14,3)-.5);for(let i=0;i<34;i++){const a=h2(i,1)*6.28,u=h2(i,2)*2-1,s=Math.sqrt(1-u*u),k=Math.acos(cl(x*s*Math.cos(a)+y*u+z*s*Math.sin(a),-1,1))/(.05+.16*h2(i,3)**2);if(k<1.25)v+=k<.85?-26:k<1.05?30:8}return[v,v,v*1.03]});
const jupT=ptex((x,y,z)=>{const w=fb(x*3,y*9,z*3)-.5,b=Math.sin((y+w*.09)*21)*.5+.5;let c=lm([226,196,158],[166,104,66],b*.9);c=lm(c,[245,232,210],fb(x*4,y*22,z*4)*1.2-.35);const e=((y+.33)/.12)**2+((Math.atan2(z,x)-1.35)/.26)**2;return e<1?lm([196,78,44],c,e*e*.8):c});

/* SETS */
const sets={};const mk=n=>(sets[n]=new T.Group(),S.add(sets[n]),sets[n]);
// beach
const B=mk('beach');const sandM=M(0xf0cf94,.95),seaM=M(0x1aa7c9,.18,{metalness:.05});
{const g=new T.PlaneGeometry(40,16,120,60);g.rotateX(-Math.PI/2);const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);p.setY(i,(fb(x*.7+9,z*.7+5,1)-.5)*.22+(fb(x*5,z*5,2,2)-.4)*.03-(z<-3.5?(-3.5-z)*.12:0))}g.computeVertexNormals();const q=new T.Mesh(g,sandM);q.position.set(0,-.02,3);q.receiveShadow=true;B.add(q)}
const seaG=new T.PlaneGeometry(120,70,110,70);seaG.rotateX(-Math.PI/2);const sea=new T.Mesh(seaG,seaM);sea.position.set(0,-.12,-36.4);B.add(sea);const sb=seaG.attributes.position.array.slice();
const foam=new T.Mesh(new T.PlaneGeometry(40,.5,160,2),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.75}));foam.geometry.rotateX(-Math.PI/2);foam.position.set(0,-.05,-1.55);B.add(foam);const fo0=foam.geometry.attributes.position.array.slice();
const palm=(x,z,s,r)=>{const g=new T.Group();g.position.set(x,0,z);g.scale.setScalar(s);g.rotation.y=r;B.add(g);const c=new T.CatmullRomCurve3([V(0,-.2,0),V(.15,1.2,0),V(.5,2.4,0),V(1.05,3.4,0)]);const t=new T.Mesh(new T.TubeGeometry(c,24,.13,10),M(0x9a6b3f,.9));t.castShadow=true;g.add(t);for(let i=0;i<9;i++){const sh=new T.PlaneGeometry(.5,1.9,6,12);sh.translate(0,.95,0);const p=sh.attributes.position;for(let k=0;k<p.count;k++){const y=p.getY(k),u=y/1.9,xx=p.getX(k)*Math.sin(Math.PI*Math.min(1,u*.93+.07))*(1);p.setXYZ(k,xx,y*.92,-u*u*1.1-Math.abs(xx)*.5)}sh.computeVertexNormals();const q=new T.Mesh(sh,palmM);q.position.set(1.05,3.4,0);q.rotation.order='YXZ';q.rotation.y=i/9*6.283;q.rotation.x=-1.0+(i%3)*.18;q.castShadow=true;g.add(q)}for(let i=0;i<3;i++)el(M(0x6b3f22,.7),1.05+Math.cos(i*2.1)*.15,3.25,Math.sin(i*2.1)*.15,.13,.13,.13,g)};
const palmM=M(0x3fae49,.7,{side:2});palm(-2.6,-.4,1.15,0);palm(2.9,-1.6,1.25,Math.PI*.9);
{const g=new T.Group();g.position.set(1.75,0,-.9);g.rotation.z=-.14;B.add(g);link(cy(wht,g),V(0,-.2,0),V(0,2.05,0),.03);for(let i=0;i<10;i++){const q=new T.Mesh(new T.ConeGeometry(1.05,.5,4,1,true,i/10*6.2832,.62832),M(i%2?0xffffff:0xff4d6a,.7,{side:2}));q.position.y=1.95;q.castShadow=true;g.add(q)}}
const sunG=new T.Group();sunG.position.set(-3.6,10.3,-40);B.add(sunG);const sunD=new T.Mesh(SG,new T.MeshBasicMaterial({color:0xfff6c8,toneMapped:false}));sunD.scale.setScalar(1.7);sunG.add(sunD);const sg1=glow(0xffe9a0,15,sunG);
const jupG=new T.Group();jupG.position.set(4.6,11.5,-40);B.add(jupG);el(new T.MeshBasicMaterial({color:0xffe9cf,toneMapped:false}),0,0,0,.2,.2,.2,jupG);glow(0xffdcae,3.6,jupG);
const NS=700,snG=new T.BufferGeometry(),sn0=[];for(let i=0;i<NS;i++)sn0.push(rnd()*9-4.5,rnd()*7,rnd()*8-4);snG.setAttribute('position',new T.BufferAttribute(new Float32Array(sn0),3));const snow=new T.Points(snG,new T.PointsMaterial({color:0xffffff,size:.055,map:glowT,transparent:true,depthWrite:false}));snow.frustumCulled=false;B.add(snow);
const iceG=new T.Group();B.add(iceG);for(let i=0;i<16;i++){const q=new T.Mesh(new T.DodecahedronGeometry(1,0),M(0xc8e8ff,.15));const s=.15+rnd()*.5;q.position.set((rnd()-.5)*11,-.05,-1.9-rnd()*7);q.scale.set(s,s*(1+rnd()*1.6),s);q.rotation.set(rnd(),rnd()*6,rnd()*.5);q.castShadow=true;iceG.add(q)}
// shovel
const shv=new T.Group();S.add(shv);link(cy(M(0x9a6b3f,.7),shv),V(0,.85,0),V(0,-.35,0),.028);rb(M(0x9fb0c8,.3,{metalness:.6}),.3,.36,.03,.012,0,-.5,0,shv);rb(M(0xe23b4d),.2,.05,.05,.02,0,.87,0,shv);
const chunks=[...Array(14)].map((_,i)=>{const q=new T.Mesh(new T.DodecahedronGeometry(.07+.05*h2(i,4),0),M(0xf2f8ff,.8));q.castShadow=true;S.add(q);return q});
// space
const X=mk('space');const sunS=new T.Mesh(SG,new T.MeshBasicMaterial({color:0xffc44a,toneMapped:false}));X.add(sunS);const sunGl=glow(0xff9a2a,1,sunS,0,0,0);sunGl.scale.setScalar(5.2);
const earth=new T.Mesh(new T.SphereGeometry(1,64,48),new T.MeshStandardMaterial({map:earthT,roughness:.75}));X.add(earth);const eg=glow(0x3f9cff,2.75,earth,0,0,0,.55);const moon=new T.Mesh(new T.SphereGeometry(1,64,48),new T.MeshStandardMaterial({map:moonT,roughness:1}));X.add(moon);const jup=new T.Mesh(new T.SphereGeometry(1,64,48),new T.MeshStandardMaterial({map:jupT,roughness:.9}));X.add(jup);
const beam=[...Array(26)].map(()=>glow(0xfff0a8,.3,X));
const orb=new T.Group();X.add(orb);for(let i=0;i<90;i++){const a=i/90*Math.PI*2,q=new T.Mesh(SG,new T.MeshBasicMaterial({color:0x9fb4ff,transparent:true,opacity:.75}));q.scale.setScalar(.032);q.position.set(Math.cos(a)*4.2,0,Math.sin(a)*4.2);orb.add(q)}
const strk=[...Array(46)].map((_,i)=>{const q=new T.Mesh(BG,new T.MeshBasicMaterial({color:0xcfe2ff,transparent:true,opacity:.55}));X.add(q);return q});
// ocean
const O=mk('ocean');const bubM=new T.MeshStandardMaterial({color:0xbfeaff,transparent:true,opacity:.35,roughness:.05});
{const g=new T.PlaneGeometry(26,20,90,70);g.rotateX(Math.PI/2);const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);p.setY(i,-(fb(x*.8+3,z*.8,4)*1.0+Math.pow(fb(x*1.7,z*1.7,8),3)*3.2))}g.computeVertexNormals();const q=new T.Mesh(g,M(0xbfe6ff,.25,{emissive:0x2a7fb0,emissiveIntensity:.35}));q.position.set(0,4.4,-4);O.add(q)}
const fish=[...Array(9)].map((_,i)=>{const g=new T.Group();O.add(g);const c=[0xffa92e,0xff5f7a,0x46e0c0][i%3],m=M(c,.4,{emissive:c,emissiveIntensity:.22});el(m,0,0,0,.24,.15,.09,g);const t=new T.Mesh(new T.ConeGeometry(.13,.2,4),m);t.rotation.z=-Math.PI/2;t.position.x=-.29;t.scale.z=.35;g.add(t);for(const s of[-1,1]){el(ew,.13,.035,s*.075,.036,.036,.02,g);el(pu,.143,.035,s*.092,.018,.018,.01,g)}g.t=t;return g});
const bub=[...Array(26)].map((_,i)=>el(bubM,0,0,0,.03+.05*h2(i,7),undefined,undefined,O));
// vent
const K=mk('vent');const rock=M(0x4a4656,.95);
{const g=new T.PlaneGeometry(24,16,100,70);g.rotateX(-Math.PI/2);const p=g.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,(fb(p.getX(i)*.9,p.getZ(i)*.9,3)-.5)*.7);g.computeVertexNormals();const q=new T.Mesh(g,M(0x5a5262,.95));q.receiveShadow=true;q.position.z=-3;K.add(q)}
const vents=[[-1.0,-1.5,1],[.75,-2.3,1.3],[2.1,-3.2,.9]];vents.forEach(([x,z,s])=>{const g=new T.CylinderGeometry(.17*s,.55*s,1.7*s,18,12),p=g.attributes.position;for(let i=0;i<p.count;i++){const a=.8+.5*fb(p.getX(i)*4,p.getY(i)*4,p.getZ(i)*4+x);p.setX(i,p.getX(i)*a);p.setZ(i,p.getZ(i)*a)}g.computeVertexNormals();const q=new T.Mesh(g,rock);q.position.set(x,.75*s,z);q.castShadow=true;K.add(q);const l=new T.PointLight(0xff6a1a,9,5);l.position.set(x,1.8*s,z+.3);K.add(l);el(new T.MeshBasicMaterial({color:0xff8a2a,toneMapped:false}),x,1.58*s,z,.15*s,.05,.15*s,K);glow(0xff6a1a,1.5*s,K,x,1.65*s,z,.8)});
const smk=[...Array(48)].map((_,i)=>{const q=new T.Mesh(SG,new T.MeshStandardMaterial({color:0x5b5566,transparent:true,opacity:.5,roughness:1}));K.add(q);return q});
for(let i=0;i<22;i++){const x=(i%2?1.55:-1.95)+(rnd()-.5)*1.1,z=-.9+(rnd()-.5)*.9,h=.35+rnd()*.6,b=V(x,-.1,z),t=V(x+(rnd()-.5)*.25,h,z);link(cy(M(0xf0e6da,.7),K),b,t,.035);el(M(0xff2f4a,.4,{emissive:0xff2030,emissiveIntensity:.5}),t.x,t.y+.05,t.z,.055,.12,.055,K)}
const bac=[...Array(8)].map((_,i)=>{const g=new T.Group();S.add(g);const c=[0x7dea4e,0x4ee0a8,0xb8ee4a][i%3],m=M(c,.3,{emissive:c,emissiveIntensity:.25});const q=new T.Mesh(new T.CapsuleGeometry(.16,.24,10,24),m);q.castShadow=true;g.add(q);for(const s of[-1,1]){el(ew,s*.062,.1,.135,.05,.06,.035,g);el(pu,s*.062,.1,.165,.024,.03,.014,g);for(let k=0;k<3;k++)link(cy(m,g),V(s*.14,-.12+k*.12,0),V(s*.26,-.16+k*.12,0),.014)}const sm=new T.Mesh(new T.TorusGeometry(.045,.011,8,16,Math.PI),pu);sm.rotation.z=Math.PI;sm.position.set(0,-.0,.158);g.add(sm);return g});
const crown=new T.Group();{const m=M(0xffc928,.25,{metalness:.7,emissive:0xffa000,emissiveIntensity:.25});const q=new T.Mesh(new T.CylinderGeometry(.12,.11,.07,20,1,true),m);m.side=2;crown.add(q);for(let i=0;i<6;i++){const a=i/6*6.283,c=new T.Mesh(new T.ConeGeometry(.035,.09,8),m);c.position.set(Math.cos(a)*.113,.07,Math.sin(a)*.113);crown.add(c)}}crown.position.y=.29;bac[0].add(crown);
// cave
const C=mk('cave');{const g=new T.SphereGeometry(5,80,60),p=g.attributes.position;for(let i=0;i<p.count;i++){const v=V(p.getX(i),p.getY(i),p.getZ(i)),k=.82+.42*fb(v.x*.75,v.y*.75,v.z*.75+2);v.multiplyScalar(k);p.setXYZ(i,v.x,Math.max(v.y,-1.9+.12*fb(v.x*2,v.z*2,1)),v.z)}g.computeVertexNormals();const q=new T.Mesh(g,M(0x8a5a42,.95,{side:1}));q.position.y=1.85;q.receiveShadow=true;C.add(q)}
const lava=new T.Mesh(new T.CircleGeometry(1.1,40),new T.MeshBasicMaterial({color:0xff7a1c,toneMapped:false}));lava.rotation.x=-Math.PI/2;lava.scale.set(1,.7,1);lava.position.set(-1.75,.07,-1.3);C.add(lava);glow(0xff5a10,3.6,C,-1.75,.4,-1.3,.7);const lvl=new T.PointLight(0xff7020,14,7);lvl.position.set(-1.6,.9,-.9);C.add(lvl);
{const m=M(0xaab6cc,.35,{metalness:.4});const q=new T.Mesh(new T.CylinderGeometry(.5,.55,1.5,28),m);q.position.set(1.65,.75,-1.3);q.castShadow=true;C.add(q);el(m,1.65,1.5,-1.3,.5,.34,.5,C);for(let i=0;i<3;i++)tor(M(0x4dff9a,.3,{emissive:0x2dff80,emissiveIntensity:1.6}),.54,.03,.35+i*.4,C);C.children.slice(-3).forEach(q=>{q.position.x=1.65;q.position.z=-1.3});const l=new T.PointLight(0x4dff9a,6,4);l.position.set(1.5,1.1,-.5);C.add(l);link(cy(navy,C),V(1.65,1.7,-1.3),V(1.65,4.6,-1.3),.09)}
{for(let i=0;i<7;i++){const x=-2+i*.68,y=3.35-Math.sin(i/6*3.14)*.32;el(new T.MeshBasicMaterial({color:0xffdf9a,toneMapped:false}),x,y,-1.6,.055,.07,.055,C);glow(0xffc060,.6,C,x,y,-1.6,.7)}const l=new T.PointLight(0xffd9a0,10,8);l.position.set(0,3,1);C.add(l)}

/* SHOTS por fala: set, cam ini/fim [px,py,pz, lx,ly,lz], pose, expr */
const E_={happy:{b:.012,r:.0,w:.16,s:.055,e:1},smug:{b:-.01,r:.12,w:.14,s:.05,e:.86},shock:{b:.05,r:.1,w:.1,s:-.01,e:1.13},worry:{b:.03,r:-.38,w:.12,s:-.05,e:1.05},flat:{b:-.025,r:0,w:.1,s:-.004,e:.72},angry:{b:-.03,r:.42,w:.13,s:-.02,e:.92}};
const SH=[
{s:'beach',c:[.1,1.75,3.1,.02,1.42,0],d:[.25,1.6,4.7,.05,1.3,0],p:'panic',x:'shock',m:0},
{s:'space',k:'beam',c:[0,0,11,0,.6,0],d:[0,0,10.2,0,.6,0]},
{s:'beach',c:[-.7,1.35,4.6,.0,1.55,0],d:[-.5,1.3,4.0,.0,1.6,0],p:'pointL',x:'worry',look:[-.5,.6]},
{s:'beach',c:[0,1.5,6.2,0,1.45,0],d:[0,1.5,5.5,0,1.45,0],p:'pointL',x:'shock',off:1},
{s:'beach',c:[.15,1.75,3.0,0,1.5,0],d:[.1,1.75,2.7,0,1.52,0],p:'cheeks',x:'shock',n:1,look:[.4,.5]},
{s:'space',k:'moon',c:[0,0,6.4,0,-.35,0],d:[0,0,5.7,0,-.35,0]},
{s:'beach',c:[-.5,1.0,5.0,.25,1.75,0],d:[-.55,.95,4.7,.3,1.85,0],p:'point',x:'happy',n:1,look:[.5,.6],jup:1},
{s:'space',k:'jup',c:[0,0,8.5,0,-.2,0],d:[.2,0,7.6,0,-.2,0]},
{s:'space',k:'fly',c:[0,5.2,11.5,0,-.2,0],d:[0,4.6,10.6,.3,-.2,0]},
{s:'space',k:'ride',c:[.5,1.3,5.6,0,.95,0],d:[-.4,1.2,5.0,0,1.0,0],p:'panic',x:'shock'},
{s:'beach',c:[.5,1.6,5.8,0,1.4,0],d:[.35,1.6,5.0,0,1.4,0],p:'hug',x:'worry',n:1,f:.45,look:[.55,0]},
{s:'beach',c:[-2.2,2.6,8.6,0,1.35,-1],d:[-1.2,2.1,7.4,0,1.35,-1],p:'hug',x:'worry',n:1,f:1},
{s:'beach',c:[-.4,1.6,4.0,0,1.45,0],d:[-.3,1.6,3.6,0,1.48,0],p:'shrug',x:'worry',n:1,f:1,look:[.45,.1]},
{s:'ocean',c:[0,1.6,7.0,0,1.75,0],d:[.4,1.2,6.4,0,1.65,0],p:'panic',x:'happy'},
{s:'vent',c:[.3,1.3,6.6,0,1.35,-1],d:[-.2,1.2,5.4,0,1.3,-1]},
{s:'vent',k:'bac',c:[.2,1.55,4.0,.1,1.4,0],d:[.15,1.6,3.5,.08,1.46,0],p:'hips',x:'flat',look:[.6,-.25]},
{s:'beach',c:[.3,1.65,3.5,0,1.47,0],d:[.2,1.65,3.2,0,1.5,0],p:'shrug',x:'worry',n:1,f:1,look:[0,0]},
{s:'cave',c:[.2,1.7,6.0,0,1.5,-.3],d:[-.1,1.6,5.2,0,1.45,-.3],p:'hips',x:'happy',look:[.2,.2]},
{s:'beach',k:'dig',c:[1.2,1.5,5.4,.1,1.15,0],d:[1.0,1.5,4.9,.1,1.15,0],p:'dig',x:'angry',n:1,f:1},
{s:'beach',c:[.0,1.6,4.3,0,1.42,0],d:[.0,1.65,3.5,0,1.48,0],p:'you',x:'happy',gold:1,look:[0,0]}];
const st=L.map((l,i)=>i?l.t-.12:0);st.push(D.frames/D.fps);
const col=(u,h)=>u.value.set(h);const cc=(a,b,k)=>new T.Color(a).lerp(new T.Color(b),k);
/* legendas */
const o=document.getElementById('o').getContext('2d');await Promise.all([800,900].map(w=>document.fonts.load(w+' 80px Poppins')));
const caps=L.map(l=>{const w=l.x.split(' '),tot=w.reduce((a,x)=>a+x.length+1.5+(/[.?!,]$/.test(x)?3:0),0);let a=0;const r=w.map(x=>{const n=x.length+1.5+(/[.?!,]$/.test(x)?3:0),q={x,a:l.t+a/tot*l.d,b:l.t+(a+n)/tot*l.d};a+=n;return q});const g=[];let c=[];r.forEach((q,i)=>{c.push(q);const n=c.reduce((s,y)=>s+y.x.length+1,0);if(n>=15||c.length==4||/[.?!]$/.test(q.x)||i==r.length-1){g.push(c);c=[]}});return g});
function txt(s,x,y,f,fill,sw=16,al='center'){o.font=f;o.textAlign=al;o.lineJoin='round';o.strokeStyle='#0a0722';o.lineWidth=sw;o.strokeText(s,x,y);o.fillStyle=fill;o.fillText(s,x,y)}
function pill(s,y,k=1,bg='#ff3d5a',fs=58){o.save();o.font=`800 ${fs}px Poppins`;const w=o.measureText(s).width+70;o.translate(W/2,y);o.scale(k,k);o.fillStyle=bg;o.beginPath();o.roundRect(-w/2,-fs*.85,w,fs*1.7,fs*.42);o.fill();o.fillStyle='#fff';o.textAlign='center';o.fillText(s,0,fs*.35);o.restore()}
const pop=x=>x<=0?0:x<.18?1.12*ss(0,.18,x):mix(1.12,1,ss(.18,.3,x));
function captions(i,t){const g=caps[i];let c=g.find((c,j)=>t<(j<g.length-1?g[j+1][0].a:st[i+1])&&t>=c[0].a-.12);if(!c)return;const fs=82;o.font=`900 ${fs}px Poppins`;const ls=[[]];let w=0;c.forEach(q=>{const m=o.measureText(q.x+' ').width;if(w+m>900&&ls.at(-1).length){ls.push([]);w=0}ls.at(-1).push([q,m]);w+=m});const k=pop(t-c[0].a+.12);o.save();o.translate(W/2,1390);o.scale(k,k);ls.forEach((l,j)=>{let x=-(l.reduce((s,q)=>s+q[1],0)-o.measureText(' ').width)/2;l.forEach(([q,m])=>{txt(q.x,x,j*98,`900 ${fs}px Poppins`,t>=q.a-.03&&t<q.b+.03?(L[i].w=='z'?'#ffd23d':'#5cf2ff'):'#fff',18,'left');x+=m})});o.restore()}
/* FRAME */
const tmpP=n=>P[n];let cur=P.idle;
window.draw=(f,cover)=>{const t=f/D.fps;let i=0;while(i<SH.length-1&&t>=st[i+1])i++;const s=SH[i],a=t-st[i],u=cl(a/(st[i+1]-st[i])),k=s.k,e=u*(1.6-.6*u),env=(D.env[f]||0)*.6+(D.env[f+1]||0)*.4;
 for(const n in sets)sets[n].visible=n==s.s;const talkZ=L[i].w=='z'&&t>=L[i].t-.03&&t<L[i].t+L[i].d,talkN=L[i].w=='n'&&t>=L[i].t-.03&&t<L[i].t+L[i].d;
 const far=s.s=='space'?1:k=='bac'?1.55:s.s=='vent'?1.12:1.24;const punch=.16*Math.exp(-a*7);const cp=s.c.map((v,j)=>mix(v,s.d[j],e));const po=V(cp[0],cp[1],cp[2]),lo=V(cp[3],cp[4],cp[5]);po.sub(lo).multiplyScalar(far).add(lo);const hw=po.distanceTo(lo)*.1613;po.lerp(lo,punch);const sk=(i==0||i==9?.02:0)*Math.exp(-a*1.5)+(s.off?.05*Math.exp(-Math.max(0,a-.1)*5):0);po.x+=Math.sin(t*61)*sk+Math.sin(t*.9)*.02;po.y+=Math.cos(t*53)*sk;cam.position.copy(po);cam.lookAt(lo);
 S.fog=null;S.environmentIntensity=.55;U.n.value=0;U.t.value=t;key.position.set(-3,6,4);key.target.position.set(0,1,0);key.color.set(0xfff0d8);key.intensity=2.7;hemi.color.set(0xcfe8ff);hemi.groundColor.set(0xd8b888);hemi.intensity=1;rim.color.set(0x9fc0ff);rim.intensity=1;lamp.intensity=0;nl.intensity=0;
 Z.visible=!!s.p;Z.position.set(0,0,0);Z.rotation.set(0,0,0);Z.scale.setScalar(1);N.visible=false;shv.visible=k=='dig';chunks.forEach(q=>q.visible=k=='dig');bac.forEach(b=>b.visible=s.s=='vent');
 let dark=0,fr=s.f||0,night=!!(s.n);
 if(s.s=='beach'){dark=night?1:s.off?ss(.05,.32,a):0;if(i==10)fr=ss(0,3.2,a)*.75;
  const dayA=s.gold?0x3f6fd0:0x2a8fe6,dayB=s.gold?0xffb870:0xbfe9ff;U.a.value.copy(cc(dayA,0x03041a,dark));U.b.value.copy(cc(dayB,0x0c1440,dark));U.s.value=dark*1.5;U.n.value=dark*.55;
  key.intensity=mix(1.75,.62,dark);key.color.copy(cc(s.gold?0xffc98a:0xfff0d8,0x8fb0ff,dark));if(!dark&&!s.gold)key.position.set(-3.2,6,4.5);hemi.intensity=mix(.55,.34,dark);hemi.color.copy(cc(0xcfe8ff,0x6a86e0,dark));hemi.groundColor.copy(cc(0xd8b888,0x2a2f5a,dark));S.environmentIntensity=mix(.3,.13,dark);rim.intensity=mix(1,1.3,dark);lamp.intensity=dark*1.5;
  sunG.visible=dark<.6;sunG.position.set(s.gold?2.6:-3.6,s.gold?6.4:10.3,-40);sunG.scale.setScalar(1-dark*.9);sg1.material.color.set(s.gold?0xffb060:0xffe9a0);jupG.visible=dark>.9&&i<9;if(jupG.visible)jupG.scale.setScalar(s.jup?1.5+.25*Math.sin(t*9):.8);
  sandM.color.copy(cc(0xf0cf94,0xf4f9ff,fr));seaM.color.copy(cc(cc(0x1aa7c9,0x0b2a55,dark),0xbfe4f6,fr));seaM.roughness=mix(.18,.3,fr);foam.material.opacity=.75*(1-fr)*(1-dark*.6);palmM.color.copy(cc(0x3fae49,0xcfe9f2,fr*.85));iceG.visible=fr>.7;snow.visible=fr>.02;snow.material.opacity=cl(fr*2);
  const p=seaG.attributes.position;for(let j=0;j<p.count;j++){const x=sb[j*3],z=sb[j*3+2];p.array[j*3+1]=(Math.sin(x*.9+t*1.5)*.05+Math.sin(z*1.3+x*.4+t*2)*.06+Math.sin(x*2.3-z*1.9+t*2.4)*.025)*(1-fr)}p.needsUpdate=true;seaG.computeVertexNormals();
  const q=foam.geometry.attributes.position;for(let j=0;j<q.count;j++)q.array[j*3+2]=fo0[j*3+2]*(.5+.6*Math.sin(fo0[j*3]*3.1)**2)+Math.sin(fo0[j*3]*1.7+t)*.14+Math.sin(t*1.3)*.16;q.needsUpdate=true;
  if(snow.visible){const p=snG.attributes.position;for(let j=0;j<NS;j++){p.array[j*3]=sn0[j*3]+Math.sin(t*1.2+j)*.25-((t*.9)%9);if(p.array[j*3]<-4.5)p.array[j*3]+=9;p.array[j*3+1]=((sn0[j*3+1]-t*1.1)%7+7)%7}p.needsUpdate=true}
  N.visible=i!=0&&i!=19&&i!=4;{const q=(i==6||k=='dig'||i==4)?-1:1;N.position.set(q*(hw*1.06-.36),2.52,-.35);if(i==11)N.position.set(.95,2.1,0)}nl.intensity=dark*1.2}
 else if(s.s=='space'){U.a.value.set(0x05041c);U.b.value.set(0x0a0a30);U.s.value=1.6;U.n.value=1;hemi.intensity=.12;S.environmentIntensity=.05;rim.intensity=.4;[sunS,earth,moon,jup,orb].forEach(q=>q.visible=false);beam.forEach(q=>q.visible=false);strk.forEach(q=>q.visible=false);earth.rotation.y=t*.25+1;earth.scale.setScalar(1);eg.material.opacity=.5;eg.visible=true;
  if(k=='beam'){sunS.visible=earth.visible=true;const g=1-ss(.25,.6,a);sunS.position.set(-1.0,3.1,0);sunS.scale.setScalar(Math.max(.001,1.25*g+.0));earth.position.set(.75,-1.35,0);earth.scale.setScalar(.72);key.position.set(-1.6,4.4,2.4);key.target.position.copy(earth.position);key.intensity=3;hemi.intensity=.2;const A=V(-1,3.1,0),Bn=V(.42,-.72,.2);beam.forEach((q,j)=>{const v=cl(.05+u*.95)-.0,w=v+(1-v)*(j/26);q.visible=w>=v;q.position.copy(A).lerp(Bn,w);q.scale.setScalar(.34+.1*Math.sin(t*14+j))})}
  if(k=='moon'){moon.visible=true;moon.rotation.y=2.4+t*.05;moon.scale.setScalar(.8);const d=ss(1.35,1.75,a);key.position.set(-4,2.5,5);key.target.position.set(0,0,0);key.intensity=3.4*(1-d)+.05;hemi.intensity=.1;rim.intensity=.35;rim.color.set(0x5f7dff)}
  if(k=='jup'){jup.visible=true;jup.scale.setScalar(1.1);jup.position.set(.1,.35,0);jup.rotation.y=t*.22+4.2;jup.rotation.z=.08;key.position.set(-5,2,4);key.target.position.copy(jup.position);key.intensity=3.4;beam.forEach((q,j)=>{const v=((j/26)+t*.55)%1;q.visible=true;const A=V(-2.9,2.6,2.5),J=V(-.55,.8,.95),Q=V(.9,-2.6,3.4);v<.5?q.position.copy(A).lerp(J,v*2):q.position.copy(J).lerp(Q,v*2-1);q.scale.setScalar(.2)})}
  if(k=='fly'){earth.visible=orb.visible=true;orb.position.set(-3.2,0,-1.2);const w=ss(.15,1,u);earth.position.set(1.0-.0+w*1.1,0,-1.2+0-w*0);const g=u<.3?0:0;const th=-.55+Math.min(u,.28)/.28*.55;if(u<.28)earth.position.set(-3.2+Math.cos(th)*4.2,0,-1.2+Math.sin(-th)*4.2*1);else{const v=(u-.28)/.72;earth.position.set(1.0,0,-1.2-v*v*0-v*5.5)}earth.scale.setScalar(.62);key.position.set(-4,4,6);key.target.position.copy(earth.position);key.intensity=1.6;key.color.set(0x9fbaff);hemi.intensity=.35;const tr=earth.position;strk.forEach((q,j)=>{if(j<14&&u>.3){q.visible=true;q.position.set(tr.x+(h2(j,1)-.5)*.9,(h2(j,2)-.5)*.9,tr.z+.9+h2(j,3)*1.6);q.scale.set(.018,.018,.7+h2(j,4)*.8);q.rotation.set(0,0,0)}})}
  if(k=='ride'){earth.visible=true;earth.position.set(0,-1.35,0);earth.scale.setScalar(1.38);earth.rotation.set(1.25,0,t*.4);eg.material.opacity=.35;Z.position.set(0,.02,0);Z.rotation.z=Math.sin(t*5)*.09;Z.scale.setScalar(.92);key.position.set(3,5,5);key.target.position.set(0,.8,0);key.color.set(0xbfd0ff);key.intensity=2.2;hemi.intensity=.5;S.environmentIntensity=.3;rim.intensity=1.6;lamp.intensity=1;strk.forEach((q,j)=>{q.visible=true;q.rotation.set(0,0,0);const y=(h2(j,2)-.5)*8+.6,z=-1.5-h2(j,3)*6;q.position.set(((h2(j,1)*12-t*11)%12+12)%12-6,y,z);q.scale.set(.9+h2(j,4)*1.3,.018,.018)})}
 }
 else if(s.s=='ocean'){U.a.value.set(0x0c5f8c);U.b.value.set(0x04203f);U.s.value=0;S.fog=new T.Fog(0x07365c,5,17);key.position.set(1,8,3);key.color.set(0x9fe4ff);key.intensity=2;hemi.color.set(0x6fd0ff);hemi.groundColor.set(0x0a2f5a);hemi.intensity=1.1;S.environmentIntensity=.25;lamp.intensity=.7;Z.position.set(-.12,.1+Math.sin(t*1.8)*.1,0);Z.rotation.set(.1,.2,.16+Math.sin(t*1.4)*.08);N.visible=true;N.position.set(.72,2.35+Math.sin(t*2)*.06,-.2);nl.intensity=2;fish.forEach((g,j)=>{const d=j%2?1:-1,v=.5+.4*h2(j,1);let x=((h2(j,2)*8+t*v*1.2)%8)-4;g.position.set(x*d,.1+h2(j,3)*2.6+Math.sin(t*2+j)*.08,-2.4+h2(j,4)*1.6);if(j<2)g.position.z=.9,g.position.y=.35+j*.25;g.rotation.y=(d>0?0:Math.PI)+Math.sin(t*7+j)*.12;g.t.rotation.y=Math.sin(t*12+j)*.6});bub.forEach((q,j)=>{const y=((h2(j,5)*4+t*(.5+h2(j,6)*.5))%4);q.position.set(-.1+(h2(j,8)-.5)*1.4+Math.sin(t*3+j)*.05,.6+y,.3+(h2(j,9)-.5))})}
 else if(s.s=='vent'){U.a.value.set(0x06254a);U.b.value.set(0x020a1e);U.s.value=0;S.fog=new T.Fog(0x041430,4.5,14);key.position.set(2,6,4);key.color.set(0x7fb8ff);key.intensity=1.1;hemi.color.set(0x4f8fe0);hemi.groundColor.set(0x3a2030);hemi.intensity=.8;S.environmentIntensity=.18;lamp.intensity=1;smk.forEach((q,j)=>{const w=vents[j%3],v=((h2(j,3)+t*.28)%1);q.position.set(w[0]+Math.sin(v*5+j)*.2*v,1.6*w[2]+v*2.6,w[1]+Math.cos(v*4+j)*.15*v);q.scale.setScalar((.1+v*.42)*w[2]);q.material.opacity=.55*(1-v)*ss(0,.1,v)});
  bac.forEach((b,j)=>{const an=j*1.9;if(k=='bac'&&j==0){b.position.set(.72,1.0+Math.abs(Math.sin(t*4))*.08,.3);b.scale.setScalar(1.75);b.rotation.set(0,-.25,Math.sin(t*4)*.08)}else{b.position.set(-1.7+(j%4)*1.12+Math.sin(t+an)*.08,.55+(j>3?.85:0)+Math.sin(t*2.5+an)*.08+(k=='bac'?.2:0),(j>3?-.7:.25)-(k=='bac'?1.6:0));b.scale.setScalar(j==0?1.25:.85);b.rotation.set(0,Math.sin(t+an)*.4,Math.sin(t*3+an)*.15)}});Z.position.set(-.42,.02,0);Z.rotation.y=.14}
 else if(s.s=='cave'){U.a.value.set(0x1a0d0a);U.b.value.set(0x1a0d0a);U.s.value=0;key.position.set(1,4,5);key.color.set(0xffd9a8);key.intensity=1.1;hemi.color.set(0xffc890);hemi.groundColor.set(0x6a3020);hemi.intensity=.5;S.environmentIntensity=.22;rim.color.set(0xff8040);lvl.intensity=14+3*Math.sin(t*6);N.visible=true;N.position.set(hw*1.06-.36,2.5,-.3);nl.intensity=1}
 // ze anim
 if(Z.visible){const sh=s.p=='hug',x=E_[s.x];let p=P[s.p];if(k=='dig'){const c=Math.sin(t*7);p=p.map((q,j)=>Array.isArray(q)?[q[0],q[1]+c*.09,q[2]]:q)}if(s.p=='panic'){const w=Math.sin(t*13)*.07;p=p.map((q,j)=>j==1||j==3?[q[0]+(j==1?w:-w),q[1]+Math.abs(w),q[2]]:q)}const en=ss(0,.16,a);p=p.map((q,j)=>Array.isArray(q)?q.map((v,m)=>mix(P.idle[j][m],v,.35+.65*en)):q);
  arms(p,t,sh);const br=Math.sin(t*2.4)*.008;body.scale.set(1-br*.5,1+br,1);const bob=talkZ?env*.03:0;HD.position.y=1.72+br*1.5+bob;const lk=s.look||[0,0];HD.rotation.set(-lk[1]*.22+(talkZ?Math.sin(t*6)*.025:0),lk[0]*.45+Math.sin(t*1.1)*.03,Math.sin(t*1.7)*.03+(sh?Math.sin(t*47)*.012:0)+(k=='bac'?.06:0));
  LG.forEach(l=>{link(l.a,V(l.s*.18,.5,0),V(l.s*.2,.16,.02),.145);l.b.rotation.x=k=='ride'||s.s=='ocean'?Math.sin(t*6+l.s)*.3:0});
  const bl=(t*.37+.13)%1<.045||(t*.61+.4)%1<.03?.1:1;eyes.forEach(([g,q],j)=>{g.scale.y=x.e*bl;g.scale.x=mix(1,x.e,.5);q.position.set(lk[0]*.045,lk[1]*.045,0)});brows.forEach((b,j)=>{const m=j?1:-1;b.position.y=.215+x.b+(talkZ?env*.012:0);b.rotation.z=Math.PI/2+m*x.r});
  mouth(x.w*(talkZ?1-env*.18:1),x.s,talkZ?.012+env*.12:s.x=='shock'?.07:s.x=='happy'?.05:0);ball.scale.setScalar(.055*(1+.12*Math.sin(t*8)));
  if(k=='dig'){const c=Math.sin(t*7);shv.position.set(.2,.72+c*.09,.56);shv.rotation.set(-.35+c*.18,0,-.72);chunks.forEach((q,j)=>{const v=((t*1.1+j/14)%1);q.position.set(.55+v*(.7+h2(j,1)*.7),.15+v*3.2-v*v*3.6+h2(j,2)*.1,.6+(h2(j,3)-.5)*.6);q.rotation.set(v*8,v*5,j)})}}
 if(N.visible){N.position.y+=Math.sin(t*2.3)*.045;N.lookAt(cam.position.x*.6,cam.position.y,cam.position.z);N.rotation.z+=Math.sin(t*1.9)*.07;nb.forEach((q,j)=>{const v=talkN?.02+env*.075*(.5+.5*Math.sin(t*31+j*1.7)):.012;q.scale.set(.02,v,.012)});const b=(t*.43)%1<.04?.15:1;ne.forEach(q=>q.scale.y=.045*b)}
 R.render(S,cam);o.drawImage(R.domElement,0,0,W,H);
 // flash corte e vinheta
 const vg=o.createRadialGradient(W/2,H*.45,H*.3,W/2,H*.5,H*.72);vg.addColorStop(0,'rgba(5,3,25,0)');vg.addColorStop(1,'rgba(5,3,25,.5)');o.fillStyle=vg;o.fillRect(0,0,W,H);
 if(cover){const c=cover;txt(c[0],W/2,1330,'900 150px Poppins','#fff',30);txt(c[1],W/2,1490,'900 170px Poppins','#ffd23d',32);return}
 if(i==0){o.save();o.translate(W/2,250);const k=pop(a+.15);o.scale(k,k);txt('E SE O SOL',0,0,'900 104px Poppins','#fff',24);txt('SUMISSE AGORA?',0,112,'900 104px Poppins','#ffd23d',24);o.restore()}
 if(i>=1&&i<=2){const T0=st[1],T1=L[3].t,v=cl(1-(t-T0)/(T1-T0))*500,m=Math.floor(v/60),q=Math.floor(v%60);pill(`LUZ RESTANTE  ${m}:${String(q).padStart(2,'0')}`,270,1,'#ff7a1a',56)}
 if(i==3&&a>.35)pill('LUZ RESTANTE  0:00',270,pop(a-.3),'#d81e3f',56);
 if(i==7)pill('APAGA MAIS DE 1 HORA DEPOIS',270,pop(a-1.6),'#5b57c9',52);
 if(i==8)pill('+100.000 km/h',270,pop(a-2.4),'#5b57c9',64);
 if(i==10){const g=ss(L[10].t+.8,st[11]-.3,t);pill(`DIA 1   −${Math.round(g*20)} °C`,270,pop(a-.4),'#1f8fe0',64)}
 if(i==11)pill('DIA 3   ABAIXO DE ZERO',270,pop(a-.2),'#1f8fe0',56);
 if(i==13)pill('LÍQUIDO POR ANOS',270,pop(a-1.6),'#0f8f9a',56);
 if(i==19)pill('COMENTA AQUI EMBAIXO',270,pop(a-2.2),'#ff3d5a',54);
 captions(i,t)};
window.shots=st;window.frames=D.frames;window.ready=true;
