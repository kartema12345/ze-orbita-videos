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
/* icones dos tipos */
function ic(n,x,y,k,t){at(x,y,k,()=>{const w=Math.sin(t*5)*6;if(n=='fogo'){for(const[s,c]of[[1,'#ff4326'],[.72,'#ff8a1f'],[.44,'#ffe45c']]){o.fillStyle=c;o.beginPath();o.moveTo(0,100);o.bezierCurveTo(-95*s,100,-90*s,15,-42*s,100-150*s);o.bezierCurveTo(-34*s,100-105*s,-12*s,100-110*s,(8+w)*s,100-215*s);o.bezierCurveTo(28*s,100-135*s,92*s,100-95*s,82*s,55);o.bezierCurveTo(76*s,90,40*s,100,0,100);o.fill()}}
 else if(n=='agua'){o.fillStyle='#2f8dff';o.beginPath();o.moveTo(0,-115+w);o.bezierCurveTo(30,-50,82,-10,82,38);o.arc(0,30,82,.1,Math.PI-.1);o.bezierCurveTo(-82,-10,-30,-50,0,-115+w);o.fill();o.strokeStyle='#d5ebff';o.lineWidth=13;o.lineCap='round';o.beginPath();o.arc(0,32,52,1.9,2.9);o.stroke()}
 else{for(const s of[-1,1]){o.save();o.rotate(s*(.55+w*.004));o.fillStyle=s<0?'#36b44e':'#5fd867';o.beginPath();o.moveTo(0,100);o.bezierCurveTo(-85,30,-60,-70,0,-115);o.bezierCurveTo(60,-70,85,30,0,100);o.fill();o.strokeStyle='#1c7a33';o.lineWidth=8;o.beginPath();o.moveTo(0,95);o.lineTo(0,-70);o.stroke();o.restore()}}})}
function linkJogo(a,t,bg,ink){big('Joga grátis',330,132,PAL.hi,pop(a));at(X,640,pop(a-.12)*(1+.014*Math.sin(t*6)),()=>{sh('rgba(0,0,0,.5)',50,()=>rr(-445,-190,890,380,44,'#fffaf0'));T('abra no navegador',0,-105,44,'#7a6f66',700,'center');T('pokeidle.io/',0,5,104,'#16101a',900,'center');T('?ref=EBGLAL5',0,120,96,'#e0440c',900,'center')});T('link de indicação do canal',X,900,38,'#fff',700,'center');chip('PC ou celular · sem baixar nada',1040,pop(a-.6),'#fff','#16101a',46)}
function monzyBg(){fill('#0d0b0c');const g=o.createRadialGradient(X,600,40,X,600,1100);g.addColorStop(0,'rgba(255,100,25,.34)');g.addColorStop(1,'rgba(255,90,25,0)');fill(g)}
function monzy(a,t,f){monzyBg();fox(X,420,1.25*pop(a),t,tk(t));big('Monzy',730,140,'#fff',pop(a-.1));f(a)}
function planos(a,t){monzyBg();fox(X,370,1.05*pop(a),t,tk(t));at(X,840,pop(a-.2),()=>{sh('rgba(255,122,31,.8)',60+20*Math.sin(t*4),()=>rr(-430,-210,860,420,44,'#2a170b',C.or,8));rr(-275,-255,550,90,45,C.or);T('PROMOÇÃO',0,-191,58,'#180b02',900,'center');T('Monzy mensal',0,-85,52,'#e9d9cb',700,'center');T('R$ 4,90',0,70,150,C.ye,900,'center');T('nestes primeiros meses',0,150,46,'#fff',700,'center')})}
function fim(a,t){monzyBg();fox(X,440,1.45*pop(a+.1),t,tk(t));T('no Windows, digite',X,730,48,'#fff',700,'center');at(X,850,pop(a)*(1+.012*Math.sin(t*6)),()=>{sh('rgba(255,122,31,.8)',50,()=>rr(-455,-85,910,170,34,C.or));T('monzy-app.pages.dev',0,25,72,'#180b02',900,'center')});T('Mensal em promoção: R$ 4,90',X,1010,50,C.ye,800,'center');T('o jogo: pokeidle.io/?ref=EBGLAL5',X,1100,46,'#fff',700,'center');T('Projeto independente, não oficial',X,1180,32,'#a9a2a4',600,'center')}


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

