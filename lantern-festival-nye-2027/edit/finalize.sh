#!/bin/bash
# Mux final video + audio for social delivery (2-pass ~11 Mbps), WhatsApp 720p copy, cover image.
set -e
S=/tmp/claude-0/s/672852073575/scratchpad
O=$S/edit/out
D=/home/user/Projects/lantern-festival-nye-2027
X264="-c:v libx264 -preset slow -b:v 11M -maxrate 14M -bufsize 22M -profile:v high -level 4.1 -pix_fmt yuv420p -g 60 -bf 2"
ffmpeg -v error -y -i $O/video_nosound.mp4 $X264 -pass 1 -passlogfile $O/p1 -an -f mp4 /dev/null
ffmpeg -v error -y -i $O/video_nosound.mp4 -i $O/audio_mix.wav -map 0:v -map 1:a $X264 -pass 2 -passlogfile $O/p1 \
  -c:a aac -b:a 192k -ar 48000 -movflags +faststart -shortest \
  -metadata title="Lantern Festival NYE 2027 - Vrindavana Nature Trails" $D/LanternFestival_NYE2027_Reel_9x16.mp4
ffmpeg -v error -y -i $O/video_nosound.mp4 -i $O/audio_mix.wav -map 0:v -map 1:a -vf "scale=720:1280:flags=lanczos" \
  -c:v libx264 -preset slow -b:v 2300k -maxrate 3000k -bufsize 4600k -profile:v high -pix_fmt yuv420p -g 60 \
  -c:a aac -b:a 128k -ar 44100 -movflags +faststart -shortest $D/LanternFestival_NYE2027_WhatsApp_720p.mp4
ffmpeg -v error -y -ss 10.6 -i $O/video_nosound.mp4 -frames:v 1 -q:v 2 $D/cover_9x16.jpg
ls -la $D
for f in $D/*.mp4; do ffprobe -v error -show_entries format=duration,size,bit_rate -of compact $f; done
echo FINALIZED
