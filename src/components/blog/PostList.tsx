import type { PostSummary } from "@/types/post"
import PostCard from "./PostCard"
import Skeleton from "@/components/ui/Skeleton"

interface PostListProps {
  posts: PostSummary[]
  loading?: boolean
}

export default function PostList({ posts, loading }: PostListProps) {
  if (loading) {
    return (
      <div className="space-y-6">
        {Array.from({ length: 3 }).map((_, i) => (
          <Skeleton key={i} variant="card" className="h-44" />
        ))}
      </div>
    )
  }

  if (posts.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-muted-fg text-lg">No posts yet</p>
      </div>
    )
  }

  return (
    <div className="space-y-5">
      {posts.map(post => (
        <PostCard key={post.slug} post={post} />
      ))}
    </div>
  )
}
