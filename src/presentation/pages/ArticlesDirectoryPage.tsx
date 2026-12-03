"use client"

import { useArticleDirectory } from "@/application/hooks/useArticles"
import { isPlainLeftClick } from "@/application/hooks/useRouter"
import type { ArticleSortMode } from "@/domain/entities/article"
import { ARTICLES_PAGE_SIZE } from "@/infrastructure/config/gongajiConfig"
import { Footer } from "@/presentation/components/layout/Footer"
import { Navbar } from "@/presentation/components/layout/Navbar"
import { ArticleCard } from "@/presentation/components/ui/ArticleCard"
import { StackedEmptyState } from "@/presentation/components/ui/EmptyState"
import { ICON, Svg } from "@/presentation/components/ui/Icon"

export interface ArticlesDirectoryPageProps {
  dark: boolean
  onToggleDark: () => void
  initialCategory?: string
  onNavigate: (to: string) => void
}

export function ArticlesDirectoryPage({
  dark,
  onToggleDark,
  initialCategory = "Semua",
  onNavigate,
}: ArticlesDirectoryPageProps) {
  const {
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
  } = useArticleDirectory(initialCategory)

  return (
    <div className={"gj-root gj-subpage" + (dark ? " gj-dark" : "")}>
      <Navbar variant="subpage" dark={dark} onToggleDark={onToggleDark} onNavigate={onNavigate} />

      <main className="gj-submain">
        <section className="gj-sub-hero">
          <div className="gj-wrap">
            <a
              href="/#artikel"
              className="gj-back-link"
              onClick={(e) => {
                if (isPlainLeftClick(e)) {
                  e.preventDefault()
                  onNavigate("/#artikel")
                }
              }}
            >
              <Svg d={ICON.arrowLeft} size={14} />
              Kembali ke Beranda
            </a>

            <div className="gj-sub-head">
              <div className="gj-sub-head-copy">
                <p className="gj-eyebrow">
                  ARTIKEL &amp; <span className="gj-purplew">WAWASAN</span>
                </p>
                <h1 className="gj-h2">
                  Artikel Pilihan &amp;
                  <br />
                  Panduan Al-Qur’an
                </h1>
                <p className="gj-small gj-sub-desc">
                  Bacaan terkurasi seputar Al-Qur’an, fikih, akidah, Ramadan, dan keluarga Muslim langsung dari redaksi Gongaji.
                </p>
              </div>
              <div className="gj-sub-head-side">
                <div className="gj-sub-tags" aria-hidden="true">
                  <span className="gj-tag-inline gj-blue">@gongaji.artikel</span>
                  <span className="gj-tag-inline gj-mint">#WawasanQurani</span>
                </div>
              </div>
            </div>

            <div className="gj-filter-card" role="region" aria-label="Filter dan pencarian artikel">
              <div className="gj-search-row">
                <label className="gj-search-box">
                  <Svg d={ICON.search} size={15} />
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => updateQuery(e.target.value)}
                    placeholder="Cari artikel atau penulis..."
                    aria-label="Cari artikel"
                  />
                  {query ? (
                    <button
                      type="button"
                      className="gj-clear-x"
                      onClick={() => updateQuery("")}
                      aria-label="Hapus kata kunci"
                    >
                      ×
                    </button>
                  ) : null}
                </label>

                <label className={"gj-sort-wrap" + (sort !== "newest" ? " is-filtered" : "")} title="Urutkan & filter artikel">
                  <Svg d={ICON.sliders} size={15} />
                  <span className="gj-sort-label">Urutkan</span>
                  <select
                    value={sort}
                    onChange={(e) => updateSort(e.target.value as ArticleSortMode)}
                    aria-label="Urutkan artikel"
                  >
                    <option value="newest">Terbaru</option>
                    <option value="popular">Terpopuler (Dilihat)</option>
                    <option value="oldest">Terlama</option>
                  </select>
                </label>
              </div>

              <div
                className="gj-cats"
                role="tablist"
                aria-label="Filter kategori artikel"
                onWheel={(e) => {
                  if (Math.abs(e.deltaY) > Math.abs(e.deltaX) && e.currentTarget.scrollWidth > e.currentTarget.clientWidth) {
                    e.preventDefault()
                    e.currentTarget.scrollLeft += e.deltaY
                  }
                }}
              >
                <button
                  type="button"
                  className={"gj-cat-pill" + (category === "Semua" ? " is-on" : "")}
                  aria-pressed={category === "Semua"}
                  onClick={() => updateCategory("Semua")}
                >
                  Semua <small>{articles.length}</small>
                </button>
                {categoryCounts.map(([name, count]) => (
                  <button
                    key={name}
                    type="button"
                    className={"gj-cat-pill" + (category === name ? " is-on" : "")}
                    aria-pressed={category === name}
                    onClick={() => updateCategory(name)}
                  >
                    {name} <small>{count}</small>
                  </button>
                ))}
              </div>
            </div>

            {error ? (
              <div className="gj-notice">
                <span>{error}</span>
                <button type="button" className="gj-btn" onClick={reload}>
                  Muat Ulang
                </button>
              </div>
            ) : null}

            {loading && articles.length <= 3 ? (
              <div className="gj-art-grid gj-in">
                {Array.from({ length: 6 }).map((_, idx) => (
                  <div key={idx} className="gj-sk-card" aria-hidden="true">
                    <div className="gj-sk-media" />
                    <div className="gj-sk-body">
                      <div className="gj-sk-line w40" />
                      <div className="gj-sk-line w90" />
                      <div className="gj-sk-line w75" />
                    </div>
                  </div>
                ))}
              </div>
            ) : visibleItems.length === 0 ? (
              <StackedEmptyState
                icon="layers"
                badge="Tidak Ditemukan"
                title="Artikel Tidak Ditemukan"
                description="Coba kata kunci lain atau pilih kategori berbeda untuk menemukan bacaan yang sesuai."
                stackTag="Artikel"
                action={
                  hasActiveFilter ? (
                    <button type="button" className="gj-btn" onClick={resetFilters}>
                      Tampilkan Semua Artikel
                    </button>
                  ) : undefined
                }
              />
            ) : (
              <>
                <div className="gj-result-bar">
                  <span>
                    Menampilkan {(safePage - 1) * ARTICLES_PAGE_SIZE + 1}–{Math.min(safePage * ARTICLES_PAGE_SIZE, filtered.length)} dari {filtered.length} artikel
                    {category !== "Semua" ? ` · Kategori “${category}”` : ""}
                  </span>
                  {hasActiveFilter ? (
                    <button type="button" className="gj-ghost" onClick={resetFilters}>
                      Atur Ulang
                    </button>
                  ) : null}
                </div>

                <div className="gj-art-grid gj-in">
                  {visibleItems.map((item) => (
                    <ArticleCard key={item.article_uuid} item={item} onNavigate={onNavigate} />
                  ))}
                </div>

                {totalPages > 1 ? (
                  <nav className="gj-pagination" aria-label="Navigasi halaman artikel">
                    <button type="button" disabled={safePage <= 1} onClick={() => goToPage(safePage - 1)}>
                      ← Sebelumnya
                    </button>
                    <div className="gj-page-nums">
                      {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((num) => (
                        <button
                          key={num}
                          type="button"
                          className={num === safePage ? "is-on" : ""}
                          aria-current={num === safePage ? "page" : undefined}
                          onClick={() => goToPage(num)}
                        >
                          {num}
                        </button>
                      ))}
                    </div>
                    <button type="button" disabled={safePage >= totalPages} onClick={() => goToPage(safePage + 1)}>
                      Berikutnya →
                    </button>
                  </nav>
                ) : null}
              </>
            )}
          </div>
        </section>
      </main>

      <Footer variant="subpage" onNavigate={onNavigate} />
    </div>
  )
}

