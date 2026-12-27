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
function legenda(t){if(chutando(t)||V=='a'&&t<2.7)return;const i=L.findIndex((l,j)=>t>=l.t-.06&&t<(L[j+1]?L[j+1].t-.06:l.t+l.d+1.6));if(i<0)return;const l=L[i],w=l.x.split(' '),g=[];let c=[];w.forEach((q,j)=>{c.push(q);const n=c.join(' ').length,r=w.slice(j+1).join(' ').length;if(j==w.length-1||(/[.?!:]$/.test(q)&&n>7)||(/,$/.test(q)&&n>13&&r>5)||(n>30&&r>7)){g.push(c.join(' '));c=[]}});const tot=g.reduce((a,x)=>a+x.length+3,0);let a=l.t;for(const s of g){const d=(s.length+3)/tot*l.d,z=a+d;if(t<z||s==g.at(-1)){const ws=s.split(' ');let A_=[s];if(s.length>20){let b=1,bd=1e9;for(let q=1;q<ws.length;q++){const e=Math.abs(ws.slice(0,q).join(' ').length-ws.slice(q).join(' ').length);if(e<bd){bd=e;b=q}}A_=[ws.slice(0,b).join(' '),ws.slice(b).join(' ')]}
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
const chutando=t=>V=='a'&&[2,4,6].some(n=>t>=L[n].t+L[n].d&&t<L[n+1].t-.06);
const chute=(t,n)=>{const f=L[n].t+L[n].d,g=L[n+1].t-f;if(t<f||g<.5)return;const k=cl(1-(t-f)/(g-.1));rr(X-380,1250,760,34,17,'rgba(0,0,0,.6)');rr(X-380,1250,Math.max(34,760*k),34,17,PAL.hi);big('CHUTA!',1420,130,PAL.hi,1+.05*Math.sin(t*20))};
const DROPS=[655,383,257,137],l1=[657,446,254,20],l2=[657,469,254,20];
const rodada=(n,A,B,tt,nA,nB,bg)=>async(a,t)=>{await versus(a,A,B,t,tt,nA,nB,bg,false);chute(t,n)};
const venc=(A,B,tt,nA,nB,bg)=>async(a,t)=>versus(a,A,B,t,tt,nA,nB,bg,true,VD);
const PVPF=[246,174,114,59];
const SC={
a:[
 async(a,t)=>{const b=a-2.7;if(b<0){const q=a*20+30,m=await quadro('merc2',q),z=8*a;meia(m,[COL[4]+16+z/2,352+z/2,106-z,88-z],0,960);meia(m,[COL[0]+16+z/2,352+z/2,106-z,88-z],960,960);topo();o.fillStyle='#fff';o.fillRect(0,952,W,16);big('NOTA MAIOR?',240,140,PAL.hi,Math.max(.95,pop(a+.3)));big('DRATINI Nv 30',885,96,'#fff',Math.max(.95,pop(a+.3)));big('BLASTOISE Nv 838',1110,92,'#fff',Math.max(.95,pop(a+.3)))}else await versus(b,DR,BL,t,'CHUTA AÍ!','30','838','char',false,PAL.hi)},
 async(a,t)=>{const b=a-1.9;if(b<0){await vivo('char',a*24,1.15);rec(await quadro('ficha',a*7),[366,60,232,170],X,680,960,pop(a+.12)*(1+.02*a),PAL.hi);sombra();tit('NOTA ATÉ 10',pop(a+.1),PAL.hi,130,265)}else{await vivo('tyc',b*20,1.12);sombra();rec(await quadro('merc2',b*8),[COL[4]-1,495,136,33],X,640,960,pop(b+.12)*(1+.03*b),PAL.hi);const k=960/136*(1+.03*b);at(X,640,1+.03*Math.sin(t*9),()=>rr((69-68)*k,(20-16.5)*k,61*k,11.5*k,16,null,'#ff3b2f',11));tit('O N É A NOTA',pop(b+.1),'#fff',124,265);chip('Mercado do jogo, em 24/12',960,pop(b-.3),'#fff','#16101a',50)}},
 rodada(2,GE1,GE2,'RODADA 1','104','1.321','luta2'),venc(GE1,GE2,'NÍVEL 104!','6,655','5,764','luta2'),
 rodada(4,EE,ST,'RODADA 2','44','2.465','lutat'),venc(EE,ST,'DEU EEVEE!','6,024','5,789','lutat'),
 rodada(6,DR,BL,'FINAL','30','838','anda'),venc(DR,BL,'DRATINI!','6,735','5,036','anda'),
 async(a,t)=>{await vivo('voo',a*20,1.15);sombra();const q=a*8+4,li=[[GE1,GE2,'1,379','1,037'],[EE,ST,'1,243','1,042'],[DR,BL,'1,574','0,858']];tit('Q = QUALIDADE',pop(a+.1),PAL.hi,112,235);for(let i=0;i<3;i++){const [A,B,u,v]=li[i],y=430+i*265,k=pop(a-.25-i*.3);rec(await quadro(A[0],q),[A[1]+22,A[2]+(A[2]?30:32),92,80],150,y,240,k,VD);big2(u,400,y+26,78,VD,k);T('x',540,y+18,k>.5?50:.01,'#fff',800,'center');big2(v,665,y+22,64,'#b3acb6',k);rec(await quadro(B[0],q),[B[1]+22,B[2]+(B[2]?30:32),92,80],880,y,230,k,'#6d6470')}},
 async(a,t)=>{const b=a-1.8;if(b<0){cheio(await quadro('hit',a*20+6),1.02+a*.07,.5,.45);sombra();tit('NOTA NÃO É FORÇA',pop(a+.1),'#fff',98,280)}else{cheio(await quadro('luta1',b*27+40),1.04+b*.07,.5,.45);sombra();tit('NÍVEL TAMBÉM CONTA',pop(b+.1),PAL.hi,88,280)}},
 async(a,t)=>monzyDeck(a,t,2.4,[20,232,190,42,0,940],'Precificador'),
 async(a,t)=>planos(a,t),
 async(a,t)=>{await vivo('char',a*22,1.12);await cartao(DR,a*8,262,740,400,pop(a+.1),'ganha',-.03);await cartao(EE,a*8,762,740,400,pop(a),'ganha',.03);sombra();comentarios(a,t);big('Quantas você acertou?',1165,84,PAL.hi,pop(a-1.4));rodape()}],
b:[
 async(a,t)=>{const b=a-1.9,c=a-3.4;if(b<0){cheio(await quadro('char',a*24),1.02+a*.05,.45,0);sombra();rec(await quadro('mapa2',a*8+14),l2,X,1130,980,Math.max(.95,pop(a+.3))*(1+.015*a),PAL.hi);big('MAIS RARO',250,150,'#fff',Math.max(.95,pop(a+.3)));big('QUE SHINY?!',410,142,PAL.hi,Math.max(.95,pop(a+.3)))}else if(c<0){cheio(await quadro('voo',b*24),1.05+b*.08,.5,.3);sombra();tit('MAIS QUE ELE!',pop(b+.1),PAL.hi,120)}else{cheio(await quadro('luta1',c*27+40),1.04+c*.07,.5,.45);sombra();tit('CAI NUMA HUNT',pop(c+.1),'#fff',116)}},
 async(a,t)=>{const b=a-1.0,c=a-2.6;if(b<0)await jan('mapa1',a*15,[0,40,470,500],730,1+.02*a);else if(c<0)await jan('mapa2',b*14+10,[0,330,640,130],690,1+.03*b);else{await fundo('luta1',c*20,1.2);rec(await quadro('mapa2',c*8+14),DROPS,X+10,690,940,pop(c+.12)*(1+.03*c))}sombra();tit(b<0?'1. MAPA':c<0?'2. MOUSE EM CIMA':'3. OLHA OS DROPS',pop((b<0?a:c<0?b:c)+.1),'#fff',b<0?140:104,265)},
 async(a,t)=>{await vivo('luta2',a*24,1.1);rec(await quadro('mapa2',a*8+14),l1,X,640,1000,pop(a+.12)*(1+.02*a),'#ff8a2b');sombra();tit('FIRE STONE',pop(a+.1),'#ff8a2b',140,290);big('1 EM 500',930,170,'#fff',pop(a-1.7));degrau(0,a)},
 async(a,t)=>{cheio(await quadro('char',a*24),1.03+a*.06,.45,0);sombra();tit('SHINY',pop(a+.1),PAL.hi,170,300);big('1 EM 24 MIL',1000,150,'#fff',pop(a-.9));degrau(1,a)},
 async(a,t)=>{const b=a-1.2;if(b<0){cheio(await quadro('lutat',a*27),1.05+a*.12,.5,.45);sombra();tit('SEGURA...',pop(a+.1),'#fff',150)}else await shakeA(Math.max(0,.35-Math.abs(b-1.9)),async()=>{await vivo('lutat',b*24,1.12);rec(await quadro('mapa2',b*8+14),l2,X,620,1000,pop(b+.12)*(1+.02*b),'#ff5a48');sombra();tit('OVO SHINY',pop(b+.1),PAL.hi,150,290);big('1 EM 150 MIL',930,146,'#ff6b5a',pop(b-1.6));degrau(2,b)})},
 async(a,t)=>{cheio(await quadro('voo',a*22),1.1+a*.07,.5,.3);sombra();big('6x',420,330,'#ff6b5a',pop(a+.1)*(1+.04*Math.sin(t*9)));big('MAIS RARO',1080,140,'#fff',pop(a-.5))},
 async(a,t)=>{const b=a-1.7;if(b<0){await fundo('hunt',a*24,1.15);rec(await quadro('mapa2',a*8+14),[655,496,257,26],X+10,660,920,pop(a+.12)*(1+.03*a),'#fff');sombra();tit('É MÉDIA',pop(a+.1),'#fff',150,290);chip('estimativa com os boosts dele',960,pop(a-.5),'#fff','#16101a',48)}else{cheio(await quadro('hunt',b*27+30),1.04+b*.07,.5,.4);sombra();tit('NÃO É GARANTIA',pop(b+.1),'#ff8a7a',112)}},
 async(a,t)=>{const b=a-1.3;cheio(await quadro(b<0?'hit':'luta2',(b<0?a:b)*24+4),1.03+(b<0?a:b)*.07,.5,.45);sombra();tit(b<0?'A PARTE BOA':'CAÇA SOZINHO',pop((b<0?a:b)+.1),b<0?'#fff':PAL.hi,120)},
 async(a,t)=>monzyDeck(a,t,2.4,[20,272,190,42,0,940],'aviso de shiny no Mercado'),
 async(a,t)=>planos(a,t),
 async(a,t)=>{await fundo('hunt',a*24,1.15);rec(await quadro('mapa2',a*8+14),DROPS,X+10,700,950,pop(a+.1)*(1+.01*a));sombra();comentarios(a,t);big('Já caiu pra você?',1140,104,PAL.hi,pop(a-1.4));rodape()}],
c:[
 async(a,t)=>{const b=a-3.0;if(b<0){meia(await quadro('ficha2',a*8),FZ,0,960);meia(await quadro('char',a*26),[40,40,300,250],960,960);topo();o.fillStyle='#fff';o.fillRect(0,952,W,16);big('+607 NÍVEIS',235,140,PAL.hi,Math.max(.95,pop(a+.3)));big('Nv 3.944',880,104,CG,Math.max(.95,pop(a+.3)));big('Nv 3.337',1100,104,CZ,Math.max(.95,pop(a+.3)))}else{cheio(await quadro('filaz',b*22),1.03+b*.06,.5,.2);sombra();tit('NO PVP, SOME!',pop(b+.1),PAL.hi,124)}},
 async(a,t)=>{const b=a-1.3;if(b<0)await jan('ficha2',a*7,[8,40,598,290],690,1+.03*a,1000);else{await fundo('filaz',b*20,1.2);rec(await quadro('ficha2',b*7),PVPF,X,640,860,pop(b+.12)*(1+.02*b),CG)}sombra();tit(b<0?'ABRE A FICHA':'GENGAR NO PVP',pop((b<0?a:b)+.1),b<0?'#fff':CG,112,250);if(b>=0){big('Nv 3.944',1010,84,'#b3acb6',pop(b-.4));big('→ Nv 653',1150,140,CG,pop(b-2.2))}},
 async(a,t)=>{const b=a-1.6;if(b<0){cheio(await quadro('char',a*26+20),1.03+a*.07,.45,0);sombra();tit('CHARIZARD 3.337',pop(a+.1),CZ,104)}else{await fundo('char',b*20,1.2);rec(await quadro('ficha',b*7),PVPF,X,640,860,pop(b+.12)*(1+.02*b),CZ);sombra();tit('NO PVP',pop(b+.1),'#fff',140,270);big('→ Nv 606',1130,150,CZ,pop(b-.5))}},
 async(a,t)=>{await vivo('solta',a*22,1.1);sombra();const k=ss(1.9,2.5,a),v=Math.round(mix(607,47,k));tit('VANTAGEM',pop(a+.1),'#fff',130,280);big(String(v),720,360*(1-.12*k),k>=1?VD:PAL.hi,pop(a+.1)*(1+.12*Math.max(0,1-Math.abs(a-2.5)*4)));big('NÍVEIS',880,110,'#fff',pop(a));const l=mix(900,900*47/607,k);rr(X-450,990,900,54,27,'rgba(0,0,0,.6)');rr(X-450,990,Math.max(54,l),54,27,k>=1?VD:PAL.hi)},
 async(a,t)=>{await fundo('voo',a*20,1.2);const q=a*7;rec(await quadro('ficha2',q),PVPF,X,500,700,pop(a+.1),CG);rec(await quadro('ficha',q),PVPF,X,910,700,pop(a-.15),CZ);sombra();tit('A DISTÂNCIA ENCOLHE',pop(a+.1),PAL.hi,86,235)},
 async(a,t)=>{const b=a-1.4;if(b<0){await vivo('filaz',a*24,1.08);rec(await quadro('filaz',a*24),[106,28,160,28],X,640,980,pop(a+.12)*(1+.03*a),PAL.hi)}else cheio(await quadro('filal',b*27+30),1.0+b*.05,.5,0);sombra();tit(b<0?'FILA AUTOMÁTICA':'ENQUANTO CAÇA',pop((b<0?a:b)+.1),b<0?'#fff':PAL.hi,b<0?108:112,b<0?300:420)},
 async(a,t)=>{const b=a-1.4,c=a-3.0;if(b<0){cheio(await quadro('tyc',a*24),1.03+a*.06,.5,.05);sombra();tit('TODO MÊS',pop(a+.1),PAL.hi,150)}else if(c<0){cheio(await quadro('solta',b*24),1.04+b*.07,.5,.4);sombra();big('BRONZE',270,130,'#e0a06a',pop(b+.1));big('ATÉ CHALLENGER',410,104,PAL.hi,pop(b-.3))}else{cheio(await quadro('luta2',c*26),1.04+c*.07,.5,.45);sombra();tit('NÍVEL 80+',pop(c+.1),VD,160)}},
 async(a,t)=>monzyDeck(a,t,2.5,[10,525,205,290,0,520],'até 4 contas numa janela'),
 async(a,t)=>planos(a,t),
 async(a,t)=>{cheio(await quadro('filaz',a*20),1.04+a*.03,.5,.2);sombra();comentarios(a,t);big('PvP ou só caça?',1130,112,PAL.hi,pop(a-1.4));rodape()}]};
const degrau=(n,a)=>{const v=['1 em 500','24 mil','150 mil'];for(let i=0;i<3;i++){const x=X-310+i*310,h=[24,48,90][i],y=1200;rr(x-140,y-h,280,h,12,i<=n?['#ff8a2b',PAL.hi,'#ff5a48'][i]:'rgba(255,255,255,.22)');if(i<=n)T(v[i],x,y+46,40,'#fff',800,'center')}};
const shakeA=async(k,f)=>{o.save();o.translate(Math.sin(k*90)*k*22,Math.cos(k*70)*k*18);await f();o.restore()};
async function monzyDeck(a,t,c,r,s){await monzyTela(a,t,c,r,s);if(a<c)chip('o melhor deck do PokeIdle',1200,pop(a-.4),C.ye,'#180b02',56)}
const LOGY=0;const S=SC[V];
window.draw=async f=>{const t=f/D.fps;let c=0;while(c<NC-1&&t>=cs[c+1])c++;const a=t-cs[c];o.fillStyle='#0b0709';o.fillRect(0,0,W,H);t0=t;await S[c](a,t);legenda(t);if(c&&a<.1){o.fillStyle=`rgba(255,255,255,${.5*(1-a/.1)})`;o.fillRect(0,0,W,H)}};
window.ready=true;
