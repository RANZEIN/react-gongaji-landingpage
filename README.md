<div align="center">

<img src="public/favicon.svg" alt="Gongaji Logo" width="76" height="76" />

# 📖 Gongaji Landing Page

**Jalani hari bersama Al-Qur’an — Baca, Belajar, dan Berbagi dalam satu ekosistem Muslim.**

[![Live Demo](https://img.shields.io/badge/Vercel-Live%20Production-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://react-gongaji-landingpage.vercel.app)
[![Qursus](https://img.shields.io/badge/Qursus-Kelas%20Live%203%20Bulan-FFDA03?style=for-the-badge&logo=bookstack&logoColor=141414)](https://qursus.gongaji.id/)
[![Google Play](https://img.shields.io/badge/Google%20Play-Gongaji%20App-0FA39D?style=for-the-badge&logo=googleplay&logoColor=white)](https://play.google.com/store/apps/details?id=com.qursa.qursa&pcampaignid=web_share)
[![App Store](https://img.shields.io/badge/App%20Store-Go%20Ngaji-5145B9?style=for-the-badge&logo=apple&logoColor=white)](https://apps.apple.com/id/app/go-ngaji/id6740255632)

<br/>

![React](https://img.shields.io/badge/React-18.3-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6.0-646CFF?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Architecture](https://img.shields.io/badge/Architecture-Clean%20Architecture-5145B9?style=flat-square)

[🌐 Buka Website](https://react-gongaji-landingpage.vercel.app) · [📰 Baca Artikel](https://react-gongaji-landingpage.vercel.app/artikel) · [🎓 Daftar Qursus](https://qursus.gongaji.id/) · [💬 WhatsApp](https://wa.me/6285179938395)

</div>

---

> [!NOTE]
> Landing page resmi ekosistem **Gongaji** (**Gongaji App**, **Qursus**, dan **DonasiQu** bersama Yayasan Quran Bina Bangsa / Qubba Foundation), dirancang dengan animasi scroll berbasis GPU 60fps serta struktur **Clean Architecture**.

---

## 🌟 3 Pilar Ekosistem Gongaji

| Pilar | Fokus | Highlight Utama | Tautan |
| :--- | :--- | :--- | :--- |
| 📱 **Gongaji App** | Tilawah & Ibadah Harian | Mushaf digital, target khatam 30 hari, murottal 11 qari, **Qu-Lib 300+ buku**, jadwal shalat, kiblat, VR manasik, **25+ fitur gratis** | [Google Play](https://play.google.com/store/apps/details?id=com.qursa.qursa&pcampaignid=web_share) · [App Store](https://apps.apple.com/id/app/go-ngaji/id6740255632) |
| 🎓 **Qursus by Gongaji** | Belajar Mengaji Terbimbing | Kelas live grup kecil **5–8 peserta** berjenjang (*Pemula 1 – Mahir 2*), kelas terpisah ikhwan & akhwat, rapor progres & sertifikat resmi | [qursus.gongaji.id](https://qursus.gongaji.id/) |
| 💛 **DonasiQu** | Filantropi & Wakaf *(Segera)* | Penyaluran sedekah, zakat, wakaf mushaf, dan kafalah guru ngaji bersama **Qubba Foundation** dengan laporan penyaluran terbuka | [`#donasiqu`](https://react-gongaji-landingpage.vercel.app/#donasiqu) |

---

## ⚡ Quick Start (Lokal)

```bash
# 1. Install dependencies
npm install

# 2. Jalankan dev server (http://localhost:5173)
npm run dev

# 3. Validasi TypeScript
npm run typecheck

# 4. Build produksi & preview
npm run build && npm run preview
```

| Perintah | Fungsi | Output / Target |
| :--- | :--- | :--- |
| `npm run dev` | Menjalankan Vite dev server dengan HMR | `http://localhost:5173` |
| `npm run typecheck` | Mengecek tipe TypeScript (`tsc --noEmit`) | Exit code `0` |
| `npm run build` | Bundle produksi teroptimasi (code-split) | Folder `dist/` |
| `npm run preview` | Menjalankan server preview dari hasil build `dist/` | `http://localhost:4173` |

---

## 🧩 Susunan Section & Fitur Landing Page

| # | Komponen Section | Peran & Interaksi |
| :-: | :--- | :--- |
| 1 | 🃏 **`HeroShowcaseSection`** | Animasi intro 8 kartu mengipas (*fan*) berisi iPhone mockup & pilar fitur yang bertransisi mulus saat di-scroll + tombol unduh **OS-aware** (`detectDeviceStore`: otomatis iOS/macOS → App Store, Android → Google Play). |
| 2 | 🎬 **`GatewayBannerSection`** | Slider horizontal *scroll-driven* 3 slide dengan kontrol titik & panah. Otomatis memuat demo ringan `gongaji-fitur-demo-mobile.mp4` (`2.0 MB`) di layar `≤ 1024px`. |
| 3 | 🤝 **`TrustMarqueeSection`** | Marquee kartu **"Partner Kami"** (mitra pendidikan Al-Qur’an & filantropi), otomatis di-pause di luar viewport via `IntersectionObserver`. |
| 4 | 📖 **`PhilosophySection`** | Teks *inked reveal* bertahap per kata mengikuti scroll, diikuti animasi 7 kartu menuju folder `Gongaji App` + doodle SVG. |
| 5 | ✨ **`FeatureBandsSection`** | Dua pita horizontal berisi ikon 25+ fitur ibadah & potret Qursus yang bergerak berlawanan arah dengan `translate3d`. |
| 6 | 🗂️ **`EcosystemBentoSection`** | Grid bento 2 kolom untuk **01 Gongaji App**, **02 Qursus**, **03 DonasiQu**, dan perangkat `IPhoneFrame` dark mode. |
| 7 | 🎥 **`QursusSection`** | Video mentor Qursus (`video-qursus.mp4`) dengan tombol *Suka* yang menyusut via GPU `translate3d` + `clip-path` ke tengah dinding potret pengajar. |
| 8 | 💳 **`QursusPricingSection`** | 3 kartu biaya program: **Bayar Penuh** (`Rp699rb`), **Cicilan Bertahap** (`Rp750rb` — Populer), dan **Beasiswa** (`Rp0/batch` Pemula 1–3). |
| 9 | 🤲 **`DonasiQuSection`** | Highlight program filantropi & wakaf Qubba Foundation lengkap dengan preview daftar kampanye / empty-state interaktif. |
| 10 | 📰 **`FeaturedArticlesSection`** | 3 artikel unggulan dari Public Article API (`/api/article`) dengan fallback lokal + akses ke halaman `/artikel` & `/artikel/:uuid` yang di-*lazy-load*. |
| 11 | 🏀 **`InteractiveHoopSection`** | Marquee kapabilitas + playground mini game fisika bola (drag, lempar, atau tap ke ring basket dengan papan skor real-time). |
| 12 | 📲 **`DownloadSplitSection` & `Footer`** | Split CTA Google Play, App Store, pendaftaran Qursus, kontak resmi, serta **Light/Dark Mode** toggle pada navbar. |

> [!TIP]
> Seluruh animasi scroll diatur terpusat oleh `useLandingEngine.ts` menggunakan *cached layout metrics*, sinkronisasi scroll-to-frame di vsync yang sama, serta penghentian otomatis animasi di luar viewport agar hemat baterai di iOS & Android.

---

## 🏗️ Arsitektur & Struktur Proyek

```mermaid
flowchart LR
  P["Presentation<br/>Pages, Sections, UI, CSS"] --> A["Application<br/>Hooks & Scroll Engine"]
  A --> D["Domain<br/>Entities, Math & Physics"]
  A --> I["Infrastructure<br/>API Repo, Config & Content"]
  I --> D
```

<details>
<summary><b>📁 Klik untuk melihat peta lengkap folder & file</b></summary>

```text
├── api/
│   ├── article.ts                      # Serverless proxy daftar artikel (/api/article)
│   └── article/[uuid].ts               # Serverless proxy detail artikel (/api/article/:uuid)
├── public/
│   ├── favicon.svg                     # Ikon SVG brand Gongaji
│   └── assets/                         # Aset terkompresi (.webp, .png, .svg, .mp4)
├── src/
│   ├── App.tsx                         # Root router + React.lazy untuk halaman artikel
│   ├── main.tsx                        # Entry point React DOM
│   ├── index.css                       # Tailwind CSS v4 & global typography/scroll rules
│   ├── domain/
│   │   ├── entities/                   # article.ts, ecosystem.ts
│   │   └── services/                   # articleFormatter.ts, motionMath.ts, hoopPhysics.ts
│   ├── infrastructure/
│   │   ├── api/                        # articleRepository.ts
│   │   ├── config/                     # gongajiConfig.ts (tautan, API URL, detectDeviceStore)
│   │   └── content/                    # landingContent.ts (data deck, mentor, partner, artikel fallback)
│   ├── application/
│   │   └── hooks/                      # useLandingEngine.ts, useArticles.ts, useRouter.ts, useTheme.ts
│   └── presentation/
│       ├── components/
│       │   ├── landing/                # 12 section landing page modular
│       │   ├── layout/                 # Navbar.tsx, Footer.tsx
│       │   └── ui/                     # ArticleCard, BrandLogo, DownloadDropdown, EmptyState, Icon, PhoneMockup, RevealWords
│       ├── pages/                      # LandingPage.tsx, ArticlesDirectoryPage.tsx, ArticleReaderPage.tsx
│       └── styles/                     # shared.css, landing.css, articles.css
├── vercel.json                         # Shortlink redirects & SPA fallback rewrites
├── Dockerfile                          # Multi-stage Nginx container untuk produksi
├── nginx.default.conf.template         # Reverse proxy Nginx untuk Cloud Run (diisi env var saat start)
├── cloudbuild.staging.yaml             # CI/CD: build image + deploy staging (branch main)
├── cloudbuild.production.yaml          # CI/CD: promosi image staging ke production (tag v*)
└── scripts/
    ├── content-hash.sh                 # Tag image = hash isi repo
    ├── promote-production.sh           # Pindahkan traffic production / rollback (manual)
    └── cloudrun-domain-mapping.sh      # Domain mapping Cloud Run (dijalankan manual)
```

</details>

---

## 🔀 Routing, Proxy API, & Deployment

| Route / Endpoint | Tujuan | Penanganan |
| :--- | :--- | :--- |
| `/` | Landing Page Utama | `LandingPage.tsx` |
| `/artikel` & `/artikel/:uuid` | Direktori & Detail Artikel | `ArticlesDirectoryPage.tsx` & `ArticleReaderPage.tsx` (lazy-loaded) |
| `/api/article` & `/api/article/:uuid` | Proxy Public Article Service | Nginx di Cloud Run (host per lingkungan via `ARTICLE_API_HOST`) · Vercel Serverless (`api/`) bila di-host di Vercel · Direct staging URL saat dev lokal |
| `/AboutPatnershipGoNgaji`, `/privacy-policy`, `/term`, dll. | Shortlink Redirect Resmi | Dikelola via `vercel.json` |

> [!IMPORTANT]
> **Multi-Repo Push (`origin`):** Remote `origin` sudah dikonfigurasi dengan 2 push URL, sehingga cukup menjalankan **`git push origin main`** untuk mengirim update sekaligus ke:
> - `RANZEIN/react-gongaji-landingpage`
> - `Gongaji-Apps/REACT-WEB-GONGAJI-LANDINGPAGE`

---

## 🚀 Deploy Cloud Run (Staging & Production)

Project `qursa-backend` · Cloud Run `asia-southeast1` · trigger & image `asia-southeast2`
Image: `asia-southeast2-docker.pkg.dev/qursa-backend/gongaji-repo/gongaji-landing-page:<hash-isi>`

| Lingkungan | Pemicu | Trigger Cloud Build | Service Cloud Run | Domain | `ARTICLE_API_HOST` | `X_ROBOTS_TAG` |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Staging | push ke `main` | `gongaji-web-landing-page-staging` | `gongaji-web-landing-page-staging` | `staging.gongaji.id` | `gongaji-service-article-staging-m3gra3glsq-et.a.run.app` | `noindex, nofollow` |
| Production | push tag `v*` | `gongaji-web-landing-page` | `gongaji-web-landing-page` | `gongaji.id`, `www.gongaji.id` | `gongaji-service-article-m3gra3glsq-et.a.run.app` | `all` |

### Alur rilis

Polanya sama dengan service Gongaji lain: `main` → staging, tag `v*` → production.

1. Merge atau push ke `main` → `cloudbuild.staging.yaml` membangun image (tag = hash isi repo) dan men-deploy-nya ke staging.
2. Cek `staging.gongaji.id`.
3. Rilis ke production dengan memberi tag pada commit `main` yang sudah dicek:
   ```bash
   git switch main && git pull
   git tag v1.0.0
   git push origin v1.0.0
   ```
   Bisa juga lewat **GitHub → Releases → Draft a new release**. `cloudbuild.production.yaml` **tidak build ulang**: pipeline ini men-deploy image yang sama persis dengan yang sudah diuji di staging. Kalau image untuk isi itu belum ada, pipeline gagal dengan pesan jelas.
4. Revisi baru dibuat dengan **`--no-traffic`**, jadi pengunjung tetap dilayani revisi lama. Revisi baru diberi tag `candidate` dan bisa dicek lewat URL yang dicetak di akhir log build:
   `https://candidate---gongaji-web-landing-page-m3gra3glsq-as.a.run.app`
5. Setelah dicek, pindahkan traffic. Skrip ini menampilkan pembagian traffic saat ini dan meminta konfirmasi `ya`:
   ```bash
   bash scripts/promote-production.sh        # candidate -> 100%
   bash scripts/promote-production.sh 10     # candidate -> 10% dulu (sisanya tetap di revisi lama)
   ```
6. Rollback: `bash scripts/promote-production.sh rollback <revisi-lama>` mengembalikan 100% traffic ke revisi sebelumnya dalam hitungan detik. Nama revisi terlihat di tabel yang dicetak skrip.

> [!TIP]
> Batasi siapa yang boleh membuat tag `v*` lewat **GitHub → Settings → Rules → Rulesets** (target: tags, pola `v*`).

### Setup sekali jalan

```bash
# Dua trigger Cloud Build, terhubung ke repo Gongaji-Apps (sama seperti service lain)
gcloud builds triggers create github --project=qursa-backend --region=asia-southeast2 \
  --name=gongaji-web-landing-page-staging \
  --description="Landing page: push main ke service gongaji-web-landing-page-staging" \
  --repo-owner=Gongaji-Apps --repo-name=REACT-WEB-GONGAJI-LANDINGPAGE \
  --branch-pattern='^main$' --build-config=cloudbuild.staging.yaml

gcloud builds triggers create github --project=qursa-backend --region=asia-southeast2 \
  --name=gongaji-web-landing-page \
  --description="Landing page: tag v* ke service gongaji-web-landing-page" \
  --repo-owner=Gongaji-Apps --repo-name=REACT-WEB-GONGAJI-LANDINGPAGE \
  --tag-pattern='^v.*$' --build-config=cloudbuild.production.yaml
```

- Trigger hanya dipasang di repo `Gongaji-Apps`. `origin` dan workflow mirror mengirim setiap push ke dua repo, jadi trigger di repo pribadi akan men-deploy dua kali.
- Image disimpan di `gongaji-repo` (`asia-southeast2`) yang sudah ada. Cloud Run di `asia-southeast1` tetap bisa menarik image lintas region.
- Service account Cloud Build butuh peran **Cloud Run Admin**, **Service Account User**, dan **Artifact Registry Writer**.
- Akses publik memakai `--no-invoker-iam-check`, bukan `--allow-unauthenticated`. Project `qursa-backend` punya kebijakan organisasi *Domain Restricted Sharing* yang menolak izin `allUsers`, sehingga `--allow-unauthenticated` gagal dan service membalas 403.

### Domain mapping

Domain mapping dijalankan manual lewat `scripts/cloudrun-domain-mapping.sh`, bukan oleh pipeline. Skrip ini memakai `gcloud beta`. Kalau komponen `beta` belum terpasang di laptop, jalankan dari **Cloud Shell**.

**1. Verifikasi kepemilikan domain (sekali per domain).** Akun yang menjalankan skrip harus tercatat sebagai pemilik domain di [Google Search Console](https://search.google.com/search-console). Cek dengan `gcloud domains list-user-verified`.
- Untuk subdomain baru (mis. `staging.gongaji.id`): tambahkan properti di Search Console, lalu pasang record **TXT** `google-site-verification=…` dengan host `staging` di Dewaweb. Setelah terverifikasi, **jangan hapus record TXT ini**: Google mengecek ulang secara berkala, dan kepemilikan dicabut kalau TXT-nya hilang.
- Untuk `gongaji.id` dan `www.gongaji.id`: akun yang menjalankan skrip harus sudah menjadi pemilik. Kalau belum, pemilik saat ini harus menambahkan akun itu sebagai **owner** di Search Console. Tanpa itu, mode `production` gagal.

**2. Jalankan skrip.**

```bash
# Staging: buat mapping staging.gongaji.id, lalu pasang record DNS yang dicetak
bash scripts/cloudrun-domain-mapping.sh staging

# Production: pindahkan gongaji.id + www.gongaji.id ke service baru.
# Jalankan setelah staging dicek. Ada konfirmasi per domain.
bash scripts/cloudrun-domain-mapping.sh production
```

**3. Pasang record DNS di Dewaweb** (`ns1-3.dewaweb.com`). Pakai **A dan AAAA**, bukan `CNAME`, karena `CNAME` tidak boleh berbagi nama dengan TXT verifikasi. Ini sama dengan pola `qursus-cms-staging`. Kolom host diisi nama subdomainnya saja (mis. `staging`):

| Type | Nilai |
| :--- | :--- |
| A | `216.239.32.21`, `216.239.34.21`, `216.239.36.21`, `216.239.38.21` |
| AAAA | `2001:4860:4802:32::15`, `2001:4860:4802:34::15`, `2001:4860:4802:36::15`, `2001:4860:4802:38::15` |

Setelah DNS menyebar, sertifikat HTTPS diterbitkan otomatis (±15 menit sampai beberapa jam). Kalau record di panel Dewaweb tidak kunjung muncul (`nslookup staging.gongaji.id ns1.dewaweb.com`), cek apakah serial SOA zona sudah naik. Kalau belum, hubungi support Dewaweb.

> [!CAUTION]
> `gongaji.id` saat ini di-mapping ke service lama `gongaji-landing-page-web`. Mode `production` menghapus mapping lama lalu membuatnya ulang. Record DNS tidak berubah, tetapi situs bisa **error HTTPS ±15 menit sampai beberapa jam** selama sertifikat baru diterbitkan. Jalankan di jam sepi.

---

<div align="center">

<sub>Dibangun untuk ekosistem <b>Gongaji</b> · <a href="mailto:hello@gongaji.id">hello@gongaji.id</a> · <a href="https://wa.me/6285179938395">+62 851-7993-8395</a> · <code>@gongaji.official</code></sub>

</div>
