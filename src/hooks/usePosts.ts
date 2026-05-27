import { useState, useEffect } from "react"
import { fetchJSON } from "@/lib/fetch"
import { getIndexUrl, getArchiveUrl } from "@/lib/paths"
import type { HomeIndex, ArchivePage } from "@/types/post"

export function usePosts(page: number = 1) {
  const [data, setData] = useState<HomeIndex | ArchivePage | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    let cancelled = false

    setLoading(true)
    setError(null)

    const url = page <= 1 ? getIndexUrl() : getArchiveUrl(page)

    fetchJSON<HomeIndex | ArchivePage>(url)
      .then(result => {
        if (!cancelled) {
          setData(result)
          setLoading(false)
        }
      })
      .catch(err => {
        if (!cancelled) {
          setError(err)
          setLoading(false)
        }
      })

    return () => { cancelled = true }
  }, [page])

  return { data, loading, error }
}
