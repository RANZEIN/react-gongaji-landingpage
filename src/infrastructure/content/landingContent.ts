import type { ApiArticle } from "@/domain/entities/article"
import type {
  BallIconItem,
  DonasiQuCampaign,
  DownloadPlatformOption,
  GatewaySlide,
  NavItem,
  WallPortraitAsset,
} from "@/domain/entities/ecosystem"
import { GONGAJI_LINKS } from "@/infrastructure/config/gongajiConfig"

export const GONGAJI_LOGO = {
  markPath:
    "M42,37h23.31c6.21,0,11.45,2.72,14.31,6.71,2.86-3.99,8.1-6.71,14.31-6.71h23.31v66.24h-23.31c-6.6,0-12.53,6.39-14.31,8.99-1.74-2.68-7.71-8.99-14.31-8.99h-23.31V37ZM79.62,54.27c-1.74-2.68-7.71-8.99-14.31-8.99h-14.45v49.69h14.45c6.21,0,11.45,2.72,14.31,6.71,2.86-3.99,8.1-6.71,14.31-6.71h14.45v-49.69h-14.45c-6.6,0-12.53,6.39-14.31,8.99h0Z",
  wordmarkPaths: [
    "M158.13,111.14c-3.33,0-6.34-.4-9.03-1.2-2.64-.75-5.12-1.77-7.44-3.05v-8.83c1.48,1.07,3.09,2.03,4.83,2.89,1.74.86,3.59,1.53,5.54,2.01,1.95.48,3.99.72,6.1.72,4.43,0,7.87-1.04,10.3-3.13,2.48-2.03,3.72-5.38,3.72-10.03v-3.77c-1.79,2.19-3.83,3.96-6.1,5.3-2.27,1.34-5.02,2.01-8.24,2.01-3.48,0-6.65-.8-9.5-2.41-2.8-1.66-5.04-3.93-6.73-6.82-1.69-2.89-2.53-6.23-2.53-10.03s.84-7.41,2.53-10.36c1.74-2.94,4.04-5.22,6.89-6.82,2.85-1.66,5.97-2.49,9.35-2.49,3.17,0,5.81.62,7.92,1.85,2.17,1.18,4.07,2.7,5.7,4.58l9.9-5.46v33.8c0,4.66-1,8.56-3.01,11.72-1.95,3.16-4.67,5.54-8.16,7.14-3.43,1.61-7.44,2.41-12.04,2.41ZM160.19,86.34c2.22,0,4.22-.48,6.02-1.44,1.85-1.02,3.3-2.41,4.36-4.17,1.06-1.82,1.58-3.85,1.58-6.1s-.53-4.33-1.58-6.1c-1.06-1.77-2.51-3.16-4.36-4.17-1.79-1.02-3.83-1.53-6.1-1.53s-4.22.51-6.02,1.53c-1.74,1.02-3.11,2.41-4.12,4.17-1,1.71-1.51,3.72-1.51,6.02s.5,4.25,1.51,6.02,2.38,3.18,4.12,4.25c1.79,1.02,3.83,1.53,6.1,1.53Z",
    "M206.34,97.25c-4.12,0-7.79-.91-11.01-2.73-3.22-1.87-5.75-4.42-7.6-7.63-1.85-3.21-2.77-6.74-2.77-10.6,0-2.94.53-5.7,1.58-8.27,1.06-2.57,2.53-4.82,4.43-6.74,1.95-1.93,4.25-3.43,6.89-4.5,2.64-1.12,5.49-1.69,8.55-1.69,4.17,0,7.87.96,11.09,2.89,3.27,1.87,5.83,4.39,7.68,7.55,1.9,3.16,2.85,6.69,2.85,10.6,0,3-.55,5.78-1.66,8.35-1.11,2.57-2.67,4.82-4.67,6.74-2.01,1.93-4.33,3.43-6.97,4.5-2.59,1.02-5.38,1.53-8.39,1.53ZM206.42,89.23c2.43,0,4.57-.59,6.42-1.77,1.85-1.23,3.3-2.84,4.36-4.82,1.06-1.98,1.58-4.12,1.58-6.42s-.53-4.52-1.58-6.5-2.51-3.56-4.36-4.74c-1.85-1.23-4.01-1.85-6.49-1.85s-4.57.59-6.42,1.77c-1.79,1.18-3.19,2.76-4.2,4.74-1,1.93-1.51,4.09-1.51,6.5s.53,4.68,1.58,6.66c1.11,1.98,2.59,3.56,4.43,4.74,1.85,1.12,3.91,1.69,6.18,1.69Z",
    "M231.55,96.37v-40.3l9.5,5.38c1.43-1.82,3.17-3.32,5.23-4.5,2.06-1.18,4.49-1.77,7.29-1.77,3.06,0,5.62.64,7.68,1.93,2.11,1.28,3.7,3.1,4.75,5.46,1.11,2.3,1.66,5,1.66,8.11v25.69h-9.35v-22.8c0-2.46-.42-4.42-1.27-5.86-.79-1.5-1.82-2.57-3.09-3.21-1.21-.64-2.51-.96-3.88-.96s-2.69.32-4.12.96c-1.43.64-2.64,1.69-3.64,3.13-.95,1.44-1.43,3.43-1.43,5.94v22.8h-9.35Z",
    "M290.18,111.14c-3.33,0-6.34-.4-9.03-1.2-2.64-.75-5.12-1.77-7.44-3.05v-8.83c1.48,1.07,3.09,2.03,4.83,2.89,1.74.86,3.59,1.53,5.54,2.01,1.95.48,3.99.72,6.1.72,4.44,0,7.87-1.04,10.3-3.13,2.48-2.03,3.72-5.38,3.72-10.03v-3.77c-1.8,2.19-3.83,3.96-6.1,5.3-2.27,1.34-5.01,2.01-8.24,2.01-3.48,0-6.65-.8-9.5-2.41-2.8-1.66-5.04-3.93-6.73-6.82-1.69-2.89-2.54-6.23-2.54-10.03s.85-7.41,2.54-10.36c1.74-2.94,4.04-5.22,6.89-6.82,2.85-1.66,5.97-2.49,9.35-2.49,3.17,0,5.81.62,7.92,1.85,2.16,1.18,4.06,2.7,5.7,4.58l9.9-5.46v33.8c0,4.66-1,8.56-3.01,11.72-1.95,3.16-4.67,5.54-8.16,7.14-3.43,1.61-7.45,2.41-12.04,2.41ZM292.24,86.34c2.22,0,4.22-.48,6.02-1.44,1.85-1.02,3.3-2.41,4.36-4.17,1.06-1.82,1.58-3.85,1.58-6.1s-.53-4.33-1.58-6.1c-1.06-1.77-2.51-3.16-4.36-4.17-1.79-1.02-3.83-1.53-6.1-1.53s-4.22.51-6.02,1.53c-1.74,1.02-3.12,2.41-4.12,4.17-1,1.71-1.5,3.72-1.5,6.02s.5,4.25,1.5,6.02c1,1.77,2.38,3.18,4.12,4.25,1.79,1.02,3.83,1.53,6.1,1.53Z",
    "M332.45,97.25c-2.53,0-4.99-.54-7.36-1.61-2.38-1.12-4.33-2.73-5.86-4.82-1.48-2.14-2.22-4.76-2.22-7.87,0-2.46.45-4.52,1.35-6.18.95-1.66,2.22-3,3.8-4.01,1.58-1.07,3.38-1.82,5.39-2.25,2.01-.48,4.07-.72,6.18-.72,2.22,0,4.3.21,6.26.64,1.95.37,3.72.96,5.31,1.77v-1.28c0-2.89-1-4.92-3.01-6.1-2.01-1.23-4.7-1.85-8.08-1.85-2.43,0-4.83.27-7.21.8-2.32.54-4.67,1.44-7.05,2.73v-7.79c2.06-.86,4.38-1.63,6.97-2.33,2.64-.7,5.54-1.04,8.71-1.04,3.7,0,6.94.62,9.74,1.85,2.85,1.18,5.07,2.97,6.65,5.38,1.64,2.41,2.45,5.41,2.45,8.99v25.13l-9.35-4.42c-1.69,1.61-3.54,2.84-5.54,3.69-2.01.86-4.38,1.28-7.13,1.28ZM335.3,90.51c2.17,0,4.07-.37,5.7-1.12,1.64-.8,3.06-1.9,4.28-3.29v-7.87c-1.11-.59-2.43-1.12-3.96-1.61-1.48-.54-3.27-.8-5.39-.8-1.58,0-3.14.27-4.67.8-1.48.54-2.69,1.34-3.64,2.41-.95,1.07-1.43,2.46-1.43,4.17,0,1.61.42,2.97,1.27,4.09.85,1.07,1.95,1.87,3.33,2.41,1.43.54,2.93.8,4.51.8Z",
    "M364,111.14c-.95,0-1.8-.05-2.53-.16-.74-.11-1.45-.24-2.14-.4v-7.22c.48.16.92.27,1.35.32.47.11.92.16,1.35.16,1.48,0,2.48-.48,3.01-1.44.53-.91.79-2.11.79-3.61v-42.71h9.27v41.66c0,2.73-.34,5.08-1.03,7.06-.63,2.03-1.74,3.59-3.33,4.66-1.58,1.12-3.83,1.69-6.73,1.69ZM370.26,49.73c-1.69,0-3.11-.54-4.28-1.61-1.16-1.07-1.74-2.46-1.74-4.17s.58-3.18,1.74-4.25c1.16-1.07,2.59-1.61,4.28-1.61,1.58,0,2.98.54,4.2,1.61,1.21,1.02,1.82,2.44,1.82,4.25,0,1.71-.61,3.1-1.82,4.17-1.21,1.07-2.61,1.61-4.2,1.61Z",
    "M381.39,96.37v-40.3h9.27v40.3h-9.27ZM385.9,49.73c-1.58,0-2.98-.54-4.2-1.61-1.16-1.07-1.74-2.46-1.74-4.17s.55-3.18,1.66-4.25c1.16-1.07,2.59-1.61,4.28-1.61s3.19.54,4.36,1.61c1.16,1.02,1.74,2.44,1.74,4.25,0,1.71-.58,3.1-1.74,4.17-1.16,1.07-2.61,1.61-4.36,1.61Z",
  ],
} as const

