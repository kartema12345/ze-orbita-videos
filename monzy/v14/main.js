const V=new URLSearchParams(location.search).get('v')||'a',D=await(await fetch('t_'+V+'.json')).json(),L=D.lines,W=1080,H=1920,X=510,o=document.getElementById('o').getContext('2d');
await Promise.all([500,600,700,800,900].map(w=>document.fonts.load(w+' 40px Poppins')));
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k,pop=x=>x<=0?0:x<.2?1.08*ss(0,.2,x):mix(1.08,1,ss(.2,.34,x));
const C={bg:'#0b0b0d',pn:'#141418',p2:'#1c1c22',ln:'#2b2b34',tx:'#f5f3ef',mu:'#a09ca6',or:'#ff7a1f',ye:'#ffc23d',re:'#ff4326',gr:'#46d18a',bl:'#5aa9ff'};
const rr=(x,y,w,h,r,f,s,lw=2)=>{o.beginPath();o.roundRect(x,y,w,h,r);if(f){o.fillStyle=f;o.fill()}if(s){o.strokeStyle=s;o.lineWidth=lw;o.stroke()}};
const T=(s,x,y,z,c=C.tx,w=600,a='left')=>{o.font=`${w} ${z}px Poppins`;o.textAlign=a;o.fillStyle=c;o.fillText(s,x,y);return o.measureText(s).width};
const po=(p,c)=>{o.beginPath();p.forEach(([x,y],i)=>i?o.lineTo(x,y):o.moveTo(x,y));o.closePath();o.fillStyle=c;o.fill();o.strokeStyle=c;o.lineWidth=.8;o.stroke()};
const at=(x,y,k,f,r=0)=>{if(k<=0)return;o.save();o.translate(x,y);o.scale(k,k);o.rotate(r);f();o.restore()};
/* raposa original em poligonos, com fogo em volta */
function fox(x,y,k,t,talk=0){at(x,y,k,()=>{for(let i=0;i<11;i++){const a=-Math.PI*(.06+.88*i/10),l=138+34*Math.sin(t*5+i*1.9)+22*Math.sin(t*8.3+i),c=Math.cos(a),s=Math.sin(a),q=30;po([[c*88-s*q,s*88+c*q+14],[c*l*1.1,s*l*1.12+4],[c*88+s*q,s*88-c*q+14]],i%2?'#ff4326':'#ff7a1f');const m=l*.82;po([[c*84-s*14,s*84+c*14+14],[c*m*1.08,s*m*1.08+6],[c*84+s*14,s*84-c*14+14]],'#ffc23d')}
 for(const s of[1,-1]){const m=p=>p.map(([a,b])=>[a*s,b]),b=s>0?0:1;po(m([[24,-52],[84,-118],[92,-18]]),b?'#e8661a':'#d95612');po(m([[44,-52],[78,-96],[82,-30]]),'#3a1a12');po(m([[0,-58],[24,-52],[92,-18],[40,-6],[0,-20]]),b?'#ff8a35':'#f5761f');po(m([[92,-18],[100,26],[58,34],[40,-6]]),b?'#f5761f':'#dd5c12');po(m([[100,26],[62,72],[58,34]]),'#f2ece4');po(m([[40,-6],[58,34],[20,40],[0,-20]]),b?'#ff9a48':'#ff8430');po(m([[58,34],[62,72],[18,92],[20,40]]),b?'#fffaf2':'#e6ddd2');po(m([[0,-20],[20,40],[0,46]]),'#ffab5e');
  const bk=(t*.41)%1<.035?.12:1;po(m([[28,10],[46,10-13*bk],[60,8],[44,8+11*bk]]),'#1a0f12');if(bk==1){o.beginPath();o.arc(s*44+3,5,3.4,0,7);o.fillStyle='#fff';o.fill()}}
 po([[-20,40],[0,46],[20,40],[18,92],[0,100],[-18,92]],'#fffaf2');po([[-15,58],[15,58],[0,75]],'#1a0f12');if(talk>.12)po([[-10,83],[10,83],[0,83+13*talk]],'#8a2230')})}
const PAL={a:{hi:'#ffd21f',st:'#05060d'},b:{hi:'#ffe45c',st:'#101018'},c:{hi:'#ffd400',st:'#140404'}}[V];
const starr=(x,y,r,c)=>{o.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,q=i%2?r*.28:r;o.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}o.closePath();o.fillStyle=c;o.fill()};
const sh=(c,b,f)=>{o.save();o.shadowColor=c;o.shadowBlur=b;f();o.restore()};
function legenda(t){if(chutando(t)||V=='b'&&t<0)return;const i=L.findIndex((l,j)=>t>=l.t-.06&&t<(L[j+1]?L[j+1].t-.06:l.t+l.d+1.6));if(i<0)return;const l=L[i],w=l.x.split(' '),g=[];let c=[];w.forEach((q,j)=>{c.push(q);const n=c.join(' ').length,r=w.slice(j+1).join(' ').length;if(j==w.length-1||(/[.?!:]$/.test(q)&&n>7)||(/,$/.test(q)&&n>13&&r>5)||(n>30&&r>7)){g.push(c.join(' '));c=[]}});const tot=g.reduce((a,x)=>a+x.length+3,0);let a=l.t;for(const s of g){const d=(s.length+3)/tot*l.d,z=a+d;if(t<z||s==g.at(-1)){const ws=s.split(' ');let A_=[s];if(s.length>20){let b=1,bd=1e9;for(let q=1;q<ws.length;q++){const e=Math.abs(ws.slice(0,q).join(' ').length-ws.slice(q).join(' ').length);if(e<bd){bd=e;b=q}}A_=[ws.slice(0,b).join(' '),ws.slice(b).join(' ')]}
 at(X,1370,.9+.1*ss(0,.12,t-a),()=>A_.forEach((q,n)=>{const y=(n-(A_.length-1)/2)*86+22;o.font='800 66px Poppins';o.textAlign='center';o.lineJoin='round';o.strokeStyle='#0b0709';o.lineWidth=20;o.strokeText(q,0,y);o.fillStyle=n==A_.length-1?PAL.hi:'#fff';o.fillText(q,0,y)}));return}a=z}}
