import { useEffect } from 'react'
import { BASE_PATH } from '@/lib/config'

interface SEOProps {
  title?: string
  description?: string
  keywords?: string[]
  canonicalUrl?: string
  ogType?: string
  ogImage?: string
  article?: boolean
}

export default function SEO({
  title,
  description = "Technology notes and life essays — a personal space for writing and thinking.",
  keywords,
  canonicalUrl,
  ogType,
  ogImage,
  article = false,
}: SEOProps) {
  const fullTitle = title ? `${title} — MyBlog` : 'MyBlog'

  useEffect(() => {
    document.title = fullTitle

    const setMeta = (name: string, content: string) => {
      let el = document.querySelector(`meta[name="${name}"]`) as HTMLMetaElement | null
      if (!el) {
        el = document.createElement('meta')
        el.setAttribute('name', name)
        document.head.appendChild(el)
      }
      el.setAttribute('content', content)
    }

    const setProperty = (property: string, content: string) => {
      let el = document.querySelector(`meta[property="${property}"]`) as HTMLMetaElement | null
      if (!el) {
        el = document.createElement('meta')
        el.setAttribute('property', property)
        document.head.appendChild(el)
      }
      el.setAttribute('content', content)
    }

    setMeta('description', description)
    if (keywords) setMeta('keywords', keywords.join(','))
    if (canonicalUrl) {
      let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null
      if (!link) {
        link = document.createElement('link')
        link.setAttribute('rel', 'canonical')
        document.head.appendChild(link)
      }
      link.setAttribute('href', canonicalUrl)
    }

    setProperty('og:title', title || 'MyBlog')
    setProperty('og:description', description)
    setProperty('og:type', ogType || (article ? 'article' : 'website'))
    setProperty('og:url', canonicalUrl || `https://jinhu98216.github.io${BASE_PATH}/`)
    if (ogImage) setProperty('og:image', ogImage)
  }, [fullTitle, description, keywords, canonicalUrl, ogType, ogImage, article])

  return null
}
