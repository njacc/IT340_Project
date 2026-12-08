#!/bin/bash
DAY=$(date +%F)
OUT=/var/log/gpuscout/db-$DAY.log

mkdir -p /var/log/gpuscout
echo "===== GPUscout db_log - $DAY =====" > "$OUT"

jq -R -r --arg day "$DAY" '
  fromjson?
  | select((.t["$date"] // "") | startswith($day))
  | select(.c == "ACCESS" or .c == "NETWORK" or .s == "W" or .s == "E" or .s == "F")
  | "Time = \(.t["$date"])\nComponent = \(.c)\nEvent = \(.msg)\nDetails = \((.attr // {}) | tojson)\n"
' /var/log/mongodb/mongod.log >> "$OUT"

chmod 640 "$OUT"
chgrp adm "$OUT"
