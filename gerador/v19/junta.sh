# junta as partes com o som e recomprime para ficar abaixo de 50 MB (rodar dentro de gerador/)
# c.mp4 = quadros 604 a 664 refeitos (pedestal do Zé mini); se gerar tudo de novo, usar so a.mp4 e b.mp4
ffmpeg -y -v error -i v19/mix.wav -af "loudnorm=I=-14:TP=-2:LRA=9,aresample=44100,alimiter=limit=0.63:level=0" -c:a aac -b:a 192k v19/a.m4a
ffmpeg -y -v error -i v19/a.mp4 -i v19/c.mp4 -i v19/b.mp4 -i v19/a.m4a -filter_complex "[0:v]split[p][q];[p]trim=end_frame=604[a];[q]trim=start_frame=664,setpts=PTS-STARTPTS[d];[a][1:v][d][2:v]concat=n=4:v=1,fps=24[v]" -map "[v]" -map 3:a -c:v libx264 -preset medium -b:v 4500k -maxrate 7000k -bufsize 12000k -pix_fmt yuv420p -c:a copy -movflags +faststart ../videos/ze_orbita_19_grito_em_cada_planeta.mp4
