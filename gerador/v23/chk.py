import json,sys,subprocess,os
CV=os.environ.get('CV','');L=json.load(open(f'v23/t{CV}.json'));l=L['lines'];st=[0]+[x['t']-.12 for x in l[1:]]+[L['frames']/24]
ts=[]
for i in range(len(l)):
    d=st[i+1]-st[i];ts+=[st[i]+d*.3,st[i]+d*.75]
if len(sys.argv)>1:
    q=[int(x) for x in sys.argv[1:]];ts=[t for i in q for t in ts[2*i:2*i+2]]
subprocess.run(['python3','v23/render.py','still']+[f'{t:.3f}' for t in ts])
subprocess.run(f'rm -f v23/s_g*.jpg;ffmpeg -y -v error -i v23/s{CV}%02d.jpg -frames:v {(len(ts)+9)//10} -vf scale=300:-1,tile=5x2 v23/s_g%d.jpg',shell=True)