export const NAV_ITEMS: readonly NavItem[] = [
  { label: "Ekosistem", href: "#fitur", live: true },
  { label: "Artikel", href: "/artikel" },
  { label: "Kontak", href: `mailto:${GONGAJI_LINKS.email}` },
]

export const DOWNLOAD_OPTIONS: readonly DownloadPlatformOption[] = [
  {
    id: "play-store",
    name: "Google Play",
    meta: "Android · Rating 4.8★",
    href: GONGAJI_LINKS.playStore,
    kind: "play",
  },
  {
    id: "app-store",
    name: "App Store",
    meta: "iPhone & iPad · Rating 4.8★",
    href: GONGAJI_LINKS.appStore,
    kind: "apple",
  },
]

export const DECK1_ASSETS = [
  {
    kind: "tilawah" as const,
    theme: "sunburst" as const,
    badge: "JADWAL SHALAT",
    title: "Shalat & Adzan",
    sub: "Pengingat Sesuai Lokasi",
    pct: 72,
    meta: "Menuju Maghrib · 17:55",
    icon: "icons/jadwal-sholat.webp",
  },
  {
    kind: "hafalan" as const,
    theme: "sky" as const,
    badge: "MUROTTAL",
    title: "Audio Murottal",
    sub: "Dengarkan Ayat Kapan Saja",
    chips: ["Qari Pilihan", "Putar Offline"],
    icon: "icons/asmaul-husna.webp",
  },
  {
    kind: "showcase" as const,
    theme: "mint" as const,
    badge: "QR READER",
    title: "QR Reader",
    sub: "Pindai QR Mushaf & Buku",
    icon: "icons/qr.webp",
  },
  {
    kind: "article" as const,
    theme: "rose" as const,
    badge: "ARTIKEL ISLAMI",
    title: "Artikel Pilihan",
    sub: "Bacaan Ringan Setiap Hari",
    noteTitle: "Kajian & Panduan",
    noteLines: "Bahasan fikih, adab, dan hikmah harian.",
    icon: "icons/artikel.webp",
  },
  {
    kind: "steps" as const,
    theme: "dark" as const,
    badge: "VR MANASIK",
    title: "VR Haji Umrah",
    sub: "Simulasi Manasik 3D",
    steps: ["Ihram & Wukuf", "Tawaf & Sa’i", "Tahalul"],
    icon: "icons/vr.webp",
  },
  {
    kind: "qulib" as const,
    badge: "QU-LIB",
    title: "Qu-Lib",
    sub: "300+ buku & audiobook Islami",
    chips: ["Tafsir & Sirah", "Baca Offline"],
    icon: "icons/sirah.webp",
  },
  {
    kind: "asmaul" as const,
    badge: "ASMAUL HUSNA",
    title: "99 Asmaul Husna",
    sub: "Teks Arab, Arti & Audio",
    names: ["Ar-Rahman · Maha Pengasih", "Ar-Rahim · Maha Penyayang", "Al-Malik · Maha Merajai"],
    icon: "icons/asmaul-husna.webp",
  },
  {
    kind: "app" as const,
    badge: "Go Ngaji",
    rating: "4.8 ★",
    path: "app/screen-gongaji.webp",
  },
] as const

