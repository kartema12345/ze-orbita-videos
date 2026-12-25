import json,sys,subprocess
L=json.load(open('v20/t.json'));l=L['lines'];st=[0]+[x['t']-.12 for x in l[1:]]+[L['frames']/24]
ts=[]
for i in range(len(l)):
    d=st[i+1]-st[i];ts+=[st[i]+d*.3,st[i]+d*.72]
subprocess.run(['python3','v20/render.py','still']+[f'{t:.3f}' for t in ts])
subprocess.run('ffmpeg -y -v error -i v20/s%02d.jpg -vf scale=270:-1,tile=7x3 v20/s_g%d.jpg',shell=True)
