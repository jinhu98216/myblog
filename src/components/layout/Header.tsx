import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { Menu, X, Sun, Moon, Search } from 'lucide-react'
import { useTheme } from '@/hooks/useTheme'

interface HeaderProps {
  onSearchOpen: () => void
}

export default function Header({ onSearchOpen }: HeaderProps) {
  const { isDark, toggleTheme } = useTheme()
  const [mobileOpen, setMobileOpen] = useState(false)

  // Cmd/Ctrl+K shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        onSearchOpen()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onSearchOpen])

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold text-accent hover:text-accent-hover transition-colors">
          MyBlog
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-4">
          <Link to="/" className="text-foreground-secondary hover:text-accent transition-colors text-sm">Home</Link>
          <Link to="/about" className="text-foreground-secondary hover:text-accent transition-colors text-sm">About</Link>
          <button
            onClick={onSearchOpen}
            className="flex items-center gap-2 px-3 py-1.5 rounded-md border border-border text-muted-fg text-sm hover:border-accent hover:text-accent transition-colors"
          >
            <Search size={14} />
            <span>Search</span>
            <kbd className="hidden sm:inline-block px-1.5 py-0.5 bg-muted rounded text-xs ml-2">⌘K</kbd>
          </button>
          <button onClick={toggleTheme} className="p-2 rounded-md hover:bg-muted transition-colors" aria-label="Toggle theme">
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </nav>

        {/* Mobile menu button */}
        <div className="flex md:hidden items-center gap-2">
          <button onClick={onSearchOpen} className="p-2 rounded-md hover:bg-muted transition-colors" aria-label="Search">
            <Search size={18} />
          </button>
          <button onClick={toggleTheme} className="p-2 rounded-md hover:bg-muted transition-colors" aria-label="Toggle theme">
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button onClick={() => setMobileOpen(!mobileOpen)} className="p-2 rounded-md hover:bg-muted transition-colors" aria-label="Menu">
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      {mobileOpen && (
        <nav className="md:hidden border-t border-border bg-background px-4 py-3 space-y-2 animate-accordion-down">
          <Link to="/" className="block py-2 text-foreground-secondary hover:text-accent transition-colors text-sm" onClick={() => setMobileOpen(false)}>Home</Link>
          <Link to="/about" className="block py-2 text-foreground-secondary hover:text-accent transition-colors text-sm" onClick={() => setMobileOpen(false)}>About</Link>
        </nav>
      )}
    </header>
  )
}
