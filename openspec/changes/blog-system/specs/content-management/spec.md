# 内容管理规范

## 概述

博客内容以 Markdown 文件形式存储在 Git 仓库中，通过 Git 工作流管理内容的创建、修改和发布。

## 文件组织

```
content/
├── posts/               ← 博客文章
│   ├── hello-world.md
│   └── react-hooks.md
└── pages/               ← 独立页面
    └── about.md
```

### 命名规则

- 文件名使用 kebab-case：`my-blog-post.md`
- 文件名即为 URL slug：`/posts/my-blog-post`
- 同名文件不允许存在
- 不使用中文文件名（URL 兼容性）

## Frontmatter 规范

每篇 Markdown 文件必须包含以下 frontmatter：

```yaml
---
title: "文章标题"           # 必填，字符串
date: "2026-05-27"         # 必填，YYYY-MM-DD 格式
tags: ["react", "hooks"]   # 必填，字符串数组，至少一个
category: "tech"           # 必填，枚举: tech | life
summary: "文章摘要"         # 必填，100字以内，用于列表和SEO
coverImage: "/images/x.jpg" # 可选，封面图路径
draft: false               # 可选，默认 false，true 时不发布
---
```

### 验证规则

- `title`: 非空，最大 100 字符
- `date`: 必须是有效的 YYYY-MM-DD 日期
- `tags`: 至少 1 个，每个标签最大 20 字符，kebab-case
- `category`: 只允许 "tech" 或 "life"
- `summary`: 非空，最大 200 字符
- `draft`: 布尔值，缺失时默认 false

## Markdown 内容规范

### 支持的语法

- 标题（h2-h6，h1 由 frontmatter title 生成）
- 段落、粗体、斜体
- 有序/无序列表
- 代码块（指定语言自动高亮）
- 行内代码
- 图片（使用相对路径或绝对路径）
- 链接
- 引用
- 分割线
- 表格

### 代码块

````markdown
```typescript
const greeting = "hello"
```
````

支持的语言高亮：typescript, javascript, python, css, html, json, bash, jsx, tsx, rust, go

### 图片

- 放置于 `public/images/` 目录
- Markdown 中引用：`![alt](/images/filename.jpg)`
- 自动懒加载（`loading="lazy"`）

## 构建流程

1. 扫描 `content/posts/` 下所有 `.md` 文件
2. 过滤掉 `draft: true` 的文章
3. 解析 frontmatter + 渲染 Markdown 为 HTML
4. 生成索引数据和文章数据
5. 输出到 `dist/data/` 目录
