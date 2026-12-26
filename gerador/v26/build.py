# monta main.js: base comum do v21 + cartao de opcoes do v24 + quintal e poeira do v25 + cenas do video 26
s=open('v21/main.js').read();b=s[:s.index('/* V21:')]
b=b.replace("E se você tomasse',0,22,750","E se você descesse um',0,22,750").replace("banho no espaço?',0,90,750","tobogã em cada planeta?',0,90,750")
b=b.replace('w.position.set(0,.15,.5);','w.position.set(0,.15,.54);').replace('v.position.set(0,.15,.51)','v.position.set(0,.15,.575)')
def pega(f,ps):
    l=open(f).read().split('\n');return ''.join(next(x for x in l if x.startswith(p))+'\n' for p in ps)
c=open('v25/cenas.js').read()
b+='\n'+pega('v24/cenas.js',['function opc('])+c[c.index('/* quintal */'):c.index('/* mesa do almoco */')]+pega('v25/cenas.js',['const DUS=','const poe=','const Ma='])
open('v26/main.js','w').write(b+open('v26/cenas.js').read())
