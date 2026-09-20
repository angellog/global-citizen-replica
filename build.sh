#!/bin/bash
export PATH="/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin"
cd "/Users/AngeloKiin/Documents/FeetBit Files/global_citizen_invest/global-citizen-replica"
rm -rf dist
NODE_OPTIONS="--max-old-space-size=2048" node ./node_modules/.bin/vite build
