import base64
exec(open('v2/render.py').read().split("get=")[0].replace("mode=sys.argv[1]",""))
with sync_playwright() as p:
    b,g=pg(p,1)
    d=g.evaluate("()=>{draw(Math.round((shots[7]+1.75)*24),['DÁ PRA','RESPIRAR AQUI?',150,122]);return document.getElementById('o').toDataURL('image/jpeg',.93)}");open('../videos/ze_orbita_02_capa.jpg','wb').write(base64.b64decode(d.split(',')[1]));b.close()
