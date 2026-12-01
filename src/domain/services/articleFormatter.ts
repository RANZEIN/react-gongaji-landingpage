import type { ApiArticle, ApiArticleDetail, ArticleSortMode } from "@/domain/entities/article"

export const cleanArticleExcerpt = (raw?: string | null) => (raw ?? "").replace(/\s+/g, " ").trim()

export const formatArticleDate = (iso?: string | null) => {
  if (!iso) return ""
  const dt = new Date(iso)
  if (Number.isNaN(dt.getTime())) return ""
  return new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "short", year: "numeric" }).format(dt)
}

export const splitCategories = (raw?: string | null) =>
  (raw ?? "")
    .split(",")
    .map((c) => c.trim())
    .filter(Boolean)

export const estimateReadingMinutes = (htmlOrText?: string | null) => {
  const plain = (htmlOrText ?? "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim()
  const words = plain ? plain.split(" ").length : 0
  return Math.max(1, Math.ceil(words / 180))
}

/** Sanitizes remote CMS HTML before rendering in the reader view. */
export function sanitizeArticleHtml(rawHtml?: string | null): string {
  const safeInput = rawHtml ?? ""
  if (!safeInput) return ""
  if (typeof DOMParser === "undefined") {
    return safeInput.replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "")
  }
  const parser = new DOMParser()
  const doc = parser.parseFromString(safeInput, "text/html")

  doc.querySelectorAll("script, style, iframe, object, embed, link, meta, form, input, button").forEach((el) => {
    el.remove()
  })

  doc.body.querySelectorAll("*").forEach((el) => {
    for (const attr of Array.from(el.attributes)) {
      const name = attr.name.toLowerCase()
      if (name === "style" || name === "class" || name === "id" || name.startsWith("on")) {
        el.removeAttribute(attr.name)
      }
      if ((name === "href" || name === "src") && /^\s*(javascript|data|vbscript):/i.test(attr.value)) {
        el.removeAttribute(attr.name)
      }
    }
    if (el.tagName === "A") {
      el.setAttribute("target", "_blank")
      el.setAttribute("rel", "noopener noreferrer")
    }
    if (el.tagName === "IMG") {
      el.setAttribute("loading", "lazy")
    }
  })

  doc.body.querySelectorAll("p, div").forEach((el) => {
    const text = (el.textContent || "").replace(/\u00a0/g, "").trim()
    if (!text && !el.querySelector("img, br, hr")) {
      el.remove()
    }
  })

  return doc.body.innerHTML
}

export function extractArticleCategories(article: Pick<ApiArticleDetail, "article_category_list" | "article_category">): string[] {
  if (article.article_category_list && article.article_category_list.length > 0) {
    return article.article_category_list.map((c) => c.name).filter(Boolean)
  }
  return splitCategories(article.article_category)
}

export function extractArticleTags(article: Pick<ApiArticleDetail, "article_tag_list" | "article_tag">): string[] {
  if (article.article_tag_list && article.article_tag_list.length > 0) {
    return article.article_tag_list.map((t) => t.name).filter(Boolean)
  }
  return splitCategories(article.article_tag)
}

export function countArticleCategories(articles: readonly ApiArticle[]): [string, number][] {
  const counts = new Map<string, number>()
  for (const item of articles) {
    for (const cat of splitCategories(item.article_category)) {
      counts.set(cat, (counts.get(cat) ?? 0) + 1)
    }
  }
  return Array.from(counts.entries()).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
}

export function filterAndSortArticles(
  articles: readonly ApiArticle[],
  { category, query, sort }: { category: string; query: string; sort: ArticleSortMode },
): ApiArticle[] {
  const needle = query.trim().toLowerCase()
  const matching = articles.filter((item) => {
    if (category !== "Semua") {
      const cats = splitCategories(item.article_category)
      if (!cats.includes(category)) return false
    }
    if (!needle) return true
    const haystack = `${item.article_title ?? ""} ${item.article_excerpt ?? ""} ${item.article_author ?? ""} ${item.article_category ?? ""}`.toLowerCase()
    return haystack.includes(needle)
  })

  const sorted = [...matching]
  sorted.sort((a, b) => {
    if (sort === "popular") return (b.article_total_view ?? 0) - (a.article_total_view ?? 0)
    const ta = new Date(a.article_published_at ?? "").getTime() || 0
    const tb = new Date(b.article_published_at ?? "").getTime() || 0
    return sort === "oldest" ? ta - tb : tb - ta
  })
  return sorted
}

export function selectRelatedArticles(
  related: readonly ApiArticle[],
  categories: readonly string[],
  limit = 3,
): ApiArticle[] {
  if (related.length === 0) return []
  const primaryCats = new Set(categories)
  const sameCategory = related.filter((r) => splitCategories(r.article_category).some((c) => primaryCats.has(c)))
  const fallback = related.filter((r) => !sameCategory.some((s) => s.article_uuid === r.article_uuid))
  return [...sameCategory, ...fallback].slice(0, limit)
}

