import { Link } from "react-router-dom"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

interface PaginationProps {
  currentPage: number
  totalPages: number
  buildUrl: (page: number) => string
}

export default function Pagination({ currentPage, totalPages, buildUrl }: PaginationProps) {
  if (totalPages <= 1) return null

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1)

  return (
    <nav className="flex items-center justify-center gap-2 mt-10" aria-label="Pagination">
      {currentPage > 1 ? (
        <Link
          to={buildUrl(currentPage - 1)}
          className="inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm text-foreground-secondary hover:text-accent hover:bg-muted transition-colors"
        >
          <ChevronLeft size={16} />
          Prev
        </Link>
      ) : (
        <span className="inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm text-muted-fg cursor-not-allowed">
          <ChevronLeft size={16} />
          Prev
        </span>
      )}

      {pages.map(page => (
        <Link
          key={page}
          to={buildUrl(page)}
          className={cn(
            "rounded-md px-3 py-2 text-sm transition-colors",
            page === currentPage
              ? "bg-accent text-accent-fg font-medium"
              : "text-foreground-secondary hover:text-accent hover:bg-muted"
          )}
        >
          {page}
        </Link>
      ))}

      {currentPage < totalPages ? (
        <Link
          to={buildUrl(currentPage + 1)}
          className="inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm text-foreground-secondary hover:text-accent hover:bg-muted transition-colors"
        >
          Next
          <ChevronRight size={16} />
        </Link>
      ) : (
        <span className="inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm text-muted-fg cursor-not-allowed">
          Next
          <ChevronRight size={16} />
        </span>
      )}
    </nav>
  )
}
