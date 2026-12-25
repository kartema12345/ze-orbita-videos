# c.mp4 = quadros 0 a 131 refeitos (fogo mais nitido); se gerar tudo de novo, usar so a.mp4 e b.mp4
# junta as partes com o som e recomprime para ficar abaixo de 50 MB (rodar dentro de gerador/)
ffmpeg -y -v error -i v18/mix.wav -af "loudnorm=I=-14:TP=-2:LRA=9,aresample=44100,alimiter=limit=0.74:level=0" -c:a aac -b:a 192k v18/a.m4a
ffmpeg -y -v error -i v18/c.mp4 -i v18/a.mp4 -i v18/b.mp4 -i v18/a.m4a -filter_complex "[1:v]trim=start_frame=132,setpts=PTS-STARTPTS[a];[0:v][a][2:v]concat=n=3:v=1,fps=24[v]" -map "[v]" -map 3:a -c:v libx264 -preset medium -b:v 4500k -maxrate 7000k -bufsize 12000k -pix_fmt yuv420p -c:a copy -movflags +faststart ../videos/ze_orbita_18_todos_os_presentes_em_uma_noite.mp4
