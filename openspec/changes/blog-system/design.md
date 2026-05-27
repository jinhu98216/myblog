# 博客系统技术设计

## 架构概览

```
用户写入                构建时                    运行时
────────              ────────                 ────────

Markdown ──▶ Vite Build ──▶ 静态资源 ──▶ GitHub Pages
  │              │                          │
  │              ├─ 解析 Markdown           ├─ 预渲染 HTML（SEO）
  │              ├─ 生成索引 JSON           ├─ React 水合（交互）
  │              ├─ 生成文章 JSON           ├─ 按需加载文章
  │              ├─ 生成标签索引            └─ 懒加载搜索索引
  │              ├─ 生成搜索索引
  │              └─ 预渲染静态 HTML
  │
  └── git push ──▶ GitHub Actions ──▶ 自动构建部署
```

## 目录结构

```
blog/
├── content/                    ← 文章源文件
│   ├── posts/
│   │   ├── hello-world.md
│   │   └── react-hooks-intro.md
│   └── pages/
│       └── about.md
├── public/                     ← 静态资源（图片等）
│   ├── images/
│   └── favicon.ico
├── src/
│   ├── components/             ← React 组件
│   │   ├── ui/                 ← 基础 UI 组件
│   │   ├── layout/             ← 布局组件
│   │   └── blog/               ← 博客业务组件
│   ├── pages/                  ← 页面组件
│   ├── hooks/                  ← 自定义 Hooks
│   ├── lib/                    ← 工具函数
│   │   ├── markdown.ts         ← Markdown 解析
│   │   ├── content.ts          ← 内容加载
│   │   └── search.ts           ← 搜索引擎
│   ├── styles/                 ← 全局样式
│   ├── types/                  ← TypeScript 类型
│   ├── App.tsx
│   └── main.tsx
├── scripts/                    ← 构建脚本
│   ├── build-content.ts        ← 内容构建
│   └── prerender.ts            ← 预渲染
├── openspec/                   ← OpenSpec 规范
├── .github/
│   └── workflows/
│       └── deploy.yml          ← CI/CD
├── package.json
├── vite.config.ts
├── tsconfig.json
└── tailwind.config.ts
```

## 核心设计

### 1. 内容处理流水线

```
Markdown 文件 (content/posts/*.md)
        │
        ▼
┌──────────────────────┐
│  Frontmatter 解析    │  title, date, tags, summary, category
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│  Markdown → HTML     │  remark + rehype 插件链
│  · 代码高亮          │  rehype-prism-plus
│  · 图片优化          │  rehype-img-size
│  · 目录生成          │  remark-toc
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│  生成构建产物        │
│                      │
│  /data/index.json         ← 首页索引（最近20篇摘要）
│  /data/archive/1.json     ← 分页索引（每页20篇）
│  /data/archive/2.json
│  /data/tags/react.json    ← 标签索引
│  /data/tags/css.json
│  /data/search-index.json  ← 全文搜索索引
│  /data/posts/hello.json   ← 单篇文章完整数据
│  /posts/hello-world.html  ← 预渲染 HTML
└──────────────────────┘
```

### 2. 分层索引策略

目标：无论文章总量多少，首屏始终只加载 ~10KB 数据。

```
层级 0 - 首页索引 (index.json)
├── 最近 20 篇文章摘要
├── 标签列表 + 文章数量
└── 总页数

层级 1 - 分页索引 (archive/{page}.json)
├── 该页 20 篇文章摘要
└── 上一页/下一页指针

层级 2 - 标签索引 (tags/{tag}.json)
├── 该标签下所有文章摘要
└── 按时间排序

层级 3 - 文章内容 (posts/{slug}.json)
├── 完整 HTML 内容
├── 元数据（标题、日期、标签、阅读时间）
├── 上一篇/下一篇
└── 目录结构

层级 4 - 搜索索引 (search-index.json)
├── 全文搜索数据
└── 懒加载（仅搜索时才请求）
```

### 3. 路由设计

```
/                   → 首页（最近文章列表）
/page/2             → 第2页
/page/3             → 第3页
/posts/:slug        → 文章详情
/tags/:tag          → 标签页
/tags/:tag/page/2   → 标签分页
/about              → 关于页
/search             → 搜索页
```

使用 React Router v7，配合 Vite 的路由约定：

