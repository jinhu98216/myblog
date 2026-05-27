export function generateRss(posts: { slug: string; title: string; date: string; summary: string }[]): string {
  const siteUrl = 'https://jinhu98216.github.io/myblog'
  const now = new Date().toISOString()

  const entries = posts.slice(0, 50).map(post => `
  <entry>
    <title><![CDATA[${post.title}]]></title>
    <link href="${siteUrl}/posts/${post.slug}" />
    <id>${siteUrl}/posts/${post.slug}</id>
    <updated>${new Date(post.date).toISOString()}</updated>
    <summary><![CDATA[${post.summary}]]></summary>
    <author><name>Jinhu</name></author>
  </entry>`).join('')

  return `<?xml version="1.0" encoding="UTF-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <title>MyBlog</title>
  <subtitle>Technology notes and life essays</subtitle>
  <link href="${siteUrl}" />
  <link href="${siteUrl}/rss.xml" rel="self" />
  <id>${siteUrl}</id>
  <updated>${now}</updated>
  <author><name>Jinhu</name></author>${entries}
</feed>`
}
