# monta main.js: base comum do v34 + cenas do video 39
s=open('v34/main.js').read();b=s[:s.index('/* V34:')]
b=b.replace("E se você abrisse um'","E se você fosse dormir'").replace("refrigerante no espaço?'","no espaço?'")
assert "fosse dormir" in b
open('v39/main.js','w').write(b+open('v39/cenas.js').read())
