# junta com o som e recomprime (rodar dentro de gerador/): bash v32/junta.sh saida.mp4
# a.mp4 = quadros 0-778, b.mp4 = 778-1556; c1 (708-840) e c2 (1068-1202) sao trechos refeitos.
# Se a.mp4 e b.mp4 forem gerados de novo com o codigo atual, bastam os dois: concat=n=2.
ffmpeg -y -v error -i v32/mix.wav -af "loudnorm=I=-14:TP=-2:LRA=9,aresample=44100,alimiter=limit=0.58:level=0" -c:a aac -b:a 192k v32/a.m4a
t() { echo "trim=start_frame=$1:end_frame=$2,setpts=PTS-STARTPTS"; }
ffmpeg -y -v error -i v32/a.mp4 -i v32/b.mp4 -i v32/c1.mp4 -i v32/c2.mp4 -i v32/a.m4a -filter_complex "[1:v]split=2[c][d];[0:v]$(t 0 708)[p1];[c]$(t 62 290)[p3];[d]$(t 424 778)[p5];[p1][2:v][p3][3:v][p5]concat=n=5:v=1,fps=24[v]" -map "[v]" -map 4:a -c:v libx264 -preset medium -b:v 4500k -maxrate 7000k -bufsize 12000k -pix_fmt yuv420p -c:a copy -movflags +faststart ../videos/$1
