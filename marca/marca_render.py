import random
from playwright.sync_api import sync_playwright
DEFS='''<defs>
<radialGradient id="bg" cx="50%" cy="40%" r="75%"><stop offset="0" stop-color="#3b2a8c"/><stop offset=".55" stop-color="#171247"/><stop offset="1" stop-color="#080720"/></radialGradient>
<radialGradient id="suit" cx="35%" cy="25%" r="85%"><stop offset="0" stop-color="#ffb64d"/><stop offset=".55" stop-color="#ff7a1a"/><stop offset="1" stop-color="#b83f05"/></radialGradient>
<radialGradient id="helm" cx="35%" cy="25%" r="85%"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#e3e6f5"/><stop offset="1" stop-color="#8e94bd"/></radialGradient>
<radialGradient id="vis" cx="50%" cy="35%" r="80%"><stop offset="0" stop-color="#2a4d8f"/><stop offset="1" stop-color="#0c1638"/></radialGradient>
<radialGradient id="skin" cx="40%" cy="30%" r="80%"><stop offset="0" stop-color="#e9a673"/><stop offset="1" stop-color="#b56a3c"/></radialGradient>
<radialGradient id="pl" cx="32%" cy="28%" r="80%"><stop offset="0" stop-color="#7ff0e0"/><stop offset=".5" stop-color="#1fb0b8"/><stop offset="1" stop-color="#0b3f63"/></radialGradient>
<clipPath id="vc"><ellipse cx="0" cy="8" rx="152" ry="128"/></clipPath></defs>'''
def stars(w,h,n,s):
    r=random.Random(s)
    return ''.join(f'<circle cx="{r.uniform(0,w):.0f}" cy="{r.uniform(0,h):.0f}" r="{r.uniform(1,3.6):.1f}" fill="#fff" opacity="{r.uniform(.3,1):.2f}"/>' for _ in range(n))
def ze(x,y,s,rot=0):
    return f'''<g transform="translate({x} {y}) rotate({rot}) scale({s})">
<rect x="-150" y="170" width="300" height="230" rx="60" fill="#7d86b5"/>
<path d="M-120 215 Q-235 250 -225 370" stroke="url(#suit)" stroke-width="82" stroke-linecap="round" fill="none"/>
<path d="M120 215 Q262 205 272 70" stroke="url(#suit)" stroke-width="82" stroke-linecap="round" fill="none"/>
<circle cx="-225" cy="385" r="50" fill="url(#helm)"/><circle cx="274" cy="48" r="50" fill="url(#helm)"/>
<rect x="258" y="-45" width="34" height="85" rx="17" fill="url(#helm)"/>
<path d="M-60 400 V520" stroke="#ff7a1a" stroke-width="98" stroke-linecap="round"/><path d="M60 400 V520" stroke="#e0640f" stroke-width="98" stroke-linecap="round"/>
<rect x="-125" y="525" width="118" height="62" rx="31" fill="url(#helm)"/><rect x="7" y="525" width="118" height="62" rx="31" fill="url(#helm)"/>
<rect x="-135" y="165" width="270" height="295" rx="110" fill="url(#suit)"/>
<rect x="-72" y="262" width="144" height="96" rx="20" fill="#f4f5ff"/>
<circle cx="-36" cy="292" r="13" fill="#ff3d5a"/><circle cx="0" cy="292" r="13" fill="#ffd23d"/><circle cx="36" cy="292" r="13" fill="#25d6a2"/><rect x="-48" y="320" width="96" height="16" rx="8" fill="#5b57c9"/>
<circle cx="0" cy="0" r="205" fill="url(#helm)"/>
<circle cx="-200" cy="10" r="34" fill="#ff7a1a"/><circle cx="200" cy="10" r="34" fill="#ff7a1a"/>
<ellipse cx="0" cy="8" rx="166" ry="142" fill="#5a61a0"/><ellipse cx="0" cy="8" rx="152" ry="128" fill="url(#vis)"/>
<g clip-path="url(#vc)"><ellipse cx="0" cy="40" rx="118" ry="124" fill="url(#skin)"/>
<path d="M-122 -20 Q-110 -110 0 -106 Q112 -110 122 -20 Q70 -62 20 -48 Q-20 -72 -60 -44 Q-95 -48 -122 -20Z" fill="#2b1710"/>
<ellipse cx="-46" cy="14" rx="36" ry="41" fill="#fff"/><ellipse cx="46" cy="14" rx="36" ry="41" fill="#fff"/>
<circle cx="-38" cy="16" r="17" fill="#1b1030"/><circle cx="38" cy="16" r="17" fill="#1b1030"/><circle cx="-32" cy="9" r="6" fill="#fff"/><circle cx="44" cy="9" r="6" fill="#fff"/>
<path d="M-84 -42 Q-50 -62 -18 -40 M18 -46 Q50 -72 84 -48" stroke="#2b1710" stroke-width="12" stroke-linecap="round" fill="none"/>
<ellipse cx="0" cy="50" rx="17" ry="12" fill="#a55a30"/>
<path d="M-48 76 Q0 90 48 72 Q40 122 0 122 Q-38 122 -48 76Z" fill="#5a1020"/><path d="M-44 78 Q0 91 44 75 L41 88 Q0 102 -39 91Z" fill="#fff"/></g>
<path d="M-120 -40 Q-95 -95 -40 -108" stroke="#fff" stroke-width="16" stroke-linecap="round" fill="none" opacity=".6"/>
</g>'''
def planet(x,y,s,f=''):
    return f'<g transform="translate({x} {y}) scale({s}) rotate(-20)"><path d="M-175 0A175 42 0 0 1 175 0" stroke="#ffc93d" stroke-width="20" fill="none"/><circle r="110" fill="url(#pl)"/><path d="M-175 0A175 42 0 0 0 175 0" stroke="#ffc93d" stroke-width="20" fill="none"/></g>'
av=f'<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024">{DEFS}<rect width="1024" height="1024" fill="url(#bg)"/>{stars(1024,1024,80,2)}<ellipse cx="512" cy="500" rx="455" ry="150" transform="rotate(-18 512 500)" fill="none" stroke="#ffc93d" stroke-width="16" opacity=".9"/>{ze(495,450,1.3,-4)}</svg>'
bn=f'''<svg xmlns="http://www.w3.org/2000/svg" width="2048" height="1152">{DEFS}<rect width="2048" height="1152" fill="url(#bg)"/>{stars(2048,1152,230,5)}
{planet(1800,250,1.25)}<circle cx="260" cy="1250" r="380" fill="url(#pl)" opacity=".85"/>{ze(580,512,.4,-8)}
<g font-family="Poppins" font-weight="800" fill="#fff"><text x="730" y="592" font-size="148" letter-spacing="-3">Zé Órbita</text><text x="738" y="672" font-size="46" font-weight="600" fill="#ffc93d">Ele testa o que você nunca deveria.</text></g></svg>'''
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for n,s,w,h in(('ze_orbita_foto_perfil',av,1024,1024),('ze_orbita_capa_youtube',bn,2048,1152)):
        g=b.new_page(viewport={'width':w,'height':h});g.set_content('<style>body{margin:0}svg{display:block}</style>'+s);g.wait_for_timeout(400);g.screenshot(path=n+'.png')
    b.close()
