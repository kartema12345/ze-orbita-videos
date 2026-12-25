# monta main.js: base comum do v19 (Zé, Nina, legendas, fogo, fumaça, rosto e foguete) + cenas do video 20
s=open('v19/main.js').read();b=s[:s.index('/* V19:')]
b=b.replace("E se você desse um grito',0,22,750","E se você pegasse uma colher',0,22,750").replace("em cada planeta?',0,90,750","de estrela de nêutrons?',0,90,750")
rk=s[s.index('/* foguete com porta e tela */'):s.index('/* mala aberta e roupas */')]
open('v20/main.js','w').write(b+rk+open('v20/cenas.js').read())