export const GATEWAY_SLIDES: readonly GatewaySlide[] = [
  {
    path: "mentors/qursus-mentor.webp",
    video: "media/gongaji-fitur-demo-v4.mp4",
    alt: "Gongaji App — sahabat tilawah dan ibadah harian bersama Al-Qur’an",
    badge: "Gongaji App",
    caption: "Tilawah harian, murottal, dan panduan ibadah lengkap",
  },
  {
    path: "mentors/qursus-mentor.webp",
    video: "media/video-qursus.mp4",
    alt: "Qursus by Gongaji — kelas mengaji live terbimbing pengajar",
    badge: "Qursus",
    caption: "Kelas live 5–8 peserta, Pemula 1 hingga Mahir 2",
  },
  {
    path: null,
    video: null,
    alt: "DonasiQu by Gongaji — segera hadir bersama Qubba Foundation",
    badge: "DonasiQu",
    caption: "Kanal sedekah & wakaf bersama Qubba Foundation",
  },
]

export const DECK2_CARDS = [
  {
    kind: "features" as const,
    badge: "ZAKAT & MASJID",
    title: "Alat Bantu Ibadah",
    sub: "Zakat, Qurban, Hijriah & Masjid",
    icons: [
      "icons/kalkulator-zakat.webp",
      "icons/qurban.webp",
      "icons/kalender-hijriyah.webp",
      "icons/masjid-terdekat.webp",
    ],
  },
  { kind: "info" as const },
  {
    kind: "tilawah" as const,
    badge: "TARGET TILAWAH",
    title: "Target Khatam 30 Hari",
    sub: "Catat progres bacaan harian",
    meta: "Juz 12 · 72% Selesai",
    icon: "icons/tafsir.webp",
  },
  {
    kind: "murottal" as const,
    badge: "HAFALAN",
    title: "Mushaf Hafalan & Tikrar",
    sub: "Ulangi ayat sampai lancar",
    meta: "Mode Hafalan · Juz 30",
    icon: "icons/hadist.webp",
  },
  {
    kind: "photo" as const,
    badge: "MUSHAF DIGITAL",
    title: "Beragam Pilihan Mushaf",
    sub: "Mode tilawah, per ayat, hingga perkata",
    photo: "app/app-quran.webp",
  },
  {
    kind: "rapor" as const,
    badge: "PANDUAN SHALAT",
    title: "Wudhu, Shalat & Dzikir",
    sub: "Panduan praktis langkah demi langkah",
    levels: ["1. Tata Cara Wudhu", "2. Bacaan Shalat", "3. Dzikir Pagi & Petang"],
  },
  {
    kind: "donasiqu" as const,
    badge: "TAFSIR & HADITS",
    title: "Tafsir, Hadits & Kisah Nabi",
    sub: "Referensi terpercaya untuk belajar",
    meta: "Tersedia di Go Ngaji",
    icon: "icons/kisah-25-nabi.webp",
  },
] as const

