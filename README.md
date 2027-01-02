# Zé Órbita

Canal de ciência e espaço em vídeos curtos: um astronauta azarado testa perguntas impossíveis, com humor e fatos conferidos.

## Pastas

- `modelo3d/`: modelo 3D do Zé. Gerar imagem: `python3 ze_render.py 1 saida.png`
- `marca/`: foto de perfil e capa do YouTube
- `videos/`: vídeos prontos para publicar

## Situação em 21/12/2026

- Vídeo 1 pronto e publicado. Zé e Nina aprovados.
- Voz planejada: Kokoro em português.
- Meta: 5 vídeos por dia, de 61 a 70 segundos. Começar com 10 prontos.
- Horários: 8:50, 11:50, 14:50, 18:50 e 21:50 (Brasília).
- Quadros: Mito ou verdade?, E se...?, Qual é maior?, Quanto tempo você sobrevive?, Aconteceu de verdade.
- Roteiros: 5 prontos no documento "Zé Órbita: kit do canal".

Este repositório é público. Não guardar senhas, chaves ou dados pessoais.

## Gerador (atualizado em 21/12/2026)

`gerador/v1/` gera o vídeo 1, "E se o Sol sumisse agora?" (62 s, 1080x1920, 24 quadros/s). Rodar dentro de `gerador/`:

1. `npm i` e `pip install kokoro-onnx soundfile scipy playwright`; modelos da voz em `/home/claude/tts/`
2. `python3 v1/voz.py` grava as falas e os tempos; `python3 v1/som.py` cria trilha e efeitos
3. `python3 -m http.server 8799` e `python3 v1/render.py still` para prévias, `seg INICIO FIM saida.mp4` para o vídeo (cerca de 9 minutos em dois processos)

O vídeo 1 foi publicado em 21/12/2026. Regras, fila e histórico: `PAUTA.md`.

`gerador/v2/` gera o vídeo 2, "E se você respirasse em cada planeta?" (71 s). Mesmos comandos, trocando `v1` por `v2`; `v2/capa.py` gera a capa.

`gerador/v3/` gera o vídeo 3, "E se um buraco negro passasse aqui perto?" (72 s). Mesmos comandos, trocando `v1` por `v3`; `v3/capa.py` gera a capa.

`gerador/v4/` gera o vídeo 4, "E se você fritasse um ovo em cada planeta?" (73 s). Mesmos comandos, trocando `v1` por `v4`; `v4/capa.py` gera a capa e `v4/chk.py` confere as cenas.

`gerador/v5/` gera o vídeo 5, "E se todos os humanos sumissem hoje?" (70 s). Mesmos comandos, trocando `v1` por `v5`; `v5/capa.py` gera a capa e `v5/chk.py` confere as cenas.

`gerador/v6/` gera o vídeo 6, "E se você caísse num buraco que atravessa a Terra?" (73 s). Mesmos comandos, trocando `v1` por `v6`; `v6/capa.py` gera a capa e `v6/chk.py` confere as cenas.

`gerador/v7/` gera o vídeo 7, "Dá pra voar de avião em outros planetas?" (74 s). Mesmos comandos, trocando `v1` por `v7`; `v7/capa.py` gera a capa e `v7/chk.py` confere as cenas.

`gerador/v8/` gera o vídeo 8, "E se a Lua sumisse?" (75 s). Mesmos comandos, trocando `v1` por `v8`; `v8/capa.py` gera a capa e `v8/chk.py` confere as cenas.

`gerador/v9/` gera o vídeo 9, "E se a Terra parasse de girar?" (75 s). Mesmos comandos, trocando `v1` por `v9`; `v9/capa.py` gera a capa, `v9/chk.py` confere as cenas e `v9/junta.sh` junta as partes com o som.

`gerador/v10/` gera o vídeo 10, "Como chove em cada planeta?" (75 s). Mesmos comandos, trocando `v1` por `v10`; `v10/capa.py` gera a capa, `v10/chk.py` confere as cenas e `v10/junta.sh` junta as partes com o som.

