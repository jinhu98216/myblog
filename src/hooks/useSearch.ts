import { useState, useEffect, useRef, useCallback } from 'react'
import { quickSearch, DeepSearch } from '@/lib/search'
import { fetchJSON } from '@/lib/fetch'
import { getSearchIndexUrl } from '@/lib/paths'
import type { PostSummary, SearchDocument } from '@/types/post'

export function useSearch(posts: PostSummary[]) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<PostSummary[]>([])
  const [isSearching, setIsSearching] = useState(false)
  const [isDeep, setIsDeep] = useState(false)
  const deepSearchRef = useRef(new DeepSearch())
  const debounceRef = useRef<ReturnType<typeof setTimeout>>()

  useEffect(() => {
    if (!query.trim()) {
      setResults([])
      setIsSearching(false)
      return
    }

    setIsSearching(true)

    // Debounce quick search
    clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(() => {
      const quickResults = quickSearch(query, posts)
      setResults(quickResults)
      setIsSearching(false)
    }, 300)

    return () => clearTimeout(debounceRef.current)
  }, [query, posts])

  const searchDeep = useCallback(async () => {
    const ds = deepSearchRef.current
    setIsSearching(true)
    setIsDeep(true)

    try {
      if (!ds.isLoaded) {
        const { documents } = await fetchJSON<{ documents: SearchDocument[] }>(getSearchIndexUrl())
        await ds.loadIndex(documents)
      }

      const deepResults = ds.search(query)
      const matchedSlugs = deepResults.map(r => r.slug)
      const matchedPosts = posts.filter(p => matchedSlugs.includes(p.slug))
        .sort((a, b) => matchedSlugs.indexOf(a.slug) - matchedSlugs.indexOf(b.slug))
      setResults(matchedPosts)
    } catch {
      setResults([])
    }

    setIsSearching(false)
  }, [query, posts])

  const resetSearch = useCallback(() => {
    setQuery('')
    setResults([])
    setIsDeep(false)
  }, [])

  return { query, setQuery, results, isSearching, isDeep, searchDeep, resetSearch }
}