export const BAND_TOP_ASSETS = [
  { path: "icons/tafsir.webp", kind: "icon" as const, bg: "#99CC33" },
  { path: "icons/hadist.webp", kind: "icon" as const, bg: "#F95C0F" },
  { path: "icons/dzikir.webp", kind: "icon" as const, bg: "#FA2A82" },
  { path: "icons/doa.webp", kind: "icon" as const, bg: "#009E97" },
  { path: "icons/asmaul-husna.webp", kind: "icon" as const, bg: "#000CD4" },
  { path: "icons/jadwal-sholat.webp", kind: "icon" as const, bg: "#86E1B6" },
  { path: "icons/arah-kiblat.webp", kind: "icon" as const, bg: "#FBC800" },
  { path: "icons/kalender-hijriyah.webp", kind: "icon" as const, bg: "#FF5B0D" },
  { path: "icons/kisah-25-nabi.webp", kind: "icon" as const, bg: "#B2DC0C" },
  { path: "icons/sirah.webp", kind: "icon" as const, bg: "#7530BE" },
  { path: "icons/tata-cara-sholat.webp", kind: "icon" as const, bg: "#00BDA6" },
  { path: "icons/vr.webp", kind: "icon" as const, bg: "#5FC8A0" },
  { path: "icons/qr.webp", kind: "icon" as const, bg: "#FF1260" },
  { path: "icons/masjid-terdekat.webp", kind: "icon" as const, bg: "#F95C0F" },
  { path: "icons/kalkulator-zakat.webp", kind: "icon" as const, bg: "#009E97" },
  { path: "icons/qurban.webp", kind: "icon" as const, bg: "#FBC800" },
] as const

