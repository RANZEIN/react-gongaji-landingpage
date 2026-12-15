# Deploy Cloud Run: staging & production

Tanggal: 2026-12-15 · Status: menunggu persetujuan

## Tujuan

Landing page Gongaji punya dua lingkungan di Cloud Run: **staging** untuk mencoba
perubahan, dan **production** untuk pengunjung. Production hanya berubah lewat
keputusan rilis yang disengaja, dan yang dirilis adalah build yang sama persis
dengan yang sudah dicek di staging.

**Bukan tujuan:** mengubah tampilan atau kode situs, memindahkan domain,
menghapus service `gongaji-landing-page-sandbox-web` yang lama.

**Gagal walau "jalan" bila:** production mengambil artikel dari backend staging,
staging terindeks Google, atau image yang naik ke prod berbeda dari yang diuji.

## Keputusan (dari pemilik)

| Hal | Keputusan |
|---|---|
| Pemicu | Push ke `main` → deploy staging. Push tag `v*` → deploy prod (pola tim Gongaji; menggantikan branch `production`). |
| Rilis prod | Tidak build ulang: memakai image yang sudah dibuat untuk staging. |
| Trigger | `gongaji-web-landing-page-staging` dan `gongaji-web-landing-page`, region `asia-southeast2`, repo `Gongaji-Apps/REACT-WEB-GONGAJI-LANDINGPAGE`. |
| API artikel | Staging → `gongaji-service-article-staging-m3gra3glsq-et.a.run.app`; prod → `gongaji-service-article-m3gra3glsq-et.a.run.app` (keduanya dicek: 200). |
| Akses staging | Publik, dengan header `X-Robots-Tag: noindex, nofollow`. |
| Pipeline | Opsi A: dua file Cloud Build + dua trigger. |
| Project & region | `qursa-backend`; Cloud Run `asia-southeast1`; image di `gongaji-repo` `asia-southeast2` (sudah ada). |
| Nama service | Staging: `gongaji-web-landing-page-staging`. Prod: `gongaji-web-landing-page`. |
| Domain staging | `staging.gongaji.id` (baru; CNAME ke `ghs.googlehosted.com`). |
| Domain prod | `gongaji.id` + `www.gongaji.id`. Saat ini sudah di-mapping ke service Cloud Run lain. Peralihan disiapkan, tetapi **dijalankan pemilik** setelah staging dicek. |

## Pendekatan yang dipertimbangkan

- **A. Dua file Cloud Build + dua trigger** (dipilih): meneruskan setup Cloud Build
  yang sudah ada, tanpa kredensial GCP di GitHub.
- **B. GitHub Actions + Workload Identity Federation**: setup IAM lebih banyak,
  dan mirror dua arah memperbesar risiko deploy ganda.
- **C. Google Cloud Deploy**: terlalu berat untuk satu situs statis, dan
  menggantikan peran branch `production` yang sudah dipilih.

## Desain

1. **Satu image, konfigurasi saat runtime.** Template nginx tidak lagi menulis
   host artikel secara tetap. Nilainya dibaca dari env var Cloud Run:
   - `ARTICLE_API_HOST`: host service artikel (dipakai di `proxy_pass` dan
     header `Host`).
   - `X_ROBOTS_TAG`: `noindex, nofollow` di staging, `all` di prod. Nilai `all`
     dipakai karena nilai kosong akan membuat `add_header` nginx gagal.

   `NGINX_ENVSUBST_FILTER` di Dockerfile diperluas agar mencakup kedua variabel
   itu. Default di Dockerfile adalah nilai production, sehingga lupa mengisi env
   var berakibat aman (situs tetap terindeks dan artikel dari prod).
2. **Tag image berdasarkan isi, bukan commit.** Merge PR di GitHub membuat commit
   baru, jadi SHA di `production` berbeda dari SHA di `main` walau isinya sama.
   Karena itu kedua pipeline menghitung hash isi repo yang sama (sha256 atas
   semua file selain `.git`, diurutkan) dan memakainya sebagai tag image.
3. **`cloudbuild.staging.yaml`:** hitung hash, build dan push
   `…/gongaji-landing-page:<hash>`, lalu deploy ke `gongaji-web-landing-page-staging`
   dengan env var staging.
4. **`cloudbuild.production.yaml`:** hitung hash, pastikan image `:<hash>` ada
   (kalau belum ada, gagal dengan pesan "deploy ke staging dulu"), lalu deploy
   ke `gongaji-web-landing-page` dengan env var production. Tidak ada build.
5. **Region:** Artifact Registry dan Cloud Run sama-sama di `asia-southeast1`.
6. **`cloudbuild.yaml` lama** diganti oleh dua file di atas.
7. **Domain mapping:** skrip `scripts/cloudrun-domain-mapping.sh` dengan dua mode.
   - `staging`: membuat mapping `staging.gongaji.id` lalu mencetak record DNS
     yang harus dipasang.
   - `production`: menampilkan dulu service yang sekarang memegang `gongaji.id`
     dan `www.gongaji.id`, lalu meminta konfirmasi dengan mengetik nama domain.
     Setelah itu mapping lama dihapus dan dibuat ulang ke `gongaji-web-landing-page`.
     Record DNS tetap sama, tetapi ada jeda HTTPS selama sertifikat diterbitkan
     ulang (±15 menit sampai beberapa jam).

   Skrip ini tidak dijalankan oleh pipeline.
8. **README** dapat bagian singkat: alur rilis, cara membuat dua trigger
   (`gcloud builds triggers create github …`), dan aturan proteksi branch.

## Diserahkan ke pelaksana

- Blok `location` di nginx yang punya `add_header` sendiri (contoh: `/assets/`)
  tidak mewarisi header dari level `server`. `X-Robots-Tag` harus diulang di
  blok tersebut, atau ditulis dengan cara lain yang menjamin header muncul di
  semua respons.
- Hash isi harus sama persis di kedua pipeline: pakai satu skrip bersama di
  repo, bukan dua salinan.
- Cek lokal: `docker build` lalu `docker run` dengan env var staging dan prod;
  pastikan `/api/article` dan header `X-Robots-Tag` sesuai.

## Langkah manual (oleh pemilik, di luar repo)

- Membuat repository Artifact Registry di `asia-southeast1` (bila belum ada).
- Menghubungkan **satu** repo GitHub saja ke Cloud Build, karena mirror dua arah
  bisa memicu deploy ganda, lalu membuat dua trigger.
- Memasang proteksi branch `production` di GitHub.
