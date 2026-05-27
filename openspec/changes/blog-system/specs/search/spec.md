# 搜索功能规范

## 概述

两段式搜索策略：默认快速搜索标题+标签，深度搜索按需加载全文索引。

## 快速搜索

### 数据来源

- 使用首页索引中已有的标题和标签数据
- 无额外网络请求
- 输入即搜索（debounce 300ms）

### 搜索逻辑

```typescript
function quickSearch(query: string, posts: PostSummary[]): PostSummary[] {
  const q = query.toLowerCase()
  return posts.filter(post =>
    post.title.toLowerCase().includes(q) ||
    post.tags.some(tag => tag.toLowerCase().includes(q))
  )
}
```

### 展示

- 搜索框位于导航栏
- 输入时下拉展示匹配结果（最多 10 条）
- 点击结果跳转文章详情
- 按 Esc 或点击外部关闭

## 深度搜索

### 触发条件

- 快速搜索无结果时，提示"尝试深度搜索"
- 或用户主动点击"深度搜索"按钮

### 实现

- 使用 minisearch 库
- 搜索索引 `/data/search-index.json` 懒加载
- 加载后缓存，不重复请求
- 支持模糊匹配、前缀匹配

### 搜索范围

- 文章标题（权重 3x）
- 文章标签（权重 2x）
- 文章正文内容（权重 1x）

### 搜索页

- URL: `/search?q=keyword`
- 展示搜索结果列表（标题 + 高亮摘要 + 标签）
- 支持分页（每页 20 条）
