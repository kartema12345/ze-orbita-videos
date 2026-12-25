# monta main.js: base comum do v17 (sem as pecas de Natal) + fogo do v18 + rosto do v14 + cenas do video 19
s=open('v17/main.js').read();b=s[:s.index('/* V17:')]
a=b.index('function qbox');z=b.index('\n',a)
b=b[:a]+"""function qbox(a,k){o.save();o.translate(W/2,205);o.scale(k,k);o.shadowColor='rgba(5,3,25,.45)';o.shadowBlur=26;o.shadowOffsetY=8;o.fillStyle='#fff';o.beginPath();o.roundRect(-405,-84,810,206,42);o.fill();o.shadowColor='transparent';o.fillStyle='#ff3d5a';o.beginPath();o.roundRect(-215,-122,430,72,36);o.fill();o.textAlign='center';o.fillStyle='#fff';o.font='800 38px Poppins';o.fillText('PERGUNTA DO DIA',0,-72);o.fillStyle='#1c1440';o.font='900 52px Poppins';o.fillText('E se você desse um grito',0,22,750);o.fillText('em cada planeta?',0,90,750);o.restore()}"""+b[z:]
b=b.replace("(L[i].w=='z'?'#ffd23d':'#5cf2ff')","({z:'#ffd23d',v:'#ff9a3d',s:'#8f9cc8',n:'#5cf2ff'}[L[i].w])")
def pick(f,ps):
    l=open(f).read().split('\n');return '\n'.join(next(x for x in l if x.startswith(p)) for p in ps)+'\n'
c=open('v18/cenas.js').read();f=c[c.index('/* fogo */'):c.index('/* saco de presentes */')]
b+='/* pecas reaproveitadas */\n'+pick('v14/cenas.js',['const face='])+pick('v17/cenas.js',['const FM=','const fumo='])+'const FOG=new T.PointLight(0xffb060,0,7);S.add(FOG);\n'+f
open('v19/main.js','w').write(b+open('v19/cenas.js').read())
