# monta main.js: base comum do v21 + cartao de opcoes do v24 + Terra, atmosfera, trilha de pontos e astronauta do v24 + cenas do video 28
s=open('v21/main.js').read();b=s[:s.index('/* V21:')]
b=b.replace("E se você tomasse',0,22,750","E se você largasse uma bola',0,22,750").replace("banho no espaço?',0,90,750","de boliche do espaço?',0,90,750").replace("fetch('t.json')","fetch('t'+(new URLSearchParams(location.search).get('v')||'')+'.json')")
b=b.replace('w.position.set(0,.15,.5);','w.position.set(0,.15,.54);').replace('v.position.set(0,.15,.51)','v.position.set(0,.15,.575)')
def pega(f,ps):
    l=open(f).read().split('\n');return ''.join(next(x for x in l if x.startswith(p))+'\n' for p in ps)
b+='\n'+pega('v24/cenas.js',['function opc(','const d3_=','const EA=','const terra=','const AS=','const astro=','const PT='])
open('v28/main.js','w').write(b+open('v28/cenas.js').read())
