# monta main.js: base comum do v21 + barba do v11 + buraco negro do v16 + cartao de opcoes, instancias e particulas do v24 + cenas do video 29
s=open('v21/main.js').read();b=s[:s.index('/* V21:')]
b=b.replace("E se você tomasse',0,22,750","Quantos Plutões cabem no',0,22,750").replace("banho no espaço?',0,90,750","maior buraco negro?',0,90,750")
v=open('v11/main.js').read().split('\n');bb='\n'.join(v[112:117])
h='\n'.join(open('v16/cenas.js').read().split('\n')[13:27])
def pega(f,ps):
    l=open(f).read().split('\n');return ''.join(next(x for x in l if x.startswith(p))+'\n' for p in ps)
b+='\n'+bb+'\n'+h+'\n'+pega('v24/cenas.js',['function opc(','const d3_=','const PT='])
open('v29/main.js','w').write(b+open('v29/cenas.js').read())
