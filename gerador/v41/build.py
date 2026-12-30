# monta main.js: base comum do v34 + cenas do video 41
s=open('v34/main.js').read();b=s[:s.index('/* V34:')]
b=b.replace("E se você abrisse um'","E se o sistema solar'").replace("refrigerante no espaço?'","nunca tivesse existido?'")
assert "tivesse existido" in b
open('v41/main.js','w').write(b+open('v41/cenas.js').read())
