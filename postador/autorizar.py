import base64, hashlib, http.server, json, pathlib, secrets, subprocess, sys, urllib.parse, urllib.request, webbrowser

ESCOPOS = 'https://www.googleapis.com/auth/youtube.upload https://www.googleapis.com/auth/youtube.force-ssl'


def pedir(url, dados=None, cab=None):
    corpo = urllib.parse.urlencode(dados).encode() if dados else None
    with urllib.request.urlopen(urllib.request.Request(url, corpo, cab or {}), timeout=60) as r:
        return json.loads(r.read())


def main():
    pasta = pathlib.Path(__file__).resolve().parent
    achados = sorted(pasta.glob('client_secret*.json'))
    if not achados:
        sys.exit('Coloque o arquivo client_secret....json na mesma pasta deste programa.')
    c = json.loads(achados[0].read_text())
    if 'installed' not in c:
        sys.exit('Este arquivo não é do tipo "App para computador". Crie o cliente de novo com esse tipo.')
    c = c['installed']
    verif, estado = secrets.token_urlsafe(64), secrets.token_urlsafe(24)
    desafio = base64.urlsafe_b64encode(hashlib.sha256(verif.encode()).digest()).rstrip(b'=').decode()
    volta = {}

    class Porta(http.server.BaseHTTPRequestHandler):
        def do_GET(self):
            q = {k: v[0] for k, v in urllib.parse.parse_qs(urllib.parse.urlparse(self.path).query).items()}
            if q.get('state') == estado:
                volta.update(q)
            self.send_response(200)
            self.send_header('Content-Type', 'text/html; charset=utf-8')
            self.end_headers()
            self.wfile.write('<h2>Pronto. Pode fechar esta aba e voltar ao programa.</h2>'.encode())

        def log_message(self, *a):
            pass

    srv = http.server.HTTPServer(('127.0.0.1', 0), Porta)
    redir = f'http://127.0.0.1:{srv.server_port}'
    webbrowser.open('https://accounts.google.com/o/oauth2/v2/auth?' + urllib.parse.urlencode({
        'client_id': c['client_id'], 'redirect_uri': redir, 'response_type': 'code', 'scope': ESCOPOS, 'state': estado,
        'access_type': 'offline', 'prompt': 'consent select_account', 'code_challenge': desafio, 'code_challenge_method': 'S256'}))
    print('Abri o navegador. Escolha a conta e o CANAL certo e autorize.')
    while 'code' not in volta and 'error' not in volta:
        srv.handle_request()
    if 'error' in volta:
        sys.exit('Autorização recusada: ' + volta['error'])
    t = pedir('https://oauth2.googleapis.com/token', {
        'client_id': c['client_id'], 'client_secret': c['client_secret'], 'code': volta['code'],
        'code_verifier': verif, 'grant_type': 'authorization_code', 'redirect_uri': redir})
    r = pedir('https://www.googleapis.com/youtube/v3/channels?part=snippet&mine=true',
              cab={'Authorization': 'Bearer ' + t['access_token']})
    if not r.get('items'):
        sys.exit('Essa conta não tem canal. Rode de novo e escolha o canal certo.')
    print(f"\nCanal autorizado: {r['items'][0]['snippet']['title']}  ({r['items'][0]['id']})")
    print('Se não for o canal certo, rode de novo e escolha outro.\n')
    for nome, valor in (('YT_CLIENT_ID', c['client_id']), ('YT_CLIENT_SECRET', c['client_secret']),
                        ('YT_TOKEN_FHAAB  (ou YT_TOKEN_NOVELINHAS ou YT_TOKEN_ZEORBITA, conforme o canal)', t['refresh_token'])):
        input(f'Aperte Enter para copiar {nome}...')
        try:
            subprocess.run('clip' if sys.platform == 'win32' else 'pbcopy', input=valor.encode(), shell=True, check=True)
            print('   Copiado. Cole no GitHub como valor desse segredo.')
        except Exception:
            print('   Não consegui copiar. Valor:', valor)
    input('\nTerminou. Não mande esses valores para ninguém, nem no chat. Enter para fechar.')
    try:
        subprocess.run('echo off | clip' if sys.platform == 'win32' else 'true', shell=True)
    except Exception:
        pass


if __name__ == '__main__':
    main()
