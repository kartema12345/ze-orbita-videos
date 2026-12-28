# monta main.js: base comum do v34 (bonecos, sanduiche, fogo, opcoes) + cenas do video 35
s=open('v34/main.js').read();b=s[:s.index('/* V34:')]
b=b.replace("E se você abrisse um'","E se você tentasse se'").replace("refrigerante no espaço?'","bronzear em cada planeta?'")
assert 'bronzear em' in b
open('v35/main.js','w').write(b+open('v35/cenas.js').read())
