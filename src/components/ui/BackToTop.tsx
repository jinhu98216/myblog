import { ArrowUp } from 'lucide-react'
import { useScrollToTop } from '@/hooks/useScrollToTop'

export default function BackToTop() {
  const { visible, scrollToTop } = useScrollToTop()

  if (!visible) return null

  return (
    <button
      onClick={scrollToTop}
      className="fixed bottom-6 right-6 z-40 p-3 rounded-full bg-card border border-border shadow-lg hover:bg-accent hover:text-accent-fg hover:border-accent transition-all animate-accordion-down"
      aria-label="Back to top"
    >
      <ArrowUp size={18} />
    </button>
  )
}
