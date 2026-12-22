import json,sys,subprocess
L=json.load(open('v4/t.json'));l=L['lines'];st=[0]+[x['t']-.12 for x in l[1:]]+[L['frames']/24]
ts=[]
for i in range(len(l)):
    d=st[i+1]-st[i];ts+=[st[i]+.35,st[i+1]-.15]
subprocess.run(['python3','v4/render.py','still']+[f'{t:.3f}' for t in ts])
subprocess.run('ffmpeg -y -v error -i v4/s%02d.jpg -vf scale=236:-1,tile=11x4 -frames:v 1 v4/s_grid.jpg',shell=True)
