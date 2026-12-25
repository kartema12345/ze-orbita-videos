# monta main.js: base comum do v17 + pecas de Natal do v17 (gorro, arvore, presentes, treno, sala) + cenas do video 18
s=open('v17/main.js').read();b=s[:s.index('/* V17:')]
a=b.index('function qbox');z=b.index('\n',a)
b=b[:a]+"""function qbox(a,k){o.save();o.translate(W/2,205);o.scale(k,k);o.shadowColor='rgba(5,3,25,.45)';o.shadowBlur=26;o.shadowOffsetY=8;o.fillStyle='#fff';o.beginPath();o.roundRect(-405,-84,810,206,42);o.fill();o.shadowColor='transparent';o.fillStyle='#ff3d5a';o.beginPath();o.roundRect(-215,-122,430,72,36);o.fill();o.textAlign='center';o.fillStyle='#fff';o.font='800 38px Poppins';o.fillText('PERGUNTA DO DIA',0,-72);o.fillStyle='#1c1440';o.font='900 50px Poppins';o.fillText('E se você entregasse TODOS',0,22,750);o.fillText('os presentes em 1 noite?',0,88,750);o.restore()}"""+b[z:]
c=open('v17/cenas.js').read()
def cut(i,f):x=c.index(i);return c[x:c.index(f,x)]
p=cut('Object.assign(P,{viva','/* pingos e poca').replace('const TV=arv(S),TC=','const TC=')+cut('const FM=','/* Marte */')+cut('const NEV=','/* floco ampliado')+cut('/* 1965','const GAI=')+cut('/* sala de Natal */','/* paletas */')
# treno pequeno do Ze: mesmo casco, sem renas, com capacete
t=cut('const TRE=','\n for(let i=0;i<4;i++)for(const s of').replace('TRE','TZE')
t=t.replace('el(r,.0,.45,0,.17,.2,.16,TZE);el(skin,.02,.7,0,.1,.1,.1,TZE);el(whi,.07,.64,0,.09,.09,.09,TZE);','el(suit,.0,.45,0,.17,.2,.16,TZE);el(wht,.02,.76,0,.19,.19,.19,TZE);el(M(0x20305a,.1),.09,.76,0,.14,.13,.15,TZE);').replace('gorro(TZE,.2);h.position.set(.01,.77,0)','gorro(TZE,.28);h.position.set(-.01,.9,0)')+'}\n'
assert 'el(suit' in t and '.28' in t
open('v18/main.js','w').write(b+'/* pecas do v17 */\n'+p+t+open('v18/cenas.js').read())
