# monta main.js: base comum do v21 + sala e espuma do v21 + opcoes, Terra e Estacao do v24 + bonecos do v15 + cenas do video 33
s=open('v21/main.js').read();b=s[:s.index('/* V21:')]
b=b.replace("E se você tomasse',0,22,750","E se você escovasse',0,22,750").replace("banho no espaço?',0,90,750","os dentes no espaço?',0,90,750").replace("fetch('t.json')","fetch('t'+(new URLSearchParams(location.search).get('v')||'')+'.json')")
for a,c in(('bot(u)],.006)','bot(u)],.016)'),('-.001-h]},.011)','-.001-h]},.021)'),('b+h,b]},.010)','b+h,b]},.020)')):
    assert a in b;b=b.replace(a,c)
def pega(f,ps):
    l=open(f).read().split('\n');return ''.join(next(x for x in l if x.startswith(p))+'\n' for p in ps)
c=open('v21/cenas.js').read();sala=c[c.index('const jaT='):c.index('const Ban=')]
b+='\n'+pega('v24/cenas.js',['function opc(','const d3_=','const EA=','const terra=','const PT=','const IS='])+sala
b+=pega('v21/cenas.js',['const aguaM='])if 0 else ''
b+="const Is=mk('bon');\n"+pega('v15/cenas.js',['const boneco='])
b=b.replace("'900 62px Poppins';o.fillText(s,0,22)","'900 58px Poppins';o.fillText(s,0,20)").replace('z*(on?1.1:1),z*(on?1.1:1)','z*(on?1.04:1),z*(on?1.04:1)').replace('d*232','d*238')
open('v33/main.js','w').write(b+open('v33/cenas.js').read())
