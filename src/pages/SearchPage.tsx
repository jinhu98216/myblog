import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { fetchJSON } from '@/lib/fetch'
import { getIndexUrl, getSearchIndexUrl } from '@/lib/paths'
import { PostList } from '@/components/blog'
import Container from '@/components/ui/Container'
import Input from '@/components/ui/Input'
import type { PostSummary, HomeIndex, SearchDocument } from '@/types/post'
import { DeepSearch } from '@/lib/search'

export default function SearchPage() {
  const [searchParams] = useSearchParams()
  const initialQuery = searchParams.get('q') || ''
  const [query, setQuery] = useState(initialQuery)
  const [results, setResults] = useState<PostSummary[]>([])
  const [loading, setLoading] = useState(false)
  const [allPosts, setAllPosts] = useState<PostSummary[]>([])

  // Load all posts for reference
  useEffect(() => {
    fetchJSON<HomeIndex>(getIndexUrl()).then(data => {
      setAllPosts(data.posts)
    })
  }, [])

  // Deep search on query change
  useEffect(() => {
    if (!query.trim() || allPosts.length === 0) {
      setResults([])
      return
    }

    setLoading(true)
    const ds = new DeepSearch()

    fetchJSON<{ documents: SearchDocument[] }>(getSearchIndexUrl())
      .then(({ documents }) => ds.loadIndex(documents))
      .then(() => {
        const searchResults = ds.search(query)
        const matchedSlugs = searchResults.map(r => r.slug)
        const matchedPosts = allPosts.filter(p => matchedSlugs.includes(p.slug))
          .sort((a, b) => matchedSlugs.indexOf(a.slug) - matchedSlugs.indexOf(b.slug))
        setResults(matchedPosts)
      })
      .catch(() => setResults([]))
      .finally(() => setLoading(false))
  }, [query, allPosts])

  return (
    <Container size="full" className="py-8">
      <h1 className="text-2xl font-bold mb-6">Search</h1>

      <div className="max-w-xl mb-8">
        <Input
          icon
          type="text"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Search articles..."
          defaultValue={initialQuery}
        />
      </div>

      {query.trim() ? (
        <>
          <p className="text-sm text-muted-fg mb-4">
            {loading ? 'Searching...' : `${results.length} result(s) for "${query}"`}
          </p>
          <PostList posts={results} loading={loading} />
        </>
      ) : (
        <p className="text-muted-fg">Enter a keyword to search across all articles.</p>
      )}
    </Container>
  )
}