const cs=[];L.forEach(l=>{if(cs[l.c]===undefined)cs[l.c]=l.t-.15});cs[0]=0;const F=D.frames/D.fps;cs.push(F);const NC=cs.length-1,ln=n=>L[n].t;
const big=(s,y,z,c='#fff',k=1)=>at(X,y,k,()=>{o.font=`900 ${z}px Poppins`;o.textAlign='center';o.lineJoin='round';o.lineWidth=z*.2;o.strokeStyle='#0b0709';o.strokeText(s,0,0);o.fillStyle=c;o.fillText(s,0,0)});
const tk=t=>D.env[Math.floor(t*30)]||0,fill=c=>{o.fillStyle=c;o.fillRect(0,0,W,H)};
const chip=(s,y,k,bg=C.or,fg='#180b02',z=52)=>at(X,y,k,()=>{o.font=`800 ${z}px Poppins`;const w=o.measureText(s).width+80;rr(-w/2,-z*.85,w,z*1.7,z*.85,bg);T(s,0,z*.36,z,fg,800,'center')});
const shake=(k,f)=>{o.save();o.translate(Math.sin(k*90)*k*22,Math.cos(k*70)*k*18);f();o.restore()};
function monzyBg(){fill('#0d0b0c');const g=o.createRadialGradient(X,600,40,X,600,1100);g.addColorStop(0,'rgba(255,100,25,.34)');g.addColorStop(1,'rgba(255,90,25,0)');fill(g)}
function monzy(a,t,f){monzyBg();fox(X,420,1.25*pop(a),t,tk(t));big('Monzy',730,140,'#fff',pop(a-.1));f(a)}
function planos(a,t){monzyBg();fox(X,370,1.05*pop(a),t,tk(t));at(X,840,pop(a-.2),()=>{sh('rgba(255,122,31,.8)',60+20*Math.sin(t*4),()=>rr(-430,-210,860,420,44,'#2a170b',C.or,8));rr(-275,-255,550,90,45,C.or);T('PROMOÇÃO',0,-191,58,'#180b02',900,'center');T('Monzy mensal',0,-85,52,'#e9d9cb',700,'center');T('R$ 4,90',0,70,150,C.ye,900,'center');T('nestes primeiros meses',0,150,46,'#fff',700,'center')})}
/* gravacao real: quadros em f/<trecho>/0001.jpg */
const NF=await(await fetch('nf.json')).json(),mem=new Map();
const img=async u=>{if(mem.has(u))return mem.get(u);const m=new Image();m.src=u;await m.decode();mem.set(u,m);if(mem.size>40)mem.delete(mem.keys().next().value);return m};
const quadro=(s,q)=>img(`f/${s}/${String(cl(Math.floor(q),0,NF[s]-1)+1).padStart(4,'0')}.jpg`);
const barra=await img('f/barra.jpg');mem.clear();
/* tela cheia com zoom lento; foco fx,fy de 0 a 1 */
const cheio=(m,z,fx=.5,fy=.5)=>{const k=Math.max(W/m.width,H/m.height)*z,w=m.width*k,h=m.height*k;o.imageSmoothingQuality='high';o.drawImage(m,(W-w)*fx,(H-h)*fy,w,h)};
const janela=(m,y,z,w=1040)=>{o.save();o.filter='blur(38px) brightness(.42)';cheio(m,1.25);o.restore();const h=m.height*w/m.width;at(W/2,y+h/2,z,()=>{sh('rgba(0,0,0,.7)',60,()=>rr(-w/2,-h/2,w,h,26,'#2a161c'));o.save();o.beginPath();o.roundRect(-w/2,-h/2,w,h,26);o.clip();o.drawImage(m,-w/2,-h/2,w,h);o.restore();rr(-w/2,-h/2,w,h,26,null,'#ffd21f',5)})};
const sombra=()=>{let g=o.createLinearGradient(0,0,0,520);g.addColorStop(0,'rgba(8,4,10,.82)');g.addColorStop(1,'rgba(8,4,10,0)');o.fillStyle=g;o.fillRect(0,0,W,520);g=o.createLinearGradient(0,1120,0,H);g.addColorStop(0,'rgba(8,4,10,0)');g.addColorStop(.35,'rgba(8,4,10,.72)');g.addColorStop(1,'rgba(8,4,10,.9)');o.fillStyle=g;o.fillRect(0,1120,W,800)};
const tit=(s,k,c='#fff',z=112,y=290)=>big(s,y,z,c,k);


