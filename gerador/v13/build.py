# monta main.js: base comum (personagens, ceu, legendas) + cenas do video 13
s=open('v12/main.js').read();a=s.index('/* V12:');b=s[:a]
b=b.replace("o.fillText('E se o asteroide dos',0,36);o.fillText('dinos caísse hoje?',0,130)","o.fillText('E se você saísse da',0,36);o.fillText('nave sem traje?',0,130)")
open('v13/main.js','w').write(b+open('v13/cenas.js').read())
