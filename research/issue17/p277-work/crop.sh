#!/bin/bash
# crop.sh <src.jpg> <x> <y> <w> <h> <scale%> <out.png> — oznaka z imenom datoteke
magick "$1" -crop "$4x$5+$2+$3" +repage -resize "$6%" \
  -gravity north -background '#000000' -splice 0x36 \
  -fill yellow -pointsize 28 -annotate +0+4 "$7" \
  "research/issue17/p277-work/$7" 2>/dev/null
