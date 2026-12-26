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
function legenda(t){const i=L.findIndex((l,j)=>t>=l.t-.06&&t<(L[j+1]?L[j+1].t-.06:l.t+l.d+1.6));if(i<0)return;const l=L[i],w=l.x.split(' '),g=[];let c=[];w.forEach((q,j)=>{c.push(q);const n=c.join(' ').length,r=w.slice(j+1).join(' ').length;if(j==w.length-1||(/[.?!:]$/.test(q)&&n>7)||(/,$/.test(q)&&n>13&&r>5)||(n>30&&r>7)){g.push(c.join(' '));c=[]}});const tot=g.reduce((a,x)=>a+x.length+3,0);let a=l.t;for(const s of g){const d=(s.length+3)/tot*l.d,z=a+d;if(t<z||s==g.at(-1)){const ws=s.split(' ');let A_=[s];if(s.length>20){let b=1,bd=1e9;for(let q=1;q<ws.length;q++){const e=Math.abs(ws.slice(0,q).join(' ').length-ws.slice(q).join(' ').length);if(e<bd){bd=e;b=q}}A_=[ws.slice(0,b).join(' '),ws.slice(b).join(' ')]}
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
const fundo=async(seg,q,z=1.15)=>{o.save();o.filter='blur(9px) brightness(.42)';cheio(await quadro(seg,q),z);o.restore()};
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
const vivo=async(seg,q,z)=>{o.save();o.filter='blur(3px) brightness(.62)';cheio(await quadro(seg,q),z,.5,.5);o.restore()};
const cartaz=async(a,m,r,seg,y=760,w=800,cor=PAL.hi)=>{await vivo(seg,a*26,1.1+a*.04);sombra();rec(m,r,X,y,Math.min(w,960),Math.max(.9,pop(a+.2))*(1+.025*a),cor)};
/* linhas de atributo da ficha */
const FI=[194,397,396,100],lin=n=>[196,399+n*15.3,392,17];
const linha=async(a,n,y=700)=>{await vivo(n==5?'voo':'char',a*22,1.15);sombra();const m=await quadro('ficha',a*8);rec(m,[380,397,208,100],X,600,960,Math.max(.9,pop(a+.2)),'#7d6a86');const k=960/208;at(X,600+(n*15.3+10.5-50)*k,1+.03*Math.sin(t0*9),()=>rr(-474,-38,948,76,18,null,'#ff3b2f',9))};let t0=0;
const SC={
a:[
 async(a,t)=>{const b=a-1.7,c=a-3.4;if(b<0){cheio(await quadro('voo',a*24),1.02+a*.05,.5,.3);sombra();big('NÍVEL 1',250,120,'#fff',Math.max(.95,pop(a+.3)));big('ATÉ 75 MIL?!',390,140,PAL.hi,Math.max(.95,pop(a+.3)))}else if(c<0){await jan('mapa1',b*15,[0,40,640,420],690,1+.04*b);sombra();tit('10 REGIÕES',pop(b+.1),PAL.hi,140,270)}else{cheio(await quadro('char',c*26),1.05+c*.06,.45,0);sombra();tit('ATÉ ONDE VOCÊ VAI?',pop(c+.1),'#fff',92,270)}},
 async(a,t)=>{const b=a-1.8,c=a-3.0;if(b<0)await regiao(a,0,'mapa1');else if(c<0){{await vivo('anda',b*26+30,1.1);rec(await quadro('mapa1',8),[6,302,320,48],X,690,960,pop(b+.14)*(1+.03*b))};sombra();tit('MAGIKARP',pop(b+.1),'#fff',130,300);chip('nível 1',1040,pop(b),PAL.hi,'#16101a',64)}else{{await vivo('voo',c*20,1.1);rec(await quadro('mapa1',8),[6,549,320,48],X,690,960,pop(c+.14)*(1+.03*c))};sombra();tit('RATTATA',pop(c+.1),'#fff',130,300);chip('nível 1',1040,pop(c),PAL.hi,'#16101a',64)}},
 async(a,t)=>a<1.55?regiao(a,1):regiao(a-1.55,2),
 async(a,t)=>a<1.45?regiao(a,3):regiao(a-1.45,4),
 async(a,t)=>{const b=a-1.5,c=a-2.5;if(b<0)await regiao(a,5);else if(c<0){cheio(await quadro('luta1',b*28+50),1.03+b*.08,.5,.45);sombra();tit('LARVESTA NV 5.000',pop(b+.1),'#fff',92,270)}else{await fundo('luta1',c*28+90,1.3);const m=await quadro('log',59);rec(m,[284,28,124,18],X,660,940,pop(c+.12)*(1+.02*c),PAL.hi);sombra();big('+15,6 MILHÕES',300,120,VD,pop(c+.1));big('DE XP',430,110,'#fff',pop(c));chip('por 1 Larvesta · com evento e boosts',900,pop(c-.05),'#fff','#16101a',48)}},
 async(a,t)=>{const d=[1.75,2.95];a<d[0]?await regiao(a,6):a<d[1]?await regiao(a-d[0],7):await regiao(a-d[1],8)},
 async(a,t)=>{if(a<2.6){shake(Math.max(0,.35-a),()=>0);await regiao(a,9)}else{cheio(await quadro('tyc',(a-2.6)*20),1.05,.5,.05);sombra();tit('75 MIL!',1,PAL.hi,170,300)}},
 async(a,t)=>{const b=a-1.4;cheio(await quadro(b<0?'luta2':'lutat',(b<0?a:b)*27),1.04+(b<0?a:b)*.07,.5,.45);sombra();tit(b<0?'CAÇA SOZINHO':'ABA ABERTA',pop((b<0?a:b)+.1),PAL.hi,118)},
 async(a,t)=>monzyDeck(a,t,2.5,[10,525,205,290,0,520],'até 4 contas numa janela'),
 async(a,t)=>planos(a,t),
 async(a,t)=>{cheio(await quadro('anda',a*26),1.05+a*.03,.5,.4);sombra();comentarios(a,t);big('Em qual região',1040,92,'#fff',pop(a-1.3));big('você tá?',1160,120,PAL.hi,pop(a-1.4));rodape()}],
b:[
 async(a,t)=>{const b=a-2.1,c=a-4.4;if(b<0){await cartaz(a,mund,[8,85,944,640],'voo',760,960);big('DIA 31 É O',210,100,'#fff',Math.max(.95,pop(a+.3)));big('MUNDIAL!',360,160,PAL.hi,Math.max(.95,pop(a+.3)))}else if(c<0){await cartaz(b,mund,[40,880,880,190],'char',720,980);tit('US$ 350',pop(b+.1),VD,170,300);chip('em prêmios · 35.000 Gemas',1010,pop(b-.2),'#fff','#16101a',52)}else{cheio(await quadro('char',c*26+20),1.05+c*.08,.45,0);sombra();tit('DÁ PRA ENTRAR?',pop(c+.1),PAL.hi,112,280)}},
 async(a,t)=>{const b=a-1.5;if(b<0){cheio(await quadro('anda',a*27),1.04+a*.05,.5,.4);sombra();tit('PERGUNTA 1',pop(a+.1),'#fff',130,290)}else{await cartaz(b,mund,[330,985,300,72],'anda',700,900);tit('NÍVEL 300+?',pop(b+.1),PAL.hi,140,300)}},
 async(a,t)=>{const b=a-1.5;if(b<0){await cartaz(a,mund,[40,640,880,220],'char',700,980);tit('SIM: MUNDIAL',pop(a+.1),VD,128,300)}else{cheio(await quadro('tyc',b*22),1.03+b*.07,.5,.05);sombra();tit('VALE SHINY',pop(b+.1),PAL.hi,140,290)}},
 async(a,t)=>{const b=a-1.9;if(b<0){await cartaz(a,amad,[8,85,944,640],'luta2',760,900,VD);tit('NÃO? AMADOR',pop(a+.1),'#fff',124,290)}else{await cartaz(b,amad,[330,985,300,72],'luta2',700,900,VD);tit('NÍVEL 100+',pop(b+.1),VD,150,300)}},
 async(a,t)=>{await cartaz(a,amad,[40,745,880,125],'tyc',560,980,VD);tit('LÁ NÃO ENTRA',pop(a+.1),'#fff',120,290);[['shiny',.5],['P5',1.4],['lendário',2.1]].forEach(([s,d],i)=>chip('✕ '+s,800+i*135,pop(a-d),'#e8431a','#fff',66))},
 async(a,t)=>{const b=a-1.5;if(b<0){await cartaz(a,amad,[520,890,310,76],'lutat',700,960,VD);tit('TODO DIA 15',pop(a+.1),VD,140,300)}else{await cartaz(b,amad,[120,882,390,86],'lutat',700,960,VD);tit('US$ 85',pop(b+.1),VD,190,310);chip('em prêmios · 8.500 Gemas',1010,pop(b-.2),'#fff','#16101a',52)}},
 async(a,t)=>{const b=a-2.6;cheio(await quadro(b<0?'luta1':'lutat',(b<0?a+1:b)*27),1.04+(b<0?a:b)*.05,.5,.45);sombra();if(b<0){tit('SEM ILUSÃO',pop(a+.1),'#fff',130,290);chip('prêmio não é garantido',1140,pop(a-.4),'#e8431a','#fff',58)}else big('+18',420,230,PAL.hi,pop(b+.1))},
 async(a,t)=>{await cartaz(a,mund,[50,1070,860,100],'voo',690,1000);tit('OLHA O PRAZO!',pop(a+.1),PAL.hi,118,290);chip('tela de 24/12: confere no jogo',960,pop(a-1),'#fff','#16101a',48)},
 async(a,t)=>monzyDeck(a,t,2.5,[20,312,190,82,0,900],'com guia pra começar'),
 async(a,t)=>planos(a,t),
 async(a,t)=>{await fundo('char',a*26,1.2);rec(mund,[8,85,944,640],275,720,460,pop(a+.1),PAL.hi,-.03);rec(amad,[8,85,944,640],765,720,460,pop(a),VD,.03);sombra();comentarios(a,t);big('Qual é o seu?',1130,116,PAL.hi,pop(a-1.4));rodape()}],
c:[
 async(a,t)=>{const b=a-2.2;if(b<0){cheio(await quadro('char',a*26+30),1.02+a*.06,.45,0);sombra();big('ELE TEM UM',250,110,'#fff',Math.max(.95,pop(a+.3)));big('DEFEITO',400,170,'#ff6b5a',Math.max(.95,pop(a+.3)))}else{cheio(await quadro('voo',b*24),1.2+b*.1,.5,.3);sombra();big('ESCONDIDO',400,150,'#ff6b5a',pop(b+.1))}},
 async(a,t)=>{const b=a-2;if(b<0)await jan('ficha',a*7,[8,40,598,555],770,1+.02*a,940);else{await vivo('char',b*24+30,1.12);rec(await quadro('ficha',b*7),FI,X,690,1000,pop(b+.1)*(1+.03*b),PAL.hi)}sombra();tit(b<0?'ABRE A FICHA':'OLHA O IV',pop((b<0?a:b)+.1),PAL.hi,130,235)},
 async(a,t)=>{await vivo('tyc',a*18,1.12);sombra();rec(await quadro('ficha',a*7),[22,542,330,26],X,620,960,pop(a+.1)*(1+.02*a),PAL.hi);tit('SORTEADO',pop(a+.1),'#fff',140,280);big('DE 1 A 32',900,170,PAL.hi,pop(a-1.3));chip('na captura, um por atributo',1070,pop(a-.5),'#fff','#16101a',50)},
 async(a,t)=>{await linha(a,5);tit('VELOCIDADE',pop(a+.1),'#fff',130,280);big('IV 31',1060,230,VD,pop(a-.6));chip('quase perfeito',1185,pop(a-1.2),VD,'#0b1a10',58)},
 async(a,t)=>{await shakeA(Math.max(0,.4-Math.abs(a-1.8)),async()=>{await linha(a,4);tit('DEFESA ESPECIAL',pop(a+.1),'#fff',104,280);big('IV 5',1060,250,'#ff5a48',pop(a-1.65))});chip('de 32!',1185,pop(a-2.0),'#e8431a','#fff',64)},
 async(a,t)=>{await fundo('char',a*20,1.2);sombra();rec(await quadro('ficha',a*7),[246,131,110,40],X,640,900,pop(a+.1)*(1+.03*a),PAL.hi);tit('SOMA DO IV',pop(a+.1),'#fff',130,290);big(String(Math.round(113*ss(.2,1.3,a)))+' / 192',1020,170,PAL.hi,1)},
 async(a,t)=>{const b=a-1.5;if(b<0){cheio(await quadro('tyc',a*24),1.03+a*.07,.5,.05);sombra();tit('MEGA TYRANITAR',pop(a+.1),PAL.hi,108,280)}else{await fundo('tyc',b*20);sombra();rec(tyra,[0,490,536,310],X,680,940,pop(b+.1)*(1+.03*b),PAL.hi);tit('IV 140',pop(b+.1),VD,180,290);chip('visto no Mercado em 24/12',1090,pop(b-.2),'#fff','#16101a',50)}},
 async(a,t)=>{const b=a-1.5;cheio(await quadro(b<0?'huntz':'luta1',b<0?a*10:b*27+16),1.03+(b<0?a:b)*.07,.5,.4);sombra();tit(b<0?'PEGOU UM SHINY?':'OLHA O IV',pop((b<0?a:b)+.1),b<0?'#fff':PAL.hi,b<0?104:150,280)},
 async(a,t)=>monzyDeck(a,t,2.5,[20,232,190,82,0,900],'Precificador + aviso de shiny'),
 async(a,t)=>planos(a,t),
 async(a,t)=>{cheio(await quadro('char',a*24),1.08+a*.03,.45,0);sombra();comentarios(a,t);big('Qual o IV do seu',1040,92,'#fff',pop(a-1.3));big('melhor Pokémon?',1155,100,PAL.hi,pop(a-1.4));rodape()}]};
const shakeA=async(k,f)=>{o.save();o.translate(Math.sin(k*90)*k*22,Math.cos(k*70)*k*18);await f();o.restore()};
async function monzyDeck(a,t,c,r,s){await monzyTela(a,t,c,r,s);if(a<c)chip('o melhor deck do PokeIdle',1200,pop(a-.4),C.ye,'#180b02',56)}
const LOGY=0;const S=SC[V];
window.draw=async f=>{const t=f/D.fps;let c=0;while(c<NC-1&&t>=cs[c+1])c++;const a=t-cs[c];o.fillStyle='#0b0709';o.fillRect(0,0,W,H);t0=t;await S[c](a,t);legenda(t);if(c&&a<.1){o.fillStyle=`rgba(255,255,255,${.5*(1-a/.1)})`;o.fillRect(0,0,W,H)}};
window.ready=true;
