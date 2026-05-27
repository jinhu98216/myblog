import { useParams } from "react-router-dom"
import { usePost } from "@/hooks/usePost"
import { PostHeader, PostContent, TableOfContents, PostNav } from "@/components/blog"
import Container from "@/components/ui/Container"
import Skeleton from "@/components/ui/Skeleton"
import SEO from "@/components/seo/SEO"
import JsonLd from "@/components/seo/JsonLd"
import { BASE_PATH } from "@/lib/config"

export default function PostPage() {
  const { slug } = useParams<{ slug: string }>()
  const { post, loading, notFound } = usePost(slug || "")

  if (notFound) {
    return (
      <Container size="prose" className="py-16 text-center">
        <h1 className="text-2xl font-bold mb-4">Post not found</h1>
        <p className="text-muted-fg mb-6">The post you are looking for does not exist.</p>
        <a href="/" className="text-accent hover:text-accent-hover transition-colors">Back to home</a>
      </Container>
    )
  }

  if (loading || !post) {
    return (
      <Container size="prose" className="py-8">
        <Skeleton variant="text" className="h-8 w-3/4 mb-4" />
        <Skeleton variant="text" className="h-4 w-1/4 mb-8" />
        <div className="space-y-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} variant="text" className="h-4" />
          ))}
        </div>
      </Container>
    )
  }

  const isLife = post.category === "life"

  return (
    <article className="py-8">
      <SEO
        title={post.title}
        description={post.summary}
        keywords={post.tags}
        canonicalUrl={`https://jinhu98216.github.io${BASE_PATH}/posts/${post.slug}`}
        article
      />
      <JsonLd
        type="article"
        title={post.title}
        description={post.summary}
        url={post.slug}
        datePublished={post.date}
        keywords={post.tags}
      />
      <Container size={isLife ? "narrow" : "prose"}>
        <PostHeader
          title={post.title}
          date={post.date}
          readingTime={post.readingTime}
          category={post.category}
          tags={post.tags}
          coverImage={post.coverImage}
        />

        <div className="flex gap-8">
          {/* Main content */}
          <div className="flex-1 min-w-0">
            <PostContent html={post.content} category={post.category} />
            <PostNav prev={post.prev} next={post.next} />
          </div>

          {/* TOC sidebar — desktop only */}
          {post.toc.length > 0 && (
            <aside className="hidden lg:block w-56 shrink-0">
              <div className="sticky top-24">
                <TableOfContents toc={post.toc} />
              </div>
            </aside>
          )}
        </div>
      </Container>
    </article>
  )
}
