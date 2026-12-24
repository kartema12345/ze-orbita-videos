import json,sys,subprocess
L=json.load(open('v13/t.json'));l=L['lines'];st=[0]+[x['t']-.12 for x in l[1:]]+[L['frames']/24]
ts=[]
for i in range(len(l)):
    d=st[i+1]-st[i];ts+=[st[i]+d*.3,st[i]+d*.72]
subprocess.run(['python3','v13/render.py','still']+[f'{t:.3f}' for t in ts])
subprocess.run('ffmpeg -y -v error -i v13/s%02d.jpg -vf scale=280:-1,tile=11x4 -frames:v 1 v13/s_grid.jpg',shell=True)
