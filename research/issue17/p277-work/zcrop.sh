#!/bin/bash
# zcrop.sh <vhod.jpg> <x> <y> <w> <h> <zoom%> <oznaka> <izhod.png>
magick "$1" -crop ${4}x${5}+${2}+${3} +repage -resize ${6}% -colorspace Gray -normalize -sharpen 0x1 \
  -bordercolor black -border 4 -gravity north -background black -splice 0x22 \
  -pointsize 16 -fill yellow -annotate +0+3 "$7" "$8" 2>/dev/null
identify -format "%f %wx%h\n" "$8"
