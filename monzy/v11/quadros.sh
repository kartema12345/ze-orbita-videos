#!/bin/sh
# extrai os quadros das gravacoes para f/ e grava nf.json
G=../gravacoes; rm -rf f; mkdir f
x(){ mkdir -p f/$1; ffmpeg -v error -y -ss $3 -i $G/$2.mp4 -t $4 -vf "fps=30,crop=$5" -q:v 1 f/$1/%04d.jpg; }
x voo cidade_charizard 8.3 1.6 374:664:315:0
x char cidade_charizard 10 3.3 374:664:306:0
x tyc cidade_tyranitar 0 2.1 374:664:320:0
x hit luta_dano 2.45 1.6 250:444:470:130
x luta1 luta_dano 1.1 4.5 330:586:430:20
x luta2 luta_dano2 0.4 2 330:586:450:20
x lutat luta_tyranitar 0 2.9 330:586:400:20
x hunt hunt_larvesta 1.2 4 330:586:410:40
x mapa1 mapa 0 0.9 940:685:0:0
x mapa2 mapa 1.5 0.9 940:685:0:0
x ficha ficha 0.45 0.5 622:688:0:0
x ficha2 ficha2 0.4 0.4 622:688:0:0
x merc1 merc_limpo 0 1.4 846:556:0:0
x merc2 merc_limpo 1.5 4 846:556:0:0
x anda cidade_charizard 3.3 2.6 330:586:400:78
x log luta_dano 0.7 3 620:64:0:600
x huntz hunt_larvesta 0.35 0.55 374:664:387:0
x filaz cidade_charizard 6.6 1.6 374:636:388:0
x filal luta_dano 1.2 4.3 330:586:450:0
x solta cidade_charizard 5.6 1.2 330:586:380:78
x painel monzy 0 3.6 200:135:257:608
x monzy monzy 0 3.6 1250:840:0:0
x aviso luta_dano 3.2 1.7 336:58:413:606
cp $G/tela_live_torre.jpg f/live.jpg; cp $G/barra_monzy.jpg f/barra.jpg; cp $G/tela_tyra.jpg f/tyra.jpg; cp $G/tela_mund.jpg f/mund.jpg; cp $G/tela_amad.jpg f/amad.jpg
python3 -c "import os,json;json.dump({d:len(os.listdir('f/'+d)) for d in os.listdir('f') if os.path.isdir('f/'+d)},open('nf.json','w'))"