export const BAND_BOT_ASSETS = [
  { path: "icons/donasi.webp", kind: "icon" as const, bg: "#75B986" },
  { path: "icons/shopping.webp", kind: "icon" as const, bg: "#F39F18" },
  { path: "icons/artikel.webp", kind: "icon" as const, bg: "#7B39BD" },
  { path: "icons/more.webp", kind: "icon" as const, bg: "#F2A2C9" },
  { path: "icons/jadwal-sholat.webp", kind: "icon" as const, bg: "#E89C00" },
  { path: "icons/tafsir.webp", kind: "icon" as const, bg: "#4AC9AC" },
  { path: "icons/dzikir.webp", kind: "icon" as const, bg: "#F72D79" },
  { path: "icons/doa.webp", kind: "icon" as const, bg: "#FF4518" },
  { path: "icons/arah-kiblat.webp", kind: "icon" as const, bg: "#FBD2BE" },
  { path: "icons/asmaul-husna.webp", kind: "icon" as const, bg: "#FA652D" },
  { path: "icons/hadist.webp", kind: "icon" as const, bg: "#007D8A" },
  { path: "icons/vr.webp", kind: "icon" as const, bg: "#1047A1" },
  { path: "icons/kalkulator-zakat.webp", kind: "icon" as const, bg: "#13A7CD" },
  { path: "icons/qurban.webp", kind: "icon" as const, bg: "#7B39BD" },
  { path: "icons/sirah.webp", kind: "icon" as const, bg: "#F39F18" },
  { path: "icons/masjid-terdekat.webp", kind: "icon" as const, bg: "#4AC9AC" },
] as const

export const DONASIQU_CAMPAIGNS: readonly DonasiQuCampaign[] = []