`gerador/v11/` gera o vídeo 11, "Quanto dura um dia em cada planeta?" (74 s). Mesmos comandos, trocando `v1` por `v11`; `v11/capa.py` gera a capa, `v11/chk.py` confere as cenas e `v11/junta.sh` junta as partes com o som.

`gerador/v12/` gera o vídeo 12, "E se o asteroide dos dinossauros caísse hoje?" (75 s). Mesmos comandos, trocando `v1` por `v12`; `v12/capa.py` gera a capa, `v12/chk.py` confere as cenas e `v12/junta.sh` junta as partes com o som.

`gerador/v13/` gera o vídeo 13, "E se você saísse da nave sem traje?" (75 s). Mesmos comandos, trocando `v1` por `v13`; antes, `v13/build.py` monta o `main.js` a partir de `v13/cenas.js`. `v13/capa.py` gera a capa, `v13/chk.py` confere as cenas e `v13/junta.sh` junta as partes com o som.

`gerador/v14/` gera o vídeo 14, "Quantos anos você teria em cada planeta?" (74 s). Mesmos comandos, trocando `v1` por `v14`; antes, `v14/build.py` monta o `main.js` a partir de `v14/cenas.js`. `v14/capa.py` gera a capa, `v14/chk.py` confere as cenas e `v14/junta.sh` junta as partes com o som.

`gerador/v15/` gera o vídeo 15, "E se você jogasse bola em cada planeta?" (71 s). Mesmos comandos, trocando `v1` por `v15`; antes, `v15/build.py` monta o `main.js` a partir de `v15/cenas.js`. `v15/capa.py` gera a capa, `v15/chk.py` confere as cenas e `v15/junta.sh` junta as partes com o som.

`gerador/v16/` gera o vídeo 16, "E se você caísse num buraco negro?" (74 s). Mesmos comandos, trocando `v1` por `v16`; antes, `v16/build.py` monta o `main.js` a partir de `v16/cenas.js`. `v16/capa.py` gera a capa, `v16/chk.py` confere as cenas e `v16/junta.sh` junta as partes com o som.

`gerador/v17/` gera o vídeo 17, "Como seria o Natal em cada planeta?" (75 s). Mesmos comandos, trocando `v1` por `v17`; antes, `v17/build.py` monta o `main.js` a partir de `v17/cenas.js`. `v17/capa.py` gera a capa, `v17/chk.py` confere as cenas e `v17/junta.sh` junta as partes com o som.

`gerador/v18/` gera o vídeo 18, "E se você entregasse todos os presentes do Natal em uma noite?" (69 s). Mesmos comandos, trocando `v1` por `v18`; antes, `v18/build.py` monta o `main.js` a partir de `v18/cenas.js` e das peças do `v17`. `v18/capa.py` gera a capa, `v18/chk.py` confere as cenas e `v18/junta.sh` junta as partes com o som.

`gerador/v19/` gera o vídeo 19, "E se você desse um grito em cada planeta?" (69 s). Mesmos comandos, trocando `v1` por `v19`; antes, `v19/build.py` monta o `main.js` a partir de `v19/cenas.js` e de peças do `v14`, `v17` e `v18`. `v19/capa.py` gera a capa, `v19/chk.py` confere as cenas e `v19/junta.sh` junta as partes com o som.

`gerador/v20/` gera o vídeo 20, "E se você pegasse uma colher de estrela de nêutrons?" (65 s). Mesmos comandos, trocando `v1` por `v20`; antes, `v20/build.py` monta o `main.js` a partir de `v20/cenas.js` e da base do `v19`. `v20/capa.py` gera a capa, `v20/chk.py` confere as cenas e `v20/junta.sh` junta as partes com o som.

`gerador/v21/` gera o vídeo 21, "E se você tomasse banho no espaço?" (66 s). Mesmos comandos, trocando `v1` por `v21`; antes, `v21/build.py` monta o `main.js` a partir de `v21/cenas.js` e da base do `v19`. `v21/capa.py` gera a capa, `v21/chk.py` confere as cenas e `v21/junta.sh` junta as partes com o som.

