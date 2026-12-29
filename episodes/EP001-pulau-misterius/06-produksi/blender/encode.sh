#!/bin/bash
set -eu
ffmpeg -v error -y -framerate 30 -start_number 1 -i frames/%04d.ppm -i Pilot_Mix.wav -map 0:v -map 1:a -t 22 -vf "gblur=sigma=0.57,eq=contrast=1.04:saturation=1.055,fade=in:st=0:d=0.23,fade=out:st=21.72:d=0.28,subtitles=Pilot.srt:force_style='FontName=Open Sans ExtraBold,FontSize=17,Outline=1.55,Shadow=0.7,MarginV=18,Alignment=2,Bold=1',format=yuv420p" -c:v libx264 -threads 6 -preset veryfast -crf 15 -c:a aac -b:a 192k -movflags +faststart Pilot_Pulau_Misterius.mp4
