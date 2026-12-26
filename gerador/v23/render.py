import os,sys,base64,subprocess,time
from playwright.sync_api import sync_playwright
CV=os.environ.get('CV','') # 'c' = versao curta
mode=sys.argv[1]
def pg(p,s):
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    g=b.new_page();g.on('console',lambda m:print('LOG',m.text[:300]) if m.type in('error','warning') else 0);g.on('pageerror',lambda e:print('ERR',str(e)[:600]));g.goto(f'http://localhost:8799/v23/index.html?s={s}&v={CV}');g.wait_for_function('window.ready',timeout=120000);return b,g
get="()=>document.getElementById('o').toDataURL('image/jpeg',.93)"
with sync_playwright() as p:
    if mode=='still':
        b,g=pg(p,.5);st=g.evaluate('window.shots')
        fr=[float(x) for x in sys.argv[2:]] or None
        ts=[st[i]+(st[i+1]-st[i])*.62 for i in range(len(st)-1)] if not fr else fr
        t0=time.time()
        for i,t in enumerate(ts):
            g.evaluate('f=>draw(f)',int(t*24));open(f'v23/s{CV}{i:02d}.jpg','wb').write(base64.b64decode(g.evaluate(get).split(',')[1]))
        print('s/frame',(time.time()-t0)/len(ts))
    else:
        a,z,out=int(sys.argv[2]),int(sys.argv[3]),sys.argv[4];b,g=pg(p,.75)
        f=subprocess.Popen(['ffmpeg','-y','-v','error','-f','image2pipe','-c:v','mjpeg','-r','24','-i','-','-c:v','libx264','-preset','fast','-crf','18','-pix_fmt','yuv420p',out],stdin=subprocess.PIPE)
        for i in range(a,z):
            g.evaluate('f=>draw(f)',i);f.stdin.write(base64.b64decode(g.evaluate(get).split(',')[1]))
        f.stdin.close();f.wait();print('done',a,z)
    b.close()
