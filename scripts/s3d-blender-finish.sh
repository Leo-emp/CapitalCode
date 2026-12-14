#!/usr/bin/env bash
# ============================================================
# BLENDER BRIDGE, step 3 — assemble the Blender-rendered film.
#   bash scripts/s3d-blender-finish.sh <jobDir> [out=final_blender.mp4]
# Inputs in the job folder:
#   bridge/render/%05d.png   Blender frames (step 2)
#   overlay.webm             captions + HUD on transparent (Remotion, s3dMode=overlay)
#   final.mp4                the existing cut: its mixed audio is reused as-is (same timeline)
# Output: <job>/<out> — 1080x1920 30 fps, h264 CRF 17, the original AAC audio copied.
# ============================================================
set -euo pipefail
J="$1"; OUT="${2:-final_blender.mp4}"
N=$(ls "$J/bridge/render" | grep -c '\.png$')
echo "frames: $N"
ffmpeg -v error -y -framerate 30 -start_number 0 -i "$J/bridge/render/%05d.png" \
  -c:v libvpx -i "$J/overlay.webm" -i "$J/final.mp4" \
  -filter_complex "[0:v]scale=1080:1920,format=rgba[bg];[1:v]format=rgba[ov];[bg][ov]overlay=0:0:shortest=1,format=yuv420p[v]" \
  -map "[v]" -map 2:a -c:v libx264 -preset slow -crf 17 -c:a copy -shortest -movflags +faststart "$J/$OUT"
ffprobe -v error -show_entries format=duration -of csv=p=0 "$J/$OUT"
echo "RESULT_JSON: {\"ok\": true, \"out\": \"$J/$OUT\"}"
