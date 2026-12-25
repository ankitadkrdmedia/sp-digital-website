#!/data/user/0/ai.antigem/files/usr/bin/sh
cd /data/user/0/ai.antigem/files/home/projects/sp-digital-website
exec python3 -m http.server 3001 --directory out --bind 0.0.0.0
