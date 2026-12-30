# monta main.js: base comum do v34 + cenas do video 42
s=open('v34/main.js').read();b=s[:s.index('/* V34:')]
b=b.replace("E se você abrisse um'","E se você soltasse'").replace("refrigerante no espaço?'","fogos em cada planeta?'")
assert "fogos em cada" in b
open('v42/main.js','w').write(b+open('v42/cenas.js').read())
