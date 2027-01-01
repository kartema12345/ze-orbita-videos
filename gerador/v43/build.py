# monta main.js: base comum do v34 + cenas do video 43
s=open('v34/main.js').read();b=s[:s.index('/* V34:')]
b=b.replace("E se você abrisse um'","O que dá para ver'").replace("refrigerante no espaço?'","DO BRASIL no céu em 2027?'")
assert "DO BRASIL no" in b and "para ver'" in b
open('v43/main.js','w').write(b+open('v43/cenas.js').read())