export const DEFAULT_ARTICLES: readonly ApiArticle[] = [
  {
    article_uuid: "34789f0c-dd6b-4cbe-8308-c40afdd8a6b9",
    article_title: "Untung Besar di Malam Lailatul Qadar",
    article_excerpt:
      "Bagaimana jika ada satu malam dalam hidup kita yang nilainya lebih berharga daripada delapan puluh tiga tahun yang kita habiskan untuk ibadah? Jika ada satu malam yang mampu menghapus dosa-dosa masa lalu hanya dengan beberapa rekaat salat dan doa yang tulus, apakah kita akan melewatkannya begitu saja?",
    article_image_url:
      "https://storage.googleapis.com/gongaji-assets/feature-article/article/34789f0c-dd6b-4cbe-8308-c40afdd8a6b9/c72326fd-02eb-4430-a8c2-a8587e70f7b9.webp",
    article_author: "Muhammad Idris, Lc.",
    article_category: "Ramadan",
    article_published_at: "2026-03-04T00:00:00+07:00",
    article_total_view: 909,
    article_total_comment: 16,
  },
  {
    article_uuid: "e7b09aa4-0fea-4e60-8f15-a18eb0d82bf1",
    article_title: "Etika “Sharenting” (Berbagi Konten Anak di Media Sosial) dalam Islam",
    article_excerpt:
      "Di era digital, fenomena “sharenting” yaitu berbagi konten anak telah menjadi praktik umum. Orang tua dengan mudah mengunggah foto, video, dan cerita tentang anak mereka ke media sosial, mulai dari momen lucu, prestasi, hingga kondisi keseharian.",
    article_image_url:
      "https://storage.googleapis.com/gongaji-assets/feature-article/article/e7b09aa4-0fea-4e60-8f15-a18eb0d82bf1/4942baf8-ea75-4ea6-9b8f-70e22425b5f3.webp",
    article_author: "Junaidi, S.H., M.H.",
    article_category: "Fikih, Fikih Keluarga",
    article_published_at: "2026-03-03T00:00:00+07:00",
    article_total_view: 403,
    article_total_comment: 2,
  },
  {
    article_uuid: "f4f02544-f52e-4d95-a3e6-10929385b5ce",
    article_title: "Tafsir Surah An-Naba (Bag. 4): Betapa Indahnya Kenikmatan Surga",
    article_excerpt:
      "Terkait tadabbur dan tafsir surah An-Naba, kita sekarang memasuki bagian yang keempat. Ayat ke 31–36 menjelaskan tentang berbagai kenikmatan surga yang Allah janjikan kepada hamba-Nya yang taat menjalankan perintah dan menjauhi larangan.",
    article_image_url:
      "https://storage.googleapis.com/gongaji-assets/feature-article/article/f4f02544-f52e-4d95-a3e6-10929385b5ce/8595d928-a295-480d-8ef9-6e9d6a4225c2.webp",
    article_author: "Dany Indra Permana, S.Si., M.H.",
    article_category: "Al-Qur'an",
    article_published_at: "2026-03-02T00:00:00+07:00",
    article_total_view: 630,
    article_total_comment: 0,
  },
]

export const WALL_ASSETS: readonly WallPortraitAsset[] = [
  { path: "mentors/dian.webp", bg: "#F2A70B" },
  { path: "mentors/ilham.webp", bg: "#00A99D" },
  { path: "mentors/teja.webp", bg: "#F26419" },
  { path: "mentors/ardi.webp", bg: "#00B5A3" },
  { path: "mentors/rikrik.webp", bg: "#D65DF2" },
  { path: "mentors/ardi.webp", bg: "#B5E600" },
  { path: "mentors/rikrik.webp", bg: "#E89B00" },
  { path: "", bg: "" },
  { path: "mentors/dian.webp", bg: "#FA5E17" },
  { path: "mentors/ilham.webp", bg: "#FF4E6B" },
  { path: "mentors/teja.webp", bg: "#F91D67" },
  { path: "mentors/dian.webp", bg: "#8B2FC0" },
  { path: "mentors/ilham.webp", bg: "#4CD399" },
  { path: "mentors/rikrik.webp", bg: "#FF663C" },
  { path: "mentors/ardi.webp", bg: "#702EB4" },
]

