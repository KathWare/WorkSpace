#!/usr/bin/env bash
set -euo pipefail
# Requiere ImageMagick. Los PNG generados se incluyen en el repositorio.
project="$(cd "$(dirname "$0")/.." && pwd)"
logo="$project/../assets/kathware-workspace-logo.png"
res="$project/android/app/src/main/res"
for density in mdpi hdpi xhdpi xxhdpi xxxhdpi; do
  case "$density" in
    mdpi) size=48; adaptive=108;;
    hdpi) size=72; adaptive=162;;
    xhdpi) size=96; adaptive=216;;
    xxhdpi) size=144; adaptive=324;;
    xxxhdpi) size=192; adaptive=432;;
  esac
  dir="$res/mipmap-$density"
  mkdir -p "$dir"
  magick "$logo" -resize "${size}x${size}" "$dir/ic_launcher.png"
  radius=$((size / 2))
  magick "$dir/ic_launcher.png" \( -size "${size}x${size}" xc:none -fill white -draw "circle $radius,$radius $radius,0" \) -compose CopyOpacity -composite "$dir/ic_launcher_round.png"
  inner=$((adaptive * 72 / 100))
  magick "$logo" -resize "${inner}x${inner}" -fuzz 3% -transparent '#00032D' -gravity center -background none -extent "${adaptive}x${adaptive}" "$dir/ic_launcher_foreground.png"
done
