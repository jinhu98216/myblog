import { useState, useEffect } from "react"
import { fetchJSON } from "@/lib/fetch"
import { getTagUrl } from "@/lib/paths"
import type { TagIndex } from "@/types/post"

export function useTag(tag: string) {
  const [data, setData] = useState<TagIndex | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    let cancelled = false

    setLoading(true)
    setError(null)

    fetchJSON<TagIndex>(getTagUrl(tag))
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
  }, [tag])

  return { data, loading, error }
}
