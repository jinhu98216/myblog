import { z } from "zod"
import type { Category } from "./post"

export const frontmatterSchema = z.object({
  title: z.string().min(1).max(100),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Date must be YYYY-MM-DD format"),
  tags: z.array(
    z.string().max(20).regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "Tags must be kebab-case")
  ).min(1),
  category: z.enum(["tech", "life"]),
  summary: z.string().min(1).max(200),
  coverImage: z.string().optional(),
  draft: z.boolean().default(false),
})

export type Frontmatter = z.infer<typeof frontmatterSchema>

export function validateFrontmatter(data: unknown, filePath: string): Frontmatter {
  const result = frontmatterSchema.safeParse(data)
  if (!result.success) {
    const errors = result.error.issues.map(i => `  - ${i.path.join(".")}: ${i.message}`).join("\n")
    throw new Error(`Invalid frontmatter in ${filePath}:\n${errors}`)
  }
  return result.data
}

export type { Category }
