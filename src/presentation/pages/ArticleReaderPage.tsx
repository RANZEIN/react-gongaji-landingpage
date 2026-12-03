"use client"

import { useArticleDetail } from "@/application/hooks/useArticles"
import { isPlainLeftClick } from "@/application/hooks/useRouter"
import { formatArticleDate } from "@/domain/services/articleFormatter"
import { FALLBACK_ARTICLE_IMAGE } from "@/infrastructure/config/gongajiConfig"
import { Footer } from "@/presentation/components/layout/Footer"
import { Navbar } from "@/presentation/components/layout/Navbar"
import { ArticleCard } from "@/presentation/components/ui/ArticleCard"
import { StackedEmptyState } from "@/presentation/components/ui/EmptyState"
import { ICON, Svg } from "@/presentation/components/ui/Icon"

export interface ArticleReaderPageProps {
  uuid: string
  dark: boolean
  onToggleDark: () => void
  onNavigate: (to: string) => void
}

export function ArticleReaderPage({ uuid, dark, onToggleDark, onNavigate }: ArticleReaderPageProps) {
  const {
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
  } = useArticleDetail(uuid)

  return (
    <div className={"gj-root gj-subpage" + (dark ? " gj-dark" : "")}>
      <Navbar variant="subpage" dark={dark} onToggleDark={onToggleDark} onNavigate={onNavigate} />

      <main className="gj-submain">
        <div className="gj-wrap">
          <div className="gj-reader-topbar">
            <a
              href="/artikel"
              className="gj-back-link"
              onClick={(e) => {
                if (isPlainLeftClick(e)) {
                  e.preventDefault()
                  onNavigate("/artikel")
                }
              }}
            >
              <Svg d={ICON.arrowLeft} size={14} />
              Kembali ke Semua Artikel
            </a>
            <div className="gj-breadcrumb">
              <a
                href="/#artikel"
                onClick={(e) => {
                  if (isPlainLeftClick(e)) {
                    e.preventDefault()
                    onNavigate("/#artikel")
                  }
                }}
              >
                Beranda
              </a>
              <span aria-hidden="true">/</span>
              <a
                href="/artikel"
                onClick={(e) => {
                  if (isPlainLeftClick(e)) {
                    e.preventDefault()
                    onNavigate("/artikel")
                  }
                }}
              >
                Artikel
              </a>
            </div>
          </div>

          {loading ? (
            <div className="gj-reader-shell">
              <div className="gj-sk-line w40" />
              <div className="gj-sk-line w90" style={{ height: 34 }} />
              <div className="gj-sk-line w75" style={{ height: 34 }} />
              <div className="gj-sk-cover" />
              <div className="gj-sk-line w90" />
              <div className="gj-sk-line w90" />
              <div className="gj-sk-line w75" />
            </div>
          ) : error || !article ? (
            <StackedEmptyState
              icon="layers"
              badge="Tidak Tersedia"
              title="Artikel Belum Dapat Dimuat"
              description={error || "Halaman artikel ini mungkin sudah dipindahkan atau tautannya tidak lagi aktif."}
              stackTag="Artikel"
              action={
                <div className="gj-empty-actions">
                  <button type="button" className="gj-btn" onClick={reload}>
                    Coba Lagi
                  </button>
                  <a
                    href="/artikel"
                    className="gj-ghost"
                    onClick={(e) => {
                      if (isPlainLeftClick(e)) {
                        e.preventDefault()
                        onNavigate("/artikel")
                      }
                    }}
                  >
                    Lihat Semua Artikel
                  </a>
                </div>
              }
            />
          ) : (
            <article className="gj-reader-shell">
              <header className="gj-reader-head">
                {categories.length > 0 ? (
                  <div className="gj-reader-cats">
                    {categories.map((cat) => {
                      const target = `/artikel?category=${encodeURIComponent(cat)}`
                      return (
                        <a
                          key={cat}
                          href={target}
                          className="gj-reader-cat"
                          onClick={(e) => {
                            if (isPlainLeftClick(e)) {
                              e.preventDefault()
                              onNavigate(target)
                            }
                          }}
                        >
                          {cat}
                        </a>
                      )
                    })}
                  </div>
                ) : null}
                <h1>{article.article_title}</h1>
                <div className="gj-reader-meta-bar">
                  <div className="gj-author-box">
                    <span className="gj-author-avatar" aria-hidden="true">
                      {(article.article_author || "Gongaji").trim().charAt(0).toUpperCase() || "G"}
                    </span>
                    <div>
                      <strong>{article.article_author || "Redaksi Gongaji"}</strong>
                      <small>
                        {formatArticleDate(article.article_published_at)} · {readMinutes} menit baca ·{" "}
                        {(article.article_total_view ?? 0).toLocaleString("id-ID")} dilihat
                        {typeof article.article_total_like === "number" ? ` · ${article.article_total_like} suka` : ""}
                      </small>
                    </div>
                  </div>
                  <button type="button" className="gj-share-btn" onClick={handleCopyLink}>
                    <Svg d={ICON.link} size={13} />
                    {copied ? "Tautan Disalin" : "Salin Tautan"}
                  </button>
                </div>
              </header>

              <figure className="gj-reader-cover">
                <img
                  src={article.article_image_url || FALLBACK_ARTICLE_IMAGE}
                  alt={article.article_title}
                  onError={(e) => {
                    if (!e.currentTarget.dataset.fb) {
                      e.currentTarget.dataset.fb = "1"
                      e.currentTarget.src = FALLBACK_ARTICLE_IMAGE
                    }
                  }}
                />
              </figure>

              <div className="gj-reader-content" dangerouslySetInnerHTML={{ __html: cleanHtml }} />

              {tags.length > 0 ? (
                <div className="gj-reader-tags">
                  <span>Topik:</span>
                  {tags.map((tag) => {
                    const target = `/artikel?category=${encodeURIComponent(tag)}`
                    return (
                      <a
                        key={tag}
                        href={target}
                        className="gj-tag-chip"
                        onClick={(e) => {
                          if (isPlainLeftClick(e)) {
                            e.preventDefault()
                            onNavigate(target)
                          }
                        }}
                      >
                        #{tag}
                      </a>
                    )
                  })}
                </div>
              ) : null}
            </article>
          )}

          {relatedThree.length > 0 ? (
            <section className="gj-related" aria-label="Artikel Terkait">
              <div className="gj-related-head">
                <div>
                  <p className="gj-eyebrow">
                    BACAAN <span className="gj-purplew">SERUPA</span>
                  </p>
                  <h2 className="gj-h3">Artikel Terkait Lainnya</h2>
                </div>
                <a
                  href="/artikel"
                  className="gj-art-cta-link"
                  onClick={(e) => {
                    if (isPlainLeftClick(e)) {
                      e.preventDefault()
                      onNavigate("/artikel")
                    }
                  }}
                >
                  Lihat Semua Artikel →
                </a>
              </div>
              <div className="gj-art-grid gj-in">
                {relatedThree.map((item) => (
                  <ArticleCard key={item.article_uuid} item={item} onNavigate={onNavigate} />
                ))}
              </div>
            </section>
          ) : null}
        </div>
      </main>

      <Footer variant="subpage" onNavigate={onNavigate} />
    </div>
  )
}

