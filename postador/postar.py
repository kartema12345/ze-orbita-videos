import datetime as dt, json, os, pathlib, subprocess, sys, tempfile, time, urllib.error, urllib.parse, urllib.request

RAIZ = pathlib.Path(__file__).resolve().parent.parent
PASTA = pathlib.Path(os.environ.get('POSTADOR_PASTA', RAIZ / 'postador'))
API = os.environ.get('YT_API_BASE', 'https://www.googleapis.com')
TOKEN = os.environ.get('YT_TOKEN_URL', 'https://oauth2.googleapis.com/token')
GIT = os.environ.get('POSTADOR_GIT', '1') == '1'
AGORA = dt.datetime.now(dt.timezone.utc)
ANTECEDENCIA = dt.timedelta(hours=16)
ATRASO_MAX = dt.timedelta(hours=24)


class Falha(Exception):
    pass


def http(metodo, url, corpo=None, cab=None, cru=False):
    cab = dict(cab or {})
    if corpo is not None and not cru:
        corpo = json.dumps(corpo).encode()
        cab['Content-Type'] = 'application/json; charset=UTF-8'
    req = urllib.request.Request(url, data=corpo, headers=cab, method=metodo)
    try:
        with urllib.request.urlopen(req, timeout=600) as r:
            txt = r.read()
            return r.headers, json.loads(txt) if txt else {}
    except urllib.error.HTTPError as e:
        try:
            det = json.loads(e.read())
            err = det.get('error')
            motivo = err.get('message') if isinstance(err, dict) else f"{err}: {det.get('error_description', '')}"
        except Exception:
            motivo = ''
        raise Falha(f'HTTP {e.code} {motivo}'.strip()) from None
    except urllib.error.URLError as e:
        raise Falha(f'sem conexão: {e.reason}') from None


def acesso(refresh):
    dados = urllib.parse.urlencode({
        'client_id': os.environ['YT_CLIENT_ID'].strip(), 'client_secret': os.environ['YT_CLIENT_SECRET'].strip(),
        'refresh_token': refresh.strip(), 'grant_type': 'refresh_token'}).encode()
    _, r = http('POST', TOKEN, dados, {'Content-Type': 'application/x-www-form-urlencoded'}, cru=True)
    return {'Authorization': 'Bearer ' + r['access_token']}


def canal_do_token(auth):
    _, r = http('GET', f'{API}/youtube/v3/channels?part=snippet,contentDetails&mine=true', cab=auth)
    if not r.get('items'):
        raise Falha('a conta autorizada não tem canal')
    c = r['items'][0]
    return c['id'], c['snippet']['title'], c['contentDetails']['relatedPlaylists']['uploads']


def recentes(auth, playlist):
    try:
        _, r = http('GET', f'{API}/youtube/v3/playlistItems?part=snippet,contentDetails&maxResults=50&playlistId={playlist}', cab=auth)
    except Falha as e:
        if 'HTTP 404' in str(e):
            return {}
        raise
    return {i['snippet']['title'].strip(): i['contentDetails']['videoId'] for i in r.get('items', [])}


def quando(item):
    d = dt.datetime.fromisoformat(item['quando'])
    if d.tzinfo is None:
        raise Falha('"quando" sem fuso; use -03:00')
    return d.astimezone(dt.timezone.utc)


def validar(item):
    for k in ('canal', 'arquivo', 'titulo', 'descricao', 'quando'):
        if not item.get(k):
            raise Falha(f'falta "{k}"')
    if len(item['titulo']) > 100:
        raise Falha('título com mais de 100 caracteres')
    if len(item['descricao'].encode()) > 5000:
        raise Falha('descrição longa demais')
    if any(c in item['titulo'] + item['descricao'] for c in '<>'):
        raise Falha('título ou descrição com < ou >')
    quando(item)


def arquivo(item):
    a = item['arquivo']
    if a.startswith('https://raw.githubusercontent.com/'):
        alvo = pathlib.Path(tempfile.mkdtemp()) / 'video.mp4'
        urllib.request.urlretrieve(a, alvo)
    else:
        alvo = (RAIZ / a).resolve()
        if RAIZ not in alvo.parents:
            raise Falha('arquivo fora do repositório')
    if not alvo.is_file() or alvo.stat().st_size < 10000:
        raise Falha(f'vídeo não encontrado: {a}')
    if b'ftyp' not in alvo.open('rb').read(16):
        raise Falha('o arquivo não é um MP4')
    return alvo


