#!/bin/sh
# Chụp thumbnail HTML thành PNG 1280x720: scripts/thumb_shot.sh src/brand/thumbs/ep03-c1.html out/brand/Thumb-EP03-C1.png
cd "$(dirname "$0")/.." || exit 1
node_modules/.remotion/chrome-headless-shell/mac-arm64/chrome-headless-shell-mac-arm64/chrome-headless-shell --allow-file-access-from-files --hide-scrollbars --window-size=1280,720 --virtual-time-budget=10000 --screenshot="$PWD/$2" "file://$PWD/$1" 2>&1 | tail -1
