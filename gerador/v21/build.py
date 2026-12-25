# monta main.js: base comum do v19 (Zé, Nina, legendas, fogo, fumaça e rosto) + cenas do video 21
s=open('v19/main.js').read();b=s[:s.index('/* V19:')]
b=b.replace("E se você desse um grito',0,22,750","E se você tomasse',0,22,750").replace("em cada planeta?',0,90,750","banho no espaço?',0,90,750")
open('v21/main.js','w').write(b+open('v21/cenas.js').read())
