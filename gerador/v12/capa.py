import base64
exec(open('v12/render.py').read().split("get=")[0].replace("mode=sys.argv[1]",""))
with sync_playwright() as p:
    b,g=pg(p,1)
    d=g.evaluate("()=>{draw(Math.round((shots[4]+1.05)*24),['NÃO VAI','CABER!',150,190]);return document.getElementById('o').toDataURL('image/jpeg',.93)}");open('../videos/ze_orbita_12_capa.jpg','wb').write(base64.b64decode(d.split(',')[1]));b.close()
