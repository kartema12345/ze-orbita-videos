# monta main.js: base comum (personagens, ceu, legendas) tirada do v14 + cenas do video 15
import re
s=open('v14/main.js').read();b=s[:s.index('/* V14:')]
a=b.index('function qbox');z=b.index('\n',a)
b=b[:a]+"""function qbox(a,k){o.save();o.translate(W/2,215);o.scale(k,k);o.shadowColor='rgba(5,3,25,.45)';o.shadowBlur=26;o.shadowOffsetY=8;o.fillStyle='#fff';o.beginPath();o.roundRect(-405,-84,810,226,42);o.fill();o.shadowColor='transparent';o.fillStyle='#ff3d5a';o.beginPath();o.roundRect(-215,-122,430,72,36);o.fill();o.textAlign='center';o.fillStyle='#fff';o.font='800 38px Poppins';o.fillText('PERGUNTA DO DIA',0,-72);o.fillStyle='#1c1440';o.font='900 58px Poppins';o.fillText('E se você jogasse bola',0,30,750);o.fillText('em cada planeta?',0,106);o.restore()}"""+b[z:]
open('v15/main.js','w').write(b+open('v15/cenas.js').read())
