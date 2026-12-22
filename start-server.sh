#!/bin/sh
# Linux / macOS. Requires Node.js 20 or newer.
cd "$(dirname "$0")" || exit 1
exec node palien-server.mjs "$@"