export const QURSUS_FEATURED_MENTOR = {
  avatar: "mentors/mentor-center.webp",
  video: "media/video-qursus.mp4",
  name: "Tim Pengajar Qursus",
  badge: "Pengajar Bersertifikat",
  highlights: ["Tahsin & Tajwid", "Makhorijul Huruf", "Ikhwan & Akhwat Terpisah"],
  summary: "Kelas live grup kecil 5–8 peserta, Pemula 1 hingga Mahir 2.",
} as const

export const PARTNER_LOGOS = [
  {
    id: "pusdiqu",
    name: "Pusdiqu",
    role: "Pendidikan Al-Qur’an",
    detail: "Pusat Studi Al-Qur’an",
    path: "partner/pusdiqu.png",
    width: 751,
    height: 773,
  },
  {
    id: "qubba-foundation",
    name: "Qubba Foundation",
    role: "Filantropi & Wakaf",
    detail: "Yayasan Quran Bina Bangsa",
    path: "partner/qubba-foundation.png",
    width: 2047,
    height: 566,
  },
  {
    id: "sharing-happiness",
    name: "Sharing Happiness",
    role: "Aksi Kemanusiaan",
    detail: "Kolaborasi Kebaikan",
    path: "partner/sharing-happiness.png",
    width: 1650,
    height: 975,
  },
] as const

export const DOODLES = [
  "M12 3l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.4 6.8 19.2l1-5.9L3.5 9.2l5.9-.8z",
  "M4 6.5A2.5 2.5 0 0 1 6.5 4H12v16H6.5A2.5 2.5 0 0 1 4 17.5z M20 6.5A2.5 2.5 0 0 0 17.5 4H12v16h5.5a2.5 2.5 0 0 0 2.5-2.5z",
  "M12 8a4 4 0 1 0 .01 0 M8 15a4 4 0 1 0 .01 0 M16 15a4 4 0 1 0 .01 0",
  "M15 4a7 7 0 1 0 5 11.9A6 6 0 0 1 15 4z",
  "M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z",
  "M6 18c0-8 5-12 12-12 0 7-4 12-12 12z M6 18l7-7",
  "M13 3L5 13h6l-1 8 8-10h-6z",
  "M12 3l6 4v10l-6 4-6-4V7z M12 3v18 M6 7l12 10 M18 7L6 17",
  "M12 4a8 8 0 1 0 .01 0 M12 4v16 M4 12h16 M6.5 6.5l11 11",
] as const

export const GONGAJI_BALL_ICONS: readonly BallIconItem[] = [
  { kind: "mark", label: "Gongaji App" },
  { kind: "img", path: "icons/tafsir.webp", label: "Tafsir Al-Qur’an" },
  { kind: "img", path: "icons/dzikir.webp", label: "Dzikir Harian" },
  { kind: "img", path: "icons/jadwal-sholat.webp", label: "Jadwal Shalat" },
  { kind: "img", path: "icons/arah-kiblat.webp", label: "Arah Kiblat" },
  { kind: "img", path: "icons/doa.webp", label: "Doa Harian" },
  { kind: "img", path: "icons/hadist.webp", label: "Kumpulan Hadits" },
  { kind: "img", path: "icons/vr.webp", label: "Manasik VR" },
  { kind: "img", path: "icons/qr.webp", label: "QR Content" },
  { kind: "img", path: "icons/sirah.webp", label: "Qu-Lib & Sirah" },
  { kind: "img", path: "icons/asmaul-husna.webp", label: "Asmaul Husna" },
  { kind: "img", path: "icons/kalender-hijriyah.webp", label: "Kalender Hijriyah" },
  { kind: "img", path: "icons/kalkulator-zakat.webp", label: "Kalkulator Zakat" },
  { kind: "img", path: "icons/donasiqu_logo.svg", label: "DonasiQu" },
]

