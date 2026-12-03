import { isPlainLeftClick } from "@/application/hooks/useRouter"
import type { ApiArticle } from "@/domain/entities/article"
import { cleanArticleExcerpt, formatArticleDate, splitCategories } from "@/domain/services/articleFormatter"
import { FALLBACK_ARTICLE_IMAGE } from "@/infrastructure/config/gongajiConfig"

export interface ArticleCardProps {
  item: ApiArticle
  onNavigate?: (to: string) => void
  fallbackImage?: string
  openInNewTab?: boolean
}

export function ArticleCard({
  item,
  onNavigate,
  fallbackImage = FALLBACK_ARTICLE_IMAGE,
  openInNewTab = false,
}: ArticleCardProps) {
  const categories = splitCategories(item.article_category)
  const href = `/artikel/${item.article_uuid}`

  return (
    <a
      href={href}
      target={openInNewTab ? "_blank" : undefined}
      rel={openInNewTab ? "noopener noreferrer" : undefined}
      className="gj-art-card"
      aria-label={`Baca artikel ${item.article_title}`}
      onClick={(e) => {
        if (onNavigate && !openInNewTab && isPlainLeftClick(e)) {
          e.preventDefault()
          onNavigate(href)
        }
      }}
    >
      <div className="gj-art-media">
        <img
          src={item.article_image_url || fallbackImage}
          alt={item.article_title}
          width={400}
          height={250}
          loading="lazy"
          decoding="async"
          onError={(e) => {
            if (!e.currentTarget.dataset.fb) {
              e.currentTarget.dataset.fb = "1"
              e.currentTarget.src = fallbackImage
            }
          }}
        />
        {categories[0] ? <span className="gj-art-cat">{categories[0]}</span> : null}
      </div>
      <div className="gj-art-body">
        <div className="gj-art-meta">
          <span>{formatArticleDate(item.article_published_at)}</span>
          <span>{(item.article_total_view ?? 0).toLocaleString("id-ID")} dilihat</span>
        </div>
        <h3>{item.article_title}</h3>
        <p>{cleanArticleExcerpt(item.article_excerpt)}</p>
        <div className="gj-art-foot">
          <span className="gj-art-author">{item.article_author || "Redaksi Gongaji"}</span>
          <small>Baca artikel →</small>
        </div>
      </div>
    </a>
  )
}

