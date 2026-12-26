# monta main.js: base comum do v21 (Zé, Nina, legendas, fogo, fumaça e rosto) + barba do v11 + cenas do video 24
s=open('v21/main.js').read();b=s[:s.index('/* V21:')]
b=b.replace("E se você tomasse',0,22,750","E se você fosse',0,22,750").replace("banho no espaço?',0,90,750","a pé até a Lua?',0,90,750")
v=open('v11/main.js').read().split('\n');bb='\n'.join(v[112:117])
open('v24/main.js','w').write(b+bb+'\n'+open('v24/cenas.js').read())
