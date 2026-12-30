#!/bin/sh
# Restores a dump into the empty database named by the second argument.
# Usage: restore.sh /backups/<file>.dump <database>
set -eu
createdb "$2"
pg_restore --exit-on-error --single-transaction --no-owner --dbname="$2" "$1"
