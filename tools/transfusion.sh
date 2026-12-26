#!/bin/sh
# Brings fresh Blood in: puts the compiler this folder is pinned to into the folder named, and prints where it is.
set -eu
version=0.0.21
case "$(uname -m)" in
  x86_64) kind=linux-x86_64 want=d04da5052614a835d88a8b8f8e6a49d1a0351bdb8d20b0428f71d397247ab53c ;;
  aarch64) kind=linux-arm64 want=6b64e1616218c160e4d42788cf559bff881f454b457e60e7df96f60ffa298870 ;;
  *) echo "No matching blood type for $(uname -m)" >&2; exit 1 ;;
esac
home="${1:?where to}/blood-$version-$kind"
if [ ! -x "$home/blood" ]; then
  mkdir -p "$home"
  curl -fsSL --retry 3 "https://github.com/anomalyco/blood/releases/download/v$version/blood-$version-$kind.tar.gz" -o "$home/bag.tar.gz"
  # Tested before it goes anywhere near the patient.
  echo "$want  $home/bag.tar.gz" | sha256sum -c - >&2
  tar -xzf "$home/bag.tar.gz" -C "$home"
fi
echo "$home"
