import { Link } from "react-router-dom"
import { cn } from "@/lib/utils"
import Tag from "@/components/ui/Tag"
import CategoryBadge from "./CategoryBadge"
import type { PostSummary } from "@/types/post"

interface PostCardProps {
  post: PostSummary
}

export default function PostCard({ post }: PostCardProps) {
  const isLife = post.category === "life"

  return (
    <article
      className={cn(
        "group relative rounded-lg transition-all duration-200",
        isLife
          ? "bg-card border border-border p-6 hover:-translate-y-1 hover:shadow-lg"
          : "bg-card border-l-4 border-l-accent border border-border border-l-accent p-5 hover:-translate-y-0.5 hover:shadow-md",
      )}
    >
      <div className="flex items-center gap-3 mb-3">
        <CategoryBadge category={post.category} />
        <time className="text-xs text-muted-fg" dateTime={post.date}>
          {post.date}
        </time>
        <span className="text-xs text-muted-fg">{post.readingTime} min</span>
      </div>

      <Link to={`/posts/${post.slug}`} className="block group-hover:text-accent transition-colors">
        <h2
          className={cn(
            "font-bold leading-tight mb-2",
            isLife ? "text-xl" : "text-lg",
          )}
        >
          {post.title}
        </h2>
      </Link>

      <p
        className={cn(
          "text-sm text-foreground-secondary leading-relaxed mb-4",
          isLife ? "line-clamp-3" : "line-clamp-2",
        )}
      >
        {post.summary}
      </p>

      <div className="flex flex-wrap gap-2">
        {post.tags.map(tag => (
          <Tag key={tag} name={tag} variant={post.category} />
        ))}
      </div>
    </article>
  )
}
