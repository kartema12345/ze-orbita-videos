# monta main.js: base comum do v21 + pecas do v24 (foguete, Terra, cartao de opcoes) e do v22 (vulcao) + cenas do video 25
s=open('v21/main.js').read();b=s[:s.index('/* V21:')]
b=b.replace("E se você tomasse',0,22,750","E se a Terra tivesse',0,22,750").replace("banho no espaço?',0,90,750","o dobro do tamanho?',0,90,750")
def pega(f,ps):
    l=open(f).read().split('\n');return ''.join(next(x for x in l if x.startswith(p))+'\n' for p in ps)
b+='\n'+pega('v24/cenas.js',['const EA=','const terra=','const FO=','function opc('])+pega('v22/cenas.js',['const vul='])
b=b.replace('w.position.set(0,.15,.5);','w.position.set(0,.15,.54);').replace('v.position.set(0,.15,.51)','v.position.set(0,.15,.575)')
open('v25/main.js','w').write(b+open('v25/cenas.js').read())
