# Cloud Run Staging & Production Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Satu image nginx yang dideploy otomatis ke staging (dari `main`) dan dipromosikan tanpa build ulang ke production (dari `production`). Domain mapping disiapkan sebagai skrip.

**Architecture:** Nilai yang berbeda antar-lingkungan dipindah dari template nginx ke env var Cloud Run, yang diisi oleh `envsubst` milik image nginx saat container mulai. Image diberi tag berupa hash isi repo, sehingga pipeline production bisa menemukan image staging walaupun merge PR di GitHub membuat commit SHA baru. Domain mapping memakai `gcloud beta run domain-mappings` lewat skrip manual.

**Tech Stack:** Docker (node:20-alpine → nginx:1.27-alpine), Cloud Build, Cloud Run, Artifact Registry, bash.

**Spec:** `docs/superpowers/specs/2026-12-15-cloud-run-staging-production-design.md`

## Global Constraints

- Project `qursa-backend`, region `asia-southeast1` untuk Cloud Run **dan** Artifact Registry.
- Image: `asia-southeast1-docker.pkg.dev/$PROJECT_ID/${_ARTIFACT_REPO}/gongaji-landing-page:<hash>`, dengan `_ARTIFACT_REPO` default `gongaji-repo`.
- Service: staging `gongaji-web-landing-page-staging`, prod `gongaji-web-landing-page`, keduanya `--allow-unauthenticated`.
- Env var staging: `ARTICLE_API_HOST=gongaji-service-article-staging-m3gra3glsq-et.a.run.app`, `X_ROBOTS_TAG=noindex, nofollow`.
- Env var prod: `ARTICLE_API_HOST=gongaji-service-article-m3gra3glsq-et.a.run.app`, `X_ROBOTS_TAG=all`.
- Default di Dockerfile = nilai prod.
- Domain: staging `staging.gongaji.id`, prod `gongaji.id` + `www.gongaji.id`.
- Bahasa dokumentasi dan pesan skrip: Bahasa Indonesia.

## Review Focus

1. Respons `/assets/*` dan `/.well-known/*` di staging juga harus membawa `X-Robots-Tag: noindex, nofollow`, bukan hanya `/`. Tes ada di Task 1, Step 4.
2. Container yang jalan tanpa env var apa pun harus berperilaku seperti prod: artikel dari service prod, header `all`. Tes ada di Task 1, Step 4.
3. Hash isi harus sama untuk isi yang sama walau dihitung dari folder berbeda, dan berubah bila satu byte berubah. Tes ada di Task 2, Step 1.
4. Deploy production untuk isi yang belum pernah masuk staging harus gagal dengan pesan jelas, bukan malah build. Dicek lewat review isi `cloudbuild.production.yaml` di Task 2, Step 4.
5. Mode `production` di skrip domain tidak boleh menghapus mapping tanpa konfirmasi yang diketik. Tes ada di Task 3, Step 2.

---

### Task 1: Konfigurasi runtime lewat env var (nginx + Dockerfile)

**Files:**
- Modify: `nginx.default.conf.template` (blok `/api/article`, `/api/article/`, header noindex)
- Modify: `Dockerfile` (stage nginx: `ENV` default + `NGINX_ENVSUBST_FILTER`)

**Interfaces:**
- Produces: image yang membaca `PORT`, `ARTICLE_API_HOST`, dan `X_ROBOTS_TAG` saat start. Task 2 meneruskan dua variabel terakhir lewat `--set-env-vars`.

