#!/usr/bin/env bash
# Mencetak hash 12 karakter dari isi repo, dipakai sebagai tag image Docker.
#
# Kenapa bukan commit SHA: merge PR main -> production di GitHub membuat commit
# baru, jadi SHA-nya berbeda walau isinya sama. Hash isi tetap sama, sehingga
# pipeline production bisa menemukan image yang sudah dibangun untuk staging.
#
# Pemakaian: scripts/content-hash.sh [dir]   (default: .)
set -euo pipefail

cd "${1:-.}"

find . -type f \
  -not -path './.git/*' \
  -not -path './node_modules/*' \
  -not -path './dist/*' \
  -not -path './.superpowers/*' \
  -not -name '.content-hash' \
  -print0 \
  | LC_ALL=C sort -z \
  | xargs -0 sha256sum \
  | sha256sum \
  | cut -c1-12
