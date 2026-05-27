import { Link } from "react-router-dom"
import { ArrowLeft, ArrowRight } from "lucide-react"
import type { PostLink } from "@/types/post"

interface PostNavProps {
  prev?: PostLink
  next?: PostLink
}

export default function PostNav({ prev, next }: PostNavProps) {
  if (!prev && !next) return null

  return (
    <nav className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-12 pt-8 border-t border-border">
      {prev ? (
        <Link
          to={`/posts/${prev.slug}`}
          className="group flex items-center gap-3 rounded-lg border border-border p-4 hover:border-accent hover:shadow-sm transition-all"
        >
          <ArrowLeft size={16} className="text-muted-fg group-hover:text-accent transition-colors shrink-0" />
          <div className="min-w-0">
            <span className="text-xs text-muted-fg block">Previous</span>
            <span className="text-sm font-medium text-foreground group-hover:text-accent transition-colors truncate block">
              {prev.title}
            </span>
          </div>
        </Link>
      ) : (
        <div />
      )}

      {next ? (
        <Link
          to={`/posts/${next.slug}`}
          className="group flex items-center justify-end gap-3 rounded-lg border border-border p-4 hover:border-accent hover:shadow-sm transition-all text-right"
        >
          <div className="min-w-0">
            <span className="text-xs text-muted-fg block">Next</span>
            <span className="text-sm font-medium text-foreground group-hover:text-accent transition-colors truncate block">
              {next.title}
            </span>
          </div>
          <ArrowRight size={16} className="text-muted-fg group-hover:text-accent transition-colors shrink-0" />
        </Link>
      ) : (
        <div />
      )}
    </nav>
  )
}