def enviar(auth, item, caminho, publicar_em, privado):
    status = {'privacyStatus': 'public', 'selfDeclaredMadeForKids': False}
    if privado:
        status['privacyStatus'] = 'private'
    elif publicar_em:
        status.update(privacyStatus='private', publishAt=publicar_em.strftime('%Y-%m-%dT%H:%M:%SZ'))
    corpo = {'snippet': {'title': item['titulo'], 'description': item['descricao'], 'tags': item.get('tags', []),
                         'categoryId': str(item.get('categoria', 20)), 'defaultLanguage': 'pt-BR'}, 'status': status}
    tam = caminho.stat().st_size
    cab, _ = http('POST', f'{API}/upload/youtube/v3/videos?uploadType=resumable&part=snippet,status', corpo,
                  {**auth, 'X-Upload-Content-Type': 'video/mp4', 'X-Upload-Content-Length': str(tam)})
    destino = cab.get('Location')
    if not destino:
        raise Falha('o YouTube não abriu o envio')
    _, r = http('PUT', destino, caminho.read_bytes(), {**auth, 'Content-Type': 'video/mp4'}, cru=True)
    if not r.get('id'):
        raise Falha('envio sem confirmação')
    return r['id']


def comentar(auth, video, texto):
    _, r = http('POST', f'{API}/youtube/v3/commentThreads?part=snippet',
                {'snippet': {'videoId': video, 'topLevelComment': {'snippet': {'textOriginal': texto}}}}, auth)
    return r['id']


def salvar(estado, msg):
    (PASTA / 'estado.json').write_text(json.dumps(estado, ensure_ascii=False, indent=1, sort_keys=True) + '\n')
    if not GIT:
        return
    def g(*a):
        return subprocess.run(['git', *a], cwd=RAIZ, capture_output=True, text=True)
    g('add', 'postador/estado.json')
    if g('diff', '--cached', '--quiet').returncode == 0:
        return
    g('commit', '-m', f'Postador: {msg}')
    for n in range(5):
        if g('push', 'origin', 'HEAD:main').returncode == 0:
            return
        g('pull', '--rebase', 'origin', 'main')
        time.sleep(2 + n * 3)
    raise SystemExit('Não consegui gravar o estado no GitHub. Parei para não repetir vídeo.')


def testar(nome, cfg):
    c = cfg['canais'][nome]
    auth = acesso(os.environ[c['secret']])
    cid, titulo, _ = canal_do_token(auth)
    print(f'Canal autorizado: {titulo} ({cid})')
    if c['channel_id'] and cid != c['channel_id']:
        raise SystemExit(f"Canal errado: esperado {c['nome']} ({c['channel_id']}).")
    item = {'titulo': 'Teste do postador (pode apagar)', 'descricao': 'Teste privado do postador.'}
    vid = enviar(auth, item, PASTA / 'teste.mp4', None, True)
    print(f'TESTE OK. Vídeo privado: https://studio.youtube.com/video/{vid}/edit')


