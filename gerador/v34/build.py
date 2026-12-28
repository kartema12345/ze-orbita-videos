# monta main.js: base comum do v33 (sala, bonecos, opcoes) + sanduiche do v29 + cenas do video 34
s=open('v33/main.js').read();b=s[:s.index('/* V33:')]
b=b.replace("E se você escovasse'","E se você abrisse um'").replace("os dentes no espaço?'","refrigerante no espaço?'").replace("o.roundRect(-405,-84,810,206,42)","o.roundRect(-405,-84,810,206,42)")
assert 'refrigerante no' in b
b+=next(x for x in open('v29/cenas.js').read().split('\n') if x.startswith('const LAN='))+'\n'
open('v34/main.js','w').write(b+open('v34/cenas.js').read())
