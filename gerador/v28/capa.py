import base64
exec(open('v28/render.py').read().split("get=")[0].replace("mode=sys.argv[1]",""))
with sync_playwright() as p:
    b,g=pg(p,1)
    d=g.evaluate("()=>{draw(30,['MINHA BOLA','PEGOU FOGO!',140,140]);return document.getElementById('o').toDataURL('image/jpeg',.93)}");open('../videos/ze_orbita_28_capa.jpg','wb').write(base64.b64decode(d.split(',')[1]));b.close()
