import { useParams } from "react-router-dom"
import { useTag } from "@/hooks/useTag"
import { PostList } from "@/components/blog"
import Container from "@/components/ui/Container"
import Skeleton from "@/components/ui/Skeleton"

export default function TagPage() {
  const { tag } = useParams<{ tag: string }>()
  const { data, loading } = useTag(tag || "")

  return (
    <Container size="full">
      <section className="py-8">
        <h1 className="text-2xl font-bold mb-2">
          Posts tagged with <span className="text-accent">#{tag}</span>
        </h1>
        {data && (
          <p className="text-muted-fg text-sm">{data.posts.length} post(s)</p>
        )}
      </section>

      {loading ? (
        <div className="space-y-6">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} variant="card" className="h-44" />
          ))}
        </div>
      ) : data ? (
        <>
          <PostList posts={data.posts} />
        </>
      ) : (
        <div className="text-center py-16">
          <p className="text-muted-fg text-lg">Tag not found</p>
        </div>
      )}
    </Container>
  )
}
