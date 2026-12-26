# monta main.js: base comum do v21 (Zé, Nina, legendas, fogo, fumaça e rosto) + cenas do video 22
s=open('v21/main.js').read();b=s[:s.index('/* V21:')]
b=b.replace("E se você tomasse',0,22,750","E se Júpiter ficasse',0,22,750").replace("banho no espaço?',0,90,750","no lugar da Lua?',0,90,750")
open('v22/main.js','w').write(b+open('v22/cenas.js').read())
