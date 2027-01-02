# monta main.js: base comum do v34 + cenas do video 45
s=open('v34/main.js').read();b=s[:s.index('/* V34:')]
b=b.replace("E se você abrisse um'","E se a Terra chegasse'").replace("refrigerante no espaço?'","MUITO mais perto do Sol?'")
assert "chegasse'" in b and "do Sol?'" in b
open('v45/main.js','w').write(b+open('v45/cenas.js').read())