`gerador/v22/` gera o vídeo 22, "E se Júpiter ficasse no lugar da Lua?" (70 s). Mesmos comandos, trocando `v1` por `v22`; antes, `v22/build.py` monta o `main.js` a partir de `v22/cenas.js` e da base do `v21`. `v22/capa.py` gera a capa, `v22/chk.py` confere as cenas e `v22/junta.sh` junta as partes com o som.

`gerador/v23/` gera o vídeo 23, "E se você soltasse pipa em cada planeta?" (68 s), e a versão curta do YouTube (26 s). Mesmos comandos, trocando `v1` por `v23`; antes, `v23/build.py` monta o `main.js` a partir de `v23/cenas.js` e da base do `v21`. Versão curta: `voz.py c`, `som.py c` e `CV=c` antes de `render.py` e `chk.py`. `v23/capa.py` gera a capa e `v23/junta.sh` junta as partes com o som (uso no topo do arquivo).

`gerador/v24/` gera o vídeo 24, "E se você fosse a pé até a Lua?" (73 s). Mesmos comandos, trocando `v1` por `v24`; antes, `v24/build.py` monta o `main.js` a partir de `v24/cenas.js`, da base do `v21` e da barba do `v11`. `v24/capa.py` gera a capa, `v24/chk.py` confere as cenas e `bash v24/junta.sh a b '' saida.mp4` junta as partes com o som.

`gerador/v25/` gera o vídeo 25, "E se a Terra tivesse o dobro do tamanho?" (70 s). Mesmos comandos, trocando `v1` por `v25`; antes, `v25/build.py` monta o `main.js` a partir de `v25/cenas.js`, da base do `v21` e de peças do `v24` e do `v22`. `v25/capa.py` gera a capa, `v25/chk.py` confere as cenas e `bash v25/junta.sh a b '' saida.mp4` junta as partes com o som.

`gerador/v26/` gera o vídeo 26, "E se você descesse um tobogã em cada planeta?" (71 s). Mesmos comandos, trocando `v1` por `v26`; antes, `v26/build.py` monta o `main.js` a partir de `v26/cenas.js`, da base do `v21` e de peças do `v24` e do `v25`. `v26/capa.py` gera a capa, `v26/chk.py` confere as cenas e `bash v26/junta.sh a b '' saida.mp4` junta as partes com o som.

`gerador/v27/` gera o vídeo 27, "E se a Terra fosse lisa como bola de bilhar?" (73 s). Mesmos comandos, trocando `v1` por `v27`; antes, `v27/build.py` monta o `main.js` a partir de `v27/cenas.js`, da base do `v21` e de peças do `v22`, `v24` e `v25`. `v27/capa.py` gera a capa, `v27/chk.py` confere as cenas e `v27/junta.sh` junta as partes com o som (neste vídeo, também troca dois trechos refeitos: ver o topo do arquivo).

`gerador/v28/` gera o vídeo 28, "E se você largasse uma bola de boliche do espaço?" (69 s), e a versão curta do YouTube (28 s). Mesmos comandos, trocando `v1` por `v28`; antes, `v28/build.py` monta o `main.js` a partir de `v28/cenas.js`, da base do `v21` e de peças do `v24`. Versão curta: `voz.py c`, `som.py c` e `CV=c` antes de `render.py` e `chk.py`. `v28/capa.py` gera a capa e `v28/junta.sh` junta as partes com o som.

`gerador/v29/` gera o vídeo 29, "Quantos Plutões cabem no maior buraco negro?" (64 s). Mesmos comandos, trocando `v1` por `v29`; antes, `v29/build.py` monta o `main.js` a partir de `v29/cenas.js`, da base do `v21` e de peças do `v11`, `v16` e `v24`. `v29/capa.py` gera a capa, `v29/chk.py` confere as cenas e `bash v29/junta.sh a b '' saida.mp4` junta as partes com o som.