- [ ] **Step 1:** Di template nginx, ganti semua host artikel yang ditulis tetap dengan `${ARTICLE_API_HOST}`. Ini berlaku di `proxy_pass https://${ARTICLE_API_HOST}/v1/public/article...` dan di `proxy_set_header Host ${ARTICLE_API_HOST}`.
- [ ] **Step 2:** Tambahkan `add_header X-Robots-Tag "${X_ROBOTS_TAG}" always;` di level `server`. Ulangi baris yang sama di setiap `location` yang punya `add_header` sendiri (saat ini hanya `/assets/`).
- [ ] **Step 3:** Di Dockerfile, tambahkan `ENV ARTICLE_API_HOST=gongaji-service-article-m3gra3glsq-et.a.run.app`, `ENV X_ROBOTS_TAG=all`, dan `ENV NGINX_ENVSUBST_FILTER="^(PORT|ARTICLE_API_HOST|X_ROBOTS_TAG)$"`.
- [ ] **Step 4: Verifikasi.** Build image, lalu jalankan dua container dan cek respons masing-masing.

  ```bash
  docker build -t gongaji-lp:test .
  docker run -d --rm -p 8081:8080 --name lp-prod gongaji-lp:test
  docker run -d --rm -p 8082:8080 --name lp-stg \
    -e ARTICLE_API_HOST=gongaji-service-article-staging-m3gra3glsq-et.a.run.app \
    -e "X_ROBOTS_TAG=noindex, nofollow" gongaji-lp:test
  ```

  Hasil yang diharapkan:
  - `curl -sI localhost:8081/` → `X-Robots-Tag: all`.
  - `curl -sI localhost:8082/` dan `curl -sI localhost:8082/assets/<file-yang-ada>` → `X-Robots-Tag: noindex, nofollow`.
  - `curl -s -o /dev/null -w '%{http_code}' localhost:808{1,2}/api/article` → `200` di kedua port.
  - `docker exec lp-stg grep -c staging /etc/nginx/conf.d/default.conf` → angka lebih dari 0.
  - `docker exec lp-prod grep -c staging /etc/nginx/conf.d/default.conf` → `0`.

  Setelah selesai, hentikan kedua container.
- [ ] **Step 5: Commit** `feat(deploy): configure article host and robots header via env vars`

### Task 2: Hash isi + pipeline staging & production

**Files:**
- Create: `scripts/content-hash.sh`
- Create: `cloudbuild.staging.yaml`, `cloudbuild.production.yaml`
- Delete: `cloudbuild.yaml`

**Interfaces:**
- Consumes: env var dari Task 1.
- Produces: `scripts/content-hash.sh [dir]`. Skrip ini mencetak satu baris berisi 12 karakter hex ke stdout. Default `dir` adalah `.`. File yang dikecualikan: `./.git/*`, `./node_modules/*`, `./dist/*`, dan `./.content-hash`.

- [ ] **Step 1: Tes hash.** Jalankan skrip dua kali, lalu salin repo ke folder sementara (tanpa `.git`/`node_modules`/`dist`) dan jalankan lagi. Ketiga hasilnya harus sama. Ubah satu byte di salinan itu, dan hasilnya harus berbeda.
- [ ] **Step 2: Implementasi `content-hash.sh`.** Algoritmanya:

  ```bash
  find . -type f <pengecualian> -print0 | LC_ALL=C sort -z | xargs -0 sha256sum | sha256sum | cut -c1-12
  ```

  Skrip harus `cd` ke `dir` dulu. Path yang di-hash harus relatif, supaya folder asal tidak memengaruhi hasil.
- [ ] **Step 3:** `cloudbuild.staging.yaml` berisi langkah-langkah berikut:
  1. Image `bash`: jalankan `scripts/content-hash.sh > .content-hash`.
  2. `docker build` lalu `push` dengan tag `:$(cat .content-hash)`.
  3. `gcloud run deploy gongaji-web-landing-page-staging --image … --region asia-southeast1 --allow-unauthenticated --set-env-vars=^##^ARTICLE_API_HOST=…##X_ROBOTS_TAG=noindex, nofollow`. Delimiter `^##^` diperlukan karena nilai `X_ROBOTS_TAG` mengandung koma.

  Substitusi yang dipakai: `_ARTIFACT_REPO: gongaji-repo` dan `_REGION: asia-southeast1`.
