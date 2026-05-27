export function generateSitemap(posts: { slug: string; date: string }[], tags: string[]): string {
  const siteUrl = 'https://jinhu98216.github.io/myblog'
  const now = new Date().toISOString().split('T')[0]

  const staticPages = [
    { url: `${siteUrl}/`, priority: '1.0', changefreq: 'daily', lastmod: now },
    { url: `${siteUrl}/about`, priority: '0.5', changefreq: 'monthly', lastmod: now },
    { url: `${siteUrl}/search`, priority: '0.4', changefreq: 'monthly', lastmod: now },
  ]

  const postPages = posts.map(post => ({
    url: `${siteUrl}/posts/${post.slug}`,
    priority: '0.8',
    changefreq: 'monthly',
    lastmod: post.date,
  }))

  const tagPages = tags.map(tag => ({
    url: `${siteUrl}/tags/${tag}`,
    priority: '0.6',
    changefreq: 'weekly',
    lastmod: now,
  }))

  const allPages = [...staticPages, ...postPages, ...tagPages]

  const urls = allPages.map(page => `
  <url>
    <loc>${page.url}</loc>
    <lastmod>${page.lastmod}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`).join('')

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}
</urlset>`
}