const tyra=await img('f/tyra.jpg');mem.clear();
const VD='#5fe39a',CZ='#ff8a2b',CG='#b98cff';
const fundo=async(seg,q,z=1.15)=>{o.save();o.filter='blur(9px) brightness(.6)';cheio(await quadro(seg,q),z);o.restore()};
/* pedaco ampliado da gravacao: r=[x,y,l,a] no quadro original */
const rec=(m,r,x,y,w,k=1,cor=PAL.hi,rot=0)=>at(x,y,k,()=>{const h=r[3]*w/r[2];sh('rgba(0,0,0,.75)',50,()=>rr(-w/2,-h/2,w,h,24,'#1a1016'));o.save();o.beginPath();o.roundRect(-w/2,-h/2,w,h,24);o.clip();o.imageSmoothingQuality='high';o.drawImage(m,r[0],r[1],r[2],r[3],-w/2,-h/2,w,h);o.restore();rr(-w/2,-h/2,w,h,24,null,cor,7)},rot);
const jan=async(seg,q,r,y,z=1,w=1000)=>{await fundo(seg,q,1.3);rec(await quadro(seg,q),r,X+15,y,w*.97,z)};
/* metade de cima ou de baixo */
const meia=(m,r,y0,h)=>{o.save();o.beginPath();o.rect(0,y0,W,h);o.clip();const k=Math.max(W/r[2],h/r[3]),w=r[2]*k,hh=r[3]*k;o.imageSmoothingQuality='high';o.drawImage(m,r[0],r[1],r[2],r[3],(W-w)/2,y0+(h-hh)/2,w,hh);o.restore()};
const placar=(z,g,k=1)=>at(X,1190,k,()=>{rr(-300,-58,600,116,58,'#0b0709','#fff',5);o.font='900 72px Poppins';T(String(z),-60,26,76,CZ,900,'center');T('x',0,20,52,'#fff',800,'center');T(String(g),60,26,76,CG,900,'center');T('Charizard',-185,14,34,CZ,800,'center');T('Gengar',185,14,34,CG,800,'center')});
const FZ=[366,60,232,120],HEAD=[366,47,232,275];
/* duelo: recorte igual das duas fichas */
const duelo=async(a,t,nome,rz,vz,vg,pz,pg,venceZ,d)=>{const q=a*15,A=await quadro('ficha',q),B=await quadro('ficha2',q);await fundo('char',a*25,1.2);sombra();tit(nome,pop(a+.12),'#fff',100,235);
 const kz=pop(a+.1),kg=pop(a-.35),win=a>d,l=(m,y,v,c,k,w)=>at(0,0,1,()=>{rec(m,FZ,235,y,390,k,win&&w?VD:c);rec(m,rz,705,y-70,470,k,win&&w?VD:c);big2(v,705,y+112,96,win?(w?VD:'#9a939c'):'#fff',k)});
 l(A,480,vz,CZ,kz,venceZ);l(B,860,vg,CG,kg,!venceZ);placar(win?pz[1]:pz[0],win?pg[1]:pg[0],pop(a+.2)*(win?1+.12*Math.max(0,1-(a-d)*3):1))};
const big2=(s,x,y,z,c,k)=>at(x,y,k,()=>{o.font=`900 ${z}px Poppins`;o.textAlign='center';o.lineJoin='round';o.lineWidth=z*.2;o.strokeStyle='#0b0709';o.strokeText(s,0,0);o.fillStyle=c;o.fillText(s,0,0)});
const topo=()=>{const g=o.createLinearGradient(0,0,0,420);g.addColorStop(0,'rgba(8,4,10,.8)');g.addColorStop(1,'rgba(8,4,10,0)');o.fillStyle=g;o.fillRect(0,0,W,420)};
const comentarios=(a,t)=>at(X,250,Math.max(.01,pop(a+.1))*(1+.02*Math.sin(t*7)),()=>{rr(-440,-75,880,150,75,'#fff');T('LINK NOS COMENTÁRIOS',0,25,66,'#16101a',900,'center')});
const rodape=()=>{rr(X-300,1518,600,60,30,'rgba(8,4,10,.6)');T('projeto independente, não oficial',X,1560,30,'#fff',600,'center')};
/* tela real do Monzy: janela inteira e depois o menu */
const monzyTela=async(a,t,corte,r,txt)=>{const m=await quadro('monzy',a*30);if(a<corte){o.save();o.filter='blur(30px) brightness(.4)';cheio(m,1.25);o.restore();rec(m,[0,0,1250,840],X+30,740,1010*(1+.02*a),pop(a+.12),C.or)}else{const b=a-corte;o.save();o.filter='blur(30px) brightness(.3)';cheio(m,1.4);o.restore();rec(r[4]?barra:m,r,X,740,r[5]||820,pop(b+.05),C.ye)}sombra();big('Monzy',290,150,CZ,pop(a+.1));chip(txt,1200,pop(a-corte-.3),'#fff','#16101a',50)};

