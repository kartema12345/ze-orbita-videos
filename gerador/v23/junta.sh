# junta as partes com o som e recomprime (rodar dentro de gerador/). bash v23/junta.sh a b '' saida.mp4 | bash v23/junta.sh ca cb c saida_curto.mp4
ffmpeg -y -v error -i v23/mix$3.wav -af "loudnorm=I=-14:TP=-2:LRA=9,aresample=44100,alimiter=limit=0.58:level=0" -c:a aac -b:a 192k v23/a$3.m4a
ffmpeg -y -v error -i v23/$1.mp4 -i v23/$2.mp4 -i v23/a$3.m4a -filter_complex "[0:v][1:v]concat=n=2:v=1,fps=24[v]" -map "[v]" -map 2:a -c:v libx264 -preset medium -b:v 4500k -maxrate 7000k -bufsize 12000k -pix_fmt yuv420p -c:a copy -movflags +faststart ../videos/$4
