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

export const PUBLIC_TESTIMONY_API =
  "https://gongaji-service-public-m3gra3glsq-et.a.run.app/v1/testimony/get"

export const VOUCHER_CLAIM_API_BASE =
  "https://gongaji-service-subscription-m3gra3glsq-et.a.run.app/v1/voucher/claim"

export const VOUCHER_TYPE_IDS = {
  "HAJI-UMRAH": "1b01a605-6caa-4ba5-8700-be967dc75cd0",
  OTHER: "050ea0c5-83df-4bfb-ac66-18eccb1bff52",
} as const

export const TEBAR_MUSHAF_CONFIG = {
  campaignUrl: "https://www.wakafsalman.or.id/project/quran-untuk-santri-pelosok-jabar",
  whatsappDonateHref:
    "https://wa.me/6282117991949?text=Saya+ingin+berdonasi+untuk+program+Quran+untuk+Santri+Pelosok+Jabar",
  collectedAmountText: "Rp 1.650.000",
  targetAmountText: "Rp 300.000.000",
  progressPct: 0.55,
} as const

export const EXTERNAL_REDIRECT_MAP: Record<string, string> = {
  "/aboutpatnershipgongaji":
    "https://www.canva.com/design/DAGHzNJgMZo/bDx9jYOY4OyZri2NbgjMmA/edit?utm_content=DAGHzNJgMZo&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton",
  "/partnershipgurungajigongaji":
    "https://docs.google.com/forms/d/e/1FAIpQLSe41-wRzl57CpgokzpGyEgGIbd0GQ07sX2rfysrlYaW9I1NvQ/viewform",
  "/privacy-policy": "https://info.gongaji.id/privacy-policy",
  "/privacy-policy-apple": "https://info.gongaji.id/privacy-policy-apple",
  "/privacy-policy-rihlah": "https://info.gongaji.id/privacy-policy-rihlah",
  "/term": "https://info.gongaji.id/term",
  "/term-condition-claim-voucher": "https://info.gongaji.id/term-condition-claim-voucher",
  "/kebijakan-penghapusan-akun-gongaji": "https://info.gongaji.id/kebijakan-penghapusan-akun-gongaji",
  "/account-deletion-rihlah": "https://info.gongaji.id/account-deletion-rihlah",
}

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

