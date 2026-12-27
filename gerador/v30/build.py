# monta main.js: base comum do v21 + sala da estacao do v21 + foguete, opcoes, estrelas e particulas do v24 + bonecos do v15 + cenas do video 30
s=open('v21/main.js').read();b=s[:s.index('/* V21:')]
b=b.replace("E se você tomasse',0,22,750","E se você pulasse corda',0,22,750").replace("banho no espaço?',0,90,750","em cada planeta?',0,90,750").replace("fetch('t.json')","fetch('t'+(new URLSearchParams(location.search).get('v')||'')+'.json')")
b=b.replace('w.position.set(0,.15,.5);','w.position.set(0,.15,.54);').replace('v.position.set(0,.15,.51)','v.position.set(0,.15,.575)')
def pega(f,ps):
    l=open(f).read().split('\n');return ''.join(next(x for x in l if x.startswith(p))+'\n' for p in ps)
c=open('v21/cenas.js').read();sala=c[c.index('const jaT='):c.index('const Ban=')]
b+='\n'+pega('v24/cenas.js',['function opc(','const d3_=','const EA=','const terra=','const PT=','const FO=','const EST='])+sala
b+="const Is=mk('bon');\n"+pega('v15/cenas.js',['const boneco='])
open('v30/main.js','w').write(b+open('v30/cenas.js').read())
