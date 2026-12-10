# Gongaji Landing Page

Landing page resmi ekosistem **Gongaji** (**Gongaji App**, **Qursus**, dan **DonasiQu**), dibangun menggunakan **React 18**, **TypeScript**, **Vite 6**, dan **Tailwind CSS v4** dengan struktur **Clean Architecture**.

- **Production (Vercel):** [react-gongaji-landingpage.vercel.app](https://react-gongaji-landingpage.vercel.app)

---

## Menjalankan Proyek Secara Lokal

```bash
npm install
npm run dev        # Jalankan dev server di http://localhost:5173
npm run typecheck  # Validasi TypeScript (tsc --noEmit)
npm run build      # Build produksi ke folder dist/
npm run preview    # Preview hasil build produksi
```

---

## Fitur & Susunan Section Landing Page

1. **Hero & Showcase Deck (`HeroShowcaseSection`)**
   - Animasi intro kartu mengipas (*fan*) berisi 8 kartu ekosistem (DonasiQu, Qursus, QR Content, Murottal Qori, VR Manasik, Qu-Lib, Ibadah Harian, dan iPhone mockup Gongaji App) yang bertransisi mengikuti scroll ke formasi bertingkat.
   - CTA unduh otomatis mendeteksi OS perangkat (`detectDeviceStore` pada `DownloadDropdown.tsx`): pengguna iOS/iPadOS/macOS diarahkan langsung ke App Store, sedangkan Android dan perangkat lain ke Google Play.

2. **Sorotan Ekosistem Horizontal (`GatewayBannerSection`)**
   - Pita 3 slide horizontal *scroll-driven* lengkap dengan indikator titik (*dots*) dan tombol navigasi:
     - **Gongaji App** — otomatis memuat video ringkas (`gongaji-fitur-demo-mobile.mp4`, 2 MB) pada layar `≤ 1024px` dan versi HD pada desktop.
     - **Qursus by Gongaji** — cuplikan sesi belajar bersama mentor.
     - **DonasiQu** — status persiapan program bersama Qubba Foundation.

3. **Partner Kami (`TrustMarqueeSection`)**
   - Marquee daftar lembaga/mitra pendidikan Al-Qur’an & filantropi Islam beserta peran dan detail kerja sama, otomatis di-pause saat berada di luar viewport.

4. **Filosofi & Folder Fitur (`PhilosophySection`)**
   - Teks pengenalan bertahap (*inked paragraph*) seiring scroll, diikuti animasi tumpukan 7 kartu ke dalam folder `Gongaji App` beserta doodle dan transisi ke daftar fitur.

5. **Pita Fitur Ibadah (`FeatureBandsSection`)**
   - Dua pita horizontal ikon 25+ fitur ibadah dan potret Qursus yang bergerak berlawanan arah saat halaman di-scroll.

6. **Ekosistem Bento (`EcosystemBentoSection`)**
   - Grid bento interaktif menampilkan **01 — Gongaji App**, **02 — Qursus**, **03 — DonasiQu**, dan preview iPhone mockup bertema gelap.

7. **Qursus & Dinding Pengajar (`QursusSection`)**
   - Video cuplikan mentor Qursus (`video-qursus.mp4`) dengan tombol *Suka* yang menyusut ke tengah dinding potret pengajar & peserta menggunakan transformasi GPU `translate3d` + `clip-path`.

8. **Biaya Program Qursus (`QursusPricingSection`)**
   - Kartu paket biaya Qursus (Bayar Penuh, Cicilan Bertahap, dan Kuota Beasiswa Pemula 1–3).

9. **DonasiQu (`DonasiQuSection`)**
   - Pengenalan platform filantropi, sedekah, zakat, dan wakaf bersama Yayasan Quran Bina Bangsa (Qubba Foundation).

10. **Artikel & Wawasan (`FeaturedArticlesSection` & Subpage Artikel)**
    - Menampilkan 3 artikel pilihan di beranda dan direktori artikel penuh di `/artikel` serta halaman baca `/artikel/:uuid` (`ArticlesDirectoryPage` dan `ArticleReaderPage`, di-*code-split* dengan `React.lazy`).
    - Mengambil data dari Public Article API melalui proxy `/api/article` dengan fallback otomatis ke artikel bawaan bila API tidak tersedia.

11. **Playground Basket & Marquee (`InteractiveHoopSection`)**
    - Marquee ajakan ekosistem dengan simulasi fisika bola ikon yang dapat ditarik, dilempar, atau diklik ke arah ring basket lengkap dengan papan skor langsung.

12. **Ajakan Unduh & Footer (`DownloadSplitSection` & `Footer`)**
    - Bagian split unduhan Gongaji App (Google Play & App Store) dan pendaftaran Qursus, lengkap dengan dukungan **Light/Dark Theme** (`useTheme`).

---

## Struktur Clean Architecture

```text
├── api/
│   ├── article.ts                   # Vercel Edge/Serverless proxy untuk daftar artikel
│   └── article/[uuid].ts            # Vercel proxy untuk detail artikel
├── public/
│   └── assets/                      # Gambar WebP/PNG/SVG, ikon fitur, dan video terkompresi
├── src/
│   ├── App.tsx                      # Root router & code-splitting halaman artikel (React.lazy)
│   ├── main.tsx                     # Entry point aplikasi
│   ├── index.css                    # Setup Tailwind CSS v4 & smooth scrolling desktop
│   ├── domain/
│   │   ├── entities/                # Tipe data murni (article.ts, ecosystem.ts)
│   │   └── services/                # Logika murni (articleFormatter.ts, motionMath.ts, hoopPhysics.ts)
│   ├── infrastructure/
│   │   ├── api/                     # Client Public Article API (articleRepository.ts)
│   │   ├── config/                  # Tautan resmi, deteksi store OS, endpoint API (gongajiConfig.ts)
│   │   └── content/                 # Data statis konten & daftar aset (landingContent.ts)
│   ├── application/
│   │   └── hooks/                   # State & engine animasi (useLandingEngine.ts, useArticles.ts, useRouter.ts, useTheme.ts)
│   └── presentation/
│       ├── components/
│       │   ├── landing/             # 12 section modular landing page
│       │   ├── layout/              # Navbar.tsx & Footer.tsx
│       │   └── ui/                  # ArticleCard, BrandLogo, DownloadDropdown, EmptyState, Icon, PhoneMockup, RevealWords
│       ├── pages/                   # LandingPage.tsx, ArticlesDirectoryPage.tsx, ArticleReaderPage.tsx
│       └── styles/                  # shared.css, landing.css, articles.css
├── vercel.json                      # Konfigurasi redirect kemitraan/kebijakan & SPA rewrite
├── Dockerfile                       # Build container Nginx produksi
├── nginx.default.conf.template      # Template reverse proxy Nginx untuk Cloud Run
└── cloudbuild.yaml                  # Pipeline CI/CD Google Cloud Build
```

---

## Routing, Redirect, & Deployment

- **SPA & Artikel Routes (`useRouter.ts` & `vercel.json`):**
  - `/` — Landing Page utama
  - `/artikel` — Direktori & pencarian artikel (`?category=...`)
  - `/artikel/:uuid` — Halaman detail artikel
  - `vercel.json` juga menangani beberapa *shortlink redirect* resmi (`/AboutPatnershipGoNgaji`, `/PartnershipGuruNgajiGoNgaji`, `/privacy-policy`, `/term`, dll.) serta rewrite non-API/asset ke `/index.html`.
- **Multi-Repo Push (`origin`):**
  - Remote `origin` dikonfigurasi dengan multi-push URL sehingga `git push origin main` akan menyinkronkan ke `RANZEIN/react-gongaji-landingpage` dan `Gongaji-Apps/REACT-WEB-GONGAJI-LANDINGPAGE` sekaligus.
- **Target Deployment:**
  - **Vercel:** Build otomatis dengan preset Vite (`dist/`) + Serverless Functions pada `api/`.
  - **Google Cloud Run:** Menggunakan `Dockerfile`, `nginx.default.conf.template`, dan `cloudbuild.yaml`.
