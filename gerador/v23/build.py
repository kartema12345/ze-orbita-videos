# monta main.js: base comum do v21 (Zé, Nina, legendas, fogo, fumaça e rosto) + cenas do video 23
s=open('v21/main.js').read();b=s[:s.index('/* V21:')]
b=b.replace("E se você tomasse',0,22,750","E se você soltasse pipa',0,22,750").replace("banho no espaço?',0,90,750","em cada planeta?',0,90,750").replace("fetch('t.json')","fetch('t'+(new URLSearchParams(location.search).get('v')||'')+'.json')")
open('v23/main.js','w').write(b+open('v23/cenas.js').read())
