import base64
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page();g.goto('http://localhost:8798/capa.html');g.wait_for_function('window.pronto',timeout=60000)
    d=g.evaluate("()=>document.getElementById('o').toDataURL('image/jpeg',.9)");open('../monzy_01_capa.jpg','wb').write(base64.b64decode(d.split(',')[1]));b.close()
