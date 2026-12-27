# monta main.js: base comum do v21 + cartao de opcoes do v24 + quintal do v25 + mar, palmeira, vulcao e gotas do v22 + cenas do video 27
s=open('v21/main.js').read();b=s[:s.index('/* V21:')]
b=b.replace("E se você tomasse',0,22,750","E se a Terra fosse lisa',0,22,750").replace("banho no espaço?',0,90,750","como bola de bilhar?',0,90,750")
b=b.replace('w.position.set(0,.15,.5);','w.position.set(0,.15,.54);').replace('v.position.set(0,.15,.51)','v.position.set(0,.15,.575)')
def pega(f,ps):
    l=open(f).read().split('\n');return ''.join(next(x for x in l if x.startswith(p))+'\n' for p in ps)
c=open('v25/cenas.js').read();m=open('v22/cenas.js').read()
b+='\n'+pega('v24/cenas.js',['function opc('])+c[c.index('/* quintal */'):c.index('/* mesa do almoco */')]+pega('v25/cenas.js',['const DUS=','const poe='])
b+=m[m.index('const agM='):m.index('const Pr=')]+pega('v22/cenas.js',['const palm=','const vul=','const BU=','const d3_=','const SP_=','const ESP='])
b=b.replace("o.font='900 62px Poppins';o.fillText(s,0,22)","o.font=`900 ${s.length>8?50:62}px Poppins`;/*measure*/o.fillText(s,0,s.length>8?18:22)")
open('v27/main.js','w').write(b+open('v27/cenas.js').read())
