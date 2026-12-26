#!/bin/sh
# Squeeze the last drop out of every address.
set -eu
for ld in wasm-ld-23 wasm-ld-22 wasm-ld-21 wasm-ld-20 wasm-ld-19 wasm-ld; do
    if command -v "$ld" >/dev/null; then
        exec "$ld" "$@" --allow-undefined --compress-relocations
    fi
done
echo 'The needle needs wasm-ld.' >&2
exit 1
