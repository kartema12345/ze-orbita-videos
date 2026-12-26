# junta as partes com o som e recomprime para ficar abaixo de 50 MB (rodar dentro de gerador/)
ffmpeg -y -v error -i v22/mix.wav -af "loudnorm=I=-14:TP=-2:LRA=9,aresample=44100,alimiter=limit=0.58:level=0" -c:a aac -b:a 192k v22/a.m4a
ffmpeg -y -v error -i v22/a.mp4 -i v22/b.mp4 -i v22/a.m4a -filter_complex "[0:v][1:v]concat=n=2:v=1,fps=24[v]" -map "[v]" -map 2:a -c:v libx264 -preset medium -b:v 4500k -maxrate 7000k -bufsize 12000k -pix_fmt yuv420p -c:a copy -movflags +faststart ../videos/ze_orbita_22_jupiter_no_lugar_da_lua.mp4
