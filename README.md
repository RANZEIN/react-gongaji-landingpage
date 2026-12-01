# Gongaji Landing Page

Landing page resmi ekosistem **Gongaji** (`Gongaji App`, `Qursus`, dan `DonasiQu`), dibangun dengan React, TypeScript, Vite, dan Tailwind CSS v4 menggunakan struktur **Clean Architecture**.

```bash
npm install
npm run dev      # http://localhost:5173
npm run typecheck
npm run build    # production build in dist/
```

## Struktur Clean Architecture

- `src/domain/`: Entitas murni (`entities/article.ts`, `entities/ecosystem.ts`) dan kalkulasi/logika bisnis tanpa ketergantungan UI (`services/articleFormatter.ts`, `services/motionMath.ts`, `services/hoopPhysics.ts`).
- `src/infrastructure/`: Konfigurasi eksternal & tautan (`config/gongajiConfig.ts`), repository Public Article API (`api/articleRepository.ts`), dan konten/aset statis (`content/landingContent.ts`).
- `src/application/`: Hooks koordinasi state & side-effect (`hooks/useRouter.ts`, `hooks/useTheme.ts`, `hooks/useArticles.ts`, `hooks/useLandingEngine.ts`).
- `src/presentation/`:
  - `styles/`: Stylesheet terpisah (`shared.css`, `landing.css`, `articles.css`).
  - `components/ui/`: Komponen UI modular (`Icon.tsx`, `BrandLogo.tsx`, `RevealWords.tsx`, `DownloadDropdown.tsx`, `EmptyState.tsx`, `ArticleCard.tsx`).
  - `components/layout/`: Layout bersama (`Navbar.tsx`, `Footer.tsx`).
  - `components/landing/`: Section landing page yang terfokus per blok domain.
  - `pages/`: Halaman utama & artikel (`LandingPage.tsx`, `ArticlesDirectoryPage.tsx`, `ArticleReaderPage.tsx`).
- `api/article.ts` & `api/article/[uuid].ts`: Serverless proxy untuk deployment Vercel (`/api/article`).
- `Dockerfile`, `nginx.default.conf.template`, `cloudbuild.yaml`: Konfigurasi container Nginx + reverse proxy untuk deployment Google Cloud Run.
