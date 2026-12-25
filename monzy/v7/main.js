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
const SC={
a:[
 async(a,t)=>{const b=a>1.9;meia(await quadro('char',a*28),[40,40,300,250],0,960);meia(await quadro('ficha2',a*14),FZ,960,960);topo();o.fillStyle='#fff';o.fillRect(0,952,W,16);big('CHARIZARD Nv 3.337',215,84,CZ,Math.max(.95,pop(a+.3)));big('GENGAR Nv 3.944',1130,92,CG,Math.max(.95,pop(a+.3)));at(X,960,(1+.05*Math.sin(t*9)),()=>{o.beginPath();o.arc(0,0,96,0,7);o.fillStyle='#e8231a';o.fill();o.strokeStyle='#fff';o.lineWidth=9;o.stroke();T('VS',0,34,96,'#fff',900,'center')})},
 async(a,t)=>{const b=a-1.55;if(b<0)cheio(await quadro('voo',a*28),1.03+a*.05,.5,.3);else{cheio(await quadro('char',b*28+20),1.12+b*.05,.45,0)}sombra();tit(b<0?'DOIS MEGAS SHINY':'PokeIdle.io',pop(b<0?a+.1:b+.1),PAL.hi,b<0?100:140);if(b>0)chip('grátis · no navegador',1150,pop(b-.3),'#fff','#16101a',54)},
 async(a,t)=>duelo(a,t,'VIDA',[127,174,116,37],'204 mil','108 mil',[0,1],[0,0],true,ln(2)*0+2.9),
 async(a,t)=>duelo(a,t,'ATAQUE ESPECIAL',[486,446,104,17],'24 mil','31 mil',[1,1],[0,1],false,3.0),
 async(a,t)=>duelo(a,t,'PODER NA HUNT',[16,174,111,37],'8,7 bi','8,9 bi',[1,1],[1,2],false,3.6),
 async(a,t)=>duelo(a,t,'PODER NO PVP',[246,174,110,37],'6,1 mi','4,3 mi',[1,2],[2,2],true,3.6),
 async(a,t)=>{const b=a-1.5,s=b<0?'ficha':'ficha2';await jan(s,a*10,[8,40,598,555],720,1+.03*a,940);sombra();tit(b<0?'NÍVEL NÃO É TUDO':'OLHA A FICHA',pop(b<0?a+.1:b+.1),PAL.hi,104,225)},
 async(a,t)=>monzyTela(a,t,2.3,[10,525,205,290,0,520],'até 4 contas na mesma janela'),
 async(a,t)=>planos(a,t),
 async(a,t)=>{meia(await quadro('voo',a*22),[30,60,320,300],0,960);meia(await quadro('ficha2',a*8),FZ,960,960);topo();comentarios(a,t);big('2 x 2',1000,170,'#fff',pop(a-1.1));rodape()}],
b:[
 async(a,t)=>{const b=a-1.9;if(b<0){cheio(await quadro('hit',a*22+4),1.0+a*.05,.5,.4);sombra();big('-415.305',300,190,'#ffe45c',Math.max(.95,pop(a+.3)));big('NUM GOLPE SÓ',430,84,'#fff',Math.max(.95,pop(a+.3)))}else{cheio(await quadro('mapa1',b*20),1.02+b*.12,.2,.5);sombra();tit('A DICA TÁ AQUI',pop(b+.05),PAL.hi,112)}},
 async(a,t)=>{const b=a-1.6;if(b<0)await jan('mapa1',a*17,[0,40,470,500],730,1+.02*a);else await jan('mapa2',b*17+10,[0,270,640,290],700,1+.03*b);sombra();tit(b<0?'1. ABRE O MAPA':'2. MOUSE NA HUNT',pop(b<0?a+.1:b+.1),'#fff',104,240)},
 async(a,t)=>{await jan('mapa2',a*8+14,[648,118,272,148],700,1+.03*a);sombra();tit('HUNT ANALYSER',pop(a+.1),PAL.hi,112,270);chip('com os boosts dele ativos',1130,pop(a-1),'#fff','#16101a',48)},
 async(a,t)=>{const m=await quadro('mapa2',a*10);await jan('mapa2',a*8+14,[648,262,272,110],700,1+.03*a);if(a>1.6){const k=970/272*(1+.03*a);at(X+15+(795-784)*k,700+(296-317)*k,1+.05*Math.sin(t*9),()=>rr(-28*k,-10*k,56*k,20*k,20,null,'#ff3b2f',11))}sombra();tit('FRAQUEZA',pop(a+.1),'#fff',120,270);big('PEDRA ×4',1140,130,'#ffe45c',pop(a-1.9))},
 async(a,t)=>{cheio(await quadro('tyc',a*17),1.0+a*.06,.5,.05);sombra();tit('MEGA TYRANITAR',pop(a+.1),PAL.hi,108);chip('tipo pedra',1150,pop(a-1.7),'#ffe45c','#16101a',62)},
 async(a,t)=>{await jan('mapa2',a*8+14,[648,318,272,64],690,1+.03*a);sombra();tit('RESISTE A PLANTA',pop(a+.1),'#fff',100,270);big('SÓ 1/4 DO DANO',1090,104,'#ff6b5a',pop(a-1.4))},
 async(a,t)=>{const b=a-1.2,c=a-2.5;if(b<0)await jan('mapa2',a*12+12,[330,345,310,110],700,1+.05*a);else if(c<0)cheio(await quadro('luta2',b*28+20),1.04+b*.08,.5,.45);else cheio(await quadro('lutat',c*24),1.04+c*.08,.5,.45);sombra();tit(b<0?'3. CAÇAR':'LUTA SOZINHO',pop(b<0?a+.1:b+.1),PAL.hi,118)},
 async(a,t)=>monzyTela(a,t,1.1,[20,312,190,82,0,900],'guia + até 4 contas'),
 async(a,t)=>planos(a,t),
 async(a,t)=>{cheio(await quadro('luta1',a*26+16),1.05+a*.03,.5,.4);sombra();comentarios(a,t);big('Quem você leva?',1130,108,PAL.hi,pop(a-1.4));rodape()}],
c:[
 async(a,t)=>{const b=a-1.9;cheio(await quadro('tyc',a*15),b<0?1.02+a*.05:1.5+b*.05,.5,b<0?.05:.12);sombra();big('QUANTO PEDEM?',270,100,PAL.hi,Math.max(.95,pop(a+.3)));if(b>0)big('CHUTA!',1140,150,'#fff',pop(b))},
 async(a,t)=>{const b=a-1.7;if(b<0){await jan('merc1',a*17,[0,0,846,556],700,1+.03*a,1010);sombra();tit('MERCADO SHINY',pop(a+.1),'#fff',108,270)}else await preco('merc1',b,560,'1.100',await quadro('merc1',b*8),t,'Vespiquen')},
 async(a,t)=>preco('merc1',a,278,'1.781',await quadro('merc1',a*8),t,'Charmander'),
 async(a,t)=>preco('merc1',a,419,'8.700',await quadro('merc1',a*8),t,'Gengar'),
 async(a,t)=>preco('merc2',a,278,'125 MIL',await quadro('merc2',a*20),t,'Mega Venusaur',1.5),
 async(a,t)=>{const b=a-1.9;if(b<0){cheio(await quadro('lutat',a*24),1.05+a*.1,.5,.45);sombra();tit('MEGA TYRANITAR',pop(a+.1),PAL.hi,108)}else{await fundo('tyc',b*15);sombra();rec(tyra,[0,0,536,992],X,745,460,pop(b+.05)*(1+.02*b),PAL.hi,Math.sin(t*3)*.012);big('130 MIL GEMAS',250,120,VD,pop(b+.05))}},
 async(a,t)=>{await fundo('merc2',a*20,1.3);sombra();big('CALMA!',330,150,'#fff',pop(a+.1));at(X,680,pop(a-.3),()=>{sh('rgba(0,0,0,.6)',50,()=>rr(-440,-190,880,380,44,'#e8431a'));T('preço pedido',0,-65,104,'#fff',900,'center');T('não é renda garantida',0,40,66,'#fff',800,'center');T('Mercado de jogador pra jogador',0,125,44,'#ffd9c8',700,'center')});chip('só para maiores de 18',1010,pop(a-2.6),'#fff','#16101a',58)},
 async(a,t)=>{await fundo('tyc',a*15);sombra();rec(tyra,[0,490,536,310],X,700,960,pop(a+.1)*(1+.02*a),PAL.hi);tit('COMPARA ANTES',pop(a+.1),'#fff',112,270);chip('nível · qualidade · IV',1130,pop(a-1),PAL.hi,'#16101a',56)},
 async(a,t)=>monzyTela(a,t,1.0,[20,232,190,82,0,900],'pra vender e pra comprar'),
 async(a,t)=>planos(a,t),
 async(a,t)=>{cheio(await quadro('tyc',a*12),1.12+a*.03,.5,.08);sombra();comentarios(a,t);big('Qual foi o seu chute?',1130,88,PAL.hi,pop(a-1.2));rodape()}]};
async function preco(seg,a,x,v,m,t,nome){await fundo(seg,a*10,1.4);sombra();rec(m,[x+5,0,135,260],X,745,440,pop(a+.12)*(1+.03*a),PAL.hi);big(v,250,150,VD,pop(a-.25));chip(nome+' · Gemas',1235,pop(a+.05),'#fff','#16101a',48)}
const S=SC[V];
window.draw=async f=>{const t=f/D.fps;let c=0;while(c<NC-1&&t>=cs[c+1])c++;const a=t-cs[c];o.fillStyle='#0b0709';o.fillRect(0,0,W,H);await S[c](a,t);legenda(t);if(c&&a<.1){o.fillStyle=`rgba(255,255,255,${.5*(1-a/.1)})`;o.fillRect(0,0,W,H)}};
window.ready=true;