def main():
    cfg = json.loads((PASTA / 'config.json').read_text())
    faltam = [k for k in ('YT_CLIENT_ID', 'YT_CLIENT_SECRET') if not os.environ.get(k, '').strip()]
    alvo = os.environ.get('TESTE', '').strip()
    if alvo:
        faltam += [cfg['canais'][alvo]['secret']] if not os.environ.get(cfg['canais'][alvo]['secret'], '').strip() else []
        if faltam:
            raise SystemExit('Faltam segredos no GitHub: ' + ', '.join(faltam))
        return testar(alvo, cfg)
    if faltam or not any(c['ligado'] for c in cfg['canais'].values()):
        print('Postador desligado ou sem segredos. Nada a fazer.')
        return
    estado = json.loads((PASTA / 'estado.json').read_text())
    fila = []
    for f in sorted((PASTA / 'fila').glob('*.json')):
        try:
            item = json.loads(f.read_text())
            validar(item)
            fila.append((quando(item), f.stem, item))
        except (Falha, ValueError) as e:
            print(f'::warning::{f.name}: {e}')
    fila.sort(key=lambda x: x[0])
    erros = 0
    for nome, c in cfg['canais'].items():
        if not c['ligado']:
            continue
        if not os.environ.get(c['secret'], '').strip() or not c['channel_id']:
            print(f'::warning::{nome}: falta o segredo {c["secret"]} ou o channel_id')
            continue
        meus = [(q, k, i) for q, k, i in fila if i['canal'] == nome]
        enviar_ja = [x for x in meus if x[1] not in estado and x[0] - AGORA <= ANTECEDENCIA]
        falta_com = [x for x in meus if x[2].get('comentario') and estado.get(x[1], {}).get('id')
                     and not estado[x[1]].get('comentario') and estado[x[1]].get('tentativas_comentario', 0) < 5
                     and dt.datetime.fromisoformat(estado[x[1]]['publica_em']) + dt.timedelta(minutes=3) <= AGORA]
        travados = [k for _, k, _ in meus if estado.get(k, {}).get('situacao') == 'enviando']
        if not enviar_ja and not falta_com and not travados:
            continue
        try:
            auth = acesso(os.environ[c['secret']])
            cid, titulo, lista = canal_do_token(auth)
            if cid != c['channel_id']:
                raise Falha(f'canal errado: o token é de {titulo}')
            existentes = recentes(auth, lista)
        except Falha as e:
            print(f'::error::{nome}: {e}')
            erros += 1
            continue
        for q, k, item in meus:
            if k in travados:
                vid = existentes.get(item['titulo'].strip())
                estado[k].update(situacao='enviado', id=vid) if vid else estado[k].update(situacao='conferir')
                salvar(estado, f'confere {k}')
                if not vid:
                    print(f'::error::{k}: envio interrompido; confira no YouTube Studio')
                    erros += 1
        for q, k, item in enviar_ja:
            vizinhos = [dt.datetime.fromisoformat(e['publica_em']) for e in estado.values()
                        if e['canal'] == nome and e['situacao'] in ('enviado', 'enviando')]
            pub = max(q, AGORA)
            if AGORA - q > ATRASO_MAX:
                print(f'::warning::{k}: passou mais de 24 h do horário; mude o "quando"')
                continue
            if sum(abs(pub - v) < dt.timedelta(hours=23, minutes=30) and v <= pub for v in vizinhos) >= c['max_24h']:
                print(f'{k}: limite de {c["max_24h"]} em 24 h; fica para depois')
                continue
            if item['titulo'].strip() in existentes:
                estado[k] = {'canal': nome, 'situacao': 'enviado', 'id': existentes[item['titulo'].strip()],
                             'publica_em': pub.isoformat(), 'nota': 'já estava no canal'}
                salvar(estado, f'{k} já estava no canal')
                continue
            try:
                caminho = arquivo(item)
            except (Falha, OSError) as e:
                print(f'::error::{k}: {e}')
                erros += 1
                continue
            futuro = q if q - AGORA > dt.timedelta(minutes=15) else None
            estado[k] = {'canal': nome, 'situacao': 'enviando', 'publica_em': pub.isoformat()}
            salvar(estado, f'enviando {k}')
            try:
                vid = enviar(auth, item, caminho, futuro, False)
            except Falha as e:
                estado[k].update(situacao='erro', motivo=str(e)[:200])
                salvar(estado, f'erro em {k}')
                print(f'::error::{k}: {e}')
                erros += 1
                break
            estado[k].update(situacao='enviado', id=vid)
            salvar(estado, f'{k} enviado')
            print(f'{k}: https://www.youtube.com/watch?v={vid} para {pub.isoformat()}')
        for q, k, item in falta_com:
            try:
                estado[k]['comentario'] = comentar(auth, estado[k]['id'], item['comentario'])
                print(f'{k}: comentário publicado')
            except Falha as e:
                estado[k]['tentativas_comentario'] = estado[k].get('tentativas_comentario', 0) + 1
                print(f'::warning::{k}: comentário não saiu: {e}')
            salvar(estado, f'comentário de {k}')
    if erros:
        sys.exit(1)


if __name__ == '__main__':
    try:
        main()
    except Falha as e:
        raise SystemExit(f'Falhou: {e}')
