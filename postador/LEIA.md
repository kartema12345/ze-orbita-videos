# Postador do YouTube

Roda sozinho no GitHub Actions, sem computador ligado. Envia os vídeos da fila pela API oficial do YouTube e publica o comentário com o link.

## Como funciona

- A cada 30 minutos lê `postador/fila/*.json`. Vídeos das próximas 12 horas sobem já programados; o YouTube publica na hora marcada.
- Depois que o vídeo sai, publica o comentário do canal. Fixar o comentário é manual: a API não tem essa função.
- `config.json`: canais, limite em 24 h e `ligado`. Só posta em canal ligado e com o `channel_id` certo.
- `estado.json`: o que já foi enviado. Não editar. Vídeo com `erro` ou `conferir` não é reenviado sozinho: conferir no YouTube Studio e, para tentar de novo, criar outro arquivo na fila.

## Item da fila

    {
      "canal": "fhaab",
      "arquivo": "monzy/monzy_11.mp4",
      "titulo": "até 100 caracteres, sem < e >",
      "descricao": "texto",
      "comentario": "texto com os links",
      "tags": ["pokeidle"],
      "categoria": 20,
      "quando": "2026-12-26T11:40:00-03:00"
    }

## Segredos (Settings > Secrets and variables > Actions)

`YT_CLIENT_ID`, `YT_CLIENT_SECRET`, `YT_TOKEN_FHAAB`, `YT_TOKEN_NOVELINHAS`. Nunca escrever esses valores no repositório nem no chat: o repositório é público.

## Teste

Actions > Postador YouTube > Run workflow > escolher o canal. Sobe um vídeo privado de 3 segundos e mostra o nome do canal.
