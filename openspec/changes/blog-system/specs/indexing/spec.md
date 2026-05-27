# 索引系统规范

## 概述

分层索引策略，确保无论文章总量多少，首屏加载始终保持轻量（~10KB）。通过分页和按需加载实现可扩展性。

## 索引层级

### 层级 0：首页索引

文件：`/data/index.json`

```typescript
interface HomeIndex {
  posts: PostSummary[]    // 最近 20 篇文章摘要
  tags: TagInfo[]         // 所有标签 + 文章数量
  totalPages: number      // 总页数
  totalPosts: number      // 总文章数
}

interface PostSummary {
  slug: string            // URL slug
  title: string           // 文章标题
  date: string            // 发布日期 YYYY-MM-DD
  category: "tech" | "life"
  summary: string         // 文章摘要
  tags: string[]          // 标签列表
  readingTime: number     // 预估阅读时间（分钟）
  coverImage?: string     // 封面图（可选）
}

interface TagInfo {
  name: string            // 标签名
  count: number           // 文章数量
}
```

### 层级 1：分页索引

文件：`/data/archive/{page}.json`

```typescript
interface ArchivePage {
  posts: PostSummary[]    // 该页 20 篇文章摘要
  page: number            // 当前页码
  totalPages: number      // 总页数
  hasMore: boolean        // 是否有下一页
}
```

### 层级 2：标签索引

文件：`/data/tags/{tag}.json`

```typescript
interface TagIndex {
  tag: string             // 标签名
  posts: PostSummary[]    // 该标签下所有文章摘要
  totalPages: number      // 分页总数
}
```

### 层级 3：文章内容

文件：`/data/posts/{slug}.json`

```typescript
interface PostDetail {
  slug: string
  title: string
  date: string
  category: "tech" | "life"
  tags: string[]
  summary: string
  content: string         // 完整 HTML 内容
  toc: TocItem[]          // 目录结构
  readingTime: number
  prev?: PostLink         // 上一篇文章
  next?: PostLink         // 下一篇文章
  coverImage?: string
}

interface TocItem {
  id: string              // 锚点 ID
  text: string            // 标题文本
  level: number           // 标题层级 2-6
}

interface PostLink {
  slug: string
  title: string
}
```

### 层级 4：搜索索引（懒加载）

文件：`/data/search-index.json`

```typescript
interface SearchIndex {
  documents: SearchDocument[]  // 全文搜索数据
}

interface SearchDocument {
  slug: string
  title: string
  content: string         // 纯文本内容（去掉 Markdown 语法）
  tags: string[]
  category: string
}
```

## 分页规则

- 每页 20 篇文章
- 按发布日期倒序排列
- 首页显示最近 20 篇
- 标签页同样支持分页

## 构建生成

索引文件在 `npm run build` 时由构建脚本生成：

1. 收集所有非 draft 文章
2. 按日期倒序排序
3. 生成首页索引（前 20 篇）
4. 生成分页索引（每 20 篇一组）
5. 按标签聚合生成标签索引
6. 为每篇文章生成内容 JSON
7. 生成全文搜索索引

## 性能目标

| 指标 | 目标 |
|------|------|
| 首页索引大小 | < 15KB（gzip） |
| 分页索引大小 | < 15KB（gzip） |
| 单篇文章大小 | < 50KB（gzip） |
| 搜索索引大小 | 按文章数量线性增长，懒加载 |
