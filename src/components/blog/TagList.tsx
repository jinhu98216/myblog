import Tag from "@/components/ui/Tag"
import type { TagInfo } from "@/types/post"

interface TagListProps {
  tags: TagInfo[]
  activeTag?: string
}

export default function TagList({ tags, activeTag }: TagListProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {tags.map(tag => (
        <Tag
          key={tag.name}
          name={tag.name}
          count={tag.count}
          to={`/tags/${tag.name}`}
          active={activeTag === tag.name}
        />
      ))}
    </div>
  )
}
