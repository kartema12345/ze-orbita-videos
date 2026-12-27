# monta main.js: base comum do v21 + cartao de opcoes, Terra e particulas do v24 + cenas do video 31
s=open('v21/main.js').read();b=s[:s.index('/* V21:')]
b=b.replace("E se você tomasse',0,22,750","E se Saturno ficasse',0,22,750").replace("banho no espaço?',0,90,750","no lugar da Lua?',0,90,750").replace("fetch('t.json')","fetch('t'+(new URLSearchParams(location.search).get('v')||'')+'.json')")
# boca: descola um pouco do rosto, para a pele nao aparecer no meio quando abre muito
for a,c in(('bot(u)],.006)','bot(u)],.016)'),('-.001-h]},.011)','-.001-h]},.021)'),('b+h,b]},.010)','b+h,b]},.020)')):
    assert a in b;b=b.replace(a,c)
def pega(f,ps):
    l=open(f).read().split('\n');return ''.join(next(x for x in l if x.startswith(p))+'\n' for p in ps)
b+='\n'+pega('v24/cenas.js',['function opc(','const d3_=','const EA=','const terra=','const PT=','const EST='])
b=b.replace("'900 62px Poppins';o.fillText(s,0,22)","'900 54px Poppins';o.fillText(s,0,19)").replace('z*(on?1.1:1),z*(on?1.1:1)','z*(on?1.04:1),z*(on?1.04:1)').replace('d*232','d*238')
open('v31/main.js','w').write(b+open('v31/cenas.js').read())
