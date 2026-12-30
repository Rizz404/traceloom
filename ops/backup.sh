#!/bin/sh
# Writes one database dump to /backups and removes dumps older than 14 days.
set -eu
umask 077
file="/backups/traceloom-$(date -u +%Y%m%dT%H%M%SZ).dump"
# A dump that stops halfway keeps its .part name, so it is never mistaken for a backup.
pg_dump --format=custom --file="$file.part"
mv "$file.part" "$file"
find /backups -name 'traceloom-*.dump*' -mtime +13 -delete
echo "$file"
