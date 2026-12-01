export type ApiTaxonomyItem = {
  readonly uuid: string
  readonly name: string
}

export type ApiArticle = {
  readonly article_uuid: string
  readonly article_title: string
  readonly article_excerpt: string | null
  readonly article_image_url: string | null
  readonly article_author: string | null
  readonly article_category: string | null
  readonly article_published_at: string | null
  readonly article_total_view: number | null
  readonly article_total_comment: number | null
}

export type ApiArticleDetail = {
  readonly article_uuid: string
  readonly article_title: string
  readonly article_description: string | null
  readonly article_image_url: string | null
  readonly article_author: string | null
  readonly article_category: string | null
  readonly article_tag?: string | null
  readonly article_published_at: string | null
  readonly article_total_view: number | null
  readonly article_total_like?: number | null
  readonly article_category_list?: readonly ApiTaxonomyItem[] | null
  readonly article_tag_list?: readonly ApiTaxonomyItem[] | null
}

export type ArticleSortMode = "newest" | "popular" | "oldest"

export type ArticlePageResult = {
  readonly items: readonly ApiArticle[]
  readonly total: number
  readonly perPage: number
}

