# junta as partes com o som e recomprime (rodar dentro de gerador/): bash v42/junta.sh a b '' saida.mp4
ffmpeg -y -v error -i v42/mix.wav -af "loudnorm=I=-14:TP=-2:LRA=9,aresample=44100,alimiter=limit=0.58:level=0" -c:a aac -b:a 192k v42/a.m4a
ffmpeg -y -v error -i v42/$1.mp4 -i v42/$2.mp4 -i v42/a.m4a -filter_complex "[0:v][1:v]concat=n=2:v=1,fps=24[v]" -map "[v]" -map 2:a -c:v libx264 -preset medium -b:v 4600k -maxrate 7000k -bufsize 12000k -pix_fmt yuv420p -c:a copy -movflags +faststart ../videos/$4
