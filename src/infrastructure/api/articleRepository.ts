import type { ApiArticle, ApiArticleDetail, ArticlePageResult } from "@/domain/entities/article"
import { getPublicArticleDetailUrl, PUBLIC_ARTICLE_API, PUBLIC_ARTICLE_BASE } from "@/infrastructure/config/gongajiConfig"

export async function fetchFeaturedPublicArticles(signal?: AbortSignal): Promise<readonly ApiArticle[]> {
  const res = await fetch(PUBLIC_ARTICLE_API, { signal })
  if (!res.ok) return []
  const json = (await res.json()) as { data?: { data?: ApiArticle[] } } | null
  const rows = json?.data?.data
  return Array.isArray(rows) ? rows : []
}

export async function fetchPublicArticlesPage(
  page = 1,
  limit = 24,
  signal?: AbortSignal,
): Promise<ArticlePageResult> {
  const res = await fetch(`${PUBLIC_ARTICLE_BASE}?page=${page}&limit=${limit}`, { signal })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  const json = await res.json()
  const list = Array.isArray(json?.data?.data) ? (json.data.data as ApiArticle[]) : []
  const total = typeof json?.data?.total === "number" ? json.data.total : list.length
  const perPage = typeof json?.data?.limit === "number" && json.data.limit > 0 ? json.data.limit : list.length || limit
  return { items: list, total, perPage }
}

export async function fetchAllPublicArticles(signal?: AbortSignal) {
  const first = await fetchPublicArticlesPage(1, 24, signal)
  const totalPages = Math.min(20, Math.max(1, Math.ceil(first.total / Math.max(1, first.perPage))))
  if (totalPages === 1) {
    return { items: first.items, total: first.total }
  }
  const rest = await Promise.all(
    Array.from({ length: totalPages - 1 }, (_, idx) =>
      fetchPublicArticlesPage(idx + 2, 24, signal)
        .then((p) => p.items)
        .catch(() => [] as ApiArticle[]),
    ),
  )
  const seen = new Set<string>()
  const merged: ApiArticle[] = []
  for (const item of [...first.items, ...rest.flat()]) {
    if (!seen.has(item.article_uuid)) {
      seen.add(item.article_uuid)
      merged.push(item)
    }
  }
  return { items: merged, total: Math.max(first.total, merged.length) }
}

export async function fetchPublicArticleDetail(uuid: string, signal?: AbortSignal): Promise<ApiArticleDetail> {
  const res = await fetch(getPublicArticleDetailUrl(uuid), { signal })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  const json = await res.json()
  if (!json?.data?.article_uuid) throw new Error("Artikel tidak ditemukan")
  return json.data as ApiArticleDetail
}

