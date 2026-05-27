# MyBlog

Personal blog — technology notes and life essays.

![Visits](https://hits.seeyoufarm.com/api/count/incr/badge.svg?url=https%3A%2F%2Fgithub.com%2Fjinhu98216%2Fmyblog&count_bg=%23C2762E&title_bg=%23555555&title=visits&edge_flat=false)

## Tech Stack

- React 18 + TypeScript + Vite
- Tailwind CSS
- React Router v7
- minisearch (full-text search)
- GitHub Pages + GitHub Actions CI/CD

## Features

- Dual content types: tech articles & life essays
- Mixed timeline homepage with category filter
- Full-text search (minisearch)
- Dark/light theme toggle
- RSS feed & Sitemap
- SEO optimized (meta tags, JSON-LD)
- Build-time content pipeline

## Quick Start

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Build content indices
npm run build:content
```

## Writing

Create markdown files in `content/posts/` with frontmatter:

```markdown
---
title: "Article Title"
date: "2026-05-27"
category: tech
tags: [react, typescript]
---

Content here...
```

## License

MIT
