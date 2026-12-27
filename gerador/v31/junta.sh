# junta com o som e recomprime (rodar dentro de gerador/): bash v31/junta.sh saida.mp4
# a.mp4 = quadros 0-769, b.mp4 = 769-1539; c1 (517-666), c2 (817-874) e c3 (1347-1448) sao trechos refeitos.
# Se a.mp4 e b.mp4 forem gerados de novo com o codigo atual, bastam os dois: concat=n=2, como no v30.
ffmpeg -y -v error -i v31/mix.wav -af "loudnorm=I=-14:TP=-2:LRA=9,aresample=44100,alimiter=limit=0.58:level=0" -c:a aac -b:a 192k v31/a.m4a
t() { echo "trim=start_frame=$1:end_frame=$2,setpts=PTS-STARTPTS"; }
ffmpeg -y -v error -i v31/a.mp4 -i v31/b.mp4 -i v31/c1.mp4 -i v31/c2.mp4 -i v31/c3.mp4 -i v31/a.m4a -filter_complex "[0:v]split=2[a][b];[1:v]split=3[c][d][e];[a]$(t 0 517)[p1];[b]$(t 666 769)[p3];[c]$(t 0 48)[p4];[d]$(t 105 578)[p6];[e]$(t 679 770)[p8];[p1][2:v][p3][p4][3:v][p6][4:v][p8]concat=n=8:v=1,fps=24[v]" -map "[v]" -map 5:a -c:v libx264 -preset medium -b:v 4500k -maxrate 7000k -bufsize 12000k -pix_fmt yuv420p -c:a copy -movflags +faststart ../videos/$1