const still={};for(const n of['zard','tyra','mund','amad','rank'])still[n]=await img('f/'+n+'.jpg');mem.clear();
const fundo=async(seg,q,z=1.15)=>{o.save();o.filter='blur(9px) brightness(.45)';cheio(await quadro(seg,q),z);o.restore()};
const card=(m,x,y,w,k,cor=PAL.hi,rot=0)=>at(x,y,k,()=>{const h=m.height*w/m.width;sh('rgba(0,0,0,.75)',60,()=>rr(-w/2,-h/2,w,h,28,'#1a1016'));o.save();o.beginPath();o.roundRect(-w/2,-h/2,w,h,28);o.clip();o.drawImage(m,-w/2,-h/2,w,h);o.restore();rr(-w/2,-h/2,w,h,28,null,cor,8)},rot);
const VD='#5fe39a';
const S=[
 async(a,t)=>{await fundo('char',a*30);card(still.zard,X,735,470*(1+.02*a),Math.max(.92,pop(a+.3)),PAL.hi,Math.sin(t*3)*.012);sombra();big('US$ 1.000?!',245,150,VD,Math.max(.94,pop(a+.3)));chip('100 mil Gemas · preço pedido',1215,pop(a-1.1),'#fff','#16101a',50)},
 async(a,t)=>{const b=t-ln(2);if(b<0){cheio(await quadro('voo',a*26+6),1.03+a*.04,.5,.35);sombra();tit('shiny = Gemas',pop(a),PAL.hi,118)}else{janela(await quadro('merc',b*30+50),440,1+.02*b);sombra();tit('saque a partir de',pop(b),'#fff',92,240);big('1.000 Gemas',375,122,VD,pop(b-.3));chip('cerca de US$ 9',1215,pop(b-1),'#fff','#16101a',48)}},
 async(a,t)=>{const b=t-ln(4);await fundo('luta2',a*20);if(b<0){card(still.mund,X,730,700*(1+.015*a),pop(a),'#b06cff');sombra();tit('US$ 350',pop(a-.6),VD,150,265)}else{card(still.amad,X,730,700*(1+.015*b),pop(b),'#46d18a');sombra();tit('US$ 85',pop(b-.3),VD,150,265)}chip(b<0?'todo último dia do mês':'todo dia 15',1235,pop((b<0?a:b)-.8),'#fff','#16101a',52)},
 async(a,t)=>{await fundo('luta1',a*26);card(still.rank,X,680,960,pop(a),PAL.hi);sombra();tit('PRÊMIO DO MÊS',pop(a-.2),PAL.hi,112);chip('ranking do jogo',960,pop(a-.9),'#fff','#16101a',54)},
 async(a,t)=>{const g=a<1.2?['luta1',0]:['luta3',1.2];cheio(await quadro(g[0],(a-g[1])*28+(g[1]?14:0)),1.04+(a-g[1])*.07,.5,.45);sombra();tit('CAÇA SOZINHO',pop(a),PAL.hi,116)},
 async(a,t)=>{await fundo('hunt',a*26);sombra();big('SEM ILUSÃO',330,128,'#fff',pop(a));at(X,690,pop(a-.5),()=>{sh('rgba(0,0,0,.6)',50,()=>rr(-430,-200,860,400,44,'#e8431a'));T('chance de shiny',0,-90,56,'#fff',700,'center');T('1 em 24.000',0,65,138,'#fff',900,'center');T('por encontro',0,145,48,'#ffd9c8',700,'center')});chip('não é renda garantida · +18',1030,pop(a-2.2),'#fff','#16101a',52)},
 async(a,t)=>{monzyBg();fox(X,400,1.1*pop(a),t,tk(t));big('Monzy',690,130,'#ff8a2b',pop(a-.1));at(X,930,pop(a-1.7),()=>{const w=800,shh=76,z=w/196,hh=shh*z;sh('rgba(255,122,31,.45)',40,()=>rr(-w/2,-hh/2,w,hh,30,'#120b10'));o.save();o.beginPath();o.roundRect(-w/2,-hh/2,w,hh,30);o.clip();o.drawImage(barra,14,130,196,shh,-w/2,-hh/2,w,hh);o.restore();rr(-w/2,-hh/2,w,hh,30,null,C.or,6);const n=a>2.9?1:0;rr(-w/2+10,-hh/2+n*hh/2+6,w-20,hh/2-12,24,null,C.ye,9)})},
 async(a,t)=>planos(a,t),
 async(a,t)=>{cheio(await quadro('char',a*24),1.05+a*.03,.45,0);sombra();big('Você venderia?',1130,118,PAL.hi,pop(a-1.7));at(X,250,pop(a)*(1+.02*Math.sin(t*7)),()=>{rr(-440,-75,880,150,75,'#fff');T('LINK NOS COMENTÁRIOS',0,25,66,'#16101a',900,'center')});T('projeto independente, não oficial',X,1560,30,'#ffffffbb',600,'center')}];
window.draw=async f=>{const t=f/D.fps;let c=0;while(c<NC-1&&t>=cs[c+1])c++;const a=t-cs[c];o.fillStyle='#0b0709';o.fillRect(0,0,W,H);await S[c](a,t);legenda(t);if(c&&a<.1){o.fillStyle=`rgba(255,255,255,${.5*(1-a/.1)})`;o.fillRect(0,0,W,H)}};
window.ready=true;
