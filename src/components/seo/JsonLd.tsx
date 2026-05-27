import { BASE_PATH } from '@/lib/config'

interface JsonLdProps {
  type: 'website' | 'article'
  title?: string
  description?: string
  url?: string
  datePublished?: string
  keywords?: string[]
}

export default function JsonLd({ type, title, description, url, datePublished, keywords }: JsonLdProps) {
  const siteUrl = `https://jinhu98216.github.io${BASE_PATH}`

  const data = type === 'website'
    ? {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'MyBlog',
        description: description || 'Technology notes and life essays',
        url: siteUrl,
      }
    : {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: title,
        datePublished,
        description,
        keywords: keywords?.join(','),
        author: {
          '@type': 'Person',
          name: 'Jinhu',
        },
        url: `${siteUrl}/posts/${url}`,
      }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  )
}
