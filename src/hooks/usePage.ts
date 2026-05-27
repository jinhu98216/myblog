import { useState, useEffect } from "react"
import { fetchJSON } from "@/lib/fetch"
import { getPageUrl } from "@/lib/paths"

interface PageData {
  title: string
  content: string
}

export function usePage(slug: string) {
  const [data, setData] = useState<PageData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    let cancelled = false

    setLoading(true)
    setError(null)

    fetchJSON<PageData>(getPageUrl(slug))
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
  }, [slug])

  return { data, loading, error }
}
