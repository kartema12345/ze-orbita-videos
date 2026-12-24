# monta main.js: base comum do v12 (personagens, ceu, legendas) + barba do v11 + cenas do video 14
s=open('v12/main.js').read();a=s.index('/* V12:');b=s[:a]
b=b.replace("o.font='900 72px Poppins';o.fillText('E se o asteroide dos',0,36);o.fillText('dinos caísse hoje?',0,130)","o.font='900 70px Poppins';o.fillText('Quantos anos você teria',0,36,840);o.fillText('em cada planeta?',0,130)")
assert 'Quantos anos' in b
open('v14/main.js','w').write(b+open('v14/cenas.js').read())