const mund=await img('f/mund.jpg'),amad=await img('f/amad.jpg');mem.clear();
/* abas das regioes no mapa, na ordem da tela */
const REG=[['KANTO','1'],['OUTLAND','150'],['JOHTO','200'],['HOENN','500'],['SINNOH','1.000'],['UNOVA','5.000'],['KALOS','10 MIL'],['ALOLA','25 MIL'],['GALAR','40 MIL'],['PALDEA','75 MIL']];
const regiao=async(a,n,seg='mapa2')=>{const bg=['anda','voo','tyc','char','anda','luta1','char','huntz','lutat','tyc'][n];await vivo(bg,a*22+4,1.08+a*.06);const m=await quadro(seg,a*10+14);rec(m,[7+n*91.8,46,91,33],X,640,900,Math.max(.6,pop(a+.14))*(1+.03*a),n>5?'#ff6b5a':PAL.hi);sombra();tit(REG[n][0],pop(a+.12),n>5?'#ff8a7a':PAL.hi,150,300);big('NÍVEL '+REG[n][1],1020,150,'#fff',pop(a-.08));at(X,1160,1,()=>{for(let i=0;i<10;i++){o.beginPath();o.arc(-333+i*74,0,i==n?25:17,0,7);o.fillStyle=i<=n?(i>5?'#ff6b5a':PAL.hi):'rgba(255,255,255,.28)';o.fill()}})};
const vivo=async(seg,q,z)=>{o.save();o.filter='blur(3px) brightness(.75)';cheio(await quadro(seg,q),z,.5,.5);o.restore()};
const cartaz=async(a,m,r,seg,y=760,w=800,cor=PAL.hi)=>{await vivo(seg,a*26,1.1+a*.04);sombra();rec(m,r,X,y,Math.min(w,960),Math.max(.9,pop(a+.2))*(1+.025*a),cor)};
/* linhas de atributo da ficha */
const FI=[194,397,396,100],lin=n=>[196,399+n*15.3,392,17];
const linha=async(a,n,y=700)=>{await vivo(n==5?'voo':'char',a*22,1.15);sombra();const m=await quadro('ficha',a*8);rec(m,[380,397,208,100],X,600,960,Math.max(.9,pop(a+.2)),'#7d6a86');const k=960/208;at(X,600+(n*15.3+10.5-50)*k,1+.03*Math.sin(t0*9),()=>rr(-474,-38,948,76,18,null,'#ff3b2f',9))};let t0=0;
/* cartao do Mercado, sem o preco: [trecho, coluna, linha] */
const COL=[9,149,290,431,571,711],CA=(s,c,l)=>[s,COL[c]-1,l?327:0];
const GE1=CA('merc1',3,0),GE2=CA('merc2',0,0),EE=CA('merc1',2,1),ST=CA('merc1',0,0),DR=CA('merc2',4,1),BL=CA('merc2',0,1);
const cartao=async([s,x,y],q,cx,cy,w,k,modo,rot=0)=>{const m=await quadro(s,q),h=202*w/136,z=w/136;rec(m,[x,y,136,202],cx,cy,w,k,modo=='ganha'?VD:modo=='perde'?'#6d6470':PAL.hi,rot);at(cx,cy,k,()=>{if(modo=='perde'){rr(-w/2,-h/2,w,h,24,'rgba(8,4,10,.55)')}if(modo=='?'){rr(-w/2+68*z,-h/2+181*z,62*z,19*z,10,PAL.hi);T('N ?',-w/2+99*z,-h/2+195.5*z,13*z,'#16101a',900,'center')}},rot)};
const versus=async(a,A,B,t,titulo,nA,nB,bg,win,cor='#fff')=>{await vivo(bg,a*24,1.12+a*.02);sombra();tit(titulo,win?1:pop(a+.12),cor,win?128:118,250);const y=700,q=a*8+6;
 await cartao(A,q,262,y,462*(win?1.05:1),win?1:pop(a+.12),win?'ganha':'?',-.015);await cartao(B,q,762,y,462*(win?.94:1),win?1:pop(a),win?'perde':'?',.015);
 if(win){big2(nA,262,1195,124,VD,pop(a+.08));big2(nB,762,1195,92,'#b3acb6',pop(a-.05))}else{big2('Nv '+nA,262,1165,78,'#fff',pop(a));big2('Nv '+nB,762,1165,78,'#fff',pop(a-.12));at(512,700,1+.06*Math.sin(t*9),()=>{o.beginPath();o.arc(0,0,66,0,7);o.fillStyle='#e8231a';o.fill();o.strokeStyle='#fff';o.lineWidth=7;o.stroke();T('OU',0,22,60,'#fff',900,'center')})}};
