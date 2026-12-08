import { useHomeArticles } from "@/application/hooks/useArticles"
import { isPlainLeftClick } from "@/application/hooks/useRouter"
import type { ApiArticle } from "@/domain/entities/article"
import { ArticleCard } from "@/presentation/components/ui/ArticleCard"
import { RevealWords } from "@/presentation/components/ui/RevealWords"

export interface FeaturedArticlesSectionProps {
  asset: (rel: string) => string
  articles?: readonly ApiArticle[]
  onNavigate?: (to: string) => void
}

export function FeaturedArticlesSection({ asset, articles, onNavigate }: FeaturedArticlesSectionProps) {
  const liveArticles = useHomeArticles(articles)
  return (
    <section id="artikel" className="gj-sec gj-artikel" aria-label="Artikel dan Wawasan Gongaji">
      <div className="gj-wrap">
        <div className="gj-art-head" data-rv>
          <div>
            <p className="gj-eyebrow">
              <RevealWords parts={["ARTIKEL &", ["WAWASAN", "gj-purplew"]]} />
            </p>
            <h2 className="gj-h2">
              <RevealWords parts={["Artikel Pilihan &", "\n", "Panduan Al-Qur’an"]} at={2} />
            </h2>
          </div>
          <p className="gj-small gj-art-sub">
            Bacaan ringan seputar Ramadan, fikih keluarga, dan tadabbur Al-Qur’an langsung dari redaksi Gongaji.
          </p>
        </div>

        <div className="gj-art-grid" data-rv>
          {liveArticles.map((item) => (
            <ArticleCard
              key={item.article_uuid}
              item={item}
              onNavigate={onNavigate}
              openInNewTab={!onNavigate}
              fallbackImage={asset("articles/fallback-cover.webp")}
            />
          ))}
        </div>

        <div className="gj-art-actions">
          <a
            className="gj-art-cta"
            href="/artikel"
            target={onNavigate ? undefined : "_blank"}
            rel={onNavigate ? undefined : "noopener noreferrer"}
            onClick={(e) => {
              if (onNavigate && isPlainLeftClick(e)) {
                e.preventDefault()
                onNavigate("/artikel")
              }
            }}
          >
            Lihat Semua Artikel →
          </a>
        </div>
      </div>
    </section>
  )
}

