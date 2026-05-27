import type { Category } from "@/types/post"
import { cn } from "@/lib/utils"

interface CategoryBadgeProps {
  category: Category
}

export default function CategoryBadge({ category }: CategoryBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded px-2 py-0.5 text-xs font-medium",
        category === "tech" && "bg-tag-tech font-mono",
        category === "life" && "bg-tag-life italic",
      )}
    >
      {category === "tech" ? "Tech" : "Life"}
    </span>
  )
}