/* barra de tempo pra chutar, na pausa depois da pergunta */
const PG={a:[0,2,4,6],b:[1],c:[1]}[V];
const chutando=t=>PG.some(n=>t>=L[n].t+L[n].d&&t<L[n+1].t-.06);
const chute=(t,n)=>{const f=L[n].t+L[n].d,g=L[n+1].t-f;if(t<f||g<.5)return;const k=cl(1-(t-f)/(g-.1));rr(X-380,1250,760,34,17,'rgba(0,0,0,.6)');rr(X-380,1250,Math.max(34,760*k),34,17,PAL.hi);big('CHUTA!',1420,130,PAL.hi,1+.05*Math.sin(t*20))};
const EV=CA('merc2',2,0),EV2=CA('merc2',5,0),MB=CA('merc2',3,1),TG=CA('merc1',1,1),WH=CA('merc1',3,1),SK=CA('merc1',5,1);
/* quem e esse: so o desenho do cartao, em blocos que vao afinando */
const pc=document.createElement('canvas'),px=pc.getContext('2d');
const misterio=async(card,q,cy,w,n,k,cor=PAL.hi,rot=0)=>{const m=await quadro(card[0],q),r=[card[1]+30,card[2]+36,72,64],h=r[3]*w/r[2];n=Math.round(n);pc.width=n;pc.height=Math.max(1,Math.round(n*r[3]/r[2]));px.imageSmoothingEnabled=true;px.imageSmoothingQuality='high';px.drawImage(m,...r,0,0,pc.width,pc.height);at(X,cy,k,()=>{sh('rgba(0,0,0,.8)',60,()=>rr(-w/2,-h/2,w,h,30,'#1a1016'));o.save();o.beginPath();o.roundRect(-w/2,-h/2,w,h,30);o.clip();o.imageSmoothingEnabled=false;o.drawImage(pc,-w/2,-h/2,w,h);o.imageSmoothingEnabled=true;o.restore();rr(-w/2,-h/2,w,h,30,null,cor,9)},rot)};
const pergunta=(ln_,card,bg,tt,n0,n1)=>async(a,t)=>{await vivo(bg,a*24,1.1+a*.02);const f=L[ln_].t+L[ln_].d-L[ln_].t;await misterio(card,a*8+20,720,900,mix(n0,n1,cl(a/(f+1))),Math.max(.94,pop(a+.25))*(1+.012*a),PAL.hi,.012*Math.sin(t*3));sombra();tit(tt,Math.max(.94,pop(a+.25)),PAL.hi,118,265);chute(t,ln_)};
const revela=(card,nome,bg,z)=>async(a,t)=>{await vivo(bg,a*24,1.12);await misterio(card,a*8+20,690,900,72,1+.1*Math.max(0,1-a*4)+.02*a,VD);sombra();tit(nome,pop(a+.14),VD,z,265);at(X-250,1070,pop(a+.05),()=>{rr(-150,-46,300,92,46,PAL.hi);T('SHINY',0,20,56,'#16101a',900,'center')});if(a>.05)rec(await quadro(card[0],a*8+20),[card[1]+5,card[2]+128,126,14.5],X+165,1070,500,pop(a-.05),'#fff')};
/* duas linhas de atributo dos dois Venusaur: r = pedaco do cartao */
const ATR={nv:[5,156,80,14],pot:[5,170,61,15],iv:[67,170,62,15],q:[5,184.5,61,15],n:[67,184.5,62,15],gem:[5,232,80,13]};
const lado=async(a,q,k,tt,vA,vB,venc,bg,d=.7)=>{await vivo(bg,a*24,1.12+a*.02);sombra();const m=await quadro('merc2',q),r=ATR[k];tit(tt,pop(a+.12),'#fff',tt.length>13?104:124,250);
 for(const [i,c,v] of [[0,EV,vA],[1,EV2,vB]]){const x=i?762:262,w=462,g=a>d,w1=g&&venc==i,cor=g?(venc<0?'#fff':w1?VD:'#6d6470'):PAL.hi,kk=Math.max(.01,pop(a+.12-i*.12));rec(m,[c[1]+24,40,76,68],x,560,w,kk*(1+.01*a),cor,i?.012:-.012);rec(m,[c[1]+r[0],r[1],r[2],r[3]],x,850,w,kk,cor);big2(v,x,1065,k=='gem'||k=='nv'?100:120,g?(venc<0?'#fff':w1?VD:'#b3acb6'):'#fff',pop(a-.25-i*.12)*(w1?1.08:1))}};
const PAINEL=[58,6,140,112],BARRA=[55,100,140,16],LOGX=[207,29,322,17];
const liveI=await img('f/live.jpg');mem.clear();
const CZA=CA('merc2',4,0),SWA=CA('merc1',4,1),ABO=CA('merc1',0,1),TYR=CA('merc2',2,1);
/* os cartoes do merc1 so valem nos primeiros quadros (depois a pagina muda) */
const qc=(c,a)=>c[0]=='merc1'?Math.min(a*7,38):a*8+20;
const tipos=async(c,a,y,w,k)=>rec(await quadro(c[0],qc(c,a)),[c[1]+3,c[2]+143,86,14],X,y,w,k,'#fff');
const rodada=(n,c,tt,bg)=>async(a,t)=>{await vivo(bg,a*24,1.12+a*.02);rec(await quadro(c[0],qc(c,a)),[c[1]+38,c[2]+39,64,55],X,650,860,Math.max(.94,pop(a+.25))*(1+.012*a),PAL.hi);sombra();tit(tt,Math.max(.94,pop(a+.25)),PAL.hi,128,235);await tipos(c,a,1120,700,pop(a));chute(t,n)};
const certo=(c,s,cor,bg)=>async(a,t)=>{await vivo(bg,a*24,1.12);rec(await quadro(c[0],qc(c,a)),[c[1]+38,c[2]+39,64,55],X,690,880,1+.1*Math.max(0,1-a*4)+.02*a,VD);sombra();tit(s,pop(a+.14),cor,s.length>9?136:150,250);chip('pela tabela clássica de Pokémon',1155,pop(a-.15),'#fff','#16101a',42)};
const LB=[[311,217,145,21],[311,240,145,19],[311,262,145,19.5],[311,284,145,19.5],[311,351.5,145,20],[311,374,145,20.5]];
const contador=(n,a)=>at(X,265,pop(a+.12),()=>{o.beginPath();o.arc(0,0,120,0,7);o.fillStyle=PAL.hi;o.fill();o.strokeStyle='#0b0709';o.lineWidth=12;o.stroke();T(String(n),0,62,170,'#16101a',900,'center')});
const bonus=(n,i,v,nome,bg)=>async(a,t)=>{await vivo(bg,a*26,1.12+a*.03);sombra();contador(n,a);rec(await quadro('monzy',a*20),LB[i],X+15,620,1000,pop(a+.14)*(1+.02*a),PAL.hi);big(v,880,184,PAL.hi,pop(a-.1));big(nome,1050,nome.length>11?92:120,'#fff',pop(a-.2))};
/* anuncio da live (pedido do dono, 29/12/2026) */
const live=async(a,t,bg)=>{await vivo(bg,a*22,1.12);sombra();big('LIVE DE',215,110,'#fff',Math.max(.9,pop(a+.2)));big('POKEIDLE',355,170,PAL.hi,Math.max(.9,pop(a+.15)));rec(liveI,[190-a*6,8+a*3,330-a*10,236-a*8],X+10,700,835,pop(a+.1),'#a970ff');chip('TWITCH: OFHAAB',1035,pop(a-.3)*(1+.02*Math.sin(t*7)),'#a970ff','#fff',74);big('quase todo dia',1165,72,'#fff',pop(a-.6));T('o criador do Monzy também joga',X,1235,42,'#fff',700,'center')};


