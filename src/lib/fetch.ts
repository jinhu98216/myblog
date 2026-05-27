const cache = new Map<string, Promise<unknown>>()

export class ContentNotFoundError extends Error {
  constructor(url: string) {
    super(`Content not found: ${url}`)
    this.name = "ContentNotFoundError"
  }
}

export class NetworkError extends Error {
  constructor(url: string, cause?: string) {
    super(`Network error fetching ${url}: ${cause || "unknown"}`)
    this.name = "NetworkError"
  }
}

export async function fetchJSON<T>(url: string): Promise<T> {
  // Return cached promise if in-flight
  if (cache.has(url)) {
    return cache.get(url) as Promise<T>
  }

  const promise = (async () => {
    try {
      const controller = new AbortController()
      const timeout = setTimeout(() => controller.abort(), 10000)

      const res = await fetch(url, { signal: controller.signal })
      clearTimeout(timeout)

      if (res.status === 404) {
        throw new ContentNotFoundError(url)
      }
      if (!res.ok) {
        throw new NetworkError(url, `HTTP ${res.status}`)
      }

      return (await res.json()) as T
    } catch (err) {
      if (err instanceof ContentNotFoundError || err instanceof NetworkError) {
        throw err
      }
      if (err instanceof DOMException && err.name === "AbortError") {
        throw new NetworkError(url, "Request timeout")
      }
      throw new NetworkError(url, (err as Error).message)
    }
  })()

  cache.set(url, promise)

  try {
    return await promise
  } catch (err) {
    cache.delete(url)
    throw err
  }
}
