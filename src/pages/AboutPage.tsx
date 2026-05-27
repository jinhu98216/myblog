import { usePage } from "@/hooks/usePage"
import { PostContent } from "@/components/blog"
import Container from "@/components/ui/Container"
import Skeleton from "@/components/ui/Skeleton"

export default function AboutPage() {
  const { data, loading } = usePage("about")

  return (
    <Container size="narrow" className="py-8">
      <h1 className="text-3xl font-bold mb-8">About</h1>
      {loading || !data ? (
        <div className="space-y-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} variant="text" />
          ))}
        </div>
      ) : (
        <PostContent html={data.content} category="life" />
      )}
    </Container>
  )
}
