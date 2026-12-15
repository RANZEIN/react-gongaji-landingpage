#!/usr/bin/env bash
# Domain mapping Cloud Run untuk landing page Gongaji. Dijalankan MANUAL, bukan oleh pipeline.
#
#   scripts/cloudrun-domain-mapping.sh staging
#       Membuat mapping staging.gongaji.id -> gongaji-web-landing-page-staging,
#       lalu mencetak record DNS yang harus dipasang.
#
#   scripts/cloudrun-domain-mapping.sh production
#       Memindahkan gongaji.id dan www.gongaji.id ke gongaji-web-landing-page.
#       Mapping lama dihapus lalu dibuat ulang (DNS tidak berubah), tapi akan ada
#       jeda HTTPS selama sertifikat baru diterbitkan (±15 menit sampai beberapa jam).
#       Setiap domain meminta konfirmasi dengan mengetik nama domainnya.
#
# Bisa ditimpa lewat env var: PROJECT (default qursa-backend), REGION (default asia-southeast1).
set -euo pipefail

PROJECT="${PROJECT:-qursa-backend}"
REGION="${REGION:-asia-southeast1}"

STAGING_SERVICE="gongaji-web-landing-page-staging"
STAGING_DOMAIN="staging.gongaji.id"
PRODUCTION_SERVICE="gongaji-web-landing-page"
PRODUCTION_DOMAINS=("gongaji.id" "www.gongaji.id")

dm() { gcloud beta run domain-mappings "$1" --project "$PROJECT" --region "$REGION" "${@:2}"; }

print_dns_records() {
  echo "Record DNS untuk $1:"
  dm describe --domain "$1" \
    --format='table(status.resourceRecords.type,status.resourceRecords.name,status.resourceRecords.rrdata)'
}

map_staging() {
  if dm describe --domain "$STAGING_DOMAIN" >/dev/null 2>&1; then
    echo "Mapping $STAGING_DOMAIN sudah ada; tidak ada yang diubah."
  else
    dm create --service "$STAGING_SERVICE" --domain "$STAGING_DOMAIN"
  fi
  print_dns_records "$STAGING_DOMAIN"
  echo
  echo "Pasang record A dan AAAA di atas di DNS gongaji.id (Dewaweb), host: staging."
  echo "Jangan pakai CNAME: tidak boleh berbagi nama dengan TXT verifikasi Search Console."
}

map_production() {
  echo "PERINGATAN: ini memindahkan domain production ke service $PRODUCTION_SERVICE."
  echo "Situs bisa error HTTPS selama sertifikat baru diterbitkan (±15 menit sampai beberapa jam)."
  echo

  local domain current answer
  for domain in "${PRODUCTION_DOMAINS[@]}"; do
    current="$(dm describe --domain "$domain" --format='value(spec.routeName)' 2>/dev/null || true)"
    echo "Domain $domain saat ini -> ${current:-(belum di-mapping)}"
    read -r -p "Ketik '$domain' untuk memindahkannya ke $PRODUCTION_SERVICE: " answer
    if [[ "$answer" != "$domain" ]]; then
      echo "Konfirmasi tidak cocok. Dibatalkan; $domain tidak diubah." >&2
      exit 1
    fi

    if [[ -n "$current" ]]; then
      dm delete --domain "$domain" --quiet
    fi
    dm create --service "$PRODUCTION_SERVICE" --domain "$domain"
    echo "$domain sekarang di-mapping ke $PRODUCTION_SERVICE."
    echo
  done

  echo "Pantau sertifikat sampai CertificateProvisioned = True:"
  for domain in "${PRODUCTION_DOMAINS[@]}"; do
    echo "  gcloud beta run domain-mappings describe --project $PROJECT --region $REGION --domain $domain --format='value(status.conditions)'"
  done
}

case "${1:-}" in
  staging) map_staging ;;
  production) map_production ;;
  *)
    echo "Pemakaian: $0 <staging|production>" >&2
    exit 2
    ;;
esac
