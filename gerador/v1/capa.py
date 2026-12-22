import base64
exec(open('v1/render.py').read().split("get=")[0].replace("mode=sys.argv[1]",""))
with sync_playwright() as p:
    b,g=pg(p,1)
    d=g.evaluate("()=>{draw(Math.round((shots[4]+.55)*24),['VOCÊ TEM','8 MINUTOS']);return document.getElementById('o').toDataURL('image/jpeg',.93)}");open('ze_orbita_01_capa.jpg','wb').write(base64.b64decode(d.split(',')[1]));b.close()
