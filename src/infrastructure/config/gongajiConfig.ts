export const GONGAJI_LINKS = {
  playStore: "https://play.google.com/store/apps/details?id=com.qursa.qursa&pcampaignid=web_share",
  appStore: "https://apps.apple.com/id/app/go-ngaji/id6740255632",
  qursus: "https://qursus-staging.gongaji.id/",
  qursusSignup: "https://qursus.gongaji.id/",
  email: "hello@gongaji.id",
  whatsapp: "+62 851-7993-8395",
  whatsappHref: "https://wa.me/6285179938395",
  instagram: "@gongaji.official",
} as const

export const THEME_STORAGE_KEY = "gongaji-theme"

export const FALLBACK_ARTICLE_IMAGE = "/assets/06-artikel-carousel/01-belajar-pemula.webp"

export const ARTICLES_PAGE_SIZE = 12

// Direct staging calls in local dev; production uses /api/article reverse proxy to avoid CORS.
const USE_DIRECT_STAGING_API =
  typeof window !== "undefined" &&
  (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1")

export const PUBLIC_ARTICLE_BASE = USE_DIRECT_STAGING_API
  ? "https://gongaji-service-article-staging-m3gra3glsq-et.a.run.app/v1/public/article"
  : "/api/article"

export const PUBLIC_ARTICLE_API = `${PUBLIC_ARTICLE_BASE}?limit=3`

export const getPublicArticleDetailUrl = (uuid: string) =>
  `${PUBLIC_ARTICLE_BASE}/${encodeURIComponent(uuid)}`

export const buildAssetResolver = (assetBase = "/assets/") => {
  const base = assetBase.replace(/\/?$/, "/")
  return (rel: string) => base + rel
}