`gerador/v30/` gera o vídeo 30, "E se você pulasse corda em cada planeta?" (64 s), e a versão curta do YouTube (25 s). Mesmos comandos, trocando `v1` por `v30`; antes, `v30/build.py` monta o `main.js` a partir de `v30/cenas.js`, da base e da sala do `v21` e de peças do `v24` e do `v15`. Versão curta: `voz.py c`, `som.py c` e `CV=c` antes de `render.py` e `chk.py`. `v30/capa.py` gera a capa e `v30/junta.sh` junta as partes com o som.


`gerador/v31/` gera o vídeo 31, "E se Saturno ficasse no lugar da Lua?" (64 s). Mesmos comandos, trocando `v1` por `v31`; antes, `v31/build.py` monta o `main.js` a partir de `v31/cenas.js`, da base do `v21` e de peças do `v24`. `v31/capa.py` gera a capa, `v31/chk.py` confere as cenas e `bash v31/junta.sh saida.mp4` junta as partes com o som (neste vídeo, também troca três trechos refeitos: ver o topo do arquivo).

`gerador/v32/` gera o vídeo 32, "Qual planeta você apagaria?" (65 s). Mesmos comandos, trocando `v1` por `v32`; antes, `v32/build.py` monta o `main.js` a partir de `v32/cenas.js`, da base do `v21` e de peças do `v24`. `v32/capa.py` gera a capa, `v32/chk.py` confere as cenas e `bash v32/junta.sh saida.mp4` junta as partes com o som (neste vídeo, também troca dois trechos refeitos: ver o topo do arquivo).

`gerador/v33/` gera o vídeo 33, "E se você escovasse os dentes no espaço?" (62 s), e a versão curta do YouTube (26,5 s). Mesmos comandos, trocando `v1` por `v33`; antes, `v33/build.py` monta o `main.js` a partir de `v33/cenas.js`, da base e da sala do `v21` e de peças do `v24` e do `v15`. Versão curta: `voz.py c`, `som.py c` e `CV=c` antes de `render.py` e `chk.py`. `v33/capa.py` gera a capa e `v33/junta.sh` junta as partes com o som (neste vídeo, também troca a cena "foguete", refeita: uso no topo do arquivo).


`gerador/v34/` gera o vídeo 34, "E se você abrisse um refrigerante no espaço?" (64 s). Mesmos comandos, trocando `v1` por `v34`; antes, `v34/build.py` monta o `main.js` a partir de `v34/cenas.js`, da base do `v33` e do sanduíche do `v29`. `v34/capa.py` gera a capa, `v34/chk.py` confere as cenas e `v34/junta.sh` junta as partes com o som (neste vídeo, também troca as cenas "sanduba" e "truque", refeitas: uso no topo do arquivo).


`gerador/v35/` gera o vídeo 35, "E se você tentasse se bronzear em cada planeta?" (62 s). Mesmos comandos, trocando `v1` por `v35`; antes, `v35/build.py` monta o `main.js` a partir de `v35/cenas.js` e da base do `v34`. `v35/capa.py` gera a capa, `v35/chk.py` confere as cenas e `bash v35/junta.sh a b '' saida.mp4` junta as partes com o som.


`gerador/v36/` gera o vídeo 36, "E se a Terra tivesse duas Luas?" (62 s). Mesmos comandos, trocando `v1` por `v36`; antes, `v36/build.py` monta o `main.js` a partir de `v36/cenas.js`, da base do `v34` e do mar do `v22`. `v36/capa.py` gera a capa, `v36/chk.py` confere as cenas, `v36/simula.py` refaz a simulação das duas Luas e `bash v36/junta.sh a b '' saida.mp4` junta as partes com o som.


