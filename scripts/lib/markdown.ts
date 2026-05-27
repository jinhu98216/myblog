import matter from 'gray-matter'
import { unified } from 'unified'
import remarkParse from 'remark-parse'
import remarkFrontmatter from 'remark-frontmatter'
import remarkGfm from 'remark-gfm'
import remarkRehype from 'remark-rehype'
import rehypePrismPlus from 'rehype-prism-plus'
import rehypeStringify from 'rehype-stringify'
import type { TocItem } from '../../src/types/post'

/**
 * Process Markdown content to HTML with TOC extraction
 */
export async function processMarkdown(content: string): Promise<{
  html: string
  toc: TocItem[]
}> {
  const toc: TocItem[] = []
  const headingCounts = new Map<string, number>()

  const processor = unified()
    .use(remarkParse)
    .use(remarkFrontmatter, ['yaml'])
    .use(remarkGfm)
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypePrismPlus, { showLineNumbers: true })
    .use(() => (tree: any) => {
      // Extract TOC from headings
      const visit = (node: any) => {
        if (node.type === 'element' && /^h[2-6]$/.test(node.tagName)) {
          const text = extractText(node)
          const baseId = slugifyHeading(text)
          const count = headingCounts.get(baseId) || 0
          headingCounts.set(baseId, count + 1)
          const id = count > 0 ? `${baseId}-${count}` : baseId

          node.properties = node.properties || {}
          node.properties.id = id

          toc.push({
            id,
            text,
            level: parseInt(node.tagName[1]),
          })
        }
        if (node.children) {
          node.children.forEach(visit)
        }
      }
      visit(tree)
    })
    .use(() => (tree: any) => {
      // Add loading="lazy" to all images
      const visit = (node: any) => {
        if (node.type === 'element' && node.tagName === 'img') {
          node.properties = node.properties || {}
          node.properties.loading = 'lazy'
        }
        if (node.children) {
          node.children.forEach(visit)
        }
      }
      visit(tree)
    })
    .use(rehypeStringify)

  const vfile = await processor.process(content)
  return {
    html: String(vfile),
    toc,
  }
}

/**
 * Extract plain text from a HAST node
 */
function extractText(node: any): string {
  if (node.type === 'text') return node.value
  if (node.children) return node.children.map(extractText).join('')
  return ''
}

/**
 * Slugify a heading for use as an ID
 */
function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\u4e00-\u9fff\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
}

/**
 * Extract plain text from Markdown (strip syntax)
 */
export function extractPlainText(content: string): string {
  // Remove frontmatter
  let text = content.replace(/^---[\s\S]*?---/, '')
  // Remove code blocks
  text = text.replace(/```[\s\S]*?```/g, '')
  // Remove inline code
  text = text.replace(/`[^`]+`/g, '')
  // Remove images
  text = text.replace(/!\[.*?\]\(.*?\)/g, '')
  // Remove links but keep text
  text = text.replace(/\[(.*?)\]\(.*?\)/g, '$1')
  // Remove headings markers
  text = text.replace(/^#{1,6}\s/gm, '')
  // Remove bold/italic
  text = text.replace(/(\*{1,3}|_{1,3})(.*?)\1/g, '$2')
  // Remove blockquotes
  text = text.replace(/^>\s/gm, '')
  // Remove horizontal rules
  text = text.replace(/^---+$/gm, '')
  // Remove list markers
  text = text.replace(/^\s*[-*+]\s/gm, '')
  text = text.replace(/^\s*\d+\.\s/gm, '')
  // Collapse whitespace
  text = text.replace(/\n{2,}/g, '\n').trim()

  return text
}
