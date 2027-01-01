# folha de conferencia: python3 folha.py a  -> quadros do comeco, meio e fim de cada cena
import json,sys,subprocess
v=sys.argv[1];D=json.load(open(f't_{v}.json'));L=D['lines'];cs=[];p=-1
for l in L:
    if l['c']!=p:cs.append(l['t']);p=l['c']
cs.append(D['frames']/30);T=[0]
for a,b in zip(cs,cs[1:]):T+=[round(a+.75*0+(b-a)*.3,2),round(a+(b-a)*.85,2)]
subprocess.run(['python3','render.py',v,'still']+[str(x) for x in T])
from PIL import Image
n=len(T);c=Image.new('RGB',(270*8,480*((n+7)//8)))
for i in range(n):c.paste(Image.open(f's_{v}{i:02d}.jpg').resize((270,480)),((i%8)*270,i//8*480))
c.save(f's_folha_{v}.png')