```tsx
// 路由配置
const routes = [
  { path: '/', element: <HomePage /> },
  { path: '/page/:page', element: <HomePage /> },
  { path: '/posts/:slug', element: <PostPage /> },
  { path: '/tags/:tag', element: <TagPage /> },
  { path: '/tags/:tag/page/:page', element: <TagPage /> },
  { path: '/about', element: <AboutPage /> },
  { path: '/search', element: <SearchPage /> },
]
```

### 4. 状态管理

轻量方案，不引入 Redux 等重型库：

```
┌─────────────────────────────────────────┐
│            状态管理策略                   │
├─────────────────────────────────────────┤
│                                         │
│  URL 状态                               │
│  · 当前页码、当前标签、搜索关键词        │
│  · 通过 React Router 管理               │
│                                         │
│  全局状态（React Context）              │
│  · 主题模式（dark/light）               │
│  · 站点配置（标题、描述等）             │
│                                         │
│  服务端状态（自定义 Hooks）              │
│  · 文章列表数据                         │
│  · 文章内容数据                         │
│  · 标签数据                             │
│  · 使用 useSWR 或自定义 fetch hook      │
│  · 内置缓存，避免重复请求               │
│                                         │
└─────────────────────────────────────────┘
```

### 5. 预渲染方案

```
构建流程：

  Vite Build (生成 SPA)
        │
        ▼
  遍历所有路由 ──▶ 生成静态 HTML
        │
        ├── /             → index.html
        ├── /page/2       → page/2/index.html
        ├── /posts/hello  → posts/hello/index.html
        ├── /tags/react   → tags/react/index.html
        └── /about        → about/index.html

实现方式：
  · 使用 vite-plugin-prerender 或自定义脚本
  · 构建后用 Puppeteer/Playwright 渲染每个路由
  · 或使用 react-dom/server 的 renderToString

水合策略：
  · 静态 HTML 立即可见（SEO + 首屏）
  · React JS 加载后接管交互
  · 用户无感知切换
```

### 6. 搜索设计

```
两段式搜索：

┌──────────────────────────────────────────────┐
│                                              │
│  快速搜索（默认）                             │
│  ─────────────────                           │
│  · 只搜索标题 + 标签                          │
│  · 数据量极小，随首页索引加载                  │
│  · 输入即搜索，零延迟                         │
│                                              │
│  深度搜索（按需）                             │
│  ─────────────────                           │
│  · 搜索文章全文内容                           │
│  · 懒加载搜索索引（~500KB）                   │
│  · 使用 flexsearch / minisearch              │
│  · 用户点击"深度搜索"时才加载                 │
│                                              │
└──────────────────────────────────────────────┘
```

### 7. 主题系统

```
设计令牌体系：

  基础色板
  ├── 暖灰中性色（替代冷灰，更温馨）
  ├── 主色调（待定，偏暖或偏冷均可）
  └── 代码色（高对比、易读）

  双模式
  ├── Light: 温暖白底 + 深色文字
  └── Dark: 深色底 + 柔和文字

  双气质
  ├── 技术文章: 紧凑排版、代码友好、信息密度
  └── 生活随笔: 大留白、图片主导、呼吸感

  通过 Tailwind CSS 设计令牌统一管理
```

### 8. 构建与部署

```yaml
# GitHub Actions 工作流
name: Deploy Blog
on:
  push:
    branches: [main]

jobs:
  build-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
      - run: npm ci
      - run: npm run build          # Vite 构建 + 内容构建 + 预渲染
      - uses: peaceiris/actions-gh-pages@v4
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

增量构建（后期演进）：

```
1. 缓存上次构建产物（actions/cache）
2. git diff 判断变化的文章文件
3. 只重新渲染变化的文章 + 更新受影响的索引
4. 未变化的页面直接复用缓存
```

## Markdown Frontmatter 规范

```yaml
---
title: "文章标题"
date: "2026-05-27"
tags: ["react", "hooks"]
category: "tech"          # tech | life
summary: "文章摘要，用于列表展示和SEO"
coverImage: "/images/cover.jpg"  # 可选
draft: false              # true 时不发布
---

文章正文...
```

## 技术栈明细

| 类别 | 技术 | 版本 |
|------|------|------|
| 框架 | React | ^18 |
| 构建 | Vite | ^6 |
| 路由 | React Router | ^7 |
| 样式 | Tailwind CSS | ^3 |
| 类型 | TypeScript | ^5.6 |
| Markdown | unified (remark+rehype) | latest |
| 代码高亮 | rehype-prism-plus | latest |
| 搜索 | minisearch | latest |
| 图标 | lucide-react | latest |
| 部署 | GitHub Pages + Actions | - |
