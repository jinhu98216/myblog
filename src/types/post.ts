export type Category = "tech" | "life"

export interface PostSummary {
  slug: string
  title: string
  date: string
  category: Category
  summary: string
  tags: string[]
  readingTime: number
  coverImage?: string
}

export interface PostDetail {
  slug: string
  title: string
  date: string
  category: Category
  tags: string[]
  summary: string
  content: string
  toc: TocItem[]
  readingTime: number
  prev?: PostLink
  next?: PostLink
  coverImage?: string
}

export interface TocItem {
  id: string
  text: string
  level: number
}

export interface PostLink {
  slug: string
  title: string
}

export interface TagInfo {
  name: string
  count: number
}

export interface HomeIndex {
  posts: PostSummary[]
  tags: TagInfo[]
  totalPages: number
  totalPosts: number
}

export interface ArchivePage {
  posts: PostSummary[]
  page: number
  totalPages: number
  hasMore: boolean
}

export interface TagIndex {
  tag: string
  posts: PostSummary[]
  totalPages: number
}

export interface SearchDocument {
  slug: string
  title: string
  content: string
  tags: string[]
  category: string
}
