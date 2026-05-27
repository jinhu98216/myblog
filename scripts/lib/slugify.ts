/**
 * Convert a filename to a URL slug
 */
export function slugify(filename: string): string {
  return filename
    .replace(/\.md$/, '')
    .replace(/\.mdx$/, '')
}
