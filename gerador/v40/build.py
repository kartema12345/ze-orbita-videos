# monta main.js: base comum do v34 + cenas do video 40
s=open('v34/main.js').read();b=s[:s.index('/* V34:')]
b=b.replace("E se você abrisse um'","E se a sua nave'").replace("refrigerante no espaço?'","furasse?'")
assert "furasse?" in b
open('v40/main.js','w').write(b+open('v40/cenas.js').read())
