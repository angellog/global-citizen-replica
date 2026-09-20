#!/bin/bash
export PATH="/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin"
cd "/Users/AngeloKiin/Documents/FeetBit Files/global_citizen_invest/global-citizen-replica"
NODE_OPTIONS="--max-old-space-size=512" node ./node_modules/.bin/vite --host :: --port 8080 &
sleep 3
caddy run --config Caddyfile
