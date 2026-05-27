import { Github, Rss } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-border py-8 mt-12">
      <div className="container mx-auto px-4 flex items-center justify-between text-sm text-muted-fg">
        <p>&copy; {new Date().getFullYear()} MyBlog. All rights reserved.</p>
        <div className="flex items-center gap-4">
          <a href="/myblog/rss.xml" className="hover:text-accent transition-colors" aria-label="RSS Feed">
            <Rss size={16} />
          </a>
          <a href="https://github.com/jinhu98216/myblog" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors" aria-label="GitHub">
            <Github size={16} />
          </a>
        </div>
      </div>
    </footer>
  )
}
