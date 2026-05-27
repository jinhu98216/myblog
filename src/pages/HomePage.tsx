import { useState, useMemo } from "react"
import { useParams } from "react-router-dom"
import { usePosts } from "@/hooks/usePosts"
import { PostList, TagList, Pagination } from "@/components/blog"
import Container from "@/components/ui/Container"
import Skeleton from "@/components/ui/Skeleton"
import VisitCounter from "@/components/ui/VisitCounter"
import SEO from "@/components/seo/SEO"
import JsonLd from "@/components/seo/JsonLd"
import type { Category } from "@/types/post"

type CategoryFilter = "all" | Category

export default function HomePage() {
  const { page: pageParam } = useParams()
  const page = Number(pageParam) || 1
  const { data, loading } = usePosts(page)
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>("all")

  const filteredPosts = useMemo(() => {
    if (!data?.posts) return []
    if (categoryFilter === "all") return data.posts
    return data.posts.filter(p => p.category === categoryFilter)
  }, [data?.posts, categoryFilter])

  const tags = data && 'tags' in data ? data.tags : []
  const totalPages = data?.totalPages || 1

  return (
    <Container size="full">
      <SEO title={page > 1 ? `Page ${page}` : undefined} />
      <JsonLd type="website" />
      {/* Hero section */}
      <section className="py-12 sm:py-16 text-center">
        <h1 className="text-3xl sm:text-4xl font-bold mb-3">Welcome to MyBlog</h1>
        <p className="text-foreground-secondary text-lg max-w-xl mx-auto mb-4">
          Technology notes and life essays — a personal space for writing and thinking.
        </p>
        <VisitCounter />
      </section>

      {/* Category filter */}
      <div className="flex items-center justify-center gap-2 mb-8">
        {(["all", "tech", "life"] as CategoryFilter[]).map(cat => (
          <button
            key={cat}
            onClick={() => setCategoryFilter(cat)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
              categoryFilter === cat
                ? "bg-accent text-accent-fg"
                : "bg-muted text-muted-fg hover:text-foreground"
            }`}
          >
            {cat === "all" ? "All" : cat === "tech" ? "Tech" : "Life"}
          </button>
        ))}
      </div>

      {/* Tag cloud */}
      {tags.length > 0 && (
        <div className="mb-8">
          <TagList tags={tags} />
        </div>
      )}

      {/* Post list */}
      {loading ? (
        <div className="space-y-6">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} variant="card" className="h-44" />
          ))}
        </div>
      ) : (
        <PostList posts={filteredPosts} />
      )}

      {/* Pagination */}
      {!loading && (
        <Pagination
          currentPage={page}
          totalPages={totalPages}
          buildUrl={(p) => p === 1 ? "/" : `/page/${p}`}
        />
      )}
    </Container>
  )
}
