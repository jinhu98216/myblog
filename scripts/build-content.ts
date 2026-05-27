import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync } from 'fs'
import { join, dirname } from 'path'
import { globSync } from 'glob'
import matter from 'gray-matter'
import { validateFrontmatter } from './lib/frontmatter'
import { processMarkdown, extractPlainText } from './lib/markdown'
import { calculateReadingTime } from './lib/reading-time'
import { slugify } from './lib/slugify'
import { generateRss } from './lib/rss'
import { generateSitemap } from './lib/sitemap'
import type {
  PostSummary,
  PostDetail,
  TagInfo,
  HomeIndex,
  ArchivePage,
  TagIndex,
  SearchDocument,
} from '../src/types/post'

const POSTS_PER_PAGE = 20
const CONTENT_DIR = join(process.cwd(), 'content/posts')
const PAGES_DIR = join(process.cwd(), 'content/pages')
const OUTPUT_DIR = join(process.cwd(), 'public/data')

async function buildContent() {
  const startTime = Date.now()
  console.log('Building content...\n')

  // Clean output directory
  if (existsSync(OUTPUT_DIR)) {
    rmSync(OUTPUT_DIR, { recursive: true })
  }
  mkdirSync(OUTPUT_DIR, { recursive: true })

  // Step 1: Collect all markdown files
  const postFiles = globSync('*.md', { cwd: CONTENT_DIR }).sort()
  console.log(`Found ${postFiles.length} post file(s)`)

  // Step 2: Parse and validate each post
  const posts: (PostDetail & { plainText: string })[] = []
  let draftCount = 0

  for (const file of postFiles) {
    const filePath = join(CONTENT_DIR, file)
    const raw = readFileSync(filePath, 'utf-8')
    const { data, content } = matter(raw)

    try {
      const frontmatter = validateFrontmatter(data, file)

      if (frontmatter.draft) {
        draftCount++
        console.log(`  Skipping draft: ${file}`)
        continue
      }

      // Step 3: Process Markdown
      const { html, toc } = await processMarkdown(content)
      const plainText = extractPlainText(content)
      const readingTime = calculateReadingTime(plainText)
      const slug = slugify(file)

      posts.push({
        slug,
        title: frontmatter.title,
        date: frontmatter.date,
        category: frontmatter.category,
        tags: frontmatter.tags,
        summary: frontmatter.summary,
        content: html,
        toc,
        readingTime,
        coverImage: frontmatter.coverImage,
        plainText,
      })

      console.log(`  OK ${file} -> ${slug}`)
    } catch (err) {
      console.error(`  FAIL ${file}: ${(err as Error).message}`)
    }
  }

  // Step 4: Sort by date descending
  posts.sort((a, b) => b.date.localeCompare(a.date))

  // Add prev/next links
  const postsWithNav: PostDetail[] = posts.map((post, i) => {
    const { plainText: _, ...rest } = post
    return {
      ...rest,
      prev: i > 0 ? { slug: posts[i - 1].slug, title: posts[i - 1].title } : undefined,
      next: i < posts.length - 1 ? { slug: posts[i + 1].slug, title: posts[i + 1].title } : undefined,
    }
  })

  // Step 5: Generate indices
  const summaries: PostSummary[] = posts.map(({ plainText: _, ...p }) => ({
    slug: p.slug,
    title: p.title,
    date: p.date,
    category: p.category,
    tags: p.tags,
    summary: p.summary,
    readingTime: p.readingTime,
    coverImage: p.coverImage,
  }))

  // Tags
  const tagMap = new Map<string, number>()
  for (const post of posts) {
    for (const tag of post.tags) {
      tagMap.set(tag, (tagMap.get(tag) || 0) + 1)
    }
  }
  const tags: TagInfo[] = Array.from(tagMap.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)

  const totalPages = Math.max(1, Math.ceil(summaries.length / POSTS_PER_PAGE))

  // Home index
  const homeIndex: HomeIndex = {
    posts: summaries.slice(0, POSTS_PER_PAGE),
    tags,
    totalPages,
    totalPosts: summaries.length,
  }
  writeJSON(join(OUTPUT_DIR, 'index.json'), homeIndex)
  console.log(`\nindex.json (${summaries.length} posts, ${tags.length} tags)`)

  // Archive pages
  mkdirSync(join(OUTPUT_DIR, 'archive'), { recursive: true })
  for (let page = 1; page <= totalPages; page++) {
    const start = (page - 1) * POSTS_PER_PAGE
    const archivePage: ArchivePage = {
      posts: summaries.slice(start, start + POSTS_PER_PAGE),
      page,
      totalPages,
      hasMore: page < totalPages,
    }
    writeJSON(join(OUTPUT_DIR, `archive/${page}.json`), archivePage)
  }
  console.log(`archive/ (${totalPages} page(s))`)

  // Tag indices
  mkdirSync(join(OUTPUT_DIR, 'tags'), { recursive: true })
  for (const tag of tags) {
    const tagPosts = summaries.filter(p => p.tags.includes(tag.name))
    const tagIndex: TagIndex = {
      tag: tag.name,
      posts: tagPosts,
      totalPages: Math.max(1, Math.ceil(tagPosts.length / POSTS_PER_PAGE)),
    }
    writeJSON(join(OUTPUT_DIR, `tags/${tag.name}.json`), tagIndex)
  }
  console.log(`tags/ (${tags.length} tag(s))`)

  // Post detail JSON
  mkdirSync(join(OUTPUT_DIR, 'posts'), { recursive: true })
  for (const post of postsWithNav) {
    writeJSON(join(OUTPUT_DIR, `posts/${post.slug}.json`), post)
  }
  console.log(`posts/ (${postsWithNav.length} article(s))`)

  // Search index
  const searchDocuments: SearchDocument[] = posts.map(p => ({
    slug: p.slug,
    title: p.title,
    content: p.plainText.slice(0, 2000),
    tags: p.tags,
    category: p.category,
  }))
  writeJSON(join(OUTPUT_DIR, 'search-index.json'), { documents: searchDocuments })
  console.log(`search-index.json`)

  // About page
  if (existsSync(join(PAGES_DIR, 'about.md'))) {
    const aboutRaw = readFileSync(join(PAGES_DIR, 'about.md'), 'utf-8')
    const { data: aboutData, content: aboutContent } = matter(aboutRaw)
    const { html: aboutHtml } = await processMarkdown(aboutContent)
    mkdirSync(join(OUTPUT_DIR, 'pages'), { recursive: true })
    writeJSON(join(OUTPUT_DIR, 'pages/about.json'), {
      title: aboutData.title || 'About',
      content: aboutHtml,
    })
    console.log(`pages/about.json`)
  }

  // RSS feed
  const rssXml = generateRss(summaries)
  writeFileSync(join(process.cwd(), 'public', 'rss.xml'), rssXml, 'utf-8')
  console.log(`rss.xml`)

  // Sitemap
  const sitemapXml = generateSitemap(
    summaries.map(p => ({ slug: p.slug, date: p.date })),
    tags.map(t => t.name)
  )
  writeFileSync(join(process.cwd(), 'public', 'sitemap.xml'), sitemapXml, 'utf-8')
  console.log(`sitemap.xml`)

  // Stats
  const duration = Date.now() - startTime
  console.log(`\nBuild complete in ${duration}ms`)
  console.log(`${summaries.length} posts, ${draftCount} drafts skipped, ${tags.length} tags`)
}

function writeJSON(filePath: string, data: unknown) {
  const dir = dirname(filePath)
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true })
  }
  writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8')
}

buildContent().catch(err => {
  console.error('Build failed:', err)
  process.exit(1)
})