`gerador/v37/` gera o vídeo 37, "E se a gravidade sumisse na hora do café?" (66 s). Mesmos comandos, trocando `v1` por `v37`; antes, `v37/build.py` monta o `main.js` a partir de `v37/cenas.js` e da base do `v34`. `v37/capa.py` gera a capa, `v37/chk.py` confere as cenas e `v37/junta.sh` junta as partes com o som (neste vídeo, também troca as cenas "copo" e "dez", refeitas: uso no topo do arquivo).


`gerador/v38/` gera o vídeo 38, "E se uma colher de estrela de nêutrons caísse no mar?" (63 s). Mesmos comandos, trocando `v1` por `v38`; antes, `v38/build.py` monta o `main.js` a partir de `v38/cenas.js`, da base do `v34` e da colher do `v20`. `v38/capa.py` gera a capa, `v38/chk.py` confere as cenas e `bash v38/junta.sh saida.mp4` junta as partes com o som (neste vídeo, também troca a cena "fim", refeita).


`gerador/v39/` gera o vídeo 39, "E se você fosse dormir no espaço?" (63 s). Mesmos comandos, trocando `v1` por `v39`; antes, `v39/build.py` monta o `main.js` a partir de `v39/cenas.js` e da base do `v34`. `v39/capa.py` gera a capa, `v39/chk.py` confere as cenas e `bash v39/junta.sh a b '' saida.mp4` junta as partes com o som.


`gerador/v40/` gera o vídeo 40, "E se a sua nave furasse?" (61 s). Mesmos comandos, trocando `v1` por `v40`; antes, `v40/build.py` monta o `main.js` a partir de `v40/cenas.js` e da base do `v34`. `v40/capa.py` gera a capa, `v40/chk.py` confere as cenas e `bash v40/junta.sh a b '' saida.mp4` junta as partes com o som.


`gerador/v41/` gera o vídeo 41, "E se o sistema solar nunca tivesse existido?" (67 s). Mesmos comandos, trocando `v1` por `v41`; antes, `v41/build.py` monta o `main.js` a partir de `v41/cenas.js` e da base do `v34`. `v41/capa.py` gera a capa, `v41/chk.py` confere as cenas e `bash v41/junta.sh a b '' saida.mp4` junta as partes com o som.


`gerador/v42/` gera o vídeo 42, "E se você soltasse fogos em cada planeta?" (62 s). Mesmos comandos, trocando `v1` por `v42`; antes, `v42/build.py` monta o `main.js` a partir de `v42/cenas.js` e da base do `v34`. `v42/capa.py` gera a capa, `v42/chk.py` confere as cenas e `bash v42/junta.sh a b '' saida.mp4` junta as partes com o som.


`gerador/v43/` gera o vídeo 43, "O que dá para ver DO BRASIL no céu em 2027?" (63 s). Mesmos comandos, trocando `v1` por `v43`; antes, `v43/build.py` monta o `main.js` a partir de `v43/cenas.js` e da base do `v34`. `v43/geo.json` guarda o contorno do Brasil, os continentes e a parte do Sol coberta em cada ponto. `v43/capa.py` gera a capa, `v43/chk.py` confere as cenas e `bash v43/junta.sh a b '' saida.mp4` junta as partes com o som.


`gerador/v44/` gera o vídeo 44, "E se você tivesse que pousar em Marte?" (67 s). Mesmos comandos, trocando `v1` por `v44`; antes, `v44/build.py` monta o `main.js` a partir de `v44/cenas.js` e da base do `v34`. `v44/capa.py` gera a capa, `v44/chk.py` confere as cenas e `bash v44/junta.sh a b '' saida.mp4` junta as partes com o som.


`gerador/v45/` gera o vídeo 45, "E se a Terra chegasse MUITO mais perto do Sol?" (63 s). Mesmos comandos, trocando `v1` por `v45`; antes, `v45/build.py` monta o `main.js` a partir de `v45/cenas.js` e da base do `v34`. `v45/capa.py` gera a capa, `v45/chk.py` confere as cenas e `bash v45/junta.sh a b '' saida.mp4` junta as partes com o som.
