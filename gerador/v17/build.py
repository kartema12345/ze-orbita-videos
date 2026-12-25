# monta main.js: base comum (personagens, ceu, legendas) do v14 + pecas reaproveitadas do v14 e v16 + cenas do video 17
s=open('v14/main.js').read();b=s[:s.index('/* V14:')]
a=b.index('function qbox');z=b.index('\n',a)
b=b[:a]+"""function qbox(a,k){o.save();o.translate(W/2,205);o.scale(k,k);o.shadowColor='rgba(5,3,25,.45)';o.shadowBlur=26;o.shadowOffsetY=8;o.fillStyle='#fff';o.beginPath();o.roundRect(-405,-84,810,216,42);o.fill();o.shadowColor='transparent';o.fillStyle='#ff3d5a';o.beginPath();o.roundRect(-215,-122,430,72,36);o.fill();o.textAlign='center';o.fillStyle='#fff';o.font='800 38px Poppins';o.fillText('PERGUNTA DO DIA',0,-72);o.fillStyle='#1c1440';o.font='900 56px Poppins';o.fillText('Como seria o Natal',0,26,750);o.fillText('em cada planeta?',0,100);o.restore()}"""+b[z:]
def pick(f,ps):
    l=open(f).read().split('\n');return '\n'.join(next(x for x in l if x.startswith(p)) for p in ps)+'\n'
b+='/* pecas reaproveitadas */\n'+pick('v14/cenas.js',['const bas','const whi','const sgn','const plate','const mts','const Ve=','const Ju=','const JB=','const Ne=','const duck','const E_='])+pick('v16/cenas.js',['const earN','const earT','const big'])
open('v17/main.js','w').write(b+open('v17/cenas.js').read())
