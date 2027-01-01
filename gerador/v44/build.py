# monta main.js: base comum do v34 + cenas do video 44
s=open('v34/main.js').read();b=s[:s.index('/* V34:')]
b=b.replace("E se você abrisse um'","E se você tivesse'").replace("refrigerante no espaço?'","que pousar em Marte?'").replace(',.05,300)',',.1,4000)')
assert "tivesse'" in b and "em Marte?'" in b and '4000)' in b
open('v44/main.js','w').write(b+open('v44/cenas.js').read())
