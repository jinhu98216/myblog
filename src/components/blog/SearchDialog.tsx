import { useState, useEffect, useRef, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, X, Loader2 } from 'lucide-react'
import { useSearch } from '@/hooks/useSearch'
import CategoryBadge from './CategoryBadge'
import type { PostSummary } from '@/types/post'

interface SearchDialogProps {
  posts: PostSummary[]
  open: boolean
  onClose: () => void
}

export default function SearchDialog({ posts, open, onClose }: SearchDialogProps) {
  const navigate = useNavigate()
  const { query, setQuery, results, isSearching, isDeep, searchDeep, resetSearch } = useSearch(posts)
  const inputRef = useRef<HTMLInputElement>(null)
  const [selectedIndex, setSelectedIndex] = useState(-1)

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 100)
      resetSearch()
      setSelectedIndex(-1)
    }
  }, [open, resetSearch])

  useEffect(() => {
    setSelectedIndex(-1)
  }, [results])

  const handleSelect = useCallback((slug: string) => {
    navigate(`/posts/${slug}`)
    onClose()
  }, [navigate, onClose])

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setSelectedIndex(i => Math.min(i + 1, results.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setSelectedIndex(i => Math.max(i - 1, -1))
    } else if (e.key === 'Enter' && selectedIndex >= 0 && results[selectedIndex]) {
      handleSelect(results[selectedIndex].slug)
    } else if (e.key === 'Escape') {
      onClose()
    }
  }, [results, selectedIndex, handleSelect, onClose])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh]" onClick={onClose}>
      <div className="fixed inset-0 bg-overlay/50" />
      <div
        className="relative w-full max-w-lg mx-4 bg-card border border-border rounded-xl shadow-2xl overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        {/* Search input */}
        <div className="flex items-center border-b border-border px-4">
          {isSearching ? (
            <Loader2 size={18} className="text-muted-fg animate-spin shrink-0" />
          ) : (
            <Search size={18} className="text-muted-fg shrink-0" />
          )}
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Search posts..."
            className="flex-1 px-3 py-4 bg-transparent text-foreground text-sm outline-none placeholder:text-muted-fg"
          />
          {query && (
            <button onClick={resetSearch} className="text-muted-fg hover:text-foreground transition-colors">
              <X size={16} />
            </button>
          )}
        </div>

        {/* Results */}
        {query && (
          <div className="max-h-80 overflow-y-auto p-2">
            {results.length > 0 ? (
              results.map((post, i) => (
                <button
                  key={post.slug}
                  onClick={() => handleSelect(post.slug)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-colors ${
                    i === selectedIndex ? 'bg-muted' : 'hover:bg-muted'
                  }`}
                >
                  <CategoryBadge category={post.category} />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-foreground truncate">{post.title}</p>
                    <p className="text-xs text-muted-fg">{post.date}</p>
                  </div>
                </button>
              ))
            ) : !isSearching ? (
              <div className="py-6 text-center">
                <p className="text-sm text-muted-fg mb-3">No results found</p>
                {!isDeep && (
                  <button
                    onClick={searchDeep}
                    className="text-sm text-accent hover:text-accent-hover transition-colors"
                  >
                    Try deep search
                  </button>
                )}
              </div>
            ) : null}
          </div>
        )}

        {/* Footer hint */}
        <div className="border-t border-border px-4 py-2 flex items-center gap-4 text-xs text-muted-fg">
          <span><kbd className="px-1.5 py-0.5 bg-muted rounded text-xs">Esc</kbd> to close</span>
          <span><kbd className="px-1.5 py-0.5 bg-muted rounded text-xs">&uarr;&darr;</kbd> to navigate</span>
          <span><kbd className="px-1.5 py-0.5 bg-muted rounded text-xs">Enter</kbd> to select</span>
        </div>
      </div>
    </div>
  )
}
