# monta main.js: base comum do v34 + cenas do video 37
s=open('v34/main.js').read();b=s[:s.index('/* V34:')]
b=b.replace("E se você abrisse um'","E se a gravidade sumisse'").replace("refrigerante no espaço?'","na hora do café?'")
assert 'na hora do' in b
open('v37/main.js','w').write(b+open('v37/cenas.js').read())
