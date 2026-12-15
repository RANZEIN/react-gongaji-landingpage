#!/usr/bin/env bash
# Memindahkan traffic production landing page Gongaji. Dijalankan MANUAL.
#
# Rilis tag v* men-deploy revisi baru dengan --no-traffic dan tag `candidate`.
# Cek dulu revisi itu lewat URL candidate, lalu pindahkan traffic dengan skrip ini.
#
#   scripts/promote-production.sh            # revisi candidate -> 100% traffic
#   scripts/promote-production.sh 10         # revisi candidate -> 10%, sisanya tetap di revisi lama
#   scripts/promote-production.sh rollback REVISI
#                                            # kembalikan 100% traffic ke REVISI (lihat daftar di output)
#
# Bisa ditimpa lewat env var: PROJECT (default qursa-backend), REGION (default asia-southeast1).
set -euo pipefail

PROJECT="${PROJECT:-qursa-backend}"
REGION="${REGION:-asia-southeast1}"
SERVICE="gongaji-web-landing-page"

PY="$(command -v python3 || command -v python || true)"
[[ -n "$PY" ]] || { echo "Butuh python3 untuk membaca status traffic." >&2; exit 1; }

service_json() {
  gcloud run services describe "$SERVICE" --project "$PROJECT" --region "$REGION" --format=json
}

# Mencetak satu baris per entri traffic: "<revisi> <persen> <tag>"
traffic_table() {
  "$PY" -c 'import sys, json
for t in json.load(sys.stdin).get("status", {}).get("traffic", []):
    print(t.get("revisionName", "-"), t.get("percent", 0), t.get("tag", "-"))'
}

confirm() {
  local answer
  read -r -p "$1 Ketik 'ya' untuk lanjut: " answer
  if [[ "$answer" != "ya" ]]; then
    echo "Dibatalkan; traffic tidak diubah." >&2
    exit 1
  fi
}

show_traffic() {
  echo "Traffic $SERVICE saat ini (revisi, persen, tag):"
  traffic_table <<<"$1" | sed 's/^/  /'
}

json="$(service_json)"

if [[ "${1:-}" == "rollback" ]]; then
  target="${2:-}"
  [[ -n "$target" ]] || { show_traffic "$json"; echo "Pemakaian: $0 rollback <revisi>" >&2; exit 2; }
  show_traffic "$json"
  confirm "Kembalikan 100% traffic ke $target?"
  gcloud run services update-traffic "$SERVICE" --project "$PROJECT" --region "$REGION" \
    --to-revisions "$target=100"
  exit 0
fi

percent="${1:-100}"
if ! [[ "$percent" =~ ^[0-9]+$ ]] || (( percent < 1 || percent > 100 )); then
  echo "Persen harus angka 1-100, bukan '$percent'." >&2
  exit 2
fi

candidate="$(traffic_table <<<"$json" | awk '$3 == "candidate" { print $1; exit }')"
if [[ -z "$candidate" ]]; then
  echo "Tidak ada revisi bertag 'candidate'. Rilis dulu dengan push tag v*." >&2
  exit 1
fi

show_traffic "$json"
echo
echo "Revisi candidate: $candidate"
confirm "Arahkan $percent% traffic production ke $candidate?"
gcloud run services update-traffic "$SERVICE" --project "$PROJECT" --region "$REGION" \
  --to-revisions "$candidate=$percent"

echo
echo "Selesai. Kalau ada masalah: $0 rollback <revisi-sebelumnya>"