/* v14: explica o que e deck e o que ele faz (dono, 01/01/2027) */
const escuro=async(a,z=1.4)=>{o.save();o.filter='blur(30px) brightness(.32)';cheio(await quadro('monzy',a*30),z);o.restore();sombra()};
const deck1=async(a,t)=>{const c=1.7,b=a-c,m=await quadro('monzy',a*30);await escuro(a);if(b<0){rec(m,[0,0,1250,840],X+15,760,1000*(1+.02*a),pop(a+.12),C.or);big('O QUE É UM',190,96,'#fff',pop(a+.1));big('DECK?',330,170,PAL.hi,pop(a))}else{big('É UM PROGRAMA',240,110,'#fff',pop(b+.1));rec(m,[10,525,205,290],X,640,430,pop(b+.05),C.ye);big('ATÉ 4 CONTAS',1090,126,PAL.hi,pop(b-.5));big('numa janela só',1210,84,'#fff',pop(b-.9))}};
const MENU={pre:[[20,130,190,40],'ajuda a pôr preço'],shi:[[20,170,190,40],'avisa de shiny no Mercado'],gui:[[20,249,190,40],'guia pra quem começa']};
const deck2=(x,y)=>async(a,t)=>{await escuro(a);big('Monzy',230,170,CZ,pop(a+.1));chip('o melhor deck do PokeIdle',375,pop(a-.1),C.ye,'#180b02',56);[x,y].forEach((k,i)=>{const [r,s]=MENU[k],d=L_(t).d*(i?.6:.38),yy=590+i*340;rec(barra,r,X,yy,860,pop(a-d),C.or);chip(s,yy+150,pop(a-d-.15),'#fff','#16101a',54)})};
const L_=t=>L.filter(l=>t>=l.t-.2).at(-1)||L[0];
/* v13 */
const UY={go:199,jo:248.5,li:497,mu:646,mi:596.3},um=a=>quadro('mapa2',Math.min(9,2+a*3));
const icone=async(k,a,y,w,z,cor,zoom=1)=>{const d=42/zoom;rec(await um(a),[39-d/2,UY[k]-d/2,d,d],X,y,w,z,cor)};
const nome2=(n,k,A,B,tt,bg)=>async(a,t)=>{await vivo(bg,a*24,1.12+a*.02);await icone(k,a,610,600,Math.max(.95,pop(a+.25))*(1+.012*a),PAL.hi);sombra();tit(tt,Math.max(.95,pop(a+.25)),PAL.hi,124,235);[[A,1030,'A','#2f7bff'],[B,1160,'B','#ff5a2f']].forEach(([s,y,l,c],i)=>at(X,y,Math.max(n?0:.95,pop(a-.1-i*.12)),()=>{rr(-370,-56,740,112,56,'#fff');o.beginPath();o.arc(-312,0,44,0,7);o.fillStyle=c;o.fill();T(l,-312,20,56,'#fff',900,'center');T(s,35,25,70,'#16101a',900,'center')}));chute(t,n)};
const resp=(k,s,bg)=>async(a,t)=>{await vivo(bg,a*24,1.12);await icone(k,a,640,640,1+.1*Math.max(0,1-a*4)+.02*a,VD);sombra();tit(s,pop(a+.14),VD,150,250);rec(await um(a),[18,UY[k]-23,441,46],X,1110,980,pop(a-.1),'#fff')};
/* listas do Hunt Analyser */
const RS={lista:[652,316,262,64],pl:[657,335,64,19],ge:[723,335,48,19],lu:[771,335,74,19],ins:[846,335,52,19],ac:[657,356.5,60,19],fa:[716,356.5,58,19],pe:[774,286,50,20],fr:[652,268,176,42],cab:[652,148,262,46]};
const hm=a=>quadro('mapa2',Math.min(12,a*5+4)),NIV=[78,8,84,30];
const SC={
a:[
 nome2(0,'jo','JOLTIK','GALVANTULA','QUAL O NOME?','char'),resp('jo','JOLTIK','luta1'),
 nome2(2,'li','LAMPENT','LITWICK','2 DE 4','anda'),resp('li','LITWICK','luta2'),
 nome2(4,'mu','MUNNA','MUSHARNA','3 DE 4','tyc'),resp('mu','MUNNA','lutat'),
 nome2(6,'mi','CINCCINO','MINCCINO','A ÚLTIMA!','luta1'),resp('mi','MINCCINO','solta'),
 async(a,t)=>{const b=a-1.9;if(b<0){await vivo('hunt',a*22,1.15);rec(await um(a),[16,176,600,494],X,700,1000,pop(a+.1)*(1+.03*a),PAL.hi);sombra();tit('TUDO EM UNOVA',pop(a+.1),PAL.hi,116,235)}else{cheio(await quadro('hunt',b*26+50),1.05+b*.05,.5,.45);sombra();big('NÍVEL',620,140,'#fff',pop(b+.1));big('5.000',830,260,PAL.hi,pop(b-.05))}},
 deck1,deck2('shi','pre'),
 async(a,t)=>planos(a,t),async(a,t)=>live(a,t,'luta2'),
 async(a,t)=>{await vivo('solta',a*18,1.12);const K=['jo','li','mu','mi'];for(let i=0;i<4;i++)rec(await um(a),[18,UY[K[i]]-21,42,42],i%2?740:280,i>1?930:560,345,pop(a+.12-i*.08),PAL.hi);sombra();comentarios(a,t);big('Acertou as 4?',1210,120,PAL.hi,pop(a-1.2));rodape()}],
b:[
 async(a,t)=>{cheio(await quadro('huntz',a*4+9),1.05+a*.03,.5,.4);sombra();const k=Math.max(.95,pop(a+.3));big('TIPO ERRADO',215,120,'#fff',k);big('¼ DO DANO',370,160,'#ff6b5a',k);rec(await hm(a),RS.cab,X,1110,900,k,PAL.hi);if(a>1.5){const b=a-1.5;await vivo('huntz',10,1.1);sombra();big('QUAL TIPO?',290,140,PAL.hi,pop(b+.1));rec(await hm(a),RS.pl,X,700,900,pop(b+.05),'#ff6b5a');at(X-450+900*.33,700,pop(b+.05),()=>{rr(-270,-95,540,190,40,'#16101a',PAL.hi,8);T('?',0,62,180,PAL.hi,900,'center')})}},
 async(a,t)=>{await vivo('hit',a*13+2,1.1);sombra();tit('QUAL É?',pop(a+.1),PAL.hi,150,255);const m=await hm(a);[['ac','A'],['pl','B'],['ins','C']].forEach(([k,l],i)=>{const q=RS[k],y=480+i*245,z=pop(a-.25-i*.35),w=430;rec(m,[q[0],q[1],q[2]*.62,q[3]],X+70,y,w,z,'#fff');at(X-290,y,z,()=>{o.beginPath();o.arc(0,0,76,0,7);o.fillStyle=['#2f7bff','#ff5a2f','#9a4dff'][i];o.fill();o.strokeStyle='#fff';o.lineWidth=8;o.stroke();T(l,0,32,92,'#fff',900,'center')})});chute(t,1)},
 async(a,t)=>{cheio(await quadro('huntz',a*10),1.08+a*.05,.5,.4);sombra();tit('PLANTA!',pop(a+.14),VD,170,260);rec(await hm(a),RS.pl,X,690,980,pop(a+.05)*(1+.02*Math.sin(t*9)),'#ff3b2f');big('×0,25',1080,210,'#ff6b5a',pop(a-.6))},
 async(a,t)=>{await vivo('lutat',a*22,1.12);sombra();tit('E PEDRA?',pop(a+.1),'#fff',150,250);rec(await hm(a),RS.pe,X,650,800,pop(a+.05),VD);big('×4',1100,260,VD,pop(a-.6))},
 async(a,t)=>{await vivo('luta1',a*24+50,1.12);sombra();const m=await hm(a),g=ss(.1,.8,a);at(X,0,1,()=>{rr(-330,1100-760*g,260,760*g+2,24,VD);rr(70,1100-47.5,260,47.5,12,'#ff6b5a')});big2('PEDRA',X-200,1180,70,VD,1);big2('PLANTA',X+200,1180,70,'#ff8a7a',1);rec(m,RS.pl,X+200,960,330,pop(a),'#ff6b5a');big('16×',260,230,PAL.hi,pop(a-.3))},
 async(a,t)=>{cheio(await quadro('hit',a*13+2),1.05+a*.05,.5,.45);sombra();tit('MEGA TYRANITAR',pop(a+.1),'#fff',106,250);if(a>1.5)big('373 MIL!',1130,190,PAL.hi,pop(a-1.5))},
 async(a,t)=>{await vivo('hunt',a*20,1.12);sombra();tit('TÁ NO MAPA',pop(a+.1),PAL.hi,140,260);const m=await hm(a);rec(m,RS.fr,X,560,980,pop(a+.05),VD);rec(m,RS.lista,X,920,1000,pop(a-.5),'#ff6b5a')},
 deck1,deck2('gui','shi'),
 async(a,t)=>planos(a,t),async(a,t)=>live(a,t,'luta1'),
 async(a,t)=>{await vivo('tyc',a*18,1.12);const m=await hm(a);rec(m,RS.fr,X,540,900,pop(a+.1),VD);rec(m,RS.lista,X,860,900,pop(a),'#ff6b5a');sombra();comentarios(a,t);big('Qual é o seu tipo?',1170,100,PAL.hi,pop(a-.9));rodape()}],
c:[
 async(a,t)=>{cheio(await quadro(a<2?'char':'voo',a<2?a*24:(a-2)*24),1.03+a*.03,.45,0);sombra();const k=Math.max(.95,pop(a+.3)),n=Math.round(1644*Math.max(a<.07?1:0,ss(.07,1.6,a)));big('+'+n.toLocaleString('pt-BR'),270,230,PAL.hi,k);big('NÍVEIS EM 5 DIAS',420,106,'#fff',k)},
 async(a,t)=>{cheio(await quadro(a<1.6?'filal':'luta1',a<1.6?a*28+20:(a-1.6)*28+60),1.05+a*.05,.5,.45);sombra();big('1 NÍVEL',250,170,'#fff',pop(a+.1));big('A CADA...',400,130,PAL.hi,pop(a-.2));at(X,800,pop(a-.3),()=>{o.beginPath();o.arc(0,0,230,0,7);o.fillStyle='rgba(8,4,10,.8)';o.fill();o.strokeStyle='#fff';o.lineWidth=14;o.stroke();const g=-Math.PI/2+a*5;o.strokeStyle='#ff6b5a';o.lineWidth=12;o.beginPath();o.moveTo(0,0);o.lineTo(Math.cos(g)*195,Math.sin(g)*195);o.stroke();T('?',0,95,270,PAL.hi,900,'center')});chute(t,1)},
 async(a,t)=>{cheio(await quadro('lutat',a*24),1.05+a*.04,.5,.45);sombra();big('4 MIN',620,290,PAL.hi,1+.25*Math.max(0,1-a*5));big('E POUCO',800,150,'#fff',pop(a-.3));chip('328 níveis por dia, em média',1010,pop(a-1),'#fff','#16101a',56)},
 async(a,t)=>{const c=L[3].d*.44,b=a-c;if(b<0){await vivo('luta1',a*24,1.12+a*.02);rec(await quadro('painel',a*20),PAINEL,X,760,900,pop(a+.1)*(1+.02*a),PAL.hi);sombra();tit('24/12',pop(a+.1),'#fff',150,250);big('3.318',1250,140,CZ,pop(a-.9))}else{await vivo('luta2',b*20,1.12);rec(liveI,[262-b*3,98,190,110],X,720,960,pop(b+.1)*(1+.02*b),'#a970ff');sombra();tit('29/12',pop(b+.1),'#fff',150,250);big('4.962',1160,210,PAL.hi,pop(b-.6))}},
 async(a,t)=>{await vivo('anda',a*20,1.15);sombra();tit('TUDO LIGADO',pop(a+.1),'#fff',130,250);const m=await quadro('monzy',a*20);rec(m,[1014,302,234,27],X,480,980,pop(a-.6),PAL.hi);rec(m,LB[0],X,700,980,pop(a-1.6),PAL.hi);rec(m,LB[1],X,930,980,pop(a-2.2),PAL.hi);if(a>.6)T('a tela de 24/12: o evento muda',X,1130,44,'#fff',700,'center')},
 async(a,t)=>{const b=a-L[5].d*.4;if(b<0){await vivo('char',a*22,1.1);rec(await quadro('ficha',a*8),[10,44,350,188],X,700,980,pop(a+.1)*(1+.02*a),PAL.hi);sombra();tit('CONTA FORTE',pop(a+.1),'#fff',134,250)}else{await vivo('tyc',b*22,1.12);rec(await quadro('mapa1',b*6),[16,148,600,500],X,720,1000,pop(b+.1),'#ff8a7a');sombra();tit('NO COMEÇO MUDA',pop(b+.1),'#ff8a7a',102,235)}chip('só roda com a aba aberta',1210,pop(a-.3),'#fff','#16101a',46)},
 deck1,deck2('gui','pre'),
 async(a,t)=>planos(a,t),async(a,t)=>live(a,t,'anda'),
 async(a,t)=>{cheio(await quadro('char',a*16),1.05,.45,0);sombra();comentarios(a,t);big('Quantos níveis',1010,112,'#fff',pop(a-.9));big('por dia?',1160,150,PAL.hi,pop(a-1));rodape()}]};
const degrau=(n,a)=>{const v=['1 em 500','24 mil','150 mil'];for(let i=0;i<3;i++){const x=X-310+i*310,h=[24,48,90][i],y=1200;rr(x-140,y-h,280,h,12,i<=n?['#ff8a2b',PAL.hi,'#ff5a48'][i]:'rgba(255,255,255,.22)');if(i<=n)T(v[i],x,y+46,40,'#fff',800,'center')}};
const shakeA=async(k,f)=>{o.save();o.translate(Math.sin(k*90)*k*22,Math.cos(k*70)*k*18);await f();o.restore()};
async function monzyDeck(a,t,c,r,s){await monzyTela(a,t,c,r,s);if(a<c)chip('o melhor deck do PokeIdle',1200,pop(a-.4),C.ye,'#180b02',56)}
const S=SC[V];
window.draw=async f=>{const t=f/D.fps;let c=0;while(c<NC-1&&t>=cs[c+1])c++;const a=t-cs[c];o.fillStyle='#0b0709';o.fillRect(0,0,W,H);t0=t;await S[c](a,t);legenda(t);if(c&&a<.1){o.fillStyle=`rgba(255,255,255,${.5*(1-a/.1)})`;o.fillRect(0,0,W,H)}};
window.ready=true;
