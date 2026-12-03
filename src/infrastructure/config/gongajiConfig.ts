export const GONGAJI_LINKS = {
  playStore: "https://play.google.com/store/apps/details?id=com.qursa.qursa&pcampaignid=web_share",
  appStore: "https://apps.apple.com/id/app/go-ngaji/id6740255632",
  qursus: "https://qursus.gongaji.id/",
  qursusSignup: "https://qursus.gongaji.id/",
  email: "hello@gongaji.id",
  whatsapp: "+62 851-7993-8395",
  whatsappHref: "https://wa.me/6285179938395",
  instagram: "@gongaji.official",
} as const

export const THEME_STORAGE_KEY = "gongaji-theme"

export const FALLBACK_ARTICLE_IMAGE = "/assets/articles/fallback-cover.webp"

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

export interface DeviceStoreTarget {
  platform: "ios" | "android" | "other"
  storeName: "App Store" | "Google Play"
  href: string
}

/** Detect user device OS so download CTA redirects straight to App Store or Google Play. */
export function detectDeviceStore(): DeviceStoreTarget {
  if (typeof navigator === "undefined") {
    return { platform: "other", storeName: "Google Play", href: GONGAJI_LINKS.playStore }
  }

  const ua = navigator.userAgent || ""
  const navPlatform =
    (navigator as Navigator & { userAgentData?: { platform?: string } }).userAgentData?.platform ||
    navigator.platform ||
    ""
  const maxTouchPoints = navigator.maxTouchPoints || 0

  if (/android/i.test(ua) || /android/i.test(navPlatform)) {
    return { platform: "android", storeName: "Google Play", href: GONGAJI_LINKS.playStore }
  }

  const isAppleDevice =
    /iphone|ipad|ipod|macintosh|mac os x/i.test(ua) ||
    /iphone|ipad|ipod|ios|mac/i.test(navPlatform) ||
    (/mac/i.test(navPlatform) && maxTouchPoints > 1)

  if (isAppleDevice) {
    return { platform: "ios", storeName: "App Store", href: GONGAJI_LINKS.appStore }
  }

  return { platform: "other", storeName: "Google Play", href: GONGAJI_LINKS.playStore }
}

