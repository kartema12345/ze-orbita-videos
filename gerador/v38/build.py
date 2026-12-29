# monta main.js: base comum do v34 + pecas do v20 (estrela, colher, bolha) + cenas do video 38
s=open('v34/main.js').read();b=s[:s.index('/* V34:')]
b=b.replace("E se você abrisse um'","E se uma colher de estrela de'").replace("refrigerante no espaço?'","nêutrons caísse no mar?'")
assert 'caísse no mar' in b
v=open('v20/cenas.js').read().split('\n')
pc=[l for l in v if l.startswith(('const nsT=','const astro=','const chr=','const GR='))]
i=next(j for j,l in enumerate(v) if l.startswith('const nsT='))
if v[i].count('{')!=v[i].count('}'):pc[0]=v[i]+'\n'+v[i+1]
open('v38/main.js','w').write(b+'\n'.join(pc)+'\n'+open('v38/cenas.js').read())
