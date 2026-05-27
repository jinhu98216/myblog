import { useState, useEffect } from "react"
import { fetchJSON, ContentNotFoundError } from "@/lib/fetch"
import { getPostUrl } from "@/lib/paths"
import type { PostDetail } from "@/types/post"

export function usePost(slug: string) {
  const [post, setPost] = useState<PostDetail | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    let cancelled = false

    setLoading(true)
    setError(null)

    fetchJSON<PostDetail>(getPostUrl(slug))
      .then(data => {
        if (!cancelled) {
          setPost(data)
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

  return { post, loading, error: error instanceof ContentNotFoundError ? null : error, notFound: error instanceof ContentNotFoundError }
}
