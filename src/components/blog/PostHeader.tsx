import CategoryBadge from "./CategoryBadge"
import Tag from "@/components/ui/Tag"
import type { Category } from "@/types/post"

interface PostHeaderProps {
  title: string
  date: string
  readingTime: number
  category: Category
  tags: string[]
  coverImage?: string
}

export default function PostHeader({ title, date, readingTime, category, tags, coverImage }: PostHeaderProps) {
  const isLife = category === "life"

  return (
    <header className={isLife ? "mb-10" : "mb-8"}>
      {coverImage && (
        <div className="mb-6 rounded-lg overflow-hidden">
          <img
            src={coverImage}
            alt={title}
            className="w-full h-48 sm:h-64 object-cover"
            loading="lazy"
          />
        </div>
      )}

      <div className="flex items-center gap-3 mb-4">
        <CategoryBadge category={category} />
        <time className="text-sm text-muted-fg" dateTime={date}>{date}</time>
        <span className="text-sm text-muted-fg">{readingTime} min read</span>
      </div>

      <h1 className={isLife ? "text-3xl sm:text-4xl font-bold leading-tight" : "text-2xl sm:text-3xl font-bold leading-tight"}>
        {title}
      </h1>

      <div className="flex flex-wrap gap-2 mt-4">
        {tags.map(tag => (
          <Tag key={tag} name={tag} variant={category} />
        ))}
      </div>
    </header>
  )
}