- [ ] **Step 4:** `cloudbuild.production.yaml` berisi langkah-langkah berikut:
  1. Hitung hash dengan cara yang sama.
  2. `gcloud artifacts docker images describe <image>:<hash>`. Kalau gagal, cetak `Image untuk isi ini belum ada. Merge ke main dan tunggu deploy staging selesai dulu.` lalu `exit 1`.
  3. `gcloud run deploy gongaji-web-landing-page` dengan env var prod.

  Tidak ada langkah `docker build`.
- [ ] **Step 5: Verifikasi.** Kedua YAML bisa diparse: `npx --yes js-yaml cloudbuild.staging.yaml >/dev/null` (sama untuk production). Jalankan `grep -c "docker\", *\"build\|- build" cloudbuild.production.yaml`, hasilnya harus `0`.
- [ ] **Step 6: Commit** `feat(deploy): split Cloud Build into staging build and production promote`

### Task 3: Skrip domain mapping + dokumentasi

**Files:**
- Create: `scripts/cloudrun-domain-mapping.sh`
- Modify: `README.md` (tabel routing baris `/api/article`, pohon file, dan bagian baru "Deploy Cloud Run")

**Interfaces:**
- Produces: `scripts/cloudrun-domain-mapping.sh <staging|production>`. Skrip memakai `PROJECT=qursa-backend` dan `REGION=asia-southeast1`; keduanya bisa ditimpa lewat env var.

- [ ] **Step 1: Mode `staging`.**
  - Jalankan `gcloud beta run domain-mappings create --service gongaji-web-landing-page-staging --domain staging.gongaji.id`.
  - Lalu `domain-mappings describe … --format` untuk mencetak record DNS (`resourceRecords`).
  - Kalau mapping sudah ada, tampilkan saja tanpa error.
- [ ] **Step 2: Mode `production`.** Untuk tiap domain (`gongaji.id`, lalu `www.gongaji.id`):
  - Tampilkan service yang sekarang memegang domain itu (`describe`, field `spec.routeName`).
  - Minta pengguna mengetik nama domain tersebut sebagai konfirmasi. Kalau yang diketik tidak sama persis, batalkan tanpa mengubah apa pun.
  - Kalau sudah dikonfirmasi: `delete --quiet`, lalu `create --service gongaji-web-landing-page`.
  - Cetak peringatan bahwa akan ada jeda HTTPS dan cara memantaunya (`describe`, kondisi `CertificateProvisioned`).

  Tes: `echo salah | bash scripts/cloudrun-domain-mapping.sh production` dengan `gcloud` palsu di `PATH` yang mencatat argumen. Hasilnya: exit non-zero, dan tidak ada panggilan `delete` atau `create` yang tercatat.
- [ ] **Step 3: Tambah bagian "🚀 Deploy Cloud Run" di README.** Isinya:
  - Tabel lingkungan: branch → service → domain → env var.
  - Alur rilis: PR `main` → `production`.
  - Setup sekali jalan:
    - `gcloud artifacts repositories create gongaji-repo --repository-format=docker --location=asia-southeast1`.
    - Dua perintah `gcloud builds triggers create github` (`--branch-pattern='^main$'` / `'^production$'`, `--build-config=…`).
    - Hanya **satu** repo GitHub yang dihubungkan ke Cloud Build.
    - Proteksi branch `production`.
  - Domain mapping: cara memakai skrip, record CNAME `staging` → `ghs.googlehosted.com.`, dan catatan bahwa `gongaji.id` sudah terverifikasi.

  Perbarui juga baris `/api/article` di tabel routing dan entri `cloudbuild.*` di pohon file.
- [ ] **Step 4: Verifikasi.** Jalankan `bash -n scripts/cloudrun-domain-mapping.sh` (harus lolos) dan tes dari Step 2 (harus lolos).
- [ ] **Step 5: Commit** `docs(deploy): add domain mapping script and Cloud Run runbook`
