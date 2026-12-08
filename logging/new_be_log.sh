#!/bin/bash
DAY=$(date +%F)
OUT=/var/log/gpuscout/be-$DAY.log

mkdir -p /var/log/gpuscout
echo "===== GPUscout be_log - $DAY =====" > "$OUT"

echo "----- API output -----" >> "$OUT"
journalctl -u graphic-scouts-api --since today --no-pager >> "$OUT" 2>&1

echo "----- Firewall (UFW) -----" >> "$OUT"
grep -A6 "$(date +'%b %e')" /var/log/backend_ufw.log >> "$OUT" 2>/dev/null

chmod 640 "$OUT"
chgrp adm "$OUT"
