# junta as partes com o som e recomprime (rodar dentro de gerador/). bash v29/junta.sh a b '' saida.mp4 | bash v29/junta.sh ca cb c saida_curto.mp4
ffmpeg -y -v error -i v29/mix$3.wav -af "loudnorm=I=-14:TP=-2:LRA=9,aresample=44100,alimiter=limit=0.58:level=0" -c:a aac -b:a 192k v29/a$3.m4a
ffmpeg -y -v error -i v29/$1.mp4 -i v29/$2.mp4 -i v29/a$3.m4a -filter_complex "[0:v][1:v]concat=n=2:v=1,fps=24[v]" -map "[v]" -map 2:a -c:v libx264 -preset medium -b:v 4500k -maxrate 7000k -bufsize 12000k -pix_fmt yuv420p -c:a copy -movflags +faststart ../videos/$4
