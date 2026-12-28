# monta main.js: base comum do v34 + mar do v22 + cenas do video 36
s=open('v34/main.js').read();b=s[:s.index('/* V34:')]
b=b.replace("E se você abrisse um'","E se a Terra'").replace("refrigerante no espaço?'","tivesse duas Luas?'")
assert 'duas Luas' in b
m=open('v22/cenas.js').read();b+='\n'+m[m.index('const agM='):m.index('const Pr=')]
open('v36/main.js','w').write(b+open('v36/cenas.js').read())
