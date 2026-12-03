import { useCallback, useEffect, useMemo, useState } from "react"
import type { ApiArticle, ApiArticleDetail, ArticleSortMode } from "@/domain/entities/article"
import {
  countArticleCategories,
  estimateReadingMinutes,
  extractArticleCategories,
  extractArticleTags,
  filterAndSortArticles,
  sanitizeArticleHtml,
  selectRelatedArticles,
} from "@/domain/services/articleFormatter"
import {
  fetchAllPublicArticles,
  fetchFeaturedPublicArticles,
  fetchPublicArticleDetail,
} from "@/infrastructure/api/articleRepository"
import { ARTICLES_PAGE_SIZE } from "@/infrastructure/config/gongajiConfig"
import { DEFAULT_ARTICLES } from "@/infrastructure/content/landingContent"

export function useHomeArticles(override?: readonly ApiArticle[]) {
  const [liveArticles, setLiveArticles] = useState<readonly ApiArticle[]>(override ?? DEFAULT_ARTICLES)

  useEffect(() => {
    if (override) {
      setLiveArticles(override)
      return
    }
    const ctrl = new AbortController()
    fetchFeaturedPublicArticles(ctrl.signal)
      .then((rows) => {
        if (rows.length > 0) setLiveArticles(rows)
      })
      .catch(() => {
        // fallback cleanly ke DEFAULT_ARTICLES jika jaringan/API tidak tersedia
      })
    return () => ctrl.abort()
  }, [override])

  return liveArticles
}

export function useArticleDirectory(initialCategory = "Semua") {
  const [articles, setArticles] = useState<readonly ApiArticle[]>(DEFAULT_ARTICLES)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [reloadTick, setReloadTick] = useState(0)

  const [query, setQuery] = useState("")
  const [category, setCategory] = useState(initialCategory || "Semua")
  const [sort, setSort] = useState<ArticleSortMode>("newest")
  const [page, setPage] = useState(1)

  useEffect(() => {
    document.title = "Artikel & Wawasan — Gongaji"
    return () => {
      document.title = "Gongaji — Jalani hari bersama Al-Qur’an"
    }
  }, [])

  useEffect(() => {
    setCategory(initialCategory || "Semua")
    setPage(1)
  }, [initialCategory])

  useEffect(() => {
    const ctrl = new AbortController()
    setLoading(true)
    setError(null)
    fetchAllPublicArticles(ctrl.signal)
      .then((res) => {
        if (res.items.length > 0) {
          setArticles(res.items)
        }
        setLoading(false)
      })
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === "AbortError") return
        setError("Sebagian artikel terbaru belum berhasil dimuat. Anda tetap dapat membaca artikel pilihan di bawah.")
        setLoading(false)
      })
    return () => ctrl.abort()
  }, [reloadTick])

  const categoryCounts = useMemo(() => countArticleCategories(articles), [articles])

  const filtered = useMemo(
    () => filterAndSortArticles(articles, { category, query, sort }),
    [articles, category, query, sort],
  )

  const totalPages = Math.max(1, Math.ceil(filtered.length / ARTICLES_PAGE_SIZE))
  const safePage = Math.min(page, totalPages)
  const visibleItems = useMemo(() => {
    const start = (safePage - 1) * ARTICLES_PAGE_SIZE
    return filtered.slice(start, start + ARTICLES_PAGE_SIZE)
  }, [filtered, safePage])

  const hasActiveFilter = category !== "Semua" || query.trim().length > 0 || sort !== "newest"

  const updateQuery = useCallback((next: string) => {
    setQuery(next)
    setPage(1)
  }, [])

  const updateCategory = useCallback((next: string) => {
    setCategory(next)
    setPage(1)
  }, [])

  const updateSort = useCallback((next: ArticleSortMode) => {
    setSort(next)
    setPage(1)
  }, [])

  const resetFilters = useCallback(() => {
    setQuery("")
    setCategory("Semua")
    setSort("newest")
    setPage(1)
  }, [])

  const goToPage = useCallback((nextPage: number) => {
    setPage(nextPage)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }, [])

  const reload = useCallback(() => setReloadTick((t) => t + 1), [])

  return {
    articles,
    loading,
    error,
    query,
    category,
    sort,
    safePage,
    totalPages,
    filtered,
    visibleItems,
    categoryCounts,
    hasActiveFilter,
    updateQuery,
    updateCategory,
    updateSort,
    resetFilters,
    goToPage,
    reload,
  }
}

export function useArticleDetail(uuid: string) {
  const [article, setArticle] = useState<ApiArticleDetail | null>(null)
  const [related, setRelated] = useState<readonly ApiArticle[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)
  const [reloadTick, setReloadTick] = useState(0)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior })
    const ctrl = new AbortController()
    setLoading(true)
    setError(null)
    setCopied(false)

    fetchPublicArticleDetail(uuid, ctrl.signal)
      .then((detail) => {
        setArticle(detail)
        setLoading(false)
        document.title = `${detail.article_title} — Artikel Gongaji`
      })
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === "AbortError") return
        setError("Maaf, artikel ini sedang tidak dapat dimuat. Silakan muat ulang atau pilih bacaan lainnya.")
        setLoading(false)
      })

    fetchAllPublicArticles(ctrl.signal)
      .then((res) => {
        setRelated(res.items.filter((it) => it.article_uuid !== uuid))
      })
      .catch(() => {})

    return () => {
      ctrl.abort()
      document.title = "Gongaji — Jalani hari bersama Al-Qur’an"
    }
  }, [uuid, reloadTick])

  const cleanHtml = useMemo(
    () => (article ? sanitizeArticleHtml(article.article_description) : ""),
    [article],
  )
  const readMinutes = useMemo(
    () => (article ? estimateReadingMinutes(article.article_description) : 1),
    [article],
  )
  const categories = useMemo(
    () => (article ? extractArticleCategories(article) : []),
    [article],
  )
  const tags = useMemo(() => (article ? extractArticleTags(article) : []), [article])
  const relatedThree = useMemo(
    () => (article ? selectRelatedArticles(related, categories, 3) : []),
    [article, categories, related],
  )

  const handleCopyLink = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }, [])

  const reload = useCallback(() => setReloadTick((t) => t + 1), [])

  return {
    article,
    loading,
    error,
    copied,
    cleanHtml,
    readMinutes,
    categories,
    tags,
    relatedThree,
    handleCopyLink,
    reload,
  }
}

