import sys,base64,subprocess,json
from playwright.sync_api import sync_playwright
v=sys.argv[1];del sys.argv[1]
get="()=>document.getElementById('o').toDataURL('image/jpeg',.93)"
n=json.load(open(f't_{v}.json'))['frames']
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page();g.on('pageerror',lambda e:print('ERR',str(e)[:500]));g.goto('http://localhost:8798/index.html?v='+v);g.wait_for_function('window.ready',timeout=60000)
    def fr(i):g.evaluate('f=>draw(f)',i);return base64.b64decode(g.evaluate(get).split(',')[1])
    if sys.argv[1]=='still':
        for j,t in enumerate(sys.argv[2:]):open(f's_{v}{j:02d}.jpg','wb').write(fr(int(float(t)*30)))
    else:
        f=subprocess.Popen(['ffmpeg','-y','-v','error','-f','image2pipe','-c:v','mjpeg','-r','30','-i','-','-i',f'mix_{v}.wav','-af','loudnorm=I=-14:TP=-2:LRA=9,aresample=48000','-c:v','libx264','-preset','medium','-crf','20','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart',sys.argv[1]],stdin=subprocess.PIPE)
        for i in range(n):f.stdin.write(fr(i))
        f.stdin.close();f.wait();print('done',n)
    b.close()
