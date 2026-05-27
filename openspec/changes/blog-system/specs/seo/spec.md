# SEO 规范

## 概述

通过构建时预渲染 + 语义化 HTML + 元数据管理，确保搜索引擎可正常收录所有页面。

## 预渲染

### 方案

构建时将每个路由渲染为完整 HTML 文件，包含：

- 完整的页面内容（非空白 shell）
- 正确的 meta 标签
- 结构化数据（JSON-LD）

### 预渲染路由列表

构建时动态生成，基于实际文章和标签数据：

```
/                    → index.html
/page/{n}            → page/{n}/index.html
/posts/{slug}        → posts/{slug}/index.html
/tags/{tag}          → tags/{tag}/index.html
/about               → about/index.html
/search              → search/index.html
```

### 水合

- 静态 HTML 立即可见（搜索引擎抓取）
- React JS 加载后接管交互（SPA 体验）
- 水合过程用户无感知

## Meta 标签

### 首页

```html
<title>博客名称 - 个人技术博客与生活随笔</title>
<meta name="description" content="博客描述，160字以内">
<link rel="canonical" href="https://username.github.io/">
```

### 文章页

```html
<title>文章标题 - 博客名称</title>
<meta name="description" content="文章 summary">
<meta name="keywords" content="标签1,标签2">
<link rel="canonical" href="https://username.github.io/posts/slug">
<meta property="og:title" content="文章标题">
<meta property="og:description" content="文章摘要">
<meta property="og:type" content="article">
<meta property="og:image" content="封面图URL">
```

## 结构化数据

文章页使用 JSON-LD Article schema：

```json
{
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": "文章标题",
  "datePublished": "2026-05-27",
  "description": "文章摘要",
  "keywords": "标签1,标签2",
  "author": {
    "@type": "Person",
    "name": "作者名"
  }
}
```

## Sitemap

构建时自动生成 `sitemap.xml`，包含所有公开页面 URL。

## RSS

构建时自动生成 `rss.xml`（Atom 格式），包含最近 50 篇文章。

## 语义化 HTML

- 使用 `<header>`, `<nav>`, `<main>`, `<article>`, `<aside>`, `<footer>`
- 每个页面只有一个 `<h1>`
- 文章内容使用 `<article>` 包裹
- 代码块使用 `<pre><code class="language-xxx">`
- 图片必须有 `alt` 属性
