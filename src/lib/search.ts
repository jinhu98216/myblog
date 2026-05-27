import MiniSearch from 'minisearch'
import type { PostSummary, SearchDocument } from '@/types/post'

/**
 * Quick search - searches only title and tags
 * Uses data already loaded (no extra network request)
 */
export function quickSearch(query: string, posts: PostSummary[]): PostSummary[] {
  if (!query.trim()) return []
  const q = query.toLowerCase().trim()
  return posts.filter(post =>
    post.title.toLowerCase().includes(q) ||
    post.tags.some(tag => tag.toLowerCase().includes(q))
  )
}

/**
 * Deep search - searches full content using MiniSearch
 * Requires loading the search index first
 */
export class DeepSearch {
  private miniSearch: MiniSearch | null = null
  private loading: Promise<void> | null = null

  get isLoaded(): boolean {
    return this.miniSearch !== null
  }

  async loadIndex(documents: SearchDocument[]): Promise<void> {
    if (this.miniSearch) return
    if (this.loading) {
      await this.loading
      return
    }

    this.loading = (async () => {
      this.miniSearch = new MiniSearch({
        fields: ['title', 'tags', 'content'],
        storeFields: ['slug', 'title', 'tags', 'category'],
        searchOptions: {
          boost: { title: 3, tags: 2, content: 1 },
          prefix: true,
          fuzzy: 0.2,
        },
      })

      const docs = documents.map(d => ({
        id: d.slug,
        ...d,
        tags: d.tags.join(' '),
      }))

      await this.miniSearch.addAllAsync(docs)
    })()

    await this.loading
  }

  search(query: string): { slug: string; title: string; tags: string[]; category: string; score: number }[] {
    if (!this.miniSearch || !query.trim()) return []
    return this.miniSearch.search(query) as unknown as { slug: string; title: string; tags: string[]; category: string; score: number }[]
  }
}
