# junta as partes com o som e recomprime para ficar abaixo de 50 MB (rodar dentro de gerador/)
# c.mp4 e a cena 15 (quadros 1147 a 1224) refeita: render.py seg 1147 1224 v14/c.mp4
ffmpeg -y -v error -i v14/mix.wav -af "loudnorm=I=-14:TP=-2:LRA=9,aresample=44100,alimiter=limit=0.74:level=0" -c:a aac -b:a 192k v14/a.m4a
ffmpeg -y -v error -i v14/a.mp4 -i v14/b.mp4 -i v14/c.mp4 -i v14/a.m4a -filter_complex "[1:v]split[p][q];[p]trim=end_frame=255,setpts=PTS-STARTPTS[b1];[q]trim=start_frame=332,setpts=PTS-STARTPTS[b2];[0:v][b1][2:v][b2]concat=n=4:v=1,fps=24[v]" -map "[v]" -map 3:a -c:v libx264 -preset medium -b:v 4500k -maxrate 7000k -bufsize 12000k -pix_fmt yuv420p -c:a copy -movflags +faststart ../videos/ze_orbita_14_quantos_anos_em_cada_planeta.mp4
