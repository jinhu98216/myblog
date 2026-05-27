import { useState, useRef, useEffect } from "react"
import { cn } from "@/lib/utils"
import type { Category } from "@/types/post"
import type { TocItem } from "@/types/post"

interface PostContentProps {
  html: string
  category: Category
}

export default function PostContent({ html, category }: PostContentProps) {
  const isLife = category === "life"

  return (
    <div
      className={cn(
        isLife ? "max-w-prose-life" : "max-w-prose-tech",
        "mx-auto",
        isLife ? "[&_p]:mb-6 [&_p]:text-lg [&_p]:leading-relaxed" : "[&_p]:mb-4",
        "prose-custom",
      )}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}

interface TableOfContentsProps {
  toc: TocItem[]
}

export function TableOfContents({ toc }: TableOfContentsProps) {
  const [activeId, setActiveId] = useState<string>("")
  const observerRef = useRef<IntersectionObserver | null>(null)

  useEffect(() => {
    if (toc.length === 0) return

    observerRef.current = new IntersectionObserver(
      entries => {
        const visible = entries.filter(e => e.isIntersecting)
        if (visible.length > 0) {
          setActiveId(visible[0].target.id)
        }
      },
      { rootMargin: "-80px 0px -70% 0px" }
    )

    toc.forEach(item => {
      const el = document.getElementById(item.id)
      if (el) observerRef.current!.observe(el)
    })

    return () => observerRef.current?.disconnect()
  }, [toc])

  if (toc.length === 0) return null

  return (
    <nav className="hidden lg:block" aria-label="Table of contents">
      <h4 className="text-sm font-semibold text-foreground mb-3">On this page</h4>
      <ul className="space-y-1.5 text-sm border-l border-border">
        {toc.map(item => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className={cn(
                "block py-1 transition-colors hover:text-accent",
                item.level === 3 && "pl-6",
                item.level === 2 && "pl-4",
                activeId === item.id
                  ? "text-accent border-l-2 border-accent -ml-px"
                  : "text-muted-fg",
              )}
            >
              {item.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
